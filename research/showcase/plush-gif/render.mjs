// 輸出純享 GIF：node research/showcase/plush-gif/render.mjs [動作…]
//   不給參數 → 8 個單一動作＋八宮格，共 9 個 GIF，寫到 out/
//   node render.mjs jump all8 → 只輸出跳躍和八宮格
// 自帶靜態伺服器（以 repo 根目錄為根）＋Playwright 逐格截圖，ffmpeg 兩段式調色盤（不抖色，像素邊緣保持乾淨）編碼。
import { chromium } from "playwright";
import fs from "node:fs"; import path from "node:path"; import http from "node:http"; import os from "node:os";
import { execFileSync } from "node:child_process";

const HERE = import.meta.dirname, ROOT = path.resolve(HERE, "../../..");
const FPS = 25;   // GIF 一格 4/100 秒；120 BPM 一拍 12.5 格
const ALL = ["jump", "clap", "offbeat", "call", "wave", "sing", "gesture", "listen", "all8"];
const todo = process.argv.slice(2).length ? process.argv.slice(2) : ALL;
for (const k of todo) if (!ALL.includes(k)) throw new Error(`不認得「${k}」，可用：${ALL.join(" ")}`);

const MIME = { ".html": "text/html", ".js": "text/javascript", ".css": "text/css", ".svg": "image/svg+xml", ".png": "image/png" };
const srv = http.createServer((q, r) => {
  const f = path.join(ROOT, decodeURIComponent(new URL(q.url, "http://x").pathname));
  if (!f.startsWith(ROOT) || !fs.existsSync(f) || fs.statSync(f).isDirectory()) { r.writeHead(404); return r.end(); }
  r.writeHead(200, { "content-type": MIME[path.extname(f)] || "application/octet-stream" }); fs.createReadStream(f).pipe(r);
}).listen(0, "127.0.0.1");
await new Promise(r => srv.on("listening", r));

const OUT = path.join(HERE, "out");
fs.mkdirSync(OUT, { recursive: true });
const browser = await chromium.launch();
try {
  for (const k of todo) {
    const page = await browser.newPage({ viewport: { width: 1200, height: 800 }, deviceScaleFactor: 1 });
    page.on("pageerror", e => console.log("ERR", e.message));
    await page.goto(`http://127.0.0.1:${srv.address().port}/research/showcase/plush-gif/gif.html${k === "all8" ? "" : "?act=" + k}`);
    await page.waitForFunction(() => window.READY, null, { timeout: 20000 });
    const spec = await page.evaluate(() => window.SPEC);
    const n = Math.round(spec.seconds * FPS);
    const tmp = fs.mkdtempSync(path.join(os.tmpdir(), "plush-gif-"));
    const el = await page.$("#stage");
    for (let i = 0; i < n; i++) {
      await page.evaluate(t => { window.setT(t); return new Promise(r => requestAnimationFrame(() => requestAnimationFrame(r))); }, i / FPS);
      await el.screenshot({ path: path.join(tmp, `f${String(i).padStart(4, "0")}.png`) });
    }
    await page.close();
    const gif = path.join(OUT, spec.name + ".gif");
    execFileSync("ffmpeg", ["-v", "error", "-y", "-framerate", String(FPS), "-i", path.join(tmp, "f%04d.png"),
      "-vf", "split[a][b];[a]palettegen=max_colors=128:stats_mode=full:reserve_transparent=0[p];[b][p]paletteuse=dither=none:diff_mode=rectangle",
      "-loop", "0", gif]);
    fs.rmSync(tmp, { recursive: true, force: true });
    console.log(`✓ ${path.relative(ROOT, gif)}  ${spec.w}×${spec.h}  ${n} 格（${spec.seconds}s・${spec.beats} 拍 @ ${spec.bpm} BPM）  ${(fs.statSync(gif).size / 1024).toFixed(0)} KB`);
  }
} finally {
  await browser.close(); srv.close();
}
