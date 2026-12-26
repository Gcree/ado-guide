// 巡演專頁資料：由 scripts/build.mjs 讀取並自動生成中／英／日三語靜態頁（tour/<id>/、en/tour/<id>/、jp/tour/<id>/）
// 歌曲資訊（歌名、縮圖、手燈色、應援重點）皆從 songs.js 自動連動，這裡只填巡演場次、預熱分組曲目 ID 與開演後各場的實際歌單。
//
// 巡演頁是固定模板：下一次巡演或演唱會照下面這一筆複製一份、改資料就好，版面不用動。頁面由上往下是
//   滿版主視覺（MV 封面排成會翻滾的一圈、開練按鈕、開演倒數到秒）→ 本頁導覽
//   → ① 場次（shows，一場一張通行證掛在吊繩上，翻面是加入行事曆、3D 看座位、開演後的歌單）
//   → ② 官方公演與入場須知（copy.<語言>.notice，選填）
//   → ③ 預熱（groups 每組一排）＋站長私心想聽（wishlist）→ ④ 更多歌曲（more）→ ⑤ 常見問題（copy.faqs）
// 版面設定（都可以不寫）：
//   theme      主視覺聚光燈、光暈的兩個顏色 { a, b }
//   hero       主視覺轉盤上的歌（歌曲 ID）；沒寫就用預熱歌單前面有 MV 的歌
//   more       「更多歌曲」那段放什麼：covers＝本站其他翻唱（扣掉預熱已列的）、originals＝其他原創曲；不寫就不放這段
//   noticeUrl  官方公演須知／注意事項公告連結（有 copy.<語言>.notice 時顯示於右上角）
//   copy.<語言>.heroName  主視覺大標題，用 | 標出可以換行的地方（日文不會從詞中間斷開）；沒寫就用 name
//   copy.<語言>.tips[].ico  小提醒卡上的圖：penlight（會換色的手燈）、call（麥克風）、play（播放鍵），沒寫用 i
(function (root, factory) {
  if (typeof module === "object" && module.exports) module.exports = factory();
  else root.ADO_TOURS = factory();
})(this, function () {
  const TOURS = [
    {
      id: "utattemita-2027",
      updated: "2026-12-26",
      startDate: "2027-01-10",
      endDate: "2027-02-28",
      // 首頁入口橫幅顯示用（只顯示第一個 active: true 的巡演）
      active: true,
      officialUrl: "https://www.universal-music.co.jp/ado/",
      noticeUrl: "https://ado-dokidokihimitsukichi-daigakuimo.com/articles/news/araRT8KnX2uFpwR4Btj8HZBN",
      theme: { a: "#3d8bff", b: "#ff5c9a" },
      more: "covers",
      copy: {
        zh: {
          badge: "10 週年翻唱巡迴",
          name: "Adoの歌ってみたツアー2027",
          heroName: "Adoの歌ってみた|ツアー2027",
          shortName: "翻唱巡迴 2027",
          bannerTag: "2027 巡迴預習",
          bannerTitle: "Ado 歌ってみた翻唱巡迴 2027 歌單預習",
          bannerSub: "2027/01/10 東京開唱・兩張翻唱專輯與 YouTube 翻唱分組整理，不暴雷",
          bannerCta: "預習",
          title: "Ado 歌ってみた巡迴 2027 歌單預習與應援指南｜翻唱專輯《その２》",
          desc: "Ado 歌い手活動 10 週年「Adoの歌ってみたツアー2027」（東京・大阪・愛知 6 公演）歌單預習與入場須知：收錄官方手燈（無中控連動、歷代 5 款可用）、Tixplus 臉部辨識入場與 VIP 特典重點，並可一鍵連播練習兩張《歌ってみたアルバム》與 YouTube 翻唱。",
          heroLead: "紀念歌い手活動 10 週年的翻唱巡迴，1/10 紀念日當天開唱。開演前照預熱歌單練，開演後照你那一場的歌單練。",
          warmTitle: "預熱",
          warmSub: "還不知道歌單，建議照這個順序練：《その２》→ 近期翻唱 → 第 1 張 → 熱門翻唱。",
          showsTitle: "場次與歌單",
          showsSub: "點通行證翻面：加入行事曆、3D 看座位；開演後也能照那一場的歌單練。",
          notice: {
            eyebrow: "Official notice · 2026/12/26",
            title: "公演與入場須知",
            sub: "依 2026/12/26 官方公告整理重點：本巡演無手燈無線中控、全面禁帶望遠鏡，入場採 Tixplus 臉部辨識。",
            sourceLabel: "官方公告原文",
            cards: [
              {
                tone: "alert",
                wide: true,
                chips: true,
                kicker: "PENLIGHT · 無中控連動",
                title: "本巡演無手燈無線中控，須自行切換顏色",
                lead: "以下歷代 5 款 Ado 官方手燈皆可攜帶（可帶多支，使用時請勿遮擋他人視線）；嚴禁非官方手燈與螢光棒。",
                points: [
                  "ローズペンライト（喜劇／カムパネルラ）",
                  "夜空を照らすペンライト（蜃気楼）",
                  "クールにキメてこっ★ペンライト（マーズ）",
                  "流石に多いカナ？でもかわいいでしょう⁈ペンライト（モナ・リザの横顔）",
                  "大進化！割とデカいかも？！キラキラペンライト（Hibana／よだか／Ao 等現行款）"
                ]
              },
              {
                tone: "info",
                kicker: "TICKET & ENTRY",
                title: "開演前 5 天顯示座位・Tixplus 臉部辨識入場",
                lead: "本巡演為特定興行入場券，嚴禁轉售或轉讓，僅限票面記載本人透過 Tixplus App 臉部辨識入場。",
                points: [
                  "各公演開演前 5 天於電子票顯示座位號碼",
                  "入場須配合手荷物安檢，請提早到場；禁止再入場、禁止飲酒入場",
                  "散場實施規制退場，請留在座位上待工作人員引導離場"
                ],
                links: [
                  { label: "Tixplus 臉部辨識與電子票說明", url: "https://tixplus.jp/feature/ado/dticket/" }
                ]
              },
              {
                tone: "warn",
                kicker: "PROHIBITED & ETIQUETTE",
                title: "全面禁帶望遠鏡與大型行李",
                lead: "為防範錄影型望遠鏡偷拍，無論款式或有無錄影功能，所有望遠鏡一律禁止帶入場（安檢會擋下）。",
                points: [
                  "禁帶行李箱等大型行李（場內無寄放服務，請使用車站或周邊置物櫃；勿放置於地面或走道）",
                  "可於原位站立觀賞，但禁止踏出走道或往前衝；禁應援板與扇子，並留意高鞋或髮型不遮擋後方視線",
                  "歡迎歡呼與喊聲（請勿過度嘶吼）；現場有官方影像收錄，觀眾可能入鏡",
                  "不收禮物、信件與粉絲企劃（聯署本、布條等）；周邊禁無許可發放／交換、陳列、席地而坐、亂丟垃圾與無斷停車"
                ]
              },
              {
                tone: "perk",
                kicker: "VIP PERK & DRESS CODE",
                title: "VIP 特典、服裝規範與 Dress Code",
                lead: "VIP 席特典為「歌い手 10 週年紀念房間燈」（組裝式，本體約 W11.5×H14.5cm／外盒約 16×16×7cm）。",
                points: [
                  "Dress Code 為「薔薇」（薔薇飾品、服飾或 Ado 官方週邊皆可，非強制入場條件，安全為主）",
                  "僅允許穿著官方「なりきりお衣装 part.1」入場，禁止其他 Cosplay 服裝",
                  "場內無更衣室與化妝區，請在家或飯店換妝完成；嚴禁於場館、車站或商場廁所更衣或久占補妝",
                  "搭乘大眾運輸請外搭外套保暖；場地內禁止集團攝影會等行為"
                ]
              },
              {
                tone: "more",
                kicker: "GOODS · FLOWERS · CONTACT",
                title: "二創規範、祝花條件與各站聯絡窗口",
                lead: "Adoart 二創圖可照常發 SNS，但禁止以官方照片／Logo／封面／MV 角色或二創製作、販售或印製非官方週邊（含委託印刷）。",
                points: [
                  "祝花須自行安排回收（場館不代為處理）；限高 180 × 底寬 40 × 深 40 cm 內、自立式單組，禁電源或開關裝飾",
                  "東京（1/10–11 有明アリーナ）：Disk Garage（info.diskgarage.com）",
                  "大阪（1/30–31 Asueアリーナ大阪）：Kyodo Information（0570-200-888）",
                  "愛知（2/27–28 ポートメッセなごや 第1展示館）：Sunday Folk Promotion（052-320-9100）"
                ],
                links: [
                  { label: "東京窗口 Disk Garage", url: "https://info.diskgarage.com/" }
                ]
              }
            ]
          },
          tipsTitle: "現場小提醒",
          tips: [
            {
              ico: "penlight",
              title: "本巡演沒有無線中控，手燈要自己切",
              body: "官方已公告本巡演無手燈無線中控連動，需自行切換顏色；歷代 5 款 Ado 官方手燈皆可帶入場。有標示顏色的翻唱照本站顏色切即可；未標示顏色的曲目代表還沒有現場資料，跟著舞台燈光或周圍觀眾就好。"
            },
            {
              ico: "call",
              title: "沒有固定 Call 就別硬喊",
              body: "本站沒標應援的歌，代表還沒有現場資料。跟著節奏搖手燈就好，副歌拍手或 Ado 帶動時再一起互動。"
            },
            {
              ico: "play",
              title: "按「練這組」就直接開練",
              body: "會從清單第一首開始，上一首／下一首照清單走。回到首頁，這份清單還在，可以存成自己的待練清單；電腦版可搭配 PenlightSync 自動切手燈顏色。"
            }
          ],
          faqTitle: "常見問題",
          faqs: [
            {
              q: "「Adoの歌ってみたツアー2027」跟一般巡演有什麼不同？",
              a: "官方公告的說法是紀念 Ado 歌い手活動 10 週年的「歌ってみた」巡演，首場 2027 年 1 月 10 日正是歌い手活動 10 週年紀念日。實際會唱哪些歌，官方沒有公布。《Adoの歌ってみたアルバム その２》2026 年 12 月 23 日發行，官方公告沒有把專輯和巡演連在一起，所以本站把它當成預熱的一組，不代表一定會唱。"
            },
            {
              q: "預熱歌單會暴雷嗎？",
              a: "不會。預熱歌單只用兩張翻唱專輯（含《その２》官方公布的全 10 首曲目）、過去演唱會唱過的翻唱曲和 YouTube 上的翻唱整理，跟實際曲順無關。各場實際歌單要自己點開那一天才會看到。"
            },
            {
              q: "每一場的歌單都一樣嗎？",
              a: "不一定。每一場公開後會分開整理，同一個場館的 Day 1 和 Day 2 也分開列。歌單裡標「替換曲」的是不是每場都唱的歌；還沒公開的場次，可以先練「每場都唱」那份。"
            },
            {
              q: "這場巡演有手燈中控嗎？沒有標顏色的翻唱曲該舉什麼色？",
              a: "依 2026/12/26 官方公告，本巡演「沒有」手燈無線中控連動，需要自己切換顏色！歷代 5 款 Ado 官方手燈（喜劇／カムパネルラ、蜃気楼、マーズ、モナ・リザの横顔、以及 Hibana／よだか／Ao 現行款）都可以帶入場，嚴禁非官方手燈與螢光棒。有標顏色的曲目照本站切即可；未標顏色的歌代表還沒有現場資料，跟著舞台燈光或周圍觀眾換色就好。"
            },
            {
              q: "入場有什麼必看規定？可以帶望遠鏡、行李箱或 Cosplay 嗎？",
              a: "座位會在各公演開演前 5 天顯示於 Tixplus 電子票，入場須透過 Tixplus 臉部辨識並配合手荷物檢查（禁再入場、禁飲酒、散場規制退場）。所有望遠鏡（不論有無錄影功能）與行李箱等大型行李一律禁止帶入，場內不寄放行李。服裝方面僅允許穿著官方「なりきりお衣装 part.1」（場內外與車站商場廁所均禁更衣化妝）；Dress Code 為「薔薇」（非強制）。VIP 席特典為歌い手 10 週年紀念房間燈。"
            },
            {
              q: "《Adoの歌ってみたアルバム その２》的曲目都可以直接練嗎？",
              a: "專輯已於 2026 年 12 月 23 日發行，全 10 首曲目中已有 9 首收錄音源／MV 與同步歌詞，可直接照「翻唱專輯 その２」開練；僅 CD 限定 Bonus Track〈ゲレンデがとけるほど恋したい Live ver.〉尚未有公開影片，不會排進「練這組」的連播。巡演開唱後若有新確認的現場應援與手燈色會陸續補上。"
            }
          ]
        },
        en: {
          badge: "10th Anniversary Cover Tour",
          name: "Ado's \"Utattemita\" Tour 2027",
          shortName: "Utattemita Tour 2027",
          bannerTag: "2027 Tour Prep",
          bannerTitle: "Ado Utattemita Cover Tour 2027 Setlist Prep",
          bannerSub: "Starts Jan 10, 2027 in Tokyo — spoiler-free prep from both cover albums and YouTube covers",
          bannerCta: "Prep",
          title: "Ado Utattemita Tour 2027 Setlist Prep & Venue Guidelines | Lightstick Colors",
          desc: "Practice and prepare for Ado's 10th anniversary Utattemita Tour 2027 (Tokyo, Osaka, Aichi — 6 shows): official venue & penlight guidelines (no wireless sync, all 5 official penlights allowed, Tixplus face recognition, VIP perk), plus spoiler-free warm-up playlists and per-show setlists.",
          heroLead: "A cover tour for Ado's 10th anniversary as an utaite, opening on the anniversary itself. Warm up with the prep list now; once shows start, practice the exact setlist of your day.",
          warmTitle: "Warm-up",
          warmSub: "No setlist yet — practice in this order: Album Vol. 2, recent covers, Album Vol. 1, then popular covers.",
          showsTitle: "Dates & Setlists",
          showsSub: "Tap a pass to flip it: add it to your calendar, see your seat in 3D, and practice that show's setlist once it's played.",
          notice: {
            eyebrow: "Official notice · Dec 26, 2026",
            title: "Attendance & Venue Guidelines",
            sub: "Key takeaways from the Dec 26, 2026 official announcement: no wireless penlight sync, all binoculars prohibited, and Tixplus face recognition entry.",
            sourceLabel: "Full official notice",
            cards: [
              {
                tone: "alert",
                wide: true,
                chips: true,
                kicker: "PENLIGHT · MANUAL SWITCH",
                title: "No wireless penlight sync — switch colors yourself",
                lead: "All 5 past and current official Ado penlights are permitted (multiple allowed within reason; keep others' views clear). Unofficial penlights and chemical glow sticks are prohibited.",
                points: [
                  "Rose Penlight (Kigeki / Campanella)",
                  "Penlight That Lights Up the Night Sky (Shinkirou / Mirage)",
                  "Let's Look Cool★ Penlight (Mars)",
                  "Maybe It's a Bit Too Much? But Isn't It Cute?! Penlight (Mona Lisa no Yokogao)",
                  "Great Evolution! Might Be Pretty Big?! Sparkly Penlight (Hibana / Yodaka / Ao & current)"
                ]
              },
              {
                tone: "info",
                kicker: "TICKET & ENTRY",
                title: "Seats shown 5 days prior · Tixplus face recognition",
                lead: "Tickets are Specified Entertainment Admission Tickets: resale or transfer is strictly prohibited, and only the named buyer may enter via Tixplus Face Photo Recognition.",
                points: [
                  "Seat numbers appear on your electronic ticket 5 days before each show",
                  "Baggage inspection at entry (arrive early); no re-entry and no entry if intoxicated",
                  "Staggered exit after the show — remain seated until guided by staff"
                ],
                links: [
                  { label: "Tixplus e-ticket & face recognition guide", url: "https://tixplus.jp/feature/ado/dticket/" }
                ]
              },
              {
                tone: "warn",
                kicker: "PROHIBITED & ETIQUETTE",
                title: "All binoculars and large luggage prohibited",
                lead: "To prevent illicit filming, all binoculars are prohibited regardless of type or recording capability (denied at baggage check).",
                points: [
                  "No suitcases or large bags (no venue luggage storage — use station/nearby coin lockers; do not place bags on floors or aisles)",
                  "Standing at your seat is allowed, but do not step into aisles or rush forward; no cheering boards/uchiwa fans, and mind tall footwear or hairstyles",
                  "Cheering and calls are welcome without excessive shouting; official video recording is scheduled and attendees may appear on camera",
                  "No presents, letters, or fan projects (message books/banners); no unauthorized handouts, trading, loitering, sitting, littering, or commercial parking around venues"
                ]
              },
              {
                tone: "perk",
                kicker: "VIP PERK & DRESS CODE",
                title: "VIP room light, cosplay rule & Rose dress code",
                lead: "VIP ticket holders receive the 10th Anniversary Room Light (assembly type, approx. W11.5 × H14.5 cm; box approx. 16 × 16 × 7 cm).",
                points: [
                  "Dress code is Roses (rose accessories, rose patterns, or official Ado merch — optional for fun, not required for entry)",
                  "Only the official \"Ado Costume Part. 1\" (なりきりお衣装 part.1) is permitted; other costumes are prohibited",
                  "No changing rooms or makeup areas — dress before arriving; changing or prolonged makeup in venue, station, or mall restrooms is strictly prohibited",
                  "Wear a jacket or coat over your costume in transit; no group photoshoots on venue grounds"
                ]
              },
              {
                tone: "more",
                kicker: "GOODS · FLOWERS · CONTACT",
                title: "Fan art rules, flower stands & local promoters",
                lead: "Posting Adoart fan illustrations on SNS is welcome, but making, selling, or distributing unofficial goods from official artwork/logos/MV characters or monetizing fan-art goods (including print-shop orders) is prohibited.",
                points: [
                  "Flower stands require pre-arranged pickup; max H180 × W40 × D40 cm, self-supporting single unit only, no powered or switch-operated decorations",
                  "Tokyo (Jan 10–11, Ariake Arena): Disk Garage (info.diskgarage.com)",
                  "Osaka (Jan 30–31, Asue Arena Osaka): Kyodo Information (0570-200-888)",
                  "Aichi (Feb 27–28, Port Messe Nagoya Hall 1): Sunday Folk Promotion (052-320-9100)"
                ],
                links: [
                  { label: "Tokyo contact: Disk Garage", url: "https://info.diskgarage.com/" }
                ]
              }
            ]
          },
          tipsTitle: "Quick Tips for the Show",
          tips: [
            {
              ico: "penlight",
              title: "No wireless sync — switch colors yourself",
              body: "Official guidelines confirm there is no synchronized (wireless control) penlight effect for this tour, and all 5 official Ado penlights are permitted. Use the colors listed on this site where available, and follow the stage lighting or the crowd for covers without live color data yet."
            },
            {
              ico: "call",
              title: "No set call? Don't force one",
              body: "If a song has no chants listed here, we don't have live data for it yet. Sway to the beat, and clap or join in when the chorus builds or Ado leads the crowd."
            },
            {
              ico: "play",
              title: "“Practice this set” starts right away",
              body: "It opens the first song and Prev / Next follow the list. Back on the home page the list is still there to save as your own; on desktop, PenlightSync can switch lightstick colors for you."
            }
          ],
          faqTitle: "FAQ",
          faqs: [
            {
              q: "What makes Ado's \"Utattemita\" Tour 2027 different from other Ado tours?",
              a: "The official announcement calls it a \"Utattemita\" (cover) tour for Ado's 10th anniversary as an utaite, opening on the anniversary itself, Jan 10, 2027. The setlist hasn't been announced. Utattemita Album Vol. 2 released Dec 23, 2026, and while the announcements don't link the album to the tour, we include it as one warm-up group, not as a confirmed setlist."
            },
            {
              q: "Will the warm-up list spoil the actual setlist?",
              a: "No. It's built only from the two cover albums (including all 10 officially announced tracks on Vol. 2), covers Ado has sung live before, and her YouTube covers, and says nothing about the real running order. Actual setlists only appear when you open a specific show."
            },
            {
              q: "Is the setlist the same at every show?",
              a: "Not necessarily. Each show's setlist is listed separately once published, including Day 1 and Day 2 at the same venue. Songs marked “Rotating” weren't played at every show; for shows that haven't happened yet, start with the “Played at every show” list."
            },
            {
              q: "Is there wireless penlight control for this tour, and which penlights can I bring?",
              a: "Per the Dec 26, 2026 official notice, there is NO synchronized (wireless control) penlight effect for Utattemita Tour 2027 — you will switch colors manually. All 5 official Ado penlights (Kigeki/Campanella, Shinkirou, Mars, Mona Lisa, and Hibana/Yodaka/Ao current model) are allowed; unofficial penlights and glow sticks are prohibited. For covers without listed color data yet, follow the stage lighting or the crowd."
            },
            {
              q: "What should I know before entry? Are binoculars, suitcases, or cosplay allowed?",
              a: "Seats appear on your Tixplus e-ticket 5 days before each show, and entry requires Tixplus Face Photo Recognition plus baggage inspection (no re-entry, no intoxicated entry, staggered exit). All binoculars (regardless of type) and large luggage like suitcases are strictly prohibited with no venue storage. For costumes, only the official \"Ado Costume Part. 1\" is permitted (no changing rooms; do not change in public restrooms), the Rose dress code is optional, and VIP seats include the 10th Anniversary Room Light."
            },
            {
              q: "Can I practice all tracks from Utattemita Album Vol. 2 on this site?",
              a: "The album released on Dec 23, 2026. 9 of the 10 tracks already have audio/MVs and synced lyrics ready to practice under “Album Vol. 2”; only the CD-only bonus track “Gerende ga Tokeru hodo Koishitai Live ver.” has no public video and is skipped in “Practice this set”. Any live chants and penlight colors confirmed during the tour will be added as shows happen."
            }
          ]
        },
        ja: {
          badge: "歌い手10周年ツアー",
          name: "Adoの歌ってみたツアー2027",
          heroName: "Adoの歌ってみた|ツアー2027",
          shortName: "歌ってみたツアー2027",
          bannerTag: "2027 ツアー予習",
          bannerTitle: "Adoの歌ってみたツアー2027 セトリ予習・応援ガイド",
          bannerSub: "2027/1/10 有明アリーナ開幕・カバーアルバム2作とYouTubeの歌ってみたをネタバレなしで予習",
          bannerCta: "予習",
          title: "Adoの歌ってみたツアー2027 セトリ予習・公演案内・ペンライト規則まとめ",
          desc: "歌い手活動10周年記念「Adoの歌ってみたツアー2027」（東京・大阪・愛知 全6公演）の予習＆公演案内ガイド。ペンライト連動演出なし・歴代公式5種持込可、チケプラ顔認証入場、VIP特典などの公式注意事項と、カバーアルバム2作・YouTubeの歌ってみた予習リストをまとめています。",
          heroLead: "歌い手活動10周年の記念日に開幕するカバーツアー。開幕前は予習リストで、開幕後は参戦する公演のセトリで練習できます。",
          warmTitle: "予習",
          warmSub: "セトリ発表前は、この順番での予習がおすすめ：『その２』→ 最近のカバー → 第1弾 → 定番カバー。",
          showsTitle: "公演日程とセトリ",
          showsSub: "パスをタップで裏返し：カレンダー追加、3Dで座席確認。終演後はその公演のセトリで練習できます。",
          notice: {
            eyebrow: "Official notice · 2026/12/26",
            title: "公演案内・注意事項",
            sub: "2026/12/26 公式発表の要点を整理。本公演はペンライト連動演出なし・双眼鏡は種類を問わず持ち込み禁止・チケプラ顔認証での入場です。",
            sourceLabel: "公式案内原文を読む",
            cards: [
              {
                tone: "alert",
                wide: true,
                chips: true,
                kicker: "PENLIGHT · 連動演出なし",
                title: "本公演はペンライトの連動演出なし（手動切替）",
                lead: "下記5種の歴代Ado公式ペンライトが持ち込み可能（複数持ち込み可・視界を妨げない範囲で使用）。非公式ペンライト・サイリウム類は禁止です。",
                points: [
                  "ローズペンライト（喜劇／カムパネルラ）",
                  "夜空を照らすペンライト（蜃気楼）",
                  "クールにキメてこっ★ペンライト（マーズ）",
                  "流石に多いカナ？でもかわいいでしょう⁈ペンライト（モナ・リザの横顔）",
                  "大進化！割とデカいかも？！キラキラペンライト（Hibana／よだか／Ao 含む現行品）"
                ]
              },
              {
                tone: "info",
                kicker: "TICKET & ENTRY",
                title: "各公演5日前に座席表示・チケプラ顔認証入場",
                lead: "特定興行入場券のため転売・譲渡は固く禁止。申込者本人のみ、顔認証システムのチケプラアプリで入場します。",
                points: [
                  "各公演5日前に電子チケットへ座席番号を表示",
                  "入場時に手荷物検査を実施（余裕を持って来場）・再入場不可・飲酒入場不可",
                  "終演後は混雑緩和のため規制退場を実施（係員の案内まで着席待機）"
                ],
                links: [
                  { label: "チケットプラス（顔認証・電子チケット詳細）", url: "https://tixplus.jp/feature/ado/dticket/" }
                ]
              },
              {
                tone: "warn",
                kicker: "PROHIBITED & ETIQUETTE",
                title: "双眼鏡は全種禁止・大きな荷物も持ち込み不可",
                lead: "録画機能付き双眼鏡による盗撮防止のため、種類を問わず双眼鏡の持ち込みはお断り（手荷物検査で持ち込み不可）。",
                points: [
                  "キャリーケース等の大きな荷物は持ち込み遠慮（会場内の預かりなし、駅・近隣コインロッカーを利用。床・通路への放置禁止）",
                  "自席での立ち見は可能（通路へのはみ出し・前方への駆け出し禁止）。応援ボード・うちわ使用不可、履物・髪型にも配慮",
                  "歓声・掛け声は過度な発声を控えて楽しむ。映像収録予定あり（客席が映り込む場合あり）",
                  "プレゼント・手紙・ファン企画（寄せ書き・横断幕等）の受取不可。会場周辺の無許可配布・交換・座り込み・ゴミ放置・無断駐車禁止"
                ]
              },
              {
                tone: "perk",
                kicker: "VIP PERK & DRESS CODE",
                title: "VIP特典・コスプレ規定・ドレスコード",
                lead: "VIP席特典は「歌い手10周年記念ルームライト」（組み立て式・本体約W11.5×H14.5cm／外箱約16×16×7cm）。",
                points: [
                  "ドレスコードは「薔薇」（薔薇アイテムやAdoグッズもOK・強要ではなくお楽しみとして案内）",
                  "着用来場できるコスチュームは公式「なりきりお衣装 part.1」のみ（他コスチュームは不可）",
                  "更衣室・メイクエリアなし。会場・最寄り駅・近隣商業施設のトイレでの着替え・長時間メイク直しは厳禁",
                  "公共交通機関での移動時は上着・コートを羽織ること。敷地内での集団撮影会は禁止"
                ]
              },
              {
                tone: "more",
                kicker: "GOODS · FLOWERS · CONTACT",
                title: "二次創作・祝花規定・各公演問い合わせ先",
                lead: "Adoart等のSNS投稿は可。公式写真・ロゴ・ジャケット・MVキャラや二次創作を使った非公式グッズ制作・販売・配布（印刷業者発注含む）は禁止。",
                points: [
                  "スタンド祝花は回収手配必須・高さ180×幅40×奥行40cm以内・自立式・単体のみ（電源／スイッチ操作装飾は不可）",
                  "東京（1/10–11 有明アリーナ）：ディスクガレージ（info.diskgarage.com）",
                  "大阪（1/30–31 Asueアリーナ大阪）：キョードーインフォメーション（0570-200-888）",
                  "愛知（2/27–28 ポートメッセなごや 第1展示館）：サンデーフォークプロモーション（052-320-9100）"
                ],
                links: [
                  { label: "東京公演問い合わせ（ディスクガレージ）", url: "https://info.diskgarage.com/" }
                ]
              }
            ]
          },
          tipsTitle: "当日のポイント",
          tips: [
            {
              ico: "penlight",
              title: "本公演は連動演出なし・手動で切り替え",
              body: "公式案内により本公演はペンライトの無線連動演出がないことが発表されています。歴代5種のAdo公式ペンライトが持ち込み可能。当サイトに色が記載されている曲はその色に、未記載の曲はステージの照明や周りに合わせましょう。"
            },
            {
              ico: "call",
              title: "決まったコールがない曲は無理に入れない",
              body: "当サイトで応援が未記載の曲は、まだライブの情報がない曲です。リズムに合わせてペンライトを振り、サビの手拍子やAdoの煽りに合わせて盛り上がりましょう。"
            },
            {
              ico: "play",
              title: "「このリストで練習」ですぐ再生",
              body: "1曲目から開き、前の曲／次の曲もリスト順に進みます。トップに戻るとリストが残っているので、自分の練習リストとして保存もできます。PC版は PenlightSync でペンライト色の自動連動にも対応。"
            }
          ],
          faqTitle: "よくある質問",
          faqs: [
            {
              q: "「Adoの歌ってみたツアー2027」はいつものライブと何が違いますか？",
              a: "公式発表では、歌い手活動10周年を迎えるAdoの「歌ってみた」ツアーで、初日の2027年1月10日が歌い手活動10周年の記念日です。セトリは発表されていません。『Adoの歌ってみたアルバム その２』は2026年12月23日発売ですが、公式発表ではツアーとの関連は示されていないため、当サイトでは予習リストの1グループとして載せています（披露が確定しているわけではありません）。"
            },
            {
              q: "予習リストはネタバレになりますか？",
              a: "なりません。カバーアルバム2作品（『その２』公式発表の全10曲を含む）、過去ライブで披露されたカバー曲、YouTubeの歌ってみたから作った予習用リストで、実際の曲順とは関係ありません。実際のセトリは公演を開いたときだけ表示されます。"
            },
            {
              q: "セトリは全公演同じですか？",
              a: "同じとは限りません。公開された公演ごとに分けて掲載し、同じ会場の DAY1 と DAY2 も別々に載せます。「日替わり」が付いた曲は全公演では歌われていない曲です。まだ開催前の公演は「全公演で披露」のリストから練習するのがおすすめです。"
            },
            {
              q: "本公演にペンライトの無線制御はありますか？持ち込める種類は？",
              a: "2026/12/26の公式案内で、本公演は「ペンライトの連動演出（無線制御）なし」と発表されました。色替えは手動で行います。持ち込み可能なのは歴代5種のAdo公式ペンライト（喜劇／カムパネルラ、蜃気楼、マーズ、モナ・リザの横顔、Hibana／よだか／Ao含む現行品）のみで、非公式ペンライトやサイリウム類は禁止です。色が未記載の曲はステージの照明や周りに合わせましょう。"
            },
            {
              q: "入場時の注意点や、双眼鏡・コスプレの規定は？",
              a: "座席は各公演5日前にチケプラ電子チケットへ表示され、顔認証と手荷物検査での入場となります（再入場・飲酒入場不可、終演後は規制退場）。双眼鏡は種類を問わず一切持ち込み禁止、キャリーケース等の大きな荷物も会場預かりなしのためコインロッカーをご利用ください。コスプレは公式「なりきりお衣装 part.1」のみ可（更衣室なし・公共トイレでの着替え厳禁）、ドレスコードは「薔薇」（任意）、VIP席特典は歌い手10周年記念ルームライトです。"
            },
            {
              q: "『Adoの歌ってみたアルバム その２』の曲はすべて練習できますか？",
              a: "2026年12月23日発売の全10曲のうち、9曲は公式音源・MVと同期歌詞が登録済みで「アルバム その２」からそのまま練習できます。CD限定ボーナストラック『ゲレンデがとけるほど恋したい Live ver.』のみ公開映像がないため、「このリストで練習」の連続再生には含まれません。ツアー開幕後に定着した応援・ペンライト色は順次追加します。"
            }
          ]
        }
      },
      // 公演場次：照日期排。同一個場館連續幾天會自動標成 Day 1、Day 2…
      // 開演後填實際歌單：
      //   songs  照曲順寫歌曲 ID；本站還沒收錄的歌寫成 { ja: "曲名" }
      //   encore 安可曲（寫法同 songs，沒有就留空）
      //   source 來源 { name: "…", url: "…" }（有可靠來源才填歌單，見 CLAUDE.md）
      //   venue3d 這個場館有 3D 場館頁（venues/<id>.js）就填 id，巡演頁和場館頁會互相連結；舞台製作用 productions/<巡演 id>.js
      shows: [
        {
          id: "tokyo-1",
          date: "2027-01-10",
          open: "15:30",
          start: "17:00",
          city: { zh: "東京", en: "Tokyo", ja: "東京" },
          day: { zh: "日", en: "Sun", ja: "日" },
          venue: { zh: "有明アリーナ", en: "Ariake Arena", ja: "有明アリーナ" },
          venue3d: "ariake-arena",
          addressLocality: "Tokyo",
          addressCountry: "JP",
          note: { zh: "歌い手 10 週年紀念日・首場", en: "10th Anniversary Opening Night", ja: "歌い手10周年記念日・初日" },
          songs: [],
          encore: [],
          source: null
        },
        {
          id: "tokyo-2",
          date: "2027-01-11",
          open: "14:30",
          start: "16:00",
          city: { zh: "東京", en: "Tokyo", ja: "東京" },
          day: { zh: "一・祝", en: "Mon", ja: "月・祝" },
          venue: { zh: "有明アリーナ", en: "Ariake Arena", ja: "有明アリーナ" },
          venue3d: "ariake-arena",
          addressLocality: "Tokyo",
          addressCountry: "JP",
          songs: [],
          encore: [],
          source: null
        },
        {
          id: "osaka-1",
          date: "2027-01-30",
          open: "15:30",
          start: "17:00",
          city: { zh: "大阪", en: "Osaka", ja: "大阪" },
          day: { zh: "六", en: "Sat", ja: "土" },
          venue: { zh: "Asueアリーナ大阪", en: "Asue Arena Osaka", ja: "Asueアリーナ大阪" },
          venue3d: "asue-arena-osaka",
          addressLocality: "Osaka",
          addressCountry: "JP",
          songs: [],
          encore: [],
          source: null
        },
        {
          id: "osaka-2",
          date: "2027-01-31",
          open: "14:30",
          start: "16:00",
          city: { zh: "大阪", en: "Osaka", ja: "大阪" },
          day: { zh: "日", en: "Sun", ja: "日" },
          venue: { zh: "Asueアリーナ大阪", en: "Asue Arena Osaka", ja: "Asueアリーナ大阪" },
          venue3d: "asue-arena-osaka",
          addressLocality: "Osaka",
          addressCountry: "JP",
          songs: [],
          encore: [],
          source: null
        },
        {
          id: "aichi-1",
          date: "2027-02-27",
          open: "15:30",
          start: "17:00",
          city: { zh: "愛知", en: "Aichi", ja: "愛知" },
          day: { zh: "六", en: "Sat", ja: "土" },
          venue: { zh: "ポートメッセなごや 第1展示館", en: "Port Messe Nagoya Hall 1", ja: "ポートメッセなごや 第1展示館" },
          venue3d: "port-messe-nagoya",
          addressLocality: "Nagoya",
          addressCountry: "JP",
          songs: [],
          encore: [],
          source: null
        },
        {
          id: "aichi-2",
          date: "2027-02-28",
          open: "14:30",
          start: "16:00",
          city: { zh: "愛知", en: "Aichi", ja: "愛知" },
          day: { zh: "日", en: "Sun", ja: "日" },
          venue: { zh: "ポートメッセなごや 第1展示館", en: "Port Messe Nagoya Hall 1", ja: "ポートメッセなごや 第1展示館" },
          venue3d: "port-messe-nagoya",
          addressLocality: "Nagoya",
          addressCountry: "JP",
          note: { zh: "最終場", en: "Tour Final", ja: "千秋楽" },
          songs: [],
          encore: [],
          source: null
        }
      ],
      groups: [
        // 預熱歌單：照站長預估的優先順序排（翻唱專輯 2 → 近期翻唱 → 翻唱專輯 1 挑一些 → 熱門翻唱曲挑一些）
        {
          id: "album-2",
          short: { zh: "翻唱專輯 その２", en: "Album Vol. 2", ja: "アルバム その２" },
          sub: {
            zh: "預估的巡演主軸，12/23 發行，全 10 首。",
            en: "Likely the core of the tour — out Dec 23, all 10 tracks.",
            ja: "ツアーの軸になると予想。12/23発売、全10曲。"
          },
          badges: {
            gerende: { zh: "CD 限定 Bonus", en: "CD Bonus Track", ja: "CD限定ボーナス" }
          },
          songs: ["kawakiwoameku", "mousoushikkan", "kuchibashi", "minagoroshi", "entersandman", "lagata", "natsuyo", "unknownmothergoose", "fairytale", "gerende"]
        },
        {
          id: "recent-covers",
          short: { zh: "近期翻唱歌曲", en: "Recent covers", ja: "最近のカバー" },
          sub: {
            zh: "2025–2026 年的新翻唱，由新到舊。",
            en: "2025–2026 covers, newest first.",
            ja: "2025〜2026年の新しいカバー。新しい順。"
          },
          songs: [
            "badapple",
            "brain",
            "andjuly",
            "staywithme",
            "eaasou",
            "soldiergame",
            "ponpokorin",
            "catseye",
            "suiseiressha",
            "yuukinoreason",
            "egorock",
            "anobando",
            "kitaro",
            "jikkai",
            "hibana",
            "charles"
          ]
        },
        {
          id: "album-1",
          short: { zh: "翻唱專輯 第 1 張", en: "Album Vol. 1", ja: "アルバム 第1弾" },
          sub: {
            zh: "2023 年第 1 張翻唱專輯，很多首唱過現場。",
            en: "The 2023 cover album — many already sung live.",
            ja: "2023年の第1弾。ライブ披露済みの曲も多数。"
          },
          songs: ["unravel", "aishite", "kamippoina", "tsumitobatsu", "burikino", "villain", "kawaikute", "kazarijanai", "dryflower", "hotaru"]
        },
        {
          id: "hot-covers",
          short: { zh: "熱門翻唱曲", en: "Popular covers", ja: "人気の定番カバー" },
          sub: {
            zh: "現場常唱的經典翻唱，有固定應援的排前面。",
            en: "Live staples — songs with set chants come first.",
            ja: "ライブ定番のカバー。応援が定着した曲が先頭。"
          },
          songs: [
            "senbonzakura",
            "darlingdance",
            "readysteady",
            "rabuka",
            "jama",
            "basketworm",
            "zaneri",
            "bocca",
            "otomekaibou",
            "overdose",
            "vivahappy",
            "koihasensou",
            "blackrockshooter",
            "renaesaiban",
            "precure5",
            "kiminotaion"
          ]
        }
      ],
      // 站長私心許願：顯示在預熱區塊下方，不影響上方 01–04 預熱分組去重；可填歌曲 ID、{ id, note } 或尚未收錄的 { ja, sub }
      wishlist: {
        title: {
          zh: "站長私心想聽",
          en: "Site Author's Wishlist",
          ja: "管理人の個人的に聴きたい曲"
        },
        sub: {
          zh: "純屬私心，跟實際歌單無關。",
          en: "Purely personal — nothing to do with the real setlist.",
          ja: "完全に個人的な願望です（実際のセトリとは無関係）。"
        },
        songs: [
          "anobando",
          "hibana",
          { id: "kawakiwoameku", note: { zh: "聲嘶力竭・翻唱專輯 その２", en: "Crying for Rain · Album Vol. 2", ja: "カバーアルバム その２" } },
          { id: "unknownmothergoose", note: { zh: "無名鵝媽媽・翻唱專輯 その２", en: "Unknown Mother-Goose · Album Vol. 2", ja: "カバーアルバム その２" } },
          "unravel",
          { ja: "Chandelier", sub: { zh: "Sia 原唱・本站尚未收錄", en: "Original by Sia · Not on site yet", ja: "Sia カバー・未収録" } }
        ]
      }
    }
  ];

  return { TOURS };
});
