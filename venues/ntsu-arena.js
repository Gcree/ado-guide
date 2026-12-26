// 林口體育館（國立體育大學綜合體育館）的場館資料：3D 場館頁（venue/ntsu-arena/）用 shared/venue.js 從這裡算出每個座位的位置。
// 格式跟 venues/ariake-arena.js 一樣（開頭有說明）；看台是一圈 U 字形（舞台那端沒有看台），每一區用 shared/venue.js 的 ringPath／ringStands 沿前緣排。
//
// 座標：原點在地板正中央、高度 0；+y 往上；單位公尺。舞台那端是 -z；面向舞台時右手邊（橙區那側）是 +x。
// 每個數字的出處寫在 research/venue/ntsu-arena.json。
//   官方：固定座位約 11,000 席、活動座位約 4,000 席，最多 15,000 人（場館介紹；地板的活動座位由製作決定）
//   區號、位置、排號：Ado WORLD TOUR 2025「Hibana」台北場（2025-05-11）的座位圖（寬宏售票）——
//     看台分黃（面向舞台左手邊）、藍（舞台對面那一圈）、橙（右手邊）三色；B 層（4880 元那一圈，2F）在內、A 層（3880／2880 元，3F）在外；
//     每區再分 -1、-2（藍 5A 有 -3）。B 層「第 15 排實為第 1 排」：最前排是 15、往後遞減；A 層從第 0 排開始往後遞增
//     順序（從右手邊靠舞台那端開始、繞過對面、到左手邊靠舞台那端）照座位圖上的位置
//   **推估**：場館尺寸（照座位圖的比例：地板 U 字內寬約 46m、舞台到對面約 72m）、兩層的席數分配（B 4,400、A 6,600，合計官方 11,000）、
//     每區席數（同一層照寬度分）、每排席數、A 層排數、號碼方向；高度照現場照片（2F 最前排在地板上方約 2.5–3m 的牆上）推估
(function (root, factory) {
  if (typeof module === "object" && module.exports) module.exports = factory(require("../shared/venue.js"));
  else (root.ADO_VENUES = root.ADO_VENUES || {})["ntsu-arena"] = factory(root.ADO_VENUE);
})(typeof globalThis !== "undefined" ? globalThis : this, function (V) {
  // ── 看台前緣：U 字——兩側直線（x = ±HW）從舞台那端到 ZC，對面是半圓（半徑 HW）──
  const HW = 23, Z0 = -40, ZC = 13;
  function u(hw, z0) {
    const pts = [];
    for (let z = z0; z < ZC; z += 1) pts.push([hw, z]);                                  // 右側（橙）往對面
    for (let g = 0; g <= 180; g += 3) pts.push([hw * Math.cos((g * Math.PI) / 180), ZC + hw * Math.sin((g * Math.PI) / 180)]);  // 對面（藍）
    for (let z = ZC - 1; z >= z0; z -= 1) pts.push([-hw, z]);                             // 左側（黃）回到舞台那端
    return pts;
  }
  const P = V.ringPath(u(HW, Z0));
  const at = z => z - Z0;                       // 右側直線上 z 的位置 → 弧長
  const back = z => P.len - (z - Z0);           // 左側直線
  const { blocks, meta, put } = V.ringStands(P);
  const NAME = { Y: { zh: "黃", en: "Yellow", ja: "黄" }, O: { zh: "橙", en: "Orange", ja: "橙" }, L: { zh: "藍", en: "Blue", ja: "青" } };
  const lab = lv => id => {
    const h = NAME[id[0]], rest = id.slice(1);
    return { zh: `${h.zh}${rest} 區（${lv}）`, en: `${h.en} ${rest} (${lv})`, ja: `${h.ja}${rest}ブロック（${lv}）` };
  };
  const half = ids => ids.map(id => (/1[AB]-/.test(id) && /^[OY]/.test(id) ? 0.55 : 1));
  // B 層（2F）：15 排，最前排是第 15 排。靠舞台的兩角（橙 1B、黃 1B）比較小
  const B = ["O1B-1", "O1B-2", "O2B-1", "O2B-2", "O4B-1", "O4B-2", "L1B-1", "L1B-2", "L2B-1", "L2B-2", "L3B-1", "L3B-2", "L4B-1", "L4B-2", "L5B-1", "L5B-2",
    "Y4B-1", "Y4B-2", "Y2B-1", "Y2B-2", "Y1B-1", "Y1B-2"];
  put(B, half(B), 4400, at(-33), back(-33), { level: "2F", off: 0, rows: 15, reverse: true, dd: 0.8, y0: 2.6, dy: 0.42, aisle: 0.8 }, lab("2F"));
  // A 層（3F）：在 B 層後上方，兩側比 B 層更靠舞台；從第 0 排開始
  const A = ["O1A-2", "O2A-1", "O2A-2", "O4A-2", "O4A-1", "L1A-1", "L1A-2", "L2A-1", "L2A-2", "L3A-1", "L4A-1", "L4A-2", "L5A-1", "L5A-2", "L5A-3",
    "Y4A-1", "Y4A-2", "Y2A-1", "Y2A-2", "Y1A-1"];
  put(A, half(A), 6600, at(-39), back(-39), { level: "3F", off: 13, rowStart: 0, dd: 0.85, y0: 11, dy: 0.55, aisle: 0.8 }, lab("3F"));

  // 地板：U 字前緣往內 1m，舞台那端是直線（直線只留端點、半圓每 6° 一點，避免多餘共線頂點拖慢初始化）
  const fhw = HW - 1, field = [[fhw, -36]];
  for (let g = 0; g <= 180; g += 6) field.push([Math.round(fhw * Math.cos((g * Math.PI) / 180) * 100) / 100, Math.round((ZC + fhw * Math.sin((g * Math.PI) / 180)) * 100) / 100]);
  field.push([-fhw, -36]);

  return {
    id: "ntsu-arena",
    name: { zh: "林口體育館（國立體育大學綜合體育館）", en: "NTSU Arena (Linkou Arena)", ja: "林口体育館（国立体育大学総合体育館）" },
    short: { zh: "林口體育館", en: "Linkou Arena", ja: "林口体育館" },
    city: { zh: "桃園", en: "Taoyuan", ja: "桃園" },
    country: "TW", region: "north",
    updated: "2026-12-11",
    research: "research/venue/ntsu-arena.json",
    example: "黃2B-1 10 5",
    disclaimer: "依官方容量（固定座位約 11,000 席）和 Ado 2025 台北場座位圖的區號、位置、排號建模；場館尺寸、兩層的席數分配、每區席數、每排席數、高度是推估，僅供參考。",
    // 官方只有固定座位總數
    official: { totalFixed: 11000, totalRetractable: 0, max: 15000 },
    floor: { w: 2 * (HW - 1), d: 72, shape: field },
    shell: {
      kind: "dome",
      walls: { x: 54, z: 66 },
      plan: { shape: "circle", r: 66, center: [0, 0] },           // 圓形巨蛋外徑 132m
      // 室內淨高、起拱高度沒有來源（47.61m 是底層到鋼架頂點，不是場內淨高）：中心 32m、周邊 22m 是推估
      roof: { y0: 32, k: -0.002, profile: "cap", edgeY: 22, edgeR: 66 },
      structure: { type: "trigrid", rings: 5, segments: 24, side: "below" }, // 三角鋼架屋頂（建築師檔案）；格數推估
      finish: { roof: "steel", wall: "concrete" },
      estimated: ["roof.y0", "roof.edgeY", "structure.rings", "structure.segments", "finish.wall"]
    },
    levels: { "2F": { y: 2.6 }, "3F": { y: 11 } },
    // 看台椅色（場內照片與分區色系）：黃區、橙區、藍區對應色系看台椅；坐進座位才用，俯瞰維持樓層色
    seatColors: { rules: [
      { prefix: "Y", colors: ["#c9a227"] },
      { prefix: "O", colors: ["#c86a2b"] },
      { prefix: "L", colors: ["#2f5f9e"] },
      { colors: ["#2f5f9e"] }
    ] },
    blocks,
    meta,
    // 畫面上的區名照票面（黃2B-1）；id 用英文字母（Y 黃、O 橙、L 藍），網址、預覽圖檔名才不會有中文
    names: Object.fromEntries(blocks.map(b => [b.id, NAME[b.id[0]].zh + b.id.slice(1)])),
    // 入口：2F／3F 外周依橙（+x）・藍（+z）・黃（-x）色系門別推估位置，1F 為平面特區入口
    gates: [
      { id: "橙1", level: "2F", at: [39, -22], approx: true },
      { id: "橙2", level: "2F", at: [39, -2], approx: true },
      { id: "藍1", level: "2F", at: [34, 30], approx: true },
      { id: "藍3", level: "2F", at: [0, 50], approx: true },
      { id: "藍5", level: "2F", at: [-34, 30], approx: true },
      { id: "黃2", level: "2F", at: [-39, -2], approx: true },
      { id: "黃1", level: "2F", at: [-39, -22], approx: true },
      { id: "橙1", level: "3F", at: [51, -24], approx: true },
      { id: "橙2", level: "3F", at: [51, -2], approx: true },
      { id: "藍1", level: "3F", at: [42, 42], approx: true },
      { id: "藍3", level: "3F", at: [0, 64], approx: true },
      { id: "藍5", level: "3F", at: [-42, 42], approx: true },
      { id: "黃2", level: "3F", at: [-51, -2], approx: true },
      { id: "黃1", level: "3F", at: [-51, -24], approx: true },
      { id: "1F", level: "1F", note: "平面特區" }
    ]
  };
});
