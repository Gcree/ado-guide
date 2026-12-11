// 螺旋版縮圖輸出：spiral.html → out/spiral-desktop.jpg、out/spiral-mobile.jpg（1600×1200）和 @2x png
// canvas 要讀本機圖片，所以開 --allow-file-access-from-files
// 電腦版拍兩趟：先拍只有卡片的透明圖當遮罩，交給頁面畫「卡片蓋到的地方變邊框字」
// 用法：node research/showcase/render-spiral.mjs
import { chromium } from "playwright";
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const dir = path.dirname(fileURLToPath(import.meta.url));
fs.mkdirSync(path.join(dir, "out"), { recursive: true });
const browser = await chromium.launch({ args: ["--allow-file-access-from-files"] });
for (const scale of [1, 2]) {
  const page = await browser.newPage({ viewport: { width: 1600, height: 1200 }, deviceScaleFactor: scale });
  page.on("pageerror", e => console.error("頁面錯誤：", e.message));
  // desktop = 海報版（四角小標＋資訊線）；title = 站名大字版；mobile = 手機版
  for (const v of ["desktop", "title", "mobile"]) {
    const q = v === "title" ? "v=desktop&title=1" : `v=${v}`;
    await page.goto(`file://${dir}/spiral.html?${q}`, { waitUntil: "networkidle" });
    await page.waitForSelector("body[data-ready]", { timeout: 30000 });
    await page.waitForTimeout(300);
    const el = page.locator("#art");
    if (v === "title") {
      // 第一趟：只拍卡片（透明底、不畫站名），拿來當遮罩，邊框字只畫在卡片蓋到的地方
      await page.evaluate(() => document.body.classList.add("maskpass"));
      const mask = await el.screenshot({ omitBackground: true });
      await page.evaluate(() => document.body.classList.remove("maskpass"));
      await page.evaluate(src => window.applyMask(src), "data:image/png;base64," + mask.toString("base64"));
    }
    if (scale === 1) await el.screenshot({ path: path.join(dir, "out", `spiral-${v}.jpg`), type: "jpeg", quality: 90 });
    else await el.screenshot({ path: path.join(dir, "out", `spiral-${v}@2x.png`) });
    console.log("✓ spiral", v, scale === 1 ? "@1x" : "@2x");
  }
  await page.close();
}
await browser.close();
// 定稿縮圖：海報版（四角小標＋資訊線）就是網站作品縮圖，另外複製一份固定檔名
fs.copyFileSync(path.join(dir, "out", "spiral-desktop.jpg"), path.join(dir, "thumbnail.jpg"));
fs.copyFileSync(path.join(dir, "out", "spiral-desktop@2x.png"), path.join(dir, "thumbnail@2x.png"));
console.log("✓ thumbnail.jpg ← spiral-desktop");
