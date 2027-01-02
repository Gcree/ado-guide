// 演唱會新手須知＆全曲手燈顏色（guide/）的三語文案
// 只放這一頁的文字；手燈顏色表的歌、顏色、曲數一律由 scripts/build.mjs 從 songs.js 算，不要在這裡寫死歌名或數字
// 找歌、篩選交給歌曲練習頁（songs/）；首頁的「新手須知」重點也讀這裡的 rules、checks（home* 那幾條是首頁那塊的標題）；這一頁只做「現場規定＋出發檢查清單＋動作試看＋全曲手燈顏色＋常見問題」，版面原則見 scripts/build.mjs 的 guide/ 段落
// 規則照 rules 陣列的順序顯示；warn: true 是一定要遵守的禁止事項，排最前面、加紅色標記
// 用 **字** 包起來的是嚴重的禁止字眼（禁止、不能、不行），畫面上顯示成紅字；<title>、description、結構化資料、本頁導覽會拿掉 **
// 文字裡的 {must}（必練曲名單）、{mustN}、{covers}、{songs}、{all}（首頁全部曲數）、{n}（色數）由建置時代入
// 規則類的內容（手燈、攝影、望遠鏡、Dress Code）每場可能不同，畫面上一律提醒以官方公告為準
// 中文照站上其他頁的口氣寫：短句、白話、台灣用語（中控、手燈、應援、練），不要寫成行銷文案
(function (root, factory) {
  if (typeof module === "object" && module.exports) module.exports = factory();
  else root.ADO_GUIDE = factory();
})(typeof globalThis !== "undefined" ? globalThis : this, function () {
  "use strict";

  const GUIDE = {
    id: "guide",
    // 頁面內容實際改動的日期（sitemap lastmod、結構化資料 dateModified）；改文案時一起更新
    updated: "2027-01-02",
    copy: {
      zh: {
        title: "Ado 演唱會新手須知＆全曲手燈顏色｜禁止事項與中控",
        desc: "第一次去 Ado 演唱會先看這頁：場內全程禁止拍照錄影、不能帶望遠鏡、官方手燈中控／自切與玫瑰 Dress Code，再附上每首歌的手燈顏色。",
        shortName: "新手須知＆手燈顏色",
        h1: "Ado 演唱會新手須知＆手燈顏色",
        h1Lines: ["Ado 演唱會新手須知", "＆手燈顏色"],   // 主視覺大標題：第一行主標、第二行小一號（合起來要等於 h1）
        lead: "兩條禁令、手燈用法、行前準備，三分鐘看完。",
        rulesTitle: "現場規定",
        rulesNote: "各場規定可能略有不同，出發前請再確認該場官方網站與票券上的注意事項。",
        // 出發檢查清單：勾選紀錄只存在使用者這台裝置（localStorage「guide-check」），id 不要隨便改，改了舊的勾選會不見
        // link／linkText：項目後面接一個站內連結（例如 3D 場館頁）；home: false 的項目不放進首頁的門票清單
        checkTitle: "出發檢查清單",
        checkSub: "出門前逐項勾一下，勾選紀錄只存在這台裝置。",
        checkDone: "已完成 {0}／{1}",
        checkAll: "全部準備好了，出發吧！",
        checkReset: "全部重勾",
        // 動作試看（不用開影片）：hits 是一小節四拍裡哪幾拍要做（1＝做），示範每分鐘 120 拍、兩小節
        tryTitle: "應援動作試看",
        trySub: "點一個動作就會示範節奏，開著聲音能聽到拍點。",
        trySound: "聲音",
        tryIdle: "點右邊任一個動作開始示範",
        tryCall: "Hey!",
        tryActs: [
          { id: "sing", act: "sing", name: "大合唱", how: "手燈舉高跟著一起唱，身體慢慢晃", hits: "1000" },
          { id: "call", act: "call", name: "喊聲", how: "跟著拍子喊短句，常見是第 1、3 拍", hits: "1010" },
          { id: "clap", act: "clap", name: "拍手", how: "每一拍都拍：1・2・3・4", hits: "1111" },
          { id: "wave", act: "wave", name: "舉手揮動", how: "手舉高，兩拍往一邊揮", hits: "1010" },
          { id: "sway", act: "sway", name: "輕搖手燈", how: "手燈放胸前，跟著節奏慢慢左右輕搖", hits: "1000" },
          { id: "jump", act: "jump", name: "跳躍", how: "每拍跳一下，落地踩在拍子上", hits: "1111" },
          { id: "offbeat", act: "clap", name: "反拍拍手", how: "空・拍・空・拍：只在第 2、4 拍拍", hits: "0101" },
          { id: "listen", act: "listen", name: "安靜聽", how: "不喊不拍，手燈放低，這段留給 Ado 唱", hits: "0000" }
        ],
        checks: [
          { id: "ticket", text: "電子票券打得開、帶身分證件與少量現金／IC 卡（扭蛋、周邊），手機充飽電＋行動電源" },
          { id: "battery", text: "手燈電池準備好（常見 3 顆 4 號 AAA＋備用組；中控場入場前先拔電池防彩排耗電，就座再裝）" },
          { id: "strap", text: "手燈套上手繩（官方新款底座可拆下減輕重量，散場還能收銀彩帶）" },
          { id: "pair", text: "照官方公告事先用 App 完成手燈綁定（有中控的場次；場內收訊易差）" },
          { id: "binoculars", text: "沒帶望遠鏡" },
          { id: "silent", text: "手機轉靜音，進場後收進包包，全程不拍照錄影" },
          { id: "shoes", text: "穿好走的鞋、帶飲用水與好穿脫外套；想配合 Dress Code 就帶點玫瑰或藍色" },
          { id: "offline", text: "網站加到主畫面、先開過想練的歌，排隊時收訊差也能複習" },
          { id: "seat", text: "看過自己的座位在場館哪裡、從哪個入口進，先走一次怎麼到座位", link: "venue/ariake-arena/", linkText: "有明アリーナ沉浸導覽", home: false }
        ],
        rules: [
          {
            id: "rule-photo",
            warn: true,
            title: "場內**禁止**拍照、錄音、錄影",
            body: "從進場到散場都**不能拍**，開演前的空舞台也**不行**。",
            points: ["手機轉靜音，進場後收進包包", "想留念就拍場外的看板和布置"]
          },
          {
            id: "rule-binoculars",
            warn: true,
            title: "**不能**帶望遠鏡",
            body: "Ado 不公開長相，官方明文**禁止攜帶與使用**望遠鏡。",
            points: ["雙筒、單筒、看劇用的小望遠鏡都**不行**"]
          },
          {
            id: "rule-penlight",
            title: "官方手燈：有的場有中控，有的要自己切",
            body: "有無線中控的場次，開演前先用官方 App 綁定座位就會自動變色；沒中控時照下面的色表或跟著周圍切換（迷路或 MC 時就選藍色）。",
            points: ["常見為 3 顆 4 號（AAA）電池、另帶備用；中控場彩排可能隔空點亮耗電，建議進場就座再裝電池", "套上手繩才不會甩飛；「大進化！キラキラペンライト」底座可拆下更輕巧，散場可捲收銀彩帶", "提早入場能跟著場內廣播做一次中控點燈測試", "在家練習可在電腦安裝 PenlightSync（首頁底部下載），於練習頁或 3D 場館「調整」開手燈連動，讓實體手燈跟拍同步變色"]
          },
          {
            id: "rule-dresscode",
            title: "Dress Code「玫瑰」",
            body: "任何玫瑰元素（飾品、T 恤、紋身貼紙甚至造花）都可以，服裝也常搭一點藍色；完全不強制，好活動最重要。",
            points: ["多半全程站著，穿好走的鞋（厚底鞋要留心平衡避免踩傷旁人）", "場內熱氣強，建議好穿脫的外套或先寄放置物櫃", "別戴太大的帽子或頭飾，會擋到後排視線"]
          },
          {
            id: "rule-etiquette",
            title: "跟著 Ado 帶動就好，別擋視線",
            body: "應援沒有標準答案，Ado 帶的時候一起喊、一起拍手就好；想靜靜聽也完全沒問題。",
            points: ["合唱段落以外別全程跟著唱，大家主要是來聽 Ado 生歌；MC 講正事或請大家安靜時也先別插話", "手燈別一直舉過頭頂，應援扇等較大物品維持在胸口高度", "樂句突然留白、沒歌聲也無合聲時通常是留給觀眾接唱；快歌前奏／間奏多為「Hey! Hey!」或拍手"]
          }
        ],
        colorsTitle: "全曲手燈顏色",
        colorsSub: "有中控時手燈會自動變色；沒開中控時照這裡切。點歌名直接開 MV 練。",
        mustTag: "必練",
        legendMust: "必練曲",
        legendDots: "小色點：這首還會用到的其他顏色",
        songsN: "{0} 首",
        noneName: "未指定",
        noneHint: "跟著中控或舞台燈光",
        colorsNote: "用到多種顏色的歌會放在第一個主色那一列。顏色為粉絲整理的現場推薦，並非官方指定；有開中控時一切以中控為準，尚無現場資料的歌不會列入。",
        ctaHome: "到歌曲練習挑歌練（{all} 首）",
        toColors: "查每首歌的手燈顏色",
        faqTitle: "常見問題",
        faqSub: "第一次去最常被問的幾題",
        faqs: [
          { q: "沒買到官方手燈怎麼辦？", a: "要看該場主辦單位的說明：如果沒有限制手燈款式，可以使用市售通用手燈，或是 Ado 以往出過的官方手燈（中控時再跟著周圍換色）；但如果明文限定只能使用「大進化！割とデカいかも？！キラキラペンライト」，就需要另外購入。沒有手燈也沒關係，空手拍手一樣能盡興參與。" },
          { q: "忘記某首歌的手燈顏色怎麼辦？", a: "有開中控的話官方手燈會自動變色，完全不用記；沒開中控就看舞台燈光或跟著旁邊的人換色，真的不確定或 MC 時間就切 Ado 的代表色藍色。開演後把手機收好，專心享受現場最重要。" },
          { q: "當天幾點到場、物販整理券跟提早入場有什麼要注意？", a: "要買周邊務必先看官方公告是否採 LINE 或 Cloud Nine App 抽物販整理券；場館附近餐廳中午常爆滿，建議提早用餐並先鎖定置物櫃。人潮密集時手機收訊容易變差，跟同伴先約好集合地點；開場就提早進場除了能做中控點燈測試，還能聽到開演前專屬 inst 與現場彩蛋。" },
          { q: "第一次去要先練哪幾首？", a: "建議先練首頁標「必練」的 {mustN} 首：{must}。這幾首演唱會出現頻率高，拍手、喊聲、大合唱也最多，練熟後大多數曲目都能輕鬆跟上。" },
          { q: "這頁的手燈顏色與現場整理是官方的嗎？", a: "不是。這是粉絲整理的推薦顏色與行前經驗，原創曲與部分現場撇步主要參考じゅん🌝ぴ在 note 上的整理。現場有開中控時以中控為準，各場規定一律以官方最新公告為準。" }
        ],
        // 其他頁面導過來的連結文字
        linkFoot: "新手須知＆手燈顏色",
        // 首頁「新手須知」：一條一張卡，前面是現場規定（rules 的標題＋說明＋重點），最後一張是行前注意事項（checks）；
        // 最後一張行前注意事項每項前面有勾選框，跟新手須知頁的出發檢查清單共用勾選紀錄（localStorage「guide-check」）
        homeTitle: "新手須知",
        homeSub: "第一次去 Ado 演唱會，出發前先看這幾條",
        homePrep: "行前注意事項",
        homeMore: "看完整新手須知和每首手燈顏色",
        homePrepSub: "出門前逐項打勾。",
        // 首頁用的短版（標題、說明、重點）；沒寫的欄位沿用上面 rules 的完整版。完整版留給新手須知頁
        homeRules: {
          "rule-photo": { title: "場內**禁止**拍照、錄音、錄影", body: "進場到散場都**不能拍**，空舞台也不行。", points: ["手機轉靜音收進包包", "想留念就拍場外看板"] },
          "rule-binoculars": { title: "**不能**帶望遠鏡", body: "Ado 不公開長相，官方明文**禁止攜帶與使用**。", points: ["雙筒、單筒、看劇用的都**不行**"] },
          "rule-penlight": { title: "手燈：中控自動或自己切", body: "有中控的場先用 App 綁定座位會自動變色；沒中控就自己切色。", points: ["3 顆 4 號電池＋備用；進場再裝防耗電", "套上手繩，迷路或 MC 切藍色"] },
          "rule-dresscode": { title: "Dress Code「藍色玫瑰」", body: "帶點藍色或玫瑰就好，不強制。", points: ["多半全程站著，穿好走的鞋", "別戴太大的帽子擋到後面"] },
          "rule-etiquette": { title: "跟著 Ado 帶動就好", body: "口號不用全背，Ado 帶的時候一起喊、一起拍手。", points: ["曲中別突然大喊", "手燈別一直舉過頭"] }
        },
        // 首頁門票上的勾選項目短版（id 跟 checks 一樣，勾選紀錄共用）
        homeChecks: {
          ticket: "電子票打得開、手機充飽、帶行動電源",
          battery: "手燈裝好電池，多帶一組",
          strap: "手燈套上手繩",
          pair: "照公告綁定手燈（有中控時）",
          binoculars: "沒帶望遠鏡",
          silent: "手機靜音、收進包包",
          shoes: "穿好走的鞋",
          offline: "網站加到主畫面、先開過想練的歌"
        },
        linkTour: "看演唱會新手須知和手燈顏色",
        llms: "演唱會新手須知與全曲手燈顏色"
      },
      en: {
        title: "Ado Concert Beginner Guide & Penlight Color Cheat Sheet",
        desc: "First Ado concert? The rules that matter (no photos, no binoculars, penlight sync, blue-rose dress code) plus the penlight color for every song.",
        shortName: "Beginner Guide & Colors",
        h1: "Ado Concert Beginner Guide & Penlight Colors",
        h1Lines: ["Ado Concert Beginner Guide", "& Penlight Colors"],
        lead: "Two bans, penlight basics, what to pack. A three-minute read.",
        rulesTitle: "Venue Rules",
        rulesNote: "Rules can vary by show. Double-check the official website and your ticket guidelines before you go.",
        checkTitle: "Pre-Show Checklist",
        checkSub: "Tick each item before you head out. Your checks are saved on this device only.",
        checkDone: "{0} of {1} done",
        checkAll: "All set — enjoy the show!",
        checkReset: "Uncheck all",
        tryTitle: "Try the Moves",
        trySub: "Tap a move to see its rhythm — with sound on you'll hear the beat.",
        trySound: "Sound",
        tryIdle: "Tap a move to start the demo",
        tryCall: "Hey!",
        tryActs: [
          { id: "sing", act: "sing", name: "Sing-along", how: "Penlight up, sing along and sway slowly", hits: "1000" },
          { id: "call", act: "call", name: "Call", how: "Shout short phrases on the beat, usually 1 and 3", hits: "1010" },
          { id: "clap", act: "clap", name: "Clap", how: "Clap on every beat: 1 · 2 · 3 · 4", hits: "1111" },
          { id: "wave", act: "wave", name: "Hands up & wave", how: "Arms up, sway to one side every two beats", hits: "1010" },
          { id: "sway", act: "sway", name: "Gentle sway", how: "Hold penlight at chest level and sway gently with the beat", hits: "1000" },
          { id: "jump", act: "jump", name: "Jump", how: "Jump every beat and land on the beat", hits: "1111" },
          { id: "offbeat", act: "clap", name: "Off-beat clap", how: "Rest · clap · rest · clap — only on beats 2 and 4", hits: "0101" },
          { id: "listen", act: "listen", name: "Just listen", how: "No calls, no claps, penlight low: this part is Ado's", hits: "0000" }
        ],
        checks: [
          { id: "ticket", text: "E-ticket opens, photo ID & cash/IC card packed (gacha, merch); phone charged + power bank" },
          { id: "battery", text: "Penlight batteries ready (usually 3 × AAA + spare set; keep out until seated on synced shows so rehearsals don't drain them)" },
          { id: "strap", text: "Wrist strap attached (the newer official stick's base detaches for lighter waving and stores silver streamers)" },
          { id: "pair", text: "Penlight paired in the official app beforehand (synced shows; venue signal gets weak)" },
          { id: "binoculars", text: "No binoculars in your bag" },
          { id: "silent", text: "Phone on silent and put away inside — no photos or video" },
          { id: "shoes", text: "Comfortable shoes, drinking water & easy-to-remove jacket; a rose or blue accent if joining the dress code" },
          { id: "offline", text: "Site added to your home screen and songs opened once, so you can review in the queue even with weak signal" },
          { id: "seat", text: "Checked where your seat is, which gate to use, and walked the route once", link: "venue/ariake-arena/", linkText: "Ariake Arena in Immersive View", home: false }
        ],
        rules: [
          {
            id: "rule-photo",
            warn: true,
            title: "**No** photos, audio or video",
            body: "**Not allowed** from entry to exit — not even the empty stage before the show.",
            points: ["Silence your phone and keep it in your bag", "For souvenirs, shoot the signage outside the hall"]
          },
          {
            id: "rule-binoculars",
            warn: true,
            title: "**No** binoculars",
            body: "Ado keeps her face private, so the official rules **ban bringing or using binoculars**.",
            points: ["Binoculars, monoculars, opera glasses — **all banned**"]
          },
          {
            id: "rule-penlight",
            title: "Penlights: auto-synced or manual",
            body: "On shows with wireless central control, pair your seat in the official app beforehand and colors switch automatically; without it, follow the chart below or match the crowd (blue when unsure or during MCs).",
            points: ["Usually 3 × AAA batteries plus spares — remove them until seated on synced shows so rehearsal tests don't drain power", "Wear the wrist strap; the Kirakira penlight's lower cap detaches for lighter waving and doubles as a silver-streamer case", "Enter early to catch the pre-show penlight sync check", "Practicing at home on a computer? Install PenlightSync (link on the home page) and turn on Penlight Sync in the song toolbar or 3D Venue Adjust menu so your real penlight switches colors on beat"]
          },
          {
            id: "rule-dresscode",
            title: "Dress code: roses",
            body: "Any rose accent (pin, tee, tattoo sticker, even a faux rose) works — and blue outfits are popular too. Completely optional; comfort comes first.",
            points: ["You'll stand most of the show, so wear comfy shoes (watch your footing in platforms)", "Venues heat up fast — wear an easy-to-remove jacket or grab a locker early", "Skip big hats or headpieces that block the view behind you"]
          },
          {
            id: "rule-etiquette",
            title: "Follow Ado's lead, keep views clear",
            body: "There's no single right way to enjoy the show — clap and call when Ado leads, or simply listen.",
            points: ["Skip singing continuously over non-chorus lines so everyone can hear Ado's live vocals; hold chatter during serious MCs", "Don't hold penlights above your head for long, and keep fans or larger items at chest height", "Gaps where both lead and backing vocals drop out are usually audience sing-along cues; fast intros/interludes often take claps or “Hey! Hey!”"]
          }
        ],
        colorsTitle: "Penlight Colors for Every Song",
        colorsSub: "With central control on, penlights change color by themselves. When it's off, switch by this chart — tap a title to practice with its MV.",
        mustTag: "must-learn",
        legendMust: "Must-learn song",
        legendDots: "Small dots: the song's other colors",
        songsN: "{0} songs",
        noneName: "Unspecified",
        noneHint: "Follow central control or the stage lights",
        colorsNote: "Multi-color songs are grouped under their primary color. Colors are fan-compiled recommendations, not official rules; follow central control whenever active. Songs without live data yet are omitted.",
        ctaHome: "Pick songs to practice ({all})",
        toColors: "Penlight color chart",
        faqTitle: "FAQ",
        faqSub: "What first-timers ask most",
        faqs: [
          { q: "What if I don't have the official penlight?", a: "Check the organizer's rules for your show. If there is no model restriction, you can bring a generic color-changing penlight or a previous official Ado penlight (and match the crowd during central control). If the show restricts attendees strictly to “Daishinka! Warito Dekai kamo?! Kirakira Penlight” (大進化！割とデカいかも？！キラキラペンライト), you will need to buy that model — or simply enjoy the show clapping along without one." },
          { q: "What if I forget a song's penlight color?", a: "With central control on, the official penlight switches automatically so there's nothing to memorize. Without it, follow the stage lighting or the crowd — and default to Ado's signature blue whenever unsure or during MCs. Keep your phone put away once the show starts." },
          { q: "When should I arrive, and any tips for merch queues or early entry?", a: "Check official notices for merch numbered tickets (often issued via LINE or the Cloud Nine app). Nearby restaurants and lockers fill up fast by midday, so eat early and pick a meeting spot with friends in case cell signal drops. Entering early lets you test penlight sync, hear pre-show instrumentals, and catch venue extras." },
          { q: "Which songs should I learn first?", a: "Start with the {mustN} must-learn songs on the home page: {must}. They appear most often on setlists and have the most claps, calls and sing-alongs." },
          { q: "Are these penlight colors official?", a: "No. They are fan recommendations, mainly based on Jun's notes on note.com for original songs and live tips. Follow central control whenever it's active; predicted colors without live data are not listed." }
        ],
        linkFoot: "Beginner guide & penlight colors",
        homeTitle: "Beginner Guide",
        homeSub: "Going to your first Ado concert? Read these before you head out",
        homePrep: "Before You Go",
        homeMore: "Full beginner guide and every song's penlight color",
        homePrepSub: "Tick these off before you leave.",
        // 首頁用的短版（標題、說明、重點）；沒寫的欄位沿用上面 rules 的完整版。完整版留給新手須知頁
        homeRules: {
          "rule-photo": { title: "**No** photos, audio or video", body: "**Not allowed** from entry to exit — not even the empty stage.", points: ["Silence your phone and bag it", "Take souvenir shots of the signs outside"] },
          "rule-binoculars": { title: "**No** binoculars", body: "Ado keeps her face private, so they're **officially banned**.", points: ["Opera glasses and monoculars **too**"] },
          "rule-penlight": { title: "Penlight: auto-synced or manual", body: "Pair your seat on synced shows for automatic color changes; otherwise switch manually.", points: ["3 × AAA + spares (insert once seated)", "Use the wrist strap; blue when unsure"] },
          "rule-dresscode": { title: "Dress code: blue roses", body: "A touch of blue or roses — totally optional.", points: ["You'll stand most of the show — comfy shoes", "Skip big hats that block the view"] },
          "rule-etiquette": { title: "Follow Ado's lead", body: "No need to memorize chants — clap and call when Ado leads.", points: ["Don't shout mid-song", "Keep your penlight below head height"] }
        },
        // 首頁門票上的勾選項目短版（id 跟 checks 一樣，勾選紀錄共用）
        homeChecks: {
          ticket: "E-ticket opens, phone charged, power bank packed",
          battery: "Penlight batteries in, spares packed",
          strap: "Wrist strap on the penlight",
          pair: "Penlight paired (if centrally controlled)",
          binoculars: "No binoculars",
          silent: "Phone silenced and in your bag",
          shoes: "Comfy shoes",
          offline: "Site on your home screen, songs opened once"
        },
        linkTour: "Read the concert beginner guide and penlight colors",
        llms: "Concert beginner guide & penlight colors"
      },
      ja: {
        title: "Ado ライブ初心者ガイド＆ペンライト色早見表｜ルール・無線制御",
        desc: "初めての Ado ライブで押さえたい撮影禁止・双眼鏡禁止・公式ペンライトの無線制御・青い薔薇ドレスコードと、全曲のペンライト色。",
        shortName: "初心者ガイド＆ペンライト色",
        h1: "Ado ライブ初心者ガイド＆ペンライト色早見表",
        h1Lines: ["Ado ライブ初心者ガイド", "＆ペンライト色早見表"],
        lead: "禁止事項、ペンライト、持ち物を3分で確認。",
        rulesTitle: "会場ルール",
        rulesNote: "公演ごとに細かな規定が異なる場合があります。出発前に公式サイトとチケットの注意事項を必ず確認してください。",
        checkTitle: "出発前チェックリスト",
        checkSub: "出発前にひとつずつチェック。チェック状態はこの端末にだけ保存されます。",
        checkDone: "{1}項目中 {0} 完了",
        checkAll: "準備完了！ライブを楽しんで！",
        checkReset: "チェックを外す",
        tryTitle: "応援アクションお試し",
        trySub: "動きをタップするとリズムを実演します。音ありなら拍も聞こえます。",
        trySound: "サウンド",
        tryIdle: "右のアクションをタップしてデモ開始",
        tryCall: "Hey!",
        tryActs: [
          { id: "sing", act: "sing", name: "合唱", how: "ペンライトを掲げて一緒に歌い、ゆっくり揺れる", hits: "1000" },
          { id: "call", act: "call", name: "コール", how: "拍に合わせて短く叫ぶ。1拍目と3拍目が多い", hits: "1010" },
          { id: "clap", act: "clap", name: "手拍子", how: "毎拍たたく：1・2・3・4", hits: "1111" },
          { id: "wave", act: "wave", name: "手を振る", how: "腕を上げて2拍ごとに左右へ振る", hits: "1010" },
          { id: "sway", act: "sway", name: "軽く揺らす", how: "ペンライトを胸の前でリズムに合わせてゆっくり揺らす", hits: "1000" },
          { id: "jump", act: "jump", name: "ジャンプ", how: "毎拍ジャンプ、着地を拍に合わせる", hits: "1111" },
          { id: "offbeat", act: "clap", name: "裏拍クラップ", how: "ウン・パン・ウン・パン：2拍目と4拍目だけ", hits: "0101" },
          { id: "listen", act: "listen", name: "静かに聴く", how: "コールも手拍子もなし。ペンライトを下げて Ado の歌を聴く", hits: "0000" }
        ],
        checks: [
          { id: "ticket", text: "電子チケットが開ける・身分証と現金／ICカードも用意、スマホ満充電＋モバイルバッテリー" },
          { id: "battery", text: "ペンライト用電池（多くは単4×3＋予備。無線制御公演はリハ点灯での消耗を防ぐため着席後に装着が安心）" },
          { id: "strap", text: "ペンライトにストラップを付けた（公式新作の下部パーツは外して軽くでき、終演後は銀テープ収納にも便利）" },
          { id: "pair", text: "公式の案内どおり事前にアプリでペンライト連携を済ませた（制御演出のある公演）" },
          { id: "binoculars", text: "双眼鏡は持っていない" },
          { id: "silent", text: "スマホはマナーモード、入場後はカバンへ。撮影・録音・録画はしない" },
          { id: "shoes", text: "歩きやすい靴・飲み物・脱ぎやすいアウター。ドレスコードに乗るなら薔薇や青を少し" },
          { id: "offline", text: "サイトをホーム画面に追加し、練習したい曲を一度開いておいた（電波が弱い待機列でも復習できる）" },
          { id: "seat", text: "自分の席が会場のどこか、どの入口から入るか確認し、席までの道を一度歩いてみた", link: "venue/ariake-arena/", linkText: "有明アリーナ没入ビュー", home: false }
        ],
        rules: [
          {
            id: "rule-photo",
            warn: true,
            title: "撮影・録音・録画は**禁止**",
            body: "入場から退場まで**撮影できません**。開演前の無人ステージも**NG**。",
            points: ["スマホはマナーモードにしてカバンへ", "記念撮影は会場外の看板やフォトスポットで"]
          },
          {
            id: "rule-binoculars",
            warn: true,
            title: "双眼鏡は**持ち込み禁止**",
            body: "Ado は顔を公開していないため、**双眼鏡の持ち込み・使用が禁止**されています。",
            points: ["双眼鏡・単眼鏡・オペラグラスは**すべてNG**"]
          },
          {
            id: "rule-penlight",
            title: "公式ペンライトは制御あり自動・なし手動",
            body: "無線制御のある公演は開演前に公式アプリで座席登録すれば自動で変色。制御がない公演は下の色表や周りに合わせて手動切替（迷ったときや MC 中は青）。",
            points: ["単4形3本＋予備を準備。無線制御公演は入場前のリハ制御で電池が減ることがあるため、着席してから電池を入れると安心", "ストラップを手首へ。「大進化！キラキラペンライト」の下部パーツは外して軽く振れ、終演後は銀テープ入れにもなる", "早めに入場すると場内アナウンスで点灯チェックができる", "自宅練習ではPC用アプリ PenlightSync（トップページから入手）を入れ、曲練習ツールや3D会場「調整」のペンライト連動をオンにすると実物も拍に合わせて自動変色"]
          },
          {
            id: "rule-dresscode",
            title: "ドレスコード「薔薇」",
            body: "青薔薇に限らず薔薇モチーフ（アクセ・Tシャツ・タトゥーシール・造花など）があればOK。青系コーデも人気ですが強制ではなく動きやすさが一番。",
            points: ["ほぼ立ちっぱなしなので歩きやすい靴で（厚底は周囲の足を踏まないよう注意）", "場内は熱気で暑くなりやすいため、脱ぎやすいアウターやロッカー活用がおすすめ", "大きな帽子や髪飾りは後ろの視界を遮るので開演前に外しましょう"]
          },
          {
            id: "rule-etiquette",
            title: "Ado に合わせればOK、視界の配慮も",
            body: "ノリ方に絶対の正解はありません。Ado が煽ったら一緒に声と手拍子を、静かに聴くだけでも全く問題なし。",
            points: ["合唱パート以外でずっと歌い続けるのは生歌を聴きたい人の妨げになりがち。MC で真剣な話のときも声出しは控えめに", "ペンライトを頭上に掲げ続けず、うちわ等の大きなものは胸の高さまで", "主旋律もコーラスも抜ける箇所は客席が歌う合図のことが多く、速い曲のイントロ・間奏は「ハイ！ハイ！」や手拍子が定番"]
          }
        ],
        colorsTitle: "全曲ペンライト色",
        colorsSub: "無線制御があれば自動で色が変わります。ないときはこの表で切り替え。曲名をタップすると MV で練習できます。",
        mustTag: "必修",
        legendMust: "必修曲",
        legendDots: "小さな点：その曲で使うほかの色",
        songsN: "{0}曲",
        noneName: "指定なし",
        noneHint: "無線制御か照明に合わせて",
        colorsNote: "複数の色を使う曲は最初の主色の欄にまとめています。ファン有志の非公式おすすめなので、無線制御があるときは制御に従ってください。ライブ情報がまだない曲は載せていません。",
        ctaHome: "曲一覧から選んで練習（{all}曲）",
        toColors: "曲ごとのペンライト色へ",
        faqTitle: "よくある質問",
        faqSub: "初めての人によく聞かれること",
        faqs: [
          { q: "公式ペンライトを買えなかったら？", a: "各公演の主催者案内を確認してください。機種の制限がない公演なら、市販の汎用ペンライトや過去の公式ペンライトでも使えます（無線制御中は周りの色に合わせて）。一方、「大進化！割とデカいかも？！キラキラペンライト」のみ使用可と指定されている公演では、対象モデルの購入が必要です。ペンライトがなくても手拍子で十分楽しめます。" },
          { q: "曲のペンライト色を忘れたら？", a: "無線制御があれば公式ペンライトが自動で変わるので覚える必要はありません。制御がないときもステージ照明や周りに合わせれば大丈夫。迷ったときや MC 中は Ado のイメージカラーの青に。公演中はスマホをしまってライブに集中しましょう。" },
          { q: "当日は何時頃に着けばいい？物販整理券や早め入場のコツは？", a: "現地物販は LINE やクラウドナインアプリで整理券が出る公演が多いため事前確認を。会場周辺の飲食店やロッカーは昼頃に埋まりやすく、電波も弱くなりがちなので同行者と集合場所を決めておくと安心です。開場に合わせて早めに入場すると、点灯チェックや開演前 inst・会場企画も楽しめます。" },
          { q: "初めての Ado ライブ、まずどの曲を練習すればいい？", a: "まずはトップページで「必修」マークの{mustN}曲：{must}。披露される機会が多く、手拍子・コール・合唱も充実しているので、押さえておくと本番で乗りやすくなります。" },
          { q: "このページのペンライト色やライブ情報は公式？", a: "公式ではありません。ファンがまとめたおすすめ色・参戦メモで、オリジナル曲やマナーの一部は主にじゅん🌝ぴさんの note を参考にしています。無線制御があるときは制御に従い、最新ルールは公式案内をご確認ください。" }
        ],
        linkFoot: "初心者ガイド＆ペンライト色",
        homeTitle: "初心者ガイド",
        homeSub: "初めてのAdoライブなら、出発前にここだけチェック",
        homePrep: "出発前の注意",
        homeMore: "初心者ガイドと全曲のペンライト色を見る",
        homePrepSub: "出発前にひとつずつチェック。",
        // 首頁用的短版（標題、說明、重點）；沒寫的欄位沿用上面 rules 的完整版。完整版留給新手須知頁
        homeRules: {
          "rule-photo": { title: "撮影・録音・録画は**禁止**", body: "入場から退場まで**撮影NG**。無人のステージもダメです。", points: ["スマホはマナーモードでカバンへ", "記念撮影は会場外の看板で"] },
          "rule-binoculars": { title: "双眼鏡は**持ち込み禁止**", body: "Ado は顔を公開していないため、**持ち込みも使用も禁止**。", points: ["単眼鏡・オペラグラスも**NG**"] },
          "rule-penlight": { title: "ペンライトは制御あり自動・なし手動", body: "制御公演は公式アプリで座席登録すれば自動変色。制御なしは手動切替。", points: ["単4電池3本＋予備（着席後に装着）", "ストラップ必須・迷ったら青"] },
          "rule-dresscode": { title: "ドレスコード「青い薔薇」", body: "青や薔薇を少し取り入れればOK。強制ではありません。", points: ["ほぼ立ちっぱなし。歩きやすい靴で", "大きな帽子は控えめに"] },
          "rule-etiquette": { title: "Ado の煽りに合わせて", body: "コールは全部覚えなくて大丈夫。Ado が煽るところで一緒に。", points: ["曲中に急に叫ばない", "ペンライトを頭上に掲げ続けない"] }
        },
        // 首頁門票上的勾選項目短版（id 跟 checks 一樣，勾選紀錄共用）
        homeChecks: {
          ticket: "電子チケット・充電・モバイルバッテリー",
          battery: "ペンライトに電池、予備も",
          strap: "ペンライトにストラップ",
          pair: "ペンライトの連携（無線制御の公演）",
          binoculars: "双眼鏡は持っていかない",
          silent: "スマホはマナーモードでカバンへ",
          shoes: "歩きやすい靴",
          offline: "ホーム画面に追加・練習したい曲を一度開く"
        },
        linkTour: "ライブ初心者ガイドとペンライト色を見る",
        llms: "ライブ初心者ガイド＆ペンライト色早見表"
      }
    }
  };

  return { GUIDE };
});
