// Asueアリーナ大阪（大阪市中央体育館 メインアリーナ）的場館資料：3D 場館頁（venue/asue-arena-osaka/）用 shared/venue.js 從這裡算出每個座位的位置。
// 格式跟 venues/ariake-arena.js 一樣（開頭有說明）；這個場館的看台是一圈橢圓，所以每一區的段用程式沿著前緣曲線排，不一段一段手寫。
//
// 座標：原點在地板正中央、高度 0；+y 往上；長軸是 z（77m）、短軸是 x（46m）；單位公尺。
//   舞台那端（N 區那邊）是 -z；面向舞台時右手邊（J 區那邊）是 +x。座位表上 N 在右、A 在上、J 在下、E 在左。
// 每個數字的出處寫在 research/venue/asue-arena-osaka.json。
//   官方：地板 77×46m、天井高中央 26m・周邊 19m、固定席 5,932、可動席 1,390、最大 10,000 人（大阪市スポーツ施設 八幡屋公園 施設概要）
//   座位表（不可轉載，只拿來讀）：A–R（沒有 I、O）16 區圍一圈；1F スタンド 1–9 排一整圈、2F スタンド 10–24 排只在長邊（A、B、R、J、H、K 和四個角的一點點）；
//     可動席 S–Z 在地板邊上；每區座號 1–36 分三段（1–12、13–24、25–36），角落的區比較小
//   **推估**：官方沒公布各區座位數，各區、各排座位數是照座位表的樣子排、再調到總數剛好等於官方數字；排深、高度、地板外形是從座位表量的
(function (root, factory) {
  if (typeof module === "object" && module.exports) module.exports = factory();
  else (root.ADO_VENUES = root.ADO_VENUES || {})["asue-arena-osaka"] = factory();
})(typeof globalThis !== "undefined" ? globalThis : this, function () {
  // ── 1F スタンド的前緣：繞著地板的圓角長方形（超橢圓 |x/A|^5 + |z/B|^5 = 1），比地板外緣再往外 0.4m ──
  const A = 23.4, B = 38.9, N = 5;
  const edge = t => {                                     // t：從 +z（E 那端）起算、往 -x（A 那邊）轉的角度參數
    const c = Math.cos(t), s = Math.sin(t);
    return [-A * Math.sign(s) * Math.pow(Math.abs(s), 2 / N), B * Math.sign(c) * Math.pow(Math.abs(c), 2 / N)];
  };
  // 繞一圈的順序（從 E 開始、經過 A 那一邊）；前緣照長度分給各區：一般區 1 份、角落的區 0.45 份（照座位表的比例）
  const SECTORS = ["E", "D", "C", "B", "A", "R", "Q", "P", "N", "M", "L", "K", "J", "H", "G", "F"];
  const CORNER = new Set(["C", "Q", "L", "G"]);
  const UPPER = new Set(["A", "J"]), UPPER_SIDE = new Set(["B", "R", "K", "H"]);
  // 前緣曲線的弧長表：t → 從 E 正中間量起的長度，反查用
  const STEPS = 4000, arc = [0];
  for (let i = 1; i <= STEPS; i++) {
    const p = edge((2 * Math.PI * (i - 1)) / STEPS), q = edge((2 * Math.PI * i) / STEPS);
    arc.push(arc[i - 1] + Math.hypot(q[0] - p[0], q[1] - p[1]));
  }
  const PERIM = arc[STEPS];
  const tAt = len => {                                    // 弧長 → t
    const L = ((len % PERIM) + PERIM) % PERIM;
    let lo = 0, hi = STEPS;
    while (hi - lo > 1) { const m = (lo + hi) >> 1; if (arc[m] <= L) lo = m; else hi = m; }
    return (2 * Math.PI * (lo + (L - arc[lo]) / (arc[hi] - arc[lo] || 1))) / STEPS;
  };
  // 1F：1–9 排；2F：10–24 排，緊接在 1F 後面（中間一條 0.6m 的走道）
  const F1 = { dd: 0.85, y0: 2.4, dy: 0.45 };
  const F2 = { d0: 9 * 0.85 + 0.6, dd: 0.83, y0: 7.5, dy: 0.5 };
  const band2 = (r0, seats) => ({ rows: [r0, 24], d0: F2.d0 + (r0 - 10) * F2.dd, dd: F2.dd, y0: F2.y0 + (r0 - 10) * F2.dy, dy: F2.dy, level: "2F", seats });

  // 一區：前緣這一段弧切成幾小段（一般區 3 段 × 12 席、角落 2 段 × 6 席），每小段是一條直的
  function standBlock(id, from, to) {
    const corner = CORNER.has(id), nSub = corner ? 2 : 3, per = corner ? 6 : 12;
    const parts = [];
    for (let k = 0; k < nSub; k++) {
      // 這一小段：弧的中點在曲線上，沿切線排（直線在曲線外側，不會切進地板）
      const l0 = from + ((to - from) * k) / nSub, l1 = from + ((to - from) * (k + 1)) / nSub;
      const a = edge(tAt(l0)), b = edge(tAt(l1)), m = edge(tAt((l0 + l1) / 2));
      const len = Math.hypot(b[0] - a[0], b[1] - a[1]);
      const dir = [(b[0] - a[0]) / len, (b[1] - a[1]) / len];
      const lo = k * per + 1, hi = lo + per - 1;
      const bands = corner
        ? [{ rows: [1, 4], d0: 0, dd: F1.dd, y0: F1.y0, dy: F1.dy, level: "1F", seats: [[lo, hi - 1]] },
           { rows: [5, 9], d0: 4 * F1.dd, dd: F1.dd, y0: F1.y0 + 4 * F1.dy, dy: F1.dy, level: "1F" }]
        : [{ rows: [1, 3], d0: 0, dd: F1.dd, y0: F1.y0, dy: F1.dy, level: "1F", seats: [[lo + 1, hi - 1]] },
           { rows: [4, 6], d0: 3 * F1.dd, dd: F1.dd, y0: F1.y0 + 3 * F1.dy, dy: F1.dy, level: "1F", seats: [[lo, hi - 1]] },
           { rows: [7, 9], d0: 6 * F1.dd, dd: F1.dd, y0: F1.y0 + 6 * F1.dy, dy: F1.dy, level: "1F" }];
      // 2F：A／J 中間那段 10–24 排、兩邊 14–24 排；B、R、K、H 每段 13–24 排、中間約 7 席；角落第一段 15–24 排 3 席
      if (UPPER.has(id)) bands.push(band2(k === 1 ? 10 : 14));
      if (UPPER_SIDE.has(id)) bands.push(band2(13, [[lo + 2, lo + (k === 2 ? 7 : 8)]]));
      if (corner && k === 0 && (id === "C" || id === "Q" || id === "G" || id === "L")) bands.push(band2(15, [[lo + 1, lo + 3]]));
      const c = [m[0], m[1]];
      parts.push({ c, dir, slots: [lo, hi], pitch: Math.min(0.5, len / (per + 0.5)) });
      parts[parts.length - 1].bands = bands;
    }
    const hasUpper = UPPER.has(id) || UPPER_SIDE.has(id) || corner;
    return { id, level: "1F", label: { zh: `${id} 區${hasUpper ? "（1F・2F）" : "（1F）"}`, en: `Block ${id}`, ja: `${id}ブロック` }, parts };
  }

  const W8 = SECTORS.map(id => (CORNER.has(id) ? 0.45 : 1)), unit = PERIM / W8.reduce((a, b) => a + b, 0);
  let at = -unit / 2;                                     // E 的正中間對準 +z 軸
  const blocks = SECTORS.map((id, i) => { const from = at; at += W8[i] * unit; return standBlock(id, from, at); });

  // ── 可動席 S–Z：地板邊上、面向地板中心（舞台製作可以收起來） ──
  const R = { kind: "retractable", pitch: 0.5 };
  const rband = (rows, seats) => ({ rows, d0: (rows[0] - 1) * 0.8, dd: 0.8, y0: 0.3 + (rows[0] - 1) * 0.25, dy: 0.25, level: "1F", seats });
  const diag = (x, z) => { const l = Math.hypot(x, z); return [-z / l, x / l]; };   // 跟往中心的方向垂直
  blocks.push(
    // 長邊正中間：A 前面是 S、J 前面是 W
    { id: "S", level: "1F", label: { zh: "S 區（可動席）", en: "Block S (retractable)", ja: "Sブロック（可動席）" },
      parts: [{ ...R, c: [-16.6, 0], dir: [0, -1], slots: [1, 30], aisleAfter: [10, 20], aisleW: 1, bands: [rband([1, 6])] }] },
    { id: "W", level: "1F", label: { zh: "W 區（可動席）", en: "Block W (retractable)", ja: "Wブロック（可動席）" },
      parts: [{ ...R, c: [16.6, 0], dir: [0, 1], slots: [1, 30], aisleAfter: [10, 20], aisleW: 1, bands: [rband([1, 6])] }] },
    // 兩端：E 前面是 U（中間留一條走道）、N 前面是 Y
    { id: "U", level: "1F", label: { zh: "U 區（可動席）", en: "Block U (retractable)", ja: "Uブロック（可動席）" },
      parts: [{ ...R, c: [0, 31.6], dir: [-1, 0], slots: [1, 20], aisleAfter: [10], aisleW: 3, bands: [rband([1, 8])] }] },
    { id: "Y", level: "1F", label: { zh: "Y 區（可動席）", en: "Block Y (retractable)", ja: "Yブロック（可動席）" },
      parts: [{ ...R, c: [0, -31.6], dir: [1, 0], slots: [1, 29], aisleAfter: [9, 19], aisleW: 1, bands: [rband([1, 6]), rband([7, 8], [[1, 28]])] }] },
    // 四個角：T（A 側、E 端）、Z（A 側、N 端）、V（J 側、E 端）、X（J 側、N 端），斜斜面向地板中心
    ...[["T", -18.6, 20.8], ["Z", -18.6, -20.8], ["V", 18.6, 20.8], ["X", 18.6, -20.8]].map(([id, x, z]) => ({
      id, level: "1F", label: { zh: `${id} 區（可動席）`, en: `Block ${id} (retractable)`, ja: `${id}ブロック（可動席）` },
      parts: [{ ...R, c: [x, z], dir: diag(x, z), slots: [1, 20], aisleAfter: [10], aisleW: 1, bands: [rband([1, 8])] }]
    }))
  );

  return {
    id: "asue-arena-osaka",
    name: { zh: "Asue 競技場大阪", en: "Asue Arena Osaka", ja: "Asueアリーナ大阪" },
    city: { zh: "大阪", en: "Osaka", ja: "大阪" },
    updated: "2026-12-10",
    research: "research/venue/asue-arena-osaka.json",
    example: "J 18 20",                                   // 選座位欄的範例座號
    disclaimer: "依官方設施資料（地板 77×46m、天井高中央 26m・周邊 19m、固定席 5,932、可動席 1,390）與公開座位表建模；各區、各排座位數官方沒有公布，是照座位表排出來再對上總數的推估，僅供參考。",

    // 官方只有總數：check 對總數，各區是推估
    official: { totalFixed: 5932, totalRetractable: 1390, max: 10000 },

    // 地板範圍（畫圖、檢查用）：官方地板 77×46m 量到看台最外側，看台前緣是圓角，所以這裡取小一點、四角切 10m
    floor: { w: 44, d: 75, chamfer: 10 },
    shell: {
      walls: { x: 50, z: 52 },
      // 圓頂：中間最高 26m、往外降到周邊約 19m（官方「天井高 中央部26m・周辺部19m」）
      roof: { y0: 26, k: -0.0025 }
    },
    // 樓層高度：1F スタンド第 1 排、2F スタンド第 10 排的地板（推估）
    levels: { "1F": { y: 2.4 }, "2F": { y: 7.5 } },
    blocks,
    // 入口：官方沒有公開編號和位置，先不放（資訊卡不顯示入口；從入口走過去改成從通道走）
    gates: []
  };
});
