// 靜態資源打包、CSS 路由拆檔、歌詞與卡拉OK雜湊、Service Worker 與檔案輸出
import fs from "node:fs";
import path from "node:path";
import { pathToFileURL } from "node:url";
import { createHash } from "node:crypto";

export const FRONTEND_SCRIPTS = [
  "shared/render.js",
  "js/setlist.js",
  "js/micro.js",
  "js/nav.js",
  "js/shell.js",
  "js/player.js",
  "js/coach.js",
  "app.js"
];

export const SONGS_EXTRA_SCRIPTS = [
  "js/paper.js",
  "apple-previews.js",
  "js/preview.js"
];

export const HOME_EXTRA_SCRIPTS = [
  "js/home-hero.js"
];

export const PAGE_UI_SCRIPTS = [
  "js/micro.js",
  "js/preview.js",
  "js/nav.js",
  "js/shell.js",
  "js/page-ui.js"
];

export const VENUE_APP_SCRIPTS = [
  "shared/venue.js",
  "shared/show.js",
  "js/coach.js",
  "js/venue-page.js"
];

export const ROUTE_CSS_NAMES = ["home", "songs", "song", "tour", "guide", "venue-list"];

export const hash = text => createHash("sha1").update(text).digest("hex").slice(0, 8);

export function mustReplace(str, target, repl, label) {
  const fn = typeof repl === "function" ? repl : () => repl;
  if (typeof target === "string") {
    if (!str.includes(target)) throw new Error(`build.mjs 找不到模板標記：${label || target}`);
    return str.replace(target, fn);
  }
  if (!target.test(str)) throw new Error(`build.mjs 找不到模板標記：${label || target}`);
  return str.replace(target, fn);
}

export async function createEsbuild(root) {
  const esbuildMod = await import("esbuild")
    .catch(() => import(pathToFileURL(path.join(root, "tools/stage3d/node_modules/esbuild/lib/main.js")).href))
    .catch(() => null);
  const esbuild = esbuildMod?.transform ? esbuildMod : esbuildMod?.default?.transform ? esbuildMod.default : null;
  const minifyJs = async code => (esbuild ? (await esbuild.transform(code, { loader: "js", minify: true, charset: "utf8", target: "es2020", legalComments: "none" })).code : code);
  const minifyCss = async code => (esbuild ? (await esbuild.transform(code, { loader: "css", minify: true })).code : code);
  return { esbuild, minifyJs, minifyCss };
}

// 遞迴展開 style.css 頂層的本機 @import url("..."); / @import "...";（供 splitCss() 拆分路由樣式前合併）
export function expandCssImports(cssText, baseDir, seen = new Set()) {
  const importRe = /^[ \t]*@import\s+(?:url\(\s*(['"]?)([^'")]+)\1\s*\)|(['"])([^'"]+)\3)\s*;[ \t]*$/gm;
  return cssText.replace(importRe, (match, _q1, urlHref, _q2, strHref) => {
    const href = (urlHref || strHref || "").trim();
    if (!href || /^(?:https?:|\/\/|data:)/i.test(href)) return match;
    const fullPath = path.resolve(baseDir, href);
    if (seen.has(fullPath)) throw new Error(`build.mjs：CSS 出現循環 @import：${fullPath}`);
    if (!fs.existsSync(fullPath)) throw new Error(`build.mjs：找不到 @import 樣式表：${href}（位於 ${baseDir}）`);
    const nextSeen = new Set(seen);
    nextSeen.add(fullPath);
    return expandCssImports(fs.readFileSync(fullPath, "utf8"), path.dirname(fullPath), nextSeen).replace(/\r?\n$/, "");
  });
}

// 依 style.css 的 /* route-css:start <routes> */ 與 /* venue-css:start */ 標記拆成各路由精簡樣式表
// 本機開發直接讀整份 style.css，正式建置則拆為 core.css ＋ 各頁路由 CSS 與獨立的 venue.css
export function splitCss(source) {
  const buckets = { core: [], venue: [], ...Object.fromEntries(ROUTE_CSS_NAMES.map(r => [r, []])) };
  let activeRoutes = null, inVenue = false, venueCount = 0;
  const lines = source.split("\n");
  for (let i = 0; i < lines.length; i++) {
    const line = lines[i], t = line.trim();
    const rs = t.match(/^\/\*\s*route-css:start\s+([a-z0-9,-]+)\s*\*\/$/);
    if (rs) {
      if (activeRoutes) throw new Error(`build.mjs：style.css 第 ${i + 1} 行出現巢狀 route-css:start`);
      activeRoutes = rs[1].split(",").map(s => s.trim());
      for (const r of activeRoutes) {
        if (r !== "venue" && !buckets[r]) throw new Error(`build.mjs：style.css 第 ${i + 1} 行未知路由標記 ${r}`);
      }
      continue;
    }
    if (/^\/\*\s*route-css:end\s*\*\/$/.test(t)) {
      if (!activeRoutes) throw new Error(`build.mjs：style.css 第 ${i + 1} 行出現未配對的 route-css:end`);
      activeRoutes = null;
      continue;
    }
    if (/^\/\*\s*venue-css:start\s*\*\/$/.test(t)) {
      if (inVenue) throw new Error(`build.mjs：style.css 第 ${i + 1} 行出現巢狀 venue-css:start`);
      inVenue = true;
      venueCount++;
      continue;
    }
    if (/^\/\*\s*venue-css:end\s*\*\/$/.test(t)) {
      if (!inVenue) throw new Error(`build.mjs：style.css 第 ${i + 1} 行出現未配對的 venue-css:end`);
      inVenue = false;
      continue;
    }
    if (inVenue) buckets.venue.push(line);
    if (!activeRoutes) buckets.core.push(line);
    else {
      for (const r of activeRoutes) {
        if (r === "venue") continue;
        buckets[r].push(line);
      }
    }
  }
  if (activeRoutes) throw new Error("build.mjs：style.css 有未關閉的 route-css:start");
  if (inVenue) throw new Error("build.mjs：style.css 有未關閉的 venue-css:start");
  if (venueCount < 6) throw new Error(`build.mjs：style.css 裡的 venue-css 標記不足（找到 ${venueCount} 段）`);
  return Object.fromEntries(Object.entries(buckets).map(([k, arr]) => [k, arr.join("\n")]));
}

// 3D 場館的分享預覽圖（scripts/venue-og.mjs 產生）：assets/venue-og/<場館>/<區小寫>.jpg、總覽是 index.jpg；沒有圖回傳 null
// 快取到 Map 避免同圖重複同步讀碟與雜湊（每個場館頁＋三語＋巡演頁都會查）
export function createVenueOg(root, SITE) {
  const VENUE_OG_CACHE = new Map();
  return (vid, name) => {
    const key = `${vid}/${name}`;
    if (VENUE_OG_CACHE.has(key)) return VENUE_OG_CACHE.get(key);
    const f = path.join(root, "assets/venue-og", vid, `${name}.jpg`);
    const res = fs.existsSync(f) ? `${SITE}assets/venue-og/${vid}/${name}.jpg?v=${hash(fs.readFileSync(f))}` : null;
    VENUE_OG_CACHE.set(key, res);
    return res;
  };
}

// 每首一個歌詞檔（沒有歌詞的歌也放一個空的，網頁就不會讀到 404）；index.json 記每首的應援數量（有動作、不是「安靜聽」的行數）
// 同時依語系打包 3 份精簡離線包（lyrics/offline-bundle-{zh,en,ja}.json），各語系只下載自己需要的欄位
// 靜態卡拉OK快取拆成每首一個小檔（karaoke/<id>.json）並與歌詞雜湊一併寫入 lyrics/hashes.json
function stripLineFields(lines, dropKeys) {
  return lines.map(l => {
    const out = {};
    for (const [k, v] of Object.entries(l)) {
      if (!dropKeys.includes(k)) out[k] = v;
    }
    return out;
  });
}

export function buildLyricsAndKaraokeAssets({ root, SONGS, LYRICS_LIVE, LYRICS_BY_ID, withRo }) {
  const LYRICS_WITH_RO = new Map();
  const lyFiles = {}, lyIndex = {}, mvHashes = {}, liveHashes = {};
  const bundleZh = {}, bundleEn = {}, bundleJa = {};
  const addBundleEntry = (key, baseObj, lines) => {
    bundleZh[key] = { ...baseObj, lyrics: stripLineFields(lines, ["ro"]) };
    bundleEn[key] = { ...baseObj, lyrics: stripLineFields(lines, ["tr"]) };
    bundleJa[key] = { ...baseObj, lyrics: stripLineFields(lines, ["tr", "ro"]) };
  };
  for (const s of SONGS) {
    const b = LYRICS_BY_ID.get(s.id), lines = withRo(s.id, (b && b.lyrics) || []);
    LYRICS_WITH_RO.set(s.id, lines);
    const baseObj = b || { id: s.id };
    const obj = { ...baseObj, lyrics: lines };
    const text = JSON.stringify(obj);
    lyFiles[`lyrics/${s.id}.json`] = text;
    addBundleEntry(`${s.id}.json`, baseObj, lines);
    mvHashes[s.id] = hash(text);
    if (lines.length) lyIndex[s.id] = lines.filter(l => (l.acts || []).some(a => a !== "listen")).length;
  }
  for (const b of LYRICS_LIVE) {
    const baseId = b.baseId || b.id.replace("-live", "");
    const lines = withRo(baseId, b.lyrics || []);
    const obj = { ...b, lyrics: lines };
    const text = JSON.stringify(obj);
    lyFiles[`lyrics-live/${baseId}.json`] = text;
    addBundleEntry(`${baseId}-live.json`, b, lines);
    liveHashes[baseId] = hash(text);
  }
  lyFiles["lyrics/index.json"] = JSON.stringify(lyIndex);
  lyFiles["lyrics/offline-bundle-zh.json"] = JSON.stringify(bundleZh);
  lyFiles["lyrics/offline-bundle-en.json"] = JSON.stringify(bundleEn);
  lyFiles["lyrics/offline-bundle-ja.json"] = JSON.stringify(bundleJa);
  const lyricsBundles = {
    zh: `lyrics/offline-bundle-zh.json?v=${hash(lyFiles["lyrics/offline-bundle-zh.json"])}`,
    en: `lyrics/offline-bundle-en.json?v=${hash(lyFiles["lyrics/offline-bundle-en.json"])}`,
    ja: `lyrics/offline-bundle-ja.json?v=${hash(lyFiles["lyrics/offline-bundle-ja.json"])}`
  };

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
  const LYV = hash(Object.values(lyFiles).join("\n") + "\n" + Object.values(karaokeFiles).join("\n"));

  return { LYRICS_WITH_RO, lyFiles, lyIndex, mvHashes, liveHashes, karaokeHashes, karaokeFiles, lyricsBundles, LYV };
}

// 影片離線色彩時間軸（video-colors/*.json）：預先讀取並計算雜湊 VCV 供場館頁與 Service Worker 快取
export function loadVideoColors(root) {
  const vcDir = path.join(root, "video-colors");
  const vcFiles = {};
  if (fs.existsSync(vcDir)) {
    for (const name of fs.readdirSync(vcDir).filter(f => f.endsWith(".json")).sort()) {
      vcFiles[name] = fs.readFileSync(path.join(vcDir, name), "utf8");
    }
  }
  const VCV = Object.keys(vcFiles).length ? hash(Object.entries(vcFiles).map(([k, v]) => `${k}\n${v}`).join("\n")) : "";
  return { vcFiles, VCV };
}

export async function bundleAssets({ root, SITE, read, minifyJs, minifyCss, VENUE_SRC, PROD_SRC, require }) {
  // 分享預覽圖加上內容雜湊，換圖後 LINE／Facebook／X 會重新抓，不會一直顯示舊圖
  const OG_IMG = `${SITE}assets/og.jpg?v=${hash(fs.readFileSync(path.join(root, "assets/og.jpg")))}`;

  const readScript = f => {
    const p = path.join(root, f);
    if (!fs.existsSync(p)) throw new Error(`build.mjs 找不到前端腳本：${f}`);
    return fs.readFileSync(p, "utf8");
  };
  const rawAppBundle = FRONTEND_SCRIPTS.map(readScript).join("\n;\n");
  const rawSongsExtraBundle = SONGS_EXTRA_SCRIPTS.map(readScript).join("\n;\n");
  const rawHomeExtraBundle = HOME_EXTRA_SCRIPTS.map(readScript).join("\n;\n");
  const rawPageUiBundle = PAGE_UI_SCRIPTS.map(readScript).join("\n;\n");
  const rawVenueAppBundle = VENUE_APP_SCRIPTS.map(readScript).join("\n;\n");

  const css = expandCssImports(read("style.css"), root);
  const songsText = read("songs.js");
  const karaokeSrc = read("karaoke-sources.js");
  const cssParts = splitCss(css);
  const CSS_KEYS = Object.keys(cssParts);

  const [
    cssMinEntries, songsOut, appOut, songsExtraOut, homeExtraOut, pipOut, penlightOut,
    karaokeSrcOut, pageUiOut, venueAppOut, shareCardOut, venueMinEntries, prodMinEntries
  ] = await Promise.all([
    Promise.all(CSS_KEYS.map(async k => [k, await minifyCss(cssParts[k])])),
    minifyJs(songsText),
    minifyJs(rawAppBundle),
    minifyJs(rawSongsExtraBundle),
    minifyJs(rawHomeExtraBundle),
    minifyJs(readScript("js/pip.js")),
    minifyJs(readScript("js/penlight.js")),
    minifyJs(karaokeSrc),
    // 巡演／新手須知／場館列表共用互動腳本（不載主站 app.js／songs.js），合併壓縮為單一可跨頁快取檔 page-ui.js
    minifyJs(rawPageUiBundle),
    // 場館頁共用邏輯抽成獨立快取檔（venue-app.js），跨場館切換直接命中快取；座位卡（share-card.js）按下才動態載入
    minifyJs(rawVenueAppBundle),
    minifyJs(read("js/share-card.js")),
    Promise.all(VENUE_SRC.map(async f => {
      const id = path.basename(f, ".js");
      const code = await minifyJs(`(window.__VENUE_INITS=window.__VENUE_INITS||[]).push(function(){${read(f)};window.__ADO_VENUE_DATA=window.ADO_VENUES&&window.ADO_VENUES[${JSON.stringify(id)}];});`);
      return [id, { code, v: hash(code) }];
    })),
    Promise.all(PROD_SRC.map(async f => {
      const id = require(path.join(root, f)).id;
      const code = await minifyJs(`(window.__VENUE_INITS=window.__VENUE_INITS||[]).push(function(){${read(f)};window.__ADO_PROD_DATA=window.ADO_PRODUCTIONS&&window.ADO_PRODUCTIONS[${JSON.stringify(id)}];});`);
      return [id, { code, v: hash(code) }];
    }))
  ]);

  const CSS_OUT = Object.fromEntries(cssMinEntries);
  const CSS_V = Object.fromEntries(Object.entries(CSS_OUT).map(([k, v]) => {
    if (!v.trim()) throw new Error(`build.mjs：拆出的樣式表 ${k}.css 為空`);
    return [k, hash(v)];
  }));
  const VENUE_CSS_V = CSS_V.venue;
  const SONGS_EXTRA_V = hash(songsExtraOut);
  const HOME_EXTRA_V = hash(homeExtraOut);
  const PIP_V = hash(pipOut);
  const PENLIGHT_V = hash(penlightOut);
  const PAGE_UI_V = hash(pageUiOut);
  const KARAOKE_V = hash(karaokeSrcOut);
  const VENUE_APP_V = hash(venueAppOut);
  const SHARE_CARD_V = hash(shareCardOut);
  const venue3dPath = path.join(root, "assets/venue3d.js");
  const VENUE3DV = fs.existsSync(venue3dPath) ? hash(fs.readFileSync(venue3dPath)) : "";
  const VENUE_PRE = [`venue.css?v=${VENUE_CSS_V}`, `venue-app.js?v=${VENUE_APP_V}`, VENUE3DV ? `assets/venue3d.js?v=${VENUE3DV}` : ""].filter(Boolean).join(",");
  const venueDataFiles = Object.fromEntries(venueMinEntries);
  const prodDataFiles = Object.fromEntries(prodMinEntries);

  const setRouteCss = (html, up, routes, label) => mustReplace(
    html,
    /<link rel="stylesheet" href="(?:\.\.\/)?style\.css\?v=[^"]*">/,
    () => routes.map(r => `<link rel="stylesheet" href="${up}${r}.css?v=${CSS_V[r]}">`).join("\n"),
    label
  );

  return {
    OG_IMG,
    rawAppBundle,
    karaokeSrc,
    CSS_OUT,
    CSS_V,
    VENUE_CSS_V,
    SONGS_EXTRA_V,
    HOME_EXTRA_V,
    PIP_V,
    PENLIGHT_V,
    PAGE_UI_V,
    KARAOKE_V,
    VENUE_APP_V,
    SHARE_CARD_V,
    VENUE3DV,
    VENUE_PRE,
    songsOut,
    appOut,
    songsExtraOut,
    homeExtraOut,
    pipOut,
    penlightOut,
    karaokeSrcOut,
    pageUiOut,
    venueAppOut,
    shareCardOut,
    venueDataFiles,
    prodDataFiles,
    setRouteCss
  };
}

export function emitStaticAndSw({
  root, out, write, read, LANGS, TOURS,
  CSS_OUT, CSS_V, songsOut, appOut, songsExtraOut, homeExtraOut, pipOut, penlightOut,
  karaokeSrcOut, pageUiOut, venueAppOut, shareCardOut,
  venueDataFiles, prodDataFiles, venueSongsFiles, lyFiles, karaokeFiles, vcFiles, i18nFiles,
  SONGS_EXTRA_V, HOME_EXTRA_V, PIP_V, PENLIGHT_V, KARAOKE_V, PAGE_UI_V, SHARE_CARD_V, lyricsBundles, LYV
}) {
  for (const [f, text] of Object.entries(lyFiles)) write(f, text);
  for (const [f, text] of Object.entries(karaokeFiles)) write(f, text);
  // 影片離線色彩時間軸（video-colors/*.json）：若存在則原封不動複製到 dist/video-colors/
  for (const [name, text] of Object.entries(vcFiles)) write(`video-colors/${name}`, text);
  for (const [name, text] of Object.entries(CSS_OUT)) write(`${name}.css`, text);
  write("venue-app.js", venueAppOut);
  write("share-card.js", shareCardOut);
  for (const [id, o] of Object.entries(venueDataFiles)) write(`venue-data/${id}.js`, o.code);
  for (const [id, o] of Object.entries(prodDataFiles)) write(`venue-data/prod-${id}.js`, o.code);
  for (const [k, o] of Object.entries(venueSongsFiles)) write(`venue/songs/${k}.json`, o.text);
  write("songs.js", songsOut);
  write("app.js", appOut);
  write("songs-extra.js", songsExtraOut);
  write("home-extra.js", homeExtraOut);
  write("pip.js", pipOut);
  write("penlight.js", penlightOut);
  write("karaoke-sources.js", karaokeSrcOut);
  write("page-ui.js", pageUiOut);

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

  // 離線用的 Service Worker：
  // - 共用帶雜湊靜態檔放 ado-immutable（換版保留未變動檔案）
  // - HTML 外殼依目前語系預抓（其他語系僅保留首頁＋字典，讓跨語系離線歌曲重導仍可運作）
  // - 全部歌詞依語系打包為 lyrics/offline-bundle-{zh,en,ja}.json?v=…（安裝時僅抓目前語系）
  const sharedImmutable = [
    ...ROUTE_CSS_NAMES.map(r => `${r}.css?v=${CSS_V[r]}`),
    `core.css?v=${CSS_V.core}`,
    `songs.js?v=${hash(songsOut)}`,
    `karaoke-sources.js?v=${KARAOKE_V}`,
    `app.js?v=${hash(appOut)}`,
    `songs-extra.js?v=${SONGS_EXTRA_V}`,
    `home-extra.js?v=${HOME_EXTRA_V}`,
    `pip.js?v=${PIP_V}`,
    `penlight.js?v=${PENLIGHT_V}`,
    `page-ui.js?v=${PAGE_UI_V}`,
    `share-card.js?v=${SHARE_CARD_V}`,
    `lyrics/index.json?v=${LYV}`,
    `lyrics/hashes.json?v=${LYV}`
  ];
  const sharedStatic = [
    "favicon.ico",
    "assets/favicon.svg",
    "assets/icon-192.png",
    "assets/icon-512.png",
    ...(fs.existsSync(path.join(root, "assets/icon-maskable-512.png")) ? ["assets/icon-maskable-512.png"] : []),
    ...(fs.existsSync(path.join(root, "assets/icon-maskable.svg")) ? ["assets/icon-maskable.svg"] : [])
  ];
  const localePrecache = Object.fromEntries(LANGS.map(L => [L.code, [
    L.dir || "./",
    `${L.dir}songs/`,
    `${L.dir}guide/`,
    ...TOURS.filter(t => t.copy && t.copy[L.code]).map(t => `${L.dir}tour/${t.id}/`),
    ...(L.code !== "zh" ? [`i18n/${L.code}.js?v=${hash(i18nFiles[L.code])}`] : []),
    `${L.dir}manifest.webmanifest`
  ]]));
  const fallbackPrecache = Object.fromEntries(LANGS.map(L => [L.code, [
    L.dir || "./",
    ...(L.code !== "zh" ? [`i18n/${L.code}.js?v=${hash(i18nFiles[L.code])}`] : [])
  ]]));
  const swSrc = read("sw.js");
  const swVer = hash(JSON.stringify({ sharedImmutable, sharedStatic, localePrecache, fallbackPrecache, lyricsBundles }) + swSrc);
  let swOut = mustReplace(swSrc, "__VERSION__", swVer, "sw.js __VERSION__");
  swOut = mustReplace(swOut, "__SHARED_IMMUTABLE__", JSON.stringify(sharedImmutable), "sw.js __SHARED_IMMUTABLE__");
  swOut = mustReplace(swOut, "__SHARED_STATIC__", JSON.stringify(sharedStatic), "sw.js __SHARED_STATIC__");
  swOut = mustReplace(swOut, "__LOCALE_PRECACHE__", JSON.stringify(localePrecache), "sw.js __LOCALE_PRECACHE__");
  swOut = mustReplace(swOut, "__FALLBACK_PRECACHE__", JSON.stringify(fallbackPrecache), "sw.js __FALLBACK_PRECACHE__");
  swOut = mustReplace(swOut, "__LYRICS_BUNDLES__", JSON.stringify(lyricsBundles), "sw.js __LYRICS_BUNDLES__");
  write("sw.js", swOut);
  write("CNAME", "ado.kuti.cc\n");
  fs.cpSync(path.join(root, "assets"), path.join(out, "assets"), { recursive: true });
}
