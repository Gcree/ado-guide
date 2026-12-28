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
    //   舞台分三層（照 Ado 林口 2025 Hibana 的擺法，使用者說 Ado 的舞台基本上都有中間層）：最下面舞台底（樂團）、
    //   後段疊一層比籠子寬的 LED 平台（riser）、籠子站在平台上。K-Arena（2024「モナ・リザの横顔」千秋楽）也是箱子從舞台中央升上來。
    //   平台寬 18m、深 5m、高 3.5m 是推估
    stage: { kind: "end", w: 34, d: 14, h: 1.5, setback: 1.5, riser: { w: 18, d: 5, h: 3.5, z: 0 } },

    // 籠子（docs/venue3d-plan.md 3.2 的參數）。形狀沒有可靠資料，之後照官方 Live 截圖調；站在中間層平台上（底 1.5 + 3.5 = 5m）
    cage: { w: 3.2, d: 3.2, h: 3.6, bars: 18, bar: 0.05, roof: "flat", at: [0, 5, 4] },

    // 螢幕：at 是螢幕中心。主螢幕 P1 先放靜態的手燈色畫面，P2 改放 MV／Live 影片；架在平台後上方（下緣約跟平台頂齊）
    screens: [
      { id: "main", w: 20, h: 11.25, at: [0, 10.5, 1], feed: "penlight" },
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
        },
        // 控台（FOH）：放在地板最後一排後面、看台前的空地。位置和大小都是推測；只畫到桌面高，不會擋到後面看台
        foh: { at: [0, 73.1], w: 8, d: 2.8, status: "predicted" }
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
        foh: { at: [0, 72.6], w: 8, d: 2.6, status: "predicted" },   // 控台：推測，地板最後面
        // 票種：這個場館的看台分 1F（1–9 排、可動席）和 2F（10–24 排）
        tickets: {
          S: { floor: ["B", "C", "D"], stand: ["*:1-9"] },
          A: { stand: ["*:10-24"] }
        }
      },
      "port-messe-nagoya": {
        // 展覽館（平地場館）：照官方平面圖「可動階段席を配置した場合」的擺法——ブリージア（可動階段席）在 A・B・C 兩側和 A 西端，
        // 整個展示館都用（演唱會約 15,000 席＝アリーナ約 9,200＋ブリージア 5,848，粉絲整理）。
        // 舞台不靠東牆：地板從舞台排到 N1 前面，舞台框原點離東牆 77m（落在展示ホールC 前段），舞台後面（展示ホールD）是後台（推測）
        front: 77,
        // 地板：區名「列的字母＋號碼」，A–H × 1–11（粉絲心得：A〜H ブロック、1〜11）；每區 11 排 × 9 席（縦約 88 列・横 99 番，
        //   粉絲整理「縦約 90 列・横約 90 席」），共 8,712 席
        floor: {
          rows: ["A", "B", "C", "D", "E", "F", "G", "H"], cols: [9, 9, 9, 9, 9, 9, 9, 9, 9, 9, 9], rowsPer: 11,
          z0: 18, dd: 0.9, pitch: 0.5, colAisle: 1.2, crossAisle: 2
        },
        foh: { at: [0, 112.8], w: 10, d: 2.8, status: "predicted" },   // 控台：推測，地板最後面、西端ブリージア前
        behind: [],
        // 票種：沒有固定看台；S 席到地板中段為止，A 席是地板後段和ブリージア
        tickets: {
          S: { floor: ["B", "C", "D", "E"], stand: [] },
          A: { floor: ["F", "G", "H"], stand: ["*"] }
        }
      },
      // ── 示意（demo）：Ado 目前沒有在這兩個場館的場次。場館頁照樣產生，舞台、籠子、螢幕借用這個巡演的配置，不顯示票種 ──
      "taipei-dome": {
        demo: true, demoBasis: { zh: "東京巨蛋（2025）", en: "Tokyo Dome (2025)", ja: "東京ドーム（2025）" },
        // 大巨蛋專屬演出特效（東京巨蛋「よだか」）：高空交叉雷射扇＋安可大氣球繞場
        fx: { lasers: true, roam: "balloon" },
        // 巨蛋版的舞台：照 Ado 在東京巨蛋（Ado DOME TOUR 2025「よだか」，2025-11-11／12）的擺法——舞台在中外野那端
        //   （東京巨蛋演唱會常見的方向，大巨蛋 GD、NCT DREAM 2025 的座位圖也是外野舞台）、Ado 在 LED 圓柱裡唱（不是箱子；ORICON 報導），
        //   雷射約 200 道、安可 Ado 走出圓柱、吊在大氣球下繞場一圈（現場心得）。舞台寬、深、螢幕大小沒有公開數字，照巨蛋演唱會常見的尺寸推估；
        //   位置照臺北大巨蛋演唱會的標準擺法（周杰倫《嘉年華》2024 座位圖、來看演唱會網）：舞台在內外野交界，不是縮在全壘打牆前面。
        //   圖上舞台前緣在兩邊標竿（102／124 前端）連線往外野約 15m；這裡再往內野推一點，舞台前緣離標竿連線約 10m
        front: 21,
        //   舞台結構照日產那場（使用者要求）；Ado 還是在東京巨蛋的 LED 圓柱裡，圓柱站在中間層平台上
        // 日產體育場（Ado STADIUM LIVE 2026「Ao」）的舞台照片（使用者提供，Live 影片截圖）：
        //   螢幕牆五面——中間一面比較小、往後退，兩旁吊著黑色喇叭柱、再過去是細長的 LED 燈柱；左右各兩面大螢幕，最外面那面最高、往中間斜；
        //   內側兩面放籠子特寫、最外面兩面和燈柱放跟著手燈色流動的 LED 畫面（feed: "wall"）
        //   中間層平台上三個方塊：中間灰色的是籠子（Ado 在裡面），兩旁是藍色 LED 方塊；樂團在下層，舞台前緣一條 LED 燈、一排噴火
        //   尺寸照照片的比例量（平台上的方塊當 5m 寬），整面牆約 92m 寬，都是推估
        stage: { w: 60, d: 18, h: 2, setback: 1.5, panels: false,
          riser: { w: 34, d: 6, h: 3, z: 0, boxes: [{ x: -6.5, w: 5, d: 4, h: 4 }, { x: 6.5, w: 5, d: 4, h: 4 }] },
          hang: [[-8.6, 6, 1.6, 13], [8.6, 6, 1.6, 13]] },
        cage: { shape: "round", w: 4, d: 4, h: 5, bars: 24, at: [0, 5, 4.5] },
        //   最外面那兩面往前、往內斜（標準擺法的左右翼），收在標竿前面：不碰看台，也不擋 102／124、201／225 看籠子
        screens: {
          main: { w: 14, h: 13.5, at: [0, 11.75, 0.5] },
          left: { w: 16, h: 21, at: [-19.5, 11, 2] },
          right: { w: 16, h: 21, at: [19.5, 11, 2] },
          stripL: { w: 1.2, h: 20, at: [-10.8, 10.5, 2.5], feed: "wall" },
          stripR: { w: 1.2, h: 20, at: [10.8, 10.5, 2.5], feed: "wall" },
          outerL: { w: 18, h: 24, at: [-39.5, 12.5, 10], yaw: 22, feed: "wall" },
          outerR: { w: 18, h: 24, at: [39.5, 12.5, 10], yaw: -22, feed: "wall" }
        },
        // 標準擺法外野全部不開放（131–146、233–244）；hideBehind：2D 座位圖不畫這些區，只留場地的圓弧（3D 照樣有看台，壓暗、沒有觀眾）
        behind: ["131", "132", "133", "134", "135", "136", "137", "138", "139", "140", "141", "142", "143", "144", "145", "146",
          "233", "234", "235", "236", "237", "238", "239", "240", "241", "242", "243", "244"],
        hideBehind: true,
        // 地板（B2 平面特區）：字母從舞台往後 A–E、數字面向舞台從左到右 1–12，每區 13 排 × 14 席；範圍照標準座位圖（第一排在標竿連線附近、最後到控台兩旁）。
        //   內野越往本壘越窄：離看台前緣不到 10m 的不排（fit），整片前寬後窄；控台四周 1.5m 也不排（clear），所以沒有 E6、E7；裁完不到 60 席的碎角整區不排（min）。
        //   Ado 那場的實際分區沒有公開，區名是推估
        floor: {
          rows: ["A", "B", "C", "D", "E"], cols: Array(12).fill(14), rowsPer: 13,
          z0: 25, dd: 0.9, pitch: 0.5, colAisle: 1.6, crossAisle: 2.2, fit: 9, clear: 1.5, min: 60
        },
        // 控台：標準座位圖上在地板後段正中央，兩旁還有座位；map：2D 座位圖也畫
        foh: { at: [0, 86], w: 12, d: 9, map: true, status: "predicted" }
      },
      "kaohsiung-national-stadium": {
        demo: true, demoBasis: { zh: "日產體育場（2026）", en: "Nissan Stadium (2026)", ja: "日産スタジアム（2026）" },
        // 世運專屬演出特效（日產體育場「Ao」）：開場主螢幕對開門、副歌前緣噴水柱、安可台車繞場
        fx: { splitScreen: true, water: true, roam: "cart" },
        // 體育場版的舞台：照 Ado 在日產體育場（Ado STADIUM LIVE 2026「Ao」，2026-07-04／05）的擺法——舞台在一端、整片大螢幕在正中間
        //   （開場從中間分成兩半）、兩側直立的側螢幕、上下兩層的舞台（上層升起、底下是樂團）、Ado 從舞台中央升上來、前緣有噴水和火柱、
        //   安可坐台車繞場一圈（Real Sound 2026-10 的現場報導）。舞台寬、深、螢幕大小沒有公開數字，照日本體育場演唱會常見的尺寸推估
        //   世運這端看台的開口比較窄：舞台往場內退 14m，才放得下 64m 寬的舞台
        front: 14,
        // 日產體育場（Ado STADIUM LIVE 2026「Ao」）的舞台照片（使用者提供，Live 影片截圖）：
        //   螢幕牆五面——中間一面比較小、往後退，兩旁吊著黑色喇叭柱、再過去是細長的 LED 燈柱；左右各兩面大螢幕，最外面那面最高、往中間斜；
        //   內側兩面放籠子特寫、最外面兩面和燈柱放跟著手燈色流動的 LED 畫面（feed: "wall"）
        //   中間層平台上三個方塊：中間灰色的是籠子（Ado 在裡面），兩旁是藍色 LED 方塊；樂團在下層，舞台前緣一條 LED 燈、一排噴火
        //   尺寸照照片的比例量（平台上的方塊當 5m 寬），整面牆約 92m 寬，都是推估
        stage: { w: 64, d: 18, h: 2, setback: 1.5, panels: false,
          riser: { w: 34, d: 6, h: 3, z: 0, boxes: [{ x: -6.5, w: 5, d: 4, h: 4 }, { x: 6.5, w: 5, d: 4, h: 4 }] },
          hang: [[-8.6, 6, 1.6, 13], [8.6, 6, 1.6, 13]] },
        cage: { w: 4.5, d: 4, h: 4, at: [0, 5, 4.5] },
        //   世運這端看台的開口比較窄：最外面那兩面窄一點（15m）、往前 6m（跟照片一樣站在內側兩面的前面），才不會插進看台
        screens: {
          main: { w: 14, h: 13.5, at: [0, 11.75, 0.5] },
          left: { w: 16, h: 21, at: [-19.5, 11, 2] },
          right: { w: 16, h: 21, at: [19.5, 11, 2] },
          stripL: { w: 1.2, h: 20, at: [-10.8, 10.5, 2.5], feed: "wall" },
          stripR: { w: 1.2, h: 20, at: [10.8, 10.5, 2.5], feed: "wall" },
          outerL: { w: 15, h: 24, at: [-34, 12.5, 8], yaw: 15, feed: "wall" },
          outerR: { w: 15, h: 24, at: [34, 12.5, 8], yaw: -15, feed: "wall" }
        },
        // 開口兩側的區看舞台是側面或背面，常見的配置不賣（粉絲整理：右側從 C03／V04／C16、左側從 G11／G24 開始賣）
        behind: ["A01", "A02", "A03", "B01", "B02", "B03", "B04", "B05", "B06", "B07", "B08", "H01", "H02", "H03", "H04", "H05", "H06", "H07", "H08", "I01", "I02", "I03", "I04"],
        // 地板：日產體育場演唱會常見的分法——字母從舞台往後（A、B、C…）、數字面向舞台從左到右；9 × 7 區、每區 12 排 × 20 席，
        //   排到跑道圍起來的範圍後段；橢圓外的座位不排（fit）。日產那場的實際分區沒有公開
        floor: {
          rows: ["A", "B", "C", "D", "E", "F", "G", "H", "I"], cols: [20, 20, 20, 20, 20, 20, 20], rowsPer: 12,
          z0: 24, dd: 0.9, pitch: 0.5, colAisle: 2, crossAisle: 2.5, fit: 1
        }
      },
      "ntsu-arena": {
        // demoPast：Ado 2025-05-11 在這裡開過（Hibana 台北場），目前沒有新場次——說明文字用過去式
        demo: true, demoPast: true, demoBasis: { zh: "2025 年 Hibana 世界巡演台北場", en: "2025 Hibana world tour Taipei", ja: "2025年Hibanaワールドツアー台北" },
        // 主螢幕示意畫面的小字直接寫這一場（使用者指定）
        demoScreenSub: { zh: "2025 Ado Hibana", en: "2025 Ado Hibana", ja: "2025 Ado Hibana" },
        // 林口版：照 Ado 自己在這裡的那場（Ado WORLD TOUR 2025「Hibana」台北場，2025-05-11）——
        //   座位圖（寬宏售票）：舞台在一端、地板是平面特 A–D 四區（A、B 在前，C、D 在後，C、D 中間後面是控台）、看台三面都賣
        //   現場照片（站方使用者 2025-05-11 從 2F 側面拍的）：地板排的是折疊椅、中間一條直走道；舞台很低（約 1.5m）、
        //   兩邊有鷹架塔、上面一排燈桁架、後面是黑幕；舞台後面沒有看台
        //   舞台分三層（使用者照照片說明）：最下面原本的舞台（樂團在這層）、中間比籠子寬的 LED 平台、最上面籠子
        //   舞台寬、深、螢幕大小沒有公開數字：照片上舞台幾乎跟地板一樣寬，寬 36m；LED 平台約鼓組的 3–4 倍高（約 4m），
        //   寬、深和其他尺寸照照片、座位圖的比例推估；平台後面上方有一片 LED 牆（主螢幕）
        stage: { w: 36, d: 12, h: 1.5, setback: 1.5, riser: { w: 20, d: 5, h: 4, z: 0 } },
        cage: { at: [0, 5.5, 4] },
        screens: {
          main: { w: 18, h: 10, at: [0, 11, 1] },
          left: { w: 4, h: 8, at: [-20, 6.5, 3] },
          right: { w: 4, h: 8, at: [20, 6.5, 3] }
        },
        // 座位圖上沒有票價、只標區名的白框：緊貼舞台兩側的黃1B-2、橙1B-1、黃1A-1、橙1A-2（推估是沒賣）
        behind: ["Y1B-2", "O1B-1", "Y1A-1", "O1A-2"],
        // 地板：特 A–D，面向舞台左前 A、右前 B、左後 C、右後 D；每區 40 席寬、28 排（推估：官方活動座位約 4,000 席），
        //   U 字底的弧線外不排（fit）
        floor: {
          rows: ["A", "C"], names: [["A", "B"], ["C", "D"]], cols: [40, 40], rowsPer: 28,
          z0: 17, dd: 0.9, pitch: 0.5, colAisle: 2.5, crossAisle: 2.5, fit: 1
        },
        // 控台：座位圖標在 C、D 中間後面；大小是推估
        foh: { at: [0, 70.4], w: 7, d: 1.6, status: "predicted" }
      },
      "nissan-stadium": {
        // demoPast：Ado 2026-07-04／05 在這裡開過（STADIUM LIVE 2026「Ao」），目前沒有新場次——說明文字用 2026 年過去式
        demo: true, demoPast: 2026, demoBasis: { zh: "2026 年 STADIUM LIVE「Ao」", en: "2026 STADIUM LIVE 'Ao'", ja: "2026年STADIUM LIVE「Ao」" },
        demoScreenSub: { zh: "2026 Ado Ao", en: "2026 Ado Ao", ja: "2026 Ado Ao" },
        // 日產體育場專屬演出特效（STADIUM LIVE 2026「Ao」）：開場主螢幕對開門、副歌前緣噴水柱、安可台車繞場
        fx: { splitScreen: true, water: true, roam: "cart" },
        // 舞台照 Ado STADIUM LIVE 2026「Ao」日產體育場現場廣角照與日本報導：設於南側看台（S）端，往場內退 18m 避開南側弧線；
        //   三面螢幕（寬幅中央主螢幕＋兩側高挑 IMAG 螢幕）加上中央兩座黑色喇叭／燈架塔與兩翼黑色側翼牆（hang）；
        //   中間層平台放籠子與兩側「藍色房間」LED 方塊
        front: 18,
        stage: { w: 72, d: 16, h: 2, setback: 1.5, panels: false,
          riser: { w: 24, d: 6, h: 3, z: 0, boxes: [{ x: -7.2, w: 4.6, d: 4, h: 4.5 }, { x: 7.2, w: 4.6, d: 4, h: 4.5 }] },
          hang: [[-15.5, 2, 2.4, 17], [15.5, 2, 2.4, 17], [-34, 2, 7, 17], [34, 2, 7, 17]] },
        cage: { w: 4.2, d: 4, h: 4.5, at: [0, 5, 4.5] },
        screens: {
          main: { w: 22, h: 14, at: [0, 12, 0.5] },
          left: { w: 12, h: 17, at: [-24, 10.5, 2] },
          right: { w: 12, h: 17, at: [24, 10.5, 2] }
        },
        // 南側球門後看台（S11–S16、S11B–S16B、S21–S26、S21B–S26B）及舞台兩側角落空區（E11、E11B、E21、E21B、W16、W16B、W26、W26B）不賣
        behind: [
          "S11", "S12", "S13", "S14", "S15", "S16", "S11B", "S12B", "S13B", "S14B", "S15B", "S16B",
          "S21", "S22", "S23", "S24", "S25", "S26", "S21B", "S22B", "S23B", "S24B", "S25B", "S26B",
          "E11", "E11B", "E21", "E21B", "W16", "W16B", "W26", "W26B"
        ],
        // 地板：9 × 8 區（中央留直走道，對應現場照的中央縱走道）、每區 12 排 × 16 席，橢圓外裁掉（fit）
        floor: {
          rows: ["A", "B", "C", "D", "E", "F", "G", "H", "I"], cols: [16, 16, 16, 16, 16, 16, 16, 16], rowsPer: 12,
          z0: 24, dd: 0.9, pitch: 0.5, colAisle: 2, crossAisle: 2.5, fit: 1
        }
      },
      "tokyo-dome": {
        demo: true, demoPast: 2025, demoBasis: { zh: "2025 年 DOME TOUR「よだか」東京巨蛋場", en: "2025 DOME TOUR 'Yodaka' Tokyo Dome", ja: "2025年DOME TOUR「よだか」東京ドーム" },
        demoScreenSub: { zh: "2025 Ado よだか", en: "2025 Ado Yodaka", ja: "2025 Ado よだか" },
        fx: { lasers: true, roam: "balloon" },
        front: 7,
        stage: { w: 60, d: 18, h: 2, setback: 1.5, panels: false,
          riser: { w: 34, d: 6, h: 3, z: 0, boxes: [{ x: -6.5, w: 5, d: 4, h: 4 }, { x: 6.5, w: 5, d: 4, h: 4 }] },
          hang: [[-8.6, 6, 1.6, 13], [8.6, 6, 1.6, 13]] },
        cage: { shape: "round", w: 4, d: 4, h: 5, bars: 24, at: [0, 5, 4.5] },
        screens: {
          main: { w: 14, h: 13.5, at: [0, 11.75, 0.5] },
          left: { w: 16, h: 21, at: [-19.5, 11, 2] },
          right: { w: 16, h: 21, at: [19.5, 11, 2] },
          stripL: { w: 1.2, h: 20, at: [-10.8, 10.5, 2.5], feed: "wall" },
          stripR: { w: 1.2, h: 20, at: [10.8, 10.5, 2.5], feed: "wall" },
          outerL: { w: 18, h: 24, at: [-37.5, 12.5, 6], yaw: 15, feed: "wall" },
          outerR: { w: 18, h: 24, at: [37.5, 12.5, 6], yaw: -15, feed: "wall" }
        },
        // 中外野バックスクリーン兩側（F07–F14）在舞台正後方
        behind: ["F07", "F08", "F09", "F10", "F11", "F12", "F13", "F14"],
        floor: {
          rows: ["A", "B", "C", "D", "E", "F"], cols: Array(8).fill(15), rowsPer: 12,
          z0: 24, dd: 0.9, pitch: 0.5, colAisle: 2, crossAisle: 2.5, fit: 1
        }
      },
      "kyocera-dome-osaka": {
        demo: true, demoPast: 2025, demoBasis: { zh: "2025 年 DOME TOUR「よだか」京瓷巨蛋場", en: "2025 DOME TOUR 'Yodaka' Kyocera Dome", ja: "2025年DOME TOUR「よだか」京セラドーム大阪" },
        demoScreenSub: { zh: "2025 Ado よだか", en: "2025 Ado Yodaka", ja: "2025 Ado よだか" },
        fx: { lasers: true, roam: "balloon" },
        front: 14,   // 看台是同心圓、中外野那端比較窄：舞台離圍牆 14m，兩側外螢幕才不會插進看台
       
        stage: { w: 60, d: 18, h: 2, setback: 1.5, panels: false,
          riser: { w: 34, d: 6, h: 3, z: 0, boxes: [{ x: -6.5, w: 5, d: 4, h: 4 }, { x: 6.5, w: 5, d: 4, h: 4 }] },
          hang: [[-8.6, 6, 1.6, 13], [8.6, 6, 1.6, 13]] },
        cage: { shape: "round", w: 4, d: 4, h: 5, bars: 24, at: [0, 5, 4.5] },
        screens: {
          main: { w: 14, h: 13.5, at: [0, 11.75, 0.5] },
          left: { w: 16, h: 21, at: [-19.5, 11, 2] },
          right: { w: 16, h: 21, at: [19.5, 11, 2] },
          stripL: { w: 1.2, h: 20, at: [-10.8, 10.5, 2.5], feed: "wall" },
          stripR: { w: 1.2, h: 20, at: [10.8, 10.5, 2.5], feed: "wall" },
          outerL: { w: 18, h: 24, at: [-37.5, 12.5, 6], yaw: 15, feed: "wall" },
          outerR: { w: 18, h: 24, at: [37.5, 12.5, 6], yaw: -15, feed: "wall" }
        },
        // 中外野左右各 30° 以內的下段 18–33 排與上段（舞台正後方）
        behind: [
          "R701", "R681", "R661", "R641", "R621", "R601", "A601", "A621", "A641", "A661", "A681", "A701", "A721",
          "Y721", "Y701", "Y681", "Y661", "Y641", "Y621", "B621", "B641", "B661", "B681", "B701", "B721",
          "X721", "X701", "X681", "X661", "X641", "X621", "C621", "C641", "C661", "C681", "C701", "C721"
        ],
        floor: {
          rows: ["A", "B", "C", "D", "E", "F"], cols: Array(8).fill(14), rowsPer: 12,
          z0: 24, dd: 0.9, pitch: 0.5, colAisle: 2, crossAisle: 2.5, fit: 1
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
