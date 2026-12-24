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
import * as venueUi from "./venue-ui.mjs";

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
  "apple-previews.js",
  "js/preview.js",
  "js/nav.js",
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
  penOf: sharedPenOf, penDots: sharedPenDots, previewBtn, jaHTML, jaStaticHTML, songCueHighlights,
  relatedOf: sharedRelatedOf, songInlineSummary: sharedSongInlineSummary,
  mainAct, lineAct, paperTip, paperActsHTML, alertArt
} = require(renderModPath);
const LYRICS = require(path.join(root, "song-lyrics.js"));
const LYRICS_LIVE = require(path.join(root, "song-lyrics-live.js"));
const { SONGS, UT, PEN, BEAT = {}, CLIMAX = {}, SERIES, PRACTICE = {} } = require(path.join(root, "songs.js"));
// Apple Music 30 秒試聽（scripts/apple-previews.mjs 產生）：底部試聽條用，沒有這個檔就不放試聽鍵
const APPLE = fs.existsSync(path.join(root, "apple-previews.js")) ? require(path.join(root, "apple-previews.js")) : null;
const { TOURS = [] } = fs.existsSync(path.join(root, "tours.js")) ? require(path.join(root, "tours.js")) : {};
// 演唱會新手攻略＆全曲手燈顏色總表（guide/）的三語文案；歌單與顏色由下面從 SONGS 算
const { GUIDE } = require(path.join(root, "guide-data.js"));
// 新手須知的線條圖示（24×24、只描邊；顏色、粗細由 CSS 給）：首頁「新手須知」那塊和新手須知頁共用
const GUIDE_ICONS = {
  camera: '<path d="M3.5 8.5h3.2l1.8-2.8h7l1.8 2.8h3.2v10.3H3.5z"/><circle cx="12" cy="13.2" r="3.4"/>',
  binoculars: '<circle cx="6.8" cy="15.6" r="3.6"/><circle cx="17.2" cy="15.6" r="3.6"/><path d="M4 13.2l2.2-7.4h3.4v9.6M20 13.2l-2.2-7.4h-3.4v9.6M9.6 10.4h4.8"/>',
  dress: '<path d="M8.6 4.2L4 6.8l1.9 4 2.1-1V20h8V9.8l2.1 1 1.9-4-4.6-2.6c-.6 1.6-1.9 2.5-3.4 2.5s-2.8-.9-3.4-2.5z"/>',
  mic: '<rect x="9" y="3" width="6" height="11" rx="3"/><path d="M5.5 11a6.5 6.5 0 0 0 13 0M12 17.5V21M8.5 21h7"/>',
  info: '<circle cx="12" cy="12" r="9"/><path d="M12 11v5.5M12 7.6v.2"/>',
  star: '<path d="M12 3.5l2.6 5.3 5.9.9-4.25 4.1 1 5.85L12 16.9l-5.25 2.75 1-5.85L3.5 9.7l5.9-.9z"/>',
  sound: '<path d="M4 9.5h3.5L12 5.5v13l-4.5-4H4z"/><path d="M15.5 9a4 4 0 0 1 0 6M18 6.5a7.5 7.5 0 0 1 0 11"/>'
};
// 每條規定卡上的英文小標和圖示（手燈那條用會換色的手燈，不用圖示；沒列到的規定用 info 圖示）
const RULE_ART = {
  "rule-photo": ["NO PHOTOS · NO REC", GUIDE_ICONS.camera],
  "rule-binoculars": ["NO BINOCULARS", GUIDE_ICONS.binoculars],
  "rule-penlight": ["PENLIGHT", ""],
  "rule-dresscode": ["DRESS CODE", GUIDE_ICONS.dress],
  "rule-etiquette": ["CHEER", GUIDE_ICONS.mic]
};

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
// 單語可索引判定：目前三語條件相同，日後可依 GSC 報表按語系獨立收斂，並自動連動 robots、hreflang、sitemap 與 ItemList
const isIndexable = (s, lang) => Boolean(s) && !s.hold && !s.upcoming;
const indexableSongsOf = lang => SONGS.filter(s => isIndexable(s, lang));
const INDEXABLE_SONGS = indexableSongsOf("zh");
const SONG_BY_ID = new Map(SONGS.map(s => [s.id, s]));
const RESEARCH_BY_ID = new Map();
{
  const rDir = path.join(root, "research");
  if (fs.existsSync(rDir)) {
    for (const f of fs.readdirSync(rDir)) {
      if (!f.endsWith(".json")) continue;
      try {
        const obj = JSON.parse(fs.readFileSync(path.join(rDir, f), "utf8"));
        if (obj && obj.id) RESEARCH_BY_ID.set(obj.id, obj);
      } catch {}
    }
  }
}
const TOUR_BY_ID = new Map(TOURS.map(t => [t.id, t]));
const hasLiveVideo = s => Boolean(s.liveVideo || (s.live && s.yt));
// 縮圖、影片連結：YouTube 沒有官方版、只在 niconico 的歌（songs.js 的 nico／nicoThumb）用 niconico 的；跟 app.js 的 thumbSrc 一致
const thumbSrc = (s, big) => s.yt ? `https://i.ytimg.com/vi/${s.yt}/${big ? "hq" : "mq"}default.jpg` : s.nico && s.nicoThumb ? `${s.nicoThumb}.${big ? "L" : "M"}` : "";
const videoUrl = s => s.yt ? `https://www.youtube.com/watch?v=${s.yt}` : s.nico ? `https://www.nicovideo.jp/watch/${s.nico}` : "";
const hasLiveAudio = s => Boolean((s.lives && s.lives.length > 0) && !s.liveVideo && !s.live);
const hasLive = s => Boolean((s.lives && s.lives.length > 0) || s.liveVideo || s.live);
const LIVE_ALL_CNT = SONGS.filter(hasLive).length;
const LIVE_VID_CNT = SONGS.filter(hasLiveVideo).length;
const LIVE_AUD_CNT = SONGS.filter(hasLiveAudio).length;

const cut = (s, n) => (s.length > n ? s.slice(0, n - 1) + "…" : s);
const json = o => JSON.stringify(o).replace(/</g, "\\u003c");

// ── 搜尋結果上看到的文字：標題和描述直接寫出答案（手燈什麼色、哪裡要唱），像 Threads 貼文一樣「內容就是標題」 ──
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
// 推薦練習 9 首的人工撰寫實戰補充（只在建置期按語系注入對應頁面，不打包進 app.js；不重複前半段 tips，只寫實戰節奏與現場提醒）
const STARTER_GUIDE_UPDATED = "2026-12-24";
const STARTER_GUIDE_NOTES = {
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

// 每首歌頁的更新日：那首歌的資料或歌詞最後一次改動的日期（scripts/song-lastmod.mjs），若含人工實戰補充則同步納入更新日；拿不到 git 歷史就全部用網站更新日
const SONG_DATES = songLastmod(root, SONGS.map(s => s.id));
if (!SONG_DATES) console.warn("拿不到 git 歷史（淺層 clone？），歌曲頁的 lastmod 改用網站更新日 " + UPDATED);
const songUpdated = id => {
  const base = (SONG_DATES && SONG_DATES[id]) || UPDATED;
  return STARTER_GUIDE_NOTES[id] && STARTER_GUIDE_UPDATED > base ? STARTER_GUIDE_UPDATED : base;
};
// 攻略頁的更新日（依語系）：文案的更新日和該語系色票牆上任何一首歌最後改動的日期，取最新的
const guideUpdatedOf = lang => [GUIDE.updated, ...indexableSongsOf(lang).map(s => songUpdated(s.id))].filter(Boolean).sort().pop();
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
// 3D 場館頁專用樣式（從 style.css 的 /* venue-css:start */…/* venue-css:end */ 區塊自動抽出，單一來源不重複維護）
const venueCssBlocks = [...css.matchAll(/\/\*\s*venue-css:start\s*\*\/([\s\S]*?)\/\*\s*venue-css:end\s*\*\//g)].map(m => m[1]);
if (venueCssBlocks.length < 6) throw new Error(`build.mjs：style.css 裡的 venue-css 標記不足（找到 ${venueCssBlocks.length} 段）`);
const venueCssOut = await minifyCss(venueCssBlocks.join("\n"));
const VENUE_CSS_V = hash(venueCssOut);

// 新手須知／巡演頁不載主站腳本，全站微互動（js/micro.js）壓縮後直接內嵌
const microInline = (await minifyJs(read("js/micro.js"))).replace(/<\/script/gi, "<\\/script");
// 底部試聽條（js/preview.js）：巡演頁、新手須知頁也內嵌一份，首頁跟著 app.js 打包
const previewInline = (await minifyJs(read("js/preview.js"))).replace(/<\/script/gi, "<\\/script");
// 手機頂欄的漢堡選單（js/nav.js）：同上，巡演、新手須知、沉浸導覽頁內嵌一份
const navInline = (await minifyJs(read("js/nav.js"))).replace(/<\/script/gi, "<\\/script");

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
const VENUE3DV = fs.existsSync(venue3dPath) ? hash(fs.readFileSync(venue3dPath)) : "";
// 場館頁共用邏輯抽成獨立快取檔（venue-app.js），跨場館切換直接命中快取；座位卡（share-card.js）按下才動態載入；
// 每一頁 HTML 只內嵌自己那個場館與對應製作的資料（window.__VENUE_INIT），大幅縮減 HTML 體積
const [venueAppOut, shareCardOut] = await Promise.all([
  minifyJs(["shared/venue.js", "shared/show.js", "js/venue-page.js"].map(read).join("\n;\n")),
  minifyJs(read("js/share-card.js"))
]);
const VENUE_APP_V = hash(venueAppOut);
const SHARE_CARD_V = hash(shareCardOut);
const venueDataMin = Object.fromEntries(await Promise.all(
  VENUE_SRC.map(async f => [path.basename(f, ".js"), (await minifyJs(read(f))).replace(/<\/script/gi, "<\\/script")])
));
const prodDataMin = Object.fromEntries(await Promise.all(
  PROD_SRC.map(async f => [require(path.join(root, f)).id, (await minifyJs(read(f))).replace(/<\/script/gi, "<\\/script")])
));
const VENUE_PRE = [`venue.css?v=${VENUE_CSS_V}`, `venue-app.js?v=${VENUE_APP_V}`, VENUE3DV ? `assets/venue3d.js?v=${VENUE3DV}` : ""].filter(Boolean).join(",");
const venueSongsFiles = {};
// 場館用哪一個舞台製作：場次有 venue3d 指到這個場館的巡演（主打巡演優先）
// 3D 場館的分享預覽圖（scripts/venue-og.mjs 產生）：assets/venue-og/<場館>/<區小寫>.jpg、總覽是 index.jpg；沒有圖回傳 null
const venueOg = (vid, name) => {
  const f = path.join(root, "assets/venue-og", vid, `${name}.jpg`);
  return fs.existsSync(f) ? `${SITE}assets/venue-og/${vid}/${name}.jpg?v=${hash(fs.readFileSync(f))}` : null;
};
const venueTour = v => [...TOURS].sort((a, b) => (b.active ? 1 : 0) - (a.active ? 1 : 0)).find(t => (t.shows || []).some(sh => sh.venue3d === v.id));
// 場館頁用哪個巡演、哪個舞台製作：有場次的照 venueTour；沒有場次但主打巡演的製作寫了這個場館（demo）的是示意場館
//   示意場館：頁面照樣做，舞台借那個製作；不連巡演頁、不顯示票種、不進首頁的「下一場」。沒有頁面回傳 null
const venueSetup = v => {
  const t = venueTour(v), p = t && PRODUCTIONS[t.production || t.id];
  if (p) return { v, tour: t, prod: VENUE.forVenue(p, v), demo: false };
  const d = TOURS.find(x => x.active && ((PRODUCTIONS[x.production || x.id] || {}).venues || {})[v.id] && PRODUCTIONS[x.production || x.id].venues[v.id].demo);
  return d ? { v, tour: d, prod: VENUE.forVenue(PRODUCTIONS[d.production || d.id], v), demo: true } : null;
};
const VENUE_PAGES = VENUES.map(venueSetup).filter(Boolean);
// 有 3D 場館列表（venue/）嗎：兩個以上場館有頁面才做；頂欄、頁尾的連結跟著它
const HAS_VENUE_LIST = VENUE_PAGES.length > 1;
// 場館平面圖 SVG：看台照這個配置（可動席收起來的不畫）＋地板區＋舞台；場館頁的迷你座位圖和場館列表的卡片縮圖共用
//   thumb：列表縮圖，只看不點（不可聚焦、沒有區名和目前座位的點，整張對螢幕閱讀器隱藏，卡片文字就是說明）
function venueMapSvg(venue, prod0, lang, VC, { seats = VENUE.allSeats(venue, prod0), label = "", thumb = false } = {}) {
  const prod = VENUE.forVenue(prod0, venue);
  const S = 4, MW = venue.shell.walls.x + 4, MD = venue.shell.walls.z + 4;
  const mx = x => +((x + MW) * S).toFixed(1), mz = z => +((z + MD) * S).toFixed(1);
  const floorGroups = [...new Set(seats.filter(s => s.kind === "floor").map(s => s.block))].map(b => {
    const ss = seats.filter(s => s.block === b);
    const x0 = Math.min(...ss.map(s => s.x)) - .3, x1 = Math.max(...ss.map(s => s.x)) + .3;
    const z0 = Math.min(...ss.map(s => s.z)) - .45, z1 = Math.max(...ss.map(s => s.z)) + .45;
    return `<g class="vm-block vm-floorblock" data-block="${b}" data-level="1F" tabindex="0" role="button" aria-label="${esc(`${VC.floor} ${b}`)}"><rect class="vm-floor-seats" x="${mx(x0)}" y="${mz(z0)}" width="${((x1 - x0) * S).toFixed(1)}" height="${((z1 - z0) * S).toFixed(1)}" rx="3"/><text class="vm-label" x="${mx((x0 + x1) / 2)}" y="${mz((z0 + z1) / 2)}" text-anchor="middle" dominant-baseline="central">${b}</text></g>`;
  }).join("");
  const st = prod.stage, sz0 = VENUE.origin(venue, prod) + st.setback;
  const stageSvg = `<rect class="vm-stage" x="${mx(-st.w / 2)}" y="${mz(sz0)}" width="${st.w * S}" height="${st.d * S}" rx="4"/><text class="vm-stage-label" x="${mx(0)}" y="${mz(sz0 + st.d / 2)}" text-anchor="middle" dominant-baseline="central">${esc(VC.stageMark)}</text>`;
  const markSvg = thumb ? "" : `<g id="vmMark" class="vm-mark" style="display:none"><circle r="9"/><circle r="4"/></g>`;
  // 展覽館只用一部分（製作有 partition）：畫出隔間牆，圖裁到牆為止
  const ar = VENUE.area(venue, prod);
  //   舞台不靠牆（front）：舞台後面是後台，畫一條幕、圖從幕前面開始
  //   球場、田徑場（地板有外形，看台一圈）：幕只畫舞台那麼寬，圖不裁（舞台後面還有看台）
  const ring = !!venue.floor.shape;
  const backstage = ar.z0 > -venue.floor.d / 2 + 0.5;
  const hline = (z, hw = venue.shell.walls.x) => `<line class="vm-partition" x1="${mx(-hw)}" y1="${mz(z)}" x2="${mx(hw)}" y2="${mz(z)}"/>`;
  const wallSvg = (ar.wall != null ? hline(ar.wall) : "") + (backstage ? hline(ar.z0, ring ? prod.stage.w / 2 : undefined) : "");
  let svg = VENUE.mapSvg(venue, { seats, scale: S, lang, label: esc(label), extra: wallSvg + stageSvg + floorGroups + markSvg });
  if (ar.wall != null || (backstage && !ring)) svg = svg.replace(/viewBox="0 0 ([\d.]+) ([\d.]+)"/, (m, w, h) => {
    const y0 = backstage && !ring ? mz(ar.z0 - 2) : 0, y1 = ar.wall != null ? mz(ar.wall + 2) : +h;
    return `viewBox="0 ${y0} ${w} ${+(y1 - y0).toFixed(1)}"`;
  });
  // 舞台後方的區（可能不賣）在圖上淡一點
  for (const b of (VENUE.layout(venue, prod).behind || [])) svg = svg.replace(`class="vm-block" data-block="${b}"`, `class="vm-block is-behind" data-block="${b}"`);
  if (!thumb) return svg.replace('role="img"', `role="group" data-scale="${S}"`);
  return svg
    .replace(/ role="img" aria-label="[^"]*"/, ' aria-hidden="true" focusable="false"')
    .replace(/<text class="vm-(?:label|stage-label)"[^>]*>[^<]*<\/text>/g, "")
    .replace(/ tabindex="0" role="button" aria-label="[^"]*"/g, "")
    .replace('class="venue-map"', 'class="venue-map venue-map-thumb" preserveAspectRatio="xMidYMid meet"');
}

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
// 歌曲頁的「沉浸」：到沉浸導覽的場館裡看這首（取代原本的沉浸模式）。練習頁要知道哪首能去哪裡：
//   ok   有 MV、有逐句歌詞，沉浸導覽放得了的歌
//   live 沉浸導覽有現場版（有現場影片的逐句歌詞）的歌；練習頁正在看現場版、這首卻沒有時，不帶秒數過去
//   demo 示意場館：全部歌都能選；lock 有場次的場館只放這個巡演的預熱歌單（tours[巡演 id]）
//   def  沒有記住的場館、或記住的場館沒有這首時去的地方（第一個示意場館）
const IMM = (() => {
  const ok = SONGS.filter(s => lyIndex[s.id] != null && (s.yt || s.nico)).map(s => s.id), okSet = new Set(ok);
  const demo = VENUE_PAGES.filter(x => x.demo).map(x => x.v.id);
  const lock = {}, tours = {};
  for (const x of VENUE_PAGES.filter(x => !x.demo)) {
    lock[x.v.id] = x.tour.id;
    tours[x.tour.id] = tours[x.tour.id] || [...new Set((x.tour.groups || []).flatMap(g => g.songs || []))].filter(id => okSet.has(id));
  }
  const live = ok.filter(id => SONG_BY_ID.get(id).liveVideo && liveHashes[id]);
  return { def: demo.includes("taipei-dome") ? "taipei-dome" : demo[0] || Object.keys(lock)[0] || "", demo, lock, tours, ok, live };
})();
src = mustReplace(src, "</body>", `<script type="application/json" id="immData">${JSON.stringify(IMM).replace(/</g, "\\u003c")}</script>\n</body>`, "index.html </body> immData");
src = mustReplace(src, '<html lang="zh-Hant-TW">', `<html lang="zh-Hant-TW" data-lyrics="${LYV}"${STAGE3DV ? ` data-stage3d="${STAGE3DV}"` : ""}${VENUE_PRE ? ` data-venue-pre="${VENUE_PRE}"` : ""}>`, 'index.html <html lang="zh-Hant-TW">');

// 每種語言的字典另存一個小檔，英文版只載英文、日文版只載日文；只保留執行期（app.js、共用模組與歌曲／歌詞資料）會用到的 key
const runtimeKeySet = new Set([
  "歌ネット ↗", "在 YouTube 開啟 ↗", "在 niconico 開啟 ↗", "尚未公開", "預留曲目", "尚無 MV", "即將發行", "合作",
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
  zh: { label: "站內導覽", open: "開啟站內導覽", settings: "外觀、語言與手燈程式", home: "首頁", songs: "歌曲練習", guide: "新手須知", tour: "2027 巡迴", venue: "沉浸導覽" },
  en: { label: "Site navigation", open: "Open site navigation", settings: "Theme, language and penlight app", home: "Home", songs: "Songs", guide: "Guide", tour: "2027 Tour", venue: "Immersive View" },
  ja: { label: "サイト内ナビ", open: "サイト内ナビを開く", settings: "表示・言語・ペンライトアプリ", home: "トップ", songs: "曲で練習", guide: "初心者ガイド", tour: "2027ツアー", venue: "没入ビュー" }
};
// 首頁模板（index.html）的 #home 裡有三種頁面的區塊：首頁 /、歌曲練習 songs/、歌曲頁 song/<id>/ 各自剝掉用不到的。
// 每塊以那段的中文註解開頭、六格縮排的 </section> 結尾（裡面巢狀的 section 縮排更深，不會誤配）
const SECTION_RE = {
  hero: /[ \t]*<!-- 主視覺：[\s\S]*?\n {6}<\/section>\n+/,
  homeLinks: /[ \t]*<!-- 首頁入口卡[\s\S]*?<section class="home-links" id="homeLinks"[^>]*><\/section>\n+/,
  homeNotes: /[ \t]*<!-- 新手須知重點[\s\S]*?<section class="home-notes" id="homeNotes"[^>]*><\/section>\n+/,
  songsHero: /[ \t]*<!-- 歌曲練習頁主視覺[\s\S]*?\n {6}<\/section>\n+/,
  latest: /[ \t]*<!-- 最近幾首：[\s\S]*?\n {6}<\/section>\n+/,
  songs: /[ \t]*<!-- 全部歌曲：[\s\S]*?\n {6}<\/section>\n+/,
  faq: /[ \t]*<!-- 常見問題 -->[\s\S]*?\n {6}<\/section>\n+/
};
const stripSections = (html, keys, label) => keys.reduce((h, k) => mustReplace(h, SECTION_RE[k], "", `${label} strip #${k}`), html);
// <html data-page>：app.js 靠它分首頁（home）和歌曲練習頁（songs）
const markPage = (html, kind) => mustReplace(html, /<html lang="([^"]+)" /, (m, lang) => `<html lang="${lang}" data-page="${kind}" `, `page data-page=${kind}`);

function renderBarNav(L, rest) {
  const n = NAV_COPY[L.code] || NAV_COPY.zh;
  const activeTour = TOURS.find(t => t.active) || TOURS[0];
  const cur = rest === "" ? "home" : rest === "songs/" || rest.startsWith("song/") ? "songs" : rest === "guide/" ? "guide" : rest.startsWith("tour/") ? "tour" : rest === "venue/" ? "venue" : "";
  const items = [
    ["home", "./", n.home],
    ["songs", "songs/", n.songs],
    ...(HAS_VENUE_LIST ? [["venue", "venue/", n.venue]] : []),
    ["guide", "guide/", n.guide],
    ...(activeTour ? [["tour", `tour/${activeTour.id}/`, n.tour]] : [])
  ];
  // 手機：連結收進右上角的漢堡（#barNavBtn），打開是滿版清單（js/nav.js）；電腦版照舊一排放在頂欄
  const navBtn = `<button type="button" class="bar-btn icon bar-nav-btn" id="barNavBtn" aria-label="${esc(n.open)}" aria-expanded="false" aria-controls="barNav"><svg viewBox="0 0 24 24" aria-hidden="true"><path class="nb-1" d="M4 7h16"/><path class="nb-2" d="M4 12h16"/><path class="nb-3" d="M4 17h16"/></svg></button>`;
  return `${navBtn}<nav class="bar-nav" id="barNav" aria-label="${esc(n.label)}">${items.map(([k, href, text]) => `<a class="bar-nav-link" href="${href}" data-nav="${k}"${cur === k ? ' aria-current="page"' : ""}>${esc(text)}</a>`).join("")}</nav>`;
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
  // 右上角的設定鈕（外觀、語言、手燈程式）：漢堡現在是站內導覽，這顆的名字講清楚裡面有什麼
  html = mustReplace(html, /(id="barMenuBtn" aria-label=")[^"]*(")/, (m, a, b) => `${a}${esc((NAV_COPY[L.code] || NAV_COPY.zh).settings)}${b}`, "langTemplate barMenuBtn");
  if (SHORT[L.code]) html = mustReplace(html, /(<span class="mark-name">)[^<]*(<\/span>)/, (m, a, b) => `${a}${SHORT[L.code]}${b}`, "langTemplate mark-name");
  if (up) html = html.replace(/(\s(?:href|src)=")((?:favicon\.ico|assets\/|style\.css|songs\.js|karaoke-sources\.js|app\.js)[^"]*")/g, `$1${up}$2`);
  return html;
}

// hreflang：只列出可索引的語言版本（noindex 頁不輸出 hreflang；只剩單一可索引語言也不輸出；中文可索引時才附 x-default）
const indexableLangsForRest = rest => {
  const m = /^song\/([^/]+)\/$/.exec(rest);
  if (m) {
    const s = SONG_BY_ID.get(m[1]);
    return LANGS.filter(x => isIndexable(s, x.code));
  }
  return LANGS;
};
const altLinks = (rest, selfIndexable = true) => {
  if (!selfIndexable) return "";
  const langs = indexableLangsForRest(rest);
  if (langs.length < 2) return "";
  const links = langs.map(x => `<link rel="alternate" hreflang="${x.hreflang}" href="${SITE}${x.dir}${rest}">`);
  if (langs.some(x => x.code === "zh")) links.push(`<link rel="alternate" hreflang="x-default" href="${SITE}${rest}">`);
  return links.join("\n");
};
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
  const ogImg = og ? og.img : song && thumbSrc(song, true) ? thumbSrc(song, true) : OG_IMG;
  const ogW = !og && song && thumbSrc(song, true) ? (song.yt ? 480 : 360) : 1200;
  const ogH = !og && song && thumbSrc(song, true) ? (song.yt ? 360 : 270) : 630;
  const ogAlt = og ? og.alt : song ? title : T("Ado 應援指南：看 MV，跟著同步歌詞先把應援練熟");
  const selfIndexable = !robots || !/noindex/i.test(robots);
  const seoBlock = [
    `<link rel="canonical" href="${url}">`,
    altLinks(rest, selfIndexable),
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
  // 頁尾「網站」那組在歌曲練習後面加 3D 場館（有列表頁才有）和攻略頁連結，順序跟頂欄一樣；文字放 NAV_COPY、guide-data.js，不進執行期字典
  const tpl = mustReplace(langTemplate(L, T), "<!-- build:foot-pages -->", () => `${HAS_VENUE_LIST ? `<a href="venue/">${esc((NAV_COPY[L.code] || NAV_COPY.zh).venue)}</a>\n            ` : ""}<a href="guide/">${esc(GC.linkFoot)}</a>`, "footer pages");
  const thumbHtml = (s, w, h, lazy) => thumbSrc(s)
    ? `<img class="thumb" src="${thumbSrc(s)}" alt="" width="${w}" height="${h}" decoding="async"${lazy ? ' loading="lazy"' : ""}>`
    : `<span class="thumb thumb-ph" aria-hidden="true" data-ch="${esc([...s.ja][0] || "")}"><span>${esc(s.upcoming ? T("預留曲目") : T("尚無 MV"))}</span></span>`;
  const icon = a => `<svg class="a-${a}" role="img" aria-label="${esc(T(ACT_MAP[a]?.name || a))}"><use href="#${ACT_MAP[a]?.icon || "i-sing"}"/></svg>`;
  const penDots = s => sharedPenDots(s, PEN, T);
  // 試聽鍵（js/preview.js 的底部試聽條）：Apple Music 有試聽的歌才有（apple-previews.js）
  const pvBtn = (s, cls) => previewBtn(s, APPLE, L.code, cls);
  const subOf = s => [namePart(s, L.code), s.cover ? T("翻唱") : (s.collab ? T("合作") : ""), s.upcoming ? T("即將發行") : ""].filter(Boolean).join("・");
  const actIcons = s => s.acts.filter(a => a !== "listen").map(icon).join("");
  const tipsOf = s => (s.hold || s.sug ? [] : s.tips || []).map(t => T(t));

  // ── 首頁（靜態預渲染歌曲清單，讓搜尋引擎與 AI 爬蟲能直接索引所有內部連結） ──
  const usedActs = new Set(SONGS.flatMap(s => s.acts.filter(a => a !== "listen")));
  const homeLegendHtml = Object.keys(ACT_MAP).filter(a => usedActs.has(a)).map(a => `<span class="a-${a}">${icon(a)}${T(ACT_MAP[a].name)}</span>`).join("");
  const ORIGINAL_SONGS = SONGS.filter(s => !s.cover && !s.collab);
  // 全部歌曲的音樂牆（跟 app.js 的 rowHtml／yearTileHtml 同一個樣子）：預渲染預設分類（原創曲）全部，每年前面一格年份
  const tileGlow = s => {
    const p = sharedPenOf(s, PEN, T);
    if (p.none) return "";
    const k = p.keys.find(x => x !== "彩" && PENC[x]);
    return k ? PENC[k][1] : (p.keys.includes("彩") ? "#a374ff" : "");
  };
  const tileHtml = s => {
    const glow = tileGlow(s);
    const cover = thumbSrc(s, true) ? `<img class="thumb" src="${thumbSrc(s, true)}" alt="" width="480" height="360" decoding="async" loading="lazy">` : thumbHtml(s, 480, 360, true);
    const live = s.liveVideo || (s.live && s.yt) ? `<span class="live-tag is-video">${T("Live 影片")}</span>` : "";
    const tags = live;
    const acts = `${actIcons(s)}${s.free ? `<span class="free">${T("自由搖")}</span>` : ""}`;
    return `<li class="tile"${glow ? ` style="--glow:${glow}"` : ""}><a class="tile-a" href="song/${s.id}/" data-id="${s.id}"><span class="tile-text"><span class="ja" lang="ja">${esc(s.ja)}</span><span class="sub"><span class="zh">${esc(subOf(s))}</span>${penDots(s)}</span></span><span class="cover">${cover}${tags ? `<span class="cover-tags">${tags}</span>` : ""}${acts ? `<span class="acts">${acts}</span>` : ""}<span class="cover-play" aria-hidden="true"><svg viewBox="0 0 24 24"><path d="M8 5.2v13.6L19 12z"/></svg></span></span></a>${pvBtn(s)}</li>`;
  };
  // 照推出順序：每一年一組（左邊一欄年份標示，捲動時黏住；右邊那年的封面）。樣子跟 app.js 的 yearGroupHtml 一致
  const yearGroups = [];
  ORIGINAL_SONGS.forEach(s => { const y = (s.date || "").slice(0, 4); let g = yearGroups[yearGroups.length - 1]; if (!g || g.y !== y) yearGroups.push(g = { y, items: [] }); g.items.push(s); });
  const homeSongListHtml = yearGroups.map(g => `<li class="wall-yr"${g.y ? ` data-year="${g.y}"` : ""}>${g.y ? `<h3 class="wall-yr-head"><span class="wall-year-n">${g.y}</span><span class="wall-year-c">${esc(T("{0} 首", g.items.length))}</span></h3>` : ""}<ul class="wall-yr-tiles">${g.items.map(tileHtml).join("")}</ul></li>`).join("");
  // 最近幾首＝唱片櫃最前面的展示位：封套＋抽出一點的黑膠（圈心是手燈色）；樣子跟 app.js 的 setupShelf 一致
  const shelfHtml = (list, lazy = false) => list.map((s, i) => { const glow = tileGlow(s); return `<li${glow ? ` style="--glow:${glow}"` : ""}><a class="card" href="song/${s.id}/" data-id="${s.id}"><span class="lw-rec"><span class="lw-vinyl" aria-hidden="true"></span><span class="lw-sleeve">${thumbSrc(s, true) ? `<img class="thumb" src="${thumbSrc(s, true)}" alt="" width="480" height="360" decoding="async"${lazy && i ? ' loading="lazy"' : ""}>` : thumbHtml(s, 480, 360, lazy)}</span></span><span class="card-text">${s.date ? `<span class="card-date">${esc(s.date.replace(/-/g, "."))}</span>` : ""}<span class="card-ja" lang="ja">${esc(s.ja)}</span><span class="card-sub"><span>${esc(subOf(s))}</span><span class="acts">${actIcons(s)}</span></span></span></a></li>`; }).join("");
  // 歌曲練習頁主視覺：推薦練習 9 首（底下那排小縮圖＝歌單連結，滑過或聚焦會把那首轉到正中間）＋正中間那首的說明，先預渲染第一首
  const PAPER = STARTERS.filter(s => s.yt);
  const paperPicksHtml = PAPER.map((s, i) => `<li><a class="sh-pick" href="song/${s.id}/" data-id="${s.id}"${i ? "" : ' aria-current="true"'}><span class="card-text"><span class="card-ja" lang="ja">${esc(s.ja)}</span></span></a></li>`).join("");
  const homeLatestShelfHtml = shelfHtml(LATEST, true);

  // 常見問題：結構化資料直接讀這個語言畫面上的文字，兩邊一致
  const FAQ = [...tpl.matchAll(/<div class="faq-item">\s*<h3 class="faq-q">([\s\S]*?)<\/h3>[\s\S]*?<p>([\s\S]*?)<\/p>/g)]
    .map(m => m.slice(1).map(t => t.replace(/<br\s*\/?>/g, " ").replace(/<[^>]+>/g, "").replace(/&amp;/g, "&").replace(/\s+/g, " ").trim()));
  if (!FAQ.length) throw new Error("index.html 找不到常見問題（div.faq-item 裡的 h3.faq-q 和回答）");
  const home = SITE + L.dir;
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
  homeHtml = stripSections(homeHtml, ["songsHero", "latest", "songs"], "home");
  homeHtml = markPage(homeHtml, "home");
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
  songsHtml = mustReplace(songsHtml, '<h1 id="sTitle" lang="ja"></h1>', '<p id="sTitle" lang="ja"></p>', "songs #sTitle");
  songsHtml = stripSections(songsHtml, ["hero", "homeLinks", "homeNotes", "faq"], "songs");
  songsHtml = markPage(songsHtml, "songs");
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
    songsHtml = mustReplace(songsHtml, '<div class="sh-flat" id="paperFlat" aria-hidden="true"></div>', `<div class="sh-flat" id="paperFlat" aria-hidden="true"><img class="sh-card is-on" src="https://i.ytimg.com/vi/${s0.yt}/mqdefault.jpg" alt="" width="320" height="180" fetchpriority="high"></div>`, "songs #paperFlat");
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
  // 「演唱會應援練習原則」下面接一條到攻略＆手燈總表的入口（歌曲頁會連同這段一起剝掉）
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
          "inLanguage": L.html,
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

    const tie = s.tie ? T(s.tie) : "";
    const album = s.album ? T(s.album) : "";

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
<script>${previewInline}</script>
<script>${navInline}</script>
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
  // 電腦上的平滑捲動（js/micro.js 的 smooth；同一頁的錨點連結也會滑過去）
  var ss=MI&&MI.smooth?MI.smooth():null;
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
  // ── 巡演頁（tour/<id>/）──
  var tourPage=document.querySelector(".tour-page");
  function jstDay(ms){return Math.floor((ms+9*3600e3)/864e5);}
  function put(el,t){if(el&&el.textContent!==t)el.textContent=t;}
  var ENDED=4*3600e3,TD=null,tdEl=document.getElementById("tourCountData");
  if(tdEl){try{TD=JSON.parse(tdEl.textContent);}catch(e){}}
  // 主視覺滿版：往上拉到頁面最頂端、頂欄蓋在上面（跟首頁、歌曲練習頁一樣量 --hero-pull、--bar-h；--sbw 是捲軸寬，吊繩那排也用）
  var heroSec=document.querySelector(".tour-hero, .stage-hero");
  function heroFit(){
    var root=document.documentElement;
    root.style.setProperty("--sbw",Math.max(0,innerWidth-root.clientWidth)+"px");
    if(!heroSec)return;
    heroSec.style.setProperty("--hero-pull","0px");
    heroSec.style.setProperty("--hero-pull",Math.round(heroSec.getBoundingClientRect().top+scrollY)+"px");
    if(bar)heroSec.style.setProperty("--bar-h",Math.round(bar.offsetHeight)+"px");
  }
  heroFit();addEventListener("resize",heroFit);
  // 主視覺往下捲：滿版的暗舞台慢慢內縮成內容欄寬的圓角卡（--hp 0→1，捲過半個畫面高就縮完）；減少動態時不縮；3D 場館列表頁維持全幅不縮
  var hpBand=document.querySelector(".tour-hero-band, .stage-band:not(.gs-stage):not(.venue-band)");
  if(hpBand&&!reduce){
    var hpTick=0;
    function hpSync(){
      hpTick=0;
      var p=Math.max(0,Math.min(1,scrollY/Math.max(1,Math.min(hpBand.offsetHeight,innerHeight)*.5)));
      p=1-(1-p)*(1-p);
      hpBand.style.setProperty("--hp",p.toFixed(4));
    }
    addEventListener("scroll",function(){if(!hpTick)hpTick=requestAnimationFrame(hpSync);},{passive:true});
    hpSync();
  }
  // 本頁導覽：電腦黏在頂欄下、捲過主視覺後變毛玻璃；手機捲過主視覺才從底部浮上來。捲到哪一段，底下那塊膠囊就滑過去，細線是整頁讀到哪
  var local=document.getElementById("tourLocal");
  if(local){
    var chipBox=local.querySelector(".tl-chips"),ind=local.querySelector(".tl-ind"),bar2=local.querySelector(".tl-progress i"),heroEl=document.querySelector(".tour-hero-band");
    var chips=[].slice.call(local.querySelectorAll(".tl-chip")).map(function(a){return{a:a,el:document.getElementById(a.getAttribute("data-sec"))};}).filter(function(x){return x.el;});
    var curChip=null,tick3=0,indReady=false;
    // 頂欄實際多高，本頁導覽就黏在那下面（段落捲到的位置也跟著扣）
    function barH(){if(bar)document.body.style.setProperty("--tour-bar",bar.offsetHeight+"px");}
    barH();
    function moveInd(c){
      if(!c){ind.style.opacity="0";return;}
      ind.style.opacity="";
      ind.style.setProperty("--x",c.a.offsetLeft+"px");ind.style.setProperty("--w",c.a.offsetWidth+"px");
      if(!indReady){void ind.offsetWidth;indReady=true;ind.classList.add("is-ready");}
    }
    function upd(){
      tick3=0;
      var line=innerHeight*.35,act=null;
      chips.forEach(function(c){if(c.el.getBoundingClientRect().top<=line)act=c;});
      if(act!==curChip){
        curChip=act;
        chips.forEach(function(c){var on=c===act;c.a.classList.toggle("is-active",on);if(on)c.a.setAttribute("aria-current","location");else c.a.removeAttribute("aria-current");});
        moveInd(act);
        // 手機上一排放不下：把亮起來的那顆捲到看得到（只捲這一排，不動整頁）
        if(act&&chipBox.scrollWidth>chipBox.clientWidth){var l=act.a.offsetLeft-chipBox.clientWidth/2+act.a.offsetWidth/2;chipBox.scrollTo({left:Math.max(0,l),behavior:reduce?"auto":"smooth"});}
      }
      var hb=heroEl?heroEl.getBoundingClientRect().bottom:0;
      local.classList.toggle("is-shown",hb<80);
      var cs=getComputedStyle(local);
      local.classList.toggle("is-stuck",cs.position==="sticky"&&local.getBoundingClientRect().top<=parseFloat(cs.top)+1);
      var max=document.documentElement.scrollHeight-innerHeight;
      if(bar2)bar2.style.transform="scaleX("+(max>0?Math.min(1,scrollY/max):0).toFixed(4)+")";
    }
    addEventListener("scroll",function(){if(!tick3)tick3=requestAnimationFrame(upd);},{passive:true});
    addEventListener("resize",function(){barH();curChip=undefined;upd();});
    chips.forEach(function(c){c.a.addEventListener("click",function(e){
      e.preventDefault();if(ss)ss.toEl(c.el);else c.el.scrollIntoView({behavior:reduce?"auto":"smooth",block:"start"});
      history.replaceState(null,"",location.pathname+location.search+"#"+c.el.id);
    });});
    if(document.fonts&&document.fonts.ready)document.fonts.ready.then(function(){curChip=undefined;upd();});
    upd();
  }
  // 主視覺：滑鼠移動時一圈柔光跟著走；捲出畫面就把聚光燈、光點停掉
  var bandEl=document.querySelector(".tour-hero-band");
  if(bandEl){
    if(!reduce&&matchMedia("(hover: hover)").matches)bandEl.addEventListener("pointermove",function(e){
      var r=bandEl.getBoundingClientRect();
      bandEl.style.setProperty("--mx",(e.clientX-r.left)+"px");bandEl.style.setProperty("--my",(e.clientY-r.top)+"px");
    });
  }
  // 翻滾轉環：一圈 MV 封面自己慢慢轉。左右拖是轉圈、上下拖（滑鼠）是整圈翻滾；放手後照甩的速度繼續轉，再慢慢回到原本的角度和速度。
  // 點一張（沒拖動）進那首歌。往下捲時整圈往後仰。減少動態時不自己轉、放手就停
  var tb=document.getElementById("tourTumble");
  if(tb&&bandEl){
    var ring=tb.querySelector(".tb-ring"),tbCur=tb.querySelector(".tb-cursor");
    var VIEW=parseFloat(getComputedStyle(tb).getPropertyValue("--view"));if(isNaN(VIEW))VIEW=-13;
    var IDLE=reduce?0:-5,ry=reduce?-14:0,rx=0,vy=IDLE,vx=0,tbDrag=null,tbMoved=0,tbSup=false,tbLast=0,tbRaf=0,tbOn=true,syP=0,tiltT=0,tiltP=0;
    tb.classList.add("is-live");
    function tbApply(){ring.style.transform="translateZ(calc(var(--R) * -.5)) rotateX("+(VIEW+rx-syP*26+tiltP*5).toFixed(2)+"deg) rotateY("+ry.toFixed(2)+"deg)";}
    function tbStep(t){
      tbRaf=0;
      var dt=tbLast?Math.min(.05,(t-tbLast)/1000):.016;tbLast=t;
      if(!tbDrag){
        vy+=(IDLE-vy)*(1-Math.exp(-dt*1.1));
        ry+=vy*dt;if(Math.abs(ry)>7200)ry%=360;
        var goal=Math.round(rx/360)*360;
        vx+=(-(rx-goal)*16-vx*5)*dt;rx+=vx*dt;
        if(Math.abs(rx-goal)<.05&&Math.abs(vx)<.6){rx=0;vx=0;}
      }
      tiltP+=(tiltT-tiltP)*(1-Math.exp(-dt*4));
      tbApply();
      var idle=!tbDrag&&rx===0&&Math.abs(vy-IDLE)<.01&&Math.abs(tiltT-tiltP)<.002;
      if(tbOn&&!document.hidden&&!(reduce&&idle))tbRaf=requestAnimationFrame(tbStep);else tbLast=0;
    }
    function tbKick(){if(!tbRaf&&tbOn&&!document.hidden)tbRaf=requestAnimationFrame(tbStep);}
    function tbSync(){var r=bandEl.getBoundingClientRect();syP=Math.max(0,Math.min(1,-r.top/Math.max(1,r.height)));bandEl.classList.toggle("is-away",r.bottom<0);tbKick();}
    tb.addEventListener("pointerdown",function(e){
      tbSup=false;
      if(e.button>0||e.metaKey||e.ctrlKey||e.shiftKey||e.altKey)return;
      tbDrag={x:e.clientX,y:e.clientY,t:performance.now(),id:e.pointerId,mouse:e.pointerType==="mouse",a:e.target.closest("a.tb-card")};
      tbMoved=0;vy=0;vx=0;
      try{tb.setPointerCapture(e.pointerId);}catch(err){}
      tb.classList.add("is-drag");tbKick();
    });
    tb.addEventListener("pointermove",function(e){
      if(e.pointerType==="mouse"){
        var r=tb.getBoundingClientRect();
        tbCur.style.transform="translate3d("+Math.round(e.clientX-r.left)+"px,"+Math.round(e.clientY-r.top)+"px,0)";
        if(!reduce){tiltT=(e.clientY-r.top)/r.height-.5;tbKick();}
      }
      if(!tbDrag||e.pointerId!==tbDrag.id)return;
      var now=performance.now(),dx=e.clientX-tbDrag.x,dy=e.clientY-tbDrag.y,dt=Math.max(8,now-tbDrag.t)/1000,tumble=tbDrag.mouse&&!reduce;
      tbMoved+=Math.abs(dx)+Math.abs(dy);
      ry+=dx*.3;if(tumble)rx-=dy*.4;
      vy=vy*.5+dx*.3/dt*.5;vx=tumble?vx*.5-dy*.4/dt*.5:0;
      tbDrag.x=e.clientX;tbDrag.y=e.clientY;tbDrag.t=now;
      tbKick();
    });
    function tbUp(e){
      if(!tbDrag||e.pointerId!==tbDrag.id)return;
      var a=tbDrag.a,cancel=e.type==="pointercancel";
      if(performance.now()-tbDrag.t>90){vy=0;vx=0;}
      vy=Math.max(-900,Math.min(900,vy));vx=Math.max(-1400,Math.min(1400,vx));
      if(reduce||cancel){vy=cancel?IDLE:0;vx=0;}
      tbDrag=null;tb.classList.remove("is-drag");tbKick();
      tbSup=true;
      if(!cancel&&tbMoved<6&&a)location.assign(a.href);
    }
    tb.addEventListener("pointerup",tbUp);tb.addEventListener("pointercancel",tbUp);
    tb.addEventListener("click",function(e){if(tbSup){e.preventDefault();tbSup=false;}});
    tb.addEventListener("pointerenter",function(e){if(e.pointerType==="mouse")tb.classList.add("is-hover");});
    tb.addEventListener("pointerleave",function(){tb.classList.remove("is-hover");tiltT=0;tbKick();});
    tb.addEventListener("dragstart",function(e){e.preventDefault();});
    if(window.IntersectionObserver)new IntersectionObserver(function(es){tbOn=es[es.length-1].isIntersecting;tbKick();}).observe(bandEl);
    document.addEventListener("visibilitychange",tbKick);
    var tbTick=0;
    addEventListener("scroll",function(){if(!tbTick)tbTick=requestAnimationFrame(function(){tbTick=0;tbSync();});},{passive:true});
    tbSync();
  }
  // 開演倒數：挑最近、還沒結束的那場（開演後 4 小時內算正在開演），天、時、分、秒一格一格往上翻；全部演完就不顯示
  var cd=document.getElementById("tourCount");
  if(cd&&TD&&TD.shows&&TD.shows.length){
    var cdShows=TD.shows.map(function(s){return{s:s,at:Date.parse(s.at)};}).sort(function(a,b){return a.at-b.at;});
    var cdLead=document.getElementById("tourCountLead"),cdName=document.getElementById("tourCountName"),cdMeta=document.getElementById("tourCountMeta"),cdClock=document.getElementById("tourCountClock"),cdLive=document.getElementById("tourCountLive"),cdBar=document.getElementById("tourCountBar"),cdFill=document.getElementById("tourCountFill");
    var odos={};[].forEach.call(cd.querySelectorAll(".tc-odo"),function(el){odos[el.getAttribute("data-u")]=el;});
    var LEAD=100*864e5,cdFirst=true,spinning=false,cdTimer=0;
    // 一格數字：變了的那一位，舊數字往上滑走、新數字從下面上來
    function odo(el,str,force){
      var old=el._v;if(old===str&&!force)return;el._v=str;
      if(reduce||!old||old.length!==str.length){el.innerHTML=str.split("").map(function(c){return'<span class="od"><span class="od-c">'+c+'</span></span>';}).join("");return;}
      for(var i=0;i<str.length;i++){
        if(old.charAt(i)===str.charAt(i))continue;
        var cell=el.children[i];
        cell.innerHTML='<span class="od-c">'+old.charAt(i)+'</span><span class="od-c">'+str.charAt(i)+'</span>';
        cell.classList.remove("is-roll");void cell.offsetWidth;cell.classList.add("is-roll");
      }
    }
    function pad(n){return n<10?"0"+n:String(n);}
    function cdRender(){
      var now=Date.now(),x=null,T=TD.t;
      for(var i=0;i<cdShows.length;i++)if(now<cdShows[i].at+ENDED){x=cdShows[i];break;}
      if(!x){cd.hidden=true;clearInterval(cdTimer);return;}
      var live=now>=x.at,dd=jstDay(x.at)-jstDay(now),state=live?"live":dd<=0?"today":"days";
      put(cdLead,live?T.live:x===cdShows[0]?T.first:T.next);put(cdName,x.s.name);put(cdMeta,x.s.meta);
      cdClock.hidden=live;cdLive.hidden=!live;
      if(!live&&!spinning){
        var left=Math.max(0,x.at-now),d=Math.floor(left/864e5),h=Math.floor(left/36e5)%24,m=Math.floor(left/6e4)%60,s=Math.floor(left/1e3)%60;
        odo(odos.d,String(d).length<2?pad(d):String(d));odo(odos.h,pad(h));odo(odos.m,pad(m));odo(odos.s,pad(s));
        cdClock.setAttribute("aria-label",T.sr.replace("{0}",x.s.name).replace("{1}",d).replace("{2}",h).replace("{3}",m));
      }
      cd.className="tour-count is-"+state;cd.hidden=false;
      var xi=cdShows.indexOf(x),from=xi>0?cdShows[xi-1].at:x.at-LEAD,pct=Math.min(1,Math.max(0,(now-from)/(x.at-from)));
      if(cdFirst){void cdFill.offsetWidth;cdFirst=false;}
      cdFill.style.transform="scaleX("+pct.toFixed(4)+")";cdBar.setAttribute("aria-valuenow",String(Math.round(pct*100)));
    }
    // 第一次出現像拉霸一樣亂轉幾下再停在正確的數字
    cdRender();
    if(!reduce&&!cdClock.hidden){
      spinning=true;var spins=0;
      var spin=setInterval(function(){
        spins++;
        Object.keys(odos).forEach(function(u){var el=odos[u],len=(el._v||"00").length,r="";for(var i=0;i<len;i++)r+=Math.floor(Math.random()*10);odo(el,r);});
        if(spins>=7){clearInterval(spin);spinning=false;cdRender();}
      },90);
    }
    function cdStart(){clearInterval(cdTimer);cdTimer=setInterval(cdRender,1000);}
    // 分頁放到背景就停，回來再接著跑；從別頁按上一頁回來也重算
    document.addEventListener("visibilitychange",function(){if(document.hidden)clearInterval(cdTimer);else{cdRender();cdStart();}});
    addEventListener("pageshow",function(e){if(e.persisted)cdRender();});
    cdStart();
  }
  // 各場狀態：已結束的褪色，下一場（或今天、開演中）外框亮起來、標一顆膠囊
  var showStart=-1;
  if(TD&&TD.t&&TD.t.chip){
    var now0=Date.now(),nextDone=false;
    [].forEach.call(document.querySelectorAll(".ly-item[data-at]"),function(el,i){
      var at=Date.parse(el.getAttribute("data-at")),chip=el.querySelector("[data-chip]"),st="";
      if(now0>=at+ENDED)st="past";else if(now0>=at)st="live";else if(!nextDone){nextDone=true;st=jstDay(at)===jstDay(now0)?"today":"next";}
      if(st==="live")nextDone=true;
      if(st!=="past"&&showStart<0)showStart=i;
      if(st){el.classList.add("is-"+st);if(chip){chip.textContent=TD.t.chip[st];chip.hidden=false;}}
    });
  }
  // 吊繩通行證：照日期由左到右排（已結束的在左、還沒演的在右，不繞圈），卡片沿著下垂的繩子排，一次滑一張；換張時像鐘擺一樣晃、繩子跟著彈一下；滑鼠劃過也會被推得晃一晃。
  // 點旁邊那張就滑過來，點正中間那張（或右下角的鈕）翻面。可以拖、甩；鍵盤左右鍵換張、Esc 翻回來。減少動態時不晃、直接跳
  var ly=document.getElementById("tourLanyard");
  if(ly){
    var lyTrack=ly.querySelector(".ly-track"),lyItems=[].slice.call(ly.querySelectorAll(".ly-item")),LN=lyItems.length;
    var lyPasses=lyItems.map(function(li){return li.querySelector(".tour-pass");}),lyDots=[].slice.call(ly.querySelectorAll(".ly-dot"));
    var lyPath=ly.querySelector(".ly-wire path"),lyPrev=ly.querySelector(".ly-prev"),lyNext=ly.querySelector(".ly-next");
    var LW=0,LSP=0,LPW=0,LCOL=0,LTOP=20,LSAG=40,lyRaf=0,lyLast=0,lyOn=false,lyDrag=null,lySup=false,lyCur=-1;
    var start=+ly.getAttribute("data-start")||0;
    if(showStart>=0)start=showStart;else if(TD&&lyItems.some(function(li){return li.classList.contains("is-past");}))start=LN-1;
    lyItems.forEach(function(li,i){if(location.hash&&"#"+li.id===location.hash)start=i;});
    var lpos=start,ltarget=start,lvel=0,cam=0,camV=0,ent=0,entV=0,sag=0,sagV=0;
    var swing=lyItems.map(function(li,i){return{a:0,v:0,k:1+.12*Math.sin(i*1.9)};});
    ly.classList.add("is-live");
    lyPasses.forEach(function(p){var b=p.querySelector(".ps-back");if(b)b.inert=true;});
    function lyActive(){return Math.max(0,Math.min(LN-1,Math.round(ltarget)));}
    function lyMeasure(){
      var cs=getComputedStyle(ly);
      LW=lyTrack.clientWidth;LPW=lyItems[0].offsetWidth;LSP=LPW*(LW<600?1:1.04);
      LCOL=ly.parentNode.getBoundingClientRect().left-lyTrack.getBoundingClientRect().left;
      LTOP=parseFloat(cs.getPropertyValue("--ly-top"))||20;LSAG=parseFloat(cs.getPropertyValue("--ly-sag"))||40;
    }
    // 鏡頭（整排捲到哪）：跟著目前那張走，但頭尾不留空——第一張最多貼齊內容欄左緣、最後一張貼齊右緣；放得下全部就整排置中
    function camOf(p){var a=(LW/2-LPW/2-LCOL)/LSP,b=LN-1-a;return b<a?(LN-1)/2:Math.max(a,Math.min(b,p));}
    function wireY(x){var u=(x-LW/2)/(LW/2);return LTOP+(LSAG+sag)*(1-u*u);}
    function lyLayout(){
      var h=LSAG+sag;
      lyPath.setAttribute("d","M0 "+LTOP.toFixed(1)+"Q"+(LW/2).toFixed(1)+" "+(LTOP+2*h).toFixed(1)+" "+LW.toFixed(1)+" "+LTOP.toFixed(1));
      lyItems.forEach(function(li,i){
        var x=LW/2+(i-cam)*LSP,ad=Math.abs(i-lpos),s=1-Math.min(1,ad)*.14,a=swing[i].a;
        li.style.transform="translate3d("+x.toFixed(1)+"px,"+wireY(x).toFixed(1)+"px,0) rotate("+a.toFixed(2)+"deg) scale("+s.toFixed(3)+")";
        li.style.zIndex=String(100-Math.round(ad*10));
        li.style.setProperty("--tilt",(a/6).toFixed(3));
      });
      var act=lyActive();
      if(act!==lyCur){
        lyCur=act;
        lyDots.forEach(function(d,i){var on=i===act;d.classList.toggle("is-on",on);if(on)d.setAttribute("aria-current","true");else d.removeAttribute("aria-current");});
        lyPrev.disabled=act<=0;lyNext.disabled=act>=LN-1;
      }
    }
    function lyStep(t){
      lyRaf=0;
      var dt=lyLast?Math.min(.05,(t-lyLast)/1000):.016;lyLast=t;
      if(!lyDrag){
        if(reduce){lpos=ltarget;lvel=0;}
        else{lvel+=((ltarget-lpos)*70-lvel*15)*dt;lpos+=lvel*dt;}
      }
      if(reduce)ent=0;else{entV+=(-ent*40-entV*12.6)*dt;ent+=entV*dt;}
      var nc=camOf(lpos)+ent,nv=(nc-cam)/dt,acc=(nv-camV)/dt;cam=nc;camV=nv;
      var busy=Math.abs(ltarget-lpos)>.0005||Math.abs(lvel)>.002||Math.abs(ent)>.0005||Math.abs(entV)>.002||lyDrag;
      if(!reduce){
        swing.forEach(function(w){w.v+=(-w.a*42*w.k-w.v*2.6-acc*LSP*.012)*dt;w.a+=w.v*dt;w.a=Math.max(-24,Math.min(24,w.a));if(Math.abs(w.a)>.02||Math.abs(w.v)>.05)busy=true;});
        sagV+=(-sag*60-sagV*5+Math.abs(acc)*LSP*.004)*dt;sag+=sagV*dt;sag=Math.max(-12,Math.min(26,sag));
        if(Math.abs(sag)>.05||Math.abs(sagV)>.1)busy=true;
      }
      if(!busy){lpos=ltarget;lvel=0;ent=0;entV=0;camV=0;}
      lyLayout();
      if(busy&&lyOn&&!document.hidden)lyRaf=requestAnimationFrame(lyStep);else lyLast=0;
    }
    function lyKick(){if(!lyRaf)lyRaf=requestAnimationFrame(lyStep);}
    function lyFlip(i,on){
      lyPasses.forEach(function(p,j){
        var o=j===i&&on,was=p.classList.contains("is-flipped");
        if(o===was)return;
        var f=p.querySelector(".ps-front"),b=p.querySelector(".ps-back"),had=p.contains(document.activeElement);
        p.classList.toggle("is-flipped",o);f.inert=o;b.inert=!o;
        var fb=f.querySelector(".ps-flip");if(fb)fb.setAttribute("aria-expanded",String(o));
        if(had){var tgt=o?b.querySelector(".ps-unflip"):fb;if(tgt)tgt.focus({preventScroll:true});}
      });
    }
    function lyGo(i){
      var was=lyActive();ltarget=Math.max(0,Math.min(LN-1,i));
      if(!reduce&&lyActive()!==was)swing[lyActive()].v+=lyActive()>was?-70:70;
      lyFlip(-1,false);lyKick();
    }
    lyPrev.addEventListener("click",function(){lyGo(lyActive()-1);});
    lyNext.addEventListener("click",function(){lyGo(lyActive()+1);});
    lyDots.forEach(function(d,i){d.addEventListener("click",function(){lyGo(i);});});
    ly.addEventListener("keydown",function(e){
      if(e.key==="ArrowLeft"||e.key==="ArrowRight"){var n=lyActive()+(e.key==="ArrowLeft"?-1:1);if(n>=0&&n<LN){e.preventDefault();lyGo(n);}}
      else if(e.key==="Escape"){var p=lyPasses[lyActive()];if(p&&p.classList.contains("is-flipped")){e.preventDefault();lyFlip(lyActive(),false);}}
    });
    ly.addEventListener("focusin",function(e){var li=e.target.closest(".ly-item");if(li){var i=lyItems.indexOf(li);if(i!==lyActive())lyGo(i);}});
    lyTrack.addEventListener("pointerdown",function(e){
      lySup=false;
      if(e.button>0)return;
      lyDrag={x0:e.clientX,x:e.clientX,t:performance.now(),id:e.pointerId,p0:lpos,moved:false};lvel=0;
    });
    lyTrack.addEventListener("pointermove",function(e){
      if(e.pointerType==="mouse"&&!reduce&&!lyDrag){
        var li=e.target.closest(".ly-item");
        if(li&&e.movementX){var w=swing[lyItems.indexOf(li)];w.v-=Math.max(-40,Math.min(40,e.movementX*1.6));lyKick();}
      }
      if(!lyDrag||e.pointerId!==lyDrag.id)return;
      var now=performance.now(),dx=e.clientX-lyDrag.x0;
      if(!lyDrag.moved&&Math.abs(dx)>6){lyDrag.moved=true;ly.classList.add("is-drag");try{lyTrack.setPointerCapture(e.pointerId);}catch(err){}}
      if(!lyDrag.moved)return;
      var np=Math.max(-.35,Math.min(LN-.65,lyDrag.p0-dx/LSP));
      var dt=Math.max(8,now-lyDrag.t)/1000;lvel=lvel*.4+(np-lpos)/dt*.6;lpos=np;
      lyDrag.x=e.clientX;lyDrag.t=now;lyKick();
    });
    function lyUp(e){
      if(!lyDrag||e.pointerId!==lyDrag.id)return;
      var moved=lyDrag.moved;
      if(performance.now()-lyDrag.t>90)lvel=0;
      lyDrag=null;ly.classList.remove("is-drag");
      if(moved){
        lySup=true;
        ltarget=Math.max(0,Math.min(LN-1,Math.round(lpos+Math.max(-3,Math.min(3,lvel*.22)))));lyFlip(-1,false);lyKick();
      }
    }
    lyTrack.addEventListener("pointerup",lyUp);lyTrack.addEventListener("pointercancel",lyUp);
    lyTrack.addEventListener("click",function(e){
      if(lySup){lySup=false;e.preventDefault();e.stopPropagation();return;}
      var li=e.target.closest(".ly-item");if(!li)return;
      var i=lyItems.indexOf(li),p=lyPasses[i];
      if(e.target.closest(".ps-flip")){e.preventDefault();if(i!==lyActive())lyGo(i);lyFlip(i,!p.classList.contains("is-flipped"));return;}
      if(i!==lyActive()){e.preventDefault();lyGo(i);return;}
      if(e.target.closest("a,button,summary,input,label"))return;
      lyFlip(i,!p.classList.contains("is-flipped"));
    });
    lyTrack.addEventListener("dragstart",function(e){e.preventDefault();});
    // 卡片位置全由腳本排：網址 #場次 或焦點移到卡片裡時，瀏覽器會偷偷把這排橫向捲走，捲回來
    function lyUnscroll(){if(lyTrack.scrollLeft||lyTrack.scrollTop){lyTrack.scrollLeft=0;lyTrack.scrollTop=0;}}
    lyTrack.addEventListener("scroll",lyUnscroll);lyUnscroll();
    lyMeasure();cam=camOf(lpos);
    // 第一次捲到：整排從右邊滑進來停在下一場，一路晃過來（減少動態時直接排好）
    if(!reduce&&window.IntersectionObserver){ent=-1.8;cam=camOf(lpos)+ent;}
    lyLayout();
    if(window.IntersectionObserver){
      new IntersectionObserver(function(es){lyOn=es[es.length-1].isIntersecting;if(lyOn){lyLast=0;lyKick();}},{rootMargin:"0px 0px -12% 0px"}).observe(ly);
    }else{lyOn=true;}
    if(window.ResizeObserver)new ResizeObserver(function(){lyMeasure();if(!lyRaf){cam=camOf(lpos);lyLayout();}}).observe(lyTrack);
    document.addEventListener("visibilitychange",function(){if(!document.hidden)lyKick();});
  }
  // 看歌單：通行證背面那顆按下去，整張卡從繩子上飛到畫面中間放大、變成曲目卡（FLIP：先縮到通行證的位置、下一格再放開）；
  // 關掉（×、Esc、點外面）時飛回原本那條吊帶上。曲目點了在新分頁開，不打斷看卡片。減少動態時直接淡入淡出
  var sdDlg=document.getElementById("tourSetDlg");
  if(sdDlg&&sdDlg.showModal){
    var sdCard=sdDlg.querySelector(".tsd-card"),sdBody=document.getElementById("tourSetBody"),sdItem=null,sdBtn=null,sdBusy=false,sdT=0;
    function sdRect(el){var r=el.getBoundingClientRect();return{x:r.left+r.width/2,y:r.top+r.height/2,w:r.width,h:r.height};}
    function sdFrom(r){var to=sdRect(sdCard);return"translate("+(r.x-to.x).toFixed(1)+"px,"+(r.y-to.y).toFixed(1)+"px) scale("+(r.w/to.w).toFixed(4)+","+(r.h/to.h).toFixed(4)+")";}
    function sdOpen(btn){
      var tpl=document.getElementById(btn.getAttribute("data-set"));if(!tpl||sdBusy)return;
      var kind=btn.getAttribute("data-kind"),play=btn.getAttribute("data-play")||"",pl=document.getElementById("tourSetPlay"),note=document.getElementById("tourSetNote");
      put(document.getElementById("tourSetKind"),sdDlg.getAttribute(kind==="real"?"data-real":"data-pred"));
      put(document.getElementById("tourSetNo"),btn.getAttribute("data-no"));
      put(document.getElementById("tourSetH"),btn.getAttribute("data-title"));
      put(document.getElementById("tourSetMeta"),btn.getAttribute("data-meta"));
      note.hidden=kind==="real";if(kind!=="real")put(note,sdDlg.getAttribute(kind==="pend"?"data-later-note":"data-pred-note"));
      var m=/list=([^?]*)/.exec(play);pl.hidden=!m;
      if(m){pl.href=play;put(document.getElementById("tourSetCount"),String(m[1].split(",").length));}
      sdBody.textContent="";sdBody.appendChild(tpl.content.cloneNode(true));sdBody.scrollTop=0;
      sdItem=btn.closest(".ly-item");sdBtn=btn;
      var pass=sdItem&&sdItem.querySelector(".tour-pass"),from=pass?sdRect(pass):null;
      sdDlg.classList.remove("is-closing","is-open");
      sdDlg.showModal();
      if(reduce||!from){sdDlg.classList.add("is-open");return;}
      sdCard.style.transition="none";sdCard.style.transform=sdFrom(from);
      sdDlg.classList.add("is-from");sdItem.classList.add("is-lifted");
      void sdCard.offsetWidth;
      sdCard.style.transition="";sdCard.style.transform="";
      sdDlg.classList.remove("is-from");sdDlg.classList.add("is-open");
    }
    function sdDone(){
      clearTimeout(sdT);sdBusy=false;
      if(sdDlg.open)sdDlg.close();
      sdDlg.classList.remove("is-open","is-closing","is-from");sdCard.style.transform="";
      if(sdItem)sdItem.classList.remove("is-lifted");
      if(sdBtn&&document.activeElement!==sdBtn)sdBtn.focus({preventScroll:true});
      sdItem=null;
    }
    function sdClose(){
      if(!sdDlg.open||sdBusy)return;
      var pass=sdItem&&sdItem.querySelector(".tour-pass");
      if(reduce||!pass){sdDone();return;}
      sdBusy=true;
      sdDlg.classList.remove("is-open");sdDlg.classList.add("is-closing");
      sdCard.style.transform=sdFrom(sdRect(pass));
      sdT=setTimeout(sdDone,520);
    }
    document.addEventListener("click",function(e){var b=e.target.closest&&e.target.closest(".ps-setbtn");if(b){e.preventDefault();sdOpen(b);}});
    document.getElementById("tourSetClose").addEventListener("click",sdClose);
    sdDlg.addEventListener("cancel",function(e){e.preventDefault();sdClose();});
    sdDlg.addEventListener("click",function(e){if(e.target===sdDlg)sdClose();});
  }
  // 預熱セトリ：捲到哪一首（畫面中線落在哪一行）那首就亮起來，上面唱過的半亮；滑鼠指到某行（或鍵盤停在某行）就改成那一行。
  // 底下的小膠囊寫這首舉什麼手燈色、第幾首；電腦上滑鼠指到歌名時，MV 封面跟著游標浮出來（彈簧追過去、往哪邊移就往哪邊歪）
  var wu=document.getElementById("tourWarm");
  if(wu){
    var wuRows=[].slice.call(wu.querySelectorAll(".wu-row")),wuLis=wuRows.map(function(a){return a.parentNode;}),wuN=wuRows.length,wuMain=wuRows.filter(function(a){return +a.getAttribute("data-n")>0;}).length;
    var wuHudDots=wu.querySelector(".wu-hud-dots"),wuHudPen=wu.querySelector(".wu-hud-pen"),wuHudN=wu.querySelector(".wu-hud-n");
    var wuPeek=wu.querySelector(".wu-peek"),wuPeekImg=wuPeek.querySelector("img"),wuPeekB=wuPeek.querySelector("b");
    var wuTops=[],wuCur=-1,wuHover=-1,wuRaf=0,wuTick=0;
    var pk={x:0,y:0,tx:-999,ty:-999,r:0,on:false,w:0,h:0};
    function wpad(n){return (n<10?"0":"")+n;}
    function wuLab(a,num){var n=a.getAttribute("data-n");return +n>0?num:n;}
    wu.classList.add("is-live");
    function wuPeekStep(){
      if(!pk.on&&!wuPeek.classList.contains("is-show"))return false;
      var k=reduce?1:.2,v,px;
      pk.x+=(pk.tx-pk.x)*k;pk.y+=(pk.ty-pk.y)*k;v=pk.tx-pk.x;
      pk.r+=((reduce?0:Math.max(-12,Math.min(12,v*.12)))-pk.r)*.2;
      px=pk.x+24+pk.w>innerWidth-8?pk.x-24-pk.w:pk.x+24;
      wuPeek.style.transform="translate3d("+px.toFixed(1)+"px,"+(pk.y-pk.h*.5).toFixed(1)+"px,0) rotate("+pk.r.toFixed(2)+"deg)";
      return Math.abs(pk.tx-pk.x)+Math.abs(pk.ty-pk.y)+Math.abs(pk.r)>.3;
    }
    function wuLoop(){wuRaf=0;if(wuPeekStep()&&!document.hidden)wuRaf=requestAnimationFrame(wuLoop);}
    function wuKick(){if(!wuRaf)wuRaf=requestAnimationFrame(wuLoop);}
    function wuSet(i){
      if(i===wuCur||i<0)return;
      wuCur=i;
      var a=wuRows[i],cols=a.getAttribute("data-cols").split(",");
      wuLis.forEach(function(li,k){li.classList.toggle("is-on",k===i);li.classList.toggle("is-past",k<i);});
      wu.style.setProperty("--wc",cols[0]);
      wuHudDots.textContent="";
      cols.forEach(function(c){var d=document.createElement("i");d.style.setProperty("--c",c);wuHudDots.appendChild(d);});
      put(wuHudPen,a.getAttribute("data-glow"));
      put(wuHudN,wuLab(a,wpad(+a.getAttribute("data-n"))+" / "+wpad(wuMain)));
    }
    function wuMeasure(){var y=scrollY;wuTops=wuRows.map(function(a){var r=a.getBoundingClientRect();return r.top+y+r.height/2;});}
    function wuFromScroll(){var line=scrollY+innerHeight*.52,i=0,k;for(k=0;k<wuN;k++){if(wuTops[k]<=line)i=k;else break;}return i;}
    function wuShowPeek(a){
      var th=a.getAttribute("data-thumb");
      wuPeek.classList.toggle("is-ph",!th);
      if(th)wuPeekImg.src=th;
      put(wuPeekB,wuLab(a,"M"+wpad(+a.getAttribute("data-n"))));
      if(!pk.on){pk.x=pk.tx;pk.y=pk.ty;pk.r=0;}
      pk.on=true;pk.w=wuPeek.offsetWidth;pk.h=wuPeek.offsetHeight;
      wuPeek.classList.add("is-show");wuKick();
    }
    function wuHidePeek(){pk.on=false;wuPeek.classList.remove("is-show");}
    function wuHoverAt(a){
      var i=a?wuRows.indexOf(a):-1;
      if(i===wuHover)return;
      wuHover=i;
      if(i>=0){wuShowPeek(a);wuSet(i);}else{wuHidePeek();wuSet(wuFromScroll());}
    }
    var wuHud=wu.querySelector(".wu-hud");
    function wuScroll(){
      wuTick=0;
      var el,r=wu.getBoundingClientRect();
      // 小膠囊只在歌單佔住畫面時出現：還沒捲到、或已經捲過去（下一段進來了）就淡出
      wuHud.classList.toggle("is-off",r.top>innerHeight*.5||r.bottom<innerHeight*.9);
      if(wuHover>=0){el=document.elementFromPoint(pk.tx,pk.ty);el=el&&el.closest?el.closest(".wu-row"):null;wuHoverAt(el&&wu.contains(el)?el:null);if(wuHover>=0)return;}
      wuSet(wuFromScroll());
    }
    wu.addEventListener("pointermove",function(e){
      if(e.pointerType!=="mouse")return;
      pk.tx=e.clientX;pk.ty=e.clientY;
      wuHoverAt(e.target.closest?e.target.closest(".wu-row"):null);
      wuKick();
    });
    wu.addEventListener("pointerleave",function(){wuHoverAt(null);});
    wu.addEventListener("focusin",function(e){var a=e.target.closest&&e.target.closest(".wu-row");if(a)wuSet(wuRows.indexOf(a));});
    addEventListener("scroll",function(){if(!wuTick)wuTick=requestAnimationFrame(wuScroll);},{passive:true});
    function wuRefit(){wuMeasure();wuScroll();}
    addEventListener("resize",wuRefit);addEventListener("load",wuRefit);
    if(document.fonts&&document.fonts.ready)document.fonts.ready.then(wuMeasure);
    wuMeasure();wuScroll();
  }
  // 大號碼：捲進畫面才由下往上填色（先加 .is-pre 收起來；沒有 JS 或減少動態時直接是填好的樣子）
  if(window.IntersectionObserver&&!reduce){
    var io2=new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting){e.target.classList.add("is-in");io2.unobserve(e.target);}});},{rootMargin:"0px 0px -12% 0px"});
    [].forEach.call(document.querySelectorAll(".tour-tier-no"),function(el){el.classList.add("is-pre");io2.observe(el);});
  }
  // 練習進度：主站每練一首會記在這台裝置（practice-count），這裡數預熱歌單練過幾首，封面右上角打勾；每組練過的首數標在組名旁邊
  if(tourPage){
    var pc={};try{pc=JSON.parse(localStorage.getItem("practice-count")||"{}")||{};}catch(e){pc={};}
    var played=function(id){return Number(pc[id])>0;};
    [].forEach.call(document.querySelectorAll(".tour-page [data-song]"),function(li){if(played(li.getAttribute("data-song")))li.classList.add("is-played");});
    [].forEach.call(document.querySelectorAll(".tour-gprog[data-prog]"),function(el){
      var ids=el.getAttribute("data-prog").split(",").filter(Boolean),n=ids.filter(played).length;
      if(!n)return;
      el.textContent=el.getAttribute("data-tpl").replace("{0}",n).replace("{1}",ids.length);
      el.classList.toggle("is-done",n===ids.length);el.hidden=false;
    });
    var tp=document.getElementById("tourProg");
    if(tp){
      var all=tp.getAttribute("data-ids").split(",").filter(Boolean),n=all.filter(played).length,k=n===0?"data-t0":n===all.length?"data-tall":"data-tn";
      tp.querySelector(".tp-t").textContent=tp.getAttribute(k).replace("{0}",n).replace("{1}",all.length);
      tp.classList.toggle("is-done",n===all.length);tp.hidden=false;
      var fill=tp.querySelector(".tp-fill");void fill.getBoundingClientRect();
      requestAnimationFrame(function(){fill.style.strokeDashoffset=String(100-Math.round(n/all.length*100));});
    }
  }
  // 網址帶 #段落 進來：主視覺往上拉、吊繩那排變高之後，瀏覽器原本捲到的位置會偏掉，這裡重新對準（場次卡片對準整排的中間）
  if(tourPage&&location.hash.length>1){
    var hashEl=null;try{hashEl=document.getElementById(decodeURIComponent(location.hash.slice(1)));}catch(e){}
    if(hashEl)requestAnimationFrame(function(){
      var lyH=hashEl.closest(".lanyard");
      if(lyH)lyH.scrollIntoView({block:"center"});else hashEl.scrollIntoView({block:"start"});
    });
  }
  // 出發檢查清單（guide/ 的門票）：勾選記在這台裝置，顯示完成幾項；全部勾完票根蓋「READY!」章（.is-ready）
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
      box.classList.toggle("is-done",all);box.classList.toggle("is-ready",all);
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
    var stage=tr.querySelector(".guide-try-stage"),cap=tr.querySelector(".try-cap"),snd=tr.querySelector("[data-try-sound]");
    var beatEls=[].slice.call(tr.querySelectorAll(".try-beats li")),tbtns=[].slice.call(tr.querySelectorAll("[data-try-act]"));
    var SPB=.5,BEATS=8,LEAD=.12,ttimers=[],ac=null,soundOn=true,traf=0;
    try{soundOn=localStorage.getItem("try-sound")!=="0";}catch(e){}
    snd.setAttribute("aria-pressed",String(soundOn));
    snd.addEventListener("click",function(){soundOn=!soundOn;snd.setAttribute("aria-pressed",String(soundOn));try{if(soundOn)localStorage.removeItem("try-sound");else localStorage.setItem("try-sound","0");}catch(e){}});
    function tstop(){
      ttimers.forEach(clearTimeout);ttimers=[];
      cancelAnimationFrame(traf);traf=0;
      stage.className="guide-try-stage";stage.style.setProperty("--ph","0");stage.style.setProperty("--ph2","0");
      [].forEach.call(stage.querySelectorAll(".al-beats > .on"),function(e){e.classList.remove("on");});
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
      void stage.offsetWidth;stage.className="guide-try-stage is-playing is-"+id+" a-"+(b.className.match(/a-([a-z]+)/)||[0,id])[1];
      // 示範圖的時間跟練習應援頁一樣：--ph 是這拍走了多少（0＝拍點）、--ph2 是兩拍一輪；拍手那張下面的四拍記號跟著亮
      var tStart=performance.now()+LEAD*1000,alB=[].slice.call(stage.querySelectorAll(".is-"+id+" [data-art='"+id+"'] .al-beats > *"));
      (function tick(){
        var x=Math.max(0,(performance.now()-tStart)/1000/SPB),k=Math.floor(x),f=x-k;
        stage.style.setProperty("--ph",reduce?"0":f.toFixed(3));
        stage.style.setProperty("--ph2",reduce?"0":(((k%2)+f)/2).toFixed(3));
        alB.forEach(function(e,j){e.classList.toggle("on",j===k%4&&f<.5);});
        traf=requestAnimationFrame(tick);
      })();
      if(soundOn){try{ac=ac||new(window.AudioContext||window.webkitAudioContext)();if(ac.state==="suspended")ac.resume();}catch(e){ac=null;}}
      var t0=ac&&soundOn?ac.currentTime+LEAD:0;
      for(var k=0;k<BEATS;k++)(function(k){
        var hit=hits.charAt(k%4)==="1";
        if(ac&&soundOn){var t=t0+k*SPB;tone(t,k%4===0?1500:1000,.05,.18);if(hit&&(id==="clap"||id==="offbeat"))clapAt(t);if(hit&&id==="call")tone(t,330,.16,.22,"sawtooth");}
        ttimers.push(setTimeout(function(){
          beatEls.forEach(function(li,i){li.classList.toggle("on",i===k%4);li.classList.toggle("hit",i===k%4&&hit);});
          if(hit&&MI)MI.pop(beatEls[k%4],1.3);
        },(LEAD+k*SPB)*1000));
      })(k);
      ttimers.push(setTimeout(tstop,(LEAD+BEATS*SPB)*1000+250));
    }
    tbtns.forEach(function(b){b.addEventListener("click",function(){if(b.getAttribute("aria-pressed")==="true")tstop();else tplay(b);});});
  }
  // 全站微互動：頂欄導覽底線、捲進畫面依序浮現（長歌單不做）
  if(MI){
    document.querySelectorAll(".bar-nav").forEach(function(b){MI.seg(b,{item:".bar-nav-link",mode:"line",follow:true});});
    MI.reveal(document.querySelectorAll(".guide-rule,.guide-check,.guide-try-stage,.guide-try-btn,.guide-color,.on-guide .faq-q,.on-guide .faq-a,.wu-bh,.wu-li,.tour-tier-head,.tour-wall>li,.on-tour .faq-q,.on-tour .faq-a"));
  }
  // 段落標題進場（js/micro.js 的 heads）：巡演頁、新手須知、場館列表共用
  if(MI&&MI.heads)MI.heads(".tour-sec-head,.wu-head,.home-head");
  // 新手須知主視覺：九支手燈跟著滑鼠往左右傾、柔光跟著走；點舞台（連結、按鈕以外）一支接一支揮起來，進場時先揮一次
  var gStage=document.getElementById("guideStage");
  if(gStage){
    var gWaveT=0;
    var gWave=function(){if(reduce)return;clearTimeout(gWaveT);gStage.classList.remove("is-wave");void gStage.offsetWidth;gStage.classList.add("is-wave");gWaveT=setTimeout(function(){gStage.classList.remove("is-wave");},1700);};
    if(!reduce&&matchMedia("(hover: hover)").matches){
      gStage.addEventListener("pointermove",function(e){
        var r=gStage.getBoundingClientRect(),x=(e.clientX-r.left)/r.width,y=(e.clientY-r.top)/r.height;
        gStage.style.setProperty("--mx",(x*100).toFixed(1)+"%");gStage.style.setProperty("--my",(y*100).toFixed(1)+"%");
        gStage.style.setProperty("--lean",((x-.5)*22).toFixed(2)+"deg");
      });
      gStage.addEventListener("pointerleave",function(){gStage.style.setProperty("--lean","0deg");});
    }
    gStage.addEventListener("click",function(e){if(!e.target.closest("a,button"))gWave();});
    setTimeout(gWave,700);
  }
  // 新手須知主視覺的捲動故事：舞台黏在畫面上（html.gs-on 才把軌道拉長），捲到哪一幕就亮哪一幕（data-ch 0～3）；
  // --cp 是這一幕裡捲到哪（0～1）：第 2 幕手燈照它輪流換九色，第 3 幕照它一項一項打勾；最後 12% 縮成圓角卡（--hp）
  var gTrack=document.getElementById("guideTrack");
  if(gStage&&gTrack&&!reduce){
    document.documentElement.classList.add("gs-on");
    var gsTick=0,gsCh=-1,gsChecks=[].slice.call(gStage.querySelectorAll(".gs-checks li"));
    var gsSync=function(){
      gsTick=0;
      var r=gTrack.getBoundingClientRect(),span=Math.max(1,gTrack.offsetHeight-innerHeight);
      var p=Math.max(0,Math.min(1,-r.top/span));
      var x=Math.min(p/.88,1)*4,ch=Math.min(3,Math.floor(x)),cp=Math.min(1,x-ch);
      if(ch!==gsCh){gsCh=ch;gStage.setAttribute("data-ch",String(ch));}
      gStage.style.setProperty("--cp",cp.toFixed(3));
      var hp=Math.max(0,(p-.88)/.12);hp=1-(1-hp)*(1-hp);
      gStage.style.setProperty("--hp",hp.toFixed(4));
      if(ch===2)gStage.style.setProperty("--lamp","var(--c"+Math.min(8,Math.floor(cp*9))+")");
      var done=ch<3?0:Math.floor(cp*(gsChecks.length+1));
      gsChecks.forEach(function(li,i){li.classList.toggle("is-done",i<done);});
    };
    addEventListener("scroll",function(){if(!gsTick)gsTick=requestAnimationFrame(gsSync);},{passive:true});
    addEventListener("resize",gsSync);
    gsSync();
  }
  // 3D 場館列表全幅主視覺：
  // 1) 開場「燈亮」動畫（黑場 → 燈束逐盞亮起 → 場館分層亮起 → 文字與數據條淡入上浮，約 1.6s）
  // 2) 使用者一拖曳（或按方向鍵／切換鍵）立即結束動畫並接手 3D 旋轉（慣性阻尼）
  // 3) 右下左右按鈕同步切換 kicker、場館大標、說明、CTA、4 格數據條、頁碼與 3D 模型，鏡頭滑回正面展示角
  // 4) 短點舞台不拖曳時，觸發一次舞台燈光閃亮脈衝
  var vStage=document.getElementById("venueStage");
  if(vStage){
    var vDataEl=document.getElementById("vhData");
    var vData=[];
    try{vData=vDataEl?JSON.parse(vDataEl.textContent):[];}catch(e){vData=[];}
    var vPrev=document.getElementById("vhPrev");
    var vNext=document.getElementById("vhNext");
    var vCount=document.getElementById("vhCount");
    var vPlanes=[].slice.call(vStage.querySelectorAll(".vh-plane"));
    var vCam=document.getElementById("vhCamera");
    var vPort=document.getElementById("vhViewport");
    var elKicker=document.getElementById("vhKicker");
    var elTitle=document.getElementById("venueListH");
    var elLead=document.getElementById("vhLead");
    var elCta=document.getElementById("vhCta");
    var elCap=document.getElementById("vhCap");
    var elStation=document.getElementById("vhStation");
    var elTimeLbl=document.getElementById("vhTimeLbl");
    var elTime=document.getElementById("vhTime");
    var elLockers=document.getElementById("vhLockers");
    var elStats=document.getElementById("vhStats");
    var vOn=0,vDone=false,vT=0,vSwapT=0,vFlashT=0;

    var vFinishIntro=function(){
      if(vDone)return;
      vDone=true;clearTimeout(vT);
      vStage.classList.remove("is-intro");
      vStage.classList.add("is-ready");
    };
    if(reduce){
      vFinishIntro();
    }else{
      requestAnimationFrame(function(){
        vStage.classList.add("is-lighting");
      });
      vT=setTimeout(vFinishIntro,1620);
    }

    var vFlash=function(){
      if(reduce)return;
      clearTimeout(vFlashT);
      vStage.classList.remove("is-flash");
      void vStage.offsetWidth;
      vStage.classList.add("is-flash");
      vFlashT=setTimeout(function(){vStage.classList.remove("is-flash");},720);
    };

    // 3D 拖曳旋轉（yaw / pitch + 慣性阻尼 + 鍵盤方向鍵；未操作前緩慢微轉；切換場館時滑回正面展示角）
    var BASE_YAW=-22,BASE_PITCH=56;
    var yaw=BASE_YAW,pitch=BASE_PITCH,vy=0,vp=0,tYaw=null,tPitch=null;
    var drag=false,interacted=false,lastX=0,lastY=0,downX=0,downY=0,pid=null,raf=0;
    var clamp=function(x,a,b){return Math.max(a,Math.min(b,x));};
    var paintCam=function(){
      if(!vCam)return;
      vCam.style.setProperty("--yaw",yaw.toFixed(2)+"deg");
      vCam.style.setProperty("--pitch",pitch.toFixed(2)+"deg");
    };
    var tickCam=function(){
      raf=0;
      var keep=false;
      if(!drag){
        if(tYaw!==null&&tPitch!==null){
          var dy=tYaw-yaw,dp=tPitch-pitch;
          if(Math.abs(dy)<0.15&&Math.abs(dp)<0.15){
            yaw=tYaw;pitch=tPitch;tYaw=null;tPitch=null;
          }else{
            yaw+=dy*0.14;pitch+=dp*0.14;
            keep=true;
          }
        }else if(Math.abs(vy)>0.02||Math.abs(vp)>0.02){
          yaw+=vy;pitch=clamp(pitch+vp,24,74);
          vy*=0.91;vp*=0.91;
          keep=true;
        }else if(!reduce&&!interacted&&!document.hidden){
          yaw+=0.055;
          keep=true;
        }
      }
      paintCam();
      if(keep)raf=requestAnimationFrame(tickCam);
    };
    var kickCam=function(){if(!raf)raf=requestAnimationFrame(tickCam);};
    paintCam();
    if(!reduce)kickCam();

    var resetCam=function(){
      vy=0;vp=0;
      if(reduce){yaw=BASE_YAW;pitch=BASE_PITCH;tYaw=null;tPitch=null;paintCam();return;}
      // 取最短旋轉路徑回到正面展示角
      var diff=((BASE_YAW-yaw)%360+540)%360-180;
      tYaw=yaw+diff;
      tPitch=BASE_PITCH;
      kickCam();
    };

    var pad2=function(n){return n<10?"0"+n:""+n;};
    var vSet=function(i){
      if(!vData.length)return;
      i=((i%vData.length)+vData.length)%vData.length;
      if(i===vOn||!vData[i])return;
      vOn=i;
      var d=vData[i];
      vStage.setAttribute("data-venue",d.id);
      if(vCount)vCount.textContent=pad2(i+1)+" / "+pad2(vData.length);
      vPlanes.forEach(function(p,k){p.classList.toggle("is-on",k===i);});
      resetCam();
      clearTimeout(vSwapT);
      vStage.classList.add("is-swapping");
      var applyText=function(){
        if(elKicker)elKicker.textContent=d.kicker;
        if(elTitle)elTitle.textContent=d.name;
        if(elLead&&d.lead)elLead.textContent=d.lead;
        if(elCta)elCta.setAttribute("href","venue/"+d.id+"/");
        if(elCap)elCap.textContent=d.capacity;
        if(elStation)elStation.textContent=d.station;
        if(elTimeLbl)elTimeLbl.textContent=d.timeLabel;
        if(elTime)elTime.textContent=d.time;
        if(elLockers)elLockers.textContent=d.lockers;
        vStage.classList.remove("is-swapping");
      };
      if(reduce)applyText();
      else vSwapT=setTimeout(applyText,120);
      if(elStats&&!reduce){
        elStats.classList.remove("is-pulse");
        void elStats.offsetWidth;
        elStats.classList.add("is-pulse");
      }
    };
    if(vPrev)vPrev.addEventListener("click",function(){vFinishIntro();vSet(vOn-1);});
    if(vNext)vNext.addEventListener("click",function(){vFinishIntro();vSet(vOn+1);});

    var markInteracted=function(){
      if(!interacted){interacted=true;vStage.classList.add("is-interacted");}
      vFinishIntro();
    };
    if(vPort){
      vPort.addEventListener("pointerdown",function(e){
        if(e.button!==0&&e.pointerType==="mouse")return;
        drag=true;pid=e.pointerId;downX=lastX=e.clientX;downY=lastY=e.clientY;vy=0;vp=0;tYaw=null;tPitch=null;
        markInteracted();
        vStage.classList.add("is-dragging");
        try{vPort.setPointerCapture(pid);}catch(err){}
      });
      vPort.addEventListener("pointermove",function(e){
        if(!drag||e.pointerId!==pid)return;
        var dx=e.clientX-lastX,dy=e.clientY-lastY;
        lastX=e.clientX;lastY=e.clientY;
        vy=dx*0.34;vp=-dy*0.24;
        yaw+=vy;
        pitch=clamp(pitch+vp,24,74);
        paintCam();
      });
      var endDrag=function(e){
        if(!drag||(e&&e.pointerId!==undefined&&e.pointerId!==pid))return;
        var moved=Math.hypot((e&&e.clientX!==undefined?e.clientX:lastX)-downX,(e&&e.clientY!==undefined?e.clientY:lastY)-downY);
        drag=false;pid=null;
        vStage.classList.remove("is-dragging");
        if(moved<6){vy=0;vp=0;vFlash();}
        kickCam();
      };
      vPort.addEventListener("pointerup",endDrag);
      vPort.addEventListener("pointercancel",endDrag);
      vPort.addEventListener("keydown",function(e){
        var step=8,used=true;
        tYaw=null;tPitch=null;
        if(e.key==="ArrowLeft")vy=-2.4,yaw-=step;
        else if(e.key==="ArrowRight")vy=2.4,yaw+=step;
        else if(e.key==="ArrowUp")vp=1.2,pitch=clamp(pitch+step*0.6,24,74);
        else if(e.key==="ArrowDown")vp=-1.2,pitch=clamp(pitch-step*0.6,24,74);
        else used=false;
        if(used){e.preventDefault();markInteracted();paintCam();kickCam();}
      });
    }
    if(!reduce&&matchMedia("(hover: hover)").matches){
      vStage.addEventListener("pointermove",function(e){
        var r=vStage.getBoundingClientRect();
        vStage.style.setProperty("--mx",(((e.clientX-r.left)/r.width)*100).toFixed(1)+"%");
        vStage.style.setProperty("--my",(((e.clientY-r.top)/r.height)*100).toFixed(1)+"%");
      });
    }
    document.addEventListener("visibilitychange",function(){if(!document.hidden&&!reduce&&!interacted)kickCam();});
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
      zh: { covers: "更多翻唱", originals: "更多原創曲", moreSub: "預熱沒列到的 {0} 首", byYear: "依年份由新到舊", end: "。", sep: "；", sep2: "，", t1: "現場有固定應援", t1s: "過去演唱會已有固定手燈色、拍手或喊聲，最值得先練", t2: "演唱會唱過", t2s: "應援還在整理，先把旋律聽熟", t3: "翻唱專輯收錄", t3s: "兩張翻唱專輯裡的其他歌", t4: "其他歌ってみた", t4s: "依投稿年份由新到舊", t4o: "其他原創曲", t4os: "依發行年份由新到舊", playTier: "練這層", older: "顯示更早的（{0} 首）", olderHide: "收合", nav: "本頁導覽", navShows: "場次", navWarm: "預熱", navCovers: "更多翻唱", navOriginals: "更多歌曲", navTips: "小提醒", navFaq: "問答", prev: "上一組", next: "下一組", play: "練這組", playAll: "開始練預熱歌單", playShort: "開練", songs: "{0} 首", day: "Day {0}", tba: "歌單整理中", published: "{0} 首・點開看歌單（含劇透）", playShow: "照這場練", source: "來源", encore: "安可", rotating: "替換曲", notOnSite: "本站尚未收錄", core: "每場都唱的歌", coreSub: "已公開 {0} 場都有唱，還沒公開的場次先練這些", coreSum: "{0} 首・點開看（含劇透）", status0: "還沒開演", statusN: "已公開 {0}／{1} 場歌單", dates: "{0} – {1}・{2} 都市 {3} 場", jst: "時間皆為日本時間，以官方公告為準", view3d: "3D 視野參考", view3dOwn: "3D 看座位", cdTitle: "開演倒數", prog0: "還沒開始練", progN: "練過 {0}／{1} 首", progAll: "{1} 首全部練過了！", gprog: "練過 {0}", eWarm: "Warm-up", eShows: "Tour dates", eCovers: "Cover library", eOriginals: "Song library", eTips: "Show tips", eWish: "Wish list", flip: "翻面看詳情", unflip: "翻回正面", passPrev: "上一場", passNext: "下一場", drag: "拖曳", viewSet: "看歌單", setReal: "SETLIST", setPred: "PREDICTED SETLIST", setPredNote: "還沒公開，先照預熱的順序練", setPendNote: "歌單整理中，先照預熱的順序練", setPlay: "連播練習", setHint: "歌曲在新分頁開啟", newTab: "（新分頁）", close: "關閉", encoreH: "ENCORE", penNow: "這首舉", setOf: "全 {0} 首" },
      en: { covers: "More Covers", originals: "More Originals", moreSub: "The {0} songs not in the warm-up", byYear: "newest first", end: ".", sep: "; ", sep2: ", ", t1: "Confirmed live chants", t1s: "Established lightstick colors, claps or calls from past concerts — practice these first", t2: "Sung live before", t2s: "Chants still being confirmed — learn the melody first", t3: "On the cover albums", t3s: "The rest of both cover albums", t4: "Other Utattemita covers", t4s: "Newest first", t4o: "Other originals", t4os: "Newest first", playTier: "Practice this tier", older: "Show older ({0})", olderHide: "Hide", nav: "On this page", navShows: "Dates", navWarm: "Warm-up", navCovers: "More covers", navOriginals: "More songs", navTips: "Tips", navFaq: "FAQ", prev: "Previous group", next: "Next group", play: "Practice this set", playAll: "Start warm-up practice", playShort: "Practice", songs: "{0} songs", day: "Day {0}", tba: "Setlist coming soon", published: "{0} songs · tap to reveal (spoilers)", playShow: "Practice this show", source: "Source", encore: "Encore", rotating: "Rotating", notOnSite: "Not on this site yet", core: "Played at every show", coreSub: "Sung at all {0} published shows — practice these for shows still to come", coreSum: "{0} songs · tap to reveal (spoilers)", status0: "Not started yet", statusN: "{0} of {1} setlists published", dates: "{0} – {1} · {2} cities, {3} shows", jst: "Times are JST; check official announcements", view3d: "3D Seat View", view3dOwn: "Seat view in 3D", cdTitle: "Countdown", prog0: "Not started yet", progN: "{0} of {1} practiced", progAll: "All {1} practiced!", gprog: "{0} practiced", eWarm: "Warm-up", eShows: "Tour dates", eCovers: "Cover library", eOriginals: "Song library", eTips: "Show tips", eWish: "Wish list", flip: "Flip for details", unflip: "Flip back", passPrev: "Previous show", passNext: "Next show", drag: "Drag", viewSet: "View setlist", setReal: "SETLIST", setPred: "PREDICTED SETLIST", setPredNote: "Not out yet — practice in warm-up order", setPendNote: "Setlist coming soon — practice in warm-up order", setPlay: "Play all", setHint: "Songs open in a new tab", newTab: " (new tab)", close: "Close", encoreH: "ENCORE", penNow: "Penlight", setOf: "{0} songs" },
      ja: { covers: "その他のカバー", originals: "その他のオリジナル曲", moreSub: "予習リストにない{0}曲", byYear: "新しい順", end: "。", sep: "／", sep2: "、", t1: "ライブ応援が定着", t1s: "ペンライト色・手拍子・コールが定着している曲。まずはここから", t2: "ライブで披露済み", t2s: "応援は確認中。まずメロディを覚えよう", t3: "カバーアルバム収録", t3s: "カバーアルバム2作品のその他の収録曲", t4: "その他の歌ってみた", t4s: "新しい順", t4o: "その他のオリジナル曲", t4os: "新しい順", playTier: "この段を練習", older: "それ以前を表示（{0}曲）", olderHide: "閉じる", nav: "このページの目次", navShows: "日程", navWarm: "予習", navCovers: "その他のカバー", navOriginals: "その他の曲", navTips: "ポイント", navFaq: "FAQ", prev: "前のグループ", next: "次のグループ", play: "このリストで練習", playAll: "予習リストで練習", playShort: "練習", songs: "{0}曲", day: "DAY{0}", tba: "セトリ準備中", published: "{0}曲・タップで表示（ネタバレ注意）", playShow: "このセトリで練習", source: "出典", encore: "アンコール", rotating: "日替わり", notOnSite: "未収録", core: "全公演で披露", coreSub: "公開済み{0}公演すべてで披露。これからの公演はまずこの曲から", coreSum: "{0}曲・タップで表示（ネタバレ注意）", status0: "開幕前", statusN: "{0}／{1}公演のセトリを公開中", dates: "{0} – {1}・{2}都市 {3}公演", jst: "時間はすべて日本時間。最新情報は公式でご確認ください", view3d: "3D 座席視界", view3dOwn: "3Dで座席を見る", cdTitle: "開演カウントダウン", prog0: "まだ練習していません", progN: "{0}／{1}曲 練習済み", progAll: "{1}曲すべて練習済み！", gprog: "{0}曲 練習済み", eWarm: "Warm-up", eShows: "Tour dates", eCovers: "Cover library", eOriginals: "Song library", eTips: "Show tips", eWish: "Wish list", flip: "裏返して詳細を見る", unflip: "表に戻す", passPrev: "前の公演", passNext: "次の公演", drag: "ドラッグ", viewSet: "セトリを見る", setReal: "SETLIST", setPred: "PREDICTED SETLIST", setPredNote: "未公開。予習リストの順番で練習しよう", setPendNote: "セトリ準備中。予習リストの順番で練習しよう", setPlay: "連続再生で練習", setHint: "曲は新しいタブで開きます", newTab: "（新しいタブ）", close: "閉じる", encoreH: "ENCORE", penNow: "ペンライト", setOf: "全{0}曲" }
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
      return `<li><a class="song" href="song/${s.id}/" data-id="${s.id}">${noHtml}${thumbHtml(s, 80, 45, true)}<span class="song-main"><span class="name"><span class="ja" lang="ja">${esc(s.ja)}</span><span class="sub"><span class="zh">${esc(subOf(s))}</span>${tag}${penDots(s)}</span>${tipHint}</span><span class="acts">${actIcons(s)}${s.free ? `<span class="free">${T("自由搖")}</span>` : ""}</span></span></a>${pvBtn(s, "pv-btn-row")}</li>`;
    };
    // 封面格子：跟歌曲練習頁的音樂牆同一個樣子（封面、歌名疊在下緣、底邊一條手燈色光）；
    // 這台裝置練過的歌（主站記的練習次數）由頁面腳本加 .is-played，封面右上角打勾
    const tourTile = (s, badge = "") => {
      const glow = tileGlow(s);
      const cover = thumbSrc(s, true) ? `<img class="thumb" src="${thumbSrc(s, true)}" alt="" width="480" height="360" decoding="async" loading="lazy">` : thumbHtml(s, 480, 360, true);
      const tags = badge ? `<span class="cover-tags"><span class="tier-tag is-t1">${esc(badge)}</span></span>` : "";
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
      const thumb = thumbSrc(s) ? `<img class="wu-thumb" src="${thumbSrc(s)}" alt="" width="320" height="180" loading="lazy" decoding="async">` : `<span class="wu-thumb is-ph" aria-hidden="true"></span>`;
      return `<li class="wu-li" data-song="${s.id}"><a class="wu-row" href="song/${s.id}/" data-id="${s.id}" data-n="${no}"${thumbSrc(s) ? ` data-thumb="${thumbSrc(s)}"` : ""} data-cols="${p.cols.join(",")}" data-glow="${esc(p.shortText)}" style="--rc:${p.cols[0]}"><span class="wu-no">${pad2(no)}</span>${thumb}<span class="wu-t" lang="ja">${esc(s.ja)}</span><span class="wu-meta"><span class="wu-sub">${esc(subOf(s))}</span>${badge ? `<span class="tier-tag is-t1">${esc(badge)}</span>` : ""}</span><span class="wu-pen">${penDots(s)}</span><span class="wu-check" aria-hidden="true">${svgIco('<path d="M5 12.5l4.5 4.5L19 7.5"/>')}</span>${outArrow}</a>${pvBtn(s, "pv-btn-row")}</li>`;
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
    const moreTier = s => (!s.hold ? 1 : hasLive(s) ? 2 : s.album && moreKind === "covers" ? 3 : 4);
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
    const setDlgHtml = `<dialog class="tour-setdlg" id="tourSetDlg" aria-labelledby="tourSetH" data-real="${esc(UI.setReal)}" data-pred="${esc(UI.setPred)}" data-pred-note="${esc(UI.setPredNote)}" data-later-note="${esc(UI.setPendNote)}">
        <article class="tsd-card">
          <span class="tsd-skin" aria-hidden="true"></span>
          <header class="tsd-head">
            <p class="tsd-eyebrow"><span id="tourSetKind"></span><span id="tourSetNo"></span></p>
            <h2 id="tourSetH"></h2>
            <p class="tsd-meta" id="tourSetMeta"></p>
            <p class="tsd-note" id="tourSetNote" hidden></p>
            <button type="button" class="tsd-close" id="tourSetClose" aria-label="${esc(UI.close)}">${closeIco}</button>
          </header>
          <div class="tsd-body" id="tourSetBody"></div>
          <footer class="tsd-foot">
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
      const setBtn = setCount ? `<button type="button" class="ps-setbtn" data-set="tourSet-${published ? esc(sh.id) : "pred"}" data-kind="${setKind}" data-no="#${String(i + 1).padStart(2, "0")}" data-title="${esc(name)}" data-meta="${esc(`${y}/${m}/${d}${wk}・${cg.venueName}`)}" data-play="${esc(ids.length ? playHref(ids) : "")}">${listIco}<span>${esc(UI.viewSet)}</span><span class="ps-setbtn-n">${esc(fmt(UI.songs, setCount))}</span></button>` : "";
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
        meta: [`${fmtDate(sh.date, false)}${L.code === "en" ? ` (${sh.day.en})` : `（${sh.day[L.code]}）`}`, sh.venue[L.code], `START ${sh.start}`].join(COUNT_T.sep)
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
    const ringBase = (tour.hero && tour.hero.length ? tour.hero.map(id => SONG_BY_ID.get(id)) : uniqueTourSongs).filter(s => s && thumbSrc(s, true)).slice(0, 12);
    // 少於 10 首就重複排滿一圈（太少張圈會破）
    const ringSongs = ringBase.length && ringBase.length < 10 ? Array.from({ length: 10 }, (_, i) => ringBase[i % ringBase.length]) : ringBase;
    // 每張卡切成 5 條直條，各自轉一個角度貼在圓柱上，看起來就是彎的；正反面都有圖（反面暗一點），翻滾到背面也好看
    const RING_STRIPS = 5;
    const ringHtml = ringSongs.map((s, i) => `<a class="tb-card" href="song/${s.id}/" tabindex="-1" draggable="false" style="--i:${i};--img:url(${thumbSrc(s, true)});--glow:${tileGlow(s) || "var(--ta)"}">${Array.from({ length: RING_STRIPS }, (_, k) => `<i style="--k:${k}"></i>`).join("")}</a>`).join("");
    const theme = tour.theme || {};
    const themeStyle = `--ta:${theme.a || "#3d8bff"};--tb:${theme.b || "#ff5c9a"}`;
    // 預熱練了幾首（主站記的練習次數）：放在預熱那段標題旁邊

    // 本頁導覽：電腦黏在頂欄下（捲過主視覺後變毛玻璃），手機浮在畫面底部；捲到哪一段，底下那塊膠囊就滑過去；最右邊一顆開練
    const secs = [...(passes.length ? [["shows", UI.navShows]] : []), ["warmup", UI.navWarm], ...(moreHtml ? [["covers", moreKind === "originals" ? UI.navOriginals : UI.navCovers]] : []), ["faq", UI.navFaq]];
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
      const attrs = `data-n="${lab}"${s && thumbSrc(s) ? ` data-thumb="${thumbSrc(s)}"` : ""} data-cols="${p.cols.join(",")}" data-glow="${esc(p.shortText)}" style="--rc:${p.cols[0]}"`;
      const thumb = s && s.yt ? `<img class="wu-thumb" src="https://i.ytimg.com/vi/${s.yt}/mqdefault.jpg" alt="" width="320" height="180" loading="lazy" decoding="async">` : `<span class="wu-thumb is-ph" aria-hidden="true"></span>`;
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
  //    版面：全螢幕，整頁就是場館畫面，按鈕、選單浮在上面（不套主站頂欄、頁尾）；介面元件在 scripts/venue-ui.mjs，這裡只準備資料
  for (const { v: venue, tour, prod, demo } of VENUE_PAGES) {
    const VC = VENUE_COPY[L.code];
    if (!VC) continue;
    const rest = `venue/${venue.id}/`;
    const url = home + rest;
    if (L.code === "zh") urls.push(rest);
    const vf = (str, ...a) => String(str).replace(/\{(\d)\}/g, (m, i) => a[+i]);
    const vName = venue.name[L.code], vCity = venue.city[L.code];
    // 示意場館的舞台照 Ado 哪一場擺（製作裡的 demoBasis）
    const basis = demo ? ((VENUE.layout(venue, prod).demoBasis || {})[L.code] || tour.copy[L.code].shortName) : "";
    // Ado 以前在這裡開過、目前沒有新場次（製作配置寫 demoPast）：說明文字用過去式（可寫年份，預設 2025）
    const pastVal = VENUE.layout(venue, prod).demoPast;
    const past = demo && !!pastVal;
    const pastYear = typeof pastVal === "number" || typeof pastVal === "string" ? String(pastVal) : "2025";
    // 中文的數字前面補空格：「在 2025 年 Hibana…」（Taipei／Kaohsiung 的 basis 不是數字開頭，不受影響）
    const basisTpl = L.code === "zh" && /^\d/.test(basis) ? " " + basis : basis;
    const title = vf(demo ? VC.demoTitle : VC.title, vName), desc = vf(demo ? (past ? VC.demoDescPast : VC.demoDesc) : VC.desc, vName, vCity, basisTpl, pastYear);
    const tc = tour.copy[L.code];
    const tourRest = `tour/${tour.id}/`;
    const shows = demo ? [] : (tour.shows || []).filter(sh => sh.venue3d === venue.id);

    // 迷你座位圖（跟場館列表的縮圖同一張，見 venueMapSvg）
    const seats = VENUE.allSeats(venue, prod);
    const mapHtml = venueMapSvg(venue, prod, L.code, VC, { seats, label: vf(VC.mapAlt, vName) });

    const fmtShow = sh => L.code === "en" ? `${sh.date.replace(/-/g, ".")} (${sh.day.en}) · START ${sh.start}` : `${sh.date.replace(/-/g, ".")}（${sh.day[L.code]}）START ${sh.start}`;
    const RUNTIME_KEYS = ["ui", "reviewTag", "card", "cardDone", "cardAdo", "cardNote", "walk", "walking", "walkingGate", "countdown", "liveNow", "hintAdo", "delay", "delayVal", "delayNote", "clickNote", "adoSize", "adoSizeVal", "blocked", "blockedVal", "blockedNote", "screenFirst", "lookScreen", "lookCage", "play", "pause", "cues", "songNone", "videoLoading", "videoFail", "muted", "floor", "seatStand", "seatFloor", "notFound", "rowHint", "rowRange", "toCage", "toScreen", "dir", "ahead", "right", "left", "down", "up", "eyeH", "eyeVal", "ticket", "gate", "gateVal", "predicted", "approx", "behind", "floorNote", "noTicket", "copy", "copied", "noGl", "reduced", "hint", "hintOver", "sideAlt"];
    // 演出用的歌（有 MV、有逐句歌詞的），每首帶手燈色、拍點、副歌高潮；歌詞檔（lyrics/<id>.json）選了才載
    //   有場次的場館：鎖在這個巡演的預熱歌單
    //   示意場館（沒排場次）：歌曲練習頁的全部歌，分原創／合作／翻唱，新到舊
    // 手燈色是預測（PEN 開頭 ?）的歌照網站規則當成沒指定（藍色）
    const lenSec = x => { const m = String(x || "").match(/^(\d+):(\d\d)$/); return m ? +m[1] * 60 + +m[2] : 0; };
    const seenSong = new Set();
    const byNewest = (a, b) => String(b.date || "").localeCompare(String(a.date || ""));
    const groupSrc = demo
      ? [
          { name: VC.groupOriginals, list: SONGS.filter(s => !s.cover && !s.collab).sort(byNewest) },
          { name: VC.groupCollabs, list: SONGS.filter(s => !s.cover && s.collab).sort(byNewest) },
          { name: VC.groupCovers, list: SONGS.filter(s => s.cover).sort(byNewest) }
        ]
      : (tour.groups || []).map(g => ({ name: (g.short && (g.short[L.code] || g.short.zh)) || g.id, list: (g.songs || []).map(id => SONG_BY_ID.get(id)) }));
    const songGroups = groupSrc.map(g => ({
      name: g.name,
      songs: g.list.filter(x => x && !seenSong.has(x.id) && lyIndex[x.id] != null && (x.yt || x.nico) && seenSong.add(x.id)).map(x => {
        const np = namePart(x, L.code), b = LYRICS.find(y => y.id === x.id);
        // 現場版：有現場影片和它的逐句歌詞（lyrics-live/）就預設放現場版；live 是這首的主影片本身就是現場
        // start／end：現場影片是整場演唱會的一段時，從哪一秒到哪一秒（逐句歌詞的時間從片段開頭算）
        const lv = x.liveVideo && liveHashes[x.id] ? { yt: x.liveVideo.yt, concert: x.liveVideo.concert || "", v: liveHashes[x.id], start: +x.liveVideo.start > 0 ? +x.liveVideo.start : 0, end: +x.liveVideo.end > 0 ? +x.liveVideo.end : 0 } : null;
        return {
          id: x.id, name: np ? `${x.ja}（${np}）` : x.ja, ja: x.ja, sub: np || "", yt: x.yt, ...(x.yt ? {} : { nico: x.nico }), pen: penOf(x).cols, beat: BEAT[x.id] || null, climax: CLIMAX[x.id] ?? null,
          ballad: (x.acts || []).length === 1 && x.acts[0] === "listen", hold: !!x.hold, dur: (b && +b.duration) || lenSec(x.len), v: mvHashes[x.id],
          q: [x.ja, x.zh, x.en, x.ro, x.id, ...(x.alias || [])].filter(Boolean).join("\n").toLowerCase(),
          live: lv, liveMain: !!x.live
        };
      })
    })).filter(g => g.songs.length);
    const songsKey = `${L.code}-${demo ? "demo" : tour.id}`;
    if (!venueSongsFiles[songsKey]) {
      const songsJson = JSON.stringify(songGroups);
      venueSongsFiles[songsKey] = { text: songsJson, v: hash(songsJson) };
    }
    const up = L.dir ? "../" : "";
    const cfg = {
      brand: L.name, tourName: demo ? `${tc.shortName}・${VC.demoTag}` : tc.shortName, venueName: vName,
      // 座位心得（venues/notes/<id>.json，人工審核後才放）和投稿表單（同 app.js 的回報表單：歌曲欄放「座位心得＋座號」）
      notes: (() => { const f = path.join(root, "venues/notes", `${venue.id}.json`); return fs.existsSync(f) ? JSON.parse(fs.readFileSync(f, "utf8")) : []; })(),
      form: { url: REPORT_FORM, entry: "1258710218" },
      // 有預覽圖的區：複製連結時改用每區分享頁 venue/<場館>/b/<區>/（社群預覽會顯示那區看出去的畫面）
      shareBlocks: [...new Set(seats.map(s => s.block))].filter(b => venueOg(venue.id, b.toLowerCase())),
      venue: venue.id, prod: prod.id, lang: L.code,
      songsUrl: `${up}venue/songs/${songsKey}.json?v=${venueSongsFiles[songsKey].v}`,
      cardAsset: `${up}share-card.js?v=${SHARE_CARD_V}`,
      lyrics: `${up}lyrics/`, lyricsLive: `${up}lyrics-live/`,
      // 這個場館的場次（開演倒數、開演時間到了自動熄燈）；時間是日本時間
      shows: shows.map(sh => {
        const [, m, d] = sh.date.split("-").map(Number), day = sh.day[L.code];
        const label = L.code === "en" ? `${["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"][m - 1]} ${d} (${day}) ${sh.start} JST` : `${m}/${d}（${day}）${sh.start}`;
        return { date: sh.date, start: sh.start, label };
      }),
      asset: `${up}assets/venue3d.js${VENUE3DV ? `?v=${VENUE3DV}` : ""}`,
      // 示意場館：主螢幕不寫巡演名，改成「示意畫面」和舞台照 Ado 哪一場擺
      screenText: demo ? { title: VC.demoScreen, sub: (VENUE.layout(venue, prod).demoScreenSub || {})[L.code] || vf(VC.demoScreenSub, basis) } : null,
      t: Object.fromEntries(RUNTIME_KEYS.map(k => [k, VC[k]]))
    };

    // 3 座 2027 正式巡演場館的實戰導覽文字（容量、樓層分區、依 3D 模型實算的視距範圍、遮擋提醒、最近車站與置物櫃、場次）：
    // 放進既有底部面板「更多」展開區（.vf-extra），收合時完全不動 3D 主畫面與 HUD 排版，同時大幅充實場館頁實質資訊
    let venueGuide = "";
    if (!demo) {
      const behindSet = new Set(VENUE.layout(venue, prod).behind || []);
      const cageTgt = VENUE.targets(venue, prod).cage;
      const floorDists = seats.filter(s => s.kind === "floor").map(s => VENUE.view(s, cageTgt).dist);
      const standDists = seats.filter(s => s.kind !== "floor" && !behindSet.has(s.block)).map(s => VENUE.view(s, cageTgt).dist);
      const fMin = floorDists.length ? Math.round(Math.min(...floorDists)) : 0;
      const fMax = floorDists.length ? Math.round(Math.max(...floorDists)) : 0;
      const sMin = standDists.length ? Math.round(Math.min(...standDists)) : 0;
      const sMax = standDists.length ? Math.round(Math.max(...standDists)) : 0;
      const lvList = Object.keys(venue.levels || {});
      const inf = venue.info || {};
      const cap = (inf.capacity && inf.capacity[L.code]) || "";
      const stn = (inf.station && inf.station[L.code]) || "";
      const lck = (inf.lockers && inf.lockers[L.code]) || "";
      const showStr = shows.map(fmtShow).join(L.code === "en" ? " / " : "、");
      const VENUE_TIPS = {
        "ariake-arena": {
          zh: `看台分 ${lvList.join("／")} 三層固定席（${venue.official?.totalFixed?.toLocaleString() || "11,232"} 席）與 2F 可動席（${venue.official?.totalRetractable?.toLocaleString() || "2,928"} 席），整體呈碗狀包圍；3F、4F 階差明顯較不易被前排擋住，地板後方則建議開身高遮擋預覽確認視線。`,
          en: `Seating spans ${lvList.join("/")} fixed tiers (${venue.official?.totalFixed?.toLocaleString() || "11,232"} seats) plus 2F retractable stands (${venue.official?.totalRetractable?.toLocaleString() || "2,928"} seats) in a steep bowl: 3F and 4F have strong vertical sightlines with minimal head obstruction, while back floor seats benefit from checking the viewer height preview.`,
          ja: `スタンドは${lvList.join("・")}の固定席（${venue.official?.totalFixed?.toLocaleString() || "11,232"}席）と2F可動席（${venue.official?.totalRetractable?.toLocaleString() || "2,928"}席）のボウル構造。3F・4Fは段差が大きく視界が開けやすい一方、アリーナ後方は身長・遮蔽シミュレーションでの確認がおすすめです。`
        },
        "asue-arena-osaka": {
          zh: `場館為緊湊橢圓看台，固定席分為 1F（1–9 排）與 2F（10–24 排）共 ${venue.official?.totalFixed?.toLocaleString() || "5,932"} 席，另配地板側可動席 ${venue.official?.totalRetractable?.toLocaleString() || "1,390"} 席；正對舞台的是另一端短邊（E 區一帶）但距離最遠，長邊看台離舞台較近但需側看。`,
          en: `This compact oval arena holds ${venue.official?.totalFixed?.toLocaleString() || "5,932"} fixed seats across 1F (rows 1–9) and 2F (rows 10–24) plus ${venue.official?.totalRetractable?.toLocaleString() || "1,390"} retractable seats. The far short end (around Block E) faces the stage head-on at the longest distance, while the long side stands are closer with an angled view.`,
          ja: `コンパクトな楕円形アリーナで、固定席は1F（1–9列）・2F（10–24列）の計${venue.official?.totalFixed?.toLocaleString() || "5,932"}席、可動席${venue.official?.totalRetractable?.toLocaleString() || "1,390"}席。ステージ正面は反対側の短辺（Eブロック付近）ですが距離が最も遠く、長辺スタンドは近いぶん斜めからの視界になります。`
        },
        "port-messe-nagoya": {
          zh: `本館為 210m × 96m 全平展覽館，沒有永久固定看台，除大面積平面地板席外，兩側與北端設有 17 排階梯式可動席「ブリージア」（共 ${venue.official?.totalRetractable?.toLocaleString() || "5,848"} 席）。因平面地板中後段較容易受前排觀眾遮擋，建議善用身高設定與側螢幕視角確認觀賞高度。`,
          en: `Hall 1 is a 210m × 96m flat exhibition hall with no permanent stands—paired with wide flat floor blocks, 17-row tiered retractable stands ("Breezia", ${venue.official?.totalRetractable?.toLocaleString() || "5,848"} seats) line the sides and back. Mid-to-back flat floor seats face more standing obstruction, so check the height tool and side-screen sightlines.`,
          ja: `210m×96mのフラットな展示館で常設スタンドはなく、広い平面アリーナ席に加えて17段の可動階段席「ブリージア」（計${venue.official?.totalRetractable?.toLocaleString() || "5,848"}席）が配置されます。平面アリーナ中〜後方は前方の人で視界が遮られやすいため、身長設定とサイドスクリーンの見え方を事前に確認するのがおすすめです。`
        }
      }[venue.id];
      const tipText = (VENUE_TIPS && VENUE_TIPS[L.code]) || "";
      if (L.code === "en") {
        venueGuide = [
          `${vName} (${vCity}) hosts ${tc.name} on ${showStr}.`,
          cap ? `Capacity: ${cap}.` : "",
          fMin && sMin ? `Estimated distance from your seat to Ado's cage: floor ${fMin}–${fMax} m, stands ${sMin}–${sMax} m.` : "",
          tipText,
          stn ? `Nearest station: ${stn}.` : "",
          lck ? `Lockers: ${lck}.` : ""
        ].filter(Boolean).join(" ");
      } else if (L.code === "ja") {
        venueGuide = [
          `${vName}（${vCity}）では「${tc.name}」を ${showStr} に開催。`,
          cap ? `収容人数：${cap}。` : "",
          fMin && sMin ? `本モデル試算によるAdoの檻までの距離目安：アリーナ席 約${fMin}〜${fMax}m、スタンド／階段席 約${sMin}〜${sMax}m。` : "",
          tipText,
          stn ? `最寄り駅：${stn}。` : "",
          lck ? `ロッカー：${lck}。` : ""
        ].filter(Boolean).join("");
      } else {
        venueGuide = [
          `${vName}（${vCity}）為「${tc.name}」演出場館，場次時間：${showStr}。`,
          cap ? `總容納人數約 ${cap.replace(/^約\s*/, "")} 人。` : "",
          fMin && sMin ? `依 3D 模型實算至 Ado 籠子距離：地板區約 ${fMin}–${fMax} 公尺、看台區約 ${sMin}–${sMax} 公尺。` : "",
          tipText,
          stn ? `交通：${stn}。` : "",
          lck ? `置物櫃：${lck}。` : ""
        ].filter(Boolean).join("");
      }
    }

    // 頁面本體：scripts/venue-ui.mjs 的元件組起來（每個場館同一套全螢幕版面）
    const fullMain = venueUi.venuePage({
      L, VC, venue, vName, h1: vf(VC.h1, vName), mapHtml, shows, tc, tourRest, fmtShow, reportForm: REPORT_FORM, cfgJson: json(cfg), demo, demoNote: demo ? vf(past ? VC.demoNotePast : VC.demoNote, basisTpl, pastYear) : "", demoShort: demo ? (past ? vf(VC.demoShortPast, pastYear) : VC.demoShort) : "",
      venueGuide,
      roam: ((VENUE.layout(venue, prod) || {}).fx || {}).roam || "",
      venues: VENUE_PAGES.map(x => x.v), venueDemo: VENUE_PAGES.filter(x => x.demo).map(x => x.v.id)
    });

    const venueLd = {
      "@context": "https://schema.org",
      "@graph": [
        {
          "@type": "WebPage", "@id": `${url}#webpage`, "url": url, "name": title, "description": desc, "inLanguage": L.html,
          "isPartOf": { "@type": "WebSite", "@id": `${home}#website` },
          "about": { "@type": "StadiumOrArena", "name": venue.country === "TW" ? venue.name.zh : venue.name.ja, "alternateName": venue.country === "TW" ? [venue.name.en, venue.name.ja] : [venue.name.en, venue.name.zh], "address": { "@type": "PostalAddress", "addressLocality": venue.city.en, "addressCountry": venue.country || "JP" } },
          "dateModified": venue.updated || UPDATED,
          "breadcrumb": { "@id": `${url}#breadcrumb` }
        },
        {
          "@type": "BreadcrumbList", "@id": `${url}#breadcrumb`,
          "itemListElement": [
            { "@type": "ListItem", "position": 1, "name": L.name, "item": home },
            // 示意場館沒有巡演可連：第二層是場館列表
            demo ? { "@type": "ListItem", "position": 2, "name": VC.listH1, "item": home + "venue/" } : { "@type": "ListItem", "position": 2, "name": tc.shortName, "item": home + tourRest },
            { "@type": "ListItem", "position": 3, "name": VC.nav, "item": url }
          ]
        }
        // 常見問題在場館列表頁（venue/#faq），場館頁不放
      ]
    };
    const ogIdx = venueOg(venue.id, "index");
    const venueHeadExtra = [
      VENUE3DV ? `<link rel="modulepreload" href="${cfg.asset}">` : "",
      `<script defer src="${up}venue-app.js?v=${VENUE_APP_V}"></script>`
    ].filter(Boolean).join("\n");
    let venueHtml = page(tpl, L, T, { rest, base: "../../", title, desc, ld: venueLd, og: ogIdx && { img: ogIdx, alt: title }, extra: venueHeadExtra });
    // 場館頁改載獨立瘦身的 venue.css（不載整站 339 KB 的 style.css）
    venueHtml = mustReplace(venueHtml, /style\.css\?v=[^"]*/, () => `venue.css?v=${VENUE_CSS_V}`, "venue venue.css");
    // 語言連結沿用模板頂欄算好的（每種語言的這一頁）
    const langs = [...venueHtml.matchAll(/data-lang-link="(\w+)"[^>]*? lang="([^"]+)" href="([^"]*)" aria-checked="(true|false)"><span>([^<]*)<\/span>/g)]
      .map(m => `<a href="${m[3]}" lang="${m[2]}" hreflang="${m[2]}"${m[4] === "true" ? ' aria-current="true"' : ""}>${m[5]}</a>`).join("");
    if (!langs) throw new Error("venue: 找不到語言連結");
    const venueOnlyInline = `${venueDataMin[venue.id]};\n${prodDataMin[prod.id]}`;
    venueHtml = mustReplace(venueHtml, /<body>[\s\S]*<\/body>/, () => `<body class="on-venue venue-full">
${fullMain.replace("<!-- vf:langs -->", langs)}
<script>document.documentElement.dataset.theme="dark";var tc=document.querySelector('meta[name="theme-color"]');if(tc)tc.content="#05070d";</script>
<script>window.__VENUE_INIT=function(){${venueOnlyInline}};</script>
</body>`, "venue <body>");
    write(`${L.dir}${rest}index.html`, venueHtml);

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

  // ── 3D 場館列表（venue/）：有兩個以上場館才做；照國家 → 地區分組，一個場館一張卡（平面圖縮圖、場館名、城市、場次）──
  //    國家、地區的名稱和順序在 shared/venue-copy.js 的 countries；場館資料寫代碼（country、region）
  {
    const VC = VENUE_COPY[L.code];
    const listed = VENUE_PAGES;
    if (VC && listed.length > 1) {
      const rest = "venue/", url = home + rest;
      if (L.code === "zh") urls.push(rest);
      const vf = (str, ...a) => String(str).replace(/\{(\d)\}/g, (m, i) => a[+i]);
      const showsOf = (v, tour) => tour.shows.filter(sh => sh.venue3d === v.id);
      // 卡片、主視覺的場次那一行：示意場館寫「尚無場次・示意」
      const showLine = ({ v, tour, prod, demo }) => {
        if (demo) return VENUE.layout(v, prod).demoPast ? VC.listDemoPast : VC.listDemo;
        const shows = showsOf(v, tour);
        const dates = shows.map(sh => { const [, m, d] = sh.date.split("-").map(Number); return L.code === "en" ? `${["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"][m - 1]} ${d}` : `${m}/${d}`; });
        return `${vf(VC.listShows, shows.length)}・${dates.join(L.code === "en" ? ", " : "、")}`;
      };
      for (const { v } of listed) {
        const c = VC.countries[v.country];
        if (!c || !c.regions[v.region]) throw new Error(`venue list: ${v.id} 的 country／region（${v.country}／${v.region}）不在 shared/venue-copy.js 的 countries（${L.code}）`);
      }
      // 場館同源資訊（主視覺底部數據條＋下方場館資訊卡共用同一份資料）
      const venueInfoOf = x => {
        const { v, tour, demo } = x;
        const inf = v.info || {};
        const shows = demo ? [] : showsOf(v, tour).slice().sort((a, b) => a.date.localeCompare(b.date));
        const first = shows[0];
        const fmtMd = s => {
          const [, m, d] = s.date.split("-").map(Number);
          return L.code === "en" ? `${m}/${d}` : `${m}/${d}`;
        };
        return {
          id: v.id,
          chip: inf.chip ? inf.chip[L.code] : (v.short ? v.short[L.code] : v.name[L.code]),
          kicker: inf.kicker || String(v.city.en || v.city[L.code]).toUpperCase(),
          name: v.short && v.id === "port-messe-nagoya" ? v.short[L.code] : v.name[L.code],
          lead: VC.heroLead,
          capacity: inf.capacity ? inf.capacity[L.code] : (v.official && v.official.max ? `~${v.official.max.toLocaleString("en-US")}` : "—"),
          station: inf.station ? inf.station[L.code] : v.city[L.code],
          timeLabel: first ? vf(VC.heroTime, fmtMd(first)) : VC.heroTimeNone,
          time: first ? `${first.open || "—"} / ${first.start || "—"} JST` : "—",
          lockers: inf.lockers ? inf.lockers[L.code] : "—"
        };
      };
      // 每座場館的平面圖只產生一次，Hero 與下方場館卡共用同一份 SVG（不重複算座位與幾何）
      const mapSvgCache = new Map();
      const cachedMapSvg = x => {
        if (!mapSvgCache.has(x.v.id)) {
          mapSvgCache.set(x.v.id, venueMapSvg(x.v, x.prod, L.code, VC, { thumb: true }));
        }
        return mapSvgCache.get(x.v.id);
      };
      const card = x => {
        const inf = x.v.info ? venueInfoOf(x) : null;
        const shortName = x.v.short && x.v.short[L.code];
        return `<li><a class="venue-card${x.demo ? " is-demo" : ""}" href="venue/${x.v.id}/">
          <span class="venue-card-map">${cachedMapSvg(x)}</span>
          <span class="venue-card-body">
            <strong class="venue-card-name"${shortName ? ` title="${esc(x.v.name[L.code])}"` : ""}>${esc(shortName || x.v.name[L.code])}</strong>
            <span class="venue-card-meta"><span>${esc(x.v.city[L.code])}</span><span>${esc(showLine(x))}</span></span>
            ${inf ? `<span class="venue-card-facts"><span>${esc(inf.capacity)}</span><span>${esc(inf.station)}</span></span>` : ""}
          </span>
        </a></li>`;
      };
      // 有場次的照第一場日期排，示意場館排最後
      const firstShow = x => (x.demo ? "9999" : showsOf(x.v, x.tour).map(sh => sh.date).sort()[0] || "");
      const groups = Object.entries(VC.countries).map(([code, c]) => ({
        code, name: c.name,
        regions: Object.entries(c.regions).map(([rc, rName]) => ({
          rc, name: rName, items: listed.filter(x => x.v.country === code && x.v.region === rc).sort((a, b) => firstShow(a).localeCompare(firstShow(b)))
        })).filter(r => r.items.length)
      })).filter(g => g.regions.length);

      // 主視覺直接複用現有 3D 場館的平面圖 SVG（cachedMapSvg），只用 CSS 3D 疊層＋陰影層＋舞台光柱做出立體感
      const stageCenterPct = svg => {
        const vb = (svg.match(/viewBox="([\d.\-]+) ([\d.\-]+) ([\d.\-]+) ([\d.\-]+)"/) || []).slice(1).map(Number);
        const st = svg.match(/<rect class="vm-stage"[^>]*x="([\d.\-]+)"[^>]*y="([\d.\-]+)"[^>]*width="([\d.\-]+)"[^>]*height="([\d.\-]+)"/);
        if (vb.length !== 4 || !st) return [50, 26];
        const [vx, vy, vw, vh] = vb;
        const cx = Number(st[1]) + Number(st[3]) / 2;
        const cy = Number(st[2]) + Number(st[4]) / 2;
        const s = Math.min(1 / vw, 1 / vh);
        const ox = (1 - vw * s) / 2, oy = (1 - vh * s) / 2;
        return [+((ox + (cx - vx) * s) * 100).toFixed(1), +((oy + (cy - vy) * s) * 100).toFixed(1)];
      };
      const buildHeroPlane = (x, i) => {
        const svg = cachedMapSvg(x);
        const [sx, sy] = stageCenterPct(svg);
        // 主層保留 .venue-map 供跨頁 view-transition 變形；陰影層抽掉 class 避免選取衝突與重複動畫
        const shadowSvg = svg.replace('class="venue-map venue-map-thumb"', 'class="vh-shadow-svg"');
        const lamps = [0, 1, 2, 3, 4, 5, 6, 7].map(k => `<i style="--li:${k}"></i>`).join("");
        return `<div class="vh-plane${i ? "" : " is-on"}" data-vh="${i}" data-vid="${esc(x.v.id)}">
          <div class="vh-model vh-model-${esc(x.v.id)}">
            <div class="vh-layer vh-rings" style="--lz:-26px" aria-hidden="true"><span></span><span></span><span></span></div>
            <div class="vh-layer vh-extrude" style="--lz:-12px" aria-hidden="true">${shadowSvg}</div>
            <div class="vh-layer vh-map-layer" style="--lz:0px">${svg}</div>
            <div class="vh-cage-beam" style="--cx:${sx}%;--cy:${sy}%" aria-hidden="true"></div>
            <div class="vh-layer vh-truss" style="--lz:62px" aria-hidden="true">${lamps}</div>
          </div>
        </div>`;
      };

      // 全幅 3D 主視覺只放本次巡演的 3 個主要場館（其餘示意場館在下方分組清單）
      const heroVenues = listed.filter(x => !x.demo).sort((a, b) => firstShow(a).localeCompare(firstShow(b)));
      const heroInfos = heroVenues.map(venueInfoOf);
      const firstInfo = heroInfos[0];
      const heroModels = heroVenues.map(buildHeroPlane).join("");
      const heroDataJson = JSON.stringify(heroInfos).replace(/</g, "\\u003c");
      const heroCountStr = `01 / ${String(heroInfos.length).padStart(2, "0")}`;

      const listMain = `<main class="col venue-main venue-list-main" id="main">
      <section class="stage-hero venue-hero" aria-labelledby="venueListH">
        <div class="stage-band venue-band is-intro" id="venueStage" data-venue="${esc(firstInfo.id)}">
          <div class="vh-atmos" aria-hidden="true">
            <div class="vh-grid"></div>
            <div class="vh-beams">
              <span class="vh-beam" style="--bx:22%;--ba:-18deg;--bw:260px;--bi:0"></span>
              <span class="vh-beam" style="--bx:36%;--ba:-9deg;--bw:290px;--bi:1"></span>
              <span class="vh-beam" style="--bx:50%;--ba:0deg;--bw:340px;--bi:2"></span>
              <span class="vh-beam" style="--bx:64%;--ba:9deg;--bw:290px;--bi:3"></span>
              <span class="vh-beam" style="--bx:78%;--ba:18deg;--bw:260px;--bi:4"></span>
            </div>
            <div class="vh-pool"></div>
            <div class="vh-motes"><i></i><i></i><i></i><i></i><i></i><i></i><i></i><i></i></div>
          </div>

          <div class="vh-viewport" id="vhViewport" tabindex="0" role="region" aria-label="${esc(VC.heroCanvasLabel)}">
            <div class="vh-scene" aria-hidden="true">
              <div class="vh-camera" id="vhCamera">
                <div class="vh-models">${heroModels}</div>
              </div>
            </div>
          </div>

          <p class="vh-tag" aria-hidden="true"><span class="vh-dot"></span><span>${esc(VC.heroTag)}</span></p>

          <div class="vh-copy">
            <p class="vh-kicker" id="vhKicker">${esc(firstInfo.kicker)}</p>
            <h1 class="vh-title" id="venueListH">${esc(firstInfo.name)}</h1>
            <p class="vh-lead" id="vhLead">${esc(firstInfo.lead)}</p>
            <a class="vh-cta" id="vhCta" href="venue/${esc(firstInfo.id)}/">${esc(VC.heroCta)}</a>
          </div>

          <div class="vh-br">
            <p class="vh-drag" aria-hidden="true"><span>${esc(VC.heroDrag)}</span><span class="vh-drag-arr">← →</span></p>
            <div class="vh-pager" role="group" aria-label="${esc(VC.ui.switchVenue)}">
              <button type="button" class="vh-arrow" id="vhPrev" aria-label="${esc(VC.heroPrev)}"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M15 6l-6 6 6 6"/></svg></button>
              <span class="vh-count" id="vhCount" aria-live="polite">${heroCountStr}</span>
              <button type="button" class="vh-arrow" id="vhNext" aria-label="${esc(VC.heroNext)}"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M9 6l6 6-6 6"/></svg></button>
            </div>
          </div>

          <dl class="vh-stats" id="vhStats">
            <div class="vh-stat"><dt>${esc(VC.heroCap)}</dt><dd id="vhCap">${esc(firstInfo.capacity)}</dd></div>
            <div class="vh-stat"><dt>${esc(VC.heroStation)}</dt><dd id="vhStation">${esc(firstInfo.station)}</dd></div>
            <div class="vh-stat"><dt id="vhTimeLbl">${esc(firstInfo.timeLabel)}</dt><dd id="vhTime">${esc(firstInfo.time)}</dd></div>
            <div class="vh-stat"><dt>${esc(VC.heroLockers)}</dt><dd id="vhLockers">${esc(firstInfo.lockers)}</dd></div>
          </dl>

          <script type="application/json" id="vhData">${heroDataJson}</script>
        </div>
      </section>
      ${groups.map(g => `<section class="venue-country" aria-labelledby="vc-${g.code}">
        <h2 class="venue-country-h" id="vc-${g.code}">${esc(g.name)}</h2>
        <div class="venue-regions">${g.regions.map(r => `<section class="venue-region" aria-labelledby="vr-${g.code}-${r.rc}">
          <h3 class="venue-region-h" id="vr-${g.code}-${r.rc}">${esc(r.name)}</h3>
          <ul class="venue-cards">${r.items.map(card).join("")}</ul>
        </section>`).join("")}</div>
      </section>`).join("")}
    </main>`;
      const listLd = {
        "@context": "https://schema.org",
        "@graph": [
          { "@type": "CollectionPage", "@id": `${url}#webpage`, "url": url, "name": VC.listTitle, "description": VC.listDesc, "inLanguage": L.html, "isPartOf": { "@type": "WebSite", "@id": `${home}#website` }, "dateModified": UPDATED,
            "mainEntity": { "@type": "ItemList", "itemListElement": listed.map(({ v }, i) => ({ "@type": "ListItem", "position": i + 1, "name": v.name[L.code], "url": `${home}venue/${v.id}/` })) } },
          { "@type": "BreadcrumbList", "itemListElement": [{ "@type": "ListItem", "position": 1, "name": L.name, "item": home }, { "@type": "ListItem", "position": 2, "name": VC.listH1, "item": url }] }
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
  //    找歌、篩選交給歌曲練習頁；這頁只做第一次去需要的：① 現場規定 → ② 出發檢查清單 → ③ 應援動作 → ④ 手燈顏色 → ⑤ 常見問題（版面見下面）
  {
    const rest = "guide/";
    const url = home + rest;
    if (L.code === "zh") urls.push(rest);
    const fill = (str, map) => String(str).replace(/\{(\w+)\}/g, (m, k) => (k in map ? map[k] : m));
    const sep = L.code === "en" ? ", " : T("、");

    // 色票牆上的歌：該語系可索引的歌（已確認應援或自由搖、已發行）；每首只放進主色（第一個顏色）那張卡，
    // 卡內必練曲照 PRACTICE[1] 的順序排最前面，其餘照發行日期
    const MUST = PRACTICE[1] || [];
    const wallSongs = langIndexableSongs.slice().sort((a, b) => {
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

    // 主標：一張大卡（跟首頁「新手須知」入口卡同一把九色手燈扇，放大），左邊標題、一句話、兩顆按鈕
    const pm = (penKeys.length - 1) / 2;
    const fan = penKeys.map((k, i) => `<i style="--c:${PENC[k][1]};--i:${i};--r:${((i - pm) * 8).toFixed(1)}deg;--y:${((i - pm) ** 2 * 3.2).toFixed(1)}px"></i>`).join("");
    // 主視覺：捲動說故事。整塊暗舞台黏在畫面上，往下捲依序播四幕：
    //   0 標題（手燈扇）→ 1 兩件絕對不能做的事 → 2 官方手燈（九色輪流亮）→ 3 出門前檢查（一項一項打勾）→ 縮成圓角卡、接到下面的內容。
    // 第 1～3 幕是下面各段的預告（螢幕閱讀器略過，內容在下面都有）；沒有 JS 或減少動態效果時只顯示標題那一幕
    const bans = GC.rules.filter(r => r.warn);
    const lampRule = GC.rules.find(r => r.id === "rule-penlight");
    const storyChecks = GC.checks.filter(c => c.home !== false).slice(0, 5);
    const lampStops = penKeys.map((k, i) => `--c${i}:${PENC[k][1]}`).join(";");
    // 主視覺放一行大標（例如「Ado 演唱會新手須知」）＋一句說明；h1 後半（＆手燈顏色）留給螢幕閱讀器和搜尋，畫面上不顯示
    const heroTitle = GC.h1Lines && GC.h1Lines.join(L.code === "en" ? " " : "") === GC.h1 ? GC.h1Lines[0] : GC.h1;
    const heroRest = GC.h1.slice(heroTitle.length);
    const heroHtml = `<section class="stage-hero guide-hero guide-story" aria-labelledby="guideH">
      <div class="gs-track" id="guideTrack">
      <div class="stage-band guide-band gs-stage" id="guideStage" data-ch="0" style="${lampStops}">
        <div class="gs-ch gs-intro guide-hero-txt" data-ch="0">
          <h1 id="guideH">${esc(heroTitle)}${heroRest ? `<span class="sr-only">${esc(heroRest)}</span>` : ""}</h1>
          <p class="guide-lead">${rich(GC.lead)}</p>
        </div>
        <span class="guide-fan" aria-hidden="true">${fan}</span>
        <div class="gs-ch gs-bans" data-ch="1" aria-hidden="true">
          <p class="gs-k"><b>01</b>${esc(GC.rulesTitle)}</p>
          <ul>${bans.map(r => `<li><span class="gs-ban-ico">${ico((RULE_ART[r.id] || ["", GUIDE_ICONS.info])[1])}</span><span class="gs-ban-t">${esc(plain(r.title))}</span><span class="gs-ban-d">${esc(plain(r.body))}</span></li>`).join("")}</ul>
        </div>
        <div class="gs-ch gs-lamp" data-ch="2" aria-hidden="true">
          <p class="gs-k"><b>02</b>${esc((RULE_ART["rule-penlight"] || ["PENLIGHT"])[0])}</p>
          <span class="gs-stick"><i></i></span>
          <div class="gs-lamp-txt">
            <p class="gs-t">${esc(plain(lampRule ? lampRule.title : ""))}</p>
            <p class="gs-d">${esc(plain(lampRule ? lampRule.body : ""))}</p>
          </div>
        </div>
        <div class="gs-ch gs-checks" data-ch="3" aria-hidden="true">
          <p class="gs-k"><b>03</b>${esc(GC.checkTitle)}</p>
          <ul>${storyChecks.map((c, i) => `<li style="--i:${i}"><span class="gs-box">${ico('<path d="M5 12.5l4.5 4.5L19 7.5"/>')}</span>${esc(plain((GC.homeChecks || {})[c.id] || c.text))}</li>`).join("")}</ul>
        </div>
        <span class="gs-dots" aria-hidden="true"><i></i><i></i><i></i><i></i></span>
        <span class="gs-cue" aria-hidden="true"><svg viewBox="0 0 24 24"><path d="M12 5v14M6 13l6 6 6-6"/></svg></span>
      </div>
      </div>
      </section>`;

    // ① 現場規定：跟首頁同一種卡（禁令＝警示膠帶＋禁止標誌，其他＝發光圖示，手燈那張是會換色的手燈），但不是連結、用完整版文案
    const lamp = `<span class="hl-lamp-stick hn-stick" style="${penKeys.map((k, i) => `--c${i}:${PENC[k][1]}`).join(";")}"><i></i></span>`;
    const ruleHtml = r => {
      const [kicker, d] = RULE_ART[r.id] || ["", GUIDE_ICONS.info];
      const art = r.id === "rule-penlight" ? lamp : r.warn ? `<span class="hn-sign">${ico(d)}</span>` : `<span class="hn-ico">${ico(d)}</span>`;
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
    const artOf = { sing: alertArt.trio, call: alertArt.shout(GC.tryCall), clap: alertArt.clap, offbeat: alertArt.offbeat, wave: alertArt.wave, jump: alertArt.jump, gesture: alertArt.gesture(), listen: alertArt.listen };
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

    const guideMainHtml = `<main class="col tour-main guide-main" id="main">
      ${heroHtml}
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
          "inLanguage": L.html,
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
const lastmodOf = (rest, lang = "zh") => {
  const m = /^song\/([^/]+)\/$/.exec(rest);
  if (m) return songUpdated(m[1]);
  const tm = /^tour\/([^/]+)\/$/.exec(rest);
  if (tm) return TOUR_BY_ID.get(tm[1])?.updated || UPDATED;
  if (rest === "guide/") return guideUpdatedOf(lang);
  return UPDATED;
};
const alts = rest => {
  const langs = indexableLangsForRest(rest);
  if (langs.length < 2) return "";
  const lines = langs.map(x => `    <xhtml:link rel="alternate" hreflang="${x.hreflang}" href="${SITE}${x.dir}${rest}"/>`);
  if (langs.some(x => x.code === "zh")) lines.push(`    <xhtml:link rel="alternate" hreflang="x-default" href="${SITE}${rest}"/>`);
  return "\n" + lines.join("\n");
};
write(
  "sitemap.xml",
  `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">\n${LANGS.flatMap(L => urls.filter(rest => indexableLangsForRest(rest).some(x => x.code === L.code)).map(
    rest => `  <url>\n    <loc>${SITE}${L.dir}${rest}</loc>\n    <lastmod>${lastmodOf(rest, L.code)}</lastmod>${alts(rest)}\n  </url>`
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
      `- **官方 MV**：${videoUrl(s) ? `${videoUrl(s)}${s.len ? ` (${s.len})` : ""}` : "尚未公開"}`,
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

write("llms.txt", generateLlmsTxt());
write("llms-full.txt", generateLlmsFullTxt());

for (const [f, text] of Object.entries(lyFiles)) write(f, text);
for (const [f, text] of Object.entries(karaokeFiles)) write(f, text);
// 影片離線色彩時間軸（video-colors/*.json）：若存在則原封不動複製到 dist/video-colors/
const vcDir = path.join(root, "video-colors");
if (fs.existsSync(vcDir)) {
  for (const name of fs.readdirSync(vcDir)) {
    if (name.endsWith(".json")) write(`video-colors/${name}`, fs.readFileSync(path.join(vcDir, name), "utf8"));
  }
}
write("style.css", cssOut);
write("venue.css", venueCssOut);
write("venue-app.js", venueAppOut);
write("share-card.js", shareCardOut);
for (const [k, o] of Object.entries(venueSongsFiles)) write(`venue/songs/${k}.json`, o.text);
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
