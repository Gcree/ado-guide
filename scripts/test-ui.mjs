// 畫面冒煙測試：用 Playwright 開建置好的網站（dist/），把首頁、歌曲頁、分享、重複這句、離線、手機版面都走一遍
// 外部網路一律擋掉；YouTube 播放器換成假的（時間由測試控制），時間相關的行為才測得準
// 用法：node scripts/build.mjs dist && node scripts/test-ui.mjs dist
// 需要 Playwright：npm install --no-save --no-package-lock playwright && npx playwright install chromium-headless-shell
import assert from "node:assert/strict";
import fs from "node:fs";
import http from "node:http";
import path from "node:path";
import { chromium } from "playwright";

const dir = path.resolve(process.argv[2] || "dist");
if (!fs.existsSync(path.join(dir, "index.html"))) throw new Error(`${dir} 裡沒有 index.html，先跑 node scripts/build.mjs dist`);

// ── 靜態伺服器：資料夾回 index.html，找不到回 404 ──
const TYPES = { ".html": "text/html; charset=utf-8", ".js": "text/javascript; charset=utf-8", ".css": "text/css; charset=utf-8", ".json": "application/json", ".md": "text/markdown; charset=utf-8", ".webmanifest": "application/manifest+json", ".svg": "image/svg+xml", ".png": "image/png", ".jpg": "image/jpeg", ".ico": "image/x-icon", ".xml": "application/xml", ".txt": "text/plain; charset=utf-8" };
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

// ── 假的 YouTube 播放器：時間照真實時間走，測試可以用 window.__yt 暫停、跳到指定秒數、觸發錯誤 ──
const FAKE_YT = `
window.YT = { Player: function (el, o) {
  window.__ytInit = o;
  let t = (o.playerVars && o.playerVars.start) || 0, st = -1, rate = 1, last = performance.now();
  const sync = () => { const n = performance.now(); if (st === 1) t += (n - last) / 1000 * rate; last = n; };
  Object.assign(this, {
    getCurrentTime: () => { sync(); return t; }, getPlayerState: () => st, getDuration: () => 0,
    playVideo: () => { sync(); const ch = st !== 1; st = 1; if (ch && o.events.onStateChange) o.events.onStateChange({ data: 1 }); },
    pauseVideo: () => { sync(); const ch = st !== 2; st = 2; if (ch && o.events.onStateChange) o.events.onStateChange({ data: 2 }); },
    seekTo: x => { sync(); t = x; }, loadVideoById: v => { sync(); window.__ytLastLoad = v; t = (v && v.startSeconds) || 0; st = 1; },
    setPlaybackRate: r => { sync(); rate = r; }, mute() {}, unMute() {},
    fireState: s => { sync(); st = s; o.events.onStateChange && o.events.onStateChange({ data: s }); },
    fireError: () => o.events.onError && o.events.onError({ data: 150 })
  });
  window.__yt = this;
  window.__ytReady = false;
  setTimeout(() => {
    o.events.onReady && o.events.onReady();
    window.__ytReady = true;
  }, 0);
} };
setTimeout(() => window.onYouTubeIframeAPIReady && window.onYouTubeIframeAPIReady(), 0);
`;

const browser = await chromium.launch({ channel: process.env.BROWSER_CHANNEL || undefined });
let failed = 0, passed = 0;
const queue = [];
function checkSync(name, fn) {
  try {
    fn();
    console.log(`  ✓ ${name}`); passed++;
  } catch (e) {
    console.log(`  ✗ ${name}\n    ${String(e.message).split("\n").join("\n    ")}`); failed++;
  }
}
function test(name, fn, ctxOpts = {}) {
  queue.push({ name, fn, ctxOpts });
}
async function runOne({ name, fn, ctxOpts }) {
  const ctx = await browser.newContext({ serviceWorkers: "block", ...ctxOpts });
  await ctx.route("**/*", route => {
    const u = route.request().url();
    if (u.startsWith(BASE)) return route.continue();
    if (u.includes("youtube.com/iframe_api")) return route.fulfill({ contentType: "text/javascript", body: FAKE_YT });
    return route.abort();
  });
  const page = await ctx.newPage(), errors = [];
  page.on("pageerror", e => errors.push(e.message));
  try {
    await fn(page, ctx);
    assert.deepEqual(errors, [], "頁面不應該有 JavaScript 錯誤");
    console.log(`  ✓ ${name}`); passed++;
  } catch (e) {
    console.log(`  ✗ ${name}\n    ${String(e.message).split("\n").join("\n    ")}`); failed++;
  } finally { await ctx.close(); }
}
// 等播放器（假的）準備好、歌詞排好
const openSong = async (page, url) => {
  await page.goto(BASE + url);
  await page.waitForFunction(() => window.__yt && window.__ytReady && document.querySelectorAll("#lines .ln").length > 0);
};
const press = (page, key) => page.evaluate(k => document.body.dispatchEvent(new KeyboardEvent("keydown", { key: k, bubbles: true })), key);

console.log("=== UI smoke tests ===");

await test("首頁（落地頁）：入口卡、新手須知重點、常見問題；沒有歌單", async page => {
  await page.goto(BASE);
  assert.equal(await page.locator("#songList, #shelf, #songIndex, #homeGuide").count(), 0, "首頁不應再有歌單、書架、曲目一覽、練習原則");
  const links = await page.evaluate(() => [...document.querySelectorAll("#homeLinks a.home-link")].map(a => a.getAttribute("href")));
  assert.deepEqual(links, ["songs/", "guide/", "venue/"], "入口卡應連到歌曲練習、新手須知、3D 場館");
  const total = await page.evaluate(() => window.ADO_SONGS.SONGS.length);
  assert.equal(await page.textContent("#homeLinkSongsN"), `${total} 首`);
  // 新手須知：3D 輪播 6 張切角通行證卡（5 條現場規定＋1 張行前注意事項），每張各有裝扮的像素 Ado；沒有「我記住了！」和完成進度
  assert.equal(await page.locator("#homeNotes .hnc-slide").count(), 6);
  assert.equal(await page.locator("#homeNotes .hnc-slide.is-warn").count(), 2);
  assert.equal(await page.locator("#homeNotes .hnc-slide .al-plush.ap-guide").count(), 6);
  assert.equal(await page.getAttribute("#homeNotes .hnc-slide:first-child h3 a", "href"), "guide/#rule-photo");
  assert.equal(await page.getAttribute("#homeNotes .hnc-slide[data-idx='0']", "data-pos"), "center");
  assert.equal(await page.locator("#homeNotesProg").count(), 0, "新手須知不應再有完成進度");
  // 輪播控制：下一張 → 上一張 → 再上一張環狀切到第 6 張（行前注意事項）
  await page.click('#homeNotes [data-hnc-dir="1"]');
  assert.equal(await page.getAttribute("#homeNotes .hnc-slide[data-idx='1']", "data-pos"), "center");
  await page.click('#homeNotes [data-hnc-dir="-1"]');
  assert.equal(await page.getAttribute("#homeNotes .hnc-slide[data-idx='0']", "data-pos"), "center");
  await page.click('#homeNotes [data-hnc-dir="-1"]');
  assert.equal(await page.getAttribute("#homeNotes .hnc-slide[data-idx='5']", "data-pos"), "center");
  // 行前注意事項每項前面一個勾選框：勾了記在這台裝置，跟新手須知頁的出發檢查清單共用（重新整理、換到新手須知頁都還在）
  assert.equal(await page.locator('#homeNotes .is-prep input[type="checkbox"][data-check]').count(), 8);
  await page.click('#homeNotes .is-prep li:first-child label');
  const firstCheck = await page.getAttribute('#homeNotes .is-prep li:first-child input', "data-check");
  assert.deepEqual(JSON.parse(await page.evaluate(() => localStorage.getItem("guide-check"))), { [firstCheck]: 1 });
  await page.reload();
  await page.click('#homeNotes [data-hnc-dir="-1"]');
  assert.equal(await page.isChecked('#homeNotes .is-prep li:first-child input'), true, "重新整理後應記得勾過哪項");
  // 全部勾完，門票蓋上「READY!」章
  assert.equal(await page.locator("#homeNotes .is-prep.is-ready").count(), 0);
  for (const label of await page.locator("#homeNotes .is-prep li:not(:first-child) label").all()) await label.click();
  assert.equal(await page.locator("#homeNotes .is-prep.is-ready").count(), 1, "八項都勾了應蓋上 READY 章");
  await page.goto(BASE + "guide/");
  assert.equal(await page.isChecked(`.guide-check input[data-check="${firstCheck}"]`), true, "首頁勾的項目在新手須知頁也應勾著");
  await page.evaluate(() => localStorage.removeItem("guide-check"));
  await page.goto(BASE);
  // 常見問題排成對話：每題一個問題泡泡（h3）＋一個回答泡泡；「沒找到答案？問問站長」打開意見回饋
  assert.equal(await page.locator("#faq h3.faq-q").count(), await page.locator("#faq .faq-a p").count());
  await page.click("#faq [data-feedback]");
  await page.waitForFunction(() => document.getElementById("reportDlg").open);
  assert.equal(await page.textContent("#reportH"), "意見回饋");
  await page.keyboard.press("Escape");
  // 規定卡整張都能點（不只標題）：先切到「不能帶望遠鏡」那張，再點說明文字也會到新手須知頁那一條
  await page.waitForFunction(() => !document.getElementById("reportDlg").open);
  await page.click('#homeNotes [data-hnc-to="1"]');
  await page.waitForFunction(() => document.querySelector('[data-rule="rule-binoculars"]')?.getAttribute("data-pos") === "center");
  await page.locator('[data-rule="rule-binoculars"]').scrollIntoViewIfNeeded();
  await page.waitForFunction(() => {
    const el = document.querySelector('[data-rule="rule-binoculars"] .hn-body');
    if (!el) return false;
    const r = el.getBoundingClientRect();
    return r.width > 0 && r.height > 0 && el.getAnimations().every(a => a.playState !== "running");
  });
  const bodyBox = await page.locator('[data-rule="rule-binoculars"] .hn-body').boundingBox();
  await page.mouse.click(bodyBox.x + bodyBox.width / 2, bodyBox.y + bodyBox.height / 2);
  await page.waitForURL(/\/guide\/#rule-binoculars$/);
  await page.goto(BASE);
  assert.ok(await page.locator("#faq .faq-item").count() >= 3, "首頁應保留常見問題");
  const navHrefs = await page.evaluate(() => [...document.querySelectorAll(".bar-nav a")].map(a => a.getAttribute("href")));
  assert.deepEqual(navHrefs, ["./", "songs/", "venue/", "guide/", "tour/utattemita-2027/"]);
  await page.click('#homeLinks a[href="songs/"]');
  await page.waitForURL("**/songs/");
  assert.equal(await page.getAttribute('.bar-nav a[data-nav="songs"]', "aria-current"), "page");
});

await test("全站波形：頂欄底線、頁尾、輪播點、場館頁碼會反應；播放時跟拍、暫停停住；頁面不橫向溢出", async page => {
  const maskOf = (sel, pseudo) => page.evaluate(([q, ps]) => {
    const c = getComputedStyle(document.querySelector(q), ps);
    return c.maskImage || c.webkitMaskImage || "";
  }, [sel, pseudo]);
  for (const u of ["", "songs/", "tour/utattemita-2027/", "guide/", "venue/"]) {
    await page.goto(BASE + u);
    await page.waitForSelector(".bar-nav .seg-ind.is-line", { state: "attached" });
    // 波峰會從上一頁的位置滑過來：等它停在目前這頁底下
    await page.waitForFunction(() => {
      const cv = document.querySelector(".bar-nav canvas.seg-ind"), g = cv && cv.width && cv.getContext("2d");
      if (!g) return null;
      const d = g.getImageData(0, 0, cv.width, cv.height).data;
      let sum = 0, n = 0;
      for (let i = 3; i < d.length; i += 4) if (d[i]) { sum += (i >> 2) % cv.width; n++; }
      const a = document.querySelector('.bar-nav-link[aria-current="page"]');
      return n > 20 && Math.abs(sum / n / cv.width * cv.clientWidth - (a.offsetLeft + a.offsetWidth / 2)) < 8;
    }, null, { timeout: 5000 });
    assert.equal(await page.evaluate(() => getComputedStyle(document.querySelector('.bar-nav-link[aria-current="page"]')).backgroundColor), "rgba(0, 0, 0, 0)", `/${u} 目前這頁不墊底色`);
    assert.ok(await page.evaluate(() => document.querySelector(".site-foot").classList.contains("wv-pre")), `/${u} 頁尾波形捲到前應先壓平`);
    await page.evaluate(() => scrollTo({ top: 1e6, behavior: "instant" }));
    await page.waitForSelector(".site-foot.wv-in");
    assert.ok(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth), `/${u} 不應橫向溢出`);
  }
  // 換場館：頁碼下的波形跳一下（目前在 venue/）
  await page.evaluate(() => scrollTo({ top: 0, behavior: "instant" }));
  await page.click("#vhNext");
  assert.ok(await page.evaluate(() => document.getElementById("vhCount").classList.contains("is-kick")));
  // 首頁輪播：選中的那一點是波形，其他不是
  await page.goto(BASE);
  assert.match(await maskOf('.hnc-dot[aria-selected="true"]', "::after"), /svg/);
  assert.equal(await maskOf('.hnc-dot[aria-selected="false"]', "::after"), "none");
  // 歌曲頁：播放時每拍更新 --ph，暫停後回到靜態
  await openSong(page, "song/show/");
  await page.evaluate(() => window.__yt.playVideo());
  await page.waitForSelector(".cue h2.is-beat", { state: "attached" });
  const ph = () => page.evaluate(() => document.querySelector(".cue h2").style.getPropertyValue("--ph"));
  const p0 = await ph();
  await page.waitForFunction(v => document.querySelector(".cue h2").style.getPropertyValue("--ph") !== v, p0);
  await page.evaluate(() => window.__yt.pauseVideo());
  await page.waitForSelector(".cue h2:not(.is-beat)", { state: "attached" });
}, { viewport: { width: 1280, height: 800 } });

await test("全站波形：減少動態效果時只留靜態波形", async page => {
  await page.goto(BASE);
  assert.equal(await page.locator(".wv-pre").count(), 0);
  assert.equal(await page.evaluate(() => getComputedStyle(document.querySelector('.hnc-dot[aria-selected="true"]'), "::after").animationName), "none");
  await openSong(page, "song/show/");
  await page.evaluate(() => window.__yt.playVideo());
  await page.waitForTimeout(300);
  assert.equal(await page.locator(".cue h2.is-beat").count(), 0);
}, { viewport: { width: 1280, height: 800 }, reducedMotion: "reduce" });

await test("波形貫通：換頁從上一頁位置滑過來、滑過歌曲染成手燈色、試聽中的歌有波形、清單全勾展開一次", async (page, ctx) => {
  await routeApple(ctx);
  // 換頁接續：記下的位置會被下一頁接手，不重新升起，最後停在目前這頁底下
  await page.goto(BASE + "guide/");
  await page.waitForSelector(".bar-nav canvas.seg-ind", { state: "attached" });
  await page.goto(BASE + "songs/");
  await page.waitForSelector(".bar-nav canvas.seg-ind.is-carried", { state: "attached" });
  assert.equal(await page.evaluate(() => sessionStorage.getItem("ado-wave")), null, "接手後應清掉記號");
  // 滑過歌曲格：染成那首的手燈色；移開就退回
  const waveC = () => page.evaluate(() => document.querySelector(".bar-nav canvas").style.getPropertyValue("--wave-c"));
  await page.waitForFunction(() => !document.querySelector(".bar-nav canvas").style.getPropertyValue("--wave-c"));
  const tile = page.locator('#songList .tile[style*="--glow"]:has(> .pv-btn)').first();
  const glow = await tile.evaluate(el => el.style.getPropertyValue("--glow").trim());
  await tile.scrollIntoViewIfNeeded();
  await tile.hover();
  await page.waitForFunction(g => document.querySelector(".bar-nav canvas").style.getPropertyValue("--wave-c").includes(g), glow);
  await page.locator(".pv-btn", { has: page.locator("svg") }).and(tile.locator("> .pv-btn")).click();
  await page.waitForSelector("#pvBar.is-playing");
  await page.mouse.move(2, 400);
  const rgb = await tile.evaluate(el => getComputedStyle(el).getPropertyValue("--glow").trim());
  assert.ok((await waveC()).includes(rgb), "試聽中應維持那首的手燈色");
  const coverH = await tile.evaluate(el => getComputedStyle(el.querySelector(".cover"), "::after").height);
  assert.equal(coverH, "12px", "試聽中的封面底邊應隆起成波形");
  await page.click("#pvBar .pv-stop");
  await page.waitForFunction(() => !document.querySelector(".bar-nav canvas").style.getPropertyValue("--wave-c"));
  // 出發清單：勾到最後一項才展開，結束後移除
  await page.goto(BASE + "guide/");
  const boxes = page.locator('[data-check-key="guide-check"] input[data-check]');
  const n = await boxes.count();
  for (let i = 0; i < n; i++) {
    assert.equal(await page.locator(".wv-burst").count(), 0, "還沒全勾不應慶祝");
    await boxes.nth(i).evaluate(el => el.click());
  }
  assert.equal(await page.locator(".wv-burst").count(), 1);
  await page.waitForSelector(".wv-burst", { state: "detached" });
}, { viewport: { width: 1280, height: 800 } });

await test("舊網址：首頁的 #songs、#list= 轉到歌曲練習頁", async page => {
  await page.goto(BASE + "#list=usseewa,show");
  await page.waitForFunction(() => location.pathname === "/songs/" && location.hash === "#list=usseewa,show" && !document.getElementById("setlistBar").hidden);
  assert.equal(await page.locator("#songList li.tile:not([hidden])").count(), 2);
  await page.goto(BASE + "en/#songs");
  await page.waitForFunction(() => location.pathname === "/en/songs/" && !location.hash);
  // 首頁直接開歌（#id）照舊在首頁開
  await page.goto(BASE + "#usseewa");
  await page.waitForFunction(() => location.pathname === "/" && !document.getElementById("song").hidden);
});

await test("歌曲練習頁主視覺：推薦練習紙張輪播（換歌、鍵盤、小縮圖、開始練習）", async page => {
  await page.goto(BASE + "songs/");
  await page.waitForFunction(() => document.querySelectorAll("#shelf a[data-id]").length === 9);
  const ids = await page.evaluate(() => [...document.querySelectorAll("#shelf a[data-id]")].map(a => a.dataset.id));
  const ja = await page.evaluate(ids => ids.map(id => window.ADO_SONGS.SONGS.find(s => s.id === id).ja), ids);
  assert.equal(await page.textContent("#paperTitle"), ja[0]);
  assert.equal(await page.getAttribute("#shelf li:first-child a", "aria-current"), "true");
  assert.equal(await page.getAttribute("#paperGo", "href"), `song/${ids[0]}/`);
  // 先暫停自動輪播，後面的步驟才不會被它換掉
  await page.click("#paperPlay");
  assert.equal(await page.getAttribute("#paperPlay", "aria-label"), "繼續輪播");
  await page.click("#paperNext");
  assert.equal(await page.textContent("#paperTitle"), ja[1]);
  assert.equal(await page.getAttribute("#shelf li:nth-child(2) a", "aria-current"), "true", "小進度條應標出第 2 首");
  assert.equal(await page.getAttribute("#shelf li:nth-child(2) a", "aria-current"), "true");
  assert.equal(await page.locator('#shelf a[aria-current="true"]').count(), 1);
  await page.click("#paperPrev");
  await page.click("#paperPrev");
  assert.equal(await page.textContent("#paperTitle"), ja[8], "第一首往前是最後一首");
  // 鍵盤：舞台上左右鍵換歌，Enter 打開正中間那首
  await page.focus("#paperStage");
  await page.keyboard.press("ArrowRight");
  await page.keyboard.press("ArrowRight");
  assert.equal(await page.textContent("#paperTitle"), ja[1]);
  await page.keyboard.press("Enter");
  await page.waitForFunction(id => location.hash === "#" + id && !document.getElementById("song").hidden, ids[1]);
  await page.evaluate(() => { location.hash = ""; });
  await page.waitForFunction(() => !document.getElementById("home").hidden);
  // 小縮圖：聚焦時把那首轉到正中間；「開始練習」打開那首
  await page.focus("#shelf li:nth-child(5) a");
  assert.equal(await page.textContent("#paperTitle"), ja[4]);
  assert.equal(await page.getAttribute("#paperGo", "data-id"), ids[4]);
  await page.click("#paperGo");
  await page.waitForFunction(id => location.hash === "#" + id && !document.getElementById("song").hidden, ids[4]);
});

await test("歌曲練習頁主視覺：從還沒練過的開始、練過幾首、應援小抄、看全部歌曲", async page => {
  // 先記成練過推薦的前兩首（跟歌曲頁「已練幾次」同一個紀錄）
  await page.addInitScript(() => {
    if (sessionStorage.getItem("seeded")) return;
    sessionStorage.setItem("seeded", "1");
    localStorage.setItem("practice-count", JSON.stringify({ odo: 2, show: 1 }));
  });
  await page.goto(BASE + "songs/", { waitUntil: "domcontentloaded" });
  await page.waitForFunction(() => document.getElementById("paperProgT").textContent !== "");
  const ids = await page.evaluate(() => [...document.querySelectorAll("#shelf a[data-id]")].map(a => a.dataset.id));
  assert.deepEqual(ids.slice(0, 2), ["odo", "show"], "推薦練習前兩首應是踊、唱");
  assert.equal(await page.getAttribute("#shelf li:nth-child(3) a", "aria-current"), "true", "應從第一首還沒練過的開始");
  await page.click("#paperPlay");
  assert.equal(await page.textContent("#paperProgT"), "練過 2／9 首");
  assert.equal(await page.locator("#shelf .sh-pick.is-played").count(), 2);
  assert.match(await page.textContent("#paperMeta"), /還沒練過/);
  // 應援小抄：動作和手燈色、一句重點
  assert.ok(await page.locator("#paperActs svg").count() > 0, "應列出應援動作圖示");
  assert.ok((await page.textContent("#paperActs")).length > 0, "動作圖示要有給螢幕閱讀器的文字");
  assert.ok((await page.textContent("#paperTip")).length > 0, "應有一句應援重點");
  await page.click("#paperPrev");
  await page.click("#paperPrev");
  assert.match(await page.textContent("#paperMeta"), /已練 2 次/);
  assert.ok((await page.textContent("#paperBigTrack")).includes("踊"), "背景大字應換成正中間那首");
  // 「看全部 N 首」：切到「全部」再捲到下面的全部歌曲，數字對得上；網址不多 #
  const before = await page.evaluate(() => location.href);
  const allText = await page.textContent("#paperAll");
  await page.click("#paperAll");
  await page.waitForFunction(() => document.getElementById("songs").getBoundingClientRect().top < 200);
  assert.equal(await page.evaluate(() => location.href), before);
  assert.equal(await page.getAttribute('#songs [data-f="all"]', "aria-pressed"), "true", "應切到「全部」");
  assert.equal((await page.textContent("#songCount")).match(/\d+/)[0], allText.match(/\d+/)[0], "清單數字應跟連結一樣");
  // 捲到清單中間：搜尋＋篩選黏在頂欄下面；黏住時換篩選，捲回清單開頭
  await page.evaluate(() => { const l = document.querySelector("#songList li:nth-child(10)"); scrollTo(0, l.getBoundingClientRect().top + scrollY - 300); });
  await page.waitForFunction(() => document.getElementById("listBar").classList.contains("is-stuck"));
  await page.click('#listBar [data-f="original"]');
  await page.waitForFunction(() => !document.getElementById("listBar").classList.contains("is-stuck"));
  assert.ok(await page.evaluate(() => document.querySelector("#songs .sec-head").getBoundingClientRect().top > 0), "換篩選後應看得到清單標題");
});

await test("歌曲練習頁（songs/）：歌單、搜尋、篩選", async page => {
  await page.goto(BASE + "songs/");
  assert.equal(await page.getAttribute('[data-f="original"]', "aria-pressed"), "true");
  const origCount = await page.evaluate(() => window.ADO_SONGS.SONGS.filter(s => !s.cover && !s.collab).length);
  assert.equal(await page.textContent("#songCount"), `${origCount} 首`);
  assert.equal(await page.isVisible('#songList li.tile:not([hidden]) a[data-id="usseewa"]'), true);
  assert.equal(await page.locator('#songList a[data-id="binks"]').count(), 1, "binks 應出現在原創曲列表");
  const nonOrigInInit = await page.evaluate(() =>
    [...document.querySelectorAll('#songList a[data-id]')].map(a => a.dataset.id).filter(id => {
      const s = window.ADO_SONGS.SONGS.find(x => x.id === id);
      return !s || s.cover || s.collab;
    })
  );
  assert.deepEqual(nonOrigInInit, [], "預設原創曲列表不應出現翻唱或合作曲");
  assert.equal(await page.locator("#shelf li").count(), 9);
  assert.match(await page.textContent("#shelf li:first-child .card-ja"), /踊/);

  await page.click('[data-f="collab"]');
  const collabCount = await page.evaluate(() => window.ADO_SONGS.SONGS.filter(s => s.collab).length);
  assert.equal(await page.textContent("#songCount"), `${collabCount} 首符合`);
  for (const id of ["sayonara", "sakura", "dnd"]) {
    assert.equal(await page.locator(`#songList a[data-id="${id}"]`).count(), 1, `合作曲篩選應包含 ${id}`);
  }

  await page.click('[data-f="cover"]');
  const coverCount = await page.evaluate(() => window.ADO_SONGS.SONGS.filter(s => s.cover).length);
  assert.equal(await page.textContent("#songCount"), `${coverCount} 首符合`);
  assert.equal(await page.locator("#songList li.tile").count(), coverCount);
  for (const id of ["soldiergame", "fairytale", "unravel"]) {
    assert.equal(await page.locator(`#songList a[data-id="${id}"]`).count(), 1, `翻唱篩選應包含 ${id}`);
  }
  assert.equal(await page.locator('#songList a[data-id="binks"]').count(), 0, "binks 不應出現在翻唱列表");

  await page.click('[data-f="live"]');
  assert.equal(await page.isVisible("#liveSubFilter"), true);

  await page.click('[data-f="frequent"]');
  assert.equal(await page.textContent("#songCount"), "16 首符合");
  assert.equal(await page.isVisible("#freqSubFilter"), true);
  await page.click('[data-freq-sub="2"]');
  assert.equal(await page.textContent("#songCount"), "4 首符合");

  await page.click('[data-f="original"]');
  await page.fill("#listQ", "unravel");
  assert.equal(await page.isVisible("#emptyShowAllBtn"), true, "原創曲搜翻唱曲應出現跨分類顯示按鈕");
  await page.click("#emptyShowAllBtn");
  assert.equal(await page.getAttribute('[data-f="all"]', "aria-pressed"), "true");
  assert.equal(await page.isVisible('#songList li.tile:not([hidden]) a[data-id="unravel"]'), true);

  await page.click('[data-f="original"]');
  await page.fill("#listQ", "a");
  assert.equal(await page.isVisible("#listSearchHint"), true, "有結果但其他分類也有符合時應顯示提醒");
  await page.click("#listSearchHint [data-switch-all]");
  assert.equal(await page.getAttribute('[data-f="all"]', "aria-pressed"), "true");
  await page.click("#listQClear");
  assert.equal(await page.inputValue("#listQ"), "");
  assert.equal(await page.isVisible("#listQClear"), false);
  assert.equal(await page.isVisible("#listSearchHint"), false);

  await page.click('[data-f="all"]');
  const allCount = await page.evaluate(() => window.ADO_SONGS.SONGS.length);
  assert.equal(await page.textContent("#songCount"), `${allCount} 首`);
  assert.equal(await page.locator("#songList li.tile").count(), allCount);
  await page.fill("#listQ", "usseewa");
  assert.equal(await page.locator("#songList li.tile:not([hidden])").count(), 1);
  assert.match(await page.textContent("#songList li.tile:not([hidden]) .ja"), /うっせぇわ/);
  await page.fill("#listQ", "完全找不到的字");
  assert.equal(await page.isVisible("#songEmpty"), true);
  await page.fill("#listQ", "");

  const titleCheck = await page.evaluate(() => {
    const byId = id => window.ADO_SONGS.SONGS.find(s => s.id === id);
    return {
      eaasou: byId("eaasou"),
      renaesaiban: byId("renaesaiban"),
      lagata: byId("lagata"),
      binks: byId("binks")
    };
  });
  for (const id of ["eaasou", "renaesaiban", "lagata"]) {
    assert.equal(titleCheck[id].zh, titleCheck[id].ja, `${id} 無官方譯名時 zh 應維持原名`);
    assert.equal(titleCheck[id].en, titleCheck[id].ja, `${id} 無官方譯名時 en 應維持原名`);
  }
  assert.notEqual(titleCheck.binks.zh, titleCheck.binks.ja, "binks 應保留官方中文譯名");
  assert.notEqual(titleCheck.binks.en, titleCheck.binks.ja, "binks 應保留官方英文譯名");
});

await test("主視覺快速搜尋（#q）、頂欄搜尋鈕與快捷鍵 /", async page => {
  await page.goto(BASE);
  await page.waitForFunction(() => document.querySelectorAll("#glass .glass-card").length > 0);
  assert.equal(await page.isVisible("#barSearchBtn"), false, "首頁頂端有大搜尋框時不應顯示頂欄搜尋鈕");

  // 停在預設「原創曲」，在主視覺 #q 仍可即時搜尋全部歌曲（含翻唱曲）
  await page.fill("#q", "unravel");
  await page.waitForFunction(() => !document.getElementById("heroSuggest").hidden);
  assert.equal(await page.locator('#heroSuggestList a[data-id="unravel"]').count(), 1);
  assert.equal(await page.locator('#heroSuggestList a[data-id="unravel"] .qs-cat.is-cover').count(), 1);
  assert.equal(await page.isVisible("#qClear"), true);

  // 鍵盤 ArrowDown + Enter 直接開啟該歌曲頁並關閉建議選單
  await page.focus("#q");
  await page.keyboard.press("ArrowDown");
  assert.equal(await page.getAttribute('#heroSuggestList .qs-item:first-child', "aria-selected"), "true");
  await page.keyboard.press("Enter");
  await page.waitForFunction(() => !document.getElementById("song").hidden && location.hash === "#unravel");
  assert.equal(await page.isVisible("#heroSuggest"), false);

  // 回首頁，`/` 在頂端聚焦 #q；捲到常見問題 → 顯示頂欄搜尋鈕，點了回到最上面聚焦 #q
  await page.evaluate(() => { location.hash = ""; });
  await page.waitForFunction(() => !document.getElementById("home").hidden && document.getElementById("song").hidden);
  await page.evaluate(() => { document.activeElement?.blur(); window.scrollTo(0, 0); window.dispatchEvent(new Event("scroll")); });
  await page.waitForFunction(() => document.getElementById("barSearchBtn").hidden);
  await page.keyboard.press("/");
  assert.equal(await page.evaluate(() => document.activeElement?.id), "q");
  await page.evaluate(() => document.activeElement?.blur());
  await page.evaluate(() => { document.getElementById("faq").scrollIntoView({ block: "start" }); });
  await page.waitForFunction(() => !document.getElementById("barSearchBtn").hidden);
  await page.click("#barSearchBtn");
  assert.equal(await page.evaluate(() => document.activeElement?.id), "q");
  // 等平滑捲回最上面再操作搜尋欄，不然捲動途中會點到頂欄或輪播
  await page.waitForFunction(() => scrollY === 0);

  // 搜尋後直接按 Enter（未選項目）→ 帶著字到歌曲練習頁，填入 #listQ 並自動切換「全部」
  await page.fill("#q", "unravel");
  await page.waitForFunction(() => !document.getElementById("heroSuggest").hidden);
  assert.match(await page.textContent("#qsMoreBtn"), /到歌曲練習/);
  await page.click("#qClear");
  assert.equal(await page.inputValue("#q"), "");
  assert.equal(await page.isVisible("#qClear"), false);
  await page.fill("#q", "unravel");
  await page.focus("#q");
  await page.keyboard.press("Enter");
  await page.waitForURL("**/songs/");
  await page.waitForFunction(() =>
    document.getElementById("listQ").value === "unravel" &&
    document.querySelector('[data-f="all"]')?.getAttribute("aria-pressed") === "true"
  );
  assert.equal(await page.isVisible('#songList li.tile:not([hidden]) a[data-id="unravel"]'), true);
  assert.equal(await page.evaluate(() => location.search), "", "網址應拿掉 ?q");
  await page.click("#listQClear");

  // 歌曲練習頁：`/` 聚焦 #listQ；捲到下面 → 頂欄搜尋鈕帶回歌單搜尋
  await page.evaluate(() => { document.activeElement?.blur(); window.scrollTo(0, 0); });
  await page.keyboard.press("/");
  assert.equal(await page.evaluate(() => document.activeElement?.id), "listQ");
  await page.evaluate(() => document.activeElement?.blur());
  // 電腦版歌單搜尋框整面音樂牆都黏在頂欄下面；手機只黏篩選列，捲進牆中間搜尋框就看不到了
  await page.setViewportSize({ width: 390, height: 844 });
  await page.evaluate(() => { document.querySelectorAll("#songList li.tile")[30].scrollIntoView({ block: "center" }); });
  await page.waitForFunction(() => !document.getElementById("barSearchBtn").hidden);
  await page.click("#barSearchBtn");
  assert.equal(await page.evaluate(() => document.activeElement?.id), "listQ");
});

await test("歌曲練習頁點歌進歌曲頁，返回歌單", async page => {
  await page.goto(BASE + "songs/");
  // 首頁預設「原創曲＋推出順序」：點第一首うっせぇわ，下一首應為第二首原創曲（レディメイド），不應跳到翻唱曲
  const [firstOrig, secondOrig] = await page.evaluate(() => [...document.querySelectorAll("#songList a[data-id]")].slice(0, 2).map(a => a.dataset.id));
  await page.click(`#songList a[data-id="${firstOrig}"]`);
  await page.waitForFunction(id => location.hash === "#" + id && !document.getElementById("song").hidden, firstOrig);
  assert.match(await page.textContent("#sTitle"), /うっせぇわ/);
  await page.waitForFunction(() => document.querySelectorAll("#lines .ln").length > 10);
  assert.equal(await page.getAttribute("#nextSong", "href"), `/songs/#${secondOrig}`, "下一首應照目前清單排序接第二首（留在 songs/）");
  await page.click(".songbar a.ib");
  await page.waitForFunction(() => !document.getElementById("home").hidden && location.pathname === "/songs/");

  // 切換成「動作多的在前」＋「常唱精選」，下一首必須照當前篩選與排序走
  await page.click('[data-f="frequent"]');
  const [freq1, freq2] = await page.evaluate(() => [...document.querySelectorAll("#songList a[data-id]")].slice(0, 2).map(a => a.dataset.id));
  await page.click(`#songList a[data-id="${freq1}"]`);
  await page.waitForFunction(id => location.hash === "#" + id && !document.getElementById("song").hidden, freq1);
  assert.equal(await page.getAttribute("#nextSong", "href"), `/songs/#${freq2}`, "常唱精選下一首應照精選順序走");
  await page.click(".songbar a.ib");
  await page.waitForFunction(() => !document.getElementById("home").hidden);

  await page.click('[data-f="cover"]');
  await page.click("#sortBtn");
  const [cov1, cov2] = await page.evaluate(() => [...document.querySelectorAll("#songList a[data-id]")].slice(0, 2).map(a => a.dataset.id));
  await page.click(`#songList a[data-id="${cov1}"]`);
  await page.waitForFunction(id => location.hash === "#" + id && !document.getElementById("song").hidden, cov1);
  assert.equal(await page.getAttribute("#nextSong", "href"), `/songs/#${cov2}`, "翻唱＋動作多的在前排序，下一首應接清單第二首");
});

await test("歌曲獨立頁：語言連結指向同一首", async page => {
  await openSong(page, "song/show/");
  assert.equal(await page.getAttribute('#langPop [data-lang-link="en"]', "href"), "en/song/show/");
  assert.equal(new URL(await page.$eval('#langPop [data-lang-link="ja"]', a => a.href)).pathname, "/jp/song/show/");
});

await test("歌曲獨立頁：上一首、下一首不重新載入，網址換成那首的頁面", async page => {
  await openSong(page, "en/song/show/");
  const title0 = await page.evaluate(() => { window.__sameDoc = true; return document.title; });
  const next = await page.getAttribute("#nextSong", "href");
  assert.match(next, /^song\/[^/]+\/$/);
  const id = next.split("/")[1];
  await page.click("#nextSong");
  await page.waitForFunction(([i, t]) => location.pathname === `/en/song/${i}/` && document.title !== t, [id, title0]);
  assert.equal(await page.evaluate(() => window.__sameDoc), true, "不應該整頁重新載入");
  await page.goBack();
  await page.waitForFunction(t => location.pathname === "/en/song/show/" && document.title === t, title0);
  assert.equal(await page.evaluate(() => window.__sameDoc), true);
});

// 現場版歌詞只在打開那首時從 lyrics-live/<id>.json 載入，首頁不載整包 song-lyrics-live.js
await test("現場版：Live 用現場版歌詞、MV 用 MV 版歌詞", async page => {
  const reqs = [];
  page.on("request", r => reqs.push(new URL(r.url()).pathname));
  await openSong(page, "song/show/");
  assert.ok(!reqs.some(p => p.endsWith("song-lyrics-live.js")), "不應該載入整包 song-lyrics-live.js");
  assert.ok(reqs.includes("/lyrics-live/show.json"), "打開有現場版的歌，要先載它的現場版歌詞");
  const live = JSON.parse(fs.readFileSync(path.join(dir, "lyrics-live/show.json"), "utf8"));
  const mv = JSON.parse(fs.readFileSync(path.join(dir, "lyrics/show.json"), "utf8"));
  // 點第 6 句，假播放器跳到的時間就是那份歌詞的時間：MV 版和現場版的同一句時間不同
  const i = 5, tMv = mv.lyrics[i].time, tLive = live.lyrics[i].time;
  assert.ok(Math.abs(tLive - tMv) > 2, "測試前提：〈唱〉第 6 句的現場版和 MV 版時間要差得夠遠");
  const seekTo = async () => { await page.locator("#lines .ln").nth(i).click(); return page.evaluate(() => { window.__yt.pauseVideo(); return window.__yt.getCurrentTime(); }); };
  // 預設有現場版就先播現場版
  assert.equal(await page.getAttribute('[data-video-source="live"]', "aria-pressed"), "true");
  const t0 = await seekTo();
  assert.ok(Math.abs(t0 - tLive) < 1, `Live 要用現場版歌詞的時間（第 6 句應在 ${tLive} 秒，實際跳到 ${t0.toFixed(2)} 秒）`);
  await page.evaluate(() => { window.__prevLn = document.querySelector("#lines .ln"); });
  await page.click('[data-video-source="mv"]');
  assert.equal(await page.getAttribute('[data-video-source="mv"]', "aria-pressed"), "true");
  await page.waitForFunction(() => document.querySelector("#lines .ln") && document.querySelector("#lines .ln") !== window.__prevLn);
  const t1 = await seekTo();
  assert.ok(Math.abs(t1 - tMv) < 1, `切到 MV 要用 MV 版歌詞的時間（第 6 句應在 ${tMv} 秒，實際跳到 ${t1.toFixed(2)} 秒）`);
});

await test("分享目前時間：連到正在播的那首歌的頁面", async page => {
  await openSong(page, "song/show/#usseewa");
  await page.evaluate(() => {
    window.__copied = null;
    Object.defineProperty(navigator, "clipboard", { value: { writeText: async t => { window.__copied = t; } } });
    window.__yt.pauseVideo(); window.__yt.seekTo(42.5);
  });
  await page.click("#dockMore");
  await page.click("#shareBtn");
  await page.waitForFunction(() => window.__copied);
  assert.equal(await page.evaluate(() => window.__copied), BASE + "song/usseewa/#usseewa@42");
});

await test("練習工具列：速度、選單（電腦浮出）", async page => {
  await openSong(page, "#usseewa");
  // 電腦版工具列：浮在畫面下方正中間，離底部 24px
  const dk = await page.evaluate(() => { const r = document.getElementById("dock").getBoundingClientRect(); return [Math.round(r.left + r.width / 2), Math.round(innerHeight - r.bottom), innerWidth]; });
  assert.ok(Math.abs(dk[0] - dk[2] / 2) <= 1 && dk[1] === 24, `工具列要置中、離底部 24px：${dk}`);
  // 歌詞區跟左欄一樣高
  const hs = await page.evaluate(() => [document.querySelector(".left").getBoundingClientRect().height, document.querySelector(".lyrics").getBoundingClientRect().height].map(Math.round));
  assert.ok(Math.abs(hs[0] - hs[1]) <= 1, `歌詞區要跟左欄同高：${hs}`);
  // 速度是下拉選單，選了就收起來
  await page.click("#rateBtn");
  await page.waitForFunction(() => document.getElementById("rateDlg").open);
  await page.click('#rateDlg [data-rate="0.75"]');
  await page.waitForFunction(() => !document.getElementById("rateDlg").open);
  assert.equal((await page.textContent("#rateBtnVal")).trim(), "0.75×");
  assert.equal(await page.evaluate(() => localStorage.getItem("mv-rate")), "0.75");
  await page.click("#dispBtn");
  await page.waitForFunction(() => document.getElementById("dispDlg").open);
  assert.equal(await page.evaluate(() => document.getElementById("dispDlg").classList.contains("as-sheet")), false, "電腦版是浮出的選單");
  await page.click('#dispDlg [data-opt="karaoke"]');
  assert.equal(await page.evaluate(() => document.getElementById("lines").classList.contains("karaoke")), true);
  assert.equal(await page.evaluate(() => document.getElementById("dispDlg").open), true, "切開關不會把選單關掉");
  await page.mouse.click(5, 300);
  await page.waitForFunction(() => !document.getElementById("dispDlg").open);
  await page.click("#dockMore");
  const r = await page.evaluate(() => { const b = document.querySelector("#moreDlg .sheet-panel").getBoundingClientRect(); return [b.left, b.right, b.top, b.bottom, innerWidth, innerHeight]; });
  assert.ok(r[0] >= 0 && r[1] <= r[4] && r[2] >= 0 && r[3] <= r[5], `「更多」選單要在畫面內：${r.join(",")}`);
  await page.keyboard.press("Escape");
  await page.waitForFunction(() => !document.getElementById("moreDlg").open);
});

await test("練習工具列：手機是右下角的 4 顆圓鈕直排（播放／重複／沉浸／設定），選單從下面拉出", async page => {
  await openSong(page, "#usseewa");
  const dock = await page.evaluate(() => { const r = document.getElementById("dock").getBoundingClientRect(); return { bottom: Math.round(r.bottom), right: Math.round(r.right), w: Math.round(r.width), h: Math.round(r.height), vw: innerWidth, vh: innerHeight, pos: getComputedStyle(document.getElementById("dock")).position }; });
  assert.equal(dock.pos, "fixed");
  assert.ok(dock.vh - dock.bottom <= 40 && dock.vw - dock.right <= 24, `工具列要靠在畫面右下角：${JSON.stringify(dock)}`);
  assert.ok(dock.h > dock.w * 3, `工具列要直排：${JSON.stringify(dock)}`);
  assert.equal(await page.isVisible("#toolLoop"), true, "手機的重複這句在右側圓鈕直排");
  assert.equal(await page.isVisible("#tool-immersive"), true, "手機的沉浸導覽在右側圓鈕直排");
  assert.equal(await page.isVisible("#toolPipBtn"), false, "手機右側圓鈕精簡：小窗收進設定工作表");
  await page.click("#dockMore");
  await page.waitForFunction(() => document.getElementById("moreDlg").open);
  assert.equal(await page.evaluate(() => document.getElementById("moreDlg").classList.contains("as-sheet")), true);
  assert.equal(await page.isVisible("#toolPipMenuBtn"), true, "設定工作表應顯示歌詞小窗");
  await page.click('#moreDlg [data-rate="0.75"]');
  assert.equal((await page.textContent("#rateBtnVal")).trim(), "0.75×");
  await page.mouse.click(180, 40);
  await page.waitForFunction(() => !document.getElementById("moreDlg").open);
}, { viewport: { width: 390, height: 844 }, isMobile: true, hasTouch: true });

await test("隨機播放：下一首照洗過的順序，上一首回到剛剛那首，輪完才重複", async page => {
  await openSong(page, "#usseewa");
  const orderedNext = await page.getAttribute("#nextSong", "href");
  await page.click("#dockMore");
  await page.click("#tool-shuffle");
  assert.equal(await page.getAttribute("#tool-shuffle", "aria-pressed"), "true");
  assert.equal(await page.evaluate(() => document.getElementById("nextSong").classList.contains("is-shuffle")), true);
  assert.equal(await page.getAttribute("#prevSong", "href"), null, "剛開隨機播放，還沒有上一首");
  const total = await page.evaluate(() => window.ADO_SONGS.SONGS.length), seen = new Set(["usseewa"]);
  let first = null;
  for (let i = 1; i < total; i++) {
    const next = (await page.getAttribute("#nextSong", "href")).replace(/^#/, "");
    assert.ok(!seen.has(next), `第 ${i} 首重複了：${next}`);
    seen.add(next);
    if (i === 1) first = next;
    await page.evaluate(id => { location.hash = id; }, next);
    // 換頁有過場動畫：等到這首的上一首、下一首都算好了才往下
    await page.waitForFunction(id => location.hash === "#" + id && document.getElementById("nextSong").getAttribute("href") !== "#" + id && document.title.startsWith(window.ADO_SONGS.SONGS.find(x => x.id === id).ja), next);
    if (i === 1) {
      assert.equal(await page.getAttribute("#prevSong", "href"), "#usseewa", "上一首回到剛剛那首");
    }
  }
  assert.equal(seen.size, total, "每首都輪到一次");
  assert.notEqual(first, null);
  // 關掉隨機播放：恢復照排序
  await page.evaluate(() => { location.hash = "usseewa"; });
  await page.waitForFunction(() => location.hash === "#usseewa");
  await page.click("#dockMore");
  await page.click("#tool-shuffle");
  assert.equal(await page.getAttribute("#nextSong", "href"), orderedNext);
});

await test("首頁主視覺：撐滿一個畫面、「練這首」打開正中間那首", async page => {
  await page.goto(BASE);
  await page.waitForFunction(() => document.querySelectorAll("#glass .glass-card").length === 10);
  const fit = await page.evaluate(() => { const r = document.querySelector(".hero").getBoundingClientRect(); return Math.abs(r.bottom - innerHeight); });
  assert.ok(fit <= 2, `主視覺底部應貼齊畫面底部，差 ${fit}px`);
  const id = await page.getAttribute("#glassGo", "data-id");
  await page.click("#glassGo");
  await page.waitForFunction(() => !document.getElementById("song").hidden);
  assert.equal(await page.evaluate(() => location.hash.slice(1)), id, "應打開按鈕上那首");
});

await test("加入主畫面提示：主視覺搜尋欄還在畫面上時不出來，捲過去才出來", async page => {
  await page.clock.install();
  await page.goto(BASE);
  await page.clock.fastForward(3000);
  assert.equal(await page.isVisible("#pwaToast"), false, "提示不應蓋住主視覺的搜尋欄");
  await page.clock.resume();
  await page.evaluate(() => scrollTo(0, document.querySelector(".hero").getBoundingClientRect().bottom + scrollY));
  await page.waitForFunction(() => document.getElementById("pwaToast").classList.contains("show"));
});

await test("影片錯誤訊息：換歌後收掉", async page => {
  await openSong(page, "#usseewa");
  await page.evaluate(() => window.__yt.fireError());
  assert.equal(await page.isVisible("#vstatus"), true);
  await page.evaluate(() => { location.hash = "readymade"; });
  await page.waitForFunction(() => document.getElementById("vstatus").hidden);
});

await test("英文版：介面翻譯", async page => {
  await openSong(page, "en/#usseewa");
  assert.equal((await page.textContent("#alertTool")).trim(), "Cues");
  assert.equal((await page.locator("#dockMore").innerText()).trim(), "More");
  assert.equal(await page.getAttribute("html", "lang"), "en");
});

await test("手機版面：首頁和歌曲頁沒有橫向捲動", async page => {
  for (const url of ["", "songs/", "#usseewa", "jp/#show"]) {
    await page.goto(BASE + url);
    await page.evaluate(() => new Promise(r => requestAnimationFrame(() => requestAnimationFrame(r))));
    const [sw, cw] = await page.evaluate(() => [document.documentElement.scrollWidth, document.documentElement.clientWidth]);
    assert.ok(sw <= cw, `${url || "首頁"}：scrollWidth ${sw} > ${cw}`);
  }
  await page.goto(BASE);
  await page.evaluate(() => document.getElementById("faq").scrollIntoView({ block: "start" }));
  await page.waitForFunction(() => !document.getElementById("barSearchBtn").hidden);
  const [sw2, cw2] = await page.evaluate(() => [document.documentElement.scrollWidth, document.documentElement.clientWidth]);
  assert.ok(sw2 <= cw2, `手機顯示頂欄搜尋鈕時 scrollWidth ${sw2} > ${cw2}`);
}, { viewport: { width: 375, height: 812 }, isMobile: true, hasTouch: true });

await test("離線：沒打開過的歌曲頁、新手須知（guide/）與 2027 巡演頁（tour/）都可離線開啟", async (page, ctx) => {
  await page.goto(BASE);
  await page.evaluate(() => navigator.serviceWorker.ready);
  await page.reload();
  await page.waitForFunction(() => navigator.serviceWorker.controller);
  await ctx.setOffline(true);
  await page.goto(BASE + "en/song/readymade/");
  await page.waitForFunction(() => location.hash === "#readymade" && document.querySelectorAll("#lines .ln").length > 10);
  assert.match(await page.textContent("#vmsg"), /offline/i);

  await page.goto(BASE + "guide/");
  await page.waitForFunction(() => Boolean(document.getElementById("guideH")));
  assert.match(await page.textContent("#guideH"), /新手須知/);

  await page.goto(BASE + "tour/utattemita-2027/");
  await page.waitForFunction(() => Boolean(document.getElementById("tourH")));
  assert.match(await page.textContent("#tourH"), /歌ってみた/);
}, { serviceWorkers: "allow" });

await test("SPA 換歌：歌曲練習頁 → #usseewa → #show 更新 #songGuideInline", async page => {
  await page.goto(BASE + "songs/");
  await page.fill("#listQ", "usseewa");
  await page.click('#songList a[data-id="usseewa"]');
  await page.waitForFunction(() => location.hash === "#usseewa" && document.getElementById("songGuideInline")?.dataset.song === "usseewa");
  assert.match(await page.textContent("#songGuideInline .guide-inline-h"), /うっせぇわ/);
  await page.evaluate(() => { location.hash = "show"; });
  await page.waitForFunction(() => location.hash === "#show" && document.getElementById("songGuideInline")?.dataset.song === "show");
  assert.match(await page.textContent("#songGuideInline .guide-inline-h"), /唱/);
});

await test("沉浸導覽取代沉浸模式：手機底部工具列的「沉浸」帶著歌到場館頁；記住的場館沒有這首時去示意場館", async page => {
  await page.goto(BASE);
  await page.evaluate(() => localStorage.setItem("venue-last", "ariake-arena"));
  await page.evaluate(() => { location.hash = "usseewa"; });
  await page.waitForFunction(() => window.__yt && window.__ytReady && document.querySelectorAll("#lines .ln").length > 0);
  assert.ok(await page.isVisible("#tool-immersive"), "手機底部工具列要有「沉浸」");
  assert.equal(await page.isDisabled("#tool-immersive"), false);
  await page.click("#tool-immersive");
  // 有明只放預熱歌單，〈うっせぇわ〉不在裡面，改去示意場館
  // 只看網址有沒有跳對，不等 3D 場館頁載完（CI 沒有顯卡，載完常超過 8 秒）
  await page.waitForURL(/\/venue\/taipei-dome\/\?song=usseewa/, { timeout: 8000, waitUntil: "commit" });
  assert.equal(await page.evaluate(() => document.body.classList.contains("immersive-mode")), false);
}, { viewport: { width: 390, height: 844 }, isMobile: true, hasTouch: true });

await test("工作表關閉按鈕：#moreDlg 裡的 .sheet-close 可關閉 #moreDlg", async page => {
  await openSong(page, "#usseewa");
  await page.click("#dockMore");
  await page.waitForFunction(() => document.getElementById("moreDlg").open);
  assert.equal(await page.isVisible("#moreDlg .sheet-close"), true);
  await page.click("#moreDlg .sheet-close");
  await page.waitForFunction(() => !document.getElementById("moreDlg").open);
});

await test("音樂牆：照推出順序一年一組（年份由舊到新、幾首對得上、年份是標題）、一次全部列出、曲目索引和練習原則已拿掉", async page => {
  await page.goto(BASE + "songs/");
  assert.equal(await page.locator("#songIndex, #songIndexSec, #homeGuide").count(), 0, "歌曲練習頁不應再有曲目索引和練習原則");
  const years = await page.$$eval("#songList > .wall-yr", els => els.map(el => ({ y: el.querySelector(".wall-year-n").textContent, n: parseInt(el.querySelector(".wall-year-c").textContent, 10), tiles: el.querySelectorAll(".wall-yr-tiles > li.tile").length, h: el.querySelector(".wall-yr-head").tagName })));
  assert.ok(years.length >= 3, "原創曲應橫跨好幾年");
  assert.deepEqual(years.map(x => x.y), [...years.map(x => x.y)].sort(), "年份應由舊到新");
  const perYear = await page.$$eval("#songList li.tile a[data-id]", as => as.map(a => (window.ADO_SONGS.SONGS.find(s => s.id === a.dataset.id).date || "").slice(0, 4)));
  for (const x of years) {
    assert.equal(x.n, perYear.filter(y => y === x.y).length, `${x.y} 年寫的首數應等於那年的歌數`);
    assert.equal(x.tiles, x.n, `${x.y} 那一組應剛好放那年的歌`);
    assert.equal(x.h, "H3", "年份應是標題（螢幕閱讀器可以照年份跳）");
  }
  const originals = await page.evaluate(() => window.ADO_SONGS.SONGS.filter(s => !s.cover && !s.collab).length);
  assert.equal(await page.locator("#songList li.tile:not([hidden])").count(), originals, "原創曲一次全部列出");
  assert.equal(await page.locator("#moreBtn, #listMore").count(), 0, "不再有「再看 24 首」");
});

await test("Live / MV 切換：#usseewa 切換 #videoSourcePill 正確更新歌詞與時間軸", async page => {
  await openSong(page, "#usseewa");
  assert.equal(await page.isVisible("#videoSourcePill"), true);
  assert.equal(await page.getAttribute('[data-video-source="live"]', "aria-pressed"), "true");
  assert.match(await page.getAttribute("#ytLink2", "href"), /8dnjqzodjgo/);
  const seekLine48 = async () => {
    await page.locator("#lines .ln").nth(48).click();
    return page.evaluate(() => { window.__yt.pauseVideo(); return window.__yt.getCurrentTime(); });
  };
  const tLive = await seekLine48();
  assert.ok(Math.abs(tLive - 167.96) < 0.8, `Live 第 49 句應在 167.96s 附近，實際 ${tLive.toFixed(2)}s`);

  await page.evaluate(() => { window.__prevLn = document.querySelector("#lines .ln"); });
  await page.click('[data-video-source="mv"]');
  await page.waitForFunction(() =>
    document.querySelector('[data-video-source="mv"]')?.getAttribute("aria-pressed") === "true" &&
    /Qp3b-RXtz4w/.test(document.getElementById("ytLink2")?.getAttribute("href") || "") &&
    document.querySelector("#lines .ln") && document.querySelector("#lines .ln") !== window.__prevLn
  );
  const tMv = await seekLine48();
  assert.ok(Math.abs(tMv - 166.72) < 0.8, `MV 第 49 句應在 166.72s 附近，實際 ${tMv.toFixed(2)}s`);

  await page.evaluate(() => { window.__prevLn = document.querySelector("#lines .ln"); });
  await page.click('[data-video-source="live"]');
  await page.waitForFunction(() =>
    document.querySelector('[data-video-source="live"]')?.getAttribute("aria-pressed") === "true" &&
    /8dnjqzodjgo/.test(document.getElementById("ytLink2")?.getAttribute("href") || "") &&
    document.querySelector("#lines .ln") && document.querySelector("#lines .ln") !== window.__prevLn
  );
  const tLiveBack = await seekLine48();
  assert.ok(Math.abs(tLiveBack - 167.96) < 0.8, `切回 Live 第 49 句應在 167.96s 附近，實際 ${tLiveBack.toFixed(2)}s`);
});

await test("播完自動下一首：預設開啟、播畢自動切下一首，關閉後重整維持關閉", async page => {
  await openSong(page, "#show");
  await page.click("#dockMore");
  await page.waitForFunction(() => document.getElementById("moreDlg").open);
  assert.equal(await page.getAttribute("#tool-autonext", "aria-pressed"), "true", "預設應開啟播完自動下一首");
  await page.keyboard.press("Escape");
  await page.waitForFunction(() => !document.getElementById("moreDlg").open);

  // 播畢應自動切到下一首（首頁預設排序 show 的下一首是 usseewa）
  await page.evaluate(() => window.__yt.fireState(0));
  await page.waitForFunction(() => location.hash !== "#show");
  const nextHash = await page.evaluate(() => location.hash);

  // 手動關閉後，重整頁面仍應維持關閉，且播畢不再跳歌
  await page.click("#dockMore");
  await page.waitForFunction(() => document.getElementById("moreDlg").open);
  await page.click("#tool-autonext");
  assert.equal(await page.getAttribute("#tool-autonext", "aria-pressed"), "false");
  assert.equal(await page.evaluate(() => localStorage.getItem("tool-autonext")), "0");
  await page.reload();
  await page.waitForFunction(() => window.__yt && window.__ytReady && !document.getElementById("song")?.hidden);
  await page.click("#dockMore");
  await page.waitForFunction(() => document.getElementById("moreDlg").open);
  assert.equal(await page.getAttribute("#tool-autonext", "aria-pressed"), "false", "關閉後重整應維持關閉");
  await page.keyboard.press("Escape");
  await page.waitForFunction(() => !document.getElementById("moreDlg").open);
  await page.evaluate(() => window.__yt.fireState(0));
  await page.waitForTimeout(200);
  assert.equal(await page.evaluate(() => location.hash), nextHash, "關閉自動下一首後播畢不應跳歌");
});

await test("Live 合輯片段（LIVE_VIDEOS start/end）：tsumitobatsu 預設 Live 帶入區間與 &t=、單曲控制列、區間鎖定、切同影片 villain 正確重載", async page => {
  // 關閉自動下一首，才能測試播畢後留在原曲按 YouTube 原生重播的區間鎖定
  await page.addInitScript(() => localStorage.setItem("tool-autonext", "0"));
  await openSong(page, "#tsumitobatsu");
  assert.equal(await page.isVisible("#videoSourcePill"), true);
  assert.equal(await page.getAttribute('[data-video-source="live"]', "aria-pressed"), "true");
  await page.waitForFunction(() => !document.getElementById("clipBar")?.hidden);
  assert.equal(await page.isVisible("#clipBar"), true, "合輯片段應顯示單曲控制列 #clipBar");
  const init1 = await page.evaluate(() => window.__ytInit);
  assert.equal(init1.videoId, "mYJshNOfv_w");
  assert.equal(init1.playerVars.start, 849);
  assert.equal(init1.playerVars.end, 1140);
  assert.equal(await page.getAttribute("#cardYt", "href"), "https://www.youtube.com/watch?v=mYJshNOfv_w&t=849s");

  // 單曲控制列應顯示相對長度 4:51，拖動進度條會跳至 849 + 相對秒數
  await page.waitForFunction(() => /\/\s*4:51$/.test(document.getElementById("clipTime")?.textContent || ""));
  await page.evaluate(() => {
    const r = document.getElementById("clipRange");
    r.value = "60";
    r.dispatchEvent(new Event("input", { bubbles: true }));
    r.dispatchEvent(new Event("change", { bubbles: true }));
  });
  const rangeT = await page.evaluate(() => { window.__yt.pauseVideo(); return window.__yt.getCurrentTime(); });
  assert.ok(Math.abs(rangeT - 909) < 1.5, `單曲進度條拉到 60s 應落在 909s 附近，實際 ${rangeT}`);

  // 點重播鈕應回到片段起點 849s
  await page.click("#clipReplay");
  const replayT = await page.evaluate(() => { window.__yt.pauseVideo(); return window.__yt.getCurrentTime(); });
  assert.ok(Math.abs(replayT - 849) < 1.5, `點重播鈕應回到 849s，實際 ${replayT}`);

  // 區間鎖定（Clip Guard）：模擬播畢後 YouTube 原生重播跳到 0:00，應立刻拉回 849s
  await page.evaluate(() => {
    window.__yt.fireState(0);
    window.__yt.seekTo(0);
    window.__yt.fireState(1);
  });
  const guardedReplayT = await page.evaluate(() => { window.__yt.pauseVideo(); return window.__yt.getCurrentTime(); });
  assert.ok(Math.abs(guardedReplayT - 849) < 1.5, `播畢後原生重播跳到 0s 應被拉回 849s，實際 ${guardedReplayT}`);

  // 區間鎖定（Clip Guard）：播放中模擬誤拖原生進度條到區間外（100s），逾寬限期後應拉回 849s
  await page.evaluate(() => {
    window.__yt.seekTo(100);
    window.__yt.playVideo();
  });
  await page.waitForFunction(() => window.__yt.getCurrentTime() >= 848 && window.__yt.getCurrentTime() < 860, { timeout: 3000 });
  await page.evaluate(() => window.__yt.pauseVideo());

  // 點一句歌詞：seek 必須自動加上片段起點 849s
  await page.locator("#lines .ln").nth(2).click();
  const seekedT = await page.evaluate(() => { window.__yt.pauseVideo(); return window.__yt.getCurrentTime(); });
  assert.ok(seekedT >= 849 && seekedT < 1140, `點歌詞跳轉後應落在 849..1140，實際 ${seekedT}`);

  // 切 MV 再切回 Live：MV 應隱藏 #clipBar，切回 Live 應重新顯示並帶入 startSeconds / endSeconds
  await page.click('[data-video-source="mv"]');
  await page.waitForFunction(() => window.__ytLastLoad && window.__ytLastLoad.videoId !== "mYJshNOfv_w");
  assert.equal(await page.evaluate(() => window.__ytLastLoad.endSeconds), undefined);
  await page.waitForFunction(() => document.getElementById("clipBar")?.hidden === true);
  await page.click('[data-video-source="live"]');
  await page.waitForFunction(() => window.__ytLastLoad?.videoId === "mYJshNOfv_w");
  await page.waitForFunction(() => document.getElementById("clipBar")?.hidden === false);
  const loadBack = await page.evaluate(() => window.__ytLastLoad);
  assert.ok(loadBack.startSeconds >= 849 && loadBack.startSeconds < 1140);
  assert.equal(loadBack.endSeconds, 1140);

  // 切到同支合輯的另一首（villain，1375–1577）：vidKey 不同，必須重新呼叫 loadVideoById
  await page.evaluate(() => { location.hash = "villain?src=live"; });
  await page.waitForFunction(() => location.hash === "#villain?src=live" && window.__ytLastLoad?.startSeconds === 1375);
  const load2 = await page.evaluate(() => window.__ytLastLoad);
  assert.equal(load2.videoId, "mYJshNOfv_w");
  assert.equal(load2.startSeconds, 1375);
  assert.equal(load2.endSeconds, 1577);
  assert.equal(await page.getAttribute("#cardYt", "href"), "https://www.youtube.com/watch?v=mYJshNOfv_w&t=1375s");
});

await test("自訂待練清單：書籤按鈕、篩選、#list= 分享", async page => {
  await page.goto(BASE + "songs/");
  await page.fill("#listQ", "usseewa");

  await page.click('.setlist-btn[data-setlist-id="usseewa"]');
  assert.equal(await page.getAttribute('.setlist-btn[data-setlist-id="usseewa"]', "aria-pressed"), "true");
  assert.equal((await page.textContent("#cntSetlist")).trim(), "1");
  assert.equal(await page.evaluate(() => !document.getElementById("home").hidden), true);

  await page.fill("#listQ", "");
  await page.click('[data-f="setlist"]');
  await page.waitForFunction(() => !document.getElementById("setlistBar").hidden);
  assert.equal(await page.locator("#songList li.tile:not([hidden])").count(), 1);
  assert.equal(await page.isVisible('#songList li.tile:not([hidden]) a[data-id="usseewa"]'), true);

  await page.evaluate(() => { location.hash = "list=usseewa,show"; });
  await page.waitForFunction(() =>
    !document.getElementById("setlistBar").hidden &&
    !document.getElementById("setlistSaveBtn").hidden &&
    document.querySelectorAll("#songList li.tile:not([hidden])").length === 2
  );
  assert.equal(await page.isVisible("#setlistSaveBtn"), true);
  assert.equal(await page.isVisible("#setlistPlayBtn"), true);
  assert.equal(await page.isVisible("#setlistShareBtn"), true);
  assert.equal(await page.isVisible("#setlistClearBtn"), true);
  assert.equal(await page.isVisible("#setlistExitBtn"), true);
  assert.equal(await page.locator("#songList li.tile:not([hidden])").count(), 2);

  await page.click("#setlistSaveBtn");
  await page.waitForFunction(() => document.getElementById("setlistSaveBtn").hidden);
  assert.equal((await page.textContent("#cntSetlist")).trim(), "2");

  // 歌曲頁「更多」裡的 #toolSetlistBtn 同步狀態
  await openSong(page, "#readymade");
  await page.click("#dockMore");
  await page.waitForFunction(() => document.getElementById("moreDlg").open);
  assert.equal(await page.getAttribute("#toolSetlistBtn", "aria-pressed"), "false");
  await page.click("#toolSetlistBtn");
  assert.equal(await page.getAttribute("#toolSetlistBtn", "aria-pressed"), "true");
});

checkSync("建置產物檢查：多語 manifest、字型剝離、karaoke JSON、hashes.json、未複製 song-lyrics.js", () => {
  const rootManifest = JSON.parse(fs.readFileSync(path.join(dir, "manifest.webmanifest"), "utf8"));
  const enManifest = JSON.parse(fs.readFileSync(path.join(dir, "en/manifest.webmanifest"), "utf8"));
  const jpManifest = JSON.parse(fs.readFileSync(path.join(dir, "jp/manifest.webmanifest"), "utf8"));
  assert.equal(enManifest.lang, "en");
  assert.equal(jpManifest.lang, "ja");
  assert.equal(rootManifest.id, "./");
  assert.equal(rootManifest.scope, "./");
  assert.equal(enManifest.id, "./");
  assert.equal(enManifest.scope, "../");
  assert.equal(jpManifest.id, "./");
  assert.equal(jpManifest.scope, "../");
  for (const m of [rootManifest, enManifest, jpManifest]) {
    assert.ok(m.icons.some(ic => ic.type === "image/png" && ic.purpose === "maskable" && ic.src.endsWith("assets/icon-maskable-512.png")));
  }

  const zhHtml = fs.readFileSync(path.join(dir, "index.html"), "utf8");
  const enHtml = fs.readFileSync(path.join(dir, "en/index.html"), "utf8");
  const jpHtml = fs.readFileSync(path.join(dir, "jp/index.html"), "utf8");
  assert.equal(enHtml.includes("LINESeedTW"), false, "en/index.html 不應包含 LINESeedTW");
  assert.equal(jpHtml.includes("LINESeedTW"), false, "jp/index.html 不應包含 LINESeedTW");
  for (const [html, appTitle] of [[zhHtml, "Ado 應援指南"], [enHtml, "Ado Fan Chant Guide"], [jpHtml, "Ado 応援ガイド"]]) {
    assert.ok(html.includes('<meta name="apple-mobile-web-app-capable" content="yes">'));
    assert.ok(html.includes('<meta name="apple-mobile-web-app-status-bar-style" content="black-translucent">'));
    assert.ok(html.includes(`<meta name="apple-mobile-web-app-title" content="${appTitle}">`));
  }

  const swText = fs.readFileSync(path.join(dir, "sw.js"), "utf8");
  for (const entry of ['"guide/"', '"en/guide/"', '"jp/guide/"', '"tour/utattemita-2027/"', '"assets/icon-512.png"', '"assets/icon-maskable-512.png"']) {
    assert.ok(swText.includes(entry), `sw.js 應預快取 ${entry}`);
  }

  const karaokeUss = JSON.parse(fs.readFileSync(path.join(dir, "karaoke/usseewa.json"), "utf8"));
  assert.equal(karaokeUss.format, "timed-lyrics-v1");
  assert.ok(Array.isArray(karaokeUss.lines) && karaokeUss.lines.length > 0);

  const hashes = JSON.parse(fs.readFileSync(path.join(dir, "lyrics/hashes.json"), "utf8"));
  assert.ok(hashes && typeof hashes.mv === "object" && typeof hashes.live === "object" && typeof hashes.karaoke === "object");

  assert.equal(fs.existsSync(path.join(dir, "song-lyrics.js")), false, "song-lyrics.js 不應複製進 dist/");
  assert.equal(fs.existsSync(path.join(dir, "song-lyrics-live.js")), false, "song-lyrics-live.js 不應複製進 dist/");

  const htmlFiles = [];
  const walkHtml = d => {
    for (const ent of fs.readdirSync(d, { withFileTypes: true })) {
      const p = path.join(d, ent.name);
      if (ent.isDirectory()) walkHtml(p);
      else if (ent.isFile() && ent.name.endsWith(".html")) htmlFiles.push(p);
    }
  };
  walkHtml(dir);
  assert.ok(htmlFiles.length > 0, "dist/ 應該包含建置好的 HTML 檔");
  for (const f of htmlFiles) {
    const html = fs.readFileSync(f, "utf8");
    const rel = path.relative(dir, f);
    assert.equal(/ytimg\.com\/vi(?:_webp)?\/\//.test(html), false, `${rel} 不應含空的 ytimg 縮圖路徑`);
    assert.equal(/watch\?v=(?:["'&<\s]|$)/.test(html), false, `${rel} 不應含空的 watch?v= 連結`);
    assert.equal(/<html[^>]*\s\$1(?:\s|>)/.test(html), false, `${rel} 的 <html> 不應殘留字面 $1`);
  }

  // SEO 檢查：hold / upcoming 頁標 noindex 並移出 sitemap；歌曲頁不輸出不可見 FAQPage、不夾帶首頁文案、含 MV 專屬 og:image、英文 CJK 歌名退回羅馬拼音
  const sitemap = fs.readFileSync(path.join(dir, "sitemap.xml"), "utf8");
  assert.equal(sitemap.includes("https://ado.kuti.cc/song/show/"), true, "sitemap 應包含已確認應援的歌曲頁");
  assert.equal(sitemap.includes("https://ado.kuti.cc/song/renaesaiban/"), false, "sitemap 不應包含無應援資料的 hold 頁");
  assert.equal(sitemap.includes("https://ado.kuti.cc/song/gerende/"), false, "sitemap 不應包含尚未發行的預留曲");

  const showSongHtml = fs.readFileSync(path.join(dir, "song/show/index.html"), "utf8");
  assert.equal(showSongHtml.includes('<meta name="robots" content="index, follow'), true, "已確認歌曲頁應為 index, follow");
  assert.equal(showSongHtml.includes('"@type":"FAQPage"'), false, "歌曲頁不應輸出畫面上不可見的 FAQPage JSON-LD");
  assert.equal(showSongHtml.includes('id="homeGuide"'), false, "歌曲頁不應夾帶隱藏的首頁練習原則區塊");
  for (const id of ["homeLinks", "homeNotes", "songsHead"]) assert.equal(showSongHtml.includes(`id="${id}"`), false, `歌曲頁不應夾帶 #${id}`);
  assert.equal(sitemap.includes("<loc>https://ado.kuti.cc/songs/</loc>"), true, "sitemap 應包含歌曲練習頁");
  const songsZhHtml = fs.readFileSync(path.join(dir, "songs/index.html"), "utf8");
  assert.equal(songsZhHtml.includes('"@type":"ItemList"'), true, "歌曲練習頁應輸出歌曲 ItemList");
  assert.equal(songsZhHtml.includes('<link rel="canonical" href="https://ado.kuti.cc/songs/">'), true);
  for (const id of ["glassStage", "homeLinks", "homeNotes", "faq"]) assert.equal(songsZhHtml.includes(`id="${id}"`), false, `歌曲練習頁不應有 #${id}`);
  assert.equal((songsZhHtml.match(/<h1[ >]/g) || []).length, 1, "歌曲練習頁只有一個 h1");
  assert.equal(showSongHtml.includes('id="faq"'), false, "歌曲頁不應夾帶隱藏的首頁 FAQ 區塊");
  assert.equal(showSongHtml.includes('property="og:image" content="https://i.ytimg.com/vi/pgXpM4l_MwI/hqdefault.jpg"'), true, "有 MV 的歌曲頁應使用該曲縮圖作為 og:image");

  const homeZhHtml = fs.readFileSync(path.join(dir, "index.html"), "utf8");
  assert.equal(homeZhHtml.includes('"@type":"FAQPage"'), true, "首頁有可見 FAQ，應保留 FAQPage JSON-LD");
  for (const [label, h] of [["index.html", homeZhHtml], ["songs/index.html", songsZhHtml], ["song/show/index.html", showSongHtml]]) {
    assert.match(h, /<html[^>]*data-share-card="[^"]+"[^>]*data-pip-js="[^"]+"[^>]*data-penlight-js="[^"]+"/, `${label} 應保留 data-share-card 與延遲載入屬性`);
  }
  assert.match(homeZhHtml, /i\.ytimg\.com\/vi_webp\/[^"]+\/mqdefault\.webp/, "首頁入口卡縮圖應使用 WebP");
  assert.match(songsZhHtml, /id="paperFlat"[^>]*><img[^>]*i\.ytimg\.com\/vi_webp\/[^"]+\/mqdefault\.webp/, "歌曲練習頁首屏預設圖應使用 WebP");
  const venueListHtml = fs.readFileSync(path.join(dir, "venue/index.html"), "utf8");
  assert.match(venueListHtml, /<h1[^>]*>沉浸導覽[^<]*<\/h1>/, "場館列表頁 h1 應對應頁面主題而非單一場館名");
  assert.equal((venueListHtml.match(/<h1[ >]/g) || []).length, 1, "場館列表頁只有一個 h1");

  for (const rel of ["song/renaesaiban/index.html", "en/song/renaesaiban/index.html", "jp/song/renaesaiban/index.html", "song/gerende/index.html"]) {
    const h = fs.readFileSync(path.join(dir, rel), "utf8");
    assert.equal(h.includes('<meta name="robots" content="noindex, follow">'), true, `${rel} 應標記 noindex, follow`);
  }
  const enRenaiHtml = fs.readFileSync(path.join(dir, "en/song/renaesaiban/index.html"), "utf8");
  assert.match(enRenaiHtml, /<title>[^<]*Renai Saiban[^<]*<\/title>/, "英文版無官方英文名的日文歌標題應帶入羅馬拼音");

  // 巡演專頁（tour/utattemita-2027/）三語輸出、sitemap 與結構化資料檢查
  for (const [rel, langUrl] of [
    ["tour/utattemita-2027/index.html", "https://ado.kuti.cc/tour/utattemita-2027/"],
    ["en/tour/utattemita-2027/index.html", "https://ado.kuti.cc/en/tour/utattemita-2027/"],
    ["jp/tour/utattemita-2027/index.html", "https://ado.kuti.cc/jp/tour/utattemita-2027/"]
  ]) {
    assert.equal(sitemap.includes(langUrl), true, `sitemap 應包含巡演專頁 ${langUrl}`);
    const th = fs.readFileSync(path.join(dir, rel), "utf8");
    assert.equal(th.includes('<meta name="robots" content="index, follow'), true, `${rel} 應為 index, follow`);
    assert.equal(th.includes('"@type":"MusicEvent"'), true, `${rel} 應含 MusicEvent 結構化資料`);
    assert.equal(th.includes('"@type":"FAQPage"'), true, `${rel} 應含 FAQPage 結構化資料`);
    assert.equal(th.includes('"@type":"ItemList"'), true, `${rel} 應含 ItemList 結構化資料`);
    assert.equal(th.includes('id="warmup"') && th.includes('id="shows"'), true, `${rel} 應含「預熱」與「各場歌單」兩段`);
    assert.equal(/<details class="tour-day[^"]*"[^>]*\sopen/.test(th), false, `${rel} 各場歌單預設必須收合（不暴雷）`);
    // 模板：滿版主視覺的翻滾轉環、開演倒數資料、本頁導覽、吊繩通行證（一場一張）；舊的膠帶、時間軸、側欄導覽、頁尾導流不再出現
    for (const need of ['id="tourStage"', 'id="tourTumble"', 'id="tourCountData"', 'id="tourLocal"', 'id="tourLanyard"', 'id="tourWarm"', 'id="tourSetDlg"']) assert.equal(th.includes(need), true, `${rel} 應含 ${need}`);
    assert.equal((th.match(/class="tour-pass"/g) || []).length, 6, `${rel} 應有 6 張通行證`);
    for (const bad of ['id="tourRail"', 'id="tourFab"', "tour-foot-cta", 'class="tour-tape"', 'class="tour-route"', 'class="tour-crumb"']) assert.equal(th.includes(bad), false, `${rel} 不應再有 ${bad}`);
    // CSS 拆分：巡演頁應載入 core.css + tour.css，不載入整包 style.css
    assert.equal(/href="[^"]*(?:^|\/)style\.css(?:\?|"|$)/.test(th), false, `${rel} 不應載入整包 style.css`);
    assert.equal(/href="(?:\.\.\/)?core\.css\?v=/.test(th), true, `${rel} 應載入 core.css`);
    assert.equal(/href="(?:\.\.\/)?tour\.css\?v=/.test(th), true, `${rel} 應載入 tour.css`);
  }
  assert.equal(showSongHtml.includes('id="tourBanner"'), false, "歌曲頁不應夾帶隱藏的首頁巡演橫幅");
  assert.equal(showSongHtml.includes('<h4 class="rel-title"'), false, "歌曲頁關聯曲標題不應跳級使用 h4.rel-title");
});

// 搜尋結果上看得到的字：<title>、description 解開 HTML 實體後的長度
const unesc = s => s.replace(/&quot;/g, '"').replace(/&#39;/g, "'").replace(/&lt;/g, "<").replace(/&gt;/g, ">").replace(/&amp;/g, "&");
const metaOf = html => ({
  title: unesc((html.match(/<title>([^<]*)<\/title>/) || [])[1] || ""),
  desc: unesc((html.match(/<meta name="description" content="([^"]*)">/) || [])[1] || "")
});

checkSync("攻略＆手燈小抄（guide/）：三語輸出、sitemap、hreflang、<base>、FAQPage、區塊順序、色票牆涵蓋可索引歌曲、無重複歌單工具、標題長度、各頁導流連結", () => {
  const sitemap = fs.readFileSync(path.join(dir, "sitemap.xml"), "utf8");
  // 可索引的歌＝sitemap 裡的中文歌曲頁；首頁曲數＝全部歌曲頁（含 noindex）
  const indexableIds = [...sitemap.matchAll(/<loc>https:\/\/ado\.kuti\.cc\/song\/([^/]+)\/<\/loc>/g)].map(m => m[1]);
  const songCount = fs.readdirSync(path.join(dir, "song"), { withFileTypes: true }).filter(d => d.isDirectory()).length;
  assert.ok(indexableIds.length >= 20, "sitemap 應有可索引的歌曲頁");
  const pages = [
    { rel: "guide/index.html", code: "zh", url: "https://ado.kuti.cc/guide/", titleMax: 34, langHref: { zh: "guide/", en: "en/guide/", ja: "jp/guide/" } },
    { rel: "en/guide/index.html", code: "en", url: "https://ado.kuti.cc/en/guide/", titleMax: 60, langHref: { zh: "../guide/", en: "guide/", ja: "../jp/guide/" } },
    { rel: "jp/guide/index.html", code: "ja", url: "https://ado.kuti.cc/jp/guide/", titleMax: 34, langHref: { zh: "../guide/", en: "../en/guide/", ja: "guide/" } }
  ];
  for (const p of pages) {
    const file = path.join(dir, p.rel);
    assert.equal(fs.existsSync(file), true, `${p.rel} 應該存在`);
    const h = fs.readFileSync(file, "utf8");
    assert.equal(sitemap.includes(`<loc>${p.url}</loc>`), true, `sitemap 應包含 ${p.url}`);
    assert.equal(h.includes('<meta name="robots" content="index, follow'), true, `${p.rel} 應為 index, follow`);
    assert.equal(h.includes(`<link rel="canonical" href="${p.url}">`), true, `${p.rel} canonical 應指向自己`);
    for (const [hl, u] of [["zh-Hant", "https://ado.kuti.cc/guide/"], ["en", "https://ado.kuti.cc/en/guide/"], ["ja", "https://ado.kuti.cc/jp/guide/"], ["x-default", "https://ado.kuti.cc/guide/"]]) {
      assert.equal(h.includes(`<link rel="alternate" hreflang="${hl}" href="${u}">`), true, `${p.rel} 應有 hreflang=${hl}`);
    }
    // guide/ 只有一層：中文、英文、日文的 <base> 都是回到該語言根目錄的 ../
    assert.equal(h.includes('<base href="../">'), true, `${p.rel} 的 <base> 應為 ../`);
    // CSS 拆分：攻略頁應載入 core.css + guide.css，不載入整包 style.css
    assert.equal(/href="[^"]*(?:^|\/)style\.css(?:\?|"|$)/.test(h), false, `${p.rel} 不應載入整包 style.css`);
    assert.equal(/href="(?:\.\.\/)?core\.css\?v=/.test(h), true, `${p.rel} 應載入 core.css`);
    assert.equal(/href="(?:\.\.\/)?guide\.css\?v=/.test(h), true, `${p.rel} 應載入 guide.css`);
    if (p.code !== "zh") {
      assert.equal(h.includes('href="../core.css?v='), true, `${p.rel} 的 core.css 應往上一層找`);
      assert.equal(h.includes('href="../guide.css?v='), true, `${p.rel} 的 guide.css 應往上一層找`);
    }
    for (const [code, href] of Object.entries(p.langHref)) {
      assert.match(h, new RegExp(`data-lang-link="${code}"[^>]*href="${href.replace(/[./]/g, "\\$&")}"`), `${p.rel} 語言切換 ${code} 應連到 ${href}`);
    }
    assert.equal(h.includes('<body class="on-guide">'), true, `${p.rel} body 應為 on-guide`);
    assert.equal(/<script[^>]+src="[^"]*(?:app|songs)\.js/.test(h), false, `${p.rel} 不應載入主站 app.js／songs.js`);
    for (const t of ['"@type":"WebPage"', '"@type":"BreadcrumbList"', '"@type":"FAQPage"']) assert.equal(h.includes(t), true, `${p.rel} 應含 ${t}`);
    // FAQPage 只放畫面上看得到的題目：題數與對話裡的問題一致；只留第一次去真的會問的幾題
    const ld = JSON.parse(h.match(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/)[1]);
    const faq = ld["@graph"].find(x => x["@type"] === "FAQPage");
    const visibleQs = [...h.matchAll(/<div class="faq-item"><h3 class="faq-q">([^<]*)<\/h3>/g)].map(m => unesc(m[1]));
    assert.ok(visibleQs.length >= 3 && visibleQs.length <= 5, `${p.rel} 常見問題應只留 3–5 題：${visibleQs.length}`);
    assert.deepEqual(faq.mainEntity.map(q => q.name), visibleQs, `${p.rel} FAQPage 題目應與畫面上一致`);
    const { title, desc } = metaOf(h);
    assert.ok(title.length <= p.titleMax, `${p.rel} <title> ${title.length} 字超過 ${p.titleMax}：${title}`);
    assert.ok(desc.length <= 155, `${p.rel} description ${desc.length} 字超過 155`);
    // 區塊順序：現場規定 → 出發檢查清單 → 應援動作 → 手燈顏色 → 常見問題
    const [iRules, iCheck, iTry, iColors, iFaq] = ["rules", "check", "try", "colors", "faq"].map(id => h.indexOf(`id="${id}" aria-labelledby="${id}H"`));
    assert.ok(iRules > 0 && iRules < iCheck && iCheck < iTry && iTry < iColors && iColors < iFaq, `${p.rel} 區塊順序應為 #rules → #check → #try → #colors → #faq`);
    assert.equal((h.match(/data-try-act="/g) || []).length, 8, `${p.rel} 應援動作應有 8 個動作`);
    assert.equal((h.match(/<input type="checkbox" data-check="/g) || []).length, 9, `${p.rel} 出發檢查清單應有 9 項（含連到 3D 場館頁的「看過座位和入口」）`);
    // 整頁沿用首頁的元件：每段開頭是首頁那種區塊標題（英文小標＋粗標題，標題不帶計數）；
    // 不再有本頁導覽、浮動按鈕、圖示目錄、段落圖示、分組、手燈試色、摺疊式常見問題
    for (const id of ["rules", "check", "try", "colors", "faq"]) {
      assert.match(h, new RegExp(`<div class="home-head">\\s*<p class="home-eyebrow" aria-hidden="true">[^<]+</p>\\s*<h2 id="${id}H">[^<]+</h2>`), `${p.rel} #${id} 應用首頁的區塊標題`);
    }
    for (const bad of ['id="tourRail"', 'id="tourFab"', "guide-map", "guide-sec-ico", "guide-group", "guide-check-group", "guide-faq-ico", "data-pen", "<details", "guide-alert", "guide-rule-no", "guide-callout", "guide-jump", "guide-swatch-card"]) {
      assert.equal(h.includes(bad), false, `${p.rel} 不應再有 ${bad}`);
    }
    // 現場規定：跟首頁同一種卡（.home-note），兩條禁令排最前（警示膠帶＋禁止標誌、紅字），手燈那張是會換色的手燈；這頁的卡不是連結
    const cardOf = id => {
      const i = h.indexOf(`<li class="home-note guide-rule`, h.indexOf(`id="${id}"`) - 60);
      const j = h.indexOf('<li class="home-note', i + 1);
      return h.slice(i, j > 0 ? j : h.indexOf("</section>", i));
    };
    const rules = [...h.matchAll(/<li class="home-note guide-rule( is-warn)?" id="(rule-[\w-]+)"/g)].map(m => [m[2], !!m[1]]);
    assert.equal(rules.length, 5, `${p.rel} 應有 5 條規定`);
    assert.deepEqual(rules.map(r => r[1]), [true, true, false, false, false], `${p.rel} 最常踩雷的兩條應排在最前面：${rules}`);
    assert.deepEqual(rules.slice(0, 2).map(r => r[0]), ["rule-photo", "rule-binoculars"], `${p.rel} 踩雷規定應為攝影、望遠鏡`);
    for (const id of ["rule-photo", "rule-binoculars"]) {
      assert.match(cardOf(id), /^<li [^>]*>\s*<span class="hn-art" aria-hidden="true"><span class="hn-sign">/, `${p.rel} ${id} 應是禁止標誌`);
      assert.match(cardOf(id), /<strong class="guide-hot">/, `${p.rel} ${id} 應有紅字標示`);
    }
    assert.match(cardOf("rule-penlight"), /<span class="hn-art" aria-hidden="true"><span class="hl-lamp-stick hn-stick"/, `${p.rel} 手燈那條應是會換色的手燈`);
    for (const [id] of rules) assert.equal(/<a\s/.test(cardOf(id)), false, `${p.rel} ${id} 這頁的規定卡不應是連結`);
    // 文案的 ** 記號不能漏到頁面、結構化資料
    assert.equal(h.includes("**"), false, `${p.rel} 不應有沒轉換的 ** 記號`);
    // 望遠鏡：所有場次都不能帶，不寫成只限日本場
    assert.equal(/日本場|海外|in Japan|Overseas|国内公演|海外公演/.test(cardOf("rule-binoculars")), false, `${p.rel} 望遠鏡規定不應限定日本場`);
    // 出發檢查清單：首頁同一張門票（票根＋READY! 章）；看座位那項後面接 3D 場館的連結
    assert.match(h, /<div class="home-note is-prep guide-check" data-check-key="guide-check"/, `${p.rel} 出發檢查清單應是首頁那張門票`);
    assert.equal(h.includes('<span class="hn-stamp">READY!</span>'), true, `${p.rel} 門票應有 READY! 章`);
    assert.match(h, /data-check="seat"[\s\S]*?<\/label><a class="guide-check-link" href="venue\/ariake-arena\/">/, `${p.rel} 看座位那項應連到 3D 場館`);
    // 應援動作：八張動作卡都有圖示，節奏圖（亮的格）跟 data-hits 一致
    assert.equal((h.match(/<span class="gt-ico"><svg aria-hidden="true"><use href="#i-/g) || []).length, 8, `${p.rel} 每張動作卡都應有圖示`);
    for (const m of h.matchAll(/data-hits="([01]{4})"[^>]*>[\s\S]*?<span class="try-mini" aria-hidden="true">([\s\S]*?)<\/span>/g)) {
      assert.equal([...m[2].matchAll(/<i( class="on")?><\/i>/g)].map(x => (x[1] ? "1" : "0")).join(""), m[1], `${p.rel} 節奏圖應跟 data-hits 一致`);
    }
    // 找歌、篩選交給歌曲練習頁：這頁不應再有搜尋框、篩選膠囊、檢視切換、大型歌單表
    for (const bad of ['id="guideQ"', 'type="search"', "data-fc=", "data-fa=", "data-fk=", "data-view=", 'class="guide-item"', 'id="guideList"', 'id="guidePlay"']) {
      assert.equal(h.includes(bad), false, `${p.rel} 不應再有重複的歌單工具：${bad}`);
    }
    // 手燈顏色：涵蓋全部已確認曲目（必含 sitemap 全部可索引應援曲，並保留自由搖曲目供查色），每首只出現一次
    const ids = [...h.matchAll(/<a class="guide-pill-song(?: is-must)?" href="song\/([^/]+)\/"/g)].map(m => m[1]);
    assert.equal(new Set(ids).size, ids.length, `${p.rel} 手燈顏色不應重複`);
    assert.ok(indexableIds.every(id => ids.includes(id)), `${p.rel} 手燈顏色應涵蓋全部可索引應援曲`);
    assert.ok(ids.length >= indexableIds.length, `${p.rel} 手燈顏色曲數應不小於可索引曲數`);
    assert.equal(ids.includes("renaesaiban") || ids.includes("gerende"), false, `${p.rel} 手燈顏色不應包含整理中或未發行的歌`);
    // 一個主色一張卡，照 PEN_ORDER 排，每張有可直接連結的 id、一支那個顏色的手燈
    const rowTags = [...h.matchAll(/<section class="guide-color" id="([\w-]+)" data-g="([^"]+)"/g)].map(m => ({ id: m[1], k: m[2] }));
    const rowKeys = rowTags.map(c => c.k);
    assert.ok(rowKeys.length >= 5, `${p.rel} 應有多張色卡`);
    assert.equal((h.match(/<div class="guide-wall">/g) || []).length, 1, `${p.rel} 色卡應排在同一面牆`);
    assert.deepEqual(rowKeys.filter(k => k !== "none"), ["青", "水", "白", "赤", "桃", "紫", "橙", "黄", "緑", "彩"].filter(k => rowKeys.includes(k)), `${p.rel} 色卡應照 PEN_ORDER 排`);
    assert.equal(new Set(rowTags.map(c => c.id)).size, rowTags.length, `${p.rel} 色卡 id 不應重複`);
    assert.equal((h.match(/<span class="gc-stick" aria-hidden="true"><\/span>/g) || []).length, rowTags.length, `${p.rel} 每張色卡都應有一支手燈`);
    // 必練曲在膠囊上有星號（螢幕閱讀器念出「必練」）
    assert.ok((h.match(/class="guide-pill-song is-must"/g) || []).length >= 5, `${p.rel} 必練曲應有標記`);
    // 主標：一行大標（h1 後半留給螢幕閱讀器）＋一句說明＋5 片伸縮展開式畫廊輪播；頁尾不再重複放導流
    const hero = h.match(/<section class="(?:stage-hero )?guide-hero[^"]*"[\s\S]*?<\/section>/)[0];
    assert.match(hero, /<h1 id="guideH">[^<]+<span class="sr-only">[^<]+<\/span><\/h1>\s*<p class="guide-lead">/, `${p.rel} 主標應是一行大標＋給螢幕閱讀器的後半，底下一句說明`);
    assert.equal(/guide-cta|tour-crumb/.test(hero), false, `${p.rel} 主標不應再有按鈕、麵包屑`);
    assert.equal((hero.match(/class="ge-panel /g) || []).length, 5, `${p.rel} 主標應有 5 片伸縮展開式畫廊面板`);
    assert.equal(/guide-foot-cta|tour-foot-cta/.test(h), false, `${p.rel} 頁尾不應再重複放導流連結`);
  }

  const llms = fs.readFileSync(path.join(dir, "llms.txt"), "utf8");
  assert.equal(llms.includes("演唱會新手須知與全曲手燈顏色：https://ado.kuti.cc/guide/"), true, "llms.txt 應列出攻略頁");
  const homeHtml = fs.readFileSync(path.join(dir, "index.html"), "utf8");
  assert.match(homeHtml, /<nav class="bar-nav"[\s\S]*?data-nav="home" aria-current="page"[\s\S]*?href="songs\/"[\s\S]*?href="venue\/"[\s\S]*?href="guide\/"[\s\S]*?href="tour\/utattemita-2027\/"/, "頂欄導覽應含首頁、歌曲練習、3D 場館、新手須知與 2027 巡迴連結");
  assert.equal(fs.readFileSync(path.join(dir, "tour/utattemita-2027/index.html"), "utf8").includes('class="tint-link guide-entry-link" href="guide/"'), true, "巡演頁常見問題旁應連到攻略頁");
  assert.equal(fs.readFileSync(path.join(dir, "song/show/index.html"), "utf8").includes('<a href="guide/">'), true, "歌曲頁頁尾應連到攻略頁");

  // 英文版：首頁 description、歌曲頁 <title> 不超過 Google 顯示長度
  const enHome = metaOf(fs.readFileSync(path.join(dir, "en/index.html"), "utf8"));
  assert.ok(enHome.desc.length <= 155, `en/index.html description ${enHome.desc.length} 字超過 155`);
  assert.ok(enHome.title.length <= 60, `en/index.html <title> ${enHome.title.length} 字超過 60`);
  const longEn = fs.readdirSync(path.join(dir, "en/song")).map(id => metaOf(fs.readFileSync(path.join(dir, "en/song", id, "index.html"), "utf8")).title).filter(t => t.length > 60);
  assert.deepEqual(longEn, [], "英文歌曲頁 <title> 不應超過 60 字");
});

await test("預留曲目（#gerende）：顯示 #vstatus、#cardYt 不含 watch?v=、無空 ytimg 網址", async page => {
  await page.goto(BASE + "#gerende");
  await page.waitForFunction(() =>
    !document.getElementById("song").hidden &&
    /ゲレンデがとけるほど恋したい/.test(document.getElementById("sTitle")?.textContent || "") &&
    !document.getElementById("vstatus").hidden
  );
  assert.equal(await page.isVisible("#vstatus"), true);
  assert.ok((await page.textContent("#vmsg")).trim().length > 0, "#vmsg 應顯示尚未公開提示");
  const cardYtHref = await page.getAttribute("#cardYt", "href");
  assert.ok(!cardYtHref || !cardYtHref.includes("watch?v="), `#cardYt 不應含壞掉的 watch?v= 連結：${cardYtHref}`);
  assert.equal((await page.textContent("#cardYt")).trim(), "尚未公開");
  assert.equal(await page.isDisabled("#toolLoop"), true, "沒有歌詞的預留曲目應停用重複這句");
  const badImgs = await page.evaluate(() =>
    [...document.querySelectorAll("img[src]")].map(i => i.getAttribute("src")).filter(s => /ytimg\.com\/vi(?:_webp)?\/\//.test(s || ""))
  );
  assert.deepEqual(badImgs, [], "不應出現 https://i.ytimg.com/vi// 圖片網址");
});

await test("新收錄歌曲（#binks、#fairytale）：正常開啟且無 JS 錯誤", async page => {
  for (const [id, titlePat] of [["binks", "ビンクスの酒"], ["fairytale", "Fairytale"]]) {
    await page.goto(BASE + "#" + id);
    await page.waitForFunction(([sid, pat]) => {
      const re = new RegExp(pat);
      return !document.getElementById("song").hidden &&
        location.hash === "#" + sid &&
        re.test(document.getElementById("sTitle")?.textContent || "") &&
        window.__yt && window.__ytReady &&
        (document.querySelector("#lines .empty") !== null || document.querySelectorAll("#lines .ln").length > 0);
    }, [id, titlePat]);
    assert.equal(await page.isVisible("#song"), true);
  }
});

await test("巡演專頁（tour/utattemita-2027/）：首頁橫幅導流、倒數到秒、練習進度、外觀切換、各場歌單分 Day、一鍵開練", async page => {
  await page.goto(BASE);
  // 主站記的練習次數：巡演頁要數得出預熱練了幾首、封面打勾
  await page.evaluate(() => localStorage.setItem("practice-count", JSON.stringify({ unravel: 2, aishite: 1 })));
  assert.equal(await page.isVisible("#tourBanner a.tour-banner"), true, "首頁應顯示巡演預習橫幅");
  // 開演倒數：天、時、分都有數字，不顯示秒；是主視覺右上角的浮空膠囊
  await page.waitForFunction(() => /^\d+$/.test(document.getElementById("tcdD").textContent) && /^\d\d$/.test(document.getElementById("tcdM").textContent));
  assert.equal(await page.locator("#tcdS").count(), 0, "倒數只到分");
  const pos = await page.evaluate(() => {
    const b = document.getElementById("tourBanner"), h = document.querySelector(".hero"), r = b.getBoundingClientRect(), hr = h.getBoundingClientRect();
    const bar = document.getElementById("bar").getBoundingClientRect();
    return { inside: h.contains(b), heroTop: hr.top, belowBar: r.top - bar.bottom, right: document.documentElement.clientWidth - r.right, wide: innerWidth >= 1000 };
  });
  assert.ok(pos.inside, "倒數膠囊應在主視覺裡");
  assert.ok(Math.abs(pos.heroTop) <= 1, `頂欄應蓋在主視覺上（主視覺從頁面最頂端開始），差 ${pos.heroTop}px`);
  // 電腦版：貼著畫面右邊（留一段空隙）、在頂欄底下
  if (pos.wide) assert.ok(pos.belowBar >= 8 && pos.belowBar < 40 && pos.right > 16 && pos.right < 80, `倒數膠囊應在主視覺右上角：離頂欄 ${pos.belowBar}、離右邊 ${pos.right}`);
  await page.click("#tourBanner a.tour-banner");
  await page.waitForURL("**/tour/utattemita-2027/");
  assert.match(await page.textContent("#tourH"), /歌ってみたツアー2027/);
  // 開演倒數：還有場次沒演完時顯示，天、時、分、秒都是數字（翻牌數字一位一格）
  const hasUpcoming = await page.evaluate(() => JSON.parse(document.getElementById("tourCountData").textContent).shows.some(s => Date.now() < Date.parse(s.at) + 4 * 3600e3));
  if (hasUpcoming) {
    await page.waitForFunction(() => !document.getElementById("tourCount").hidden && /^\d{2,}$/.test(document.querySelector('.tc-odo[data-u="s"]').textContent));
    assert.match(await page.textContent('.tc-odo[data-u="d"]'), /^\d{2,}$/, "倒數的天數應是數字");
    assert.equal(await page.locator(".ly-item.is-next, .ly-item.is-today, .ly-item.is-live").count(), 1, "應只有一場標成下一場／今天／開演中");
    // 吊繩那排一開始停在下一場（或今天、開演中那場）
    assert.equal(await page.evaluate(() => document.querySelector(".ly-dot.is-on").dataset.go), await page.evaluate(() => String([...document.querySelectorAll(".ly-item")].findIndex(el => /is-(next|today|live)/.test(el.className)))), "吊繩那排應停在下一場");
  }
  // 練習進度：練過的歌封面打勾、這組練過幾首、主視覺上的預熱進度
  await page.waitForFunction(() => document.querySelector('#group-album-1 [data-song="unravel"]').classList.contains("is-played"));
  assert.equal(await page.locator('#group-album-1 [data-song="kamippoina"].is-played').count(), 0, "沒練過的歌不打勾");
  assert.match(await page.textContent("#group-album-1 .tour-gprog"), /2/, "01 翻唱專輯應顯示練過 2 首");
  assert.equal(await page.isVisible("#tourProg"), true, "預熱標題旁應顯示練了幾首");
  assert.match(await page.textContent("#tourProg"), /2/);
  assert.equal(await page.locator("#group-recent-covers .tour-gprog:not([hidden])").count(), 0, "一首都沒練的組不顯示練過幾首");
  assert.equal(await page.locator("#tourLanyard .ly-item").count(), 6, "吊繩上應掛 6 場");
  assert.equal(await page.locator("#notice .hnc-slide").count(), 5, "官方公告須知 3D 輪播應顯示 5 張切角通行證卡");
  assert.equal(await page.locator("#notice .hnc-slide .al-plush.ap-guide").count(), 5, "須知輪播每張卡應含像素 Ado 裝扮");
  assert.match(await page.getAttribute("#notice .tour-notice-src", "href") || "", /araRT8KnX2uFpwR4Btj8HZBN/, "須知右上角應連到 2026/12/26 官方公告原文");
  assert.equal(await page.locator('#tourLocal a[data-sec="notice"]').count(), 1, "本頁導覽應包含須知項目");
  assert.equal(await page.getAttribute(".tour-venue-3d", "href"), "venue/ariake-arena/", "東京有明場次應連到站內的 3D 場館頁");
  assert.equal(await page.getAttribute(".tour-venue-3d", "target"), null, "站內連結不開新分頁");
  assert.equal(await page.locator("#show-tokyo-2 .tour-day-label").textContent(), "Day 2", "同場館第二天應標 Day 2");
  // 翻滾轉環：等跨頁 View Transition 結束後再拖一下會轉（左右拖改變 rotateY），不會因為拖曳就進歌曲頁
  await page.waitForFunction(() => !document.documentElement.dataset.vt);
  const ringY = () => page.evaluate(() => +(/rotateY\((-?[\d.]+)deg\)/.exec(document.querySelector(".tb-ring").style.transform) || [0, 0])[1]);
  const tbBox = await page.locator("#tourTumble").boundingBox();
  const y0 = await ringY();
  await page.mouse.move(tbBox.x + tbBox.width / 2, tbBox.y + tbBox.height / 2);
  await page.mouse.down();
  await page.mouse.move(tbBox.x + tbBox.width / 2 + 160, tbBox.y + tbBox.height / 2, { steps: 8 });
  await page.mouse.up();
  assert.ok(Math.abs((await ringY()) - y0) > 20, "往右拖應轉動轉環");
  assert.match(page.url(), /\/tour\/utattemita-2027\/$/, "拖曳轉環不應進歌曲頁");
  // 通行證：點旁邊那張會滑到正中間；點正中間那張翻面（背面才可操作），Esc 翻回來
  await page.evaluate(() => document.getElementById("tourLanyard").scrollIntoView({ block: "center" }));
  await page.waitForFunction(() => {
    const el = document.querySelector("#show-osaka-1 .tour-pass");
    if (!el) return false;
    const r = el.getBoundingClientRect();
    const prev = window.__lyLastX;
    window.__lyLastX = r.left;
    return r.width > 0 && typeof prev === "number" && Math.abs(r.left - prev) < 0.5;
  });
  await page.click("#show-osaka-1 .tour-pass");
  await page.waitForFunction(() => document.querySelectorAll(".ly-dot")[2].classList.contains("is-on"));
  await page.click("#show-osaka-1 .ps-flip");
  await page.waitForFunction(() => document.querySelector("#show-osaka-1 .tour-pass").classList.contains("is-flipped"));
  assert.equal(await page.evaluate(() => document.querySelector("#show-osaka-1 .ps-back").inert), false, "翻面後背面可操作");
  assert.equal(await page.evaluate(() => document.querySelector("#show-osaka-1 .ps-front").inert), true, "翻面後正面不可操作");
  assert.equal(await page.evaluate(() => document.activeElement && document.activeElement.classList.contains("ps-unflip")), true, "用按鈕翻面後焦點應移到「翻回正面」");
  assert.equal(await page.getAttribute("#show-osaka-1 .tour-venue-3d", "href"), "venue/asue-arena-osaka/", "大阪場次背面應連到 3D 場館頁");
  // 看歌單（預估歌單）：直接顯示不模糊、不跳暴雷遮罩
  await page.click("#show-osaka-1 .ps-setbtn");
  await page.waitForFunction(() => document.getElementById("tourSetDlg").open && document.getElementById("tourSetDlg").classList.contains("is-open"));
  assert.equal(await page.evaluate(() => document.getElementById("tourSetDlg").classList.contains("is-spoiler")), false, "預估歌單不應觸發暴雷模糊");
  assert.equal(await page.evaluate(() => document.getElementById("tourSetVeil").hidden), true, "預估歌單不應顯示暴雷提醒遮罩");
  assert.equal(await page.evaluate(() => document.getElementById("tourSetBody").inert), false, "預估歌單曲目應可直接互動");
  assert.match(await page.getAttribute("#tourSetPlay", "href") || "", /songs\/#list=/, "預估歌單連播連結應直接可用");
  await page.click("#tourSetClose");
  await page.waitForFunction(() => !document.getElementById("tourSetDlg").open);
  // 看實際歌單（kind="real"）：開啟時必須先模糊並鎖住曲目與連播連結，按「先不要看」關閉，按「解除模糊」才解鎖；重開後再度模糊
  await page.evaluate(() => document.querySelector("#show-osaka-1 .ps-setbtn").setAttribute("data-kind", "real"));
  await page.click("#show-osaka-1 .ps-setbtn");
  await page.waitForFunction(() => document.getElementById("tourSetDlg").open && document.getElementById("tourSetDlg").classList.contains("is-spoiler"));
  assert.equal(await page.evaluate(() => document.getElementById("tourSetVeil").hidden), false, "實際歌單開啟時應顯示暴雷提醒遮罩");
  assert.equal(await page.evaluate(() => document.getElementById("tourSetBody").inert), true, "未解鎖前曲目區應為 inert（不可互動與聚焦）");
  assert.equal(await page.evaluate(() => document.getElementById("tourSetFoot").inert), true, "未解鎖前底欄應為 inert");
  assert.equal(await page.getAttribute("#tourSetPlay", "href"), null, "未解鎖前不應在連播按鈕露出曲目 ID 連結");
  assert.match(await page.textContent("#tourSetNote"), /暴雷/, "實際歌單標題列應顯示含暴雷提示");
  await page.click("#tourSetKeep");
  await page.waitForFunction(() => !document.getElementById("tourSetDlg").open);
  await page.click("#show-osaka-1 .ps-setbtn");
  await page.waitForFunction(() => document.getElementById("tourSetDlg").open && document.getElementById("tourSetDlg").classList.contains("is-spoiler"));
  await page.click("#tourSetReveal");
  await page.waitForFunction(() => !document.getElementById("tourSetDlg").classList.contains("is-spoiler"));
  assert.equal(await page.evaluate(() => document.getElementById("tourSetBody").inert), false, "點擊解鎖後曲目區應恢復可互動");
  assert.equal(await page.evaluate(() => document.getElementById("tourSetFoot").inert), false, "點擊解鎖後底欄應恢復可互動");
  assert.match(await page.getAttribute("#tourSetPlay", "href") || "", /songs\/#list=/, "解鎖後應恢復連播練習連結");
  await page.click("#tourSetClose");
  await page.waitForFunction(() => !document.getElementById("tourSetDlg").open);
  // 重開一次確認會重新上模糊鎖，再還原按鈕狀態
  await page.click("#show-osaka-1 .ps-setbtn");
  await page.waitForFunction(() => document.getElementById("tourSetDlg").open && document.getElementById("tourSetDlg").classList.contains("is-spoiler"));
  await page.click("#tourSetClose");
  await page.waitForFunction(() => !document.getElementById("tourSetDlg").open);
  await page.evaluate(() => document.querySelector("#show-osaka-1 .ps-setbtn").setAttribute("data-kind", "pred"));
  await page.keyboard.press("Escape");
  await page.waitForFunction(() => !document.querySelector("#show-osaka-1 .tour-pass").classList.contains("is-flipped"));
  await page.click("#tourLanyard .ly-next");
  await page.waitForFunction(() => document.querySelectorAll(".ly-dot")[3].classList.contains("is-on"));
  // 官方公告須知 3D 輪播：按鈕切到第 2 張、點分頁點回第 1 張
  await page.click('#tourNoticeCar [data-hnc-dir="1"]');
  assert.equal(await page.getAttribute("#tourNoticeCar .hnc-slide[data-idx='1']", "data-pos"), "center");
  await page.click('#tourNoticeCar [data-hnc-to="0"]');
  assert.equal(await page.getAttribute("#tourNoticeCar .hnc-slide[data-idx='0']", "data-pos"), "center");
  assert.equal(await page.locator("#warmup .tour-shelf").count(), 4, "預熱應有 4 排分組書架");
  const shelfIds = await page.evaluate(() => [...document.querySelectorAll("#warmup .tour-shelf")].map(el => el.id));
  assert.deepEqual(shelfIds, ["group-album-2", "group-recent-covers", "group-album-1", "group-hot-covers"], "預熱順序應為：翻唱專輯 2 → 近期翻唱 → 翻唱專輯 1 → 熱門翻唱");
  assert.equal(await page.locator("#tourWishlist .tour-wish-card").count(), 6, "站長私心想聽應列出 6 首");
  assert.equal(await page.locator('#tourWishlist [data-wish-text="Chandelier"]').count(), 1, "站長私心想聽應包含尚未收錄的 Chandelier");
  const encore = await page.evaluate(() => {
    const w = document.getElementById("tourWishlist"), body = document.querySelector("#tourWarm .wu-body");
    return { inSet: !!(body && body.contains(w) && body.lastElementChild === w), labels: [...w.querySelectorAll(".wu-no")].map(el => el.textContent) };
  });
  assert.ok(encore.inSet, "站長私心想聽應是預熱セトリ最後的 ENCORE 段");
  assert.deepEqual(encore.labels, ["EN1", "EN2", "EN3", "EN4", "EN5", "EN6"], "ENCORE 段編號應為 EN1–EN6");
  // 預熱＋更多翻唱＝本站全部翻唱，每首只出現一次
  const coverIds = await page.evaluate(() => [...document.querySelectorAll("#warmup a.wu-row[data-id], #covers .tile-a")].map(a => a.dataset.id));
  assert.equal(coverIds.length >= 80, true, "預熱＋更多翻唱應涵蓋所有翻唱曲");
  assert.equal(new Set(coverIds).size, coverIds.length, "同一首翻唱在頁面上不應重複出現");

  // 預熱セトリ：捲到第 3 組第一首，那首亮起來、上面的歌標成唱過，台下手燈換成那首的顏色，小膠囊寫第幾首
  await page.evaluate(() => { const a = document.querySelector('#group-album-1 .wu-row'); scrollTo(0, a.getBoundingClientRect().top + scrollY + a.offsetHeight / 2 - innerHeight * .5); });
  await page.waitForFunction(() => document.querySelector("#tourWarm .wu-li.is-on")?.dataset.song === "unravel");
  const unravelNo = await page.getAttribute('#group-album-1 .wu-row[data-id="unravel"]', "data-n");
  assert.equal(await page.locator("#tourWarm .wu-li.is-past").count(), Number(unravelNo) - 1, "亮起來那首之前的歌應標成唱過");
  assert.equal(await page.evaluate(() => document.getElementById("tourWarm").style.getPropertyValue("--wc")), (await page.getAttribute('.wu-row[data-id="unravel"]', "data-cols")).split(",")[0], "手燈海應換成那首的手燈色");
  assert.match(await page.textContent("#tourWarm .wu-hud-n"), new RegExp(`^${String(unravelNo).padStart(2, "0")} / \\d+`), "小膠囊應寫第幾首");
  // 滑鼠指到別首：那首亮起來、MV 封面跟著游標出來
  await page.hover('#group-album-1 .wu-row[data-id="aishite"] .wu-t');
  await page.waitForFunction(() => document.querySelector("#tourWarm .wu-li.is-on")?.dataset.song === "aishite" && document.querySelector(".wu-peek").classList.contains("is-show"));
  assert.match(await page.getAttribute(".wu-peek img", "src"), /i\.ytimg\.com\/vi(?:_webp)?\/.+\/mqdefault\.(?:jpg|webp)/, "封面應是那首的 MV 縮圖");
  await page.mouse.move(5, 5);
  // 主視覺往下捲會內縮（--hp > 0）
  assert.ok(await page.evaluate(() => parseFloat(document.querySelector(".tour-hero-band").style.getPropertyValue("--hp")) > .9), "捲過主視覺後應內縮完");
  // 02 近期翻唱最前面應為最新的翻唱曲（badapple、brain、andjuly）
  const firstThree02 = await page.evaluate(() => [...document.querySelectorAll("#shelf-recent-covers a.wu-row")].slice(0, 3).map(a => a.dataset.id));
  assert.deepEqual(firstThree02, ["badapple", "brain", "andjuly"], "02 應依日期由新到舊排在前面");

  // 本頁導覽：點「更多翻唱」會捲到那段並亮起，黏在頂欄下（不蓋住段落標題）
  await page.click('#tourLocal a[data-sec="covers"]');
  await page.waitForFunction(() => document.querySelector('#tourLocal a[data-sec="covers"]').classList.contains("is-active"));
  await page.waitForFunction(() => Math.abs(document.getElementById("covers").getBoundingClientRect().top - document.getElementById("tourLocal").getBoundingClientRect().bottom - 20) < 6);
  assert.equal(await page.evaluate(() => document.getElementById("tourLocal").classList.contains("is-stuck")), true, "捲下來後本頁導覽應黏在頂欄下");
  assert.equal(await page.evaluate(() => [...document.querySelectorAll("details.tour-day")].some(d => d.open)), false, "各場歌單預設應收合");

  // 頂欄外觀與語言切換在巡演獨立頁正常運作
  await page.click("#barMenuBtn");
  await page.waitForFunction(() => !document.getElementById("barMenuPop").hidden);
  await page.click('#themePop [data-theme-pick="light"]');
  assert.equal(await page.evaluate(() => document.documentElement.dataset.theme), "light");
  assert.equal(await page.getAttribute('#langPop [data-lang-link="ja"]', "href"), "jp/tour/utattemita-2027/");

  // 從巡演頁點歌卡片進歌曲獨立頁 → 上一首／下一首應照該排書架順序走，點上一步應回到巡演頁
  await page.click('#shelf-recent-covers a[data-id="hibana"]');
  await page.waitForURL("**/song/hibana/");
  await page.waitForFunction(() => document.querySelectorAll("#lines .ln").length > 0);
  assert.equal(await page.getAttribute("#nextSong", "href"), "song/charles/", "從巡演書架進來的下一首應接同一排的下一首〈シャルル〉");
  await page.click(".songbar a.ib");
  await page.waitForFunction(() => location.pathname.endsWith("/tour/utattemita-2027/"));

  // 「練這組」一按就從清單第一首開始練，下一首照清單走；切下一首後按上一步也應回到巡演頁
  await page.click("#group-album-1 .tour-play");
  await page.waitForFunction(() => location.hash === "#unravel" && !document.getElementById("song").hidden);
  assert.match(await page.getAttribute("#nextSong", "href") || "", /aishite/, "下一首應照清單接〈愛して愛して愛して〉");
  await page.click("#nextSong");
  await page.waitForFunction(() => location.hash === "#aishite");
  await page.click(".songbar a.ib");
  await page.waitForFunction(() => location.pathname.endsWith("/tour/utattemita-2027/"));

  // 外部直接開歌曲頁（無站內 referrer）→ 按上一步應導到歌曲練習頁
  const extPage = await page.context().newPage();
  await extPage.goto(BASE + "song/hibana/");
  await extPage.waitForFunction(() => document.querySelectorAll("#lines .ln").length > 0);
  assert.equal(await extPage.getAttribute(".songbar a.ib", "href"), "songs/");
  await extPage.click(".songbar a.ib");
  await extPage.waitForFunction(() => location.pathname === "/songs/" && !document.getElementById("home").hidden);
  await extPage.close();
});

await test("手機頂欄：站內導覽收進右上角漢堡，打開是滿版清單，目前這頁有標示，Esc 關", async page => {
  // 主站（app.js 打包）、新手須知（內嵌）、沉浸導覽列表（內嵌）各試一次
  for (const [url, cur] of [["songs/", "songs"], ["guide/", "guide"], ["venue/", "venue"]]) {
    await page.goto(BASE + url);
    assert.equal(await page.isVisible(".bar-nav-link"), false, `${url}：手機一進來不應看到導覽連結`);
    assert.equal(await page.getAttribute("#barNavBtn", "aria-expanded"), "false");
    await page.click("#barNavBtn");
    await page.waitForFunction(() => getComputedStyle(document.getElementById("barNav")).opacity === "1");
    const r = await page.evaluate(() => { const b = document.getElementById("barNav").getBoundingClientRect(); return [b.width, b.height, innerWidth, innerHeight]; });
    assert.ok(r[0] >= r[2] && r[1] >= r[3], `${url}：導覽清單要滿版：${r.join(",")}`);
    assert.equal(await page.getAttribute(`#barNav a[data-nav="${cur}"]`, "aria-current"), "page", `${url}：目前這頁要標示`);
    assert.ok(await page.isVisible('#barNav a[data-nav="tour"]'), `${url}：清單要看得到 2027 巡迴`);
    await page.keyboard.press("Escape");
    assert.equal(await page.evaluate(() => document.documentElement.classList.contains("nav-open")), false, `${url}：Esc 要關`);
  }
  // 點清單裡的連結會換頁
  await page.goto(BASE + "venue/");
  await page.click("#barNavBtn");
  await page.click('#barNav a[data-nav="songs"]');
  await page.waitForURL(/\/songs\/$/);
}, { viewport: { width: 375, height: 812 }, isMobile: true, hasTouch: true });

await test("電腦頂欄：導覽連結一排、沒有漢堡，設定鈕名稱講清楚", async page => {
  await page.goto(BASE + "songs/");
  assert.equal(await page.isVisible("#barNavBtn"), false, "電腦版不應有漢堡");
  assert.ok(await page.isVisible('.bar-nav a[data-nav="venue"]'), "電腦版頂欄看得到導覽連結");
  assert.equal(await page.getAttribute("#barMenuBtn", "aria-label"), "外觀、語言與手燈程式");
}, { viewport: { width: 1280, height: 900 } });

await test("巡演專頁（手機版面）：無橫向捲動、底部浮動導覽", async page => {
  for (const url of ["tour/utattemita-2027/", "en/tour/utattemita-2027/", "jp/tour/utattemita-2027/"]) {
    await page.goto(BASE + url);
    const [sw, cw] = await page.evaluate(() => [document.documentElement.scrollWidth, document.documentElement.clientWidth]);
    assert.ok(sw <= cw, `${url}：scrollWidth ${sw} > ${cw}`);
  }
  // 手機：主視覺還在畫面上時本頁導覽藏起來；捲過主視覺才從底部浮上來，點一段就捲過去、那顆亮起
  await page.goto(BASE + "tour/utattemita-2027/");
  assert.equal(await page.evaluate(() => document.getElementById("tourLocal").classList.contains("is-shown")), false, "一進頁面不應顯示底部導覽");
  await page.evaluate(() => document.getElementById("covers").scrollIntoView());
  await page.waitForFunction(() => document.getElementById("tourLocal").classList.contains("is-shown"));
  // 等它滑上來（彈簧動畫）
  await page.waitForFunction(() => innerHeight - document.getElementById("tourLocal").getBoundingClientRect().bottom >= 8);
  const dock = await page.evaluate(() => { const r = document.getElementById("tourLocal").getBoundingClientRect(); return { bottom: innerHeight - r.bottom, left: r.left, right: innerWidth - r.right }; });
  assert.ok(dock.bottom >= 8 && dock.left >= 8 && dock.right >= 8, `底部導覽應浮在畫面底部、兩邊留空：${JSON.stringify(dock)}`);
  await page.click('#tourLocal a[data-sec="faq"]');
  await page.waitForFunction(() => document.getElementById("faq").getBoundingClientRect().top < innerHeight / 2 && document.querySelector('#tourLocal a[data-sec="faq"]').classList.contains("is-active"));
}, { viewport: { width: 375, height: 812 }, isMobile: true, hasTouch: true });

await test("攻略＆手燈小抄（guide/）：首頁導流、規定在手燈顏色前、禁令卡、色卡可直接連結、無重複歌單工具、門票勾選蓋章、動作示範、膠囊進歌曲頁再返回、主標按鈕、外觀與語言", async page => {
  await page.goto(BASE);
  await page.click('#homeNotes a.tint-link[href="guide/"]');
  await page.waitForURL("**/guide/");
  assert.match(await page.textContent("#guideH"), /新手須知/);

  // 畫面上 #rules 在 #colors 上面，#colors 在 #faq 上面；最常踩雷的兩條規定排最前面、是禁止標誌
  const tops = await page.evaluate(() => ["rules", "colors", "faq"].map(id => document.getElementById(id).getBoundingClientRect().top + scrollY));
  assert.ok(tops[0] < tops[1] && tops[1] < tops[2], `區塊順序應為 #rules → #colors → #faq：${tops}`);
  assert.equal(await page.locator("#rules .guide-rule").count(), 5);
  assert.deepEqual(await page.$$eval("#rules .guide-rule.is-warn", els => els.map(e => e.id)), ["rule-photo", "rule-binoculars"]);
  assert.equal(await page.isVisible("#rule-photo .hn-sign"), true, "禁令卡應有禁止標誌");

  // 找歌、篩選交給歌曲練習頁：沒有搜尋框、篩選膠囊、檢視切換、大型歌單表
  assert.equal(await page.locator('main input:not([type="checkbox"]), main [type="search"], [data-fc], [data-fa], [data-fk], [data-view], .guide-item, #guideList, #guidePlay').count(), 0, "攻略頁不應有重複的找歌工具");

  // 手燈顏色：每張色卡的膠囊數＝卡頭曲數，總數＝全部可索引的歌（每首只出現一次）
  const wall = await page.evaluate(() => [...document.querySelectorAll("#colors .guide-color")].map(c => ({ g: c.dataset.g, n: parseInt(c.querySelector("h3 .count").textContent, 10), ids: [...c.querySelectorAll("a.guide-pill-song")].map(a => a.dataset.id) })));
  assert.ok(wall.length >= 5, "應有多張色卡");
  assert.ok(wall.every(c => c.ids.length === c.n && c.n > 0), "每張色卡的曲數應與膠囊數一致");
  const allIds = wall.flatMap(c => c.ids);
  assert.equal(new Set(allIds).size, allIds.length, "每首歌只出現一次");
  const indexable = await page.evaluate(() => fetch("sitemap.xml").then(r => r.text())).then(x => [...x.matchAll(/<loc>https:\/\/ado\.kuti\.cc\/song\/([^/]+)\/<\/loc>/g)].map(m => m[1]));
  assert.ok(indexable.every(id => allIds.includes(id)), "手燈顏色應涵蓋全部可索引應援曲");
  // 主色：膠囊所在的卡＝那首歌的第一個手燈色；迷你色點只放「其他」顏色
  const blue = wall.find(c => c.g === "青");
  assert.ok(blue && blue.ids.includes("usseewa"), "うっせぇわ（青赤）應在藍色那張卡");
  assert.equal(await page.locator('#colors a.guide-pill-song[data-id="usseewa"] .guide-pill-dots i').count(), 1, "雙色歌只帶一顆其他顏色的迷你色點");

  // 門票：勾一項 → 寫「已完成 1／9」、出現全部重勾；全部勾完 → 蓋 READY! 章；全部重勾 → 回到 0
  await page.evaluate(() => localStorage.removeItem("guide-check"));
  await page.reload();
  const prog = () => page.textContent(".guide-check [data-check-prog]");
  assert.match(await prog(), /0/);
  await page.locator('.guide-check label:has(input[data-check="strap"])').click();
  assert.match(await prog(), /1/);
  assert.equal(await page.isVisible(".guide-check [data-check-reset]"), true, "勾了之後應出現全部重勾");
  const boxes = page.locator(".guide-check input[data-check]");
  for (let i = 0; i < await boxes.count(); i++) if (!(await boxes.nth(i).isChecked())) await page.locator(".guide-check .home-check label").nth(i).click();
  assert.equal(await page.evaluate(() => document.querySelector(".guide-check").classList.contains("is-ready")), true, "全部勾完應蓋 READY! 章");
  await page.click(".guide-check [data-check-reset]");
  assert.match(await prog(), /0/);
  assert.equal(await page.evaluate(() => document.querySelector(".guide-check").classList.contains("is-ready") || !!localStorage.getItem("guide-check")), false, "全部重勾後應清掉章和勾選紀錄");

  // 應援動作：點「拍手」→ 那張卡按下、說明換成那個動作；再點一次停下
  const off = page.locator('[data-try-act="clap"]');
  await page.locator('[data-try-sound]').click();
  await off.click();
  assert.equal(await off.getAttribute("aria-pressed"), "true");
  assert.notEqual(await page.textContent(".try-cap"), await page.getAttribute(".try-cap", "data-idle"), "點了動作，說明應換成那個動作");
  await off.click();
  assert.equal(await off.getAttribute("aria-pressed"), "false", "再點一次應停下");

  // 色卡可以直接連結：#color-red 捲到紅色那張
  await page.goto(BASE + "guide/#color-red");
  await page.waitForFunction(() => Math.abs(document.getElementById("color-red").getBoundingClientRect().top) < innerHeight / 2);

  // 點膠囊直接進那首的 MV 同步練習頁；瀏覽器上一頁、歌曲頁返回鈕都回到攻略頁
  await page.click('#colors a.guide-pill-song[data-id="usseewa"]');
  await page.waitForURL("**/song/usseewa/");
  await page.waitForFunction(() => document.querySelectorAll("#lines .ln").length > 0);
  await page.goBack();
  await page.waitForFunction(() => location.pathname.endsWith("/guide/"));
  await page.click('#colors a.guide-pill-song[data-id="usseewa"]');
  await page.waitForURL("**/song/usseewa/");
  await page.waitForFunction(() => document.querySelectorAll("#lines .ln").length > 0);
  await page.click(".songbar a.ib");
  await page.waitForFunction(() => location.pathname.endsWith("/guide/"));

  // 外觀切換、語言連結
  await page.click("#barMenuBtn");
  await page.waitForFunction(() => !document.getElementById("barMenuPop").hidden);
  await page.click('#themePop [data-theme-pick="light"]');
  assert.equal(await page.evaluate(() => document.documentElement.dataset.theme), "light");
  assert.equal(await page.getAttribute('#langPop [data-lang-link="en"]', "href"), "en/guide/");
  assert.equal(await page.getAttribute('#langPop [data-lang-link="ja"]', "href"), "jp/guide/");
  await page.click("#barMenuBtn");
  await page.click('#langPop [data-lang-link="en"]');
  await page.waitForURL("**/en/guide/");
  assert.match(await page.textContent("#guideH"), /Beginner Guide/);
  assert.equal(await page.getAttribute('#langPop [data-lang-link="zh"]', "href"), "../guide/");
  await page.click('#colors a.guide-pill-song[data-id="usseewa"]');
  await page.waitForURL("**/en/song/usseewa/");
});

await test("攻略＆手燈小抄（手機版面）：三語無橫向捲動、規定一欄、動作卡兩欄、色卡一欄、主標輪播不重疊", async page => {
  for (const url of ["guide/", "en/guide/", "jp/guide/"]) {
    await page.goto(BASE + url);
    const [sw, cw] = await page.evaluate(() => [document.documentElement.scrollWidth, document.documentElement.clientWidth]);
    assert.ok(sw <= cw, `${url}：scrollWidth ${sw} > ${cw}`);
    const r = await page.evaluate(() => {
      const cw = document.documentElement.clientWidth, cols = s => getComputedStyle(document.querySelector(s)).gridTemplateColumns.split(" ").length;
      const out = sel => [...document.querySelectorAll(sel)].filter(a => a.getBoundingClientRect().right > cw + 0.5).length;
      const leadBottom = document.querySelector(".guide-lead").getBoundingClientRect().bottom;
      const trackRect = document.getElementById("geTrack").getBoundingClientRect();
      const collapsedHidden = [...document.querySelectorAll(".ge-panel:not(.is-open) .ge-content")].every(c => getComputedStyle(c).visibility === "hidden");
      return {
        cols: [cols(".guide-rules"), cols(".guide-try"), cols(".guide-try-btns")],
        wallCols: getComputedStyle(document.querySelector(".guide-wall")).columnCount,
        over: out(".guide-hero, .guide-rule, .guide-check, .guide-try-btn, .guide-color, .guide-pill-song"),
        trackClear: trackRect.top >= leadBottom - 1,
        stackInView: trackRect.bottom <= innerHeight + 4,
        collapsedHidden,
        docH: document.documentElement.scrollHeight
      };
    });
    assert.deepEqual(r.cols, [1, 1, 2], `${url}：手機規定一欄、舞台和動作卡上下排、動作卡兩欄：${r.cols}`);
    assert.equal(r.wallCols, "1", `${url}：手機色卡應排成一欄`);
    assert.equal(r.over, 0, `${url}：有卡片、膠囊或對話泡泡超出畫面`);
    assert.equal(r.trackClear, true, `${url}：主標疊紙不應壓到引文`);
    assert.equal(r.stackInView, true, `${url}：手機 375×812 首屏應完整呈現五片直向疊紙`);
    assert.equal(r.collapsedHidden, true, `${url}：收合片內文應為 visibility:hidden 避免鍵盤 Tab 聚焦`);
    // 點擊第 3 片展開：頁高不變
    await page.locator(".ge-panel").nth(2).locator(".ge-spine").click();
    const docHAfter = await page.evaluate(() => document.documentElement.scrollHeight);
    assert.equal(docHAfter, r.docH, `${url}：手機直向疊紙切換時頁高不應跳動`);
  }
}, { viewport: { width: 375, height: 812 }, isMobile: true, hasTouch: true });

await test("攻略＆手燈小抄（桌機版面）：規定兩張禁令＋三張、門票票根在左、舞台｜動作卡、色卡兩欄、常見問題左右兩欄、左緣一致", async page => {
  for (const url of ["guide/", "en/guide/"]) {
    await page.goto(BASE + url);
    const r = await page.evaluate(() => {
      const box = e => e.getBoundingClientRect(), cols = el => getComputedStyle(el).gridTemplateColumns.split(" ").length;
      // 現場規定：跟首頁一樣，第一排兩張禁令、第二排三張
      const rows = {};
      for (const c of document.querySelectorAll("#rules .guide-rule")) { const t = Math.round(box(c).top); rows[t] = (rows[t] || 0) + 1; }
      const ruleRows = Object.keys(rows).sort((a, b) => a - b).map(k => rows[k]);
      const stub = box(document.querySelector(".guide-check .hn-stub")), ticket = box(document.querySelector(".guide-check .hn-ticket"));
      const stage = box(document.querySelector(".guide-try-stage")), btns = box(document.querySelector(".guide-try-btns"));
      // 主標標題、展開畫廊軌道、各段標題和內容、常見問題左欄的左緣都是同一條
      const lefts = [".guide-hero-txt", "#geTrack", "#rules .home-head", ".guide-rules", "#check .home-head", ".guide-check", "#try .home-head", ".guide-try", "#colors .home-head", ".guide-wall", ".faq-side"].map(s => Math.round(box(document.querySelector(s)).left));
      return {
        ruleRows,
        ticketSide: stub.right <= ticket.left + 1,
        checkCols: cols(document.querySelector(".guide-check .home-check")),
        trySide: stage.right <= btns.left,
        btnCols: cols(document.querySelector(".guide-try-btns")),
        cardLefts: new Set([...document.querySelectorAll(".guide-color")].map(c => Math.round(box(c).left))).size,
        faqCols: cols(document.getElementById("faq")),
        lefts,
        panelCount: document.querySelectorAll("#geTrack .ge-panel").length
      };
    });
    assert.deepEqual(r.ruleRows, [2, 3], `${url}：規定應是兩張禁令一排、其他三張一排：${r.ruleRows}`);
    assert.equal(r.ticketSide, true, `${url}：門票的票根應在勾選清單左邊`);
    assert.equal(r.checkCols, 2, `${url}：勾選清單應兩欄`);
    assert.equal(r.trySide, true, `${url}：舞台卡應在動作卡左邊`);
    assert.equal(r.btnCols, 2, `${url}：動作卡應兩欄`);
    assert.equal(r.cardLefts, 2, `${url}：色卡應排成兩欄`);
    assert.equal(r.faqCols, 2, `${url}：常見問題應是左標題｜右對話`);
    assert.equal(new Set(r.lefts).size, 1, `${url}：主標和各段左緣應一致：${r.lefts}`);
    assert.equal(r.panelCount, 5, `${url}：桌機主標應有 5 片伸縮展開式畫廊面板`);
  }
}, { viewport: { width: 1280, height: 900 } });

await test("無障礙（A11y）稽核：圖片 alt、按鈕名稱、表單標籤、跳轉連結與 axe-core", async page => {
  const axeMod = await import("@axe-core/playwright").catch(() => null);
  const AxeBuilder = axeMod?.AxeBuilder || axeMod?.default || null;
  if (!AxeBuilder) {
    if (process.env.CI) throw new Error("CI 環境必須載入 @axe-core/playwright 執行無障礙稽核");
    console.log("    (未安裝 @axe-core/playwright，執行內建 DOM A11y 稽核)");
  }

  const auditPage = async (label, { checkSkipLink = true } = {}) => {
    // 滑鼠移到角落：前一步點選單留下的游標位置，換頁後可能剛好停在某顆按鈕上，量到的是滑過時的顏色
    await page.mouse.move(0, 0);
    // 主視覺的字、搜尋建議選單打開時都會淡入；等會停的動畫播完再量對比，不然會量到半透明的字
    await page.waitForFunction(() => document.getAnimations().every(a => a.playState !== "running" || a.effect?.getTiming().iterations === Infinity));
    const issues = await page.evaluate(needSkip => {
      const errs = [];
      const isShown = el => {
        if (!el || el.closest("[hidden]")) return false;
        const st = getComputedStyle(el);
        if (st.display === "none" || st.visibility === "hidden") return false;
        const r = el.getBoundingClientRect();
        return r.width > 0 && r.height > 0;
      };
      for (const img of document.querySelectorAll("img")) {
        if (isShown(img) && !img.hasAttribute("alt")) errs.push(`img 缺少 alt: ${img.outerHTML.slice(0, 80)}`);
      }
      for (const btn of document.querySelectorAll("button")) {
        if (!isShown(btn)) continue;
        const labelText = (btn.getAttribute("aria-label") || "").trim();
        const labelledBy = (btn.getAttribute("aria-labelledby") || "").trim();
        const txt = (btn.textContent || "").trim();
        const imgAlt = [...btn.querySelectorAll("img[alt]")].map(i => i.alt.trim()).join("");
        if (!labelText && !labelledBy && !txt && !imgAlt) errs.push(`button 缺少無障礙名稱: ${btn.outerHTML.slice(0, 80)}`);
      }
      for (const inp of document.querySelectorAll("input, select, textarea")) {
        if (!isShown(inp) || inp.type === "hidden") continue;
        const id = inp.id;
        const hasFor = id && document.querySelector(`label[for="${CSS.escape(id)}"]`);
        const hasWrap = inp.closest("label");
        const hasAria = (inp.getAttribute("aria-label") || inp.getAttribute("aria-labelledby") || "").trim();
        if (!hasFor && !hasWrap && !hasAria) errs.push(`表單欄位缺少 label: ${inp.outerHTML.slice(0, 80)}`);
      }
      if (needSkip) {
        const skip = document.querySelector(".skip-link");
        if (!skip || skip.getAttribute("href") !== "#main" || !document.getElementById("main")) {
          errs.push("缺少有效的 .skip-link -> #main");
        }
      }
      return errs;
    }, checkSkipLink);
    assert.deepEqual(issues, [], `${label} A11y 問題：\n${issues.join("\n")}`);

    if (AxeBuilder) {
      const res = await new AxeBuilder({ page }).analyze();
      // 首頁主視覺輪播卡片的連結：卡片疊在一起時，axe 4.11+ 會把相鄰卡片的文字當成這張的可見文字，
      // 要求連結名稱逐字包含它。名稱「歌名，打開應援頁」已說明用途，這條只對它跳過。
      const decorative = n => n.target.some(t => /^a\[data-glass=/.test(t));
      const violations = res.violations
        .map(v => v.id === "label-content-name-mismatch" ? { ...v, nodes: v.nodes.filter(n => !decorative(n)) } : v)
        .filter(v => v.nodes.length);
      const bad = violations.filter(v => v.impact === "serious" || v.impact === "critical");
      assert.deepEqual(
        bad.map(v => `${v.id}(${v.impact}): ${v.nodes.map(n => n.target.join(" ")).slice(0, 3).join(", ")}`),
        [],
        `${label} axe-core serious/critical violations`
      );
    }
  };

  await page.goto(BASE + "songs/");
  await page.waitForFunction(() => document.querySelectorAll("#songList li.tile").length > 0);
  await auditPage("歌曲練習頁");
  await page.goto(BASE);
  await page.waitForFunction(() => document.querySelectorAll("#glass .glass-card").length > 0);
  await auditPage("首頁");

  await page.click("#barMenuBtn");
  await page.waitForFunction(() => !document.getElementById("barMenuPop").hidden);
  await auditPage("首頁（#barMenuPop 選單展開）");
  await page.keyboard.press("Escape");
  await page.waitForFunction(() => document.getElementById("barMenuPop").hidden);

  await page.fill("#q", "a");
  await page.waitForFunction(() => !document.getElementById("heroSuggest").hidden && document.querySelectorAll("#heroSuggestList .qs-item").length > 0);
  await auditPage("首頁（深色快速搜尋展開）");

  await page.click("#barMenuBtn");
  await page.click('#themePop [data-theme-pick="light"]');
  await page.waitForFunction(() => document.documentElement.dataset.theme === "light" && !document.documentElement.classList.contains("vt-theme"));
  await page.focus("#q");
  await page.fill("#q", "u");
  await page.waitForFunction(() => !document.getElementById("heroSuggest").hidden && document.querySelectorAll("#heroSuggestList .qs-item").length > 0);
  await auditPage("首頁（淺色快速搜尋展開）");

  await page.evaluate(() => localStorage.setItem("theme", "dark"));
  for (const [route, lbl] of [["en/", "英文首頁 en/"], ["jp/", "日文首頁 jp/"]]) {
    await page.goto(BASE + route);
    await page.waitForFunction(() => document.querySelectorAll("#glass .glass-card").length > 0);
    await auditPage(lbl);
  }

  await openSong(page, "#usseewa");
  await auditPage("歌曲頁 #usseewa");
  await page.click("#dockMore");
  await page.waitForFunction(() => document.getElementById("moreDlg").open);
  await auditPage("歌曲頁 #usseewa（#moreDlg 展開）");
  await page.keyboard.press("Escape");
  await page.waitForFunction(() => !document.getElementById("moreDlg").open);

  await page.goto(BASE + "#gerende");
  await page.waitForFunction(() =>
    !document.getElementById("song").hidden &&
    !document.getElementById("vstatus").hidden &&
    /ゲレンデがとけるほど恋したい/.test(document.getElementById("sTitle")?.textContent || "")
  );
  await auditPage("預留曲目頁 #gerende");

  // 攻略＆手燈小抄：深色、淺色各稽核一次（禁令那塊、色票表膠囊的對比都在裡面）
  await page.evaluate(() => localStorage.setItem("theme", "dark"));
  await page.goto(BASE + "guide/");
  await page.waitForFunction(() => document.documentElement.dataset.theme === "dark");
  await auditPage("攻略頁 guide/（深色）");
  await page.evaluate(() => localStorage.setItem("theme", "light"));
  await page.goto(BASE + "guide/");
  await page.waitForFunction(() => document.documentElement.dataset.theme === "light");
  await auditPage("攻略頁 guide/（淺色）");

  await page.evaluate(() => localStorage.setItem("theme", "dark"));
  await page.goto(BASE + "tour/utattemita-2027/");
  await page.waitForFunction(() => Boolean(document.getElementById("tourH")));
  await auditPage("巡演專頁 tour/utattemita-2027/");

  await page.goto(BASE + "venue/");
  await page.waitForFunction(() => document.querySelectorAll(".venue-card").length > 0);
  await auditPage("場館列表頁 venue/");

  await page.goto(BASE + "venue/ariake-arena/?seat=D-20-70");
  await page.waitForFunction(() => Boolean(document.getElementById("venueSeatName")?.textContent.trim()));
  await auditPage("3D 場館頁 venue/ariake-arena/", { checkSkipLink: false });
});

await test("Mobile-First SEO：手機直拿歌曲頁顯示速覽、時間軸與頁尾，首頁無 content-visibility 隱藏與巡演 JSON-LD 無 noindex", async page => {
  // 1. Static HTML checks: #lines has no span.k soup, tour ItemList has only indexable URLs
  const usseewaHtml = fs.readFileSync(path.join(dir, "song/usseewa/index.html"), "utf8");
  const linesMatch = usseewaHtml.match(/<div id="lines">([\s\S]*?)<\/div>\s*<\/div>/);
  assert.ok(linesMatch && linesMatch[1].length > 0, "dist/song/usseewa/index.html 應包含預渲染歌詞");
  assert.equal(linesMatch[1].includes('class="k"'), false, "靜態歌詞 HTML 不應包含逐字 span.k");
  assert.ok(usseewaHtml.includes('class="guide-cues"'), "歌曲頁應預渲染應援時間軸重點");

  const smText = fs.readFileSync(path.join(dir, "sitemap.xml"), "utf8");
  const smSet = new Set([...smText.matchAll(/<loc>(.*?)<\/loc>/g)].map(m => m[1]));
  const tourHtml = fs.readFileSync(path.join(dir, "tour/utattemita-2027/index.html"), "utf8");
  const tourLdMatch = tourHtml.match(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/);
  assert.ok(tourLdMatch, "巡演頁應有 JSON-LD");
  const tourGraph = JSON.parse(tourLdMatch[1])["@graph"] || [];
  const prepList = tourGraph.find(g => g["@type"] === "ItemList");
  assert.ok(prepList && Array.isArray(prepList.itemListElement) && prepList.itemListElement.length > 0);
  const leaked = prepList.itemListElement.map(x => x.url).filter(u => !smSet.has(u));
  assert.deepEqual(leaked, [], `巡演頁 JSON-LD ItemList 不應包含未收錄／noindex 網址：${leaked.slice(0, 5).join(", ")}`);

  // 1b. 巡演頁 6 場獨立 MusicEvent（含 location、各自獨立 #show- URL、無推算 endDate）、noindex 頁無 hreflang、首頁 9 條 FAQ 連結、3 座正式場館導覽
  const musicEvents = tourGraph.filter(g => g["@type"] === "MusicEvent");
  assert.equal(musicEvents.length, 6, `巡演頁應輸出 6 個獨立 MusicEvent，實際 ${musicEvents.length}`);
  const evUrls = new Set();
  for (const ev of musicEvents) {
    assert.ok(ev.location?.name && ev.location?.address?.addressCountry, "每個 MusicEvent 應含完整 location");
    assert.equal(ev.endDate, undefined, "未公布結束時間不應輸出推算的 endDate");
    assert.match(ev.url || "", /#show-/, `每個 MusicEvent 的 url 應指向獨立場次錨點：${ev.url}`);
    evUrls.add(ev.url);
  }
  assert.equal(evUrls.size, 6, "6 場 MusicEvent 的 url 應互不重複");

  const noidxSample = fs.readFileSync(path.join(dir, "song/kuchibashi/index.html"), "utf8");
  assert.ok(!/rel="alternate"\s+hreflang=/.test(noidxSample), "noindex 歌曲頁不應輸出 hreflang");
  // 1c. GSC 索引收斂檢查：自由搖薄頁、非主打英日歌曲頁、示意場館與英日單館頁皆標 noindex 且移出 sitemap；404 不含 meta refresh
  assert.equal(smSet.has("https://ado.kuti.cc/song/angelseek/"), false, "自由搖歌曲頁不應進入 sitemap");
  assert.equal(smSet.has("https://ado.kuti.cc/en/song/charles/"), false, "非主打英文歌曲頁不應進入 sitemap");
  assert.equal(smSet.has("https://ado.kuti.cc/en/song/usseewa/"), true, "主打必練曲英文頁應保留於 sitemap");
  assert.equal(smSet.has("https://ado.kuti.cc/venue/ariake-arena/"), true, "中文正式巡演場館頁應保留於 sitemap");
  assert.equal(smSet.has("https://ado.kuti.cc/venue/taipei-dome/"), false, "示意場館頁不應進入 sitemap");
  assert.equal(smSet.has("https://ado.kuti.cc/en/venue/ariake-arena/"), false, "英文單館頁不應進入 sitemap");
  for (const rel of ["song/angelseek/index.html", "en/song/charles/index.html", "jp/song/charles/index.html", "venue/taipei-dome/index.html", "en/venue/ariake-arena/index.html"]) {
    const h = fs.readFileSync(path.join(dir, rel), "utf8");
    assert.ok(h.includes('<meta name="robots" content="noindex, follow">'), `${rel} 應標記 noindex, follow`);
    assert.ok(!/rel="alternate"\s+hreflang=/.test(h), `${rel} 為 noindex 不應輸出 hreflang`);
  }
  const notFoundHtml = fs.readFileSync(path.join(dir, "404.html"), "utf8");
  assert.equal(/http-equiv="refresh"/i.test(notFoundHtml), false, "404.html 不應含 meta refresh=0 以免觸發 Soft-404");

  for (const homeFile of ["index.html", "en/index.html", "jp/index.html"]) {
    const hh = fs.readFileSync(path.join(dir, homeFile), "utf8");
    const faqLinks = [...hh.matchAll(/class="faq-song-link" href="song\/([^/]+)\/"/g)].map(m => m[1]);
    assert.equal(faqLinks.length, 9, `${homeFile} FAQ 第一題應連到 9 首推薦練習曲，實際 ${faqLinks.length}`);
  }

  for (const vid of ["ariake-arena", "asue-arena-osaka", "port-messe-nagoya"]) {
    const vh = fs.readFileSync(path.join(dir, `venue/${vid}/index.html`), "utf8");
    assert.ok(/class="venue-disclaimer venue-guide-note">[^<]{100,}</.test(vh), `${vid} 應含正式場館導覽文字`);
  }

  // 2. Portrait mobile rendering checks (Googlebot Smartphone 412x823)
  for (const [route, expectCues] of [
    ["song/usseewa/", true],
    ["en/song/freedom/", true],
    ["jp/song/hellosignals/", false]
  ]) {
    await page.goto(BASE + route);
    await page.waitForFunction(() => document.querySelectorAll("#lines .ln").length > 0);
    const metrics = await page.evaluate(() => {
      const inline = document.getElementById("songGuideInline");
      const foot = document.querySelector("footer");
      const cues = document.querySelectorAll("#songGuideInline .guide-cues-list li").length;
      const visLinks = [...document.querySelectorAll("a[href]")].filter(a => a.offsetParent !== null).length;
      return {
        sw: document.documentElement.scrollWidth,
        cw: document.documentElement.clientWidth,
        inlineDisp: inline ? getComputedStyle(inline).display : null,
        inlineH: inline ? inline.getBoundingClientRect().height : 0,
        footDisp: foot ? getComputedStyle(foot).display : null,
        footH: foot ? foot.getBoundingClientRect().height : 0,
        cues,
        visLinks
      };
    });
    assert.ok(metrics.sw <= metrics.cw, `${route} 手機版不應橫向溢位 (${metrics.sw} > ${metrics.cw})`);
    assert.notEqual(metrics.inlineDisp, "none", `${route} 手機版 #songGuideInline 不應隱藏`);
    assert.ok(metrics.inlineH > 100, `${route} 手機版 #songGuideInline 高度應 > 100 (${metrics.inlineH})`);
    assert.notEqual(metrics.footDisp, "none", `${route} 手機版 footer 不應隱藏`);
    assert.ok(metrics.footH > 100, `${route} 手機版 footer 高度應 > 100 (${metrics.footH})`);
    if (expectCues) assert.ok(metrics.cues > 0, `${route} 應顯示應援時間軸重點`);
    if (route === "song/usseewa/") assert.ok(metrics.visLinks >= 10, `手機版歌曲頁可見連結數應 >= 10，實際 ${metrics.visLinks}`);
  }

  // 3. Homepage FAQ & Footer have no content-visibility: auto skipping layout
  await page.goto(BASE);
  await page.waitForFunction(() => document.querySelectorAll("#glass .glass-card").length > 0);
  const homeCheck = await page.evaluate(() => {
    const faq = document.getElementById("faq");
    const foot = document.querySelector("footer");
    return {
      faqCv: faq ? getComputedStyle(faq).contentVisibility : null,
      footCv: foot ? getComputedStyle(foot).contentVisibility : null,
      faqTextLen: faq ? faq.innerText.trim().length : 0,
      footTextLen: foot ? foot.innerText.trim().length : 0
    };
  });
  assert.notEqual(homeCheck.faqCv, "auto", "#faq 不應設 content-visibility: auto");
  assert.notEqual(homeCheck.footCv, "auto", "footer 不應設 content-visibility: auto");
  assert.ok(homeCheck.faqTextLen > 50, "#faq 應有可見文字");
  assert.ok(homeCheck.footTextLen > 50, "footer 應有可見文字");
}, { viewport: { width: 412, height: 823 }, isMobile: true, hasTouch: true });

// 底部試聽條（js/preview.js）：Apple Music 的試聽音檔換成一段 16 秒的靜音 WAV
const silentWav = (() => {
  const rate = 8000, n = rate * 16, b = Buffer.alloc(44 + n, 128);
  b.write("RIFF", 0); b.writeUInt32LE(36 + n, 4); b.write("WAVEfmt ", 8); b.writeUInt32LE(16, 16); b.writeUInt16LE(1, 20); b.writeUInt16LE(1, 22);
  b.writeUInt32LE(rate, 24); b.writeUInt32LE(rate, 28); b.writeUInt16LE(1, 32); b.writeUInt16LE(8, 34); b.write("data", 36); b.writeUInt32LE(n, 40);
  return b;
})();
// 假的試聽音檔；有 Range 就回 206，瀏覽器才能跳到某一秒（換頁接著播要用）
const routeApple = ctx => ctx.route("https://audio-ssl.itunes.apple.com/**", route => {
  const m = /bytes=(\d+)-(\d*)/.exec(route.request().headers().range || "");
  if (!m) return route.fulfill({ contentType: "audio/wav", headers: { "accept-ranges": "bytes" }, body: silentWav });
  const a = +m[1], z = m[2] ? Math.min(+m[2], silentWav.length - 1) : silentWav.length - 1;
  return route.fulfill({ status: 206, contentType: "audio/wav", headers: { "accept-ranges": "bytes", "content-range": `bytes ${a}-${z}/${silentWav.length}` }, body: silentWav.subarray(a, z + 1) });
});
const pvState = page => page.evaluate(() => {
  const bar = document.getElementById("pvBar");
  if (!bar) return null;
  const r = bar.getBoundingClientRect();
  return { on: bar.classList.contains("is-on"), playing: bar.classList.contains("is-playing"), title: bar.querySelector(".pv-title").textContent, time: bar.querySelector(".pv-time").textContent, am: bar.querySelector(".pv-am").getAttribute("href"), h: r.height, bottom: r.bottom, top: r.top, iframes: bar.querySelectorAll("iframe").length };
});

await test("試聽條：歌曲練習頁按試聽鍵浮出細長條、歌名對、計時走、按別首換歌、停止會關", async (page, ctx) => {
  await routeApple(ctx);
  await page.goto(BASE + "songs/");
  await page.waitForFunction(() => document.querySelectorAll("#songList .pv-btn").length > 5);
  // 只有 Apple Music 有試聽的歌才有試聽鍵，鍵上帶 Apple 的音檔
  const btn = page.locator("#songList .pv-btn").first();
  const info = await btn.evaluate(b => ({ id: b.dataset.pv, t: b.dataset.pvT, src: b.dataset.pvSrc, label: b.getAttribute("aria-label") }));
  assert.match(info.src, /^https:\/\/audio-ssl\.itunes\.apple\.com\//, "試聽鍵應指向 Apple Music 試聽音檔");
  assert.ok(info.label.includes(info.t), "試聽鍵要有含歌名的名稱");
  await btn.scrollIntoViewIfNeeded();
  await btn.click({ force: true });
  await page.waitForFunction(() => document.getElementById("pvBar")?.classList.contains("is-playing"), null, { timeout: 8000 });
  let st = await pvState(page);
  assert.equal(st.on, true, "按試聽鍵後試聽條應出現");
  assert.equal(st.title, info.t, "試聽條歌名應是按的那首");
  assert.equal(st.iframes, 0, "試聽條不放 YouTube 播放器");
  assert.ok(st.h <= 72, `試聽條應是一條細長條（高 ${st.h}）`);
  assert.match(st.am, /^https:\/\/music\.apple\.com\/song\/\d+$/, "要有連到 Apple Music 的連結");
  assert.equal(await btn.getAttribute("aria-pressed"), "true", "正在試聽的鍵 aria-pressed=true");
  await page.waitForFunction(() => /^00:0[1-9] \/ 00:15$/.test(document.querySelector("#pvBar .pv-time").textContent));
  // 按別首：換歌，前一顆鍵恢復
  const btn2 = page.locator("#songList .pv-btn").nth(1);
  const t2 = await btn2.getAttribute("data-pv-t");
  await btn2.scrollIntoViewIfNeeded();
  await btn2.click({ force: true });
  st = await pvState(page);
  assert.equal(st.title, t2, "按別首要換成那首");
  assert.equal(await btn.getAttribute("aria-pressed"), "false");
  // 停止
  await page.click("#pvBar .pv-stop");
  await page.waitForFunction(() => !document.getElementById("pvBar").classList.contains("is-on"));
  assert.equal(await btn2.getAttribute("aria-pressed"), "false", "停止後試聽鍵恢復");
  await page.waitForFunction(() => document.getElementById("pvBar").inert, null, { timeout: 2000 });
});

await test("試聽條：巡演頁、新手須知頁也能試聽；手機版墊在底部導覽上面", async (page, ctx) => {
  await routeApple(ctx);
  await page.goto(BASE + "guide/");
  assert.ok(await page.locator(".guide-pills .pv-btn").count() > 10, "新手須知的歌名膠囊應有試聽鍵");
  await page.goto(BASE + "tour/utattemita-2027/");
  const btn = page.locator(".wu-li .pv-btn, .tour-wall .pv-btn").first();
  assert.ok(await page.locator(".pv-btn").count() > 5, "巡演頁應有試聽鍵");
  const t = await btn.getAttribute("data-pv-t");
  await btn.scrollIntoViewIfNeeded();
  await page.evaluate(() => scrollBy(0, 1));
  await btn.click({ force: true });
  await page.waitForFunction(() => document.getElementById("pvBar")?.classList.contains("is-on"));
  await page.waitForFunction(() => {
    const bar = document.getElementById("pvBar");
    if (!bar) return false;
    const br = bar.getBoundingClientRect();
    const el = document.getElementById("tourLocal");
    if (!el) return br.bottom <= innerHeight && br.top > 400;
    const r = el.getBoundingClientRect(), cs = getComputedStyle(el);
    const navVisible = cs.position === "fixed" && +cs.opacity > .05 && r.top < innerHeight && r.top > innerHeight / 2;
    return br.bottom <= innerHeight && br.top > 400 && (!navVisible || br.bottom <= r.top + 1);
  }, null, { timeout: 3000 });
  const st = await pvState(page);
  assert.equal(st.title, t);
  const nav = await page.evaluate(() => { const el = document.getElementById("tourLocal"); if (!el) return null; const r = el.getBoundingClientRect(), cs = getComputedStyle(el); return cs.position === "fixed" && +cs.opacity > .05 && r.top < innerHeight && r.top > innerHeight / 2 ? r.top : null; });
  if (nav != null) assert.ok(st.bottom <= nav + 1, `試聽條（底 ${st.bottom}）不能擋到底部導覽（頂 ${nav}）`);
  assert.ok(st.bottom <= 812 && st.top > 400, "試聽條應在畫面底部");
  await page.click("#pvBar .pv-stop");
  await page.waitForFunction(() => !document.getElementById("pvBar").classList.contains("is-on"));
}, { viewport: { width: 375, height: 812 }, isMobile: true, hasTouch: true });

await test("試聽條：底部導覽比試聽條晚滑進來（慢裝置）時，仍會重新墊到導覽上面", async (page, ctx) => {
  await routeApple(ctx);
  await page.goto(BASE + "tour/utattemita-2027/");
  await page.addStyleTag({ content: "#tourLocal { transition-delay: 600ms !important; }" });
  const btn = page.locator(".wu-li .pv-btn, .tour-wall .pv-btn").first();
  await btn.scrollIntoViewIfNeeded();
  await page.evaluate(() => scrollBy(0, 1));
  await btn.click({ force: true });
  await page.waitForFunction(() => {
    const bar = document.getElementById("pvBar"), nav = document.getElementById("tourLocal").getBoundingClientRect();
    return bar && bar.classList.contains("is-on") && nav.bottom <= innerHeight && bar.getBoundingClientRect().bottom <= nav.top + 1;
  }, null, { timeout: 6000 });
}, { viewport: { width: 375, height: 812 }, isMobile: true, hasTouch: true });

await test("試聽條：換到站內別頁從同一秒接著播；瀏覽器擋自動播放時點條繼續；進練歌頁不接", async (page, ctx) => {
  await routeApple(ctx);
  // 第二頁起假裝瀏覽器擋住自動播放（iPhone Safari 的情況），直到測試放行
  await ctx.addInitScript(() => {
    const orig = HTMLMediaElement.prototype.play;
    HTMLMediaElement.prototype.play = function () {
      if (window.__blockPlay && !window.__allowPlay) return Promise.reject(new DOMException("blocked", "NotAllowedError"));
      return orig.call(this);
    };
    if (sessionStorage.getItem("__blockNext")) window.__blockPlay = true;
  });
  await page.goto(BASE + "songs/");
  await page.waitForFunction(() => document.querySelectorAll("#songList .pv-btn").length > 5);
  const btn = page.locator("#songList .pv-btn").first();
  const t = await btn.getAttribute("data-pv-t"), id = await btn.getAttribute("data-pv");
  await btn.click({ force: true });
  await page.waitForFunction(() => document.getElementById("pvBar")?.classList.contains("is-playing"));
  await page.waitForFunction(() => parseInt((document.querySelector("#pvBar .pv-cur")?.textContent || "0:0").split(":")[1], 10) >= 2);
  // 點頂欄連結換到新手須知：試聽條還在、同一首、從原處接著播
  await page.click('header a[href="guide/"]');
  await page.waitForURL(/\/guide\/$/);
  await page.waitForFunction(() => document.getElementById("pvBar")?.classList.contains("is-playing"));
  const st = await pvState(page);
  assert.equal(st.title, t, "換頁後試聽條應是同一首");
  const cur = await page.evaluate(() => +document.querySelector("#pvBar .pv-cur").textContent.split(":")[1]);
  assert.ok(cur >= 2, `換頁後應從原處接著播，不是從頭（現在 ${cur} 秒）`);
  // 再換頁，這次瀏覽器擋住：試聽條停在原處，點條繼續
  await page.evaluate(() => sessionStorage.setItem("__blockNext", "1"));
  await page.goto(BASE + "tour/utattemita-2027/");
  await page.waitForFunction(() => document.getElementById("pvBar")?.classList.contains("is-blocked"));
  const blk = await pvState(page);
  assert.ok(blk.on && !blk.playing, "被擋時試聽條應留著、但沒在播");
  await page.evaluate(() => { window.__allowPlay = true; sessionStorage.removeItem("__blockNext"); });
  await page.locator("#pvBar .pv-msg").click();
  await page.waitForFunction(() => document.getElementById("pvBar").classList.contains("is-playing"));
  // 進練歌頁：不接著播
  await page.goto(BASE + `song/${id}/`);
  await page.waitForFunction(() => !document.getElementById("song")?.hidden);
  await page.evaluate(() => new Promise(r => requestAnimationFrame(() => requestAnimationFrame(r))));
  const song = await pvState(page);
  assert.ok(!song || !song.on, "練歌頁不應接著播試聽");
});

await test("首頁訪客人數徽章：未設端點隱藏、有端點首次 POST +1、重整與跨語系沿用序號並同步總數", async (page, ctx) => {
  // 端點被擋／離線且無快取時維持 hidden，不報錯
  await page.goto(BASE);
  assert.equal(await page.getAttribute("#heroVisit", "hidden"), "", "離線／無快取時應維持 hidden");

  // 模擬實際對 Worker 端點呼叫（預設 index.html 已設定該端點）
  let postHits = 0;
  let getHits = 0;
  let remoteCount = 1234;
  await ctx.route("https://ado-visits.kuti36.workers.dev/api/visit*", async route => {
    const m = route.request().method();
    if (m === "POST") postHits++;
    if (m === "GET") getHits++;
    await route.fulfill({
      status: 200,
      contentType: "application/json",
      headers: { "Access-Control-Allow-Origin": "*" },
      body: JSON.stringify({ count: remoteCount })
    });
  });
  await page.goto(BASE);
  await page.waitForFunction(() => !document.getElementById("heroVisit").hidden);
  assert.equal(postHits, 1, "首次進入首頁應 POST 計數一次");
  assert.equal((await page.textContent("#heroVisit")).trim(), "你是第 1,234 位來到這的 Ado 民 共 1,234 位");
  assert.equal(await page.evaluate(() => localStorage.getItem("ado-visitor-nth")), "1234");

  // 重整與切換英文／日文首頁：應沿用 localStorage 序號，只用 GET 同步最新總數、不再 POST
  remoteCount = 1568;
  await page.reload();
  await page.waitForFunction(() => (document.getElementById("heroVisit")?.textContent || "").includes("1,568"));
  assert.equal(postHits, 1, "重整不應再次 POST");
  assert.ok(getHits >= 1, "重整應透過 GET 同步最新總數");
  assert.equal((await page.textContent("#heroVisit")).trim(), "你是第 1,234 位來到這的 Ado 民 共 1,568 位");
  await page.goto(BASE + "en/");
  await page.waitForFunction(() => (document.getElementById("heroVisit")?.textContent || "").includes("1,568"));
  assert.equal((await page.textContent("#heroVisit")).trim(), "You are Ado fan #1,234 to visit here 1,568 total");
  await page.goto(BASE + "jp/");
  await page.waitForFunction(() => (document.getElementById("heroVisit")?.textContent || "").includes("1,568"));
  assert.equal((await page.textContent("#heroVisit")).trim(), "あなたはここを訪れた 1,234 人目の Ado 民です 累計 1,568 人");
  assert.equal(postHits, 1, "切語言頁應沿用同一組序號不重複計數");
});

await test("像素 Ado 與倒數強化：多色跟拍變色、高潮閃星、主歌 4 拍預告、拍三下、客串與自動下一首倒數條", async page => {
  await openSong(page, "#show?src=mv");
  // 1. 影片載入遮罩已替換為戴耳機的像素 Ado 客串
  assert.equal(await page.locator("#vload .ap-cameo-phones").count(), 1, "#vload 應使用戴耳機像素 Ado");
  assert.equal(await page.locator("#vstatus .ap-cameo-phones").count(), 1, "#vstatus 應使用戴耳機像素 Ado");

  // 2. 無間奏主歌接動作（idx=33, 116.8s clap）前 4 拍出現精簡倒數預告（.is-gap.is-short.is-charge + 4 格節拍燈）
  await page.evaluate(() => { window.__yt.seekTo(116.0); window.__yt.playVideo(); });
  await page.waitForFunction(() => {
    const al = document.getElementById("alert");
    return al && al.classList.contains("is-gap") && al.classList.contains("is-charge") && al.querySelectorAll(".al-gap-beats i.on").length >= 1;
  });

  // 2b. 起拍提示音（預設關閉）：打開後同一段倒數，每拍剛好一聲
  assert.equal(await page.getAttribute("#tool-cue-sound", "aria-pressed"), "false", "起拍提示音預設關閉");
  await page.evaluate(() => {
    window.__yt.pauseVideo();
    window.__cueN = 0;
    const make = AudioContext.prototype.createOscillator;
    AudioContext.prototype.createOscillator = function () { window.__cueN++; return make.call(this); };
    document.getElementById("tool-cue-sound").click();
  });
  await page.waitForFunction(() => window.__cueN === 1);   // 打開時試響一聲
  // 逐拍驗證倒數第 4、3、2、1 拍（show idx=33 起點 116.8s、132 BPM -> 每拍 60/132s）：避免共享 CI VM 單幀卡頓跳過整段 1.8s 區間
  assert.equal(await page.getAttribute("#tool-cue-sound", "aria-pressed"), "true");
  const P = 60 / 132;
  for (const beatLeft of [4, 3, 2, 1]) {
    const before = await page.evaluate(() => window.__cueN);
    const tBeat = 116.8 - beatLeft * P + 0.03;
    await page.evaluate(t => { window.__yt.seekTo(t); window.__yt.playVideo(); }, tBeat);
    await page.waitForFunction(n => window.__cueN === n, before + 1);
    await page.evaluate(() => window.__yt.pauseVideo());
  }
  assert.equal(await page.evaluate(() => window.__cueN) - 1, 4, "倒數 4 拍應各響一聲");
  await page.evaluate(() => document.getElementById("tool-cue-sound").click());

  // 3. 副歌高潮（show CLIMAX = 154.95s, 雙色橙黄）：出現 .is-climax 且 --pen 跟拍變色
  const pens = new Set();
  await page.evaluate(() => { window.__yt.seekTo(155.8); window.__yt.playVideo(); });
  await page.waitForFunction(() => document.getElementById("alert")?.classList.contains("is-climax"));
  for (let i = 0; i < 6; i++) {
    pens.add(await page.evaluate(() => getComputedStyle(document.getElementById("alert")).getPropertyValue("--pen").trim()));
    await page.waitForTimeout(160);
  }
  assert.ok(pens.size >= 2, `多色曲高潮時 --pen 應隨拍切換顏色，實際只看到: ${[...pens].join(", ")}`);

  // 提醒窗邊界檢查（桌機與手機）：長英文不溢位出 .card、底緣不壓住 #dock
  const checkAlertBounds = async label => {
    const m = await page.evaluate(() => {
      const al = document.getElementById("alert");
      const card = al.querySelector(".card");
      const body = document.getElementById("alBody");
      const dock = document.getElementById("dock");
      const ar = al.getBoundingClientRect();
      const cr = card.getBoundingClientRect();
      const dr = dock ? dock.getBoundingClientRect() : null;
      const dockVisible = dr && dr.height > 0 && dr.top > innerHeight * .5 && dr.top < innerHeight;
      return {
        bodyScrollW: body.scrollWidth,
        cardW: cr.width,
        alBottom: ar.bottom,
        dockTop: dockVisible ? dr.top : null
      };
    });
    assert.ok(m.bodyScrollW <= m.cardW + 2, `${label} 提醒窗內容寬度不應超出 .card (${m.bodyScrollW} > ${m.cardW})`);
    if (m.dockTop != null) {
      assert.ok(m.alBottom <= m.dockTop + 2, `${label} 提醒窗底緣不應壓到 #dock (${m.alBottom} > ${m.dockTop})`);
    }
  };
  await checkAlertBounds("桌機高潮");
  await page.setViewportSize({ width: 390, height: 844 });
  await page.evaluate(() => { window.dispatchEvent(new Event("resize")); });
  await page.waitForTimeout(120);
  await checkAlertBounds("手機高潮");
  await page.setViewportSize({ width: 1280, height: 720 });
  await page.evaluate(() => { window.dispatchEvent(new Event("resize")); });

  // 4. 〈唱〉尾段拍三下（claps = 180.94s）：出現 .ap-claps3 像素 Ado 與 3 格燈
  await page.evaluate(() => { window.__yt.seekTo(181.1); window.__yt.playVideo(); });
  await page.waitForFunction(() => document.querySelector("#alert .ap-claps3") !== null);
  assert.equal(await page.locator("#alert .al-claps3-wrap .dots i").count(), 3);
  await page.waitForTimeout(120);
  await checkAlertBounds("桌機拍三下");

  // 5. 播完自動下一首：浮出 #nextUp 倒數條，按「取消」不跳歌；再播畢按「立即播放」會切歌
  await page.evaluate(() => window.__yt.fireState(0));
  await page.waitForFunction(() => !document.getElementById("nextUp").hidden && document.getElementById("nextUp").classList.contains("show"));
  assert.equal(await page.locator("#nextUpArt .ap-wave").count(), 1, "倒數條應含揮手燈像素 Ado");
  await page.click("#nextUpCancel");
  await page.waitForFunction(() => document.getElementById("nextUp").hidden);
  assert.equal(await page.evaluate(() => location.hash), "#show?src=mv", "取消倒數後應留在原曲");

  await page.evaluate(() => { window.__yt.seekTo(100); window.__yt.fireState(1); window.__yt.fireState(0); });
  await page.waitForFunction(() => !document.getElementById("nextUp").hidden);
  await page.click("#nextUpGo");
  await page.waitForFunction(() => !location.hash.startsWith("#show"));

  // 6. 搜尋無結果出現拿放大鏡的像素 Ado 客串
  await page.goto(BASE + "songs/");
  await page.fill("#listQ", "完全找不到這首歌xyz");
  assert.equal(await page.locator("#songEmpty .ap-cameo-search").count(), 1, "搜尋無結果應出現放大鏡像素 Ado");
});

await test("效能回歸：首頁與暫停中的歌曲頁閒置時不持續空轉 requestAnimationFrame", async page => {
  await page.addInitScript(() => {
    window.__rafCount = 0;
    const orig = window.requestAnimationFrame;
    window.requestAnimationFrame = function (cb) {
      return orig.call(window, function (ts) {
        window.__rafCount++;
        return cb(ts);
      });
    };
  });
  const sampleIdleRaf = async () => page.evaluate(() => new Promise(resolve => {
    setTimeout(() => {
      window.__rafCount = 0;
      setTimeout(() => resolve(window.__rafCount), 600);
    }, 450);
  }));

  await page.goto(BASE);
  await page.waitForFunction(() => document.querySelectorAll("#glass .glass-card").length > 0);
  // 聚焦搜尋框暫停主視覺自動輪播，只量是否存在背景空轉的 rAF 迴圈
  await page.focus("#q");
  const homeRafs = await sampleIdleRaf();
  assert.ok(homeRafs <= 2, `首頁閒置 600ms 內 rAF 次數應 <= 2，實際 ${homeRafs}`);

  await openSong(page, "song/usseewa/");
  await page.evaluate(() => window.__yt.pauseVideo());
  const songRafs = await sampleIdleRaf();
  assert.ok(songRafs <= 2, `暫停中的歌曲頁閒置 600ms 內 rAF 次數應 <= 2，實際 ${songRafs}`);
});

await test("i18n 與標題階層回歸：英文版日文歌副標顯示羅馬拼音、英文歌曲頁無殘留中文、關聯曲用 h3.rel-title 不跳級", async page => {
  await page.goto(BASE + "en/song/eaasou/");
  await page.waitForFunction(() =>
    !document.getElementById("song").hidden &&
    /え？あぁ、そう。/.test(document.getElementById("sTitle")?.textContent || "")
  );
  const eaasouSub = (await page.textContent("#sTitle span") || "").trim();
  assert.equal(eaasouSub, "E? Aa, Sou.", `英文版 /en/song/eaasou/ 應顯示羅馬拼音副標，實際：${eaasouSub}`);

  await openSong(page, "en/song/usseewa/");
  assert.equal(await page.locator('[aria-label="重複這句"]').count(), 0, "英文歌曲頁不應有中文 aria-label=\"重複這句\"");
  assert.equal(await page.locator('[aria-label="接著練"]').count(), 0, "英文歌曲頁不應有中文 aria-label=\"接著練\"");
  const relText = await page.evaluate(() => [...document.querySelectorAll("#song .rel-block")].map(el => el.textContent).join("\n"));
  assert.equal(relText.includes("接著練"), false, "英文歌曲頁關聯區不應殘留中文「接著練」");

  await openSong(page, "song/usseewa/");
  assert.equal(await page.locator("#song h4.rel-title").count(), 0, "歌曲頁 .rel-block 不應跳級使用 h4.rel-title");
  assert.ok(await page.locator("#song h3.rel-title").count() >= 1, "歌曲頁 .rel-block 應使用 h3.rel-title");
  const skipped = await page.evaluate(() => {
    const hs = [...document.querySelectorAll("#song h1, #song h2, #song h3, #song h4, #song h5, #song h6")]
      .filter(el => !el.closest("[hidden]") && getComputedStyle(el).display !== "none")
      .map(el => Number(el.tagName[1]));
    const jumps = [];
    for (let i = 1; i < hs.length; i++) if (hs[i] - hs[i - 1] > 1) jumps.push(`h${hs[i - 1]}->h${hs[i]}`);
    return jumps;
  });
  assert.deepEqual(skipped, [], `歌曲頁標題階層不應跳級：${skipped.join(", ")}`);
});

await test("一般應援頁使用教學：? 雙分頁指南、重播 4 步聚光燈引導（桌機＋手機不溢位）、英文版無殘留中文", async page => {
  await openSong(page, "song/usseewa/");
  await page.waitForFunction(() => !document.getElementById("lyricsTapHint")?.hidden);

  // 開啟 ? 使用教學視窗並切換雙分頁
  await page.click("#songHelpBtn");
  await page.waitForFunction(() => document.getElementById("songHelpDlg")?.open === true);
  assert.equal(await page.getAttribute("#songHelpTab1", "aria-selected"), "true");
  await page.click("#songHelpTab2");
  assert.equal(await page.getAttribute("#songHelpTab2", "aria-selected"), "true");
  assert.equal(await page.isVisible("#songHelpPanel2"), true);
  await page.click("#songHelpTab1");

  // 點擊「再看一次步驟引導」走完 4 步並檢查卡片不超出視窗
  await page.click("#songHelpReplay");
  await page.waitForSelector(".coach-root .coach-card");
  let stepCount = 0;
  while (await page.locator(".coach-root").count() > 0 && stepCount < 8) {
    const box = await page.evaluate(() => {
      const r = document.querySelector(".coach-card").getBoundingClientRect();
      const count = document.querySelector(".coach-count")?.textContent || "";
      return { left: r.left, top: r.top, right: r.right, bottom: r.bottom, vw: innerWidth, vh: innerHeight, count };
    });
    assert.equal(box.count.includes("undefined"), false, `步驟編號不應出現 undefined：${box.count}`);
    assert.ok(box.left >= 4 && box.top >= 4 && box.right <= box.vw - 4 && box.bottom <= box.vh - 4, `桌機引導卡片不可超出視窗：${JSON.stringify(box)}`);
    await page.click(".coach-next");
    stepCount++;
  }
  assert.equal(stepCount, 4, `一般應援頁應有 4 步引導，實際 ${stepCount}`);
  assert.equal(await page.evaluate(() => localStorage.getItem("ado-tour-song-v1")), "1");

  // 手機版（390×844）從「設定」也能開啟使用教學並重跑引導不溢位
  await page.setViewportSize({ width: 390, height: 844 });
  await page.click("#dockMore");
  await page.waitForFunction(() => document.getElementById("moreDlg")?.open === true);
  await page.click("#mobHelpBtn");
  await page.waitForFunction(() => document.getElementById("songHelpDlg")?.open === true);
  await page.click("#songHelpReplay");
  await page.waitForSelector(".coach-root .coach-card");
  const mobBox = await page.evaluate(() => {
    const r = document.querySelector(".coach-card").getBoundingClientRect();
    return { left: r.left, top: r.top, right: r.right, bottom: r.bottom, vw: innerWidth, vh: innerHeight };
  });
  assert.ok(mobBox.left >= 4 && mobBox.top >= 4 && mobBox.right <= mobBox.vw - 4 && mobBox.bottom <= mobBox.vh - 4, `手機引導卡片不可超出視窗：${JSON.stringify(mobBox)}`);
  await page.click(".coach-skip");
  await page.waitForFunction(() => !document.querySelector(".coach-root"));

  // 英文版使用教學視窗無殘留中文
  await page.setViewportSize({ width: 1280, height: 800 });
  await openSong(page, "en/song/usseewa/");
  await page.click("#songHelpBtn");
  await page.waitForFunction(() => document.getElementById("songHelpDlg")?.open === true);
  const enHelpText = await page.evaluate(() => document.getElementById("songHelpDlg").textContent || "");
  assert.equal(/[\u4e00-\u9fff]/.test(enHelpText), false, `英文版歌曲使用教學不應殘留中文：${enHelpText.slice(0, 120)}`);
});

await test("新手須知主視覺（Aesthetic Expanding Carousel）：1280×720 三語首屏完整呈現、展開切換與出發進度同步", async page => {
  for (const [url, checkSingleLine] of [["guide/", true], ["en/guide/", false], ["jp/guide/", false]]) {
    await page.goto(BASE + url);
    await page.waitForSelector("#geTrack");
    const m = await page.evaluate(() => {
      const box = s => document.querySelector(s).getBoundingClientRect();
      const prog = box("#geProgress");
      const h1 = box("#guideH");
      const h1Fs = parseFloat(getComputedStyle(document.getElementById("guideH")).fontSize);
      const lead = box(".guide-lead");
      const track = box("#geTrack");
      return {
        inView: prog.bottom <= innerHeight + 12,
        belowLead: track.top >= lead.bottom - 2,
        h1Lines: h1.height / Math.max(1, h1Fs),
        panels: document.querySelectorAll("#geTrack .ge-panel").length
      };
    });
    assert.equal(m.panels, 5, `${url} 應有 5 片伸縮展開面板`);
    assert.equal(m.belowLead, true, `${url} 展開畫廊應在引文下方：${JSON.stringify(m)}`);
    assert.equal(m.inView, true, `${url} 展開畫廊與進度條應在 1280×720 首屏內完整可見：${JSON.stringify(m)}`);
    if (checkSingleLine) assert.ok(m.h1Lines < 1.5, `${url} 中文標題在 1280 寬應為單行：ratio=${m.h1Lines}`);
  }

  // 點擊下一片、色票條與底部進度條可切換展開面板並更新編號；勾選清單同步第 5 片九格進度
  await page.goto(BASE + "guide/");
  await page.click("#geNext");
  assert.equal(await page.textContent("#geCount"), "02 / 05");
  await page.locator('#geProgress .ge-seg').nth(2).click();
  assert.equal(await page.textContent("#geCount"), "03 / 05");
  const redSwatch = page.locator(".ge-panel.is-light .ge-pdot").nth(3);
  const swatchW = await redSwatch.evaluate(el => el.getBoundingClientRect().width);
  assert.ok(swatchW >= 24, `桌機手燈色票寬度應 >= 24px（實測 ${swatchW}）`);
  await redSwatch.click();
  assert.equal(await redSwatch.getAttribute("aria-pressed"), "true", "點擊手燈色票應標記 aria-pressed");
  assert.equal(await page.evaluate(() => document.querySelector(".ge-panel.is-light").style.getPropertyValue("--ge-pen").trim()), "#ff4a5a", "點紅色色票應切換整張手燈海報底色");
  const hiddenLinks = await page.evaluate(() => [...document.querySelectorAll(".ge-panel:not(.is-open) .ge-content")].every(c => getComputedStyle(c).visibility === "hidden"));
  assert.equal(hiddenLinks, true, "桌機收合片內文應為 visibility:hidden 避免鍵盤 Tab 誤聚焦");
  await page.locator('#geProgress .ge-seg').nth(4).click();
  assert.equal(await page.textContent("#geCount"), "05 / 05");
  await page.evaluate(() => localStorage.removeItem("guide-check"));
  await page.reload();
  assert.match(await page.textContent("#ghCheckProg"), /0\//);
  assert.equal(await page.locator(".ge-panel.is-check .gx-grid i.on").count(), 0);
  await page.locator('.guide-check label:has(input[data-check="strap"])').click();
  assert.match(await page.textContent("#ghCheckProg"), /1\//);
  assert.equal(await page.locator(".ge-panel.is-check .gx-grid i.on").count(), 1, "勾選一項應點亮第 5 片對應一格");
  await page.evaluate(() => localStorage.removeItem("guide-check"));
}, { viewport: { width: 1280, height: 720 } });

const CONCURRENCY = Math.max(1, Number(process.env.UI_TEST_CONCURRENCY) || 4);
let nextIdx = 0;
await Promise.all(Array.from({ length: Math.min(CONCURRENCY, queue.length) }, async () => {
  while (nextIdx < queue.length) await runOne(queue[nextIdx++]);
}));

await browser.close();
server.close();
console.log(`\n${passed} passed, ${failed} failed`);
process.exit(failed ? 1 : 0);
