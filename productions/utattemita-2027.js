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
        // 地板比有明小：左右夾在 S／W 可動席中間（±14m 內），往後排到 T／V 可動席前面為止
        floor: {
          rows: ["A", "B", "C"], cols: [14, 20, 14], rowsPer: 11,
          z0: 18, dd: 0.9, pitch: 0.5, colAisle: 2, crossAisle: 2
        },
        // 票種：這個場館的看台分 1F（1–9 排、可動席）和 2F（10–24 排）
        tickets: {
          S: { floor: ["B", "C"], stand: ["*:1-9"] },
          A: { stand: ["*:10-24"] }
        }
      },
      "port-messe-nagoya": {
        // 展覽館（平地場館）：舞台靠展示ホールD 的東牆，用 D＋C（舞台框 0–105m），C 和 B 之間關上可動間仕切壁（推測；
        // 粉絲心得有只用展示ホールA 的公演，也有用好幾廳的，這次用幾廳不知道。用到 B 的話 B 的看台離籠子超過 110m、跟地板中間空一大塊，不像真的配置）
        partition: 105,
        // 可動階段席：C 兩側的 N、R 當側面看台（在地板後段旁邊）；其他在隔間牆後面，收起來
        retract: { P: 0, S: 0, Q: 0, T: 0, G: 0, H: 0, J: 0, K: 0, L: 0, M: 0 },
        behind: [],
        // 地板：區名「排的字母＋列的數字」，一排 10 區（粉絲心得裡有 C9、「5、6 區是中間」這種說法），夾在兩側看台中間（±28m 內）
        floor: {
          rows: ["A", "B", "C", "D", "E"], cols: [9, 9, 9, 9, 9, 9, 9, 9, 9, 9], rowsPer: 15,
          z0: 18, dd: 0.9, pitch: 0.5, colAisle: 1.2, crossAisle: 2
        },
        // 票種：沒有固定看台；S 席到地板中段為止，A 席是地板最後面和側面看台
        tickets: {
          S: { floor: ["B", "C", "D"], stand: [] },
          A: { floor: ["E"], stand: ["*"] }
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
