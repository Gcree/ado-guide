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
    updated: "2026-12-09",
    copy: {
      zh: {
        title: "Ado 演唱會新手須知＆全曲手燈顏色｜禁止事項與中控",
        desc: "第一次去 Ado 演唱會先看這頁：場內全程禁止拍照錄影、不能帶望遠鏡、官方手燈中控和藍色玫瑰 Dress Code，再附上每首歌的手燈顏色。",
        shortName: "新手須知＆手燈顏色",
        badge: "第一次去演唱會",
        h1: "Ado 演唱會新手須知＆手燈顏色",
        lead: "第一次參加 Ado 演唱會？出發前先看過下面幾條現場規定，再對照每首歌的手燈顏色。應援不用全部背熟，跟著 Ado 的帶動和周圍氣氛就好。",
        nav: "本頁導覽",
        mapLabel: "這頁有什麼",
        rulesTitle: "現場規定",
        rulesCount: "{0} 條",
        warnTag: "禁止",
        rulesNote: "各場規定可能略有不同，出發前請再確認該場官方網站與票券上的注意事項。",
        // 出發檢查清單：勾選紀錄只存在使用者這台裝置（localStorage「guide-check」），id 不要隨便改，改了舊的勾選會不見
        // link／linkText：項目後面接一個站內連結（例如 3D 場館頁）；home: false 的項目不放進首頁的門票清單
        checkTitle: "出發檢查清單",
        checkCount: "{0} 項",
        checkSub: "出門前逐項勾一下，勾選紀錄只存在這台裝置。",
        checkDone: "已完成 {0}／{1}",
        checkAll: "全部準備好了，出發吧！",
        checkReset: "全部重勾",
        // 動作試看（不用開影片）：hits 是一小節四拍裡哪幾拍要做（1＝做），示範每分鐘 120 拍、兩小節
        tryTitle: "應援動作試看",
        tryCount: "{0} 種",
        trySub: "不用開影片，點一下就能看到每種動作的節奏；開著聲音會聽到拍點（每分鐘 120 拍，示範兩小節）。",
        trySound: "聲音",
        tryIdle: "點右邊任一個動作開始示範",
        tryCall: "Hey!",
        tryActs: [
          { id: "clap", act: "clap", name: "拍手", how: "每一拍都拍：1・2・3・4", hits: "1111" },
          { id: "offbeat", act: "clap", name: "反拍拍手", how: "空・拍・空・拍：只在第 2、4 拍拍", hits: "0101" },
          { id: "call", act: "call", name: "喊聲", how: "跟著拍子喊短句，常見是第 1、3 拍", hits: "1010" },
          { id: "wave", act: "wave", name: "揮手", how: "手舉高，兩拍往一邊揮", hits: "1010" },
          { id: "jump", act: "jump", name: "跳躍", how: "每拍跳一下，落地踩在拍子上", hits: "1111" },
          { id: "sing", act: "sing", name: "大合唱", how: "手燈舉高跟著一起唱，身體慢慢晃", hits: "1000" }
        ],
        penTitle: "手燈試色",
        penHint: "點一個顏色，手燈和背景光會跟著換色，下面對應的那一列也會標出來。",
        penNow: "{0}：{1} 首",
        checks: [
          { id: "ticket", text: "電子票券打得開，手機充飽電、帶行動電源" },
          { id: "battery", text: "手燈電池裝好（常見為 3 顆 4 號 AAA），另帶一組備用" },
          { id: "strap", text: "手燈套上手繩" },
          { id: "pair", text: "照官方公告完成手燈綁定（有中控的場次）" },
          { id: "binoculars", text: "沒帶望遠鏡" },
          { id: "silent", text: "手機轉靜音，進場後收進包包，全程不拍照錄影" },
          { id: "shoes", text: "穿好走的鞋；想配合 Dress Code 就帶點藍色或玫瑰" },
          { id: "offline", text: "網站加到主畫面、先開過想練的歌，排隊時收訊差也能複習" },
          { id: "seat", text: "看過自己的座位在場館哪裡、從哪個入口進，先走一次怎麼到座位", link: "venue/ariake-arena/", linkText: "有明アリーナ 3D 場館", home: false }
        ],
        rules: [
          {
            id: "rule-photo",
            warn: true,
            title: "場內**禁止**拍照、錄音、錄影",
            body: "從進場到散場全程**不能拍**，開演前拍座位或空舞台也**不行**，被工作人員發現會立即制止。",
            points: ["進場前手機轉靜音並收進包包", "想拍照留念，請到場外拍看板或布置"]
          },
          {
            id: "rule-binoculars",
            warn: true,
            title: "**不能**帶望遠鏡",
            body: "由於 Ado 不公開長相，演唱會注意事項明文**禁止攜帶與使用望遠鏡**。",
            points: ["雙筒、單筒、看劇用的小望遠鏡都**不行**，直接不要帶"]
          },
          {
            id: "rule-penlight",
            title: "官方手燈有中控，不用自己切",
            body: "近年巡演常指定使用最新款官方手燈（如「大進化！割とデカいかも？！キラキラペンライト」）。開演前以官方 App 綁定座位後，場內會由中控統一變色。",
            points: ["常見規格為 3 顆 4 號（AAA）鹼性電池，建議多帶一組備用", "務必套上手繩，揮舞時才不會甩飛", "沒開中控時，可照下方手燈顏色切換，或跟著周圍觀眾就好"]
          },
          {
            id: "rule-dresscode",
            title: "Dress Code「藍色玫瑰」",
            body: "官方慣例會鼓勵穿搭帶點藍色或玫瑰元素（藍色服飾、玫瑰飾品等），但並非強制規定，穿得輕鬆好活動最重要。",
            points: ["演出過程多數時間會站著，建議穿好走的鞋", "避免過大的帽子或頭飾，以免擋到後方觀眾視線"]
          },
          {
            id: "rule-etiquette",
            title: "應援跟著 Ado 及現場人員",
            body: "不用把所有口號都背起來，Ado 帶動的時候一起喊、一起拍手就好。也可以跟著周遭的人一起，曲中切記不要突兀大喊。",
            points: ["喊聲與拍手留在間奏和 Ado 帶動的段落", "手燈別長時間舉過頭頂，避免擋住後排視線"]
          }
        ],
        colorsTitle: "全曲手燈顏色",
        colorsCount: "{n} 色・{songs} 首",
        colorsSub: "整理目前已有現場資料的曲目代表色；沒開中控時可照這裡切，點任一歌名就能直接開 MV 練應援。",
        mustTag: "必練",
        legendMust: "必練曲",
        legendDots: "小色點：這首還會用到的其他顏色",
        songsN: "{0} 首",
        noneName: "未指定",
        noneHint: "跟著中控或舞台燈光",
        colorsNote: "用到多種顏色的歌會放在第一個主色那一列。顏色為粉絲整理的現場推薦，並非官方指定；有開中控時一切以中控為準，尚無現場資料的歌不會列入。",
        ctaHome: "到歌曲練習挑歌練（{all} 首）",
        faqTitle: "常見問題",
        faqCount: "{0} 題",
        faqs: [
          { q: "沒買到官方手燈怎麼辦？", a: "要看該場主辦單位的說明：如果沒有限制手燈款式，可以使用市售通用手燈，或是 Ado 以往出過的官方手燈（中控時再跟著周圍換色）；但如果明文限定只能使用「大進化！割とデカいかも？！キラキラペンライト」，就需要另外購入。沒有手燈也沒關係，空手拍手一樣能盡興參與。" },
          { q: "忘記某首歌的手燈顏色怎麼辦？", a: "有開中控的話官方手燈會自動變色，完全不用記；沒開中控就看舞台燈光或跟著旁邊的人換色就好。開演後把手機收好，專心享受現場最重要。" },
          { q: "第一次去要先練哪幾首？", a: "建議先練首頁標「必練」的 {mustN} 首：{must}。這幾首演唱會出現頻率高，拍手、喊聲、大合唱也最多，練熟後大多數曲目都能輕鬆跟上。" },
          { q: "可以帶望遠鏡、用手機拍嗎？", a: "**不行**。Ado 的演唱會**禁止**攜帶與使用望遠鏡；場內從進場到散場全程**禁止**拍照、錄音、錄影，開演前拍空舞台也**不行**。詳細規定請以各場官方公告為準。" },
          { q: "演唱會也會唱翻唱嗎？", a: "會。Ado 的演唱會常穿插翻唱曲，2027 年的「歌ってみた」巡迴更是以翻唱為主。這頁收錄了 {covers} 首已確認應援的翻唱，更多翻唱曲目可以到 2027 翻唱巡迴預習頁查看。" },
          { q: "這頁的手燈顏色是官方的嗎？", a: "不是。這是粉絲整理的推薦顏色，原創曲主要參考じゅん🌝ぴ在 note 上的整理。現場有開中控時以中控為準；尚無現場資料、僅屬推測的顏色不會放上來。" }
        ],
        toTour: "看 2027 翻唱巡迴預習",
        // 其他頁面導過來的連結文字
        linkFoot: "新手須知＆手燈顏色",
        linkHome: "第一次去演唱會？先看新手須知和手燈顏色",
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
          "rule-penlight": { title: "手燈有中控，不用自己切", body: "開演前用官方 App 綁定座位，場內會統一變色。", points: ["電池 3 顆 4 號，多帶一組", "記得套上手繩"] },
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
        title: "Ado Concert Beginner Guide & Lightstick Color Cheat Sheet",
        desc: "First Ado concert? The rules that matter (no photos, no binoculars, penlight sync, blue-rose dress code) plus the penlight color for every song.",
        shortName: "Beginner Guide & Colors",
        badge: "First concert",
        h1: "Ado Concert Beginner Guide & Lightstick Colors",
        lead: "Heading to your first Ado concert? Check the venue rules below, then browse each song's penlight color. You don't need to memorize every chant — just follow Ado and the crowd.",
        nav: "On this page",
        mapLabel: "Page overview",
        rulesTitle: "Venue Rules",
        rulesCount: "{0} rules",
        warnTag: "Banned",
        rulesNote: "Rules can vary by show. Double-check the official website and your ticket guidelines before you go.",
        checkTitle: "Pre-Show Checklist",
        checkCount: "{0} items",
        checkSub: "Tick each item before you head out. Your checks are saved on this device only.",
        checkDone: "{0} of {1} done",
        checkAll: "All set — enjoy the show!",
        checkReset: "Uncheck all",
        tryTitle: "Try the Moves",
        tryCount: "{0} moves",
        trySub: "No video needed — tap a move to see its rhythm. With sound on you'll hear the beat (120 BPM, two bars).",
        trySound: "Sound",
        tryIdle: "Tap a move to start the demo",
        tryCall: "Hey!",
        tryActs: [
          { id: "clap", act: "clap", name: "Clap", how: "Clap on every beat: 1 · 2 · 3 · 4", hits: "1111" },
          { id: "offbeat", act: "clap", name: "Off-beat clap", how: "Rest · clap · rest · clap — only on beats 2 and 4", hits: "0101" },
          { id: "call", act: "call", name: "Call", how: "Shout short phrases on the beat, usually 1 and 3", hits: "1010" },
          { id: "wave", act: "wave", name: "Wave", how: "Arms up, sway to one side every two beats", hits: "1010" },
          { id: "jump", act: "jump", name: "Jump", how: "Jump every beat and land on the beat", hits: "1111" },
          { id: "sing", act: "sing", name: "Sing-along", how: "Penlight up, sing along and sway slowly", hits: "1000" }
        ],
        penTitle: "Penlight color tester",
        penHint: "Tap a color — the penlight and background glow switch to it, and the matching row below lights up.",
        penNow: "{0}: {1} songs",
        checks: [
          { id: "ticket", text: "E-ticket opens; phone fully charged, power bank packed" },
          { id: "battery", text: "Penlight batteries in (usually 3 × AAA), plus a spare set" },
          { id: "strap", text: "Wrist strap attached to your penlight" },
          { id: "pair", text: "Penlight paired as the official notice says (shows with central control)" },
          { id: "binoculars", text: "No binoculars in your bag" },
          { id: "silent", text: "Phone on silent and put away inside — no photos or video" },
          { id: "shoes", text: "Comfortable shoes; a touch of blue or roses if you're joining the dress code" },
          { id: "offline", text: "Site added to your home screen and songs opened once, so you can review in the queue even with weak signal" },
          { id: "seat", text: "Checked where your seat is, which gate to use, and walked the route once", link: "venue/ariake-arena/", linkText: "Ariake Arena 3D venue", home: false }
        ],
        rules: [
          {
            id: "rule-photo",
            warn: true,
            title: "**No** photos, audio or video",
            body: "Strictly **not allowed** from entry to exit — even photos of your seat or the empty stage before the show are **banned**, and staff will intervene.",
            points: ["Silence your phone and keep it tucked in your bag", "Take souvenir photos at the signage or displays outside the hall"]
          },
          {
            id: "rule-binoculars",
            warn: true,
            title: "**No** binoculars",
            body: "Ado keeps her face private, so concert guidelines strictly **ban bringing or using binoculars**.",
            points: ["Binoculars, monoculars and opera glasses are **all banned** — leave them at home"]
          },
          {
            id: "rule-penlight",
            title: "Official penlight: central control handles the colors",
            body: "Recent tours often specify the latest official model (such as “Daishinka! Warito Dekai kamo?! Kirakira Penlight”). Pair it to your seat in the official app before doors, and venue wireless control will sync its colors automatically.",
            points: ["Usually takes 3 AAA alkaline batteries — bring a spare set", "Loop the wrist strap on so it can't slip out", "When central control is off, switch using the colors below or match the crowd"]
          },
          {
            id: "rule-dresscode",
            title: "Dress code: blue roses",
            body: "Fans traditionally wear a touch of blue or a rose motif — a blue outfit, rose hair clip or small accessory. It's completely optional, so wear whatever feels comfortable.",
            points: ["You'll be standing most of the show, so wear comfortable shoes", "Skip tall hats or large headpieces that block people behind you"]
          },
          {
            id: "rule-etiquette",
            title: "Follow Ado, staff & the crowd",
            body: "You don't need every chant memorized — clap and call out when Ado leads, or simply follow the people around you. Avoid shouting abruptly in the middle of songs.",
            points: ["Save calls and claps for interludes and the moments Ado cues", "Avoid holding your penlight above your head for long stretches"]
          }
        ],
        colorsTitle: "Penlight Colors for Every Song",
        colorsCount: "{n} colors · {songs} songs",
        colorsSub: "Confirmed live colors for every documented song. Switch to these when central control is off, or tap any title to practice with its MV.",
        mustTag: "must-learn",
        legendMust: "Must-learn song",
        legendDots: "Small dots: the song's other colors",
        songsN: "{0} songs",
        noneName: "Unspecified",
        noneHint: "Follow central control or the stage lights",
        colorsNote: "Multi-color songs are grouped under their primary color. Colors are fan-compiled recommendations, not official rules; follow central control whenever active. Songs without live data yet are omitted.",
        ctaHome: "Pick songs to practice ({all})",
        faqTitle: "FAQ",
        faqCount: "{0} questions",
        faqs: [
          { q: "What if I don't have the official penlight?", a: "Check the organizer's rules for your show. If there is no model restriction, you can bring a generic color-changing penlight or a previous official Ado penlight (and match the crowd during central control). If the show restricts attendees strictly to “Daishinka! Warito Dekai kamo?! Kirakira Penlight” (大進化！割とデカいかも？！キラキラペンライト), you will need to buy that model — or simply enjoy the show clapping along without one." },
          { q: "What if I forget a song's penlight color?", a: "With central control on, the official penlight switches automatically so there's nothing to memorize. Without it, just follow the stage lighting or the people around you and keep your phone put away during the show." },
          { q: "Which songs should I learn first?", a: "Start with the {mustN} must-learn songs on the home page: {must}. They appear most often on setlists and have the most claps, calls and sing-alongs." },
          { q: "Can I bring binoculars or film on my phone?", a: "**No.** Ado's concerts **ban** bringing and using binoculars, and photos, audio and video are **banned** from entry to exit — even of the empty stage before the show. Check each show's official notice for details." },
          { q: "Does Ado sing covers at concerts?", a: "Yes. Ado regularly includes covers, and the 2027 Utattemita tour centers on them. This page lists {covers} covers with confirmed chants; check the 2027 cover tour prep page for the rest." },
          { q: "Are these penlight colors official?", a: "No. They are fan recommendations, mainly based on Jun's notes on note.com for original songs. Follow central control whenever it's active; predicted colors without live data are not listed." }
        ],
        toTour: "2027 cover tour prep",
        linkFoot: "Beginner guide & penlight colors",
        linkHome: "First concert? Read the beginner guide and penlight colors",
        homeTitle: "Beginner Guide",
        homeSub: "Going to your first Ado concert? Read these before you head out",
        homePrep: "Before You Go",
        homeMore: "Full beginner guide and every song's penlight color",
        homePrepSub: "Tick these off before you leave.",
        // 首頁用的短版（標題、說明、重點）；沒寫的欄位沿用上面 rules 的完整版。完整版留給新手須知頁
        homeRules: {
          "rule-photo": { title: "**No** photos, audio or video", body: "**Not allowed** from entry to exit — not even the empty stage.", points: ["Silence your phone and bag it", "Take souvenir shots of the signs outside"] },
          "rule-binoculars": { title: "**No** binoculars", body: "Ado keeps her face private, so they're **officially banned**.", points: ["Opera glasses and monoculars **too**"] },
          "rule-penlight": { title: "Penlights are centrally controlled", body: "Pair your seat in the official app; colors change on their own.", points: ["Takes 3 AAA batteries — bring spares", "Use the wrist strap"] },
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
        badge: "初めてのライブ",
        h1: "Ado ライブ初心者ガイド＆ペンライト色早見表",
        lead: "初めての Ado ライブなら、出発前に下の会場ルールを押さえて、曲ごとのペンライト色をチェックしておきましょう。応援は全部覚えなくても、Ado の煽りと周りの空気に合わせれば大丈夫。",
        nav: "このページの目次",
        mapLabel: "このページの内容",
        rulesTitle: "会場ルール",
        rulesCount: "{0}項目",
        warnTag: "禁止",
        rulesNote: "公演ごとに細かな規定が異なる場合があります。出発前に公式サイトとチケットの注意事項を必ず確認してください。",
        checkTitle: "出発前チェックリスト",
        checkCount: "{0}項目",
        checkSub: "出発前にひとつずつチェック。チェック状態はこの端末にだけ保存されます。",
        checkDone: "{1}項目中 {0} 完了",
        checkAll: "準備完了！ライブを楽しんで！",
        checkReset: "チェックを外す",
        tryTitle: "応援アクションお試し",
        tryCount: "{0}種類",
        trySub: "動画なしでも、タップするとアクションのリズムが見られます。音を出すと拍が聞こえます（BPM 120・2小節）。",
        trySound: "サウンド",
        tryIdle: "右のアクションをタップしてデモ開始",
        tryCall: "Hey!",
        tryActs: [
          { id: "clap", act: "clap", name: "クラップ", how: "毎拍たたく：1・2・3・4", hits: "1111" },
          { id: "offbeat", act: "clap", name: "裏拍クラップ", how: "ウン・パン・ウン・パン：2拍目と4拍目だけ", hits: "0101" },
          { id: "call", act: "call", name: "コール", how: "拍に合わせて短く叫ぶ。1拍目と3拍目が多い", hits: "1010" },
          { id: "wave", act: "wave", name: "ウェーブ", how: "腕を上げて2拍ごとに左右へ振る", hits: "1010" },
          { id: "jump", act: "jump", name: "ジャンプ", how: "毎拍ジャンプ、着地を拍に合わせる", hits: "1111" },
          { id: "sing", act: "sing", name: "シンガロング", how: "ペンライトを掲げて一緒に歌い、ゆっくり揺れる", hits: "1000" }
        ],
        penTitle: "ペンライト色お試し",
        penHint: "色をタップすると、ペンライトと背景の光がその色に。下の対応する行もハイライトされます。",
        penNow: "{0}：{1}曲",
        checks: [
          { id: "ticket", text: "電子チケットが開ける・スマホは満充電、モバイルバッテリーも持った" },
          { id: "battery", text: "ペンライトに電池を入れた（多くは単4電池3本）、予備も1セット" },
          { id: "strap", text: "ペンライトにストラップを付けた" },
          { id: "pair", text: "公式の案内どおりペンライトの連携を済ませた（制御演出のある公演）" },
          { id: "binoculars", text: "双眼鏡は持っていない" },
          { id: "silent", text: "スマホはマナーモード、入場後はカバンへ。撮影・録音・録画はしない" },
          { id: "shoes", text: "歩きやすい靴。ドレスコードに乗るなら青やバラを少し" },
          { id: "offline", text: "サイトをホーム画面に追加し、練習したい曲を一度開いておいた（電波が弱い待機列でも復習できる）" },
          { id: "seat", text: "自分の席が会場のどこか、どの入口から入るか確認し、席までの道を一度歩いてみた", link: "venue/ariake-arena/", linkText: "有明アリーナ 3D会場", home: false }
        ],
        rules: [
          {
            id: "rule-photo",
            warn: true,
            title: "撮影・録音・録画は**禁止**",
            body: "入場から退場まで一切**撮影できません**。開演前の座席や無人のステージも**NG**で、見つかるとスタッフに制止されます。",
            points: ["入場前にスマホはマナーモードにしてカバンへ", "記念撮影は会場外の看板やフォトスポットで"]
          },
          {
            id: "rule-binoculars",
            warn: true,
            title: "双眼鏡は**持ち込み禁止**",
            body: "Ado は顔を公開していないため、ライブの注意事項で**双眼鏡の持ち込み・使用が禁止**されています。",
            points: ["双眼鏡・単眼鏡・オペラグラスは**すべてNG**。持参しないのが確実です"]
          },
          {
            id: "rule-penlight",
            title: "公式ペンライトは無線制御で自動",
            body: "近年のツアーでは最新公式モデル（「大進化！割とデカいかも？！キラキラペンライト」など）が指定される傾向があります。開演前に公式アプリで座席登録すると、本番中は無線制御で自動的に色が変わります。",
            points: ["単4形アルカリ電池3本を使うものが多いため、予備を持参すると安心", "ストラップを手首に通し、振った拍子に飛ぶのを防止", "無線制御がない場面では下のペンライト色や周りに合わせて切り替え"]
          },
          {
            id: "rule-dresscode",
            title: "ドレスコード「青い薔薇」",
            body: "青いアイテムや薔薇モチーフ（青い服、薔薇のヘアアクセや小物など）を取り入れるのが定番ですが、強制ではありません。動きやすい服装がいちばん。",
            points: ["立っている時間が長いため歩きやすい靴がおすすめ", "大きな髪飾りや帽子は後ろの人の視界を遮るので控えめに"]
          },
          {
            id: "rule-etiquette",
            title: "応援は Ado や会場の流れに合わせて",
            body: "コールをすべて暗記する必要はありません。Ado が煽ったときに一緒に声を出したり手拍子したり、周りの人に合わせて楽しむだけでOK。曲中に唐突な大声を出すのは控えましょう。",
            points: ["コールや手拍子は間奏や Ado が合図したところで", "ペンライトを頭上に掲げ続けると後列の視界を遮ります"]
          }
        ],
        colorsTitle: "全曲ペンライト色",
        colorsCount: "{n}色・{songs}曲",
        colorsSub: "ライブで確認できている曲ごとのイメージカラー一覧です。無線制御がないときの参考に、曲名をタップするとそのまま MV で練習できます。",
        mustTag: "必修",
        legendMust: "必修曲",
        legendDots: "小さな点：その曲で使うほかの色",
        songsN: "{0}曲",
        noneName: "指定なし",
        noneHint: "無線制御か照明に合わせて",
        colorsNote: "複数の色を使う曲は最初の主色の欄にまとめています。ファン有志の非公式おすすめなので、無線制御があるときは制御に従ってください。ライブ情報がまだない曲は載せていません。",
        ctaHome: "曲一覧から選んで練習（{all}曲）",
        faqTitle: "よくある質問",
        faqCount: "{0}問",
        faqs: [
          { q: "公式ペンライトを買えなかったら？", a: "各公演の主催者案内を確認してください。機種の制限がない公演なら、市販の汎用ペンライトや過去の公式ペンライトでも使えます（無線制御中は周りの色に合わせて）。一方、「大進化！割とデカいかも？！キラキラペンライト」のみ使用可と指定されている公演では、対象モデルの購入が必要です。ペンライトがなくても手拍子で十分楽しめます。" },
          { q: "曲のペンライト色を忘れたら？", a: "無線制御があれば公式ペンライトが自動で変わるので覚える必要はありません。制御がないときもステージ照明や周りに合わせれば大丈夫。公演中はスマホをしまってライブに集中しましょう。" },
          { q: "初めての Ado ライブ、まずどの曲を練習すればいい？", a: "まずはトップページで「必修」マークの{mustN}曲：{must}。披露される機会が多く、手拍子・コール・合唱も充実しているので、押さえておくと本番で乗りやすくなります。" },
          { q: "双眼鏡やスマホでの撮影はできる？", a: "**できません**。Ado のライブは双眼鏡の持ち込み・使用が**禁止**で、場内は入場から退場まで撮影・録音・録画**禁止**。開演前の無人ステージも撮れません。詳しくは各公演の公式案内を確認してください。" },
          { q: "カバー曲もライブで歌われる？", a: "歌われます。Ado のライブではカバーもよく披露され、2027 年の「歌ってみたツアー」はカバー中心です。このページには応援が確認できているカバー{covers}曲を掲載、そのほかは2027 歌ってみたツアー予習ページをご覧ください。" },
          { q: "このページのペンライト色は公式？", a: "公式ではありません。ファンがまとめたおすすめの色で、オリジナル曲は主にじゅん🌝ぴさんの note のまとめをもとにしています。無線制御があるときはそちらに従ってください。ライブでの情報がない予想の色は載せていません。" }
        ],
        toTour: "2027 歌ってみたツアー予習へ",
        linkFoot: "初心者ガイド＆ペンライト色",
        linkHome: "初めてのライブなら、初心者ガイドとペンライト色へ",
        homeTitle: "初心者ガイド",
        homeSub: "初めてのAdoライブなら、出発前にここだけチェック",
        homePrep: "出発前の注意",
        homeMore: "初心者ガイドと全曲のペンライト色を見る",
        homePrepSub: "出発前にひとつずつチェック。",
        // 首頁用的短版（標題、說明、重點）；沒寫的欄位沿用上面 rules 的完整版。完整版留給新手須知頁
        homeRules: {
          "rule-photo": { title: "撮影・録音・録画は**禁止**", body: "入場から退場まで**撮影NG**。無人のステージもダメです。", points: ["スマホはマナーモードでカバンへ", "記念撮影は会場外の看板で"] },
          "rule-binoculars": { title: "双眼鏡は**持ち込み禁止**", body: "Ado は顔を公開していないため、**持ち込みも使用も禁止**。", points: ["単眼鏡・オペラグラスも**NG**"] },
          "rule-penlight": { title: "ペンライトは無線制御で自動", body: "開演前に公式アプリで座席登録すれば、色は自動で変わります。", points: ["単4電池3本。予備もあると安心", "ストラップは手首に"] },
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
