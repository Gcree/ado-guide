// 「Adoの歌ってみたツアー2027」的舞台製作：舞台、籠子、螢幕、地板座位、票種分區。3D 場館頁（venue/<場館>/）讀這份。
// 場館本身（看台、座位、入口）在 venues/<id>.js；同一個巡演的舞台搬到別的場館時，只要在 venues 底下加那個場館的設定。
//
// 全部是推測（status: "predicted"）：官方沒公布舞台配置、籠子尺寸、地板分區和票種位置。
// 依據寫在 research/production/utattemita-2027.json；有人貼出實際座位圖或票面，再改成 "confirmed" 並寫上來源。
//
// 座標（舞台框）：原點在「舞台那端地板邊緣」的正中間，+z 往觀眾那邊，+x 是面向舞台時的右手邊，+y 往上，單位公尺。
//   換成場館座標：z_場館 = -地板深/2 + z（shared/venue.js 的 toVenue 會換）
(function (root, factory) {
  if (typeof module === "object" && module.exports) module.exports = factory();
  else (root.ADO_PRODUCTIONS = root.ADO_PRODUCTIONS || {})["utattemita-2027"] = factory();
})(typeof globalThis !== "undefined" ? globalThis : this, function () {
  // 名古屋的可動階段席（ブリージア）：演唱會的擺法跟官方平面圖不一樣，照粉絲心得的區名和位置自己擺（場館座標，-z 是舞台那端）
  //   每排深 0.9m、升 0.45m；W＝上手（面向舞台右手邊 +x）、E＝下手（-x），1 號區最靠舞台（推測）；N1 在地板正後方面向舞台
  //   區代號前面加 B（BE1、BW2、BN1）：地板也有 E1–E3，票面寫「ブリージア E1」
  const breezia = (id, c, dir, slots, rows, aisleAfter) => ({
    id: "B" + id, level: "1F",
    label: { zh: `ブリージア ${id} 看台`, en: `Breezia ${id}`, ja: `ブリージア${id}` },
    parts: [{ kind: "retractable", pitch: 0.5, c, dir, slots: [1, slots], aisleAfter, aisleW: 1.2,
      bands: [{ rows: [1, rows], d0: 0, dd: 0.9, y0: 0.45, dy: 0.45 }] }]
  });
  const side = (id, x, z) => breezia(id, [x, z], x < 0 ? [0, 1] : [0, -1], 40, 16, [20]);

  return {
    id: "utattemita-2027",
    name: { zh: "Adoの歌ってみたツアー2027", en: "Ado's Utattemita Tour 2027", ja: "Adoの歌ってみたツアー2027" },
    status: "predicted",
    research: "research/production/utattemita-2027.json",

    // end stage：舞台靠一端，深 14m（地板邊緣往內退 1.5m 開始），高 1.5m
    stage: { kind: "end", w: 34, d: 14, h: 1.5, setback: 1.5 },

    // 籠子（docs/venue3d-plan.md 3.2 的參數）。形狀沒有可靠資料，之後照官方 Live 截圖調
    cage: { w: 3.2, d: 3.2, h: 3.6, bars: 18, bar: 0.05, roof: "flat", at: [0, 1.5, 9.5] },

    // 螢幕：at 是螢幕中心。主螢幕 P1 先放靜態的手燈色畫面，P2 改放 MV／Live 影片
    screens: [
      { id: "main", w: 20, h: 11.25, at: [0, 7, 1], feed: "penlight" },
      { id: "left", w: 6, h: 10.7, at: [-21, 7, 3], feed: "cam" },
      { id: "right", w: 6, h: 10.7, at: [21, 7, 3], feed: "cam" }
    ],

    // 每個場館的配置
    venues: {
      "ariake-arena": {
        // 官方 end stage 配置範例（約 13,000 人、地板約 4,000 席）＝ 2F 可動席全收、地板排滿；照這個推測
        retract: { A: 0, B: 0, C: 0, D: 0 },
        // 舞台後方的區：可能不賣，或改成注釈付き席（公告裡沒有注釈付き席）
        behind: ["A", "E"],
        // 地板座位：區名是「排的字母＋列的數字」（A1 在最前排、面向舞台最左邊），每區 13 排
        //   rows 區的字母（從舞台往後）、cols 每列每排幾席（從左到右）、z0 第一排離舞台框原點多遠
        floor: {
          rows: ["A", "B", "C", "D"], cols: [24, 30, 24], rowsPer: 13,
          z0: 18, dd: 0.9, pitch: 0.5, colAisle: 2.5, crossAisle: 2
        }
      },
      "asue-arena-osaka": {
        // 舞台放在 N 那端（座位表上地板座位往 E 那端排、N 那端空著）。
        // 可動席 S–Z 全部收起：場館官網 2026-03-19 公告「メインアリーナ可動席の使用中止」（安全確認、設備故障，暫停到另行公告）；
        // 恢復使用的話，至少 Y（舞台底下）、Z／X（撞到舞台邊）還是收著
        retract: { S: 0, T: 0, U: 0, V: 0, W: 0, X: 0, Y: 0, Z: 0 },
        behind: ["M", "N", "P"],
        // 側螢幕：地板比有明窄 10m，照預設位置（±21m、跟主螢幕齊）會插進 P／M 看台，改放到舞台兩翼前段（推測）
        screens: { left: { at: [-17, 7, 7] }, right: { at: [17, 7, 7] } },
        // 地板：可動席不用，地板排滿到兩側看台前面、往後排到 E 端看台前面（粉絲整理：アリーナ縦 4 ブロック、横 7〜8 ブロック、
        //   縦 60 列前後・横 80〜90 番、後排約 53 列；有「アリーナ 35 列 84 番」的票）。4 × 7 區、每區 13 排（共 52 排）、每排 82 席；
        //   地板四角是圓的，後排角落的區照地板範圍裁掉（fit）
        floor: {
          rows: ["A", "B", "C", "D"], cols: [11, 12, 12, 12, 12, 12, 11], rowsPer: 13,
          z0: 18, dd: 0.9, pitch: 0.48, colAisle: 1, crossAisle: 2, fit: 1
        },
        // 票種：這個場館的看台分 1F（1–9 排、可動席）和 2F（10–24 排）
        tickets: {
          S: { floor: ["B", "C", "D"], stand: ["*:1-9"] },
          A: { stand: ["*:10-24"] }
        }
      },
      "port-messe-nagoya": {
        // 展覽館（平地場館）：舞台靠展示ホールD 的東牆。演唱會一般約 15,000 人（アリーナ約 9,200＋ブリージア約 5,800，粉絲整理），
        // 地板＋三面ブリージア排到展示ホールB 為止，B 和 A 之間關上可動間仕切壁（推測；用幾廳官方沒寫，排完剛好落在 B 裡）
        partition: 140,
        // 地板：區名「列的字母＋號碼」，A–H × 1–11（粉絲心得：A〜H ブロック、1〜11、1 ブロック 10 列が多い），每排 9 席
        floor: {
          rows: ["A", "B", "C", "D", "E", "F", "G", "H"], cols: [9, 9, 9, 9, 9, 9, 9, 9, 9, 9, 9], rowsPer: 10,
          z0: 18, dd: 0.9, pitch: 0.5, colAisle: 1.2, crossAisle: 2
        },
        // ブリージア（可動階段席）：W1–3、E1–3 在地板兩側、N1 在地板後方（粉絲心得的區名，最多 7 區；代號是 BW1…，見上面）；
        //   兩側每區 16 排（有 E1 16 列）× 40 席（有 E2 32 番），N1 17 排（有 N 17 列）× 112 席；共 5,744 席，場館有 5,848 席
        stands: [
          side("E1", -30.5, -59.65), side("E2", -30.5, -36.95), side("E3", -30.5, -14.25),
          side("W1", 30.5, -59.65), side("W2", 30.5, -36.95), side("W3", 30.5, -14.25),
          breezia("N1", [0, 1.6], [1, 0], 112, 17, [28, 56, 84])
        ],
        behind: [],
        // 票種：沒有固定看台；S 席到地板中段為止，A 席是地板後段和ブリージア
        tickets: {
          S: { floor: ["B", "C", "D", "E"], stand: [] },
          A: { floor: ["F", "G", "H"], stand: ["*"] }
        }
      }
    },

    // 票種（官方公告 2026-10-19）→ 可能的位置。zones：stand 是看台的區、floor 是地板區的字母
    // 各票種都有「着席指定席」（全程坐著）的版本，位置一樣不知道
    tickets: [
      { id: "VIP", name: { zh: "VIP 席", en: "VIP", ja: "VIP席" }, price: 20000, floor: ["A"], status: "predicted" },
      { id: "S", name: { zh: "S 席", en: "S", ja: "S席" }, price: 15000, floor: ["B", "C", "D"], stand: ["B", "C", "D"], status: "predicted" },
      { id: "A", name: { zh: "A 席", en: "A", ja: "A席" }, price: 10000, stand: ["F", "G", "H"], status: "predicted" }
    ]
  };
});
