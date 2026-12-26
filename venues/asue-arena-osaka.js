// Asueアリーナ大阪（大阪市中央体育館 メインアリーナ）的場館資料：3D 場館頁（venue/asue-arena-osaka/）用 shared/venue.js 從這裡算出每個座位的位置。
// 格式跟 venues/ariake-arena.js 一樣（開頭有說明）；這個場館的看台是一圈橢圓，所以每一區的段用程式沿著前緣曲線排，不一段一段手寫。
//
// 座標：原點在地板正中央、高度 0；+y 往上；長軸是 z（77m）、短軸是 x（46m）；單位公尺。
//   舞台那端（N 區那邊）是 -z；面向舞台時右手邊（J 區那邊）是 +x。座位表上 N 在右、A 在上、J 在下、E 在左。
// 每個數字的出處寫在 research/venue/asue-arena-osaka.json。
//   官方：地板 77×46m、天井高中央 26m・周邊 19m、固定席 5,932、可動席 1,390、最大 10,000 人（大阪市スポーツ施設 八幡屋公園 施設概要）
//   官方座位表（八幡屋公園網站「メインアリーナ座席表」，每區一張圖，不可轉載，只拿來讀數字）：A–R（沒有 I、O）16 區圍一圈＋A 前面的 RB 區；
//     每張圖寫了這區幾席（加起來剛好 5,932＋1,390）、每排從幾號到幾號；1F スタンド 1–9 排、2F スタンド 10–24 排只在長邊和四個角；
//     可動席 S–Z 在地板邊上，8 排
//   **推估**：排深、高度、地板外形、看台前緣曲線是從座位表量的；扇形的角落用一段直線排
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
  const F1 = { d0: 0, dd: 0.85, y0: 2.4, dy: 0.45 };
  const F2 = { d0: 9 * 0.85 + 0.6, dd: 0.83, y0: 7.5, dy: 0.5 };

  // ── 各區的排法：照官方座位表（八幡屋公園網站「メインアリーナ座席表」各區圖）一排一排讀 ──
  //   一區分 2–3 段（段跟段之間是走道），每段一個號碼範圍；每排寫 [排起, 排迄, 號起, 號迄, (號起, 號迄…)]
  //   號碼方向：沿著前緣曲線從 E 經 A 繞一圈時號碼往下數（A 區 36 號在 B 那側、1 號在 R 那側），每一區都一樣
  const seg = (lo, hi, ...rows) => ({ slots: [lo, hi], rows });
  // E、N（兩端正中間）：3 段 × 12，1F 9 排（第 1 排 10 席、2–5 排 11 席、6–9 排 12 席）＝306
  const endRows = lo => [[1, 1, lo, lo + 9], [2, 5, lo, lo + 10], [6, 9, lo, lo + 11]];
  const END = [seg(1, 12, ...endRows(1)), seg(13, 24, ...endRows(13)), seg(25, 36, ...endRows(25))];
  // D、F、M、P（兩端靠角落）：2 段，排法跟 E 一樣＝204
  const END2 = [seg(1, 12, ...endRows(1)), seg(13, 24, ...endRows(13))];
  // A、J（長邊正中間）：2F 10–24 排一樣（440 席）；1F J 是 3 段 × 11（第 9 排有輪椅席），A 只有兩邊各 6 席、中間是 RB 區
  const up = [[14, 23, 1, 12], [24, 24, 2, 12]], upC = [[10, 11, 13, 23], [12, 24, 13, 24]], up3 = [[14, 23, 25, 36], [24, 24, 25, 35]];
  const A_ = [seg(1, 12, [1, 8, 1, 6], ...up), seg(13, 24, ...upC), seg(25, 36, [1, 8, 31, 36], ...up3)];
  const J_ = [seg(1, 12, [1, 8, 1, 11], [9, 9, 1, 2, 10, 11], ...up), seg(13, 24, [1, 9, 13, 23], ...upC),
    seg(25, 36, [1, 8, 25, 35], [9, 9, 25, 26, 34, 35], ...up3)];
  // B、R、K、H（長邊兩側）：1F 3 段 × 11（中間段第 9 排有輪椅席）＝290；2F 靠 A／J 那段最深（10–23 排）、往角落變淺＝335
  const side1F = [[1, 9, 1, 11]], side1Fc = [[1, 8, 13, 23], [9, 9, 13, 14, 22, 23]], side1F3 = [[1, 9, 25, 35]];
  //   B、K：1 號那段靠 A／J
  const LONG_1 = [
    seg(1, 12, ...side1F, [10, 11, 1, 11], [12, 21, 1, 12], [22, 22, 1, 11], [23, 23, 1, 6]),
    seg(13, 24, ...side1Fc, [14, 18, 13, 24], [19, 19, 13, 23], [20, 20, 13, 21], [21, 21, 13, 17]),
    seg(25, 36, ...side1F3, [10, 11, 25, 35], [12, 15, 25, 36], [16, 16, 25, 35], [17, 17, 25, 30], [18, 18, 25, 28])
  ];
  //   R、H：36 號那段靠 A／J
  const LONG_3 = [
    seg(1, 12, ...side1F, [10, 11, 1, 11], [12, 15, 1, 12], [16, 16, 2, 12], [17, 17, 7, 12], [18, 18, 9, 12]),
    seg(13, 24, ...side1Fc, [14, 18, 13, 24], [19, 19, 14, 24], [20, 20, 16, 24], [21, 21, 20, 24]),
    seg(25, 36, ...side1F3, [10, 11, 25, 35], [12, 21, 25, 36], [22, 22, 26, 36], [23, 23, 31, 36])
  ];
  // 四個角：一段直的（11 席 × 9 排，上面 2F 10–13 排 29 席）＋一段扇形（前面窄、後面 11 席）
  //   C、L：直的是 1–11；G、Q：直的是 12–22。Q 直的那段前 3 排是空的（座位表上一塊平台）＝148，其他 177
  const fan = (lo, ns, at) => ns.map((n, i) => (at === "lo" ? [i + 1, i + 1, lo, lo + n - 1] : [i + 1, i + 1, lo + 11 - n, lo + 10]));
  const CORNER_1 = [
    seg(1, 11, [1, 9, 1, 11], [10, 10, 1, 11], [11, 11, 1, 9], [12, 12, 1, 6], [13, 13, 1, 3]),
    seg(12, 22, ...fan(12, [1, 3, 4, 5, 7, 8, 10, 11], "lo"))
  ];
  const upper12 = [[10, 10, 12, 22], [11, 11, 14, 22], [12, 12, 17, 22], [13, 13, 20, 22]];
  const CORNER_G = [seg(1, 11, ...fan(1, [1, 3, 4, 5, 7, 8, 10, 11], "lo")), seg(12, 22, [1, 9, 12, 22], ...upper12)];
  const CORNER_Q = [seg(1, 11, ...fan(1, [2, 3, 3, 4, 5, 7, 8, 10, 11], "lo")), seg(12, 22, [4, 9, 12, 22], ...upper12)];
  const SPEC = {
    E: END, D: END2, C: CORNER_1, B: LONG_1, A: A_, R: LONG_3, Q: CORNER_Q, P: END2,
    N: END, M: END2, L: CORNER_1, K: LONG_1, J: J_, H: LONG_3, G: CORNER_G, F: END2
  };

  // 一段的每排 → bands（1F 一條、2F 一條，沒寫到的排沒有座位）
  function bandsOf(sg) {
    const r1 = {}, r2 = {};
    for (const [a, b, ...nums] of sg.rows) {
      for (let r = a; r <= b; r++) {
        const into = r <= 9 ? r1 : r2;
        for (let i = 0; i < nums.length; i += 2) (into[r] = into[r] || []).push([nums[i], nums[i + 1]]);
      }
    }
    const out = [];
    if (Object.keys(r1).length) out.push({ rows: [1, 9], ...F1, level: "1F", seats: [], rowSeats: r1 });
    if (Object.keys(r2).length) out.push({ rows: [10, 24], ...F2, level: "2F", seats: [], rowSeats: r2 });
    return out;
  }

  // 前緣分給每一段：照段寬（每席 0.5m＋走道 1m）的比例；繞一圈的順序是號碼大的段先
  const segW = sg => (sg.slots[1] - sg.slots[0] + 1) * 0.5 + 1;
  const total = SECTORS.reduce((t, id) => t + SPEC[id].reduce((u, sg) => u + segW(sg), 0), 0), k = PERIM / total;
  let at = -SPEC.E.reduce((u, sg) => u + segW(sg), 0) * k / 2;   // E 的正中間對準 +z 軸
  const geo = {};                                                  // 每區每段的位置（RB 要用 A 中間那段）
  const blocks = SECTORS.map(id => {
    const parts = [...SPEC[id]].reverse().map(sg => {
      const l0 = at, l1 = at + segW(sg) * k, n = sg.slots[1] - sg.slots[0] + 1;
      at = l1;
      // 這一段：弧的中點在曲線上，沿切線排（直線在曲線外側，不會切進地板）；dir 從號碼小的那端指向大的那端
      const a = edge(tAt(l0 + 0.5 * k)), b = edge(tAt(l1 - 0.5 * k)), m = edge(tAt((l0 + l1) / 2));
      const len = Math.hypot(b[0] - a[0], b[1] - a[1]);
      return { c: [m[0], m[1]], dir: [(a[0] - b[0]) / len, (a[1] - b[1]) / len], slots: sg.slots, pitch: Math.min(0.5, len / (n - 0.5)), bands: bandsOf(sg) };
    });
    geo[id] = parts;
    const has2F = parts.some(pt => pt.bands.some(bd => bd.level === "2F"));
    return { id, level: "1F", label: { zh: `${id} 區${has2F ? "（1F・2F）" : "（1F）"}`, en: `Block ${id}`, ja: `${id}ブロック` }, parts: parts.reverse() };
  });

  // RB：A 區 1F 正中間（座位表上 A 區前面），7 排、號碼一排接一排（1–10、11–20…，第 7 排 61–66 中間是輪椅席）＝66
  //   每排 10 席：1–8 一段、走道、9–10；號碼小的在 R 那側（跟 A 一樣）
  const mid = geo.A[1];
  blocks.push({
    id: "RB", level: "1F", label: { zh: "RB 區（1F）", en: "Block RB", ja: "RBブロック" },
    parts: [1, 2, 3, 4, 5, 6, 7].map(r => {
      const lo = r === 7 ? 57 : (r - 1) * 10 + 1;
      return { c: mid.c, dir: mid.dir, slots: [lo, lo + 9], pitch: 0.5, aisleAfter: [lo + 7], aisleW: 1,
        bands: [{ rows: [r, r], d0: (r - 1) * F1.dd, dd: F1.dd, y0: F1.y0 + (r - 1) * F1.dy, dy: F1.dy, level: "1F", seats: r === 7 ? [[61, 62], [63, 64], [65, 66]] : [[lo, lo + 9]] }] };
    })
  });

  // ── 可動席 S–Z：地板邊上、面向地板中心（舞台製作可以收起來）；排數、每排席數照座位表 ──
  //   第 1 排是最靠地板中間那排；A 側（-x）1 號在 N 那端（-z），J 側（+x）1 號在 E 那端（+z）
  const R = { kind: "retractable", pitch: 0.5 };
  const rband = rowSeats => ({ rows: [1, 8], d0: 0, dd: 0.8, y0: 0.3, dy: 0.25, level: "1F", seats: [], rowSeats });
  const rows8 = (...list) => { const o = {}; for (const [a, b, ...nums] of list) for (let r = a; r <= b; r++) { o[r] = []; for (let i = 0; i < nums.length; i += 2) o[r].push([nums[i], nums[i + 1]]); } return o; };
  const RL = (id, zh) => ({ zh: `${id} 區（可動席）`, en: `Block ${id} (retractable)`, ja: `${id}ブロック（可動席）` });
  const diag = (x, z) => { const l = Math.hypot(x, z), d = [-z / l, x / l]; return (x < 0) === (d[1] > 0) ? d : [-d[0], -d[1]]; };
  blocks.push(
    // 長邊正中間：A 前面是 S（2 段 × 8 排，前 2 排少 1 席＝156）、J 前面是 W（3 段 × 10 × 8 排＝240）
    { id: "S", level: "1F", label: RL("S"),
      parts: [{ ...R, c: [-16.6, 0], dir: [0, 1], slots: [1, 20], aisleAfter: [10], aisleW: 1, bands: [rband(rows8([1, 2, 1, 9, 11, 19], [3, 8, 1, 10, 11, 20]))] }] },
    { id: "W", level: "1F", label: RL("W"),
      parts: [{ ...R, c: [16.6, 0], dir: [0, -1], slots: [1, 30], aisleAfter: [10, 20], aisleW: 1, bands: [rband(rows8([1, 8, 1, 30]))] }] },
    // 兩端：E 前面是 U（2 段、中間留 3m 走道，各 76 席）、N 前面是 Y（3 段＝67＋68＋67）；1 號在 A 側／J 側照座位表
    { id: "U", level: "1F", label: RL("U"),
      parts: [{ ...R, c: [0, 31.6], dir: [1, 0], slots: [1, 22], aisleAfter: [11], aisleW: 3,
        bands: [rband(rows8([1, 1, 1, 8, 12, 19], [2, 4, 1, 9, 12, 20], [5, 7, 1, 10, 12, 21], [8, 8, 1, 11, 12, 22]))] }] },
    { id: "Y", level: "1F", label: RL("Y"),
      parts: [{ ...R, c: [0, -31.6], dir: [-1, 0], slots: [1, 28], aisleAfter: [9, 19], aisleW: 1,
        bands: [rband(rows8([1, 1, 1, 7, 10, 16, 20, 26], [2, 4, 1, 8, 10, 17, 20, 27], [5, 7, 1, 9, 10, 18, 20, 28], [8, 8, 1, 9, 10, 19, 20, 28]))] }] },
    // 四個角：T（A 側、E 端）、Z（A 側、N 端）、V（J 側、E 端）、X（J 側、N 端），2 段 × 10 × 8 排＝160，斜斜面向地板中心
    ...[["T", -18.6, 20.8], ["Z", -18.6, -20.8], ["V", 18.6, 20.8], ["X", 18.6, -20.8]].map(([id, x, z]) => ({
      id, level: "1F", label: RL(id),
      parts: [{ ...R, c: [x, z], dir: diag(x, z), slots: [1, 20], aisleAfter: [10], aisleW: 1, bands: [rband(rows8([1, 8, 1, 20]))] }]
    }))
  );

  return {
    id: "asue-arena-osaka",
    name: { zh: "Asue 競技場大阪", en: "Asue Arena Osaka", ja: "Asueアリーナ大阪" },
    city: { zh: "大阪", en: "Osaka", ja: "大阪" },
    // 列表頁主視覺與場館資訊卡共用的單一來源（容量／最近車站／置物櫃）
    info: {
      chip: { zh: "Asue 大阪", en: "Asue Osaka", ja: "Asue 大阪" },
      kicker: "OSAKA · ASUE",
      capacity: { zh: "約 10,000", en: "~10,000", ja: "約 10,000" },
      station: {
        zh: "朝潮橋 步行約 3 分",
        en: "Asashiobashi · 3 min walk",
        ja: "朝潮橋駅 徒歩約 3 分"
      },
      lockers: {
        zh: "館內極少・無 cloak",
        en: "Very few inside · no cloak",
        ja: "館内ごく少数・クロークなし"
      }
    },
    // 場館列表（venue/）照國家→地區分組；代碼的名稱和排列順序在 shared/venue-copy.js 的 countries
    country: "JP", region: "kansai",
    updated: "2026-12-10",
    research: "research/venue/asue-arena-osaka.json",
    example: "J 18 20",                                   // 選座位欄的範例座號
    disclaimer: "依官方設施資料（地板 77×46m、天井高中央 26m・周邊 19m）與官方座位表建模：各區座位數、每排席數照官方座位表；座位的實際位置、高度是推估，僅供參考。",

    // 官方座位表每一區都有寫席數（加起來剛好是固定席 5,932、可動席 1,390）：check 逐區對
    official: {
      fixed: { A: 536, B: 625, C: 177, D: 204, E: 306, F: 204, G: 177, H: 625, J: 723, K: 625, L: 177, M: 204, N: 306, P: 204, Q: 148, R: 625, RB: 66 },
      retractable: { S: 156, T: 160, U: 152, V: 160, W: 240, X: 160, Y: 202, Z: 160 },
      totalFixed: 5932, totalRetractable: 1390, max: 10000
    },

    // 地板範圍（畫圖、檢查用）：官方地板 77×46m 量到看台最外側，看台前緣是圓角，所以這裡取小一點、四角切 10m
    floor: { w: 44, d: 75, chamfer: 10 },
    shell: {
      kind: "dome",
      walls: { x: 50, z: 52 },
      // 混凝土圓頂外徑 110m（r 55）；內側半徑沒有來源，取 53（推估）
      plan: { shape: "circle", r: 53, center: [0, 0] },
      // 圓頂：中間最高 26m、往外降到周邊約 19m（官方「天井高 中央部26m・周辺部19m」）
      // 19m 量在哪個半徑沒有來源，放在內牆（推估）
      roof: { y0: 26, k: -0.00231, profile: "cap", edgeY: 19, edgeR: 53 },
      structure: { type: "none" },                                // 混凝土圓頂，沒有鋼桁架
      finish: { roof: "concrete", wall: "concrete" },
      estimated: ["plan.r", "roof.edgeR", "finish.wall"]
    },
    // 樓層高度：1F スタンド第 1 排、2F スタンド第 10 排的地板（推估）
    levels: { "1F": { y: 2.4 }, "2F": { y: 7.5 } },
    // 看台椅色（場內照片）：沉穩藍灰／深石板色樹脂座椅；坐進座位才用，俯瞰維持樓層色
    seatColors: { rules: [{ colors: ["#3c526b", "#485e75"] }] },
    blocks,
    // 入口：官方沒有編號，依 B2F 外周通道方位推估各區出入口（A 側 -x、J 側 +x、E 側 +z、N 側 -z）
    gates: [
      { id: "A", level: "1F", at: [-36, 0], approx: true },
      { id: "J", level: "1F", at: [36, 0], approx: true },
      { id: "E", level: "1F", at: [0, 49], approx: true },
      { id: "N", level: "1F", at: [0, -49], approx: true },
      { id: "2F-A", level: "2F", at: [-46, 0], approx: true },
      { id: "2F-B", level: "2F", at: [-42, 22], approx: true },
      { id: "2F-R", level: "2F", at: [-42, -22], approx: true },
      { id: "2F-J", level: "2F", at: [46, 0], approx: true },
      { id: "2F-H", level: "2F", at: [42, 22], approx: true },
      { id: "2F-K", level: "2F", at: [42, -22], approx: true }
    ]
  };
});
