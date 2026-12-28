import { CaptionManager } from './captions.js';

export const RECORD_WIDTH = 1080;
export const RECORD_HEIGHT = 1920;
export const RECORD_FPS = 30;
export const RECORD_VIDEO_BPS = 14_000_000; // 14 Mbps (>= 12 Mbps required)
export const RECORD_AUDIO_BPS = 192_000;

export function selectBestRecorderMimeType() {
  const candidates = [
    // Prefer MP4 with H.264 + AAC first
    { mime: 'video/mp4;codecs="avc1.42E01E,mp4a.40.2"', ext: 'mp4', label: 'MP4 (H.264 + AAC)' },
    { mime: 'video/mp4;codecs="avc1.4D4028,mp4a.40.2"', ext: 'mp4', label: 'MP4 (H.264 + AAC)' },
    { mime: 'video/mp4;codecs="avc1.640028,mp4a.40.2"', ext: 'mp4', label: 'MP4 (H.264 + AAC)' },
    { mime: 'video/mp4;codecs=avc1,mp4a', ext: 'mp4', label: 'MP4 (H.264 + AAC)' },
    { mime: 'video/mp4', ext: 'mp4', label: 'MP4' },
    // Fallback to WebM with audio (Opus)
    { mime: 'video/webm;codecs="vp9,opus"', ext: 'webm', label: 'WebM (VP9 + Opus Audio)' },
    { mime: 'video/webm;codecs="vp8,opus"', ext: 'webm', label: 'WebM (VP8 + Opus Audio)' },
    { mime: 'video/webm;codecs=vp9', ext: 'webm', label: 'WebM (VP9)' },
    { mime: 'video/webm', ext: 'webm', label: 'WebM' }
  ];

  for (const c of candidates) {
    try {
      if (typeof MediaRecorder !== 'undefined' && MediaRecorder.isTypeSupported(c.mime)) {
        return c;
      }
    } catch {
      // ignore unsupported mime query errors
    }
  }
  return { mime: '', ext: 'webm', label: 'WebM (Default)' };
}

export class ShortsVideoRecorder {
  constructor(renderer, scene) {
    this.renderer = renderer;
    this.scene = scene;
    this.isRecording = false;
    this.mediaRecorder = null;
    this.chunks = [];
    this.offscreen = document.createElement('canvas');
    this.offscreen.width = RECORD_WIDTH;
    this.offscreen.height = RECORD_HEIGHT;
    this.ctx = this.offscreen.getContext('2d');
    this.intervalId = null;
    this.startTime = 0;
    this.formatInfo = selectBestRecorderMimeType();
    this.savedPixelRatio = 1;
    this.onRestore = null;
  }

  /**
   * Starts native 1080x1920 @ 30fps, 14 Mbps recording.
   * Renders the scene directly at 1080x1920 first (never copying a low-res viewport),
   * burns in active single-word captions at 1080x1920, and mixes Web Audio tracks into the file.
   */
  start({
    duration = 30,
    audioStream = null,
    prepareFrame = null, // (timeSec, recordCamera) => { captionWord }
    onTick = null,
    onStop = null,
    beforeRender = null,
    afterRender = null,
    cameraSource = null
  }) {
    if (this.isRecording) return null;

    this.formatInfo = selectBestRecorderMimeType();
    this.chunks = [];
    this.offscreen.width = RECORD_WIDTH;
    this.offscreen.height = RECORD_HEIGHT;

    // Save renderer state so we restore viewport crisply afterward
    this.savedPixelRatio = this.renderer.getPixelRatio();
    this.onRestore = () => {
      this.renderer.setPixelRatio(this.savedPixelRatio);
      if (afterRender) afterRender();
    };

    // Switch WebGL renderer drawing buffer directly to native 1080x1920 (CSS stays responsive!)
    if (beforeRender) beforeRender();
    this.renderer.setPixelRatio(1);
    this.renderer.setSize(RECORD_WIDTH, RECORD_HEIGHT, false);

    // Clone/use dedicated 9:16 recording camera so viewport camera aspect stays intact
    const recordCamera = cameraSource.clone();
    recordCamera.aspect = RECORD_WIDTH / RECORD_HEIGHT;
    recordCamera.updateProjectionMatrix();

    // Capture stream at locked 30 fps (use manual requestFrame if available for exact pacing)
    let stream;
    let videoTrack = null;
    let useManualFrame = false;
    try {
      stream = this.offscreen.captureStream(0);
      videoTrack = stream.getVideoTracks()[0];
      if (videoTrack && typeof videoTrack.requestFrame === 'function') {
        useManualFrame = true;
      } else {
        stream = this.offscreen.captureStream(RECORD_FPS);
      }
    } catch {
      stream = this.offscreen.captureStream(RECORD_FPS);
    }

    // Attach audio tracks directly into the recorded MediaStream
    if (audioStream) {
      audioStream.getAudioTracks().forEach((track) => {
        stream.addTrack(track);
      });
    }

    const recorderOpts = {
      videoBitsPerSecond: RECORD_VIDEO_BPS,
      audioBitsPerSecond: RECORD_AUDIO_BPS
    };
    if (this.formatInfo.mime) {
      recorderOpts.mimeType = this.formatInfo.mime;
    }

    try {
      this.mediaRecorder = new MediaRecorder(stream, recorderOpts);
    } catch {
      // Last-resort fallback without explicit mime/audio bitrate if browser rejected combination
      this.mediaRecorder = new MediaRecorder(stream, {
        videoBitsPerSecond: RECORD_VIDEO_BPS
      });
      this.formatInfo = { mime: this.mediaRecorder.mimeType || 'video/webm', ext: 'webm', label: 'WebM' };
    }

    this.mediaRecorder.ondataavailable = (e) => {
      if (e.data && e.data.size > 0) this.chunks.push(e.data);
    };

    this.mediaRecorder.onstop = () => {
      const mime = this.formatInfo.mime || (this.mediaRecorder.mimeType || 'video/webm');
      const ext = mime.includes('mp4') ? 'mp4' : 'webm';
      const blob = new Blob(this.chunks, { type: mime });
      const url = URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = url;
      a.download = `roblox-short-1080x1920-${Date.now()}.${ext}`;
      a.click();
      setTimeout(() => URL.revokeObjectURL(url), 10000);

      if (this.onRestore) {
        this.onRestore();
        this.onRestore = null;
      }
      if (onStop) onStop({ ext, mime, sizeBytes: blob.size });
    };

    this.isRecording = true;
    this.startTime = performance.now();
    this.mediaRecorder.start(250);

    const frameIntervalMs = 1000 / RECORD_FPS;
    let frameIndex = 0;

    const renderTick = () => {
      if (!this.isRecording) return;
      const elapsedSec = (performance.now() - this.startTime) / 1000;
      const clampedTime = Math.min(duration, elapsedSec);

      // Update timeline, rigs, shot cuts, and camera pose for this exact timestamp
      let captionWord = '';
      if (prepareFrame) {
        const res = prepareFrame(clampedTime, recordCamera);
        if (res && res.captionWord) captionWord = res.captionWord;
      }

      // 1. Render scene straight into native 1080x1920 WebGL buffer
      this.renderer.render(this.scene, recordCamera);

      // 2. Copy 1:1 with zero rescaling onto 1080x1920 composite canvas
      this.ctx.drawImage(this.renderer.domElement, 0, 0, RECORD_WIDTH, RECORD_HEIGHT);

      // 3. Burn in active single-word caption at native 1080x1920 resolution
      if (captionWord) {
        CaptionManager.drawOnCanvas(this.ctx, RECORD_WIDTH, RECORD_HEIGHT, captionWord);
      }

      // 4. Push locked frame into stream
      if (useManualFrame && videoTrack) {
        try {
          videoTrack.requestFrame();
        } catch {
          // ignore if track ended
        }
      }

      frameIndex++;
      if (onTick) {
        onTick(clampedTime, duration, frameIndex);
      }

      if (elapsedSec >= duration) {
        this.stop();
      }
    };

    // Render frame 0 immediately, then tick at locked 30fps
    renderTick();
    this.intervalId = setInterval(renderTick, frameIntervalMs);

    return this.formatInfo;
  }

  stop() {
    if (!this.isRecording) return;
    this.isRecording = false;
    if (this.intervalId) {
      clearInterval(this.intervalId);
      this.intervalId = null;
    }
    if (this.mediaRecorder && this.mediaRecorder.state !== 'inactive') {
      this.mediaRecorder.stop();
    } else if (this.onRestore) {
      this.onRestore();
      this.onRestore = null;
    }
  }
}
