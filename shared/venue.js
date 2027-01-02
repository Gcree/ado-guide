// 3D 場館頁的場館計算：從 venues/<id>.js 的看台描述算出每個座位的位置、對帳座位數、量距離角度、畫迷你座位圖。
// 不依賴 three.js，建置期（Node）、檢查腳本和瀏覽器共用。格式說明見 venues/ariake-arena.js 開頭。
(function (root, factory) {
  if (typeof module === "object" && module.exports) module.exports = factory();
  else root.ADO_VENUE = factory();
})(typeof globalThis !== "undefined" ? globalThis : this, function () {
  "use strict";

  const r2 = n => Math.round(n * 100) / 100;

  // like + rot180：複製另一區的段，位置和方向都轉 180 度（x, z → -x, -z）
  function resolveBlock(venue, block) {
    if (!block.like) return block;
    const src = venue.blocks.find(b => b.id === block.like);
    if (!src || src.like) throw new Error(`區 ${block.id} 的 like 指到 ${block.like}，找不到或也是 like`);
    const k = block.rot180 ? -1 : 1;
    return {
      ...src, ...block,
      parts: src.parts.map(p => ({ ...p, c: [k * p.c[0], k * p.c[1]], dir: [k * p.dir[0], k * p.dir[1]] })),
      mapLabel: block.mapLabel || (src.mapLabel && [k * src.mapLabel[0], k * src.mapLabel[1]]),
      skip: block.skip || []
    };
  }

  function blocks(venue) {
    return venue.blocks.map(b => resolveBlock(venue, b));
  }

  // 一段裡每個座號離段中心多遠（沿著 dir），走道算進去
  function slotOffsets(part) {
    const [lo, hi] = part.slots;
    const aisles = part.aisleAfter || [];
    const aw = part.aisleW || 0;
    const off = {};
    let s = 0;
    for (let n = lo; n <= hi; n++) {
      off[n] = s;
      s += part.pitch + (aisles.includes(n) ? aw : 0);
    }
    const mid = off[hi] / 2;
    for (const n in off) off[n] -= mid;
    return off;
  }

  // 排往外長的方向：跟 dir 垂直、離場館中心較遠的那一邊
  function outward(part) {
    const [dx, dz] = part.dir;
    const a = [dz, -dx];
    return a[0] * part.c[0] + a[1] * part.c[1] >= 0 ? a : [-dz, dx];
  }

  // 算出整個場館的座位：[{ block, level, kind, row, num, x, y, z, yaw }]
  //   y 是座位地板高度；yaw 是面向場內的方向（three.js 的 rotation.y）
  //   opts.retract：{ 區: 展開幾排 }，可動席沒展開的排不產生（預設全部展開）
  function buildSeats(venue, opts = {}) {
    const out = [];
    for (const block of blocks(venue)) {
      const blockSkip = block.skip || [];
      for (const part of block.parts) {
        const kind = part.kind || "fixed";
        const off = slotOffsets(part);
        const n = outward(part);
        const yaw = Math.atan2(-n[0], -n[1]);
        const skips = [...(part.skip || []), ...blockSkip];
        const deployed = kind === "retractable" && opts.retract && block.id in opts.retract ? opts.retract[block.id] : Infinity;
        for (const band of part.bands) {
          const [r0, r1] = band.rows;
          for (let row = r0; row <= r1; row++) {
            if (kind === "retractable" && row > deployed) continue;
            const ranges = (band.rowSeats && band.rowSeats[row]) || band.seats || [part.slots];
            const d = band.d0 + (row - r0) * band.dd;
            const y = band.y0 + (row - r0) * band.dy;
            for (const [a, b] of ranges) {
              for (let num = a; num <= b; num++) {
                if (!(num in off)) throw new Error(`${block.id} ${row} 排 ${num} 號不在座號範圍 ${part.slots.join("–")}`);
                if (skips.some(s => row >= s.rows[0] && row <= s.rows[1] && num >= s.seats[0] && num <= s.seats[1])) continue;
                const t = off[num];
                out.push({
                  block: block.id, level: band.level || part.level || block.level, kind, row, num,
                  x: r2(part.c[0] + part.dir[0] * t + n[0] * d),
                  y: r2(y),
                  z: r2(part.c[1] + part.dir[1] * t + n[1] * d),
                  yaw: r2(yaw)
                });
              }
            }
          }
        }
      }
    }
    return out;
  }

  // 各區座位數：{ fixed: { A: 88, … }, retractable: { … } }
  function countSeats(seats) {
    const c = { fixed: {}, retractable: {} };
    for (const s of seats) c[s.kind][s.block] = (c[s.kind][s.block] || 0) + 1;
    return c;
  }

  // 資料檢查：座位數對官方、同一個座位不重複、座位不互相重疊、不在地板上（固定席）、不穿過屋頂和外牆
  function validate(venue) {
    const errors = [];
    let seats;
    try { seats = buildSeats(venue); } catch (e) { return [e.message]; }
    const c = countSeats(seats);
    // 官方有各區座位數就逐區對；只有總數（例如 Asue アリーナ大阪）就對總數
    const perBlock = !!venue.official.fixed;
    for (const kind of perBlock ? ["fixed", "retractable"] : []) {
      const want = venue.official[kind] || {};
      for (const id of new Set([...Object.keys(want), ...Object.keys(c[kind])])) {
        if ((c[kind][id] || 0) !== want[id]) errors.push(`${id} 區${kind === "fixed" ? "固定席" : "可動席"}產生 ${c[kind][id] || 0} 席，官方是 ${want[id]} 席`);
      }
    }
    const sum = o => Object.values(o).reduce((a, b) => a + b, 0);
    if (perBlock) {
      if (sum(venue.official.fixed) !== venue.official.totalFixed) errors.push(`官方固定席各區加總 ${sum(venue.official.fixed)}，跟總數 ${venue.official.totalFixed} 不符`);
      if (venue.official.retractable && sum(venue.official.retractable) !== venue.official.totalRetractable) errors.push(`官方可動席各區加總跟總數不符`);
    } else {
      // 只有各層（大巨蛋）或各組（世運：同一個字母的區）的數字：逐層、逐組對
      const lv = venue.official.levels || {}, gr = venue.official.groups || {};
      for (const L of Object.keys(lv)) {
        const n = seats.filter(s => s.level === L).length;
        if (n !== lv[L]) errors.push(`${L} 產生 ${n} 席，官方是 ${lv[L]} 席`);
      }
      for (const L of Object.keys(gr)) for (const g of Object.keys(gr[L])) {
        const n = seats.filter(s => s.level === L && s.block.replace(/\d+$/, "") === g).length;
        if (n !== gr[L][g]) errors.push(`${L} ${g} 區產生 ${n} 席，資料是 ${gr[L][g]} 席`);
      }
      if (sum(c.fixed) !== venue.official.totalFixed) errors.push(`固定席產生 ${sum(c.fixed)} 席，官方總數是 ${venue.official.totalFixed} 席`);
      if (sum(c.retractable) !== (venue.official.totalRetractable || 0)) errors.push(`可動席產生 ${sum(c.retractable)} 席，官方總數是 ${venue.official.totalRetractable || 0} 席`);
    }

    const seen = new Set();
    for (const s of seats) {
      const key = `${s.block}-${s.row}-${s.num}`;
      if (seen.has(key)) errors.push(`${key} 重複`);
      seen.add(key);
    }
    // 重疊：同一層、水平距離 < 0.4m、高度差 < 0.3m 就算撞在一起
    const cell = 1;
    const grid = new Map();
    for (const s of seats) {
      const k = `${Math.floor(s.x / cell)},${Math.floor(s.z / cell)}`;
      if (!grid.has(k)) grid.set(k, []);
      grid.get(k).push(s);
    }
    let overlaps = 0;
    for (const s of seats) {
      const gx = Math.floor(s.x / cell), gz = Math.floor(s.z / cell);
      for (let i = -1; i <= 1; i++) for (let j = -1; j <= 1; j++) {
        for (const o of grid.get(`${gx + i},${gz + j}`) || []) {
          if (o === s || `${o.block}-${o.row}-${o.num}` <= `${s.block}-${s.row}-${s.num}`) continue;
          if (Math.hypot(o.x - s.x, o.z - s.z) < 0.4 && Math.abs(o.y - s.y) < 0.3) {
            if (overlaps++ < 5) errors.push(`${s.block} ${s.row} 排 ${s.num} 號和 ${o.block} ${o.row} 排 ${o.num} 號重疊`);
          }
        }
      }
    }
    if (overlaps > 5) errors.push(`…另外還有 ${overlaps - 5} 組重疊`);

    const { shell } = venue;
    const circle = shell.plan && shell.plan.shape === "circle" && shell.plan.r > 0 ? shell.plan : null;
    const [cx, cz] = (circle && circle.center) || [0, 0];
    for (const s of seats) {
      const key = `${s.block} ${s.row} 排 ${s.num} 號`;
      if (s.kind === "fixed" && onFloor(venue, s.x, s.z)) errors.push(`${key} 是固定席卻在地板範圍內`);
      if (Math.abs(s.x) > shell.walls.x || Math.abs(s.z) > shell.walls.z) errors.push(`${key} 在外牆外面`);
      if (circle && Math.hypot(s.x - cx, s.z - cz) > circle.r) errors.push(`${key} 在圓形外牆外面`);
      if (s.y + 2.2 > roofY(venue, s.x, s.z)) errors.push(`${key} 頭頂離屋頂不到 2.2m`);
    }
    return errors.slice(0, 40);
  }

  // 屋頂（天井面）在 (x, z) 的高度。中心點是 shell.plan.center（預設原點）
  //   open 露天、flat 平頂：固定 y0；cap 球冠：中心 y0、離中心 edgeR 處剛好 edgeY；其他（paraboloid、沒寫 profile）：y0 + k·d²
  function roofY(venue, x, z) {
    const r = venue.shell.roof;
    if (r.open || r.profile === "flat") return r.y0;
    const c = (venue.shell.plan && venue.shell.plan.center) || [0, 0];
    const dx = x - c[0], dz = z - c[1], d2 = dx * dx + dz * dz;
    if (r.profile === "cap") {
      const h = r.y0 - r.edgeY;
      if (h > 0 && r.edgeR > 0) {
        const R = (r.edgeR * r.edgeR + h * h) / (2 * h);
        return r.y0 - R + Math.sqrt(Math.max(0, R * R - Math.min(d2, R * R)));
      }
    }
    return r.y0 + (r.k || 0) * d2;
  }

  // 地板的外形：[[x, z], …]。預設是 w × d、四個角切掉 chamfer 的八邊形；球場、田徑場（扇形、跑道）寫 floor.shape
  function floorPoly(venue) {
    const f = venue.floor;
    if (f.shape) return f.shape;
    const hw = f.w / 2, hd = f.d / 2, ch = f.chamfer || 0;
    return [[-hw + ch, -hd], [hw - ch, -hd], [hw, -hd + ch], [hw, hd - ch], [hw - ch, hd], [-hw + ch, hd], [-hw, hd - ch], [-hw, -hd + ch]];
  }
  // 多邊形包圍盒快取＋快速點在多邊形內判斷（省去重複 Math.hypot 開根號與反覆建陣列）
  const polyBoxCache = new WeakMap();
  function polyBox(poly) {
    let b = polyBoxCache.get(poly);
    if (b) return b;
    let x0 = Infinity, x1 = -Infinity, z0 = Infinity, z1 = -Infinity;
    for (let i = 0; i < poly.length; i++) {
      const px = poly[i][0], pz = poly[i][1];
      if (px < x0) x0 = px; if (px > x1) x1 = px;
      if (pz < z0) z0 = pz; if (pz > z1) z1 = pz;
    }
    b = [x0, x1, z0, z1];
    polyBoxCache.set(poly, b);
    return b;
  }
  function pointInPoly(poly, box, x, z, inset, inset2) {
    if (x < box[0] + inset || x > box[1] - inset || z < box[2] + inset || z > box[3] - inset) return false;
    let inside = false;
    for (let i = 0, j = poly.length - 1; i < poly.length; j = i++) {
      const xi = poly[i][0], zi = poly[i][1], xj = poly[j][0], zj = poly[j][1];
      if ((zi > z) !== (zj > z) && x < ((xj - xi) * (z - zi)) / (zj - zi) + xi) inside = !inside;
    }
    if (!inside || !inset) return inside;
    for (let i = 0, j = poly.length - 1; i < poly.length; j = i++) {
      const ax = poly[j][0], az = poly[j][1], dx = poly[i][0] - ax, dz = poly[i][1] - az, l2 = dx * dx + dz * dz || 1;
      let t = ((x - ax) * dx + (z - az) * dz) / l2;
      if (t < 0) t = 0; else if (t > 1) t = 1;
      const rx = x - ax - t * dx, rz = z - az - t * dz;
      if (rx * rx + rz * rz < inset2) return false;
    }
    return true;
  }
  // 這一點在地板上嗎（inset：離地板邊緣至少幾公尺）
  function onFloor(venue, x, z, inset = 0) {
    const poly = floorPoly(venue);
    return pointInPoly(poly, polyBox(poly), x, z, inset, inset * inset);
  }

  // ── 沿著一條前緣曲線排一圈看台（棒球場、田徑場：大巨蛋、世運）──
  //   path(pts)：前緣折線 [[x, z], …]（照繞場的順序、取密一點，曲線每 1m 一點），回傳 { len, at(s, off) }：
  //     s 是從起點量的弧長，off 是從前緣往外退幾公尺 → { p: [x, z], n: 往外的法線 }
  //   section(P, spec)：一區＝一段直線上的座位，回傳 shared/venue.js 的區格式（parts 一段）
  //     spec：{ id, level, label, s: [起, 迄]（弧長）, off, seats（這區幾席）, rows（排數，不寫就照寬度算）, dd, y0, dy, pitch（上限，預設 0.5）, aisle（區跟區之間留幾公尺，預設 1）,
  //             rowStart（第一排的號碼，預設 1）, reverse（最前排號碼最大） }
  //     每排席數＝席數 ÷ 排數（無條件進位），最後一排補不滿的放中間；號碼面向場內從左到右 1 號起（推估）
  //     這一段：中點在退後的曲線上、沿弦的方向排（曲線往外凸，直線在曲線外側，不會切進場內）
  //     回傳的 meta：{ width（這段多寬）, depth, back（最後一排的地板高）, pitch }，給下一層算從哪裡開始
  function ringPath(pts) {
    const n = pts.length, cum = [0];
    for (let i = 1; i < n; i++) cum.push(cum[i - 1] + Math.hypot(pts[i][0] - pts[i - 1][0], pts[i][1] - pts[i - 1][1]));
    // 繞的方向：有號面積 > 0 是逆時針（x 往右、z 往上看），往外的法線在前進方向的右手邊
    let area = 0;
    for (let i = 0; i < n; i++) { const a = pts[i], b = pts[(i + 1) % n]; area += a[0] * b[1] - b[0] * a[1]; }
    const sgn = area > 0 ? 1 : -1, len = cum[n - 1];
    const tangent = i => {
      const a = pts[Math.max(0, i - 1)], b = pts[Math.min(n - 1, i + 1)], l = Math.hypot(b[0] - a[0], b[1] - a[1]) || 1;
      return [(b[0] - a[0]) / l, (b[1] - a[1]) / l];
    };
    function at(s, off = 0) {
      const L = Math.max(0, Math.min(len, s));
      let lo = 0, hi = n - 1;
      while (hi - lo > 1) { const m = (lo + hi) >> 1; if (cum[m] <= L) lo = m; else hi = m; }
      const k = (L - cum[lo]) / (cum[hi] - cum[lo] || 1);
      const t0 = tangent(lo), t1 = tangent(hi), tx = t0[0] + (t1[0] - t0[0]) * k, tz = t0[1] + (t1[1] - t0[1]) * k, tl = Math.hypot(tx, tz) || 1;
      const nx = (sgn * tz) / tl, nz = (-sgn * tx) / tl;
      const x = pts[lo][0] + (pts[hi][0] - pts[lo][0]) * k, z = pts[lo][1] + (pts[hi][1] - pts[lo][1]) * k;
      return { p: [x + nx * off, z + nz * off], n: [nx, nz] };
    }
    return { len, at };
  }
  // 一圈看台的工具：put(ids, weights, total, s0, s1, spec, label) 把基準線上 s0–s1 這一段分給 ids 這幾區
  //   每一層沿自己那一圈（前緣往外退 spec.off 公尺）照寬度權重分（本壘後面那種圓弧退得越遠越長，照基準線分的話上層會被拉得很寬）；
  //   席數照「扣掉走道的寬度 × 排數」分（窄的區、排少的區少一點），加起來剛好是 total。回傳 { blocks, meta, put, cap }
  //   ids 裡寫 null：那一段留空（包廂、バックスクリーン），佔寬度但沒有座位、不產生區
  //   spec.each(id, i)：每一區自己的設定，蓋掉 spec（rows、rowStart、lead、num0、numAlong）；寫 seats 就照它給（官方逐區席數）
  //   cap(ids, weights, s0, s1, spec)：同樣的切法算「可用寬度 × 排數」，給好幾段看台照比例分一層的總席數；spans(…)：每區在基準線上的弧長範圍
  function ringStands(P) {
    const blocks = [], meta = {}, tiers = {};
    function tier(off) {
      if (tiers[off]) return tiers[off];
      const pts = [], cum = [0];
      for (let s = 0; s <= P.len + 1e-6; s += 0.5) pts.push(P.at(s, off).p);
      for (let i = 1; i < pts.length; i++) cum.push(cum[i - 1] + Math.hypot(pts[i][0] - pts[i - 1][0], pts[i][1] - pts[i - 1][1]));
      const at = s => { const i = Math.max(0, Math.min(cum.length - 2, Math.floor(s / 0.5))); return cum[i] + (cum[i + 1] - cum[i]) * (s / 0.5 - i); };
      // inv：這一層的長度 → 基準線的弧長（at 的反函數）
      const inv = L => {
        let lo = 0, hi = cum.length - 1;
        while (hi - lo > 1) { const m = (lo + hi) >> 1; if (cum[m] <= L) lo = m; else hi = m; }
        return (lo + (L - cum[lo]) / ((cum[hi] - cum[lo]) || 1)) * 0.5;
      };
      return (tiers[off] = { P: ringPath(pts), at, inv });
    }
    // spec.balance：weights 是「每區平均每排多寬」的比例，不是前緣多長（彎道、轉角的區往後展開得多，前緣就給窄一點）
    function meanRowWidth(T, s, l, sp) {
      if (!sp.wedge) return Math.max(0.5, Math.hypot(...[0, 1].map(k => T.P.at(s + l, 0).p[k] - T.P.at(s, 0).p[k])) - (sp.aisle == null ? 1 : sp.aisle));
      const w = ringRowWidths(T.P, { ...sp, s: [s, s + l], off: 0 });
      return w.reduce((x, y) => x + y, 0) / Math.max(1, w.length);
    }
    function split(ids, weights, s0, s1, spec) {
      const T = tier(spec.off), a = T.at(s0), b = T.at(s1);
      const sp = ids.map((id, i) => (id == null ? null : { ...spec, ...(spec.each ? spec.each(id, i) : {}) }));
      let ws = weights.slice();
      const lensOf = w => { const W = w.reduce((x, y) => x + y, 0); return w.map(x => ((b - a) * x) / W); };
      if (spec.balance) {
        const free = ws.reduce((t, x, i) => t + (sp[i] ? x : 0), 0);
        for (let it = 0; it < 12; it++) {
          const ls = lensOf(ws);
          let at = a;
          const m = ls.map((l, i) => { const s = at; at += l; return sp[i] ? meanRowWidth(T, s, l, sp[i]) : 0; });
          const k = m.reduce((t, x, i) => t + (sp[i] ? x : 0), 0) / free;
          ws = ws.map((x, i) => (sp[i] ? x * Math.pow((weights[i] * k) / Math.max(0.3, m[i]), 0.7) : x));
          const f = ws.reduce((t, x, i) => t + (sp[i] ? x : 0), 0);
          ws = ws.map((x, i) => (sp[i] ? (x * free) / f : x));
        }
      }
      const lens = lensOf(ws);
      let at = a;
      const use = lens.map((l, i) => {
        const s = at;
        at += l;
        if (!sp[i]) return 0;
        if (sp[i].wedge) return ringRowWidths(T.P, { ...sp[i], s: [s, s + l], off: 0 }).reduce((x, y) => x + y, 0);
        // 每區排數不同（each）才乘排數；大家一樣時不乘，跟以前的分法一模一樣
        return Math.max(0.5, l - (sp[i].aisle == null ? 1 : sp[i].aisle)) * (spec.each ? sp[i].rows || 1 : 1);
      });
      return { T, a, lens, sp, use, U: use.reduce((x, y) => x + y, 0) };
    }
    function cap(ids, weights, s0, s1, spec) {
      return split(ids, weights, s0, s1, spec).U;
    }
    // 先看切出來每區在基準線上的弧長範圍（不產生區）：{ id: [s0, s1] }，給另一層對齊用
    function spans(ids, weights, s0, s1, spec) {
      const { T, a, lens } = split(ids, weights, s0, s1, spec), out = {};
      let at = a;
      ids.forEach((id, i) => { if (id != null) out[id] = [T.inv(at), T.inv(at + lens[i])]; at += lens[i]; });
      return out;
    }
    function put(ids, weights, total, s0, s1, spec, label) {
      const { T, a, lens, sp, use, U } = split(ids, weights, s0, s1, spec);
      // 每區席數：照可用寬度分；spec.maxPer：一排最多幾席（東京巨蛋每區只有 20 個號碼），超過的分給其他區
      const n = ids.map((id, i) => (sp[i] && sp[i].seats == null ? (total * use[i]) / U : 0));
      if (spec.maxPer) {
        let at = a;
        const lim = ids.map((id, i) => {
          const s = at; at += lens[i];
          if (!sp[i] || sp[i].seats != null) return Infinity;
          const w = sp[i].wedge ? ringRowWidths(T.P, { ...sp[i], s: [s, s + lens[i]], off: 0 }) : Array(sp[i].rows || 1).fill(1);
          return (spec.maxPer * w.reduce((x, y) => x + y, 0)) / Math.max(...w);
        });
        for (let it = 0; it < 20; it++) {
          let extra = 0, room = 0;
          n.forEach((x, i) => { if (x > lim[i]) { extra += x - lim[i]; n[i] = lim[i]; } else if (x < lim[i]) room += n[i]; });
          if (extra < 1e-6) break;
          n.forEach((x, i) => { if (x < lim[i] && room > 0) n[i] += (extra * x) / room; });
        }
      }
      // 加起來剛好 total（固定席數的區不算）：沒有 maxPer 照舊（每區四捨五入、最後一區補差）；有 maxPer 用最大餘數法
      let own;
      if (spec.maxPer) {
        own = n.map(Math.floor);
        let left = Math.max(0, total - own.reduce((x, y) => x + y, 0));
        n.map((x, i) => [x - own[i], i]).filter(([, i]) => sp[i] && sp[i].seats == null).sort((p, q) => q[0] - p[0] || q[1] - p[1])
          .forEach(([, i]) => { if (left > 0) { own[i]++; left--; } });
      } else {
        const last = ids.reduce((k, id, i) => (sp[i] && sp[i].seats == null ? i : k), -1);
        let given = 0;
        own = n.map((x, i) => { if (!sp[i] || sp[i].seats != null) return 0; const k = i === last ? total - given : Math.round(x); given += k; return k; });
      }
      const spans = {};
      let at = a;
      ids.forEach((id, i) => {
        if (id == null) { at += lens[i]; return; }
        const seats = sp[i].seats != null ? sp[i].seats : own[i];
        const r = ringSection(T.P, { ...sp[i], id, s: [at, at + lens[i]], seats, off: 0, label: label(id) });
        blocks.push(r.block); meta[id] = r.meta;
        spans[id] = [T.inv(at), T.inv(at + lens[i])];
        at += lens[i];
      });
      return spans;
    }
    return { blocks, meta, put, cap, spans };
  }
  // wedge 區每一排可用的長度：那一排退到的位置上、區兩端之間的直線距離扣掉走道
  function ringRowWidths(P, sp) {
    const [s0, s1] = sp.s, lead = sp.lead || 0, aisle = sp.aisle == null ? 1 : sp.aisle, out = [];
    for (let i = 0; i < sp.rows; i++) {
      const d = sp.off + (lead + i) * sp.dd, a = P.at(s0, d).p, b = P.at(s1, d).p;
      out.push(Math.max(0, Math.hypot(b[0] - a[0], b[1] - a[1]) - aisle));
    }
    return out;
  }
  // n 席照 w 的比例分給每一排（最大餘數法），加起來剛好 n
  function splitRows(n, w) {
    const W = w.reduce((x, y) => x + y, 0) || 1, raw = w.map(x => (n * x) / W), k = raw.map(Math.floor);
    let left = n - k.reduce((x, y) => x + y, 0);
    raw.map((x, i) => [x - k[i], i]).sort((p, q) => q[0] - p[0] || q[1] - p[1]).forEach(([, i]) => { if (left > 0) { k[i]++; left--; } });
    return k;
  }
  function ringSection(P, sp) {
    const [s0, s1] = sp.s, a = P.at(s0, sp.off).p, b = P.at(s1, sp.off).p, m = P.at((s0 + s1) / 2, sp.off);
    const chord = Math.hypot(b[0] - a[0], b[1] - a[1]), width = chord - (sp.aisle == null ? 1 : sp.aisle);
    // 排數：沒寫就照寬度算（每席至少 0.46m，排越少越好）
    const rows = sp.rows || Math.ceil(sp.seats / (Math.floor(width / 0.46) + 1));
    // wedge：每排的長度照那一排的位置量（看台往後展開，後排比前排長），席數照長度分給每一排（排數一定是 rows）
    const kRow = sp.wedge ? splitRows(sp.seats, ringRowWidths(P, sp)) : null;
    const per = kRow ? Math.max(...kRow) : Math.ceil(sp.seats / rows);
    const wRow = kRow ? ringRowWidths(P, sp) : null;
    const pitch = kRow
      ? Math.min(sp.pitch || 0.5, ...kRow.map((k, i) => (k > 1 ? wRow[i] / (k - 1) : Infinity)))
      : Math.min(sp.pitch || 0.5, width / Math.max(1, per - 1));
    if (pitch < 0.42) throw new Error(`${sp.id} 太窄：${r2(width)}m 要排 ${per} 席（${rows} 排）`);
    // 號碼面向場內從左到右：面向場內（-n）時右手邊是 (n.z, -n.x)
    //   numAlong：+1 號碼往弧長變大的方向增加、-1 往變小的方向（東京巨蛋、京瓷巨蛋的座號從本壘往外數，一壘側、三壘側方向相反）
    let dir = [(b[0] - a[0]) / chord, (b[1] - a[1]) / chord];
    if (sp.numAlong) { if (sp.numAlong < 0) dir = [-dir[0], -dir[1]]; }
    else if (dir[0] * m.n[1] - dir[1] * m.n[0] < 0) dir = [-dir[0], -dir[1]];
    // exactRows：排數一定是 rows（每排平均分，多出來的放後排；後排比較長），不然最後一排可能被併掉
    const even = kRow || (sp.exactRows && sp.rows);
    const full = even ? sp.rows : Math.floor(sp.seats / per), rem = even ? 0 : sp.seats - full * per;
    const nRows = full + (rem ? 1 : 0);
    // 排號：從 rowStart 開始（預設 1；林口的 3F 從第 0 排）；reverse：最前排號碼最大、往後遞減（林口 2F 最前排是第 15 排）
    //   lead：前面空幾排（東京巨蛋 A02 從第 20 排開始：前 19 排的位置空著，第 20 排在原本第 20 排的地方）
    //   num0：第一個座號（預設 1；東京巨蛋每區 20 號：A24 是 21–40 號）
    const r0 = sp.rowStart == null ? 1 : sp.rowStart, rN = r0 + nRows - 1, lead = sp.lead || 0, n0 = sp.num0 == null ? 1 : sp.num0;
    const rowNo = i => (sp.reverse ? rN - i : r0 + i);          // i：從前面數第幾排（0 起）
    const rowSeats = {};
    if (even) {
      const base = Math.floor(sp.seats / sp.rows), extra = sp.seats - base * sp.rows;
      for (let i = 0; i < full; i++) {
        const k = kRow ? kRow[i] : base + (i >= full - extra ? 1 : 0), lo = n0 + Math.floor((per - k) / 2);
        if (k > 0) rowSeats[rowNo(i)] = [[lo, lo + k - 1]];
      }
    } else for (let i = 0; i < full; i++) rowSeats[rowNo(i)] = [[n0, n0 + per - 1]];
    if (rem) { const lo = n0 + Math.floor((per - rem) / 2); rowSeats[rowNo(full)] = [[lo, lo + rem - 1]]; }
    const back = (nRows - 1), y0 = sp.y0 + lead * sp.dy, d0 = lead * sp.dd;
    const band = sp.reverse
      ? { rows: [r0, rN], d0: d0 + back * sp.dd, dd: -sp.dd, y0: y0 + back * sp.dy, dy: -sp.dy }
      : { rows: [r0, rN], d0, dd: sp.dd, y0, dy: sp.dy };
    const part = {
      c: [r2(m.p[0]), r2(m.p[1])], dir: [dir[0], dir[1]], slots: [n0, n0 + per - 1], pitch: r2(pitch),
      bands: [{ ...band, level: sp.level, seats: [], rowSeats }]
    };
    return {
      block: { id: sp.id, level: sp.level, label: sp.label, parts: [part] },
      meta: { width: r2(width), depth: r2((lead + nRows) * sp.dd), back: r2(y0 + (nRows - 1) * sp.dy), pitch: r2(pitch), rows: nRows, per }
    };
  }

  // 找一個座位："D", 20, 70 → 座位資料（沒有就 null）
  function findSeat(seats, block, row, num) {
    return seats.find(s => s.block === block && s.row === +row && s.num === +num) || null;
  }

  // 解析「D-20-70」「D 20 70」「d20-70」
  // 林口體育館的看台區名：顏色＋號碼＋層（A／B）＋分區，「黃2B-1」→ Y2B-1（黃 Y、橙 O、藍 L）
  const HUE = { 黃: "Y", 黄: "Y", 橙: "O", 藍: "L", 蓝: "L", Y: "Y", O: "O", L: "L" };
  function parseSeat(str) {
    // 區名 1–2 個字母（大阪 RB）；台灣的球場是三位數（大巨蛋 113）。票面的「113區 20排 12號」「平面特A區」「黃2B-1區」也接受
    const t = String(str || "").trim().toUpperCase().replace(/^平面/, "").replace(/^特(?=[A-Z])/, "").replace(/\s*[區排号號]\s*/g, " ").trim();
    const h = t.match(/^([黃黄橙藍蓝YOL])\s*(\d)\s*([AB])\s*-?\s*(\d)\s*[-\s]\s*(\d{1,2})\s*[-\s]\s*(\d{1,3})$/);
    if (h) return { block: `${HUE[h[1]]}${h[2]}${h[3]}-${h[4]}`, row: +h[5], num: +h[6] };
    const m = t.match(/^([A-Z]{1,2})\s*[-\s]?\s*(\d{1,2})\s*[-\s]\s*(\d{1,3})$/) || t.match(/^(\d{3})\s*[-\s]\s*(\d{1,2})\s*[-\s]\s*(\d{1,3})$/);
    return m ? { block: m[1], row: +m[2], num: +m[3] } : null;
  }

  // 從座位看某一點：距離、水平方向（正前方 0°，往右為正）、仰俯角（往下為負）
  //   eye：眼睛離座位地板多高（坐 1.15、站 1.55）
  function view(seat, target, eye = 1.15) {
    const ex = seat.x, ey = seat.y + eye, ez = seat.z;
    const dx = target[0] - ex, dy = target[1] - ey, dz = target[2] - ez;
    const flat = Math.hypot(dx, dz);
    // 座位正前方的方向（yaw 定義見 buildSeats）
    const fx = Math.sin(seat.yaw), fz = Math.cos(seat.yaw);
    const ang = Math.atan2(fx * dz - fz * dx, fx * dx + fz * dz);
    return {
      dist: r2(Math.hypot(flat, dy)),
      flat: r2(flat),
      yaw: Math.round(ang * 180 / Math.PI) + 0, // + 0 把 -0 變成 0
      pitch: Math.round(Math.atan2(dy, flat) * 180 / Math.PI) + 0,
      eyeY: r2(ey)
    };
  }

  // 凸四邊形重疊判斷（SAT，含間距 gap 公尺）
  function polysOverlap(a, b, gap) {
    let ax0 = Infinity, ax1 = -Infinity, az0 = Infinity, az1 = -Infinity;
    let bx0 = Infinity, bx1 = -Infinity, bz0 = Infinity, bz1 = -Infinity;
    for (let i = 0; i < a.length; i++) {
      if (a[i][0] < ax0) ax0 = a[i][0]; if (a[i][0] > ax1) ax1 = a[i][0];
      if (a[i][1] < az0) az0 = a[i][1]; if (a[i][1] > az1) az1 = a[i][1];
    }
    for (let i = 0; i < b.length; i++) {
      if (b[i][0] < bx0) bx0 = b[i][0]; if (b[i][0] > bx1) bx1 = b[i][0];
      if (b[i][1] < bz0) bz0 = b[i][1]; if (b[i][1] > bz1) bz1 = b[i][1];
    }
    if (ax1 + gap <= bx0 || bx1 + gap <= ax0 || az1 + gap <= bz0 || bz1 + gap <= az0) return false;
    for (const P of [a, b]) {
      for (let i = 0; i < P.length; i++) {
        const p = P[i], q = P[(i + 1) % P.length];
        const ex = -(q[1] - p[1]), ez = q[0] - p[0], el = Math.hypot(ex, ez);
        if (el < 1e-6) continue;
        const ux = ex / el, uz = ez / el;
        let minA = Infinity, maxA = -Infinity, minB = Infinity, maxB = -Infinity;
        for (let k = 0; k < a.length; k++) { const pr = a[k][0] * ux + a[k][1] * uz; if (pr < minA) minA = pr; if (pr > maxA) maxA = pr; }
        for (let k = 0; k < b.length; k++) { const pr = b[k][0] * ux + b[k][1] * uz; if (pr < minB) minB = pr; if (pr > maxB) maxB = pr; }
        if (maxA + gap <= minB || maxB + gap <= minA) return false;
      }
    }
    return true;
  }

  // venue.mapWedge：一段照每排實際多寬畫成扇形（前排窄、後排寬）的外框，不畫成長方形；回傳凸包 [[沿排, 往外], …]
  function wedgeOutline(seats, part, n) {
    return hull(rowEnds(seats, part, n));
  }
  // 每排兩端的四個角 [[沿排, 往外], …]
  function rowEnds(seats, part, n) {
    const rows = new Map();
    for (const s of seats) {
      const dx = s.x - part.c[0], dz = s.z - part.c[1], a = dx * part.dir[0] + dz * part.dir[1], o = dx * n[0] + dz * n[1];
      const g = rows.get(s.row);
      if (g) { g[0] = Math.min(g[0], a); g[1] = Math.max(g[1], a); } else rows.set(s.row, [a, a, o]);
    }
    const pts = [];
    for (const [a0, a1, o] of rows.values()) for (const a of [a0 - 0.3, a1 + 0.3]) for (const k of [-0.45, 0.45]) pts.push([a, o + k]);
    return pts;
  }
  // 地板區的外框（2D 座位圖）：被場地邊緣裁掉的區照實際剩下的座位畫；回傳凸包 [[x, z], …]
  function floorOutline(seats) {
    return hull(rowEnds(seats, { c: [0, 0], dir: [1, 0] }, [0, 1]));
  }
  function hull(pts) {
    pts.sort((p, q) => p[0] - q[0] || p[1] - q[1]);
    const half = list => {
      const h = [];
      for (const p of list) {
        while (h.length > 1) {
          const [a, b] = h.slice(-2);
          if ((b[0] - a[0]) * (p[1] - a[1]) - (b[1] - a[1]) * (p[0] - a[0]) > 1e-6) break;
          h.pop();
        }
        h.push(p);
      }
      return h.slice(0, -1);
    };
    return [...half(pts), ...half(pts.slice().reverse())];
  }

  // 看台區的 2D 幾何（mapSvg 的第 1、2 步）：只跟場館和座位有關，跟語言、縮放、標籤無關。
  // 同一個 seats 陣列只算一次（用陣列本身當 key）；所以傳進來的 seats 不能事後改內容，座位不同就給新陣列
  const mapGeo = new WeakMap();
  function mapItems(venue, seats, levels) {
    if (levels) return buildMapItems(venue, seats, levels);
    const hit = mapGeo.get(seats);
    if (hit && hit.venue === venue) return hit.items;
    const items = buildMapItems(venue, seats);
    mapGeo.set(seats, { venue, items });
    return items;
  }
  function buildMapItems(venue, seats, levels) {
    const byBlock = new Map();
    for (const s of seats) {
      const g = byBlock.get(s.block);
      if (g) g.push(s); else byBlock.set(s.block, [s]);
    }

    // 1. 先收集每個看台區的多邊形、標籤位置、最低高度與往外展開法線
    const items = [];
    for (const block of blocks(venue)) {
      if (levels && !levels.includes(block.level)) continue;
      const own = byBlock.get(block.id);
      if (!own) continue;                                   // 這個配置沒用到的區（例如收起來的可動席）不畫
      const polys = [];
      let nxSum = 0, nzSum = 0;
      for (const kind of ["retractable", "fixed"]) {
        const ss = own.filter(s => s.kind === kind);
        if (!ss.length) continue;
        const kParts = block.parts.filter(p => (p.kind || "fixed") === kind);
        if (venue.mapWedge && kParts.length) {
          const ref = kParts[0], n = outward(ref);
          const P = (a, o) => [ref.c[0] + ref.dir[0] * a + n[0] * o, ref.c[1] + ref.dir[1] * a + n[1] * o];
          polys.push({ kind, pts: wedgeOutline(ss, ref, n).map(([a, o]) => P(a, o)) });
          nxSum += n[0]; nzSum += n[1];
          continue;
        }
        for (const part of kParts) {
          const n = outward(part);
          const off = slotOffsets(part);
          const inPart = ss.filter(s =>
            s.num in off && part.bands.some(b => s.row >= b.rows[0] && s.row <= b.rows[1]) && Math.abs((s.x - part.c[0]) * n[0] + (s.z - part.c[1]) * n[1]) < 80 && Math.abs((s.x - part.c[0]) * part.dir[0] + (s.z - part.c[1]) * part.dir[1] - off[s.num]) < 0.05
          );
          if (!inPart.length) continue;
          let a0 = Infinity, a1 = -Infinity, o0 = Infinity, o1 = -Infinity;
          for (const s of inPart) {
            const a = (s.x - part.c[0]) * part.dir[0] + (s.z - part.c[1]) * part.dir[1];
            const o = (s.x - part.c[0]) * n[0] + (s.z - part.c[1]) * n[1];
            a0 = Math.min(a0, a); a1 = Math.max(a1, a); o0 = Math.min(o0, o); o1 = Math.max(o1, o);
          }
          a0 -= 0.3; a1 += 0.3; o0 -= 0.45; o1 += 0.45;
          const P = (a, o) => [part.c[0] + part.dir[0] * a + n[0] * o, part.c[1] + part.dir[1] * a + n[1] * o];
          polys.push({ kind, pts: (venue.mapWedge || part.mapWedge) ? wedgeOutline(inPart, part, n).map(([a, o]) => P(a, o)) : [P(a0, o0), P(a1, o0), P(a1, o1), P(a0, o1)] });
          nxSum += n[0]; nzSum += n[1];
        }
      }
      if (!polys.length) continue;
      const nl = Math.hypot(nxSum, nzSum) || 1;
      const fixed = own.filter(s => s.kind === "fixed"), fx = fixed.length ? fixed : own;
      const [cx, cz] = block.mapLabel || [fx.reduce((a, s) => a + s.x, 0) / fx.length, fx.reduce((a, s) => a + s.z, 0) / fx.length];
      let minY = Infinity;
      for (let i = 0; i < own.length; i++) if (own[i].y < minY) minY = own[i].y;
      items.push({ block, minY, polys, label: [cx, cz], n: [nxSum / nl, nzSum / nl], dx: 0, dz: 0 });
    }

    // 2. 依樓層由低到高計算 2D 往外展開距離（同樓層整圈一起推，避免層與層疊在一起）
    //    block.mapTier：同一層分成幾組各推各的（大巨蛋中層：內野蓋在下層上面要推開，外野沒有疊到、不必跟著推）
    const byLevel = new Map();
    for (const it of items) {
      const key = it.block.mapTier || it.block.level;
      let g = byLevel.get(key);
      if (!g) { g = { minY: Infinity, items: [] }; byLevel.set(key, g); }
      if (it.minY < g.minY) g.minY = it.minY;
      g.items.push(it);
    }
    const tiers = [...byLevel.values()].sort((a, b) => a.minY - b.minY);
    const placed = [];
    for (const tier of tiers) {
      let shift = 0;
      if (placed.length) {
        const clears = s => {
          for (const it of tier.items) {
            const dx = s * it.n[0], dz = s * it.n[1];
            for (const p of it.polys) {
              const shifted = p.pts.map(([x, z]) => [x + dx, z + dz]);
              for (let j = 0; j < placed.length; j++) if (polysOverlap(shifted, placed[j], 1.2)) return false;
            }
          }
          return true;
        };
        while (shift < 80 && !clears(shift)) shift += 0.5;
      }
      for (const it of tier.items) {
        it.dx = r2(shift * it.n[0]);
        it.dz = r2(shift * it.n[1]);
        for (const p of it.polys) {
          p.pts = p.pts.map(([x, z]) => [x + it.dx, z + it.dz]);
          placed.push(p.pts);
        }
        it.label = [it.label[0] + it.dx, it.label[1] + it.dz];
      }
    }
    return items;
  }

  // 迷你座位圖：俯視，舞台在上（-z 往上）。每區一個 <g data-block>，每段畫成一塊多邊形；上下層重疊時在 2D 往外展開，不改動 3D 座標
  function mapSvg(venue, opts = {}) {
    const scale = opts.scale || 6;
    const pad = 4;
    const W = venue.shell.walls.x + pad, D = venue.shell.walls.z + pad;
    const X = x => r2((x + W) * scale), Y = z => r2((z + D) * scale);
    const floorPts = floorPoly(venue);
    const pts = arr => arr.map(([x, z]) => `${X(x)},${Y(z)}`).join(" ");
    const seats = opts.seats || buildSeats(venue);

    // opts.hide：不畫的區（大巨蛋演唱會不開放的外野）；這時圖裁到場地和看台，不留空白
    const hide = opts.hide && opts.hide.length ? new Set(opts.hide) : null;
    const items = mapItems(venue, seats, opts.levels).filter(it => !hide || !hide.has(it.block.id));

    // 3. 擴充 viewBox 包住所有展開後的看台（原本的 X/Y 座標與 floor/extra 完全不動）
    let vx0 = 0, vy0 = 0, vx1 = r2(2 * W * scale), vy1 = r2(2 * D * scale);
    const mPad = pad * scale;
    if (hide) {
      const xs = floorPts.map(p => X(p[0])), ys = floorPts.map(p => Y(p[1]));
      vx0 = r2(Math.min(...xs) - mPad); vx1 = r2(Math.max(...xs) + mPad); vy0 = r2(Math.min(...ys) - mPad); vy1 = r2(Math.max(...ys) + mPad);
    }
    for (const it of items) {
      for (const p of it.polys) for (const [px, pz] of p.pts) {
        const sx = X(px), sy = Y(pz);
        if (sx - mPad < vx0) vx0 = r2(sx - mPad);
        if (sx + mPad > vx1) vx1 = r2(sx + mPad);
        if (sy - mPad < vy0) vy0 = r2(sy - mPad);
        if (sy + mPad > vy1) vy1 = r2(sy + mPad);
      }
    }

    const parts = [];
    parts.push(`<svg xmlns="http://www.w3.org/2000/svg" viewBox="${vx0} ${vy0} ${r2(vx1 - vx0)} ${r2(vy1 - vy0)}" class="venue-map" role="img" aria-label="${opts.label || venue.name.zh}">`);
    parts.push(`<polygon class="vm-floor" points="${pts(floorPts)}"/>`);
    const shiftMap = opts.dots ? new Map() : null;
    // 上層先畫、2F 最後畫（維持既有的繪製順序）
    const order = items.slice().sort((a, b) => b.block.level.localeCompare(a.block.level));
    for (const it of order) {
      const { block } = it;
      const shAttr = (it.dx || it.dz) ? ` data-shift="${it.dx},${it.dz}"` : "";
      if (shiftMap) shiftMap.set(block.id, [it.dx, it.dz]);
      parts.push(`<g class="vm-block" data-block="${block.id}" data-level="${block.level}"${shAttr} tabindex="0" role="button" aria-label="${block.label[opts.lang || "zh"]}">`);
      for (const p of it.polys) parts.push(`<polygon class="vm-${p.kind}" points="${pts(p.pts)}"/>`);
      // venue.mapLabelFit：區很窄（東京巨蛋的陽台、京瓷巨蛋的區）時區名縮小到放得下，太小就不寫（點、滑過去還是看得到區名）
      const name = blockName(venue, block.id);
      let fs = 0;
      if (venue.mapLabelFit) {
        const wide = Math.max(...it.polys.map(p => Math.hypot(p.pts[1][0] - p.pts[0][0], p.pts[1][1] - p.pts[0][1])));
        fs = Math.min(15, Math.floor((wide * scale) / (String(name).length * 0.62)));
      }
      if (!venue.mapLabelFit || fs >= 7) {
        const fAttr = venue.mapLabelFit && fs < 15 ? ` style="font-size:${fs}px"` : "";
        parts.push(`<text class="vm-label" x="${X(it.label[0])}" y="${Y(it.label[1])}" text-anchor="middle" dominant-baseline="central"${fAttr}>${name}</text>`);
      }
      parts.push(`</g>`);
    }
    if (opts.dots) {
      // 每層一條路徑，每個座位是一段長度 0 的圓頭線（比一萬多個 <circle> 小很多）
      parts.push(`<g class="vm-seats" fill="none" stroke-linecap="round" stroke-width="${r2(scale * 0.36)}">`);
      const byLevel = {};
      for (const s of seats) {
        if ((opts.levels && !opts.levels.includes(s.level)) || (hide && hide.has(s.block))) continue;
        const sh = shiftMap.get(s.block) || [0, 0];
        (byLevel[s.level] = byLevel[s.level] || []).push(`M${Math.round(+X(s.x + sh[0]))} ${Math.round(+Y(s.z + sh[1]))}h0`);
      }
      for (const lv of Object.keys(byLevel).sort()) parts.push(`<path class="vm-seat vm-${lv}" d="${byLevel[lv].join("")}"/>`);
      parts.push(`</g>`);
    }
    if (opts.extra) parts.push(opts.extra);
    parts.push(`</svg>`);
    return parts.join("\n");
  }

  // ── 舞台製作（productions/<id>.js）：舞台框 → 場館座標、地板座位、看的目標、票種 ──
  // 舞台框的原點在「舞台那端地板邊緣」正中間，+z 往觀眾那邊
  //   舞台不靠牆時（展覽館：舞台後面當後台），場館配置寫 front：舞台框原點離舞台那端地板邊緣幾公尺
  function origin(venue, prod) {
    return r2(-venue.floor.d / 2 + ((prod && layout(venue, prod).front) || 0));
  }
  function toVenue(venue, p, prod) {
    return [p[0], p[1], r2(origin(venue, prod) + p[2])];
  }

  // 這個製作在這個場館的配置（retract、behind、floor、partition）
  function layout(venue, prod) {
    return (prod.venues && prod.venues[venue.id]) || {};
  }
  // 這個場館用的舞台製作：場館配置可以蓋掉舞台（stage）、籠子（cage）的部分數值（體育場用比較大的舞台）；
  //   頁面、建置、預覽圖一開始就換成這一份，後面的計算、3D 都讀 prod.stage／prod.cage
  function forVenue(prod, venue) {
    const lay = layout(venue, prod);
    if (!lay.stage && !lay.cage) return prod;
    return { ...prod, stage: { ...prod.stage, ...(lay.stage || {}) }, cage: { ...prod.cage, ...(lay.cage || {}) } };
  }

  // 這個製作用到的場內範圍（場館座標的 z）：展覽館只用一部分時，製作寫 partition（舞台框的 z，隔間牆的位置）
  //   回傳 { z0, z1, wall }：z0 舞台框原點（舞台那端；有 front 時舞台後面是後台）、z1 觀眾最後面；wall 有隔間牆時是牆的 z，沒有是 null
  function area(venue, prod) {
    const hd = venue.floor.d / 2, part = prod ? layout(venue, prod).partition : null, z0 = origin(venue, prod);
    const wall = part != null ? r2(z0 + part) : null;
    return { z0, z1: wall != null ? wall : hd, wall };
  }

  // 地板座位：區名＝字母（從舞台往後）＋數字（面向舞台從左到右），區內排從 1 開始、號碼從左邊開始
  //   f.clear：控台（配置的 foh）四周幾公尺內不排座位（大巨蛋的控台在地板中間，兩旁還有座位）
  //   f.fit：地板四角是圓的（看台前緣），超出地板範圍（往內縮 f.fit 公尺）的座位不排：後排角落的區會短一點
  //   f.min：裁完不到這麼多席的區整區不排
  function buildFloorSeats(venue, prod) {
    const f = layout(venue, prod).floor;
    if (!f) return [];
    const out = [];
    const hw = venue.floor.w / 2, hd = venue.floor.d / 2, ch = venue.floor.chamfer || 0, m = f.fit || 0, m2 = m * m, z00 = origin(venue, prod);
    const poly = m && venue.floor.shape ? venue.floor.shape : null;
    const box = poly ? polyBox(poly) : null;
    const inside = (x, z) => !m || (poly ? pointInPoly(poly, box, x, z, m, m2)
      : Math.abs(x) <= hw - m + 1e-6 && Math.abs(z) <= hd - m + 1e-6 && Math.abs(x) + Math.abs(z) <= hw + hd - ch - m * Math.SQRT2 + 1e-6);
    const foh = f.clear != null && layout(venue, prod).foh;
    const atFoh = (x, z) => !!foh && Math.abs(x - foh.at[0]) < foh.w / 2 + f.clear && Math.abs(z - z00 - foh.at[1]) < foh.d / 2 + f.clear;
    const widths = f.cols.map(n => (n - 1) * f.pitch);
    const total = widths.reduce((a, b) => a + b, 0) + f.colAisle * (f.cols.length - 1);
    const blockDepth = (f.rowsPer - 1) * f.dd;
    f.rows.forEach((letter, ri) => {
      const zStart = f.z0 + ri * (blockDepth + f.dd + f.crossAisle);
      let x0 = -total / 2;
      f.cols.forEach((n, ci) => {
        // 區名：預設「排的字母＋列的數字」；names 可以直接給每一格的名字（林口：特A、特B 在前，特C、特D 在後 → [["A","B"],["C","D"]]）
        const block = f.names ? f.names[ri][ci] : `${letter}${ci + 1}`;
        for (let row = 1; row <= f.rowsPer; row++) {
          const z = z00 + zStart + (row - 1) * f.dd;
          for (let num = 1; num <= n; num++) {
            if (!inside(x0 + (num - 1) * f.pitch, z) || atFoh(x0 + (num - 1) * f.pitch, z)) continue;
            out.push({ block, level: "1F", kind: "floor", row, num, x: r2(x0 + (num - 1) * f.pitch), y: 0, z: r2(z), yaw: r2(Math.PI) });
          }
        }
        x0 += widths[ci] + f.colAisle;
      });
    });
    // min：裁完剩不到這麼多席的區整區不排（邊緣的碎角現場不會單獨成一區）
    if (!f.min) return out;
    const count = {};
    for (const s of out) count[s.block] = (count[s.block] || 0) + 1;
    return out.filter(s => count[s.block] >= f.min);
  }

  // 整場的座位：看台（照配置收起可動席）＋地板
  function allSeats(venue, prod) {
    const lay = prod ? layout(venue, prod) : {};
    return [...buildSeats(venue, { retract: lay.retract }), ...(prod ? buildFloorSeats(venue, prod) : [])];
  }

  // 從座位看的目標：籠子裡 Ado 的胸口高度、主螢幕中心
  // 這個製作在這個場館的螢幕：製作的 screens，場館配置的 screens 可以逐塊蓋掉（{ left: { at: [x, y, z] } }，舞台框座標）
  //   小場館的看台貼著舞台時用：側螢幕照預設位置會插進看台
  //   場館配置的 screens 可以逐塊改位置，也可以多加製作沒有的螢幕（日產那種五面的螢幕牆）：新的螢幕預設放側螢幕畫面（feed: cam）
  //   yaw：螢幕轉幾度（正值往 +x 那邊轉，左邊的板子轉正值就是朝向中間）
  function screens(venue, prod) {
    const over = (prod && layout(venue, prod).screens) || {}, base = (prod && prod.screens) || [];
    return [...base.map(sc => ({ ...sc, ...(over[sc.id] || {}) })),
      ...Object.keys(over).filter(id => !base.some(sc => sc.id === id)).map(id => ({ id, feed: "cam", ...over[id] }))];
  }

  // 一個盒子（場館座標 x0–x1、z0–z1、高度 y1 以下）裡有沒有看台座位：舞台設備不能插進看台
  function standSeatsIn(seats, x0, x1, z0, z1, y1, pad = 0.4) {
    return seats.filter(s => s.kind !== "floor" && s.y < y1 && s.x > x0 - pad && s.x < x1 + pad && s.z > z0 - pad && s.z < z1 + pad);
  }

  function targets(venue, prod) {
    const c = prod.cage, main = screens(venue, prod).find(s => s.id === "main");
    return {
      cage: toVenue(venue, [c.at[0], c.at[1] + 1.3, c.at[2]], prod),
      screen: main ? toVenue(venue, main.at, prod) : null
    };
  }

  // 這個座位可能是哪種票（預測）
  // 票種：製作的 tickets 是預設；場館配置的 tickets 可以逐票種蓋掉 floor／stand
  //   stand 的寫法："D"（整區）、"A:10-24"（這區這幾排）、"*:1-9"（每一區的這幾排）
  function ticketsFor(prod, seat, venueId) {
    if (venueId && prod.venues && prod.venues[venueId] && prod.venues[venueId].demo) return [];   // 示意場館：沒有票種
    const over = (venueId && prod.venues && prod.venues[venueId] && prod.venues[venueId].tickets) || {};
    const standHas = list => (list || []).some(z => {
      const [b, rr] = String(z).split(":");
      if (b !== "*" && b !== seat.block) return false;
      if (!rr) return true;
      const [r0, r1] = rr.split("-").map(Number);
      return seat.row >= r0 && seat.row <= (r1 || r0);
    });
    return (prod.tickets || []).filter(t0 => {
      const t = { ...t0, ...(over[t0.id] || {}) };
      return seat.kind === "floor" ? (t.floor || []).includes(seat.block[0]) : standHas(t.stand);
    });
  }

  // 最近的入口：2F 有位置的入口取最近的；3F、4F、地板照樓層（和區）列出入口範圍
  function gatesFor(venue, seat) {
    const gs = venue.gates || [];
    const level = seat.kind === "floor" ? "1F" : seat.level;
    const placed = gs.filter(g => g.level === level && g.at);
    if (placed.length) {
      const best = placed.map(g => ({ g, d: Math.hypot(g.at[0] - seat.x, g.at[1] - seat.z) })).sort((a, b) => a.d - b.d)[0];
      return { ids: [best.g.id], approx: !!best.g.approx };
    }
    const ids = [];
    for (const g of gs.filter(g => g.level === level && (!g.block || g.block === seat.block))) {
      if (g.range) ids.push(`${g.range[0]}–${g.range[1]}`);
      else ids.push(g.id);
    }
    return { ids, approx: false };
  }

  // 從入口走到座位的路線（2.6）：[{ at: [x, y, z]（腳底）, leg }]，leg 是這一段的名字
  //   gate   有位置的入口（2F）；沒位置的（地板、3F、4F）從區後面的通道開始
  //   hall   區後面的通道：跟入口同樓層高度
  //   entry  走進場內的那一排：樓層高度最接近通道的那排（2F 是 13 排的走道、3F／4F 是第 1 排；地板是最後一排後面）
  //   aisle  沿著最近的走道（這一排連續座位的頭或尾）上下到你那一排
  //   seat   沿著那一排走到座位
  // 全部是推估：入口的實際位置、通道和走道只照座位資料推，不是官方動線
  //   opts.back：地板從哪裡進場（場館座標 z），展覽館有隔間牆時是牆前面；預設地板最後面
  function walkPath(venue, seats, seat, opts = {}) {
    const fx = Math.sin(seat.yaw), fz = Math.cos(seat.yaw);           // 面向場內
    const same = seats.filter(p => p.block === seat.block);
    const P = (p, y) => [r2(p[0]), r2(y), r2(p[1])];
    // 走道：這一排座位間的空隙、連續座位的頭尾；10 個座位內都沒有時，假設每 20 號一條階梯走道（推估）
    const row = same.filter(p => p.row === seat.row).sort((a, b) => a.num - b.num);
    const cuts = [];                                                    // [左邊座號, 右邊座號]：走道在這兩號之間（null＝排的盡頭）
    row.forEach((p, i) => {
      const q = row[i + 1];
      if (i === 0) cuts.push([null, p.num]);
      if (!q) cuts.push([p.num, null]);
      else if (q.num !== p.num + 1 || Math.hypot(q.x - p.x, q.z - p.z) > 1.2) cuts.push([p.num, q.num]);
    });
    const dist = c => Math.min(c[0] == null ? 1e9 : Math.abs(seat.num - c[0]), c[1] == null ? 1e9 : Math.abs(seat.num - c[1]));
    let cut = cuts.sort((a, b) => dist(a) - dist(b))[0];
    if (!cut || dist(cut) > 10) {
      const k = Math.round(seat.num / 20) * 20;
      if (row.some(p => p.num === k) && row.some(p => p.num === k + 1)) cut = [k, k + 1];
    }
    const byNum = n => row.find(p => p.num === n);
    let ax, az;
    if (cut[0] != null && cut[1] != null) {                             // 兩個座位中間
      const l = byNum(cut[0]), r = byNum(cut[1]);
      ax = (l.x + r.x) / 2; az = (l.z + r.z) / 2;
    } else {                                                            // 排的盡頭：再往外 0.6m
      const e = byNum(cut[0] ?? cut[1]), nb = byNum(cut[0] != null ? cut[0] - 1 : cut[1] + 1);
      let lx = nb ? e.x - nb.x : fz, lz = nb ? e.z - nb.z : -fx;
      const ll = Math.hypot(lx, lz) || 1;
      ax = e.x + (lx / ll) * 0.6; az = e.z + (lz / ll) * 0.6;
    }
    const W = (venue.shell || {}).walls || { x: 1e9, z: 1e9 };
    const inside = p => [Math.max(-W.x + 1.5, Math.min(W.x - 1.5, p[0])), Math.max(-W.z + 1.5, Math.min(W.z - 1.5, p[1]))];
    const pts = [];
    if (seat.kind === "floor") {
      const hd = opts.back != null ? opts.back : venue.floor.d / 2;     // 地板：從後方（離舞台最遠那端）進場
      const wall = opts.back != null;                                   // 隔間牆前面進場：在牆裡面一點
      pts.push({ at: P([0, wall ? hd - 1 : hd + 1], 0), leg: "hall" });
      pts.push({ at: P([ax, wall ? hd - 2.5 : hd - 0.5], 0), leg: "entry" });
      pts.push({ at: P([ax, az], 0), leg: "aisle" });
    } else {
      const ly = ((venue.levels || {})[seat.level] || { y: seat.y }).y;
      // 和通道同高的那一排；走道那一欄對齊到那一排的深度
      const rows = [...new Set(same.map(p => p.row))];
      const rowSeat = r => same.find(p => p.row === r);
      const er = rowSeat(rows.sort((a, b) => Math.abs(rowSeat(a).y - ly) - Math.abs(rowSeat(b).y - ly) || a - b)[0]);
      const dd = (er.x - ax) * fx + (er.z - az) * fz;
      const entry = [ax + fx * dd, az + fz * dd];
      // 通道：從入口排往後退到整區最後面再 3m（不出牆）
      const outer = Math.max(0, ...same.map(p => -((p.x - entry[0]) * fx + (p.z - entry[1]) * fz))) + 3;
      const hall = inside([entry[0] - fx * outer, entry[1] - fz * outer]);
      const g = (venue.gates || []).find(g => g.at && g.level === seat.level && gatesFor(venue, seat).ids.includes(g.id));
      if (g) pts.push({ at: P(g.at, ly), leg: "gate", gate: g.id });
      pts.push({ at: P(hall, ly), leg: "hall" });
      pts.push({ at: P(entry, er.y), leg: "entry" });
      pts.push({ at: P([ax, az], seat.y), leg: "aisle" });
    }
    pts.push({ at: [seat.x, seat.y, seat.z], leg: "seat" });
    return pts;
  }

  // 座位心得（2.9）：同一區的心得，有寫排的範圍就要涵蓋你那一排；你的語言排前面、近的排前面
  function notesFor(notes, seat, lang) {
    return (notes || [])
      .filter(n => n.block === seat.block && (!n.rows || (seat.row >= n.rows[0] && seat.row <= n.rows[1])))
      .map((n, i) => ({ n, i, d: n.rows ? Math.abs(seat.row - (n.rows[0] + n.rows[1]) / 2) : 99 }))
      .sort((a, b) => (a.n.lang === lang ? 0 : 1) - (b.n.lang === lang ? 0 : 1) || a.d - b.d || a.i - b.i)
      .map(x => x.n);
  }

  // 一排有哪些座號（連續的併成一段）：[[1, 30], [47, 58]]
  function rowRanges(seats, block, row) {
    const nums = seats.filter(s => s.block === block && s.row === +row).map(s => s.num).sort((a, b) => a - b);
    const out = [];
    for (const n of nums) {
      const last = out[out.length - 1];
      if (last && n === last[1] + 1) last[1] = n;
      else out.push([n, n]);
    }
    return out;
  }

  // 區在畫面上的名字：場館可以另外給（林口的 Y2B-1 在票面上是「黃2B-1」）；網址、檔名還是用 id
  const blockName = (venue, id) => (venue && venue.names && venue.names[id]) || id;

  // 座位代號：「D-20-70」「A2-5-12」（網址、分享都用這個）
  const seatCode = s => `${s.block}-${s.row}-${s.num}`;

  // 坐在這個座位的觀眾身高（公尺）：日本 20–40 多歲成人，男女各半；男 171.5 ± 5.8、女 158.3 ± 5.4 公分
  // （厚生勞動省「國民健康・營養調查」的概略值）。照座位代號算，同一個座位每次都是同一個人：3D 人偶和遮擋計算用的是同一群人
  function crowdHeight(seat) {
    const code = seatCode(seat);
    let h = 2166136261;
    for (let i = 0; i < code.length; i++) { h ^= code.charCodeAt(i); h = Math.imul(h, 16777619); }
    const u = () => { h ^= h >>> 15; h = Math.imul(h, 0x2c1b3c6d); h ^= h >>> 12; h = Math.imul(h, 0x297a2d39); h ^= h >>> 15; return ((h >>> 0) + 0.5) / 4294967296; };
    const male = u() < 0.5, z = Math.sqrt(-2 * Math.log(u())) * Math.cos(2 * Math.PI * u());
    return r2(male ? 1.715 + z * 0.058 : 1.583 + z * 0.054);
  }

  // 肉眼模式：Ado 舞台身高約 1.62m（公開身高 157cm＋現場舞台靴約 5cm）在你眼中占幾度。伸直手臂時一根小指寬約 1°（天文觀測常用的估法）
  //   screenFirst：小於 2.5°（大約 37m 外）就看不清楚動作，主要看大螢幕
  function nakedEye(dist, h = 1.62) {
    const deg = 2 * Math.atan(h / 2 / Math.max(dist, 0.1)) * 180 / Math.PI;
    return { deg: Math.round(deg * 10) / 10, fingers: Math.max(0.5, Math.round(deg * 2) / 2), screenFirst: deg < 2.5 };
  }

  // 這個人（站或坐）頭頂、肩膀離座位地板多高：坐著頭頂約是身高的 74%（跟 3D 人偶一樣），頭＋脖子約 27cm
  const bodyOf = (h, stand) => { const top = stand ? h : h * 0.74; return { top, shoulder: top - 0.27 }; };

  // 遮擋空間索引（WeakMap 快取於 seats 陣列）：
  //   1. crowdHeights：按需計算並快取每個座位的 crowdHeight，避免熱區圖或連續查詢重複跑雜湊與對數
  //   2. byBase：以 adoBase (x, z) 為原點做 1440 格極角分桶，且每桶依離 adoBase 距離 r 遞增排序；
  //      剪影半寬 0.22m＋人肩半寬 0.22m = 0.44m，故只掃射線 ±0.45m 張開的桶，並在 r 超出時提早跳出
  const OCC_BINS = 1440;
  const OCC_TAU = Math.PI * 2;
  const OCC_BIN_W = OCC_TAU / OCC_BINS;
  const OCC_CORRIDOR = 0.45;
  const occCache = new WeakMap();
  // 共用暫存緩衝（避免每次查詢配置陣列）
  let occCap = 256;
  let occNX = new Float64Array(occCap), occNY = new Float64Array(occCap), occNZ = new Float64Array(occCap);
  let occNTop = new Float64Array(occCap), occNSh = new Float64Array(occCap);
  function growOccBuf() {
    occCap *= 2;
    const grow = a => { const b = new Float64Array(occCap); b.set(a); return b; };
    occNX = grow(occNX); occNY = grow(occNY); occNZ = grow(occNZ);
    occNTop = grow(occNTop); occNSh = grow(occNSh);
  }
  function occEntry(seats) {
    let e = occCache.get(seats);
    if (!e || e.len !== seats.length) {
      e = { len: seats.length, crowdH: null, byBase: new Map() };
      occCache.set(seats, e);
    }
    return e;
  }
  function occIndex(seats, ax, az) {
    const entry = occEntry(seats);
    const key = `${ax},${az}`;
    let idx = entry.byBase.get(key);
    if (idx) return { entry, idx };

    const n = seats.length;
    const inner = [];
    const outerIdx = new Uint32Array(n);
    const outerR = new Float32Array(n);
    const outerBin = new Uint16Array(n);
    const counts = new Uint32Array(OCC_BINS);
    let nOut = 0, minR = Infinity;
    for (let i = 0; i < n; i++) {
      const p = seats[i];
      const rx = p.x - ax, rz = p.z - az;
      const r = Math.hypot(rx, rz);
      if (r <= 0.5) {
        inner.push(i);
        continue;
      }
      if (r < minR) minR = r;
      let b = Math.floor(((Math.atan2(rx, rz) + Math.PI) / OCC_TAU) * OCC_BINS);
      if (b >= OCC_BINS) b = OCC_BINS - 1;
      else if (b < 0) b = 0;
      outerIdx[nOut] = i;
      outerR[nOut] = r;
      outerBin[nOut] = b;
      counts[b]++;
      nOut++;
    }
    const start = new Uint32Array(OCC_BINS + 1);
    for (let b = 0; b < OCC_BINS; b++) start[b + 1] = start[b] + counts[b];
    const fill = start.slice();
    const order = new Uint32Array(nOut);
    const rs = new Float32Array(nOut);
    for (let k = 0; k < nOut; k++) {
      const pos = fill[outerBin[k]]++;
      order[pos] = outerIdx[k];
      rs[pos] = outerR[k];
    }
    // 每桶座位數極少，插入排序依 r 遞增排列，查詢即可在超出距離時直接 break
    for (let b = 0; b < OCC_BINS; b++) {
      const lo = start[b], hi = start[b + 1];
      for (let i = lo + 1; i < hi; i++) {
        const rv = rs[i], iv = order[i];
        let j = i - 1;
        while (j >= lo && rs[j] > rv) {
          rs[j + 1] = rs[j];
          order[j + 1] = order[j];
          j--;
        }
        rs[j + 1] = rv;
        order[j + 1] = iv;
      }
    }
    const xs = new Float32Array(nOut);
    const ys = new Float32Array(nOut);
    const zs = new Float32Array(nOut);
    for (let k = 0; k < nOut; k++) {
      const p = seats[order[k]];
      xs[k] = p.x; ys[k] = p.y; zs[k] = p.z;
    }
    idx = { inner, start, order, rs, xs, ys, zs, minR };
    if (entry.byBase.size >= 8) entry.byBase.clear();
    entry.byBase.set(key, idx);
    return { entry, idx };
  }

  // 遮擋：籠子裡的 Ado（腳在 adoBase、寬 0.44m、舞台身高 1.62m＝157cm＋5cm 舞台靴）被前面觀眾擋住幾 %
  //   從眼睛往剪影打 5 × 12 條視線，算有幾條碰到人：人是直立的柱子，頭（半徑 10cm）＋肩膀以下（半寬 22cm）
  //   前面的人會晃、你的頭也會偏：眼睛在正中、往左、往右 15cm（opts.lean）各算一次取平均
  //   opts：heightOf(seat) 那個人的身高、stand 大家站著還是坐著、skip(seat) 沒有人的座位（舞台後方不賣的區）
  function occlusion(seats, me, eye, adoBase, opts = {}) {
    const lean = opts.lean || [-0.15, 0, 0.15];
    const ax = adoBase[0], ay = adoBase[1], az = adoBase[2];
    const hx = ax - me.x, hz = az - me.z, hl = Math.hypot(hx, hz) || 1;
    const { entry, idx } = occIndex(seats, ax, az);
    const heightOf = opts.heightOf || null;
    const useCrowdCache = heightOf === crowdHeight;
    let crowdH = null;
    if (useCrowdCache) {
      crowdH = entry.crowdH || (entry.crowdH = new Float64Array(seats.length));
    }
    const stand = opts.stand !== false;
    const skip = opts.skip || null;
    let blocked = 0, n = 0;
    for (let li = 0; li < lean.length; li++) {
      const d = lean[li];
      blocked += occludedCount(seats, me, me.x + (hz / hl) * d, me.y + eye, me.z - (hx / hl) * d, ax, ay, az, idx, heightOf, useCrowdCache, crowdH, stand, skip);
      n += 60;
    }
    return Math.round((blocked / n) * 100);
  }
  function occludedCount(seats, me, ex, ey, ez, ax, ay, az, idx, heightOf, useCrowdCache, crowdH, stand, skip) {
    const hx = ax - ex, hz = az - ez, hl = Math.hypot(hx, hz) || 1;
    const ux = hx / hl, uz = hz / hl;                     // 水平視線方向
    let nNear = 0;

    const { inner, start, order, rs, xs, ys, zs, minR } = idx;
    for (let i = 0; i < inner.length; i++) {
      const si = inner[i], p = seats[si];
      const dx = p.x - ex, dz = p.z - ez;
      const along = dx * ux + dz * uz;
      if (along <= 0.05 || along >= hl) continue;
      if (Math.abs(dx * uz - dz * ux) > OCC_CORRIDOR) continue;
      if (p === me || (skip && skip(p))) continue;
      let h;
      if (!heightOf) h = 1.65;
      else if (useCrowdCache) {
        h = crowdH[si];
        if (!h) { h = crowdHeight(p); crowdH[si] = h; }
      } else h = heightOf(p);
      const top = stand ? h : h * 0.74;
      if (nNear >= occCap) growOccBuf();
      occNX[nNear] = p.x; occNY[nNear] = p.y; occNZ[nNear] = p.z;
      occNTop[nNear] = top; occNSh[nNear] = top - 0.27;
      nNear++;
    }

    if (minR < Infinity) {
      const eAng = Math.atan2(ex - ax, ez - az);
      const maxDelta = Math.asin(Math.min(1, OCC_CORRIDOR / minR));
      const halfSpan = Math.min(Math.floor(OCC_BINS / 4), Math.ceil(maxDelta / OCC_BIN_W) + 1);
      const centerBin = Math.floor(((eAng + Math.PI) / OCC_TAU) * OCC_BINS);
      const rCapBase = hl + OCC_CORRIDOR;
      for (let db = -halfSpan; db <= halfSpan; db++) {
        let bin = (centerBin + db) % OCC_BINS;
        if (bin < 0) bin += OCC_BINS;
        const lo = start[bin], hi = start[bin + 1];
        if (lo === hi) continue;
        const absDb = db < 0 ? -db : db;
        const delta = absDb > 1 ? (absDb - 1) * OCC_BIN_W : 0;
        const rLim = delta > 0 ? Math.min(rCapBase, OCC_CORRIDOR / Math.sin(delta)) : rCapBase;
        for (let k = lo; k < hi; k++) {
          if (rs[k] > rLim) break;
          const px = xs[k], pz = zs[k];
          const dx = px - ex, dz = pz - ez;
          const along = dx * ux + dz * uz;
          if (along <= 0.05 || along >= hl) continue;
          const perp = dx * uz - dz * ux;
          if (perp > OCC_CORRIDOR || perp < -OCC_CORRIDOR) continue;
          const si = order[k], p = seats[si];
          if (p === me || (skip && skip(p))) continue;
          let h;
          if (!heightOf) h = 1.65;
          else if (useCrowdCache) {
            h = crowdH[si];
            if (!h) { h = crowdHeight(p); crowdH[si] = h; }
          } else h = heightOf(p);
          const top = stand ? h : h * 0.74;
          if (nNear >= occCap) growOccBuf();
          occNX[nNear] = px; occNY[nNear] = ys[k]; occNZ[nNear] = pz;
          occNTop[nNear] = top; occNSh[nNear] = top - 0.27;
          nNear++;
        }
      }
    }

    if (!nNear) return 0;

    // 每一欄（c = 0..4）水平視線固定，t 與水平偏移 p2 與 12 個高度點無關：對每位擋線人只算一次，
    // 求出該欄最高被擋到的剪影高度後直接計算 12 個高度點中有幾點落於下方
    let blocked = 0;
    const tyBase = ay + 0.05, tyStep = 1.52 / 11;
    for (let c = 0; c < 5; c++) {
      const off = (c / 4 - 0.5) * 0.44;
      const Dx = ax + uz * off - ex, Dz = az - ux * off - ez;
      const invDD = 1 / (Dx * Dx + Dz * Dz);
      let maxH = -Infinity, inclusive = false;
      for (let q = 0; q < nNear; q++) {
        const t = ((occNX[q] - ex) * Dx + (occNZ[q] - ez) * Dz) * invDD;
        if (t <= 0 || t >= 1) continue;
        const rx = ex + t * Dx - occNX[q], rz = ez + t * Dz - occNZ[q];
        const p2 = rx * rx + rz * rz;
        if (p2 >= 0.0484) continue;
        const headHit = p2 < 0.01;
        const tyLim = ey + (occNY[q] + (headHit ? occNTop[q] : occNSh[q]) - ey) / t;
        if (tyLim > maxH || (tyLim === maxH && headHit)) {
          maxH = tyLim;
          inclusive = headHit;
        }
      }
      if (maxH === -Infinity) continue;
      for (let r = 0; r < 12; r++) {
        const ty = tyBase + r * tyStep;
        if (inclusive ? ty <= maxH : ty < maxH) blocked++;
      }
    }
    return blocked;
  }

  // 一區的代表座位：離這區所有座位重心最近的那一席（分享預覽圖、每區分享頁用）
  function blockSeat(seats, block) {
    const ss = seats.filter(s => s.block === block);
    if (!ss.length) return null;
    const m = k => ss.reduce((a, s) => a + s[k], 0) / ss.length, cx = m("x"), cy = m("y"), cz = m("z");
    return ss.reduce((best, s) => (Math.hypot(s.x - cx, s.y - cy, s.z - cz) < Math.hypot(best.x - cx, best.y - cy, best.z - cz) ? s : best));
  }

  // 解析座位代號：看台「D-20-70」「d 20 70」「S13B 22 10」；地板「A2-5-12」；名古屋ブリージア「BE1-12-20」（兩個字母，跟地板 E1 分開）
  function parseAny(str) {
    const t = String(str || "").trim().toUpperCase().replace(/^平面/, "").replace(/^特(?=[A-Z])/, "").replace(/\s*[區排号號]\s*/g, " ").trim();
    // 區名：1–2 個字母＋1–3 位數字（京瓷巨蛋的區號是那區最小的座號：V201、RR121）
    const fl = t.match(/^([A-Z]{1,2}\d{1,3}[A-Z]?)\s*[-\s]\s*(\d{1,2})\s*[-\s]\s*(\d{1,3})$/);
    if (fl) return { block: fl[1], row: +fl[2], num: +fl[3] };
    return parseSeat(t);
  }

  return {
    buildSeats, countSeats, validate, findSeat, parseSeat, parseAny, view, mapSvg, floorOutline, roofY, blocks,
    toVenue, layout, forVenue, buildFloorSeats, allSeats, targets, ticketsFor, gatesFor, walkPath, notesFor, rowRanges, seatCode, blockSeat, area, crowdHeight, nakedEye, occlusion, screens, standSeatsIn, origin,
    floorPoly, onFloor, ringPath, ringSection, ringStands, blockName
  };
});
