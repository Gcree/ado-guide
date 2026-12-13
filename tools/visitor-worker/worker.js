// Ado 應援指南 — 全球訪客計數器（Cloudflare Worker + KV）
// 部署步驟請見同資料夾的 README.md

const COUNT_KEY = "ado_visitors";

function getAllowedOrigin(req, env) {
  const origin = req.headers.get("Origin");
  if (!origin) return "";
  if (env.ALLOWED_ORIGINS === "*") return "*";
  const extras = (env.ALLOWED_ORIGINS || "")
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

function corsHeaders(allowOrigin) {
  const h = {
    "Cache-Control": "no-store",
    "Content-Type": "application/json; charset=utf-8"
  };
  if (allowOrigin) {
    h["Access-Control-Allow-Origin"] = allowOrigin;
    h["Access-Control-Allow-Methods"] = "GET, POST, OPTIONS";
    h["Access-Control-Allow-Headers"] = "Content-Type";
    h["Access-Control-Max-Age"] = "86400";
    if (allowOrigin !== "*") h["Vary"] = "Origin";
  }
  return h;
}

function json(data, status, allowOrigin) {
  return new Response(JSON.stringify(data), {
    status,
    headers: corsHeaders(allowOrigin)
  });
}

async function readCount(env) {
  const raw = await env.VISITS.get(COUNT_KEY);
  if (raw !== null) {
    const n = Number.parseInt(raw, 10);
    if (Number.isSafeInteger(n) && n >= 0) return n;
  }
  const init = Number.parseInt(env.INITIAL_COUNT || "0", 10);
  return Number.isSafeInteger(init) && init >= 0 ? init : 0;
}

export default {
  async fetch(request, env) {
    const allowOrigin = getAllowedOrigin(request, env);
    if (allowOrigin === null) {
      return json({ error: "forbidden origin" }, 403, "");
    }
    if (request.method === "OPTIONS") {
      return new Response(null, { status: 204, headers: corsHeaders(allowOrigin) });
    }
    if (!env.VISITS) {
      return json({ error: "missing VISITS KV binding" }, 503, allowOrigin);
    }

    const url = new URL(request.url);
    if (url.pathname !== "/" && url.pathname !== "/visit" && url.pathname !== "/api/visit") {
      return json({ error: "not found" }, 404, allowOrigin);
    }

    if (request.method === "GET") {
      const count = await readCount(env);
      return json({ count }, 200, allowOrigin);
    }

    if (request.method === "POST") {
      const current = await readCount(env);
      const next = current + 1;
      await env.VISITS.put(COUNT_KEY, String(next));
      return json({ count: next }, 200, allowOrigin);
    }

    return json({ error: "method not allowed" }, 405, allowOrigin);
  }
};
