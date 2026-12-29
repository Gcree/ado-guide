#!/usr/bin/env node
// 檢查歌曲與歌詞資料完整性與正確性
// 用法：node scripts/check-data.mjs

import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { createRequire } from "node:module";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const require = createRequire(import.meta.url);

const {
  SONGS, UT, PEN, BEAT, CLIMAX, LIVES, LIVE_VIDEOS,
  SERIES = [], PRACTICE = {}, ALBUMS = [], CREDIT = {}, TIE = {}, ALIAS = {}
} = require(path.join(root, "songs.js"));
const LYRICS = require(path.join(root, "song-lyrics.js"));
const LYRICS_LIVE = require(path.join(root, "song-lyrics-live.js"));
const I18N = require(path.join(root, "i18n.js"));
const { TOURS = [] } = fs.existsSync(path.join(root, "tours.js")) ? require(path.join(root, "tours.js")) : {};

const parseLen = str => str.split(":").reduce((a, b) => a * 60 + +b, 0);
const ALLOWED_ACTS = new Set(["sing", "clap", "wave", "sway", "jump", "call", "gesture", "listen"]);
const ALLOWED_PENS = new Set([..."青水白赤桃紫橙黄緑彩"]);
const YT_RE = /^[\w-]{11}$/;
// niconico 影片（YouTube 沒有官方版時才用，例如只投稿在 niconico 的歌ってみた）：nico 是影片 ID，nicoThumb 是縮圖網址（不含 .M／.L 尾碼）
const NICO_RE = /^(sm|so|nm)\d+$/;
const NICO_THUMB_RE = /^https:\/\/nicovideo\.cdn\.nimg\.jp\/thumbnails\/\d+\/\d+\.\d+$/;
const LEN_RE = /^\d+:[0-5]\d$/;
const DATE_RE = /^\d{4}-\d{2}-\d{2}$/;

const errors = [];
const warns = [];

const error = (msg) => errors.push(msg);
const warn = (msg) => warns.push(msg);

const isValidDate = (str) => {
  if (typeof str !== "string" || !DATE_RE.test(str)) return false;
  const d = new Date(`${str}T00:00:00Z`);
  return !Number.isNaN(d.getTime()) && d.toISOString().slice(0, 10) === str;
};

// 重複 ID 檢查與索引建立
const songsMap = new Map();
for (const s of SONGS) {
  if (songsMap.has(s.id)) error(`[${s.id}] songs.js 中有重複的歌曲 ID`);
  else songsMap.set(s.id, s);
}

const lyricsMap = new Map();
for (const b of LYRICS) {
  if (lyricsMap.has(b.id)) error(`[${b.id}] song-lyrics.js 中有重複的歌曲 ID`);
  else lyricsMap.set(b.id, b);
}

const liveLyricsMap = new Map();
const liveBaseSeen = new Set();
for (const b of LYRICS_LIVE) {
  if (liveLyricsMap.has(b.id)) error(`[${b.id}] song-lyrics-live.js 中有重複的 ID`);
  else liveLyricsMap.set(b.id, b);
  const baseId = b.baseId || String(b.id || "").replace(/-live$/, "");
  if (liveBaseSeen.has(baseId)) error(`[${b.id}] song-lyrics-live.js 中有重複的 baseId "${baseId}"`);
  else liveBaseSeen.add(baseId);
}

// 1. songs.js 基本欄位與 song-lyrics.js 一致性檢查
for (const s of SONGS) {
  const allowEmpty = Boolean(s.upcoming || s.hold);
  if (s.nico !== undefined) {
    if (!NICO_RE.test(s.nico)) error(`[${s.id}] songs.js 的 nico 格式不對（應為 sm／so／nm 開頭加數字）: ${s.nico}`);
    if (s.yt) error(`[${s.id}] 有 YouTube 影片（yt）就不要再填 nico：nico 只給 YouTube 沒有官方版的歌`);
    if (!NICO_THUMB_RE.test(s.nicoThumb || "")) error(`[${s.id}] 有 nico 就要有 nicoThumb（https://nicovideo.cdn.nimg.jp/thumbnails/…，不含 .M／.L）: ${s.nicoThumb}`);
  } else if (s.nicoThumb !== undefined) error(`[${s.id}] 有 nicoThumb 但沒有 nico`);
  if (s.nico === undefined && (s.yt === "" ? !allowEmpty : !YT_RE.test(s.yt || ""))) error(`[${s.id}] songs.js 的 yt 格式不對（應為 11 碼）: ${s.yt}`);
  if (s.len === "" ? !allowEmpty : !LEN_RE.test(s.len || "")) error(`[${s.id}] songs.js 的 len 格式不對（應為 M:SS）: ${s.len}`);
  if (!isValidDate(s.date)) error(`[${s.id}] songs.js 的 date 格式不對（應為 YYYY-MM-DD）: ${s.date}`);
  if (!lyricsMap.has(s.id)) error(`[${s.id}] 在 songs.js 存在，但在 song-lyrics.js 找不到對應項目`);
}
for (const b of LYRICS) {
  if (!songsMap.has(b.id)) error(`[${b.id}] 在 song-lyrics.js 存在，但在 songs.js 找不到對應項目`);
}
const tourIds = new Set();
for (const tour of TOURS) {
  if (!tour.id || tourIds.has(tour.id)) error(`[tour:${tour.id}] tours.js 巡演 ID 缺少或重複`);
  else tourIds.add(tour.id);
  for (const g of (tour.groups || [])) {
    for (const sid of (g.songs || [])) {
      if (!songsMap.has(sid)) error(`[tour:${tour.id}/${g.id}] 找不到歌曲 ID "${sid}"`);
    }
  }
  if (tour.wishlist && Array.isArray(tour.wishlist.songs)) {
    for (const x of tour.wishlist.songs) {
      if (typeof x === "string") {
        if (!songsMap.has(x)) error(`[tour:${tour.id}/wishlist] 找不到歌曲 ID "${x}"`);
      } else if (!x || typeof x !== "object" || (!x.id && !x.ja)) {
        error(`[tour:${tour.id}/wishlist] 項目要是歌曲 ID、{ id } 或 { ja }`);
      } else if (x.id && !songsMap.has(x.id)) {
        error(`[tour:${tour.id}/wishlist] 找不到歌曲 ID "${x.id}"`);
      }
    }
  }
  for (const sh of (tour.shows || [])) {
    if (!isValidDate(sh.date)) error(`[tour:${tour.id}/${sh.id}] 日期格式錯誤: ${sh.date}`);
    // 實際歌單（songs／encore）：歌曲 ID，或本站還沒收錄的 { ja: "曲名" }（可加 id 連到已收錄的歌）
    for (const key of ["songs", "encore"]) {
      for (const x of (sh[key] || [])) {
        if (typeof x === "string") {
          if (!songsMap.has(x)) error(`[tour:${tour.id}/${sh.id}] ${key} 找不到歌曲 ID "${x}"`);
        } else if (!x || typeof x !== "object" || !x.ja) {
          error(`[tour:${tour.id}/${sh.id}] ${key} 的項目要是歌曲 ID，或 { ja: "曲名" }`);
        } else if (x.id && !songsMap.has(x.id)) {
          error(`[tour:${tour.id}/${sh.id}] ${key} 找不到歌曲 ID "${x.id}"`);
        }
      }
    }
    if ((sh.encore || []).length && !(sh.songs || []).length) error(`[tour:${tour.id}/${sh.id}] 有安可曲但沒有本篇歌單`);
    if ((sh.songs || []).length && !(sh.source && sh.source.url)) warn(`[tour:${tour.id}/${sh.id}] 已填實際歌單但沒有來源（source.url）`);
  }
}

for (const s of SONGS) {
  const b = lyricsMap.get(s.id);
  if (!b) continue;
  // song-lyrics.js 的 youtubeId 是歌詞時間對的那支影片：niconico 的歌填 nico 的 ID
  const vidId = s.yt || s.nico || "";
  if (!vidId) {
    if (b.youtubeId !== "") {
      error(`[${s.id}] yt 為空時，song-lyrics.js 的 youtubeId 也必須為空（目前: ${b.youtubeId}）`);
    }
    if (b.duration !== 0) {
      error(`[${s.id}] yt 為空時，song-lyrics.js 的 duration 必須為 0（目前: ${b.duration}）`);
    }
    if (!Array.isArray(b.lyrics) || b.lyrics.length !== 0) {
      error(`[${s.id}] yt 為空時，song-lyrics.js 的 lyrics 必須為空陣列`);
    }
  } else {
    if (vidId !== b.youtubeId) {
      error(`[${s.id}] 影片 ID 不一致: songs.js=${vidId}, song-lyrics.js=${b.youtubeId}`);
    }
    if (LEN_RE.test(s.len || "")) {
      const sDur = parseLen(s.len);
      if (typeof b.duration !== "number" || !Number.isFinite(b.duration) || Math.abs(sDur - b.duration) > 2) {
        error(`[${s.id}] 曲長差距大於 2 秒: songs.js=${s.len} (${sDur}s), song-lyrics.js=${b.duration}s`);
      }
    }
  }
}

const emptyLyricsHold = [];
const emptyLyricsUpcoming = [];

// 共用歌詞區塊檢查（MV 與現場版）
function validateLyricsBlock(b, dur, { label, song = null, isLive = false }) {
  const prefix = isLive ? `[${b.id} (${label})]` : `[${b.id}]`;
  const isEmptyPlaceholder = !isLive && song && !song.yt && !song.nico && (song.upcoming || song.hold) && b.youtubeId === "" && b.duration === 0 && (!Array.isArray(b.lyrics) || b.lyrics.length === 0);
  if (!isEmptyPlaceholder && (typeof b.duration !== "number" || !Number.isFinite(b.duration) || b.duration <= 0)) {
    error(`${prefix} duration 不是有效的正數 (${b.duration})`);
  }
  const lines = Array.isArray(b.lyrics) ? b.lyrics : [];
  let prevTime = -Infinity;
  let missingTr = 0;

  lines.forEach((l, idx) => {
    const lineNum = idx + 1;
    if (typeof l.time !== "number" || !Number.isFinite(l.time)) {
      error(`${prefix} 第 ${lineNum} 行: time 不是有效數字 (${l.time})`);
    } else {
      if (l.time < 0 || (typeof dur === "number" && l.time > dur)) {
        error(`${prefix} 第 ${lineNum} 行: time (${l.time}s) 超出歌曲範圍 0~${dur}s`);
      }
      if (l.time <= prevTime) {
        error(`${prefix} 第 ${lineNum} 行: time (${l.time}s) 小於或等於前一行時間 (${prevTime}s)，未嚴格遞增`);
      }
      prevTime = l.time;
    }

    if (l.duration !== undefined) {
      if (typeof l.duration !== "number" || !Number.isFinite(l.duration) || l.duration <= 0) {
        error(`${prefix} 第 ${lineNum} 行: duration (${l.duration}) 必須大於 0`);
      } else {
        const next = lines[idx + 1];
        if (next && typeof l.time === "number" && typeof next.time === "number" && l.time + l.duration > next.time + 0.05) {
          warn(`${prefix} 第 ${lineNum} 行: duration (${l.time} + ${l.duration} = ${(l.time + l.duration).toFixed(2)}s) 與下一行 (${next.time}s) 重疊超過 0.05s`);
        }
      }
    }

    if (l.acts !== undefined) {
      if (!Array.isArray(l.acts)) {
        error(`${prefix} 第 ${lineNum} 行: acts 不是陣列`);
      } else {
        for (const a of l.acts) {
          if (!ALLOWED_ACTS.has(a)) error(`${prefix} 第 ${lineNum} 行: acts 包含無效動作 "${a}"`);
        }
        if (song?.free && l.acts.some(a => a !== "listen")) {
          error(`${prefix} 第 ${lineNum} 行: 歌曲標記 free: true 卻包含逐行動作 [${l.acts.join(", ")}]`);
        }
      }
    }

    if (l.sing !== undefined) {
      if (!Array.isArray(l.sing)) {
        error(`${prefix} 第 ${lineNum} 行: sing 不是陣列`);
      } else {
        const jp = l.jp || "";
        for (const w of l.sing) {
          if (typeof w !== "string" || !w || !jp.includes(w)) {
            error(`${prefix} 第 ${lineNum} 行: sing 字串 "${w}" 未出現在日文歌詞 jp: "${jp}" 之中`);
          }
        }
      }
    }

    if (typeof l.call === "string" && /反拍|offbeat/i.test(l.call)) {
      if (/offbeat/i.test(l.call)) {
        error(`${prefix} 第 ${lineNum} 行: 反拍拍手的 call 請寫「反拍」，不要寫英文 offbeat ("${l.call}")`);
      }
      if (!Array.isArray(l.acts) || !l.acts.includes("clap")) {
        error(`${prefix} 第 ${lineNum} 行: call 含「反拍」時 acts 必須包含 "clap"`);
      }
    }
    if (typeof l.how === "string" && /反拍|offbeat/i.test(l.how)) {
      error(`${prefix} 第 ${lineNum} 行: 反拍拍手請設 acts 含 "clap" 與 call: "反拍"（CLI 可用 --offbeat），不要寫在 how 欄位 ("${l.how}")`);
    }

    const jp = (l.jp || "").trim();
    if (!/^[（(].*[)）]$/.test(jp) && !(l.tr || "").trim()) missingTr++;
  });

  if (!lines.length) {
    if (!isLive && song?.upcoming) emptyLyricsUpcoming.push(b.id);
    else if (!isLive && song?.hold) emptyLyricsHold.push(b.id);
    else warn(`${prefix} 沒有逐行歌詞資料`);
  } else if (missingTr > 0) {
    warn(`${prefix} 有 ${missingTr} / ${lines.length} 行非括號補位行缺少中文翻譯 tr`);
  }
}

// 2. MV 歌詞檢查
for (const b of LYRICS) {
  const s = songsMap.get(b.id);
  const dur = s && LEN_RE.test(s.len || "") ? parseLen(s.len) : b.duration;
  validateLyricsBlock(b, dur, { label: "MV", song: s, isLive: false });
}

// 2.1 LIVE 歌詞完整檢查（含 LIVE_VIDEOS／metadata 一致性）
for (const b of LYRICS_LIVE) {
  const baseId = b.baseId || String(b.id || "").replace(/-live$/, "");
  const song = songsMap.get(baseId);
  if (!b.baseId || !song) {
    error(`[${b.id}] song-lyrics-live.js 的 baseId "${b.baseId}" 不存在於 songs.js`);
  }
  if (b.type !== "live") error(`[${b.id}] song-lyrics-live.js 缺少或錯誤的 type（應為 "live"）: ${b.type}`);
  if (typeof b.title !== "string" || !b.title.trim()) error(`[${b.id}] song-lyrics-live.js 缺少 title`);
  if (typeof b.concert !== "string" || !b.concert.trim()) error(`[${b.id}] song-lyrics-live.js 缺少 concert`);
  if (!YT_RE.test(b.youtubeId || "")) error(`[${b.id}] song-lyrics-live.js 的 youtubeId 格式不對: ${b.youtubeId}`);
  const lv = LIVE_VIDEOS[baseId];
  if (lv) {
    if (b.youtubeId !== lv.yt) {
      error(`[${b.id}] youtubeId (${b.youtubeId}) 與 songs.js LIVE_VIDEOS (${lv.yt}) 不一致`);
    }
    if (b.concert !== lv.concert) {
      error(`[${b.id}] concert ("${b.concert}") 與 songs.js LIVE_VIDEOS ("${lv.concert}") 不一致`);
    }
    if (typeof lv.start === "number" && typeof lv.end === "number") {
      const clipDur = lv.end - lv.start;
      if (typeof b.duration === "number" && Math.abs(b.duration - clipDur) > 5) {
        error(`[${b.id}] duration (${b.duration}s) 與 LIVE_VIDEOS 區間長度 (${clipDur}s) 差距超過 5 秒`);
      }
    }
  } else if (song && !(song.live && b.youtubeId === song.yt)) {
    error(`[${b.id}] 在 song-lyrics-live.js 存在，但在 songs.js LIVE_VIDEOS 找不到對應項目（且非 live: true 主影片）`);
  }
  validateLyricsBlock(b, b.duration, { label: "LIVE", song, isLive: true });
}

// 3. SONGS 中的 acts 與 free/tips 檢查
for (const s of SONGS) {
  for (const a of (s.acts || [])) {
    if (!ALLOWED_ACTS.has(a)) error(`[${s.id}] songs.js 中的 acts 包含無效動作 "${a}"`);
  }
  if (s.free && (s.acts || []).length > 0) {
    error(`[${s.id}] 標記 free: true 卻同時設定 acts: ${JSON.stringify(s.acts)}`);
  }
  if (!s.free && !s.hold && !s.sug) {
    if (!Array.isArray(s.tips) || s.tips.length === 0) {
      error(`[${s.id}] 未標記 free／hold／sug，且未填寫任何 tips 應援重點`);
    }
  }
  if (!s.free && !s.hold) {
    const b = lyricsMap.get(s.id);
    const songActs = new Set(s.acts || []);
    const lineActs = new Set((b?.lyrics || []).flatMap(l => l.acts || []));
    const missing = [...lineActs].filter(a => !songActs.has(a));
    if (missing.length) {
      error(`[${s.id}] 逐句歌詞包含動作 [${missing.join(", ")}]，但 songs.js 的 acts 未同步收錄`);
    }
    if (!s.sug && (b?.lyrics || []).length > 0) {
      const extra = [...songActs].filter(a => !lineActs.has(a));
      if (extra.length) {
        error(`[${s.id}] songs.js 的 acts 包含 [${extra.join(", ")}]，但 song-lyrics.js 沒有任何逐句標記該動作`);
      }
    }
  }
}

// 4. 各資料表的歌曲 ID 存在檢查
function checkMapIds(tableName, obj) {
  for (const id of Object.keys(obj || {})) {
    if (!songsMap.has(id)) error(`[${id}] 在 ${tableName} 表中存在，但不在 songs.js 歌單中`);
  }
}
checkMapIds("UT", UT);
checkMapIds("PEN", PEN);
checkMapIds("BEAT", BEAT);
checkMapIds("CLIMAX", CLIMAX);
checkMapIds("LIVES", LIVES);
checkMapIds("LIVE_VIDEOS", LIVE_VIDEOS);
checkMapIds("CREDIT", CREDIT);
checkMapIds("TIE", TIE);
checkMapIds("ALIAS", ALIAS);

for (const g of SERIES) {
  const seen = new Set();
  for (const id of (g.ids || [])) {
    if (!songsMap.has(id)) error(`[${id}] 在 SERIES「${g.name}」存在，但不在 songs.js 歌單中`);
    if (seen.has(id)) error(`[${id}] 在 SERIES「${g.name}」重複出現`);
    seen.add(id);
  }
}

const albumSeen = new Set();
for (const a of ALBUMS) {
  for (const id of (a.ids || [])) {
    if (!songsMap.has(id)) error(`[${id}] 在 ALBUMS「${a.name}」存在，但不在 songs.js 歌單中`);
    if (albumSeen.has(id)) error(`[${id}] 在 ALBUMS 中重複出現`);
    albumSeen.add(id);
  }
}

const practiceSeen = new Set();
for (const [tier, ids] of Object.entries(PRACTICE)) {
  for (const id of (ids || [])) {
    if (!songsMap.has(id)) error(`[${id}] 在 PRACTICE 第 ${tier} 層存在，但不在 songs.js 歌單中`);
    if (practiceSeen.has(id)) error(`[${id}] 在 PRACTICE 中重複出現`);
    practiceSeen.add(id);
  }
}

// 5. PEN 格式檢查
for (const [id, val] of Object.entries(PEN)) {
  if (typeof val !== "string" || !val.length) {
    error(`[${id}] PEN 格式錯誤: "${val}"`);
    continue;
  }
  for (let i = 0; i < val.length; i++) {
    const c = val[i];
    if (i === 0 && c === "?") continue;
    if (!ALLOWED_PENS.has(c)) error(`[${id}] PEN 包含未定義顏色字元 "${c}" (完整: "${val}")`);
  }
}

// 6. BEAT 與 CLIMAX 檢查
for (const [id, val] of Object.entries(BEAT)) {
  if (!Array.isArray(val) || val.length !== 3) {
    error(`[${id}] BEAT 格式錯誤，應為 [BPM, 秒數, 0或1]: ${JSON.stringify(val)}`);
    continue;
  }
  const [bpm, sec, conf] = val;
  if (typeof bpm !== "number" || bpm < 60 || bpm > 220) error(`[${id}] BEAT BPM (${bpm}) 超出有效範圍 60–220`);
  if (typeof sec !== "number" || sec < 0) error(`[${id}] BEAT 秒數 (${sec}) 無效`);
  if (conf !== 0 && conf !== 1) error(`[${id}] BEAT 置信度標記 (${conf}) 應為 0 或 1`);
}

for (const [id, sec] of Object.entries(CLIMAX)) {
  const s = songsMap.get(id);
  if (!s || !LEN_RE.test(s.len || "")) continue;
  const dur = parseLen(s.len);
  if (typeof sec !== "number" || sec < 0 || sec >= dur) {
    error(`[${id}] CLIMAX 秒數 (${sec}) 無效或超出曲長 (${dur}s)`);
  }
}

// 7. LIVES 與 LIVE_VIDEOS 檢查
for (const [id, tracks] of Object.entries(LIVES || {})) {
  if (!Array.isArray(tracks) || tracks.length === 0) {
    error(`[${id}] LIVES 項目必須為非空陣列`);
    continue;
  }
  const seen = new Set();
  for (const t of tracks) {
    if (!t || !t.concert || !t.yt) {
      error(`[${id}] LIVES 項目缺少 concert 或 yt: ${JSON.stringify(t)}`);
      continue;
    }
    if (!YT_RE.test(t.yt)) error(`[${id}] LIVES 的 YouTube ID 格式不對（應為 11 碼）: ${t.yt}`);
    if (seen.has(t.yt)) error(`[${id}] LIVES 有重複的影片: ${t.yt}`);
    seen.add(t.yt);
    if (songsMap.get(id)?.yt === t.yt) warn(`[${id}] LIVES 的 ${t.yt} 和主播放影片相同，現場音源選單會重複`);
  }
}

for (const [id, item] of Object.entries(LIVE_VIDEOS || {})) {
  if (!item || !item.concert || !item.yt) {
    error(`[${id}] LIVE_VIDEOS 項目缺少 concert 或 yt: ${JSON.stringify(item)}`);
    continue;
  }
  if (!YT_RE.test(item.yt)) error(`[${id}] LIVE_VIDEOS 的 YouTube ID 格式不對（應為 11 碼）: ${item.yt}`);
  if (item.start !== undefined && (typeof item.start !== "number" || !Number.isFinite(item.start) || item.start < 0)) {
    error(`[${id}] LIVE_VIDEOS 的 start 必須為非負數字: ${item.start}`);
  }
  if (item.end !== undefined && (typeof item.end !== "number" || !Number.isFinite(item.end) || item.end <= (item.start || 0))) {
    error(`[${id}] LIVE_VIDEOS 的 end 必須大於 start: start=${item.start}, end=${item.end}`);
  }
  if (songsMap.get(id)?.yt === item.yt) warn(`[${id}] LIVE_VIDEOS 的 ${item.yt} 和主 MV 相同`);
}

// 8. i18n.js 重複 key 檢查（掃描原始碼）與靜態 T("...") 覆蓋檢查
const i18nRaw = fs.readFileSync(path.join(root, "i18n.js"), "utf8");
{
  let locale = null;
  const seen = { en: new Map(), ja: new Map() };
  i18nRaw.split(/\r?\n/).forEach((line, idx) => {
    const lm = line.match(/^\s{4}(en|ja):\s*\{/);
    if (lm) { locale = lm[1]; return; }
    if (locale && /^\s{4}\}/.test(line)) { locale = null; return; }
    if (!locale) return;
    const km = line.match(/^\s{6}("(?:[^"\\]|\\.)*")\s*:/);
    if (!km) return;
    const key = JSON.parse(km[1]);
    if (seen[locale].has(key)) {
      error(`[i18n.js:${idx + 1}] ${locale} 有重複的 key「${key}」（前一次出現在第 ${seen[locale].get(key)} 行）`);
    } else {
      seen[locale].set(key, idx + 1);
    }
  });
}

function checkI18nKey(key, source) {
  if (!key) return;
  for (const loc of ["en", "ja"]) {
    if (!Object.hasOwn(I18N[loc] || {}, key)) {
      error(`[i18n] ${source} 的 key「${key}」缺少 ${loc} 翻譯`);
    }
  }
}

const scanFiles = ["app.js", "scripts/build.mjs", "shared/render.js"];
const buildDir = path.join(root, "scripts", "build");
if (fs.existsSync(buildDir)) {
  for (const f of fs.readdirSync(buildDir).sort()) {
    if (f.endsWith(".mjs")) scanFiles.push(`scripts/build/${f}`);
  }
}
const jsDir = path.join(root, "js");
if (fs.existsSync(jsDir)) {
  for (const f of fs.readdirSync(jsDir).sort()) {
    if (f.endsWith(".js")) scanFiles.push(`js/${f}`);
  }
}
for (const file of scanFiles) {
  const fullPath = path.join(root, file);
  if (!fs.existsSync(fullPath)) continue;
  const src = fs.readFileSync(fullPath, "utf8");
  const re = /\bT\(\s*("(?:[^"\\]|\\.)*"|'(?:[^'\\]|\\.)*')/g;
  let m;
  while ((m = re.exec(src))) {
    const raw = m[1];
    const key = raw.startsWith('"') ? JSON.parse(raw) : raw.slice(1, -1).replace(/\\'/g, "'");
    checkI18nKey(key, file);
  }
}
for (const s of SONGS) {
  if (!s.hold && !s.sug) (s.tips || []).forEach(t => checkI18nKey(t, `songs.js[${s.id}].tips`));
  if (s.tie) checkI18nKey(s.tie, `songs.js[${s.id}].tie`);
  if (s.album) checkI18nKey(s.album, `songs.js[${s.id}].album`);
}
for (const g of SERIES) checkI18nKey(g.name, "songs.js SERIES");
for (const b of [...LYRICS, ...LYRICS_LIVE]) {
  for (const l of (b.lyrics || [])) {
    if (l.call && !l.call.includes("反拍")) checkI18nKey(l.call, `lyrics[${b.id}].call`);
    const jp = (l.jp || "").trim();
    if (/^（[^）]+）$/.test(jp)) checkI18nKey(jp, `lyrics[${b.id}].jp`);
  }
}

// 8.5 karaoke-cache.json 檢查（若存在）
const karaokeCachePath = path.join(root, "karaoke-cache.json");
if (fs.existsSync(karaokeCachePath)) {
  let parsed = null;
  try {
    parsed = JSON.parse(fs.readFileSync(karaokeCachePath, "utf8"));
  } catch (err) {
    error(`[karaoke-cache.json] JSON 解析失敗: ${err.message}`);
  }
  if (parsed !== null) {
    if (typeof parsed !== "object" || Array.isArray(parsed)) {
      error(`[karaoke-cache.json] 根結構必須為 JSON 物件`);
    } else {
      for (const [id, entry] of Object.entries(parsed)) {
        if (!songsMap.has(id)) error(`[karaoke-cache.json] "${id}" 不在 songs.js 歌單中`);
        if (!entry || typeof entry !== "object" || Array.isArray(entry) || !Array.isArray(entry.lines)) {
          error(`[karaoke-cache.json] "${id}" 項目格式錯誤（缺少 lines 陣列）`);
        }
      }
    }
  }
}

// 8b. 3D 場館資料（venues/<id>.js）：各區座位數要等於官方數字、座位不重複不重疊、不在地板上、不穿牆穿屋頂；出處檔要在
const VENUE = require(path.join(root, "shared/venue.js"));
const venueDir = path.join(root, "venues");
for (const f of fs.existsSync(venueDir) ? fs.readdirSync(venueDir).filter(f => f.endsWith(".js")).sort() : []) {
  const v = require(path.join(venueDir, f));
  const id = f.replace(/\.js$/, "");
  if (v.id !== id) error(`venues/${f}：id 是 ${v.id}，要跟檔名 ${id} 一樣`);
  if (!v.name || !v.name.zh || !v.name.en || !v.name.ja) error(`venues/${f}：name 要有 zh、en、ja`);
  if (!v.research || !fs.existsSync(path.join(root, v.research))) error(`venues/${f}：找不到出處檔 ${v.research}`);
  for (const e of VENUE.validate(v)) error(`venues/${f}：${e}`);
  // 座位心得（venues/notes/<id>.json，計劃書 2.9）：人工審核後才放；區要存在、要有出處、只收文字
  const notesFile = path.join(venueDir, "notes", `${id}.json`);
  if (fs.existsSync(notesFile)) {
    let notes = [];
    try { notes = JSON.parse(fs.readFileSync(notesFile, "utf8")); } catch (e) { error(`venues/notes/${id}.json：JSON 格式錯誤（${e.message}）`); }
    const pd = path.join(root, "productions"), blockIds = new Set(VENUE.allSeats(v, null).map(s => s.block));
    for (const pf of fs.existsSync(pd) ? fs.readdirSync(pd).filter(x => x.endsWith(".js")) : []) {
      const pr = require(path.join(pd, pf));
      if ((pr.venues || {})[id]) VENUE.allSeats(v, pr).forEach(s => blockIds.add(s.block));
    }
    (Array.isArray(notes) ? notes : [notes]).forEach((n, i) => {
      const at = `venues/notes/${id}.json 第 ${i + 1} 則`;
      if (!blockIds.has(n.block)) error(`${at}：區 ${n.block} 不存在`);
      if (n.rows && !(Array.isArray(n.rows) && n.rows.length === 2 && n.rows[0] <= n.rows[1])) error(`${at}：rows 要寫成 [起, 迄]`);
      if (!n.text || typeof n.text !== "string" || n.text.length > 240) error(`${at}：text 要有內容、240 字以內`);
      if (!["zh", "en", "ja"].includes(n.lang)) error(`${at}：lang 只能是 zh、en、ja`);
      if (!n.source || !n.source.name) error(`${at}：要有 source（{ name, url }；表單投稿寫 { name: "投稿" }）`);
      if (n.date && !/^\d{4}-\d{2}(-\d{2})?$/.test(n.date)) error(`${at}：date 寫成 YYYY-MM 或 YYYY-MM-DD`);
    });
  }
}

// 8c. 舞台製作（productions/<id>.js）：每個有配置的場館都要存在；地板座位要在地板上、離舞台前緣 2m 以上、不重複；
//     票種指到的區要存在；狀態只能是 predicted／confirmed；場次的 venue3d 要指到有的場館
const prodDir = path.join(root, "productions");
const venueIds = new Set(fs.existsSync(venueDir) ? fs.readdirSync(venueDir).filter(f => f.endsWith(".js")).map(f => f.replace(/\.js$/, "")) : []);
for (const f of fs.existsSync(prodDir) ? fs.readdirSync(prodDir).filter(f => f.endsWith(".js")).sort() : []) {
  const p = require(path.join(prodDir, f));
  const where = `productions/${f}`;
  if (p.id !== f.replace(/\.js$/, "")) error(`${where}：id 是 ${p.id}，要跟檔名一樣`);
  if (!["predicted", "confirmed"].includes(p.status)) error(`${where}：status 只能是 predicted 或 confirmed`);
  if (!p.research || !fs.existsSync(path.join(root, p.research))) error(`${where}：找不到出處檔 ${p.research}`);
  for (const vid of Object.keys(p.venues || {})) {
    if (!venueIds.has(vid)) { error(`${where}：venues 裡的 ${vid} 沒有 venues/${vid}.js`); continue; }
    const v = require(path.join(venueDir, `${vid}.js`));
    const floor = VENUE.buildFloorSeats(v, p);
    const stg = VENUE.forVenue(p, v).stage;                  // 場館可以換舞台大小（forVenue）
    const front = VENUE.origin(v, p) + stg.setback + stg.d;
    const seen = new Set();
    for (const s of floor) {
      const code = VENUE.seatCode(s);
      if (seen.has(code)) error(`${where}：${vid} 地板 ${code} 重複`);
      seen.add(code);
      if (s.z < front + 2) error(`${where}：${vid} 地板 ${code} 離舞台前緣不到 2m`);
      if (Math.abs(s.x) > v.floor.w / 2 - 0.5 || Math.abs(s.z) > v.floor.d / 2 - 0.5 || (v.floor.shape && !VENUE.onFloor(v, s.x, s.z, 0.5))) error(`${where}：${vid} 地板 ${code} 超出地板`);
    }
    const standIds = new Set(v.blocks.map(b => b.id)), floorLetters = new Set((p.venues[vid].floor || {}).rows || []);
    const over = p.venues[vid].tickets || {};
    for (const id of Object.keys(over)) if (!(p.tickets || []).some(t => t.id === id)) error(`${where}：${vid} 的 tickets 有不存在的票種 ${id}`);
    // 示意場館（Ado 沒有在這裡的場次，demo）不顯示票種，不對票種的區
    for (const t0 of p.venues[vid].demo ? [] : p.tickets || []) {
      const t = { ...t0, ...(over[t0.id] || {}) };
      // 看台區可以寫 "D"、"A:10-24"（這區這幾排）、"*:1-9"（每一區這幾排）
      for (const z of t.stand || []) {
        const [b, rr] = String(z).split(":");
        if (b !== "*" && !standIds.has(b)) error(`${where}：票種 ${t.id} 的看台區 ${b} 在 ${vid} 不存在`);
        if (rr && !/^\d+(-\d+)?$/.test(rr)) error(`${where}：票種 ${t.id} 的看台區 ${z} 排的範圍寫成 "區:起-迄"`);
      }
      for (const b of t.floor || []) if (!floorLetters.has(b)) error(`${where}：票種 ${t.id} 的地板區 ${b} 在 ${vid} 不存在`);
      if (!["predicted", "confirmed"].includes(t.status)) error(`${where}：票種 ${t.id} 的 status 只能是 predicted 或 confirmed`);
    }
    for (const b of p.venues[vid].behind || []) if (!standIds.has(b)) error(`${where}：behind 的 ${b} 在 ${vid} 不存在`);
    // 舞台和螢幕不能插進看台（小場館的看台貼著舞台；螢幕可以在場館配置 screens 裡逐塊改位置）
    const all = VENUE.allSeats(v, p), zs = z => VENUE.origin(v, p) + z, st = VENUE.forVenue(p, v).stage;   // 場館可以換舞台大小
    const hit = VENUE.standSeatsIn(all, -st.w / 2, st.w / 2, zs(st.setback), zs(st.setback + st.d), st.h + 0.5, 0);
    if (hit.length) error(`${where}：${vid} 舞台壓到看台座位 ${hit.slice(0, 3).map(VENUE.seatCode).join("、")}`);
    for (const sc of VENUE.screens(v, p)) {
      const x = sc.at[0], z = zs(sc.at[2]), a = ((sc.yaw || 0) * Math.PI) / 180, ca = Math.cos(a), sa = Math.sin(a);
      // 斜擺的螢幕（yaw）：換到螢幕自己的座標（u 沿著螢幕、n 往前）再比
      const h = sc.yaw ? all.filter(s => {
        if (s.kind === "floor" || s.y >= sc.at[1] + sc.h / 2) return false;
        const dx = s.x - x, dz = s.z - z, u = dx * ca - dz * sa, n = dx * sa + dz * ca;
        return Math.abs(u) < sc.w / 2 + 0.4 && n > -1 && n < 0.7;
      }) : VENUE.standSeatsIn(all, x - sc.w / 2, x + sc.w / 2, z - 0.6, z + 0.3, sc.at[1] + sc.h / 2);
      if (h.length) error(`${where}：${vid} 螢幕 ${sc.id} 插進看台（${h.slice(0, 3).map(VENUE.seatCode).join("、")}），在 venues.${vid}.screens 改位置`);
    }
  }
}
for (const t of (require(path.join(root, "tours.js")).TOURS || [])) {
  for (const sh of t.shows || []) if (sh.venue3d && !venueIds.has(sh.venue3d)) error(`tours.js：${t.id} ${sh.id} 的 venue3d 指到不存在的場館 ${sh.venue3d}`);
}

// 8d. 工作站資料檔排版相容性（避免手改壞掉導致 tools/studio/cli.mjs 與工作站無法寫入）
{
  const LyricsStore = require(path.join(root, "tools/studio/lyrics-store.js"));
  const MetaStore = require(path.join(root, "tools/studio/song-meta-store.js"));
  const songsRaw = fs.readFileSync(path.join(root, "songs.js"), "utf8");
  const lyRaw = fs.readFileSync(path.join(root, "song-lyrics.js"), "utf8");
  const lyLiveRaw = fs.readFileSync(path.join(root, "song-lyrics-live.js"), "utf8");
  try { LyricsStore.parse(lyRaw, "mv"); } catch (e) { error(`[studio-format] ${e.message}`); }
  try { LyricsStore.parse(lyLiveRaw, "live"); } catch (e) { error(`[studio-format] ${e.message}`); }
  for (const s of SONGS) {
    try {
      const m = MetaStore.readMeta(songsRaw, i18nRaw, s.id);
      MetaStore.applyMeta(songsRaw, i18nRaw, m);
    } catch (e) {
      error(`[studio-format] [${s.id}] ${e.message}`);
    }
  }
}

// 8e. 應援情報包 schema 檢查（research/<id>.json）
{
  const ALLOWED_KINDS = new Set(["note", "x", "blog", "video"]);
  const ALLOWED_STATUS = new Set(["", "sug", "free", "hold"]);
  const researchDir = path.join(root, "research");
  for (const f of fs.existsSync(researchDir) ? fs.readdirSync(researchDir).filter(x => x.endsWith(".json")).sort() : []) {
    const id = f.replace(/\.json$/, "");
    const at = `research/${f}`;
    let d;
    try { d = JSON.parse(fs.readFileSync(path.join(researchDir, f), "utf8")); } catch (e) { error(`${at}：JSON 解析失敗（${e.message}）`); continue; }
    if (!d || typeof d !== "object" || Array.isArray(d)) { error(`${at}：根結構必須是物件`); continue; }
    if (d.id !== id) error(`${at}：id (${d.id}) 必須跟檔名 ${id} 一樣`);
    if (!songsMap.has(id)) error(`${at}：歌曲 ID "${id}" 不存在於 songs.js`);
    if (!isValidDate(d.updated)) error(`${at}：updated (${d.updated}) 必須是有效 YYYY-MM-DD 日期`);
    if (!Array.isArray(d.sources) || !d.sources.length) {
      error(`${at}：sources 必須是非空陣列`);
    } else {
      d.sources.forEach((src, i) => {
        if (!src || typeof src !== "object") { error(`${at}：sources[${i}] 必須是物件`); return; }
        if (typeof src.url !== "string" || !/^https?:\/\//.test(src.url)) error(`${at}：sources[${i}].url 必須是 http(s) 網址`);
        if (typeof src.who !== "string" || !src.who.trim()) error(`${at}：sources[${i}].who 不能為空`);
        if (!ALLOWED_KINDS.has(src.kind)) error(`${at}：sources[${i}].kind ("${src.kind}") 只能是 note|x|blog|video`);
        if (src.date && !/^\d{4}-\d{2}(-\d{2})?$/.test(src.date)) error(`${at}：sources[${i}].date ("${src.date}") 應為 YYYY-MM 或 YYYY-MM-DD`);
      });
    }
    const srcLen = Array.isArray(d.sources) ? d.sources.length : 0;
    const checkSrcIdx = (arr, field) => {
      if (!Array.isArray(arr)) { error(`${at}：${field} 必須是陣列`); return; }
      for (const idx of arr) {
        if (!Number.isInteger(idx) || idx < 0 || idx >= srcLen) error(`${at}：${field} 索引 ${idx} 超出 sources 範圍 (0..${srcLen - 1})`);
      }
    };
    if (d.pen !== undefined && d.pen !== null) {
      if (typeof d.pen !== "object" || Array.isArray(d.pen)) error(`${at}：pen 必須是物件或 null`);
      else {
        if (!Array.isArray(d.pen.colors)) error(`${at}：pen.colors 必須是陣列`);
        else for (const c of d.pen.colors) if (!ALLOWED_PENS.has(c)) error(`${at}：pen.colors 包含無效顏色 "${c}"`);
        if (d.pen.src !== undefined) checkSrcIdx(d.pen.src, "pen.src");
        if (d.pen.sure !== undefined && typeof d.pen.sure !== "boolean") error(`${at}：pen.sure 必須是布林值`);
      }
    }
    if (d.status !== undefined && !ALLOWED_STATUS.has(d.status)) error(`${at}：status ("${d.status}") 只能是 ""|sug|free|hold`);
    if (d.tips !== undefined && (!Array.isArray(d.tips) || d.tips.some(t => typeof t !== "string" || !t.trim()))) error(`${at}：tips 必須是非空字串陣列`);
    if (d.lines !== undefined) {
      if (!Array.isArray(d.lines)) error(`${at}：lines 必須是陣列`);
      else d.lines.forEach((l, i) => {
        if (!l || typeof l !== "object") { error(`${at}：lines[${i}] 必須是物件`); return; }
        if (typeof l.jp !== "string" || !l.jp.trim()) error(`${at}：lines[${i}].jp 不能為空`);
        if (l.acts !== undefined) {
          if (!Array.isArray(l.acts)) error(`${at}：lines[${i}].acts 必須是陣列`);
          else for (const a of l.acts) if (!ALLOWED_ACTS.has(a)) error(`${at}：lines[${i}].acts 包含無效動作 "${a}"`);
        }
        if (l.src !== undefined) checkSrcIdx(l.src, `lines[${i}].src`);
        if (l.sure !== undefined && typeof l.sure !== "boolean") error(`${at}：lines[${i}].sure 必須是布林值`);
      });
    }
  }
}

// 8f. 3D 場館三語文案對齊（shared/venue-copy.js）與場館國家／地區／短名檢查
{
  const VC = require(path.join(root, "shared/venue-copy.js"));
  const walkCopy = (obj, prefix = "") => {
    const out = {};
    for (const [k, v] of Object.entries(obj || {})) {
      const p = prefix ? `${prefix}.${k}` : k;
      if (Array.isArray(v)) {
        out[`${p}.length`] = String(v.length);
        v.forEach((item, i) => {
          if (item && typeof item === "object") Object.assign(out, walkCopy(item, `${p}[${i}]`));
          else out[`${p}[${i}]`] = item;
        });
      } else if (v && typeof v === "object") {
        Object.assign(out, walkCopy(v, p));
      } else {
        out[p] = v;
      }
    }
    return out;
  };
  const phOf = s => [...new Set(String(s).match(/\{\d+\}/g) || [])].sort().join(",");
  const zhMap = walkCopy(VC.zh);
  for (const lang of ["en", "ja"]) {
    const langMap = walkCopy(VC[lang]);
    for (const k of Object.keys(zhMap)) {
      if (!Object.hasOwn(langMap, k)) error(`[venue-copy] ${lang} 缺少 key「${k}」`);
      else {
        if (typeof langMap[k] !== "string" || !langMap[k].trim()) error(`[venue-copy] ${lang}.${k} 不能為空`);
        if (phOf(zhMap[k]) !== phOf(langMap[k])) error(`[venue-copy] ${lang}.${k} 佔位符與 zh 不一致（zh: "${phOf(zhMap[k])}", ${lang}: "${phOf(langMap[k])}"）`);
      }
    }
    for (const k of Object.keys(langMap)) {
      if (!Object.hasOwn(zhMap, k)) error(`[venue-copy] ${lang} 多出 zh 沒有的 key「${k}」`);
    }
  }
  for (const f of fs.existsSync(venueDir) ? fs.readdirSync(venueDir).filter(x => x.endsWith(".js")).sort() : []) {
    const v = require(path.join(venueDir, f));
    for (const lang of ["zh", "en", "ja"]) {
      const c = VC[lang]?.countries?.[v.country];
      if (!c || !c.regions?.[v.region]) error(`venues/${f}：country/region (${v.country}/${v.region}) 在 shared/venue-copy.js[${lang}].countries 找不到`);
    }
    if (v.short !== undefined && (!v.short || !v.short.zh || !v.short.en || !v.short.ja)) {
      error(`venues/${f}：short 必須同時包含 zh、en、ja`);
    }
  }
}

// 8g. CHANGELOG.md 格式與遞減版本／日期檢查
{
  const clLines = fs.readFileSync(path.join(root, "CHANGELOG.md"), "utf8").split(/\r?\n/);
  const headings = clLines.map((l, idx) => ({ l, line: idx + 1 })).filter(x => x.l.startsWith("## "));
  if (!headings.length) error("[CHANGELOG.md] 找不到任何「## vX.Y.Z — YYYY-MM-DD」版本標題");
  const seenVers = new Set();
  let prev = null;
  for (const { l, line } of headings) {
    const m = l.match(/^## (v(\d+)\.(\d+)\.(\d+)) — (\d{4}-\d{2}-\d{2})$/);
    if (!m) { error(`[CHANGELOG.md:${line}] 版本標題格式錯誤（應為 "## vX.Y.Z — YYYY-MM-DD"）：${l}`); continue; }
    const ver = m[1], tuple = [+m[2], +m[3], +m[4]], date = m[5];
    if (!isValidDate(date)) error(`[CHANGELOG.md:${line}] 日期無效：${date}`);
    if (seenVers.has(ver)) error(`[CHANGELOG.md:${line}] 版本號重複：${ver}`);
    seenVers.add(ver);
    if (prev) {
      const cmp = (prev.tuple[0] - tuple[0]) || (prev.tuple[1] - tuple[1]) || (prev.tuple[2] - tuple[2]);
      if (cmp <= 0) error(`[CHANGELOG.md:${line}] 版本順序未由新到舊遞減（${prev.ver} 在 ${ver} 之前）`);
      if (prev.date < date) error(`[CHANGELOG.md:${line}] 日期順序未由新到舊遞減（${prev.date} 在 ${date} 之前）`);
    }
    prev = { ver, tuple, date };
  }
}

// 8h. 3D 打包檔存在性檢查
for (const asset of ["assets/venue3d.js"]) {
  const full = path.join(root, asset);
  if (!fs.existsSync(full) || fs.statSync(full).size === 0) error(`[stage3d] 缺少或空白的 3D 打包檔：${asset}（請跑 npm run stage3d:build）`);
}

// 8i. video-colors/ 與 LIVE_VIDEOS／song-lyrics-live.js 一致性檢查
{
  const vcDir = path.join(root, "video-colors");
  if (fs.existsSync(vcDir)) {
    const vcFiles = fs.readdirSync(vcDir).filter(f => f.endsWith(".json") && f !== "index.json").map(f => f.replace(/\.json$/, "")).sort();
    const idxPath = path.join(vcDir, "index.json");
    if (!fs.existsSync(idxPath)) {
      error("[video-colors] 缺少 video-colors/index.json");
    } else {
      let idxSongs = [];
      try {
        const idxObj = JSON.parse(fs.readFileSync(idxPath, "utf8"));
        idxSongs = Array.isArray(idxObj?.songs) ? idxObj.songs : [];
      } catch (e) {
        error(`[video-colors/index.json] JSON 解析失敗: ${e.message}`);
      }
      const idxSet = new Set(idxSongs);
      const fileSet = new Set(vcFiles);
      for (const id of vcFiles) if (!idxSet.has(id)) error(`[video-colors/index.json] 漏列既有檔案 "${id}.json"`);
      for (const id of idxSongs) if (!fileSet.has(id)) error(`[video-colors/index.json] 列出不存在的檔案 "${id}.json"`);
    }
    for (const id of vcFiles) {
      let vc;
      try { vc = JSON.parse(fs.readFileSync(path.join(vcDir, `${id}.json`), "utf8")); } catch (e) { error(`[video-colors/${id}.json] JSON 解析失敗: ${e.message}`); continue; }
      if (id.endsWith("-live")) {
        const baseId = id.slice(0, -5);
        if (!songsMap.has(baseId)) error(`[video-colors/${id}.json] baseId "${baseId}" 不存在於 songs.js`);
        const lv = LIVE_VIDEOS[baseId];
        if (lv && vc.yt !== lv.yt) error(`[video-colors/${id}.json] yt (${vc.yt}) 與 LIVE_VIDEOS (${lv.yt}) 不一致`);
        const liveEntry = liveLyricsMap.get(id);
        if (liveEntry) {
          if (vc.yt !== liveEntry.youtubeId) error(`[video-colors/${id}.json] yt (${vc.yt}) 與 song-lyrics-live.js (${liveEntry.youtubeId}) 不一致`);
          if (typeof vc.dur === "number" && typeof liveEntry.duration === "number" && Math.abs(liveEntry.duration - vc.dur) > 5) {
            error(`[${id}] song-lyrics-live.js duration (${liveEntry.duration}s) 與 video-colors/${id}.json dur (${vc.dur}s) 差距超過 5 秒`);
          }
        }
      } else {
        const s = songsMap.get(id);
        if (!s) error(`[video-colors/${id}.json] "${id}" 不存在於 songs.js`);
        else {
          const vid = s.yt || s.nico || "";
          if (vid && vc.yt !== vid) error(`[video-colors/${id}.json] yt (${vc.yt}) 與 songs.js (${vid}) 不一致`);
        }
      }
    }
  }
}

// 8j. apple-previews.js 孤兒 ID 與格式檢查
{
  const applePath = path.join(root, "apple-previews.js");
  if (fs.existsSync(applePath)) {
    const APPLE = require(applePath);
    if (typeof APPLE?.PREFIX !== "string" || !APPLE.PREFIX.startsWith("https://")) {
      error(`[apple-previews.js] PREFIX 必須為 https:// 網址字串`);
    }
    if (!APPLE?.TRACKS || typeof APPLE.TRACKS !== "object" || Array.isArray(APPLE.TRACKS)) {
      error(`[apple-previews.js] TRACKS 必須為物件`);
    } else {
      for (const [id, val] of Object.entries(APPLE.TRACKS)) {
        if (!songsMap.has(id)) error(`[apple-previews.js] "${id}" 不存在於 songs.js 歌單中`);
        if (!Array.isArray(val) || val.length !== 2 || !Number.isInteger(val[0]) || val[0] <= 0 || typeof val[1] !== "string" || !val[1].endsWith(".m4a")) {
          error(`[apple-previews.js] "${id}" 格式錯誤，應為 [正整數 trackId, "*.m4a 路徑"]: ${JSON.stringify(val)}`);
        }
      }
    }
  }
}

// 8k. CREDIT.x 與既有 songs.js 歌名重複檢查
{
  const existingTitles = new Set(SONGS.flatMap(s => [s.ja, s.zh, s.en].filter(Boolean)));
  for (const [id, c] of Object.entries(CREDIT || {})) {
    for (const title of (c?.x || [])) {
      if (existingTitles.has(title)) {
        error(`[${id}] CREDIT.x 的「${title}」已收錄在 songs.js 中，應移除`);
      }
    }
  }
}

// 8l. tours.js 預熱分組重複曲目檢查
for (const tour of TOURS) {
  const seenGroup = new Map();
  for (const g of (tour.groups || [])) {
    for (const sid of (g.songs || [])) {
      if (seenGroup.has(sid)) {
        error(`[tour:${tour.id}/${g.id}] 歌曲 ID "${sid}" 重複出現在預熱分組（前一次出現在 ${seenGroup.get(sid)}）`);
      } else {
        seenGroup.set(sid, g.id);
      }
    }
  }
}

// 8m. tools/romaji/overrides.json 過時項目與格式檢查
{
  const overPath = path.join(root, "tools/romaji/overrides.json");
  if (fs.existsSync(overPath)) {
    let over = null;
    try { over = JSON.parse(fs.readFileSync(overPath, "utf8")); } catch (e) { error(`[tools/romaji/overrides.json] JSON 解析失敗: ${e.message}`); }
    if (over && typeof over === "object" && !Array.isArray(over)) {
      const jpById = new Map();
      const addJp = (k, jp) => {
        if (!jpById.has(k)) jpById.set(k, new Set());
        jpById.get(k).add(jp);
      };
      for (const b of [...LYRICS, ...LYRICS_LIVE]) {
        const baseId = b.baseId || String(b.id || "").replace(/-live$/, "");
        for (const l of (b.lyrics || [])) {
          if (!l.jp) continue;
          addJp(b.id, l.jp);
          addJp(baseId, l.jp);
        }
      }
      for (const [id, map] of Object.entries(over)) {
        if (!songsMap.has(id) && !liveLyricsMap.has(id)) {
          error(`[overrides.json] "${id}" 不存在於 songs.js 或 song-lyrics-live.js`);
          continue;
        }
        if (!map || typeof map !== "object" || Array.isArray(map)) {
          error(`[overrides.json] "${id}" 必須為物件`);
          continue;
        }
        const jpSet = jpById.get(id);
        for (const [jp, ro] of Object.entries(map)) {
          if (!jpSet || !jpSet.has(jp)) error(`[overrides.json] [${id}] 過時項目：歌詞中找不到「${jp}」`);
          if (typeof ro !== "string" || !ro.trim()) error(`[overrides.json] [${id}] 「${jp}」的羅馬拼音不能為空`);
          else if (/[\u3040-\u30ff\u4e00-\u9fff]/.test(ro)) error(`[overrides.json] [${id}] 「${jp}」的羅馬拼音殘留日文字元: ${ro}`);
        }
      }
    }
  }
}

// 8n. i18n.js、guide-data.js、tours.js 三語對稱與佔位符一致性檢查
{
  const numPh = s => [...new Set(String(s).match(/\{\d+\}/g) || [])].sort().join(",");
  const namedPh = s => [...new Set(String(s).match(/\{[\w]+\}/g) || [])].sort().join(",");
  const walkObj = (obj, prefix = "") => {
    const out = {};
    for (const [k, v] of Object.entries(obj || {})) {
      const p = prefix ? `${prefix}.${k}` : k;
      if (Array.isArray(v)) {
        out[`${p}.length`] = String(v.length);
        v.forEach((item, i) => {
          if (item && typeof item === "object") Object.assign(out, walkObj(item, `${p}[${i}]`));
          else out[`${p}[${i}]`] = item;
        });
      } else if (v && typeof v === "object") {
        Object.assign(out, walkObj(v, p));
      } else {
        out[p] = v;
      }
    }
    return out;
  };
  const checkTriCopy = (label, copy, optionalKeys = new Set()) => {
    if (!copy || !copy.zh || !copy.en || !copy.ja) {
      error(`[${label}] copy 必須同時包含 zh、en、ja`);
      return;
    }
    const zhMap = walkObj(copy.zh);
    for (const lang of ["en", "ja"]) {
      const langMap = walkObj(copy[lang]);
      for (const k of Object.keys(zhMap)) {
        if (optionalKeys.has(k)) continue;
        if (!Object.hasOwn(langMap, k)) {
          error(`[${label}] ${lang} 缺少 key「${k}」`);
        } else if (typeof zhMap[k] === "string") {
          if (typeof langMap[k] !== "string" || !langMap[k].trim()) error(`[${label}] ${lang}.${k} 不能為空`);
          else if (namedPh(zhMap[k]) !== namedPh(langMap[k])) {
            error(`[${label}] ${lang}.${k} 佔位符與 zh 不一致（zh: "${namedPh(zhMap[k])}", ${lang}: "${namedPh(langMap[k])}"）`);
          }
        }
      }
      for (const k of Object.keys(langMap)) {
        if (optionalKeys.has(k)) continue;
        if (!Object.hasOwn(zhMap, k)) error(`[${label}] ${lang} 多出 zh 沒有的 key「${k}」`);
      }
    }
  };

  // i18n.js en/ja key 對稱與 {0} 佔位符檢查（允許刻意留空的前後綴，如 en["開始練"] / ja["從"]）
  const enObj = I18N.en || {}, jaObj = I18N.ja || {};
  for (const k of Object.keys(enObj)) {
    if (!Object.hasOwn(jaObj, k)) error(`[i18n.js] en 有 key「${k}」，但 ja 缺少`);
    if (typeof enObj[k] !== "string") error(`[i18n.js] en["${k}"] 必須為字串`);
    else if (numPh(k) !== numPh(enObj[k])) error(`[i18n.js] en["${k}"] 佔位符與中文 key 不一致（zh: "${numPh(k)}", en: "${numPh(enObj[k])}"）`);
  }
  for (const k of Object.keys(jaObj)) {
    if (!Object.hasOwn(enObj, k)) error(`[i18n.js] ja 有 key「${k}」，但 en 缺少`);
    if (typeof jaObj[k] !== "string") error(`[i18n.js] ja["${k}"] 必須為字串`);
    else if (numPh(k) !== numPh(jaObj[k])) error(`[i18n.js] ja["${k}"] 佔位符與中文 key 不一致（zh: "${numPh(k)}", ja: "${numPh(jaObj[k])}"）`);
  }

  // guide-data.js 三語對稱與佔位符檢查
  const guidePath = path.join(root, "guide-data.js");
  if (fs.existsSync(guidePath)) {
    const { GUIDE } = require(guidePath);
    checkTriCopy("guide-data.js", GUIDE?.copy);
  }

  // tours.js 三語對稱與佔位符檢查（heroName 為可選的中日斷行提示）
  const checkTriObj = (label, obj) => {
    if (!obj || typeof obj !== "object") { error(`[${label}] 缺少三語物件`); return; }
    for (const lang of ["zh", "en", "ja"]) {
      if (typeof obj[lang] !== "string" || !obj[lang].trim()) error(`[${label}] 缺少 ${lang} 文案`);
    }
  };
  for (const tour of TOURS) {
    checkTriCopy(`tours.js:${tour.id}`, tour.copy, new Set(["heroName"]));
    for (const sh of (tour.shows || [])) {
      for (const f of ["city", "day", "venue"]) checkTriObj(`tours.js:${tour.id}/${sh.id}.${f}`, sh[f]);
      if (sh.note) checkTriObj(`tours.js:${tour.id}/${sh.id}.note`, sh.note);
    }
    for (const g of (tour.groups || [])) {
      for (const f of ["short", "sub"]) checkTriObj(`tours.js:${tour.id}/${g.id}.${f}`, g[f]);
      for (const [bid, bval] of Object.entries(g.badges || {})) checkTriObj(`tours.js:${tour.id}/${g.id}.badges.${bid}`, bval);
    }
    if (tour.wishlist) {
      checkTriObj(`tours.js:${tour.id}/wishlist.title`, tour.wishlist.title);
      checkTriObj(`tours.js:${tour.id}/wishlist.sub`, tour.wishlist.sub);
      (tour.wishlist.songs || []).forEach((x, idx) => {
        if (x && typeof x === "object") {
          if (x.note) checkTriObj(`tours.js:${tour.id}/wishlist.songs[${idx}].note`, x.note);
          if (x.sub) checkTriObj(`tours.js:${tour.id}/wishlist.songs[${idx}].sub`, x.sub);
        }
      });
    }
  }
}

// 9. WARN 提醒（不使檢查失敗）
if (emptyLyricsHold.length) warn(`整理中（hold）且沒有逐行歌詞的歌曲 (${emptyLyricsHold.length} 首): ${emptyLyricsHold.join(", ")}`);
if (emptyLyricsUpcoming.length) warn(`預留曲目（upcoming）尚無 MV 與逐行歌詞 (${emptyLyricsUpcoming.length} 首): ${emptyLyricsUpcoming.join(", ")}`);

const missingUT = SONGS.filter(s => !s.upcoming && !UT[s.id]).map(s => s.id);
if (missingUT.length) warn(`缺少 UT（歌ネット）編號的歌曲 (${missingUT.length} 首): ${missingUT.join(", ")}`);

const missingBEAT = SONGS.filter(s => !s.upcoming && !BEAT[s.id]).map(s => s.id);
if (missingBEAT.length) warn(`缺少 BEAT 拍點資料的歌曲 (${missingBEAT.length} 首): ${missingBEAT.join(", ")}`);

const missingCLIMAX = SONGS.filter(s => !s.upcoming && !CLIMAX[s.id]).map(s => s.id);
if (missingCLIMAX.length) warn(`缺少 CLIMAX 副歌高潮秒數的歌曲 (${missingCLIMAX.length} 首): ${missingCLIMAX.join(", ")}`);

// 印出結果
if (warns.length) {
  console.log(`=== 資料檢查提醒 (WARN: ${warns.length} 則) ===`);
  for (const w of warns) console.log(`[WARN] ${w}`);
}

if (errors.length) {
  console.error(`\n=== 資料檢查失敗 (ERROR: ${errors.length} 則) ===`);
  for (const e of errors) console.error(`[ERROR] ${e}`);
  process.exit(1);
} else {
  console.log(`\n資料檢查通過：0 個錯誤，${warns.length} 個提醒。`);
  process.exit(0);
}
