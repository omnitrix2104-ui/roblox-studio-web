import * as THREE from 'three';

let shotCounter = 1;

export const SHOT_TRANSITIONS = ['cut', 'linear', 'ease-in', 'ease-out', 'ease-in-out', 'hold'];

function easeTransition(alpha, mode) {
  const t = Math.max(0, Math.min(1, alpha));
  if (mode === 'cut' || mode === 'hold') return 0;
  if (mode === 'ease-in') return t * t;
  if (mode === 'ease-out') return 1 - (1 - t) * (1 - t);
  if (mode === 'ease-in-out') {
    return t < 0.5 ? 2 * t * t : 1 - Math.pow(-2 * t + 2, 2) / 2;
  }
  return t; // linear
}

export class ShotManager {
  constructor() {
    this.shots = [];
    this.followShots = true;
  }

  getAll() {
    return this.shots;
  }

  getSorted() {
    return [...this.shots].sort((a, b) => a.inTime - b.inTime);
  }

  addShot(shotData) {
    const id = shotData.id || `shot_${Date.now()}_${shotCounter++}`;
    const transition = SHOT_TRANSITIONS.includes(shotData.transition) ? shotData.transition : 'cut';
    const shot = {
      id,
      name: shotData.name || `Shot ${this.shots.length + 1}`,
      inTime: Number(Math.max(0, shotData.inTime ?? 0).toFixed(2)),
      outTime: Number(Math.max(0.1, shotData.outTime ?? ((shotData.inTime ?? 0) + 3)).toFixed(2)),
      type: shotData.type === 'attached' ? 'attached' : 'free',
      // Free camera fields
      position: shotData.position ? [...shotData.position] : [16, 12, 20],
      target: shotData.target ? [...shotData.target] : [0, 3, 0],
      // Attached (Camera From Here) fields
      attachedRef: shotData.attachedRef || null,
      attachedLabel: shotData.attachedLabel || '',
      localOffset: shotData.localOffset ? [...shotData.localOffset] : [0, 0.15, 0.65],
      localLookAt: shotData.localLookAt ? [...shotData.localLookAt] : [0, 0.15, 10],
      fov: Number(shotData.fov ?? 60),
      roll: Number(shotData.roll ?? 0),
      // Optional transition from the previous shot into this shot
      transition,
      transitionFrames: Math.max(0, Math.round(Number(shotData.transitionFrames ?? 0) || 0)),
      // Camera move keys inside this shot: [{ time, position, lookAt, localOffset, localLookAt, fov, roll, easing }]
      cameraTrack: Array.isArray(shotData.cameraTrack) ? shotData.cameraTrack.map((k) => ({ ...k })) : []
    };
    if (shot.outTime <= shot.inTime) {
      shot.outTime = Number((shot.inTime + 0.5).toFixed(2));
    }
    this.shots.push(shot);
    return shot;
  }

  updateShot(id, patch = {}) {
    const shot = this.shots.find((s) => s.id === id);
    if (!shot) return null;
    if (patch.name !== undefined) shot.name = patch.name;
    if (patch.inTime !== undefined) shot.inTime = Number(Math.max(0, Number(patch.inTime) || 0).toFixed(2));
    if (patch.outTime !== undefined) shot.outTime = Number(Math.max(0.1, Number(patch.outTime) || 0.1).toFixed(2));
    if (patch.type !== undefined) shot.type = patch.type === 'attached' ? 'attached' : 'free';
    if (patch.position) shot.position = [...patch.position];
    if (patch.target) shot.target = [...patch.target];
    if (patch.attachedRef !== undefined) shot.attachedRef = patch.attachedRef;
    if (patch.attachedLabel !== undefined) shot.attachedLabel = patch.attachedLabel;
    if (patch.localOffset) shot.localOffset = [...patch.localOffset];
    if (patch.localLookAt) shot.localLookAt = [...patch.localLookAt];
    if (patch.fov !== undefined) shot.fov = Number(patch.fov);
    if (patch.roll !== undefined) shot.roll = Number(patch.roll);
    if (patch.transition !== undefined && SHOT_TRANSITIONS.includes(patch.transition)) {
      shot.transition = patch.transition;
    }
    if (patch.transitionFrames !== undefined) {
      shot.transitionFrames = Math.max(0, Math.min(300, Math.round(Number(patch.transitionFrames) || 0)));
    }
    return shot;
  }

  deleteShot(id) {
    const idx = this.shots.findIndex((s) => s.id === id);
    if (idx < 0) return false;
    this.shots.splice(idx, 1);
    return true;
  }

  moveShot(id, delta) {
    const idx = this.shots.findIndex((s) => s.id === id);
    if (idx < 0) return false;
    const nextIdx = idx + delta;
    if (nextIdx < 0 || nextIdx >= this.shots.length) return false;
    const [item] = this.shots.splice(idx, 1);
    this.shots.splice(nextIdx, 0, item);
    return true;
  }

  getShotAtTime(time) {
    const sorted = this.getSorted();
    let match = null;
    for (const s of sorted) {
      if (time >= s.inTime && time < s.outTime) {
        match = s;
      }
    }
    if (!match && sorted.length > 0) {
      const last = sorted[sorted.length - 1];
      if (Math.abs(time - last.outTime) < 0.03) {
        match = last;
      }
    }
    return match;
  }

  // Returns { shot, prevShot } for eased transitions between consecutive shots
  getShotContextAtTime(time) {
    const sorted = this.getSorted();
    let matchIdx = -1;
    for (let i = 0; i < sorted.length; i++) {
      const s = sorted[i];
      if (time >= s.inTime && time < s.outTime) {
        matchIdx = i;
      }
    }
    if (matchIdx < 0 && sorted.length > 0) {
      const lastIdx = sorted.length - 1;
      if (Math.abs(time - sorted[lastIdx].outTime) < 0.03) {
        matchIdx = lastIdx;
      }
    }
    if (matchIdx < 0) return { shot: null, prevShot: null };
    return {
      shot: sorted[matchIdx],
      prevShot: matchIdx > 0 ? sorted[matchIdx - 1] : null
    };
  }

  getNextDefaultWindow(duration) {
    if (this.shots.length === 0) {
      return { inTime: 0, outTime: Math.min(3, duration) };
    }
    const maxOut = Math.max(...this.shots.map((s) => s.outTime));
    const inTime = Math.min(maxOut, Math.max(0, duration - 1));
    const outTime = Math.min(duration, inTime + 3);
    return {
      inTime: Number(inTime.toFixed(2)),
      outTime: Number(Math.max(inTime + 0.5, outTime).toFixed(2))
    };
  }

  // Helper: computes world camera pose for an object-attached mount WITHOUT inheriting non-uniform scale!
  static computeAttachedPose(targetObj, localOffsetArr, localLookAtArr) {
    if (!targetObj) return null;
    targetObj.updateWorldMatrix(true, false);

    const worldPos = new THREE.Vector3();
    const worldQuat = new THREE.Quaternion();
    targetObj.getWorldPosition(worldPos);
    targetObj.getWorldQuaternion(worldQuat);

    const offset = new THREE.Vector3(...(localOffsetArr || [0, 0.15, 0.65])).applyQuaternion(worldQuat);
    const lookLocal = new THREE.Vector3(...(localLookAtArr || [0, 0.15, 10])).applyQuaternion(worldQuat);
    const up = new THREE.Vector3(0, 1, 0).applyQuaternion(worldQuat);

    return {
      position: worldPos.clone().add(offset),
      lookAt: worldPos.clone().add(lookLocal),
      up
    };
  }

  addCameraKey(shotId, keyData) {
    const shot = this.shots.find((s) => s.id === shotId);
    if (!shot) return null;
    if (!Array.isArray(shot.cameraTrack)) shot.cameraTrack = [];
    const t = Number(Math.max(shot.inTime, Math.min(shot.outTime, Number(keyData.time) || shot.inTime)).toFixed(2));
    const entry = {
      time: t,
      position: keyData.position ? [...keyData.position] : [...shot.position],
      lookAt: keyData.lookAt ? [...keyData.lookAt] : [...shot.target],
      localOffset: keyData.localOffset ? [...keyData.localOffset] : [...shot.localOffset],
      localLookAt: keyData.localLookAt ? [...keyData.localLookAt] : [...shot.localLookAt],
      fov: Number(keyData.fov ?? shot.fov ?? 60),
      roll: Number(keyData.roll ?? shot.roll ?? 0),
      easing: SHOT_TRANSITIONS.includes(keyData.easing) ? keyData.easing : 'linear'
    };
    const existing = shot.cameraTrack.findIndex((k) => Math.abs(k.time - t) < 0.03);
    if (existing >= 0) shot.cameraTrack[existing] = entry;
    else {
      shot.cameraTrack.push(entry);
      shot.cameraTrack.sort((a, b) => a.time - b.time);
    }
    return entry;
  }

  deleteCameraKey(shotId, index) {
    const shot = this.shots.find((s) => s.id === shotId);
    if (!shot || !Array.isArray(shot.cameraTrack)) return false;
    if (index < 0 || index >= shot.cameraTrack.length) return false;
    shot.cameraTrack.splice(index, 1);
    return true;
  }

  _evalCameraTrack(shot, time) {
    const keys = shot.cameraTrack;
    if (!Array.isArray(keys) || keys.length === 0 || time === null || time === undefined) {
      return {
        position: shot.position,
        lookAt: shot.target,
        localOffset: shot.localOffset,
        localLookAt: shot.localLookAt,
        fov: shot.fov ?? 60,
        roll: shot.roll ?? 0
      };
    }
    if (keys.length === 1 || time <= keys[0].time) return keys[0];
    const last = keys[keys.length - 1];
    if (time >= last.time) return last;

    for (let i = 0; i < keys.length - 1; i++) {
      const k0 = keys[i];
      const k1 = keys[i + 1];
      if (time >= k0.time && time <= k1.time) {
        const span = Math.max(0.0001, k1.time - k0.time);
        const eased = easeTransition((time - k0.time) / span, k0.easing || 'linear');
        const lerp3 = (a, b) => [
          THREE.MathUtils.lerp(a[0], b[0], eased),
          THREE.MathUtils.lerp(a[1], b[1], eased),
          THREE.MathUtils.lerp(a[2], b[2], eased)
        ];
        if ((k0.easing === 'cut' || k0.easing === 'hold') && time < k1.time - 0.0001) {
          return k0;
        }
        return {
          position: lerp3(k0.position || shot.position, k1.position || shot.position),
          lookAt: lerp3(k0.lookAt || shot.target, k1.lookAt || shot.target),
          localOffset: lerp3(k0.localOffset || shot.localOffset, k1.localOffset || shot.localOffset),
          localLookAt: lerp3(k0.localLookAt || shot.localLookAt, k1.localLookAt || shot.localLookAt),
          fov: THREE.MathUtils.lerp(Number(k0.fov ?? 60), Number(k1.fov ?? 60), eased),
          roll: THREE.MathUtils.lerp(Number(k0.roll ?? 0), Number(k1.roll ?? 0), eased)
        };
      }
    }
    return last;
  }

  // Compute raw world pose { position, quaternion, lookAt, up, fov, distance } at locked aspect 0.5625 (9:16)
  computeShotPose(shot, resolveObject, time = null) {
    const tmpCam = new THREE.PerspectiveCamera(shot.fov || 60, 0.5625, 0.2, 1000);
    const k = this._evalCameraTrack(shot, time);
    const fov = Number(k.fov ?? shot.fov ?? 60);
    const roll = Number(k.roll ?? shot.roll ?? 0);
    tmpCam.fov = fov;
    tmpCam.updateProjectionMatrix();

    if (shot.type === 'attached' && shot.attachedRef && resolveObject) {
      const targetObj = resolveObject(shot.attachedRef);
      if (targetObj) {
        const pose = ShotManager.computeAttachedPose(targetObj, k.localOffset || shot.localOffset, k.localLookAt || shot.localLookAt);
        if (pose) {
          tmpCam.position.copy(pose.position);
          tmpCam.up.copy(pose.up);
          tmpCam.lookAt(pose.lookAt);
          if (roll) tmpCam.rotateZ(roll);
          return {
            position: tmpCam.position.clone(),
            quaternion: tmpCam.quaternion.clone(),
            lookAt: pose.lookAt.clone(),
            up: pose.up.clone(),
            fov,
            distance: tmpCam.position.distanceTo(pose.lookAt)
          };
        }
      }
    }
    const posArr = k.position || shot.position;
    const lookArr = k.lookAt || shot.target;
    const position = new THREE.Vector3(posArr[0], posArr[1], posArr[2]);
    const lookAt = new THREE.Vector3(lookArr[0], lookArr[1], lookArr[2]);
    const up = new THREE.Vector3(0, 1, 0);
    tmpCam.position.copy(position);
    tmpCam.up.copy(up);
    tmpCam.lookAt(lookAt);
    if (roll) tmpCam.rotateZ(roll);
    return {
      position,
      quaternion: tmpCam.quaternion.clone(),
      lookAt,
      up,
      fov,
      distance: position.distanceTo(lookAt)
    };
  }

  applyShotToCamera(shot, cam, orbitTargetOut, resolveObject, prevShot = null, time = null, fps = 30) {
    if (!shot) return false;

    // Eased camera move from previous shot into current shot over transitionFrames
    if (
      prevShot &&
      time !== null &&
      shot.transition &&
      shot.transition !== 'cut' &&
      shot.transitionFrames > 0
    ) {
      const transDur = Math.min(shot.transitionFrames / fps, Math.max(0.01, shot.outTime - shot.inTime));
      const elapsed = time - shot.inTime;
      if (elapsed >= 0 && elapsed < transDur) {
        const alpha = elapsed / transDur;
        const eased = easeTransition(alpha, shot.transition);
        const p0 = this.computeShotPose(prevShot, resolveObject, prevShot.outTime);
        const p1 = this.computeShotPose(shot, resolveObject, shot.inTime);
        cam.position.lerpVectors(p0.position, p1.position, eased);
        cam.quaternion.slerpQuaternions(p0.quaternion, p1.quaternion, eased);
        cam.fov = THREE.MathUtils.lerp(p0.fov, p1.fov, eased);
        cam.aspect = 0.5625;
        cam.updateProjectionMatrix();
        if (orbitTargetOut) {
          orbitTargetOut.lerpVectors(p0.lookAt, p1.lookAt, eased);
        }
        return true;
      }
    }

    const pose = this.computeShotPose(shot, resolveObject, time);
    cam.fov = pose.fov;
    cam.aspect = 0.5625;
    cam.updateProjectionMatrix();
    cam.position.copy(pose.position);
    cam.quaternion.copy(pose.quaternion);
    if (orbitTargetOut) orbitTargetOut.copy(pose.lookAt);
    return true;
  }

  serialize() {
    return {
      followShots: this.followShots,
      shots: this.shots.map((s) => ({
        ...s,
        position: [...s.position],
        target: [...s.target],
        localOffset: [...s.localOffset],
        localLookAt: [...s.localLookAt],
        attachedRef: s.attachedRef ? { ...s.attachedRef } : null,
        transition: s.transition || 'cut',
        transitionFrames: s.transitionFrames || 0,
        cameraTrack: Array.isArray(s.cameraTrack) ? s.cameraTrack.map((k) => ({
          time: k.time,
          position: [...(k.position || s.position)],
          lookAt: [...(k.lookAt || s.target)],
          localOffset: [...(k.localOffset || s.localOffset)],
          localLookAt: [...(k.localLookAt || s.localLookAt)],
          fov: Number(k.fov ?? s.fov ?? 60),
          roll: Number(k.roll ?? s.roll ?? 0),
          easing: k.easing || 'linear'
        })) : []
      }))
    };
  }

  deserialize(data) {
    if (!data) {
      this.shots = [];
      return;
    }
    this.followShots = data.followShots !== undefined ? Boolean(data.followShots) : true;
    this.shots = (data.shots || []).map((s) => ({
      id: s.id || `shot_${Date.now()}_${shotCounter++}`,
      name: s.name || 'Shot',
      inTime: Number(s.inTime) || 0,
      outTime: Number(s.outTime) || 3,
      type: s.type === 'attached' ? 'attached' : 'free',
      position: Array.isArray(s.position) ? [...s.position] : [16, 12, 20],
      target: Array.isArray(s.target) ? [...s.target] : [0, 3, 0],
      attachedRef: s.attachedRef ? { ...s.attachedRef } : null,
      attachedLabel: s.attachedLabel || '',
      localOffset: Array.isArray(s.localOffset) ? [...s.localOffset] : [0, 0.15, 0.65],
      localLookAt: Array.isArray(s.localLookAt) ? [...s.localLookAt] : [0, 0.15, 10],
      fov: Number(s.fov ?? 60),
      roll: Number(s.roll ?? 0),
      transition: SHOT_TRANSITIONS.includes(s.transition) ? s.transition : 'cut',
      transitionFrames: Math.max(0, Math.round(Number(s.transitionFrames ?? 0) || 0)),
      cameraTrack: Array.isArray(s.cameraTrack) ? s.cameraTrack.map((k) => ({
        time: Number(k.time) || 0,
        position: Array.isArray(k.position) ? [...k.position] : (Array.isArray(s.position) ? [...s.position] : [16, 12, 20]),
        lookAt: Array.isArray(k.lookAt) ? [...k.lookAt] : (Array.isArray(s.target) ? [...s.target] : [0, 3, 0]),
        localOffset: Array.isArray(k.localOffset) ? [...k.localOffset] : [0, 0.15, 0.65],
        localLookAt: Array.isArray(k.localLookAt) ? [...k.localLookAt] : [0, 0.15, 10],
        fov: Number(k.fov ?? s.fov ?? 60),
        roll: Number(k.roll ?? s.roll ?? 0),
        easing: SHOT_TRANSITIONS.includes(k.easing) ? k.easing : 'linear'
      })) : []
    }));
  }
}
