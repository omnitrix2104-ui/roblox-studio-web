import * as THREE from 'three';
import { OrbitControls } from 'three/examples/jsm/controls/OrbitControls.js';
import { TransformControls } from 'three/examples/jsm/controls/TransformControls.js';
import { EffectComposer } from 'three/examples/jsm/postprocessing/EffectComposer.js';
import { RenderPass } from 'three/examples/jsm/postprocessing/RenderPass.js';
import { UnrealBloomPass } from 'three/examples/jsm/postprocessing/UnrealBloomPass.js';
import { OutputPass } from 'three/examples/jsm/postprocessing/OutputPass.js';
import { Reflector } from 'three/examples/jsm/objects/Reflector.js';
import { BRICK_COLORS, FACE_TYPES, drawFaceOnCanvas, createStudTexture, createTextBubbleTexture, createSpawnDecalTexture, createSignTexture } from './textures.js';
import { createRobloxPart, createRobloxMaterial, createTextBubble, applyWorldScaleUVs, MATERIAL_TYPES, MATERIAL_DEFAULTS } from './parts.js';
import {
  createR6Rig,
  applyR6PresetAnimation,
  setRigFace,
  setRigHair,
  setRigLimbColor,
  HAIR_STYLES,
  DEFAULT_NAMED_POSES,
  captureRigPose,
  applyRigPose,
  RIG_CLIPS
} from './rigs.js';
import { spawnPresetKit } from './presets.js';
import { buildPremadeCity } from './city.js';
import { KeyframeAnimator } from './animator.js';
import { ShotManager } from './shots.js';
import { AudioTrackManager, AUDIO_TRACKS } from './audio.js';
import { CaptionManager } from './captions.js';
import { UndoManager } from './undo.js';
import { ShortsVideoRecorder, selectBestRecorderMimeType } from './recorder.js';
import { saveAutosave, getAutosaveMeta, loadAutosave, clearAutosave } from './autosave.js';
import { LightingController, createSkyGradientDome, PRACTICAL_GROUPS } from './lighting.js';
import {
  generateShirtUVTemplateDataUrl,
  generatePantsUVTemplateDataUrl,
  generateFaceTemplateDataUrl,
  triggerDownloadDataUrl,
  applyCustomShirtToRig,
  applyCustomPantsToRig,
  applyCustomFaceToRig
} from './clothing.js';
import { buildStoryStreet } from './story_street.js';

// --- Stable ID generator for Save/Load Place & Undo/Redo ---
let stableIdCounter = 1;
function ensurePlaceId(obj) {
  if (!obj) return null;
  if (!obj.userData) obj.userData = {};
  if (!obj.userData.placeId) {
    obj.userData.placeId = `obj_${stableIdCounter++}`;
  }
  return obj.userData.placeId;
}

function getRefForObject(obj) {
  if (!obj) return null;
  if (obj.userData?.isRobloxLimb && obj.userData?.parentRig) {
    return { rootId: ensurePlaceId(obj.userData.parentRig), limbName: obj.name, childPath: null };
  }
  // Walk up to detect limb ancestor or workspace root
  const path = [];
  let cur = obj;
  while (cur && cur.parent && cur.parent !== workspace) {
    if (cur.userData?.isRobloxLimb && cur.userData?.parentRig) {
      return {
        rootId: ensurePlaceId(cur.userData.parentRig),
        limbName: cur.name,
        childPath: path.length > 0 ? path : null
      };
    }
    path.unshift(cur.name);
    cur = cur.parent;
  }
  if (!cur || cur.parent !== workspace) return null;
  return { rootId: ensurePlaceId(cur), limbName: null, childPath: path.length > 0 ? path : null };
}

function resolveObjectByRef(ref) {
  if (!ref) return null;
  const root = workspace.children.find((o) => o.userData?.placeId === ref.rootId)
    || workspace.children.find((o) => o.name === ref.rootId);
  if (!root) return null;
  let cur = root;
  if (ref.limbName && root.userData?.limbs?.[ref.limbName]) {
    cur = root.userData.limbs[ref.limbName];
  }
  if (Array.isArray(ref.childPath) && ref.childPath.length > 0) {
    for (const seg of ref.childPath) {
      const next = cur.children.find((c) => c.name === seg);
      if (!next) return null;
      cur = next;
    }
  }
  return cur;
}

// --- Scene & Renderer Setup ---
const canvas = document.getElementById('studio-canvas');
const wrapper = document.getElementById('viewport-wrapper');

const renderer = new THREE.WebGLRenderer({
  canvas,
  antialias: true,
  preserveDrawingBuffer: true
});
renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
renderer.outputColorSpace = THREE.SRGBColorSpace;
renderer.toneMapping = THREE.ACESFilmicToneMapping;
renderer.toneMappingExposure = 1.0;
renderer.shadowMap.enabled = true;
renderer.shadowMap.type = THREE.PCFSoftShadowMap;

const scene = new THREE.Scene();
scene.background = new THREE.Color(0.55, 0.72, 0.92);
scene.fog = new THREE.Fog(new THREE.Color(0.55, 0.72, 0.92).getHex(), 40, 160);

const skyDome = createSkyGradientDome();
scene.add(skyDome);

const camera = new THREE.PerspectiveCamera(60, 16 / 9, 0.2, 1000);
camera.position.set(16, 12, 20);

// --- Roblox Studio Lighting (1 sun + ambient fill, NO HDRI/envMap, zero post-grain/DOF/vignette) ---
const hemiLight = new THREE.HemisphereLight(
  new THREE.Color(0.55, 0.72, 0.92),
  new THREE.Color(0.32, 0.36, 0.42),
  0.45
);
scene.add(hemiLight);

const sunLight = new THREE.DirectionalLight(new THREE.Color(1.0, 0.97, 0.9), 2.2);
sunLight.position.set(45, 75, 35);
sunLight.castShadow = true;
sunLight.shadow.mapSize.set(2048, 2048);
sunLight.shadow.bias = -0.0005;
sunLight.shadow.normalBias = 0.02;
sunLight.shadow.radius = 1.2;
sunLight.shadow.camera.near = 5;
sunLight.shadow.camera.far = 260;
const d = 90;
sunLight.shadow.camera.left = -d;
sunLight.shadow.camera.right = d;
sunLight.shadow.camera.top = d;
sunLight.shadow.camera.bottom = -d;
scene.add(sunLight);

// --- Classic Roblox Baseplate (256 x 20 x 256 studs, top at Y = 0) ---
const baseplateTex = createStudTexture(256, 256, true);
const baseplateMat = new THREE.MeshStandardMaterial({
  color: '#635F62',
  map: baseplateTex,
  roughness: 0.72,
  metalness: 0.05
});
const baseplate = new THREE.Mesh(new THREE.BoxGeometry(256, 20, 256), baseplateMat);
baseplate.position.set(0, -10, 0);
baseplate.receiveShadow = true;
baseplate.name = 'Baseplate';
baseplate.userData = { isBaseplate: true };
scene.add(baseplate);

const gridHelper = new THREE.GridHelper(256, 256, 0x000000, 0x000000);
gridHelper.position.y = 0.01;
gridHelper.material.opacity = 0.14;
gridHelper.material.transparent = true;
scene.add(gridHelper);

// --- Workspace Container ---
const workspace = new THREE.Group();
workspace.name = 'Workspace';
scene.add(workspace);

// --- Controls (Roblox Studio Orbit + Transform Gizmo) ---
const orbit = new OrbitControls(camera, renderer.domElement);
orbit.enableDamping = true;
orbit.dampingFactor = 0.12;
orbit.target.set(0, 2.5, 0);
orbit.mouseButtons = {
  LEFT: null,
  MIDDLE: THREE.MOUSE.PAN,
  RIGHT: THREE.MOUSE.ROTATE
};

const transform = new TransformControls(camera, renderer.domElement);
transform.setSpace('world');
scene.add(transform.getHelper());

// --- Core Systems ---
const animator = new KeyframeAnimator();
const shotMgr = new ShotManager();
const audioMgr = new AudioTrackManager();
const captionMgr = new CaptionManager();
const undoMgr = new UndoManager(40);
const recorder = new ShortsVideoRecorder(renderer, scene);
const lightingCtrl = new LightingController({ scene, renderer, sunLight, hemiLight, skyDome, workspace });

// --- State ---
let stepped15Fps = false;
let renderResolution = 'Auto';
let shadowSettings = {
  quality: '2048',
  softness: 0.5,
  bias: -0.0005,
  normalBias: 0.02
};
let bloomSettings = {
  enabled: true,
  threshold: 1.25,
  strength: 0.22,
  radius: 0.32
};
let aoSettings = {
  enabled: true,
  strength: 0.8,
  radius: 1.0
};
let envSettings = {
  intensity: 1.0
};
let mouthTrack = []; // Item 35: Array<{ time: number, shape: 'closed'|'small'|'wide'|'round'|'teeth'|'oh' }>
const _pmremGen = new THREE.PMREMGenerator(renderer);
_pmremGen.compileEquirectangularShader();
let _envRT = null;
const _envScene = new THREE.Scene();
const _envSky = createSkyGradientDome();
_envSky.scale.setScalar(0.1);
_envScene.add(_envSky);
// High-contrast sun disc & ground bounce inside the PMREM env scene so Metal/Mirror clearly reflect the sky
const _envSunDisc = new THREE.Mesh(
  new THREE.SphereGeometry(5.5, 16, 12),
  new THREE.MeshBasicMaterial({ color: 0xffffff })
);
_envScene.add(_envSunDisc);
const _envGround = new THREE.Mesh(
  new THREE.CircleGeometry(44, 32),
  new THREE.MeshBasicMaterial({ color: 0x3b4238 })
);
_envGround.rotation.x = -Math.PI / 2;
_envGround.position.y = -2.0;
_envScene.add(_envGround);
const _envHorizonBand = new THREE.Mesh(
  new THREE.CylinderGeometry(42, 42, 5.5, 32, 1, true),
  new THREE.MeshBasicMaterial({ color: 0xe6f0ff, side: THREE.BackSide })
);
_envHorizonBand.position.y = 0.8;
_envScene.add(_envHorizonBand);

function rebuildSkyEnvironment() {
  if (!skyDome?.material?.uniforms) return;
  const hor = skyDome.material.uniforms.uHorizon.value;
  const top = skyDome.material.uniforms.uTop.value;
  _envSky.material.uniforms.uHorizon.value.copy(hor);
  _envSky.material.uniforms.uTop.value.copy(top);
  if (skyDome.material.map) {
    _envSky.material.uniforms.uUseMap && (_envSky.material.uniforms.uUseMap.value = 0);
  }
  // Place bright sun disc in the same direction as sunLight
  const sunDir = sunLight.position.clone().normalize();
  _envSunDisc.position.copy(sunDir.multiplyScalar(38));
  _envSunDisc.material.color.copy(sunLight.color).multiplyScalar(Math.max(1.2, Math.min(4.0, sunLight.intensity * 1.8)));
  _envSunDisc.visible = sunLight.visible && sunLight.intensity > 0.05;
  // Bright horizon strip & darker ground give strong Fresnel contrast on metal/mirror
  _envHorizonBand.material.color.copy(hor).lerp(new THREE.Color(1, 1, 1), 0.32);
  _envGround.material.color.copy(hor).multiplyScalar(0.28);

  const next = _pmremGen.fromScene(_envScene, 0.02, 0.1, 100);
  if (_envRT) _envRT.dispose();
  _envRT = next;
  scene.environment = _envRT.texture;
  scene.environmentIntensity = Math.max(0, Math.min(3, Number(envSettings.intensity ?? 1.0)));
}

// Fast, deterministic Contact AO decals under grounded objects & rigs (0 extra scene passes).
// For R6 rigs we place crisp foot ovals plus a soft body pool right on top of the actual floor surface.
const contactAOGroup = new THREE.Group();
contactAOGroup.name = '__ContactAOGroup';
contactAOGroup.userData = { isHelper: true };
scene.add(contactAOGroup);
const _aoPool = [];
const _aoBox = new THREE.Box3();
const _aoSize = new THREE.Vector3();
const _aoCenter = new THREE.Vector3();
const _aoFootPos = new THREE.Vector3();
let _aoTex = null;
function getContactAOTexture() {
  if (_aoTex) return _aoTex;
  const c = document.createElement('canvas');
  c.width = 128; c.height = 128;
  const ctx = c.getContext('2d');
  const g = ctx.createRadialGradient(64, 64, 6, 64, 64, 60);
  g.addColorStop(0.0, 'rgba(0,0,0,0.96)');
  g.addColorStop(0.38, 'rgba(0,0,0,0.72)');
  g.addColorStop(0.72, 'rgba(0,0,0,0.28)');
  g.addColorStop(1.0, 'rgba(0,0,0,0.0)');
  ctx.fillStyle = g;
  ctx.fillRect(0, 0, 128, 128);
  _aoTex = new THREE.CanvasTexture(c);
  return _aoTex;
}
const _aoPlaneGeo = new THREE.PlaneGeometry(1, 1);
_aoPlaneGeo.rotateX(-Math.PI / 2);

function ensureAOQuad(used) {
  let quad = _aoPool[used];
  if (!quad) {
    const mat = new THREE.MeshBasicMaterial({
      map: getContactAOTexture(),
      transparent: true,
      opacity: 0.72,
      depthWrite: false,
      depthTest: true,
      toneMapped: false,
      side: THREE.DoubleSide,
      polygonOffset: true,
      polygonOffsetFactor: -4,
      polygonOffsetUnits: -4
    });
    quad = new THREE.Mesh(_aoPlaneGeo, mat);
    quad.renderOrder = 5;
    contactAOGroup.add(quad);
    _aoPool.push(quad);
  }
  quad.visible = true;
  return quad;
}

const _aoRaycaster = new THREE.Raycaster();
const _aoRayOrigin = new THREE.Vector3();
const _aoRayDown = new THREE.Vector3(0, -1, 0);
const _aoFloorMeshes = [];

function getSurfaceTopY(x, z, startY, excludeObj) {
  _aoFloorMeshes.length = 0;
  if (typeof baseplate !== 'undefined' && baseplate?.isMesh) _aoFloorMeshes.push(baseplate);
  const stack = [...workspace.children];
  while (stack.length > 0) {
    const cur = stack.pop();
    if (!cur || !cur.visible || cur === excludeObj || cur === contactAOGroup) continue;
    if (cur.userData?.isTextBubble || cur.userData?.isSkyDome || cur.userData?.isHelper || cur.isSprite) continue;
    if (cur.isMesh) {
      _aoFloorMeshes.push(cur);
    } else if (cur.children && cur.children.length > 0) {
      for (let k = 0; k < cur.children.length; k++) stack.push(cur.children[k]);
    }
  }
  _aoRayOrigin.set(x, startY, z);
  _aoRaycaster.set(_aoRayOrigin, _aoRayDown);
  _aoRaycaster.far = Math.max(2.0, startY + 1.0);
  const hits = _aoRaycaster.intersectObjects(_aoFloorMeshes, false);
  if (hits.length > 0) {
    return hits[0].point.y;
  }
  return 0;
}

function updateContactAO() {
  const active = Boolean(aoSettings.enabled && aoSettings.strength > 0.001 && aoSettings.radius > 0.001);
  if (!active) {
    contactAOGroup.visible = false;
    return;
  }
  contactAOGroup.visible = true;
  let used = 0;
  const maxHeight = 2.5;
  const spread = Math.max(0.15, aoSettings.radius) * 1.4;
  const strength = Math.max(0, Math.min(2, aoSettings.strength));

  const list = workspace.children;
  for (let i = 0; i < list.length; i++) {
    const obj = list[i];
    if (!obj || !obj.visible) continue;
    const nm = (obj.name || '').toLowerCase();
    if (nm.includes('baseplate') || nm.includes('ground') || nm.includes('road') || nm.includes('sidewalk') || nm.includes('streetkit')) continue;
    if (obj.userData?.isTextBubble || obj.userData?.isSceneKit) continue;

    _aoBox.setFromObject(obj);
    if (_aoBox.isEmpty()) continue;
    _aoBox.getSize(_aoSize);
    _aoBox.getCenter(_aoCenter);
    // Skip very large flat ground slabs
    if (_aoSize.x > 60 || _aoSize.z > 60) continue;

    const isRig = Boolean(obj.userData?.isR6Rig && obj.userData.limbs);
    // Find exact top surface of the floor directly underneath (Baseplate y=0, Road y=0.15, Sidewalk y=0.30, SpawnLocation y=1.0)
    const probeY = Math.max(2.0, _aoBox.min.y + 1.2);
    const groundY = getSurfaceTopY(_aoCenter.x, _aoCenter.z, probeY, obj);
    const heightAboveGround = Math.max(0, _aoBox.min.y - groundY);
    if (heightAboveGround >= maxHeight) continue;

    const fade = 1 - heightAboveGround / maxHeight;
    const baseOpacity = Math.min(0.95, 0.78 * strength * fade * fade);
    if (baseOpacity < 0.01) continue;

    if (isRig) {
      // Dedicated dual-foot contact darkening directly under each foot
      ['LeftLeg', 'RightLeg'].forEach((legName) => {
        const leg = obj.userData.limbs[legName];
        if (!leg) return;
        leg.getWorldPosition(_aoFootPos);
        const footFloorY = getSurfaceTopY(_aoFootPos.x, _aoFootPos.z, probeY, obj);
        const q = ensureAOQuad(used);
        q.position.set(_aoFootPos.x, footFloorY + 0.025 + (used % 4) * 0.002, _aoFootPos.z);
        q.scale.set(1.3 + spread * 0.7, 1, 1.3 + spread * 0.7);
        q.material.opacity = baseOpacity;
        used++;
      });
    }

    const quad = ensureAOQuad(used);
    quad.position.set(_aoCenter.x, groundY + 0.018 + (used % 4) * 0.002, _aoCenter.z);
    quad.scale.set(Math.max(1.1, _aoSize.x) + spread, 1, Math.max(1.1, _aoSize.z) + spread);
    quad.material.opacity = isRig ? baseOpacity * 0.75 : baseOpacity;
    used++;
  }
  for (let i = used; i < _aoPool.length; i++) {
    _aoPool[i].visible = false;
  }
}

let postComposer = null;
let postRenderPass = null;
let postBloomPass = null;
let postOutputPass = null;
let postW = 0;
let postH = 0;

function ensurePostComposer(cam, w, h) {
  const tw = Math.max(2, Math.round(w));
  const th = Math.max(2, Math.round(h));
  if (!postComposer) {
    const rt = new THREE.WebGLRenderTarget(tw, th, { type: THREE.HalfFloatType });
    postComposer = new EffectComposer(renderer, rt);
    postRenderPass = new RenderPass(scene, cam);
    postBloomPass = new UnrealBloomPass(new THREE.Vector2(tw, th), bloomSettings.strength, bloomSettings.radius, bloomSettings.threshold);
    postOutputPass = new OutputPass();
    postComposer.addPass(postRenderPass);
    postComposer.addPass(postBloomPass);
    postComposer.addPass(postOutputPass);
    postW = tw;
    postH = th;
  } else if (postW !== tw || postH !== th) {
    postComposer.setPixelRatio(1);
    postComposer.setSize(tw, th);
    postBloomPass.resolution.set(tw, th);
    postW = tw;
    postH = th;
  }
  postRenderPass.camera = cam;
  postBloomPass.enabled = Boolean(bloomSettings.enabled);
  postBloomPass.threshold = bloomSettings.threshold;
  postBloomPass.strength = bloomSettings.strength;
  postBloomPass.radius = bloomSettings.radius;
}

function renderWithPost(cam, w, h) {
  updateContactAO();
  if (!bloomSettings.enabled) {
    renderer.render(scene, cam);
    return;
  }
  ensurePostComposer(cam, w || renderer.domElement.width || 1080, h || renderer.domElement.height || 1920);
  postComposer.render();
}
let namedPoses = structuredClone(DEFAULT_NAMED_POSES);
const shotThumbs = new Map(); // shot.id -> dataURL (9:16 PNG)

// Viewport hinge pivot indicator (visible whenever a Part is selected)
const pivotMarker = new THREE.Mesh(
  new THREE.OctahedronGeometry(0.24, 0),
  new THREE.MeshBasicMaterial({ color: 0xffb703, depthTest: false, transparent: true, opacity: 0.92 })
);
pivotMarker.name = 'PivotMarker';
pivotMarker.renderOrder = 999;
pivotMarker.visible = false;
scene.add(pivotMarker);

function getWorldPivotOf(obj) {
  const pv = obj?.userData?.pivot;
  if (!pv || (pv[0] === 0 && pv[1] === 0 && pv[2] === 0)) {
    const out = new THREE.Vector3();
    if (obj) obj.getWorldPosition(out);
    return out;
  }
  const offsetParent = new THREE.Vector3(pv[0], pv[1], pv[2]).applyQuaternion(obj.quaternion);
  const localPos = obj.position.clone().add(offsetParent);
  return obj.parent ? obj.parent.localToWorld(localPos) : localPos;
}

function getNonZeroPivotChildren(obj) {
  if (!obj || obj.isMesh || obj.userData?.isR6Rig) return [];
  const found = [];
  obj.traverse((child) => {
    if (child === obj || !child.isMesh) return;
    const pv = child.userData?.pivot;
    if (Array.isArray(pv) && (pv[0] !== 0 || pv[1] !== 0 || pv[2] !== 0)) {
      found.push(child);
    }
  });
  return found;
}

function updatePivotMarker() {
  if (!selectedObject || selectedObject.userData?.isR6Rig) {
    pivotMarker.visible = false;
    return;
  }
  let target = null;
  if (selectedObject.isMesh) {
    const pv = selectedObject.userData?.pivot || [0, 0, 0];
    if (pv[0] !== 0 || pv[1] !== 0 || pv[2] !== 0) target = selectedObject;
  } else {
    const kids = getNonZeroPivotChildren(selectedObject);
    if (kids.length > 0) target = kids[0];
  }
  pivotMarker.visible = Boolean(target);
  if (target) {
    pivotMarker.position.copy(getWorldPivotOf(target));
  }
}

// Rotates a part about its local hinge pivot (in parent studs): p' = pivot + R_delta * (p - pivot)
function rotateAboutPivot(obj, nextEuler) {
  const pv = obj?.userData?.pivot;
  if (!pv || (pv[0] === 0 && pv[1] === 0 && pv[2] === 0)) {
    obj.rotation.copy(nextEuler);
    return;
  }
  const prevQuat = obj.quaternion.clone();
  const nextQuat = new THREE.Quaternion().setFromEuler(nextEuler);
  const pivotParent = obj.position.clone().add(new THREE.Vector3(pv[0], pv[1], pv[2]).applyQuaternion(prevQuat));
  const qDelta = nextQuat.clone().multiply(prevQuat.clone().invert());
  obj.position.sub(pivotParent).applyQuaternion(qDelta).add(pivotParent);
  obj.quaternion.copy(nextQuat);
}

// Scales TextBubble billboards flagged constantScreenSize to hold a fixed fraction of vertical frame height at any distance
function updateConstantScreenBubbles(activeCam) {
  if (!activeCam) return;
  const tanHalfFov = Math.tan(THREE.MathUtils.degToRad((activeCam.fov || 60) * 0.5));
  const worldPos = new THREE.Vector3();
  workspace.traverse((obj) => {
    if (obj.userData?.shape !== 'TextBubble') return;
    const base = obj.userData.baseBubbleSize || [4.5, 1.4];
    const textH = Number(obj.userData.textHeightStuds ?? 0.35);
    const ratio = textH / 0.35;
    if (obj.userData.constantScreenSize) {
      obj.getWorldPosition(worldPos);
      const dist = Math.max(1, activeCam.position.distanceTo(worldPos));
      // Hold text height at a readable constant fraction of frame height (default ~3.5% for textH=0.35)
      const desiredBubbleH = (2 * dist * tanHalfFov) * (0.095 * ratio);
      const desiredBubbleW = desiredBubbleH * (4.5 / 1.4);
      obj.scale.set(desiredBubbleW, desiredBubbleH, 1);
    } else {
      obj.scale.set(4.5 * ratio, 1.4 * ratio, 1);
    }
  });
}
let selectedObject = null;
let selectedKeyIndex = -1;
let selectedKeyOwner = null;
let lastFocusArea = 'viewport'; // 'viewport' | 'timeline'
let currentTool = 'select';
let studSnap = 1;
let shortsMode = false;
let isPlaying = false;
let playTime = 0;
let currentSky = 'day';
let camTransition = null;
let cameraMount = null; // { targetRef, label, localOffset, localLookAt }
let activeShotId = null;
let pendingAudioImportTrack = 'voice';
let dragUndoSnapshot = null;
let isDirty = false;
let lastExportBadgeText = '';

function markDirty() {
  isDirty = true;
  const saveBtn = document.getElementById('btn-export-json');
  if (saveBtn) saveBtn.classList.add('dirty');
}

function clearDirty() {
  isDirty = false;
  const saveBtn = document.getElementById('btn-export-json');
  if (saveBtn) saveBtn.classList.remove('dirty');
}

window.addEventListener('beforeunload', (e) => {
  if (isDirty) {
    e.preventDefault();
    e.returnValue = '';
    return '';
  }
});

// Show detected recording format spec in title bar (no fake bitrate before export!)
const detectedSpec = selectBestRecorderMimeType();
const specBadge = document.getElementById('rec-format-badge');
if (specBadge) {
  specBadge.textContent = `1080×1920 · 30fps · ${detectedSpec.ext.toUpperCase()}`;
  specBadge.title = `Recording Format: ${detectedSpec.label}`;
}

// --- Selection Box ---
const selectionBox = new THREE.BoxHelper(new THREE.Object3D(), 0x00a2ff);
selectionBox.visible = false;
scene.add(selectionBox);

transform.addEventListener('dragging-changed', (e) => {
  if (e.value) {
    dragUndoSnapshot = captureSnapshot(false);
    orbit.enabled = false;
  } else {
    if (!cameraMount) orbit.enabled = true;
    if (dragUndoSnapshot) {
      undoMgr.push(dragUndoSnapshot);
      dragUndoSnapshot = null;
      markDirty();
      updateUndoButtons();
    }
  }
});

transform.addEventListener('objectChange', () => {
  if (selectedObject) {
    if (selectedObject.userData?.isRobloxLimb) {
      const rig = selectedObject.userData.parentRig;
      if (rig?.userData?.isR6Rig) {
        rig.userData.activeAnim = 'custom';
      } else {
        let cur = selectedObject.parent;
        while (cur) {
          if (cur.userData?.isR6Rig) {
            cur.userData.activeAnim = 'custom';
            break;
          }
          cur = cur.parent;
        }
      }
    }
    if (selectedObject.userData?.studSize) {
      selectedObject.userData.studSize = [
        Number(selectedObject.scale.x.toFixed(2)),
        Number(selectedObject.scale.y.toFixed(2)),
        Number(selectedObject.scale.z.toFixed(2))
      ];
    }
    renderProperties();
  }
});

// --- Camera Mount ("Camera From Here") & Reset Cam ---
function updateMountHud() {
  const hudMount = document.getElementById('hud-mount');
  if (!hudMount) return;
  if (cameraMount) {
    hudMount.textContent = `📷 Mounted: ${cameraMount.label}`;
    hudMount.classList.remove('hidden');
  } else {
    hudMount.classList.add('hidden');
  }
}

function updateShotHud(shot) {
  const hudShot = document.getElementById('hud-shot');
  if (!hudShot) return;
  if (shot) {
    hudShot.textContent = `🎬 ${shot.name}`;
    hudShot.classList.remove('hidden');
  } else {
    hudShot.classList.add('hidden');
  }
}

function mountCameraOnSelected() {
  if (!selectedObject) {
    alert('Select a character (R6 Rig) or any part first, then press Camera From Here.');
    return;
  }
  let targetObj = selectedObject;
  let label = selectedObject.name;
  let localOffset = [0, 0.25, 0.55];
  let localLookAt = [0, 0.25, 10];

  // CRITICAL: For an R6 character, ALWAYS parent to the Head, NOT the torso!
  if (selectedObject.userData?.isR6Rig && selectedObject.userData.limbs?.Head) {
    targetObj = selectedObject.userData.limbs.Head;
    label = `${selectedObject.name}.Head`;
    localOffset = [0, 0.15, 0.65]; // right at eye level in front of face (+Z)
    localLookAt = [0, 0.15, 12];
  } else if (selectedObject.name === 'Head' && selectedObject.userData?.isRobloxLimb) {
    const rigName = selectedObject.userData.parentRig?.name || 'Rig';
    label = `${rigName}.Head`;
    localOffset = [0, 0.15, 0.65];
    localLookAt = [0, 0.15, 12];
  } else if (selectedObject.isMesh) {
    // Part eye-level offset slightly in front along local +Z
    localOffset = [0, 0.35, 0.65];
    localLookAt = [0, 0.35, 12];
  }

  const targetRef = getRefForObject(targetObj);
  if (!targetRef) return;

  camTransition = null;
  cameraMount = {
    targetRef,
    label,
    localOffset,
    localLookAt
  };
  orbit.enabled = false;
  applyMountedCamera(camera, orbit.target);
  updateMountHud();
}

function detachCameraMount() {
  cameraMount = null;
  camera.up.set(0, 1, 0);
  orbit.enabled = true;
  updateMountHud();
}

function applyMountedCamera(targetCam, orbitTargetOut = null) {
  if (!cameraMount) return false;
  const targetObj = resolveObjectByRef(cameraMount.targetRef);
  if (!targetObj) {
    detachCameraMount();
    return false;
  }
  const pose = ShotManager.computeAttachedPose(targetObj, cameraMount.localOffset, cameraMount.localLookAt);
  if (!pose) return false;
  targetCam.position.copy(pose.position);
  targetCam.up.copy(pose.up);
  targetCam.lookAt(pose.lookAt);
  if (orbitTargetOut) orbitTargetOut.copy(pose.lookAt);
  return true;
}

// --- Undo/Redo Snapshot Serialization ---
function serializeObjectNode(obj) {
  ensurePlaceId(obj);
  const base = {
    placeId: obj.userData.placeId,
    name: obj.name,
    className: obj.userData?.className || 'Part',
    shape: obj.userData?.shape || null,
    isR6Rig: !!obj.userData?.isR6Rig,
    rigPreset: obj.userData?.rigPreset || null,
    isSceneKit: !!obj.userData?.isSceneKit,
    faceType: obj.userData?.faceType || 'smile',
    hairStyle: obj.userData?.hairStyle || 'none',
    hairColor: obj.userData?.hairColor || '#4A3321',
    limbColors: obj.userData?.limbColors ? { ...obj.userData.limbColors } : null,
    limbPose: obj.userData?.isR6Rig ? captureRigPose(obj) : null,
    activeAnim: obj.userData?.activeAnim || 'idle',
    blendTime: obj.userData?.isR6Rig ? Number(obj.userData.blendTime ?? 0.25) : undefined,
    lookAt: obj.userData?.isR6Rig && obj.userData?.lookAt ? { ...obj.userData.lookAt } : undefined,
    faceWeights: obj.userData?.isR6Rig && obj.userData?.faceWeights ? { ...obj.userData.faceWeights } : undefined,
    customShirtDataUrl: obj.userData?.customShirtDataUrl || null,
    customPantsDataUrl: obj.userData?.customPantsDataUrl || null,
    customFaceDataUrl: obj.userData?.customFaceDataUrl || null,
    bubbleText: obj.userData?.bubbleText || null,
    bubbleTextHeight: obj.userData?.shape === 'TextBubble' ? Number(obj.userData.textHeightStuds ?? 0.35) : null,
    bubbleConstantScreenSize: obj.userData?.shape === 'TextBubble' ? Boolean(obj.userData.constantScreenSize) : null,
    pivot: Array.isArray(obj.userData?.pivot) ? [...obj.userData.pivot] : [0, 0, 0],
    brickColor: obj.userData?.brickColor || '#A3A2A5',
    materialType: obj.userData?.materialType || 'Plastic',
    roughness: obj.userData?.roughness !== undefined ? Number(obj.userData.roughness) : undefined,
    metalness: obj.userData?.metalness !== undefined ? Number(obj.userData.metalness) : undefined,
    texture: obj.userData?.texture ? { ...obj.userData.texture } : undefined,
    normalMap: obj.userData?.normalMap ? { ...obj.userData.normalMap } : undefined,
    roughnessMap: obj.userData?.roughnessMap ? { ...obj.userData.roughnessMap } : undefined,
    transparency: obj.userData?.transparency ?? 0,
    visible: obj.visible,
    castShadow: obj.userData?.castShadow !== undefined ? Boolean(obj.userData.castShadow) : (obj.isMesh ? Boolean(obj.castShadow) : true),
    position: obj.position.toArray(),
    rotation: [obj.rotation.x, obj.rotation.y, obj.rotation.z],
    scale: obj.scale.toArray()
  };

  // Serialize nested Model children so Premade City, Houses, Obby, Trees, Cars restore faithfully!
  if (!base.isR6Rig && obj.userData?.className === 'Model' && obj.children.length > 0) {
    base.children = obj.children
      .filter((c) => c.userData?.isRobloxObject || c.userData?.className)
      .map((c) => serializeObjectNode(c));
  }

  // Serialize props attached to an R6 rig root or its named limbs
  if (base.isR6Rig && obj.userData?.limbs) {
    const attached = [];
    // Props attached directly to rig root (non-limb roblox objects)
    obj.children.forEach((c) => {
      if (!c.userData?.isRobloxLimb && c.userData?.isRobloxObject) {
        attached.push({ limbName: null, node: serializeObjectNode(c) });
      }
    });
    // Props attached to named limbs
    Object.entries(obj.userData.limbs).forEach(([limbName, limbObj]) => {
      limbObj.children.forEach((c) => {
        if (c.userData?.isRobloxObject) {
          attached.push({ limbName, node: serializeObjectNode(c) });
        }
      });
    });
    if (attached.length > 0) base.attachedProps = attached;
  }

  // Serialize props attached to a regular Part mesh
  if (!base.isR6Rig && obj.isMesh && obj.children.length > 0) {
    const attachedMeshChildren = obj.children
      .filter((c) => c.userData?.isRobloxObject)
      .map((c) => serializeObjectNode(c));
    if (attachedMeshChildren.length > 0) {
      base.children = attachedMeshChildren;
    }
  }

  // Capture custom decal/sign flags
  if (obj.name.startsWith('Sign_')) {
    base.isSign = true;
    base.signText = obj.name.replace(/^Sign_/, '');
  }
  if (obj.userData?.className === 'SpawnLocation') {
    base.isSpawnLocation = true;
  }

  return base;
}

function inferLegacyMaterial(name, parentName, currentMat) {
  const mat = currentMat || 'Plastic';
  if (mat !== 'SmoothPlastic' && mat !== 'Plastic') return mat;
  const full = `${parentName || ''} ${name || ''}`.toLowerCase();

  // Keep intentionally smooth/plastic items untouched
  if (/chalkboard|whiteboard|bulb|screen|glow|neon|obby|burger|drink|soda|cup|pizza|candy|toy|ball|sphere|head|torso|arm|leg|hand/.test(full)) {
    return mat;
  }
  if (/asphalt|road|street|driveway|tire|tyre|wheel/.test(full)) return 'Asphalt';
  if (/roof|shingle/.test(full)) return 'RoofTile';
  if (/brick|chimney/.test(full)) return 'Brick';
  if (/leaf|leaves|foliage|bush|hedge|grass|lawn|turf/.test(full)) return 'Grass';
  if (/sand|beach|dune/.test(full)) return 'Sand';
  if (/mattress|pillow|blanket|sofa|couch|cushion|seat|curtain|rug|carpet|fabric|cloth/.test(full)) return 'Fabric';
  if (/locker|metal|steel|iron|pipe|pole|post|lamp|traffic|car|bonnet|hood|boot|bumper|handle|rail|hinge|faucet|sink/.test(full)) return 'Metal';
  if (/sidewalk|curb|kerb|pavement|foundation|slab|stair|step|spawn|lane|stripe|fountain|basin|pillar|bank|concrete|plaza|patio|porch|walkway/.test(full)) return 'Concrete';
  if (/trunk|bark|wood|door|desk|table|chair|shelf|shelves|cabinet|dresser|crate|plank|fence|ladder|bench|counter|frame|sill|bed/.test(full)) return 'Wood';
  if (/classroom|police|school/.test(full) && /wall/.test(full)) return 'Concrete';
  if (/house|home|building|shop|store|burgers|wall/.test(full)) return 'Brick';
  return mat;
}

function deserializeObjectNode(it, parentName = '') {
  let obj;
  if (it.isR6Rig) {
    obj = createR6Rig(it.rigPreset || 'Noob', it.position || [0, 0, 0]);
    obj.userData.activeAnim = it.activeAnim || 'idle';
    obj.userData.blendTime = it.blendTime !== undefined ? Math.max(0, Math.min(2, Number(it.blendTime))) : 0.25;
    if (it.lookAt && typeof it.lookAt === 'object') obj.userData.lookAt = { ...it.lookAt };
    if (it.faceWeights && typeof it.faceWeights === 'object') {
      obj.userData.faceWeights = { ...it.faceWeights };
    }
    // Restore saved limb pose BEFORE activeAnim so posed rigs never snap back on reload!
    if (it.limbPose?.jointRotations) {
      applyRigPose(obj, it.limbPose);
      if (it.activeAnim === 'custom') {
        obj.userData.activeAnim = 'custom';
      } else if (!it.activeAnim || it.activeAnim === 'idle') {
        const ty = it.limbPose.torsoY;
        const hy = it.limbPose.headY;
        const movedTorso = ty !== null && ty !== undefined && Math.abs(Number(ty) - 3.0) > 0.01;
        const movedHead = hy !== null && hy !== undefined && Number(hy) <= 2.5 && Math.abs(Number(hy) - 1.0) > 0.01;
        const posedJoint = Object.values(it.limbPose.jointRotations).some(
          (q) => Array.isArray(q) && q.length === 4 && (Math.abs(q[0]) > 0.1 || Math.abs(q[1]) > 0.1 || Math.abs(q[2]) > 0.1)
        );
        if (movedTorso || movedHead || posedJoint) {
          obj.userData.activeAnim = 'custom';
        }
      }
    }
    if (it.faceType) setRigFace(obj, it.faceType);
    if (it.limbColors && typeof it.limbColors === 'object') {
      Object.entries(it.limbColors).forEach(([limbName, hex]) => {
        if (hex) setRigLimbColor(obj, limbName, hex);
      });
    }
    if (it.hairStyle !== undefined) {
      setRigHair(obj, it.hairStyle || 'none', it.hairColor || obj.userData.hairColor);
    }
    // Restore custom flat clothing images & face decal synchronously in userData + async texture load!
    if (it.customShirtDataUrl) applyCustomShirtToRig(obj, it.customShirtDataUrl);
    if (it.customPantsDataUrl) applyCustomPantsToRig(obj, it.customPantsDataUrl);
    if (it.customFaceDataUrl) applyCustomFaceToRig(obj, it.customFaceDataUrl);

    if (Array.isArray(it.attachedProps)) {
      it.attachedProps.forEach((entry) => {
        const propObj = deserializeObjectNode(entry.node);
        if (!propObj) return;
        propObj.userData.isAttachedProp = true;
        if (entry.limbName && obj.userData.limbs?.[entry.limbName]) {
          obj.userData.limbs[entry.limbName].add(propObj);
        } else {
          obj.add(propObj);
        }
      });
    }
  } else if (it.shape === 'TextBubble') {
    obj = createTextBubble(it.bubbleText || 'Hello!', it.position || [0, 6, 0], {
      textHeightStuds: it.bubbleTextHeight ?? 0.35,
      constantScreenSize: Boolean(it.bubbleConstantScreenSize)
    });
  } else if (it.className === 'Model' && Array.isArray(it.children)) {
    obj = new THREE.Group();
    obj.name = it.name || 'Model';
    obj.position.set(...(it.position || [0, 0, 0]));
    obj.userData = { isRobloxObject: true, className: 'Model', isSceneKit: !!it.isSceneKit };
    it.children.forEach((childData) => {
      const childObj = deserializeObjectNode(childData, obj.name);
      if (childObj) obj.add(childObj);
    });
  } else {
    const hasCustomTex = Boolean(it.texture?.dataUrl);
    const savedMat = it.materialType || 'Plastic';
    const effectiveMat = hasCustomTex ? savedMat : inferLegacyMaterial(it.name, parentName, savedMat);
    const matUpgraded = effectiveMat !== savedMat;
    obj = createRobloxPart(it.shape || 'Block', {
      name: it.name,
      size: it.scale || [4, 1, 2],
      color: it.brickColor || '#A3A2A5',
      material: effectiveMat,
      transparency: it.transparency ?? 0,
      position: it.position || [0, 0.5, 0],
      pivot: Array.isArray(it.pivot) ? it.pivot : [0, 0, 0]
    });
    if (!matUpgraded && it.roughness !== undefined && it.roughness !== null) {
      obj.userData.roughness = Math.max(0, Math.min(1, Number(it.roughness)));
      if (obj.material) obj.material.roughness = obj.userData.roughness;
    }
    if (!matUpgraded && it.metalness !== undefined && it.metalness !== null) {
      obj.userData.metalness = Math.max(0, Math.min(1, Number(it.metalness)));
      if (obj.material) obj.material.metalness = obj.userData.metalness;
    }
    if (it.texture && typeof it.texture === 'object') {
      obj.userData.texture = {
        dataUrl: it.texture.dataUrl || null,
        fit: ['Stretch', 'Tile', 'Planar'].includes(it.texture.fit) ? it.texture.fit : 'Stretch',
        repeatU: Math.max(1, Math.min(16, Math.round(Number(it.texture.repeatU ?? 1)))),
        repeatV: Math.max(1, Math.min(16, Math.round(Number(it.texture.repeatV ?? 1))))
      };
    }
    if (it.normalMap && typeof it.normalMap === 'object') {
      obj.userData.normalMap = {
        dataUrl: it.normalMap.dataUrl || null,
        strength: Math.max(0, Math.min(1, Number(it.normalMap.strength ?? 1)))
      };
    }
    if (it.roughnessMap && typeof it.roughnessMap === 'object') {
      obj.userData.roughnessMap = { dataUrl: it.roughnessMap.dataUrl || null };
    }
    if (obj.userData.texture?.dataUrl || obj.userData.normalMap?.dataUrl || obj.userData.roughnessMap?.dataUrl) {
      applyPartMaps(obj);
    }
    if (obj.userData.materialType === 'Mirror') {
      syncMirrorReflector(obj);
    }
    if (it.isSpawnLocation || it.className === 'SpawnLocation') {
      const decalMat = new THREE.MeshStandardMaterial({
        map: createSpawnDecalTexture(),
        roughness: 0.4
      });
      const topPlane = new THREE.Mesh(new THREE.PlaneGeometry(0.92, 0.92), decalMat);
      topPlane.rotation.x = -Math.PI / 2;
      topPlane.position.y = 0.505;
      topPlane.receiveShadow = true;
      obj.add(topPlane);
      obj.userData.className = 'SpawnLocation';
    }
    if (it.isSign && it.signText) {
      const signPlane = new THREE.Mesh(
        new THREE.PlaneGeometry(1, 1),
        new THREE.MeshBasicMaterial({ map: createSignTexture(it.signText, it.brickColor || '#C4281C', '#F5CD30') })
      );
      signPlane.position.z = 0.51;
      obj.add(signPlane);
    }
    if (Array.isArray(it.children)) {
      it.children.forEach((childData) => {
        const childObj = deserializeObjectNode(childData, obj.name);
        if (childObj) {
          childObj.userData.isAttachedProp = true;
          obj.add(childObj);
        }
      });
    }
  }

  obj.name = it.name || obj.name;
  if (Array.isArray(it.pivot)) {
    obj.userData.pivot = [...it.pivot];
  }
  if (it.rotation) {
    obj.rotation.set(it.rotation[0], it.rotation[1], it.rotation[2]);
  }
  if (it.scale) {
    obj.scale.set(it.scale[0], it.scale[1], it.scale[2]);
  }
  if (it.visible !== undefined) {
    obj.visible = Boolean(it.visible);
  }
  if (it.castShadow !== undefined) {
    const cs = Boolean(it.castShadow);
    obj.userData.castShadow = cs;
    if (obj.isMesh) obj.castShadow = cs;
    obj.traverse((ch) => {
      if (ch.isMesh) ch.castShadow = cs;
    });
  }
  obj.userData.placeId = it.placeId || `obj_${stableIdCounter++}`;
  // Ensure counter stays ahead of loaded IDs
  const m = /^obj_(\d+)$/.exec(obj.userData.placeId);
  if (m) {
    const num = Number(m[1]);
    if (num >= stableIdCounter) stableIdCounter = num + 1;
  }
  return obj;
}

function captureSnapshot() {
  return {
    version: 4,
    units: 'studs',
    sky: currentSky,
    gridVisible: gridHelper.visible,
    loop: document.getElementById('tl-loop-chk').checked,
    stepped15Fps,
    lighting: lightingCtrl.serialize(),
    render: {
      toneMapping: lightingCtrl.toneMapping,
      resolution: renderResolution,
      shadows: { ...shadowSettings },
      bloom: { ...bloomSettings },
      ao: { ...aoSettings },
      environment: { intensity: envSettings.intensity }
    },
    poses: structuredClone(namedPoses),
    items: workspace.children.map((obj) => serializeObjectNode(obj)),
    timeline: animator.serialize(getRefForObject),
    shots: shotMgr.serialize(),
    audio: audioMgr.serialize(),
    captions: captionMgr.serialize(),
    mouthTrack: mouthTrack.map((m) => ({ time: m.time, shape: m.shape })),
    camera: {
      position: camera.position.toArray(),
      target: orbit.target.toArray(),
      fov: camera.fov,
      mount: cameraMount ? { ...cameraMount } : null,
      tracks: shotMgr.getAll().map((s) => ({
        shotId: s.id,
        keys: Array.isArray(s.cameraTrack) ? s.cameraTrack.map((k) => ({ ...k })) : []
      }))
    },
    selectedRef: selectedObject ? getRefForObject(selectedObject) : null
  };
}

function pushUndo() {
  undoMgr.push(captureSnapshot(false));
  markDirty();
  updateUndoButtons();
}

function updateUndoButtons() {
  const undoBtn = document.getElementById('btn-undo');
  const redoBtn = document.getElementById('btn-redo');
  if (undoBtn) {
    undoBtn.disabled = !undoMgr.canUndo;
    undoBtn.title = undoMgr.canUndo ? `Undo (${undoMgr.undoStack.length}) — Ctrl+Z` : 'Nothing to undo';
  }
  if (redoBtn) {
    redoBtn.disabled = !undoMgr.canRedo;
    redoBtn.title = undoMgr.canRedo ? `Redo (${undoMgr.redoStack.length}) — Ctrl+Y` : 'Nothing to redo';
  }
}

async function applySnapshot(data, { decodeAudio = false } = {}) {
  if (!data) return;
  selectObject(null);
  while (workspace.children.length > 0) {
    workspace.remove(workspace.children[0]);
  }

  (data.items || []).forEach((it) => {
    const obj = deserializeObjectNode(it);
    if (obj) workspace.add(obj);
  });

  if (data.timeline) {
    animator.deserialize(data.timeline, resolveObjectByRef);
  } else {
    animator.clearAll();
  }

  shotMgr.deserialize(data.shots);
  if (Array.isArray(data.camera?.tracks)) {
    data.camera.tracks.forEach((tr) => {
      const s = shotMgr.getAll().find((sh) => sh.id === tr.shotId);
      if (s && (!Array.isArray(s.cameraTrack) || s.cameraTrack.length === 0) && Array.isArray(tr.keys)) {
        s.cameraTrack = tr.keys.map((k) => ({ ...k }));
      }
    });
  }
  if (data.poses && typeof data.poses === 'object') {
    namedPoses = structuredClone(data.poses);
  } else {
    namedPoses = structuredClone(DEFAULT_NAMED_POSES);
  }
  captionMgr.deserialize(data.captions);
  mouthTrack = Array.isArray(data.mouthTrack)
    ? data.mouthTrack.map((m) => ({ time: Number(m.time) || 0, shape: String(m.shape || 'closed') }))
    : [];
  renderMouthTrackLane();

  if (decodeAudio) {
    await audioMgr.deserialize(data.audio);
  } else {
    audioMgr.restoreMetadata(data.audio);
  }

  if (data.loop !== undefined) document.getElementById('tl-loop-chk').checked = Boolean(data.loop);
  if (data.stepped15Fps !== undefined) {
    stepped15Fps = Boolean(data.stepped15Fps);
    const stepChk = document.getElementById('tl-stepped-15-chk');
    if (stepChk) stepChk.checked = stepped15Fps;
  }
  lightingCtrl.scanPracticals();
  if (data.render?.resolution) {
    renderResolution = ['Auto', '720', '1080', '1440', '2160'].includes(String(data.render.resolution))
      ? String(data.render.resolution)
      : 'Auto';
    const resSel = document.getElementById('render-resolution-select');
    if (resSel) resSel.value = renderResolution;
    handleResize();
  }
  if (data.render?.shadows && typeof data.render.shadows === 'object') {
    const rs = data.render.shadows;
    shadowSettings = {
      quality: ['Off', '1024', '2048', '4096'].includes(String(rs.quality)) ? String(rs.quality) : '2048',
      softness: Math.max(0, Math.min(1, Number(rs.softness ?? 0.5))),
      bias: Math.max(-0.01, Math.min(0.01, Number(rs.bias ?? -0.0005))),
      normalBias: Math.max(0, Math.min(0.2, Number(rs.normalBias ?? 0.02)))
    };
    applyShadowSettings();
  }
  if (data.render?.bloom && typeof data.render.bloom === 'object') {
    const rb = data.render.bloom;
    bloomSettings = {
      enabled: rb.enabled !== undefined ? Boolean(rb.enabled) : true,
      threshold: Math.max(0, Math.min(4, Number(rb.threshold ?? 1.0))),
      strength: Math.max(0, Math.min(3, Number(rb.strength ?? 0.6))),
      radius: Math.max(0, Math.min(1, Number(rb.radius ?? 0.4)))
    };
    syncBloomUI();
  }
  if (data.render?.ao && typeof data.render.ao === 'object') {
    const ra = data.render.ao;
    aoSettings = {
      enabled: ra.enabled !== undefined ? Boolean(ra.enabled) : true,
      strength: Math.max(0, Math.min(2, Number(ra.strength ?? 0.8))),
      radius: Math.max(0, Math.min(4, Number(ra.radius ?? 1.0)))
    };
    syncAoUI();
  }
  if (data.render?.environment && typeof data.render.environment === 'object') {
    envSettings.intensity = Math.max(0, Math.min(3, Number(data.render.environment.intensity ?? 1.0)));
    syncEnvUI();
  }
  if (data.lighting) {
    lightingCtrl.deserialize(data.lighting, data.render || null);
    if (data.sky && SKY_PRESETS[data.sky]) {
      applySkyPreset(data.sky, { recordKey: false });
      // Keep exact user-saved lighting overrides if present
      if (data.lighting.exposureEV !== undefined) lightingCtrl.setExposureEV(data.lighting.exposureEV);
      if (data.lighting.fog?.density !== undefined) lightingCtrl.setFog({ density: data.lighting.fog.density });
    } else if (data.sky) {
      currentSky = data.sky;
    }
    syncLightingReadout();
  } else if (data.render?.toneMapping) {
    lightingCtrl.setToneMapping(data.render.toneMapping);
    syncLightingReadout();
  } else if (data.sky) {
    applySkyPreset(data.sky, { recordKey: false });
  }
  rebuildSkyEnvironment();
  if (data.gridVisible !== undefined) gridHelper.visible = Boolean(data.gridVisible);

  if (data.camera) {
    if (data.camera.mount) {
      cameraMount = { ...data.camera.mount };
      orbit.enabled = false;
    } else {
      cameraMount = null;
      orbit.enabled = true;
      if (Array.isArray(data.camera.position)) camera.position.fromArray(data.camera.position);
      if (Array.isArray(data.camera.target)) orbit.target.fromArray(data.camera.target);
    }
    if (data.camera.fov) {
      camera.fov = Number(data.camera.fov);
      camera.updateProjectionMatrix();
      const fovSlider = document.getElementById('cam-fov-slider');
      const fovVal = document.getElementById('cam-fov-val');
      if (fovSlider && fovVal) {
        fovSlider.value = String(camera.fov);
        fovVal.textContent = `${Math.round(camera.fov)}°`;
      }
    }
  }

  // Sync UI duration & controls
  syncDurationUI();
  updateMountHud();
  document.getElementById('tl-follow-shots-chk').checked = shotMgr.followShots;
  document.getElementById('shots-follow-chk').checked = shotMgr.followShots;
  document.getElementById('audio-duck-chk').checked = audioMgr.duckingEnabled;
  document.getElementById('audio-duck-level').value = String(audioMgr.duckLevel);
  document.getElementById('audio-duck-val').textContent = `${Math.round(audioMgr.duckLevel * 100)}%`;

  if (playTime > animator.duration) playTime = animator.duration;
  selectedKeyIndex = -1;
  selectedKeyOwner = null;

  renderExplorer();
  renderShotsList();
  renderLightsPanel();
  renderAudioPanel();
  renderCaptionsList();
  updateDockBadges();
  updatePlaybackFrame();

  if (data.selectedRef) {
    const restoredSel = resolveObjectByRef(data.selectedRef);
    if (restoredSel) selectObject(restoredSel);
  }
  updateUndoButtons();
}

function performUndo() {
  if (!undoMgr.canUndo) return;
  const prev = undoMgr.undo(captureSnapshot(false));
  if (prev) applySnapshot(prev, { decodeAudio: false });
}

function performRedo() {
  if (!undoMgr.canRedo) return;
  const next = undoMgr.redo(captureSnapshot(false));
  if (next) applySnapshot(next, { decodeAudio: false });
}

document.getElementById('btn-undo').onclick = performUndo;
document.getElementById('btn-redo').onclick = performRedo;

function getSelectedRigForLimbCount() {
  if (!selectedObject) return null;
  if (selectedObject.userData?.isR6Rig) return selectedObject;
  if (selectedObject.userData?.isRobloxLimb && selectedObject.userData.parentRig) {
    return selectedObject.userData.parentRig;
  }
  return null;
}

function updateAnimatorLimbCounter() {
  const el = document.getElementById('animator-limb-counter');
  if (!el) return;
  const rig = getSelectedRigForLimbCount();
  if (!rig) {
    el.textContent = 'Limbs: —';
    el.style.color = '';
    el.style.borderColor = '';
    return;
  }
  const expected = ['Head', 'Torso', 'LeftArm', 'RightArm', 'LeftLeg', 'RightLeg'];
  const limbs = rig.userData?.limbs || {};
  const count = expected.filter((k) => Boolean(limbs[k])).length;
  el.textContent = `Limbs: ${count}/6`;
  el.style.color = count === 6 ? '#86efac' : '#f87171';
  el.style.borderColor = count === 6 ? 'rgba(134,239,172,0.45)' : 'rgba(248,113,113,0.65)';
}

// --- Selection & Tools ---
function selectObject(obj) {
  selectedObject = obj || null;
  selectedKeyIndex = -1;
  selectedKeyOwner = null;
  if (selectedObject) {
    selectionBox.setFromObject(selectedObject);
    selectionBox.visible = true;
    if (currentTool !== 'select') {
      transform.attach(selectedObject);
    } else {
      transform.detach();
    }
  } else {
    selectionBox.visible = false;
    transform.detach();
  }
  renderExplorer();
  renderProperties();
  renderTimelineBar();
  updatePivotMarker();
  updateAnimatorLimbCounter();
}

function setTool(tool) {
  currentTool = tool;
  document.querySelectorAll('.tool-btn').forEach((b) => {
    b.classList.toggle('active', b.dataset.tool === tool);
  });
  document.getElementById('hud-tool').textContent = `Tool: ${tool.charAt(0).toUpperCase() + tool.slice(1)}`;

  if (tool === 'select') {
    transform.detach();
  } else {
    const modeMap = { move: 'translate', rotate: 'rotate', scale: 'scale' };
    transform.setMode(modeMap[tool] || 'translate');
    if (selectedObject) transform.attach(selectedObject);
  }
}

function setSnap(val) {
  studSnap = Number(val);
  transform.setTranslationSnap(studSnap > 0 ? studSnap : null);
  transform.setScaleSnap(studSnap > 0 ? studSnap : null);
  transform.setRotationSnap(studSnap > 0 ? THREE.MathUtils.degToRad(15) : null);
  document.getElementById('hud-snap').textContent = studSnap > 0 ? `Snap: ${studSnap} Stud` : 'Snap: Off';
}
setSnap(1);

// --- Raycasting for Left-Click Select ---
const raycaster = new THREE.Raycaster();
const pointer = new THREE.Vector2();
let pointerDownPos = { x: 0, y: 0 };

canvas.addEventListener('pointerdown', (e) => {
  lastFocusArea = 'viewport';
  pointerDownPos = { x: e.clientX, y: e.clientY };
});

canvas.addEventListener('pointerup', (e) => {
  if (e.button !== 0) return;
  const dist = Math.hypot(e.clientX - pointerDownPos.x, e.clientY - pointerDownPos.y);
  if (dist > 5 || transform.dragging) return;

  const rect = canvas.getBoundingClientRect();
  pointer.x = ((e.clientX - rect.left) / rect.width) * 2 - 1;
  pointer.y = -((e.clientY - rect.top) / rect.height) * 2 + 1;

  raycaster.setFromCamera(pointer, camera);
  const hits = raycaster.intersectObjects(workspace.children, true);
  if (hits.length === 0) {
    selectObject(null);
    return;
  }

  let target = hits[0].object;
  if (target.userData?.redirectSelect) {
    target = target.userData.redirectSelect;
  }
  if (e.shiftKey) {
    let cur = target;
    while (cur.parent && cur.parent !== workspace) {
      cur = cur.parent;
    }
    target = cur;
  }
  selectObject(target);
});

// --- Explorer UI ---
function getIconFor(obj) {
  if (obj.userData?.isR6Rig) return '🧑';
  if (obj.userData?.shape === 'TextBubble') return '💬';
  if (obj.userData?.className === 'SpawnLocation') return '🌀';
  if (obj.userData?.className === 'Model') return '📦';
  if (obj.userData?.shape === 'Sphere') return '⚪';
  if (obj.userData?.shape === 'Wedge') return '◢';
  if (obj.userData?.shape === 'Cylinder') return '⬭';
  return '🟦';
}

function renderExplorer() {
  const list = document.getElementById('explorer-list');
  list.innerHTML = '';

  const appendNode = (obj, depth = 0) => {
    const isChild = depth > 0;
    const row = document.createElement('div');
    row.className = `exp-item${isChild ? ' child' : ''}${selectedObject === obj ? ' selected' : ''}`;
    if (depth > 1) row.style.paddingLeft = `${10 + depth * 12}px`;

    const left = document.createElement('div');
    left.className = 'exp-left';
    const hasKeys = animator.hasTrack(obj) ? ' ◆' : '';
    const linkBadge = obj.userData?.isAttachedProp ? '🔗 ' : '';
    left.innerHTML = `<span>${getIconFor(obj)}</span><span>${linkBadge}${obj.name}${hasKeys}</span>`;
    row.appendChild(left);

    const actions = document.createElement('div');
    actions.className = 'exp-actions';

    const visBtn = document.createElement('button');
    visBtn.textContent = obj.visible ? '👁' : '🚫';
    visBtn.title = 'Toggle Visibility';
    visBtn.onclick = (e) => {
      e.stopPropagation();
      pushUndo();
      obj.visible = !obj.visible;
      renderExplorer();
      if (selectedObject === obj) renderProperties();
    };
    actions.appendChild(visBtn);

    if (!obj.userData?.isRobloxLimb) {
      const delBtn = document.createElement('button');
      delBtn.textContent = '✕';
      delBtn.title = 'Delete';
      delBtn.onclick = (e) => {
        e.stopPropagation();
        deleteObject(obj);
      };
      actions.appendChild(delBtn);
    }

    row.appendChild(actions);
    row.onclick = () => selectObject(obj);
    list.appendChild(row);

    obj.children.forEach((child) => {
      if (child.userData?.isRobloxLimb || child.userData?.isRobloxObject) {
        appendNode(child, depth + 1);
      }
    });
  };

  workspace.children.forEach((obj) => appendNode(obj, 0));
}

// --- Properties UI ---
function renderProperties() {
  const body = document.getElementById('properties-body');
  const typeLabel = document.getElementById('prop-type');

  if (!selectedObject) {
    typeLabel.textContent = 'No Selection';
    body.innerHTML = '<div class="empty-props">Click any Part, Rig, or Limb in the 3D Viewport or Explorer to edit its exact Stud dimensions &amp; properties.</div>';
    return;
  }

  const obj = selectedObject;
  typeLabel.textContent = obj.userData?.className || 'Instance';
  body.innerHTML = '';

  const addRow = (label, el) => {
    const row = document.createElement('div');
    row.className = 'prop-row';
    const lbl = document.createElement('div');
    lbl.className = 'prop-label';
    lbl.textContent = label;
    row.appendChild(lbl);
    row.appendChild(el);
    body.appendChild(row);
  };

  // Name (separated visually from numeric transform fields)
  const nameInput = document.createElement('input');
  nameInput.className = 'prop-input';
  nameInput.value = obj.name;
  nameInput.onchange = () => {
    pushUndo();
    obj.name = nameInput.value || 'Part';
    renderExplorer();
    renderTimelineBar();
  };
  addRow('Name', nameInput);
  body.lastElementChild?.classList.add('prop-name-row');

  // Visible toggle (also keyframable!)
  const visWrap = document.createElement('label');
  visWrap.className = 'tl-loop';
  const visChk = document.createElement('input');
  visChk.type = 'checkbox';
  visChk.checked = obj.visible;
  visChk.onchange = () => {
    pushUndo();
    obj.visible = visChk.checked;
    renderExplorer();
  };
  const visTxt = document.createElement('span');
  visTxt.textContent = obj.visible ? 'Shown' : 'Hidden';
  visChk.addEventListener('change', () => {
    visTxt.textContent = visChk.checked ? 'Shown' : 'Hidden';
  });
  visWrap.appendChild(visChk);
  visWrap.appendChild(visTxt);
  addRow('Visible', visWrap);

  // Per-part Cast Shadow checkbox (default on, saved at items[].castShadow)
  const csWrap = document.createElement('label');
  csWrap.className = 'tl-loop';
  const csChk = document.createElement('input');
  csChk.type = 'checkbox';
  const curCast = obj.userData?.castShadow !== undefined ? Boolean(obj.userData.castShadow) : (obj.isMesh ? Boolean(obj.castShadow) : true);
  csChk.checked = curCast;
  csChk.onchange = () => {
    pushUndo();
    const val = csChk.checked;
    obj.userData.castShadow = val;
    if (obj.isMesh) obj.castShadow = val;
    obj.traverse((ch) => {
      if (ch.isMesh) ch.castShadow = val;
    });
  };
  csWrap.appendChild(csChk);
  csWrap.appendChild(document.createTextNode(' Cast Shadow'));
  addRow('Cast Shadow', csWrap);

  // Attach To (parent prop to a rig, named limb, or part — preserves world transform!)
  if (!obj.userData?.isRobloxLimb) {
    const attachSel = document.createElement('select');
    attachSel.className = 'prop-select';
    attachSel.id = 'prop-attach-select';

    const noneOpt = document.createElement('option');
    noneOpt.value = '';
    noneOpt.textContent = 'None (Workspace)';
    attachSel.appendChild(noneOpt);

    const isDescendantOf = (candidate, ancestor) => {
      let cur = candidate;
      while (cur) {
        if (cur === ancestor) return true;
        cur = cur.parent;
      }
      return false;
    };

    const currentParentRef = obj.parent && obj.parent !== workspace ? getRefForObject(obj.parent) : null;
    const currentParentKey = currentParentRef ? JSON.stringify(currentParentRef) : '';

    workspace.children.forEach((candidate) => {
      if (candidate === obj || isDescendantOf(candidate, obj)) return;
      ensurePlaceId(candidate);
      if (candidate.userData?.isR6Rig && candidate.userData.limbs) {
        const rootRef = JSON.stringify({ rootId: candidate.userData.placeId, limbName: null, childPath: null });
        const rootOpt = document.createElement('option');
        rootOpt.value = rootRef;
        rootOpt.textContent = `${candidate.name} (Rig Root)`;
        if (currentParentKey === rootRef) rootOpt.selected = true;
        attachSel.appendChild(rootOpt);

        ['Head', 'Torso', 'LeftArm', 'RightArm', 'LeftLeg', 'RightLeg'].forEach((limbName) => {
          if (!candidate.userData.limbs[limbName]) return;
          const limbRef = JSON.stringify({ rootId: candidate.userData.placeId, limbName, childPath: null });
          const opt = document.createElement('option');
          opt.value = limbRef;
          opt.textContent = `${candidate.name} → ${limbName}`;
          if (currentParentKey === limbRef) opt.selected = true;
          attachSel.appendChild(opt);
        });
      } else if (candidate.userData?.isRobloxObject) {
        const refStr = JSON.stringify({ rootId: candidate.userData.placeId, limbName: null, childPath: null });
        const opt = document.createElement('option');
        opt.value = refStr;
        opt.textContent = candidate.name;
        if (currentParentKey === refStr) opt.selected = true;
        attachSel.appendChild(opt);
      }
    });

    attachSel.onchange = () => {
      pushUndo();
      if (!attachSel.value) {
        workspace.attach(obj);
        obj.userData.isAttachedProp = false;
      } else {
        const targetRef = JSON.parse(attachSel.value);
        const targetObj = resolveObjectByRef(targetRef);
        if (targetObj && !isDescendantOf(targetObj, obj)) {
          const savedQuat = obj.quaternion.clone();
          const savedScale = obj.scale.clone();
          targetObj.attach(obj);
          if (obj.userData?.isHandheldProp && (targetRef.limbName === 'LeftArm' || targetRef.limbName === 'RightArm')) {
            obj.position.set(0, -1.65, 0);
            obj.quaternion.copy(savedQuat);
            obj.scale.copy(savedScale);
          }
          obj.userData.isAttachedProp = true;
        }
      }
      selectionBox.update();
      renderExplorer();
      renderProperties();
    };
    addRow('Attach To', attachSel);
  }

  // Item 12 helper: apply live on input (120 ms debounce), keep onchange as ONE true pre-edit Undo checkpoint
  const bindDebouncedField = (inp, applyFn, onCommitExtra = null) => {
    let timer = null;
    let savedBefore = null;
    const captureBefore = () => {
      if (savedBefore === null) savedBefore = captureSnapshot(false);
    };
    inp.addEventListener('focus', () => { savedBefore = null; });
    inp.addEventListener('input', () => {
      captureBefore();
      if (timer) clearTimeout(timer);
      timer = setTimeout(() => {
        timer = null;
        applyFn(false);
      }, 120);
    });
    inp.addEventListener('change', () => {
      if (timer) { clearTimeout(timer); timer = null; }
      if (savedBefore !== null) {
        undoMgr.push(savedBefore);
        markDirty();
        updateUndoButtons();
        savedBefore = null;
      } else {
        pushUndo();
      }
      applyFn(true);
      if (onCommitExtra) onCommitExtra();
    });
  };

  const makeAxisCell = (axis, inp) => {
    const cell = document.createElement('div');
    cell.className = 'prop-axis-cell';
    const tag = document.createElement('span');
    tag.className = `prop-axis-tag ${axis}`;
    tag.textContent = axis.toUpperCase();
    cell.append(tag, inp);
    return cell;
  };

  const tfHdr = document.createElement('div');
  tfHdr.className = 'prop-group-header';
  tfHdr.textContent = 'Transform (X · Y · Z)';
  body.appendChild(tfHdr);

  // Position (Studs)
  const posWrap = document.createElement('div');
  posWrap.className = 'prop-vec3';
  ['x', 'y', 'z'].forEach((axis) => {
    const inp = document.createElement('input');
    inp.type = 'number';
    inp.step = '0.5';
    inp.value = obj.position[axis].toFixed(2);
    inp.title = `Position ${axis.toUpperCase()} (Studs)`;
    bindDebouncedField(inp, () => {
      obj.position[axis] = parseFloat(inp.value) || 0;
      selectionBox.update();
    });
    posWrap.appendChild(makeAxisCell(axis, inp));
  });
  addRow('Position', posWrap);

  // Size (Studs)
  const sizeWrap = document.createElement('div');
  sizeWrap.className = 'prop-vec3';
  ['x', 'y', 'z'].forEach((axis) => {
    const inp = document.createElement('input');
    inp.type = 'number';
    inp.step = '0.5';
    inp.min = '0.1';
    inp.value = obj.scale[axis].toFixed(2);
    inp.title = `Size ${axis.toUpperCase()} (Studs)`;
    bindDebouncedField(inp, () => {
      obj.scale[axis] = Math.max(0.1, parseFloat(inp.value) || 1);
      selectionBox.update();
    });
    sizeWrap.appendChild(makeAxisCell(axis, inp));
  });
  addRow('Size', sizeWrap);

  // Orientation (Degrees) — rotates about local hinge pivot when pivot != [0,0,0]
  const rotWrap = document.createElement('div');
  rotWrap.className = 'prop-vec3';
  const rotInputs = {};
  const clampDeg = (v) => Math.max(-360, Math.min(360, Number.isFinite(v) ? v : 0));
  const applyOrientation = (isCommit) => {
    const rx = clampDeg(parseFloat(rotInputs.x.value) || 0);
    const ry = clampDeg(parseFloat(rotInputs.y.value) || 0);
    const rz = clampDeg(parseFloat(rotInputs.z.value) || 0);
    if (isCommit) {
      rotInputs.x.value = String(rx);
      rotInputs.y.value = String(ry);
      rotInputs.z.value = String(rz);
    }
    const nextEuler = new THREE.Euler(
      THREE.MathUtils.degToRad(rx),
      THREE.MathUtils.degToRad(ry),
      THREE.MathUtils.degToRad(rz),
      obj.rotation.order
    );
    rotateAboutPivot(obj, nextEuler);
    const rigForLimb = obj.userData?.isRobloxLimb
      ? (obj.userData.parentRig || (() => {
          let cur = obj.parent;
          while (cur) {
            if (cur.userData?.isR6Rig) return cur;
            cur = cur.parent;
          }
          return null;
        })())
      : null;
    if (rigForLimb) {
      rigForLimb.userData.activeAnim = 'custom';
      if (isCommit) {
        const keyOwner = selectedKeyOwner === rigForLimb ? rigForLimb : obj;
        const ownerKeys = animator.getKeyframesFor(keyOwner);
        const targetTime = (selectedKeyIndex >= 0 && selectedKeyOwner === keyOwner && ownerKeys[selectedKeyIndex])
          ? ownerKeys[selectedKeyIndex].time
          : playTime;
        const res = animator.addKeyframe(keyOwner, targetTime, {
          easing: tlEasingSelect?.value || 'linear',
          visible: keyOwner.visible,
          animState: keyOwner.userData?.isR6Rig ? 'custom' : null
        });
        if (res) {
          selectedKeyOwner = keyOwner;
          selectedKeyIndex = res.index;
        }
        renderTimelineBar();
        renderExplorer();
      }
    }
    selectionBox.update();
    updatePivotMarker();
  };
  ['x', 'y', 'z'].forEach((axis) => {
    const inp = document.createElement('input');
    inp.type = 'number';
    inp.min = '-360';
    inp.max = '360';
    inp.step = '15';
    inp.value = String(Math.round(THREE.MathUtils.radToDeg(obj.rotation[axis])) || 0);
    inp.title = `Orientation ${axis.toUpperCase()} (Degrees)`;
    rotInputs[axis] = inp;
    bindDebouncedField(inp, applyOrientation);
    rotWrap.appendChild(makeAxisCell(axis, inp));
  });
  addRow('Orientation', rotWrap);

  // Hinge Pivot (Local Studs) for any Part/Mesh AND for each child with a non-zero pivot inside a Model (Item 13)
  const renderPivotRows = (target, labelSuffix = '') => {
    if (!Array.isArray(target.userData.pivot)) target.userData.pivot = [0, 0, 0];
    const pv = target.userData.pivot;
    const pvWrap = document.createElement('div');
    pvWrap.className = 'prop-vec3';
    ['x', 'y', 'z'].forEach((axis, idx) => {
      const inp = document.createElement('input');
      inp.type = 'number';
      inp.min = '-50';
      inp.max = '50';
      inp.step = '0.05';
      inp.value = Number(pv[idx] || 0).toFixed(2);
      inp.title = `Pivot ${axis.toUpperCase()} (Local Studs)`;
      bindDebouncedField(inp, () => {
        const v = Math.max(-50, Math.min(50, parseFloat(inp.value) || 0));
        target.userData.pivot[idx] = v;
        updatePivotMarker();
      });
      pvWrap.appendChild(makeAxisCell(axis, inp));
    });
    addRow(labelSuffix ? `Pivot · ${labelSuffix}` : 'Pivot', pvWrap);

    const snapWrap = document.createElement('div');
    snapWrap.style.display = 'flex';
    snapWrap.style.flexWrap = 'wrap';
    snapWrap.style.gap = '3px';
    const sx = target.scale.x / 2;
    const sy = target.scale.y / 2;
    const sz = target.scale.z / 2;
    [
      ['Ctr', [0, 0, 0]],
      ['-X', [-sx, 0, 0]],
      ['+X', [sx, 0, 0]],
      ['-Y', [0, -sy, 0]],
      ['+Y', [0, sy, 0]],
      ['-Z', [0, 0, -sz]],
      ['+Z', [0, 0, sz]],
      ['Cnr', [-sx, -sy, -sz]]
    ].forEach(([lbl, vec]) => {
      const b = document.createElement('button');
      b.type = 'button';
      b.className = 'tl-btn mini';
      b.textContent = lbl;
      b.onclick = () => {
        pushUndo();
        target.userData.pivot = vec.map((v) => Number(v.toFixed(3)));
        updatePivotMarker();
        renderProperties();
      };
      snapWrap.appendChild(b);
    });
    addRow(labelSuffix ? `Snap Pivot · ${labelSuffix}` : 'Snap Pivot', snapWrap);
  };

  if (obj.isMesh && !obj.userData?.isR6Rig && obj.userData?.shape !== 'TextBubble') {
    renderPivotRows(obj);
  } else if (!obj.isMesh && !obj.userData?.isR6Rig) {
    const pivotKids = getNonZeroPivotChildren(obj);
    pivotKids.forEach((child) => renderPivotRows(child, child.name));
  }

  // R6 Rig Animation Clip, Named Poses, Face, Hair, Per-Limb Colors & Flat Clothing Texture Slots
  if (obj.userData?.isR6Rig) {
    const animSel = document.createElement('select');
    animSel.className = 'prop-select';
    ['idle', 'walk', 'run', 'hold', 'jump', 'wave', 'dance', 'ragdoll', 'custom'].forEach((a) => {
      const opt = document.createElement('option');
      opt.value = a;
      const clip = RIG_CLIPS[a];
      const meta = clip && clip.strideStuds > 0
        ? ` (${clip.length}s · ${clip.strideStuds}st)`
        : (clip ? ` (${clip.length}s)` : '');
      opt.textContent = a === 'custom' ? 'Custom Pose (Joints)' : `${a.charAt(0).toUpperCase() + a.slice(1)}${meta}`;
      if (obj.userData.activeAnim === a) opt.selected = true;
      animSel.appendChild(opt);
    });
    animSel.onchange = () => {
      pushUndo();
      obj.userData.activeAnim = animSel.value;
      if (!animator.hasAnyTrackForRig(obj)) {
        applyR6PresetAnimation(obj, playTime, getSkipLimbsForRig(obj));
      }
    };
    addRow('R6 Clip', animSel);

    // Item 33: Blend (s) control under anim clip dropdown (0..2, default 0.25, step 0.05)
    const blendInp = document.createElement('input');
    blendInp.type = 'number';
    blendInp.id = 'prop-blend-time';
    blendInp.className = 'prop-input';
    blendInp.min = '0'; blendInp.max = '2'; blendInp.step = '0.05';
    blendInp.value = String(obj.userData.blendTime ?? 0.25);
    blendInp.oninput = () => {
      obj.userData.blendTime = Math.max(0, Math.min(2, parseFloat(blendInp.value) || 0));
    };
    blendInp.onchange = () => {
      pushUndo();
      obj.userData.blendTime = Math.max(0, Math.min(2, parseFloat(blendInp.value) || 0));
      const existing = animator.getKeyframesFor(obj);
      const curK = existing.find((k) => Math.abs(k.time - playTime) < 0.03);
      if (curK) curK.blendTime = obj.userData.blendTime;
      markDirty();
    };
    addRow('Blend (s)', blendInp);

    // Reusable Named Poses (sit, grip, wave, look-left + user saved poses)
    const poseWrap = document.createElement('div');
    poseWrap.style.display = 'flex';
    poseWrap.style.flexWrap = 'wrap';
    poseWrap.style.gap = '3px';
    poseWrap.style.alignItems = 'center';
    const poseSel = document.createElement('select');
    poseSel.className = 'prop-select';
    poseSel.style.flex = '1';
    Object.keys(namedPoses).forEach((pn) => {
      const opt = document.createElement('option');
      opt.value = pn;
      opt.textContent = pn;
      poseSel.appendChild(opt);
    });
    const applyPoseBtn = document.createElement('button');
    applyPoseBtn.type = 'button';
    applyPoseBtn.className = 'tl-btn mini accent';
    applyPoseBtn.textContent = 'Apply';
    applyPoseBtn.onclick = () => {
      const p = namedPoses[poseSel.value];
      if (!p) return;
      pushUndo();
      obj.userData.activeAnim = 'custom';
      applyRigPose(obj, p);
      selectionBox.update();
      renderProperties();
    };
    const savePoseBtn = document.createElement('button');
    savePoseBtn.type = 'button';
    savePoseBtn.className = 'tl-btn mini';
    savePoseBtn.textContent = 'Save';
    savePoseBtn.onclick = () => {
      const name = prompt('Name this pose (e.g. sit, reach, react):', 'pose1');
      if (!name || !name.trim()) return;
      pushUndo();
      namedPoses[name.trim()] = captureRigPose(obj);
      renderProperties();
    };
    const delPoseBtn = document.createElement('button');
    delPoseBtn.type = 'button';
    delPoseBtn.className = 'tl-btn mini danger';
    delPoseBtn.textContent = '×';
    delPoseBtn.title = 'Delete selected pose';
    delPoseBtn.onclick = () => {
      const pn = poseSel.value;
      if (!pn || !namedPoses[pn]) return;
      pushUndo();
      delete namedPoses[pn];
      renderProperties();
    };
    poseWrap.append(poseSel, applyPoseBtn, savePoseBtn, delPoseBtn);
    addRow('Named Pose', poseWrap);

    const faceSel = document.createElement('select');
    faceSel.className = 'prop-select';
    FACE_TYPES.forEach((f) => {
      const opt = document.createElement('option');
      opt.value = f;
      opt.textContent = f.charAt(0).toUpperCase() + f.slice(1);
      if (obj.userData.faceType === f) opt.selected = true;
      faceSel.appendChild(opt);
    });
    faceSel.onchange = () => {
      pushUndo();
      setRigFace(obj, faceSel.value);
      const nextFw = {};
      FACE_TYPES.forEach((ft) => { nextFw[ft] = ft === faceSel.value ? 1 : 0; });
      obj.userData.faceWeights = nextFw;
      obj.userData._lastFaceBlendSig = '';
      renderProperties();
    };
    addRow('Face', faceSel);

    // Item 36: Face Weights (all 12 faces 0..1 step 0.05) + Face Blend readout of top 2
    if (!obj.userData.faceWeights) {
      const initFw = {};
      const activeF = obj.userData.faceType || 'smile';
      FACE_TYPES.forEach((ft) => { initFw[ft] = ft === activeF ? 1 : 0; });
      obj.userData.faceWeights = initFw;
    }
    const fwWrap = document.createElement('div');
    fwWrap.style.cssText = 'display:flex;flex-direction:column;gap:2px;width:100%;font-size:10px;';
    const blendReadout = document.createElement('div');
    blendReadout.id = 'prop-face-blend-readout';
    blendReadout.style.cssText = 'color:#93c5fd;font-weight:700;margin-bottom:2px;';
    const updateBlendReadout = (fw) => {
      const top2 = getTopTwoFaces(fw);
      blendReadout.textContent = top2.length > 0
        ? top2.map(([n, w]) => `${n} ${w.toFixed(2)}`).join(' + ')
        : 'none';
    };
    updateBlendReadout(obj.userData.faceWeights);
    fwWrap.appendChild(blendReadout);
    const grid = document.createElement('div');
    grid.style.cssText = 'display:grid;grid-template-columns:1fr 1fr;gap:2px 6px;';
    FACE_TYPES.forEach((ft) => {
      const lbl = document.createElement('label');
      lbl.style.cssText = 'display:flex;align-items:center;justify-content:space-between;gap:3px;';
      const sp = document.createElement('span');
      sp.textContent = ft.charAt(0).toUpperCase() + ft.slice(1);
      const sl = document.createElement('input');
      sl.type = 'range';
      sl.className = 'face-weight-slider';
      sl.dataset.face = ft;
      sl.min = '0'; sl.max = '1'; sl.step = '0.05';
      sl.value = String(obj.userData.faceWeights[ft] ?? 0);
      sl.style.width = '54px';
      const commitFw = () => {
        const v = Math.max(0, Math.min(1, parseFloat(sl.value) || 0));
        obj.userData.faceWeights[ft] = Number(v.toFixed(2));
        applyFaceWeightsToRig(obj, obj.userData.faceWeights);
        updateBlendReadout(obj.userData.faceWeights);
        const curK = animator.getKeyframesFor(obj).find((k) => Math.abs(k.time - playTime) < 0.03);
        if (curK) curK.faceWeights = { ...obj.userData.faceWeights };
        markDirty();
      };
      sl.oninput = commitFw;
      sl.onchange = () => { pushUndo(); commitFw(); };
      lbl.append(sp, sl);
      grid.appendChild(lbl);
    });
    fwWrap.appendChild(grid);
    addRow('Face Blend', fwWrap);

    // Attachable Hair Style + Colour + Remove
    const hairWrap = document.createElement('div');
    hairWrap.className = 'clothing-slot-row';
    const hairSel = document.createElement('select');
    hairSel.className = 'prop-select';
    hairSel.style.flex = '1';
    HAIR_STYLES.forEach((hs) => {
      const opt = document.createElement('option');
      opt.value = hs.id;
      opt.textContent = hs.label;
      if ((obj.userData.hairStyle || 'none') === hs.id) opt.selected = true;
      hairSel.appendChild(opt);
    });
    hairSel.onchange = () => {
      pushUndo();
      setRigHair(obj, hairSel.value, obj.userData.hairColor || '#4A3321');
    };
    const hairCol = document.createElement('input');
    hairCol.type = 'color';
    hairCol.className = 'prop-color';
    hairCol.style.width = '28px';
    hairCol.value = obj.userData.hairColor || '#4A3321';
    hairCol.oninput = () => setRigHair(obj, obj.userData.hairStyle || 'none', hairCol.value);
    hairCol.onchange = () => pushUndo();
    const hairRm = document.createElement('button');
    hairRm.type = 'button';
    hairRm.className = 'tl-btn mini';
    hairRm.textContent = '×';
    hairRm.title = 'Remove Hair';
    hairRm.onclick = () => {
      pushUndo();
      setRigHair(obj, 'none');
      hairSel.value = 'none';
    };
    hairWrap.append(hairSel, hairCol, hairRm);
    addRow('Hair', hairWrap);

    // Item 31: Foot IK toggle (default off) — shows 0.6 stud LeftFoot/RightFoot ankle spheres
    const footIkWrap = document.createElement('label');
    footIkWrap.style.cssText = 'display:inline-flex;align-items:center;gap:6px;font-size:11px;cursor:pointer;';
    const footIkChk = document.createElement('input');
    footIkChk.type = 'checkbox';
    footIkChk.id = 'prop-foot-ik-chk';
    footIkChk.checked = Boolean(obj.userData.footIKEnabled);
    footIkChk.onchange = () => {
      pushUndo();
      obj.userData.footIKEnabled = footIkChk.checked;
      if (obj.userData.footTargets) {
        Object.values(obj.userData.footTargets).forEach((s) => { s.visible = footIkChk.checked; });
      }
    };
    footIkWrap.append(footIkChk, document.createTextNode('Show & Enable Ankle Targets'));
    addRow('Foot IK', footIkWrap);

    // Item 32: Hand IK controls (Snap Hand, Grip, Grip Radius 0.2..1.5 default 0.4)
    const handIkWrap = document.createElement('div');
    handIkWrap.style.cssText = 'display:flex;flex-wrap:wrap;gap:4px;align-items:center;font-size:10px;';
    const gripRadInp = document.createElement('input');
    gripRadInp.type = 'number';
    gripRadInp.id = 'prop-grip-radius';
    gripRadInp.min = '0.2'; gripRadInp.max = '1.5'; gripRadInp.step = '0.05';
    gripRadInp.value = String(obj.userData.gripRadius ?? 0.4);
    gripRadInp.className = 'prop-input';
    gripRadInp.style.width = '46px';
    gripRadInp.onchange = () => {
      pushUndo();
      obj.userData.gripRadius = Math.max(0.2, Math.min(1.5, parseFloat(gripRadInp.value) || 0.4));
    };
    const saveHandIK = (armName, targetArr) => {
      pushUndo();
      const rad = Math.max(0.2, Math.min(1.5, parseFloat(gripRadInp.value) || 0.4));
      obj.userData.gripRadius = rad;
      const cur = structuredClone(animator.getActiveRigExtras(obj, playTime).handIK || {});
      cur[armName] = { target: targetArr, gripRadius: rad };
      obj.userData.activeAnim = 'custom';
      animator.addKeyframe(obj, playTime, { easing: 'linear', animState: 'custom', handIK: cur });
      renderTimelineBar();
      markDirty();
    };
    const snapHandBtn = document.createElement('button');
    snapHandBtn.type = 'button'; snapHandBtn.id = 'btn-hand-snap';
    snapHandBtn.className = 'tl-btn mini'; snapHandBtn.textContent = 'Snap Hand';
    snapHandBtn.onclick = () => {
      obj.updateMatrixWorld(true);
      const rArm = obj.userData.limbs?.RightArm;
      const wp = new THREE.Vector3(0, -1.65, 0);
      if (rArm) rArm.localToWorld(wp);
      wp.z += 0.25;
      saveHandIK('RightArm', [Number(wp.x.toFixed(3)), Number(wp.y.toFixed(3)), Number(wp.z.toFixed(3))]);
    };
    const gripBtn = document.createElement('button');
    gripBtn.type = 'button'; gripBtn.id = 'btn-hand-grip';
    gripBtn.className = 'tl-btn mini'; gripBtn.textContent = 'Grip';
    gripBtn.onclick = () => {
      const prev = animator.getActiveRigExtras(obj, playTime).handIK?.RightArm;
      const rad = Math.max(0.2, Math.min(1.5, parseFloat(gripRadInp.value) || 0.4));
      obj.updateMatrixWorld(true);
      const wp = new THREE.Vector3(0, -1.65, 0);
      if (obj.userData.limbs?.RightArm) obj.userData.limbs.RightArm.localToWorld(wp);
      saveHandIK('RightArm', prev?.target || [Number(wp.x.toFixed(3)), Number(wp.y.toFixed(3)), Number(wp.z.toFixed(3))]);
    };
    const grLbl = document.createElement('label');
    grLbl.style.cssText = 'display:inline-flex;align-items:center;gap:2px;';
    grLbl.append(document.createTextNode('Grip Radius '), gripRadInp);
    handIkWrap.append(snapHandBtn, gripBtn, grLbl);
    addRow('Hand IK', handIkWrap);

    // Item 34: Look At (None | Camera | Object, weight 0..1 default 1, yaw ±60°, neck ±30°, pitch ±25°, eye ±20°)
    const lookCfg = obj.userData.lookAt || { targetRef: null, weight: 1, yaw: 0, pitch: 0 };
    const lookWrap = document.createElement('div');
    lookWrap.style.cssText = 'display:flex;gap:4px;align-items:center;width:100%;';
    const lookSel = document.createElement('select');
    lookSel.id = 'prop-look-at-select';
    lookSel.className = 'prop-select';
    lookSel.style.flex = '1';
    const optNone = document.createElement('option'); optNone.value = ''; optNone.textContent = 'None';
    const optCam = document.createElement('option'); optCam.value = 'Camera'; optCam.textContent = 'Camera';
    lookSel.append(optNone, optCam);
    workspace.children.forEach((cand) => {
      if (cand === obj || !cand.userData?.isRobloxObject) return;
      ensurePlaceId(cand);
      const o = document.createElement('option');
      o.value = cand.userData.placeId;
      o.textContent = cand.name;
      lookSel.appendChild(o);
    });
    lookSel.value = lookCfg.targetRef || '';
    const lookW = document.createElement('input');
    lookW.type = 'number'; lookW.id = 'prop-look-at-weight';
    lookW.min = '0'; lookW.max = '1'; lookW.step = '0.05';
    lookW.value = String(lookCfg.weight ?? 1);
    lookW.className = 'prop-input'; lookW.style.width = '46px';
    const saveLookAt = () => {
      const targetRef = lookSel.value || null;
      const weight = Math.max(0, Math.min(1, parseFloat(lookW.value) || 0));
      const next = targetRef ? { targetRef, weight, yaw: 0, pitch: 0 } : null;
      obj.userData.lookAt = next;
      if (next) applyLookAtForRig(obj, next, camera);
      const curK = animator.getKeyframesFor(obj).find((k) => Math.abs(k.time - playTime) < 0.03);
      if (curK) curK.lookAt = next ? { ...next } : undefined;
      markDirty();
    };
    lookSel.onchange = () => { pushUndo(); saveLookAt(); };
    lookW.oninput = saveLookAt;
    lookW.onchange = () => { pushUndo(); saveLookAt(); };
    lookWrap.append(lookSel, lookW);
    addRow('Look At', lookWrap);

    // Per-Limb Body Colors
    const limbColorsWrap = document.createElement('div');
    limbColorsWrap.style.display = 'grid';
    limbColorsWrap.style.gridTemplateColumns = 'repeat(3, 1fr)';
    limbColorsWrap.style.gap = '4px';
    [
      ['Head', 'Head'],
      ['Torso', 'Torso'],
      ['LeftArm', 'L Arm'],
      ['RightArm', 'R Arm'],
      ['LeftLeg', 'L Leg'],
      ['RightLeg', 'R Leg']
    ].forEach(([limbKey, label]) => {
      const cell = document.createElement('label');
      cell.style.display = 'flex';
      cell.style.alignItems = 'center';
      cell.style.gap = '3px';
      cell.style.fontSize = '10px';
      cell.style.color = '#c5cbd6';
      const inp = document.createElement('input');
      inp.type = 'color';
      inp.className = 'prop-color';
      inp.style.width = '22px';
      inp.style.height = '18px';
      inp.dataset.limbColor = limbKey;
      inp.value = obj.userData.limbColors?.[limbKey] || obj.userData.limbs?.[limbKey]?.userData?.brickColor || '#A3A2A5';
      inp.oninput = () => setRigLimbColor(obj, limbKey, inp.value);
      inp.onchange = () => pushUndo();
      const span = document.createElement('span');
      span.textContent = label;
      cell.append(inp, span);
      limbColorsWrap.appendChild(cell);
    });
    const _expectedLimbs = ['Head', 'Torso', 'LeftArm', 'RightArm', 'LeftLeg', 'RightLeg'];
    const _drivenLimbCount = _expectedLimbs.filter((k) => Boolean(obj.userData.limbs?.[k])).length;
    addRow(`Limb Colours (${_drivenLimbCount}/6)`, limbColorsWrap);

    const addClothingSlot = (label, templateFn, filename, applyFn) => {
      const wrap = document.createElement('div');
      wrap.className = 'clothing-slot-row';
      const tplBtn = document.createElement('button');
      tplBtn.type = 'button';
      tplBtn.className = 'tl-btn mini';
      tplBtn.textContent = 'UV Template';
      tplBtn.onclick = () => triggerDownloadDataUrl(templateFn(), filename);

      const upBtn = document.createElement('button');
      upBtn.type = 'button';
      upBtn.className = 'tl-btn mini accent';
      upBtn.textContent = 'Upload';
      const fileInp = document.createElement('input');
      fileInp.type = 'file';
      fileInp.accept = 'image/*';
      fileInp.style.display = 'none';
      fileInp.onchange = () => {
        const file = fileInp.files?.[0];
        if (!file) return;
        const reader = new FileReader();
        reader.onload = () => {
          if (typeof reader.result === 'string') {
            pushUndo();
            applyFn(obj, reader.result);
          }
        };
        reader.readAsDataURL(file);
        fileInp.value = '';
      };
      upBtn.onclick = () => fileInp.click();

      wrap.append(tplBtn, upBtn, fileInp);
      addRow(label, wrap);
    };

    addClothingSlot('Shirt (512)', generateShirtUVTemplateDataUrl, 'r6_shirt_uv_512.png', applyCustomShirtToRig);
    addClothingSlot('Pants (512)', generatePantsUVTemplateDataUrl, 'r6_pants_uv_512.png', applyCustomPantsToRig);
    addClothingSlot(
      'Face (256)',
      () => generateFaceTemplateDataUrl(obj.userData.limbs?.Head?.userData?.brickColor || '#E6E4DE'),
      'r6_face_256.png',
      applyCustomFaceToRig
    );
  }

  // Text Bubble Editor
  if (obj.userData?.shape === 'TextBubble') {
    const txtInp = document.createElement('input');
    txtInp.className = 'prop-input';
    txtInp.value = obj.userData.bubbleText || 'Subscribe!';
    txtInp.onfocus = () => { dragUndoSnapshot = captureSnapshot(false); };
    txtInp.oninput = () => {
      obj.userData.bubbleText = txtInp.value;
      obj.material.map = createTextBubbleTexture(txtInp.value);
      obj.material.needsUpdate = true;
    };
    txtInp.onblur = () => {
      if (dragUndoSnapshot) {
        undoMgr.push(dragUndoSnapshot);
        dragUndoSnapshot = null;
        updateUndoButtons();
      }
    };
    addRow('Bubble Text', txtInp);

    const hInp = document.createElement('input');
    hInp.type = 'number';
    hInp.className = 'prop-input';
    hInp.min = '0.1';
    hInp.max = '4';
    hInp.step = '0.05';
    hInp.value = String(Number(obj.userData.textHeightStuds ?? 0.35).toFixed(2));
    hInp.onchange = () => {
      pushUndo();
      obj.userData.textHeightStuds = Math.max(0.1, Math.min(4, parseFloat(hInp.value) || 0.35));
      updateConstantScreenBubbles(camera);
    };
    addRow('Text H (Studs)', hInp);

    const constLabel = document.createElement('label');
    constLabel.style.display = 'flex';
    constLabel.style.alignItems = 'center';
    constLabel.style.gap = '6px';
    constLabel.style.fontSize = '11px';
    const constChk = document.createElement('input');
    constChk.type = 'checkbox';
    constChk.checked = Boolean(obj.userData.constantScreenSize);
    constChk.onchange = () => {
      pushUndo();
      obj.userData.constantScreenSize = constChk.checked;
      updateConstantScreenBubbles(camera);
    };
    constLabel.append(constChk, document.createTextNode('Constant Screen Size'));
    addRow('Billboard', constLabel);
  }

  // BrickColor & Material for Mesh Parts
  if (obj.isMesh && obj.userData?.shape !== 'TextBubble') {
    const matSel = document.createElement('select');
    matSel.className = 'prop-select';
    MATERIAL_TYPES.forEach((m) => {
      const opt = document.createElement('option');
      opt.value = m;
      opt.textContent = m;
      if (obj.userData.materialType === m) opt.selected = true;
      matSel.appendChild(opt);
    });
    matSel.onchange = () => {
      pushUndo();
      obj.userData.materialType = matSel.value;
      const md = MATERIAL_DEFAULTS[matSel.value] || { roughness: 0.55, metalness: 0 };
      obj.userData.roughness = md.roughness;
      obj.userData.metalness = md.metalness;
      applyMaterialUpdate(obj);
      renderProperties(obj);
    };
    addRow('Material', matSel);

    const md = MATERIAL_DEFAULTS[obj.userData.materialType || 'Plastic'] || { roughness: 0.55, metalness: 0 };
    const roughVal = obj.userData.roughness !== undefined ? obj.userData.roughness : md.roughness;
    const metalVal = obj.userData.metalness !== undefined ? obj.userData.metalness : md.metalness;

    const roughInp = document.createElement('input');
    roughInp.type = 'number';
    roughInp.id = 'prop-roughness-input';
    roughInp.className = 'prop-input';
    roughInp.min = '0'; roughInp.max = '1'; roughInp.step = '0.01';
    roughInp.value = String(roughVal);
    roughInp.oninput = () => {
      const v = Math.max(0, Math.min(1, parseFloat(roughInp.value) || 0));
      obj.userData.roughness = v;
      if (obj.material) obj.material.roughness = v;
    };
    roughInp.onchange = () => pushUndo();
    addRow('Roughness', roughInp);

    const metalInp = document.createElement('input');
    metalInp.type = 'number';
    metalInp.id = 'prop-metalness-input';
    metalInp.className = 'prop-input';
    metalInp.min = '0'; metalInp.max = '1'; metalInp.step = '0.01';
    metalInp.value = String(metalVal);
    metalInp.oninput = () => {
      const v = Math.max(0, Math.min(1, parseFloat(metalInp.value) || 0));
      obj.userData.metalness = v;
      if (obj.material) obj.material.metalness = v;
    };
    metalInp.onchange = () => pushUndo();
    addRow('Metalness', metalInp);

    const mkMapUpload = (label, key, onUploaded) => {
      const wrap = document.createElement('div');
      wrap.style.cssText = 'display:flex;flex-direction:column;gap:3px;width:100%;';
      const btns = document.createElement('div');
      btns.style.cssText = 'display:flex;gap:4px;align-items:center;';
      const upBtn = document.createElement('button');
      upBtn.type = 'button';
      upBtn.className = 'tl-btn mini';
      upBtn.id = `prop-${key}-upload-btn`;
      upBtn.textContent = obj.userData[key]?.dataUrl ? 'Replace' : 'Upload';
      const fileIn = document.createElement('input');
      fileIn.type = 'file';
      fileIn.accept = 'image/*';
      fileIn.id = `prop-${key}-file`;
      fileIn.style.display = 'none';
      fileIn.onchange = () => {
        const f = fileIn.files?.[0];
        if (!f) return;
        readCappedImageDataUrl(f, 1024, (dataUrl) => {
          pushUndo();
          onUploaded(dataUrl);
          applyPartMaps(obj);
          renderProperties(obj);
        });
      };
      upBtn.onclick = () => fileIn.click();
      const clrBtn = document.createElement('button');
      clrBtn.type = 'button';
      clrBtn.className = 'tl-btn mini';
      clrBtn.id = `prop-${key}-clear-btn`;
      clrBtn.textContent = 'Clear';
      clrBtn.disabled = !obj.userData[key]?.dataUrl;
      clrBtn.onclick = () => {
        pushUndo();
        if (obj.userData[key]) obj.userData[key].dataUrl = null;
        applyMaterialUpdate(obj);
        renderProperties(obj);
      };
      btns.append(upBtn, clrBtn, fileIn);
      wrap.appendChild(btns);
      return wrap;
    };

    const texWrap = mkMapUpload('Texture', 'texture', (dataUrl) => {
      const prev = obj.userData.texture || { fit: 'Stretch', repeatU: 1, repeatV: 1 };
      obj.userData.texture = { ...prev, dataUrl };
    });
    const tCfg = obj.userData.texture || { fit: 'Stretch', repeatU: 1, repeatV: 1 };
    const tOpts = document.createElement('div');
    tOpts.style.cssText = 'display:flex;gap:3px;align-items:center;font-size:10px;';
    const fitSel = document.createElement('select');
    fitSel.id = 'prop-texture-fit';
    fitSel.className = 'prop-select';
    fitSel.style.width = '68px';
    ['Stretch', 'Tile', 'Planar'].forEach((fm) => {
      const o = document.createElement('option');
      o.value = fm; o.textContent = fm;
      if (tCfg.fit === fm) o.selected = true;
      fitSel.appendChild(o);
    });
    fitSel.onchange = () => {
      pushUndo();
      obj.userData.texture = { ...(obj.userData.texture || { dataUrl: null, repeatU: 1, repeatV: 1 }), fit: fitSel.value };
      applyPartMaps(obj);
    };
    const mkRep = (lbl, id, prop) => {
      const lb = document.createElement('label');
      lb.style.cssText = 'display:inline-flex;align-items:center;gap:2px;';
      lb.textContent = lbl;
      const inp = document.createElement('input');
      inp.type = 'number'; inp.id = id;
      inp.min = '1'; inp.max = '16'; inp.step = '1';
      inp.value = String(tCfg[prop] ?? 1);
      inp.className = 'prop-input';
      inp.style.width = '38px';
      inp.onchange = () => {
        pushUndo();
        const v = Math.max(1, Math.min(16, Math.round(Number(inp.value) || 1)));
        obj.userData.texture = { ...(obj.userData.texture || { dataUrl: null, fit: 'Tile', repeatU: 1, repeatV: 1 }), [prop]: v };
        applyPartMaps(obj);
      };
      lb.appendChild(inp);
      return lb;
    };
    tOpts.append(fitSel, mkRep('U', 'prop-texture-u', 'repeatU'), mkRep('V', 'prop-texture-v', 'repeatV'));
    texWrap.appendChild(tOpts);
    addRow('Texture', texWrap);

    const nrmWrap = mkMapUpload('Normal Map', 'normalMap', (dataUrl) => {
      const prev = obj.userData.normalMap || { strength: 1 };
      obj.userData.normalMap = { ...prev, dataUrl };
    });
    const nCfg = obj.userData.normalMap || { strength: 1 };
    const nStrRow = document.createElement('label');
    nStrRow.style.cssText = 'display:inline-flex;align-items:center;gap:4px;font-size:10px;';
    nStrRow.textContent = 'Normal Strength';
    const nStr = document.createElement('input');
    nStr.type = 'number'; nStr.id = 'prop-normal-strength';
    nStr.min = '0'; nStr.max = '1'; nStr.step = '0.05';
    nStr.value = String(nCfg.strength ?? 1);
    nStr.className = 'prop-input';
    nStr.style.width = '48px';
    nStr.onchange = () => {
      pushUndo();
      const v = Math.max(0, Math.min(1, parseFloat(nStr.value) || 0));
      obj.userData.normalMap = { ...(obj.userData.normalMap || { dataUrl: null }), strength: v };
      applyPartMaps(obj);
    };
    nStrRow.appendChild(nStr);
    nrmWrap.appendChild(nStrRow);
    addRow('Normal Map', nrmWrap);

    const rghWrap = mkMapUpload('Roughness Map', 'roughnessMap', (dataUrl) => {
      obj.userData.roughnessMap = { dataUrl };
    });
    addRow('Roughness Map', rghWrap);

    const transInp = document.createElement('input');
    transInp.type = 'range';
    transInp.min = '0';
    transInp.max = '0.95';
    transInp.step = '0.05';
    transInp.value = obj.userData.transparency ?? 0;
    transInp.oninput = () => {
      obj.userData.transparency = parseFloat(transInp.value);
      applyMaterialUpdate(obj);
    };
    transInp.onchange = () => pushUndo();
    addRow('Transparency', transInp);

    const palette = document.createElement('div');
    palette.className = 'brick-palette';
    BRICK_COLORS.forEach((bc) => {
      const sw = document.createElement('div');
      sw.className = 'brick-swatch';
      sw.style.background = bc.hex;
      sw.title = bc.name;
      sw.onclick = () => {
        pushUndo();
        obj.userData.brickColor = bc.hex;
        applyMaterialUpdate(obj);
      };
      palette.appendChild(sw);
    });
    addRow('BrickColor', palette);
  }
}

const _partTexCache = new Map();
function _loadCachedTex(dataUrl, srgb = true) {
  const key = `${srgb ? 's' : 'l'}:${dataUrl}`;
  if (_partTexCache.has(key)) return _partTexCache.get(key);
  const tex = new THREE.TextureLoader().load(dataUrl);
  tex.colorSpace = srgb ? THREE.SRGBColorSpace : THREE.NoColorSpace;
  tex.anisotropy = 4;
  _partTexCache.set(key, tex);
  return tex;
}

function readCappedImageDataUrl(file, maxDim, cb) {
  const reader = new FileReader();
  reader.onload = () => {
    const img = new Image();
    img.onload = () => {
      const scale = Math.min(1, maxDim / Math.max(img.width, img.height));
      const c = document.createElement('canvas');
      c.width = Math.max(1, Math.round(img.width * scale));
      c.height = Math.max(1, Math.round(img.height * scale));
      c.getContext('2d').drawImage(img, 0, 0, c.width, c.height);
      cb(c.toDataURL('image/png'));
    };
    img.src = reader.result;
  };
  reader.readAsDataURL(file);
}

function _configureMapRepeat(tex, cfg, obj) {
  const fit = cfg?.fit || 'Stretch';
  const ru = Math.max(1, Math.min(16, Math.round(Number(cfg?.repeatU ?? 1))));
  const rv = Math.max(1, Math.min(16, Math.round(Number(cfg?.repeatV ?? 1))));
  if (fit === 'Tile') {
    tex.wrapS = THREE.RepeatWrapping;
    tex.wrapT = THREE.RepeatWrapping;
    tex.repeat.set(ru, rv);
  } else if (fit === 'Planar') {
    tex.wrapS = THREE.RepeatWrapping;
    tex.wrapT = THREE.RepeatWrapping;
    tex.repeat.set(Math.max(0.25, (obj.scale.x || 1) / 4) * ru, Math.max(0.25, (obj.scale.y || 1) / 4) * rv);
  } else {
    tex.wrapS = THREE.ClampToEdgeWrapping;
    tex.wrapT = THREE.ClampToEdgeWrapping;
    tex.repeat.set(1, 1);
  }
  tex.needsUpdate = true;
}

function applyPartMaps(obj) {
  const mat = obj?.material;
  if (!mat) return;
  const tCfg = obj.userData?.texture;
  const nCfg = obj.userData?.normalMap;
  const rCfg = obj.userData?.roughnessMap;
  if (tCfg?.dataUrl) {
    const tex = _loadCachedTex(tCfg.dataUrl, true).clone();
    tex.needsUpdate = true;
    _configureMapRepeat(tex, tCfg, obj);
    mat.map = tex;
  }
  if (nCfg?.dataUrl) {
    const ntex = _loadCachedTex(nCfg.dataUrl, false).clone();
    ntex.needsUpdate = true;
    _configureMapRepeat(ntex, tCfg, obj);
    mat.normalMap = ntex;
    const ns = Math.max(0, Math.min(1, Number(nCfg.strength ?? 1)));
    mat.normalScale = new THREE.Vector2(ns, ns);
  } else {
    mat.normalMap = null;
  }
  if (rCfg?.dataUrl) {
    const rtex = _loadCachedTex(rCfg.dataUrl, false).clone();
    rtex.needsUpdate = true;
    _configureMapRepeat(rtex, tCfg, obj);
    mat.roughnessMap = rtex;
  } else {
    mat.roughnessMap = null;
  }
  mat.needsUpdate = true;
}

function syncMirrorReflector(obj) {
  if (!obj || !obj.isMesh) return;
  const existing = obj.children.find((c) => c.userData?.isMirrorReflector);
  if (obj.userData?.materialType !== 'Mirror') {
    if (existing) {
      if (existing.dispose) existing.dispose();
      obj.remove(existing);
    }
    return;
  }
  if (!existing) {
    const rw = Math.min(1024, Math.max(256, Math.round((renderer.domElement.width || 1080) * 0.5)));
    const rh = Math.min(1024, Math.max(256, Math.round((renderer.domElement.height || 1920) * 0.5)));
    const refl = new Reflector(new THREE.PlaneGeometry(1, 1), {
      clipBias: 0.003,
      textureWidth: rw,
      textureHeight: rh,
      color: 0xffffff
    });
    refl.position.set(0, 0, 0.506);
    refl.userData = { isMirrorReflector: true };
    obj.add(refl);
  }
}

function applyMaterialUpdate(obj) {
  const color = obj.userData.brickColor || '#A3A2A5';
  const matType = obj.userData.materialType || 'Plastic';
  const trans = obj.userData.transparency ?? 0;
  const mat = createRobloxMaterial(color, matType, trans, [Math.max(1, obj.scale.x), Math.max(1, obj.scale.z)]);
  if (obj.userData.roughness !== undefined && mat.roughness !== undefined) mat.roughness = obj.userData.roughness;
  if (obj.userData.metalness !== undefined && mat.metalness !== undefined) mat.metalness = obj.userData.metalness;
  obj.material = mat;
  if (obj.geometry && !obj.userData.texture?.dataUrl) {
    applyWorldScaleUVs(
      obj.geometry,
      obj.userData.shape || 'Block',
      [Math.max(0.01, obj.scale.x), Math.max(0.01, obj.scale.y), Math.max(0.01, obj.scale.z)],
      matType
    );
  }
  if (obj.userData.texture?.dataUrl || obj.userData.normalMap?.dataUrl || obj.userData.roughnessMap?.dataUrl) {
    applyPartMaps(obj);
  }
  syncMirrorReflector(obj);
}

// --- Spawn & Edit Helpers ---
function addToWorkspace(obj) {
  pushUndo();
  ensurePlaceId(obj);
  workspace.add(obj);
  lightingCtrl.scanPracticals();
  lightingCtrl.applyPracticalStates(playTime);
  renderLightsPanel();
  updateDockBadges();
  selectObject(obj);
}

function deleteObject(obj) {
  if (!obj) return;
  pushUndo();
  animator.removeObject(obj);
  if (obj.userData?.isR6Rig && obj.userData.limbs) {
    Object.values(obj.userData.limbs).forEach((limb) => animator.removeObject(limb));
  }
  if (obj === selectedObject) selectObject(null);
  obj.parent?.remove(obj);
  lightingCtrl.scanPracticals();
  lightingCtrl.applyPracticalStates(playTime);
  renderExplorer();
  renderTimelineBar();
  renderLightsPanel();
  updateDockBadges();
}

function reassignPlaceIdsRecursive(node) {
  node.placeId = `obj_${stableIdCounter++}`;
  if (Array.isArray(node.children)) {
    node.children.forEach((c) => reassignPlaceIdsRecursive(c));
  }
  if (Array.isArray(node.attachedProps)) {
    node.attachedProps.forEach((ap) => {
      if (ap.node) reassignPlaceIdsRecursive(ap.node);
    });
  }
}

function copyKeyframesRecursive(srcObj, dstObj, isRoot = false) {
  if (!srcObj || !dstObj) return;
  const offset = isRoot ? new THREE.Vector3(2, 0, 0) : null;
  animator.copyTrack(srcObj, dstObj, offset);

  if (srcObj.userData?.isR6Rig && dstObj.userData?.limbs) {
    Object.entries(srcObj.userData.limbs).forEach(([limbName, srcLimb]) => {
      const dstLimb = dstObj.userData.limbs[limbName];
      if (dstLimb) {
        copyKeyframesRecursive(srcLimb, dstLimb, false);
      }
    });
  } else {
    srcObj.children.forEach((srcChild) => {
      if (!srcChild.userData?.isRobloxObject) return;
      const dstChild = dstObj.children.find((c) => c.name === srcChild.name);
      if (dstChild) {
        copyKeyframesRecursive(srcChild, dstChild, false);
      }
    });
  }
}

function duplicateSelected() {
  if (!selectedObject || selectedObject.parent !== workspace) return;
  pushUndo();
  const data = serializeObjectNode(selectedObject);
  reassignPlaceIdsRecursive(data);
  data.name = `${selectedObject.name}_Copy`;
  data.position[0] += 2;
  const clone = deserializeObjectNode(data);
  copyKeyframesRecursive(selectedObject, clone, true);
  workspace.add(clone);
  lightingCtrl.scanPracticals();
  lightingCtrl.applyPracticalStates(playTime);
  renderLightsPanel();
  updateDockBadges();
  selectObject(clone);
}

// --- Helper: skip R6 preset animation on limbs that have manual keyframes ---
function getSkipLimbsForRig(rig) {
  if (!rig?.userData?.limbs) return null;
  let skip = null;
  for (const limb of Object.values(rig.userData.limbs)) {
    if (animator.hasTrack(limb)) {
      if (!skip) skip = new Set();
      skip.add(limb.uuid);
    }
  }
  return skip;
}

// --- Dock Tabs ---
document.querySelectorAll('.dock-tab').forEach((tab) => {
  tab.onclick = () => {
    document.querySelectorAll('.dock-tab').forEach((t) => t.classList.remove('active'));
    tab.classList.add('active');
    document.querySelectorAll('.dock-pane').forEach((p) => p.classList.remove('active'));
    document.getElementById(`dock-${tab.dataset.dock}`).classList.add('active');
    lastFocusArea = 'timeline';
  };
});

document.getElementById('studio-dock').addEventListener('pointerdown', () => {
  lastFocusArea = 'timeline';
});

function updateDockBadges() {
  document.getElementById('badge-shots').textContent = String(shotMgr.getAll().length);
  const lightsBadge = document.getElementById('badge-lights');
  if (lightsBadge) lightsBadge.textContent = String(lightingCtrl.practicals.length);
  document.getElementById('badge-audio').textContent = String(audioMgr.clips.length);
  document.getElementById('badge-captions').textContent = String(captionMgr.getAll().length);
}

// --- Timeline UI, Duration, Ruler, Easing, Keyframe Inspector ---
const scrubber = document.getElementById('tl-scrubber');
const timeReadout = document.getElementById('tl-time-readout');
const durationInput = document.getElementById('tl-duration-input');
const rulerEl = document.getElementById('tl-ruler');
const kfBar = document.getElementById('tl-keyframes-bar');
const shotsStrip = document.getElementById('tl-shots-strip');
const tlInfo = document.getElementById('tl-selected-info');
const tlEasingSelect = document.getElementById('tl-easing-select');
const ribbonEasingSelect = document.getElementById('ribbon-easing-select');
const kfInspector = document.getElementById('kf-inspector');
const kfInspLabel = document.getElementById('kf-insp-label');
const kfInspTime = document.getElementById('kf-insp-time');
const kfInspEasing = document.getElementById('kf-insp-easing');
const kfInspVisible = document.getElementById('kf-insp-visible');
const kfInspAnimWrap = document.getElementById('kf-insp-anim-wrap');
const kfInspAnim = document.getElementById('kf-insp-anim');
const tlDelKeyBtn = document.getElementById('tl-del-key');

function syncEasingSelects(val) {
  tlEasingSelect.value = val;
  ribbonEasingSelect.value = val;
}
tlEasingSelect.onchange = () => {
  syncEasingSelects(tlEasingSelect.value);
  const owner = selectedKeyOwner || selectedObject;
  if (owner && selectedKeyIndex >= 0) {
    pushUndo();
    animator.updateKeyframe(owner, selectedKeyIndex, { easing: tlEasingSelect.value });
    renderTimelineBar();
    updatePlaybackFrame();
  }
};
ribbonEasingSelect.onchange = () => {
  syncEasingSelects(ribbonEasingSelect.value);
  const owner = selectedKeyOwner || selectedObject;
  if (owner && selectedKeyIndex >= 0) {
    pushUndo();
    animator.updateKeyframe(owner, selectedKeyIndex, { easing: ribbonEasingSelect.value });
    renderTimelineBar();
    updatePlaybackFrame();
  }
};

function renderRuler() {
  rulerEl.innerHTML = '';
  const dur = animator.duration;
  let step = 5;
  if (dur <= 10) step = 1;
  else if (dur <= 20) step = 2;
  else if (dur <= 45) step = 5;
  else if (dur <= 90) step = 10;
  else if (dur <= 180) step = 20;
  else step = 30;

  for (let t = 0; t <= dur + 0.001; t += step) {
    const clamped = Math.min(dur, t);
    const tick = document.createElement('span');
    tick.className = 'tl-ruler-tick';
    tick.style.left = `${(clamped / dur) * 100}%`;
    tick.textContent = `${Math.round(clamped)}s`;
    rulerEl.appendChild(tick);
  }
  if (Math.floor(dur) % step !== 0) {
    const endTick = document.createElement('span');
    endTick.className = 'tl-ruler-tick';
    endTick.style.left = '100%';
    endTick.textContent = `${Math.round(dur)}s`;
    rulerEl.appendChild(endTick);
  }
}

function syncDurationUI() {
  scrubber.max = String(animator.duration);
  durationInput.value = String(animator.duration);
  kfInspTime.max = String(animator.duration);
  timeReadout.textContent = `${playTime.toFixed(2)}s / ${animator.duration.toFixed(2)}s`;
  renderRuler();
  renderTimelineBar();
  renderShotsStrip();
}

function getLastTimelineEventTime() {
  let maxT = 0;
  for (const list of animator.tracks.values()) {
    for (const k of list) if (k.time > maxT) maxT = k.time;
  }
  for (const lk of lightingCtrl.lightingTrack || []) {
    if (lk.time > maxT) maxT = lk.time;
  }
  for (const ev of lightingCtrl.events || []) {
    if (ev.time > maxT) maxT = ev.time;
  }
  for (const s of shotMgr.getAll() || []) {
    if (s.inTime > maxT) maxT = s.inTime;
    if (s.outTime > maxT) maxT = s.outTime;
    for (const ck of s.cameraTrack || []) if (ck.time > maxT) maxT = ck.time;
  }
  for (const c of captionMgr.getAll() || []) {
    if (c.inTime > maxT) maxT = c.inTime;
    if (c.outTime > maxT) maxT = c.outTime;
  }
  for (const a of audioMgr.clips || []) {
    if (a.startTime > maxT) maxT = a.startTime;
  }
  return maxT;
}

function scaleAllTimelineItems(oldDur, newDur) {
  if (oldDur <= 0) return;
  const factor = newDur / oldDur;
  const r02 = (t) => Number((Math.round(Math.max(0, t * factor) / 0.02) * 0.02).toFixed(2));
  for (const list of animator.tracks.values()) {
    list.forEach((k) => { k.time = Math.min(newDur, r02(k.time)); });
    list.sort((a, b) => a.time - b.time);
  }
  (lightingCtrl.lightingTrack || []).forEach((lk) => { lk.time = Math.min(newDur, r02(lk.time)); });
  (lightingCtrl.lightingTrack || []).sort((a, b) => a.time - b.time);
  (lightingCtrl.events || []).forEach((ev) => { ev.time = Math.min(newDur, r02(ev.time)); });
  (lightingCtrl.events || []).sort((a, b) => a.time - b.time);
  (shotMgr.getAll() || []).forEach((s) => {
    s.inTime = Math.min(newDur, r02(s.inTime));
    s.outTime = Math.min(newDur, Math.max(s.inTime + 0.02, r02(s.outTime)));
    (s.cameraTrack || []).forEach((ck) => { ck.time = Math.min(newDur, r02(ck.time)); });
    (s.cameraTrack || []).sort((a, b) => a.time - b.time);
  });
  (captionMgr.getAll() || []).forEach((c) => {
    c.inTime = Math.min(newDur, r02(c.inTime));
    c.outTime = Math.min(newDur, Math.max(c.inTime + 0.02, r02(c.outTime)));
  });
  (audioMgr.clips || []).forEach((a) => {
    a.startTime = Math.min(newDur, r02(a.startTime));
  });
}

let _pendingDurationChange = null;
let _overrideExportDuration = null;
const scaleModal = document.getElementById('scale-keys-modal');
const scaleMsg = document.getElementById('scale-keys-msg');
const scalePreview = document.getElementById('scale-keys-preview');
const btnScaleConfirm = document.getElementById('btn-scale-keys-confirm');
const btnScaleCancel = document.getElementById('btn-scale-keys-cancel');
const btnScaleRangeExport = document.getElementById('btn-scale-range-export');

function countTimelineItemsPast(cutoff) {
  let objKeys = 0;
  for (const list of animator.tracks.values()) {
    for (const k of list) if (k.time > cutoff + 0.001) objKeys++;
  }
  let lightKeys = 0;
  for (const lk of lightingCtrl.lightingTrack || []) if (lk.time > cutoff + 0.001) lightKeys++;
  let lightEvents = 0;
  for (const ev of lightingCtrl.events || []) if (ev.time > cutoff + 0.001) lightEvents++;
  let shotsPast = 0;
  let camKeysPast = 0;
  for (const s of shotMgr.getAll() || []) {
    if (s.inTime > cutoff + 0.001 || s.outTime > cutoff + 0.001) shotsPast++;
    for (const ck of s.cameraTrack || []) if (ck.time > cutoff + 0.001) camKeysPast++;
  }
  let captionsPast = 0;
  for (const c of captionMgr.getAll() || []) {
    if (c.inTime > cutoff + 0.001 || c.outTime > cutoff + 0.001) captionsPast++;
  }
  let audioPast = 0;
  for (const a of audioMgr.clips || []) {
    if (a.startTime > cutoff + 0.001) audioPast++;
  }
  return { objKeys, lightKeys, lightEvents, shotsPast, camKeysPast, captionsPast, audioPast };
}

if (btnScaleCancel) {
  btnScaleCancel.onclick = () => {
    scaleModal?.classList.add('hidden');
    _pendingDurationChange = null;
    syncDurationUI();
  };
}
if (btnScaleRangeExport) {
  btnScaleRangeExport.onclick = () => {
    const p = _pendingDurationChange;
    scaleModal?.classList.add('hidden');
    _pendingDurationChange = null;
    syncDurationUI();
    if (!p) return;
    _overrideExportDuration = p.newDur;
    btnRecord?.click();
  };
}
if (btnScaleConfirm) {
  btnScaleConfirm.onclick = () => {
    const p = _pendingDurationChange;
    scaleModal?.classList.add('hidden');
    _pendingDurationChange = null;
    if (!p) return;
    pushUndo();
    scaleAllTimelineItems(p.oldDur, p.newDur);
    const next = animator.setDuration(p.newDur);
    if (playTime > next) {
      playTime = next;
      scrubber.value = String(playTime);
    }
    syncDurationUI();
    renderShotsList();
    renderLightsPanel();
    renderAudioPanel();
    renderCaptionsList();
    updatePlaybackFrame();
  };
}

function setTimelineDuration(seconds) {
  const oldDur = animator.duration;
  const clamped = Number(Math.max(1, Math.min(600, Number(seconds) || 60)).toFixed(2));
  const lastT = getLastTimelineEventTime();
  if (clamped < lastT - 0.001 && scaleModal) {
    _pendingDurationChange = { oldDur, newDur: clamped };
    const factor = clamped / oldDur;
    const counts = countTimelineItemsPast(clamped);
    if (scaleMsg) {
      scaleMsg.textContent = `The last key or event is at ${lastT.toFixed(2)}s, beyond ${clamped.toFixed(2)}s. Scaling moves ALL timing by ${factor.toFixed(3)}× (${oldDur.toFixed(1)}s → ${clamped.toFixed(1)}s). To test without touching your scene, choose Export Range Only.`;
    }
    if (scalePreview) {
      const lines = [];
      if (counts.objKeys) lines.push(`• ${counts.objKeys} object keyframe(s) past ${clamped}s`);
      if (counts.shotsPast) lines.push(`• ${counts.shotsPast} shot(s) extending past ${clamped}s`);
      if (counts.camKeysPast) lines.push(`• ${counts.camKeysPast} camera key(s) past ${clamped}s`);
      if (counts.lightKeys) lines.push(`• ${counts.lightKeys} lighting key(s) past ${clamped}s`);
      if (counts.lightEvents) lines.push(`• ${counts.lightEvents} light event(s) past ${clamped}s`);
      if (counts.captionsPast) lines.push(`• ${counts.captionsPast} caption(s) past ${clamped}s`);
      if (counts.audioPast) lines.push(`• ${counts.audioPast} audio clip(s) starting past ${clamped}s`);
      scalePreview.textContent = lines.length > 0
        ? `Affected timing (would be compressed to ${factor.toFixed(3)}×):\n${lines.join('\n')}`
        : `All keys will be compressed to ${factor.toFixed(3)}×.`;
    }
    if (btnScaleRangeExport) {
      btnScaleRangeExport.textContent = `Export 0–${clamped}s Range Only`;
    }
    scaleModal.classList.remove('hidden');
    return;
  }
  pushUndo();
  const next = animator.setDuration(clamped);
  if (playTime > next) {
    playTime = next;
    scrubber.value = String(playTime);
  }
  syncDurationUI();
  updatePlaybackFrame();
}

durationInput.onchange = () => setTimelineDuration(durationInput.value);
document.querySelectorAll('.dur-chip').forEach((chip) => {
  chip.onclick = () => setTimelineDuration(Number(chip.dataset.dur));
});

function renderShotsStrip() {
  shotsStrip.innerHTML = '';
  const dur = animator.duration;
  shotMgr.getSorted().forEach((shot) => {
    const leftPct = Math.max(0, Math.min(100, (shot.inTime / dur) * 100));
    const widthPct = Math.max(1, Math.min(100 - leftPct, ((shot.outTime - shot.inTime) / dur) * 100));
    const blk = document.createElement('div');
    blk.className = `shot-strip-block${shot.type === 'attached' ? ' attached' : ''}`;
    blk.style.left = `${leftPct}%`;
    blk.style.width = `${widthPct}%`;
    blk.textContent = shot.name;
    blk.title = `${shot.name} (${shot.inTime}s – ${shot.outTime}s) · ${shot.type === 'attached' ? 'Head-Cam' : 'Free Cam'}`;
    blk.onclick = () => {
      playTime = shot.inTime;
      scrubber.value = String(playTime);
      updatePlaybackFrame();
    };
    shotsStrip.appendChild(blk);
  });
}

function renderTimelineBar() {
  kfBar.innerHTML = '';
  const dur = animator.duration;

  if (!selectedObject) {
    kfBar.classList.remove('limb-lane');
    tlInfo.textContent = 'Select a Part or R6 Rig limb to keyframe';
    selectedKeyIndex = -1;
    selectedKeyOwner = null;
    kfInspector.classList.add('hidden');
    tlDelKeyBtn.disabled = true;
    return;
  }

  const isLimb = Boolean(selectedObject.userData?.isRobloxLimb && selectedObject.userData?.parentRig);
  kfBar.classList.toggle('limb-lane', isLimb);

  const entries = animator.getResolvedKeyframeEntries(selectedObject);
  tlInfo.textContent = `Keyframing: ${selectedObject.name} (${entries.length} key${entries.length === 1 ? '' : 's'})`;

  const selectedEntry = entries.find(
    (e) => e.index === selectedKeyIndex && (selectedKeyOwner ? e.ownerObj === selectedKeyOwner : e.ownerObj === selectedObject)
  ) || null;
  if (!selectedEntry) {
    selectedKeyIndex = -1;
    selectedKeyOwner = null;
  }

  entries.forEach((entry) => {
    const k = entry.key;
    const dot = document.createElement('div');
    const easing = k.easing || 'linear';
    const isSel = selectedEntry === entry;
    dot.className = `kf-diamond easing-${easing}${isSel ? ' selected' : ''}`;
    dot.style.left = `${Math.max(0, Math.min(100, (k.time / dur) * 100))}%`;
    const animInfo = k.animState ? ` · ${k.animState}` : '';
    const visInfo = k.visible === false ? ' · HIDDEN' : '';
    const srcInfo = entry.source === 'rig' ? ` · rig:${entry.ownerObj.name}` : '';
    dot.title = `Key @ ${k.time.toFixed(2)}s · ${easing}${animInfo}${visInfo}${srcInfo}`;
    dot.onclick = (e) => {
      e.stopPropagation();
      lastFocusArea = 'timeline';
      selectedKeyIndex = entry.index;
      selectedKeyOwner = entry.ownerObj;
      playTime = k.time;
      scrubber.value = String(playTime);
      syncEasingSelects(easing);
      renderTimelineBar();
      updatePlaybackFrame();
    };
    kfBar.appendChild(dot);
  });

  // Update Keyframe Inspector
  if (selectedEntry) {
    const k = selectedEntry.key;
    kfInspector.classList.remove('hidden');
    tlDelKeyBtn.disabled = false;
    kfInspLabel.textContent = `${selectedObject.name} Key @ ${k.time.toFixed(2)}s`;
    kfInspTime.value = String(k.time);
    kfInspEasing.value = k.easing || 'linear';
    kfInspVisible.checked = k.visible !== undefined ? k.visible : true;
    if (selectedEntry.ownerObj.userData?.isR6Rig) {
      kfInspAnimWrap.classList.remove('hidden');
      kfInspAnim.value = k.animState || selectedEntry.ownerObj.userData.activeAnim || 'idle';
    } else {
      kfInspAnimWrap.classList.add('hidden');
    }
  } else {
    kfInspector.classList.add('hidden');
    tlDelKeyBtn.disabled = true;
  }
}

kfInspTime.onchange = () => {
  const owner = selectedKeyOwner || selectedObject;
  if (!owner || selectedKeyIndex < 0) return;
  pushUndo();
  const nextIdx = animator.updateKeyframe(owner, selectedKeyIndex, { time: parseFloat(kfInspTime.value) || 0 });
  if (nextIdx !== null) selectedKeyIndex = nextIdx;
  renderTimelineBar();
  updatePlaybackFrame();
};
kfInspEasing.onchange = () => {
  const owner = selectedKeyOwner || selectedObject;
  if (!owner || selectedKeyIndex < 0) return;
  pushUndo();
  animator.updateKeyframe(owner, selectedKeyIndex, { easing: kfInspEasing.value });
  syncEasingSelects(kfInspEasing.value);
  renderTimelineBar();
  updatePlaybackFrame();
};
kfInspVisible.onchange = () => {
  const owner = selectedKeyOwner || selectedObject;
  if (!owner || selectedKeyIndex < 0) return;
  pushUndo();
  animator.updateKeyframe(owner, selectedKeyIndex, { visible: kfInspVisible.checked });
  renderTimelineBar();
  updatePlaybackFrame();
};
kfInspAnim.onchange = () => {
  const owner = selectedKeyOwner || selectedObject;
  if (!owner || selectedKeyIndex < 0) return;
  pushUndo();
  animator.updateKeyframe(owner, selectedKeyIndex, { animState: kfInspAnim.value });
  renderTimelineBar();
  updatePlaybackFrame();
};

const deleteSelectedKeyAction = () => {
  const owner = selectedKeyOwner || selectedObject;
  if (!owner || selectedKeyIndex < 0) return;
  pushUndo();
  animator.deleteKeyframe(owner, selectedKeyIndex);
  selectedKeyIndex = -1;
  selectedKeyOwner = null;
  renderTimelineBar();
  renderExplorer();
  updatePlaybackFrame();
};
tlDelKeyBtn.onclick = deleteSelectedKeyAction;
document.getElementById('kf-insp-delete').onclick = deleteSelectedKeyAction;
document.getElementById('btn-delete-keyframe').onclick = deleteSelectedKeyAction;

const addKeyAction = () => {
  if (!selectedObject) return;
  pushUndo();
  const rigForPose = selectedObject.userData?.isR6Rig
    ? selectedObject
    : (selectedObject.userData?.isRobloxLimb && selectedObject.userData.parentRig ? selectedObject.userData.parentRig : null);
  if (rigForPose) {
    rigForPose.userData.activeAnim = 'custom';
  }
  const res = animator.addKeyframe(selectedObject, playTime, {
    easing: tlEasingSelect.value,
    visible: selectedObject.visible,
    animState: selectedObject.userData?.isR6Rig ? 'custom' : null
  });
  if (res) {
    selectedKeyIndex = res.index;
    selectedKeyOwner = selectedObject;
  }
  renderTimelineBar();
  renderExplorer();
  renderProperties();
};
document.getElementById('tl-add-key').onclick = addKeyAction;
document.getElementById('btn-add-keyframe').onclick = addKeyAction;
document.getElementById('btn-clear-keyframes').onclick = () => {
  if (!selectedObject) return;
  pushUndo();
  animator.clearFor(selectedObject);
  selectedKeyIndex = -1;
  selectedKeyOwner = null;
  renderTimelineBar();
  renderExplorer();
};

// --- Caption Live Preview ---
const captionPreviewBox = document.getElementById('caption-preview-box');
const captionPreviewWord = document.getElementById('caption-preview-word');

function updateCaptionPreview(time) {
  const word = captionMgr.getActiveWord(time);
  captionPreviewWord.textContent = word ? word.toUpperCase() : '';
  captionPreviewBox.classList.toggle('shorts-bounded', shortsMode);
  document.getElementById('caption-preview-layer').classList.toggle('shorts-active', shortsMode);
}

const _ikHipWorld = new THREE.Vector3();
const _ikTargetWorld = new THREE.Vector3();
const _ikDown = new THREE.Vector3(0, -1, 0);
const _ikLocalDir = new THREE.Vector3();
const _ikParentQuat = new THREE.Quaternion();
const _ikDelta = new THREE.Quaternion();

function applyFootIKForRig(rig, footIK) {
  if (!rig?.userData?.limbs || !footIK) return;
  const pairs = [
    ['LeftFoot', 'LeftLeg'],
    ['RightFoot', 'RightLeg']
  ];
  rig.updateMatrixWorld(true);
  for (const [footName, legName] of pairs) {
    const info = footIK[footName];
    if (!info || !info.pinned || !Array.isArray(info.pos)) continue;
    const leg = rig.userData.limbs[legName];
    if (!leg || !leg.parent) continue;
    leg.getWorldPosition(_ikHipWorld);
    _ikTargetWorld.fromArray(info.pos);
    leg.parent.getWorldQuaternion(_ikParentQuat);
    _ikLocalDir.subVectors(_ikTargetWorld, _ikHipWorld).normalize();
    _ikLocalDir.applyQuaternion(_ikParentQuat.invert());
    _ikDelta.setFromUnitVectors(_ikDown, _ikLocalDir);
    leg.quaternion.copy(_ikDelta);
  }
}

function applyHandIKForRig(rig, handIK) {
  if (!rig?.userData?.limbs || !handIK) return;
  rig.updateMatrixWorld(true);
  for (const armName of ['LeftArm', 'RightArm']) {
    const info = handIK[armName];
    if (!info || !Array.isArray(info.target)) continue;
    const arm = rig.userData.limbs[armName];
    if (!arm || !arm.parent) continue;
    arm.getWorldPosition(_ikHipWorld);
    _ikTargetWorld.fromArray(info.target);
    arm.parent.getWorldQuaternion(_ikParentQuat);
    _ikLocalDir.subVectors(_ikTargetWorld, _ikHipWorld).normalize();
    _ikLocalDir.applyQuaternion(_ikParentQuat.invert());
    _ikDelta.setFromUnitVectors(_ikDown, _ikLocalDir);
    arm.quaternion.copy(_ikDelta);
  }
}

const _rigBlendState = new Map();
const _blendTmpQ = new THREE.Quaternion();
function _blendRigClipIfSwitching(rig, evalTime) {
  if (!rig?.userData?.limbs) return;
  const curAnim = rig.userData.activeAnim || 'idle';
  const blendSec = Math.max(0, Math.min(2, Number(rig.userData.blendTime ?? 0.25)));
  const st = _rigBlendState.get(rig.uuid);
  if (!st) {
    const snap = {};
    Object.entries(rig.userData.limbs).forEach(([k, l]) => { snap[k] = l.quaternion.clone(); });
    _rigBlendState.set(rig.uuid, { anim: curAnim, lastPose: snap, switchTime: -99, fromPose: null });
    return;
  }
  if (st.anim !== curAnim) {
    st.anim = curAnim;
    st.switchTime = evalTime;
    st.fromPose = Object.fromEntries(Object.entries(st.lastPose).map(([k, q]) => [k, q.clone()]));
  }
  const dt = evalTime - st.switchTime;
  if (st.fromPose && blendSec > 0.001 && dt >= 0 && dt < blendSec) {
    const alpha = Math.max(0, Math.min(1, dt / blendSec));
    const smooth = alpha * alpha * (3 - 2 * alpha);
    Object.entries(rig.userData.limbs).forEach(([k, l]) => {
      if (st.fromPose[k]) {
        _blendTmpQ.copy(l.quaternion);
        l.quaternion.slerpQuaternions(st.fromPose[k], _blendTmpQ, smooth);
      }
    });
  }
  Object.entries(rig.userData.limbs).forEach(([k, l]) => {
    st.lastPose[k] = l.quaternion.clone();
  });
}

const _laHeadPos = new THREE.Vector3();
const _laTargetPos = new THREE.Vector3();
const _laLocal = new THREE.Vector3();
const _laParentQ = new THREE.Quaternion();
function applyLookAtForRig(rig, cfg, activeCam) {
  if (!rig?.userData?.limbs || !cfg?.targetRef) return;
  const w = Math.max(0, Math.min(1, Number(cfg.weight ?? 1)));
  if (w <= 0.001) return;
  const head = rig.userData.limbs.Head;
  if (!head || !head.parent) return;
  let targetObj = null;
  if (cfg.targetRef === 'Camera') targetObj = activeCam || camera;
  else targetObj = workspace.children.find((c) => c.userData?.placeId === cfg.targetRef || c.name === cfg.targetRef);
  if (!targetObj) return;
  rig.updateMatrixWorld(true);
  head.getWorldPosition(_laHeadPos);
  targetObj.getWorldPosition(_laTargetPos);
  head.parent.getWorldQuaternion(_laParentQ);
  _laLocal.subVectors(_laTargetPos, _laHeadPos).applyQuaternion(_laParentQ.invert());
  const rawYawDeg = THREE.MathUtils.radToDeg(Math.atan2(_laLocal.x, Math.max(0.001, Math.abs(_laLocal.z))));
  const horiz = Math.hypot(_laLocal.x, _laLocal.z);
  const rawPitchDeg = THREE.MathUtils.radToDeg(-Math.atan2(_laLocal.y, Math.max(0.001, horiz)));
  const clampedYaw = THREE.MathUtils.clamp(rawYawDeg, -60, 60) * w;
  const clampedPitch = THREE.MathUtils.clamp(rawPitchDeg, -25, 25) * w;
  const neckYaw = THREE.MathUtils.clamp(clampedYaw * 0.5, -30, 30);
  const eyeYaw = THREE.MathUtils.clamp(rawYawDeg - clampedYaw, -20, 20) * w;
  cfg.yaw = Number(clampedYaw.toFixed(1));
  cfg.pitch = Number(clampedPitch.toFixed(1));
  head.rotation.y = THREE.MathUtils.degToRad(clampedYaw * 0.5 + neckYaw);
  head.rotation.x = THREE.MathUtils.degToRad(clampedPitch);
  if (rig.userData.faceDecalMesh) {
    rig.userData.faceDecalMesh.position.x = (eyeYaw / 20) * 0.08;
  }
}

function getTopTwoFaces(fw) {
  if (!fw || typeof fw !== 'object') return [];
  return Object.entries(fw)
    .map(([k, v]) => [k, Math.max(0, Math.min(1, Number(v) || 0))])
    .filter(([, v]) => v > 0.001)
    .sort((a, b) => b[1] - a[1])
    .slice(0, 2);
}

function applyFaceWeightsToRig(rig, fw) {
  if (!rig?.userData?.faceDecalMesh || !fw || rig.userData.customFaceDataUrl) return;
  const top2 = getTopTwoFaces(fw);
  if (top2.length === 0) return;
  const sig = top2.map(([n, w]) => `${n}:${w.toFixed(2)}`).join('|');
  if (rig.userData._lastFaceBlendSig === sig) return;
  rig.userData._lastFaceBlendSig = sig;
  const c = document.createElement('canvas');
  c.width = 256; c.height = 256;
  const ctx = c.getContext('2d');
  ctx.clearRect(0, 0, 256, 256);
  const sum = Math.max(0.001, top2.reduce((acc, [, w]) => acc + w, 0));
  for (const [name, w] of top2) {
    ctx.save();
    ctx.globalAlpha = Math.max(0, Math.min(1, top2.length === 1 ? 1 : w / sum));
    drawFaceOnCanvas(ctx, name, 256);
    ctx.restore();
  }
  const tex = new THREE.CanvasTexture(c);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.anisotropy = 4;
  rig.userData.faceDecalMesh.material.map = tex;
  rig.userData.faceDecalMesh.material.needsUpdate = true;
}

// --- Frame Evaluation (Timeline + Rigs + Time-of-Day + Practical Events) ---
function evaluateSceneAt(time) {
  const evalTime = stepped15Fps ? Math.floor(time * 15) / 15 : time;

  // 1. Evaluate all independent object/limb keyframe tracks (full rig poses interpolate & hold cleanly!)
  animator.evaluate(evalTime);

  // 2. Apply R6 procedural clips ONLY when the rig has NO authored track (the track itself is the guard!)
  workspace.children.forEach((child) => {
    if (child.userData?.isR6Rig && !animator.hasAnyTrackForRig(child)) {
      applyR6PresetAnimation(child, evalTime, getSkipLimbsForRig(child));
      _blendRigClipIfSwitching(child, evalTime);
    }
    if (child.userData?.isR6Rig) {
      const extras = animator.getActiveRigExtras(child, evalTime);
      if (extras.footIK) applyFootIKForRig(child, extras.footIK);
      if (extras.handIK) applyHandIKForRig(child, extras.handIK);
      const activeLook = extras.lookAt || child.userData.lookAt;
      if (activeLook) applyLookAtForRig(child, activeLook, camera);
      const activeFw = extras.faceWeights || child.userData.faceWeights;
      if (activeFw) applyFaceWeightsToRig(child, activeFw);
    }
  });

  // 3. Evaluate animated time-of-day lighting track (if keys exist), then single practical ON/OFF switch events
  if (lightingCtrl.evaluateLightingTrack(evalTime)) {
    syncHourReadoutOnly();
  }
  lightingCtrl.applyPracticalStates(evalTime);
}

function updatePlaybackFrame({ forceFollowShots = false } = {}) {
  timeReadout.textContent = `${playTime.toFixed(2)}s / ${animator.duration.toFixed(2)}s`;
  evaluateSceneAt(playTime);

  const shouldFollowShots = forceFollowShots || (shotMgr.followShots && isPlaying && shotMgr.getAll().length > 0);
  if (shouldFollowShots) {
    const { shot: activeShot, prevShot } = shotMgr.getShotContextAtTime(playTime);
    if (activeShot) {
      if (activeShot.id !== activeShotId) {
        activeShotId = activeShot.id;
      }
      shotMgr.applyShotToCamera(activeShot, camera, orbit.target, resolveObjectByRef, prevShot, playTime, 30);
      updateShotHud(activeShot);
    } else {
      activeShotId = null;
      updateShotHud(null);
      if (cameraMount) applyMountedCamera(camera, orbit.target);
    }
  } else {
    activeShotId = null;
    updateShotHud(null);
    if (cameraMount) applyMountedCamera(camera, orbit.target);
  }

  updateConstantScreenBubbles(camera);
  updatePivotMarker();
  updateCaptionPreview(playTime);
  if (selectedObject) selectionBox.update();
}

scrubber.addEventListener('input', () => {
  playTime = parseFloat(scrubber.value);
  if (isPlaying) {
    audioMgr.playFrom(playTime, animator.duration);
  }
  updatePlaybackFrame({ forceFollowShots: shotMgr.followShots && shotMgr.getAll().length > 0 });
});

// Item 4: Unified pointer scrubbing across the 14px ruler, scrubber, and key lane (rounded to 0.02s)
// Item 1 & 4: Unified pointer scrubbing across the persistent ruler bar (visible in all tabs) and key lane
const bindScrubSurface = (el) => {
  if (!el) return;
  let isScrubbingTrack = false;
  const seekFromPointerEvent = (e) => {
    const cs = getComputedStyle(el);
    const padL = parseFloat(cs.paddingLeft) || 0;
    const padR = parseFloat(cs.paddingRight) || 0;
    const rect = el.getBoundingClientRect();
    const innerW = Math.max(1, rect.width - padL - padR);
    const x = e.clientX - (rect.left + padL);
    const ratio = Math.max(0, Math.min(1, x / innerW));
    const rounded = Math.round((ratio * animator.duration) / 0.02) * 0.02;
    playTime = Number(Math.max(0, Math.min(animator.duration, rounded)).toFixed(2));
    scrubber.value = String(playTime);
    if (isPlaying) {
      audioMgr.playFrom(playTime, animator.duration);
    }
    updatePlaybackFrame({ forceFollowShots: shotMgr.followShots && shotMgr.getAll().length > 0 });
  };
  el.addEventListener('pointerdown', (e) => {
    if (e.button !== 0) return;
    if (e.target.closest('.kf-diamond') || e.target.closest('.shot-strip-block')) return;
    isScrubbingTrack = true;
    try { el.setPointerCapture(e.pointerId); } catch { /* ignore */ }
    seekFromPointerEvent(e);
  });
  el.addEventListener('pointermove', (e) => {
    if (!isScrubbingTrack) return;
    seekFromPointerEvent(e);
  });
  const endScrub = (e) => {
    if (!isScrubbingTrack) return;
    isScrubbingTrack = false;
    try { el.releasePointerCapture(e.pointerId); } catch { /* ignore */ }
  };
  el.addEventListener('pointerup', endScrub);
  el.addEventListener('pointercancel', endScrub);
};
const trackWrap = document.querySelector('.timeline-track-wrap');
const persistentRulerBar = document.getElementById('persistent-ruler-bar');
bindScrubSurface(persistentRulerBar);
bindScrubSurface(trackWrap);

function setPlayState(playing) {
  isPlaying = playing;
  const btnPlayTop = document.getElementById('btn-play-anim');
  const btnPlayTl = document.getElementById('tl-play');
  btnPlayTop.innerHTML = isPlaying ? '<span class="icon">⏸</span><span>Pause</span>' : '<span class="icon">▶</span><span>Play</span>';
  btnPlayTl.textContent = isPlaying ? '⏸ Pause' : '▶ Play';

  if (isPlaying) {
    if (playTime >= animator.duration) playTime = 0;
    audioMgr.playFrom(playTime, animator.duration);
  } else {
    audioMgr.stop();
  }
}

function togglePlay() {
  setPlayState(!isPlaying);
}

document.getElementById('btn-play-anim').onclick = togglePlay;
document.getElementById('tl-play').onclick = togglePlay;
document.getElementById('tl-stop').onclick = () => {
  setPlayState(false);
  playTime = 0;
  scrubber.value = '0';
  updatePlaybackFrame();
};

// --- Shots Manager UI ---
const followShotsChkTl = document.getElementById('tl-follow-shots-chk');
const followShotsChkTab = document.getElementById('shots-follow-chk');

function syncFollowShots(checked) {
  shotMgr.followShots = checked;
  followShotsChkTl.checked = checked;
  followShotsChkTab.checked = checked;
}
followShotsChkTl.onchange = () => syncFollowShots(followShotsChkTl.checked);
followShotsChkTab.onchange = () => syncFollowShots(followShotsChkTab.checked);

function computeCameraRollFromUp(cam) {
  const fwd = new THREE.Vector3(0, 0, -1).applyQuaternion(cam.quaternion).normalize();
  const worldUp = new THREE.Vector3(0, 1, 0);
  // If looking almost straight up or down, treat as level (0 roll)
  if (Math.abs(fwd.dot(worldUp)) > 0.995) return 0;
  const levelRight = new THREE.Vector3().crossVectors(fwd, worldUp).normalize();
  const levelUp = new THREE.Vector3().crossVectors(levelRight, fwd).normalize();
  const camUp = new THREE.Vector3(0, 1, 0).applyQuaternion(cam.quaternion).normalize();
  const sinR = camUp.dot(levelRight);
  const cosR = camUp.dot(levelUp);
  const roll = Math.atan2(sinR, cosR);
  return Math.abs(roll) < 0.005 ? 0 : Number(roll.toFixed(4));
}

function captureCameraAsShotObj(nameOverride = null) {
  const win = shotMgr.getNextDefaultWindow(animator.duration);
  const name = nameOverride || `Shot ${shotMgr.getAll().length + 1}`;
  const trueRoll = computeCameraRollFromUp(camera);
  if (cameraMount) {
    return {
      name,
      inTime: win.inTime,
      outTime: win.outTime,
      type: 'attached',
      attachedRef: { ...cameraMount.targetRef },
      attachedLabel: cameraMount.label,
      localOffset: [...cameraMount.localOffset],
      localLookAt: [...cameraMount.localLookAt],
      fov: camera.fov,
      roll: trueRoll
    };
  }
  return {
    name,
    inTime: win.inTime,
    outTime: win.outTime,
    type: 'free',
    position: camera.position.toArray().map((n) => Number(n.toFixed(2))),
    target: orbit.target.toArray().map((n) => Number(n.toFixed(2))),
    fov: camera.fov,
    roll: trueRoll
  };
}

function syncTypedCamInputs() {
  const setVal = (id, v) => {
    const el = document.getElementById(id);
    if (el && document.activeElement !== el) el.value = String(Number(v.toFixed(2)));
  };
  setVal('shot-cam-px', camera.position.x);
  setVal('shot-cam-py', camera.position.y);
  setVal('shot-cam-pz', camera.position.z);
  setVal('shot-cam-tx', orbit.target.x);
  setVal('shot-cam-ty', orbit.target.y);
  setVal('shot-cam-tz', orbit.target.z);
  const fovEl = document.getElementById('shot-cam-fov');
  if (fovEl && document.activeElement !== fovEl) fovEl.value = String(Math.round(camera.fov));
}
syncTypedCamInputs();

document.getElementById('btn-apply-typed-cam')?.addEventListener('click', () => {
  const num = (id, fallback) => {
    const v = parseFloat(document.getElementById(id)?.value);
    return Number.isFinite(v) ? v : fallback;
  };
  detachCameraMount();
  camera.position.set(
    num('shot-cam-px', camera.position.x),
    num('shot-cam-py', camera.position.y),
    num('shot-cam-pz', camera.position.z)
  );
  orbit.target.set(
    num('shot-cam-tx', orbit.target.x),
    num('shot-cam-ty', orbit.target.y),
    num('shot-cam-tz', orbit.target.z)
  );
  const nextFov = Math.max(15, Math.min(110, num('shot-cam-fov', camera.fov)));
  camera.fov = nextFov;
  camera.updateProjectionMatrix();
  camera.lookAt(orbit.target);
  orbit.update();
  const fovSlider = document.getElementById('cam-fov-slider');
  const fovVal = document.getElementById('cam-fov-val');
  if (fovSlider) fovSlider.value = String(Math.round(nextFov));
  if (fovVal) fovVal.textContent = `${Math.round(nextFov)}°`;
  syncTypedCamInputs();
});

document.getElementById('btn-save-shot').onclick = () => {
  pushUndo();
  const inp = document.getElementById('shot-new-name');
  const data = captureCameraAsShotObj(inp.value.trim() || null);
  inp.value = '';
  shotMgr.addShot(data);
  syncTypedCamInputs();
  renderShotsList();
  renderShotsStrip();
  updateDockBadges();
};

const _thumbW = 90;
const _thumbH = 160;
const _thumbRT = new THREE.WebGLRenderTarget(_thumbW, _thumbH);
const _thumbBuf = new Uint8Array(_thumbW * _thumbH * 4);
const _thumbCanvas = document.createElement('canvas');
_thumbCanvas.width = _thumbW;
_thumbCanvas.height = _thumbH;
const _thumbCtx = _thumbCanvas.getContext('2d');

function computeShotSubjectFraming(pose) {
  const cam = new THREE.PerspectiveCamera(pose.fov, 0.5625, 0.2, 1000);
  cam.position.copy(pose.position);
  cam.quaternion.copy(pose.quaternion);
  cam.updateMatrixWorld(true);
  cam.updateProjectionMatrix();

  // Pick nearest non-city/non-kit subject (prefer selected rig/part or closest R6 rig/part to target)
  const targetPt = pose.target || pose.position.clone().add(new THREE.Vector3(0, 0, -10).applyQuaternion(pose.quaternion));
  let subject = null;
  let bestDist = Infinity;
  const tmpBox = new THREE.Box3();
  const tmpCenter = new THREE.Vector3();

  if (selectedObject && !selectedObject.userData?.isSceneKit && selectedObject.userData?.shape !== 'TextBubble') {
    subject = selectedObject;
  } else {
    for (const child of workspace.children) {
      if (!child.visible || child.userData?.isSceneKit || child.userData?.shape === 'TextBubble') continue;
      if (child.userData?.isR6Rig || child.isMesh) {
        tmpBox.setFromObject(child);
        if (tmpBox.isEmpty()) continue;
        tmpBox.getCenter(tmpCenter);
        const d = tmpCenter.distanceTo(targetPt);
        const weight = child.userData?.isR6Rig ? d * 0.7 : d;
        if (weight < bestDist) {
          bestDist = weight;
          subject = child;
        }
      }
    }
  }
  if (!subject) return null;
  tmpBox.setFromObject(subject);
  if (tmpBox.isEmpty()) return null;
  tmpBox.getCenter(tmpCenter);
  const dist = pose.position.distanceTo(tmpCenter);

  const min = tmpBox.min;
  const max = tmpBox.max;
  const corners = [
    new THREE.Vector3(min.x, min.y, min.z),
    new THREE.Vector3(min.x, min.y, max.z),
    new THREE.Vector3(min.x, max.y, min.z),
    new THREE.Vector3(min.x, max.y, max.z),
    new THREE.Vector3(max.x, min.y, min.z),
    new THREE.Vector3(max.x, min.y, max.z),
    new THREE.Vector3(max.x, max.y, min.z),
    new THREE.Vector3(max.x, max.y, max.z)
  ];
  let minY = Infinity;
  let maxY = -Infinity;
  corners.forEach((c) => {
    c.project(cam);
    if (c.y < minY) minY = c.y;
    if (c.y > maxY) maxY = c.y;
  });
  const heightPct = Math.max(0, Math.round(((maxY - minY) / 2) * 100));
  return { name: subject.name, dist, heightPct };
}

function renderShotThumbnail(shot) {
  if (!shot || recorder.isRecording) return null;
  try {
    const pose = shotMgr.computeShotPose(shot, resolveObjectByRef, shot.inTime);
    const thumbCam = new THREE.PerspectiveCamera(pose.fov, 0.5625, 0.2, 1000);
    thumbCam.position.copy(pose.position);
    thumbCam.quaternion.copy(pose.quaternion);
    const prevSelVis = selectionBox.visible;
    const prevGizmoVis = transform.getHelper().visible;
    const prevPivotVis = pivotMarker.visible;
    const prevTarget = renderer.getRenderTarget();

    selectionBox.visible = false;
    transform.getHelper().visible = false;
    pivotMarker.visible = false;

    renderer.setRenderTarget(_thumbRT);
    renderer.render(scene, thumbCam);
    renderer.readRenderTargetPixels(_thumbRT, 0, 0, _thumbW, _thumbH, _thumbBuf);
    renderer.setRenderTarget(prevTarget);

    selectionBox.visible = prevSelVis;
    transform.getHelper().visible = prevGizmoVis;
    pivotMarker.visible = prevPivotVis;

    const imgData = _thumbCtx.createImageData(_thumbW, _thumbH);
    // Flip Y from WebGL bottom-left to Canvas top-left
    for (let y = 0; y < _thumbH; y++) {
      const srcRow = (_thumbH - 1 - y) * _thumbW * 4;
      const dstRow = y * _thumbW * 4;
      imgData.data.set(_thumbBuf.subarray(srcRow, srcRow + _thumbW * 4), dstRow);
    }
    _thumbCtx.putImageData(imgData, 0, 0);
    const url = _thumbCanvas.toDataURL('image/jpeg', 0.78);
    shotThumbs.set(shot.id, url);
    return url;
  } catch {
    return null;
  }
}

function renderShotsList() {
  const list = document.getElementById('shots-list');
  const shots = shotMgr.getAll();
  list.innerHTML = '';

  if (shots.length === 0) {
    list.innerHTML = '<div class="dock-empty">No shots saved yet. Frame an angle (or press Camera From Here on a character\'s Head), then click Save Current Cam as Shot.</div>';
    return;
  }

  shots.forEach((shot, idx) => {
    const row = document.createElement('div');
    row.className = `shot-row${activeShotId === shot.id ? ' active' : ''}`;
    row.style.flexWrap = 'wrap';

    // 90x160 9:16 thumbnail rendered from exact export pose (not saved to JSON)
    const thumbUrl = shotThumbs.get(shot.id) || renderShotThumbnail(shot);
    if (thumbUrl) {
      const img = document.createElement('img');
      img.className = 'shot-thumb';
      img.width = _thumbW;
      img.height = _thumbH;
      img.src = thumbUrl;
      img.alt = shot.name;
      row.appendChild(img);
    }

    const pose = shotMgr.computeShotPose(shot, resolveObjectByRef, shot.inTime);
    const framing = computeShotSubjectFraming(pose);

    const badge = document.createElement('span');
    badge.className = `shot-type-badge${shot.type === 'attached' ? ' attached' : ''}`;
    badge.textContent = shot.type === 'attached' ? `Head-Cam: ${shot.attachedLabel || 'Part'}` : 'Free Cam';
    row.appendChild(badge);

    const metaBadge = document.createElement('span');
    metaBadge.className = 'shot-meta-badge';
    metaBadge.textContent = `FOV ${Math.round(pose.fov)}° · ${pose.distance.toFixed(1)}st`;
    row.appendChild(metaBadge);

    if ((!Array.isArray(shot.cameraTrack) || shot.cameraTrack.length === 0) && Math.abs(Number(shot.roll) || 0) > 0.01) {
      const warnBadge = document.createElement('span');
      warnBadge.className = 'shot-meta-badge';
      warnBadge.style.color = '#fbbf24';
      warnBadge.textContent = `⚠ No key · Roll ${Math.round(THREE.MathUtils.radToDeg(shot.roll))}°`;
      row.appendChild(warnBadge);
    }

    if (framing) {
      const subjBadge = document.createElement('span');
      subjBadge.className = 'shot-subject-meta';
      subjBadge.textContent = `subject ${framing.dist.toFixed(1)} studs, ${framing.heightPct}% of frame height`;
      row.appendChild(subjBadge);
    }

    const nameInp = document.createElement('input');
    nameInp.className = 'tl-text-input';
    nameInp.value = shot.name;
    nameInp.onchange = () => {
      pushUndo();
      shotMgr.updateShot(shot.id, { name: nameInp.value.trim() || `Shot ${idx + 1}` });
      renderShotsStrip();
    };
    row.appendChild(nameInp);

    const inLbl = document.createElement('label');
    inLbl.className = 'tl-inline-label';
    inLbl.textContent = 'In ';
    const inInp = document.createElement('input');
    inInp.type = 'number';
    inInp.className = 'tl-num-input';
    inInp.min = '0';
    inInp.step = '0.1';
    inInp.value = String(shot.inTime);
    inInp.onchange = () => {
      pushUndo();
      shotMgr.updateShot(shot.id, { inTime: parseFloat(inInp.value) || 0 });
      renderShotsStrip();
    };
    inLbl.appendChild(inInp);
    row.appendChild(inLbl);

    const outLbl = document.createElement('label');
    outLbl.className = 'tl-inline-label';
    outLbl.textContent = 'Out ';
    const outInp = document.createElement('input');
    outInp.type = 'number';
    outInp.className = 'tl-num-input';
    outInp.min = '0.1';
    outInp.step = '0.1';
    outInp.value = String(shot.outTime);
    outInp.onchange = () => {
      pushUndo();
      shotMgr.updateShot(shot.id, { outTime: parseFloat(outInp.value) || 1 });
      renderShotsStrip();
    };
    outLbl.appendChild(outInp);
    row.appendChild(outLbl);

    const transLbl = document.createElement('label');
    transLbl.className = 'tl-inline-label';
    transLbl.title = 'Transition from previous shot into this shot';
    const transSel = document.createElement('select');
    transSel.className = 'tl-select';
    [
      { v: 'cut', l: 'Cut' },
      { v: 'linear', l: 'Linear' },
      { v: 'ease-in', l: 'Ease In' },
      { v: 'ease-out', l: 'Ease Out' },
      { v: 'ease-in-out', l: 'Ease In-Out' }
    ].forEach(({ v, l }) => {
      const opt = document.createElement('option');
      opt.value = v;
      opt.textContent = l;
      if ((shot.transition || 'cut') === v) opt.selected = true;
      transSel.appendChild(opt);
    });
    const framesInp = document.createElement('input');
    framesInp.type = 'number';
    framesInp.className = 'tl-num-input';
    framesInp.style.width = '44px';
    framesInp.min = '0';
    framesInp.max = '300';
    framesInp.step = '1';
    framesInp.value = String(shot.transitionFrames || 0);
    framesInp.title = 'Transition duration in frames (at 30 fps)';
    framesInp.disabled = (shot.transition || 'cut') === 'cut';

    transSel.onchange = () => {
      pushUndo();
      const mode = transSel.value;
      const nextFrames = mode === 'cut' ? 0 : (shot.transitionFrames > 0 ? shot.transitionFrames : 15);
      shotMgr.updateShot(shot.id, { transition: mode, transitionFrames: nextFrames });
      framesInp.value = String(nextFrames);
      framesInp.disabled = mode === 'cut';
    };
    framesInp.onchange = () => {
      pushUndo();
      shotMgr.updateShot(shot.id, { transitionFrames: parseInt(framesInp.value, 10) || 0 });
    };
    transLbl.appendChild(transSel);
    transLbl.appendChild(framesInp);
    row.appendChild(transLbl);

    const previewBtn = document.createElement('button');
    previewBtn.className = 'tl-btn mini';
    previewBtn.textContent = '👁 View';
    previewBtn.title = 'Jump playhead, preview & refresh thumbnail';
    previewBtn.onclick = () => {
      playTime = shot.inTime;
      scrubber.value = String(playTime);
      evaluateSceneAt(playTime);
      shotMgr.applyShotToCamera(shot, camera, orbit.target, resolveObjectByRef, null, playTime, 30);
      activeShotId = shot.id;
      updateShotHud(shot);
      renderShotThumbnail(shot);
      renderShotsList();
    };
    row.appendChild(previewBtn);

    const updateBtn = document.createElement('button');
    updateBtn.className = 'tl-btn mini';
    updateBtn.textContent = '↻ Update';
    updateBtn.title = 'Overwrite this shot with the current camera & refresh thumbnail';
    updateBtn.onclick = () => {
      pushUndo();
      const captured = captureCameraAsShotObj(shot.name);
      shotMgr.updateShot(shot.id, {
        ...captured,
        inTime: shot.inTime,
        outTime: shot.outTime
      });
      renderShotThumbnail(shot);
      renderShotsList();
      renderShotsStrip();
    };
    row.appendChild(updateBtn);

    const addCamKeyBtn = document.createElement('button');
    addCamKeyBtn.className = 'tl-btn mini accent';
    addCamKeyBtn.textContent = '◆ + Cam Key';
    addCamKeyBtn.title = 'Add camera move keyframe inside this shot at current playhead';
    addCamKeyBtn.onclick = () => {
      pushUndo();
      const keyT = Math.max(shot.inTime, Math.min(shot.outTime, playTime));
      shotMgr.addCameraKey(shot.id, {
        time: keyT,
        position: camera.position.toArray(),
        lookAt: orbit.target.toArray(),
        localOffset: cameraMount ? [...cameraMount.localOffset] : [...shot.localOffset],
        localLookAt: cameraMount ? [...cameraMount.localLookAt] : [...shot.localLookAt],
        fov: camera.fov,
        roll: 0,
        easing: tlEasingSelect.value || 'linear'
      });
      renderShotThumbnail(shot);
      renderShotsList();
    };
    row.appendChild(addCamKeyBtn);

    const upBtn = document.createElement('button');
    upBtn.className = 'tl-btn mini';
    upBtn.textContent = '↑';
    upBtn.disabled = idx === 0;
    upBtn.onclick = () => {
      pushUndo();
      shotMgr.moveShot(shot.id, -1);
      renderShotsList();
    };
    row.appendChild(upBtn);

    const dnBtn = document.createElement('button');
    dnBtn.className = 'tl-btn mini';
    dnBtn.textContent = '↓';
    dnBtn.disabled = idx === shots.length - 1;
    dnBtn.onclick = () => {
      pushUndo();
      shotMgr.moveShot(shot.id, 1);
      renderShotsList();
    };
    row.appendChild(dnBtn);

    const delBtn = document.createElement('button');
    delBtn.className = 'tl-btn mini danger';
    delBtn.textContent = '✕';
    delBtn.onclick = () => {
      pushUndo();
      shotThumbs.delete(shot.id);
      shotMgr.deleteShot(shot.id);
      renderShotsList();
      renderShotsStrip();
      updateDockBadges();
    };
    row.appendChild(delBtn);

    // Camera move keys row inside this shot
    if (Array.isArray(shot.cameraTrack) && shot.cameraTrack.length > 0) {
      const keysRow = document.createElement('div');
      keysRow.className = 'shot-camkeys-row';
      const lbl = document.createElement('span');
      lbl.className = 'shot-meta-badge';
      lbl.textContent = `Cam Keys (${shot.cameraTrack.length}):`;
      keysRow.appendChild(lbl);
      shot.cameraTrack.forEach((ck, kIdx) => {
        const chip = document.createElement('span');
        chip.className = 'light-event-chip';
        const jBtn = document.createElement('button');
        jBtn.type = 'button';
        jBtn.className = 'tl-btn mini';
        jBtn.textContent = `${ck.time.toFixed(2)}s (${ck.easing}, ${Math.round(ck.fov)}°)`;
        jBtn.onclick = () => {
          playTime = ck.time;
          scrubber.value = String(playTime);
          evaluateSceneAt(playTime);
          shotMgr.applyShotToCamera(shot, camera, orbit.target, resolveObjectByRef, null, playTime, 30);
          updateShotHud(shot);
        };
        const rmBtn = document.createElement('button');
        rmBtn.type = 'button';
        rmBtn.className = 'tl-btn mini danger';
        rmBtn.textContent = '×';
        rmBtn.onclick = () => {
          pushUndo();
          shotMgr.deleteCameraKey(shot.id, kIdx);
          renderShotsList();
        };
        chip.append(jBtn, rmBtn);
        keysRow.appendChild(chip);
      });
      row.appendChild(keysRow);
    }

    list.appendChild(row);
  });
}

// --- Audio 3-Track Mixer UI ---
const fileImportAudio = document.getElementById('file-import-audio');
const duckChk = document.getElementById('audio-duck-chk');
const duckSlider = document.getElementById('audio-duck-level');
const duckVal = document.getElementById('audio-duck-val');

duckChk.onchange = () => {
  pushUndo();
  audioMgr.duckingEnabled = duckChk.checked;
};
duckSlider.oninput = () => {
  const v = parseFloat(duckSlider.value);
  audioMgr.duckLevel = v;
  duckVal.textContent = `${Math.round(v * 100)}%`;
};
duckSlider.onchange = () => pushUndo();

fileImportAudio.onchange = async (e) => {
  const file = e.target.files?.[0];
  e.target.value = '';
  if (!file) return;
  try {
    pushUndo();
    await audioMgr.importFile(file, pendingAudioImportTrack, playTime);
    renderAudioPanel();
    updateDockBadges();
  } catch (err) {
    alert(`Could not import audio file: ${err.message || err}`);
  }
};

function renderAudioPanel() {
  const container = document.getElementById('audio-tracks-container');
  container.innerHTML = '';

  const labels = { voice: 'Voice', effects: 'Effects', music: 'Music' };
  AUDIO_TRACKS.forEach((track) => {
    const lane = document.createElement('div');
    lane.className = `audio-track-lane track-${track}`;

    const head = document.createElement('div');
    head.className = 'audio-track-head';

    const name = document.createElement('span');
    name.className = 'audio-track-name';
    name.textContent = labels[track];
    head.appendChild(name);

    const muteBtn = document.createElement('button');
    muteBtn.className = 'tl-btn mini';
    muteBtn.textContent = audioMgr.trackMuted[track] ? '🔇' : '🔊';
    muteBtn.title = `Mute/Unmute ${labels[track]}`;
    muteBtn.onclick = () => {
      pushUndo();
      audioMgr.setTrackMuted(track, !audioMgr.trackMuted[track]);
      renderAudioPanel();
    };
    head.appendChild(muteBtn);

    const volInp = document.createElement('input');
    volInp.type = 'range';
    volInp.className = 'mini-range';
    volInp.min = '0';
    volInp.max = '1.5';
    volInp.step = '0.05';
    volInp.value = String(audioMgr.trackVolumes[track]);
    volInp.title = `${labels[track]} track volume`;
    volInp.oninput = () => audioMgr.setTrackVolume(track, volInp.value);
    volInp.onchange = () => pushUndo();
    head.appendChild(volInp);

    const impBtn = document.createElement('button');
    impBtn.className = 'tl-btn mini accent';
    impBtn.textContent = '+';
    impBtn.title = `Import mp3/wav/ogg to ${labels[track]}`;
    impBtn.onclick = () => {
      pendingAudioImportTrack = track;
      fileImportAudio.click();
    };
    head.appendChild(impBtn);

    lane.appendChild(head);

    const clipsRow = document.createElement('div');
    clipsRow.className = 'audio-clips-row';
    const clips = audioMgr.getClipsForTrack(track);

    if (clips.length === 0) {
      const hint = document.createElement('span');
      hint.style.color = '#777';
      hint.style.fontSize = '10px';
      hint.textContent = `No ${labels[track].toLowerCase()} clips — click + to import .mp3 / .wav / .ogg`;
      clipsRow.appendChild(hint);
    } else {
      clips.forEach((clip) => {
        const card = document.createElement('div');
        card.className = 'audio-clip-card';

        const peaks = audioMgr.waveformPeaks.get(clip.id);
        if (peaks && peaks.length > 0) {
          const wf = document.createElement('div');
          wf.className = 'clip-waveform';
          peaks.slice(0, 16).forEach((p) => {
            const bar = document.createElement('span');
            bar.style.height = `${Math.max(2, Math.round(p * 14))}px`;
            wf.appendChild(bar);
          });
          card.appendChild(wf);
        }

        const cName = document.createElement('span');
        cName.className = 'clip-name';
        cName.textContent = clip.name;
        cName.title = `${clip.name} (${clip.duration.toFixed(2)}s)`;
        card.appendChild(cName);

        const mkNum = (lblText, val, onVal, titleText) => {
          const wrap = document.createElement('label');
          wrap.className = 'tl-inline-label';
          wrap.style.fontSize = '9px';
          wrap.title = titleText;
          wrap.textContent = lblText;
          const inp = document.createElement('input');
          inp.type = 'number';
          inp.className = 'clip-num';
          inp.step = '0.1';
          inp.value = String(val);
          inp.onchange = () => {
            pushUndo();
            onVal(parseFloat(inp.value) || 0);
            renderAudioPanel();
          };
          wrap.appendChild(inp);
          return wrap;
        };

        card.appendChild(mkNum('Start ', clip.startTime, (v) => audioMgr.updateClip(clip.id, { startTime: v }), 'Clip start time on timeline (s)'));
        const offWrap = document.createElement('label');
        offWrap.className = 'tl-inline-label';
        offWrap.title = 'Per-clip sync nudge (-2 to 2 s)';
        offWrap.textContent = 'Offset (s) ';
        const offInp = document.createElement('input');
        offInp.type = 'number';
        offInp.className = 'tl-num-input';
        offInp.min = '-2';
        offInp.max = '2';
        offInp.step = '0.01';
        offInp.value = String(Number((clip.offset || 0).toFixed(2)));
        offInp.style.width = '54px';
        offInp.onchange = () => {
          pushUndo();
          audioMgr.updateClip(clip.id, { offset: parseFloat(offInp.value) || 0 });
          renderAudioPanel();
        };
        offWrap.appendChild(offInp);
        card.appendChild(offWrap);
        card.appendChild(mkNum('Vol ', clip.volume, (v) => audioMgr.updateClip(clip.id, { volume: v }), 'Clip volume multiplier (0–2)'));
        card.appendChild(mkNum('In ', clip.trimStart, (v) => audioMgr.updateClip(clip.id, { trimStart: v }), 'Trim start offset into clip (s)'));
        card.appendChild(mkNum('Out ', clip.trimEnd, (v) => audioMgr.updateClip(clip.id, { trimEnd: v }), 'Trim end point in clip (s)'));

        if (track === 'voice') {
          const genBtn = document.createElement('button');
          genBtn.className = 'tl-btn mini accent btn-gen-mouth';
          genBtn.textContent = 'Generate Mouth';
          genBtn.title = 'Build 30 fps lip-sync mouthTrack from voice waveform (min hold 0.1s, peaks > -30 dBFS)';
          genBtn.onclick = () => {
            pushUndo();
            mouthTrack = generateMouthTrackFromClip(clip);
            renderMouthTrackLane();
            markDirty();
          };
          const clrMouthBtn = document.createElement('button');
          clrMouthBtn.className = 'tl-btn mini btn-clear-mouth';
          clrMouthBtn.textContent = 'Clear';
          clrMouthBtn.title = 'Clear mouth lip-sync track';
          clrMouthBtn.onclick = () => {
            pushUndo();
            mouthTrack = [];
            renderMouthTrackLane();
            markDirty();
          };
          card.append(genBtn, clrMouthBtn);
        }

        const delBtn = document.createElement('button');
        delBtn.className = 'tl-btn mini danger';
        delBtn.textContent = '✕';
        delBtn.onclick = () => {
          pushUndo();
          audioMgr.deleteClip(clip.id);
          renderAudioPanel();
          updateDockBadges();
        };
        card.appendChild(delBtn);

        clipsRow.appendChild(card);
      });
    }

    lane.appendChild(clipsRow);
    container.appendChild(lane);
  });
}

function generateMouthTrackFromClip(clip) {
  const buf = clip ? audioMgr.buffers.get(clip.id) : null;
  if (!buf) return [];
  const sr = buf.sampleRate || 48000;
  const ch = buf.getChannelData(0);
  const fps = 30;
  const winSamples = Math.max(1, Math.floor(sr / fps));
  const startOff = Math.max(0, Number(clip.startTime || 0) + Number(clip.offset || 0));
  const trimIn = Math.max(0, Number(clip.trimStart || 0));
  const trimOut = Math.min(buf.duration, Number(clip.trimEnd || buf.duration));
  const sIdx = Math.floor(trimIn * sr);
  const eIdx = Math.min(ch.length, Math.floor(trimOut * sr));
  const minHoldFrames = 3; // 0.1 s at 30 fps
  const shapes = ['small', 'wide', 'round', 'teeth', 'oh'];
  const out = [];
  let curShape = 'closed';
  let holdCount = minHoldFrames;

  for (let i = sIdx, frame = 0; i < eIdx; i += winSamples, frame++) {
    const end = Math.min(eIdx, i + winSamples);
    let sumSq = 0;
    let zcr = 0;
    for (let j = i; j < end; j++) {
      const s = ch[j];
      sumSq += s * s;
      if (j > i && (s >= 0) !== (ch[j - 1] >= 0)) zcr++;
    }
    const n = Math.max(1, end - i);
    const rms = Math.sqrt(sumSq / n);
    const dbfs = 20 * Math.log10(Math.max(1e-6, rms));
    let desired = 'closed';
    if (dbfs > -30) {
      const zRate = zcr / n;
      if (dbfs > -10) desired = 'wide';
      else if (zRate > 0.16) desired = 'teeth';
      else if (dbfs > -16) desired = 'oh';
      else if (zRate > 0.08) desired = 'round';
      else desired = shapes[frame % shapes.length];
    }
    holdCount++;
    if (desired !== curShape && holdCount >= minHoldFrames) {
      curShape = desired;
      holdCount = 0;
      out.push({ time: Number((startOff + frame / fps).toFixed(3)), shape: curShape });
    }
  }
  return out;
}

function renderMouthTrackLane() {
  const lane = document.getElementById('mouth-track-lane');
  if (!lane) return;
  lane.innerHTML = '';
  const lbl = document.createElement('span');
  lbl.style.cssText = 'font-weight:700;color:#93c5fd;margin-right:4px;';
  lbl.textContent = `Mouth (${mouthTrack.length})`;
  lane.appendChild(lbl);
  if (mouthTrack.length === 0) {
    const empty = document.createElement('span');
    empty.textContent = 'No lip-sync keys — click "Generate Mouth" on a Voice clip.';
    lane.appendChild(empty);
    return;
  }
  const palette = { closed: '#334155', small: '#0284c7', wide: '#f59e0b', round: '#8b5cf6', teeth: '#10b981', oh: '#ef4444' };
  mouthTrack.slice(0, 64).forEach((m) => {
    const chip = document.createElement('span');
    chip.style.cssText = `padding:1px 4px;border-radius:3px;font-size:9px;color:#fff;background:${palette[m.shape] || '#475569'};`;
    chip.textContent = `${m.shape}@${m.time.toFixed(2)}s`;
    lane.appendChild(chip);
  });
}
renderMouthTrackLane();

// --- Single-Word Captions UI ---
const capWordInp = document.getElementById('cap-word-input');
const capInInp = document.getElementById('cap-in-input');
const capOutInp = document.getElementById('cap-out-input');

const addCaptionAction = () => {
  const raw = capWordInp.value.trim();
  if (!raw) return;
  pushUndo();
  const start = parseFloat(capInInp.value);
  const end = parseFloat(capOutInp.value);
  const entry = captionMgr.addCaption(raw, isNaN(start) ? playTime : start, isNaN(end) ? (playTime + 0.45) : end);
  // Advance inputs smoothly for rapid word-by-word captioning
  capWordInp.value = '';
  capInInp.value = String(entry.outTime.toFixed(2));
  capOutInp.value = String((entry.outTime + 0.45).toFixed(2));
  capWordInp.focus();
  renderCaptionsList();
  updateDockBadges();
  updateCaptionPreview(playTime);
};
document.getElementById('btn-add-caption').onclick = addCaptionAction;
capWordInp.addEventListener('keydown', (e) => {
  if (e.key === 'Enter') addCaptionAction();
});

function renderCaptionsList() {
  const list = document.getElementById('captions-list');
  const caps = captionMgr.getSorted();
  list.innerHTML = '';

  if (caps.length === 0) {
    list.innerHTML = '<div class="dock-empty" style="grid-column:1/-1">No captions yet. Type a word, set its In and Out time, and press + Add Word.</div>';
    return;
  }

  caps.forEach((cap) => {
    const row = document.createElement('div');
    const isActive = playTime >= cap.inTime && playTime < cap.outTime;
    row.className = `cap-row${isActive ? ' active' : ''}`;

    const wordInp = document.createElement('input');
    wordInp.className = 'cap-word-edit';
    wordInp.value = cap.word;
    wordInp.onchange = () => {
      pushUndo();
      captionMgr.updateCaption(cap.id, { word: wordInp.value });
      updateCaptionPreview(playTime);
    };
    row.appendChild(wordInp);

    const inInp = document.createElement('input');
    inInp.type = 'number';
    inInp.className = 'clip-num';
    inInp.step = '0.05';
    inInp.min = '0';
    inInp.value = String(cap.inTime);
    inInp.title = 'In time (s)';
    inInp.onchange = () => {
      pushUndo();
      captionMgr.updateCaption(cap.id, { inTime: parseFloat(inInp.value) || 0 });
      renderCaptionsList();
      updateCaptionPreview(playTime);
    };
    row.appendChild(inInp);

    const outInp = document.createElement('input');
    outInp.type = 'number';
    outInp.className = 'clip-num';
    outInp.step = '0.05';
    outInp.min = '0.05';
    outInp.value = String(cap.outTime);
    outInp.title = 'Out time (s)';
    outInp.onchange = () => {
      pushUndo();
      captionMgr.updateCaption(cap.id, { outTime: parseFloat(outInp.value) || 0.45 });
      renderCaptionsList();
      updateCaptionPreview(playTime);
    };
    row.appendChild(outInp);

    const jumpBtn = document.createElement('button');
    jumpBtn.className = 'tl-btn mini';
    jumpBtn.textContent = '→';
    jumpBtn.title = 'Jump playhead to this caption';
    jumpBtn.onclick = () => {
      playTime = cap.inTime;
      scrubber.value = String(playTime);
      updatePlaybackFrame();
      renderCaptionsList();
    };
    row.appendChild(jumpBtn);

    const delBtn = document.createElement('button');
    delBtn.className = 'tl-btn mini danger';
    delBtn.textContent = '✕';
    delBtn.onclick = () => {
      pushUndo();
      captionMgr.deleteCaption(cap.id);
      renderCaptionsList();
      updateDockBadges();
      updateCaptionPreview(playTime);
    };
    row.appendChild(delBtn);

    list.appendChild(row);
  });
}

// --- Ribbon Tabs & Buttons ---
document.querySelectorAll('.ribbon-tab').forEach((tab) => {
  tab.onclick = () => {
    document.querySelectorAll('.ribbon-tab').forEach((t) => t.classList.remove('active'));
    tab.classList.add('active');
    document.querySelectorAll('.ribbon-bar').forEach((bar) => bar.classList.add('hidden'));
    document.getElementById(`ribbon-${tab.dataset.tab}`).classList.remove('hidden');
  };
});

document.querySelectorAll('.tool-btn').forEach((btn) => {
  btn.onclick = () => setTool(btn.dataset.tool);
});

document.getElementById('select-snap').onchange = (e) => setSnap(e.target.value);

// Part Spawners
document.getElementById('btn-add-block').onclick = () => addToWorkspace(createRobloxPart('Block'));
document.getElementById('tb-block').onclick = () => addToWorkspace(createRobloxPart('Block'));
document.getElementById('btn-add-sphere').onclick = () => addToWorkspace(createRobloxPart('Sphere'));
document.getElementById('tb-sphere').onclick = () => addToWorkspace(createRobloxPart('Sphere'));
document.getElementById('btn-add-wedge').onclick = () => addToWorkspace(createRobloxPart('Wedge'));
document.getElementById('tb-wedge').onclick = () => addToWorkspace(createRobloxPart('Wedge'));
document.getElementById('btn-add-cylinder').onclick = () => addToWorkspace(createRobloxPart('Cylinder'));
document.getElementById('tb-cylinder').onclick = () => addToWorkspace(createRobloxPart('Cylinder'));
document.getElementById('btn-add-cornerwedge').onclick = () => addToWorkspace(createRobloxPart('CornerWedge'));
document.getElementById('tb-cornerwedge').onclick = () => addToWorkspace(createRobloxPart('CornerWedge'));

// R6 Characters & Bubble
let propSpawnIndex = 0;
function nextPropSpawnPosition() {
  const cols = 4;
  const spacing = 7;
  const col = propSpawnIndex % cols;
  const row = Math.floor(propSpawnIndex / cols);
  propSpawnIndex++;

  const forward = new THREE.Vector3();
  camera.getWorldDirection(forward);
  forward.y = 0;
  if (forward.lengthSq() < 0.001) forward.set(0, 0, -1);
  forward.normalize();
  const right = new THREE.Vector3().crossVectors(forward, new THREE.Vector3(0, 1, 0)).normalize();

  const origin = orbit.target.clone();
  origin.y = 0;
  const lateral = (col - (cols - 1) / 2) * spacing;
  const depth = (row - 0.5) * spacing;
  const pos = origin.addScaledVector(right, lateral).addScaledVector(forward, -depth);
  return [Number(pos.x.toFixed(2)), 0, Number(pos.z.toFixed(2))];
}

function getRigSpawnPos() {
  const p = nextPropSpawnPosition();
  return [p[0], 0.25, p[2]];
}

document.getElementById('btn-add-noob').onclick = () => addToWorkspace(createR6Rig('Noob', getRigSpawnPos()));
document.getElementById('tb-noob').onclick = () => addToWorkspace(createR6Rig('Noob', getRigSpawnPos()));
document.getElementById('btn-add-dummy').onclick = () => addToWorkspace(createR6Rig('Dummy', getRigSpawnPos()));
document.getElementById('tb-dummy').onclick = () => addToWorkspace(createR6Rig('Dummy', getRigSpawnPos()));
document.getElementById('tb-bacon').onclick = () => addToWorkspace(createR6Rig('Bacon', getRigSpawnPos()));
document.getElementById('tb-default')?.addEventListener('click', () => addToWorkspace(createR6Rig('Default', getRigSpawnPos())));
document.getElementById('tb-alex')?.addEventListener('click', () => addToWorkspace(createR6Rig('Alex', getRigSpawnPos())));
document.getElementById('tb-maya')?.addEventListener('click', () => addToWorkspace(createR6Rig('Maya', getRigSpawnPos())));
document.getElementById('tb-coach')?.addEventListener('click', () => addToWorkspace(createR6Rig('Coach', getRigSpawnPos())));
document.getElementById('tb-luna')?.addEventListener('click', () => addToWorkspace(createR6Rig('Luna', getRigSpawnPos())));
document.getElementById('btn-add-bubble').onclick = () => addToWorkspace(createTextBubble('Wait what?!', [0, 6.2, 0]));
document.getElementById('tb-bubble').onclick = () => addToWorkspace(createTextBubble('Subscribe!', [0, 6.2, 0]));

// Hair Accessories in Toolbox: attach/swap/remove straight onto selected R6 rig
document.querySelectorAll('[data-hair]').forEach((btn) => {
  btn.onclick = () => {
    const targetRig = selectedObject?.userData?.isR6Rig
      ? selectedObject
      : (selectedObject?.userData?.isRobloxLimb ? selectedObject.userData.parentRig : null);
    if (!targetRig) {
      alert('Select an R6 character first to attach or remove hair.');
      return;
    }
    pushUndo();
    setRigHair(targetRig, btn.dataset.hair, targetRig.userData.hairColor || '#4A3321');
    renderProperties();
  };
});

// Replace vs Add Scene Kit Dialog (#6: never accidentally pile Story Street on top of Premade City!)
function openSceneKitDialog(kitName, buildFn, afterLoad = null) {
  const existingKits = workspace.children.filter(
    (c) => c.userData?.isSceneKit || c.name === 'RobloxCity' || c.name === 'StoryStreet'
  );
  const doLoad = (replaceExisting) => {
    pushUndo();
    if (replaceExisting) {
      existingKits.forEach((old) => {
        animator.removeObject(old);
        if (selectedObject === old) selectObject(null);
        workspace.remove(old);
      });
    }
    const obj = buildFn();
    ensurePlaceId(obj);
    workspace.add(obj);
    lightingCtrl.scanPracticals();
    lightingCtrl.applyPracticalStates(playTime);
    renderExplorer();
    renderLightsPanel();
    updateDockBadges();
    selectObject(obj);
    if (afterLoad) afterLoad(obj);
  };

  if (existingKits.length === 0) {
    doLoad(false);
    return;
  }

  const modal = document.getElementById('scene-replace-modal');
  const titleEl = document.getElementById('scene-modal-title');
  const descEl = document.getElementById('scene-modal-desc');
  const btnReplace = document.getElementById('btn-scene-replace');
  const btnAdd = document.getElementById('btn-scene-add');
  const btnCancel = document.getElementById('btn-scene-cancel');
  if (!modal || !btnReplace || !btnAdd || !btnCancel) {
    doLoad(true);
    return;
  }

  titleEl.textContent = `Load ${kitName}`;
  descEl.textContent = `Replace existing set (${existingKits.map((k) => k.name).join(', ')}) or add ${kitName} alongside it?`;
  modal.classList.remove('hidden');

  const close = () => modal.classList.add('hidden');
  btnReplace.onclick = () => { close(); doLoad(true); };
  btnAdd.onclick = () => { close(); doLoad(false); };
  btnCancel.onclick = close;
}

const loadCityAction = () => openSceneKitDialog('Premade City', () => buildPremadeCity(), () => {
  camera.position.set(16, 13, 28);
  orbit.target.set(0, 3, 2);
  orbit.update();
});
document.getElementById('btn-load-city').onclick = loadCityAction;
document.getElementById('tb-city').onclick = loadCityAction;

const loadStoryStreetAction = () => openSceneKitDialog('Story Street', () => buildStoryStreet(), () => {
  camera.position.set(14, 7.5, 42);
  orbit.target.set(0, 3.5, 0);
  orbit.update();
});
const btnLoadStoryStreet = document.getElementById('btn-load-story-street');
if (btnLoadStoryStreet) btnLoadStoryStreet.onclick = loadStoryStreetAction;
const tbStoryStreet = document.getElementById('tb-story-street');
if (tbStoryStreet) tbStoryStreet.onclick = loadStoryStreetAction;

const stepped15Chk = document.getElementById('tl-stepped-15-chk');
if (stepped15Chk) {
  stepped15Chk.onchange = () => {
    pushUndo();
    stepped15Fps = stepped15Chk.checked;
    updatePlaybackFrame();
  };
}

document.querySelectorAll('[data-preset]').forEach((btn) => {
  btn.onclick = () => addToWorkspace(spawnPresetKit(btn.dataset.preset, nextPropSpawnPosition()));
});

// Rig Animation Quick Buttons
document.querySelectorAll('[data-rig-anim]').forEach((btn) => {
  btn.onclick = () => {
    if (selectedObject?.userData?.isR6Rig) {
      pushUndo();
      selectedObject.userData.activeAnim = btn.dataset.rigAnim;
      applyR6PresetAnimation(selectedObject, playTime, getSkipLimbsForRig(selectedObject));
      renderProperties();
    }
  };
});

// --- Lighting Presets, Auto 0-24h Mode, Practical Groups & Timeline Light Events ---
function formatHourHHMM(h) {
  const clamped = ((Number(h) % 24) + 24) % 24;
  const hh = Math.floor(clamped);
  const mm = Math.round((clamped - hh) * 60) % 60;
  return `${String(hh).padStart(2, '0')}:${String(mm).padStart(2, '0')}`;
}

function syncHourReadoutOnly() {
  const slider = document.getElementById('light-hour-slider');
  const readout = document.getElementById('light-hour-readout');
  if (slider && slider.value !== String(lightingCtrl.hour)) {
    slider.value = String(lightingCtrl.hour);
  }
  if (readout) {
    const h = ((lightingCtrl.hour % 24) + 24) % 24;
    const elev = Math.round(lightingCtrl.sunElevationDeg);
    let label = 'NIGHT';
    if (elev >= 0) {
      if (h < 7.5) label = 'DAWN';
      else if (h < 11.0) label = 'MORNING';
      else if (h < 13.5) label = 'NOON';
      else if (h < 16.5) label = 'AFTERNOON';
      else label = 'DUSK';
    }
    if (lightingCtrl.mode === 'day' && elev >= 40) label = 'DAY';
    const prac = elev < 6 || lightingCtrl.mode === 'night' ? 'Lights ON' : 'Lights OFF';
    readout.textContent = `${formatHourHHMM(lightingCtrl.hour)} - ${label} (${elev}°) - ${prac}`;
  }
}

function syncLightingReadout() {
  syncHourReadoutOnly();
  const evInp = document.getElementById('light-exposure-ev');
  if (evInp) evInp.value = String(Number(lightingCtrl.exposureEV.toFixed(2)));
  const tmSel = document.getElementById('render-tone-mapping');
  if (tmSel) tmSel.value = lightingCtrl.toneMapping;
  const ambInp = document.getElementById('light-ambient-intensity');
  if (ambInp) ambInp.value = String(Number(lightingCtrl.ambientIntensity.toFixed(2)));
  const ambColInp = document.getElementById('light-ambient-color');
  if (ambColInp) ambColInp.value = (lightingCtrl.nightAmbientColor || '#1A2340').toLowerCase();
  const moonInp = document.getElementById('light-moon-intensity');
  if (moonInp) moonInp.value = String(Number(lightingCtrl.moonIntensity.toFixed(2)));
  const fogDInp = document.getElementById('light-fog-density');
  if (fogDInp) fogDInp.value = String(Number(lightingCtrl.fogDensity.toFixed(2)));
  const fogColInp = document.getElementById('light-fog-color');
  if (fogColInp) {
    const colHex = lightingCtrl.fogColor || `#${(lightingCtrl._lastSkyHorizon || new THREE.Color(0.55, 0.72, 0.92)).getHexString()}`;
    fogColInp.value = colHex.toLowerCase();
  }
  const fogSInp = document.getElementById('light-fog-start');
  if (fogSInp) fogSInp.value = String(Math.round(lightingCtrl.fogStart));
  const fogEInp = document.getElementById('light-fog-end');
  if (fogEInp) fogEInp.value = String(Math.round(lightingCtrl.fogEnd));
}

function renderLightsPanel() {
  const container = document.getElementById('lights-panel-body');
  if (!container) return;
  container.innerHTML = '';

  // Time-of-Day Animated Lighting Track keys
  const lkWrap = document.createElement('div');
  lkWrap.className = 'light-events-strip';
  const lkTitle = document.createElement('span');
  lkTitle.className = 'light-group-title';
  lkTitle.textContent = `Time-of-Day Track (${lightingCtrl.lightingTrack.length})`;
  lkWrap.appendChild(lkTitle);

  if (lightingCtrl.lightingTrack.length === 0) {
    const hint = document.createElement('span');
    hint.className = 'tl-time';
    hint.textContent = 'Set DAY/NIGHT/Auto hour and click "◆ + Light Key" to animate sky & exposure.';
    lkWrap.appendChild(hint);
  } else {
    lightingCtrl.lightingTrack.forEach((lk) => {
      const chip = document.createElement('span');
      chip.className = 'light-event-chip';
      const jBtn = document.createElement('button');
      jBtn.type = 'button';
      jBtn.className = 'tl-btn mini';
      jBtn.textContent = `${lk.time.toFixed(2)}s ${formatHourHHMM(lk.hour)} (${lk.easing})`;
      jBtn.onclick = () => {
        playTime = Math.min(animator.duration, Math.max(0, lk.time));
        scrubber.value = String(playTime);
        updatePlaybackFrame();
      };
      const rmBtn = document.createElement('button');
      rmBtn.type = 'button';
      rmBtn.className = 'tl-btn mini danger';
      rmBtn.textContent = '×';
      rmBtn.onclick = () => {
        pushUndo();
        lightingCtrl.deleteLightingKey(lk.id);
        renderLightsPanel();
      };
      chip.append(jBtn, rmBtn);
      lkWrap.appendChild(chip);
    });
  }
  container.appendChild(lkWrap);

  // Single Timeline Light Events strip (NOT animation curves!)
  const evWrap = document.createElement('div');
  evWrap.className = 'light-events-strip';
  const evTitle = document.createElement('span');
  evTitle.className = 'light-group-title';
  evTitle.textContent = `Events (${lightingCtrl.events.length})`;
  evWrap.appendChild(evTitle);

  if (lightingCtrl.events.length === 0) {
    const hint = document.createElement('span');
    hint.className = 'tl-time';
    hint.textContent = 'Click "ON @" or "OFF @" on a group or light to add a single switch event at playhead.';
    evWrap.appendChild(hint);
  } else {
    lightingCtrl.events.forEach((ev) => {
      const chip = document.createElement('span');
      chip.className = 'light-event-chip';
      const targetObj = ev.targetType === 'light'
        ? lightingCtrl.practicals.find((p) => p.id === ev.targetId)
        : null;
      const targetLabel = ev.targetType === 'group' ? ev.targetId : (targetObj?.label || ev.targetId);
      const jumpBtn = document.createElement('button');
      jumpBtn.type = 'button';
      jumpBtn.className = 'tl-btn mini';
      jumpBtn.textContent = `${ev.time.toFixed(2)}s ${targetLabel}: ${ev.state ? 'ON' : 'OFF'}`;
      jumpBtn.onclick = () => {
        playTime = Math.min(animator.duration, Math.max(0, ev.time));
        scrubber.value = String(playTime);
        updatePlaybackFrame();
      };
      const delBtn = document.createElement('button');
      delBtn.type = 'button';
      delBtn.className = 'tl-btn mini danger';
      delBtn.textContent = '×';
      delBtn.title = 'Delete light event';
      delBtn.onclick = () => {
        pushUndo();
        lightingCtrl.deleteEvent(ev.id);
        lightingCtrl.applyPracticalStates(playTime);
        renderLightsPanel();
      };
      chip.append(jumpBtn, delBtn);
      evWrap.appendChild(chip);
    });
  }
  container.appendChild(evWrap);

  // Three Practical Groups: STREET / BUILDING / VEHICLE
  PRACTICAL_GROUPS.forEach((group) => {
    const items = lightingCtrl.practicals.filter((p) => p.group === group);
    const card = document.createElement('div');
    card.className = 'light-group-card';

    const head = document.createElement('div');
    head.className = 'light-group-head';
    const title = document.createElement('span');
    title.className = 'light-group-title';
    title.textContent = `${group} (${items.length})`;
    head.appendChild(title);

    const gOverride = lightingCtrl.groupOverrides[group];
    const mkBtn = (text, active, cls, onclick) => {
      const b = document.createElement('button');
      b.type = 'button';
      b.className = `tl-btn mini ${cls || ''} ${active ? 'active' : ''}`.trim();
      b.textContent = text;
      b.onclick = onclick;
      return b;
    };

    const gControls = document.createElement('div');
    gControls.style.display = 'flex';
    gControls.style.gap = '3px';
    gControls.style.flexWrap = 'wrap';
    gControls.append(
      mkBtn('ON', gOverride === true, 'accent', () => {
        pushUndo();
        lightingCtrl.setGroupOverride(group, true);
        lightingCtrl.applyPracticalStates(playTime);
        renderLightsPanel();
      }),
      mkBtn('OFF', gOverride === false, '', () => {
        pushUndo();
        lightingCtrl.setGroupOverride(group, false);
        lightingCtrl.applyPracticalStates(playTime);
        renderLightsPanel();
      }),
      mkBtn('Auto', gOverride === null, '', () => {
        pushUndo();
        lightingCtrl.setGroupOverride(group, null);
        lightingCtrl.applyPracticalStates(playTime);
        renderLightsPanel();
      }),
      mkBtn('ON @', false, '', () => {
        pushUndo();
        lightingCtrl.addEvent('group', group, playTime, true);
        lightingCtrl.applyPracticalStates(playTime);
        renderLightsPanel();
      }),
      mkBtn('OFF @', false, '', () => {
        pushUndo();
        lightingCtrl.addEvent('group', group, playTime, false);
        lightingCtrl.applyPracticalStates(playTime);
        renderLightsPanel();
      })
    );
    head.appendChild(gControls);
    card.appendChild(head);

    if (items.length === 0) {
      const empty = document.createElement('div');
      empty.className = 'tl-time';
      empty.textContent = 'No fixtures in workspace.';
      card.appendChild(empty);
    } else {
      items.slice(0, 24).forEach((p) => {
        const eff = lightingCtrl.getEffectiveState(p, playTime);
        const ov = lightingCtrl.lightOverrides.get(p.id) || {};
        const wrap = document.createElement('div');
        wrap.className = 'light-row-wrap';
        wrap.style.borderBottom = '1px solid rgba(255,255,255,0.06)';
        wrap.style.padding = '3px 0';
        const row = document.createElement('div');
        row.className = 'light-row';
        row.dataset.practicalId = p.id;
        const nm = document.createElement('span');
        nm.className = 'light-row-name';
        nm.title = p.label;
        nm.textContent = p.label;

        const onBtn = mkBtn(ov.on === true ? 'ON' : ov.on === false ? 'OFF' : 'Auto', ov.on !== undefined && ov.on !== null, ov.on === true ? 'accent' : '', () => {
          pushUndo();
          const curOn = ov.on ?? null;
          const next = curOn === null ? true : curOn === true ? false : null;
          lightingCtrl.setLightOverride(p.id, { on: next });
          lightingCtrl.applyPracticalStates(playTime);
          renderLightsPanel();
        });

        const evOn = mkBtn('ON@', false, '', () => {
          pushUndo();
          lightingCtrl.addEvent('light', p.id, playTime, true);
          lightingCtrl.applyPracticalStates(playTime);
          renderLightsPanel();
        });
        const evOff = mkBtn('OFF@', false, '', () => {
          pushUndo();
          lightingCtrl.addEvent('light', p.id, playTime, false);
          lightingCtrl.applyPracticalStates(playTime);
          renderLightsPanel();
        });

        row.append(nm, onBtn, evOn, evOff);
        wrap.appendChild(row);

        // Per-lamp parameter row (Colour, Intensity, Range, Decay, Cone, Cast Shadow)
        if (!p.isWindow) {
          const ctrlRow = document.createElement('div');
          ctrlRow.className = 'light-lamp-controls';
          ctrlRow.style.cssText = 'display:flex;flex-wrap:wrap;gap:4px;align-items:center;padding:2px 2px 2px 6px;font-size:10px;color:#aeb4be;';

          const colIn = document.createElement('input');
          colIn.type = 'color';
          colIn.className = 'lamp-color';
          colIn.title = 'Colour';
          colIn.value = /^#[0-9a-f]{6}$/i.test(eff.color) ? eff.color : '#ffcf8a';
          colIn.style.cssText = 'width:20px;height:18px;padding:0;border:0;background:none;cursor:pointer;';
          colIn.oninput = () => lightingCtrl.setLightOverride(p.id, { color: colIn.value });
          colIn.onchange = () => pushUndo();

          const mkNum = (lbl, cls, val, min, max, step, key) => {
            const lb = document.createElement('label');
            lb.style.cssText = 'display:inline-flex;align-items:center;gap:2px;';
            lb.textContent = lbl;
            const inp = document.createElement('input');
            inp.type = 'number';
            inp.className = cls;
            inp.min = String(min);
            inp.max = String(max);
            inp.step = String(step);
            inp.value = String(val);
            inp.style.cssText = 'width:38px;padding:1px 2px;font-size:10px;background:#1e222a;color:#eef1f6;border:1px solid #3c4352;border-radius:2px;';
            inp.oninput = () => lightingCtrl.setLightOverride(p.id, { [key]: parseFloat(inp.value) });
            inp.onchange = () => {
              lightingCtrl.setLightOverride(p.id, { [key]: parseFloat(inp.value) });
              pushUndo();
            };
            lb.appendChild(inp);
            return lb;
          };

          const shLbl = document.createElement('label');
          shLbl.style.cssText = 'display:inline-flex;align-items:center;gap:2px;cursor:pointer;';
          shLbl.title = 'Cast Shadow (capped at 4 casting practicals)';
          const shChk = document.createElement('input');
          shChk.type = 'checkbox';
          shChk.className = 'lamp-cast-shadow';
          shChk.checked = Boolean(eff.castShadow);
          shChk.onchange = () => {
            pushUndo();
            lightingCtrl.setLightOverride(p.id, { castShadow: shChk.checked });
            renderLightsPanel();
          };
          shLbl.append(shChk, document.createTextNode('Shad'));

          ctrlRow.append(
            colIn,
            mkNum('I', 'lamp-intensity', eff.intensity, 0, 4, 0.1, 'intensity'),
            mkNum('R', 'lamp-range', eff.range, 0, 40, 1, 'range'),
            mkNum('D', 'lamp-decay', eff.decay, 0, 2, 0.1, 'decay'),
            mkNum('°', 'lamp-cone', eff.coneAngle, 0, 80, 1, 'coneAngle'),
            shLbl
          );
          wrap.appendChild(ctrlRow);
        }
        card.appendChild(wrap);
      });
      if (items.length > 24) {
        const more = document.createElement('div');
        more.className = 'tl-time';
        more.textContent = `+${items.length - 24} more fixtures (controlled via group switch)`;
        card.appendChild(more);
      }
    }

    container.appendChild(card);
  });

  // Insert shadow budget readout at top of practicals list
  const budget = document.createElement('div');
  budget.id = 'practical-shadow-budget';
  const used = lightingCtrl.castingShadowCount || 0;
  const req = lightingCtrl.requestedShadowCount || 0;
  budget.className = 'tl-time';
  budget.style.cssText = lightingCtrl.shadowBudgetExceeded
    ? 'color:#f59e0b;font-weight:700;padding:4px 6px;background:rgba(245,158,11,0.12);border:1px solid rgba(245,158,11,0.4);border-radius:4px;margin-bottom:4px;'
    : 'color:#aeb4be;padding:2px 4px;margin-bottom:4px;';
  budget.textContent = lightingCtrl.shadowBudgetExceeded
    ? `shadows ${used} of 4 (budget reached: ${req} requested, extras disabled)`
    : `shadows ${used} of 4`;
  container.prepend(budget);
}

const triggerDayPreset = () => {
  pushUndo();
  currentSky = 'day';
  lightingCtrl.applyDay();
  lightingCtrl.applyPracticalStates(playTime);
  syncLightingReadout();
  renderLightsPanel();
};
const triggerNightPreset = () => {
  pushUndo();
  currentSky = 'night';
  lightingCtrl.applyNight();
  lightingCtrl.applyPracticalStates(playTime);
  syncLightingReadout();
  renderLightsPanel();
};

document.getElementById('btn-preset-day')?.addEventListener('click', triggerDayPreset);
document.getElementById('dock-btn-day')?.addEventListener('click', triggerDayPreset);
document.getElementById('btn-preset-night')?.addEventListener('click', triggerNightPreset);
document.getElementById('dock-btn-night')?.addEventListener('click', triggerNightPreset);

const lightHourSlider = document.getElementById('light-hour-slider');
if (lightHourSlider) {
  lightHourSlider.oninput = () => {
    currentSky = 'auto';
    lightingCtrl.applyHour(parseFloat(lightHourSlider.value));
    lightingCtrl.applyPracticalStates(playTime);
    rebuildSkyEnvironment();
    syncLightingReadout();
  };
  lightHourSlider.onchange = () => {
    pushUndo();
    rebuildSkyEnvironment();
    renderLightsPanel();
  };
}

document.getElementById('btn-rescan-lights')?.addEventListener('click', () => {
  lightingCtrl.scanPracticals();
  lightingCtrl.applyPracticalStates(playTime);
  renderLightsPanel();
  updateDockBadges();
});

document.getElementById('btn-add-light-key')?.addEventListener('click', () => {
  pushUndo();
  lightingCtrl.addLightingKey(playTime, tlEasingSelect?.value || 'linear');
  renderLightsPanel();
});

// Item 17: Exposure EV, Tone Mapping, Ambient, Moon & Linear Fog listeners
const _bindLightCtrl = (id, fn) => {
  const el = document.getElementById(id);
  if (!el) return;
  el.addEventListener('input', () => fn(el.value));
  el.addEventListener('change', () => {
    pushUndo();
    fn(el.value);
    syncLightingReadout();
  });
};
_bindLightCtrl('light-exposure-ev', (v) => lightingCtrl.setExposureEV(parseFloat(v)));
_bindLightCtrl('render-tone-mapping', (v) => lightingCtrl.setToneMapping(v));
_bindLightCtrl('light-ambient-intensity', (v) => lightingCtrl.setAmbient({ intensity: parseFloat(v) }));
_bindLightCtrl('light-ambient-color', (v) => lightingCtrl.setAmbient({ color: v }));
_bindLightCtrl('light-moon-intensity', (v) => lightingCtrl.setMoonIntensity(parseFloat(v)));
_bindLightCtrl('light-fog-density', (v) => lightingCtrl.setFog({ density: parseFloat(v) }));
_bindLightCtrl('light-fog-color', (v) => lightingCtrl.setFog({ color: v }));
_bindLightCtrl('light-fog-start', (v) => lightingCtrl.setFog({ start: parseFloat(v) }));
_bindLightCtrl('light-fog-end', (v) => lightingCtrl.setFog({ end: parseFloat(v) }));
syncLightingReadout();

// Sky & Atmosphere — 10 presets (day, night, sunset, neon + overcast, dawn, golden, storm, foggy, space)
const SKY_PRESETS = {
  sunset: { hor: '#e08952', top: '#3c4678', hemi: '#fed7aa', amb: 0.72, sun: '#fb923c', intensity: 1.7, elev: 12, hour: 18.2, fog: 0.09, expEV: 0.05, practicals: true },
  neon: { hor: '#16092a', top: '#070210', hemi: '#4c1d95', amb: 0.45, sun: '#c084fc', intensity: 0.85, elev: 35, hour: 23.0, fog: 0.03, expEV: 0.25, practicals: true },
  overcast: { hor: '#B9BEC6', top: '#8F97A3', hemi: '#B9BEC6', amb: 0.82, sun: '#DCE0E6', intensity: 1.15, elev: 60, hour: 12.5, fog: 0.02, expEV: Math.log2(1.05), practicals: false },
  dawn: { hor: '#F0A98C', top: '#4A5E8C', hemi: '#F0A98C', amb: 0.65, sun: '#FFC8A0', intensity: 1.35, elev: 10, hour: 6.3, fog: 0.08, expEV: Math.log2(1.12), practicals: 'auto' },
  golden: { hor: '#F2B36B', top: '#5D6FA8', hemi: '#F2B36B', amb: 0.74, sun: '#FFD08A', intensity: 1.9, elev: 16, hour: 17.2, fog: 0.07, expEV: Math.log2(1.08), practicals: false },
  storm: { hor: '#4A4F58', top: '#23262C', hemi: '#4A4F58', amb: 0.46, sun: '#8E99AD', intensity: 0.65, elev: 40, hour: 15.0, fog: 0.03, expEV: Math.log2(1.15), practicals: true },
  foggy: { hor: '#C7CBD1', top: '#A9B0B8', hemi: '#C7CBD1', amb: 0.82, sun: '#E6E9EE', intensity: 0.9, elev: 30, hour: 9.0, fog: 0.42, expEV: Math.log2(1.08), practicals: false },
  space: { hor: '#05060C', top: '#010104', hemi: '#181E38', amb: 0.22, sun: '#DCE8FF', intensity: 0.5, elev: 70, hour: 0.0, fog: 0.0, expEV: Math.log2(1.25), practicals: true }
};

function applySkyPreset(skyKey, { recordKey = false } = {}) {
  if (skyKey === 'day') {
    currentSky = 'day';
    lightingCtrl.applyDay();
    rebuildSkyEnvironment();
    if (recordKey) lightingCtrl.addLightingKey(playTime);
    syncLightingReadout();
    renderLightsPanel();
    return;
  }
  if (skyKey === 'night') {
    currentSky = 'night';
    lightingCtrl.applyNight();
    rebuildSkyEnvironment();
    if (recordKey) lightingCtrl.addLightingKey(playTime);
    syncLightingReadout();
    renderLightsPanel();
    return;
  }
  const s = SKY_PRESETS[skyKey];
  if (!s) return;
  currentSky = skyKey;
  lightingCtrl.mode = skyKey === 'dawn' ? 'auto' : 'day';
  lightingCtrl.hour = s.hour ?? lightingCtrl.hour;
  lightingCtrl._currentSunElevDeg = s.elev;
  const er = THREE.MathUtils.degToRad(Math.max(4, s.elev));
  sunLight.position.set(Math.cos(er) * 45, Math.sin(er) * 65, Math.cos(er) * 35);
  sunLight.color.set(s.sun);
  sunLight.intensity = s.intensity;
  sunLight.visible = s.intensity > 0;
  if (skyDome?.material?.uniforms) {
    skyDome.material.uniforms.uHorizon.value.set(s.hor);
    skyDome.material.uniforms.uTop.value.set(s.top);
    lightingCtrl.setSkyboxPreset(skyKey, 1.0);
  }
  scene.background = new THREE.Color(s.hor);
  lightingCtrl._lastSkyHorizon = new THREE.Color(s.hor);
  lightingCtrl.setAmbient({ intensity: s.amb, color: s.hemi });
  lightingCtrl.setFog({ density: s.fog, color: null });
  lightingCtrl.setExposureEV(s.expEV);
  const pOn = s.practicals === 'auto' ? s.elev < 4 : Boolean(s.practicals);
  lightingCtrl._currentPracticalsDefaultOn = pOn;
  lightingCtrl._currentWindowEmissive = pOn ? 0.8 : 0.0;
  lightingCtrl._currentNeonEmissive = pOn ? 1.6 : 0.0;
  lightingCtrl.applyPracticalStates(playTime);
  rebuildSkyEnvironment();
  if (recordKey) lightingCtrl.addLightingKey(playTime);
  syncLightingReadout();
  renderLightsPanel();
}

document.querySelectorAll('[data-sky]').forEach((btn) => {
  btn.onclick = () => {
    pushUndo();
    applySkyPreset(btn.dataset.sky, { recordKey: true });
  };
});

// --- Cinematic Shorts Camera Angles & FOV (Bounding-Box Distance Multipliers) ---
function getFocusBounds(useWholeScene = false) {
  const box = new THREE.Box3();
  if (useWholeScene || !selectedObject) {
    if (workspace.children.length > 0) box.setFromObject(workspace);
    else box.set(new THREE.Vector3(-12, 0, -12), new THREE.Vector3(12, 10, 12));
  } else {
    box.setFromObject(selectedObject);
  }
  const center = new THREE.Vector3();
  const size = new THREE.Vector3();
  box.getCenter(center);
  box.getSize(size);
  const radius = Math.max(1.8, size.length() * 0.5);
  return { box, center, size, radius };
}

function setCameraAngle(angleName) {
  detachCameraMount();
  const presets = {
    hero:     { dir: [0.55, 0.28, 0.78],   fov: 50, mult: 1.35, roll: 0 },
    closeup:  { dir: [0.16, 0.08, 0.98],   fov: 42, mult: 0.72, roll: 0, focusHead: true },
    low:      { dir: [0.35, -0.18, 0.92],  fov: 62, mult: 1.25, roll: 0 },
    ots:      { dir: [0.52, 0.25, -0.82],  fov: 50, mult: 1.05, roll: 0 },
    side:     { dir: [0.99, 0.12, 0.08],   fov: 48, mult: 1.45, roll: 0 },
    top:      { dir: [0.0, 0.99, 0.08],    fov: 55, mult: 1.65, roll: 0 },
    citywide: { dir: [0.52, 0.42, 0.74],   fov: 60, mult: 1.15, roll: 0, wholeScene: true },
    dutch:    { dir: [0.55, 0.20, 0.81],   fov: 62, mult: 1.25, roll: 0.20 }
  };
  const p = presets[angleName] || presets.hero;
  const { center, size, radius } = getFocusBounds(!!p.wholeScene);

  // Target head/upper third on Close-Up for R6 rigs so lens is NEVER inside the torso!
  const targetPos = center.clone();
  if (p.focusHead && selectedObject?.userData?.isR6Rig && selectedObject.userData.limbs?.Head) {
    selectedObject.userData.limbs.Head.getWorldPosition(targetPos);
  } else if (p.focusHead) {
    targetPos.y += size.y * 0.25;
  }

  const effRadius = p.focusHead ? Math.max(1.2, size.y * 0.34) : radius;
  const halfFovRad = THREE.MathUtils.degToRad(p.fov * 0.5);
  const aspect = Math.max(0.4, camera.aspect || (9 / 16));
  // Account for narrow 9:16 horizontal FOV so wide objects stay cleanly inside frame!
  const horizHalfFov = Math.atan(Math.tan(halfFovRad) * aspect);
  const limitingSin = Math.sin(Math.min(halfFovRad, horizHalfFov));
  const dist = (effRadius / Math.max(0.2, limitingSin)) * p.mult;

  const dirVec = new THREE.Vector3(...p.dir).normalize();
  const camPos = targetPos.clone().addScaledVector(dirVec, dist);
  if (camPos.y < 1.0) camPos.y = 1.0;

  camTransition = {
    startPos: camera.position.clone(),
    endPos: camPos,
    startTarget: orbit.target.clone(),
    endTarget: targetPos,
    startFov: camera.fov,
    endFov: p.fov,
    startRoll: 0,
    endRoll: p.roll,
    progress: 0
  };

  document.querySelectorAll('.cam-pill[data-cam]').forEach((b) => {
    b.classList.toggle('active', b.dataset.cam === angleName);
  });
  const fovSlider = document.getElementById('cam-fov-slider');
  const fovVal = document.getElementById('cam-fov-val');
  if (fovSlider && fovVal) {
    fovSlider.value = String(p.fov);
    fovVal.textContent = `${p.fov}°`;
  }
}

document.querySelectorAll('[data-cam]').forEach((btn) => {
  btn.onclick = () => setCameraAngle(btn.dataset.cam);
});

document.getElementById('cam-fov-slider').oninput = (e) => {
  const fov = Number(e.target.value);
  camera.fov = fov;
  camera.updateProjectionMatrix();
  document.getElementById('cam-fov-val').textContent = `${fov}°`;
  if (activeShotId) {
    const sh = shotMgr.getAll().find((s) => s.id === activeShotId);
    if (sh) {
      shotMgr.updateShot(sh.id, { fov });
      renderShotThumbnail(sh);
      renderShotsList();
    }
  }
};

document.getElementById('btn-toggle-grid').onclick = () => {
  gridHelper.visible = !gridHelper.visible;
};
document.getElementById('btn-cam-from-here').onclick = mountCameraOnSelected;
document.getElementById('btn-quick-cam-from-here').onclick = mountCameraOnSelected;
document.getElementById('btn-reset-cam').onclick = () => setCameraAngle('hero');

document.getElementById('btn-duplicate').onclick = duplicateSelected;
document.getElementById('btn-delete').onclick = () => deleteObject(selectedObject);

// True 9:16 Viewport Toggle (9:16 is the DEFAULT so preview matches 1080x1920 export pixel-for-pixel!)
let wideViewport = false;
const shortsOverlayEl = document.getElementById('shorts-overlay');
const btnShortsMode = document.getElementById('btn-shorts-mode');
if (shortsOverlayEl) shortsOverlayEl.classList.remove('hidden');
if (btnShortsMode) {
  btnShortsMode.classList.add('active');
  btnShortsMode.textContent = '9:16 Viewport';
  btnShortsMode.onclick = (e) => {
    wideViewport = !wideViewport;
    shortsMode = !wideViewport;
    wrapper.classList.toggle('wide-view', wideViewport);
    e.currentTarget.classList.toggle('active', !wideViewport);
    e.currentTarget.textContent = wideViewport ? 'Wide Viewport' : '9:16 Viewport';
    if (shortsOverlayEl) shortsOverlayEl.classList.toggle('hidden', wideViewport);
    handleResize();
    updateCaptionPreview(playTime);
  };
}
shortsMode = true;

// --- Fixed-Step 1080x1920 @ 30fps Video Export (WebCodecs MP4 + Offline Audio + Eased Shot Moves + Captions) ---
const btnRecord = document.getElementById('btn-record-video');
const recHud = document.getElementById('hud-rec');

btnRecord.onclick = async () => {
  if (!recorder.isRecording) {
    setPlayState(false);

    const exportRangeDur = _overrideExportDuration;
    _overrideExportDuration = null;
    const duration = exportRangeDur !== null ? exportRangeDur : animator.duration;
    const hasShots = shotMgr.getAll().length > 0;
    const savedSelVis = selectionBox.visible;
    const savedTransformVis = transform.getHelper().visible;
    const savedCapPreviewDisplay = document.getElementById('caption-preview-layer').style.display;
    const totalFrames = Math.max(1, Math.round(duration * 30));

    // Item 3: Never silently drop imported audio clips on export
    const includeAudioChk = document.getElementById('rec-include-audio-chk');
    let includeAudio = includeAudioChk ? includeAudioChk.checked : true;
    const audioClipCount = audioMgr.clips?.length || 0;
    if (!includeAudio && audioClipCount > 0) {
      const dropOk = window.confirm(
        `Export Audio is OFF, so ${audioClipCount} audio clip(s) (Voice/Effects/Music) will be DROPPED from this export.\n\nClick OK to export SILENT video, or Cancel to turn Export Audio back on.`
      );
      if (!dropOk) {
        if (includeAudioChk) includeAudioChk.checked = true;
        includeAudio = true;
      }
    }

    btnRecord.classList.add('recording');
    btnRecord.textContent = '⏹ Cancel Export';
    recHud.classList.remove('hidden');
    recHud.textContent = exportRangeDur !== null ? `● Exporting 0–${duration}s range...` : `● Preparing audio...`;
    specBadge.textContent = `Rendering 0/${totalFrames}f @ 30fps`;

    // Render all 3 audio tracks + voice-triggered music ducking offline at 48kHz stereo (unless Export Audio is unchecked)
    let offlineAudioBuffer = null;
    if (includeAudio) {
      try {
        offlineAudioBuffer = await audioMgr.renderOffline(duration, 48000);
      } catch (err) {
        console.warn('Offline audio render skipped:', err);
      }
    } else {
      recHud.textContent = `● Preparing silent H.264 MP4...`;
    }

    playTime = 0;
    scrubber.value = '0';

    await recorder.start({
      duration,
      audioBuffer: offlineAudioBuffer,
      cameraSource: camera,
      renderFrame: renderWithPost,
      beforeRender: () => {
        selectionBox.visible = false;
        transform.getHelper().visible = false;
        document.getElementById('caption-preview-layer').style.display = 'none';
      },
      afterRender: () => {
        selectionBox.visible = savedSelVis && !!selectedObject;
        transform.getHelper().visible = savedTransformVis;
        document.getElementById('caption-preview-layer').style.display = savedCapPreviewDisplay;
        handleResize();
        btnRecord.classList.remove('recording');
        btnRecord.textContent = '⏺ Record Video';
        recHud.classList.add('hidden');
      },
      prepareFrame: (t, recordCamera) => {
        playTime = t;
        scrubber.value = String(t);
        timeReadout.textContent = `${t.toFixed(2)}s / ${duration.toFixed(2)}s`;

        evaluateSceneAt(t);

        if (hasShots) {
          const { shot: activeShot, prevShot } = shotMgr.getShotContextAtTime(t);
          if (activeShot) {
            shotMgr.applyShotToCamera(activeShot, recordCamera, null, resolveObjectByRef, prevShot, t, 30);
            recordCamera.aspect = 1080 / 1920;
            recordCamera.updateProjectionMatrix();
            updateShotHud(activeShot);
          } else if (cameraMount) {
            applyMountedCamera(recordCamera, null);
          } else {
            recordCamera.position.copy(camera.position);
            recordCamera.quaternion.copy(camera.quaternion);
            recordCamera.fov = camera.fov;
            recordCamera.aspect = 1080 / 1920;
            recordCamera.updateProjectionMatrix();
          }
        } else if (cameraMount) {
          applyMountedCamera(recordCamera, null);
        } else {
          recordCamera.position.copy(camera.position);
          recordCamera.quaternion.copy(camera.quaternion);
          recordCamera.fov = camera.fov;
          recordCamera.aspect = 1080 / 1920;
          recordCamera.updateProjectionMatrix();
        }

        updateConstantScreenBubbles(recordCamera);

        return {
          captionWord: captionMgr.getActiveWord(t)
        };
      },
      onTick: (sec, total, frameIdx, frameTotal) => {
        const pct = Math.round((frameIdx / frameTotal) * 100);
        recHud.textContent = `● RENDER 1080×1920 · ${frameIdx}/${frameTotal}f (${pct}%)`;
        specBadge.textContent = `Exporting ${sec.toFixed(1)}s / ${total.toFixed(1)}s · 30fps`;
      },
      onStop: ({ ext, sizeBytes, frameCount, fps, measuredMbps }) => {
        const mbNum = sizeBytes / (1024 * 1024);
        const mb = mbNum.toFixed(2);
        const mbps = measuredMbps.toFixed(2);
        const warn = mbNum > 200 ? ' ⚠ >200MB' : '';
        lastExportBadgeText = `Saved .${ext} · ${mb} MB · ${mbps} Mbps · ${frameCount}f @ ${fps}fps${warn}`;
        specBadge.textContent = lastExportBadgeText;
        specBadge.title = `Measured output: ${mb} MB, ${frameCount} frames, ${(frameCount / fps).toFixed(2)}s, ${mbps} Mbps`;
        const saveAgainBtn = document.getElementById('btn-save-again');
        if (saveAgainBtn && recorder.lastResult) saveAgainBtn.classList.remove('hidden');
      }
    });
  } else {
    recorder.stop();
  }
};

document.getElementById('btn-save-again')?.addEventListener('click', () => {
  recorder.saveResult();
});

// --- Save / Load Place (v3 format: units: 'studs', clothing & hair dataURLs, filename-only audio refs) ---
document.getElementById('btn-export-json').onclick = async () => {
  const payload = captureSnapshot();
  const blob = new Blob([JSON.stringify(payload, null, 2)], { type: 'application/json' });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = 'roblox-place.json';
  a.click();
  setTimeout(() => URL.revokeObjectURL(url), 3000);
  clearDirty();
  await clearAutosave();
};

document.getElementById('btn-import-json').onclick = () => document.getElementById('file-import-json').click();
document.getElementById('file-import-json').onchange = async (e) => {
  const file = e.target.files?.[0];
  e.target.value = '';
  if (!file) return;
  try {
    const data = JSON.parse(await file.text());
    pushUndo();
    await applySnapshot(data, { decodeAudio: true });
    clearDirty();
    await clearAutosave();
  } catch (err) {
    alert(`Failed to load place file: ${err.message || err}`);
  }
};

// --- 30-Second IndexedDB Autosave & Reload Recovery Banner (NEVER shown on clean first load!) ---
function scheduleIdleWork(fn) {
  if (typeof requestIdleCallback === 'function') {
    requestIdleCallback(fn, { timeout: 2000 });
  } else {
    setTimeout(fn, 0);
  }
}

setInterval(() => {
  if (isDirty && !isPlaying && !recorder.isRecording) {
    scheduleIdleWork(() => {
      if (isDirty && !isPlaying && !recorder.isRecording) {
        saveAutosave(captureSnapshot());
      }
    });
  }
}, 30_000);

window.addEventListener('visibilitychange', () => {
  if (document.visibilityState === 'hidden' && isDirty && !recorder.isRecording) {
    scheduleIdleWork(() => saveAutosave(captureSnapshot()));
  }
});

// Load scene from URL query parameter (?scene=<url> or ?place=<url>) if provided
async function tryLoadSceneFromUrl() {
  const params = new URLSearchParams(window.location.search);
  const sceneUrl = params.get('scene') || params.get('place');
  if (!sceneUrl) return false;
  try {
    const resp = await fetch(sceneUrl);
    if (!resp.ok) throw new Error(`HTTP ${resp.status}`);
    const data = await resp.json();
    await applySnapshot(data, { decodeAudio: true });
    clearDirty();
    return true;
  } catch (err) {
    console.error('Failed to load scene from URL:', sceneUrl, err);
    alert(`Could not load scene from link: ${err.message || err}`);
    return false;
  }
}

async function checkAutosaveOnBoot() {
  const loadedFromUrl = await tryLoadSceneFromUrl();
  if (loadedFromUrl) return;

  const meta = getAutosaveMeta();
  if (!meta || !meta.savedAt) return;
  const saved = await loadAutosave();
  if (!saved || !saved.snapshot || !Array.isArray(saved.snapshot.items) || saved.snapshot.items.length === 0) {
    await clearAutosave();
    return;
  }
  const banner = document.getElementById('autosave-banner');
  const txt = document.getElementById('autosave-banner-text');
  const restoreBtn = document.getElementById('btn-autosave-restore');
  const dismissBtn = document.getElementById('btn-autosave-dismiss');
  if (!banner || !txt || !restoreBtn || !dismissBtn) return;

  const d = new Date(saved.savedAt);
  const hh = String(d.getHours()).padStart(2, '0');
  const mm = String(d.getMinutes()).padStart(2, '0');
  const snap = saved.snapshot;
  const nObj = Array.isArray(snap.items) ? snap.items.length : 0;
  const nShots = Array.isArray(snap.shots?.shots) ? snap.shots.shots.length : (Array.isArray(snap.shots) ? snap.shots.length : 0);
  const nAudio = Array.isArray(snap.audio?.clips) ? snap.audio.clips.length : 0;
  const nLight = Array.isArray(snap.lighting?.lightingTrack) ? snap.lighting.lightingTrack.length : 0;
  txt.textContent = `Autosave from ${hh}:${mm}, ${nObj} objects, ${nShots} shots, ${nAudio} audio clips, ${nLight} lighting keys`;
  banner.classList.remove('hidden');

  restoreBtn.onclick = async () => {
    await applySnapshot(saved.snapshot, { decodeAudio: true });
    markDirty();
    banner.classList.add('hidden');
  };
  dismissBtn.onclick = async () => {
    await clearAutosave();
    banner.classList.add('hidden');
  };
}

// --- Keyboard Shortcuts ---
window.addEventListener('keydown', (e) => {
  const tag = e.target.tagName;
  const k = e.key.toLowerCase();
  const isUndoRedo = (e.ctrlKey || e.metaKey) && (k === 'z' || k === 'y');
  if ((tag === 'INPUT' && !(isUndoRedo && e.target.type === 'checkbox')) || tag === 'SELECT' || tag === 'TEXTAREA') return;

  if ((e.ctrlKey || e.metaKey) && k === 'z' && !e.shiftKey) {
    e.preventDefault();
    performUndo();
  } else if ((e.ctrlKey || e.metaKey) && (k === 'y' || (k === 'z' && e.shiftKey))) {
    e.preventDefault();
    performRedo();
  } else if ((e.ctrlKey || e.metaKey) && k === 'd') {
    e.preventDefault();
    duplicateSelected();
  } else if (k === 'q') setTool('select');
  else if (k === 'w') setTool('move');
  else if (k === 'e') setTool('rotate');
  else if (k === 'r') setTool('scale');
  else if (k === 'delete' || k === 'backspace') {
    if (selectedKeyIndex >= 0 && (e.shiftKey || lastFocusArea === 'timeline')) {
      deleteSelectedKeyAction();
    } else {
      deleteObject(selectedObject);
    }
  } else if (k === ' ') {
    e.preventDefault();
    togglePlay();
  } else {
    const camKeys = { '1': 'hero', '2': 'closeup', '3': 'low', '4': 'ots', '5': 'side', '6': 'top', '7': 'citywide', '8': 'dutch' };
    if (camKeys[k]) setCameraAngle(camKeys[k]);
  }
});

// --- Build Starter Trending Shorts City Scene ---
function initStarterScene() {
  const city = buildPremadeCity();
  const noob = createR6Rig('Noob', [-2.5, 1.2, 12]);
  noob.userData.activeAnim = 'wave';
  const bacon = createR6Rig('Bacon', [2.5, 1.2, 12]);
  bacon.userData.activeAnim = 'dance';
  const bubble = createTextBubble('WAIT FOR THE END! 😱', [-2.5, 7.5, 12]);

  [city, noob, bacon, bubble].forEach((o) => {
    ensurePlaceId(o);
    workspace.add(o);
  });

  camera.position.set(16, 13, 28);
  orbit.target.set(0, 3, 2);

  syncDurationUI();
  lightingCtrl.scanPracticals();
  lightingCtrl.applyDay();
  syncLightingReadout();
  renderExplorer();
  renderShotsList();
  renderLightsPanel();
  renderAudioPanel();
  renderCaptionsList();
  updateDockBadges();
  selectObject(bacon);
  updateUndoButtons();
  clearDirty();
}
initStarterScene();
checkAutosaveOnBoot();

function applyShadowSettings() {
  const q = shadowSettings.quality;
  const enabled = q !== 'Off';
  renderer.shadowMap.enabled = enabled;
  sunLight.castShadow = enabled;
  const radius = 0.2 + shadowSettings.softness * 6.0;
  if (enabled) {
    const mapSize = Math.min(renderer.capabilities?.maxTextureSize || 4096, Number(q) || 2048);
    if (sunLight.shadow.mapSize.x !== mapSize || sunLight.shadow.mapSize.y !== mapSize) {
      sunLight.shadow.mapSize.set(mapSize, mapSize);
      if (sunLight.shadow.map) {
        sunLight.shadow.map.dispose();
        sunLight.shadow.map = null;
      }
    }
    sunLight.shadow.radius = radius;
    sunLight.shadow.bias = shadowSettings.bias;
    sunLight.shadow.normalBias = shadowSettings.normalBias;
  }
  lightingCtrl.shadowSettings = shadowSettings;
  for (const p of lightingCtrl.practicals || []) {
    if (p.pointLight?.shadow) {
      p.pointLight.shadow.radius = radius;
      p.pointLight.shadow.bias = shadowSettings.bias;
      p.pointLight.shadow.normalBias = shadowSettings.normalBias;
    }
    if (p.poolLight?.shadow) {
      p.poolLight.shadow.radius = radius;
      p.poolLight.shadow.bias = shadowSettings.bias;
      p.poolLight.shadow.normalBias = shadowSettings.normalBias;
    }
  }
  const sq = document.getElementById('shadow-quality-select');
  const ss = document.getElementById('shadow-softness-input');
  const sb = document.getElementById('shadow-bias-input');
  const snb = document.getElementById('shadow-normal-bias-input');
  if (sq) sq.value = shadowSettings.quality;
  if (ss) ss.value = String(shadowSettings.softness);
  if (sb) sb.value = String(shadowSettings.bias);
  if (snb) snb.value = String(shadowSettings.normalBias);
}
applyShadowSettings();

const _bindShadowCtrl = (id, fn) => {
  const el = document.getElementById(id);
  if (!el) return;
  el.addEventListener('input', () => { fn(el.value); applyShadowSettings(); });
  el.addEventListener('change', () => { pushUndo(); fn(el.value); applyShadowSettings(); });
};
_bindShadowCtrl('shadow-quality-select', (v) => { shadowSettings.quality = v; });
_bindShadowCtrl('shadow-softness-input', (v) => { shadowSettings.softness = Math.max(0, Math.min(1, parseFloat(v) || 0)); });
_bindShadowCtrl('shadow-bias-input', (v) => { shadowSettings.bias = Math.max(-0.01, Math.min(0.01, parseFloat(v) || 0)); });
_bindShadowCtrl('shadow-normal-bias-input', (v) => { shadowSettings.normalBias = Math.max(0, Math.min(0.2, parseFloat(v) || 0)); });

function syncBloomUI() {
  const en = document.getElementById('bloom-enabled-chk');
  const th = document.getElementById('bloom-threshold-input');
  const st = document.getElementById('bloom-strength-input');
  const rd = document.getElementById('bloom-radius-input');
  if (en) en.checked = Boolean(bloomSettings.enabled);
  if (th) th.value = String(bloomSettings.threshold);
  if (st) st.value = String(bloomSettings.strength);
  if (rd) rd.value = String(bloomSettings.radius);
}
syncBloomUI();
const _bloomChk = document.getElementById('bloom-enabled-chk');
if (_bloomChk) _bloomChk.onchange = () => { pushUndo(); bloomSettings.enabled = _bloomChk.checked; };
const _bindBloomNum = (id, key, min, max) => {
  const el = document.getElementById(id);
  if (!el) return;
  el.addEventListener('input', () => {
    bloomSettings[key] = Math.max(min, Math.min(max, parseFloat(el.value) || 0));
  });
  el.addEventListener('change', () => {
    pushUndo();
    bloomSettings[key] = Math.max(min, Math.min(max, parseFloat(el.value) || 0));
  });
};
_bindBloomNum('bloom-threshold-input', 'threshold', 0, 4);
_bindBloomNum('bloom-strength-input', 'strength', 0, 3);
_bindBloomNum('bloom-radius-input', 'radius', 0, 1);

function syncAoUI() {
  const en = document.getElementById('ao-enabled-chk');
  const st = document.getElementById('ao-strength-input');
  const rd = document.getElementById('ao-radius-input');
  if (en) en.checked = Boolean(aoSettings.enabled);
  if (st) st.value = String(aoSettings.strength);
  if (rd) rd.value = String(aoSettings.radius);
}
syncAoUI();
const _aoChk = document.getElementById('ao-enabled-chk');
if (_aoChk) _aoChk.onchange = () => { pushUndo(); aoSettings.enabled = _aoChk.checked; };
const _bindAoNum = (id, key, min, max) => {
  const el = document.getElementById(id);
  if (!el) return;
  el.addEventListener('input', () => {
    aoSettings[key] = Math.max(min, Math.min(max, parseFloat(el.value) || 0));
  });
  el.addEventListener('change', () => {
    pushUndo();
    aoSettings[key] = Math.max(min, Math.min(max, parseFloat(el.value) || 0));
  });
};
_bindAoNum('ao-strength-input', 'strength', 0, 2);
_bindAoNum('ao-radius-input', 'radius', 0, 4);

function syncEnvUI() {
  const el = document.getElementById('env-intensity-input');
  if (el) el.value = String(envSettings.intensity);
  scene.environmentIntensity = Math.max(0, Math.min(3, Number(envSettings.intensity ?? 1.0)));
}
syncEnvUI();
const _envInp = document.getElementById('env-intensity-input');
if (_envInp) {
  _envInp.addEventListener('input', () => {
    envSettings.intensity = Math.max(0, Math.min(3, parseFloat(_envInp.value) || 0));
    scene.environmentIntensity = envSettings.intensity;
  });
  _envInp.addEventListener('change', () => {
    pushUndo();
    envSettings.intensity = Math.max(0, Math.min(3, parseFloat(_envInp.value) || 0));
    scene.environmentIntensity = envSettings.intensity;
  });
}
rebuildSkyEnvironment();

const renderResSel = document.getElementById('render-resolution-select');
if (renderResSel) {
  renderResSel.value = renderResolution;
  renderResSel.onchange = () => {
    pushUndo();
    renderResolution = renderResSel.value;
    handleResize();
  };
}

// Item 30: Crowd Scatter (Model tab)
const crowdScatterBtn = document.getElementById('btn-crowd-scatter');
if (crowdScatterBtn) {
  crowdScatterBtn.onclick = () => {
    const count = Math.max(2, Math.min(40, Math.round(Number(document.getElementById('crowd-count-input')?.value) || 10)));
    const radius = Math.max(2, Math.min(40, Number(document.getElementById('crowd-radius-input')?.value) || 10));
    let seed = (Math.round(Number(document.getElementById('crowd-seed-input')?.value) || 1) >>> 0) || 1;
    const rnd = () => { seed = (Math.imul(seed, 1664525) + 1013904223) >>> 0; return seed / 4294967296; };
    const variants = ['idleA', 'idleB', 'idleC'];
    const presets = ['Noob', 'Bacon', 'Dummy', 'Girl'];
    pushUndo();
    for (let i = 0; i < count; i++) {
      const ang = rnd() * Math.PI * 2;
      const dist = Math.sqrt(rnd()) * radius;
      const px = Math.round((Math.cos(ang) * dist) * 20) / 20;
      const pz = Math.round((Math.sin(ang) * dist) * 20) / 20;
      const preset = presets[Math.floor(rnd() * presets.length)];
      const rig = createR6Rig(preset, [px, 0, pz]);
      rig.name = `Crowd_${i + 1}_${preset}`;
      rig.rotation.y = rnd() * Math.PI * 2;
      rig.userData.activeAnim = variants[Math.floor(rnd() * variants.length)];
      ensurePlaceId(rig);
      workspace.add(rig);
    }
    renderExplorer();
    updateDockBadges();
    markDirty();
  };
}

// Item 31: Foot IK Plant / Release buttons on Timeline subbar
const _getSelectedRigAndFoot = () => {
  if (!selectedObject) return { rig: null, footName: 'LeftFoot' };
  if (selectedObject.userData?.isRobloxLimb && selectedObject.userData?.parentRig) {
    const fn = selectedObject.name === 'RightLeg' ? 'RightFoot' : 'LeftFoot';
    return { rig: selectedObject.userData.parentRig, footName: fn };
  }
  if (selectedObject.userData?.isR6Rig) {
    return { rig: selectedObject, footName: 'LeftFoot' };
  }
  return { rig: null, footName: 'LeftFoot' };
};
const _setFootPin = (pinned) => {
  const { rig, footName } = _getSelectedRigAndFoot();
  if (!rig) return;
  const target = rig.userData.footTargets?.[footName];
  if (!target) return;
  pushUndo();
  rig.updateMatrixWorld(true);
  const wp = new THREE.Vector3();
  target.getWorldPosition(wp);
  const cur = structuredClone(animator.getActiveRigExtras(rig, playTime).footIK || {
    LeftFoot: { pinned: false, pos: [0, 0, 0] },
    RightFoot: { pinned: false, pos: [0, 0, 0] }
  });
  cur[footName] = { pinned, pos: [Number(wp.x.toFixed(3)), Number(wp.y.toFixed(3)), Number(wp.z.toFixed(3))] };
  rig.userData.activeAnim = 'custom';
  animator.addKeyframe(rig, playTime, { easing: 'linear', animState: 'custom', footIK: cur });
  renderTimelineBar();
  markDirty();
};
const footPlantBtn = document.getElementById('btn-foot-plant');
if (footPlantBtn) footPlantBtn.onclick = () => _setFootPin(true);
const footRelBtn = document.getElementById('btn-foot-release');
if (footRelBtn) footRelBtn.onclick = () => _setFootPin(false);

// --- Resize & Render Loop ---
function handleResize() {
  if (recorder.isRecording) return; // keep renderer locked at native 1080x1920 while recording!
  const canvasEl = renderer.domElement;
  let w = canvasEl.clientWidth;
  let h = canvasEl.clientHeight;
  if (w <= 0 || h <= 0) {
    h = wrapper.clientHeight;
    w = wideViewport ? wrapper.clientWidth : Math.round(h * (9 / 16));
  }
  if (!wideViewport && wrapper.clientWidth > 0 && wrapper.clientHeight > 0) {
    const maxH = wrapper.clientHeight;
    const maxW = wrapper.clientWidth;
    if (maxH * (9 / 16) <= maxW) {
      h = maxH;
      w = Math.round(maxH * (9 / 16));
    } else {
      w = maxW;
      h = Math.round(maxW * (16 / 9));
    }
  }
  if (w > 0 && h > 0) {
    const maxTex = Math.min(4096, renderer.capabilities?.maxTextureSize || 4096);
    const desiredW = renderResolution === 'Auto' ? Math.max(1080, Math.round(w)) : (Number(renderResolution) || 1080);
    const bufW = Math.min(maxTex, Math.max(1, Math.round(desiredW)));
    const bufH = wideViewport
      ? Math.min(maxTex, Math.max(1, Math.round(bufW * (h / w))))
      : Math.min(maxTex, Math.round(bufW * (16 / 9)));
    camera.aspect = wideViewport ? (w / h) : (bufW / bufH);
    camera.updateProjectionMatrix();
    renderer.setPixelRatio(Math.min(2, window.devicePixelRatio || 1));
    renderer.setSize(w, h, false);
    // Explicitly size preview buffer (export stays fixed 1080x1920)
    renderer.setPixelRatio(1);
    renderer.setSize(bufW, bufH, false);
  }
}
window.addEventListener('resize', handleResize);
new ResizeObserver(handleResize).observe(wrapper);
handleResize();

let lastTime = performance.now();
function animate(now) {
  requestAnimationFrame(animate);
  const dt = Math.min(0.05, (now - lastTime) / 1000);
  lastTime = now;

  if (!recorder.isRecording) {
    if (isPlaying) {
      playTime += dt;
      if (playTime > animator.duration) {
        if (document.getElementById('tl-loop-chk').checked) {
          playTime = 0;
          audioMgr.playFrom(0, animator.duration);
        } else {
          playTime = animator.duration;
          setPlayState(false);
        }
      }
      scrubber.value = String(playTime);
      updatePlaybackFrame();
    } else if (cameraMount) {
      applyMountedCamera(camera, orbit.target);
      if (selectedObject) selectionBox.update();
    } else if (selectedObject) {
      selectionBox.update();
    }

    if (camTransition) {
      camTransition.progress = Math.min(1, camTransition.progress + dt * 3.5);
      const t = camTransition.progress;
      const ease = t * t * (3 - 2 * t);
      camera.position.lerpVectors(camTransition.startPos, camTransition.endPos, ease);
      orbit.target.lerpVectors(camTransition.startTarget, camTransition.endTarget, ease);
      camera.fov = THREE.MathUtils.lerp(camTransition.startFov, camTransition.endFov, ease);
      camera.updateProjectionMatrix();
      orbit.update();
      if (camTransition.endRoll !== 0) {
        camera.rotateZ(camTransition.endRoll * ease);
      }
      if (t >= 1) camTransition = null;
    } else if (!cameraMount) {
      orbit.update();
    }

    updateConstantScreenBubbles(camera);
    updatePivotMarker();
    renderWithPost(camera, renderer.domElement.width, renderer.domElement.height);
  }
}
requestAnimationFrame(animate);
