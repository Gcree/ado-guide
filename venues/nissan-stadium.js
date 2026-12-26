// 日產體育場（橫濱國際綜合競技場）的場館資料：3D 場館頁（venue/nissan-stadium/）用 shared/venue.js 從這裡算出每個座位的位置。
// 格式跟 venues/ariake-arena.js 一樣（開頭有說明）；這是田徑場，看台是一圈封閉橢圓，每一區用 shared/venue.js 的 ringPath／ringStands 沿前緣排。
//
// 座標：原點在場內（跑道圍起來的範圍）正中央、高度 0；+y 往上；單位公尺。
//   舞台那端（南側看台 S）是 -z；面向舞台時左手邊（東側バックスタンド E）是 -x、對面（北側看台 N）是 +z、右手邊（西側メインスタンド W）是 +x。
// 每個數字的出處寫在 research/venue/nissan-stadium.json。
//   官方：總座席數 72,327 席（1F 34,371 席、2F 37,956 席，最大約 75,000 人）；400m 標準 9 道跑道、天然草皮 107×72m、最高 51.96m／軒高 43.86m
//   區號、位置（依實際場館分區圖）：看台依逆時針 S → E → N → W 繞場（每側 11–16／21–26 遞增），各層沿通道切為前段（無後綴）與後段（B 後綴），
//     其中西側 1F 前段為 W11、W12、W13（寬）、W15、W16，後段為 W11B、W12B、W13B、W14（寬）、W16B（共 94 區）。
//   **推估**：看台前緣離中心 52m（依 400m 9 道跑道推估）、S/E/N/W 弧長與前後段比例、每排席數、高度、2F 懸挑及約 30° 陡坡、號碼方向
(function (root, factory) {
  if (typeof module === "object" && module.exports) module.exports = factory(require("../shared/venue.js"));
  else (root.ADO_VENUES = root.ADO_VENUES || {})["nissan-stadium"] = factory(root.ADO_VENUE);
})(typeof globalThis !== "undefined" ? globalThis : this, function (V) {
  const D = Math.PI / 180;
  // ── 看台前緣：標準 400m 9 道跑道（直道 84.39m、彎道半徑 36.5m＋9 道 10.98m＋緩衝）→ 半圓半徑 52m ＋ 兩條直線 ──
  const ST = 84.39 / 2, R = 52, CAP = 55;                     // CAP：南北看台在彎道兩側各佔 55°（共 110°）；東西兩側佔剩餘 35° 彎道＋直道
  function oval(r) {
    const pts = [];
    // 從南西交界（f = +55°）逆時針繞一圈：S（-z 彎道：S11→S16）→ E（-x 左直道：E11→E16）→ N（+z 彎道：N11→N16）→ W（+x 右直道：W11→W16）
    for (let f = CAP; f > -CAP; f -= 1) pts.push([r * Math.sin(f * D), -ST - r * Math.cos(f * D)]);
    for (let f = -CAP; f > -90; f -= 1) pts.push([r * Math.sin(f * D), -ST - r * Math.cos(f * D)]);
    for (let z = -ST; z < ST; z += 1) pts.push([-r, z]);
    for (let g = 180; g > 90 + CAP; g -= 1) pts.push([r * Math.cos(g * D), ST + r * Math.sin(g * D)]);
    for (let g = 90 + CAP; g > 90 - CAP; g -= 1) pts.push([r * Math.cos(g * D), ST + r * Math.sin(g * D)]);
    for (let g = 90 - CAP; g > 0; g -= 1) pts.push([r * Math.cos(g * D), ST + r * Math.sin(g * D)]);
    for (let z = ST; z > -ST; z -= 1) pts.push([r, z]);
    for (let f = 90; f >= CAP; f -= 1) pts.push([r * Math.sin(f * D), -ST - r * Math.cos(f * D)]);
    return pts;
  }
  const P = V.ringPath(oval(R));
  const LN = 2 * CAP * D * R, LE = 2 * (90 - CAP) * D * R + 2 * ST;
  const sS = LN, sE = sS + LE, sN = sE + LN;

  const ids = (g, a, b, suf = "") => Array.from({ length: b - a + 1 }, (_, i) => `${g}${a + i}${suf}`);
  const ones = n => Array(n).fill(1);
  const lab = lv => id => ({ zh: `${id} 區（${lv}）`, en: `Section ${id} (${lv})`, ja: `${id}ブロック（${lv}）` });
  const F1 = lab("1F"), F2 = lab("2F");
  const { blocks, meta, put } = V.ringStands(P);

  // 各層照弧長比例分給 S / E / N / W 四側
  function splitSides(total) {
    const s = Math.round((total * LN) / P.len), e = Math.round((total * LE) / P.len), n = s;
    return [s, e, n, total - s - e - n];
  }
  const maxOf = (list, key) => Math.max(...list.map(id => meta[id][key]));

  // 1F（34,371 席）：依官方斷面 15–17° 緩坡——前段第 1–18 排（18,500 席，約 15.7°）＋後段 B／W14 第 19–31 排（15,871 席，約 17.0°），中間隔橫向走道
  const f1FrontTotal = 18500, f1BackTotal = 34371 - f1FrontTotal;
  const [s1f, e1f, n1f, w1f] = splitSides(f1FrontTotal);
  const f1Front = { level: "1F", off: 0, dd: 0.82, y0: 1.2, dy: 0.23, aisle: 1.15, rows: 18, rowStart: 1 };
  const f1FrontS = ids("S", 11, 16), f1FrontE = ids("E", 11, 16), f1FrontN = ids("N", 11, 16), f1FrontW = ["W11", "W12", "W13", "W15", "W16"];
  put(f1FrontS, ones(6), s1f, 0, sS, f1Front, F1);
  put(f1FrontE, ones(6), e1f, sS, sE, f1Front, F1);
  put(f1FrontN, ones(6), n1f, sE, sN, f1Front, F1);
  put(f1FrontW, [1, 1, 2, 1, 1], w1f, sN, P.len, f1Front, F1);

  const f1FrontIds = [...f1FrontS, ...f1FrontE, ...f1FrontN, ...f1FrontW];
  const f1FrontDepth = maxOf(f1FrontIds, "depth"), f1FrontBack = maxOf(f1FrontIds, "back");

  const [s1b, e1b, n1b, w1b] = splitSides(f1BackTotal);
  const f1Back = { level: "1F", off: f1FrontDepth + 2.5, dd: 0.82, y0: f1FrontBack + 0.5, dy: 0.25, aisle: 1.15, rows: 13, rowStart: 19 };
  const f1BackS = ids("S", 11, 16, "B"), f1BackE = ids("E", 11, 16, "B"), f1BackN = ids("N", 11, 16, "B"), f1BackW = ["W11B", "W12B", "W13B", "W14", "W16B"];
  put(f1BackS, ones(6), s1b, 0, sS, f1Back, F1);
  put(f1BackE, ones(6), e1b, sS, sE, f1Back, F1);
  put(f1BackN, ones(6), n1b, sE, sN, f1Back, F1);
  put(f1BackW, [1, 1, 1, 2, 1], w1b, sN, P.len, f1Back, F1);

  const f1BackIds = [...f1BackS, ...f1BackE, ...f1BackN, ...f1BackW];
  const f1BackBack = maxOf(f1BackIds, "back");

  // 2F（37,956 席）：依官方斷面約 30° 陡坡、總計 29 排——前段第 1–12 排（14,500 席，約 29.5°）＋後段 B 第 13–29 排（23,456 席，約 30.5°），懸挑於 1F 後段上方
  const f2FrontTotal = 14500, f2BackTotal = 37956 - f2FrontTotal;
  const f2Y0 = Math.max(12.2, Math.round((f1BackBack + 3.6) * 10) / 10);
  const [s2f, e2f, n2f, w2f] = splitSides(f2FrontTotal);
  const f2Front = { level: "2F", off: 17.5, dd: 0.85, y0: f2Y0, dy: 0.48, aisle: 1.15, rows: 12, rowStart: 1 };
  const f2FrontS = ids("S", 21, 26), f2FrontE = ids("E", 21, 26), f2FrontN = ids("N", 21, 26), f2FrontW = ids("W", 21, 26);
  put(f2FrontS, ones(6), s2f, 0, sS, f2Front, F2);
  put(f2FrontE, ones(6), e2f, sS, sE, f2Front, F2);
  put(f2FrontN, ones(6), n2f, sE, sN, f2Front, F2);
  put(f2FrontW, ones(6), w2f, sN, P.len, f2Front, F2);

  const f2FrontIds = [...f2FrontS, ...f2FrontE, ...f2FrontN, ...f2FrontW];
  const f2FrontDepth = maxOf(f2FrontIds, "depth"), f2FrontBack = maxOf(f2FrontIds, "back");

  const [s2b, e2b, n2b, w2b] = splitSides(f2BackTotal);
  const f2Back = { level: "2F", off: 17.5 + f2FrontDepth + 2.5, dd: 0.85, y0: f2FrontBack + 1.1, dy: 0.50, aisle: 1.15, rows: 17, rowStart: 13 };
  put(ids("S", 21, 26, "B"), ones(6), s2b, 0, sS, f2Back, F2);
  put(ids("E", 21, 26, "B"), ones(6), e2b, sS, sE, f2Back, F2);
  put(ids("N", 21, 26, "B"), ones(6), n2b, sE, sN, f2Back, F2);
  put(ids("W", 21, 26, "B"), ones(6), w2b, sN, P.len, f2Back, F2);

  // 場內（跑道圍起來的範圍）外形：前緣往內 1m，整圈（每 6° 一點兼顧平滑與運算速度）
  const field = [];
  for (let g = 0; g < 360; g += 6) {
    const r = R - 1, c = Math.cos(g * D), s = Math.sin(g * D);
    field.push([Math.round(r * c * 100) / 100, Math.round(((s >= 0 ? ST : -ST) + r * s) * 100) / 100]);
  }

  return {
    id: "nissan-stadium",
    name: { zh: "日產體育場（橫濱國際綜合競技場）", en: "Nissan Stadium (Yokohama)", ja: "日産スタジアム（横浜国際総合競技場）" },
    short: { zh: "日產體育場", en: "Nissan Stadium", ja: "日産スタジアム" },
    city: { zh: "橫濱", en: "Yokohama", ja: "横浜" },
    country: "JP", region: "kanto",
    updated: "2026-12-14",
    research: "research/venue/nissan-stadium.json",
    example: "N13 10 20",
    disclaimer: "依官方座席數（72,327 席：1F 34,371／2F 37,956）、標準 400m 9 道跑道與 S／E／N／W 逆時針前後段（含 B 區，共 94 區）分區建模；各區分配席數、每排席數、排數與高度是推估，僅供參考。",
    official: {
      totalFixed: 72327, totalRetractable: 0, max: 75000,
      levels: { "1F": 34371, "2F": 37956 }
    },
    floor: { w: 2 * (R - 1), d: 2 * (ST + R - 1), shape: field },
    shell: {
      kind: "canopy",
      walls: { x: 110, z: 150 },
      plan: { shape: "track" },
      // 露天（看台約 3/4 有棚頂、場中間沒有）：不畫屋頂，檢查用的高度給 52m（最高 51.96m）
      roof: { y0: 52, k: 0, open: true },
      // 封閉環形棚頂：外緣高取官方軒高 43.86m（當成外緣是推估）；懸挑深度、內緣高推估
      canopy: { depth: 29, outerY: 43.86, innerY: 42.0, openDeg: 0 },
      estimated: ["canopy.depth", "canopy.innerY", "canopy.outerY"]
    },
    // 看台椅色（場內照片）：藍紫和淺灰一塊一塊混著；哪一塊是哪個顏色沒有來源，用固定的亂數分
    seatColors: { rules: [{ colors: ["#8385b0", "#8385b0", "#b6b7c0"], patch: [7, 8] }] },
    levels: { "1F": { y: 1.2 }, "2F": { y: f2Y0 } },
    blocks,
    meta,
    // 入口：東（E 側・-x）／西（W 側・+x）／北（N 側・+z）／南（S 側・-z）四座外周閘門，座標為推估
    gates: [
      { id: "East", level: "1F", at: [-86, 0], approx: true },
      { id: "West", level: "1F", at: [86, 0], approx: true },
      { id: "North", level: "1F", at: [0, 128], approx: true },
      { id: "South", level: "1F", at: [0, -128], approx: true },
      { id: "East", level: "2F", at: [-103, 0], approx: true },
      { id: "West", level: "2F", at: [103, 0], approx: true },
      { id: "North", level: "2F", at: [0, 144], approx: true },
      { id: "South", level: "2F", at: [0, -144], approx: true }
    ]
  };
});
