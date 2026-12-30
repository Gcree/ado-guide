// 燈光師（shared/lighting.js）的單元測試：主歌留白、抒情不開高能量燈、大合唱暖盲閃、高潮全開、黑場、頻閃安全間隔
import test from "node:test";
import assert from "node:assert/strict";
import { createRequire } from "node:module";
const require = createRequire(import.meta.url);
const LD = require("./lighting.js");
const SHOW = require("./show.js");
const DIR = require("./director.js");

const DT = 1 / 60;
const st = (o = {}) => ({ t: 0, playing: true, swing: 0, hit: 0, beatP: 0.5, bar: 0, down: false, beatF: 0, cue: "", climax: false, ballad: false, ...o });
// 同一種段落跑 sec 秒，回傳最後的狀態；each(L, t) 每一幀看一次
function run(ld, type, sec, o = {}, each) {
  let L;
  const { t0 = 0, seg = {}, fk = 0, ...rest } = o;
  for (let i = 0; i < sec / DT; i++) {
    const t = t0 + i * DT, x = t / 0.5;
    L = ld.step(st({ t, swing: x, beatF: x % 1, bar: Math.floor(x) % 4, down: Math.floor(x) % 4 === 0, hit: Math.exp(-(x % 1) * 3), climax: type === "climax", ...rest }), { type, key: type, t0, ...seg }, typeof fk === "function" ? fk(t - t0) : fk, DT);
    if (each) each(L, t);
  }
  return L;
}
const settle = (type, o) => ({ ...run(LD.createLighting(), type, 3, o) });

test("抒情（calm）和安靜聽的歌（ballad）：盲閃、頻閃、雷射全程是 0，搖頭燈和側燈塔 ≤ 0.1", () => {
  const check = L => {
    assert.equal(L.blinderThermal, 0);
    assert.equal(L.strobe, 0);
    assert.equal(L.laserGain, 0);
    assert.ok(L.mh <= 0.1 && L.boom <= 0.1, `mh ${L.mh}、boom ${L.boom}`);
  };
  run(LD.createLighting(), "calm", 4, {}, check);
  for (const type of ["intro", "lyric", "chart", "gap", "sing", "climax", "outro"]) run(LD.createLighting(), type, 4, { ballad: true, fk: 1 }, check);
});

test("主歌留白：平均開啟度明顯低於大合唱和高潮，雷射、盲閃都沒開", () => {
  const lyric = settle("lyric"), sing = settle("sing"), climax = settle("climax");
  assert.ok(lyric.energy < sing.energy * 0.6, `${lyric.energy} / ${sing.energy}`);
  assert.ok(sing.energy < climax.energy * 0.8, `${sing.energy} / ${climax.energy}`);
  assert.equal(lyric.laserGain, 0);
  assert.equal(lyric.blinderThermal, 0);
  assert.ok(LD.GROUPS.filter(g => lyric[g] > 0.25).length <= 3, "主歌最多三組燈（含籠頂光）看得出來有開");
});

test("每一段都有籠後背光，而且比追蹤燈亮：Ado 靠逆光勾剪影", () => {
  for (const type of ["intro", "calm", "lyric", "chart", "gap", "sing", "climax", "outro", "idle"]) {
    const L = settle(type);
    assert.ok(L.back >= 0.5 && L.back > L.follow, `${type}：back ${L.back}、follow ${L.follow}`);
  }
});

test("大合唱：鎢絲盲閃升到 0.45–0.65 並維持；離開後慢慢冷卻（不是瞬間關）", () => {
  const ld = LD.createLighting();
  run(ld, "lyric", 1);
  run(ld, "sing", 1);
  run(ld, "sing", 2, { t0: 1 }, L => assert.ok(L.blinderThermal >= 0.44 && L.blinderThermal <= 0.66, String(L.blinderThermal)));
  const hot = ld.state.blinderThermal;
  run(ld, "lyric", 0.25, { t0: 3 });
  assert.ok(ld.state.blinderThermal > hot * 0.5, "0.25 秒後還有餘暉");
  run(ld, "lyric", 4, { t0: 3.25 });
  assert.equal(ld.state.blinderThermal, 0, "最後會真的熄掉");
});

test("鎢絲慣性不對稱：0.2 秒內亮到九成，冷卻到一半要 0.3 秒以上", () => {
  const ld = LD.createLighting();
  run(ld, "climax", 0.2);
  assert.ok(ld.state.blinderThermal > 0.9, String(ld.state.blinderThermal));
  let half = null;
  run(ld, "chart", 3, { t0: 1 }, (L, t) => { if (half == null && L.blinderThermal < 0.5) half = t - 1; });
  assert.ok(half > 0.3 && half < 0.8, `半衰 ${half} 秒`);
});

test("高潮：全部燈組 ≥ 0.6、雷射全開、盲閃到頂；噴火也會把盲閃推到頂", () => {
  let peak = 0;
  const ld = LD.createLighting(), L = run(ld, "climax", 2, {}, x => { peak = Math.max(peak, x.blinderThermal); });
  for (const g of LD.GROUPS) assert.ok(L[g] >= 0.6, `${g} ${L[g]}`);
  assert.ok(L.laserGain > 0.95);
  assert.ok(peak > 0.95);
  assert.equal(L.preset, "ballyhoo");
  let firePeak = 0;
  run(LD.createLighting(), "gap", 1.5, { fk: 1 }, x => { firePeak = Math.max(firePeak, x.blinderThermal); });
  assert.ok(firePeak > 0.95, `噴火 ${firePeak}`);
});

test("黑場：閃白轉場前一拍全暗，切過去瞬間爆開；安靜聽的歌不做", () => {
  const ld = LD.createLighting(), seg = { next: { type: "climax", tr: "flash", t0: 10 } };
  run(ld, "lyric", 1.4, { t0: 8, seg });
  assert.ok(ld.state.back > 0.3, "一拍以前還亮著");
  assert.equal(ld.state.preset, "apex", "進高潮前兩小節光束往籠頂收");
  const dark = run(ld, "lyric", 0.4, { t0: 9.55, seg });
  const lit = LD.createLighting();
  run(lit, "chart", 9.55, { cue: "jump", seg }, L => { if (L.blackout) assert.equal(L.strobe, 0, "黑場沒有頻閃尾光"); });
  assert.equal(lit.state.blackout, 1);
  assert.equal(dark.blackout, 1);
  for (const g of LD.GROUPS) assert.equal(dark[g], 0, g);
  const burst = run(ld, "climax", 0.15, { t0: 10, seg: { tr: "flash", next: null } });
  assert.equal(burst.blackout, 0);
  assert.ok(burst.mh > 0.85 && burst.blinderThermal > 0.8, `mh ${burst.mh}、盲閃 ${burst.blinderThermal}`);
  assert.equal(run(LD.createLighting(), "lyric", 0.4, { t0: 9.55, seg, ballad: true }).blackout, 0);
});

test("黑場跟噴火對得上：高潮秒數沒落在拍子上、LED 換格晚一點時，火一噴燈就亮，不會還黑著", () => {
  const song = { pen: ["#1e5bff"], beat: [178, 0.505, 1], climax: 40.8, lines: [10, 14, 18, 22, 26, 30, 34, 38, 42, 46].map(t => ({ t, jp: "ああ" })) };
  const show = SHOW.createShow(song), b = DIR.plan(show.song, { dur: 60 }), ld = LD.createLighting();
  assert.ok(b.segs.some(s => s.type === "climax" && s.t0 > 40.9), "這首的 LED 換格比標的秒數晚");
  let dark = 0, fired = null;
  for (let i = 0; i < 45 / DT; i++) {
    const t = i * DT, s = show.step(t, true, DT), k = DIR.at(b, t), q = b.segs[k];
    const L = ld.step(s, { type: q.type, tr: q.tr, key: k, t0: q.t0, next: b.segs[k + 1] }, 0, DT);
    if (s.fire) fired = t;
    if (L.blackout) { dark++; assert.ok(t < 40.8 && t > 40.2, `黑場在 ${t}`); }
    if (t > 40.9 && t < 41.5) assert.ok(L.mh > 0.7, `${t} 秒搖頭燈只有 ${L.mh}`);
  }
  assert.ok(fired != null && dark * DT > 0.25, `黑了 ${dark * DT} 秒`);
});

test("頻閃：只在應援段和高潮，短促，任何速度一秒最多三次；減少動態時完全不閃、也不掃動", () => {
  for (const type of ["intro", "calm", "lyric", "gap", "sing", "outro", "idle"]) run(LD.createLighting(), type, 3, {}, L => assert.equal(L.strobe, 0, type));
  for (const [type, bpm, cue] of [["climax", 120, ""], ["climax", 190, ""], ["chart", 190, "jump"], ["chart", 128, "clap"]]) {
    const ld = LD.createLighting(), hits = [];
    let prev = 0, lit = 0, n = 0;
    for (let i = 0; i < 6 / DT; i++) {
      const t = i * DT, x = t * bpm / 60, L = ld.step(st({ t, swing: x, beatP: 60 / bpm, cue, climax: type === "climax" }), { type, key: type }, 0, DT);
      if (L.strobe > prev + 0.3) hits.push(t);
      prev = L.strobe; n++; if (L.strobe > 0.3) lit++;
    }
    assert.ok(hits.length >= 2, `${type} ${bpm} 有閃`);
    for (const h of hits) assert.ok(hits.filter(x => x >= h && x < h + 1).length <= 3, `${type} ${bpm}：一秒內超過三次`);
    assert.ok(lit / n < 0.35, "大部分時間是暗的");
  }
  const still = LD.createLighting({ reduce: true });
  let last = 1;
  run(still, "climax", 6, {}, (L, t) => { if (t > 1.3) { assert.ok(L.blinderThermal <= last + 1e-9, "盲閃不跟著小節起伏"); last = L.blinderThermal; } });
  run(still, "climax", 3, {}, L => { assert.equal(L.strobe, 0); assert.equal(L.sweep, 0); assert.equal(L.spinPhase, 0); assert.equal(L.chase, 0); });
});

test("暫停：不閃、不追逐、盲閃降下來", () => {
  const ld = LD.createLighting();
  run(ld, "climax", 2);
  const L = run(ld, "climax", 3, { playing: false, hit: 0 });
  assert.equal(L.strobe, 0);
  assert.equal(L.chase, 0);
  assert.ok(L.blinderThermal < 0.45);
});

test("沒選歌（idle）每格換一整幕陣型與暖冷對比；中場吊艙 pod 跟隨段落；開演前（standby）只留籠頂光；空的輸入不會壞", () => {
  const ld = LD.createLighting(), seen = new Set();
  for (let k = 0; k < 4; k++) seen.add(ld.step(st(), { type: "idle", key: k }, 0, DT).preset);
  assert.equal(seen.size, 4);
  const fanAct = run(LD.createLighting(), "idle", 2, { seg: { key: 1 } });
  assert.ok(fanAct.blinderThermal > 0.35 && fanAct.pod > 0.6, `idle 第二幕暖盲閃 ${fanAct.blinderThermal}、pod ${fanAct.pod}`);
  const s = settle("standby");
  assert.equal(s.mh + s.truss + s.up + s.boom + s.follow + s.pod, 0);
  const L = LD.createLighting().step(null, null, undefined, undefined);
  for (const [k, v] of Object.entries(L)) if (typeof v === "number") assert.ok(Number.isFinite(v), k);
});

test("整首歌走一遍（show＋director＋lighting）：數值都在範圍內，換段落有層次", () => {
  const lines = [];
  for (let i = 0; i < 30; i++) lines.push({ time: 8 + i * 4, jp: "歌詞" + i, duration: 3.6, ...(i === 6 ? { acts: ["clap"] } : i >= 16 && i <= 18 ? { acts: ["sing"] } : {}) });
  const song = { pen: ["#5d9dfe"], beat: [120, 0, 1], climax: 100, lines };
  const show = SHOW.createShow(song), board = DIR.plan(show.song, { dur: 140 }), ld = LD.createLighting(), avg = {};
  let dark = 0;
  for (let t = 0; t < 140; t += DT) {
    const s = show.step(t, true, DT), i = DIR.at(board, t), g = board.segs[i];
    const L = ld.step(s, { type: g.type, tr: g.tr, key: i, t0: g.t0, next: board.segs[i + 1] }, 0, DT);
    for (const [k, v] of Object.entries(L)) if (typeof v === "number") assert.ok(Number.isFinite(v) && v >= 0, `${k} ${v}`);
    for (const k of [...LD.GROUPS, "blinderThermal", "strobe", "laserGain"]) assert.ok(L[k] <= 1, `${k} ${L[k]}`);
    (avg[L.cue] = avg[L.cue] || []).push(L.energy);
    dark += L.blackout;
  }
  const m = k => avg[k].reduce((a, b) => a + b, 0) / avg[k].length;
  assert.ok(m("lyric") < m("sing") && m("sing") < m("climax"));
  assert.ok(dark > 10 && dark < 40, `高潮前黑場約一拍（${dark} 幀）`);
});

test("單曲時間碼腳本（That Band / anobando）：還原 K-Arena 剃刀主歌、硬黑場、紅白雷射網、翠綠副歌二、冷白 C 段與末拍全黑", () => {
  assert.ok(Array.isArray(LD.SONG_SCRIPTS.anobando) && LD.SONG_SCRIPTS.anobando.length >= 18);
  const ld = LD.createLighting();
  const sampleAt = sec => {
    ld.reset();
    let L;
    const bpm = 190, beatP = 60 / bpm;
    for (let i = 0; i < 90; i++) {
      const t = Math.max(0, sec - 1.2) + i * DT, x = (t - 0.45) / beatP;
      L = ld.step(st({ songId: "anobando", t, swing: x, beatP, bar: Math.floor(x) % 4, down: Math.floor(x) % 4 === 0, hit: Math.exp(-(((x % 1) + 1) % 1) * 3) }), { type: "lyric", key: "anobando" }, 0, DT);
    }
    return { ...L };
  };
  // 主歌 1（0:20）：極窄剃刀光束＋留白點射＋紅白雙色
  const v1 = sampleAt(20);
  assert.equal(v1.preset, "razor");
  assert.ok(v1.beamSpread < 0.45 && v1.sparse > 0.5, `spread ${v1.beamSpread} sparse ${v1.sparse}`);
  assert.equal(v1.c1, "#ff1624");
  // 進副歌前硬黑場（0:42.2）
  const blk = sampleAt(42.2);
  assert.equal(blk.blackout, 1);
  assert.equal(blk.truss + blk.mh + blk.laserGain, 0);
  // 副歌 1（0:50）：猩紅舞台＋冰白幾何交叉雷射網
  const ch1 = sampleAt(50);
  assert.equal(ch1.preset, "lattice");
  assert.equal(ch1.c1, "#ff1224");
  assert.equal(ch1.laserCol, "#dceeff");
  assert.ok(ch1.laserGain > 0.85);
  // 副歌 2（1:40 = 100s）：標誌性螢光翠綠翻轉＋綠雷射網
  const ch2 = sampleAt(100);
  assert.equal(ch2.preset, "lattice");
  assert.equal(ch2.c1, "#1ee848");
  assert.equal(ch2.laserCol, "#2eff5c");
  // C 段（2:22 = 142s）：冷銀白＋鋼藍單色逆光牆（雷射與盲閃歸零）
  const br = sampleAt(142);
  assert.equal(br.preset, "curtain");
  assert.equal(br.c1, "#7d9fe0");
  assert.equal(br.laserGain, 0);
  assert.equal(br.blinderThermal, 0);
  // 終段副歌（2:50 = 170s）：猩紅＋洋紅＋幾何雷射網全開
  const fin = sampleAt(170);
  assert.equal(fin.preset, "lattice");
  assert.equal(fin.c1, "#ff1224");
  assert.equal(fin.c2, "#ff3098");
  assert.ok(fin.laserGain > 0.9);
  // 末拍和弦硬切全黑（3:29 = 209s）
  const endBlk = sampleAt(209);
  assert.equal(endBlk.blackout, 1);
  assert.equal(endBlk.energy, 0);
  // 切回其他無腳本歌曲時，色彩覆寫清空回 null
  const generic = ld.step(st({ songId: "usseewa", t: 50 }), { type: "lyric", key: "g" }, 0, DT);
  assert.equal(generic.c1, null);
  assert.equal(generic.laserCol, null);
  // 拍手段（155–160s）頻閃仍嚴守 WCAG 2.3.1 每秒不超過 3 次
  const ldStrobe = LD.createLighting(), hits = [];
  let prev = 0;
  for (let t = 154.5; t < 160; t += DT) {
    const beatP = 60 / 190, x = (t - 0.45) / beatP;
    const L = ldStrobe.step(st({ songId: "anobando", t, swing: x, beatP, cue: "clap" }), { type: "chart", key: "c" }, 0, DT);
    if (L.strobe > prev + 0.3) hits.push(t);
    prev = L.strobe;
  }
  assert.ok(hits.length >= 2, "拍手段有觸發冷白頻閃");
  for (const h of hits) assert.ok(hits.filter(x => x >= h && x < h + 1).length <= 3, "WCAG 2.3.1：每秒不超過三次");
  // 吉他獨奏（2:07 = 127s）：8 面稜鏡分光開啟、追蹤燈聚焦左側吉他手（solo = -1）
  const solo = sampleAt(127);
  assert.ok(solo.prism > 0.75, `獨奏稜鏡 ${solo.prism}`);
  assert.equal(solo.solo, -1);
  // 黑場前緣細紅線模式（0:42.2 -> barMode === 4），末拍全黑收掉（3:29 -> barMode === 0）
  assert.equal(blk.barMode, 4);
  assert.equal(endBlk.barMode, 0);
});

test("全站通用 video-colors 自動推理：無手寫腳本的歌可自動偵測原片黑場、爆閃與翻色，且不干擾抒情歌與無動態模式", () => {
  const ld = LD.createLighting();
  // 1. 正常高飽和翠綠原片 -> 自動帶入舞台主色與雷射色
  const green = ld.step(st({ songId: "show", t: 10 }), { type: "gap", key: "g1" }, 0, DT, { active: true, c1: "#1ee848", c2: "#80ff9a", luma: 0.45, vivid: true });
  assert.equal(green.c1, "#1ee848");
  assert.equal(green.laserCol, "#80ff9a");
  assert.equal(green.blackout, 0);
  // 2. 原片真正全黑過場（luma < 0.024）-> 自動進硬黑場＋前緣細紅餘光條（barMode 4）；正常暗場（luma = 0.04）不誤殺燈光
  const dimOk = ld.step(st({ songId: "show", t: 10.5 }), { type: "lyric", key: "l0" }, 0, DT, { active: true, c1: "#191225", c2: "#846b94", luma: 0.04, vivid: false });
  assert.equal(dimOk.blackout, 0, "正常暗場畫面（luma 0.04）不應誤切全黑");
  const dark = ld.step(st({ songId: "show", t: 11 }), { type: "lyric", key: "l1" }, 0, DT, { active: true, c1: "#050406", c2: "#050406", luma: 0.015, vivid: false });
  assert.equal(dark.blackout, 1);
  assert.equal(dark.barMode, 4);
  assert.equal(dark.truss + dark.mh, 0);
  // 3. 原片明度爆升（0.015 -> 0.78）-> 自動觸發爆閃與盲閃升溫（遵守 FLASH_GAP）
  const drop = ld.step(st({ songId: "show", t: 11.6 }), { type: "sing", key: "s1" }, 0, DT, { active: true, c1: "#ff2244", c2: "#ffffff", luma: 0.78, vivid: true });
  assert.equal(drop.blackout, 0);
  assert.equal(drop.strobe, 1);
  assert.ok(drop.blinderThermal > 0.1);
  // 4. 抒情歌（ballad）與 reduce 模式不觸發自動黑場或自動爆閃
  const bld = LD.createLighting().step(st({ songId: "dryflower", t: 11, ballad: true }), { type: "calm", key: "c1" }, 0, DT, { active: true, c1: "#050406", c2: "#050406", luma: 0.02, vivid: false });
  assert.equal(bld.blackout, 0);
  assert.equal(bld.strobe, 0);
  const red = LD.createLighting({ reduce: true });
  red.step(st({ songId: "show", t: 11 }), { type: "lyric", key: "r1" }, 0, DT, { active: true, c1: "#050406", c2: "#050406", luma: 0.03, vivid: false });
  const redDrop = red.step(st({ songId: "show", t: 11.6 }), { type: "sing", key: "r2" }, 0, DT, { active: true, c1: "#ff2244", c2: "#ffffff", luma: 0.85, vivid: true });
  assert.equal(redDrop.strobe, 0);
  assert.equal(redDrop.phaser, 0);
  assert.equal(redDrop.prism, 0);
  // 5. 暫停保留影片主色（不跳回預設藍）；缺漏／NaN luma 不誤切黑場；快轉跳秒不誤觸爆閃
  const paused = ld.step(st({ songId: "show", t: 11.6, playing: false }), { type: "sing", key: "s1" }, 0, DT, { active: true, c1: "#1ee848", c2: "#80ff9a", luma: 0.45, vivid: true });
  assert.equal(paused.c1, "#1ee848", "暫停應維持當前影片主色");
  const nanLuma = ld.step(st({ songId: "show", t: 12.0 }), { type: "lyric", key: "l2" }, 0, DT, { active: true, c1: "#1ee848", c2: "#80ff9a", luma: NaN, vivid: true });
  assert.equal(nanLuma.blackout, 0, "NaN luma 不應誤觸黑場");
  ld.step(st({ songId: "show", t: 12.2 }), { type: "lyric", key: "l2" }, 0, DT, { active: true, c1: "#050406", c2: "#050406", luma: 0.015, vivid: false });
  const seekFwd = ld.step(st({ songId: "show", t: 45.0 }), { type: "sing", key: "s9" }, 0, DT, { active: true, c1: "#ff2244", c2: "#ffffff", luma: 0.85, vivid: true });
  assert.equal(seekFwd.strobe, 0, "大幅快轉跳秒不應誤觸自動爆閃");
});
