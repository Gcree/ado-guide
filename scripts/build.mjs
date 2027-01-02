// 建置正式網站：複製檔案，並替每首歌做一頁 song/<id>/（有自己的標題、說明與分享資訊，Google 才收錄得到）；
// 歌詞拆成每首一個檔 lyrics/<id>.json，網頁打開哪首才載哪首
// 三種語言：中文在根目錄、英文在 en/、日文在 jp/；介面文字以中文原文當 key 查 i18n.js（英文版歌詞下面放羅馬拼音 song-romaji.json）
// 用法：node scripts/build.mjs [輸出資料夾，預設 dist]
// GitHub Actions 每次推到 main 都會跑這支，再發布到 GitHub Pages；平常改網站只要改 index.html、style.css、app.js、song-lyrics.js
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { createRequire } from "node:module";
import { songLastmod } from "./song-lastmod.mjs";
import {
  buildLyricsAndKaraokeAssets, bundleAssets, createEsbuild, createVenueOg,
  emitStaticAndSw, hash, loadVideoColors, mustReplace
} from "./build/assets.mjs";
import {
  LANGS, NAV_COPY, buildI18nFiles, buildRuntimeKeySet, createPageRenderer,
  createTranslator, langTemplate, renderManifest
} from "./build/i18n.mjs";
import {
  STARTER_GUIDE_NOTES, STARTER_GUIDE_UPDATED, createSongHelpers, finalizeHomePage,
  generateLlmsFullTxt, generateLlmsTxt, hasLive, hasLiveAudio, hasLiveVideo,
  json, namePart, renderHomeAndSongsPages, renderSongPages, thumbSrc, writeSitemapAnd404
} from "./build/pages-song.mjs";
import { RULE_ART, renderGuidePage, renderTourPages } from "./build/pages-guide-tour.mjs";
import { createVenueContext, renderVenueListPage, renderVenuePages } from "./build/pages-venue.mjs";

const SITE = "https://ado.kuti.cc/";
// 站長的 Threads：結構化資料的 sameAs 和頁尾連結都用這個，讓 Google 知道網站和帳號是同一個來源
const THREADS = "https://www.threads.com/@kiut._no";
const INSTAGRAM = "https://www.instagram.com/ku.n3c/";
// Google Search Console 的 HTML 標記驗證碼（只放在中文首頁）；另外根目錄的 googlea6b361c7e6e7d11c.html 是 HTML 檔案驗證，兩個都不要刪
const GSC_VERIFY = "YLXviPdOfiLpoPdirdp39Tf7T0PrqSdDVMpdkZnxveg";
// Google Analytics 4 評估 ID（若有 ID 請替換成自己的 G-XXXXXXXXXX，留空 "" 則不載入 GA）
const GA_ID = "G-HF9BLBHBL4";
// 回報表單（跟 app.js 的 REPORT.form 同一份）：3D 場館頁的座位心得投稿也走這裡
const REPORT_FORM = "https://docs.google.com/forms/d/e/1FAIpQLSd7f7-x0jHfDrObA4cD7D6HiAyZ2CN2BOiP1gTIffZYKW3XPg/viewform";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const out = path.resolve(process.argv[2] || path.join(root, "dist"));
const read = f => fs.readFileSync(path.join(root, f), "utf8");
const require = createRequire(import.meta.url);

// ── 載入資料與共用模組 ──
const renderModPath = path.join(root, "shared/render.js");
if (!fs.existsSync(renderModPath)) throw new Error("build.mjs 找不到共用模組：shared/render.js");
const {
  ACT_MAP, PENC, PEN_ORDER, TIER_LABEL, esc, fmt, isoDuration, isNote, isOffbeat,
  penOf: sharedPenOf, penDots: sharedPenDots, previewBtn, jaStaticHTML, songCueHighlights,
  relatedOf: sharedRelatedOf, songInlineSummary: sharedSongInlineSummary,
  lineAct, paperTip, paperActsHTML, alertArt
} = require(renderModPath);

const LYRICS = require(path.join(root, "song-lyrics.js"));
const LYRICS_LIVE = require(path.join(root, "song-lyrics-live.js"));
const { SONGS, UT, PEN, BEAT = {}, CLIMAX = {}, SERIES, PRACTICE = {} } = require(path.join(root, "songs.js"));
// Apple Music 30 秒試聽（scripts/apple-previews.mjs 產生）：底部試聽條用，沒有這個檔就不放試聽鍵
const APPLE = fs.existsSync(path.join(root, "apple-previews.js")) ? require(path.join(root, "apple-previews.js")) : null;
const { TOURS = [] } = fs.existsSync(path.join(root, "tours.js")) ? require(path.join(root, "tours.js")) : {};
// 演唱會新手攻略＆全曲手燈顏色總表（guide/）的三語文案；歌單與顏色由下面從 SONGS 算
const { GUIDE } = require(path.join(root, "guide-data.js"));
const I18N = require(path.join(root, "i18n.js"));
// 羅馬拼音：GitHub Actions 建置前用 tools/romaji/romaji.mjs 產生；沒有的話英文版歌詞下面就不放
const ROMAJI = fs.existsSync(path.join(root, "song-romaji.json")) ? JSON.parse(read("song-romaji.json")) : {};

const VENUE = require(path.join(root, "shared/venue.js"));
const VENUE_COPY = require(path.join(root, "shared/venue-copy.js"));
const jsIn = dir => (fs.existsSync(path.join(root, dir)) ? fs.readdirSync(path.join(root, dir)).filter(f => f.endsWith(".js")).sort().map(f => `${dir}/${f}`) : []);
const VENUE_SRC = jsIn("venues"), PROD_SRC = jsIn("productions");
const VENUES = VENUE_SRC.map(f => require(path.join(root, f)));
const PRODUCTIONS = Object.fromEntries(PROD_SRC.map(f => require(path.join(root, f))).map(p => [p.id, p]));

const { makeT, missing } = createTranslator(I18N);
const relatedOf = (s, T) => sharedRelatedOf(s, SONGS, SERIES, T);
const songInlineSummary = (s, code, pen, tips, lines, T) => sharedSongInlineSummary(s, code, pen, tips, lines, T, namePart);
const penOf = (s, T = makeT("zh")) => sharedPenOf(s, PEN, T);

// ── 統整歌曲資料結構（與 app.js 邏輯完全一致） ──
SONGS.forEach(s => {
  if (s.sug || (!s.free && (!s.tips || !s.tips.length))) s.hold = true;
  if (s.hold) { s.acts = []; s.tips = []; }
  s.ut = UT[s.id] ? `https://www.uta-net.com/song/${UT[s.id]}/` : `https://www.uta-net.com/artist/29298/`;
  s.acts = s.acts || [];
  s.tips = s.tips || [];
  s.dur = s.len ? s.len.split(":").reduce((a, b) => a * 60 + +b, 0) : 0;
});
SONGS.sort((a, b) => a.date.localeCompare(b.date)).forEach((s, i) => (s.no = i + 1));

// 只有已確認「有實際應援動作」且非未發行預留曲的歌才納入索引與 sitemap；
// - 中文（zh）：所有已確認有應援的歌（!hold && !upcoming && !free），排除 21 首「自由搖（無固定應援）」薄頁
// - 英／日文（en／ja）：僅索引具備人工撰寫三語實戰攻略（STARTER_GUIDE_NOTES）的 9 首主打必練曲，
//   其餘英／日文歌曲頁維持站內可看並標 noindex, follow，避免跨語系重複歌詞頁稀釋全站索引品質（GSC 2026-12-28 收斂）
const isIndexable = (s, lang = "zh") => {
  if (!s || s.hold || s.upcoming || s.free || s.orig) return false;
  if (lang === "zh") return true;
  return Object.hasOwn(STARTER_GUIDE_NOTES, s.id);
};
const indexableSongsOf = lang => SONGS.filter(s => isIndexable(s, lang));
const INDEXABLE_SONGS = indexableSongsOf("zh");
// 3D 場館頁可索引判定：僅索引中文版的正式巡演場館（非 demo 示意場館）；
// 示意場館與英／日文單館頁維持站內可瀏覽但標 noindex, follow，入口列表 /venue/、/en/venue/、/jp/venue/ 維持三語索引
const isVenueIndexable = (setup, lang = "zh") => Boolean(setup) && !setup.demo && lang === "zh";
const SONG_BY_ID = new Map(SONGS.map(s => [s.id, s]));
const TOUR_BY_ID = new Map(TOURS.map(t => [t.id, t]));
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

const LIVE_ALL_CNT = SONGS.filter(hasLive).length;
const LIVE_VID_CNT = SONGS.filter(hasLiveVideo).length;
const LIVE_AUD_CNT = SONGS.filter(hasLiveAudio).length;

// ── 歌詞與羅馬拼音預先索引（避免三語迴圈重複線性掃描） ──
const LYRICS_BY_ID = new Map(LYRICS.map(x => [x.id, x]));
const withRo = (id, lines) => {
  const roMap = ROMAJI[id];
  if (!roMap) return lines;
  return lines.map(l => (l.jp && roMap[l.jp] ? { ...l, ro: roMap[l.jp] } : l));
};
const {
  LYRICS_WITH_RO, lyFiles, lyIndex, mvHashes, liveHashes, karaokeHashes, karaokeFiles, lyricsBundles, LYV
} = buildLyricsAndKaraokeAssets({ root, SONGS, LYRICS_LIVE, LYRICS_BY_ID, withRo });

// ── 版本號、更新日與外部設定 ──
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

const changelog = read("CHANGELOG.md");
const VERSION = (changelog.match(/^## (v\d+\.\d+\.\d+)/m) || [])[1];
if (!VERSION) throw new Error("CHANGELOG.md 找不到版本標題（## vX.Y.Z）");
const UPDATED = (changelog.match(/^## v\d+\.\d+\.\d+ — (\d{4}-\d{2}-\d{2})/m) || [])[1] || new Date().toISOString().slice(0, 10);

const SONG_DATES = songLastmod(root, SONGS.map(s => s.id));
if (!SONG_DATES) console.warn("拿不到 git 歷史（淺層 clone？），歌曲頁的 lastmod 改用網站更新日 " + UPDATED);
const songUpdated = id => {
  const base = (SONG_DATES && SONG_DATES[id]) || UPDATED;
  return STARTER_GUIDE_NOTES[id] && STARTER_GUIDE_UPDATED > base ? STARTER_GUIDE_UPDATED : base;
};
const songsUpdatedOf = lang => indexableSongsOf(lang).map(s => songUpdated(s.id)).filter(Boolean).sort().pop() || UPDATED;
const guideUpdatedOf = lang => [GUIDE.updated, songsUpdatedOf(lang)].filter(Boolean).sort().pop() || UPDATED;
const ACTIVE_TOUR_UPDATED = TOURS.filter(t => t.active).map(t => t.updated).filter(Boolean).sort().pop();
const homeUpdatedOf = lang => [guideUpdatedOf(lang), ACTIVE_TOUR_UPDATED, VENUE_LIST_UPDATED].filter(Boolean).sort().pop() || UPDATED;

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

// ── 打包 CSS / JS / 影片色彩 / OG / 場館幾何 / 執行期 i18n ──
const { esbuild, minifyJs, minifyCss } = await createEsbuild(root);
const assets = await bundleAssets({ root, SITE, read, minifyJs, minifyCss, VENUE_SRC, PROD_SRC, require });
const { vcFiles, VCV } = loadVideoColors(root);
const venueOg = createVenueOg(root, SITE);
const venueCtx = createVenueContext({ VENUE, VENUES, PRODUCTIONS, TOURS, UPDATED, esc });
const { VENUE_BY_ID, venueTour, VENUE_PAGES, VENUE_LIST_UPDATED, HAS_VENUE_LIST, cachedSeats, venueMapSvg } = venueCtx;
const VENUE_SETUP_BY_ID = new Map(VENUE_PAGES.map(x => [x.v.id, x]));
const venueSongsFiles = {};

const { isRuntimeKey } = buildRuntimeKeySet({ read, SONGS, SERIES, LYRICS, LYRICS_LIVE, TIER_LABEL, PENC, ACT_MAP, isNote });
const i18nFiles = await buildI18nFiles({ I18N, isRuntimeKey, minifyJs });

// ── 準備 index.html 基底模板 ──
let src = read("index.html");
src = mustReplace(src, /<span class="build">[^<]*<\/span>/, () => `<span class="build">${VERSION} · <time datetime="${UPDATED}">${UPDATED}</time></span>`, "index.html span.build");
src = mustReplace(src, "songs.js?v=dev", () => `songs.js?v=${hash(assets.songsOut)}`, "index.html songs.js?v=dev");
src = mustReplace(
  src,
  /<!--\s*build:app-scripts:start\s*-->[\s\S]*?<!--\s*build:app-scripts:end\s*-->/,
  () => `<script defer src="app.js?v=${hash(assets.appOut)}"></script>`,
  "index.html build:app-scripts"
);

// 歌曲頁的「沉浸」：到沉浸導覽的場館裡看這首（取代原本的沉浸模式）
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
src = mustReplace(src, '<html lang="zh-Hant-TW">', `<html lang="zh-Hant-TW" data-lyrics="${LYV}" data-karaoke="${assets.KARAOKE_V}"${assets.VENUE_PRE ? ` data-venue-pre="${assets.VENUE_PRE}"` : ""}>`, 'index.html <html lang="zh-Hant-TW">');

const page = createPageRenderer({
  SITE, OG_IMG: assets.OG_IMG, gaScript, TOURS, HAS_VENUE_LIST, SONG_BY_ID, isIndexable, VENUE_SETUP_BY_ID, isVenueIndexable, thumbSrc, esc, json
});

// ── 清空輸出資料夾並開始產生三語靜態頁 ──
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

function renderLang(L) {
  const T = makeT(L.code);
  const up = L.dir ? "../" : "";
  const home = SITE + L.dir;
  const GC = GUIDE.copy[L.code];
  const arrowIco = `<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M9.5 6l6 6-6 6"/></svg>`;
  const tourInlineScript = `<script defer src="${up}page-ui.js?v=${assets.PAGE_UI_V}"></script>`;

  // 頁尾「網站」那組在歌曲練習後面加 3D 場館（有列表頁才有）和攻略頁連結，順序跟頂欄一樣
  const tpl = mustReplace(
    langTemplate(src, L, T, {
      I18N, SHARE_CARD_V: assets.SHARE_CARD_V, i18nFiles, esc
    }),
    "<!-- build:foot-pages -->",
    () => `${HAS_VENUE_LIST ? `<a href="venue/">${esc((NAV_COPY[L.code] || NAV_COPY.zh).venue)}</a>\n            ` : ""}<a href="guide/">${esc(GC.linkFoot)}</a>`,
    "footer pages"
  );

  const helpers = createSongHelpers({ L, T, ACT_MAP, PEN, PENC, APPLE, esc, sharedPenOf, sharedPenDots, previewBtn });

  const homeHtml = renderHomeAndSongsPages({
    L, T, tpl, up, home, GC, arrowIco, helpers,
    SITE, THREADS, INSTAGRAM, GSC_VERIFY, UPDATED, homeUpdatedOf, songsUpdatedOf, ADO,
    SONGS, SONG_BY_ID, TOURS, PEN, PENC, PEN_ORDER, ACT_MAP,
    FREQ_1, FREQ_2, FREQ_3, STARTERS, FREQ_ALL_CNT, LATEST,
    LIVE_ALL_CNT, LIVE_VID_CNT, LIVE_AUD_CNT,
    VENUES, PRODUCTIONS, VENUE_COPY, venueTour, venueMapSvg,
    RULE_ART, alertArt, esc, paperTip, paperActsHTML,
    isIndexable, indexableSongsOf, page, setRouteCss: assets.setRouteCss,
    SONGS_EXTRA_V: assets.SONGS_EXTRA_V, PIP_V: assets.PIP_V, PENLIGHT_V: assets.PENLIGHT_V, write
  });

  renderSongPages({
    L, T, tpl, up, home, urls, helpers,
    SITE, THREADS, INSTAGRAM, OG_IMG: assets.OG_IMG, ADO,
    SONGS, LYRICS_BY_ID, LYRICS_WITH_RO, mvHashes, RESEARCH_BY_ID,
    ACT_MAP, esc, fmt, isoDuration, isNote, isOffbeat, jaStaticHTML, lineAct,
    songCueHighlights, relatedOf, songInlineSummary, penOf, songUpdated, isIndexable,
    page, setRouteCss: assets.setRouteCss, PIP_V: assets.PIP_V, PENLIGHT_V: assets.PENLIGHT_V, write
  });

  const homeCdHtml = renderTourPages({
    L, T, tpl, up, home, urls, GC, helpers, tourInlineScript,
    SITE, THREADS, INSTAGRAM, OG_IMG: assets.OG_IMG, UPDATED, ADO,
    SONGS, SONG_BY_ID, TOURS, PEN, VENUES, PRODUCTIONS, VENUE_COPY,
    alertArt, venueOg, venueMapSvg, esc, sharedPenOf, isIndexable,
    page, setRouteCss: assets.setRouteCss, write
  });

  finalizeHomePage({ homeHtml, homeCdHtml, L, up, setRouteCss: assets.setRouteCss, HOME_EXTRA_V: assets.HOME_EXTRA_V, write });

  renderVenuePages({
    root, L, T, tpl, up, home, urls,
    SITE, UPDATED, REPORT_FORM,
    SONGS, SONG_BY_ID, LYRICS_BY_ID, lyIndex, mvHashes, liveHashes, BEAT, CLIMAX,
    VENUE, VENUE_COPY, VENUE_PAGES, cachedSeats, venueMapSvg, venueOg, isVenueIndexable,
    VENUE3DV: assets.VENUE3DV, VENUE_APP_V: assets.VENUE_APP_V, SHARE_CARD_V: assets.SHARE_CARD_V, PENLIGHT_V: assets.PENLIGHT_V, VCV,
    venueDataFiles: assets.venueDataFiles, prodDataFiles: assets.prodDataFiles, venueSongsFiles,
    esc, penOf, page, setRouteCss: assets.setRouteCss, write
  });

  renderVenueListPage({
    L, T, tpl, up, home, urls, tourInlineScript,
    VENUE, VENUE_COPY, VENUE_PAGES, VENUE_LIST_UPDATED, venueMapSvg,
    esc, page, setRouteCss: assets.setRouteCss, write
  });

  renderGuidePage({
    L, T, tpl, up, home, urls, GC, helpers, tourInlineScript,
    SITE, THREADS, INSTAGRAM, ADO,
    SONGS, SONG_BY_ID, TOURS, PRACTICE, PENC, PEN_ORDER,
    alertArt, esc, penOf, indexableSongsOf, guideUpdatedOf,
    page, setRouteCss: assets.setRouteCss, write
  });

  renderManifest(L, T, rootManifest, write);
}

LANGS.forEach(renderLang);
for (const [code, text] of Object.entries(i18nFiles)) write(`i18n/${code}.js`, text);

writeSitemapAnd404({
  SITE, UPDATED, urls, SONG_BY_ID, TOUR_BY_ID, VENUE_BY_ID, VENUE_SETUP_BY_ID, VENUE_LIST_UPDATED,
  songUpdated, guideUpdatedOf, songsUpdatedOf, homeUpdatedOf, isIndexable, isVenueIndexable, write
});
write("llms.txt", generateLlmsTxt({ SITE, SONGS, GUIDE, TOURS, ACT_MAP, penOf }));
write("llms-full.txt", generateLlmsFullTxt({ SITE, SONGS, LYRICS_BY_ID, ACT_MAP, fmt, penOf }));

emitStaticAndSw({
  root, out, write, read, LANGS, TOURS,
  CSS_OUT: assets.CSS_OUT, CSS_V: assets.CSS_V,
  songsOut: assets.songsOut, appOut: assets.appOut,
  songsExtraOut: assets.songsExtraOut, homeExtraOut: assets.homeExtraOut,
  pipOut: assets.pipOut, penlightOut: assets.penlightOut,
  karaokeSrcOut: assets.karaokeSrcOut,
  pageUiOut: assets.pageUiOut, venueAppOut: assets.venueAppOut, shareCardOut: assets.shareCardOut,
  venueDataFiles: assets.venueDataFiles, prodDataFiles: assets.prodDataFiles,
  venueSongsFiles, lyFiles, karaokeFiles, vcFiles, i18nFiles,
  SONGS_EXTRA_V: assets.SONGS_EXTRA_V, HOME_EXTRA_V: assets.HOME_EXTRA_V,
  PIP_V: assets.PIP_V, PENLIGHT_V: assets.PENLIGHT_V,
  KARAOKE_V: assets.KARAOKE_V, PAGE_UI_V: assets.PAGE_UI_V, SHARE_CARD_V: assets.SHARE_CARD_V,
  lyricsBundles, LYV
});

const kCount = Object.keys(karaokeHashes).length;
console.log(`輸出到 ${out}：中文、英文（en/）、日文（ja/）各首頁＋${SONGS.length} 首歌頁（${INDEXABLE_SONGS.length} 首納入索引與 sitemap，${SONGS.length - INDEXABLE_SONGS.length} 首標記 noindex）＋${TOURS.length} 個巡演專頁＋新手攻略＆手燈色票牆（guide/）、${Object.keys(lyIndex).length} 首歌詞檔${kCount ? `、${kCount} 首卡拉OK快取` : ""}${Object.keys(ROMAJI).length ? `（${Object.keys(ROMAJI).length} 首有羅馬拼音）` : "（沒有 song-romaji.json，英文版不放羅馬拼音）"}${esbuild ? "（已啟用 esbuild 壓縮）" : ""}、sitemap.xml、robots.txt、llms.txt、llms-full.txt、404.html`);
for (const code of ["en", "ja"]) {
  if (missing[code].size) console.log(`⚠ ${code} 還沒翻譯 ${missing[code].size} 句（畫面先顯示中文）：${[...missing[code]].slice(0, 8).join("｜")}${missing[code].size > 8 ? "…" : ""}`);
}
if (process.env.I18N_MISSING) fs.writeFileSync(process.env.I18N_MISSING, JSON.stringify(Object.fromEntries(Object.entries(missing).map(([k, v]) => [k, [...v]])), null, 1));
