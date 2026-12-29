import * as THREE from 'three';
import { createRobloxPart } from './parts.js';
import { createSpawnDecalTexture } from './textures.js';

let kitCounter = 1;

export function spawnPresetKit(presetName, basePos = [0, 0, 0]) {
  const [bx, by, bz] = basePos;

  if (presetName === 'kill-brick') {
    return createRobloxPart('Block', {
      name: `KillBrick_${kitCounter++}`,
      size: [8, 1, 4],
      color: '#FF0000',
      material: 'Neon',
      position: [bx, by + 0.5, bz]
    });
  }

  if (presetName === 'spawn-pad') {
    const pad = createRobloxPart('Block', {
      name: `SpawnLocation_${kitCounter++}`,
      size: [12, 1, 12],
      color: '#A3A2A5',
      material: 'SmoothPlastic',
      position: [bx, by + 0.5, bz]
    });
    const decalMat = new THREE.MeshStandardMaterial({
      map: createSpawnDecalTexture(),
      roughness: 0.4
    });
    const topPlane = new THREE.Mesh(new THREE.PlaneGeometry(0.92, 0.92), decalMat);
    topPlane.rotation.x = -Math.PI / 2;
    topPlane.position.y = 0.505;
    pad.add(topPlane);
    pad.userData.className = 'SpawnLocation';
    return pad;
  }

  if (presetName === 'obby-stage') {
    const group = new THREE.Group();
    group.name = `ObbyStage_${kitCounter++}`;
    group.position.set(bx, by, bz);
    group.userData = { isRobloxObject: true, className: 'Model' };

    const colors = ['#00A2FF', '#F5CD30', '#4B974B', '#FF00BF'];
    for (let i = 0; i < 4; i++) {
      const plat = createRobloxPart('Block', {
        name: `Platform_${i + 1}`,
        size: [6, 1, 6],
        color: colors[i % colors.length],
        material: 'Plastic',
        position: [0, 0.5 + i * 1.5, -i * 8]
      });
      group.add(plat);
    }
    return group;
  }

  if (presetName === 'stairs') {
    const group = new THREE.Group();
    group.name = `StudStairs_${kitCounter++}`;
    group.position.set(bx, by, bz);
    group.userData = { isRobloxObject: true, className: 'Model' };

    for (let i = 0; i < 6; i++) {
      const step = createRobloxPart('Block', {
        name: `Step_${i + 1}`,
        size: [6, 1, 2],
        color: '#A3A2A5',
        material: 'Plastic',
        position: [0, 0.5 + i * 1, -i * 2]
      });
      group.add(step);
    }
    return group;
  }

  if (presetName === 'tree-prop') {
    const group = new THREE.Group();
    group.name = `ClassicTree_${kitCounter++}`;
    group.position.set(bx, by, bz);
    group.userData = { isRobloxObject: true, className: 'Model' };

    const trunk = createRobloxPart('Block', {
      name: 'Trunk',
      size: [2, 6, 2],
      color: '#694028',
      material: 'Plastic',
      position: [0, 3, 0]
    });
    const leaves = createRobloxPart('Block', {
      name: 'Leaves',
      size: [6, 5, 6],
      color: '#4B974B',
      material: 'Plastic',
      position: [0, 8.5, 0]
    });
    group.add(trunk, leaves);
    return group;
  }

  if (presetName === 'house-prop') {
    const group = new THREE.Group();
    group.name = `MiniHouse_${kitCounter++}`;
    group.position.set(bx, by, bz);
    group.userData = { isRobloxObject: true, className: 'Model' };

    const floor = createRobloxPart('Block', { name: 'Floor', size: [14, 1, 12], color: '#A3A2A5', position: [0, 0.5, 0] });
    const wallBack = createRobloxPart('Block', { name: 'BackWall', size: [14, 8, 1], color: '#F8F8F8', material: 'SmoothPlastic', position: [0, 5, -5.5] });
    const wallLeft = createRobloxPart('Block', { name: 'LeftWall', size: [1, 8, 12], color: '#F8F8F8', material: 'SmoothPlastic', position: [-6.5, 5, 0] });
    const wallRight = createRobloxPart('Block', { name: 'RightWall', size: [1, 8, 12], color: '#F8F8F8', material: 'SmoothPlastic', position: [6.5, 5, 0] });
    const roof = createRobloxPart('Wedge', { name: 'Roof', size: [15, 4, 13], color: '#C4281C', material: 'Plastic', position: [0, 11, 0] });
    group.add(floor, wallBack, wallLeft, wallRight, roof);
    return group;
  }

  if (presetName === 'car-prop') {
    const group = new THREE.Group();
    group.name = `BlockyCar_${kitCounter++}`;
    group.position.set(bx, by, bz);
    group.userData = { isRobloxObject: true, className: 'Model' };

    const body = createRobloxPart('Block', { name: 'Chassis', size: [5, 1.5, 9], color: '#0D69AC', material: 'SmoothPlastic', position: [0, 1.5, 0] });
    const cabin = createRobloxPart('Block', { name: 'Cabin', size: [4.4, 2, 4.5], color: '#A3A2A5', material: 'Glass', position: [0, 3.25, -0.5] });
    group.add(body, cabin);

    const wheelCoords = [[-2.6, 1, 2.8], [2.6, 1, 2.8], [-2.6, 1, -2.8], [2.6, 1, -2.8]];
    wheelCoords.forEach((wc, idx) => {
      const wheel = createRobloxPart('Cylinder', { name: `Wheel_${idx + 1}`, size: [2, 0.8, 2], color: '#111111', material: 'SmoothPlastic', position: wc });
      wheel.rotation.z = Math.PI / 2;
      group.add(wheel);
    });
    return group;
  }

  // --- Section 5 Roblox Primitive Prop Library (boxes, cylinders, wedges; 1 flat colour + 1 accent) ---
  const mkGroup = (label) => {
    const g = new THREE.Group();
    g.name = `${label}_${kitCounter++}`;
    g.position.set(bx, by, bz);
    g.userData = { isRobloxObject: true, className: 'Model' };
    return g;
  };

  if (presetName === 'prop-door') {
    const g = mkGroup('Door');
    g.add(createRobloxPart('Block', { name: 'FrameL', size: [0.35, 5.7, 0.5], color: '#5E5349', material: 'SmoothPlastic', position: [-1.675, 2.85, 0] }));
    g.add(createRobloxPart('Block', { name: 'FrameR', size: [0.35, 5.7, 0.5], color: '#5E5349', material: 'SmoothPlastic', position: [1.675, 2.85, 0] }));
    g.add(createRobloxPart('Block', { name: 'FrameTop', size: [3.7, 0.35, 0.5], color: '#5E5349', material: 'SmoothPlastic', position: [0, 5.675, 0] }));
    const panel = createRobloxPart('Block', { name: 'DoorPanel', size: [3.0, 5.5, 0.3], color: '#8A5C3B', material: 'SmoothPlastic', position: [0, 2.75, 0] });
    const handle = createRobloxPart('Block', { name: 'Handle', size: [0.35, 0.16, 0.45], color: '#D4A857', material: 'Metal', position: [1.05, 2.6, 0.25] });
    g.add(panel, handle);
    return g;
  }

  if (presetName === 'prop-window') {
    const g = mkGroup('Window');
    g.add(createRobloxPart('Block', { name: 'Frame', size: [3.4, 3.4, 0.4], color: '#787169', material: 'SmoothPlastic', position: [0, 1.7, 0] }));
    const pane = createRobloxPart('Block', { name: 'WindowGlass', size: [3.0, 3.0, 0.2], color: '#9CB8D4', material: 'Glass', transparency: 0.65, position: [0, 1.7, 0] });
    pane.userData.isPractical = true;
    pane.userData.practicalGroup = 'BUILDING';
    pane.userData.isWindowPractical = true;
    pane.userData.practicalColor = '#FFE29E';
    g.add(pane);
    return g;
  }

  if (presetName === 'prop-lamp') {
    const g = mkGroup('StreetLamp');
    g.add(createRobloxPart('Cylinder', { name: 'Pole', size: [0.5, 16, 0.5], color: '#4A4D52', material: 'Metal', position: [0, 8, 0] }));
    g.add(createRobloxPart('Block', { name: 'Arm', size: [0.4, 0.4, 3.0], color: '#4A4D52', material: 'Metal', position: [0, 15.8, 1.3] }));
    const bulb = createRobloxPart('Block', { name: 'Bulb', size: [0.9, 0.4, 1.3], color: '#B8BDC4', material: 'SmoothPlastic', position: [0, 15.4, 2.5] });
    bulb.userData.isPractical = true;
    bulb.userData.practicalGroup = 'STREET';
    bulb.userData.practicalColor = '#FFE4A1';
    g.add(bulb);
    return g;
  }

  if (presetName === 'prop-bin') {
    const g = mkGroup('Bin');
    g.add(createRobloxPart('Block', { name: 'Body', size: [1.8, 2.8, 1.8], color: '#4F5A4E', material: 'SmoothPlastic', position: [0, 1.4, 0] }));
    g.add(createRobloxPart('Block', { name: 'Lid', size: [1.95, 0.35, 1.95], color: '#3E473D', material: 'SmoothPlastic', position: [0, 2.95, 0] }));
    return g;
  }

  if (presetName === 'prop-bench') {
    const g = mkGroup('Bench');
    g.add(createRobloxPart('Block', { name: 'Seat', size: [5.5, 0.35, 1.8], color: '#8A6B4F', material: 'SmoothPlastic', position: [0, 1.4, 0] }));
    g.add(createRobloxPart('Block', { name: 'Back', size: [5.5, 1.4, 0.3], color: '#785D45', material: 'SmoothPlastic', position: [0, 2.25, -0.75] }));
    g.add(createRobloxPart('Block', { name: 'LegL', size: [0.35, 1.4, 1.6], color: '#383A40', material: 'Metal', position: [-2.2, 0.7, 0] }));
    g.add(createRobloxPart('Block', { name: 'LegR', size: [0.35, 1.4, 1.6], color: '#383A40', material: 'Metal', position: [2.2, 0.7, 0] }));
    return g;
  }

  if (presetName === 'prop-hydrant') {
    const g = mkGroup('Hydrant');
    g.add(createRobloxPart('Cylinder', { name: 'Body', size: [1.0, 2.4, 1.0], color: '#B54A42', material: 'SmoothPlastic', position: [0, 1.2, 0] }));
    g.add(createRobloxPart('Cylinder', { name: 'Cap', size: [1.2, 0.45, 1.2], color: '#9E3E37', material: 'SmoothPlastic', position: [0, 2.55, 0] }));
    return g;
  }

  if (presetName === 'prop-parking-sign') {
    const g = mkGroup('ParkingSign');
    g.add(createRobloxPart('Cylinder', { name: 'Pole', size: [0.22, 7.5, 0.22], color: '#5A5E63', material: 'Metal', position: [0, 3.75, 0] }));
    g.add(createRobloxPart('Block', { name: 'Plate', size: [1.6, 2.1, 0.16], color: '#4A76A8', material: 'SmoothPlastic', position: [0, 7.5, 0] }));
    return g;
  }

  if (presetName === 'prop-bus-stop') {
    const g = mkGroup('BusStop');
    g.add(createRobloxPart('Block', { name: 'Roof', size: [10.0, 0.45, 5.0], color: '#4674B8', material: 'SmoothPlastic', position: [0, 8.2, 0] }));
    g.add(createRobloxPart('Block', { name: 'BackGlass', size: [9.4, 7.6, 0.25], color: '#9CB8D4', material: 'Glass', transparency: 0.65, position: [0, 4.0, -2.2] }));
    g.add(createRobloxPart('Block', { name: 'PostL', size: [0.35, 8.0, 0.35], color: '#4A4D52', material: 'Metal', position: [-4.6, 4.0, -2.2] }));
    g.add(createRobloxPart('Block', { name: 'PostR', size: [0.35, 8.0, 0.35], color: '#4A4D52', material: 'Metal', position: [4.6, 4.0, -2.2] }));
    g.add(createRobloxPart('Block', { name: 'Seat', size: [6.4, 0.35, 1.3], color: '#8A7E70', material: 'SmoothPlastic', position: [0, 1.6, -1.2] }));
    return g;
  }

  if (presetName === 'prop-brick-wall') {
    return createRobloxPart('Block', { name: `BrickWall_${kitCounter++}`, size: [12, 4.3, 1.0], color: '#734233', material: 'SmoothPlastic', position: [bx, by + 2.15, bz] });
  }

  if (presetName === 'prop-fence') {
    const g = mkGroup('Fence');
    for (let i = -2; i <= 2; i++) {
      g.add(createRobloxPart('Block', { name: `Picket_${i + 3}`, size: [0.3, 3.2, 0.2], color: '#B5AEA3', material: 'SmoothPlastic', position: [i * 1.6, 1.6, 0] }));
    }
    g.add(createRobloxPart('Block', { name: 'RailTop', size: [7.6, 0.3, 0.22], color: '#9C9488', material: 'SmoothPlastic', position: [0, 2.5, 0] }));
    g.add(createRobloxPart('Block', { name: 'RailBot', size: [7.6, 0.3, 0.22], color: '#9C9488', material: 'SmoothPlastic', position: [0, 0.9, 0] }));
    return g;
  }

  if (presetName === 'prop-ladder') {
    const g = mkGroup('Ladder');
    g.add(createRobloxPart('Block', { name: 'RailL', size: [0.25, 8.0, 0.25], color: '#8A6B4F', material: 'SmoothPlastic', position: [-0.9, 4.0, 0] }));
    g.add(createRobloxPart('Block', { name: 'RailR', size: [0.25, 8.0, 0.25], color: '#8A6B4F', material: 'SmoothPlastic', position: [0.9, 4.0, 0] }));
    for (let i = 0; i < 6; i++) {
      g.add(createRobloxPart('Block', { name: `Rung_${i + 1}`, size: [1.8, 0.2, 0.2], color: '#785D45', material: 'SmoothPlastic', position: [0, 1.0 + i * 1.2, 0] }));
    }
    return g;
  }

  if (presetName === 'prop-table') {
    const g = mkGroup('Table');
    g.add(createRobloxPart('Block', { name: 'Top', size: [6.0, 0.35, 3.5], color: '#8A6B4F', material: 'SmoothPlastic', position: [0, 2.5, 0] }));
    [[-2.6, -1.4], [2.6, -1.4], [-2.6, 1.4], [2.6, 1.4]].forEach(([lx, lz], i) => {
      g.add(createRobloxPart('Block', { name: `Leg_${i + 1}`, size: [0.35, 2.4, 0.35], color: '#6E553F', material: 'SmoothPlastic', position: [lx, 1.2, lz] }));
    });
    return g;
  }

  if (presetName === 'prop-chair') {
    const g = mkGroup('Chair');
    g.add(createRobloxPart('Block', { name: 'Seat', size: [1.8, 0.25, 1.8], color: '#785D45', material: 'SmoothPlastic', position: [0, 1.4, 0] }));
    g.add(createRobloxPart('Block', { name: 'Back', size: [1.8, 1.8, 0.25], color: '#6E553F', material: 'SmoothPlastic', position: [0, 2.4, -0.78] }));
    [[-0.75, -0.75], [0.75, -0.75], [-0.75, 0.75], [0.75, 0.75]].forEach(([lx, lz], i) => {
      g.add(createRobloxPart('Block', { name: `Leg_${i + 1}`, size: [0.22, 1.35, 0.22], color: '#5E4835', material: 'SmoothPlastic', position: [lx, 0.675, lz] }));
    });
    return g;
  }

  if (presetName === 'prop-bed') {
    const g = mkGroup('Bed');
    g.add(createRobloxPart('Block', { name: 'Frame', size: [3.2, 0.8, 6.8], color: '#6E553F', material: 'SmoothPlastic', position: [0, 0.4, 0] }));
    g.add(createRobloxPart('Block', { name: 'Mattress', size: [3.0, 0.7, 6.5], color: '#E8E6E0', material: 'SmoothPlastic', position: [0, 1.15, 0] }));
    g.add(createRobloxPart('Block', { name: 'Pillow', size: [2.4, 0.45, 1.3], color: '#D4D2CC', material: 'SmoothPlastic', position: [0, 1.72, -2.3] }));
    g.add(createRobloxPart('Block', { name: 'Blanket', size: [3.08, 0.25, 4.4], color: '#4674B8', material: 'SmoothPlastic', position: [0, 1.62, 1.0] }));
    return g;
  }

  if (presetName === 'prop-cabinet') {
    const g = mkGroup('Cabinet');
    g.add(createRobloxPart('Block', { name: 'Body', size: [3.6, 5.2, 1.8], color: '#7D6F63', material: 'SmoothPlastic', position: [0, 2.6, 0] }));
    g.add(createRobloxPart('Block', { name: 'DoorL', size: [1.65, 4.8, 0.16], color: '#6B5F54', material: 'SmoothPlastic', position: [-0.88, 2.6, 0.94] }));
    g.add(createRobloxPart('Block', { name: 'DoorR', size: [1.65, 4.8, 0.16], color: '#6B5F54', material: 'SmoothPlastic', position: [0.88, 2.6, 0.94] }));
    return g;
  }

  if (presetName === 'prop-tv') {
    const g = mkGroup('TV');
    g.add(createRobloxPart('Block', { name: 'Stand', size: [4.2, 1.4, 1.5], color: '#424247', material: 'SmoothPlastic', position: [0, 0.7, 0] }));
    g.add(createRobloxPart('Block', { name: 'Screen', size: [4.6, 2.8, 0.28], color: '#1A1A1F', material: 'SmoothPlastic', position: [0, 2.9, 0] }));
    return g;
  }

  if (presetName === 'prop-box') {
    return createRobloxPart('Block', { name: `Crate_${kitCounter++}`, size: [2.2, 2.2, 2.2], color: '#A3835D', material: 'SmoothPlastic', position: [bx, by + 1.1, bz] });
  }

  if (presetName === 'prop-barrel') {
    return createRobloxPart('Cylinder', { name: `Barrel_${kitCounter++}`, size: [2.0, 3.0, 2.0], color: '#5A6978', material: 'Metal', position: [bx, by + 1.5, bz] });
  }

  return createRobloxPart('Block', { position: [bx, by + 0.5, bz] });
}
