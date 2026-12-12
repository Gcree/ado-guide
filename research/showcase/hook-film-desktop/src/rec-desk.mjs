import { launch, deskCtx, BASE, HIDE } from "./lib.mjs"; import { startRec } from "./rec.mjs";
const b = await launch(); const c = await deskCtx(b);
const only = (process.argv[2] || "").split(",").filter(Boolean);
const want = n => !only.length || only.includes(n);
const scrollTo = (p, y, ms) => p.evaluate(([y, ms]) => new Promise(res => { const y0 = scrollY, t0 = performance.now(); const f = () => { const k = Math.min(1, (performance.now() - t0) / ms); const e = k < .5 ? 4 * k * k * k : 1 - Math.pow(-2 * k + 2, 3) / 2; scrollTo(0, y0 + (y - y0) * e); k < 1 ? requestAnimationFrame(f) : res(); }; f(); }), [y, ms]);
const yOf = (p, sel, off = 0) => p.evaluate(([s, o]) => { const e = document.querySelector(s); return e ? e.getBoundingClientRect().top + scrollY + o : 0; }, [sel, off]);
async function page(url, pre = 3000) { const p = await c.newPage(); p.on("pageerror", e => console.log("ERR", e.message));
  await p.goto(BASE + url, { waitUntil: "load" }); await p.addStyleTag({ content: HIDE }); await p.waitForTimeout(pre); return p; }
async function simple(name, url, dur, pre = 3000) { if (!want(name)) return; const p = await page(url, pre); const r = await startRec(p, name); await p.waitForTimeout(dur); await r.stop(); await p.close(); }
await simple("d-usseewa", "song/usseewa/#usseewa@4", 9000, 2500);
await simple("d-show", "song/show/#show@46", 14000, 2500);
if (want("d-seat")) {
  const p = await page("venue/ariake-arena/?seat=D-16-48", 6500);
  const r = await startRec(p, "d-seat");
  await p.waitForTimeout(1000); r.mark("open");
  await p.click("#vfSeatBtn"); await p.waitForTimeout(600);
  await p.fill("#venueCode", ""); r.mark("type");
  await p.type("#venueCode", "地板 A2 3 20", { delay: 110 }); await p.waitForTimeout(400);
  r.mark("enter"); await p.press("#venueCode", "Enter");
  await p.waitForTimeout(6500); await r.stop(); await p.close();
}
await simple("d-home", "", 4500, 2500);
await simple("d-en", "en/", 3500, 2500);
await simple("d-jp", "jp/", 3500, 2500);
await simple("d-tour", "tour/utattemita-2027/", 4500, 3500);
await simple("d-guide", "guide/", 4000, 2500);
if (want("d-songs")) { const p = await page("songs/", 3000); const r = await startRec(p, "d-songs"); await p.waitForTimeout(2500);
  await scrollTo(p, await yOf(p, "#songs", -10), 1400); await p.waitForTimeout(300); await scrollTo(p, (await yOf(p, "#songs")) + 1600, 3000); await p.waitForTimeout(500); await r.stop(); await p.close(); }
if (want("d-colors")) { const p = await page("guide/", 2500); await p.evaluate(y => scrollTo(0, y), await yOf(p, "#colors", -10)); await p.waitForTimeout(1200);
  const r = await startRec(p, "d-colors"); await scrollTo(p, (await yOf(p, "#colors")) + 1200, 3500); await p.waitForTimeout(400); await r.stop(); await p.close(); }
if (want("d-immersive")) { const p = await page("venue/ariake-arena/?seat=A2-3-20&song=senbonzakura&src=mv&from=song&t=48", 7000);
  const r = await startRec(p, "d-immersive"); await p.waitForTimeout(7000); await r.stop(); await p.close(); }
await b.close();
