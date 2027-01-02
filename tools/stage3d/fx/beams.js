// 電影級舞台光束引擎 2.0：
//   1. 體積光錐（1 InstancedMesh）：雙層實心核心＋Mie 前向散射外暈＋燈口熱點＋雙層飄霧＋旋轉 Gobo 條紋（HDR 加光觸發真泛光）
//   2. 實體搖頭燈具外殼（1 InstancedMesh）：每支光束起點掛上真實燈頭，即時跟隨光束方向擺頭
//   3. 燈口定向星芒眩光（1 InstancedMesh）：永遠面向鏡頭，掃過觀眾視線軸時爆出六角衍射星芒與變形水平光絲
//   4. 3D 投影光斑（1 InstancedMesh）：往下打的光束投影在舞台面、平台與觀眾地板；往上打的光束投影在室內場館／巨蛋屋頂鋼構！
// 七種燈群：truss 主頂棚桁架、pod 中場懸吊幾何燈具組、mh 平台搖頭燈、up 舞台前緣光幕（X4 Bar）、
//          back 籠後 Ado 剪影背光幕、boom 兩翼側燈塔、follow 追蹤燈
import {
  InstancedMesh, InstancedBufferAttribute, PlaneGeometry, CylinderGeometry,
  ShaderMaterial, MeshStandardMaterial, FrontSide, DoubleSide, Color, Vector3, Quaternion, Matrix4
} from "three";
import { FOG, HDR_ADD, BEAM_GLSL } from "./common.js";

const KINDS = ["truss", "pod", "mh", "up", "back", "boom", "follow"];
const LEN = { truss: 28, pod: 26, mh: 34, up: 26, back: 30, boom: 26, follow: 44 };
const STRENGTH = { truss: .92, pod: 1.05, mh: 1.25, up: 1.05, back: 1.35, boom: .88, follow: .55 };
const RADIUS = { truss: [.11, 2.0], pod: [.09, 1.65], mh: [.045, .52], up: [.045, .72], back: [.045, .48], boom: [.06, .88], follow: [.12, 1.3] };
const LENS_SIZE = { truss: .62, pod: .58, mh: .64, up: .44, back: .58, boom: .58 };
// 光束裡的條紋（gobo）：[圈數, 深度倍率]；背光、追蹤燈保持乾淨銳利
const GOBO = { truss: [6, 1], pod: [5, .9], mh: [3, .85], up: [4, .65], back: [3, .2], boom: [4, .8], follow: [3, 0] };
const POOL_MAX = 32;
const WARM = new Color("#ffeed6"), WHITE = new Color("#f2f6ff");
const noRay = () => {};
const clamp = (v, a, b) => Math.min(b, Math.max(a, v));

// counts：{ truss, pod, mh, up, back, boom, follow }；scale 場館比例；tier 效能階級 0–2
export function createBeams(parent, U, counts, { scale = 1, tier = 2, reduce = false } = {}) {
  const beams = [], lensIndices = [];
  for (const kind of KINDS) {
    const n = counts[kind] || 0;
    for (let i = 0; i < n; i++) {
      const idx = beams.length, lensIdx = kind !== "follow" ? lensIndices.length : -1;
      if (lensIdx >= 0) lensIndices.push(idx);
      beams.push({
        position: new Vector3(), dir: new Vector3(0, kind === "truss" || kind === "pod" ? -1 : 1, 0),
        userData: { kind, i, n, x: n > 1 ? (i / (n - 1)) * 2 - 1 : 0, side: i % 2 ? 1 : -1, ph: i * 1.7, col: i % 3, idx, lensIdx }
      });
    }
  }
  const N = beams.length, NL = lensIndices.length;
  const B = { uTier: { value: tier }, uSpread: { value: 1 }, uGobo: { value: 0 }, uSpin: { value: 0 }, uPrism: { value: 0 }, uFloorY: { value: 0 } };

  // ── 1. 體積光束圓錐（HDR 雙層核心＋外暈＋飄霧＋Gobo）──
  const unitCyl = new CylinderGeometry(1, 1, 1, 24, 1, true);
  unitCyl.translate(0, -0.5, 0);
  const geomArr = new Float32Array(N * 4), colArr = new Float32Array(N * 3), dynArr = new Float32Array(N * 2), goboArr = new Float32Array(N * 3);
  beams.forEach(({ userData: { kind, ph, side } }, k) => {
    geomArr.set([RADIUS[kind][0], RADIUS[kind][1] * scale, LEN[kind] * scale, STRENGTH[kind]], k * 4);
    goboArr.set([GOBO[kind][0], GOBO[kind][1], ph * side], k * 3);
    dynArr[k * 2] = LEN[kind] * scale;
  });
  const aBeamCol = new InstancedBufferAttribute(colArr, 3), aBeamDyn = new InstancedBufferAttribute(dynArr, 2);
  unitCyl.setAttribute("aGeom", new InstancedBufferAttribute(geomArr, 4));
  unitCyl.setAttribute("aGobo", new InstancedBufferAttribute(goboArr, 3));
  unitCyl.setAttribute("aCol", aBeamCol);
  unitCyl.setAttribute("aDyn", aBeamDyn);
  const beamMat = new ShaderMaterial({
    uniforms: { ...U, ...B }, ...HDR_ADD, side: FrontSide,
    vertexShader: /* glsl */`
      attribute vec4 aGeom; attribute vec3 aCol; attribute vec2 aDyn; attribute vec3 aGobo;
      uniform float uSpread;
      varying float vT; varying vec3 vN; varying vec3 vV; varying float vD; varying vec3 vAxis;
      varying vec3 vCol; varying float vI; varying float vAng; varying vec3 vW; varying vec3 vGobo; varying float vTau;
      void main() {
        if (aDyn.y * aGeom.w < 0.004) { gl_Position = vec4(2.0, 2.0, 2.0, 1.0); return; }
        float t = -position.y, len = aDyn.x;
        float slope = (aGeom.y * uSpread - aGeom.x) / aGeom.z;
        float r = aGeom.x + slope * t * len;
        vec4 w = modelMatrix * instanceMatrix * vec4(position.x * r, position.y * len, position.z * r, 1.0);
        vec4 mv = viewMatrix * w;
        mat3 nm = mat3(viewMatrix) * mat3(modelMatrix) * mat3(instanceMatrix);
        vT = t;
        vTau = 0.018 * t * len;                                       // 光學深度：霧的消光係數 × 離燈口的公尺數
        vN = nm * normalize(vec3(normal.x, slope, normal.z));
        vAxis = nm * vec3(0.0, -1.0, 0.0);
        vV = -mv.xyz;
        vD = -mv.z;
        vW = w.xyz;
        vAng = uv.x * 6.28318;
        vCol = aCol; vI = aDyn.y * aGeom.w; vGobo = aGobo;
        gl_Position = projectionMatrix * mv;
      }`,
    fragmentShader: /* glsl */`
      varying float vT; varying vec3 vN; varying vec3 vV; varying float vD; varying vec3 vAxis;
      varying vec3 vCol; varying float vI; varying float vAng; varying vec3 vW; varying vec3 vGobo; varying float vTau;
      uniform float uTime, uTier, uSpread, uGobo, uSpin, uPrism, uFloorY, uHdr;
      ${FOG}
      ${BEAM_GLSL}
      float h21(vec2 p) { p = fract(p * vec2(0.1031, 0.1137)); p += dot(p, p.yx + 33.33); return fract((p.x + p.y) * p.x * 91.7); }
      float vn(vec2 p) {
        vec2 i = floor(p), f = fract(p); f = f * f * (3.0 - 2.0 * f);
        return mix(mix(h21(i), h21(i + vec2(1, 0)), f.x), mix(h21(i + vec2(0, 1)), h21(i + vec2(1, 1)), f.x), f.y);
      }
      void main() {
        vec3 V = normalize(vV), A = normalize(vAxis);
        float c = dot(A, V);
        float ndv = max(dot(normalize(vN), V), 1e-4);
        // 雙層輪廓：窄光束（uSpread < 0.65，如 Sharpy 剃刀光）收緊外暈並拉高白熱核心銳利度
        float razorK = 1.0 - smoothstep(0.36, 0.68, uSpread);
        // 外暈往邊緣緩緩化開、核心收細：三四束交錯時疊起來仍是空氣感的薄光，不會變成實心白棍
        float sheath = pow(ndv, mix(1.8, 2.15, razorK));
        float core = pow(ndv, mix(6.2, 8.0, razorK));
        float profile = sheath * mix(0.46, 0.28, razorK) + core * mix(0.94, 1.36, razorK);
        // 燈口出光熱點（throat）＋光束擴散衰減＋Beer-Lambert 霧氣消光＋柔切地板
        // 遠端變暗主要交給消光（跟實際公尺數有關），擴散項放輕，半空中的光柱才不會被扣兩次
        float throat = 1.1 + 1.25 * exp(-vT * 14.0);
        float fall = (1.0 - smoothstep(0.76, 1.0, vT)) * smoothstep(0.0, 0.014, vT) * throat * exp(-vTau) / (1.0 + vT * vT * 0.6);
        float ground = smoothstep(uFloorY - 0.15, uFloorY + 1.4, vW.y);
        // 薄霧高度：舞台到桁架一帶較濃，越往屋頂越淡
        float air = mix(1.06, 0.72, smoothstep(10.0, 42.0, vW.y - uFloorY));
        float a = vI * profile * fall * ground * air * hazePhase(c) * axialFade(c) * mix(0.45, 1.0, fogK(vD)) * smoothstep(0.4, 2.8, vD);
        if (a < 0.004) discard;
        if (uTier > 0.5) {
          float dir = vGobo.z < 0.0 ? -1.0 : 1.0;
          float bars = smoothstep(0.16, 0.82, 0.5 + 0.5 * cos(vAng * vGobo.x + vGobo.z + uSpin * dir));
          a *= mix(1.0, 0.22 + 1.12 * bars, uGobo * vGobo.y * smoothstep(0.03, 0.18, vT));
          // Claypaky Sharpy / MegaPointe 6-8 面旋轉稜鏡分光：高潮與獨奏時將單束光分裂成旋轉星芒多道細束
          if (uPrism > 0.01 && vGobo.y > 0.1) {
            float facets = vGobo.x < 4.5 ? 6.0 : 8.0;
            float pWave = 0.5 + 0.5 * cos(vAng * facets + vGobo.z * 1.3 + uSpin * 1.65 * dir + vT * 2.2);
            float pRay = pWave * pWave * pWave * pWave;
            a *= mix(1.0, 0.24 + 1.62 * pRay, uPrism * vGobo.y * smoothstep(0.05, 0.24, vT));
          }
        }
        if (uTier > 1.5) {
          // 雙層捲動煙霧波紋：讓空氣中的薄霧流動真實在光束裡浮現
          vec2 q1 = vec2(vW.x * 0.22 + vW.z * 0.14, vW.y * 0.2);
          float h1 = vn(q1 + vec2(uTime * 0.11, -uTime * 0.06));
          float h2 = vn(q1 * 2.25 + vec2(-uTime * 0.09, -uTime * 0.14) + h1 * 0.8);
          float haze = h1 * 0.58 + h2 * 0.42;
          a *= 0.58 + 0.92 * haze;
        }
        // HDR 模式下讓核心可突破 1.0 觸發 Bloom，同時維持外暈通透不糊白
        // 只有外暈的地方增益再低一點（很多束重疊的就是外暈），核心和燈口喉部維持原本的力道
        float hotK = clamp(core + exp(-vT * 14.0), 0.0, 1.0);
        float gain = mix(min(a * mix(0.84, 1.0, hotK), 0.66), min(a * mix(0.5, 0.66, hotK), 1.46), uHdr);
        vec3 col = beamColor(vCol, pow(ndv, 1.35), uHdr);
        gl_FragColor = vec4(col * gain, gain);
        #include <colorspace_fragment>
      }`
  });
  const beamMesh = new InstancedMesh(unitCyl, beamMat, Math.max(1, N));
  beamMesh.count = N;
  beamMesh.frustumCulled = false;
  beamMesh.raycast = noRay;
  if (N > 0) parent.add(beamMesh);

  // ── 2. 實體搖頭燈具外殼（低面數霧黑燈頭，跟隨每支光束即時轉向）──
  const headGeo = new CylinderGeometry(0.18, 0.24, 0.52, 8);
  headGeo.translate(0, 0.24, 0);                                      // 鏡頭朝 -Y，與光束方向對齊
  const headMat = new MeshStandardMaterial({ color: "#151923", metalness: 0.78, roughness: 0.32 });
  const headMesh = new InstancedMesh(headGeo, headMat, Math.max(1, NL));
  headMesh.count = NL;
  headMesh.frustumCulled = false;
  headMesh.raycast = noRay;
  if (NL > 0) parent.add(headMesh);

  // ── 3. 燈口定向星芒眩光（HDR 炙白核心＋六角星芒＋變形橫向光絲）──
  const lensGeo = new PlaneGeometry(1, 1);
  const lensColArr = new Float32Array(Math.max(1, NL) * 3), lensDirArr = new Float32Array(Math.max(1, NL) * 4);
  const aLensCol = new InstancedBufferAttribute(lensColArr, 3), aLensDir = new InstancedBufferAttribute(lensDirArr, 4);
  lensGeo.setAttribute("aCol", aLensCol);
  lensGeo.setAttribute("aDir", aLensDir);
  const lensMat = new ShaderMaterial({
    uniforms: { ...U, ...B }, ...HDR_ADD,
    vertexShader: /* glsl */`
      attribute vec3 aCol; attribute vec4 aDir;
      varying vec2 vP; varying vec3 vCol; varying float vI; varying float vFlare; varying float vD;
      void main() {
        float I = min(1.6, aDir.w);
        if (I < 0.01) { gl_Position = vec4(2.0, 2.0, 2.0, 1.0); return; }
        vec4 c = modelMatrix * instanceMatrix * vec4(0.0, 0.0, 0.0, 1.0);
        float size = length(instanceMatrix[0].xyz);
        float align = max(0.0, dot(normalize(aDir.xyz + vec3(0.0, -1e-5, 0.0)), normalize(cameraPosition - c.xyz)));
        float a2 = align * align, a4 = a2 * a2;
        vFlare = a4 * a4 * I;
        vI = I * (0.38 + 0.62 * align);
        float grow = 1.0 + 5.2 * vFlare;
        vP = position.xy * 2.0 * grow;
        vCol = aCol;
        vec4 mv = viewMatrix * c;
        vD = -mv.z;
        mv.xyz += normalize(-mv.xyz) * 0.35;
        mv.xy += position.xy * size * grow;
        gl_Position = projectionMatrix * mv;
      }`,
    fragmentShader: /* glsl */`
      varying vec2 vP; varying vec3 vCol; varying float vI; varying float vFlare; varying float vD;
      uniform float uTier, uHdr;
      ${FOG}
      void main() {
        float r = length(vP), core = 1.0 - smoothstep(0.24, 0.4, r), halo = exp(-r * r * 5.2);
        float edge = 1.0 - smoothstep(0.72, 1.0, r / (1.0 + 5.2 * vFlare));
        float a = (core * 1.15 + halo * 0.55) * vI + exp(-r * 1.35) * vFlare * 0.95;
        if (uTier > 0.5 && vFlare > 0.01) {
          float ang = atan(vP.y, vP.x + 1e-6);
          float ray = pow(max(abs(cos(ang * 3.0)), 1e-4), 44.0) * exp(-r * 0.95);
          float streak = exp(-abs(vP.y) * 8.5) * exp(-abs(vP.x) * 0.62);
          a += (ray * 0.72 + streak * 0.75) * vFlare;
        }
        a *= edge * mix(0.55, 1.0, fogK(vD));
        float gain = mix(min(1.0, a), min(3.4, a * 1.65), uHdr);
        vec3 col = mix(vCol * 1.25, vec3(1.15), clamp(core * 0.68 + vFlare * exp(-r * 1.9), 0.0, 0.94));
        gl_FragColor = vec4(col * gain, min(1.0, gain));
        #include <colorspace_fragment>
      }`
  });
  const lensMesh = new InstancedMesh(lensGeo, lensMat, Math.max(1, NL));
  lensMesh.count = NL;
  lensMesh.renderOrder = 3;
  lensMesh.frustumCulled = false;
  lensMesh.raycast = noRay;
  if (NL > 0) parent.add(lensMesh);

  // ── 4. 3D 投影光斑（舞台面、平台、地板＋室內場館／巨蛋屋頂鋼構！）──
  const poolGeo = new PlaneGeometry(2, 2);
  const poolColArr = new Float32Array(POOL_MAX * 4), poolGoboArr = new Float32Array(POOL_MAX * 3);
  const aPoolCol = new InstancedBufferAttribute(poolColArr, 4), aPoolGobo = new InstancedBufferAttribute(poolGoboArr, 3);
  poolGeo.setAttribute("aCol", aPoolCol);
  poolGeo.setAttribute("aGobo", aPoolGobo);
  const poolMat = new ShaderMaterial({
    uniforms: { ...U, ...B }, ...HDR_ADD, side: DoubleSide, polygonOffset: true, polygonOffsetFactor: -2, polygonOffsetUnits: -2,
    vertexShader: /* glsl */`
      attribute vec4 aCol; attribute vec3 aGobo;
      varying vec2 vP; varying vec4 vCol; varying vec3 vGobo; varying float vD;
      void main() {
        vP = uv * 2.0 - 1.0; vCol = aCol; vGobo = aGobo;
        vec4 mv = modelViewMatrix * instanceMatrix * vec4(position, 1.0);
        vD = -mv.z;
        gl_Position = projectionMatrix * mv;
      }`,
    fragmentShader: /* glsl */`
      varying vec2 vP; varying vec4 vCol; varying vec3 vGobo; varying float vD;
      uniform float uTier, uGobo, uSpin, uPrism, uHdr;
      ${FOG}
      ${BEAM_GLSL}
      void main() {
        float r = length(vP);
        if (r > 1.0) discard;
        float body = 1.0 - smoothstep(0.45, 1.0, r), core = exp(-r * r * 3.8);
        float a = vCol.a * (body * 0.72 + core * 0.65);
        if (uTier > 1.5) {
          float dir = vGobo.z < 0.0 ? -1.0 : 1.0;
          float ang = atan(vP.y, vP.x + 1e-6);
          float bars = smoothstep(0.16, 0.82, 0.5 + 0.5 * cos(ang * vGobo.x + vGobo.z + uSpin * dir));
          a *= mix(1.0, 0.22 + 1.12 * bars, uGobo * vGobo.y * smoothstep(0.06, 0.32, r));
          if (uPrism > 0.01 && vGobo.y > 0.1) {
            float facets = vGobo.x < 4.5 ? 6.0 : 8.0;
            float pw = 0.5 + 0.5 * cos(ang * facets + vGobo.z * 1.3 + uSpin * 1.65 * dir);
            a *= mix(1.0, 0.28 + 1.55 * pw * pw * pw * pw, uPrism * vGobo.y * smoothstep(0.12, 0.42, r));
          }
        }
        a *= mix(0.45, 1.0, fogK(vD));
        float gain = mix(min(0.85, a), min(1.8, a * 1.15), uHdr);
        vec3 col = beamColor(vCol.rgb, core, uHdr);
        gl_FragColor = vec4(col * gain, min(1.0, gain));
        #include <colorspace_fragment>
      }`
  });
  const poolMesh = new InstancedMesh(poolGeo, poolMat, POOL_MAX);
  poolMesh.count = 0;
  poolMesh.visible = false;
  poolMesh.frustumCulled = false;
  poolMesh.raycast = noRay;
  parent.add(poolMesh);

  const tmpPos = new Vector3(), tmpScale = new Vector3(), tmpMat = new Matrix4(), q = new Quaternion();
  const ID_Q = new Quaternion(), ONE = new Vector3(1, 1, 1), DOWN = new Vector3(0, -1, 0);
  const want = new Vector3(), target = new Vector3(), major = new Vector3(), minor = new Vector3(), UPV = new Vector3(0, 1, 0);

  function placeLenses() {
    const k = Math.sqrt(scale);
    lensIndices.forEach((bi, li) => {
      const b = beams[bi], sz = LENS_SIZE[b.userData.kind] * k;
      tmpPos.copy(b.position);
      if (b.userData.kind === "truss" || b.userData.kind === "pod") tmpPos.y -= 0.26;
      lensMesh.setMatrixAt(li, tmpMat.compose(tmpPos, ID_Q, tmpScale.set(sz, sz, sz)));
    });
    lensMesh.instanceMatrix.needsUpdate = true;
  }

  // ── 顏色：保留高飽和電光色（主色＋高反差副色或純白），並支援單曲時間碼指定舞台主／副色 ──
  let baseMain = new Color("#02b4f5"), baseSecond = new Color("#ff2e7e");
  let main = baseMain.clone(), second = baseSecond.clone(), accent = WHITE.clone();
  let painted = "", colorsDirty = true, overrideKey = "";
  const hsl = {};
  function tuneStageCol(v) {
    const c = new Color(v);
    c.getHSL(hsl);
    return hsl.s > .3 && hsl.l < .93 ? c.setHSL(hsl.h, Math.min(1, hsl.s * 1.25), clamp(hsl.l, .42, .54)) : c;
  }
  function setColors(list) {
    const cols = (list && list.length ? list : ["#02b4f5"]).map(tuneStageCol);
    const vivid = c => c.getHSL(hsl).s > 0.3 && hsl.l > 0.12 && hsl.l < 0.93;
    baseMain = cols.find(vivid) || cols[0];
    const alt = cols.find(c => vivid(c) && Math.abs(c.r - baseMain.r) + Math.abs(c.g - baseMain.g) + Math.abs(c.b - baseMain.b) > 0.24);
    if (alt) {
      baseSecond = alt;
    } else {
      // 單色手燈的歌：自動配一組高級冷暖／鄰近高彩對比色（如深藍配冰青或紫紅點綴）讓 dual / splitLR 依然立體
      baseMain.getHSL(hsl);
      baseSecond = new Color().setHSL((hsl.h + 0.09) % 1, 0.95, 0.56);
    }
    if (!overrideKey) {
      main.copy(baseMain);
      second.copy(baseSecond);
      accent.copy(WHITE);
      colorsDirty = true;
    }
  }
  function setOverrideColors(c1, c2) {
    const key = c1 ? `${c1}|${c2 || ""}` : "";
    if (key === overrideKey) return;
    overrideKey = key;
    if (c1) {
      main.copy(tuneStageCol(c1));
      second.copy(c2 ? tuneStageCol(c2) : WHITE);
      accent.copy(c2 ? new Color(c2) : WHITE);
    } else {
      main.copy(baseMain);
      second.copy(baseSecond);
      accent.copy(WHITE);
    }
    colorsDirty = true;
  }
  function paint(mode) {
    if (!colorsDirty && mode === painted) return;
    painted = mode; colorsDirty = false;
    for (let k = 0; k < N; k++) {
      const { kind, i, x, lensIdx } = beams[k].userData;
      let c = main;
      if (kind === "follow") c = WARM;
      else if (kind === "back") c = i % 2 && mode !== "primary" ? accent : main;
      else if (mode === "whiteAccent") c = kind === "mh" || (kind === "pod" && i % 2 === 1) || (kind === "truss" && i % 4 === 1) ? accent : main;
      else if (mode === "splitLR") c = x < 0 ? main : second;
      else if (mode === "dual") c = kind === "mh" || kind === "boom" || kind === "pod" ? second : main;
      colArr.set([c.r, c.g, c.b], k * 3);
      if (lensIdx >= 0) lensColArr.set([c.r, c.g, c.b], lensIdx * 3);
    }
    aBeamCol.needsUpdate = aLensCol.needsUpdate = true;
  }

  // ── 陣型編舞：7 組燈群各有建築感站位與動態 ──
  function aim(out, b, preset, w, s, apex) {
    const { kind, i, x, side, ph } = b.userData, swing = reduce ? 0 : Math.sin(s.swing * Math.PI * .5 + ph) * .045;
    if (kind === "truss" || kind === "pod") {
      const isPod = kind === "pod";
      let yaw = 0, pitch = isPod ? .28 : .16;
      if (preset === "apex") {
        // 前橋頂燈收束在舞台正前方觀眾席上空，不往回照進主螢幕
        out.set(-x * 0.35, -0.78, 0.52).normalize();
        return;
      }
      if (preset === "curtain" || preset === "standby") { yaw = isPod ? x * .12 : 0; pitch = isPod ? .24 : .16; }
      else if (preset === "razor") { yaw = side * (i % 3 === 0 ? .76 : .34); pitch = isPod ? .42 : (i % 2 ? .52 : .24); }
      else if (preset === "lattice") { yaw = side * (isPod ? 1.08 : 1.26) + x * .12; pitch = (isPod ? .62 : .56) + .08 * Math.sin(w * 1.1 + ph); }
      else if (preset === "xcross") { yaw = side * (isPod ? .92 : 1.18); pitch = isPod ? .56 : .52; }
      else if (preset === "chase") { yaw = side * .55; pitch = i % 2 ? .66 : .24; }
      else if (preset === "fanout") { yaw = x * (isPod ? 1.05 : .88); pitch = (isPod ? .88 : .8) + .12 * Math.sin(w * 1.3 + ph); }
      else if (preset === "wave") { yaw = .4 * Math.sin(w * .85 + x * 2.2); pitch = .56 + .38 * Math.sin(w + x * 2.4 + (isPod ? 1.2 : 0)); }
      else { yaw = .85 * Math.sin(w * 1.9 + ph); pitch = .58 + .42 * Math.sin(w * 1.15 + ph * .85); }
      yaw += swing;
      out.set(Math.sin(yaw) * Math.sin(pitch), -Math.cos(pitch), Math.cos(yaw) * Math.sin(pitch));
      return;
    }
    if (kind === "boom") {
      const row = Math.floor(i / 2);
      let up = .04 - row * .1, front = .12;
      if (preset === "razor") { up = row % 2 ? .14 : -.18; front = .28; }
      else if (preset === "lattice") { up = -.22 + row * .18; front = .68 + .22 * Math.sin(w * 1.15 + row); }
      else if (preset === "xcross") up = row % 2 ? .32 : -.18;
      else if (preset === "chase") up = -.22 + row * .24;
      else if (preset === "fanout") { up = .18 + row * .11; front = .95; }
      else if (preset === "wave") up = .16 * Math.sin(w + row * 1.1);
      else if (preset === "apex") { out.subVectors(apex, b.position).normalize(); return; }
      else if (preset === "ballyhoo") { up = .32 * Math.sin(w * 1.7 + ph); front = .38 + .42 * Math.sin(w * 1.2 + row); }
      out.set(-side, up + swing, front).normalize();
      return;
    }
    const back = kind === "back", upCurtain = kind === "up";
    // 舞台前緣與前方的燈群一律帶「往觀眾席前傾（+z）」基礎傾角，讓光束在舞台正前方展開而不覆蓋 YouTube 主螢幕
    let fan = 0, lean = back ? .48 : upCurtain ? .28 : .26;
    if (preset === "apex") {
      // 聚光收束改對準「舞台正前方上空」而非往後穿過主螢幕
      const frontApex = target.set(apex.x, apex.y + (kind === "mh" ? 9 : 6), Math.max(apex.z + 8, b.position.z + 4));
      out.subVectors(frontApex, b.position).normalize();
      return;
    }
    if (preset === "curtain" || preset === "standby") fan = back ? x * .22 : upCurtain ? x * .08 : x * .12;
    else if (preset === "razor") { fan = (i % 3 === 0 ? 0.0 : side * (back ? .34 : .46)) + x * .08; lean += (i % 2 ? .14 : .05); }
    else if (preset === "lattice") { fan = side * (back ? .52 : .66) + x * .14; lean += .18 + .08 * Math.sin(w * 1.2 + ph); }
    else if (preset === "xcross") { fan = side * (back ? .38 : .54); lean += .1; }
    else if (preset === "chase") { fan = side * (back ? .22 : .34) + x * .14; lean += .14; }
    else if (preset === "fanout") { fan = x * (back ? .68 : .86); lean += (back ? .24 : .44) + .08 * Math.sin(w * 1.3 + ph); }
    else if (preset === "wave") { fan = .3 * Math.sin(w + x * 2.8); lean += .16 + .16 * Math.sin(w * .75 + x); }
    else { fan = side * (.24 + .46 * (.5 + .5 * Math.sin(w * 1.65 + Math.floor(i / 2) * .7))) + x * .2; lean += .28 + .32 * Math.sin(w * 1.15 + ph); }
    fan += swing;
    out.set(Math.sin(fan), Math.cos(fan) * Math.cos(lean), Math.sin(lean)).normalize();
  }

  let hitY = 0;
  function landing(p, d, floorY, decks) {
    for (const k of decks) {
      const l = (p.y - k.y) / -d.y, x = p.x + d.x * l, z = p.z + d.z * l;
      if (l > 0 && x > k.x0 && x < k.x1 && z > k.z0 && z < k.z1) { hitY = k.y; return l; }
    }
    hitY = floorY;
    return (p.y - floorY) / -d.y;
  }

  function addPool(pools, x, y, z, d, r, colIdx, alpha, goboIdx, flipNormal = false) {
    const long = Math.min(4.2, 1 / Math.max(.24, Math.abs(d.y)));
    major.set(d.x, 0, d.z);
    if (major.lengthSq() < 1e-4) major.set(1, 0, 0);
    major.normalize();
    minor.crossVectors(UPV, major);
    tmpMat.makeBasis(major.multiplyScalar(r * long), minor.multiplyScalar(r), UPV);
    tmpMat.setPosition(x, y + (flipNormal ? -0.18 - pools * 0.002 : 0.035 + pools * 0.0012), z);
    poolMesh.setMatrixAt(pools, tmpMat);
    poolColArr.set([colArr[colIdx], colArr[colIdx + 1], colArr[colIdx + 2], alpha], pools * 4);
    poolGoboArr.set([goboArr[goboIdx], goboArr[goboIdx + 1], goboArr[goboIdx + 2]], pools * 3);
  }

  // roofY：室內場館屋頂高度函式 (x, z) => y；露天場館傳 null
  function update(s, { light, dt = .016, floorY = 0, decks = [], apex, follow, roofY = null, roofBounds = null }) {
    B.uSpread.value = light.beamSpread; B.uGobo.value = light.goboDepth; B.uSpin.value = light.spinPhase; B.uPrism.value = light.prism || 0; B.uFloorY.value = floorY;
    setOverrideColors(light.c1 || null, light.c2 || null);
    paint(light.colorMode);
    const snap = light.preset === "ballyhoo" || light.preset === "razor" || light.preset === "lattice";
    const slew = reduce ? 1 : 1 - Math.exp(-dt / (snap ? .10 : .26));
    const hit = s.hit || 0, beat = Math.floor(s.swing * (light.preset === "ballyhoo" ? 2 : 1));
    const phaser = light.phaser || 0, phSpd = light.preset === "ballyhoo" ? 0.85 : 0.5;
    const phWidth = light.sparse > 0 ? 0.3 : 0.44;
    const floorCap = tier >= 2 ? 18 : tier >= 1 ? 8 : 0;
    const roofCap = roofY && tier >= 1 ? (tier >= 2 ? 14 : 6) : 0;
    let pools = 0, floorPools = 0, roofPools = 0;

    for (let k = 0; k < N; k++) {
      const b = beams[k], { kind, i, x, lensIdx } = b.userData, base = LEN[kind] * scale;
      const grpLvl = light[kind] != null ? light[kind] : light.truss;
      let len = base, I = grpLvl * (kind === "follow" || kind === "back" ? .88 + hit * .18 : .78 + hit * .55);
      if (light.sparse > 0 && (kind === "mh" || kind === "up" || kind === "truss" || kind === "pod")) {
        // K-Arena 實演留白點射＋grandMA3 對稱 Wings=2 頓點波浪：主歌只讓少數幾支剃刀光束輪流刺出
        const slot = ((beat >> 1) + i) % 3;
        const distX = Math.abs(x);
        const ph = (((s.swing * phSpd - distX * 1.1) % 1) + 1) % 1;
        const stab = ph < phWidth ? Math.sin((ph / phWidth) * Math.PI) : 0;
        const gate = slot === 0 ? (1.15 + 0.35 * stab * phaser) : (1.0 - light.sparse * (0.94 - 0.38 * stab * phaser));
        I *= gate;
      } else if (phaser > 0.05 && (kind === "mh" || kind === "up" || kind === "truss" || kind === "pod" || kind === "boom")) {
        // grandMA3 Wings=2 對稱中心外擴 Phaser 波浪（Width 短促頓點）
        const distX = Math.abs(x);
        const ph = (((s.swing * phSpd - distX * 1.15) % 1) + 1) % 1;
        const wave = ph < phWidth ? Math.sin((ph / phWidth) * Math.PI) : 0;
        let modK = (1.0 - phaser * 0.56) + phaser * 0.96 * wave;
        if (light.chase) {
          const mine = ((beat + (kind === "boom" ? i >> 1 : i)) & 1) === 0;
          modK *= light.preset === "chase" ? (mine ? 1.2 : 0.14) : (mine ? 1.1 : 0.62);
        }
        I *= modK;
      } else if (light.chase && (kind === "mh" || kind === "up" || kind === "truss" || kind === "pod" || kind === "boom")) {
        const mine = ((beat + (kind === "boom" ? i >> 1 : i)) & 1) === 0;
        I *= light.preset === "chase" ? (mine ? 1.25 : .08) : (mine ? 1.12 : .52);
      }
      if (kind === "follow") {
        follow(b, s, target);
        b.dir.subVectors(target, b.position);
        len = b.dir.length() * 1.12; b.dir.normalize();
      } else {
        aim(want, b, light.preset, light.sweep, s, apex);
        b.dir.lerp(want, slew);
        if (b.dir.lengthSq() < 1e-6) b.dir.copy(want);
        b.dir.normalize();
      }
      const d = b.dir;
      if (d.y < -.08 && I > .004) {
        const l = landing(b.position, d, floorY, decks);
        if (kind !== "follow") len = Math.min(base * 1.55, l * 1.24);
        if (floorPools < floorCap && pools < POOL_MAX && l < base * 1.55 && !(b.userData.n > floorCap && i % 2)) {
          const r = RADIUS[kind][0] + (RADIUS[kind][1] * scale * light.beamSpread - RADIUS[kind][0]) * l / base;
          const alpha = I * STRENGTH[kind] * 1.35 * (.38 + .62 * -d.y) / (.55 + .38 * r / 2);
          addPool(pools, b.position.x + d.x * l, hitY, b.position.z + d.z * l, d, r, k * 3, alpha, k * 3, false);
          pools++; floorPools++;
        }
      } else if (roofY && d.y > .18 && I > .08 && (kind === "mh" || kind === "up" || kind === "back")) {
        // 室內場館／巨蛋天頂投影光斑：兩步牛頓迭代求光束與曲面屋頂的交點，讓屋頂鋼構亮起移動光點！
        let ry = roofY(b.position.x, b.position.z);
        let l = (ry - b.position.y) / d.y;
        if (l > 4 && l < base * 2.4) {
          let hx = b.position.x + d.x * l, hz = b.position.z + d.z * l;
          ry = roofY(hx, hz);
          l = (ry - b.position.y) / d.y;
          hx = b.position.x + d.x * l; hz = b.position.z + d.z * l;
          const inBounds = !roofBounds || (roofBounds.r
            ? Math.hypot(hx - (roofBounds.cx || 0), hz - (roofBounds.cz || 0)) < roofBounds.r
            : (Math.abs(hx) < roofBounds.x && Math.abs(hz) < roofBounds.z));
          if (inBounds && l > 4 && l < base * 2.4) {
            len = Math.min(len, l * 1.06);
            if (roofPools < roofCap && pools < POOL_MAX && (i % 2 === 0 || tier >= 2)) {
              const r = Math.min(6.5 * scale, Math.max(1.2, (RADIUS[kind][0] + (RADIUS[kind][1] * scale * light.beamSpread - RADIUS[kind][0]) * l / base) * 1.35));
              const alpha = I * STRENGTH[kind] * 0.68 * (.3 + .7 * d.y) * Math.max(0.2, 1.0 - l / (base * 2.6));
              addPool(pools, hx, ry, hz, d, r, k * 3, alpha, k * 3, true);
              pools++; roofPools++;
            }
          }
        }
      }
      q.setFromUnitVectors(DOWN, d);
      beamMesh.setMatrixAt(k, tmpMat.compose(b.position, q, ONE));
      dynArr[k * 2] = len; dynArr[k * 2 + 1] = I;
      if (lensIdx >= 0) {
        lensDirArr.set([d.x, d.y, d.z, I], lensIdx * 4);
        headMesh.setMatrixAt(lensIdx, tmpMat.compose(b.position, q, ONE));
      }
    }
    beamMesh.instanceMatrix.needsUpdate = aBeamDyn.needsUpdate = aLensDir.needsUpdate = true;
    if (NL > 0) headMesh.instanceMatrix.needsUpdate = true;
    poolMesh.count = pools;
    poolMesh.visible = pools > 0;
    if (pools) poolMesh.instanceMatrix.needsUpdate = aPoolCol.needsUpdate = aPoolGobo.needsUpdate = true;
  }

  function setTier(t) { tier = clamp(t, 0, 2); B.uTier.value = tier; if (!tier) poolMesh.visible = false; }
  return { beams, beamMesh, headMesh, lensMesh, poolMesh, placeLenses, setColors, setTier, update, state: () => ({ beams: N, pools: poolMesh.visible ? poolMesh.count : 0, tier }) };
}
