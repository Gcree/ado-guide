// 演唱會現場沉浸感特效（全部 GPU 著色器驅動、合計僅 ~5 個 draw call，並內建 3 階效能守門員）：
//   1. 空氣漂浮微塵光點（Dust Motes）：燈光束裡緩緩飄浮的煙霧微粒（1 draw call）
//   2. 舞台低空乾冰／冷藍薄霧（Stage Haze）：舞台與前排地板的低空流霧（1–2 draw calls）
//   3. 副歌／開火「銀テープ」金屬彩帶噴發（Confetti Streamers）：100% GPU 物理拋物線＋翻滾反光（1 draw call）
//   4. 桁架觀眾席盲閃燈（Audience Blinders＋水平變形鏡頭炫光）：拍點與副歌刺眼閃白／冷藍炫光（1 draw call）
//   5. 第一人稱手中手燈（First-Person Penlight）：座位開演時右下角自己手裡揮舞的發光手燈（掛在鏡頭空間、第 2 層不入轉播鏡頭）
import {
  Group, Mesh, Points, BufferGeometry, InstancedBufferGeometry,
  BufferAttribute, InstancedBufferAttribute, PlaneGeometry, CylinderGeometry,
  ShaderMaterial, MeshBasicMaterial, MeshStandardMaterial,
  AdditiveBlending, DoubleSide, Color
} from "three";
import { FOG } from "./common.js";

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
  uniform vec3 uC1; uniform float uFireK;
  varying float vAlpha; varying float vD;
  ${FOG}
  void main() {
    float r = length(gl_PointCoord - 0.5) * 2.0;
    if (r > 1.0) discard;
    float g = exp(-r * r * 3.8);
    vec3 col = mix(mix(uC1, vec3(0.82, 0.94, 1.0), 0.55), vec3(1.0, 0.55, 0.22), uFireK * 0.65);
    gl_FragColor = vec4(col, g * vAlpha * fogK(vD));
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
  uniform vec3 uC1, uC2; uniform float uTime, uHit, uRaise, uFireK, uHouse, uLayer;
  ${FOG}
  float h21(vec2 p) { return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453); }
  float vn(vec2 p) {
    vec2 i = floor(p), f = fract(p); f = f * f * (3.0 - 2.0 * f);
    return mix(mix(h21(i), h21(i + vec2(1, 0)), f.x), mix(h21(i + vec2(0, 1)), h21(i + vec2(1, 1)), f.x), f.y);
  }
  void main() {
    vec2 p = vUv * 2.0 - 1.0;
    float edge = smoothstep(1.0, 0.22, length(p * vec2(0.95, 1.05)));
    vec2 q = vUv * vec2(4.2, 3.0) + vec2(uTime * (0.04 + uLayer * 0.025), -uTime * 0.03);
    float m = vn(q) * 0.62 + vn(q * 2.15 - vec2(uTime * 0.06, uTime * 0.02)) * 0.38;
    float wisps = smoothstep(0.32, 0.86, m);
    vec3 col = mix(mix(uC1, vec3(0.28, 0.62, 0.96), 0.38), uC2, smoothstep(0.2, 0.8, vUv.x));
    col = mix(col, vec3(1.0, 0.46, 0.16), uFireK * 0.72);
    float a = edge * wisps * (0.14 + uHit * 0.08 + uRaise * 0.08 + uFireK * 0.14) * (1.0 - uHouse * 0.88);
    gl_FragColor = vec4(col, a * mix(0.45, 1.0, fogK(vD)));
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
    vec3 lp = position;
    // 細長金屬彩帶尺寸
    lp *= vec3(0.16, 1.15, 1.0);
    lp = vec3(lp.x * c1 - lp.z * s1, lp.y, lp.x * s1 + lp.z * c1);
    lp = vec3(lp.x, lp.y * c2 - lp.z * s2, lp.y * s2 + lp.z * c2);

    vec4 mv = modelViewMatrix * vec4(pos + lp, 1.0);
    vGlint = pow(abs(c1 * c2), 2.2);
    vHue = aMisc.z;
    vAlpha = smoothstep(0.0, 0.12, age) * (1.0 - smoothstep(7.8, 10.4, age)) * smoothstep(0.18, 0.65, pos.y);
    gl_Position = projectionMatrix * mv;
  }`;

const CONF_FRAG = /* glsl */`
  uniform vec3 uC1;
  varying float vGlint; varying float vAlpha; varying float vHue;
  void main() {
    if (vAlpha <= 0.01) discard;
    // 銀色金屬基底＋部分 Ado 冷藍彩帶，翻轉到受光角時閃白光
    vec3 silver = vec3(0.82, 0.90, 1.0);
    vec3 tint = mix(silver, mix(uC1, vec3(0.45, 0.88, 1.0), 0.45), step(0.55, vHue));
    vec3 col = mix(tint * 0.65, vec3(1.0, 1.0, 1.0), 0.35 + vGlint * 0.65);
    gl_FragColor = vec4(col, vAlpha * (0.65 + vGlint * 0.35));
  }`;

// ── 4. 桁架觀眾席盲閃燈（Billboarded Anamorphic Blinders）──
const BLIND_VERT = /* glsl */`
  attribute vec3 aPos;
  attribute float aPhase;
  uniform float uSize;
  varying vec2 vUv; varying float vPhase; varying float vD;
  void main() {
    vUv = uv;
    vPhase = aPhase;
    vec4 mv = modelViewMatrix * vec4(aPos, 1.0);
    vD = -mv.z;
    // 永遠面向鏡頭（Billboard），橫向拉寬做變形鏡頭炫光
    mv.xy += position.xy * vec2(uSize * 3.8, uSize * 1.15);
    gl_Position = projectionMatrix * mv;
  }`;

const BLIND_FRAG = /* glsl */`
  varying vec2 vUv; varying float vPhase; varying float vD;
  uniform vec3 uC1; uniform float uTime, uHit, uRaise, uFireK, uHouse;
  ${FOG}
  void main() {
    vec2 p = vUv * 2.0 - 1.0;
    // 中心熾白核心＋水平冷藍／暖白光斑條紋
    float core = exp(-dot(p * vec2(3.6, 1.6), p * vec2(3.6, 1.6)) * 3.2);
    float streak = exp(-abs(p.y) * 11.0) * exp(-p.x * p.x * 2.2);
    float halo = exp(-dot(p * vec2(1.4, 1.1), p * vec2(1.4, 1.1)) * 2.4);
    float pulse = 0.72 + 0.28 * sin(uTime * 5.0 + vPhase);
    float power = (uHit * 0.75 + uRaise * 0.45 + uFireK * 0.85) * pulse * (1.0 - uHouse);
    if (power <= 0.04) discard;
    vec3 tint = mix(mix(uC1, vec3(0.76, 0.92, 1.0), 0.55), vec3(1.0, 0.82, 0.55), uFireK * 0.55);
    vec3 col = mix(tint, vec3(1.0), core * 0.85);
    float a = (core * 0.85 + streak * 0.48 + halo * 0.16) * min(1.0, power * 0.82) * mix(0.4, 1.0, fogK(vD));
    gl_FragColor = vec4(col, a);
  }`;

export function createImmersion({ scene, camera, U, st, front, trussY, zBack, venue, mobile = false, reduce = false, glowTex }) {
  // 延遲建立：開演前這些沉浸層全都不顯示，等第一次開演／發射彩帶時才建立幾何與著色器，避免拖慢首幀
  const dustMax = mobile ? 180 : 380;
  const confMax = mobile ? 140 : 280;
  let built = false;
  let dust = null, dustGeo = null, dustU = null;
  let hazePlanes = [], confGeo = null, confU = null, confetti = null;
  let blinders = null, myStick = null, tubeMat = null, stickGlowMat = null;

  let tier = mobile ? 1 : 2;
  let confAge = 99;
  let pumpBoost = 0;
  let lastClimaxFire = -99;
  const tmpCol = new Color();
  const WHITE = new Color("#ffffff");

  function applyTier() {
    if (!built) return;
    dust.visible = !reduce && tier >= 1;
    dustGeo.setDrawRange(0, tier >= 2 ? dustMax : Math.round(dustMax * 0.55));
    hazePlanes[0].visible = tier >= 1;
    hazePlanes[1].visible = tier >= 2;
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

    // ── 3. 銀テープ金屬彩帶噴發 ──
    const confBase = new PlaneGeometry(1, 1);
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

    // ── 4. 桁架觀眾席盲閃燈（Audience Blinders）──
    const blindN = mobile ? 6 : 8;
    const blindBase = new PlaneGeometry(2, 2);
    const blindGeo = new InstancedBufferGeometry();
    blindGeo.index = blindBase.index;
    blindGeo.attributes.position = blindBase.attributes.position;
    blindGeo.attributes.uv = blindBase.attributes.uv;
    const bPos = new Float32Array(blindN * 3);
    const bPh = new Float32Array(blindN);
    for (let i = 0; i < blindN; i++) {
      const k = (i + 0.5) / blindN - 0.5;
      bPos[i * 3] = k * (st.w * 0.88);
      bPos[i * 3 + 1] = trussY - 0.45;
      bPos[i * 3 + 2] = front - 1.2;
      bPh[i] = i * 1.15;
    }
    blindGeo.setAttribute("aPos", new InstancedBufferAttribute(bPos, 3));
    blindGeo.setAttribute("aPhase", new InstancedBufferAttribute(bPh, 1));
    blindGeo.instanceCount = blindN;
    const blindMat = new ShaderMaterial({
      uniforms: { ...U, uSize: { value: Math.max(2.0, Math.min(3.6, st.w * 0.075)) } },
      transparent: true, depthWrite: false, blending: AdditiveBlending,
      vertexShader: BLIND_VERT, fragmentShader: BLIND_FRAG
    });
    blinders = new Mesh(blindGeo, blindMat);
    blinders.frustumCulled = false;
    blinders.renderOrder = 4;
    blinders.layers.set(2);
    root.add(blinders);

    // ── 5. 第一人稱手中手燈（My Penlight，掛在鏡頭右下角，只於座位開演時顯示）──
    myStick = new Group();
    myStick.visible = false;
    myStick.layers.set(2);
    const handle = new Mesh(
      new CylinderGeometry(0.017, 0.015, 0.13, 10),
      new MeshStandardMaterial({ color: "#151926", roughness: 0.55, metalness: 0.35 })
    );
    handle.position.y = 0.065;
    const collar = new Mesh(
      new CylinderGeometry(0.021, 0.018, 0.024, 10),
      new MeshStandardMaterial({ color: "#94a3b8", roughness: 0.3, metalness: 0.8 })
    );
    collar.position.y = 0.135;
    tubeMat = new MeshBasicMaterial({ color: "#02b4f5", toneMapped: false });
    const tube = new Mesh(new CylinderGeometry(0.019, 0.018, 0.22, 12), tubeMat);
    tube.position.y = 0.255;
    stickGlowMat = new MeshBasicMaterial({
      map: glowTex, color: "#02b4f5", transparent: true, opacity: 0.52,
      blending: AdditiveBlending, depthWrite: false, side: DoubleSide
    });
    const stickGlow = new Mesh(new PlaneGeometry(0.32, 0.44), stickGlowMat);
    stickGlow.position.set(0, 0.255, -0.01);
    myStick.add(handle, collar, tube, stickGlow);
    myStick.traverse(o => { o.layers.set(2); o.renderOrder = 8; });
    camera.add(myStick);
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

  function pump() {
    pumpBoost = Math.min(1.0, pumpBoost + 0.85);
  }

  function update(dt, showOn, s, { house, mode, cmp, pr }) {
    const active = showOn && house < 0.92;
    if (!built) {
      if (!active && confAge >= 11) return;
      ensureBuilt();
    }
    dustU.uPR.value = pr || 1;
    pumpBoost = Math.max(0, pumpBoost - dt * 3.4);

    if (confAge < 11) {
      confAge += dt;
      confU.uAge.value = confAge;
      confetti.visible = confAge < 10.6;
    } else {
      confetti.visible = false;
    }

    blinders.visible = active && !reduce;
    if (tier >= 1) {
      hazePlanes[0].visible = active;
      hazePlanes[1].visible = active && tier >= 2;
    }
    dust.visible = active && !reduce && tier >= 1;

    // 副歌高潮或噴火自動射出銀テープ（15 秒冷卻，避免連噴）
    if (active && s && (s.fire || (s.raise > 0.88 && s.hit > 0.72))) {
      if (s.t - lastClimaxFire > 15 || confAge > 10.5) {
        lastClimaxFire = s.t;
        launchConfetti();
      }
    }

    // 第一人稱手燈：座位視角＋開演中＋非並排時顯示，隨節奏揮舞
    const showStick = active && mode === "seat" && !cmp;
    myStick.visible = showStick;
    if (showStick && s) {
      const sw = reduce ? 0 : Math.sin(s.swing * Math.PI);
      const hit = s.hit || 0;
      const raise = s.raise || 0;
      const thrust = pumpBoost * 0.11 + raise * 0.04;
      myStick.position.set(0.24 - sw * 0.018, -0.34 + Math.abs(sw) * 0.038 + hit * 0.016 + thrust, -0.52);
      myStick.rotation.set(0.18 - sw * 0.34 - pumpBoost * 0.45 - raise * 0.14, -0.14, 0.24 - sw * 0.18);
      tmpCol.copy(U.uC1.value);
      tubeMat.color.copy(tmpCol).lerp(WHITE, 0.22 + hit * 0.25 + pumpBoost * 0.3);
      stickGlowMat.color.copy(tmpCol);
      stickGlowMat.opacity = 0.42 + hit * 0.24 + raise * 0.16 + pumpBoost * 0.28;
    }
  }

  return {
    update,
    launchConfetti,
    pump,
    setTier(t) { tier = Math.max(0, Math.min(2, t)); applyTier(); },
    state() {
      return {
        tier,
        confetti: built ? confetti.visible : false,
        blinders: built ? blinders.visible : false,
        penlight: built ? myStick.visible : false,
        haze: built ? hazePlanes.filter(m => m.visible).length : 0
      };
    }
  };
}
