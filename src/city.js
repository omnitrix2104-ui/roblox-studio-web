import * as THREE from 'three';
import { createRobloxPart } from './parts.js';
import { spawnPresetKit } from './presets.js';
import { createSignTexture } from './textures.js';

function createSignPart(text, bg, fg, size = [10, 2.5, 0.5], pos = [0, 8, 0]) {
  const mesh = createRobloxPart('Block', {
    name: `Sign_${text}`,
    size,
    color: bg,
    material: 'SmoothPlastic',
    position: pos
  });
  const signPlane = new THREE.Mesh(
    new THREE.PlaneGeometry(1, 1),
    new THREE.MeshBasicMaterial({ map: createSignTexture(text, bg, fg) })
  );
  signPlane.position.z = 0.51;
  mesh.add(signPlane);
  return mesh;
}

function buildStreetLight(x, z, rotY = 0) {
  const g = new THREE.Group();
  g.name = 'StreetLight';
  g.position.set(x, 0, z);
  g.rotation.y = rotY;
  g.userData = { isRobloxObject: true, className: 'Model' };

  const pole = createRobloxPart('Cylinder', { name: 'Pole', size: [0.6, 12, 0.6], color: '#33363A', material: 'Metal', position: [0, 6, 0] });
  const arm = createRobloxPart('Block', { name: 'Arm', size: [0.5, 0.5, 3], color: '#33363A', material: 'Metal', position: [0, 11.8, 1.2] });
  const bulb = createRobloxPart('Block', { name: 'Bulb', size: [0.9, 0.4, 1.2], color: '#FFF3B0', material: 'Neon', position: [0, 11.4, 2.3] });
  g.add(pole, arm, bulb);
  return g;
}

function buildTrafficLight(x, z, rotY = 0) {
  const g = new THREE.Group();
  g.name = 'TrafficLight';
  g.position.set(x, 0, z);
  g.rotation.y = rotY;
  g.userData = { isRobloxObject: true, className: 'Model' };

  const pole = createRobloxPart('Cylinder', { name: 'Pole', size: [0.6, 11, 0.6], color: '#222222', material: 'Metal', position: [0, 5.5, 0] });
  const box = createRobloxPart('Block', { name: 'Housing', size: [1.4, 3.6, 1.2], color: '#1A1A1A', material: 'SmoothPlastic', position: [0, 9.5, 0.8] });
  const red = createRobloxPart('Sphere', { name: 'Red', size: [0.7, 0.7, 0.4], color: '#FF0000', material: 'Neon', position: [0, 10.5, 1.35] });
  const yellow = createRobloxPart('Sphere', { name: 'Yellow', size: [0.7, 0.7, 0.4], color: '#FFCC00', material: 'Neon', position: [0, 9.5, 1.35] });
  const green = createRobloxPart('Sphere', { name: 'Green', size: [0.7, 0.7, 0.4], color: '#00FF44', material: 'Neon', position: [0, 8.5, 1.35] });
  g.add(pole, box, red, yellow, green);
  return g;
}

function buildBloxBurgers(x, z) {
  const g = new THREE.Group();
  g.name = 'BloxBurgers';
  g.position.set(x, 0.4, z);
  g.userData = { isRobloxObject: true, className: 'Model' };

  const base = createRobloxPart('Block', { name: 'Foundation', size: [22, 1, 16], color: '#A3A2A5', position: [0, 0.5, 0] });
  const backWall = createRobloxPart('Block', { name: 'BackWall', size: [22, 10, 1], color: '#F5CD30', material: 'SmoothPlastic', position: [0, 6, -7.5] });
  const leftWall = createRobloxPart('Block', { name: 'LeftWall', size: [1, 10, 16], color: '#C4281C', material: 'SmoothPlastic', position: [-10.5, 6, 0] });
  const rightWall = createRobloxPart('Block', { name: 'RightWall', size: [1, 10, 16], color: '#C4281C', material: 'SmoothPlastic', position: [10.5, 6, 0] });
  const roof = createRobloxPart('Block', { name: 'Roof', size: [23, 1.5, 17], color: '#C4281C', material: 'Plastic', position: [0, 11.75, 0] });
  const glass = createRobloxPart('Block', { name: 'GlassFront', size: [14, 7, 0.4], color: '#93C5FD', material: 'Glass', position: [-2.5, 4.5, 7.6] });
  const door = createRobloxPart('Block', { name: 'Door', size: [4, 7, 0.6], color: '#3B82F6', material: 'Glass', position: [7, 4.5, 7.6] });
  const counter = createRobloxPart('Block', { name: 'Counter', size: [14, 2.5, 2], color: '#F8F8F8', material: 'SmoothPlastic', position: [-2, 2.25, -2] });
  const sign = createSignPart('BLOX BURGERS', '#C4281C', '#F5CD30', [14, 3, 0.6], [0, 14, 8.2]);

  g.add(base, backWall, leftWall, rightWall, roof, glass, door, counter, sign);
  return g;
}

function buildBankTower(x, z) {
  const g = new THREE.Group();
  g.name = 'RobloxBank';
  g.position.set(x, 0.4, z);
  g.userData = { isRobloxObject: true, className: 'Model' };

  const body = createRobloxPart('Block', { name: 'TowerBody', size: [20, 26, 18], color: '#E2E8F0', material: 'SmoothPlastic', position: [0, 13, 0] });
  const trim = createRobloxPart('Block', { name: 'RoofTrim', size: [21, 1.5, 19], color: '#F5CD30', material: 'Metal', position: [0, 26.5, 0] });
  const entrance = createRobloxPart('Block', { name: 'EntranceGlass', size: [8, 7, 1], color: '#38BDF8', material: 'Glass', position: [0, 3.5, 9.1] });
  const sign = createSignPart('ROBLOX BANK', '#1E293B', '#F5CD30', [14, 3, 0.6], [0, 23, 9.3]);
  g.add(body, trim, entrance, sign);

  // Glass window grid
  for (let floor = 1; floor <= 3; floor++) {
    for (let col = -1; col <= 1; col++) {
      const win = createRobloxPart('Block', {
        name: `Window_${floor}_${col}`,
        size: [4, 3.2, 0.4],
        color: '#60A5FA',
        material: 'Glass',
        position: [col * 6, 6 + floor * 4.5, 9.1]
      });
      g.add(win);
    }
  }
  return g;
}

function buildPoliceStation(x, z) {
  const g = new THREE.Group();
  g.name = 'PoliceStation';
  g.position.set(x, 0.4, z);
  g.userData = { isRobloxObject: true, className: 'Model' };

  const body = createRobloxPart('Block', { name: 'Building', size: [20, 12, 16], color: '#F8FAFC', material: 'SmoothPlastic', position: [0, 6, 0] });
  const stripe = createRobloxPart('Block', { name: 'BlueStripe', size: [20.4, 2, 16.4], color: '#0D69AC', material: 'SmoothPlastic', position: [0, 10, 0] });
  const door = createRobloxPart('Block', { name: 'Door', size: [5, 6.5, 0.5], color: '#38BDF8', material: 'Glass', position: [0, 3.25, 8.1] });
  const sign = createSignPart('POLICE', '#0D69AC', '#FFFFFF', [10, 2.5, 0.6], [0, 13.5, 7.5]);
  const sirenBlue = createRobloxPart('Block', { name: 'SirenBlue', size: [1.5, 1, 1.5], color: '#0066FF', material: 'Neon', position: [-2, 12.5, 6] });
  const sirenRed = createRobloxPart('Block', { name: 'SirenRed', size: [1.5, 1, 1.5], color: '#FF0000', material: 'Neon', position: [2, 12.5, 6] });

  g.add(body, stripe, door, sign, sirenBlue, sirenRed);
  return g;
}

function buildFountain(x, z) {
  const g = new THREE.Group();
  g.name = 'CityFountain';
  g.position.set(x, 0.4, z);
  g.userData = { isRobloxObject: true, className: 'Model' };

  const rim = createRobloxPart('Cylinder', { name: 'Basin', size: [10, 1.5, 10], color: '#CBD5E1', material: 'SmoothPlastic', position: [0, 0.75, 0] });
  const water = createRobloxPart('Cylinder', { name: 'Water', size: [8.8, 1.2, 8.8], color: '#00A2FF', material: 'Glass', position: [0, 1.0, 0] });
  const pillar = createRobloxPart('Cylinder', { name: 'Pillar', size: [2, 5, 2], color: '#E2E8F0', material: 'SmoothPlastic', position: [0, 2.5, 0] });
  const glow = createRobloxPart('Sphere', { name: 'WaterOrb', size: [2.2, 2.2, 2.2], color: '#00FFFF', material: 'Neon', position: [0, 5.5, 0] });
  g.add(rim, water, pillar, glow);
  return g;
}

export function buildPremadeCity() {
  const city = new THREE.Group();
  city.name = 'RobloxCity';
  city.userData = { isRobloxObject: true, className: 'Model', isSceneKit: true };

  // Roads (North-South & East-West avenues)
  const roadNS = createRobloxPart('Block', { name: 'Road_NS', size: [16, 0.2, 160], color: '#2B2D30', material: 'SmoothPlastic', position: [0, 0.1, 0] });
  const roadEW = createRobloxPart('Block', { name: 'Road_EW', size: [160, 0.2, 16], color: '#2B2D30', material: 'SmoothPlastic', position: [0, 0.11, 0] });
  city.add(roadNS, roadEW);

  // Dashed lane lines
  for (let i = -72; i <= 72; i += 12) {
    if (Math.abs(i) < 12) continue;
    city.add(createRobloxPart('Block', { name: `LineNS_${i}`, size: [0.5, 0.05, 5], color: '#F8F8F8', material: 'SmoothPlastic', position: [0, 0.23, i] }));
    city.add(createRobloxPart('Block', { name: `LineEW_${i}`, size: [5, 0.05, 0.5], color: '#F8F8F8', material: 'SmoothPlastic', position: [i, 0.23, 0] }));
  }

  // 4 Quadrant City Sidewalk Blocks
  const quads = [
    { name: 'Sidewalk_NW', x: -44, z: -44 },
    { name: 'Sidewalk_NE', x: 44, z: -44 },
    { name: 'Sidewalk_SW', x: -44, z: 44 },
    { name: 'Sidewalk_SE', x: 44, z: 44 }
  ];
  quads.forEach((q) => {
    city.add(createRobloxPart('Block', { name: q.name, size: [70, 0.4, 70], color: '#9CA3AF', material: 'Plastic', position: [q.x, 0.2, q.z] }));
  });

  // Buildings in each quadrant
  city.add(buildBloxBurgers(-26, -24));
  city.add(buildBankTower(26, -26));

  const police = buildPoliceStation(-26, 26);
  police.rotation.y = Math.PI;
  city.add(police);

  const house = spawnPresetKit('house-prop', [26, 0.4, 24]);
  house.rotation.y = Math.PI;
  city.add(house);

  // Fountain Plaza
  city.add(buildFountain(42, 18));

  // SpawnLocation at intersection edge
  city.add(spawnPresetKit('spawn-pad', [0, 0.2, 14]));

  // Streetlights & Traffic Lights
  city.add(buildStreetLight(-10, -14, Math.PI / 2));
  city.add(buildStreetLight(10, -14, -Math.PI / 2));
  city.add(buildStreetLight(-10, 14, Math.PI / 2));
  city.add(buildStreetLight(10, 14, -Math.PI / 2));
  city.add(buildTrafficLight(-9.5, -9.5, 0));
  city.add(buildTrafficLight(9.5, 9.5, Math.PI));

  // Parked Cars & Trees
  const car1 = spawnPresetKit('car-prop', [5, 0.2, -22]);
  city.add(car1);

  const car2 = spawnPresetKit('car-prop', [-22, 0.2, -4.5]);
  car2.rotation.y = Math.PI / 2;
  city.add(car2);

  city.add(spawnPresetKit('tree-prop', [-42, 0.4, -20]));
  city.add(spawnPresetKit('tree-prop', [44, 0.4, -18]));
  city.add(spawnPresetKit('tree-prop', [-42, 0.4, 22]));
  city.add(spawnPresetKit('tree-prop', [18, 0.4, 40]));

  return city;
}
