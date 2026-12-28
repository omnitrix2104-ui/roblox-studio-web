let captionCounter = 1;

export class CaptionManager {
  constructor() {
    // Array<{ id: string, word: string, inTime: number, outTime: number }>
    this.captions = [];
  }

  getAll() {
    return this.captions;
  }

  getSorted() {
    return [...this.captions].sort((a, b) => a.inTime - b.inTime);
  }

  addCaption(word, inTime, outTime) {
    const cleanWord = String(word || '').trim().split(/\s+/)[0] || 'WORD';
    const start = Number(Math.max(0, Number(inTime) || 0).toFixed(2));
    const end = Number(Math.max(start + 0.05, Number(outTime) || (start + 0.45)).toFixed(2));
    const entry = {
      id: `cap_${Date.now()}_${captionCounter++}`,
      word: cleanWord,
      inTime: start,
      outTime: end
    };
    this.captions.push(entry);
    this.captions.sort((a, b) => a.inTime - b.inTime);
    return entry;
  }

  updateCaption(id, patch = {}) {
    const entry = this.captions.find((c) => c.id === id);
    if (!entry) return null;
    if (patch.word !== undefined) {
      const cleaned = String(patch.word).trim().split(/\s+/)[0];
      if (cleaned !== undefined) entry.word = cleaned;
    }
    if (patch.inTime !== undefined) {
      entry.inTime = Number(Math.max(0, Number(patch.inTime) || 0).toFixed(2));
    }
    if (patch.outTime !== undefined) {
      entry.outTime = Number(Math.max(entry.inTime + 0.05, Number(patch.outTime) || 0.1).toFixed(2));
    }
    this.captions.sort((a, b) => a.inTime - b.inTime);
    return entry;
  }

  deleteCaption(id) {
    const idx = this.captions.findIndex((c) => c.id === id);
    if (idx < 0) return false;
    this.captions.splice(idx, 1);
    return true;
  }

  getActiveWord(time) {
    let active = '';
    for (const c of this.captions) {
      if (time >= c.inTime && time < c.outTime) {
        active = c.word;
      }
    }
    return active;
  }

  // Fixed viral Shorts caption style: big white bold with black outline, ~2/3 down the frame
  static drawOnCanvas(ctx, width, height, word) {
    if (!word) return;
    const fontSize = Math.round(height * 0.058); // ~111px at 1920 tall
    const strokeWidth = Math.max(4, Math.round(fontSize * 0.17));
    const y = Math.round(height * 0.67);
    const x = Math.round(width / 2);

    ctx.save();
    ctx.font = `900 ${fontSize}px "Arial Black", "Impact", "Segoe UI", system-ui, sans-serif`;
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.lineJoin = 'round';
    ctx.miterLimit = 2;

    // Subtle crisp drop shadow for legibility over bright scenes
    ctx.shadowColor = 'rgba(0, 0, 0, 0.55)';
    ctx.shadowBlur = Math.round(fontSize * 0.18);
    ctx.shadowOffsetX = 0;
    ctx.shadowOffsetY = Math.round(fontSize * 0.06);

    ctx.strokeStyle = '#000000';
    ctx.lineWidth = strokeWidth;
    ctx.strokeText(word.toUpperCase(), x, y);

    ctx.shadowColor = 'transparent';
    ctx.fillStyle = '#FFFFFF';
    ctx.fillText(word.toUpperCase(), x, y);
    ctx.restore();
  }

  serialize() {
    return this.captions.map((c) => ({ ...c }));
  }

  deserialize(data) {
    this.captions = Array.isArray(data)
      ? data.map((c) => ({
          id: c.id || `cap_${Date.now()}_${captionCounter++}`,
          word: String(c.word || '').trim().split(/\s+/)[0] || '',
          inTime: Number(c.inTime) || 0,
          outTime: Number(c.outTime) || 0.45
        }))
      : [];
    this.captions.sort((a, b) => a.inTime - b.inTime);
  }
}
