import { chromium } from "playwright"; import fs from "node:fs"; import path from "node:path";
const FPS = 60, DUR = 80 * 0.5507;
const arg = process.argv[2];
const only = arg ? arg.split(",").map(Number) : null;
const out = path.resolve(only ? "h6test" : "h6frames"); fs.rmSync(out, { recursive: true, force: true }); fs.mkdirSync(out);
const b = await chromium.launch({ args: ["--allow-file-access-from-files"] });
const p = await b.newPage({ viewport: { width: 1920, height: 1080 } });
p.on("pageerror", e => console.log("ERR", e.message)); p.on("console", m => console.log("console:", m.text()));
await p.goto("file://" + path.resolve("hook6.html")); await p.waitForFunction(() => window.READY, null, { timeout: 15000 });
const frames = only ? only.map(t => Math.round(t * FPS)) : [...Array(Math.round(DUR * FPS)).keys()];
const t0 = Date.now();
for (const f of frames) {
  await p.evaluate(t => render(t), f / FPS);
  await p.screenshot({ path: path.join(out, String(f).padStart(5, "0") + ".jpg"), type: "jpeg", quality: 93 });
  if (!only && f % 300 === 0) console.log(f, ((Date.now() - t0) / 1000).toFixed(0) + "s");
}
await b.close(); console.log("✓", frames.length);
