// 演唱會新手攻略（guide/）與巡演專頁（tour/<id>/）靜態頁面產生
import { mustReplace } from "./assets.mjs";
import { htmlLang } from "./i18n.mjs";
import { hasLive, json, namePart, songTitle, thumbWebpSrc } from "./pages-song.mjs";

// 新手須知的線條圖示（24×24、只描邊；顏色、粗細由 CSS 給）：首頁「新手須知」那塊和新手須知頁共用
export const GUIDE_ICONS = {
  camera: '<path d="M3.5 8.5h3.2l1.8-2.8h7l1.8 2.8h3.2v10.3H3.5z"/><circle cx="12" cy="13.2" r="3.4"/>',
  binoculars: '<circle cx="6.8" cy="15.6" r="3.6"/><circle cx="17.2" cy="15.6" r="3.6"/><path d="M4 13.2l2.2-7.4h3.4v9.6M20 13.2l-2.2-7.4h-3.4v9.6M9.6 10.4h4.8"/>',
  dress: '<path d="M8.6 4.2L4 6.8l1.9 4 2.1-1V20h8V9.8l2.1 1 1.9-4-4.6-2.6c-.6 1.6-1.9 2.5-3.4 2.5s-2.8-.9-3.4-2.5z"/>',
  mic: '<rect x="9" y="3" width="6" height="11" rx="3"/><path d="M5.5 11a6.5 6.5 0 0 0 13 0M12 17.5V21M8.5 21h7"/>',
  info: '<circle cx="12" cy="12" r="9"/><path d="M12 11v5.5M12 7.6v.2"/>',
  star: '<path d="M12 3.5l2.6 5.3 5.9.9-4.25 4.1 1 5.85L12 16.9l-5.25 2.75 1-5.85L3.5 9.7l5.9-.9z"/>',
  sound: '<path d="M4 9.5h3.5L12 5.5v13l-4.5-4H4z"/><path d="M15.5 9a4 4 0 0 1 0 6M18 6.5a7.5 7.5 0 0 1 0 11"/>'
};

// 每條規定卡上的英文小標和圖示（手燈那條用會換色的手燈，不用圖示；沒列到的規定用 info 圖示）
export const RULE_ART = {
  "rule-photo": ["NO PHOTOS · NO REC", GUIDE_ICONS.camera],
  "rule-binoculars": ["NO BINOCULARS", GUIDE_ICONS.binoculars],
  "rule-penlight": ["PENLIGHT", ""],
  "rule-dresscode": ["DRESS CODE", GUIDE_ICONS.dress],
  "rule-etiquette": ["CHEER", GUIDE_ICONS.mic]
};

// ── 巡演預習專頁（tour/<id>/）：獨立靜態頁，不載入主站大型腳本，只掛輕量選單／外觀互動 ──
export function renderTourPages({
  L, T, tpl, up, home, urls, GC, helpers, tourInlineScript,
  SITE, THREADS, INSTAGRAM, OG_IMG, UPDATED, ADO,
  SONGS, SONG_BY_ID, TOURS, PEN, VENUES, PRODUCTIONS, VENUE_COPY,
  alertArt, venueOg, venueMapSvg, esc, sharedPenOf, isIndexable,
  page, setRouteCss, write
}) {
  const { thumbHtml, penDots, pvBtn, subOf, actIcons, tileGlow } = helpers;
  let homeCdHtml = "";

  for (const tour of TOURS) {
    const tc = tour.copy[L.code];
    if (!tc) continue;
    const rest = `tour/${tour.id}/`;
    const url = home + rest;
    if (L.code === "zh") urls.push(rest);

    const uniqueTourSongs = [];
    const seenIds = new Set();
    for (const g of (tour.groups || [])) {
      for (const sid of (g.songs || [])) {
        if (seenIds.has(sid)) continue;
        const s = SONG_BY_ID.get(sid);
        if (s) { seenIds.add(sid); uniqueTourSongs.push(s); }
      }
    }

    const tourLd = {
      "@context": "https://schema.org",
      "@graph": [
        {
          "@type": "WebPage",
          "@id": `${url}#webpage`,
          "url": url,
          "name": tc.title,
          "description": tc.desc,
          "inLanguage": htmlLang(L),
          "isPartOf": { "@type": "WebSite", "@id": `${home}#website` },
          "about": ADO,
          "dateModified": tour.updated || UPDATED,
          "author": { "@type": "Person", "@id": `${SITE}#author`, "name": "Kuti", "sameAs": [THREADS, INSTAGRAM] },
          "breadcrumb": { "@id": `${url}#breadcrumb` }
        },
        {
          "@type": "BreadcrumbList",
          "@id": `${url}#breadcrumb`,
          "itemListElement": [
            { "@type": "ListItem", "position": 1, "name": L.name, "item": home },
            { "@type": "ListItem", "position": 2, "name": tc.shortName, "item": url }
          ]
        },
        ...(tour.shows || []).map(sh => ({
          "@type": "MusicEvent",
          "@id": `${url}#event-${sh.id}`,
          "name": `${tc.name} (${sh.city[L.code]} ${sh.date})`,
          "description": tc.desc,
          "image": (sh.venue3d && venueOg(sh.venue3d, "index")) || OG_IMG,
          "startDate": `${sh.date}T${sh.start}:00+09:00`,
          ...(sh.open ? { "doorTime": `${sh.date}T${sh.open}:00+09:00` } : {}),
          "eventStatus": "https://schema.org/EventScheduled",
          "eventAttendanceMode": "https://schema.org/OfflineEventAttendanceMode",
          "performer": ADO,
          "url": `${url}#show-${sh.id}`,
          "location": {
            "@type": "Place",
            "name": sh.venue[L.code],
            "address": {
              "@type": "PostalAddress",
              "addressLocality": sh.addressLocality,
              "addressCountry": sh.addressCountry
            }
          }
        })),
        {
          "@type": "ItemList",
          "@id": `${url}#preplist`,
          "name": tc.warmTitle,
          "numberOfItems": uniqueTourSongs.filter(s => isIndexable(s, L.code)).length,
          "itemListElement": uniqueTourSongs.filter(s => isIndexable(s, L.code)).map((s, idx) => ({
            "@type": "ListItem",
            "position": idx + 1,
            "name": songTitle(s, L.code),
            "url": `${home}song/${s.id}/`
          }))
        },
        {
          "@type": "FAQPage",
          "@id": `${url}#faq`,
          "mainEntity": (tc.faqs || []).map(f => ({
            "@type": "Question",
            "name": f.q,
            "acceptedAnswer": { "@type": "Answer", "text": f.a }
          }))
        }
      ]
    };

    // ── 版面（巡演頁模板，見 tours.js 開頭的說明）：整頁用首頁那一套——英文小標＋粗標題（.home-head）、--band 大圓角卡片、音樂牆封面、對話式常見問題。
    //    由上往下：滿版主視覺（MV 封面排成一圈會翻滾的環、開練按鈕、開演倒數到秒）→ 本頁導覽（電腦黏在頂欄下、手機浮在底部）
    //    → ① 場次（一場一張通行證掛在吊繩上，翻面是細節）→ ② 預熱（一組一排封面）＋站長私心想聽 → ③ 更多歌曲（音樂牆）→ ④ 現場小提醒 → ⑤ 常見問題
    const UI = {
      zh: { covers: "更多翻唱", originals: "更多原創曲", moreSub: "預熱沒列到的 {0} 首", byYear: "依年份由新到舊", end: "。", sep: "；", sep2: "，", t1: "現場有固定應援", t1s: "過去演唱會已有固定手燈色、拍手或喊聲，最值得先練", t2: "演唱會唱過", t2s: "應援還在整理，先把旋律聽熟", t3: "翻唱專輯收錄", t3s: "兩張翻唱專輯裡的其他歌", t4: "其他歌ってみた", t4s: "依投稿年份由新到舊", t4o: "其他原創曲", t4os: "依發行年份由新到舊", playTier: "練這層", older: "顯示更早的（{0} 首）", olderHide: "收合", nav: "本頁導覽", navShows: "場次", navNotice: "須知", navWarm: "預熱", navCovers: "更多翻唱", navOriginals: "更多歌曲", navTips: "小提醒", navFaq: "問答", prev: "上一組", next: "下一組", play: "練這組", playAll: "開始練預熱歌單", playShort: "開練", songs: "{0} 首", day: "Day {0}", tba: "歌單整理中", published: "{0} 首・點開看歌單（含劇透）", playShow: "照這場練", source: "來源", encore: "安可", rotating: "替換曲", notOnSite: "本站尚未收錄", core: "每場都唱的歌", coreSub: "已公開 {0} 場都有唱，還沒公開的場次先練這些", coreSum: "{0} 首・點開看（含劇透）", status0: "還沒開演", statusN: "已公開 {0}／{1} 場歌單", dates: "{0} – {1}・{2} 都市 {3} 場", jst: "時間皆為日本時間，以官方公告為準", view3d: "3D 視野參考", view3dOwn: "3D 看座位", cdTitle: "開演倒數", prog0: "還沒開始練", progN: "練過 {0}／{1} 首", progAll: "{1} 首全部練過了！", gprog: "練過 {0}", eWarm: "Warm-up", eShows: "Tour dates", eCovers: "Cover library", eOriginals: "Song library", eTips: "Show tips", eWish: "Wish list", flip: "翻面看詳情", unflip: "翻回正面", passPrev: "上一場", passNext: "下一場", noticePrev: "上一張須知", noticeNext: "下一張須知", drag: "拖曳", viewSet: "看歌單", viewSetReal: "看實際歌單", setReal: "SETLIST", setPred: "PREDICTED SETLIST", setRealNote: "本場實際演出歌單（含暴雷）", setPredNote: "還沒公開，先照預熱的順序練", setPendNote: "歌單整理中，先照預熱的順序練", spoilerTitle: "這份是本場實際歌單", spoilerDesc: "為避免還沒入場就被暴雷，曲目已先模糊處理，確定要看再解開。", spoilerReveal: "解除模糊，看實際歌單", spoilerKeep: "先不要看", setPlay: "連播練習", setHint: "歌曲在新分頁開啟", newTab: "（新分頁）", close: "關閉", encoreH: "ENCORE", penNow: "這首舉", setOf: "全 {0} 首" },
      en: { covers: "More Covers", originals: "More Originals", moreSub: "The {0} songs not in the warm-up", byYear: "newest first", end: ".", sep: "; ", sep2: ", ", t1: "Confirmed live chants", t1s: "Established lightstick colors, claps or calls from past concerts — practice these first", t2: "Sung live before", t2s: "Chants still being confirmed — learn the melody first", t3: "On the cover albums", t3s: "The rest of both cover albums", t4: "Other Utattemita covers", t4s: "Newest first", t4o: "Other originals", t4os: "Newest first", playTier: "Practice this tier", older: "Show older ({0})", olderHide: "Hide", nav: "On this page", navShows: "Dates", navNotice: "Notice", navWarm: "Warm-up", navCovers: "More covers", navOriginals: "More songs", navTips: "Tips", navFaq: "FAQ", prev: "Previous group", next: "Next group", play: "Practice this set", playAll: "Start warm-up practice", playShort: "Practice", songs: "{0} songs", day: "Day {0}", tba: "Setlist coming soon", published: "{0} songs · tap to reveal (spoilers)", playShow: "Practice this show", source: "Source", encore: "Encore", rotating: "Rotating", notOnSite: "Not on this site yet", core: "Played at every show", coreSub: "Sung at all {0} published shows — practice these for shows still to come", coreSum: "{0} songs · tap to reveal (spoilers)", status0: "Not started yet", statusN: "{0} of {1} setlists published", dates: "{0} – {1} · {2} cities, {3} shows", jst: "Times are JST; check official announcements", view3d: "3D Seat View", view3dOwn: "Seat view in 3D", cdTitle: "Countdown", prog0: "Not started yet", progN: "{0} of {1} practiced", progAll: "All {1} practiced!", gprog: "{0} practiced", eWarm: "Warm-up", eShows: "Tour dates", eCovers: "Cover library", eOriginals: "Song library", eTips: "Show tips", eWish: "Wish list", flip: "Flip for details", unflip: "Flip back", passPrev: "Previous show", passNext: "Next show", noticePrev: "Previous notice", noticeNext: "Next notice", drag: "Drag", viewSet: "View setlist", viewSetReal: "Actual setlist", setReal: "SETLIST", setPred: "PREDICTED SETLIST", setRealNote: "Actual setlist from this show (spoilers)", setPredNote: "Not out yet — practice in warm-up order", setPendNote: "Setlist coming soon — practice in warm-up order", spoilerTitle: "Actual setlist inside", spoilerDesc: "Blurred to avoid spoilers before your show. Tap below when you're ready to see it.", spoilerReveal: "Reveal actual setlist", spoilerKeep: "Keep hidden", setPlay: "Play all", setHint: "Songs open in a new tab", newTab: " (new tab)", close: "Close", encoreH: "ENCORE", penNow: "Penlight", setOf: "{0} songs" },
      ja: { covers: "その他のカバー", originals: "その他のオリジナル曲", moreSub: "予習リストにない{0}曲", byYear: "新しい順", end: "。", sep: "／", sep2: "、", t1: "ライブ応援が定着", t1s: "ペンライト色・手拍子・コールが定着している曲。まずはここから", t2: "ライブで披露済み", t2s: "応援は確認中。まずメロディを覚えよう", t3: "カバーアルバム収録", t3s: "カバーアルバム2作品のその他の収録曲", t4: "その他の歌ってみた", t4s: "新しい順", t4o: "その他のオリジナル曲", t4os: "新しい順", playTier: "この段を練習", older: "それ以前を表示（{0}曲）", olderHide: "閉じる", nav: "このページの目次", navShows: "日程", navNotice: "注意事項", navWarm: "予習", navCovers: "その他のカバー", navOriginals: "その他の曲", navTips: "ポイント", navFaq: "FAQ", prev: "前のグループ", next: "次のグループ", play: "このリストで練習", playAll: "予習リストで練習", playShort: "練習", songs: "{0}曲", day: "DAY{0}", tba: "セトリ準備中", published: "{0}曲・タップで表示（ネタバレ注意）", playShow: "このセトリで練習", source: "出典", encore: "アンコール", rotating: "日替わり", notOnSite: "未収録", core: "全公演で披露", coreSub: "公開済み{0}公演すべてで披露。これからの公演はまずこの曲から", coreSum: "{0}曲・タップで表示（ネタバレ注意）", status0: "開幕前", statusN: "{0}／{1}公演のセトリを公開中", dates: "{0} – {1}・{2}都市 {3}公演", jst: "時間はすべて日本時間。最新情報は公式でご確認ください", view3d: "3D 座席視界", view3dOwn: "3Dで座席を見る", cdTitle: "開演カウントダウン", prog0: "まだ練習していません", progN: "{0}／{1}曲 練習済み", progAll: "{1}曲すべて練習済み！", gprog: "{0}曲 練習済み", eWarm: "Warm-up", eShows: "Tour dates", eCovers: "Cover library", eOriginals: "Song library", eTips: "Show tips", eWish: "Wish list", flip: "裏返して詳細を見る", unflip: "表に戻す", passPrev: "前の公演", passNext: "次の公演", noticePrev: "前の注意事項", noticeNext: "次の注意事項", drag: "ドラッグ", viewSet: "セトリを見る", viewSetReal: "実際のセトリ", setReal: "SETLIST", setPred: "PREDICTED SETLIST", setRealNote: "この公演の実際のセトリ（ネタバレあり）", setPredNote: "未公開。予習リストの順番で練習しよう", setPendNote: "セトリ準備中。予習リストの順番で練習しよう", spoilerTitle: "この公演の実際のセトリです", spoilerDesc: "ネタバレ防止のためぼかしています。見たい場合のみ下のボタンで解除してください。", spoilerReveal: "ぼかしを解除して見る", spoilerKeep: "今は見ない", setPlay: "連続再生で練習", setHint: "曲は新しいタブで開きます", newTab: "（新しいタブ）", close: "閉じる", encoreH: "ENCORE", penNow: "ペンライト", setOf: "全{0}曲" }
    }[L.code];
    const fmt = (str, ...a) => str.replace(/\{(\d)\}/g, (m, i) => a[+i]);
    // 開演倒數（主視覺下緣）、通行證狀態膠囊：畫面上的字由頁面腳本填，這裡只給字串
    const COUNT_T = {
      zh: { sep: "・", first: "距離首場開演", next: "距離下一場開演", live: "正在開演", sr: "距離{0}開演還有 {1} 天 {2} 小時 {3} 分", chip: { next: "下一場", today: "今天", live: "開演中", past: "已結束" } },
      en: { sep: " · ", first: "Until opening night", next: "Until the next show", live: "On stage now", sr: "{1} days {2} hours {3} minutes until {0}", chip: { next: "Next", today: "Today", live: "On now", past: "Done" } },
      ja: { sep: "・", first: "初日開演まで", next: "次の公演まで", live: "公演中", sr: "{0}開演まであと {1} 日 {2} 時間 {3} 分", chip: { next: "次の公演", today: "本日", live: "公演中", past: "終了" } }
    }[L.code];
    // 加入行事曆：還沒開演的場次各輸出一個 .ics（iPhone、Mac、Outlook 點了就能加）和 Google 日曆連結
    // 活動從開場到開演後 3 小時（結束時間是預估）；備註寫開場／開演時間、這場的預習網址和新手須知的出發檢查清單
    const CAL_T = {
      zh: { add: "加入行事曆", gcal: "Google", ics: "Apple／Outlook", time: "開場 {0}／開演 {1}（日本時間）", end: "結束時間為預估，以官方公告為準", prep: "應援預習", check: "出發前檢查清單" },
      en: { add: "Add to calendar", gcal: "Google", ics: "Apple / Outlook", time: "Doors {0} / Start {1} (JST)", end: "End time is an estimate; check official announcements", prep: "Chant practice", check: "Pre-show checklist" },
      ja: { add: "カレンダーに追加", gcal: "Google", ics: "Apple／Outlook", time: "開場 {0}／開演 {1}（日本時間）", end: "終演時間は目安です。最新情報は公式でご確認ください", prep: "応援予習", check: "出発前チェックリスト" }
    }[L.code];
    const calStamp = (date, hm, addMin = 0) => new Date(Date.parse(`${date}T${hm}:00+09:00`) + addMin * 60e3).toISOString().replace(/[-:]/g, "").replace(/\.\d{3}/, "");
    const icsText = str => String(str).replace(/\\/g, "\\\\").replace(/([,;])/g, "\\$1").replace(/\r?\n/g, "\\n");
    // 每行最多 75 bytes，超過就折行（下一行開頭空一格）；不切開多位元組字元
    const icsFold = line => {
      const out = []; let cur = "", n = 0;
      for (const ch of line) {
        const b = Buffer.byteLength(ch);
        if (n + b > (out.length ? 74 : 75)) { out.push(cur); cur = ""; n = 0; }
        cur += ch; n += b;
      }
      out.push(cur);
      return out.join("\r\n ");
    };
    const pad2 = n => String(n).padStart(2, "0");
    const svgIco = (d, cls = "") => `<svg${cls ? ` class="${cls}"` : ""} viewBox="0 0 24 24" aria-hidden="true">${d}</svg>`;
    const calIco = svgIco('<rect x="3.5" y="5" width="17" height="15" rx="2"/><path d="M3.5 10h17M8 3v4M16 3v4M12 13v5M9.5 15.5h5"/>');
    const calFor = (sh, label) => {
      const title = `${tc.name} ${label}`, from = calStamp(sh.date, sh.open), to = calStamp(sh.date, sh.start, 180);
      const place = sh.venue[L.code], pageUrl = `${url}#show-${sh.id}`;
      const notes = [fmt(CAL_T.time, sh.open, sh.start), CAL_T.end, `${CAL_T.prep}: ${pageUrl}`, `${CAL_T.check}: ${home}guide/#check`].join("\n");
      const ics = ["BEGIN:VCALENDAR", "VERSION:2.0", "PRODID:-//ado.kuti.cc//Ado Fan Chant Guide//EN", "CALSCALE:GREGORIAN", "METHOD:PUBLISH", "BEGIN:VEVENT",
        `UID:${tour.id}-${sh.id}@ado.kuti.cc`, `DTSTAMP:${(tour.updated || sh.date).replace(/-/g, "")}T000000Z`, `DTSTART:${from}`, `DTEND:${to}`,
        `SUMMARY:${icsText(title)}`, `LOCATION:${icsText(place)}`, `DESCRIPTION:${icsText(notes)}`, `URL:${pageUrl}`, "END:VEVENT", "END:VCALENDAR"].map(icsFold).join("\r\n") + "\r\n";
      const icsRel = `${rest}${sh.id}.ics`;
      write(`${L.dir}${icsRel}`, ics);
      const gcal = "https://calendar.google.com/calendar/render?" + new URLSearchParams({ action: "TEMPLATE", text: title, dates: `${from}/${to}`, location: place, details: notes, ctz: "Asia/Tokyo" });
      return `<div class="tour-cal" role="group" aria-label="${esc(`${CAL_T.add}：${label}`)}"><span class="tour-cal-h">${calIco}<span>${esc(CAL_T.add)}</span></span><a class="tour-cal-link" href="${esc(icsRel)}" type="text/calendar">${esc(CAL_T.ics)}</a><a class="tour-cal-link" href="${esc(gcal)}" target="_blank" rel="noopener">${esc(CAL_T.gcal)} ↗</a></div>`;
    };
    const arrow = `<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M9.5 6l6 6-6 6"/></svg>`;
    const playIco = `<svg class="tour-play-ico" viewBox="0 0 24 24" aria-hidden="true"><path d="M8 5.5v13l10.5-6.5z"/></svg>`;
    // 連播只排有 MV 的歌（預留曲沒有影片可以練）
    const canPlay = s => Boolean(s && (s.yt || s.nico));
    const playHref = ids => `songs/#list=${ids.join(",")}?play=1`;
    const fmtDate = (d, withYear = true) => {
      const [y, m, dd] = d.split("-");
      return L.code === "en" ? `${["Jan","Feb","Mar","Apr","May","Jun","Jul","Aug","Sep","Oct","Nov","Dec"][+m - 1]} ${+dd}${withYear ? `, ${y}` : ""}` : `${withYear ? y + "/" : ""}${m}/${dd}`;
    };
    // 歌曲列（實際歌單用）：跟首頁「全部歌曲」清單同一個樣子；no 有值時在縮圖前加曲順
    const songRow = (s, tag = "", no = 0) => {
      const noHtml = no ? `<span class="tour-set-no">${String(no).padStart(2, "0")}</span>` : "";
      const tipHint = !s.hold && s.tips && s.tips.length ? `<span class="tour-song-tip">${esc(T(s.tips[0]))}</span>` : "";
      const origBadge = s.orig ? `<span class="orig-tag">${esc(T("參考原曲"))}</span>` : "";
      return `<li><a class="song" href="song/${s.id}/" data-id="${s.id}">${noHtml}${thumbHtml(s, 80, 45, true)}<span class="song-main"><span class="name"><span class="ja" lang="ja">${esc(s.ja)}</span><span class="sub"><span class="zh">${esc(subOf(s))}</span>${origBadge}${tag}${penDots(s)}</span>${tipHint}</span><span class="acts">${actIcons(s)}${s.free ? `<span class="free">${T("自由搖")}</span>` : ""}</span></span></a>${pvBtn(s, "pv-btn-row")}</li>`;
    };
    // 封面格子：跟歌曲練習頁的音樂牆同一個樣子（封面、歌名疊在下緣、底邊一條手燈色光）；
    // 這台裝置練過的歌（主站記的練習次數）由頁面腳本加 .is-played，封面右上角打勾
    const tourTile = (s, badge = "") => {
      const glow = tileGlow(s);
      const cover = thumbWebpSrc(s, true) ? `<img class="thumb" src="${thumbWebpSrc(s, true)}" alt="" width="480" height="360" decoding="async" loading="lazy">` : thumbHtml(s, 480, 360, true);
      const tagList = [badge ? `<span class="tier-tag is-t1">${esc(badge)}</span>` : "", s.orig ? `<span class="orig-tag">${esc(T("參考原曲"))}</span>` : ""].filter(Boolean).join("");
      const tags = tagList ? `<span class="cover-tags">${tagList}</span>` : "";
      const acts = `${actIcons(s)}${s.free ? `<span class="free">${T("自由搖")}</span>` : ""}`;
      return `<li class="tile" data-song="${s.id}"${glow ? ` style="--glow:${glow}"` : ""}><a class="tile-a" href="song/${s.id}/" data-id="${s.id}"><span class="tile-text"><span class="ja" lang="ja">${esc(s.ja)}</span><span class="sub"><span class="zh">${esc(subOf(s))}</span>${penDots(s)}</span></span><span class="cover">${cover}${tags}${acts ? `<span class="acts">${acts}</span>` : ""}<span class="tour-played" aria-hidden="true">${svgIco('<path d="M5 12.5l4.5 4.5L19 7.5"/>')}</span><span class="cover-play" aria-hidden="true"><svg viewBox="0 0 24 24"><path d="M8 5.2v13.6L19 12z"/></svg></span></span></a>${pvBtn(s)}</li>`;
    };
    const playBtn = (ids, label, showCount = true) => ids.length
      ? `<a class="pill-btn tour-play" href="${esc(playHref(ids))}">${playIco}<span>${esc(label)}</span>${showCount ? `<span class="tour-play-n">${esc(fmt(UI.songs, ids.length))}</span>` : ""}</a>`
      : "";
    const headHtml = (id, eyebrow, title, sub, side = "") => `<div class="tour-sec-head">
            <div class="home-head">
              <p class="home-eyebrow" aria-hidden="true">${esc(eyebrow)}</p>
              <h2 id="${id}"><span class="hd-t">${esc(title)}</span></h2>${sub ? `
              <p class="sec-sub">${esc(sub)}</p>` : ""}
            </div>${side ? `
            <div class="tour-sec-side">${side}</div>` : ""}
          </div>`;

    // ② 預熱：一組一張卡——左上大號碼、標題（幾首、練過幾首）、一句說明、「練這組」，底下一排橫向滑動的封面（進度條、箭頭沿用首頁書架）
    //    同一首歌只在第一個出現的分組列出；還沒有 MV 的預留曲排在最後
    const warmPlayIds = uniqueTourSongs.filter(canPlay).map(s => s.id);
    const progHtml = warmPlayIds.length ? `<p class="tour-prog" id="tourProg" data-ids="${warmPlayIds.join(",")}" data-t0="${esc(UI.prog0)}" data-tn="${esc(UI.progN)}" data-tall="${esc(UI.progAll)}" hidden><svg class="tp-ring" viewBox="0 0 36 36" aria-hidden="true"><circle cx="18" cy="18" r="15" pathLength="100"/><circle class="tp-fill" cx="18" cy="18" r="15" pathLength="100"/></svg><span class="tp-t"></span></p>` : "";
    const placedIn = new Map();
    (tour.groups || []).forEach((g, gi) => (g.songs || []).forEach(id => { if (SONG_BY_ID.has(id) && !placedIn.has(id)) placedIn.set(id, gi); }));
    const groupNo = gi => String(gi + 1).padStart(2, "0");
    const groupCount = (tour.groups || []).length;
    const groupOrdered = (tour.groups || []).map((g, gi) => {
      const own = (g.songs || []).map(id => SONG_BY_ID.get(id)).filter(s => s && placedIn.get(s.id) === gi);
      return [...own.filter(s => !s.upcoming), ...own.filter(s => s.upcoming)];
    });
    // ② 預熱「セトリ」：歌單照預熱順序 M01…M51 一首一行大字，捲到哪一首（畫面中線）那首亮起來，
    //    底下小膠囊寫這首舉什麼手燈色；滑鼠移到歌名上，MV 封面跟著游標浮出來。
    //    分組照實際演唱會的 BLOCK 切，每組一顆「練這組」。手燈色只用確定的（penOf 的 cols，沒資料就是網站預設的藍）
    let warmNo = 0;
    const warmTotal = groupOrdered.reduce((n, l) => n + l.length, 0);
    const outArrow = svgIco('<path d="M8 16l8-8M10 8h6v6"/>', "wu-go");
    const warmRow = (s, badge) => {
      const no = ++warmNo, p = sharedPenOf(s, PEN, T);
      const thumb = thumbWebpSrc(s) ? `<img class="wu-thumb" src="${thumbWebpSrc(s)}" alt="" width="320" height="180" loading="lazy" decoding="async">` : `<span class="wu-thumb is-ph" aria-hidden="true"></span>`;
      return `<li class="wu-li" data-song="${s.id}"><a class="wu-row" href="song/${s.id}/" data-id="${s.id}" data-n="${no}"${thumbWebpSrc(s) ? ` data-thumb="${thumbWebpSrc(s)}"` : ""} data-cols="${p.cols.join(",")}" data-glow="${esc(p.shortText)}" style="--rc:${p.cols[0]}"><span class="wu-no">${pad2(no)}</span>${thumb}<span class="wu-t" lang="ja">${esc(s.ja)}</span><span class="wu-meta"><span class="wu-sub">${esc(subOf(s))}</span>${s.orig ? `<span class="orig-tag">${esc(T("參考原曲"))}</span>` : ""}${badge ? `<span class="tier-tag is-t1">${esc(badge)}</span>` : ""}</span><span class="wu-pen">${penDots(s)}</span><span class="wu-check" aria-hidden="true">${svgIco('<path d="M5 12.5l4.5 4.5L19 7.5"/>')}</span>${outArrow}</a>${pvBtn(s, "pv-btn-row")}</li>`;
    };
    const blocksHtml = (tour.groups || []).map((g, gi) => {
      const ordered = groupOrdered[gi];
      if (!ordered.length) return "";
      const ids = (g.songs || []).map(id => SONG_BY_ID.get(id)).filter(s => s && canPlay(s)).map(s => s.id);
      const first = warmNo + 1;
      return `<section class="tour-shelf wu-block" id="group-${esc(g.id)}" data-g="${gi}" aria-labelledby="groupH-${esc(g.id)}">
            <header class="wu-bh">
              <div class="wu-bc">
                <h3 id="groupH-${esc(g.id)}">${esc(g.short[L.code])}<span class="count">${esc(fmt(UI.songs, ordered.length))}</span><span class="tour-gprog" data-prog="${ordered.map(s => s.id).join(",")}" data-tpl="${esc(UI.gprog)}" hidden></span></h3>
                <p>${esc(g.sub[L.code])}</p>
              </div>
              ${ids.length ? `<a class="tour-play wu-play" href="${esc(playHref(ids))}">${playIco}<span>${esc(UI.play)}</span><small>${esc(fmt(UI.songs, ids.length))}</small></a>` : ""}
            </header>
            <ol class="wu-list" id="shelf-${esc(g.id)}" start="${first}">${ordered.map(s => warmRow(s, g.badges && g.badges[s.id] && g.badges[s.id][L.code])).join("")}</ol>
          </section>`;
    }).join("\n          ");
    const shelvesHtml = `<div class="wu" id="tourWarm">
        <div class="wu-hall" aria-hidden="true">
          <p class="wu-hud"><span class="wu-hud-k">${esc(UI.penNow)}</span><span class="wu-hud-dots"></span><span class="wu-hud-pen"></span><span class="wu-hud-n"></span></p>
        </div>
        <div class="wu-body">
          <div class="wu-head">
            <p class="home-eyebrow">WARM-UP SETLIST</p>
            <h2 id="warmH"><span class="hd-t">${esc(tc.warmTitle)}</span></h2>
            <p class="wu-lede">${esc(tc.warmSub)}</p>
            <div class="wu-head-side"><span class="wu-total">${esc(fmt(UI.setOf, warmTotal))}</span>${progHtml}</div>
          </div>
          ${blocksHtml}
          <!--wu-encore-->
        </div>
        <div class="wu-peek" aria-hidden="true"><img alt="" width="320" height="180"><span class="wu-peek-ph"></span><b></b></div>
      </div>`;

    // ③ 更多歌曲（tour.more）：預熱沒列到的翻唱／原創曲，排成音樂牆，分層（有固定應援 → 唱過現場 → 翻唱專輯 → 其他，依年份新到舊）
    //    每首在整頁只出現一次：預熱＋這裡＝本站全部翻唱
    const moreKind = tour.more === "covers" || tour.more === "originals" ? tour.more : "";
    const POOL = moreKind === "covers" ? SONGS.filter(s => s.cover) : moreKind === "originals" ? SONGS.filter(s => !s.cover && !s.collab) : [];
    const restSongs = POOL.filter(s => !placedIn.has(s.id));
    const moreTier = s => (!s.hold && !s.orig ? 1 : (hasLive(s) || s.orig) ? 2 : s.album && moreKind === "covers" ? 3 : 4);
    const tierDefs = [1, 2, 3, 4].map(n => ({
      n,
      id: `covers-t${n}`,
      title: n === 4 && moreKind === "originals" ? UI.t4o : UI[`t${n}`],
      sub: n === 4 && moreKind === "originals" ? UI.t4os : UI[`t${n}s`],
      songs: restSongs.filter(s => moreTier(s) === n).sort((x, y) => (n === 4 ? y.date.localeCompare(x.date) : x.date.localeCompare(y.date)))
    })).filter(t => t.songs.length);
    tierDefs.forEach((t, i) => { t.no = String(groupCount + i + 1).padStart(2, "0"); });
    const singleTier = tierDefs.length === 1 ? tierDefs[0] : null;
    // 最後一層照年份：每年前面一格年份（跟音樂牆一樣），最近兩年直接排出來，更早的收在「顯示更早的」裡
    const yearTile = (y, n) => `<li class="wall-year" aria-hidden="true"><span class="wall-year-n">${esc(y)}</span><span class="wall-year-c">${esc(fmt(UI.songs, n))}</span></li>`;
    const tierBody = t => {
      if (t.n !== 4) return `<ul class="tour-wall">${t.songs.map(s => tourTile(s)).join("")}</ul>`;
      const years = [...new Set(t.songs.map(s => s.date.slice(0, 4)))];
      const wall = ys => ys.map(y => { const list = t.songs.filter(s => s.date.startsWith(y)); return yearTile(y, list.length) + list.map(s => tourTile(s)).join(""); }).join("");
      const recent = years.slice(0, 2), older = years.slice(2);
      const olderCnt = t.songs.filter(s => older.includes(s.date.slice(0, 4))).length;
      return `<ul class="tour-wall">${wall(recent)}</ul>${older.length
        ? `<details class="tour-more tour-older"><summary><span class="tour-more-show">${esc(fmt(UI.older, olderCnt))}</span><span class="tour-more-hide">${esc(UI.olderHide)}</span>${svgIco('<path d="M6 9.5l6 6 6-6"/>', "tour-more-chev")}</summary><ul class="tour-wall">${wall(older)}</ul></details>`
        : ""}`;
    };
    const tiersHtml = singleTier ? `<div class="tour-cover-tier" id="${singleTier.id}">${tierBody(singleTier)}</div>` : tierDefs.map(t => `<section class="tour-cover-tier" id="${t.id}" aria-labelledby="${t.id}H">
            <div class="tour-tier-head">
              <span class="tour-tier-no" aria-hidden="true">${t.no}</span>
              <div class="tour-tier-copy">
                <h3 id="${t.id}H">${esc(t.title)}<span class="count">${esc(fmt(UI.songs, t.songs.length))}</span></h3>
                <p class="sec-sub">${esc(t.sub)}</p>
              </div>
              ${playBtn(t.songs.filter(canPlay).map(s => s.id), UI.playTier, false)}
            </div>
            ${tierBody(t)}
          </section>`).join("\n          ");
    const moreTitle = moreKind === "originals" ? UI.originals : UI.covers;
    const moreSub = fmt(UI.moreSub, restSongs.length) + (singleTier ? UI.sep2 + UI.byYear : "") + UI.end;
    const moreHtml = restSongs.length ? `<section class="tour-sec" id="covers" aria-labelledby="coversH">
          ${headHtml("coversH", moreKind === "originals" ? UI.eOriginals : UI.eCovers, moreTitle, moreSub, singleTier ? playBtn(singleTier.songs.filter(canPlay).map(s => s.id), UI.play, false) : "")}
          <div class="tour-cover-tiers">
          ${tiersHtml}
          </div>
        </section>` : "";

    // ① 場次：歌單項目可以是歌曲 ID，或本站還沒收錄的 { ja: "曲名" }
    const entryOf = x => typeof x === "string" ? { song: SONG_BY_ID.get(x), key: x } : { song: x.id ? SONG_BY_ID.get(x.id) : null, text: x.ja, key: x.id || `t:${x.ja}` };
    const showEntries = sh => [...(sh.songs || []), ...(sh.encore || [])].map(entryOf);
    const shows = tour.shows || [];
    const publishedShows = shows.filter(sh => (sh.songs || []).length > 0);
    // 已公開場次都有唱的歌＝每場都唱；只在部分場次出現的標「替換曲」（至少兩場公開後才比較）
    const coreKeys = publishedShows.length >= 2
      ? [...new Set(showEntries(publishedShows[0]).map(e => e.key))].filter(k => publishedShows.every(sh => showEntries(sh).some(e => e.key === k)))
      : [];
    const isRotating = key => publishedShows.length >= 2 && !coreKeys.includes(key);
    const todayIso = new Date().toISOString().slice(0, 10);
    const setlistItem = (e, no) => {
      const tag = isRotating(e.key) ? `<span class="tier-tag is-t2">${esc(UI.rotating)}</span>` : "";
      if (e.song) return songRow(e.song, tag, no);
      return `<li><span class="song is-plain"><span class="tour-set-no">${String(no).padStart(2, "0")}</span><span class="thumb tour-thumb-empty" aria-hidden="true"></span><span class="song-main"><span class="name"><span class="ja" lang="ja">${esc(e.text)}</span><span class="sub"><span class="zh">${esc(UI.notOnSite)}</span>${tag}</span></span></span></span></li>`;
    };
    // 同一個場館連續的場次歸成一組，依序標 Day 1、Day 2…（首頁倒數、行事曆、通行證共用）
    const cityGroups = [];
    for (const sh of shows) {
      const last = cityGroups[cityGroups.length - 1];
      if (last && last.venue === sh.venue.ja) last.shows.push(sh);
      else cityGroups.push({ venue: sh.venue.ja, city: sh.city[L.code], cityEn: sh.city.en, venueName: sh.venue[L.code], shows: [sh] });
    }
    const atOf = sh => `${sh.date}T${sh.start}:00+09:00`;
    const showName = (cg, di) => cg.shows.length > 1 ? `${cg.city} ${fmt(UI.day, di + 1)}` : cg.city;
    const passes = cityGroups.flatMap(cg => cg.shows.map((sh, di) => ({ sh, cg, di })));
    // 通行證上的場館平面圖（有 3D 場館的才有；同一個場館只算一次）
    const VC = VENUE_COPY[L.code], prodT = PRODUCTIONS[tour.production || tour.id];
    const mapCache = new Map();
    const passMap = sh => {
      const v = sh.venue3d && VENUES.find(x => x.id === sh.venue3d);
      if (!v || !prodT || !VC) return "";
      if (!mapCache.has(v.id)) mapCache.set(v.id, venueMapSvg(v, prodT, L.code, VC, { thumb: true }));
      return mapCache.get(v.id);
    };
    const VENUE_VIEW_URLS = {
      "有明アリーナ": "https://twconcertview.com/3d/ariake-arena-tokyo"
    };
    const cubeIco = svgIco('<path d="M12 3l8 4.5v9L12 21l-8-4.5v-9z"/><path d="M4 7.5l8 4.5 8-4.5M12 12v9"/>');
    const flipIco = svgIco('<path d="M4 12a8 8 0 0 1 13.7-5.6L20 8.7"/><path d="M20 4v4.7h-4.7"/><path d="M20 12a8 8 0 0 1-13.7 5.6L4 15.3"/><path d="M4 20v-4.7h4.7"/>');
    const brand = String((tour.copy.en && tour.copy.en.shortName) || tc.shortName).toUpperCase();
    const listIco = svgIco('<path d="M9 6.5h11M9 12h11M9 17.5h11"/><circle cx="4.6" cy="6.5" r="1.1"/><circle cx="4.6" cy="12" r="1.1"/><circle cx="4.6" cy="17.5" r="1.1"/>');
    const outIco = svgIco('<path d="M8 16l8-8M10 8h6v6"/>', "tsd-out");
    // 曲目卡（按「看歌單」後放大到畫面中間的那張）：一列一首，點了在新分頁開那首歌，不打斷看卡片
    const trackRow = (s, no, tag = "") => {
      const glow = tileGlow(s);
      return `<li><a class="tsd-row" href="song/${s.id}/" target="_blank" rel="noopener" data-id="${s.id}"${glow ? ` style="--glow:${glow}"` : ""}><span class="tsd-no">${pad2(no)}</span>${thumbHtml(s, 64, 36, true)}<span class="tsd-main"><span class="tsd-ja" lang="ja">${esc(s.ja)}</span><span class="tsd-sub"><span>${esc(subOf(s))}</span>${tag}${penDots(s)}</span></span>${outIco}<span class="sr-only">${esc(UI.newTab)}</span></a></li>`;
    };
    const trackText = (text, no, tag = "") => `<li><span class="tsd-row is-plain"><span class="tsd-no">${pad2(no)}</span><span class="thumb tsd-ph" aria-hidden="true"></span><span class="tsd-main"><span class="tsd-ja" lang="ja">${esc(text)}</span><span class="tsd-sub"><span>${esc(UI.notOnSite)}</span>${tag}</span></span></span></li>`;
    const trackOf = (e, no) => {
      const tag = isRotating(e.key) ? `<span class="tier-tag is-t2">${esc(UI.rotating)}</span>` : "";
      return e.song ? trackRow(e.song, no, tag) : trackText(e.text, no, tag);
    };
    let predCount = 0;
    const predList = groupOrdered.map((list, gi) => list.length ? `<li class="tsd-group"><span>${groupNo(gi)}</span><b>${esc(tour.groups[gi].short[L.code])}</b><small>${esc(fmt(UI.songs, list.length))}</small></li>${list.map(s => trackRow(s, ++predCount)).join("")}` : "").join("");
    const setTemplates = [`<template id="tourSet-pred"><ol class="tsd-list">${predList}</ol></template>`,
      ...publishedShows.map(sh => {
        const main = (sh.songs || []).map(entryOf), enc = (sh.encore || []).map(entryOf);
        return `<template id="tourSet-${esc(sh.id)}"><ol class="tsd-list">${main.map((e, i) => trackOf(e, i + 1)).join("")}${enc.length ? `<li class="tsd-group is-encore"><b>${esc(UI.encoreH)}</b></li>${enc.map((e, i) => trackOf(e, main.length + i + 1)).join("")}` : ""}</ol></template>`;
      })].join("");
    const closeIco = svgIco('<path d="M6 6l12 12M18 6L6 18"/>');
    const eyeOffIco = svgIco('<path d="M3 3l18 18"/><path d="M10.6 10.7a3 3 0 0 0 4.2 4.2"/><path d="M9.9 5.1A10.9 10.9 0 0 1 12 5c5.2 0 9.3 3.1 10.5 7a11.7 11.7 0 0 1-3.3 4.8"/><path d="M6.6 6.6A11.7 11.7 0 0 0 1.5 12c1.2 3.9 5.3 7 10.5 7 1.7 0 3.3-.4 4.7-1"/>');
    const eyeIco = svgIco('<path d="M1.5 12C2.7 8.1 6.8 5 12 5s9.3 3.1 10.5 7c-1.2 3.9-5.3 7-10.5 7S2.7 15.9 1.5 12z"/><circle cx="12" cy="12" r="3"/>', "tsd-reveal-ico");
    const setDlgHtml = `<dialog class="tour-setdlg" id="tourSetDlg" aria-labelledby="tourSetH" data-real="${esc(UI.setReal)}" data-pred="${esc(UI.setPred)}" data-real-note="${esc(UI.setRealNote)}" data-pred-note="${esc(UI.setPredNote)}" data-later-note="${esc(UI.setPendNote)}">
        <article class="tsd-card">
          <span class="tsd-skin" aria-hidden="true"></span>
          <header class="tsd-head">
            <p class="tsd-eyebrow"><span id="tourSetKind"></span><span id="tourSetNo"></span></p>
            <h2 id="tourSetH"></h2>
            <p class="tsd-meta" id="tourSetMeta"></p>
            <p class="tsd-note" id="tourSetNote" hidden></p>
            <button type="button" class="tsd-close" id="tourSetClose" aria-label="${esc(UI.close)}">${closeIco}</button>
          </header>
          <div class="tsd-stage">
            <div class="tsd-body" id="tourSetBody"></div>
            <div class="tsd-veil" id="tourSetVeil" hidden>
              <div class="tsd-veil-card" role="group" aria-labelledby="tourSetVeilH" aria-describedby="tourSetVeilP">
                <span class="tsd-veil-ico" aria-hidden="true">${eyeOffIco}</span>
                <p class="tsd-veil-title" id="tourSetVeilH">${esc(UI.spoilerTitle)}</p>
                <p class="tsd-veil-desc" id="tourSetVeilP">${esc(UI.spoilerDesc)}</p>
                <div class="tsd-veil-acts">
                  <button type="button" class="pill-btn tour-play tsd-reveal" id="tourSetReveal">${eyeIco}<span>${esc(UI.spoilerReveal)}</span></button>
                  <button type="button" class="tsd-keep" id="tourSetKeep">${esc(UI.spoilerKeep)}</button>
                </div>
              </div>
            </div>
          </div>
          <footer class="tsd-foot" id="tourSetFoot">
            <span class="tsd-hint">${outIco}${esc(UI.setHint)}</span>
            <a class="pill-btn tour-play" id="tourSetPlay" href="songs/" target="_blank" rel="noopener">${playIco}<span>${esc(UI.setPlay)}</span><span class="tour-play-n" id="tourSetCount"></span></a>
          </footer>
        </article>
      </dialog>
      ${setTemplates}`;
    // 一場一張通行證：正面是編號、場館平面圖、大大的日期、城市、Day 幾、開場開演；翻面是日期時間場館、3D 看座位、加入行事曆、開演後的歌單
    const passHtml = ({ sh, cg, di }, i) => {
      const multi = cg.shows.length > 1, name = showName(cg, di);
      const [y, m, d] = sh.date.split("-");
      const own = sh.venue3d;
      const viewUrl = own ? `venue/${own}/` : VENUE_VIEW_URLS[cg.venue];
      const viewLink = own ? `<a class="tour-venue-3d" href="${esc(viewUrl)}">${cubeIco}<span>${esc(UI.view3dOwn)}</span></a>`
        : viewUrl ? `<a class="tour-venue-3d" href="${esc(viewUrl)}" target="_blank" rel="noopener">${cubeIco}<span>${esc(UI.view3d)} ↗</span></a>` : "";
      const map = passMap(sh);
      const note = sh.note && sh.note[L.code] ? `<span class="tour-show-note">${esc(sh.note[L.code])}</span>` : "";
      const published = (sh.songs || []).length > 0;
      const ids = published ? showEntries(sh).filter(e => canPlay(e.song)).map(e => e.song.id) : warmPlayIds;
      const setCount = published ? showEntries(sh).length : predCount;
      const cal = sh.date >= todayIso ? calFor(sh, name) : "";
      const wk = L.code === "en" ? `(${sh.day.en})` : `（${sh.day[L.code]}）`;
      // 看歌單：已公開的是那場的歌單；還沒公開（或還在整理）先給預熱的練習順序，標成預估
      const setKind = published ? "real" : sh.date < todayIso ? "pend" : "pred";
      const setBtn = setCount ? `<button type="button" class="ps-setbtn" data-set="tourSet-${published ? esc(sh.id) : "pred"}" data-kind="${setKind}" data-no="#${String(i + 1).padStart(2, "0")}" data-title="${esc(name)}" data-meta="${esc(`${y}/${m}/${d}${wk}・${cg.venueName}`)}" data-play="${esc(ids.length ? playHref(ids) : "")}">${listIco}<span>${esc(published ? UI.viewSetReal : UI.viewSet)}</span><span class="ps-setbtn-n">${esc(fmt(UI.songs, setCount))}</span></button>` : "";
      return `<li class="ly-item" id="show-${esc(sh.id)}" data-at="${esc(atOf(sh))}">
              <span class="ly-clip" aria-hidden="true"></span>
              <article class="tour-pass" aria-labelledby="passH-${esc(sh.id)}">
                <div class="ps-face ps-front">
                  <div class="ps-top"><span class="ps-brand">${esc(brand)}</span><span class="tour-day-chip" data-chip hidden></span><span class="ps-no">#${String(i + 1).padStart(2, "0")}</span></div>
                  <div class="ps-map${map ? "" : " is-empty"}" aria-hidden="true">${map || `<span>${esc(String(cg.cityEn || "").toUpperCase())}</span>`}</div>
                  <p class="ps-when"><time class="ps-md" datetime="${esc(atOf(sh))}">${m}.${d}</time><span class="ps-wk">${esc(String(sh.day.en).toUpperCase().slice(0, 3))}</span></p>
                  <h3 class="ps-city" id="passH-${esc(sh.id)}"><span>${esc(cg.city)}</span>${multi ? `<span class="tour-day-label">${esc(fmt(UI.day, di + 1))}</span>` : ""}</h3>
                  <p class="ps-venue" lang="ja">${esc(cg.venueName)}</p>
                  <div class="ps-foot"><span class="ps-time">OPEN ${esc(sh.open)}<i aria-hidden="true">/</i>START ${esc(sh.start)}</span><button type="button" class="ps-flip" aria-expanded="false" aria-controls="passBack-${esc(sh.id)}" aria-label="${esc(`${UI.flip}：${name}`)}">${flipIco}</button></div>
                </div>
                <div class="ps-face ps-back" id="passBack-${esc(sh.id)}">
                  <div class="ps-top"><span class="ps-brand">${esc(name)}</span>${note}</div>
                  <p class="ps-date">${esc(`${y}/${m}/${d}${wk}`)}<span>OPEN ${esc(sh.open)} / START ${esc(sh.start)}</span></p>
                  <div class="ps-acts">${setBtn}${viewLink}${cal}</div>
                  <button type="button" class="ps-flip ps-unflip">${flipIco}<span>${esc(UI.unflip)}</span></button>
                </div>
              </article>
            </li>`;
    };
    const startIdx = Math.max(0, passes.findIndex(p => p.sh.date >= todayIso));
    const lanyardHtml = passes.length ? `<div class="lanyard" id="tourLanyard" data-start="${startIdx}">
          <svg class="ly-wire" aria-hidden="true" focusable="false"><path/></svg>
          <ol class="ly-track">
            ${passes.map(passHtml).join("\n            ")}
          </ol>
          <div class="ly-ctrl">
            <button type="button" class="round-btn ly-prev" aria-label="${esc(UI.passPrev)}" aria-controls="tourLanyard"><span><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M14.5 6l-6 6 6 6"/></svg></span></button>
            <div class="ly-dots">${passes.map(({ sh, cg, di }, i) => `<button type="button" class="ly-dot" data-go="${i}" aria-label="${esc(`${showName(cg, di)}・${fmtDate(sh.date, false)}`)}"></button>`).join("")}</div>
            <button type="button" class="round-btn ly-next" aria-label="${esc(UI.passNext)}" aria-controls="tourLanyard"><span><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M9.5 6l6 6-6 6"/></svg></span></button>
          </div>
        </div>` : "";
    // 開演後公開的歌單：收起來（含劇透），點開才看到；通行證翻面的「看歌單」連到這裡
    const setlistDetails = ({ sh, cg, di }) => {
      const main = (sh.songs || []).map(entryOf), enc = (sh.encore || []).map(entryOf);
      const ids = [...main, ...enc].filter(e => canPlay(e.song)).map(e => e.song.id);
      const src = sh.source && sh.source.url ? `<a class="tour-source" href="${esc(sh.source.url)}" target="_blank" rel="noopener">${esc(UI.source)}：${esc(sh.source.name || sh.source.url)} ↗</a>` : "";
      const encHtml = enc.length ? `<li class="tour-encore">${esc(UI.encore)}</li>${enc.map((e, i) => setlistItem(e, main.length + i + 1)).join("")}` : "";
      return `<details class="tour-day" id="setlist-${esc(sh.id)}">
            <summary><span class="tour-day-name">${esc(showName(cg, di))}<small>${esc(fmtDate(sh.date, false))}</small></span><span class="tour-day-reveal">${esc(fmt(UI.published, main.length + enc.length))}${svgIco('<path d="M6 9.5l6 6 6-6"/>')}</span></summary>
            <div class="tour-day-body">
              <div class="tour-day-actions">${playBtn(ids, UI.playShow)}${src}</div>
              <ol class="songs tour-setlist">${main.map((e, i) => setlistItem(e, i + 1)).join("")}${encHtml}</ol>
            </div>
          </details>`;
    };
    const coreSongs = coreKeys.map(k => SONG_BY_ID.get(k)).filter(Boolean);
    const coreHtml = coreSongs.length ? `<details class="tour-day tour-core" id="show-core">
            <summary><span class="tour-day-name">${esc(UI.core)}<small>${esc(fmt(UI.coreSub, publishedShows.length))}</small></span><span class="tour-day-reveal">${esc(fmt(UI.coreSum, coreSongs.length))}${svgIco('<path d="M6 9.5l6 6 6-6"/>')}</span></summary>
            <div class="tour-day-body">
              <div class="tour-day-actions">${playBtn(coreSongs.filter(canPlay).map(s => s.id), UI.play)}</div>
              <ul class="songs tour-songs">${coreSongs.map(s => songRow(s)).join("")}</ul>
            </div>
          </details>` : "";
    const setlistsHtml = publishedShows.length ? `<div class="tour-setlists">
          ${coreHtml}
          ${passes.filter(p => (p.sh.songs || []).length).map(setlistDetails).join("\n          ")}
        </div>` : "";

    // ⑤ 常見問題：跟首頁一樣排成對話（問題是右邊的藍色泡泡，回答是左邊站長的泡泡）
    const ava = `<span class="faq-ava" aria-hidden="true"><svg viewBox="0 0 24 24"><circle cx="12" cy="12" r="11" fill="#02b4f5"/><path d="M12 5.2c-2.3 0-3.7 1.7-3.7 4 0 1.6-.5 3.4-1.2 5.2-.5 1.3-.6 2.6-.2 3.6h10.2c.4-1 .3-2.3-.2-3.6-.7-1.8-1.2-3.6-1.2-5.2 0-2.3-1.4-4-3.7-4z" fill="#070a12"/></svg></span>`;
    const faqHtml = (tc.faqs || []).map(f => `
            <div class="faq-item"><h3 class="faq-q">${esc(f.q)}</h3><div class="faq-a">${ava}<p>${esc(f.a)}</p></div></div>`).join("");

    const cityCount = new Set(shows.map(sh => sh.city.ja)).size;
    const metaLine = shows.length ? fmt(UI.dates, fmtDate(shows[0].date), fmtDate(shows[shows.length - 1].date, L.code === "en"), cityCount, shows.length) : "";
    const statusLine = publishedShows.length ? fmt(UI.statusN, publishedShows.length, shows.length) : UI.status0;

    // 開演倒數（主視覺下緣的毛玻璃條）：場次資料放 JSON，由頁面腳本挑最近、還沒結束的那場，天、時、分、秒一格一格翻；沒有 JS 或全部演完時不顯示
    const countData = {
      shows: passes.map(({ sh, cg, di }) => ({
        at: atOf(sh),
        name: showName(cg, di),
        meta: [`${fmtDate(sh.date, false)}${L.code === "en" ? ` (${sh.day.en})` : `（${sh.day[L.code]}）`}`, sh.venue[L.code], `START\u00a0${sh.start}`].join(COUNT_T.sep)
      })),
      t: COUNT_T
    };
    const unitHtml = (u, label) => `<span class="tc-u"><b class="tc-odo" data-u="${u}">--</b><small>${label}</small></span>`;
    const countHtml = shows.length ? `<aside class="tour-count" id="tourCount" aria-labelledby="tourCountLead" hidden>
            <div class="tc-info">
              <p class="tc-lead"><span class="tc-dot" aria-hidden="true"></span><span id="tourCountLead"></span></p>
              <p class="tc-name" id="tourCountName"></p>
              <p class="tc-meta" id="tourCountMeta"></p>
            </div>
            <div class="tc-clock" id="tourCountClock" role="timer">${unitHtml("d", "DAYS")}${unitHtml("h", "HRS")}${unitHtml("m", "MIN")}${unitHtml("s", "SEC")}</div>
            <p class="tc-live" id="tourCountLive" hidden>${esc(COUNT_T.live)}</p>
            <div class="tc-bar" id="tourCountBar" role="progressbar" aria-label="${esc(UI.cdTitle)}" aria-valuemin="0" aria-valuemax="100"><i id="tourCountFill"></i></div>
            <script type="application/json" id="tourCountData">${json(countData)}</script>
          </aside>` : "";

    // 主視覺：滿版的暗舞台（不分深淺色），頂欄蓋在上面。三道聚光燈慢慢搖；中間是 MV 封面排成的一圈彎曲卡片，自己慢慢轉，
    // 可以拖曳：左右甩是轉圈、上下甩是整圈翻滾，放手後慢慢回到原本的角度繼續轉；點一張封面進那首歌。往下捲時整圈往後翻倒
    const ringBase = (tour.hero && tour.hero.length ? tour.hero.map(id => SONG_BY_ID.get(id)) : uniqueTourSongs).filter(s => s && thumbWebpSrc(s, true)).slice(0, 12);
    // 少於 10 首就重複排滿一圈（太少張圈會破）
    const ringSongs = ringBase.length && ringBase.length < 10 ? Array.from({ length: 10 }, (_, i) => ringBase[i % ringBase.length]) : ringBase;
    // 每張卡切成 5 條直條，各自轉一個角度貼在圓柱上，看起來就是彎的；正反面都有圖（反面暗一點），翻滾到背面也好看
    const RING_STRIPS = 5;
    const ringHtml = ringSongs.map((s, i) => `<a class="tb-card" href="song/${s.id}/" tabindex="-1" draggable="false" style="--i:${i};--img:url(${thumbWebpSrc(s, true)});--glow:${tileGlow(s) || "var(--ta)"}">${Array.from({ length: RING_STRIPS }, (_, k) => `<i style="--k:${k}"></i>`).join("")}</a>`).join("");
    const theme = tour.theme || {};
    const themeStyle = `--ta:${theme.a || "#3d8bff"};--tb:${theme.b || "#ff5c9a"}`;

    // ② 官方公演與入場須知（copy.<語言>.notice，選填；沿用首頁新手須知 3D 切角通行證 Carousel 樣式＋像素 Ado 裝扮）
    const nc = tc.notice && Array.isArray(tc.notice.cards) && tc.notice.cards.length ? tc.notice : null;
    const noticeSourceUrl = tour.noticeUrl || tour.officialUrl || "";
    const noticeSide = nc && noticeSourceUrl && nc.sourceLabel
      ? `<a class="tint-link home-notes-more tour-notice-src" href="${esc(noticeSourceUrl)}" target="_blank" rel="noopener">${esc(nc.sourceLabel)}${arrow}</a>`
      : "";
    const noticeTotal = nc ? nc.cards.length : 0;
    const noticePosOf = i => {
      const half = Math.floor(noticeTotal / 2);
      let d = i % noticeTotal;
      if (d > half) d -= noticeTotal;
      if (d < -half) d += noticeTotal;
      return d === 0 ? "center" : d === -1 ? "prev" : d === 1 ? "next" : d < -1 ? "far-l" : "far-r";
    };
    const hncPrevIco = svgIco('<path d="M14.5 6l-6 6 6 6"/>');
    const hncNextIco = svgIco('<path d="M9.5 6l6 6-6 6"/>');
    const noticeUi = {
      zh: { role: "輪播", region: "公演與入場須知輪播", dots: "須知分頁", dotN: n => `第 ${n} 張` },
      en: { role: "carousel", region: "Attendance & venue guidelines carousel", dots: "Notice slides", dotN: n => `Slide ${n}` },
      ja: { role: "カルーセル", region: "公演案内・注意事項カルーセル", dots: "注意事項ページ", dotN: n => `${n}枚目` }
    }[L.code];
    const noticeCardHtml = (c, i) => {
      const pos = noticePosOf(i);
      const artKey = c.art || "is-prep";
      const artSvg = alertArt ? alertArt.guide(artKey) : "";
      const pts = (c.points || []).length
        ? `<ul class="home-note-extra">${c.points.map(p => `<li>${esc(p)}</li>`).join("")}</ul>`
        : "";
      const links = (c.links || []).length
        ? `<div class="tn-links">${c.links.map(lk => `<a class="tn-link" href="${esc(lk.url)}" target="_blank" rel="noopener"${pos === "center" ? "" : ' tabindex="-1"'}><span>${esc(lk.label)}</span><span aria-hidden="true">↗</span></a>`).join("")}</div>`
        : "";
      return `<li class="home-note hnc-slide tour-notice-card${c.warn ? " is-warn" : ""}" data-rule="${esc(artKey)}" data-idx="${i}" data-pos="${pos}">
              <div class="hnc-shell"${pos === "center" ? "" : ' aria-hidden="true"'}>
                <div class="hnc-card">
                  <div class="hnc-art" aria-hidden="true">${artSvg}</div>
                  <span class="hnc-perf" aria-hidden="true"></span>
                  <div class="hnc-content">
                    <div class="hnc-meta">
                      <span class="hnc-num">${pad2(i + 1)}</span>
                      ${c.kicker ? `<span class="hn-kicker" aria-hidden="true">${esc(c.kicker)}</span>` : ""}
                    </div>
                    <h3 id="noticeC${i}">${esc(c.title)}</h3>
                    ${c.lead ? `<p class="hn-body">${esc(c.lead)}</p>` : ""}
                    ${pts}${links}
                  </div>
                </div>
              </div>
            </li>`;
    };
    const noticeDotsHtml = nc
      ? nc.cards.map((c, i) => `<button type="button" class="hnc-dot" data-hnc-to="${i}" role="tab" aria-selected="${i === 0 ? "true" : "false"}" aria-label="${esc(`${noticeUi.dotN(i + 1)}：${c.title}`)}"></button>`).join("")
      : "";
    const noticeHtml = nc ? `<section class="tour-sec home-notes is-carousel tour-notice" id="notice" aria-labelledby="noticeH">
        ${headHtml("noticeH", nc.eyebrow || "Official notice", nc.title, nc.sub || "", noticeSide)}
        <div class="hnc" id="tourNoticeCar" data-hnc data-count="${noticeTotal}" role="region" aria-roledescription="${esc(noticeUi.role)}" aria-label="${esc(noticeUi.region)}">
          <div class="hnc-stage" tabindex="0">
            <ul class="hnc-track">
              ${nc.cards.map(noticeCardHtml).join("\n              ")}
            </ul>
          </div>
          <div class="hnc-controls">
            <div class="hnc-dots" role="tablist" aria-label="${esc(noticeUi.dots)}">${noticeDotsHtml}</div>
            <div class="hnc-nav">
              <button type="button" class="hnc-btn" data-hnc-dir="-1" aria-label="${esc(UI.noticePrev)}">${hncPrevIco}</button>
              <button type="button" class="hnc-btn" data-hnc-dir="1" aria-label="${esc(UI.noticeNext)}">${hncNextIco}</button>
            </div>
          </div>
        </div>
      </section>` : "";

    // 本頁導覽：電腦黏在頂欄下（捲過主視覺後變毛玻璃），手機浮在畫面底部；捲到哪一段，底下那塊膠囊就滑過去；最右邊一顆開練
    const secs = [...(passes.length ? [["shows", UI.navShows]] : []), ...(noticeHtml ? [["notice", UI.navNotice]] : []), ["warmup", UI.navWarm], ...(moreHtml ? [["covers", moreKind === "originals" ? UI.navOriginals : UI.navCovers]] : []), ["faq", UI.navFaq]];
    const localHtml = `<nav class="tour-local" id="tourLocal" aria-label="${esc(UI.nav)}">
        <div class="tl-in">
          <div class="tl-chips">
            <span class="tl-ind" aria-hidden="true"></span>
            ${secs.map(([id, label]) => `<a class="tl-chip" href="${rest}#${id}" data-sec="${id}">${esc(label)}</a>`).join("\n            ")}
          </div>
          ${warmPlayIds.length ? `<a class="tl-play" href="${esc(playHref(warmPlayIds))}">${playIco}<span>${esc(UI.playShort)}</span></a>` : ""}
        </div>
        <span class="tl-progress" aria-hidden="true"><i></i></span>
      </nav>`;

    const wishCfg = tour.wishlist && Array.isArray(tour.wishlist.songs) && tour.wishlist.songs.length ? tour.wishlist : null;
    const wishEntries = wishCfg ? wishCfg.songs.map(x => {
      if (typeof x === "string") return { song: SONG_BY_ID.get(x) || null, note: null };
      if (x && typeof x === "object") {
        const song = x.id ? (SONG_BY_ID.get(x.id) || null) : null;
        return { song, text: x.ja || "", note: (x.note && x.note[L.code]) || (x.sub && x.sub[L.code]) || "" };
      }
      return { song: null, text: "", note: "" };
    }).filter(e => e.song || e.text) : [];
    const wishPlayIds = wishEntries.filter(e => canPlay(e.song)).map(e => e.song.id);
    // 站長私心想聽＝セトリ最後的 ENCORE：跟預熱同一種一行一首的大字，編號 EN1…，也會帶動台下手燈換色
    const wishRow = (e, i) => {
      const lab = `EN${i + 1}`, s = e.song, p = sharedPenOf(s, PEN, T);
      const sub = e.note || (s ? subOf(s) : UI.notOnSite);
      const attrs = `data-n="${lab}"${s && thumbWebpSrc(s) ? ` data-thumb="${thumbWebpSrc(s)}"` : ""} data-cols="${p.cols.join(",")}" data-glow="${esc(p.shortText)}" style="--rc:${p.cols[0]}"`;
      const thumb = s && s.yt ? `<img class="wu-thumb" src="https://i.ytimg.com/vi_webp/${s.yt}/mqdefault.webp" alt="" width="320" height="180" loading="lazy" decoding="async">` : `<span class="wu-thumb is-ph" aria-hidden="true"></span>`;
      const inner = `<span class="wu-no">${lab}</span>${thumb}<span class="wu-t" lang="ja">${esc(s ? s.ja : e.text)}</span><span class="wu-meta"><span class="wu-sub">${esc(sub)}</span></span><span class="wu-pen">${s ? penDots(s) : ""}</span>`;
      if (!s) return `<li class="wu-li"><span class="wu-row tour-wish-card is-plain" data-wish-text="${esc(e.text)}" ${attrs}>${inner}</span></li>`;
      return `<li class="wu-li" data-song="${s.id}"><a class="wu-row tour-wish-card" href="song/${s.id}/" data-wish-id="${s.id}" ${attrs}>${inner}<span class="wu-check" aria-hidden="true">${svgIco('<path d="M5 12.5l4.5 4.5L19 7.5"/>')}</span>${outArrow}</a>${pvBtn(s, "pv-btn-row")}</li>`;
    };
    const wishlistHtml = wishCfg && wishEntries.length ? `<aside class="wu-block wu-encore tour-wish" id="tourWishlist" aria-labelledby="tourWishH">
            <header class="wu-bh">
              <div class="wu-bc">
                <h3 id="tourWishH">${esc(wishCfg.title[L.code])}<span class="count">${esc(fmt(UI.songs, wishEntries.length))}</span></h3>
                <p>${esc(wishCfg.sub[L.code])}</p>
              </div>
              ${wishPlayIds.length ? `<a class="tour-play wu-play" href="${esc(playHref(wishPlayIds))}">${playIco}<span>${esc(UI.play)}</span><small>${esc(fmt(UI.songs, wishPlayIds.length))}</small></a>` : ""}
            </header>
            <ol class="wu-list">${wishEntries.map(wishRow).join("")}</ol>
          </aside>` : "";

    const heroTitle = tc.heroName || tc.name;
    const tourMainHtml = `<main class="col tour-main tour-page" id="main" style="${themeStyle}">
      <section class="tour-hero" id="tourHero" aria-labelledby="tourH">
        <div class="tour-hero-band">
          <div class="tour-stage" id="tourStage" aria-hidden="true">
            <span class="ts-beam is-a"></span><span class="ts-beam is-b"></span><span class="ts-beam is-c"></span>
            <span class="ts-floor"></span>
          </div>
          <div class="tour-hero-copy">
            <p class="home-eyebrow tour-eyebrow">${esc(tc.badge)}</p>
            <h1 id="tourH"${[...heroTitle.replace(/\|/g, "")].length > 20 ? ' class="is-long"' : ""}>${heroTitle.split("|").map(p => `<span class="tour-h-part">${esc(p)}</span>`).join("<wbr>")}</h1>
            <p class="tour-meta">${esc(metaLine)}<span class="tour-meta-status">${esc(statusLine)}</span></p>
          </div>
          <div class="tumble" id="tourTumble" aria-hidden="true" style="--n:${ringSongs.length};--S:${RING_STRIPS}">
            <div class="tb-ring">${ringHtml}</div>
            <span class="tb-cursor"><i></i><b>${esc(UI.drag)}</b></span>
          </div>
          <div class="tour-hero-foot">
            ${warmPlayIds.length ? `<a class="btn primary tour-cta-main" href="${esc(playHref(warmPlayIds))}">${playIco}<span>${esc(UI.playAll)}</span><span class="tour-cta-n">${esc(fmt(UI.songs, warmPlayIds.length))}</span></a>` : ""}
            ${countHtml}
          </div>
        </div>
      </section>

      ${localHtml}

      ${passes.length ? `<section class="tour-sec tour-shows" id="shows" aria-labelledby="showsH">
        ${headHtml("showsH", UI.eShows, tc.showsTitle, tc.showsSub)}
        ${lanyardHtml}
        <p class="tour-note">${esc(UI.jst)}</p>
        ${setlistsHtml}
        ${setDlgHtml}
      </section>` : ""}

      ${noticeHtml}

      <section class="tour-sec tour-warm" id="warmup" aria-labelledby="warmH">
        ${shelvesHtml.replace("<!--wu-encore-->", () => wishlistHtml)}
      </section>

      ${moreHtml}

      <section class="faq tour-sec" id="faq" aria-labelledby="faqH">
        <div class="faq-side">
          ${headHtml("faqH", "FAQ", tc.faqTitle, "")}
          <a class="tint-link guide-entry-link" href="guide/">${esc(GC.linkTour)}${arrow}</a>
        </div>
        <div class="faq-list">${faqHtml}
        </div>
      </section>
    </main>`;

    let tourHtml = page(tpl, L, T, { rest, base: "../../", title: tc.title, desc: tc.desc, ld: tourLd });
    tourHtml = setRouteCss(tourHtml, up, ["core", "tour"], "tour route css");
    tourHtml = mustReplace(tourHtml, '<body>', '<body class="on-tour">', "tour <body>");
    tourHtml = mustReplace(tourHtml, /(?:<canvas id="fx"|<div class="cueframe")[\s\S]*?<div class="shell">/, '<div class="shell">', "tour strip canvases");
    tourHtml = mustReplace(tourHtml, /<main class="col" id="main">[\s\S]*?<\/main>/, () => tourMainHtml, "tour <main>");
    tourHtml = tourHtml.replace(/<button type="button" id="(?:logBtn|feedbackBtn|pwaInstallBtn)"[^>]*>[^<]*<\/button>\s*/g, "");
    tourHtml = mustReplace(tourHtml, /<div class="toast" id="toast"[\s\S]*?<\/body>/, () => `${tourInlineScript}\n</body>`, "tour strip dialogs & app scripts");
    write(`${L.dir}${rest}index.html`, tourHtml);

    // ── 首頁的開演倒數橫幅（天、時、分）：只做主打巡演；還沒開演的場次都放進資料，app.js 挑最近、還沒結束的那場倒數 ──
    if (tour === (TOURS.find(t => t.active) || TOURS[0])) {
      const CD_T = {
        zh: { open: "開場", start: "開演", sep: "・", wk: d => `（${d}）`, live: "正在開演", sr: "距離{0}開演還有 {1} 天 {2} 小時 {3} 分" },
        en: { open: "Doors", start: "Start", sep: " · ", wk: d => ` (${d})`, live: "On stage now", sr: "{1} days {2} hours {3} minutes until {0}" },
        ja: { open: "開場", start: "開演", sep: "・", wk: d => `（${d}）`, live: "公演中", sr: "{0}開演まであと {1} 日 {2} 時間 {3} 分" }
      }[L.code];
      const cdDate = sh => { const [y, m, d] = sh.date.split("-"); return L.code === "en" ? `${fmtDate(sh.date)}${CD_T.wk(sh.day.en)}` : `${y}.${+m}.${+d}${CD_T.wk(sh.day[L.code])}`; };
      const cdTime = sh => L.code === "en" ? `${CD_T.open} ${sh.open}${CD_T.sep}${CD_T.start} ${sh.start}` : `${sh.open} ${CD_T.open}\u3000${sh.start} ${CD_T.start}`;
      const upcoming = cityGroups.flatMap(cg => cg.shows.map((sh, di) => ({ sh, name: cg.shows.length > 1 ? `${cg.city} ${fmt(UI.day, di + 1)}` : cg.city, cg })))
        .filter(x => x.sh.date >= todayIso)
        .map(x => ({ at: `${x.sh.date}T${x.sh.start}:00+09:00`, name: x.name, d: cdDate(x.sh), v: `${x.cg.city}${CD_T.sep}${x.cg.venueName}`, t: cdTime(x.sh) }));
      if (upcoming.length) {
        const f = upcoming[0];
        const unit = (id, label) => `<span class="tcd-u"><b id="${id}">--</b><small>${label}</small></span>`;
        homeCdHtml = `<section class="tour-cd-sec" id="tourBanner" aria-label="${esc(tc.bannerTitle || tc.name)}">
        <div class="tour-cd" id="tourCd">
          <div class="tcd-clock" aria-hidden="true">${unit("tcdD", "DAYS")}${unit("tcdH", "HRS")}${unit("tcdM", "MIN")}</div>
          <p class="tcd-live" id="tcdLive" hidden>${esc(CD_T.live)}</p>
          <p class="sr-only" id="tcdSr"></p>
          <div class="tcd-info">
            <p class="tcd-l1"><span class="tcd-date" id="tcdDate">${esc(f.d)}</span><span class="tcd-venue" id="tcdVenue">${esc(f.v)}</span></p>
            <p class="tcd-l2" id="tcdTime">${esc(f.t)}</p>
          </div>
          <a class="tcd-go tour-banner" href="${rest}"><span class="tcd-go-t">${esc(tc.bannerCta)}</span>${arrow}</a>
          <script type="application/json" id="tourCdData">${json({ shows: upcoming, t: { live: CD_T.live, sr: CD_T.sr } })}</script>
        </div>
      </section>`;
      }
    }
  }

  return homeCdHtml;
}

// ── 演唱會新手攻略＆手燈色票小抄（guide/）：跟巡演頁一樣是獨立靜態頁，不載主站大型腳本 ──
//    找歌、篩選交給歌曲練習頁；這頁只做第一次去需要的：① 現場規定 → ② 出發檢查清單 → ③ 應援動作 → ④ 手燈顏色 → ⑤ 常見問題（版面見下面）
export function renderGuidePage({
  L, T, tpl, up, home, urls, GC, helpers, tourInlineScript,
  SITE, THREADS, INSTAGRAM, ADO,
  SONGS, SONG_BY_ID, TOURS, PRACTICE, PENC, PEN_ORDER,
  alertArt, esc, penOf, indexableSongsOf, guideUpdatedOf,
  page, setRouteCss, write
}) {
  const { pvBtn } = helpers;
  // 色票牆呈現全部已確認曲目（含自由搖，排除僅參考原曲與未發行曲），不隨單語 SEO 索引收斂而缺歌
  const guideConfirmedSongs = SONGS.filter(s => !s.hold && !s.upcoming && !s.orig);
  const rest = "guide/";
  const url = home + rest;
  if (L.code === "zh") urls.push(rest);
  const fill = (str, map) => String(str).replace(/\{(\w+)\}/g, (m, k) => (k in map ? map[k] : m));
  const sep = L.code === "en" ? ", " : T("、");

  // 色票牆上的歌：已確認應援或自由搖、已發行；每首只放進主色（第一個顏色）那張卡，
  // 卡內必練曲照 PRACTICE[1] 的順序排最前面，其餘照發行日期
  const MUST = PRACTICE[1] || [];
  const wallSongs = guideConfirmedSongs.slice().sort((a, b) => {
    const ia = MUST.indexOf(a.id), ib = MUST.indexOf(b.id);
    if (ia >= 0 || ib >= 0) return (ia < 0 ? 1e3 : ia) - (ib < 0 ? 1e3 : ib);
    return a.date.localeCompare(b.date) || a.no - b.no;
  });
  const penInfo = new Map(wallSongs.map(s => [s.id, penOf(s, T)]));
  const colorsOf = s => (penInfo.get(s.id).none ? [] : penInfo.get(s.id).keys);
  const mainOf = s => colorsOf(s)[0] || "none";
  const colorName = k => (k === "none" ? GC.noneName : k === "彩" ? T("彩色") : T(PENC[k][0]));
  const colorHex = k => (PENC[k] ? PENC[k][1] : PENC.青[1]);
  const dotHtml = k => (k === "彩" ? `<i class="rb"></i>` : `<i style="--c:${colorHex(k)}"></i>`);
  const swatchAttr = k => (k === "none" ? ' data-none="1"' : k === "彩" ? ' data-rb="1"' : ` style="--gc:${colorHex(k)}"`);
  const wallKeys = [...PEN_ORDER, "none"].filter(k => wallSongs.some(s => mainOf(s) === k));
  const usedColors = wallKeys.filter(k => k !== "none");
  const nameFor = s => (L.code === "en" ? `"${namePart(s, "en") || s.ja}"` : `〈${s.ja}〉`);
  const mustSongs = MUST.map(id => SONG_BY_ID.get(id)).filter(Boolean);
  const vars = { mustN: mustSongs.length, must: mustSongs.map(nameFor).join(sep), covers: wallSongs.filter(s => s.cover).length, songs: wallSongs.length, all: SONGS.length, n: usedColors.length };

  // 版面：整頁用首頁那一套元件（英文小標＋粗標題的 .home-head、--band 大圓角卡片、禁止標誌卡、門票、對話式常見問題），
  // 只放第一次去的人真的需要的東西：
  //   主標（一句話＋兩顆按鈕，右邊一把手燈扇）→ ① 現場規定（兩張禁令卡＋三張規定卡，跟首頁同一種卡）→ ② 出發檢查清單（門票）
  //   → ③ 應援動作（舞台＋六張動作卡）→ ④ 手燈顏色（一色一張卡，卡裡是歌名）→ ⑤ 常見問題（對話）
  // 首頁「新手須知」那塊是這頁的縮短版：卡片長得一樣、連到這頁同一條（#rule-…），勾選紀錄共用
  const plain = str => String(str).replace(/\*\*/g, "");
  const rich = str => esc(str).replace(/\*\*(.+?)\*\*/g, '<strong class="guide-hot">$1</strong>');
  const ico = d => `<svg viewBox="0 0 24 24" aria-hidden="true">${d}</svg>`;
  const headHtml = (id, eyebrow, title, sub) => `<div class="home-head">
            <p class="home-eyebrow" aria-hidden="true">${eyebrow}</p>
            <h2 id="${id}H">${esc(title)}</h2>${sub ? `
            <p class="sec-sub">${rich(sub)}</p>` : ""}
          </div>`;
  const starIco = `<svg class="guide-star" viewBox="0 0 24 24" aria-hidden="true">${GUIDE_ICONS.star}</svg>`;
  const penKeys = PEN_ORDER.filter(k => PENC[k] && k !== "彩");

  // 主視覺（伸縮展開式單色印刷海報畫廊）：
  // 5 張純向量單色海報（紅禁拍／黃望遠鏡／手燈即時全卡變色／深藍玫瑰／白紙九格進度），去掉裝飾編號與英文小標：
  // - 桌機：5 片實色海報並排（1 片展開＋4 片直式書脊露出實物局部），滑過（90ms 意圖延遲）／點擊／左右鍵絲滑展開
  // - 手機（<= 860px）：直向疊紙（5 片同尺寸海報互疊露出 60px 紙邊，只動 GPU transform 切換、頁高不變、首屏五片全見）
  const CAROUSEL = {
    zh: {
      region: "新手須知 5 張單色海報畫廊",
      prev: "上一張",
      next: "下一張",
      cards: [
        {
          kind: "ban1", href: "#rule-photo",
          spine: "禁拍錄影",
          title: "全程禁止拍照錄影",
          note: "錄音也不行，開演前的空舞台也一樣。手機靜音，收進包包。",
          cta: "看現場規定"
        },
        {
          kind: "ban2", href: "#rule-binoculars",
          spine: "禁帶望遠鏡",
          title: "望遠鏡不能帶進場",
          note: "Ado 不公開長相，雙筒、單筒、看劇用的都禁止。",
          cta: "看現場規定"
        },
        {
          kind: "light", href: "#rule-penlight",
          spine: "手燈中控",
          title: "有中控，手燈會自己變色",
          note: "沒中控就照色表切，不確定或 MC 時用藍色。",
          cta: "看手燈用法"
        },
        {
          kind: "rose", href: "#rule-dresscode",
          spine: "玫瑰禮儀",
          title: "玫瑰穿搭，想戴再戴",
          note: "不強制。大合唱再一起唱，手燈別舉過頭。",
          cta: "看穿搭與禮儀"
        },
        {
          kind: "check", href: "#check",
          spine: "出發清單",
          title: "出門前，確認這 9 項",
          note: "電子票、身分證、備用電池、飲用水，逐項打勾。",
          cta: "開始打勾"
        }
      ]
    },
    en: {
      region: "Five-panel concert poster beginner guide",
      prev: "Previous panel",
      next: "Next panel",
      cards: [
        {
          kind: "ban1", href: "#rule-photo",
          spine: "No photos",
          title: "No photos, video or audio",
          note: "Not even of the empty stage. Silence your phone and keep it in your bag.",
          cta: "Read the rules"
        },
        {
          kind: "ban2", href: "#rule-binoculars",
          spine: "No binoculars",
          title: "Leave the binoculars at home",
          note: "Ado keeps her face private, so monoculars and opera glasses are banned too.",
          cta: "Read the rules"
        },
        {
          kind: "light", href: "#rule-penlight",
          spine: "Penlight",
          title: "Synced shows change the color for you",
          note: "No sync? Follow the color chart, or use blue when unsure and during MCs.",
          cta: "How penlights work"
        },
        {
          kind: "rose", href: "#rule-dresscode",
          spine: "Blue rose",
          title: "Roses are welcome, never required",
          note: "Sing in the big choruses, and keep your penlight below head height.",
          cta: "Outfits and manners"
        },
        {
          kind: "check", href: "#check",
          spine: "Checklist",
          title: "Nine things to check before you go",
          note: "E-ticket, photo ID, spare batteries and water. Tick them off one by one.",
          cta: "Start checking"
        }
      ]
    },
    ja: {
      region: "初心者ガイド 5 枚ポスターギャラリー",
      prev: "前のパネル",
      next: "次のパネル",
      cards: [
        {
          kind: "ban1", href: "#rule-photo",
          spine: "撮影禁止",
          title: "撮影・録音はすべて禁止",
          note: "開演前の無人ステージもNG。スマホはマナーモードにしてカバンへ。",
          cta: "会場ルールを見る"
        },
        {
          kind: "ban2", href: "#rule-binoculars",
          spine: "双眼鏡NG",
          title: "双眼鏡は持ち込めません",
          note: "Ado は顔を公開していないため、単眼鏡やオペラグラスも禁止です。",
          cta: "会場ルールを見る"
        },
        {
          kind: "light", href: "#rule-penlight",
          spine: "ペンライト",
          title: "制御ありなら、色は自動で変わる",
          note: "制御なしは色表を見て手動で。迷ったときと MC 中は青に。",
          cta: "使い方を見る"
        },
        {
          kind: "rose", href: "#rule-dresscode",
          spine: "薔薇・マナー",
          title: "薔薇コーデは、したい人だけ",
          note: "強制ではありません。歌うのは合唱で、ペンライトは頭より下に。",
          cta: "服装とマナーを見る"
        },
        {
          kind: "check", href: "#check",
          spine: "持ち物確認",
          title: "出発前に確認する 9 項目",
          note: "電子チケット、身分証、予備の電池、飲み物を一つずつチェック。",
          cta: "チェックを始める"
        }
      ]
    }
  }[L.code];

  const downArrow = `<svg class="ge-arr" viewBox="0 0 24 24" aria-hidden="true"><path d="M12 5v14M6 13l6 6 6-6"/></svg>`;
  const penDotHtml = penKeys.map((k, i) => `<button type="button" class="ge-pdot${i === 0 ? " is-on" : ""}" style="--pc:${PENC[k][1]}" data-col="${PENC[k][1]}" aria-label="${esc(colorName(k))}" aria-pressed="${i === 0 ? "true" : "false"}"></button>`).join("");

  // 純向量單色印刷海報實物插畫（大比例裁切、白膠帶打叉＝禁止、手燈暗面網點隨選色變化、九格對應出發清單，內含動畫分層 class）
  const tape = (x, y, len, w, r, i) => `<g transform="translate(${x} ${y}) rotate(${r})"><rect class="t" style="--t:${i}" x="${-len / 2}" y="${-w / 2}" width="${len}" height="${w}"/></g>`;
  const tapeX = (x, y, len, w, i = 0) => tape(x, y, len, w, 43, i) + tape(x, y, len, w, -47, i + 1);
  const phoneBody = `<g class="m-body"><g transform="rotate(-12 210 240)"><rect class="k" x="82" y="34" width="262" height="520" rx="46"/><rect class="o" x="92" y="44" width="242" height="500" rx="37"/><rect class="o f2" x="108" y="62" width="150" height="158" rx="38"/>${[[148, 104], [148, 178], [218, 141]].map(([x, y]) => `<circle class="o f1" cx="${x}" cy="${y}" r="30"/><circle class="s" cx="${x}" cy="${y}" r="17"/><circle class="k" cx="${x}" cy="${y}" r="9"/>`).join("")}${tapeX(183, 141, 262, 40)}</g></g>`;
  const binoBody = `<g class="m-body"><g transform="rotate(-9 210 220)"><path class="k" d="M68 42C66 96 42 132 24 198L182 212C174 142 156 96 146 42Z"/><path class="k" d="M254 42C244 96 226 142 218 212L376 198C358 132 334 96 332 42Z"/><rect class="k" x="158" y="128" width="84" height="82" rx="18"/><rect class="s" x="180" y="92" width="40" height="58" rx="12"/><path class="k" d="M180 112h40M180 124h40" stroke="var(--ink)" stroke-width="5"/><rect class="k" x="58" y="18" width="96" height="34" rx="14"/><rect class="k" x="246" y="18" width="96" height="34" rx="14"/>${[104, 296].map((x, n) => `<circle class="k" cx="${x}" cy="248" r="108"/><circle class="o" cx="${x}" cy="248" r="94"/><circle class="s" cx="${x}" cy="248" r="78"/><path class="w" pathLength="100" d="M${x - 54} 232a56 56 0 0 1 38-38"/>${tapeX(x, 248, 222, 40, n * 2)}`).join("")}</g></g>`;
  const penStick = (x, y, r, s, i) => `<g transform="translate(${x} ${y}) rotate(${r}) scale(${s})"><g class="m-pen" style="--i:${i}"><rect class="t" x="-27" y="0" width="54" height="250" rx="27"/><rect x="5" y="14" width="16" height="230" rx="8" fill="url(#ge-ht-light)"/><path class="k" d="M-31 246h62v26h-62z"/><path class="k" d="M-27 278h54v180h-54z"/><circle class="s" cx="0" cy="312" r="9"/></g></g>`;
  const lightBody = `<defs><pattern id="ge-ht-light" width="9" height="9" patternUnits="userSpaceOnUse" patternTransform="rotate(38)"><circle cx="4.5" cy="4.5" r="2.5" class="d"/></pattern></defs><g class="m-crew">${[[92, 196, .8], [168, 116, .8], [244, 166, .8], [320, 76, .8], [396, 140, .8]].map(([x, y, s], i) => penStick(x, y, 11, s, i)).join("")}</g>`;
  const roseBody = (() => {
    let s = "";
    const petal = (cx, cy, a, r, w, c) => {
      const q = (d, t) => {
        const A = (a + t) * Math.PI / 180;
        return `${(cx + Math.cos(A) * d).toFixed(1)} ${(cy + Math.sin(A) * d).toFixed(1)}`;
      };
      return `<path class="p ${c}" d="M${q(r * .2, -90)}C${q(r * .75, -w)} ${q(r * 1.06, -w * .82)} ${q(r * 1.02, -w * .3)}Q${q(r * 1.1, -2)} ${q(r * .98, w * .34)}C${q(r * 1.02, w * .9)} ${q(r * .7, w)} ${q(r * .2, 90)}Z"/>`;
    };
    const cx = 205, cy = 165;
    s += `<path class="st" d="M214 300C226 380 214 430 198 520"/><path class="lf" d="M216 400c40-62 102-66 142-42-26 44-88 70-142 42z"/><path class="lf" d="M210 440c-34-54-86-60-128-38 24 42 78 62 128 38z"/>`;
    [[158, 5, 52, 8, "a"], [128, 5, 54, 44, "b"], [98, 4, 62, 12, "a"], [70, 3, 76, 50, "b"], [45, 3, 78, 0, "a"]].forEach(([r, n, w, o, c], i) => {
      s += `<g class="m-ring" style="--i:${i};--d:${i % 2 ? 1 : -1}">`;
      for (let k = 0; k < n; k++) s += petal(cx, cy, o + k * 360 / n, r, w, c);
      s += `</g>`;
    });
    return s + `<g class="m-ring" style="--i:5;--d:1"><circle class="p b" cx="${cx}" cy="${cy}" r="21"/><path class="cu" d="M${cx - 10} ${cy + 4}a11 11 0 1 1 13 9"/></g>`;
  })();
  const posterSvg = body => `<svg class="gx-art" viewBox="0 0 400 480" aria-hidden="true">${body}</svg>`;
  const sceneArt = {
    ban1: posterSvg(phoneBody),
    ban2: posterSvg(binoBody),
    light: `<span class="ge-wash" aria-hidden="true"></span>${posterSvg(lightBody)}`,
    rose: posterSvg(roseBody),
    check: `<div class="gx-art gx-grid" aria-hidden="true">${Array.from({ length: GC.checks.length }, (_, i) => `<i style="--i:${Math.floor(i / 3) + i % 3}"><svg viewBox="0 0 40 40"><path d="M9 21l8 8 15-18"/></svg></i>`).join("")}</div>`
  };

  const panelsHtml = CAROUSEL.cards.map((c, i) => `<article class="ge-panel is-${c.kind}${i === 0 ? " is-open" : ""}" data-idx="${i}" data-d="${i}" data-side="${i === 0 ? "0" : "R"}" data-href="${c.href}">
              ${sceneArt[c.kind]}
              <button type="button" class="ge-spine" aria-expanded="${i === 0 ? "true" : "false"}">
                <span class="ge-spine-t">${esc(c.spine)}</span>
              </button>
              <div class="ge-content">
                <h2 class="ge-title">${esc(c.title)}</h2>
                <div class="gx-foot">
                  <p class="ge-note"${c.kind === "check" ? ` data-default="${esc(c.note)}" data-all="${esc(GC.checkAll)}"` : ""}>${esc(c.note)}</p>${c.kind === "light" ? `
                  <div class="gx-strip" role="group" aria-label="${esc(GC.colorsTitle)}">${penDotHtml}</div>` : ""}${c.kind === "check" ? `
                  <span class="sr-only" id="ghCheckProg" data-tpl="${esc(GC.checkDone)}" data-all="${esc(GC.checkAll)}" data-total="${GC.checks.length}">0/${GC.checks.length}</span>` : ""}
                  <a class="ge-cta" href="${c.href}">${esc(c.cta)}${downArrow}</a>
                </div>
              </div>
            </article>`).join("\n            ");

  // 底部中控推桿波形直條高度：單數段反向排，接起來不顯重複
  const WAVE = [.35, .6, .45, .85, .55, 1, .7, .95, .5, .8, .4, .65, .3];
  const waveBars = i => WAVE.map((_, k) => `<i style="--a:${WAVE[(k * (i % 2 ? 12 : 1) + i * 3) % 13]};--k:${k}"></i>`).join("");
  const segsHtml = CAROUSEL.cards.map((c, i) => `<button type="button" class="ge-seg${i === 0 ? " is-on" : ""}" data-to="${i}" aria-label="${esc(c.spine)}" aria-pressed="${i === 0 ? "true" : "false"}">${waveBars(i)}</button>`).join("");

  // 主視覺放一行大標（例如「Ado 演唱會新手須知」）＋一句說明；h1 後半（＆手燈顏色）留給螢幕閱讀器和搜尋，畫面上不顯示
  const heroTitle = GC.h1Lines && GC.h1Lines.join(L.code === "en" ? " " : "") === GC.h1 ? GC.h1Lines[0] : GC.h1;
  const heroRest = GC.h1.slice(heroTitle.length);
  const heroHtml = `<section class="guide-hero ge-hero" aria-labelledby="guideH">
      <div class="guide-band ge-band" id="guideStage">
        <div class="ge-in">
          <div class="ge-bar">
            <div class="guide-hero-txt">
              <h1 id="guideH">${esc(heroTitle)}${heroRest ? `<span class="sr-only">${esc(heroRest)}</span>` : ""}</h1>
              <p class="guide-lead">${rich(GC.lead)}</p>
            </div>
          </div>

          <div class="ge-track" id="geTrack" role="region" aria-label="${esc(CAROUSEL.region)}" tabindex="0">
            ${panelsHtml}
          </div>

          <div class="ge-foot">
            <button type="button" class="ge-btn" id="gePrev" aria-label="${esc(CAROUSEL.prev)}"><svg viewBox="0 0 40 32" aria-hidden="true"><path d="M40 16H5M18 3L5 16l13 13"/></svg></button>
            <div class="ge-fader" id="geFader" data-at="0">
              <div class="ge-progress" id="geProgress">
                ${segsHtml}
              </div>
              <div class="ge-thumb">
                <span class="ge-count" id="geCount" aria-live="polite">01 / 05</span>
              </div>
            </div>
            <button type="button" class="ge-btn" id="geNext" aria-label="${esc(CAROUSEL.next)}"><svg viewBox="0 0 40 32" aria-hidden="true"><path d="M0 16h35M22 3l13 13-13 13"/></svg></button>
          </div>
        </div>
      </div>
      </section>`;

  // ① 現場規定：跟首頁同一種卡（禁令＝警示膠帶＋禁止標誌，其他＝發光圖示，手燈那張是會換色的手燈），但不是連結、用完整版文案
  const lamp = `<span class="hl-lamp-stick hn-stick" style="${penKeys.map((k, i) => `--c${i}:${PENC[k][1]}`).join(";")}"><i></i></span>`;
  // 規定卡插畫：實色平面向量，禁令那兩張貼白膠帶打叉
  const ruleTape = (x, y, len, w) => `<g class="gr-x" style="transform-origin:${x}px ${y}px"><rect class="t" x="${x - len / 2}" y="${y - w / 2}" width="${len}" height="${w}" transform="rotate(43 ${x} ${y})"/><rect class="t t2" x="${x - len / 2}" y="${y - w / 2}" width="${len}" height="${w}" transform="rotate(-47 ${x} ${y})"/></g>`;
  const ruleSvg = (k, body) => `<svg class="gr-art is-${k}" viewBox="0 0 300 300" aria-hidden="true">${body}</svg>`;
  const ruleArt = {
    "rule-photo": ruleSvg("cam", `<g transform="rotate(-9 150 170)"><path class="k" d="M96 84l14-26h80l14 26z"/><rect class="k" x="10" y="78" width="280" height="182" rx="28"/><rect class="o" x="10" y="122" width="280" height="96"/><rect class="s" x="36" y="94" width="40" height="18" rx="5"/><circle class="k" cx="150" cy="170" r="76"/><circle class="o2" cx="150" cy="170" r="62"/><circle class="k" cx="150" cy="170" r="44"/><circle class="s" cx="150" cy="170" r="24"/><circle class="k" cx="150" cy="170" r="11"/></g>${ruleTape(150, 170, 300, 38)}`),
    "rule-binoculars": ruleSvg("scope", `<g transform="rotate(-38 150 160)"><rect class="k" x="-36" y="124" width="98" height="72" rx="10"/><rect class="o2" x="56" y="116" width="96" height="88" rx="8"/><rect class="k" x="146" y="102" width="130" height="116" rx="10"/><rect class="s" x="160" y="102" width="16" height="116"/><rect class="k" x="262" y="90" width="44" height="140" rx="14"/><rect class="k" x="-50" y="116" width="22" height="88" rx="9"/></g>${ruleTape(150, 160, 290, 38)}`),
    "rule-dresscode": ruleSvg("tee", `<path class="a p" d="M98 34L22 74L44 150L82 136V282H218V136L256 150L278 74L202 34C188 62 112 62 98 34Z"/><svg x="88" y="92" width="124" height="116" viewBox="25 -12 362 356">${roseBody}</svg>`),
    "rule-etiquette": ruleSvg("mic", `<g transform="rotate(36 150 150)"><path class="r" d="M116 142h68l-14 190h-40z"/><rect class="k" x="106" y="120" width="88" height="30" rx="8"/><circle class="b2" cx="150" cy="66" r="62"/><g class="k">${[-36, -12, 12, 36].map(y => [-36, -12, 12, 36].filter(x => Math.hypot(x, y) < 50).map(x => `<circle cx="${150 + x}" cy="${66 + y}" r="5"/>`).join("")).join("")}</g></g>`)
  };
  const ruleHtml = r => {
    const [kicker, d] = RULE_ART[r.id] || ["", GUIDE_ICONS.info];
    const pic = ruleArt[r.id] || ico(d);
    const art = r.id === "rule-penlight" ? lamp : r.warn ? `<span class="hn-sign">${pic}</span>` : `<span class="hn-ico">${pic}</span>`;
    return `<li class="home-note guide-rule${r.warn ? " is-warn" : ""}" id="${r.id}" aria-labelledby="${r.id}-h">
              <span class="hn-art" aria-hidden="true">${art}</span>
              ${kicker ? `<p class="hn-kicker" aria-hidden="true">${kicker}</p>` : ""}
              <h3 id="${r.id}-h">${rich(r.title)}</h3>
              <p class="hn-body">${rich(r.body)}</p>${(r.points || []).length ? `
              <ul class="home-note-extra">${r.points.map(x => `<li>${rich(x)}</li>`).join("")}</ul>` : ""}
            </li>`;
  };
  const rulesHtml = `<section class="guide-sec" id="rules" aria-labelledby="rulesH">
          ${headHtml("rules", "At the venue", GC.rulesTitle, GC.rulesNote)}
          <ul class="home-notes-list guide-rules">
            ${[...GC.rules.filter(r => r.warn), ...GC.rules.filter(r => !r.warn)].map(ruleHtml).join("\n            ")}
          </ul>
        </section>`;

  // ② 出發檢查清單：跟首頁同一張門票（票根＋勾選清單，全部勾完蓋「READY!」章），這裡是完整版（多一項看座位、連到 3D 場館）；
  //    勾選記在這台裝置（localStorage「guide-check」，跟首頁共用），由頁面腳本（tourInlineScript 的 [data-check-key]）處理
  const tourNow = TOURS.find(t => t.active && t.copy && t.copy[L.code]);
  const todayIso = new Date().toISOString().slice(0, 10);
  const showDates = tourNow ? (tourNow.shows || []).map(sh => sh.date).filter(Boolean).sort() : [];
  const nextDate = showDates.find(d => d >= todayIso) || showDates[showDates.length - 1] || "";
  const checkIco = ico('<path d="M5 12.5l4.5 4.5L19 7.5"/>');
  const chev = `<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M9.5 6l6 6-6 6"/></svg>`;
  const checkHtml = `<section class="guide-sec" id="check" aria-labelledby="checkH">
          ${headHtml("check", "Pre-show check", GC.checkTitle, GC.checkSub)}
          <div class="home-note is-prep guide-check" data-check-key="guide-check" data-tpl="${esc(GC.checkDone)}" data-all="${esc(GC.checkAll)}">
            <div class="hn-stub" aria-hidden="true">
              <span class="hn-admit">ADMIT ONE</span>
              <b class="hn-stub-t">PRE-SHOW<br>CHECK</b>
              <span class="hn-code"></span>
              <span class="hn-serial">${nextDate ? `No. ${nextDate.replace(/-/g, ".")}` : "No. 0001"}</span>
              <span class="hn-stamp">READY!</span>
            </div>
            <div class="hn-ticket">
              <div class="guide-check-top">
                <p class="guide-check-prog" data-check-prog aria-live="polite">${esc(fill(GC.checkDone, { 0: 0, 1: GC.checks.length }))}</p>
                <span class="gk-wave" aria-hidden="true"><i data-check-fill></i></span>
                <button type="button" class="guide-check-reset" data-check-reset hidden>${esc(GC.checkReset)}</button>
              </div>
              <ul class="home-check">${GC.checks.map(c => `<li><label><input type="checkbox" data-check="${esc(c.id)}"><span class="home-check-box" aria-hidden="true">${checkIco}</span><span class="home-check-txt">${rich(c.text)}</span></label>${c.link ? `<a class="guide-check-link" href="${esc(c.link)}">${esc(c.linkText)}${chev}</a>` : ""}</li>`).join("")}</ul>
            </div>
          </div>
        </section>`;

  // ③ 應援動作：左邊一張舞台卡（示範圖、四拍格、說明、聲音開關），右邊六張動作卡（發光圖示、名稱、四拍節奏圖：亮的那格是要做的拍）；
  //    節奏、聲音、動畫由頁面腳本跑（tourInlineScript 的 [data-try]）
  // 示範圖跟練習應援頁大字提醒的字卡同一套（shared/render.js 的 alertArt）：16-bit Ado 布偶骨架 SVG 動畫；
  // 照動作卡的 id 找圖（反拍拍手的 act 也是 clap，圖不一樣）
  const artOf = { sing: alertArt.trio, call: alertArt.shout(GC.tryCall), clap: alertArt.clap, offbeat: alertArt.offbeat, wave: alertArt.wave, sway: alertArt.sway, jump: alertArt.jump, gesture: alertArt.gesture(), listen: alertArt.listen };
  const tryFig = `<div class="try-al" aria-hidden="true">${GC.tryActs.filter(x => artOf[x.id]).map(x => `<div class="try-art" data-art="${esc(x.id)}">${artOf[x.id]}</div>`).join("")}</div>`;
  const beatMini = hits => `<span class="try-mini" aria-hidden="true">${[...String(hits)].map(h => `<i${h === "1" ? ' class="on"' : ""}></i>`).join("")}</span>`;
  const tryHtml = `<section class="guide-sec" id="try" aria-labelledby="tryH">
          ${headHtml("try", "Cheer moves", GC.tryTitle, GC.trySub)}
          <div class="guide-try" data-try>
            <div class="guide-try-stage">
              <button type="button" class="guide-try-sound" data-try-sound aria-pressed="true">${ico(GUIDE_ICONS.sound)}<span>${esc(GC.trySound)}</span></button>
              ${tryFig}
              <ol class="try-beats" aria-hidden="true"><li>1</li><li>2</li><li>3</li><li>4</li></ol>
              <p class="try-cap" aria-live="polite" data-idle="${esc(GC.tryIdle)}">${esc(GC.tryIdle)}</p>
              <span class="try-wave" aria-hidden="true"></span>
            </div>
            <div class="guide-try-btns" role="group" aria-label="${esc(GC.tryTitle)}">${GC.tryActs.map(a => `
              <button type="button" class="guide-try-btn a-${esc(a.act)}" data-try-act="${esc(a.id)}" data-hits="${esc(a.hits)}" data-how="${esc(a.how)}" aria-pressed="false"><span class="gt-ico"><svg aria-hidden="true"><use href="#i-${esc(a.act)}"/></svg></span><span class="gt-name">${esc(a.name)}</span>${beatMini(a.hits)}</button>`).join("")}
            </div>
          </div>
        </section>`;

  // ④ 手燈顏色：一個主色一張卡（左上一支那個顏色的發光手燈、色名、曲數，底下歌名膠囊），卡片照 PEN_ORDER 排成瀑布流；
  //    每首只放進主色（第一個顏色）那張，雙色以上的歌在膠囊後面帶迷你色點；必練曲前面有星號
  const pillHtml = s => {
    const cols = colorsOf(s);
    const must = MUST.includes(s.id) ? `${starIco}<span class="sr-only">${esc(GC.mustTag)}：</span>` : "";
    const extra = cols.length > 1 ? `<span class="guide-dots guide-pill-dots" aria-hidden="true">${cols.slice(1).map(dotHtml).join("")}</span><span class="sr-only">（${esc(penInfo.get(s.id).words.join(sep))}）</span>` : "";
    return `<li><a class="guide-pill-song${must ? " is-must" : ""}" href="song/${s.id}/" data-id="${s.id}">${must}<span lang="ja">${esc(s.ja)}</span>${extra}</a>${pvBtn(s, "pv-btn-pill")}</li>`;
  };
  const COLOR_SLUG = { 青: "blue", 水: "cyan", 白: "white", 赤: "red", 桃: "pink", 紫: "purple", 橙: "orange", 黄: "yellow", 緑: "green", 彩: "rainbow", none: "none" };
  const colorRows = wallKeys.map(k => ({ k, songs: wallSongs.filter(s => mainOf(s) === k), id: `color-${COLOR_SLUG[k] || "x"}` }));
  const rowHtml = (c, i) => `<section class="guide-color" id="${c.id}" data-g="${c.k}"${swatchAttr(c.k)} aria-labelledby="guideC${i}">
              <h3 class="guide-label" id="guideC${i}"><span class="gc-stick" aria-hidden="true"></span><span class="gc-name">${esc(colorName(c.k))}</span><span class="count">${esc(fill(GC.songsN, { 0: c.songs.length }))}</span>${c.k === "none" ? `<small>${esc(GC.noneHint)}</small>` : ""}</h3>
              <ul class="guide-pills">${c.songs.map(pillHtml).join("")}</ul>
            </section>`;
  const hasMulti = wallSongs.some(s => colorsOf(s).length > 1);
  const legendHtml = `<ul class="guide-legend">${mustSongs.length ? `<li>${starIco}${esc(GC.legendMust)}</li>` : ""}${hasMulti ? `<li><span class="guide-dots" aria-hidden="true">${usedColors.slice(1, 3).map(dotHtml).join("")}</span>${esc(GC.legendDots)}</li>` : ""}</ul>`;
  const colorsHtml = `<section class="guide-sec" id="colors" aria-labelledby="colorsH">
          ${headHtml("colors", "Penlight colors", GC.colorsTitle, GC.colorsSub)}
          ${legendHtml}
          <div class="guide-wall">
            ${colorRows.map(rowHtml).join("\n            ")}
          </div>
          <p class="guide-note">${rich(GC.colorsNote)}</p>
        </section>`;

  // ⑤ 常見問題：跟首頁一樣排成對話（問題是右邊的藍色泡泡，回答是左邊站長的泡泡）；電腦左欄標題黏著
  const faqs = GC.faqs.map(f => ({ q: plain(fill(f.q, vars)), a: fill(f.a, vars) }));
  const ava = `<span class="faq-ava" aria-hidden="true"><svg viewBox="0 0 24 24"><circle cx="12" cy="12" r="11" fill="#02b4f5"/><path d="M12 5.2c-2.3 0-3.7 1.7-3.7 4 0 1.6-.5 3.4-1.2 5.2-.5 1.3-.6 2.6-.2 3.6h10.2c.4-1 .3-2.3-.2-3.6-.7-1.8-1.2-3.6-1.2-5.2 0-2.3-1.4-4-3.7-4z" fill="#070a12"/></svg></span>`;
  const faqHtml = `<section class="faq guide-sec" id="faq" aria-labelledby="faqH">
          <div class="faq-side">
            ${headHtml("faq", "FAQ", GC.faqTitle, GC.faqSub)}
          </div>
          <div class="faq-list">${faqs.map(f => `
            <div class="faq-item"><h3 class="faq-q">${esc(f.q)}</h3><div class="faq-a">${ava}<p>${rich(f.a)}</p></div></div>`).join("")}
          </div>
        </section>`;

  // 本頁吸頂快速導覽（複用巡演頁 .tour-local：電腦黏在頂欄下方、手機捲過主視覺浮在底部）
  const guideNavLabel = { zh: "本頁導覽", en: "On this page", ja: "ページ内ナビ" }[L.code] || "On this page";
  const guideSecs = [
    ["rules", GC.rulesTitle],
    ["check", GC.checkTitle],
    ["try", GC.tryTitle],
    ["colors", GC.colorsTitle],
    ["faq", GC.faqTitle],
  ];
  const guideLocalHtml = `<nav class="tour-local guide-local" id="tourLocal" aria-label="${esc(guideNavLabel)}">
      <div class="tl-in">
        <div class="tl-chips">
          <span class="tl-ind" aria-hidden="true"></span>
          ${guideSecs.map(([id, label]) => `<a class="tl-chip" href="${rest}#${id}" data-sec="${id}">${esc(label)}</a>`).join("\n          ")}
        </div>
      </div>
      <span class="tl-progress" aria-hidden="true"><i></i></span>
    </nav>`;

  const guideMainHtml = `<main class="col tour-main guide-main" id="main">
      ${heroHtml}
      ${guideLocalHtml}
      ${rulesHtml}
      ${checkHtml}
      ${tryHtml}
      ${colorsHtml}
      ${faqHtml}
    </main>`;
  const guideLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "WebPage",
        "@id": `${url}#webpage`,
        "url": url,
        "name": GC.title,
        "description": GC.desc,
        "inLanguage": htmlLang(L),
        "isPartOf": { "@type": "WebSite", "@id": `${home}#website` },
        "about": ADO,
        "dateModified": guideUpdatedOf(L.code),
        "author": { "@type": "Person", "@id": `${SITE}#author`, "name": "Kuti", "sameAs": [THREADS, INSTAGRAM] },
        "breadcrumb": { "@id": `${url}#breadcrumb` }
      },
      {
        "@type": "BreadcrumbList",
        "@id": `${url}#breadcrumb`,
        "itemListElement": [
          { "@type": "ListItem", "position": 1, "name": L.name, "item": home },
          { "@type": "ListItem", "position": 2, "name": GC.shortName, "item": url }
        ]
      },
      {
        "@type": "FAQPage",
        "@id": `${url}#faq`,
        "mainEntity": faqs.map(f => ({ "@type": "Question", "name": f.q, "acceptedAnswer": { "@type": "Answer", "text": plain(f.a) } }))
      }
    ]
  };

  let guideHtml = page(tpl, L, T, { rest, base: "../", title: GC.title, desc: GC.desc, ld: guideLd });
  guideHtml = setRouteCss(guideHtml, up, ["core", "guide"], "guide route css");
  guideHtml = mustReplace(guideHtml, '<body>', '<body class="on-guide">', "guide <body>");
  guideHtml = mustReplace(guideHtml, /(?:<canvas id="fx"|<div class="cueframe")[\s\S]*?<div class="shell">/, '<div class="shell">', "guide strip canvases");
  guideHtml = mustReplace(guideHtml, /<main class="col" id="main">[\s\S]*?<\/main>/, () => guideMainHtml, "guide <main>");
  guideHtml = guideHtml.replace('<a href="guide/">', '<a href="guide/" aria-current="page">');
  guideHtml = guideHtml.replace(/<button type="button" id="(?:logBtn|feedbackBtn|pwaInstallBtn)"[^>]*>[^<]*<\/button>\s*/g, "");
  guideHtml = mustReplace(guideHtml, /<div class="toast" id="toast"[\s\S]*?<\/body>/, () => `${tourInlineScript}\n</body>`, "guide strip dialogs & app scripts");
  write(`${L.dir}${rest}index.html`, guideHtml);
}
