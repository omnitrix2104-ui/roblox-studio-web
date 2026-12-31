import * as THREE from 'three';
import { createStudTexture, createTextBubbleTexture } from './textures.js';

// Exact Roblox Studio default part dimensions in Studs (1 unit = 1 stud)
export const PART_DEFAULTS = {
  Block: { size: [4, 1, 2], color: '#A3A2A5' },
  Sphere: { size: [4, 4, 4], color: '#A3A2A5' },
  Wedge: { size: [4, 2, 4], color: '#A3A2A5' },
  Cylinder: { size: [2, 4, 2], color: '#A3A2A5' },
  CornerWedge: { size: [2, 2, 2], color: '#A3A2A5' }
};

function createWedgeGeometry() {
  // Unit 1x1x1 WedgePart centered at (0,0,0), sloped from (z=+0.5, y=-0.5) to (z=-0.5, y=+0.5)
  const geo = new THREE.BufferGeometry();
  const vertices = new Float32Array([
    // Bottom face (y = -0.5)
    -0.5, -0.5, -0.5,   0.5, -0.5, -0.5,   0.5, -0.5,  0.5,
    -0.5, -0.5, -0.5,   0.5, -0.5,  0.5,  -0.5, -0.5,  0.5,
    // Back face (z = -0.5)
    -0.5, -0.5, -0.5,  -0.5,  0.5, -0.5,   0.5,  0.5, -0.5,
    -0.5, -0.5, -0.5,   0.5,  0.5, -0.5,   0.5, -0.5, -0.5,
    // Sloped top/front face
    -0.5,  0.5, -0.5,  -0.5, -0.5,  0.5,   0.5, -0.5,  0.5,
    -0.5,  0.5, -0.5,   0.5, -0.5,  0.5,   0.5,  0.5, -0.5,
    // Left triangle (x = -0.5)
    -0.5, -0.5, -0.5,  -0.5, -0.5,  0.5,  -0.5,  0.5, -0.5,
    // Right triangle (x = +0.5)
     0.5, -0.5, -0.5,   0.5,  0.5, -0.5,   0.5, -0.5,  0.5
  ]);
  geo.setAttribute('position', new THREE.BufferAttribute(vertices, 3));
  geo.computeVertexNormals();
  return geo;
}

function createCornerWedgeGeometry() {
  // Unit 1x1x1 CornerWedgePart centered at (0,0,0), apex at (0.5, 0.5, -0.5)
  const geo = new THREE.BufferGeometry();
  const vertices = new Float32Array([
    // Bottom face (y = -0.5)
    -0.5, -0.5, -0.5,   0.5, -0.5, -0.5,   0.5, -0.5,  0.5,
    -0.5, -0.5, -0.5,   0.5, -0.5,  0.5,  -0.5, -0.5,  0.5,
    // Back face (z = -0.5)
    -0.5, -0.5, -0.5,   0.5,  0.5, -0.5,   0.5, -0.5, -0.5,
    // Right face (x = 0.5)
     0.5, -0.5, -0.5,   0.5,  0.5, -0.5,   0.5, -0.5,  0.5,
    // Front-left sloped faces
    -0.5, -0.5,  0.5,   0.5, -0.5,  0.5,   0.5,  0.5, -0.5,
    -0.5, -0.5, -0.5,  -0.5, -0.5,  0.5,   0.5,  0.5, -0.5
  ]);
  geo.setAttribute('position', new THREE.BufferAttribute(vertices, 3));
  geo.computeVertexNormals();
  return geo;
}

export const MATERIAL_TYPES = [
  'Plastic', 'SmoothPlastic', 'Neon', 'Metal', 'Glass',
  'Wood', 'Concrete', 'Brick', 'Fabric', 'Grass', 'Sand',
  'Ice', 'Forcefield', 'Mirror', 'Asphalt'
];

export const MATERIAL_DEFAULTS = {
  Plastic: { roughness: 0.52, metalness: 0.0 },
  SmoothPlastic: { roughness: 0.30, metalness: 0.0 },
  Neon: { roughness: 0.25, metalness: 0.0 },
  Metal: { roughness: 0.28, metalness: 0.88 },
  Glass: { roughness: 0.08, metalness: 0.0 },
  Wood: { roughness: 0.68, metalness: 0.0 },
  Concrete: { roughness: 0.88, metalness: 0.0 },
  Brick: { roughness: 0.82, metalness: 0.0 },
  Fabric: { roughness: 0.94, metalness: 0.0 },
  Grass: { roughness: 0.88, metalness: 0.0 },
  Sand: { roughness: 0.92, metalness: 0.0 },
  Ice: { roughness: 0.12, metalness: 0.05 },
  Forcefield: { roughness: 0.2, metalness: 0.0 },
  Mirror: { roughness: 0.02, metalness: 1.0 },
  Asphalt: { roughness: 0.92, metalness: 0.0 }
};

const _matTileCache = new Map();
function getMaterialTilePair(kind) {
  if (_matTileCache.has(kind)) return _matTileCache.get(kind);
  const sz = 256;
  const c = document.createElement('canvas');
  c.width = sz; c.height = sz;
  const ctx = c.getContext('2d');
  const b = document.createElement('canvas');
  b.width = sz; b.height = sz;
  const btx = b.getContext('2d');

  let s = kind.charCodeAt(0) * 131 + kind.length * 47 + 19;
  const rnd = () => { s = (s * 1664525 + 1013904223) >>> 0; return s / 4294967296; };

  ctx.fillStyle = '#E6E6E6';
  ctx.fillRect(0, 0, sz, sz);
  btx.fillStyle = '#808080';
  btx.fillRect(0, 0, sz, sz);

  if (kind === 'Brick') {
    // Mortar bed
    ctx.fillStyle = '#BDB9B2';
    ctx.fillRect(0, 0, sz, sz);
    btx.fillStyle = '#282828';
    btx.fillRect(0, 0, sz, sz);
    const rows = 8;
    const cols = 4;
    const bh = sz / rows;
    const bw = sz / cols;
    const m = 3;
    for (let r = 0; r < rows; r++) {
      const off = (r % 2) * (bw * 0.5);
      for (let col = -1; col <= cols; col++) {
        const x = col * bw + off + m;
        const y = r * bh + m;
        const tone = Math.round(212 + (rnd() - 0.5) * 44);
        const warm = Math.round((rnd() - 0.5) * 16);
        ctx.fillStyle = `rgb(${Math.min(255, tone + warm)},${tone},${Math.max(0, tone - warm)})`;
        ctx.fillRect(x, y, bw - m * 2, bh - m * 2);
        // Subtle bevel highlight/shadow
        ctx.fillStyle = 'rgba(255,255,255,0.12)';
        ctx.fillRect(x, y, bw - m * 2, 2);
        ctx.fillStyle = 'rgba(0,0,0,0.16)';
        ctx.fillRect(x, y + bh - m * 2 - 2, bw - m * 2, 2);
        // Bump brick face raised
        const bt = Math.round(185 + (rnd() - 0.5) * 35);
        btx.fillStyle = `rgb(${bt},${bt},${bt})`;
        btx.fillRect(x, y, bw - m * 2, bh - m * 2);
      }
    }
    // Fine masonry speckle
    for (let i = 0; i < 600; i++) {
      const px = rnd() * sz, py = rnd() * sz;
      ctx.fillStyle = rnd() > 0.5 ? 'rgba(255,255,255,0.08)' : 'rgba(0,0,0,0.09)';
      ctx.fillRect(px, py, 2, 2);
    }
  } else if (kind === 'Wood') {
    const planks = 6;
    const ph = sz / planks;
    for (let p = 0; p < planks; p++) {
      const y = p * ph;
      const base = Math.round(220 + (rnd() - 0.5) * 34);
      ctx.fillStyle = `rgb(${base},${Math.round(base * 0.96)},${Math.round(base * 0.90)})`;
      ctx.fillRect(0, y, sz, ph);
      // Organic grain streaks
      for (let g = 0; g < 18; g++) {
        const gy = y + rnd() * ph;
        const alpha = 0.06 + rnd() * 0.14;
        ctx.fillStyle = rnd() > 0.45 ? `rgba(70,45,25,${alpha})` : `rgba(255,245,230,${alpha})`;
        ctx.fillRect(0, gy, sz, 1 + rnd() * 2);
        btx.fillStyle = `rgba(110,110,110,${alpha * 2})`;
        btx.fillRect(0, gy, sz, 1.5);
      }
      // Plank seam
      ctx.fillStyle = 'rgba(0,0,0,0.34)';
      ctx.fillRect(0, y + ph - 2, sz, 2);
      btx.fillStyle = '#1C1C1C';
      btx.fillRect(0, y + ph - 2, sz, 2);
    }
  } else if (kind === 'Concrete') {
    ctx.fillStyle = '#DFDFDC';
    ctx.fillRect(0, 0, sz, sz);
    // Soft mottled patches
    for (let i = 0; i < 90; i++) {
      const rad = 10 + rnd() * 28;
      const v = Math.round(198 + rnd() * 44);
      ctx.fillStyle = `rgba(${v},${v},${v - 2},0.22)`;
      ctx.beginPath();
      ctx.arc(rnd() * sz, rnd() * sz, rad, 0, Math.PI * 2);
      ctx.fill();
    }
    // Fine aggregate speckle
    for (let i = 0; i < 1600; i++) {
      const v = Math.round(175 + rnd() * 68);
      ctx.fillStyle = `rgba(${v},${v},${v},0.35)`;
      const px = rnd() * sz, py = rnd() * sz;
      ctx.fillRect(px, py, 2, 2);
      btx.fillStyle = `rgb(${v},${v},${v})`;
      btx.fillRect(px, py, 2, 2);
    }
    // Subtle expansion joint cross
    ctx.fillStyle = 'rgba(0,0,0,0.16)';
    ctx.fillRect(0, sz / 2 - 1, sz, 2);
    ctx.fillRect(sz / 2 - 1, 0, 2, sz);
    btx.fillStyle = '#383838';
    btx.fillRect(0, sz / 2 - 1, sz, 2);
    btx.fillRect(sz / 2 - 1, 0, 2, sz);
  } else if (kind === 'Asphalt') {
    ctx.fillStyle = '#8F9096';
    ctx.fillRect(0, 0, sz, sz);
    for (let i = 0; i < 65; i++) {
      const v = Math.round(122 + rnd() * 42);
      ctx.fillStyle = `rgba(${v},${v},${v + 2},0.26)`;
      ctx.beginPath();
      ctx.arc(rnd() * sz, rnd() * sz, 12 + rnd() * 24, 0, Math.PI * 2);
      ctx.fill();
    }
    for (let i = 0; i < 3200; i++) {
      const v = Math.round(90 + rnd() * 115);
      const px = rnd() * sz, py = rnd() * sz;
      const d = rnd() > 0.7 ? 3 : 2;
      ctx.fillStyle = `rgba(${v},${v},${v},0.55)`;
      ctx.fillRect(px, py, d, d);
      btx.fillStyle = `rgb(${v},${v},${v})`;
      btx.fillRect(px, py, d, d);
    }
  } else if (kind === 'Metal') {
    ctx.fillStyle = '#E4E7EC';
    ctx.fillRect(0, 0, sz, sz);
    // Fine horizontal brushed grain
    for (let y = 0; y < sz; y++) {
      const v = Math.round(215 + (rnd() - 0.5) * 32);
      ctx.fillStyle = `rgb(${v},${v + 2},${v + 5})`;
      ctx.fillRect(0, y, sz, 1);
      btx.fillStyle = `rgb(${Math.round(115 + (rnd() - 0.5) * 40)},128,128)`;
      btx.fillRect(0, y, sz, 1);
    }
    // Panel seam border & corner rivets
    ctx.strokeStyle = 'rgba(0,0,0,0.28)';
    ctx.lineWidth = 3;
    ctx.strokeRect(2, 2, sz - 4, sz - 4);
    btx.strokeStyle = '#303030';
    btx.lineWidth = 3;
    btx.strokeRect(2, 2, sz - 4, sz - 4);
    [[14, 14], [sz - 14, 14], [14, sz - 14], [sz - 14, sz - 14]].forEach(([rx, ry]) => {
      ctx.fillStyle = 'rgba(0,0,0,0.32)';
      ctx.beginPath(); ctx.arc(rx, ry, 4, 0, Math.PI * 2); ctx.fill();
      btx.fillStyle = '#D8D8D8';
      btx.beginPath(); btx.arc(rx, ry, 4, 0, Math.PI * 2); btx.fill();
    });
  } else if (kind === 'Grass') {
    ctx.fillStyle = '#CFD8C2';
    ctx.fillRect(0, 0, sz, sz);
    for (let i = 0; i < 60; i++) {
      const g = Math.round(190 + rnd() * 52);
      ctx.fillStyle = `rgba(${Math.round(g * 0.85)},${g},${Math.round(g * 0.72)},0.30)`;
      ctx.beginPath();
      ctx.arc(rnd() * sz, rnd() * sz, 14 + rnd() * 24, 0, Math.PI * 2);
      ctx.fill();
    }
    for (let i = 0; i < 1400; i++) {
      const px = rnd() * sz, py = rnd() * sz;
      const h = 4 + rnd() * 7;
      ctx.strokeStyle = rnd() > 0.45 ? 'rgba(65,110,45,0.42)' : 'rgba(220,245,190,0.42)';
      ctx.lineWidth = 1.5;
      ctx.beginPath();
      ctx.moveTo(px, py);
      ctx.lineTo(px + (rnd() - 0.5) * 4, py - h);
      ctx.stroke();
      btx.strokeStyle = rnd() > 0.5 ? '#B8B8B8' : '#585858';
      btx.beginPath(); btx.moveTo(px, py); btx.lineTo(px, py - h); btx.stroke();
    }
  } else if (kind === 'Sand') {
    ctx.fillStyle = '#EFE6D2';
    ctx.fillRect(0, 0, sz, sz);
    // Gentle wind ripples
    for (let y = 0; y < sz; y += 14) {
      ctx.strokeStyle = 'rgba(170,145,105,0.22)';
      ctx.lineWidth = 5;
      ctx.beginPath();
      for (let x = 0; x <= sz; x += 16) {
        const wy = y + Math.sin((x / sz) * Math.PI * 2) * 4;
        if (x === 0) ctx.moveTo(x, wy); else ctx.lineTo(x, wy);
      }
      ctx.stroke();
    }
    for (let i = 0; i < 2400; i++) {
      const v = Math.round(195 + rnd() * 55);
      const px = rnd() * sz, py = rnd() * sz;
      ctx.fillStyle = `rgba(${v},${Math.round(v * 0.94)},${Math.round(v * 0.80)},0.45)`;
      ctx.fillRect(px, py, 2, 2);
      btx.fillStyle = `rgb(${v},${v},${v})`;
      btx.fillRect(px, py, 2, 2);
    }
  } else if (kind === 'Fabric') {
    for (let y = 0; y < sz; y += 8) {
      ctx.fillStyle = y % 16 === 0 ? '#D8D8D8' : '#F0F0F0';
      ctx.fillRect(0, y, sz, 4);
      btx.fillStyle = y % 16 === 0 ? '#9E9E9E' : '#646464';
      btx.fillRect(0, y, sz, 4);
    }
    for (let x = 0; x < sz; x += 8) {
      ctx.fillStyle = x % 16 === 0 ? 'rgba(0,0,0,0.08)' : 'rgba(255,255,255,0.08)';
      ctx.fillRect(x, 0, 4, sz);
    }
  } else if (kind === 'Ice') {
    ctx.fillStyle = '#E8F5FF';
    ctx.fillRect(0, 0, sz, sz);
    ctx.strokeStyle = 'rgba(255,255,255,0.65)';
    ctx.lineWidth = 2;
    for (let i = 0; i < 18; i++) {
      ctx.beginPath();
      const sx = rnd() * sz, sy = rnd() * sz;
      ctx.moveTo(sx, sy);
      ctx.lineTo(sx + (rnd() - 0.5) * 90, sy + (rnd() - 0.5) * 90);
      ctx.stroke();
    }
  }

  const map = new THREE.CanvasTexture(c);
  map.wrapS = THREE.RepeatWrapping;
  map.wrapT = THREE.RepeatWrapping;
  map.colorSpace = THREE.SRGBColorSpace;
  map.anisotropy = 4;

  const bumpMap = new THREE.CanvasTexture(b);
  bumpMap.wrapS = THREE.RepeatWrapping;
  bumpMap.wrapT = THREE.RepeatWrapping;
  bumpMap.anisotropy = 4;

  const pair = { map, bumpMap };
  _matTileCache.set(kind, pair);
  return pair;
}

export function createRobloxMaterial(colorHex = '#A3A2A5', materialType = 'Plastic', transparency = 0, studRepeat = [2, 2]) {
  const color = new THREE.Color(colorHex);
  const opacity = Math.max(0.05, 1 - transparency);
  const transparent = transparency > 0 || materialType === 'Glass';

  if (materialType === 'Neon') {
    return new THREE.MeshStandardMaterial({
      color,
      emissive: color,
      emissiveIntensity: 1.6,
      roughness: 0.25,
      metalness: 0.0,
      transparent: false,
      opacity: 1.0
    });
  }

  if (materialType === 'Glass') {
    return new THREE.MeshPhysicalMaterial({
      color,
      roughness: 0.08,
      metalness: 0.05,
      transparent: true,
      opacity: 0.35
    });
  }

  if (materialType === 'Ice') {
    const pair = getMaterialTilePair('Ice');
    const map = pair.map.clone();
    map.repeat.set(Math.max(1, Math.round(studRepeat[0] / 4)), Math.max(1, Math.round(studRepeat[1] / 4)));
    map.needsUpdate = true;
    return new THREE.MeshPhysicalMaterial({
      color,
      map,
      roughness: 0.12,
      metalness: 0.05,
      transmission: 0.55,
      thickness: 0.5,
      transparent: true,
      opacity: 0.78
    });
  }

  if (materialType === 'Forcefield') {
    return new THREE.ShaderMaterial({
      uniforms: {
        uColor: { value: color.clone() },
        uOpacity: { value: Math.max(0.15, Math.min(0.9, opacity)) }
      },
      vertexShader: `
        varying vec3 vNormal;
        varying vec3 vViewDir;
        varying vec3 vWorldPos;
        void main() {
          vec4 wp = modelMatrix * vec4(position, 1.0);
          vWorldPos = wp.xyz;
          vNormal = normalize(mat3(modelMatrix) * normal);
          vViewDir = normalize(cameraPosition - wp.xyz);
          gl_Position = projectionMatrix * viewMatrix * wp;
        }
      `,
      fragmentShader: `
        uniform vec3 uColor;
        uniform float uOpacity;
        varying vec3 vNormal;
        varying vec3 vViewDir;
        varying vec3 vWorldPos;
        void main() {
          vec3 n = normalize(vNormal);
          if (!gl_FrontFacing) n = -n;
          float ndotv = abs(dot(n, normalize(vViewDir)));
          float fresnel = pow(1.0 - ndotv, 2.2);
          float bands = 0.5 + 0.5 * sin(vWorldPos.y * 8.0) * sin(vWorldPos.x * 5.0 + vWorldPos.z * 5.0);
          vec3 rimCol = mix(uColor, vec3(1.0), fresnel * 0.65);
          float alpha = clamp((0.08 + fresnel * 0.85 + bands * 0.08) * uOpacity, 0.04, 0.92);
          gl_FragColor = vec4(rimCol * (1.0 + fresnel * 0.8), alpha);
        }
      `,
      transparent: true,
      depthWrite: false,
      side: THREE.DoubleSide
    });
  }

  if (materialType === 'Mirror') {
    return new THREE.MeshStandardMaterial({
      color: new THREE.Color('#F2F4F8'),
      roughness: 0.02,
      metalness: 1.0,
      transparent: false,
      opacity: 1.0
    });
  }

  if (['Wood', 'Concrete', 'Brick', 'Fabric', 'Grass', 'Sand', 'Metal', 'Asphalt'].includes(materialType)) {
    const md = MATERIAL_DEFAULTS[materialType] || { roughness: 0.7, metalness: 0.0 };
    const pair = getMaterialTilePair(materialType);
    const rx = Math.max(1, Math.round(studRepeat[0] / (materialType === 'Asphalt' ? 8 : 4)));
    const ry = Math.max(1, Math.round(studRepeat[1] / (materialType === 'Asphalt' ? 8 : 4)));
    const map = pair.map.clone();
    map.repeat.set(rx, ry);
    map.needsUpdate = true;
    const bumpMap = pair.bumpMap.clone();
    bumpMap.repeat.set(rx, ry);
    bumpMap.needsUpdate = true;
    return new THREE.MeshStandardMaterial({
      color,
      map,
      bumpMap,
      bumpScale: materialType === 'Brick' ? 0.14 : materialType === 'Asphalt' ? 0.08 : materialType === 'Wood' ? 0.07 : 0.05,
      roughness: md.roughness,
      metalness: md.metalness,
      transparent,
      opacity
    });
  }

  if (materialType === 'SmoothPlastic') {
    return new THREE.MeshStandardMaterial({
      color,
      roughness: 0.30,
      metalness: 0.0,
      transparent,
      opacity
    });
  }

  // Default: Classic Roblox Plastic with stud texture
  const studTex = createStudTexture(studRepeat[0], studRepeat[1], false);
  return new THREE.MeshStandardMaterial({
    color,
    map: studTex,
    roughness: 0.52,
    metalness: 0.0,
    transparent,
    opacity
  });
}

let partCounter = 1;

export function createRobloxPart(shape = 'Block', options = {}) {
  const def = PART_DEFAULTS[shape] || PART_DEFAULTS.Block;
  const size = options.size || [...def.size];
  const color = options.color || def.color;
  const materialType = options.material || 'Plastic';
  const transparency = options.transparency ?? 0;

  let geometry;
  if (shape === 'Sphere') {
    geometry = new THREE.SphereGeometry(0.5, 28, 20);
  } else if (shape === 'Cylinder') {
    geometry = new THREE.CylinderGeometry(0.5, 0.5, 1, 28);
  } else if (shape === 'Wedge') {
    geometry = createWedgeGeometry();
  } else if (shape === 'CornerWedge') {
    geometry = createCornerWedgeGeometry();
  } else {
    geometry = new THREE.BoxGeometry(1, 1, 1);
  }

  const mat = createRobloxMaterial(color, materialType, transparency, [Math.max(1, size[0]), Math.max(1, size[2])]);
  const mesh = new THREE.Mesh(geometry, mat);
  mesh.scale.set(size[0], size[1], size[2]);
  mesh.castShadow = true;
  mesh.receiveShadow = true;

  const name = options.name || `${shape}${partCounter++}`;
  mesh.name = name;
  mesh.userData = {
    isRobloxObject: true,
    className: shape === 'Wedge' ? 'WedgePart' : shape === 'CornerWedge' ? 'CornerWedgePart' : 'Part',
    shape,
    brickColor: color,
    materialType,
    transparency,
    anchored: options.anchored ?? true,
    studSize: [...size],
    pivot: Array.isArray(options.pivot) ? [...options.pivot] : [0, 0, 0]
  };

  if (options.position) {
    mesh.position.set(options.position[0], options.position[1], options.position[2]);
  } else {
    mesh.position.set(0, size[1] / 2, 0);
  }

  return mesh;
}

export function createTextBubble(text = 'Subscribe!', position = [0, 6.5, 0], options = {}) {
  const tex = createTextBubbleTexture(text);
  const mat = new THREE.SpriteMaterial({ map: tex, transparent: true });
  const sprite = new THREE.Sprite(mat);
  const textHeightStuds = Number(options.textHeightStuds ?? 0.35);
  const heightScale = (textHeightStuds / 0.35) * 1.4;
  const widthScale = (textHeightStuds / 0.35) * 4.5;
  sprite.scale.set(widthScale, heightScale, 1);
  sprite.position.set(position[0], position[1], position[2]);
  sprite.name = `TextBubble_${partCounter++}`;
  sprite.userData = {
    isRobloxObject: true,
    className: 'BillboardGui',
    shape: 'TextBubble',
    bubbleText: text,
    textHeightStuds,
    constantScreenSize: Boolean(options.constantScreenSize ?? false),
    baseBubbleSize: [widthScale, heightScale],
    brickColor: '#FFFFFF',
    materialType: 'SmoothPlastic',
    transparency: 0
  };
  return sprite;
}
