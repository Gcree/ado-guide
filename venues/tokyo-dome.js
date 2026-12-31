// 東京巨蛋（東京ドーム）的場館資料：3D 場館頁（venue/tokyo-dome/）用 shared/venue.js 從這裡算出每個座位的位置。
// 格式跟 venues/taipei-dome.js 一樣：棒球場圓頂，看台繞著球場一圈，每一區用 shared/venue.js 的 ringPath／ringStands 沿前緣曲線排。
//
// 座標：原點在球場中心（中外野 -68.5m、本壘後牆 +68.5m）、高度 0；+y 往上；單位公尺。
//   舞台那端（中外野バックスクリーン）是 -z；本壘在 +z；面向舞台時右手邊（一壘側）是 +x、左手邊（三壘側）是 -x。
//   看台基準線從中外野開始（弧長 s = 0），經一壘側外野 → 一壘側內野 → 本壘後方 → 三壘側內野 → 三壘側外野繞回中外野。
// 每個數字的出處寫在 research/venue/tokyo-dome.json。
//   官方座席表（2023）：1F 內野 A01–A49（1–26 排，A01／A49 在標竿旁 15–40 排）＋B02–B48（27–47 排）、外野 F01–F20（1–21 排，F10／F11 在バックスクリーン旁只有 5–10 排）、
//     バルコニー C01–C97（本壘後方是包廂、沒有 C 區座位）、2F D01–D51（1–10 排）＋E06–E46（11–33 排）；2F 與陽台過了標竿繞進外野角，越往外排數越少
//   座號：每區 20 號，從本壘往外數（A25 是 1–20 號、A24／A26 是 21–40 號……；外野從標竿往中外野數，F01／F20 是 501 號起）
//   高度與排距：1F 第 1 排 0.42m、A 每排升 0.19m、B 從 5.69m 起每排升 0.222m；陽台 14.3m 起 5 排；2F 第 1 排 17.85m、每排升 0.485m、排距 0.79m；外野第 1 排 2.97m、每排升 0.383m
//   **推估**：各層分配席數（官方只公布總數 43,500 席）、每排席數、看台前緣形狀、包廂寬度、2F 與陽台繞進外野角的角度
(function (root, factory) {
  if (typeof module === "object" && module.exports) module.exports = factory(require("../shared/venue.js"));
  else (root.ADO_VENUES = root.ADO_VENUES || {})["tokyo-dome"] = factory(root.ADO_VENUE);
})(typeof globalThis !== "undefined" ? globalThis : this, function (V) {
  const D = Math.PI / 180;
  // ── 球場：本壘 H、兩條界外線 45°、全壘打牆圓弧（兩翼 100m、中堅 122m 三點定圓）──
  const H = [0, 53.5], FOUL = 100, CF = 122;
  const S2 = Math.SQRT1_2;
  const u1 = [S2, -S2], u3 = [-S2, -S2], n1 = [S2, S2], n3 = [-S2, S2];
  function fenceR() {
    const p = FOUL * S2, k = (p * p + p * p - CF * CF) / (2 * (p - CF));
    return CF - k;
  }
  const R_FENCE = fenceR(), C = [0, H[1] - (CF - R_FENCE)];
  // 看台前緣：本壘後方離本壘 FT 公尺，沿界外線往標竿漸漸靠近（到標竿剩 FTP 公尺），跟外野圍牆後的圓弧（半徑 R_OUT）交會
  const FT = 15, FTP = 6, R_OUT = R_FENCE + 2;
  const add = (p, v, k) => [p[0] + v[0] * k, p[1] + v[1] * k];
  function edge(ft, ftp, rOut, dense) {
    const off = t => ft + (ftp - ft) * Math.min(1, t / FOUL);
    const side = (u, n, t) => add(add(H, u, t), n, off(t));
    let lo = 0, hi = 200;
    for (let i = 0; i < 60; i++) { const m = (lo + hi) / 2, q = side(u1, n1, m); if (Math.hypot(q[0] - C[0], q[1] - C[1]) < rOut) lo = m; else hi = m; }
    const tEnd = lo, step = dense ? 1 : tEnd / 8;
    const inf = [];
    for (let t = tEnd; t > 1e-6; t -= step) inf.push(side(u1, n1, t));
    for (let g = 45; g <= 135; g += dense ? 3 : 9) inf.push([H[0] + ft * Math.cos(g * D), H[1] + ft * Math.sin(g * D)]);
    for (let t = step; t < tEnd - 1e-6; t += step) inf.push(side(u3, n3, t));
    inf.push(side(u3, n3, tEnd));
    // 外野圓弧：從三壘側交會點（i = 0）經中外野（i = steps / 2）到一壘側交會點（i = steps），兩端不重複
    const s = inf[inf.length - 1], e = inf[0];
    const g0 = Math.atan2(s[1] - C[1], s[0] - C[0]), g1 = Math.atan2(e[1] - C[1], e[0] - C[0]);
    let steps = dense ? Math.ceil(Math.abs(g0 - g1) * rOut) : 36;
    steps += steps % 2;
    const arc = i => { const g = g0 - ((g0 - g1) * i) / steps; return [C[0] + rOut * Math.cos(g), C[1] + rOut * Math.sin(g)]; };
    return { inf, arc, steps };
  }
  // 看台基準線：從中外野開始
  const E = edge(FT, FTP, R_OUT, true);
  const half1 = [], half2 = [];
  for (let i = E.steps / 2; i < E.steps; i++) half1.push(E.arc(i));
  for (let i = 1; i <= E.steps / 2; i++) half2.push(E.arc(i));
  const raw = [...half1, ...E.inf, ...half2];
  // 整條基準線平滑（前後各 6m 平均三次）：標竿旁界外線接外野圓弧的轉角磨圓，不然轉角那幾區往後展開時會疊在一起
  let pts = raw;
  for (let pass = 0; pass < 3; pass++) {
    pts = pts.map((p, k) => {
      if (k === 0 || k === pts.length - 1) return p;
      let sx = 0, sz = 0, n = 0;
      for (let h = -6; h <= 6; h++) { const q = pts[k + h]; if (q) { sx += q[0]; sz += q[1]; n++; } }
      return [sx / n, sz / n];
    });
  }
  const P = V.ringPath(pts);
  // 外野圓弧上離中外野 φ 度的地方（一壘側、三壘側）
  const sArc1 = phi => R_OUT * phi * D, sArc3 = phi => P.len - R_OUT * phi * D;

  const ids = (p, a, b) => Array.from({ length: b - a + 1 }, (_, i) => `${p}${String(a + i).padStart(2, "0")}`);
  const ones = n => Array(n).fill(1);
  const lab = (zh, en, ja) => id => ({ zh: `${id} 區（${zh}）`, en: `Section ${id} (${en})`, ja: `${id}ブロック（${ja}）` });
  const L1 = lab("1F", "1F", "1階"), LF = lab("1F 外野", "1F outfield", "1階外野"), LB = lab("陽台・BAL", "Balcony", "バルコニー"), L2 = lab("2F", "2F", "2階");
  const no = k => Number(k.slice(1));

  const { blocks, meta, put, cap, spans } = V.ringStands(P);
  const PITCH = 0.6;   // 每排席數是推估：照官方總數分下來比實際每區略少，座位間距放寬一點補滿整區

  // ── 1F 內野：A（1–26 排；本壘兩側休息區、往標竿的區前排比較少）＋B（27–47 排）──
  const A_ROW0 = { 2: 20, 3: 10, 4: 8, 5: 6, 6: 4, 7: 3, 8: 2, 14: 3, 15: 3, 16: 3, 17: 4, 18: 4, 19: 4, 20: 4, 21: 4, 22: 4, 23: 4,
    27: 4, 28: 4, 29: 4, 30: 4, 31: 4, 32: 4, 33: 4, 34: 3, 35: 3, 36: 3, 42: 2, 43: 3, 44: 4, 45: 6, 46: 8, 47: 10, 48: 14 };
  const B_ROW1 = { 2: 41, 3: 46, 5: 46, 10: 45, 13: 45, 14: 45, 20: 45, 21: 45, 22: 46, 23: 39, 24: 39, 25: 39, 26: 39, 27: 39, 28: 40,
    29: 45, 30: 45, 36: 45, 37: 45, 40: 45, 45: 46, 47: 46, 48: 41 };
  const DD1 = 0.745, A_Y0 = 0.42, A_DY = 0.19, B_OFF = 26 * DD1 + 0.9, B_Y0 = 5.69, B_DY = 0.222;
  const homeNo = (k, mid) => ({ num0: 1 + 20 * Math.abs(mid - k), numAlong: k <= mid ? -1 : 1 });
  // 1F 內野看台過了標竿繞進外野角，到離中外野 F_PHI 度的地方接外野 F
  const F_PHI = 67.5, s1F0 = sArc1(F_PHI), s1F1 = sArc3(F_PHI);
  const aIds = ids("A", 1, 49), bIds = ids("B", 2, 48);
  // A01／A49：標竿旁，15–40 排（跨過 A／B 交界，模型照扇形排）
  const A1 = { rowStart: 15, lead: 14, rows: 26, y0: 3.0 - 14 * 0.28, dy: 0.28, num0: 481 };
  const specA = { level: "1F", off: 0, dd: DD1, y0: A_Y0, dy: A_DY, aisle: 0.9, pitch: PITCH, wedge: true, balance: true, maxPer: 20,
    each: id => { const k = no(id), r0 = A_ROW0[k] || 1; return k === 1 || k === 49 ? { ...A1, numAlong: k === 1 ? -1 : 1 } : { rowStart: r0, lead: r0 - 1, rows: 27 - r0, ...homeNo(k, 25) }; } };
  const aW = aIds.map(id => (no(id) === 1 || no(id) === 49 ? 1.5 : 1));
  // B02–B48 對齊 A02–A48
  const aSpan = spans(aIds, aW, s1F0, s1F1, specA), sA = aSpan.A02[0], sB = aSpan.A48[1];
  const specB = { level: "1F", off: B_OFF, dd: DD1, y0: B_Y0, dy: B_DY, aisle: 0.9, pitch: PITCH, wedge: true, balance: true, maxPer: 20,
    each: id => { const k = no(id); return { rowStart: 27, rows: (B_ROW1[k] || 47) - 26, ...homeNo(k, 25) }; } };
  // ── 1F 外野 F（1–21 排）：中外野バックスクリーン兩側不設座位；F01／F20 在標竿旁 1–18 排，F10／F11 在バックスクリーン旁 5–10 排 ──
  const fRows = k => (k === 1 || k === 20 ? { rows: 18 } : k === 10 || k === 11 ? { rowStart: 5, lead: 4, rows: 6 } : { rows: 21 });
  const fNo = k => 501 + 20 * ((k <= 10 ? k : 21 - k) - 1);
  const specF = along => ({ level: "1F", off: 0, dd: 0.705, y0: 2.97, dy: 0.383, aisle: 0.9, pitch: PITCH, wedge: true, balance: true, maxPer: 20,
    each: id => { const k = no(id); return { ...fRows(k), num0: fNo(k), numAlong: along }; } });
  const fIds1 = [null, ...ids("F", 11, 20)], fW1 = [1.25, 1.1, ...ones(8), 0.5];
  const fIds3 = [...ids("F", 1, 10), null], fW3 = [0.5, ...ones(8), 1.1, 1.25];

  // ── バルコニー C（5 排；兩端 C01、C02、C96、C97 只有 2 排）：一壘側 C01–C48、三壘側 C50–C97，本壘後方是包廂 ──
  //   每排 4 席（兩端、C03、C95 每排 2 席）
  const BAL_PHI = 52;
  const cRow = k => (k <= 2 || k >= 96 ? 2 : 5), cPer = k => (k <= 3 || k >= 95 ? 2 : 4);
  const cIds = [...ids("C", 1, 48), null, ...ids("C", 50, 97)];
  const cW = cIds.map(id => (id == null ? 42 : no(id) <= 2 ? 0.4 : no(id) === 3 ? 0.8 : no(id) === 96 ? 0.33 : no(id) === 97 ? 0.4 : 1));
  const BAL_OFF = 34;
  const specC = { level: "BAL", off: BAL_OFF, dd: 1.03, y0: 14.3, dy: 0.4, aisle: 0.3, pitch: 0.55, exactRows: true,
    each: id => { const k = no(id); return { rows: cRow(k), seats: cRow(k) * cPer(k) }; } };
  const balSeats = cIds.filter(Boolean).reduce((n, id) => n + cRow(no(id)) * cPer(no(id)), 0);

  // ── 2F：D（1–10 排）＋E（11–33 排）一條直斜坡、中間沒有走道；過了標竿繞進外野角，越往外排數越少 ──
  const D_PHI = 57.5;
  const dRows = k => { const j = Math.min(k, 52 - k); return j <= 2 ? 1 : j === 3 ? 3 : j === 4 ? 5 : j === 5 ? 8 : (j >= 14 && j <= 18) ? 9 : 10; };
  const eRow1 = k => { const j = Math.min(k, 52 - k);
    return [0, 0, 0, 0, 0, 0, 11, 15, 18, 21, 23, 25, 26, 27, 27, 27, 27, 28, 28, 28, 29, 30, 30, 31, 32, 33, 33][j]; };
  const DD2 = 0.79, D_OFF = 31, D_Y0 = 17.85, D_DY = 0.485;
  const dW = k => ((k >= 14 && k <= 18) || (k >= 34 && k <= 38) ? 0.75 : 1);
  const specD = { level: "2F", off: D_OFF, dd: DD2, y0: D_Y0, dy: D_DY, aisle: 0.9, pitch: PITCH, wedge: true, balance: true, maxPer: 20,
    each: id => { const k = no(id); return { rows: dRows(k), ...homeNo(k, 26) }; } };
  const specE = { level: "2F", off: D_OFF + 10 * DD2, dd: DD2, y0: D_Y0 + 10 * D_DY, dy: D_DY, aisle: 0.9, pitch: PITCH, wedge: true, balance: true, maxPer: 20,
    each: id => { const k = no(id); return { rowStart: 11, rows: eRow1(k) - 10, ...homeNo(k, 26) }; } };
  // E06–E46 對齊 D06 的起點到 D46 的終點
  const sD0 = sArc1(D_PHI), sD1 = sArc3(D_PHI);
  const dAll = ids("D", 1, 51), eIds = ids("E", 6, 46);
  const wOf = list => list.map(id => dW(no(id)));
  const dSpan = spans(dAll, wOf(dAll), sD0, sD1, specD), sD6 = dSpan.D06[0], sD46 = dSpan.D46[1];

  // ── 各層席數：官方只公布總數，陽台照每排席數算，其餘照「可用寬度 × 排數」分給 1F 與 2F ──
  const TOTAL = 43500;
  const groups = [
    ["1F", aIds, aW, s1F0, s1F1, specA],
    ["1F", bIds, ones(47), sA, sB, specB],
    ["1F", fIds1, fW1, 0, s1F0, specF(-1)],
    ["1F", fIds3, fW3, s1F1, P.len, specF(1)],
    ["2F", dAll, wOf(dAll), sD0, sD1, specD],
    ["2F", eIds, wOf(eIds), sD6, sD46, specE]
  ];
  const caps = groups.map(g => cap(g[1], g[2], g[3], g[4], g[5]));
  const capAll = caps.reduce((a, b) => a + b, 0), lvTotal = {}, lvCap = {};
  groups.forEach((g, i) => { lvCap[g[0]] = (lvCap[g[0]] || 0) + caps[i]; });
  const rest = TOTAL - balSeats;
  lvTotal["1F"] = Math.round((rest * lvCap["1F"]) / capAll);
  lvTotal["2F"] = rest - lvTotal["1F"];
  const given = {};
  groups.forEach((g, i) => {
    const lv = g[0], left = groups.slice(i + 1).some(h => h[0] === lv);
    const n = left ? Math.round((lvTotal[lv] * caps[i]) / lvCap[lv]) : lvTotal[lv] - (given[lv] || 0);
    given[lv] = (given[lv] || 0) + n;
    const label = g[1].some(id => id && id[0] === "F") ? LF : lv === "1F" ? L1 : L2;
    put(g[1], g[2], n, g[3], g[4], g[5], label);
  });
  put(cIds, cW, balSeats, sArc1(BAL_PHI), sArc3(BAL_PHI), specC, LB);

  const fl = edge(FT - 1, FTP - 1, R_FENCE + 1, false);
  const floorPts = [...fl.inf];
  for (let i = 1; i < fl.steps; i++) floorPts.push(fl.arc(i));

  return {
    id: "tokyo-dome",
    name: { zh: "東京巨蛋", en: "Tokyo Dome", ja: "東京ドーム" },
    city: { zh: "東京", en: "Tokyo", ja: "東京" },
    country: "JP", region: "kanto",
    updated: "2026-12-31",
    research: "research/venue/tokyo-dome.json",
    example: "A10 15 305",
    disclaimer: "依官方座席表（2023）的分區、排數與座號規則（每區 20 號、從本壘往外數）與球場規格（兩翼 100m、中堅 122m）建模；官方只公布總數約 43,500 席，各層與每排席數、看台前緣形狀是推估，僅供參考。",
    official: {
      totalFixed: TOTAL, totalRetractable: 0, max: 55000,
      levels: { "1F": lvTotal["1F"], BAL: balSeats, "2F": lvTotal["2F"] }
    },
    floor: { w: 2 * R_FENCE + 2, d: 2 * 68.5, shape: floorPts.map(p => [Math.round(p[0] * 100) / 100, Math.round(p[1] * 100) / 100]) },
    shell: {
      kind: "dome",
      walls: { x: 138, z: 138 },
      // 館體半徑沒有來源：包住看台的外接圓再加約 5m（推估）
      plan: { shape: "circle", r: 121, center: [0, 8.5] },
      // 中心高有來源、緣高推估；屋頂是白色膜＋28 條鋼索（官方），鋼索兩向斜交成菱形格是照場內照片
      roof: { y0: 61.7, k: -0.0012, profile: "cap", edgeY: 38, edgeR: 121 },
      structure: { type: "crossed", count: 28, thick: 0.26, color: "#4b4e53" },
      finish: { roof: "membrane", wall: "neutral" },
      // 2022 改修官方尺寸：上段寬幅 125.6×7.5m（942㎡）＋中央下段 20.0×5.4m（108㎡）＝合計 1,050㎡；外野圍欄環帶左右合計 107m、高 1.28m（4.24m 圍欄上緣）
      boards: [
        { id: "main", w: 125.6, h: 7.5, r: 95.8, a: 180, y0: 14, curve: true },
        { id: "main-low", w: 20, h: 5.4, r: 95.4, a: 180, y0: 8.6 },
        { id: "ribbon", w: 53.5, h: 1.28, r: 75, a: 133, y0: 2.72, c: [0, 5.9], pad: 0, curve: true, mirror: true }
      ],
      estimated: ["plan.r", "plan.center", "roof.edgeY", "structure.layout", "boards.position"]
    },
    levels: { "1F": { y: A_Y0 }, BAL: { y: 14.3 }, "2F": { y: D_Y0 } },
    // 看台椅色：場內照片（深藍）；坐進座位才用，俯瞰維持樓層色
    seatColors: { rules: [{ colors: ["#2c3b7a"] }] },
    mapLabelFit: true,
    blocks,
    meta,
    // 入口：1F（11・20–25）、BAL（30・33）、2F（40・41）照官方外周閘門方位推估
    gates: [
      { id: "22", level: "1F", at: [0, 118], approx: true },
      { id: "21", level: "1F", at: [72, 92], approx: true },
      { id: "20", level: "1F", at: [108, 28], approx: true },
      { id: "25", level: "1F", at: [80, -68], approx: true },
      { id: "23", level: "1F", at: [-72, 92], approx: true },
      { id: "24", level: "1F", at: [-108, 28], approx: true },
      { id: "11", level: "1F", at: [-80, -68], approx: true },
      { id: "30", level: "BAL", at: [112, 46], approx: true },
      { id: "33", level: "BAL", at: [-112, 46], approx: true },
      { id: "40", level: "2F", at: [80, 96], approx: true },
      { id: "41", level: "2F", at: [-80, 96], approx: true }
    ]
  };
});
