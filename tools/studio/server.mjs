#!/usr/bin/env node
// 新歌工作站（Ado Studio）的本機伺服器：只聽 127.0.0.1，給自己的瀏覽器用
// - 開網站和工作站介面（專案資料夾當靜態網站），任何瀏覽器都能存檔，不用再選資料夾
// - 讀寫歌曲資料檔都透過 core.mjs（以 writeLock 序列化、寫入前檢查並原子替換）
// - 檢查（check-data、test-karaoke、單元測試）、同步（git pull）、發布（commit＋push 到 main）
// 用法：node tools/studio/server.mjs [--open] [--port 5178]；Windows 點兩下「工作站.bat」，Mac 點兩下「工作站.command」
import http from "node:http";
import crypto from "node:crypto";
import fs from "node:fs";
import path from "node:path";
import { spawn } from "node:child_process";
import { fileURLToPath } from "node:url";
import {
  check, gitStatus, publish, sync, fetchSong, fetchAudio, analyze, align,
  vocalEnvelope, translate, audioFile, commit, songsIndex, songDetail,
  saveLyrics, setMeta, importLyrics, fixOverlaps, withWriteLock, cleanupChildren,
  PUBLISH_BRANCH as BRANCH
} from "./core.mjs";

const here = path.dirname(fileURLToPath(import.meta.url));
const root = path.resolve(here, "../..");

const args = process.argv.slice(2);
const portIdx = args.indexOf("--port");
const rawPort = portIdx >= 0 ? (args[portIdx + 1] ?? "") : (process.env.STUDIO_PORT || "5178");
const PORT = Number(rawPort);
const HOST = "127.0.0.1";
const START_PAGE = "/tools/studio/ui/";

// 明確允許的靜態檔案與目錄（白名單：其餘一律拒絕，封鎖 .git*、package-lock.json、tools/visitor-worker/、research/ 等）
const ALLOWED_STATIC_FILES = new Set([
  "index.html",
  "style.css",
  "app.js",
  "songs.js",
  "song-lyrics.js",
  "song-lyrics-live.js",
  "i18n.js",
  "guide-data.js",
  "tours.js",
  "apple-previews.js",
  "karaoke-sources.js",
  "karaoke-cache.json",
  "song-romaji.json",
  "manifest.webmanifest",
  "sw.js",
  "favicon.ico",
  "robots.txt",
  "CHANGELOG.md"
]);

const ALLOWED_STATIC_DIRS = [
  "tools/studio/ui",
  "assets",
  "css",
  "js",
  "shared",
  "venues",
  "productions",
  "video-colors"
];

// tools/studio/work/<songId>/ 只開放音訊檔串流播放，不開放 JSON／紀錄等內部工作檔
const ALLOWED_WORK_AUDIO_RE = /^tools\/studio\/work\/[a-z0-9]+\/[^/]+\.(?:mp3|m4a|wav|webm|ogg|opus|aac|flac)$/i;

export function isAllowedStaticPath(relPosix) {
  const raw = String(relPosix || "").replace(/\\/g, "/");
  if (raw.includes("\0")) return false;
  const norm = raw.replace(/^\/+/, "").replace(/\/+$/, "");
  if (!norm) return true; // 根目錄 / → 之後會解析為 index.html 再驗證
  const parts = norm.split("/");
  if (parts.some(seg => !seg || seg === "." || seg === ".." || seg.startsWith("."))) return false;
  if (ALLOWED_STATIC_FILES.has(norm)) return true;
  if (ALLOWED_WORK_AUDIO_RE.test(norm)) return true;
  for (const dir of ALLOWED_STATIC_DIRS) {
    if (norm === dir) return true;
    if (norm.startsWith(`${dir}/`)) {
      if (dir === "shared" && /\.test\.m?js$/i.test(norm)) return false;
      return true;
    }
  }
  return false;
}

export function isHiddenPath(relPosix) {
  return !isAllowedStaticPath(relPosix);
}

const MIME = {
  ".html": "text/html; charset=utf-8", ".js": "text/javascript; charset=utf-8", ".mjs": "text/javascript; charset=utf-8",
  ".css": "text/css; charset=utf-8", ".json": "application/json; charset=utf-8", ".md": "text/markdown; charset=utf-8",
  ".svg": "image/svg+xml", ".png": "image/png", ".jpg": "image/jpeg", ".jpeg": "image/jpeg", ".webp": "image/webp",
  ".ico": "image/x-icon", ".webmanifest": "application/manifest+json", ".txt": "text/plain; charset=utf-8",
  ".woff2": "font/woff2", ".mp3": "audio/mpeg", ".m4a": "audio/mp4", ".wav": "audio/wav",
  ".webm": "audio/webm", ".ogg": "audio/ogg", ".opus": "audio/opus", ".aac": "audio/aac", ".flac": "audio/flac"
};

function securityHeaders(pathname = "") {
  const h = {
    "X-Content-Type-Options": "nosniff",
    "Cross-Origin-Resource-Policy": "same-origin",
    "Referrer-Policy": "no-referrer"
  };
  if (pathname === "/tools/studio" || pathname.startsWith("/tools/studio/") || pathname.startsWith("/api/")) {
    h["X-Frame-Options"] = "DENY";
  }
  return h;
}

// ── HTTP ──
const send = (res, code, body, headers = {}, pathname = "") => {
  if (res.writableEnded || res.destroyed) return;
  const json = typeof body !== "string";
  res.writeHead(code, {
    "Content-Type": json ? "application/json; charset=utf-8" : "text/plain; charset=utf-8",
    "Cache-Control": "no-store",
    ...securityHeaders(pathname),
    ...headers
  });
  res.end(json ? JSON.stringify(body) : body);
};

function badRequest(message) {
  return Object.assign(new Error(message), { status: 400 });
}

function errorStatus(e) {
  if (Number.isInteger(e?.status) && e.status >= 400 && e.status < 600) return e.status;
  if (e?.conflict) return 409;
  if (e?.aborted || e?.name === "AbortError" || e?.code === "ABORT_ERR") return 409;
  const msg = String(e?.message || "");
  if (/沒有這首歌|還沒有現場版歌詞|song-lyrics\.js 裡沒有|找不到/.test(msg)) return 404;
  if (/無效|必須|要是|格式錯誤|不能|不認得|超出|重複|至少|已經在歌單|已經有人用|還沒有歌詞|要寫|不是 YouTube|不是有效|不支援|還沒有.*的音訊|還沒有官方影片|沒有這個|不在 MV 長度內/.test(msg)) return 400;
  return 500;
}

function sendApiError(res, e, pathname) {
  const code = errorStatus(e);
  const aborted = Boolean(e?.aborted || e?.name === "AbortError" || e?.code === "ABORT_ERR");
  const payload = { ok: false, error: e?.message || "發生錯誤" };
  if (e?.conflict) payload.conflict = true;
  if (aborted) payload.aborted = true;
  if (code >= 500) console.error(e);
  return send(res, code, payload, {}, pathname);
}

const isPlainObject = v => Boolean(v && typeof v === "object" && !Array.isArray(v));
const isNonEmptyString = v => typeof v === "string" && v.trim().length > 0;

function readBody(req, limit = 20 * 1024 * 1024) {
  return new Promise((resolve, reject) => {
    let size = 0; const chunks = [];
    req.on("data", c => {
      size += c.length;
      if (size > limit) {
        reject(Object.assign(new Error("內容太大"), { status: 413 }));
        req.destroy();
      } else {
        chunks.push(c);
      }
    });
    req.on("end", () => resolve(Buffer.concat(chunks).toString("utf8")));
    req.on("error", reject);
  });
}

async function readJson(req, { allowEmpty = false } = {}) {
  const raw = await readBody(req);
  if (allowEmpty && !raw.trim()) return {};
  let parsed;
  try {
    parsed = JSON.parse(raw);
  } catch {
    throw badRequest("JSON 格式錯誤");
  }
  if (!isPlainObject(parsed)) {
    throw badRequest("JSON 內容必須是物件");
  }
  return parsed;
}

// 只接受自己這台電腦、自己這個網址來的請求：擋掉其他網站偷偷呼叫本機 API（含 DNS rebinding 與 CSRF）
export function trusted(req, port = PORT) {
  const okHosts = new Set([`127.0.0.1:${port}`, `localhost:${port}`]);
  const okOrigins = new Set([`http://127.0.0.1:${port}`, `http://localhost:${port}`]);
  if (!okHosts.has(req.headers.host)) return false;

  const rawUrl = String(req.url || "/");
  let pathname = "";
  try { pathname = new URL(rawUrl, `http://${req.headers.host}`).pathname; }
  catch { pathname = rawUrl.split("?")[0]; }

  const secFetchSite = String(req.headers["sec-fetch-site"] || "").toLowerCase();
  if (pathname.startsWith("/api/") && secFetchSite === "cross-site") return false;

  const origin = req.headers.origin;
  if (origin !== undefined && !okOrigins.has(origin)) return false;

  if (req.method !== "GET" && req.method !== "HEAD") {
    if (!origin && secFetchSite !== "same-origin") return false;
    const ct = String(req.headers["content-type"] || "").split(";")[0].trim().toLowerCase();
    if (ct !== "application/json") return false;
  }
  return true;
}

const DEFAULT_OPS = {
  check, gitStatus, publish, sync, fetchSong, fetchAudio, analyze, align,
  vocalEnvelope, translate, audioFile, commit, songsIndex, songDetail,
  saveLyrics, setMeta, importLyrics, fixOverlaps
};

function sanitizeJobId(raw) {
  if (typeof raw === "string" && /^[a-zA-Z0-9._:-]{1,64}$/.test(raw)) return raw;
  return crypto.randomUUID();
}

function beginJob(req, res, activeJobs, { kind, songId = "", jobId }) {
  const id = sanitizeJobId(jobId);
  const controller = new AbortController();
  const entry = { id, kind, songId, controller, startedAt: Date.now() };
  activeJobs.set(id, entry);
  const onResClose = () => {
    if (!res.writableEnded) controller.abort(new Error("client closed"));
  };
  const onReqAborted = () => controller.abort(new Error("request aborted"));
  const onReqClose = () => {
    if (!req.complete) controller.abort(new Error("request closed"));
  };
  res.on("close", onResClose);
  req.on("aborted", onReqAborted);
  req.on("close", onReqClose);
  const done = () => {
    res.off("close", onResClose);
    req.off("aborted", onReqAborted);
    req.off("close", onReqClose);
    if (activeJobs.get(id) === entry) activeJobs.delete(id);
  };
  return { id, signal: controller.signal, done };
}

async function api(req, res, url, ops = DEFAULT_OPS, activeJobs = new Map()) {
  const p = url.pathname;
  if (p === "/api/health") return send(res, 200, { ok: true, app: "ado-studio", version: 1, root: path.basename(root) }, {}, p);
  if (p === "/api/status" && req.method === "GET") return send(res, 200, await ops.gitStatus(), {}, p);
  if (p === "/api/jobs" && req.method === "GET") {
    const jobs = [...activeJobs.values()].map(({ id, kind, songId, startedAt }) => ({ id, kind, songId, startedAt }));
    return send(res, 200, { ok: true, jobs }, {}, p);
  }
  // 取消進行中的長作業：POST /api/jobs/:id/cancel 或 DELETE /api/jobs/:id
  const cancelMatch = (req.method === "POST" && p.match(/^\/api\/jobs\/([^/]+)\/cancel$/))
    || (req.method === "DELETE" && p.match(/^\/api\/jobs\/([^/]+)$/));
  if (cancelMatch) {
    if (req.method === "POST" || req.method === "DELETE") await readJson(req, { allowEmpty: true });
    let targetId;
    try { targetId = decodeURIComponent(cancelMatch[1]); } catch { throw badRequest("無效的作業 id"); }
    let entry = activeJobs.get(targetId);
    if (!entry) {
      entry = [...activeJobs.values()].find(j => j.songId && j.songId === targetId) || null;
    }
    if (!entry) return send(res, 404, { ok: false, error: "找不到進行中的作業" }, {}, p);
    entry.controller.abort(new Error("cancelled by user"));
    return send(res, 200, { ok: true, id: entry.id, cancelled: true }, {}, p);
  }

  // 新介面：歌單、一首歌的全部資料、存歌詞、存歌曲資料
  if (p === "/api/songs" && req.method === "GET") return send(res, 200, ops.songsIndex(), {}, p);
  if (p === "/api/song" && req.method === "GET") {
    try { return send(res, 200, ops.songDetail(url.searchParams.get("id")), {}, p); }
    catch (e) { return sendApiError(res, e, p); }
  }
  if (p === "/api/lyrics" && req.method === "POST") {
    const { id, lyrics, base, live } = await readJson(req);
    if (!isNonEmptyString(id)) throw badRequest("id 必須是非空字串");
    if (!Array.isArray(lyrics)) throw badRequest("lyrics 必須是陣列");
    if (base !== undefined && base !== null && typeof base !== "string") throw badRequest("base 必須是字串");
    if (live !== undefined && live !== null && !isPlainObject(live)) throw badRequest("live 必須是物件");
    try {
      return await withWriteLock(() => {
        const r = ops.saveLyrics(id, lyrics, base, undefined, live || null);
        const w = ops.commit(r);
        if (w.written.length) console.log(`  寫入 ${id} 的歌詞：${r.changes.join("、")}`);
        return send(res, 200, { ok: true, changes: r.changes, warnings: r.warnings, written: w.written, base: r.base }, {}, p);
      });
    } catch (e) {
      return sendApiError(res, e, p);
    }
  }
  // 貼上整首歌詞（可以不寫時間）；align：匯入後馬上自動對時（沒有時間時順便重補間奏）
  if (p === "/api/lyrics-import" && req.method === "POST") {
    const { id, text, lines, align: doAlign, keepActs, live, jobId } = await readJson(req);
    if (!isNonEmptyString(id)) throw badRequest("id 必須是非空字串");
    if (lines !== undefined && !Array.isArray(lines)) throw badRequest("lines 必須是陣列");
    if (lines === undefined && text !== undefined && typeof text !== "string") throw badRequest("text 必須是字串");
    if (doAlign !== undefined && typeof doAlign !== "boolean") throw badRequest("align 必須是布林值");
    if (keepActs !== undefined && typeof keepActs !== "boolean") throw badRequest("keepActs 必須是布林值");
    if (live !== undefined && live !== null && typeof live !== "boolean" && !isPlainObject(live)) {
      throw badRequest("live 必須是布林值或物件");
    }
    if (doAlign && live) {
      return send(res, 400, { ok: false, error: "現場版目前不支援自動對時，請只匯入歌詞" }, {}, p);
    }
    const job = doAlign ? beginJob(req, res, activeJobs, { kind: "lyrics-import", songId: id, jobId }) : null;
    try {
      const r = await withWriteLock(() => {
        const liveMeta = isPlainObject(live) ? live : null;
        const resImport = ops.importLyrics(id, Array.isArray(lines) ? lines : String(text || ""), {
          live: Boolean(live),
          liveMeta,
          keepActs: Boolean(keepActs)
        });
        ops.commit(resImport);
        return resImport;
      });
      const out = { ok: true, changes: [...r.changes], warnings: [...r.warnings] };
      if (doAlign) {
        const signal = job.signal;
        if (!ops.audioFile(id)) await ops.fetchAudio(id, { onLog: m => process.stdout.write(`    ${m}`), signal });
        const a = await ops.align(id, { apply: true, rebuildGaps: !!r.untimed, autoCommit: true, onLog: m => process.stdout.write(`    ${m}`), signal });
        out.changes.push(...a.changes);
        out.warnings = a.warnings;
      }
      console.log(`  ✓ ${id}：${out.changes.join("、")}`);
      return send(res, 200, out, {}, p);
    } catch (e) {
      return sendApiError(res, e, p);
    } finally {
      job?.done();
    }
  }
  if (p === "/api/fix-overlaps" && req.method === "POST") {
    const { id, live, gap } = await readJson(req);
    if (!isNonEmptyString(id)) throw badRequest("id 必須是非空字串");
    if (live !== undefined && typeof live !== "boolean") throw badRequest("live 必須是布林值");
    if (gap !== undefined && gap !== null && (typeof gap !== "number" || !Number.isFinite(gap) || gap < 0)) {
      throw badRequest("gap 必須是不小於 0 的數字");
    }
    try {
      return await withWriteLock(() => {
        const r = ops.fixOverlaps(id, { live: !!live, gap: gap ?? 0.02 });
        const w = ops.commit(r);
        if (w.written.length) console.log(`  ✓ ${id}：${r.changes.join("、")}`);
        const { files, ...rest } = r;
        return send(res, 200, { ok: true, ...rest, written: w.written }, {}, p);
      });
    } catch (e) {
      return sendApiError(res, e, p);
    }
  }
  if (p === "/api/meta" && req.method === "POST") {
    const { id, ...opts } = await readJson(req);
    if (!isNonEmptyString(id)) throw badRequest("id 必須是非空字串");
    try {
      return await withWriteLock(() => {
        const r = ops.setMeta(id, opts);
        const w = ops.commit(r);
        if (w.written.length) console.log(`  寫入 ${id} 的歌曲資料：${r.changes.join("、")}`);
        return send(res, 200, { ok: true, changes: r.changes, warnings: r.warnings, written: w.written }, {}, p);
      });
    } catch (e) {
      return sendApiError(res, e, p);
    }
  }
  if (p === "/api/check" && req.method === "POST") {
    await readJson(req, { allowEmpty: true });
    return send(res, 200, await ops.check(), {}, p);
  }
  if (p === "/api/sync" && req.method === "POST") {
    await readJson(req, { allowEmpty: true });
    const r = await withWriteLock(() => ops.sync());
    return send(res, r.ok ? 200 : 409, r, {}, p);
  }
  if (p === "/api/fetch" && req.method === "POST") {
    const { url: videoUrl, id, ja, cover, noAudio, jobId } = await readJson(req);
    if (!isNonEmptyString(videoUrl)) throw badRequest("url 必須是非空字串");
    if (id !== undefined && id !== null && typeof id !== "string") throw badRequest("id 必須是字串");
    if (ja !== undefined && ja !== null && typeof ja !== "string") throw badRequest("ja 必須是字串");
    if (cover !== undefined && typeof cover !== "boolean") throw badRequest("cover 必須是布林值");
    if (noAudio !== undefined && typeof noAudio !== "boolean") throw badRequest("noAudio 必須是布林值");
    console.log(`  匯入：${videoUrl}`);
    const job = beginJob(req, res, activeJobs, { kind: "fetch", songId: id || "", jobId });
    try {
      const r = await ops.fetchSong(videoUrl, { id: id || undefined, ja: ja || undefined, cover, noAudio }, { autoCommit: true, onLog: m => process.stdout.write(`    ${m}`), signal: job.signal });
      console.log(`  ✓ 新增 ${r.summary.id}：${(r.written || []).join("、")}`);
      return send(res, 200, { ok: true, ...r.summary, changes: r.changes, warnings: r.warnings, written: r.written || [] }, {}, p);
    } catch (e) {
      console.log(`  ✗ ${e.message.split("\n")[0]}`);
      return sendApiError(res, e, p);
    } finally {
      job.done();
    }
  }
  // 音訊分析：沒有音訊會先下載；apply 時寫進 BEAT（only: "beat"）或 BEAT＋CLIMAX
  if (p === "/api/analyze" && req.method === "POST") {
    const { id, apply, overwrite, only, bpm, climax, jobId } = await readJson(req);
    if (!isNonEmptyString(id)) throw badRequest("id 必須是非空字串");
    if (apply !== undefined && typeof apply !== "boolean") throw badRequest("apply 必須是布林值");
    if (overwrite !== undefined && typeof overwrite !== "boolean") throw badRequest("overwrite 必須是布林值");
    if (only !== undefined && only !== null && only !== "beat" && only !== "climax") throw badRequest("only 只能是 beat 或 climax");
    if (bpm !== undefined && bpm !== null && (typeof bpm !== "number" || !Number.isFinite(bpm) || bpm <= 0)) {
      throw badRequest("bpm 必須是正數");
    }
    if (climax !== undefined && climax !== null && (typeof climax !== "number" || !Number.isFinite(climax) || climax < 0)) {
      throw badRequest("climax 必須是不小於 0 的數字");
    }
    const job = beginJob(req, res, activeJobs, { kind: "analyze", songId: id, jobId });
    try {
      if (!ops.audioFile(id)) await ops.fetchAudio(id, { onLog: m => process.stdout.write(`    ${m}`), signal: job.signal });
      const r = await ops.analyze(id, { apply, overwrite, only, bpm, climax, autoCommit: !!apply, onLog: m => process.stdout.write(`    ${m}`), signal: job.signal });
      const written = r.written || [];
      if (written.length) console.log(`  ✓ 寫入 ${id} 的 ${r.changes.join("、")}`);
      const { files, ...rest } = r;
      return send(res, 200, { ok: true, ...rest, written }, {}, p);
    } catch (e) {
      return sendApiError(res, e, p);
    } finally {
      job.done();
    }
  }
  // 人聲音量曲線（貼齊聲音用）：沒有音訊會先下載，沒有人聲會先分離
  if (p === "/api/vocal-env" && req.method === "POST") {
    const { id, jobId } = await readJson(req);
    if (!isNonEmptyString(id)) throw badRequest("id 必須是非空字串");
    const job = beginJob(req, res, activeJobs, { kind: "vocal-env", songId: id, jobId });
    try {
      if (!ops.audioFile(id)) await ops.fetchAudio(id, { onLog: m => process.stdout.write(`    ${m}`), signal: job.signal });
      const env = await ops.vocalEnvelope(id, { onLog: m => process.stdout.write(`    ${m}`), signal: job.signal });
      return send(res, 200, { ok: true, ...env }, {}, p);
    } catch (e) {
      return sendApiError(res, e, p);
    } finally {
      job.done();
    }
  }
  // 自動對時、翻譯（沒有音訊會先下載）；apply 時寫回歌詞檔
  if ((p === "/api/align" || p === "/api/translate") && req.method === "POST") {
    const body = await readJson(req);
    if (!isNonEmptyString(body.id)) throw badRequest("id 必須是非空字串");
    if (body.apply !== undefined && typeof body.apply !== "boolean") throw badRequest("apply 必須是布林值");
    if (p === "/api/align") {
      if (body.rebuildGaps !== undefined && typeof body.rebuildGaps !== "boolean") throw badRequest("rebuildGaps 必須是布林值");
      if (body.language !== undefined && body.language !== null && typeof body.language !== "string") throw badRequest("language 必須是字串");
    } else {
      if (body.all !== undefined && typeof body.all !== "boolean") throw badRequest("all 必須是布林值");
    }
    const log = m => process.stdout.write(`    ${m}`);
    const kind = p === "/api/align" ? "align" : "translate";
    const job = beginJob(req, res, activeJobs, { kind, songId: body.id, jobId: body.jobId });
    try {
      if (p === "/api/align" && !ops.audioFile(body.id)) await ops.fetchAudio(body.id, { onLog: log, signal: job.signal });
      const r = p === "/api/align"
        ? await ops.align(body.id, { apply: !!body.apply, rebuildGaps: !!body.rebuildGaps, language: body.language || undefined, autoCommit: !!body.apply, onLog: log, signal: job.signal })
        : await ops.translate(body.id, { apply: !!body.apply, all: !!body.all, autoCommit: !!body.apply, onLog: log, signal: job.signal });
      const written = r.written || [];
      if (written.length) console.log(`  ✓ ${body.id}：${r.changes.join("、")}`);
      const { files, ...rest } = r;
      return send(res, 200, { ok: true, ...rest, written }, {}, p);
    } catch (e) {
      return sendApiError(res, e, p);
    } finally {
      job.done();
    }
  }
  if (p === "/api/publish" && req.method === "POST") {
    const { message, changelog } = await readJson(req);
    const msg = String(message || "").trim();
    if (!msg) return send(res, 400, { ok: false, error: "要寫 commit 訊息" }, {}, p);
    if (changelog !== undefined && changelog !== null && typeof changelog !== "string") throw badRequest("changelog 必須是字串");
    console.log(`  發布：${msg.split("\n")[0]}`);
    const r = await withWriteLock(() => ops.publish(msg, { changelog }));
    console.log(r.ok ? `  ✓ 已推上 ${BRANCH}：${r.head}` : `  ✗ ${r.error}`);
    return send(res, r.ok ? 200 : 409, r, {}, p);
  }
  return send(res, 404, { ok: false, error: "沒有這個 API" }, {}, p);
}

function serveStatic(req, res, url, rootReal) {
  if (req.method !== "GET" && req.method !== "HEAD") return send(res, 405, "不支援", {}, url.pathname);
  let rel;
  try { rel = decodeURIComponent(url.pathname).replace(/^\/+/, ""); } catch { return send(res, 400, "網址錯誤", {}, url.pathname); }
  if (rel.includes("\0")) return send(res, 400, "網址錯誤", {}, url.pathname);
  if (url.pathname === "/studio" || url.pathname === "/studio/") return send(res, 302, "", { Location: START_PAGE }, url.pathname);

  const file = path.resolve(rootReal, rel);
  if (file !== rootReal && !file.startsWith(rootReal + path.sep)) return send(res, 403, "不行", {}, url.pathname);
  const relLex = path.relative(rootReal, file).split(path.sep).join("/");

  let targetReal, stat;
  try {
    targetReal = fs.realpathSync(file);
    if (targetReal !== rootReal && !targetReal.startsWith(rootReal + path.sep)) return send(res, 403, "不行", {}, url.pathname);
    const relReal = path.relative(rootReal, targetReal).split(path.sep).join("/");
    if (!isAllowedStaticPath(relLex) || !isAllowedStaticPath(relReal)) return send(res, 404, "找不到", {}, url.pathname);

    stat = fs.statSync(targetReal);
    if (stat.isDirectory()) {
      if (!url.pathname.endsWith("/")) return send(res, 301, "", { Location: url.pathname + "/" + url.search }, url.pathname);
      const idxPath = path.join(targetReal, "index.html");
      targetReal = fs.realpathSync(idxPath);
      if (targetReal !== rootReal && !targetReal.startsWith(rootReal + path.sep)) return send(res, 403, "不行", {}, url.pathname);
      const idxRel = path.relative(rootReal, targetReal).split(path.sep).join("/");
      if (!isAllowedStaticPath(idxRel)) return send(res, 404, "找不到", {}, url.pathname);
      stat = fs.statSync(targetReal);
    }
    if (!stat.isFile()) return send(res, 404, "找不到", {}, url.pathname);
  } catch {
    return send(res, 404, "找不到", {}, url.pathname);
  }

  const contentType = MIME[path.extname(targetReal).toLowerCase()] || "application/octet-stream";
  const baseHeaders = {
    "Content-Type": contentType,
    "Accept-Ranges": "bytes",
    "Cache-Control": "no-store",
    ...securityHeaders(url.pathname)
  };

  let statusCode = 200;
  let start = 0;
  let end = stat.size - 1;
  const rangeHeader = req.headers.range;
  if (rangeHeader && stat.size > 0) {
    const m = /^bytes=(\d*)-(\d*)$/.exec(String(rangeHeader).trim());
    if (m) {
      const s = m[1] === "" ? undefined : Number(m[1]);
      const e = m[2] === "" ? undefined : Number(m[2]);
      if (s === undefined && e !== undefined && e > 0) {
        start = Math.max(0, stat.size - e);
        end = stat.size - 1;
      } else if (s !== undefined) {
        start = s;
        end = e !== undefined ? Math.min(e, stat.size - 1) : stat.size - 1;
      } else {
        res.writeHead(416, { ...baseHeaders, "Content-Range": `bytes */${stat.size}` });
        res.end();
        return;
      }
      if (start > end || start >= stat.size) {
        res.writeHead(416, { ...baseHeaders, "Content-Range": `bytes */${stat.size}` });
        res.end();
        return;
      }
      statusCode = 206;
      baseHeaders["Content-Range"] = `bytes ${start}-${end}/${stat.size}`;
    }
  }

  const contentLength = stat.size === 0 ? 0 : end - start + 1;
  const headers = { ...baseHeaders, "Content-Length": String(contentLength) };

  if (req.method === "HEAD" || stat.size === 0) {
    res.writeHead(statusCode, headers);
    res.end();
    return;
  }

  const stream = fs.createReadStream(targetReal, { start, end });
  const cleanup = () => { if (!stream.destroyed) stream.destroy(); };
  res.on("close", cleanup);
  stream.on("error", err => {
    res.off("close", cleanup);
    if (!res.headersSent) {
      send(res, err.code === "ENOENT" ? 404 : 500, err.code === "ENOENT" ? "找不到" : "讀取失敗", {}, url.pathname);
    } else {
      res.destroy(err);
    }
  });
  stream.once("open", () => {
    if (res.destroyed || res.writableEnded) { cleanup(); return; }
    res.writeHead(statusCode, headers);
    stream.pipe(res);
  });
}

export function createStudioServer({ port = PORT, rootDir = root, ops } = {}) {
  const activeOps = ops ? { ...DEFAULT_OPS, ...ops } : DEFAULT_OPS;
  if (port !== 0 && (!Number.isInteger(port) || port < 1 || port > 65535)) {
    throw new Error(`無效的連接埠：${port}`);
  }
  const rootReal = fs.realpathSync(rootDir);
  const activeJobs = new Map();

  const server = http.createServer(async (req, res) => {
    const activePort = port > 0 ? port : (server.address()?.port || req.socket?.localPort || PORT);
    const rawPathname = String(req.url || "/").split("?")[0];
    if (!trusted(req, activePort)) return send(res, 403, "只接受本機工作站的請求", {}, rawPathname);
    let url;
    try {
      url = new URL(req.url, `http://${req.headers.host}`);
    } catch {
      return send(res, 400, { ok: false, error: "網址格式錯誤" }, {}, rawPathname);
    }
    try {
      if (url.pathname.startsWith("/api/")) return await api(req, res, url, activeOps, activeJobs);
      return serveStatic(req, res, url, rootReal);
    } catch (e) {
      if (!res.headersSent) sendApiError(res, e, url.pathname);
    }
  });
  server.on("close", () => {
    for (const j of activeJobs.values()) j.controller.abort(new Error("server closing"));
    activeJobs.clear();
  });
  server.requestTimeout = 0;
  return server;
}

function openBrowser(u) {
  const [cmd, a] = process.platform === "win32" ? ["cmd", ["/c", "start", "", u]] : process.platform === "darwin" ? ["open", [u]] : ["xdg-open", [u]];
  spawn(cmd, a, { stdio: "ignore", detached: true, windowsHide: true }).on("error", () => {}).unref();
}

const isMain = Boolean(process.argv[1] && path.resolve(process.argv[1]) === fileURLToPath(import.meta.url));
if (isMain) {
  if (!Number.isInteger(PORT) || PORT < 1 || PORT > 65535) {
    console.error(`無效的連接埠：${rawPort}（必須是 1–65535 的整數）`);
    process.exit(1);
  }
  const server = createStudioServer({ port: PORT, rootDir: root });
  const startUrl = `http://localhost:${PORT}${START_PAGE}`;
  server.on("error", async e => {
    if (e.code !== "EADDRINUSE") throw e;
    // 已經開著一個工作站：直接打開瀏覽器就好
    const r = await fetch(`http://127.0.0.1:${PORT}/api/health`).then(res => res.json()).catch(() => null);
    if (r && r.app === "ado-studio") {
      console.log(`工作站已經在跑了：${startUrl}`);
      if (args.includes("--open")) openBrowser(startUrl);
      process.exit(0);
    }
    console.error(`連接埠 ${PORT} 被別的程式占用了，可以用 --port 換一個，例如：node tools/studio/server.mjs --port 5179`);
    process.exit(1);
  });

  const shutdown = () => {
    cleanupChildren();
    server.closeAllConnections?.();
    server.close(() => process.exit(0));
    setTimeout(() => process.exit(0), 500).unref();
  };
  process.on("SIGINT", shutdown);
  process.on("SIGTERM", shutdown);

  server.listen(PORT, HOST, () => {
    console.log(`Ado 新歌工作站：${startUrl}`);
    console.log(`網站預覽：http://localhost:${PORT}/`);
    console.log("關掉這個視窗就會停止。\n");
    if (args.includes("--open")) openBrowser(startUrl);
  });
}
