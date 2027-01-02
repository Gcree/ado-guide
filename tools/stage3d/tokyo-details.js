// 東京巨蛋（東京ドーム）專屬建築細節模組（對應 2022–2023 大規模改修後實景）：
//   1. 左右 20m 黃色全壘打標竿（ファウルポール，位於兩翼 100m 界外線交點）＋ 界外側半透明黃色判球網翼
//   2. 4.24m 深綠緩衝外野全壘打牆（外野フェンス，4.0m 綠墊＋上方黃色全壘打頂線）＋ 中外野霧黑打者視覺牆（バックスクリーン，銜接 1,050㎡ 主螢幕下緣）
//   3. 本壘後方 BAL 層（C48–C50 缺口）VIP 玻璃包廂＋暖白室內微光＋窗框立柱，以及全圈 BAL 層白灰混凝土外緣飾帶
//   4. 2F 看台（D01–D51）懸挑前緣白灰連續飾帶＋外圍支撐膜結構屋頂環牆的 24 根結構柱
//   5. 1F 一三壘兩側選手休息區低矮頂棚與護網細柱
// 座標系同 venues/tokyo-dome.js：原點球場中心（本壘 [0, 53.5]、中外野 -z、一壘 +x），全數以 InstancedMesh 批次繪製。
import {
  BoxGeometry, CylinderGeometry, DoubleSide, InstancedMesh,
  MeshBasicMaterial, MeshStandardMaterial, Object3D
} from "three";

const LAYER_DETAIL = 4;
const noRay = () => {};
const H = [0, 53.5];
const FOUL = 100;
const CF = 122;
const S2 = Math.SQRT1_2;

// 精準重現 venues/tokyo-dome.js 的全壘打牆圓弧（兩翼 100m、中堅 122m 三點定圓）
function outfieldArc() {
  const p = FOUL * S2;
  const k = (p * p + p * p - CF * CF) / (2 * (p - CF));
  const r = CF - k;
  const cz = H[1] - (CF - r);
  const lf = [-p, H[1] - p];
  const rf = [p, H[1] - p];
  const aL = Math.atan2(lf[1] - cz, lf[0]);
  const aR = Math.atan2(rf[1] - cz, rf[0]);
  return { r, cx: 0, cz, lf, rf, aL, aR };
}

const dummy = new Object3D();
function pushBox(list, x, y, z, yaw, sx, sy, sz, pitch = 0) {
  dummy.position.set(x, y, z);
  dummy.rotation.set(pitch, yaw, 0, "YXZ");
  dummy.scale.set(sx, sy, sz);
  dummy.updateMatrix();
  list.push(dummy.matrix.clone());
}

// 計算看台往外延伸的單位法線（同 shared/venue.js outward）
function outward(part) {
  const [dx, dz] = part.dir;
  const a = [dz, -dx];
  return a[0] * part.c[0] + a[1] * part.c[1] >= 0 ? a : [-dz, dx];
}

// 由看台區塊（venue.blocks）計算各區第 1 排前緣中心點、朝內法線與寬度，用來對齊 2F 飾帶、BAL 包廂與休息區
function frontEdgePoints(venue, prefix, filterFn) {
  const list = [];
  for (const b of venue.blocks || []) {
    if (!b.id || !b.id.startsWith(prefix)) continue;
    if (filterFn && !filterFn(b)) continue;
    const part = b.parts && b.parts[0];
    if (!part || !part.bands || !part.bands.length) continue;
    const band = part.bands[0];
    const [nx, nz] = outward(part);
    const d = band.d0 || 0;
    const mx = part.c[0] + nx * d;
    const mz = part.c[1] + nz * d;
    const [lo, hi] = part.slots;
    const w = (hi - lo + 1) * (part.pitch || 0.55);
    // 朝場內單位法線 (-nx, -nz) 對應 BoxGeometry 本地 +Z，本地 +X 沿排寬 w
    const yaw = Math.atan2(-nx, -nz);
    list.push({ id: b.id, x: mx, y: band.y0, z: mz, nx, nz, w, yaw });
  }
  return list;
}

// 收集所有東京巨蛋專屬建築細節矩陣（供 3D 繪製與 arch.test.mjs 視線／碰撞驗證共用）
export function collectTokyoDetails(venue) {
  const out = {
    greenPad: [],      // 外野 4.0m 深綠緩衝牆
    yellow: [],        // 黃色全壘打頂線＋左右 20m 全壘打標竿主桿
    poleWing: [],      // 標竿界外側半透明黃色判球網翼
    backscreen: [],    // 中外野霧黑打者視覺牆（銜接 1,050㎡ 主螢幕下緣）
    fascia: [],        // BAL 與 2F 標誌性白灰混凝土弧形外緣飾帶
    suiteFrame: [],    // 本壘後方 VIP 包廂上下樑與窗框立柱
    suiteGlass: [],    // 本壘後方 VIP 包廂暗色玻璃窗面
    suiteGlow: [],     // 本壘後方 VIP 包廂暖色微光燈帶
    concrete: [],      // 1F 一三壘休息區頂棚與外圍 24 根環形結構柱
    netPosts: []       // 一三壘內野護網細柱
  };

  const arc = outfieldArc();

  // ── 1. 外野 4.24m 深綠緩衝全壘打牆＋上方亮黃全壘打線（沿 R_FENCE + 0.55m 圓弧，兩翼收在標竿內側避開 A03／A47 邊角視線）──
  const rWall = arc.r + 0.55;
  const wallSegs = 44;
  // aL 約 -161.3°（左外野標竿）經 -90°（中外野）到 aR 約 -18.7°（右外野標竿），兩翼各內縮 0.035 rad 接軌標竿基座並避開 A03／A47 邊角視線
  const a0 = arc.aL + 0.035, a1 = arc.aR - 0.035;
  const dAng = a1 - a0;
  const segLen = (Math.abs(dAng) * rWall) / wallSegs + 0.14;
  for (let i = 0; i < wallSegs; i++) {
    const a = a0 + ((i + 0.5) / wallSegs) * dAng;
    const x = arc.cx + rWall * Math.cos(a);
    const z = arc.cz + rWall * Math.sin(a);
    // 牆面法線朝向場內（圓心），切線沿圓弧
    const nx = -Math.cos(a), nz = -Math.sin(a);
    const yaw = Math.atan2(nx, nz);
    const isCenter = Math.abs(x) < 12.2 && z < -64;
    if (isCenter) {
      // 中外野バックスクリーン：霧黑吸光面，向上銜接主螢幕下段（y0 = 8.6m）
      pushBox(out.backscreen, x - nx * 0.45, 4.3, z - nz * 0.45, yaw, segLen, 8.6, 0.55);
      pushBox(out.yellow, x, 3.92, z, yaw, segLen, 0.14, 0.14);
    } else {
      // 4.0m 深綠緩衝牆（略收至 3.84m 避開 F01–F20 第 1 排視線）＋亮黃全壘打頂線
      pushBox(out.greenPad, x, 1.92, z, yaw, segLen, 3.84, 0.36);
      pushBox(out.yellow, x, 3.90, z, yaw, segLen, 0.14, 0.14);
    }
  }

  // ── 2. 左右兩翼 20m 黃色全壘打標竿（ファウルポール）＋ 界外判球網翼 ──
  for (const sgn of [-1, 1]) {
    const px = sgn * FOUL * S2;
    const pz = H[1] - FOUL * S2;
    // 主桿直立於全壘打牆邊緣（y = 0..20m）
    pushBox(out.yellow, px, 10.0, pz, 0, 0.34, 20.0, 0.34);
    // 界外側黃色網翼（朝界內方向延伸約 1.05m，便於從看台辨識界內外）
    const wingYaw = sgn > 0 ? Math.PI * 0.25 : -Math.PI * 0.25;
    pushBox(out.poleWing, px - sgn * 0.42, 12.0, pz + 0.42, wingYaw, 1.05, 15.6, 0.06);
  }

  // ── 3. 本壘後方 BAL 層 VIP 玻璃包廂（補齊 C48–C50 之間缺口）──
  const c48 = frontEdgePoints(venue, "C", b => b.id === "C48")[0];
  const c50 = frontEdgePoints(venue, "C", b => b.id === "C50")[0];
  if (c48 && c50) {
    // 以 [0, 38] 為圓心沿 C48–C50 平滑銜接，兩端各退 0.045 rad 讓出 C48／C50 座位視線淨空
    const scZ = 38.0;
    const rSuite = Math.hypot(c48.x, c48.z - scZ) + 0.45;
    const aStart = Math.atan2(c48.z - scZ, c48.x) + 0.045;
    const aEnd = Math.atan2(c50.z - scZ, c50.x) - 0.045;
    const suiteBays = 16;
    const arcStep = (aEnd - aStart) / suiteBays;
    const bayW = Math.abs(arcStep) * rSuite + 0.16;
    for (let i = 0; i < suiteBays; i++) {
      const a = aStart + (i + 0.5) * arcStep;
      const sx = rSuite * Math.cos(a);
      const sz = scZ + rSuite * Math.sin(a);
      const nx = -Math.cos(a), nz = -Math.sin(a);
      const yaw = Math.atan2(nx, nz);
      // 下緣混凝土陽台飾帶（與 C 區前緣齊平 y = 13.4..14.3m）
      pushBox(out.fascia, sx, 13.85, sz, yaw, bayW, 0.90, 0.42);
      // 上緣屋簷收邊樑（y = 17.30m）
      pushBox(out.suiteFrame, sx, 17.30, sz, yaw, bayW, 0.34, 0.58);
      // 包廂深色玻璃帷幕面（略往內退 0.18m）
      pushBox(out.suiteGlass, sx - nx * 0.18, 15.72, sz - nz * 0.18, yaw, bayW - 0.14, 2.82, 0.12);
      // 包廂室內暖色燈帶（往內退 0.55m，開演時形成柔和的場館貴賓席層次）
      pushBox(out.suiteGlow, sx - nx * 0.55, 16.55, sz - nz * 0.55, yaw, bayW * 0.72, 0.42, 0.10);
      // 垂直金屬隔間立柱（只在區間內側畫，不突出到 C48／C50 視線）
      if (i > 0) {
        const aEdge = aStart + i * arcStep;
        const ex = rSuite * Math.cos(aEdge), ez = scZ + rSuite * Math.sin(aEdge);
        pushBox(out.suiteFrame, ex - nx * 0.14, 15.72, ez - nz * 0.14, yaw, 0.22, 3.0, 0.32);
      }
    }
  }

  // ── 4. BAL 層（C01–C97）與 2F 層（D01–D51）連續白灰混凝土外緣飾帶 ──
  const cPts = frontEdgePoints(venue, "C");
  for (const p of cPts) {
    // 飾帶貼合在每區第 1 排下方（y = 13.42..14.22m），絕不遮擋任何座位視線
    pushBox(out.fascia, p.x, p.y - 0.48, p.z, p.yaw, p.w + 0.35, 0.86, 0.36);
  }
  const dPts = frontEdgePoints(venue, "D");
  for (const p of dPts) {
    // 2F 前緣標誌性白灰飾帶（y = 17.24..17.84m，嚴格高於 BAL 末排站立眼高 17.45m 往籠子的視線）
    pushBox(out.fascia, p.x, p.y - 0.31, p.z, p.yaw, p.w + 0.40, 0.60, 0.38);
  }

  // ── 5. 1F 兩側休息區低矮頂棚（A15–A22 一壘側、A28–A35 三壘側）＋ 護網細柱 ──
  const aPts = frontEdgePoints(venue, "A");
  for (const p of aPts) {
    const k = Number(p.id.slice(1));
    const ix = -p.nx, iz = -p.nz;
    // 一三壘休息區位置（A15–A22 與 A28–A35 前緣，高度 1.04m 低於第 4 排坐眼 2.14m）
    if ((k >= 15 && k <= 22) || (k >= 28 && k <= 35)) {
      pushBox(out.concrete, p.x + ix * 1.45, 0.52, p.z + iz * 1.45, p.yaw, p.w + 0.15, 1.04, 2.2);
    }
    // 一三壘內野護網細柱（極細 7cm 柱身，不遮視線，營造東京巨蛋棒球場實感）
    if ((k >= 7 && k <= 21 && k % 2 === 1) || (k >= 29 && k <= 43 && k % 2 === 1)) {
      pushBox(out.netPosts, p.x + ix * 0.35, p.y + 2.4, p.z + iz * 0.35, p.yaw, 0.07, 5.2, 0.07);
    }
  }

  // ── 6. 巨蛋外周 24 根結構柱（支撐薄膜屋頂邊緣環樑，位於 r = 119.8m 牆面內側，遠離所有座位）──
  const plan = venue.shell && venue.shell.plan;
  if (plan && plan.r) {
    const cx = plan.center ? plan.center[0] : 0;
    const cz = plan.center ? plan.center[1] : 8.5;
    const rCol = plan.r - 1.0;
    const colN = 24;
    for (let i = 0; i < colN; i++) {
      const a = (i / colN) * Math.PI * 2;
      const x = cx + rCol * Math.cos(a);
      const z = cz + rCol * Math.sin(a);
      const yaw = Math.atan2(-Math.cos(a), -Math.sin(a));
      pushBox(out.concrete, x, 27.5, z, yaw, 0.95, 22.0, 0.95);
    }
  }

  return out;
}

function makeInstanced(geo, mat, mats, layer) {
  if (!mats || !mats.length) return null;
  const m = new InstancedMesh(geo, mat, mats.length);
  for (let i = 0; i < mats.length; i++) m.setMatrixAt(i, mats[i]);
  m.instanceMatrix.needsUpdate = true;
  m.raycast = noRay;
  if (layer != null) m.layers.set(layer);
  return m;
}

export function buildTokyoDetails({ scene, venue }) {
  const g = collectTokyoDetails(venue);
  const box = new BoxGeometry(1, 1, 1);
  const batches = [
    [box, new MeshStandardMaterial({ color: "#173c2a", roughness: 0.78, metalness: 0.02, envMapIntensity: 0.6 }), g.greenPad, null],
    [box, new MeshStandardMaterial({ color: "#151923", roughness: 0.90, metalness: 0.04, envMapIntensity: 0.5 }), g.backscreen, null],
    [box, new MeshBasicMaterial({ color: "#f6cf33" }), g.yellow, null],
    [box, new MeshBasicMaterial({ color: "#f6cf33", transparent: true, opacity: 0.34, side: DoubleSide, depthWrite: false }), g.poleWing, LAYER_DETAIL],
    [box, new MeshStandardMaterial({ color: "#8c93a0", roughness: 0.84, metalness: 0.04, envMapIntensity: 0.8 }), g.fascia, null],
    [box, new MeshStandardMaterial({ color: "#3b414d", roughness: 0.48, metalness: 0.48, envMapIntensity: 0.85 }), g.suiteFrame, LAYER_DETAIL],
    [box, new MeshStandardMaterial({ color: "#7aa4cc", roughness: 0.12, metalness: 0.15, transparent: true, opacity: 0.28, depthWrite: false, envMapIntensity: 1.1 }), g.suiteGlass, LAYER_DETAIL],
    [box, new MeshBasicMaterial({ color: "#f6cf94", transparent: true, opacity: 0.42 }), g.suiteGlow, LAYER_DETAIL],
    [box, new MeshStandardMaterial({ color: "#525864", roughness: 0.86, metalness: 0.02, envMapIntensity: 0.8 }), g.concrete, LAYER_DETAIL],
    [box, new MeshStandardMaterial({ color: "#222730", roughness: 0.46, metalness: 0.55, envMapIntensity: 0.85 }), g.netPosts, LAYER_DETAIL]
  ];
  for (const [geo, mat, mats, layer] of batches) {
    const m = makeInstanced(geo, mat, mats, layer);
    if (m) scene.add(m);
  }
  return g;
}
