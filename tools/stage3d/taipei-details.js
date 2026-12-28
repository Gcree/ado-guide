// 臺北大巨蛋專屬真實建築細節（全壘打黃色標竿、B1 護網細柱與休息區／門洞擋牆、B1 後排 L2 懸挑天花肋樑與喇叭、
// L3 內野 S01–S18 玻璃包廂、外野 S19–S34 包廂廊道與 19 根結構柱、左右外野轉角巨柱與高塔、環形 LED 字幕帶、外野全壘打緩衝牆與黃線）。
// 座標系同 venues/taipei-dome.js：原點球場中心（本壘 [0, 53.5]、中外野 -z、一壘 +x），全高程已含 +0.45m 場地偏移。
// 幾何參數對照 twconcertview.com 實拍校正數據，全程以 InstancedMesh 批次繪製（僅 7 個 draw call，不影響 raycast）。
import {
  BoxGeometry, BufferAttribute, Color, DoubleSide, InstancedMesh,
  MeshBasicMaterial, MeshLambertMaterial, Object3D
} from "three";

const CENTER = [0, 23.5];
const LAYER_DETAIL = 3;
const noRay = () => {};

function makeFrame(F) {
  const pts = F.pts, n = pts.length, step = F.step, N = [];
  for (let i = 0; i < n; i++) {
    const a = pts[Math.max(0, i - 1)], b = pts[Math.min(n - 1, i + 1)];
    let tx = b[0] - a[0], tz = b[1] - a[1], l = Math.hypot(tx, tz) || 1;
    tx /= l; tz /= l;
    let nx = -tz, nz = tx;
    if (nx * (CENTER[0] - pts[i][0]) + nz * (CENTER[1] - pts[i][1]) < 0) { nx = -nx; nz = -nz; }
    N.push([nx, nz]);
  }
  return {
    len: F.len,
    pose(u, v) {
      const clamped = Math.max(0, Math.min(F.len, u));
      const f = Math.min(n - 1.000001, clamped / step);
      const i = Math.floor(f), t = f - i;
      const p0 = pts[i], p1 = pts[Math.min(n - 1, i + 1)];
      const n0 = N[i], n1 = N[Math.min(n - 1, i + 1)];
      let nx = n0[0] + (n1[0] - n0[0]) * t, nz = n0[1] + (n1[1] - n0[1]) * t;
      const l = Math.hypot(nx, nz) || 1;
      nx /= l; nz /= l;
      return {
        x: p0[0] + (p1[0] - p0[0]) * t + nx * v,
        z: p0[1] + (p1[1] - p0[1]) * t + nz * v,
        nx, nz,
        yaw: Math.atan2(nx, nz)
      };
    }
  };
}

// ── B1 內野護網細柱位置（twcv 實測沿一三壘前緣分布，避開本壘中央開口）──
const NET_POST_U = [
  24.62, 28.51, 31.61, 33.88, 37.00, 42.78, 45.32, 47.84, 53.84, 56.34,
  62.03, 65.48, 67.92, 70.87, 75.22, 77.37,
  242.29, 244.42, 248.83, 251.78, 254.21, 257.59, 263.35, 265.86, 271.84,
  274.40, 276.94, 282.68, 285.85, 288.11, 291.93
];

// 依 u 估計 B1 內野前緣護牆對應的 v（緊貼最前排座位內側約 0.65m）
function b1FrontWallV(u) {
  const sym = Math.min(u, 319.5 - u);
  if (sym < 19) return 13.8 + (sym - 6) * 0.45;       // 102 / 124 斜切
  if (sym < 33.2) return 22.8 + (sym - 19) * 0.42;    // 103 / 123
  if (sym < 47.7) return 28.2 + (sym - 33.2) * 0.28;  // 104 / 122
  if (sym < 63.4) return 31.5 + (sym - 47.7) * 0.11;  // 105 / 121
  return 33.1;                                        // 106–107 / 119–120
}

// ── 外野 19 根結構柱與上層垂直鰭片位置（OUT 基準曲線）──
const OUTFIELD_COLS_U = [
  53.35, 60.45, 67.55, 74.65, 81.75, 88.85, 95.95, 103.05, 110.15, 117.25,
  124.35, 131.45, 138.55, 145.65, 152.75, 159.85, 166.95, 174.05, 181.15
];
const OUTFIELD_FINS_U = [
  53.6, 61.0, 68.1, 75.7, 82.2, 89.4, 96.6, 103.4, 110.7, 117.2,
  123.7, 131.0, 138.1, 145.4, 152.4, 159.4, 165.9, 173.3, 180.9
];

// 收集所有臺北大巨蛋建築細節矩陣（供 3D 繪製與 arch.test.mjs 驗證共用）
export function collectTaipeiDetails(venue) {
  const F = {};
  for (const [k, v] of Object.entries(venue.frames || {})) F[k] = makeFrame(v);
  if (!F.IN2 || !F.IN || !F.OUT || !F.OUTB) return null;

  const d = new Object3D();
  d.rotation.order = "YXZ";
  const pushM = (arr, x, y, z, yaw, sx, sy, sz, rx = 0) => {
    d.position.set(x, y, z);
    d.rotation.set(rx, yaw, 0);
    d.scale.set(sx, sy, sz);
    d.updateMatrix();
    arr.push(d.matrix.clone());
  };

  // 分材質收集陣列（最終合併成極少數 InstancedMesh）
  const yellow = [];       // 全壘打黃色標竿、界內翼框、外野全壘打黃線
  const concrete = [];     // 淺米灰建築混凝土（轉角巨柱、包廂外框、外野柱列與鰭片）
  const ledge = [];        // 白色水平飾帶與包廂壓頂線條
  const soffit = [];       // B1 懸挑天花板、肋樑、外野廊道樓板與休息區／門洞擋牆
  const darkMetal = [];    // 護網細柱、喇叭、包廂窗框、外野高塔核心、深色牆面
  const greenPad = [];     // 外野深綠緩衝墊牆
  const glass = [];        // 內外野包廂全景深色玻璃與標竿半透明黃網
  const warmGlow = [];     // 內外野包廂與廊道暖色照明燈帶
  const ribbon = [];       // L2 / L3 / 包廂層環形深紅 LED 字幕帶底板
  const netMesh = [];      // B1 內野極淡半透明安全護網

  // 輔助：沿基準曲線以步長 step 鋪設連續段
  const addStrip = (arr, frame, u0, u1, v, yCenter, h, depth, step = 4.5) => {
    const n = Math.max(1, Math.ceil(Math.abs(u1 - u0) / step));
    for (let i = 0; i < n; i++) {
      const ua = u0 + ((u1 - u0) * i) / n;
      const ub = u0 + ((u1 - u0) * (i + 1)) / n;
      const a = frame.pose(ua, v), b = frame.pose(ub, v), m = frame.pose((ua + ub) / 2, v);
      const segW = Math.hypot(b.x - a.x, b.z - a.z) + 0.08;
      pushM(arr, m.x, yCenter, m.z, m.yaw, segW, h, depth);
    }
  };

  // ── 1. 左右全壘打黃色標竿（[±72.39, -19.12]，高 20.65m）＋界內網翼框 ──
  const WING_BARS = [4.09, 5.36, 8.42, 11.48, 14.54, 17.60, 20.63];
  for (const sgn of [1, -1]) {
    const px = sgn * 72.39, pz = -19.12;
    pushM(yellow, px, 10.325, pz, 0, 0.32, 20.65, 0.32);
    // 界內側網翼框（沿界外線往界內收 0.71m）
    const wyaw = sgn > 0 ? Math.PI * 0.25 : -Math.PI * 0.25;
    const wx = px - sgn * 0.28, wz = pz - 0.28;
    const outerX = px - sgn * 0.54, outerZ = pz - 0.54;
    pushM(yellow, outerX, 12.36, outerZ, wyaw, 0.06, 16.54, 0.06);
    for (const by of WING_BARS) {
      pushM(yellow, wx, by, wz, wyaw, 0.72, 0.08, 0.06);
    }
    pushM(glass, wx, 12.36, wz, wyaw, 0.68, 16.4, 0.02);
  }

  // ── 2. B1 內野護網細柱（31 支）＋小型場內喇叭＋張力鋼索＋極淡護網 ──
  let prevPost = null;
  for (let i = 0; i < NET_POST_U.length; i++) {
    const u = NET_POST_U[i];
    const v = b1FrontWallV(u);
    const p = F.IN2.pose(u, v);
    pushM(darkMetal, p.x, 3.02, p.z, p.yaw, 0.075, 5.15, 0.075);
    if (i % 2 === 0) {
      pushM(darkMetal, p.x + p.nx * 0.20, 5.15, p.z + p.nz * 0.20, p.yaw, 0.22, 0.58, 0.20);
    }
    if (prevPost && Math.abs(u - prevPost.u) < 12) {
      const mx = (p.x + prevPost.x) / 2, mz = (p.z + prevPost.z) / 2;
      const segW = Math.hypot(p.x - prevPost.x, p.z - prevPost.z);
      const yaw = Math.atan2(p.nx + prevPost.nx, p.nz + prevPost.nz);
      pushM(darkMetal, mx, 5.58, mz, yaw, segW, 0.03, 0.03);
      pushM(netMesh, mx, 3.25, mz, yaw, segW, 4.60, 0.02);
    }
    prevPost = { u, x: p.x, z: p.z, nx: p.nx, nz: p.nz };
  }

  // ── 3. B1 休息區（108–110／116–118）矮牆與 111／115 場地通道階梯側牆 ──
  for (const [u0, u1] of [[79.8, 128.0], [190.9, 239.9]]) {
    addStrip(soffit, F.IN2, u0, u1, 32.0, 0.78, 1.56, 0.34, 4.0);
    addStrip(ledge, F.IN2, u0, u1, 32.0, 1.58, 0.08, 0.38, 4.0);
    addStrip(darkMetal, F.IN2, u0, u1, 29.8, 0.32, 0.64, 3.8, 5.0);
  }
  // 111／115 場地大門洞兩側漸昇混凝土擋牆（對照 twcv capA／capB）
  for (const uSide of [128.1, 140.5, 178.9, 190.8]) {
    const steps = 6;
    for (let s = 0; s < steps; s++) {
      const f0 = s / steps, f1 = (s + 1) / steps;
      const vMid = 32.2 - ((f0 + f1) / 2) * 15.2;
      const h = 1.48 + ((f0 + f1) / 2) * 2.15;
      const p = F.IN2.pose(uSide, vMid);
      pushM(soffit, p.x, h / 2, p.z, p.yaw, 0.30, h, 15.2 / steps + 0.08);
    }
  }

  // ── 4. B1 後排 L2 懸挑天花板（y=10.60m）＋放射狀結構肋樑＋天花延遲喇叭 ──
  addStrip(soffit, F.IN2, 14, 306, 6.2, 10.60, 0.28, 12.0, 5.5);
  for (let u = 16; u <= 304; u += 3.6) {
    const p = F.IN2.pose(u, 6.4);
    pushM(soffit, p.x, 10.22, p.z, p.yaw, 0.46, 0.48, 10.8);
  }
  for (let u = 22; u <= 298; u += 9.5) {
    const p = F.IN2.pose(u, 11.2);
    pushM(darkMetal, p.x, 9.92, p.z, p.yaw, 0.50, 0.45, 0.95);
  }

  // ── 5. L3 內野中央 VIP 包廂（S01–S18，IN u=113.4..206.1，y=21.95..26.40m）──
  addStrip(concrete, F.IN, 113.4, 206.1, -6.8, 21.82, 0.34, 7.1, 5.0);      // 陽台底板
  addStrip(concrete, F.IN, 113.4, 206.1, -6.8, 26.42, 0.38, 7.1, 5.0);      // 包廂頂板
  addStrip(concrete, F.IN, 113.4, 206.1, -3.28, 22.34, 0.68, 0.22, 4.5);    // 陽台前緣矮牆
  addStrip(ledge, F.IN, 113.4, 206.1, -3.28, 22.72, 0.08, 0.26, 4.5);       // 壓頂飾條
  addStrip(darkMetal, F.IN, 113.4, 206.1, -3.28, 22.98, 0.05, 0.05, 4.5);   // 前緣細扶手
  addStrip(glass, F.IN, 113.4, 206.1, -7.25, 24.15, 4.10, 0.08, 4.5);       // 全景深色玻璃牆
  addStrip(darkMetal, F.IN, 113.4, 206.1, -10.3, 24.15, 4.30, 0.32, 5.5);   // 包廂背牆
  addStrip(warmGlow, F.IN, 115.0, 204.5, -5.8, 26.18, 0.12, 0.38, 5.0);     // 包廂室內暖光燈帶
  for (let i = 0; i <= 18; i++) {
    const u = 113.4 + ((206.1 - 113.4) * i) / 18;
    const p = F.IN.pose(u, -7.25);
    pushM(concrete, p.x, 24.15, p.z, p.yaw, 0.26, 4.25, 0.42);
    const pFront = F.IN.pose(u, -3.28);
    pushM(darkMetal, pFront.x, 22.84, pFront.z, pFront.yaw, 0.04, 0.28, 0.04);
  }

  // ── 6. 外野 VIP 包廂廊道（S19–S34，OUT u=22..212.5）＋19 根結構柱與垂直鰭片 ──
  addStrip(concrete, F.OUT, 22, 212.5, -12.6, 24.12, 0.72, 9.6, 6.0);       // 外野包廂主樓板
  addStrip(darkMetal, F.OUT, 38, 197.5, -17.4, 25.3, 12.2, 0.45, 7.0);      // 外野後廊背牆
  addStrip(glass, F.OUT, 38, 197.5, -10.0, 25.8, 2.55, 0.08, 6.0);          // 外野包廂玻璃窗帶
  addStrip(concrete, F.OUT, 37, 191, -8.2, 29.35, 4.25, 0.65, 6.0);         // 上層建築環樑帶
  addStrip(ledge, F.OUT, 37, 191, -7.85, 31.42, 0.24, 0.78, 6.0);           // 環樑頂飾線
  for (const u of OUTFIELD_COLS_U) {
    const p = F.OUT.pose(u, -15.0);
    pushM(concrete, p.x, 21.75, p.z, p.yaw, 0.54, 5.20, 0.54);
    const pl = F.OUT.pose(u, -12.0);
    pushM(warmGlow, pl.x, 21.35, pl.z, pl.yaw, 1.4, 0.14, 0.28);
  }
  for (const u of OUTFIELD_FINS_U) {
    const p = F.OUT.pose(u, -9.4);
    pushM(concrete, p.x, 25.85, p.z, p.yaw, 0.42, 2.85, 0.95);
  }

  // ── 7. 左右外野轉角巨型結構巨柱（corners.blocks）與三壘外野高塔（towers[0]）──
  // 角度為相對場館中心 [0, 23.5] 朝中外野 (-z) 偏轉 ±44°..±56°，半徑約 106m（恰好夾在側螢幕與兩翼看台之間）
  for (const sgn of [1, -1]) {
    const aMid = sgn * (50.2 * Math.PI / 180);
    const rPier = 104.5;
    const cx = CENTER[0] + Math.sin(aMid) * rPier;
    const cz = CENTER[1] - Math.cos(aMid) * rPier;
    const yaw = Math.atan2(-Math.sin(aMid), Math.cos(aMid));
    // 主米色建築牆體（y=9.85..27.35）
    pushM(concrete, cx, 18.60, cz, yaw, 19.5, 17.5, 2.2);
    // 兩條亮白水平挑簷線（y=18.35、23.85）
    pushM(ledge, cx - Math.sin(aMid) * 1.18, 18.35, cz + Math.cos(aMid) * 1.18, yaw, 20.0, 0.48, 0.55);
    pushM(ledge, cx - Math.sin(aMid) * 1.18, 23.85, cz + Math.cos(aMid) * 1.18, yaw, 20.0, 0.48, 0.55);
    // 上段深色凹龕（y=27.35..34.85）與兩側門柱
    pushM(darkMetal, cx, 31.10, cz, yaw, 14.2, 7.5, 1.4);
    for (const k of [-1, 1]) {
      const tx = Math.cos(aMid) * (k * 8.4), tz = Math.sin(aMid) * (k * 8.4);
      pushM(concrete, cx + tx, 31.10, cz + tz, yaw, 2.8, 7.5, 2.2);
    }
  }
  // 三壘／左外野轉角高塔（twcv towers[0]：[99.75, -71.39] → [-71.39, -46.25]）
  pushM(darkMetal, -71.39, 20.10, -46.25, Math.atan2(0.917, 0.4), 5.9, 19.3, 4.5);

  // ── 8. 環形 LED 字幕帶（L2I／L3／S01–S18 前緣，緊貼水泥前緣樑表面）──
  addStrip(ribbon, F.IN2, 32.3, 287.0, 11.82, 11.25, 0.96, 0.14, 5.0);       // L2 內野前緣環形字幕帶
  addStrip(ribbon, F.IN, 62.0, 110.0, 2.65, 20.68, 0.88, 0.16, 5.0);         // L3 一壘側前緣字幕帶
  addStrip(ribbon, F.IN, 209.5, 257.5, 2.65, 20.68, 0.88, 0.16, 5.0);        // L3 三壘側前緣字幕帶
  addStrip(ribbon, F.IN, 116.3, 203.4, -3.12, 22.34, 0.58, 0.12, 5.0);       // S01–S18 包廂前緣字幕帶

  // ── 9. 外野全壘打緩衝牆（高 3.22m）＋黃色頂線（0.18m）＋中外野打者之眼（Batter's Eye）──
  addStrip(greenPad, F.OUTB, 6, 230, 12.15, 1.61, 3.22, 0.36, 5.0);
  addStrip(yellow, F.OUTB, 6, 230, 12.15, 3.31, 0.18, 0.40, 5.0);
  addStrip(darkMetal, F.OUTB, 103, 133, 0.1, 8.9, 4.4, 0.42, 6.0);

  return {
    yellow, concrete, ledge, soffit, darkMetal, greenPad, glass, warmGlow, ribbon, netMesh
  };
}

function makeColoredInstanced(geo, mat, groups, layer) {
  let total = 0;
  for (let i = 0; i < groups.length; i++) total += groups[i][1].length;
  if (!total) return null;
  const im = new InstancedMesh(geo, mat, total);
  const c = new Color();
  let idx = 0;
  for (let g = 0; g < groups.length; g++) {
    c.set(groups[g][0]);
    const list = groups[g][1];
    for (let i = 0; i < list.length; i++) {
      im.setMatrixAt(idx, list[i]);
      im.setColorAt(idx, c);
      idx++;
    }
  }
  im.instanceMatrix.needsUpdate = true;
  if (im.instanceColor) im.instanceColor.needsUpdate = true;
  im.raycast = noRay;
  im.frustumCulled = false;
  if (layer != null) im.layers.set(layer);
  return im;
}

function makeInstanced(geo, mat, mats, layer) {
  if (!mats.length) return null;
  const im = new InstancedMesh(geo, mat, mats.length);
  for (let i = 0; i < mats.length; i++) im.setMatrixAt(i, mats[i]);
  im.instanceMatrix.needsUpdate = true;
  im.raycast = noRay;
  im.frustumCulled = false;
  if (layer != null) im.layers.set(layer);
  return im;
}

export function buildTaipeiDetails({ scene, venue }) {
  const g = collectTaipeiDetails(venue);
  if (!g) return null;

  const box = new BoxGeometry(1, 1, 1);
  const aoBox = new BoxGeometry(1, 1, 1);
  const aoPos = aoBox.attributes.position;
  const aoCol = new Float32Array(aoPos.count * 3);
  for (let i = 0; i < aoPos.count; i++) {
    const k = aoPos.getY(i) > 0 ? 1.10 : 0.50;
    aoCol[i * 3] = aoCol[i * 3 + 1] = aoCol[i * 3 + 2] = k;
  }
  aoBox.setAttribute("color", new BufferAttribute(aoCol, 3));
  const aoMat = new MeshLambertMaterial({ vertexColors: true });

  const meshes = [
    // 受光不透明建築主體（1 個 draw call）
    makeColoredInstanced(aoBox, aoMat, [
      ["#d4cec0", g.concrete],
      ["#ebe7de", g.ledge],
      ["#6d7178", g.soffit],
      ["#32363e", g.darkMetal],
      ["#24362b", g.greenPad]
    ]),
    // 全壘打黃色標竿與黃線（不受壓暗，辨識度清晰）
    makeInstanced(box, new MeshLambertMaterial({ color: "#f2c21a", emissive: "#523e04", emissiveIntensity: 0.28 }), g.yellow),
    // 環形 LED 字幕帶（暗紅科技感底色，開演時不搶主舞台）
    makeInstanced(box, new MeshBasicMaterial({ color: "#5e1c26" }), g.ribbon),
    // 包廂暖色照明燈條
    makeInstanced(box, new MeshBasicMaterial({ color: "#ffe3b8", transparent: true, opacity: 0.65 }), g.warmGlow, LAYER_DETAIL),
    // 全景深色玻璃（包廂窗＋標竿翼網）
    makeInstanced(box, new MeshBasicMaterial({ color: "#1c2a3d", transparent: true, opacity: 0.52, depthWrite: false, side: DoubleSide }), g.glass, LAYER_DETAIL),
    // B1 內野極淡安全護網
    makeInstanced(box, new MeshBasicMaterial({ color: "#14181e", transparent: true, opacity: 0.08, depthWrite: false, side: DoubleSide }), g.netMesh, LAYER_DETAIL)
  ];
  for (const m of meshes) if (m) scene.add(m);
  return meshes;
}
