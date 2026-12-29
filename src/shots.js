import * as THREE from 'three';

let shotCounter = 1;

export const SHOT_TRANSITIONS = ['cut', 'linear', 'ease-in', 'ease-out', 'ease-in-out'];

function easeTransition(alpha, mode) {
  const t = Math.max(0, Math.min(1, alpha));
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
      transitionFrames: Math.max(0, Math.round(Number(shotData.transitionFrames ?? 0) || 0))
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

  // Compute raw world pose { position, quaternion, lookAt, up, fov } for any shot
  computeShotPose(shot, resolveObject) {
    const tmpCam = new THREE.PerspectiveCamera(shot.fov || 60, 9 / 16, 0.2, 1000);
    if (shot.type === 'attached' && shot.attachedRef && resolveObject) {
      const targetObj = resolveObject(shot.attachedRef);
      if (targetObj) {
        const pose = ShotManager.computeAttachedPose(targetObj, shot.localOffset, shot.localLookAt);
        if (pose) {
          tmpCam.position.copy(pose.position);
          tmpCam.up.copy(pose.up);
          tmpCam.lookAt(pose.lookAt);
          if (shot.roll) tmpCam.rotateZ(shot.roll);
          return {
            position: tmpCam.position.clone(),
            quaternion: tmpCam.quaternion.clone(),
            lookAt: pose.lookAt.clone(),
            up: pose.up.clone(),
            fov: shot.fov || 60
          };
        }
      }
    }
    const position = new THREE.Vector3(shot.position[0], shot.position[1], shot.position[2]);
    const lookAt = new THREE.Vector3(shot.target[0], shot.target[1], shot.target[2]);
    const up = new THREE.Vector3(0, 1, 0);
    tmpCam.position.copy(position);
    tmpCam.up.copy(up);
    tmpCam.lookAt(lookAt);
    if (shot.roll) tmpCam.rotateZ(shot.roll);
    return {
      position,
      quaternion: tmpCam.quaternion.clone(),
      lookAt,
      up,
      fov: shot.fov || 60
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
        const p0 = this.computeShotPose(prevShot, resolveObject);
        const p1 = this.computeShotPose(shot, resolveObject);
        cam.position.lerpVectors(p0.position, p1.position, eased);
        cam.quaternion.slerpQuaternions(p0.quaternion, p1.quaternion, eased);
        cam.fov = THREE.MathUtils.lerp(p0.fov, p1.fov, eased);
        cam.updateProjectionMatrix();
        if (orbitTargetOut) {
          orbitTargetOut.lerpVectors(p0.lookAt, p1.lookAt, eased);
        }
        return true;
      }
    }

    const pose = this.computeShotPose(shot, resolveObject);
    cam.fov = pose.fov;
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
        transitionFrames: s.transitionFrames || 0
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
      transitionFrames: Math.max(0, Math.round(Number(s.transitionFrames ?? 0) || 0))
    }));
  }
}
