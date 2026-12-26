// 臺北大巨蛋的場館資料：3D 場館頁（venue/taipei-dome/）用 shared/venue.js 從這裡算出每個座位的位置。
// 格式跟 venues/ariake-arena.js 一樣（開頭有說明）；這是棒球場，看台繞著球場一圈，每一區用 shared/venue.js 的 ringPath／ringSection 沿前緣曲線排。
//
// 座標：原點在地板（球場）正中央、高度 0；+y 往上；單位公尺。
//   舞台那端（外野、西邊光復南路側）是 -z；本壘在 +z；面向舞台時右手邊（一壘、北邊菸廠路側）是 +x。
//   官方座位區域圖是外野在上、本壘在下、北在右，跟這裡的 -z 在上、+x 在右一樣。
// 每個數字的出處寫在 research/venue/taipei-dome.json。
//   官方：座位區域圖（臺北大巨蛋官網「座位區域圖」）——區號與位置、下層看台 17,124 席、中層看台 14,063 席、VIP 看台座席 1,416 席（包廂 468 席另計）、
//     上層看台 L4 2,252 席；不含分區座位數、無障礙座位席。中外野 400 呎、兩翼 335 呎、天井高 74.5m（新聞報導引述官方規格）
//   L5 的席數官方圖例沒寫：用公開整理的內野上層 7,179 席扣掉官方 L4 2,252 席＝4,927 席（推估）
//   下層、中層內外野的分配照公開整理（內野下層 13,423、中層 9,209；外野是官方總數扣掉內野）
//   **推估**：每區席數（同一層平均分）、每排席數、排數、排深、高度、看台前緣的形狀（照球場尺寸和官方圖的比例畫）；號碼方向
(function (root, factory) {
  if (typeof module === "object" && module.exports) module.exports = factory(require("../shared/venue.js"));
  else (root.ADO_VENUES = root.ADO_VENUES || {})["taipei-dome"] = factory(root.ADO_VENUE);
})(typeof globalThis !== "undefined" ? globalThis : this, function (V) {
  const D = Math.PI / 180;
  // ── 球場：本壘 H、兩條界外線 45°、全壘打牆是一段圓弧（兩翼 102m、中外野 122m 三點定圓）──
  const H = [0, 53.5], FOUL = 102, CF = 122;
  const u1 = [Math.SQRT1_2, -Math.SQRT1_2], u3 = [-Math.SQRT1_2, -Math.SQRT1_2];          // 往一壘、三壘
  const C = [0, H[1] - (CF - fenceR())];                                                 // 全壘打牆圓心
  function fenceR() {
    // 圓心在本壘往外野 k 公尺：兩翼點 (±FOUL/√2, H−FOUL/√2) 和中外野 (0, H−CF) 等距
    const p = FOUL * Math.SQRT1_2, k = (p * p + p * p - CF * CF) / (2 * (p - CF));
    return CF - k;
  }
  const R_FENCE = fenceR();
  // 看台前緣：界外區寬 15m（沿界外線平行、本壘後面是半徑 15m 的圓弧）、外野看台在全壘打牆後 2m
  const FT = 15, R_OUT = R_FENCE + 2;
  const add = (p, v, k) => [p[0] + v[0] * k, p[1] + v[1] * k];
  // 一圈前緣：從一壘那側跟外野交接處 → 沿一壘線到本壘後面 → 本壘後的圓弧 → 沿三壘線 → 外野圓弧經中外野回來
  //   ft、rOut：界外區寬、外野看台離圓心多遠（地板外形用同一個函式，往內縮一點；dense=false 精簡頂點給地板多邊形用）
  function loop(ft, rOut, dense = true) {
    const n1 = [Math.SQRT1_2, Math.SQRT1_2], n3 = [-Math.SQRT1_2, Math.SQRT1_2];
    const q = add(add(H, n1, ft), C, -1), b = q[0] * u1[0] + q[1] * u1[1], c = q[0] * q[0] + q[1] * q[1] - rOut * rOut;
    const tEnd = -b + Math.sqrt(b * b - c);
    const pts = [];
    if (dense) {
      for (let t = tEnd; t > 0; t -= 1) pts.push(add(add(H, u1, t), n1, ft));
    } else {
      pts.push(add(add(H, u1, tEnd), n1, ft));
    }
    const gStep = dense ? 3 : 9;
    for (let g = 45; g <= 135; g += gStep) pts.push([H[0] + ft * Math.cos(g * D), H[1] + ft * Math.sin(g * D)]);
    if (dense) {
      for (let t = 1; t <= tEnd; t += 1) pts.push(add(add(H, u3, t), n3, ft));
    }
    pts.push(add(add(H, u3, tEnd), n3, ft));
    // 外野：從三壘側交接點繞過中外野到一壘側
    const s = pts[pts.length - 1], e = pts[0];
    const g0 = Math.atan2(s[1] - C[1], s[0] - C[0]), g1 = Math.atan2(e[1] - C[1], e[0] - C[0]);   // 經過中外野（-z）：角度往上加
    const steps = dense ? Math.ceil(Math.abs(g0 - g1) * rOut) : Math.max(16, Math.ceil((Math.abs(g0 - g1) * 180) / Math.PI / 5));
    for (let i = 1; i < steps; i++) { const g = g0 - ((g0 - g1) * i) / steps; pts.push([C[0] + rOut * Math.cos(g), C[1] + rOut * Math.sin(g)]); }
    return { pts, tEnd };
  }
  const base = loop(FT, R_OUT);
  const P = V.ringPath(base.pts);
  // 內野那一段（一壘側交接點 → 本壘 → 三壘側交接點）的弧長
  const IN = 2 * base.tEnd + (Math.PI / 2) * FT, OUT = P.len - IN;

  // ── 每一層的區：沿前緣的範圍、這幾區合起來幾席；寬度權重 0.45 是交接處的小區（官方圖上 102、124、201、225 很窄）──
  const range = (a0, a1) => Array.from({ length: a1 - a0 + 1 }, (_, i) => String(a0 + i));
  const thin = (ids, ends) => ids.map((id, i) => (ends && (i === 0 || i === ids.length - 1) ? 0.45 : 1));
  const L = (lv, zh, en, ja) => id => ({ zh: `${id} 區（${zh}）`, en: `Section ${id} (${en})`, ja: `${id}ブロック（${ja}）` });
  const LB1 = L("B1", "下層・B1", "lower, B1", "下層・B1"), LL2 = L("L2", "中層・L2", "middle, L2", "中層・L2");
  const LL3 = L("L3", "VIP・L3", "VIP, L3", "VIP・L3"), LL4 = L("L4", "上層・L4", "upper, L4", "上層・L4"), LL5 = L("L5", "上層・L5", "upper, L5", "上層・L5");

  const { blocks, meta, put } = V.ringStands(P);

  // 下層（B1）：內野 102–124、外野 131–146（125–130 沒有）。排數照公開整理：113 區有 38 排左右；外野比較淺
  const in1 = range(102, 124), out1 = range(131, 146);
  put(in1, thin(in1, true), 13423, 0, IN, { level: "B1", off: 0, rows: 34, dd: 0.8, y0: 1.2, dy: 0.38 }, LB1);
  put(out1, thin(out1, true), 17124 - 13423, IN, P.len, { level: "B1", off: 0, rows: 9, dd: 0.85, y0: 1.2, dy: 0.4 }, LB1);
  // 中層（L2）：內野 201–225、外野 233–244（官方圖上外野中層從 133／134 後面開始、到 144 後面）
  //   內野中層在下層後上方（前緣比下層最後一排往內 5m：上層蓋在下層上面）
  const in2 = range(201, 225), out2 = range(233, 244);
  put(in2, thin(in2, true), 9209, 0, IN, { level: "L2", off: 23, rows: 20, dd: 0.85, y0: 15.5, dy: 0.5 }, LL2);
  const o2 = OUT * 0.11;
  put(out2, out2.map((id, i) => (i === 0 || i === out2.length - 1 ? 0.5 : 1)), 14063 - 9209, IN + o2, P.len - o2,
    { level: "L2", off: 9, rows: 12, dd: 0.85, y0: 6.2, dy: 0.5 }, LL2);
  // VIP（L3）：301–304（一壘側）、314–317（三壘側），中間本壘後面是包廂 S01–S18（不畫）；對齊中層 205–209、217–221 後面
  //   上層（L4 401–417、L5 503–515）只在內野，官方圖上比 VIP 再往兩邊多一點（從中層 203／223 後面開始）
  const w2 = thin(in2, true), W2 = w2.reduce((x, y) => x + y, 0), cum2 = i => (w2.slice(0, i).reduce((x, y) => x + y, 0) / W2) * IN;
  const u0 = cum2(4), u1s = cum2(9), u2 = IN - cum2(9), u3s = IN - cum2(4), up0 = cum2(2.6), up1 = IN - cum2(2.6);
  const vipA = ["301", "302", "303", "304"], vipB = ["314", "315", "316", "317"];
  put(vipA, [1, 1, 1, 1], 708, u0, u1s, { level: "L3", off: 38.5, rows: 8, dd: 0.95, y0: 27, dy: 0.55 }, LL3);
  put(vipB, [1, 1, 1, 1], 708, u2, u3s, { level: "L3", off: 38.5, rows: 8, dd: 0.95, y0: 27, dy: 0.55 }, LL3);
  put(range(401, 417), Array(17).fill(1), 2252, up0, up1, { level: "L4", off: 45, rows: 6, dd: 0.9, y0: 32.5, dy: 0.55 }, LL4);
  put(range(503, 515), Array(13).fill(1), 4927, up0, up1, { level: "L5", off: 50.5, rows: 13, dd: 0.9, y0: 36.5, dy: 0.6 }, LL5);

  // 地板（球場）外形：前緣往內 1m（精簡頂點：直線只留端點、圓弧每 5–9° 一點，大幅加快地板席計算與縮減 SVG）
  const fl = loop(FT - 1, R_FENCE + 1, false);

  return {
    id: "taipei-dome",
    name: { zh: "臺北大巨蛋", en: "Taipei Dome", ja: "台北ドーム" },
    city: { zh: "台北", en: "Taipei", ja: "台北" },
    country: "TW", region: "north",
    updated: "2026-12-11",
    research: "research/venue/taipei-dome.json",
    example: "113 20 12",
    disclaimer: "依官方座位區域圖（區號、位置、各層座位數）與球場規格（中外野 122m、兩翼 102m、天井高 74.5m）建模：每區座位數是同一層平均分、每排席數和排數、高度是推估；包廂、無障礙座位沒有畫，僅供參考。",
    // 官方只公布各層總數（不是每一區），check 對總數；各層的數字寫在 levels，測試逐層對
    official: {
      totalFixed: 17124 + 14063 + 1416 + 2252 + 4927, totalRetractable: 0,
      levels: { B1: 17124, L2: 14063, L3: 1416, L4: 2252, L5: 4927 },
      boxes: 468, max: 40575
    },
    floor: { w: 2 * R_FENCE + 2, d: 2 * 68.5, shape: fl.pts.map(p => [Math.round(p[0] * 100) / 100, Math.round(p[1] * 100) / 100]) },
    shell: {
      kind: "dome",
      walls: { x: 128, z: 138 },
      // 館體半徑沒有來源：包住看台的外接圓再加約 6m（推估）
      plan: { shape: "circle", r: 121, center: [0, 16] },
      // 中心高有來源、緣高推估；屋頂是整片圓形鋼管網殼，兩向斜交成菱形格是照場內照片，格子大小推估
      roof: { y0: 74.5, k: -0.0011, profile: "cap", edgeY: 48, edgeR: 121 },
      structure: { type: "crossed", count: 36, thick: 0.6, color: "#aeb2b4" },
      finish: { roof: "lattice", wall: "neutral" },
      // 尺寸有來源（中外野主螢幕 30.72×17.28m、左右外野各 11×6m）；高度、方位是照照片推估。本壘後的環形螢幕查不到長度，不畫
      boards: [
        { id: "main", w: 30.72, h: 17.28, r: 109, a: 180, y0: 26 },
        { id: "side", w: 11, h: 6, r: 92, a: 113, y0: 8, mirror: true }
      ],
      estimated: ["plan.r", "plan.center", "roof.edgeY", "structure.layout", "boards.position"]
    },
    levels: { B1: { y: 1.2 }, L2: { y: 15.5 }, L3: { y: 27 }, L4: { y: 32.5 }, L5: { y: 36.5 } },
    // 看台椅色（報導＋場內照片）：黑、灰、米白三色不規則交錯；坐進座位才用，俯瞰維持樓層色
    seatColors: { rules: [{ colors: ["#2a2c30", "#85888c", "#d3d1ca"] }] },
    blocks,
    meta,
    // 入口：官方園區圖 Gate 1–5（東側內野）與 Gate 6–9（西側外野），各層外周位置為推估
    gates: [
      { id: "1", level: "B1", at: [98, 22], approx: true },
      { id: "2", level: "B1", at: [74, 84], approx: true },
      { id: "3", level: "B1", at: [0, 116], approx: true },
      { id: "4", level: "B1", at: [-74, 84], approx: true },
      { id: "5", level: "B1", at: [-98, 22], approx: true },
      { id: "6", level: "B1", at: [-92, -24], approx: true },
      { id: "7", level: "B1", at: [-46, -72], approx: true },
      { id: "8", level: "B1", at: [46, -72], approx: true },
      { id: "9", level: "B1", at: [92, -24], approx: true },
      { id: "1", level: "L2", at: [116, 22], approx: true },
      { id: "2", level: "L2", at: [84, 96], approx: true },
      { id: "3", level: "L2", at: [0, 132], approx: true },
      { id: "4", level: "L2", at: [-84, 96], approx: true },
      { id: "5", level: "L2", at: [-116, 22], approx: true },
      { id: "6", level: "L2", at: [-106, -30], approx: true },
      { id: "7", level: "L2", at: [-52, -88], approx: true },
      { id: "8", level: "L2", at: [52, -88], approx: true },
      { id: "9", level: "L2", at: [106, -30], approx: true },
      { id: "2", level: "L3", at: [86, 76], approx: true },
      { id: "4", level: "L3", at: [-86, 76], approx: true },
      { id: "2", level: "L4", at: [84, 92], approx: true },
      { id: "3", level: "L4", at: [0, 128], approx: true },
      { id: "4", level: "L4", at: [-84, 92], approx: true },
      { id: "2", level: "L5", at: [88, 96], approx: true },
      { id: "3", level: "L5", at: [0, 134], approx: true },
      { id: "4", level: "L5", at: [-88, 96], approx: true },
      { id: "2", level: "1F", note: "B2 平面特區" },
      { id: "3", level: "1F", note: "B2 平面特區" },
      { id: "4", level: "1F", note: "B2 平面特區" }
    ]
  };
});
