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

  return createRobloxPart('Block', { position: [bx, by + 0.5, bz] });
}
