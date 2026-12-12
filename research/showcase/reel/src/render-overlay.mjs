import { chromium } from "playwright"; import fs from "node:fs"; import path from "node:path";
const FPS = 60, DUR = 24.375, N = Math.round(DUR * FPS);
const only = process.argv[2] ? process.argv[2].split(",").map(Number) : null;
const out = path.resolve(only ? "ovtest" : "ov"); fs.rmSync(out, { recursive: true, force: true }); fs.mkdirSync(out);
const b = await chromium.launch(); const p = await b.newPage({ viewport: { width: 1080, height: 1920 } });
await p.goto("file://" + path.resolve("overlay.html")); await p.evaluate(() => document.fonts.ready);
const frames = only ? only.map(t => Math.round(t * FPS)) : [...Array(N).keys()];
for (const f of frames) { await p.evaluate(t => setT(t), f / FPS); await p.screenshot({ path: path.join(out, String(f).padStart(5, "0") + ".png"), omitBackground: true }); }
await b.close(); console.log("✓", frames.length, "frames");
