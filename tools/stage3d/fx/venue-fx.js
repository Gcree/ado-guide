// 大場館專屬演出特效（只在 productions/ 的場館配置有寫 fx 時啟用，不影響其他場館）：
//   splitScreen：開場主螢幕前方兩片門扉從中間左右滑開（世運／日產 Ao）
//   water：副歌高潮舞台前緣噴發光水柱（單一 InstancedMesh + Y 軸柱狀公告板，側面看台依然飽滿）
//   lasers：高空交叉雷射扇掃過巨蛋天花板（單一 InstancedMesh，大巨蛋／東京巨蛋 よだか）
//   roam："balloon"（大巨蛋高空大氣球繞場）或 "cart"（世運／日產外圈跑道台車繞場，完整避開所有地板席）
import {
  Group, Mesh, InstancedMesh, InstancedBufferAttribute, Object3D, Color,
  PlaneGeometry, BoxGeometry, CylinderGeometry, SphereGeometry, Sprite, SpriteMaterial,
  MeshStandardMaterial, MeshBasicMaterial, ShaderMaterial, AdditiveBlending, DoubleSide, MathUtils
} from "three";
import { FOG, HDR_ADD } from "./common.js";

const noRay = () => {};

const WATER_VERT = /* glsl */`
  varying vec2 vUv; varying float vD;
  void main() {
    vUv = uv;
    vec3 base = (modelMatrix * instanceMatrix * vec4(0.0, 0.0, 0.0, 1.0)).xyz;
    float sx = length(instanceMatrix[0].xyz);
    float sy = length(instanceMatrix[1].xyz);
    vec3 toCam = cameraPosition - base;
    vec2 h = normalize(vec2(toCam.z, -toCam.x) + vec2(1e-5, 0.0));
    vec3 right = vec3(h.x, 0.0, h.y);
    vec3 worldPos = base + right * (position.x * sx) + vec3(0.0, position.y * sy, 0.0);
    vec4 mv = viewMatrix * vec4(worldPos, 1.0);
    vD = -mv.z;
    gl_Position = projectionMatrix * mv;
  }`;

const WATER_FRAG = /* glsl */`
  varying vec2 vUv; varying float vD;
  uniform vec3 uC1, uC2; uniform float uTime, uWater, uHit, uHdr, uReduce;
  ${FOG}
  float h21(vec2 p) { return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453); }
  float noise(vec2 p) {
    vec2 i = floor(p), f = fract(p); f = f * f * (3.0 - 2.0 * f);
    return mix(mix(h21(i), h21(i + vec2(1, 0)), f.x), mix(h21(i + vec2(0, 1)), h21(i + vec2(1, 1)), f.x), f.y);
  }
  void main() {
    if (uWater <= 0.01) discard;
    float t = uReduce > 0.5 ? 0.0 : uTime;
    float x = abs(vUv.x - 0.5) * 2.0;
    float h = vUv.y;
    float maxH = 0.25 + 0.75 * uWater;
    float width = mix(0.24, 0.72, h) * (0.85 + 0.25 * uWater);
    float core = smoothstep(width, width * 0.18, x);
    float topFade = smoothstep(maxH, maxH * 0.55, h);
    float botFade = smoothstep(0.0, 0.08, h);
    float spray = noise(vec2(vUv.x * 10.0, h * 9.0 - t * 7.5)) * 0.65 + noise(vec2(vUv.x * 22.0, h * 18.0 - t * 12.0)) * 0.35;
    float a = core * topFade * botFade * (0.35 + 0.65 * spray) * uWater * 0.85 * mix(0.45, 1.0, fogK(vD));
    vec3 col = mix(mix(uC1, vec3(0.72, 0.92, 1.0), 0.55), vec3(1.15), smoothstep(0.45, 0.95, spray) * 0.72 + uHit * 0.22);
    float hdr = mix(1.0, 1.65, uHdr);
    gl_FragColor = vec4(col * hdr, a);
    #include <colorspace_fragment>
  }`;

const LASER_VERT = /* glsl */`
  attribute float aAlt;
  varying float vT; varying float vD; varying float vAlt; varying float vCore;
  void main() {
    vT = clamp(-position.y / 140.0, 0.0, 1.0);
    vAlt = aAlt;
    vec4 mv = modelViewMatrix * instanceMatrix * vec4(position, 1.0);
    vec3 n = normalize(normalMatrix * (mat3(instanceMatrix) * normal));
    vCore = abs(dot(n, normalize(-mv.xyz)));
    vD = -mv.z;
    gl_Position = projectionMatrix * mv;
  }`;

const LASER_FRAG = /* glsl */`
  varying float vT; varying float vD; varying float vAlt; varying float vCore;
  uniform vec3 uC1, uC2, uLaserCol; uniform float uI, uTime, uHdr, uLaserMix, uReduce;
  ${FOG}
  void main() {
    // 真實同調雷射：極銳利白熱芯＋高飽和電光色邊緣；支援單曲腳本獨立指定雷射色（如猩紅舞台上的冰白幾何雷射網）
    vec3 defCol = mix(uC1 * 1.35, mix(uC2 * 1.35, vec3(0.3, 0.92, 1.0), 0.35), vAlt);
    vec3 scriptCol = mix(uLaserCol * 1.35, vec3(1.12, 1.16, 1.22), vAlt * 0.38);
    vec3 base = mix(defCol, scriptCol, uLaserMix);
    float core = pow(max(clamp(vCore, 0.0, 1.0), 1e-4), 2.2);
    vec3 col = mix(base, vec3(1.15, 1.18, 1.25), core * 0.65);
    float shimmer = uReduce > 0.5 ? 0.93 : (0.86 + 0.14 * sin(vT * 38.0 - uTime * 14.0 + vAlt * 6.28));
    float a = uI * (0.45 + 0.85 * core) * shimmer * pow(max(1e-4, 1.0 - vT), 1.05) * smoothstep(0.0, 0.015, vT) * mix(0.45, 1.0, fogK(vD));
    float gain = mix(min(0.95, a), min(3.2, a * 2.35), uHdr);
    gl_FragColor = vec4(col * gain, min(1.0, gain));
    #include <colorspace_fragment>
  }`;

// 液態天幕（Liquid Sky）寬扇面雷射薄片：橫切巨蛋高空，帶細密掃描衍射光束紋
const SHEET_VERT = /* glsl */`
  attribute float aAlt;
  varying vec2 vUv; varying float vD; varying float vAlt;
  void main() {
    vUv = uv;
    vAlt = aAlt;
    vec4 mv = modelViewMatrix * instanceMatrix * vec4(position, 1.0);
    vD = -mv.z;
    gl_Position = projectionMatrix * mv;
  }`;

const SHEET_FRAG = /* glsl */`
  varying vec2 vUv; varying float vD; varying float vAlt;
  uniform vec3 uC1, uC2, uLaserCol; uniform float uI, uTime, uHdr, uLaserMix, uReduce;
  ${FOG}
  void main() {
    // 扇形幾何（底邊窄、上邊展開）：vUv.y = 0 在發射端，1 在遠端
    float t = uReduce > 0.5 ? 0.0 : uTime;
    float spread = mix(0.06, 1.0, vUv.y);
    float x = (vUv.x - 0.5) * 2.0;
    if (abs(x) > spread) discard;
    float nx = x / max(spread, 0.01);
    float edge = 1.0 - smoothstep(0.75, 1.0, abs(nx));
    // 高頻掃描雷射光線紋（多道細射線在薄霧扇面中閃動）
    float r1 = 0.5 + 0.5 * sin(nx * 28.0 + t * (1.8 + vAlt) + vAlt * 4.0), r1_2 = r1 * r1;
    float rays = r1_2 * r1_2;
    float f1 = 0.5 + 0.5 * sin(nx * 74.0 - t * 3.6), f1_2 = f1 * f1;
    float fine = f1_2 * f1_2 * f1_2;
    float fall = smoothstep(0.0, 0.04, vUv.y) * pow(max(1e-4, 1.0 - vUv.y), 1.25);
    vec3 defCol = mix(uC1 * 1.3, mix(uC2, vec3(0.25, 0.95, 1.0), 0.4), vAlt * 0.5);
    vec3 base = mix(defCol, uLaserCol * 1.28, uLaserMix);
    vec3 col = mix(base, vec3(1.15), fine * 0.55);
    float a = uI * edge * fall * (0.09 + 0.28 * rays + 0.32 * fine) * mix(0.45, 1.0, fogK(vD));
    float gain = mix(min(0.65, a), min(1.9, a * 1.45), uHdr);
    gl_FragColor = vec4(col * gain, min(1.0, gain));
    #include <colorspace_fragment>
  }`;

// 屋頂雷射落點火花點（Laser Terminator Dots）：雷射打到巨蛋天頂鋼構時的灼亮光點
const LDOT_FRAG = /* glsl */`
  varying vec2 vUv; varying float vD; varying float vAlt;
  uniform vec3 uC1, uC2, uLaserCol; uniform float uI, uHdr, uLaserMix;
  ${FOG}
  void main() {
    float r = length(vUv * 2.0 - 1.0);
    if (r > 1.0) discard;
    float core = exp(-r * r * 14.0), halo = exp(-r * r * 3.2);
    vec3 base = mix(mix(uC1 * 1.35, vec3(0.4, 0.95, 1.0), vAlt), uLaserCol * 1.35, uLaserMix);
    vec3 col = mix(base, vec3(1.3), core * 0.85);
    float a = uI * (core * 1.25 + halo * 0.45) * mix(0.5, 1.0, fogK(vD));
    float gain = mix(min(1.0, a), min(3.4, a * 2.4), uHdr);
    gl_FragColor = vec4(col * gain, min(1.0, gain));
    #include <colorspace_fragment>
  }`;

// 體育場跑道台車（roam: "cart"）外圈軌道：依實際地板座位外包與田徑場半圓直道計算封閉跑道曲線，
// 確保繞場全程位於地板席外側、看台護牆內側，且於舞台前方走道平順折返（供 arch.test.mjs 直接驗證）
export function buildCartTrack({ venue, seats = [], front, zBack }) {
  const halfW = (venue && venue.floor && venue.floor.w ? venue.floor.w / 2 : 48);
  const halfD = (venue && venue.floor && venue.floor.d ? venue.floor.d / 2 : Math.abs(zBack || 90));
  const st = Math.max(0, halfD - halfW);

  let fzMin = Infinity, maxTrackR = 0, hasFloor = false;
  for (let i = 0; i < seats.length; i++) {
    const s = seats[i];
    if (s.kind !== "floor") continue;
    hasFloor = true;
    if (s.z < fzMin) fzMin = s.z;
    const zc = Math.max(-st, Math.min(st, s.z));
    const r = Math.hypot(s.x, s.z - zc);
    if (r > maxTrackR) maxTrackR = r;
  }
  if (!hasFloor) {
    maxTrackR = halfW * 0.84;
    fzMin = front + 5;
  }

  // 外圈半徑取在地板席最大跑道半徑與場地邊界之間，保留台車車身與看台護牆安全淨距
  const rx = Math.min(halfW - 1.5, Math.max(maxTrackR + 1.5, (maxTrackR + halfW) / 2));
  const zFront = Math.min(fzMin - 2.2, (front + fzMin) / 2);
  const dzF = Math.max(0, -st - zFront);
  const xFrontEnd = Math.sqrt(Math.max(1, rx * rx - dzF * dzF));
  const aFront = Math.asin(Math.min(0.95, dzF / rx));

  const pts = [];
  const pushArc = (cx, cz, r, a0, a1, steps) => {
    for (let i = 0; i < steps; i++) {
      const a = a0 + (a1 - a0) * (i / steps);
      pts.push([cx + Math.cos(a) * r, cz + Math.sin(a) * r]);
    }
  };

  // 舞台前走道直線 → 右前圓弧 → 右直道 → 後方 180° 跑道彎道 → 左直道 → 左前圓弧
  for (let i = 0; i < 24; i++) pts.push([-xFrontEnd + (2 * xFrontEnd * i) / 24, zFront]);
  if (aFront > 0.01) pushArc(0, -st, rx, -aFront, 0, 10);
  for (let i = 0; i < 24; i++) pts.push([rx, -st + (2 * st * i) / 24]);
  pushArc(0, st, rx, 0, Math.PI, 48);
  for (let i = 0; i < 24; i++) pts.push([-rx, st - (2 * st * i) / 24]);
  if (aFront > 0.01) pushArc(0, -st, rx, Math.PI, Math.PI + aFront, 10);

  const cum = [0];
  for (let i = 0; i < pts.length; i++) {
    const a = pts[i], b = pts[(i + 1) % pts.length];
    cum.push(cum[i] + Math.hypot(b[0] - a[0], b[1] - a[1]));
  }
  const total = cum[pts.length] || 1;

  function at(phase) {
    const L = (((phase % 1) + 1) % 1) * total;
    let lo = 0, hi = pts.length;
    while (hi - lo > 1) {
      const m = (lo + hi) >> 1;
      if (cum[m] <= L) lo = m; else hi = m;
    }
    const a = pts[lo], b = pts[(lo + 1) % pts.length];
    const seg = cum[lo + 1] - cum[lo] || 1;
    const t = (L - cum[lo]) / seg;
    return {
      x: a[0] + (b[0] - a[0]) * t,
      z: a[1] + (b[1] - a[1]) * t,
      yaw: Math.atan2(b[0] - a[0], b[1] - a[1])
    };
  }

  return { rx, zFront, total, at };
}

// 安可大氣球（roam: "balloon"）的軌道：內野上空的橢圓，在舞台前緣和觀眾最後面之間（arch.test.mjs 直接驗證）
//   y 是吊籃底；氣球中心在 y + 6.2、半徑 4.2
export function buildBalloonTrack({ venue, front, zBack }) {
  const rx = Math.min(48, venue.floor.w * 0.42), rz = Math.min(54, (zBack - front) * 0.42), cz = front + rz + 8;
  return {
    rx, rz, cz,
    at(phase) {
      const a = phase * Math.PI * 2;
      return { x: Math.sin(a) * rx, y: 22 + Math.sin(a * 2) * 1.8, z: cz - Math.cos(a) * rz };
    }
  };
}

export function createVenueFx({ scene, stage, U, st, mainScreen, cagePos, front, trussY, zBack, venue, seats = [], fxCfg = {}, roofY = null, roofBounds = null, mobile = false, reduce = false, silhouetteTex, glowTex }) {
  const cfg = fxCfg || {};
  const root = new Group();
  scene.add(root);
  const dummy = new Object3D();

  // ── 1. 開場主螢幕對開門（splitScreen：世運／日產 Ao）──
  let doors = null, doorOpen = 0;
  if (cfg.splitScreen && mainScreen) {
    const { sc, pos } = mainScreen;
    const hw = sc.w / 2 + 0.15;
    const doorMat = new MeshStandardMaterial({ color: "#0b101d", roughness: 0.42, metalness: 0.55, emissive: "#152544", emissiveIntensity: 0.5 });
    const seamMat = new MeshBasicMaterial({ color: "#5fd4ff", transparent: true, opacity: 0.8, blending: AdditiveBlending });
    const makeDoor = side => {
      const g = new Group();
      const panel = new Mesh(new BoxGeometry(hw, sc.h + 0.2, 0.14), doorMat);
      g.add(panel);
      const seam = new Mesh(new PlaneGeometry(0.18, sc.h), seamMat);
      seam.position.set(-side * (hw / 2 - 0.09), 0, 0.09);
      g.add(seam);
      g.position.set(pos.x + side * (hw / 2), pos.y, pos.z + 0.12);
      stage.add(g);
      return { g, side, x0: pos.x + side * (hw / 2), travel: hw + 1.4 };
    };
    doors = { list: [makeDoor(-1), makeDoor(1)], seamMat, doorMat };
  }

  // ── 2. 副歌前緣噴水柱（water：單一 InstancedMesh + Y 軸柱狀公告板，開演或觸發才建立）──
  const waterU = { uWater: { value: 0 } };
  let waterMesh = null, waterBuilt = false, waterLevel = 0, waterHold = 0;
  function ensureWater() {
    if (waterBuilt || !cfg.water) return;
    waterBuilt = true;
    const wMat = new ShaderMaterial({
      uniforms: { ...U, ...waterU },
      transparent: true, depthWrite: false, blending: AdditiveBlending, side: DoubleSide,
      vertexShader: WATER_VERT, fragmentShader: WATER_FRAG
    });
    const wGeo = new PlaneGeometry(1, 1);
    wGeo.translate(0, 0.5, 0);
    const n = mobile ? 4 : 6;
    waterMesh = new InstancedMesh(wGeo, wMat, n);
    for (let i = 0; i < n; i++) {
      const k = (i + 0.5) / n - 0.5;
      dummy.position.set(k * (st.w * 0.78), st.h, front - 0.45);
      dummy.rotation.set(0, 0, 0);
      dummy.scale.set(2.8, 12.5, 1);
      dummy.updateMatrix();
      waterMesh.setMatrixAt(i, dummy.matrix);
    }
    waterMesh.instanceMatrix.needsUpdate = true;
    waterMesh.visible = false;
    waterMesh.frustumCulled = false;
    waterMesh.raycast = noRay;
    root.add(waterMesh);
  }

  // ── 3. 高空交叉雷射扇＋液態天幕薄片＋屋頂雷射落點光斑（大巨蛋／東京巨蛋 よだか）──
  const laserU = { uI: { value: 0 }, uLaserCol: { value: new Color("#dceeff") }, uLaserMix: { value: 0 } };
  let laserMesh = null, sheetMesh = null, dotMesh = null, laserData = [], lasersBuilt = false;
  function ensureLasers() {
    if (lasersBuilt || !cfg.lasers) return;
    lasersBuilt = true;
    const n = mobile ? 16 : 24;
    const lGeo = new CylinderGeometry(0.04, 0.22, 140, 6, 1, true);
    lGeo.translate(0, -70, 0);
    const altArr = new Float32Array(n);
    for (let i = 0; i < n; i++) {
      const k = (i / (n - 1)) * 2 - 1;
      altArr[i] = i % 2 ? 1 : 0;
      laserData.push({ k, x: k * (st.w * 0.48), y: trussY - 0.15, z: cagePos.z + 1.5 });
    }
    lGeo.setAttribute("aAlt", new InstancedBufferAttribute(altArr, 1));
    const lMat = new ShaderMaterial({
      uniforms: { ...U, ...laserU }, ...HDR_ADD, side: DoubleSide,
      vertexShader: LASER_VERT, fragmentShader: LASER_FRAG
    });
    laserMesh = new InstancedMesh(lGeo, lMat, n);
    laserMesh.visible = false;
    laserMesh.frustumCulled = false;
    laserMesh.raycast = noRay;
    root.add(laserMesh);

    // 3 片寬幅「液態天幕」雷射扇面（Liquid Sky）橫貫巨蛋高空
    const sGeo = new PlaneGeometry(110, 125);
    sGeo.translate(0, 62.5, 0);
    sGeo.setAttribute("aAlt", new InstancedBufferAttribute(new Float32Array([0, 0.5, 1]), 1));
    const sMat = new ShaderMaterial({
      uniforms: { ...U, ...laserU }, ...HDR_ADD, side: DoubleSide,
      vertexShader: SHEET_VERT, fragmentShader: SHEET_FRAG
    });
    sheetMesh = new InstancedMesh(sGeo, sMat, 3);
    sheetMesh.visible = false;
    sheetMesh.frustumCulled = false;
    sheetMesh.raycast = noRay;
    root.add(sheetMesh);

    // 屋頂雷射落點光點（若為室內巨蛋有 roofY）
    if (roofY) {
      const dGeo = new PlaneGeometry(2.6, 2.6);
      dGeo.rotateX(Math.PI / 2);
      dGeo.setAttribute("aAlt", new InstancedBufferAttribute(altArr.slice(), 1));
      const dMat = new ShaderMaterial({
        uniforms: { ...U, ...laserU }, ...HDR_ADD, side: DoubleSide,
        vertexShader: SHEET_VERT, fragmentShader: LDOT_FRAG
      });
      dotMesh = new InstancedMesh(dGeo, dMat, n);
      dotMesh.visible = false;
      dotMesh.frustumCulled = false;
      dotMesh.raycast = noRay;
      root.add(dotMesh);
    }
  }

  // ── 4. 安可繞場（roam: "balloon" 大氣球 / "cart" 台車，啟動繞場才建立）──
  let roamGroup = null, roamBuilt = false, roamOn = false, roamPhase = 0, roamGlow = null, roamShellMat = null;
  let cartTrack = null, balloonTrack = null;
  const roamKind = cfg.roam || "";
  function ensureRoam() {
    if (roamBuilt || !roamKind) return;
    roamBuilt = true;
    if (roamKind === "balloon") {
      roamGroup = new Group();
      // 發光巨型氣球＋下方吊籃＋Ado 剪影
      roamShellMat = new MeshStandardMaterial({ color: "#dbeafe", emissive: "#38c6ff", emissiveIntensity: 0.7, roughness: 0.35, metalness: 0.15, transparent: true, opacity: 0.92 });
      const sphere = new Mesh(new SphereGeometry(4.2, 20, 14), roamShellMat);
      sphere.position.y = 6.2;
      roamGroup.add(sphere);
      roamGlow = new Sprite(new SpriteMaterial({ map: glowTex, color: "#5fd4ff", transparent: true, opacity: 0.5, blending: AdditiveBlending, depthWrite: false }));
      roamGlow.scale.set(14, 14, 1);
      roamGlow.position.y = 6.2;
      roamGroup.add(roamGlow);
      const ropeMat = new MeshBasicMaterial({ color: "#cbd5e1" });
      for (const [rx, rz] of [[-0.85, -0.85], [0.85, -0.85], [-0.85, 0.85], [0.85, 0.85]]) {
        const rope = new Mesh(new CylinderGeometry(0.03, 0.03, 3.2, 4), ropeMat);
        rope.position.set(rx, 2.5, rz);
        roamGroup.add(rope);
      }
      const basket = new Mesh(new BoxGeometry(2.1, 1.1, 2.1), new MeshStandardMaterial({ color: "#1e293b", emissive: "#1e3a5f", emissiveIntensity: 0.5, roughness: 0.5 }));
      basket.position.y = 0.55;
      roamGroup.add(basket);
      const adoSp = new Sprite(new SpriteMaterial({ map: silhouetteTex, transparent: true, depthWrite: false }));
      adoSp.scale.set(1.12, 1.68, 1);
      adoSp.position.set(0, 1.48, 0);
      roamGroup.add(adoSp);
      roamGroup.visible = false;
      scene.add(roamGroup);
    } else if (roamKind === "cart") {
      cartTrack = buildCartTrack({ venue, seats, front, zBack });
      roamGroup = new Group();
      // 跑道發光台車（トロッコ，車身順跑道切線朝向 +z）＋圍欄＋Ado 剪影
      roamShellMat = new MeshStandardMaterial({ color: "#172033", emissive: "#38c6ff", emissiveIntensity: 0.55, roughness: 0.4, metalness: 0.5 });
      const base = new Mesh(new BoxGeometry(2.2, 1.4, 3.4), roamShellMat);
      base.position.y = 0.7;
      roamGroup.add(base);
      const trim = new Mesh(new BoxGeometry(2.35, 0.16, 3.55), new MeshBasicMaterial({ color: "#7dd3fc" }));
      trim.position.y = 1.42;
      roamGroup.add(trim);
      roamGlow = new Sprite(new SpriteMaterial({ map: glowTex, color: "#5fd4ff", transparent: true, opacity: 0.45, blending: AdditiveBlending, depthWrite: false }));
      roamGlow.scale.set(8, 8, 1);
      roamGlow.position.y = 2.4;
      roamGroup.add(roamGlow);
      const adoSp = new Sprite(new SpriteMaterial({ map: silhouetteTex, transparent: true, depthWrite: false }));
      adoSp.scale.set(1.12, 1.68, 1);
      adoSp.position.set(0, 2.25, 0);
      roamGroup.add(adoSp);
      roamGroup.visible = false;
      scene.add(roamGroup);
    }
  }

  function placeRoam(phase) {
    if (!roamGroup) return;
    if (roamKind === "balloon") {
      // 大巨蛋內野高空橢圓弧線（面向 L2–L4 看台高度約 21–24m）
      balloonTrack = balloonTrack || buildBalloonTrack({ venue, front, zBack });
      const p = balloonTrack.at(phase);
      roamGroup.position.set(p.x, p.y, p.z);
    } else if (roamKind === "cart" && cartTrack) {
      // 世運／日產 400m 跑道外圈平穩繞場（完整避開所有地板席）
      const p = cartTrack.at(phase);
      roamGroup.position.set(p.x, 0.05, p.z);
      roamGroup.rotation.y = p.yaw;
    }
  }

  function setRoam(on) {
    if (!roamKind) return false;
    roamOn = !!on;
    if (roamOn) { ensureRoam(); placeRoam(roamPhase); }
    return roamOn;
  }

  // laserGain：燈光師給的雷射強度（主歌、抒情是 0）；light：完整燈光師狀態（支援單曲獨立雷射色與 lattice 幾何交叉網）
  function update(dt, showOn, s, house, laserGain = 1, light = null) {
    // 1. 對開門：開演打開、散場關回
    if (doors) {
      const target = showOn ? 1 : 0;
      doorOpen += (target - doorOpen) * Math.min(1, dt * (reduce ? 40 : 1.8));
      const e = doorOpen < 0.5 ? 2 * doorOpen * doorOpen : 1 - Math.pow(-2 * doorOpen + 2, 2) / 2;
      doors.list.forEach(d => {
        d.g.position.x = d.x0 + d.side * d.travel * e;
        d.g.visible = doorOpen < 0.995;
      });
      doors.seamMat.color.copy(U.uC1.value);
      doors.seamMat.opacity = (1 - e) * (0.45 + 0.45 * (1 - house));
    }

    const active = showOn || house < 0.98;
    // 2. 噴水柱：副歌高潮（fire／uFireK）持續噴射約 2.4 秒，或大合唱高舉（raise > 0.65）時噴射
    if (cfg.water && (active || waterLevel > 0.02)) {
      ensureWater();
      if (active && U.uFireK.value > 0.1) waterHold = Math.max(waterHold, 2.4);
      if (waterHold > 0) waterHold = Math.max(0, waterHold - dt);
      const want = active && s ? Math.max(U.uFireK.value, waterHold > 0 ? Math.min(1, waterHold * 0.8) : 0, s.raise > 0.65 ? (s.raise - 0.55) * 1.6 : 0) : 0;
      waterLevel += (want - waterLevel) * Math.min(1, dt * (want > waterLevel ? 7 : 2.6));
      waterU.uWater.value = waterLevel;
      if (waterMesh) waterMesh.visible = waterLevel > 0.02;
    }

    // 3. 高空交叉雷射扇＋液態天幕＋屋頂落點光點
    if (cfg.lasers && (active || lasersBuilt)) {
      if (active) ensureLasers();
      const on = active && s;
      const t = (s && s.t) || 0, hit = (s && s.hit) || 0, raise = (s && s.raise) || 0, fk = U.uFireK.value;
      const intensity = on ? MathUtils.clamp(0.24 + hit * 0.36 + raise * 0.36 + fk * 0.45, 0, 1.0) * laserGain : 0;
      if (laserMesh) {
        const showL = intensity > 0.04;
        laserMesh.visible = showL;
        if (sheetMesh) sheetMesh.visible = showL;
        if (dotMesh) dotMesh.visible = showL;
        laserU.uI.value = intensity;
        if (light && light.laserCol) {
          laserU.uLaserCol.value.set(light.laserCol);
          laserU.uLaserMix.value = 1;
        } else {
          laserU.uLaserMix.value = 0;
        }
        if (showL) {
          const isLattice = !!(light && light.preset === "lattice");
          dummy.scale.set(1, 1, 1);
          for (let i = 0; i < laserData.length; i++) {
            const ld = laserData[i];
            const sweep = reduce ? 0 : Math.sin(t * (isLattice ? 1.15 : 0.95) + ld.k * 2.2) * (isLattice ? 0.16 : 0.32);
            const side = i % 2 ? 1 : -1;
            const pitch = isLattice
              ? -Math.PI * 0.61 - (i % 3) * 0.085 - Math.cos((reduce ? 0 : t * 0.7) + i) * 0.06
              : -Math.PI * 0.68 - Math.cos((reduce ? 0 : t * 0.58) + Math.abs(ld.k) * 1.6) * 0.16;
            const yaw = isLattice
              ? side * (0.72 + Math.abs(ld.k) * 0.34) + sweep
              : ld.k * 0.58 + sweep;
            const roll = isLattice ? side * 0.52 + ld.k * 0.18 : ld.k * 0.4;
            dummy.position.set(ld.x, ld.y, ld.z);
            dummy.rotation.set(pitch, yaw, roll);
            dummy.updateMatrix();
            laserMesh.setMatrixAt(i, dummy.matrix);
            if (dotMesh && roofY) {
              // 算雷射軸線（區域 -Y 經旋轉後）打到巨蛋屋頂的落點（二次迭代＋邊界檢查，超界時歸零避免留在 (0,0,0)）
              const dx = -dummy.matrix.elements[4], dy = -dummy.matrix.elements[5], dz = -dummy.matrix.elements[6];
              let placed = false;
              if (dy > 0.08) {
                let ry = roofY(ld.x, ld.z + 35);
                let l = Math.min(130, Math.max(10, (ry - ld.y) / dy));
                let hx = ld.x + dx * l, hz = ld.z + dz * l;
                ry = roofY(hx, hz);
                l = Math.min(130, Math.max(10, (ry - ld.y) / dy));
                hx = ld.x + dx * l; hz = ld.z + dz * l;
                const inBounds = !roofBounds || (roofBounds.r
                  ? Math.hypot(hx - (roofBounds.cx || 0), hz - (roofBounds.cz || 0)) < roofBounds.r
                  : (Math.abs(hx) < roofBounds.x && Math.abs(hz) < roofBounds.z));
                if (inBounds) {
                  dummy.position.set(hx, roofY(hx, hz) - 0.25, hz);
                  dummy.rotation.set(0, 0, 0);
                  dummy.scale.setScalar(1.0 + hit * 0.5);
                  dummy.updateMatrix();
                  dotMesh.setMatrixAt(i, dummy.matrix);
                  placed = true;
                }
              }
              if (!placed) {
                dummy.position.set(0, -999, 0);
                dummy.scale.setScalar(0);
                dummy.updateMatrix();
                dotMesh.setMatrixAt(i, dummy.matrix);
              }
              dummy.scale.set(1, 1, 1);
            }
          }
          laserMesh.instanceMatrix.needsUpdate = true;
          if (dotMesh) dotMesh.instanceMatrix.needsUpdate = true;
          if (sheetMesh) {
            const ts = reduce ? 0 : t;
            for (let i = 0; i < 3; i++) {
              const sgn = i - 1;
              dummy.position.set(sgn * (st.w * 0.22), trussY - 0.3, cagePos.z + 1.8);
              dummy.rotation.set(Math.PI * 0.41 + Math.sin(ts * 0.52 + i * 2.1) * 0.09, sgn * 0.24 + Math.cos(ts * 0.38 + i) * 0.14, Math.sin(ts * 0.45 + i * 1.7) * 0.18);
              dummy.scale.set(1, 1, 1);
              dummy.updateMatrix();
              sheetMesh.setMatrixAt(i, dummy.matrix);
            }
            sheetMesh.instanceMatrix.needsUpdate = true;
          }
        }
      }
    }

    // 4. 安可繞場
    if (roamKind && (roamOn || roamBuilt)) {
      const showRoam = roamOn && active;
      if (showRoam) ensureRoam();
      if (roamGroup) {
        roamGroup.visible = showRoam;
        if (showRoam) {
          if (!reduce) roamPhase = (roamPhase + dt / 46) % 1;
          placeRoam(roamPhase);
          const col = U.uC1.value;
          if (roamShellMat) roamShellMat.emissive.copy(col);
          if (roamGlow) roamGlow.material.color.copy(col);
        }
      }
    }
  }

  // 閒置預熱：先建立水柱／雷射幾何與材質（保持隱藏），讓瀏覽器在待機空檔預先編譯著色器，避免按「開演」瞬間卡頓
  function prewarm() {
    if (cfg.water) ensureWater();
    if (cfg.lasers) ensureLasers();
  }

  return {
    update,
    setRoam,
    prewarm,
    triggerWater() { if (cfg.water) { ensureWater(); waterHold = 2.4; } },
    isRoam: () => roamOn && !!roamKind,
    roamKind: () => roamKind,
    state: () => ({
      doors: doors ? +doorOpen.toFixed(2) : null,
      water: cfg.water ? +waterLevel.toFixed(2) : null,
      lasers: laserMesh && laserMesh.visible ? laserData.length : 0,
      roam: roamOn && !!roamKind ? roamKind : null
    })
  };
}
