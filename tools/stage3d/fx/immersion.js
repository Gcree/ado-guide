// 演唱會現場沉浸感特效（全部 GPU 著色器驅動、合計僅 ~6 個 draw call，並內建 3 階效能守門員）：
//   1. 空氣漂浮微塵光點（Dust Motes）：燈光束裡緩緩飄浮的煙霧微粒（1 draw call）
//   2. 舞台低空乾冰／冷藍薄霧（Stage Haze）：舞台與前排地板的低空流霧（1–2 draw calls）
//   3. 副歌／開火「銀テープ」金屬彩帶噴發（Confetti Streamers）：100% GPU 物理拋物線＋翻滾反光（1 draw call）
//   4. 觀眾盲閃（暖鎢絲，大合唱和高潮才亮、熄滅時轉紅）＋冷白頻閃條：亮度由燈光師給（shared/lighting.js）（1 draw call）
//   5. 籠子後面直立的背光薄霧：把剪影從主螢幕前面推出來（1 draw call，效能階級 0 不畫）
//   6. 第一人稱手中手燈（First-Person Penlight）：座位開演時右下角自己手裡揮舞的發光手燈（掛在鏡頭空間、第 2 層不入轉播鏡頭）
import {
  Group, Mesh, Points, BufferGeometry, InstancedBufferGeometry,
  BufferAttribute, InstancedBufferAttribute, PlaneGeometry, CylinderGeometry, LatheGeometry,
  ShaderMaterial, MeshStandardMaterial,
  AdditiveBlending, DoubleSide, Color, Vector2
} from "three";
import { FOG, GLOW, HDR_ADD } from "./common.js";

// ── 1. 空氣漂浮微塵光點 ──
const DUST_VERT = /* glsl */`
  attribute vec3 aSeed;
  uniform float uTime, uHit, uRaise, uHouse, uPR;
  uniform vec2 uSpan;
  varying float vAlpha; varying float vD;
  void main() {
    vec3 p = position;
    float t = uTime * (0.28 + aSeed.x * 0.35) + aSeed.y * 6.2831;
    p.x += sin(t * 0.7 + aSeed.z * 6.28) * 1.8;
    p.y = mod(p.y + uTime * (0.22 + aSeed.z * 0.25), uSpan.y) + 0.6;
    p.z += cos(t * 0.5 + aSeed.x * 6.28) * 1.4;
    vec4 mv = modelViewMatrix * vec4(p, 1.0);
    vD = -mv.z;
    float tw = 0.55 + 0.45 * sin(uTime * (1.8 + aSeed.x * 2.5) + aSeed.y * 12.0);
    vAlpha = tw * (0.28 + uHit * 0.36 + uRaise * 0.22) * (1.0 - uHouse * 0.85);
    gl_PointSize = clamp((18.0 + aSeed.z * 26.0) * uPR / max(2.5, vD), 1.5, 9.0);
    gl_Position = projectionMatrix * mv;
  }`;

const DUST_FRAG = /* glsl */`
  uniform vec3 uStageCol; uniform float uFireK, uWarmHeat, uHdr;
  varying float vAlpha; varying float vD;
  ${FOG}
  void main() {
    float r = length(gl_PointCoord - 0.5) * 2.0;
    if (r > 1.0) discard;
    float g = exp(-r * r * 3.8);
    vec3 col = mix(mix(uStageCol, vec3(0.84, 0.95, 1.0), 0.45), vec3(1.0, 0.72, 0.35), uWarmHeat * 0.65);
    col = mix(col, vec3(1.0, 0.55, 0.22), uFireK * 0.65);
    float gain = mix(1.0, 1.6, uHdr);
    gl_FragColor = vec4(col * gain, g * vAlpha * fogK(vD));
    #include <colorspace_fragment>
  }`;

// ── 2. 舞台低空乾冰薄霧 ──
const HAZE_VERT = /* glsl */`
  varying vec2 vUv; varying float vD;
  void main() {
    vUv = uv;
    vec4 mv = modelViewMatrix * vec4(position, 1.0);
    vD = -mv.z;
    gl_Position = projectionMatrix * mv;
  }`;

const HAZE_FRAG = /* glsl */`
  varying vec2 vUv; varying float vD;
  uniform vec3 uStageCol, uC2; uniform float uTime, uHit, uRaise, uFireK, uHouse, uLayer, uWarmHeat, uBlackout, uHdr;
  ${FOG}
  float h21(vec2 p) { return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453); }
  float vn(vec2 p) {
    vec2 i = floor(p), f = fract(p); f = f * f * (3.0 - 2.0 * f);
    return mix(mix(h21(i), h21(i + vec2(1, 0)), f.x), mix(h21(i + vec2(0, 1)), h21(i + vec2(1, 1)), f.x), f.y);
  }
  void main() {
    vec2 p = vUv * 2.0 - 1.0;
    float edge = smoothstep(1.0, 0.2, length(p * vec2(0.95, 1.05)));
    vec2 q = vUv * vec2(4.2, 3.0) + vec2(uTime * (0.045 + uLayer * 0.028), -uTime * 0.032);
    float m = vn(q) * 0.6 + vn(q * 2.2 - vec2(uTime * 0.065, uTime * 0.025)) * 0.4;
    float wisps = smoothstep(0.28, 0.86, m);
    vec3 col = mix(uStageCol, mix(uStageCol, uC2, 0.38), smoothstep(0.2, 0.8, vUv.x));
    col = mix(col, vec3(1.0, 0.68, 0.3), uWarmHeat * 0.55);
    col = mix(col, vec3(1.0, 0.46, 0.16), uFireK * 0.72);
    float a = edge * wisps * (0.16 + uHit * 0.09 + uRaise * 0.09 + uWarmHeat * 0.1 + uFireK * 0.16) * (1.0 - uHouse * 0.88) * (1.0 - uBlackout * 0.85);
    float gain = mix(1.0, 1.15, uHdr);
    gl_FragColor = vec4(col * gain, a * mix(0.45, 1.0, fogK(vD)));
    #include <colorspace_fragment>
  }`;

// ── 3. 銀テープ金屬彩帶噴發（100% GPU 拋物線＋飄落＋翻滾反光）──
const CONF_VERT = /* glsl */`
  attribute vec3 aOrigin;
  attribute vec3 aVel;
  attribute vec4 aMisc; // x: phase, y: spin, z: hueMix, w: delay
  uniform float uAge;
  varying float vGlint; varying float vAlpha; varying float vHue;
  void main() {
    float age = uAge - aMisc.w;
    if (age <= 0.0 || age > 10.5) {
      gl_Position = vec4(2.0, 2.0, 2.0, 1.0);
      vAlpha = 0.0; vGlint = 0.0; vHue = 0.0;
      return;
    }
    // 前 0.9 秒高速射出，接著空氣阻力減速、緩慢飄落並左右搖擺
    float burst = 1.0 - exp(-age * 2.1);
    float drift = max(0.0, age - 0.55);
    vec3 pos = aOrigin;
    pos.x += aVel.x * burst * 0.95 + sin(age * 1.9 + aMisc.x) * (0.4 + drift * 0.32);
    pos.z += aVel.z * burst * 1.15 + cos(age * 1.5 + aMisc.x * 1.7) * (0.3 + drift * 0.25);
    // 拋物線上升後轉為終端速度緩慢飄降
    float up = aVel.y * (1.0 - exp(-age * 1.65)) * 0.82;
    float fall = 1.38 * drift + 0.045 * drift * drift;
    pos.y = max(0.18, pos.y + up - fall);

    // 絲帶自身翻滾旋轉（在世界空間繞 X/Y/Z 旋轉頂點）
    float ang = age * aMisc.y + aMisc.x;
    float c1 = cos(ang), s1 = sin(ang);
    float c2 = cos(ang * 0.67 + aMisc.x), s2 = sin(ang * 0.67 + aMisc.x);
    // 修長金屬彩帶（寬約 9.5cm 兼顧中遠景平滑不碎裂、長 1.25m）＋沿帶身 S 型飄動波浪
    float wave = sin(position.y * 5.0 + age * 8.2 + aMisc.x);
    vec3 lp = position * vec3(0.095, 1.25, 1.0);
    lp.x += wave * 0.11;
    lp.z += cos(position.y * 4.2 + age * 6.5 + aMisc.x) * 0.09;
    lp = vec3(lp.x * c1 - lp.z * s1, lp.y, lp.x * s1 + lp.z * c1);
    lp = vec3(lp.x, lp.y * c2 - lp.z * s2, lp.y * s2 + lp.z * c2);

    vec4 mv = modelViewMatrix * vec4(pos + lp, 1.0);
    // 用純乘法計算鏡面閃光，完全避免 GLSL pow(0.0, y) 在 Apple Metal 產生 NaN 黑條
    float gBase = clamp(abs(c1 * c2 + wave * 0.22), 0.0, 1.0);
    vGlint = gBase * gBase * gBase;
    vHue = aMisc.z;
    vAlpha = smoothstep(0.0, 0.12, age) * (1.0 - smoothstep(7.8, 10.4, age)) * smoothstep(0.18, 0.65, pos.y);
    gl_Position = projectionMatrix * mv;
  }`;

const CONF_FRAG = /* glsl */`
  uniform vec3 uC1; uniform float uHdr;
  varying float vGlint; varying float vAlpha; varying float vHue;
  void main() {
    if (vAlpha <= 0.01) discard;
    // 銀色金屬箔基底＋部分 Ado 冷藍彩帶，翻轉受光時爆出銳利銀白閃光；alpha 嚴格夾在 [0, 1] 防止 HalfFloat 混合反轉
    vec3 silver = vec3(0.84, 0.91, 1.0);
    vec3 tint = mix(silver, mix(uC1, vec3(0.35, 0.86, 1.0), 0.45), step(0.55, vHue));
    vec3 col = mix(tint * 0.62, vec3(1.12, 1.16, 1.24), clamp(0.28 + vGlint * 0.72, 0.0, 1.0));
    float hdr = mix(1.0, 1.38 + vGlint * 0.95, uHdr);
    gl_FragColor = vec4(col * hdr, clamp(vAlpha * (0.72 + vGlint * 0.28), 0.0, 1.0));
    #include <colorspace_fragment>
  }`;

// ── 4. 觀眾盲閃（暖鎢絲 Molefay）＋冷白頻閃點：同一批四邊形，aMode 0 是盲閃、1 是頻閃 ──
const BLIND_VERT = /* glsl */`
  attribute vec3 aPos;
  attribute float aMode;
  uniform float uSize, uThermal, uStrobe;
  varying vec2 vP; varying float vMode; varying float vD; varying float vDir;
  void main() {
    vP = position.xy;
    vMode = aMode;
    if ((aMode < 0.5 ? uThermal : uStrobe) < 0.01) { gl_Position = vec4(2.0, 2.0, 2.0, 1.0); return; }
    vec4 w = modelMatrix * vec4(aPos, 1.0);
    vec4 mv = viewMatrix * w;
    vD = -mv.z;
    // 燈朝觀眾席微微往下照：正對著的最刺眼，側面、背後看不到什麼
    vDir = pow(max(1e-4, dot(vec3(0.0, -0.25, 0.97), normalize(cameraPosition - w.xyz))), 1.5);
    mv.xy += position.xy * (aMode < 0.5 ? vec2(uSize * 2.15, uSize * 1.65) : vec2(uSize * 1.75, uSize * 0.72));
    gl_Position = projectionMatrix * mv;
  }`;

const BLIND_FRAG = /* glsl */`
  varying vec2 vP; varying float vMode; varying float vD; varying float vDir;
  uniform vec3 uStageCol; uniform float uHouse, uThermal, uStrobe, uHdr;
  ${FOG}
  // 鎢絲色溫（線性 HDR 表現）：快熄滅時深琥珀紅 1800K → 暖金 2400K → 全亮炙白暖鎢絲 3200K
  vec3 tungsten(float k) {
    vec3 ember = vec3(1.0, 0.22, 0.015);
    vec3 warm  = vec3(1.0, 0.62, 0.18);
    vec3 full  = vec3(1.0, 0.89, 0.72);
    return k < 0.5 ? mix(ember, warm, k * 2.0) : mix(warm, full, k * 2.0 - 1.0);
  }
  void main() {
    float a; vec3 col;
    float rr = dot(vP, vP), edge = 1.0 - smoothstep(0.76, 1.0, max(abs(vP.x), abs(vP.y)));
    if (vMode < 0.5) {
      // 一座 4×2 顆 Molefay 鎢絲燈泡：清晰獨立暖金燈絲點＋收斂琥珀光暈＋變形水平光絲＋向下傾瀉暖光霧
      vec2 q = vP / vec2(0.32, 0.21);
      vec2 cell = (fract((q * 0.5 + 0.5) * vec2(4.0, 2.0)) - 0.5) * 2.0;
      float bulb = max(abs(q.x), abs(q.y)) < 1.0 ? exp(-dot(cell, cell) * 3.6) : 0.0;
      float halo = exp(-dot(vP * vec2(2.3, 2.6), vP * vec2(2.3, 2.6)));
      float streak = exp(-abs(vP.y) * 18.0) * exp(-vP.x * vP.x * 3.2);
      float wash = smoothstep(0.05, -0.78, vP.y) * exp(-vP.x * vP.x * 2.8) * (1.0 - smoothstep(-0.45, -1.0, vP.y));
      float power = pow(max(uThermal, 1e-4), 1.5) * (0.14 + 0.86 * vDir);
      vec3 baseT = tungsten(uThermal);
      col = mix(baseT, vec3(1.0, 0.86, 0.56), bulb * uThermal * 0.65);
      a = bulb * min(1.15, power * 1.65 + uThermal * 0.22) + (halo * 0.48 + streak * 0.28 + wash * 0.24) * power;
      float hdrBoost = mix(1.0, 1.48, uHdr);
      a *= edge * (1.0 - uHouse) * mix(0.45, 1.0, fogK(vD));
      float gain = mix(min(1.0, a), min(2.15, a * hdrBoost), uHdr);
      gl_FragColor = vec4(col * gain, min(1.0, gain));
    } else {
      // JDC1 混合冷白頻閃條：超高能橫向閃光管＋電光色邊暈
      float by = vP.y * 8.5;
      float bar = exp(-by * by) * (1.0 - smoothstep(0.44, 0.58, abs(vP.x)));
      float halo = exp(-rr * 4.5);
      col = mix(mix(uStageCol, vec3(0.86, 0.94, 1.0), 0.55), vec3(1.15), bar);
      a = (bar * 1.35 + halo * 0.5) * uStrobe * (0.3 + 0.7 * vDir) * edge * (1.0 - uHouse) * mix(0.45, 1.0, fogK(vD));
      float gain = mix(min(1.0, a), min(3.6, a * 2.5), uHdr);
      gl_FragColor = vec4(col * gain, min(1.0, gain));
    }
    #include <colorspace_fragment>
  }`;

// ── 5. 籠子後面直立的背光薄霧＋穿透籠柱的丁達爾輻射光紋（Crepuscular Rays）──
const BACK_FRAG = /* glsl */`
  varying vec2 vUv; varying float vD;
  uniform vec3 uStageCol, uC2; uniform float uTime, uHit, uFireK, uHouse, uBack, uWarmHeat, uHdr;
  ${FOG}
  float h21(vec2 p) { return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453); }
  float vn(vec2 p) {
    vec2 i = floor(p), f = fract(p); f = f * f * (3.0 - 2.0 * f);
    return mix(mix(h21(i), h21(i + vec2(1, 0)), f.x), mix(h21(i + vec2(0, 1)), h21(i + vec2(1, 1)), f.x), f.y);
  }
  void main() {
    vec2 p = vec2(vUv.x * 2.0 - 1.0, vUv.y);
    float shape = exp(-p.x * p.x * 2.8) * smoothstep(0.0, 0.05, p.y) * pow(max(1e-4, 1.0 - p.y), 1.15) * (1.0 - smoothstep(0.82, 1.0, abs(p.x)));
    if (shape < 0.004) discard;
    // 從籠子後方中心（Ado 背後）向外發散的丁達爾光柱（God Rays）
    vec2 fromAdo = vec2(p.x * 1.4, p.y - 0.16);
    float ang = atan(fromAdo.x, max(0.04, fromAdo.y));
    float rs = 0.5 + 0.5 * sin(ang * 14.0 + sin(uTime * 0.45) * 0.8);
    float rays = 0.65 + 0.35 * rs * rs;
    float coreBack = exp(-dot(fromAdo * vec2(2.2, 2.6), fromAdo * vec2(2.2, 2.6)));
    float m = vn(vec2(vUv.x * 5.0 + uTime * 0.06, vUv.y * 3.0 - uTime * 0.16)) * 0.62 + vn(vUv * vec2(11.0, 6.0) - uTime * vec2(0.08, 0.22)) * 0.38;
    vec3 col = mix(uStageCol * 1.25, vec3(1.05, 0.98, 0.94), coreBack * 0.55);
    col = mix(col, vec3(1.0, 0.72, 0.34), uWarmHeat * 0.25);
    col = mix(col, vec3(1.0, 0.5, 0.2), uFireK * 0.62);
    float a = (shape * (0.36 + 0.62 * m) * rays + coreBack * 0.34) * uBack * (0.36 + uHit * 0.1) * (1.0 - uHouse) * mix(0.5, 1.0, fogK(vD));
    float gain = mix(min(0.75, a), min(1.25, a * 1.05), uHdr);
    gl_FragColor = vec4(col * gain, min(1.0, gain));
    #include <colorspace_fragment>
  }`;

export function createImmersion({ scene, camera, U, st, front, trussY, zBack, venue, towers = [], backHaze = null, mobile = false, reduce = false, glowTex }) {
  // 延遲建立：開演前這些沉浸層全都不顯示，等第一次開演／發射彩帶時才建立幾何與著色器，避免拖慢首幀
  const dustMax = mobile ? 180 : 380;
  const confMax = mobile ? 140 : 280;
  let built = false;
  let dust = null, dustGeo = null, dustU = null;
  let hazePlanes = [], confGeo = null, confU = null, confetti = null;
  let blinders = null, blindU = null, backMesh = null, backU = null, myStick = null, tubeMat = null;
  let leftHand = null;

  let tier = mobile ? 1 : 2;
  let confAge = 99;
  let pumpBoost = 0;
  let cheerAct = "wave", cheerEnergy = 0, waveAge = 9, waveSmooth = 0;
  let stickColReady = false;
  let clapAge = 9, jumpAge = 9, jumpAmp = 0.34, raiseBoost = 0, raiseSmooth = 0, callAge = 9, swayPhase = 0, swayBoost = 0, swaySmooth = 0;
  const camOff = { dy: 0, dYaw: 0, dPitch: 0 };
  let lastClimaxFire = -99;
  const tmpCol = new Color();
  const WHITE = new Color("#ffffff");

  function applyTier() {
    if (!built) return;
    dust.visible = !reduce && tier >= 1;
    dustGeo.setDrawRange(0, tier >= 2 ? dustMax : Math.round(dustMax * 0.55));
    hazePlanes[0].visible = tier >= 1;
    hazePlanes[1].visible = tier >= 2;
    if (tier < 1 && backMesh) backMesh.visible = false;
    confGeo.instanceCount = tier >= 2 ? confMax : Math.round(confMax * 0.6);
  }

  function ensureBuilt() {
    if (built) return;
    built = true;
    const root = new Group();
    scene.add(root);

    const floorW = venue.floor.w;
    const maxD = Math.min(95, Math.abs(zBack - front) + 18);
    const ceilH = Math.max(16, trussY + 4);

    // ── 1. 空氣漂浮微塵光點 ──
    dustGeo = new BufferGeometry();
    const dPos = new Float32Array(dustMax * 3);
    const dSeed = new Float32Array(dustMax * 3);
    let seed = 1337;
    const rnd = () => ((seed = (seed * 16807) % 2147483647) / 2147483647);
    for (let i = 0; i < dustMax; i++) {
      dPos[i * 3] = (rnd() - 0.5) * floorW * 1.15;
      dPos[i * 3 + 1] = rnd() * ceilH;
      dPos[i * 3 + 2] = front - 6 + rnd() * maxD;
      dSeed[i * 3] = rnd();
      dSeed[i * 3 + 1] = rnd();
      dSeed[i * 3 + 2] = rnd();
    }
    dustGeo.setAttribute("position", new BufferAttribute(dPos, 3));
    dustGeo.setAttribute("aSeed", new BufferAttribute(dSeed, 3));
    dustU = { uPR: { value: 1 }, uSpan: { value: [floorW, ceilH] } };
    const dustMat = new ShaderMaterial({
      uniforms: { ...U, ...dustU },
      transparent: true, depthWrite: false, blending: AdditiveBlending,
      vertexShader: DUST_VERT, fragmentShader: DUST_FRAG
    });
    dust = new Points(dustGeo, dustMat);
    dust.frustumCulled = false;
    dust.layers.set(2);
    root.add(dust);

    // ── 2. 舞台低空乾冰／冷藍薄霧（2 層，Balanced 降為 1 層，Performance 關閉）──
    const hazeW = Math.min(floorW * 0.95, st.w * 1.85);
    const hazeD = Math.min(36, Math.max(20, maxD * 0.42));
    const hazeGeo = new PlaneGeometry(hazeW, hazeD);
    for (let i = 0; i < 2; i++) {
      const hMat = new ShaderMaterial({
        uniforms: { ...U, uLayer: { value: i } },
        transparent: true, depthWrite: false, blending: AdditiveBlending, side: DoubleSide,
        vertexShader: HAZE_VERT, fragmentShader: HAZE_FRAG
      });
      const m = new Mesh(hazeGeo, hMat);
      m.rotation.x = -Math.PI / 2;
      m.position.set(0, st.h + 0.35 + i * 1.75, front + hazeD * 0.32 - 4);
      m.layers.set(2);
      root.add(m);
      hazePlanes.push(m);
    }

    // ── 3. 銀テープ金屬彩帶噴發（6 段細分讓絲帶在空中自然波浪翻飛）──
    const confBase = new PlaneGeometry(1, 1, 1, 6);
    confGeo = new InstancedBufferGeometry();
    confGeo.index = confBase.index;
    confGeo.attributes.position = confBase.attributes.position;
    const cOri = new Float32Array(confMax * 3);
    const cVel = new Float32Array(confMax * 3);
    const cMisc = new Float32Array(confMax * 4);
    for (let i = 0; i < confMax; i++) {
      const side = (i % 4) - 1.5; // 4 座舞台前緣空氣砲口
      cOri[i * 3] = side * (st.w * 0.24) + (rnd() - 0.5) * 1.4;
      cOri[i * 3 + 1] = st.h + 0.3;
      cOri[i * 3 + 2] = front - 0.3;
      cVel[i * 3] = side * 3.8 + (rnd() - 0.5) * 14.0;
      cVel[i * 3 + 1] = 14.0 + rnd() * 13.0;
      cVel[i * 3 + 2] = 9.0 + rnd() * 24.0;
      cMisc[i * 4] = rnd() * Math.PI * 2;
      cMisc[i * 4 + 1] = 3.2 + rnd() * 5.5;
      cMisc[i * 4 + 2] = rnd();
      cMisc[i * 4 + 3] = rnd() * 0.28;
    }
    confGeo.setAttribute("aOrigin", new InstancedBufferAttribute(cOri, 3));
    confGeo.setAttribute("aVel", new InstancedBufferAttribute(cVel, 3));
    confGeo.setAttribute("aMisc", new InstancedBufferAttribute(cMisc, 4));
    confGeo.instanceCount = confMax;
    confU = { uAge: { value: 99 } };
    const confMat = new ShaderMaterial({
      uniforms: { ...U, ...confU },
      transparent: true, depthWrite: false, side: DoubleSide,
      vertexShader: CONF_VERT, fragmentShader: CONF_FRAG
    });
    confetti = new Mesh(confGeo, confMat);
    confetti.frustumCulled = false;
    confetti.visible = false;
    root.add(confetti);

    // ── 4. 桁架上的觀眾盲閃＋頻閃條（頻閃在盲閃之間和兩翼側燈塔上）──
    const bn = mobile ? 6 : 8, sn = mobile ? 3 : 5, blindN = bn + sn + towers.length;
    const blindBase = new PlaneGeometry(2, 2);
    const blindGeo = new InstancedBufferGeometry();
    blindGeo.index = blindBase.index;
    blindGeo.attributes.position = blindBase.attributes.position;
    blindGeo.attributes.uv = blindBase.attributes.uv;
    const bPos = new Float32Array(blindN * 3);
    const bMode = new Float32Array(blindN);
    for (let i = 0; i < bn; i++) bPos.set([((i + 0.5) / bn - 0.5) * st.w * 0.88, trussY + 0.12, front + 0.2], i * 3);
    for (let i = 0; i < sn; i++) bPos.set([((i + 0.5) / sn - 0.5) * st.w * 0.7, trussY + 0.28, front - 0.15], (bn + i) * 3);
    towers.forEach((p, i) => bPos.set(p, (bn + sn + i) * 3));
    bMode.fill(1, bn);
    blindGeo.setAttribute("aPos", new InstancedBufferAttribute(bPos, 3));
    blindGeo.setAttribute("aMode", new InstancedBufferAttribute(bMode, 1));
    blindGeo.instanceCount = blindN;
    blindU = { uSize: { value: Math.max(1.8, Math.min(3.0, st.w * 0.06)) }, uThermal: { value: 0 }, uStrobe: { value: 0 } };
    const blindMat = new ShaderMaterial({
      uniforms: { ...U, ...blindU }, ...HDR_ADD,
      vertexShader: BLIND_VERT, fragmentShader: BLIND_FRAG
    });
    blinders = new Mesh(blindGeo, blindMat);
    blinders.frustumCulled = false;
    blinders.renderOrder = 4;
    blinders.layers.set(2);
    root.add(blinders);

    // ── 5. 籠後直立薄霧：backHaze = { x, y 底, z, w, h } ──
    if (backHaze) {
      backU = { uBack: { value: 0 } };
      backMesh = new Mesh(new PlaneGeometry(backHaze.w, backHaze.h), new ShaderMaterial({
        uniforms: { ...U, ...backU }, ...HDR_ADD, side: DoubleSide, vertexShader: HAZE_VERT, fragmentShader: BACK_FRAG
      }));
      backMesh.position.set(backHaze.x, backHaze.y + backHaze.h / 2, backHaze.z);
      backMesh.visible = false;
      backMesh.raycast = () => {};
      root.add(backMesh);
    }

    // ── 6. 第一人稱手中手燈（磨砂聚碳酸酯燈管＋底部 LED＋圓頂，燈管一體成形 1 個 draw call，掛在鏡頭右下角）──
    myStick = new Group();
    myStick.visible = false;
    myStick.layers.set(2);
    const handle = new Mesh(
      new CylinderGeometry(0.0165, 0.0145, 0.13, 24),
      new MeshStandardMaterial({ color: "#121622", roughness: 0.55, metalness: 0.4 })
    );
    handle.position.y = 0.065;
    const collar = new Mesh(
      new CylinderGeometry(0.0205, 0.0175, 0.022, 28),
      new MeshStandardMaterial({ color: "#cbd5e1", roughness: 0.24, metalness: 0.88 })
    );
    collar.position.y = 0.134;
    const tubeU = { uStickCol: { value: new Color("#02b4f5") }, uBoost: { value: 0 }, uBright: U.uBright, uHdr: U.uHdr };
    tubeMat = new ShaderMaterial({
      uniforms: tubeU,
      vertexShader: /* glsl */`
        varying vec2 vUv; varying vec3 vN; varying vec3 vV;
        void main() {
          vUv = uv;
          vec4 mv = modelViewMatrix * vec4(position, 1.0);
          vN = normalize(normalMatrix * normal);
          vV = normalize(-mv.xyz);
          gl_Position = projectionMatrix * mv;
        }`,
      fragmentShader: /* glsl */`
        varying vec2 vUv; varying vec3 vN; varying vec3 vV;
        uniform vec3 uStickCol; uniform float uBoost, uBright, uHdr;
        float h21(vec2 p) { vec3 q = fract(p.xyx * 0.1031); q += dot(q, q.yzx + 33.33); return fract((q.x + q.y) * q.z); }
        float frost(vec2 p) {
          vec2 i = floor(p), f = p - i;
          f = f * f * (3.0 - 2.0 * f);
          return mix(mix(h21(i), h21(i + vec2(1.0, 0.0)), f.x), mix(h21(i + vec2(0.0, 1.0)), h21(i + vec2(1.0, 1.0)), f.x), f.y);
        }
        void main() {
          float ndv = clamp(abs(dot(normalize(vN), normalize(vV))), 1e-4, 0.9999);
          float y = clamp(vUv.y, 0.0, 1.0);
          // 底部 LED 熱點往上柔和擴散；管芯亮、邊緣一圈磨砂壓克力的菲涅爾光
          float led = exp(-y * y * 42.0);
          float grad = 0.80 + 0.32 * exp(-y * 2.6) + 0.20 * led;
          float core = pow(max(ndv, 1e-4), 3.2);
          float edge = pow(max(1.0 - ndv, 1e-4), 3.0);
          // 約 0.7mm 的磨砂顆粒，小於一個像素就淡出，揮動時不閃
          vec2 g = vUv * vec2(170.0, 330.0);
          float grain = (frost(g) - 0.5) * 0.07 * (1.0 - smoothstep(0.6, 1.4, fwidth(g.y)));
          float dim = mix(0.45, 1.0, clamp(uBright, 0.0, 1.0));
          float white = min(core * (0.40 + uBoost * 0.28) + led * ndv * 0.28, 0.92) * dim;
          vec3 col = mix(uStickCol * mix(0.84, 1.14, ndv), vec3(1.0), white) * grad * (1.0 + grain)
            + mix(uStickCol, vec3(1.0), 0.55) * edge * 0.42;
          float gain = mix(1.0, 1.38 + uBoost * 0.45, uHdr) * dim;
          gl_FragColor = vec4(col * gain, 1.0);
          #include <colorspace_fragment>
        }`
    });
    tubeMat.userData = { u: tubeU };
    // 燈管輪廓（公尺，y 從燈環上緣起算）：底部微收、往上略展開，最後收成圓頂
    const TUBE_H = 0.236, R0 = 0.0175, R1 = 0.0188, DOME = 0.024;
    const profile = [new Vector2(R0, 0), new Vector2(R0 + 0.0006, 0.03), new Vector2(R1 - 0.0002, 0.09), new Vector2(R1, 0.15)];
    for (let i = 0; i <= 10; i++) {
      const a = (i / 10) * Math.PI / 2;
      profile.push(new Vector2(i === 10 ? 0 : R1 * Math.cos(a), TUBE_H - DOME + DOME * Math.sin(a)));
    }
    const tubeGeo = new LatheGeometry(profile, 28);
    // LatheGeometry 的 v 是照點的編號分配；改成照實際高度，著色器的熱點才會落在對的位置
    const tPos = tubeGeo.attributes.position, tUv = tubeGeo.attributes.uv;
    for (let i = 0; i < tPos.count; i++) tUv.setY(i, tPos.getY(i) / TUBE_H);
    const tube = new Mesh(tubeGeo, tubeMat);
    tube.position.y = 0.1445;
    // 移除第一人稱平面加色光暈（手機上易形成霧塊與色帶），保留清晰的磨砂壓克力 LED 管體本身
    myStick.add(handle, collar, tube);
    myStick.traverse(o => { o.layers.set(2); o.renderOrder = 8; });
    camera.add(myStick);

    // 拍手時的左手剪影（掛在鏡頭左下，只在拍手瞬間出現合掌）
    leftHand = new Group();
    leftHand.visible = false;
    const handMat = new MeshStandardMaterial({ color: "#151a28", roughness: 0.72, metalness: 0.12 });
    const palm = new Mesh(new CylinderGeometry(0.036, 0.032, 0.11, 12), handMat);
    palm.scale.set(1.0, 1.0, 0.45);
    palm.position.y = 0.055;
    const wrist = new Mesh(new CylinderGeometry(0.026, 0.03, 0.14, 10), handMat);
    wrist.position.y = -0.06;
    leftHand.add(palm, wrist);
    leftHand.traverse(o => { o.layers.set(2); o.renderOrder = 8; });
    camera.add(leftHand);

    if (!camera.parent) scene.add(camera);

    applyTier();
  }

  function launchConfetti() {
    if (reduce) return;
    ensureBuilt();
    confAge = 0;
    confU.uAge.value = 0;
    confetti.visible = true;
  }

  function cheer(action = "wave", opts = {}) {
    const act = action || "wave";
    cheerAct = act;
    cheerEnergy = 1;
    pumpBoost = Math.min(1.0, pumpBoost + (act === "sway" ? 0.35 : 0.78));
    if (act === "clap") {
      clapAge = 0;
    } else if (act === "jump") {
      jumpAmp = opts.stand === false ? 0.11 : 0.34;
      if (jumpAge > 0.24) jumpAge = 0;
      raiseBoost = Math.min(1.0, raiseBoost + 0.85);
    } else if (act === "raise") {
      raiseBoost = 1.0;
    } else if (act === "call") {
      callAge = 0;
      raiseBoost = Math.min(1.0, raiseBoost + 0.65);
    } else if (act === "sway") {
      swayBoost = 1.0;
    } else {
      waveAge = 0;
    }
  }

  function pump() { cheer("wave"); }

  function update(dt, showOn, s, { house, mode, cmp, pr, light }) {
    const active = showOn && house < 0.92;
    camOff.dy = camOff.dYaw = camOff.dPitch = 0;
    if (!built) {
      if (!active && confAge >= 11) return;
      ensureBuilt();
    }
    dustU.uPR.value = pr || 1;
    pumpBoost = Math.max(0, pumpBoost - dt * 3.0);
    cheerEnergy = Math.max(0, cheerEnergy - dt * 1.9);
    raiseBoost = Math.max(0, raiseBoost - dt * 1.4);
    swayBoost = Math.max(0, swayBoost - dt * 0.85);
    if (waveAge < 2) waveAge += dt;
    if (clapAge < 2) clapAge += dt;
    if (jumpAge < 2) jumpAge += dt;
    if (callAge < 2) callAge += dt;
    const waveTarget = waveAge < 0.44
      ? (waveAge < 0.13 ? Math.sin((waveAge / 0.13) * (Math.PI / 2)) : Math.cos(((waveAge - 0.13) / 0.31) * (Math.PI / 2)))
      : 0;
    waveSmooth += (waveTarget - waveSmooth) * Math.min(1, dt * 22);
    raiseSmooth += (raiseBoost - raiseSmooth) * Math.min(1, dt * 8);
    swaySmooth += (swayBoost - swaySmooth) * Math.min(1, dt * 6);

    if (confAge < 11) {
      confAge += dt;
      confU.uAge.value = confAge;
      confetti.visible = confAge < 10.6;
    } else {
      confetti.visible = false;
    }

    blindU.uThermal.value = active && light ? light.blinderThermal : 0;
    blindU.uStrobe.value = active && light && !reduce ? light.strobe : 0;
    blinders.visible = blindU.uThermal.value > 0 || blindU.uStrobe.value > 0;
    if (backMesh) {
      backU.uBack.value = light ? light.back : 0;
      backMesh.visible = active && tier >= 1 && backU.uBack.value > 0.02;
    }
    if (tier >= 1) {
      hazePlanes[0].visible = active;
      hazePlanes[1].visible = active && tier >= 2;
    }
    dust.visible = active && !reduce && tier >= 1;

    // 副歌高潮或噴火自動射出銀テープ（15 秒冷卻，避免連噴；倒帶重設冷卻）
    if (s && s.t < lastClimaxFire - 1) lastClimaxFire = -99;
    if (active && s && (s.fire || (s.raise > 0.88 && s.hit > 0.72))) {
      if (s.t - lastClimaxFire > 15 && confAge > 10.5) {
        lastClimaxFire = s.t;
        launchConfetti();
      }
    }

    // 第一人稱手燈與主動應援動作：常駐自然垂直小揮手，主動應援時平滑順暢前推／高舉／拍手／跳躍（零瞬間跳幀）
    const showStick = active && mode === "seat" && !cmp;
    myStick.visible = showStick;
    if (showStick && s) {
      const sw = reduce ? 0 : Math.sin(s.swing * Math.PI);
      const hit = s.hit || 0;
      const raise = s.raise || 0;
      // 自然右手握持基準姿勢：手燈微微朝前傾（-Z 方向），隨拍子柔和上下輕揮
      let px = 0.23;
      let py = -0.305 + sw * 0.016 + raise * 0.022;
      let pz = -0.52 - sw * 0.008;
      let rx = -0.10 - sw * 0.11 - raise * 0.06;
      let ry = -0.08;
      let rz = 0.12 - sw * 0.025;

      if (!reduce) {
        // 揮手燈（自然前上方縱揮）：從 0 平滑加速前推上揚、再柔順回手，不左右亂甩
        if (waveSmooth > 0.002) {
          px -= waveSmooth * 0.014;
          py += waveSmooth * 0.085;
          pz -= waveSmooth * 0.055;
          rx -= waveSmooth * 0.38;
          rz += waveSmooth * 0.035;
        }
        // 大合唱舉高手燈／跳躍時自然高舉
        const jumpArc = jumpAge < 0.48
          ? (jumpAge < 0.39 ? Math.pow(Math.max(0, Math.sin((jumpAge / 0.39) * Math.PI)), 0.88) : -Math.sin(((jumpAge - 0.39) / 0.09) * Math.PI) * 0.12)
          : 0;
        const lift = raiseSmooth * 0.13 + Math.max(0, jumpArc) * 0.11;
        if (lift > 0.002) {
          py += lift;
          px -= lift * 0.14;
          pz -= lift * 0.12;
          rx -= lift * 0.95;
        }
        if (jumpAge < 0.48) {
          camOff.dy += jumpArc * jumpAmp;
          camOff.dPitch += jumpArc * 0.022;
        }
        // 喊聲應援：俐落朝舞台前上方推舉
        if (callAge < 0.40) {
          const cEnv = Math.sin((callAge / 0.40) * Math.PI);
          px -= cEnv * 0.018;
          py += cEnv * 0.105;
          pz -= cEnv * 0.09;
          rx -= cEnv * 0.48;
          camOff.dy += cEnv * 0.015;
        }
        // 抒情輕搖：柔順左右擺動
        if (swaySmooth > 0.004) {
          swayPhase += dt * 2.8;
          const swU = Math.sin(swayPhase) * swaySmooth;
          px += swU * 0.075;
          py += Math.abs(swU) * 0.02;
          rz -= swU * 0.24;
        }
        // 拍手：右手握燈向胸前中央合掌＋左手同步靠攏＋微幅擊掌震動
        const clK = clapAge < 0.38
          ? Math.sin(Math.min(1, clapAge / 0.065) * (Math.PI / 2)) * (1 - Math.max(0, (clapAge - 0.1) / 0.28))
          : 0;
        if (clK > 0.01) {
          px += (0.055 - px) * clK;
          py += (-0.255 - py) * clK;
          pz += (-0.46 - pz) * clK;
          rx += (0.26 - rx) * clK;
          ry += (0.26 - ry) * clK;
          rz += (0.68 - rz) * clK;
          leftHand.visible = true;
          leftHand.position.set(-0.32 + 0.275 * clK, -0.34 + 0.105 * clK, -0.49 + 0.03 * clK);
          leftHand.rotation.set(0.24, -0.24, -0.30 - 0.40 * clK);
          if (clapAge < 0.22) {
            const snap = Math.exp(-clapAge * 20) * Math.sin(clapAge * 36);
            camOff.dPitch -= snap * 0.006;
            camOff.dy -= snap * 0.012;
          }
        } else {
          leftHand.visible = false;
        }
      } else {
        leftHand.visible = false;
      }

      myStick.position.set(px, py, pz);
      myStick.rotation.set(rx, ry, rz);
      // 跟全場觀眾手燈及 PenlightSync 使用同一套色盤與拍點順位（uPal[uColIdx]），不再卡死在第一色
      const pal = U.uPal && U.uPal.value;
      const nCol = Math.max(1, Math.min(8, Math.round(U.uNCol ? U.uNCol.value : 1)));
      const colIdx = ((Math.floor(U.uColIdx ? U.uColIdx.value : 0) % nCol) + nCol) % nCol;
      tmpCol.copy((pal && pal[colIdx]) || U.uC1.value);
      const stickColU = tubeMat.userData.u.uStickCol.value;
      if (!stickColReady || reduce) {
        stickColU.copy(tmpCol);
        stickColReady = true;
      } else {
        stickColU.lerp(tmpCol, Math.min(1, dt * 16));
      }
      tubeMat.userData.u.uBoost.value = Math.min(1, hit * 0.35 + waveSmooth * 0.45 + pumpBoost * 0.45 + raiseSmooth * 0.25);
    } else {
      stickColReady = false;
      if (leftHand) leftHand.visible = false;
    }
  }

  return {
    update,
    launchConfetti,
    cheer,
    pump,
    getCamOffset: () => camOff,
    cheerEnergy: () => cheerEnergy,
    setTier(t) { tier = Math.max(0, Math.min(2, t)); applyTier(); },
    state() {
      return {
        tier,
        confetti: built ? confetti.visible : false,
        blinders: built ? blinders.visible : false,
        thermal: built ? +blindU.uThermal.value.toFixed(2) : 0,
        penlight: built ? myStick.visible : false,
        penlightColor: built ? "#" + tubeMat.userData.u.uStickCol.value.getHexString() : null,
        haze: built ? hazePlanes.filter(m => m.visible).length : 0,
        cheer: { action: cheerAct, energy: +cheerEnergy.toFixed(2), jumping: jumpAge < 0.48, clapping: clapAge < 0.38 }
      };
    }
  };
}
