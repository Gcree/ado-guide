// 工作站的核心操作：介面（server.mjs）和命令列（cli.mjs）都用這一份，所以人按按鈕和 Claude 下指令做的事一模一樣
// 每個「改資料」的操作都只回傳「要寫的檔案內容＋變更摘要」，由 commit() 一次寫入；dryRun 時只回報不寫
// 寫入規則在同一個資料夾的 lyrics-store.js、song-meta-store.js：只改碰到的那幾行，排版不對就丟錯不冒險
import fs from "node:fs";
import crypto from "node:crypto";
import path from "node:path";
import { AsyncLocalStorage } from "node:async_hooks";
import { spawn } from "node:child_process";
import { createRequire } from "node:module";
import { fileURLToPath } from "node:url";

const require = createRequire(import.meta.url);
const here = path.dirname(fileURLToPath(import.meta.url));
export const root = path.resolve(here, "../..");
const STUDIO_PY = path.join(here, "py");
export const WORK = path.join(here, "work");
const LyricsStore = require(path.join(here, "lyrics-store.js"));
const MetaStore = require(path.join(here, "song-meta-store.js"));

export function assertSongId(id) {
  if (typeof id !== "string" || !/^[a-z0-9]+$/.test(id)) {
    throw new Error(`無效的歌曲 id「${id}」（只能用小寫英文和數字）`);
  }
  const workBase = path.resolve(WORK);
  const resolved = path.resolve(workBase, id);
  if (!resolved.startsWith(workBase + path.sep)) {
    throw new Error(`無效的歌曲路徑：${id}`);
  }
  return id;
}

const lockCtx = new AsyncLocalStorage();
let writeChain = Promise.resolve();
export function withWriteLock(fn) {
  if (lockCtx.getStore()) return Promise.resolve().then(fn);
  const run = writeChain.then(() => lockCtx.run(true, fn));
  writeChain = run.catch(() => {});
  return run;
}

export const ACTS = LyricsStore.VALID_ACTS;
export const PEN_KEYS = MetaStore.PEN_KEYS;
const STATUS_ALIASES = { ok: "", official: "", 正式: "", orig: "orig", ref: "orig", 參考原曲: "orig", sug: "sug", 暫定: "sug", free: "free", 自由: "free", hold: "hold", 整理中: "hold" };
export const STATUS_NAME = MetaStore.STATUS_NAME;

const FILES = ["songs.js", "i18n.js", "song-lyrics.js", "song-lyrics-live.js"];
const read = f => fs.readFileSync(path.join(root, f), "utf8");

// ── 讀 ──
export function load() {
  return loadFrom(Object.fromEntries(FILES.map(f => [f, read(f)])));
}

// 從檔案內容（而不是磁碟）建資料；串連多個操作時用（例如先新增歌曲、再匯入歌詞）
export function loadFrom(src) {
  const songs = MetaStore.evalUmd(src["songs.js"]);
  const lyrics = MetaStore.evalUmd(src["song-lyrics.js"]);
  const live = MetaStore.evalUmd(src["song-lyrics-live.js"]);
  return { src, songs, lyrics, live };
}

export const statusOf = s => (s.hold ? "hold" : s.sug ? "sug" : s.free ? "free" : s.orig ? "orig" : "");
const lenToSec = len => (typeof len === "string" && /^\d+:\d+$/.test(len) ? len.split(":").reduce((a, b) => a * 60 + +b, 0) : 0);
export const fmtTime = t => `${Math.floor(t / 60)}:${(t % 60).toFixed(2).padStart(5, "0")}`;

function songOrThrow(db, id) {
  const s = db.songs.SONGS.find(x => x.id === id);
  if (!s) throw new Error(`沒有這首歌：${id}（用 list 看全部的 id）`);
  return s;
}

function lyricsEntry(db, id, live) {
  const list = live ? db.live : db.lyrics;
  const key = live ? `${id}-live` : id;
  const e = list.find(x => x.id === key);
  if (!e) throw new Error(live ? `${id} 還沒有現場版歌詞` : `song-lyrics.js 裡沒有 ${id}`);
  return JSON.parse(JSON.stringify(e));
}

export function list(db = load(), { status } = {}) {
  const { SONGS, BEAT, CLIMAX, PEN } = db.songs;
  return SONGS
    .filter(s => status == null || statusOf(s) === normStatus(status))
    .map(s => {
      const l = db.lyrics.find(x => x.id === s.id);
      return {
        id: s.id, ja: s.ja, status: statusOf(s), cover: !!s.cover, upcoming: !!s.upcoming, date: s.date, len: s.len || "",
        lines: l ? l.lyrics.length : 0, bpm: BEAT[s.id]?.[0] ?? null, climax: CLIMAX[s.id] ?? null, pen: PEN[s.id] || ""
      };
    });
}

export function show(id, db = load()) {
  assertSongId(id);
  const s = songOrThrow(db, id);
  const meta = MetaStore.readMeta(db.src["songs.js"], db.src["i18n.js"], id);
  const l = db.lyrics.find(x => x.id === id);
  const lv = db.live.find(x => x.id === `${id}-live`);
  const lines = l ? l.lyrics : [];
  const work = path.join(here, "work", id);
  return {
    id, ja: s.ja, zh: s.zh, en: s.en, ro: s.ro, yt: s.yt || "", ...(s.nico ? { nico: s.nico } : {}), len: s.len || "", date: s.date, cover: !!s.cover, upcoming: !!s.upcoming,
    status: meta.status, statusName: STATUS_NAME[meta.status], acts: meta.acts, tips: meta.tips,
    pen: meta.pen, penGuess: meta.penGuess, climax: meta.climax, liveVideo: meta.liveVideo,
    beat: db.songs.BEAT[id] || null, ut: db.songs.UT[id] || null,
    lyrics: {
      lines: lines.length,
      noTranslation: lines.filter(x => x.jp && !/^[（(].*[）)]$/.test(x.jp) && !(x.tr || "").trim()).length,
      withActs: lines.filter(x => x.acts && x.acts.length).length
    },
    live: lv ? { concert: lv.concert || "", yt: lv.youtubeId, lines: lv.lyrics.length } : null,
    research: fs.existsSync(path.join(root, "research", `${id}.json`)) ? `research/${id}.json` : null,
    analysis: fs.existsSync(work) ? fs.readdirSync(work) : []
  };
}

export function lyrics(id, { live = false, from = 1, to } = {}, db = load()) {
  assertSongId(id);
  songOrThrow(db, id);
  const e = lyricsEntry(db, id, live);
  return e.lyrics.map((l, i) => ({ n: i + 1, ...l })).filter(l => l.n >= from && (to == null || l.n <= to));
}

// ── 改 ──
// 每個操作回傳 { files: { 檔名: 新內容 }, changes: [說明], warnings: [] }

function normStatus(v) {
  if (v == null) return v;
  if (!Object.hasOwn(STATUS_ALIASES, v)) throw new Error(`狀態只能是 ok／orig／sug／free／hold（收到 ${v}）`);
  return STATUS_ALIASES[v];
}

function normActs(v) {
  if (v == null) return v;
  const a = Array.isArray(v) ? v : v === "none" || v === "" ? [] : String(v).split(",").map(x => x.trim()).filter(Boolean);
  a.forEach(x => { if (!ACTS.includes(x)) throw new Error(`不認得的應援動作「${x}」，可以用：${ACTS.join(", ")}`); });
  return a;
}

// 歌曲資料：狀態、應援動作、應援重點、手燈、副歌高潮、LIVE 映像、BPM
export function setMeta(id, opts, db = load()) {
  assertSongId(id);
  songOrThrow(db, id);
  const cur = MetaStore.readMeta(db.src["songs.js"], db.src["i18n.js"], id);
  const m = { ...cur, tips: cur.tips.map(t => ({ ...t })) };
  if (opts.status != null) m.status = normStatus(opts.status);
  if (opts.acts != null) m.acts = normActs(opts.acts);
  if (opts.tips != null) m.tips = (Array.isArray(opts.tips) ? opts.tips : String(opts.tips).split("|")).map(t => (typeof t === "string" ? { zh: t.trim(), en: "", ja: "" } : t)).filter(t => t.zh);
  if (opts.tipsEn != null) String(opts.tipsEn).split("|").forEach((v, i) => { if (m.tips[i]) m.tips[i].en = v.trim(); });
  if (opts.tipsJa != null) String(opts.tipsJa).split("|").forEach((v, i) => { if (m.tips[i]) m.tips[i].ja = v.trim(); });
  if (opts.pen != null) {
    const p = String(opts.pen);
    m.penGuess = p.startsWith("?") || !!opts.penGuess;
    m.pen = p === "none" ? "" : p.replace(/^\?/, "");
  } else if (opts.penGuess != null) m.penGuess = !!opts.penGuess;
  if (opts.climax != null) m.climax = opts.climax === "none" ? null : Math.round(parseFloat(opts.climax) * 100) / 100;
  if (opts.liveYt != null || opts.liveConcert != null) {
    m.liveVideo = opts.liveYt === "none" ? null : { yt: opts.liveYt ?? cur.liveVideo?.yt ?? "", concert: opts.liveConcert ?? cur.liveVideo?.concert ?? "" };
  }
  const { errors, warnings } = MetaStore.validate(m);
  if (errors.length) throw new Error(errors.join("\n"));
  const hasResearch = fs.existsSync(path.join(root, "research", `${id}.json`));
  if (opts.status != null && m.status === "" && cur.status !== "" && !hasResearch) {
    warnings.push(`轉為正式應援但尚未建立 research/${id}.json 來源檔；無現場來源請維持 sug（暫定）`);
  }
  if (opts.pen != null && m.pen && !m.penGuess && (cur.pen !== m.pen || cur.penGuess) && !hasResearch) {
    warnings.push(`設定正式手燈色（未加 ? 預測前綴）但尚無 research/${id}.json 來源檔；若為推測請改用 --pen "?${m.pen}"`);
  }
  const r = MetaStore.applyMeta(db.src["songs.js"], db.src["i18n.js"], m);
  const files = {}, changes = [...r.changes];
  if (r.songsChanged) files["songs.js"] = r.songs;
  if (r.i18nChanged) files["i18n.js"] = r.i18n;

  if (opts.beat != null) {
    let beat = null;
    if (opts.beat !== "none") {
      beat = (Array.isArray(opts.beat) ? opts.beat : String(opts.beat).split(",")).map(Number);
      const [bpm, first, ok = 0] = beat;
      if (!(bpm >= 60 && bpm <= 220) || !(first >= 0) || ![0, 1].includes(ok)) throw new Error("BEAT 要寫成 BPM,第一小節秒數,可靠(0/1)，例如 195,0.124,1；BPM 在 60–220");
      beat = [bpm, first, ok];
    }
    const base = files["songs.js"] ?? db.src["songs.js"];
    const out = MetaStore.setMapEntry(base, "BEAT", id, beat);
    if (out !== base) { files["songs.js"] = out; changes.push(beat ? `BEAT：${beat[0]} BPM，第一小節 ${beat[1]}s，${beat[2] ? "可靠" : "不可靠"}` : "BEAT：移除"); }
  }
  return { files, changes, warnings };
}

// 新增一首歌（整理中）：songs.js 加一行、song-lyrics.js 加一筆空歌詞
// YouTube 沒有官方版、只在 niconico 的歌（例如 niconico 限定的歌ってみた）：給 nico（網址或 sm ID）和 nicoThumb，yt 留空
export function addSong(o, db = load()) {
  const nico = o.nico ? niconicoId(o.nico) : null;
  if (o.nico && !nico) throw new Error("--nico 要是 niconico 網址或 sm／so／nm 開頭的 ID");
  if (nico && o.yt) throw new Error("--yt 和 --nico 只能給一個：nico 只給 YouTube 沒有官方版的歌");
  if (nico && !/^https:\/\/nicovideo\.cdn\.nimg\.jp\/thumbnails\/\d+\/\d+\.\d+$/.test(o.nicoThumb || "")) throw new Error("niconico 的歌要有縮圖網址（nicoThumb）");
  const yt = nico ? "" : youtubeId(o.yt);
  assertSongId(o.id);
  if (!yt && !nico) throw new Error("--yt 要是 YouTube 網址或 11 碼 ID（只在 niconico 的歌改用 --nico）");
  if (!o.ja) throw new Error("要有 --ja（日文歌名）");
  if (!/^\d+:\d\d$/.test(o.len || "")) throw new Error("--len 要寫成 m:ss，例如 3:20");
  const date = o.date || new Date().toISOString().slice(0, 10);
  if (!/^\d{4}-\d\d-\d\d$/.test(date)) throw new Error("--date 要寫成 YYYY-MM-DD");
  if (yt && db.songs.SONGS.some(s => s.yt && s.yt === yt)) throw new Error(`這支影片已經在歌單裡了（${db.songs.SONGS.find(s => s.yt && s.yt === yt).id}）`);
  if (nico && db.songs.SONGS.some(s => s.nico === nico)) throw new Error(`這支影片已經在歌單裡了（${db.songs.SONGS.find(s => s.nico === nico).id}）`);
  const song = { id: o.id, ja: o.ja, zh: o.zh || o.ja, en: o.en || o.ro || o.ja, ro: o.ro || o.en || o.ja, date, yt, ...(nico ? { nico, nicoThumb: o.nicoThumb } : {}), len: o.len, hold: true };
  if (o.cover) song.cover = true;
  const songsOut = MetaStore.addSong(db.src["songs.js"], song);
  // youtubeId 是歌詞時間對的那支影片：niconico 的歌填 nico 的 ID
  const entry = { id: o.id, title: song.zh !== song.ja ? `${song.ja} (${song.zh})` : song.ja, youtubeId: yt || nico, duration: lenToSec(o.len), lyrics: [] };
  const ly = LyricsStore.merge(db.src["song-lyrics.js"], entry);
  return {
    files: { "songs.js": songsOut, [ly.file]: ly.text },
    changes: [`新增〈${o.ja}〉（${o.id}，${yt || `niconico ${nico}`}，${o.len}），狀態：整理中`, "song-lyrics.js 加一筆空歌詞"],
    warnings: ["還沒有歌詞：發布前要先匯入歌詞（lyrics-import）並對時"]
  };
}

// 更新既有歌曲的影片（預留曲目補上影片，或將先行音源替換成官方 MV）
export function setVideo(id, { yt, len, date, upcoming = false }, db = load()) {
  assertSongId(id);
  const song = songOrThrow(db, id);
  const vid = youtubeId(yt);
  if (!vid) throw new Error("--yt 要是 YouTube 網址或 11 碼 ID");
  if (!/^\d+:[0-5]\d$/.test(len || "")) throw new Error(`--len 要寫成 m:ss，例如 3:44（收到 ${len}）`);
  if (date != null && !/^\d{4}-\d\d-\d\d$/.test(date)) throw new Error(`--date 要寫成 YYYY-MM-DD（收到 ${date}）`);

  const metaRes = MetaStore.setSongVideo(db.src["songs.js"], { id, yt: vid, len, date, upcoming });
  const dur = lenToSec(len);
  let e;
  try {
    e = lyricsEntry(db, id, false);
  } catch {
    e = { id, title: song.zh !== song.ja ? `${song.ja} (${song.zh})` : song.ja, youtubeId: vid, duration: dur, lyrics: [] };
  }
  e.youtubeId = vid;
  e.duration = dur;

  const warnings = [];
  if (e.lyrics.length > 0) {
    const overLines = e.lyrics.filter(l => typeof l.time === "number" && l.time > dur);
    const val = LyricsStore.validate(e, { ...song, yt: vid, len });
    const fatal = val.errors.filter(err => !err.includes("超出曲長"));
    if (fatal.length) throw new Error(fatal.slice(0, 15).join("\n"));
    if (overLines.length) {
      warnings.push(`已有 ${overLines.length} 句歌詞時間超過新影片長度 ${len}（${dur}s），已保留歌詞，請重新對時（align ${id} --apply）或調整時間軸`);
    }
  } else {
    warnings.push(`還沒有歌詞：請匯入歌詞（lyrics-import ${id} --file …）`);
  }

  const ly = LyricsStore.merge(db.src["song-lyrics.js"], e);
  const files = {};
  if (metaRes.changed) files["songs.js"] = metaRes.songs;
  if (!ly.unchanged) files[ly.file] = ly.text;

  if (song.yt && song.yt !== vid && audioFile(id)) {
    warnings.push(`tools/studio/work/${id}/ 仍保留舊影片（${song.yt}）的音訊與分析快取，未自動刪除；若新 MV 音訊或前奏不同，請手動備份或改存後重新 fetch-audio / align`);
  }

  const changes = [];
  if (metaRes.changed) {
    const parts = [song.yt ? `影片：${song.yt} → ${vid}（${len}）` : `影片：${vid}（${len}）`];
    if (song.upcoming && !upcoming) parts.push("解除預留（upcoming）");
    if (date && date !== song.date) parts.push(`發布日：${song.date} → ${date}`);
    changes.push(parts.join("；"));
  }
  if (!ly.unchanged) changes.push(`song-lyrics.js 同步影片 ID（${vid}）與曲長（${dur}s）`);
  return { files, changes, warnings };
}

export async function updateVideo(id, urlOrId, { len, date, keepDate = false, upcoming = false, onLog = () => {} } = {}, db = load()) {
  assertSongId(id);
  const song = songOrThrow(db, id);
  const vid = youtubeId(urlOrId);
  if (!vid) throw new Error("不是 YouTube 網址或 11 碼 ID");

  let resolvedLen = len === true ? undefined : len;
  let resolvedDate = date === true ? undefined : date;
  const needInfo = !resolvedLen || (!resolvedDate && !keepDate && song.upcoming);
  if (needInfo) {
    onLog("讀取影片資訊…\n");
    const info = JSON.parse((await ytdlp(["-J", "--skip-download", `https://www.youtube.com/watch?v=${vid}`], { onLog })).out);
    if (!resolvedLen) {
      const duration = Math.round(info.duration || 0);
      if (!duration) throw new Error("讀不到影片長度");
      resolvedLen = `${Math.floor(duration / 60)}:${String(duration % 60).padStart(2, "0")}`;
    }
    if (!resolvedDate && !keepDate && song.upcoming) {
      const d = info.release_date || info.upload_date || "";
      if (/^\d{8}$/.test(d)) resolvedDate = `${d.slice(0, 4)}-${d.slice(4, 6)}-${d.slice(6)}`;
    }
  }
  return setVideo(id, { yt: vid, len: resolvedLen, date: resolvedDate, upcoming }, db);
}

// 改一首歌的歌詞：edits 是 [{ n, time?, by?, jp?, tr?, acts?, sing?, call?, how?, duration? }]，n 從 1 開始
export function editLines(id, edits, { live = false } = {}, db = load()) {
  assertSongId(id);
  const song = songOrThrow(db, id);
  const e = lyricsEntry(db, id, live);
  const changes = [];
  for (const ed of edits) {
    const l = e.lyrics[ed.n - 1];
    if (!l) throw new Error(`第 ${ed.n} 句不存在（共 ${e.lyrics.length} 句）`);
    const before = JSON.stringify(l);
    if (ed.time != null) l.time = round(typeof ed.time === "string" && /^[+-]/.test(ed.time) ? l.time + parseFloat(ed.time) : parseFloat(ed.time));
    if (ed.by != null) l.time = round(l.time + parseFloat(ed.by));
    for (const k of ["jp", "tr", "call", "how"]) if (ed[k] != null) { if (ed[k] === "") delete l[k]; else l[k] = ed[k]; }
    if (ed.duration != null) { if (ed.duration === "none" || ed.duration === "") delete l.duration; else l.duration = round(parseFloat(ed.duration)); }
    if (ed.acts != null) { const a = normActs(ed.acts); if (a.length) l.acts = a; else delete l.acts; }
    if (ed.offbeat) {
      const a = Array.isArray(l.acts) ? l.acts.slice() : [];
      if (!a.includes("clap")) a.push("clap");
      l.acts = a;
      if (!l.call || !l.call.includes("反拍")) l.call = "反拍";
    }
    if (ed.sing != null) {
      const s = Array.isArray(ed.sing) ? ed.sing : ed.sing === "none" || ed.sing === "" ? [] : String(ed.sing).split(",").map(x => x.trim()).filter(Boolean);
      if (s.length) l.sing = s; else delete l.sing;
    }
    if (JSON.stringify(l) !== before) changes.push(`第 ${ed.n} 句：${describe(JSON.parse(before), l)}`);
  }
  return writeLyrics(e, song, live, db, changes);
}

// 整段平移：第 from 句到第 to 句都加 by 秒
export function shiftLines(id, { from = 1, to, by, live = false }, db = load()) {
  assertSongId(id);
  const e = lyricsEntry(db, id, live);
  const last = to ?? e.lyrics.length;
  const edits = [];
  for (let n = from; n <= last; n++) edits.push({ n, by });
  const r = editLines(id, edits, { live }, db);
  r.changes = r.changes.length ? [`第 ${from}–${last} 句時間 ${by > 0 ? "+" : ""}${by} 秒`] : [];
  return r;
}

// 整首換掉：lines 是 [{ time, jp, tr, acts?, sing?, call? }]，或「時間<Tab>日文<Tab>中文」的文字
export function importLyrics(id, input, { live = false, liveMeta = null, keepActs = false } = {}, db = load()) {
  assertSongId(id);
  const song = songOrThrow(db, id);
  const meta = liveMeta && typeof liveMeta === "object" ? liveMeta : (live && typeof live === "object" ? live : null);
  const isLive = Boolean(live || meta);
  let e, prevLyrics = [];
  if (isLive) {
    const curLive = db.live.find(x => x.id === `${id}-live`) || null;
    if (curLive) prevLyrics = curLive.lyrics || [];
    if (meta) {
      if (!/^[\w-]{11}$/.test(meta.yt || "")) throw new Error("現場版要有影片（11 碼 YouTube ID）");
      const concert = String(meta.concert || "").trim() || curLive?.concert || "現場版";
      const sameConcert = curLive && curLive.youtubeId === meta.yt;
      const baseDur = Math.max(sameConcert ? curLive.duration || 0 : 0, Math.round(Number(meta.duration) || 0) || lenToSec(song.len));
      e = sameConcert
        ? { ...JSON.parse(JSON.stringify(curLive)), concert, duration: baseDur }
        : { id: `${id}-live`, baseId: id, type: "live", concert, youtubeId: meta.yt, duration: baseDur, lyrics: [] };
    } else {
      if (!curLive) throw new Error(`${id} 還沒有現場版歌詞：請先在工作站選好現場場次再匯入，或傳入 liveMeta`);
      e = JSON.parse(JSON.stringify(curLive));
    }
  } else {
    e = (() => { try { return lyricsEntry(db, id, false); } catch { return { id, title: song.ja, youtubeId: song.yt || song.nico || "", duration: lenToSec(song.len), lyrics: [] }; } })();
    prevLyrics = e.lyrics || [];
    const expectedVid = song.yt || song.nico || "";
    const expectedDur = lenToSec(song.len);
    if (expectedVid && e.youtubeId !== expectedVid) e.youtubeId = expectedVid;
    if (expectedDur > 0 && (!e.duration || Math.abs(e.duration - expectedDur) > 2)) e.duration = expectedDur;
  }
  let untimed = false;
  let lines = typeof input === "string" ? (() => { const p = parseText(input, e.duration || lenToSec(song.len) || 180); untimed = p.untimed; return p.lines; })() : input;
  if (lines && !Array.isArray(lines)) lines = lines.lyrics;
  if (!Array.isArray(lines)) throw new Error("匯入格式錯誤：找不到歌詞陣列");
  lines = lines.map(l => {
    const x = { time: round(+l.time), jp: l.jp || "", tr: l.tr || "" };
    for (const k of ["duration", "acts", "sing", "call", "how"]) if (l[k] != null && !(Array.isArray(l[k]) && !l[k].length)) x[k] = l[k];
    return x;
  });
  // 保留應援：用日文對回原本那一句（不是用第幾行，句數變了也不會錯位）
  if (keepActs && prevLyrics.length) {
    const pool = prevLyrics.map(o => ({ o, k: normLine(o.jp), used: false }));
    for (const l of lines) {
      const hit = pool.find(x => !x.used && x.k && x.k === normLine(l.jp));
      if (!hit) continue;
      hit.used = true;
      for (const k of ["acts", "sing", "call", "how"]) if (hit.o[k] && l[k] == null) l[k] = hit.o[k];
    }
  }
  if (isLive && meta && lines.length) {
    const lastTime = lines.reduce((m, l) => Math.max(m, Number.isFinite(l.time) ? l.time : 0), 0);
    e.duration = Math.max(e.duration || 0, Math.ceil(lastTime + 1));
  }
  const old = prevLyrics.length;
  e.lyrics = lines;
  const label = isLive ? `現場版「${e.concert || e.youtubeId}」歌詞匯入` : "歌詞整首換掉";
  const r = writeLyrics(e, song, isLive, db, [`${label}：${old} 句 → ${lines.length} 句${keepActs ? "（保留同一句的應援）" : ""}${untimed ? "；還沒有時間（先平均排開）" : ""}`]);
  if (untimed) { r.untimed = true; r.warnings.push(`歌詞沒有時間：先平均排開，請跑 align ${id} --apply 自動對時（或在工作站打點）`); }
  return r;
}

// 自動修剪與下一句時間重疊的 duration，保留 gap 秒空隙（預設 0.02s）
export function fixOverlaps(id, { live = false, gap = 0.02 } = {}, db = load()) {
  assertSongId(id);
  const song = songOrThrow(db, id);
  const isLive = !!live;
  const g = Number(gap);
  if (!Number.isFinite(g) || g < 0) throw new Error(`gap 必須是不小於 0 的數字（收到 ${gap}）`);
  const e = lyricsEntry(db, id, isLive);
  let fixedCount = 0;
  for (let i = 0; i < e.lyrics.length - 1; i++) {
    const l = e.lyrics[i];
    const next = e.lyrics[i + 1];
    if (l.duration == null || !Number.isFinite(l.time) || !Number.isFinite(next.time)) continue;
    if (l.time + l.duration > next.time + 0.006) {
      const avail = next.time - l.time;
      if (avail <= 0) {
        delete l.duration;
      } else {
        const rawTarget = avail - g;
        let nextDur = rawTarget > 0 ? Math.round(rawTarget * 100) / 100 : 0;
        if (nextDur > 0 && l.time + nextDur > next.time + 0.005) {
          nextDur = Math.floor(rawTarget * 100) / 100;
        }
        if (nextDur <= 0 && avail > 0.005) {
          nextDur = Math.floor(avail * 100) / 100;
        }
        if (nextDur > 0) l.duration = nextDur;
        else delete l.duration;
      }
      fixedCount++;
    }
  }
  const curList = isLive ? db.live : db.lyrics;
  if (!fixedCount) {
    return { files: {}, changes: [], warnings: [], fixedCount: 0, base: entryHash(curList.find(x => x.id === e.id) || null) };
  }
  const r = writeLyrics(e, song, isLive, db, [`修正 ${fixedCount} 處重疊 duration`]);
  const after = loadFrom({ ...db.src, ...r.files });
  const afterList = isLive ? after.live : after.lyrics;
  const base = entryHash(afterList.find(x => x.id === e.id) || null);
  return { ...r, fixedCount, base };
}

// 去掉開頭的 BOM（Windows 記事本存的 UTF-8 會有），不然 JSON.parse 讀不懂，第一句的時間也會壞掉
export const stripBom = s => String(s).replace(/^\uFEFF/, "");

// 檔案或標準輸入的原始內容轉成文字：UTF-8（有沒有 BOM 都行），或有 BOM 的 UTF-16（Windows PowerShell 的 > 和記事本的「Unicode」存出來是這樣）。
// 其他編碼（Big5、Shift-JIS…）看不出來，會變亂碼：請存成 UTF-8
export function decodeText(buf) {
  if (buf[0] === 0xff && buf[1] === 0xfe) return buf.subarray(2).toString("utf16le");
  if (buf[0] === 0xfe && buf[1] === 0xff) { // UTF-16 big-endian：Node 沒有 utf16be，位元組兩兩對調再當 little-endian 讀
    const b = Buffer.from(buf.subarray(2, 2 + ((buf.length - 2) & ~1)));
    return b.swap16().toString("utf16le");
  }
  return stripBom(buf.toString("utf8"));
}

// 每行「時間<Tab>日文<Tab>中文」；沒有時間的寫法「日文<Tab>中文」也收，先平均排開（之後用 align 對時）
function parseText(text, duration) {
  const rows = stripBom(text).replace(/\r\n?/g, "\n").split("\n").filter(s => s.trim());
  const lrc = parseLrc(rows);
  if (lrc) return { lines: lrc, untimed: false };
  const isTime = t => /^\s*(\d+:\d+(\.\d+)?|\d+(\.\d+)?)\s*$/.test(t || "");
  const untimed = !rows.some(r => isTime(r.split("\t")[0]));
  const lines = rows.map((row, i) => {
    if (untimed) {
      const [jp, tr = ""] = row.split("\t");
      const span = Math.max(0, (Number.isFinite(duration) ? duration : 180) - 2);
      return { time: Math.min(duration || 180, Math.round((1 + (i * span) / rows.length) * 100) / 100), jp: jp.trim(), tr: tr.trim() };
    }
    const [t, jp, tr = ""] = row.split("\t");
    const tt = (t || "").trim();
    const time = /^\d+:\d/.test(tt) ? tt.split(":").reduce((a, b) => a * 60 + +b, 0) : parseFloat(tt);
    if (!Number.isFinite(time) || jp == null) throw new Error(`第 ${i + 1} 行要寫成「時間<Tab>日文<Tab>中文」（或整首都不寫時間：「日文<Tab>中文」）：${row}`);
    return { time, jp: jp.trim(), tr: tr.trim() };
  });
  return { lines, untimed };
}

// LRC：「[mm:ss.xx]歌詞」，一行可以有好幾個時間；[ti:…] 這類標頭略過。
// 同一個時間出現第二行時當成中文（常見的雙語 LRC）；也收「日文<Tab>中文」。不是 LRC 就回 null
export function parseLrc(rows) {
  const TAG = /\[(\d+):(\d+(?:[.:]\d+)?)\]/g;
  const timed = rows.filter(r => /^\s*\[\d+:\d+/.test(r));
  if (!timed.length || timed.length < rows.filter(r => !/^\s*\[[a-z]+:/i.test(r)).length / 2) return null;
  const byTime = new Map();
  for (const row of timed) {
    const times = [...row.matchAll(TAG)].map(m => +m[1] * 60 + +m[2].replace(":", "."));
    const body = row.replace(TAG, "").trim();
    if (!body) continue;   // 只有時間的空行（間奏標記）略過
    const [jp, tr = ""] = body.split("\t");
    for (const t of times) {
      const k = Math.round(t * 100) / 100, hit = byTime.get(k);
      if (!hit) byTime.set(k, { time: k, jp: jp.trim(), tr: tr.trim() });
      else if (!hit.tr) hit.tr = body.trim();
    }
  }
  const lines = [...byTime.values()].sort((a, b) => a.time - b.time);
  return lines.length ? lines : null;
}

function writeLyrics(e, song, live, db, changes) {
  const { errors, warnings } = LyricsStore.validate(e, live ? null : song);
  if (errors.length) throw new Error(errors.slice(0, 15).join("\n"));
  const file = live ? "song-lyrics-live.js" : "song-lyrics.js";
  const r = LyricsStore.merge(db.src[file], e);
  return { files: r.unchanged ? {} : { [file]: r.text }, changes: r.unchanged ? [] : changes, warnings };
}

const round = v => Math.round(v * 1000) / 1000;
function describe(a, b) {
  const out = [];
  if (a.time !== b.time) out.push(`時間 ${a.time} → ${b.time}`);
  for (const k of ["jp", "tr", "call", "how"]) if (a[k] !== b[k]) out.push(`${k}「${b[k] ?? ""}」`);
  for (const k of ["acts", "sing"]) if (JSON.stringify(a[k] || []) !== JSON.stringify(b[k] || [])) out.push(`${k} ${(b[k] || []).join(",") || "（清空）"}`);
  if (a.duration !== b.duration) out.push(`duration ${b.duration ?? "（清空）"}`);
  return out.join("、");
}

// ── 寫入：先寫暫存檔再換名字；寫完自己再讀一次確認 ──
export function commit(result, { dryRun = false } = {}) {
  const names = Object.keys(result.files || {});
  if (dryRun || !names.length) return { ...result, written: [] };
  for (const name of names) {
    const file = path.join(root, name);
    const tmp = `${file}.${process.pid}.${crypto.randomBytes(6).toString("hex")}.studio-tmp`;
    fs.writeFileSync(tmp, result.files[name]);
    try { fs.renameSync(tmp, file); }
    catch { fs.writeFileSync(file, result.files[name]); }
    finally { try { fs.rmSync(tmp, { force: true }); } catch {} }
  }
  return { ...result, written: names };
}

// ── 檢查、git：介面的「發布」「同步」按鈕和命令列共用 ──
export const PUBLISH_BRANCH = process.env.STUDIO_BRANCH || "main"; // 發布只從這個分支推
const BRANCH = PUBLISH_BRANCH;
// 發布時會一起 commit 的路徑（其他檔案有改也不會被帶進去）
export const PUBLISH_PATHS = ["songs.js", "i18n.js", "song-lyrics.js", "song-lyrics-live.js", "research", "CHANGELOG.md"];

const activeChildren = new Set();
export function createAbortError(message = "作業已取消") {
  const err = new Error(message);
  err.name = "AbortError";
  err.code = "ABORT_ERR";
  err.aborted = true;
  return err;
}

function terminateChild(p, forceMs = 3000) {
  if (!p || p.killed || p.exitCode !== null || p.signalCode !== null) return;
  try { p.kill("SIGTERM"); } catch { try { p.kill(); } catch {} }
  const killTimer = setTimeout(() => {
    if (p.exitCode === null && p.signalCode === null) {
      try { p.kill("SIGKILL"); } catch {}
    }
  }, forceMs);
  killTimer.unref?.();
  p.once("close", () => clearTimeout(killTimer));
}

export function cleanupChildren() {
  for (const p of activeChildren) terminateChild(p);
}

// 跑指令，回傳 { code, out }（stdout、stderr 合在一起，照順序）
function run(cmd, cmdArgs, opts = {}) {
  return new Promise(resolve => {
    const p = spawn(cmd, cmdArgs, { cwd: root, env: { ...process.env, LANG: "C.UTF-8", GIT_TERMINAL_PROMPT: "0" }, windowsHide: true, ...opts });
    activeChildren.add(p);
    let out = "";
    p.stdout.on("data", d => (out += d));
    p.stderr.on("data", d => (out += d));
    p.on("error", e => { activeChildren.delete(p); resolve({ code: -1, out: out + e.message }); });
    p.on("close", code => { activeChildren.delete(p); resolve({ code, out: out.replace(/\s+$/, "") }); });
  });
}
const git = (...a) => run("git", a);
const node = (...a) => run(process.execPath, a);

function unitTestNodeArgs() {
  try {
    const pkg = JSON.parse(fs.readFileSync(path.join(root, "package.json"), "utf8"));
    const cmd = String(pkg?.scripts?.["test:unit"] || "").trim();
    if (cmd.startsWith("node ")) {
      const parsed = cmd.slice(5).trim().split(/\s+/).filter(Boolean);
      if (parsed.length) return parsed;
    }
  } catch {}
  return ["--test", "tools/studio/studio.test.mjs"];
}

// ── 檢查：跟 GitHub Actions 發布前一樣 ──
export async function runChecks() {
  const steps = [];
  const plan = [
    ["資料檢查", ["scripts/check-data.mjs"]],
    ["卡拉OK測試", ["scripts/test-karaoke.mjs"]],
    ["單元測試", unitTestNodeArgs()]
  ];
  for (const [name, scriptArgs] of plan) {
    const r = await node(...scriptArgs);
    steps.push({ name, ok: r.code === 0, out: r.out.split("\n").slice(-40).join("\n") });
    if (r.code !== 0) break;
  }
  return { ok: steps.every(s => s.ok), steps };
}

export async function gitStatus() {
  const branch = (await git("rev-parse", "--abbrev-ref", "HEAD")).out;
  // -z：用 NUL 分隔、檔名不加引號（中文檔名也不會變成 \345…）；改名（R／C）後面會多一筆舊檔名，跳過
  const parts = (await git("status", "--porcelain=v1", "-z", "-uall", "--", ...PUBLISH_PATHS)).out.split("\0").filter(Boolean);
  const changed = [];
  for (let i = 0; i < parts.length; i++) {
    const status = parts[i].slice(0, 2), file = parts[i].slice(3);
    changed.push({ status: status.trim(), file });
    if (/[RC]/.test(status[0])) i++;
  }
  const stat = (await git("diff", "--stat", "HEAD", "--", ...PUBLISH_PATHS)).out;
  // 上次發布 commit 了但沒推上去（網路斷、衝突）的 commit 數
  const r = await git("rev-list", "--count", `origin/${BRANCH}..HEAD`);
  const ahead = r.code === 0 ? Number(r.out) || 0 : 0;
  return { branch, publishBranch: BRANCH, changed, stat, ahead };
}

// ── 發布：檢查 → 只 commit 資料檔 → 拉遠端最新（rebase）→ 推上 main ──
export async function publish(message, { changelog } = {}) {
  const log = [];
  const step = (name, r) => { log.push({ name, ok: r.code === 0, out: r.out }); return r.code === 0; };
  const fail = error => ({ ok: false, error, log });

  const { branch, changed, ahead } = await gitStatus();
  if (branch !== BRANCH) return fail(`目前在「${branch}」分支，工作站只從 ${BRANCH} 發布。請先切回 ${BRANCH}。`);
  if (!changed.length && !ahead) return fail("歌曲資料沒有變更，不用發布。");
  if (ahead > 0) {
    const diffRes = await git("diff", "--name-only", `origin/${BRANCH}..HEAD`);
    if (diffRes.code === 0) {
      const touched = diffRes.out.split(/\r?\n/).filter(Boolean);
      const unrelated = touched.filter(f => !PUBLISH_PATHS.some(p => f === p || f.startsWith(`${p}/`)));
      if (unrelated.length) {
        return fail(`本機 ${BRANCH} 有尚未推上的 commit 改到工作站以外的檔案（${unrelated.slice(0, 5).join("、")}${unrelated.length > 5 ? "…" : ""}），為了不誤推，沒有發布。請先手動處理。`);
      }
    }
  }

  const checks = await runChecks();
  checks.steps.forEach(s => log.push(s));
  if (!checks.ok) return fail("檢查沒過，沒有發布。請看下面的訊息修正後再試。");

  // 網站看得到的改動寫進更新日誌（所有檢查都過了才寫，避免失敗留下髒檔案）
  let filesToCommit = changed.map(c => c.file);
  if (changelog && String(changelog).trim()) {
    const c = addChangelog(changelog);
    const w = commit(c);
    log.push({ name: `更新日誌：${c.changes.join("、")}`, ok: true, out: "" });
    if (w.written.length && !filesToCommit.includes("CHANGELOG.md")) filesToCommit.push("CHANGELOG.md");
  }

  // 沒有新變更、只是上次沒推上去的話，直接跳到拉最新＋推
  if (filesToCommit.length) {
    if (!step("加入變更", await git("add", "--", ...filesToCommit))) return fail("git add 失敗");
    if (!step("commit", await git("commit", "-m", message, "--", ...filesToCommit))) return fail("commit 失敗");
  }

  if (!step("拉遠端最新", await git("pull", "--rebase", "--autostash", "origin", BRANCH))) {
    await git("rebase", "--abort");
    return fail("遠端有改到同樣的地方，自動合併失敗。commit 留在本機了，請手動處理衝突後再按發布。");
  }
  if (!step("推上 GitHub", await git("push", "origin", BRANCH))) return fail("push 失敗（網路或權限）。commit 留在本機，可以再按一次發布。");
  const head = (await git("log", "-1", "--format=%h %s")).out;
  return { ok: true, head, log };
}

// 同步：拉遠端最新（例如 Claude 推上來的情報包）
export async function sync() {
  const { branch } = await gitStatus();
  if (branch !== BRANCH) return { ok: false, error: `目前在「${branch}」分支，不是 ${BRANCH}。` };
  const r = await git("pull", "--rebase", "--autostash", "origin", BRANCH);
  if (r.code !== 0) { await git("rebase", "--abort"); return { ok: false, error: "同步失敗，請手動處理。", out: r.out }; }
  return { ok: true, out: r.out };
}

// 工作站自己的提醒（不擋發布）：例如有歌還沒有歌詞
export function notes(db = load()) {
  return db.songs.SONGS.filter(s => !(db.lyrics.find(x => x.id === s.id)?.lyrics.length)).map(s => `〈${s.ja}〉（${s.id}）還沒有歌詞，發布後網站會有一首沒歌詞的歌`);
}

export async function check() {
  return { ...(await runChecks()), notes: notes() };
}

// ── M1：從 YouTube 匯入新歌 ──
// 只認頻道「上傳」的字幕（info.subtitles），不收 YouTube 自動產生／自動翻譯的（automatic_captions）
const SUB_LANGS = { ja: ["ja", "ja-JP"], zh: ["zh-Hant", "zh-TW", "zh-HK"], zhHans: ["zh-Hans", "zh-CN", "zh"], en: ["en", "en-US", "en-GB"] };

export function studioConfig() {
  try { return JSON.parse(fs.readFileSync(path.join(here, "config.json"), "utf8")); } catch { return {}; }
}

// yt-dlp 從哪裡叫：config.json 的 ytdlp → 工作站的 Python 環境（uv）→ PATH 上的 yt-dlp
export function ytdlpCommand() {
  const cfg = studioConfig().ytdlp;
  if (Array.isArray(cfg) && cfg.length) return cfg;
  if (fs.existsSync(path.join(STUDIO_PY, ".venv"))) return ["uv", "run", "--project", STUDIO_PY, "yt-dlp"];
  return ["yt-dlp"];
}

export function runSplit(cmd, args, { onLog, signal } = {}) {
  if (signal?.aborted) {
    return Promise.resolve({ code: -1, out: "", err: "作業已取消", aborted: true });
  }
  return new Promise(resolve => {
    const p = spawn(cmd, args, { cwd: root, env: { ...process.env, PYTHONIOENCODING: "utf-8", PYTORCH_ENABLE_MPS_FALLBACK: "1" }, windowsHide: true });
    activeChildren.add(p);
    let out = "", err = "", done = false, aborted = false;
    const onAbort = () => {
      if (done) return;
      aborted = true;
      terminateChild(p);
    };
    if (signal) {
      if (signal.aborted) onAbort();
      else signal.addEventListener("abort", onAbort, { once: true });
    }
    const finish = code => {
      if (done) return;
      done = true;
      activeChildren.delete(p);
      if (signal) signal.removeEventListener("abort", onAbort);
      resolve({ code, out, err, aborted });
    };
    p.stdout.on("data", d => (out += d));
    p.stderr.on("data", d => { err += d; onLog?.(String(d)); });
    p.on("error", e => { err += e.message; finish(-1); });
    p.on("close", code => finish(code));
  });
}

async function ytdlp(args, opts = {}) {
  if (opts.signal?.aborted) throw createAbortError();
  const [cmd, ...pre] = ytdlpCommand();
  // YouTube 要跑 JS 驗證：用工作站自己的 Node，不用另外裝 deno
  const r = await runSplit(cmd, [...pre, "--js-runtimes", `node:${process.execPath}`, "--no-playlist", "--no-progress", ...args], opts);
  if (r.aborted || opts.signal?.aborted) throw createAbortError();
  if (r.code !== 0) {
    const tail = r.err.trim().split("\n").slice(-6).join("\n");
    throw new Error(`yt-dlp 失敗（${r.code}）：\n${tail}\n\n常見原因：網路、影片不公開，或 yt-dlp 太舊（更新：uv lock --upgrade-package yt-dlp --project tools/studio/py && uv sync --project tools/studio/py）`);
  }
  return r;
}

export const niconicoId = url => String(url || "").match(/(?:^|\/watch\/|^)((?:sm|so|nm)\d+)(?:[?#/]|$)/)?.[1] || null;
// niconico 影片資訊（標題、長度、縮圖）：公開的 getthumbinfo API，給 add --nico 自動帶入
export async function niconicoInfo(idOrUrl) {
  const id = niconicoId(idOrUrl); if (!id) throw new Error("不是 niconico 網址或 ID");
  const res = await fetch(`https://ext.nicovideo.jp/api/getthumbinfo/${id}`);
  const xml = await res.text(), tag = k => (xml.match(new RegExp(`<${k}>([^<]*)</${k}>`)) || [])[1] || "";
  if (!/status="ok"/.test(xml)) throw new Error(`niconico 查不到 ${id}（可能是不公開或已刪除）`);
  if (tag("embeddable") !== "1") throw new Error(`${id} 不允許嵌入播放，網站放不了`);
  return { id, title: tag("title"), len: tag("length"), thumb: tag("thumbnail_url"), date: tag("first_retrieve").slice(0, 10), user: tag("user_nickname") };
}
export const youtubeId = url => String(url || "").match(/(?:v=|youtu\.be\/|\/embed\/|\/shorts\/|\/live\/|^)([\w-]{11})(?:[&?#/]|$)/)?.[1] || null;

// 影片標題 → 日文歌名：拿掉【Ado】、Ado -、(Music Video)、MV 這些；「歌ってみた」視為翻唱
export function cleanTitle(title) {
  let t = String(title || "");
  const cover = /歌ってみた|歌いました|cover/i.test(t);
  const extra = [];
  const NOISE = /ado|music\s*video|\bmv\b|official|lyric|歌ってみた|歌いました|cover/i;
  const TIE = /主題歌|主題曲|挿入歌|\bOP\b|\bED\b|\bCM\b|テーマ|タイアップ|from |ドラマ|映画|アニメ/i;
  // 【Ado】【歌ってみた】這類標記拿掉；其他【】當補充資訊
  t = t.replace(/【([^】]*)】/g, (m, inner) => (NOISE.test(inner) ? " " : (extra.push(inner.trim()), " ")));
  // 括號：MV／Official 之類拿掉，主題曲之類當補充資訊
  t = t.replace(/[(（[［]([^)）\]］]*)[)）\]］]/g, (m, inner) => {
    if (NOISE.test(inner)) return " ";
    if (TIE.test(inner)) { extra.push(inner.trim()); return " "; }
    return m;
  });
  t = t.replace(/歌ってみた|歌いました/g, " ").replace(/\b(Official\s+)?(Music\s+Video|MV|Lyric\s+Video)\b/gi, " ");
  // Ado『曲名』／Ado「曲名」：曲名在引號裡
  const q = t.match(/[『「]([^』」]+)[』」]/);
  if (q && /^\s*(Ado)?\s*$/i.test(t.replace(q[0], ""))) t = q[1];
  t = t.replace(/^\s*Ado\s*[-–—|｜:：/／]?\s+/i, "").replace(/\s*[-–—|｜/／]\s*Ado\s*$/i, "");
  t = t.replace(/\s+/g, " ").replace(/^[\s\-–—|｜/／:：]+|[\s\-–—|｜/／:：]+$/g, "").trim();
  return { ja: t, cover, extra };
}

const toSec = s => s.split(":").reduce((a, b) => a * 60 + parseFloat(b), 0);
const r2 = v => Math.round(v * 100) / 100;

// WebVTT → [{ start, end, text }]；拿掉標籤、♪，相同文字連續的 cue 合成一個
export function parseVtt(text) {
  const cues = [];
  for (const block of String(text).replace(/\r/g, "").split(/\n{2,}/)) {
    const rows = block.split("\n");
    const i = rows.findIndex(l => l.includes("-->"));
    if (i < 0) continue;
    const [a, z] = rows[i].split("-->").map(x => toSec(x.trim().split(/\s+/)[0]));
    const t = rows.slice(i + 1).join(" ")
      .replace(/<[^>]+>/g, "").replace(/&amp;/g, "&").replace(/&lt;/g, "<").replace(/&gt;/g, ">").replace(/&nbsp;/g, " ")
      .replace(/[♪♫]/g, "").replace(/\s+/g, " ").trim();
    if (!t || !Number.isFinite(a) || !Number.isFinite(z)) continue;
    const prev = cues[cues.length - 1];
    if (prev && prev.text === t && a - prev.end < 0.3) prev.end = z;
    else cues.push({ start: a, end: z, text: t });
  }
  return cues;
}

// 官方日文字幕 → 歌詞；中文字幕依時間重疊對到每一句；空檔超過 6 秒補（間奏）／（尾奏）
export function lyricsFromSubs(ja, zh, duration) {
  const lines = [], trFrom = [];
  ja.forEach((c, k) => {
    let best = null, bestOv = 0;
    for (const z of zh || []) {
      const ov = Math.min(c.end, z.end) - Math.max(c.start, z.start);
      if (ov > bestOv) { bestOv = ov; best = z; }
    }
    const ok = best && bestOv >= 0.3 * Math.min(c.end - c.start, best.end - best.start);
    lines.push({ time: r2(c.start), jp: c.text, tr: ok ? best.text : "" });
    trFrom.push(ok ? "official" : null);
    const next = ja[k + 1], until = next ? next.start : duration;
    if (until - c.end > 6) {
      lines.push({ time: r2(c.end), jp: next ? "（間奏）" : "（尾奏）", tr: "", duration: r2(until - c.end) });
      trFrom.push(null);
    }
  });
  return { lines, trFrom };
}

// 貼網址 → 新增一首「整理中」的歌：歌曲資料用影片資訊，歌詞用官方字幕（有的話），音訊存到 work/<id>/
export async function fetchSong(url, o = {}, { dryRun = false, autoCommit = false, onLog = () => {}, signal, _workDir = WORK, _ytdlp = ytdlp, _load = load } = {}) {
  if (signal?.aborted) throw createAbortError();
  const vid = youtubeId(url);
  if (!vid) throw new Error("不是 YouTube 網址");
  if (o.id != null && o.id !== "") assertSongId(o.id);
  const initialDb = _load();
  const dup = initialDb.songs.SONGS.find(s => s.yt && s.yt === vid);
  if (dup) throw new Error(`這支影片已經在歌單裡了：〈${dup.ja}〉（${dup.id}）`);
  if (o.id && initialDb.songs.SONGS.some(s => s.id === o.id)) throw new Error(`id「${o.id}」已經有人用了`);
  const link = `https://www.youtube.com/watch?v=${vid}`;

  onLog("讀取影片資訊…\n");
  const info = JSON.parse((await _ytdlp(["-J", "--skip-download", link], { signal })).out);
  const t = cleanTitle(info.title);
  const ja = o.ja || t.ja;
  const id = o.id || (/^[\x20-\x7e]+$/.test(ja) ? ja.toLowerCase().replace(/[^a-z0-9]/g, "") : "");
  if (!id) throw new Error(`歌名「${ja}」不是英文，請用 --id 指定網址用的英文 id（小寫英文和數字），例如 --id shinka`);
  assertSongId(id);
  if (initialDb.songs.SONGS.some(s => s.id === id)) throw new Error(`id「${id}」已經有人用了`);
  const duration = Math.round(info.duration || 0);
  if (!duration) throw new Error("讀不到影片長度");
  const len = `${Math.floor(duration / 60)}:${String(duration % 60).padStart(2, "0")}`;
  const d = info.release_date || info.upload_date || "";
  const date = /^\d{8}$/.test(d) ? `${d.slice(0, 4)}-${d.slice(4, 6)}-${d.slice(6)}` : undefined;

  const dir = path.join(_workDir, id);
  fs.mkdirSync(dir, { recursive: true });
  const keep = ["id", "title", "channel", "channel_id", "uploader", "duration", "upload_date", "release_date", "description", "webpage_url"];
  fs.writeFileSync(path.join(dir, "info.json"), JSON.stringify({ ...Object.fromEntries(keep.map(k => [k, info[k]])), subtitles: Object.keys(info.subtitles || {}), automatic_captions: Object.keys(info.automatic_captions || {}).length }, null, 2));

  // 頻道上傳的字幕
  const have = Object.keys(info.subtitles || {});
  const pick = Object.fromEntries(Object.entries(SUB_LANGS).map(([k, list]) => [k, list.find(l => have.includes(l)) || null]));
  const want = Object.values(pick).filter(Boolean);
  const cues = {};
  if (want.length) {
    onLog(`下載官方字幕：${want.join("、")}…\n`);
    await _ytdlp(["--skip-download", "--write-subs", "--sub-langs", want.join(","), "--sub-format", "vtt", "-o", path.join(dir, "sub.%(ext)s"), link], { signal });
    for (const [k, lang] of Object.entries(pick)) {
      const f = path.join(dir, `sub.${lang}.vtt`);
      if (lang && fs.existsSync(f)) cues[k] = parseVtt(fs.readFileSync(f, "utf8"));
    }
  }

  let audio = null;
  if (!dryRun && !o.noAudio) {
    onLog("下載音訊…\n");
    await _ytdlp(["-f", "bestaudio", "-o", path.join(dir, "audio.%(ext)s"), link], { onLog, signal });
    audio = fs.readdirSync(dir).find(f => f.startsWith("audio.")) || null;
  }

  // 有音訊就順便在鎖外先跑完慢速分析，再進 writeLock 合併最新歌單
  let audioAnalysis = null, audioAnalysisErr = null;
  if (audio) {
    try { audioAnalysis = await runAnalysis(id, { onLog, signal }); }
    catch (e) {
      if (e?.aborted || signal?.aborted) throw e;
      audioAnalysisErr = e;
    }
  }

  return withWriteLock(async () => {
    const db = _load();
    const freshDup = db.songs.SONGS.find(s => s.yt && s.yt === vid);
    if (freshDup) throw new Error(`這支影片已經在歌單裡了：〈${freshDup.ja}〉（${freshDup.id}）`);
    if (db.songs.SONGS.some(s => s.id === id)) throw new Error(`id「${id}」已經有人用了`);

    // 歌曲＋歌詞（同一次寫入）
    const add = addSong({ id, yt: vid, ja, zh: o.zh, en: o.en, ro: o.ro, len, date, cover: o.cover ?? t.cover }, db);
    const changes = [...add.changes], warnings = [];
    const files = { ...add.files };
    let trFrom = [], builtLines = [];
    if (cues.ja?.length) {
      const built = lyricsFromSubs(cues.ja, cues.zh, duration);
      builtLines = built.lines;
      trFrom = built.trFrom;
      const db2 = loadFrom({ ...db.src, ...files });
      const imp = importLyrics(id, built.lines, {}, db2);
      Object.assign(files, imp.files);
      const nTr = trFrom.filter(Boolean).length, nJp = built.lines.filter(l => !/^（.*）$/.test(l.jp)).length;
      changes.splice(changes.indexOf("song-lyrics.js 加一筆空歌詞"), 1, `歌詞：官方日文字幕 ${nJp} 句${cues.zh ? `，官方中文對上 ${nTr} 句` : ""}`);
      if (!cues.zh) warnings.push(`沒有官方繁中字幕${cues.zhHans ? "（有簡中，可以參考）" : ""}：用「翻譯缺的中文」（命令列：translate ${id} --apply）交給 agy 翻，或自己補`);
      else if (nTr < nJp) warnings.push(`有 ${nJp - nTr} 句沒對到官方中文`);
    } else {
      warnings.push(`沒有官方日文字幕：貼上歌詞（可以不寫時間）再自動對時（命令列：lyrics-import ${id} --file 歌詞.tsv --align）`);
    }
    if (t.extra.length) warnings.push(`標題裡的其他資訊（可以寫進「合作」）：${t.extra.join("、")}`);

    if (audioAnalysis) {
      const a = audioAnalysis;
      const cc = pickClimax(builtLines.length ? lyricClimax(builtLines, duration) : [], a.climaxAudio);
      let src = files["songs.js"];
      src = MetaStore.setMapEntry(src, "BEAT", id, [a.bpm, a.firstBar, a.barKnown ? 1 : 0]);
      if (cc[0] && cc[0].t > 0 && cc[0].t < duration) src = MetaStore.setMapEntry(src, "CLIMAX", id, cc[0].t);
      files["songs.js"] = src;
      changes.push(`拍點：${a.bpm} BPM，第一小節 ${a.firstBar} 秒${a.barKnown ? "" : "（第一拍不確定）"}${cc[0] ? `；副歌高潮 ${fmtTime(cc[0].t)}（${cc[0].from}）` : ""}`);
      if (a.beat.octaveUncertain) warnings.push(`速度也可能是 ${a.beat.alternatives.map(x => x.bpm).join(" 或 ")}：到「歌曲資料」→ 分析音訊改選（命令列：analyze ${id} --bpm）`);
      if (!a.beat.reliable) warnings.push("拍點不太穩，BPM 要人確認（「歌曲資料」→ 分析音訊看細節）");
    } else if (audioAnalysisErr) {
      warnings.push(`音訊分析失敗（匯入照常完成）：${audioAnalysisErr.message.split("\n")[0]}`);
    }

    const summary = { url: link, id, ja, title: info.title, channel: info.channel, len, date, subs: pick, audio, at: new Date().toISOString() };
    if (!dryRun) {
      fs.writeFileSync(path.join(dir, "fetch.json"), JSON.stringify({ ...summary, trFrom }, null, 2));
      // 每一句的來源（給介面標「官方字幕」）：用日文對回去，之後改了順序也對得上
      if (builtLines.length) fs.writeFileSync(path.join(dir, "sources.json"), JSON.stringify({ timing: "official", lines: builtLines.map((l, i) => ({ jp: l.jp, tr: trFrom[i] || null })) }, null, 2));
    }
    const res = { files, changes, warnings, summary };
    if (autoCommit && !dryRun) {
      const w = commit(res);
      res.written = w.written;
    }
    return res;
  });
}

// ── M2：拍點、BPM、段落、副歌高潮 ──
// 音訊分析在 py/analyze.py（librosa）；這裡負責叫它、加上歌詞的線索、比對現有資料、寫回 BEAT／CLIMAX

// Python 從哪裡叫：config.json 的 python → 工作站的 Python 環境（uv）→ python3
export function pythonCommand() {
  const cfg = studioConfig().python;
  if (Array.isArray(cfg) && cfg.length) return cfg;
  if (fs.existsSync(path.join(STUDIO_PY, ".venv"))) return ["uv", "run", "--project", STUDIO_PY, "python"];
  return [process.platform === "win32" ? "python" : "python3"];
}

export function audioFile(id) {
  assertSongId(id);
  const dir = path.join(WORK, id);
  const f = fs.existsSync(dir) && fs.readdirSync(dir).find(x => /^audio\./.test(x) && !/\.part$/.test(x));
  return f ? path.join(dir, f) : null;
}

const fetching = new Map(), analyzing = new Map(), separating = new Map(), enveloping = new Map(), aligning = new Map(), translating = new Map(); // 歌曲 id → 進行中的 Promise
function track(map, id, run) {
  const p = run().finally(() => { if (map.get(id) === p) map.delete(id); });
  map.set(id, p);
  return p;
}

// 已經在歌單裡的歌，補下載音訊（分析、bench 用）
export async function fetchAudio(id, { onLog = () => {}, signal } = {}) {
  assertSongId(id);
  if (signal?.aborted) throw createAbortError();
  const s = songOrThrow(load(), id);
  if (!s.yt && !s.nico) throw new Error(`〈${s.ja}〉（${id}）還沒有官方影片`);
  const existing = audioFile(id);
  if (existing) return existing;
  const running = fetching.get(id);
  if (running) return running;
  return track(fetching, id, async () => {
    const again = audioFile(id);
    if (again) return again;
    const dir = path.join(WORK, id);
    fs.mkdirSync(dir, { recursive: true });
    onLog(`下載〈${s.ja}〉的音訊…\n`);
    await ytdlp(["-f", "bestaudio", "-o", path.join(dir, "audio.%(ext)s"), s.yt ? `https://www.youtube.com/watch?v=${s.yt}` : `https://www.nicovideo.jp/watch/${s.nico}`], { onLog, signal });
    return audioFile(id);
  });
}

// 跑音訊分析（有快取：音訊沒變、分析程式版本一樣就直接讀）
export async function runAnalysis(id, { fresh = false, onLog = () => {}, signal } = {}) {
  assertSongId(id);
  if (signal?.aborted) throw createAbortError();
  const audio = audioFile(id);
  if (!audio) throw new Error(`還沒有 ${id} 的音訊：先跑 fetch-audio ${id}（要能連 YouTube／niconico）`);
  const running = analyzing.get(id);
  if (running) return running;
  const out = path.join(WORK, id, "analysis.json");
  if (!fresh && fs.existsSync(out) && fs.statSync(out).mtimeMs > fs.statSync(audio).mtimeMs) {
    try { const a = JSON.parse(fs.readFileSync(out, "utf8")); if (a.version === ANALYSIS_VERSION) return a; } catch {}
  }
  return track(analyzing, id, async () => {
    onLog("分析音訊（拍點、段落）…\n");
    const [cmd, ...pre] = pythonCommand();
    const r = await runSplit(cmd, [...pre, path.join(STUDIO_PY, "analyze.py"), audio, "--out", out], { onLog, signal });
    if (r.aborted || signal?.aborted) throw createAbortError();
    if (r.code !== 0) throw new Error(`音訊分析失敗：\n${(r.err || r.out).trim().split("\n").slice(-8).join("\n")}`);
    return JSON.parse(fs.readFileSync(out, "utf8"));
  });
}
const ANALYSIS_VERSION = 2;

// 副歌要有人在唱：音訊分析只看音色和音量，重複出現又最大聲的間奏會被當成副歌（例如〈Charles〉）。
// 有「有時間的歌詞」時，用歌詞改判：沒人唱的段落（間奏、尾奏）不當副歌，副歌挑「歌詞在整首裡重複最多」的那一類，音量只當同分的決勝。
// 歌詞沒有時間（平均排開）或太少時不動，維持音訊分析的結果。
export function refineAnalysis(a, entry) {
  const lines = (entry?.lyrics || []).filter(l => l.jp && Number.isFinite(l.time));
  if (!a?.sections?.length || lines.length < 6) return a;
  const gaps = lines.slice(1).map((l, i) => l.time - lines[i].time);
  const mean = gaps.reduce((x, y) => x + y, 0) / gaps.length;
  const sd = Math.sqrt(gaps.reduce((x, y) => x + (y - mean) ** 2, 0) / gaps.length);
  if (mean > 0 && sd / mean < 0.03) return a; // 間隔幾乎一樣＝還沒對時，歌詞時間不可信
  const dur = a.duration || entry.duration || lines[lines.length - 1].time + 5;
  const iv = lines.map((l, i) => ({ s: l.time, e: l.duration != null ? l.time + l.duration : lines[i + 1] ? lines[i + 1].time : dur, gap: GAP.test(l.jp), key: normLine(l.jp) }));
  const freq = new Map();
  for (const x of iv) if (!x.gap && x.key.length >= 4) freq.set(x.key, (freq.get(x.key) || 0) + 1);
  const sections = a.sections.map(sec => {
    const len = Math.max(0.1, sec.end - sec.start);
    const sung = iv.filter(x => !x.gap).reduce((t, x) => t + Math.max(0, Math.min(sec.end, x.e) - Math.max(sec.start, x.s)), 0) / len;
    const inside = iv.filter(x => !x.gap && x.s >= sec.start && x.s < sec.end);
    const rep = inside.length ? inside.filter(x => (freq.get(x.key) || 0) >= 2).length / inside.length : 0;
    return { ...sec, sung: Math.round(Math.min(1, sung) * 100) / 100, rep: Math.round(rep * 100) / 100 };
  });
  const byLabel = new Map();
  for (const sec of sections) { const g = byLabel.get(sec.label) || []; g.push(sec); byLabel.set(sec.label, g); }
  const avg = (g, k) => g.reduce((t, x) => t + x[k], 0) / g.length;
  const groups = [...byLabel.entries()].map(([label, g]) => ({ label, n: g.length, sung: avg(g, "sung"), rep: avg(g, "rep"), energy: avg(g, "energy") }));
  const singing = groups.filter(g => g.sung >= 0.5);
  const pool = singing.filter(g => g.n >= 2).length ? singing.filter(g => g.n >= 2) : singing;
  if (!pool.length) return a;
  const best = pool.reduce((m, g) => (g.rep * 10 + g.energy * 0.2 > m.rep * 10 + m.energy * 0.2 ? g : m)).label;
  a.sections = sections.map(sec => ({ ...sec, chorus: sec.label === best && sec.sung >= 0.5 }));
  const inGap = t => iv.some(x => x.gap && t >= x.s && t < x.e);
  if (Array.isArray(a.climaxAudio)) a.climaxAudio = a.climaxAudio.filter(c => !inGap(c.t));
  a.refinedByLyrics = true;
  return a;
}

// 歌詞找「最後一次副歌開頭」：後半段裡，跟前面某段連續重複最長的那句（最多三個候選）
// 用現有 78 首的 CLIMAX 量過：第一個候選對（差 1.5 秒內）60%，前三個裡有對的 77%
const normLine = s => String(s).replace(/[（(][^）)]*[）)]/g, "").replace(/[\s、。，,.!！?？…~〜ー\-「」『』"'’()]/g, "").toLowerCase();
export function lyricClimax(lines, duration) {
  const L = lines.map(l => ({ time: l.time, jp: l.jp, k: normLine(l.jp) })).filter(l => l.k);
  const same = (a, b) => a.k === b.k || (a.k.length >= 8 && a.k.slice(0, 8) === b.k.slice(0, 8));
  const n = L.length, cands = [];
  for (let c = 1; c < n; c++) {
    if (L[c].time < 0.55 * duration) continue;
    let run = 0;
    for (let j = 0; j < c; j++) { let m = 0; while (c + m < n && j + m < c && same(L[j + m], L[c + m])) m++; run = Math.max(run, m); }
    if (run >= 1) cands.push({ t: L[c].time, run, line: L[c].jp });
  }
  cands.sort((a, b) => b.run - a.run || b.t - a.t);
  const uniq = [];
  for (const x of cands) if (!uniq.some(u => Math.abs(u.t - x.t) < 5)) uniq.push(x);
  return uniq.slice(0, 3);
}

// 歌詞和音訊的候選合在一起：3 秒內算同一個，分數相加；有歌詞的用那句的開始時間
export function pickClimax(lyricC, audioC) {
  const all = [
    ...lyricC.map((c, i) => ({ t: c.t, score: 3 - i, from: "歌詞", note: c.line })),
    ...(audioC || []).slice(0, 3).map((c, i) => ({ t: c.t, score: i === 0 ? 2 : 1, from: "音訊", note: c.why }))
  ];
  const groups = [];
  for (const c of all) {
    const g = groups.find(g => Math.abs(g.t - c.t) < 3);
    if (g) { g.score += c.score; g.from.add(c.from); g.notes.push(c.note); if (c.from === "歌詞" && !g.lyric) { g.t = c.t; g.lyric = true; } }
    else groups.push({ t: c.t, score: c.score, from: new Set([c.from]), notes: [c.note], lyric: c.from === "歌詞" });
  }
  groups.sort((a, b) => b.score - a.score || b.t - a.t);
  return groups.map(g => ({ t: Math.round(g.t * 100) / 100, score: g.score, from: [...g.from].join("＋"), note: g.notes.filter(Boolean).join("／") }));
}

// 分析一首歌：回傳建議的 BEAT、CLIMAX、和現有資料的比較；apply 時寫回（現有值要 overwrite 才蓋）
export async function analyze(id, { apply = false, dryRun = false, overwrite = false, only, bpm: chooseBpm, climax: chooseClimax, fresh = false, autoCommit = false, onLog, signal } = {}, db) {
  assertSongId(id);
  if (signal?.aborted) throw createAbortError();
  const hasExplicitDb = db != null;
  const initialDb = db || load();
  const initialSong = songOrThrow(initialDb, id);
  const a = await runAnalysis(id, { fresh, onLog, signal });

  const buildResult = curDb => {
    const s = songOrThrow(curDb, id);
    const l = curDb.lyrics.find(x => x.id === id);
    const aCopy = structuredClone(a);
    refineAnalysis(aCopy, l);
    const lyricC = l && l.lyrics.length ? lyricClimax(l.lyrics, l.duration) : [];
    const climaxC = pickClimax(lyricC, aCopy.climaxAudio);

    // 選用的速度：預設分析結果，也可以指定備選（例如兩倍速）
    let pick = { bpm: aCopy.bpm, firstBar: aCopy.firstBar, barKnown: aCopy.barKnown };
    if (chooseBpm != null) {
      const alt = [pick, ...aCopy.beat.alternatives].find(x => Math.abs(x.bpm - Number(chooseBpm)) < 0.6);
      if (!alt) throw new Error(`沒有 ${chooseBpm} BPM 這個選項；可以選：${[aCopy.bpm, ...aCopy.beat.alternatives.map(x => x.bpm)].join("、")}`);
      pick = alt;
    }
    const beat = [pick.bpm, pick.firstBar, pick.barKnown ? 1 : 0];
    const climax = chooseClimax != null ? Math.round(Number(chooseClimax) * 100) / 100 : climaxC[0]?.t ?? null;
    const cur = { beat: curDb.songs.BEAT[id] || null, climax: curDb.songs.CLIMAX[id] ?? null };

    const result = {
      id, ja: s.ja,
      suggest: { beat, climax },
      current: cur,
      beat: { ...aCopy.beat, bpm: aCopy.bpm, firstBar: aCopy.firstBar, barKnown: aCopy.barKnown },
      climaxCandidates: climaxC,
      sections: aCopy.sections,
      files: {}, changes: [], warnings: []
    };
    if (!aCopy.beat.reliable) result.warnings.push(`拍點不太穩（${Math.round(aCopy.beat.inliers * 100)}% 的拍落在格子上，平均差 ${aCopy.beat.rmsMs} 毫秒）：可能有變速、或是抒情歌，BPM 要人確認`);
    if (aCopy.beat.octaveUncertain) result.warnings.push(`速度可能是 ${[aCopy.bpm, ...aCopy.beat.alternatives.map(x => x.bpm)].join(" 或 ")}（鼓的打法分不太出來）${aCopy.beat.octavePick ? "，依小節第一拍最明顯的那個選了 " + aCopy.bpm : ""}；不對的話改選另一個（命令列：--bpm）`);
    if (!pick.barKnown) result.warnings.push("小節第一拍不確定：BEAT 第三個值寫 0，網站只打拍、不標第一拍");

    if (apply) {
      let src = curDb.src["songs.js"];
      const setIf = (name, val, label, old) => {
        if (val == null) return;
        if (old != null && !overwrite) { if (JSON.stringify(old) !== JSON.stringify(val)) result.warnings.push(`${label} 已經有值（${JSON.stringify(old)}），沒有蓋掉；要蓋掉加 --overwrite`); return; }
        const next = MetaStore.setMapEntry(src, name, id, val);
        if (next !== src) { result.changes.push(`${label}：${old != null ? JSON.stringify(old) + " → " : ""}${JSON.stringify(val)}`); src = next; }
      };
      if (only !== "climax") setIf("BEAT", beat, "BEAT", cur.beat);
      if (only === "beat") { /* 只寫 BEAT */ }
      else if (climax != null && !(Number.isFinite(climax) && climax > 0 && climax < lenToSec(s.len))) result.warnings.push(`副歌高潮 ${climax} 不在 MV 長度內，沒有寫入`);
      else setIf("CLIMAX", climax, "副歌高潮", cur.climax);
      if (src !== curDb.src["songs.js"]) result.files["songs.js"] = src;
    }
    return result;
  };

  if (!apply) return buildResult(initialDb);
  return withWriteLock(() => {
    const freshDb = hasExplicitDb ? db : load();
    const res = buildResult(freshDb);
    if (autoCommit && !dryRun) {
      const w = commit(res);
      res.written = w.written;
    }
    return res;
  });
}

// 拿現有（人工調好的）BEAT／CLIMAX 對答案，量分析準不準
export async function bench(ids, { download = false, fresh = false, onLog = () => {} } = {}) {
  const db = load();
  const list = (ids && ids.length ? ids : db.songs.SONGS.map(s => s.id)).filter(id => db.songs.BEAT[id] || db.songs.CLIMAX[id] != null);
  const rows = [];
  for (const id of list) {
    try {
      if (!audioFile(id)) { if (!download) { rows.push({ id, skip: "沒有音訊" }); continue; } await fetchAudio(id, { onLog }); }
      onLog(`[${rows.length + 1}/${list.length}] ${id}\n`);
      const r = await analyze(id, { fresh }, db);
      const row = { id, got: r.suggest.beat, want: r.current.beat, climax: r.suggest.climax, climaxWant: r.current.climax };
      const [wb, wf, wk] = r.current.beat || [];
      if (wb) {
        const [gb, gf] = r.suggest.beat;
        const near = (x, y) => Math.abs(x - y) / y < 0.01;
        row.bpm = near(gb, wb) ? "ok" : near(gb * 2, wb) || near(gb / 2, wb) ? "octave" : "wrong";
        row.bpmInAlts = row.bpm === "ok" || r.beat.alternatives.some(x => near(x.bpm, wb));
        if (row.bpm === "ok") {
          const P = 60 / wb, bar = 4 * P, mod = (x, m) => ((x % m) + m) % m;
          row.phaseMs = Math.round((mod(gf - wf + P / 2, P) - P / 2) * 1000);
          if (wk) row.bar = Math.abs(mod(gf - wf + bar / 2, bar) - bar / 2) < 0.06 ? "ok" : "wrong";
        }
      }
      if (r.current.climax != null) {
        const lyr = r.climaxCandidates.find(c => c.from.includes("歌詞"));
        row.climaxOk = r.suggest.climax != null && Math.abs(r.suggest.climax - r.current.climax) <= 1.5;
        row.climaxTop3 = r.climaxCandidates.slice(0, 3).some(c => Math.abs(c.t - r.current.climax) <= 1.5);
        row.climaxLyricOnly = !!lyr && Math.abs(lyricClimax(db.lyrics.find(x => x.id === id).lyrics, db.lyrics.find(x => x.id === id).duration)[0]?.t - r.current.climax) <= 1.5;
      }
      rows.push(row);
    } catch (e) { rows.push({ id, error: e.message.split("\n")[0] }); }
  }
  const done = rows.filter(r => !r.skip && !r.error);
  const cnt = f => done.filter(f).length;
  const phases = done.map(r => r.phaseMs).filter(v => v != null).sort((a, b) => a - b);
  const summary = {
    songs: done.length, skipped: rows.filter(r => r.skip).length, errors: rows.filter(r => r.error).length,
    bpm: { ok: cnt(r => r.bpm === "ok"), octave: cnt(r => r.bpm === "octave"), wrong: cnt(r => r.bpm === "wrong"), inAlternatives: cnt(r => r.bpmInAlts) },
    beatPhase: { within50ms: phases.filter(v => Math.abs(v) <= 50).length, of: phases.length, medianMs: phases.length ? phases[Math.floor(phases.length / 2)] : null },
    bar: { ok: cnt(r => r.bar === "ok"), of: cnt(r => r.bar) },
    climax: { ok: cnt(r => r.climaxOk), top3: cnt(r => r.climaxTop3), lyricOnly: cnt(r => r.climaxLyricOnly), of: cnt(r => r.climaxOk != null) }
  };
  fs.mkdirSync(WORK, { recursive: true });
  fs.writeFileSync(path.join(WORK, "bench.json"), JSON.stringify({ at: new Date().toISOString(), summary, rows }, null, 2));
  return { summary, rows };
}

// ── M3：分離人聲、自動對時、翻譯 ──
const GAP = /^[（(](間奏|尾奏|前奏)[^）)]*[）)]$/;
const r2t = v => Math.round(v * 100) / 100;

// 分離人聲（Demucs）：work/<id>/vocals.wav；有快取
export async function separateVocals(id, { fresh = false, onLog = () => {}, signal } = {}) {
  assertSongId(id);
  if (signal?.aborted) throw createAbortError();
  const audio = audioFile(id);
  if (!audio) throw new Error(`還沒有 ${id} 的音訊：先跑 fetch-audio ${id}（要能連 YouTube／niconico）`);
  const out = path.join(WORK, id, "vocals.wav");
  // 已經有人在分離就等它：它寫到一半的 vocals.wav 不能當快取讀；fresh 也一樣，剛跑完的就是新的
  const running = separating.get(id);
  if (running) return running;
  if (!fresh && fs.existsSync(out) && fs.statSync(out).mtimeMs > fs.statSync(audio).mtimeMs) return out;
  return track(separating, id, async () => {
    onLog("分離人聲（第一次會下載模型；沒有顯卡要幾分鐘）…\n");
    const [cmd, ...pre] = pythonCommand();
    const r = await runSplit(cmd, [...pre, path.join(STUDIO_PY, "separate.py"), audio, "--out", out], { onLog, signal });
    if (r.aborted || signal?.aborted) throw createAbortError();
    if (r.code !== 0) throw new Error(`分離人聲失敗：\n${(r.err || r.out).trim().split("\n").slice(-8).join("\n")}`);
    return out;
  });
}

// 人聲音量曲線（給時間軸「貼齊聲音」用）：work/<id>/vocal-env.json；沒有人聲檔會先分離
export async function vocalEnvelope(id, { onLog = () => {}, signal } = {}) {
  assertSongId(id);
  if (signal?.aborted) throw createAbortError();
  return enveloping.get(id) ?? track(enveloping, id, async () => {
    const vocals = await separateVocals(id, { onLog, signal });
    const out = path.join(WORK, id, "vocal-env.json");
    const runEnv = async () => {
      onLog("算人聲音量曲線…\n");
      const [cmd, ...pre] = pythonCommand();
      const r = await runSplit(cmd, [...pre, path.join(STUDIO_PY, "vocal_env.py"), vocals, "--out", out], { onLog, signal });
      if (r.aborted || signal?.aborted) throw createAbortError();
      if (r.code !== 0) throw new Error(`算人聲音量失敗：\n${(r.err || r.out).trim().split("\n").slice(-8).join("\n")}`);
    };
    if (!(fs.existsSync(out) && fs.statSync(out).mtimeMs > fs.statSync(vocals).mtimeMs)) {
      await runEnv();
    }
    try {
      return JSON.parse(fs.readFileSync(out, "utf8"));
    } catch {
      await runEnv();
      try { return JSON.parse(fs.readFileSync(out, "utf8")); }
      catch (e) { throw new Error(`人聲音量快取檔案損毀（${e.message}）`); }
    }
  });
}

const level = c => (c == null ? "none" : c >= 0.5 ? "high" : c >= 0.3 ? "mid" : "low");

// 空檔超過 6 秒補（間奏）／（尾奏），跟匯入官方字幕時一樣
function withGaps(lines, ends, duration) {
  const out = [];
  lines.forEach((l, i) => {
    out.push(l);
    const rawEnd = ends[i];
    const end = rawEnd != null ? Math.min(duration, Math.max(l.time, rawEnd)) : null;
    const next = lines[i + 1], until = next ? next.time : duration;
    if (end != null && until - end > 6) out.push({ time: r2t(end), jp: next ? "（間奏）" : "（尾奏）", tr: "", duration: r2t(until - end) });
  });
  return out;
}

// 自動對時：把目前的歌詞（日文）對到人聲上。apply 時寫回時間；沒對上的句子夾在前後之間平均排
// rebuildGaps：拿掉舊的（間奏）（尾奏），依對齊結果重新補（給「沒有時間的歌詞」用）
export async function align(id, { apply = false, dryRun = false, model, language, fresh = false, rebuildGaps = false, autoCommit = false, onLog = () => {}, signal, _workDir = WORK, _separateVocals = separateVocals, _runSplit = runSplit } = {}, db) {
  assertSongId(id);
  if (signal?.aborted) throw createAbortError();
  if (language != null && (typeof language !== "string" || !/^[a-z]{2,3}$/.test(language))) {
    throw new Error(`--language 要是 2–3 碼語言代碼（例如 ja、es、en），收到 ${language}`);
  }
  const running = aligning.get(id);
  if (running) return running;
  return track(aligning, id, async () => {
    const hasExplicitDb = db != null;
    const initialDb = db || load();
    const initialSong = songOrThrow(initialDb, id);
    const initialEntry = lyricsEntry(initialDb, id, false);
    if (!initialEntry.lyrics.length) throw new Error(`${id} 還沒有歌詞：先用 lyrics-import 貼上（可以不寫時間）`);
    const vocals = await _separateVocals(id, { fresh, onLog, signal });
    const src = rebuildGaps ? initialEntry.lyrics.filter(l => !GAP.test(l.jp)) : initialEntry.lyrics;
    const todo = src.map((l, i) => ({ n: i + 1, text: l.jp })).filter(x => !GAP.test(x.text));
    const dir = path.join(_workDir, id);
    fs.mkdirSync(dir, { recursive: true });
    fs.writeFileSync(path.join(dir, "align-lines.json"), JSON.stringify(todo));
    onLog(`對齊 ${todo.length} 句歌詞（Whisper）…\n`);
    const out = path.join(dir, "align.json");
    const [cmd, ...pre] = pythonCommand();
    const m = model || studioConfig().whisperModel;
    const r = await _runSplit(cmd, [...pre, path.join(STUDIO_PY, "align.py"), vocals, "--lines", path.join(dir, "align-lines.json"), "--out", out, ...(m ? ["--model", m] : []), ...(language ? ["--language", language] : [])], { onLog, signal });
    if (r.aborted || signal?.aborted) throw createAbortError();
    if (r.code !== 0) throw new Error(`自動對時失敗：\n${(r.err || r.out).trim().split("\n").slice(-8).join("\n")}`);
    const res = JSON.parse(fs.readFileSync(out, "utf8"));
    const byN = new Map(res.lines.map(x => [x.n, x]));
    const rows = todo.map(x => {
      const a = byN.get(x.n) || {}, old = src[x.n - 1].time;
      return { n: x.n, jp: x.text, old, start: a.start ?? null, end: a.end ?? null, conf: a.conf ?? null, level: a.start == null ? "none" : level(a.conf), delta: a.start == null ? null : r2t(a.start - old) };
    });
    const count = k => rows.filter(x => x.level === k).length;
    const result = {
      id, ja: initialSong.ja, model: res.model, device: res.device, seconds: res.seconds, rows,
      summary: { high: count("high"), mid: count("mid"), low: count("low"), none: count("none"), of: rows.length },
      files: {}, changes: [], warnings: []
    };
    if (result.summary.none) result.warnings.push(`${result.summary.none} 句沒對上：時間夾在前後句之間平均排，要人工打點`);
    if (result.summary.low) result.warnings.push(`${result.summary.low} 句信心低：請試聽確認`);

    if (!apply) return result;
    return withWriteLock(() => {
      const freshDb = hasExplicitDb ? db : load();
      const song = songOrThrow(freshDb, id);
      const e = lyricsEntry(freshDb, id, false);
      const curSrc = rebuildGaps ? e.lyrics.filter(l => !GAP.test(l.jp)) : e.lyrics;
      const sameLines = curSrc.length === src.length && curSrc.every((l, i) => l.jp === src[i].jp);
      const lines = curSrc.map(l => ({ ...l }));
      const rowByIdx = new Map();
      if (sameLines) {
        for (const row of rows) rowByIdx.set(row.n - 1, row);
      } else {
        let ri = 0;
        for (let i = 0; i < lines.length; i++) {
          if (GAP.test(lines[i].jp)) continue;
          while (ri < rows.length && rows[ri].jp !== lines[i].jp) ri++;
          if (ri < rows.length) { rowByIdx.set(i, rows[ri]); ri++; }
        }
      }
      const clampTime = t => Math.max(0, Math.min(e.duration, r2t(t)));
      const known = lines.map((_, i) => {
        const row = rowByIdx.get(i);
        return row && row.start != null ? clampTime(row.start) : null;
      });
      const ends = lines.map((_, i) => rowByIdx.get(i)?.end ?? null);
      for (let i = 0; i < lines.length; i++) {
        if (GAP.test(lines[i].jp) && !rebuildGaps) { lines[i].time = clampTime(lines[i].time); continue; }
        if (known[i] != null) { lines[i].time = known[i]; continue; }
        let a = i - 1; while (a >= 0 && known[a] == null) a--;
        let b = i + 1; while (b < lines.length && known[b] == null) b++;
        const t0 = a >= 0 ? known[a] : 0, t1 = b < lines.length ? known[b] : e.duration;
        lines[i].time = clampTime(t0 + ((i - a) * (t1 - t0)) / (b - a));
      }
      // 保持由小到大（萬一對齊結果交錯），同時不超過曲長
      for (let i = 1; i < lines.length; i++) {
        if (lines[i].time < lines[i - 1].time) lines[i].time = Math.min(e.duration, r2t(lines[i - 1].time + 0.05));
      }
      for (const l of lines) if (l.duration != null && GAP.test(l.jp)) delete l.duration;
      const finalLines = rebuildGaps ? withGaps(lines, ends, e.duration) : lines;
      // 原本的（間奏）長度依新時間重算
      if (!rebuildGaps) {
        finalLines.forEach((l, i) => {
          if (GAP.test(l.jp)) {
            const next = finalLines[i + 1];
            const d = r2t((next ? next.time : e.duration) - l.time);
            if (d > 0) l.duration = d; else delete l.duration;
          }
        });
      }
      const s = result.summary;
      const w = writeLyrics({ ...e, lyrics: finalLines }, song, false, freshDb, [`自動對時 ${s.of - s.none} 句（信心高 ${s.high}、中 ${s.mid}、低 ${s.low}）${s.none ? `，沒對上 ${s.none} 句` : ""}${rebuildGaps ? "；重新補間奏" : ""}`]);
      Object.assign(result.files, w.files); result.changes.push(...w.changes); result.warnings.push(...w.warnings);
      if (!dryRun) {
        // 給介面上色用：每一句的對時來源和信心
        fs.writeFileSync(path.join(dir, "timing-source.json"), JSON.stringify({ at: new Date().toISOString(), model: res.model, lines: rows.map(x => ({ jp: x.jp, conf: x.conf, level: x.level })) }, null, 2));
        if (autoCommit) {
          const wc = commit({ files: result.files });
          result.written = wc.written;
        }
      }
      return result;
    });
  });
}

// 翻譯：沒有中文的句子交給設定好的 AI 命令列（agy 等，見 agent-cli.mjs），apply 時寫進 tr
export async function translate(id, { apply = false, dryRun = false, all = false, autoCommit = false, onLog = () => {}, signal, _workDir = WORK, _runAgentJob, _translateCommand } = {}, db) {
  assertSongId(id);
  if (signal?.aborted) throw createAbortError();
  const running = translating.get(id);
  if (running) return running;
  return track(translating, id, async () => {
    const runAgentJob = _runAgentJob || (await import("./agent-cli.mjs")).runAgentJob;
    const hasExplicitDb = db != null;
    const initialDb = db || load();
    const song = songOrThrow(initialDb, id);
    const e = lyricsEntry(initialDb, id, false);
    const command = _translateCommand || studioConfig().translate?.command;
    if (!Array.isArray(command) || !command.length) throw new Error("還沒設定翻譯工具：先在這台電腦跑 node tools/studio/agent-cli.mjs --probe");
    const todo = e.lyrics.map((l, i) => ({ n: i + 1, jp: l.jp, tr: l.tr, time: l.time })).filter(x => !GAP.test(x.jp) && x.jp.trim() && (all || !(x.tr || "").trim()));
    if (!todo.length) return { id, rows: [], files: {}, changes: [], warnings: ["每一句都有中文了（要全部重翻加 --all）"] };

    // 官方英文字幕當參考（有的話）
    const enFile = path.join(_workDir, id, "sub.en.vtt");
    const en = fs.existsSync(enFile) ? parseVtt(fs.readFileSync(enFile, "utf8")) : [];
    const enAt = t => en.find(c => t >= c.start - 0.3 && t < c.end)?.text || "";
    // 網站現有翻譯的風格範例
    const examples = ["usseewa", "odo", "shinjidai"].flatMap(sid => (initialDb.lyrics.find(x => x.id === sid)?.lyrics || []).filter(l => l.tr && !GAP.test(l.jp)).slice(2, 5).map(l => `${l.jp}　→　${l.tr}`));
    const tpl = fs.readFileSync(path.join(here, "prompts", "translate.md"), "utf8");
    const ctx = e.lyrics.filter(l => !GAP.test(l.jp)).map(l => l.jp).join("\n");
    const vars = {
      title: `${song.ja}${song.zh && song.zh !== song.ja ? `（${song.zh}）` : ""}`,
      examples: examples.join("\n"),
      context: ctx,
      lines: todo.map(x => `${x.n}. ${x.jp}${enAt(x.time) ? `　［英文字幕：${enAt(x.time)}］` : ""}`).join("\n"),
      count: String(todo.length)
    };
    const instructions = tpl.replace(/\{\{(title|examples|context|lines|count)\}\}/g, (_, k) => vars[k]);
    const want = new Set(todo.map(x => x.n));
    const isWanted = v => v && Array.isArray(v.lines) && v.lines.length >= todo.length && todo.every(x => v.lines.some(y => y.n === x.n && typeof y.tr === "string" && y.tr.trim()));
    onLog(`翻譯 ${todo.length} 句（${command[0]}）…\n`);
    const job = await runAgentJob({ command, jobDir: path.join(_workDir, id, "translate"), instructions, isWanted, timeoutSec: studioConfig().translate?.timeoutSec || 300, signal });
    if (job.aborted || signal?.aborted) throw createAbortError();
    if (!job.ok) throw new Error(`翻譯工具沒有回傳可用的結果（exit ${job.code}${job.stdoutEmpty ? "，輸出是空的" : ""}）。紀錄：${path.relative(root, job.log)}\n可以打開 ${path.relative(root, path.join(_workDir, id, "translate", "request.md"))}，貼進 agy 手動翻，再用 lines 指令寫回。`);
    const rows = job.data.lines.filter(y => want.has(y.n)).map(y => ({ n: y.n, jp: e.lyrics[y.n - 1].jp, old: e.lyrics[y.n - 1].tr || "", tr: y.tr.trim() }));
    const result = { id, ja: song.ja, tool: command[0], via: job.via, seconds: job.secs, rows, files: {}, changes: [], warnings: ["機器翻譯：請看過再發布"] };
    if (!apply) return result;

    return withWriteLock(() => {
      const freshDb = hasExplicitDb ? db : load();
      const freshEntry = lyricsEntry(freshDb, id, false);
      const used = new Set();
      const edits = [];
      for (const x of rows) {
        if (freshEntry.lyrics[x.n - 1]?.jp === x.jp && !used.has(x.n)) {
          used.add(x.n);
          edits.push({ n: x.n, tr: x.tr });
        } else {
          const idx = freshEntry.lyrics.findIndex((l, i) => !used.has(i + 1) && l.jp === x.jp && (all || !(l.tr || "").trim()));
          if (idx >= 0) {
            used.add(idx + 1);
            edits.push({ n: idx + 1, tr: x.tr });
          }
        }
      }
      if (edits.length) {
        const w = editLines(id, edits, {}, freshDb);
        Object.assign(result.files, w.files);
        result.changes.push(`翻譯 ${edits.length} 句（${command[0]}，待確認）`);
      }
      if (!dryRun) {
        const rec = path.join(_workDir, id, "translate.json");
        fs.mkdirSync(path.dirname(rec), { recursive: true });
        let prev = {};
        if (fs.existsSync(rec)) {
          try { prev = JSON.parse(fs.readFileSync(rec, "utf8")) || {}; } catch { prev = {}; }
        }
        for (const x of rows) prev[x.jp] = { tr: x.tr, by: command[0], at: new Date().toISOString() };
        fs.writeFileSync(rec, JSON.stringify(prev, null, 2));
        if (autoCommit) {
          const wc = commit({ files: result.files });
          result.written = wc.written;
        }
      }
      return result;
    });
  });
}


// ── M4：新介面用 ──
export const entryHash = e => crypto.createHash("sha1").update(JSON.stringify(e || null)).digest("hex").slice(0, 16);
const readWork = (id, f) => { try { return JSON.parse(fs.readFileSync(path.join(WORK, id, f), "utf8")); } catch { return null; } };

// 側欄：歌單＋每首在工作站的狀態
export function songsIndex(db = load()) {
  const byId = new Map(db.songs.SONGS.map(s => [s.id, s]));
  return list(db).map(r => {
    const s = byId.get(r.id) || {};
    const t = readWork(r.id, "timing-source.json");
    return {
      ...r,
      zh: s.zh || "",
      en: s.en || "",
      ro: s.ro || "",
      alias: Array.isArray(s.alias) ? s.alias : [],
      studio: fs.existsSync(path.join(WORK, r.id)),
      low: t ? t.lines.filter(x => x.level === "low" || x.level === "none").length : 0
    };
  });
}

// 一首歌在介面上要的全部資料
export function songDetail(id, db = load()) {
  assertSongId(id);
  const song = songOrThrow(db, id);
  const e = db.lyrics.find(x => x.id === id) || null;
  const a = readWork(id, "analysis.json");
  if (a) refineAnalysis(a, e);
  let research = null;
  try { research = JSON.parse(fs.readFileSync(path.join(root, "research", `${id}.json`), "utf8")); } catch {}
  return {
    song: { ...show(id, db), credit: song.credit || null, tie: song.tie || "" },
    lyrics: e ? e.lyrics : [],
    duration: e?.duration ?? lenToSec(song.len),
    base: entryHash(e),
    analysis: a && { bpm: a.bpm, firstBar: a.firstBar, barKnown: a.barKnown, beat: a.beat, sections: a.sections, climaxAudio: a.climaxAudio, envelope: a.envelope },
    timing: readWork(id, "timing-source.json"),
    translated: readWork(id, "translate.json"),
    sources: readWork(id, "sources.json"),
    research,
    hasAudio: !!audioFile(id),
    hasVocals: fs.existsSync(path.join(WORK, id, "vocals.wav")),
    acts: ACTS, pens: PEN_KEYS,
    lives: livesOf(db, id),
    live: (() => { const lv = db.live.find(x => x.id === `${id}-live`); return lv ? { ...lv, base: entryHash(lv) } : { base: entryHash(null) }; })(),
    suggestions: suggestLines(e ? e.lyrics : []),
    songSuggestion: suggestSong(song)
  };
}

// 介面存檔：整首歌詞換成介面上的版本。base 是讀取時的指紋：之後檔案被改過（命令列、另一個分頁）就擋下來
export function saveLyrics(id, lines, base, db = load(), live = null) {
  assertSongId(id);
  const song = songOrThrow(db, id);
  if (live) return saveLiveLyrics(song, lines, base, live, db);
  const e = lyricsEntry(db, id, false);
  if (base && base !== entryHash(db.lyrics.find(x => x.id === id))) {
    const err = new Error("歌詞檔在你打開之後被改過了（例如命令列、自動對時或另一個分頁）。請重新載入這首歌再改。");
    err.conflict = true;
    throw err;
  }
  const before = e.lyrics;
  const clean = tidyLines(lines, before);
  let changed = 0;
  for (let i = 0; i < Math.max(before.length, clean.length); i++) if (JSON.stringify(before[i]) !== JSON.stringify(clean[i])) changed++;
  const r = writeLyrics({ ...e, lyrics: clean }, song, false, db, [`歌詞：改了 ${changed} 句（共 ${clean.length} 句）`]);
  const after = loadFrom({ ...db.src, ...r.files });
  r.base = entryHash(after.lyrics.find(x => x.id === id));
  return r;
}


// ── M5：更新日誌、現場版、應援建議 ──

// 介面送來的一句整理成檔案格式；跟原本那句內容一樣就沿用原本的物件，改過的照原本的欄位順序
// （檔案裡欄位順序不一，例如 acts,call,sing 或 acts,sing,call；不這樣做，每次存檔沒改的句子也會出現在 diff 裡）
const sortedJSON = o => JSON.stringify(Object.keys(o).sort().reduce((a, k) => ((a[k] = o[k]), a), {}));
function tidyLines(lines, before = []) {
  return lines.map((l, i) => {
    const x = { time: Math.round(Number(l.time) * 1000) / 1000, jp: String(l.jp ?? ""), tr: String(l.tr ?? "") };
    if (l.duration != null && l.duration !== "") {
      const dur = Math.round(Number(l.duration) * 100) / 100;
      if ((typeof l.duration !== "number" && typeof l.duration !== "string") || !Number.isFinite(dur) || dur <= 0) {
        throw new Error(`第 ${i + 1} 句的 duration 不是有效正數（${l.duration}）`);
      }
      x.duration = dur;
    }
    for (const k of ["acts", "sing"]) if (Array.isArray(l[k]) && l[k].length) x[k] = l[k].slice();
    for (const k of ["call", "how"]) if (l[k]) x[k] = String(l[k]);
    const o = before[i];
    if (!o) return x;
    if (sortedJSON(o) === sortedJSON(x)) return o;
    const out = {};
    for (const k of Object.keys(o)) if (Object.hasOwn(x, k)) out[k] = x[k];
    for (const k of Object.keys(x)) if (!Object.hasOwn(out, k)) out[k] = x[k];
    return out;
  });
}

// 更新日誌：README 的規則——同一天的小更動加進當天那一版；當天還沒有就第三碼 +1 開一版
const localDate = (d = new Date()) => `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(d.getDate()).padStart(2, "0")}`;
export function addChangelog(text, { date = localDate(), file = path.join(root, "CHANGELOG.md") } = {}) {
  const raw = fs.readFileSync(file, "utf8");
  const crlf = raw.includes("\r\n"), lines = raw.replace(/\r\n/g, "\n").split("\n");
  const items = String(text).split("\n").map(t => t.trim()).filter(Boolean).map(t => (t.startsWith("- ") ? t : `- ${t}`));
  if (!items.length) throw new Error("更新日誌是空的");
  const h = lines.findIndex(l => /^## v\d+\.\d+\.\d+ — \d{4}-\d\d-\d\d/.test(l));
  if (h < 0) throw new Error("CHANGELOG.md 找不到「## vX.Y.Z — 日期」的版本標題");
  const [, ma, mi, pa, d0] = lines[h].match(/^## v(\d+)\.(\d+)\.(\d+) — (\d{4}-\d\d-\d\d)/);
  let changes;
  if (d0 === date) {
    // 加在這一版最後一個項目後面
    let end = h + 1;
    const have = new Set();
    for (let i = h + 1; i < lines.length && !lines[i].startsWith("## "); i++) if (lines[i].trim()) { end = i + 1; have.add(lines[i].trim()); }
    // 同一天發布兩次同樣的內容，不重複寫
    const add = items.filter((t, i) => !have.has(t) && items.indexOf(t) === i);
    if (!add.length) return { files: {}, changes: [`v${ma}.${mi}.${pa} 已經有這幾條，沒有重複寫`], warnings: [] };
    lines.splice(end, 0, ...add);
    changes = [`併進 v${ma}.${mi}.${pa}（${date}）${add.length < items.length ? `；${items.length - add.length} 條已經有了，沒有重複寫` : ""}`];
  } else {
    const ver = `v${ma}.${mi}.${+pa + 1}`;
    lines.splice(h, 0, `## ${ver} — ${date}`, "", ...items, "");
    changes = [`新開 ${ver}（${date}）`];
  }
  let out = lines.join("\n");
  if (crlf) out = out.replace(/\n/g, "\r\n");
  return { files: { "CHANGELOG.md": out }, changes, warnings: [] };
}

// 這首歌可以做現場版的場次：官方 LIVE 映像＋現場音源（LIVES）
function livesOf(db, id) {
  const out = [];
  const lv = db.songs.LIVE_VIDEOS[id];
  if (lv) out.push({ yt: lv.yt, concert: lv.concert || "官方現場版", official: true });
  for (const l of db.songs.LIVES[id] || []) if (!out.some(x => x.yt === l.yt)) out.push({ yt: l.yt, concert: l.concert || "LIVE 音源", official: false });
  return out;
}

// 現場版存檔：一首歌只有一份現場版時間軸（<id>-live），記著是哪一場、哪支影片
function saveLiveLyrics(song, lines, base, live, db) {
  const id = song.id;
  const cur = db.live.find(x => x.id === `${id}-live`) || null;
  if (base && base !== entryHash(cur)) {
    const err = new Error("現場版歌詞檔在你打開之後被改過了。請重新載入這首歌再改。");
    err.conflict = true;
    throw err;
  }
  if (!/^[\w-]{11}$/.test(live.yt || "")) throw new Error("現場版要有影片（11 碼 YouTube ID）");
  const duration = Math.round(Number(live.duration) || 0);
  const clean = tidyLines(lines, cur && cur.youtubeId === live.yt ? cur.lyrics : []);
  const last = clean.reduce((m, l) => Math.max(m, l.time), 0);
  const same = cur && cur.youtubeId === live.yt;
  // 同一場、每一句都沒動：不寫（舊格式的現場版也不會被順手補欄位）
  if (same && clean.length === cur.lyrics.length && clean.every((l, i) => l === cur.lyrics[i])) return { files: {}, changes: [], warnings: [], base: entryHash(cur) };
  const entry = {
    id: `${id}-live`, baseId: id, type: "live",
    title: same && cur.title ? cur.title : `${song.ja} (${live.concert})`, concert: live.concert,
    youtubeId: live.yt, duration: Math.max(same ? cur.duration || 0 : 0, duration, Math.ceil(last + 1)), lyrics: clean
  };
  if (same && JSON.stringify(Object.keys(cur)) !== JSON.stringify(Object.keys(entry))) {
    // 舊的現場版欄位順序不一樣（例如 id,title,youtubeId,duration,lyrics,baseId）：照原本的順序
    const o = {};
    for (const k of Object.keys(cur)) if (Object.hasOwn(entry, k)) o[k] = entry[k];
    for (const k of Object.keys(entry)) if (!Object.hasOwn(o, k)) o[k] = entry[k];
    Object.keys(entry).forEach(k => delete entry[k]);
    Object.assign(entry, o);
  }
  const changes = [cur && cur.youtubeId !== live.yt ? `現場版換成「${live.concert}」：${clean.length} 句（原本是「${cur.concert || cur.youtubeId}」）` : `現場版「${live.concert}」：${clean.length} 句`];
  const r = writeLyrics(entry, song, true, db, changes);
  const after = loadFrom({ ...db.src, ...r.files });
  r.base = entryHash(after.live.find(x => x.id === `${id}-live`));
  return r;
}

// 應援建議：只用量過、有一點根據的歌詞特徵（拿現有 37 首正式歌的逐句應援量的：基準是 18% 的句子有應援）
//   括號裡的和聲／口號 → 71% 有應援（拍手 41%、合唱 29%）
//   英文、而且重複出現 → 32% 是大合唱
//   出現 3 次以上 → 23% 是大合唱
// 喊聲幾乎沒辦法從歌詞猜（0.5%），不建議。全部只是候選，不會自動寫進去
export const SUGGEST_RULES = [
  { id: "paren", acts: ["sing"], rate: 0.71, why: "括號裡的和聲／口號：現有歌曲 71% 有應援（拍手 41%、合唱 29%）" },
  { id: "engRep", acts: ["sing"], rate: 0.32, why: "英文、重複出現：現有歌曲 32% 是大合唱" },
  { id: "rep3", acts: ["sing"], rate: 0.23, why: "出現 3 次以上：現有歌曲 23% 是大合唱" }
];
export function suggestLines(lyrics) {
  const GAPX = /^[（(](間奏|尾奏|前奏)/;
  const cnt = {};
  for (const l of lyrics) { const k = normLine(l.jp); if (k) cnt[k] = (cnt[k] || 0) + 1; }
  const out = [];
  lyrics.forEach((l, i) => {
    if (GAPX.test(l.jp) || (l.acts && l.acts.length)) return;
    const k = normLine(l.jp); if (!k) return;
    const asc = (l.jp.match(/[A-Za-z]/g) || []).length / Math.max(1, l.jp.replace(/\s/g, "").length);
    const rule = /^[（(].*[）)]$/.test(l.jp.trim()) ? SUGGEST_RULES[0] : asc > 0.6 && cnt[k] >= 2 ? SUGGEST_RULES[1] : cnt[k] >= 3 ? SUGGEST_RULES[2] : null;
    if (rule) out.push({ n: i + 1, jp: l.jp, acts: rule.acts, rate: rule.rate, why: rule.why, rule: rule.id });
  });
  return out;
}
// 歌曲層級：新歌還沒有應援重點時，建議照新歌的寫法寫事實，不猜動作
export function suggestSong(song) {
  if ((song.tips || []).length) return null;
  return { tips: ["演唱會尚未公開演唱，目前沒有固定應援"], why: "新歌還沒有現場資料時的寫法（例如〈シンカ〉〈Raven Sky〉）；有情報後再改" };
}
