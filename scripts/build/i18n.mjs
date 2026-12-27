// 多語系建置：執行期字典精簡、HTML 模板翻譯、導覽列、hreflang、頁面包裝與多語 manifest
import { FRONTEND_SCRIPTS, HOME_EXTRA_SCRIPTS, PAGE_UI_SCRIPTS, SONGS_EXTRA_SCRIPTS, hash, mustReplace } from "./assets.mjs";

// 語言：dir 是網址前綴；hreflang 給搜尋引擎分辨語言；網址用 jp/，語言代碼照標準寫 ja
export const LANGS = [
  { code: "zh", dir: "", html: "zh-Hant-TW", hreflang: "zh-Hant", og: "zh_TW", name: "Ado 應援指南" },
  { code: "en", dir: "en/", html: "en", hreflang: "en", og: "en_US", name: "Ado Fan Chant Guide" },
  { code: "ja", dir: "jp/", html: "ja", hreflang: "ja", og: "ja_JP", name: "Ado 応援ガイド" }
];

export const htmlLang = L => L.html;
export const hreflang = L => L.hreflang;

export const NAV_COPY = {
  zh: { label: "站內導覽", open: "開啟站內導覽", settings: "外觀、語言與手燈程式", home: "首頁", songs: "歌曲練習", guide: "新手須知", tour: "2027 巡迴", venue: "沉浸導覽" },
  en: { label: "Site navigation", open: "Open site navigation", settings: "Theme, language and penlight app", home: "Home", songs: "Songs", guide: "Guide", tour: "2027 Tour", venue: "Immersive View" },
  ja: { label: "サイト内ナビ", open: "サイト内ナビを開く", settings: "表示・言語・ペンライトアプリ", home: "トップ", songs: "曲で練習", guide: "初心者ガイド", tour: "2027ツアー", venue: "没入ビュー" }
};

export const MANIFEST_COPY = {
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

// 首頁模板（index.html）的 #home 裡有三種頁面的區塊：首頁 /、歌曲練習 songs/、歌曲頁 song/<id>/ 各自剝掉用不到的。
// 每塊以那段的中文註解開頭、六格縮排的 </section> 結尾（裡面巢狀的 section 縮排更深，不會誤配）
export const SECTION_RE = {
  hero: /[ \t]*<!-- 主視覺：[\s\S]*?\n {6}<\/section>\n+/,
  homeLinks: /[ \t]*<!-- 首頁入口卡[\s\S]*?<section class="home-links" id="homeLinks"[^>]*><\/section>\n+/,
  homeNotes: /[ \t]*<!-- 新手須知重點[\s\S]*?<section class="home-notes" id="homeNotes"[^>]*><\/section>\n+/,
  songsHero: /[ \t]*<!-- 歌曲練習頁主視覺[\s\S]*?\n {6}<\/section>\n+/,
  latest: /[ \t]*<!-- 最近幾首：[\s\S]*?\n {6}<\/section>\n+/,
  songs: /[ \t]*<!-- 全部歌曲：[\s\S]*?\n {6}<\/section>\n+/,
  faq: /[ \t]*<!-- 常見問題 -->[\s\S]*?\n {6}<\/section>\n+/
};

export const stripSections = (html, keys, label) => keys.reduce((h, k) => mustReplace(h, SECTION_RE[k], "", `${label} strip #${k}`), html);

// <html data-page>：app.js 靠它分首頁（home）和歌曲練習頁（songs）
export const markPage = (html, kind) => mustReplace(html, /<html lang="([^"]+)" /, (m, lang) => `<html lang="${lang}" data-page="${kind}" `, `page data-page=${kind}`);

// 翻譯：查不到的字記下來，建置最後列出來（畫面會先顯示中文）
export function createTranslator(I18N) {
  const missing = { en: new Set(), ja: new Set() };
  const makeT = code => (src, ...args) => {
    let v = src;
    if (code !== "zh") {
      const d = (I18N[code] || {})[src];
      if (d === undefined) missing[code].add(src); else v = d;
    }
    return v.replace(/\{(\d+)\}/g, (_, i) => args[i]);
  };
  return { makeT, missing };
}

const decodeJsStr = lit => {
  try {
    return lit[0] === "'"
      ? JSON.parse(`"${lit.slice(1, -1).replace(/\\'/g, "'").replace(/(?<!\\)"/g, '\\"')}"`)
      : JSON.parse(lit);
  } catch { return lit.slice(1, -1); }
};
const JS_STR_RE = `"(?:\\\\.|[^"\\\\])*"|'(?:\\\\.|[^'\\\\])*'`;

// 每種語言的字典另存一個小檔，英文版只載英文、日文版只載日文；只保留執行期（app.js、共用模組、page-ui 腳本與歌曲／歌詞資料）會用到的 key
// 以精確語法抽取 FRONTEND_SCRIPTS + PAGE_UI_SCRIPTS + share-card.js + karaoke-sources.js 內所有 T(key)、tLabel(key)、t(key)、三元式字串與常數表字串，
// 取代全檔 O(K·N) .includes() 掃描
export function buildRuntimeKeySet({ read, SONGS, SERIES, LYRICS, LYRICS_LIVE, TIER_LABEL, PENC, ACT_MAP, isNote }) {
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
    for (const lv of (s.lives || [])) if (lv && lv.concert) runtimeKeySet.add(lv.concert);
    if (s.liveVideo && s.liveVideo.concert) runtimeKeySet.add(s.liveVideo.concert);
  }
  for (const g of (SERIES || [])) runtimeKeySet.add(g.name);
  for (const b of [...LYRICS, ...LYRICS_LIVE]) {
    for (const l of (b.lyrics || [])) {
      if (l.call) runtimeKeySet.add(l.call);
      const jp = (l.jp || "").trim();
      if (isNote(jp)) runtimeKeySet.add(jp);
    }
  }

  const allScriptPaths = [...new Set([
    ...FRONTEND_SCRIPTS,
    ...SONGS_EXTRA_SCRIPTS,
    ...HOME_EXTRA_SCRIPTS,
    ...PAGE_UI_SCRIPTS,
    "js/pip.js",
    "js/penlight.js",
    "js/share-card.js",
    "karaoke-sources.js"
  ])];
  const fileContents = new Map(allScriptPaths.map(f => [f, read(f)]));
  const scanCode = [...fileContents.values()].join("\n;\n");
  const karaokeSrc = fileContents.get("karaoke-sources.js") || "";

  for (const m of scanCode.matchAll(new RegExp(`\\b(?:T|tLabel)\\s*\\(\\s*(${JS_STR_RE})`, "g"))) {
    runtimeKeySet.add(decodeJsStr(m[1]));
  }
  for (const m of scanCode.matchAll(new RegExp(`\\b(?:T|tLabel)\\s*\\([^()\\n]*\\?\\s*(${JS_STR_RE})\\s*:\\s*(${JS_STR_RE})`, "g"))) {
    runtimeKeySet.add(decodeJsStr(m[1]));
    runtimeKeySet.add(decodeJsStr(m[2]));
  }
  const tScanFiles = allScriptPaths.filter(f => f === "shared/render.js" || f.startsWith("js/"));
  for (const f of tScanFiles) {
    const modSrc = fileContents.get(f) || "";
    for (const m of modSrc.matchAll(new RegExp(`\\bt\\s*\\(\\s*(${JS_STR_RE})`, "g"))) runtimeKeySet.add(decodeJsStr(m[1]));
    for (const m of modSrc.matchAll(new RegExp(`\\bt\\s*\\([^()\\n]*\\?\\s*(${JS_STR_RE})\\s*:\\s*(${JS_STR_RE})`, "g"))) {
      runtimeKeySet.add(decodeJsStr(m[1]));
      runtimeKeySet.add(decodeJsStr(m[2]));
    }
  }
  for (const m of scanCode.matchAll(/\b(?:FILTER_LABEL|SORT_NAME)\s*=\s*\{([\s\S]*?)\}/g)) {
    for (const sm of m[1].matchAll(new RegExp(JS_STR_RE, "g"))) runtimeKeySet.add(decodeJsStr(sm[0]));
  }
  for (const m of karaokeSrc.matchAll(new RegExp(`\\b(?:PROVIDER_KEY_\\w+\\s*=|source\\s*:)\\s*(${JS_STR_RE})`, "g"))) {
    runtimeKeySet.add(decodeJsStr(m[1]));
  }

  const isRuntimeKey = k => runtimeKeySet.has(k);
  return { runtimeKeySet, isRuntimeKey };
}

export async function buildI18nFiles({ I18N, isRuntimeKey, minifyJs }) {
  return Object.fromEntries(await Promise.all(
    ["en", "ja"].map(async code => {
      const dict = I18N[code] || {};
      const pruned = Object.fromEntries(Object.entries(dict).filter(([k]) => isRuntimeKey(k)));
      return [code, await minifyJs(`window.ADO_I18N = ${JSON.stringify({ [code]: pruned })};\n`)];
    })
  ));
}

// ── 版型翻譯：把 index.html 裡的中文換成目前語言（歌曲內容是之後才填進去的，不會被換到） ──
// 1. 字典裡含 HTML 的 key（一句話中間夾著標籤，例如「從<span>〈唱〉</span>開始練」）整段換
// 2. 標籤之間的文字、aria-label／title／placeholder／alt／content 屬性逐一查字典
const hasCJK = t => /[぀-ヿ一-鿿]/.test(t);
export function translateTemplate(html, L, T, { I18N, esc }) {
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

export function renderBarNav(L, rest, { TOURS, HAS_VENUE_LIST, esc }) {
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

export function langTemplate(src, L, T, { I18N, SHARE_CARD_V, i18nFiles, esc }) {
  const up = L.dir ? "../" : "";
  const preSrc = mustReplace(src, /<!--\s*build:nav:start\s*-->[\s\S]*?<!--\s*build:nav:end\s*-->/, "<!-- build:nav -->", "src build:nav");
  let html = translateTemplate(preSrc, L, T, { I18N, esc });
  html = mustReplace(
    html,
    /[ \t]*<!--\s*fonts:tw:start\s*-->\r?\n?([\s\S]*?)[ \t]*<!--\s*fonts:tw:end\s*-->\r?\n?/,
    (_, inner) => (L.code === "zh" ? inner : ""),
    "langTemplate fonts:tw"
  );
  html = mustReplace(html, '<html lang="zh-Hant-TW" ', `<html lang="${htmlLang(L)}" data-lang="${L.code}"${up ? ` data-root="${up}"` : ""} data-share-card="${up}share-card.js?v=${SHARE_CARD_V}" `, "langTemplate <html");
  html = mustReplace(html, "<!-- build:i18n -->", L.code === "zh" ? "" : `<script defer src="${up}i18n/${L.code}.js?v=${hash(i18nFiles[L.code])}"></script>`, "langTemplate build:i18n");
  // 頂欄的站名：英文用短名，手機上放得下
  const SHORT = { en: "Ado Chant Guide" };
  // 右上角的設定鈕（外觀、語言、手燈程式）：漢堡現在是站內導覽，這顆的名字講清楚裡面有什麼
  html = mustReplace(html, /(id="barMenuBtn" aria-label=")[^"]*(")/, (m, a, b) => `${a}${esc((NAV_COPY[L.code] || NAV_COPY.zh).settings)}${b}`, "langTemplate barMenuBtn");
  if (SHORT[L.code]) {
    html = mustReplace(html, /(<span class="mark-name">)[^<]*(<\/span>)/, (m, a, b) => `${a}${SHORT[L.code]}${b}`, "langTemplate mark-name");
    html = mustReplace(html, /(<a class="mark" href="\.\/" aria-label=")[^"]*(")/, (m, a, b) => `${a}${esc(`${SHORT[L.code]} ${(NAV_COPY[L.code] || NAV_COPY.zh).home}`)}${b}`, "langTemplate mark aria-label");
  }
  if (up) html = html.replace(/(\s(?:href|src)=")((?:favicon\.ico|assets\/|style\.css|songs\.js|karaoke-sources\.js|app\.js|songs-extra\.js|home-extra\.js|page-ui\.js)[^"]*")/g, `$1${up}$2`);
  return html;
}

// hreflang：只列出可索引的語言版本（noindex 頁不輸出 hreflang；只剩單一可索引語言也不輸出；中文可索引時才附 x-default）
export function indexableLangsForRest(rest, { SONG_BY_ID, isIndexable, VENUE_SETUP_BY_ID, isVenueIndexable }) {
  const m = /^song\/([^/]+)\/$/.exec(rest);
  if (m) {
    const s = SONG_BY_ID.get(m[1]);
    return LANGS.filter(x => isIndexable(s, x.code));
  }
  const vm = /^venue\/([^/]+)\/$/.exec(rest);
  if (vm && VENUE_SETUP_BY_ID && isVenueIndexable) {
    const setup = VENUE_SETUP_BY_ID.get(vm[1]);
    return LANGS.filter(x => isVenueIndexable(setup, x.code));
  }
  return LANGS;
}

export function altLinks(rest, selfIndexable, { SITE, SONG_BY_ID, isIndexable, VENUE_SETUP_BY_ID, isVenueIndexable }) {
  if (!selfIndexable) return "";
  const langs = indexableLangsForRest(rest, { SONG_BY_ID, isIndexable, VENUE_SETUP_BY_ID, isVenueIndexable });
  if (langs.length < 2) return "";
  const links = langs.map(x => `<link rel="alternate" hreflang="${hreflang(x)}" href="${SITE}${x.dir}${rest}">`);
  if (langs.some(x => x.code === "zh")) links.push(`<link rel="alternate" hreflang="x-default" href="${SITE}${rest}">`);
  return links.join("\n");
}

// 語言切換的連結：這一頁的三種語言版本（相對於這個語言的根目錄）
export function langLinks(html, L, rest) {
  return html.replace(/<a ([^>]*)data-lang-link="(\w+)"([^>]*) href="[^"]*"([^>]*)>/g, (m, a, code, b, c) => {
    const here = code === L.code, x = LANGS.find(y => y.code === code);
    const href = (here ? "" : (L.dir ? "../" : "") + x.dir) + rest || "./";
    let attrs = `${a}data-lang-link="${code}"${b} href="${href}"${c}`;
    if (/aria-checked=/.test(attrs)) attrs = attrs.replace(/aria-checked="[^"]*"/, `aria-checked="${here}"`);
    else attrs = attrs.replace(/\s*aria-current="[^"]*"/, "") + (here ? ' aria-current="true"' : "");
    return `<a ${attrs}>`;
  });
}

export function createPageRenderer({ SITE, OG_IMG, gaScript, TOURS, HAS_VENUE_LIST, SONG_BY_ID, isIndexable, VENUE_SETUP_BY_ID, isVenueIndexable, thumbSrc, esc, json }) {
  return function page(tpl, L, T, { rest, title, desc, ld, base, song, robots, og, extra = "" }) {
    const url = SITE + L.dir + rest;
    // og：頁面自己的預覽圖 { img, alt }（1200×630），例如 3D 場館頁
    const ogImg = og ? og.img : song && thumbSrc(song, true) ? thumbSrc(song, true) : OG_IMG;
    const ogW = !og && song && thumbSrc(song, true) ? (song.yt ? 480 : 360) : 1200;
    const ogH = !og && song && thumbSrc(song, true) ? (song.yt ? 360 : 270) : 630;
    const ogAlt = og ? og.alt : song ? title : T("Ado 應援指南：看 MV，跟著同步歌詞先把應援練熟");
    const selfIndexable = !robots || !/noindex/i.test(robots);
    const seoBlock = [
      `<link rel="canonical" href="${url}">`,
      altLinks(rest, selfIndexable, { SITE, SONG_BY_ID, isIndexable, VENUE_SETUP_BY_ID, isVenueIndexable }),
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
    html = mustReplace(html, "<!-- build:nav -->", () => renderBarNav(L, rest, { TOURS, HAS_VENUE_LIST, esc }), "page build:nav");
    if (base) html = mustReplace(html, '<meta charset="utf-8">', `<meta charset="utf-8">\n<base href="${base}">`, "page <meta charset>");
    if (song) html = mustReplace(html, /<html lang="([^"]+)" /, (m, lang) => `<html lang="${lang}" data-song="${song.id}" `, "page data-song");
    return langLinks(html, L, rest);
  };
}

export function renderManifest(L, T, rootManifest, write) {
  if (L.code === "zh") return;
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
