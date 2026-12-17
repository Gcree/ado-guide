import test from "node:test";
import assert from "node:assert/strict";
import worker, { __resetStateForTest, isBotRequest } from "./worker.js";

function createMockEnv(initialValue = "5031") {
  let store = initialValue;
  const puts = [];
  let gets = 0;
  return {
    env: {
      INITIAL_COUNT: "487",
      FLUSH_COUNT: "25",
      FLUSH_INTERVAL_MS: "180000",
      VISITS: {
        async get(key) {
          gets += 1;
          return key === "ado_visitors" ? store : null;
        },
        async put(key, value) {
          puts.push({ key, value });
          if (key === "ado_visitors") store = String(value);
        }
      }
    },
    getStats: () => ({ gets, puts, store })
  };
}

function makeRequest(method, ua, extra = {}) {
  const headers = new Headers({
    Origin: "https://ado.kuti.cc"
  });
  if (ua !== undefined) headers.set("User-Agent", ua);
  const req = new Request("https://ado.kuti.cc/api/visit", { method, headers });
  if (extra.cf) {
    Object.defineProperty(req, "cf", { value: extra.cf });
  }
  return req;
}

test("isBotRequest: 偵測指定爬蟲、AI bot 與通用 bot/crawler/spider/headless（不分大小寫）", () => {
  const botUAs = [
    "meta-externalagent/1.1 (+https://developers.facebook.com/docs/sharing/webmasters/crawler)",
    "META-EXTERNALAGENT/1.1",
    "facebookexternalhit/1.1 (+http://www.facebook.com/externalhit_uatext.php)",
    "meta-webindexer/1.1 (+https://developers.facebook.com/docs/sharing/webmasters/crawler)",
    "Mozilla/5.0 (compatible; Googlebot/2.1; +http://www.google.com/bot.html)",
    "Mozilla/5.0 (compatible; bingbot/2.0; +http://www.bing.com/bingbot.htm)",
    "Mozilla/5.0 AppleWebKit/537.36 (KHTML, like Gecko); compatible; GPTBot/1.0; +https://openai.com/gptbot",
    "OAI-SearchBot/1.0; +https://openai.com/searchbot",
    "Mozilla/5.0 AppleWebKit/537.36 (KHTML, like Gecko); compatible; ChatGPT-User/1.0; +https://openai.com/bot",
    "Mozilla/5.0 AppleWebKit/537.36 (KHTML, like Gecko; compatible; ClaudeBot/1.0; +claudebot@anthropic.com)",
    "Mozilla/5.0 AppleWebKit/537.36 (KHTML, like Gecko; compatible; PerplexityBot/1.0; +https://perplexity.ai/perplexitybot)",
    "Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_5) AppleWebKit/605.1.15 (KHTML, like Gecko) Version/13.1.1 Safari/605.1.15 (Applebot/0.1; +http://www.apple.com/go/applebot)",
    "DuckAssistBot/1.0",
    "MyCustomBot/1.0",
    "some-crawler/2.0",
    "Baiduspider/2.0",
    "Mozilla/5.0 (X11; Linux x86_64) AppleWebKit/537.36 (KHTML, like Gecko) HeadlessChrome/120.0.0.0 Safari/537.36",
    "custom bot client"
  ];
  for (const ua of botUAs) {
    assert.equal(isBotRequest(makeRequest("POST", ua)), true, `expected bot for UA: ${ua}`);
  }
});

test("isBotRequest: request.cf.botManagement.verifiedBot 可作為輔助判斷", () => {
  const req = makeRequest("POST", "CustomAgent/1.0", {
    cf: { botManagement: { verifiedBot: true } }
  });
  assert.equal(isBotRequest(req), true);
});

test("isBotRequest: 不誤殺正常瀏覽器 UA", () => {
  const humanUAs = [
    "Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/131.0.0.0 Safari/537.36",
    "Mozilla/5.0 (iPhone; CPU iPhone OS 18_1 like Mac OS X) AppleWebKit/605.1.15 (KHTML, like Gecko) Version/18.1 Mobile/15E148 Safari/604.1",
    "Mozilla/5.0 (Windows NT 10.0; Win64; x64; rv:133.0) Gecko/20100101 Firefox/133.0",
    "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/131.0.0.0 Safari/537.36 Edg/131.0.0.0",
    "Mozilla/5.0 (Linux; Android 14; Pixel 8) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/131.0.0.0 Mobile Safari/537.36"
  ];
  for (const ua of humanUAs) {
    assert.equal(isBotRequest(makeRequest("POST", ua)), false, `unexpected bot for UA: ${ua}`);
  }
});

test("POST: bot 不計數且不觸發 KV 寫入；真人 POST 正常計數與寫入", async () => {
  __resetStateForTest();
  const { env, getStats } = createMockEnv("5031");

  // Bot 連續 POST 兩次：count 維持 5031，counted: false，不寫入 KV
  const r1 = await worker.fetch(makeRequest("POST", "meta-externalagent/1.1"), env);
  assert.equal(r1.status, 200);
  assert.deepEqual(await r1.json(), { count: 5031, counted: false });

  const r2 = await worker.fetch(makeRequest("POST", "meta-externalagent/1.1"), env);
  assert.equal(r2.status, 200);
  assert.deepEqual(await r2.json(), { count: 5031, counted: false });
  assert.equal(getStats().puts.length, 0);

  // 真人 POST：count +1 並於冷啟動寫入 KV
  const humanUA = "Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/131.0.0.0 Safari/537.36";
  const r3 = await worker.fetch(makeRequest("POST", humanUA), env);
  assert.equal(r3.status, 200);
  assert.deepEqual(await r3.json(), { count: 5032 });
  assert.equal(getStats().puts.length, 1);
  assert.equal(getStats().store, "5032");

  // 之後 bot 再 POST：維持 5032，不再寫入 KV
  const r4 = await worker.fetch(makeRequest("POST", "GPTBot/1.0"), env);
  assert.equal(r4.status, 200);
  assert.deepEqual(await r4.json(), { count: 5032, counted: false });
  assert.equal(getStats().puts.length, 1);
});

test("GET: 行為維持不變（只回 { count }）", async () => {
  __resetStateForTest();
  const { env, getStats } = createMockEnv("5031");

  const r1 = await worker.fetch(makeRequest("GET", "meta-externalagent/1.1"), env);
  assert.equal(r1.status, 200);
  assert.deepEqual(await r1.json(), { count: 5031 });
  assert.equal(getStats().puts.length, 0);
});
