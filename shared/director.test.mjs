// LED 導播（shared/director.js）的單元測試：分鏡表連續、應援提早切譜面、高潮、切點對拍子、找到你、音符
import test from "node:test";
import assert from "node:assert/strict";
import { createRequire } from "node:module";
const require = createRequire(import.meta.url);
const SHOW = require("./show.js");
const D = require("./director.js");

// 120 BPM（每拍 0.5 秒、0 秒是小節第一拍），4 秒一句
const lines = [];
for (let i = 0; i < 30; i++) {
  const t = 8 + i * 4, l = { time: t, jp: "歌詞" + i, duration: 3.6 };
  if (i === 5) Object.assign(l, { acts: ["clap"] });
  if (i === 6) Object.assign(l, { acts: ["call"], call: "Hey!" });
  if (i === 12) Object.assign(l, { acts: ["clap"], call: "反拍" });
  if (i >= 16 && i <= 18) Object.assign(l, { acts: ["sing"] });
  lines.push(l);
}
const sh = SHOW.prepare({ pen: ["#5d9dfe"], beat: [120, 0, 1], climax: 100, lines });
const board = D.plan(sh, { dur: 140 });
const segs = board.segs;
const at = t => segs[D.at(board, t)];

test("分鏡表從 0 秒連到歌尾、沒有空隙", () => {
  assert.equal(segs[0].t0, 0);
  assert.equal(segs[segs.length - 1].t1, 140);
  for (let i = 1; i < segs.length; i++) assert.ok(Math.abs(segs[i].t0 - segs[i - 1].t1) < 1e-9, `第 ${i} 格接得上`);
});

test("有應援的句子提早切應援譜面，兩面都是；連續兩句不切走", () => {
  const s = at(28 - 1);                                    // 第 5 句 28 秒拍手，提早 4 拍（2 秒）
  assert.equal(s.type, "chart");
  assert.deepEqual([s.L.m, s.R.m], ["chart", "chart"]);
  assert.equal(at(32.5).type, "chart", "下一句喊聲接著放譜面");
  assert.equal(s.tr, "glitch");
  assert.equal(s.looks.riser.m, "chart", "平台正面也放譜面");
  assert.equal(s.looks.wall.m, "chart", "外側大螢幕也放");
});

test("副歌高潮：左邊觀眾空拍、右邊光影爆開、閃白轉場", () => {
  const s = at(100.1);
  assert.equal(s.type, "climax");
  assert.equal(s.t0, 100);
  assert.equal(s.L.m, "crowd");
  assert.equal(s.cam, "crane");
  assert.deepEqual(s.R, { m: "vj", vj: D.VJ.burst });
  assert.equal(s.tr, "flash");
  assert.equal(s.looks.wall.m, "crowd");
});

test("一般的句子：一面歌詞、一面拍觀眾或光影；大合唱拍觀眾", () => {
  const s = at(12);
  assert.equal(s.type, "lyric");
  assert.ok([s.L.m, s.R.m].includes("lyric"));
  assert.ok([s.L.m, s.R.m].some(m => m === "crowd" || m === "vj"));
  const sing = at(74);
  assert.equal(sing.type, "sing");
  assert.ok([sing.L.m, sing.R.m].includes("crowd") && [sing.L.m, sing.R.m].includes("lyric"));
  assert.equal(sing.looks.wall.m, "crowd", "大合唱外側大螢幕拍觀眾");
});

test("鏡頭 2–4 小節（除了譜面、高潮），切點對拍子", () => {
  for (const s of segs) {
    if (s.type === "chart" || s.type === "climax" || s.t1 === 140) continue;
    const len = s.t1 - s.t0;
    assert.ok(len >= 3 - 1e-6 && len <= 8 + 1e-6, `${s.t0}–${s.t1} ${s.type} 長 ${len}`);
  }
  for (const s of segs.slice(1)) assert.ok(Math.abs(s.t0 * 2 - Math.round(s.t0 * 2)) < 1e-6, `${s.t0} 在拍子上`);
});

test("找到你：挑一格拍觀眾的，大合唱優先", () => {
  assert.equal(board.you.length, 1);
  const s = segs[board.you[0]];
  assert.equal(s.cam, "you");
  assert.ok(s.L.m === "crowd" || s.R.m === "crowd");
  assert.equal(s.type, "sing");
});

test("音符：拍手每拍一個、反拍在第 2、4 拍、喊聲一個帶長度和內容", () => {
  const ns = D.notes(sh, 140);
  const clap = ns.filter(n => n.line === 5);
  assert.equal(clap.length, 8);                             // 28–31.6 秒：28, 28.5 … 31.5
  assert.ok(clap[0].first && !clap[1].first);
  const off = ns.filter(n => n.line === 12);
  assert.ok(off.every(n => n.kind === "offbeat" && Math.round(n.t * 2) % 2 === 1), "反拍都在奇數拍");
  const call = ns.find(n => n.kind === "call");
  assert.equal(call.label, "Hey!");
  assert.ok(call.len > 3);
  for (let i = 1; i < ns.length; i++) assert.ok(ns[i].t >= ns[i - 1].t);
});

test("沒有拍點的歌：每句一個音符，鏡頭照秒數切", () => {
  const sh2 = SHOW.prepare({ pen: ["#fff"], beat: null, climax: null, lines });
  const b2 = D.plan(sh2, { dur: 140 });
  assert.equal(D.notes(sh2, 140).filter(n => n.line === 5).length, 1);
  assert.ok(b2.segs.every(s => s.t1 > s.t0));
  assert.ok(!b2.segs.some(s => s.type === "climax"));
});

test("沒選歌、還沒開演", () => {
  const a = D.idle(3), b = D.idle(9);
  assert.notEqual(a.key, b.key);
  assert.ok(a.looks && a.L && a.R);
  const sb = D.standby();
  assert.equal(sb.cam, "");
  assert.ok(D.ROLES.every(r => sb.looks[r].m === "flow"));
});

test("每種場景每個角色都有畫面", () => {
  for (const [k, look] of Object.entries(D.LOOK)) for (const r of D.ROLES) assert.ok(look[r] && look[r].m, `${k}.${r}`);
});

test("邊界條件：空歌詞、重疊應援與高潮、dur > 150 挑兩格找到你、即時輪播模式", () => {
  // 1. 空 lines
  const emptySh = SHOW.prepare({ pen: ["#5d9dfe"], beat: [120, 0, 1], lines: [] });
  const emptyBoard = D.plan(emptySh, { dur: 40 });
  assert.equal(emptyBoard.dur, 40);
  assert.ok(emptyBoard.segs.length >= 1);
  assert.equal(emptyBoard.segs[0].t0, 0);
  assert.equal(emptyBoard.segs[emptyBoard.segs.length - 1].t1, 40);
  assert.deepEqual(D.notes(emptySh, 40), []);
  assert.equal(D.at({ segs: [] }, 5), -1);

  // 2. 重疊應援與高潮同時發生：高潮期間右邊保留 chart、分鏡無重疊或倒退
  const ovLines = [
    { time: 10, duration: 12, jp: "大合唱", acts: ["sing"] },
    { time: 14, duration: 6, jp: "重疊拍手", acts: ["clap"] },
    { time: 30, duration: 8, jp: "高潮同時喊聲", acts: ["call"], call: "Hey!" }
  ];
  const ovSh = SHOW.prepare({ pen: ["#5d9dfe"], beat: [120, 0, 1], climax: 31, lines: ovLines });
  const ovBoard = D.plan(ovSh, { dur: 60 });
  for (let i = 0; i < ovBoard.segs.length; i++) {
    assert.ok(ovBoard.segs[i].t1 > ovBoard.segs[i].t0, `seg ${i} 長度為正`);
    if (i > 0) assert.ok(Math.abs(ovBoard.segs[i].t0 - ovBoard.segs[i - 1].t1) < 1e-9);
  }
  const cxSeg = ovBoard.segs[D.at(ovBoard, 31.5)];
  assert.equal(cxSeg.type, "climax");
  assert.equal(cxSeg.L.m, "crowd");
  assert.equal(cxSeg.R.m, "chart", "高潮期間剛好有應援時右螢幕保留譜面");

  // 3. 歌長 dur > 150：挑選 2 格「找到你」且間隔 >= 60 秒
  const longLines = [];
  for (let i = 0; i < 48; i++) {
    const l = { time: 8 + i * 4, jp: "長歌" + i, duration: 3.6 };
    if ((i >= 8 && i <= 11) || (i >= 30 && i <= 33)) l.acts = ["sing"];
    longLines.push(l);
  }
  const longSh = SHOW.prepare({ pen: ["#5d9dfe"], beat: [120, 0, 1], climax: 170, lines: longLines });
  const longBoard = D.plan(longSh, { dur: 220 });
  assert.equal(longBoard.you.length, 2, "超過 150 秒的歌應挑出 2 格找到你");
  const y0 = longBoard.segs[longBoard.you[0]], y1 = longBoard.segs[longBoard.you[1]];
  assert.equal(y0.cam, "you");
  assert.equal(y1.cam, "you");
  assert.ok(y1.t0 - y0.t0 >= 60, `兩格找到你間隔 ${(y1.t0 - y0.t0).toFixed(1)}s 應 >= 60s`);

  // 4. 即時（idle）負時間與長秒數不越界
  const idleNeg = D.idle(-10);
  assert.ok(idleNeg.L && idleNeg.R && idleNeg.looks);
});
