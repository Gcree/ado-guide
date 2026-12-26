// ポートメッセなごや 新第1展示館的場館資料：3D 場館頁（venue/port-messe-nagoya/）用 shared/venue.js 從這裡算出每個座位的位置。
// 格式跟 venues/ariake-arena.js 一樣（開頭有說明）。這是展覽館：地板全平、沒有固定看台，只有可以搬來搬去的可動階段席。
//
// 座標：原點在展示館地板正中央、高度 0；+y 往上；長邊是 z（南北向 210m）、短邊是 x（東西向 96m）；單位公尺。
//   -z 是展示ホールD 那端（南）、+z 是展示ホールA 那端（北）；面向 -z（南端舞台）時右手邊（+x）是西側コンコース（入口與廁所那側）、左手邊（-x）是東側貨車裝卸與後台。
//   展示ホール D、C、B、A 從 -z（南）往 +z（北）排：D 70m、C 35m、B 35m、A 70m，中間是可動間仕切壁。
// 每個數字的出處寫在 research/venue/port-messe-nagoya.json。
//   官方（portmesse.com 現行設施概要、1F/2F 平面圖、portmesse01-kadoukaidan.pdf、Kotobuki Seating LIMS 案例）：
//     全面 20,160㎡（210m×96m）、ホールA・D 70m×96m、B・C 35m×96m、天井高 20m（トラス下）・13m（垂壁部分）、
//     可動階段席 12 基共 5,848 席（全部 17 排：C 側 W1/E1 各 646、B 側 W2/E2 各 646、A 側 W3/E3 各 918、A 北端 N1 共 6 基 1,428）；
//     コンコース側出入口 5 處（W5.2m×H2.6m，位於西側長邊）
(function (root, factory) {
  if (typeof module === "object" && module.exports) module.exports = factory();
  else (root.ADO_VENUES = root.ADO_VENUES || {})["port-messe-nagoya"] = factory();
})(typeof globalThis !== "undefined" ? globalThis : this, function () {
  // 可動階段席（演唱會票面叫「ブリージア」）：每組 17 排，各區席數依官方可動階段席表（portmesse01-kadoukaidan.pdf）校正：
  //   A 側 W3/E3 54 席（6｜14｜14｜14｜6＝918）、B/C 側 W1–2/E1–2 38 席（6｜13｜13｜6＝646）、A 北端 N1 每基 14 席 × 6 基＝84 席（1,428）
  //   2×918 + 4×646 + 1,428 = 5,848 席；每排升高（dy 0.45m）與踏深（dd 0.97m）官方未公開，維持推估（觀眾目測第 1 排約 30cm）
  const R = { kind: "retractable", pitch: 0.52, aisleW: 1.35 };
  const bands = [{ rows: [1, 17], d0: 0, dd: 0.97, y0: 0.45, dy: 0.45 }];
  // 區名照官方／粉絲票面：W＝西側上手（+x コンコース側）、E＝東側下手（-x 後台側）、N＝北側後方；
  //   區代號前面加 B（BW1），因為地板也有 E1–E3。1 號在展示ホールC（最靠南端舞台）
  const label = (id, where, hall) => ({
    zh: `ブリージア ${id}（${where.zh}，展示ホール${hall}）`,
    en: `Breezia ${id} (${where.en}, Hall ${hall})`,
    ja: `ブリージア${id}（${where.ja}・展示ホール${hall}）`
  });
  const SIDE = { E: { zh: "左側", en: "left", ja: "下手" }, W: { zh: "右側", en: "right", ja: "上手" } };
  // 長邊的看台：面向場中間；z 是這組的中心，從圖上量
  const side = (n, s, hall, z) => {
    const big = hall === "A", x = s === "E" ? -30.8 : 31;
    return {
      id: `B${s}${n}`, level: "1F", label: label(`${s}${n}`, SIDE[s], hall),
      parts: [{ ...R, c: [x, z], dir: s === "E" ? [0, 1] : [0, -1], slots: [1, big ? 54 : 38],
        aisleAfter: big ? [6, 20, 34, 48] : [6, 19, 32], bands }]
    };
  };
  // 展示ホールA 北端（+z）的 6 基合成一區 N1，面向南端舞台（-z）；每基 14 席 × 17 排 = 238 席，6 基合計 1,428 席
  const back = {
    id: "BN1", level: "1F", label: label("N1", { zh: "後方", en: "back", ja: "後方" }, "A"),
    parts: [0, 1, 2, 3, 4, 5].map(i => ({ ...R, c: [-23.75 + i * 9.5, 87.6], dir: [1, 0], slots: [1 + i * 14, 14 + i * 14], bands }))
  };

  return {
    id: "port-messe-nagoya",
    name: { zh: "Port Messe 名古屋 第1展示館", en: "Port Messe Nagoya Hall 1", ja: "ポートメッセなごや 第1展示館" },
    short: { zh: "Port Messe 名古屋", en: "Port Messe Nagoya", ja: "ポートメッセなごや" },   // 3D 頁左上座位卡用（窄）
    city: { zh: "名古屋", en: "Nagoya", ja: "名古屋" },
    // 列表頁主視覺與場館資訊卡共用的單一來源（容量／最近車站／置物櫃）
    info: {
      chip: { zh: "Port Messe 名古屋", en: "Port Messe Nagoya", ja: "ポートメッセ名古屋" },
      kicker: "NAGOYA · KINJOFUTO",
      capacity: { zh: "約 15,000", en: "~15,000", ja: "約 15,000" },
      station: {
        zh: "金城ふ頭 步行約 5 分",
        en: "Kinjofuto · 5 min walk",
        ja: "金城ふ頭駅 徒歩約 5 分"
      },
      lockers: {
        zh: "52 個（2F）・IC 專用",
        en: "52 lockers (2F) · IC cards",
        ja: "52 個（2F）・電子マネー"
      }
    },
    // 場館列表（venue/）照國家→地區分組；代碼的名稱和排列順序在 shared/venue-copy.js 的 countries
    country: "JP", region: "chubu",
    updated: "2026-12-13",
    research: "research/venue/port-messe-nagoya.json",
    example: "BW2 8 20",                                  // 選座位欄的範例座號
    disclaimer: "依官方設施資料（展示面積 210×96m、天井高 20m・垂壁 13m、可動階段席 12 基 5,848 席）與官方座位表建模；可動階段席每排升高與踏深為推估，僅供參考。",

    // 沒有固定席；可動階段席各區精確座數依官方 portmesse01-kadoukaidan.pdf 校正
    official: {
      totalFixed: 0,
      retractable: { BE1: 646, BE2: 646, BE3: 918, BW1: 646, BW2: 646, BW3: 918, BN1: 1428 },
      totalRetractable: 5848
    },

    floor: { w: 96, d: 210, chamfer: 0 },
    shell: {
      kind: "hall",
      walls: { x: 48, z: 105 },
      plan: { shape: "rect" },
      roof: { y0: 20, k: 0, profile: "flat" },            // 平屋頂：トラス下 20m
      dropWalls: { z: [-35, 0, 35], y: 13 },              // 展示ホールの間的垂壁，下緣 13m
      // 20m 是桁架下緣：桁架從 20m 往上長（到 22.4m）；數量、方向、深度沒有來源
      structure: { type: "trusses", axis: "x", count: 16, depth: 2.4, side: "above" },
      finish: { roof: "steel", wall: "neutral" },
      estimated: ["structure.count", "structure.depth", "structure.axis", "finish.roof"]
    },
    levels: { "1F": { y: 0 } },
    // 可動階段席椅色（Kotobuki Seating LIMS 納入事例）：黑色椅身搭配銀色座號牌；坐進座位才用，俯瞰維持樓層色
    seatColors: { rules: [{ colors: ["#242830"] }] },
    blocks: [
      side(1, "E", "C", -12.5), side(2, "E", "B", 22.8), side(3, "E", "A", 61.8),
      side(1, "W", "C", -12.5), side(2, "W", "B", 22.8), side(3, "W", "A", 61.8),
      back
    ],
    // 入口：西側コンコース長邊（+x）的 5 處展示ホール出入口（依官方平面圖方位推估，無官方編號）
    gates: [
      { id: "D", level: "1F", at: [46.5, -55], approx: true },
      { id: "C", level: "1F", at: [46.5, -17], approx: true },
      { id: "B", level: "1F", at: [46.5, 18], approx: true },
      { id: "A1", level: "1F", at: [46.5, 55], approx: true },
      { id: "A2", level: "1F", at: [46.5, 92], approx: true }
    ]
  };
});
