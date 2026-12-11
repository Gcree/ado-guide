// 把 compose.html 輸出成縮圖：out/thumb-desktop、thumb-mobile 和另一版 thumb-desktop-b、thumb-mobile-b（1600×1200，jpg／png）和 @2x
// 用法：node research/showcase/render.mjs
import { chromium } from "playwright";
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const dir = path.dirname(fileURLToPath(import.meta.url));
fs.mkdirSync(path.join(dir, "out"), { recursive: true });
const browser = await chromium.launch();
for (const scale of [1, 2]) {
  const page = await browser.newPage({ viewport: { width: 1600, height: 1200 }, deviceScaleFactor: scale });
  for (const v of ["desktop", "mobile", "desktop-b", "mobile-b"]) {
    await page.goto(`file://${dir}/compose.html?v=${v}`, { waitUntil: "networkidle" });
    await page.evaluate(() => document.fonts.ready);
    await page.waitForTimeout(400);
    const suffix = scale === 1 ? "" : "@2x";
    await page.locator("#" + v).screenshot({ path: path.join(dir, "out", `thumb-${v}${suffix}.png`) });
    if (scale === 1) await page.locator("#" + v).screenshot({ path: path.join(dir, "out", `thumb-${v}.jpg`), type: "jpeg", quality: 90 });
    console.log("✓", v, suffix || "@1x");
  }
  await page.close();
}
// 網站分享預覽圖（1200×630）：輸出到 out/og.jpg，確認後再複製成 assets/og.jpg
{
  const page = await browser.newPage({ viewport: { width: 1200, height: 630 }, deviceScaleFactor: 1 });
  await page.goto(`file://${dir}/compose.html?v=og`, { waitUntil: "networkidle" });
  await page.evaluate(() => document.fonts.ready);
  await page.waitForTimeout(400);
  await page.locator("#og").screenshot({ path: path.join(dir, "out", "og.jpg"), type: "jpeg", quality: 88 });
  console.log("✓ og");
  await page.close();
}
await browser.close();
