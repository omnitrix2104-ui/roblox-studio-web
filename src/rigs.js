import * as THREE from 'three';
import {
  createFaceDecalTexture,
  createBaconTorsoTexture,
  createShirtDecalTexture,
  createJeansLegTexture
} from './textures.js';

let rigCounter = 1;

export const HAIR_STYLES = [
  { id: 'none', label: 'None (Bald)' },
  { id: 'bacon', label: 'Pal Hair (Bacon)' },
  { id: 'short', label: 'Classic Short' },
  { id: 'swept', label: 'Side Swept' },
  { id: 'curly', label: 'Curly Block' },
  { id: 'ponytail', label: 'Ponytail' },
  { id: 'bun', label: 'Top Bun' },
  { id: 'long', label: 'Long Hair' }
];

export const HAIR_COLORS = [
  { name: 'Dark Brown', hex: '#4A3321' },
  { name: 'Chestnut', hex: '#694028' },
  { name: 'Black', hex: '#1E1D1C' },
  { name: 'Blonde', hex: '#C9A255' },
  { name: 'Auburn', hex: '#7D3B26' },
  { name: 'Slate Grey', hex: '#5D626B' },
  { name: 'Blue', hex: '#2F5E9E' }
];

// Named animation clip specs (length in seconds + stride in studs)
export const RIG_CLIPS = {
  idle:    { length: 2.0, strideStuds: 0.0 },
  idleA:   { length: 2.0, strideStuds: 0.0 },
  idleB:   { length: 2.4, strideStuds: 0.0 },
  idleC:   { length: 1.8, strideStuds: 0.0 },
  walk:    { length: 0.8, strideStuds: 3.5 },
  run:     { length: 0.5, strideStuds: 6.0 },
  hold:    { length: 1.0, strideStuds: 0.0 },
  jump:    { length: 0.78, strideStuds: 0.0 },
  wave:    { length: 1.0, strideStuds: 0.0 },
  dance:   { length: 0.78, strideStuds: 0.0 },
  ragdoll: { length: 1.0, strideStuds: 0.0 }
};

function eulerDegToQuatArr(x, y, z) {
  const q = new THREE.Quaternion().setFromEuler(
    new THREE.Euler(THREE.MathUtils.degToRad(x), THREE.MathUtils.degToRad(y), THREE.MathUtils.degToRad(z))
  );
  return q.toArray();
}

// Built-in reusable named poses (6 limb quaternions + torsoY + headY)
export const DEFAULT_NAMED_POSES = {
  sit: {
    jointRotations: {
      Head: eulerDegToQuatArr(0, 0, 0),
      Torso: eulerDegToQuatArr(0, 0, 0),
      LeftArm: eulerDegToQuatArr(-20, 0, -5),
      RightArm: eulerDegToQuatArr(-20, 0, 5),
      LeftLeg: eulerDegToQuatArr(-90, 0, 0),
      RightLeg: eulerDegToQuatArr(-90, 0, 0)
    },
    torsoY: 2.1,
    headY: 1.0
  },
  grip: {
    jointRotations: {
      Head: eulerDegToQuatArr(4, 0, 0),
      Torso: eulerDegToQuatArr(0, 0, 0),
      LeftArm: eulerDegToQuatArr(-15, 0, 0),
      RightArm: eulerDegToQuatArr(-88, 0, 0),
      LeftLeg: eulerDegToQuatArr(0, 0, 0),
      RightLeg: eulerDegToQuatArr(0, 0, 0)
    },
    torsoY: 3.0,
    headY: 1.0
  },
  wave: {
    jointRotations: {
      Head: eulerDegToQuatArr(0, 0, 8),
      Torso: eulerDegToQuatArr(0, 0, 0),
      LeftArm: eulerDegToQuatArr(0, 0, -4),
      RightArm: eulerDegToQuatArr(-15, 0, 148),
      LeftLeg: eulerDegToQuatArr(0, 0, 0),
      RightLeg: eulerDegToQuatArr(0, 0, 0)
    },
    torsoY: 3.0,
    headY: 1.0
  },
  'look-left': {
    jointRotations: {
      Head: eulerDegToQuatArr(0, 48, 0),
      Torso: eulerDegToQuatArr(0, 10, 0),
      LeftArm: eulerDegToQuatArr(0, 0, -4),
      RightArm: eulerDegToQuatArr(0, 0, 4),
      LeftLeg: eulerDegToQuatArr(0, 0, 0),
      RightLeg: eulerDegToQuatArr(0, 0, 0)
    },
    torsoY: 3.0,
    headY: 1.0
  }
};

// 8 assembled R6 cast presets (head, removable hair, per-limb colors, shirt, pants, face)
export const RIG_PRESETS = {
  Default: {
    name: 'OrangeTee',
    head: '#E8E6E0',
    torso: '#D97B3B',
    leftArm: '#F0F0EB',
    rightArm: '#F0F0EB',
    leftLeg: '#2D4D75',
    rightLeg: '#2D4D75',
    hairStyle: 'short',
    hairColor: '#4A3321',
    clothing: 'classic',
    face: 'smile'
  },
  Noob: {
    name: 'Noob',
    head: '#F5CD30',
    torso: '#0D69AC',
    leftArm: '#F5CD30',
    rightArm: '#F5CD30',
    leftLeg: '#A4BD47',
    rightLeg: '#A4BD47',
    hairStyle: 'none',
    hairColor: '#4A3321',
    clothing: 'classic',
    face: 'smile'
  },
  Bacon: {
    name: 'BaconHair',
    head: '#F5CD30',
    torso: '#2B3544',
    leftArm: '#2B3544',
    rightArm: '#2B3544',
    leftLeg: '#2E4057',
    rightLeg: '#2E4057',
    hairStyle: 'bacon',
    hairColor: '#694028',
    clothing: 'bacon',
    face: 'smile'
  },
  Dummy: {
    name: 'Dummy',
    head: '#A3A2A5',
    torso: '#A3A2A5',
    leftArm: '#A3A2A5',
    rightArm: '#A3A2A5',
    leftLeg: '#A3A2A5',
    rightLeg: '#A3A2A5',
    hairStyle: 'none',
    hairColor: '#5D626B',
    clothing: 'classic',
    face: 'smile'
  },
  Alex: {
    name: 'Alex',
    head: '#F5CD30',
    torso: '#B8453E',
    leftArm: '#B8453E',
    rightArm: '#B8453E',
    leftLeg: '#3A404D',
    rightLeg: '#3A404D',
    hairStyle: 'swept',
    hairColor: '#3B281E',
    clothing: 'classic',
    face: 'cool'
  },
  Maya: {
    name: 'Maya',
    head: '#E8E6E0',
    torso: '#4A9E86',
    leftArm: '#E8E6E0',
    rightArm: '#E8E6E0',
    leftLeg: '#2D3D5C',
    rightLeg: '#2D3D5C',
    hairStyle: 'ponytail',
    hairColor: '#5E3A26',
    clothing: 'classic',
    face: 'smile'
  },
  Coach: {
    name: 'Coach',
    head: '#F5CD30',
    torso: '#6B4C9A',
    leftArm: '#F5CD30',
    rightArm: '#F5CD30',
    leftLeg: '#333640',
    rightLeg: '#333640',
    hairStyle: 'curly',
    hairColor: '#1E1D1C',
    clothing: 'classic',
    face: 'angry'
  },
  Luna: {
    name: 'Luna',
    head: '#E8E6E0',
    torso: '#4A83BD',
    leftArm: '#4A83BD',
    rightArm: '#4A83BD',
    leftLeg: '#4D5566',
    rightLeg: '#4D5566',
    hairStyle: 'bun',
    hairColor: '#7B5434',
    clothing: 'classic',
    face: 'shocked'
  }
};

// Authentic Roblox rounded-cylinder Head geometry (1.2 x 1.2 x 1.2 studs)
function createRobloxHeadGeometry() {
  const pts = [
    new THREE.Vector2(0.0, -0.60),
    new THREE.Vector2(0.42, -0.60),
    new THREE.Vector2(0.55, -0.52),
    new THREE.Vector2(0.60, -0.36),
    new THREE.Vector2(0.60, 0.36),
    new THREE.Vector2(0.55, 0.52),
    new THREE.Vector2(0.42, 0.60),
    new THREE.Vector2(0.0, 0.60)
  ];
  return new THREE.LatheGeometry(pts, 32);
}

// Flat front-of-head face plane (1.2 x 1.2 studs square, zero wrapping/pinching!)
function createFlatFaceDecalGeometry() {
  return new THREE.PlaneGeometry(1.2, 1.2);
}

// Modular attachable 3D Roblox blocky hair meshes (separate child of Head pivot at y=+0.6)
export function createHairMesh(style = 'short', colorHex = '#4A3321') {
  if (!style || style === 'none') return null;
  const g = new THREE.Group();
  g.name = 'HairAccessory';
  g.userData = { isHairAccessory: true, hairStyle: style, hairColor: colorHex };

  const mat = new THREE.MeshStandardMaterial({
    color: new THREE.Color(colorHex),
    roughness: 0.35,
    metalness: 0.0
  });

  const addBox = (w, h, d, x, y, z, rx = 0, ry = 0, rz = 0) => {
    const m = new THREE.Mesh(new THREE.BoxGeometry(w, h, d), mat);
    m.position.set(x, y, z);
    m.rotation.set(rx, ry, rz);
    m.castShadow = true;
    m.userData = { isHairMesh: true };
    g.add(m);
    return m;
  };

  if (style === 'bacon') {
    addBox(1.28, 0.36, 1.28, 0, 0.50, -0.04);
    addBox(1.26, 0.72, 0.28, 0, 0.16, -0.54);
    addBox(0.22, 0.52, 0.68, -0.58, 0.28, -0.18);
    addBox(0.22, 0.52, 0.68, 0.58, 0.28, -0.18);
    [
      { pos: [-0.36, 0.74, 0.30], rot: [0.35, 0, 0.2], scale: [0.36, 0.32, 0.46] },
      { pos: [0.0, 0.78, 0.34], rot: [0.4, 0, -0.05], scale: [0.38, 0.36, 0.50] },
      { pos: [0.36, 0.73, 0.28], rot: [0.3, 0, -0.22], scale: [0.34, 0.30, 0.44] },
      { pos: [-0.22, 0.76, -0.15], rot: [-0.2, 0, 0.15], scale: [0.42, 0.34, 0.46] },
      { pos: [0.24, 0.75, -0.18], rot: [-0.25, 0, -0.15], scale: [0.42, 0.32, 0.46] }
    ].forEach((s) => {
      const spike = new THREE.Mesh(new THREE.ConeGeometry(0.5, 1, 4), mat);
      spike.position.set(...s.pos);
      spike.rotation.set(...s.rot);
      spike.scale.set(...s.scale);
      spike.castShadow = true;
      spike.userData = { isHairMesh: true };
      g.add(spike);
    });
  } else if (style === 'short') {
    addBox(1.26, 0.34, 1.26, 0, 0.50, -0.04);
    addBox(1.22, 0.52, 0.24, 0, 0.22, -0.55);
    addBox(0.18, 0.38, 0.58, -0.58, 0.32, -0.20);
    addBox(0.18, 0.38, 0.58, 0.58, 0.32, -0.20);
    addBox(1.18, 0.18, 0.22, 0, 0.44, 0.52);
  } else if (style === 'swept') {
    addBox(1.28, 0.36, 1.28, 0, 0.50, -0.04);
    addBox(1.24, 0.62, 0.26, 0, 0.20, -0.55);
    addBox(0.20, 0.44, 0.65, -0.58, 0.30, -0.18);
    addBox(0.20, 0.44, 0.65, 0.58, 0.30, -0.18);
    addBox(0.95, 0.28, 0.46, -0.16, 0.58, 0.38, 0.15, 0, -0.18);
  } else if (style === 'curly') {
    addBox(1.26, 0.34, 1.24, 0, 0.48, -0.06);
    [
      [-0.42, 0.66, 0.24], [0.0, 0.72, 0.28], [0.42, 0.66, 0.22],
      [-0.42, 0.68, -0.22], [0.0, 0.72, -0.24], [0.42, 0.68, -0.22],
      [-0.58, 0.38, -0.10], [0.58, 0.38, -0.10], [0, 0.34, -0.58]
    ].forEach(([cx, cy, cz]) => addBox(0.46, 0.38, 0.46, cx, cy, cz));
  } else if (style === 'ponytail') {
    addBox(1.26, 0.36, 1.26, 0, 0.50, -0.04);
    addBox(1.24, 0.56, 0.28, 0, 0.22, -0.54);
    addBox(0.18, 0.44, 0.62, -0.58, 0.30, -0.18);
    addBox(0.18, 0.44, 0.62, 0.58, 0.30, -0.18);
    addBox(0.48, 0.92, 0.42, 0, 0.04, -0.82, 0.28, 0, 0);
  } else if (style === 'bun') {
    addBox(1.26, 0.36, 1.26, 0, 0.50, -0.04);
    addBox(1.24, 0.52, 0.26, 0, 0.24, -0.54);
    addBox(0.20, 0.42, 0.62, -0.58, 0.30, -0.18);
    addBox(0.20, 0.42, 0.62, 0.58, 0.30, -0.18);
    addBox(0.56, 0.48, 0.56, 0, 0.86, -0.14);
  } else if (style === 'long') {
    addBox(1.28, 0.36, 1.28, 0, 0.50, -0.04);
    addBox(1.30, 1.38, 0.32, 0, -0.16, -0.56);
    addBox(0.22, 1.15, 0.56, -0.60, -0.08, -0.22);
    addBox(0.22, 1.15, 0.56, 0.60, -0.08, -0.22);
    addBox(1.18, 0.20, 0.22, 0, 0.44, 0.52);
  }

  return g;
}

function makeLimbMat(colorHex, mapTex = null) {
  return new THREE.MeshStandardMaterial({
    color: mapTex ? 0xffffff : new THREE.Color(colorHex),
    map: mapTex || null,
    roughness: 0.28,
    metalness: 0.0
  });
}

// Rebuilds the face canvas ONLY when the face actually changes (never in render/playback loop!)
export function setRigFace(rig, faceType = 'smile') {
  if (!rig?.userData?.isR6Rig) return;
  if (rig.userData.faceType === faceType && !rig.userData.customFaceDataUrl && rig.userData.faceDecalMesh?.material?.map) {
    return;
  }
  rig.userData.faceType = faceType;
  rig.userData.customFaceDataUrl = null;
  const decal = rig.userData.faceDecalMesh;
  if (decal) {
    decal.material.map = createFaceDecalTexture(faceType);
    decal.material.needsUpdate = true;
  }
}

export function setRigHair(rig, style = 'none', colorHex = null) {
  if (!rig?.userData?.isR6Rig) return;
  const head = rig.userData.limbs?.Head;
  if (!head) return;
  const nextStyle = HAIR_STYLES.some((s) => s.id === style) ? style : 'none';
  const nextColor = colorHex || rig.userData.hairColor || '#4A3321';

  const prev = head.children.filter((c) => c.userData?.isHairAccessory || c.name === 'PalHair');
  prev.forEach((p) => head.remove(p));

  rig.userData.hairStyle = nextStyle;
  rig.userData.hairColor = nextColor;
  const mesh = createHairMesh(nextStyle, nextColor);
  if (mesh) {
    // Head is a neck-pivoted Group, so the head mesh centre sits at local y=+0.6
    mesh.position.set(0, 0.6, 0);
    head.add(mesh);
  }
}

export function setRigLimbColor(rig, limbName, colorHex) {
  if (!rig?.userData?.isR6Rig || !colorHex) return;
  const limb = rig.userData.limbs?.[limbName];
  if (!limb) return;
  if (!rig.userData.limbColors) rig.userData.limbColors = {};
  rig.userData.limbColors[limbName] = colorHex;
  limb.userData.brickColor = colorHex;

  if (limbName === 'Head') {
    const headMesh = limb.userData?.headMesh || (limb.isMesh ? limb : null);
    if (headMesh?.material?.color) {
      headMesh.material.color.set(colorHex);
      headMesh.material.needsUpdate = true;
    }
  } else if (limbName === 'Torso') {
    if (!rig.userData.customShirtDataUrl) {
      limb.material = makeLimbMat(colorHex);
    }
  } else if (limb.isGroup) {
    const isArm = limbName === 'LeftArm' || limbName === 'RightArm';
    const isLeg = limbName === 'LeftLeg' || limbName === 'RightLeg';
    const hasCustomMap = (isArm && rig.userData.customShirtDataUrl) || (isLeg && rig.userData.customPantsDataUrl);
    if (!hasCustomMap) {
      const mainMesh = limb.children.find((m) => m.isMesh && !m.userData?.isHairMesh && !m.userData?.isHandOverlay);
      if (mainMesh) {
        mainMesh.material = makeLimbMat(colorHex);
      }
    }
  }
}

// Capture current full 6-limb pose from a rig (for save/undo/named poses/keyframes)
export function captureRigPose(rig) {
  if (!rig?.userData?.isR6Rig || !rig.userData.limbs) return null;
  const jointRotations = {};
  Object.entries(rig.userData.limbs).forEach(([name, limb]) => {
    jointRotations[name] = limb.quaternion.toArray();
  });
  return {
    jointRotations,
    torsoY: rig.userData.limbs.Torso?.position.y ?? 3.0,
    headY: rig.userData.limbs.Head?.position.y ?? 1.0
  };
}

// Apply a saved pose { jointRotations, torsoY, headY } onto any R6 rig
export function applyRigPose(rig, pose) {
  if (!rig?.userData?.isR6Rig || !pose?.jointRotations) return;
  const limbs = rig.userData.limbs;
  Object.entries(pose.jointRotations).forEach(([name, qArr]) => {
    if (limbs[name] && Array.isArray(qArr) && qArr.length === 4) {
      limbs[name].quaternion.fromArray(qArr);
    }
  });
  if (pose.torsoY !== null && pose.torsoY !== undefined && limbs.Torso) {
    limbs.Torso.position.y = Number(pose.torsoY);
  }
  if (pose.headY !== null && pose.headY !== undefined && limbs.Head) {
    // Convert legacy world headY (~4.6) to Torso-local neck pivot (1.0) if reading v3 saves
    const hy = Number(pose.headY);
    limbs.Head.position.y = hy > 2.5 ? 1.0 : hy;
  }
}

// Builds an exact-proportion R6 Roblox Character Rig with a TRUE joint hierarchy parented to Torso:
// Torso (y=3.0) -> Head (neck pivot local y=+1.0, world 4.0)
//               -> LeftArm / RightArm (shoulder pivot local (±1.5, +0.85, 0), world y=3.85)
//               -> LeftLeg / RightLeg (hip pivot local (±0.5, -1.0, 0), world y=2.0)
export function createR6Rig(presetKey = 'Noob', position = [0, 0, 0]) {
  const preset = RIG_PRESETS[presetKey] || RIG_PRESETS.Noob;
  const rig = new THREE.Group();
  rig.name = `${preset.name}_${rigCounter++}`;
  rig.position.set(position[0], position[1], position[2]);

  rig.userData = {
    isRobloxObject: true,
    isR6Rig: true,
    className: 'Model',
    rigPreset: presetKey,
    faceType: preset.face || 'smile',
    hairStyle: preset.hairStyle || 'none',
    hairColor: preset.hairColor || '#4A3321',
    limbColors: {
      Head: preset.head,
      Torso: preset.torso,
      LeftArm: preset.leftArm,
      RightArm: preset.rightArm,
      LeftLeg: preset.leftLeg,
      RightLeg: preset.rightLeg
    },
    activeAnim: 'idle',
    animSpeed: 1.0,
    limbs: {},
    faceDecalMesh: null
  };

  // Torso: 2 x 2 x 1 studs (root joint at Y = 3.0)
  let torsoMat;
  if (preset.clothing === 'bacon') {
    const jacketTex = createBaconTorsoTexture();
    const sideMat = makeLimbMat(preset.torso);
    const frontMat = makeLimbMat('#ffffff', jacketTex);
    torsoMat = [sideMat, sideMat, sideMat, sideMat, frontMat, sideMat];
  } else if (presetKey !== 'Dummy') {
    const shirtTex = createShirtDecalTexture(preset.torso, preset.head);
    const sideMat = makeLimbMat(preset.torso);
    const fbMat = makeLimbMat('#ffffff', shirtTex);
    torsoMat = [sideMat, sideMat, sideMat, sideMat, fbMat, fbMat];
  } else {
    torsoMat = makeLimbMat(preset.torso);
  }
  const torso = new THREE.Mesh(new THREE.BoxGeometry(2, 2, 1), torsoMat);
  torso.position.set(0, 3, 0);
  torso.name = 'Torso';
  torso.castShadow = true;
  torso.receiveShadow = true;
  torso.userData = { isRobloxLimb: true, parentRig: rig, className: 'Part', brickColor: preset.torso, materialType: 'SmoothPlastic' };
  rig.add(torso);
  rig.userData.limbs.Torso = torso;

  // Head: Neck-pivoted Group parented to Torso at local (0, 1.0, 0) (world neck y=4.0!)
  const headPivot = new THREE.Group();
  headPivot.name = 'Head';
  headPivot.position.set(0, 1.0, 0);

  const headMat = new THREE.MeshStandardMaterial({
    color: new THREE.Color(preset.head),
    roughness: 0.28,
    metalness: 0.0
  });
  const headMesh = new THREE.Mesh(createRobloxHeadGeometry(), headMat);
  headMesh.position.set(0, 0.6, 0); // world y=4.6 when standing
  headMesh.name = 'HeadMesh';
  headMesh.castShadow = true;
  headMesh.receiveShadow = true;
  headMesh.userData = { redirectSelect: headPivot };
  headPivot.add(headMesh);

  headPivot.userData = {
    isRobloxLimb: true,
    parentRig: rig,
    className: 'Part',
    brickColor: preset.head,
    materialType: 'SmoothPlastic',
    headMesh
  };

  // Flat 1.2 x 1.2 face plane squarely on the front (+Z) of the head!
  const faceDecalMat = new THREE.MeshStandardMaterial({
    map: createFaceDecalTexture(preset.face || 'smile'),
    transparent: true,
    alphaTest: 0.02,
    depthWrite: false,
    polygonOffset: true,
    polygonOffsetFactor: -2,
    roughness: 0.45,
    metalness: 0.0,
    side: THREE.FrontSide
  });
  const faceDecal = new THREE.Mesh(createFlatFaceDecalGeometry(), faceDecalMat);
  faceDecal.name = 'FaceDecal';
  faceDecal.position.set(0, 0.6, 0.606);
  faceDecal.userData = { redirectSelect: headPivot, isFaceDecal: true };
  headPivot.add(faceDecal);
  rig.userData.faceDecalMesh = faceDecal;

  torso.add(headPivot);
  rig.userData.limbs.Head = headPivot;

  // Attachable removable hair accessory
  if (preset.hairStyle && preset.hairStyle !== 'none') {
    setRigHair(rig, preset.hairStyle, preset.hairColor);
  }

  // Arms: parented to Torso at shoulder pivots (±1.5, +0.85, 0) -> world y=3.85
  const makeArmPivot = (name, x, color) => {
    const pivot = new THREE.Group();
    pivot.position.set(x, 0.85, 0);
    pivot.name = name;
    pivot.userData = { isRobloxLimb: true, parentRig: rig, className: 'Part', brickColor: color, materialType: 'SmoothPlastic' };
    const mesh = new THREE.Mesh(new THREE.BoxGeometry(1, 2, 1), makeLimbMat(color));
    mesh.position.set(0, -0.85, 0);
    mesh.castShadow = true;
    mesh.receiveShadow = true;
    mesh.userData = { redirectSelect: pivot };
    pivot.add(mesh);
    if (preset.clothing === 'bacon') {
      const hand = new THREE.Mesh(new THREE.BoxGeometry(1.01, 0.45, 1.01), makeLimbMat(preset.head));
      hand.position.set(0, -1.65, 0);
      hand.userData = { redirectSelect: pivot, isHandOverlay: true };
      pivot.add(hand);
    }
    torso.add(pivot);
    rig.userData.limbs[name] = pivot;
  };
  makeArmPivot('LeftArm', -1.5, preset.leftArm);
  makeArmPivot('RightArm', 1.5, preset.rightArm);

  // Legs: parented to Torso at hip pivots (±0.5, -1.0, 0) -> world y=2.0
  const makeLegPivot = (name, x, color) => {
    const pivot = new THREE.Group();
    pivot.position.set(x, -1.0, 0);
    pivot.name = name;
    pivot.userData = { isRobloxLimb: true, parentRig: rig, className: 'Part', brickColor: color, materialType: 'SmoothPlastic' };
    const legTex = presetKey !== 'Dummy' ? createJeansLegTexture(color) : null;
    const mesh = new THREE.Mesh(
      new THREE.BoxGeometry(1, 2, 1),
      legTex ? makeLimbMat('#ffffff', legTex) : makeLimbMat(color)
    );
    mesh.position.set(0, -1.0, 0);
    mesh.castShadow = true;
    mesh.receiveShadow = true;
    mesh.userData = { redirectSelect: pivot };
    pivot.add(mesh);

    // Item 31: Foot IK ankle target sphere (0.6 stud diameter at local (0, -2.0, 0), world y=0 standing)
    const footName = name === 'LeftLeg' ? 'LeftFoot' : 'RightFoot';
    const footSphere = new THREE.Mesh(
      new THREE.SphereGeometry(0.3, 12, 10),
      new THREE.MeshBasicMaterial({ color: 0x22c55e, wireframe: true, transparent: true, opacity: 0.85, depthTest: false })
    );
    footSphere.name = footName;
    footSphere.position.set(0, -2.0, 0);
    footSphere.visible = false;
    footSphere.userData = { isFootTarget: true, isHelper: true, redirectSelect: pivot };
    pivot.add(footSphere);
    rig.userData.footTargets = rig.userData.footTargets || {};
    rig.userData.footTargets[footName] = footSphere;

    torso.add(pivot);
    rig.userData.limbs[name] = pivot;
  };
  makeLegPivot('LeftLeg', -0.5, preset.leftLeg);
  makeLegPivot('RightLeg', 0.5, preset.rightLeg);

  return rig;
}

// Evaluates built-in Roblox R6 procedural clips at time t (seconds).
// Head stays attached to Torso naturally through parenting — NO manual head.position.y hack!
export function applyR6PresetAnimation(rig, t, skipLimbs = null) {
  if (!rig?.userData?.isR6Rig) return;
  const anim = rig.userData.activeAnim || 'idle';
  if (anim === 'custom') return;
  const { Head, Torso, LeftArm, RightArm, LeftLeg, RightLeg } = rig.userData.limbs;
  const canMove = (limb) => !skipLimbs || !skipLimbs.has(limb.uuid);

  if (canMove(Head)) Head.rotation.set(0, 0, 0);
  if (canMove(Torso)) {
    Torso.rotation.set(0, 0, 0);
    Torso.position.y = 3;
  }
  if (canMove(LeftArm)) LeftArm.rotation.set(0, 0, 0);
  if (canMove(RightArm)) RightArm.rotation.set(0, 0, 0);
  if (canMove(LeftLeg)) LeftLeg.rotation.set(0, 0, 0);
  if (canMove(RightLeg)) RightLeg.rotation.set(0, 0, 0);

  const deg = Math.PI / 180;
  if (anim === 'idle' || anim === 'idleA' || anim === 'idleB' || anim === 'idleC') {
    const clipLen = RIG_CLIPS[anim]?.length || 2.0;
    const nm = String(rig.name || 'rig');
    let h = 2166136261;
    for (let i = 0; i < nm.length; i++) {
      h ^= nm.charCodeAt(i);
      h = Math.imul(h, 16777619) >>> 0;
    }
    const phaseOffset = ((h % 1000) / 1000) * Math.PI * 2;
    const phase = (t / clipLen) * Math.PI * 2 + phaseOffset;
    const armAmp = anim === 'idleB' ? 4.2 : anim === 'idleC' ? 2.5 : 3.0;
    const headAmp = anim === 'idleB' ? 12 : anim === 'idleC' ? 8 : 10;
    if (canMove(LeftArm)) LeftArm.rotation.x = Math.sin(phase) * (armAmp * deg);
    if (canMove(RightArm)) RightArm.rotation.x = -Math.sin(phase) * (armAmp * deg);
    if (canMove(Head)) Head.rotation.y = Math.sin(phase) * (headAmp * deg);
  } else if (anim === 'walk') {
    const s = Math.sin((t / RIG_CLIPS.walk.length) * Math.PI * 2);
    if (canMove(LeftLeg)) LeftLeg.rotation.x = s * (30 * deg);
    if (canMove(RightLeg)) RightLeg.rotation.x = -s * (30 * deg);
    if (canMove(LeftArm)) LeftArm.rotation.x = -s * (25 * deg);
    if (canMove(RightArm)) RightArm.rotation.x = s * (25 * deg);
  } else if (anim === 'run') {
    const s = Math.sin((t / RIG_CLIPS.run.length) * Math.PI * 2);
    if (canMove(LeftLeg)) LeftLeg.rotation.x = s * (45 * deg);
    if (canMove(RightLeg)) RightLeg.rotation.x = -s * (45 * deg);
    if (canMove(LeftArm)) LeftArm.rotation.x = -s * (45 * deg);
    if (canMove(RightArm)) RightArm.rotation.x = s * (45 * deg);
    if (canMove(Torso)) Torso.rotation.x = 12 * deg;
  } else if (anim === 'hold') {
    if (canMove(RightArm)) RightArm.rotation.x = -88 * deg;
    if (canMove(LeftArm)) LeftArm.rotation.x = -12 * deg;
    if (canMove(Head)) Head.rotation.x = 4 * deg;
  } else if (anim === 'jump') {
    const hop = Math.abs(Math.sin(t * 4));
    if (canMove(Torso)) Torso.position.y = 3 + hop * 1.2;
    if (canMove(LeftArm)) LeftArm.rotation.x = -2.4 * hop;
    if (canMove(RightArm)) RightArm.rotation.x = -2.4 * hop;
    if (canMove(LeftLeg)) LeftLeg.rotation.x = 0.35 * hop;
    if (canMove(RightLeg)) RightLeg.rotation.x = -0.25 * hop;
  } else if (anim === 'wave') {
    if (canMove(RightArm)) {
      RightArm.rotation.z = 2.6;
      RightArm.rotation.x = Math.sin(t * 8) * 0.35;
    }
    if (canMove(Head)) Head.rotation.z = 0.12;
  } else if (anim === 'dance') {
    const beat = Math.sin(t * 8);
    if (canMove(Torso)) {
      Torso.rotation.y = beat * 0.35;
      Torso.position.y = 3 + Math.abs(beat) * 0.25;
    }
    if (canMove(LeftArm)) LeftArm.rotation.z = -1.2 + beat * 0.6;
    if (canMove(RightArm)) RightArm.rotation.z = 1.2 + beat * 0.6;
    if (canMove(LeftLeg)) LeftLeg.rotation.x = beat * 0.4;
    if (canMove(RightLeg)) RightLeg.rotation.x = -beat * 0.4;
  } else if (anim === 'ragdoll') {
    if (canMove(Torso)) {
      Torso.rotation.x = 1.45;
      Torso.position.y = 0.8;
    }
    if (canMove(LeftArm)) LeftArm.rotation.z = -1.2;
    if (canMove(RightArm)) RightArm.rotation.z = 1.1;
    if (canMove(LeftLeg)) LeftLeg.rotation.x = 1.3;
    if (canMove(RightLeg)) RightLeg.rotation.x = 1.5;
  }
}
