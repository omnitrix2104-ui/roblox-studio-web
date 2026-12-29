import * as THREE from 'three';
import { createRobloxPart } from './parts.js';
import { createSignTexture } from './textures.js';

// Official Roblox conversion: 1 m = 3.57 studs (1 stud = 0.28 m)
const M = 3.57;

function signPlate(text, bg, fg, size, pos, rotY = 0) {
  const board = createRobloxPart('Block', {
    name: `Sign_${text}`,
    size,
    color: bg,
    material: 'SmoothPlastic',
    position: pos
  });
  board.rotation.y = rotY;
  // Subtle dark trim border behind sign
  const face = new THREE.Mesh(
    new THREE.PlaneGeometry(0.96, 0.90),
    new THREE.MeshBasicMaterial({ map: createSignTexture(text, bg, fg) })
  );
  face.position.z = 0.52;
  board.add(face);
  board.userData.isPractical = true;
  board.userData.practicalGroup = 'BUILDING';
  board.userData.practicalColor = fg;
  return board;
}

// Detailed framed window (recessed glass + 4-sided raised outer frame + sill + centre mullion)
function addFramedWindow(parent, name, w, h, x, y, z, sideSign = 1) {
  const g = new THREE.Group();
  g.name = name;
  g.position.set(x, y, z);
  g.userData = { isRobloxObject: true, className: 'Model' };

  const frameColor = '#504C47';
  const glass = createRobloxPart('Block', {
    name: `${name}_Glass`,
    size: [0.22, h, w],
    color: '#9CB8D4',
    material: 'Glass',
    transparency: 0.62,
    position: [0, 0, 0]
  });
  glass.userData.isPractical = true;
  glass.userData.practicalGroup = 'BUILDING';
  glass.userData.isWindowPractical = true;
  glass.userData.practicalColor = '#FFE29E';
  g.add(glass);

  const fThick = 0.32;
  const fDepth = 0.42;
  const offset = sideSign * 0.14;
  // Top & bottom sill (sill slightly prouder!)
  g.add(createRobloxPart('Block', { name: 'FrameTop', size: [fDepth, fThick, w + fThick * 2], color: frameColor, material: 'SmoothPlastic', position: [offset, h / 2 + fThick / 2, 0] }));
  g.add(createRobloxPart('Block', { name: 'FrameSill', size: [fDepth + 0.25, fThick + 0.08, w + fThick * 2 + 0.3], color: '#635E58', material: 'SmoothPlastic', position: [offset + sideSign * 0.10, -h / 2 - fThick / 2, 0] }));
  // Left & right jambs
  g.add(createRobloxPart('Block', { name: 'FrameL', size: [fDepth, h, fThick], color: frameColor, material: 'SmoothPlastic', position: [offset, 0, -w / 2 - fThick / 2] }));
  g.add(createRobloxPart('Block', { name: 'FrameR', size: [fDepth, h, fThick], color: frameColor, material: 'SmoothPlastic', position: [offset, 0, w / 2 + fThick / 2] }));
  // Crisp centre mullion bars
  g.add(createRobloxPart('Block', { name: 'MullionV', size: [0.28, h, 0.18], color: frameColor, material: 'SmoothPlastic', position: [sideSign * 0.10, 0, 0] }));
  g.add(createRobloxPart('Block', { name: 'MullionH', size: [0.28, 0.18, w], color: frameColor, material: 'SmoothPlastic', position: [sideSign * 0.10, 0, 0] }));

  parent.add(g);
}

// Detailed framed door (surround trim + accent slab + metal handle + concrete step)
function addFramedDoor(parent, name, wZ, hY, accentColor, x, z, sideSign = 1) {
  const g = new THREE.Group();
  g.name = name;
  g.position.set(x, 0, z);
  g.userData = { isRobloxObject: true, className: 'Model' };

  const frameCol = '#47433E';
  const offset = sideSign * 0.18;
  // Front concrete step
  g.add(createRobloxPart('Block', { name: 'Step', size: [1.8, 0.45, wZ + 1.4], color: '#787570', material: 'SmoothPlastic', position: [sideSign * 0.75, 0.22, 0] }));
  // Door slab (1 accent colour)
  g.add(createRobloxPart('Block', { name: 'DoorSlab', size: [0.28, hY, wZ], color: accentColor, material: 'SmoothPlastic', position: [offset * 0.6, hY / 2 + 0.35, 0] }));
  // Outer 3-sided door frame
  g.add(createRobloxPart('Block', { name: 'DoorTop', size: [0.46, 0.42, wZ + 0.84], color: frameCol, material: 'SmoothPlastic', position: [offset, hY + 0.56, 0] }));
  g.add(createRobloxPart('Block', { name: 'DoorJambL', size: [0.46, hY + 0.4, 0.42], color: frameCol, material: 'SmoothPlastic', position: [offset, hY / 2 + 0.35, -wZ / 2 - 0.21] }));
  g.add(createRobloxPart('Block', { name: 'DoorJambR', size: [0.46, hY + 0.4, 0.42], color: frameCol, material: 'SmoothPlastic', position: [offset, hY / 2 + 0.35, wZ / 2 + 0.21] }));
  // Handle knob
  g.add(createRobloxPart('Block', { name: 'Handle', size: [0.22, 0.28, 0.22], color: '#C9B472', material: 'Metal', position: [offset + sideSign * 0.12, hY * 0.48 + 0.35, wZ * 0.34] }));

  parent.add(g);
}

// Horizontal storey belt courses, base plinth & roof cornice parapet so buildings never look like bare slabs
function addBuildingTrim(parent, w, d, h, floors = 2, trimColor = '#615B54') {
  // Base plinth
  parent.add(createRobloxPart('Block', { name: 'BasePlinth', size: [w + 0.5, 1.1, d + 0.5], color: '#58534E', material: 'SmoothPlastic', position: [0, 0.55, 0] }));
  // Roof parapet cornice
  parent.add(createRobloxPart('Block', { name: 'RoofTrim', size: [w + 0.9, 0.9, d + 0.9], color: trimColor, material: 'SmoothPlastic', position: [0, h + 0.35, 0] }));
  // Storey belt courses
  for (let f = 1; f < floors; f++) {
    const sy = (h / floors) * f;
    parent.add(createRobloxPart('Block', { name: `StoreyLine_${f}`, size: [w + 0.6, 0.55, d + 0.6], color: trimColor, material: 'SmoothPlastic', position: [0, sy, 0] }));
  }
}

// Street lamp at 10.5 studs height so real PointLight(1.2, 12, 2) + SpotLight pool throw one crisp warm pool onto the pavement!
function makeLamp(x, z, rotY = 0, idx = 1) {
  const g = new THREE.Group();
  g.name = `StreetLamp_${idx}`;
  g.position.set(x, 0, z);
  g.rotation.y = rotY;
  g.userData = { isRobloxObject: true, className: 'Model' };

  const poleH = 10.5;
  const base = createRobloxPart('Block', { name: 'Base', size: [1.1, 0.9, 1.1], color: '#3E4147', material: 'Metal', position: [0, 0.45, 0] });
  const pole = createRobloxPart('Cylinder', { name: 'Pole', size: [0.46, poleH, 0.46], color: '#4A4D52', material: 'Metal', position: [0, poleH / 2, 0] });
  const arm = createRobloxPart('Block', { name: 'Arm', size: [0.42, 0.42, 3.0], color: '#4A4D52', material: 'Metal', position: [0, poleH - 0.25, 1.3] });
  const hood = createRobloxPart('Block', { name: 'Hood', size: [1.35, 0.28, 1.8], color: '#36393F', material: 'Metal', position: [0, poleH - 0.42, 2.55] });
  const bulb = createRobloxPart('Block', { name: 'Bulb', size: [1.0, 0.36, 1.35], color: '#B8BDC4', material: 'SmoothPlastic', position: [0, poleH - 0.68, 2.55] });
  bulb.userData.isPractical = true;
  bulb.userData.practicalGroup = 'STREET';
  bulb.userData.practicalColor = '#FFE4A1';
  g.add(base, pole, arm, hood, bulb);
  return g;
}

function makeHydrant(x, z, idx = 1) {
  const g = new THREE.Group();
  g.name = `Hydrant_${idx}`;
  g.position.set(x, 0.25, z);
  g.userData = { isRobloxObject: true, className: 'Model' };
  const body = createRobloxPart('Cylinder', { name: 'Body', size: [1.0, 2.4, 1.0], color: '#B54A42', material: 'SmoothPlastic', position: [0, 1.2, 0] });
  const cap = createRobloxPart('Cylinder', { name: 'Cap', size: [1.2, 0.45, 1.2], color: '#9E3E37', material: 'SmoothPlastic', position: [0, 2.55, 0] });
  g.add(body, cap);
  return g;
}

function makeParkingSign(x, z, idx = 1) {
  const g = new THREE.Group();
  g.name = `ParkingSign_${idx}`;
  g.position.set(x, 0.25, z);
  g.userData = { isRobloxObject: true, className: 'Model' };
  const pole = createRobloxPart('Cylinder', { name: 'Pole', size: [0.22, 7.5, 0.22], color: '#5A5E63', material: 'Metal', position: [0, 3.75, 0] });
  const plate = createRobloxPart('Block', { name: 'Plate', size: [1.6, 2.1, 0.16], color: '#4A76A8', material: 'SmoothPlastic', position: [0, 7.5, 0] });
  g.add(pole, plate);
  return g;
}

function makeBin(x, z, idx = 1) {
  const g = new THREE.Group();
  g.name = `StreetBin_${idx}`;
  g.position.set(x, 0.25, z);
  g.userData = { isRobloxObject: true, className: 'Model' };
  const body = createRobloxPart('Block', { name: 'Body', size: [1.8, 2.8, 1.8], color: '#4F5A4E', material: 'SmoothPlastic', position: [0, 1.4, 0] });
  const lid = createRobloxPart('Block', { name: 'Lid', size: [1.95, 0.35, 1.95], color: '#3E473D', material: 'SmoothPlastic', position: [0, 2.95, 0] });
  g.add(body, lid);
  return g;
}

function makeCar(x, z, bodyColor, idx = 1) {
  const g = new THREE.Group();
  g.name = `ParkedCar_${idx}`;
  g.position.set(x, 0.0, z);
  g.userData = { isRobloxObject: true, className: 'Model' };

  const carL = 4.2 * M; // ~15 studs
  const carW = 1.9 * M; // ~6.8 studs
  const chassis = createRobloxPart('Block', { name: 'Chassis', size: [carW, 2.0, carL], color: bodyColor, material: 'Metal', position: [0, 1.9, 0] });
  const cabin = createRobloxPart('Block', { name: 'Cabin', size: [carW * 0.88, 2.1, carL * 0.50], color: '#9CB8D4', material: 'Glass', transparency: 0.65, position: [0, 3.9, -0.5] });
  const roof = createRobloxPart('Block', { name: 'Roof', size: [carW * 0.90, 0.35, carL * 0.48], color: bodyColor, material: 'Metal', position: [0, 5.05, -0.5] });
  const hlL = createRobloxPart('Block', { name: 'Headlight_L', size: [1.1, 0.6, 0.25], color: '#B8BDC4', material: 'SmoothPlastic', position: [-carW * 0.30, 2.0, carL / 2 + 0.05] });
  const hlR = createRobloxPart('Block', { name: 'Headlight_R', size: [1.1, 0.6, 0.25], color: '#B8BDC4', material: 'SmoothPlastic', position: [carW * 0.30, 2.0, carL / 2 + 0.05] });
  [hlL, hlR].forEach((h) => {
    h.userData.isPractical = true;
    h.userData.practicalGroup = 'VEHICLE';
    h.userData.practicalColor = '#FFF2C2';
  });
  g.add(chassis, cabin, roof, hlL, hlR);

  [[-carW * 0.48, 1.0, carL * 0.3], [carW * 0.48, 1.0, carL * 0.3], [-carW * 0.48, 1.0, -carL * 0.3], [carW * 0.48, 1.0, -carL * 0.3]].forEach((wc, wi) => {
    const wheel = createRobloxPart('Cylinder', { name: `Wheel_${wi + 1}`, size: [2.0, 0.8, 2.0], color: '#1A1B1F', material: 'SmoothPlastic', position: wc });
    wheel.rotation.z = Math.PI / 2;
    g.add(wheel);
  });
  return g;
}

/**
 * Builds the Story Street (60m / 214 studs) with storey belt courses, window frames, door frames,
 * roof cornices, street lamps throwing real pavement pools, and exact furniture counts.
 */
export function buildStoryStreet() {
  const street = new THREE.Group();
  street.name = 'StoryStreet';
  street.userData = { isRobloxObject: true, className: 'Model', isSceneKit: true };

  const roadW = 43;
  const swW = 11;
  const len = 214;

  // Main road + T-junctions at both ends (matte dark grey, catches warm lamp pools cleanly)
  street.add(createRobloxPart('Block', { name: 'Road_Main', size: [roadW, 0.3, len], color: '#45464C', material: 'SmoothPlastic', position: [0, 0.0, 0] }));
  street.add(createRobloxPart('Block', { name: 'Road_TJunc_Far', size: [120, 0.3, roadW], color: '#45464C', material: 'SmoothPlastic', position: [0, 0.0, -len / 2 - roadW / 2 + 1] }));
  street.add(createRobloxPart('Block', { name: 'Road_TJunc_Near', size: [120, 0.3, roadW], color: '#45464C', material: 'SmoothPlastic', position: [0, 0.0, len / 2 + roadW / 2 - 1] }));

  // Subtle dashed centre line
  for (let z = -88; z <= 88; z += 18) {
    street.add(createRobloxPart('Block', { name: `Dash_${z}`, size: [0.6, 0.04, 6.5], color: '#CFCFC8', material: 'SmoothPlastic', position: [0, 0.17, z] }));
  }

  // Sidewalks with raised curb strips (both sides)
  const swLeftX = -roadW / 2 - swW / 2;
  const swRightX = roadW / 2 + swW / 2;
  street.add(createRobloxPart('Block', { name: 'Sidewalk_Left', size: [swW, 0.5, len], color: '#94928D', material: 'SmoothPlastic', position: [swLeftX, 0.05, 0] }));
  street.add(createRobloxPart('Block', { name: 'Sidewalk_Right', size: [swW, 0.5, len], color: '#94928D', material: 'SmoothPlastic', position: [swRightX, 0.05, 0] }));
  street.add(createRobloxPart('Block', { name: 'Curb_Left', size: [0.6, 0.56, len], color: '#A6A49E', material: 'SmoothPlastic', position: [-roadW / 2 - 0.3, 0.08, 0] }));
  street.add(createRobloxPart('Block', { name: 'Curb_Right', size: [0.6, 0.56, len], color: '#A6A49E', material: 'SmoothPlastic', position: [roadW / 2 + 0.3, 0.08, 0] }));

  // Zebra crossing: EXACTLY 8 white bars at far end
  for (let i = 0; i < 8; i++) {
    const x = -roadW / 2 + 3.2 + i * 5.2;
    street.add(createRobloxPart('Block', { name: `ZebraBar_${i + 1}`, size: [3.2, 0.06, 8.0], color: '#F0F0EB', material: 'SmoothPlastic', position: [x, 0.18, -len / 2 + 14] }));
  }

  // --- LEFT SIDE (facing +X onto road) ---
  const leftEdgeX = -roadW / 2 - swW;

  // 1. Corner shop: 2 floors, 3 framed panes, framed door, storey line, parapet, SHOP sign (accent: blue #4674B8)
  {
    const w = 6 * M, d = 8 * M, h = 6 * M;
    const g = new THREE.Group();
    g.name = 'CornerShop';
    g.position.set(leftEdgeX - w / 2, 0.25, 18);
    g.userData = { isRobloxObject: true, className: 'Model' };
    g.add(createRobloxPart('Block', { name: 'Body', size: [w, h, d], color: '#8F8173', material: 'SmoothPlastic', position: [0, h / 2, 0] }));
    addBuildingTrim(g, w, d, h, 2, '#63594F');
    addFramedDoor(g, 'ShopDoor', 3.8, 5.5, '#4674B8', w / 2 + 0.05, 0, 1);
    [-8.8, 8.8].forEach((pz, i) => {
      addFramedWindow(g, `ShopPane_${i + 1}`, 6.4, 6.2, w / 2 + 0.06, 4.9, pz, 1);
    });
    // Transom window above door (completes 3 glass ground-floor panes!)
    addFramedWindow(g, 'ShopPane_3', 4.6, 2.2, w / 2 + 0.06, 7.6, 0, 1);
    // Upper storey windows
    [-8.0, 0, 8.0].forEach((pz, i) => {
      addFramedWindow(g, `ShopUpperWin_${i + 1}`, 4.4, 4.2, w / 2 + 0.06, 15.8, pz, 1);
    });
    g.add(signPlate('SHOP', '#4674B8', '#F0F0EB', [10.5, 2.7, 0.5], [w / 2 + 0.55, 11.4, 0], Math.PI / 2));
    street.add(g);
  }

  // 2. Row house: 2 floors, 1 framed door, 2 framed windows per floor, storey line & parapet (accent: red-brown #9E463F)
  {
    const w = 5 * M, d = 7 * M, h = 5.6 * M;
    const g = new THREE.Group();
    g.name = 'RowHouse';
    g.position.set(leftEdgeX - w / 2, 0.25, -16);
    g.userData = { isRobloxObject: true, className: 'Model' };
    g.add(createRobloxPart('Block', { name: 'Body', size: [w, h, d], color: '#7D6F63', material: 'SmoothPlastic', position: [0, h / 2, 0] }));
    addBuildingTrim(g, w, d, h, 2, '#5A5047');
    addFramedDoor(g, 'RowDoor', 3.6, 5.5, '#9E463F', w / 2 + 0.05, -6.5, 1);
    [[-5.5, 14.5], [5.5, 14.5], [0.2, 5.2], [7.2, 5.2]].forEach(([wz, wy], i) => {
      addFramedWindow(g, `Window_${i + 1}`, 4.4, 4.6, w / 2 + 0.06, wy, wz, 1);
    });
    street.add(g);
  }

  // 3. Empty lot: 6m wide, low brick wall 1.2m at back, weeds as 6 flat cards
  {
    const w = 16, d = 6 * M;
    const g = new THREE.Group();
    g.name = 'EmptyLot';
    g.position.set(leftEdgeX - w / 2, 0.25, -45);
    g.userData = { isRobloxObject: true, className: 'Model' };
    g.add(createRobloxPart('Block', { name: 'Ground', size: [w, 0.2, d], color: '#6E6659', material: 'SmoothPlastic', position: [0, 0.1, 0] }));
    g.add(createRobloxPart('Block', { name: 'BackBrickWall', size: [0.8, 1.2 * M, d], color: '#734233', material: 'SmoothPlastic', position: [-w / 2 + 0.4, 0.6 * M, 0] }));
    g.add(createRobloxPart('Block', { name: 'WallCap', size: [1.05, 0.35, d + 0.2], color: '#8A847A', material: 'SmoothPlastic', position: [-w / 2 + 0.4, 1.2 * M + 0.17, 0] }));
    for (let i = 0; i < 6; i++) {
      g.add(createRobloxPart('Block', { name: `WeedCard_${i + 1}`, size: [0.12, 1.6, 1.3], color: '#5A754E', material: 'SmoothPlastic', position: [-2 + (i % 3) * 3.5, 0.9, -6 + Math.floor(i / 3) * 10] }));
    }
    street.add(g);
  }

  // 4. House: 9x6m, symmetric 30° gable roof, framed door & framed windows, storey belt line (accent: green #4B7A58)
  {
    const w = 6 * M, d = 9 * M, h = 6.4 * M;
    const g = new THREE.Group();
    g.name = 'PitchedHouse';
    g.position.set(leftEdgeX - w / 2, 0.25, -80);
    g.userData = { isRobloxObject: true, className: 'Model' };
    g.add(createRobloxPart('Block', { name: 'Body', size: [w, h, d], color: '#948678', material: 'SmoothPlastic', position: [0, h / 2, 0] }));
    addBuildingTrim(g, w, d, h, 2, '#6A5F55');
    addFramedDoor(g, 'HouseDoor', 3.8, 5.5, '#4B7A58', w / 2 + 0.05, 0, 1);
    const halfW = w / 2 + 0.8;
    const slopeH = Math.tan(Math.PI / 6) * halfW;
    const roofFront = createRobloxPart('Wedge', { name: 'Roof_Front_30deg', size: [d + 1.6, slopeH, halfW], color: '#5E5349', material: 'SmoothPlastic', position: [halfW / 2, h + slopeH / 2 + 0.2, 0] });
    roofFront.rotation.y = Math.PI / 2;
    const roofBack = createRobloxPart('Wedge', { name: 'Roof_Back_30deg', size: [d + 1.6, slopeH, halfW], color: '#5E5349', material: 'SmoothPlastic', position: [-halfW / 2, h + slopeH / 2 + 0.2, 0] });
    roofBack.rotation.y = -Math.PI / 2;
    g.add(roofFront, roofBack);
    [-9.2, 9.2].forEach((wz, i) => {
      addFramedWindow(g, `Window_${i + 1}`, 4.8, 4.6, w / 2 + 0.06, 5.8, wz, 1);
      addFramedWindow(g, `UpperWin_${i + 1}`, 4.8, 4.2, w / 2 + 0.06, 15.8, wz, 1);
    });
    street.add(g);
  }

  // --- RIGHT SIDE (facing -X onto road) ---
  const rightEdgeX = roadW / 2 + swW;

  // 5. Grocery: 10x7m, awning, framed storefront glass, parapet, MARKET sign (accent: green #548C62)
  {
    const w = 7 * M, d = 10 * M, h = 4.2 * M;
    const g = new THREE.Group();
    g.name = 'Grocery';
    g.position.set(rightEdgeX + w / 2, 0.25, 24);
    g.userData = { isRobloxObject: true, className: 'Model' };
    g.add(createRobloxPart('Block', { name: 'Body', size: [w, h, d], color: '#877B6F', material: 'SmoothPlastic', position: [0, h / 2, 0] }));
    addBuildingTrim(g, w, d, h, 1, '#5E554D');
    const awnD = 1.5 * M;
    g.add(createRobloxPart('Block', { name: 'Awning_Accent', size: [awnD, 0.75, d - 2], color: '#548C62', material: 'SmoothPlastic', position: [-w / 2 - awnD / 2, 9.2, 0] }));
    addFramedWindow(g, 'GroceryGlass', 14.0, 6.2, -w / 2 - 0.06, 4.6, -2.5, -1);
    addFramedDoor(g, 'GroceryDoor', 4.0, 5.5, '#548C62', -w / 2 - 0.05, 9.0, -1);
    g.add(signPlate('MARKET', '#548C62', '#F0F0EB', [12.5, 2.7, 0.5], [-w / 2 - 0.55, 12.6, 0], -Math.PI / 2));
    street.add(g);
  }

  // 6. Three parked cars: 4.2x1.9m, nose to tail
  const carColors = ['#4B688A', '#8C524B', '#5E7561'];
  for (let i = 0; i < 3; i++) {
    const cz = -12 - i * (4.2 * M + 5 * M * 0.45);
    street.add(makeCar(roadW / 2 - 4.4, cz, carColors[i], i + 1));
  }

  // 7. Apartment block: 3 floors, storey belt courses, 12 framed windows, framed door (accent: amber #B57B42)
  {
    const w = 8 * M, d = 12 * M, h = 9 * M;
    const g = new THREE.Group();
    g.name = 'ApartmentBlock';
    g.position.set(rightEdgeX + w / 2, 0.25, -72);
    g.userData = { isRobloxObject: true, className: 'Model' };
    g.add(createRobloxPart('Block', { name: 'Body', size: [w, h, d], color: '#787169', material: 'SmoothPlastic', position: [0, h / 2, 0] }));
    addBuildingTrim(g, w, d, h, 3, '#544F4A');
    addFramedDoor(g, 'AptDoor', 4.2, 5.5, '#B57B42', -w / 2 - 0.05, 0, -1);
    for (let fl = 0; fl < 3; fl++) {
      for (let col = 0; col < 4; col++) {
        const wy = 6.2 + fl * 10.6;
        if (fl === 0 && (col === 1 || col === 2)) continue; // keep entrance clear
        const wz = -d / 2 + 5.5 + col * ((d - 11) / 3);
        addFramedWindow(g, `AptWin_${fl + 1}_${col + 1}`, 4.6, 4.6, -w / 2 - 0.06, wy, wz, -1);
      }
    }
    // Add 2 flanking foyer transom windows so exact 12 windows remain on the street face!
    addFramedWindow(g, 'AptWin_Foyer_1', 3.4, 2.2, -w / 2 - 0.06, 8.2, -3.5, -1);
    addFramedWindow(g, 'AptWin_Foyer_2', 3.4, 2.2, -w / 2 - 0.06, 8.2, 3.5, -1);
    street.add(g);
  }

  // 8. Bus stop: 3x1.5m shelter
  {
    const g = new THREE.Group();
    g.name = 'BusStopShelter';
    g.position.set(rightEdgeX - 4.0, 0.25, 58);
    g.userData = { isRobloxObject: true, className: 'Model' };
    const bw = 1.5 * M, bd = 3 * M;
    g.add(createRobloxPart('Block', { name: 'Roof_Accent', size: [bw, 0.45, bd], color: '#4674B8', material: 'SmoothPlastic', position: [0, 8.2, 0] }));
    g.add(createRobloxPart('Block', { name: 'BackGlass', size: [0.25, 7.6, bd - 0.5], color: '#9CB8D4', material: 'Glass', transparency: 0.65, position: [bw / 2 - 0.2, 4.0, 0] }));
    g.add(createRobloxPart('Block', { name: 'Post_1', size: [0.35, 8.0, 0.35], color: '#4A4D52', material: 'Metal', position: [bw / 2 - 0.2, 4.0, -bd / 2 + 0.3] }));
    g.add(createRobloxPart('Block', { name: 'Post_2', size: [0.35, 8.0, 0.35], color: '#4A4D52', material: 'Metal', position: [bw / 2 - 0.2, 4.0, bd / 2 - 0.3] }));
    g.add(createRobloxPart('Block', { name: 'Seat', size: [1.3, 0.35, bd - 2.2], color: '#8A7E70', material: 'SmoothPlastic', position: [bw / 2 - 1.1, 1.6, 0] }));
    street.add(g);
  }

  // --- STREET FURNITURE (EXACT COUNTS) ---
  // 6 lamps alternating sides
  for (let i = 0; i < 6; i++) {
    const lz = -90 + i * 36;
    const isLeft = i % 2 === 0;
    const lx = isLeft ? -roadW / 2 - 1.5 : roadW / 2 + 1.5;
    street.add(makeLamp(lx, lz, isLeft ? Math.PI / 2 : -Math.PI / 2, i + 1));
  }
  // 4 manholes (matte steel grey)
  [-60, -18, 22, 66].forEach((mz, i) => {
    street.add(createRobloxPart('Cylinder', { name: `Manhole_${i + 1}`, size: [3.2, 0.08, 3.2], color: '#52555E', material: 'SmoothPlastic', position: [i % 2 === 0 ? -6 : 6, 0.16, mz] }));
  });
  // 2 hydrants
  street.add(makeHydrant(-roadW / 2 - 2.0, 38, 1));
  street.add(makeHydrant(roadW / 2 + 2.0, -34, 2));
  // 9 parking signs
  for (let i = 0; i < 9; i++) {
    const isLeft = i < 4;
    const sz = isLeft ? -70 + i * 44 : -82 + (i - 4) * 38;
    const sx = isLeft ? -roadW / 2 - 2.2 : roadW / 2 + 2.2;
    street.add(makeParkingSign(sx, sz, i + 1));
  }
  // 1 bench
  {
    const b = new THREE.Group();
    b.name = 'StreetBench_1';
    b.position.set(-roadW / 2 - 6.0, 0.25, 2);
    b.userData = { isRobloxObject: true, className: 'Model' };
    b.add(createRobloxPart('Block', { name: 'Seat', size: [1.8, 0.35, 6.0], color: '#8A6B4F', material: 'SmoothPlastic', position: [0, 1.5, 0] }));
    b.add(createRobloxPart('Block', { name: 'Back', size: [0.3, 1.5, 6.0], color: '#785D45', material: 'SmoothPlastic', position: [-0.8, 2.3, 0] }));
    b.add(createRobloxPart('Block', { name: 'Leg_1', size: [1.6, 1.5, 0.35], color: '#383A40', material: 'Metal', position: [0, 0.75, -2.4] }));
    b.add(createRobloxPart('Block', { name: 'Leg_2', size: [1.6, 1.5, 0.35], color: '#383A40', material: 'Metal', position: [0, 0.75, 2.4] }));
    street.add(b);
  }
  // 3 bins
  street.add(makeBin(-roadW / 2 - 2.6, 10, 1));
  street.add(makeBin(roadW / 2 + 2.6, 48, 2));
  street.add(makeBin(-roadW / 2 - 2.6, -54, 3));

  return street;
}
