// 首頁、歌曲練習頁、各歌曲獨立 SSR 頁、llms.txt / llms-full.txt、sitemap.xml 與 404.html
import { mustReplace } from "./assets.mjs";
import { LANGS, hreflang, htmlLang, indexableLangsForRest, markPage, stripSections } from "./i18n.mjs";

// 推薦練習 9 首的人工撰寫實戰補充（只在建置期按語系注入對應頁面，不打包進 app.js；不重複前半段 tips，只寫實戰節奏與現場提醒）
export const STARTER_GUIDE_UPDATED = "2026-12-24";
export const STARTER_GUIDE_NOTES = {
  odo: {
    zh: "實戰練習建議先把「接唱」跟「跳躍」拆開記：第 1 段主歌拍點緊湊，開 0.75× 先練順進點會輕鬆許多；2:37 最後副歌前拍手容易搶快，跟著原曲節奏穩穩進拍即可。不同整理者在紅藍手燈順序上略有差異，現場有中控時以中控為準。",
    en: "Practice the call-and-response pickups separately from the jumps: verse 1 cues arrive quickly, so 0.75x speed helps lock in the entries, and stay steady on the clap build at 2:37 so you don't rush. Different fan guides swap red and blue order; follow central control when active.",
    ja: "予習では掛け合いとジャンプを分けて覚えるのがおすすめです。1番のテンポは詰まりやすいため0.75倍速で入りを掴むと安心で、2:37のラスサビ前手拍子も走らないよう曲のビートに合わせましょう。赤・青の順番はまとめによって差があるため、無線制御時は制御に任せて問題ありません。"
  },
  show: {
    zh: "練習時先從開頭與每次副歌的英文句切入最容易上手，再抓主歌與副歌中段 Ado 留下的換氣接唱空拍；尾段喊『Clap Clap Clap』的同時拍三下節奏俐落，提前半拍收揮棒會更好對齊。不同整理者有橘黃與紅橘兩說，中控場以中控為準。",
    en: "Start with the English hook opening each chorus, then lock into the breath gaps where Ado hands off phrases in the verses and choruses. On \"Clap Clap Clap\" in the finale, clap three times in sync with the shout—stopping your wave half a beat early makes it much cleaner. Fan notes split between orange/yellow and red/orange; follow central control when used.",
    ja: "まずは冒頭と各サビ頭の英語フレーズから馴染ませ、Aメロ・サビ中盤の掛け合いの入りを押さえるとスムーズです。終盤「Clap Clap Clap」は叫ぶのと同時に3連手拍子を入れるため、半拍前に構えておくと揃いやすくなります。ペンライト色は橙黄・赤橙の両説があり、無線制御時は制御に従いましょう。"
  },
  gyakkou: {
    zh: "最容易拍亂的轉折在前奏：從第 2、4 拍反拍切回正拍『Hey! Hey!』時先數清楚空拍，其餘副歌轉手與 C 段拍手都很有規律。若曲前出現『パパン パン パパン パン』拍手暗號，就能提前切紅色手燈準備。",
    en: "The trickiest transition is in the intro, shifting from offbeat claps (beats 2 and 4) into on-beat \"Hey! Hey!\" shouts—count the rests cleanly there and the rest falls into place. If the \"pa-pan pan, pa-pan pan\" clap pattern starts before the track, switch to red right away.",
    ja: "一番ズレやすいのはイントロの裏拍手拍子（2・4拍）から表拍の「Hey! Hey!」へ切り替わる瞬間です。休符を意識して切り替えればサビの手回しやCメロの手拍子は覚えやすく、曲前に「パパン パン パパン パン」の手拍子が起きたら赤に切り替える合図になります。"
  },
  usseewa: {
    zh: "門檻最低、最適合第一次參加建立信心：主歌快嘴段落專心留給 Ado 發揮，只要把力氣集中在副歌歌名大合唱與間奏、尾奏的『Hey! Hey!』即可。不同整理者有單純藍色或藍紅搭配兩說，沒開中控時先切藍色最穩妥。",
    en: "An easy confidence-builder for a first show: leave the rapid-fire verses to Ado and put your energy into the chorus title sing-along and on-beat \"Hey! Hey!\" shouts in the breaks and outro. Fan notes list either pure blue or blue-and-red; starting on blue is the safest default without central control.",
    ja: "初参戦でもすぐ馴染める定番曲です。早口のA・BメロはAdoのボーカルに任せ、サビのタイトル合唱と間奏・アウトロの「Hey! Hey!」に集中しましょう。色は青単色説と青赤説がありますが、無線制御がない時は青にしておくと合わせやすいです。"
  },
  utakata: {
    zh: "這首速度極快、饒舌與副歌間幾乎沒有緩衝，建議先對照下方時間軸重點把副歌穿插的『Hey』『Haha!』『Ooh-ooh-yeah』喊聲、『堂々と』『いけないの？』跟唱，以及結尾『Doo wop wop waaah』聽熟。不同整理者對手燈色分歧較大（桃色與綠青紅皆有），現場優先看中控或周圍顏色。",
    en: "Because the rap-to-chorus switches leave almost no buffer, preview the timeline below to nail the chorus callouts (\"Hey\", \"Haha!\", \"Ooh-ooh-yeah\"), quick sing-along replies (\"Doudou to\", \"Ikenai no?\"), and the closing \"Doo wop wop waaah\". Penlight guides differ widely (pink vs. green/blue/red), so match central control or the crowd.",
    ja: "高速ラップとサビの切り替えが一瞬なので、下のタイムラインでサビの「Hey」「Haha!」「Ooh-ooh-yeah」コールや「堂々と」「いけないの？」の掛け合い、終盤の「Doo wop wop waaah」の入りを先に確認しておくと安心です。ペンライト色は桃単色と緑青赤で情報差が大きいため、無線制御や周囲に合わせるのがおすすめです。"
  },
  shinjidai: {
    zh: "開場清唱段落請安靜聆聽、不要搶拍，等鼓聲正式落下那瞬間再接上拍手與 Drop 喊聲，張力最到位。手燈在彩虹色或粉紅之間都很常見，有中控時交給現場連動即可。",
    en: "Keep quiet through Ado's opening a cappella so her voice fills the arena, then jump into claps and drop shouts the instant the drums enter. Both rainbow and pink penlights are common; when central control is active, let it handle color changes.",
    ja: "冒頭のアカペラは声を出さずに聴き入り、ドラムが入った瞬間に手拍子とドロップのコールへ切り替えると一体感が高まります。ペンライトはピンクやカラフル系がよく使われ、無線制御のある公演では制御に任せられます。"
  },
  freedom: {
    zh: "這首歌的靈魂在於強烈的現場呼應感：若曲前帶起『パン パン パパン パン』拍手就可先切白或藍手燈，進曲後抓緊副歌前與 C 段尾聲的『1, 2, 3, 4』接唱及 C 段『Wow wow』互動，對上節拍會非常有成就感。",
    en: "Built for crowd call-and-response: if a \"pan pan pa-pan pan\" clap cue starts beforehand, switch to white or blue, then lock in the \"1, 2, 3, 4\" pickups before the chorus and end of the bridge plus the \"Wow wow\" exchange with Ado.",
    ja: "会場全体の一体感が魅力の1曲です。曲前に「パン パン パパン パン」の手拍子が起きたら白か青で構え、一番の盛り上がりどころであるサビ前・Cメロ終盤の「1, 2, 3, 4」とCメロの「Wow wow」の掛け合いを合わせましょう。"
  },
  kurakura: {
    zh: "輕快爵士風格以精準合唱為主、不需刻意大喊。除了 A 段括號英文、副歌接唱與歌名外，開頭與結尾各有 4 句『(Question …)』跟唱，最後副歌也有一段較長的觀眾合唱句，建議先對照下方時間軸把斷句看熟。",
    en: "With its breezy jazz-pop feel, participation centers on clean sing-alongs rather than heavy shouting. Alongside the verse A English responses and chorus pickups, catch the four \"(Question ...)\" lines at both the intro and outro plus the longer final-chorus line in the timeline below.",
    ja: "軽快なジャズポップ調で、叫ぶコールより的確な合唱が中心です。Aメロのカッコ内英語やサビの掛け合いに加え、冒頭と終盤に各4行ある「(Question …)」の合唱とラスサビの長いパートも見落としやすいため、下のタイムラインで確認しておくと安心です。"
  },
  giragira: {
    zh: "這首全曲統一使用白色單色手燈，主歌靜心聆聽 Ado 的情緒鋪陳即可，將聲音集中在副歌開頭疊字詞（『ギラギラ』『メラメラ』）、副歌中段英文句（『Rap Tap Tap Tap』與『Drag on Drag on』／第二段『Flap up Flap up』）以及尾段『ギラ ギラギラ ギラ』大合唱。",
    en: "Performed with a unified single-color white penlight, this track lets Ado carry the verses uninterrupted. Save your voice for the doubled chorus openings (\"Gira Gira\", \"Mera Mera\"), the English lines (\"Rap Tap Tap Tap\", \"Drag on Drag on\" / \"Flap up Flap up\"), and the closing \"Gira GiraGira Gira\" sing-along.",
    ja: "白の単色ペンライトで揃う曲です。A・Bメロはじっくり聴き入り、サビ頭の「ギラギラ」「メラメラ」、中盤の英語フレーズ（「Rap Tap Tap Tap」と「Drag on Drag on」／2番は「Flap up Flap up」）、そして終盤の「ギラ ギラギラ ギラ」の合唱に集中しましょう。"
  }
};

export const hasLiveVideo = s => Boolean(s.liveVideo || (s.live && s.yt));
// 縮圖、影片連結：og:image／JSON-LD 沿用 .jpg（社群預覽相容性最佳）；頁內 <img> 改用 WebP（thumbWebpSrc，省約 30–50%）
export const thumbSrc = (s, big) => s.yt ? `https://i.ytimg.com/vi/${s.yt}/${big ? "hq" : "mq"}default.jpg` : s.nico && s.nicoThumb ? `${s.nicoThumb}.${big ? "L" : "M"}` : "";
export const thumbWebpSrc = (s, big) => s.yt ? `https://i.ytimg.com/vi_webp/${s.yt}/${big ? "hq" : "mq"}default.webp` : thumbSrc(s, big);
export const videoUrl = s => s.yt ? `https://www.youtube.com/watch?v=${s.yt}` : s.nico ? `https://www.nicovideo.jp/watch/${s.nico}` : "";
export const hasLiveAudio = s => Boolean((s.lives && s.lives.length > 0) && !s.liveVideo && !s.live);
export const hasLive = s => Boolean((s.lives && s.lives.length > 0) || s.liveVideo || s.live);

export const cut = (s, n) => (s.length > n ? s.slice(0, n - 1) + "…" : s);
export const json = o => JSON.stringify(o).replace(/</g, "\\u003c");

// ── 搜尋結果上看到的文字：標題和描述直接寫出答案（手燈什麼色、哪裡要唱），像 Threads 貼文一樣「內容就是標題」 ──
// 標題、描述用的第二個歌名：中文用台灣環球的官方中文曲名（沒有就用英文）；英文用英文名（沒有且原名非英數時改用羅馬拼音）；日文只放日文原名
export const namePart = (s, code) => (
  code === "ja" ? ""
    : code === "en" ? (s.en && s.en !== s.ja ? s.en : (s.ro && s.ro !== s.ja ? s.ro : ""))
    : (s.zh && s.zh !== s.ja ? s.zh : (s.en && s.en !== s.ja ? s.en : ""))
);

// 歌曲頁標題：中文超過 32 字、英文超過 60 字（Google 大約顯示的長度）就只放日文歌名
export function songTitle(s, code) {
  const n = namePart(s, code);
  if (code === "en") { const full = `Ado "${n || s.ja}"${n ? ` (${s.ja})` : ""} Fan Chant Guide`; return full.length <= 60 ? full : `Ado "${n || s.ja}" Fan Chant Guide`; }
  if (code === "ja") return `Ado「${s.ja}」ライブコール・応援ガイド`;
  const full = `Ado〈${s.ja}〉${n ? n + " " : ""}應援教學`;
  return full.length <= 32 ? full : `Ado〈${s.ja}〉應援教學`;
}

// 分頁標題（<title>）：歌名＋這首實際有的應援（只寫真的有的，標題才不會跟內容不符被 Google 改寫）
// 長度上限約等於搜尋結果顯示得完的寬度，太長就依序拿掉別名、再拿掉後半段
export function songPageTitle(s, code) {
  const has = a => (s.acts || []).includes(a);
  const hook = {
    zh: has("sing") ? "手燈顏色與大合唱" : has("call") ? "手燈顏色與喊聲" : has("clap") ? "手燈顏色與拍手" : "手燈顏色",
    en: has("sing") ? "Lightstick Colors & Sing-Along" : has("call") ? "Lightstick Colors & Calls" : has("clap") ? "Lightstick Colors & Claps" : "Lightstick Colors",
    ja: has("sing") && has("call") ? "ペンライト色・コール・合唱" : has("sing") ? "ペンライト色・合唱" : has("call") ? "ペンライト色・コール" : has("clap") ? "ペンライト色・手拍子" : "ペンライト色"
  }[code];
  const n = namePart(s, code);
  const tries = {
    zh: [`Ado〈${s.ja}〉${n ? n + " " : ""}應援教學｜${hook}`, `Ado〈${s.ja}〉應援教學｜${hook}`],
    en: [`Ado "${n || s.ja}"${n ? ` (${s.ja})` : ""} Fan Chant Guide | ${hook}`, `Ado "${n || s.ja}" Fan Chant Guide | ${hook}`],
    ja: [`Ado「${s.ja}」ライブコール・応援ガイド｜${hook}`, `Ado「${s.ja}」ライブ応援ガイド｜${hook}`]
  }[code];
  // 英文：Google 大約顯示 60 字元；歌名本身很長時再退成只放歌名＋「Fan Chant Guide」，最後才截斷
  if (code === "en") {
    const fit = [...tries, songTitle(s, code), `Ado "${n || s.ja}" Fan Chants`].find(t => t.length <= 60);
    return fit || cut(`Ado "${n || s.ja}" Fan Chants`, 60);
  }
  return tries.find(t => t.length <= 34) || songTitle(s, code);
}

export function songDesc(s, code, p, tips, T) {
  const n = namePart(s, code), tie = s.tie ? T(s.tie) : "";
  if (code === "en") {
    const pen = p.none ? "Penlight / lightstick: no color on record yet; follow central control or the stage lighting." : `Penlight / lightstick: ${p.words.join(", ")}.`;
    const how = tips.length ? tips.slice(0, 2).join("; ") + "." : (s.free ? "No set chant, just sway along to the beat." : "Chants are still being confirmed; get to know the melody first.");
    return cut(`How to cheer for Ado's "${n || s.ja}"${tie ? ` (${tie})` : ""} at a concert. ${pen} ${how} Practice with the official MV and synced romaji lyrics.`, 160);
  }
  if (code === "ja") {
    const pen = p.none ? "ペンライト色は情報なし、無線制御か照明に合わせて。" : `ペンライトは${p.words.join("・")}。`;
    const how = tips.length ? tips.slice(0, 2).join("、") + "。" : (s.free ? "決まったコールはなく、リズムに合わせて自由に。" : "応援はまだ確認中、まずはメロディーを覚えよう。");
    return cut(`Adoのライブで「${s.ja}」${tie ? `（${tie}）` : ""}はどう応援する？${pen}${how}公式MVと同期歌詞で予習できます。`, 120);
  }
  const pen = p.none ? "手燈顏色還沒有資料，跟著中控或舞台燈光；" : `手燈切${p.words.join("、")}；`;
  const how = tips.length ? tips.slice(0, 2).join("，") + "。" : (s.free ? "沒有固定應援，跟著節奏搖手燈就好。" : "應援還在整理，先熟悉旋律。");
  return cut(`〈${s.ja}〉${n ? `（${n}）` : ""}${s.tie ? `是${s.tie}。` : ""}演唱會怎麼應援？${pen}${how}跟著官方 MV 和日中同步歌詞，先在家練一遍。`, 130);
}

export function createSongHelpers({ L, T, ACT_MAP, PEN, PENC, APPLE, esc, sharedPenOf, sharedPenDots, previewBtn }) {
  const thumbHtml = (s, w, h, lazy) => thumbWebpSrc(s)
    ? `<img class="thumb" src="${thumbWebpSrc(s)}" alt="" width="${w}" height="${h}" decoding="async"${lazy ? ' loading="lazy"' : ""}>`
    : `<span class="thumb thumb-ph" aria-hidden="true" data-ch="${esc([...s.ja][0] || "")}"><span>${esc(s.upcoming ? T("預留曲目") : T("尚無 MV"))}</span></span>`;
  const icon = a => `<svg class="a-${a}" role="img" aria-label="${esc(T(ACT_MAP[a]?.name || a))}"><use href="#${ACT_MAP[a]?.icon || "i-sing"}"/></svg>`;
  const penDots = s => sharedPenDots(s, PEN, T);
  // 試聽鍵（js/preview.js 的底部試聽條）：Apple Music 有試聽的歌才有（apple-previews.js）
  const pvBtn = (s, cls) => previewBtn(s, APPLE, L.code, cls);
  const subOf = s => [namePart(s, L.code), s.cover ? T("翻唱") : (s.collab ? T("合作") : ""), s.upcoming ? T("即將發行") : ""].filter(Boolean).join("・");
  const actIcons = s => s.acts.filter(a => a !== "listen").map(icon).join("");
  const tipsOf = s => (s.hold || s.sug ? [] : s.tips || []).map(t => T(t));
  const tileGlow = s => {
    const p = sharedPenOf(s, PEN, T);
    if (p.none) return "";
    const k = p.keys.find(x => x !== "彩" && PENC[x]);
    return k ? PENC[k][1] : (p.keys.includes("彩") ? "#a374ff" : "");
  };
  return { thumbHtml, icon, penDots, pvBtn, subOf, actIcons, tipsOf, tileGlow };
}

export function renderHomeAndSongsPages({
  L, T, tpl, up, home, GC, arrowIco, helpers,
  SITE, THREADS, INSTAGRAM, GSC_VERIFY, UPDATED, homeUpdatedOf, songsUpdatedOf, ADO,
  SONGS, SONG_BY_ID, TOURS, PEN, PENC, PEN_ORDER, ACT_MAP,
  FREQ_1, FREQ_2, FREQ_3, STARTERS, FREQ_ALL_CNT, LATEST,
  LIVE_ALL_CNT, LIVE_VID_CNT, LIVE_AUD_CNT,
  VENUES, PRODUCTIONS, VENUE_COPY, venueTour, venueMapSvg,
  RULE_ART, alertArt, esc, paperTip, paperActsHTML,
  isIndexable, indexableSongsOf, page, setRouteCss, SONGS_EXTRA_V, PIP_V, PENLIGHT_V, write
}) {
  const { thumbHtml, icon, penDots, pvBtn, subOf, actIcons, tipsOf, tileGlow } = helpers;
  const setLazyAppAttrs = (html, label) => mustReplace(
    html,
    /(data-share-card="[^"]*")/,
    m => `${m} data-pip-js="${up}pip.js?v=${PIP_V}" data-penlight-js="${up}penlight.js?v=${PENLIGHT_V}"`,
    label
  );

  // ── 首頁（靜態預渲染歌曲清單，讓搜尋引擎與 AI 爬蟲能直接索引所有內部連結） ──
  const usedActs = new Set(SONGS.flatMap(s => s.acts.filter(a => a !== "listen")));
  const homeLegendHtml = Object.keys(ACT_MAP).filter(a => usedActs.has(a)).map(a => `<span class="a-${a}">${icon(a)}${T(ACT_MAP[a].name)}</span>`).join("");
  const ORIGINAL_SONGS = SONGS.filter(s => !s.cover && !s.collab);
  // 全部歌曲的音樂牆（跟 app.js 的 rowHtml／yearTileHtml 同一個樣子）：預渲染預設分類（原創曲）全部，每年前面一格年份
  const tileHtml = s => {
    const glow = tileGlow(s);
    const cover = thumbWebpSrc(s, true) ? `<img class="thumb" src="${thumbWebpSrc(s, true)}" alt="" width="480" height="360" decoding="async" loading="lazy">` : thumbHtml(s, 480, 360, true);
    const live = s.liveVideo || (s.live && s.yt) ? `<span class="live-tag is-video">${T("Live 影片")}</span>` : "";
    const orig = s.orig ? `<span class="orig-tag">${T("參考原曲")}</span>` : "";
    const tags = `${live}${orig}`;
    const acts = `${actIcons(s)}${s.free ? `<span class="free">${T("自由搖")}</span>` : ""}`;
    return `<li class="tile"${glow ? ` style="--glow:${glow}"` : ""}><a class="tile-a" href="song/${s.id}/" data-id="${s.id}"><span class="tile-text"><span class="ja" lang="ja">${esc(s.ja)}</span><span class="sub"><span class="zh">${esc(subOf(s))}</span>${penDots(s)}</span></span><span class="cover">${cover}${tags ? `<span class="cover-tags">${tags}</span>` : ""}${acts ? `<span class="acts">${acts}</span>` : ""}<span class="cover-play" aria-hidden="true"><svg viewBox="0 0 24 24"><path d="M8 5.2v13.6L19 12z"/></svg></span></span></a>${pvBtn(s)}</li>`;
  };
  // 照推出順序：每一年一組（左邊一欄年份標示，捲動時黏住；右邊那年的封面）。樣子跟 app.js 的 yearGroupHtml 一致
  const yearGroups = [];
  ORIGINAL_SONGS.forEach(s => { const y = (s.date || "").slice(0, 4); let g = yearGroups[yearGroups.length - 1]; if (!g || g.y !== y) yearGroups.push(g = { y, items: [] }); g.items.push(s); });
  const homeSongListHtml = yearGroups.map(g => `<li class="wall-yr"${g.y ? ` data-year="${g.y}"` : ""}>${g.y ? `<h3 class="wall-yr-head"><span class="wall-year-n">${g.y}</span><span class="wall-year-c">${esc(T("{0} 首", g.items.length))}</span></h3>` : ""}<ul class="wall-yr-tiles">${g.items.map(tileHtml).join("")}</ul></li>`).join("");
  // 最近幾首＝唱片櫃最前面的展示位：封套＋抽出一點的黑膠（圈心是手燈色）；樣子跟 app.js 的 setupShelf 一致
  const shelfHtml = (list, lazy = false) => list.map((s, i) => { const glow = tileGlow(s); return `<li${glow ? ` style="--glow:${glow}"` : ""}><a class="card" href="song/${s.id}/" data-id="${s.id}"><span class="lw-rec"><span class="lw-vinyl" aria-hidden="true"></span><span class="lw-sleeve">${thumbWebpSrc(s, true) ? `<img class="thumb" src="${thumbWebpSrc(s, true)}" alt="" width="480" height="360" decoding="async"${lazy && i ? ' loading="lazy"' : ""}>` : thumbHtml(s, 480, 360, lazy)}</span></span><span class="card-text">${s.date ? `<span class="card-date">${esc(s.date.replace(/-/g, "."))}</span>` : ""}<span class="card-ja" lang="ja">${esc(s.ja)}</span><span class="card-sub"><span>${esc(subOf(s))}</span><span class="acts">${actIcons(s)}</span></span></span></a></li>`; }).join("");
  // 歌曲練習頁主視覺：推薦練習 9 首（底下那排小縮圖＝歌單連結，滑過或聚焦會把那首轉到正中間）＋正中間那首的說明，先預渲染第一首
  const PAPER = STARTERS.filter(s => s.yt);
  const paperPicksHtml = PAPER.map((s, i) => `<li><a class="sh-pick" href="song/${s.id}/" data-id="${s.id}"${i ? "" : ' aria-current="true"'}><span class="card-text"><span class="card-ja" lang="ja">${esc(s.ja)}</span></span></a></li>`).join("");
  const homeLatestShelfHtml = shelfHtml(LATEST, true);

  // 常見問題：結構化資料直接讀這個語言畫面上的文字，兩邊一致
  const FAQ = [...tpl.matchAll(/<div class="faq-item">\s*<h3 class="faq-q">([\s\S]*?)<\/h3>[\s\S]*?<p>([\s\S]*?)<\/p>/g)]
    .map(m => m.slice(1).map(t => t.replace(/<br\s*\/?>/g, " ").replace(/<[^>]+>/g, "").replace(/&amp;/g, "&").replace(/\s+/g, " ").trim()));
  if (!FAQ.length) throw new Error("index.html 找不到常見問題（div.faq-item 裡的 h3.faq-q 和回答）");
  const langIndexableSongs = indexableSongsOf(L.code);
  const COPY = {
    zh: {
      title: `Ado 應援指南｜演唱會手燈顏色、大合唱與拍手教學（${SONGS.length} 首）`,
      desc: `第一次去 Ado 演唱會也不慌：${SONGS.length} 首歌各有一頁，跟著官方 MV 和日中同步歌詞，哪裡拍手、哪裡大合唱、哪裡喊「Hey!」、手燈切什麼顏色都標好了。非官方粉絲製作，不照任何場次歌單，不暴雷。`,
      site: `非官方粉絲製作的 Ado 演唱會應援指南：收錄 ${SONGS.length} 首歌曲教學，看著 MV 跟同步歌詞，練哪裡拍手、哪裡大合唱、哪裡喊聲，還有每首手燈推薦顏色與藍牙手燈連動。`,
      list: "Ado 演唱會歌曲應援清單", listDesc: `Ado ${langIndexableSongs.length} 首歌曲的演唱會應援教學與同步歌詞`,
      songsTitle: `歌曲練習：Ado 全部 ${SONGS.length} 首應援教學｜Ado 應援指南`,
      songsDesc: `Ado ${SONGS.length} 首歌的應援練習清單：推薦先練的 9 首、最新歌曲，還能依原創、合作、翻唱、現場版、常唱精選篩選，存成自己的待練清單。`
    },
    en: {
      title: `Ado Fan Chant Guide | Lightstick Colors & Chants (${SONGS.length} Songs)`,
      // Google 摘要大約 155 字元：只留「每首一頁、MV＋同步歌詞、拍手合唱喊聲與手燈色」這幾個重點
      desc: `Ado concert chant guide for ${SONGS.length} songs: official MVs with synced lyrics and romaji show where to clap, sing along, shout "Hey!" and which penlight to use.`,
      site: `An unofficial fan-made guide to Ado concert chants: ${SONGS.length} songs with synced lyrics, romaji, sing-along parts, clap and call cues, and penlight / lightstick colors.`,
      list: "Ado concert chant guide by song", listDesc: `Chant guides and synced lyrics for ${langIndexableSongs.length} Ado songs`,
      songsTitle: `All ${SONGS.length} Ado Songs to Practice | Ado Fan Chant Guide`,
      songsDesc: `Practice chants for ${SONGS.length} Ado songs: 9 starter picks, the latest releases, and filters for originals, collabs, covers, live versions and setlist regulars. Save your own practice list.`
    },
    ja: {
      title: `Ado 応援ガイド｜ライブのペンライト色・コール・合唱（全${SONGS.length}曲）`,
      desc: `初めてのAdoライブでも大丈夫。${SONGS.length}曲それぞれに専用ページ、公式MVと同期歌詞で、手拍子・合唱・「Hey!」コールの場所とペンライトの色をチェックできます。ファンによる非公式サイト、セトリのネタバレなし。`,
      site: `ファンが作った非公式のAdoライブ応援ガイド。${SONGS.length}曲の同期歌詞、合唱パート、手拍子・コールのタイミング、ペンライト色をまとめています。`,
      list: "Ado ライブ応援ガイド 曲一覧", listDesc: `Adoの${langIndexableSongs.length}曲の応援ガイドと同期歌詞`,
      songsTitle: `曲で練習：Ado 全${SONGS.length}曲の応援ガイド｜Ado 応援ガイド`,
      songsDesc: `Adoの${SONGS.length}曲を応援練習。まず練習したい9曲、最新曲、オリジナル・コラボ・カバー・ライブ版・定番曲で絞り込み、自分の練習リストも作れます。`
    }
  }[L.code];
  const homeLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "WebSite",
        "@id": `${home}#website`,
        "name": L.name,
        ...(L.code === "zh" ? { "alternateName": ["Ado 應援預習", "ADO FAN CHANT GUIDE", "Ado 演唱會應援指南", "Ado 應援"] } : {}),
        "url": home,
        "inLanguage": htmlLang(L),
        "description": COPY.site,
        "publisher": { "@id": `${SITE}#author` },
        "dateModified": homeUpdatedOf ? homeUpdatedOf(L.code) : UPDATED,
        "about": ADO
      },
      {
        "@type": "Person",
        "@id": `${SITE}#author`,
        "name": "Kuti",
        "url": SITE,
        "sameAs": [THREADS, INSTAGRAM, "https://github.com/Gcree"]
      },
      {
        "@type": "FAQPage",
        "@id": `${home}#faq`,
        "mainEntity": FAQ.map(([name, text]) => ({ "@type": "Question", name, "acceptedAnswer": { "@type": "Answer", text } }))
      }
    ]
  };
  let homeHtml = page(tpl, L, T, {
    rest: "",
    title: COPY.title,
    desc: COPY.desc,
    ld: homeLd,
    extra: L.code === "zh" && GSC_VERIFY && `<meta name="google-site-verification" content="${GSC_VERIFY}">`
  });
  homeHtml = mustReplace(homeHtml, '<h1 id="sTitle" lang="ja"></h1>', '<p id="sTitle" lang="ja"></p>', "home #sTitle");
  homeHtml = stripSections(homeHtml, ["songsHero", "latest", "songs"], "home");
  homeHtml = markPage(homeHtml, "home");
  homeHtml = setLazyAppAttrs(homeHtml, "home lazy app attrs");
  // 首頁 FAQ 第一題已列出的「推薦練習 9 首」加上行內連結，集中站內權重到重點曲目且完全不動現有 UI 排版
  {
    const faqStarterLinks = L.code === "en"
      ? [["Odo", "odo"], ["Show", "show"], ["Gyakko", "gyakkou"], ["Usseewa", "usseewa"], ["Fleeting Lullaby", "utakata"], ["New Genesis", "shinjidai"], ["FREEDOM", "freedom"], ["Kura Kura", "kurakura"], ["Gira Gira", "giragira"]]
      : [["踊", "odo"], ["唱", "show"], ["逆光", "gyakkou"], ["うっせぇわ", "usseewa"], ["ウタカタララバイ", "utakata"], ["新時代", "shinjidai"], ["FREEDOM", "freedom"], ["クラクラ", "kurakura"], ["ギラギラ", "giragira"]];
    homeHtml = homeHtml.replace(/(<div class="faq-item">[\s\S]*?<div class="faq-a">[\s\S]*?<p>)([\s\S]*?)(<\/p>)/, (m, open, body, close) => {
      let linked = body;
      for (const [label, id] of faqStarterLinks) {
        const s = SONG_BY_ID.get(id);
        if (!s || !isIndexable(s, L.code)) continue;
        linked = linked.replace(label, `<a class="faq-song-link" href="song/${id}/">${label}</a>`);
      }
      return `${open}${linked}${close}`;
    });
  }
  // 入口卡（不規則格子，跟主視覺同一套玻璃感）：
  //   歌曲練習：大張，推薦練習前 5 首的 MV 縮圖沿斜線疊起來（中間最正，往外每張多轉 15°、放大，越外面疊越上面，跟主視覺一樣）
  //   新手須知：九色手燈一字排開；巡演預習：下一場的日期、城市；手燈連動：一支會換色的手燈＋只給這台電腦能用的那顆下載
  {
    const arrow = `<span class="hl-go" aria-hidden="true"><svg viewBox="0 0 24 24"><path d="M5 12h13M13 6l6 6-6 6"/></svg></span>`;
    // 跟主視覺同一套排法（app.js 的 UX/UY、SP/ST、TURN、GROW）：沿斜線往右下排，第一張旁邊留一整張寬，再外面的疊上去，
    // 每往外一張多轉 15°、放大 10%，越外面疊越上面；最外兩張加主視覺那種紅藍錯位的殘影
    const art = STARTERS.map(id => typeof id === "string" ? SONGS.find(x => x.id === id) : id).filter(s => s && s.yt).slice(0, 7);
    const mid = (art.length - 1) / 2;
    const artHtml = art.map((s, i) => {
      const o = i - mid, a = Math.abs(o), sg = o < 0 ? -1 : 1;
      const dist = sg * (Math.min(a, 1) * 1.067 + Math.max(0, a - 1) * .267);
      const vars = `--dx:${(dist * .848).toFixed(3)};--dy:${(dist * .53).toFixed(3)};--r:${(sg * 15 * a).toFixed(1)}deg;--s:${(1 + .1 * a).toFixed(2)};z-index:${1 + Math.round(a * 2)}`;
      return `<span class="hl-card${a >= 2 ? " is-far" : ""}" style="${vars}"><img src="https://i.ytimg.com/vi_webp/${s.yt}/mqdefault.webp" alt="" width="320" height="180" decoding="async" loading="lazy"></span>`;
    }).join("");
    // 主視覺下面的斜貼膠帶：一條寫推薦練習的歌名（日文），一條寫應援動作；只是裝飾，讀屏跳過
    const tapeA = art.concat(STARTERS.slice(7)).map((s, i) => {
      const k = PEN_ORDER[i % PEN_ORDER.length];
      return `<span lang="ja">${esc(s.ja)}</span><i style="--c:${PENC[k] ? PENC[k][1] : "currentColor"}"></i>`;
    }).join("");
    const tapeB = ["CLAP", "CALL", "SING", "WAVE", "JUMP", "PENLIGHT", "ADO FAN CHANT GUIDE"].map(w => `<span>${w}</span><i></i>`).join("");
    const tape = h => `<span class="ht-run">${h}${h}</span><span class="ht-run">${h}${h}</span>`;
    // 九色手燈排成扇形（像台下一排人舉著），滑過時輪流揮一下
    const penKeys = PEN_ORDER.filter(k => PENC[k] && k !== "彩");
    const pm = (penKeys.length - 1) / 2;
    const sticks = penKeys.map((k, i) => `<i style="--c:${PENC[k][1]};--i:${i};--r:${((i - pm) * 7).toFixed(1)}deg;--y:${((i - pm) ** 2 * 1.6).toFixed(1)}px"></i>`).join("");
    const lampColors = penKeys.map((k, i) => `--c${i}:${PENC[k][1]}`).join(";");
    const homeTour = TOURS.find(t => t.active && t.copy && t.copy[L.code]);
    // 第三張卡：有 3D 場館列表就放「3D 場館」（下一場的場館平面圖斜放，連到 venue/），沒有才放巡演預習（下一場日期）
    const HVC = VENUE_COPY[L.code];
    const homeVenues = VENUES.map(v => ({ v, tour: venueTour(v) })).filter(x => x.tour && PRODUCTIONS[x.tour.production || x.tour.id]);
    let tourLi = "";
    if (HVC && homeVenues.length > 1) {
      const todayIso = new Date().toISOString().slice(0, 10);
      const upcoming = homeVenues.flatMap(x => x.tour.shows.filter(sh => sh.venue3d === x.v.id).map(sh => ({ ...x, date: sh.date }))).sort((a, b) => a.date.localeCompare(b.date));
      const pick = upcoming.find(x => x.date >= todayIso) || upcoming[upcoming.length - 1] || homeVenues[0];
      tourLi = `<li class="hl-tour"><a class="home-link is-venue" href="venue/" data-home-link="venue">
            <span class="hl-plan" aria-hidden="true">${venueMapSvg(pick.v, PRODUCTIONS[pick.tour.production || pick.tour.id], L.code, HVC, { thumb: true })}</span>
            <span class="hl-body"><span class="home-link-t">${esc(HVC.listH1)}</span><span class="home-link-d">${esc(HVC.homeDesc)}</span></span>
            ${arrow}
          </a></li>`;
    } else if (homeTour) {
      const shows = (homeTour.shows || []).filter(sh => sh.date).sort((a, b) => a.date.localeCompare(b.date));
      const md = d => `${+d.slice(5, 7)}.${+d.slice(8, 10)}`;
      const todayIso = new Date().toISOString().slice(0, 10);
      const next = shows.find(sh => sh.date >= todayIso) || shows[shows.length - 1];
      const last = shows[shows.length - 1];
      const cities = [...new Set(shows.map(sh => sh.city && (sh.city[L.code] || sh.city.zh)).filter(Boolean))].join(" · ");
      tourLi = `<li class="hl-tour"><a class="home-link is-tour" href="tour/${homeTour.id}/" data-home-link="tour">
            <span class="hl-date"><small>${next ? next.date.slice(0, 4) : ""}</small><b>${next ? md(next.date) : ""}</b>${last && next && last !== next ? `<span>– ${md(last.date)}</span>` : ""}</span>
            <span class="hl-body"><span class="home-link-t">${esc(T("巡迴預習"))}</span><span class="home-link-d">${esc(cities)}</span></span>
            ${arrow}
          </a></li>`;
    }
    const linksHtml = `<section class="home-links" id="homeLinks" aria-labelledby="homeLinksH">
        <div class="home-head">
          <p class="home-eyebrow" aria-hidden="true">Start here</p>
          <h2 id="homeLinksH">${esc(T("從這裡開始"))}</h2>
        </div>
        <ul class="home-links-grid${tourLi ? "" : " no-tour"}">
          <li class="hl-songs"><a class="home-link is-songs" href="songs/" data-home-link="songs">
            <span class="hl-art" aria-hidden="true">${artHtml}</span>
            <span class="hl-body">
              <span class="home-link-m" id="homeLinkSongsN">${T("{0} 首", `<b>${SONGS.length}</b>`)}</span>
              <span class="home-link-t">${esc(T("歌曲練習"))}</span>
              <span class="home-link-d">${esc(T("看 MV 跟著同步歌詞，練拍手、合唱和喊聲"))}</span>
            </span>
            ${arrow}
          </a></li>
          <li class="hl-guide"><a class="home-link is-guide" href="guide/" data-home-link="guide">
            <span class="hl-sticks" aria-hidden="true">${sticks}</span>
            <span class="hl-body"><span class="home-link-t">${esc(T("新手須知"))}</span><span class="home-link-d">${esc(T("現場規定、出發清單，還有每首歌的手燈顏色"))}</span></span>
            ${arrow}
          </a></li>
          ${tourLi}
          <li class="hl-lamp"><div class="home-link is-lamp">
            <span class="hl-lamp-stick" aria-hidden="true" style="${lampColors}"><i></i></span>
            <span class="hl-body">
              <span class="home-link-t">${esc(T("手燈連動"))}</span>
              <span class="home-link-d" data-lamp-note>${esc(T("電腦裝上 PenlightSync，官方手燈會跟著歌變色"))}</span>
              <span class="home-link-d" data-lamp-none hidden>${esc(T("只有 Windows／Mac 電腦版，用電腦打開本站就能下載"))}</span>
            </span>
            <span class="home-link-dl">
              <a class="hl-dl" data-lamp-os="win" href="https://github.com/Gcree/penlight-sync/releases/latest/download/PenlightSync-Windows-x64.zip">${esc(T("下載 Windows 版"))}</a>
              <a class="hl-dl" data-lamp-os="mac" href="https://github.com/Gcree/penlight-sync/releases/latest/download/PenlightSync-macOS.zip">${esc(T("下載 macOS 版"))}</a>
            </span>
          </div></li>
        </ul>
      </section>`;
    homeHtml = mustReplace(homeHtml, '<section class="home-links" id="homeLinks" hidden></section>', () => linksHtml, "home #homeLinks");
    homeHtml = mustReplace(homeHtml, '<div class="home-tape" id="homeTape" hidden></div>', () => `<div class="home-tape" aria-hidden="true">
          <div class="ht-band is-b"><div class="ht-track">${tape(tapeB)}</div></div>
          <div class="ht-band is-a"><div class="ht-track">${tape(tapeA)}</div></div>
        </div>`, "home #homeTape");
  }
  // 新手須知：標題在上，底下是 3D 輪播（5 條現場規定＋1 張行前注意事項門票卡）；
  //   每張卡片用切角演唱會通行證造型，左邊是換上對應裝扮的 16-bit 像素 Ado，中間虛線撕線與上下半圓缺口，右邊是大編號＋規定重點／勾選清單。
  //   勾選記在這台裝置，跟新手須知頁的出發檢查清單共用（localStorage guide-check）。**字** 顯示成紅字
  {
    const rich = str => esc(str).replace(/\*\*(.+?)\*\*/g, '<strong class="guide-hot">$1</strong>');
    const svg = d => `<svg viewBox="0 0 24 24" aria-hidden="true">${d}</svg>`;
    const checkIco = svg('<path d="M5 12.5l4.5 4.5L19 7.5"/>');
    const prevIco = svg('<path d="M19 12H5M11 6l-6 6 6 6"/>');
    const nextIco = svg('<path d="M5 12h14M13 6l6 6-6 6"/>');
    const CAROUSEL_UI = {
      zh: {
        role: "輪播",
        region: "新手須知輪播：左右滑動、點擊兩側卡片或按方向鍵切換",
        prev: "上一張",
        next: "下一張",
        dots: "選擇卡片",
        dotN: n => `第 ${n} 張`,
        prepKicker: "PRE-SHOW CHECK"
      },
      en: {
        role: "carousel",
        region: "Beginner guide carousel: swipe, click side cards, or use arrow keys",
        prev: "Previous card",
        next: "Next card",
        dots: "Choose card",
        dotN: n => `Card ${n}`,
        prepKicker: "PRE-SHOW CHECK"
      },
      ja: {
        role: "カルーセル",
        region: "初心者ガイドカルーセル：スワイプ、左右のカード、または矢印キーで切り替え",
        prev: "前へ",
        next: "次へ",
        dots: "カードを選択",
        dotN: n => `${n}枚目`,
        prepKicker: "PRE-SHOW CHECK"
      }
    };
    const ui = CAROUSEL_UI[L.code] || CAROUSEL_UI.zh;
    const totalSlides = GC.rules.length + 1;
    const posOf = i => {
      const half = Math.floor(totalSlides / 2);
      let d = (i - 0) % totalSlides;
      if (d > half) d -= totalSlides;
      if (d < -half) d += totalSlides;
      return d === 0 ? "center" : d === -1 ? "prev" : d === 1 ? "next" : d < -1 ? "far-l" : "far-r";
    };
    const ART = Object.fromEntries(Object.entries(RULE_ART).map(([id, [kicker]]) => [id, kicker]));
    // 首頁用短版文案（guide-data 的 homeRules／homeChecks），沒寫的沿用完整版
    const ruleHtml = (r0, idx) => {
      const r = { ...r0, ...((GC.homeRules || {})[r0.id] || {}) };
      const kicker = ART[r.id] || "";
      const num = String(idx + 1).padStart(2, "0");
      const pos = posOf(idx);
      const artSvg = alertArt.guide(r.id);
      return `<li class="home-note hnc-slide${r.warn ? " is-warn" : ""}" data-rule="${esc(r.id)}" data-idx="${idx}" data-pos="${pos}">
            <div class="hnc-shell">
              <div class="hnc-card">
                <div class="hnc-art" aria-hidden="true">${artSvg}</div>
                <span class="hnc-perf" aria-hidden="true"></span>
                <div class="hnc-content">
                  <div class="hnc-meta">
                    <span class="hnc-num">${num}</span>
                    ${kicker ? `<span class="hn-kicker" aria-hidden="true">${esc(kicker)}</span>` : ""}
                  </div>
                  <h3><a href="guide/#${esc(r.id)}"${pos === "center" ? "" : ' tabindex="-1"'}>${rich(r.title)}</a></h3>
                  <p class="hn-body">${rich(r.body)}</p>${(r.points || []).length ? `
                  <ul class="home-note-extra">${r.points.map(x => `<li>${rich(x)}</li>`).join("")}</ul>` : ""}
                </div>
              </div>
            </div>
          </li>`;
    };
    // 票根上的日期：進行中巡演的下一場（都演完就最後一場；沒有巡演就不寫）
    const tourNow = TOURS.find(t => t.active && t.copy && t.copy[L.code]);
    const todayIso = new Date().toISOString().slice(0, 10);
    const showDates = tourNow ? (tourNow.shows || []).map(sh => sh.date).filter(Boolean).sort() : [];
    const nextDate = showDates.find(d => d >= todayIso) || showDates[showDates.length - 1] || "";
    const prepIdx = GC.rules.length;
    const prepNum = String(prepIdx + 1).padStart(2, "0");
    const prepPos = posOf(prepIdx);
    const prepArt = alertArt.guide("is-prep");
    const prepHtml = `<li class="home-note hnc-slide is-prep" data-idx="${prepIdx}" data-pos="${prepPos}">
            <div class="hnc-shell">
              <div class="hnc-card">
                <div class="hnc-art" aria-hidden="true">
                  ${prepArt}
                  <span class="hnc-serial">${nextDate ? `No. ${nextDate.replace(/-/g, ".")}` : "No. 0001"}</span>
                  <span class="hn-stamp">READY!</span>
                </div>
                <span class="hnc-perf" aria-hidden="true"></span>
                <div class="hnc-content">
                  <div class="hnc-meta">
                    <span class="hnc-num">${prepNum}</span>
                    <span class="hn-kicker" aria-hidden="true">${esc(ui.prepKicker)}</span>
                  </div>
                  <h3><a href="guide/#check"${prepPos === "center" ? "" : ' tabindex="-1"'}>${esc(GC.homePrep)}</a></h3>
                  <p class="hn-body">${esc(GC.homePrepSub)}</p>
                  <ul class="home-check" data-check-key="guide-check">${GC.checks.filter(c => c.home !== false).map(c => `<li><label><input type="checkbox" data-check="${esc(c.id)}"${prepPos === "center" ? "" : ' tabindex="-1"'}><span class="home-check-box" aria-hidden="true">${checkIco}</span><span class="home-check-txt">${rich((GC.homeChecks || {})[c.id] || c.text)}</span></label></li>`).join("")}</ul>
                </div>
              </div>
            </div>
          </li>`;
    const dotsHtml = Array.from({ length: totalSlides }, (_, i) => `<button type="button" class="hnc-dot" data-hnc-to="${i}" role="tab" aria-selected="${i === 0 ? "true" : "false"}" aria-label="${esc(ui.dotN(i + 1))}"></button>`).join("");
    const notesHtml = `<section class="home-notes is-carousel" id="homeNotes" aria-labelledby="homeNotesH">
        <div class="home-notes-head">
          <div class="home-head">
            <p class="home-eyebrow" aria-hidden="true">Before the show</p>
            <h2 id="homeNotesH">${esc(GC.homeTitle)}</h2>
            <p class="sec-sub">${esc(GC.homeSub)}</p>
          </div>
          <a class="tint-link home-notes-more" href="guide/">${esc(GC.homeMore)}${arrowIco}</a>
        </div>
        <div class="hnc" data-hnc data-count="${totalSlides}" role="region" aria-roledescription="${esc(ui.role)}" aria-label="${esc(ui.region)}">
          <div class="hnc-stage" tabindex="0">
            <ul class="hnc-track">
              ${GC.rules.map(ruleHtml).join("\n              ")}
              ${prepHtml}
            </ul>
          </div>
          <div class="hnc-controls">
            <div class="hnc-dots" role="tablist" aria-label="${esc(ui.dots)}">${dotsHtml}</div>
            <div class="hnc-nav">
              <button type="button" class="hnc-btn" data-hnc-dir="-1" aria-label="${esc(ui.prev)}">${prevIco}</button>
              <button type="button" class="hnc-btn" data-hnc-dir="1" aria-label="${esc(ui.next)}">${nextIco}</button>
            </div>
          </div>
        </div>
      </section>`;
    homeHtml = mustReplace(homeHtml, '<section class="home-notes" id="homeNotes" hidden></section>', () => notesHtml, "home #homeNotes");
  }

  // ── 歌曲練習頁（songs/）：同一份模板，拿掉主視覺、入口卡、新手須知、常見問題，只留書架、全部歌曲、曲目一覽、練習原則 ──
  const songsLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "CollectionPage",
        "@id": `${home}songs/#webpage`,
        "url": `${home}songs/`,
        "name": COPY.songsTitle,
        "description": COPY.songsDesc,
        "inLanguage": htmlLang(L),
        "isPartOf": { "@type": "WebSite", "@id": `${home}#website` },
        "dateModified": songsUpdatedOf ? songsUpdatedOf(L.code) : UPDATED,
        "mainEntity": { "@id": `${home}songs/#songlist` },
        "breadcrumb": {
          "@type": "BreadcrumbList",
          "itemListElement": [
            { "@type": "ListItem", "position": 1, "name": L.name, "item": home },
            { "@type": "ListItem", "position": 2, "name": T("歌曲練習"), "item": `${home}songs/` }
          ]
        }
      },
      {
        "@type": "ItemList",
        "@id": `${home}songs/#songlist`,
        "name": COPY.list,
        "description": COPY.listDesc,
        "numberOfItems": langIndexableSongs.length,
        "itemListElement": langIndexableSongs.map((s, idx) => ({
          "@type": "ListItem",
          "position": idx + 1,
          "name": songTitle(s, L.code),
          "url": `${home}song/${s.id}/`
        }))
      }
    ]
  };
  let songsHtml = page(tpl, L, T, { rest: "songs/", base: "../", title: COPY.songsTitle, desc: COPY.songsDesc, ld: songsLd });
  songsHtml = setRouteCss(songsHtml, up, ["core", "songs", "song"], "songs route css");
  songsHtml = mustReplace(songsHtml, '<h1 id="sTitle" lang="ja"></h1>', '<p id="sTitle" lang="ja"></p>', "songs #sTitle");
  songsHtml = stripSections(songsHtml, ["hero", "homeLinks", "homeNotes", "faq"], "songs");
  songsHtml = markPage(songsHtml, "songs");
  songsHtml = setLazyAppAttrs(songsHtml, "songs lazy app attrs");
  songsHtml = mustReplace(songsHtml, '<ul class="songs tiles" id="songList"></ul>', `<ul class="songs tiles is-years" id="songList">${homeSongListHtml}</ul>`, "songs #songList");
  if (PAPER.length) {
    const s0 = PAPER[0];
    songsHtml = mustReplace(songsHtml, '<ol class="sh-picks" id="shelf"></ol>', `<ol class="sh-picks" id="shelf">${paperPicksHtml}</ol>`, "songs #shelf");
    songsHtml = mustReplace(songsHtml, '<p class="sh-title" id="paperTitle" lang="ja"></p>', `<p class="sh-title" id="paperTitle" lang="ja">${esc(s0.ja)}</p>`, "songs #paperTitle");
    songsHtml = mustReplace(songsHtml, '<span id="paperMeta"></span><span class="sh-acts" id="paperActs"></span>', `<span id="paperMeta">${[subOf(s0), s0.len].filter(Boolean).map(x => `<span>${esc(x)}</span>`).join("")}</span><span class="sh-acts" id="paperActs">${paperActsHTML(s0, PEN, T)}</span>`, "songs #paperMeta");
    songsHtml = mustReplace(songsHtml, '<p class="sh-tip" id="paperTip"></p>', `<p class="sh-tip" id="paperTip">${esc(paperTip(tipsOf(s0)))}</p>`, "songs #paperTip");
    songsHtml = mustReplace(songsHtml, '<a class="sh-all" id="paperAll" href="#songs"></a>', `<a class="sh-all" id="paperAll" href="#songs">${esc(T("看全部 {0} 首", SONGS.length))}<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 5v13M6 12l6 6 6-6"/></svg></a>`, "songs #paperAll");
    songsHtml = mustReplace(songsHtml, '<a class="sh-go" id="paperGo" href="songs/">', `<a class="sh-go" id="paperGo" href="song/${s0.id}/" data-id="${s0.id}" aria-label="${esc(T("開始練習〈{0}〉", s0.ja))}">`, "songs #paperGo");
    // 輪播的圖還沒畫出來之前，先放正中間那張的縮圖（也是這頁最大的圖）
    songsHtml = mustReplace(songsHtml, '<div class="sh-flat" id="paperFlat" aria-hidden="true"></div>', `<div class="sh-flat" id="paperFlat" aria-hidden="true"><img class="sh-card is-on" src="https://i.ytimg.com/vi_webp/${s0.yt}/mqdefault.webp" alt="" width="320" height="180" fetchpriority="high"></div>`, "songs #paperFlat");
  }
  songsHtml = mustReplace(songsHtml, '<ul class="shelf latest-wall" id="latestShelf"></ul>', `<ul class="shelf latest-wall" id="latestShelf">${homeLatestShelfHtml}</ul>`, "songs #latestShelf");
  songsHtml = mustReplace(songsHtml, '<span class="count" id="songCount"></span>', `<span class="count" id="songCount">${T("{0} 首", ORIGINAL_SONGS.length)}</span>`, "songs #songCount");
  songsHtml = mustReplace(songsHtml, /(<b class="cnt" id="cntFreqAll">)[^<]*(<\/b>)/, (m, a, b) => `${a}${FREQ_ALL_CNT}${b}`, "songs #cntFreqAll");
  songsHtml = mustReplace(songsHtml, /(<b class="cnt" id="cntFreq1">)[^<]*(<\/b>)/, (m, a, b) => `${a}${FREQ_1.length}${b}`, "songs #cntFreq1");
  songsHtml = mustReplace(songsHtml, /(<b class="cnt" id="cntFreq2">)[^<]*(<\/b>)/, (m, a, b) => `${a}${FREQ_2.length}${b}`, "songs #cntFreq2");
  songsHtml = mustReplace(songsHtml, /(<b class="cnt" id="cntFreq3">)[^<]*(<\/b>)/, (m, a, b) => `${a}${FREQ_3.length}${b}`, "songs #cntFreq3");
  songsHtml = mustReplace(songsHtml, /(<b class="cnt" id="cntLiveAll">)[^<]*(<\/b>)/, (m, a, b) => `${a}${LIVE_ALL_CNT}${b}`, "songs #cntLiveAll");
  songsHtml = mustReplace(songsHtml, /(<b class="cnt" id="cntLiveVideo">)[^<]*(<\/b>)/, (m, a, b) => `${a}${LIVE_VID_CNT}${b}`, "songs #cntLiveVideo");
  songsHtml = mustReplace(songsHtml, /(<b class="cnt" id="cntLiveAudio">)[^<]*(<\/b>)/, (m, a, b) => `${a}${LIVE_AUD_CNT}${b}`, "songs #cntLiveAudio");
  songsHtml = mustReplace(songsHtml, /(<div class="home-legend" id="homeLegend"[^>]*>)(<\/div>)/, (m, a, b) => `${a}${homeLegendHtml}${b}`, "songs #homeLegend");
  songsHtml = mustReplace(songsHtml, /(<script defer src="(?:\.\.\/)?app\.js\?v=[^"]*"><\/script>)/, (m, tag) => `<script defer src="${up}songs-extra.js?v=${SONGS_EXTRA_V}"></script>\n${tag}`, "songs songs-extra.js");
  write(`${L.dir}songs/index.html`, songsHtml);

  return homeHtml;
}

export function finalizeHomePage({ homeHtml, homeCdHtml, L, up, setRouteCss, HOME_EXTRA_V, write }) {
  let html = mustReplace(homeHtml, '<section class="tour-cd-sec" id="tourBanner" hidden></section>', () => homeCdHtml, "home #tourBanner");
  html = setRouteCss(html, up, ["core", "song", "home"], "home route css");
  html = mustReplace(html, /(<script defer src="(?:\.\.\/)?app\.js\?v=[^"]*"><\/script>)/, (m, tag) => `<script defer src="${up}home-extra.js?v=${HOME_EXTRA_V}"></script>\n${tag}`, "home home-extra.js");
  write(`${L.dir}index.html`, html);
}

// ── 各歌曲獨立頁面（完全靜態預渲染標題、應援重點、手燈顏色、歌詞與 JSON-LD 結構化資料） ──
export function renderSongPages({
  L, T, tpl, up, home, urls, helpers,
  SITE, THREADS, INSTAGRAM, OG_IMG, ADO,
  SONGS, LYRICS_BY_ID, LYRICS_WITH_RO, mvHashes, RESEARCH_BY_ID,
  ACT_MAP, esc, fmt, isoDuration, isNote, isOffbeat, jaStaticHTML, lineAct,
  songCueHighlights, relatedOf, songInlineSummary, penOf, songUpdated, isIndexable,
  page, setRouteCss, PIP_V, PENLIGHT_V, write
}) {
  const { thumbHtml, icon, penDots, tipsOf } = helpers;

  for (let i = 0; i < SONGS.length; i++) {
    const s = SONGS[i];
    const prevSong = SONGS[i - 1] || null;
    const nextSong = SONGS[i + 1] || null;
    const b = LYRICS_BY_ID.get(s.id);
    const lines = L.code === "en" ? (LYRICS_WITH_RO.get(s.id) || []) : ((b && b.lyrics) || []);
    const pen = penOf(s, T);
    const tips = tipsOf(s);
    const rest = `song/${s.id}/`;
    const url = home + rest;
    const indexable = isIndexable(s, L.code);
    if (indexable && !urls.includes(rest)) urls.push(rest);
    const pageTitle = songPageTitle(s, L.code);
    const desc = songDesc(s, L.code, pen, tips, T);
    const dn = namePart(s, L.code);

    const songLd = {
      "@context": "https://schema.org",
      "@graph": [
        {
          "@type": "WebPage",
          "@id": `${url}#webpage`,
          "url": url,
          "name": pageTitle,
          "description": desc,
          "inLanguage": htmlLang(L),
          "isPartOf": { "@type": "WebSite", "@id": `${home}#website` },
          "about": { "@id": `${url}#song` },
          "dateModified": songUpdated(s.id),
          "primaryImageOfPage": { "@type": "ImageObject", "url": thumbSrc(s, true) || OG_IMG },
          "author": { "@type": "Person", "@id": `${SITE}#author`, "name": "Kuti", "sameAs": [THREADS, INSTAGRAM] },
          "breadcrumb": { "@id": `${url}#breadcrumb` }
        },
        {
          "@type": "BreadcrumbList",
          "@id": `${url}#breadcrumb`,
          "itemListElement": [
            { "@type": "ListItem", "position": 1, "name": L.name, "item": home },
            { "@type": "ListItem", "position": 2, "name": T("歌曲練習"), "item": `${home}songs/` },
            { "@type": "ListItem", "position": 3, "name": T("〈{0}〉應援指南", s.ja), "item": url }
          ]
        },
        {
          "@type": "MusicRecording",
          "@id": `${url}#song`,
          "name": s.ja,
          "alternateName": [...new Set([s.zh, s.en, s.ro, ...(s.alias || [])])].filter(x => x && x !== s.ja),
          "byArtist": ADO,
          "datePublished": s.date,
          ...(s.len ? { "duration": isoDuration(s.len) } : {}),
          "url": url,
          "inLanguage": "ja",
          ...(s.yt || s.nico ? {
            "video": {
              "@type": "VideoObject",
              "name": T("Ado〈{0}〉官方 MV", s.ja),
              "description": T("Ado〈{0}〉官方音樂錄影帶 MV", s.ja),
              "thumbnailUrl": thumbSrc(s, true),
              "embedUrl": s.yt ? `https://www.youtube.com/embed/${s.yt}` : `https://embed.nicovideo.jp/watch/${s.nico}`,
              "uploadDate": `${s.date}T00:00:00+09:00`
            }
          } : {})
        }
      ]
    };

    const songLyV = mvHashes[s.id] || "";
    let songHtml = page(tpl, L, T, {
      rest,
      base: "../../",
      song: s,
      title: pageTitle,
      desc,
      ld: songLd,
      robots: indexable ? undefined : "noindex, follow",
      extra: songLyV ? `<link rel="preload" as="fetch" href="${up}lyrics/${s.id}.json?v=${songLyV}" crossorigin>` : ""
    });
    if (songLyV) songHtml = mustReplace(songHtml, `data-song="${s.id}" `, `data-song="${s.id}" data-song-ly-v="${songLyV}" `, "song data-song-ly-v");
    songHtml = mustReplace(songHtml, /(data-share-card="[^"]*")/, m => `${m} data-pip-js="${up}pip.js?v=${PIP_V}" data-penlight-js="${up}penlight.js?v=${PENLIGHT_V}"`, "song lazy app attrs");
    songHtml = setRouteCss(songHtml, up, ["core", "song"], "song route css");

    // 靜態預渲染歌詞行與應援標記；第二行：中文版放中譯、英文版放羅馬拼音、日文版不放
    const subLine = l => (L.code === "en" ? l.ro || "" : L.code === "ja" ? "" : l.tr || "");
    let prerenderedLines = "";
    if (!lines.length) {
      prerenderedLines = `<div class="empty"><b>${T("這首還沒有逐行時間軸")}</b>${tips.length ? `<ul class="summary">${tips.map(t => `<li>${esc(t)}</li>`).join("")}</ul><span>${T("先邊看 MV 邊照上面的重點練。")}</span>` : `<span>${T("應援還在整理，先看 MV 熟悉旋律，副歌跟著現場氣氛就好。")}</span>`}<span>${T('歌詞請看<a href="{0}" target="_blank" rel="noopener">歌ネット的正版歌詞頁</a>。', s.ut)}</span></div>`;
    } else {
      prerenderedLines = lines.map((l, li) => {
        const m = lineAct(l);
        const acts = (s.hold ? [] : (l.acts || [])).filter(a => ACT_MAP[a] && a !== "listen");
        const sing = s.hold ? [] : (l.sing || []);
        const cls = "ln" + (m ? " a-" + m : "") + (acts.includes("sing") ? " sing" : "");
        const jp = isNote(l.jp) ? T(l.jp.trim()) : l.jp;
        const ja = jp ? jaStaticHTML(jp, sing) : `<span class="ph">${T("日文歌詞（{0}）", fmt(l.time || 0))}</span>`;
        const sub = subLine(l);
        const zh = sub ? esc(sub) : (l.jp || L.code !== "zh" ? "" : `<span class="ph">中譯</span>`);
        let callHtml = "";
        if (l.call && !(li && lines[li - 1].call === l.call)) {
          if (isOffbeat(l.call)) {
            callHtml = `<span class="call call-offbeat"><svg class="ico-clap"><use href="#i-clap"/></svg><span class="call-txt">${T("反拍拍手")}</span><span class="call-rhythm"><b>${T("空")}</b><i>${T("拍")}</i><b>${T("空")}</b><i>${T("拍")}</i></span></span>`;
          } else {
            callHtml = `<span class="call">${esc(T(l.call))}</span>`;
          }
        }
        return `<div class="${cls}" tabindex="0"><div class="ja" lang="ja">${ja}</div>${zh ? `<div class="zh"${L.code === "en" ? ' lang="ja-Latn"' : ""}>${zh}</div>` : ""}<div class="acts">${acts.map(icon).join("")}</div>${callHtml}</div>`;
      }).join("");
    }

    const subTitleHtml = dn ? `<span lang="${L.code === "zh" && s.zh !== s.ja ? "zh-Hant-TW" : "en"}">${esc(dn)}</span>` : "";
    const cueHowText = s.free
      ? T("沒有固定應援，跟著現場氣氛就好。")
      : (s.hold ? T("先熟悉旋律，跟著現場氣氛就好。") : (lines.length ? T("播放後，這裡會顯示現在要做的動作。") : T("這首還沒有逐行時間軸，照歌詞欄的重點練。")));

    const lives = s.lives;
    const liveRows = lives.length ? `<dt id="cardLiveDt">${T("現場音源")}</dt><dd id="cardLiveDd">${lives.map(l => `<a href="https://www.youtube.com/watch?v=${l.yt}" class="live-chip" target="_blank" rel="noopener">${esc(T(l.concert))} ↗</a>`).join(" ")}</dd>` : `<dt id="cardLiveDt" hidden>${T("現場音源")}</dt><dd id="cardLiveDd" hidden></dd>`;

    const tie = s.tie ? T(s.tie) : "";
    const album = s.album ? T(s.album) : "";

    const c = s.credit;
    const who = list => list.map(n => `<span lang="ja">${esc(n)}</span>`).join(T("、"));
    const creditRows = !c ? [] : [[T("作詞"), c.w], [T("作曲"), c.c], [T("編曲"), c.a]].filter(([, v]) => v && v.length).map(([k, v]) => `<dt>${k}</dt><dd>${who(v)}</dd>`);
    if (c && c.x && c.x.length) creditRows.push(`<dt>${T("延伸聽")}</dt><dd><span class="card-note">${T("本站還沒收、Ado 也唱過的同作者作品")}</span>${c.x.map(t => `<a href="https://www.youtube.com/results?search_query=${encodeURIComponent("Ado " + t)}" target="_blank" rel="noopener" class="live-chip" lang="ja">${esc(t)} ↗</a>`).join(" ")}</dd>`);
    const relGroups = relatedOf(s, T);
    const relBlock = relGroups.length ? `<section class="rel-block" aria-label="${esc(T("關聯曲"))}"><h3 class="rel-title">${T("關聯曲")}<small>${T("同一位創作者、同一部作品，點了直接換歌")}</small></h3>${relGroups.map(g => `<div class="rel-g"><p class="rel-h"><b${g.kind === "who" ? ' lang="ja"' : ""}>${esc(g.name)}</b><small>${g.kind === "who" ? T("這首的{0}", esc(g.role)) : T("同一部作品")}</small></p><ul class="rel-list">${g.songs.map(({ s: x, role }) => `<li><a class="rel-link" href="song/${x.id}/" data-id="${x.id}">${thumbHtml(x, 64, 36, true)}<span class="rel-t"><b lang="ja">${esc(x.ja)}</b>${role || x.cover ? `<small>${[role, x.cover ? T("翻唱") : ""].filter(Boolean).join("・")}</small>` : ""}</span></a></li>`).join("")}</ul></div>`).join("")}</section>` : "";
    const inlineLead = songInlineSummary(s, L.code, pen, tips, lines, T);
    const cueSummary = songCueHighlights(s, lines, L.code, T);
    const cueHtml = cueSummary.items.length
      ? `<section class="guide-cues" aria-label="${esc(T("應援時間軸重點"))}"><h3 class="guide-cues-h">${esc(T("應援時間軸重點"))}</h3><p class="guide-cues-sub">${esc(T("整首歌共 {0} 句標記應援，以下整理主要段落與時間點：", cueSummary.totalLines))}</p><ol class="guide-cues-list">${cueSummary.items.map(it => `<li><time class="guide-cue-t">${esc(it.timeText)}</time><span class="guide-cue-acts">${it.actNames.map(n => `<b>${esc(n)}</b>`).join("")}</span><span class="guide-cue-txt">${esc(it.detail)}</span></li>`).join("")}</ol>${cueSummary.totalGroups > cueSummary.items.length ? `<p class="guide-cues-more">${esc(T("其餘還有 {0} 處應援段落，播放上方 MV 可跟著同步歌詞完整練習。", cueSummary.totalGroups - cueSummary.items.length))}</p>` : ""}</section>`
      : "";
    const resInfo = RESEARCH_BY_ID.get(s.id);
    const resSources = (resInfo && Array.isArray(resInfo.sources) ? resInfo.sources : []).filter(x => x && x.url && x.who);
    const resRow = resSources.length
      ? `<dt>${T("應援參考來源")}</dt><dd>${resSources.map(x => `<a href="${esc(x.url)}" class="live-chip" target="_blank" rel="noopener">${esc(x.who)}${x.date ? ` (${esc(x.date)})` : ""} ↗</a>`).join(" ")}</dd>`
      : "";
    const inlineDl = `<dl class="card-dl"><dt${tie ? "" : " hidden"}>${T("出處")}</dt><dd${tie ? "" : " hidden"}>${esc(tie)}</dd><dt${album ? "" : " hidden"}>${T("收錄專輯")}</dt><dd${album ? "" : " hidden"}>${esc(album)}</dd><dt>${T("官方 MV")}</dt><dd>${videoUrl(s) ? `<a href="${videoUrl(s)}" target="_blank" rel="noopener">${T(s.yt ? "在 YouTube 開啟 ↗" : "在 niconico 開啟 ↗")}</a>` : `<a>${T("尚未公開")}</a>`}</dd><dt>${T("正版歌詞")}</dt><dd><a href="${s.ut}" target="_blank" rel="noopener">${T("歌ネット ↗")}</a></dd><dt>${T("串流平台")}</dt><dd>${s.stream.map(x => `<a href="${x.url}" class="live-chip" target="_blank" rel="noopener">${esc(x.name)} ↗</a>`).join(" ")}</dd>${liveRows.replace(/ id="[^"]+"/g, "")}${resRow}</dl>`;
    const metaFold = `<details class="guide-meta-fold"><summary>${T("歌曲應援詳情")}</summary><div class="song-guide-card">${inlineDl}${creditRows.length ? `<dl class="card-dl card-credit">${creditRows.join("")}</dl>` : ""}</div></details>`;
    const starterNote = (STARTER_GUIDE_NOTES[s.id] && STARTER_GUIDE_NOTES[s.id][L.code]) || "";
    const inlineHtml = `<h2 class="guide-inline-h">${T("〈{0}〉應援速覽", `${esc(s.ja)}${dn ? `（${esc(dn)}）` : ""}`)}</h2><p class="guide-inline-lead">${esc(inlineLead)}</p>${starterNote ? `<p class="guide-inline-note">${esc(starterNote)}</p>` : ""}${cueHtml}${metaFold}${relBlock}`;

    // 轉換歌曲頁面的 HTML：預設展示歌曲 view，隱藏 home view 並移除首頁專屬的靜態文案（練習原則與常見問題）以減少跨頁重複內容；
    // 速覽彈窗（#guideDlg 裡的 #songGuideCard）由 app.js 載入時填值，不重複靜態輸出，避免與 #songGuideInline 疊字
    songHtml = mustReplace(songHtml, '<body>', '<body class="on-song">', "song <body>");
    songHtml = mustReplace(songHtml, '<div class="view home" id="home">', '<div class="view home" id="home" hidden>', "song #home");
    songHtml = mustReplace(songHtml, /<!-- 巡演專頁橫幅[\s\S]*?<section class="tour-cd-sec" id="tourBanner"[\s\S]*?<\/section>\s*/, "", "song strip #tourBanner");
    songHtml = stripSections(songHtml, ["homeLinks", "homeNotes", "songsHero"], "song");
    songHtml = mustReplace(songHtml, `        <!-- 斜貼膠帶：疊在主視覺和下一區的交界上（只有首頁有，內容由 scripts/build.mjs 填） -->\n        <div class="home-tape" id="homeTape" hidden></div>\n`, "", "song #homeTape");
    songHtml = mustReplace(songHtml, /<!-- 常見問題 -->[\s\S]*?<section class="faq" id="faq"[\s\S]*?<\/section>\s*/, "", "song strip #faq");
    songHtml = mustReplace(songHtml, /<h1 id="heroH">([\s\S]*?)<\/h1>/, (m, inner) => `<p id="heroH">${inner}</p>`, "song #heroH");
    songHtml = mustReplace(songHtml, '<div class="view" id="song" hidden>', '<div class="view" id="song">', "song #song");
    songHtml = mustReplace(songHtml, '<h1 id="sTitle" lang="ja"></h1>', `<h1 id="sTitle" lang="ja">${esc(s.ja)}${subTitleHtml}</h1>`, "song #sTitle");
    songHtml = mustReplace(songHtml, '<span class="pen" id="pen"></span>', `<span class="pen" id="pen">${T("螢光棒")}${penDots(s)}<b>${esc(pen.shortText)}</b></span>`, "song #pen");
    songHtml = mustReplace(songHtml, '<div class="how" id="cueHow"></div>', `<div class="how" id="cueHow">${esc(cueHowText)}</div>`, "song #cueHow");
    if (s.orig) {
      songHtml = mustReplace(songHtml, 'id="cueOrigBadge" hidden', 'id="cueOrigBadge"', "song #cueOrigBadge");
      songHtml = mustReplace(songHtml, 'id="cueOrigNote" hidden', 'id="cueOrigNote"', "song #cueOrigNote");
    }
    songHtml = mustReplace(songHtml, '<ul class="summary" id="cueSummary"></ul>', `<ul class="summary" id="cueSummary">${tips.map(t => `<li>${esc(t)}</li>`).join("")}</ul>`, "song #cueSummary");
    songHtml = mustReplace(songHtml, '<div id="lines"></div>', `<div id="lines">${prerenderedLines}</div>`, "song #lines");
    songHtml = mustReplace(songHtml, `<section class="song-guide-inline" id="songGuideInline" aria-label="${esc(T("歌曲應援詳情"))}"></section>`, `<section class="song-guide-inline" id="songGuideInline" data-song="${s.id}" aria-label="${esc(T("歌曲應援詳情"))}">${inlineHtml}</section>`, "song #songGuideInline");

    // 上一首／下一首連結預渲染
    if (prevSong) songHtml = mustReplace(songHtml, /<a class="ib" id="prevSong" aria-label="[^"]*">/, () => `<a class="ib" id="prevSong" href="song/${prevSong.id}/" data-id="${prevSong.id}" aria-label="${esc(T("上一首：{0}", prevSong.ja))}">`, "song #prevSong");
    if (nextSong) songHtml = mustReplace(songHtml, /<a class="ib" id="nextSong" aria-label="[^"]*">/, () => `<a class="ib" id="nextSong" href="song/${nextSong.id}/" data-id="${nextSong.id}" aria-label="${esc(T("下一首：{0}", nextSong.ja))}">`, "song #nextSong");

    write(`${L.dir}song/${s.id}/index.html`, songHtml);
  }
}

// ── 產生給 AI Agents / LLMs 的標準說明文件 (llms.txt 與 llms-full.txt) ──
export function generateLlmsTxt({ SITE, SONGS, GUIDE, TOURS, ACT_MAP, penOf }) {
  const lines = [
    `# Ado 應援指南 (Ado Concert Fan Chant & Penlight Guide)`,
    ``,
    `> 非官方粉絲製作的 Ado 演唱會應援指南網站：收錄 ${SONGS.length} 首歌曲的現場應援教學、官方 MV 同步日中歌詞、推薦手燈螢光棒顏色、拍手段落與大合唱重點。不依照任何單一場次的歌單，安心預習不暴雷。`,
    `> English: ${SITE}en/ ・ 日本語: ${SITE}jp/`,
    ``,
    `網站首頁：${SITE}`,
    `歌曲練習（全部歌曲清單）：${SITE}songs/`,
    `${GUIDE.copy.zh.llms}：${SITE}guide/`,
    ...(TOURS.length ? TOURS.map(t => `巡演專頁（${t.copy.zh.shortName}）：${SITE}tour/${t.id}/`) : []),
    `完整歌詞與應援全文檔：${SITE}llms-full.txt`,
    ``,
    `## 全場演唱會通用原則`,
    `1. **手燈顏色通則**：現場有開中控（無線制御）時，手燈顏色由會場統一控制，不用自己切換。沒開中控時照本站標示的顏色；本站沒標顏色的歌代表還沒有現場資料，請跟著舞台燈光或周圍觀眾。`,
    `2. **抒情歌安靜聽**：標記為「安靜聽」的抒情曲目，請靜心欣賞 Ado 的歌聲，不要在曲中突兀大喊以維護觀賞品質。`,
    `3. **應援動作種類**：`,
    `   - 大合唱 (sing)：全場觀眾在特定段落跟隨 Ado 一起引吭高歌。`,
    `   - 拍手 (clap)：隨鼓點或指定拍點擊掌（如 FREEDOM / 逆光的固定拍手節奏）。`,
    `   - 呼喊 (call)：在間奏或喊口號時喊「Hey! Hey!」給予現場回應。`,
    `   - 舉手揮動 (wave)：跟隨 Ado 動作高舉手燈前後大力揮動。`,
    `   - 輕搖手燈 (sway)：在抒情或中板段落於胸前輕輕左右搖動手燈。`,
    `   - 跳躍 (jump)：間奏或副歌特定小節跳躍。`,
    `   - 手勢 (gesture)：跟隨 Ado 在台上的招牌手勢動作。`,
    `   - 安靜聽 (listen)：留給 Ado 唱，全場專心聆聽。`,
    ``,
    `## 歌曲應援與手燈顏色索引表`,
    `| 編號 | 日文歌名 | 中文歌名 | 英文歌名 | 推薦手燈顏色 | 應援動作 | 頁面連結 |`,
    `| :--- | :--- | :--- | :--- | :--- | :--- | :--- |`
  ];

  for (const s of SONGS) {
    const pen = penOf(s);
    const acts = s.acts.map(a => ACT_MAP[a]?.name || a).join("、") || "自由跟隨節奏";
    lines.push(`| ${String(s.no).padStart(2, "0")} | ${s.ja} | ${s.zh} | ${s.en || "-"} | ${pen.shortText} | ${acts} | ${SITE}song/${s.id}/ |`);
  }

  lines.push(``, `## 歌曲應援重點速覽`, ``);

  for (const s of SONGS) {
    const pen = penOf(s);
    const lives = s.lives;
    const tips = s.tips.length ? `${s.orig ? "【參考原曲】" : ""}${s.tips.join("；")}` : (s.free ? "沒有固定應援，自由跟著節奏搖手燈。" : "應援資料整理中，先熟悉旋律。");
    lines.push(
      `### [${s.ja}${s.zh !== s.ja ? `（${s.zh}）` : ""}](${SITE}song/${s.id}/)`,
      `- **發行日期**：${s.date}`,
      `- **推薦手燈顏色**：${pen.text}`,
      `- **官方 MV**：${videoUrl(s) ? `${videoUrl(s)}${s.len ? ` (${s.len})` : ""}` : "尚未公開"}`,
      ...(lives.length ? [`- **官方現場音源**：${lives.map(l => `${l.concert} (https://www.youtube.com/watch?v=${l.yt})`).join("、")}`] : []),
      `- **應援重點**：${tips}`,
      ``
    );
  }

  return lines.join("\n") + "\n";
}

export function generateLlmsFullTxt({ SITE, SONGS, LYRICS_BY_ID, ACT_MAP, fmt, penOf }) {
  const lines = [
    `# Ado 演唱會應援指南：完整知識庫 (Ado Fan Chant Guide - Full Knowledge Base)`,
    ``,
    `> 本檔案提供 AI Agents 與 LLM 爬蟲最完整、無歧義的 Ado 演唱會應援資料庫，包含 ${SONGS.length} 首歌曲的元資料、應援指南、手燈顏色與同步日中雙語歌詞。`,
    ``,
    `網站首頁：${SITE}`,
    `歌曲練習（全部歌曲清單）：${SITE}songs/`,
    ``
  ];

  for (const s of SONGS) {
    const pen = penOf(s);
    const b = LYRICS_BY_ID.get(s.id);
    const songLines = (b && b.lyrics) || [];
    const tips = s.tips.length ? `${s.orig ? "【參考原曲】" : ""}${s.tips.join("；")}` : (s.free ? "沒有固定應援，自由跟隨現場節奏。" : "應援資料整理中，先熟悉旋律。");

    lines.push(
      `---`,
      `## ${String(s.no).padStart(2, "0")}. Ado〈${s.ja}〉${s.zh !== s.ja ? `（${s.zh}）` : ""}${s.en ? ` / ${s.en}` : ""}`,
      `- 頁面網址：${SITE}song/${s.id}/`,
      `- 發行日期：${s.date}`,
      `- 歌曲長度：${s.len || "尚未公開"}`,
      `- 推薦手燈顏色：${pen.text}`,
      `- 應援動作：${s.acts.map(a => ACT_MAP[a]?.name || a).join("、") || "自由跟隨節奏"}`,
      `- 應援重點指南：${tips}`,
      `- 官方 MV 連結：${videoUrl(s) || "尚未公開"}`,
      ...(s.lives.length ? [`- 官方現場音源：${s.lives.map(l => `${l.concert} (https://www.youtube.com/watch?v=${l.yt})`).join("、")}`] : []),
      `- 正版歌詞連結：${s.ut}`,
      ``
    );

    if (songLines.length) {
      lines.push(`### 〈${s.ja}〉同步歌詞與應援標註`);
      for (const l of songLines) {
        const t = fmt(l.time || 0);
        const jp = l.jp || "";
        const tr = l.tr ? ` (${l.tr})` : "";
        const acts = (l.acts || []).filter(a => a !== "listen").map(a => ACT_MAP[a]?.name || a).join(", ");
        const sing = l.sing && l.sing.length ? ` [觀眾合唱: ${l.sing.join(", ")}]` : "";
        const call = l.call ? ` [喊聲: ${l.call}]` : "";
        const badge = (acts || sing || call) ? ` 【${[acts, sing, call].filter(Boolean).join(" ")}】` : "";
        lines.push(`- [${t}] ${jp}${tr}${badge}`);
      }
      lines.push(``);
    }
  }

  return lines.join("\n") + "\n";
}

export function writeSitemapAnd404({
  SITE, UPDATED, urls, SONG_BY_ID, TOUR_BY_ID, VENUE_BY_ID, VENUE_SETUP_BY_ID, VENUE_LIST_UPDATED,
  songUpdated, guideUpdatedOf, songsUpdatedOf, homeUpdatedOf, isIndexable, isVenueIndexable, write
}) {
  // 找不到的網址：不放 meta refresh=0（避免被 Google 判成 Soft-404），直接提供清晰導覽連結
  write("404.html", `<!doctype html><html lang="zh-Hant-TW"><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><meta name="robots" content="noindex, follow"><title>找不到這一頁｜Ado 應援指南</title><style>body{margin:0;min-height:100vh;display:grid;place-items:center;padding:24px;background:#05070d;color:#f1f5f9;font:16px/1.6 system-ui,-apple-system,sans-serif;text-align:center}main{max-width:460px}h1{margin:0 0 8px;font-size:28px}h1::before{content:"";display:block;width:193px;height:28px;margin:0 auto 20px;background:url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='193' height='28'%3E%3Cpath fill='%2302b4f5' d='M0 10h4v8h-4zM9 6h4v16h-4zM18 9h4v10h-4zM27 2h4v24h-4zM36 7h4v14h-4zM45 0h4v28h-4zM54 5h4v18h-4zM63 1h4v26h-4zM72 8h4v12h-4zM81 4h4v20h-4zM90 9.5h4v9h-4zM99 7.5h4v13h-4zM108 11h4v6h-4zM117 10h4v8h-4zM126 12h4v4h-4zM135 12h4v4h-4zM144 12.5h4v3h-4zM153 12.5h4v3h-4zM162 12.5h4v3h-4zM171 12.5h4v3h-4zM180 12.5h4v3h-4zM189 12.5h4v3h-4z'/%3E%3C/svg%3E") no-repeat;animation:w .8s cubic-bezier(.22,1,.36,1)}@keyframes w{from{transform:scaleY(.1)}}@media(prefers-reduced-motion:reduce){h1::before{animation:none}}p{margin:0 0 20px;color:#94a3b8}nav{display:flex;flex-wrap:wrap;justify-content:center;gap:10px}a{padding:10px 18px;border-radius:999px;background:#1e293b;color:#f8fafc;text-decoration:none;font-weight:700}a.p{background:#02b4f5;color:#020617}</style><main><h1>找不到這一頁（404）</h1><p>你造訪的網址可能已移動或不存在。</p><nav><a class="p" href="${SITE}">回到首頁</a><a href="${SITE}songs/">歌曲練習</a><a href="${SITE}guide/">新手須知</a><a href="${SITE}tour/utattemita-2027/">2027 巡迴</a><a href="${SITE}en/">English</a><a href="${SITE}jp/">日本語</a></nav></main></html>\n`);

  // 網站地圖：每個網址只列出可索引的語言版本（xhtml:link），Google 才知道它們是同一頁的不同語言
  // lastmod：各類頁面依實際資料最後改動日期計算，避免無關發版（如 3D 燈光或更新日誌）頻繁刷新首頁與列表日期
  const lastmodOf = (rest, lang = "zh") => {
    const m = /^song\/([^/]+)\/$/.exec(rest);
    if (m) return songUpdated(m[1]);
    const tm = /^tour\/([^/]+)\/$/.exec(rest);
    if (tm) return TOUR_BY_ID.get(tm[1])?.updated || UPDATED;
    const vm = /^venue\/([^/]+)\/$/.exec(rest);
    if (vm) return VENUE_BY_ID.get(vm[1])?.updated || UPDATED;
    if (rest === "venue/") return VENUE_LIST_UPDATED;
    if (rest === "guide/") return guideUpdatedOf(lang);
    if (rest === "songs/") return songsUpdatedOf ? songsUpdatedOf(lang) : UPDATED;
    if (rest === "") return homeUpdatedOf ? homeUpdatedOf(lang) : UPDATED;
    return UPDATED;
  };
  const alts = rest => {
    const langs = indexableLangsForRest(rest, { SONG_BY_ID, isIndexable, VENUE_SETUP_BY_ID, isVenueIndexable });
    if (langs.length < 2) return "";
    const lines = langs.map(x => `    <xhtml:link rel="alternate" hreflang="${hreflang(x)}" href="${SITE}${x.dir}${rest}"/>`);
    if (langs.some(x => x.code === "zh")) lines.push(`    <xhtml:link rel="alternate" hreflang="x-default" href="${SITE}${rest}"/>`);
    return "\n" + lines.join("\n");
  };
  write(
    "sitemap.xml",
    `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">\n${LANGS.flatMap(L => urls.filter(rest => indexableLangsForRest(rest, { SONG_BY_ID, isIndexable, VENUE_SETUP_BY_ID, isVenueIndexable }).some(x => x.code === L.code)).map(
      rest => `  <url>\n    <loc>${SITE}${L.dir}${rest}</loc>\n    <lastmod>${lastmodOf(rest, L.code)}</lastmod>${alts(rest)}\n  </url>`
    )).join("\n")}\n</urlset>\n`
  );
}
