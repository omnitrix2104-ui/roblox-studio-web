import * as THREE from 'three';

function lerpColor(c0, c1, t) {
  return new THREE.Color().copy(c0).lerp(c1, Math.max(0, Math.min(1, t)));
}

export const TONE_MAPPING_MAP = {
  Auto: THREE.ACESFilmicToneMapping,
  ACES: THREE.ACESFilmicToneMapping,
  AgX: THREE.AgXToneMapping ?? THREE.ACESFilmicToneMapping,
  Neutral: THREE.NeutralToneMapping ?? THREE.ACESFilmicToneMapping,
  None: THREE.NoToneMapping
};

export const DAY_PRESET = {
  mode: 'day',
  sunOn: true,
  sunIntensity: 2.2,
  sunColor: [1.0, 0.97, 0.9],
  sunElevationDeg: 55,
  skyHorizon: [0.55, 0.72, 0.92],
  skyTop: [0.22, 0.48, 0.88],
  ambientIntensity: 0.78,
  ambientColor: null, // follows skyHorizon by day
  fogDensity: 0.02,
  fogStart: 120,
  fogEnd: 420,
  exposureEV: 0.0,
  exposure: 1.0,
  practicalsOn: false,
  windowEmissive: 0.0,
  neonEmissive: 0.0
};

export const NIGHT_PRESET = {
  mode: 'night',
  sunOn: false,
  moonIntensity: 0.2,
  moonColor: [0.78, 0.86, 1.0],
  moonElevationDeg: 35,
  skyHorizon: [0.024, 0.036, 0.072],
  skyTop: [0.008, 0.012, 0.032],
  ambientIntensity: 0.35,
  ambientColor: '#1A2340',
  fogDensity: 0.02,
  fogStart: 100,
  fogEnd: 380,
  exposureEV: 0.0,
  exposure: 1.0,
  practicalsOn: true,
  windowEmissive: 0.9,
  neonEmissive: 1.6
};

export const PRACTICAL_GROUPS = ['STREET', 'BUILDING', 'VEHICLE'];

const _skyboxCache = new Map();

export const SKYBOX_THEMES = {
  day:      { top: '#2466CC', mid: '#5D9BE8', hor: '#B6D9FA', cloud: '#FFFFFF', cloudAlpha: 0.72, sun: '#FFF7D6', sunY: 0.30, stars: 0, moon: false },
  night:    { top: '#050918', mid: '#0C1632', hor: '#1A274A', cloud: '#1E2A44', cloudAlpha: 0.35, sun: null, stars: 480, moon: true },
  sunset:   { top: '#2B3568', mid: '#8A4E7A', hor: '#F28E4B', cloud: '#FFB878', cloudAlpha: 0.62, sun: '#FFE199', sunY: 0.44, stars: 40, moon: false },
  neon:     { top: '#070212', mid: '#1E0A3C', hor: '#5E1A8F', cloud: '#8E2DE2', cloudAlpha: 0.28, sun: null, stars: 260, moon: false, neon: true },
  overcast: { top: '#788496', mid: '#9CA6B4', hor: '#C4CCD6', cloud: '#DCE1E8', cloudAlpha: 0.85, sun: null, stars: 0, moon: false },
  dawn:     { top: '#3D568C', mid: '#8C7BA6', hor: '#F5B595', cloud: '#FFD9C2', cloudAlpha: 0.58, sun: '#FFE8CC', sunY: 0.45, stars: 25, moon: false },
  golden:   { top: '#4369A8', mid: '#9BA0B8', hor: '#F5BC70', cloud: '#FFE4B0', cloudAlpha: 0.60, sun: '#FFF0B8', sunY: 0.40, stars: 0, moon: false },
  storm:    { top: '#1A2029', mid: '#323B48', hor: '#525C6B', cloud: '#262D38', cloudAlpha: 0.88, sun: null, stars: 0, moon: false },
  foggy:    { top: '#9DA7B2', mid: '#BEC5CE', hor: '#DCE0E6', cloud: '#E8ECF0', cloudAlpha: 0.78, sun: null, stars: 0, moon: false },
  space:    { top: '#010105', mid: '#040610', hor: '#0D1328', cloud: '#3E2F78', cloudAlpha: 0.22, sun: null, stars: 720, moon: true, nebula: true }
};

export function createPresetSkyboxTexture(presetName = 'day') {
  const key = SKYBOX_THEMES[presetName] ? presetName : 'day';
  if (_skyboxCache.has(key)) return _skyboxCache.get(key);
  const t = SKYBOX_THEMES[key];

  const w = 1024;
  const h = 512;
  const c = document.createElement('canvas');
  c.width = w;
  c.height = h;
  const ctx = c.getContext('2d');

  // Vertical sky gradient (zenith -> mid -> horizon -> lower ground bounce)
  const g = ctx.createLinearGradient(0, 0, 0, h);
  g.addColorStop(0.0, t.top);
  g.addColorStop(0.32, t.mid);
  g.addColorStop(0.50, t.hor);
  g.addColorStop(0.58, t.hor);
  g.addColorStop(1.0, t.top);
  ctx.fillStyle = g;
  ctx.fillRect(0, 0, w, h);

  // Deterministic PRNG per preset
  let s = key.charCodeAt(0) * 997 + key.length * 131;
  const rnd = () => { s = (s * 1664525 + 1013904223) >>> 0; return s / 4294967296; };

  // Optional space nebula streak
  if (t.nebula) {
    ctx.save();
    const ng = ctx.createRadialGradient(w * 0.55, h * 0.26, 20, w * 0.55, h * 0.26, 280);
    ng.addColorStop(0.0, 'rgba(110, 72, 210, 0.36)');
    ng.addColorStop(0.5, 'rgba(42, 118, 210, 0.16)');
    ng.addColorStop(1.0, 'rgba(0, 0, 0, 0)');
    ctx.fillStyle = ng;
    ctx.fillRect(0, 0, w, h * 0.55);
    ctx.restore();
  }

  // Stars (night / space / sunset / dawn / neon)
  if (t.stars > 0) {
    for (let i = 0; i < t.stars; i++) {
      const sx = rnd() * w;
      const sy = rnd() * (h * 0.48);
      const rad = rnd() > 0.9 ? 1.8 : 0.9 + rnd() * 0.7;
      ctx.fillStyle = `rgba(255,255,255,${0.35 + rnd() * 0.65})`;
      ctx.beginPath();
      ctx.arc(sx, sy, rad, 0, Math.PI * 2);
      ctx.fill();
    }
  }

  // Neon horizon glow band
  if (t.neon) {
    const hg = ctx.createLinearGradient(0, h * 0.40, 0, h * 0.53);
    hg.addColorStop(0.0, 'rgba(236, 72, 153, 0)');
    hg.addColorStop(0.75, 'rgba(236, 72, 153, 0.35)');
    hg.addColorStop(1.0, 'rgba(168, 85, 247, 0.55)');
    ctx.fillStyle = hg;
    ctx.fillRect(0, h * 0.40, w, h * 0.13);
  }

  // Sun disc & soft atmospheric glow
  if (t.sun) {
    const sx = w * 0.62;
    const sy = h * (t.sunY ?? 0.32);
    const sg = ctx.createRadialGradient(sx, sy, 8, sx, sy, 110);
    sg.addColorStop(0.0, '#FFFFFF');
    sg.addColorStop(0.18, t.sun);
    sg.addColorStop(0.45, 'rgba(255,240,200,0.28)');
    sg.addColorStop(1.0, 'rgba(255,240,200,0.0)');
    ctx.fillStyle = sg;
    ctx.beginPath();
    ctx.arc(sx, sy, 110, 0, Math.PI * 2);
    ctx.fill();
  }

  // Moon disc
  if (t.moon) {
    const mx = w * 0.30;
    const my = h * 0.22;
    const mg = ctx.createRadialGradient(mx, my, 4, mx, my, 52);
    mg.addColorStop(0.0, '#F5F8FF');
    mg.addColorStop(0.28, '#DCE8FF');
    mg.addColorStop(0.55, 'rgba(180,205,255,0.20)');
    mg.addColorStop(1.0, 'rgba(180,205,255,0)');
    ctx.fillStyle = mg;
    ctx.beginPath();
    ctx.arc(mx, my, 52, 0, Math.PI * 2);
    ctx.fill();
  }

  // Fluffy layered cumulus clouds (wrapped seamlessly across x=0 and x=w!)
  if (t.cloudAlpha > 0 && !t.nebula) {
    const cloudCount = key === 'overcast' || key === 'storm' ? 32 : 20;
    for (let i = 0; i < cloudCount; i++) {
      const cx = rnd() * w;
      const cy = h * (0.14 + rnd() * 0.30);
      const cw = 60 + rnd() * 110;
      const ch = 16 + rnd() * 26;
      const drawPuffSet = (ox) => {
        ctx.save();
        ctx.globalAlpha = t.cloudAlpha * (0.55 + rnd() * 0.45);
        ctx.fillStyle = t.cloud;
        for (let p = 0; p < 5; p++) {
          const px = ox + (p - 2) * (cw * 0.18) + (rnd() - 0.5) * 14;
          const py = cy + (Math.abs(p - 2) * 3.5) + (rnd() - 0.5) * 6;
          const rx = cw * (0.20 + rnd() * 0.12);
          const ry = ch * (0.45 + rnd() * 0.35);
          ctx.beginPath();
          ctx.ellipse(px, py, rx, ry, 0, 0, Math.PI * 2);
          ctx.fill();
        }
        // Soft underside shading for depth
        ctx.globalAlpha = t.cloudAlpha * 0.18;
        ctx.fillStyle = key === 'storm' ? '#0F131A' : '#5E7290';
        ctx.beginPath();
        ctx.ellipse(ox, cy + ch * 0.42, cw * 0.48, ch * 0.28, 0, 0, Math.PI * 2);
        ctx.fill();
        ctx.restore();
      };
      drawPuffSet(cx);
      if (cx < cw) drawPuffSet(cx + w);
      if (cx > w - cw) drawPuffSet(cx - w);
    }
  }

  const tex = new THREE.CanvasTexture(c);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.mapping = THREE.EquirectangularReflectionMapping;
  tex.needsUpdate = true;
  _skyboxCache.set(key, tex);
  return tex;
}

// Sky dome supporting BOTH real preset skybox textures AND live hour-gradient blending
export function createSkyGradientDome() {
  const geo = new THREE.SphereGeometry(460, 32, 20);
  const initialTex = createPresetSkyboxTexture('day');
  const mat = new THREE.ShaderMaterial({
    side: THREE.BackSide,
    depthWrite: false,
    uniforms: {
      uHorizon: { value: new THREE.Color(...DAY_PRESET.skyHorizon) },
      uTop: { value: new THREE.Color(...DAY_PRESET.skyTop) },
      uMap: { value: initialTex },
      uUseMap: { value: 1.0 }
    },
    vertexShader: `
      varying vec3 vWorldPos;
      varying vec2 vUv;
      void main() {
        vUv = uv;
        vec4 wp = modelMatrix * vec4(position, 1.0);
        vWorldPos = wp.xyz;
        gl_Position = projectionMatrix * viewMatrix * wp;
      }
    `,
    fragmentShader: `
      uniform vec3 uHorizon;
      uniform vec3 uTop;
      uniform sampler2D uMap;
      uniform float uUseMap;
      varying vec3 vWorldPos;
      varying vec2 vUv;
      void main() {
        float h = clamp(normalize(vWorldPos).y, 0.0, 1.0);
        float t = pow(h, 0.65);
        vec3 grad = mix(uHorizon, uTop, t);
        vec3 mapCol = texture2D(uMap, vUv).rgb;
        gl_FragColor = vec4(mix(grad, mapCol, clamp(uUseMap, 0.0, 1.0)), 1.0);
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

    // Item 17: Exposure EV, Tone Mapping, Ambient, Moon & Linear Fog
    this.exposureEV = 0.0; // -4..+4
    this.toneMapping = 'ACES'; // 'Auto' | 'ACES' | 'AgX' | 'Neutral' | 'None'
    this.ambientIntensity = DAY_PRESET.ambientIntensity; // 0..2 (1.0 day, 0.35 night)
    this.ambientColor = null; // null = follow sky horizon by day, '#1A2340' at night
    this.nightAmbientColor = '#1A2340';
    this.moonIntensity = NIGHT_PRESET.moonIntensity; // 0..2 (default 0.15)
    this.fogDensity = DAY_PRESET.fogDensity; // 0..1 (0 = none, 0.02 clear day)
    this.fogColor = null; // null = sky horizon at current hour
    this.fogStart = DAY_PRESET.fogStart; // 10..250 studs
    this.fogEnd = DAY_PRESET.fogEnd; // 40..500 studs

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
    this._lastSkyHorizon = new THREE.Color(...DAY_PRESET.skyHorizon);
    this._eventCounter = 1;
    this._lightKeyCounter = 1;
  }

  get sunElevationDeg() {
    return this._currentSunElevDeg;
  }

  applyToneMapping() {
    if (!this.renderer) return;
    const mode = TONE_MAPPING_MAP[this.toneMapping] !== undefined ? this.toneMapping : 'ACES';
    this.toneMapping = mode;
    this.renderer.toneMapping = TONE_MAPPING_MAP[mode];
    this.renderer.toneMappingExposure = Math.pow(2, Math.max(-4, Math.min(4, Number(this.exposureEV) || 0)));
  }

  setExposureEV(ev) {
    this.exposureEV = Math.max(-4, Math.min(4, Number(ev) || 0));
    this.applyToneMapping();
  }

  setToneMapping(mode) {
    this.toneMapping = TONE_MAPPING_MAP[mode] !== undefined ? mode : 'ACES';
    this.applyToneMapping();
  }

  setAmbient({ intensity, color } = {}) {
    if (intensity !== undefined) {
      this.ambientIntensity = Math.max(0, Math.min(2, Number(intensity)));
      this.hemiLight.intensity = this.ambientIntensity;
    }
    if (color !== undefined) {
      if (color === null || color === '') {
        this.ambientColor = null;
      } else {
        this.ambientColor = color;
        if (this.mode === 'night' || this._currentSunElevDeg < 2) {
          this.nightAmbientColor = color;
        }
      }
      const c = this.ambientColor ? new THREE.Color(this.ambientColor) : this._lastSkyHorizon.clone();
      this.hemiLight.color.copy(c);
      this.hemiLight.groundColor.copy(c).multiplyScalar(0.65);
    }
  }

  setMoonIntensity(val) {
    this.moonIntensity = Math.max(0, Math.min(2, Number(val)));
    if (this.mode === 'night' || this._currentSunElevDeg < 2) {
      this.sunLight.intensity = this.moonIntensity;
    }
  }

  setFog({ density, color, start, end } = {}) {
    if (density !== undefined) this.fogDensity = Math.max(0, Math.min(1, Number(density)));
    if (color !== undefined) this.fogColor = color === null || color === '' ? null : color;
    if (start !== undefined) this.fogStart = Math.max(10, Math.min(200, Number(start)));
    if (end !== undefined) this.fogEnd = Math.max(40, Math.min(500, Number(end)));
    if (this.fogEnd < this.fogStart + 5) this.fogEnd = this.fogStart + 5;
    this._applyLinearFog(this._lastSkyHorizon);
  }

  _applyLinearFog(skyHorizon) {
    if (!this.fogEnabled || this.fogDensity <= 0.0001) {
      this.scene.fog = null;
      return;
    }
    const baseColor = this.fogColor ? new THREE.Color(this.fogColor) : skyHorizon;
    const near = Math.max(10, Math.min(250, this.fogStart));
    const baseFar = Math.max(near + 5, Math.min(500, this.fogEnd));
    // Density 0.15 matches exact [near..baseFar]; lower density (e.g. 0.02) pushes fog far past the street!
    const densityScale = 0.15 / Math.max(0.005, this.fogDensity);
    const far = Math.max(near + 5, near + (baseFar - near) * densityScale);
    if (this.scene.fog && this.scene.fog.isFog) {
      this.scene.fog.color.copy(baseColor);
      this.scene.fog.near = near;
      this.scene.fog.far = far;
    } else {
      this.scene.fog = new THREE.Fog(baseColor.getHex(), near, far);
    }
  }

  // Compute smooth continuous lighting values for hour ∈ [0, 24]
  computeAutoState(hour) {
    const h = ((hour % 24) + 24) % 24;
    // Solar elevation curve: sunrise ~5:30, noon 12:00 (78°, shortest shadow!), sunset ~18:30
    const sunRad = ((h - 5.5) / 13.0) * Math.PI;
    const sunElev = Math.sin(sunRad) * 78; // -78° .. +78°
    const duskTrigger = sunElev < 6.0;

    // Day blend: 1 when elev >= 22°, 0 when elev <= -8°
    const dayFactor = Math.max(0, Math.min(1, (sunElev + 8) / 30));
    // Warm sunrise/sunset tint near horizon (strongest at hours 6 & 18)
    const sunsetFactor = Math.max(0, 1 - Math.abs(sunElev - 6) / 24) * (sunElev > -12 ? 1 : 0);

    const dayHor = new THREE.Color(...DAY_PRESET.skyHorizon);
    const dayTop = new THREE.Color(...DAY_PRESET.skyTop);
    const nightHor = new THREE.Color(...NIGHT_PRESET.skyHorizon);
    const nightTop = new THREE.Color(...NIGHT_PRESET.skyTop);
    const duskHor = new THREE.Color(0.95, 0.54, 0.30);
    const duskTop = new THREE.Color(0.24, 0.32, 0.58);

    const skyHorizon = lerpColor(nightHor, dayHor, dayFactor).lerp(duskHor, sunsetFactor * 0.78);
    const skyTop = lerpColor(nightTop, dayTop, dayFactor).lerp(duskTop, sunsetFactor * 0.50);

    const sunColor = new THREE.Color(...DAY_PRESET.sunColor).lerp(new THREE.Color(1.0, 0.60, 0.32), sunsetFactor * 0.85);
    const moonColor = new THREE.Color(...NIGHT_PRESET.moonColor);

    const isDayLight = sunElev >= 0.0;
    // Full East (+X, h=6) -> South-Overhead (Z, h=12) -> West (-X, h=18) azimuth sweep
    const dayT = Math.max(0, Math.min(1, (h - 5.5) / 13.0));
    const azimuthRad = THREE.MathUtils.lerp(Math.PI * 0.52, -Math.PI * 0.52, dayT);
    const lightIntensity = isDayLight
      ? THREE.MathUtils.lerp(1.15, DAY_PRESET.sunIntensity, Math.pow(dayFactor, 0.7))
      : this.moonIntensity;
    const lightColor = isDayLight ? sunColor : moonColor;
    // Keep actual sun angle down to 8° at dawn/dusk so shadows stretch dramatically long!
    const lightElevDeg = isDayLight ? Math.max(8, sunElev) : Math.max(14, Math.abs(sunElev));
    const lightAzimuthRad = isDayLight ? azimuthRad : azimuthRad + Math.PI;

    const nightAmbCol = new THREE.Color(this.nightAmbientColor || '#1A2340');
    const ambCol = lerpColor(nightAmbCol, skyHorizon, dayFactor);
    const ambientIntensity = THREE.MathUtils.lerp(
      NIGHT_PRESET.ambientIntensity,
      DAY_PRESET.ambientIntensity,
      dayFactor
    ) + sunsetFactor * 0.14;

    return {
      sunElevDeg: sunElev,
      isDayLight,
      lightIntensity,
      lightColor,
      lightElevDeg,
      azimuthRad: lightAzimuthRad,
      skyHorizon,
      skyTop,
      ambientIntensity: Math.min(2, ambientIntensity),
      ambientColor: ambCol,
      fogDensity: this.fogDensity,
      exposureEV: this.exposureEV,
      practicalsOn: duskTrigger,
      windowEmissive: duskTrigger ? NIGHT_PRESET.windowEmissive : 0.0,
      neonEmissive: duskTrigger ? NIGHT_PRESET.neonEmissive : 0.0
    };
  }

  applyDay() {
    this.mode = 'day';
    this.hour = 13.0;
    this.exposureEV = DAY_PRESET.exposureEV;
    this.ambientIntensity = DAY_PRESET.ambientIntensity;
    this.ambientColor = null;
    this.fogDensity = DAY_PRESET.fogDensity;
    this.fogStart = DAY_PRESET.fogStart;
    this.fogEnd = DAY_PRESET.fogEnd;
    this.fogColor = null;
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
      ambientIntensity: this.ambientIntensity,
      ambientColor: null,
      fogDensity: this.fogDensity,
      exposureEV: this.exposureEV,
      practicalsOn: false,
      windowEmissive: 0.0,
      neonEmissive: 0.0
    });
  }

  applyNight() {
    this.mode = 'night';
    this.hour = 22.0;
    this.exposureEV = NIGHT_PRESET.exposureEV;
    this.ambientIntensity = NIGHT_PRESET.ambientIntensity;
    this.nightAmbientColor = NIGHT_PRESET.ambientColor;
    this.ambientColor = NIGHT_PRESET.ambientColor;
    this.moonIntensity = NIGHT_PRESET.moonIntensity;
    this.fogDensity = NIGHT_PRESET.fogDensity;
    this.fogStart = NIGHT_PRESET.fogStart;
    this.fogEnd = NIGHT_PRESET.fogEnd;
    this.fogColor = null;
    this.groupOverrides = { STREET: null, BUILDING: null, VEHICLE: null };
    // Sun inverted for moon direction: sun at -35° az 0.68 -> moon at +35° az 0.68 + PI
    const sunAz = 0.68;
    this._applyPresetValues({
      sunElevDeg: -35,
      isDayLight: false,
      lightIntensity: this.moonIntensity,
      lightColor: new THREE.Color(...NIGHT_PRESET.moonColor),
      lightElevDeg: 35,
      azimuthRad: sunAz + Math.PI,
      skyHorizon: new THREE.Color(...NIGHT_PRESET.skyHorizon),
      skyTop: new THREE.Color(...NIGHT_PRESET.skyTop),
      ambientIntensity: this.ambientIntensity,
      ambientColor: new THREE.Color(this.nightAmbientColor),
      fogDensity: this.fogDensity,
      exposureEV: this.exposureEV,
      practicalsOn: true,
      windowEmissive: NIGHT_PRESET.windowEmissive,
      neonEmissive: NIGHT_PRESET.neonEmissive
    });
  }

  applyHour(hour) {
    this.mode = 'auto';
    this.hour = Math.max(0, Math.min(24, Number(hour) || 0));
    const st = this.computeAutoState(this.hour);
    this.ambientIntensity = st.ambientIntensity;
    this._applyPresetValues(st);
    return st;
  }

  setSkyboxPreset(presetName, blend = 1.0) {
    if (!this.skyDome?.material?.uniforms) return;
    const tex = createPresetSkyboxTexture(presetName);
    this.skyDome.material.uniforms.uMap.value = tex;
    this.skyDome.material.uniforms.uUseMap.value = Math.max(0, Math.min(1, blend));
  }

  _applyPresetValues(st) {
    this._currentSunElevDeg = st.sunElevDeg;
    this._currentPracticalsDefaultOn = st.practicalsOn;
    this._currentWindowEmissive = st.windowEmissive;
    this._currentNeonEmissive = st.neonEmissive;
    this._lastSkyHorizon = st.skyHorizon.clone();

    // Update sky dome gradient, skybox texture & matching linear Fog
    if (this.skyDome?.material?.uniforms) {
      this.skyDome.material.uniforms.uHorizon.value.copy(st.skyHorizon);
      this.skyDome.material.uniforms.uTop.value.copy(st.skyTop);
      if (this.mode === 'day') {
        this.setSkyboxPreset('day', 1.0);
      } else if (this.mode === 'night') {
        this.setSkyboxPreset('night', 1.0);
      } else {
        const elev = st.sunElevDeg;
        if (elev < -4) this.setSkyboxPreset('night', 0.85);
        else if (elev < 14) this.setSkyboxPreset(this.hour < 12 ? 'dawn' : 'sunset', 0.72);
        else if (elev < 28) this.setSkyboxPreset('golden', 0.55);
        else this.setSkyboxPreset('day', 0.85);
      }
    }
    this.scene.background = st.skyHorizon.clone();
    this._applyLinearFog(st.skyHorizon);

    // Update directional sun/moon light position & colour (moon follows inverted sun angle)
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

    // Ambient fill
    const ambCol = st.ambientColor
      ? (st.ambientColor.isColor ? st.ambientColor : new THREE.Color(st.ambientColor))
      : st.skyHorizon;
    this.hemiLight.color.copy(ambCol);
    this.hemiLight.groundColor.copy(ambCol).multiplyScalar(0.95);
    this.hemiLight.intensity = st.ambientIntensity;

    // Renderer tone mapping + EV exposure
    if (st.exposureEV !== undefined) this.exposureEV = st.exposureEV;
    this.applyToneMapping();
    if (st.exposure !== undefined && st.exposureEV === undefined) {
      this.renderer.toneMappingExposure = st.exposure;
    }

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
        pointLight.shadow.mapSize.set(256, 256);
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
        poolLight.shadow.mapSize.set(512, 512);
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

    const isNight = this.mode === 'night' || this._currentSunElevDeg < 2;
    const color = perLight?.color || practical.baseColor || '#FFCF8A';
    const intensity = perLight?.intensity !== undefined ? Math.max(0, Math.min(4, Number(perLight.intensity))) : 1.2;
    const range = perLight?.range !== undefined ? Math.max(0, Math.min(40, Number(perLight.range))) : 18;
    const decay = perLight?.decay !== undefined ? Math.max(0, Math.min(2, Number(perLight.decay))) : 2;
    const coneAngle = perLight?.coneAngle !== undefined ? Math.max(0, Math.min(80, Number(perLight.coneAngle))) : 45;
    const castShadow = perLight?.castShadow !== undefined ? Boolean(perLight.castShadow) : Boolean(isNight);
    return { on: state, color, intensity, range, decay, coneAngle, castShadow };
  }

  applyPracticalStates(time = null) {
    if (time !== null) this._lastEvalTime = time;
    const maxShadowLights = 4;
    let castingUsed = 0;
    let castingRequested = 0;
    const ss = this.shadowSettings || { softness: 0.5, bias: -0.0005, normalBias: 0.02 };
    const shadowRadius = 0.2 + (ss.softness ?? 0.5) * 6.0;

    for (const p of this.practicals) {
      const { on, color, intensity, range, decay, coneAngle, castShadow } = this.getEffectiveState(p, time);
      const mat = p.mesh.material;
      if (!mat) continue;

      if (on) {
        const col = new THREE.Color(color);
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

        let grantShadow = false;
        if (!p.isWindow && intensity > 0.01 && castShadow && (p.pointLight || p.poolLight)) {
          castingRequested++;
          if (castingUsed < maxShadowLights) {
            grantShadow = true;
            castingUsed++;
          }
        }

        if (p.pointLight) {
          p.pointLight.color.copy(col);
          p.pointLight.intensity = intensity;
          p.pointLight.distance = range;
          p.pointLight.decay = decay;
          p.pointLight.visible = intensity > 0.01;
          // Use spot pool shadow when present (far cheaper/sharper), else pointLight shadow
          const usePointShadow = grantShadow && !p.poolLight;
          p.pointLight.castShadow = usePointShadow;
          if (usePointShadow && p.pointLight.shadow) {
            p.pointLight.shadow.radius = shadowRadius;
            p.pointLight.shadow.bias = ss.bias ?? -0.0005;
            p.pointLight.shadow.normalBias = ss.normalBias ?? 0.02;
          }
        }
        if (p.poolLight) {
          p.poolLight.color.copy(col);
          p.poolLight.intensity = intensity * 32.0; // measured 90-140/255 pool in exported MP4
          p.poolLight.distance = Math.max(range, 20);
          p.poolLight.decay = Math.min(2, Math.max(0, decay * 0.5));
          p.poolLight.angle = THREE.MathUtils.degToRad(Math.max(5, Math.min(80, coneAngle)));
          p.poolLight.visible = intensity > 0.01;
          p.poolLight.castShadow = grantShadow;
          if (grantShadow && p.poolLight.shadow) {
            p.poolLight.shadow.radius = shadowRadius;
            p.poolLight.shadow.bias = ss.bias ?? -0.0005;
            p.poolLight.shadow.normalBias = ss.normalBias ?? 0.02;
          }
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
          p.pointLight.castShadow = false;
        }
        if (p.poolLight) {
          p.poolLight.intensity = 0;
          p.poolLight.visible = false;
          p.poolLight.castShadow = false;
        }
      }
    }
    this.castingShadowCount = castingUsed;
    this.requestedShadowCount = castingRequested;
    this.shadowBudgetExceeded = castingRequested > maxShadowLights;
  }

  setGroupOverride(group, state) {
    if (!PRACTICAL_GROUPS.includes(group)) return;
    this.groupOverrides[group] = state; // true | false | null
    this.applyPracticalStates(this._lastEvalTime ?? null);
  }

  setLightOverride(id, patch = {}) {
    const cur = this.lightOverrides.get(id) || {};
    if (patch.on !== undefined) cur.on = patch.on;
    if (patch.color !== undefined) cur.color = String(patch.color);
    if (patch.intensity !== undefined) cur.intensity = Math.max(0, Math.min(4, Number(patch.intensity) || 0));
    if (patch.range !== undefined) cur.range = Math.max(0, Math.min(40, Number(patch.range) || 0));
    if (patch.decay !== undefined) cur.decay = Math.max(0, Math.min(2, Number(patch.decay) || 0));
    if (patch.coneAngle !== undefined) cur.coneAngle = Math.max(0, Math.min(80, Number(patch.coneAngle) || 0));
    if (patch.castShadow !== undefined) cur.castShadow = Boolean(patch.castShadow);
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
      exposureEV: Number(this.exposureEV.toFixed(2)),
      ambientIntensity: Number(this.ambientIntensity.toFixed(3)),
      sunIntensity: isNight ? 0 : Number(this.sunLight.intensity.toFixed(3)),
      moonIntensity: isNight ? Number(this.moonIntensity.toFixed(3)) : 0,
      skyHorizon: [Number(hor.r.toFixed(3)), Number(hor.g.toFixed(3)), Number(hor.b.toFixed(3))],
      skyTop: [Number(top.r.toFixed(3)), Number(top.g.toFixed(3)), Number(top.b.toFixed(3))],
      fogDensity: Number(this.fogDensity.toFixed(3)),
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
              exposure: THREE.MathUtils.lerp(k0.exposure ?? 1, k1.exposure ?? 1, e),
              exposureEV: THREE.MathUtils.lerp(k0.exposureEV ?? 0, k1.exposureEV ?? 0, e),
              ambientIntensity: THREE.MathUtils.lerp(k0.ambientIntensity, k1.ambientIntensity, e),
              sunIntensity: THREE.MathUtils.lerp(k0.sunIntensity, k1.sunIntensity, e),
              moonIntensity: THREE.MathUtils.lerp(k0.moonIntensity, k1.moonIntensity, e),
              skyHorizon: [0, 1, 2].map((c) => THREE.MathUtils.lerp(k0.skyHorizon[c], k1.skyHorizon[c], e)),
              skyTop: [0, 1, 2].map((c) => THREE.MathUtils.lerp(k0.skyTop[c], k1.skyTop[c], e)),
              fogDensity: THREE.MathUtils.lerp(k0.fogDensity ?? 0.15, k1.fogDensity ?? 0.15, e),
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
    const az = (((k.hour ?? 13) - 6) / 12) * Math.PI * 0.8 - 0.6;
    const nightCol = new THREE.Color(this.nightAmbientColor || '#1A2340');
    this.fogDensity = k.fogDensity ?? this.fogDensity;
    this.ambientIntensity = k.ambientIntensity;
    this._applyPresetValues({
      sunElevDeg: isDayLight ? Math.max(6, elevDeg) : elevDeg,
      isDayLight,
      lightIntensity: isDayLight ? k.sunIntensity : k.moonIntensity,
      lightColor: isDayLight ? new THREE.Color(...DAY_PRESET.sunColor) : new THREE.Color(...NIGHT_PRESET.moonColor),
      lightElevDeg: isDayLight ? Math.max(8, Math.abs(elevDeg)) : Math.max(12, Math.abs(elevDeg)),
      azimuthRad: isDayLight ? az : az + Math.PI,
      skyHorizon: skyHor,
      skyTop,
      ambientIntensity: k.ambientIntensity,
      ambientColor: isDayLight ? skyHor : nightCol,
      fogDensity: this.fogDensity,
      exposureEV: k.exposureEV !== undefined ? k.exposureEV : this.exposureEV,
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
    const curFogColor = this.fogColor || `#${(this._lastSkyHorizon || new THREE.Color(...DAY_PRESET.skyHorizon)).getHexString()}`;
    return {
      mode: this.mode,
      hour: this.hour,
      fogEnabled: this.fogEnabled,
      exposureEV: Number(this.exposureEV.toFixed(2)),
      ambient: {
        intensity: Number(this.ambientIntensity.toFixed(3)),
        color: this.ambientColor || this.nightAmbientColor || '#1A2340'
      },
      moon: Number(this.moonIntensity.toFixed(3)),
      fog: {
        density: Number(this.fogDensity.toFixed(3)),
        color: curFogColor,
        start: Number(this.fogStart.toFixed(1)),
        end: Number(this.fogEnd.toFixed(1))
      },
      groupOverrides: { ...this.groupOverrides },
      lightOverrides: overridesObj,
      events: this.events.map((e) => ({ ...e })),
      lightingTrack: this.lightingTrack.map((k) => ({ ...k, skyHorizon: [...k.skyHorizon], skyTop: [...k.skyTop] }))
    };
  }

  deserialize(data, renderSettings = null) {
    if (!data) return;
    if (renderSettings?.toneMapping && TONE_MAPPING_MAP[renderSettings.toneMapping] !== undefined) {
      this.toneMapping = renderSettings.toneMapping;
    }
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

    // Restore explicit Item 17 overrides on top of preset defaults (keeps legacy v2/v3/early-v4 files working)
    if (data.exposureEV !== undefined) this.setExposureEV(data.exposureEV);
    if (data.ambient && typeof data.ambient === 'object') {
      if (data.ambient.intensity !== undefined) this.setAmbient({ intensity: data.ambient.intensity });
      if (data.ambient.color) {
        if (this.mode === 'night' || this._currentSunElevDeg < 2) {
          this.setAmbient({ color: data.ambient.color });
        } else {
          this.nightAmbientColor = data.ambient.color;
        }
      }
    }
    if (data.moon !== undefined) this.setMoonIntensity(data.moon);
    if (data.fog && typeof data.fog === 'object') {
      this.setFog({
        density: data.fog.density,
        color: data.fog.color,
        start: data.fog.start,
        end: data.fog.end
      });
    }
  }
}
