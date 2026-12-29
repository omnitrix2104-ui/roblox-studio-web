import * as THREE from 'three';
import { createRobloxPart } from './parts.js';
import { createSignTexture } from './textures.js';

// Official Roblox conversion: 1 m = 3.57 studs (1 stud = 0.28 m)
const M = 3.57;

function signPlate(text, bg, fg, size, pos) {
  const board = createRobloxPart('Block', {
    name: `Sign_${text}`,
    size,
    color: bg,
    material: 'SmoothPlastic',
    position: pos
  });
  const face = new THREE.Mesh(
    new THREE.PlaneGeometry(1, 1),
    new THREE.MeshBasicMaterial({ map: createSignTexture(text, bg, fg) })
  );
  face.position.z = 0.52;
  board.add(face);
  board.userData.isPractical = true;
  board.userData.practicalGroup = 'BUILDING';
  board.userData.practicalColor = fg;
  return board;
}

function makeWindowPanel(name, w, h, pos, color = '#9CB8D4') {
  const win = createRobloxPart('Block', {
    name,
    size: [0.3, h, w],
    color,
    material: 'Glass',
    transparency: 0.65,
    position: pos
  });
  win.userData.isPractical = true;
  win.userData.practicalGroup = 'BUILDING';
  win.userData.isWindowPractical = true;
  win.userData.practicalColor = '#FFE29E';
  return win;
}

function makeLamp(x, z, rotY = 0, idx = 1) {
  const g = new THREE.Group();
  g.name = `StreetLamp_${idx}`;
  g.position.set(x, 0, z);
  g.rotation.y = rotY;
  g.userData = { isRobloxObject: true, className: 'Model' };

  const poleH = 5.0 * M; // ~17.85 studs
  const pole = createRobloxPart('Cylinder', { name: 'Pole', size: [0.5, poleH, 0.5], color: '#4A4D52', material: 'Metal', position: [0, poleH / 2, 0] });
  const arm = createRobloxPart('Block', { name: 'Arm', size: [0.4, 0.4, 3.2], color: '#4A4D52', material: 'Metal', position: [0, poleH - 0.3, 1.4] });
  const bulb = createRobloxPart('Block', { name: 'Bulb', size: [1.0, 0.4, 1.4], color: '#B8BDC4', material: 'SmoothPlastic', position: [0, poleH - 0.7, 2.7] });
  bulb.userData.isPractical = true;
  bulb.userData.practicalGroup = 'STREET';
  bulb.userData.practicalColor = '#FFE4A1';
  g.add(pole, arm, bulb);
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
  const hlL = createRobloxPart('Block', { name: 'Headlight_L', size: [1.1, 0.6, 0.25], color: '#B8BDC4', material: 'SmoothPlastic', position: [-carW * 0.30, 2.0, carL / 2 + 0.05] });
  const hlR = createRobloxPart('Block', { name: 'Headlight_R', size: [1.1, 0.6, 0.25], color: '#B8BDC4', material: 'SmoothPlastic', position: [carW * 0.30, 2.0, carL / 2 + 0.05] });
  [hlL, hlR].forEach((h) => {
    h.userData.isPractical = true;
    h.userData.practicalGroup = 'VEHICLE';
    h.userData.practicalColor = '#FFF2C2';
  });
  g.add(chassis, cabin, hlL, hlR);

  [[-carW * 0.48, 1.0, carL * 0.3], [carW * 0.48, 1.0, carL * 0.3], [-carW * 0.48, 1.0, -carL * 0.3], [carW * 0.48, 1.0, -carL * 0.3]].forEach((wc, wi) => {
    const wheel = createRobloxPart('Cylinder', { name: `Wheel_${wi + 1}`, size: [2.0, 0.8, 2.0], color: '#141417', material: 'SmoothPlastic', position: wc });
    wheel.rotation.z = Math.PI / 2;
    g.add(wheel);
  });
  return g;
}

/**
 * Builds the exact Story Street from Section 6 of the master prompt:
 * - 12m wide road (43 studs), 3m sidewalks (11 studs each), 60m long (214 studs)
 * - T-junctions at both ends so no camera sees an edge
 * - Grey-brown buildings + one saturated accent per building
 * - Exact furniture counts: 6 lamps, 4 manholes, 2 hydrants, 9 parking signs, 1 bench, 3 bins, 8-bar zebra crossing
 */
export function buildStoryStreet() {
  const street = new THREE.Group();
  street.name = 'StoryStreet';
  street.userData = { isRobloxObject: true, className: 'Model' };

  const roadW = 43;
  const swW = 11;
  const len = 214; // Z from -107 to +107

  // Main road + T-junctions at both ends
  street.add(createRobloxPart('Block', { name: 'Road_Main', size: [roadW, 0.3, len], color: '#38383D', material: 'SmoothPlastic', position: [0, 0.0, 0] }));
  street.add(createRobloxPart('Block', { name: 'Road_TJunc_Far', size: [120, 0.3, roadW], color: '#38383D', material: 'SmoothPlastic', position: [0, 0.0, -len / 2 - roadW / 2 + 1] }));
  street.add(createRobloxPart('Block', { name: 'Road_TJunc_Near', size: [120, 0.3, roadW], color: '#38383D', material: 'SmoothPlastic', position: [0, 0.0, len / 2 + roadW / 2 - 1] }));

  // Sidewalks (both sides)
  const swLeftX = -roadW / 2 - swW / 2;
  const swRightX = roadW / 2 + swW / 2;
  street.add(createRobloxPart('Block', { name: 'Sidewalk_Left', size: [swW, 0.5, len], color: '#8C8A85', material: 'SmoothPlastic', position: [swLeftX, 0.05, 0] }));
  street.add(createRobloxPart('Block', { name: 'Sidewalk_Right', size: [swW, 0.5, len], color: '#8C8A85', material: 'SmoothPlastic', position: [swRightX, 0.05, 0] }));

  // Zebra crossing: EXACTLY 8 white bars at far end (no pure white -> #F0F0EB)
  for (let i = 0; i < 8; i++) {
    const x = -roadW / 2 + 3.2 + i * 5.2;
    street.add(createRobloxPart('Block', { name: `ZebraBar_${i + 1}`, size: [3.2, 0.06, 8.0], color: '#F0F0EB', material: 'SmoothPlastic', position: [x, 0.18, -len / 2 + 14] }));
  }

  // --- LEFT SIDE (front to back, facing +X onto road) ---
  const leftEdgeX = -roadW / 2 - swW;

  // 1. Corner shop: 8x6m, 2 floors, 6m tall, glass front ground floor (3 panes), door in middle
  {
    const w = 6 * M, d = 8 * M, h = 6 * M;
    const g = new THREE.Group();
    g.name = 'CornerShop';
    g.position.set(leftEdgeX - w / 2, 0.25, 18);
    g.userData = { isRobloxObject: true, className: 'Model' };
    g.add(createRobloxPart('Block', { name: 'Body', size: [w, h, d], color: '#8F8173', material: 'SmoothPlastic', position: [0, h / 2, 0] }));
    g.add(createRobloxPart('Block', { name: 'Door_Accent', size: [0.4, 5.5, 4.0], color: '#4674B8', material: 'SmoothPlastic', position: [w / 2 + 0.15, 2.75, 0] }));
    [-8.5, 0, 8.5].forEach((pz, i) => {
      g.add(makeWindowPanel(`ShopPane_${i + 1}`, 6.2, 6.4, [w / 2 + 0.08, 4.8, pz]));
    });
    const shopSign = signPlate('SHOP', '#4674B8', '#F0F0EB', [10, 2.6, 0.5], [w / 2 + 0.4, 11.5, 0]);
    shopSign.rotation.y = Math.PI / 2;
    g.add(shopSign);
    street.add(g);
  }

  // 2. Row house: 7x5m, 2 floors, 5.6m tall, flat front, 1 door, 2 windows per floor
  {
    const w = 5 * M, d = 7 * M, h = 5.6 * M;
    const g = new THREE.Group();
    g.name = 'RowHouse';
    g.position.set(leftEdgeX - w / 2, 0.25, -16);
    g.userData = { isRobloxObject: true, className: 'Model' };
    g.add(createRobloxPart('Block', { name: 'Body', size: [w, h, d], color: '#7D6F63', material: 'SmoothPlastic', position: [0, h / 2, 0] }));
    g.add(createRobloxPart('Block', { name: 'Door_Accent', size: [0.4, 5.5, 3.6], color: '#9E463F', material: 'SmoothPlastic', position: [w / 2 + 0.15, 2.75, -6.5] }));
    [[-5.5, 13.5], [5.5, 13.5], [-0.2, 5.5], [6.8, 5.5]].forEach(([wz, wy], i) => {
      g.add(makeWindowPanel(`Window_${i + 1}`, 4.4, 4.5, [w / 2 + 0.08, wy, wz]));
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
    for (let i = 0; i < 6; i++) {
      g.add(createRobloxPart('Block', { name: `WeedCard_${i + 1}`, size: [0.12, 1.6, 1.3], color: '#5A754E', material: 'SmoothPlastic', position: [-2 + (i % 3) * 3.5, 0.9, -6 + Math.floor(i / 3) * 10] }));
    }
    street.add(g);
  }

  // 4. House: 9x6m, 6.4m tall, pitched gable roof at 30 degrees (two symmetric wedges)
  {
    const w = 6 * M, d = 9 * M, h = 6.4 * M;
    const g = new THREE.Group();
    g.name = 'PitchedHouse';
    g.position.set(leftEdgeX - w / 2, 0.25, -80);
    g.userData = { isRobloxObject: true, className: 'Model' };
    g.add(createRobloxPart('Block', { name: 'Body', size: [w, h, d], color: '#948678', material: 'SmoothPlastic', position: [0, h / 2, 0] }));
    g.add(createRobloxPart('Block', { name: 'Door_Accent', size: [0.4, 5.5, 3.8], color: '#4B7A58', material: 'SmoothPlastic', position: [w / 2 + 0.15, 2.75, 0] }));
    const halfW = w / 2 + 0.7;
    const slopeH = Math.tan(Math.PI / 6) * halfW;
    const roofFront = createRobloxPart('Wedge', { name: 'Roof_Front_30deg', size: [d + 1.4, slopeH, halfW], color: '#5E5349', material: 'SmoothPlastic', position: [halfW / 2, h + slopeH / 2, 0] });
    roofFront.rotation.y = Math.PI / 2;
    const roofBack = createRobloxPart('Wedge', { name: 'Roof_Back_30deg', size: [d + 1.4, slopeH, halfW], color: '#5E5349', material: 'SmoothPlastic', position: [-halfW / 2, h + slopeH / 2, 0] });
    roofBack.rotation.y = -Math.PI / 2;
    g.add(roofFront, roofBack);
    [-9, 9].forEach((wz, i) => {
      g.add(makeWindowPanel(`Window_${i + 1}`, 4.8, 4.6, [w / 2 + 0.08, 6.5, wz]));
    });
    street.add(g);
  }

  // --- RIGHT SIDE (facing -X onto road) ---
  const rightEdgeX = roadW / 2 + swW;

  // 5. Grocery: 10x7m, 1 floor, 4.2m tall, awning 1.5m deep
  {
    const w = 7 * M, d = 10 * M, h = 4.2 * M;
    const g = new THREE.Group();
    g.name = 'Grocery';
    g.position.set(rightEdgeX + w / 2, 0.25, 24);
    g.userData = { isRobloxObject: true, className: 'Model' };
    g.add(createRobloxPart('Block', { name: 'Body', size: [w, h, d], color: '#877B6F', material: 'SmoothPlastic', position: [0, h / 2, 0] }));
    const awnD = 1.5 * M;
    g.add(createRobloxPart('Block', { name: 'Awning_Accent', size: [awnD, 0.7, d - 2], color: '#548C62', material: 'SmoothPlastic', position: [-w / 2 - awnD / 2, 9.2, 0] }));
    g.add(makeWindowPanel('GroceryGlass', 14.0, 6.2, [-w / 2 - 0.08, 4.6, 0]));
    const sg = signPlate('MARKET', '#548C62', '#F0F0EB', [12, 2.6, 0.5], [-w / 2 - 0.4, 12.6, 0]);
    sg.rotation.y = -Math.PI / 2;
    g.add(sg);
    street.add(g);
  }

  // 6. Three parked cars: 4.2x1.9m, 5m apart, nose to tail
  const carColors = ['#4B688A', '#8C524B', '#5E7561'];
  for (let i = 0; i < 3; i++) {
    const cz = -12 - i * (4.2 * M + 5 * M * 0.45);
    street.add(makeCar(roadW / 2 - 4.4, cz, carColors[i], i + 1));
  }

  // 7. Apartment block: 12x8m, 3 floors, 9m tall, 12 windows on street face
  {
    const w = 8 * M, d = 12 * M, h = 9 * M;
    const g = new THREE.Group();
    g.name = 'ApartmentBlock';
    g.position.set(rightEdgeX + w / 2, 0.25, -72);
    g.userData = { isRobloxObject: true, className: 'Model' };
    g.add(createRobloxPart('Block', { name: 'Body', size: [w, h, d], color: '#787169', material: 'SmoothPlastic', position: [0, h / 2, 0] }));
    g.add(createRobloxPart('Block', { name: 'Door_Accent', size: [0.4, 5.5, 4.2], color: '#B57B42', material: 'SmoothPlastic', position: [-w / 2 - 0.15, 2.75, 0] }));
    // 12 windows (4 cols x 3 floors) on street face
    for (let fl = 0; fl < 3; fl++) {
      for (let col = 0; col < 4; col++) {
        const wy = 9.5 + fl * 8.2;
        const wz = -d / 2 + 5.5 + col * ((d - 11) / 3);
        g.add(makeWindowPanel(`AptWin_${fl + 1}_${col + 1}`, 4.6, 4.6, [-w / 2 - 0.08, wy, wz]));
      }
    }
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
  // 6 lamps alternating sides every ~12m (42.8 studs)
  for (let i = 0; i < 6; i++) {
    const lz = -90 + i * 36;
    const isLeft = i % 2 === 0;
    const lx = isLeft ? -roadW / 2 - 1.5 : roadW / 2 + 1.5;
    street.add(makeLamp(lx, lz, isLeft ? Math.PI / 2 : -Math.PI / 2, i + 1));
  }
  // 4 manholes (matte steel grey, no pure black void)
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
