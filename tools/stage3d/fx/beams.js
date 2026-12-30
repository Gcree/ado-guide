// 燈光束：體積光錐＋燈口眩光＋打在舞台、地板上的光斑，各合為 1 個 InstancedMesh（共 3 個 draw call），不需要後製
// 六種燈：truss 燈架往下打；mh 平台搖頭燈往上打；up 舞台前緣往上打的射燈；back 籠子後面的背光（勾 Ado 的剪影）；
//         boom 舞台兩翼的側燈塔，橫切舞台；follow 場館兩側高處打向舞台樂手的追蹤燈
// 每組開多亮、排成什麼陣型由燈光師決定（shared/lighting.js），這裡只負責照陣型轉燈頭和畫出來
// 位置由呼叫的人擺在回傳的 beams[k].position（每支的 userData 有 kind、i、n、side）
import {
  InstancedMesh, InstancedBufferAttribute, PlaneGeometry, CylinderGeometry,
  ShaderMaterial, FrontSide, DoubleSide, Color, Vector3, Quaternion, Matrix4
} from "three";
import { FOG, GLOW, BEAM_GLSL } from "./common.js";

const KINDS = ["truss", "mh", "up", "back", "boom", "follow"];
const LEN = { truss: 24, mh: 30, up: 22, back: 26, boom: 24, follow: 40 };
const STRENGTH = { truss: .72, mh: 1.05, up: .8, back: .95, boom: .66, follow: .4 };
const RADIUS = { truss: [.1, 2.2], mh: [.04, .55], up: [.05, .9], back: [.04, .42], boom: [.06, .9], follow: [.12, 1.3] };
const LENS_SIZE = { truss: .55, mh: .6, up: .4, back: .5, boom: .55 };
// 光束裡的條紋（gobo）：[圈數, 深度倍率]；背光、追蹤燈是乾淨的光柱
const GOBO = { truss: [5, 1], mh: [3, .8], up: [4, .7], back: [3, .25], boom: [4, .8], follow: [3, 0] };
const POOL_MAX = 16;
const WARM = new Color("#fff3df"), WHITE = new Color("#eef2ff");
const noRay = () => {};
const clamp = (v, a, b) => Math.min(b, Math.max(a, v));

// counts：{ truss, mh, up, back, boom, follow }；scale 讓光束整體變長；tier 效能階級 0–2
export function createBeams(parent, U, counts, { scale = 1, tier = 2, reduce = false } = {}) {
  const beams = [], lensIndices = [];
  for (const kind of KINDS) {
    const n = counts[kind] || 0;
    for (let i = 0; i < n; i++) {
      const idx = beams.length, lensIdx = kind !== "follow" ? lensIndices.length : -1;
      if (lensIdx >= 0) lensIndices.push(idx);
      beams.push({
        position: new Vector3(), dir: new Vector3(0, kind === "truss" ? -1 : 1, 0),
        userData: { kind, i, n, x: n > 1 ? (i / (n - 1)) * 2 - 1 : 0, side: i % 2 ? 1 : -1, ph: i * 1.7, col: i % 3, idx, lensIdx }
      });
    }
  }
  const N = beams.length, NL = lensIndices.length;
  // uTier：2 條紋＋飄霧、1 只有條紋、0 都沒有；uSpread 光束粗細；uGobo 條紋深度；uSpin 條紋轉到哪
  const B = { uTier: { value: tier }, uSpread: { value: 1 }, uGobo: { value: 0 }, uSpin: { value: 0 }, uFloorY: { value: 0 } };

  // ── 1. 光束：單位圓柱在頂點著色器依每支的 (r0, r1, 標準長度, 強度) 塑形；半徑照走了多遠張開（同一支燈打近打遠角度一樣）──
  const unitCyl = new CylinderGeometry(1, 1, 1, 28, 1, true);
  unitCyl.translate(0, -0.5, 0);
  const geomArr = new Float32Array(N * 4), colArr = new Float32Array(N * 3), dynArr = new Float32Array(N * 2), goboArr = new Float32Array(N * 3);
  beams.forEach(({ userData: { kind, ph, side } }, k) => {
    geomArr.set([RADIUS[kind][0], RADIUS[kind][1] * scale, LEN[kind] * scale, STRENGTH[kind]], k * 4);
    goboArr.set([GOBO[kind][0], GOBO[kind][1], ph * side], k * 3);        // z：起始角度，正負決定往哪邊轉
    dynArr[k * 2] = LEN[kind] * scale;
  });
  const aBeamCol = new InstancedBufferAttribute(colArr, 3), aBeamDyn = new InstancedBufferAttribute(dynArr, 2);
  unitCyl.setAttribute("aGeom", new InstancedBufferAttribute(geomArr, 4));
  unitCyl.setAttribute("aGobo", new InstancedBufferAttribute(goboArr, 3));
  unitCyl.setAttribute("aCol", aBeamCol);
  unitCyl.setAttribute("aDyn", aBeamDyn);
  const beamMat = new ShaderMaterial({
    uniforms: { ...U, ...B }, ...GLOW, side: FrontSide,
    vertexShader: /* glsl */`
      attribute vec4 aGeom; attribute vec3 aCol; attribute vec2 aDyn; attribute vec3 aGobo;
      uniform float uSpread;
      varying float vT; varying vec3 vN; varying vec3 vV; varying float vD; varying vec3 vAxis;
      varying vec3 vCol; varying float vI; varying float vAng; varying vec3 vW; varying vec3 vGobo;
      void main() {
        // 沒亮的燈整支不畫（收成畫面外的一個點，不佔填充率）
        if (aDyn.y * aGeom.w < 0.004) { gl_Position = vec4(2.0, 2.0, 2.0, 1.0); return; }
        float t = -position.y, len = aDyn.x;
        float slope = (aGeom.y * uSpread - aGeom.x) / aGeom.z;
        float r = aGeom.x + slope * t * len;
        vec4 w = modelMatrix * instanceMatrix * vec4(position.x * r, position.y * len, position.z * r, 1.0);
        vec4 mv = viewMatrix * w;
        mat3 nm = mat3(viewMatrix) * mat3(modelMatrix) * mat3(instanceMatrix);
        vT = t;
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
      varying vec3 vCol; varying float vI; varying float vAng; varying vec3 vW; varying vec3 vGobo;
      uniform float uTime, uTier, uGobo, uSpin, uFloorY;
      ${FOG}
      ${BEAM_GLSL}
      float h21(vec2 p) { p = fract(p * vec2(0.1031, 0.1137)); p += dot(p, p.yx + 33.33); return fract((p.x + p.y) * p.x * 91.7); }
      float vn(vec2 p) {
        vec2 i = floor(p), f = fract(p); f = f * f * (3.0 - 2.0 * f);
        return mix(mix(h21(i), h21(i + vec2(1, 0)), f.x), mix(h21(i + vec2(0, 1)), h21(i + vec2(1, 1)), f.x), f.y);
      }
      void main() {
        vec3 V = normalize(vV), A = normalize(vAxis);
        float c = dot(A, V), face = pow(max(dot(normalize(vN), V), 0.0), 1.8);
        // 幾何擴散衰減、燈口和尾端淡出、碰到地板前柔和收掉、鏡頭貼近光束時淡掉（免得走進光束裡突然消失）
        float fall = (1.0 - smoothstep(0.78, 1.0, vT)) * smoothstep(0.0, 0.02, vT) / (1.0 + vT * vT * 2.6);
        float ground = smoothstep(uFloorY - 0.15, uFloorY + 1.6, vW.y);
        float a = vI * face * fall * ground * hazePhase(c) * axialFade(c) * mix(0.45, 1.0, fogK(vD)) * smoothstep(0.4, 3.0, vD);
        if (a < 0.004) discard;                                         // 看不出來的地方不用算條紋和霧
        if (uTier > 0.5) {
          float dir = vGobo.z < 0.0 ? -1.0 : 1.0;
          float bars = smoothstep(0.18, 0.8, 0.5 + 0.5 * cos(vAng * vGobo.x + vGobo.z + uSpin * dir));
          a *= mix(1.0, 0.25 + 1.05 * bars, uGobo * vGobo.y * smoothstep(0.03, 0.2, vT));
        }
        if (uTier > 1.5) {
          vec2 q = vec2(vW.x + vW.z * 0.6, vW.y);
          float haze = vn(q * 0.24 + vec2(uTime * 0.12, -uTime * 0.05));
          haze = haze * 0.68 + (0.5 + 0.5 * sin(q.x * 0.9 + haze * 5.0 - uTime * 0.35) * sin(q.y * 0.7 - uTime * 0.22)) * 0.32;
          a *= 0.62 + 0.76 * haze;
        }
        a = min(a, 0.9);
        gl_FragColor = vec4(beamColor(vCol, face), 1.0);
        #include <colorspace_fragment>
        gl_FragColor = vec4(gl_FragColor.rgb * a, a);
      }`
  });
  const beamMesh = new InstancedMesh(unitCyl, beamMat, Math.max(1, N));
  beamMesh.count = N;
  beamMesh.frustumCulled = false;
  beamMesh.raycast = noRay;
  if (N > 0) parent.add(beamMesh);

  // ── 2. 燈口：永遠面向鏡頭；光束掃過你的眼睛時爆出六角星芒和水平光條（追蹤燈太遠不畫）──
  const lensGeo = new PlaneGeometry(1, 1);
  const lensColArr = new Float32Array(Math.max(1, NL) * 3), lensDirArr = new Float32Array(Math.max(1, NL) * 4);
  const aLensCol = new InstancedBufferAttribute(lensColArr, 3), aLensDir = new InstancedBufferAttribute(lensDirArr, 4);
  lensGeo.setAttribute("aCol", aLensCol);
  lensGeo.setAttribute("aDir", aLensDir);                              // (光束方向, 亮度)
  const lensMat = new ShaderMaterial({
    uniforms: { ...U, ...B }, ...GLOW,
    vertexShader: /* glsl */`
      attribute vec3 aCol; attribute vec4 aDir;
      varying vec2 vP; varying vec3 vCol; varying float vI; varying float vFlare; varying float vD;
      void main() {
        vec4 c = modelMatrix * instanceMatrix * vec4(0.0, 0.0, 0.0, 1.0);
        float size = length(instanceMatrix[0].xyz);
        float align = max(0.0, dot(normalize(aDir.xyz), normalize(cameraPosition - c.xyz)));
        float I = min(1.4, aDir.w);
        vFlare = pow(align, 10.0) * I;
        vI = I * (0.35 + 0.65 * align);
        if (I < 0.01) { gl_Position = vec4(2.0, 2.0, 2.0, 1.0); return; }
        float grow = 1.0 + 4.5 * vFlare;                                // 眩光時四邊形放大，裝得下星芒；燈口本身大小不變
        vP = position.xy * 2.0 * grow;
        vCol = aCol;
        vec4 mv = viewMatrix * c;
        vD = -mv.z;
        mv.xyz += normalize(-mv.xyz) * 0.35;                            // 往鏡頭拉一點，不會卡進燈架
        mv.xy += position.xy * size * grow;
        gl_Position = projectionMatrix * mv;
      }`,
    fragmentShader: /* glsl */`
      varying vec2 vP; varying vec3 vCol; varying float vI; varying float vFlare; varying float vD;
      uniform float uTier;
      ${FOG}
      void main() {
        float r = length(vP), core = 1.0 - smoothstep(0.28, 0.42, r), halo = exp(-r * r * 6.0);
        float edge = 1.0 - smoothstep(0.7, 1.0, r / (1.0 + 4.5 * vFlare));
        float a = (core * 0.8 + halo * 0.45) * vI + exp(-r * 1.5) * vFlare * 0.7;
        if (uTier > 0.5 && vFlare > 0.01) {
          float ray = pow(abs(cos(atan(vP.y, vP.x) * 3.0)), 48.0) * exp(-r * 1.1);
          float streak = exp(-abs(vP.y) * 9.0) * exp(-abs(vP.x) * 0.75);
          a += (ray * 0.55 + streak * 0.5) * vFlare;
        }
        a = min(1.0, a * edge) * mix(0.55, 1.0, fogK(vD));
        gl_FragColor = vec4(mix(vCol, vec3(1.0), clamp(core * 0.6 + vFlare * exp(-r * 2.2), 0.0, 0.92)), 1.0);
        #include <colorspace_fragment>
        gl_FragColor = vec4(gl_FragColor.rgb * a, a);
      }`
  });
  const lensMesh = new InstancedMesh(lensGeo, lensMat, Math.max(1, NL));
  lensMesh.count = NL;
  lensMesh.renderOrder = 3;
  lensMesh.frustumCulled = false;
  lensMesh.raycast = noRay;
  if (NL > 0) parent.add(lensMesh);

  // ── 3. 光斑：往下打的光束落在舞台面、平台、地板上的橢圓（照入射角拉長），條紋跟光束同一組 ──
  const poolGeo = new PlaneGeometry(2, 2);
  const poolColArr = new Float32Array(POOL_MAX * 4), poolGoboArr = new Float32Array(POOL_MAX * 3);
  const aPoolCol = new InstancedBufferAttribute(poolColArr, 4), aPoolGobo = new InstancedBufferAttribute(poolGoboArr, 3);
  poolGeo.setAttribute("aCol", aPoolCol);                               // (rgb, 亮度)
  poolGeo.setAttribute("aGobo", aPoolGobo);
  const poolMat = new ShaderMaterial({
    uniforms: { ...U, ...B }, ...GLOW, side: DoubleSide, polygonOffset: true, polygonOffsetFactor: -2, polygonOffsetUnits: -2,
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
      uniform float uTier, uGobo, uSpin;
      ${FOG}
      ${BEAM_GLSL}
      void main() {
        float r = length(vP);
        if (r > 1.0) discard;
        float body = 1.0 - smoothstep(0.5, 1.0, r), core = exp(-r * r * 4.0);
        float a = vCol.a * (body * 0.65 + core * 0.5);
        if (uTier > 1.5) {
          float dir = vGobo.z < 0.0 ? -1.0 : 1.0;
          float bars = smoothstep(0.18, 0.8, 0.5 + 0.5 * cos(atan(vP.y, vP.x) * vGobo.x + vGobo.z + uSpin * dir));
          a *= mix(1.0, 0.25 + 1.05 * bars, uGobo * vGobo.y * smoothstep(0.08, 0.35, r));
        }
        a = min(0.85, a) * mix(0.4, 1.0, fogK(vD));
        gl_FragColor = vec4(beamColor(vCol.rgb, core), 1.0);
        #include <colorspace_fragment>
        gl_FragColor = vec4(gl_FragColor.rgb * a, a);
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

  // 燈口貼在燈的位置；光束擺好位置後呼叫一次
  function placeLenses() {
    const k = Math.sqrt(scale);
    lensIndices.forEach((bi, li) => {
      const b = beams[bi], sz = LENS_SIZE[b.userData.kind] * k;
      tmpPos.copy(b.position);
      if (b.userData.kind === "truss") tmpPos.y -= 0.3;
      lensMesh.setMatrixAt(li, tmpMat.compose(tmpPos, ID_Q, tmpScale.set(sz, sz, sz)));
    });
    lensMesh.instanceMatrix.needsUpdate = true;
  }

  // ── 顏色：一段只用兩種。主色是手燈色的第一個有彩度的顏色；第二色是另一個手燈色，沒有就用白 ──
  let main = new Color("#02b4f5"), second = WHITE.clone(), painted = "", colorsDirty = true;
  const hsl = {};
  function setColors(list) {
    // 手燈色是給眼睛看的淺色，直接當光束會發灰：同一個色相壓濃一點，像 LED 燈具打出來的純色
    const cols = (list && list.length ? list : ["#02b4f5"]).map(v => {
      const c = new Color(v);
      c.getHSL(hsl);
      return hsl.s > .35 && hsl.l < .93 ? c.setHSL(hsl.h, Math.min(1, hsl.s * 1.2), Math.min(hsl.l, .5)) : c;
    });
    const vivid = c => c.getHSL(hsl).s > 0.35 && hsl.l > 0.12 && hsl.l < 0.93;
    main = cols.find(vivid) || cols[0];
    second = cols.find(c => vivid(c) && Math.abs(c.r - main.r) + Math.abs(c.g - main.g) + Math.abs(c.b - main.b) > 0.25) || WHITE.clone();
    colorsDirty = true;
  }
  function paint(mode) {
    if (!colorsDirty && mode === painted) return;
    painted = mode; colorsDirty = false;
    for (let k = 0; k < N; k++) {
      const { kind, i, x, lensIdx } = beams[k].userData;
      let c = main;
      if (kind === "follow") c = WARM;
      else if (kind === "back") c = i % 2 && mode !== "primary" ? WHITE : main;
      else if (mode === "whiteAccent") c = kind === "mh" || (kind === "truss" && i % 4 === 1) ? WHITE : main;
      else if (mode === "splitLR") c = x < 0 ? main : second;
      else if (mode === "dual") c = kind === "mh" || kind === "boom" ? second : main;
      colArr.set([c.r, c.g, c.b], k * 3);
      if (lensIdx >= 0) lensColArr.set([c.r, c.g, c.b], lensIdx * 3);
    }
    aBeamCol.needsUpdate = aLensCol.needsUpdate = true;
  }

  // ── 陣型：每支燈要朝哪裡，寫進 out。apex 是籠頂上方的匯聚點，w 是掃動的進度 ──
  function aim(out, b, preset, w, s, apex) {
    const { kind, i, x, side, ph } = b.userData, swing = reduce ? 0 : Math.sin(s.swing * Math.PI * .5 + ph) * .04;
    if (kind === "truss") {
      let yaw = 0, pitch = .14;                                         // pitch：離垂直往觀眾倒多少
      if (preset === "apex") { out.subVectors(apex, b.position).normalize(); return; }
      if (preset === "curtain" || preset === "standby") pitch = .16;
      else if (preset === "xcross") { yaw = side * 1.15; pitch = .5; }
      else if (preset === "chase") { yaw = side * .5; pitch = i % 2 ? .62 : .22; }
      else if (preset === "fanout") { yaw = x * .85; pitch = .78 + .1 * Math.sin(w * 1.3 + ph); }
      else if (preset === "wave") { yaw = .35 * Math.sin(w * .8 + x * 2); pitch = .52 + .36 * Math.sin(w + x * 2.4); }
      else { yaw = .75 * Math.sin(w * 1.9 + ph); pitch = .55 + .4 * Math.sin(w * 1.1 + ph * .8); }   // ballyhoo：8 字交錯掃
      yaw += swing;
      out.set(Math.sin(yaw) * Math.sin(pitch), -Math.cos(pitch), Math.cos(yaw) * Math.sin(pitch));
      return;
    }
    if (kind === "boom") {
      // 側燈塔：-side 是朝舞台另一邊；up 往上抬多少；front 往觀眾那邊轉多少
      const row = Math.floor(i / 2);
      let up = .02 - row * .1, front = .08;
      if (preset === "xcross") up = row % 2 ? .3 : -.18;
      else if (preset === "chase") up = -.2 + row * .22;
      else if (preset === "fanout") { up = .16 + row * .1; front = .95; }
      else if (preset === "wave") up = .12 * Math.sin(w + row);
      else if (preset === "apex") { out.subVectors(apex, b.position).normalize(); return; }
      else if (preset === "ballyhoo") { up = .28 * Math.sin(w * 1.7 + ph); front = .35 + .4 * Math.sin(w * 1.2 + row); }
      out.set(-side, up + swing, front).normalize();
      return;
    }
    // 往上打的燈：fan 左右倒、lean 往觀眾倒
    const back = kind === "back";
    let fan = 0, lean = back ? .42 : .1;
    if (preset === "apex" && !back) { out.subVectors(target.copy(apex).setY(apex.y + (kind === "mh" ? 6 : 3)), b.position).normalize(); return; }
    if (preset === "apex") fan = -x * .12;
    else if (preset === "curtain" || preset === "standby") fan = back ? x * .1 : 0;
    else if (preset === "xcross") { fan = side * (back ? .3 : .5); lean += .06; }
    else if (preset === "chase") { fan = side * (back ? .16 : .3) + x * .12; lean += .1; }
    else if (preset === "fanout") { fan = x * (back ? .5 : .78); lean += (back ? .16 : .42) + .06 * Math.sin(w * 1.3 + ph); }
    else if (preset === "wave") { fan = .24 * Math.sin(w + x * 2.6); lean += .12 + .12 * Math.sin(w * .7 + x); }
    else { fan = side * (.18 + .42 * (.5 + .5 * Math.sin(w * 1.6 + Math.floor(i / 2) * .7))) + x * .15; lean += .26 + .3 * Math.sin(w * 1.15 + ph); }
    fan += swing;
    out.set(Math.sin(fan), Math.cos(fan) * Math.cos(lean), Math.sin(lean)).normalize();
  }

  // 往下打的光束先碰到哪一層：decks 由高到低 { x0, x1, z0, z1, y }，都沒碰到就是地板。回傳走了多遠
  let hitY = 0;
  function landing(p, d, floorY, decks) {
    for (const k of decks) {
      const l = (p.y - k.y) / -d.y, x = p.x + d.x * l, z = p.z + d.z * l;
      if (l > 0 && x > k.x0 && x < k.x1 && z > k.z0 && z < k.z1) { hitY = k.y; return l; }
    }
    hitY = floorY;
    return (p.y - floorY) / -d.y;
  }

  // 每一幀：s 演出狀態；light 燈光師的輸出（shared/lighting.js）；floorY 觀眾席地板高；decks 舞台面、平台（高的在前）；
  //   apex 籠頂上方的匯聚點；follow(b, s, out) 把追蹤燈要打的點寫進 out
  function update(s, { light, dt = .016, floorY = 0, decks = [], apex, follow }) {
    B.uSpread.value = light.beamSpread; B.uGobo.value = light.goboDepth; B.uSpin.value = light.spinPhase; B.uFloorY.value = floorY;
    paint(light.colorMode);
    const slew = reduce ? 1 : 1 - Math.exp(-dt / (light.preset === "ballyhoo" ? .12 : .28));      // 燈頭轉過去要一點時間
    const hit = s.hit || 0, beat = Math.floor(s.swing * (light.preset === "ballyhoo" ? 2 : 1)), poolN = tier >= 2 ? POOL_MAX : tier >= 1 ? POOL_MAX / 2 : 0;
    let pools = 0;
    for (let k = 0; k < N; k++) {
      const b = beams[k], { kind, i, lensIdx } = b.userData, base = LEN[kind] * scale;
      let len = base, I = light[kind] * (kind === "follow" || kind === "back" ? .85 + hit * .15 : .72 + hit * .5);
      // 單雙號輪流：不是輪到的那半暗下來
      if (light.chase && (kind === "mh" || kind === "up" || kind === "truss" || kind === "boom")) {
        const mine = ((beat + (kind === "boom" ? i >> 1 : i)) & 1) === 0;
        I *= light.preset === "chase" ? (mine ? 1.2 : .1) : (mine ? 1.1 : .55);
      }
      if (kind === "follow") {
        follow(b, s, target);
        b.dir.subVectors(target, b.position);
        len = b.dir.length() * 1.12; b.dir.normalize();
      } else {
        aim(want, b, light.preset, light.sweep, s, apex);
        b.dir.lerp(want, slew).normalize();
      }
      const d = b.dir;
      if (d.y < -.08 && I > .004) {
        const l = landing(b.position, d, floorY, decks);
        if (kind !== "follow") len = Math.min(base * 1.5, l * 1.25);    // 畫超過地面一點，讓光束亮著碰到地板再柔和收掉
        if (pools < poolN && l < base * 1.5 && !(kind === "truss" && b.userData.n > poolN && i % 2)) {   // 光斑名額不夠時隔一支畫，左右才平均
          const r = RADIUS[kind][0] + (RADIUS[kind][1] * scale * light.beamSpread - RADIUS[kind][0]) * l / base;
          const long = Math.min(4.5, 1 / Math.max(.22, -d.y));
          major.set(d.x, 0, d.z);
          if (major.lengthSq() < 1e-4) major.set(1, 0, 0);
          major.normalize(); minor.crossVectors(UPV, major);
          tmpMat.makeBasis(major.multiplyScalar(r * long), minor.multiplyScalar(r), UPV);
          tmpMat.setPosition(b.position.x + d.x * l, hitY + .035 + pools * .0012, b.position.z + d.z * l);
          poolMesh.setMatrixAt(pools, tmpMat);
          poolColArr.set([colArr[k * 3], colArr[k * 3 + 1], colArr[k * 3 + 2], I * STRENGTH[kind] * 1.15 * (.35 + .65 * -d.y) / (.6 + .4 * r / 2)], pools * 4);
          poolGoboArr.set([goboArr[k * 3], goboArr[k * 3 + 1], goboArr[k * 3 + 2]], pools * 3);
          pools++;
        }
      }
      beamMesh.setMatrixAt(k, tmpMat.compose(b.position, q.setFromUnitVectors(DOWN, d), ONE));
      dynArr[k * 2] = len; dynArr[k * 2 + 1] = I;
      if (lensIdx >= 0) lensDirArr.set([d.x, d.y, d.z, I], lensIdx * 4);
    }
    beamMesh.instanceMatrix.needsUpdate = aBeamDyn.needsUpdate = aLensDir.needsUpdate = true;
    poolMesh.count = pools;
    poolMesh.visible = pools > 0;
    if (pools) poolMesh.instanceMatrix.needsUpdate = aPoolCol.needsUpdate = aPoolGobo.needsUpdate = true;
  }

  function setTier(t) { tier = clamp(t, 0, 2); B.uTier.value = tier; if (!tier) poolMesh.visible = false; }
  return { beams, beamMesh, lensMesh, poolMesh, placeLenses, setColors, setTier, update, state: () => ({ beams: N, pools: poolMesh.visible ? poolMesh.count : 0, tier }) };
}
