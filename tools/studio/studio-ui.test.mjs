import test from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";
import os from "node:os";
import path from "node:path";
import { createRequire } from "node:module";
import { fileURLToPath } from "node:url";
import { chromium } from "playwright";

import * as core from "./core.mjs";
import { createStudioServer } from "./server.mjs";

const require = createRequire(import.meta.url);
const here = path.dirname(fileURLToPath(import.meta.url));
const LyricsStore = require(path.join(here, "lyrics-store.js"));

const FIXTURE_SONGS_JS = `(function (root, factory) {
  module.exports = factory();
})(this, function () {
  "use strict";
  const SONGS = [
    { id: "fixturealpha", ja: "アルファ", zh: "阿爾法", en: "Alpha Song", ro: "Alpha Song", date: "2025-01-01", yt: "aaaaaaaaaaa", len: "3:00", acts: ["sing"], tips: ["測試應援重點"]  },
    { id: "fixturebeta", ja: "ベータ", zh: "貝塔", en: "Beta Track", ro: "Beta Track", date: "2025-02-01", yt: "bbbbbbbbbbb", len: "2:30", sug: true  }
  ];
  const UT = {};
  const PEN = { fixturealpha: "赤" };
  const BEAT = { fixturealpha: [120, 0.5, 1] };
  const CLIMAX = { fixturealpha: 90 };
  const LIVE_VIDEOS = {};
  const LIVES = {};
  return { SONGS, UT, PEN, BEAT, CLIMAX, LIVE_VIDEOS, LIVES };
});`;

const FIXTURE_I18N_JS = `(function (root, factory) {
  module.exports = factory();
})(this, function () {
  return {
    en: {
      "測試應援重點": "Fixture cheer tip"
    },
    ja: {
      "測試應援重點": "テスト応援ポイント"
    }
  };
});`;

const FIXTURE_LYRICS_JS = `(function (root, factory) {
  module.exports = factory();
})(this, function () {
  var SONGS = [
  {
    "id": "fixturealpha",
    "title": "アルファ (阿爾法)",
    "youtubeId": "aaaaaaaaaaa",
    "duration": 180,
    "lyrics": [
      {
        "time": 2,
        "jp": "最初のフレーズ",
        "tr": "第一句歌詞",
        "acts": [
          "sing"
        ],
        "sing": [
          "最初のフレーズ"
        ]
      },
      {
        "time": 6,
        "jp": "二番目のフレーズ",
        "tr": "第二句歌詞"
      },
      {
        "time": 12,
        "jp": "三番目のフレーズ",
        "tr": "第三句歌詞"
      },
      {
        "time": 18,
        "jp": "四番目のフレーズ",
        "tr": "第四句歌詞"
      }
    ]
  },
  {
    "id": "fixturebeta",
    "title": "ベータ (貝塔)",
    "youtubeId": "bbbbbbbbbbb",
    "duration": 150,
    "lyrics": [
      {
        "time": 3,
        "jp": "ベータの一行目",
        "tr": "貝塔第一句"
      }
    ]
  }
];

  return SONGS;
});`;

const FIXTURE_LIVE_LYRICS_JS = `(function (root, factory) {
  module.exports = factory();
})(this, function () {
  var LIVE_SONGS = [];

  return LIVE_SONGS;
});`;

function createIsolatedStudioEnv() {
  const tmpRoot = fs.mkdtempSync(path.join(os.tmpdir(), "ado-studio-ui-e2e-"));
  const uiDst = path.join(tmpRoot, "tools", "studio", "ui");
  fs.mkdirSync(uiDst, { recursive: true });
  for (const name of ["index.html", "studio.css", "app.js"]) {
    fs.copyFileSync(path.join(here, "ui", name), path.join(uiDst, name));
  }
  fs.writeFileSync(path.join(tmpRoot, "songs.js"), FIXTURE_SONGS_JS, "utf8");
  fs.writeFileSync(path.join(tmpRoot, "i18n.js"), FIXTURE_I18N_JS, "utf8");
  fs.writeFileSync(path.join(tmpRoot, "song-lyrics.js"), FIXTURE_LYRICS_JS, "utf8");
  fs.writeFileSync(path.join(tmpRoot, "song-lyrics-live.js"), FIXTURE_LIVE_LYRICS_JS, "utf8");

  const readDb = () => core.loadFrom({
    "songs.js": fs.readFileSync(path.join(tmpRoot, "songs.js"), "utf8"),
    "i18n.js": fs.readFileSync(path.join(tmpRoot, "i18n.js"), "utf8"),
    "song-lyrics.js": fs.readFileSync(path.join(tmpRoot, "song-lyrics.js"), "utf8"),
    "song-lyrics-live.js": fs.readFileSync(path.join(tmpRoot, "song-lyrics-live.js"), "utf8")
  });

  const ops = {
    songsIndex: () => core.songsIndex(readDb()),
    songDetail: id => core.songDetail(id, readDb()),
    saveLyrics: (id, lines, base, _db, live) => core.saveLyrics(id, lines, base, readDb(), live),
    setMeta: (id, opts) => core.setMeta(id, opts, readDb()),
    importLyrics: (id, input, opts) => core.importLyrics(id, input, opts, readDb()),
    fixOverlaps: (id, opts) => core.fixOverlaps(id, opts, readDb()),
    check: async () => ({
      ok: false,
      steps: [{ name: "fixture-check", ok: false, out: "模擬檢查失敗訊息" }]
    }),
    commit: result => {
      const written = [];
      for (const [rel, content] of Object.entries(result.files || {})) {
        const dest = path.join(tmpRoot, rel);
        fs.writeFileSync(dest, content, "utf8");
        written.push(rel);
      }
      return { ...result, written };
    }
  };

  return { tmpRoot, ops };
}

async function openStudioPage(browser, baseUrl) {
  const context = await browser.newContext({ viewport: { width: 1400, height: 900 } });
  const page = await context.newPage();
  const consoleErrors = [];
  const pageErrors = [];
  const nativeDialogs = [];

  page.on("console", msg => {
    if (msg.type() === "error") consoleErrors.push(msg.text());
  });
  page.on("pageerror", err => {
    pageErrors.push(err.message || String(err));
  });
  page.on("dialog", async dlg => {
    nativeDialogs.push({ type: dlg.type(), message: dlg.message() });
    await dlg.dismiss();
  });

  // 模擬離線 YouTube IFrame API，立即切換成 Studio 內建模擬時鐘且不產生網路錯誤
  await page.route("https://www.youtube.com/iframe_api", route =>
    route.fulfill({
      status: 200,
      contentType: "application/javascript",
      body: "if (window.onYouTubeIframeAPIReady) window.onYouTubeIframeAPIReady();"
    })
  );

  await page.goto(`${baseUrl}/tools/studio/ui/`, { waitUntil: "domcontentloaded" });
  await page.waitForSelector('#songList .page[data-id="fixturealpha"]');

  return {
    context,
    page,
    assertClean: () => {
      assert.deepEqual(nativeDialogs, [], `不應觸發任何原生瀏覽器 dialog，收到：${JSON.stringify(nativeDialogs)}`);
      assert.deepEqual(pageErrors, [], `不應有未捕捉的 pageerror：${JSON.stringify(pageErrors)}`);
      assert.deepEqual(consoleErrors, [], `不應有 console error：${JSON.stringify(consoleErrors)}`);
    }
  };
}

test("Studio UI E2E (Playwright headless Chromium)", async t => {
  const { tmpRoot, ops } = createIsolatedStudioEnv();
  const server = createStudioServer({ port: 0, rootDir: tmpRoot, ops });
  let browser = null;

  try {
    await new Promise(resolve => server.listen(0, "127.0.0.1", resolve));
    const baseUrl = `http://127.0.0.1:${server.address().port}`;
    browser = await chromium.launch({ headless: true });

    await t.test("1. 啟動載入歌單、搜尋篩選、點擊開歌並顯示時間軸與歌詞表", async () => {
      const { context, page, assertClean } = await openStudioPage(browser, baseUrl);
      try {
        const initialIds = await page.locator("#songList .page[data-id]").evaluateAll(els => els.map(e => e.dataset.id));
        assert.deepEqual(initialIds.sort(), ["fixturealpha", "fixturebeta"]);

        // 搜尋篩選（英文歌名）
        await page.fill("#search", "Beta");
        const filteredIds = await page.locator("#songList .page[data-id]").evaluateAll(els => els.map(e => e.dataset.id));
        assert.deepEqual(filteredIds, ["fixturebeta"]);

        // 清空搜尋並點擊開啟 Alpha
        await page.fill("#search", "");
        await page.click('#songList .page[data-id="fixturealpha"]');
        await page.waitForFunction(() => document.getElementById("crumbTitle")?.textContent?.includes("アルファ"));

        // 時間軸渲染 4 句歌詞方塊
        assert.equal(await page.locator("#trLyr .ly").count(), 4);

        // 切換到歌詞表視圖驗證表格列數，再切回時間軸
        await page.click('.view[data-view="table"]');
        await page.waitForSelector("#tableView tbody tr[data-i]");
        assert.equal(await page.locator("#tableView tbody tr[data-i]").count(), 4);

        await page.click('.view[data-view="tl"]');
        await page.waitForSelector("#trLyr .ly");
        assert.equal(await page.locator("#trLyr .ly").count(), 4);

        assertClean();
      } finally {
        await context.close();
      }
    });

    await t.test("2. 編輯歌詞文字與應援動作，驗證 Undo (Ctrl+Z) 與 Redo (Ctrl+Shift+Z)", async () => {
      const { context, page, assertClean } = await openStudioPage(browser, baseUrl);
      try {
        await page.click('#songList .page[data-id="fixturealpha"]');
        await page.waitForSelector('#insp textarea[data-field="jp"]');

        const jpBox = page.locator('#insp textarea[data-field="jp"]');
        const callBtn = page.locator('#insp .act-pill[data-act="call"]');

        assert.equal(await jpBox.inputValue(), "最初のフレーズ");
        assert.equal(await callBtn.evaluate(el => el.classList.contains("on")), false);

        // 修改日文歌詞並開啟喊聲應援
        await jpBox.fill("編集後のフレーズ");
        await callBtn.click();

        assert.equal(await page.locator("#dirty").isVisible(), true);
        assert.equal(await page.locator("#btnSave").isDisabled(), false);
        assert.equal(await callBtn.evaluate(el => el.classList.contains("on")), true);
        assert.match(await page.locator('#trLyr .ly[data-i="0"]').textContent(), /編集後のフレーズ/);

        // 移開焦點後使用快捷鍵 Undo 兩次（先復原應援，再復原文字）
        await page.evaluate(() => document.activeElement?.blur());
        await page.keyboard.press("Control+z");
        assert.equal(await page.locator('#insp .act-pill[data-act="call"]').evaluate(el => el.classList.contains("on")), false);
        assert.equal(await page.locator('#insp textarea[data-field="jp"]').inputValue(), "編集後のフレーズ");

        await page.keyboard.press("Control+z");
        assert.equal(await page.locator('#insp textarea[data-field="jp"]').inputValue(), "最初のフレーズ");
        assert.equal(await page.locator("#dirty").isVisible(), false);

        // Redo 兩次（Ctrl+Shift+Z）
        await page.keyboard.press("Control+Shift+Z");
        assert.equal(await page.locator('#insp textarea[data-field="jp"]').inputValue(), "編集後のフレーズ");
        await page.keyboard.press("Control+Shift+Z");
        assert.equal(await page.locator('#insp .act-pill[data-act="call"]').evaluate(el => el.classList.contains("on")), true);
        assert.equal(await page.locator("#dirty").isVisible(), true);

        assertClean();
      } finally {
        await context.close();
      }
    });

    await t.test("3. 時間軸拖曳：pointermove 期間原地更新 style.left 不重建 DOM，pointerup 提交新時間", async () => {
      const { context, page, assertClean } = await openStudioPage(browser, baseUrl);
      try {
        await page.click('#songList .page[data-id="fixturealpha"]');
        await page.waitForSelector('#trLyr .ly[data-i="1"]');

        // 先用鍵盤 ↓ 選取第 2 句（time = 6.00s），避免 pointerdown 時觸發切換選取重繪或 450ms 雙擊編輯
        await page.keyboard.press("ArrowDown");
        await page.waitForFunction(() => document.querySelector('#trLyr .ly[data-i="1"]')?.classList.contains("sel"));

        // 關閉吸附（讓拖曳位移精準反映指標移動）
        await page.click("#btnSnap");

        // 記錄拖曳前的 DOM 節點參考、style.left 與 childList 變動監聽
        const before = await page.evaluate(() => {
          const tr = document.getElementById("trLyr");
          const node = tr.querySelector('.ly[data-i="1"]');
          window.__dragNode = node;
          window.__childListMutations = 0;
          window.__dragObs = new MutationObserver(records => {
            for (const r of records) {
              if (r.type === "childList") window.__childListMutations++;
            }
          });
          window.__dragObs.observe(tr, { childList: true });
          const rect = node.getBoundingClientRect();
          return {
            leftPct: parseFloat(node.style.left),
            timeText: node.querySelector("small")?.textContent || "",
            cx: rect.left + rect.width / 2,
            cy: rect.top + rect.height / 2
          };
        });

        await page.mouse.move(before.cx, before.cy);
        await page.mouse.down();
        await page.mouse.move(before.cx + 25, before.cy, { steps: 3 });
        await page.mouse.move(before.cx + 75, before.cy, { steps: 5 });

        // 拖曳中檢查：同一 DOM 節點、零 childList 重建、style.left 與時間標籤已即時更新
        const during = await page.evaluate(() => {
          const cur = document.querySelector('#trLyr .ly[data-i="1"]');
          return {
            sameNode: cur === window.__dragNode,
            mutations: window.__childListMutations,
            hasDraggingClass: cur?.classList.contains("dragging") || false,
            leftPct: parseFloat(cur?.style.left || "0"),
            timeText: cur?.querySelector("small")?.textContent || ""
          };
        });

        assert.equal(during.sameNode, true, "pointermove 期間不應銷毀重建 .ly DOM 節點");
        assert.equal(during.mutations, 0, "pointermove 期間 #trLyr 不應發生 childList 重繪");
        assert.equal(during.hasDraggingClass, true, "拖曳中應套用 .dragging 樣式");
        assert.ok(during.leftPct > before.leftPct + 2, `拖曳中 style.left 應平滑增加（${before.leftPct} -> ${during.leftPct}）`);
        assert.notEqual(during.timeText, before.timeText, "拖曳中時間標籤應即時更新");

        await page.evaluate(() => window.__dragObs?.disconnect());
        await page.mouse.up();

        // pointerup 後確認時間已提交到檢查器與草稿狀態
        const committedTime = Number(await page.locator("#timeIn").inputValue());
        assert.ok(committedTime > 6.5 && committedTime < 12, `提交後的新時間應介於 6.5–12s（實際 ${committedTime}）`);
        assert.equal(await page.locator("#dirty").isVisible(), true);
        assert.equal(await page.locator("#btnUndo").isDisabled(), false);

        assertClean();
      } finally {
        await context.close();
      }
    });

    await t.test("4. 非阻塞 <dialog id=\"studioModal\"> 確認／取消／Esc／背景點擊／Alert 流程（零原生 dialog）", async () => {
      const { context, page, assertClean } = await openStudioPage(browser, baseUrl);
      try {
        await page.click('#songList .page[data-id="fixturealpha"]');
        await page.waitForSelector('#insp button[data-op="delete"]');
        assert.equal(await page.locator("#trLyr .ly").count(), 4);

        const modal = page.locator("#studioModal");
        const okBtn = page.locator("#studioModalOk");
        const cancelBtn = page.locator("#studioModalCancel");

        // 4a. 點取消按鈕並驗證焦點還原
        await page.click('#insp button[data-op="delete"]');
        await page.waitForSelector("#studioModal[open]");
        assert.equal(await cancelBtn.isVisible(), true);
        assert.equal(await page.evaluate(() => document.activeElement?.id), "studioModalOk");
        await cancelBtn.click();
        await page.waitForFunction(() => !document.getElementById("studioModal")?.open);
        assert.equal(await page.evaluate(() => document.activeElement?.dataset?.op), "delete");
        assert.equal(await page.locator("#trLyr .ly").count(), 4);

        // 4b. 按 Escape 取消
        await page.click('#insp button[data-op="delete"]');
        await page.waitForSelector("#studioModal[open]");
        await page.keyboard.press("Escape");
        await page.waitForFunction(() => !document.getElementById("studioModal")?.open);
        assert.equal(await page.locator("#trLyr .ly").count(), 4);

        // 4c. 點背景遮罩取消
        await page.click('#insp button[data-op="delete"]');
        await page.waitForSelector("#studioModal[open]");
        await page.mouse.click(5, 5);
        await page.waitForFunction(() => !document.getElementById("studioModal")?.open);
        assert.equal(await page.locator("#trLyr .ly").count(), 4);

        // 4d. 按 Enter 確認刪除
        await page.click('#insp button[data-op="delete"]');
        await page.waitForSelector("#studioModal[open]");
        await page.keyboard.press("Enter");
        await page.waitForFunction(() => !document.getElementById("studioModal")?.open);
        assert.equal(await page.locator("#trLyr .ly").count(), 3);

        // 4e. Alert 模式（檢查失敗觸發 uiAlert）
        await page.click("#btnCheck");
        await page.waitForSelector("#studioModal[open]");
        assert.equal(await cancelBtn.isVisible(), false);
        assert.match(await page.locator("#studioModalMsg").textContent(), /模擬檢查失敗訊息/);
        await okBtn.click();
        await page.waitForFunction(() => !document.getElementById("studioModal")?.open);
        assert.equal(await modal.evaluate(el => el.open), false);

        assertClean();
      } finally {
        await context.close();
      }
    });

    await t.test("5. 存檔（POST /api/lyrics）寫入隔離暫存檔、顯示 toast 並可重載保留", async () => {
      const { context, page, assertClean } = await openStudioPage(browser, baseUrl);
      try {
        await page.click('#songList .page[data-id="fixturealpha"]');
        await page.waitForSelector('#insp textarea[data-field="tr"]');

        // 修改第 1 句中文翻譯並存檔
        await page.locator('#insp textarea[data-field="tr"]').fill("已存檔的新翻譯");
        assert.equal(await page.locator("#btnSave").isDisabled(), false);

        const saveRespPromise = page.waitForResponse(
          res => res.url().endsWith("/api/lyrics") && res.request().method() === "POST"
        );
        await page.click("#btnSave");
        const saveResp = await saveRespPromise;
        assert.equal(saveResp.status(), 200);
        const saveJson = await saveResp.json();
        assert.equal(saveJson.ok, true);

        // Toast 顯示存檔成功且 dirty 清除
        await page.waitForSelector("#toast:not([hidden])");
        assert.match(await page.locator("#toast").textContent(), /已存檔/);
        assert.equal(await page.locator("#dirty").isVisible(), false);
        assert.equal(await page.locator("#btnSave").isDisabled(), true);

        // 驗證隔離暫存目錄中的 song-lyrics.js 確實寫入新翻譯
        const savedRaw = fs.readFileSync(path.join(tmpRoot, "song-lyrics.js"), "utf8");
        const parsed = LyricsStore.parse(savedRaw, "mv");
        const alpha = parsed.songs.find(s => s.id === "fixturealpha");
        assert.equal(alpha.lyrics[0].tr, "已存檔的新翻譯");

        // 重新載入頁面驗證持久化的資料可正確讀回
        await page.reload({ waitUntil: "domcontentloaded" });
        await page.waitForSelector('#insp textarea[data-field="tr"]');
        assert.equal(await page.locator('#insp textarea[data-field="tr"]').inputValue(), "已存檔的新翻譯");

        assertClean();
      } finally {
        await context.close();
      }
    });
  } finally {
    if (browser) await browser.close();
    await new Promise(resolve => server.close(resolve));
    fs.rmSync(tmpRoot, { recursive: true, force: true });
  }
});
