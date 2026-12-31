import { Muxer as Mp4Muxer, ArrayBufferTarget as Mp4ArrayBufferTarget } from 'mp4-muxer';
import { Muxer as WebmMuxer, ArrayBufferTarget as WebmArrayBufferTarget } from 'webm-muxer';
import { CaptionManager } from './captions.js';

export const RECORD_WIDTH = 1080;
export const RECORD_HEIGHT = 1920;
export const RECORD_FPS = 30;
export const RECORD_VIDEO_BPS = 12_000_000;
export const RECORD_AUDIO_BPS = 192_000;
export const RECORD_SAMPLE_RATE = 48_000;

export async function selectBestEncoderConfig() {
  if (typeof VideoEncoder !== 'undefined' && typeof VideoFrame !== 'undefined') {
    const h264Candidates = [
      'avc1.64002a',
      'avc1.4d002a',
      'avc1.42002a',
      'avc1.640028',
      'avc1.4d0028',
      'avc1.420028',
      'avc1.42E01E'
    ];
    for (const codec of h264Candidates) {
      try {
        const res = await VideoEncoder.isConfigSupported({
          codec,
          width: RECORD_WIDTH,
          height: RECORD_HEIGHT,
          bitrate: RECORD_VIDEO_BPS,
          framerate: RECORD_FPS
        });
        if (res.supported) {
          let audioCodec = null;
          if (typeof AudioEncoder !== 'undefined') {
            for (const ac of ['mp4a.40.2', 'opus']) {
              try {
                const ares = await AudioEncoder.isConfigSupported({
                  codec: ac,
                  sampleRate: RECORD_SAMPLE_RATE,
                  numberOfChannels: 2,
                  bitrate: RECORD_AUDIO_BPS
                });
                if (ares.supported) {
                  audioCodec = ac;
                  break;
                }
              } catch {
                // continue
              }
            }
          }
          return {
            container: 'mp4',
            ext: 'mp4',
            mime: 'video/mp4',
            videoCodec: codec,
            muxerVideoCodec: 'avc',
            audioCodec,
            muxerAudioCodec: audioCodec === 'mp4a.40.2' ? 'aac' : audioCodec === 'opus' ? 'opus' : null,
            label: `MP4 (H.264${audioCodec ? (audioCodec === 'mp4a.40.2' ? ' + AAC' : ' + Opus') : ''})`
          };
        }
      } catch {
        // try next codec
      }
    }

    // Fallback WebCodecs -> WebM (still fixed-step exact 30fps!)
    for (const codec of ['vp09.00.40.08', 'vp09.00.10.08', 'vp8']) {
      try {
        const res = await VideoEncoder.isConfigSupported({
          codec,
          width: RECORD_WIDTH,
          height: RECORD_HEIGHT,
          bitrate: RECORD_VIDEO_BPS,
          framerate: RECORD_FPS
        });
        if (res.supported) {
          let audioCodec = null;
          if (typeof AudioEncoder !== 'undefined') {
            try {
              const ares = await AudioEncoder.isConfigSupported({
                codec: 'opus',
                sampleRate: RECORD_SAMPLE_RATE,
                numberOfChannels: 2,
                bitrate: RECORD_AUDIO_BPS
              });
              if (ares.supported) audioCodec = 'opus';
            } catch {
              // ignore
            }
          }
          return {
            container: 'webm',
            ext: 'webm',
            mime: 'video/webm',
            videoCodec: codec,
            muxerVideoCodec: codec.startsWith('vp09') ? 'V_VP9' : 'V_VP8',
            audioCodec,
            muxerAudioCodec: audioCodec ? 'A_OPUS' : null,
            label: `WebM (${codec.startsWith('vp09') ? 'VP9' : 'VP8'}${audioCodec ? ' + Opus' : ''})`
          };
        }
      } catch {
        // try next
      }
    }
  }

  return {
    container: 'unsupported',
    ext: 'mp4',
    mime: 'video/mp4',
    label: 'WebCodecs Unavailable'
  };
}

export function selectBestRecorderMimeType() {
  // Fast synchronous label helper for initial UI badge
  const hasWebCodecs = typeof VideoEncoder !== 'undefined' && typeof VideoFrame !== 'undefined';
  return {
    mime: hasWebCodecs ? 'video/mp4' : 'video/webm',
    ext: hasWebCodecs ? 'mp4' : 'webm',
    label: hasWebCodecs ? 'MP4 (H.264 fixed-step 30fps)' : 'WebM'
  };
}

async function encodeOfflineAudioBuffer(audioBuffer, audioCodec, audioEncoder) {
  const numChannels = Math.min(2, audioBuffer.numberOfChannels);
  const sampleRate = audioBuffer.sampleRate;
  const totalSamples = audioBuffer.length;
  const chunkSize = 1024;

  const ch0 = audioBuffer.getChannelData(0);
  const ch1 = numChannels > 1 ? audioBuffer.getChannelData(1) : ch0;

  for (let offset = 0; offset < totalSamples; offset += chunkSize) {
    const frameCount = Math.min(chunkSize, totalSamples - offset);
    // Planar f32 layout: [ch0 samples..., ch1 samples...]
    const planar = new Float32Array(frameCount * 2);
    planar.set(ch0.subarray(offset, offset + frameCount), 0);
    planar.set(ch1.subarray(offset, offset + frameCount), frameCount);

    const audioData = new AudioData({
      format: 'f32-planar',
      sampleRate,
      numberOfFrames: frameCount,
      numberOfChannels: 2,
      timestamp: Math.round((offset / sampleRate) * 1_000_000),
      data: planar
    });
    audioEncoder.encode(audioData);
    audioData.close();

    if (audioEncoder.encodeQueueSize > 16) {
      await new Promise((r) => setTimeout(r, 0));
    }
  }
}

export class ShortsVideoRecorder {
  constructor(renderer, scene) {
    this.renderer = renderer;
    this.scene = scene;
    this.isRecording = false;
    this.cancelRequested = false;
    this.offscreen = document.createElement('canvas');
    this.offscreen.width = RECORD_WIDTH;
    this.offscreen.height = RECORD_HEIGHT;
    this.ctx = this.offscreen.getContext('2d');
    this.lastResult = null;
  }

  /**
   * Fixed-step offline-style 1080x1920 @ 30fps renderer.
   * Steps time by exactly 1/30 second per frame, renders natively at 1080x1920,
   * burns in single-word captions, encodes every frame with exact timestamps via
   * WebCodecs + mp4-muxer, and muxes sample-accurate offline-rendered ducked audio.
   */
  async start({
    duration = 30,
    audioBuffer = null,
    prepareFrame = null,
    onTick = null,
    onStop = null,
    beforeRender = null,
    afterRender = null,
    renderFrame = null,
    cameraSource = null,
    autoDownload = true
  }) {
    if (this.isRecording) return null;

    const encConfig = await selectBestEncoderConfig({ requireAudio: Boolean(audioBuffer) });
    if (encConfig.container === 'unsupported') {
      alert('This browser does not support WebCodecs fixed-step MP4 encoding. Please use Chrome, Edge, or Safari.');
      return null;
    }

    this.isRecording = true;
    this.cancelRequested = false;
    this.offscreen.width = RECORD_WIDTH;
    this.offscreen.height = RECORD_HEIGHT;

    const savedPixelRatio = this.renderer.getPixelRatio();
    const totalFrames = Math.max(1, Math.round(duration * RECORD_FPS));
    const exactDuration = totalFrames / RECORD_FPS;
    const frameDurationUs = 1_000_000 / RECORD_FPS;

    const hasAudio = !!(audioBuffer && encConfig.audioCodec && encConfig.muxerAudioCodec);
    const audioSampleRate = encConfig.audioSampleRate || RECORD_SAMPLE_RATE;

    // Build muxer
    let muxer;
    let target;
    if (encConfig.container === 'mp4') {
      target = new Mp4ArrayBufferTarget();
      muxer = new Mp4Muxer({
        target,
        video: {
          codec: encConfig.muxerVideoCodec,
          width: RECORD_WIDTH,
          height: RECORD_HEIGHT
        },
        audio: hasAudio
          ? {
              codec: encConfig.muxerAudioCodec,
              sampleRate: audioSampleRate,
              numberOfChannels: 2
            }
          : undefined,
        fastStart: 'in-memory'
      });
    } else {
      target = new WebmArrayBufferTarget();
      muxer = new WebmMuxer({
        target,
        video: {
          codec: encConfig.muxerVideoCodec,
          width: RECORD_WIDTH,
          height: RECORD_HEIGHT
        },
        audio: hasAudio
          ? {
              codec: encConfig.muxerAudioCodec,
              sampleRate: audioSampleRate,
              numberOfChannels: 2
            }
          : undefined
      });
    }

    let encoderError = null;
    const videoEncoder = new VideoEncoder({
      output: (chunk, meta) => muxer.addVideoChunk(chunk, meta),
      error: (err) => {
        encoderError = err;
        console.error('VideoEncoder error:', err);
      }
    });

    videoEncoder.configure({
      codec: encConfig.videoCodec,
      width: RECORD_WIDTH,
      height: RECORD_HEIGHT,
      bitrate: RECORD_VIDEO_BPS,
      framerate: RECORD_FPS,
      latencyMode: 'quality'
    });

    let audioEncoder = null;
    if (hasAudio) {
      audioEncoder = new AudioEncoder({
        output: (chunk, meta) => muxer.addAudioChunk(chunk, meta),
        error: (err) => {
          encoderError = err;
          console.error('AudioEncoder error:', err);
        }
      });
      audioEncoder.configure({
        codec: encConfig.audioCodec,
        sampleRate: audioSampleRate,
        numberOfChannels: 2,
        bitrate: RECORD_AUDIO_BPS
      });
    }

    // Switch WebGL renderer drawing buffer directly to native 1080x1920
    if (beforeRender) beforeRender();
    this.renderer.setPixelRatio(1);
    this.renderer.setSize(RECORD_WIDTH, RECORD_HEIGHT, false);

    const recordCamera = cameraSource.clone();
    recordCamera.aspect = RECORD_WIDTH / RECORD_HEIGHT;
    recordCamera.updateProjectionMatrix();

    let encodedFrames = 0;

    try {
      for (let i = 0; i < totalFrames; i++) {
        if (this.cancelRequested || encoderError) break;

        const t = i / RECORD_FPS;

        // 1. Update scene, rigs, attached props, shot cuts/eases, and captions for exact timestamp t
        let captionWord = '';
        if (prepareFrame) {
          const res = prepareFrame(t, recordCamera);
          if (res && res.captionWord) captionWord = res.captionWord;
        }

        // 2. Render scene natively at 1080x1920 (through shared post composer when enabled)
        if (renderFrame) {
          renderFrame(recordCamera, RECORD_WIDTH, RECORD_HEIGHT);
        } else {
          this.renderer.render(this.scene, recordCamera);
        }

        // 3. Copy 1:1 to offscreen composite canvas
        this.ctx.drawImage(this.renderer.domElement, 0, 0, RECORD_WIDTH, RECORD_HEIGHT);

        // 4. Burn in active single-word caption at native 1080x1920
        if (captionWord) {
          CaptionManager.drawOnCanvas(this.ctx, RECORD_WIDTH, RECORD_HEIGHT, captionWord);
        }

        // 5. Encode with exact deterministic 30fps timestamp & duration
        const tsUs = Math.round(i * frameDurationUs);
        const durUs = Math.round((i + 1) * frameDurationUs) - tsUs;
        const frame = new VideoFrame(this.offscreen, {
          timestamp: tsUs,
          duration: durUs
        });

        videoEncoder.encode(frame, { keyFrame: i % RECORD_FPS === 0 });
        frame.close();
        encodedFrames++;

        // Backpressure so memory stays bounded on long takes (40s–180s+)
        while (videoEncoder.encodeQueueSize > 8 && !encoderError && !this.cancelRequested) {
          await new Promise((r) => setTimeout(r, 4));
        }

        if (onTick) {
          onTick(t, exactDuration, encodedFrames, totalFrames);
        }

        // Yield to browser event loop cleanly so script never gets killed / UI stays responsive
        await new Promise((r) => setTimeout(r, 0));
      }

      if (encoderError) throw encoderError;

      // Flush video encoder
      await videoEncoder.flush();
      videoEncoder.close();

      // Encode offline-rendered audio with exact ducking & timing
      if (hasAudio && audioEncoder && !this.cancelRequested) {
        await encodeOfflineAudioBuffer(audioBuffer, encConfig.audioCodec, audioEncoder);
        await audioEncoder.flush();
        audioEncoder.close();
      } else if (audioEncoder) {
        try { audioEncoder.close(); } catch { /* ignore */ }
      }

      if (!this.cancelRequested) {
        muxer.finalize();
        const blob = new Blob([target.buffer], { type: encConfig.mime });
        const actualDuration = encodedFrames / RECORD_FPS;
        const measuredMbps = actualDuration > 0 ? (blob.size * 8) / (actualDuration * 1_000_000) : 0;

        this.lastResult = {
          blob,
          ext: encConfig.ext,
          mime: encConfig.mime,
          label: encConfig.label,
          sizeBytes: blob.size,
          frameCount: encodedFrames,
          duration: actualDuration,
          fps: RECORD_FPS,
          measuredMbps
        };

        if (autoDownload) {
          this.saveResult(this.lastResult);
        }

        if (onStop) onStop(this.lastResult);
        return this.lastResult;
      }
      return null;
    } finally {
      this.isRecording = false;
      this.cancelRequested = false;
      try { if (videoEncoder.state !== 'closed') videoEncoder.close(); } catch { /* ignore */ }
      try { if (audioEncoder && audioEncoder.state !== 'closed') audioEncoder.close(); } catch { /* ignore */ }
      this.renderer.setPixelRatio(savedPixelRatio);
      if (afterRender) afterRender();
    }
  }

  saveResult(result = this.lastResult) {
    if (!result || !result.blob) return null;
    const sizeMB = result.sizeBytes / (1024 * 1024);
    if (sizeMB > 200) {
      const msg = `Warning: Exported video is ${sizeMB.toFixed(1)} MB (above 200 MB).`;
      console.warn(msg);
      try { alert(msg); } catch { /* ignore */ }
    }
    const filename = `roblox-short-1080x1920-${Date.now()}.${result.ext}`;
    const url = URL.createObjectURL(result.blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = filename;
    a.style.display = 'none';
    document.body.appendChild(a);
    a.click();
    a.remove();
    setTimeout(() => URL.revokeObjectURL(url), 60_000);
    return filename;
  }

  stop() {
    if (!this.isRecording) return;
    this.cancelRequested = true;
  }
}
