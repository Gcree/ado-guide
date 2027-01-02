// 演出時鐘（shared/show.js）的單元測試：逐句應援 → 觀眾動作、手燈色、火柱
import test from "node:test";
import assert from "node:assert/strict";
import { createRequire } from "node:module";
const require = createRequire(import.meta.url);
const SHOW = require("./show.js");

const song = {
  pen: ["#5d9dfe", "#f2efe8"],
  beat: [120, 0, 1],                 // 每拍 0.5 秒，0 秒是小節第一拍
  climax: 40,
  lines: [
    { time: 0, jp: "前奏" },
    { time: 10, jp: "拍手", acts: ["clap"] },
    { time: 20, jp: "反拍", acts: ["clap"], call: "反拍" },
    { time: 30, jp: "大合唱", acts: ["sing"] },
    { time: 35, jp: "跳", acts: ["jump"] },
    { time: 38, jp: "輕搖", acts: ["sway"] },
    { time: 45, jp: "安靜聽", acts: ["listen"] },
    { time: 50, jp: "（間奏）", acts: ["call"], call: "Hey!", duration: 2 }
  ]
};

test("逐句應援：每一句對到對的動作，duration 過了就沒有句子", () => {
  const sh = SHOW.prepare(song);
  const cue = t => SHOW.cueAt(sh, t, SHOW.lineAt(sh, t));
  assert.equal(cue(5), "");
  assert.equal(cue(12), "clap");
  assert.equal(cue(31), "sing");
  assert.equal(cue(36), "jump");
  assert.equal(cue(39), "sway");
  assert.equal(cue(46), "listen");
  assert.equal(cue(51), "call");
  assert.equal(SHOW.lineAt(sh, 53), -1, "間奏 2 秒後就沒有句子");
  assert.equal(cue(-1), "");
});

test("觀眾：拍手放到胸前、反拍拍手兩拍合一次、大合唱舉高、跳躍彈起", () => {
  const sh = SHOW.prepare(song);
  const g = t => SHOW.target(sh, t, true);
  assert.equal(g(10).clap, 1);
  assert.equal(g(10).clapPulse, 1, "拍點上兩手合起來");
  assert.ok(g(10.25).clapPulse < .01, "兩拍中間張最開");
  assert.equal(g(20).offbeat, true);
  // 反拍：第 2、4 拍（x = 1、3）合
  assert.ok(g(20.5).clapPulse > .99, "反拍在第 2 拍合");
  assert.ok(g(21).clapPulse < .01, "反拍在第 3 拍張開");
  assert.equal(g(31).raise, 1);
  assert.equal(g(5).raise, .35);
  assert.equal(g(36).jump, .16);
  assert.equal(g(39).amp, .28, "輕搖幅度介於安靜聽與大揮之間");
  assert.equal(g(39).raise, .42, "輕搖保持胸前高度");
  assert.equal(g(39).bright, .85, "輕搖維持溫和亮度");
  assert.equal(g(46).bright, .5, "安靜聽亮度減半");
  assert.equal(SHOW.target(sh, 12, false).clap, 0, "沒在播就不拍手");
});

test("手燈色：一般每 2 拍換，拍手每拍換，副歌高潮每半拍換", () => {
  const sh = SHOW.prepare(song);
  const idx = t => SHOW.target(sh, t, true).colIdx;
  assert.equal(idx(5), idx(5.5), "一般兩拍同色");
  assert.notEqual(idx(5), idx(6));
  assert.notEqual(idx(12), idx(12.5), "拍手每拍換");
  assert.notEqual(idx(40.1), idx(40.35), "高潮每半拍換");
  assert.equal(SHOW.target(sh, 40.5, true).climax, true);
});

test("火柱：播過副歌高潮噴一次；倒回高潮前再播到會再噴；暫停不噴", () => {
  const show = SHOW.createShow(song);
  const fires = [];
  for (let t = 39; t < 42; t += .05) if (show.step(t, true, .05).fire) fires.push(+t.toFixed(2));
  assert.equal(fires.length, 1);
  assert.ok(Math.abs(fires[0] - 40) < .1);
  show.step(20, true, .05);
  let again = false;
  for (let t = 39.9; t < 40.5; t += .05) again = show.step(t, true, .05).fire || again;
  assert.ok(again, "倒回去再播會再噴");
  const paused = SHOW.createShow(song);
  for (let t = 39; t < 42; t += .05) assert.equal(paused.step(t, false, .05).fire, false);
});

test("平滑過渡：大合唱的手燈慢慢舉起來；減少動態時不擺不跳", () => {
  const show = SHOW.createShow(song);
  let s = show.step(30, true, .016);
  assert.ok(s.raise < .5, "第一幀還沒舉高");
  for (let i = 0; i < 120; i++) s = show.step(30 + i * .016, true, .016);
  assert.ok(s.raise > .95, "兩秒內舉高");
  const still = SHOW.createShow(song, { still: true }).step(36, true, .016);
  assert.equal(still.swing, 0);
  assert.equal(still.jump, 0);
});

test("整首沒逐句標記：自由跟節奏；應援還在整理：不做動作", () => {
  const free = SHOW.prepare({ lines: [{ time: 0, jp: "a" }] });
  assert.equal(SHOW.cueAt(free, 1, 0), "free");
  const hold = SHOW.prepare({ hold: true, lines: [{ time: 0, jp: "a", acts: ["clap"] }] });
  assert.equal(hold.tagged, false);
  assert.equal(SHOW.prepare({}).pen.length, 1, "沒有手燈色時用藍色");
});

test("邊界條件：空歌詞、重疊應援句、無拍點／即時模式、高潮於 t=0", () => {
  // 空 lines
  const empty = SHOW.prepare({ pen: ["#02b4f5"], beat: [120, 0, 1], lines: [] });
  assert.equal(SHOW.lineAt(empty, 5), -1);
  assert.equal(SHOW.cueAt(empty, 5, -1), "free");
  const sEmpty = SHOW.createShow({ lines: [] }).step(10, true, 0.016);
  assert.equal(sEmpty.line, -1);
  assert.equal(sEmpty.fire, false);

  // 重疊句子：後一句開始時切換到後一句；acts 同時有 listen 與其他動作時 listen 優先
  const overlap = SHOW.prepare({
    pen: ["#5d9dfe", "#ff4a5a"],
    beat: [128, 0, 1],
    lines: [
      { time: 10, duration: 8, jp: "第一句", acts: ["clap"] },
      { time: 12, duration: 4, jp: "第二句重疊", acts: ["jump"] },
      { time: 20, duration: 5, jp: "安靜聽優先", acts: ["listen", "sing"] }
    ]
  });
  assert.equal(SHOW.lineAt(overlap, 11), 0);
  assert.equal(SHOW.lineAt(overlap, 13), 1);
  assert.equal(SHOW.cueAt(overlap, 13, 1), "jump");
  assert.equal(SHOW.lineAt(overlap, 17), -1, "第二句結束後不回退到已過的前一句");
  assert.equal(SHOW.cueAt(overlap, 22, 2), "listen");

  // 無拍點（beat: null 或 bpm=0）的即時模式運作正常、不產生 NaN
  const noBeat = SHOW.createShow({
    pen: ["#5d9dfe", "#f2efe8", "#ff4a5a"],
    beat: [0, 0, 0],
    climax: 0,
    lines: [{ time: 0, jp: "Live!", acts: ["clap"] }]
  });
  const st0 = noBeat.step(0, true, 0.016);
  assert.equal(st0.fire, true, "climax = 0 開播立刻噴火");
  assert.equal(st0.climax, true);
  assert.ok(Number.isFinite(st0.hit) && Number.isFinite(st0.clapPulse) && Number.isFinite(st0.swing));
  const stLive = noBeat.step(4.5, true, 0.05);
  assert.equal(stLive.fire, false);
  assert.equal(stLive.colIdx, 1, "沒拍點時每 4 秒換色");
});

test("給燈光的訊號：小節第幾拍、第一拍、拍內進度、一拍幾秒、安靜聽；沒拍點時都是 0", () => {
  const show = SHOW.createShow(song);
  const a = show.step(12, true, .016), b = show.step(12.75, true, .016);
  assert.deepEqual([a.bar, a.down, a.beatF, a.beatP, a.ballad, a.playing], [0, true, 0, .5, false, true]);
  assert.deepEqual([b.bar, b.down, b.beatF], [1, false, .5]);
  const free = SHOW.createShow({ ballad: true, lines: [{ time: 0, jp: "a" }] }).step(1, false, .016);
  assert.deepEqual([free.bar, free.down, free.beatF, free.beatP, free.ballad, free.playing], [0, false, 0, 0, true, false]);
});

test("單鈕自動應援辨識：完全依曲目應援標示執行，未播歌或無標記一律維持揮手燈（不隨意拍手或跳躍）", () => {
  // 播歌中：對應各類逐句應援標示
  assert.deepEqual(SHOW.resolveCheer({ playing: true, cue: "clap", now: 1000, taps: [1000] }), { action: "clap", sub: "clap", source: "song", streak: 1 });
  assert.deepEqual(SHOW.resolveCheer({ playing: true, cue: "clap", offbeat: true, now: 1000, taps: [1000] }), { action: "clap", sub: "offbeat", source: "song", streak: 1 });
  assert.equal(SHOW.resolveCheer({ playing: true, cue: "jump", now: 1000, taps: [1000] }).action, "jump");
  assert.equal(SHOW.resolveCheer({ playing: true, cue: "sing", now: 1000, taps: [1000] }).action, "raise");
  assert.equal(SHOW.resolveCheer({ playing: true, cue: "call", now: 1000, taps: [1000] }).action, "call");
  assert.equal(SHOW.resolveCheer({ playing: true, cue: "sway", now: 1000, taps: [1000] }).action, "sway");
  assert.equal(SHOW.resolveCheer({ playing: true, cue: "listen", now: 1000, taps: [1000] }).action, "sway");
  assert.equal(SHOW.resolveCheer({ playing: true, cue: "wave", now: 1000, taps: [1000] }).action, "wave");
  assert.equal(SHOW.resolveCheer({ playing: true, cue: "wave", climax: true, now: 1900, taps: [1000, 1300, 1600, 1900] }).action, "wave");
  assert.equal(SHOW.resolveCheer({ playing: true, cue: "free", climax: true, now: 1900, taps: [1000, 1300, 1600, 1900] }).action, "wave");

  // 未播歌：不論單按、快節奏連按或長按，一律維持揮手燈，不隨便跳起來或拍手
  assert.equal(SHOW.resolveCheer({ playing: false, now: 1000, taps: [1000] }).action, "wave");
  assert.equal(SHOW.resolveCheer({ playing: false, now: 1300, taps: [1000, 1300] }).action, "wave");
  assert.equal(SHOW.resolveCheer({ playing: false, now: 1600, taps: [1000, 1300, 1600] }).action, "wave");
  assert.equal(SHOW.resolveCheer({ playing: false, now: 1900, taps: [1000, 1300, 1600, 1900] }).action, "wave");
  assert.equal(SHOW.resolveCheer({ playing: false, hold: true, now: 1900, taps: [1000, 1300, 1600, 1900] }).action, "wave");
});

test("保留逐句 sing / tr / ro 與進拍前 4 拍預告（nextCue）", () => {
  const sh = SHOW.prepare({
    beat: [120, 0, 1], // P = 0.5s, leadWin = 2.0s
    lines: [
      { time: 5, jp: "前奏後唱這句", tr: "翻譯", ro: "romaji", acts: ["sing", "clap"], sing: ["唱這句"], call: "拍三下" },
      { time: 10, jp: "普通聽歌" },
      { time: 14, jp: "（間奏）", acts: ["call"], call: "Hey! Hey!" },
      { time: 16, jp: "連續喊同一句", acts: ["call"], call: "Hey! Hey!" },
      { time: 20, jp: "反拍段", acts: ["clap"], call: "第 2、4 拍反拍" }
    ]
  });
  assert.deepEqual(sh.lines[0].sing, ["唱這句"]);
  assert.equal(sh.lines[0].tr, "翻譯");
  assert.equal(sh.lines[0].ro, "romaji");
  assert.equal(SHOW.lineCue(sh, sh.lines[4]), "offbeat");

  // 開場空檔 3.4 秒（距離 t=5 還有 1.6 秒 = 4 拍內）：預告第 0 句
  const n0 = SHOW.nextCue(sh, 3.4, -1);
  assert.ok(n0, "空檔 4 拍內應回傳預告");
  assert.equal(n0.idx, 0);
  assert.equal(n0.cue, "sing");
  assert.equal(n0.beatsLeft, 4);

  // 太遠（t=1.0 距離 t=5 還有 4 秒）不預告
  assert.equal(SHOW.nextCue(sh, 1.0, -1), null);

  // 普通聽歌段（第 1 句，t=12.6，距離第 2 句 Hey! Hey! 剩 1.4 秒 = 3 拍）應預告喊聲
  const n2 = SHOW.nextCue(sh, 12.6, 1);
  assert.ok(n2);
  assert.equal(n2.idx, 2);
  assert.equal(n2.cue, "call");
  assert.equal(n2.beatsLeft, 3);

  // 連續相同動作＋相同喊聲短句（第 2 句 -> 第 3 句）不重複洗版預告
  assert.equal(SHOW.nextCue(sh, 14.5, 2), null);

  // hold 狀態清空 sing / call，且不回傳預告
  const held = SHOW.prepare({ hold: true, lines: [{ time: 5, jp: "a", acts: ["sing"], sing: ["a"], call: "Hey" }] });
  assert.deepEqual(held.lines[0].sing, []);
  assert.equal(held.lines[0].call, null);
  assert.equal(SHOW.nextCue(held, 4.0, -1), null);
});
