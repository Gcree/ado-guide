// 從網站資料匯出 data.js（在專案根目錄跑：node research/showcase/motion-graphic/src/export-data.mjs）
import fs from "node:fs"; import path from "node:path"; import { createRequire } from "node:module";
const require = createRequire(path.resolve("package.json"));
const M = require("./songs.js"), S = M.SONGS, L = require("./song-lyrics.js"), V = require("./shared/venue.js"), P = require("./productions/utattemita-2027.js");
const byId = Object.fromEntries(S.map(s => [s.id, s])); const type = s => s.collab ? "collab" : s.cover ? "cover" : "orig";
const songs = S.map(s => ({ id: s.id, ja: s.ja, y: +s.date.slice(0, 4), date: s.date, t: type(s), bpm: M.BEAT[s.id] ? M.BEAT[s.id][0] : null, pen: M.PEN[s.id] && !M.PEN[s.id].startsWith("?") ? M.PEN[s.id] : null }));
// 每首歌一行一個值：0＝一般句，字串＝第一個應援動作（排除 sug／hold 的歌；括號行只留有應援的）
const lyr = {}; L.forEach(x => { const s = byId[x.id]; const ok = s && !s.sug && !s.hold; lyr[x.id] = x.lyrics.filter(l => !/^（/.test(l.jp) || (ok && l.acts)).map(l => ok && l.acts && l.acts.length ? l.acts[0] : 0); });
const venues = {};
for (const id of ["ariake-arena", "asue-arena-osaka", "port-messe-nagoya"]) {
  const v = require("./venues/" + id + ".js"); v.id = id; const prod = V.forVenue(P, v); const seats = V.allSeats(v, prod); const c = V.targets(v, prod).cage;
  venues[id] = { name: v.name.zh, n: seats.length, cage: [c[0], c[2]], pts: id === "ariake-arena" ? seats.map(s => [+s.x.toFixed(2), +s.z.toFixed(2), +Math.hypot(s.x - c[0], s.y + 1.2 - c[1], s.z - c[2]).toFixed(1), s.block, s.row, s.num]) : null };
}
const out = path.join(path.dirname(new URL(import.meta.url).pathname), "data.js");
fs.writeFileSync(out, "window.DATA=" + JSON.stringify({ songs, lyr, venues }) + ";");
console.log("✓", out, Object.values(venues).map(v => v.name + " " + v.n).join("、"));
