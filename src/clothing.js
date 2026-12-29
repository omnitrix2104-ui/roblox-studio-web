import * as THREE from 'three';

// Single-source-of-truth 512x512 UV atlases for R6 Shirts & Pants.
// Every pixel rectangle [x, y, w, h] uses top-left canvas origin (matching PNG templates).
// Three.js BoxGeometry UV face order: +X (right), -X (left), +Y (top), -Y (bottom), +Z (front), -Z (back)
export const SHIRT_UV_ATLAS = {
  torso: {
    front:  [196, 64, 120, 120],
    back:   [380, 64, 120, 120],
    left:   [132, 64, 60, 120],
    right:  [318, 64, 60, 120],
    top:    [196, 12, 120, 48],
    bottom: [196, 188, 120, 48]
  },
  leftArm: {
    front:  [24, 290, 56, 120],
    back:   [84, 290, 56, 120],
    left:   [144, 290, 48, 120],
    right:  [196, 290, 48, 120],
    top:    [24, 246, 56, 40],
    bottom: [24, 414, 56, 40]
  },
  rightArm: {
    front:  [268, 290, 56, 120],
    back:   [328, 290, 56, 120],
    left:   [388, 290, 48, 120],
    right:  [440, 290, 48, 120],
    top:    [268, 246, 56, 40],
    bottom: [268, 414, 56, 40]
  }
};

export const PANTS_UV_ATLAS = {
  leftLeg: {
    front:  [24, 80, 56, 140],
    back:   [84, 80, 56, 140],
    left:   [144, 80, 48, 140],
    right:  [196, 80, 48, 140],
    top:    [24, 34, 56, 42],
    bottom: [24, 224, 56, 42]
  },
  rightLeg: {
    front:  [268, 80, 56, 140],
    back:   [328, 80, 56, 140],
    left:   [388, 80, 48, 140],
    right:  [440, 80, 48, 140],
    top:    [268, 34, 56, 42],
    bottom: [268, 224, 56, 42]
  }
};

// Remaps BoxGeometry UVs so each of the 6 faces reads ONLY its exact atlas rectangle (no repeat/mirror!)
export function applyBoxUVAtlas(geometry, faceRects, texSize = 512) {
  const uv = geometry.attributes.uv;
  if (!uv || uv.count < 24) return geometry;
  const order = ['right', 'left', 'top', 'bottom', 'front', 'back'];

  for (let faceIdx = 0; faceIdx < 6; faceIdx++) {
    const rect = faceRects[order[faceIdx]];
    if (!rect) continue;
    const [x, y, w, h] = rect;
    const u0 = x / texSize;
    const u1 = (x + w) / texSize;
    // Canvas top-left Y -> WebGL flipY=true V coordinate
    const vTop = 1 - y / texSize;
    const vBot = 1 - (y + h) / texSize;

    const base = faceIdx * 4;
    // Standard Three.js BoxGeometry quad vertex UVs: (0,1), (1,1), (0,0), (1,0)
    uv.setXY(base + 0, u0, vTop);
    uv.setXY(base + 1, u1, vTop);
    uv.setXY(base + 2, u0, vBot);
    uv.setXY(base + 3, u1, vBot);
  }
  uv.needsUpdate = true;
  return geometry;
}

// Generates a 512x512 flat Roblox R6 Shirt UV Template matching SHIRT_UV_ATLAS exactly
export function generateShirtUVTemplateDataUrl() {
  const c = document.createElement('canvas');
  c.width = 512;
  c.height = 512;
  const ctx = c.getContext('2d');
  ctx.fillStyle = '#E8E8E4';
  ctx.fillRect(0, 0, 512, 512);

  const drawRect = ([x, y, w, h], fill, label, fg = '#141417') => {
    ctx.fillStyle = fill;
    ctx.fillRect(x, y, w, h);
    ctx.strokeStyle = '#141417';
    ctx.lineWidth = 3;
    ctx.strokeRect(x, y, w, h);
    ctx.fillStyle = fg;
    ctx.font = w < 60 ? 'bold 11px sans-serif' : 'bold 14px sans-serif';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillText(label, x + w / 2, y + h / 2);
  };

  drawRect(SHIRT_UV_ATLAS.torso.front, '#D98245', 'TORSO F');
  drawRect(SHIRT_UV_ATLAS.torso.back, '#C9753C', 'TORSO B');
  drawRect(SHIRT_UV_ATLAS.torso.left, '#B96B35', 'L');
  drawRect(SHIRT_UV_ATLAS.torso.right, '#B96B35', 'R');
  drawRect(SHIRT_UV_ATLAS.torso.top, '#D98245', 'TOP');
  drawRect(SHIRT_UV_ATLAS.torso.bottom, '#B96B35', 'BOT');

  drawRect(SHIRT_UV_ATLAS.leftArm.front, '#4A83BD', 'LA F', '#F0F0EB');
  drawRect(SHIRT_UV_ATLAS.leftArm.back, '#3E6E9E', 'LA B', '#F0F0EB');
  drawRect(SHIRT_UV_ATLAS.leftArm.left, '#36618C', 'L', '#F0F0EB');
  drawRect(SHIRT_UV_ATLAS.leftArm.right, '#36618C', 'R', '#F0F0EB');
  drawRect(SHIRT_UV_ATLAS.leftArm.top, '#4A83BD', 'T', '#F0F0EB');
  drawRect(SHIRT_UV_ATLAS.leftArm.bottom, '#E6E4DE', 'HAND');

  drawRect(SHIRT_UV_ATLAS.rightArm.front, '#4A83BD', 'RA F', '#F0F0EB');
  drawRect(SHIRT_UV_ATLAS.rightArm.back, '#3E6E9E', 'RA B', '#F0F0EB');
  drawRect(SHIRT_UV_ATLAS.rightArm.left, '#36618C', 'L', '#F0F0EB');
  drawRect(SHIRT_UV_ATLAS.rightArm.right, '#36618C', 'R', '#F0F0EB');
  drawRect(SHIRT_UV_ATLAS.rightArm.top, '#4A83BD', 'T', '#F0F0EB');
  drawRect(SHIRT_UV_ATLAS.rightArm.bottom, '#E6E4DE', 'HAND');

  return c.toDataURL('image/png');
}

// Generates a 512x512 flat Roblox R6 Pants UV Template matching PANTS_UV_ATLAS exactly
export function generatePantsUVTemplateDataUrl() {
  const c = document.createElement('canvas');
  c.width = 512;
  c.height = 512;
  const ctx = c.getContext('2d');
  ctx.fillStyle = '#E8E8E4';
  ctx.fillRect(0, 0, 512, 512);

  const drawRect = ([x, y, w, h], fill, label) => {
    ctx.fillStyle = fill;
    ctx.fillRect(x, y, w, h);
    ctx.strokeStyle = '#141417';
    ctx.lineWidth = 3;
    ctx.strokeRect(x, y, w, h);
    ctx.fillStyle = '#F0F0EB';
    ctx.font = w < 60 ? 'bold 11px sans-serif' : 'bold 14px sans-serif';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillText(label, x + w / 2, y + h / 2);
  };

  drawRect(PANTS_UV_ATLAS.leftLeg.front, '#2E4F7C', 'LL F');
  drawRect(PANTS_UV_ATLAS.leftLeg.back, '#264268', 'LL B');
  drawRect(PANTS_UV_ATLAS.leftLeg.left, '#1F3656', 'L');
  drawRect(PANTS_UV_ATLAS.leftLeg.right, '#1F3656', 'R');
  drawRect(PANTS_UV_ATLAS.leftLeg.top, '#2E4F7C', 'T');
  drawRect(PANTS_UV_ATLAS.leftLeg.bottom, '#1C1E22', 'SHOE');

  drawRect(PANTS_UV_ATLAS.rightLeg.front, '#2E4F7C', 'RL F');
  drawRect(PANTS_UV_ATLAS.rightLeg.back, '#264268', 'RL B');
  drawRect(PANTS_UV_ATLAS.rightLeg.left, '#1F3656', 'L');
  drawRect(PANTS_UV_ATLAS.rightLeg.right, '#1F3656', 'R');
  drawRect(PANTS_UV_ATLAS.rightLeg.top, '#2E4F7C', 'T');
  drawRect(PANTS_UV_ATLAS.rightLeg.bottom, '#1C1E22', 'SHOE');

  return c.toDataURL('image/png');
}

// Generates a 256x256 flat transparent face decal template (ZERO shading/gradient/highlights)
export function generateFaceTemplateDataUrl() {
  const c = document.createElement('canvas');
  c.width = 256;
  c.height = 256;
  const ctx = c.getContext('2d');
  ctx.clearRect(0, 0, 256, 256);

  ctx.fillStyle = '#111111';
  ctx.beginPath();
  ctx.ellipse(86, 102, 12, 22, 0, 0, Math.PI * 2);
  ctx.ellipse(170, 102, 12, 22, 0, 0, Math.PI * 2);
  ctx.fill();

  ctx.strokeStyle = '#111111';
  ctx.lineWidth = 12;
  ctx.lineCap = 'round';
  ctx.beginPath();
  ctx.arc(128, 134, 48, 0.2 * Math.PI, 0.8 * Math.PI);
  ctx.stroke();

  return c.toDataURL('image/png');
}

export function triggerDownloadDataUrl(dataUrl, filename) {
  const a = document.createElement('a');
  a.href = dataUrl;
  a.download = filename;
  a.click();
}

function loadTextureFromDataUrl(dataUrl, onReady) {
  const loader = new THREE.TextureLoader();
  loader.load(dataUrl, (tex) => {
    tex.colorSpace = THREE.SRGBColorSpace;
    tex.anisotropy = 4;
    onReady(tex);
  });
}

// Applies a 512x512 shirt atlas onto Torso + LeftArm + RightArm using exact SHIRT_UV_ATLAS coordinates
export function applyCustomShirtToRig(rig, dataUrl) {
  if (!rig?.userData?.isR6Rig || !dataUrl) return;
  rig.userData.customShirtDataUrl = dataUrl;
  loadTextureFromDataUrl(dataUrl, (tex) => {
    const { Torso, LeftArm, RightArm } = rig.userData.limbs;
    if (Torso) {
      const geo = new THREE.BoxGeometry(2, 2, 1);
      applyBoxUVAtlas(geo, SHIRT_UV_ATLAS.torso, 512);
      Torso.geometry.dispose();
      Torso.geometry = geo;
      Torso.material = new THREE.MeshStandardMaterial({
        map: tex,
        roughness: 0.28,
        metalness: 0.0
      });
    }
    const applyArm = (pivot, atlas) => {
      if (!pivot) return;
      const mesh = pivot.children.find((m) => m.isMesh && !m.userData?.isHairMesh);
      if (!mesh) return;
      const geo = new THREE.BoxGeometry(1, 2, 1);
      applyBoxUVAtlas(geo, atlas, 512);
      mesh.geometry.dispose();
      mesh.geometry = geo;
      mesh.material = new THREE.MeshStandardMaterial({
        map: tex,
        roughness: 0.28,
        metalness: 0.0
      });
    };
    applyArm(LeftArm, SHIRT_UV_ATLAS.leftArm);
    applyArm(RightArm, SHIRT_UV_ATLAS.rightArm);
  });
}

// Applies a 512x512 pants atlas onto LeftLeg + RightLeg using exact PANTS_UV_ATLAS coordinates
export function applyCustomPantsToRig(rig, dataUrl) {
  if (!rig?.userData?.isR6Rig || !dataUrl) return;
  rig.userData.customPantsDataUrl = dataUrl;
  loadTextureFromDataUrl(dataUrl, (tex) => {
    const { LeftLeg, RightLeg } = rig.userData.limbs;
    const applyLeg = (pivot, atlas) => {
      if (!pivot) return;
      const mesh = pivot.children.find((m) => m.isMesh);
      if (!mesh) return;
      const geo = new THREE.BoxGeometry(1, 2, 1);
      applyBoxUVAtlas(geo, atlas, 512);
      mesh.geometry.dispose();
      mesh.geometry = geo;
      mesh.material = new THREE.MeshStandardMaterial({
        map: tex,
        roughness: 0.28,
        metalness: 0.0
      });
    };
    applyLeg(LeftLeg, PANTS_UV_ATLAS.leftLeg);
    applyLeg(RightLeg, PANTS_UV_ATLAS.rightLeg);
  });
}

// Applies a flat 256x256 face decal directly to the front-only FaceDecal mesh (zero wrap stretching!)
export function applyCustomFaceToRig(rig, dataUrl) {
  if (!rig?.userData?.isR6Rig || !dataUrl) return;
  rig.userData.customFaceDataUrl = dataUrl;
  loadTextureFromDataUrl(dataUrl, (tex) => {
    const decal = rig.userData.faceDecalMesh;
    if (!decal) return;
    decal.material.map = tex;
    decal.material.needsUpdate = true;
  });
}
