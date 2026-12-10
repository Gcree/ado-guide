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

    const { floor, shell } = venue;
    // 地板範圍：四個角切掉 chamfer 的八邊形
    const onFloor = (x, z) => {
      const ax = Math.abs(x), az = Math.abs(z), hw = floor.w / 2, hd = floor.d / 2, ch = floor.chamfer || 0;
      return ax < hw && az < hd && (ax - (hw - ch)) + (az - (hd - ch)) < ch;
    };
    for (const s of seats) {
      const key = `${s.block} ${s.row} 排 ${s.num} 號`;
      if (s.kind === "fixed" && onFloor(s.x, s.z)) errors.push(`${key} 是固定席卻在地板範圍內`);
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
      if (!own.length) continue;                                   // 這個配置沒用到的區（例如收起來的可動席）不畫
      parts.push(`<g class="vm-block" data-block="${block.id}" data-level="${block.level}" tabindex="0" role="button" aria-label="${block.label[opts.lang || "zh"]}">`);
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
      // 區名放在固定席的中心（只有可動席的區用全部座位；被上層蓋住的區用資料裡的 mapLabel）
      const fixed = own.filter(s => s.kind === "fixed"), fx = fixed.length ? fixed : own;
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

  // ── 舞台製作（productions/<id>.js）：舞台框 → 場館座標、地板座位、看的目標、票種 ──
  // 舞台框的原點在「舞台那端地板邊緣」正中間，+z 往觀眾那邊
  function toVenue(venue, p) {
    return [p[0], p[1], r2(-venue.floor.d / 2 + p[2])];
  }

  // 這個製作在這個場館的配置（retract、behind、floor、partition）
  function layout(venue, prod) {
    return (prod.venues && prod.venues[venue.id]) || {};
  }

  // 這個製作用到的場內範圍（場館座標的 z）：展覽館只用一部分時，製作寫 partition（舞台框的 z，隔間牆的位置）
  //   回傳 { z0, z1, wall }：z0 舞台那端、z1 觀眾最後面；wall 有隔間牆時是牆的 z，沒有是 null
  function area(venue, prod) {
    const hd = venue.floor.d / 2, part = prod ? layout(venue, prod).partition : null;
    const wall = part != null ? r2(-hd + part) : null;
    return { z0: -hd, z1: wall != null ? wall : hd, wall };
  }

  // 地板座位：區名＝字母（從舞台往後）＋數字（面向舞台從左到右），區內排從 1 開始、號碼從左邊開始
  //   f.fit：地板四角是圓的（看台前緣），超出地板範圍（往內縮 f.fit 公尺）的座位不排：後排角落的區會短一點
  function buildFloorSeats(venue, prod) {
    const f = layout(venue, prod).floor;
    if (!f) return [];
    const out = [];
    const hw = venue.floor.w / 2, hd = venue.floor.d / 2, ch = venue.floor.chamfer || 0, m = f.fit || 0;
    const inside = (x, z) => !m || (Math.abs(x) <= hw - m + 1e-6 && Math.abs(z) <= hd - m + 1e-6 && Math.abs(x) + Math.abs(z) <= hw + hd - ch - m * Math.SQRT2 + 1e-6);
    const widths = f.cols.map(n => (n - 1) * f.pitch);
    const total = widths.reduce((a, b) => a + b, 0) + f.colAisle * (f.cols.length - 1);
    const blockDepth = (f.rowsPer - 1) * f.dd;
    f.rows.forEach((letter, ri) => {
      const zStart = f.z0 + ri * (blockDepth + f.dd + f.crossAisle);
      let x0 = -total / 2;
      f.cols.forEach((n, ci) => {
        const block = `${letter}${ci + 1}`;
        for (let row = 1; row <= f.rowsPer; row++) {
          const z = -venue.floor.d / 2 + zStart + (row - 1) * f.dd;
          for (let num = 1; num <= n; num++) {
            if (!inside(x0 + (num - 1) * f.pitch, z)) continue;
            out.push({ block, level: "1F", kind: "floor", row, num, x: r2(x0 + (num - 1) * f.pitch), y: 0, z: r2(z), yaw: r2(Math.PI) });
          }
        }
        x0 += widths[ci] + f.colAisle;
      });
    });
    return out;
  }

  // 這個製作在這個場館用的看台：展覽館的可動階段席可以搬，製作可以自己擺（layout.stands，寫法跟場館的 blocks 一樣、場館座標）；
  //   有 stands 時，場館資料裡只有可動席的區（官方平面圖的擺法）都不用，換成製作的
  function venueFor(venue, prod) {
    const st = prod && layout(venue, prod).stands;
    if (!st) return venue;
    const onlyRetract = b => !b.like && b.parts.every(p => p.kind === "retractable");
    return { ...venue, blocks: [...venue.blocks.filter(b => !onlyRetract(b)), ...st] };
  }

  // 整場的座位：看台（照配置收起可動席）＋地板
  function allSeats(venue, prod) {
    const lay = prod ? layout(venue, prod) : {};
    return [...buildSeats(venueFor(venue, prod), { retract: lay.retract }), ...(prod ? buildFloorSeats(venue, prod) : [])];
  }

  // 從座位看的目標：籠子裡 Ado 的胸口高度、主螢幕中心
  // 這個製作在這個場館的螢幕：製作的 screens，場館配置的 screens 可以逐塊蓋掉（{ left: { at: [x, y, z] } }，舞台框座標）
  //   小場館的看台貼著舞台時用：側螢幕照預設位置會插進看台
  function screens(venue, prod) {
    const over = (prod && layout(venue, prod).screens) || {};
    return ((prod && prod.screens) || []).map(sc => ({ ...sc, ...(over[sc.id] || {}) }));
  }

  // 一個盒子（場館座標 x0–x1、z0–z1、高度 y1 以下）裡有沒有看台座位：舞台設備不能插進看台
  function standSeatsIn(seats, x0, x1, z0, z1, y1, pad = 0.4) {
    return seats.filter(s => s.kind !== "floor" && s.y < y1 && s.x > x0 - pad && s.x < x1 + pad && s.z > z0 - pad && s.z < z1 + pad);
  }

  function targets(venue, prod) {
    const c = prod.cage, main = screens(venue, prod).find(s => s.id === "main");
    return {
      cage: toVenue(venue, [c.at[0], c.at[1] + 1.3, c.at[2]]),
      screen: main ? toVenue(venue, main.at) : null
    };
  }

  // 這個座位可能是哪種票（預測）
  // 票種：製作的 tickets 是預設；場館配置的 tickets 可以逐票種蓋掉 floor／stand
  //   stand 的寫法："D"（整區）、"A:10-24"（這區這幾排）、"*:1-9"（每一區的這幾排）
  function ticketsFor(prod, seat, venueId) {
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

  // 肉眼模式：Ado 的剪影（高約 1.6m）在你眼中占幾度。伸直手臂時一根小指寬約 1°（天文觀測常用的估法）
  //   screenFirst：小於 2.5°（大約 37m 外）就看不清楚動作，主要看大螢幕
  function nakedEye(dist, h = 1.6) {
    const deg = 2 * Math.atan(h / 2 / Math.max(dist, 0.1)) * 180 / Math.PI;
    return { deg: Math.round(deg * 10) / 10, fingers: Math.max(0.5, Math.round(deg * 2) / 2), screenFirst: deg < 2.5 };
  }

  // 這個人（站或坐）頭頂、肩膀離座位地板多高：坐著頭頂約是身高的 74%（跟 3D 人偶一樣），頭＋脖子約 27cm
  const bodyOf = (h, stand) => { const top = stand ? h : h * 0.74; return { top, shoulder: top - 0.27 }; };

  // 遮擋：籠子裡的 Ado（腳在 adoBase、寬 0.44m、高 1.6m）被前面觀眾擋住幾 %
  //   從眼睛往剪影打 5 × 12 條視線，算有幾條碰到人：人是直立的柱子，頭（半徑 10cm）＋肩膀以下（半寬 22cm）
  //   前面的人會晃、你的頭也會偏：眼睛在正中、往左、往右 15cm（opts.lean）各算一次取平均
  //   opts：heightOf(seat) 那個人的身高、stand 大家站著還是坐著、skip(seat) 沒有人的座位（舞台後方不賣的區）
  function occlusion(seats, me, eye, adoBase, opts = {}) {
    const lean = opts.lean || [-0.15, 0, 0.15];
    const hx = adoBase[0] - me.x, hz = adoBase[2] - me.z, hl = Math.hypot(hx, hz) || 1;
    let blocked = 0, n = 0;
    for (const d of lean) {
      const m = occludedFrom(seats, me, [me.x + (hz / hl) * d, me.y + eye, me.z - (hx / hl) * d], adoBase, opts);
      m.forEach(b => { n++; if (b) blocked++; });
    }
    return Math.round((blocked / n) * 100);
  }
  function occludedFrom(seats, me, E, adoBase, opts) {
    const heightOf = opts.heightOf || (() => 1.65), stand = opts.stand !== false, skip = opts.skip || (() => false);
    const hx = adoBase[0] - E[0], hz = adoBase[2] - E[2], hl = Math.hypot(hx, hz) || 1;
    const ux = hx / hl, uz = hz / hl;                     // 水平視線方向
    // 擋得到的人：在你和 Ado 之間、離水平視線 1m 以內
    const near = [];
    for (const p of seats) {
      if (p === me || skip(p)) continue;
      const dx = p.x - E[0], dz = p.z - E[2], along = dx * ux + dz * uz;
      if (along <= 0.05 || along >= hl) continue;
      if (Math.abs(dx * uz - dz * ux) > 1) continue;
      near.push({ x: p.x, y: p.y, z: p.z, ...bodyOf(heightOf(p), stand) });
    }
    const mask = [];
    for (let c = 0; c < 5; c++) {
      const off = (c / 4 - 0.5) * 0.44;
      const tx = adoBase[0] + uz * off, tz = adoBase[2] - ux * off;  // 剪影的寬度方向跟視線垂直
      for (let r = 0; r < 12; r++) {
        const ty = adoBase[1] + 0.05 + (r / 11) * 1.5;
        const Dx = tx - E[0], Dy = ty - E[1], Dz = tz - E[2], dd = Dx * Dx + Dz * Dz;
        let hit = false;
        for (const q of near) {
          const t = ((q.x - E[0]) * Dx + (q.z - E[2]) * Dz) / dd;
          if (t <= 0 || t >= 1) continue;
          const perp = Math.hypot(E[0] + t * Dx - q.x, E[2] + t * Dz - q.z), y = E[1] + t * Dy - q.y;
          if ((y <= q.top && y >= q.shoulder && perp < 0.1) || (y < q.shoulder && perp < 0.22)) { hit = true; break; }
        }
        mask.push(hit);
      }
    }
    return mask;
  }

  // 一區的代表座位：離這區所有座位重心最近的那一席（分享預覽圖、每區分享頁用）
  function blockSeat(seats, block) {
    const ss = seats.filter(s => s.block === block);
    if (!ss.length) return null;
    const m = k => ss.reduce((a, s) => a + s[k], 0) / ss.length, cx = m("x"), cy = m("y"), cz = m("z");
    return ss.reduce((best, s) => (Math.hypot(s.x - cx, s.y - cy, s.z - cz) < Math.hypot(best.x - cx, best.y - cy, best.z - cz) ? s : best));
  }

  // 解析座位代號：看台「D-20-70」「d 20 70」；地板「A2-5-12」；名古屋ブリージア「BE1-12-20」（兩個字母，跟地板 E1 分開）
  function parseAny(str) {
    const t = String(str || "").trim().toUpperCase();
    const fl = t.match(/^([A-Z]{1,2}\d{1,2})\s*[-\s]\s*(\d{1,2})\s*[-\s]\s*(\d{1,3})$/);
    if (fl) return { block: fl[1], row: +fl[2], num: +fl[3] };
    return parseSeat(t);
  }

  return {
    buildSeats, countSeats, validate, findSeat, parseSeat, parseAny, view, mapSvg, roofY, blocks,
    toVenue, layout, buildFloorSeats, allSeats, targets, ticketsFor, gatesFor, walkPath, notesFor, rowRanges, seatCode, blockSeat, area, crowdHeight, nakedEye, occlusion, screens, standSeatsIn, venueFor
  };
});
