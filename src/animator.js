import * as THREE from 'three';

export class KeyframeAnimator {
  constructor() {
    // Map<object.uuid, Array<{ time: number, pos: THREE.Vector3, quat: THREE.Quaternion, scale: THREE.Vector3 }>>
    this.tracks = new Map();
    this.objectMap = new Map();
    this.duration = 5.0;
  }

  addKeyframe(obj, time) {
    if (!obj) return;
    this.objectMap.set(obj.uuid, obj);
    const list = this.tracks.get(obj.uuid) || [];
    const t = Number(time.toFixed(2));
    const existingIdx = list.findIndex((k) => Math.abs(k.time - t) < 0.03);
    const key = {
      time: t,
      pos: obj.position.clone(),
      quat: obj.quaternion.clone(),
      scale: obj.scale.clone()
    };
    if (existingIdx >= 0) {
      list[existingIdx] = key;
    } else {
      list.push(key);
      list.sort((a, b) => a.time - b.time);
    }
    this.tracks.set(obj.uuid, list);
  }

  getKeyframesFor(obj) {
    if (!obj) return [];
    return this.tracks.get(obj.uuid) || [];
  }

  clearFor(obj) {
    if (!obj) return;
    this.tracks.delete(obj.uuid);
  }

  evaluate(time) {
    for (const [uuid, keys] of this.tracks.entries()) {
      const obj = this.objectMap.get(uuid);
      if (!obj || keys.length === 0) continue;

      if (keys.length === 1 || time <= keys[0].time) {
        obj.position.copy(keys[0].pos);
        obj.quaternion.copy(keys[0].quat);
        obj.scale.copy(keys[0].scale);
        continue;
      }

      const last = keys[keys.length - 1];
      if (time >= last.time) {
        obj.position.copy(last.pos);
        obj.quaternion.copy(last.quat);
        obj.scale.copy(last.scale);
        continue;
      }

      // Find surrounding keyframes
      for (let i = 0; i < keys.length - 1; i++) {
        const k0 = keys[i];
        const k1 = keys[i + 1];
        if (time >= k0.time && time <= k1.time) {
          const span = Math.max(0.0001, k1.time - k0.time);
          const alpha = (time - k0.time) / span;
          // Smoothstep easing for clean Roblox-style interpolation
          const smooth = alpha * alpha * (3 - 2 * alpha);
          obj.position.lerpVectors(k0.pos, k1.pos, smooth);
          obj.quaternion.slerpQuaternions(k0.quat, k1.quat, smooth);
          obj.scale.lerpVectors(k0.scale, k1.scale, smooth);
          break;
        }
      }
    }
  }
}
