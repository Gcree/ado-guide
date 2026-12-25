import fs from "node:fs";
import path from "node:path";
import { createRequire } from "node:module";
import { fileURLToPath } from "node:url";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const require = createRequire(import.meta.url);

const karaoke = require(path.join(root, "karaoke-sources.js"));
const { SONGS } = require(path.join(root, "songs.js"));
const LYRICS = require(path.join(root, "song-lyrics.js"));

function parseArgs(argv) {
  const opts = {
    songs: null,
    skipExisting: false,
    wordOnly: false,
    pretty: false,
    workerUrl: process.env.KARAOKE_WORKER_URL || "",
    help: false
  };
  for (let i = 0; i < argv.length; i++) {
    const arg = argv[i];
    if (arg === "--help" || arg === "-h") {
      opts.help = true;
    } else if (arg === "--skip-existing") {
      opts.skipExisting = true;
    } else if (arg === "--word-only") {
      opts.wordOnly = true;
    } else if (arg === "--pretty") {
      opts.pretty = true;
    } else if (arg === "--songs" && i + 1 < argv.length) {
      const ids = argv[++i].split(",").map(s => s.trim()).filter(Boolean);
      opts.songs = new Set([...(opts.songs || []), ...ids]);
    } else if (arg.startsWith("--songs=")) {
      const ids = arg.slice("--songs=".length).split(",").map(s => s.trim()).filter(Boolean);
      opts.songs = new Set([...(opts.songs || []), ...ids]);
    } else if (arg === "--worker" && i + 1 < argv.length) {
      opts.workerUrl = argv[++i].trim();
    } else if (arg.startsWith("--worker=")) {
      opts.workerUrl = arg.slice("--worker=".length).trim();
    } else {
      console.error(`未知選項: ${arg}`);
      process.exit(1);
    }
  }
  return opts;
}

const cli = parseArgs(process.argv.slice(2));
if (cli.help) {
  console.log(`用法: node scripts/build-karaoke-cache.mjs [選項]

選項:
  --songs <id1,id2>   只抓取指定的歌曲 ID（以逗號分隔）
  --skip-existing     跳過 karaoke-cache.json 既有曲目（搭配 --word-only 時只跳過既有逐字快取）
  --word-only         只接受逐字時間軸（granularity === "word"），略過 LRCLIB 逐行來源
  --worker <url>      指定開源多來源 Worker URL（亦可設 KARAOKE_WORKER_URL 環境變數）
  --pretty            以縮排格式輸出 JSON（預設輸出精簡 JSON）
  -h, --help          顯示說明`);
  process.exit(0);
}

const cacheFile = path.join(root, "karaoke-cache.json");
let existing = {};
if (fs.existsSync(cacheFile)) {
  try {
    const parsed = JSON.parse(fs.readFileSync(cacheFile, "utf8"));
    if (parsed && typeof parsed === "object" && !Array.isArray(parsed)) existing = parsed;
  } catch (err) {
    console.warn(`⚠ 無法讀取現有 karaoke-cache.json（${err.message}），將從空快取開始`);
  }
}

const songById = new Map(SONGS.map(s => [s.id, s]));
let targetSongs = SONGS;
if (cli.songs) {
  const unknown = [...cli.songs].filter(id => !songById.has(id));
  if (unknown.length) {
    console.warn(`⚠ 找不到以下歌曲 ID，將忽略: ${unknown.join(", ")}`);
  }
  targetSongs = SONGS.filter(s => cli.songs.has(s.id));
}

const modeTags = [
  cli.songs ? `指定 ${targetSongs.length} 首` : `全部 ${targetSongs.length} 首`,
  cli.skipExisting ? "skip-existing" : null,
  cli.wordOnly ? "word-only" : null,
  cli.workerUrl ? "worker" : null
].filter(Boolean).join(", ");

console.log(`=== 開始為 ${targetSongs.length} 首歌曲抓取並校對卡拉OK檔案 (${modeTags}) ===\n`);

const lyricsById = new Map(LYRICS.map(l => [l.id, l]));
const results = [];
const bundled = { ...existing };

// 依序處理，每次間隔 120ms 避免觸發 API 限流
for (let i = 0; i < targetSongs.length; i++) {
  const song = targetSongs[i];
  const lyricData = lyricsById.get(song.id);
  const prevEntry = Object.hasOwn(existing, song.id) ? existing[song.id] : null;
  const hadExisting = Boolean(prevEntry);
  const hadWordExisting = hadExisting && prevEntry.granularity === "word";

  if (!lyricData || !Array.isArray(lyricData.lyrics) || lyricData.lyrics.length === 0) {
    results.push({ id: song.id, title: song.ja, status: "no_lyrics" });
    continue;
  }

  if (cli.skipExisting && (cli.wordOnly ? hadWordExisting : hadExisting)) {
    console.log(`[${i + 1}/${targetSongs.length}] ${song.ja} (${song.id})... ⏭ 略過（已有${hadWordExisting ? "逐字" : ""}快取）`);
    results.push({ id: song.id, title: song.ja, status: "skipped", granularity: prevEntry.granularity, preserved: true });
    continue;
  }

  process.stdout.write(`[${i + 1}/${targetSongs.length}] ${song.ja} (${song.id})... `);

  try {
    const loadOpts = { timeoutMs: 8000, wordOnly: cli.wordOnly };
    if (cli.workerUrl) loadOpts.workerUrl = cli.workerUrl;
    const timed = await karaoke.load({ id: song.id, ja: song.ja, dur: lyricData.duration }, loadOpts);

    if (timed) {
      if (cli.wordOnly && timed.granularity !== "word") {
        console.log(`- 非逐字來源（${timed.granularity}），已略過${hadExisting ? "（保留既有快取）" : ""}`);
        results.push({ id: song.id, title: song.ja, status: "skipped_line", source: timed.source, preserved: hadExisting });
      } else if (hadWordExisting && timed.granularity !== "word") {
        console.log(`- 取得逐行來源，保留既有逐字快取`);
        results.push({ id: song.id, title: song.ja, status: "preserved_word", source: prevEntry.source, granularity: "word", preserved: true });
      } else {
        const aligned = karaoke.alignToLocalLyrics(timed, lyricData.lyrics);
        if (aligned) {
          const rate = (aligned.matchedLines / aligned.totalLines * 100).toFixed(1);
          const offset = aligned.offset.toFixed(2);
          console.log(`✓ 成功！[${timed.granularity}] 來源: ${timed.source} | 匹配: ${aligned.matchedLines}/${aligned.totalLines} (${rate}%) | 偏移: ${offset}s`);

          bundled[song.id] = timed;
          results.push({
            id: song.id,
            title: song.ja,
            status: "success",
            source: timed.source,
            granularity: timed.granularity,
            matched: aligned.matchedLines,
            total: aligned.totalLines,
            rate: Number(rate),
            offset: Number(offset)
          });
        } else {
          console.log(`⚠ 已取得時間檔，但歌詞對齊未達門檻${hadExisting ? "（保留既有快取）" : "（將採用行估算同步）"}`);
          results.push({ id: song.id, title: song.ja, status: "align_failed", source: timed.source, preserved: hadExisting });
        }
      }
    } else {
      console.log(`- 無${cli.wordOnly ? "逐字" : "開源"}卡拉OK檔${hadExisting ? "（保留既有快取）" : "（將採用本地行時間同步）"}`);
      results.push({ id: song.id, title: song.ja, status: "miss", preserved: hadExisting });
    }
  } catch (err) {
    console.log(`✗ 錯誤: ${err.message}${hadExisting ? "（保留既有快取）" : ""}`);
    results.push({ id: song.id, title: song.ja, status: "error", error: err.message, preserved: hadExisting });
  }

  if (i + 1 < targetSongs.length) {
    await new Promise(r => setTimeout(r, 120));
  }
}

// 原子寫入快取檔案，避免中途中斷留下毀損 JSON（預設精簡 JSON 減少體積）
const serialized = cli.pretty ? JSON.stringify(bundled, null, 2) : JSON.stringify(bundled);
const tmpFile = `${cacheFile}.${process.pid}.${Date.now()}.tmp`;
try {
  fs.writeFileSync(tmpFile, serialized);
  fs.renameSync(tmpFile, cacheFile);
} catch (err) {
  if (fs.existsSync(tmpFile)) fs.unlinkSync(tmpFile);
  throw err;
}

const successResults = results.filter(r => r.status === "success");
const wordSuccessCount = successResults.filter(r => r.granularity === "word").length;
const skippedCount = results.filter(r => r.status === "skipped").length;
const totalCount = results.length;
const totalCached = Object.keys(bundled).length;
const totalWordCached = Object.values(bundled).filter(e => e && e.granularity === "word").length;

console.log("\n==========================================");
console.log(`校對完成！本次處理 ${totalCount} 首歌曲：`);
console.log(`  ✓ 成功對齊卡拉OK：${successResults.length} 首（逐字 ${wordSuccessCount} / 逐行 ${successResults.length - wordSuccessCount}）`);
if (skippedCount) console.log(`  ⏭ 略過既有快取：${skippedCount} 首`);
console.log(`  - 保留既有快取：${results.filter(r => r.preserved).length} 首`);
console.log(`  - 快取總計：${totalCached} 首（逐字 ${totalWordCached} / 逐行 ${totalCached - totalWordCached}，${(Buffer.byteLength(serialized, "utf8") / 1024).toFixed(1)} KB）`);
console.log(`已輸出完整快取檔至: ${path.relative(root, cacheFile)}`);
console.log("==========================================");
