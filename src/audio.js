let clipCounter = 1;

export const AUDIO_TRACKS = ['voice', 'effects', 'music'];

function arrayBufferToBase64(buffer) {
  const bytes = new Uint8Array(buffer);
  const chunkSize = 0x8000;
  let binary = '';
  for (let i = 0; i < bytes.length; i += chunkSize) {
    binary += String.fromCharCode.apply(null, bytes.subarray(i, i + chunkSize));
  }
  return btoa(binary);
}

function base64ToArrayBuffer(base64) {
  const binary = atob(base64);
  const len = binary.length;
  const bytes = new Uint8Array(len);
  for (let i = 0; i < len; i++) {
    bytes[i] = binary.charCodeAt(i);
  }
  return bytes.buffer;
}

export class AudioTrackManager {
  constructor() {
    this.ctx = null;
    this.masterGain = null;
    this.mediaStreamDest = null;
    this.trackGains = {};
    this.trackVolumes = { voice: 1.0, effects: 1.0, music: 0.7 };
    this.trackMuted = { voice: false, effects: false, music: false };
    this.duckingEnabled = true;
    this.duckLevel = 0.25; // music ducks to 25% under voice

    // Clip metadata array (lightweight for undo/UI)
    this.clips = [];
    // In-memory caches keyed by clip.id
    this.buffers = new Map();
    this.rawBase64 = new Map();
    this.waveformPeaks = new Map();

    // Active scheduled sources
    this.activeSources = [];
    this.isPlaying = false;
  }

  ensureContext() {
    if (!this.ctx) {
      const AudioCtx = window.AudioContext || window.webkitAudioContext;
      this.ctx = new AudioCtx();
      this.masterGain = this.ctx.createGain();
      this.masterGain.gain.value = 1.0;

      // Route to BOTH live speakers and MediaStream destination for video recording!
      this.mediaStreamDest = this.ctx.createMediaStreamDestination();
      this.masterGain.connect(this.ctx.destination);
      this.masterGain.connect(this.mediaStreamDest);

      AUDIO_TRACKS.forEach((track) => {
        const g = this.ctx.createGain();
        g.gain.value = this.trackMuted[track] ? 0 : this.trackVolumes[track];
        g.connect(this.masterGain);
        this.trackGains[track] = g;
      });
    }
    return this.ctx;
  }

  async resume() {
    const ctx = this.ensureContext();
    if (ctx.state === 'suspended') {
      await ctx.resume();
    }
  }

  getAudioStream() {
    this.ensureContext();
    return this.mediaStreamDest.stream;
  }

  computePeaks(audioBuffer, numBars = 48) {
    const channelData = audioBuffer.getChannelData(0);
    const blockSize = Math.max(1, Math.floor(channelData.length / numBars));
    const peaks = [];
    for (let i = 0; i < numBars; i++) {
      let sum = 0;
      const start = i * blockSize;
      const end = Math.min(channelData.length, start + blockSize);
      for (let j = start; j < end; j++) {
        const v = Math.abs(channelData[j]);
        if (v > sum) sum = v;
      }
      peaks.push(Number(Math.min(1, sum).toFixed(2)));
    }
    return peaks;
  }

  async importFile(file, track = 'voice', defaultStartTime = 0) {
    const safeTrack = AUDIO_TRACKS.includes(track) ? track : 'voice';
    const ctx = this.ensureContext();
    await this.resume();

    const arrayBuffer = await file.arrayBuffer();
    const base64 = arrayBufferToBase64(arrayBuffer);
    const decoded = await ctx.decodeAudioData(arrayBuffer.slice(0));

    const id = `aud_${Date.now()}_${clipCounter++}`;
    const duration = Number(decoded.duration.toFixed(2));
    const clip = {
      id,
      name: file.name || `clip-${clipCounter}`,
      track: safeTrack,
      mimeType: file.type || 'audio/mpeg',
      duration,
      startTime: Number(Math.max(0, defaultStartTime).toFixed(2)),
      offset: 0,
      volume: 1.0,
      trimStart: 0,
      trimEnd: duration
    };

    this.clips.push(clip);
    this.buffers.set(id, decoded);
    this.rawBase64.set(id, base64);
    this.waveformPeaks.set(id, this.computePeaks(decoded));
    return clip;
  }

  getEffectiveStart(clip) {
    return Math.max(0, (Number(clip.startTime) || 0) + (Number(clip.offset) || 0));
  }

  getClipsForTrack(track) {
    return this.clips
      .filter((c) => c.track === track)
      .sort((a, b) => this.getEffectiveStart(a) - this.getEffectiveStart(b));
  }

  getEffectiveDuration(clip) {
    const end = Math.min(clip.duration, Math.max(clip.trimStart + 0.05, clip.trimEnd));
    return Math.max(0, end - clip.trimStart);
  }

  updateClip(id, patch = {}) {
    const clip = this.clips.find((c) => c.id === id);
    if (!clip) return null;
    if (patch.name !== undefined) clip.name = String(patch.name);
    if (patch.track && AUDIO_TRACKS.includes(patch.track)) clip.track = patch.track;
    if (patch.startTime !== undefined) clip.startTime = Number(Math.max(0, Number(patch.startTime) || 0).toFixed(2));
    if (patch.offset !== undefined) clip.offset = Number(Math.max(-2, Math.min(2, Number(patch.offset) || 0)).toFixed(2));
    if (patch.volume !== undefined) clip.volume = Number(Math.max(0, Math.min(2, Number(patch.volume) || 0)).toFixed(2));
    if (patch.trimStart !== undefined) {
      clip.trimStart = Number(Math.max(0, Math.min(clip.duration - 0.05, Number(patch.trimStart) || 0)).toFixed(2));
      if (clip.trimEnd <= clip.trimStart + 0.05) {
        clip.trimEnd = Number(Math.min(clip.duration, clip.trimStart + 0.05).toFixed(2));
      }
    }
    if (patch.trimEnd !== undefined) {
      clip.trimEnd = Number(Math.max(clip.trimStart + 0.05, Math.min(clip.duration, Number(patch.trimEnd) || clip.duration)).toFixed(2));
    }
    return clip;
  }

  deleteClip(id) {
    const idx = this.clips.findIndex((c) => c.id === id);
    if (idx < 0) return false;
    this.clips.splice(idx, 1);
    // Keep buffer/base64 cached in memory so Undo can immediately restore it!
    return true;
  }

  setTrackVolume(track, volume) {
    if (!AUDIO_TRACKS.includes(track)) return;
    this.trackVolumes[track] = Math.max(0, Math.min(1.5, Number(volume) || 0));
    if (this.trackGains[track] && this.ctx && !this.isPlaying) {
      this.trackGains[track].gain.setValueAtTime(
        this.trackMuted[track] ? 0 : this.trackVolumes[track],
        this.ctx.currentTime
      );
    }
  }

  setTrackMuted(track, muted) {
    if (!AUDIO_TRACKS.includes(track)) return;
    this.trackMuted[track] = Boolean(muted);
    if (this.trackGains[track] && this.ctx) {
      this.trackGains[track].gain.setValueAtTime(
        this.trackMuted[track] ? 0 : this.trackVolumes[track],
        this.ctx.currentTime
      );
    }
  }

  // Merge overlapping active voice intervals so music ducks smoothly without pumping
  getMergedVoiceIntervals(fromTime = 0, maxTime = 600) {
    if (this.trackMuted.voice) return [];
    const intervals = [];
    for (const clip of this.clips) {
      if (clip.track !== 'voice' || clip.volume <= 0) continue;
      const effDur = this.getEffectiveDuration(clip);
      if (effDur <= 0) continue;
      const effStart = this.getEffectiveStart(clip);
      const start = Math.max(fromTime, effStart);
      const end = Math.min(maxTime, effStart + effDur);
      if (end > start) {
        intervals.push([start, end]);
      }
    }
    if (intervals.length === 0) return [];
    intervals.sort((a, b) => a[0] - b[0]);
    const merged = [intervals[0]];
    for (let i = 1; i < intervals.length; i++) {
      const prev = merged[merged.length - 1];
      const cur = intervals[i];
      if (cur[0] <= prev[1] + 0.12) {
        prev[1] = Math.max(prev[1], cur[1]);
      } else {
        merged.push(cur);
      }
    }
    return merged;
  }

  async playFrom(timelineTime = 0, maxDuration = 300) {
    this.stop();
    const ctx = this.ensureContext();
    await this.resume();

    const now = ctx.currentTime + 0.02; // slight scheduling headroom to avoid clicks
    this.isPlaying = true;

    // Reset base track gains
    AUDIO_TRACKS.forEach((track) => {
      const g = this.trackGains[track].gain;
      g.cancelScheduledValues(ctx.currentTime);
      const baseVol = this.trackMuted[track] ? 0 : this.trackVolumes[track];
      g.setValueAtTime(baseVol, ctx.currentTime);
    });

    // Schedule music ducking envelope under voice
    if (this.duckingEnabled && !this.trackMuted.music) {
      const musicGainParam = this.trackGains.music.gain;
      const normalVol = this.trackVolumes.music;
      const duckedVol = normalVol * Math.max(0.02, Math.min(1, this.duckLevel));
      const voiceIntervals = this.getMergedVoiceIntervals(timelineTime, maxDuration);
      const attack = 0.08;
      const release = 0.25;

      musicGainParam.cancelScheduledValues(ctx.currentTime);
      let currentlyDucked = voiceIntervals.length > 0 && voiceIntervals[0][0] <= timelineTime + 0.01;
      musicGainParam.setValueAtTime(currentlyDucked ? duckedVol : normalVol, ctx.currentTime);

      for (const [vStart, vEnd] of voiceIntervals) {
        const relStart = vStart - timelineTime;
        const relEnd = vEnd - timelineTime;
        if (relEnd <= 0) continue;

        const duckStartCtx = now + Math.max(0, relStart - attack);
        const duckFullCtx = now + Math.max(0, relStart);
        const releaseStartCtx = now + Math.max(0, relEnd);
        const releaseEndCtx = now + Math.max(0, relEnd + release);

        if (relStart > 0.01) {
          musicGainParam.setValueAtTime(normalVol, duckStartCtx);
          musicGainParam.linearRampToValueAtTime(duckedVol, duckFullCtx);
        }
        musicGainParam.setValueAtTime(duckedVol, releaseStartCtx);
        musicGainParam.linearRampToValueAtTime(normalVol, releaseEndCtx);
      }
    }

    // Schedule every clip on all tracks
    for (const clip of this.clips) {
      const buffer = this.buffers.get(clip.id);
      if (!buffer) continue;
      const effDur = this.getEffectiveDuration(clip);
      if (effDur <= 0) continue;

      const effStart = this.getEffectiveStart(clip);
      const clipEnd = effStart + effDur;
      if (clipEnd <= timelineTime || effStart >= maxDuration) continue;

      const source = ctx.createBufferSource();
      source.buffer = buffer;

      const clipGain = ctx.createGain();
      clipGain.gain.value = clip.volume;

      source.connect(clipGain);
      clipGain.connect(this.trackGains[clip.track]);

      let when = now;
      let offset = clip.trimStart;
      let playDur = effDur;

      if (effStart >= timelineTime) {
        when = now + (effStart - timelineTime);
        playDur = Math.min(effDur, maxDuration - effStart);
      } else {
        const elapsed = timelineTime - effStart;
        offset = clip.trimStart + elapsed;
        playDur = Math.min(effDur - elapsed, maxDuration - timelineTime);
      }

      if (playDur > 0.01 && offset < buffer.duration) {
        source.start(when, offset, Math.min(playDur, buffer.duration - offset));
        this.activeSources.push({ source, clipGain });
      }
    }
  }

  // Sample-accurate offline render of all 3 tracks + voice-triggered music ducking for fixed-step video export
  async renderOffline(duration, sampleRate = 48000) {
    const hasPlayable = this.clips.some((c) => this.buffers.has(c.id) && !this.trackMuted[c.track] && c.volume > 0);
    if (!hasPlayable || duration <= 0) return null;

    const totalSamples = Math.max(1, Math.ceil(duration * sampleRate));
    const offline = new OfflineAudioContext(2, totalSamples, sampleRate);
    const master = offline.createGain();
    master.gain.value = 1.0;
    master.connect(offline.destination);

    const trackNodes = {};
    AUDIO_TRACKS.forEach((track) => {
      const g = offline.createGain();
      g.gain.value = this.trackMuted[track] ? 0 : this.trackVolumes[track];
      g.connect(master);
      trackNodes[track] = g;
    });

    // Apply exact music ducking under voice
    if (this.duckingEnabled && !this.trackMuted.music) {
      const musicGainParam = trackNodes.music.gain;
      const normalVol = this.trackVolumes.music;
      const duckedVol = normalVol * Math.max(0.02, Math.min(1, this.duckLevel));
      const voiceIntervals = this.getMergedVoiceIntervals(0, duration);
      const attack = 0.08;
      const release = 0.25;

      const startsDucked = voiceIntervals.length > 0 && voiceIntervals[0][0] <= 0.01;
      musicGainParam.setValueAtTime(startsDucked ? duckedVol : normalVol, 0);

      for (const [vStart, vEnd] of voiceIntervals) {
        if (vEnd <= 0) continue;
        if (vStart > 0.01) {
          musicGainParam.setValueAtTime(normalVol, Math.max(0, vStart - attack));
          musicGainParam.linearRampToValueAtTime(duckedVol, Math.max(0, vStart));
        }
        musicGainParam.setValueAtTime(duckedVol, Math.min(duration, vEnd));
        musicGainParam.linearRampToValueAtTime(normalVol, Math.min(duration, vEnd + release));
      }
    }

    for (const clip of this.clips) {
      const buffer = this.buffers.get(clip.id);
      if (!buffer || this.trackMuted[clip.track]) continue;
      const effDur = this.getEffectiveDuration(clip);
      const effStart = this.getEffectiveStart(clip);
      if (effDur <= 0 || effStart >= duration) continue;

      const source = offline.createBufferSource();
      source.buffer = buffer;
      const clipGain = offline.createGain();
      clipGain.gain.value = clip.volume;
      source.connect(clipGain);
      clipGain.connect(trackNodes[clip.track]);

      const playDur = Math.min(effDur, duration - effStart, buffer.duration - clip.trimStart);
      if (playDur > 0.005) {
        source.start(effStart, clip.trimStart, playDur);
      }
    }

    return offline.startRendering();
  }

  stop() {
    this.isPlaying = false;
    for (const item of this.activeSources) {
      try {
        item.source.stop();
        item.source.disconnect();
        item.clipGain.disconnect();
      } catch {
        // already stopped
      }
    }
    this.activeSources = [];
    if (this.ctx) {
      AUDIO_TRACKS.forEach((track) => {
        const g = this.trackGains[track]?.gain;
        if (g) {
          g.cancelScheduledValues(this.ctx.currentTime);
          g.setValueAtTime(this.trackMuted[track] ? 0 : this.trackVolumes[track], this.ctx.currentTime);
        }
      });
    }
  }

  serialize() {
    return {
      duckingEnabled: this.duckingEnabled,
      duckLevel: this.duckLevel,
      trackVolumes: { ...this.trackVolumes },
      trackMuted: { ...this.trackMuted },
      clips: this.clips.map((c) => ({
        id: c.id,
        name: c.name,
        filename: c.filename || c.name,
        track: c.track,
        mimeType: c.mimeType,
        duration: c.duration,
        startTime: c.startTime,
        offset: Number(c.offset) || 0,
        volume: c.volume,
        trimStart: c.trimStart,
        trimEnd: c.trimEnd
      }))
    };
  }

  async deserialize(data) {
    this.stop();
    if (!data) {
      this.clips = [];
      return;
    }
    this.duckingEnabled = data.duckingEnabled !== undefined ? Boolean(data.duckingEnabled) : true;
    this.duckLevel = data.duckLevel !== undefined ? Number(data.duckLevel) : 0.25;
    if (data.trackVolumes) {
      AUDIO_TRACKS.forEach((t) => {
        if (data.trackVolumes[t] !== undefined) this.trackVolumes[t] = Number(data.trackVolumes[t]);
      });
    }
    if (data.trackMuted) {
      AUDIO_TRACKS.forEach((t) => {
        if (data.trackMuted[t] !== undefined) this.trackMuted[t] = Boolean(data.trackMuted[t]);
      });
    }

    const nextClips = [];
    for (const c of data.clips || []) {
      const id = c.id || `aud_${Date.now()}_${clipCounter++}`;
      const clipName = c.filename || c.name || 'Audio Clip';
      const clip = {
        id,
        name: clipName,
        filename: clipName,
        track: AUDIO_TRACKS.includes(c.track) ? c.track : 'voice',
        mimeType: c.mimeType || 'audio/mpeg',
        duration: Number(c.duration) || 1,
        startTime: Number(c.startTime) || 0,
        offset: Number(c.offset) || 0,
        volume: c.volume !== undefined ? Number(c.volume) : 1.0,
        trimStart: Number(c.trimStart) || 0,
        trimEnd: c.trimEnd !== undefined ? Number(c.trimEnd) : (Number(c.duration) || 1)
      };

      // Decode audio bytes if provided (Load Place)
      if (c.dataBase64 && !this.buffers.has(id)) {
        try {
          const ctx = this.ensureContext();
          const buf = base64ToArrayBuffer(c.dataBase64);
          const decoded = await ctx.decodeAudioData(buf.slice(0));
          clip.duration = Number(decoded.duration.toFixed(2));
          if (clip.trimEnd > clip.duration) clip.trimEnd = clip.duration;
          this.buffers.set(id, decoded);
          this.rawBase64.set(id, c.dataBase64);
          this.waveformPeaks.set(id, this.computePeaks(decoded));
        } catch (err) {
          console.warn('Failed to decode saved audio clip:', clip.name, err);
        }
      }

      nextClips.push(clip);
    }
    this.clips = nextClips;
  }

  // Synchronous restore for Undo/Redo using already-cached AudioBuffers
  restoreMetadata(data) {
    this.stop();
    if (!data) return;
    this.duckingEnabled = data.duckingEnabled !== undefined ? Boolean(data.duckingEnabled) : true;
    this.duckLevel = data.duckLevel !== undefined ? Number(data.duckLevel) : 0.25;
    if (data.trackVolumes) this.trackVolumes = { ...data.trackVolumes };
    if (data.trackMuted) this.trackMuted = { ...data.trackMuted };
    this.clips = (data.clips || []).map((c) => ({ ...c }));
  }
}
