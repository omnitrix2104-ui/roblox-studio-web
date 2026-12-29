import * as THREE from 'three';
import {
  createRobloxHeadTexture,
  createBaconTorsoTexture,
  createJeansLegTexture
} from './textures.js';

let rigCounter = 1;

export const RIG_PRESETS = {
  Default: {
    name: 'Character',
    head: '#E8E6E0',
    torso: '#D97B3B',     // plain orange tee (muted 30-60% sat)
    leftArm: '#F0F0EB',   // white arms (no pure white)
    rightArm: '#F0F0EB',
    leftLeg: '#2D4D75',   // plain dark blue jeans
    rightLeg: '#2D4D75',
    hair: null,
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
    hair: null,
    clothing: 'classic',
    face: 'smile'
  },
  Bacon: {
    name: 'BaconHair',
    head: '#EAB892',
    torso: '#1E293B',
    leftArm: '#1E293B',
    rightArm: '#1E293B',
    leftLeg: '#2E4057',
    rightLeg: '#2E4057',
    hair: '#694028',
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
    hair: null,
    clothing: 'classic',
    face: 'smile'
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
  const geo = new THREE.LatheGeometry(pts, 28);
  // In Three.js LatheGeometry, u=0.5 (phi=PI) lies at -Z; rotate by PI so the face points +Z (front)
  geo.rotateY(Math.PI);
  return geo;
}

// 3D Spiky Roblox "Pal Hair" (Bacon Hair)
function createBaconHairMesh(colorHex = '#694028') {
  const hairGroup = new THREE.Group();
  hairGroup.name = 'PalHair';
  const mat = new THREE.MeshStandardMaterial({
    color: new THREE.Color(colorHex),
    roughness: 0.35,
    metalness: 0.0
  });

  // Main hair cap
  const cap = new THREE.Mesh(new THREE.BoxGeometry(1.28, 0.42, 1.28), mat);
  cap.position.set(0, 0.48, -0.04);
  cap.castShadow = true;
  hairGroup.add(cap);

  // Back hair curtain
  const back = new THREE.Mesh(new THREE.BoxGeometry(1.26, 0.75, 0.32), mat);
  back.position.set(0, 0.14, -0.54);
  back.castShadow = true;
  hairGroup.add(back);

  // Sideburns
  const leftSide = new THREE.Mesh(new THREE.BoxGeometry(0.22, 0.55, 0.75), mat);
  leftSide.position.set(-0.58, 0.25, -0.15);
  const rightSide = new THREE.Mesh(new THREE.BoxGeometry(0.22, 0.55, 0.75), mat);
  rightSide.position.set(0.58, 0.25, -0.15);
  hairGroup.add(leftSide, rightSide);

  // Iconic spiky bacon tufts on top & front
  const spikes = [
    { pos: [-0.36, 0.74, 0.35], rot: [0.35, 0, 0.2], scale: [0.36, 0.34, 0.48] },
    { pos: [0.0, 0.78, 0.38], rot: [0.4, 0, -0.05], scale: [0.38, 0.38, 0.52] },
    { pos: [0.36, 0.73, 0.32], rot: [0.3, 0, -0.22], scale: [0.34, 0.32, 0.46] },
    { pos: [-0.22, 0.76, -0.15], rot: [-0.2, 0, 0.15], scale: [0.42, 0.36, 0.48] },
    { pos: [0.24, 0.75, -0.18], rot: [-0.25, 0, -0.15], scale: [0.42, 0.34, 0.48] }
  ];
  spikes.forEach((s) => {
    const spike = new THREE.Mesh(new THREE.ConeGeometry(0.5, 1, 4), mat);
    spike.position.set(...s.pos);
    spike.rotation.set(...s.rot);
    spike.scale.set(...s.scale);
    spike.castShadow = true;
    hairGroup.add(spike);
  });

  return hairGroup;
}

function makeLimbMat(colorHex, mapTex = null) {
  return new THREE.MeshStandardMaterial({
    color: mapTex ? 0xffffff : new THREE.Color(colorHex),
    map: mapTex || null,
    roughness: 0.28,
    metalness: 0.0
  });
}

export function setRigFace(rig, faceType = 'smile') {
  if (!rig?.userData?.isR6Rig) return;
  rig.userData.faceType = faceType;
  const head = rig.userData.limbs.Head;
  const skinColor = head.userData.brickColor || '#F5CD30';
  head.material.map = createRobloxHeadTexture(skinColor, faceType);
  head.material.needsUpdate = true;
}

// Builds an exact-proportion R6 Roblox Character Rig (5.0 studs tall)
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
    activeAnim: 'idle',
    animSpeed: 1.0,
    limbs: {}
  };

  // Torso: 2 x 2 x 1 studs (Y = 2 to 4, center at 3)
  let torsoMat;
  if (preset.clothing === 'bacon') {
    const jacketTex = createBaconTorsoTexture();
    const sideMat = makeLimbMat(preset.torso);
    const frontBackMat = makeLimbMat('#ffffff', jacketTex);
    torsoMat = [sideMat, sideMat, sideMat, sideMat, frontBackMat, sideMat];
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

  // Head: Authentic rounded cylinder (1.2 x 1.2 x 1.2 studs, center at Y = 4.6)
  const headTex = createRobloxHeadTexture(preset.head, preset.face || 'smile');
  const headMat = new THREE.MeshStandardMaterial({
    map: headTex,
    roughness: 0.38,
    metalness: 0.04
  });
  const head = new THREE.Mesh(createRobloxHeadGeometry(), headMat);
  head.position.set(0, 4.6, 0);
  head.name = 'Head';
  head.castShadow = true;
  head.receiveShadow = true;
  head.userData = { isRobloxLimb: true, parentRig: rig, className: 'Part', brickColor: preset.head, materialType: 'SmoothPlastic' };
  rig.add(head);
  rig.userData.limbs.Head = head;

  // Optional 3D Bacon Hair
  if (preset.hair) {
    head.add(createBaconHairMesh(preset.hair));
  }

  // Arms: 1 x 2 x 1 studs, pivoted at shoulder (Y = 3.85)
  const armMats = (armColor) => {
    if (preset.clothing === 'bacon') {
      // Jacket sleeve + skin hand at bottom
      return makeLimbMat(armColor);
    }
    return makeLimbMat(armColor);
  };

  const leftArmPivot = new THREE.Group();
  leftArmPivot.position.set(-1.5, 3.85, 0);
  leftArmPivot.name = 'LeftArm';
  leftArmPivot.userData = { isRobloxLimb: true, parentRig: rig, className: 'Part', brickColor: preset.leftArm, materialType: 'SmoothPlastic' };
  const leftArmMesh = new THREE.Mesh(new THREE.BoxGeometry(1, 2, 1), armMats(preset.leftArm));
  leftArmMesh.position.set(0, -0.85, 0);
  leftArmMesh.castShadow = true;
  leftArmMesh.receiveShadow = true;
  leftArmMesh.userData = { redirectSelect: leftArmPivot };
  leftArmPivot.add(leftArmMesh);
  if (preset.clothing === 'bacon') {
    const hand = new THREE.Mesh(new THREE.BoxGeometry(1.01, 0.45, 1.01), makeLimbMat(preset.head));
    hand.position.set(0, -1.65, 0);
    hand.userData = { redirectSelect: leftArmPivot };
    leftArmPivot.add(hand);
  }
  rig.add(leftArmPivot);
  rig.userData.limbs.LeftArm = leftArmPivot;

  const rightArmPivot = new THREE.Group();
  rightArmPivot.position.set(1.5, 3.85, 0);
  rightArmPivot.name = 'RightArm';
  rightArmPivot.userData = { isRobloxLimb: true, parentRig: rig, className: 'Part', brickColor: preset.rightArm, materialType: 'SmoothPlastic' };
  const rightArmMesh = new THREE.Mesh(new THREE.BoxGeometry(1, 2, 1), armMats(preset.rightArm));
  rightArmMesh.position.set(0, -0.85, 0);
  rightArmMesh.castShadow = true;
  rightArmMesh.receiveShadow = true;
  rightArmMesh.userData = { redirectSelect: rightArmPivot };
  rightArmPivot.add(rightArmMesh);
  if (preset.clothing === 'bacon') {
    const hand = new THREE.Mesh(new THREE.BoxGeometry(1.01, 0.45, 1.01), makeLimbMat(preset.head));
    hand.position.set(0, -1.65, 0);
    hand.userData = { redirectSelect: rightArmPivot };
    rightArmPivot.add(hand);
  }
  rig.add(rightArmPivot);
  rig.userData.limbs.RightArm = rightArmPivot;

  // Legs: 1 x 2 x 1 studs, pivoted at hip (Y = 2.0)
  const legTex = preset.clothing === 'bacon' ? createJeansLegTexture(preset.leftLeg) : null;

  const leftLegPivot = new THREE.Group();
  leftLegPivot.position.set(-0.5, 2.0, 0);
  leftLegPivot.name = 'LeftLeg';
  leftLegPivot.userData = { isRobloxLimb: true, parentRig: rig, className: 'Part', brickColor: preset.leftLeg, materialType: 'SmoothPlastic' };
  const leftLegMesh = new THREE.Mesh(new THREE.BoxGeometry(1, 2, 1), makeLimbMat(preset.leftLeg, legTex));
  leftLegMesh.position.set(0, -1.0, 0);
  leftLegMesh.castShadow = true;
  leftLegMesh.receiveShadow = true;
  leftLegMesh.userData = { redirectSelect: leftLegPivot };
  leftLegPivot.add(leftLegMesh);
  rig.add(leftLegPivot);
  rig.userData.limbs.LeftLeg = leftLegPivot;

  const rightLegPivot = new THREE.Group();
  rightLegPivot.position.set(0.5, 2.0, 0);
  rightLegPivot.name = 'RightLeg';
  rightLegPivot.userData = { isRobloxLimb: true, parentRig: rig, className: 'Part', brickColor: preset.rightLeg, materialType: 'SmoothPlastic' };
  const rightLegMesh = new THREE.Mesh(new THREE.BoxGeometry(1, 2, 1), makeLimbMat(preset.rightLeg, legTex));
  rightLegMesh.position.set(0, -1.0, 0);
  rightLegMesh.castShadow = true;
  rightLegMesh.receiveShadow = true;
  rightLegMesh.userData = { redirectSelect: rightLegPivot };
  rightLegPivot.add(rightLegMesh);
  rig.add(rightLegPivot);
  rig.userData.limbs.RightLeg = rightLegPivot;

  return rig;
}

// Evaluates built-in Roblox R6 animations at time t (seconds)
export function applyR6PresetAnimation(rig, t, skipLimbs = null) {
  if (!rig?.userData?.isR6Rig) return;
  const anim = rig.userData.activeAnim || 'idle';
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
  if (anim === 'idle') {
    // 2s loop, torso completely still (no chest breathing), 3° arm sway, 10° head turn
    const phase = (t / 2.0) * Math.PI * 2;
    if (canMove(LeftArm)) LeftArm.rotation.x = Math.sin(phase) * (3 * deg);
    if (canMove(RightArm)) RightArm.rotation.x = -Math.sin(phase) * (3 * deg);
    if (canMove(Head)) Head.rotation.y = Math.sin(phase) * (10 * deg);
  } else if (anim === 'walk') {
    // 0.8s full cycle, 25° arm swing opposite legs, 30° leg swing
    const s = Math.sin((t / 0.8) * Math.PI * 2);
    if (canMove(LeftLeg)) LeftLeg.rotation.x = s * (30 * deg);
    if (canMove(RightLeg)) RightLeg.rotation.x = -s * (30 * deg);
    if (canMove(LeftArm)) LeftArm.rotation.x = -s * (25 * deg);
    if (canMove(RightArm)) RightArm.rotation.x = s * (25 * deg);
  } else if (anim === 'run') {
    // 0.5s cycle, 45° arm swing, 12° forward torso lean
    const s = Math.sin((t / 0.5) * Math.PI * 2);
    if (canMove(LeftLeg)) LeftLeg.rotation.x = s * (45 * deg);
    if (canMove(RightLeg)) RightLeg.rotation.x = -s * (45 * deg);
    if (canMove(LeftArm)) LeftArm.rotation.x = -s * (45 * deg);
    if (canMove(RightArm)) RightArm.rotation.x = s * (45 * deg);
    if (canMove(Torso)) Torso.rotation.x = 12 * deg;
  } else if (anim === 'hold') {
    // Hold object pose: right arm raised straight forward (-90° around X toward +Z front)
    if (canMove(RightArm)) RightArm.rotation.x = -88 * deg;
    if (canMove(LeftArm)) LeftArm.rotation.x = -12 * deg;
    if (canMove(Head)) Head.rotation.x = 4 * deg;
  } else if (anim === 'jump') {
    const hop = Math.abs(Math.sin(t * 4));
    if (canMove(Torso)) Torso.position.y = 3 + hop * 1.2;
    if (canMove(Head)) Head.position.y = 4.6 + hop * 1.2;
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
    if (canMove(Head)) Head.position.y = 1.2;
    if (canMove(LeftArm)) LeftArm.rotation.z = -1.2;
    if (canMove(RightArm)) RightArm.rotation.z = 1.1;
    if (canMove(LeftLeg)) LeftLeg.rotation.x = 1.3;
    if (canMove(RightLeg)) RightLeg.rotation.x = 1.5;
  }

  if (anim !== 'jump' && anim !== 'ragdoll' && canMove(Head)) {
    Head.position.y = 4.6 + (Torso.position.y - 3);
  }
}
