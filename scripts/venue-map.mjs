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

const css = `<style>
.vm-floor{fill:#f6f3d8;stroke:#b9b39a}
.vm-fixed,.vm-retractable{fill:rgba(40,50,90,.06);stroke:rgba(40,50,90,.35);stroke-width:1}
.vm-retractable{stroke-dasharray:4 3}
.vm-label{font:700 34px system-ui,sans-serif;fill:#1d2333;paint-order:stroke;stroke:#fff;stroke-width:6px}
.vm-seat{stroke:#888}.vm-2F{stroke:#d0457a;fill:#d0457a}.vm-3F{stroke:#2f9a5a;fill:#2f9a5a}.vm-4F{stroke:#3170c8;fill:#3170c8}
.lg{font:20px system-ui,sans-serif;fill:#1d2333}
</style>`;
let svg = V.mapSvg(venue, { seats, dots: true, scale: 8, label: venue.name.zh });
const vb = svg.match(/viewBox="0 0 ([\d.]+) ([\d.]+)"/);
const W = +vb[1], H = +vb[2];
const pad = 4, walls = venue.shell.walls;
const X = x => ((x + walls.x + pad) * 8).toFixed(1), Y = z => ((z + walls.z + pad) * 8).toFixed(1);
// 上面留一條放「舞台那端」，下面留兩行圖說
const TOP = 40, BOT = 110;
const legend = `
<text class="lg" x="${X(0)}" y="${-TOP / 2 + 7}" text-anchor="middle">▲ 舞台那端（北）</text>
<g class="lg">
  <circle cx="24" cy="${H + 30}" r="6" class="vm-2F"/><text x="38" y="${H + 37}">2F</text>
  <circle cx="94" cy="${H + 30}" r="6" class="vm-3F"/><text x="108" y="${H + 37}">3F</text>
  <circle cx="164" cy="${H + 30}" r="6" class="vm-4F"/><text x="178" y="${H + 37}">4F（含上段）</text>
  <text x="18" y="${H + 70}">固定席 ${sum(c.fixed).toLocaleString()} 席・可動席（虛線框）${sum(c.retractable).toLocaleString()} 席，各區都等於官方座位數。</text>
  <text x="18" y="${H + 98}">位置依官方平面圖量測；排的高度、各排座號分佈有推估（出處見 ${venue.research}）。</text>
</g>`;
svg = svg
  .replace(/viewBox="0 0 ([\d.]+) ([\d.]+)"/, `viewBox="0 ${-TOP} ${W} ${H + TOP + BOT}"`)
  .replace(/(<svg[^>]*>)/, `$1\n${css}\n<rect y="${-TOP}" width="${W}" height="${H + TOP + BOT}" fill="#fff"/>`)
  .replace("</svg>", `${legend}\n</svg>`);
fs.writeFileSync(out, svg);
console.log(`${path.relative(root, out)}：${seats.length.toLocaleString()} 個座位`);
