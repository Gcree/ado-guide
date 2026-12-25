// Ado 應援指南 — 全球訪客計數器（Cloudflare Worker + KV 批次寫入）
// 部署步驟請見同資料夾的 README.md

const COUNT_KEY = "ado_visitors";
const DEFAULT_FLUSH_COUNT = 25;
const DEFAULT_FLUSH_INTERVAL_MS = 180_000; // 3 分鐘
const DEFAULT_READ_TTL_MS = 60_000;        // 1 分鐘
const DEFAULT_IP_COOLDOWN_SECONDS = 3600;  // 1 小時

const BOT_UA_RE = /(?:meta-externalagent|facebookexternalhit|meta-webindexer|googlebot|bingbot|gptbot|oai-searchbot|chatgpt-user|claudebot|perplexitybot|applebot|duckassistbot|bytespider|amazonbot|yandexbot|ahrefsbot|semrushbot|curl\/|wget|python-requests|python-httpx|go-http-client|axios|node-fetch|undici|playwright|puppeteer|lighthouse|pagespeed|crawler|spider|headless|\bbot\b|[a-z0-9]bot(?:[^a-z]|$))/i;

export function isBotRequest(request) {
  const ua = (request.headers.get("User-Agent") || "").trim();
  if (!ua) return true;
  if (BOT_UA_RE.test(ua)) return true;
  if (request.cf?.botManagement?.verifiedBot === true) return true;
  return false;
}

// Isolate 記憶體批次狀態：避免每次 POST 都直寫 KV（免費方案每日寫入上限 1,000 次）
let baseCount = null;     // 目前已知最高的 KV 累計值（單調遞增，不倒退）
let pendingDelta = 0;     // 尚未送出寫入的新增次數
let flushingDelta = 0;    // 正在寫入 KV 中的新增次數
let lastReadAt = 0;       // 上次讀取 KV 的時間戳
let lastFlushAt = 0;      // 上次寫入 KV 的時間戳（0 表示冷啟動尚未寫過）
let retryAfter = 0;       // 寫入失敗時的退避截止時間
let inFlightFlush = null; // 避免同一 isolate 同時發起多筆 KV 寫入

export function __resetStateForTest() {
  baseCount = null;
  pendingDelta = 0;
  flushingDelta = 0;
  lastReadAt = 0;
  lastFlushAt = 0;
  retryAfter = 0;
  inFlightFlush = null;
}

function parsePositiveInt(val, fallback) {
  const n = Number.parseInt(val, 10);
  return Number.isSafeInteger(n) && n > 0 ? n : fallback;
}

function getAllowedOrigin(req, env) {
  const origin = req.headers.get("Origin");
  if (!origin) return "";
  if (env?.ALLOWED_ORIGINS === "*") return "*";
  const extras = (env?.ALLOWED_ORIGINS || "")
    .split(",")
    .map(s => s.trim())
    .filter(Boolean);
  if (extras.includes(origin)) return origin;
  try {
    const u = new URL(origin);
    if (u.protocol === "https:" && u.hostname === "ado.kuti.cc") return origin;
    if (u.protocol === "http:" && (u.hostname === "localhost" || u.hostname === "127.0.0.1")) return origin;
  } catch {}
  return null;
}

function corsHeaders(allowOrigin, cacheControl = "no-store") {
  const h = {
    "Cache-Control": cacheControl,
    "Content-Type": "application/json; charset=utf-8"
  };
  if (allowOrigin) {
    h["Access-Control-Allow-Origin"] = allowOrigin;
    h["Access-Control-Allow-Methods"] = "GET, POST, OPTIONS";
    h["Access-Control-Allow-Headers"] = "Content-Type";
    h["Access-Control-Max-Age"] = "86400";
    if (allowOrigin !== "*") h["Vary"] = "Origin";
  } else if (cacheControl !== "no-store") {
    h["Vary"] = "Origin";
  }
  return h;
}

function json(data, status, allowOrigin, cacheControl = "no-store") {
  return new Response(JSON.stringify(data), {
    status,
    headers: corsHeaders(allowOrigin, cacheControl)
  });
}

function getCooldownCache(env) {
  if (env?.COOLDOWN_CACHE) return env.COOLDOWN_CACHE;
  if (typeof globalThis.caches !== "undefined" && globalThis.caches?.default) {
    return globalThis.caches.default;
  }
  return null;
}

async function hashIp(ip) {
  const data = new TextEncoder().encode(ip);
  const digest = await crypto.subtle.digest("SHA-256", data);
  return Array.from(new Uint8Array(digest), b => b.toString(16).padStart(2, "0")).join("");
}

async function readKvCount(env) {
  const raw = await env.VISITS.get(COUNT_KEY);
  if (raw !== null) {
    const n = Number.parseInt(raw, 10);
    if (Number.isSafeInteger(n) && n >= 0) return n;
  }
  const init = Number.parseInt(env.INITIAL_COUNT || "0", 10);
  return Number.isSafeInteger(init) && init >= 0 ? init : 0;
}

async function ensureBaseCount(env, now) {
  const readTtl = parsePositiveInt(env.READ_TTL_MS, DEFAULT_READ_TTL_MS);
  if (baseCount === null || now - lastReadAt >= readTtl) {
    try {
      const remote = await readKvCount(env);
      baseCount = baseCount === null ? remote : Math.max(baseCount, remote);
      lastReadAt = now;
    } catch (err) {
      if (baseCount === null) throw err;
      console.warn(JSON.stringify({ event: "kv_read_failed", error: String(err) }));
    }
  }
  return baseCount;
}

function currentCount() {
  return (baseCount ?? 0) + flushingDelta + pendingDelta;
}

function shouldFlush(env, now) {
  if (inFlightFlush || pendingDelta <= 0 || now < retryAfter) return false;
  const flushCount = parsePositiveInt(env.FLUSH_COUNT, DEFAULT_FLUSH_COUNT);
  const flushInterval = parsePositiveInt(env.FLUSH_INTERVAL_MS, DEFAULT_FLUSH_INTERVAL_MS);
  if (lastFlushAt === 0) return true;
  if (pendingDelta >= flushCount) return true;
  if (now - lastFlushAt >= flushInterval) return true;
  return false;
}

function flush(env) {
  if (inFlightFlush || pendingDelta <= 0) return null;

  const delta = pendingDelta;
  pendingDelta = 0;
  flushingDelta = delta;

  const task = (async () => {
    try {
      const remote = await readKvCount(env);
      const base = baseCount === null ? remote : Math.max(baseCount, remote);
      const next = base + delta;
      await env.VISITS.put(COUNT_KEY, String(next));
      const doneAt = Date.now();
      baseCount = Math.max(baseCount ?? 0, next);
      lastReadAt = doneAt;
      lastFlushAt = doneAt;
      retryAfter = 0;
    } catch (err) {
      // 寫入失敗（例如 KV 額度暫滿或短暫錯誤）：把 delta 退回記憶體緩衝並退避，不讓 API 報 500
      pendingDelta += delta;
      const flushInterval = parsePositiveInt(env.FLUSH_INTERVAL_MS, DEFAULT_FLUSH_INTERVAL_MS);
      const now = Date.now();
      lastFlushAt = now;
      retryAfter = now + flushInterval;
      console.warn(JSON.stringify({ event: "kv_flush_failed", delta, error: String(err) }));
    } finally {
      flushingDelta = 0;
      inFlightFlush = null;
    }
  })();

  inFlightFlush = task;
  return task;
}

function scheduleFlush(env, ctx) {
  const p = flush(env);
  if (!p) return null;
  if (ctx && typeof ctx.waitUntil === "function") {
    ctx.waitUntil(p);
    return null;
  }
  return p;
}

export default {
  async fetch(request, env, ctx) {
    let allowOrigin = "";
    try {
      const resolvedOrigin = getAllowedOrigin(request, env);
      if (resolvedOrigin === null) {
        return json({ error: "forbidden" }, 403, "");
      }
      allowOrigin = resolvedOrigin;

      if (request.method === "OPTIONS") {
        return new Response(null, { status: 204, headers: corsHeaders(allowOrigin) });
      }

      if (request.method === "POST") {
        const secFetchSite = (request.headers.get("Sec-Fetch-Site") || "").trim().toLowerCase();
        if (!allowOrigin && secFetchSite !== "same-origin") {
          return json({ error: "forbidden" }, 403, "");
        }
      }

      if (!env?.VISITS) {
        return json({ error: "missing VISITS KV binding" }, 503, allowOrigin);
      }

      const url = new URL(request.url);
      if (url.pathname !== "/" && url.pathname !== "/visit" && url.pathname !== "/api/visit") {
        return json({ error: "not found" }, 404, allowOrigin);
      }

      const now = Date.now();

      if (request.method === "GET") {
        await ensureBaseCount(env, now);
        const count = currentCount();
        if (shouldFlush(env, now)) {
          const pending = scheduleFlush(env, ctx);
          if (pending) await pending;
        }
        return json({ count }, 200, allowOrigin, "public, max-age=30");
      }

      if (request.method === "POST") {
        await ensureBaseCount(env, now);
        if (isBotRequest(request)) {
          return json({ count: currentCount(), counted: false }, 200, allowOrigin);
        }

        const cache = getCooldownCache(env);
        const ip = (request.headers.get("CF-Connecting-IP") || "").trim();
        let cooldownKey = null;
        if (cache && ip) {
          try {
            const ipHash = await hashIp(ip);
            cooldownKey = new Request(new URL(`/__visit_cooldown/${ipHash}`, url.origin), { method: "GET" });
            const hit = await cache.match(cooldownKey);
            if (hit) {
              return json({ count: currentCount(), counted: false }, 200, allowOrigin);
            }
          } catch (err) {
            cooldownKey = null;
            console.warn(JSON.stringify({ event: "cooldown_check_failed", error: String(err) }));
          }
        }

        pendingDelta += 1;
        const count = currentCount();

        if (cache && cooldownKey) {
          const cooldownSec = parsePositiveInt(env?.IP_COOLDOWN_SECONDS, DEFAULT_IP_COOLDOWN_SECONDS);
          const marker = new Response("1", {
            status: 200,
            headers: {
              "Cache-Control": `public, max-age=${cooldownSec}`,
              "Content-Type": "text/plain"
            }
          });
          const putPromise = (async () => {
            try {
              await cache.put(cooldownKey, marker);
            } catch (err) {
              console.warn(JSON.stringify({ event: "cooldown_put_failed", error: String(err) }));
            }
          })();
          if (ctx && typeof ctx.waitUntil === "function") {
            ctx.waitUntil(putPromise);
          } else {
            await putPromise;
          }
        }

        if (shouldFlush(env, now)) {
          const pending = scheduleFlush(env, ctx);
          if (pending) await pending;
        }
        return json({ count }, 200, allowOrigin);
      }

      return json({ error: "method not allowed" }, 405, allowOrigin);
    } catch (err) {
      console.error(JSON.stringify({
        event: "worker_error",
        method: request?.method || "",
        url: request?.url || "",
        error: err instanceof Error ? err.message : String(err)
      }));
      return json({ error: "service unavailable" }, 503, allowOrigin);
    }
  }
};
