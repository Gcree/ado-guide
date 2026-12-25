#!/usr/bin/env node
// 從 YouTube MV（或 --live 現場版）抽取每秒 2 格的舞台主色、副色與亮度時間軸，輸出到 video-colors/<id>.json 與 video-colors/index.json
// 用法：
//   node scripts/extract-video-colors.mjs                              預設跑前 20 首有 yt 的歌
//   node scripts/extract-video-colors.mjs --top 20 --songs hibana      前 20 首加上 hibana
//   node scripts/extract-video-colors.mjs --songs show,hibana          指定歌曲 ID
//   node scripts/extract-video-colors.mjs --all --concurrency 4        全部有 yt 的歌
//   node scripts/extract-video-colors.mjs --live --all                 全部有 liveVideo.yt 的現場版
//   node scripts/extract-video-colors.mjs --skip-existing              跳過已存在的檔案

import fs from "node:fs";
import os from "node:os";
import path from "node:path";
import vm from "node:vm";
import { spawn } from "node:child_process";
import { fileURLToPath } from "node:url";

const __filename = fileURLToPath(import.meta.url);
const ROOT = path.resolve(path.dirname(__filename), "..");
const SONGS_PATH = path.join(ROOT, "songs.js");
const OUT_DIR = path.join(ROOT, "video-colors");
const INDEX_PATH = path.join(OUT_DIR, "index.json");

const FPS = 2;
const WIDTH = 16;
const HEIGHT = 9;
const FRAME_BYTES = WIDTH * HEIGHT * 3; // 432 bytes (rgb24)
const CUT_LUMA_DELTA = 0.32;

function parseArgs(argv) {
  const opts = {
    songs: [],
    top: null,
    all: false,
    live: false,
    concurrency: 4,
    skipExisting: false,
    help: false
  };
  for (let i = 0; i < argv.length; i++) {
    const arg = argv[i];
    if (arg === "--help" || arg === "-h") {
      opts.help = true;
    } else if (arg === "--all") {
      opts.all = true;
    } else if (arg === "--live") {
      opts.live = true;
    } else if (arg === "--skip-existing") {
      opts.skipExisting = true;
    } else if (arg === "--songs" || arg.startsWith("--songs=")) {
      const val = arg.includes("=") ? arg.slice(arg.indexOf("=") + 1) : argv[++i];
      if (!val) throw new Error("--songs 需要提供至少一個歌曲 ID");
      opts.songs.push(...val.split(",").map(s => s.trim()).filter(Boolean));
    } else if (arg === "--top" || arg.startsWith("--top=")) {
      const val = arg.includes("=") ? arg.slice(arg.indexOf("=") + 1) : argv[++i];
      const n = Number.parseInt(val, 10);
      if (!Number.isFinite(n) || n <= 0) throw new Error(`--top 需要正整數，收到：${val}`);
      opts.top = n;
    } else if (arg === "--concurrency" || arg.startsWith("--concurrency=")) {
      const val = arg.includes("=") ? arg.slice(arg.indexOf("=") + 1) : argv[++i];
      const n = Number.parseInt(val, 10);
      if (!Number.isFinite(n) || n <= 0) throw new Error(`--concurrency 需要正整數，收到：${val}`);
      opts.concurrency = n;
    } else {
      throw new Error(`未知參數：${arg}`);
    }
  }
  if (!opts.all && opts.top === null && opts.songs.length === 0) {
    opts.top = 20;
  }
  return opts;
}

function loadSongs() {
  const code = fs.readFileSync(SONGS_PATH, "utf8");
  const ctx = {};
  ctx.globalThis = ctx;
  ctx.self = ctx;
  vm.runInNewContext(code, ctx, { filename: SONGS_PATH });
  const list = ctx.ADO_SONGS?.SONGS;
  if (!Array.isArray(list)) {
    throw new Error("無法從 songs.js 讀取 ADO_SONGS.SONGS");
  }
  return list;
}

function findInPath(name, envPath = process.env.PATH || "") {
  const dirs = envPath.split(path.delimiter).filter(Boolean);
  const exts = process.platform === "win32"
    ? (process.env.PATHEXT || ".EXE;.CMD;.BAT").split(";").filter(Boolean)
    : [""];
  for (const dir of dirs) {
    for (const ext of exts) {
      const candidate = path.join(dir, name + ext);
      try {
        fs.accessSync(candidate, fs.constants.X_OK);
        if (fs.statSync(candidate).isFile()) return candidate;
      } catch {
        // try next
      }
    }
  }
  return null;
}

function resolveBin(candidates, fallbackName, { preferPath = false } = {}) {
  if (preferPath) {
    const inPath = findInPath(fallbackName);
    if (inPath) return inPath;
  }
  for (const p of candidates) {
    try {
      fs.accessSync(p, fs.constants.X_OK);
      return p;
    } catch {
      // try next
    }
  }
  return (!preferPath && findInPath(fallbackName)) || fallbackName;
}

const YT_DLP_BIN = resolveBin(
  [path.join(ROOT, "tools/studio/py/.venv/bin/yt-dlp")],
  "yt-dlp"
);
const FFMPEG_BIN = resolveBin(
  ["/opt/homebrew/bin/ffmpeg", "/usr/local/bin/ffmpeg"],
  "ffmpeg",
  { preferPath: true }
);

function execBinary(bin, args, { timeoutMs = 120_000, collectBinary = false } = {}) {
  return new Promise((resolve, reject) => {
    const proc = spawn(bin, args, { stdio: ["ignore", "pipe", "pipe"] });
    const outChunks = [];
    const errChunks = [];
    let settled = false;
    let killTimer = null;

    const timer = setTimeout(() => {
      if (settled) return;
      proc.kill("SIGTERM");
      killTimer = setTimeout(() => proc.kill("SIGKILL"), 2000);
      settled = true;
      reject(new Error(`${path.basename(bin)} 逾時（${Math.round(timeoutMs / 1000)}s）`));
    }, timeoutMs);

    proc.stdout.on("data", chunk => outChunks.push(chunk));
    proc.stderr.on("data", chunk => errChunks.push(chunk));

    proc.on("error", err => {
      if (settled) return;
      settled = true;
      clearTimeout(timer);
      if (killTimer) clearTimeout(killTimer);
      reject(err);
    });

    proc.on("close", code => {
      if (settled) return;
      settled = true;
      clearTimeout(timer);
      if (killTimer) clearTimeout(killTimer);
      const stdout = Buffer.concat(outChunks);
      const stderr = Buffer.concat(errChunks).toString("utf8").trim();
      if (code !== 0) {
        const msg = stderr.split(/\r?\n/).slice(-3).join(" | ") || `exit code ${code}`;
        reject(new Error(`${path.basename(bin)} 失敗（${code}）：${msg}`));
        return;
      }
      resolve(collectBinary ? stdout : stdout.toString("utf8"));
    });
  });
}

function clamp01(v) {
  return v < 0 ? 0 : v > 1 ? 1 : v;
}

function rgbToHex(r, g, b) {
  const toByte = v => Math.max(0, Math.min(255, Math.round(clamp01(v) * 255)))
    .toString(16)
    .padStart(2, "0");
  return `#${toByte(r)}${toByte(g)}${toByte(b)}`;
}

/**
 * 分析單一 16×9 rgb24 影格（432 bytes），計算平均亮度與主／副舞台色。
 */
function analyzeFrame(buf, frameOffset) {
  const pixelCount = WIDTH * HEIGHT;
  let lumaSum = 0;
  let pR = 0, pG = 0, pB = 0, pW = 0;

  for (let i = 0; i < pixelCount; i++) {
    const idx = frameOffset + i * 3;
    const r = buf[idx] / 255;
    const g = buf[idx + 1] / 255;
    const b = buf[idx + 2] / 255;
    const pxLuma = 0.2126 * r + 0.7152 * g + 0.0722 * b;
    lumaSum += pxLuma;

    const max = Math.max(r, g, b);
    const min = Math.min(r, g, b);
    // 過濾極暗底噪（< 8/255），避免純黑壓縮雜訊被算出高飽和度
    const sat = max < 0.03 ? 0 : (max - min) / max;
    const weight = 0.25 + sat * sat * 2.5;

    pR += r * weight;
    pG += g * weight;
    pB += b * weight;
    pW += weight;
  }

  const luma = lumaSum / pixelCount;
  let pr = pW > 0 ? pR / pW : 0;
  let pg = pW > 0 ? pG / pW : 0;
  let pb = pW > 0 ? pB / pW : 0;

  // 先找對比副色：先求最大色差以適應低對比或單色畫面
  let maxDiff = 0;
  const diffs = new Float32Array(pixelCount);
  for (let i = 0; i < pixelCount; i++) {
    const idx = frameOffset + i * 3;
    const r = buf[idx] / 255;
    const g = buf[idx + 1] / 255;
    const b = buf[idx + 2] / 255;
    const d = Math.hypot(r - pr, g - pg, b - pb);
    diffs[i] = d;
    if (d > maxDiff) maxDiff = d;
  }

  let ar = pr, ag = pg, ab = pb;
  if (maxDiff >= 0.10) {
    const diffThreshold = Math.max(0.15, maxDiff * 0.45);
    let aR = 0, aG = 0, aB = 0, aW = 0;
    for (let i = 0; i < pixelCount; i++) {
      const d = diffs[i];
      if (d < diffThreshold) continue;
      const idx = frameOffset + i * 3;
      const r = buf[idx] / 255;
      const g = buf[idx + 1] / 255;
      const b = buf[idx + 2] / 255;
      const pxLuma = 0.2126 * r + 0.7152 * g + 0.0722 * b;
      const max = Math.max(r, g, b);
      const min = Math.min(r, g, b);
      const sat = max < 0.03 ? 0 : (max - min) / max;
      const w = d * d * (0.2 + sat * sat * 2.5) * (0.15 + pxLuma * 1.5);
      aR += r * w;
      aG += g * w;
      aB += b * w;
      aW += w;
    }
    if (aW > 1e-6) {
      ar = aR / aW;
      ag = aG / aW;
      ab = aB / aW;
    }
  }

  // 極暗畫面（luma < 0.04）壓暗成深色，避免少量高飽和亮點撐亮淡出黑屏
  if (luma < 0.04) {
    const darkScale = clamp01(luma / 0.04);
    pr *= darkScale;
    pg *= darkScale;
    pb *= darkScale;
    ar *= darkScale;
    ag *= darkScale;
    ab *= darkScale;
  }

  return { pr, pg, pb, ar, ag, ab, luma };
}

/**
 * 輕微 3 格時序平滑（權重 [0.2, 0.6, 0.2]）；相鄰 |Δluma| > 0.32 視為切鏡／閃白，不跨鏡平滑。
 */
function smoothFrames(rawFrames) {
  const n = rawFrames.length;
  const out = new Array(n);
  for (let i = 0; i < n; i++) {
    const cur = rawFrames[i];
    let wSum = 0.6;
    let pr = cur.pr * 0.6, pg = cur.pg * 0.6, pb = cur.pb * 0.6;
    let ar = cur.ar * 0.6, ag = cur.ag * 0.6, ab = cur.ab * 0.6;
    let luma = cur.luma * 0.6;

    if (i > 0) {
      const prev = rawFrames[i - 1];
      if (Math.abs(cur.luma - prev.luma) <= CUT_LUMA_DELTA) {
        wSum += 0.2;
        pr += prev.pr * 0.2; pg += prev.pg * 0.2; pb += prev.pb * 0.2;
        ar += prev.ar * 0.2; ag += prev.ag * 0.2; ab += prev.ab * 0.2;
        luma += prev.luma * 0.2;
      }
    }
    if (i < n - 1) {
      const next = rawFrames[i + 1];
      if (Math.abs(next.luma - cur.luma) <= CUT_LUMA_DELTA) {
        wSum += 0.2;
        pr += next.pr * 0.2; pg += next.pg * 0.2; pb += next.pb * 0.2;
        ar += next.ar * 0.2; ag += next.ag * 0.2; ab += next.ab * 0.2;
        luma += next.luma * 0.2;
      }
    }

    const primaryHex = rgbToHex(pr / wSum, pg / wSum, pb / wSum);
    const accentHex = rgbToHex(ar / wSum, ag / wSum, ab / wSum);
    const lumaRounded = Math.round(clamp01(luma / wSum) * 100) / 100;
    out[i] = [primaryHex, accentHex, lumaRounded];
  }
  return out;
}

function cleanupTempFiles(prefix) {
  const dir = path.dirname(prefix);
  const base = path.basename(prefix);
  try {
    for (const name of fs.readdirSync(dir)) {
      if (name.startsWith(base)) {
        fs.rmSync(path.join(dir, name), { force: true });
      }
    }
  } catch {
    // ignore cleanup errors
  }
}

function buildFfmpegArgs(input, task, vf) {
  const args = ["-loglevel", "error"];
  if (task.start !== null && task.start > 0) {
    args.push("-ss", String(task.start));
  }
  args.push("-i", input);
  const startSec = task.start ?? 0;
  if (task.end !== null && task.end > startSec) {
    args.push("-t", String(task.end - startSec));
  }
  args.push("-vf", vf, "-f", "rawvideo", "-pix_fmt", "rgb24", "pipe:1");
  return args;
}

function createTmpCache(tasks) {
  const remainingByYt = new Map();
  for (const t of tasks) {
    remainingByYt.set(t.yt, (remainingByYt.get(t.yt) ?? 0) + 1);
  }
  const downloads = new Map();
  const prefixes = new Set();
  const tmpDir = os.tmpdir();

  function tmpPrefixFor(yt) {
    return path.join(tmpDir, `ado-color-yt-${yt}`);
  }

  async function acquire(yt, watchUrl, formatSel, streamErr) {
    if (!downloads.has(yt)) {
      const prefix = tmpPrefixFor(yt);
      prefixes.add(prefix);
      const outTpl = `${prefix}.%(ext)s`;
      const downloadPromise = (async () => {
        cleanupTempFiles(prefix);
        await execBinary(
          YT_DLP_BIN,
          ["-f", formatSel, "--no-playlist", "--force-overwrites", "-o", outTpl, watchUrl],
          { timeoutMs: 300_000 }
        );
        const base = path.basename(prefix) + ".";
        const match = fs.readdirSync(tmpDir).find(n => n.startsWith(base) && !n.endsWith(".part"));
        if (!match) {
          throw new Error(`找不到下載暫存檔（原串流錯誤：${streamErr.message}）`);
        }
        return path.join(tmpDir, match);
      })();
      downloads.set(yt, downloadPromise);
    }
    try {
      return await downloads.get(yt);
    } catch (err) {
      downloads.delete(yt);
      throw err;
    }
  }

  function release(yt) {
    const left = (remainingByYt.get(yt) ?? 1) - 1;
    remainingByYt.set(yt, left);
    if (left <= 0) {
      downloads.delete(yt);
      cleanupTempFiles(tmpPrefixFor(yt));
    }
  }

  function cleanupAll() {
    for (const prefix of prefixes) {
      cleanupTempFiles(prefix);
    }
  }

  return { acquire, release, cleanupAll };
}

async function extractRawFrames(task, tmpCache) {
  const watchUrl = `https://www.youtube.com/watch?v=${task.yt}`;
  const formatSel = "worstvideo[height<=240]/worstvideo/worst";
  const vf = `fps=${FPS},scale=${WIDTH}:${HEIGHT}:flags=area`;

  // 1) 優先直接拿串流網址餵給 ffmpeg，避免寫磁碟
  try {
    const urlOut = await execBinary(
      YT_DLP_BIN,
      ["-f", formatSel, "--no-playlist", "-g", watchUrl],
      { timeoutMs: 45_000 }
    );
    const streamUrl = urlOut.split(/\r?\n/).map(s => s.trim()).find(Boolean);
    if (!streamUrl) throw new Error("yt-dlp -g 未回傳串流網址");

    const raw = await execBinary(
      FFMPEG_BIN,
      buildFfmpegArgs(streamUrl, task, vf),
      { timeoutMs: 180_000, collectBinary: true }
    );
    if (raw.length >= FRAME_BYTES) {
      return { raw, mode: "stream" };
    }
    throw new Error(`串流僅取得 ${raw.length} bytes（不足 1 格）`);
  } catch (streamErr) {
    // 2) 串流失敗時，退回下載暫存檔到 /tmp（相同 yt 共用同一份暫存檔）再切片抽完刪除
    const inputFile = await tmpCache.acquire(task.yt, watchUrl, formatSel, streamErr);
    const raw = await execBinary(
      FFMPEG_BIN,
      buildFfmpegArgs(inputFile, task, vf),
      { timeoutMs: 120_000, collectBinary: true }
    );
    if (raw.length < FRAME_BYTES) {
      throw new Error(`暫存檔僅取得 ${raw.length} bytes`);
    }
    return { raw, mode: "fallback" };
  }
}

function writeJsonAtomic(filePath, data) {
  const tmp = `${filePath}.${process.pid}.${Date.now()}.tmp`;
  fs.writeFileSync(tmp, JSON.stringify(data));
  fs.renameSync(tmp, filePath);
}

async function processSong(task, tmpCache) {
  const { raw, mode } = await extractRawFrames(task, tmpCache);
  const frameCount = Math.floor(raw.length / FRAME_BYTES);
  const rawFrames = new Array(frameCount);
  for (let i = 0; i < frameCount; i++) {
    rawFrames[i] = analyzeFrame(raw, i * FRAME_BYTES);
  }
  const f = smoothFrames(rawFrames);
  const dur = Math.round((frameCount / FPS) * 100) / 100;
  const payload = { id: task.id, yt: task.yt };
  if (task.src) payload.src = task.src;
  if (task.start !== null) payload.start = task.start;
  if (task.end !== null) payload.end = task.end;
  payload.fps = FPS;
  payload.dur = dur;
  payload.f = f;
  const outPath = path.join(OUT_DIR, `${task.id}.json`);
  writeJsonAtomic(outPath, payload);
  return { frameCount, dur, mode, bytes: fs.statSync(outPath).size };
}

function writeIndex() {
  const songs = fs.readdirSync(OUT_DIR)
    .filter(name => name.endsWith(".json") && name !== "index.json")
    .map(name => name.slice(0, -5))
    .sort((a, b) => a.localeCompare(b));
  writeJsonAtomic(INDEX_PATH, { songs });
  return songs;
}

function toTask(song, live) {
  if (live) {
    const lv = song.liveVideo;
    const start = typeof lv?.start === "number" && Number.isFinite(lv.start) ? lv.start : null;
    const end = typeof lv?.end === "number" && Number.isFinite(lv.end) ? lv.end : null;
    return {
      id: `${song.id}-live`,
      yt: lv.yt.trim(),
      src: "live",
      start,
      end
    };
  }
  return {
    id: song.id,
    yt: song.yt.trim(),
    src: null,
    start: null,
    end: null
  };
}

function hasTargetYt(song, live) {
  if (live) {
    return Boolean(song?.liveVideo && typeof song.liveVideo.yt === "string" && song.liveVideo.yt.trim().length > 0);
  }
  return typeof song?.yt === "string" && song.yt.trim().length > 0;
}

function selectSongs(allSongs, opts) {
  const withYt = allSongs.filter(s => hasTargetYt(s, opts.live));
  const byId = new Map(allSongs.map(s => [s.id, s]));
  const picked = [];
  const seen = new Set();

  const addSong = s => {
    if (!s || seen.has(s.id)) return;
    seen.add(s.id);
    picked.push(toTask(s, opts.live));
  };

  if (opts.all) {
    for (const s of withYt) addSong(s);
    return picked;
  }

  if (opts.top !== null) {
    for (const s of withYt.slice(0, opts.top)) addSong(s);
  }

  for (const rawId of opts.songs) {
    const lookupId = opts.live && !byId.has(rawId) && rawId.endsWith("-live")
      ? rawId.slice(0, -5)
      : rawId;
    const s = byId.get(lookupId);
    if (!s) {
      console.warn(`! 找不到歌曲 ID：${rawId}`);
      continue;
    }
    if (!hasTargetYt(s, opts.live)) {
      console.warn(`! [${rawId}] 沒有 ${opts.live ? "liveVideo.yt" : "yt"} 欄位，略過`);
      continue;
    }
    addSong(s);
  }

  return picked;
}

async function main() {
  const opts = parseArgs(process.argv.slice(2));
  if (opts.help) {
    console.log(`用法：node scripts/extract-video-colors.mjs [選項]
  --songs id1,id2,...   指定歌曲 ID（可與 --top 並用）
  --top N               挑前 N 首有 yt 的歌（未指定任何篩選時預設 20）
  --all                 全部有 yt 的歌
  --live                改抽 liveVideo.yt，輸出為 <id>-live.json
  --concurrency N       平行處理數量（預設 4）
  --skip-existing       跳過已存在的 video-colors/<id>.json`);
    return;
  }

  fs.mkdirSync(OUT_DIR, { recursive: true });
  const allSongs = loadSongs();
  const targets = selectSongs(allSongs, opts);

  if (targets.length === 0) {
    console.log("沒有符合條件的歌曲。");
    writeIndex();
    return;
  }

  const queue = [];
  let skipped = 0;
  for (const s of targets) {
    const outPath = path.join(OUT_DIR, `${s.id}.json`);
    if (opts.skipExisting && fs.existsSync(outPath)) {
      skipped++;
      continue;
    }
    queue.push(s);
  }

  console.log(`目標 ${targets.length} 首（跳過既有 ${skipped} 首，待抽 ${queue.length} 首），concurrency=${opts.concurrency}`);
  console.log(`工具：yt-dlp=${YT_DLP_BIN}，ffmpeg=${FFMPEG_BIN}`);

  const tmpCache = createTmpCache(queue);
  const succeeded = [];
  const failed = [];
  let cursor = 0;

  async function worker() {
    while (true) {
      const idx = cursor++;
      if (idx >= queue.length) break;
      const song = queue[idx];
      const tag = `[${idx + 1}/${queue.length}] ${song.id}`;
      try {
        const res = await processSong(song, tmpCache);
        succeeded.push({ id: song.id, ...res });
        console.log(`✓ ${tag.padEnd(28)} ${res.frameCount} 格 (${res.dur}s, ${(res.bytes / 1024).toFixed(1)} KB, ${res.mode})`);
      } catch (err) {
        failed.push({ id: song.id, yt: song.yt, error: err.message });
        console.error(`✗ ${tag.padEnd(28)} ${err.message}`);
      } finally {
        tmpCache.release(song.yt);
      }
    }
  }

  try {
    const workers = Array.from({ length: Math.min(opts.concurrency, queue.length) }, () => worker());
    await Promise.all(workers);
  } finally {
    tmpCache.cleanupAll();
  }

  const indexSongs = writeIndex();
  console.log(`\n完成：成功 ${succeeded.length} 首，跳過 ${skipped} 首，失敗 ${failed.length} 首；index.json 共 ${indexSongs.length} 首`);
  if (failed.length > 0) {
    console.log("失敗清單：");
    for (const f of failed) {
      console.log(`  - ${f.id} (${f.yt}): ${f.error}`);
    }
  }
}

export {
  WIDTH,
  HEIGHT,
  FRAME_BYTES,
  CUT_LUMA_DELTA,
  clamp01,
  rgbToHex,
  analyzeFrame,
  smoothFrames,
  parseArgs,
  buildFfmpegArgs,
  writeJsonAtomic,
  findInPath,
  resolveBin
};

if (process.argv[1] && path.resolve(process.argv[1]) === __filename) {
  main().catch(err => {
    console.error(err);
    process.exit(1);
  });
}
