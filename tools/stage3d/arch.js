// 3D 場館建築細節（共用，套用於所有場館）：
//   前排玻璃＋金屬扶手欄杆、淡灰混凝土樓板前緣樑（Fascia）與低層看台落地裙牆、下層封實背陰通道牆＋混凝土壁柱、
//   看台兩端實心收邊側牆（Side Caps）、室內場館低層環形角牆封閉、
//   雙踏階混凝土區間與區內走道樓梯＋微亮安全條、後段進場通道門洞（Vomitory）與轉播室、
//   舞台燈架與曲線吊掛音響（Line Array）、大型露天體育場外圈結構柱與環形屋頂棚架（ceilingGroup，尺寸讀 venue.shell.canopy）、
//   以及場內延遲音響塔（Delay Towers）與控台（FOH）。室內場館的屋頂、鋼構、頂棚燈在 shell.js。
// 所有物件建立前都會用空間網格（seatClear）檢查是否碰觸任何座位，確保不穿模、不卡在座位上；
// 全部用 InstancedMesh 批次繪製且關閉 raycast，確保不吃掉座位點擊事件、極少 draw call。
import {
  BoxGeometry, PlaneGeometry, Group, InstancedMesh, Matrix4,
  MeshStandardMaterial, MeshBasicMaterial, FrontSide, Color, BufferAttribute
} from "three";
import { applyWorldConcrete } from "./fx/triplanar.js";
import { roofY as calcRoofY } from "./roof.js";
import { collectBowl } from "./bowl.js";
import { buildTaipeiDetails } from "./taipei-details.js";
import { buildTokyoDetails } from "./tokyo-details.js";
import { buildKyoceraDetails } from "./kyocera-details.js";
import { buildNtsuDetails } from "./ntsu-details.js";
import { buildNissanDetails } from "./nissan-details.js";
import { buildAriakeDetails, buildAsueDetails, buildNagoyaDetails } from "./tour2027-details.js";

const noRay = () => {};

function makeInstanced(geo, mat, mats, layer = 0) {
  if (!mats.length) return null;
  const mesh = new InstancedMesh(geo, mat, mats.length);
  mesh.raycast = noRay;
  for (let i = 0; i < mats.length; i++) mesh.setMatrixAt(i, mats[i]);
  mesh.instanceMatrix.needsUpdate = true;
  mesh.layers.set(layer);
  return mesh;
}

// 同材質、不同顏色的批次合成一個 InstancedMesh（一次 draw call），顏色寫在 instanceColor
// entries：[[hexColor, matrices], ...]
function makeColoredInstanced(geo, mat, entries, layer = 0) {
  const total = entries.reduce((n, [, mats]) => n + mats.length, 0);
  if (!total) return null;
  const mesh = new InstancedMesh(geo, mat, total);
  mesh.raycast = noRay;
  const color = new Color();
  let i = 0;
  for (const [hex, mats] of entries) {
    color.set(hex);
    for (const m of mats) {
      mesh.setMatrixAt(i, m);
      mesh.setColorAt(i++, color);
    }
  }
  mesh.instanceMatrix.needsUpdate = true;
  if (mesh.instanceColor) mesh.instanceColor.needsUpdate = true;
  mesh.layers.set(layer);
  return mesh;
}

function getFloorPoly(venue) {
  const f = venue.floor || { w: 54, d: 76, chamfer: 0 };
  if (f.shape && f.shape.length >= 3) return f.shape;
  const hw = f.w / 2, hd = f.d / 2, ch = f.chamfer || 0;
  if (ch > 0.1) {
    return [
      [-hw + ch, -hd], [hw - ch, -hd],
      [hw, -hd + ch], [hw, hd - ch],
      [hw - ch, hd], [-hw + ch, hd],
      [-hw, hd - ch], [-hw, -hd + ch]
    ];
  }
  return [[-hw, -hd], [hw, -hd], [hw, hd], [-hw, hd]];
}

// 背陰牆的視線檢查：有賣的座位（坐 1.15m、站 1.55m）看籠子和主螢幕的視線不能被牆擋到。
// 每個目標先把座位照方位角分格，一面牆只看它張開的那個角度裡、比牆遠的座位（日產 6.4 萬席也只多幾毫秒）。
// 回傳函式 (cx, cz, yaw, halfW, halfD, yb, yTop, minH) → 不擋視線的最低牆底（每次抬 0.5m，最高到 yTop - minH），抬了還是擋就回傳 null。
const EYES = [1.15, 1.55];
const SIGHT_BINS = 1440;
function makeSightCheck({ venue, prod, seats, zStage }) {
  if (!prod || !zStage) return (cx, cz, yaw, halfW, halfD, yb) => yb;
  const lay = (prod.venues && prod.venues[venue.id]) || {};
  const behind = new Set(lay.behind || []);
  const points = [];
  const cg = prod.cage;
  if (cg) points.push([cg.at[0], cg.at[1] + 1.5, zStage(cg.at[2])]);
  // 主螢幕：場館配置可以蓋掉位置（跟 shared/venue.js 的 screens 一樣）
  const main = (Array.isArray(prod.screens) ? prod.screens : []).find(sc => sc.feed === "penlight");
  const at = main ? ((lay.screens && lay.screens[main.id]) || {}).at || main.at : [0, 10, 1];
  points.push([at[0], at[1], zStage(at[2])]);

  const sold = behind.size ? seats.filter(s => !behind.has(s.block)) : seats;
  const n = sold.length, TAU = Math.PI * 2;
  const binOf = a => Math.min(SIGHT_BINS - 1, Math.floor(((a + Math.PI) / TAU) * SIGHT_BINS));
  // 計數排序並壓平為 TypedArray（連續記憶體＋每格 minY／maxY 剪枝，大場館視線檢查快 2–3 倍）
  const targets = points.map(([x, y, z]) => {
    const bins = new Uint16Array(n), start = new Uint32Array(SIGHT_BINS + 1);
    for (let i = 0; i < n; i++) start[(bins[i] = binOf(Math.atan2(sold[i].x - x, sold[i].z - z))) + 1]++;
    for (let b = 0; b < SIGHT_BINS; b++) start[b + 1] += start[b];
    const fill = start.slice();
    const xs = new Float32Array(n), ys = new Float32Array(n), zs = new Float32Array(n);
    const binMinY = new Float32Array(SIGHT_BINS), binMaxY = new Float32Array(SIGHT_BINS);
    binMinY.fill(Infinity); binMaxY.fill(-Infinity);
    for (let i = 0; i < n; i++) {
      const b = bins[i], p = fill[b]++, s = sold[i];
      xs[p] = s.x; ys[p] = s.y; zs[p] = s.z;
      if (s.y < binMinY[b]) binMinY[b] = s.y;
      if (s.y > binMaxY[b]) binMaxY[b] = s.y;
    }
    return { x, y, z, start, xs, ys, zs, binMinY, binMaxY };
  });

  return (cx, cz, yaw, halfW, halfD, yb, yTop, minH = 1.2) => {
    const ax = Math.cos(yaw), az = -Math.sin(yaw), nx = Math.sin(yaw), nz = Math.cos(yaw);
    const maxYb = yTop - minH;
    const w = halfW + 0.02, d = halfD + 0.02;
    let need = yb;
    for (let ti = 0; ti < targets.length; ti++) {
      const t = targets[ti], tx = t.x, ty = t.y, tz = t.z;
      // 目標在牆的座標系裡的位置（u 沿牆、v 朝場內）
      const tu = (tx - cx) * ax + (tz - cz) * az, tv = (tx - cx) * nx + (tz - cz) * nz;
      // 四個角張開的角度範圍（以牆中心的方位為準，避免跨過 ±180°）
      const mid = Math.atan2(cx - tx, cz - tz);
      let lo = 0, hi = 0;
      for (let si = -1; si <= 1; si += 2) for (let sj = -1; sj <= 1; sj += 2) {
        const su = si * w, sv = sj * d;
        let a = Math.atan2(cx + ax * su + nx * sv - tx, cz + az * su + nz * sv - tz) - mid;
        if (a > Math.PI) a -= TAU; else if (a < -Math.PI) a += TAU;
        if (a < lo) lo = a;
        if (a > hi) hi = a;
      }
      const b0 = Math.floor(((mid + lo + Math.PI) / TAU) * SIGHT_BINS), b1 = Math.floor(((mid + hi + Math.PI) / TAU) * SIGHT_BINS);
      const { start, xs, ys, zs, binMinY, binMaxY } = t;
      for (let b = b0; b <= b1; b++) {
        const bin = ((b % SIGHT_BINS) + SIGHT_BINS) % SIGHT_BINS;
        const s0 = start[bin], s1 = start[bin + 1];
        if (s0 === s1) continue;
        if (ty > yTop && binMinY[bin] + 1.15 > yTop) continue;
        if (ty < need && binMaxY[bin] + 1.55 < need) continue;
        for (let k = s0; k < s1; k++) {
          const sy = ys[k];
          if (ty > yTop && sy + 1.15 > yTop) continue;
          if (ty < need && sy + 1.55 < need) continue;
          // 視線（目標 → 座位）和牆的平面範圍相交的那一段 [k0, k1]
          const du = (xs[k] - cx) * ax + (zs[k] - cz) * az - tu, dv = (xs[k] - cx) * nx + (zs[k] - cz) * nz - tv;
          let k0 = 0, k1 = 1;
          if (Math.abs(du) > 1e-9) {
            const p = (-w - tu) / du, q = (w - tu) / du;
            if (p < q) { if (p > k0) k0 = p; if (q < k1) k1 = q; }
            else { if (q > k0) k0 = q; if (p < k1) k1 = p; }
          } else if (Math.abs(tu) > w) continue;
          if (k0 > k1) continue;
          if (Math.abs(dv) > 1e-9) {
            const p = (-d - tv) / dv, q = (d - tv) / dv;
            if (p < q) { if (p > k0) k0 = p; if (q < k1) k1 = q; }
            else { if (q > k0) k0 = q; if (p < k1) k1 = p; }
          } else if (Math.abs(tv) > d) continue;
          if (k0 > k1) continue;
          for (let ei = 0; ei < 2; ei++) {
            const dy = sy + EYES[ei] - ty, ya = ty + dy * k0, yc = ty + dy * k1;
            const yLo = ya < yc ? ya : yc, yHi = ya > yc ? ya : yc;
            // 從牆頂上方或目前的牆底下面過去就沒擋到；不然牆底要抬到視線上面
            if (yLo > yTop || yHi < need) continue;
            need += (Math.floor((yHi - need) * 2) + 1) * 0.5;
            if (need > maxYb) return null;
          }
        }
      }
    }
    return need;
  };
}

export function collectVenueArch({ venue, prod, seats, zStage, big, bowl = null }) {
  const cell = 2;
  const gridKey = (gx, gz) => gx * 65536 + gz;   // 數字鍵比字串鍵快，八萬席的場館差很多
  const grid = new Map();
  const standByBlock = new Map();
  let maxStandY = 0;
  let minStandY = Infinity;
  let floorMinZ = Infinity, floorMaxZ = -Infinity, hasFloor = false;
  const floorXs = new Set(), floorZs = new Set();

  for (let i = 0; i < seats.length; i++) {
    const s = seats[i];
    const gk = gridKey(Math.floor(s.x / cell), Math.floor(s.z / cell));
    let bucket = grid.get(gk);
    if (!bucket) {
      bucket = { list: [s], minY: s.y, maxY: s.y };
      grid.set(gk, bucket);
    } else {
      bucket.list.push(s);
      if (s.y < bucket.minY) bucket.minY = s.y;
      if (s.y > bucket.maxY) bucket.maxY = s.y;
    }

    if (s.kind === "floor") {
      hasFloor = true;
      if (s.z < floorMinZ) floorMinZ = s.z;
      if (s.z > floorMaxZ) floorMaxZ = s.z;
      floorXs.add(Math.round(s.x * 10) / 10);
      floorZs.add(Math.round(s.z * 10) / 10);
      continue;
    }
    if (s.y > maxStandY) maxStandY = s.y;
    if (s.y < minStandY) minStandY = s.y;

    let byYaw = standByBlock.get(s.block);
    if (!byYaw) { byYaw = new Map(); standByBlock.set(s.block, byYaw); }
    const yk = Math.round(s.yaw * 100);
    let byRow = byYaw.get(yk);
    if (!byRow) { byRow = new Map(); byYaw.set(yk, byRow); }
    let r = byRow.get(s.row);
    if (!r) {
      const yaw = s.yaw, ax = Math.cos(yaw), az = -Math.sin(yaw);
      r = { rowNum: s.row, y: s.y, yaw, ax, az, nx: Math.sin(yaw), nz: Math.cos(yaw), ts: [], sx: 0, sz: 0, n: 0 };
      byRow.set(s.row, r);
    }
    const t = s.x * r.ax + s.z * r.az;
    r.ts.push(t);
    r.sx += s.x;
    r.sz += s.z;
    r.n++;
  }

  // 檢查軸對齊／旋轉方塊是否碰到任何座位（含椅身 ±0.23m × ±0.22m、座位地板往上 2.1m：坐著或站著的人都不能卡進方塊，
  //   鏡頭在座位地板上 1.15m（坐）／1.55m（站），只留椅子高度的話眼睛會落在牆裡面）
  function seatClear(cx, cz, yaw, halfW, halfD, yMin, yMax) {
    const ax = Math.cos(yaw), az = -Math.sin(yaw), nx = Math.sin(yaw), nz = Math.cos(yaw);
    const hwP = halfW + 0.23, hdP = halfD + 0.22;
    const ex = Math.abs(ax) * hwP + Math.abs(nx) * hdP + 0.05;
    const ez = Math.abs(az) * hwP + Math.abs(nz) * hdP + 0.05;
    const x0 = Math.floor((cx - ex) / cell), x1 = Math.floor((cx + ex) / cell);
    const z0 = Math.floor((cz - ez) / cell), z1 = Math.floor((cz + ez) / cell);
    for (let gx = x0; gx <= x1; gx++) {
      for (let gz = z0; gz <= z1; gz++) {
        const b = grid.get(gridKey(gx, gz));
        if (!b || b.maxY + 2.1 <= yMin || b.minY >= yMax) continue;
        const list = b.list;
        for (let i = 0; i < list.length; i++) {
          const s = list[i];
          if (s.y + 2.1 <= yMin || s.y >= yMax) continue;
          const dx = s.x - cx, dz = s.z - cz;
          const u = dx * ax + dz * az, v = dx * nx + dz * nz;
          if (Math.abs(u) < hwP && Math.abs(v) < hdP) return false;
        }
      }
    }
    return true;
  }

  const sightYBot = makeSightCheck({ venue, prod, seats, zStage });

  // 沿著該排右側邊緣測量到相鄰區第一張椅子的淨寬（避免樓梯插到隔壁區座位上）
  function measureStairGap(r) {
    const eX = r.px + r.ax * (r.t1 - r.mid + 0.23);
    const eZ = r.pz + r.az * (r.t1 - r.mid + 0.23);
    const probeX = eX + r.ax * 0.6, probeZ = eZ + r.az * 0.6;
    const gx0 = Math.floor((probeX - 1.6) / cell), gx1 = Math.floor((probeX + 1.6) / cell);
    const gz0 = Math.floor((probeZ - 1.6) / cell), gz1 = Math.floor((probeZ + 1.6) / cell);
    let minNext = 0.85;
    for (let gx = gx0; gx <= gx1; gx++) {
      for (let gz = gz0; gz <= gz1; gz++) {
        const b = grid.get(gridKey(gx, gz));
        if (!b || b.maxY < r.y - 0.8 || b.minY > r.y + 0.8) continue;
        const list = b.list;
        for (let i = 0; i < list.length; i++) {
          const s = list[i];
          if (Math.abs(s.y - r.y) > 0.8) continue;
          const dx = s.x - eX, dz = s.z - eZ;
          const u = dx * r.ax + dz * r.az, v = dx * r.nx + dz * r.nz;
          if (u > 0.05 && Math.abs(v) < 0.65) {
            const avail = u - 0.23;
            if (avail < minNext) minNext = avail;
          }
        }
      }
    }
    return { eX, eZ, gap: Math.max(0, minNext) };
  }

  const parts = [];
  for (const byYaw of standByBlock.values()) for (const byRow of byYaw.values()) {
    const rows = [];
    for (const r of byRow.values()) {
      r.ts.sort((a, b) => a - b);
      const t0 = r.ts[0], t1 = r.ts[r.ts.length - 1];
      const cx = r.sx / r.n, cz = r.sz / r.n, tc = cx * r.ax + cz * r.az, mid = (t0 + t1) / 2;
      rows.push({
        rowNum: r.rowNum, y: r.y, yaw: r.yaw, ax: r.ax, az: r.az, nx: r.nx, nz: r.nz,
        ts: r.ts, t0, t1, tc, mid, width: t1 - t0,
        px: cx + r.ax * (mid - tc), pz: cz + r.az * (mid - tc)
      });
    }
    rows.sort((a, b) => a.y - b.y);
    if (rows.length) {
      let partT0 = Infinity, partT1 = -Infinity;
      for (const r of rows) {
        if (r.t0 < partT0) partT0 = r.t0;
        if (r.t1 > partT1) partT1 = r.t1;
      }
      parts.push({ rows, partT0, partT1, partMid: (partT0 + partT1) / 2, partW: partT1 - partT0 });
    }
  }

  // 直接組合 YXZ 旋轉＋縮放＋平移矩陣，省去每塊 1 萬次以上的 Euler→Quaternion→Matrix4 物件配置
  const pushM = (arr, x, y, z, yaw, sx, sy, sz, rx = 0) => {
    const cy = Math.cos(yaw), syw = Math.sin(yaw);
    const m = new Matrix4();
    if (rx === 0) {
      m.set(
        cy * sx, 0, syw * sz, x,
        0, sy, 0, y,
        -syw * sx, 0, cy * sz, z,
        0, 0, 0, 1
      );
    } else {
      const cx = Math.cos(rx), sxr = Math.sin(rx);
      m.set(
        cy * sx, syw * sxr * sy, syw * cx * sz, x,
        0, cx * sy, -sxr * sz, y,
        -syw * sx, cy * sxr * sy, cy * cx * sz, z,
        0, 0, 0, 1
      );
    }
    arr.push(m);
  };

  const parapets = [], fascia = [], glassPanels = [], rails = [], posts = [];
  const underWalls = [], pilasters = [], sideCaps = [], concourses = [], rearWalls = [];
  const stairs = [], strips = [];
  const vomTunnels = [], vomHeaders = [], vomSigns = [];
  const cols = [], trusses = [], canopies = [], canopyLips = [];
  const darkMetal = [], spkBoxes = [], beacons = [], fohParts = [], fohGlow = [];
  const stageRig = [];

  const shell = venue.shell || { walls: { x: 57, z: 62 }, roof: { y0: 25, k: 0 } };
  const roof = shell.roof || { y0: 25, k: 0 };
  const roofY = (x, z) => calcRoofY(venue, x, z);
  const openRoof = !!roof.open;
  const roofCap = roof.y0 ? roof.y0 - 3 : maxStandY + 14;
  const canopyY = Math.min(roofCap, maxStandY + 13);
  const outerThresh = maxStandY < 8 ? 0 : maxStandY * 0.65;
  let outerIdx = 0;
  // 露天棚頂：外緣高 outerY、往場內伸 depth、內緣高 innerY（場館沒寫就用看台高度推一個水平的）
  const canopy = shell.canopy || { depth: 28, outerY: canopyY, innerY: canopyY };
  const canopyOut = 2.2;   // 外緣（結構柱）在最後一排後面幾公尺
  // 正後方還有更高一段看台的不算最外圈（日產 2F 分前後兩段，前段也長棚頂的話會疊兩層、柱子立在看台中間）
  const isOutermost = part => {
    const rb = part.rows[part.rows.length - 1];
    return !parts.some(q => {
      const qb = q.rows[q.rows.length - 1];
      if (qb.y <= rb.y || qb.nx * rb.nx + qb.nz * rb.nz < 0.9) return false;
      const dx = qb.px - rb.px, dz = qb.pz - rb.pz;
      const back = -(dx * rb.nx + dz * rb.nz), side = Math.abs(dx * rb.ax + dz * rb.az);
      return back > 1 && back < 40 && side < part.partW / 2;
    });
  };

  // 記錄已建立的前緣護牆位置，供場館地板角落補牆時避免重複疊出 Z-fighting
  const frontWallLines = [];

  const bar4 = venue.railStyle === "bars4";
  const continuousBowl = venue.id === "taipei-dome" && !!venue.frames;
  // 其他 8 館：每一排的左右端接到哪一區、踏階有沒有落地（bowl.js，跟 venue3d.js 的踏階同一份）
  if (!continuousBowl && !bowl) bowl = collectBowl(seats);
  function addBalustrade(cx, cz, yaw, ax, az, w, yBase) {
    if (bar4) {
      // 臺北大巨蛋實測欄杆（twconcertview.com）：上層 0.62m 水泥矮牆＋4 根水平金屬橫桿至 1.14m；下層 B1 實心矮牆＋頂部金屬扶手
      if (yBase >= 8.0) {
        if (w < 0.4 || !seatClear(cx, cz, yaw, w / 2 - 0.02, 0.12, yBase, yBase + 0.72)) return;
        pushM(fascia, cx, yBase + 0.085, cz, yaw, w, 0.17, 0.20);
        for (let bi = 0; bi < 4; bi++) {
          const by = yBase + 0.25 + (bi * 0.44) / 3;
          pushM(rails, cx, by, cz, yaw, w, bi === 3 ? 0.048 : 0.026, bi === 3 ? 0.048 : 0.026);
        }
        const nPosts = Math.max(2, Math.round(w / 1.8) + 1);
        for (let p = 0; p < nPosts; p++) {
          const offT = -w / 2 + 0.08 + ((w - 0.16) * p) / Math.max(1, nPosts - 1);
          pushM(posts, cx + ax * offT, yBase + 0.43, cz + az * offT, yaw, 0.04, 0.54, 0.04);
        }
        return;
      }
      if (w < 0.4 || !seatClear(cx, cz, yaw, w / 2 - 0.02, 0.12, yBase, yBase + 0.65)) return;
      pushM(parapets, cx, yBase + 0.225, cz, yaw, w, 0.45, 0.24);
      pushM(rails, cx, yBase + 0.58, cz, yaw, w, 0.045, 0.045);
      const nPosts = Math.max(2, Math.round(w / 2.2) + 1);
      for (let p = 0; p < nPosts; p++) {
        const offT = -w / 2 + 0.08 + ((w - 0.16) * p) / Math.max(1, nPosts - 1);
        pushM(posts, cx + ax * offT, yBase + 0.515, cz + az * offT, yaw, 0.036, 0.14, 0.036);
      }
      return;
    }
    if (w < 0.4 || !seatClear(cx, cz, yaw, w / 2 - 0.02, 0.12, yBase, yBase + 0.55)) return;
    pushM(glassPanels, cx, yBase + 0.23, cz, yaw, w, 0.46, 0.03);
    pushM(rails, cx, yBase + 0.47, cz, yaw, w, 0.05, 0.05);
    const nPosts = Math.max(2, Math.round(w / 2.2) + 1);
    for (let p = 0; p < nPosts; p++) {
      const offT = -w / 2 + 0.08 + ((w - 0.16) * p) / Math.max(1, nPosts - 1);
      pushM(posts, cx + ax * offT, yBase + 0.235, cz + az * offT, yaw, 0.045, 0.47, 0.045);
    }
  }

  function addDoubleStair(cx, y, cz, r, sw, dyRow, withStrip, half = true) {
    if (!continuousBowl) {
      // 踏階已經補滿走道：上半階是走道面（淡色），下半階踩在前一排的踏面上；最前排和橫向走道後面沒有下半階（前面是欄杆）
      if (sw < 0.34 || !seatClear(cx, cz, r.yaw, sw / 2, 0.38, y - dyRow - 0.1, y + 0.35)) return false;
      if (half) half = seatClear(cx + r.nx * 0.55, cz + r.nz * 0.55, r.yaw, sw / 2, 0.18, y - dyRow - 0.1, y);
      pushM(stairs, cx, y - 0.045, cz, r.yaw, sw, 0.12, 0.77);
      if (half) pushM(stairs, cx + r.nx * 0.55, y - dyRow * 0.75 - 0.03, cz + r.nz * 0.55, r.yaw, sw, dyRow * 0.5 + 0.06, 0.36);
      if (withStrip) {
        pushM(strips, cx + r.nx * 0.37, y + 0.005, cz + r.nz * 0.37, r.yaw, sw - 0.06, 0.03, 0.04);
        if (half) pushM(strips, cx + r.nx * 0.72, y - dyRow * 0.5 - 0.01, cz + r.nz * 0.72, r.yaw, sw - 0.06, 0.03, 0.04);
      }
      return true;
    }
    if (sw < 0.34 || !seatClear(cx, cz, r.yaw, sw / 2, 0.44, y - dyRow - 0.1, y + 0.35)) return false;
    pushM(stairs, cx + r.nx * 0.20, y - dyRow * 0.55, cz + r.nz * 0.20, r.yaw, sw, 0.22, 0.44);
    pushM(stairs, cx - r.nx * 0.20, y - dyRow * 0.12, cz - r.nz * 0.20, r.yaw, sw, 0.22, 0.44);
    if (withStrip) {
      pushM(strips, cx + r.nx * 0.41, y - dyRow * 0.44, cz + r.nz * 0.41, r.yaw, sw - 0.06, 0.03, 0.04);
      pushM(strips, cx + r.nx * 0.01, y - dyRow * 0.01, cz + r.nz * 0.01, r.yaw, sw - 0.06, 0.03, 0.04);
    }
    return true;
  }

  const bayCenter = (r, partMid, bayT) => ({
    x: r.px + r.ax * (bayT - r.mid),
    z: r.pz + r.az * (bayT - r.mid)
  });

  const findClearYBot = (ux, uz, yaw, halfW, halfD, yTop) => {
    const cands = [0];
    for (let y = 0.5; y <= yTop - 1.2; y += 0.5) cands.push(y);
    for (const yb of cands) {
      if (seatClear(ux, uz, yaw, halfW, halfD, yb + 0.08, yTop)) return yb;
    }
    return null;
  };

  // 二樓環廊的轉角樓板（4c）從哪裡開始：|x| + |z| 大於這個值就是樓板（場地切角外面）；沒有環廊的場館是 null
  const floorRect = venue.floor || { w: 54, d: 76 };
  const ringCorner = !continuousBowl && !openRoof && minStandY >= 5 && minStandY <= 7 ? floorRect.w / 2 + floorRect.d / 2 - (floorRect.chamfer || 0) : null;

  // ── 以下幾個函式蓋一跨：F 是方位（yaw、ax／az 沿排、nx／nz 朝場內），(cx, cz) 是那一跨在座位線上的中心，y 是踏面高度 ──
  // 端點微碰隔壁斜區時兩端各自往內縮（每次 0.25m、最多 1m），不讓整跨消失
  const SHRINK = [];
  for (let i = 0; i <= 4; i++) for (let j = 0; j <= 4; j++) SHRINK.push([i * 0.25, j * 0.25]);
  SHRINK.sort((p, q) => p[0] + p[1] - q[0] - q[1] || Math.max(...p) - Math.max(...q));
  function fitBay(F, cx, cz, w, ok) {
    for (const [l, r] of SHRINK) {
      const w2 = w - l - r;
      if (w2 < 0.4) continue;
      const off = (l - r) / 2, x = cx + F.ax * off, z = cz + F.az * off;
      if (ok(x, z, w2)) return { x, z, w: w2 };
    }
    return null;
  }

  // 前緣護牆＋樑＋欄杆，底下夠高就再封一面背陰牆。回傳背陰牆的牆底（沒有就 null）
  function frontBay(F, cx, cz, w, y, grounded, pad = 0, botA = 0, botB = 0) {
    const railOk = (x, z, w2) => seatClear(x + F.nx * 0.5, z + F.nz * 0.5, F.yaw, w2 / 2 - 0.02, 0.14, y - 0.2, y + 1.0);
    const fit = fitBay(F, cx, cz, w, railOk);
    if (!fit) return null;
    const { x, z, w: fw } = fit, rx = x + F.nx * 0.5, rz = z + F.nz * 0.5, hw = fw / 2;
    let yb = null;
    if (y <= 6.5 && seatClear(rx, rz, F.yaw, hw - 0.02, 0.2, 0.2, y - 0.1)) {
      pushM(parapets, rx, (y + 0.44) / 2, rz, F.yaw, fw, y + 0.44, 0.28);   // 頂面比樑低 1cm，不跟樑閃爍
      if (seatClear(rx, rz, F.yaw, hw - 0.02, 0.18, y + 0.1, y + 0.55)) pushM(fascia, rx, y + 0.29, rz, F.yaw, fw, 0.32, 0.34);
    } else {
      const bx = rx - F.nx * 1.25, bz = rz - F.nz * 1.25;
      const deep = (h, y0) => seatClear(rx, rz, F.yaw, hw - 0.02, 0.14, y0, y + 1.0) && seatClear(bx, bz, F.yaw, hw - 0.02, 1.35, y0, y + 0.45) ? h : 0;
      const paraH = (y > 6.5 && deep(2.2, y - 1.75)) || (y > 4 && deep(1.5, y - 1.05)) || 0.65;
      pushM(fascia, rx, y + 0.45 - paraH / 2, rz, F.yaw, fw, paraH, 0.24);
      if (y >= 4 && botA !== null && botB !== null) {
        // 落地的踏階本身就是實心的：背陰牆貼在它前面
        const f = grounded ? 0.26 : 0.14, ux = x + F.nx * f, uz = z + F.nz * f, yTop = y - 0.35;
        yb = findClearYBot(ux, uz, F.yaw, hw - 0.05 + pad, 0.24, yTop);
        if (yb !== null) yb = Math.max(yb, botA, botB);
        // 牆後面（低層）的座位看籠子、主螢幕不能被擋：抬高牆底，抬了還是擋就整跨不做
        if (yb !== null) yb = sightYBot(ux, uz, F.yaw, hw, 0.22, yb, yTop);
        if (yb !== null && yTop - yb >= 1.2) pushM(underWalls, ux, yb + (yTop - yb) / 2, uz, F.yaw, fw, yTop - yb, 0.44);
        else yb = null;
      }
    }
    addBalustrade(rx, rz, F.yaw, F.ax, F.az, fw, y + 0.45);
    frontWallLines.push({ x: rx, z: rz, nx: F.nx, nz: F.nz, hw });
    return yb;
  }

  // 走道平台（或看台之間的地面）：從座位線後面 v0 到 v1，頂面 yTop；不壓座位、不擋任何人看籠子和主螢幕才蓋
  function deck(F, cx, cz, w, v0, v1, yTop, thick) {
    for (let v = v1; v - v0 >= 0.2; v -= Math.max(0.3, (v1 - v0) * 0.25)) {
      const m = (v0 + v) / 2, hd = (v - v0) / 2, y0 = yTop - thick;
      const fit = fitBay(F, cx - F.nx * m, cz - F.nz * m, w, (x, z, w2) => seatClear(x, z, F.yaw, w2 / 2 - 0.06, Math.max(0.05, hd - 0.12), y0 + 0.05, yTop + 0.25));
      if (!fit) continue;
      if (sightYBot(fit.x, fit.z, F.yaw, fit.w / 2, hd, y0, yTop, 0) !== y0) return false;
      pushM(concourses, fit.x, yTop - thick / 2, fit.z, F.yaw, fit.w, thick, hd * 2);
      return true;
    }
    return false;
  }

  // 這一跨正後方最近的一排（同段後區或上一段）離多遠（g）、多高（y）；9m 內沒有就回傳 null
  function gapBehind(F, cx, cz, w, y) {
    let g = Infinity, gy = 0;
    const L = 9, hw = w / 2, hl = L / 2, mx = cx - F.nx * hl, mz = cz - F.nz * hl;
    const ex = Math.abs(F.ax) * hw + Math.abs(F.nx) * hl + 0.05;
    const ez = Math.abs(F.az) * hw + Math.abs(F.nz) * hl + 0.05;
    const yLo = y - 0.6, yHi = y + 7;
    for (let gx = Math.floor((mx - ex) / cell); gx <= Math.floor((mx + ex) / cell); gx++) {
      for (let gz = Math.floor((mz - ez) / cell); gz <= Math.floor((mz + ez) / cell); gz++) {
        const b = grid.get(gridKey(gx, gz));
        if (!b || b.maxY < yLo || b.minY > yHi) continue;
        const list = b.list;
        for (let i = 0; i < list.length; i++) {
          const s = list[i];
          if (s.y < yLo || s.y > yHi) continue;
          const dx = s.x - cx, dz = s.z - cz, v = -(dx * F.nx + dz * F.nz);
          if (v > 0.7 && v < g && Math.abs(dx * F.ax + dz * F.az) < hw) { g = v; gy = s.y; }
        }
      }
    }
    return g < L ? { g, y: gy } : null;
  }

  // 最後一排後面的封背牆＋背後走道平台。牆頂被後面更高的座位擋到就降低（1.4 → 0.15m），牆底裁到下層觀眾頭頂上面；
  // 後面緊接著看台時牆頂不高過後段第 1 排的護牆，後段的人才看得到場地
  function rearBay(F, cx, cz, w, y, pad = 0) {
    const base = Math.max(0, y + 1.4 - (openRoof ? 4.5 : 6)), off = 0.8;
    const back = gapBehind(F, cx, cz, w, y), cap = back && back.y > y - 0.1 ? Math.max(y + 0.15, back.y + 0.44) : Infinity;
    const wall = (x, z, w2) => {
      for (const up of [1.4, 0.9, 0.45, 0.15]) {
        const yTop = Math.min(y + up, cap);
        let yb = base;
        while (yb < yTop - 0.6 && !(seatClear(x, z, F.yaw, w2 / 2 - 0.04, 0.25, yb + 0.08, yTop + 0.2) && (!pad || seatClear(x, z, F.yaw, w2 / 2 + pad, 0.25, yb + 0.08, y - 1)))) yb += 0.5;
        if (yb >= yTop - 0.6) continue;
        yb = sightYBot(x, z, F.yaw, w2 / 2, 0.23, yb, yTop, 0.6);
        if (yb === null) continue;
        pushM(rearWalls, x, (yTop + yb) / 2, z, F.yaw, w2, yTop - yb, 0.46);
        return true;
      }
      return false;
    };
    const done = !!fitBay(F, cx - F.nx * off, cz - F.nz * off, w, wall);
    if (back) { if (back.g > 1.1) deck(F, cx, cz, w, 0.55, back.g - 0.38, y + 0.05, 0.8); }
    // 後面沒有更高的看台：平台做成落地的實心量體，從外面俯瞰才不會是一片懸空的板子
    else if (y < maxStandY - 1.0 && !deck(F, cx, cz, w, 0.55, 3.3, y + 0.05, y + 0.05)) deck(F, cx, cz, w, 0.55, 3.3, y + 0.05, 0.8);
    return done;
  }

  // 沿排 [t0, t1] 分成約 7.5m 一跨
  const eachBay = (r, t0, t1, fn) => {
    const n = Math.max(1, Math.round((t1 - t0) / 7.5)), w = (t1 - t0) / n;
    for (let b = 0; b < n; b++) { const [x, z] = bowl.at(r, t0 + (b + 0.5) * w); fn(x, z, w, b, n); }
    return n;
  };

  const isOpenEnd = (r, side) => r.open[side];
  const hasHalf = (rows, ri) => ri > 0 && Math.abs((rows[ri].px - rows[ri - 1].px) * rows[ri].nx + (rows[ri].pz - rows[ri - 1].pz) * rows[ri].nz) <= 1.35;

  // 一區的前緣、斜切外緣、側牆、背牆（臺北大巨蛋以外的 8 館）
  function buildPartShell(rows) {
    const r0 = rows[0], rb = rows[rows.length - 1], pitch = i => rows[i - 1].v - rows[i].v;
    const ext = (r, side) => (side ? r.hi - 0.35 : r.lo + 0.35);       // 踏面（含補寬）的邊，換回最旁邊座位的位置
    const outer = (a, b, side) => (side ? a - b : b - a);              // a 比 b 往外多多少

    // 1a. 前緣。前幾排只剩中間有座位、後面隔著橫向走道就變寬（有明 2F、4F 的輪椅席）：前面是一整條平台，護牆跟著平台走
    const front = [r0.t0, r0.t1], plat = [0, 0];
    for (const side of [0, 1]) {
      let walk = false;
      for (let k = 1; k <= Math.min(3, rows.length - 1); k++) {
        walk = walk || pitch(k) > 1.35;
        const e = side ? rows[k].t1 : rows[k].t0;
        if (!walk || r0.link[side] || outer(e, front[side], side) < 2.5) continue;
        const a = Math.min(e, front[side]), b = Math.max(e, front[side]), D = r0.v - rows[k].v;
        let free = true;
        eachBay(r0, a, b, (x, z, w) => {
          const m = D / 2 - 0.1;
          free = free && seatClear(x - r0.nx * m, z - r0.nz * m, r0.yaw, w / 2 - 0.3, D / 2 - 0.3, r0.y - 1.5, r0.y + 0.4);
        });
        if (free) {
          eachBay(r0, a, b, (x, z, w) => deck(r0, x, z, w + 0.04, -0.4, D - 0.35, r0.y + 0.01, r0.grounded ? r0.y : 1.6));
          front[side] = e; plat[side] = k;
        }
        break;
      }
    }
    // 平台伸進轉角樓板（4c）的那一段前面也是地板：護牆只做到切角的角上，不橫在平台中間
    if (ringCorner) for (const side of [0, 1]) {
      const stop = side ? r0.t1 : r0.t0, step = side ? -0.25 : 0.25;
      const inRing = t => { const [x, z] = bowl.at(r0, t, 0.5); return Math.abs(x) + Math.abs(z) > ringCorner + 0.1; };
      if (plat[side]) { while (outer(front[side], stop, side) > 0.3 && inRing(front[side] - step)) front[side] += step; continue; }
      // 差一點才到切角的角（有明 A、C 區差 1m）：護牆和平台接過去
      let e = stop;
      while (Math.abs(e - stop) < 1.6 && !inRing(e)) e -= step;
      if (e === stop || !inRing(e)) continue;
      const a = Math.min(e, stop) + (side ? 0.44 : -0.21), b = Math.max(e, stop) + (side ? 0.21 : -0.44), [x, z] = bowl.at(r0, (a + b) / 2);
      if (b - a > 0.3) deck(r0, x, z, b - a, -0.4, 3, r0.y - 0.02, 0.8);
      front[side] = e;
    }
    const lo = front[0] - 0.21, hi = front[1] + 0.21, bots = [];
    const nBays = eachBay(r0, lo, hi, (x, z, w) => bots.push(frontBay(r0, x, z, w, r0.y, r0.grounded)));
    const wb = bots.filter(v => v !== null);
    r0.part.wallBot = r0.y < 4 || !wb.length ? null : Math.max(...wb);
    // 結構壁柱（Pilaster）：背陰牆的分跨交界處（含兩端）
    for (let p = 0; p <= nBays; p++) {
      if (p === nBays && r0.link[1] && r0.link[1].dist < 4) continue;   // 走道兩側只留一支，窄區才不會每 3m 就立兩支
      const has = [bots[p - 1], bots[p]].filter(v => v != null);
      if (!has.length) continue;
      const wallBot = Math.max(...has);
      const [bx, bz] = bowl.at(r0, lo + ((hi - lo) * p) / nBays, r0.grounded ? 0.32 : 0.22), yTop = r0.y - 0.35;
      // 壁柱比牆凸出、兩端多出半根，自己再檢查一次視線；若因避讓視線被截斷懸空（無法接到底部牆底）則不畫，避免半空掛短柱
      const yb = sightYBot(bx, bz, r0.yaw, 0.26, 0.25, wallBot, yTop);
      if (yb !== null && yb <= wallBot + 0.05 && yTop - yb >= 1.2 && seatClear(bx, bz, r0.yaw, 0.28, 0.28, yb + 0.08, yTop)) pushM(pilasters, bx, yb + (yTop - yb) / 2, bz, r0.yaw, 0.52, yTop - yb, 0.5);
    }

    for (let i = 1; i < rows.length; i++) {
      const r = rows[i], pr = rows[i - 1], D = pitch(i);
      // 1b. 橫向走道：樓板鋪滿前後兩排較寬的範圍，後段前緣補樑和欄杆
      if (D > 1.35) {
        const a = Math.min(pr.lo, r.lo), b = Math.max(pr.hi, r.hi);
        eachBay(pr, a, b, (x, z, w) => deck(pr, x, z, w + 0.04, 0.5, D - 0.33, pr.y + 0.01, pr.grounded ? pr.y : 1.6));
        eachBay(r, r.t0 - 0.21, r.t1 + 0.21, (x, z, w) => {
          const fit = fitBay(r, x, z, w, (fx, fz, w2) => seatClear(fx + r.nx * 0.5, fz + r.nz * 0.5, r.yaw, w2 / 2 - 0.04, 0.14, r.y - 0.65, r.y + 0.95));
          if (!fit) return;
          const hx = fit.x + r.nx * 0.5, hz = fit.z + r.nz * 0.5, y0 = Math.min(r.y - 0.36, pr.y);
          pushM(fascia, hx, (r.y + 0.46 + y0) / 2, hz, r.yaw, fit.w, r.y + 0.46 - y0, 0.22);
          addBalustrade(hx, hz, r.yaw, r.ax, r.az, fit.w, r.y + 0.45);
        });
      }
      // 1c. 比前一排寬出去的那段（斜切外緣、門洞後面）：露出來的前緣補護牆和欄杆
      for (const side of [0, 1]) {
        const e = side ? r.t1 : r.t0, pe = ext(pr, side), grow = outer(e, pe, side), sg = side ? 1 : -1;
        if (grow <= 0.35 || pr.link[side] || D > 1.35) continue;   // 橫向走道後面那排，1b 已經做了整排前緣
        if (grow <= 1.3 && isOpenEnd(r, side) && isOpenEnd(pr, side)) {
          // 逐排慢慢外擴：護牆貼著斜線走
          const [x0, z0] = bowl.at(pr, pe + sg * 0.42, 0.42), [x1, z1] = bowl.at(r, e + sg * 0.42, 0.42);
          const len = Math.hypot(x1 - x0, z1 - z0), nx = sg * (z0 - z1) / len, nz = sg * (x1 - x0) / len, yaw = Math.atan2(nx, nz);
          const mx = (x0 + x1) / 2, mz = (z0 + z1) / 2, yTop = r.y + 0.45, yb = findClearYBot(mx, mz, yaw, len / 2 - 0.1, 0.1, yTop);
          const y0 = yb === null ? r.y - 0.65 : Math.max(yb, pr.bottom);
          if (seatClear(mx, mz, yaw, len / 2 - 0.12, 0.08, y0 + 0.08, yTop + 0.5)) {
            pushM(parapets, mx, (yTop + y0) / 2, mz, yaw, len + 0.12, yTop - y0, 0.2);
            addBalustrade(mx, mz, yaw, Math.cos(yaw), -Math.sin(yaw), len, yTop);
            // 斜牆跟踏階之間的小三角補平
            const [fx, fz] = [mx - nx * 0.28, mz - nz * 0.28], fh = Math.max(0.4, pr.y - y0);
            if (seatClear(fx, fz, yaw, len / 2 - 0.25, 0.05, pr.y - fh, pr.y)) pushM(concourses, fx, pr.y - 0.01 - fh / 2, fz, yaw, len, fh, 0.44);
          }
          continue;
        }
        // 一次寬出一大截：直的前緣；前面如果是門洞凹口，凹口的地面也鋪起來
        const a = side ? pe + 0.21 : e - 0.21, b = side ? e + 0.21 : pe - 0.21;
        if (b - a < 0.4) continue;
        eachBay(r, a, b, (x, z, w) => frontBay(r, x, z, w, r.y, r.grounded));
        let j = i - 1;
        while (j >= 0 && outer(e, ext(rows[j], side), side) > 0.6) j--;
        if (j < 0 && !plat[side]) continue;
        if (j >= 0) {
          const q = rows[j], dv = q.v - r.v;
          if (dv > 1.35) eachBay(q, a, b, (x, z, w) => deck(q, x, z, w, 0.5, dv - 0.33, q.y + 0.01, q.grounded ? q.y : 1.6));
        }
      }
    }

    // 1d. 兩側收邊側牆：貼著每一排真正的邊，只封開放的那幾排；地面看台一路落地
    for (const side of [0, 1]) {
      const sg = side ? 1 : -1;
      let prevCap = null;
      for (let i = 0; i < rows.length; i++) {
        const r = rows[i];
        if (!isOpenEnd(r, side)) { prevCap = null; continue; }
        const back = i + 1 < rows.length && pitch(i + 1) <= 1.35 ? Math.max(0.48, pitch(i + 1) - 0.42) : 0.56;
        const t = side ? r.hi + 0.09 : r.lo - 0.09, m = (0.46 - back) / 2, hd = (0.46 + back) / 2, [x, z] = bowl.at(r, t, m);
        const clear = findClearYBot(x, z, r.yaw, 0.17, hd - 0.02, r.y + 0.2);
        // 首排若下方已有落地的背陰牆（wallBot），側牆同步向下銜接，消除前排懸挑鋸齒缺口
        const floorBase = r.i === 0 && r.part.wallBot !== null ? Math.min(r.bottom, r.part.wallBot) : r.bottom;
        const y0 = clear === null ? r.y - 1.0 : Math.max(clear, floorBase);
        // 高出踏面 0.25m；旁邊的人斜看舞台會被擋到就跟踏面切齊
        const sees = up => sightYBot(x, z, r.yaw, 0.17, hd, y0, r.y + up, 0) === y0;
        const up = sees(0.25) ? 0.25 : sees(0.01) ? 0.01 : -9, h = r.y + up - y0;
        if (h < 0.3 || !seatClear(x, z, r.yaw, 0.17, hd - 0.02, y0 + 0.08, r.y + 0.45)) { prevCap = null; continue; }
        pushM(sideCaps, x, y0 + h / 2, z, r.yaw, 0.34, h, hd * 2);
        // 側牆頂的扶手：順著階梯斜下去，前後兩排的邊對齊才接
        if (prevCap && Math.abs(prevCap.t - t) < 0.3 && prevCap.i === i - 1 && pitch(i) <= 1.35) {
          const D = pitch(i), dy = r.y - prevCap.r.y, [hx, hz] = bowl.at(r, t, D / 2);
          if (seatClear(hx, hz, r.yaw, 0.03, D / 2, r.y - dy + 0.7, r.y + 0.95)) {
            pushM(rails, hx, r.y - dy / 2 + 0.88, hz, r.yaw, 0.045, 0.045, Math.hypot(D, dy) + 0.05, Math.atan2(dy, D));
            if (i % 2 === 0) { const [qx, qz] = bowl.at(r, t); pushM(posts, qx, r.y + 0.56, qz, r.yaw, 0.04, 0.64, 0.04); }
          }
        }
        prevCap = { t, i, r };
      }
      // 後排比前一排窄一大截：露出來的那段後面補背牆
      for (let i = 1; i < rows.length; i++) {
        const pr = rows[i - 1], cut = outer(ext(pr, side), ext(rows[i], side), side);
        if (cut < 2 || pr.link[side]) continue;
        const e = ext(pr, side), pe = ext(rows[i], side);
        eachBay(pr, Math.min(e, pe) + (side ? 0.4 : -0.35), Math.max(e, pe) + (side ? 0.35 : -0.4), (x, z, w) => rearBay(pr, x, z, w, pr.y));
      }
    }

    // 1e. 看台最後一排後方的封背牆與背後走道平台
    eachBay(rb, rb.lo - 0.15, rb.hi + 0.15, (x, z, w) => rearBay(rb, x, z, w, rb.y));
  }

  for (let pi = 0; pi < parts.length; pi++) {
    const part = parts[pi];
    const { rows, partT0, partT1, partMid, partW } = part;
    const r0 = rows[0], rb = rows[rows.length - 1];
    const fullW = partW + 0.42;
    const rowsB = continuousBowl ? null : bowl.parts[pi].rows;
    // 1. 前緣護牆與欄杆、斜切外緣、側牆、背牆；大巨蛋（continuousBowl）這些在 taipei-details.js，這裡只補區內橫向走道
    if (!continuousBowl) { if (!bowl.parts[pi].inside) buildPartShell(rowsB); }
    else for (let ri = 0; ri < rows.length - 1; ri++) {
      const rA = rows[ri], rB = rows[ri + 1];
      const gapD = -((rB.px - rA.px) * rA.nx + (rB.pz - rA.pz) * rA.nz);
      if (gapD <= 1.35) continue;

      const cA = bayCenter(rA, partMid, partMid);
      const cB = bayCenter(rB, partMid, partMid);
      const slabD = gapD - 0.65;
      if (slabD > 0.3) {
        const cBays = Math.max(1, Math.round((partW + 0.6) / 7.5));
        const cW = (partW + 0.6) / cBays;
        const sx0 = (cA.x + cB.x) / 2, sz0 = (cA.z + cB.z) / 2;
        for (let b = 0; b < cBays; b++) {
          const offT = -(partW + 0.6) / 2 + (b + 0.5) * cW;
          const sx = sx0 + rA.ax * offT, sz = sz0 + rA.az * offT;
          if (seatClear(sx, sz, rA.yaw, cW / 2 - 0.04, slabD / 2, rA.y - 1.55, rA.y + 0.30)) {
            pushM(concourses, sx, rA.y + 0.02 - 0.8, sz, rA.yaw, cW, 1.6, slabD);
          }
          // 若前幾排（例如 2F 輪椅保留區）該跨沒有一般座位，順道補齊前端低台地板至走道之間
          if (ri <= 2) {
            const frontFillD = -((rA.px - r0.px) * rA.nx + (rA.pz - r0.pz) * rA.nz) + 0.8;
            if (frontFillD > 0.7) {
              const fc = bayCenter(r0, partMid, r0.t0 - 0.21 + (b + 0.5) * cW);
              const fx = fc.x - r0.nx * (frontFillD / 2 - 0.35), fz = fc.z - r0.nz * (frontFillD / 2 - 0.35);
              if (seatClear(fx, fz, r0.yaw, cW / 2 - 0.08, frontFillD / 2, r0.y - 1.55, r0.y + 0.4)) {
                pushM(concourses, fx, r0.y + 0.02 - 0.8, fz, r0.yaw, cW, 1.6, frontFillD);
              }
            }
          }
        }
      }

      // 後段前緣樑＋玻璃扶手欄杆（依後段實際座位跨分跨檢查）
      const hbN = Math.max(1, Math.round((rB.width + 0.42) / 7.5));
      const hbW = (rB.width + 0.42) / hbN;
      for (let b = 0; b < hbN; b++) {
        const offT = -(rB.width + 0.42) / 2 + (b + 0.5) * hbW;
        const hx = rB.px + rB.ax * offT + rB.nx * 0.50;
        const hz = rB.pz + rB.az * offT + rB.nz * 0.50;
        if (seatClear(hx, hz, rB.yaw, hbW / 2 - 0.04, 0.14, rB.y - 0.65, rB.y + 0.5)) {
          pushM(fascia, hx, rB.y + 0.05, hz, rB.yaw, hbW, 0.82, 0.22);
        }
        addBalustrade(hx, hz, rB.yaw, rB.ax, rB.az, hbW, rB.y + 0.45);
      }
    }

    // 2. 區內雙踏階樓梯＋安全條、區間雙踏階樓梯、以及多排對齊的門洞（Vomitory）／轉播室
    const cutoutGroups = [];
    let prevCutouts = [];
    for (let ri = 0; ri < rows.length; ri++) {
      const r = rows[ri];
      const dyRow = ri > 0 ? Math.max(0.28, Math.min(0.65, r.y - rows[ri - 1].y)) : 0.42;

      // 2a. 區內走道（1.15 < gap < 3.2）雙踏階與安全條，以及寬大缺口（>= 2.4）門洞／控台候選
      const curCutouts = [];
      for (let i = 0; i < r.ts.length - 1; i++) {
        const gap = r.ts[i + 1] - r.ts[i];
        const tMid = (r.ts[i] + r.ts[i + 1]) / 2;
        if (gap > 1.15 && gap < 3.2) {
          const sw = Math.min(0.88, gap - 0.54);
          const sx = r.px + r.ax * (tMid - r.mid), sz = r.pz + r.az * (tMid - r.mid);
          addDoubleStair(sx, r.y, sz, r, sw, dyRow, ri % 2 === 0, hasHalf(rows, ri));
        } else if (gap >= 2.4 && gap <= 12.0) {
          curCutouts.push({ ri, tMid, gap, y: r.y, r });
        }
      }

      // 追蹤連續兩排以上對齊的大缺口（門洞 / 追蹤燈轉播室）
      for (const c of curCutouts) {
        let matched = null;
        for (const g of prevCutouts) {
          if (Math.abs(c.tMid - g.tMid) < 1.2 && Math.abs(c.gap - g.gap) < 1.8) {
            matched = g;
            break;
          }
        }
        if (matched) {
          matched.rows.push(c);
          matched.tMid = (matched.tMid * (matched.rows.length - 1) + c.tMid) / matched.rows.length;
        } else {
          const ng = { tMid: c.tMid, gap: c.gap, rows: [c] };
          cutoutGroups.push(ng);
          curCutouts._groups = curCutouts._groups || [];
        }
        c._group = matched || cutoutGroups[cutoutGroups.length - 1];
      }
      prevCutouts = curCutouts.map(c => c._group);

      // 2b. 區右側與鄰區之間的區間雙踏階樓梯（大巨蛋 L4/L5 陡坡加設中央金屬扶手）
      const { eX, eZ, gap } = measureStairGap(r);
      // 外側沒有鄰區的那一端是收邊側牆，不是走道
      const sw = !continuousBowl && isOpenEnd(rowsB[ri], 1) ? 0 : Math.min(0.76, gap - 0.08);
      if (sw >= 0.34) {
        const sx = eX + r.ax * (gap / 2), sz = eZ + r.az * (gap / 2);
        // 走道的第一階（前面是護牆）沒有下半階，不然會戳出牆外
        const half = hasHalf(rows, ri) && (continuousBowl || !rowsB[ri].link[1] || !!rowsB[ri].link[1].prev);
        const ok = addDoubleStair(sx, r.y, sz, r, sw, dyRow, ri % 2 === 0, half);
        if (ok && bar4 && r.y >= 26 && sw >= 0.50) {
          if (ri % 2 === 0 && seatClear(sx, sz, r.yaw, 0.05, 0.05, r.y, r.y + 0.92)) {
            pushM(posts, sx, r.y + 0.45, sz, r.yaw, 0.036, 0.90, 0.036);
          }
          if (ri > 0) {
            const pr = rows[ri - 1];
            const pitchD = Math.max(0.7, Math.hypot((r.px - pr.px) * r.nx + (r.pz - pr.pz) * r.nz, 0.01));
            const slLen = Math.hypot(pitchD, dyRow);
            const slRx = Math.atan2(dyRow, pitchD);
            const hx = sx + r.nx * (pitchD / 2), hz = sz + r.nz * (pitchD / 2);
            if (seatClear(hx, hz, r.yaw, 0.05, pitchD / 2 - 0.05, r.y - dyRow + 0.78, r.y + 0.95)) {
              pushM(rails, hx, r.y - dyRow / 2 + 0.88, hz, r.yaw, 0.042, 0.042, slLen + 0.06, slRx);
            }
          }
        }
      }
    }

    // 2c. 區內對齊門洞（Vomitory）與追蹤燈／轉播包廂（Broadcast Booth）
    for (const cg of cutoutGroups) {
      if (cg.rows.length < 2) continue;
      const first = cg.rows[0], last = cg.rows[cg.rows.length - 1];
      const rF = first.r, rB = last.r;
      const fCx = rF.px + rF.ax * (cg.tMid - rF.mid), fCz = rF.pz + rF.az * (cg.tMid - rF.mid);
      const bCx = rB.px + rB.ax * (cg.tMid - rB.mid), bCz = rB.pz + rB.az * (cg.tMid - rB.mid);
      if (cg.gap <= 5.8) {
        const pw = Math.min(cg.gap - 0.85, 2.8);
        if (pw >= 1.2) {
          const vx = bCx - rB.nx * 0.25, vz = bCz - rB.nz * 0.25;
          if (seatClear(vx, vz, rB.yaw, pw / 2 + 0.25, 0.7, rB.y - 0.1, rB.y + 2.5)) {
            pushM(vomTunnels, vx, rB.y + 1.0, vz, rB.yaw, pw, 2.0, 1.0);
            pushM(fascia, vx, rB.y + 2.15, vz, rB.yaw, pw + 0.5, 0.28, 1.15);
            pushM(vomSigns, vx + rB.nx * 0.62, rB.y + 2.15, vz + rB.nz * 0.62, rB.yaw, 0.52, 0.15, 0.06);
          }
          // 門洞兩側安全扶手
          for (const sgn of [-1, 1]) {
            for (const c of cg.rows) {
              const rx = c.r.px + c.r.ax * (cg.tMid + sgn * (pw / 2 + 0.15) - c.r.mid);
              const rz = c.r.pz + c.r.az * (cg.tMid + sgn * (pw / 2 + 0.15) - c.r.mid);
              if (seatClear(rx, rz, c.r.yaw, 0.08, 0.42, c.y, c.y + 0.95)) {
                pushM(posts, rx, c.y + 0.42, rz, c.r.yaw, 0.04, 0.84, 0.04);
              }
            }
          }
        }
      } else {
        // 寬包廂／追蹤燈室（如 3F G 後排中央）
        let bw = Math.min(cg.gap - 1.0, 8.2);
        const mx = (fCx + bCx) / 2, mz = (fCz + bCz) / 2;
        const depth = Math.max(1.8, Math.hypot(bCx - fCx, bCz - fCz) + 0.5);
        const bh = Math.max(2.2, rB.y - rF.y + 2.0);
        // 包廂（連同屋頂）旁邊的座位斜看舞台不能被擋：每次收窄 0.5m，收到 3m 還是擋就不做
        while (bw >= 3 && sightYBot(mx, mz, rB.yaw, bw / 2 + 0.15, depth / 2 + 0.125, rF.y, rF.y + bh + 0.28) !== rF.y) bw -= 0.5;
        if (bw >= 3 && seatClear(mx, mz, rB.yaw, bw / 2, depth / 2, rF.y - 0.1, rF.y + bh + 0.4)) {
          pushM(underWalls, mx, rF.y + bh / 2, mz, rB.yaw, bw, bh, depth);
          pushM(fascia, mx, rF.y + bh + 0.14, mz, rB.yaw, bw + 0.3, 0.28, depth + 0.25);
          pushM(fohGlow, mx + rB.nx * (depth / 2 + 0.02), rF.y + bh * 0.58, mz + rB.nz * (depth / 2 + 0.02), rB.yaw, bw * 0.72, 0.22, 0.05);
        }
      }
    }

    // 3. 高層／後段看台後方進場門洞（Vomitory，避開後方或上層座位）
    if (r0.y > 5 && r0.width > 9) {
      const vx = rb.px - rb.nx * 1.35, vz = rb.pz - rb.nz * 1.35;
      if (seatClear(vx, vz, rb.yaw, 1.5, 0.75, rb.y - 0.2, rb.y + 2.6)) {
        pushM(vomTunnels, vx, rb.y + 1.05, vz, rb.yaw, 2.4, 2.1, 1.1);
        pushM(vomHeaders, vx, rb.y + 2.22, vz, rb.yaw, 2.9, 0.32, 1.3);
        pushM(vomSigns, rb.px - rb.nx * 0.66, rb.y + 2.22, rb.pz - rb.nz * 0.66, rb.yaw, 0.52, 0.14, 0.06);
      }
    }

    // 4. 露天體育場外圈結構柱與環形屋頂棚架（僅限露天場館；室內屋頂在 shell.js）
    //   從最後一排後面的結構柱往場內伸 canopy.depth，外緣 outerY 往下斜到內緣 innerY。
    //   若有設定 canopy.openDeg（如世運主場館 C 字形棚頂開口），於 -z 開口 ±openDeg 內不產生棚頂與結構柱。
    //   方塊自己的 +z 朝場內，rx 為正時 +z 端往下（y' = -z·sin rx）
    if (openRoof && rb.y >= outerThresh && isOutermost(part)) {
      const cMid = bayCenter(rb, partMid, partMid);
      const [pcx, pcz] = (shell.plan && shell.plan.center) || [0, 0];
      const openDeg = canopy.openDeg || 0;
      const angFromNegZ = Math.abs(Math.atan2(cMid.x - pcx, -(cMid.z - pcz))) * 180 / Math.PI;
      if (openDeg > 0 && angFromNegZ < openDeg) continue;
      const { depth: canopyD, outerY, innerY } = canopy;
      const slope = Math.atan2(outerY - innerY, canopyD);
      const slabLen = Math.hypot(canopyD, outerY - innerY);
      const midY = (outerY + innerY) / 2, midOff = canopyD / 2 - canopyOut, lipOff = canopyD - canopyOut;
      // 結構柱每兩區一支；一區超過 15m 寬（日產）就每區一支
      if (fullW > 15 || outerIdx % 2 === 0) {
        const cx = rb.px - rb.nx * canopyOut, cz = rb.pz - rb.nz * canopyOut;
        if (seatClear(cx, cz, rb.yaw, 0.7, 0.8, 0, outerY)) {
          pushM(cols, cx, outerY / 2, cz, rb.yaw, 1.15, outerY, 1.35);
          pushM(trusses, rb.px + rb.nx * midOff, midY + 0.35, rb.pz + rb.nz * midOff, rb.yaw, 0.55, 0.75, slabLen, slope);
        }
      }
      const cw = fullW + 2.6;
      pushM(canopies, cMid.x + rb.nx * midOff, midY, cMid.z + rb.nz * midOff, rb.yaw, cw, 1, slabLen, slope);
      pushM(canopyLips, cMid.x + rb.nx * lipOff, innerY - 0.35, cMid.z + rb.nz * lipOff, rb.yaw, cw, 0.9, 0.45);
      outerIdx++;
    }
  }

  // 相鄰兩區之間的楔形走道：最前面補護牆欄杆、最後面補背牆
  // 背陰牆跟著兩邊的區走：兩邊都有才補，底也對齊，不會在走道上方單獨吊一塊
  const wallBot = r => (r.i > 0 ? 0 : r.part.wallBot);
  if (!continuousBowl) for (const l of bowl.links) {
    if (l.dist < 0.76) continue;
    // pad：上層的走道下面通常也是下層的走道，左右多看 1.5m，牆才不會垂到下層走道裡
    if (!l.prev) frontBay(l, l.x, l.z, l.dist - 0.36, l.y, l.grounded, 1.5, wallBot(l.a), wallBot(l.b));
    if (!l.next) rearBay(l, l.x, l.z, l.dist - 0.5, l.y, 1.5);
  }

  // 4b. 室內低層環形圍牆與轉角封閉（例如有明競技場 2F 位於地板上方 5.5m 的角落與切角缺口）
  if (!openRoof && isFinite(minStandY) && minStandY >= 3.0 && minStandY <= 7.0) {
    const poly = getFloorPoly(venue);
    const st = prod && prod.stage;
    const szMin = st && zStage ? zStage(st.setback) - 0.6 : 1e9;
    const szMax = st && zStage ? zStage(st.setback + st.d) + 0.6 : -1e9;
    const sxHalf = st ? st.w / 2 + 0.6 : 0;

    const alreadyCovered = (x, z, nx, nz) => {
      for (let i = 0; i < frontWallLines.length; i++) {
        const fw = frontWallLines[i];
        if (fw.nx * nx + fw.nz * nz < 0.7) continue;
        const dx = x - fw.x, dz = z - fw.z;
        const perp = Math.abs(dx * fw.nx + dz * fw.nz);
        const along = Math.abs(dx * -fw.nz + dz * fw.nx);
        if (perp < 1.25 && along < fw.hw + 0.3) return true;
      }
      return false;
    };

    for (let i = 0; i < poly.length; i++) {
      const p0 = poly[i], p1 = poly[(i + 1) % poly.length];
      const dx = p1[0] - p0[0], dz = p1[1] - p0[1];
      const len = Math.hypot(dx, dz);
      if (len < 0.5) continue;
      const ux = dx / len, uz = dz / len;
      // 順時針外框轉進場內的法線：多邊形中心在 (0,0)，取指向場內的法線
      let nx = -uz, nz = ux;
      const midX = (p0[0] + p1[0]) / 2, midZ = (p0[1] + p1[1]) / 2;
      if (nx * (-midX) + nz * (-midZ) < 0) { nx = -nx; nz = -nz; }
      const yaw = Math.atan2(nx, nz);

      const nSeg = Math.max(1, Math.round(len / 5.0));
      const segLen = len / nSeg;
      for (let s = 0; s < nSeg; s++) {
        const k = (s + 0.5) / nSeg;
        // 往外退 0.32m 貼齊地板緣而不吃進舞台與前排地板
        const mx = p0[0] + dx * k - nx * 0.32;
        const mz = p0[1] + dz * k - nz * 0.32;
        if (Math.abs(mx) < sxHalf && mz > szMin && mz < szMax) continue;
        if (alreadyCovered(mx, mz, nx, nz)) continue;
        if (!seatClear(mx, mz, yaw, segLen / 2 - 0.04, 0.24, 0.1, minStandY + 1.0)) continue;
        const wh = minStandY + 0.44;
        pushM(parapets, mx, wh / 2, mz, yaw, segLen + 0.25, wh, 0.28);
        pushM(fascia, mx, minStandY + 0.29, mz, yaw, segLen + 0.25, 0.32, 0.34);
        addBalustrade(mx, mz, yaw, Math.cos(yaw), -Math.sin(yaw), segLen + 0.2, minStandY + 0.45);
        // 切角後方補一小塊樓板面，讓上層往角落看不會看見底部空洞
        const isCornerDiag = Math.abs(nx) > 0.3 && Math.abs(nz) > 0.3;
        if (isCornerDiag) {
          const deckX = mx - nx * 1.4, deckZ = mz - nz * 1.4;
          if (seatClear(deckX, deckZ, yaw, segLen / 2, 1.1, minStandY - 0.6, minStandY + 0.4)) {
            pushM(concourses, deckX, minStandY - 0.35, deckZ, yaw, segLen + 1.2, 0.8, 2.4);
          }
        }
      }
    }
  }

  // 4c. 室內場館二樓環廊：看台轉角之間鋪一層樓板到外牆，從上層往轉角看不會直接看穿到地面
  if (ringCorner) {
    const f = floorRect, W = shell.walls, T = 3, ch = f.chamfer || 0;
    const nx = Math.floor((W.x - f.w / 2 + ch) / T), nz = Math.floor((W.z - f.d / 2 + ch) / T), top = minStandY - 0.02;
    for (const sx of [-1, 1]) for (const sz of [-1, 1]) for (let i = 0; i < nx; i++) for (let j = 0; j < nz; j++) {
      const x = W.x - (i + 0.5) * T, z = W.z - (j + 0.5) * T;
      if (x - T / 2 + z - T / 2 < ringCorner + 0.6) continue;   // 切角外框裡面是地板
      if (seatClear(sx * x, sz * z, 0, T / 2 - 0.02, T / 2 - 0.02, top - 0.7, top + 0.2)) pushM(concourses, sx * x, top - 0.4, sz * z, 0, T, 0.8, T);
    }
  }

  let fohDone = false;
  // 5. 大型體育場：對齊實際地板走道（xGaps / zGaps）的延遲音響塔與無衝突 FOH 控台
  if (big > 1.2 && maxStandY > 12 && hasFloor) {
    const xs = [...floorXs].sort((a, b) => a - b);
    const zs = [...floorZs].sort((a, b) => a - b);
    const xGaps = [], zGaps = [];
    for (let i = 1; i < xs.length; i++) if (xs[i] - xs[i - 1] >= 1.4) xGaps.push((xs[i] + xs[i - 1]) / 2);
    for (let i = 1; i < zs.length; i++) if (zs[i] - zs[i - 1] >= 2.2) zGaps.push((zs[i] + zs[i - 1]) / 2);

    const pickClosest = (arr, target) => arr.length ? arr.reduce((a, b) => (Math.abs(a - target) < Math.abs(b - target) ? a : b)) : target;
    const fHalfD = ((venue.floor && venue.floor.d) || 160) / 2;
    const txL = pickClosest(xGaps, -20), txR = pickClosest(xGaps, 20);
    const midZ = pickClosest(zGaps, floorMinZ + (floorMaxZ - floorMinZ) * 0.48);
    const rearZ = Math.min(floorMaxZ + 3.0, fHalfD - 3.5);
    const towerSpots = [[txL, midZ], [txR, midZ], [txL, rearZ], [txR, rearZ]];

    for (const [px, pz] of towerSpots) {
      if (!seatClear(px, pz, 0, 0.55, 0.55, -0.5, 5)) continue;
      for (const lx of [-0.36, 0.36]) for (const lz of [-0.36, 0.36]) {
        pushM(darkMetal, px + lx, 7.25, pz + lz, 0, 0.12, 14.5, 0.12);
      }
      for (const cy of [4.5, 9.0, 13.8]) pushM(darkMetal, px, cy, pz, 0, 0.92, 0.11, 0.92);
      for (let s = 0; s < 6; s++) pushM(spkBoxes, px, 11.2 + s * 0.46, pz + 0.46, 0, 1.0, 0.38, 0.62, 0.18 + s * 0.03);
      pushM(beacons, px, 14.75, pz, 0, 0.18, 0.18, 0.18);
    }

    // 控台：製作有寫 foh 就照它的位置和大小（大巨蛋在地板中間）；若標記 low（室內低矮開放式控台）則交由 5b 繪製矮桌與螢幕光，不搭黑棚
    const own = zStage && prod && prod.venues && prod.venues[venue.id] && prod.venues[venue.id].foh;
    if (!own || !own.low) {
      const fohX = own ? own.at[0] : 0, fohZ = own ? zStage(own.at[1]) : Math.min(floorMaxZ + 4.5, fHalfD - 3.5), fw = own ? own.w - 0.6 : 9.0, fd = own ? own.d - 0.4 : 5.0, fh = (own && own.h) || 3.0;
      if (seatClear(fohX, fohZ, 0, fw / 2 + 0.2, fd / 2 + 0.2, -0.5, fh + 1)) {
        fohDone = !!own;
        pushM(fohParts, fohX, fh / 2, fohZ, 0, fw, fh, fd);
        pushM(fohParts, fohX, fh + 0.15, fohZ, 0, fw + 0.6, 0.24, fd + 0.4);
        pushM(fohGlow, fohX, Math.min(1.35, fh * 0.55), fohZ - (own ? fd / 2 - 0.1 : 1.6), 0, Math.min(5.5, fw * 0.72), 0.18, 0.35);
      }
    }
  }

  // 5b. 室內開放式控台（中小型館及標記 low 的室內巨蛋）：位置讀製作的設定（productions/ 的 foh，推測），沒寫就不畫。
  //     只有矮平台、桌子、設備箱和幾片螢幕光，最高 1.3m：不搭棚，後面看台坐著也看得過去
  const foh = prod && prod.venues && prod.venues[venue.id] && prod.venues[venue.id].foh;
  if (foh && zStage && !fohDone) {
    const [fx, fz] = [foh.at[0], zStage(foh.at[1])];
    const w = Math.min(foh.w, 8.8), d = Math.min(foh.d, 4.4);
    if (seatClear(fx, fz, 0, w / 2, d / 2, -0.5, 1.4)) {
      pushM(fohParts, fx, 0.08, fz, 0, w, 0.16, d);
      pushM(fohParts, fx, 0.56, fz - d / 2 + 0.45, 0, w * 0.86, 0.8, 0.7);
      for (const k of [-1, 1]) pushM(fohParts, fx + k * w * 0.36, 0.7, fz + d / 2 - 0.35, 0, w * 0.2, 1.08, 0.55);
      // 螢幕：立在桌上、面向後方（操作的人），從後面看台看得到一點光
      for (const k of [-0.28, 0, 0.28]) {
        pushM(fohParts, fx + k * w, 1.12, fz - d / 2 + 0.4, 0, 0.72, 0.34, 0.05);
        pushM(fohGlow, fx + k * w, 1.12, fz - d / 2 + 0.44, 0, 0.62, 0.26, 0.03);
      }
    }
  }

  // 6. 舞台上空輔助桁架與曲線吊掛主喇叭（Line-Array PA）
  if (prod && prod.stage && !(prod.stage.hang && prod.stage.hang.length) && zStage) {
    const st = prod.stage;
    const scr = Array.isArray(prod.screens) ? prod.screens : [];
    let trussY = 16;
    for (const sc of scr) {
      if (Math.abs(sc.at[0]) - sc.w / 2 < st.w / 2 + 2) {
        trussY = Math.max(trussY, sc.at[1] + sc.h / 2 + 1);
      }
    }
    if (!openRoof) trussY = Math.min(trussY, roofY(0, zStage(st.setback + st.d)) - 2.2);
    const zBack = zStage(st.setback + 3);
    const zFront = zStage(st.setback + st.d - 1.5);
    const bridgeZ = (zBack + zFront) / 2, bridgeLen = Math.max(2, Math.abs(zFront - zBack));
    // 前緣主桁架與兩條縱向連結桁架
    pushM(stageRig, 0, trussY + 0.3, zFront, 0, st.w + 2, 0.45, 0.45);
    for (const sgn of [-1, 1]) {
      const bx = sgn * (st.w * 0.38);
      pushM(stageRig, bx, trussY + 0.3, bridgeZ, 0, 0.42, 0.42, bridgeLen);
      if (!openRoof) {
        const dropH = Math.max(0.5, roofY(bx, zFront) - (trussY + 0.5));
        pushM(stageRig, bx, trussY + 0.5 + dropH / 2, zFront, 0, 0.09, dropH, 0.09);
      }
    }
    // 左右曲線 Line-Array 主喇叭（確保不碰觸任何側邊或地板座位）
    const paX = Math.min(st.w * 0.44, ((venue.floor && venue.floor.w) || 54) * 0.36);
    const paZ = zFront - 0.3;
    const paTop = Math.min(trussY - 0.5, 14.5 * Math.max(1, big * 0.85));
    for (const sgn of [-1, 1]) {
      const px = sgn * paX;
      if (!seatClear(px, paZ, 0, 0.85, 0.85, paTop - 5.2, paTop + 1.0)) continue;
      pushM(stageRig, px, paTop, paZ, 0, 1.35, 0.22, 0.95);
      const hangerH = Math.max(0.3, trussY - paTop);
      pushM(stageRig, px, paTop + hangerH / 2, paZ, 0, 0.10, hangerH, 0.10);
      for (let k = 0; k < 8; k++) {
        pushM(spkBoxes, px, paTop - 0.45 - k * 0.42, paZ + Math.pow(k, 1.4) * 0.03, 0, 1.25, 0.34, 0.72, 0.08 + k * 0.055);
      }
    }
  }

  return {
    parapets, fascia, glassPanels, rails, posts,
    underWalls, pilasters, sideCaps, concourses, rearWalls,
    stairs, strips, vomTunnels, vomHeaders, vomSigns,
    cols, trusses, canopies, canopyLips,
    darkMetal, spkBoxes, beacons, fohParts, fohGlow,
    stageRig
  };
}

// 細節層：主鏡頭和比較鏡頭（cam2）要 enable 這一層才看得到；LED 的觀眾鏡頭（ccam，0 和 3）不拍
const LAYER_DETAIL = 4;

// ceilingGroup：跟 shell.js 的室內屋頂共用的群組（俯瞰時整組隱藏），呼叫端自己加進 scene；沒傳就自己建一個加進去
export function buildVenueArch({ scene, venue, prod, seats, zStage, big, ceilingGroup = null, bowl = null }) {
  const g = collectVenueArch({ venue, prod, seats, zStage, big, bowl });
  const box = new BoxGeometry(1, 1, 1);
  // 露天棚頂面：正面朝下（-Y）並帶細微結構頂點色（內緣略亮、外緣受陰影壓暗），改用受光 PBR 反應場燈與舞台反光
  const canopyGeo = new PlaneGeometry(1, 1, 2, 2);
  canopyGeo.rotateX(Math.PI / 2);
  {
    const cp = canopyGeo.attributes.position;
    const cc = new Float32Array(cp.count * 3);
    for (let i = 0; i < cp.count; i++) {
      const zNorm = cp.getZ(i) + 0.5; // 0 外緣（靠結構柱）→ 1 內緣（朝場內）
      const rib = Math.abs(cp.getX(i)) > 0.25 ? 0.9 : 1.0;
      const k = (0.68 + 0.42 * zNorm) * rib;
      cc[i * 3] = cc[i * 3 + 1] = cc[i * 3 + 2] = k;
    }
    canopyGeo.setAttribute("color", new BufferAttribute(cc, 3));
  }

  // 假的環境遮蔽：方塊下緣暗、上緣亮，用頂點色乘上 instanceColor，再以世界座標三平面清水模微紋理避免長牆貼圖拉伸
  const aoBox = new BoxGeometry(1, 1, 1);
  const aoPos = aoBox.attributes.position;
  const aoCol = new Float32Array(aoPos.count * 3);
  for (let i = 0; i < aoPos.count; i++) {
    const k = aoPos.getY(i) > 0 ? 1.12 : 0.42;
    aoCol[i * 3] = aoCol[i * 3 + 1] = aoCol[i * 3 + 2] = k;
  }
  aoBox.setAttribute("color", new BufferAttribute(aoCol, 3));
  // 建築結構採介電 PBR（roughness 0.86 / metalness 0.02）＋ 1:1 世界座標清水模微粒與 2.4m 模板縫，0 額外 draw call、長牆不拉伸
  const aoMat = applyWorldConcrete(new MeshStandardMaterial({ vertexColors: true, roughness: 0.86, metalness: 0.02, envMapIntensity: 0.82 }));

  const meshes = [
    // 結構（不透明、受光）
    makeColoredInstanced(aoBox, aoMat, [
      ["#585d68", g.parapets],
      ["#8c9099", g.fascia],
      ["#2c303a", g.underWalls],
      ["#707580", g.pilasters],
      ["#4a4f5a", g.sideCaps],
      ["#545964", g.concourses],
      ["#42464f", g.rearWalls],
      ["#606570", g.vomHeaders],
      ["#4c515c", g.cols],
      ["#282c34", g.darkMetal],
      ["#181b22", g.spkBoxes],
      ["#242832", g.fohParts],
      ["#565c68", g.stageRig]
    ]),
    // 細節（不透明、受光）
    makeColoredInstanced(aoBox, aoMat, [
      ["#7c818c", g.stairs],
      ["#a8adb8", g.rails],
      ["#7e8490", g.posts]
    ], LAYER_DETAIL),
    // 不受光的不透明件：門洞、警示燈
    makeColoredInstanced(box, new MeshBasicMaterial({}), [
      ["#0b0d12", g.vomTunnels],
      ["#ef4444", g.beacons]
    ]),
    // 半透明：看台前排玻璃護欄改用低粗糙度 Standard 材質以承接 PMREM 場館反射高光
    makeInstanced(box, new MeshStandardMaterial({ color: "#cfe0f2", roughness: 0.14, metalness: 0.12, transparent: true, opacity: 0.22, depthWrite: false }), g.glassPanels, LAYER_DETAIL),
    makeInstanced(box, new MeshBasicMaterial({ color: "#38bdf8", transparent: true, opacity: 0.72 }), g.fohGlow)
  ];
  for (const m of meshes) if (m) scene.add(m);

  // 非常口出口燈與走道階梯燈條：各用獨立材質並回傳，呼叫端可在場燈暗下時調亮（不吃 tone mapping）
  const exitMat = new MeshBasicMaterial({ color: "#247a58", toneMapped: false });
  const exitMesh = makeInstanced(box, exitMat, g.vomSigns);
  if (exitMesh) scene.add(exitMesh);
  const stripsMat = new MeshBasicMaterial({ color: "#c8b078", transparent: true, opacity: 0.25, toneMapped: false });
  const stripsMesh = makeInstanced(box, stripsMat, g.strips, LAYER_DETAIL);
  if (stripsMesh) scene.add(stripsMesh);

  if (!ceilingGroup) {
    ceilingGroup = new Group();
    scene.add(ceilingGroup);
  }
  const cBatches = [
    [box, new MeshStandardMaterial({ color: "#5a606c", roughness: 0.42, metalness: 0.65, envMapIntensity: 0.9 }), g.trusses],
    [canopyGeo, new MeshStandardMaterial({ color: "#505766", vertexColors: true, roughness: 0.68, metalness: 0.14, envMapIntensity: 0.8, side: FrontSide }), g.canopies],
    [box, new MeshStandardMaterial({ color: "#3a3f4a", roughness: 0.46, metalness: 0.55, envMapIntensity: 0.85 }), g.canopyLips]
  ];
  for (const [geo, mat, mats] of cBatches) {
    const m = makeInstanced(geo, mat, mats, LAYER_DETAIL);
    if (m) ceilingGroup.add(m);
  }

  if (venue.id === "taipei-dome" && venue.frames) {
    buildTaipeiDetails({ scene, venue });
  } else if (venue.id === "tokyo-dome") {
    buildTokyoDetails({ scene, venue });
  } else if (venue.id === "kyocera-dome-osaka") {
    buildKyoceraDetails({ scene, venue });
  } else if (venue.id === "ntsu-arena") {
    buildNtsuDetails({ scene, venue });
  } else if (venue.id === "nissan-stadium") {
    buildNissanDetails({ scene, venue });
  } else if (venue.id === "ariake-arena") {
    buildAriakeDetails({ scene, ceilingGroup });
  } else if (venue.id === "asue-arena-osaka") {
    buildAsueDetails({ scene, ceilingGroup });
  } else if (venue.id === "port-messe-nagoya") {
    buildNagoyaDetails({ scene, ceilingGroup });
  }

  return { ceilingGroup, stripsMat: stripsMesh ? stripsMat : null, exitMat: exitMesh ? exitMat : null };
}
