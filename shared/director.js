// 全場 LED 導播：一首歌載進來時先排好整首的「分鏡表」——幾秒到幾秒、側螢幕與各角色 LED 各放什麼畫面、怎麼轉場、觀眾鏡頭怎麼拍
// 3D 場館頁（tools/stage3d/ledwall.js）每一幀只要二分搜尋現在在哪一格，不用臨場判斷（所以順，也可以單元測試）
//
// 四種畫面：
//   crowd 從舞台拍觀眾（即時畫面）；chart 應援譜面（音符往下掉）；lyric 直書歌詞動態排版；vj 抽象光影
// 排法（優先順序由高到低）：
//   1. 副歌高潮 8 拍（至少 4 秒）：左邊觀眾空拍（crane）、右邊光影爆開（這幾秒有應援就繼續放譜面），閃白轉場
//   2. 有應援的句子（喊聲、拍手、反拍、跳、揮手燈、動作）：提早 4 拍兩面都切應援譜面，連續幾句中間空檔短就不切走
//   3. 大合唱：一面歌詞、一面拍觀眾
//   4. 一般的句子：一面歌詞、一面輪流拍觀眾或放光影，左右交替；安靜聽的歌用淡入淡出
//   5. 前奏、間奏、尾奏：光影＋拍觀眾
// 其他 LED 照角色（role）放：wall 外側大螢幕、strip 燈柱、panel 主螢幕兩旁的 LED 板、riser 第二層平台正面、box 平台上的方塊；
//   每種場景各角色放什麼寫在 LOOK 這張表（加新的 LED 只要在場館配置標角色，不用改這裡）
// 鏡頭最短 2 小節（沒拍點 3.5 秒）、最長 4 小節，切點對齊拍子（附近有小節第一拍就對小節）
// 整首挑一兩個拍觀眾的鏡頭「找到你」：鏡頭推到你的座位、框起來（大合唱優先、歌曲中段優先）
(function (root, factory) {
  if (typeof module === "object" && module.exports) module.exports = factory();
  else root.ADO_DIRECTOR = factory();
})(typeof globalThis !== "undefined" ? globalThis : this, function () {
  "use strict";
  var POP = { call: 1, clap: 1, offbeat: 1, jump: 1, wave: 1, gesture: 1 };
  var VJ = { tunnel: 0, kaleido: 1, lasers: 2, burst: 3, eq: 4 };
  // 各種場景其他 LED 放什麼（側螢幕的左右兩面在 plan 裡另外排）。flow：跟著手燈色流動的底（平常的 LED 畫面）
  var F = { m: "flow" }, C = { m: "crowd" }, CH = { m: "chart" }, LY = { m: "lyric" };
  var V = function (k) { return { m: "vj", vj: k }; };
  var LOOK = {
    standby: { wall: F, strip: F, panel: F, riser: F, box: F },
    idle: { wall: F, strip: F, panel: F, riser: V(4), box: F },
    intro: { wall: V(1), strip: F, panel: V(4), riser: V(0), box: F },
    lyric: { wall: LY, strip: F, panel: F, riser: LY, box: F },
    lyric2: { wall: V(1), strip: F, panel: F, riser: LY, box: F },
    calm: { wall: F, strip: F, panel: F, riser: LY, box: F },
    sing: { wall: C, strip: V(4), panel: V(1), riser: LY, box: F },
    chart: { wall: CH, strip: V(4), panel: V(2), riser: CH, box: V(3) },
    climax: { wall: C, strip: V(3), panel: V(3), riser: V(3), box: V(3) },
    gap: { wall: V(0), strip: V(4), panel: V(2), riser: V(4), box: F },
    outro: { wall: C, strip: F, panel: V(1), riser: V(4), box: F }
  };
  var ROLES = ["wall", "strip", "panel", "riser", "box"];
  var mod = function (k, n) { return ((k % n) + n) % n; };
  var hash = function (i) { var h = Math.imul((i | 0) ^ 0x9e3779b9, 0x85ebca6b); h ^= h >>> 13; h = Math.imul(h, 0xc2b2ae35); return (h ^ (h >>> 16)) >>> 0; };

  // 這句的應援種類（跟 shared/show.js 的 cueAt＋場館頁的反拍判斷一樣）；lines 是 show.prepare 過的（acts 已經去掉 listen）
  function kindOf(l) {
    if (!l) return "";
    if (l.listen) return "listen";
    var m = l.acts && l.acts.length ? l.acts[0] : "";
    if (m === "clap" && l.call && String(l.call).indexOf("反拍") >= 0) return "offbeat";
    return m;
  }
  function lineEnd(sh, i, dur) {
    var l = sh.lines[i], next = sh.lines[i + 1];
    if (l.dur != null) return l.t + l.dur;
    return next ? Math.min(next.t, l.t + 10) : Math.min(dur, l.t + 6);
  }
  function grid(sh) {
    if (!sh.beat) return null;
    return { P: 60 / sh.beat[0], b0: +sh.beat[1] || 0, bars: !!sh.beat[2] };
  }
  // 對齊拍子：最近的一拍；附近（3/4 拍內）有小節第一拍就對小節
  function snapper(g) {
    return function (t) {
      if (!g) return t;
      var k = Math.round((t - g.b0) / g.P), tb = g.b0 + k * g.P;
      if (g.bars) {
        var kd = Math.round((t - g.b0) / (4 * g.P)) * 4, td = g.b0 + kd * g.P;
        if (Math.abs(td - t) <= 0.75 * g.P) tb = td;
      }
      return Math.max(0, tb);
    };
  }

  // 譜面上的音符：拍手、跳每拍一個，反拍在第 2、4 拍，揮手燈每兩拍；喊聲、動作在句首一個（len 是要持續多久）
  // 沒有拍點的歌每句一個
  function notes(sh, dur) {
    var g = grid(sh), out = [];
    dur = dur || 1e9;
    sh.lines.forEach(function (l, i) {
      var k = kindOf(l);
      if (!POP[k]) return;
      var end = lineEnd(sh, i, dur), before = out.length;
      if (g && (k === "clap" || k === "offbeat" || k === "jump" || k === "wave")) {
        var k0 = Math.ceil((l.t - g.b0) / g.P - 0.3), k1 = Math.floor((end - 0.05 - g.b0) / g.P);
        for (var kk = k0; kk <= k1 && out.length - before < 64; kk++) {
          if (k === "offbeat" && mod(kk, 2) !== 1) continue;
          if (k === "wave" && mod(kk, 2) !== 0) continue;
          out.push({ t: g.b0 + kk * g.P, kind: k, len: 0, label: "", line: i, first: out.length === before });
        }
      }
      if (out.length === before) out.push({ t: l.t, kind: k, len: Math.max(0, Math.min(end - l.t, 6)), label: k === "call" ? String(l.call || "") : "", line: i, first: true });
    });
    return out.sort(function (a, b) { return a.t - b.t; });
  }

  // 分鏡表。sh：show.prepare 的結果；opts.dur 歌長（秒）
  // 回傳 { dur, segs: [{ t0, t1, type, L, R, cam, tr, line }], you: [格子編號] }
  //   L／R：{ m: "crowd"|"chart"|"lyric"|"vj", vj: 光影第幾種 }；looks：其他 LED 各角色放什麼（LOOK）；cam：觀眾鏡頭（pan 橫搖、push 推近、low 低角度、crane 空拍、you 找到你）
  //   tr：轉進這格的方式 cut、glitch、flash、wipe、fade
  function plan(sh, opts) {
    opts = opts || {};
    var lines = sh.lines || [], n = lines.length, g = grid(sh), snap = snapper(g);
    var lastEnd = n ? lineEnd(sh, n - 1, Infinity) : 0;
    var dur = opts.dur > 0 ? opts.dur : n ? lastEnd + 6 : 60;
    var beats = function (k) { return g ? k * g.P : k * 0.5; };
    var lead = g ? Math.min(3, Math.max(1.5, beats(4))) : 2;
    var minLen = g ? Math.max(3, beats(8)) : 3.5, maxLen = g ? Math.max(6, beats(16)) : 8;

    // 1) 每段時間的場景類型：pri 大的蓋掉小的
    var marks = [];
    lines.forEach(function (l, i) {
      var k = kindOf(l), e = lineEnd(sh, i, dur);
      if (POP[k]) marks.push({ t0: Math.max(0, l.t - lead), t1: e + 0.3, type: "chart", pri: 3, line: i });
      else marks.push({ t0: l.t, t1: e, type: k === "sing" ? "sing" : k === "listen" || sh.ballad ? "calm" : "lyric", pri: k === "sing" ? 2 : 1, line: i });
    });
    if (sh.climax != null && sh.climax < dur) marks.push({ t0: sh.climax, t1: Math.min(dur, sh.climax + Math.max(4, beats(8))), type: "climax", pri: 4, line: -1 });
    var cutsAt = [0, dur];
    marks.forEach(function (m) { cutsAt.push(Math.min(dur, Math.max(0, m.t0)), Math.min(dur, Math.max(0, m.t1))); });
    cutsAt.sort(function (a, b) { return a - b; });
    var first = n ? lines[0].t : dur, raw = [];
    for (var i = 0; i < cutsAt.length - 1; i++) {
      var a = cutsAt[i], b = cutsAt[i + 1];
      if (b - a < 1e-3) continue;
      var mid = (a + b) / 2, best = null;
      marks.forEach(function (m) { if (mid >= m.t0 && mid < m.t1 && (!best || m.pri > best.pri || (m.pri === best.pri && m.t0 > best.t0))) best = m; });
      var type = best ? best.type : mid < first ? "intro" : mid >= lastEnd ? "outro" : "gap";
      raw.push({ t0: a, t1: b, type: type, line: best ? best.line : -1, starts: best && best.type !== "chart" && best.type !== "climax" && Math.abs(a - lines[best.line].t) < 1e-3 ? [a] : [] });
    }
    // 2) 同類接起來（句首留著當可以切的點）；兩段譜面中間空檔太短就不切走
    var gapMerge = Math.max(2.5, beats(4)), segs = [];
    raw.forEach(function (r) {
      var p = segs[segs.length - 1];
      if (p && p.type === r.type) { p.t1 = r.t1; p.starts = p.starts.concat(r.starts); return; }
      segs.push({ t0: r.t0, t1: r.t1, type: r.type, line: r.line, starts: r.starts.slice() });
    });
    var hard = function (s) { return s.type === "chart" || s.type === "climax"; };
    for (i = 1; i < segs.length - 1; i++) {
      if (!hard(segs[i]) && segs[i - 1].type === "chart" && segs[i + 1].type === "chart" && segs[i].t1 - segs[i].t0 < gapMerge) {
        segs[i - 1].t1 = segs[i + 1].t1; segs.splice(i, 2); i--;
      }
    }
    // 3a) 句子之間的小空檔（換氣）併進前一句（前一格是譜面、高潮就併進後一格），再把同類接起來
    var flowing = function (x) { return x && (x.type === "lyric" || x.type === "calm" || x.type === "sing"); };
    for (i = 0; i < segs.length; i++) {
      var gp = segs[i];
      if (gp.type !== "gap" || gp.t1 - gp.t0 >= minLen) continue;
      if (flowing(segs[i - 1])) { segs[i - 1].t1 = gp.t1; segs.splice(i, 1); i--; }
      else if (flowing(segs[i + 1])) { segs[i + 1].t0 = gp.t0; segs.splice(i, 1); i--; }
    }
    for (i = 1; i < segs.length; i++) if (segs[i].type === segs[i - 1].type && segs[i].type !== "climax") { segs[i - 1].t1 = segs[i].t1; segs[i - 1].starts = segs[i - 1].starts.concat(segs[i].starts); segs.splice(i, 1); i--; }
    // 3) 太短的併進前一格（前一格是譜面、高潮就併進後一格；夾在中間就讓前一格延長）
    for (var guard = 0, changed = true; changed && guard < 200; guard++) {
      changed = false;
      for (i = 0; i < segs.length; i++) {
        var s = segs[i];
        if (hard(s) || s.t1 - s.t0 >= minLen || segs.length === 1) continue;
        var prev = segs[i - 1], next = segs[i + 1];
        if (prev && !hard(prev)) { prev.t1 = s.t1; prev.starts = prev.starts.concat(s.starts); }
        else if (next && !hard(next)) { next.t0 = s.t0; next.starts = s.starts.concat(next.starts); }
        else if (prev) prev.t1 = s.t1;
        else next.t0 = s.t0;
        segs.splice(i, 1); changed = true; break;
      }
      for (i = 1; i < segs.length; i++) if (segs[i].type === segs[i - 1].type && segs[i].type !== "climax") { segs[i - 1].t1 = segs[i].t1; segs[i - 1].starts = segs[i - 1].starts.concat(segs[i].starts); segs.splice(i, 1); i--; changed = true; }
    }
    // 4) 切點對拍子
    for (i = 1; i < segs.length; i++) {
      var tt = snap(segs[i].t0);
      if (tt > segs[i - 1].t0 + 0.2 && tt < segs[i].t1 - 0.2) { segs[i - 1].t1 = tt; segs[i].t0 = tt; }
      else segs[i].t0 = segs[i - 1].t1;
    }
    // 5) 長的拆成好幾個鏡頭：在句首切（對拍子），每個鏡頭 2–4 小節；前奏、間奏沒有句首就每 4 小節切
    var shots = [];
    segs.forEach(function (s) {
      if (hard(s) || s.t1 - s.t0 <= maxLen) { shots.push(seg(s, s.t0, s.t1, 0)); return; }
      var pts = s.starts.map(snap).filter(function (x) { return x > s.t0 + minLen - 1e-3 && x < s.t1 - minLen + 1e-3; });
      var at = s.t0, part = 0;
      while (s.t1 - at > maxLen) {
        var cand = pts.filter(function (x) { return x >= at + minLen - 1e-3 && x <= at + maxLen + 1e-3; });
        var cut = cand.length ? cand[cand.length - 1] : snap(at + maxLen);
        if (cut <= at + 0.5 || s.t1 - cut < minLen * 0.75) break;
        shots.push(seg(s, at, cut, part++)); at = cut;
      }
      shots.push(seg(s, at, s.t1, part));
    });
    function seg(s, t0, t1, part) { return { t0: t0, t1: t1, type: s.type, line: s.line, part: part }; }

    // 6) 每格兩面放什麼：p 是一般鏡頭的流水號——歌詞同一邊維持兩個鏡頭（一個樂句）再換邊，另一面拍觀眾、光影輪流
    var p = 0, prevCam = "", CAMS = ["pan", "push", "low"], ROLL = [VJ.tunnel, VJ.lasers, VJ.eq, VJ.kaleido];
    shots.forEach(function (s, idx) {
      var L, R, cam = "", side = (p >> 1) % 2, other;
      if (s.type === "chart") { L = R = { m: "chart" }; }
      else if (s.type === "climax") {
        // 高潮那幾秒剛好有應援：右邊繼續放譜面
        var busy = marks.some(function (m) { return m.type === "chart" && m.t0 < s.t1 && m.t1 > s.t0; });
        L = { m: "crowd" }; R = busy ? { m: "chart" } : { m: "vj", vj: VJ.burst }; cam = "crane";
      }
      else if (s.type === "sing") { other = { m: "crowd" }; cam = s.part % 2 ? "pan" : "crane"; L = side ? other : { m: "lyric" }; R = side ? { m: "lyric" } : other; p++; }
      else if (s.type === "lyric" || s.type === "calm") {
        other = p % 2 ? { m: "vj", vj: s.type === "calm" ? VJ.kaleido : ROLL[(p >> 1) % 4] } : { m: "crowd" };
        L = side ? other : { m: "lyric" }; R = side ? { m: "lyric" } : other; p++;
      } else if (s.type === "outro") {
        L = { m: "crowd" }; R = { m: "vj", vj: VJ.eq }; cam = "crane";
        if (s.part % 2) { L = { m: "vj", vj: VJ.kaleido }; R = { m: "crowd" }; cam = "pan"; }
      } else {   // intro、gap
        var vj = s.type === "intro" ? (s.part % 2 ? VJ.tunnel : VJ.kaleido) : (s.part % 2 ? VJ.lasers : VJ.eq);
        L = s.part % 2 ? { m: "crowd" } : { m: "vj", vj: vj }; R = s.part % 2 ? { m: "vj", vj: vj } : { m: "crowd" };
      }
      if ((L.m === "crowd" || R.m === "crowd") && !cam) {
        cam = CAMS[hash(idx * 31 + p) % 3];
        if (cam === prevCam) cam = CAMS[(CAMS.indexOf(cam) + 1) % 3];
      }
      if (cam) prevCam = cam;
      var prevS = shots[idx - 1];
      s.tr = !prevS ? "cut" : s.type === "climax" ? "flash" : s.type === "chart" ? "glitch"
        : prevS.type === "chart" || prevS.type === "climax" ? "wipe" : s.type === "calm" || sh.ballad ? "fade" : p % 4 === 3 ? "wipe" : "cut";
      s.L = L; s.R = R; s.cam = cam;
      s.looks = LOOK[s.type === "lyric" && (p >> 1) % 2 ? "lyric2" : s.type] || LOOK.idle;
    });

    // 7) 找到你：挑一格拍觀眾的（夠長、不是高潮），大合唱、尾奏優先，歌曲中段優先；歌長超過 150 秒再挑一格（隔 60 秒以上）
    var you = [], earliest = Math.min(20, dur * 0.15);
    var score = function (s) {
      var k = { sing: 3, outro: 2, gap: 1.5, lyric: 1, calm: 1, intro: 0.5 }[s.type] || 0;
      var mid = (s.t0 + s.t1) / 2 / dur;
      return k + (mid > 0.3 && mid < 0.75 ? 1 : 0) + Math.min(1, (s.t1 - s.t0) / maxLen) * 0.5;
    };
    var cand = shots.map(function (s, idx) { return { s: s, idx: idx }; }).filter(function (c) {
      var s = c.s;
      return s.type !== "climax" && (s.L.m === "crowd" || s.R.m === "crowd") && s.t1 - s.t0 >= Math.min(minLen, 4) && s.t0 >= earliest;
    }).sort(function (a, b) { return score(b.s) - score(a.s) || a.s.t0 - b.s.t0; });
    if (cand[0]) you.push(cand[0].idx);
    if (dur > 150) { var c2 = cand.filter(function (c) { return Math.abs(c.s.t0 - cand[0].s.t0) >= 60; })[0]; if (c2) you.push(c2.idx); }
    you.forEach(function (k) { shots[k].cam = "you"; });
    return { dur: dur, segs: shots, you: you.sort(function (a, b) { return a - b; }) };
  }

  // 現在在第幾格（二分搜尋）
  function at(board, t) {
    var s = board.segs, lo = 0, hi = s.length - 1;
    if (!s.length) return -1;
    if (t < s[0].t0) return 0;
    while (lo < hi) { var m = (lo + hi + 1) >> 1; if (s[m].t0 <= t) lo = m; else hi = m - 1; }
    return lo;
  }

  // 沒選歌（開演中）：8 秒換一格，四種組合輪流
  var IDLE = [
    { L: { m: "crowd" }, R: { m: "vj", vj: VJ.kaleido }, cam: "pan", tr: "cut" },
    { L: { m: "vj", vj: VJ.lasers }, R: { m: "crowd" }, cam: "low", tr: "wipe" },
    { L: { m: "crowd" }, R: { m: "vj", vj: VJ.tunnel }, cam: "crane", tr: "cut" },
    { L: { m: "vj", vj: VJ.eq }, R: { m: "crowd" }, cam: "push", tr: "glitch" }
  ];
  function idle(sec) {
    var k = Math.floor(sec / 8), d = IDLE[mod(k, IDLE.length)];
    return { key: k, t0: k * 8, t1: k * 8 + 8, type: "idle", L: d.L, R: d.R, cam: d.cam, tr: d.tr, line: -1, looks: LOOK.idle };
  }
  // 還沒開演：側螢幕放慢慢轉的光影（很暗），其他 LED 平常的流動畫面，不拍觀眾
  function standby() {
    return { key: "standby", t0: 0, t1: Infinity, type: "standby", L: V(1), R: V(1), cam: "", tr: "fade", line: -1, looks: LOOK.standby };
  }

  return { POP: POP, VJ: VJ, LOOK: LOOK, ROLES: ROLES, lineEnd: lineEnd, kindOf: kindOf, notes: notes, plan: plan, at: at, idle: idle, standby: standby };
});
