// 建置正式網站：複製檔案，並替每首歌做一頁 song/<id>/（有自己的標題、說明與分享資訊，Google 才收錄得到）；
// 歌詞拆成每首一個檔 lyrics/<id>.json，網頁打開哪首才載哪首
// 三種語言：中文在根目錄、英文在 en/、日文在 jp/；介面文字以中文原文當 key 查 i18n.js（英文版歌詞下面放羅馬拼音 song-romaji.json）
// 用法：node scripts/build.mjs [輸出資料夾，預設 dist]
// GitHub Actions 每次推到 main 都會跑這支，再發布到 GitHub Pages；平常改網站只要改 index.html、style.css、app.js、song-lyrics.js
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath, pathToFileURL } from "node:url";
import { createRequire } from "node:module";
import { createHash } from "node:crypto";
import { songLastmod } from "./song-lastmod.mjs";

const SITE = "https://ado.kuti.cc/";
// 站長的 Threads：結構化資料的 sameAs 和頁尾連結都用這個，讓 Google 知道網站和帳號是同一個來源
const THREADS = "https://www.threads.com/@kiut._no";
const INSTAGRAM = "https://www.instagram.com/ku.n3c/";
// Google Search Console 的 HTML 標記驗證碼（只放在中文首頁）；另外根目錄的 googlea6b361c7e6e7d11c.html 是 HTML 檔案驗證，兩個都不要刪
const GSC_VERIFY = "YLXviPdOfiLpoPdirdp39Tf7T0PrqSdDVMpdkZnxveg";
// Google Analytics 4 評估 ID（若有 ID 請替換成自己的 G-XXXXXXXXXX，留空 "" 則不載入 GA）
const GA_ID = "G-HF9BLBHBL4";

// 語言：dir 是網址前綴；hreflang 給搜尋引擎分辨語言；網址用 jp/，語言代碼照標準寫 ja
const LANGS = [
  { code: "zh", dir: "", html: "zh-Hant-TW", hreflang: "zh-Hant", og: "zh_TW", name: "Ado 應援指南" },
  { code: "en", dir: "en/", html: "en", hreflang: "en", og: "en_US", name: "Ado Fan Chant Guide" },
  { code: "ja", dir: "jp/", html: "ja", hreflang: "ja", og: "ja_JP", name: "Ado 応援ガイド" }
];

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const out = path.resolve(process.argv[2] || path.join(root, "dist"));
const read = f => fs.readFileSync(path.join(root, f), "utf8");
const hash = text => createHash("sha1").update(text).digest("hex").slice(0, 8);
const stage3dPath = path.join(root, "assets/stage3d.js");
const STAGE3DV = fs.existsSync(stage3dPath) ? hash(fs.readFileSync(stage3dPath)) : "";
const esbuildMod = await import("esbuild")
  .catch(() => import(pathToFileURL(path.join(root, "tools/stage3d/node_modules/esbuild/lib/main.js")).href))
  .catch(() => null);
const esbuild = esbuildMod?.transform ? esbuildMod : esbuildMod?.default?.transform ? esbuildMod.default : null;
const minifyJs = async code => (esbuild ? (await esbuild.transform(code, { loader: "js", minify: true, target: "es2020", legalComments: "none" })).code : code);
const minifyCss = async code => (esbuild ? (await esbuild.transform(code, { loader: "css", minify: true })).code : code);

function mustReplace(str, target, repl, label) {
  const fn = typeof repl === "function" ? repl : () => repl;
  if (typeof target === "string") {
    if (!str.includes(target)) throw new Error(`build.mjs 找不到模板標記：${label || target}`);
    return str.replace(target, fn);
  }
  if (!target.test(str)) throw new Error(`build.mjs 找不到模板標記：${label || target}`);
  return str.replace(target, fn);
}
// 分享預覽圖加上內容雜湊，換圖後 LINE／Facebook／X 會重新抓，不會一直顯示舊圖
const OG_IMG = `${SITE}assets/og.jpg?v=${createHash("sha1").update(fs.readFileSync(path.join(root, "assets/og.jpg"))).digest("hex").slice(0, 8)}`;
const FRONTEND_SCRIPTS = [
  "shared/render.js",
  "js/setlist.js",
  "js/penlight.js",
  "js/micro.js",
  "js/share-card.js",
  "js/paper.js",
  "app.js"
];
const frontendParts = FRONTEND_SCRIPTS.map(f => {
  const p = path.join(root, f);
  if (!fs.existsSync(p)) throw new Error(`build.mjs 找不到前端腳本：${f}`);
  return fs.readFileSync(p, "utf8");
});
const rawAppBundle = frontendParts.join("\n;\n");
const css = read("style.css"), songsText = read("songs.js"), karaokeSrc = read("karaoke-sources.js");
const require = createRequire(import.meta.url);
const renderModPath = path.join(root, "shared/render.js");
if (!fs.existsSync(renderModPath)) throw new Error("build.mjs 找不到共用模組：shared/render.js");
const {
  ACT_MAP, PENC, PEN_ORDER, TIER_LABEL, esc, fmt, isoDuration, isNote, isOffbeat,
  penOf: sharedPenOf, penDots: sharedPenDots, jaHTML, jaStaticHTML, songCueHighlights,
  relatedOf: sharedRelatedOf, songInlineSummary: sharedSongInlineSummary,
  mainAct, lineAct, paperTip, paperActsHTML, songIndexHTML
} = require(renderModPath);
const LYRICS = require(path.join(root, "song-lyrics.js"));
const LYRICS_LIVE = require(path.join(root, "song-lyrics-live.js"));
const { SONGS, UT, PEN, BEAT = {}, CLIMAX = {}, SERIES, PRACTICE = {} } = require(path.join(root, "songs.js"));
const { TOURS = [] } = fs.existsSync(path.join(root, "tours.js")) ? require(path.join(root, "tours.js")) : {};
// 演唱會新手攻略＆全曲手燈顏色總表（guide/）的三語文案；歌單與顏色由下面從 SONGS 算
const { GUIDE } = require(path.join(root, "guide-data.js"));

const relatedOf = (s, T) => sharedRelatedOf(s, SONGS, SERIES, T);
const songInlineSummary = (s, code, pen, tips, lines, T) => sharedSongInlineSummary(s, code, pen, tips, lines, T, namePart);
const penOf = (s, T = makeT("zh")) => sharedPenOf(s, PEN, T);

const I18N = require(path.join(root, "i18n.js"));
// 羅馬拼音：GitHub Actions 建置前用 tools/romaji/romaji.mjs 產生；沒有的話英文版歌詞下面就不放
const ROMAJI = fs.existsSync(path.join(root, "song-romaji.json")) ? JSON.parse(read("song-romaji.json")) : {};

// 翻譯：查不到的字記下來，建置最後列出來（畫面會先顯示中文）
const missing = { en: new Set(), ja: new Set() };
const makeT = code => (src, ...args) => {
  let v = src;
  if (code !== "zh") {
    const d = (I18N[code] || {})[src];
    if (d === undefined) missing[code].add(src); else v = d;
  }
  return v.replace(/\{(\d+)\}/g, (_, i) => args[i]);
};

// 統整歌曲資料結構（與 app.js 邏輯完全一致）
SONGS.forEach(s => {
  if (s.sug || (!s.free && (!s.tips || !s.tips.length))) s.hold = true;
  if (s.hold) { s.acts = []; s.tips = []; }
  s.ut = UT[s.id] ? `https://www.uta-net.com/song/${UT[s.id]}/` : `https://www.uta-net.com/artist/29298/`;
  s.acts = s.acts || [];
  s.tips = s.tips || [];
  s.dur = s.len ? s.len.split(":").reduce((a, b) => a * 60 + +b, 0) : 0;
});
SONGS.sort((a, b) => a.date.localeCompare(b.date)).forEach((s, i) => (s.no = i + 1));
// 只有已確認應援資料（有應援重點或確認為自由搖）且非未發行預留曲才納入索引與 sitemap；
// 尚在整理中（hold／sug）或未發行的預留頁（upcoming）仍保留站內可看，但標 noindex, follow，避免薄頁拉低整站品質
const isIndexableSong = s => !s.hold && !s.upcoming;
const INDEXABLE_SONGS = SONGS.filter(isIndexableSong);
const SONG_BY_ID = new Map(SONGS.map(s => [s.id, s]));
const TOUR_BY_ID = new Map(TOURS.map(t => [t.id, t]));
const hasLiveVideo = s => Boolean(s.liveVideo || (s.live && s.yt));
const hasLiveAudio = s => Boolean((s.lives && s.lives.length > 0) && !s.liveVideo && !s.live);
const hasLive = s => Boolean((s.lives && s.lives.length > 0) || s.liveVideo || s.live);
const LIVE_ALL_CNT = SONGS.filter(hasLive).length;
const LIVE_VID_CNT = SONGS.filter(hasLiveVideo).length;
const LIVE_AUD_CNT = SONGS.filter(hasLiveAudio).length;

const cut = (s, n) => (s.length > n ? s.slice(0, n - 1) + "…" : s);
const json = o => JSON.stringify(o).replace(/</g, "\\u003c");

// ── 搜尋結果上看到的文字：標題和描述直接寫出答案（手燈什麼色、哪裡要唱），像 Threads 貼文一樣「內容就是標題」 ──
// 中文：歌名以外大家會拿來搜的名字（中文譯名＋別名，例如〈うっせぇわ〉新聞多寫「煩死了」）
const otherNames = s => [...new Set([s.zh !== s.ja ? s.zh : "", ...(s.alias || [])].filter(Boolean))];
// 標題、描述用的第二個歌名：中文用台灣環球的官方中文曲名（沒有就用英文）；英文用英文名（沒有且原名非英數時改用羅馬拼音）；日文只放日文原名
const namePart = (s, code) => (
  code === "ja" ? ""
    : code === "en" ? (s.en && s.en !== s.ja ? s.en : (s.ro && s.ro !== s.ja ? s.ro : ""))
    : (s.zh && s.zh !== s.ja ? s.zh : (s.en && s.en !== s.ja ? s.en : ""))
);
// 歌曲頁標題：中文超過 32 字、英文超過 60 字（Google 大約顯示的長度）就只放日文歌名
function songTitle(s, code) {
  const n = namePart(s, code);
  if (code === "en") { const full = `Ado "${n || s.ja}"${n ? ` (${s.ja})` : ""} Fan Chant Guide`; return full.length <= 60 ? full : `Ado "${n || s.ja}" Fan Chant Guide`; }
  if (code === "ja") return `Ado「${s.ja}」ライブコール・応援ガイド`;
  const full = `Ado〈${s.ja}〉${n ? n + " " : ""}應援教學`;
  return full.length <= 32 ? full : `Ado〈${s.ja}〉應援教學`;
}
// 分頁標題（<title>）：歌名＋這首實際有的應援（只寫真的有的，標題才不會跟內容不符被 Google 改寫）
// 長度上限約等於搜尋結果顯示得完的寬度，太長就依序拿掉別名、再拿掉後半段
function songPageTitle(s, code) {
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
function songDesc(s, code, p, tips, T) {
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

// 每首一個歌詞檔（沒有歌詞的歌也放一個空的，網頁就不會讀到 404）；index.json 記每首的應援數量（有動作、不是「安靜聽」的行數）
// 有羅馬拼音的行多一個 ro，英文版歌詞下面顯示
const lyFiles = {}, lyIndex = {}, mvHashes = {}, liveHashes = {};
const withRo = (id, lines) => lines.map(l => (ROMAJI[id] && l.jp && ROMAJI[id][l.jp] ? { ...l, ro: ROMAJI[id][l.jp] } : l));
for (const s of SONGS) {
  const b = LYRICS.find(x => x.id === s.id), lines = withRo(s.id, (b && b.lyrics) || []);
  const text = JSON.stringify({ ...(b || { id: s.id }), lyrics: lines });
  lyFiles[`lyrics/${s.id}.json`] = text;
  mvHashes[s.id] = hash(text);
  if (lines.length) lyIndex[s.id] = lines.filter(l => (l.acts || []).some(a => a !== "listen")).length;
}
for (const b of LYRICS_LIVE) {
  const baseId = b.baseId || b.id.replace("-live", "");
  const lines = withRo(baseId, b.lyrics || []);
  const text = JSON.stringify({ ...b, lyrics: lines });
  lyFiles[`lyrics-live/${baseId}.json`] = text;
  liveHashes[baseId] = hash(text);
}
lyFiles["lyrics/index.json"] = JSON.stringify(lyIndex);

// 靜態卡拉OK快取拆成每首一個小檔（karaoke/<id>.json）並與歌詞雜湊一併寫入 lyrics/hashes.json
const karaokeHashes = {}, karaokeFiles = {};
const karaokeCachePath = path.join(root, "karaoke-cache.json");
if (fs.existsSync(karaokeCachePath)) {
  const kc = JSON.parse(fs.readFileSync(karaokeCachePath, "utf8"));
  if (kc && typeof kc === "object" && !Array.isArray(kc)) {
    for (const [id, entry] of Object.entries(kc)) {
      if (!entry || typeof entry !== "object" || Array.isArray(entry)) continue;
      const text = JSON.stringify(entry);
      karaokeFiles[`karaoke/${id}.json`] = text;
      karaokeHashes[id] = hash(text);
    }
  }
}
lyFiles["lyrics/hashes.json"] = JSON.stringify({ mv: mvHashes, live: liveHashes, karaoke: karaokeHashes });

// 版本字串：內容變了才換，瀏覽器才會抓新的（原始檔寫 ?v=dev）
const LYV = hash(Object.values(lyFiles).join("\n") + "\n" + Object.values(karaokeFiles).join("\n"));
const gaScript = GA_ID ? [
  `<!-- Google tag (gtag.js) -->`,
  `<script async src="https://www.googletagmanager.com/gtag/js?id=${GA_ID}"></script>`,
  `<script>`,
  `  window.dataLayer = window.dataLayer || [];`,
  `  function gtag(){dataLayer.push(arguments);}`,
  `  gtag('js', new Date());`,
  `  gtag('config', '${GA_ID}');`,
  `</script>`
].join("\n") : "";

// 頁尾版本號跟 CHANGELOG 最上面那版走，不用手動同步
const VERSION = (read("CHANGELOG.md").match(/^## (v\d+\.\d+\.\d+)/m) || [])[1];
if (!VERSION) throw new Error("CHANGELOG.md 找不到版本標題（## vX.Y.Z）");
// 最後更新日：CHANGELOG 最新一版的日期。頁尾看得到、結構化資料的 dateModified 和網站地圖的 lastmod 都用它，三邊一致
const UPDATED = (read("CHANGELOG.md").match(/^## v\d+\.\d+\.\d+ — (\d{4}-\d{2}-\d{2})/m) || [])[1] || new Date().toISOString().slice(0, 10);
// 每首歌頁的更新日：那首歌的資料或歌詞最後一次改動的日期（scripts/song-lastmod.mjs）；拿不到 git 歷史就全部用網站更新日
const SONG_DATES = songLastmod(root, SONGS.map(s => s.id));
if (!SONG_DATES) console.warn("拿不到 git 歷史（淺層 clone？），歌曲頁的 lastmod 改用網站更新日 " + UPDATED);
const songUpdated = id => (SONG_DATES && SONG_DATES[id]) || UPDATED;
// 攻略頁的更新日：文案的更新日和表上任何一首歌最後改動的日期，取最新的
const GUIDE_UPDATED = [GUIDE.updated, ...INDEXABLE_SONGS.map(s => songUpdated(s.id))].filter(Boolean).sort().pop();
// Ado 本人：維基百科與 Wikidata 讓搜尋引擎、AI 確定是哪一位 Ado（同名的人很多）
const ADO = {
  "@type": "MusicGroup",
  "@id": `${SITE}#ado`,
  "name": "Ado",
  "url": "https://www.universal-music.co.jp/ado/",
  "sameAs": [
    "https://www.wikidata.org/wiki/Q104012678",
    "https://en.wikipedia.org/wiki/Ado_(singer)",
    "https://ja.wikipedia.org/wiki/Ado_(%E6%AD%8C%E6%89%8B)",
    "https://www.youtube.com/@Ado1024",
    "https://x.com/ado1024imokenp",
    "https://www.instagram.com/ado1024sweetadream/",
    "https://open.spotify.com/artist/6mEQK9m2krja6X1cfsAjfl"
  ]
};
const [cssOut, songsOut, appOut, karaokeSrcOut] = await Promise.all([
  minifyCss(css),
  minifyJs(songsText),
  minifyJs(rawAppBundle),
  minifyJs(karaokeSrc)
]);

// 新手須知／巡演頁不載主站腳本，全站微互動（js/micro.js）壓縮後直接內嵌
const microInline = (await minifyJs(read("js/micro.js"))).replace(/<\/script/gi, "<\\/script");

// 回報表單（跟 app.js 的 REPORT.form 同一份）：3D 場館頁的座位心得投稿也走這裡
const REPORT_FORM = "https://docs.google.com/forms/d/e/1FAIpQLSd7f7-x0jHfDrObA4cD7D6HiAyZ2CN2BOiP1gTIffZYKW3XPg/viewform";
// 3D 場館頁（venue/<id>/，規劃見 docs/venue3d-plan.md）：場館（venues/）＋舞台製作（productions/）＋文案（shared/venue-copy.js）
// 頁面腳本（js/venue-page.js）連同場館計算和資料壓縮後內嵌，沒有 3D 也能用；3D 是 assets/venue3d.js（原始碼在 tools/stage3d/venue3d/），有 WebGL 才載
const VENUE = require(path.join(root, "shared/venue.js"));
const VENUE_COPY = require(path.join(root, "shared/venue-copy.js"));
const jsIn = dir => (fs.existsSync(path.join(root, dir)) ? fs.readdirSync(path.join(root, dir)).filter(f => f.endsWith(".js")).sort().map(f => `${dir}/${f}`) : []);
const VENUE_SRC = jsIn("venues"), PROD_SRC = jsIn("productions");
const VENUES = VENUE_SRC.map(f => require(path.join(root, f)));
const PRODUCTIONS = Object.fromEntries(PROD_SRC.map(f => require(path.join(root, f))).map(p => [p.id, p]));
const venue3dPath = path.join(root, "assets/venue3d.js");
// 全螢幕版面的場館：整頁就是場館畫面，按鈕、選單浮在上面（不套主站頂欄、頁尾、常見問題）；先做有明，看過再換其他場館
const VENUE_FULL = new Set(["ariake-arena"]);
const VENUE3DV = fs.existsSync(venue3dPath) ? hash(fs.readFileSync(venue3dPath)) : "";
const venueInline = (await minifyJs(["shared/venue.js", "shared/show.js", "js/share-card.js", ...VENUE_SRC, ...PROD_SRC, "js/venue-page.js"].map(read).join("\n;\n"))).replace(/<\/script/gi, "<\\/script");
// 場館用哪一個舞台製作：場次有 venue3d 指到這個場館的巡演（主打巡演優先）
// 3D 場館的分享預覽圖（scripts/venue-og.mjs 產生）：assets/venue-og/<場館>/<區小寫>.jpg、總覽是 index.jpg；沒有圖回傳 null
const venueOg = (vid, name) => {
  const f = path.join(root, "assets/venue-og", vid, `${name}.jpg`);
  return fs.existsSync(f) ? `${SITE}assets/venue-og/${vid}/${name}.jpg?v=${hash(fs.readFileSync(f))}` : null;
};
const venueTour = v => [...TOURS].sort((a, b) => (b.active ? 1 : 0) - (a.active ? 1 : 0)).find(t => (t.shows || []).some(sh => sh.venue3d === v.id));

let src = read("index.html");
src = mustReplace(src, /<span class="build">[^<]*<\/span>/, () => `<span class="build">${VERSION} · <time datetime="${UPDATED}">${UPDATED}</time></span>`, "index.html span.build");
src = mustReplace(src, /style\.css\?v=[^"]*/, () => `style.css?v=${hash(cssOut)}`, "index.html style.css?v=");
src = mustReplace(src, "songs.js?v=dev", () => `songs.js?v=${hash(songsOut)}`, "index.html songs.js?v=dev");
src = mustReplace(src, "karaoke-sources.js?v=dev", () => `karaoke-sources.js?v=${hash(karaokeSrcOut)}`, "index.html karaoke-sources.js?v=dev");
src = mustReplace(
  src,
  /<!--\s*build:app-scripts:start\s*-->[\s\S]*?<!--\s*build:app-scripts:end\s*-->/,
  () => `<script defer src="app.js?v=${hash(appOut)}"></script>`,
  "index.html build:app-scripts"
);
src = mustReplace(src, '<html lang="zh-Hant-TW">', `<html lang="zh-Hant-TW" data-lyrics="${LYV}"${STAGE3DV ? ` data-stage3d="${STAGE3DV}"` : ""}>`, 'index.html <html lang="zh-Hant-TW">');

// 每種語言的字典另存一個小檔，英文版只載英文、日文版只載日文；只保留執行期（app.js、共用模組與歌曲／歌詞資料）會用到的 key
const runtimeKeySet = new Set([
  "歌ネット ↗", "在 YouTube 開啟 ↗", "尚未公開", "預留曲目", "尚無 MV", "即將發行", "合作",
  ...Object.values(TIER_LABEL),
  ...Object.values(PENC).map(([name]) => name),
  "彩色",
  ...Object.values(ACT_MAP).flatMap(a => [a.name, a.how]),
  "{0} 首", "；", "、",
  "應援時間軸重點", "整首歌共 {0} 句標記應援，以下整理主要段落與時間點：", "其餘還有 {0} 處應援段落，播放上方 MV 可跟著同步歌詞完整練習。",
  "網站已更新到最新版", "重新整理"
]);
for (const s of SONGS) {
  for (const t of (s.tips || [])) runtimeKeySet.add(t);
  if (s.tie) runtimeKeySet.add(s.tie);
  if (s.album) runtimeKeySet.add(s.album);
}
for (const g of (SERIES || [])) runtimeKeySet.add(g.name);
for (const b of [...LYRICS, ...LYRICS_LIVE]) {
  for (const l of (b.lyrics || [])) {
    if (l.call) runtimeKeySet.add(l.call);
    const jp = (l.jp || "").trim();
    if (isNote(jp)) runtimeKeySet.add(jp);
  }
}
const isRuntimeKey = k => {
  if (runtimeKeySet.has(k)) return true;
  const escKey = JSON.stringify(k).slice(1, -1);
  return rawAppBundle.includes(k) || rawAppBundle.includes(escKey)
    || karaokeSrc.includes(k) || karaokeSrc.includes(escKey)
    || songsText.includes(k) || songsText.includes(escKey);
};
const i18nFiles = Object.fromEntries(await Promise.all(
  ["en", "ja"].map(async code => {
    const dict = I18N[code] || {};
    const pruned = Object.fromEntries(Object.entries(dict).filter(([k]) => isRuntimeKey(k)));
    return [code, await minifyJs(`window.ADO_I18N = ${JSON.stringify({ [code]: pruned })};\n`)];
  })
));

// ── 版型翻譯：把 index.html 裡的中文換成目前語言（歌曲內容是之後才填進去的，不會被換到） ──
// 1. 字典裡含 HTML 的 key（一句話中間夾著標籤，例如「從<span>〈唱〉</span>開始練」）整段換
// 2. 標籤之間的文字、aria-label／title／placeholder／alt／content 屬性逐一查字典
const hasCJK = t => /[぀-ヿ一-鿿]/.test(t);
function translateTemplate(html, L, T) {
  if (L.code === "zh") return html;
  const dict = I18N[L.code] || {};
  for (const k of Object.keys(dict).filter(k => k.includes("<")).sort((a, b) => b.length - a.length)) html = html.split(k).join(dict[k]);
  // 已經是譯文的（上面整段換掉的、或日文版裡本來就是日文的字）不用再查
  const done = new Set(Object.values(dict).flatMap(v => v.split(/<[^>]+>/).map(x => x.trim())).filter(Boolean));
  const tr = text => {
    const t = text.trim();
    if (!t || !hasCJK(t) || (!(t in dict) && done.has(t))) return text;
    return text.replace(t, T(t));
  };
  html = html.replace(/(<script[\s\S]*?<\/script>|<style[\s\S]*?<\/style>|<!--[\s\S]*?-->)|>([^<>]+)(?=<)/g, (m, skip, text) => (skip ? skip : ">" + tr(text)));
  html = html.replace(/(\s(?:aria-label|title|placeholder|alt|content)=")([^"]*)(")/g, (m, a, v, b) => a + (hasCJK(v) ? esc(T(v.replace(/&amp;/g, "&").replace(/&quot;/g, '"'))) : v) + b);
  return html;
}

// 英文、日文版在子資料夾：共用的 CSS、JS、圖示往上一層找；<html> 標上語言
const NAV_COPY = {
  zh: { label: "站內導覽", home: "首頁", songs: "歌曲練習", guide: "新手須知", tour: "2027 巡迴" },
  en: { label: "Site navigation", home: "Home", songs: "Songs", guide: "Guide", tour: "2027 Tour" },
  ja: { label: "サイト内ナビ", home: "トップ", songs: "曲で練習", guide: "初心者ガイド", tour: "2027ツアー" }
};
// 首頁模板（index.html）的 #home 裡有三種頁面的區塊：首頁 /、歌曲練習 songs/、歌曲頁 song/<id>/ 各自剝掉用不到的。
// 每塊以那段的中文註解開頭、六格縮排的 </section> 結尾（裡面巢狀的 section 縮排更深，不會誤配）
const SECTION_RE = {
  hero: /[ \t]*<!-- 主視覺：[\s\S]*?\n {6}<\/section>\n+/,
  homeLinks: /[ \t]*<!-- 首頁入口卡[\s\S]*?<section class="home-links" id="homeLinks"[^>]*><\/section>\n+/,
  homeNotes: /[ \t]*<!-- 新手須知重點[\s\S]*?<section class="home-notes" id="homeNotes"[^>]*><\/section>\n+/,
  songsHero: /[ \t]*<!-- 歌曲練習頁主視覺[\s\S]*?\n {6}<\/section>\n+/,
  latest: /[ \t]*<!-- 書架：最近幾首[\s\S]*?\n {6}<\/section>\n+/,
  songs: /[ \t]*<!-- 全部歌曲：[\s\S]*?\n {6}<\/section>\n+/,
  songIndex: /[ \t]*<!-- 曲目索引[\s\S]*?\n {6}<\/section>\n+/,
  homeGuide: /[ \t]*<!-- 應援練習說明[\s\S]*?\n {6}<\/section>\n+/,
  faq: /[ \t]*<!-- 常見問題 -->[\s\S]*?\n {6}<\/section>\n+/
};
const stripSections = (html, keys, label) => keys.reduce((h, k) => mustReplace(h, SECTION_RE[k], "", `${label} strip #${k}`), html);
// <html data-page>：app.js 靠它分首頁（home）和歌曲練習頁（songs）
const markPage = (html, kind) => mustReplace(html, /<html lang="([^"]+)" /, (m, lang) => `<html lang="${lang}" data-page="${kind}" `, `page data-page=${kind}`);

function renderBarNav(L, rest) {
  const n = NAV_COPY[L.code] || NAV_COPY.zh;
  const activeTour = TOURS.find(t => t.active) || TOURS[0];
  const cur = rest === "" ? "home" : rest === "songs/" || rest.startsWith("song/") ? "songs" : rest === "guide/" ? "guide" : rest.startsWith("tour/") ? "tour" : "";
  const items = [
    ["home", "./", n.home],
    ["songs", "songs/", n.songs],
    ["guide", "guide/", n.guide],
    ...(activeTour ? [["tour", `tour/${activeTour.id}/`, n.tour]] : [])
  ];
  return `<nav class="bar-nav" aria-label="${esc(n.label)}">${items.map(([k, href, text]) => `<a class="bar-nav-link" href="${href}" data-nav="${k}"${cur === k ? ' aria-current="page"' : ""}>${esc(text)}</a>`).join("")}</nav>`;
}
function langTemplate(L, T) {
  const up = L.dir ? "../" : "";
  const preSrc = mustReplace(src, /<!--\s*build:nav:start\s*-->[\s\S]*?<!--\s*build:nav:end\s*-->/, "<!-- build:nav -->", "src build:nav");
  let html = translateTemplate(preSrc, L, T);
  html = mustReplace(
    html,
    /[ \t]*<!--\s*fonts:tw:start\s*-->\r?\n?([\s\S]*?)[ \t]*<!--\s*fonts:tw:end\s*-->\r?\n?/,
    (_, inner) => (L.code === "zh" ? inner : ""),
    "langTemplate fonts:tw"
  );
  html = mustReplace(html, '<html lang="zh-Hant-TW" ', `<html lang="${L.html}" data-lang="${L.code}"${up ? ` data-root="${up}"` : ""} `, "langTemplate <html");
  html = mustReplace(html, "<!-- build:i18n -->", L.code === "zh" ? "" : `<script defer src="${up}i18n/${L.code}.js?v=${hash(i18nFiles[L.code])}"></script>`, "langTemplate build:i18n");
  // 頂欄的站名：英文用短名，手機上放得下
  const SHORT = { en: "Ado Chant Guide" };
  if (SHORT[L.code]) html = mustReplace(html, /(<span class="mark-name">)[^<]*(<\/span>)/, (m, a, b) => `${a}${SHORT[L.code]}${b}`, "langTemplate mark-name");
  if (up) html = html.replace(/(\s(?:href|src)=")((?:favicon\.ico|assets\/|style\.css|songs\.js|karaoke-sources\.js|app\.js)[^"]*")/g, `$1${up}$2`);
  return html;
}

// hreflang：每一頁都列出三種語言的網址，中文當預設
const altLinks = rest => [
  ...LANGS.map(x => `<link rel="alternate" hreflang="${x.hreflang}" href="${SITE}${x.dir}${rest}">`),
  `<link rel="alternate" hreflang="x-default" href="${SITE}${rest}">`
].join("\n");
// 語言切換的連結：這一頁的三種語言版本（相對於這個語言的根目錄）
function langLinks(html, L, rest) {
  return html.replace(/<a ([^>]*)data-lang-link="(\w+)"([^>]*) href="[^"]*"([^>]*)>/g, (m, a, code, b, c) => {
    const here = code === L.code, x = LANGS.find(y => y.code === code);
    const href = (here ? "" : (L.dir ? "../" : "") + x.dir) + rest || "./";
    let attrs = `${a}data-lang-link="${code}"${b} href="${href}"${c}`;
    if (/aria-checked=/.test(attrs)) attrs = attrs.replace(/aria-checked="[^"]*"/, `aria-checked="${here}"`);
    else attrs = attrs.replace(/\s*aria-current="[^"]*"/, "") + (here ? ' aria-current="true"' : "");
    return `<a ${attrs}>`;
  });
}

function page(tpl, L, T, { rest, title, desc, ld, base, song, robots, og, extra = "" }) {
  const url = SITE + L.dir + rest;
  // og：頁面自己的預覽圖 { img, alt }（1200×630），例如 3D 場館頁
  const ogImg = og ? og.img : song && song.yt ? `https://i.ytimg.com/vi/${song.yt}/hqdefault.jpg` : OG_IMG;
  const ogW = !og && song && song.yt ? 480 : 1200;
  const ogH = !og && song && song.yt ? 360 : 630;
  const ogAlt = og ? og.alt : song ? title : T("Ado 應援指南：看 MV，跟著同步歌詞先把應援練熟");
  const seoBlock = [
    `<link rel="canonical" href="${url}">`,
    altLinks(rest),
    `<meta property="og:url" content="${url}">`,
    `<meta property="og:site_name" content="${L.name}">`,
    `<meta property="og:locale" content="${L.og}">`,
    ...LANGS.filter(x => x !== L).map(x => `<meta property="og:locale:alternate" content="${x.og}">`),
    `<meta property="og:image" content="${ogImg}">`,
    `<meta property="og:image:alt" content="${esc(ogAlt)}">`,
    `<meta property="og:image:width" content="${ogW}">`,
    `<meta property="og:image:height" content="${ogH}">`,
    `<meta name="twitter:card" content="summary_large_image">`,
    `<meta name="twitter:title" content="${esc(title)}">`,
    `<meta name="twitter:description" content="${esc(desc)}">`,
    `<meta name="twitter:image" content="${ogImg}">`,
    `<script type="application/ld+json">${json(ld)}</script>`,
    gaScript,
    extra
  ].filter(Boolean).join("\n");
  let html = tpl;
  html = mustReplace(html, /<title>[^<]*<\/title>/, () => `<title>${esc(title)}</title>`, "page <title>");
  html = mustReplace(html, /<meta name="description" content="[^"]*">/, () => `<meta name="description" content="${esc(desc)}">`, "page meta description");
  if (robots) html = mustReplace(html, /<meta name="robots" content="[^"]*">/, () => `<meta name="robots" content="${robots}">`, "page meta robots");
  html = mustReplace(html, /<meta property="og:title" content="[^"]*">/, () => `<meta property="og:title" content="${esc(title)}">`, "page og:title");
  html = mustReplace(html, /<meta property="og:description" content="[^"]*">/, () => `<meta property="og:description" content="${esc(desc)}">`, "page og:description");
  html = mustReplace(html, /<meta property="og:type" content="[^"]*">/, () => `<meta property="og:type" content="${song ? "music.song" : "website"}">`, "page og:type");
  html = mustReplace(html, /<!-- build:seo[^>]*-->/, () => seoBlock, "page build:seo");
  html = mustReplace(html, "<!-- build:nav -->", () => renderBarNav(L, rest), "page build:nav");
  if (base) html = mustReplace(html, '<meta charset="utf-8">', `<meta charset="utf-8">\n<base href="${base}">`, "page <meta charset>");
  if (song) html = mustReplace(html, /<html lang="([^"]+)" /, (m, lang) => `<html lang="${lang}" data-song="${song.id}" `, "page data-song");
  return langLinks(html, L, rest);
}

const write = (rel, text) => {
  const f = path.join(out, rel);
  fs.mkdirSync(path.dirname(f), { recursive: true });
  fs.writeFileSync(f, text);
};
fs.rmSync(out, { recursive: true, force: true });

const FREQ_1 = (PRACTICE[1] || []).map(id => SONGS.find(s => s.id === id)).filter(Boolean);
const FREQ_2 = (PRACTICE[2] || []).map(id => SONGS.find(s => s.id === id)).filter(Boolean);
const FREQ_3 = (PRACTICE[3] || []).map(id => SONGS.find(s => s.id === id)).filter(Boolean);
const STARTERS = FREQ_1;
const FREQ_ALL_CNT = FREQ_1.length + FREQ_2.length + FREQ_3.length;
const LATEST = SONGS.filter(s => !s.upcoming).sort((a, b) => (b.date || "").localeCompare(a.date || "") || a.no - b.no).slice(0, 6);
const urls = ["", "songs/"];

const rootManifest = JSON.parse(read("manifest.webmanifest"));
const MANIFEST_COPY = {
  en: {
    name: "Ado Fan Chant Guide",
    short_name: "Ado Chant Guide",
    description: "Unofficial fan-made Ado concert chant guide: watch MVs with synced lyrics to practice claps, sing-alongs, penlight colors, and calls."
  },
  ja: {
    name: "Ado 応援ガイド",
    short_name: "Ado 応援ガイド",
    description: "ファン制作の非公式 Ado ライブ応援ガイド：公式MVと同期歌詞で手拍子・合唱・ペンライト色・コールを予習できます。"
  }
};

// ── 每種語言產生首頁＋每首歌的獨立頁 ──
function renderLang(L) {
  const T = makeT(L.code);
  const GC = GUIDE.copy[L.code];
  const arrowIco = `<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M9.5 6l6 6-6 6"/></svg>`;
  // 頁尾「網站」那組加一條攻略頁連結（首頁、歌曲頁、巡演頁、攻略頁都有）；文字放 guide-data.js，不進執行期字典
  const tpl = mustReplace(langTemplate(L, T), '<button type="button" id="logBtn"', () => `<a href="guide/">${esc(GC.linkFoot)}</a>\n            <button type="button" id="logBtn"`, "footer guide link");
  const thumbHtml = (s, w, h, lazy) => s.yt
    ? `<img class="thumb" src="https://i.ytimg.com/vi/${s.yt}/mqdefault.jpg" alt="" width="${w}" height="${h}" decoding="async"${lazy ? ' loading="lazy"' : ""}>`
    : `<span class="thumb thumb-ph" aria-hidden="true" data-ch="${esc([...s.ja][0] || "")}"><span>${esc(s.upcoming ? T("預留曲目") : T("尚無 MV"))}</span></span>`;
  const icon = a => `<svg class="a-${a}" role="img" aria-label="${esc(T(ACT_MAP[a]?.name || a))}"><use href="#${ACT_MAP[a]?.icon || "i-sing"}"/></svg>`;
  const penDots = s => sharedPenDots(s, PEN, T);
  const subOf = s => [namePart(s, L.code), s.cover ? T("翻唱") : (s.collab ? T("合作") : ""), s.upcoming ? T("即將發行") : ""].filter(Boolean).join("・");
  const actIcons = s => s.acts.filter(a => a !== "listen").map(icon).join("");
  const tipsOf = s => (s.hold || s.sug ? [] : s.tips || []).map(t => T(t));

  // ── 首頁（靜態預渲染歌曲清單，讓搜尋引擎與 AI 爬蟲能直接索引所有內部連結） ──
  const usedActs = new Set(SONGS.flatMap(s => s.acts.filter(a => a !== "listen")));
  const homeLegendHtml = Object.keys(ACT_MAP).filter(a => usedActs.has(a)).map(a => `<span class="a-${a}">${icon(a)}${T(ACT_MAP[a].name)}</span>`).join("");
  const ORIGINAL_SONGS = SONGS.filter(s => !s.cover && !s.collab);
  // 全部歌曲的封面格（跟 app.js 的 rowHtml 同一個樣子）：先預渲染原創曲前 24 首，每年第一首標年份
  const tileGlow = s => {
    const p = sharedPenOf(s, PEN, T);
    if (p.none) return "";
    const k = p.keys.find(x => x !== "彩" && PENC[x]);
    return k ? PENC[k][1] : (p.keys.includes("彩") ? "#a374ff" : "");
  };
  const tileHtml = (s, year) => {
    const glow = tileGlow(s);
    const cover = s.yt ? `<img class="thumb" src="https://i.ytimg.com/vi/${s.yt}/hqdefault.jpg" alt="" width="480" height="360" decoding="async" loading="lazy">` : thumbHtml(s, 480, 360, true);
    const live = s.liveVideo || (s.live && s.yt) ? `<span class="live-tag is-video">${T("Live 影片")}</span>` : "";
    const tags = `${year ? `<span class="tile-year">${year}</span>` : ""}${live}`;
    const acts = `${actIcons(s)}${s.free ? `<span class="free">${T("自由搖")}</span>` : ""}`;
    return `<li class="tile"${glow ? ` style="--glow:${glow}"` : ""}><a class="tile-a" href="song/${s.id}/" data-id="${s.id}"><span class="tile-text"><span class="ja" lang="ja">${esc(s.ja)}</span><span class="sub"><span class="zh">${esc(subOf(s))}</span>${penDots(s)}</span></span><span class="cover">${cover}${tags ? `<span class="cover-tags">${tags}</span>` : ""}${acts ? `<span class="acts">${acts}</span>` : ""}<span class="cover-play" aria-hidden="true"><svg viewBox="0 0 24 24"><path d="M8 5.2v13.6L19 12z"/></svg></span></span></a></li>`;
  };
  let prevYear = "";
  const homeSongListHtml = ORIGINAL_SONGS.slice(0, 24).map(s => {
    const y = (s.date || "").slice(0, 4), year = y && y !== prevYear ? y : "";
    if (y) prevYear = y;
    return tileHtml(s, year);
  }).join("");
  const homeSongIndexHtml = songIndexHTML(SONGS, T);
  const shelfHtml = (list, lazy = false) => list.map(s => `<li><a class="card" href="song/${s.id}/" data-id="${s.id}">${thumbHtml(s, 320, 180, lazy)}<span class="card-text">${s.date ? `<span class="card-date">${esc(s.date.replace(/-/g, "."))}</span>` : ""}<span class="card-ja" lang="ja">${esc(s.ja)}</span><span class="card-sub"><span>${esc(subOf(s))}</span><span class="acts">${actIcons(s)}</span></span></span></a></li>`).join("");
  // 歌曲練習頁主視覺：推薦練習 9 首（底下那排小縮圖＝歌單連結，滑過或聚焦會把那首轉到正中間）＋正中間那首的說明，先預渲染第一首
  const PAPER = STARTERS.filter(s => s.yt);
  const paperPicksHtml = PAPER.map((s, i) => `<li><a class="sh-pick" href="song/${s.id}/" data-id="${s.id}"${i ? "" : ' aria-current="true"'}><span class="card-text"><span class="card-ja" lang="ja">${esc(s.ja)}</span></span></a></li>`).join("");
  const homeLatestShelfHtml = shelfHtml(LATEST, true);

  // 常見問題：結構化資料直接讀這個語言畫面上的文字，兩邊一致
  const FAQ = [...tpl.matchAll(/<div class="faq-item">\s*<h3 class="faq-q">([\s\S]*?)<\/h3>[\s\S]*?<p>([\s\S]*?)<\/p>/g)]
    .map(m => m.slice(1).map(t => t.replace(/<br\s*\/?>/g, " ").replace(/<[^>]+>/g, "").replace(/&amp;/g, "&").replace(/\s+/g, " ").trim()));
  if (!FAQ.length) throw new Error("index.html 找不到常見問題（div.faq-item 裡的 h3.faq-q 和回答）");
  const home = SITE + L.dir;
  const COPY = {
    zh: {
      title: `Ado 應援指南｜演唱會手燈顏色、大合唱與拍手教學（${SONGS.length} 首）`,
      desc: `第一次去 Ado 演唱會也不慌：${SONGS.length} 首歌各有一頁，跟著官方 MV 和日中同步歌詞，哪裡拍手、哪裡大合唱、哪裡喊「Hey!」、手燈切什麼顏色都標好了。非官方粉絲製作，不照任何場次歌單，不暴雷。`,
      site: `非官方粉絲製作的 Ado 演唱會應援指南：收錄 ${SONGS.length} 首歌曲教學，看著 MV 跟同步歌詞，練哪裡拍手、哪裡大合唱、哪裡喊聲，還有每首手燈推薦顏色與藍牙手燈連動。`,
      list: "Ado 演唱會歌曲應援清單", listDesc: `Ado ${INDEXABLE_SONGS.length} 首歌曲的演唱會應援教學與同步歌詞`,
      songsTitle: `歌曲練習：Ado 全部 ${SONGS.length} 首應援教學｜Ado 應援指南`,
      songsDesc: `Ado ${SONGS.length} 首歌的應援練習清單：推薦先練的 9 首、最新歌曲，還能依原創、合作、翻唱、現場版、常唱精選篩選，存成自己的待練清單。`
    },
    en: {
      title: `Ado Fan Chant Guide | Lightstick Colors & Chants (${SONGS.length} Songs)`,
      // Google 摘要大約 155 字元：只留「每首一頁、MV＋同步歌詞、拍手合唱喊聲與手燈色」這幾個重點
      desc: `Ado concert chant guide for ${SONGS.length} songs: official MVs with synced lyrics and romaji show where to clap, sing along, shout "Hey!" and which penlight to use.`,
      site: `An unofficial fan-made guide to Ado concert chants: ${SONGS.length} songs with synced lyrics, romaji, sing-along parts, clap and call cues, and penlight / lightstick colors.`,
      list: "Ado concert chant guide by song", listDesc: `Chant guides and synced lyrics for ${INDEXABLE_SONGS.length} Ado songs`,
      songsTitle: `All ${SONGS.length} Ado Songs to Practice | Ado Fan Chant Guide`,
      songsDesc: `Practice chants for ${SONGS.length} Ado songs: 9 starter picks, the latest releases, and filters for originals, collabs, covers, live versions and setlist regulars. Save your own practice list.`
    },
    ja: {
      title: `Ado 応援ガイド｜ライブのペンライト色・コール・合唱（全${SONGS.length}曲）`,
      desc: `初めてのAdoライブでも大丈夫。${SONGS.length}曲それぞれに専用ページ、公式MVと同期歌詞で、手拍子・合唱・「Hey!」コールの場所とペンライトの色をチェックできます。ファンによる非公式サイト、セトリのネタバレなし。`,
      site: `ファンが作った非公式のAdoライブ応援ガイド。${SONGS.length}曲の同期歌詞、合唱パート、手拍子・コールのタイミング、ペンライト色をまとめています。`,
      list: "Ado ライブ応援ガイド 曲一覧", listDesc: `Adoの${INDEXABLE_SONGS.length}曲の応援ガイドと同期歌詞`,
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
        "inLanguage": L.html,
        "description": COPY.site,
        "publisher": { "@id": `${SITE}#author` },
        "dateModified": UPDATED,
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
  homeHtml = stripSections(homeHtml, ["songsHero", "latest", "songs", "songIndex", "homeGuide"], "home");
  homeHtml = markPage(homeHtml, "home");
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
      return `<span class="hl-card${a >= 2 ? " is-far" : ""}" style="${vars}"><img src="https://i.ytimg.com/vi/${s.yt}/mqdefault.jpg" alt="" width="320" height="180" decoding="async" loading="lazy"></span>`;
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
    let tourLi = "";
    if (homeTour) {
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
        <ul class="home-links-grid${homeTour ? "" : " no-tour"}">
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
  // 新手須知：標題在上，底下是不規則格子——
  //   兩條禁令是「禁止」標誌卡（上緣一條警示膠帶、大大的禁止符號，跟主視覺一樣有紅藍錯位殘影），各佔半列；
  //   其他三條規定各一張圖示卡（手燈那張用會換色的手燈）；整張卡都能點（標題連結撐滿卡片），連到新手須知頁那一條，滑過時圖示各有動畫；
  //   最後一張是演唱會門票：左邊票根（ADMIT ONE、條碼、下一場日期），右邊行前注意事項勾選清單；全部勾完票根蓋上「READY!」章。
  //   勾選記在這台裝置，跟新手須知頁的出發檢查清單共用（localStorage guide-check）。**字** 顯示成紅字
  {
    const rich = str => esc(str).replace(/\*\*(.+?)\*\*/g, '<strong class="guide-hot">$1</strong>');
    const svg = d => `<svg viewBox="0 0 24 24" aria-hidden="true">${d}</svg>`;
    const checkIco = svg('<path d="M5 12.5l4.5 4.5L19 7.5"/>');
    const penKeys = PEN_ORDER.filter(k => PENC[k] && k !== "彩");
    const stick = `<span class="hl-lamp-stick hn-stick" style="${penKeys.map((k, i) => `--c${i}:${PENC[k][1]}`).join(";")}"><i></i></span>`;
    // 每條規定的裝飾：英文小標＋圖示（只是裝飾，讀屏跳過；沒列到的規定用 i 圖示）
    const ART = {
      "rule-photo": ["NO PHOTOS · NO REC", svg('<path d="M3.5 8.5h3.2l1.8-2.8h7l1.8 2.8h3.2v10.3H3.5z"/><circle cx="12" cy="13.2" r="3.4"/>')],
      "rule-binoculars": ["NO BINOCULARS", svg('<circle cx="6.8" cy="15.6" r="3.6"/><circle cx="17.2" cy="15.6" r="3.6"/><path d="M4 13.2l2.2-7.4h3.4v9.6M20 13.2l-2.2-7.4h-3.4v9.6M9.6 10.4h4.8"/>')],
      "rule-penlight": ["PENLIGHT", ""],
      "rule-dresscode": ["DRESS CODE", svg('<path d="M8.6 4.2L4 6.8l1.9 4 2.1-1V20h8V9.8l2.1 1 1.9-4-4.6-2.6c-.6 1.6-1.9 2.5-3.4 2.5s-2.8-.9-3.4-2.5z"/>')],
      "rule-etiquette": ["CHEER", svg('<rect x="9" y="3" width="6" height="11" rx="3"/><path d="M5.5 11a6.5 6.5 0 0 0 13 0M12 17.5V21M8.5 21h7"/>')]
    };
    const info = svg('<circle cx="12" cy="12" r="9"/><path d="M12 11v5.5M12 7.6v.2"/>');
    // 首頁用短版文案（guide-data 的 homeRules／homeChecks），沒寫的沿用完整版
    const ruleHtml = r0 => {
      const r = { ...r0, ...((GC.homeRules || {})[r0.id] || {}) };
      const [kicker, ico] = ART[r.id] || ["", info];
      const art = r.id === "rule-penlight" ? stick : r.warn ? `<span class="hn-sign">${ico}</span>` : `<span class="hn-ico">${ico}</span>`;
      return `<li class="home-note${r.warn ? " is-warn" : ""}" data-rule="${r.id}">
            <span class="hn-art" aria-hidden="true">${art}</span>
            ${kicker ? `<p class="hn-kicker" aria-hidden="true">${kicker}</p>` : ""}
            <h3><a href="guide/#${r.id}">${rich(r.title)}</a></h3>
            <p class="hn-body">${rich(r.body)}</p>${(r.points || []).length ? `
            <ul class="home-note-extra">${r.points.map(x => `<li>${rich(x)}</li>`).join("")}</ul>` : ""}
          </li>`;
    };
    // 票根上的日期：進行中巡演的下一場（都演完就最後一場；沒有巡演就不寫）
    const tourNow = TOURS.find(t => t.active && t.copy && t.copy[L.code]);
    const todayIso = new Date().toISOString().slice(0, 10);
    const showDates = tourNow ? (tourNow.shows || []).map(sh => sh.date).filter(Boolean).sort() : [];
    const nextDate = showDates.find(d => d >= todayIso) || showDates[showDates.length - 1] || "";
    const prepHtml = `<li class="home-note is-prep">
            <div class="hn-stub" aria-hidden="true">
              <span class="hn-admit">ADMIT ONE</span>
              <b class="hn-stub-t">PRE-SHOW<br>CHECK</b>
              <span class="hn-code"></span>
              <span class="hn-serial">${nextDate ? `No. ${nextDate.replace(/-/g, ".")}` : "No. 0001"}</span>
              <span class="hn-stamp">READY!</span>
            </div>
            <div class="hn-ticket">
              <h3><a href="guide/#check">${esc(GC.homePrep)}</a></h3>
              <p class="hn-body">${esc(GC.homePrepSub)}</p>
              <ul class="home-check" data-check-key="guide-check">${GC.checks.filter(c => c.home !== false).map(c => `<li><label><input type="checkbox" data-check="${esc(c.id)}"><span class="home-check-box" aria-hidden="true">${checkIco}</span><span class="home-check-txt">${rich((GC.homeChecks || {})[c.id] || c.text)}</span></label></li>`).join("")}</ul>
            </div>
          </li>`;
    const notesHtml = `<section class="home-notes" id="homeNotes" aria-labelledby="homeNotesH">
        <div class="home-notes-head">
          <div class="home-head">
            <p class="home-eyebrow" aria-hidden="true">Before the show</p>
            <h2 id="homeNotesH">${esc(GC.homeTitle)}</h2>
            <p class="sec-sub">${esc(GC.homeSub)}</p>
          </div>
          <a class="tint-link home-notes-more" href="guide/">${esc(GC.homeMore)}${arrowIco}</a>
        </div>
        <ul class="home-notes-list">
          ${GC.rules.map(ruleHtml).join("\n          ")}
          ${prepHtml}
        </ul>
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
        "inLanguage": L.html,
        "isPartOf": { "@type": "WebSite", "@id": `${home}#website` },
        "dateModified": UPDATED,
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
        "numberOfItems": INDEXABLE_SONGS.length,
        "itemListElement": INDEXABLE_SONGS.map((s, idx) => ({
          "@type": "ListItem",
          "position": idx + 1,
          "name": songTitle(s, L.code),
          "url": `${home}song/${s.id}/`
        }))
      }
    ]
  };
  let songsHtml = page(tpl, L, T, { rest: "songs/", base: "../", title: COPY.songsTitle, desc: COPY.songsDesc, ld: songsLd });
  songsHtml = mustReplace(songsHtml, '<h1 id="sTitle" lang="ja"></h1>', '<p id="sTitle" lang="ja"></p>', "songs #sTitle");
  songsHtml = stripSections(songsHtml, ["hero", "homeLinks", "homeNotes", "faq"], "songs");
  songsHtml = markPage(songsHtml, "songs");
  songsHtml = mustReplace(songsHtml, '<nav class="song-index" id="songIndex" aria-label="' + esc(T("全部歌曲連結")) + '"></nav>', `<nav class="song-index" id="songIndex" aria-label="${esc(T("全部歌曲連結"))}">${homeSongIndexHtml}</nav>`, "songs #songIndex");
  songsHtml = mustReplace(songsHtml, '<ul class="songs tiles collapsed" id="songList"></ul>', `<ul class="songs tiles collapsed" id="songList">${homeSongListHtml}</ul>`, "songs #songList");
  if (PAPER.length) {
    const s0 = PAPER[0];
    songsHtml = mustReplace(songsHtml, '<ol class="sh-picks" id="shelf"></ol>', `<ol class="sh-picks" id="shelf">${paperPicksHtml}</ol>`, "songs #shelf");
    songsHtml = mustReplace(songsHtml, '<p class="sh-title" id="paperTitle" lang="ja"></p>', `<p class="sh-title" id="paperTitle" lang="ja">${esc(s0.ja)}</p>`, "songs #paperTitle");
    songsHtml = mustReplace(songsHtml, '<span id="paperMeta"></span><span class="sh-acts" id="paperActs"></span>', `<span id="paperMeta">${[subOf(s0), s0.len].filter(Boolean).map(x => `<span>${esc(x)}</span>`).join("")}</span><span class="sh-acts" id="paperActs">${paperActsHTML(s0, PEN, T)}</span>`, "songs #paperMeta");
    songsHtml = mustReplace(songsHtml, '<p class="sh-tip" id="paperTip"></p>', `<p class="sh-tip" id="paperTip">${esc(paperTip(tipsOf(s0)))}</p>`, "songs #paperTip");
    songsHtml = mustReplace(songsHtml, '<a class="sh-all" id="paperAll" href="#songs"></a>', `<a class="sh-all" id="paperAll" href="#songs">${esc(T("看全部 {0} 首", SONGS.length))}<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 5v13M6 12l6 6 6-6"/></svg></a>`, "songs #paperAll");
    songsHtml = mustReplace(songsHtml, '<a class="sh-go" id="paperGo" href="songs/">', `<a class="sh-go" id="paperGo" href="song/${s0.id}/" data-id="${s0.id}" aria-label="${esc(T("開始練習〈{0}〉", s0.ja))}">`, "songs #paperGo");
    // 輪播的圖還沒畫出來之前，先放正中間那張的縮圖（也是這頁最大的圖）
    songsHtml = mustReplace(songsHtml, '<div class="sh-flat" id="paperFlat" aria-hidden="true"></div>', `<div class="sh-flat" id="paperFlat" aria-hidden="true"><img class="sh-card is-on" src="https://i.ytimg.com/vi/${s0.yt}/mqdefault.jpg" alt="" width="320" height="180" fetchpriority="high"></div>`, "songs #paperFlat");
  }
  songsHtml = mustReplace(songsHtml, '<ul class="shelf" id="latestShelf"></ul>', `<ul class="shelf" id="latestShelf">${homeLatestShelfHtml}</ul>`, "songs #latestShelf");
  songsHtml = mustReplace(songsHtml, '<span class="count" id="songCount"></span>', `<span class="count" id="songCount">${T("{0} 首", ORIGINAL_SONGS.length)}</span>`, "songs #songCount");
  songsHtml = mustReplace(songsHtml, /(<p class="list-progress" id="listProgress"[^>]*>)[^<]*(<\/p>)/, (m, a, b) => `${a}${T("已列出 {0}／{1} 首", Math.min(24, ORIGINAL_SONGS.length), ORIGINAL_SONGS.length)}${b}`, "songs #listProgress");
  songsHtml = mustReplace(songsHtml, /(<b class="cnt" id="cntFreqAll">)[^<]*(<\/b>)/, (m, a, b) => `${a}${FREQ_ALL_CNT}${b}`, "songs #cntFreqAll");
  songsHtml = mustReplace(songsHtml, /(<b class="cnt" id="cntFreq1">)[^<]*(<\/b>)/, (m, a, b) => `${a}${FREQ_1.length}${b}`, "songs #cntFreq1");
  songsHtml = mustReplace(songsHtml, /(<b class="cnt" id="cntFreq2">)[^<]*(<\/b>)/, (m, a, b) => `${a}${FREQ_2.length}${b}`, "songs #cntFreq2");
  songsHtml = mustReplace(songsHtml, /(<b class="cnt" id="cntFreq3">)[^<]*(<\/b>)/, (m, a, b) => `${a}${FREQ_3.length}${b}`, "songs #cntFreq3");
  songsHtml = mustReplace(songsHtml, /(<b class="cnt" id="cntLiveAll">)[^<]*(<\/b>)/, (m, a, b) => `${a}${LIVE_ALL_CNT}${b}`, "songs #cntLiveAll");
  songsHtml = mustReplace(songsHtml, /(<b class="cnt" id="cntLiveVideo">)[^<]*(<\/b>)/, (m, a, b) => `${a}${LIVE_VID_CNT}${b}`, "songs #cntLiveVideo");
  songsHtml = mustReplace(songsHtml, /(<b class="cnt" id="cntLiveAudio">)[^<]*(<\/b>)/, (m, a, b) => `${a}${LIVE_AUD_CNT}${b}`, "songs #cntLiveAudio");
  songsHtml = mustReplace(songsHtml, /(<div class="home-legend" id="homeLegend"[^>]*>)(<\/div>)/, (m, a, b) => `${a}${homeLegendHtml}${b}`, "songs #homeLegend");
  // 「演唱會應援練習原則」下面接一條到攻略＆手燈總表的入口（歌曲頁會連同這段一起剝掉）
  songsHtml = mustReplace(songsHtml, /(<section class="home-guide" id="homeGuide"[\s\S]*?)(\s*<\/section>)/, (m, a, b) => `${a}\n        <a class="tint-link guide-entry-link" href="guide/">${esc(GC.linkHome)}${arrowIco}</a>${b}`, "songs #homeGuide guide link");
  write(`${L.dir}songs/index.html`, songsHtml);

  // 首頁寫檔延到巡演頁之後：巡演倒數橫幅要用巡演頁算好的場次資料
  let homeCdHtml = "";

  // ── 各歌曲獨立頁面（完全靜態預渲染標題、應援重點、手燈顏色、歌詞與 JSON-LD 結構化資料） ──
  for (let i = 0; i < SONGS.length; i++) {
    const s = SONGS[i];
    const prevSong = SONGS[i - 1] || null;
    const nextSong = SONGS[i + 1] || null;
    const b = LYRICS.find(x => x.id === s.id);
    const lines = withRo(s.id, (b && b.lyrics) || []);
    const pen = penOf(s, T);
    const tips = tipsOf(s);
    const rest = `song/${s.id}/`;
    const url = home + rest;
    const indexable = isIndexableSong(s);
    if (L.code === "zh" && indexable) urls.push(rest);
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
          "inLanguage": L.html,
          "isPartOf": { "@type": "WebSite", "@id": `${home}#website` },
          "about": { "@id": `${url}#song` },
          "dateModified": songUpdated(s.id),
          "primaryImageOfPage": { "@type": "ImageObject", "url": s.yt ? `https://i.ytimg.com/vi/${s.yt}/hqdefault.jpg` : OG_IMG },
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
          ...(s.yt ? {
            "video": {
              "@type": "VideoObject",
              "name": T("Ado〈{0}〉官方 MV", s.ja),
              "description": T("Ado〈{0}〉官方音樂錄影帶 MV", s.ja),
              "thumbnailUrl": `https://i.ytimg.com/vi/${s.yt}/hqdefault.jpg`,
              "embedUrl": `https://www.youtube.com/embed/${s.yt}`,
              "uploadDate": `${s.date}T00:00:00+09:00`
            }
          } : {})
        }
      ]
    };

    let songHtml = page(tpl, L, T, {
      rest,
      base: "../../",
      song: s,
      title: pageTitle,
      desc,
      ld: songLd,
      robots: indexable ? undefined : "noindex, follow"
    });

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
    const liveRows = lives.length ? `<dt id="cardLiveDt">${T("現場音源")}</dt><dd id="cardLiveDd">${lives.map(l => `<a href="https://www.youtube.com/watch?v=${l.yt}" class="live-chip" target="_blank" rel="noopener">${esc(l.concert)} ↗</a>`).join(" ")}</dd>` : `<dt id="cardLiveDt" hidden>${T("現場音源")}</dt><dd id="cardLiveDd" hidden></dd>`;

    const akaText = L.code === "zh" ? [...new Set([...otherNames(s), s.en && s.en !== s.ja ? s.en : ""].filter(Boolean))].join("・") : L.code === "en" ? (s.ro && s.ro !== s.en ? s.ro : "") : "";
    const tie = s.tie ? T(s.tie) : "";
    const album = s.album ? T(s.album) : "";
    const cardInnerDl = `<dl class="card-dl"><dt id="cardAkaDt"${akaText ? "" : " hidden"}>${T("也叫")}</dt><dd id="cardAkaDd"${akaText ? "" : " hidden"}>${esc(akaText)}</dd><dt id="cardTieDt"${tie ? "" : " hidden"}>${T("出處")}</dt><dd id="cardTieDd"${tie ? "" : " hidden"}>${esc(tie)}</dd><dt id="cardAlbumDt"${album ? "" : " hidden"}>${T("收錄專輯")}</dt><dd id="cardAlbumDd"${album ? "" : " hidden"}>${esc(album)}</dd><dt id="cardDateDt">${T("發布日期")}</dt><dd id="cardDateDd">${esc(s.date.replace(/-/g, "/"))}</dd><dt>${T("推薦手燈")}</dt><dd id="cardPen">${esc(pen.text)}</dd><dt>${T("應援重點")}</dt><dd id="cardTips">${esc(tips.length ? tips.join(T("；")) : (s.free ? T("沒有固定應援，自由跟著節奏搖手燈。") : T("應援還在整理，先熟悉旋律。")))}</dd><dt>${T("官方 MV")}</dt><dd>${s.yt ? `<a id="cardYt" href="https://www.youtube.com/watch?v=${s.yt}" target="_blank" rel="noopener">${T("在 YouTube 開啟 ↗")}</a>` : `<a id="cardYt">${T("尚未公開")}</a>`}</dd><dt>${T("正版歌詞")}</dt><dd><a id="cardLyrics" href="${s.ut}" target="_blank" rel="noopener">${T("歌ネット ↗")}</a></dd><dt>${T("串流平台")}</dt><dd id="cardStream">${s.stream.map(x => `<a href="${x.url}" class="live-chip" target="_blank" rel="noopener">${esc(x.name)} ↗</a>`).join(" ")}</dd>${liveRows}</dl>`;

    const c = s.credit;
    const who = list => list.map(n => `<span lang="ja">${esc(n)}</span>`).join("、");
    const creditRows = !c ? [] : [[T("作詞"), c.w], [T("作曲"), c.c], [T("編曲"), c.a]].filter(([, v]) => v && v.length).map(([k, v]) => `<dt>${k}</dt><dd>${who(v)}</dd>`);
    if (c && c.x && c.x.length) creditRows.push(`<dt>${T("延伸聽")}</dt><dd><span class="card-note">${T("本站還沒收、Ado 也唱過的同作者作品")}</span>${c.x.map(t => `<a href="https://www.youtube.com/results?search_query=${encodeURIComponent("Ado " + t)}" target="_blank" rel="noopener" class="live-chip" lang="ja">${esc(t)} ↗</a>`).join(" ")}</dd>`);
    const relGroups = relatedOf(s, T);
    const relBlock = relGroups.length ? `<section class="rel-block" aria-label="${esc(T("關聯曲"))}"><h4 class="rel-title">${T("關聯曲")}<small>${T("同一位創作者、同一部作品，點了直接換歌")}</small></h4>${relGroups.map(g => `<div class="rel-g"><p class="rel-h"><b${g.kind === "who" ? ' lang="ja"' : ""}>${esc(g.name)}</b><small>${g.kind === "who" ? T("這首的{0}", esc(g.role)) : T("同一部作品")}</small></p><ul class="rel-list">${g.songs.map(({ s: x, role }) => `<li><a class="rel-link" href="song/${x.id}/" data-id="${x.id}">${thumbHtml(x, 64, 36, true)}<span class="rel-t"><b lang="ja">${esc(x.ja)}</b>${role || x.cover ? `<small>${[role, x.cover ? T("翻唱") : ""].filter(Boolean).join("・")}</small>` : ""}</span></a></li>`).join("")}</ul></div>`).join("")}</section>` : "";
    const inlineLead = songInlineSummary(s, L.code, pen, tips, lines, T);
    const cueSummary = songCueHighlights(s, lines, L.code, T);
    const cueHtml = cueSummary.items.length
      ? `<section class="guide-cues" aria-label="${esc(T("應援時間軸重點"))}"><h3 class="guide-cues-h">${esc(T("應援時間軸重點"))}</h3><p class="guide-cues-sub">${esc(T("整首歌共 {0} 句標記應援，以下整理主要段落與時間點：", cueSummary.totalLines))}</p><ol class="guide-cues-list">${cueSummary.items.map(it => `<li><time class="guide-cue-t">${esc(it.timeText)}</time><span class="guide-cue-acts">${it.actNames.map(n => `<b>${esc(n)}</b>`).join("")}</span><span class="guide-cue-txt">${esc(it.detail)}</span></li>`).join("")}</ol>${cueSummary.totalGroups > cueSummary.items.length ? `<p class="guide-cues-more">${esc(T("其餘還有 {0} 處應援段落，播放上方 MV 可跟著同步歌詞完整練習。", cueSummary.totalGroups - cueSummary.items.length))}</p>` : ""}</section>`
      : "";
    const inlineDl = cardInnerDl.replace(/ id="[^"]+"/g, "");
    const inlineHtml = `<h2 class="guide-inline-h">${T("〈{0}〉應援速覽", `${esc(s.ja)}${dn ? `（${esc(dn)}）` : ""}`)}</h2><p class="guide-inline-lead">${esc(inlineLead)}</p>${cueHtml}<div class="song-guide-card">${inlineDl}${creditRows.length ? `<dl class="card-dl card-credit">${creditRows.join("")}</dl>` : ""}${relBlock}</div>`;

    // 轉換歌曲頁面的 HTML：預設展示歌曲 view，隱藏 home view 並移除首頁專屬的靜態文案（練習原則與常見問題）以減少跨頁重複內容；
    // 速覽彈窗（#guideDlg 裡的 #songGuideCard）由 app.js 載入時填值，不重複靜態輸出，避免與 #songGuideInline 疊字
    songHtml = mustReplace(songHtml, '<body>', '<body class="on-song">', "song <body>");
    songHtml = mustReplace(songHtml, '<div class="view home" id="home">', '<div class="view home" id="home" hidden>', "song #home");
    songHtml = mustReplace(songHtml, /<!-- 巡演專頁橫幅[\s\S]*?<section class="tour-cd-sec" id="tourBanner"[\s\S]*?<\/section>\s*/, "", "song strip #tourBanner");
    songHtml = stripSections(songHtml, ["homeLinks", "homeNotes", "songsHero", "homeGuide"], "song");
    songHtml = mustReplace(songHtml, `        <!-- 斜貼膠帶：疊在主視覺和下一區的交界上（只有首頁有，內容由 scripts/build.mjs 填） -->\n        <div class="home-tape" id="homeTape" hidden></div>\n`, "", "song #homeTape");
    songHtml = mustReplace(songHtml, /<!-- 常見問題 -->[\s\S]*?<section class="faq" id="faq"[\s\S]*?<\/section>\s*/, "", "song strip #faq");
    songHtml = mustReplace(songHtml, /<h1 id="heroH">([\s\S]*?)<\/h1>/, (m, inner) => `<p id="heroH">${inner}</p>`, "song #heroH");
    songHtml = mustReplace(songHtml, '<div class="view" id="song" hidden>', '<div class="view" id="song">', "song #song");
    songHtml = mustReplace(songHtml, '<h1 id="sTitle" lang="ja"></h1>', `<h1 id="sTitle" lang="ja">${esc(s.ja)}${subTitleHtml}</h1>`, "song #sTitle");
    songHtml = mustReplace(songHtml, '<span class="pen" id="pen"></span>', `<span class="pen" id="pen">${T("螢光棒")}${penDots(s)}<b>${esc(pen.shortText)}</b></span>`, "song #pen");
    songHtml = mustReplace(songHtml, '<div class="how" id="cueHow"></div>', `<div class="how" id="cueHow">${esc(cueHowText)}</div>`, "song #cueHow");
    songHtml = mustReplace(songHtml, '<ul class="summary" id="cueSummary"></ul>', `<ul class="summary" id="cueSummary">${tips.map(t => `<li>${esc(t)}</li>`).join("")}</ul>`, "song #cueSummary");
    songHtml = mustReplace(songHtml, '<div id="lines"></div>', `<div id="lines">${prerenderedLines}</div>`, "song #lines");
    songHtml = mustReplace(songHtml, `<section class="song-guide-inline" id="songGuideInline" aria-label="${esc(T("歌曲應援詳情"))}"></section>`, `<section class="song-guide-inline" id="songGuideInline" data-song="${s.id}" aria-label="${esc(T("歌曲應援詳情"))}">${inlineHtml}</section>`, "song #songGuideInline");

    // 上一首／下一首連結預渲染
    if (prevSong) songHtml = mustReplace(songHtml, /<a class="ib" id="prevSong" aria-label="[^"]*">/, () => `<a class="ib" id="prevSong" href="song/${prevSong.id}/" data-id="${prevSong.id}" aria-label="${esc(T("上一首：{0}", prevSong.ja))}">`, "song #prevSong");
    if (nextSong) songHtml = mustReplace(songHtml, /<a class="ib" id="nextSong" aria-label="[^"]*">/, () => `<a class="ib" id="nextSong" href="song/${nextSong.id}/" data-id="${nextSong.id}" aria-label="${esc(T("下一首：{0}", nextSong.ja))}">`, "song #nextSong");

    write(`${L.dir}song/${s.id}/index.html`, songHtml);
  }

  // ── 巡演預習專頁（tour/<id>/）：獨立靜態頁，不載入主站大型腳本，只掛輕量選單／外觀互動 ──
  const tourInlineScript = `<script>${microInline}</script>
<script>
(function(){
  var MI=window.ADO_MICRO;
  var menus=[["barMenuBtn","barMenuPop"]].map(function(p){return[document.getElementById(p[0]),document.getElementById(p[1])];}).filter(function(p){return p[0]&&p[1];});
  function closeAll(){menus.forEach(function(p){p[1].hidden=true;p[0].setAttribute("aria-expanded","false");});}
  menus.forEach(function(p){
    p[0].addEventListener("click",function(e){
      e.stopPropagation();
      var open=!p[1].hidden;
      closeAll();
      if(!open){p[1].hidden=false;p[0].setAttribute("aria-expanded","true");}
    });
  });
  document.addEventListener("click",function(e){if(!e.target.closest(".menu"))closeAll();});
  // 手燈連動程式只留這台電腦能用的那一顆下載（跟主站 app.js 同一套判斷）
  (function(){var pf=(navigator.userAgentData&&navigator.userAgentData.platform)||navigator.platform||"",ua=navigator.userAgent||"";
    var os=/mac/i.test(pf)&&navigator.maxTouchPoints<=1?"mac":(/win/i.test(pf)||/windows nt/i.test(ua))?"win":"";
    [].forEach.call(document.querySelectorAll("[data-lamp-os]"),function(a){a.hidden=a.getAttribute("data-lamp-os")!==os;});
    [].forEach.call(document.querySelectorAll("[data-lamp-none]"),function(el){el.hidden=!!os;});
    [].forEach.call(document.querySelectorAll("[data-lamp-note]"),function(el){el.hidden=!os;});})();
  document.addEventListener("keydown",function(e){if(e.key==="Escape")closeAll();});
  var mq=matchMedia("(prefers-color-scheme: light)");
  function applyTheme(mode){
    var light=mode==="light"||(mode!=="dark"&&mq.matches);
    document.documentElement.dataset.theme=light?"light":"dark";
    var mc=document.querySelector('meta[name="theme-color"]');
    if(mc)mc.content=light?"#ffffff":"#070a12";
    document.querySelectorAll("[data-theme-pick]").forEach(function(b){b.setAttribute("aria-checked",String(b.dataset.themePick===mode));});
  }
  var saved="system";
  try{saved=localStorage.getItem("theme")||"system";}catch(e){}
  applyTheme(saved);
  mq.addEventListener("change",function(){var cur="system";try{cur=localStorage.getItem("theme")||"system";}catch(e){}if(cur==="system")applyTheme("system");});
  document.querySelectorAll("[data-theme-pick]").forEach(function(b){
    b.addEventListener("click",function(){
      var m=b.dataset.themePick;
      try{if(m==="system")localStorage.removeItem("theme");else localStorage.setItem("theme",m);}catch(e){}
      applyTheme(m);closeAll();
    });
  });
  var bar=document.getElementById("bar");
  function syncBar(){if(bar)bar.classList.toggle("is-stuck",scrollY>4);}
  addEventListener("scroll",syncBar,{passive:true});syncBar();
  var reduce=matchMedia("(prefers-reduced-motion: reduce)").matches;
  // 預熱書架：跟首頁「推薦練習」一樣，進度條跟著捲動走，箭頭一次捲 80%，到底就停用；放得下就不顯示
  document.querySelectorAll("[data-shelf]").forEach(function(shelf){
    var nav=shelf.nextElementSibling,thumb=nav.querySelector(".shelf-thumb"),track=nav.querySelector(".shelf-track");
    var prev=nav.querySelector('[data-dir="-1"]'),next=nav.querySelector('[data-dir="1"]'),btns=nav.querySelector(".shelf-btns"),tick=0;
    function measure(){
      tick=0;if(!shelf.clientWidth)return;
      var max=shelf.scrollWidth-shelf.clientWidth,frac=Math.min(1,shelf.clientWidth/shelf.scrollWidth),pos=max>0?shelf.scrollLeft/max:0,still=max<=1;
      track.hidden=still;btns.hidden=still;nav.classList.toggle("is-static",still);
      thumb.style.width=frac*100+"%";thumb.style.left=pos*(1-frac)*100+"%";
      var had=document.activeElement;prev.disabled=pos<=.01;next.disabled=pos>=.99;
      if(had===prev&&prev.disabled)next.focus();else if(had===next&&next.disabled)prev.focus();
    }
    shelf.addEventListener("scroll",function(){if(!tick)tick=requestAnimationFrame(measure);},{passive:true});
    if(window.ResizeObserver)new ResizeObserver(function(){measure();}).observe(shelf);
    [prev,next].forEach(function(b){b.addEventListener("click",function(){shelf.scrollBy({left:+b.getAttribute("data-dir")*shelf.clientWidth*.8,behavior:reduce?"auto":"smooth"});});});
    measure();
  });
  // 本頁導覽（浮動進度側欄）：寬螢幕是黏在左邊的側欄，手機是底部浮動按鈕＋展開清單；捲到哪一段就亮哪一段，進度線跟著填滿
  var rail=document.getElementById("tourRail"),fab=document.getElementById("tourFab");
  if(rail){
    var links=[].slice.call(rail.querySelectorAll("a[data-sec]"));
    var items=links.map(function(a){return{a:a,el:document.getElementById(a.getAttribute("data-sec")),top:!a.closest(".tour-rail-sub"),li:a.closest(".tour-rail-item")};}).filter(function(x){return x.el;});
    var tops=items.filter(function(x){return x.top;}),list=rail.querySelector(".tour-rail-list");
    var pct=document.getElementById("tourRailPct"),hero=document.querySelector(".tour-hero"),fabLabel=document.getElementById("tourFabLabel"),ring=document.getElementById("tourFabRing"),C=2*Math.PI*9,tick2=0;
    // 進度線的位置：精簡導覽有圓點時用圓點中心；完整導覽、手機清單不顯示圓點，進度線貼著每一項的左緣，從這一項上緣畫到它（含小段落）的下緣
    function seg(it){var lt=list.getBoundingClientRect().top,d=it.a.querySelector(".tour-rail-dot");if(d&&d.offsetWidth){var r=d.getBoundingClientRect(),c=r.top-lt+r.height/2;return{a:c,b:c};}return{a:it.a.getBoundingClientRect().top-lt,b:(it.li||it.a).getBoundingClientRect().bottom-lt};}
    function update(){
      tick2=0;if(!tops.length)return;
      var y=scrollY,vh=innerHeight,line=vh*.32,act=-1,sub=null;
      tops.forEach(function(it,i){if(it.el.getBoundingClientRect().top<=line)act=i;});
      var at=tops[act]||null;
      items.forEach(function(it){if(!it.top&&at&&it.li===at.li&&it.el.getBoundingClientRect().top<=line)sub=it;});
      items.forEach(function(it){var on=it===at||it===sub;it.a.classList.toggle("is-active",on);if(on)it.a.setAttribute("aria-current","location");else it.a.removeAttribute("aria-current");});
      tops.forEach(function(it,i){it.a.classList.toggle("is-passed",i<=act);});
      var ys=tops.map(seg),h=ys[0].a;
      if(at){var r=at.el.getBoundingClientRect(),nx=tops[act+1],span=nx?nx.el.getBoundingClientRect().top-r.top:r.height,f=Math.max(0,Math.min(1,(line-r.top)/Math.max(1,span)));h=ys[act].a+f*((nx?ys[act+1].a:ys[act].b)-ys[act].a);}
      list.style.setProperty("--rail-top",ys[0].a+"px");list.style.setProperty("--rail-len",(ys[ys.length-1].b-ys[0].a)+"px");list.style.setProperty("--rail-fill",Math.max(0,h-ys[0].a)+"px");
      var start=tops[0].el.getBoundingClientRect().top+y-line,end=document.documentElement.scrollHeight-vh,p=Math.max(0,Math.min(1,(y-start)/Math.max(1,end-start)));
      if(pct)pct.textContent=Math.round(p*100)+"%";
      if(ring)ring.style.strokeDashoffset=String(C*(1-p));
      if(fabLabel)fabLabel.textContent=(at||tops[0]).a.getAttribute("data-label");
      if(fab)fab.classList.toggle("is-shown",!hero||hero.getBoundingClientRect().bottom<0);
    }
    function setOpen(o){rail.classList.toggle("is-open",o);if(fab)fab.setAttribute("aria-expanded",String(o));if(o)update();}
    addEventListener("scroll",function(){if(!tick2)tick2=requestAnimationFrame(update);},{passive:true});
    addEventListener("resize",function(){update();});
    if(window.ResizeObserver)new ResizeObserver(function(){update();}).observe(document.body);
    if(fab)fab.addEventListener("click",function(e){e.stopPropagation();setOpen(!rail.classList.contains("is-open"));});
    document.addEventListener("click",function(e){if(rail.classList.contains("is-open")&&!e.target.closest("#tourRail")&&!e.target.closest("#tourFab"))setOpen(false);});
    document.addEventListener("keydown",function(e){if(e.key==="Escape"&&rail.classList.contains("is-open")){setOpen(false);if(fab)fab.focus();}});
    links.forEach(function(a){a.addEventListener("click",function(e){
      var el=document.getElementById(a.getAttribute("data-sec"));if(!el)return;
      e.preventDefault();setOpen(false);el.scrollIntoView({behavior:reduce?"auto":"smooth",block:"start"});history.replaceState(null,"",location.pathname+location.search+"#"+el.id);
    });});
    update();
  }
  // 開演倒數橫幅：自動倒數日期最近、還沒結束的那一場（開演後 4 小時內算正在開演）；全部演完就收起來
  var cd=document.getElementById("tourCount"),cdData=document.getElementById("tourCountData");
  if(cd&&cdData){
    var CD=null;try{CD=JSON.parse(cdData.textContent);}catch(e){}
    if(CD&&CD.shows&&CD.shows.length){
      var ENDED=4*3600e3,cdShows=CD.shows.map(function(s){return{s:s,at:Date.parse(s.at)};}).sort(function(a,b){return a.at-b.at;});
      var cdLead=document.getElementById("tourCountLead"),cdName=document.getElementById("tourCountName"),cdMeta=document.getElementById("tourCountMeta"),cdPre=document.getElementById("tourCountPre"),cdNum=document.getElementById("tourCountNum"),cdUnit=document.getElementById("tourCountUnit"),cdBar=document.getElementById("tourCountBar"),cdFill=document.getElementById("tourCountFill"),cdFirst=true,cdCounted=false;
      // 進度條：從上一場開演（第一場則從開演前 100 天）走到這一場開演
      var LEAD=100*864e5;
      function jstDay(ms){return Math.floor((ms+9*3600e3)/864e5);}
      function put(el,t){if(el.textContent!==t)el.textContent=t;}
      function cdRender(){
        var now=Date.now(),x=null,T=CD.t;
        for(var i=0;i<cdShows.length;i++)if(now<cdShows[i].at+ENDED){x=cdShows[i];break;}
        if(!x){cd.hidden=true;return;}
        var xi=cdShows.indexOf(x),from=xi>0?cdShows[xi-1].at:x.at-LEAD,pct=Math.min(1,Math.max(0,(now-from)/(x.at-from)));
        var dd=jstDay(x.at)-jstDay(now),state=now>=x.at?"live":dd<=0?"today":dd===1?"tomorrow":"days";
        put(cdLead,x===cdShows[0]?T.first:T.next);
        put(cdName,x.s.name);put(cdMeta,x.s.meta);
        if(state==="days"){put(cdPre,T.pre);if(!cdCounted&&MI){cdCounted=true;MI.countTo(cdNum,dd,{from:Math.max(0,dd-30)});}else put(cdNum,String(dd));put(cdUnit,T.unit);}
        else{put(cdPre,"");put(cdNum,state==="today"?T.today.replace("{0}",x.s.start):T[state]);put(cdUnit,"");}
        cd.className="tour-count is-"+state;
        cd.hidden=false;
        if(cdBar&&cdFill){
          // 第一次顯示先讓瀏覽器量過 0% 的樣子，進度條才會從左邊長出來
          if(cdFirst){void cdFill.offsetWidth;cdFirst=false;}
          cdFill.style.width=(pct*100).toFixed(2)+"%";
          cdBar.setAttribute("aria-valuenow",String(Math.round(pct*100)));
          cdBar.setAttribute("aria-valuetext",[cdPre.textContent,cdNum.textContent,cdUnit.textContent].join(" ").replace(/\s+/g," ").trim());
        }
      }
      // 分頁放著過了午夜、從別頁按上一頁回來都要重算
      document.addEventListener("visibilitychange",function(){if(!document.hidden)cdRender();});
      addEventListener("pageshow",function(e){if(e.persisted)cdRender();});
      setInterval(cdRender,60e3);
      cdRender();
    }
  }
  // 出發檢查清單（guide/）：勾選記在這台裝置，顯示完成幾項
  document.querySelectorAll("[data-check-key]").forEach(function(box){
    var key=box.getAttribute("data-check-key"),boxes=[].slice.call(box.querySelectorAll("input[data-check]"));
    var prog=box.querySelector("[data-check-prog]"),fill=box.querySelector("[data-check-fill]"),reset=box.querySelector("[data-check-reset]");
    if(!boxes.length)return;
    var saved={};try{saved=JSON.parse(localStorage.getItem(key)||"{}")||{};}catch(e){}
    boxes.forEach(function(b){b.checked=!!saved[b.getAttribute("data-check")];});
    var lastN=-1;
    function paint(){
      var n=boxes.filter(function(b){return b.checked;}).length,all=n===boxes.length;
      if(MI&&lastN>=0&&n!==lastN)MI.pop(prog,all?1.25:1.12);
      lastN=n;
      prog.textContent=all?box.getAttribute("data-all"):box.getAttribute("data-tpl").replace("{0}",n).replace("{1}",boxes.length);
      if(fill)fill.style.width=(n/boxes.length*100)+"%";
      box.classList.toggle("is-done",all);
      if(reset)reset.hidden=!n;
    }
    function save(){var o={};boxes.forEach(function(b){if(b.checked)o[b.getAttribute("data-check")]=1;});try{if(Object.keys(o).length)localStorage.setItem(key,JSON.stringify(o));else localStorage.removeItem(key);}catch(e){}}
    boxes.forEach(function(b){b.addEventListener("change",function(){save();paint();});});
    if(reset)reset.addEventListener("click",function(){boxes.forEach(function(b){b.checked=false;});save();paint();boxes[0].focus();});
    paint();
  });
  // 點巡演頁的單曲卡片進歌曲頁時，記下同一排書架／清單的曲目順序，讓上一首、下一首照這排走
  document.addEventListener("click",function(e){
    var a=e.target.closest("a[data-id],a[data-wish-id]");if(!a)return;
    var box=a.closest(".tour-shelf,.tour-wish,.tour-cover-tier,.tour-day-body");if(!box)return;
    var ids=[],seen={};
    box.querySelectorAll("a[data-id],a[data-wish-id]").forEach(function(el){
      var id=el.getAttribute("data-id")||el.getAttribute("data-wish-id");
      if(id&&!seen[id]){seen[id]=1;ids.push(id);}
    });
    try{if(ids.length)sessionStorage.setItem("nav-queue",JSON.stringify(ids));}catch(err){}
  });
  // 動作試看（guide/）：每分鐘 120 拍示範兩小節；拍點聲、拍手聲用 WebAudio 現做，不載音檔；聲音開關記在這台裝置
  var tr=document.querySelector("[data-try]");
  if(tr){
    var stage=tr.querySelector(".guide-try-stage"),cap=tr.querySelector(".try-cap"),bubble=tr.querySelector(".try-bubble"),snd=tr.querySelector("[data-try-sound]");
    var beatEls=[].slice.call(tr.querySelectorAll(".try-beats li")),tbtns=[].slice.call(tr.querySelectorAll("[data-try-act]"));
    var SPB=.5,BEATS=8,LEAD=.12,ttimers=[],ac=null,soundOn=true;
    try{soundOn=localStorage.getItem("try-sound")!=="0";}catch(e){}
    snd.setAttribute("aria-pressed",String(soundOn));
    snd.addEventListener("click",function(){soundOn=!soundOn;snd.setAttribute("aria-pressed",String(soundOn));try{if(soundOn)localStorage.removeItem("try-sound");else localStorage.setItem("try-sound","0");}catch(e){}});
    function tstop(){
      ttimers.forEach(clearTimeout);ttimers=[];
      stage.className="guide-try-stage";bubble.classList.remove("say");
      beatEls.forEach(function(li){li.classList.remove("on","hit");});
      tbtns.forEach(function(b){b.setAttribute("aria-pressed","false");});
      cap.textContent=cap.getAttribute("data-idle");
    }
    function tone(t,f,d,v,type){var o=ac.createOscillator(),g=ac.createGain();o.type=type||"sine";o.frequency.value=f;g.gain.setValueAtTime(v,t);g.gain.exponentialRampToValueAtTime(.001,t+d);o.connect(g);g.connect(ac.destination);o.start(t);o.stop(t+d+.03);}
    var noise=null;
    function clapAt(t){
      if(!noise){var n=Math.floor(ac.sampleRate*.14);noise=ac.createBuffer(1,n,ac.sampleRate);var dd=noise.getChannelData(0);for(var i=0;i<n;i++)dd[i]=(Math.random()*2-1)*Math.pow(1-i/n,4);}
      [0,.012,.024].forEach(function(o,i){var src=ac.createBufferSource(),f=ac.createBiquadFilter(),g=ac.createGain();src.buffer=noise;f.type="bandpass";f.frequency.value=1200+i*300;f.Q.value=.9;g.gain.value=i===2?.9:.5;src.connect(f);f.connect(g);g.connect(ac.destination);src.start(t+o);});
    }
    function tplay(b){
      tstop();
      var id=b.getAttribute("data-try-act"),hits=b.getAttribute("data-hits")||"1111";
      b.setAttribute("aria-pressed","true");
      cap.textContent=b.getAttribute("data-how");
      stage.style.setProperty("--beat",SPB+"s");stage.style.setProperty("--lead",LEAD+"s");
      void stage.offsetWidth;stage.className="guide-try-stage is-playing is-"+id;
      if(soundOn){try{ac=ac||new(window.AudioContext||window.webkitAudioContext)();if(ac.state==="suspended")ac.resume();}catch(e){ac=null;}}
      var t0=ac&&soundOn?ac.currentTime+LEAD:0;
      for(var k=0;k<BEATS;k++)(function(k){
        var hit=hits.charAt(k%4)==="1";
        if(ac&&soundOn){var t=t0+k*SPB;tone(t,k%4===0?1500:1000,.05,.18);if(hit&&(id==="clap"||id==="offbeat"))clapAt(t);if(hit&&id==="call")tone(t,330,.16,.22,"sawtooth");}
        ttimers.push(setTimeout(function(){
          beatEls.forEach(function(li,i){li.classList.toggle("on",i===k%4);li.classList.toggle("hit",i===k%4&&hit);});
          if(hit&&MI)MI.pop(beatEls[k%4],1.3);
          if(id==="call"){bubble.classList.toggle("say",hit);if(hit&&MI)MI.pop(bubble,1.25);}
        },(LEAD+k*SPB)*1000));
      })(k);
      ttimers.push(setTimeout(tstop,(LEAD+BEATS*SPB)*1000+250));
    }
    tbtns.forEach(function(b){b.addEventListener("click",function(){if(b.getAttribute("aria-pressed")==="true")tstop();else tplay(b);});});
  }
  // 手燈試色（guide/）：換手燈、背景光和小人手燈的顏色，標出下面對應的色列
  var pen=document.querySelector("[data-pen]");
  if(pen){
    var pbtns=[].slice.call(pen.querySelectorAll("[data-pen-c]")),pnow=pen.querySelector(".guide-pen-now"),de=document.documentElement;
    pbtns.forEach(function(b){b.addEventListener("click",function(){
      var on=b.getAttribute("aria-pressed")!=="true",c=b.getAttribute("data-pen-c"),row=b.getAttribute("data-pen-row");
      pbtns.forEach(function(x){x.setAttribute("aria-pressed",String(on&&x===b));});
      document.querySelectorAll(".guide-color.is-picked").forEach(function(r){r.classList.remove("is-picked");});
      de.classList.toggle("pen-on",on);de.classList.toggle("pen-rb",on&&c==="rainbow");
      if(on){
        de.style.setProperty("--pl",c==="rainbow"?"#ff4a5a":c);
        var r=document.getElementById(row);if(r)r.classList.add("is-picked");
        pnow.innerHTML="";var a=document.createElement("a");a.href="#"+row;a.className="guide-pen-jump";
        a.textContent=pen.getAttribute("data-now").replace("{0}",b.getAttribute("data-pen-name")).replace("{1}",b.getAttribute("data-pen-n"))+" ↓";
        pnow.appendChild(a);
        if(MI)MI.pop(pen.querySelector(".guide-pen-head"),1.18);
      }else{de.style.removeProperty("--pl");pnow.textContent=pnow.getAttribute("data-hint")||"";}
    });});
    pnow.setAttribute("data-hint",pnow.textContent);
  }
  // 全站微互動：頂欄導覽底線、捲進畫面依序浮現（長歌單不做）
  if(MI){
    document.querySelectorAll(".bar-nav").forEach(function(b){MI.seg(b,{item:".bar-nav-link",mode:"line",follow:true});});
    MI.reveal(document.querySelectorAll(".guide-rule,.guide-check-list li,.guide-color,.guide-try-stage,.faq-item,.tour-shelf .shelf>li,.tour-wish li,.tour-day,.tour-sec .guide-pill"));
  }
  if("serviceWorker"in navigator&&document.documentElement.dataset.lyrics){var r=document.documentElement.dataset.root||"";addEventListener("load",function(){navigator.serviceWorker.register(new URL(r+"sw.js",document.baseURI).href,{scope:new URL(r||"./",document.baseURI).pathname}).catch(function(){});});}
})();
</script>`;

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
          "inLanguage": L.html,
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
        {
          "@type": "MusicEvent",
          "@id": `${url}#event`,
          "name": tc.name,
          "description": tc.desc,
          "startDate": tour.startDate,
          "endDate": tour.endDate,
          "eventStatus": "https://schema.org/EventScheduled",
          "eventAttendanceMode": "https://schema.org/OfflineEventAttendanceMode",
          "performer": ADO,
          "url": tour.officialUrl || url,
          "subEvent": (tour.shows || []).map(sh => ({
            "@type": "MusicEvent",
            "name": `${tc.name} (${sh.city[L.code]} ${sh.date})`,
            "startDate": `${sh.date}T${sh.start}:00+09:00`,
            "doorTime": `${sh.date}T${sh.open}:00+09:00`,
            "eventStatus": "https://schema.org/EventScheduled",
            "eventAttendanceMode": "https://schema.org/OfflineEventAttendanceMode",
            "performer": ADO,
            "location": {
              "@type": "Place",
              "name": sh.venue[L.code],
              "address": {
                "@type": "PostalAddress",
                "addressLocality": sh.addressLocality,
                "addressCountry": sh.addressCountry
              }
            }
          }))
        },
        {
          "@type": "ItemList",
          "@id": `${url}#preplist`,
          "name": tc.warmTitle,
          "numberOfItems": uniqueTourSongs.filter(isIndexableSong).length,
          "itemListElement": uniqueTourSongs.filter(isIndexableSong).map((s, idx) => ({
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

    // ── 版面：主標（直接開練）→ ① 預熱（開演前）→ ② 各場歌單（開演後，每天各自點開）→ 現場小提醒 → 常見問題 ──
    const UI = {
      zh: { covers: "更多翻唱", coversSub: "預熱沒列到的 {0} 首；加上預熱的 {1} 首，就是本站全部 {2} 首翻唱。", alsoIn: "{0}已列在 {1}", sep: "；", sep2: "", t1: "現場有固定應援", t1s: "過去演唱會已經有固定手燈色、拍手或喊聲，最值得先練", t2: "演唱會唱過", t2s: "Ado 在演唱會唱過，應援還在整理，先把旋律聽熟", t3: "翻唱專輯收錄", t3s: "兩張《歌ってみたアルバム》裡的其他歌", t4: "其他歌ってみた", t4s: "YouTube 上的歌ってみた，依投稿年份由新到舊", playTier: "練這層", older: "顯示更早的翻唱（{0} 首）", olderHide: "收合更早的翻唱", year: "{0} 年", nav: "本頁導覽", prev: "上一組", next: "下一組", play: "練這組", playAll: "開始練預熱歌單", toShows: "看各場歌單", step: "第 {0} 步", songs: "{0} 首", playable: "{0} 首可連播", day: "Day {0}", pending: "尚未開演", tba: "歌單整理中", published: "{0} 首・點開看歌單（含劇透）", playShow: "照這場練", source: "來源", encore: "安可", rotating: "替換曲", notOnSite: "本站尚未收錄", core: "每場都唱的歌", coreSub: "已公開 {0} 場都有唱，還沒公開的場次先練這些", coreSum: "{0} 首・點開看（含劇透）", status0: "還沒開演，先練預熱歌單", statusN: "已公開 {0}／{1} 場歌單", dates: "{0} – {1}・{2} 都市 {3} 場", jst: "時間皆為日本時間，以官方公告為準", view3d: "3D 視野參考", view3dOwn: "看你的座位（3D）", cdTitle: "開演倒數" },
      en: { covers: "More Covers", coversSub: "The {0} covers not in the warm-up. Together with the {1} warm-up songs, that makes all {2} covers on this site.", alsoIn: "{0} is already in group {1}", sep: "; ", sep2: " ", t1: "Confirmed live chants", t1s: "Established lightstick colors, claps or calls from past concerts — practice these first", t2: "Sung live before", t2s: "Ado has sung these in concert; chants are still being confirmed, so learn the melody first", t3: "On the cover albums", t3s: "The rest of both Utattemita Albums", t4: "Other Utattemita covers", t4s: "Utattemita uploads on YouTube, newest first", playTier: "Practice this tier", older: "Show older covers ({0})", olderHide: "Hide older covers", year: "{0}", nav: "On this page", prev: "Previous group", next: "Next group", play: "Practice this set", playAll: "Start warm-up practice", toShows: "Setlists by show", step: "Step {0}", songs: "{0} songs", playable: "{0} playable", day: "Day {0}", pending: "Not yet", tba: "Setlist coming soon", published: "{0} songs · tap to reveal (spoilers)", playShow: "Practice this show", source: "Source", encore: "Encore", rotating: "Rotating", notOnSite: "Not on this site yet", core: "Played at every show", coreSub: "Sung at all {0} published shows — practice these for shows still to come", coreSum: "{0} songs · tap to reveal (spoilers)", status0: "Tour hasn't started — warm up first", statusN: "{0} of {1} setlists published", dates: "{0} – {1} · {2} cities, {3} shows", jst: "Times are JST; check official announcements", view3d: "3D Seat View", view3dOwn: "See your seat in 3D", cdTitle: "Countdown" },
      ja: { covers: "その他のカバー", coversSub: "予習リストにない{0}曲。予習の{1}曲と合わせて、収録しているカバー全{2}曲です。", alsoIn: "{0}は{1}に掲載", sep: "／", sep2: "", t1: "ライブ応援が定着", t1s: "過去のライブでペンライト色・手拍子・コールが定着している曲。まずはここから", t2: "ライブで披露済み", t2s: "ライブで歌われたことがある曲。応援は確認中なので、まずメロディを覚えよう", t3: "カバーアルバム収録", t3s: "『歌ってみたアルバム』2作品のその他の収録曲", t4: "その他の歌ってみた", t4s: "YouTube の歌ってみた。新しい順", playTier: "この段を練習", older: "それ以前のカバーを表示（{0}曲）", olderHide: "以前のカバーを閉じる", year: "{0}年", nav: "このページの目次", prev: "前のグループ", next: "次のグループ", play: "このリストで練習", playAll: "予習リストで練習を始める", toShows: "公演ごとのセトリへ", step: "STEP {0}", songs: "{0}曲", playable: "{0}曲を連続再生", day: "DAY{0}", pending: "開催前", tba: "セトリ準備中", published: "{0}曲・タップで表示（ネタバレ注意）", playShow: "このセトリで練習", source: "出典", encore: "アンコール", rotating: "日替わり", notOnSite: "未収録", core: "全公演で披露", coreSub: "公開済み{0}公演すべてで披露。これからの公演はまずこの曲から", coreSum: "{0}曲・タップで表示（ネタバレ注意）", status0: "開幕前。まずは予習リストから", statusN: "{0}／{1}公演のセトリを公開中", dates: "{0} – {1}・{2}都市 {3}公演", jst: "時間はすべて日本時間。最新情報は公式でご確認ください", view3d: "3D 座席視界", view3dOwn: "3Dで座席を見る", cdTitle: "開演カウントダウン" }
    }[L.code];
    const fmt = (str, ...a) => str.replace(/\{(\d)\}/g, (m, i) => a[+i]);
    // 開演倒數橫幅：畫面上的字由頁面腳本填，這裡只給字串
    const COUNT_T = {
      zh: { sep: "・", first: "距離首場", next: "距離下一場", pre: "還有", unit: "天", tomorrow: "明天開演", today: "今天 {0} 開演", live: "正在開演" },
      en: { sep: " · ", first: "Opening night", next: "Next show", pre: "", unit: "days to go", tomorrow: "Tomorrow", today: "Today, {0}", live: "On stage now" },
      ja: { sep: "・", first: "初日まで", next: "次の公演まで", pre: "あと", unit: "日", tomorrow: "明日開演", today: "本日 {0} 開演", live: "公演中" }
    }[L.code];
    // 加入行事曆：還沒開演的場次各輸出一個 .ics（iPhone、Mac、Outlook 點了就能加）和 Google 日曆連結
    // 活動從開場到開演後 3 小時（結束時間是預估）；備註寫開場／開演時間、這場的預習網址和新手須知的出發檢查清單
    const CAL_T = {
      zh: { add: "加入行事曆", gcal: "Google 日曆", ics: "Apple／Outlook（.ics）", time: "開場 {0}／開演 {1}（日本時間）", end: "結束時間為預估，以官方公告為準", prep: "應援預習", check: "出發前檢查清單" },
      en: { add: "Add to calendar", gcal: "Google Calendar", ics: "Apple / Outlook (.ics)", time: "Doors {0} / Start {1} (JST)", end: "End time is an estimate; check official announcements", prep: "Chant practice", check: "Pre-show checklist" },
      ja: { add: "カレンダーに追加", gcal: "Google カレンダー", ics: "Apple／Outlook（.ics）", time: "開場 {0}／開演 {1}（日本時間）", end: "終演時間は目安です。最新情報は公式でご確認ください", prep: "応援予習", check: "出発前チェックリスト" }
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
      const calIco = `<svg viewBox="0 0 24 24" aria-hidden="true"><rect x="3.5" y="5" width="17" height="15" rx="2"/><path d="M3.5 10h17M8 3v4M16 3v4M12 13v5M9.5 15.5h5"/></svg>`;
      return `<div class="tour-cal" role="group" aria-label="${esc(`${CAL_T.add}：${label}`)}"><span class="tour-cal-h">${calIco}${esc(CAL_T.add)}</span><a class="tour-cal-link" href="${esc(icsRel)}" type="text/calendar">${esc(CAL_T.ics)}</a><a class="tour-cal-link" href="${esc(gcal)}" target="_blank" rel="noopener">${esc(CAL_T.gcal)} ↗</a></div>`;
    };
    const arrow = `<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M9.5 6l6 6-6 6"/></svg>`;
    const playIco = `<svg class="tour-play-ico" viewBox="0 0 24 24" aria-hidden="true"><path d="M8 5.5v13l10.5-6.5z"/></svg>`;
    // 連播只排有 MV 的歌（預留曲沒有影片可以練）
    const canPlay = s => Boolean(s && s.yt);
    const playHref = ids => `songs/#list=${ids.join(",")}?play=1`;
    const fmtDate = (d, withYear = true) => {
      const [y, m, dd] = d.split("-");
      return L.code === "en" ? `${["Jan","Feb","Mar","Apr","May","Jun","Jul","Aug","Sep","Oct","Nov","Dec"][+m - 1]} ${+dd}${withYear ? `, ${y}` : ""}` : `${withYear ? y + "/" : ""}${m}/${dd}`;
    };
    // 歌曲列跟首頁「全部歌曲」同一個樣子；no 有值時（實際歌單）在縮圖前加曲順
    const songRow = (s, tag = "", no = 0) => {
      const noHtml = no ? `<span class="tour-set-no">${String(no).padStart(2, "0")}</span>` : "";
      const tipHint = !s.hold && s.tips && s.tips.length ? `<span class="tour-song-tip">${esc(T(s.tips[0]))}</span>` : "";
      return `<li><a class="song" href="song/${s.id}/" data-id="${s.id}">${noHtml}${thumbHtml(s, 80, 45, true)}<span class="song-main"><span class="name"><span class="ja" lang="ja">${esc(s.ja)}</span><span class="sub"><span class="zh">${esc(subOf(s))}</span>${tag}${penDots(s)}</span>${tipHint}</span><span class="acts">${actIcons(s)}${s.free ? `<span class="free">${T("自由搖")}</span>` : ""}</span></span></a></li>`;
    };
    const playBtn = (ids, label, showCount = true) => ids.length
      ? `<a class="pill-btn tour-play" href="${esc(playHref(ids))}">${playIco}<span>${esc(label)}</span>${showCount ? `<span class="tour-play-n">${esc(fmt(UI.songs, ids.length))}</span>` : ""}</a>`
      : "";

    // ① 預熱：每一組一排首頁書架（標題＋一句說明＋「練這組」，下面橫向滑動的歌曲卡片，再下面進度條和箭頭）
    //    還沒有 MV 的預留曲排在最後，用首頁同款的「預留曲目」佔位圖
    const warmPlayIds = uniqueTourSongs.filter(canPlay).map(s => s.id);
    // 同一首歌只在第一個出現的分組列出，後面的分組在進度條旁註明「已列在 01」
    const placedIn = new Map();
    (tour.groups || []).forEach((g, gi) => (g.songs || []).forEach(id => { if (SONG_BY_ID.has(id) && !placedIn.has(id)) placedIn.set(id, gi); }));
    const groupNo = gi => String(gi + 1).padStart(2, "0");
    const groupCount = (tour.groups || []).length;
    const shelfCard = (s, badge) => `<li><a class="card" href="song/${s.id}/" data-id="${s.id}">${thumbHtml(s, 320, 180, true)}${badge ? `<span class="tour-thumb-tag">${esc(badge)}</span>` : ""}<span class="card-text"><span class="card-ja" lang="ja">${esc(s.ja)}</span><span class="card-sub"><span>${esc(subOf(s))}</span><span class="acts">${actIcons(s)}</span></span></span></a></li>`;
    const shelvesHtml = (tour.groups || []).map((g, gi) => {
      const gSongs = (g.songs || []).map(id => SONG_BY_ID.get(id)).filter(Boolean);
      const own = gSongs.filter(s => placedIn.get(s.id) === gi);
      const ordered = [...own.filter(s => !s.upcoming), ...own.filter(s => s.upcoming)];
      const elsewhere = gSongs.filter(s => placedIn.get(s.id) !== gi);
      const note = [...new Set(elsewhere.map(s => placedIn.get(s.id)))].map(k => fmt(UI.alsoIn, elsewhere.filter(s => placedIn.get(s.id) === k).map(s => `〈${s.ja}〉`).join(""), groupNo(k))).join(UI.sep);
      const sid = `shelf-${g.id}`;
      return `<section class="tour-shelf" id="group-${esc(g.id)}" aria-labelledby="groupH-${esc(g.id)}">
          <div class="tour-shelf-head">
            <div class="tour-shelf-copy">
              <h3 id="groupH-${esc(g.id)}"><span class="tour-tier">${groupNo(gi)}</span>${esc(g.short[L.code])}<span class="count">${esc(fmt(UI.songs, own.length))}</span></h3>
              <p class="sec-sub">${esc(g.sub[L.code])}</p>
            </div>
            ${playBtn(gSongs.filter(canPlay).map(s => s.id), UI.play, false)}
          </div>
          <ul class="shelf" id="${sid}" data-shelf>${ordered.map(s => shelfCard(s, g.badges && g.badges[s.id] && g.badges[s.id][L.code])).join("")}</ul>
          <div class="shelf-nav">
            <div class="shelf-hint">
              <span class="shelf-track" aria-hidden="true"><span class="shelf-thumb"></span></span>
              ${note ? `<span class="tour-shelf-note">${esc(note)}</span>` : ""}
            </div>
            <div class="shelf-btns">
              <button type="button" class="round-btn" data-dir="-1" aria-label="${esc(UI.prev)}" aria-controls="${sid}" disabled><span><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M14.5 6l-6 6 6 6"/></svg></span></button>
              <button type="button" class="round-btn" data-dir="1" aria-label="${esc(UI.next)}" aria-controls="${sid}"><span><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M9.5 6l6 6-6 6"/></svg></span></button>
            </div>
          </div>
        </section>`;
    }).join("");

    // ③ 更多翻唱：預熱沒列到的翻唱，接著預熱的編號往下分層（有固定應援 → 唱過現場 → 翻唱專輯 → 其他，依年份新到舊）
    // 每首翻唱在整頁只出現一次：預熱＋這裡＝本站全部翻唱
    const ALL_COVERS = SONGS.filter(s => s.cover);
    const restCovers = ALL_COVERS.filter(s => !placedIn.has(s.id));
    const warmCoverCnt = ALL_COVERS.length - restCovers.length;
    const coverTier = s => (!s.hold ? 1 : hasLive(s) ? 2 : s.album ? 3 : 4);
    const tierDefs = [1, 2, 3, 4].map(n => ({
      n,
      id: `covers-t${n}`,
      title: UI[`t${n}`],
      sub: UI[`t${n}s`],
      songs: restCovers.filter(s => coverTier(s) === n).sort((x, y) => (n === 4 ? y.date.localeCompare(x.date) : x.date.localeCompare(y.date)))
    })).filter(t => t.songs.length);
    tierDefs.forEach((t, i) => { t.no = String(groupCount + i + 1).padStart(2, "0"); });
    // 只剩一層時不再多一個重複的小標題，說明和連播按鈕直接放在段落標題
    const singleTier = tierDefs.length === 1 ? tierDefs[0] : null;
    const tierRows = list => list.map(s => songRow(s)).join("");
    const tierBody = t => {
      if (t.n !== 4) return `<ul class="songs tour-songs">${tierRows(t.songs)}</ul>`;
      const years = [...new Set(t.songs.map(s => s.date.slice(0, 4)))];
      const yearBlock = y => `<h4 class="tour-year">${esc(fmt(UI.year, y))}</h4><ul class="songs tour-songs">${tierRows(t.songs.filter(s => s.date.startsWith(y)))}</ul>`;
      const recent = years.slice(0, 2), older = years.slice(2);
      const olderCnt = t.songs.filter(s => older.includes(s.date.slice(0, 4))).length;
      return recent.map(yearBlock).join("") + (older.length
        ? `<details class="tour-more tour-older"><summary><span class="tour-more-show">${esc(fmt(UI.older, olderCnt))}</span><span class="tour-more-hide">${esc(UI.olderHide)}</span></summary>${older.map(yearBlock).join("")}</details>`
        : "");
    };
    const coversHtml = tierDefs.map(t => `<section class="tour-cover-tier" id="${t.id}" aria-labelledby="${t.id}H">
        <div class="tour-group-head">
          <div class="tour-group-copy">
            <span class="tour-tier" aria-hidden="true">${t.no}</span>
            <div>
              <h3 id="${t.id}H">${esc(t.title)}<span class="count">${esc(fmt(UI.songs, t.songs.length))}</span></h3>
              <p class="sec-sub">${esc(t.sub)}</p>
            </div>
          </div>
          ${playBtn(t.songs.filter(canPlay).map(s => s.id), UI.playTier)}
        </div>
        ${tierBody(t)}
      </section>`).join("");

    // ② 各場歌單：歌單項目可以是歌曲 ID，或本站還沒收錄的 { ja: "曲名" }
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
    // 同一個場館連續的場次歸成一組，依序標 Day 1、Day 2…
    const cityGroups = [];
    for (const sh of shows) {
      const last = cityGroups[cityGroups.length - 1];
      if (last && last.venue === sh.venue.ja) last.shows.push(sh);
      else cityGroups.push({ venue: sh.venue.ja, city: sh.city[L.code], venueName: sh.venue[L.code], shows: [sh] });
    }
    const dayHtml = (sh, di, multi) => {
      const dateDisp = `${fmtDate(sh.date)}${L.code === "en" ? ` (${sh.day.en})` : `（${sh.day[L.code]}）`}`;
      const label = multi ? `<span class="tour-day-label">${esc(fmt(UI.day, di + 1))}</span>` : "";
      const note = sh.note && sh.note[L.code] ? `<span class="tour-show-note">${esc(sh.note[L.code])}</span>` : "";
      const head = `<span class="tour-day-top">${label}<strong class="tour-day-date">${esc(dateDisp)}</strong>${note}</span><span class="tour-day-time">OPEN ${esc(sh.open)} / START ${esc(sh.start)}</span>`;
      const main = (sh.songs || []).map(entryOf), enc = (sh.encore || []).map(entryOf);
      const cal = sh.date >= todayIso ? calFor(sh, multi ? `${sh.city[L.code]} ${fmt(UI.day, di + 1)}` : sh.city[L.code]) : "";
      if (!main.length) {
        const state = sh.date >= todayIso ? UI.pending : UI.tba;
        return `<div class="tour-day is-pending" id="show-${esc(sh.id)}">${head}<span class="tour-day-state">${esc(state)}</span>${cal}</div>`;
      }
      const ids = [...main, ...enc].filter(e => canPlay(e.song)).map(e => e.song.id);
      const src = sh.source && sh.source.url ? `<a class="tour-source" href="${esc(sh.source.url)}" target="_blank" rel="noopener">${esc(UI.source)}：${esc(sh.source.name || sh.source.url)} ↗</a>` : "";
      const encHtml = enc.length ? `<li class="tour-encore">${esc(UI.encore)}</li>${enc.map((e, i) => setlistItem(e, main.length + i + 1)).join("")}` : "";
      return `<details class="tour-day" id="show-${esc(sh.id)}">
        <summary>${head}<span class="tour-day-state is-ready">${esc(fmt(UI.published, main.length + enc.length))}</span></summary>
        <div class="tour-day-body">
          <div class="tour-day-actions">${playBtn(ids, UI.playShow)}${src}</div>${cal}
          <ol class="songs tour-setlist">${main.map((e, i) => setlistItem(e, i + 1)).join("")}${encHtml}</ol>
        </div>
      </details>`;
    };
    const coreSongs = coreKeys.map(k => SONG_BY_ID.get(k)).filter(Boolean);
    const coreHtml = coreSongs.length ? `<details class="tour-day tour-core" id="show-core">
        <summary><span class="tour-day-top"><strong class="tour-day-date">${esc(UI.core)}</strong></span><span class="tour-day-time">${esc(fmt(UI.coreSub, publishedShows.length))}</span><span class="tour-day-state is-ready">${esc(fmt(UI.coreSum, coreSongs.length))}</span></summary>
        <div class="tour-day-body">
          <div class="tour-day-actions">${playBtn(coreSongs.filter(canPlay).map(s => s.id), UI.play)}</div>
          <ul class="songs tour-songs">${coreSongs.map(s => songRow(s)).join("")}</ul>
        </div>
      </details>` : "";
    const VENUE_VIEW_URLS = {
      "有明アリーナ": "https://twconcertview.com/3d/ariake-arena-tokyo"
    };
    const citiesHtml = cityGroups.map(cg => {
      // 有自己的 3D 場館頁（場次的 venue3d）就連站內的，沒有才連外部的參考網站
      const own = cg.shows.map(sh => sh.venue3d).find(Boolean);
      const viewUrl = own ? `venue/${own}/` : VENUE_VIEW_URLS[cg.venue];
      const viewLink = own ? `<a class="tour-venue-3d" href="${esc(viewUrl)}">${esc(UI.view3dOwn)}</a>`
        : viewUrl ? `<a class="tour-venue-3d" href="${esc(viewUrl)}" target="_blank" rel="noopener">${esc(UI.view3d)} ↗</a>` : "";
      return `<section class="tour-city" id="city-${esc(cg.shows[0].id)}" aria-label="${esc(cg.city)}">
        <h3 class="tour-city-h"><span class="tour-city-name">${esc(cg.city)}</span><span class="tour-city-venue" lang="ja">${esc(cg.venueName)}</span>${viewLink}</h3>
        <div class="tour-days">${cg.shows.map((sh, di) => dayHtml(sh, di, cg.shows.length > 1)).join("")}</div>
      </section>`;
    }).join("");

    const tipsHtml = (tc.tips || []).map(r => `<article class="guide-pill"><h3>${esc(r.title)}</h3><p>${esc(r.body)}</p></article>`).join("");
    const faqHtml = (tc.faqs || []).map(f => `<details class="faq-item"><summary>${esc(f.q)}</summary><p>${esc(f.a)}</p></details>`).join("");
    const cityCount = new Set(shows.map(sh => sh.city.ja)).size;
    const metaLine = shows.length ? fmt(UI.dates, fmtDate(shows[0].date), fmtDate(shows[shows.length - 1].date, L.code === "en"), cityCount, shows.length) : "";
    const statusLine = publishedShows.length ? fmt(UI.statusN, publishedShows.length, shows.length) : UI.status0;
    const stepHead = (n, id, title, sub, side = "") => `<div class="tour-step-head">
          <span class="tour-step" aria-hidden="true">${n}</span>
          <div class="tour-step-copy">
            <h2 id="${id}"><span class="sr-only">${esc(fmt(UI.step, n))}：</span>${esc(title)}</h2>
            <p class="sec-sub">${esc(sub)}</p>
          </div>
          ${side}
        </div>`;

    // 本頁導覽：大段落（預熱、各場歌單、全部翻唱…）＋小段落（城市、翻唱分層）；data-label 給手機浮動按鈕顯示目前在哪一段
    const railLink = (id, label, top) => `<a href="${rest}#${id}" data-sec="${id}" data-label="${esc(label)}">${top ? `<span class="tour-rail-dot" aria-hidden="true"></span>` : ""}<span>${esc(label)}</span></a>`;
    const railSub = subs => subs.length ? `<ol class="tour-rail-sub">${subs.map(([id, label]) => `<li>${railLink(id, label, false)}</li>`).join("")}</ol>` : "";
    const railTop = (id, label, subs = []) => `<li class="tour-rail-item">${railLink(id, label, true)}${railSub(subs)}</li>`;
    const railHtml = `<nav class="tour-rail" id="tourRail" aria-label="${esc(UI.nav)}">
          <div class="tour-rail-head"><span>${esc(UI.nav)}</span><span class="tour-rail-pct" id="tourRailPct" aria-hidden="true">0%</span></div>
          <ol class="tour-rail-list">
            ${railTop("warmup", tc.warmTitle)}
            ${railTop("shows", tc.showsTitle, cityGroups.map(cg => [`city-${cg.shows[0].id}`, cg.city]))}
            ${railTop("covers", UI.covers)}
            ${railTop("tips", tc.tipsTitle)}
            ${railTop("faq", tc.faqTitle)}
          </ol>
        </nav>`;

    // 開演倒數橫幅：場次資料放 JSON，由頁面腳本挑最近的一場；沒有 JS 或全部演完時不顯示
    const countData = {
      shows: cityGroups.flatMap(cg => cg.shows.map((sh, di) => ({
        at: `${sh.date}T${sh.start}:00+09:00`,
        start: sh.start,
        name: cg.shows.length > 1 ? `${cg.city} ${fmt(UI.day, di + 1)}` : cg.city,
        meta: [`${fmtDate(sh.date, false)}${L.code === "en" ? ` (${sh.day.en})` : `（${sh.day[L.code]}）`}`, sh.venue[L.code], `START\u00a0${sh.start}`].join(COUNT_T.sep)
      }))),
      t: COUNT_T
    };
    const countHtml = shows.length ? `<aside class="tour-count" id="tourCount" aria-label="${esc(UI.cdTitle)}" hidden>
          <div class="tour-count-info">
            <span class="tour-count-lead" id="tourCountLead"></span>
            <strong class="tour-count-name" id="tourCountName"></strong>
            <span class="tour-count-meta" id="tourCountMeta"></span>
          </div>
          <p class="tour-count-big"><span class="tour-count-pre" id="tourCountPre"></span><strong class="tour-count-num" id="tourCountNum"></strong><span class="tour-count-unit" id="tourCountUnit"></span></p>
          <div class="tour-count-bar" id="tourCountBar" role="progressbar" aria-label="${esc(UI.cdTitle)}" aria-valuemin="0" aria-valuemax="100"><span class="tour-count-fill" id="tourCountFill"></span></div>
          <script type="application/json" id="tourCountData">${json(countData)}</script>
        </aside>` : "";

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
    const wishItemHtml = e => {
      if (e.song) {
        const s = e.song;
        const subText = e.note || subOf(s);
        return `<li><a class="tour-wish-card" href="song/${s.id}/" data-wish-id="${s.id}">${thumbHtml(s, 80, 45, true)}<span class="tour-wish-meta"><span class="tour-wish-ja" lang="ja">${esc(s.ja)}</span><span class="tour-wish-sub"><span>${esc(subText)}</span>${penDots(s)}</span></span><span class="acts">${actIcons(s)}</span></a></li>`;
      }
      const subText = e.note || UI.notOnSite;
      return `<li><span class="tour-wish-card is-plain" data-wish-text="${esc(e.text)}"><span class="thumb thumb-ph" aria-hidden="true"><span>${esc(UI.notOnSite)}</span></span><span class="tour-wish-meta"><span class="tour-wish-ja">${esc(e.text)}</span><span class="tour-wish-sub"><span>${esc(subText)}</span></span></span></span></li>`;
    };
    const wishlistHtml = wishCfg && wishEntries.length ? `<aside class="tour-wish" id="tourWishlist" aria-labelledby="tourWishH">
          <div class="tour-wish-head">
            <div class="tour-wish-copy">
              <h3 id="tourWishH">${esc(wishCfg.title[L.code])}<span class="count">${esc(fmt(UI.songs, wishEntries.length))}</span></h3>
              <p class="sec-sub">${esc(wishCfg.sub[L.code])}</p>
            </div>
            ${playBtn(wishPlayIds, UI.play)}
          </div>
          <ul class="tour-wish-list">${wishEntries.map(wishItemHtml).join("")}</ul>
        </aside>` : "";

    const tourMainHtml = `<main class="col tour-main" id="main">
      <nav class="tour-crumb" aria-label="Breadcrumb">
        <a href="./">${esc(L.name)}</a>
        <span aria-hidden="true">/</span>
        <span aria-current="page">${esc(tc.shortName)}</span>
      </nav>

      <section class="tour-hero" aria-labelledby="tourH">
        <span class="tour-badge">${esc(tc.badge)}</span>
        <h1 id="tourH">${esc(tc.name)}</h1>
        <p class="tour-meta">${esc(metaLine)}<span class="tour-meta-status">${esc(statusLine)}</span></p>
        <p class="tour-lead">${esc(tc.heroLead)}</p>
        <div class="tour-cta">
          ${warmPlayIds.length ? `<a class="btn primary tour-cta-main" href="${esc(playHref(warmPlayIds))}">${playIco}<span>${esc(UI.playAll)}</span></a>` : ""}
          <a class="tint-link" href="${rest}#shows">${esc(UI.toShows)}${arrow}</a>
        </div>
        ${countHtml}
      </section>

      <div class="tour-body">
        ${railHtml}
        <div class="tour-content">
          <section class="tour-sec" id="warmup" aria-labelledby="warmH">
            ${stepHead(1, "warmH", tc.warmTitle, tc.warmSub)}
            <div class="tour-shelves">${shelvesHtml}</div>
            ${wishlistHtml}
          </section>

          <section class="tour-sec" id="shows" aria-labelledby="showsH">
            ${stepHead(2, "showsH", tc.showsTitle, tc.showsSub)}
            ${coreHtml}
            <div class="tour-cities">${citiesHtml}</div>
            <p class="tour-note">${esc(UI.jst)}</p>
          </section>

          <section class="tour-sec" id="covers" aria-labelledby="coversH">
            <div class="sec-head"><div><h2 id="coversH">${esc(UI.covers)}<span class="count">${esc(fmt(UI.songs, restCovers.length))}</span></h2><p class="sec-sub">${esc(fmt(UI.coversSub, restCovers.length, warmCoverCnt, ALL_COVERS.length))}${singleTier ? esc(UI.sep2 + singleTier.sub) : ""}</p></div>${singleTier ? playBtn(singleTier.songs.filter(canPlay).map(s => s.id), UI.playTier) : ""}</div>
            <div class="tour-cover-tiers">${singleTier ? `<div class="tour-cover-tier" id="${singleTier.id}">${tierBody(singleTier)}</div>` : coversHtml}</div>
          </section>

          <section class="tour-sec" id="tips" aria-labelledby="tipsH">
            <div class="sec-head"><h2 id="tipsH">${esc(tc.tipsTitle)}</h2></div>
            <div class="home-guide-grid">${tipsHtml}</div>
            <a class="tint-link guide-entry-link" href="guide/">${esc(GC.linkTour)}${arrow}</a>
          </section>

          <section class="faq tour-sec" id="faq" aria-labelledby="faqH">
            <h2 id="faqH">${esc(tc.faqTitle)}</h2>
            <div class="faq-list">${faqHtml}</div>
          </section>

          <div class="tour-foot-cta">
            <a class="tint-link" href="./">${esc(tc.backHomeBtn)}${arrow}</a>
          </div>
        </div>
      </div>

      <button type="button" class="tour-fab" id="tourFab" aria-controls="tourRail" aria-expanded="false" aria-label="${esc(UI.nav)}">
        <svg class="tour-fab-ring" viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="9"/><circle id="tourFabRing" cx="12" cy="12" r="9" stroke-dasharray="56.55" stroke-dashoffset="56.55"/></svg>
        <span class="tour-fab-label" id="tourFabLabel">${esc(tc.warmTitle)}</span>
        <svg class="tour-fab-chev" viewBox="0 0 24 24" aria-hidden="true"><path d="M7 14l5-5 5 5"/></svg>
      </button>
    </main>`;

    let tourHtml = page(tpl, L, T, { rest, base: "../../", title: tc.title, desc: tc.desc, ld: tourLd });
    tourHtml = mustReplace(tourHtml, '<body>', '<body class="on-tour">', "tour <body>");
    tourHtml = mustReplace(tourHtml, /<canvas id="fx"[\s\S]*?<div class="shell">/, '<div class="shell">', "tour strip canvases");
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
  homeHtml = mustReplace(homeHtml, '<section class="tour-cd-sec" id="tourBanner" hidden></section>', () => homeCdHtml, "home #tourBanner");
  write(`${L.dir}index.html`, homeHtml);

  // ── 3D 場館頁（venue/<id>/）：獨立靜態頁，不載主站腳本；頁面腳本和資料內嵌，3D 另外載 ──
  //    版面：麵包屑 → 標題 → 左邊 3D（底下固定準確度聲明）、右邊選座位＋資訊卡＋迷你座位圖＋側面視線圖 → 在這裡的場次 → 常見問題
  for (const venue of VENUES) {
    const tour = venueTour(venue);
    const prod = tour && PRODUCTIONS[tour.production || tour.id];
    const VC = VENUE_COPY[L.code];
    if (!prod || !VC) continue;
    const rest = `venue/${venue.id}/`;
    const url = home + rest;
    if (L.code === "zh") urls.push(rest);
    const vf = (str, ...a) => String(str).replace(/\{(\d)\}/g, (m, i) => a[+i]);
    const vName = venue.name[L.code], vCity = venue.city[L.code];
    const title = vf(VC.title, vName), desc = vf(VC.desc, vName, vCity);
    const tc = tour.copy[L.code];
    const tourRest = `tour/${tour.id}/`;
    const shows = (tour.shows || []).filter(sh => sh.venue3d === venue.id);

    // 迷你座位圖：看台照這個配置（可動席收起來的不畫）＋地板區＋舞台＋目前座位的點
    const seats = VENUE.allSeats(venue, prod);
    const S = 4, MW = venue.shell.walls.x + 4, MD = venue.shell.walls.z + 4;
    const mx = x => +((x + MW) * S).toFixed(1), mz = z => +((z + MD) * S).toFixed(1);
    const floorGroups = [...new Set(seats.filter(s => s.kind === "floor").map(s => s.block))].map(b => {
      const ss = seats.filter(s => s.block === b);
      const x0 = Math.min(...ss.map(s => s.x)) - .3, x1 = Math.max(...ss.map(s => s.x)) + .3;
      const z0 = Math.min(...ss.map(s => s.z)) - .45, z1 = Math.max(...ss.map(s => s.z)) + .45;
      return `<g class="vm-block vm-floorblock" data-block="${b}" data-level="1F" tabindex="0" role="button" aria-label="${esc(`${VC.floor} ${b}`)}"><rect class="vm-floor-seats" x="${mx(x0)}" y="${mz(z0)}" width="${((x1 - x0) * S).toFixed(1)}" height="${((z1 - z0) * S).toFixed(1)}" rx="3"/><text class="vm-label" x="${mx((x0 + x1) / 2)}" y="${mz((z0 + z1) / 2)}" text-anchor="middle" dominant-baseline="central">${b}</text></g>`;
    }).join("");
    const st = prod.stage, sz0 = -venue.floor.d / 2 + st.setback;
    const stageSvg = `<rect class="vm-stage" x="${mx(-st.w / 2)}" y="${mz(sz0)}" width="${st.w * S}" height="${st.d * S}" rx="4"/><text class="vm-stage-label" x="${mx(0)}" y="${mz(sz0 + st.d / 2)}" text-anchor="middle" dominant-baseline="central">${esc(VC.stageMark)}</text>`;
    const markSvg = `<g id="vmMark" class="vm-mark" style="display:none"><circle r="9"/><circle r="4"/></g>`;
    // 展覽館只用一部分（製作有 partition）：畫出隔間牆，圖裁到牆為止
    const ar = VENUE.area(venue, prod);
    const wallSvg = ar.wall != null ? `<line class="vm-partition" x1="${mx(-venue.shell.walls.x)}" y1="${mz(ar.wall)}" x2="${mx(venue.shell.walls.x)}" y2="${mz(ar.wall)}"/>` : "";
    let mapHtml = VENUE.mapSvg(venue, { seats, scale: S, lang: L.code, label: vf(VC.mapAlt, vName), extra: wallSvg + stageSvg + floorGroups + markSvg });
    if (ar.wall != null) mapHtml = mapHtml.replace(/viewBox="0 0 ([\d.]+) [\d.]+"/, (m, w) => `viewBox="0 0 ${w} ${mz(ar.wall + 2)}"`);
    mapHtml = mapHtml.replace('role="img"', `role="group" data-scale="${S}"`);
    // 舞台後方的區（可能不賣）在圖上淡一點
    for (const b of (VENUE.layout(venue, prod).behind || [])) mapHtml = mapHtml.replace(`class="vm-block" data-block="${b}"`, `class="vm-block is-behind" data-block="${b}"`);

    const arrowV = `<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M9.5 6l6 6-6 6"/></svg>`;
    const fmtShow = sh => L.code === "en" ? `${sh.date.replace(/-/g, ".")} (${sh.day.en}) · START ${sh.start}` : `${sh.date.replace(/-/g, ".")}（${sh.day[L.code]}）START ${sh.start}`;
    const showsHtml = shows.length ? `<section class="venue-shows" aria-labelledby="venueShowsH">
        <h2 id="venueShowsH">${esc(VC.shows)}</h2>
        <ul class="venue-show-list">${shows.map(sh => `<li><a class="venue-show" href="${tourRest}#show-${esc(sh.id)}"><span class="venue-show-date">${esc(fmtShow(sh))}</span><span class="venue-show-name">${esc(tc.name)}${sh.note && sh.note[L.code] ? `<small>${esc(sh.note[L.code])}</small>` : ""}</span>${arrowV}</a></li>`).join("")}</ul>
        <p class="venue-links"><a class="tint-link" href="${tourRest}">${esc(VC.toTour)}${arrowV}</a><a class="tint-link" href="guide/#check">${esc(VC.toCheck)}${arrowV}</a>${VENUES.length > 1 ? `<a class="tint-link" href="venue/">${esc(VC.listMore)}${arrowV}</a>` : ""}</p>
      </section>` : "";
    const faqHtml = `<section class="faq venue-faq" aria-labelledby="venueFaqH">
        <h2 id="venueFaqH">${esc(VC.faqTitle)}</h2>
        <div class="faq-list">${VC.faqs.map(f => `<details class="faq-item"><summary>${esc(f.q)}</summary><p>${esc(f.a)}</p></details>`).join("")}</div>
      </section>`;
    const stepBtn = (which, d, lbl) => `<button type="button" class="venue-step" data-step="${which}" data-d="${d}" aria-label="${esc(`${lbl}：${d < 0 ? VC.minus : VC.plus}`)}">${d < 0 ? "−" : "+"}</button>`;
    const RUNTIME_KEYS = ["ui", "reviewTag", "card", "cardDone", "cardAdo", "cardNote", "walk", "walking", "walkingGate", "countdown", "liveNow", "hintAdo", "delay", "delayVal", "delayNote", "clickNote", "adoSize", "adoSizeVal", "blocked", "blockedVal", "blockedNote", "screenFirst", "lookScreen", "lookCage", "play", "pause", "cues", "songNone", "videoLoading", "videoFail", "muted", "floor", "seatStand", "seatFloor", "notFound", "rowHint", "rowRange", "toCage", "toScreen", "dir", "ahead", "right", "left", "down", "up", "eyeH", "eyeVal", "ticket", "gate", "gateVal", "predicted", "approx", "behind", "floorNote", "noTicket", "copy", "copied", "noGl", "reduced", "hint", "hintOver", "sideAlt"];
    // 演出用的歌：這個巡演的預熱歌單（有逐句歌詞的），每首帶手燈色、拍點、副歌高潮；歌詞檔（lyrics/<id>.json）選了才載
    // 手燈色是預測（PEN 開頭 ?）的歌照網站規則當成沒指定（藍色）
    const lenSec = x => { const m = String(x || "").match(/^(\d+):(\d\d)$/); return m ? +m[1] * 60 + +m[2] : 0; };
    const seenSong = new Set();
    const songGroups = (tour.groups || []).map(g => ({
      name: (g.short && (g.short[L.code] || g.short.zh)) || g.id,
      songs: (g.songs || []).map(id => SONG_BY_ID.get(id)).filter(x => x && !seenSong.has(x.id) && lyIndex[x.id] != null && x.yt && seenSong.add(x.id)).map(x => {
        const np = namePart(x, L.code), b = LYRICS.find(y => y.id === x.id);
        // 現場版：有現場影片和它的逐句歌詞（lyrics-live/）就預設放現場版；live 是這首的主影片本身就是現場
        const lv = x.liveVideo && liveHashes[x.id] ? { yt: x.liveVideo.yt, concert: x.liveVideo.concert || "", v: liveHashes[x.id] } : null;
        return {
          id: x.id, name: np ? `${x.ja}（${np}）` : x.ja, ja: x.ja, sub: np || "", yt: x.yt, pen: penOf(x).cols, beat: BEAT[x.id] || null, climax: CLIMAX[x.id] ?? null,
          ballad: (x.acts || []).length === 1 && x.acts[0] === "listen", hold: !!x.hold, dur: (b && +b.duration) || lenSec(x.len), v: mvHashes[x.id],
          q: [x.ja, x.zh, x.en, x.ro, x.id, ...(x.alias || [])].filter(Boolean).join("\n").toLowerCase(),
          live: lv, liveMain: !!x.live
        };
      })
    })).filter(g => g.songs.length);
    // 應援字幕：一排，換句時往上捲；全螢幕版面放在底下操控欄上方，舊版面放在 3D 畫面底部（影片在 3D 主螢幕裡，CSS3D）
    const captionHtml = `<p class="venue-caption" id="venueCaption" hidden><span class="venue-cue" id="venueCue" hidden></span><span class="venue-ticker"><span class="venue-ticker-in" id="venueTicker"><span class="venue-line" id="venueLine" lang="ja"></span><span class="venue-ly-sub" id="venueLySub" hidden></span></span></span></p>`;
    const cfg = {
      brand: L.name, tourName: tc.shortName, venueName: vName,
      // 座位心得（venues/notes/<id>.json，人工審核後才放）和投稿表單（同 app.js 的回報表單：歌曲欄放「座位心得＋座號」）
      notes: (() => { const f = path.join(root, "venues/notes", `${venue.id}.json`); return fs.existsSync(f) ? JSON.parse(fs.readFileSync(f, "utf8")) : []; })(),
      form: { url: REPORT_FORM, entry: "1258710218" },
      // 有預覽圖的區：複製連結時改用每區分享頁 venue/<場館>/b/<區>/（社群預覽會顯示那區看出去的畫面）
      shareBlocks: [...new Set(seats.map(s => s.block))].filter(b => venueOg(venue.id, b.toLowerCase())),
      venue: venue.id, prod: prod.id, lang: L.code, songs: songGroups, lyrics: `${L.dir ? "../" : ""}lyrics/`, lyricsLive: `${L.dir ? "../" : ""}lyrics-live/`,
      // 這個場館的場次（開演倒數、開演時間到了自動熄燈）；時間是日本時間
      shows: shows.map(sh => {
        const [, m, d] = sh.date.split("-").map(Number), day = sh.day[L.code];
        const label = L.code === "en" ? `${["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"][m - 1]} ${d} (${day}) ${sh.start} JST` : `${m}/${d}（${day}）${sh.start}`;
        return { date: sh.date, start: sh.start, label };
      }),
      asset: `${L.dir ? "../" : ""}assets/venue3d.js${VENUE3DV ? `?v=${VENUE3DV}` : ""}`,
      t: Object.fromEntries(RUNTIME_KEYS.map(k => [k, VC[k]]))
    };

    const venueMain = `<main class="col venue-main" id="main">
      <nav class="tour-crumb" aria-label="Breadcrumb">
        <a href="./">${esc(L.name)}</a><span aria-hidden="true">/</span>
        <a href="${tourRest}">${esc(tc.shortName)}</a><span aria-hidden="true">/</span>
        <span aria-current="page">${esc(VC.nav)}</span>
      </nav>
      <header class="venue-head">
        <span class="tour-badge">${esc(VC.badge)}</span>
        <h1>${esc(vf(VC.h1, vName))}</h1>
        <p class="venue-lead">${esc(VC.lead)}</p>
        <p class="venue-countdown" id="venueCountdown" aria-live="off" hidden></p>
      </header>

      <div class="venue-app">
        <section class="venue-view" aria-label="${esc(VC.nav)}">
          <div class="venue-stage" id="venueStage">
            <div class="venue-cmp-labels" id="venueCmpLabels" hidden aria-hidden="true"><span></span><span></span></div>
            <div class="venue-hud">
              <div class="venue-modes" role="group" aria-label="${esc(VC.mSeat)} / ${esc(VC.mOver)}">
                <button type="button" class="chip sm" data-mode="seat" aria-pressed="false">${esc(VC.mSeat)}</button>
                <button type="button" class="chip sm" data-mode="over" aria-pressed="true">${esc(VC.mOver)}</button>
                <button type="button" class="chip sm" data-mode="ado" aria-pressed="false">${esc(VC.mAdo)}</button>
              </div>
              <button type="button" class="chip sm venue-show-btn" id="venueShow" aria-pressed="false" title="${esc(VC.showLabel)}" hidden><span aria-hidden="true">✦</span> ${esc(VC.show)}</button>
              <p class="venue-hint" id="venueHint">${esc(VC.hintOver)}</p>
            </div>
            ${captionHtml}
            <p class="venue-loading" id="venueLoading">${esc(VC.loading)}</p>
            <div class="venue-fallback" id="venueFallback" hidden>
              <p id="venueFallbackMsg">${esc(VC.noGl)}</p>
              <button type="button" class="chip sm" id="venueOpen3d" hidden>${esc(VC.open3d)}</button>
            </div>
            <noscript><p class="venue-fallback">${esc(VC.noGl)}</p></noscript>
          </div>
          <p class="venue-disclaimer" id="venueDisclaimer"><strong>${esc(VC.predicted)}</strong>${esc(VC.disclaimer)}</p>
        </section>

        <aside class="venue-panel">
          <form class="venue-card venue-pick" id="venuePick" autocomplete="off">
            <h2>${esc(VC.pick)}</h2>
            <div class="venue-code">
              <label class="sr-only" for="venueCode">${esc(VC.code)}</label>
              <input id="venueCode" type="text" inputmode="text" enterkeyhint="go" spellcheck="false" placeholder="${esc(venue.example ? VC.codePh.replace("D 20 70", venue.example) : VC.codePh)}">
              <button type="submit" class="btn primary">${esc(VC.go)}</button>
            </div>
            <div class="venue-fields">
              <label class="venue-field"><span>${esc(VC.block)}</span><select id="venueBlock"></select></label>
              <div class="venue-field"><label for="venueRow">${esc(VC.row)}</label><span class="venue-stepper">${stepBtn("row", -1, VC.row)}<input id="venueRow" type="number" inputmode="numeric" min="1" max="99">${stepBtn("row", 1, VC.row)}</span></div>
              <div class="venue-field"><label for="venueNum">${esc(VC.num)}</label><span class="venue-stepper">${stepBtn("num", -1, VC.num)}<input id="venueNum" type="number" inputmode="numeric" min="1" max="999">${stepBtn("num", 1, VC.num)}</span></div>
            </div>
            <p class="venue-msg" id="venuePickMsg" role="alert" hidden></p>
          </form>

          <section class="venue-card venue-song" id="venueSong" aria-labelledby="venueSongH" hidden>
            <h2 id="venueSongH">${esc(VC.songTitle)}</h2>
            <p class="venue-song-lead">${esc(VC.songLead)}</p>
            <label class="venue-field"><span>${esc(VC.song)}</span><select id="venueSongSel"><option value="">${esc(VC.songNone)}</option>${songGroups.map(g => `<optgroup label="${esc(g.name)}">${g.songs.map(x => `<option value="${esc(x.id)}">${esc(x.name)}</option>`).join("")}</optgroup>`).join("")}</select></label>
            <div class="venue-song-ctl">
              <button type="button" class="btn primary" id="venueSongPlay" disabled>${esc(VC.play)}</button>
              <button type="button" class="chip sm" id="venueSongClimax" disabled>${esc(VC.toClimax)}</button>
              <span class="venue-song-time" id="venueSongTime" aria-hidden="true">0:00</span>
            </div>
            <div class="venue-song-ctl">
              <button type="button" class="chip sm" id="venueClick" aria-pressed="false">${esc(VC.click)}</button>
              <span class="venue-click-note" id="venueClickNote" aria-live="polite"></span>
            </div>
            <p class="venue-song-msg" id="venueSongMsg" role="status" hidden><span></span> <button type="button" class="chip sm" id="venueUnmute" hidden>${esc(VC.unmute)}</button></p>
            <p class="venue-song-note">${esc(VC.songNote)}</p>
          </section>

          <section class="venue-card venue-info is-empty" id="venueInfo" aria-live="polite" aria-labelledby="venueSeatName">
            <h2 id="venueSeatName">${esc(VC.pick)}</h2>
            <dl class="venue-stats" id="venueStats"></dl>
            <ul class="venue-notes" id="venueNotes" hidden></ul>
            <fieldset class="venue-eye">
              <legend>${esc(VC.eyeLabel)}</legend>
              <label><input type="radio" name="venueEye" value="stand" checked><span>${esc(VC.stand)}</span></label>
              <label><input type="radio" name="venueEye" value="sit"><span>${esc(VC.sit)}</span></label>
              <p>${esc(VC.sitNote)}</p>
              <label class="venue-height"><span>${esc(VC.myHeight)}</span><input id="venueHeight" type="number" inputmode="numeric" min="120" max="210" step="1" placeholder="${esc(VC.heightPh)}"><span>${esc(VC.cm)}</span></label>
            </fieldset>
            <figure class="venue-side-fig">
              <svg class="venue-side" id="venueSide" role="img" viewBox="0 0 320 150" aria-label="${esc(VC.side)}"></svg>
              <figcaption>${esc(VC.side)}</figcaption>
            </figure>
            <section class="venue-reviews" id="venueReviews" aria-labelledby="venueReviewsH" hidden>
              <h3 id="venueReviewsH">${esc(VC.reviews)}</h3>
              <ul id="venueReviewList"></ul>
              <p class="venue-reviews-empty" id="venueReviewEmpty">${esc(VC.reviewsNone)}</p>
              <p class="venue-reviews-foot">${esc(VC.reviewsNote)} <a id="venueReviewLink" href="${esc(REPORT_FORM)}" target="_blank" rel="noopener">${esc(VC.reviewsWrite)}</a></p>
            </section>
            <form class="venue-cmp" id="venueCmp" autocomplete="off">
              <label for="venueVs">${esc(VC.cmpTitle)}</label>
              <div class="venue-cmp-row">
                <input id="venueVs" type="text" inputmode="text" enterkeyhint="go" placeholder="${esc(venue.example ? VC.cmpPh.replace(/[A-Z] ?\d+ \d+/, venue.example) : VC.cmpPh)}">
                <button type="submit" class="chip sm">${esc(VC.cmpGo)}</button>
                <button type="button" class="chip sm" id="venueVsClear" hidden>${esc(VC.cmpClear)}</button>
              </div>
              <p class="venue-cmp-msg" id="venueVsMsg" role="status" hidden></p>
              <div class="venue-cmp-scroll"><table class="venue-cmp-table" id="venueCmpTable" hidden></table></div>
            </form>
            <button type="button" class="chip sm venue-copy" id="venueCopy"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M10 14a4 4 0 0 0 5.7 0l3-3a4 4 0 0 0-5.7-5.7l-1 1M14 10a4 4 0 0 0-5.7 0l-3 3a4 4 0 0 0 5.7 5.7l1-1"/></svg><span>${esc(VC.copy)}</span></button>
            <button type="button" class="chip sm venue-copy" id="venueCardBtn" hidden><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 7h3l2-2.5h6L17 7h3v12H4z"/><circle cx="12" cy="13" r="3.6"/></svg><span>${esc(VC.card)}</span></button>
          </section>

          <figure class="venue-card venue-map-wrap">
            ${mapHtml}
            <figcaption>${esc(VC.map)}</figcaption>
          </figure>
        </aside>
      </div>

      ${showsHtml}
      ${faqHtml}
      <script type="application/json" id="venueCfg">${json(cfg)}</script>
    </main>`;

    // ── 全螢幕版面（VENUE_FULL）：場館畫面佔滿整頁，左上座位圖＋座位、右上選單＋調整＋視角，底下是座位面板 ──
    //    元素 id 跟舊版面一樣（js/venue-page.js 共用），另外加 vf-* 的浮動殼；常見問題搬到場館列表頁，場次、巡演連到別頁
    const UI = VC.ui;
    const ICO = {
      menu: `<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 7h16M4 12h16M4 17h16"/></svg>`,
      close: `<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M6 6l12 12M18 6L6 18"/></svg>`,
      edit: `<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 20h4L19 9l-4-4L4 16v4zM13.5 6.5l4 4"/></svg>`,
      swap: `<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 8h14l-4-4M20 16H6l4 4"/></svg>`,
      tune: `<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 7h9M17 7h3M4 17h3M11 17h9"/><circle cx="15" cy="7" r="2"/><circle cx="9" cy="17" r="2"/></svg>`,
      hide: `<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 9V4h5M15 4h5v5M20 15v5h-5M9 20H4v-5"/></svg>`,
      chev: `<svg class="vf-chev" viewBox="0 0 24 24" aria-hidden="true"><path d="M6 9l6 6 6-6"/></svg>`,
      seat: `<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M7 4v8h10V4M5 12h14v3H5zM7 15v5M17 15v5"/></svg>`,
      over: `<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 4l8 4-8 4-8-4zM4 12l8 4 8-4M4 16l8 4 8-4"/></svg>`,
      ado: `<svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="7" r="3"/><path d="M6 20c0-3.6 2.7-6 6-6s6 2.4 6 6"/></svg>`,
      link: `<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M10 14a4 4 0 0 0 5.7 0l3-3a4 4 0 0 0-5.7-5.7l-1 1M14 10a4 4 0 0 0-5.7 0l-3 3a4 4 0 0 0 5.7 5.7l1-1"/></svg>`,
      camera: `<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 7h3l2-2.5h6L17 7h3v12H4z"/><circle cx="12" cy="13" r="3.6"/></svg>`,
      up: `<svg class="vf-chev" viewBox="0 0 24 24" aria-hidden="true"><path d="M6 15l6-6 6 6"/></svg>`,
      search: `<svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="11" cy="11" r="6"/><path d="M20 20l-4.5-4.5"/></svg>`,
      x: `<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M7 7l10 10M17 7L7 17"/></svg>`,
      play: `<svg class="ico-play" viewBox="0 0 24 24" aria-hidden="true"><path d="M8 5.5v13l10-6.5z"/></svg><svg class="ico-pause" viewBox="0 0 24 24" aria-hidden="true"><path d="M8.5 5.5v13M15.5 5.5v13"/></svg>`,
      climax: `<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 6l7 6-7 6zM13 6l7 6-7 6z"/></svg>`,
      note: `<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M9 18V6l10-2v12"/><circle cx="6.5" cy="18" r="2.5"/><circle cx="16.5" cy="16" r="2.5"/></svg>`
    };
    const fullVenues = VENUES.filter(v => { const t = venueTour(v); return t && PRODUCTIONS[t.production || t.id]; });
    const vfStep = (id, lbl, which, inputHtml) => `<div class="vf-step-box"><label for="${id}">${esc(lbl)}</label><span class="vf-stepper"><button type="button" data-${which === "zoom" ? "zoom" : "step"}="${which === "zoom" ? "-1" : which}"${which === "zoom" ? "" : ` data-d="-1"`} aria-label="${esc(`${lbl}：${VC.minus}`)}">−</button>${inputHtml}<button type="button" data-${which === "zoom" ? "zoom" : "step"}="${which === "zoom" ? "1" : which}"${which === "zoom" ? "" : ` data-d="1"`} aria-label="${esc(`${lbl}：${VC.plus}`)}">+</button></span></div>`;
    const modeBtn = (m, label, ico, on) => `<button type="button" class="vf-mode" data-mode="${m}" aria-pressed="${on}">${ico}<span>${esc(label)}</span></button>`;
    const fullMain = `<main class="vf venue-app" id="main">
  <h1 class="sr-only">${esc(vf(VC.h1, vName))}</h1>
  <div class="venue-stage vf-stage" id="venueStage">
    <div class="venue-cmp-labels" id="venueCmpLabels" hidden aria-hidden="true"><span></span><span></span></div>
    <p class="venue-loading" id="venueLoading">${esc(VC.loading)}</p>
    <div class="venue-fallback" id="venueFallback" hidden>
      <p id="venueFallbackMsg">${esc(VC.noGl)}</p>
      <button type="button" class="vf-pill" id="venueOpen3d" hidden>${esc(VC.open3d)}</button>
    </div>
    <noscript><p class="venue-fallback">${esc(VC.noGl)}</p></noscript>
  </div>

  <div class="vf-ui" id="vfUi">
    <div class="vf-tl">
      <section class="vf-card vf-seatcard" aria-label="${esc(VC.map)}">
        <div class="vf-venue"><span>${esc(vName)}</span><span class="venue-tag">${esc(VC.predicted)}</span><button type="button" class="vf-mini" id="vfTlBtn" aria-expanded="true" aria-label="${esc(UI.minTl)}" title="${esc(UI.minTl)}" data-on="${esc(UI.minTl)}" data-off="${esc(UI.maxTl)}">${ICO.up}</button></div>
        <figure class="venue-map-wrap vf-map">
          ${mapHtml}
          <figcaption class="sr-only">${esc(VC.map)}</figcaption>
        </figure>
        <button type="button" class="vf-seatbtn" id="vfSeatBtn" aria-expanded="false" aria-controls="venuePick" title="${esc(UI.editSeat)}"><span id="venueSeatName">${esc(VC.pick)}</span>${ICO.edit}</button>
      </section>
      <form class="vf-pop vf-pick" id="venuePick" autocomplete="off" hidden>
        <h2>${esc(VC.pick)}</h2>
        <div class="venue-code">
          <label class="sr-only" for="venueCode">${esc(VC.code)}</label>
          <input id="venueCode" type="text" inputmode="text" enterkeyhint="go" spellcheck="false" placeholder="${esc(venue.example ? VC.codePh.replace("D 20 70", venue.example) : VC.codePh)}">
          <button type="submit" class="vf-go">${esc(VC.go)}</button>
        </div>
        <label class="venue-field"><span>${esc(VC.block)}</span><select id="venueBlock"></select></label>
        <p class="venue-msg" id="venuePickMsg" role="alert" hidden></p>
      </form>
      ${fullVenues.length > 1 ? `<button type="button" class="vf-pill" id="vfVenuesBtn" aria-expanded="false" aria-controls="vfVenues">${ICO.swap}<span>${esc(UI.switchVenue)}</span></button>
      <div class="vf-pop vf-venues" id="vfVenues" hidden>
        <ul>${fullVenues.map(v => `<li><a href="venue/${v.id}/"${v.id === venue.id ? ' aria-current="page"' : ""}><b>${esc(v.name[L.code])}</b><small>${esc(v.city[L.code])}</small></a></li>`).join("")}</ul>
        <a class="vf-pop-more" href="venue/">${esc(UI.venues)}</a>
      </div>` : ""}
    </div>

    <div class="vf-tr">
      <button type="button" class="vf-round" id="vfMenuBtn" aria-label="${esc(UI.menu)}" aria-expanded="false" aria-controls="vfMenu">${ICO.menu}</button>
      <button type="button" class="vf-round" id="vfTrBtn" aria-expanded="true" aria-label="${esc(UI.minTr)}" title="${esc(UI.minTr)}" data-on="${esc(UI.minTr)}" data-off="${esc(UI.maxTr)}">${ICO.up}</button>
      <button type="button" class="vf-pill" id="vfAdjustBtn" aria-expanded="false" aria-controls="vfAdjust">${ICO.tune}<span>${esc(UI.adjust)}</span><span class="vf-plus" aria-hidden="true">+</span></button>
      <div class="vf-pop vf-adjust" id="vfAdjust" hidden>
        <fieldset class="venue-eye">
          <legend>${esc(VC.eyeLabel)}</legend>
          <label><input type="radio" name="venueEye" value="stand" checked><span>${esc(VC.stand)}</span></label>
          <label><input type="radio" name="venueEye" value="sit"><span>${esc(VC.sit)}</span></label>
          <p>${esc(VC.sitNote)}</p>
          <label class="venue-height"><span>${esc(VC.myHeight)}</span><input id="venueHeight" type="number" inputmode="numeric" min="120" max="210" step="1" placeholder="${esc(VC.heightPh)}"><span>${esc(VC.cm)}</span></label>
        </fieldset>
        <div class="vf-adjust-row">
          <button type="button" class="vf-pill" id="venueClick" aria-pressed="false">${esc(VC.click)}</button>
          <span class="venue-click-note" id="venueClickNote" aria-live="polite"></span>
        </div>
      </div>
      <div class="vf-modes venue-modes" role="group" aria-label="${esc(UI.view)}">
        ${modeBtn("seat", VC.mSeat, ICO.seat, false)}${modeBtn("over", VC.mOver, ICO.over, true)}${modeBtn("ado", VC.mAdo, ICO.ado, false)}
      </div>
    </div>

    <p class="venue-hint vf-hint" id="venueHint">${esc(VC.hintOver)}</p>

    <div class="vf-bottom">
      ${captionHtml}
      <div class="vf-actions">
        <button type="button" class="vf-round vf-miniplay" id="vfMiniPlay" aria-pressed="false" aria-label="${esc(VC.play.replace(/^[^\p{L}\p{N}]+/u, ""))}" hidden>${ICO.play}</button>
        <button type="button" class="vf-pill vf-now" id="vfNowBtn" title="${esc(UI.openSong)}" hidden>${ICO.note}<span id="vfNowName"></span></button>
        <button type="button" class="vf-pill venue-show-btn" id="venueShow" aria-pressed="false" title="${esc(VC.showLabel)}" hidden><span aria-hidden="true">✦</span> ${esc(VC.show)}</button>
        <button type="button" class="vf-round" id="vfSheetBtn" aria-expanded="true" aria-controls="vfSheet" aria-label="${esc(UI.minSheet)}" title="${esc(UI.minSheet)}" data-on="${esc(UI.minSheet)}" data-off="${esc(UI.maxSheet)}">${ICO.chev}</button>
      </div>
      <section class="vf-sheet" id="vfSheet" aria-label="${esc(UI.tabSeat)}">
        <div class="vf-sheet-head">
          <div class="vf-tabs" role="tablist">
            <button type="button" role="tab" id="vfTabSeatBtn" data-tab="seat" aria-selected="true" aria-controls="vfTabSeat">${esc(UI.tabSeat)}</button>
            <button type="button" role="tab" id="vfTabSongBtn" data-tab="song" aria-selected="false" aria-controls="vfTabSong" tabindex="-1">${esc(UI.tabSong)}</button>
            <button type="button" role="tab" id="vfTabCmpBtn" data-tab="cmp" aria-selected="false" aria-controls="vfTabCmp" tabindex="-1">${esc(UI.tabCmp)}</button>
          </div>
          <button type="button" class="vf-more" id="vfMoreBtn" aria-expanded="false" data-on="${esc(UI.less)}" data-off="${esc(UI.more)}"><span>${esc(UI.more)}</span>${ICO.chev}</button>
        </div>

        <div class="vf-panel" id="vfTabSeat" role="tabpanel" aria-labelledby="vfTabSeatBtn">
          <section class="venue-info is-empty" id="venueInfo" aria-live="polite" aria-labelledby="venueSeatName">
            <dl class="venue-stats" id="venueStats"></dl>
            <div class="vf-steps">
              ${vfStep("venueRow", VC.row, "row", `<input id="venueRow" type="number" inputmode="numeric" min="1" max="99">`)}
              ${vfStep("venueNum", VC.num, "num", `<input id="venueNum" type="number" inputmode="numeric" min="1" max="999">`)}
              ${vfStep("vfZoom", UI.zoom, "zoom", `<output id="vfZoom" for="venueStage">1.0x</output>`)}
            </div>
            <div class="vf-extra">
              <ul class="venue-notes" id="venueNotes" hidden></ul>
              <figure class="venue-side-fig">
                <svg class="venue-side" id="venueSide" role="img" viewBox="0 0 320 150" aria-label="${esc(VC.side)}"></svg>
                <figcaption>${esc(VC.side)}</figcaption>
              </figure>
              <section class="venue-reviews" id="venueReviews" aria-labelledby="venueReviewsH" hidden>
                <h3 id="venueReviewsH">${esc(VC.reviews)}</h3>
                <ul id="venueReviewList"></ul>
                <p class="venue-reviews-empty" id="venueReviewEmpty">${esc(VC.reviewsNone)}</p>
                <p class="venue-reviews-foot">${esc(VC.reviewsNote)} <a id="venueReviewLink" href="${esc(REPORT_FORM)}" target="_blank" rel="noopener">${esc(VC.reviewsWrite)}</a></p>
              </section>
              <div class="vf-share">
                <button type="button" class="vf-pill venue-copy" id="venueCopy">${ICO.link}<span>${esc(VC.copy)}</span></button>
                <button type="button" class="vf-pill venue-copy" id="venueCardBtn" hidden>${ICO.camera}<span>${esc(VC.card)}</span></button>
              </div>
              <p class="venue-disclaimer" id="venueDisclaimer"><strong>${esc(VC.predicted)}</strong>${esc(VC.disclaimer)}</p>
            </div>
          </section>
        </div>

        <div class="vf-panel" id="vfTabSong" role="tabpanel" aria-labelledby="vfTabSongBtn" hidden>
          <section class="venue-song" id="venueSong" aria-labelledby="venueSongH" hidden>
            <h2 class="sr-only" id="venueSongH">${esc(VC.songTitle)}</h2>
            <div class="vf-songpick">
              <label class="sr-only" for="venueSongQ">${esc(UI.songSearchLbl)}</label>
              <div class="vf-search">${ICO.search}<input id="venueSongQ" type="search" role="combobox" aria-autocomplete="list" aria-expanded="false" aria-controls="venueSongList" autocomplete="off" spellcheck="false" enterkeyhint="search" placeholder="${esc(UI.songSearch)}"></div>
              <ul class="vf-songlist" id="venueSongList" role="listbox" aria-label="${esc(VC.song)}" hidden></ul>
            </div>
            <div class="vf-songnow" id="venueSongNow" hidden>
              <div class="vf-songnow-head">
                <p class="vf-songnow-name"><b id="venueSongNowJa" lang="ja"></b><small id="venueSongNowSub"></small></p>
                <button type="button" class="vf-mini" id="venueSongClear" aria-label="${esc(UI.songClear)}" title="${esc(UI.songClear)}">${ICO.x}</button>
              </div>
              <div class="vf-src" id="venueSongSrc" role="group" aria-label="${esc(UI.src)}" hidden>
                <button type="button" data-src="live" aria-pressed="true">${esc(UI.srcLive)}<small id="venueSongConcert"></small></button>
                <button type="button" data-src="mv" aria-pressed="false">${esc(UI.srcMv)}</button>
              </div>
              <div class="vf-player">
                <button type="button" class="vf-go vf-playbtn" id="venueSongPlay" aria-pressed="false" disabled>${ICO.play}<span data-label>${esc(VC.play.replace(/^[^\p{L}\p{N}]+/u, ""))}</span></button>
                <input class="vf-seek" id="venueSongSeek" type="range" min="0" max="1" step="0.1" value="0" aria-label="${esc(UI.seek)}" disabled>
                <span class="vf-time"><span id="venueSongTime">0:00</span> / <span id="venueSongDur">0:00</span></span>
                <button type="button" class="vf-pill" id="venueSongClimax" title="${esc(VC.toClimax)}" disabled>${ICO.climax}<span>${esc(UI.climax)}</span></button>
              </div>
              <p class="venue-song-msg" id="venueSongMsg" role="status" hidden><span></span> <button type="button" class="vf-pill" id="venueUnmute" hidden>${esc(VC.unmute)}</button></p>
            </div>
            <div class="vf-extra">
              <p class="venue-song-lead">${esc(VC.songLead)}</p>
              <p class="venue-song-note">${esc(VC.songNote)}</p>
            </div>
          </section>
        </div>

        <div class="vf-panel" id="vfTabCmp" role="tabpanel" aria-labelledby="vfTabCmpBtn" hidden>
          <form class="venue-cmp" id="venueCmp" autocomplete="off">
            <label for="venueVs">${esc(VC.cmpTitle)}</label>
            <div class="venue-cmp-row">
              <input id="venueVs" type="text" inputmode="text" enterkeyhint="go" placeholder="${esc(venue.example ? VC.cmpPh.replace(/[A-Z] ?\d+ \d+/, venue.example) : VC.cmpPh)}">
              <button type="submit" class="vf-go">${esc(VC.cmpGo)}</button>
              <button type="button" class="vf-pill" id="venueVsClear" hidden>${esc(VC.cmpClear)}</button>
            </div>
            <p class="venue-cmp-msg" id="venueVsMsg" role="status" hidden></p>
            <div class="venue-cmp-scroll"><table class="venue-cmp-table" id="venueCmpTable" hidden></table></div>
          </form>
        </div>
      </section>
    </div>
  </div>

  <div class="vf-scrim" id="vfScrim" hidden></div>
  <nav class="vf-menu" id="vfMenu" aria-label="${esc(UI.menu)}" aria-hidden="true" inert>
    <div class="vf-menu-head">
      <a class="vf-brand" href="./">${esc(L.name)}</a>
      <button type="button" class="vf-round" id="vfMenuClose" aria-label="${esc(UI.close)}">${ICO.close}</button>
    </div>
    <p class="venue-countdown" id="venueCountdown" aria-live="off" hidden></p>
    <h2>${esc(UI.thisVenue)}</h2>
    <ul>
      ${shows.map(sh => `<li><a href="${tourRest}#show-${esc(sh.id)}"><b>${esc(fmtShow(sh))}</b><small>${esc(tc.name)}${sh.note && sh.note[L.code] ? `・${esc(sh.note[L.code])}` : ""}</small></a></li>`).join("")}
      <li><a href="${tourRest}">${esc(VC.toTour)}</a></li>
      <li><a href="guide/#check">${esc(VC.toCheck)}</a></li>
      <li><a href="venue/#faq">${esc(UI.faq)}</a></li>
      ${fullVenues.length > 1 ? `<li><a href="venue/">${esc(UI.venues)}</a></li>` : ""}
    </ul>
    <h2>${esc(UI.pages)}</h2>
    <ul>
      <li><a href="./">${esc(UI.home)}</a></li>
      <li><a href="songs/">${esc(UI.songs)}</a></li>
      <li><a href="guide/">${esc(UI.guide)}</a></li>
      <li><a href="${tourRest}">${esc(tc.shortName)}</a></li>
    </ul>
    <h2>${esc(UI.lang)}</h2>
    <p class="vf-langs"><!-- vf:langs --></p>
  </nav>
  <script type="application/json" id="venueCfg">${json(cfg)}</script>
</main>`;

    const venueLd = {
      "@context": "https://schema.org",
      "@graph": [
        {
          "@type": "WebPage", "@id": `${url}#webpage`, "url": url, "name": title, "description": desc, "inLanguage": L.html,
          "isPartOf": { "@type": "WebSite", "@id": `${home}#website` },
          "about": { "@type": "StadiumOrArena", "name": venue.name.ja, "alternateName": [venue.name.en, venue.name.zh], "address": { "@type": "PostalAddress", "addressLocality": venue.city.en, "addressCountry": "JP" } },
          "dateModified": venue.updated || UPDATED,
          "breadcrumb": { "@id": `${url}#breadcrumb` }
        },
        {
          "@type": "BreadcrumbList", "@id": `${url}#breadcrumb`,
          "itemListElement": [
            { "@type": "ListItem", "position": 1, "name": L.name, "item": home },
            { "@type": "ListItem", "position": 2, "name": tc.shortName, "item": home + tourRest },
            { "@type": "ListItem", "position": 3, "name": VC.nav, "item": url }
          ]
        },
        // 全螢幕版面不放常見問題（在場館列表頁），結構化資料也不放
        ...(VENUE_FULL.has(venue.id) ? [] : [{ "@type": "FAQPage", "@id": `${url}#faq`, "mainEntity": VC.faqs.map(f => ({ "@type": "Question", "name": f.q, "acceptedAnswer": { "@type": "Answer", "text": f.a } })) }])
      ]
    };
    const ogIdx = venueOg(venue.id, "index");
    let venueHtml = page(tpl, L, T, { rest, base: "../../", title, desc, ld: venueLd, og: ogIdx && { img: ogIdx, alt: title } });
    if (VENUE_FULL.has(venue.id)) {
      // 語言連結沿用模板頂欄算好的（每種語言的這一頁）
      const langs = [...venueHtml.matchAll(/data-lang-link="(\w+)"[^>]*? lang="([^"]+)" href="([^"]*)" aria-checked="(true|false)"><span>([^<]*)<\/span>/g)]
        .map(m => `<a href="${m[3]}" lang="${m[2]}" hreflang="${m[2]}"${m[4] === "true" ? ' aria-current="true"' : ""}>${m[5]}</a>`).join("");
      if (!langs) throw new Error("venue full: 找不到語言連結");
      venueHtml = mustReplace(venueHtml, /<body>[\s\S]*<\/body>/, () => `<body class="on-venue venue-full">
${fullMain.replace("<!-- vf:langs -->", langs)}
<script>document.documentElement.dataset.theme="dark";var tc=document.querySelector('meta[name="theme-color"]');if(tc)tc.content="#05070d";</script>
<script>${venueInline}</script>
</body>`, "venue full <body>");
      write(`${L.dir}${rest}index.html`, venueHtml);
    } else {
    venueHtml = mustReplace(venueHtml, "<body>", '<body class="on-tour on-venue">', "venue <body>");
    venueHtml = mustReplace(venueHtml, /<canvas id="fx"[\s\S]*?<div class="shell">/, '<div class="shell">', "venue strip canvases");
    venueHtml = mustReplace(venueHtml, /<main class="col" id="main">[\s\S]*?<\/main>/, () => venueMain, "venue <main>");
    venueHtml = venueHtml.replace(/<button type="button" id="(?:logBtn|feedbackBtn|pwaInstallBtn)"[^>]*>[^<]*<\/button>\s*/g, "");
    venueHtml = mustReplace(venueHtml, /<div class="toast" id="toast"[\s\S]*?<\/body>/, () => `${tourInlineScript}\n<script>${venueInline}</script>\n</body>`, "venue strip dialogs & app scripts");
    write(`${L.dir}${rest}index.html`, venueHtml);
    }

    // 每區分享頁（venue/<場館>/b/<區>/）：只有標題、說明、這區的預覽圖，打開就轉到場館頁（帶原本的 ?seat=…，沒帶就坐這區中間）
    //   GitHub Pages 是靜態的，og:image 沒辦法照 ?seat= 換，所以每區一個網址；不進 sitemap、noindex，canonical 指回場館頁
    for (const b of cfg.shareBlocks) {
      const bRest = `${rest}b/${b.toLowerCase()}/`, bUrl = SITE + L.dir + bRest;
      const blk = venue.blocks.find(x => x.id === b);
      const label = blk ? blk.label[L.code] : `${VC.floor} ${b}`;
      const bTitle = vf(VC.blockTitle, label, vName), code = VENUE.seatCode(VENUE.blockSeat(seats, b));
      const img = venueOg(venue.id, b.toLowerCase());
      write(`${L.dir}${bRest}index.html`, `<!DOCTYPE html>
<html lang="${L.html}">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>${esc(bTitle)}</title>
<meta name="description" content="${esc(desc)}">
<meta name="robots" content="noindex, follow">
<link rel="canonical" href="${url}">
<meta property="og:type" content="website">
<meta property="og:url" content="${bUrl}">
<meta property="og:site_name" content="${esc(L.name)}">
<meta property="og:locale" content="${L.og}">
<meta property="og:title" content="${esc(bTitle)}">
<meta property="og:description" content="${esc(desc)}">
<meta property="og:image" content="${img}">
<meta property="og:image:alt" content="${esc(bTitle)}">
<meta property="og:image:width" content="1200">
<meta property="og:image:height" content="630">
<meta name="twitter:card" content="summary_large_image">
<meta name="twitter:title" content="${esc(bTitle)}">
<meta name="twitter:description" content="${esc(desc)}">
<meta name="twitter:image" content="${img}">
<script>location.replace("../../" + (location.search || "?seat=${code}") + location.hash);</script>
</head>
<body><p><a href="../../?seat=${code}">${esc(bTitle)}</a></p></body>
</html>
`);
    }
  }

  // ── 3D 場館列表（venue/）：有兩個以上場館才做；每個場館一張卡（城市、座位數、場次、連結）──
  {
    const VC = VENUE_COPY[L.code];
    const listed = VENUES.map(v => ({ v, tour: venueTour(v) })).filter(x => x.tour && PRODUCTIONS[x.tour.production || x.tour.id]);
    if (VC && listed.length > 1) {
      const rest = "venue/", url = home + rest;
      if (L.code === "zh") urls.push(rest);
      const vf = (str, ...a) => String(str).replace(/\{(\d)\}/g, (m, i) => a[+i]);
      const num = n => Number(n).toLocaleString("en-US");
      const arrowL = `<svg class="tour-arrow" viewBox="0 0 24 24" aria-hidden="true"><path d="M5 12h14M13 6l6 6-6 6"/></svg>`;
      const cards = listed.map(({ v, tour }) => {
        const shows = tour.shows.filter(sh => sh.venue3d === v.id);
        const dates = shows.map(sh => { const [, m, d] = sh.date.split("-").map(Number); return L.code === "en" ? `${["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"][m - 1]} ${d}` : `${m}/${d}`; });
        return `<li><a class="venue-list-card" href="venue/${v.id}/">
          <span class="venue-list-city">${esc(v.city[L.code])}</span>
          <strong class="venue-list-name">${esc(v.name[L.code])}</strong>
          <span class="venue-list-meta">${esc(vf(VC.listSeats, num(v.official.totalFixed), num(v.official.totalRetractable || 0)))}</span>
          <span class="venue-list-meta">${esc(vf(VC.listShows, shows.length))}・${esc(dates.join(L.code === "en" ? ", " : "、"))}</span>
          <span class="venue-list-go">${esc(VC.listOpen)}${arrowL}</span>
        </a></li>`;
      }).join("");
      const listMain = `<main class="col venue-main" id="main">
      <nav class="tour-crumb" aria-label="Breadcrumb">
        <a href="./">${esc(L.name)}</a><span aria-hidden="true">/</span>
        <span aria-current="page">${esc(VC.listH1)}</span>
      </nav>
      <header class="venue-head">
        <span class="tour-badge">${esc(VC.badge)}</span>
        <h1>${esc(VC.listH1)}</h1>
        <p class="venue-lead">${esc(VC.listLead)}</p>
      </header>
      <ul class="venue-list">${cards}</ul>
      <p class="venue-disclaimer venue-list-note">${esc(VC.disclaimer)}</p>
      <section class="faq venue-faq" id="faq" aria-labelledby="venueFaqH">
        <h2 id="venueFaqH">${esc(VC.faqTitle)}</h2>
        <div class="faq-list">${VC.faqs.map(f => `<details class="faq-item"><summary>${esc(f.q)}</summary><p>${esc(f.a)}</p></details>`).join("")}</div>
      </section>
    </main>`;
      const listLd = {
        "@context": "https://schema.org",
        "@graph": [
          { "@type": "CollectionPage", "@id": `${url}#webpage`, "url": url, "name": VC.listTitle, "description": VC.listDesc, "inLanguage": L.html, "isPartOf": { "@type": "WebSite", "@id": `${home}#website` }, "dateModified": UPDATED,
            "mainEntity": { "@type": "ItemList", "itemListElement": listed.map(({ v }, i) => ({ "@type": "ListItem", "position": i + 1, "name": v.name[L.code], "url": `${home}venue/${v.id}/` })) } },
          { "@type": "BreadcrumbList", "itemListElement": [{ "@type": "ListItem", "position": 1, "name": L.name, "item": home }, { "@type": "ListItem", "position": 2, "name": VC.listH1, "item": url }] },
          { "@type": "FAQPage", "@id": `${url}#faq`, "mainEntity": VC.faqs.map(f => ({ "@type": "Question", "name": f.q, "acceptedAnswer": { "@type": "Answer", "text": f.a } })) }
        ]
      };
      let listHtml = page(tpl, L, T, { rest, base: "../", title: VC.listTitle, desc: VC.listDesc, ld: listLd });
      listHtml = mustReplace(listHtml, "<body>", '<body class="on-tour on-venue">', "venue list <body>");
      listHtml = mustReplace(listHtml, /<canvas id="fx"[\s\S]*?<div class="shell">/, '<div class="shell">', "venue list strip canvases");
      listHtml = mustReplace(listHtml, /<main class="col" id="main">[\s\S]*?<\/main>/, () => listMain, "venue list <main>");
      listHtml = listHtml.replace(/<button type="button" id="(?:logBtn|feedbackBtn|pwaInstallBtn)"[^>]*>[^<]*<\/button>\s*/g, "");
      listHtml = mustReplace(listHtml, /<div class="toast" id="toast"[\s\S]*?<\/body>/, () => `${tourInlineScript}\n</body>`, "venue list strip dialogs & app scripts");
      write(`${L.dir}${rest}index.html`, listHtml);
    }
  }

  // ── 演唱會新手攻略＆手燈色票小抄（guide/）：跟巡演頁一樣是獨立靜態頁，不載主站大型腳本 ──
  //    找歌、篩選交給首頁；這頁只做：主標（目錄＋去首頁挑歌、巡演預習兩顆按鈕）→ ① 現場規定（禁令排最前）→ ② 全曲手燈顏色表 → ③ 常見問題
  {
    const rest = "guide/";
    const url = home + rest;
    if (L.code === "zh") urls.push(rest);
    const fill = (str, map) => String(str).replace(/\{(\w+)\}/g, (m, k) => (k in map ? map[k] : m));
    const sep = L.code === "en" ? ", " : T("、");

    // 色票牆上的歌：所有可索引的歌（已確認應援或自由搖、已發行）；每首只放進主色（第一個顏色）那張卡，
    // 卡內必練曲照 PRACTICE[1] 的順序排最前面，其餘照發行日期
    const MUST = PRACTICE[1] || [];
    const wallSongs = INDEXABLE_SONGS.slice().sort((a, b) => {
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

    // 版面原則（格式塔＋少即是多）：
    //  - 三段都用同一個結構：段落標題（h2＋灰色計數）→ 一塊卡片底 → 一行灰色附註；不再用說明框、編號、跳轉列
    //  - 卡片裡一律是「左欄標籤｜右欄內容」的列，列與列之間只用一條細線分隔：左緣、標籤欄寬上下對齊（連續），一塊底色就是一組（共同區域）
    //  - 顏色只出現一次：色列的色點；歌名膠囊一律中性底色，靠所在的那一列分組（相近），不再每顆染色
    //  - 禁止事項是唯一的強調：兩條禁令收在同一塊淡紅底、上面一個「禁止」標籤，嚴重字眼紅字
    const counts = {
      rules: fill(GC.rulesCount, { 0: GC.rules.length }),
      check: fill(GC.checkCount, { 0: GC.checks.length }),
      try: fill(GC.tryCount, { 0: GC.tryActs.length }),
      colors: fill(GC.colorsCount, vars),
      faq: fill(GC.faqCount, { 0: GC.faqs.length })
    };
    // 文案裡 **字** 是嚴重的禁止字眼：畫面上顯示成紅字（<strong class="guide-hot">），其他地方（導覽、結構化資料）用 plain 拿掉記號
    const plain = str => String(str).replace(/\*\*/g, "");
    const rich = str => esc(str).replace(/\*\*(.+?)\*\*/g, '<strong class="guide-hot">$1</strong>');
    const headHtml = (id, title, sub) => `<div class="sec-head guide-head"><div><h2 id="${id}H">${esc(title)}<span class="count">${esc(counts[id])}</span></h2>${sub ? `<p class="sec-sub">${rich(sub)}</p>` : ""}</div></div>`;
    const starIco = `<svg class="guide-star" viewBox="0 0 24 24" aria-hidden="true"><path d="M12 3.5l2.6 5.3 5.9.9-4.25 4.1 1 5.85L12 16.9l-5.25 2.75 1-5.85L3.5 9.7l5.9-.9z"/></svg>`;

    // 歌名膠囊：必練曲前面有星號；雙色以上的歌在後面帶迷你色點（螢幕閱讀器念出全部顏色）。點下去直接進那首的 MV 同步練習頁
    const pillHtml = s => {
      const cols = colorsOf(s);
      const must = MUST.includes(s.id) ? `${starIco}<span class="sr-only">${esc(GC.mustTag)}：</span>` : "";
      const extra = cols.length > 1 ? `<span class="guide-dots guide-pill-dots" aria-hidden="true">${cols.slice(1).map(dotHtml).join("")}</span><span class="sr-only">（${esc(penInfo.get(s.id).words.join(sep))}）</span>` : "";
      return `<li><a class="guide-pill-song${must ? " is-must" : ""}" href="song/${s.id}/" data-id="${s.id}">${must}<span lang="ja">${esc(s.ja)}</span>${extra}</a></li>`;
    };
    // 色票表：每個主色一列（左欄色點＋色名＋曲數，右欄歌名），整張表是同一塊卡片底
    const COLOR_SLUG = { 青: "blue", 水: "cyan", 白: "white", 赤: "red", 桃: "pink", 紫: "purple", 橙: "orange", 黄: "yellow", 緑: "green", 彩: "rainbow", none: "none" };
    const colorRows = wallKeys.map(k => ({ k, songs: wallSongs.filter(s => mainOf(s) === k), id: `color-${COLOR_SLUG[k] || "x"}` }));
    const swatchDot = k => (k === "none" ? `<i class="is-none"></i>` : dotHtml(k));
    const rowHtml = (c, i) => `<section class="guide-color" id="${c.id}" data-g="${c.k}" aria-labelledby="guideC${i}">
              <h3 class="guide-label" id="guideC${i}"><span class="guide-dots" aria-hidden="true">${swatchDot(c.k)}</span><span>${esc(colorName(c.k))}</span><span class="count">${esc(fill(GC.songsN, { 0: c.songs.length }))}</span>${c.k === "none" ? `<small>${esc(GC.noneHint)}</small>` : ""}</h3>
              <ul class="guide-pills">${c.songs.map(pillHtml).join("")}</ul>
            </section>`;
    // 圖例只在用得到的時候出現：有必練曲才放星號、有雙色歌才放迷你色點
    const hasMulti = wallSongs.some(s => colorsOf(s).length > 1);
    const legendHtml = `<ul class="guide-legend">${mustSongs.length ? `<li>${starIco}${esc(GC.legendMust)}</li>` : ""}${hasMulti ? `<li><span class="guide-dots" aria-hidden="true">${usedColors.slice(1, 3).map(dotHtml).join("")}</span>${esc(GC.legendDots)}</li>` : ""}</ul>`;
    // 手燈試色：點顏色 → 手燈、背景光、動作試看小人的手燈都換成那個色，下面對應的色列標出來
    const penHtml = `<div class="guide-pen" data-pen data-now="${esc(GC.penNow)}">
              <div class="guide-pen-light" aria-hidden="true"><span class="guide-pen-head"></span><span class="guide-pen-stick"></span></div>
              <div class="guide-pen-main">
                <p class="guide-pen-h">${esc(GC.penTitle)}</p>
                <div class="guide-pen-btns" role="group" aria-label="${esc(GC.penTitle)}">${colorRows.filter(c => c.k !== "none").map(c => `<button type="button" class="guide-pen-btn" data-pen-c="${c.k === "彩" ? "rainbow" : colorHex(c.k)}" data-pen-row="${c.id}" data-pen-name="${esc(colorName(c.k))}" data-pen-n="${c.songs.length}" aria-pressed="false"><span class="guide-dots" aria-hidden="true">${dotHtml(c.k)}</span><span>${esc(colorName(c.k))}</span></button>`).join("")}</div>
                <p class="guide-pen-now" aria-live="polite">${esc(GC.penHint)}</p>
              </div>
            </div>`;
    const colorsHtml = `<section class="tour-sec guide-colors-sec" id="colors" aria-labelledby="colorsH">
            ${headHtml("colors", GC.colorsTitle, GC.colorsSub)}
            ${penHtml}
            ${legendHtml}
            <div class="guide-wall">
            ${colorRows.map(rowHtml).join("\n            ")}
            </div>
            <p class="guide-note">${rich(GC.colorsNote)}</p>
          </section>`;

    // ① 規則：同一種列（左欄標題｜右欄說明＋重點）；禁令兩條收進同一塊淡紅底（只標一次「禁止」），其餘三條一塊一般卡片底
    const warnIco = `<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 3.5l9.5 16.5h-19z"/><path d="M12 10v4.5M12 17.2v.3"/></svg>`;
    const ruleHtml = r => `<article class="guide-rule${r.warn ? " is-warn" : ""}" id="${r.id}" aria-labelledby="${r.id}-h">
                <h3 class="guide-label" id="${r.id}-h">${rich(r.title)}</h3>
                <div class="guide-rule-body"><p>${rich(r.body)}</p>${r.points && r.points.length ? `<ul>${r.points.map(x => `<li>${rich(x)}</li>`).join("")}</ul>` : ""}</div>
              </article>`;
    const warnRules = GC.rules.filter(r => r.warn), otherRules = GC.rules.filter(r => !r.warn);
    const rulesHtml = `<section class="tour-sec guide-rules-sec" id="rules" aria-labelledby="rulesH">
            ${headHtml("rules", GC.rulesTitle, "")}
            <div class="guide-rules">
              ${warnRules.length ? `<div class="guide-group is-warn"><p class="guide-rule-tag">${warnIco}${esc(GC.warnTag)}</p>${warnRules.map(ruleHtml).join("")}</div>` : ""}
              ${otherRules.length ? `<div class="guide-group">${otherRules.map(ruleHtml).join("")}</div>` : ""}
            </div>
            <p class="guide-note">${rich(GC.rulesNote)}</p>
          </section>`;

    // ①-2 出發檢查清單：可勾選，勾選紀錄由頁面腳本（tourInlineScript）存在這台裝置；沒有 JS 時一樣能勾，只是不會記住
    const checkIco = `<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 12.5l4.5 4.5L19 7.5"/></svg>`;
    const checkHtml = `<section class="tour-sec guide-check-sec" id="check" aria-labelledby="checkH">
            ${headHtml("check", GC.checkTitle, GC.checkSub)}
            <div class="guide-check" data-check-key="guide-check" data-tpl="${esc(GC.checkDone)}" data-all="${esc(GC.checkAll)}">
              <div class="guide-check-top">
                <p class="guide-check-prog" data-check-prog aria-live="polite">${esc(fill(GC.checkDone, { 0: 0, 1: GC.checks.length }))}</p>
                <button type="button" class="chip sm guide-check-reset" data-check-reset hidden>${esc(GC.checkReset)}</button>
              </div>
              <div class="guide-check-bar" aria-hidden="true"><span data-check-fill></span></div>
              <ul class="guide-check-list">${GC.checks.map(c => `<li><label><input type="checkbox" data-check="${esc(c.id)}"><span class="guide-check-box" aria-hidden="true">${checkIco}</span><span class="guide-check-txt">${rich(c.text)}</span></label>${c.link ? `<a class="guide-check-link" href="${esc(c.link)}">${esc(c.linkText)}<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M9.5 6l6 6-6 6"/></svg></a>` : ""}</li>`).join("")}</ul>
            </div>
          </section>`;

    // ①-3 動作試看：左邊舞台（小人＋四拍格），右邊動作按鈕；節奏、聲音、動畫由頁面腳本跑（tourInlineScript 的 [data-try]）
    // 小人右手拿著手燈，顏色跟手燈試色器（--pl）連動
    const tryFig = `<svg class="try-fig" viewBox="0 0 120 150" aria-hidden="true">
              <g class="try-body">
                <circle class="try-head" cx="60" cy="30" r="12"/>
                <ellipse class="try-mouth" cx="60" cy="34" rx="3" ry="2"/>
                <path class="try-torso" d="M60 42V92M60 92L47 130M60 92L73 130"/>
                <g class="try-arm try-arm-l"><path d="M52 52V86"/></g>
                <g class="try-arm try-arm-r"><path d="M68 52V86"/><path class="try-pen" d="M68 86V106"/></g>
              </g>
            </svg>`;
    const tryHtml = `<section class="tour-sec guide-try-sec" id="try" aria-labelledby="tryH">
            ${headHtml("try", GC.tryTitle, GC.trySub)}
            <div class="guide-try" data-try>
              <div class="guide-try-stage">
                ${tryFig}
                <span class="try-bubble" aria-hidden="true">${esc(GC.tryCall)}</span>
                <ol class="try-beats" aria-hidden="true"><li>1</li><li>2</li><li>3</li><li>4</li></ol>
                <p class="try-cap" aria-live="polite" data-idle="${esc(GC.tryIdle)}">${esc(GC.tryIdle)}</p>
              </div>
              <div class="guide-try-side">
                <div class="guide-try-btns" role="group" aria-label="${esc(GC.tryTitle)}">${GC.tryActs.map(a => `<button type="button" class="guide-try-btn a-${esc(a.act)}" data-try-act="${esc(a.id)}" data-hits="${esc(a.hits)}" data-how="${esc(a.how)}" aria-pressed="false"><svg aria-hidden="true"><use href="#i-${esc(a.act)}"/></svg><span>${esc(a.name)}</span></button>`).join("")}</div>
                <button type="button" class="chip sm guide-try-sound" data-try-sound aria-pressed="true">${esc(GC.trySound)}</button>
              </div>
            </div>
          </section>`;

    const faqs = GC.faqs.map(f => ({ q: plain(fill(f.q, vars)), a: fill(f.a, vars) }));
    const faqHtml = `<section class="faq tour-sec" id="faq" aria-labelledby="faqH">
            ${headHtml("faq", GC.faqTitle, "")}
            <div class="faq-list">${faqs.map(f => `<details class="faq-item"><summary>${esc(f.q)}</summary><p>${rich(f.a)}</p></details>`).join("")}</div>
          </section>`;

    // 主標下一行目錄（像巡演頁的日期列）：三段的名稱＋計數（跟段落標題同一組數字），文字連結；離開這頁的兩顆按鈕放在說明下面
    const SEC_IDS = ["rules", "check", "try", "colors", "faq"];
    const secTitle = { rules: GC.rulesTitle, check: GC.checkTitle, try: GC.tryTitle, colors: GC.colorsTitle, faq: GC.faqTitle };
    const mapHtml = `<nav class="guide-map" aria-label="${esc(GC.mapLabel)}"><ul>${SEC_IDS.map(id => `<li><a href="${rest}#${id}">${id === "colors" ? `<span class="guide-dots" aria-hidden="true">${usedColors.slice(0, 4).map(dotHtml).join("")}</span>` : ""}<b>${esc(secTitle[id])}</b><span>${esc(counts[id])}</span></a></li>`).join("")}</ul></nav>`;

    const tour0 = TOURS.find(t => t.copy && t.copy[L.code]);
    const tourHref = tour0 ? `tour/${tour0.id}/` : "";
    const railLink = id => `<a href="${rest}#${id}" data-sec="${id}" data-label="${esc(secTitle[id])}"><span class="tour-rail-dot" aria-hidden="true"></span><span>${esc(secTitle[id])}</span></a>`;
    const railHtml = `<nav class="tour-rail" id="tourRail" aria-label="${esc(GC.nav)}">
          <div class="tour-rail-head"><span>${esc(GC.nav)}</span><span class="tour-rail-pct" id="tourRailPct" aria-hidden="true">0%</span></div>
          <ol class="tour-rail-list">${SEC_IDS.map(id => `<li class="tour-rail-item">${railLink(id)}</li>`).join("")}</ol>
        </nav>`;

    const guideMainHtml = `<main class="col tour-main guide-main" id="main">
      <div class="guide-glow" aria-hidden="true"></div>
      <nav class="tour-crumb" aria-label="Breadcrumb">
        <a href="./">${esc(L.name)}</a>
        <span aria-hidden="true">/</span>
        <span aria-current="page">${esc(GC.shortName)}</span>
      </nav>

      <section class="tour-hero guide-hero" aria-labelledby="guideH">
        <span class="tour-badge">${esc(GC.badge)}</span>
        <h1 id="guideH">${esc(GC.h1)}</h1>
        ${mapHtml}
        <p class="tour-lead">${rich(GC.lead)}</p>
        <div class="tour-cta guide-cta">
          <a class="btn primary tour-cta-main guide-home-link" href="songs/">${esc(fill(GC.ctaHome, vars))}</a>
          ${tourHref ? `<a class="btn ghost tour-cta-main guide-tour-link" href="${tourHref}">${esc(GC.toTour)}</a>` : ""}
        </div>
      </section>

      <div class="tour-body">
        ${railHtml}
        <div class="tour-content">
          ${rulesHtml}
          ${checkHtml}
          ${tryHtml}
          ${colorsHtml}
          ${faqHtml}
        </div>
      </div>

      <button type="button" class="tour-fab" id="tourFab" aria-controls="tourRail" aria-expanded="false" aria-label="${esc(GC.nav)}">
        <svg class="tour-fab-ring" viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="9"/><circle id="tourFabRing" cx="12" cy="12" r="9" stroke-dasharray="56.55" stroke-dashoffset="56.55"/></svg>
        <span class="tour-fab-label" id="tourFabLabel">${esc(GC.rulesTitle)}</span>
        <svg class="tour-fab-chev" viewBox="0 0 24 24" aria-hidden="true"><path d="M7 14l5-5 5 5"/></svg>
      </button>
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
          "inLanguage": L.html,
          "isPartOf": { "@type": "WebSite", "@id": `${home}#website` },
          "about": ADO,
          "dateModified": GUIDE_UPDATED,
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
    guideHtml = mustReplace(guideHtml, '<body>', '<body class="on-guide">', "guide <body>");
    guideHtml = mustReplace(guideHtml, /<canvas id="fx"[\s\S]*?<div class="shell">/, '<div class="shell">', "guide strip canvases");
    guideHtml = mustReplace(guideHtml, /<main class="col" id="main">[\s\S]*?<\/main>/, () => guideMainHtml, "guide <main>");
    guideHtml = guideHtml.replace('<a href="guide/">', '<a href="guide/" aria-current="page">');
    guideHtml = guideHtml.replace(/<button type="button" id="(?:logBtn|feedbackBtn|pwaInstallBtn)"[^>]*>[^<]*<\/button>\s*/g, "");
    guideHtml = mustReplace(guideHtml, /<div class="toast" id="toast"[\s\S]*?<\/body>/, () => `${tourInlineScript}\n</body>`, "guide strip dialogs & app scripts");
    write(`${L.dir}${rest}index.html`, guideHtml);
  }
  if (L.code !== "zh") {
    const copy = MANIFEST_COPY[L.code];
    const locManifest = {
      ...rootManifest,
      name: copy.name,
      short_name: copy.short_name,
      description: copy.description,
      lang: L.code,
      id: "./",
      start_url: "./",
      scope: "../",
      icons: (rootManifest.icons || []).map(ic => ({ ...ic, src: `../${ic.src}` })),
      shortcuts: (rootManifest.shortcuts || []).map(sc => ({ ...sc, name: T(sc.name) }))
    };
    write(`${L.dir}manifest.webmanifest`, JSON.stringify(locManifest, null, 2) + "\n");
  }
}
LANGS.forEach(renderLang);
for (const [code, text] of Object.entries(i18nFiles)) write(`i18n/${code}.js`, text);

// 找不到的網址回首頁
write("404.html", `<!doctype html><html lang="zh-Hant-TW"><meta charset="utf-8"><meta name="robots" content="noindex"><title>找不到這一頁｜Ado 應援指南</title><meta http-equiv="refresh" content="0;url=${SITE}"><p>找不到這一頁，<a href="${SITE}">回 Ado 應援指南首頁</a>。 Page not found — <a href="${SITE}en/">Ado Fan Chant Guide</a>｜<a href="${SITE}jp/">Ado 応援ガイド</a></p></html>\n`);

// 網站地圖：每個網址列出三種語言版本（xhtml:link），Google 才知道它們是同一頁的不同語言
// lastmod：首頁用 CHANGELOG 最新一版的日期；歌曲頁用那首歌自己最後改動的日期。只有內容真的變了日期才動，Google 才會相信
const lastmodOf = rest => {
  const m = /^song\/([^/]+)\/$/.exec(rest);
  if (m) return songUpdated(m[1]);
  const tm = /^tour\/([^/]+)\/$/.exec(rest);
  if (tm) return TOUR_BY_ID.get(tm[1])?.updated || UPDATED;
  if (rest === "guide/") return GUIDE_UPDATED;
  return UPDATED;
};
const alts = rest => LANGS.map(x => `    <xhtml:link rel="alternate" hreflang="${x.hreflang}" href="${SITE}${x.dir}${rest}"/>`).concat(`    <xhtml:link rel="alternate" hreflang="x-default" href="${SITE}${rest}"/>`).join("\n");
write(
  "sitemap.xml",
  `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">\n${LANGS.flatMap(L => urls.map(
    rest => `  <url>\n    <loc>${SITE}${L.dir}${rest}</loc>\n    <lastmod>${lastmodOf(rest)}</lastmod>\n${alts(rest)}\n  </url>`
  )).join("\n")}\n</urlset>\n`
);

// ── 產生給 AI Agents / LLMs 的標準說明文件 (llms.txt 與 llms-full.txt) ──
function generateLlmsTxt() {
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
    `   - 舉手揮動 (wave)：跟隨 Ado 動作舉起手燈前後揮動。`,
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
    const tips = s.tips.length ? s.tips.join("；") : (s.free ? "沒有固定應援，自由跟著節奏搖手燈。" : "應援資料整理中，先熟悉旋律。");
    lines.push(
      `### [${s.ja}${s.zh !== s.ja ? `（${s.zh}）` : ""}](${SITE}song/${s.id}/)`,
      `- **發行日期**：${s.date}`,
      `- **推薦手燈顏色**：${pen.text}`,
      `- **官方 MV**：${s.yt ? `https://www.youtube.com/watch?v=${s.yt}${s.len ? ` (${s.len})` : ""}` : "尚未公開"}`,
      ...(lives.length ? [`- **官方現場音源**：${lives.map(l => `${l.concert} (https://www.youtube.com/watch?v=${l.yt})`).join("、")}`] : []),
      `- **應援重點**：${tips}`,
      ``
    );
  }

  return lines.join("\n") + "\n";
}

function generateLlmsFullTxt() {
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
    const b = LYRICS.find(x => x.id === s.id);
    const songLines = (b && b.lyrics) || [];
    const tips = s.tips.length ? s.tips.join("；") : (s.free ? "沒有固定應援，自由跟隨現場節奏。" : "應援資料整理中，先熟悉旋律。");

    lines.push(
      `---`,
      `## ${String(s.no).padStart(2, "0")}. Ado〈${s.ja}〉${s.zh !== s.ja ? `（${s.zh}）` : ""}${s.en ? ` / ${s.en}` : ""}`,
      `- 頁面網址：${SITE}song/${s.id}/`,
      `- 發行日期：${s.date}`,
      `- 歌曲長度：${s.len || "尚未公開"}`,
      `- 推薦手燈顏色：${pen.text}`,
      `- 應援動作：${s.acts.map(a => ACT_MAP[a]?.name || a).join("、") || "自由跟隨節奏"}`,
      `- 應援重點指南：${tips}`,
      `- 官方 MV 連結：${s.yt ? `https://www.youtube.com/watch?v=${s.yt}` : "尚未公開"}`,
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

write("llms.txt", generateLlmsTxt());
write("llms-full.txt", generateLlmsFullTxt());

for (const [f, text] of Object.entries(lyFiles)) write(f, text);
for (const [f, text] of Object.entries(karaokeFiles)) write(f, text);
write("style.css", cssOut);
write("songs.js", songsOut);
write("app.js", appOut);
write("karaoke-sources.js", karaokeSrcOut);

// 其他檔案原樣複製（song-lyrics.js 與 song-lyrics-live.js 留在原始碼供免建置開發模式使用）
for (const f of [
  "CHANGELOG.md",
  "manifest.webmanifest",
  "googlea6b361c7e6e7d11c.html",
  "robots.txt"
]) {
  const srcPath = path.join(root, f);
  if (fs.existsSync(srcPath)) fs.copyFileSync(srcPath, path.join(out, f));
}
if (fs.existsSync(path.join(root, "assets/favicon.ico"))) {
  fs.copyFileSync(path.join(root, "assets/favicon.ico"), path.join(out, "favicon.ico"));
}
// 離線用的 Service Worker：先存核心外殼與 lyrics/index.json／hashes.json（__PRECACHE__），再依每首雜湊分批存歌詞（__LYRICS_PRECACHE__）；VERSION 跟著內容走
const corePrecache = [
  ...LANGS.map(L => L.dir || "./"),
  ...LANGS.map(L => `${L.dir}songs/`),
  ...LANGS.map(L => `${L.dir}guide/`),
  ...TOURS.flatMap(t => LANGS.filter(L => t.copy && t.copy[L.code]).map(L => `${L.dir}tour/${t.id}/`)),
  `style.css?v=${hash(cssOut)}`,
  `songs.js?v=${hash(songsOut)}`,
  `karaoke-sources.js?v=${hash(karaokeSrcOut)}`,
  `app.js?v=${hash(appOut)}`,
  ...Object.entries(i18nFiles).map(([code, text]) => `i18n/${code}.js?v=${hash(text)}`),
  `lyrics/index.json?v=${LYV}`,
  `lyrics/hashes.json?v=${LYV}`,
  "manifest.webmanifest",
  "en/manifest.webmanifest",
  "jp/manifest.webmanifest",
  "favicon.ico",
  "assets/favicon.svg",
  "assets/icon-192.png",
  "assets/icon-512.png",
  ...(fs.existsSync(path.join(root, "assets/icon-maskable-512.png")) ? ["assets/icon-maskable-512.png"] : []),
  ...(fs.existsSync(path.join(root, "assets/icon-maskable.svg")) ? ["assets/icon-maskable.svg"] : [])
];
const lyricsPrecache = [
  ...Object.entries(mvHashes).map(([id, h]) => `lyrics/${id}.json?v=${h}`),
  ...Object.entries(liveHashes).map(([id, h]) => `lyrics-live/${id}.json?v=${h}`)
];
const swSrc = read("sw.js");
const hasSplitPrecache = swSrc.includes("__LYRICS_PRECACHE__");
const swPre = hasSplitPrecache ? corePrecache : [...corePrecache, ...lyricsPrecache];
const swVer = hash([...corePrecache, ...lyricsPrecache].join("\n") + swSrc);
let swOut = mustReplace(swSrc, "__VERSION__", swVer, "sw.js __VERSION__");
swOut = mustReplace(swOut, "__PRECACHE__", JSON.stringify(swPre), "sw.js __PRECACHE__");
if (hasSplitPrecache) swOut = mustReplace(swOut, "__LYRICS_PRECACHE__", JSON.stringify(lyricsPrecache), "sw.js __LYRICS_PRECACHE__");
write("sw.js", swOut);
write("CNAME", "ado.kuti.cc\n");
fs.cpSync(path.join(root, "assets"), path.join(out, "assets"), { recursive: true });

const kCount = Object.keys(karaokeHashes).length;
console.log(`輸出到 ${out}：中文、英文（en/）、日文（ja/）各首頁＋${SONGS.length} 首歌頁（${INDEXABLE_SONGS.length} 首納入索引與 sitemap，${SONGS.length - INDEXABLE_SONGS.length} 首標記 noindex）＋${TOURS.length} 個巡演專頁＋新手攻略＆手燈色票牆（guide/）、${Object.keys(lyIndex).length} 首歌詞檔${kCount ? `、${kCount} 首卡拉OK快取` : ""}${Object.keys(ROMAJI).length ? `（${Object.keys(ROMAJI).length} 首有羅馬拼音）` : "（沒有 song-romaji.json，英文版不放羅馬拼音）"}${esbuild ? "（已啟用 esbuild 壓縮）" : ""}、sitemap.xml、robots.txt、llms.txt、llms-full.txt、404.html`);
for (const code of ["en", "ja"]) {
  if (missing[code].size) console.log(`⚠ ${code} 還沒翻譯 ${missing[code].size} 句（畫面先顯示中文）：${[...missing[code]].slice(0, 8).join("｜")}${missing[code].size > 8 ? "…" : ""}`);
}
if (process.env.I18N_MISSING) fs.writeFileSync(process.env.I18N_MISSING, JSON.stringify(Object.fromEntries(Object.entries(missing).map(([k, v]) => [k, [...v]])), null, 1));
