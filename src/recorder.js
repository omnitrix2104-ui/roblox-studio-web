export class ShortsVideoRecorder {
  constructor(sourceCanvas) {
    this.sourceCanvas = sourceCanvas;
    this.isRecording = false;
    this.mediaRecorder = null;
    this.chunks = [];
    this.offscreen = document.createElement('canvas');
    this.ctx = this.offscreen.getContext('2d');
    this.rafId = null;
    this.shortsMode = false;
    this.startTime = 0;
  }

  start(shortsMode = false, onTick) {
    if (this.isRecording) return;
    this.shortsMode = shortsMode;
    this.chunks = [];

    if (shortsMode) {
      // 9:16 portrait 720x1280 for crisp fast Shorts capture
      this.offscreen.width = 720;
      this.offscreen.height = 1280;
    } else {
      this.offscreen.width = this.sourceCanvas.width || 1280;
      this.offscreen.height = this.sourceCanvas.height || 720;
    }

    const drawFrame = () => {
      if (!this.isRecording) return;
      const sw = this.sourceCanvas.width;
      const sh = this.sourceCanvas.height;
      if (sw > 0 && sh > 0) {
        if (this.shortsMode) {
          // Crop center 9:16 region from the 3D viewport
          const targetAspect = 9 / 16;
          const cropH = sh;
          const cropW = Math.min(sw, Math.round(cropH * targetAspect));
          const sx = Math.max(0, Math.round((sw - cropW) / 2));
          this.ctx.drawImage(this.sourceCanvas, sx, 0, cropW, cropH, 0, 0, this.offscreen.width, this.offscreen.height);
        } else {
          this.ctx.drawImage(this.sourceCanvas, 0, 0, this.offscreen.width, this.offscreen.height);
        }
      }
      if (onTick) {
        onTick((performance.now() - this.startTime) / 1000);
      }
      this.rafId = requestAnimationFrame(drawFrame);
    };

    const stream = this.offscreen.captureStream(60);
    const mimeType = MediaRecorder.isTypeSupported('video/webm;codecs=vp9')
      ? 'video/webm;codecs=vp9'
      : 'video/webm';

    this.mediaRecorder = new MediaRecorder(stream, { mimeType, videoBitsPerSecond: 6_000_000 });
    this.mediaRecorder.ondataavailable = (e) => {
      if (e.data && e.data.size > 0) this.chunks.push(e.data);
    };
    this.mediaRecorder.onstop = () => {
      const blob = new Blob(this.chunks, { type: 'video/webm' });
      const url = URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = url;
      a.download = `roblox-shorts-${Date.now()}.webm`;
      a.click();
      setTimeout(() => URL.revokeObjectURL(url), 5000);
    };

    this.isRecording = true;
    this.startTime = performance.now();
    this.mediaRecorder.start(200);
    drawFrame();
  }

  stop() {
    if (!this.isRecording) return;
    this.isRecording = false;
    if (this.rafId) cancelAnimationFrame(this.rafId);
    if (this.mediaRecorder && this.mediaRecorder.state !== 'inactive') {
      this.mediaRecorder.stop();
    }
  }
}
