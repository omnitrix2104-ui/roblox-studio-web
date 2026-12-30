import * as THREE from 'three';

export const EASING_MODES = ['cut', 'linear', 'ease-in', 'ease-out', 'ease-in-out', 'hold'];

export function applyEasing(alpha, easing = 'linear') {
  const t = Math.max(0, Math.min(1, alpha));
  if (easing === 'hold' || easing === 'cut') return 0;
  if (easing === 'ease-in') return t * t;
  if (easing === 'ease-out') return 1 - (1 - t) * (1 - t);
  if (easing === 'ease-in-out') {
    return t < 0.5 ? 2 * t * t : 1 - Math.pow(-2 * t + 2, 2) / 2;
  }
  return t; // linear
}

export class KeyframeAnimator {
  constructor() {
    // Map<object.uuid, Array<Keyframe>>
    // Keyframe: {
    //   time: number,
    //   pos: THREE.Vector3,
    //   quat: THREE.Quaternion,
    //   scale: THREE.Vector3,
    //   easing: 'linear' | 'ease-in' | 'ease-out' | 'hold',
    //   animState: string | null,
    //   visible: boolean
    // }
    this.tracks = new Map();
    this.objectMap = new Map();
    this.duration = 60.0;
  }

  setDuration(seconds) {
    const val = Math.max(1, Math.min(600, Number(seconds) || 60));
    this.duration = Number(val.toFixed(2));
    return this.duration;
  }

  hasTrack(obj) {
    if (!obj) return false;
    const list = this.tracks.get(obj.uuid);
    return !!(list && list.length > 0);
  }

  hasAnyTrackForRig(rig) {
    if (!rig?.userData?.isR6Rig) return false;
    if (this.hasTrack(rig)) return true;
    if (rig.userData.limbs) {
      for (const limb of Object.values(rig.userData.limbs)) {
        if (this.hasTrack(limb)) return true;
      }
    }
    return false;
  }

  addKeyframe(obj, time, options = {}) {
    if (!obj) return null;
    this.objectMap.set(obj.uuid, obj);
    const list = this.tracks.get(obj.uuid) || [];
    const t = Number(Math.max(0, Math.min(this.duration, time)).toFixed(2));
    const existingIdx = list.findIndex((k) => Math.abs(k.time - t) < 0.03);
    const prevEasing = existingIdx >= 0 ? list[existingIdx].easing : 'linear';
    const easing = EASING_MODES.includes(options.easing) ? options.easing : prevEasing;
    const animState = obj.userData?.isR6Rig
      ? (options.animState ?? obj.userData.activeAnim ?? 'custom')
      : (options.animState ?? null);
    const visible = options.visible !== undefined ? Boolean(options.visible) : Boolean(obj.visible);

    const rigForPose = obj.userData?.isR6Rig
      ? obj
      : (obj.userData?.isRobloxLimb && obj.userData?.parentRig ? obj.userData.parentRig : null);

    let jointRotations = null;
    let torsoY = null;
    let headY = null;
    if (rigForPose?.userData?.limbs) {
      jointRotations = {};
      Object.entries(rigForPose.userData.limbs).forEach(([name, limb]) => {
        jointRotations[name] = limb.quaternion.toArray();
      });
      torsoY = rigForPose.userData.limbs.Torso?.position.y ?? 3;
      headY = rigForPose.userData.limbs.Head?.position.y ?? 1.0;
    }

    const key = {
      time: t,
      pos: obj.position.clone(),
      quat: obj.quaternion.clone(),
      scale: obj.scale.clone(),
      easing,
      animState: rigForPose && obj.userData?.isR6Rig ? 'custom' : animState,
      visible,
      jointRotations,
      torsoY,
      headY,
      footIK: options.footIK !== undefined ? structuredClone(options.footIK) : (existingIdx >= 0 ? list[existingIdx].footIK : undefined),
      handIK: options.handIK !== undefined ? structuredClone(options.handIK) : (existingIdx >= 0 ? list[existingIdx].handIK : undefined),
      blendTime: options.blendTime !== undefined ? Number(options.blendTime) : (existingIdx >= 0 ? list[existingIdx].blendTime : undefined),
      lookAt: options.lookAt !== undefined ? structuredClone(options.lookAt) : (existingIdx >= 0 ? list[existingIdx].lookAt : undefined),
      faceWeights: options.faceWeights !== undefined ? structuredClone(options.faceWeights) : (existingIdx >= 0 ? list[existingIdx].faceWeights : undefined)
    };

    let resultIndex;
    if (existingIdx >= 0) {
      list[existingIdx] = key;
      resultIndex = existingIdx;
    } else {
      list.push(key);
      list.sort((a, b) => a.time - b.time);
      resultIndex = list.indexOf(key);
    }
    this.tracks.set(obj.uuid, list);
    return { key, index: resultIndex };
  }

  updateKeyframe(obj, index, patch = {}) {
    if (!obj) return null;
    const list = this.tracks.get(obj.uuid);
    if (!list || !list[index]) return null;
    const key = list[index];

    if (patch.easing && EASING_MODES.includes(patch.easing)) {
      key.easing = patch.easing;
    }
    if (patch.visible !== undefined) {
      key.visible = Boolean(patch.visible);
    }
    if (patch.animState !== undefined && obj.userData?.isR6Rig) {
      key.animState = patch.animState;
    }
    if (patch.time !== undefined) {
      key.time = Number(Math.max(0, Math.min(this.duration, Number(patch.time) || 0)).toFixed(2));
      list.sort((a, b) => a.time - b.time);
      return list.indexOf(key);
    }
    return index;
  }

  deleteKeyframe(obj, index) {
    if (!obj) return false;
    const list = this.tracks.get(obj.uuid);
    if (!list || index < 0 || index >= list.length) return false;
    list.splice(index, 1);
    if (list.length === 0) {
      this.tracks.delete(obj.uuid);
    }
    return true;
  }

  deleteKeyframeAt(obj, time) {
    if (!obj) return false;
    const list = this.tracks.get(obj.uuid);
    if (!list) return false;
    const idx = list.findIndex((k) => Math.abs(k.time - time) < 0.03);
    if (idx < 0) return false;
    return this.deleteKeyframe(obj, idx);
  }

  getKeyframesFor(obj) {
    if (!obj) return [];
    return this.tracks.get(obj.uuid) || [];
  }

  // Resolves an object's keyframe entries including R6 limb keys stored in the parent rig track's jointRotations[limbName].
  getResolvedKeyframeEntries(obj) {
    if (!obj) return [];
    const direct = (this.tracks.get(obj.uuid) || []).map((key, index) => ({
      ownerObj: obj,
      index,
      key,
      source: 'direct'
    }));

    const isLimb = Boolean(obj.userData?.isRobloxLimb && obj.userData?.parentRig);
    if (!isLimb) return direct;

    const rig = obj.userData.parentRig;
    const limbName = obj.name;
    const rigKeys = this.tracks.get(rig.uuid) || [];
    const merged = [...direct];

    rigKeys.forEach((key, index) => {
      if (!key?.jointRotations || !Array.isArray(key.jointRotations[limbName])) return;
      const dupIdx = merged.findIndex((e) => Math.abs(e.key.time - key.time) < 0.03);
      if (dupIdx < 0) {
        merged.push({
          ownerObj: rig,
          index,
          key,
          source: 'rig'
        });
      }
    });

    merged.sort((a, b) => a.key.time - b.key.time);
    return merged;
  }

  clearFor(obj) {
    if (!obj) return;
    this.tracks.delete(obj.uuid);
  }

  clearAll() {
    this.tracks.clear();
    this.objectMap.clear();
  }

  removeObject(obj) {
    if (!obj) return;
    this.tracks.delete(obj.uuid);
    this.objectMap.delete(obj.uuid);
  }

  copyTrack(srcObj, dstObj, posOffset = null) {
    if (!srcObj || !dstObj) return 0;
    const srcKeys = this.tracks.get(srcObj.uuid);
    if (!srcKeys || srcKeys.length === 0) return 0;
    this.objectMap.set(dstObj.uuid, dstObj);
    const cloned = srcKeys.map((k) => {
      const pos = k.pos.clone();
      if (posOffset) pos.add(posOffset);
      return {
        time: k.time,
        pos,
        quat: k.quat.clone(),
        scale: k.scale.clone(),
        easing: k.easing || 'linear',
        animState: k.animState ?? null,
        visible: k.visible !== undefined ? k.visible : true,
        jointRotations: k.jointRotations ? Object.fromEntries(Object.entries(k.jointRotations).map(([jn, q]) => [jn, [...q]])) : null,
        torsoY: k.torsoY ?? null,
        headY: k.headY ?? null
      };
    });
    this.tracks.set(dstObj.uuid, cloned);
    return cloned.length;
  }

  _applyJointPose(obj, k0, k1 = null, easedAlpha = 0) {
    const rig = obj?.userData?.isR6Rig
      ? obj
      : (obj?.userData?.isRobloxLimb && obj.userData.parentRig ? obj.userData.parentRig : null);
    if (!rig?.userData?.limbs) return;
    const limbs = rig.userData.limbs;
    const normHeadY = (v) => (v > 2.5 ? 1.0 : v);
    if (k0?.jointRotations && (!k1 || !k1.jointRotations)) {
      Object.entries(k0.jointRotations).forEach(([name, arr]) => {
        if (limbs[name] && Array.isArray(arr)) limbs[name].quaternion.fromArray(arr);
      });
      if (k0.torsoY !== null && k0.torsoY !== undefined && limbs.Torso) limbs.Torso.position.y = k0.torsoY;
      if (k0.headY !== null && k0.headY !== undefined && limbs.Head) limbs.Head.position.y = normHeadY(k0.headY);
      return;
    }
    if (k0?.jointRotations && k1?.jointRotations) {
      const q0 = new THREE.Quaternion();
      const q1 = new THREE.Quaternion();
      Object.keys(limbs).forEach((name) => {
        const a0 = k0.jointRotations[name];
        const a1 = k1.jointRotations[name];
        if (a0 && a1) {
          q0.fromArray(a0);
          q1.fromArray(a1);
          limbs[name].quaternion.slerpQuaternions(q0, q1, easedAlpha);
        } else if (a0) {
          limbs[name].quaternion.fromArray(a0);
        }
      });
      if (limbs.Torso && k0.torsoY !== null && k1.torsoY !== null) {
        limbs.Torso.position.y = THREE.MathUtils.lerp(k0.torsoY, k1.torsoY, easedAlpha);
      }
      if (limbs.Head && k0.headY !== null && k1.headY !== null) {
        limbs.Head.position.y = THREE.MathUtils.lerp(normHeadY(k0.headY), normHeadY(k1.headY), easedAlpha);
      }
    }
  }

  evaluate(time) {
    for (const [uuid, keys] of this.tracks.entries()) {
      const obj = this.objectMap.get(uuid);
      if (!obj || keys.length === 0) continue;

      if (keys.length === 1 || time <= keys[0].time) {
        const k = keys[0];
        obj.position.copy(k.pos);
        obj.quaternion.copy(k.quat);
        obj.scale.copy(k.scale);
        obj.visible = k.visible !== undefined ? k.visible : true;
        if (obj.userData?.isR6Rig && k.animState) {
          obj.userData.activeAnim = k.animState;
        }
        if (k.jointRotations) this._applyJointPose(obj, k);
        continue;
      }

      const last = keys[keys.length - 1];
      if (time >= last.time) {
        obj.position.copy(last.pos);
        obj.quaternion.copy(last.quat);
        obj.scale.copy(last.scale);
        obj.visible = last.visible !== undefined ? last.visible : true;
        if (obj.userData?.isR6Rig && last.animState) {
          obj.userData.activeAnim = last.animState;
        }
        if (last.jointRotations) this._applyJointPose(obj, last);
        continue;
      }

      // Find surrounding keyframes
      for (let i = 0; i < keys.length - 1; i++) {
        const k0 = keys[i];
        const k1 = keys[i + 1];
        if (time >= k0.time && time <= k1.time) {
          const span = Math.max(0.0001, k1.time - k0.time);
          const alpha = (time - k0.time) / span;
          const easing = k0.easing || 'linear';

          if (easing === 'hold' || easing === 'cut') {
            if (time >= k1.time - 0.0001) {
              obj.position.copy(k1.pos);
              obj.quaternion.copy(k1.quat);
              obj.scale.copy(k1.scale);
              if (k1.jointRotations) this._applyJointPose(obj, k1);
            } else {
              obj.position.copy(k0.pos);
              obj.quaternion.copy(k0.quat);
              obj.scale.copy(k0.scale);
              if (k0.jointRotations) this._applyJointPose(obj, k0);
            }
          } else {
            const eased = applyEasing(alpha, easing);
            obj.position.lerpVectors(k0.pos, k1.pos, eased);
            obj.quaternion.slerpQuaternions(k0.quat, k1.quat, eased);
            obj.scale.lerpVectors(k0.scale, k1.scale, eased);
            if (k0.jointRotations || k1.jointRotations) {
              this._applyJointPose(obj, k0, k1, eased);
            }
          }

          const activeKey = time >= k1.time - 0.0001 ? k1 : k0;
          obj.visible = activeKey.visible !== undefined ? activeKey.visible : true;
          if (obj.userData?.isR6Rig && (k0.jointRotations && k1.jointRotations)) {
            obj.userData.activeAnim = 'custom';
          } else if (obj.userData?.isR6Rig && activeKey.animState) {
            obj.userData.activeAnim = activeKey.animState;
          }
          break;
        }
      }
    }
  }

  serialize(getKeyForObject) {
    const serializedTracks = [];
    for (const [uuid, keys] of this.tracks.entries()) {
      const obj = this.objectMap.get(uuid);
      if (!obj || keys.length === 0) continue;
      const targetRef = getKeyForObject(obj);
      if (!targetRef) continue;
      serializedTracks.push({
        target: targetRef,
        keys: keys.map((k) => {
          const entry = {
            time: k.time,
            pos: k.pos.toArray(),
            quat: k.quat.toArray(),
            scale: k.scale.toArray(),
            easing: k.easing || 'linear',
            animState: k.animState ?? null,
            visible: k.visible !== undefined ? k.visible : true
          };
          if (k.jointRotations) {
            entry.jointRotations = k.jointRotations;
            entry.torsoY = k.torsoY;
            entry.headY = k.headY;
          }
          if (k.footIK) entry.footIK = structuredClone(k.footIK);
          if (k.handIK) entry.handIK = structuredClone(k.handIK);
          if (k.blendTime !== undefined) entry.blendTime = Number(k.blendTime);
          if (k.lookAt) entry.lookAt = structuredClone(k.lookAt);
          if (k.faceWeights) entry.faceWeights = structuredClone(k.faceWeights);
          return entry;
        })
      });
    }
    return {
      duration: this.duration,
      tracks: serializedTracks
    };
  }

  getActiveRigExtras(rig, time) {
    if (!rig) return {};
    const list = this.tracks.get(rig.uuid);
    if (!list || list.length === 0) return {};
    let k = list[0];
    for (let i = 0; i < list.length; i++) {
      if (list[i].time <= time + 0.001) k = list[i];
      else break;
    }
    return {
      footIK: k.footIK || null,
      handIK: k.handIK || null,
      blendTime: k.blendTime,
      lookAt: k.lookAt || null,
      faceWeights: k.faceWeights || null
    };
  }

  deserialize(data, resolveObject) {
    this.clearAll();
    if (!data) return;
    if (data.duration !== undefined) {
      this.setDuration(data.duration);
    }
    const tracks = data.tracks || [];
    for (const entry of tracks) {
      const obj = resolveObject(entry.target);
      if (!obj || !Array.isArray(entry.keys)) continue;
      this.objectMap.set(obj.uuid, obj);
      const list = entry.keys.map((k) => ({
        time: Number(k.time) || 0,
        pos: new THREE.Vector3().fromArray(k.pos || [0, 0, 0]),
        quat: new THREE.Quaternion().fromArray(k.quat || [0, 0, 0, 1]),
        scale: new THREE.Vector3().fromArray(k.scale || [1, 1, 1]),
        easing: EASING_MODES.includes(k.easing) ? k.easing : 'linear',
        animState: k.animState ?? null,
        visible: k.visible !== undefined ? Boolean(k.visible) : true,
        jointRotations: k.jointRotations ? Object.fromEntries(Object.entries(k.jointRotations).map(([jn, q]) => [jn, [...q]])) : null,
        torsoY: k.torsoY ?? null,
        headY: k.headY ?? null,
        footIK: k.footIK ? structuredClone(k.footIK) : undefined,
        handIK: k.handIK ? structuredClone(k.handIK) : undefined,
        blendTime: k.blendTime !== undefined ? Number(k.blendTime) : undefined,
        lookAt: k.lookAt ? structuredClone(k.lookAt) : undefined,
        faceWeights: k.faceWeights ? structuredClone(k.faceWeights) : undefined
      }));
      list.sort((a, b) => a.time - b.time);
      this.tracks.set(obj.uuid, list);
    }
  }
}
