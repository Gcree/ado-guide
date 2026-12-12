import { launch, mobileCtx, BASE, HIDE } from "./lib.mjs"; import { startRec } from "./rec.mjs";
const b = await launch(); const c = await mobileCtx(b);
// 平滑捲動（easeInOutCubic）
const scrollTo = (p, y, ms) => p.evaluate(([y, ms]) => new Promise(res => { const y0 = scrollY, t0 = performance.now(); const f = () => { const k = Math.min(1, (performance.now() - t0) / ms); const e = k < .5 ? 4 * k * k * k : 1 - Math.pow(-2 * k + 2, 3) / 2; scrollTo(0, y0 + (y - y0) * e); k < 1 ? requestAnimationFrame(f) : res(); }; f(); }), [y, ms]);
const yOf = (p, sel, off = 0) => p.evaluate(([s, o]) => { const e = document.querySelector(s); return e ? e.getBoundingClientRect().top + scrollY + o : 0; }, [sel, off]);
async function page(url) { const p = await c.newPage(); p.on("pageerror", e => console.log("ERR", e.message)); await p.goto(BASE + url, { waitUntil: "load" }); await p.addStyleTag({ content: HIDE }); return p; }
const only = process.argv[2];
if (!only || only === "home") {
  const p = await page(""); await p.waitForTimeout(2500);
  const r = await startRec(p, "home"); await p.waitForTimeout(7000); await r.stop(); await p.close();
}
if (!only || only === "songs") {
  const p = await page("songs/"); await p.waitForTimeout(2500);
  const r = await startRec(p, "songs"); await p.waitForTimeout(3500);
  r.mark("scroll"); await scrollTo(p, await yOf(p, "#songs", -10), 1600); await p.waitForTimeout(600);
  r.mark("grid"); await scrollTo(p, (await yOf(p, "#songs")) + 2600, 4000); await p.waitForTimeout(800);
  await r.stop(); await p.close();
}
if (!only || only === "guide") {
  const p = await page("guide/"); await p.waitForTimeout(2500);
  const r = await startRec(p, "guide"); await p.waitForTimeout(3000);
  r.mark("try"); await scrollTo(p, await yOf(p, "#try", -10), 1800); await p.waitForTimeout(3500);
  r.mark("colors"); await scrollTo(p, await yOf(p, "#colors", -10), 1800); await p.waitForTimeout(800);
  r.mark("wall"); await scrollTo(p, (await yOf(p, "#colors")) + 2200, 4000); await p.waitForTimeout(600);
  await r.stop(); await p.close();
}
await b.close();
