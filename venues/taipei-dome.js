// 臺北大巨蛋的場館資料：3D 場館頁（venue/taipei-dome/）用 shared/venue.js 從這裡算出每個座位的位置。
// 格式跟 venues/ariake-arena.js 一樣（開頭有說明）；這是棒球場，看台繞著球場一圈，每一區用 shared/venue.js 的 ringPath／ringSection 沿前緣曲線排。
//
// 座標：原點在地板（球場）正中央、高度 0；+y 往上；單位公尺。
//   舞台那端（外野、西邊光復南路側）是 -z；本壘在 +z；面向舞台時右手邊（一壘、北邊菸廠路側）是 +x。
//   官方座位區域圖是外野在上、本壘在下、北在右，跟這裡的 -z 在上、+x 在右一樣。
// 每個數字的出處寫在 research/venue/taipei-dome.json。
//   官方：座位區域圖（臺北大巨蛋官網「座位區域圖」）——區號、位置、每區的形狀和深淺（圖照比例畫，直接從圖上量）、下層看台 17,124 席、中層看台 14,063 席、
//     VIP 看台座席 1,416 席（包廂 468 席另計）、上層看台 L4 2,252 席；不含分區座位數、無障礙座位席。中外野 400 呎、兩翼 335 呎、天井高 74.5m（新聞報導引述官方規格）
//   L5 的席數官方圖例沒寫：用公開整理的內野上層 7,179 席扣掉官方 L4 2,252 席＝4,927 席（推估）
//   下層、中層內外野的分配照公開整理（內野下層 13,423、中層 9,209；外野是官方總數扣掉內野）
//   **推估**：每區席數（照每區寬度 × 排數分）、排數（圖上的深度 ÷ 排深；113 區 38 排、L4 6 排等是公開貼文和實拍座號）、排深、高度、被上層蓋住的那幾排；
//     號碼方向（面向場內從左到右，所以內野 1 號靠三壘那一側）
(function (root, factory) {
  if (typeof module === "object" && module.exports) module.exports = factory(require("../shared/venue.js"));
  else (root.ADO_VENUES = root.ADO_VENUES || {})["taipei-dome"] = factory(root.ADO_VENUE);
})(typeof globalThis !== "undefined" ? globalThis : this, function (V) {
  // ── 官方座位區域圖 → 公尺：圖上本壘 (418, 700)、標竿 (668, 450)，界外線 353px＝102m → 3.47 px/m；中外野全壘打牆 y=272 → 123m（官方 122m），
  //   整圈外廓約 171 × 233m（公開的屋頂跨距 170 × 230m），所以圖是照比例畫的，前緣、區界直接從圖上量 ──
  const H = [0, 53.5], FOUL = 102, CF = 122, PX = 3.47;
  const m = ([x, y]) => [(x - 418) / PX, (y - 700) / PX + H[1]];
  // 全壘打牆：兩翼 102m、中外野 122m 三點定圓的半徑（地板大小用）
  const pole = FOUL * Math.SQRT1_2, R_FENCE = CF - (2 * pole * pole - CF * CF) / (2 * (pole - CF));
  // 一圈曲線：給右半邊（一壘側）從中外野到本壘後面的點，左右對稱；每 0.5m 一點、前後各 3.5m 平均三次磨圓
  function ring(half) {
    const right = half.map(m), key = [...right, ...right.slice(0, -1).reverse().map(p => [-p[0], p[1]])];
    let pts = [key[0]];
    for (let i = 1; i < key.length; i++) {
      const a = key[i - 1], b = key[i], n = Math.max(1, Math.round(Math.hypot(b[0] - a[0], b[1] - a[1]) / 0.5));
      for (let k = 1; k <= n; k++) pts.push([a[0] + ((b[0] - a[0]) * k) / n, a[1] + ((b[1] - a[1]) * k) / n]);
    }
    for (let pass = 0; pass < 3; pass++) {
      pts = pts.map((p, k) => {
        const h = Math.min(7, k, pts.length - 1 - k);
        let x = 0, z = 0;
        for (let j = -h; j <= h; j++) { x += pts[k + j][0]; z += pts[k + j][1]; }
        return [x / (2 * h + 1), z / (2 * h + 1)];
      });
    }
    return { ...V.ringPath(pts), pts };
  }
  // 圖上一點在曲線上最近的弧長；另一側（三壘側）是 len − s
  const near = (P, px) => {
    const [x, z] = m(px);
    let best = Infinity, at = 0;
    for (let s = 0; s <= P.len / 2; s += 0.1) { const p = P.at(s).p, d = Math.hypot(p[0] - x, p[1] - z); if (d < best) { best = d; at = s; } }
    return at;
  };
  // 下層前緣：中外野 → 右外野 → 標竿（146／102 交界）→ 一壘側 → 本壘後面
  const P1 = ring([[418, 248], [465, 250], [505, 259], [548, 277], [586, 300], [614, 321], [638, 347], [651, 364], [676, 406], [694, 451], [652, 494], [613, 538],
    [586, 579], [561, 616], [544, 656], [532, 700], [518, 730], [499, 748], [477, 761], [451, 770], [418, 775]]);
  // 中層以上內野的前緣（圖上藍、綠交界）：標竿外側 → 本壘後面；中外野那一段沒有用到，只是讓曲線繞滿一圈
  const P2 = ring([[418, 218], [521, 236], [610, 287], [668, 345], [697, 424], [698, 452], [681, 495], [663, 541], [647, 592], [632, 640], [613, 687], [588, 734], [565, 767], [538, 792],
    [508, 814], [476, 828], [440, 834], [418, 834]]);

  const range = (a0, a1) => Array.from({ length: a1 - a0 + 1 }, (_, i) => String(a0 + i));
  const L = (lv, zh, en, ja) => id => ({ zh: `${id} 區（${zh}）`, en: `Section ${id} (${en})`, ja: `${id}ブロック（${ja}）` });
  const LB1 = L("B1", "下層・B1", "lower, B1", "下層・B1"), LL2 = L("L2", "中層・L2", "middle, L2", "中層・L2");
  const LL3 = L("L3", "VIP・L3", "VIP, L3", "VIP・L3"), LL4 = L("L4", "上層・L4", "upper, L4", "上層・L4"), LL5 = L("L5", "上層・L5", "upper, L5", "上層・L5");

  // 一組區一起分席數：list 是 [區號, 起, 迄, 這區自己的設定]，照「扣掉走道的寬度 × 排數」分，加起來剛好 total（最大餘數法）
  //   每一區都是扇形（wedge：後排比前排長），前緣位置（off）、排數（rows）可以每區不同
  //   more：這一區比照寬度算的再多幾成（實拍到的座號比算出來的多的區）
  const blocks = [], meta = {};
  function stand(P, list, total, spec, label) {
    const S = V.ringStands(P), full = list.map(x => ({ dd: 0.85, aisle: 1, pitch: 0.58, wedge: true, ...spec, ...(x[3] || {}) }));
    const cap = list.map((x, i) => S.cap([x[0]], [1], x[1], x[2], full[i]) * (full[i].more || 1)), sum = cap.reduce((a, b) => a + b, 0);
    const raw = cap.map(c => (total * c) / sum), n = raw.map(Math.floor);
    raw.map((r, i) => [r - n[i], i]).sort((a, b) => b[0] - a[0] || a[1] - b[1]).slice(0, total - n.reduce((a, b) => a + b, 0)).forEach(([, i]) => n[i]++);
    list.forEach((x, i) => S.put([x[0]], [1], n[i], x[1], x[2], full[i], label));
    blocks.push(...S.blocks.map(b => (spec.mapTier ? { ...b, mapTier: spec.mapTier } : b)));
    Object.assign(meta, S.meta);
  }
  // cuts：右半邊的區界（弧長，從第一區到正中央那一區的前一條），鏡射成整排的 [起, 迄]
  const mirrored = (P, cuts) => { const all = [...cuts, ...cuts.slice().reverse().map(s => P.len - s)]; return all.slice(1).map((s, i) => [all[i], s]); };
  const zip = (ids, spans, each) => ids.map((id, i) => [id, spans[i][0], spans[i][1], each ? each(i) : {}]);

  // ── 下層（B1）內野 102–124：大約 24 排以後在中層底下 ──
  //   排號照實拍視野圖（拍到 102 區 23 排 32 號、36 排，103、105 區 38 排，113 區 38 排）：標竿旁 102–104 是前面被界外線切掉，排號從中間開始；
  //   111／115 前面是通道（圖上只剩後半截），107／119 前面缺幾排
  const cut1 = [[694, 451], [651, 494], [614, 537], [586, 579], [561, 616], [544, 656], [534, 700], [518, 730], [499, 748], [477, 761], [452, 770], [432, 774]].map(p => near(P1, p));
  const in1 = range(102, 124), last1 = [36, 38, 36, 38, 36, 36, 36, 36, 36, 36, 38, 38];
  const row1 = i => { const e = Math.min(i, 22 - i), last = last1[e], cut = [22, 15, 8][e] || 0, lead = { 5: 4, 9: 16 }[e] || 0; return { rowStart: cut + lead + 1, lead, rows: last - cut - lead }; };
  stand(P1, zip(in1, mirrored(P1, cut1), row1), 13423, { level: "B1", off: 0, dd: 0.8, pitch: 0.55, y0: 1.2, dy: 0.31 }, LB1);
  // ── 下層外野 131–146：134–143 是淺的一條，兩端 132、133、145 比較深；143 和 144 中間圖上是空的（通道），143、144 比左邊的 134、133 小；
  //   143 區拍到 12 排 16 號 ──
  const o1 = [[418, 248], [465, 250], [507, 259], [548, 277], [587, 301], [611, 318], [621, 328], [638, 347], [651, 364], [676, 406], [693, 449]].map(p => near(P1, p));
  const L1 = P1.len, right1 = (a, b) => [o1[a], o1[b]], left1 = (a, b) => [L1 - o1[b], L1 - o1[a]];
  const end1 = 0.6;   // 標竿旁兩側各讓一點，轉角的前排才不會碰到對面
  stand(P1, [
    ["131", L1 - o1[10] + end1, L1 - o1[9], { rows: 6 }], ["132", ...left1(8, 9), { rows: 14 }], ["133", ...left1(6, 8), { rows: 11 }], ["134", ...left1(4, 6)],
    ["135", ...left1(3, 4)], ["136", ...left1(2, 3)], ["137", ...left1(1, 2)], ["138", ...left1(0, 1)],
    ["139", ...right1(0, 1)], ["140", ...right1(1, 2)], ["141", ...right1(2, 3)], ["142", ...right1(3, 4)], ["143", ...right1(4, 5), { aisle: 0.5, more: 1.12 }],
    ["144", ...right1(7, 8), { rows: 11 }], ["145", ...right1(8, 9), { rows: 14 }], ["146", o1[9], o1[10] - end1, { rows: 6 }]
  ], 17124 - 13423, { level: "B1", off: 0, rows: 12, dd: 0.8, pitch: 0.58, y0: 1.2, dy: 0.35 }, LB1);

  // ── 中層（L2）內野 201–225：區界跟下層同號對齊（202 在 102 後面…）；201／225 是標竿外側一小條，
  //   202–204、222–224 是又寬又深的兩翼，205–221 是細長的一條（後排在 VIP、上層底下）──
  const cut2 = [[697, 427], [698, 453], [681, 495], [663, 541], [647, 592], [632, 640], [613, 687], [588, 734], [565, 767], [538, 792], [508, 814], [474, 829], [438, 834]].map(p => near(P2, p));
  const span2 = mirrored(P2, cut2), in2 = range(201, 225);
  //   高度：下層最後一排（38 排）看籠子、主螢幕上緣的視線剛好在中層屋簷底下（arch.test.mjs 有檢查）
  const rows2 = [5, 15, 21, 22], OFF2 = 2;
  stand(P2, zip(in2, span2, i => { const e = Math.min(i, 24 - i); return e < 4 ? { rows: rows2[e], off: e ? 0.5 : 1 } : {}; }), 9209,
    { level: "L2", off: OFF2, rows: 15, pitch: 0.55, y0: 16.8, dy: 0.5, mapTier: "L2-in" }, LL2);
  // ── 中層外野 233–244：234–243 對齊 134–143、又寬又深；233、244 是兩端的小塊 ──
  const o2 = [0, 1, 2, 3, 4, 6].map(i => o1[i]), end2 = o1[6] + (o1[8] - o1[6]) * 0.6;
  const half2 = [end2, ...o2.slice().reverse()];
  const cutsL = half2.map(s => L1 - s), listL = range(233, 238).map((id, i) => [id, cutsL[i], cutsL[i + 1], i ? {} : { rows: 9, off: 10.5 }]);
  const listR = range(239, 244).map((id, i) => [id, [...o2, end2][i], [...o2, end2][i + 1], i < 5 ? {} : { rows: 9, off: 10.5 }]);
  stand(P1, [...listL, ...listR], 14063 - 9209, { level: "L2", off: 9.9, rows: 18, y0: 6.2, dy: 0.5, mapTier: "L2-out" }, LL2);

  // ── VIP（L3）：301–304 在 205–209 後面、314–317 在 217–221 後面，中間（210–216 後面）是包廂 S01–S18（不畫）──
  //   L3 以上的區界也從圖上量（VIP、L5 是前緣，L4 是後緣）
  const cuts = px => px.map(p => near(P2, p)), both = (ids, c) => ids.map((id, i) => [id, P2.len - c[ids.length - i], P2.len - c[ids.length - 1 - i]]);
  const cut3 = cuts([[664, 619], [642, 677], [617, 723], [589, 763], [564, 797]]);
  const OFF3 = OFF2 + 15 * 0.85 - 4;
  stand(P2, [...range(301, 304).map((id, i) => [id, cut3[i], cut3[i + 1]]), ...both(range(314, 317), cut3)], 1416,
    { level: "L3", off: OFF3, rows: 8, dd: 0.9, y0: 28, dy: 0.55 }, LL3);
  // ── 上層：L4 401–417 跟 VIP 同一個起點（401 在 205／301 後面、409 正中、417 在 221／317 後面）；
  //   L5 503–515：圖上 503 從 402 中段開始、515 到 416 中段，509 正對 409；兩端 503／515 比較淺 ──
  const OFF4 = OFF3 + 8 * 0.9 + 0.3, OFF5 = OFF4 + 6 * 0.9 + 0.4;
  const cut4 = cuts([[709, 634], [696, 666], [670, 718], [642, 766], [607, 808], [567, 842], [520, 866], [470, 881], [438, 885]]);
  stand(P2, zip(range(401, 417), mirrored(P2, cut4), i => (i === 1 || i === 15 ? { more: 1.14 } : {})), 2252, { level: "L4", off: OFF4, rows: 6, dd: 0.9, y0: 33.5, dy: 0.55 }, LL4);
  const cut5 = cuts([[690, 696], [661, 750], [629, 796], [591, 833], [546, 863], [500, 881], [451, 888]]);
  stand(P2, zip(range(503, 515), mirrored(P2, cut5), i => (i % 12 ? {} : { rows: 10 })), 4927, { level: "L5", off: OFF5, rows: 13, dd: 0.9, y0: 37.5, dy: 0.6 }, LL5);

  // 地板（球場）外形：下層前緣往內 1m，每 3m 一點
  const floorPts = [];
  for (let i = 0, n = Math.round(P1.len / 3); i < n; i++) floorPts.push(P1.at((P1.len * i) / n, -1).p);

  return {
    id: "taipei-dome",
    name: { zh: "臺北大巨蛋", en: "Taipei Dome", ja: "台北ドーム" },
    city: { zh: "台北", en: "Taipei", ja: "台北" },
    country: "TW", region: "north",
    updated: "2026-12-29",
    research: "research/venue/taipei-dome.json",
    example: "113 20 12",
    disclaimer: "依官方座位區域圖（區號、位置、各層座位數）與球場規格（中外野 122m、兩翼 102m、天井高 74.5m）建模：看台形狀照官方圖量，每區座位數、每排席數和排數、高度、座號方向是推估；包廂、無障礙座位沒有畫，僅供參考。",
    // 官方只公布各層總數（不是每一區），check 對總數；各層的數字寫在 levels，測試逐層對
    official: {
      totalFixed: 17124 + 14063 + 1416 + 2252 + 4927, totalRetractable: 0,
      levels: { B1: 17124, L2: 14063, L3: 1416, L4: 2252, L5: 4927 },
      boxes: 468, max: 40575
    },
    floor: { w: 2 * R_FENCE + 2, d: 2 * 68.5, shape: floorPts.map(p => [Math.round(p[0] * 100) / 100, Math.round(p[1] * 100) / 100]) },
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
    levels: { B1: { y: 1.2 }, L2: { y: 16.8 }, L3: { y: 28 }, L4: { y: 33.5 }, L5: { y: 37.5 } },
    // 看台椅色（報導＋場內照片）：黑、灰、米白三色不規則交錯；坐進座位才用，俯瞰維持樓層色
    seatColors: { rules: [{ colors: ["#2a2c30", "#85888c", "#d3d1ca"] }] },
    // 2D 座位圖：每區照實際排寬畫成扇形；中層的內野、外野分開往外推（blocks 的 mapTier）
    mapWedge: true,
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
