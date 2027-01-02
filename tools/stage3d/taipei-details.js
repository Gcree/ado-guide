// 臺北大巨蛋專屬實心連續碗體與建築細節（零鏤空實心看台碗體與落地裙牆、界外連續斜牆 cw、全層無縫 4 橫桿欄杆、
// 左右 20.65m 全壘打黃色標竿、B1 護網細柱與休息區／門洞擋牆、B1 後排 L2 懸挑天花肋樑與喇叭、
// L3 內野 S01–S18 玻璃包廂、外野 S19–S34 包廂廊道與 19 根結構柱、左右外野轉角巨柱與高塔、環形 LED 字幕帶、外野全壘打緩衝牆與黃線）。
// 座標系同 venues/taipei-dome.js：原點球場中心（本壘 [0, 53.5]、中外野 -z、一壘 +x），全高程已含 +0.45m 場地偏移。
import {
  BoxGeometry, BufferAttribute, BufferGeometry, Color, DoubleSide, Float32BufferAttribute,
  InstancedMesh, Mesh, MeshBasicMaterial, MeshLambertMaterial, MeshStandardMaterial, Object3D
} from "three";
import { applyWorldConcrete } from "./fx/triplanar.js";

const CENTER = [0, 23.5];
const LAYER_DETAIL = 4;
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

// ── B1 內野實測前緣曲線（每 4m 取樣，對照 twcv B1I.vFront）──
const B1I_VFRONT = [
  4.89, 4.89, 6.62, 10.29, 13.45, 16.55, 19.62, 22.09, 23.96, 26.15, 27.17, 28.21, 30.1, 30.58, 31.83, 32.7,
  32.55, 32.55, 32.55, 32.64, 32.45, 32.35, 32.35, 32.33, 32.4, 32.3, 32.34, 32.38, 32.41, 32.45, 32.45, 32.52,
  32.58, 31.9, 31.32, 30.8, 30.41, 29.9, 29.1, 29.4, 29.45, 29.4, 29.22, 30.05, 30.47, 30.88, 31.39, 32.04,
  32.57, 32.46, 32.45, 32.44, 32.39, 32.33, 32.28, 32.3, 32.38, 32.38, 32.35, 32.35, 32.42, 32.48, 32.55, 32.55,
  32.55, 32.68, 31.72, 30.53, 29.99, 28.07, 27.12, 26.03, 23.8, 22, 19.38, 16.33, 13.23, 10.03, 6.33, 4.88
];
function sampleB1IFront(u) {
  const f = Math.max(0, Math.min(B1I_VFRONT.length - 1.0001, u / 4));
  const i = Math.floor(f), t = f - i;
  return B1I_VFRONT[i] + (B1I_VFRONT[i + 1] - B1I_VFRONT[i]) * t;
}

// ── L2 內野兩翼斜切前緣控制點（對照 twcv L2I.trlKnots）──
const L2I_KNOTS_L = [[5.30, 3.34], [6.46, 3.34], [9.0, 5.78], [12.46, 8.83], [18.5, 10.12], [25.5, 11.44], [32.5, 12.15]];
const L2I_KNOTS_R = [[287.22, 12.15], [294.5, 11.39], [301.0, 10.12], [307.24, 8.83], [310.5, 5.96], [313.24, 3.34], [314.40, 3.34]];
function interpKnots(knots, u) {
  if (u <= knots[0][0]) return knots[0][1];
  for (let i = 0; i < knots.length - 1; i++) {
    const [u0, v0] = knots[i], [u1, v1] = knots[i + 1];
    if (u <= u1) return v0 + ((u - u0) / (u1 - u0)) * (v1 - v0);
  }
  return knots[knots.length - 1][1];
}
function sampleL2IFront(u) {
  if (u < 32.5) return interpKnots(L2I_KNOTS_L, u);
  if (u > 287.22) return interpKnots(L2I_KNOTS_R, u);
  return 12.05;
}

// ── L5 兩翼階梯收尾最大排數（503–515 區實測收尾，轉為 vBack(u) 避免兩翼底板懸空）──
const L5_SECS = [
  [76.17, 90.5, 6], [90.5, 104.4, 10], [104.4, 116.7, 13], [116.7, 129.4, 15],
  [129.4, 141.8, 17], [141.8, 178.1, 18], [178.1, 190.4, 17], [190.4, 203.1, 15],
  [203.1, 215.4, 13], [215.4, 229.3, 10], [229.3, 243.78, 6]
];
function sampleL5Back(u) {
  let rMax = 6;
  for (const [a, b, r] of L5_SECS) { if (u >= a && u <= b) { rMax = r; break; } }
  return -27.26 + (18 - rMax) * 0.87 - 0.65;
}

// ── B1O / L2O 外野兩翼斜切（131–132／145–146 與 233／244）──
function sampleB1OBack(u) {
  const sym = Math.min(u - 4.35, 230.84 - u);
  if (sym < 12.8) return 5.8 - (sym / 12.8) * 3.8; // 131/146 區只到第 7 排
  if (sym < 22.0) return 2.0 - ((sym - 12.8) / 9.2) * 2.2;
  return -0.25;
}
function sampleL2OBack(u) {
  const sym = Math.min(u - 37.95, 197.57 - u);
  if (sym < 8.2) return -8.2 - (sym / 8.2) * 4.6;  // 233/244 區只到第 14 排
  return -12.85;
}

// ── B1 內野護網細柱位置（twcv 實測沿一三壘前緣分布，避開本壘中央開口）──
const NET_POST_U = [
  24.62, 28.51, 31.61, 33.88, 37.00, 42.78, 45.32, 47.84, 53.84, 56.34,
  62.03, 65.48, 67.92, 70.87, 75.22, 77.37,
  242.29, 244.42, 248.83, 251.78, 254.21, 257.59, 263.35, 265.86, 271.84,
  274.40, 276.94, 282.68, 285.85, 288.11, 291.93
];

// ── 外野 19 根結構柱與上層垂直鰭片位置（OUT 基準曲線）──
const OUTFIELD_COLS_U = [
  53.35, 60.45, 67.55, 74.65, 81.75, 88.85, 95.95, 103.05, 110.15, 117.25,
  124.35, 131.45, 138.55, 145.65, 152.75, 159.85, 166.95, 174.05, 181.15
];
const OUTFIELD_FINS_U = [
  53.6, 61.0, 68.1, 75.7, 82.2, 89.4, 96.6, 103.4, 110.7, 117.2,
  123.7, 131.0, 138.1, 145.4, 152.4, 159.4, 165.9, 173.3, 180.9
];

// 收集所有臺北大巨蛋建築細節矩陣＋連續實心混凝土碗體（供 3D 繪製與 arch.test.mjs 驗證共用）
export function collectTaipeiDetails(venue) {
  const F = {};
  for (const [k, v] of Object.entries(venue.frames || {})) F[k] = makeFrame(v);
  if (!F.IN2 || !F.IN || !F.OUT || !F.OUTB || !F.C201 || !F.C225) return null;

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
  const ledge = [];        // 白色水平飾帶與界外牆壓頂線條
  const soffit = [];       // B1 懸挑天花板、肋樑、外野廊道樓板與休息區／門洞／界外斜切牆
  const darkMetal = [];    // 護網細柱、喇叭、包廂窗框、外野高塔核心、深色牆面
  const greenPad = [];     // 外野深綠緩衝墊牆
  const rails = [];        // 全層連續 4 橫桿金屬欄杆與界外牆扶手
  const posts = [];        // 欄杆立柱
  const glass = [];        // 內外野包廂全景深色玻璃與標竿半透明黃網
  const warmGlow = [];     // 內外野包廂與廊道暖色照明燈帶
  const ribbon = [];       // L2 / L3 / 包廂層環形深紅 LED 字幕帶底板
  const netMesh = [];      // B1 內野極淡半透明安全護網

  // ── 連續實心看台混凝土碗體 BufferGeometry 累積器（1 個 draw call 封掉全館 9 層所有鏤空與斜切縫！）──
  const bPos = [], bCol = [], bIdx = [];
  const addQuad = (a, b, c, e, colHex) => {
    const col = new Color(colHex), base = bPos.length / 3;
    for (const p of [a, b, c, e]) {
      bPos.push(p[0], p[1], p[2]);
      bCol.push(col.r, col.g, col.b);
    }
    bIdx.push(base, base + 1, base + 2, base, base + 2, base + 3);
  };

  // 建立一層完全封實的連續混凝土碗體（頂斜坡底板、底面或落地裙牆、前後端牆、兩側收邊牆）
  function addSolidBowl({ frame, u0, u1, vFrontFn, vBackFn, yOfV, ground, soffitThick = 0.85, rearTopY, step = 2.0, topCol = "#5a5e66", wallCol = "#4a4e57", fasciaCol = "#7d828c" }) {
    const n = Math.max(2, Math.ceil((u1 - u0) / step));
    const slices = [];
    for (let i = 0; i <= n; i++) {
      const u = u0 + ((u1 - u0) * i) / n;
      const vf = vFrontFn(u), vb = vBackFn(u);
      if (vf <= vb + 0.3) { slices.push(null); continue; }
      const pf = frame.pose(u, vf), pb = frame.pose(u, vb);
      const yf = yOfV(vf) - 0.16;               // 略低於座位踏面 16cm，完整填滿區間走道與斜切角且不 Z-fighting
      const yb = yOfV(vb) - 0.16;
      const yfBot = ground ? 0 : yf - soffitThick;
      const ybBot = ground ? 0 : yb - soffitThick;
      slices.push({
        u, vf, vb, pf, pb, yf, yb, yfBot, ybBot,
        ft: [pf.x, yf, pf.z], fb: [pf.x, yfBot, pf.z],
        bt: [pb.x, yb, pb.z], bb: [pb.x, ybBot, pb.z],
        rt: [pb.x, Math.max(yb + 1.2, rearTopY || (yb + 2.4)), pb.z]
      });
    }
    for (let i = 0; i < slices.length - 1; i++) {
      const s0 = slices[i], s1 = slices[i + 1];
      if (!s0 || !s1) continue;
      // 1. 斜坡看台實心頂板（封住全區踏階下方與走道下方鏤空）
      addQuad(s0.ft, s1.ft, s1.bt, s0.bt, topCol);
      // 2. 底面懸挑樓板（高層看台底面，避免從下層仰視看穿）
      if (!ground) addQuad(s0.bb, s1.bb, s1.fb, s0.fb, "#4e535d");
      // 3. 前緣實心立面（地面層一路落地到 y=0；高層為懸挑前緣樑）
      addQuad(s0.fb, s1.fb, s1.ft, s0.ft, ground ? wallCol : fasciaCol);
      // 4. 後背封牆（從背底一路封到上層底板）
      addQuad(s1.bb, s0.bb, s0.rt, s1.rt, wallCol);
      // 5. 階梯段差側牆（例如 L5 503–515 逐區排數增減處）
      if (Math.abs(s1.vb - s0.vb) > 0.6) {
        addQuad(s0.bb, s1.bb, s1.rt, s0.rt, wallCol);
      }
    }
    // 6. 兩端實心封閉側牆（u0、u1 端完全封死，不露空心斷面）
    const first = slices.find(Boolean), last = slices.slice().reverse().find(Boolean);
    if (first) {
      addQuad(first.fb, first.ft, first.bt, first.bb, wallCol);
      addQuad(first.bb, first.bt, first.rt, [first.pb.x, first.ybBot, first.pb.z], wallCol);
    }
    if (last) {
      addQuad(last.bt, last.ft, last.fb, last.bb, wallCol);
    }
  }

  // 沿任意前緣曲線鋪設無縫連續水泥矮牆＋4 根水平金屬欄杆（高 1.14m / 1.20m）或 B1 單扶手
  function addContinuousRail({ frame, u0, u1, vFrontFn, yOfV, ledgeH = 0.62, topH = 1.14, bars = 4, step = 2.6, withLedge = true, wallDown = false }) {
    const n = Math.max(1, Math.ceil((u1 - u0) / step));
    let postAcc = 0;
    for (let i = 0; i < n; i++) {
      const ua = u0 + ((u1 - u0) * i) / n;
      const ub = u0 + ((u1 - u0) * (i + 1)) / n;
      const va = vFrontFn(ua), vb = vFrontFn(ub);
      const pa = frame.pose(ua, va), pb = frame.pose(ub, vb);
      const ya = yOfV(va), yb = yOfV(vb);
      const dx = pb.x - pa.x, dz = pb.z - pa.z, dy = yb - ya;
      const horiz = Math.hypot(dx, dz);
      if (horiz < 0.05) continue;
      const mx = (pa.x + pb.x) / 2, mz = (pa.z + pb.z) / 2, my = (ya + yb) / 2;
      // 讓方塊局部 +x 沿線段 pa→pb、局部 +z 朝場內
      let nx = -dz / horiz, nz = dx / horiz;
      if (nx * pa.nx + nz * pa.nz < 0) { nx = -nx; nz = -nz; }
      const yaw = Math.atan2(nx, nz);
      const segW = horiz + 0.06;
      const slopeLen = Math.hypot(horiz, dy) + 0.05;
      // 矮牆／落地護牆
      if (withLedge) {
        if (wallDown) {
          const wh = my + ledgeH;
          pushM(soffit, mx, wh / 2, mz, yaw, segW, wh, 0.28);
          pushM(ledge, mx, my + ledgeH + 0.04, mz, yaw, segW, 0.08, 0.32);
        } else {
          pushM(concrete, mx, my + ledgeH / 2 - 0.06, mz, yaw, segW, ledgeH + 0.12, 0.22);
          pushM(ledge, mx, my + ledgeH + 0.03, mz, yaw, segW, 0.06, 0.25);
        }
      }
      // 水平金屬欄杆（多層橫桿，支援斜坡傾角：實測 1.6cm 不鏽鋼細橫桿＋3.2cm 頂部圓扶手）
      if (bars > 0) {
        const startY = ledgeH + 0.11;
        for (let bi = 0; bi < bars; bi++) {
          const by = my + startY + (bi * (topH - startY)) / Math.max(1, bars - 1);
          const thick = bi === bars - 1 ? 0.032 : 0.016;
          pushM(rails, mx, by, mz, yaw, slopeLen, thick, thick);
        }
      } else if (topH > ledgeH + 0.05) {
        pushM(rails, mx, my + topH, mz, yaw, slopeLen, 0.034, 0.034);
      }
      // 立柱（每 ~1.8m 一支）
      postAcc += horiz;
      if (i === 0 || i === n - 1 || postAcc >= 1.8) {
        postAcc = 0;
        const ph = Math.max(0.14, topH - ledgeH + 0.04);
        pushM(posts, pa.x, ya + ledgeH + ph / 2 - 0.02, pa.z, yaw, 0.038, ph, 0.038);
      }
    }
  }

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

  // ═══════════════════════════════════════════════════════════════════════════
  // A. 全館 9 組看台實心連續混凝土碗體＋無縫前緣護牆與欄杆（徹底消除任何鏤空！）
  // ═══════════════════════════════════════════════════════════════════════════

  // A1. B1 內野（102–124）：實心落地至 y=0，精確避讓休息區（108–110/116–118）與門洞（111/115）
  const yB1I = v => {
    const r = Math.max(1, Math.min(38, 38 - (v - 0.35) / 0.855));
    return 0.12 + ((r - 1) / 37) * (6.53 - 0.12);
  };
  const vFrontB1I = u => {
    if ((u >= 79.8 && u <= 128.0) || (u >= 190.9 && u <= 239.9)) return 27.6;  // 休息區後側第 6–7 排前緣
    if ((u >= 128.0 && u <= 140.6) || (u >= 178.8 && u <= 190.9)) return 16.5; // 111／115 通道第 20 排前緣
    if (u > 140.6 && u < 178.8) return 28.4;                                   // 112–114 本壘後第 5–6 排前緣
    return sampleB1IFront(u);
  };
  addSolidBowl({ frame: F.IN2, u0: 6.26, u1: 79.8, vFrontFn: sampleB1IFront, vBackFn: () => -0.35, yOfV: yB1I, ground: true, rearTopY: 10.65, step: 2.0 });
  addSolidBowl({ frame: F.IN2, u0: 79.8, u1: 128.0, vFrontFn: () => 27.6, vBackFn: () => -0.35, yOfV: yB1I, ground: true, rearTopY: 10.65, step: 2.5 });
  addSolidBowl({ frame: F.IN2, u0: 128.0, u1: 140.6, vFrontFn: () => 16.5, vBackFn: () => -0.35, yOfV: yB1I, ground: true, rearTopY: 10.65, step: 2.0 });
  addSolidBowl({ frame: F.IN2, u0: 140.6, u1: 178.8, vFrontFn: () => 28.4, vBackFn: () => -0.35, yOfV: yB1I, ground: true, rearTopY: 10.65, step: 2.0 });
  addSolidBowl({ frame: F.IN2, u0: 178.8, u1: 190.9, vFrontFn: () => 16.5, vBackFn: () => -0.35, yOfV: yB1I, ground: true, rearTopY: 10.65, step: 2.0 });
  addSolidBowl({ frame: F.IN2, u0: 190.9, u1: 239.9, vFrontFn: () => 27.6, vBackFn: () => -0.35, yOfV: yB1I, ground: true, rearTopY: 10.65, step: 2.5 });
  addSolidBowl({ frame: F.IN2, u0: 239.9, u1: 313.44, vFrontFn: sampleB1IFront, vBackFn: () => -0.35, yOfV: yB1I, ground: true, rearTopY: 10.65, step: 2.0 });

  // B1 內野一、三壘界外連續斜切實心外牆（twcv B1I.cw：[±38.00, 29.09] → [±54.91, 4.67] → [±72.90, -13.30]，完全落地 y=0！）
  const cwTopOfS = s => {
    const pts = [[0, 1.30], [4.37, 1.42], [11.06, 1.59], [22.09, 2.39], [29.70, 2.91], [55.13, 6.55]];
    if (s <= 0) return pts[0][1];
    for (let i = 0; i < pts.length - 1; i++) {
      if (s <= pts[i + 1][0]) return pts[i][1] + ((s - pts[i][0]) / (pts[i + 1][0] - pts[i][0])) * (pts[i + 1][1] - pts[i][1]);
    }
    return pts[pts.length - 1][1];
  };
  for (const sgn of [1, -1]) {
    const poly = [[sgn * 38.00, 29.09], [sgn * 54.91, 4.67], [sgn * 72.90, -13.30]];
    const sAt = [0, 29.7033, 55.1308];
    for (let seg = 0; seg < 2; seg++) {
      const a = poly[seg], b = poly[seg + 1], sa = sAt[seg], sb = sAt[seg + 1];
      const subN = 10;
      for (let k = 0; k < subN; k++) {
        const t0 = k / subN, t1 = (k + 1) / subN, tm = (t0 + t1) / 2;
        const x0 = a[0] + (b[0] - a[0]) * t0, z0 = a[1] + (b[1] - a[1]) * t0;
        const x1 = a[0] + (b[0] - a[0]) * t1, z1 = a[1] + (b[1] - a[1]) * t1;
        const sm = sa + (sb - sa) * tm, h = cwTopOfS(sm);
        const dx = x1 - x0, dz = z1 - z0, segL = Math.hypot(dx, dz) + 0.06;
        let nx = -dz / segL, nz = dx / segL;
        if (nx * (CENTER[0] - (x0 + x1) / 2) + nz * (CENTER[1] - (z0 + z1) / 2) < 0) { nx = -nx; nz = -nz; }
        const yaw = Math.atan2(nx, nz);
        const mx = (x0 + x1) / 2, mz = (z0 + z1) / 2;
        pushM(soffit, mx, h / 2, mz, yaw, segL, h, 0.34);
        pushM(ledge, mx, h + 0.04, mz, yaw, segL, 0.08, 0.38);
        if (sm >= 20.0) {
          pushM(rails, mx, h + 0.24, mz, yaw, segL, 0.045, 0.045);
          if (k % 2 === 0) pushM(posts, x0, h + 0.14, z0, yaw, 0.036, 0.22, 0.036);
        }
      }
    }
  }
  // B1 內野非斜切段（106–107、112–114、119–120）與休息區／門洞上方前緣矮牆＋扶手
  addContinuousRail({ frame: F.IN2, u0: 62.1, u1: 79.8, vFrontFn: sampleB1IFront, yOfV: yB1I, ledgeH: 0.90, topH: 1.08, bars: 0, wallDown: true });
  addContinuousRail({ frame: F.IN2, u0: 79.8, u1: 128.0, vFrontFn: () => 27.6, yOfV: yB1I, ledgeH: 0.85, topH: 1.05, bars: 0, wallDown: true });
  addContinuousRail({ frame: F.IN2, u0: 128.0, u1: 140.6, vFrontFn: () => 16.5, yOfV: yB1I, ledgeH: 0.90, topH: 1.12, bars: 0, wallDown: true });
  addContinuousRail({ frame: F.IN2, u0: 140.6, u1: 178.8, vFrontFn: () => 28.4, yOfV: yB1I, ledgeH: 0.90, topH: 1.08, bars: 0, wallDown: true });
  addContinuousRail({ frame: F.IN2, u0: 178.8, u1: 190.9, vFrontFn: () => 16.5, yOfV: yB1I, ledgeH: 0.90, topH: 1.12, bars: 0, wallDown: true });
  addContinuousRail({ frame: F.IN2, u0: 190.9, u1: 239.9, vFrontFn: () => 27.6, yOfV: yB1I, ledgeH: 0.85, topH: 1.05, bars: 0, wallDown: true });
  addContinuousRail({ frame: F.IN2, u0: 239.9, u1: 257.5, vFrontFn: sampleB1IFront, yOfV: yB1I, ledgeH: 0.90, topH: 1.08, bars: 0, wallDown: true });

  // A2. L2 內野（202–224）＋兩翼小看台（201／225）：無縫懸挑碗體＋4 橫桿欄杆（前緣留足 ~0.82m 走道）
  const yL2I = v => {
    const r = Math.max(1, Math.min(19, 19 - (v - (-4.005)) / 0.845));
    return 11.32 + ((r - 1) / 18) * (18.35 - 11.32);
  };
  const sampleL2IRail = u => sampleL2IFront(u) + 0.30;
  addSolidBowl({ frame: F.IN2, u0: 5.31, u1: 314.39, vFrontFn: sampleL2IRail, vBackFn: () => -4.65, yOfV: yL2I, ground: false, soffitThick: 0.88, rearTopY: 20.6, step: 2.2 });
  addContinuousRail({ frame: F.IN2, u0: 5.31, u1: 314.39, vFrontFn: sampleL2IRail, yOfV: yL2I, ledgeH: 0.56, topH: 1.08, bars: 4, step: 2.8 });

  const yL2W = v => {
    const r = Math.max(12, Math.min(15, 15 - v / 0.845));
    return 15.62 + ((r - 12) / 3) * (16.79 - 15.62);
  };
  addSolidBowl({ frame: F.C201, u0: 0.8, u1: 8.9, vFrontFn: () => 3.35, vBackFn: () => -0.55, yOfV: yL2W, ground: false, soffitThick: 0.85, rearTopY: 18.2, step: 2.0 });
  addContinuousRail({ frame: F.C201, u0: 0.8, u1: 8.9, vFrontFn: () => 3.35, yOfV: yL2W, ledgeH: 0.56, topH: 1.08, bars: 4, step: 2.0 });
  addSolidBowl({ frame: F.C225, u0: 2.1, u1: 10.2, vFrontFn: () => 3.35, vBackFn: () => -0.55, yOfV: yL2W, ground: false, soffitThick: 0.85, rearTopY: 18.2, step: 2.0 });
  addContinuousRail({ frame: F.C225, u0: 2.1, u1: 10.2, vFrontFn: () => 3.35, yOfV: yL2W, ledgeH: 0.56, topH: 1.08, bars: 4, step: 2.0 });

  // A3. L3 VIP（301–304、314–317）：薄型 0.60m 懸挑底板（不擋 L2 後排視線）＋無縫 4 橫桿欄杆
  const yL3 = v => {
    const r = Math.max(1, Math.min(8, 8 - (v - (-4.01)) / 0.87));
    return 20.64 + ((r - 1) / 7) * (24.14 - 20.64);
  };
  for (const [u0, u1] of [[61.8, 113.4], [206.1, 257.6]]) {
    addSolidBowl({ frame: F.IN, u0, u1, vFrontFn: () => 3.12, vBackFn: () => -4.65, yOfV: yL3, ground: false, soffitThick: 0.60, rearTopY: 26.8, step: 2.5 });
    addContinuousRail({ frame: F.IN, u0, u1, vFrontFn: () => 3.12, yOfV: yL3, ledgeH: 0.56, topH: 1.08, bars: 4, step: 2.8 });
  }

  // A4. L4 上層（401–417）：無縫懸挑碗體＋後背通道牆＋4 橫桿欄杆（前緣留足 ~0.82m 走道）
  const yL4 = v => {
    const r = Math.max(1, Math.min(7, 7 - (v - (-9.74)) / 0.87));
    return 26.84 + ((r - 1) / 6) * (30.32 - 26.84);
  };
  addSolidBowl({ frame: F.IN, u0: 59.58, u1: 259.93, vFrontFn: () => -3.38, vBackFn: () => -10.5, yOfV: yL4, ground: false, soffitThick: 0.85, rearTopY: 32.8, step: 2.5 });
  addContinuousRail({ frame: F.IN, u0: 59.58, u1: 259.93, vFrontFn: () => -3.38, yOfV: yL4, ledgeH: 0.56, topH: 1.08, bars: 4, step: 2.8 });

  // A5. L5 最上層（503–515）：依 6→18 排階梯收尾切齊背緣＋高聳封頂背牆＋4 橫桿欄杆（前緣留足 ~0.80m 走道）
  const yL5 = v => {
    const r = Math.max(1, Math.min(18, 18 - (v - (-27.26)) / 0.87));
    return 33.11 + ((r - 1) / 17) * (42.49 - 33.11);
  };
  addSolidBowl({ frame: F.IN, u0: 76.17, u1: 243.78, vFrontFn: () => -11.20, vBackFn: sampleL5Back, yOfV: yL5, ground: false, soffitThick: 0.90, rearTopY: 48.0, step: 2.4 });
  addContinuousRail({ frame: F.IN, u0: 76.17, u1: 243.78, vFrontFn: () => -11.20, yOfV: yL5, ledgeH: 0.56, topH: 1.08, bars: 4, step: 2.8 });

  // A6. B1 外野（131–146）與 L2 外野（233–244）：實心落地碗體與無縫上層懸挑＋4 橫桿欄杆
  const yB1O = v => {
    const r = Math.max(1, Math.min(14, 14 - (v - 0.26) / 0.87));
    return 2.83 + ((r - 1) / 13) * (6.73 - 2.83);
  };
  addSolidBowl({ frame: F.OUTB, u0: 4.35, u1: 230.84, vFrontFn: () => 11.75, vBackFn: sampleB1OBack, yOfV: yB1O, ground: true, rearTopY: 9.6, step: 2.5 });
  addContinuousRail({ frame: F.OUTB, u0: 4.35, u1: 230.84, vFrontFn: () => 11.75, yOfV: yB1O, ledgeH: 0.90, topH: 1.14, bars: 0, step: 3.0, wallDown: true });

  const yL2O = v => {
    const r = Math.max(1, Math.min(19, 19 - (v - (-12.33)) / 0.87));
    return 9.50 + ((r - 1) / 18) * (18.77 - 9.50);
  };
  addSolidBowl({ frame: F.OUT, u0: 37.95, u1: 197.57, vFrontFn: () => 4.05, vBackFn: sampleL2OBack, yOfV: yL2O, ground: false, soffitThick: 0.85, rearTopY: 24.1, step: 2.5 });
  addContinuousRail({ frame: F.OUT, u0: 37.95, u1: 197.57, vFrontFn: () => 4.05, yOfV: yL2O, ledgeH: 0.50, topH: 1.20, bars: 4, step: 3.0 });

  // ═══════════════════════════════════════════════════════════════════════════
  // B. 臺北大巨蛋標誌性建築構件（標竿、護網、休息區、天花肋樑、包廂、柱列、巨柱、字幕帶）
  // ═══════════════════════════════════════════════════════════════════════════

  // 1. 左右全壘打黃色標竿（[±72.39, -19.12]，高 20.65m）＋界內網翼框
  const WING_BARS = [4.09, 5.36, 8.42, 11.48, 14.54, 17.60, 20.63];
  for (const sgn of [1, -1]) {
    const px = sgn * 72.39, pz = -19.12;
    pushM(yellow, px, 10.325, pz, 0, 0.32, 20.65, 0.32);
    const wyaw = sgn > 0 ? Math.PI * 0.25 : -Math.PI * 0.25;
    const wx = px - sgn * 0.28, wz = pz - 0.28;
    const outerX = px - sgn * 0.54, outerZ = pz - 0.54;
    pushM(yellow, outerX, 12.36, outerZ, wyaw, 0.06, 16.54, 0.06);
    for (const by of WING_BARS) pushM(yellow, wx, by, wz, wyaw, 0.72, 0.08, 0.06);
    pushM(glass, wx, 12.36, wz, wyaw, 0.68, 16.4, 0.02);
  }

  // 2. B1 內野護網細柱（31 支，緊貼實測前緣曲線）＋小型場內喇叭＋張力鋼索＋極淡護網
  let prevPost = null;
  for (let i = 0; i < NET_POST_U.length; i++) {
    const u = NET_POST_U[i];
    const v = sampleB1IFront(u) + 0.12;
    const p = F.IN2.pose(u, v);
    pushM(darkMetal, p.x, 3.02, p.z, p.yaw, 0.075, 5.15, 0.075);
    if (i % 2 === 0) pushM(darkMetal, p.x + p.nx * 0.20, 5.15, p.z + p.nz * 0.20, p.yaw, 0.22, 0.58, 0.20);
    if (prevPost && Math.abs(u - prevPost.u) < 12) {
      const mx = (p.x + prevPost.x) / 2, mz = (p.z + prevPost.z) / 2;
      const segW = Math.hypot(p.x - prevPost.x, p.z - prevPost.z);
      const yaw = Math.atan2(p.nx + prevPost.nx, p.nz + prevPost.nz);
      pushM(darkMetal, mx, 5.58, mz, yaw, segW, 0.03, 0.03);
      pushM(netMesh, mx, 3.25, mz, yaw, segW, 4.60, 0.02);
    }
    prevPost = { u, x: p.x, z: p.z, nx: p.nx, nz: p.nz };
  }

  // 3. B1 休息區（108–110／116–118）前緣矮牆與 111／115 場地通道漸昇混凝土側牆
  for (const [u0, u1] of [[79.8, 128.0], [190.9, 239.9]]) {
    addStrip(soffit, F.IN2, u0, u1, 32.0, 0.78, 1.56, 0.34, 4.0);
    addStrip(ledge, F.IN2, u0, u1, 32.0, 1.58, 0.08, 0.38, 4.0);
    addStrip(darkMetal, F.IN2, u0, u1, 29.8, 0.32, 0.64, 4.2, 5.0);
  }
  for (const uSide of [128.05, 140.55, 178.85, 190.85]) {
    const steps = 6;
    for (let s = 0; s < steps; s++) {
      const f0 = s / steps, f1 = (s + 1) / steps;
      const vMid = 32.2 - ((f0 + f1) / 2) * 15.6;
      const h = 1.48 + ((f0 + f1) / 2) * 2.15;
      const p = F.IN2.pose(uSide, vMid);
      pushM(soffit, p.x, h / 2, p.z, p.yaw, 0.30, h, 15.6 / steps + 0.08);
    }
  }

  // 4. B1 後排 L2 懸挑天花板（y=10.60m）＋放射狀結構肋樑＋天花延遲喇叭
  addStrip(soffit, F.IN2, 14, 306, 6.2, 10.60, 0.28, 12.0, 5.5);
  for (let u = 16; u <= 304; u += 3.6) {
    const p = F.IN2.pose(u, 6.4);
    pushM(soffit, p.x, 10.22, p.z, p.yaw, 0.46, 0.48, 10.8);
  }
  for (let u = 22; u <= 298; u += 9.5) {
    const p = F.IN2.pose(u, 11.2);
    pushM(darkMetal, p.x, 9.92, p.z, p.yaw, 0.50, 0.45, 0.95);
  }

  // 5. L3 內野中央 VIP 包廂（S01–S18，IN u=113.4..206.1，y=21.95..26.40m）
  addStrip(concrete, F.IN, 113.4, 206.1, -6.8, 21.82, 0.34, 7.1, 5.0);
  addStrip(concrete, F.IN, 113.4, 206.1, -6.8, 26.42, 0.38, 7.1, 5.0);
  addStrip(concrete, F.IN, 113.4, 206.1, -3.28, 22.34, 0.68, 0.22, 4.5);
  addStrip(ledge, F.IN, 113.4, 206.1, -3.28, 22.72, 0.08, 0.26, 4.5);
  addStrip(rails, F.IN, 113.4, 206.1, -3.28, 22.98, 0.05, 0.05, 4.5);
  addStrip(glass, F.IN, 113.4, 206.1, -7.25, 24.15, 4.10, 0.08, 4.5);
  addStrip(darkMetal, F.IN, 113.4, 206.1, -10.3, 24.15, 4.30, 0.32, 5.5);
  addStrip(warmGlow, F.IN, 115.0, 204.5, -5.8, 26.18, 0.12, 0.38, 5.0);
  for (let i = 0; i <= 18; i++) {
    const u = 113.4 + ((206.1 - 113.4) * i) / 18;
    const p = F.IN.pose(u, -7.25);
    pushM(concrete, p.x, 24.15, p.z, p.yaw, 0.26, 4.25, 0.42);
    const pFront = F.IN.pose(u, -3.28);
    pushM(posts, pFront.x, 22.84, pFront.z, pFront.yaw, 0.04, 0.28, 0.04);
  }

  // 6. 外野 VIP 包廂廊道（S19–S34，OUT u=22..212.5）＋19 根結構柱與垂直鰭片
  addStrip(concrete, F.OUT, 22, 212.5, -12.6, 24.12, 0.72, 9.6, 6.0);
  addStrip(darkMetal, F.OUT, 38, 197.5, -17.4, 25.3, 12.2, 0.45, 7.0);
  addStrip(glass, F.OUT, 38, 197.5, -10.0, 25.8, 2.55, 0.08, 6.0);
  addStrip(concrete, F.OUT, 37, 191, -8.2, 29.35, 4.25, 0.65, 6.0);
  addStrip(ledge, F.OUT, 37, 191, -7.85, 31.42, 0.24, 0.78, 6.0);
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

  // 7. 左右外野轉角巨型結構巨柱（corners.blocks）與三壘外野高塔（towers[0]）
  for (const sgn of [1, -1]) {
    const aMid = sgn * (50.2 * Math.PI / 180);
    const rPier = 104.5;
    const cx = CENTER[0] + Math.sin(aMid) * rPier;
    const cz = CENTER[1] - Math.cos(aMid) * rPier;
    const yaw = Math.atan2(-Math.sin(aMid), Math.cos(aMid));
    pushM(concrete, cx, 18.60, cz, yaw, 19.5, 17.5, 2.2);
    pushM(ledge, cx - Math.sin(aMid) * 1.18, 18.35, cz + Math.cos(aMid) * 1.18, yaw, 20.0, 0.48, 0.55);
    pushM(ledge, cx - Math.sin(aMid) * 1.18, 23.85, cz + Math.cos(aMid) * 1.18, yaw, 20.0, 0.48, 0.55);
    pushM(darkMetal, cx, 31.10, cz, yaw, 14.2, 7.5, 1.4);
    for (const k of [-1, 1]) {
      const tx = Math.cos(aMid) * (k * 8.4), tz = Math.sin(aMid) * (k * 8.4);
      pushM(concrete, cx + tx, 31.10, cz + tz, yaw, 2.8, 7.5, 2.2);
    }
  }
  pushM(darkMetal, -71.39, 20.10, -46.25, Math.atan2(0.917, 0.4), 5.9, 19.3, 4.5);

  // 8. 環形 LED 字幕帶（L2I／L3／S01–S18 前緣，緊貼水泥前緣樑表面）
  addStrip(ribbon, F.IN2, 32.3, 287.0, 12.46, 11.25, 0.96, 0.14, 5.0);
  addStrip(ribbon, F.IN, 62.0, 110.0, 3.22, 20.68, 0.88, 0.14, 5.0);
  addStrip(ribbon, F.IN, 209.5, 257.5, 3.22, 20.68, 0.88, 0.14, 5.0);
  addStrip(ribbon, F.IN, 116.3, 203.4, -3.12, 22.34, 0.58, 0.12, 5.0);

  // 9. 外野全壘打緩衝牆（高 3.22m）＋黃色頂線（0.18m）＋中外野打者之眼（Batter's Eye）
  addStrip(greenPad, F.OUTB, 6, 230, 12.15, 1.61, 3.22, 0.36, 5.0);
  addStrip(yellow, F.OUTB, 6, 230, 12.15, 3.31, 0.18, 0.40, 5.0);
  addStrip(darkMetal, F.OUTB, 103, 133, 0.1, 8.9, 4.4, 0.42, 6.0);

  return {
    bowl: { pos: bPos, col: bCol, idx: bIdx },
    yellow, concrete, ledge, soffit, darkMetal, greenPad, rails, posts, glass, warmGlow, ribbon, netMesh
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

  // 1. 連續實心看台混凝土碗體（1 個 draw call 完整封合全館 9 層看台，雙面受光）
  const bowlGeo = new BufferGeometry();
  bowlGeo.setAttribute("position", new Float32BufferAttribute(g.bowl.pos, 3));
  bowlGeo.setAttribute("color", new Float32BufferAttribute(g.bowl.col, 3));
  bowlGeo.setIndex(g.bowl.idx);
  bowlGeo.computeVertexNormals();
  const bowlMesh = new Mesh(bowlGeo, applyWorldConcrete(new MeshStandardMaterial({ vertexColors: true, roughness: 0.88, metalness: 0.02, envMapIntensity: 0.78, side: DoubleSide }), { strength: 0.08 }));
  bowlMesh.raycast = noRay;
  bowlMesh.frustumCulled = false;
  scene.add(bowlMesh);

  const box = new BoxGeometry(1, 1, 1);
  const aoBox = new BoxGeometry(1, 1, 1);
  const aoPos = aoBox.attributes.position;
  const aoCol = new Float32Array(aoPos.count * 3);
  for (let i = 0; i < aoPos.count; i++) {
    const k = aoPos.getY(i) > 0 ? 1.10 : 0.50;
    aoCol[i * 3] = aoCol[i * 3 + 1] = aoCol[i * 3 + 2] = k;
  }
  aoBox.setAttribute("color", new BufferAttribute(aoCol, 3));
  const aoMat = applyWorldConcrete(new MeshStandardMaterial({ vertexColors: true, roughness: 0.84, metalness: 0.04, envMapIntensity: 0.82 }), { strength: 0.12 });

  const meshes = [
    // 受光不透明建築主體（1 個 draw call）
    makeColoredInstanced(aoBox, aoMat, [
      ["#d4cec0", g.concrete],
      ["#ebe7de", g.ledge],
      ["#6d7178", g.soffit],
      ["#32363e", g.darkMetal],
      ["#24362b", g.greenPad]
    ]),
    // 全層無縫金屬欄杆與立柱（1 個 draw call）
    makeColoredInstanced(aoBox, aoMat, [
      ["#a8adb8", g.rails],
      ["#7e8490", g.posts]
    ], LAYER_DETAIL),
    // 全壘打黃色標竿與黃線
    makeInstanced(box, new MeshLambertMaterial({ color: "#f2c21a", emissive: "#523e04", emissiveIntensity: 0.28 }), g.yellow),
    // 環形 LED 字幕帶
    makeInstanced(box, new MeshBasicMaterial({ color: "#5e1c26" }), g.ribbon),
    // 包廂暖色照明燈條
    makeInstanced(box, new MeshBasicMaterial({ color: "#ffe3b8", transparent: true, opacity: 0.65 }), g.warmGlow, LAYER_DETAIL),
    // 全景深色玻璃（包廂窗＋標竿翼網，改低粗糙 PBR 接住 PMREM 反光）
    makeInstanced(box, new MeshStandardMaterial({ color: "#1c2a3d", roughness: 0.14, metalness: 0.18, transparent: true, opacity: 0.54, depthWrite: false, side: DoubleSide, envMapIntensity: 1.1 }), g.glass, LAYER_DETAIL),
    // B1 內野極淡安全護網
    makeInstanced(box, new MeshBasicMaterial({ color: "#14181e", transparent: true, opacity: 0.08, depthWrite: false, side: DoubleSide }), g.netMesh, LAYER_DETAIL)
  ];
  for (const m of meshes) if (m) scene.add(m);
  return [bowlMesh, ...meshes];
}
