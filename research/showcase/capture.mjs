// 縮圖用的網站截圖：從本機預覽（npm run build 後的 dist，預設 http://localhost:8768/）拍電腦版和手機版
// 用法：node research/showcase/capture.mjs [網址]
import { chromium } from "playwright";
import path from "node:path";
import { fileURLToPath } from "node:url";

const BASE = process.argv[2] || "http://localhost:8768/";
const OUT = path.join(path.dirname(fileURLToPath(import.meta.url)), "shots");
const wait = ms => new Promise(r => setTimeout(r, ms));

const browser = await chromium.launch({ args: ["--use-angle=swiftshader", "--enable-unsafe-swiftshader"] });

async function ctx(opts, theme) {
  const c = await browser.newContext({ ...opts, serviceWorkers: "block", reducedMotion: "no-preference" });
  await c.addInitScript(t => { try { localStorage.setItem("theme", t); } catch (e) {} }, theme);
  return c;
}

async function shot(c, name, url, prep) {
  const page = await c.newPage();
  await page.goto(BASE + url, { waitUntil: "networkidle" }).catch(() => {});
  await page.evaluate(() => document.fonts && document.fonts.ready);
  // 提示泡泡（自動播放被擋、加到主畫面）不入鏡
  await page.addStyleTag({ content: "#toast,#pwaToast{display:none!important}" });
  await wait(1500);
  if (prep) await prep(page);
  await page.screenshot({ path: path.join(OUT, name + ".png") });
  await page.close();
  console.log("✓", name);
}

const desktop = { viewport: { width: 1440, height: 900 }, deviceScaleFactor: 2 };
const mobile = { viewport: { width: 390, height: 844 }, deviceScaleFactor: 3, isMobile: true, hasTouch: true };

for (const theme of ["dark", "light"]) {
  const d = await ctx(desktop, theme);
  await shot(d, `d-home-${theme}`, "");
  await shot(d, `d-songs-${theme}`, "songs/");
  await shot(d, `d-song-${theme}`, "song/odo/");
  await shot(d, `d-guide-${theme}`, "guide/");
  await shot(d, `d-guide2-${theme}`, "guide/", async p => { await p.evaluate(() => scrollTo(0, innerHeight * 1.75)); await wait(900); });
  await shot(d, `d-tour-${theme}`, "tour/utattemita-2027/");
  await shot(d, `d-venues-${theme}`, "venue/");
  await d.close();

  const m = await ctx(mobile, theme);
  await shot(m, `m-home-${theme}`, "");
  await shot(m, `m-songs-${theme}`, "songs/");
  await shot(m, `m-shelf-${theme}`, "songs/", async p => { await p.evaluate(() => { const s = document.querySelector(".latest-wall, #songList"); if (s) s.scrollIntoView(); scrollBy(0, -70); }); await wait(900); });
  await shot(m, `m-song-${theme}`, "song/odo/");
  await shot(m, `m-guide-${theme}`, "guide/");
  await shot(m, `m-guide2-${theme}`, "guide/", async p => { await p.evaluate(() => scrollTo(0, innerHeight * 1.75)); await wait(900); });
  await shot(m, `m-tour-${theme}`, "tour/utattemita-2027/");
  await shot(m, `m-venues-${theme}`, "venue/");
  await shot(m, `m-nav-${theme}`, "songs/", async p => { await p.click("#barNavBtn"); await wait(800); });
  await m.close();
}

// 沉浸導覽（3D）只拍暗色
{
  const d = await ctx(desktop, "dark");
  await shot(d, "d-venue3d", "venue/ariake-arena/", async () => wait(4000));
  await d.close();
  const m = await ctx(mobile, "dark");
  await shot(m, "m-venue3d", "venue/ariake-arena/", async () => wait(4000));
  await m.close();
}
await browser.close();
