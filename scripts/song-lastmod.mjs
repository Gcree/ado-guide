// 每首歌的最後更新日（給 sitemap 的 lastmod 和結構化資料的 dateModified）
// 用 git blame 看這首歌在 songs.js 那一行、song-lyrics.js 和 song-lyrics-live.js 那一段，取最晚一次 commit 的日期。
// 只有那首歌的資料真的改了日期才會變，Google 才會相信 lastmod；換版型、改別首歌都不影響。
// 沒算進去：songs.js 裡多首共用的對照表（PEN、UT 這種一行列很多首的），改其中一首會讓整行的日期變，分不出是哪首。
// 結果快取在 node_modules/.cache/ado-guide/（key＝HEAD＋三個資料檔和這支程式的內容），資料沒動就不重跑 blame；
// 有還沒 commit 的行時不存：那些行算「今天」，隔天就變了。快取壞掉或刪掉都只是重算。
// 拿不到歷史（不是 git、或 GitHub Actions 只抓了最新一個 commit）就回傳 null，由呼叫的人改用網站更新日。
import { execFileSync } from "node:child_process";
import { createHash } from "node:crypto";
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const FILES = ["songs.js", "song-lyrics.js", "song-lyrics-live.js"];

const git = (root, args) => execFileSync("git", args, { cwd: root, encoding: "utf8", maxBuffer: 512 * 1024 * 1024, stdio: ["ignore", "pipe", "ignore"] });

// commit 當地的日期（照 commit 時的時區，跟 CHANGELOG 寫的日期一致）
function localDate(epoch, tz) {
  const m = /^([+-])(\d\d)(\d\d)$/.exec(tz || "+0000");
  const off = m ? (m[1] === "-" ? -1 : 1) * (+m[2] * 60 + +m[3]) : 0;
  return new Date((epoch + off * 60) * 1000).toISOString().slice(0, 10);
}

// 每一行最後被哪次 commit 改的日期；還沒 commit 的行是 null（當成今天）
function blameDates(root, file) {
  if (!fs.existsSync(path.join(root, file))) return [];
  // --porcelain：每個 commit 的資料只列第一次（--line-porcelain 每行都重列一次，歌詞檔會慢三倍以上）
  const out = git(root, ["blame", "--porcelain", "--", file]);
  const commits = {}, dates = [];
  let sha = null;
  for (const line of out.split("\n")) {
    const head = /^([0-9a-f]{40}) \d+ \d+/.exec(line);
    if (head) { sha = head[1]; commits[sha] = commits[sha] || {}; continue; }
    if (line.startsWith("committer-time ")) commits[sha].time = +line.slice(15);
    else if (line.startsWith("committer-tz ")) commits[sha].tz = line.slice(13);
    else if (line.startsWith("\t")) {
      const c = commits[sha];
      dates.push(/^0+$/.test(sha) ? null : localDate(c.time, c.tz));
    }
  }
  return dates;
}

const later = (a, b) => (!a ? b : !b ? a : a > b ? a : b);

function cacheKey(root, head, ids) {
  const h = createHash("sha256").update(JSON.stringify([head, ids]));
  for (const p of [fileURLToPath(import.meta.url), ...FILES.map(f => path.join(root, f))]) {
    const text = fs.existsSync(p) ? fs.readFileSync(p) : "";
    h.update(`\0${text.length}\0`).update(text);
  }
  return h.digest("hex");
}

export function songLastmod(root, ids) {
  let head;
  try {
    const [shallow, sha] = git(root, ["rev-parse", "--is-shallow-repository", "HEAD"]).trim().split("\n");
    if (shallow === "true") return null;
    head = sha;
  } catch { return null; }

  const modules = path.join(root, "node_modules"), cacheFile = path.join(modules, ".cache/ado-guide/song-lastmod.json");
  const key = cacheKey(root, head, ids);
  try {
    const c = JSON.parse(fs.readFileSync(cacheFile, "utf8"));
    if (c.key === key) return c.result;
  } catch { /* 沒有快取或讀不了：重算 */ }

  const today = new Date().toISOString().slice(0, 10);
  let uncommitted = false;
  const result = Object.fromEntries(ids.map(id => [id, null]));
  const touch = (id, d) => {
    if (d === null) uncommitted = true;
    if (id in result) result[id] = later(result[id], d === null ? today : d);
  };

  // songs.js：一首一行（{ id: "xxx", ... }）
  const songsLines = fs.readFileSync(path.join(root, "songs.js"), "utf8").split("\n");
  const songsDates = blameDates(root, "songs.js");
  songsLines.forEach((l, i) => {
    const m = /^\s*\{ id: "([^"]+)"/.exec(l);
    if (m) touch(m[1], songsDates[i]);
  });

  // 歌詞：每首從 "id": "xxx" 那行開始，到下一首的 "id" 前一行；現場版的 id 是 xxx-live
  for (const file of ["song-lyrics.js", "song-lyrics-live.js"]) {
    const p = path.join(root, file);
    if (!fs.existsSync(p)) continue;
    const lines = fs.readFileSync(p, "utf8").split("\n"), dates = blameDates(root, file);
    let cur = null;
    lines.forEach((l, i) => {
      const m = /^ {4}"id": "([^"]+)"/.exec(l);
      if (m) cur = m[1].replace(/-live$/, "");
      if (cur) touch(cur, dates[i]);
    });
  }
  if (!uncommitted && fs.existsSync(modules)) {
    try {
      fs.mkdirSync(path.dirname(cacheFile), { recursive: true });
      const tmp = `${cacheFile}.${process.pid}`;
      fs.writeFileSync(tmp, JSON.stringify({ key, result }));
      fs.renameSync(tmp, cacheFile);
    } catch { /* 存不了就算了，下次重算 */ }
  }
  return result;
}
