// ポートメッセなごや 新第1展示館的場館資料：3D 場館頁（venue/port-messe-nagoya/）用 shared/venue.js 從這裡算出每個座位的位置。
// 格式跟 venues/ariake-arena.js 一樣（開頭有說明）。這是展覽館：地板全平、沒有固定看台，只有可以搬來搬去的可動階段席。
//
// 座標：原點在展示館地板正中央、高度 0；+y 往上；長邊是 z（210m）、短邊是 x（96m）；單位公尺。
//   -z 是展示ホールD 那端（東）、+z 是展示ホールA 那端（西）；面向 -z 時右手邊（+x）是南邊的コンコース（入口那側）。
//   展示ホール D、C、B、A 從 -z 往 +z 排：D 70m、C 35m、B 35m、A 70m，中間是可動間仕切壁。
// 每個數字的出處寫在 research/venue/port-messe-nagoya.json。
//   官方（新第1展示館・コンベンション施設パンフレット，2021-04 時點）：全面 20,160㎡（210m×96m）、ホールA・D 70m×96m、B・C 35m×96m、
//     天井高 20m（トラス下）・13m（垂壁部分）、可動階段席 5,848 席、各ホール出入口（コンコース側）
//   可動階段席的位置、排數、每排席數照パンフレットの「可動階段席を配置した場合」平面圖量（A 西端 6 組、A・B・C 南北兩側各 1 組，
//     每組 17 排；每排席數從寬度推、總數剛好 5,848）；區名照粉絲心得的票面（ブリージア W1–3、E1–3、N1）
(function (root, factory) {
  if (typeof module === "object" && module.exports) module.exports = factory();
  else (root.ADO_VENUES = root.ADO_VENUES || {})["port-messe-nagoya"] = factory();
})(typeof globalThis !== "undefined" ? globalThis : this, function () {
  // 可動階段席（演唱會票面叫「ブリージア」）：照官方パンフレット 1F 平面圖「可動階段席を配置した場合」量
  //   每組都是 17 排（深約 16.5m，每排約 0.97m）；5,848 ÷ 17 = 344，剛好整除，所以每排都排滿
  //   每排座位數從各組寬度推（座寬約 0.52m、走道約 1.35m）：A 側 32m 寬 → 52 席（6｜13｜14｜13｜6）、
  //   B／C 側 23.4m → 36 席（6｜12｜12｜6）、A 西端每組 8.6m → 16 席；2×52 + 4×36 + 6×16 = 344
  //   升高每排 0.45m 是推估
  const R = { kind: "retractable", pitch: 0.52, aisleW: 1.35 };
  const bands = [{ rows: [1, 17], d0: 0, dd: 0.97, y0: 0.45, dy: 0.45 }];
  // 區名照粉絲心得（票面）：W＝上手（面向舞台右手邊，+x 南側）、E＝下手（-x 北側）、N＝後方；
  //   區代號前面加 B（BW1），因為地板也有 E1–E3。1 號在展示ホールC（離舞台最近，推估）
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
      parts: [{ ...R, c: [x, z], dir: s === "E" ? [0, 1] : [0, -1], slots: [1, big ? 52 : 36],
        aisleAfter: big ? [6, 19, 33, 46] : [6, 18, 30], bands }]
    };
  };
  // 展示ホールA 西端（+z）的 6 組合成一區 N1，面向舞台那端（-z）；每組寬約 8.6m、16 席，組跟組之間約 0.9m
  const back = {
    id: "BN1", level: "1F", label: label("N1", { zh: "後方", en: "back", ja: "後方" }, "A"),
    parts: [0, 1, 2, 3, 4, 5].map(i => ({ ...R, c: [-23.75 + i * 9.5, 87.6], dir: [1, 0], slots: [1 + i * 16, 16 + i * 16], bands }))
  };

  return {
    id: "port-messe-nagoya",
    name: { zh: "Port Messe 名古屋 第1展示館", en: "Port Messe Nagoya Hall 1", ja: "ポートメッセなごや 第1展示館" },
    short: { zh: "Port Messe 名古屋", en: "Port Messe Nagoya", ja: "ポートメッセなごや" },   // 3D 頁左上座位卡用（窄）
    city: { zh: "名古屋", en: "Nagoya", ja: "名古屋" },
    // 場館列表（venue/）照國家→地區分組；代碼的名稱和排列順序在 shared/venue-copy.js 的 countries
    country: "JP", region: "chubu",
    updated: "2026-12-10",
    research: "research/venue/port-messe-nagoya.json",
    example: "BW2 8 20",                                  // 選座位欄的範例座號
    disclaimer: "依官方設施資料（展示面積 210×96m、天井高 20m・垂壁 13m、可動階段席 5,848 席）與官方平面圖建模；可動階段席的排數照平面圖、每排座位數從寬度推算，區名照粉絲心得，僅供參考。",

    // 沒有固定席；可動階段席只有總數
    official: { totalFixed: 0, totalRetractable: 5848 },

    floor: { w: 96, d: 210, chamfer: 0 },
    shell: {
      walls: { x: 48, z: 105 },
      roof: { y0: 20, k: 0 },                             // 平屋頂：トラス下 20m
      dropWalls: { z: [-35, 0, 35], y: 13 }               // 展示ホールの間的垂壁，下緣 13m
    },
    levels: { "1F": { y: 0 } },
    blocks: [
      side(1, "E", "C", -12.5), side(2, "E", "B", 22.8), side(3, "E", "A", 61.8),
      side(1, "W", "C", -12.5), side(2, "W", "B", 22.8), side(3, "W", "A", 61.8),
      back
    ],
    // 入口：官方只寫「各ホール出入口（コンコース側）」（南邊 +x 那側），沒有編號，先不放
    gates: []
  };
});
