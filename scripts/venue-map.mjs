#!/usr/bin/env node
// 畫場館的俯視座位圖（每個座位一個點），拿來跟官方平面圖對照、檢查資料
// 用法：node scripts/venue-map.mjs ariake-arena [輸出.svg]（預設 docs/venue3d-<id>-map.svg）
import fs from "node:fs";
import path from "node:path";
import { createRequire } from "node:module";
import { fileURLToPath } from "node:url";

const require = createRequire(import.meta.url);
const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const id = process.argv[2] || "ariake-arena";
const out = process.argv[3] || path.join(root, `docs/venue3d-${id}-map.svg`);
const V = require(path.join(root, "shared/venue.js"));
const venue = require(path.join(root, `venues/${id}.js`));
const seats = V.buildSeats(venue);
const c = V.countSeats(seats);
const sum = o => Object.values(o).reduce((a, b) => a + b, 0);

const PALETTE = ["#d0457a", "#2f9a5a", "#3170c8", "#d97706", "#7c3aed", "#0891b2"];
const seatLevels = new Set(seats.map(s => s.level));
const levels = [...new Set([...Object.keys(venue.levels || {}), ...seats.map(s => s.level)])].filter(lv => seatLevels.has(lv));
const levelCss = levels.map((lv, i) => {
  const col = PALETTE[i % PALETTE.length];
  return `.vm-${lv}{stroke:${col};fill:${col}}`;
}).join("");

const css = `<style>
.vm-floor{fill:#f6f3d8;stroke:#b9b39a}
.vm-fixed,.vm-retractable{fill:rgba(40,50,90,.06);stroke:rgba(40,50,90,.35);stroke-width:1}
.vm-retractable{stroke-dasharray:4 3}
.vm-label{font:700 34px system-ui,sans-serif;fill:#1d2333;paint-order:stroke;stroke:#fff;stroke-width:6px}
.vm-seat{stroke:#888}${levelCss}
.lg{font:20px system-ui,sans-serif;fill:#1d2333}
</style>`;
let svg = V.mapSvg(venue, { seats, dots: true, scale: 8, label: venue.name.zh });
const vbRe = /viewBox="([-\d.]+) ([-\d.]+) ([\d.]+) ([\d.]+)"/;
const vb = svg.match(vbRe);
if (!vb) throw new Error(`無法解析 ${id} 的 SVG viewBox`);
const VX = +vb[1], VY = +vb[2], W = +vb[3], H = +vb[4];
const pad = 4, walls = venue.shell.walls;
const X = x => ((x + walls.x + pad) * 8).toFixed(1);
// 上面留一條放「舞台那端」，下面留兩行圖說
const TOP = 40, BOT = 110;
let lx = VX + 24;
const levelItems = levels.map(lv => {
  const item = `<circle cx="${lx}" cy="${VY + H + 30}" r="6" class="vm-${lv}"/><text x="${lx + 14}" y="${VY + H + 37}">${lv}</text>`;
  lx += Math.max(82, lv.length * 22 + 52);
  return item;
}).join("\n  ");
const legend = `
<text class="lg" x="${X(0)}" y="${VY - TOP / 2 + 7}" text-anchor="middle">▲ 舞台那端（北）</text>
<g class="lg">
  ${levelItems}
  <text x="${VX + 18}" y="${VY + H + 70}">固定席 ${sum(c.fixed).toLocaleString()} 席・可動席（虛線框）${sum(c.retractable).toLocaleString()} 席，各區都等於官方座位數。</text>
  <text x="${VX + 18}" y="${VY + H + 98}">位置依官方平面圖量測；排的高度、各排座號分佈有推估（出處見 ${venue.research}）。</text>
</g>`;
svg = svg
  .replace(vbRe, `viewBox="${VX} ${VY - TOP} ${W} ${H + TOP + BOT}"`)
  .replace(/(<svg[^>]*>)/, `$1\n${css}\n<rect x="${VX}" y="${VY - TOP}" width="${W}" height="${H + TOP + BOT}" fill="#fff"/>`)
  .replace("</svg>", `${legend}\n</svg>`);
fs.mkdirSync(path.dirname(out), { recursive: true });
fs.writeFileSync(out, svg);
console.log(`${path.relative(root, out)}：${seats.length.toLocaleString()} 個座位`);
