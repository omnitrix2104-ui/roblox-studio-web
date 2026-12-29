import * as THREE from 'three';

export const BRICK_COLORS = [
  { name: 'Institutional white', hex: '#F8F8F8' },
  { name: 'Medium stone grey', hex: '#A3A2A5' },
  { name: 'Dark stone grey', hex: '#635F62' },
  { name: 'Really black', hex: '#111111' },
  { name: 'Bright red', hex: '#C4281C' },
  { name: 'Bright orange', hex: '#DA8541' },
  { name: 'Bright yellow', hex: '#F5CD30' },
  { name: 'Bright green', hex: '#4B974B' },
  { name: 'Lime green', hex: '#00FF00' },
  { name: 'Bright blue', hex: '#0D69AC' },
  { name: 'Electric blue', hex: '#0989CF' },
  { name: 'Toothpaste', hex: '#00FFFF' },
  { name: 'Hot pink', hex: '#FF00BF' },
  { name: 'Royal purple', hex: '#6225D1' },
  { name: 'Reddish brown', hex: '#694028' },
  { name: 'Brick yellow', hex: '#D7C59A' },
  { name: 'Light orange', hex: '#EAB892' },
  { name: 'Neon orange', hex: '#D5733D' }
];

// Procedural 1x1 Stud Texture (matching classic Roblox Studio studs)
export function createStudTexture(repeatX = 1, repeatY = 1, isBaseplate = false) {
  const size = 128;
  const canvas = document.createElement('canvas');
  canvas.width = size;
  canvas.height = size;
  const ctx = canvas.getContext('2d');

  ctx.fillStyle = isBaseplate ? '#c8c8c8' : '#efefef';
  ctx.fillRect(0, 0, size, size);

  ctx.strokeStyle = 'rgba(0,0,0,0.12)';
  ctx.lineWidth = 3;
  ctx.strokeRect(1.5, 1.5, size - 3, size - 3);

  const cx = size / 2;
  const cy = size / 2;
  const r = size * 0.28;

  ctx.beginPath();
  ctx.arc(cx + 2, cy + 3, r + 2, 0, Math.PI * 2);
  ctx.fillStyle = 'rgba(0,0,0,0.18)';
  ctx.fill();

  ctx.beginPath();
  ctx.arc(cx, cy, r, 0, Math.PI * 2);
  ctx.fillStyle = isBaseplate ? '#d6d6d6' : '#ffffff';
  ctx.fill();

  ctx.lineWidth = 2;
  ctx.strokeStyle = 'rgba(255,255,255,0.6)';
  ctx.stroke();

  const tex = new THREE.CanvasTexture(canvas);
  tex.wrapS = THREE.RepeatWrapping;
  tex.wrapT = THREE.RepeatWrapping;
  tex.repeat.set(repeatX, repeatY);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.anisotropy = 4;
  return tex;
}

// Crisp flat 256x256 front-only Roblox face decal (transparent background, ZERO highlights/shading/gradients)
export function createFaceDecalTexture(faceType = 'smile') {
  const size = 256;
  const canvas = document.createElement('canvas');
  canvas.width = size;
  canvas.height = size;
  const ctx = canvas.getContext('2d');
  ctx.clearRect(0, 0, size, size);

  const cx = 128;
  const cy = 128;

  if (faceType === 'smile') {
    // Classic flat Roblox ":)" — no eye highlights, no shading
    ctx.fillStyle = '#111111';
    ctx.beginPath();
    ctx.ellipse(cx - 42, cy - 26, 12, 22, 0, 0, Math.PI * 2);
    ctx.ellipse(cx + 42, cy - 26, 12, 22, 0, 0, Math.PI * 2);
    ctx.fill();

    ctx.strokeStyle = '#111111';
    ctx.lineWidth = 12;
    ctx.lineCap = 'round';
    ctx.beginPath();
    ctx.arc(cx, cy + 6, 48, 0.2 * Math.PI, 0.8 * Math.PI);
    ctx.stroke();
  } else if (faceType === 'shocked') {
    // Flat "O_O" shocked face — no shading
    ctx.fillStyle = '#F2F2EE';
    ctx.strokeStyle = '#111111';
    ctx.lineWidth = 9;
    ctx.beginPath();
    ctx.arc(cx - 44, cy - 26, 24, 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();
    ctx.beginPath();
    ctx.arc(cx + 44, cy - 26, 24, 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();

    ctx.fillStyle = '#111111';
    ctx.beginPath();
    ctx.arc(cx - 44, cy - 26, 9, 0, Math.PI * 2);
    ctx.arc(cx + 44, cy - 26, 9, 0, Math.PI * 2);
    ctx.fill();

    ctx.beginPath();
    ctx.ellipse(cx, cy + 40, 22, 30, 0, 0, Math.PI * 2);
    ctx.fill();
  } else if (faceType === 'angry') {
    // Flat ">:(" angry face — no shading
    ctx.fillStyle = '#111111';
    ctx.beginPath();
    ctx.ellipse(cx - 40, cy - 16, 12, 18, 0, 0, Math.PI * 2);
    ctx.ellipse(cx + 40, cy - 16, 12, 18, 0, 0, Math.PI * 2);
    ctx.fill();

    ctx.strokeStyle = '#111111';
    ctx.lineWidth = 12;
    ctx.lineCap = 'round';
    ctx.beginPath();
    ctx.moveTo(cx - 66, cy - 54);
    ctx.lineTo(cx - 18, cy - 34);
    ctx.moveTo(cx + 66, cy - 54);
    ctx.lineTo(cx + 18, cy - 34);
    ctx.stroke();

    ctx.beginPath();
    ctx.arc(cx, cy + 62, 42, 1.2 * Math.PI, 1.8 * Math.PI);
    ctx.stroke();
  } else if (faceType === 'cool') {
    // Flat sunglasses face — ZERO glossy highlight streaks
    ctx.fillStyle = '#111111';
    ctx.fillRect(cx - 82, cy - 46, 68, 38);
    ctx.fillRect(cx + 14, cy - 46, 68, 38);
    ctx.fillRect(cx - 16, cy - 36, 32, 10);

    ctx.strokeStyle = '#111111';
    ctx.lineWidth = 11;
    ctx.lineCap = 'round';
    ctx.beginPath();
    ctx.arc(cx, cy + 12, 38, 0.15 * Math.PI, 0.72 * Math.PI);
    ctx.stroke();
  }

  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.anisotropy = 4;
  return tex;
}

// Legacy compatibility wrapper (returns solid skin + crisp unshaded front decal)
export function createRobloxHeadTexture(skinColor = '#F5CD30', faceType = 'smile') {
  const w = 512;
  const h = 256;
  const canvas = document.createElement('canvas');
  canvas.width = w;
  canvas.height = h;
  const ctx = canvas.getContext('2d');
  ctx.fillStyle = skinColor;
  ctx.fillRect(0, 0, w, h);
  const decal = createFaceDecalTexture(faceType);
  if (decal.image) {
    ctx.drawImage(decal.image, 128, 0, 256, 256);
  }
  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

// Bacon Hair / Roblox Jacket Torso Texture
export function createBaconTorsoTexture() {
  const canvas = document.createElement('canvas');
  canvas.width = 256;
  canvas.height = 256;
  const ctx = canvas.getContext('2d');

  // Dark slate jacket
  ctx.fillStyle = '#1E293B';
  ctx.fillRect(0, 0, 256, 256);

  // Inner grey shirt V-neck
  ctx.fillStyle = '#94A3B8';
  ctx.beginPath();
  ctx.moveTo(92, 0);
  ctx.lineTo(164, 0);
  ctx.lineTo(128, 70);
  ctx.closePath();
  ctx.fill();

  // Jacket zipper & pockets
  ctx.fillStyle = '#CBD5E1';
  ctx.fillRect(124, 65, 8, 191);
  ctx.fillStyle = '#0F172A';
  ctx.fillRect(36, 150, 56, 10);
  ctx.fillRect(164, 150, 56, 10);

  // Subtle Roblox-style square badge on chest
  ctx.strokeStyle = '#E2E8F0';
  ctx.lineWidth = 4;
  ctx.strokeRect(156, 48, 26, 26);

  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

// Classic Roblox Jeans + Sneakers Leg Texture
export function createJeansLegTexture(pantsColor = '#2E4057') {
  const canvas = document.createElement('canvas');
  canvas.width = 128;
  canvas.height = 256;
  const ctx = canvas.getContext('2d');

  ctx.fillStyle = pantsColor;
  ctx.fillRect(0, 0, 128, 212);

  // Seam line
  ctx.fillStyle = 'rgba(0,0,0,0.18)';
  ctx.fillRect(62, 0, 4, 212);

  // White/Dark Sneakers at bottom
  ctx.fillStyle = '#111827';
  ctx.fillRect(0, 212, 128, 28);
  ctx.fillStyle = '#F8FAFC';
  ctx.fillRect(0, 240, 128, 16);

  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

// SpawnLocation Decal Texture
export function createSpawnDecalTexture() {
  const size = 256;
  const canvas = document.createElement('canvas');
  canvas.width = size;
  canvas.height = size;
  const ctx = canvas.getContext('2d');

  ctx.fillStyle = '#A3A2A5';
  ctx.fillRect(0, 0, size, size);

  ctx.strokeStyle = '#FFFFFF';
  ctx.lineWidth = 14;
  ctx.beginPath();
  ctx.arc(128, 128, 86, 0, Math.PI * 2);
  ctx.stroke();

  ctx.fillStyle = '#FFFFFF';
  ctx.beginPath();
  for (let i = 0; i < 8; i++) {
    const angle = (i * Math.PI) / 4;
    const radius = i % 2 === 0 ? 60 : 24;
    const x = 128 + Math.cos(angle) * radius;
    const y = 128 + Math.sin(angle) * radius;
    if (i === 0) ctx.moveTo(x, y);
    else ctx.lineTo(x, y);
  }
  ctx.closePath();
  ctx.fill();

  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

// Floating Speech Bubble / Overhead Tag Sprite Texture
export function createTextBubbleTexture(text = 'Subscribe!') {
  const canvas = document.createElement('canvas');
  canvas.width = 512;
  canvas.height = 160;
  const ctx = canvas.getContext('2d');

  ctx.clearRect(0, 0, 512, 160);

  const x = 16, y = 16, w = 480, h = 104, r = 24;
  ctx.fillStyle = '#ffffff';
  ctx.strokeStyle = '#1f2937';
  ctx.lineWidth = 6;
  ctx.beginPath();
  ctx.moveTo(x + r, y);
  ctx.lineTo(x + w - r, y);
  ctx.quadraticCurveTo(x + w, y, x + w, y + r);
  ctx.lineTo(x + w, y + h - r);
  ctx.quadraticCurveTo(x + w, y + h, x + w - r, y + h);
  ctx.lineTo(280, y + h);
  ctx.lineTo(256, y + h + 28);
  ctx.lineTo(232, y + h);
  ctx.lineTo(x + r, y + h);
  ctx.quadraticCurveTo(x, y + h, x, y + h - r);
  ctx.lineTo(x, y + r);
  ctx.quadraticCurveTo(x, y, x + r, y);
  ctx.closePath();
  ctx.fill();
  ctx.stroke();

  ctx.fillStyle = '#111827';
  ctx.font = 'bold 40px "Segoe UI", sans-serif';
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.fillText(text.slice(0, 24), 256, y + h / 2);

  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

// City Building Sign Texture
export function createSignTexture(title = 'BLOX BURGERS', bg = '#C4281C', fg = '#F5CD30') {
  const canvas = document.createElement('canvas');
  canvas.width = 512;
  canvas.height = 128;
  const ctx = canvas.getContext('2d');

  ctx.fillStyle = bg;
  ctx.fillRect(0, 0, 512, 128);
  ctx.strokeStyle = fg;
  ctx.lineWidth = 8;
  ctx.strokeRect(6, 6, 500, 116);

  ctx.fillStyle = fg;
  ctx.font = '900 54px "Segoe UI", sans-serif';
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.fillText(title, 256, 66);

  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}
