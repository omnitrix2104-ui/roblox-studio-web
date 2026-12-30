import * as THREE from 'three';

function lerpColor(c0, c1, t) {
  return new THREE.Color().copy(c0).lerp(c1, Math.max(0, Math.min(1, t)));
}

export const DAY_PRESET = {
  mode: 'day',
  sunOn: true,
  sunIntensity: 2.2,
  sunColor: [1.0, 0.97, 0.9],
  sunElevationDeg: 55,
  skyHorizon: [0.55, 0.72, 0.92],
  skyTop: [0.32, 0.55, 0.88],
  ambientIntensity: 0.45,
  fogDensity: 0.010,
  exposure: 1.0,
  practicalsOn: false,
  windowEmissive: 0.0,
  neonEmissive: 0.0
};

export const NIGHT_PRESET = {
  mode: 'night',
  sunOn: false,
  moonIntensity: 1.85,
  moonColor: [0.68, 0.78, 1.0],
  moonElevationDeg: 40,
  skyHorizon: [0.22, 0.30, 0.50],
  skyTop: [0.12, 0.18, 0.36],
  ambientIntensity: 0.92,
  fogDensity: 0.007,
  exposure: 1.75,
  practicalsOn: true,
  windowEmissive: 1.1,
  neonEmissive: 1.6
};

export const PRACTICAL_GROUPS = ['STREET', 'BUILDING', 'VEHICLE'];

// Flat gradient sky dome (horizon -> top, zero clouds/noise/grime)
export function createSkyGradientDome() {
  const geo = new THREE.SphereGeometry(460, 24, 16);
  const mat = new THREE.ShaderMaterial({
    side: THREE.BackSide,
    depthWrite: false,
    uniforms: {
      uHorizon: { value: new THREE.Color(...DAY_PRESET.skyHorizon) },
      uTop: { value: new THREE.Color(...DAY_PRESET.skyTop) }
    },
    vertexShader: `
      varying vec3 vWorldPos;
      void main() {
        vec4 wp = modelMatrix * vec4(position, 1.0);
        vWorldPos = wp.xyz;
        gl_Position = projectionMatrix * viewMatrix * wp;
      }
    `,
    fragmentShader: `
      uniform vec3 uHorizon;
      uniform vec3 uTop;
      varying vec3 vWorldPos;
      void main() {
        float h = clamp(normalize(vWorldPos).y, 0.0, 1.0);
        float t = pow(h, 0.65);
        gl_FragColor = vec4(mix(uHorizon, uTop, t), 1.0);
      }
    `
  });
  const mesh = new THREE.Mesh(geo, mat);
  mesh.name = 'SkyGradientDome';
  mesh.userData = { isSkyDome: true };
  return mesh;
}

export class LightingController {
  constructor({ scene, renderer, sunLight, hemiLight, skyDome, workspace }) {
    this.scene = scene;
    this.renderer = renderer;
    this.sunLight = sunLight;
    this.hemiLight = hemiLight;
    this.skyDome = skyDome;
    this.workspace = workspace;

    this.mode = 'day'; // 'day' | 'night' | 'auto'
    this.hour = 14.0; // 0..24
    this.fogEnabled = true;

    // Group states: null = follow preset/auto, true/false = explicit override
    this.groupOverrides = { STREET: null, BUILDING: null, VEHICLE: null };
    // Per-light overrides keyed by practical id: { on: bool|null, intensity: number }
    this.lightOverrides = new Map();
    // Single timeline light switch events (NOT keyframes!):
    // Array<{ id, targetType: 'group'|'light', targetId, time, state: boolean }>
    this.events = [];
    // Time-of-day animated lighting track:
    // Array<{ id, time, exposure, ambientIntensity, sunIntensity, moonIntensity, skyHorizon, skyTop, fogDensity, hour, easing }>
    this.lightingTrack = [];

    // Discovered practical lights in workspace:
    // Array<{ id, label, group, mesh, baseColor, isWindow, isNeon, pointLight, fixtureKey }>
    this.practicals = [];
    this.activePointLights = [];
    this._currentSunElevDeg = 55;
    this._currentWindowEmissive = 0.0;
    this._currentNeonEmissive = 0.0;
    this._currentPracticalsDefaultOn = false;
    this._eventCounter = 1;
    this._lightKeyCounter = 1;
  }

  get sunElevationDeg() {
    return this._currentSunElevDeg;
  }

  // Compute smooth continuous lighting values for hour ∈ [0, 24]
  computeAutoState(hour) {
    const h = ((hour % 24) + 24) % 24;
    // Solar elevation curve: sunrise ~6:00, noon ~12:00 (55°), sunset ~18:00
    const sunRad = ((h - 6) / 12) * Math.PI;
    const rawElev = Math.sin(sunRad) * 55; // -55° .. +55°
    const sunElev = rawElev;
    const duskTrigger = sunElev < 4.0;

    // Day blend: 1 when elev >= 18°, 0 when elev <= -4°
    const dayFactor = Math.max(0, Math.min(1, (sunElev + 4) / 22));
    // Sunset warmth peak near elev = 4°
    const sunsetFactor = Math.max(0, 1 - Math.abs(sunElev - 4) / 14) * (sunElev > -8 ? 1 : 0);

    const dayHor = new THREE.Color(...DAY_PRESET.skyHorizon);
    const dayTop = new THREE.Color(...DAY_PRESET.skyTop);
    const nightHor = new THREE.Color(...NIGHT_PRESET.skyHorizon);
    const nightTop = new THREE.Color(...NIGHT_PRESET.skyTop);
    const duskHor = new THREE.Color(0.86, 0.56, 0.36);

    const skyHorizon = lerpColor(nightHor, dayHor, dayFactor).lerp(duskHor, sunsetFactor * 0.65);
    const skyTop = lerpColor(nightTop, dayTop, dayFactor);

    const sunColor = new THREE.Color(...DAY_PRESET.sunColor).lerp(new THREE.Color(1.0, 0.66, 0.38), sunsetFactor * 0.7);
    const moonColor = new THREE.Color(...NIGHT_PRESET.moonColor);

    const isDayLight = sunElev >= 2.0;
    const lightIntensity = isDayLight
      ? THREE.MathUtils.lerp(0.6, DAY_PRESET.sunIntensity, dayFactor)
      : NIGHT_PRESET.moonIntensity;
    const lightColor = isDayLight ? sunColor : moonColor;
    const lightElevDeg = isDayLight ? Math.max(6, sunElev) : NIGHT_PRESET.moonElevationDeg;
    const azimuthRad = ((h - 6) / 12) * Math.PI * 0.8 - 0.6;

    return {
      sunElevDeg: sunElev,
      isDayLight,
      lightIntensity,
      lightColor,
      lightElevDeg,
      azimuthRad,
      skyHorizon,
      skyTop,
      ambientIntensity: THREE.MathUtils.lerp(NIGHT_PRESET.ambientIntensity, DAY_PRESET.ambientIntensity, dayFactor),
      fogDensity: THREE.MathUtils.lerp(NIGHT_PRESET.fogDensity, DAY_PRESET.fogDensity, dayFactor),
      exposure: THREE.MathUtils.lerp(NIGHT_PRESET.exposure, DAY_PRESET.exposure, dayFactor),
      practicalsOn: duskTrigger,
      windowEmissive: duskTrigger ? NIGHT_PRESET.windowEmissive : 0.0,
      neonEmissive: duskTrigger ? NIGHT_PRESET.neonEmissive : 0.0
    };
  }

  applyDay() {
    this.mode = 'day';
    this.hour = 13.0;
    this.groupOverrides = { STREET: null, BUILDING: null, VEHICLE: null };
    this._applyPresetValues({
      sunElevDeg: DAY_PRESET.sunElevationDeg,
      isDayLight: true,
      lightIntensity: DAY_PRESET.sunIntensity,
      lightColor: new THREE.Color(...DAY_PRESET.sunColor),
      lightElevDeg: DAY_PRESET.sunElevationDeg,
      azimuthRad: 0.68,
      skyHorizon: new THREE.Color(...DAY_PRESET.skyHorizon),
      skyTop: new THREE.Color(...DAY_PRESET.skyTop),
      ambientIntensity: DAY_PRESET.ambientIntensity,
      fogDensity: DAY_PRESET.fogDensity,
      exposure: DAY_PRESET.exposure,
      practicalsOn: false,
      windowEmissive: 0.0,
      neonEmissive: 0.0
    });
  }

  applyNight() {
    this.mode = 'night';
    this.hour = 22.0;
    this.groupOverrides = { STREET: null, BUILDING: null, VEHICLE: null };
    this._applyPresetValues({
      sunElevDeg: -35,
      isDayLight: false,
      lightIntensity: NIGHT_PRESET.moonIntensity,
      lightColor: new THREE.Color(...NIGHT_PRESET.moonColor),
      lightElevDeg: NIGHT_PRESET.moonElevationDeg,
      azimuthRad: -0.9,
      skyHorizon: new THREE.Color(...NIGHT_PRESET.skyHorizon),
      skyTop: new THREE.Color(...NIGHT_PRESET.skyTop),
      ambientIntensity: NIGHT_PRESET.ambientIntensity,
      fogDensity: NIGHT_PRESET.fogDensity,
      exposure: NIGHT_PRESET.exposure,
      practicalsOn: true,
      windowEmissive: NIGHT_PRESET.windowEmissive,
      neonEmissive: NIGHT_PRESET.neonEmissive
    });
  }

  applyHour(hour) {
    this.mode = 'auto';
    this.hour = Math.max(0, Math.min(24, Number(hour) || 0));
    const st = this.computeAutoState(this.hour);
    this._applyPresetValues(st);
    return st;
  }

  _applyPresetValues(st) {
    this._currentSunElevDeg = st.sunElevDeg;
    this._currentPracticalsDefaultOn = st.practicalsOn;
    this._currentWindowEmissive = st.windowEmissive;
    this._currentNeonEmissive = st.neonEmissive;

    // Update sky dome gradient & matching FogExp2
    if (this.skyDome?.material?.uniforms) {
      this.skyDome.material.uniforms.uHorizon.value.copy(st.skyHorizon);
      this.skyDome.material.uniforms.uTop.value.copy(st.skyTop);
    }
    this.scene.background = st.skyHorizon.clone();
    if (this.fogEnabled) {
      this.scene.fog = new THREE.FogExp2(st.skyHorizon.getHex(), st.fogDensity);
    } else {
      this.scene.fog = null;
    }

    // Update directional sun/moon light position & colour
    const dist = 95;
    const elevRad = THREE.MathUtils.degToRad(st.lightElevDeg);
    this.sunLight.position.set(
      Math.cos(elevRad) * Math.sin(st.azimuthRad) * dist,
      Math.sin(elevRad) * dist,
      Math.cos(elevRad) * Math.cos(st.azimuthRad) * dist
    );
    this.sunLight.intensity = st.lightIntensity;
    this.sunLight.color.copy(st.lightColor);
    this.sunLight.castShadow = true;

    // Ambient fill at 0.45 (day) / 0.25 (night) of sky colour
    this.hemiLight.color.copy(st.skyHorizon);
    this.hemiLight.groundColor.copy(st.skyHorizon).multiplyScalar(0.55);
    this.hemiLight.intensity = st.ambientIntensity;

    // Renderer exposure (ACESFilmic)
    this.renderer.toneMappingExposure = st.exposure;

    this.applyPracticalStates();
  }

  // Scan workspace and classify every practical light fixture into STREET / BUILDING / VEHICLE
  scanPracticals() {
    // Clean up old attached PointLights that are no longer in workspace
    const found = [];
    let counter = 1;

    this.workspace.traverse((obj) => {
      if (!obj.isMesh) return;
      const name = (obj.name || '').toLowerCase();
      const parentName = (obj.parent?.name || '').toLowerCase();
      const matType = obj.userData?.materialType || '';

      let group = obj.userData?.practicalGroup || null;
      let isWindow = false;
      let isNeon = matType === 'Neon';
      let isPractical = !!obj.userData?.isPractical;

      if (!isPractical) {
        if (
          (parentName.includes('streetlight') && name.includes('bulb')) ||
          (parentName.includes('lamp') && name.includes('bulb')) ||
          (parentName.includes('trafficlight') && (name === 'red' || name === 'yellow' || name === 'green'))
        ) {
          isPractical = true;
          group = 'STREET';
        } else if (
          name.includes('headlight') ||
          name.includes('taillight') ||
          ((parentName.includes('car') || parentName.includes('bus')) && isNeon)
        ) {
          isPractical = true;
          group = 'VEHICLE';
        } else if (
          name.includes('window') ||
          name.includes('glassfront') ||
          name.includes('entranceglass') ||
          name.includes('siren') ||
          name.includes('bulb') ||
          isNeon
        ) {
          isPractical = true;
          group = 'BUILDING';
          isWindow = name.includes('window') || name.includes('glass');
        }
      } else {
        isWindow = !!obj.userData?.isWindowPractical || name.includes('window') || name.includes('glass');
      }

      if (!isPractical) return;

      const baseColor = obj.userData?.practicalColor || obj.userData?.brickColor || '#FFF3B0';
      const id = obj.userData?.practicalId || `${group.toLowerCase()}_${parentName || 'root'}_${obj.name}_${counter++}`;
      obj.userData.practicalId = id;
      obj.userData.isPractical = true;
      obj.userData.practicalGroup = group;
      obj.userData.practicalColor = baseColor;
      obj.userData.isWindowPractical = isWindow;

      // Clone material so toggling one fixture never mutates another mesh!
      if (obj.material && !obj.userData._matCloned) {
        obj.material = obj.material.clone();
        obj.userData._matCloned = true;
      }

      // Ensure bulb/lamp (non-window) fixtures have one real PointLight sitting inside the bulb (intensity 1.2, distance 12, decay 2)
      const isStreetLampBulb = group === 'STREET' && (name.includes('bulb') || parentName.includes('lamp') || parentName.includes('light'));
      let pointLight = obj.userData._pointLightRef || null;
      if (!isWindow && !pointLight) {
        pointLight = new THREE.PointLight(new THREE.Color(baseColor), 0, 12, 2);
        pointLight.castShadow = false;
        pointLight.visible = false;
        obj.add(pointLight);
        obj.userData._pointLightRef = pointLight;
      }

      // Street lamps also cast one crisp downward pavement pool via a real SpotLight controlled by the same switch!
      let poolLight = obj.userData._poolLightRef || null;
      if (isStreetLampBulb && !poolLight) {
        poolLight = new THREE.SpotLight(new THREE.Color(baseColor), 0, 26, Math.PI * 0.34, 0.55, 1.0);
        poolLight.position.set(0, -0.25, 0);
        poolLight.castShadow = false;
        poolLight.visible = false;
        const target = new THREE.Object3D();
        target.position.set(0, -14, 0);
        obj.add(target);
        poolLight.target = target;
        obj.add(poolLight);
        obj.userData._poolLightRef = poolLight;
      }

      const label = obj.parent && obj.parent !== this.workspace
        ? `${obj.parent.name} · ${obj.name}`
        : obj.name;

      found.push({
        id,
        label,
        group,
        mesh: obj,
        baseColor,
        isWindow,
        isNeon,
        isStreetLampBulb,
        pointLight,
        poolLight
      });
    });

    this.practicals = found;
    this.applyPracticalStates(this._lastEvalTime ?? null);
    return this.practicals;
  }

  getEffectiveState(practical, time = null) {
    // Priority: timeline event at or before `time` -> per-light override -> group override -> preset default
    let state = this._currentPracticalsDefaultOn;

    if (this.groupOverrides[practical.group] !== null && this.groupOverrides[practical.group] !== undefined) {
      state = this.groupOverrides[practical.group];
    }

    const perLight = this.lightOverrides.get(practical.id);
    if (perLight && perLight.on !== null && perLight.on !== undefined) {
      state = perLight.on;
    }

    if (time !== null && this.events.length > 0) {
      // Find latest event at or before `time` affecting this group or specific light
      const sorted = [...this.events].sort((a, b) => a.time - b.time);
      for (const ev of sorted) {
        if (ev.time <= time + 0.001) {
          if (ev.targetType === 'group' && ev.targetId === practical.group) {
            state = ev.state;
          } else if (ev.targetType === 'light' && ev.targetId === practical.id) {
            state = ev.state;
          }
        }
      }
    }

    const intensity = perLight?.intensity !== undefined ? perLight.intensity : 1.2;
    return { on: state, intensity };
  }

  applyPracticalStates(time = null) {
    if (time !== null) this._lastEvalTime = time;
    for (const p of this.practicals) {
      const { on, intensity } = this.getEffectiveState(p, time);
      const mat = p.mesh.material;
      if (!mat) continue;

      if (on) {
        const col = new THREE.Color(p.baseColor);
        if (p.isWindow) {
          const winColor = new THREE.Color(1.0, 0.86, 0.56);
          mat.color.copy(winColor);
          mat.emissive = winColor;
          mat.emissiveIntensity = Math.max(0.4, Math.min(1.6, this._currentWindowEmissive || 1.0));
          mat.roughness = 0.1;
          mat.opacity = 0.85;
        } else {
          mat.color.copy(col);
          mat.emissive = col;
          mat.emissiveIntensity = 1.6;
          mat.roughness = 0.25;
        }
        mat.needsUpdate = true;

        if (p.pointLight) {
          p.pointLight.color.copy(col);
          p.pointLight.intensity = intensity;
          p.pointLight.distance = 12;
          p.pointLight.decay = 2;
          p.pointLight.visible = intensity > 0.01;
        }
        if (p.poolLight) {
          p.poolLight.color.copy(col);
          p.poolLight.intensity = intensity * 32.0; // crisp visible pavement pool directly under each lamp
          p.poolLight.visible = intensity > 0.01;
        }
      } else {
        // Off state: fixture mesh STAYS visible! Glass reads flat pale grey, roughness 0.4, emissive 0, lights 0
        if (mat.emissive) {
          mat.emissive.setHex(0x000000);
          mat.emissiveIntensity = 0;
        }
        if (p.isWindow) {
          mat.color.set(p.mesh.userData?.brickColor || '#9CB8D4');
          mat.roughness = 0.1;
          mat.opacity = p.mesh.userData?.transparency !== undefined ? Math.max(0.15, 1 - p.mesh.userData.transparency) : 0.35;
        } else {
          mat.color.set('#B8BDC4');
          mat.roughness = 0.4;
        }
        mat.needsUpdate = true;

        if (p.pointLight) {
          p.pointLight.intensity = 0;
          p.pointLight.visible = false;
        }
        if (p.poolLight) {
          p.poolLight.intensity = 0;
          p.poolLight.visible = false;
        }
      }
    }
  }

  setGroupOverride(group, state) {
    if (!PRACTICAL_GROUPS.includes(group)) return;
    this.groupOverrides[group] = state; // true | false | null
    this.applyPracticalStates(this._lastEvalTime ?? null);
  }

  setLightOverride(id, patch = {}) {
    const cur = this.lightOverrides.get(id) || { on: null, intensity: 1.2 };
    if (patch.on !== undefined) cur.on = patch.on;
    if (patch.intensity !== undefined) cur.intensity = Math.max(0, Math.min(4, Number(patch.intensity) || 0));
    this.lightOverrides.set(id, cur);
    this.applyPracticalStates(this._lastEvalTime ?? null);
  }

  // Single timeline event (ON/OFF hold, NOT an animation curve)
  addEvent(targetType, targetId, time, state) {
    const t = Number(Math.max(0, time).toFixed(2));
    // Replace existing event at same timestamp for same target
    const idx = this.events.findIndex(
      (e) => e.targetType === targetType && e.targetId === targetId && Math.abs(e.time - t) < 0.05
    );
    const ev = {
      id: `lev_${Date.now()}_${this._eventCounter++}`,
      targetType,
      targetId,
      time: t,
      state: Boolean(state)
    };
    if (idx >= 0) this.events[idx] = ev;
    else {
      this.events.push(ev);
      this.events.sort((a, b) => a.time - b.time);
    }
    this.applyPracticalStates(t);
    return ev;
  }

  deleteEvent(id) {
    const idx = this.events.findIndex((e) => e.id === id);
    if (idx >= 0) {
      this.events.splice(idx, 1);
      this.applyPracticalStates();
      return true;
    }
    return false;
  }

  captureCurrentLightingKey(time, easing = 'linear') {
    const hor = this.skyDome?.material?.uniforms?.uHorizon?.value || new THREE.Color(...DAY_PRESET.skyHorizon);
    const top = this.skyDome?.material?.uniforms?.uTop?.value || new THREE.Color(...DAY_PRESET.skyTop);
    const isNight = this.mode === 'night' || this._currentSunElevDeg < 2;
    return {
      id: `lk_${Date.now()}_${this._lightKeyCounter++}`,
      time: Number(Math.max(0, time).toFixed(2)),
      exposure: Number(this.renderer.toneMappingExposure.toFixed(3)),
      ambientIntensity: Number(this.hemiLight.intensity.toFixed(3)),
      sunIntensity: isNight ? 0 : Number(this.sunLight.intensity.toFixed(3)),
      moonIntensity: isNight ? Number(this.sunLight.intensity.toFixed(3)) : 0,
      skyHorizon: [Number(hor.r.toFixed(3)), Number(hor.g.toFixed(3)), Number(hor.b.toFixed(3))],
      skyTop: [Number(top.r.toFixed(3)), Number(top.g.toFixed(3)), Number(top.b.toFixed(3))],
      fogDensity: this.scene.fog?.density !== undefined ? Number(this.scene.fog.density.toFixed(4)) : 0.01,
      hour: Number(this.hour.toFixed(2)),
      easing: easing || 'linear'
    };
  }

  addLightingKey(time, easing = 'linear') {
    const key = this.captureCurrentLightingKey(time, easing);
    const idx = this.lightingTrack.findIndex((k) => Math.abs(k.time - key.time) < 0.05);
    if (idx >= 0) this.lightingTrack[idx] = key;
    else {
      this.lightingTrack.push(key);
      this.lightingTrack.sort((a, b) => a.time - b.time);
    }
    return key;
  }

  deleteLightingKey(id) {
    const idx = this.lightingTrack.findIndex((k) => k.id === id);
    if (idx >= 0) {
      this.lightingTrack.splice(idx, 1);
      return true;
    }
    return false;
  }

  evaluateLightingTrack(time) {
    const keys = this.lightingTrack;
    if (!Array.isArray(keys) || keys.length === 0) return false;
    const ease = (alpha, mode) => {
      const a = Math.max(0, Math.min(1, alpha));
      if (mode === 'cut' || mode === 'hold') return 0;
      if (mode === 'ease-in') return a * a;
      if (mode === 'ease-out') return 1 - (1 - a) * (1 - a);
      if (mode === 'ease-in-out') return a < 0.5 ? 2 * a * a : 1 - Math.pow(-2 * a + 2, 2) / 2;
      return a;
    };

    let k = keys[0];
    if (keys.length === 1 || time <= keys[0].time) k = keys[0];
    else if (time >= keys[keys.length - 1].time) k = keys[keys.length - 1];
    else {
      for (let i = 0; i < keys.length - 1; i++) {
        const k0 = keys[i];
        const k1 = keys[i + 1];
        if (time >= k0.time && time <= k1.time) {
          const span = Math.max(0.0001, k1.time - k0.time);
          const e = ease((time - k0.time) / span, k0.easing || 'linear');
          if ((k0.easing === 'cut' || k0.easing === 'hold') && time < k1.time - 0.0001) {
            k = k0;
          } else {
            k = {
              exposure: THREE.MathUtils.lerp(k0.exposure, k1.exposure, e),
              ambientIntensity: THREE.MathUtils.lerp(k0.ambientIntensity, k1.ambientIntensity, e),
              sunIntensity: THREE.MathUtils.lerp(k0.sunIntensity, k1.sunIntensity, e),
              moonIntensity: THREE.MathUtils.lerp(k0.moonIntensity, k1.moonIntensity, e),
              skyHorizon: [0, 1, 2].map((c) => THREE.MathUtils.lerp(k0.skyHorizon[c], k1.skyHorizon[c], e)),
              skyTop: [0, 1, 2].map((c) => THREE.MathUtils.lerp(k0.skyTop[c], k1.skyTop[c], e)),
              fogDensity: THREE.MathUtils.lerp(k0.fogDensity, k1.fogDensity, e),
              hour: THREE.MathUtils.lerp(k0.hour ?? 13, k1.hour ?? 13, e)
            };
          }
          break;
        }
      }
    }

    const skyHor = new THREE.Color(...k.skyHorizon);
    const skyTop = new THREE.Color(...k.skyTop);
    const isDayLight = k.sunIntensity >= k.moonIntensity;
    const sunRad = (((k.hour ?? 13) - 6) / 12) * Math.PI;
    const elevDeg = Math.sin(sunRad) * 55;
    this._applyPresetValues({
      sunElevDeg: isDayLight ? Math.max(6, elevDeg) : elevDeg,
      isDayLight,
      lightIntensity: Math.max(k.sunIntensity, k.moonIntensity),
      lightColor: isDayLight ? new THREE.Color(...DAY_PRESET.sunColor) : new THREE.Color(...NIGHT_PRESET.moonColor),
      lightElevDeg: isDayLight ? Math.max(8, Math.abs(elevDeg)) : NIGHT_PRESET.moonElevationDeg,
      azimuthRad: (((k.hour ?? 13) - 6) / 12) * Math.PI * 0.8 - 0.6,
      skyHorizon: skyHor,
      skyTop,
      ambientIntensity: k.ambientIntensity,
      fogDensity: k.fogDensity,
      exposure: k.exposure,
      practicalsOn: elevDeg < 4.0 || !isDayLight,
      windowEmissive: (elevDeg < 4.0 || !isDayLight) ? NIGHT_PRESET.windowEmissive : 0.0,
      neonEmissive: (elevDeg < 4.0 || !isDayLight) ? NIGHT_PRESET.neonEmissive : 0.0
    });
    this.hour = k.hour ?? this.hour;
    return true;
  }

  serialize() {
    const overridesObj = {};
    for (const [k, v] of this.lightOverrides.entries()) {
      overridesObj[k] = { ...v };
    }
    return {
      mode: this.mode,
      hour: this.hour,
      fogEnabled: this.fogEnabled,
      groupOverrides: { ...this.groupOverrides },
      lightOverrides: overridesObj,
      events: this.events.map((e) => ({ ...e })),
      lightingTrack: this.lightingTrack.map((k) => ({ ...k, skyHorizon: [...k.skyHorizon], skyTop: [...k.skyTop] }))
    };
  }

  deserialize(data) {
    if (!data) return;
    this.fogEnabled = data.fogEnabled !== undefined ? Boolean(data.fogEnabled) : true;
    this.groupOverrides = data.groupOverrides ? { ...data.groupOverrides } : { STREET: null, BUILDING: null, VEHICLE: null };
    this.lightOverrides = new Map();
    if (data.lightOverrides) {
      Object.entries(data.lightOverrides).forEach(([k, v]) => {
        this.lightOverrides.set(k, { ...v });
      });
    }
    this.events = Array.isArray(data.events) ? data.events.map((e) => ({ ...e })) : [];
    this.lightingTrack = Array.isArray(data.lightingTrack)
      ? data.lightingTrack.map((k) => ({ ...k, skyHorizon: [...k.skyHorizon], skyTop: [...k.skyTop] }))
      : [];

    if (data.mode === 'night') this.applyNight();
    else if (data.mode === 'auto') this.applyHour(data.hour ?? 14);
    else this.applyDay();
  }
}
