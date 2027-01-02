// 有明アリーナ（東京）的場館資料：3D 場館頁（venue/ariake-arena/）用 shared/venue.js 從這裡算出每個座位的位置。
// 只放建築本身（地板、看台、座位排號、入口）；舞台、籠子、螢幕、票種分區放在 productions/，每個巡演一份。
//
// 座標：原點在地板正中央、高度 0；+y 往上；舞台那端（A／E 側，北）是 -z；面向舞台時右手邊（D／H 側，東）是 +x；單位公尺。
// 每個數字的出處寫在 research/venue/ariake-arena.json。標「推估」的是從平面圖量的或為了對上官方座位數排的，不是官方數字。
//
// 看台怎麼寫（shared/venue.js 的 buildSeats 讀這個格式）：
//   一區（block）由幾段（parts）組成。一段＝一條直線上的座位：
//     c        第一排中心點 [x, z]
//     dir      座號變大的方向 [x, z]（單位向量）；排往外長的方向自動取「離場館中心較遠」的那一邊
//     slots    座號範圍 [起, 迄]；每個座號在排上有固定的位置（pitch 公尺一個，aisleAfter 的座號後面多一條 aisleW 寬的走道）
//     bands    一組連續的排：rows [起, 迄]、d0 第一排離 c 多遠、dd 每排多深、y0 第一排地板高、dy 每排升多高
//              seats 這些排有哪些座號（預設 slots 全部）；rowSeats 個別排的例外
//     skip     沒有座位的地方（出入口、輪椅區、機房）：rows、seats、why
//   like + rot180：跟另一區一樣，整個轉 180 度（有明的看台是點對稱的）
//   外殼（shell，屋頂高度由 shared/venue.js 的 roofY 算）：
//     walls    外框半寬 { x, z }（平面圖、鏡頭、檢查用）；plan 外牆平面：rect、circle（r、center）、track
//     roof     profile：flat 平頂 y0；paraboloid y0 + k·d²；cap 球冠（中心 y0、離中心 edgeR 處 edgeY，k 只留給還沒改用 roofY 的舊畫法）；open 露天
//     structure 屋頂構造；canopy 看台棚頂；finish 表面材質；estimated 沒有來源、推估的欄位路徑
//   kind：fixed 固定席；retractable 可動席（2F 1–12 排，舞台製作可以決定收起來）
(function (root, factory) {
  if (typeof module === "object" && module.exports) module.exports = factory();
  else (root.ADO_VENUES = root.ADO_VENUES || {})["ariake-arena"] = factory();
})(typeof globalThis !== "undefined" ? globalThis : this, function () {
  // 2F 長邊（B、D）固定席：座號 1–140，九段，段與段之間是走道（貼合 76m 地板切角內緣 z = ±34.7m）
  const LONG_2F = { slots: [1, 140], pitch: 0.45, aisleAfter: [14, 30, 46, 62, 78, 94, 110, 126], aisleW: 0.85 };
  // 2F 長邊 13–14 排（最前面靠地板的一條）：大多是輪椅席／附加設施席，一般座位只有 17–30、111–124 號
  const FRONT_2F = { rows: [13, 14], d0: 0, dd: 0.85, y0: 5.5, dy: 0.3, seats: [[17, 30], [111, 124]] };
  // 2F 長邊的出入口（B 區 2、3 號口；D 區 8、9 號口）切掉的座位（推估）
  const VOM_2F = [{ rows: [16, 19], seats: [36, 41], why: "出入口" }, { rows: [16, 19], seats: [100, 105], why: "出入口" }];
  // 2F 長邊可動席：1–12 排，每排 80 席（座號 31–110，推估）
  const RETRACT_LONG = {
    kind: "retractable", slots: [31, 110], pitch: 0.475, aisleAfter: [46, 62, 78, 94], aisleW: 1.2,
    bands: [{ rows: [1, 12], d0: 0, dd: 0.875, y0: 0.3, dy: 0.4 }]
  };

  return {
    id: "ariake-arena",
    name: { zh: "有明競技場", en: "Ariake Arena", ja: "有明アリーナ" },
    city: { zh: "東京", en: "Tokyo", ja: "東京" },
    // 列表頁主視覺與場館資訊卡共用的單一來源（容量／最近車站／置物櫃）
    info: {
      chip: { zh: "有明", en: "Ariake", ja: "有明" },
      kicker: "TOKYO · ARIAKE",
      capacity: { zh: "約 15,000", en: "~15,000", ja: "約 15,000" },
      station: {
        zh: "有明テニスの森 步行約 8 分",
        en: "Ariake-Tennis-no-Mori · 8 min walk",
        ja: "有明テニスの森駅 徒歩約 8 分"
      },
      lockers: {
        zh: "145 個・大型少・無 cloak",
        en: "145 lockers · few large · no cloak",
        ja: "145 個・大型少・クロークなし"
      }
    },
    // 場館列表（venue/）照國家→地區分組；代碼的名稱和排列順序在 shared/venue-copy.js 的 countries
    country: "JP", region: "kanto",
    updated: "2026-12-31",
    research: "research/venue/ariake-arena.json",
    disclaimer: "依官方設施資料（主場館 76×54m、高約 23m、各區座位數）、官方平面圖與公開座位表建模，排的深度、高度和各排座號分佈有推估，僅供參考。",

    // 官方座位數（施設利用に関するご案内 2024-05）：check 會比對每一區產生出來的座位數
    official: {
      fixed: { A: 88, B: 1184, C: 88, D: 1374, E: 2236, G: 2172, F: 2045, H: 2045 },
      retractable: { A: 504, B: 960, C: 504, D: 960 },
      totalFixed: 11232,
      totalRetractable: 2928,
      max: 15000
    },

    floor: { w: 54, d: 76, chamfer: 4.2 },
    shell: {
      kind: "arena",
      walls: { x: 57, z: 62 },
      plan: { shape: "rect" },
      // 內凹屋頂：中間最低（約 23m，官方「高さ」），往外慢慢升高（曲率推估：角落不超過軒高約 30m）
      roof: { y0: 23, k: 0.00098, profile: "paraboloid" },
      // 東西向主桁架 22 連（官方，最大深約 9m）；depth 是畫面用的推估深度
      structure: { type: "trusses", axis: "x", count: 22, depth: 3.5, side: "above" },
      finish: { roof: "timber-louver", wall: "neutral" },         // 國產杉木百葉天花（官方）
      estimated: ["roof.k", "structure.spacing", "structure.depth", "finish.louverColor"]
    },

    levels: {
      "2F": { y: 5.5 },
      "3F": { y: 11.0 },
      "4F": { y: 15.4 }
    },
    // 看台椅色（場內照片）：沉穩深藍／石板藍灰細微拼色；坐進座位才用，俯瞰維持樓層色
    seatColors: { rules: [{ colors: ["#2b4570", "#365685", "#48607a"], patch: [3, 5] }] },

    blocks: [
      {
        id: "A", level: "2F", label: { zh: "2F A 區", en: "2F Block A", ja: "2階 Aブロック" },
        mapLabel: [0, -32], // 固定席在 3F E 區正下方，座位圖上把區名放在可動席上
        parts: [
          // 舞台那端的短邊：只有 13–14 排，座號 1–84 排一整條，一般座位只有 8–21、35–50、64–77（其他是輪椅席／附加設施席）
          {
            c: [0, -38.6], dir: [-1, 0], slots: [1, 84], pitch: 0.62,
            bands: [{ rows: [13, 14], d0: 0, dd: 0.85, y0: 5.5, dy: 0.3, seats: [[8, 21], [35, 50], [64, 77]] }]
          },
          {
            kind: "retractable", c: [0, -27.2], dir: [-1, 0], slots: [22, 63], pitch: 0.55, aisleAfter: [42], aisleW: 3.5,
            bands: [{ rows: [1, 12], d0: 0, dd: 0.875, y0: 0.3, dy: 0.4 }]
          }
        ]
      },
      {
        id: "B", level: "2F", label: { zh: "2F B 區", en: "2F Block B", ja: "2階 Bブロック" },
        parts: [
          {
            c: [-27.6, 0], dir: [0, 1], ...LONG_2F,
            bands: [
              FRONT_2F,
              // 15 排只有部分座位（推估：為了對上官方 1,184 席）
              { rows: [15, 23], d0: 3.4, dd: 0.85, y0: 6.4, dy: 0.41, rowSeats: { 15: [[15, 30], [47, 58], [83, 94], [111, 126]] } }
            ],
            skip: VOM_2F
          },
          { c: [-16.1, 0], dir: [0, 1], ...RETRACT_LONG }
        ]
      },
      { id: "C", level: "2F", label: { zh: "2F C 區", en: "2F Block C", ja: "2階 Cブロック" }, like: "A", rot180: true },
      {
        id: "D", level: "2F", label: { zh: "2F D 區", en: "2F Block D", ja: "2階 Dブロック" },
        parts: [
          {
            c: [27.6, 0], dir: [0, -1], ...LONG_2F,
            bands: [
              FRONT_2F,
              // D 區比 B 區多 24–26 排，只在 31–62、79–110 號（公開座位表）；26 排兩端各少一席是推估
              {
                rows: [15, 26], d0: 3.4, dd: 0.85, y0: 6.4, dy: 0.41, seats: [[1, 140]],
                rowSeats: {
                  15: [[15, 30], [47, 58], [83, 94], [111, 126]],
                  24: [[31, 62], [79, 110]], 25: [[31, 62], [79, 110]], 26: [[32, 62], [79, 109]]
                }
              }
            ],
            skip: VOM_2F
          },
          { c: [16.1, 0], dir: [0, -1], ...RETRACT_LONG }
        ]
      },
      {
        id: "E", level: "3F", label: { zh: "3F E 區", en: "3F Block E", ja: "3階 Eブロック" },
        parts: [
          {
            // 舞台那端的短邊，3F。前段 1–5 排，橫走道後 6–22 排；12 排起左右沿 45° 梯形外擴至 ±36.9m 貼齊四角斜線（對照官方 riyoannai.pdf p.11）
            c: [0, -38.6], dir: [-1, 0], slots: [1, 122], pitch: 0.54, aisleAfter: [9, 25, 41, 57, 73, 89, 105], aisleW: 1.2, mapWedge: true,
            bands: [
              { rows: [1, 5], d0: 0, dd: 0.88, y0: 11.0, dy: 0.5, seats: [[11, 112]] },
              {
                rows: [6, 22], d0: 7.6, dd: 0.86, y0: 14.2, dy: 0.5, seats: [[8, 114]],
                rowSeats: {
                  6: [[26, 41], [58, 73], [90, 105]],
                  12: [[7, 116]], 13: [[6, 117]], 14: [[5, 118]], 15: [[4, 119]], 16: [[3, 120]], 17: [[2, 121]],
                  18: [[1, 122]], 19: [[1, 122]], 20: [[1, 122]], 21: [[1, 122]],
                  22: [[28, 94]] // 置中收邊（對上官方 2,236 席）
                }
              }
            ],
            skip: [
              { rows: [4, 5], seats: [33, 34], why: "輪椅席" },
              { rows: [4, 5], seats: [65, 66], why: "輪椅席" },
              { rows: [4, 5], seats: [97, 98], why: "輪椅席" },
              { rows: [6, 11], seats: [31, 35], why: "出入口 22" },
              { rows: [6, 11], seats: [63, 67], why: "出入口 23" },
              { rows: [6, 11], seats: [95, 99], why: "出入口 24" }
            ]
          }
        ]
      },
      {
        id: "G", level: "3F", label: { zh: "3F G 區", en: "3F Block G", ja: "3階 Gブロック" }, like: "E", rot180: true,
        // 舞台正對面的 3F，後排中間有追蹤燈室（PINSPOT），比 E 少 64 席（推估位置）
        skip: [{ rows: [18, 21], seats: [54, 69], why: "追蹤燈室" }]
      },
      {
        id: "F", level: "4F", label: { zh: "4F F 區", en: "4F Block F", ja: "4階 Fブロック" },
        parts: [
          {
            // 西側長邊：下段 1–3 排、上段 6–14 排（官方叫「5F」），直段收在 z = ±38.4m 對齊地板與 45° 斜角轉折（riyoannai.pdf p.12）
            c: [-41.5, 0], dir: [0, 1], slots: [31, 182], pitch: 0.455,
            aisleAfter: [38, 54, 70, 86, 102, 118, 134, 150, 166], aisleW: 0.9,
            bands: [
              { rows: [1, 3], d0: 0, dd: 0.9, y0: 15.4, dy: 0.5, seats: [[39, 182]] },
              { rows: [6, 14], d0: 5.1, dd: 0.9, y0: 18.6, dy: 0.5 }
            ],
            skip: [
              { rows: [6, 9], seats: [60, 65], why: "出入口 28" },
              { rows: [6, 9], seats: [140, 145], why: "出入口 29" }
            ]
          },
          {
            // 西北角（舞台那側）的 45° 大斜段：1–30 號，由 F 主看台北端直連 E 區外擴側緣
            c: [-40.4, -45.8], dir: [-0.7071, 0.7071], slots: [1, 30], pitch: 0.5, aisleAfter: [15], aisleW: 1.2,
            bands: [{ rows: [7, 14], d0: 0, dd: 0.9, y0: 19.1, dy: 0.5 }]
          },
          {
            // 西南角的 45° 小斜段：183–191 號，緊接 F 主看台南端並由建築斜角平台／調整室延展至 G 區側緣（全 6 排 r9..r14 與主看台 100% 密合銜接）
            c: [-46.8, 41.8], dir: [0.7071, 0.7071], slots: [183, 191], pitch: 0.5,
            bands: [{ rows: [9, 14], d0: 0, dd: 0.9, y0: 20.1, dy: 0.5 }],
            skip: [{ rows: [14, 14], seats: [191, 191], why: "推估：為了對上官方 2,045 席" }]
          }
        ]
      },
      { id: "H", level: "4F", label: { zh: "4F H 區", en: "4F Block H", ja: "4階 Hブロック" }, like: "F", rot180: true }
    ],

    // 入口：2F 的位置是照公開座位表的相對位置推估；3F、4F 先只記樓層和區
    gates: [
      { id: "1", level: "2F", at: [-30, -44], approx: true },
      { id: "2", level: "2F", at: [-44, -15], approx: true },
      { id: "3", level: "2F", at: [-44, 15], approx: true },
      { id: "4", level: "2F", at: [-30, 44], approx: true },
      { id: "5", level: "1F", note: "アリーナ" },
      { id: "6", level: "1F", note: "アリーナ" },
      { id: "7", level: "2F", at: [30, 44], approx: true },
      { id: "8", level: "2F", at: [44, 15], approx: true },
      { id: "9", level: "2F", at: [44, -15], approx: true },
      { id: "10", level: "2F", at: [30, -44], approx: true },
      { range: [11, 27], level: "3F" },
      { range: [28, 30], level: "4F", block: "F" },
      { range: [31, 33], level: "4F", block: "H" }
    ]
  };
});
