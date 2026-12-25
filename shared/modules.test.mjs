import test from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";
import path from "node:path";
import vm from "node:vm";
import { createRequire } from "node:module";
import { fileURLToPath } from "node:url";

const require = createRequire(import.meta.url);
const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");

const ADO_SHARED = require(path.join(root, "shared/render.js"));
const ADO_SETLIST = require(path.join(root, "js/setlist.js"));
const ADO_PENLIGHT = require(path.join(root, "js/penlight.js"));

const { SONGS, PEN, SERIES } = require(path.join(root, "songs.js"));
const SONG_LYRICS = require(path.join(root, "song-lyrics.js"));
const I18N = require(path.join(root, "i18n.js"));

function makeT(lang) {
  const dict = I18N[lang] || {};
  return (src, ...args) =>
    (dict[src] ?? src).replace(/\{(\d+)\}/g, (m, i) => (args[i] !== undefined ? args[i] : m));
}

// Mirror app.js / build.mjs song hydration on a cloned copy
function hydrateSongs() {
  const list = SONGS.map(s => ({ ...s }));
  list.forEach(s => {
    if (s.sug || (!s.free && (!s.tips || !s.tips.length))) s.hold = true;
    if (s.hold) {
      s.acts = [];
      s.tips = [];
    }
    s.acts = s.acts || [];
    s.tips = s.tips || [];
    s.dur = s.len.split(":").reduce((a, b) => a * 60 + +b, 0);
  });
  list.sort((a, b) => a.date.localeCompare(b.date)).forEach((s, i) => {
    s.no = i + 1;
  });
  return list;
}

// ── 1. UMD Browser + Concatenated Bundle Compatibility ───────────────────────

test("UMD modules load cleanly in browser <script> context and concatenated bundle", () => {
  const win = { Date, Math, Array, Object, Set, Map, JSON, Number, String, Boolean, RegExp, Error, Infinity, NaN, setTimeout, clearTimeout };
  win.window = win;
  win.self = win;
  win.globalThis = win;
  const ctx = vm.createContext(win);

  const files = ["shared/render.js", "js/setlist.js", "js/penlight.js"];
  for (const rel of files) {
    vm.runInContext(fs.readFileSync(path.join(root, rel), "utf8"), ctx, { filename: rel });
  }

  assert.equal(typeof win.ADO_SHARED.jaHTML, "function");
  assert.equal(typeof win.ADO_SETLIST.parseListHash, "function");
  assert.equal(typeof win.ADO_PENLIGHT.createPenlightClient, "function");

  // Concatenated bundle simulation (matches build.mjs script concatenation)
  const bundleWin = { Date, Math, Array, Object, Set, Map, JSON, Number, String, Boolean, RegExp, Error, Infinity, NaN, setTimeout, clearTimeout };
  bundleWin.window = bundleWin;
  bundleWin.self = bundleWin;
  bundleWin.globalThis = bundleWin;
  const bundleSrc = files.map(rel => fs.readFileSync(path.join(root, rel), "utf8")).join("\n");
  vm.runInContext(bundleSrc, vm.createContext(bundleWin), { filename: "bundle.js" });

  assert.deepEqual([...bundleWin.ADO_SHARED.PEN_ORDER], ADO_SHARED.PEN_ORDER);
  assert.equal(bundleWin.ADO_SETLIST.formatListHash(["show"]), "#list=show");
});

// ── 2. shared/render.js (Contract A) ─────────────────────────────────────────

test("shared/render: constants and exact penlight hex colors", () => {
  assert.deepEqual(Object.keys(ADO_SHARED.ACT_MAP), ["sing", "clap", "wave", "jump", "call", "gesture", "listen"]);
  assert.deepEqual(ADO_SHARED.ACT_MAP.sing, { name: "大合唱", icon: "i-sing", how: "跟著一起唱" });
  assert.deepEqual(ADO_SHARED.PENC, {
    青: ["藍", "#5d9dfe"],
    水: ["水藍", "#5fd4ff"],
    白: ["白", "#f2efe8"],
    赤: ["紅", "#ff4a5a"],
    桃: ["粉紅", "#ff7ab8"],
    紫: ["紫", "#a374ff"],
    橙: ["橘", "#ff9a3c"],
    黄: ["黃", "#ffd84a"],
    緑: ["綠", "#4ee08a"]
  });
  assert.deepEqual(ADO_SHARED.RAINBOW, [..."赤橙黄緑水青紫"]);
  assert.deepEqual(ADO_SHARED.PEN_ORDER, ["青", "水", "白", "赤", "桃", "紫", "橙", "黄", "緑", "彩"]);
  assert.deepEqual(ADO_SHARED.TIER_LABEL, { 1: "必練", 2: "跟唱・聆聽", 3: "看巡演" });
});

test("shared/render: esc, fmt, isoDuration, isNote, isOffbeat", () => {
  assert.equal(ADO_SHARED.esc(`<a href="x" title='y'>&</a>`), "&lt;a href=&quot;x&quot; title=&#39;y&#39;&gt;&amp;&lt;/a&gt;");
  assert.equal(ADO_SHARED.esc(null), "");
  assert.equal(ADO_SHARED.esc(0), "0");

  assert.equal(ADO_SHARED.fmt(0), "0:00");
  assert.equal(ADO_SHARED.fmt(5.9), "0:05");
  assert.equal(ADO_SHARED.fmt(190.4), "3:10");
  assert.equal(ADO_SHARED.fmt(-10), "0:00");

  assert.equal(ADO_SHARED.isoDuration("3:10"), "PT3M10S");
  assert.equal(ADO_SHARED.isoDuration("4:03"), "PT4M3S");

  assert.equal(ADO_SHARED.isNote("（間奏）"), true);
  assert.equal(ADO_SHARED.isNote("  （尾奏）  "), true);
  assert.equal(ADO_SHARED.isNote("(間奏)"), false);
  assert.equal(ADO_SHARED.isNote("（間奏）Hey"), false);
  assert.equal(ADO_SHARED.isNote(""), false);

  const Ten = makeT("en");
  assert.equal(ADO_SHARED.isOffbeat("第 2、4 拍反拍"), true);
  assert.equal(ADO_SHARED.isOffbeat("clap on Off-beat", Ten), true);
  assert.equal(ADO_SHARED.isOffbeat("clap on Off-beat"), false);
  assert.equal(ADO_SHARED.isOffbeat("", () => ""), false);
  assert.equal(ADO_SHARED.isOffbeat(null, Ten), false);
});

test("shared/render: penName, penOf, penDots against real SONGS, PEN, and i18n", () => {
  const songs = hydrateSongs();
  const byId = Object.fromEntries(songs.map(s => [s.id, s]));
  const Ten = makeT("en");
  const Tja = makeT("ja");

  assert.equal(ADO_SHARED.penName("青"), "藍");
  assert.equal(ADO_SHARED.penName("青", null, true), "藍色");
  assert.equal(ADO_SHARED.penName("彩"), "彩色");
  assert.equal(ADO_SHARED.penName("水", Ten), "Light blue");
  assert.equal(ADO_SHARED.penName("彩", Tja), "レインボー");

  // Specified multi-color song: show -> 橙黄
  const showPen = ADO_SHARED.penOf(byId.show, PEN);
  assert.deepEqual(showPen, {
    keys: ["橙", "黄"],
    words: ["橘", "黃"],
    none: false,
    text: "橘色、黃色",
    shortText: "橘、黃",
    cols: ["#ff9a3c", "#ffd84a"]
  });

  // English translation
  const showPenEn = ADO_SHARED.penOf(byId.show, PEN, Ten);
  assert.deepEqual(showPenEn.words, ["Orange", "Yellow"]);
  assert.equal(showPenEn.text, "Orange, Yellow");
  assert.equal(showPenEn.shortText, "Orange, Yellow");

  // Unspecified song (not in PEN): zaneri -> default blue
  const zaneriPen = ADO_SHARED.penOf(byId.zaneri, PEN);
  assert.equal(zaneriPen.none, true);
  assert.deepEqual(zaneriPen.keys, ["青"]);
  assert.deepEqual(zaneriPen.cols, ["#5d9dfe"]);
  assert.equal(zaneriPen.shortText, "藍（未指定）");
  assert.equal(zaneriPen.text, "藍色（未指定）");

  // Unlisted free song -> also defaults to blue
  const unlistedPen = ADO_SHARED.penOf({ id: "unlisted", hold: false }, PEN);
  assert.equal(unlistedPen.none, true);
  assert.deepEqual(unlistedPen.keys, ["青"]);

  // Prediction ? prefix in PEN: shinka -> treated as unspecified
  const shinkaPen = ADO_SHARED.penOf(byId.shinka, PEN);
  assert.equal(shinkaPen.none, true);
  assert.deepEqual(shinkaPen.keys, ["青"]);

  // Rainbow + color: shinjidai -> 彩桃
  const shinPen = ADO_SHARED.penOf(byId.shinjidai, PEN);
  assert.equal(shinPen.none, false);
  assert.deepEqual(shinPen.keys, ["彩", "桃"]);
  assert.equal(shinPen.cols.length, 8);
  assert.equal(shinPen.cols[7], "#ff7ab8");

  // penDots markup
  const dotsHtml = ADO_SHARED.penDots(byId.shinjidai, PEN);
  assert.equal(
    dotsHtml,
    '<span class="dots" aria-label="螢光棒：彩色、粉紅"><i class="rb"></i><i style="--c:#ff7ab8"></i></span>'
  );
});

test("shared/render: jaHTML ruby, .kw word grouping, and last-match sung highlighting", () => {
  const html = ADO_SHARED.jaHTML("確信(かくしん) Okay? 今(いま)と今(いま)", ["今(いま)"]);
  assert.ok(html.includes('<ruby>確信<rt>かくしん</rt></ruby>'));
  assert.ok(html.includes('<span class="kw"><span class="k"'));
  assert.ok(html.includes(">O</span>"));
  // Only the last "今(いま)" should carry class="k sung"
  const sungMatches = html.match(/class="k sung"/g) || [];
  assert.equal(sungMatches.length, 1);

  // Escapes HTML inside lyrics
  const escaped = ADO_SHARED.jaHTML("A<B");
  assert.ok(escaped.includes("&lt;"));
  assert.ok(!escaped.includes("<B"));
});

test("shared/render: jaStaticHTML emits semantic ruby and contiguous sung spans without span.k", () => {
  const html = ADO_SHARED.jaStaticHTML("確信(かくしん) Okay? 今(いま)と今(いま)", ["今(いま)"]);
  assert.ok(html.includes("<ruby>確信<rt>かくしん</rt></ruby>"));
  assert.ok(!html.includes('class="k'));
  assert.equal((html.match(/<span class="sung">/g) || []).length, 1);
  assert.ok(html.includes('<span class="sung"><ruby>今<rt>いま</rt></ruby></span>'));
  assert.ok(!html.includes('class="sung"><ruby>今<rt>いま</rt></ruby></span>と'));

  const escaped = ADO_SHARED.jaStaticHTML("A<B & C", ["A<B"]);
  assert.ok(escaped.includes('<span class="sung">A&lt;B</span>'));
  assert.ok(escaped.includes("&amp; C"));
});

test("shared/render: songCueHighlights extracts deduplicated cued timeline and respects hold", () => {
  const songs = hydrateSongs();
  const byId = Object.fromEntries(songs.map(s => [s.id, s]));
  const Ten = makeT("en");
  const Tja = makeT("ja");

  const usseewaLines = SONG_LYRICS.find(x => x.id === "usseewa").lyrics;
  const cuZh = ADO_SHARED.songCueHighlights(byId.usseewa, usseewaLines, "zh");
  assert.ok(cuZh.items.length > 0);
  assert.ok(cuZh.totalLines >= cuZh.items.length);
  assert.ok(cuZh.items.every(it => /^\d+:\d{2}$/.test(it.timeText) && it.actNames.length > 0 && it.detail.length > 0));

  const freedomLines = SONG_LYRICS.find(x => x.id === "freedom").lyrics;
  const cuEn = ADO_SHARED.songCueHighlights(byId.freedom, freedomLines, "en", Ten);
  assert.ok(cuEn.items.length > 0);
  assert.ok(cuEn.items.some(it => it.actNames.includes("Clap") || it.actNames.includes("Call") || it.actNames.includes("Sing-along")));

  const cuJa = ADO_SHARED.songCueHighlights(byId.usseewa, usseewaLines, "ja", Tja);
  assert.ok(cuJa.items.length > 0);

  // Deduplicates adjacent identical cues within 12s and caps at 16
  const synthLines = Array.from({ length: 25 }, (_, i) => ({
    time: i === 1 ? 8 : i * 15,
    acts: ["clap"],
    call: i < 2 ? "反拍" : `Cue ${i}`,
    jp: ""
  }));
  const synRes = ADO_SHARED.songCueHighlights({ id: "syn", hold: false }, synthLines, "zh");
  assert.equal(synRes.totalLines, 25);
  assert.equal(synRes.totalGroups, 24);
  assert.equal(synRes.items.length, 16);

  // Held songs return empty
  const heldRes = ADO_SHARED.songCueHighlights({ id: "held", hold: true }, usseewaLines, "zh");
  assert.deepEqual(heldRes, { items: [], totalGroups: 0, totalLines: 0 });
});

test("shared/render: credKey, credHas, credRole, relatedOf, mainAct, lineAct, songInlineSummary", () => {
  const songs = hydrateSongs();
  const byId = Object.fromEntries(songs.map(s => [s.id, s]));
  const Ten = makeT("en");

  assert.equal(ADO_SHARED.credKey("TOPHAMHAT-KYO (FAKE TYPE.)"), "TOPHAMHAT-KYO");
  assert.equal(ADO_SHARED.credHas(byId.show, "c", "Giga & TeddyLoid"), true);
  assert.equal(ADO_SHARED.credRole(byId.usseewa, "syudou"), "詞曲");
  assert.equal(ADO_SHARED.credRole(byId.show, "TOPHAMHAT-KYO"), "作詞");
  assert.equal(ADO_SHARED.credRole(byId.show, "Giga & TeddyLoid"), "作曲");
  assert.equal(ADO_SHARED.credRole(byId.kurakura, "菅野よう子"), "編曲");

  const relShow = ADO_SHARED.relatedOf(byId.show, songs, SERIES);
  const gigaGroup = relShow.find(g => g.kind === "who" && g.name === "Giga & TeddyLoid");
  assert.ok(gigaGroup);
  assert.ok(gigaGroup.songs.some(x => x.s.id === "odo"));

  const relRed = ADO_SHARED.relatedOf(byId.shinjidai, songs, SERIES, Ten);
  const workGroup = relRed.find(g => g.kind === "work");
  assert.ok(workGroup);
  assert.equal(workGroup.name, "One Piece Film: Red");
  assert.ok(workGroup.songs.some(x => x.s.id === "gyakkou"));

  assert.equal(ADO_SHARED.mainAct(["listen", "clap"]), "clap");
  assert.equal(ADO_SHARED.mainAct(["listen"]), "listen");
  assert.equal(ADO_SHARED.mainAct([]), "");
  assert.equal(ADO_SHARED.lineAct({ sing: ["Yeah"], acts: ["sing", "clap"] }), "sing");
  assert.equal(ADO_SHARED.lineAct({ sing: [], acts: ["sing", "clap"] }), "clap");

  const showLines = SONG_LYRICS.find(x => x.id === "show").lyrics;
  const sumZh = ADO_SHARED.songInlineSummary(byId.show, "zh", ADO_SHARED.penOf(byId.show, PEN), byId.show.tips, showLines);
  assert.match(sumZh, /〈唱〉/);
  assert.match(sumZh, /橘、黃/);

  const unlistedFree = { id: "unlisted", ja: "テスト", date: "2025-01-01", len: "3:00", free: true, acts: [] };
  const sumEn = ADO_SHARED.songInlineSummary(unlistedFree, "en", ADO_SHARED.penOf(unlistedFree, PEN, Ten), [], [], Ten);
  assert.match(sumEn, /No live penlight color on record yet/);
  assert.match(sumEn, /no fixed chant or clap routine/);

  const sumTotEn = ADO_SHARED.songInlineSummary(byId.totmusica, "en", ADO_SHARED.penOf(byId.totmusica, PEN, Ten), [], [], Ten);
  assert.match(sumTotEn, /Recommended concert penlight color: Purple, Blue/);
  assert.match(sumTotEn, /no fixed chant or clap routine/);

  const sumJa = ADO_SHARED.songInlineSummary(byId.show, "ja", ADO_SHARED.penOf(byId.show, PEN, makeT("ja")), byId.show.tips, showLines, makeT("ja"));
  assert.match(sumJa, /「唱」/);
});

// ── 3. js/setlist.js (Contract B) ────────────────────────────────────────────

test("js/setlist: parseListHash & formatListHash across Set, Map, plain object, and null", () => {
  assert.equal(ADO_SETLIST.STORAGE_KEY, "practice-setlist");

  const idSet = new Set(["usseewa", "show", "odo"]);
  const idMap = new Map([["usseewa", 1], ["show", 1]]);
  const idObj = { usseewa: true, show: true };

  assert.deepEqual(ADO_SETLIST.parseListHash("#list=usseewa,show,usseewa,bad", idSet), ["usseewa", "show"]);
  assert.deepEqual(ADO_SETLIST.parseListHash("list=show,odo@42?x=1", idSet), ["show", "odo"]);
  assert.deepEqual(ADO_SETLIST.parseListHash("#list=usseewa,odo", idMap), ["usseewa"]);
  assert.deepEqual(ADO_SETLIST.parseListHash("#list=usseewa,toString,show", idObj), ["usseewa", "show"]);
  assert.deepEqual(ADO_SETLIST.parseListHash("#list=alpha, ,beta,alpha", null), ["alpha", "beta"]);
  assert.equal(ADO_SETLIST.parseListHash("#usseewa", idSet), null);
  assert.equal(ADO_SETLIST.parseListHash("#list=", idSet), null);
  assert.equal(ADO_SETLIST.parseListHash("", idSet), null);

  assert.equal(ADO_SETLIST.formatListHash(["usseewa", "show", "usseewa"]), "#list=usseewa,show");
});

test("js/setlist: storage load/save and toggle", () => {
  const mem = new Map();
  const webStorage = {
    getItem: k => (mem.has(k) ? mem.get(k) : null),
    setItem: (k, v) => mem.set(k, v),
    removeItem: k => mem.delete(k)
  };
  const appStore = {
    get: k => (mem.has(k) ? mem.get(k) : null),
    set: (k, v) => (v == null ? mem.delete(k) : mem.set(k, v))
  };
  const validSet = new Set(SONGS.map(s => s.id));

  assert.deepEqual(ADO_SETLIST.loadSetlist(webStorage, validSet), []);
  ADO_SETLIST.saveSetlist(webStorage, ["usseewa", "show", "usseewa"]);
  assert.deepEqual(ADO_SETLIST.loadSetlist(appStore, validSet), ["usseewa", "show"]);

  mem.set(ADO_SETLIST.STORAGE_KEY, "{bad-json");
  assert.deepEqual(ADO_SETLIST.loadSetlist(webStorage, validSet), []);
  mem.set(ADO_SETLIST.STORAGE_KEY, JSON.stringify(["usseewa", "nonexistent", 123, "show"]));
  assert.deepEqual(ADO_SETLIST.loadSetlist(webStorage, validSet), ["usseewa", "show"]);

  ADO_SETLIST.saveSetlist(webStorage, null);
  assert.equal(mem.has(ADO_SETLIST.STORAGE_KEY), false);

  const t1 = ADO_SETLIST.toggleSetlistId(["usseewa"], "show");
  assert.deepEqual(t1, { ids: ["usseewa", "show"], added: true });
  const t2 = ADO_SETLIST.toggleSetlistId(t1.ids, "usseewa");
  assert.deepEqual(t2, { ids: ["show"], added: false });
});

// ── 4. js/penlight.js (Contract C) ───────────────────────────────────────────

test("js/penlight: handles absent WebSocketCtor without throwing", () => {
  const states = [];
  const client = ADO_PENLIGHT.createPenlightClient({
    WebSocketCtor: null,
    onState: s => states.push(s)
  });

  assert.equal(client.isConnected(), false);
  assert.equal(client.isEnabled(), false);
  assert.equal(client.state, "disconnected");
  assert.doesNotThrow(() => client.connect());
  assert.doesNotThrow(() => client.setEnabled(true));
  assert.equal(client.send({ v: 1 }), false);
  assert.equal(client.sendImmediate({ v: 1 }), false);
  assert.doesNotThrow(() => client.disconnect());
  assert.ok(states.includes("unavailable"));
});

test("js/penlight: 5Hz throttling, sendImmediate, hello state, and clean disconnect", () => {
  const sockets = [];
  class MockWS {
    static CONNECTING = 0;
    static OPEN = 1;
    static CLOSED = 3;
    constructor(url) {
      this.url = url;
      this.readyState = MockWS.CONNECTING;
      this.sent = [];
      this.closed = false;
      sockets.push(this);
    }
    send(data) {
      this.sent.push(data);
    }
    close() {
      this.closed = true;
      this.readyState = MockWS.CLOSED;
      if (this.onclose) this.onclose({});
    }
    simulateOpen() {
      this.readyState = MockWS.OPEN;
      if (this.onopen) this.onopen({});
    }
    simulateMessage(payload) {
      if (this.onmessage) this.onmessage({ data: JSON.stringify(payload) });
    }
  }

  let fakeNow = 1000;
  const events = [];
  const client = ADO_PENLIGHT.createPenlightClient({
    url: "ws://127.0.0.1:51730/ado",
    throttleMs: 200,
    now: () => fakeNow,
    WebSocketCtor: MockWS,
    onState: (s, detail) => events.push({ s, detail })
  });

  assert.equal(client.connect(), true);
  assert.equal(sockets.length, 1);
  assert.equal(sockets[0].url, "ws://127.0.0.1:51730/ado");
  assert.equal(client.state, "connecting");

  sockets[0].simulateOpen();
  assert.equal(client.isConnected(), true);
  assert.equal(client.state, "connected");

  sockets[0].simulateMessage({ type: "hello", lamp: "linked" });
  assert.equal(events.at(-1).detail.lamp, "linked");

  // 5 Hz throttle (200ms): 0ms sends, +50ms & +199ms throttled, +200ms sends
  assert.equal(client.send({ seq: 1 }), true);
  fakeNow += 50;
  assert.equal(client.send({ seq: 2 }), false);
  fakeNow += 149;
  assert.equal(client.send({ seq: 3 }), false);
  fakeNow += 1;
  assert.equal(client.send({ seq: 4 }), true);
  // sendImmediate bypasses throttle
  assert.equal(client.sendImmediate({ seq: 5 }), true);

  assert.deepEqual(
    sockets[0].sent.map(x => JSON.parse(x).seq),
    [1, 4, 5]
  );

  // disconnect with optional stop payload
  client.disconnect({ v: 1, type: "stop" });
  assert.equal(client.isConnected(), false);
  assert.equal(client.state, "disconnected");
  assert.equal(sockets[0].closed, true);
  assert.deepEqual(JSON.parse(sockets[0].sent.at(-1)), { v: 1, type: "stop" });
});

test("js/penlight: exponential reconnect backoff while enabled and cancel on setEnabled(false)", async () => {
  const sockets = [];
  class MockWS {
    constructor(url) {
      this.url = url;
      this.readyState = 0;
      sockets.push(this);
    }
    send() {}
    close() {
      this.readyState = 3;
      if (this.onclose) this.onclose({});
    }
    simulateClose() {
      this.readyState = 3;
      if (this.onclose) this.onclose({});
    }
    simulateOpen() {
      this.readyState = 1;
      if (this.onopen) this.onopen({});
    }
  }

  const delays = [];
  const client = ADO_PENLIGHT.createPenlightClient({
    WebSocketCtor: MockWS,
    backoffBaseMs: 15,
    backoffMaxMs: 40,
    maxRetries: 5,
    onState: (s, detail) => {
      if (s === "reconnecting") delays.push(detail.delay);
    }
  });

  client.setEnabled(true);
  assert.equal(client.isEnabled(), true);
  assert.equal(sockets.length, 1);

  // Trigger 3 consecutive closes -> delays should grow exponentially: 15, 30, 40 (capped)
  sockets[0].simulateClose();
  await new Promise(r => setTimeout(r, 25));
  assert.equal(sockets.length, 2);

  sockets[1].simulateClose();
  await new Promise(r => setTimeout(r, 40));
  assert.equal(sockets.length, 3);

  sockets[2].simulateClose();
  await new Promise(r => setTimeout(r, 50));
  assert.equal(sockets.length, 4);

  assert.deepEqual(delays, [15, 30, 40]);

  // Successful open resets backoff retryCount back to 0
  sockets[3].simulateOpen();
  sockets[3].simulateClose();
  assert.equal(delays.at(-1), 15);

  // Disabling cancels pending reconnect timer
  client.setEnabled(false);
  assert.equal(client.isEnabled(), false);
  const countAtDisable = sockets.length;
  await new Promise(r => setTimeout(r, 35));
  assert.equal(sockets.length, countAtDisable);
});

test("shared/render: hold override in penOf and single Latin char in jaHTML", () => {
  const holdPen = ADO_SHARED.penOf({ id: "usseewa", hold: true }, PEN);
  assert.equal(holdPen.none, true);
  assert.deepEqual(holdPen.keys, ["青"]);

  const singleLatin = ADO_SHARED.jaHTML("Aだよ");
  assert.equal(singleLatin.includes('class="kw"'), false);
  assert.ok(singleLatin.includes(">A</span>"));
});

test("js/penlight: SecurityError and maxRetries transition safely to unavailable", async () => {
  class SecErrWS {
    constructor() {
      const err = new Error("blocked");
      err.name = "SecurityError";
      throw err;
    }
  }
  const c1 = ADO_PENLIGHT.createPenlightClient({ WebSocketCtor: SecErrWS });
  assert.equal(c1.connect(), false);
  assert.equal(c1.state, "unavailable");

  let attempts = 0;
  class FailWS {
    constructor() {
      attempts++;
      this.readyState = 0;
    }
    close() {}
    fail() {
      this.readyState = 3;
      if (this.onclose) this.onclose({});
    }
  }
  const sockets = [];
  class TrackFailWS extends FailWS {
    constructor() {
      super();
      sockets.push(this);
    }
  }
  const c2 = ADO_PENLIGHT.createPenlightClient({
    WebSocketCtor: TrackFailWS,
    backoffBaseMs: 5,
    backoffMaxMs: 10,
    maxRetries: 2
  });
  c2.setEnabled(true);
  sockets[0].fail();
  await new Promise(r => setTimeout(r, 15));
  sockets[1].fail();
  await new Promise(r => setTimeout(r, 20));
  sockets[2].fail();
  assert.equal(attempts, 3);
  assert.equal(c2.state, "unavailable");
});

test("shared/render: singWindow isolates sub-line sing range (e.g. giragira 1:26 prefix, suffix, mid-line, ruby, and word timings)", () => {
  // giragira n=12: 85.7s -> 91.65s, only leading "ギラギラ" (4 of 13 chars) is sung
  const gira = ADO_SHARED.singWindow(
    { t: 85.7, ja: "ギラギラ輝いて私は夜を呑み", sing: ["ギラギラ"] },
    91.65
  );
  assert.equal(gira.startRatio, 0);
  assert.ok(Math.abs(gira.endRatio - 4 / 13) < 1e-6);
  assert.equal(gira.t0, 85.7);
  assert.ok(Math.abs(gira.t1 - (85.7 + (91.65 - 85.7) * 0.9 * (4 / 13))) < 1e-6);
  assert.equal(gira.partial, true);

  // Suffix sing (e.g. odo n=8): starts late in the line, ends at vocalEnd
  const odo = ADO_SHARED.singWindow(
    { t: 38.55, ja: "繋がろうひとりよりふたり　増えたら安心　心配ないや", sing: ["心配ないや"] },
    42.95
  );
  assert.ok(odo.startRatio > 0.7);
  assert.equal(odo.endRatio, 1);
  assert.ok(odo.t0 > 41.0);
  assert.equal(odo.partial, true);

  // Mid-line sing with ruby annotations stripped properly ("思いっ切り Clap 一気に" = 13 units; "Clap" = 6..9)
  const mid = ADO_SHARED.singWindow(
    { t: 10, ja: "思(おも)いっ切(き)り Clap 一気(いっき)に", sing: ["Clap"] },
    16
  );
  assert.ok(Math.abs(mid.startRatio - 6 / 13) < 1e-6);
  assert.ok(Math.abs(mid.endRatio - 10 / 13) < 1e-6);
  assert.equal(mid.partial, true);

  // Word-level timing overrides proportional split when lengths match unit count
  const words = [
    { start: 10.0, end: 10.4 },
    { start: 10.4, end: 10.8 },
    { start: 10.8, end: 11.2 },
    { start: 11.2, end: 11.5 },
    { start: 11.5, end: 13.0 }
  ];
  const timed = ADO_SHARED.singWindow(
    { t: 10, ja: "ギラギラ輝", sing: ["ギラギラ"] },
    15,
    words
  );
  assert.equal(timed.t0, 10.0);
  assert.equal(timed.t1, 11.5);
});

test("tools/visitor-worker: GET/POST counting, INITIAL_COUNT, CORS allowlist, and validation", async () => {
  const { default: worker, __resetStateForTest } = await import("../tools/visitor-worker/worker.js");
  __resetStateForTest();
  const store = new Map();
  const env = {
    INITIAL_COUNT: "100",
    VISITS: {
      get: async k => (store.has(k) ? store.get(k) : null),
      put: async (k, v) => { store.set(k, v); }
    }
  };
  const req = (method, origin = "https://ado.kuti.cc", path = "/") =>
    new Request("https://ado-visits.example.workers.dev" + path, {
      method,
      headers: {
        "User-Agent": "Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/131.0.0.0 Safari/537.36",
        ...(origin ? { Origin: origin } : {})
      }
    });

  const g0 = await worker.fetch(req("GET"), env);
  assert.equal(g0.status, 200);
  assert.equal((await g0.json()).count, 100);
  assert.equal(g0.headers.get("Access-Control-Allow-Origin"), "https://ado.kuti.cc");

  const p1 = await worker.fetch(req("POST"), env);
  assert.equal(p1.status, 200);
  assert.equal((await p1.json()).count, 101);

  const p2 = await worker.fetch(req("POST", "http://127.0.0.1:4173", "/api/visit"), env);
  assert.equal(p2.status, 200);
  assert.equal((await p2.json()).count, 102);

  const badOrigin = await worker.fetch(req("POST", "https://evil.example.com"), env);
  assert.equal(badOrigin.status, 403);

  const badMethod = await worker.fetch(req("DELETE"), env);
  assert.equal(badMethod.status, 405);

  const noKv = await worker.fetch(req("POST"), {});
  assert.equal(noKv.status, 503);
});

test("tools/visitor-worker: batches KV writes, never rolls back, and survives KV put failures", async () => {
  const { default: worker, __resetStateForTest } = await import("../tools/visitor-worker/worker.js");
  __resetStateForTest();
  const store = new Map([["ado_visitors", "1000"]]);
  let puts = 0;
  let failPut = false;
  const env = {
    INITIAL_COUNT: "100",
    FLUSH_COUNT: "5",
    FLUSH_INTERVAL_MS: "60000",
    VISITS: {
      get: async k => (store.has(k) ? store.get(k) : null),
      put: async (k, v) => {
        puts += 1;
        if (failPut) throw new Error("KV put() limit exceeded");
        store.set(k, v);
      }
    }
  };
  const req = method =>
    new Request("https://ado-visits.example.workers.dev/api/visit", {
      method,
      headers: {
        Origin: "https://ado.kuti.cc",
        "User-Agent": "Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/131.0.0.0 Safari/537.36"
      }
    });

  // Cold start: first POST flushes immediately so single low-traffic visits aren't lost
  const r1 = await worker.fetch(req("POST"), env);
  assert.equal((await r1.json()).count, 1001);
  assert.equal(puts, 1);
  assert.equal(store.get("ado_visitors"), "1001");

  // Next 4 POSTs accumulate in memory without hitting KV
  for (let i = 2; i <= 5; i++) {
    const r = await worker.fetch(req("POST"), env);
    assert.equal((await r.json()).count, 1000 + i);
  }
  assert.equal(puts, 1);
  assert.equal(store.get("ado_visitors"), "1001");

  // Simulate another PoP writing +10 to KV before our 5th buffered POST triggers flush
  store.set("ado_visitors", "1011");
  const r6 = await worker.fetch(req("POST"), env);
  assert.equal((await r6.json()).count, 1006); // response returns local count immediately
  assert.equal(puts, 2);
  assert.equal(store.get("ado_visitors"), "1016"); // merged 1011 + 5

  // Simulate stale KV read (lower than baseCount 1016): must not roll back
  store.set("ado_visitors", "1005");
  for (let i = 0; i < 5; i++) {
    await worker.fetch(req("POST"), env);
  }
  assert.equal(puts, 3);
  assert.equal(store.get("ado_visitors"), "1021"); // Math.max(1016, 1005) + 5

  // Simulate KV put failure: API still returns 200 and preserves buffered delta with backoff
  failPut = true;
  for (let i = 0; i < 5; i++) {
    const r = await worker.fetch(req("POST"), env);
    assert.equal(r.status, 200);
    assert.equal((await r.json()).count, 1022 + i);
  }
  assert.equal(puts, 4); // attempted once, failed, entered backoff
  const rAfterFail = await worker.fetch(req("POST"), env);
  assert.equal(rAfterFail.status, 200);
  assert.equal((await rAfterFail.json()).count, 1027);
  assert.equal(puts, 4); // backed off, did not hammer KV again
});

test("shared/render: alertArt claps3, climax sparkles, and cameo variants have unique filter IDs", () => {
  const { alertArt } = ADO_SHARED;
  assert.ok(alertArt.claps3.includes("ap-claps3"), "claps3 應包含 .ap-claps3");
  assert.ok(alertArt.claps3.includes("ap-fx-climax"), "正式字卡應包含高潮閃星圖層 .ap-fx-climax");
  assert.ok(alertArt.wave.includes("ap-fx-climax"), "wave 字卡應包含 .ap-fx-climax");

  const ids = new Set();
  for (const kind of ["phones", "record", "search", "notes", "cheer"]) {
    const svg = alertArt.cameo(kind);
    assert.ok(svg.includes(`ap-cameo-${kind}`), `cameo(${kind}) 應包含 .ap-cameo-${kind}`);
    assert.equal(svg.includes("ap-fx-climax"), false, `cameo(${kind}) 不應包含高潮閃星圖層`);
    const m = svg.match(/id="(ap-rim-\d+)"/);
    assert.ok(m, `cameo(${kind}) 應有濾鏡 ID`);
    assert.equal(ids.has(m[1]), false, `cameo(${kind}) 濾鏡 ID 應唯一`);
    ids.add(m[1]);
  }
  assert.ok(alertArt.cameo("search").includes("ap-search"));
  assert.ok(alertArt.cameo("notes").includes("ap-notes"));
  assert.ok(alertArt.cameo("cheer").includes("ap-fx-cheer"));
  assert.ok(alertArt.cameo("unknown").includes("ap-cameo-phones"));
});
