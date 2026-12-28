import * as THREE from 'three';
import { OrbitControls } from 'three/examples/jsm/controls/OrbitControls.js';
import { TransformControls } from 'three/examples/jsm/controls/TransformControls.js';
import { BRICK_COLORS, createStudTexture, createTextBubbleTexture } from './textures.js';
import { createRobloxPart, createRobloxMaterial, createTextBubble } from './parts.js';
import { createR6Rig, applyR6PresetAnimation, setRigFace } from './rigs.js';
import { spawnPresetKit } from './presets.js';
import { buildPremadeCity } from './city.js';
import { KeyframeAnimator } from './animator.js';
import { ShortsVideoRecorder } from './recorder.js';

// --- Scene & Renderer Setup ---
const canvas = document.getElementById('studio-canvas');
const wrapper = document.getElementById('viewport-wrapper');

const renderer = new THREE.WebGLRenderer({
  canvas,
  antialias: true,
  preserveDrawingBuffer: true
});
renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
renderer.shadowMap.enabled = true;
renderer.shadowMap.type = THREE.PCFSoftShadowMap;

const scene = new THREE.Scene();
scene.background = new THREE.Color('#7ec0ee');
scene.fog = new THREE.Fog('#7ec0ee', 140, 420);

const camera = new THREE.PerspectiveCamera(60, 16 / 9, 0.2, 1000);
camera.position.set(16, 12, 20);

// --- Roblox Studio Lighting ---
const hemiLight = new THREE.HemisphereLight('#ffffff', '#6b7280', 0.85);
scene.add(hemiLight);

const sunLight = new THREE.DirectionalLight('#fff8e7', 1.6);
sunLight.position.set(45, 75, 35);
sunLight.castShadow = true;
sunLight.shadow.mapSize.set(2048, 2048);
sunLight.shadow.camera.near = 5;
sunLight.shadow.camera.far = 220;
const d = 65;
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
// Roblox Studio style: Right-click orbits, Middle-click pans
orbit.mouseButtons = {
  LEFT: null,
  MIDDLE: THREE.MOUSE.PAN,
  RIGHT: THREE.MOUSE.ROTATE
};

const transform = new TransformControls(camera, renderer.domElement);
transform.setSpace('world');
scene.add(transform.getHelper());

transform.addEventListener('dragging-changed', (e) => {
  orbit.enabled = !e.value;
});
transform.addEventListener('objectChange', () => {
  if (selectedObject) {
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

// --- State ---
let selectedObject = null;
let currentTool = 'select';
let studSnap = 1;
let shortsMode = false;
let isPlaying = false;
let playTime = 0;

const animator = new KeyframeAnimator();
const recorder = new ShortsVideoRecorder(canvas);

// --- Selection & Tools ---
const selectionBox = new THREE.BoxHelper(new THREE.Object3D(), 0x00a2ff);
selectionBox.visible = false;
scene.add(selectionBox);

function selectObject(obj) {
  selectedObject = obj || null;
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
  // If Shift is held, select individual limb or child part; otherwise select top-level workspace item
  if (!e.shiftKey) {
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

  const appendNode = (obj, isChild = false) => {
    const row = document.createElement('div');
    row.className = `exp-item${isChild ? ' child' : ''}${selectedObject === obj ? ' selected' : ''}`;

    const left = document.createElement('div');
    left.className = 'exp-left';
    left.innerHTML = `<span>${getIconFor(obj)}</span><span>${obj.name}</span>`;
    row.appendChild(left);

    const actions = document.createElement('div');
    actions.className = 'exp-actions';

    const visBtn = document.createElement('button');
    visBtn.textContent = obj.visible ? '👁' : '🚫';
    visBtn.title = 'Toggle Visibility';
    visBtn.onclick = (e) => {
      e.stopPropagation();
      obj.visible = !obj.visible;
      renderExplorer();
    };
    actions.appendChild(visBtn);

    if (!isChild) {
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

    // Show R6 limbs or Model children when selected or if rig
    if (!isChild && (obj.userData?.isR6Rig || obj.userData?.className === 'Model')) {
      obj.children.forEach((child) => {
        if (child.userData?.isRobloxLimb || child.userData?.isRobloxObject) {
          appendNode(child, true);
        }
      });
    }
  };

  workspace.children.forEach((obj) => appendNode(obj, false));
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

  // Name
  const nameInput = document.createElement('input');
  nameInput.className = 'prop-input';
  nameInput.value = obj.name;
  nameInput.onchange = () => {
    obj.name = nameInput.value || 'Part';
    renderExplorer();
  };
  addRow('Name', nameInput);

  // Position (Studs)
  const posWrap = document.createElement('div');
  posWrap.className = 'prop-vec3';
  ['x', 'y', 'z'].forEach((axis) => {
    const inp = document.createElement('input');
    inp.type = 'number';
    inp.step = '0.5';
    inp.value = obj.position[axis].toFixed(2);
    inp.onchange = () => {
      obj.position[axis] = parseFloat(inp.value) || 0;
      selectionBox.update();
    };
    posWrap.appendChild(inp);
  });
  addRow('Position (Studs)', posWrap);

  // Size (Studs)
  const sizeWrap = document.createElement('div');
  sizeWrap.className = 'prop-vec3';
  ['x', 'y', 'z'].forEach((axis) => {
    const inp = document.createElement('input');
    inp.type = 'number';
    inp.step = '0.5';
    inp.min = '0.1';
    inp.value = obj.scale[axis].toFixed(2);
    inp.onchange = () => {
      obj.scale[axis] = Math.max(0.1, parseFloat(inp.value) || 1);
      selectionBox.update();
    };
    sizeWrap.appendChild(inp);
  });
  addRow('Size (Studs)', sizeWrap);

  // Orientation (Degrees)
  const rotWrap = document.createElement('div');
  rotWrap.className = 'prop-vec3';
  ['x', 'y', 'z'].forEach((axis) => {
    const inp = document.createElement('input');
    inp.type = 'number';
    inp.step = '15';
    inp.value = THREE.MathUtils.radToDeg(obj.rotation[axis]).toFixed(0);
    inp.onchange = () => {
      obj.rotation[axis] = THREE.MathUtils.degToRad(parseFloat(inp.value) || 0);
      selectionBox.update();
    };
    rotWrap.appendChild(inp);
  });
  addRow('Orientation', rotWrap);

  // R6 Rig Animation Preset
  if (obj.userData?.isR6Rig) {
    const animSel = document.createElement('select');
    animSel.className = 'prop-select';
    ['idle', 'walk', 'run', 'jump', 'wave', 'dance', 'ragdoll'].forEach((a) => {
      const opt = document.createElement('option');
      opt.value = a;
      opt.textContent = a.charAt(0).toUpperCase() + a.slice(1);
      if (obj.userData.activeAnim === a) opt.selected = true;
      animSel.appendChild(opt);
    });
    animSel.onchange = () => {
      obj.userData.activeAnim = animSel.value;
      applyR6PresetAnimation(obj, playTime);
    };
    addRow('R6 Animation', animSel);

    const faceSel = document.createElement('select');
    faceSel.className = 'prop-select';
    ['smile', 'shocked', 'angry', 'cool'].forEach((f) => {
      const opt = document.createElement('option');
      opt.value = f;
      opt.textContent = f.charAt(0).toUpperCase() + f.slice(1);
      if (obj.userData.faceType === f) opt.selected = true;
      faceSel.appendChild(opt);
    });
    faceSel.onchange = () => setRigFace(obj, faceSel.value);
    addRow('Face', faceSel);
  }

  // Text Bubble Editor
  if (obj.userData?.shape === 'TextBubble') {
    const txtInp = document.createElement('input');
    txtInp.className = 'prop-input';
    txtInp.value = obj.userData.bubbleText || 'Subscribe!';
    txtInp.oninput = () => {
      obj.userData.bubbleText = txtInp.value;
      obj.material.map = createTextBubbleTexture(txtInp.value);
      obj.material.needsUpdate = true;
    };
    addRow('Bubble Text', txtInp);
  }

  // BrickColor & Material for Mesh Parts
  if (obj.isMesh && obj.userData?.shape !== 'TextBubble') {
    const matSel = document.createElement('select');
    matSel.className = 'prop-select';
    ['Plastic', 'SmoothPlastic', 'Neon', 'Metal', 'Glass'].forEach((m) => {
      const opt = document.createElement('option');
      opt.value = m;
      opt.textContent = m;
      if (obj.userData.materialType === m) opt.selected = true;
      matSel.appendChild(opt);
    });
    matSel.onchange = () => {
      obj.userData.materialType = matSel.value;
      applyMaterialUpdate(obj);
    };
    addRow('Material', matSel);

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
    addRow('Transparency', transInp);

    const palette = document.createElement('div');
    palette.className = 'brick-palette';
    BRICK_COLORS.forEach((bc) => {
      const sw = document.createElement('div');
      sw.className = 'brick-swatch';
      sw.style.background = bc.hex;
      sw.title = bc.name;
      sw.onclick = () => {
        obj.userData.brickColor = bc.hex;
        applyMaterialUpdate(obj);
      };
      palette.appendChild(sw);
    });
    addRow('BrickColor', palette);
  }
}

function applyMaterialUpdate(obj) {
  const color = obj.userData.brickColor || '#A3A2A5';
  const matType = obj.userData.materialType || 'Plastic';
  const trans = obj.userData.transparency ?? 0;
  obj.material = createRobloxMaterial(color, matType, trans, [Math.max(1, obj.scale.x), Math.max(1, obj.scale.z)]);
}

// --- Spawn & Edit Helpers ---
function addToWorkspace(obj) {
  workspace.add(obj);
  selectObject(obj);
}

function deleteObject(obj) {
  if (!obj) return;
  if (obj === selectedObject) selectObject(null);
  obj.parent?.remove(obj);
  renderExplorer();
}

function duplicateSelected() {
  if (!selectedObject || selectedObject.parent !== workspace) return;
  const clone = selectedObject.clone();
  clone.name = `${selectedObject.name}_Copy`;
  clone.position.x += 2;
  workspace.add(clone);
  selectObject(clone);
}

// --- Timeline UI ---
const scrubber = document.getElementById('tl-scrubber');
const timeReadout = document.getElementById('tl-time-readout');
const kfBar = document.getElementById('tl-keyframes-bar');
const tlInfo = document.getElementById('tl-selected-info');

function renderTimelineBar() {
  kfBar.innerHTML = '';
  if (!selectedObject) {
    tlInfo.textContent = 'Select a Part or R6 Rig limb to keyframe';
    return;
  }
  tlInfo.textContent = `Keyframing: ${selectedObject.name}`;
  const keys = animator.getKeyframesFor(selectedObject);
  keys.forEach((k) => {
    const dot = document.createElement('div');
    dot.className = 'kf-diamond';
    dot.style.left = `${(k.time / animator.duration) * 100}%`;
    dot.title = `Keyframe @ ${k.time}s`;
    dot.onclick = () => {
      playTime = k.time;
      scrubber.value = String(playTime);
      updatePlaybackFrame();
    };
    kfBar.appendChild(dot);
  });
}

function updatePlaybackFrame() {
  timeReadout.textContent = `${playTime.toFixed(2)}s / ${animator.duration.toFixed(2)}s`;
  animator.evaluate(playTime);
  workspace.children.forEach((child) => {
    if (child.userData?.isR6Rig) {
      applyR6PresetAnimation(child, playTime);
    }
  });
  if (selectedObject) selectionBox.update();
}

scrubber.addEventListener('input', () => {
  playTime = parseFloat(scrubber.value);
  updatePlaybackFrame();
});

function togglePlay() {
  isPlaying = !isPlaying;
  const btnPlayTop = document.getElementById('btn-play-anim');
  const btnPlayTl = document.getElementById('tl-play');
  btnPlayTop.innerHTML = isPlaying ? '<span class="icon">⏸</span><span>Pause</span>' : '<span class="icon">▶</span><span>Play</span>';
  btnPlayTl.textContent = isPlaying ? '⏸ Pause' : '▶ Play';
}

document.getElementById('btn-play-anim').onclick = togglePlay;
document.getElementById('tl-play').onclick = togglePlay;
document.getElementById('tl-stop').onclick = () => {
  isPlaying = false;
  playTime = 0;
  scrubber.value = '0';
  togglePlay();
  if (isPlaying) togglePlay(); // ensure paused
  updatePlaybackFrame();
};

const addKeyAction = () => {
  if (!selectedObject) return;
  animator.addKeyframe(selectedObject, playTime);
  renderTimelineBar();
};
document.getElementById('tl-add-key').onclick = addKeyAction;
document.getElementById('btn-add-keyframe').onclick = addKeyAction;
document.getElementById('btn-clear-keyframes').onclick = () => {
  if (!selectedObject) return;
  animator.clearFor(selectedObject);
  renderTimelineBar();
};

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
document.getElementById('btn-add-noob').onclick = () => addToWorkspace(createR6Rig('Noob', [0, 0, 0]));
document.getElementById('tb-noob').onclick = () => addToWorkspace(createR6Rig('Noob', [0, 0, 0]));
document.getElementById('btn-add-dummy').onclick = () => addToWorkspace(createR6Rig('Dummy', [3, 0, 0]));
document.getElementById('tb-dummy').onclick = () => addToWorkspace(createR6Rig('Dummy', [3, 0, 0]));
document.getElementById('tb-bacon').onclick = () => addToWorkspace(createR6Rig('Bacon', [-3, 0, 0]));
document.getElementById('btn-add-bubble').onclick = () => addToWorkspace(createTextBubble('Wait what?!', [0, 6.2, 0]));
document.getElementById('tb-bubble').onclick = () => addToWorkspace(createTextBubble('Subscribe!', [0, 6.2, 0]));

// Preset Kits & Premade City
const loadCityAction = () => addToWorkspace(buildPremadeCity());
document.getElementById('btn-load-city').onclick = loadCityAction;
document.getElementById('tb-city').onclick = loadCityAction;

document.querySelectorAll('[data-preset]').forEach((btn) => {
  btn.onclick = () => addToWorkspace(spawnPresetKit(btn.dataset.preset, [0, 0, -6]));
});

// Rig Animation Quick Buttons
document.querySelectorAll('[data-rig-anim]').forEach((btn) => {
  btn.onclick = () => {
    if (selectedObject?.userData?.isR6Rig) {
      selectedObject.userData.activeAnim = btn.dataset.rigAnim;
      applyR6PresetAnimation(selectedObject, playTime);
      renderProperties();
    }
  };
});

// Sky & Camera Presets
const SKY_PRESETS = {
  day: { bg: '#7ec0ee', hemi: '#ffffff', sun: '#fff8e7', intensity: 1.6 },
  sunset: { bg: '#f97316', hemi: '#fed7aa', sun: '#fb923c', intensity: 1.4 },
  night: { bg: '#0f172a', hemi: '#334155', sun: '#93c5fd', intensity: 0.7 },
  neon: { bg: '#090014', hemi: '#4c1d95', sun: '#c084fc', intensity: 0.9 }
};
document.querySelectorAll('[data-sky]').forEach((btn) => {
  btn.onclick = () => {
    const s = SKY_PRESETS[btn.dataset.sky];
    if (!s) return;
    scene.background = new THREE.Color(s.bg);
    scene.fog = new THREE.Fog(s.bg, 140, 420);
    hemiLight.color.set(s.hemi);
    sunLight.color.set(s.sun);
    sunLight.intensity = s.intensity;
  };
});

// --- Cinematic Shorts Camera Angles & FOV ---
let camTransition = null;

function getFocusCenter() {
  if (selectedObject) {
    const box = new THREE.Box3().setFromObject(selectedObject);
    const center = new THREE.Vector3();
    box.getCenter(center);
    return center;
  }
  return new THREE.Vector3(0, 3, 2);
}

function setCameraAngle(angleName) {
  const c = getFocusCenter();
  const presets = {
    hero:     { offset: [12, 8, 16],   fov: 60, roll: 0 },
    closeup:  { offset: [0, 1.4, 5.5], fov: 45, roll: 0 },
    low:      { offset: [4, -1.2, 8],  fov: 70, roll: 0 },
    ots:      { offset: [3.2, 2.2, -5.5], fov: 55, roll: 0 },
    side:     { offset: [14, 1.5, 0],  fov: 55, roll: 0 },
    top:      { offset: [0, 26, 0.05], fov: 60, roll: 0 },
    citywide: { offset: [38, 28, 48],  fov: 65, roll: 0 },
    dutch:    { offset: [7, 2.5, 9],   fov: 75, roll: 0.22 }
  };
  const p = presets[angleName] || presets.hero;
  const targetPos = angleName === 'citywide'
    ? new THREE.Vector3(0, 4, 0)
    : c.clone();
  const camPos = targetPos.clone().add(new THREE.Vector3(...p.offset));
  if (camPos.y < 0.8) camPos.y = 0.8;

  camTransition = {
    startPos: camera.position.clone(),
    endPos: camPos,
    startTarget: orbit.target.clone(),
    endTarget: targetPos,
    startFov: camera.fov,
    endFov: p.fov,
    startRoll: camera.rotation.z,
    endRoll: p.roll,
    progress: 0
  };

  document.querySelectorAll('.cam-pill').forEach((b) => {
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
};

document.getElementById('btn-toggle-grid').onclick = () => {
  gridHelper.visible = !gridHelper.visible;
};
document.getElementById('btn-reset-cam').onclick = () => setCameraAngle('hero');

document.getElementById('btn-duplicate').onclick = duplicateSelected;
document.getElementById('btn-delete').onclick = () => deleteObject(selectedObject);

// Shorts 9:16 Overlay & Video Recorder
document.getElementById('btn-shorts-mode').onclick = (e) => {
  shortsMode = !shortsMode;
  e.currentTarget.classList.toggle('active', shortsMode);
  document.getElementById('shorts-overlay').classList.toggle('hidden', !shortsMode);
};

document.getElementById('btn-record-video').onclick = (e) => {
  const btn = e.currentTarget;
  const recHud = document.getElementById('hud-rec');
  if (!recorder.isRecording) {
    btn.classList.add('recording');
    btn.textContent = '⏹ Stop & Save';
    recHud.classList.remove('hidden');
    recorder.start(shortsMode, (sec) => {
      const s = Math.floor(sec);
      const mm = String(Math.floor(s / 60)).padStart(2, '0');
      const ss = String(s % 60).padStart(2, '0');
      recHud.textContent = `● REC ${mm}:${ss}`;
    });
  } else {
    recorder.stop();
    btn.classList.remove('recording');
    btn.textContent = '⏺ Record Video';
    recHud.classList.add('hidden');
  }
};

// Save / Load Place JSON
document.getElementById('btn-export-json').onclick = () => {
  const items = workspace.children.map((obj) => ({
    name: obj.name,
    className: obj.userData?.className,
    shape: obj.userData?.shape,
    isR6Rig: !!obj.userData?.isR6Rig,
    rigPreset: obj.userData?.rigPreset,
    activeAnim: obj.userData?.activeAnim,
    bubbleText: obj.userData?.bubbleText,
    brickColor: obj.userData?.brickColor,
    materialType: obj.userData?.materialType,
    transparency: obj.userData?.transparency,
    position: obj.position.toArray(),
    rotation: [obj.rotation.x, obj.rotation.y, obj.rotation.z],
    scale: obj.scale.toArray()
  }));
  const blob = new Blob([JSON.stringify({ version: 1, items }, null, 2)], { type: 'application/json' });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = 'roblox-place.json';
  a.click();
  setTimeout(() => URL.revokeObjectURL(url), 3000);
};

document.getElementById('btn-import-json').onclick = () => document.getElementById('file-import-json').click();
document.getElementById('file-import-json').onchange = async (e) => {
  const file = e.target.files?.[0];
  if (!file) return;
  const data = JSON.parse(await file.text());
  selectObject(null);
  while (workspace.children.length > 0) workspace.remove(workspace.children[0]);
  (data.items || []).forEach((it) => {
    let obj;
    if (it.isR6Rig) {
      obj = createR6Rig(it.rigPreset || 'Noob', it.position);
      obj.userData.activeAnim = it.activeAnim || 'idle';
    } else if (it.shape === 'TextBubble') {
      obj = createTextBubble(it.bubbleText || 'Hello!', it.position);
    } else {
      obj = createRobloxPart(it.shape || 'Block', {
        name: it.name,
        size: it.scale,
        color: it.brickColor,
        material: it.materialType,
        transparency: it.transparency,
        position: it.position
      });
    }
    obj.name = it.name;
    obj.rotation.set(it.rotation[0], it.rotation[1], it.rotation[2]);
    workspace.add(obj);
  });
  renderExplorer();
};

// Keyboard Shortcuts
window.addEventListener('keydown', (e) => {
  if (e.target.tagName === 'INPUT' || e.target.tagName === 'SELECT') return;
  const k = e.key.toLowerCase();
  if (k === 'q') setTool('select');
  else if (k === 'w') setTool('move');
  else if (k === 'e') setTool('rotate');
  else if (k === 'r') setTool('scale');
  else if (k === 'delete' || k === 'backspace') deleteObject(selectedObject);
  else if (k === 'd' && (e.ctrlKey || e.metaKey)) {
    e.preventDefault();
    duplicateSelected();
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

  workspace.add(city, noob, bacon, bubble);
  camera.position.set(16, 13, 28);
  orbit.target.set(0, 3, 2);
  renderExplorer();
  selectObject(bacon);
}
initStarterScene();

// --- Resize & Render Loop ---
function handleResize() {
  const w = wrapper.clientWidth;
  const h = wrapper.clientHeight;
  if (w > 0 && h > 0) {
    camera.aspect = w / h;
    camera.updateProjectionMatrix();
    renderer.setSize(w, h, false);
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

  if (isPlaying) {
    playTime += dt;
    if (playTime > animator.duration) {
      if (document.getElementById('tl-loop-chk').checked) {
        playTime = 0;
      } else {
        playTime = animator.duration;
        togglePlay();
      }
    }
    scrubber.value = String(playTime);
    updatePlaybackFrame();
  } else {
    // Keep R6 idle/preset subtly alive only if playing, or update selection box
    if (selectedObject) selectionBox.update();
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
    if (camTransition.endRoll !== 0 || camTransition.startRoll !== 0) {
      camera.rotation.z = THREE.MathUtils.lerp(camTransition.startRoll, camTransition.endRoll, ease);
    }
    if (t >= 1) camTransition = null;
  } else {
    orbit.update();
  }

  renderer.render(scene, camera);
}
requestAnimationFrame(animate);
