// 3D 場館頁的分享預覽圖：每個場館一張總覽（俯瞰）＋每一區一張（從那區中間的座位看出去），存成 assets/venue-og/<場館>/<區>.jpg
// 建置時（scripts/build.mjs）有這些圖的區才產生每區分享頁 venue/<場館>/b/<區>/，og:image 指到這張圖，打開後轉到場館頁同一個座位
// 圖上的字不分語言（場館日文名＋英文名、區名），三種語言共用一張
// 用法：node scripts/build.mjs dist && node scripts/venue-og.mjs dist [場館 id …]
//   場館資料、舞台製作、3D 有改的時候重跑；WebGL 用 SwiftShader（跟 test-venue 一樣），一區大約 2 秒
import { execFileSync } from "node:child_process";
import fs from "node:fs";
import http from "node:http";
import path from "node:path";
import { createRequire } from "node:module";
import { fileURLToPath } from "node:url";
import { chromium } from "playwright";

const require = createRequire(import.meta.url);
const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const V = require(path.join(root, "shared/venue.js"));
const PRODUCTIONS = Object.fromEntries(fs.readdirSync(path.join(root, "productions")).filter(f => f.endsWith(".js")).map(f => { const p = require(path.join(root, "productions", f)); return [p.id, p]; }));
const TOURS = require(path.join(root, "tours.js")).TOURS;

const dir = path.resolve(process.argv[2] || "dist");
const only = process.argv.slice(3);
const W = 1200, H = 630;
// 目標每張 OG 圖 ~30–40 KB（4:2:0 漸進式 JPEG）：本機有 ffmpeg 就從無損 PNG 單次壓縮，否則退回 canvas JPEG 0.55
const FALLBACK_JPEG_QUALITY = 0.55;
const FFMPEG_QV = "13";
function findBin(name) {
  for (const bin of [name, `/opt/homebrew/bin/${name}`]) {
    try { execFileSync(bin, ["-h"], { stdio: "ignore" }); return bin; }
    catch (e) { if (e.status != null) return bin; }
  }
  return null;
}
const FFMPEG = findBin("ffmpeg");
const JPEGTRAN = findBin("jpegtran");
function encodeJpeg(buf, isPng) {
  let out = buf;
  if (isPng && FFMPEG) {
    out = execFileSync(FFMPEG, [
      "-v", "error", "-f", "image2pipe", "-vcodec", "png", "-i", "pipe:0",
      "-pix_fmt", "yuvj420p", "-q:v", FFMPEG_QV, "-f", "image2pipe", "-vcodec", "mjpeg", "pipe:1",
    ], { input: out, maxBuffer: 16 * 1024 * 1024 });
  }
  if (JPEGTRAN) {
    out = execFileSync(JPEGTRAN, ["-copy", "none", "-optimize", "-progressive"], {
      input: out, maxBuffer: 16 * 1024 * 1024,
    });
  }
  return out;
}

const TYPES = { ".html": "text/html; charset=utf-8", ".js": "text/javascript; charset=utf-8", ".css": "text/css; charset=utf-8", ".json": "application/json", ".svg": "image/svg+xml", ".png": "image/png", ".jpg": "image/jpeg" };
const server = http.createServer((req, res) => {
  let p = path.join(dir, decodeURIComponent(new URL(req.url, "http://x").pathname));
  if (!p.startsWith(dir)) { res.writeHead(403).end(); return; }
  if (fs.existsSync(p) && fs.statSync(p).isDirectory()) p = path.join(p, "index.html");
  if (!fs.existsSync(p)) { res.writeHead(404).end("not found"); return; }
  res.writeHead(200, { "content-type": TYPES[path.extname(p)] || "application/octet-stream" });
  fs.createReadStream(p).pipe(res);
});
await new Promise(r => server.listen(0, "127.0.0.1", r));
const BASE = `http://127.0.0.1:${server.address().port}/`;

const browser = await chromium.launch({ args: ["--use-angle=swiftshader", "--enable-unsafe-swiftshader", "--ignore-gpu-blocklist"] });
const ctx = await browser.newContext({ serviceWorkers: "block", viewport: { width: 1400, height: 900 }, deviceScaleFactor: 1, reducedMotion: "no-preference" });
await ctx.route("**/*", route => (route.request().url().startsWith(BASE) ? route.continue() : route.abort()));
let page;
async function freshPage() {
  if (page) await page.close().catch(() => {});
  page = await ctx.newPage();
  page.on("pageerror", e => console.log("  頁面錯誤：", e.message));
}
await freshPage();

// 一張連拍幾十張後，軟體算圖（swiftshader）偶爾會卡住、3D 一直沒載好：換一個新分頁再試，最多三次
async function shoot(url, lines) {
  for (let i = 1; ; i++) {
    try { return await shootOnce(url, lines); }
    catch (e) {
      if (i >= 3 || e.name !== "TimeoutError") throw e;
      process.stdout.write("↻");
      await freshPage();
    }
  }
}

// 在頁面裡：3D 畫面放大成 1200×630、觀眾一次到齊，截圖後疊上字
async function shootOnce(url, lines) {
  await page.goto(url);
  await page.waitForFunction(() => window.__venue3d, null, { timeout: 30000 });
  await page.evaluate(([w, h]) => {
    const st = document.getElementById("venueStage");
    Object.assign(st.style, { position: "fixed", left: "0", top: "0", width: w + "px", height: h + "px", zIndex: 9999, borderRadius: "0" });
    window.__venue3d.setShow(true);
  }, [W, H]);
  await page.waitForFunction(() => !window.__venue3d.getState().flying, null, { timeout: 15000 });
  await page.waitForTimeout(1800);   // 燈光、螢幕開機跑一下
  const usePng = Boolean(FFMPEG);
  const data = await page.evaluate(([w, h, lines, usePng, q]) => {
    const shot = window.__venue3d.snapshot(w);
    const c = document.createElement("canvas");
    c.width = w; c.height = h;
    const g = c.getContext("2d");
    const k = Math.max(w / shot.width, h / shot.height);
    g.drawImage(shot, (w - shot.width * k) / 2, (h - shot.height * k) / 2, shot.width * k, shot.height * k);
    const grad = g.createLinearGradient(0, h * 0.45, 0, h);
    grad.addColorStop(0, "rgba(2,3,8,0)"); grad.addColorStop(1, "rgba(2,3,8,.88)");
    g.fillStyle = grad; g.fillRect(0, 0, w, h);
    const font = 'system-ui, "Hiragino Sans", "Noto Sans JP", "PingFang TC", "Noto Sans TC", "Microsoft JhengHei", sans-serif';
    g.fillStyle = "#fff"; g.textBaseline = "alphabetic";
    g.font = `800 64px ${font}`; g.fillText(lines[0], 56, h - 118);
    g.font = `600 30px ${font}`; g.globalAlpha = .86; g.fillText(lines[1], 56, h - 70);
    g.font = `700 22px ${font}`; g.globalAlpha = .7; g.fillText(lines[2], 56, h - 34);
    return usePng ? c.toDataURL("image/png") : c.toDataURL("image/jpeg", q);
  }, [W, H, lines, usePng, FALLBACK_JPEG_QUALITY]);
  return encodeJpeg(Buffer.from(data.split(",")[1], "base64"), usePng);
}

let n = 0;
for (const f of fs.readdirSync(path.join(root, "venues")).filter(f => f.endsWith(".js"))) {
  const venue = require(path.join(root, "venues", f));
  if (only.length && !only.includes(venue.id)) continue;
  // 有場次的照場次的巡演；示意場館（沒有場次，主打巡演的製作寫了 demo）照那個製作
  const real = TOURS.find(t => (t.shows || []).some(sh => sh.venue3d === venue.id));
  const tour = real || TOURS.find(t => t.active && (((PRODUCTIONS[t.production || t.id] || {}).venues || {})[venue.id] || {}).demo);
  const prod = tour && PRODUCTIONS[tour.production || tour.id] && V.forVenue(PRODUCTIONS[tour.production || tour.id], venue);
  if (!prod) continue;
  const ogRoot = path.join(root, "assets/venue-og");
  fs.mkdirSync(ogRoot, { recursive: true });
  const out = path.join(ogRoot, venue.id);
  const tmp = path.join(ogRoot, `.${venue.id}.tmp-${process.pid}`);
  const bak = path.join(ogRoot, `.${venue.id}.bak-${process.pid}`);
  fs.rmSync(tmp, { recursive: true, force: true });
  fs.mkdirSync(tmp, { recursive: true });
  const seats = V.allSeats(venue, prod);
  const names = `${venue.name.ja} · ${venue.name.en}`, tag = "3D SEAT VIEW · ado.kuti.cc";
  try {
    fs.writeFileSync(path.join(tmp, "index.jpg"), await shoot(`${BASE}venue/${venue.id}/`, [venue.name.ja, venue.name.en, tag]));
    n++;
    // 示意場館（沒有場次）只做總覽一張：大巨蛋、世運各有兩百多區，每區一張太慢、太佔空間（使用者 2026-12-11 決定）；
    //   沒有分區圖的場館不做每區分享頁（build.mjs 的 shareBlocks 只挑有圖的區），分享座位連結時用總覽圖
    if (!real) {
      console.log(` ${venue.id}（示意，只做總覽）`);
    } else {
      for (const b of [...new Set(seats.map(s => s.block))]) {
        const s = V.blockSeat(seats, b), code = V.seatCode(s);
        const label = s.kind === "floor" ? `ARENA ${b}` : `BLOCK ${V.blockName(venue, b)}`;
        fs.writeFileSync(path.join(tmp, `${b.toLowerCase()}.jpg`), await shoot(`${BASE}venue/${venue.id}/?seat=${code}`, [label, names, `${code} · ${tag}`]));
        n++;
        process.stdout.write(".");
      }
      console.log(` ${venue.id}`);
    }
    // 全部截圖成功後再原子替換目標目錄，避免中途失敗刪掉既有已提交的 OG 圖
    fs.rmSync(bak, { recursive: true, force: true });
    const hadOut = fs.existsSync(out);
    if (hadOut) fs.renameSync(out, bak);
    try {
      fs.renameSync(tmp, out);
    } catch (swapErr) {
      if (hadOut && !fs.existsSync(out) && fs.existsSync(bak)) fs.renameSync(bak, out);
      throw swapErr;
    }
    if (hadOut) fs.rmSync(bak, { recursive: true, force: true });
  } catch (err) {
    fs.rmSync(tmp, { recursive: true, force: true });
    throw err;
  }
}
console.log(`存了 ${n} 張到 assets/venue-og/`);
await browser.close();
server.close();
