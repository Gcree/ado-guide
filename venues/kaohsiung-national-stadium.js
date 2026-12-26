// 高雄國家體育場（世運主場館）的場館資料：3D 場館頁（venue/kaohsiung-national-stadium/）用 shared/venue.js 從這裡算出每個座位的位置。
// 格式跟 venues/ariake-arena.js 一樣（開頭有說明）；這是田徑場，看台是一圈 C 字形（一端開口），每一區用 shared/venue.js 的 ringPath／ringStands 沿前緣排。
//
// 座標：原點在場內（跑道圍起來的範圍）正中央、高度 0；+y 往上；單位公尺。
//   舞台那端（看台的開口）是 -z；面向舞台時右手邊（A–D 區那側、座位圖上的「西」）是 +x。
// 每個數字的出處寫在 research/venue/kaohsiung-national-stadium.json。
//   官方：觀眾席約 40,000 席、加臨時看台共約 55,000 席（體育部運動發展署場館資訊）；400m 標準跑道
//   區號、位置：演唱會座位圖（2020 年改版後的編號）——一圈從開口右側的 A 區經過 B、C、D、遠端的 E、F、G、H 到開口左側的 I 區；
//     每組 1F 編號在前、2F 接著編（例：C01–C11 是 1F、C12–C25 是 2F），號碼沿著同一個方向增加；右側 1F 和 2F 之間還有一排 V01–V12
//   各組座位數：粉絲照座位圖逐區算的數字（部落格「眼中的世界」2024-03-28），加起來 38,703 席（官方約 40,000，差的可能是無障礙席、媒體席）
//   **推估**：每區席數（同一組平均分）、每排席數、排數、排深、高度、看台前緣（照標準跑道畫）、開口多大；號碼方向
(function (root, factory) {
  if (typeof module === "object" && module.exports) module.exports = factory(require("../shared/venue.js"));
  else (root.ADO_VENUES = root.ADO_VENUES || {})["kaohsiung-national-stadium"] = factory(root.ADO_VENUE);
})(typeof globalThis !== "undefined" ? globalThis : this, function (V) {
  const D = Math.PI / 180;
  // ── 看台前緣：標準跑道（直道 84.39m、彎道半徑 36.5m、8 道各 1.22m）外面再留 2.7m → 兩個半圓（半徑 49m）＋兩條直線 ──
  const ST = 84.39 / 2, R = 49, OPEN = 35;                // OPEN：開口那端彎道上沒有看台的角度（中線兩邊各 35°，推估）
  function oval(r, open) {
    const pts = [];
    // 開口右側（+x）的彎道 → 右直道 → 遠端彎道 → 左直道 → 開口左側的彎道（φ 從 -z 軸量）
    for (let f = open; f < 90; f += 1) pts.push([r * Math.sin(f * D), -ST - r * Math.cos(f * D)]);
    for (let z = -ST; z < ST; z += 1) pts.push([r, z]);
    for (let g = 0; g < 180; g += 1) pts.push([r * Math.cos(g * D), ST + r * Math.sin(g * D)]);
    for (let z = ST; z > -ST; z -= 1) pts.push([-r, z]);
    for (let f = -90; f <= -open; f += 1) pts.push([r * Math.sin(f * D), -ST - r * Math.cos(f * D)]);
    return pts;
  }
  const P = V.ringPath(oval(R, OPEN));
  // 各段在前緣上的弧長：開口右側彎道 TR、右直道、遠端彎道、左直道、開口左側彎道 TL
  const TR = R * (90 - OPEN) * D, S1 = TR + 2 * ST, S2 = S1 + Math.PI * R, S3 = S2 + 2 * ST;
  const ids = (g, a, b) => Array.from({ length: b - a + 1 }, (_, i) => `${g}${String(a + i).padStart(2, "0")}`);
  const ones = n => Array(n).fill(1);
  const lab = lv => id => ({ zh: `${id} 區（${lv}）`, en: `Section ${id} (${lv})`, ja: `${id}ブロック（${lv}）` });
  const F1 = lab("1F"), F2 = lab("2F");
  const { blocks, meta, put } = V.ringStands(P);
  // 1F：從跑道外面開始，每排深 0.8m、升 0.4m；排數照每區寬度和席數算（座位數照粉絲整理，範圍照座位圖的位置）
  const f1 = (off = 0, y0 = 1, dy = 0.4) => ({ level: "1F", off, dd: 0.8, y0, dy, aisle: 0.8 });
  const G1 = {
    A: [ids("A", 1, 3), 1021, 0, TR * 0.55], B: [ids("B", 1, 3), 789, TR * 0.55, TR + 5], C: [ids("C", 1, 11), 1312, TR + 5, S1],
    D: [ids("D", 1, 4), 757, S1, S1 + 24], E: [ids("E", 1, 16), 5258, S1 + 24, S2 - 24], F: [ids("F", 1, 3), 1054, S2 - 24, S2],
    G: [ids("G", 1, 13), 5247, S2, S3 - 4], H: [ids("H", 1, 3), 1105, S3 - 4, S3 + 20], I: [ids("I", 1, 4), 1370, S3 + 20, P.len]
  };
  for (const g in G1) put(G1[g][0], ones(G1[g][0].length), G1[g][1], G1[g][2], G1[g][3], f1(), F1);
  // 這一組 1F 最深、最高到哪（V 和 2F 從這裡往後排）
  const reach = list => ({ depth: Math.max(...list.map(id => meta[id].depth)), back: Math.max(...list.map(id => meta[id].back)) });
  // V：右側 1F 的後段（C 1F 後面、2F 前面），12 區
  const c1 = reach(G1.C[0]);
  put(ids("V", 1, 12), ones(12), 1298, TR + 5, S1, f1(c1.depth + 0.6, c1.back + 0.6, 0.45), F1);
  // 2F：在那一組 1F 的後上方（前緣比 1F 最後一排往內 3m，上層蓋在下層上面；高度比 1F 最後一排高 3.5m）；A、I 沒有 2F
  const f2 = (under) => { const r = reach(under); return { level: "2F", off: Math.max(8, r.depth - 3), dd: 0.85, y0: r.back + 3.5, dy: 0.55, aisle: 0.8 }; };
  put(ids("B", 4, 8), ones(5), 1629, TR * 0.25, TR + 5, f2([...G1.A[0], ...G1.B[0]]), F2);
  put(ids("C", 12, 25), ones(14), 5624, TR + 5, S1, f2([...G1.C[0], ...ids("V", 1, 12)]), F2);
  put(ids("D", 5, 9), ones(5), 1615, S1, S1 + 26, f2(G1.D[0]), F2);
  put(ids("E", 17, 33), ones(17), 4976, S1 + 26, S2 - 26, f2(G1.E[0]), F2);
  put(ids("F", 4, 7), ones(4), 1025, S2 - 26, S2, f2(G1.F[0]), F2);
  put(ids("G", 14, 27), ones(14), 3527, S2, S3, f2(G1.G[0]), F2);
  put(ids("H", 4, 8), ones(5), 1096, S3, S3 + 30, f2([...G1.H[0], ...G1.I[0]]), F2);

  // 場內（跑道圍起來的範圍）外形：前緣往內 1m，整圈（每 6° 一點兼顧平滑與運算速度）
  const field = [];
  for (let g = 0; g < 360; g += 6) {
    const r = R - 1, c = Math.cos(g * D), s = Math.sin(g * D);
    field.push([Math.round(r * c * 100) / 100, Math.round(((s >= 0 ? ST : -ST) + r * s) * 100) / 100]);
  }

  return {
    id: "kaohsiung-national-stadium",
    name: { zh: "高雄國家體育場（世運主場館）", en: "Kaohsiung National Stadium", ja: "高雄国家体育場（ワールドゲームズ・メインスタジアム）" },
    short: { zh: "世運主場館", en: "Kaohsiung Stadium", ja: "高雄国家体育場" },
    city: { zh: "高雄", en: "Kaohsiung", ja: "高雄" },
    country: "TW", region: "south",
    updated: "2026-12-11",
    research: "research/venue/kaohsiung-national-stadium.json",
    example: "E08 10 6",
    disclaimer: "依官方容量（觀眾席約 4 萬席）、標準跑道尺寸、演唱會座位圖的區號與位置建模；各組座位數是粉絲照座位圖算的，每區平均分；每排席數、排數、高度是推估，僅供參考。",
    // 沒有官方每區的數字：check 對總數（粉絲整理），各組的數字寫在 groups，測試逐組對
    official: {
      totalFixed: 38703, totalRetractable: 0, max: 40000,
      groups: {
        "1F": { A: 1021, B: 789, C: 1312, D: 757, E: 5258, F: 1054, G: 5247, H: 1105, I: 1370, V: 1298 },
        "2F": { B: 1629, C: 5624, D: 1615, E: 4976, F: 1025, G: 3527, H: 1096 }
      }
    },
    floor: { w: 2 * (R - 1), d: 2 * (ST + R - 1), shape: field },
    shell: {
      kind: "canopy",
      walls: { x: 102, z: 136 },
      plan: { shape: "track" },
      // 露天（看台上有棚頂、場中間沒有）：不畫屋頂，檢查用的高度給 60m
      roof: { y0: 60, k: 0, open: true },
      // C 形棚頂，在開口端斷開：openDeg 是中線兩側各幾度（跟看台開口一樣）；尺寸都沒有來源，只知道最高約 42m（二級資料）
      canopy: { depth: 24, outerY: 40.5, innerY: 39.0, openDeg: 35 },
      estimated: ["canopy.depth", "canopy.outerY", "canopy.innerY", "canopy.openDeg"]
    },
    // 看台椅色（場內照片、空拍）：兩端綠、轉角淺藍、兩側深藍；分界的角度是推估（整區同一個顏色）
    seatColors: { rules: [
      { a: [0, 38], colors: ["#1c8a5c"] },
      { a: [38, 56], colors: ["#5797d8"] },
      { a: [56, 124], colors: ["#2b3f86"] },
      { a: [124, 146], colors: ["#5797d8"] },
      { a: [146, 180], colors: ["#1c8a5c"] }
    ] },
    levels: { "1F": { y: 1 }, "2F": { y: 12 } },
    blocks,
    meta,
    // 入口：C 字形外周 B–H 門（依演唱會實測門別與分區方位推估）
    gates: [
      { id: "B", level: "1F", at: [66, -60], approx: true },
      { id: "C", level: "1F", at: [74, 0], approx: true },
      { id: "D", level: "1F", at: [72, 62], approx: true },
      { id: "E", level: "1F", at: [0, 118], approx: true },
      { id: "F", level: "1F", at: [-72, 62], approx: true },
      { id: "G", level: "1F", at: [-82, 0], approx: true },
      { id: "H", level: "1F", at: [-70, -60], approx: true },
      { id: "B", level: "2F", at: [86, -64], approx: true },
      { id: "C", level: "2F", at: [94, 0], approx: true },
      { id: "D", level: "2F", at: [90, 72], approx: true },
      { id: "E", level: "2F", at: [0, 130], approx: true },
      { id: "F", level: "2F", at: [-90, 72], approx: true },
      { id: "G", level: "2F", at: [-96, 0], approx: true },
      { id: "H", level: "2F", at: [-88, -64], approx: true }
    ]
  };
});
