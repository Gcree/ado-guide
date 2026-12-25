// 離線用的 Service Worker：建置時 scripts/build.mjs 填入 VERSION、SHARED_IMMUTABLE、LOCALE_PRECACHE、FALLBACK_PRECACHE、LYRICS_BUNDLE
// - 網頁（HTML）先問網路，沒網路才用存起來的
// - 帶 ?v= 雜湊的同站資源存進永久快取 ado-immutable（換版不洗掉未變動的 venue3d.js / karaoke / video-colors / CSS / JS），只清同路徑的舊版 ?v=
// - 全部歌詞打包成單一 lyrics/offline-bundle.json?v=…（1 次請求取代 192 次），離線或命中快取時直接回覆個別 lyrics/<id>.json / lyrics-live/<id>.json
// - 字型存獨立快取 ado-fonts，stale-while-revalidate 背景更新
const VERSION = "__VERSION__";
const SHARED_IMMUTABLE = __SHARED_IMMUTABLE__;
const SHARED_STATIC = __SHARED_STATIC__;
const LOCALE_PRECACHE = __LOCALE_PRECACHE__;
const FALLBACK_PRECACHE = __FALLBACK_PRECACHE__;
const LYRICS_BUNDLE = "__LYRICS_BUNDLE__";
const CACHE = `ado-${VERSION}`, IMMUTABLE = "ado-immutable", FONTS = "ado-fonts";
const FONT_HOSTS = ["fonts.googleapis.com", "fonts.gstatic.com", "font.emtech.cc"];
const SCOPE = self.registration.scope;

let lyricsBundlePromise = null;

function absUrl(rel) {
  return new URL(rel, SCOPE).href;
}

async function detectActiveLocale() {
  try {
    const clients = await self.clients.matchAll({ includeUncontrolled: true, type: "window" });
    for (const cl of clients) {
      if (!cl.url || !cl.url.startsWith(SCOPE)) continue;
      const rel = cl.url.slice(SCOPE.length);
      if (rel.startsWith("en/")) return "en";
      if (rel.startsWith("jp/")) return "ja";
      return "zh";
    }
  } catch {}
  return "zh";
}

async function cacheUrls(cache, urls, reuseOnly) {
  const missing = [];
  await Promise.all(urls.map(async rel => {
    const full = absUrl(rel);
    const hit = await cache.match(full) || (reuseOnly ? null : await caches.match(full));
    if (hit) {
      if (!reuseOnly && !(await cache.match(full))) await cache.put(full, hit);
    } else {
      missing.push(full);
    }
  }));
  for (let i = 0; i < missing.length; i += 8) {
    await Promise.allSettled(missing.slice(i, i + 8).map(async full => {
      const res = await fetch(full);
      if (res.ok) await cache.put(full, res);
    }));
  }
}

async function putImmutable(cache, req, res) {
  await cache.put(req, res);
  try {
    const u = new URL(typeof req === "string" ? req : req.url);
    if (!u.searchParams.has("v")) return;
    const keys = await cache.keys();
    await Promise.all(keys.map(k => {
      const ku = new URL(k.url);
      if (ku.origin === u.origin && ku.pathname === u.pathname && ku.search !== u.search) {
        return cache.delete(k);
      }
    }));
  } catch {}
}

async function pruneSupersededImmutable(imm) {
  try {
    const keepByPath = new Map();
    for (const rel of [...SHARED_IMMUTABLE, LYRICS_BUNDLE, ...Object.values(LOCALE_PRECACHE).flat(), ...Object.values(FALLBACK_PRECACHE).flat()]) {
      if (!rel) continue;
      const u = new URL(rel, SCOPE);
      if (u.searchParams.has("v")) keepByPath.set(u.pathname, u.search);
    }
    const keys = await imm.keys();
    await Promise.all(keys.map(k => {
      const ku = new URL(k.url);
      const want = keepByPath.get(ku.pathname);
      if (want && ku.search !== want) return imm.delete(k);
    }));
  } catch {}
}

function loadLyricsBundle() {
  if (!LYRICS_BUNDLE) return Promise.resolve(null);
  if (!lyricsBundlePromise) {
    lyricsBundlePromise = (async () => {
      const full = absUrl(LYRICS_BUNDLE);
      const imm = await caches.open(IMMUTABLE);
      let res = await imm.match(full);
      if (!res) {
        try {
          res = await fetch(full);
          if (res.ok) await putImmutable(imm, full, res.clone());
          else res = null;
        } catch { res = null; }
      }
      if (!res) { lyricsBundlePromise = null; return null; }
      try { return await res.json(); } catch { lyricsBundlePromise = null; return null; }
    })();
  }
  return lyricsBundlePromise;
}

self.addEventListener("install", e => {
  e.waitUntil((async () => {
    const [shellCache, immCache, locale] = await Promise.all([
      caches.open(CACHE),
      caches.open(IMMUTABLE),
      detectActiveLocale()
    ]);
    const activeLocaleUrls = LOCALE_PRECACHE[locale] || LOCALE_PRECACHE.zh || [];
    const fallbackUrls = Object.entries(FALLBACK_PRECACHE)
      .filter(([code]) => code !== locale)
      .flatMap(([, list]) => list);
    const allLocaleUrls = [...activeLocaleUrls, ...fallbackUrls];
    const immUrls = [
      ...SHARED_IMMUTABLE,
      ...(LYRICS_BUNDLE ? [LYRICS_BUNDLE] : []),
      ...allLocaleUrls.filter(u => u.includes("?v="))
    ];
    const shellUrls = [
      ...SHARED_STATIC,
      ...allLocaleUrls.filter(u => !u.includes("?v="))
    ];
    await Promise.all([
      cacheUrls(immCache, [...new Set(immUrls)], true),
      cacheUrls(shellCache, [...new Set(shellUrls)], false)
    ]);
    await self.skipWaiting();
  })());
});

// 新版接手後只刪舊版外殼快取（保留 ado-immutable 與 ado-fonts），並清理被新版取代的舊 ?v= 檔
self.addEventListener("activate", e => {
  e.waitUntil((async () => {
    const keys = await caches.keys();
    await Promise.all(
      keys
        .filter(k => k.startsWith("ado-") && k !== CACHE && k !== IMMUTABLE && k !== FONTS)
        .map(k => caches.delete(k))
    );
    const imm = await caches.open(IMMUTABLE);
    await pruneSupersededImmutable(imm);
    await self.clients.claim();
  })());
});

self.addEventListener("fetch", e => {
  const req = e.request, url = new URL(req.url);
  if (req.method !== "GET") return;
  if (req.mode === "navigate") return e.respondWith(page(req, url));
  if (url.origin === location.origin) {
    const rel = url.href.startsWith(SCOPE) ? url.href.slice(SCOPE.length) : "";
    const lyMatch = rel.match(/^(lyrics|lyrics-live)\/([^/?#]+)\.json(?:\?|$)/);
    if (lyMatch && lyMatch[2] !== "index" && lyMatch[2] !== "hashes" && lyMatch[2] !== "offline-bundle") {
      const key = lyMatch[1] === "lyrics-live" ? `${lyMatch[2]}-live.json` : `${lyMatch[2]}.json`;
      return e.respondWith(lyricFetch(req, key));
    }
    return e.respondWith(url.searchParams.has("v") ? cacheFirst(req, IMMUTABLE) : networkFirst(req));
  }
  if (FONT_HOSTS.includes(url.hostname)) return e.respondWith(fontCache(req, e));
});

async function lyricFetch(req, key) {
  const hit = await caches.match(req);
  if (hit) return hit;
  const bundle = await loadLyricsBundle();
  if (bundle && Object.prototype.hasOwnProperty.call(bundle, key)) {
    return new Response(JSON.stringify(bundle[key]), {
      status: 200,
      headers: { "content-type": "application/json; charset=utf-8" }
    });
  }
  return cacheFirst(req, IMMUTABLE);
}

async function cacheFirst(req, name) {
  const hit = await caches.match(req);
  if (hit) return hit;
  const res = await fetch(req);
  if (res.ok || res.type === "opaque") {
    const cache = await caches.open(name);
    if (name === IMMUTABLE && res.ok) await putImmutable(cache, req, res.clone());
    else await cache.put(req, res.clone());
  }
  return res;
}

// 字型：有存就先用存的，同時在背景重抓一份換掉（支援 CORS 與 opaque 更新，確保字型樣式表可即時刷新）
async function fontCache(req, e) {
  const cache = await caches.open(FONTS), hit = await cache.match(req);
  const fresh = fetch(req).then(res => {
    if (res.ok || res.type === "opaque") return cache.put(req, res.clone()).then(() => res);
    return res;
  });
  if (!hit) return fresh;
  e.waitUntil(fresh.catch(() => {}));
  return hit;
}

// 沒有版本號的檔案（更新日誌、圖示）：有網路就拿新的，順便存一份
async function networkFirst(req) {
  try {
    const res = await fetch(req);
    if (res.ok) (await caches.open(CACHE)).put(req, res.clone());
    return res;
  } catch (err) {
    const hit = await caches.match(req);
    if (hit) return hit;
    throw err;
  }
}

async function page(req, url) {
  try {
    const res = await fetch(req);
    if (res.ok) (await caches.open(CACHE)).put(req, res.clone());
    return res;
  } catch (err) {
    const hit = await caches.match(req, { ignoreSearch: true });
    if (hit) return hit;
    // 沒打開過的歌曲頁：改開同語言首頁的 #歌曲，網頁會照網址開那首（歌詞已收進 offline-bundle）
    const rel = url.href.startsWith(SCOPE) ? url.href.slice(SCOPE.length) : "";
    const m = rel.match(/^((?:en|jp)\/)?song\/([^/?#]+)/);
    if (m) return Response.redirect(`${SCOPE}${m[1] || ""}#${m[2]}`, 302);
    const langMatch = rel.match(/^(en|jp)(?:\/|$)/);
    if (langMatch) {
      const langHome = await caches.match(`${SCOPE}${langMatch[1]}/`);
      if (langHome) return langHome;
    }
    const home = await caches.match(SCOPE);
    if (home) return home;
    throw err;
  }
}
