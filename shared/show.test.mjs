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
