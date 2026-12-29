import * as THREE from 'three';

// Generates a 512x512 flat Roblox R6 Shirt UV Template (no wrinkles, no normal map)
export function generateShirtUVTemplateDataUrl() {
  const c = document.createElement('canvas');
  c.width = 512;
  c.height = 512;
  const ctx = c.getContext('2d');

  ctx.fillStyle = '#E8E8E4';
  ctx.fillRect(0, 0, 512, 512);

  const drawBox = (x, y, w, h, fill, label) => {
    ctx.fillStyle = fill;
    ctx.fillRect(x, y, w, h);
    ctx.strokeStyle = '#141417';
    ctx.lineWidth = 3;
    ctx.strokeRect(x, y, w, h);
    ctx.fillStyle = '#141417';
    ctx.font = 'bold 16px sans-serif';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillText(label, x + w / 2, y + h / 2);
  };

  // Torso template panels
  drawBox(196, 64, 120, 120, '#D98245', 'TORSO FRONT');
  drawBox(380, 64, 120, 120, '#C9753C', 'TORSO BACK');
  drawBox(132, 64, 60, 120, '#B96B35', 'L');
  drawBox(318, 64, 60, 120, '#B96B35', 'R');
  drawBox(196, 12, 120, 48, '#D98245', 'TOP');
  drawBox(196, 188, 120, 48, '#B96B35', 'BOT');

  // Arms template panels
  drawBox(24, 280, 108, 160, '#E6E4DE', 'LEFT ARM F');
  drawBox(140, 280, 108, 160, '#DAD8D2', 'LEFT ARM B');
  drawBox(264, 280, 108, 160, '#E6E4DE', 'RIGHT ARM F');
  drawBox(380, 280, 108, 160, '#DAD8D2', 'RIGHT ARM B');

  return c.toDataURL('image/png');
}

// Generates a 512x512 flat Roblox R6 Pants UV Template (no wrinkles, no normal map)
export function generatePantsUVTemplateDataUrl() {
  const c = document.createElement('canvas');
  c.width = 512;
  c.height = 512;
  const ctx = c.getContext('2d');

  ctx.fillStyle = '#E8E8E4';
  ctx.fillRect(0, 0, 512, 512);

  const drawBox = (x, y, w, h, fill, label) => {
    ctx.fillStyle = fill;
    ctx.fillRect(x, y, w, h);
    ctx.strokeStyle = '#141417';
    ctx.lineWidth = 3;
    ctx.strokeRect(x, y, w, h);
    ctx.fillStyle = '#F0F0EB';
    ctx.font = 'bold 16px sans-serif';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillText(label, x + w / 2, y + h / 2);
  };

  drawBox(24, 64, 108, 180, '#2E4F7C', 'LEFT LEG F');
  drawBox(140, 64, 108, 180, '#264268', 'LEFT LEG B');
  drawBox(264, 64, 108, 180, '#2E4F7C', 'RIGHT LEG F');
  drawBox(380, 64, 108, 180, '#264268', 'RIGHT LEG B');
  drawBox(24, 260, 224, 60, '#264268', 'WAIST FRONT');
  drawBox(264, 260, 224, 60, '#1F3656', 'WAIST BACK');

  return c.toDataURL('image/png');
}

// Generates a 256x256 flat face decal (black lines >= 6px weight, ZERO shading/gradient/blush!)
export function generateFaceTemplateDataUrl(skinColor = '#E6E4DE') {
  const c = document.createElement('canvas');
  c.width = 256;
  c.height = 256;
  const ctx = c.getContext('2d');

  ctx.fillStyle = skinColor;
  ctx.fillRect(0, 0, 256, 256);

  // Classic crisp flat Roblox eyes + smile (>= 6px black lines, zero gradients)
  ctx.fillStyle = '#141417';
  ctx.fillRect(72, 74, 22, 42);
  ctx.fillRect(162, 74, 22, 42);

  ctx.strokeStyle = '#141417';
  ctx.lineWidth = 10;
  ctx.lineCap = 'square';
  ctx.beginPath();
  ctx.moveTo(82, 162);
  ctx.lineTo(128, 186);
  ctx.lineTo(174, 162);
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
    tex.magFilter = THREE.NearestFilter;
    onReady(tex);
  });
}

// Applies a flat shirt image (512x512) onto Torso + Arms (no thickness, no normal map)
export function applyCustomShirtToRig(rig, dataUrl) {
  if (!rig?.userData?.isR6Rig || !dataUrl) return;
  rig.userData.customShirtDataUrl = dataUrl;
  loadTextureFromDataUrl(dataUrl, (tex) => {
    const { Torso, LeftArm, RightArm } = rig.userData.limbs;
    if (Torso) {
      Torso.material = new THREE.MeshStandardMaterial({
        map: tex,
        roughness: 0.28,
        metalness: 0.0
      });
    }
    [LeftArm, RightArm].forEach((pivot) => {
      if (!pivot) return;
      pivot.children.forEach((m) => {
        if (m.isMesh) {
          m.material = new THREE.MeshStandardMaterial({
            map: tex,
            roughness: 0.28,
            metalness: 0.0
          });
        }
      });
    });
  });
}

// Applies a flat pants image (512x512) onto both Legs (no thickness, no normal map)
export function applyCustomPantsToRig(rig, dataUrl) {
  if (!rig?.userData?.isR6Rig || !dataUrl) return;
  rig.userData.customPantsDataUrl = dataUrl;
  loadTextureFromDataUrl(dataUrl, (tex) => {
    const { LeftLeg, RightLeg } = rig.userData.limbs;
    [LeftLeg, RightLeg].forEach((pivot) => {
      if (!pivot) return;
      pivot.children.forEach((m) => {
        if (m.isMesh) {
          m.material = new THREE.MeshStandardMaterial({
            map: tex,
            roughness: 0.28,
            metalness: 0.0
          });
        }
      });
    });
  });
}

// Applies a flat 256x256 face decal centered on the front (+Z) of the Head (wrap on LatheGeometry u=0.5)
export function applyCustomFaceToRig(rig, dataUrl) {
  if (!rig?.userData?.isR6Rig || !dataUrl) return;
  rig.userData.customFaceDataUrl = dataUrl;
  const img = new Image();
  img.onload = () => {
    const head = rig.userData.limbs.Head;
    if (!head) return;
    const skinHex = head.userData?.brickColor || '#E6E4DE';
    const wrap = document.createElement('canvas');
    wrap.width = 512;
    wrap.height = 256;
    const ctx = wrap.getContext('2d');
    ctx.fillStyle = skinHex;
    ctx.fillRect(0, 0, 512, 256);
    // Stamp 256x256 uploaded face cleanly at u = 0.5 (x = 128..384)
    ctx.drawImage(img, 128, 0, 256, 256);
    const tex = new THREE.CanvasTexture(wrap);
    tex.colorSpace = THREE.SRGBColorSpace;
    head.material.map = tex;
    head.material.roughness = 0.28;
    head.material.metalness = 0.0;
    head.material.needsUpdate = true;
  };
  img.src = dataUrl;
}
