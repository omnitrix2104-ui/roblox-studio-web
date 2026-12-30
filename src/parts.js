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
  'Ice', 'Forcefield', 'Mirror'
];

export const MATERIAL_DEFAULTS = {
  Plastic: { roughness: 0.55, metalness: 0.0 },
  SmoothPlastic: { roughness: 0.28, metalness: 0.0 },
  Neon: { roughness: 0.25, metalness: 0.0 },
  Metal: { roughness: 0.35, metalness: 0.85 },
  Glass: { roughness: 0.1, metalness: 0.0 },
  Wood: { roughness: 0.7, metalness: 0.0 },
  Concrete: { roughness: 0.9, metalness: 0.0 },
  Brick: { roughness: 0.85, metalness: 0.0 },
  Fabric: { roughness: 0.95, metalness: 0.0 },
  Grass: { roughness: 0.9, metalness: 0.0 },
  Sand: { roughness: 0.95, metalness: 0.0 },
  Ice: { roughness: 0.1, metalness: 0.0 },
  Forcefield: { roughness: 0.2, metalness: 0.0 },
  Mirror: { roughness: 0.02, metalness: 1.0 }
};

const _matTileCache = new Map();
function getSubtleSurfaceTile(kind) {
  if (_matTileCache.has(kind)) return _matTileCache.get(kind);
  const c = document.createElement('canvas');
  c.width = 128; c.height = 128;
  const ctx = c.getContext('2d');
  ctx.fillStyle = '#EAEAEA';
  ctx.fillRect(0, 0, 128, 128);
  if (kind === 'Wood') {
    for (let y = 0; y < 128; y += 16) {
      ctx.fillStyle = y % 32 === 0 ? '#DFDFDF' : '#EDEDED';
      ctx.fillRect(0, y, 128, 15);
      ctx.fillStyle = '#CECECE';
      ctx.fillRect(0, y + 15, 128, 1);
    }
  } else if (kind === 'Brick') {
    for (let r = 0; r < 4; r++) {
      const y = r * 32;
      const off = (r % 2) * 32;
      ctx.fillStyle = '#D5D5D5';
      ctx.fillRect(0, y, 128, 3);
      for (let x = -32; x < 160; x += 64) {
        ctx.fillStyle = ((x + r * 17) & 32) ? '#EFEFEF' : '#E2E2E2';
        ctx.fillRect(x + off + 2, y + 3, 60, 29);
      }
    }
  } else if (kind === 'Fabric') {
    for (let y = 0; y < 128; y += 4) {
      ctx.fillStyle = y % 8 === 0 ? '#E3E3E3' : '#EFEFEF';
      ctx.fillRect(0, y, 128, 2);
    }
    for (let x = 0; x < 128; x += 8) {
      ctx.fillStyle = 'rgba(0,0,0,0.05)';
      ctx.fillRect(x, 0, 2, 128);
    }
  } else {
    // Concrete / Grass / Sand subtle low-contrast speckle (<=18% contrast)
    let s = kind.charCodeAt(0) * 97 + kind.length * 31;
    const rnd = () => { s = (s * 1664525 + 1013904223) >>> 0; return s / 4294967296; };
    for (let i = 0; i < 420; i++) {
      const v = Math.round(218 + rnd() * 30);
      ctx.fillStyle = `rgb(${v},${v},${v})`;
      const sz = kind === 'Concrete' ? 6 : 3;
      ctx.fillRect(Math.floor(rnd() * 128), Math.floor(rnd() * 128), sz, sz);
    }
  }
  const tex = new THREE.CanvasTexture(c);
  tex.wrapS = THREE.RepeatWrapping;
  tex.wrapT = THREE.RepeatWrapping;
  tex.colorSpace = THREE.SRGBColorSpace;
  _matTileCache.set(kind, tex);
  return tex;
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
      roughness: 0.1,
      metalness: 0.0,
      transparent: true,
      opacity: 0.35
    });
  }

  if (materialType === 'Ice') {
    return new THREE.MeshPhysicalMaterial({
      color,
      roughness: 0.1,
      metalness: 0.0,
      transmission: 0.6,
      thickness: 0.5,
      transparent: true,
      opacity: 0.75
    });
  }

  if (materialType === 'Forcefield') {
    return new THREE.MeshStandardMaterial({
      color,
      emissive: color,
      emissiveIntensity: 0.9,
      roughness: 0.2,
      metalness: 0.0,
      transparent: true,
      opacity: 0.4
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

  if (materialType === 'Metal') {
    return new THREE.MeshStandardMaterial({
      color,
      roughness: 0.35,
      metalness: 0.85,
      transparent,
      opacity
    });
  }

  if (materialType === 'SmoothPlastic') {
    return new THREE.MeshStandardMaterial({
      color,
      roughness: 0.28,
      metalness: 0.0,
      transparent,
      opacity
    });
  }

  if (['Wood', 'Concrete', 'Brick', 'Fabric', 'Grass', 'Sand'].includes(materialType)) {
    const md = MATERIAL_DEFAULTS[materialType];
    const tex = getSubtleSurfaceTile(materialType).clone();
    tex.repeat.set(Math.max(1, Math.round(studRepeat[0] / 2)), Math.max(1, Math.round(studRepeat[1] / 2)));
    tex.needsUpdate = true;
    return new THREE.MeshStandardMaterial({
      color,
      map: tex,
      roughness: md.roughness,
      metalness: md.metalness,
      transparent,
      opacity
    });
  }

  // Default: Flat matte Roblox Plastic (roughness 0.55, metalness 0, no normal/roughness maps)
  const studTex = createStudTexture(studRepeat[0], studRepeat[1], false);
  return new THREE.MeshStandardMaterial({
    color,
    map: studTex,
    roughness: 0.55,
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
