// ポートメッセなごや 新第1展示館的場館資料：3D 場館頁（venue/port-messe-nagoya/）用 shared/venue.js 從這裡算出每個座位的位置。
// 格式跟 venues/ariake-arena.js 一樣（開頭有說明）。這是展覽館：地板全平、沒有固定看台，只有可以搬來搬去的可動階段席。
//
// 座標：原點在展示館地板正中央、高度 0；+y 往上；長邊是 z（210m）、短邊是 x（96m）；單位公尺。
//   -z 是展示ホールD 那端（東）、+z 是展示ホールA 那端（西）；面向 -z 時右手邊（+x）是南邊的コンコース（入口那側）。
//   展示ホール D、C、B、A 從 -z 往 +z 排：D 70m、C 35m、B 35m、A 70m，中間是可動間仕切壁。
// 每個數字的出處寫在 research/venue/port-messe-nagoya.json。
//   官方（新第1展示館・コンベンション施設パンフレット，2021-04 時點）：全面 20,160㎡（210m×96m）、ホールA・D 70m×96m、B・C 35m×96m、
//     天井高 20m（トラス下）・13m（垂壁部分）、可動階段席 5,848 席、各ホール出入口（コンコース側）
//   **推估**：可動階段席的位置照パンフレットの「可動階段席を配置した場合」平面圖量（A 西端 6 組、A・B・C 南北兩側各 1 組）；
//     每組幾排、每排幾席官方沒公布，照圖上的大小排、再調到總數剛好 5,848；區名（G–T）是這裡自己取的，不是官方的
(function (root, factory) {
  if (typeof module === "object" && module.exports) module.exports = factory();
  else (root.ADO_VENUES = root.ADO_VENUES || {})["port-messe-nagoya"] = factory();
})(typeof globalThis !== "undefined" ? globalThis : this, function () {
  // 可動階段席：15 排、每排深 0.9m、升 0.45m；第一排比後面少幾席（推估，為了對上總數）
  const R = { kind: "retractable", pitch: 0.5 };
  const bands = first => [
    { rows: [1, 1], d0: 0, dd: 0.9, y0: 0.45, dy: 0.45, seats: [first] },
    { rows: [2, 15], d0: 0.9, dd: 0.9, y0: 0.9, dy: 0.45 }
  ];
  const label = (id, side, hall) => ({
    zh: `${{ L: "左側", R: "右側", B: "後方" }[side]}看台 ${id}（展示ホール${hall}）`,
    en: `${{ L: "Left", R: "Right", B: "Back" }[side]} stand ${id} (Hall ${hall})`,
    ja: `${{ L: "左", R: "右", B: "後方" }[side]}スタンド ${id}（展示ホール${hall}）`
  });
  // 長邊的看台（面向舞台時左邊是北 -x、右邊是南 +x），面向場中間；z 是這組的中心，從圖上量
  //   A：寬約 31.5m → 3 段各 18 席；B、C：寬約 23.4m → 2 段各 22 席
  const side = (id, s, hall, z) => {
    const big = hall === "A", x = s === "L" ? -30.8 : 31;
    return {
      id, level: "1F", label: label(id, s, hall),
      parts: [{ ...R, c: [x, z], dir: s === "L" ? [0, 1] : [0, -1], slots: [1, big ? 54 : 44],
        aisleAfter: big ? [18, 36] : [22], aisleW: 1.2, bands: bands(big ? [3, 52] : [2, 42]) }]
    };
  };
  // 展示ホールA 西端（+z）的 6 組，面向舞台那端（-z）；每組寬約 9.5m、18 席
  const back = ["G", "H", "J", "K", "L", "M"].map((id, i) => ({
    id, level: "1F", label: label(id, "B", "A"),
    parts: [{ ...R, c: [-23.75 + i * 9.5, 87.6], dir: [1, 0], slots: [1, 18], bands: bands([2, 17]) }]
  }));

  return {
    id: "port-messe-nagoya",
    name: { zh: "Port Messe 名古屋 第1展示館", en: "Port Messe Nagoya Hall 1", ja: "ポートメッセなごや 第1展示館" },
    short: { zh: "Port Messe 名古屋", en: "Port Messe Nagoya", ja: "ポートメッセなごや" },   // 3D 頁左上座位卡用（窄）
    city: { zh: "名古屋", en: "Nagoya", ja: "名古屋" },
    updated: "2026-12-10",
    research: "research/venue/port-messe-nagoya.json",
    example: "N 8 20",                                    // 選座位欄的範例座號
    disclaimer: "依官方設施資料（展示面積 210×96m、天井高 20m・垂壁 13m、可動階段席 5,848 席）建模；可動階段席的位置照官方平面圖量，每組排數、座位數與區名是推估，僅供參考。",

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
      side("N", "L", "C", -12.5), side("P", "L", "B", 22.8), side("Q", "L", "A", 61.8),
      side("R", "R", "C", -12.5), side("S", "R", "B", 22.8), side("T", "R", "A", 61.8),
      ...back
    ],
    // 入口：官方只寫「各ホール出入口（コンコース側）」（南邊 +x 那側），沒有編號，先不放
    gates: []
  };
});
