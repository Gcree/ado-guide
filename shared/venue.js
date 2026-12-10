// 3D 場館頁的場館計算：從 venues/<id>.js 的看台描述算出每個座位的位置、對帳座位數、量距離角度、畫迷你座位圖。
// 不依賴 three.js，建置期（Node）、檢查腳本和瀏覽器共用。格式說明見 venues/ariake-arena.js 開頭。
(function (root, factory) {
  if (typeof module === "object" && module.exports) module.exports = factory();
  else root.ADO_VENUE = factory();
})(typeof globalThis !== "undefined" ? globalThis : this, function () {
  "use strict";

  const r2 = n => Math.round(n * 100) / 100;
  const inRanges = (n, ranges) => ranges.some(([a, b]) => n >= a && n <= b);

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
                  block: block.id, level: block.level, kind, row, num,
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
    for (const kind of ["fixed", "retractable"]) {
      const want = venue.official[kind] || {};
      for (const id of new Set([...Object.keys(want), ...Object.keys(c[kind])])) {
        if ((c[kind][id] || 0) !== want[id]) errors.push(`${id} 區${kind === "fixed" ? "固定席" : "可動席"}產生 ${c[kind][id] || 0} 席，官方是 ${want[id]} 席`);
      }
    }
    const sum = o => Object.values(o).reduce((a, b) => a + b, 0);
    if (sum(venue.official.fixed) !== venue.official.totalFixed) errors.push(`官方固定席各區加總 ${sum(venue.official.fixed)}，跟總數 ${venue.official.totalFixed} 不符`);
    if (venue.official.retractable && sum(venue.official.retractable) !== venue.official.totalRetractable) errors.push(`官方可動席各區加總跟總數不符`);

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

    const { floor, shell } = venue;
    for (const s of seats) {
      const key = `${s.block} ${s.row} 排 ${s.num} 號`;
      if (s.kind === "fixed" && Math.abs(s.x) < floor.w / 2 && Math.abs(s.z) < floor.d / 2) errors.push(`${key} 是固定席卻在地板範圍內`);
      if (Math.abs(s.x) > shell.walls.x || Math.abs(s.z) > shell.walls.z) errors.push(`${key} 在外牆外面`);
      if (s.y + 2.2 > roofY(venue, s.x, s.z)) errors.push(`${key} 頭頂離屋頂不到 2.2m`);
    }
    return errors.slice(0, 40);
  }

  function roofY(venue, x, z) {
    const r = venue.shell.roof;
    return r.y0 + r.k * (x * x + z * z);
  }

  // 找一個座位："D", 20, 70 → 座位資料（沒有就 null）
  function findSeat(seats, block, row, num) {
    return seats.find(s => s.block === block && s.row === +row && s.num === +num) || null;
  }

  // 解析「D-20-70」「D 20 70」「d20-70」
  function parseSeat(str) {
    const m = String(str || "").trim().toUpperCase().match(/^([A-Z])\s*[-\s]?\s*(\d{1,2})\s*[-\s]\s*(\d{1,3})$/);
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

  // 迷你座位圖：俯視，舞台在上（-z 往上）。每區一個 <g data-block>，每段畫成一塊多邊形；可選畫每個座位的點
  function mapSvg(venue, opts = {}) {
    const scale = opts.scale || 6;
    const pad = 4;
    const W = venue.shell.walls.x + pad, D = venue.shell.walls.z + pad;
    const X = x => r2((x + W) * scale), Y = z => r2((z + D) * scale);
    const f = venue.floor;
    const hw = f.w / 2, hd = f.d / 2, ch = f.chamfer;
    const floorPts = [[-hw + ch, -hd], [hw - ch, -hd], [hw, -hd + ch], [hw, hd - ch], [hw - ch, hd], [-hw + ch, hd], [-hw, hd - ch], [-hw, -hd + ch]];
    const pts = arr => arr.map(([x, z]) => `${X(x)},${Y(z)}`).join(" ");
    const parts = [];
    parts.push(`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${r2(2 * W * scale)} ${r2(2 * D * scale)}" class="venue-map" role="img" aria-label="${opts.label || venue.name.zh}">`);
    parts.push(`<polygon class="vm-floor" points="${pts(floorPts)}"/>`);
    const seats = opts.seats || buildSeats(venue);
    // 上層先畫、2F 最後畫：短邊的 2F A／C 疊在 3F E／G 底下，這樣才點得到
    const order = blocks(venue).filter(b => !opts.levels || opts.levels.includes(b.level)).sort((a, b) => b.level.localeCompare(a.level));
    for (const block of order) {
      const own = seats.filter(s => s.block === block.id);
      parts.push(`<g class="vm-block" data-block="${block.id}" data-level="${block.level}" tabindex="0" role="button" aria-label="${block.label.zh}">`);
      for (const kind of ["retractable", "fixed"]) {
        const ss = own.filter(s => s.kind === kind);
        if (!ss.length) continue;
        // 每段各畫一塊：用這段座位在段座標裡的最小最大值圍成四邊形
        for (const part of block.parts.filter(p => (p.kind || "fixed") === kind)) {
          const n = outward(part);
          const inPart = ss.filter(s => {
            const off = slotOffsets(part);
            return s.num in off && part.bands.some(b => s.row >= b.rows[0] && s.row <= b.rows[1]) && Math.abs((s.x - part.c[0]) * n[0] + (s.z - part.c[1]) * n[1]) < 20 && Math.abs((s.x - part.c[0]) * part.dir[0] + (s.z - part.c[1]) * part.dir[1] - off[s.num]) < 0.05;
          });
          if (!inPart.length) continue;
          let a0 = Infinity, a1 = -Infinity, o0 = Infinity, o1 = -Infinity;
          for (const s of inPart) {
            const a = (s.x - part.c[0]) * part.dir[0] + (s.z - part.c[1]) * part.dir[1];
            const o = (s.x - part.c[0]) * n[0] + (s.z - part.c[1]) * n[1];
            a0 = Math.min(a0, a); a1 = Math.max(a1, a); o0 = Math.min(o0, o); o1 = Math.max(o1, o);
          }
          a0 -= 0.3; a1 += 0.3; o0 -= 0.45; o1 += 0.45;
          const P = (a, o) => [part.c[0] + part.dir[0] * a + n[0] * o, part.c[1] + part.dir[1] * a + n[1] * o];
          parts.push(`<polygon class="vm-${kind}" points="${pts([P(a0, o0), P(a1, o0), P(a1, o1), P(a0, o1)])}"/>`);
        }
      }
      // 區名放在固定席的中心（被上層蓋住的區用資料裡的 mapLabel）
      const fx = own.filter(s => s.kind === "fixed");
      const [cx, cz] = block.mapLabel || [fx.reduce((a, s) => a + s.x, 0) / fx.length, fx.reduce((a, s) => a + s.z, 0) / fx.length];
      parts.push(`<text class="vm-label" x="${X(cx)}" y="${Y(cz)}" text-anchor="middle" dominant-baseline="central">${block.id}</text>`);
      parts.push(`</g>`);
    }
    if (opts.dots) {
      // 每層一條路徑，每個座位是一段長度 0 的圓頭線（比一萬多個 <circle> 小很多）
      parts.push(`<g class="vm-seats" fill="none" stroke-linecap="round" stroke-width="${r2(scale * 0.36)}">`);
      const byLevel = {};
      for (const s of seats) {
        if (opts.levels && !opts.levels.includes(s.level)) continue;
        (byLevel[s.level] = byLevel[s.level] || []).push(`M${Math.round(+X(s.x))} ${Math.round(+Y(s.z))}h0`);
      }
      for (const lv of Object.keys(byLevel).sort()) parts.push(`<path class="vm-seat vm-${lv}" d="${byLevel[lv].join("")}"/>`);
      parts.push(`</g>`);
    }
    if (opts.extra) parts.push(opts.extra);
    parts.push(`</svg>`);
    return parts.join("\n");
  }

  return { buildSeats, countSeats, validate, findSeat, parseSeat, view, mapSvg, roofY, blocks };
});
