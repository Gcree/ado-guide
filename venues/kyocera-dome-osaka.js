// 京瓷巨蛋大阪（京セラドーム大阪）的場館資料：3D 場館頁（venue/kyocera-dome-osaka/）用 shared/venue.js 從這裡算出每個座位的位置。
// 格式跟 venues/taipei-dome.js 一樣，每一區用 shared/venue.js 的 ringPath／ringStands 沿前緣曲線排；
// 不同的是京瓷巨蛋的看台是一整圈同心圓（圓心在本壘往中外野 43.75m），外野圍牆就是下段看台的前緣。
//
// 座標：原點在看台同心圓的圓心、高度 0；+y 往上；單位公尺。
//   舞台那端（中外野）是 -z；本壘在 +z（離圓心 43.75m）；面向舞台時右手邊（一壘側）是 +x、左手邊（三壘側）是 -x。
//   看台基準線從中外野開始（弧長 s = 0），往一壘側 → 本壘後方 → 三壘側繞一圈。
// 每個數字的出處寫在 research/venue/kyocera-dome-osaka.json。
//   官方座位檢索：每區的區號、排、席數（區號＝那一區最小的座號，例如 V401 是一壘側下段 401–412 號）
//   官方座席表：下段 1–17 排只在內野（V 一壘側、M／MR 本壘後方、W 三壘側）；18–33 排一整圈（R 一壘側、中央 R01–R121、A 三壘側）；
//     內野前排 A–P 列（模型寫成 1–16 排）在 1 排前面、沿界外線排（U 一壘側、D 三壘側）；上段 1–6 排（Y／B）、7–16 排（X／P／C）一整圈
//   高度：前排 0.55m 起每排升 0.12m；下段 1 排 3.5m 起每排升 0.22m、18 排 7.25m 起每排升 0.30m；上段 1 排 14.6m 起每排升 0.72m、7 排 18.95m 起每排升 0.5m
//   **推估**：各區的角度位置（照座號順序平均排）、每排席數（照排的長度分）、看台離圓心多遠
(function (root, factory) {
  if (typeof module === "object" && module.exports) module.exports = factory(require("../shared/venue.js"));
  else (root.ADO_VENUES = root.ADO_VENUES || {})["kyocera-dome-osaka"] = factory(root.ADO_VENUE);
})(typeof globalThis !== "undefined" ? globalThis : this, function (V) {
  const D = Math.PI / 180;
  // ── 看台同心圓：基準線是前排 A 列（離圓心 R0）；外野圍牆 R_FENCE ──
  const R0 = 52.05, R_FENCE = 77.3;   // 本壘離圓心 43.75m（+z）
  const pts = [];
  for (let a = 0; a <= 360; a += 0.5) pts.push([R0 * Math.sin(a * D), -R0 * Math.cos(a * D)]);
  const P = V.ringPath(pts);
  const sAt = deg => R0 * deg * D;

  // 區的資料：「區號:排:席數」，排是「起–迄」；照基準線順序（中外野 → 一壘側 → 本壘後方 → 三壘側 → 中外野）
  const parse = str => str.trim().split(/\s+/).map(t => {
    const [id, rows, seats, w] = t.split(":");
    const [r0, r1] = rows.split("-").map(Number);
    return { id, r0, r1, seats: Number(seats), w: w ? Number(w) : 1 };
  });
  const rep = (p, from, to, step, rows, seats) => {
    const out = [];
    for (let n = from; step > 0 ? n <= to : n >= to; n += step) out.push(`${p}${n < 10 ? "0" + n : n}:${rows}:${seats}`);
    return out.join(" ");
  };
  // 內野前排 A–P 列（1–16 排）
  const LF1 = parse(`U381:14-16:17 U361:11-16:46 U341:8-16:70 U321:6-16:89 U301:4-16:104 U281:3-16:113 U261:2-16:120 U241:2-16:123 U221:1-16:144
    U201:1-16:112 U181:2-16:123 U161:2-16:114 U141:5-16:96 U121:7-16:83 U101:9-16:48 U81:13-16:34 U61:13-16:29 U50:15-16:5:0.53`);
  const LF3 = parse(`D50:15-16:5:0.53 D61:13-16:29 D81:13-16:34 D101:9-16:48 D121:7-16:83 D141:5-16:96 D161:2-16:114 D181:2-16:123 D201:1-16:112
    D221:1-16:144 D241:2-16:123 D261:2-16:120 D281:3-16:113 D301:4-16:104 D321:6-16:89 D341:8-16:70 D361:11-16:46 D381:14-16:17`);
  // 下段 1–17 排
  const L1 = parse(`V421:13-17:20:0.64 V401:1-17:144 V381:1-17:187 V361:1-15:163 ${rep("V", 341, 121, -20, "1-17", 187)} V101:1-17:179 V81:1-17:179 V61:1-17:179
    MR81:1-17:167:1.16 MR61:1-17:167:1.16 M41:1-17:167:1.16 M61:1-17:167:1.16 M81:1-17:167:1.16
    W61:1-17:179 W81:1-17:179 W101:1-17:179 ${rep("W", 121, 341, 20, "1-17", 187)} W361:1-15:163 W381:1-17:187 W401:1-17:144 W421:13-17:20:0.64`);
  // 下段 18–33 排（一整圈）
  const L2 = parse(`R701:18-33:139 R681:18-33:238 R661:18-33:129 R641:18-26:129 R621:18-30:121 R601:18-33:238 R581:18-33:139 R561:18-33:238 R541:18-33:147 R521:18-33:238 R501:18-33:139
    R481:18-31:158 R461:18-29:101 R441:18-25:109 R421:18-31:105 R401:18-31:198 R381:18-31:117 R361:18-31:198 R341:18-31:117 R321:18-31:198 R301:18-31:105
    R281:18-25:109 R261:18-29:101 R241:18-31:198 R221:18-31:117 R201:18-31:198 R181:18-31:121 R161:18-31:198 R141:18-31:117 RR121:18-31:198 RR101:18-29:97 RR81:18-25:102
    R01:18-29:97 R21:18-29:158 R41:18-29:107 R61:18-29:158 R81:18-29:107 R101:18-29:158 R121:18-29:97
    A81:18-25:102 A101:18-29:97 A121:18-31:198 A141:18-29:113 A161:18-29:168 A181:18-31:117 A201:18-31:198 A221:18-31:117 A241:18-31:198 A261:18-29:101
    A281:18-25:109 A301:18-31:105 A321:18-31:198 A341:18-31:117 A361:18-31:198 A381:18-31:117 A401:18-31:198 A421:18-31:105 A441:18-25:109 A461:18-29:101 A481:18-31:158
    A501:18-33:139 A521:18-33:238 A541:18-33:147 A561:18-33:238 A581:18-33:139 A601:18-33:238 A621:18-30:121 A641:18-26:129 A661:18-33:129 A681:18-33:234 A701:18-33:139 A721:18-33:238`);
  // 上段 1–6 排（一整圈）
  const U1 = parse(`${rep("Y", 721, 521, -20, "1-6", 83)} Y501:1-6:48:0.7 Y481:1-6:27:0.5 ${rep("Y", 461, 221, -20, "1-6", 79)} ${rep("Y", 201, 1, -20, "1-6", 77)}
    ${rep("B", 1, 201, 20, "1-6", 77)} ${rep("B", 221, 461, 20, "1-6", 79)} B481:1-6:27:0.5 B501:1-6:48:0.7 ${rep("B", 521, 721, 20, "1-6", 83)}`);
  // 上段 7–16 排（一整圈；本壘後方 X41、P01、C01 只有 7 排）
  const U2 = parse(`X721:7-13:106 X701:7-13:106 X681:7-14:87 X661:7-15:138 X641:7-16:136 X621:7-16:154 X601:7-16:104 X581:7-16:154 X561:7-16:136 X541:7-15:138 X521:7-15:98
    X481:7-14:94:0.87 X461:7-14:105 X441:7-14:116 X421:7-14:81 X401:7-14:116 X381:7-14:105 X361:7-14:116 X341:7-14:105 X321:7-14:116 X301:7-14:81 X281:7-14:116
    X261:7-14:105 X241:7-14:116 X221:7-14:81 X201:7-14:116 X181:7-14:105 X161:7-14:116 X141:7-14:81 X121:7-14:116 X101:7-14:105 X81:7-14:114 X61:7-14:77 X41:7-7:15
    P01:7-7:34:2.25 C01:7-7:27:1.8
    C41:7-14:77 C61:7-14:114 C81:7-14:105 C101:7-14:116 C121:7-14:81 C141:7-14:115 C161:7-14:105 C181:7-14:116 C201:7-14:81 C221:7-14:116 C241:7-14:105
    C261:7-14:116 C281:7-14:81 C301:7-14:116 C321:7-14:105 C341:7-14:116 C361:7-14:105 C381:7-14:116 C401:7-14:81 C421:7-14:116 C441:7-14:105 C461:7-14:94:0.87
    C501:7-16:101 C521:7-16:154 C541:7-16:139 C561:7-16:154 C581:7-16:104 C601:7-16:154 C621:7-16:136 C641:7-15:138 C661:7-14:87 C681:7-13:106 C701:7-13:106 C721:7-13:106`);

  const lab = (zh, en, ja) => id => ({ zh: `${id} 區（${zh}）`, en: `Section ${id} (${en})`, ja: `${id}ブロック（${ja}）` });
  // 一壘側／本壘後方（中央 A–L）／三壘側
  const CENTER = { MR81: "A", MR61: "B", M41: "C", M61: "D", M81: "E", R01: "F", R21: "G", R41: "H", R61: "I", R81: "J", R101: "K", R121: "L" };
  const NUM0 = { MR81: 1, MR61: 21 };      // 中央 A、B 的座號是 1–15、21–35
  const side = id => (id in CENTER ? 0 : /^(U|V|R|RR|Y|X|P)\d/.test(id) ? 1 : 3);
  const sideName = { 1: ["一壘側", "1st-base side", "1塁側"], 0: ["本壘後方中央", "behind home, center", "中央"], 3: ["三壘側", "3rd-base side", "3塁側"] };
  const label = (lv, lvEn, lvJa) => id => {
    const s = sideName[side(id)], c = CENTER[id] || "";
    return lab(`${s[0]}${c}${lv}`, `${s[1]}${c ? " " + c : ""}, ${lvEn}`, `${s[2]}${c}${lvJa}`)(id);
  };
  const LBL_F = label("下段前排（A–P 列＝1–16 排）", "lower front rows A–P = 1–16", "下段（A–P列＝1–16列）");
  const LBL_L = label("下段", "lower", "下段"), LBL_U = label("上段", "upper", "上段");

  const { blocks, meta, put, spans } = V.ringStands(P);
  // 一組區照座號方向放：along -1 號碼往中外野（一壘側）方向增加，+1 往三壘側方向增加；本壘後方的中央區從一壘側往三壘側數
  const numAlong = id => (side(id) === 1 ? -1 : 1);
  function group(list, deg0, deg1, base, lbl) {
    const spec = { ...base, wedge: true,
      each: (id, i) => { const b = list[i]; return { rowStart: b.r0, lead: b.r0 - base.first, rows: b.r1 - b.r0 + 1, seats: b.seats, num0: NUM0[id] || Number(id.replace(/^\D+/, "")) || 1, numAlong: numAlong(id) }; } };
    const ids = list.map(b => b.id), w = list.map(b => b.w);
    const sp = spans(ids, w, sAt(deg0), sAt(deg1), spec);
    put(ids, w, list.reduce((n, b) => n + b.seats, 0), sAt(deg0), sAt(deg1), spec, lbl);
    return sp;
  }
  const lv = (level, r, first, dd, y0, dy, aisle) => ({ level, off: r - R0, first, dd, y0, dy, aisle, pitch: 0.52 });
  // 前排（離圓心 52.05–63.0m）、下段 1–17 排（64–76m）、18–33 排（78.1–89.4m，在外野圍牆後面）、上段 1–6 排（77.9–82.7m）、7–16 排（83.7–92.3m）；上段前緣懸在下段 18 排以後的上方，不伸出外野圍牆
  const fSpan1 = group(LF1, 81.1, 167.0, lv("下段", R0, 1, 0.73, 0.55, 0.12, 0.7), LBL_F);
  const fSpan3 = group(LF3, 193.4, 279.3, lv("下段", R0, 1, 0.73, 0.55, 0.12, 0.7), LBL_F);
  const L1_DEG = [72.0, 288.6];
  group(L1, L1_DEG[0], L1_DEG[1], lv("下段", 64.0, 1, 0.755, 3.5, 0.22, 0.8), LBL_L);
  group(L2, 0, 360, lv("下段", 78.1, 18, 0.755, 7.25, 0.30, 0.8), LBL_L);
  group(U1, 0, 360, lv("上段", 77.9, 1, 0.96, 14.6, 0.72, 0.8), LBL_U);
  group(U2, 0, 360, lv("上段", 83.7, 7, 0.96, 18.95, 0.5, 0.8), LBL_U);

  // ── 場內（地板）：外野到圍牆；內野到下段 1 排、前排有座位的地方到前排最前面那排 ──
  const front = [];
  for (const [list, sp] of [[LF1, fSpan1], [LF3, fSpan3]]) for (const b of list) {
    front.push([sp[b.id][0] / R0 / D, sp[b.id][1] / R0 / D, R0 + (b.r0 - 1) * 0.73]);
  }
  const floorPts = [];
  for (let a = 0; a < 360; a += 0.5) {
    let r = a > L1_DEG[0] && a < L1_DEG[1] ? 64.0 : R_FENCE;
    for (const [a0, a1, rf] of front) if (a >= a0 - 0.5 && a <= a1 + 0.5) r = Math.min(r, rf);
    r -= 0.6;
    floorPts.push([Math.round(r * Math.sin(a * D) * 100) / 100, Math.round(-r * Math.cos(a * D) * 100) / 100]);
  }

  const sum = list => list.reduce((n, b) => n + b.seats, 0);
  const lower = sum(LF1) + sum(LF3) + sum(L1) + sum(L2), upper = sum(U1) + sum(U2);

  return {
    id: "kyocera-dome-osaka",
    name: { zh: "京瓷巨蛋大阪", en: "Kyocera Dome Osaka", ja: "京セラドーム大阪" },
    short: { zh: "京瓷巨蛋", en: "Kyocera Dome", ja: "京セラドーム" },
    city: { zh: "大阪", en: "Osaka", ja: "大阪" },
    country: "JP", region: "kansai",
    updated: "2026-12-31",
    research: "research/venue/kyocera-dome-osaka.json",
    example: "V201 10 205",
    names: {},
    disclaimer: "依官方座位檢索的區號、排數與每區席數，和官方座席表的看台配置（同心圓下段 1–33 排、內野前排 A–P 列、上段 1–16 排）建模；各區角度位置、每排席數與看台離圓心的距離是推估，僅供參考。內野前排的 A–P 列在這裡寫成 1–16 排。",
    official: {
      totalFixed: lower + upper, totalRetractable: 0, max: 55000,
      levels: { 下段: lower, 上段: upper }
    },
    floor: { w: 2 * R_FENCE, d: 2 * R_FENCE, shape: floorPts },
    shell: {
      kind: "dome",
      walls: { x: 96, z: 96 },
      // 館體半徑沒有來源：包住看台的外接圓再加約 4m（推估）
      plan: { shape: "circle", r: 96, center: [0, -1] },
      // 中心高有來源、緣高推估；屋頂是 6 圈圓環＋中央圓盤（スーパーリング，現在固定不動），環的直徑照場內照片推估
      roof: { y0: 60, k: -0.0029, profile: "cap", edgeY: 32, edgeR: 96 },
      structure: { type: "rings", color: "#8e9399" },
      finish: { roof: "super-ring", wall: "neutral" },
      // 尺寸有來源（2023 改修：中央主螢幕 34.18×8.45m＋左右新設ウイングビジョン各 14.72×8.64m＝合計寬約 63.62m；本壘後副計分板 14.9×2.6m；一三壘側影像 14.4×4.0m＋文字 20×0.9m）；掛的高度、方位是照照片推估
      boards: [
        { id: "main", w: 34.18, h: 8.45, r: 91.6, a: 180, y0: 24.7 },
        { id: "wing", w: 14.72, h: 8.64, r: 91.6, a: 164.3, y0: 24.6, mirror: true },
        { id: "sub", w: 14.9, h: 2.6, r: 93, a: 0, y0: 25.4 },
        { id: "side", w: 14.4, h: 4, r: 93, a: 62, y0: 26.2, mirror: true },
        { id: "side-text", w: 20, h: 0.9, r: 92.6, a: 62, y0: 24.8, mirror: true }
      ],
      estimated: ["plan.r", "plan.center", "roof.edgeY", "structure.layout", "boards.position"]
    },
    levels: { 下段: { y: 0.55 }, 上段: { y: 14.6 } },
    // 看台椅色（日文維基＋場內照片）：本壘後水藍、其他內野藍紫、外野藍、中外野計分板下深藍；分界的角度是推估
    seatColors: { rules: [
      { a: [0, 22], colors: ["#7298c4"] },
      { a: [22, 104], colors: ["#4c4f92"] },
      { a: [104, 169], colors: ["#456fa0"] },
      { a: [169, 180], colors: ["#26375e"] }
    ] },
    mapLabelFit: true,
    blocks,
    meta,
    // 入口：3F 外周順時針主要閘門（1・3・4・6・10・11・13・14），下段／上段共用外周入口，座標為推估
    gates: [
      { id: "1", level: "下段", at: [76, 51], approx: true },
      { id: "3", level: "下段", at: [28, 86], approx: true },
      { id: "4", level: "下段", at: [-28, 86], approx: true },
      { id: "6", level: "下段", at: [-82, 42], approx: true },
      { id: "10", level: "下段", at: [-80, -47], approx: true },
      { id: "11", level: "下段", at: [-24, -90], approx: true },
      { id: "13", level: "下段", at: [56, -74], approx: true },
      { id: "14", level: "下段", at: [92, -8], approx: true },
      { id: "1", level: "上段", at: [77, 51], approx: true },
      { id: "3", level: "上段", at: [28, 87], approx: true },
      { id: "4", level: "上段", at: [-28, 87], approx: true },
      { id: "6", level: "上段", at: [-83, 42], approx: true },
      { id: "10", level: "上段", at: [-81, -47], approx: true },
      { id: "11", level: "上段", at: [-24, -91], approx: true },
      { id: "13", level: "上段", at: [57, -75], approx: true },
      { id: "14", level: "上段", at: [93, -8], approx: true },
      { id: "1", level: "1F", note: "アリーナ" },
      { id: "6", level: "1F", note: "アリーナ" }
    ]
  };
});
