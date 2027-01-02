// 3D 場館頁冒煙測試：用 Playwright 開建置好的網站（dist/），走一遍載入、選座位、網址還原、坐站、座位圖、2D 版、三語，並存手機版與桌機版截圖
// 外部網路一律擋掉。WebGL 用 SwiftShader（軟體算圖），沒有顯卡的 CI 也跑得動
// 用法：node scripts/build.mjs dist && node scripts/test-venue.mjs dist [截圖資料夾，預設系統暫存資料夾的 ado-venue-shots]
//       VENUE_NO_GL=1 npm run test:venue：模擬沒有 WebGL 的機器
import assert from "node:assert/strict";
import fs from "node:fs";
import http from "node:http";
import os from "node:os";
import path from "node:path";
import { chromium } from "playwright";

const dir = path.resolve(process.argv[2] || "dist");
const shots = path.resolve(process.argv[3] || process.env.VENUE_SHOTS || path.join(os.tmpdir(), "ado-venue-shots"));
const PAGE = "venue/ariake-arena/";
if (!fs.existsSync(path.join(dir, PAGE, "index.html"))) throw new Error(`${dir} 裡沒有 ${PAGE}，先跑 node scripts/build.mjs dist`);
fs.mkdirSync(shots, { recursive: true });

const TYPES = { ".html": "text/html; charset=utf-8", ".js": "text/javascript; charset=utf-8", ".css": "text/css; charset=utf-8", ".json": "application/json", ".svg": "image/svg+xml", ".png": "image/png", ".jpg": "image/jpeg", ".ico": "image/x-icon", ".webmanifest": "application/manifest+json" };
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

const browser = await chromium.launch({
  channel: process.env.BROWSER_CHANNEL || undefined,
  // VENUE_NO_GL=1：關掉 WebGL，模擬開不了 3D 的機器（驗證 3D 項目會略過、2D 項目照跑）
  args: process.env.VENUE_NO_GL ? ["--disable-webgl", "--disable-webgl2"] : ["--use-angle=swiftshader", "--enable-unsafe-swiftshader", "--ignore-gpu-blocklist"]
});
let failed = 0, passed = 0, skipped = 0;
// SwiftShader 用 CPU 算 3D，本機開演時一幀也要 0.5 秒上下、偶爾卡好幾秒；3D 的動畫每幀最多走 0.1 秒（場燈、鏡頭、LED 轉場），
// 所以要很多幀才走完。等待時間全部乘 SLOW（本機 2、CI 3）；CI 上畫面再用一半的像素密度算（像素只剩四分之一）。檢查的內容不變
// 機器比較慢時：VENUE_SLOW=3 VENUE_DPR=0.5 npm run test:venue
const SLOW = +(process.env.VENUE_SLOW || (process.env.CI ? 3 : 2));
const DPR = +(process.env.VENUE_DPR || (process.env.CI ? 0.5 : 1));
function slowPage(page) {
  if (SLOW === 1 || page.__slow) return;
  page.__slow = true;
  const scale = o => (o && o.timeout ? { ...o, timeout: o.timeout * SLOW } : o);
  const wf = page.waitForFunction.bind(page), ws = page.waitForSelector.bind(page), wu = page.waitForURL.bind(page), wt = page.waitForTimeout.bind(page);
  page.waitForFunction = (fn, arg, o) => wf(fn, arg, scale(o));
  page.waitForSelector = (sel, o) => ws(sel, scale(o));
  page.waitForURL = (url, o) => wu(url, scale(o));
  page.waitForTimeout = ms => wt(ms * SLOW);
}
// 這台機器開不開得了 WebGL：開不了的話（例如沒有 SwiftShader 的 CI），只跑 2D 的項目，3D 的項目標「略過」，不擋發布
const HAS_GL = await (async () => {
  const p = await browser.newPage();
  const ok = await p.evaluate(() => { const c = document.createElement("canvas"); return !!(c.getContext("webgl2") || c.getContext("webgl")); });
  await p.close();
  return ok;
})();
if (!HAS_GL) console.log("  ⚠ 這台機器開不了 WebGL，需要 3D 的項目會略過");
const queue = [];
function test3d(name, fn, ctxOpts) {
  if (process.env.VENUE_ONLY && !name.includes(process.env.VENUE_ONLY)) return;
  if (!HAS_GL) { queue.push({ name, skip: true }); return; }
  queue.push({ name, fn, ctxOpts });
}
// 全螢幕版面（有明）：要操作的東西收在彈出框、分頁、「詳細」或被隱藏時，先像使用者一樣把它打開（舊版面沒有這些容器，不做事）
const reveal = (page, sel) => page.evaluate(sel => {
  const ui = document.getElementById("vfUi");
  let el = null;
  try { el = document.querySelector(sel); } catch (e) { return; }
  if (!ui || !el) return;
  const blk = el.closest(".vf-tl.is-min, .vf-tr.is-min");
  if (blk && !el.offsetParent) blk.querySelector("#vfTlBtn, #vfTrBtn").click();
  const pop = el.closest(".vf-pop");
  if (pop && pop.hidden) document.querySelector(`[aria-controls="${pop.id}"]`).click();
  const panel = el.closest(".vf-panel");
  if (panel && panel.hidden) document.querySelector(`[aria-controls="${panel.id}"]`).click();
  const sheet = el.closest(".vf-sheet");
  if (sheet && sheet.hidden) document.getElementById("vfSheetBtn").click();
  if (sheet && el.closest(".vf-extra") && !sheet.classList.contains("is-more")) document.getElementById("vfMoreBtn").click();
}, sel).catch(() => {});
// 歌曲設定：在搜尋框打字、Enter 選第一首（全螢幕版面沒有下拉選單）
async function pickSong(page, q) {
  await page.fill("#venueSongQ", q);
  await page.press("#venueSongQ", "Enter");
}
function test(name, fn, ctxOpts = {}) {
  if (process.env.VENUE_ONLY && !name.includes(process.env.VENUE_ONLY)) return;   // 只跑名字有這段字的測試
  queue.push({ name, fn, ctxOpts });
}
async function runOne({ name, fn, ctxOpts = {}, skip = false }) {
  if (skip) {
    skipped++;
    return { log: `  - ${name}（略過：沒有 WebGL）` };
  }
  const ctx = await browser.newContext({ serviceWorkers: "block", viewport: { width: 1280, height: 860 }, ...ctxOpts, deviceScaleFactor: (ctxOpts.deviceScaleFactor || 1) * DPR });
  ctx.setDefaultTimeout(30000 * SLOW);
  ctx.on("page", slowPage);
  // 記錄最近的畫面幀間隔：失敗時印出來，看是不是太慢（CI 的軟體算圖）
  await ctx.addInitScript(() => { const ft = window.__ft = []; const f = t => { ft.push(t); if (ft.length > 60) ft.shift(); requestAnimationFrame(f); }; requestAnimationFrame(f); });
  await ctx.route("**/*", route => (route.request().url().startsWith(BASE) ? route.continue() : route.abort()));
  const page = await ctx.newPage(), errors = [], t0 = Date.now();
  slowPage(page);
  for (const m of ["fill", "click", "press", "selectOption", "check"]) {
    const orig = page[m].bind(page);
    page[m] = async (sel, ...a) => { if (typeof sel === "string") await reveal(page, sel); return orig(sel, ...a); };
  }
  page.reveal = sel => reveal(page, sel);
  page.on("pageerror", e => errors.push(e.message));
  const frameStat = () => page.evaluate(() => { const ft = window.__ft || [], d = ft.slice(1).map((t, i) => t - ft[i]); return d.length ? `幀 ${Math.round(d.reduce((a, b) => a + b, 0) / d.length)}／最長 ${Math.round(Math.max(...d))}ms` : ""; }).catch(() => "");
  try {
    await fn(page, ctx);
    assert.deepEqual(errors, [], "頁面不應該有 JavaScript 錯誤");
    const fs1 = SLOW > 1 ? await frameStat() : "";
    passed++;
    return { log: `  ✓ ${name}（${((Date.now() - t0) / 1000).toFixed(1)}s${fs1 ? "，" + fs1 : ""}）` };
  } catch (e) {
    e.message = `${e.message}\n（${await frameStat() || "沒有幀"}；網址 ${page.url()}）`;
    failed++;
    return { log: `  ✗ ${name}（${((Date.now() - t0) / 1000).toFixed(1)}s）\n    ${String(e.message).split("\n").join("\n    ")}` };
  } finally { await ctx.close(); }
}

// 等 3D 載好；回傳 3D 的狀態
const ready3d = page => page.waitForFunction(() => window.__venue3d, null, { timeout: 20000 });
const state3d = page => page.evaluate(() => window.__venue3d.getState());
// 等鏡頭飛完
const settled = page => page.waitForFunction(() => window.__venue3d && !window.__venue3d.getState().flying, null, { timeout: 5000 });
const pickCode = async (page, code) => {
  await page.fill("#venueCode", code);
  await page.press("#venueCode", "Enter");
};
const seatParam = page => new URL(page.url()).searchParams.get("seat");

console.log("3D 場館頁");

await test3d("載入：3D 畫出來、網址沒座位就隨機帶一個（不寫進網址）、?seat=none 是俯瞰、準確度聲明在畫面上", async page => {
  await page.goto(BASE + PAGE);
  await ready3d(page);
  const rs = await state3d(page);
  assert.equal(rs.mode, "seat", "沒指定座位：隨機坐一個位置");
  assert.ok(rs.seat, "要有座位");
  assert.equal(seatParam(page), null, "隨機的座位不寫進網址");
  assert.ok(await page.isVisible("#vfRandNote"), "要說是隨機帶的");
  await page.goto(BASE + PAGE + "?seat=none");
  await ready3d(page);
  const st = await state3d(page);
  assert.equal(st.mode, "over");
  assert.equal(st.seat, null);
  assert.ok(await page.isVisible("#venueDisclaimer"), "準確度聲明要看得到");
  assert.match(await page.textContent("#venueDisclaimer"), /預測/);
  assert.ok(await page.isVisible(".venue-stage canvas"), "要有 3D 畫布");
  // 畫布真的有畫東西（不是一片底色）：截圖畫布，再丟回頁面算平均亮度（WebGL 畫布不能直接讀像素）
  const png = (await page.locator(".venue-stage canvas").screenshot()).toString("base64");
  const lit = await page.evaluate(async b64 => {
    const img = new Image();
    img.src = "data:image/png;base64," + b64;
    await img.decode();
    const g = document.createElement("canvas");
    g.width = 64; g.height = 64;
    const x = g.getContext("2d");
    x.drawImage(img, 0, 0, 64, 64);
    const d = x.getImageData(0, 0, 64, 64).data;
    let sum = 0;
    for (let i = 0; i < d.length; i += 4) sum += d[i] + d[i + 1] + d[i + 2];
    return sum / (64 * 64 * 3);
  }, png);
  assert.ok(lit > 8, `3D 畫面太暗，像是沒畫出來（平均亮度 ${lit.toFixed(1)}）`);
});

await test3d("選三個座位：看台、3F、地板；鏡頭飛過去、資訊卡和網址跟著換", async page => {
  await page.goto(BASE + PAGE);
  await ready3d(page);
  const cases = [
    ["D 20 70", "D-20-70", "D 區 20 排 70 號"],
    ["g-10-61", "G-10-61", "G 區 10 排 61 號"],
    ["地板 A2 5 12", "A2-5-12", "地板 A2 區 5 排 12 號"]
  ];
  for (const [input, code, name] of cases) {
    await pickCode(page, input);
    await settled(page);
    assert.equal(seatParam(page), code, `網址要記住 ${code}`);
    assert.equal((await page.textContent("#venueSeatName")).trim(), name);
    const st = await state3d(page);
    assert.equal(st.seat, code);
    assert.equal(st.mode, "seat");
    const stats = await page.textContent("#venueStats");
    assert.match(stats, /到 Ado 的籠子\s*≈ \d+ m/);
    assert.match(stats, /預測/, "票種要標預測");
  }
  // 最前面的地板比 3F 近很多
  await pickCode(page, "A2 1 15");
  await settled(page);
  const near = +(await page.textContent("#venueStats")).match(/籠子\s*≈ (\d+)/)[1];
  assert.ok(near < 17, `地板最前排中間離籠子應該很近（${near}m；籠子站在舞台後段的中間層上，約 15m）`);
  // 不存在的座位：提示這一排有哪些號碼，網址不變
  await pickCode(page, "D 15 1");
  assert.ok(await page.isVisible("#venuePickMsg"));
  assert.match(await page.textContent("#venuePickMsg"), /找不到.*15–30/);
  assert.equal(seatParam(page), "A2-1-15");
});

await test3d("排號加減、座位圖點區、坐站切換", async page => {
  await page.goto(BASE + PAGE + "?seat=D-20-70");
  await ready3d(page);
  await page.click('[data-step="num"][data-d="1"]');
  assert.equal(seatParam(page), "D-20-71");
  await page.click('[data-step="row"][data-d="-1"]');
  assert.equal(seatParam(page), "D-19-71");
  // 小座位圖點一下先放大成視窗，在大圖上點區才選
  await page.click('.venue-map [data-block="H"]');
  assert.ok(await page.evaluate(() => document.getElementById("vfMapDlg").open), "點小座位圖要放大");
  await page.click('#vfMapDlg [data-block="H"]');
  await settled(page);
  assert.match(seatParam(page), /^H-\d+-\d+$/, "點座位圖的 H 區要選到 H 區的座位");
  assert.equal(await page.getAttribute('.venue-map [data-block="H"]', "aria-pressed"), "true");
  const standEye = await page.textContent("#venueStats");
  await page.click('label:has(input[value="sit"])');
  assert.equal(new URL(page.url()).searchParams.get("eye"), "sit");
  assert.notEqual(await page.textContent("#venueStats"), standEye, "坐下來視線高度要變");
  // 俯瞰／座位視角切換
  await page.click('[data-mode="over"]');
  await settled(page);
  assert.equal((await state3d(page)).mode, "over");
  // 俯瞰熱區色圖：只在俯瞰顯示，可切距離／遮擋／票種並顯示對應圖例，切回座位視角自動隱藏
  assert.ok(await page.isVisible("#vfHeat"), "俯瞰視角要顯示熱區色圖切換");
  await page.click('[data-heat="dist"]');
  assert.equal((await state3d(page)).heat, "dist");
  assert.ok(await page.isVisible("#vfHeatLegend"), "距離熱區要顯示圖例");
  assert.match(await page.textContent("#vfHeatLegend"), /近 \d+m/);
  await page.click('[data-heat="occ"]');
  assert.equal((await state3d(page)).heat, "occ");
  assert.match(await page.textContent("#vfHeatLegend"), /無擋/);
  await page.click('[data-heat="ticket"]');
  assert.equal((await state3d(page)).heat, "ticket");
  assert.match(await page.textContent("#vfHeatLegend"), /VIP/);
  await page.click('[data-heat="level"]');
  assert.equal((await state3d(page)).heat, "level");
  assert.equal(await page.isVisible("#vfHeatLegend"), false, "樓層模式不佔圖例高度");
  await page.click('[data-mode="seat"]');
  await settled(page);
  assert.equal((await state3d(page)).mode, "seat");
  assert.equal(await page.isVisible("#vfHeat"), false, "座位視角隱藏熱區色圖控制");
});

await test3d("網址還原：直接開分享連結就坐在那個位子、姿勢也還原", async page => {
  await page.goto(BASE + PAGE + "?seat=G-10-61&eye=sit");
  await ready3d(page);
  const st = await state3d(page);
  assert.equal(st.seat, "G-10-61");
  assert.equal(st.mode, "seat");
  assert.equal(await page.inputValue("#venueBlock"), "G");
  assert.equal(await page.inputValue("#venueRow"), "10");
  assert.equal(await page.inputValue("#venueNum"), "61");
  assert.ok(await page.isChecked('input[name="venueEye"][value="sit"]'));
  assert.ok(st.camera[1] > 11, "3F 的眼睛高度要在 11m 以上");
});

await test3d("在 3D 裡點座位就選到那個座位", async page => {
  await page.goto(BASE + PAGE + "?seat=C-13-70");
  await ready3d(page);
  await settled(page);
  // 座位視角正中間看著籠子；往下方點（前面幾排的座位）
  const box = await page.locator(".venue-stage canvas").boundingBox();
  const before = seatParam(page);
  for (const fy of [0.92, 0.88, 0.84, 0.8]) {
    await page.mouse.click(box.x + box.width * 0.5, box.y + box.height * fy);
    await page.waitForTimeout(150);
    if (seatParam(page) !== before) break;
  }
  assert.notEqual(seatParam(page), before, "點座位要換座位");
});

await test3d("開演：場燈熄掉、光束和 LED 打開、主螢幕旁的側螢幕跟著亮，火柱會噴；再按一次場燈亮回來", async page => {
  await page.goto(BASE + PAGE + "?seat=D-20-70");
  await ready3d(page);
  await settled(page);
  const before = (await state3d(page)).sides;
  assert.equal(before.length, 2, "主螢幕兩旁各一塊側螢幕");
  assert.ok(before.every(v => v < 0.3), `開演前側螢幕跟主螢幕一樣是暗的：${before}`);
  assert.ok(await page.isVisible("#venueShow"), "3D 載好後要有開演按鈕");
  await page.click("#venueShow");
  assert.equal(await page.getAttribute("#venueShow", "aria-pressed"), "true");
  await page.waitForFunction(() => window.__venue3d.getState().house < 0.1, null, { timeout: 5000 });
  assert.equal((await state3d(page)).show, true);
  await page.waitForFunction(() => window.__venue3d.getState().sides.every(v => v > 0.9), null, { timeout: 8000 });
  await page.evaluate(() => window.__venue3d.fire());
  await page.waitForFunction(() => window.__venue3d.getState().fire, null, { timeout: 3000 });
  await page.screenshot({ path: path.join(shots, "venue-desktop-show.png") });
  await page.click("#venueShow");
  await page.waitForFunction(() => window.__venue3d.getState().house > 0.9, null, { timeout: 5000 });
});

await test3d("跟著一首歌：選歌、播放會開演、字幕跟著句子、跳到副歌高潮噴火柱、網址記住歌", async page => {
  await page.goto(BASE + PAGE + "?seat=D-20-70");
  await ready3d(page);
  await page.reveal("#venueSong");
  assert.ok(await page.isVisible("#venueSong"), "3D 載好後要有選歌卡");
  await page.click("#venueSongQ");
  const n = await page.locator("#venueSongList [role=option]").count();
  assert.ok(n > 10, `預熱歌單應該有十幾首，只有 ${n} 首`);
  await pickSong(page, "unravel");
  assert.equal(new URL(page.url()).searchParams.get("song"), "unravel");
  // 有現場影片的歌預設放現場版（拍點、副歌高潮是 MV 的時間，不能跳），切 MV 才能跳副歌，網址記住
  assert.equal(await page.evaluate(() => window.__venuePage.video().src), "live");
  await page.waitForFunction(() => !document.getElementById("venueSongPlay").disabled, null, { timeout: 5000 });
  assert.ok(await page.isDisabled("#venueSongClimax"), "現場版不能跳副歌高潮");
  await page.click('#venueSongSrc [data-src="mv"]');
  assert.equal(new URL(page.url()).searchParams.get("src"), "mv");
  await page.waitForFunction(() => !document.getElementById("venueSongPlay").disabled, null, { timeout: 5000 });
  await page.click("#venueSongPlay");
  await page.waitForFunction(() => window.__venue3d.getState().show, null, { timeout: 3000 });
  await page.evaluate(() => window.__venuePage.seekSong(20));
  await page.waitForFunction(() => !document.getElementById("venueCaption").hidden && document.getElementById("venueLine").textContent.length > 0, null, { timeout: 3000 });
  // 桌面：字幕像沉浸模式——大字、沒有外框、不壓到右下的面板
  const cap = await page.evaluate(() => {
    const c = document.getElementById("venueCaption"), cs = getComputedStyle(c), r = c.getBoundingClientRect();
    const sh = document.getElementById("vfSheet") || document.querySelector(".vf-sheet"), sr = sh.getBoundingClientRect();
    return { border: cs.borderTopWidth, bg: cs.backgroundColor, fs: parseFloat(getComputedStyle(document.getElementById("venueLine")).fontSize), right: r.right, sheetLeft: sr.left };
  });
  assert.equal(cap.border, "0px", "沒有外框");
  assert.equal(cap.bg, "rgba(0, 0, 0, 0)", "沒有底色");
  assert.ok(cap.fs >= 24, `字要大：${cap.fs}px`);
  assert.ok(cap.right <= cap.sheetLeft, `不能壓到面板：${JSON.stringify(cap)}`);
  await page.click("#venueSongClimax");
  await page.waitForFunction(() => window.__venue3d.getState().fire, null, { timeout: 8000 });
  await page.click("#venueSongPlay");
  assert.equal(await page.evaluate(() => window.__venuePage.song.playing), false, "再按一次暫停");
  // 重新整理：歌記在網址裡
  await page.reload();
  await ready3d(page);
  assert.equal(await page.evaluate(() => window.__venuePage.state.song), "unravel");
  assert.equal(await page.evaluate(() => window.__venuePage.video().src), "mv");
  await page.reveal("#venueSongNowJa");
  assert.equal(await page.textContent("#venueSongNowJa"), "unravel");
});

await test3d("從練習頁按「沉浸」過來：接著秒數自己播、打開歌曲設定、記住場館；重複這句、速度、回練習頁", async page => {
  await page.goto(BASE + "venue/taipei-dome/?song=usseewa&t=40&from=song");
  await ready3d(page);
  // 接著 40 秒、自己開始播（瀏覽器不讓有聲自動播放時會靜音播＋開聲音鈕）
  await page.waitForFunction(() => { var s = window.__venuePage.song; return s.playing && s.at >= 40 && s.at < 50; }, null, { timeout: 8000 });
  assert.ok(await page.isVisible("#venueSong"), "要自動打開歌曲設定");
  const u = new URL(page.url());
  assert.equal(u.searchParams.get("t"), null, "秒數用過就從網址拿掉");
  assert.equal(u.searchParams.get("song"), "usseewa");
  assert.equal(await page.evaluate(() => localStorage.getItem("venue-last")), "taipei-dome", "記住看的是哪個場館");
  // 速度：1× → 0.75×
  await page.click("#venueRate");
  assert.equal(await page.evaluate(() => window.__venuePage.song.rate), 0.75);
  // 重複這句：開了會自己播，播到句尾回到句首
  await page.click("#venueLoop");
  const lp = await page.evaluate(() => window.__venuePage.song.loop);
  assert.ok(lp && lp.end > lp.start, `重複的範圍不對：${JSON.stringify(lp)}`);
  assert.equal(await page.getAttribute("#venueLoop", "aria-pressed"), "true");
  await page.waitForFunction(() => window.__venuePage.song.playing, null, { timeout: 8000 });
  await page.evaluate(l => window.__venuePage.seekSong(l.end - 0.1), lp);
  await page.waitForFunction(l => window.__venuePage.song.at < l.end - 0.5, lp, { timeout: 8000 });
  // 回練習頁：同一首、同一秒
  // 只等網址跳過去（commit），不等 3D 頁面卸載、新頁面載完：CI 用軟體算 3D 時會拖很久
  await page.click("#venueBack", { noWaitAfter: true });
  await page.waitForURL(/\/song\/usseewa\/#usseewa@\d+/, { timeout: 8000, waitUntil: "commit" })
    .catch(async e => { throw new Error(`${e.message.split("\n")[0]}：回練習頁連結 ${await page.getAttribute("#venueBack", "href").catch(() => "?")}`); });
});

// 假的 YouTube 播放器：一塊洋紅色的「影片」，時間照真的走；用來驗證主螢幕挖洞、CSS3D 對位、影片時鐘
const FAKE_YT = `window.YT = { PlayerState: { ENDED: 0, PLAYING: 1, PAUSED: 2 }, Player: function (el, o) {
  var self = this, t = 0, playing = false, last = performance.now(), muted = false;
  var d = document.createElement("div"); d.className = "fake-yt"; d.style.cssText = "width:100%;height:100%;background:#ff00ff"; el.replaceWith(d);
  var tick = function () { var n = performance.now(); if (playing) t += (n - last) / 1000; last = n; };
  var fire = function (st) { o.events.onStateChange && o.events.onStateChange({ data: st, target: self }); };
  self.getCurrentTime = function () { tick(); return t; };
  self.getDuration = function () { return 240; };
  self.getPlayerState = function () { return playing ? 1 : 2; };
  self.playVideo = function () { if (window.__ytBlockSound && !muted) return; tick(); playing = true; setTimeout(function () { fire(1); }, 30); };
  self.pauseVideo = function () { tick(); playing = false; setTimeout(function () { fire(2); }, 30); };
  self.seekTo = function (x) { tick(); t = x; };
  self.mute = function () { muted = true; }; self.unMute = function () { muted = false; }; self.isMuted = function () { return muted; };
  self.destroy = function () { d.remove(); };
  setTimeout(function () { o.events.onReady({ target: self }); }, 50);
} };
setTimeout(function () { window.onYouTubeIframeAPIReady && window.onYouTubeIframeAPIReady(); }, 0);`;
// 畫面上洋紅色（影片）的像素比例
const magenta = async (page, sel) => {
  const png = (await page.locator(sel).screenshot()).toString("base64");
  return page.evaluate(async b64 => {
    const im = new Image(); im.src = "data:image/png;base64," + b64; await im.decode();
    const c = document.createElement("canvas"); c.width = im.width; c.height = im.height;
    const g = c.getContext("2d"); g.drawImage(im, 0, 0);
    const d = g.getImageData(0, 0, c.width, c.height).data; let n = 0;
    for (let i = 0; i < d.length; i += 4) if (d[i] > 200 && d[i + 2] > 200 && d[i + 1] < 90) n++;
    return n / (d.length / 4);
  }, png);
};

await test3d("所有 LED 由導播排畫面：開演前平常的流動畫面；有應援切譜面（側螢幕、外側大螢幕、平台正面一起）；一般句子直書歌詞＋拍觀眾；找到你；高潮空拍；不選歌回到輪播", async page => {
  await page.goto(BASE + "venue/kaohsiung-national-stadium/?seat=E4-6-10&song=hibana&src=mv");
  await ready3d(page);
  await page.waitForFunction(() => window.__venuePage.song.show && window.__venue3d.getState().led.segs > 0, null, { timeout: 8000 });
  const led = async () => (await state3d(page)).led;
  // 等 LED 狀態符合；逾時就把是哪一步、當下的狀態印出來
  const until = async (label, fn, arg) => {
    try { await page.waitForFunction(fn, arg, { timeout: 8000 }); }
    catch (e) { const l = await led(); delete l.board; throw new Error(`${label}：${JSON.stringify(l)} 燈光 ${JSON.stringify((await state3d(page)).lighting)}`); }
  };
  const st0 = await led();
  assert.equal(st0.side.length, 2, "兩面側螢幕");
  for (const r of ["wall", "strip", "riser", "box"]) assert.ok(r in st0.roles, `有 ${r} 角色的 LED`);
  assert.equal(st0.type, "standby", "還沒開演");
  assert.ok(Object.values(st0.roles).every(m => m === "flow"), "開演前其他 LED 是平常的流動畫面");
  await page.reveal("#venueSongPlay");
  await page.click("#venueSongPlay");
  await page.waitForFunction(() => window.__venue3d.getState().show, null, { timeout: 8000 });
  await until("影片離線色彩時間軸載入並同步", () => window.__venue3d.getState().videoColor === true);
  const board = (await led()).board;
  const seekSeg = (type, k = 0, d = 0.3) => page.evaluate(([b, type, k, d]) => { const x = b.filter(s => s[1] === type)[k]; window.__venuePage.seekSong(x[0] + d); return x[0]; }, [board, type, k, d]);
  // 預設真實演唱會模式：應援段不把側螢幕切去音遊譜面，而是保持 IMAG 舞台特寫＋現代燈牆
  assert.equal(st0.chartMode, false, "預設關閉側螢幕應援譜（真實演唱會模式）");
  await seekSeg("chart", 1, 0.2);
  await until("真實演唱會模式不顯示譜面", () => { const l = window.__venue3d.getState().led; return l.type === "chart" && !l.chartMode && l.side.every(m => m !== "chart") && l.roles.riser !== "chart"; });
  await until("燈光跟著應援段：追逐陣型、地上有光斑", () => { const L = window.__venue3d.getState().lighting; return L.cue === "chart" && L.pools > 0 && L.energy > 0; });
  // 在「調整」裡手動開啟「側螢幕顯示應援譜」後，兩面側螢幕、外側大螢幕、平台正面都切到譜面
  await page.reveal("#venueLedChart");
  await page.click("#venueLedChart");
  await until("譜面", () => { const l = window.__venue3d.getState().led; return l.chartMode && l.type === "chart" && l.side.every(m => m === "chart") && l.roles.riser === "chart" && l.roles.wall === "chart"; });
  await until("音符和提示", () => { const l = window.__venue3d.getState().led; return l.notes > 0 && l.popLvl > 0.5 && l.pop; });
  // 喊聲那句：大字是喊的內容
  const call = await page.evaluate(() => { const ls = window.__venuePage.song.show.song.lines, i = ls.findIndex(l => l.call && /Hey/.test(l.call)); window.__venuePage.seekSong(ls[i].t + 0.1); return ls[i]; });
  await until("喊聲大字", c => window.__venue3d.getState().led.pop.includes(c), call.call);
  // 一般的句子：一面直書歌詞（讀音括號拿掉）、一面拍觀眾或光影；平台正面橫的歌詞
  await seekSeg("lyric", 2);
  await until("歌詞", () => { const l = window.__venue3d.getState().led; return l.type === "lyric" && l.side.includes("lyric") && l.lyric && l.roles.riser === "lyric"; });
  assert.ok(!/[(（]/.test((await led()).lyric), "LED 上的歌詞不帶讀音括號");
  // 找到你：觀眾鏡頭推到你的座位、框起來
  // 先暫停再跳到推近之後（測試環境很慢，播著等會錯過這一格）
  await page.reveal("#venueSongPlay");
  await page.click("#venueSongPlay");
  await page.evaluate(b => { const i = b.findIndex(s => s[2] === "you"); window.__venuePage.seekSong(b[i][0] + 3.4); }, board);
  await until("找到你", () => { const l = window.__venue3d.getState().led; return l.cam === "you" && l.you > 0.8; });
  assert.ok((await led()).crowd.renders > 0, "觀眾鏡頭有畫");
  // 副歌高潮：左邊觀眾空拍
  await page.evaluate(() => window.__venuePage.seekSong(window.__venuePage.song.show.song.climax + 0.1));
  await until("高潮", () => { const l = window.__venue3d.getState().led; return l.type === "climax" && l.side[0] === "crowd" && l.cam === "crane"; });
  await until("燈光跟著高潮：雷射開、鎢絲盲閃亮起、地上有光斑", () => { const L = window.__venue3d.getState().lighting; return L.cue === "climax" && L.laser > 0 && L.thermal > 0.25 && L.pools > 0 && !L.blackout; });
  // 不選歌：分鏡表清掉，開演中輪播
  await page.reveal("#venueSongClear");
  await page.click("#venueSongClear");
  await until("不選歌", () => { const l = window.__venue3d.getState().led; return l.segs === 0 && l.type === "idle"; });
});

await test3d("從練習頁過來自己播；瀏覽器擋有聲自動播放時改靜音播，最外層出現「目前沒有聲音・開聲音」，介面收起來也在", async page => {
  await page.route("https://www.youtube.com/iframe_api", r => r.fulfill({ contentType: "text/javascript", body: FAKE_YT }));
  await page.addInitScript(() => { window.__ytBlockSound = true; });
  await page.goto(BASE + "venue/taipei-dome/?song=usseewa&t=20&from=song&src=mv");
  await ready3d(page);
  await page.waitForFunction(() => window.__venuePage.song.playing, null, { timeout: 8000 });
  await page.waitForSelector("#vfUnmute", { state: "visible", timeout: 5000 });
  assert.match(await page.textContent("#vfUnmute"), /沒有聲音/);
  await page.click("#vfSheetBtn");   // 底部面板收起來，提示還在
  assert.ok(await page.isVisible("#vfUnmute"));
  await page.click("#vfUnmute");
  await page.waitForSelector("#vfUnmute", { state: "hidden" });
  await page.waitForTimeout(900);
  assert.equal(await page.isVisible("#vfUnmute"), false, "開了聲音就不再提示");
});

await test3d("影片放在 3D 舞台主螢幕框裡（挖洞、照位置有透視）、用影片的時間當時鐘、換歌拿掉影片", async page => {
  await page.route("https://www.youtube.com/iframe_api", r => r.fulfill({ contentType: "text/javascript", body: FAKE_YT }));
  await page.goto(BASE + PAGE + "?seat=A2-1-15&song=unravel");
  await ready3d(page);
  await settled(page);
  assert.ok(await magenta(page, ".venue-stage") < 0.001, "還沒播放時主螢幕是靜態畫面");
  await page.waitForFunction(() => !document.getElementById("venueSongPlay").disabled, null, { timeout: 5000 });
  await page.click("#venueSongPlay");
  await page.waitForFunction(() => window.__venuePage.video().ready, null, { timeout: 8000 });
  assert.equal((await state3d(page)).screen, "video");
  assert.equal(await page.locator(".venue-css3d .fake-yt").count(), 1, "影片在 3D 主螢幕框裡");
  await page.waitForTimeout(400);
  const k = await magenta(page, ".venue-stage");
  assert.ok(k > 0.05, `要看得到影片（洋紅色只占 ${(k * 100).toFixed(1)}%）`);
  await page.screenshot({ path: path.join(shots, "venue-desktop-video.png") });
  // 時鐘照影片：影片跳到 100 秒，畫面時間跟著
  await page.evaluate(() => window.__venuePage.seekSong(100));
  await page.waitForFunction(() => /^1:4\d$/.test(document.getElementById("venueSongTime").textContent), null, { timeout: 3000 });
  // 換歌：影片拿掉、主螢幕回靜態畫面
  await page.click("#venueSongClear");
  assert.equal((await state3d(page)).screen, "art");
  assert.equal(await page.locator(".fake-yt").count(), 0);
});

await test3d("側邊座位（F 區 9 排 96 號）從側面看主螢幕：影片一層透視變換貼在框裡，不靠 CSS3D 巢狀圖層（iPhone 會整塊不畫）", async page => {
  await page.route("https://www.youtube.com/iframe_api", r => r.fulfill({ contentType: "text/javascript", body: FAKE_YT }));
  await page.goto(BASE + PAGE + "?seat=F-9-96&song=unravel&src=mv");
  await ready3d(page);
  await settled(page);
  await page.waitForFunction(() => !document.getElementById("venueSongPlay").disabled, null, { timeout: 5000 });
  await page.click("#venueSongPlay");
  await page.waitForFunction(() => window.__venuePage.video().ready, null, { timeout: 8000 });
  await page.waitForTimeout(400);
  const v = await page.evaluate(() => {
    const layer = document.querySelector(".venue-css3d"), host = layer.firstElementChild, cs = getComputedStyle(host);
    return { direct: !!host.querySelector(".fake-yt"), tf: cs.transform, vis: cs.visibility, nested: layer.querySelectorAll("[style*='preserve-3d'], [style*='perspective']").length };
  });
  assert.ok(v.direct, "影片元素直接放在影片層裡");
  assert.match(v.tf, /^matrix3d\(/, "用一個 matrix3d 透視變換");
  assert.equal(v.vis, "visible");
  assert.equal(v.nested, 0, "沒有 perspective／preserve-3d 巢狀圖層");
  const k = await magenta(page, ".venue-stage");
  assert.ok(k > 0.01, `側面也要看得到影片（洋紅色只占 ${(k * 100).toFixed(2)}%）`);
});

await test3d("影片載不到（沒網路）：照計時播放，主螢幕畫歌詞和手燈色", async page => {
  await page.goto(BASE + PAGE + "?seat=D-20-70&song=unravel");
  await ready3d(page);
  await page.waitForFunction(() => !document.getElementById("venueSongPlay").disabled, null, { timeout: 5000 });
  await page.click("#venueSongPlay");
  await page.waitForFunction(() => window.__venuePage.video().kind === "fail", null, { timeout: 12000 });
  assert.equal((await state3d(page)).screen, "lyrics");
  assert.ok(await page.isVisible("#venueSongMsg"), "要說明影片載不到");
  const t0 = await page.evaluate(() => window.__venuePage.song.playing);
  assert.equal(t0, true, "照計時繼續播");
});

await test3d("手機：開始播各區塊自己收起來，影片在 3D 主螢幕框裡，應援字幕一排在操控欄上方，底下迷你播放列", async page => {
  await page.route("https://www.youtube.com/iframe_api", r => r.fulfill({ contentType: "text/javascript", body: FAKE_YT }));
  await page.goto(BASE + PAGE + "?seat=D-20-70&song=unravel");
  await ready3d(page);
  await page.waitForFunction(() => !document.getElementById("venueSongPlay").disabled, null, { timeout: 5000 });
  await page.click("#venueSongPlay");
  await page.waitForFunction(() => window.__venuePage.video().ready, null, { timeout: 8000 });
  assert.equal((await state3d(page)).screen, "video");
  assert.equal(await page.locator(".venue-css3d .fake-yt").count(), 1, "影片在 3D 主螢幕框裡");
  assert.equal(await page.isVisible("#vfSheet"), false, "面板收起");
  assert.equal(await page.locator(".vf-tl.is-min, .vf-tr.is-min").count(), 2, "座位圖、視角按鈕收起");
  assert.equal(await page.isVisible(".vf-map"), false);
  await page.evaluate(() => window.__venuePage.seekSong(60));
  await page.waitForFunction(() => document.getElementById("venueLine").textContent, null, { timeout: 3000 });
  // 應援字幕：一排、在操控欄正上方
  const box = await page.evaluate(() => ["#venueCaption", ".vf-actions"].map(q => document.querySelector(q).getBoundingClientRect().toJSON()));
  assert.ok(box[0].height < 48, `只有一排：${box[0].height}px`);
  assert.ok(box[0].bottom <= box[1].top && box[1].top - box[0].bottom < 16, "在操控欄上方一點");
  assert.ok(box[1].right <= 390 + 1, `操控欄不能被長字幕撐出畫面：${box[1].right}`);
  // 迷你播放列：暫停、歌名打開歌曲設定
  await page.click("#vfMiniPlay");
  assert.equal(await page.evaluate(() => window.__venuePage.song.playing), false);
  await page.click("#vfNowBtn");
  assert.ok(await page.isVisible("#venueSongQ"));
}, { viewport: { width: 390, height: 844 }, deviceScaleFactor: 2, isMobile: true, hasTouch: true,
     userAgent: "Mozilla/5.0 (iPhone; CPU iPhone OS 18_0 like Mac OS X) AppleWebKit/605.1.15 (KHTML, like Gecko) Version/18.0 Mobile/15E148 Safari/604.1" });

await test3d("歌曲設定：搜尋歌名（中、英、拼音，片假名打平假名也找得到）、找不到要說、方向鍵選", async page => {
  await page.goto(BASE + PAGE + "?seat=D-20-70");
  await ready3d(page);
  const first = async q => { await page.fill("#venueSongQ", q); return page.locator("#venueSongList [role=option] b").first().textContent(); };
  assert.match(await first("千本"), /千本桜/);
  assert.match(await first("senbon"), /千本桜/);
  assert.match(await first("ちぇりー"), /チェリー/);
  await page.fill("#venueSongQ", "zzzzqq");
  assert.ok(await page.isVisible(".vf-songempty"), "找不到要說");
  await page.fill("#venueSongQ", "");
  await page.press("#venueSongQ", "ArrowDown");
  await page.press("#venueSongQ", "ArrowDown");
  const id = await page.evaluate(() => document.querySelector("#venueSongList .is-active").getAttribute("data-id"));
  await page.press("#venueSongQ", "Enter");
  assert.equal(await page.evaluate(() => window.__venuePage.state.song), id);
  assert.equal(await page.isVisible("#venueSongList"), false, "選好就收起清單");
  assert.ok(await page.isVisible("#vfNowBtn"), "底下出現歌名");
});

await test("肉眼模式與遮擋：Ado 多大、擋住幾 %、遠的位置建議看大螢幕、填身高改視線高度並記在網址", async page => {
  await page.goto(BASE + PAGE + "?seat=A2-1-15");
  const stats = () => page.textContent("#venueStats");
  const deg = +(await stats()).match(/約 (\d+\.\d)°/)[1];
  assert.ok(deg > 5, `最前排的 Ado 約 6 度（籠子在中間層上，約 15m）：${deg}`);
  assert.match(await stats(), /約 0%/, "最前排沒人擋");
  // 籠子架在中間層上，地板前幾排不太會被擋；地板中段（B2 第 7 排）就會
  await pickCode(page, "B2 7 15");
  await page.waitForFunction(() => /B2-7-15/.test(location.search));
  const m = (await stats()).match(/約 (\d+)%（最差 (\d+)%）/);
  assert.ok(m && +m[1] > 0 && +m[2] >= +m[1], `地板中段要被擋一些，最差不比一般少：${m && m[0]}`);
  await pickCode(page, "C 13 70");
  await page.waitForFunction(() => /C-13-70/.test(location.search));
  assert.match(await page.textContent("#venueNotes"), /大螢幕/, "遠的位置建議看大螢幕");
  if (HAS_GL) {
    await ready3d(page);
    await settled(page);
    const before = await state3d(page);
    await page.click('[data-look="screen"]');
    const after = await state3d(page);
    assert.equal(after.mode, "seat");
    assert.deepEqual(after.camera, before.camera, "轉頭看螢幕，人還在座位上");
    assert.notDeepEqual(after.dir, before.dir, "視線轉向主螢幕");
    await page.click('[data-look="cage"]');
    assert.deepEqual((await state3d(page)).dir, before.dir, "再轉回籠子");
  }
  const eyeBefore = (await stats()).match(/離地 ([\d.]+)m/)[1];
  await page.fill("#venueHeight", "150");
  await page.press("#venueHeight", "Enter");
  await page.locator("#venueHeight").blur();
  await page.waitForFunction(() => new URL(location.href).searchParams.get("h") === "150");
  const eyeAfter = (await stats()).match(/離地 ([\d.]+)m/)[1];
  assert.ok(+eyeAfter < +eyeBefore, `填 150cm 視線要變低：${eyeBefore} → ${eyeAfter}`);
  await page.reload();
  assert.equal(await page.inputValue("#venueHeight"), "150", "身高記在網址");
});

await test3d("Ado 視角：鏡頭在籠子裡朝向觀眾；鍵盤 1／2／3 切換鏡頭", async page => {
  await page.goto(BASE + PAGE + "?seat=D-20-70");
  await ready3d(page);
  await settled(page);
  await page.click('[data-mode="ado"]');
  await settled(page);
  const st = await state3d(page);
  assert.equal(st.mode, "ado");
  // 籠子站在中間層平台上（底 5m、高 3.6m）
  assert.ok(st.camera[1] > 5 && st.camera[1] < 8.6 && st.camera[2] < -20, `鏡頭要在籠子裡：${st.camera}`);
  assert.ok(st.dir[2] > 0.2, "朝向觀眾（+z）");
  assert.match(await page.textContent("#venueHint"), /籠子/);
  await page.evaluate(() => document.activeElement && document.activeElement.blur());
  await page.keyboard.press("1");
  await settled(page);
  assert.equal((await state3d(page)).mode, "seat");
  await page.keyboard.press("2");
  await settled(page);
  assert.equal((await state3d(page)).mode, "over");
});

await test3d("聲音延遲：資訊卡顯示、遠的位置提醒跟著燈拍；拍點聲照拍子響", async page => {
  await page.goto(BASE + PAGE + "?seat=C-13-70&song=unravel&src=mv");   // 拍點是 MV 的時間，現場版沒有
  await ready3d(page);
  const d = +(await page.textContent("#venueStats")).match(/約 ([\d.]+) 秒/)[1];
  assert.ok(d > 0.15 && d < 0.3, `後方看台延遲約 0.2 秒：${d}`);
  assert.match(await page.textContent("#venueNotes"), /不要跟著自己聽到的聲音/);
  await page.waitForFunction(() => !document.getElementById("venueSongPlay").disabled, null, { timeout: 5000 });
  await page.click("#venueClick");
  assert.match(await page.textContent("#venueClickNote"), /晚 0\.\d+ 秒/);
  await page.click("#venueSongPlay");
  await page.waitForFunction(() => (window.__venuePage.click.count || 0) >= 3, null, { timeout: 6000 });
});

await test3d("從入口走到座位：照推估路線從 GATE 走、點畫面跳過、走完回到座位視角", async page => {
  await page.goto(BASE + PAGE + "?seat=D-20-70");
  await ready3d(page);
  await settled(page);
  await page.click("[data-walk]");
  assert.match(await page.textContent("#venueHint"), /GATE 8/);
  const a = await state3d(page);
  assert.equal(a.mode, "walk");
  assert.ok(a.flying, "走路中算在移動");
  assert.ok(a.camera[0] > 40, `從場館外側的入口出發：${a.camera}`);
  await page.waitForTimeout(600);
  assert.notDeepEqual((await state3d(page)).camera, a.camera, "鏡頭在走");
  await page.mouse.click(400, 500);
  const b = await state3d(page);
  assert.equal(b.mode, "seat", "點畫面直接到座位");
  assert.deepEqual(b.camera.map(Math.round), [35, 10, 0]);
  // 再走一次，等它自己走完
  await page.click("[data-walk]");
  await page.waitForFunction(() => window.__venue3d.getState().mode === "seat", null, { timeout: 20000 });
  assert.doesNotMatch(await page.textContent("#venueHint"), /GATE/);
});

await test3d("開演那一秒：觀眾陸續進場、開演前倒數；開演時間到了自己熄燈、人都到齊", async (page, ctx) => {
  await page.clock.setFixedTime(new Date("2027-01-09T17:00:00+09:00"));
  await page.goto(BASE + PAGE);
  await ready3d(page);
  assert.match(await page.textContent("#venueCountdown"), /1\/10（日）17:00 開演：還有 1 天 0 小時 0 分/);
  const st0 = await state3d(page);
  assert.equal(st0.show, false);
  await page.waitForTimeout(300);
  const c0 = (await state3d(page)).crowd;
  await page.waitForTimeout(1500);
  const c1 = (await state3d(page)).crowd;
  assert.ok(c1 > c0 && c0 > 0, `觀眾陸續進場：${c0} → ${c1}`);
  await page.click("#venueShow");
  const full = (await state3d(page)).crowd;
  assert.ok(full > 12000, `開演時人都到齊：${full}`);
  // 開演中打開頁面：場燈自己熄
  await page.close();
  const p2 = await ctx.newPage();
  await p2.clock.setFixedTime(new Date("2027-01-10T17:30:00+09:00"));
  await p2.goto(BASE + PAGE);
  await ready3d(p2);
  assert.match(await p2.textContent("#venueCountdown"), /正在進行/);
  assert.equal(await p2.getAttribute("#venueShow", "aria-pressed"), "true");
  assert.equal((await state3d(p2)).show, true);
});

await test("存成圖片：座位卡下載成 1080×1350 PNG、檔名帶座位、按鈕顯示完成", async page => {
  await page.goto(BASE + PAGE + "?seat=D-20-70");
  if (HAS_GL) { await ready3d(page); await settled(page); }
  const [dl] = await Promise.all([page.waitForEvent("download"), page.click("#venueCardBtn")]);
  assert.equal(dl.suggestedFilename(), "ado-ariake-arena-D-20-70.png");
  const buf = fs.readFileSync(await dl.path());
  assert.equal(buf.readUInt32BE(16), 1080);
  assert.equal(buf.readUInt32BE(20), 1350);
  assert.ok(buf.length > (HAS_GL ? 300e3 : 40e3), `有畫面：${buf.length} bytes`);
  await page.waitForFunction(() => /✓/.test(document.getElementById("venueCardBtn").textContent));
}, { acceptDownloads: true });

await test("兩個座位並排：輸入另一個座號，比較表標出比較好的、網址記住；3D 畫面切兩半", async page => {
  await page.goto(BASE + PAGE + "?seat=D-20-70");
  if (HAS_GL) { await ready3d(page); await settled(page); }
  await page.fill("#venueVs", "H 3 120");
  await page.press("#venueVs", "Enter");
  await page.waitForFunction(() => new URL(location.href).searchParams.get("vs") === "H-3-120");
  const tb = await page.textContent("#venueCmpTable");
  assert.match(tb, /D 區 20 排 70 號/);
  assert.match(tb, /H 區 3 排 120 號/);
  assert.ok(await page.locator("#venueCmpTable td.is-better").count() >= 2, "比較好的那格要標出來");
  if (HAS_GL) {
    const st = await state3d(page);
    assert.equal(st.compare, "H-3-120");
    assert.equal(st.split, "h", "桌機橫的畫面左右切");
    assert.ok(st.cam2[1] > 17, `B 的鏡頭在 4F：${st.cam2}`);
    assert.equal(await page.isVisible("#venueCmpLabels"), true);
  }
  await page.fill("#venueVs", "Z 1 1");
  await page.press("#venueVs", "Enter");
  assert.equal(await page.isVisible("#venueVsMsg"), true, "找不到的座號要說");
  await page.click("#venueVsClear");
  assert.equal(new URL(page.url()).searchParams.get("vs"), null);
  assert.equal(await page.isHidden("#venueCmpTable"), true);
  if (HAS_GL) assert.equal((await state3d(page)).compare, null);
  // 分享連結直接打開就是並排
  await page.goto(BASE + PAGE + "?seat=D-20-70&vs=A1-6-10");
  if (HAS_GL) { await ready3d(page); assert.equal((await state3d(page)).compare, "A1-6-10"); }
  assert.match(await page.textContent("#venueCmpTable"), /A1/);
});

await test("座位心得：有心得的區顯示內容與出處，沒有心得的區說還沒有，投稿連結帶座號", async page => {
  await page.goto(BASE + PAGE + "?seat=D-20-70");
  assert.equal(await page.isVisible("#venueReviews"), true);
  assert.equal(await page.isVisible("#venueReviewEmpty"), false, "D 區已有查證心得");
  assert.ok(await page.locator("#venueReviewList li").count() >= 1, "應列出 D 區心得");
  assert.ok(await page.locator("#venueReviewList a[href^='https://']").count() >= 1, "心得應附出處連結");
  const href = await page.getAttribute("#venueReviewLink", "href");
  assert.match(href, /docs\.google\.com\/forms/);
  assert.match(decodeURIComponent(href), /【座位心得】.+ D-20-70/);
  await page.goto(BASE + PAGE + "?seat=A-13-10");
  assert.equal(await page.isVisible("#venueReviewEmpty"), true, "沒有心得的區要說還沒有");
});

await test("第二個場館 Asue アリーナ大阪：同一個頁面樣板、選 2F 座位、票種照這個場館、倒數到大阪場", async page => {
  await page.goto(BASE + "venue/asue-arena-osaka/?seat=J-18-20");
  assert.match(await page.textContent("h1"), /Asue/);
  assert.match(await page.textContent("#venueSeatName"), /J 區 18 排 20 號/);
  const stats = await page.textContent("#venueStats");
  assert.match(stats, /A 席/);
  assert.match(stats, /≈ \d+ m/);
  assert.match(await page.textContent("#venueCountdown"), /1\/30/);
  const groups = await page.$$eval("#venueBlock optgroup", gs => gs.map(g => g.label));
  assert.deepEqual(groups, ["地板", "1F", "1F・2F"]);
  if (HAS_GL) {
    await ready3d(page);
    await settled(page);
    const st = await state3d(page);
    assert.equal(st.seat, "J-18-20");
    assert.ok(st.camera[1] > 12, `2F 的視線高度：${st.camera}`);
  }
  // 巡演頁的大阪場次連過來
  await page.goto(BASE + "tour/utattemita-2027/");
  assert.ok(await page.locator('a[href*="venue/asue-arena-osaka/"]').count() >= 1);
});

await test("平地場館 Port Messe 名古屋：ブリージア座位、地板兩位數區名、舞台不靠牆（座位圖畫後台幕）", async page => {
  await page.goto(BASE + "venue/port-messe-nagoya/?seat=BW2-8-20");
  assert.match(await page.textContent("h1"), /Port Messe/);
  assert.match(await page.textContent("#venueSeatName"), /BW2 區 8 排 20 號/);
  assert.match(await page.textContent("#venueStats"), /A 席/);
  assert.match(await page.textContent("#venueCountdown"), /2\/27/);
  assert.deepEqual(await page.$$eval("#venueBlock optgroup", gs => gs.map(g => g.label)), ["地板", "1F"]);
  assert.ok(await page.locator(".venue-map .vm-partition").count() === 1, "座位圖有後台幕");
  // 座位圖：區名都有位置；ブリージア 7 區照官方平面圖的位置
  assert.equal(await page.locator('.venue-map .vm-label').evaluateAll(ts => ts.filter(t => !(+t.getAttribute("x") > 0)).length), 0, "區名都有位置");
  assert.deepEqual((await page.$$eval(".venue-map .vm-block:not(.vm-floorblock)", gs => gs.map(g => g.dataset.block))).sort(), ["BE1", "BE2", "BE3", "BN1", "BW1", "BW2", "BW3"]);
  assert.ok(await page.locator('.venue-map .vm-floorblock[data-block="H11"]').count() === 1, "地板排到 H11");
  await page.fill("#venueCode", "A10 5 8");
  await page.press("#venueCode", "Enter");
  await page.waitForFunction(() => /A10 區 5 排 8 號/.test(document.getElementById("venueSeatName").textContent));
  if (HAS_GL) {
    await ready3d(page);
    await settled(page);
    assert.equal((await state3d(page)).seat, "A10-5-8");
  }
});

await test("示意場館（臺北大巨蛋、世運、林口）：沒有場次也有頁面，標示示意、不連巡演頁、不顯示票種，三位數區號、英數區號、林口的顏色區號都找得到", async page => {
  await page.goto(BASE + "venue/taipei-dome/?seat=113-20-10");
  assert.match(await page.textContent("h1"), /臺北大巨蛋/);
  assert.match(await page.textContent(".vf-venue .venue-tag"), /示意/);
  assert.match(await page.textContent(".vf-demo-note"), /Ado 目前沒有在這裡的場次/);
  assert.match(await page.textContent("#venueSeatName"), /113 區 20 排 10 號/);
  assert.doesNotMatch(await page.textContent("#venueStats"), /票種|席（預測）/);
  assert.equal(await page.locator('#vfMenu a[href^="tour/"]').count(), 0, "示意場館不連巡演頁");
  assert.equal(await page.locator("#venueCountdown:not([hidden])").count(), 0, "沒有場次就沒有倒數");
  assert.deepEqual(await page.$$eval("#venueBlock optgroup", gs => gs.map(g => g.label)), ["地板", "B1", "L2", "L3", "L4", "L5"]);
  await page.fill("#venueCode", "509區8排15號");
  await page.press("#venueCode", "Enter");
  await page.waitForFunction(() => /509 區 8 排 15 號/.test(document.getElementById("venueSeatName").textContent));
  await page.goto(BASE + "en/venue/kaohsiung-national-stadium/?seat=E08-10-6");
  assert.match(await page.textContent(".vf-venue .venue-tag"), /Mock-up/);
  assert.match(await page.textContent("#venueSeatName"), /E08/);
  assert.equal(await page.locator('#vfMenu a[href^="tour/"]').count(), 0);
  // 林口：區名照票面（黃2B-1），網址用英文代號；2F 最前排是第 15 排、3F 有第 0 排
  await page.goto(BASE + "venue/ntsu-arena/?seat=Y2B-1-15-5");
  assert.match(await page.textContent(".vf-venue .venue-tag"), /示意/);
  assert.match(await page.textContent("#venueSeatName"), /黃2B-1 區 15 排 5 號/);
  assert.deepEqual(await page.$$eval("#venueBlock optgroup", gs => gs.map(g => g.label)), ["地板", "2F", "3F"]);
  assert.ok((await page.$$eval("#venueBlock option", os => os.map(o => o.textContent))).includes("2F 黃2B-1"));
  assert.match(await page.textContent(".venue-map"), /藍3B-1/);
  await page.fill("#venueCode", "藍3A-1區 0排 10號");
  await page.press("#venueCode", "Enter");
  await page.waitForFunction(() => /藍3A-1 區 0 排 10 號/.test(document.getElementById("venueSeatName").textContent));
  assert.match(page.url(), /seat=L3A-1-0-10/);
  await page.fill("#venueCode", "平面特C區 3排 20號");
  await page.press("#venueCode", "Enter");
  await page.waitForFunction(() => /地板 C 區 3 排 20 號/.test(document.getElementById("venueSeatName").textContent));
  // 日產體育場：示意（2026「Ao」）、1F/2F 94 區（含 B 後段，南側舞台面向北側 N）
  await page.goto(BASE + "venue/nissan-stadium/?seat=N13-10-20");
  assert.match(await page.textContent(".vf-venue .venue-tag"), /示意/);
  assert.match(await page.textContent("#venueSeatName"), /N13 區 10 排 20 號/);
  assert.deepEqual(await page.$$eval("#venueBlock optgroup", gs => gs.map(g => g.label)), ["地板", "1F", "2F"]);
  assert.equal(await page.locator('#vfMenu a[href^="tour/"]').count(), 0);
  await page.fill("#venueCode", "N13B 25 10");
  await page.press("#venueCode", "Enter");
  await page.waitForFunction(() => /N13B 區 25 排 10 號/.test(document.getElementById("venueSeatName").textContent));
  // よだか雙巨蛋：東京巨蛋、京瓷巨蛋大阪（2025「よだか」示意）
  await page.goto(BASE + "venue/tokyo-dome/?seat=A10-15-305");
  assert.match(await page.textContent(".vf-venue .venue-tag"), /示意/);
  assert.match(await page.textContent("#venueSeatName"), /A10 區 15 排 305 號/);
  assert.deepEqual(await page.$$eval("#venueBlock optgroup", gs => gs.map(g => g.label)), ["地板", "1F", "2F", "BAL"]);
  await page.goto(BASE + "venue/kyocera-dome-osaka/?seat=V201-10-205");
  assert.match(await page.textContent(".vf-venue .venue-tag"), /示意/);
  assert.match(await page.textContent("#venueSeatName"), /V201 區 10 排 205 號/);
  assert.deepEqual(await page.$$eval("#venueBlock optgroup", gs => gs.map(g => g.label)), ["地板", "上段", "下段"]);
  // 3D 大場館專屬特效：大巨蛋高空交叉雷射扇＋大氣球繞場；世運／日產開場螢幕對開門＋噴水柱＋台車繞場
  if (HAS_GL) {
    await page.goto(BASE + "venue/taipei-dome/?seat=208-5-10");
    await ready3d(page);
    await settled(page);
    await page.click("#venueRoam");
    await page.waitForFunction(() => { const f = window.__venue3d.getState().venueFx; return f && f.roam === "balloon" && f.lasers > 0; }, null, { timeout: 8000 });
    await page.goto(BASE + "venue/kaohsiung-national-stadium/?seat=E16-8-10");
    await ready3d(page);
    await settled(page);
    assert.equal((await state3d(page)).venueFx.doors, 0, "開演前對開門關閉");
    await page.click("#venueRoam");
    await page.waitForFunction(() => { const f = window.__venue3d.getState().venueFx; return f && f.roam === "cart" && f.doors > 0.3; }, null, { timeout: 8000 });
    await page.evaluate(() => window.__venue3d.fire());
    await page.waitForFunction(() => { const f = window.__venue3d.getState().venueFx; return f && f.water > 0.1; }, null, { timeout: 8000 });
    await page.goto(BASE + "venue/nissan-stadium/?seat=N13-10-20");
    await ready3d(page);
    await settled(page);
    assert.equal((await state3d(page)).venueFx.doors, 0, "日產開演前對開門關閉");
    await page.click("#venueRoam");
    await page.waitForFunction(() => { const f = window.__venue3d.getState().venueFx; return f && f.roam === "cart" && f.doors > 0.3; }, null, { timeout: 8000 });
    await page.evaluate(() => window.__venue3d.fire());
    await page.waitForFunction(() => { const f = window.__venue3d.getState().venueFx; return f && f.water > 0.1; }, null, { timeout: 8000 });
  }
  // 首頁「3D 場館」卡挑的是有場次的場館
  await page.goto(BASE);
  assert.equal(await page.locator(".hl-plan .venue-map-thumb").count(), 1);
  assert.doesNotMatch(await page.innerHTML(".hl-plan"), /data-block="(113|E08|Y2B-1|S13|N13|A10|V201)"/);
});

await test("場館列表頁：照國家 → 地區分組、每個場館一張有平面圖的卡、三種語言、場館頁連回列表", async page => {
  for (const [dir, pageH1Re, h, countries, regions, demo, demoPast] of [
    ["", /^沉浸導覽/, "有明競技場", ["日本", "台灣"], ["關東", "中部", "關西", "北部", "南部"], "尚無場次・示意", "沒有新場次・示意"],
    ["en/", /^Immersive View/, "Ariake Arena", ["Japan", "Taiwan"], ["Kanto", "Chubu", "Kansai", "Northern Taiwan", "Southern Taiwan"], "No shows yet · mock-up", "No new shows · mock-up"],
    ["jp/", /^没入ビュー/, "有明アリーナ", ["日本", "台湾"], ["関東", "中部", "関西", "北部", "南部"], "公演なし・イメージ", "新しい公演なし・イメージ"]
  ]) {
    await page.goto(BASE + dir + "venue/");
    assert.match((await page.textContent("h1")).trim(), pageH1Re);
    assert.equal((await page.textContent(".vh-title")).trim(), h);
    assert.deepEqual(await page.$$eval(".venue-country-h", hs => hs.map(x => x.textContent.trim())), countries);
    assert.deepEqual(await page.$$eval(".venue-region-h", hs => hs.map(x => x.textContent.trim())), regions);
    const hrefs = await page.$$eval(".venue-card", as => as.map(a => a.getAttribute("href")));
    assert.deepEqual(hrefs, ["venue/ariake-arena/", "venue/nissan-stadium/", "venue/tokyo-dome/", "venue/port-messe-nagoya/", "venue/asue-arena-osaka/", "venue/kyocera-dome-osaka/", "venue/ntsu-arena/", "venue/taipei-dome/", "venue/kaohsiung-national-stadium/"]);
    // 縮圖是場館平面圖：每張卡一張 SVG，有看台和舞台，不能被聚焦
    assert.ok((await page.$$eval(".venue-card", as => as.map(a => !!a.querySelector("svg.venue-map-thumb .vm-stage") && !a.querySelector("svg [tabindex]")))).every(Boolean));
    // 日產 2026、東蛋／京瓷／林口 2025 開過寫「沒有新場次・示意」；大巨蛋、世運寫「尚無場次・示意」
    assert.deepEqual(await page.$$eval(".venue-card.is-demo .venue-card-meta span:last-child", ss => ss.map(x => x.textContent.trim())), [demoPast, demoPast, demoPast, demoPast, demo, demo]);
  }
  await page.click('.venue-card[href="venue/asue-arena-osaka/"]');
  await page.waitForURL(/asue-arena-osaka/);
  assert.match(await page.getAttribute("#venueCode", "placeholder"), /^例：J 18 20、アリーナ A2 5 12$/);
  await page.click("#vfMenuBtn");
  await page.click('#vfMenu a[href="venue/"]', { noWaitAfter: true });
  await page.waitForURL(/\/venue\/$/, { waitUntil: "commit" });
});

await test("每區分享頁：複製連結給這區的網址，預覽圖是這區看出去的畫面，打開轉回同一個座位", async (page, ctx) => {
  await ctx.grantPermissions(["clipboard-read", "clipboard-write"], { origin: BASE });
  await page.goto(BASE + "venue/asue-arena-osaka/?seat=J-18-20");
  assert.match(await page.getAttribute('meta[property="og:image"]', "content"), /assets\/venue-og\/asue-arena-osaka\/index\.jpg\?v=/);
  await page.click("#venueCopy");
  const url = await page.evaluate(() => navigator.clipboard.readText());
  assert.equal(url, BASE + "venue/asue-arena-osaka/b/j/?seat=J-18-20");
  // 社群預覽爬蟲不跑 JS：直接讀 HTML 的 og:image
  const html = await (await page.request.get(BASE + "en/venue/asue-arena-osaka/b/j/")).text();
  assert.match(html, /<meta property="og:image" content="https:\/\/ado\.kuti\.cc\/assets\/venue-og\/asue-arena-osaka\/j\.jpg\?v=\w+">/);
  assert.match(html, /<title>Block J at Asue Arena Osaka/);
  assert.match(html, /noindex/);
  await page.goto(url);
  await page.waitForURL(BASE + "venue/asue-arena-osaka/?seat=J-18-20");
  assert.match(await page.textContent("#venueSeatName"), /J 區 18 排 20 號/);
  // 沒帶座位就坐這區中間
  await page.goto(BASE + "venue/asue-arena-osaka/b/a2/");
  await page.waitForURL(/\?seat=A2-/);
});

await test3d("減少動態效果：先給 2D，按「仍要開 3D」才載", async page => {
  await page.goto(BASE + PAGE + "?seat=D-20-70");
  assert.ok(await page.isVisible("#venueFallback"));
  assert.ok(await page.isVisible("#venueOpen3d"));
  assert.equal(await page.evaluate(() => !!window.__venue3d), false);
  assert.match(await page.textContent("#venueStats"), /籠子/, "2D 版一樣算距離");
  await page.click("#venueOpen3d");
  await ready3d(page);
  assert.equal((await state3d(page)).seat, "D-20-70");
}, { reducedMotion: "reduce" });

await test("沒有 WebGL：2D 版照樣能選座位、算距離", async (page, ctx) => {
  await ctx.addInitScript(() => {
    const orig = HTMLCanvasElement.prototype.getContext;
    HTMLCanvasElement.prototype.getContext = function (t, ...a) { return /webgl/.test(t) ? null : orig.call(this, t, ...a); };
  });
  await page.goto(BASE + PAGE);
  assert.ok(await page.isVisible("#venueFallback"));
  assert.equal(await page.isVisible("#venueOpen3d"), false);
  await pickCode(page, "F 10 100");
  assert.equal(seatParam(page), "F-10-100");
  assert.match(await page.textContent("#venueStats"), /籠子\s*≈ \d+ m/);
  assert.ok(await page.isVisible("#venueSide"), "側面視線圖要畫出來");
});

// 不管這台有沒有 WebGL 都跑：選座位、網址、坐站、三語都不需要 3D（CI 開不了 WebGL 時靠這項守住頁面邏輯）
const noGl = ctx => ctx.addInitScript(() => {
  const orig = HTMLCanvasElement.prototype.getContext;
  HTMLCanvasElement.prototype.getContext = function (t, ...a) { return /webgl/.test(t) ? null : orig.call(this, t, ...a); };
});
await test("2D 版：選三個座位、排號加減、座位圖點區、坐站、網址還原、三語", async (page, ctx) => {
  await noGl(ctx);
  await page.goto(BASE + PAGE);
  for (const [input, code, name] of [["D 20 70", "D-20-70", "D 區 20 排 70 號"], ["g-10-61", "G-10-61", "G 區 10 排 61 號"], ["地板 A2 5 12", "A2-5-12", "地板 A2 區 5 排 12 號"]]) {
    await pickCode(page, input);
    assert.equal(seatParam(page), code);
    assert.equal((await page.textContent("#venueSeatName")).trim(), name);
    assert.match(await page.textContent("#venueStats"), /籠子\s*≈ \d+ m/);
  }
  await pickCode(page, "D 15 1");
  assert.match(await page.textContent("#venuePickMsg"), /找不到.*15–30/);
  await page.click('[data-step="num"][data-d="1"]');
  assert.equal(seatParam(page), "A2-5-13");
  await page.click('.venue-map [data-block="H"]');
  await page.click('#vfMapDlg [data-block="H"]');
  assert.match(seatParam(page), /^H-\d+-\d+$/);
  await page.click('label:has(input[value="sit"])');
  assert.equal(new URL(page.url()).searchParams.get("eye"), "sit");
  // 分享連結重開：座位、姿勢、輸入框都還原
  await page.goto(BASE + PAGE + "?seat=G-10-61&eye=sit");
  assert.equal(await page.inputValue("#venueBlock"), "G");
  assert.equal(await page.inputValue("#venueRow"), "10");
  assert.equal(await page.inputValue("#venueNum"), "61");
  assert.ok(await page.isChecked('input[name="venueEye"][value="sit"]'));
  assert.equal(await page.getAttribute('.venue-map [data-block="G"]', "aria-pressed"), "true");
  for (const [pre, re] of [["en/", /Block D, Row 20, Seat 70/], ["jp/", /Dブロック 20列 70番/]]) {
    await page.goto(BASE + pre + PAGE + "?seat=D-20-70");
    assert.match(await page.textContent("#venueSeatName"), re);
  }
});

await test3d("三語：英文、日文頁的文案和連結", async page => {
  for (const [pre, re] of [["en/", /Block D, Row 20, Seat 70/], ["jp/", /Dブロック 20列 70番/]]) {
    await page.goto(BASE + pre + PAGE + "?seat=D-20-70");
    await ready3d(page);
    assert.match(await page.textContent("#venueSeatName"), re);
    // 全螢幕版面：巡演頁連結在右上選單裡
    assert.equal(await page.locator('#vfMenu a[href="tour/utattemita-2027/"]').count() > 0, true, "選單要連到巡演頁");
  }
});

await test("全螢幕版面（有明）：整頁就是場館，沒有主站頂欄、頁尾、常見問題；選單連到其他頁；面板、座位圖、視角按鈕各自收合；列表頁有主視覺、沒有常見問題", async page => {
  await page.goto(BASE + PAGE + "?seat=D-20-70");
  assert.equal(await page.locator("header.bar, .site-foot, .faq-item, .tour-crumb").count(), 0, "不該有主站頂欄、頁尾、常見問題、麵包屑");
  const ld = await page.$$eval('script[type="application/ld+json"]', els => els.map(e => e.textContent).join(""));
  assert.equal(/FAQPage/.test(ld), false, "看不到的常見問題不放結構化資料");
  // 選單：場次、巡演、列表、網站各頁、三種語言（常見問題拿掉了）
  await page.click("#vfMenuBtn");
  assert.ok(await page.isVisible("#vfMenu"));
  for (const href of ["./", "songs/", "guide/", "tour/utattemita-2027/", "venue/", "en/venue/ariake-arena/", "jp/venue/ariake-arena/"])
    assert.ok(await page.locator(`#vfMenu a[href="${href}"]`).count() > 0, `選單少了 ${href}`);
  await page.keyboard.press("Escape");
  await page.waitForSelector("#vfMenu", { state: "hidden" });   // 滑出去的動畫結束才算關掉
  assert.equal(await page.getAttribute("#vfMenu", "aria-hidden"), "true");
  // 切換場館：畫面中間的視窗，列出其他場館，可以搜尋（臺／台、全形都算），找不到要說
  await page.click("#vfVenuesBtn");
  assert.ok(await page.evaluate(() => document.getElementById("vfVenues").open), "切換場館是視窗");
  assert.ok(await page.locator('#vfVenues a[href="venue/asue-arena-osaka/"]').isVisible());
  await page.fill("#vfVenueQ", "大阪");
  assert.equal(await page.locator("#vfVenues li[data-q]:visible").count(), 2);
  await page.fill("#vfVenueQ", "台北");
  assert.ok(await page.locator('#vfVenues a[href="venue/taipei-dome/"]').isVisible(), "打「台北」要找得到臺北大巨蛋");
  await page.fill("#vfVenueQ", "zzzz");
  assert.ok(await page.isVisible("#vfVenueEmpty"));
  await page.keyboard.press("Escape");
  assert.equal(await page.evaluate(() => document.getElementById("vfVenues").open), false);
  // 座位圖：點一下放大成畫面中間的視窗，在大圖上點一區就選那區、視窗自己關，圖搬回左上
  await page.click("#vfMapOpen");
  assert.ok(await page.evaluate(() => document.getElementById("vfMapDlg").open), "座位圖要放大成視窗");
  await page.click('#vfMapDlg [data-block="D"]');
  await page.waitForFunction(() => !document.getElementById("vfMapDlg").open);
  assert.ok(await page.locator("#vfMapHome > svg").count() === 1, "座位圖要搬回左上");
  // 底部面板收起再打開
  await page.click("#vfSheetBtn");
  assert.equal(await page.isVisible("#vfSheet"), false);
  await page.click("#vfSheetBtn");
  assert.ok(await page.isVisible("#vfSheet"));
  // 各區塊自己收合：座位圖、視角按鈕
  await page.click("#vfTlBtn");
  assert.equal(await page.isVisible(".vf-map"), false);
  assert.ok(await page.isVisible("#venueSeatName"), "收起來還看得到座位");
  assert.equal(await page.getAttribute("#vfTlBtn", "aria-expanded"), "false");
  await page.click("#vfTlBtn");
  assert.ok(await page.isVisible(".vf-map"));
  await page.click("#vfTrBtn");
  assert.equal(await page.isVisible(".vf-modes"), false);
  assert.ok(await page.isVisible("#vfMenuBtn"), "選單一直都在");
  await page.click("#vfTrBtn");
  assert.ok(await page.isVisible(".vf-modes"));
  // 純觀演模式：按鈕、快捷鍵 H 隱藏全部 HUD，只留右上退出鈕（Esc／按鈕／H 都能回來）
  await page.click("#vfPureBtn");
  assert.ok(await page.evaluate(() => document.querySelector(".venue-app").classList.contains("is-pure")));
  assert.ok(await page.isVisible("#vfPureExit"), "純觀演模式要看得到退出鈕");
  assert.equal(await page.isVisible(".vf-tl"), false, "左上座位卡隱藏");
  assert.equal(await page.isVisible(".vf-tr"), false, "右上按鈕隱藏");
  assert.equal(await page.isVisible("#vfSheet"), false, "底部面板隱藏");
  await page.click("#vfPureExit");
  assert.equal(await page.evaluate(() => document.querySelector(".venue-app").classList.contains("is-pure")), false);
  assert.ok(await page.isVisible(".vf-tl"), "退出純觀演模式後恢復 HUD");
  await page.evaluate(() => document.activeElement && document.activeElement.blur());
  await page.keyboard.press("h");
  assert.ok(await page.isVisible("#vfPureExit"), "按 H 鍵進入純觀演模式");
  await page.keyboard.press("Escape");
  assert.equal(await page.isVisible("#vfPureExit"), false, "按 Esc 退出純觀演模式");
  // 排號加減在面板上
  await page.click('.vf-steps [data-step="row"][data-d="1"]');
  await page.waitForFunction(() => /seat=D-21-/.test(location.search));
  // 每個場館都是同一套全螢幕版面（scripts/venue-ui.mjs）
  for (const v of ["asue-arena-osaka", "port-messe-nagoya"]) {
    await page.goto(BASE + `venue/${v}/`);
    assert.equal(await page.locator("#vfUi").count(), 1, `${v} 要是全螢幕版面`);
    assert.equal(await page.locator(".venue-main, .venue-faq").count(), 0, `${v} 不能還有舊版面`);
  }
  assert.equal(await page.locator('#vfMenu a[href="venue/#faq"]').count(), 0, "選單不應再連到已拿掉的常見問題");
  // 列表頁：全幅 3D 主視覺（無右上 chips、右下左右切換按鈕、4 格數據條、拖曳即結束燈亮動畫並接手旋轉）
  await page.goto(BASE + "venue/");
  assert.equal(await page.locator("#faq, .faq-item").count(), 0, "列表頁不應再有常見問題");
  assert.equal(await page.locator(".vh-chip").count(), 0, "右上切換 chips 應已移除");
  assert.equal(await page.locator("#vhPrev, #vhNext").count(), 2, "右下應有左右切換按鈕");
  assert.equal(await page.textContent("#vhCount"), "01 / 03");
  assert.equal(await page.locator(".vh-plane .venue-map").count(), 3, "每個巡演場館複用現有場館平面圖");
  assert.equal(await page.locator(".vh-stat").count(), 4, "底部數據條應有 4 格");
  // 下滑不縮小 Hero（不設 --hp、無 clip-path inset）
  await page.evaluate(() => window.scrollTo(0, 420));
  await page.waitForTimeout(100);
  assert.equal(await page.evaluate(() => getComputedStyle(document.getElementById("venueStage")).clipPath), "none", "3D 場館 Hero 下滑不應縮小裁切");
  await page.evaluate(() => window.scrollTo(0, 0));
  // 拖曳 viewport 立即結束開場動畫並接手控制
  const vpBox = await page.locator("#vhViewport").boundingBox();
  await page.mouse.move(vpBox.x + vpBox.width * 0.5, vpBox.y + vpBox.height * 0.48);
  await page.mouse.down();
  await page.mouse.move(vpBox.x + vpBox.width * 0.65, vpBox.y + vpBox.height * 0.44, { steps: 5 });
  await page.mouse.up();
  assert.equal(await page.evaluate(() => document.getElementById("venueStage").classList.contains("is-ready")), true, "拖曳應立即結束燈亮動畫");
  // 用右下左右按鈕切換場館：大標、kicker、CTA、頁碼、數據條、3D 模型同步換
  await page.click("#vhNext");
  await page.waitForFunction(() => document.getElementById("venueListH").textContent.trim() === "Asue 競技場大阪");
  assert.equal(await page.textContent("#vhCount"), "02 / 03");
  assert.equal(await page.getAttribute("#vhCta", "href"), "venue/asue-arena-osaka/");
  assert.equal(await page.textContent("#vhKicker"), "OSAKA · ASUE");
  assert.equal(await page.evaluate(() => document.querySelectorAll(".vh-plane")[1].classList.contains("is-on")), true);
  assert.match(await page.textContent("#vhStation"), /朝潮橋/);
  await page.click("#vhNext");
  await page.waitForFunction(() => document.getElementById("venueListH").textContent.trim() === "Port Messe 名古屋");
  assert.equal(await page.textContent("#vhCount"), "03 / 03");
  assert.equal(await page.getAttribute("#vhCta", "href"), "venue/port-messe-nagoya/");
  assert.match(await page.textContent("#vhStation"), /金城ふ頭/);
  await page.click("#vhNext");
  await page.waitForFunction(() => document.getElementById("venueListH").textContent.trim() === "有明競技場");
  assert.equal(await page.textContent("#vhCount"), "01 / 03");
  await page.click("#vhPrev");
  await page.waitForFunction(() => document.getElementById("venueListH").textContent.trim() === "Port Messe 名古屋");
  assert.equal(await page.textContent("#vhCount"), "03 / 03");
  const listLd = await page.$$eval('script[type="application/ld+json"]', els => els.map(e => e.textContent).join(""));
  assert.equal(/FAQPage/.test(listLd), false, "沒有常見問題就不放 FAQPage");
});

await test3d("全螢幕版面：倍數加減跟著鏡頭，俯瞰時按 + 先坐回座位，最多約 2.1 倍", async page => {
  await page.goto(BASE + PAGE + "?seat=D-20-70");
  await ready3d(page);
  await settled(page);
  assert.equal(await page.textContent("#vfZoom"), "1.0x");
  for (let i = 0; i < 3; i++) await page.click('[data-zoom="1"]');   // 1.0 → 1.5 → 2.0 → 2.1（上限）
  assert.equal(await page.textContent("#vfZoom"), "2.1x");
  assert.ok(await page.isDisabled('[data-zoom="1"]'), "到上限要不能再按");
  await page.click('[data-mode="over"]');
  await settled(page);
  assert.equal(await page.textContent("#vfZoom"), "1.0x");
  await page.click('[data-zoom="1"]');
  await settled(page);
  assert.equal((await state3d(page)).mode, "seat");
  assert.equal(await page.textContent("#vfZoom"), "1.5x");
}, { viewport: { width: 375, height: 812 }, isMobile: true, hasTouch: true });

await test3d("真實大小：倍數照螢幕寬和距離算、拿卡片校正和改距離會變、記在這台裝置；自己按 − 就離開", async page => {
  await page.goto(BASE + PAGE + "?seat=D-20-70");
  await ready3d(page);
  await settled(page);
  const zoom = async () => +(await page.textContent("#vfZoom")).replace("x", "");
  // 手機估：一個 CSS 像素 0.165mm、30cm；畫面 375px 寬 → 視角約 11.8°，60° ÷ 11.8° ≈ 5.1 倍
  const expect = (mm, dist) => 60 / (2 * Math.atan((375 * mm) / 2 / dist) * 180 / Math.PI);
  await page.click("#venueLife");
  assert.equal(await page.getAttribute("#venueLife", "aria-pressed"), "true");
  assert.ok(Math.abs(await zoom() - expect(0.165, 300)) < 0.15, `手機上約 5 倍：${await zoom()}`);
  assert.ok(await page.evaluate(() => document.getElementById("vfZoom").classList.contains("is-life")));
  // 卡片框拉寬（一個像素比較小）→ 畫面實際比較窄 → 倍數變大；距離拉遠也變大
  await page.locator("#venueCard").fill("400");
  const z1 = await zoom();
  assert.ok(Math.abs(z1 - expect(53.98 / 400, 300)) < 0.15, `校正後：${z1}`);
  assert.equal(await page.evaluate(() => document.getElementById("venueCardBox").getBoundingClientRect().width), 400);
  await page.fill("#venueDist", "45");
  await page.press("#venueDist", "Enter");
  assert.ok(await zoom() > z1, "眼睛離遠一點，倍數要變大");
  await page.reload();
  await ready3d(page);
  await settled(page);
  assert.equal(await page.getAttribute("#venueLife", "aria-pressed"), "true", "記在這台裝置");
  assert.equal(await page.inputValue("#venueCard"), "400");
  assert.equal(await page.inputValue("#venueDist"), "45");
  assert.equal(new URL(page.url()).searchParams.get("life"), null, "不放網址");
  await page.click('[data-zoom="-1"]');
  assert.equal(await page.getAttribute("#venueLife", "aria-pressed"), "false", "自己拉倍數就離開真實大小");
  assert.ok(await zoom() <= 2.2);
}, { viewport: { width: 375, height: 812 }, isMobile: true, hasTouch: true });

await test("巡演頁和新手須知連到場館頁", async page => {
  await page.goto(BASE + "tour/utattemita-2027/");
  const href = await page.getAttribute('.tour-venue-3d[href^="venue/"]', "href");
  assert.equal(href, PAGE);
  await page.goto(BASE + "guide/");
  assert.equal(await page.getAttribute(".guide-check-link", "href"), PAGE);
  await page.goto(BASE + "en/guide/");
  await page.click(".guide-check-link");
  assert.equal(new URL(page.url()).pathname, "/en/" + PAGE);
});

await test3d("截圖：手機版座位視角", async page => {
  await page.goto(BASE + PAGE + "?seat=D-20-70");
  await ready3d(page);
  await settled(page);
  await page.waitForTimeout(300);
  await page.screenshot({ path: path.join(shots, "venue-mobile-seat.png") });
  await page.locator(".vf-sheet").screenshot({ path: path.join(shots, "venue-mobile-panel.png") });
  // 手機版版面不能橫向捲動
  const over = await page.evaluate(() => document.documentElement.scrollWidth - document.documentElement.clientWidth);
  assert.ok(over <= 1, `手機版橫向多出 ${over}px`);
}, { viewport: { width: 375, height: 812 }, deviceScaleFactor: 2, isMobile: true, hasTouch: true });

await test3d("觸控誤觸：介面點兩下不放大、不能雙指縮放整頁、長按不選字；3D 自己處理手勢；輸入框照樣能選字而且至少 16px（iPhone 不自動放大）", async page => {
  await page.goto(BASE + PAGE + "?seat=D-20-70");
  await ready3d(page);
  await settled(page);
  const st = await page.evaluate(() => {
    const cs = sel => getComputedStyle(document.querySelector(sel));
    const inputs = [...document.querySelectorAll('.venue-full input:not([type="radio"]):not([type="range"]):not([type="checkbox"]), .venue-full select')];
    const ev = new Event("gesturestart", { cancelable: true, bubbles: true });
    document.body.dispatchEvent(ev);
    return {
      btn: cs("#venueSongPlay").touchAction, name: cs("#venueSeatName").touchAction, sheet: cs(".vf-sheet").touchAction,
      canvas: cs("#venueStage canvas").touchAction, nameSel: cs("#venueSeatName").userSelect, inSel: cs("#venueRow").userSelect,
      small: inputs.filter(e => parseFloat(getComputedStyle(e).fontSize) < 16).map(e => e.id || e.name), gesture: ev.defaultPrevented
    };
  });
  for (const k of ["btn", "name", "sheet"]) assert.equal(st[k], "pan-x pan-y", `${k}：只能捲動，不能點兩下放大或雙指縮放整頁`);
  assert.equal(st.canvas, "none", "3D 畫面的手勢自己處理");
  assert.equal(st.nameSel, "none", "介面文字不會被長按選起來");
  assert.equal(st.inSel, "text", "輸入框照樣能選字");
  assert.deepEqual(st.small, [], "輸入框都至少 16px");
  assert.ok(st.gesture, "iPhone 的雙指縮放整頁被擋掉");
  // 連點兩下介面：畫面不放大、沒有選到字
  const box = await page.locator("#venueSeatName").boundingBox();
  await page.touchscreen.tap(box.x + box.width / 2, box.y + box.height / 2);
  await page.touchscreen.tap(box.x + box.width / 2, box.y + box.height / 2);
  await page.waitForTimeout(400);
  const after = await page.evaluate(() => ({ scale: window.visualViewport ? window.visualViewport.scale : 1, sel: String(getSelection()) }));
  assert.equal(after.scale, 1, "點兩下沒有放大");
  assert.equal(after.sel, "", "點兩下沒有選到字");
}, { viewport: { width: 375, height: 812 }, deviceScaleFactor: 2, isMobile: true, hasTouch: true });

await test3d("截圖：桌機版俯瞰與座位視角", async page => {
  await page.goto(BASE + PAGE);
  await ready3d(page);
  await page.waitForTimeout(300);
  await page.screenshot({ path: path.join(shots, "venue-desktop-over.png") });
  await pickCode(page, "D 20 70");
  await settled(page);
  await page.waitForTimeout(300);
  await page.screenshot({ path: path.join(shots, "venue-desktop-seat.png") });
});

await test("英文／日文場館頁：video-colors/index.json 回 HTTP 200 且無 video-colors 404", async page => {
  for (const pre of ["en/", "jp/"]) {
    const vcResponses = [];
    const onResp = resp => {
      const u = resp.url();
      if (u.includes("video-colors/")) vcResponses.push({ url: u, status: resp.status() });
    };
    page.on("response", onResp);
    try {
      const idxRespPromise = page.waitForResponse(
        r => /\/video-colors\/index\.json(?:\?|$)/.test(r.url()),
        { timeout: 10000 }
      );
      await page.goto(BASE + pre + "venue/taipei-dome/?seat=113-20-10&song=hibana&src=mv");
      const idxResp = await idxRespPromise;
      assert.equal(idxResp.status(), 200, `${pre}venue/taipei-dome/ video-colors/index.json 應回 200，實際 ${idxResp.status()}`);
      // 等單曲色彩檔也抓完（若有）
      await page.waitForResponse(
        r => /\/video-colors\/hibana\.json(?:\?|$)/.test(r.url()),
        { timeout: 10000 }
      ).catch(() => null);
      const bad = vcResponses.filter(r => r.status >= 400);
      assert.deepEqual(bad, [], `${pre}venue/taipei-dome/ 不應有 video-colors 404/錯誤：${JSON.stringify(bad)}`);
    } finally {
      page.off("response", onResp);
    }
  }
});

await test("隨機初始座位：網址不帶 ?seat= 時按 #venueCopy 仍會複製含 seat= 的分享連結", async (page, ctx) => {
  await ctx.grantPermissions(["clipboard-read", "clipboard-write"], { origin: BASE });
  await page.goto(BASE + PAGE);
  if (HAS_GL) await ready3d(page);
  await page.waitForFunction(() => Boolean(document.getElementById("venueSeatName")?.textContent.trim()));
  assert.equal(seatParam(page), null, "隨機初始座位不應寫進目前網址");
  await page.click("#venueCopy");
  const copied = await page.evaluate(() => navigator.clipboard.readText());
  const parsed = new URL(copied);
  assert.ok(parsed.searchParams.get("seat"), `隨機座位複製的分享連結應含 seat= 參數，實際：${copied}`);
});

await test("鍵盤控制與並排 A↔B 對調：? 開啟快捷鍵說明、Esc 關閉、方向鍵不報錯、#venueSwapVs 對調座位", async page => {
  await page.goto(BASE + PAGE + "?seat=D-20-70");
  if (HAS_GL) { await ready3d(page); await settled(page); }
  await page.evaluate(() => document.activeElement && document.activeElement.blur());
  await page.keyboard.press("?");
  await page.waitForFunction(() => document.getElementById("venueHelpDlg")?.open === true);
  await page.keyboard.press("Escape");
  await page.waitForFunction(() => !document.getElementById("venueHelpDlg")?.open);

  for (const key of ["ArrowLeft", "ArrowRight", "ArrowUp", "ArrowDown"]) {
    await page.keyboard.press(key);
  }

  // 並排比較 A↔B 對調（#venueSwapVs）
  await page.fill("#venueVs", "H 3 120");
  await page.press("#venueVs", "Enter");
  await page.waitForFunction(() => new URL(location.href).searchParams.get("vs") === "H-3-120");
  if (await page.locator("#venueSwapVs").count() > 0) {
    await page.click("#venueSwapVs");
    await page.waitForFunction(() => {
      const sp = new URL(location.href).searchParams;
      return sp.get("seat") === "H-3-120" && sp.get("vs") === "D-20-70";
    });
    if (HAS_GL) {
      const st = await state3d(page);
      assert.equal(st.seat, "H-3-120");
      assert.equal(st.compare, "D-20-70");
    }
  }
});

await test3d("單鈕自動應援：按 #venueCheer 自動開演並完全照應援標示走（平時維持揮手燈、不隨意拍手或跳躍）", async page => {
  await page.goto(BASE + PAGE + "?seat=D-20-70");
  await ready3d(page);
  await settled(page);
  assert.ok(await page.isVisible("#venueCheer"), "3D 載好後要有應援按鈕");
  assert.equal((await page.textContent("#venueCheer")).trim(), "應援");

  // 開演前直接按應援：自動開演並觸發揮手燈
  await page.click("#venueCheer");
  await page.waitForFunction(() => window.__venue3d.getState().show === true, null, { timeout: 3000 });
  const c1 = await page.evaluate(() => window.__venuePage.cheer());
  assert.equal(c1.action, "wave", "單按預設維持揮手燈");
  assert.ok(await page.isVisible("#venueCheerFx"), "應顯示動作標籤");
  assert.match(await page.textContent("#venueCheerFx"), /揮手燈/);
  assert.equal((await state3d(page)).immersion.cheer.action, "wave");

  // 未播歌時快速連按：一律維持揮手燈，不隨便跳起來或拍手
  const seq = await page.evaluate(() => {
    const btn = document.getElementById("venueCheer");
    const out = [];
    for (let i = 0; i < 4; i++) {
      btn.dispatchEvent(new PointerEvent("pointerdown", { bubbles: true, button: 0 }));
      btn.dispatchEvent(new PointerEvent("pointerup", { bubbles: true, button: 0 }));
      out.push(window.__venuePage.cheer().action);
    }
    return { out, cheer3d: window.__venue3d.getState().immersion.cheer };
  });
  assert.ok(seq.out.every(a => a === "wave"), `未播歌連按應一律維持揮手燈：${JSON.stringify(seq.out)}`);
  assert.equal(seq.cheer3d.jumping, false, "未播歌不應自行跳躍");
  assert.equal(seq.cheer3d.clapping, false, "未播歌不應自行拍手");

  // 播歌中：嚴格依照曲目當下逐句應援標示執行，按鈕文字與光圈即時切換（不顯示連擊數字）
  await pickSong(page, "unravel");
  await page.waitForFunction(() => !document.getElementById("venueSongPlay").disabled, null, { timeout: 5000 });
  await page.click("#venueSongPlay");
  const pickedCue = await page.evaluate(() => {
    const lines = window.__venuePage.song.show?.song?.lines || [];
    const target = lines.find(l => l.acts && l.acts.some(a => a === "clap" || a === "jump" || a === "sing" || a === "call" || a === "sway"));
    if (!target) return null;
    window.__venuePage.seekSong(target.t + 0.15);
    return { t: target.t, act: target.acts[0] };
  });
  if (pickedCue) {
    await page.waitForFunction(
      () => window.__venuePage.song.lastState && window.__venuePage.song.lastState.cue && window.__venuePage.song.lastState.cue !== "free",
      null,
      { timeout: 5000 }
    );
    const cueUi = await page.evaluate(() => {
      const b = document.getElementById("venueCheer");
      return { hasCue: b.classList.contains("is-cue"), cue: b.getAttribute("data-cue"), lbl: document.getElementById("venueCheerLbl").textContent.trim() };
    });
    assert.equal(cueUi.hasCue, true, "可應援段落按鈕應亮起光圈提示");
    assert.ok(cueUi.cue, "按鈕應帶入目前應援標示 data-cue");
    assert.notEqual(cueUi.lbl, "應援", `進入可應援段落時按鈕文字應即時切換為對應動作，實際：${cueUi.lbl}`);
    await page.click("#venueCheer");
    const cSong = await page.evaluate(() => window.__venuePage.cheer());
    assert.equal(cSong.source, "song", "播歌遇到指定應援句應由曲目自動辨識");
    const expectAct = pickedCue.act === "sing" ? "raise" : pickedCue.act;
    assert.equal(cSong.action, expectAct, `曲目應援 ${pickedCue.act} 應對應 ${expectAct}，實際 ${cSong.action}`);
    assert.doesNotMatch(await page.textContent("#venueCheerFx"), /×\d+/, "回饋標籤不應出現手遊連擊數字");
  }

  // 純觀演模式下仍保留可點擊的半透明應援圓鈕
  await page.click("#vfPureBtn");
  assert.ok(await page.isVisible("#venueCheer"), "純觀演模式下應援圓鈕仍應保留可互動");
  await page.click("#vfPureExit");

  // 快捷鍵 P 同樣可觸發應援
  await page.evaluate(() => document.activeElement && document.activeElement.blur());
  await page.keyboard.press("p");
  assert.ok(await page.evaluate(() => !!window.__venuePage.cheer()), "按 P 快捷鍵應觸發應援");
});

await test3d("字句應援提示：句內高亮、複合動作、喊聲短句、翻譯與進拍前 4 拍預告（無外框不破版）", async page => {
  await page.goto(BASE + PAGE + "?seat=D-20-70&song=kawaikute");
  await ready3d(page);
  await page.waitForFunction(() => !document.getElementById("venueSongPlay").disabled, null, { timeout: 6000 });
  await page.click("#venueSongPlay");
  await page.waitForFunction(() => window.__venuePage.song.playing, null, { timeout: 4000 });

  // 42.5 秒是「Chu！ 可愛くてごめん」（acts: ["gesture","call"], sing: ["Chu！"], call: "いいよ！"）
  // 提前 1.4 秒：應出現 #venueNext 進拍預告條＋節拍點
  await page.evaluate(() => window.__venuePage.seekSong(41.1));
  await page.waitForFunction(() => {
    const nx = document.getElementById("venueNext");
    return nx && !nx.hidden && (document.getElementById("venueNextPhrase").textContent || "").includes("いいよ");
  }, null, { timeout: 4000 });
  const leadCheck = await page.evaluate(() => ({
    tag: document.getElementById("venueNextTag").textContent.trim(),
    phrase: document.getElementById("venueNextPhrase").textContent.trim(),
    lit: document.querySelectorAll("#venueNextBeats i.is-on").length
  }));
  assert.match(leadCheck.tag, /即將/, `預告條應標示即將：${leadCheck.tag}`);
  assert.ok(leadCheck.lit >= 1 && leadCheck.lit <= 4, `應亮起 1–4 顆節拍燈：${leadCheck.lit}`);

  // 進到 42.8 秒：應顯示複合動作、喊聲短句、句內 <mark class="venue-sung"> 與中文翻譯
  await page.evaluate(() => window.__venuePage.seekSong(42.8));
  await page.waitForFunction(() => {
    const sung = document.querySelector("#venueLine .venue-sung");
    return sung && sung.textContent.includes("Chu");
  }, null, { timeout: 4000 });
  const activeCheck = await page.evaluate(() => {
    const cap = document.getElementById("venueCaption");
    const cs = getComputedStyle(cap);
    return {
      border: cs.borderTopWidth,
      bg: cs.backgroundColor,
      cue: document.getElementById("venueCue").textContent.trim(),
      call: document.getElementById("venueCall").textContent.trim(),
      callHidden: document.getElementById("venueCall").hidden,
      hasSungCls: document.getElementById("venueLine").classList.contains("has-sung"),
      sungTxt: document.querySelector("#venueLine .venue-sung")?.textContent.trim(),
      subTxt: document.getElementById("venueLySub").textContent.trim(),
      subHidden: document.getElementById("venueLySub").hidden
    };
  });
  assert.equal(activeCheck.border, "0px", "桌面應援字幕維持無外框");
  assert.equal(activeCheck.bg, "rgba(0, 0, 0, 0)", "桌面應援字幕維持透明底");
  assert.match(activeCheck.cue, /＋/, `複合動作應以＋串接：${activeCheck.cue}`);
  assert.equal(activeCheck.callHidden, false, "非 call 主動作時仍應顯示喊聲短句");
  assert.equal(activeCheck.call, "いいよ！");
  assert.equal(activeCheck.hasSungCls, true, "部分合唱句應套用 has-sung 區分主唱與觀眾字詞");
  assert.match(activeCheck.sungTxt || "", /Chu/);
  assert.equal(activeCheck.subHidden, false, "應還原顯示歌詞翻譯");
  assert.ok(activeCheck.subTxt.length > 0);
  await page.screenshot({ path: path.join(shots, "desktop-cheer-phrase.png") });

  // 前奏／間奏括號句 + call：改播 hibana MV（t=10 是「（前奏）」+ call "Hey! Hey!"），空檔預告與主字放大顯示 Hey! Hey!
  await page.goto(BASE + PAGE + "?seat=D-20-70&song=hibana&src=mv");
  await ready3d(page);
  await page.waitForFunction(() => !document.getElementById("venueSongPlay").disabled, null, { timeout: 6000 });
  await page.click("#venueSongPlay");
  await page.waitForFunction(() => window.__venuePage.song.playing, null, { timeout: 4000 });
  await settled(page);
  await page.evaluate(() => window.__venuePage.seekSong(8.5));
  await page.waitForFunction(() => {
    const cap = document.getElementById("venueCaption");
    return cap && !cap.hidden && cap.classList.contains("is-lead");
  }, null, { timeout: 5000 });
  assert.match(await page.textContent("#venueLine"), /Hey! Hey!/, "空檔進拍前應預告 upcoming 喊聲短句");
  await page.screenshot({ path: path.join(shots, "desktop-cheer-lead.png") });

  await page.evaluate(() => window.__venuePage.seekSong(10.3));
  await page.waitForFunction(() => {
    const cap = document.getElementById("venueCaption");
    return cap && !cap.hidden && !cap.classList.contains("is-lead") && (document.getElementById("venueLine").textContent || "").includes("Hey! Hey!");
  }, null, { timeout: 5000 });
  const noteCall = await page.evaluate(() => ({
    line: document.getElementById("venueLine").textContent.trim(),
    callHidden: document.getElementById("venueCall").hidden,
    sung: document.querySelector("#venueLine .venue-sung")?.textContent.trim()
  }));
  assert.equal(noteCall.line, "Hey! Hey!", "（前奏）括號句應直接放大顯示喊聲短句，不顯示生硬括號");
  assert.equal(noteCall.sung, "Hey! Hey!");
  assert.equal(noteCall.callHidden, true, "已提升至主字的喊聲短句不重複顯示於 #venueCall");
  await page.screenshot({ path: path.join(shots, "desktop-cheer-shout.png") });
});

await test("3D 場館使用教學：雙分頁指南、重播步驟聚光燈引導與 ?tour=1 自動啟動（不超出畫面）", async page => {
  await page.goto(BASE + PAGE + "?seat=D-20-70");
  if (HAS_GL) { await ready3d(page); await settled(page); }

  // 打開 ? 雙分頁使用教學
  await page.click("#venueHelpBtn");
  await page.waitForFunction(() => document.getElementById("venueHelpDlg")?.open === true);
  assert.equal(await page.getAttribute("#venueHelpTab1", "aria-selected"), "true");
  await page.click("#venueHelpTab2");
  assert.equal(await page.getAttribute("#venueHelpTab2", "aria-selected"), "true");
  assert.equal(await page.isVisible("#venueHelpPanel2"), true);
  await page.click("#venueHelpTab1");

  // 重播引導並走完全部步驟
  await page.click("#venueHelpReplay");
  await page.waitForSelector(".coach-root .coach-card");
  let steps = 0;
  while (await page.locator(".coach-root").count() > 0 && steps < 8) {
    const box = await page.evaluate(() => {
      const r = document.querySelector(".coach-card").getBoundingClientRect();
      return { left: r.left, top: r.top, right: r.right, bottom: r.bottom, vw: innerWidth, vh: innerHeight };
    });
    assert.ok(box.left >= 4 && box.top >= 4 && box.right <= box.vw - 4 && box.bottom <= box.vh - 4, `3D 場館引導卡片不可超出視窗：${JSON.stringify(box)}`);
    await page.click(".coach-next");
    steps++;
  }
  assert.equal(steps, HAS_GL ? 5 : 1, `3D 場館引導步數應為 ${HAS_GL ? 5 : 1}，實際 ${steps}`);
  assert.equal(await page.evaluate(() => localStorage.getItem("ado-tour-venue-v1")), "1");

  // ?tour=1 應自動開啟引導，按 Esc 可關閉
  await page.goto(BASE + "en/" + PAGE + "?seat=D-20-70&tour=1");
  if (HAS_GL) await ready3d(page);
  await page.waitForSelector(".coach-root .coach-card", { timeout: 6000 });
  const enCard = await page.textContent(".coach-card");
  assert.equal(/[\u4e00-\u9fff]/.test(enCard || ""), false, `英文版 3D 場館引導不應殘留中文：${enCard}`);
  await page.keyboard.press("Escape");
  await page.waitForFunction(() => !document.querySelector(".coach-root"));
});

await test3d("3D 場館手燈連動（PenlightSync）：開關與練習頁共用 localStorage、握手顯示已連動、播歌送出同步狀態、熄演送 stop", async page => {
  await page.addInitScript(() => {
    window.__mockLampMsgs = [];
    window.__mockLampUrls = [];
    class MockWS {
      static CONNECTING = 0; static OPEN = 1; static CLOSING = 2; static CLOSED = 3;
      constructor(url) {
        this.url = url;
        this.readyState = 0;
        window.__mockLampUrls.push(url);
        setTimeout(() => {
          this.readyState = 1;
          if (this.onopen) this.onopen({});
          if (this.onmessage) this.onmessage({ data: JSON.stringify({ type: "hello", lamp: "linked" }) });
        }, 15);
      }
      send(raw) {
        try { window.__mockLampMsgs.push(JSON.parse(raw)); } catch (e) { window.__mockLampMsgs.push(raw); }
      }
      close() {
        this.readyState = 3;
        if (this.onclose) this.onclose({});
      }
    }
    window.WebSocket = MockWS;
  });
  await page.route(/youtube\.com|youtu\.be|nicovideo\.jp/, route => route.abort());
  await page.goto(BASE + PAGE + "?seat=D-20-70");
  await ready3d(page);
  await page.click("#vfAdjustBtn");
  await page.click("#venueLamp");
  await page.waitForFunction(() => document.querySelector("#venueLamp").classList.contains("is-linked"), null, { timeout: 6000 });
  assert.equal(await page.evaluate(() => localStorage.getItem("tool-lamp")), "1", "開關應共用 localStorage tool-lamp");
  assert.match((await page.textContent("#venueLampStatus")) || "", /已連動/);
  assert.equal(await page.evaluate(() => window.__mockLampUrls[0]), "ws://127.0.0.1:51730/ado");

  // 選歌並開演播放：應送出 v1 state（含 colors、colorsSet、playing: true）
  await openTab(page, "song");
  await pickSong(page, "unravel");
  await page.waitForFunction(() => !document.querySelector("#venueSongPlay").disabled, null, { timeout: 8000 });
  await page.click("#venueSongPlay");
  await page.waitForFunction(() => window.__mockLampMsgs.some(m => m && m.type === "state" && m.playing === true), null, { timeout: 8000 });
  const stMsg = await page.evaluate(() => window.__mockLampMsgs.find(m => m && m.type === "state" && m.playing === true));
  assert.equal(stMsg.v, 1);
  assert.ok(Array.isArray(stMsg.colors) && stMsg.colors.length >= 1, "state 應包含手燈色盤");
  assert.equal(typeof stMsg.colorsSet, "boolean");

  // 結束開演（場燈亮起）：應送出 stop
  await page.click("#venueShow");
  await page.waitForFunction(() => window.__mockLampMsgs.some(m => m && m.type === "stop"), null, { timeout: 5000 });
});

// SwiftShader 軟體 WebGL 吃滿 CPU，預設併發 1 避免多實例互搶掉幀；無 GPU 2D 模式維持 4 併發（皆可用環境變數覆寫）
const DEFAULT_CONCURRENCY = HAS_GL ? 1 : 4;
const CONCURRENCY = Math.max(1, Number(process.env.VENUE_TEST_CONCURRENCY) || DEFAULT_CONCURRENCY);
const results = new Array(queue.length);
let nextIdx = 0, printIdx = 0;
const flushResults = () => {
  while (printIdx < results.length && results[printIdx]) {
    console.log(results[printIdx].log);
    printIdx++;
  }
};
await Promise.all(Array.from({ length: Math.min(CONCURRENCY, queue.length) }, async () => {
  while (nextIdx < queue.length) {
    const idx = nextIdx++;
    results[idx] = await runOne(queue[idx]);
    flushResults();
  }
}));
flushResults();

await browser.close();
server.close();
console.log(`\n${passed} 項通過、${failed} 項失敗${skipped ? `、${skipped} 項略過` : ""}；截圖在 ${shots}`);
process.exit(failed ? 1 : 0);
