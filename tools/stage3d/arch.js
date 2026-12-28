// 3D 場館建築細節（共用，套用於所有場館）：
//   前排玻璃＋金屬扶手欄杆、淡灰混凝土樓板前緣樑（Fascia）與低層看台落地裙牆、下層封實背陰通道牆＋混凝土壁柱、
//   看台兩端實心收邊側牆（Side Caps）、室內場館低層環形角牆封閉、
//   雙踏階混凝土區間與區內走道樓梯＋微亮安全條、後段進場通道門洞（Vomitory）與轉播室、
//   舞台燈架與曲線吊掛音響（Line Array）、大型露天體育場外圈結構柱與環形屋頂棚架（ceilingGroup，尺寸讀 venue.shell.canopy）、
//   以及場內延遲音響塔（Delay Towers）與控台（FOH）。室內場館的屋頂、鋼構、頂棚燈在 shell.js。
// 所有物件建立前都會用空間網格（seatClear）檢查是否碰觸任何座位，確保不穿模、不卡在座位上；
// 全部用 InstancedMesh 批次繪製且關閉 raycast，確保不吃掉座位點擊事件、極少 draw call。
import {
  BoxGeometry, PlaneGeometry, Group, InstancedMesh, Object3D,
  MeshLambertMaterial, MeshBasicMaterial, FrontSide, Color, BufferAttribute
} from "three";
import { roofY as calcRoofY } from "./roof.js";
import { buildTaipeiDetails } from "./taipei-details.js";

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
// 回傳函式 (cx, cz, yaw, halfW, halfD, yb, yTop) → 不擋視線的最低牆底（每次抬 0.5m，最高到 yTop - 1.2），抬了還是擋就回傳 null。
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
  // 計數排序：start[b]–start[b + 1] 是第 b 格的座位
  const targets = points.map(([x, y, z]) => {
    const bins = new Uint16Array(n), start = new Uint32Array(SIGHT_BINS + 1), order = new Uint32Array(n);
    for (let i = 0; i < n; i++) start[(bins[i] = binOf(Math.atan2(sold[i].x - x, sold[i].z - z))) + 1]++;
    for (let b = 0; b < SIGHT_BINS; b++) start[b + 1] += start[b];
    const fill = start.slice();
    for (let i = 0; i < n; i++) order[fill[bins[i]]++] = i;
    return { x, y, z, start, order };
  });

  return (cx, cz, yaw, halfW, halfD, yb, yTop) => {
    const ax = Math.cos(yaw), az = -Math.sin(yaw), nx = Math.sin(yaw), nz = Math.cos(yaw);
    const maxYb = yTop - 1.2;
    const w = halfW + 0.02, d = halfD + 0.02;
    let need = yb;
    for (const t of targets) {
      // 目標在牆的座標系裡的位置（u 沿牆、v 朝場內）
      const tu = (t.x - cx) * ax + (t.z - cz) * az, tv = (t.x - cx) * nx + (t.z - cz) * nz;
      // 四個角張開的角度範圍（以牆中心的方位為準，避免跨過 ±180°）
      const mid = Math.atan2(cx - t.x, cz - t.z);
      let lo = 0, hi = 0;
      for (const su of [-w, w]) for (const sv of [-d, d]) {
        let a = Math.atan2(cx + ax * su + nx * sv - t.x, cz + az * su + nz * sv - t.z) - mid;
        if (a > Math.PI) a -= TAU; else if (a < -Math.PI) a += TAU;
        if (a < lo) lo = a;
        if (a > hi) hi = a;
      }
      const b0 = Math.floor(((mid + lo + Math.PI) / TAU) * SIGHT_BINS), b1 = Math.floor(((mid + hi + Math.PI) / TAU) * SIGHT_BINS);
      for (let b = b0; b <= b1; b++) {
        const bin = ((b % SIGHT_BINS) + SIGHT_BINS) % SIGHT_BINS;
        for (let k = t.start[bin]; k < t.start[bin + 1]; k++) {
          const s = sold[t.order[k]];
          // 視線（目標 → 座位）和牆的平面範圍相交的那一段 [k0, k1]
          const du = (s.x - cx) * ax + (s.z - cz) * az - tu, dv = (s.x - cx) * nx + (s.z - cz) * nz - tv;
          let k0 = 0, k1 = 1;
          if (Math.abs(du) > 1e-9) {
            const p = (-w - tu) / du, q = (w - tu) / du;
            k0 = Math.max(k0, Math.min(p, q)); k1 = Math.min(k1, Math.max(p, q));
          } else if (Math.abs(tu) > w) continue;
          if (Math.abs(dv) > 1e-9) {
            const p = (-d - tv) / dv, q = (d - tv) / dv;
            k0 = Math.max(k0, Math.min(p, q)); k1 = Math.min(k1, Math.max(p, q));
          } else if (Math.abs(tv) > d) continue;
          if (k0 > k1) continue;
          for (const eye of EYES) {
            const dy = s.y + eye - t.y, ya = t.y + dy * k0, yc = t.y + dy * k1;
            // 從牆頂上方或目前的牆底下面過去就沒擋到；不然牆底要抬到視線上面
            if (Math.min(ya, yc) > yTop) continue;
            while (Math.max(ya, yc) >= need) {
              need += 0.5;
              if (need > maxYb) return null;
            }
          }
        }
      }
    }
    return need;
  };
}

export function collectVenueArch({ venue, prod, seats, zStage, big }) {
  const cell = 2;
  const gridKey = (gx, gz) => gx * 65536 + gz;   // 數字鍵比字串鍵快，八萬席的場館差很多
  const grid = new Map();
  const standRowsByPart = new Map();
  let maxStandY = 0;
  let minStandY = Infinity;
  let floorMinZ = Infinity, floorMaxZ = -Infinity, hasFloor = false;
  const floorXs = new Set(), floorZs = new Set();

  for (let i = 0; i < seats.length; i++) {
    const s = seats[i];
    const gk = gridKey(Math.floor(s.x / cell), Math.floor(s.z / cell));
    let bucket = grid.get(gk);
    if (!bucket) { bucket = []; grid.set(gk, bucket); }
    bucket.push(s);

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

    const pk = `${s.block}|${s.yaw.toFixed(2)}`;
    let byRow = standRowsByPart.get(pk);
    if (!byRow) { byRow = new Map(); standRowsByPart.set(pk, byRow); }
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
    const rad = Math.hypot(halfW, halfD) + 0.35;
    const x0 = Math.floor((cx - rad) / cell), x1 = Math.floor((cx + rad) / cell);
    const z0 = Math.floor((cz - rad) / cell), z1 = Math.floor((cz + rad) / cell);
    for (let gx = x0; gx <= x1; gx++) {
      for (let gz = z0; gz <= z1; gz++) {
        const list = grid.get(gridKey(gx, gz));
        if (!list) continue;
        for (let i = 0; i < list.length; i++) {
          const s = list[i];
          if (s.y + 2.1 <= yMin || s.y >= yMax) continue;
          const dx = s.x - cx, dz = s.z - cz;
          const u = dx * ax + dz * az, v = dx * nx + dz * nz;
          if (Math.abs(u) < halfW + 0.23 && Math.abs(v) < halfD + 0.22) return false;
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
        const list = grid.get(gridKey(gx, gz));
        if (!list) continue;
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
  for (const byRow of standRowsByPart.values()) {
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

  const d = new Object3D();
  d.rotation.order = "YXZ";   // 先繞方塊自己的 x 軸傾斜（rx）再轉方位（yaw）；預設的 XYZ 會變成繞場館的 x 軸傾斜
  const pushM = (arr, x, y, z, yaw, sx, sy, sz, rx = 0) => {
    d.position.set(x, y, z);
    d.rotation.set(rx, yaw, 0);
    d.scale.set(sx, sy, sz);
    d.updateMatrix();
    arr.push(d.matrix.clone());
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

  function addDoubleStair(cx, y, cz, r, sw, dyRow, withStrip) {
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

  for (let pi = 0; pi < parts.length; pi++) {
    const part = parts[pi];
    const { rows, partT0, partT1, partMid, partW } = part;
    const r0 = rows[0], rb = rows[rows.length - 1];
    const fullW = partW + 0.42;
    // 扇形區（大巨蛋等前排窄、後排寬）：前緣護牆與欄杆改用最前排實際寬度，避免兩端伸進相鄰區座位而被跳過
    const fLo = (bar4 ? r0.t0 : partT0) - 0.21, fHi = (bar4 ? r0.t1 : partT1) + 0.21;
    const frontW = fHi - fLo;
    const nBays = Math.max(1, Math.round(frontW / 7.5));
    const bayW = frontW / nBays;

    // 1. 分跨（~7.5m）建立前緣水泥樑（Fascia）／落地裙牆、玻璃扶手欄杆、以及下層封實背陰通道牆與壁柱
    //    大巨蛋（continuousBowl）改由 taipei-details.js 繪製無縫連續碗體、界外斜牆與全層欄杆，避免斜切區產生斷裂單排短牆與鏤空
    const bayBots = [];
    for (let b = 0; !continuousBowl && b < nBays; b++) {
      const bayT = fLo + (b + 0.5) * bayW;
      const bc = bayCenter(r0, partMid, bayT);
      const rx = bc.x + r0.nx * 0.50, rz = bc.z + r0.nz * 0.50;
      const skirtOk = r0.y <= 6.5 && seatClear(rx, rz, r0.yaw, bayW / 2 - 0.02, 0.20, 0.2, r0.y - 0.1);
      if (skirtOk) {
        pushM(parapets, rx, (r0.y + 0.45) / 2, rz, r0.yaw, bayW, r0.y + 0.45, 0.28);
        if (seatClear(rx, rz, r0.yaw, bayW / 2 - 0.02, 0.18, r0.y + 0.1, r0.y + 0.55)) {
          pushM(fascia, rx, r0.y + 0.29, rz, r0.yaw, bayW, 0.32, 0.34);
        }
        addBalustrade(rx, rz, r0.yaw, r0.ax, r0.az, bayW, r0.y + 0.45);
        frontWallLines.push({ x: rx, z: rz, nx: r0.nx, nz: r0.nz, hw: bayW / 2 });
        bayBots.push(null);
      } else {
        const bx = rx - r0.nx * 1.25, bz = rz - r0.nz * 1.25;
        const paraH = (r0.y > 6.5 && seatClear(rx, rz, r0.yaw, bayW / 2 - 0.02, 0.14, r0.y + 0.45 - 2.2, r0.y + 1.0) && seatClear(bx, bz, r0.yaw, bayW / 2 - 0.02, 1.35, r0.y + 0.45 - 2.2, r0.y + 0.45)) ? 2.2
          : (r0.y > 4 && seatClear(rx, rz, r0.yaw, bayW / 2 - 0.02, 0.14, r0.y - 1.05, r0.y + 1.0) && seatClear(bx, bz, r0.yaw, bayW / 2 - 0.02, 1.35, r0.y - 1.05, r0.y + 0.45)) ? 1.5
          : 0.65;
        if (seatClear(rx, rz, r0.yaw, bayW / 2 - 0.02, 0.14, r0.y + 0.45 - paraH, r0.y + 1.0)) {
          pushM(fascia, rx, r0.y + 0.45 - paraH / 2, rz, r0.yaw, bayW, paraH, 0.24);
          addBalustrade(rx, rz, r0.yaw, r0.ax, r0.az, bayW, r0.y + 0.45);
          frontWallLines.push({ x: rx, z: rz, nx: r0.nx, nz: r0.nz, hw: bayW / 2 });
        }
        let yb = null;
        if (r0.y >= 4.0) {
          const ux = bc.x + r0.nx * 0.14, uz = bc.z + r0.nz * 0.14;
          const yTop = r0.y - 0.35;
          yb = findClearYBot(ux, uz, r0.yaw, bayW / 2 - 0.05, 0.24, yTop);
          // 牆後面（低層）的座位看籠子、主螢幕不能被擋：抬高牆底，抬了還是擋就整跨不做
          if (yb !== null) yb = sightYBot(ux, uz, r0.yaw, bayW / 2, 0.22, yb, yTop);
          if (yb !== null && yTop - yb >= 1.2) {
            pushM(underWalls, ux, yb + (yTop - yb) / 2, uz, r0.yaw, bayW, yTop - yb, 0.44);
          } else {
            yb = null;
          }
        }
        bayBots.push(yb);
      }
    }

    // 結構壁柱（Pilaster）：設於下層封實通道牆的分跨交界處（含兩端）
    if (!continuousBowl && r0.y >= 4.0) {
      for (let p = 0; p <= nBays; p++) {
        const ybL = p > 0 ? bayBots[p - 1] : null;
        const ybR = p < nBays ? bayBots[p] : null;
        const ybWall = ybL !== null && ybR !== null ? Math.max(ybL, ybR) : (ybL !== null ? ybL : ybR);
        if (ybWall === null) continue;
        const pT = fLo + p * bayW;
        const pc = bayCenter(r0, partMid, pT);
        const px = pc.x + r0.nx * 0.22, pz = pc.z + r0.nz * 0.22;
        const yTop = r0.y - 0.35;
        // 壁柱比牆凸出 0.33m、兩端多出半根，自己再檢查一次視線
        const yb = sightYBot(px, pz, r0.yaw, 0.26, 0.25, ybWall, yTop);
        if (yb !== null && yTop - yb >= 1.2 && seatClear(px, pz, r0.yaw, 0.28, 0.28, yb + 0.08, yTop)) {
          pushM(pilasters, px, yb + (yTop - yb) / 2, pz, r0.yaw, 0.52, yTop - yb, 0.50);
        }
      }
    }

    // 1b. 同段前後區之間的橫向走道樓板＋前緣缺席平台補實＋後段前緣欄杆與前緣樑
    for (let ri = 0; ri < rows.length - 1; ri++) {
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
              const fc = bayCenter(r0, partMid, fLo + (b + 0.5) * cW);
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

    // 1c. 實心兩側收邊側牆（Side Caps）：僅封住真正開放的看台側緣，自動避開圓形／多角形相鄰看台區（間距 < 1.9m 不封）
    for (const sgn of continuousBowl ? [] : [-1, 1]) {
      const tEdge = sgn < 0 ? partT0 - 0.52 : partT1 + 0.52;
      const e0 = bayCenter(r0, partMid, tEdge);
      const yBaseGuess = r0.y <= 6.5 ? 0 : Math.max(0, r0.y - 2.6);
      const midR = rows[Math.floor(rows.length / 2)];
      const tProbe = sgn < 0 ? midR.t0 - 2.25 : midR.t1 + 2.25;
      const probeMid = bayCenter(midR, partMid, tProbe);
      if (!seatClear(probeMid.x, probeMid.z, r0.yaw, 1.65, 1.5, midR.y - 1.2, midR.y + 1.4)) continue;
      for (let ri = 0; ri < rows.length; ri++) {
        const r = rows[ri];
        const rc = bayCenter(r, partMid, tEdge);
        const yBotCap = findClearYBot(rc.x, rc.z, r.yaw, 0.17, 0.46, r.y + 0.2);
        const yBot = yBotCap !== null ? Math.max(yBaseGuess, yBotCap) : r.y - 1.6;
        const capH = r.y + 0.25 - yBot;
        if (capH > 0.6 && seatClear(rc.x, rc.z, r.yaw, 0.17, 0.48, yBot + 0.05, r.y + 0.45)) {
          pushM(sideCaps, rc.x, yBot + capH / 2, rc.z, r.yaw, 0.34, capH, 0.96);
        }
      }
      // 順便補第一排最前緣的小轉角閉合
      if (e0 && r0.y > 4 && seatClear(e0.x + r0.nx * 0.25, e0.z + r0.nz * 0.25, r0.yaw, 0.17, 0.23, yBaseGuess + 0.1, r0.y + 0.45)) {
        const eh = r0.y + 0.45 - yBaseGuess;
        pushM(sideCaps, e0.x + r0.nx * 0.25, yBaseGuess + eh / 2, e0.z + r0.nz * 0.25, r0.yaw, 0.30, eh, 0.46);
      }
    }

    // 1d. 看台最後一排後方的封背牆與下層走道平台（收掉踏階背後與上下層間鏤空）
    const rearW = fullW + 0.6, rearH = openRoof ? Math.min(4.5, rb.y + 1.2) : Math.min(6.0, rb.y + 2.4);
    const rbMid = bayCenter(rb, partMid, partMid);
    const rBays = continuousBowl ? 0 : Math.max(1, Math.round(rearW / 7.5));
    const rbW = rearW / rBays;
    for (let b = 0; b < rBays; b++) {
      const offT = -rearW / 2 + (b + 0.5) * rbW;
      const bx = rbMid.x + rb.ax * offT - rb.nx * 0.85;
      const bz = rbMid.z + rb.az * offT - rb.nz * 0.85;
      if (seatClear(bx, bz, rb.yaw, rbW / 2 - 0.04, 0.25, rb.y + 1.4 - rearH, rb.y + 1.6)) {
        pushM(rearWalls, bx, rb.y + 1.4 - rearH / 2, bz, rb.yaw, rbW, rearH, 0.35);
      }
      // 中低層看台後方加一條背後通道平台，避免高層視角看進與外牆之間的縫隙
      if (!openRoof && rb.y < maxStandY - 2.0) {
        const deckX = rbMid.x + rb.ax * offT - rb.nx * 2.1;
        const deckZ = rbMid.z + rb.az * offT - rb.nz * 2.1;
        if (seatClear(deckX, deckZ, rb.yaw, rbW / 2 - 0.06, 1.15, rb.y - 0.8, rb.y + 0.3)) {
          pushM(concourses, deckX, rb.y - 0.35, deckZ, rb.yaw, rbW, 0.8, 2.4);
        }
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
          addDoubleStair(sx, r.y, sz, r, sw, dyRow, ri % 2 === 0);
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
      const sw = Math.min(0.76, gap - 0.08);
      if (sw >= 0.34) {
        const sx = eX + r.ax * (gap / 2), sz = eZ + r.az * (gap / 2);
        const ok = addDoubleStair(sx, r.y, sz, r, sw, dyRow, ri % 2 === 0);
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
        const wh = minStandY + 0.45;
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

    // 控台：製作有寫 foh 就照它的位置和大小（大巨蛋在地板中間），沒寫就放地板最後面
    const own = zStage && prod && prod.venues && prod.venues[venue.id] && prod.venues[venue.id].foh;
    const fohX = own ? own.at[0] : 0, fohZ = own ? zStage(own.at[1]) : Math.min(floorMaxZ + 4.5, fHalfD - 3.5), fw = own ? own.w - 0.6 : 9.0, fd = own ? own.d - 0.4 : 5.0, fh = (own && own.h) || 3.0;
    if (seatClear(fohX, fohZ, 0, fw / 2 + 0.2, fd / 2 + 0.2, -0.5, fh + 1)) {
      fohDone = !!own;
      pushM(fohParts, fohX, fh / 2, fohZ, 0, fw, fh, fd);
      pushM(fohParts, fohX, fh + 0.15, fohZ, 0, fw + 0.6, 0.24, fd + 0.4);
      pushM(fohGlow, fohX, Math.min(1.35, fh * 0.55), fohZ - (own ? fd / 2 - 0.1 : 1.6), 0, Math.min(5.5, fw * 0.72), 0.18, 0.35);
    }
  }

  // 5b. 中小型館的控台：位置讀製作的設定（productions/ 的 foh，推測），沒寫就不畫。
  //     只有矮平台、桌子、設備箱和幾片螢幕光，最高 1.3m：不搭棚，後面看台坐著也看得過去
  const foh = prod && prod.venues && prod.venues[venue.id] && prod.venues[venue.id].foh;
  if (foh && zStage && !fohDone) {
    const [fx, fz] = [foh.at[0], zStage(foh.at[1])], { w, d } = foh;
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
export function buildVenueArch({ scene, venue, prod, seats, zStage, big, ceilingGroup = null }) {
  const g = collectVenueArch({ venue, prod, seats, zStage, big });
  const box = new BoxGeometry(1, 1, 1);
  // 露天棚頂面：正面朝下（-Y）並帶細微結構頂點色（內緣略亮、外緣受陰影壓暗），改用受光 MeshLambertMaterial 反應場燈與舞台反光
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

  // 假的環境遮蔽：方塊下緣暗、上緣亮，用頂點色乘上 instanceColor
  const aoBox = new BoxGeometry(1, 1, 1);
  const aoPos = aoBox.attributes.position;
  const aoCol = new Float32Array(aoPos.count * 3);
  for (let i = 0; i < aoPos.count; i++) {
    const k = aoPos.getY(i) > 0 ? 1.12 : 0.42;
    aoCol[i * 3] = aoCol[i * 3 + 1] = aoCol[i * 3 + 2] = k;
  }
  aoBox.setAttribute("color", new BufferAttribute(aoCol, 3));
  const aoMat = new MeshLambertMaterial({ vertexColors: true });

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
    // 半透明
    makeInstanced(box, new MeshBasicMaterial({ color: "#cfe0f2", transparent: true, opacity: 0.2, depthWrite: false }), g.glassPanels, LAYER_DETAIL),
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
    [box, new MeshLambertMaterial({ color: "#5a606c" }), g.trusses],
    [canopyGeo, new MeshLambertMaterial({ color: "#505766", vertexColors: true, side: FrontSide }), g.canopies],
    [box, new MeshLambertMaterial({ color: "#3a3f4a" }), g.canopyLips]
  ];
  for (const [geo, mat, mats] of cBatches) {
    const m = makeInstanced(geo, mat, mats, LAYER_DETAIL);
    if (m) ceilingGroup.add(m);
  }

  if (venue.id === "taipei-dome" && venue.frames) {
    buildTaipeiDetails({ scene, venue });
  }

  return { ceilingGroup, stripsMat: stripsMesh ? stripsMat : null, exitMat: exitMesh ? exitMat : null };
}
