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

    // Item 27: 4 hinged doors (0.2x1.4x2.2 at x=±2.45, pivot -1.1 on Z, 0..70°)
    const doorSpecs = [
      ['DoorFL', -2.45, 0.7], ['DoorFR', 2.45, 0.7],
      ['DoorRL', -2.45, -1.6], ['DoorRR', 2.45, -1.6]
    ];
    doorSpecs.forEach(([dn, dx, dz]) => {
      const d = createRobloxPart('Block', {
        name: dn,
        size: [0.2, 1.4, 2.2],
        color: '#0B5A94',
        material: 'SmoothPlastic',
        position: [dx, 2.2, dz],
        pivot: [0, 0, -1.1]
      });
      d.userData.hingeRangeDeg = [0, 70];
      group.add(d);
    });

    // Boot lid (4.6x0.15x2.0, pivot -1.0 on Z, 0..60°) & Bonnet (4.6x0.15x2.2, pivot -1.1 on Z, 0..45°)
    const boot = createRobloxPart('Block', {
      name: 'BootLid',
      size: [4.6, 0.15, 2.0],
      color: '#0D69AC',
      material: 'SmoothPlastic',
      position: [0, 2.32, -3.5],
      pivot: [0, 0, -1.0]
    });
    boot.userData.hingeRangeDeg = [0, 60];
    const bonnet = createRobloxPart('Block', {
      name: 'Bonnet',
      size: [4.6, 0.15, 2.2],
      color: '#0D69AC',
      material: 'SmoothPlastic',
      position: [0, 2.32, 3.1],
      pivot: [0, 0, -1.1]
    });
    bonnet.userData.hingeRangeDeg = [0, 45];
    group.add(boot, bonnet);

    // Front seats (1.1x1.0x1.1 at y=2.75, x=±0.95, z=0.6) & Rear bench (3.4x0.9x1.0 at y=2.7, z=-1.6)
    group.add(createRobloxPart('Block', { name: 'DriverSeat', size: [1.1, 1.0, 1.1], color: '#3E424A', material: 'SmoothPlastic', position: [-0.95, 2.75, 0.6] }));
    group.add(createRobloxPart('Block', { name: 'PassengerSeat', size: [1.1, 1.0, 1.1], color: '#3E424A', material: 'SmoothPlastic', position: [0.95, 2.75, 0.6] }));
    group.add(createRobloxPart('Block', { name: 'RearBench', size: [3.4, 0.9, 1.0], color: '#3E424A', material: 'SmoothPlastic', position: [0, 2.7, -1.6] }));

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
    // Left-hinged slab (pivot at x=-1.5 in world studs) with Handle parented inside so it swings with the door!
    const panel = createRobloxPart('Block', {
      name: 'DoorPanel',
      size: [3.0, 5.5, 0.3],
      color: '#8A5C3B',
      material: 'SmoothPlastic',
      position: [0, 2.75, 0],
      pivot: [-1.5, 0, 0]
    });
    panel.userData.hingeRangeDeg = [0, 90];
    // Handle uses inverse local scale of DoorPanel (3, 5.5, 0.3) so its world size stays exact 0.35 x 0.16 x 0.45 at (1.05, 2.6, 0.25)
    const handle = createRobloxPart('Block', {
      name: 'Handle',
      size: [0.35 / 3.0, 0.16 / 5.5, 0.45 / 0.3],
      color: '#D4A857',
      material: 'Metal',
      position: [1.05 / 3.0, -0.15 / 5.5, 0.25 / 0.3]
    });
    panel.add(handle);
    g.add(panel);
    return g;
  }

  if (presetName === 'prop-door-handle') {
    const g = mkGroup('DoorHandle');
    g.add(createRobloxPart('Block', { name: 'Plate', size: [0.5, 0.5, 0.15], color: '#787570', material: 'Metal', position: [0, 0.25, 0] }));
    const lever = createRobloxPart('Block', {
      name: 'Lever',
      size: [0.5, 0.15, 0.15],
      color: '#D4A857',
      material: 'Metal',
      position: [0.18, 0.25, 0.15],
      pivot: [-0.25, 0, 0]
    });
    lever.userData.hingeRangeDeg = [0, 45];
    g.add(lever);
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
    g.add(createRobloxPart('Block', { name: 'Headboard', size: [3.2, 2.5, 0.3], color: '#5E4835', material: 'SmoothPlastic', position: [0, 1.25, -3.55] }));
    g.add(createRobloxPart('Block', { name: 'Footboard', size: [3.2, 1.0, 0.3], color: '#5E4835', material: 'SmoothPlastic', position: [0, 0.5, 3.55] }));
    g.add(createRobloxPart('Block', { name: 'Mattress', size: [3.0, 0.7, 6.5], color: '#E8E6E0', material: 'SmoothPlastic', position: [0, 1.15, 0] }));
    g.add(createRobloxPart('Block', { name: 'Pillow', size: [2.4, 0.45, 1.3], color: '#D4D2CC', material: 'SmoothPlastic', position: [0, 1.72, -2.3] }));
    g.add(createRobloxPart('Block', { name: 'Blanket', size: [3.08, 0.25, 4.4], color: '#4674B8', material: 'SmoothPlastic', position: [0, 1.62, 1.0] }));
    return g;
  }

  if (presetName === 'prop-pillow') {
    const g = mkGroup('Pillow');
    g.add(createRobloxPart('Block', { name: 'Body', size: [2.4, 0.45, 1.3], color: '#E8E6E0', material: 'SmoothPlastic', position: [0, 0.225, 0] }));
    g.add(createRobloxPart('Block', { name: 'Seam', size: [2.46, 0.15, 1.36], color: '#C9C6BE', material: 'SmoothPlastic', position: [0, 0.225, 0] }));
    return g;
  }

  if (presetName === 'prop-blanket') {
    const g = mkGroup('Blanket');
    g.add(createRobloxPart('Block', { name: 'Top', size: [3.08, 0.25, 4.4], color: '#4674B8', material: 'SmoothPlastic', position: [0, 0.25, 0] }));
    g.add(createRobloxPart('Block', { name: 'FootDrop', size: [3.6, 0.5, 0.3], color: '#3E65A1', material: 'SmoothPlastic', position: [0, 0.12, 2.25] }));
    return g;
  }

  if (presetName === 'prop-school-desk') {
    const g = mkGroup('SchoolDesk');
    // 6 parts: Top 2x0.25x2, BookBox 1.8x0.8x1.6 with clear open gap under Top, 4 Legs
    g.add(createRobloxPart('Block', { name: 'Top', size: [2.0, 0.25, 2.0], color: '#B08960', material: 'SmoothPlastic', position: [0, 2.375, 0] }));
    g.add(createRobloxPart('Block', { name: 'BookBox', size: [1.8, 0.8, 1.6], color: '#7D6F63', material: 'SmoothPlastic', position: [0, 1.55, 0] }));
    [[-0.86, -0.86], [0.86, -0.86], [-0.86, 0.86], [0.86, 0.86]].forEach(([lx, lz], i) => {
      g.add(createRobloxPart('Block', { name: `Leg_${i + 1}`, size: [0.16, 2.25, 0.16], color: '#4A4D52', material: 'Metal', position: [lx, 1.125, lz] }));
    });
    return g;
  }

  if (presetName === 'prop-locker-bank') {
    const g = mkGroup('LockerBank');
    // 8 parts: Carcass (top, bottom, 2 sides, back) + 3 left-hinged doors 1.05x5.5x0.15 with 0.05 gaps
    g.add(createRobloxPart('Block', { name: 'Top', size: [3.5, 0.25, 1.5], color: '#5F7182', material: 'Metal', position: [0, 6.375, 0] }));
    g.add(createRobloxPart('Block', { name: 'Bottom', size: [3.5, 0.75, 1.5], color: '#4D5C6B', material: 'Metal', position: [0, 0.375, 0] }));
    g.add(createRobloxPart('Block', { name: 'SideL', size: [0.125, 5.5, 1.5], color: '#5F7182', material: 'Metal', position: [-1.6875, 3.5, 0] }));
    g.add(createRobloxPart('Block', { name: 'SideR', size: [0.125, 5.5, 1.5], color: '#5F7182', material: 'Metal', position: [1.6875, 3.5, 0] }));
    g.add(createRobloxPart('Block', { name: 'Back', size: [3.5, 5.5, 0.15], color: '#4D5C6B', material: 'Metal', position: [0, 3.5, -0.675] }));

    const makeLockerDoorTex = (num) => {
      const c = document.createElement('canvas');
      c.width = 128; c.height = 512;
      const ctx = c.getContext('2d');
      ctx.fillStyle = '#6C8094'; ctx.fillRect(0, 0, 128, 512);
      // High vent slots
      ctx.fillStyle = '#2B333C';
      for (let i = 0; i < 4; i++) ctx.fillRect(22, 40 + i * 20, 84, 9);
      // Locker number badge
      ctx.fillStyle = '#E8E6E0'; ctx.fillRect(42, 140, 44, 28);
      ctx.fillStyle = '#181A1F'; ctx.font = 'bold 20px sans-serif'; ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
      ctx.fillText(String(num), 64, 155);
      // Handle graphic on right side (same side on all 3 doors)
      ctx.fillStyle = '#2B333C'; ctx.fillRect(98, 250, 14, 48);
      const tex = new THREE.CanvasTexture(c);
      tex.colorSpace = THREE.SRGBColorSpace;
      return tex;
    };

    [-1.10, 0, 1.10].forEach((dx, idx) => {
      const door = createRobloxPart('Block', {
        name: `LockerDoor_${idx + 1}`,
        size: [1.05, 5.5, 0.15],
        color: '#6C8094',
        material: 'Metal',
        position: [dx, 3.5, 0.675],
        pivot: [-0.525, 0, 0]
      });
      door.userData.hingeRangeDeg = [0, 90];
      const tex = makeLockerDoorTex(101 + idx);
      const sideMat = new THREE.MeshStandardMaterial({ color: '#5F7182', roughness: 0.35, metalness: 0.85 });
      const frontMat = new THREE.MeshStandardMaterial({ map: tex, roughness: 0.35, metalness: 0.65 });
      door.material = [sideMat, sideMat, sideMat, sideMat, frontMat, sideMat];
      g.add(door);
    });
    return g;
  }

  if (presetName === 'prop-dresser') {
    const g = mkGroup('Dresser');
    // 7 parts: Top, 2 sides, back, 3 drawer boxes 3.6x0.8x1.8 (0.1 gaps, slide out 1.5 studs)
    g.add(createRobloxPart('Block', { name: 'Top', size: [4.0, 0.25, 2.0], color: '#8A6B4F', material: 'SmoothPlastic', position: [0, 2.875, 0] }));
    g.add(createRobloxPart('Block', { name: 'SideL', size: [0.2, 2.75, 1.9], color: '#785D45', material: 'SmoothPlastic', position: [-1.9, 1.375, -0.05] }));
    g.add(createRobloxPart('Block', { name: 'SideR', size: [0.2, 2.75, 1.9], color: '#785D45', material: 'SmoothPlastic', position: [1.9, 1.375, -0.05] }));
    g.add(createRobloxPart('Block', { name: 'Back', size: [4.0, 2.75, 0.15], color: '#6E553F', material: 'SmoothPlastic', position: [0, 1.375, -0.925] }));

    const mkHandleFace = () => {
      const c = document.createElement('canvas');
      c.width = 256; c.height = 64;
      const ctx = c.getContext('2d');
      ctx.fillStyle = '#9C7B5C'; ctx.fillRect(0, 0, 256, 64);
      ctx.fillStyle = '#383A40'; ctx.fillRect(102, 24, 52, 16);
      const t = new THREE.CanvasTexture(c);
      t.colorSpace = THREE.SRGBColorSpace;
      return t;
    };
    const faceTex = mkHandleFace();
    [0.5, 1.4, 2.3].forEach((dy, idx) => {
      const drw = createRobloxPart('Block', {
        name: `Drawer_${idx + 1}`,
        size: [3.6, 0.8, 1.8],
        color: '#9C7B5C',
        material: 'SmoothPlastic',
        position: [0, dy, 0.02]
      });
      drw.userData.slideRangeZ = [0, 1.5];
      const sideMat = new THREE.MeshStandardMaterial({ color: '#785D45', roughness: 0.28, metalness: 0.0 });
      const frontMat = new THREE.MeshStandardMaterial({ map: faceTex, roughness: 0.28, metalness: 0.0 });
      drw.material = [sideMat, sideMat, sideMat, sideMat, frontMat, sideMat];
      g.add(drw);
    });
    return g;
  }

  if (presetName === 'prop-fridge') {
    const g = mkGroup('Fridge');
    // 5 parts: Body, FreezerDoor (y=4.5..6.5), MainDoor (y=0..4.5), 2 vertical handles — split at 4.5, both left-hinged, open 100°
    g.add(createRobloxPart('Block', { name: 'Body', size: [2.5, 6.5, 2.25], color: '#DDE1E6', material: 'SmoothPlastic', position: [0, 3.25, -0.125] }));
    const freezer = createRobloxPart('Block', {
      name: 'FreezerDoor',
      size: [2.5, 1.95, 0.25],
      color: '#E8ECEF',
      material: 'SmoothPlastic',
      position: [0, 5.525, 1.125],
      pivot: [-1.25, 0, 0]
    });
    freezer.userData.hingeRangeDeg = [0, 100];
    const hFreezer = createRobloxPart('Block', {
      name: 'FreezerHandle',
      size: [0.16 / 2.5, 1.0 / 1.95, 0.24 / 0.25],
      color: '#636870',
      material: 'Metal',
      position: [1.02 / 2.5, -0.25 / 1.95, 0.24 / 0.25]
    });
    freezer.add(hFreezer);

    const mainDoor = createRobloxPart('Block', {
      name: 'MainDoor',
      size: [2.5, 4.45, 0.25],
      color: '#E8ECEF',
      material: 'SmoothPlastic',
      position: [0, 2.225, 1.125],
      pivot: [-1.25, 0, 0]
    });
    mainDoor.userData.hingeRangeDeg = [0, 100];
    const hMain = createRobloxPart('Block', {
      name: 'MainHandle',
      size: [0.16 / 2.5, 1.6 / 4.45, 0.24 / 0.25],
      color: '#636870',
      material: 'Metal',
      position: [1.02 / 2.5, 1.15 / 4.45, 0.24 / 0.25]
    });
    mainDoor.add(hMain);

    g.add(freezer, mainDoor);
    return g;
  }

  if (presetName === 'prop-shelf') {
    const g = mkGroup('Shelf');
    // 7 core parts: 2 sides, back, 4 shelves (1.2 clear under each shelf) + items on 2 shelves
    g.add(createRobloxPart('Block', { name: 'SideL', size: [0.2, 6.0, 1.0], color: '#785D45', material: 'SmoothPlastic', position: [-1.4, 3.0, 0] }));
    g.add(createRobloxPart('Block', { name: 'SideR', size: [0.2, 6.0, 1.0], color: '#785D45', material: 'SmoothPlastic', position: [1.4, 3.0, 0] }));
    g.add(createRobloxPart('Block', { name: 'Back', size: [3.0, 6.0, 0.12], color: '#634D39', material: 'SmoothPlastic', position: [0, 3.0, -0.44] }));
    [0.1, 1.5, 2.9, 4.3].forEach((sy, idx) => {
      g.add(createRobloxPart('Block', { name: `Shelf_${idx + 1}`, size: [2.6, 0.2, 0.96], color: '#8A6B4F', material: 'SmoothPlastic', position: [0, sy, 0] }));
    });
    // Items sitting on 2 shelves so it reads as a loaded shelf, not a ladder
    g.add(createRobloxPart('Block', { name: 'ShelfBox_1', size: [0.9, 0.7, 0.7], color: '#4674B8', material: 'SmoothPlastic', position: [-0.6, 1.95, 0.05] }));
    g.add(createRobloxPart('Block', { name: 'ShelfBooks_1', size: [0.7, 0.85, 0.75], color: '#B54A42', material: 'SmoothPlastic', position: [0.7, 3.425, 0.05] }));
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

  // --- Item 25: Classroom Kit (Plastic except glass) ---
  if (presetName === 'prop-classroom-kit') {
    const kit = mkGroup('ClassroomKit');
    kit.userData.isSceneKit = false;

    // 1. Chalkboard 12x6x0.3, bottom at y=3.0 (center 6.0), Plastic 1F3B2F, tray 12x0.2x0.6 fixed 0.4 below
    const board = new THREE.Group();
    board.name = 'Chalkboard';
    board.position.set(0, 0, -10);
    board.userData = { isRobloxObject: true, className: 'Model' };
    board.add(createRobloxPart('Block', { name: 'Board', size: [12, 6, 0.3], color: '#1F3B2F', material: 'Plastic', position: [0, 6.0, 0] }));
    board.add(createRobloxPart('Block', { name: 'Tray', size: [12, 0.2, 0.6], color: '#8A5A2B', material: 'Plastic', position: [0, 2.5, 0.3] }));
    kit.add(board);

    // 2. Teacher Desk 4x3x2, drawer fronts 1.8x0.9x0.15 at y=1.4 and 2.4 sliding 0..1.5 on Z, 8A5A2B
    const tdesk = new THREE.Group();
    tdesk.name = 'TeacherDesk';
    tdesk.position.set(0, 0, -5);
    tdesk.userData = { isRobloxObject: true, className: 'Model' };
    tdesk.add(createRobloxPart('Block', { name: 'DeskBody', size: [4, 3, 2], color: '#8A5A2B', material: 'Plastic', position: [0, 1.5, 0] }));
    [1.4, 2.4].forEach((dy, idx) => {
      const dr = createRobloxPart('Block', { name: `DrawerFront_${idx + 1}`, size: [1.8, 0.9, 0.15], color: '#7A4E24', material: 'Plastic', position: [1.0, dy, 1.075] });
      dr.userData.slideRangeZ = [0, 1.5];
      tdesk.add(dr);
    });
    kit.add(tdesk);

    // 3. Bookshelf 6x7x1.5, four shelves 5.8x0.15x1.4 at 1.5 intervals, sides 0.15, 8A5A2B
    const bs = new THREE.Group();
    bs.name = 'Bookshelf';
    bs.position.set(-10, 0, -10);
    bs.userData = { isRobloxObject: true, className: 'Model' };
    bs.add(createRobloxPart('Block', { name: 'SideL', size: [0.15, 7, 1.5], color: '#8A5A2B', material: 'Plastic', position: [-2.925, 3.5, 0] }));
    bs.add(createRobloxPart('Block', { name: 'SideR', size: [0.15, 7, 1.5], color: '#8A5A2B', material: 'Plastic', position: [2.925, 3.5, 0] }));
    bs.add(createRobloxPart('Block', { name: 'Back', size: [6, 7, 0.15], color: '#7A4E24', material: 'Plastic', position: [0, 3.5, -0.675] }));
    [1.5, 3.0, 4.5, 6.0].forEach((sy, idx) => {
      bs.add(createRobloxPart('Block', { name: `Shelf_${idx + 1}`, size: [5.8, 0.15, 1.4], color: '#8A5A2B', material: 'Plastic', position: [0, sy, 0] }));
    });
    kit.add(bs);

    // 4. Classroom Door 4x7x0.4, stiles 0.35, panel 3.3x6.8x0.3 pivot -1.65 (0..90), glass 2.4x3x0.1, lever 0.35x0.16x0.45 pivot -0.25 (0..45)
    const cdoor = new THREE.Group();
    cdoor.name = 'ClassroomDoor';
    cdoor.position.set(10, 0, -10);
    cdoor.userData = { isRobloxObject: true, className: 'Model' };
    cdoor.add(createRobloxPart('Block', { name: 'StileL', size: [0.35, 7, 0.4], color: '#6E4722', material: 'Plastic', position: [-1.825, 3.5, 0] }));
    cdoor.add(createRobloxPart('Block', { name: 'StileR', size: [0.35, 7, 0.4], color: '#6E4722', material: 'Plastic', position: [1.825, 3.5, 0] }));
    cdoor.add(createRobloxPart('Block', { name: 'Head', size: [4, 0.2, 0.4], color: '#6E4722', material: 'Plastic', position: [0, 6.9, 0] }));
    const cpanel = createRobloxPart('Block', {
      name: 'DoorPanel',
      size: [3.3, 6.8, 0.3],
      color: '#8A5A2B',
      material: 'Plastic',
      position: [0, 3.4, 0],
      pivot: [-1.65, 0, 0]
    });
    cpanel.userData.hingeRangeDeg = [0, 90];
    const cglass = createRobloxPart('Block', {
      name: 'DoorGlass',
      size: [2.4 / 3.3, 3.0 / 6.8, 0.1 / 0.3],
      color: '#9CB8D4',
      material: 'Glass',
      transparency: 0.65,
      position: [0, 1.3 / 6.8, 0]
    });
    const clever = createRobloxPart('Block', {
      name: 'Lever',
      size: [0.35 / 3.3, 0.16 / 6.8, 0.45 / 0.3],
      color: '#C7CCD1',
      material: 'Plastic',
      position: [1.2 / 3.3, -0.3 / 6.8, 0.25 / 0.3],
      pivot: [-0.25, 0, 0]
    });
    clever.userData.hingeRangeDeg = [0, 45];
    cpanel.add(cglass, clever);
    cdoor.add(cpanel);
    kit.add(cdoor);

    // 5. Corridor Locker Run 12x6.5x1.5, six doors 1.9x5.5x0.15 pivot -0.95 (0..90), Plastic 5F7182
    const lrun = new THREE.Group();
    lrun.name = 'CorridorLockerRun';
    lrun.position.set(0, 0, 4);
    lrun.userData = { isRobloxObject: true, className: 'Model' };
    lrun.add(createRobloxPart('Block', { name: 'Carcass', size: [12, 6.5, 1.35], color: '#5F7182', material: 'Plastic', position: [0, 3.25, -0.075] }));
    for (let i = 0; i < 6; i++) {
      const dx = -5.0 + i * 2.0;
      const ld = createRobloxPart('Block', {
        name: `LockerDoor_${i + 1}`,
        size: [1.9, 5.5, 0.15],
        color: '#6C8094',
        material: 'Plastic',
        position: [dx, 3.25, 0.675],
        pivot: [-0.95, 0, 0]
      });
      ld.userData.hingeRangeDeg = [0, 90];
      lrun.add(ld);
    }
    kit.add(lrun);
    return kit;
  }

  // --- Item 26: Indoor Props ---
  if (presetName === 'prop-ceiling-lamp') {
    const g = mkGroup('CeilingLamp');
    g.add(createRobloxPart('Block', { name: 'Plate', size: [3, 0.2, 3], color: '#D8DCE0', material: 'Plastic', position: [0, 8.0, 0] }));
    g.add(createRobloxPart('Block', { name: 'Stem', size: [0.2, 1.6, 0.2], color: '#5A5E63', material: 'Metal', position: [0, 7.2, 0] }));
    g.add(createRobloxPart('Block', { name: 'Shade', size: [2.4, 0.8, 2.4], color: '#ECE9DF', material: 'Plastic', position: [0, 6.4, 0] }));
    const bulb = createRobloxPart('Block', { name: 'Bulb', size: [1.2, 0.2, 1.2], color: '#FFF1C9', material: 'Neon', position: [0, 6.1, 0] });
    bulb.userData.isPractical = true;
    bulb.userData.practicalGroup = 'BUILDING';
    bulb.userData.practicalColor = '#FFF1C9';
    g.add(bulb);
    return g;
  }

  if (presetName === 'prop-table-lamp') {
    const g = mkGroup('TableLamp');
    g.add(createRobloxPart('Block', { name: 'Base', size: [0.8, 0.15, 0.8], color: '#4A4D52', material: 'Metal', position: [0, 0.075, 0] }));
    g.add(createRobloxPart('Block', { name: 'Stem', size: [0.15, 1.2, 0.15], color: '#5A5E63', material: 'Metal', position: [0, 0.75, 0] }));
    g.add(createRobloxPart('Block', { name: 'Shade', size: [1.2, 0.9, 1.2], color: '#EDE2C8', material: 'Fabric', position: [0, 1.75, 0] }));
    const bulb = createRobloxPart('Block', { name: 'Bulb', size: [0.35, 0.35, 0.35], color: '#FFDF9E', material: 'Neon', position: [0, 1.55, 0] });
    bulb.userData.isPractical = true;
    bulb.userData.practicalGroup = 'BUILDING';
    bulb.userData.practicalColor = '#FFDF9E';
    g.add(bulb);
    return g;
  }

  if (presetName === 'prop-rug') {
    return createRobloxPart('Block', { name: `Rug_${kitCounter++}`, size: [8, 0.08, 6], color: '#7A3B3B', material: 'Fabric', position: [bx, by + 0.04, bz] });
  }

  if (presetName === 'prop-curtains') {
    const g = mkGroup('Curtains');
    g.add(createRobloxPart('Block', { name: 'PanelL', size: [2.9, 5, 0.25], color: '#C9C2B4', material: 'Fabric', position: [-1.55, 2.5, 0] }));
    g.add(createRobloxPart('Block', { name: 'PanelR', size: [2.9, 5, 0.25], color: '#C9C2B4', material: 'Fabric', position: [1.55, 2.5, 0] }));
    g.add(createRobloxPart('Block', { name: 'Rod', size: [6.4, 0.12, 0.12], color: '#4A4D52', material: 'Metal', position: [0, 5.2, 0] }));
    return g;
  }

  if (presetName === 'prop-sofa') {
    const g = mkGroup('Sofa');
    g.add(createRobloxPart('Block', { name: 'Base', size: [7, 0.8, 3], color: '#4C6B8A', material: 'Fabric', position: [0, 0.4, 0] }));
    g.add(createRobloxPart('Block', { name: 'Back', size: [7, 1.8, 0.5], color: '#435E7A', material: 'Fabric', position: [0, 1.7, -1.25] }));
    g.add(createRobloxPart('Block', { name: 'ArmL', size: [0.6, 1.4, 3], color: '#435E7A', material: 'Fabric', position: [-3.2, 1.5, 0] }));
    g.add(createRobloxPart('Block', { name: 'ArmR', size: [0.6, 1.4, 3], color: '#435E7A', material: 'Fabric', position: [3.2, 1.5, 0] }));
    [-1.95, 0, 1.95].forEach((cx, i) => {
      g.add(createRobloxPart('Block', { name: `Cushion_${i + 1}`, size: [2.1, 0.4, 2.6], color: '#587899', material: 'Fabric', position: [cx, 1.0, 0.1] }));
    });
    return g;
  }

  if (presetName === 'prop-counter') {
    const g = mkGroup('Counter');
    g.add(createRobloxPart('Block', { name: 'Carcass', size: [8, 2.8, 2.0], color: '#8A5A2B', material: 'Wood', position: [0, 1.4, 0] }));
    g.add(createRobloxPart('Block', { name: 'Top', size: [8.2, 0.2, 2.2], color: '#2E3138', material: 'Concrete', position: [0, 2.9, 0] }));
    g.add(createRobloxPart('Block', { name: 'Sink', size: [2, 0.1, 1.4], color: '#B0B6BE', material: 'Metal', position: [-2, 3.02, 0] }));
    return g;
  }

  // --- Item 29: Handheld Props (all Plastic, snap to hand attach point (0, -1.65, 0) in arm pivot) ---
  const mkHandheld = (name, size, color) => {
    const p = createRobloxPart('Block', { name: `${name}_${kitCounter++}`, size, color, material: 'Plastic', position: [bx, by + size[1] / 2, bz] });
    p.userData.isHandheldProp = true;
    return p;
  };
  if (presetName === 'prop-phone') return mkHandheld('Phone', [0.9, 1.7, 0.15], '#1A1A1F');
  if (presetName === 'prop-backpack') return mkHandheld('Backpack', [1.4, 1.8, 0.8], '#4C6B8A');
  if (presetName === 'prop-burger') return mkHandheld('Burger', [1.0, 0.7, 1.0], '#B07A3C');
  if (presetName === 'prop-drink') return mkHandheld('Drink', [0.6, 1.4, 0.6], '#D9D3C3');
  if (presetName === 'prop-cash') return mkHandheld('Cash', [1.2, 0.05, 0.6], '#4B974B');

  return createRobloxPart('Block', { position: [bx, by + 0.5, bz] });
}
