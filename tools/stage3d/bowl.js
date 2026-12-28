// 看台碗體（venue3d.js 的踏階、arch.js 的護牆與側牆、arch.test.mjs 共用）：從座位資料算出每一排、排跟排的關係和踏階方塊
//   1. 落地：正下方、正後方都沒有更低的座位＝地面支撐的看台，踏階一路做到地面（底下不懸空）；懸挑層維持薄踏階，不壓到下層觀眾頭頂
//   2. 相接（links）：圓弧、U 形、切角場館相鄰兩區有夾角，越往後排縫越寬。把兩區同高度那一排的端點直接連起來補一塊踏面，縫就密合
//   3. 前後：踏階深度照實際排距；最後幾排比前一排窄時（例如只剩中間幾席）踏面補到前一排的寬度
// 只看座位的位置，不改座位；臺北大巨蛋的碗體在 taipei-details.js，不用這裡的踏階
const CELL = 4;
const key = (gx, gz) => gx * 65536 + gz;
const TREAD_FRONT = 0.375, TREAD_BACK = 0.575, TREAD_SIDE = 0.35;   // 踏階超出座位中心：前、後、左右
const THIN = 2.2;            // 懸挑層踏階的厚度
const LINK_MAX = 11;         // 相鄰區端點最遠隔多少還算同一圈看台（公尺）
const PARALLEL_MAX = 9;      // 同方向並排的兩區隔這麼遠就是各自獨立的看台（名古屋的可動階段席），不接
const FILL_MAX = 4;          // 比前一排窄這麼多以內就把踏面補齊，再多就是另外的缺口（門洞、收邊）

function makeGrid() {
  const map = new Map();
  return {
    add(x, z, v) {
      const k = key(Math.floor(x / CELL), Math.floor(z / CELL)), b = map.get(k);
      if (b) b.push(v); else map.set(k, [v]);
    },
    // 對 (x, z) 半徑 r 內的格子逐一呼叫 fn；fn 回傳 true 就停
    near(x, z, r, fn) {
      const x0 = Math.floor((x - r) / CELL), x1 = Math.floor((x + r) / CELL), z0 = Math.floor((z - r) / CELL), z1 = Math.floor((z + r) / CELL);
      for (let gx = x0; gx <= x1; gx++) for (let gz = z0; gz <= z1; gz++) {
        const b = map.get(key(gx, gz));
        if (b) for (let i = 0; i < b.length; i++) if (fn(b[i])) return true;
      }
      return false;
    }
  };
}

export const partKey = s => `${s.block}|${s.yaw.toFixed(2)}`;

export function collectBowl(seats) {
  const grid = makeGrid(), partMap = new Map();
  for (let i = 0; i < seats.length; i++) {
    const s = seats[i];
    grid.add(s.x, s.z, s);
    if (s.kind === "floor") continue;
    const pk = partKey(s);
    let byRow = partMap.get(pk);
    if (!byRow) partMap.set(pk, byRow = new Map());
    let r = byRow.get(s.row);
    if (!r) byRow.set(s.row, r = { block: s.block, row: s.row, y: s.y, yaw: s.yaw, ax: Math.cos(s.yaw), az: -Math.sin(s.yaw), nx: Math.sin(s.yaw), nz: Math.cos(s.yaw), t0: Infinity, t1: -Infinity, v: 0, n: 0 });
    const t = s.x * r.ax + s.z * r.az;
    if (t < r.t0) r.t0 = t;
    if (t > r.t1) r.t1 = t;
    r.v += s.x * r.nx + s.z * r.nz;
    r.n++;
  }
  const parts = [], rows = [];
  for (const [pk, byRow] of partMap) {
    const list = [...byRow.values()].sort((a, b) => a.y - b.y), part = { key: pk, rows: list };
    list.forEach((r, i) => {
      r.v /= r.n; r.i = i; r.part = part;
      r.link = [null, null];                       // [左端, 右端] 接到哪一排
      r.grounded = false;
      rows.push(r);
    });
    parts.push(part);
  }
  // 包在別區中間的小區（阿蘇的 RB 在 A 區正中央）：同一排的踏階已經由外面那區鋪好，不當成獨立看台收邊
  const same = new Map();
  for (const r of rows) {
    const k = `${r.yaw.toFixed(2)}|${r.y.toFixed(1)}`, l = same.get(k);
    if (l) l.push(r); else same.set(k, [r]);
  }
  for (const r of rows) r.inside = same.get(`${r.yaw.toFixed(2)}|${r.y.toFixed(1)}`).some(q => q.part !== r.part && Math.abs(q.v - r.v) < 0.25 && q.t0 < r.t0 && q.t1 > r.t1);
  for (const p of parts) p.inside = p.rows.every(r => r.inside);
  // 排上的點（t 沿排、v 朝場內）→ 場館座標
  const at = (r, t, dv = 0) => [r.ax * t + r.nx * (r.v + dv), r.az * t + r.nz * (r.v + dv)];

  // 方塊範圍（沿 yaw）裡、比 y 低至少 0.4m 的最高座位；沒有就是 -Infinity
  function highestBelow(x, z, yaw, hw, hd, y) {
    const ax = Math.cos(yaw), az = -Math.sin(yaw), nx = Math.sin(yaw), nz = Math.cos(yaw);
    let top = -Infinity;
    grid.near(x, z, Math.hypot(hw, hd) + 0.3, s => {
      if (s.y > y - 0.4 || s.y <= top) return false;
      const dx = s.x - x, dz = s.z - z;
      if (Math.abs(dx * ax + dz * az) < hw + 0.25 && Math.abs(dx * nx + dz * nz) < hd + 0.25) top = s.y;
      return false;
    });
    return top;
  }
  // 方塊會不會蓋到人（座位地板往上 2.1m）
  function hitsSeat(x, z, yaw, hw, hd, yMin, yMax) {
    const ax = Math.cos(yaw), az = -Math.sin(yaw), nx = Math.sin(yaw), nz = Math.cos(yaw);
    return grid.near(x, z, Math.hypot(hw, hd) + 0.3, s => {
      if (s.y + 2.1 <= yMin || s.y >= yMax) return false;
      const dx = s.x - x, dz = s.z - z;
      return Math.abs(dx * ax + dz * az) < hw + 0.23 && Math.abs(dx * nx + dz * nz) < hd + 0.2;
    });
  }

  // 每排約每 2m 取一點：找「這一排後面還有沒有更低的看台」用（有的話落地會變成擋在下層前面的牆）
  const samples = makeGrid();
  for (const r of rows) {
    const n = Math.max(1, Math.ceil((r.t1 - r.t0) / 2));
    for (let i = 0; i <= n; i++) { const [x, z] = at(r, r.t0 + ((r.t1 - r.t0) * i) / n); samples.add(x, z, { x, z, y: r.y }); }
  }
  function lowerBehind(x, z, yaw, hw, y) {
    const ax = Math.cos(yaw), az = -Math.sin(yaw), nx = Math.sin(yaw), nz = Math.cos(yaw);
    const L = 36, step = CELL * 2;
    for (let back = step / 2; back < L; back += step) {
      const cx = x - nx * back, cz = z - nz * back;
      const n = Math.max(1, Math.ceil((hw * 2) / step));
      for (let i = 0; i < n; i++) {
        const u0 = -hw + ((i + 0.5) * hw * 2) / n;
        if (samples.near(cx + ax * u0, cz + az * u0, step / 2, p => {
          if (p.y > y - 0.4) return false;
          const dx = p.x - x, dz = p.z - z;
          return Math.abs(dx * ax + dz * az) < hw && -(dx * nx + dz * nz) > 0.3;
        })) return true;
      }
    }
    return false;
  }
  // 上層看台（第 1 排就離地 9m 以上）左右多看 2.5m：斜後方下層的人看舞台也會經過這裡
  const upper = r => r.part.rows[0].y >= 9;
  // 這塊踏面能不能落地；不能的話最厚能做多厚：不壓到正下方和後面 6m 內下層觀眾的頭頂（不然會擋到他們往舞台看），
  // 但至少比排高（rise）厚一點，前後兩排之間才不會透光
  function base(x, z, yaw, hw, hd, y, rise, upper) {
    const below = highestBelow(x, z, yaw, hw, hd, y);
    if (below === -Infinity && !lowerBehind(x, z, yaw, hw + (upper ? 2.5 : 0), y)) return { grounded: true, h: y + 0.05 };
    const near = highestBelow(x - Math.sin(yaw) * 3, z - Math.cos(yaw) * 3, yaw, hw, hd + 3, y);
    return { grounded: false, h: Math.min(y + 0.05, near === -Infinity ? THIN : Math.max(0.35, rise + 0.08, Math.min(THIN, y - near - 2.1))) };
  }

  // ── 相接：每一排的右端找鄰區最近的左端，兩邊互相都是最近的才算 ──
  const ends = [makeGrid(), makeGrid()];
  for (const r of rows) {
    r.end = [at(r, r.t0), at(r, r.t1)];
    ends[0].add(r.end[0][0], r.end[0][1], r);
    ends[1].add(r.end[1][0], r.end[1][1], r);
  }
  function nearest(r, side) {
    const [x, z] = r.end[side], sg = side ? 1 : -1;
    let best = null, bestD = Infinity;
    ends[1 - side].near(x, z, LINK_MAX, q => {
      if (q.part === r.part || Math.abs(q.y - r.y) > 0.36 || q.nx * r.nx + q.nz * r.nz < 0.45) return false;
      const dx = q.end[1 - side][0] - x, dz = q.end[1 - side][1] - z, dist = Math.hypot(dx, dz);
      const u = sg * (dx * r.ax + dz * r.az), v = Math.abs(dx * r.nx + dz * r.nz);
      if (dist > LINK_MAX || u < 0.25 || v > 0.5 + u * 0.6) return false;
      if (dist > PARALLEL_MAX && q.nx * r.nx + q.nz * r.nz > 0.995) return false;
      const sc = dist + Math.abs(q.y - r.y) * 3;
      if (sc < bestD) { bestD = sc; best = q; }
      return false;
    });
    return best;
  }
  const links = [];   // { a 左邊那排, b 右邊那排, 中點, 方位, dist, prev／next 前後一排的 link }
  const leftOf = new Map();
  for (const r of rows) leftOf.set(r, nearest(r, 0));
  for (const r of rows) {
    const q = nearest(r, 1);
    if (!q || leftOf.get(q) !== r) continue;
    const [x0, z0] = r.end[1], [x1, z1] = q.end[0], dx = x1 - x0, dz = z1 - z0, dist = Math.hypot(dx, dz);
    const yaw = Math.atan2(-dz, dx), y = Math.min(r.y, q.y);
    const l = { a: r, b: q, x: (x0 + x1) / 2, z: (z0 + z1) / 2, yaw, ax: Math.cos(yaw), az: -Math.sin(yaw), nx: Math.sin(yaw), nz: Math.cos(yaw), dist, y, grounded: false, next: null, prev: null };
    // 中間隔著舞台、出入口的地板席或別層的人就不接
    if (dist > 0.7 && hitsSeat(l.x, l.z, yaw, dist / 2 - 0.3, 0.2, y - 0.3, y - 0.01)) continue;
    r.link[1] = q.link[0] = l;
    links.push(l);
  }
  for (const l of links) {
    const an = l.a.part.rows[l.a.i + 1], bn = l.b.part.rows[l.b.i + 1];
    const nx = (an && an.link[1]) || null;
    if (nx && nx.b.part === l.b.part) { l.next = nx; nx.prev = l; }
    else if (bn && bn.link[0] && bn.link[0].a.part === l.a.part) { l.next = bn.link[0]; bn.link[0].prev = l; }
  }

  // 鄰區從更高的地方才開始（第 1 排比這排高）：這排旁邊是鄰區的前牆，不是走道
  const startsAbove = (q, r) => q.i === 0 && q.y > r.y + 0.1;
  // 這一端是不是真正開放的看台側緣：沒接到鄰區，外側 1.8m 內同高度也沒有別區（有的話是走道，不封）
  for (const r of rows) r.open = [0, 1].map(side => {
    if (r.link[side]) return false;
    const [x, z] = r.end[side], sg = side ? 1 : -1;
    return !ends.some(g => g.near(x, z, 2.2, q => q.part !== r.part && Math.abs(q.y - r.y) <= 1.2 && !startsAbove(q, r) && q.end.some(e => {
      const dx = e[0] - x, dz = e[1] - z, u = sg * (dx * r.ax + dz * r.az);
      return u > 0.3 && u < 2.05 && Math.abs(dx * r.nx + dz * r.nz) < 0.65;
    })));
  });
  // 沒接上（兩區高度錯開）但旁邊 2.6m 內有鄰區的那一端：踏階往鄰區延伸半個間距，中間不留縫
  function halfGap(r, side) {
    const [x, z] = r.end[side], sg = side ? 1 : -1;
    let gap = Infinity;
    for (const g of ends) g.near(x, z, 2.6, q => {
      if (q.part === r.part || Math.abs(q.y - r.y) > 7 || startsAbove(q, r)) return false;
      for (const e of q.end) {
        const dx = e[0] - x, dz = e[1] - z, u = sg * (dx * r.ax + dz * r.az);
        if (u > 0.2 && u < 2.6 && Math.abs(dx * r.nx + dz * r.nz) < 0.7 && u < gap) gap = u;
      }
      return false;
    });
    const add = gap < 2.6 ? Math.max(0, gap / 2 + 0.12 - TREAD_SIDE) : 0;
    if (add < 0.05) return 0;
    const [mx, mz] = at(r, side ? r.hi + add / 2 : r.lo - add / 2);
    return hitsSeat(mx, mz, r.yaw, add / 2, 0.3, r.y - 0.35, r.y - 0.01) ? 0 : add;
  }

  // ── 踏階方塊 ──
  const treads = [];
  const push = (r, x, z, w, back, y, b) => {
    const depth = TREAD_FRONT + back, off = (TREAD_FRONT - back) / 2;
    treads.push({ x: x + r.nx * off, y: y - b.h / 2, z: z + r.nz * off, yaw: r.yaw, w, h: b.h, d: depth, grounded: b.grounded });
  };
  for (const r of rows) {
    const list = r.part.rows, prev = list[r.i - 1], next = list[r.i + 1];
    r.lo = r.t0 - TREAD_SIDE; r.hi = r.t1 + TREAD_SIDE;
    const pitch = next ? r.v - next.v : 0;
    const back = pitch > TREAD_BACK + TREAD_FRONT - 0.03 && pitch <= 1.35 ? pitch - TREAD_FRONT + 0.03 : TREAD_BACK;
    if (prev && prev.v - r.v < 1.35) {
      for (const [side, e, pe] of [[0, r.t0, prev.t0], [1, r.t1, prev.t1]]) {
        const d = side ? pe - e : e - pe;
        if (d < 0.3 || d > FILL_MAX) continue;
        const mid = (e + pe) / 2 + (side ? 0.4 : -0.4), [x, z] = at(r, mid);
        if (hitsSeat(x, z, r.yaw, Math.max(0.05, d / 2 - 0.1), 0.4, r.y - 0.5, r.y - 0.01) || hitsSeat(x, z, r.yaw, d / 2, 0.25, r.y - 0.01, r.y + 0.05)) continue;
        if (side) r.hi = pe + TREAD_SIDE; else r.lo = pe - TREAD_SIDE;
      }
    }
    if (!r.link[0]) r.lo -= halfGap(r, 0);
    if (!r.link[1]) r.hi += halfGap(r, 1);
    const w = r.hi - r.lo, [x, z] = at(r, (r.lo + r.hi) / 2), b = base(x, z, r.yaw, w / 2, 0.45, r.y, next ? next.y - r.y : 0, upper(r));
    r.grounded = b.grounded; r.bottom = r.y - b.h;
    push(r, x, z, w, back, r.y, b);
  }
  for (const l of links) {
    if (l.dist < 0.72) { l.grounded = l.a.grounded && l.b.grounded; l.bottom = Math.max(l.a.bottom, l.b.bottom); continue; }
    let back = TREAD_BACK;
    if (l.next) back = Math.max(back, Math.min(9, -((l.next.x - l.x) * l.nx + (l.next.z - l.z) * l.nz) - TREAD_FRONT + 0.06));
    let w = l.dist - 0.2;
    const off = (TREAD_FRONT - back) / 2, hd = (TREAD_FRONT + back) / 2;
    // 夾角大的時候方塊的角會碰到旁邊的椅子：收窄到不碰為止
    while (w > 0.3 && hitsSeat(l.x + l.nx * off, l.z + l.nz * off, l.yaw, w / 2, hd - 0.2, l.y - 0.35, l.y - 0.01)) w -= 0.2;
    if (w <= 0.3) continue;
    // 走道窄，正下方常常剛好也是下層的走道：兩邊的看台都落地才跟著落地，不然會變成立在下層走道裡的柱子
    const b = base(l.x, l.z, l.yaw, w / 2, 0.45, l.y, l.next ? l.next.y - l.y : 0, upper(l.a));
    if (b.grounded && !(l.a.grounded && l.b.grounded)) { b.grounded = false; b.h = Math.max(0.35, l.y - Math.max(l.a.bottom, l.b.bottom)); }
    l.grounded = b.grounded; l.bottom = l.y - b.h;
    push(l, l.x, l.z, w, back, l.y - 0.004, b);
  }
  return { rows, parts, links, treads, at, rowOf: new Map(rows.map(r => [`${r.part.key}|${r.row}`, r])) };
}

// 只有薄踏階的簡單版（臺北大巨蛋：底下另有一整片連續碗體）
export function rowTreads(seats) {
  const rows = new Map(), out = [];
  for (const s of seats) {
    if (s.kind === "floor") continue;
    const k = `${partKey(s)}|${s.row}`, list = rows.get(k);
    if (list) list.push(s); else rows.set(k, [s]);
  }
  for (const list of rows.values()) {
    const yaw = list[0].yaw, ax = Math.cos(yaw), az = -Math.sin(yaw);
    let t0 = Infinity, t1 = -Infinity, sx = 0, sz = 0;
    for (const s of list) { const t = s.x * ax + s.z * az; t0 = Math.min(t0, t); t1 = Math.max(t1, t); sx += s.x; sz += s.z; }
    const cx = sx / list.length, cz = sz / list.length, off = (t0 + t1) / 2 - (cx * ax + cz * az);
    out.push({ x: cx + ax * off - Math.sin(yaw) * 0.1, y: list[0].y - THIN / 2, z: cz + az * off - Math.cos(yaw) * 0.1, yaw, w: t1 - t0 + 0.7, h: THIN, d: 0.95 });
  }
  return out;
}
