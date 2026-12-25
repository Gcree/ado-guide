import test from "node:test";
import assert from "node:assert/strict";
import worker, { __resetStateForTest, isBotRequest } from "./worker.js";

const HUMAN_UA =
  "Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/131.0.0.0 Safari/537.36";

function createMockEnv(initialValue = "5031", overrides = {}) {
  let store = initialValue;
  const puts = [];
  let gets = 0;
  let failGet = false;
  let failPut = false;
  const env = {
    INITIAL_COUNT: "487",
    FLUSH_COUNT: "25",
    FLUSH_INTERVAL_MS: "180000",
    VISITS: {
      async get(key) {
        gets += 1;
        if (failGet) throw new Error("KV get() unavailable");
        return key === "ado_visitors" ? store : null;
      },
      async put(key, value) {
        puts.push({ key, value });
        if (failPut) throw new Error("KV put() limit exceeded");
        if (key === "ado_visitors") store = String(value);
      }
    },
    ...overrides
  };
  return {
    env,
    setStore: val => { store = val; },
    setFailGet: v => { failGet = v; },
    setFailPut: v => { failPut = v; },
    getStats: () => ({ gets, puts, store })
  };
}

function createMockCache() {
  const entries = new Map();
  const puts = [];
  return {
    cache: {
      async match(req) {
        const key = typeof req === "string" ? req : req.url;
        const found = entries.get(key);
        return found ? found.clone() : undefined;
      },
      async put(req, res) {
        const key = typeof req === "string" ? req : req.url;
        puts.push({ key, cacheControl: res.headers.get("Cache-Control") });
        entries.set(key, res.clone());
      }
    },
    entries,
    puts
  };
}

function makeRequest(method, ua = HUMAN_UA, extra = {}) {
  const headers = new Headers();
  const origin = "origin" in extra ? extra.origin : "https://ado.kuti.cc";
  if (origin) headers.set("Origin", origin);
  if (ua !== undefined && ua !== null) headers.set("User-Agent", ua);
  if (extra.headers) {
    for (const [k, v] of Object.entries(extra.headers)) {
      headers.set(k, v);
    }
  }
  const pathname = extra.path ?? "/api/visit";
  const req = new Request(`https://ado.kuti.cc${pathname}`, { method, headers });
  if (extra.cf) {
    Object.defineProperty(req, "cf", { value: extra.cf });
  }
  return req;
}

// ── Bot / Script UA Filtering ────────────────────────────────────────────────

test("isBotRequest: 偵測爬蟲、AI bot、腳本工具與空/缺少 UA（不分大小寫）", () => {
  const botUAs = [
    "meta-externalagent/1.1 (+https://developers.facebook.com/docs/sharing/webmasters/crawler)",
    "META-EXTERNALAGENT/1.1",
    "facebookexternalhit/1.1 (+http://www.facebook.com/externalhit_uatext.php)",
    "meta-webindexer/1.1 (+https://developers.facebook.com/docs/sharing/webmasters/crawler)",
    "Mozilla/5.0 (compatible; Googlebot/2.1; +http://www.google.com/bot.html)",
    "Mozilla/5.0 (compatible; bingbot/2.0; +http://www.bing.com/bingbot.htm)",
    "Mozilla/5.0 AppleWebKit/537.36 (KHTML, like Gecko); compatible; GPTBot/1.0; +https://openai.com/gptbot",
    "OAI-SearchBot/1.0; +https://openai.com/searchbot",
    "Mozilla/5.0 AppleWebKit/537.36 (KHTML, like Gecko); compatible; ChatGPT-User/1.0; +https://openai.com/bot",
    "Mozilla/5.0 AppleWebKit/537.36 (KHTML, like Gecko; compatible; ClaudeBot/1.0; +claudebot@anthropic.com)",
    "Mozilla/5.0 AppleWebKit/537.36 (KHTML, like Gecko; compatible; PerplexityBot/1.0; +https://perplexity.ai/perplexitybot)",
    "Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_5) AppleWebKit/605.1.15 (KHTML, like Gecko) Version/13.1.1 Safari/605.1.15 (Applebot/0.1; +http://www.apple.com/go/applebot)",
    "DuckAssistBot/1.0",
    "MyCustomBot/1.0",
    "some-crawler/2.0",
    "Baiduspider/2.0",
    "Mozilla/5.0 (X11; Linux x86_64) AppleWebKit/537.36 (KHTML, like Gecko) HeadlessChrome/120.0.0.0 Safari/537.36",
    "custom bot client",
    // Expanded script / headless / SEO bot list
    "curl/8.7.1",
    "Wget/1.21.4 (linux-gnu)",
    "python-requests/2.32.3",
    "python-httpx/0.27.2",
    "Go-http-client/2.0",
    "axios/1.7.7",
    "node-fetch/3.3.2",
    "undici",
    "Playwright/1.49.0",
    "Puppeteer/22.0.0",
    "Mozilla/5.0 (Linux; Android 11; moto g power) AppleWebKit/537.36 Chrome/119.0.0.0 Mobile Safari/537.36 Chrome-Lighthouse",
    "Mozilla/5.0 (compatible; Google-PageSpeed-Insights)",
    "Mozilla/5.0 (Linux; Android 5.0) AppleWebKit/537.36 (KHTML, like Gecko) Mobile Safari/537.36 (compatible; Bytespider)",
    "Mozilla/5.0 (Macintosh; Intel Mac OS X 10_10_1) AppleWebKit/600.2.5 (KHTML, like Gecko) Version/8.0.2 Safari/600.2.5 (Amazonbot/0.1)",
    "Mozilla/5.0 (compatible; YandexBot/3.0; +http://yandex.com/bots)",
    "Mozilla/5.0 (compatible; AhrefsBot/7.0; +http://ahrefs.com/robot/)",
    "Mozilla/5.0 (compatible; SemrushBot/7~bl; +http://www.semrush.com/bot.html)"
  ];
  for (const ua of botUAs) {
    assert.equal(isBotRequest(makeRequest("POST", ua)), true, `expected bot for UA: ${ua}`);
  }
  assert.equal(isBotRequest(makeRequest("POST", "")), true, "expected bot for empty UA");
  assert.equal(isBotRequest(makeRequest("POST", "   ")), true, "expected bot for whitespace UA");
  assert.equal(isBotRequest(makeRequest("POST", null)), true, "expected bot for missing UA");
});

test("isBotRequest: request.cf.botManagement.verifiedBot 可作為輔助判斷", () => {
  const req = makeRequest("POST", "CustomAgent/1.0", {
    cf: { botManagement: { verifiedBot: true } }
  });
  assert.equal(isBotRequest(req), true);
});

test("isBotRequest: 不誤殺正常瀏覽器 UA", () => {
  const humanUAs = [
    HUMAN_UA,
    "Mozilla/5.0 (iPhone; CPU iPhone OS 18_1 like Mac OS X) AppleWebKit/605.1.15 (KHTML, like Gecko) Version/18.1 Mobile/15E148 Safari/604.1",
    "Mozilla/5.0 (Windows NT 10.0; Win64; x64; rv:133.0) Gecko/20100101 Firefox/133.0",
    "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/131.0.0.0 Safari/537.36 Edg/131.0.0.0",
    "Mozilla/5.0 (Linux; Android 14; Pixel 8) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/131.0.0.0 Mobile Safari/537.36"
  ];
  for (const ua of humanUAs) {
    assert.equal(isBotRequest(makeRequest("POST", ua)), false, `unexpected bot for UA: ${ua}`);
  }
});

test("POST: bot 與空 UA 不計數且不觸發 KV 寫入；真人 POST 正常計數與寫入", async () => {
  __resetStateForTest();
  const { env, getStats } = createMockEnv("5031");

  const r1 = await worker.fetch(makeRequest("POST", "meta-externalagent/1.1"), env);
  assert.equal(r1.status, 200);
  assert.deepEqual(await r1.json(), { count: 5031, counted: false });
  assert.equal(r1.headers.get("Cache-Control"), "no-store");

  const r2 = await worker.fetch(makeRequest("POST", "curl/8.7.1"), env);
  assert.equal(r2.status, 200);
  assert.deepEqual(await r2.json(), { count: 5031, counted: false });

  const rEmpty = await worker.fetch(makeRequest("POST", ""), env);
  assert.equal(rEmpty.status, 200);
  assert.deepEqual(await rEmpty.json(), { count: 5031, counted: false });

  const rMissing = await worker.fetch(makeRequest("POST", null), env);
  assert.equal(rMissing.status, 200);
  assert.deepEqual(await rMissing.json(), { count: 5031, counted: false });
  assert.equal(getStats().puts.length, 0);

  const r3 = await worker.fetch(makeRequest("POST", HUMAN_UA), env);
  assert.equal(r3.status, 200);
  assert.deepEqual(await r3.json(), { count: 5032 });
  assert.equal(r3.headers.get("Cache-Control"), "no-store");
  assert.equal(getStats().puts.length, 1);
  assert.equal(getStats().store, "5032");

  const r4 = await worker.fetch(makeRequest("POST", "GPTBot/1.0"), env);
  assert.equal(r4.status, 200);
  assert.deepEqual(await r4.json(), { count: 5032, counted: false });
  assert.equal(getStats().puts.length, 1);
});

// ── CORS, Origin, Sec-Fetch-Site & OPTIONS ───────────────────────────────────

test("CORS allowlist 匹配、ALLOWED_ORIGINS 擴充與拒絕 (403)", async () => {
  __resetStateForTest();
  const { env } = createMockEnv("100", {
    ALLOWED_ORIGINS: "https://staging.kuti.cc, https://preview.kuti.cc"
  });

  for (const origin of [
    "https://ado.kuti.cc",
    "http://localhost:8080",
    "http://127.0.0.1:4173",
    "https://staging.kuti.cc",
    "https://preview.kuti.cc"
  ]) {
    const res = await worker.fetch(makeRequest("GET", HUMAN_UA, { origin }), env);
    assert.equal(res.status, 200, `expected 200 for ${origin}`);
    assert.equal(res.headers.get("Access-Control-Allow-Origin"), origin);
    assert.equal(res.headers.get("Vary"), "Origin");
  }

  // Disallowed origin rejected on GET and POST (even if Sec-Fetch-Site is forged)
  const badGet = await worker.fetch(makeRequest("GET", HUMAN_UA, { origin: "https://evil.example.com" }), env);
  assert.equal(badGet.status, 403);
  assert.deepEqual(await badGet.json(), { error: "forbidden" });
  assert.equal(badGet.headers.get("Access-Control-Allow-Origin"), null);

  const badPost = await worker.fetch(
    makeRequest("POST", HUMAN_UA, {
      origin: "https://evil.example.com",
      headers: { "Sec-Fetch-Site": "same-origin" }
    }),
    env
  );
  assert.equal(badPost.status, 403);
  assert.deepEqual(await badPost.json(), { error: "forbidden" });

  // Wildcard ALLOWED_ORIGINS omits Vary: Origin
  const { env: wildEnv } = createMockEnv("100", { ALLOWED_ORIGINS: "*" });
  const wildRes = await worker.fetch(makeRequest("POST", HUMAN_UA, { origin: "https://any.example.com" }), wildEnv);
  assert.equal(wildRes.status, 200);
  assert.equal(wildRes.headers.get("Access-Control-Allow-Origin"), "*");
  assert.equal(wildRes.headers.get("Vary"), null);
});

test("OPTIONS 204 preflight 標頭與未授權 Origin 拒絕", async () => {
  __resetStateForTest();
  const { env } = createMockEnv("100");

  const ok = await worker.fetch(makeRequest("OPTIONS", HUMAN_UA, { origin: "https://ado.kuti.cc" }), env);
  assert.equal(ok.status, 204);
  assert.equal(await ok.text(), "");
  assert.equal(ok.headers.get("Access-Control-Allow-Origin"), "https://ado.kuti.cc");
  assert.equal(ok.headers.get("Access-Control-Allow-Methods"), "GET, POST, OPTIONS");
  assert.equal(ok.headers.get("Access-Control-Allow-Headers"), "Content-Type");
  assert.equal(ok.headers.get("Access-Control-Max-Age"), "86400");
  assert.equal(ok.headers.get("Vary"), "Origin");
  assert.equal(ok.headers.get("Cache-Control"), "no-store");

  const bad = await worker.fetch(makeRequest("OPTIONS", HUMAN_UA, { origin: "https://evil.example.com" }), env);
  assert.equal(bad.status, 403);
  assert.deepEqual(await bad.json(), { error: "forbidden" });
});

test("POST 無 Origin 被拒 (403)，但允許合法 Origin、Sec-Fetch-Site: same-origin 與無 Origin 的 GET", async () => {
  __resetStateForTest();
  const { env, getStats } = createMockEnv("200");

  // GET without Origin works for read-only health/status checks
  const getNoOrigin = await worker.fetch(makeRequest("GET", HUMAN_UA, { origin: "" }), env);
  assert.equal(getNoOrigin.status, 200);
  assert.deepEqual(await getNoOrigin.json(), { count: 200 });
  assert.equal(getNoOrigin.headers.get("Access-Control-Allow-Origin"), null);
  assert.equal(getNoOrigin.headers.get("Cache-Control"), "public, max-age=30");
  assert.equal(getNoOrigin.headers.get("Vary"), "Origin");

  // POST without Origin and without Sec-Fetch-Site -> 403
  const postNoOrigin = await worker.fetch(makeRequest("POST", HUMAN_UA, { origin: "" }), env);
  assert.equal(postNoOrigin.status, 403);
  assert.deepEqual(await postNoOrigin.json(), { error: "forbidden" });
  assert.equal(getStats().puts.length, 0);

  // POST without Origin and cross-site Sec-Fetch-Site -> 403
  const postCrossSite = await worker.fetch(
    makeRequest("POST", HUMAN_UA, { origin: "", headers: { "Sec-Fetch-Site": "cross-site" } }),
    env
  );
  assert.equal(postCrossSite.status, 403);
  assert.deepEqual(await postCrossSite.json(), { error: "forbidden" });

  // POST without Origin but with Sec-Fetch-Site: same-origin -> 200 and counts
  const postSameOrigin = await worker.fetch(
    makeRequest("POST", HUMAN_UA, { origin: "", headers: { "Sec-Fetch-Site": "same-origin" } }),
    env
  );
  assert.equal(postSameOrigin.status, 200);
  assert.deepEqual(await postSameOrigin.json(), { count: 201 });
  assert.equal(getStats().puts.length, 1);

  // POST with allowed Origin -> 200 and counts
  const postAllowedOrigin = await worker.fetch(
    makeRequest("POST", HUMAN_UA, { origin: "https://ado.kuti.cc" }),
    env
  );
  assert.equal(postAllowedOrigin.status, 200);
  assert.deepEqual(await postAllowedOrigin.json(), { count: 202 });
});

// ── Per-IP Cooldown via Workers Cache API ────────────────────────────────────

test("Per-IP cooldown: 透過 globalThis.caches.default 限流同 IP 且不洩漏原始 IP", async () => {
  __resetStateForTest();
  const { env, getStats } = createMockEnv("500", { FLUSH_COUNT: "1" });
  const { cache, puts } = createMockCache();

  const prevCaches = globalThis.caches;
  globalThis.caches = { default: cache };
  try {
    const ip1 = "203.0.113.10";
    const ip2 = "203.0.113.11";

    // First POST from ip1 counts and stores hashed cooldown marker
    const r1 = await worker.fetch(
      makeRequest("POST", HUMAN_UA, { headers: { "CF-Connecting-IP": ip1 } }),
      env
    );
    assert.equal(r1.status, 200);
    assert.deepEqual(await r1.json(), { count: 501 });
    assert.equal(getStats().puts.length, 1);
    assert.equal(puts.length, 1);
    assert.match(puts[0].cacheControl, /max-age=3600/);
    assert.equal(puts[0].key.includes(ip1), false, "cache key must hash IP, not store raw IP");
    assert.match(puts[0].key, /\/__visit_cooldown\/[0-9a-f]{64}$/);

    // Second POST from ip1 within cooldown window returns counted: false without incrementing or KV write
    const r2 = await worker.fetch(
      makeRequest("POST", HUMAN_UA, { headers: { "CF-Connecting-IP": ip1 } }),
      env
    );
    assert.equal(r2.status, 200);
    assert.deepEqual(await r2.json(), { count: 501, counted: false });
    assert.equal(r2.headers.get("Cache-Control"), "no-store");
    assert.equal(getStats().puts.length, 1);
    assert.equal(puts.length, 1);

    // Different IP counts normally
    const r3 = await worker.fetch(
      makeRequest("POST", HUMAN_UA, { headers: { "CF-Connecting-IP": ip2 } }),
      env
    );
    assert.equal(r3.status, 200);
    assert.deepEqual(await r3.json(), { count: 502 });
    assert.equal(getStats().puts.length, 2);
    assert.equal(puts.length, 2);
  } finally {
    if (prevCaches === undefined) delete globalThis.caches;
    else globalThis.caches = prevCaches;
  }
});

test("Per-IP cooldown: 支援 env.COOLDOWN_CACHE 注入，並在 cache 錯誤時安全降級", async () => {
  __resetStateForTest();
  const { cache } = createMockCache();
  const { env } = createMockEnv("700", { COOLDOWN_CACHE: cache });

  const r1 = await worker.fetch(
    makeRequest("POST", HUMAN_UA, { headers: { "CF-Connecting-IP": "198.51.100.5" } }),
    env
  );
  assert.deepEqual(await r1.json(), { count: 701 });

  const r2 = await worker.fetch(
    makeRequest("POST", HUMAN_UA, { headers: { "CF-Connecting-IP": "198.51.100.5" } }),
    env
  );
  assert.deepEqual(await r2.json(), { count: 701, counted: false });

  // Broken cache should gracefully fall back without breaking POST
  const warnLogs = [];
  const origWarn = console.warn;
  console.warn = msg => warnLogs.push(msg);
  try {
    const brokenEnv = createMockEnv("700", {
      COOLDOWN_CACHE: {
        async match() { throw new Error("cache read boom"); },
        async put() { throw new Error("cache write boom"); }
      }
    }).env;
    __resetStateForTest();
    const r3 = await worker.fetch(
      makeRequest("POST", HUMAN_UA, { headers: { "CF-Connecting-IP": "198.51.100.6" } }),
      brokenEnv
    );
    assert.equal(r3.status, 200);
    assert.deepEqual(await r3.json(), { count: 701 });
    assert.ok(warnLogs.some(l => l.includes("cooldown_check_failed")));
  } finally {
    console.warn = origWarn;
  }
});

// ── Routing, Methods, Caching & Error Handling ───────────────────────────────

test("路徑與方法驗證：404 未知路徑、405 PUT/DELETE、支援 / 與 /visit 與 /api/visit", async () => {
  __resetStateForTest();
  const { env } = createMockEnv("300");

  for (const p of ["/", "/visit", "/api/visit"]) {
    const res = await worker.fetch(makeRequest("GET", HUMAN_UA, { path: p }), env);
    assert.equal(res.status, 200);
    assert.equal(res.headers.get("Cache-Control"), "public, max-age=30");
    assert.deepEqual(await res.json(), { count: 300 });
  }

  const notFound = await worker.fetch(makeRequest("GET", HUMAN_UA, { path: "/api/unknown" }), env);
  assert.equal(notFound.status, 404);
  assert.deepEqual(await notFound.json(), { error: "not found" });
  assert.equal(notFound.headers.get("Cache-Control"), "no-store");

  for (const method of ["PUT", "DELETE", "PATCH"]) {
    const res = await worker.fetch(makeRequest(method, HUMAN_UA), env);
    assert.equal(res.status, 405, `expected 405 for ${method}`);
    assert.deepEqual(await res.json(), { error: "method not allowed" });
  }
});

test("503 錯誤處理：缺少 VISITS binding 與冷啟動 KV.get() 例外回傳乾淨 503 與結構化 worker_error", async () => {
  __resetStateForTest();

  // Missing KV binding
  const noKv = await worker.fetch(makeRequest("GET", HUMAN_UA), {});
  assert.equal(noKv.status, 503);
  assert.deepEqual(await noKv.json(), { error: "missing VISITS KV binding" });
  assert.equal(noKv.headers.get("Cache-Control"), "no-store");

  // Cold-start KV.get() failure -> top-level try/catch logs JSON worker_error and returns 503
  const { env, setFailGet } = createMockEnv("500");
  setFailGet(true);

  const errLogs = [];
  const origError = console.error;
  console.error = msg => errLogs.push(msg);
  try {
    const res = await worker.fetch(makeRequest("POST", HUMAN_UA), env);
    assert.equal(res.status, 503);
    assert.deepEqual(await res.json(), { error: "service unavailable" });
    assert.equal(res.headers.get("Cache-Control"), "no-store");
    assert.equal(res.headers.get("Access-Control-Allow-Origin"), "https://ado.kuti.cc");
    assert.equal(errLogs.length, 1);
    const parsed = JSON.parse(errLogs[0]);
    assert.equal(parsed.event, "worker_error");
    assert.equal(parsed.method, "POST");
    assert.match(parsed.error, /KV get\(\) unavailable/);
  } finally {
    console.error = origError;
  }
});

test("GET Cache-Control 為 public, max-age=30；POST 為 no-store", async () => {
  __resetStateForTest();
  const { env, getStats } = createMockEnv("5031");

  const rGet = await worker.fetch(makeRequest("GET", "meta-externalagent/1.1"), env);
  assert.equal(rGet.status, 200);
  assert.deepEqual(await rGet.json(), { count: 5031 });
  assert.equal(rGet.headers.get("Cache-Control"), "public, max-age=30");
  assert.equal(getStats().puts.length, 0);

  const rPost = await worker.fetch(makeRequest("POST", HUMAN_UA), env);
  assert.equal(rPost.status, 200);
  assert.deepEqual(await rPost.json(), { count: 5032 });
  assert.equal(rPost.headers.get("Cache-Control"), "no-store");
});

// ── Batch Flushing, Time-based Flush, ctx.waitUntil & INITIAL_COUNT ──────────

test("INITIAL_COUNT fallback：KV 為空或非法字串時使用 INITIAL_COUNT", async () => {
  __resetStateForTest();
  const { env } = createMockEnv(null, { INITIAL_COUNT: "487" });
  const r1 = await worker.fetch(makeRequest("GET", HUMAN_UA), env);
  assert.equal(r1.status, 200);
  assert.deepEqual(await r1.json(), { count: 487 });

  __resetStateForTest();
  const { env: badValEnv } = createMockEnv("not-a-number", { INITIAL_COUNT: "487" });
  const r2 = await worker.fetch(makeRequest("GET", HUMAN_UA), badValEnv);
  assert.deepEqual(await r2.json(), { count: 487 });

  __resetStateForTest();
  const { env: badInitEnv } = createMockEnv(null, { INITIAL_COUNT: "-5" });
  const r3 = await worker.fetch(makeRequest("GET", HUMAN_UA), badInitEnv);
  assert.deepEqual(await r3.json(), { count: 0 });
});

test("FLUSH_COUNT 批次寫入、FLUSH_INTERVAL_MS 時間驅動 flush 與 ctx.waitUntil 排程", async () => {
  __resetStateForTest();
  let fakeNow = 1_700_000_000_000;
  const origNow = Date.now;
  Date.now = () => fakeNow;

  try {
    const { env, getStats } = createMockEnv("1000", {
      FLUSH_COUNT: "5",
      FLUSH_INTERVAL_MS: "60000"
    });
    const waitTasks = [];
    const ctx = { waitUntil: p => waitTasks.push(p) };

    // 1. Cold start flushes immediately via ctx.waitUntil
    const r1 = await worker.fetch(makeRequest("POST", HUMAN_UA), env, ctx);
    assert.deepEqual(await r1.json(), { count: 1001 });
    assert.equal(waitTasks.length, 1);
    await Promise.all(waitTasks.splice(0));
    assert.equal(getStats().puts.length, 1);
    assert.equal(getStats().store, "1001");

    // 2. Next 4 POSTs accumulate in memory without flushing
    for (let i = 0; i < 4; i++) {
      fakeNow += 1000;
      const r = await worker.fetch(makeRequest("POST", HUMAN_UA), env, ctx);
      assert.deepEqual(await r.json(), { count: 1002 + i });
    }
    assert.equal(waitTasks.length, 0);
    assert.equal(getStats().puts.length, 1);

    // 3. 5th POST hits FLUSH_COUNT=5 and triggers ctx.waitUntil flush
    fakeNow += 1000;
    const r6 = await worker.fetch(makeRequest("POST", HUMAN_UA), env, ctx);
    assert.deepEqual(await r6.json(), { count: 1006 });
    assert.equal(waitTasks.length, 1);
    await Promise.all(waitTasks.splice(0));
    assert.equal(getStats().puts.length, 2);
    assert.equal(getStats().store, "1006");

    // 4. Add 2 POSTs (< FLUSH_COUNT), then advance time >= FLUSH_INTERVAL_MS -> GET flushes pending delta
    fakeNow += 1000;
    await worker.fetch(makeRequest("POST", HUMAN_UA), env, ctx);
    fakeNow += 1000;
    await worker.fetch(makeRequest("POST", HUMAN_UA), env, ctx);
    assert.equal(waitTasks.length, 0);
    assert.equal(getStats().puts.length, 2);

    fakeNow += 60_000;
    const rGet = await worker.fetch(makeRequest("GET", HUMAN_UA), env, ctx);
    assert.deepEqual(await rGet.json(), { count: 1008 });
    assert.equal(waitTasks.length, 1);
    await Promise.all(waitTasks.splice(0));
    assert.equal(getStats().puts.length, 3);
    assert.equal(getStats().store, "1008");
  } finally {
    Date.now = origNow;
  }
});

test("KV 寫入失敗時退回 delta 並退避，不讓 API 報錯或倒退", async () => {
  __resetStateForTest();
  const { env, setFailPut, getStats } = createMockEnv("1000", {
    FLUSH_COUNT: "3",
    FLUSH_INTERVAL_MS: "60000"
  });
  const warnLogs = [];
  const origWarn = console.warn;
  console.warn = msg => warnLogs.push(msg);

  try {
    // Cold start succeeds
    const r1 = await worker.fetch(makeRequest("POST", HUMAN_UA), env);
    assert.deepEqual(await r1.json(), { count: 1001 });
    assert.equal(getStats().puts.length, 1);

    // Next 3 POSTs trigger a failing flush -> API still returns 200 and preserves delta
    setFailPut(true);
    for (let i = 0; i < 3; i++) {
      const r = await worker.fetch(makeRequest("POST", HUMAN_UA), env);
      assert.equal(r.status, 200);
      assert.deepEqual(await r.json(), { count: 1002 + i });
    }
    assert.equal(getStats().puts.length, 2);
    assert.ok(warnLogs.some(l => l.includes("kv_flush_failed")));

    // Subsequent POST during backoff does not hammer KV
    const r5 = await worker.fetch(makeRequest("POST", HUMAN_UA), env);
    assert.equal(r5.status, 200);
    assert.deepEqual(await r5.json(), { count: 1005 });
    assert.equal(getStats().puts.length, 2);
  } finally {
    console.warn = origWarn;
  }
});
