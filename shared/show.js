// 演出時鐘：把一首歌的逐句應援資料、拍點、副歌高潮，換成每一幀觀眾和燈光的狀態（3D 場館頁用）
// 規則跟沉浸模式（app.js 的 frame()、lampLook()、currentCue()）一樣，同一首歌在兩邊看起來一致：
//   拍手 → 手燈放到胸前一開一合（反拍拍手只在第 2、4 拍合）；跳躍 → 全場跟著拍子彈；大合唱（sing）→ 手燈整片舉高
//   手燈色：一般每 2 拍換色；拍手、喊聲、跳躍或 135 BPM 以上每拍換；副歌高潮 8 拍每半拍換；沒拍點每 4 秒換；安靜聽亮度減半
//   副歌高潮噴一次火柱
(function (root, factory) {
  if (typeof module === "object" && module.exports) module.exports = factory();
  else root.ADO_SHOW = factory();
})(typeof globalThis !== "undefined" ? globalThis : this, function () {
  "use strict";
  var ACTS = ["sing", "call", "clap", "wave", "sway", "jump", "gesture", "listen"];
  var mod = function (k, n) { return ((k % n) + n) % n; };
  var mainAct = function (acts) {
    for (var i = 0; i < acts.length; i++) if (acts[i] !== "listen") return acts[i];
    return acts.length ? "listen" : "";
  };

  // song：{ pen: ["#hex", …], beat: [bpm, 第一拍秒數, 有沒有小節資料] 或 null, climax: 秒 或 null,
  //         ballad: 整首安靜聽, free: 自由跟節奏, hold: 應援還在整理, lines: 歌詞檔的 lyrics（time、duration、jp、acts、call） }
  function prepare(song) {
    var lines = (song.lines || []).map(function (it) {
      var acts = song.hold ? [] : (it.acts || []).filter(function (a) { return ACTS.indexOf(a) >= 0; });
      return {
        t: +it.time || 0,
        dur: it.duration != null && +it.duration > 0 ? +it.duration : null,
        jp: String(it.jp || "").trim(),
        tr: it.tr ? String(it.tr) : "",
        ro: it.ro ? String(it.ro) : "",
        acts: acts.filter(function (a) { return a !== "listen"; }),
        listen: acts.indexOf("listen") >= 0,
        sing: song.hold ? [] : (Array.isArray(it.sing) ? it.sing.filter(Boolean).map(String) : []),
        call: song.hold ? null : it.call || null
      };
    }).sort(function (a, b) { return a.t - b.t; });
    return {
      id: song.id || null,
      pen: song.pen && song.pen.length ? song.pen : ["#5d9dfe"],
      beat: song.beat && song.beat[0] > 0 ? song.beat : null,
      climax: song.climax != null ? +song.climax : null,
      ballad: !!song.ballad,
      lines: lines,
      tagged: lines.some(function (l) { return l.acts.length > 0; })
    };
  }

  function lineAt(sh, t) {
    var k = -1;
    for (var i = 0; i < sh.lines.length; i++) { if (t >= sh.lines[i].t) k = i; else break; }
    if (k < 0) return -1;
    var l = sh.lines[k];
    return l.dur != null && t >= l.t + l.dur ? -1 : k;
  }

  // 這一句要做的事：free（整首沒逐句標記）、listen、sing、call、clap、jump…，沒有動作是 ""
  function cueAt(sh, t, li) {
    if (!sh.tagged) return "free";
    if (li < 0) return "";
    var l = sh.lines[li];
    if (l.listen) return "listen";
    if (l.acts.length) return mainAct(l.acts);
    return sh.ballad ? "listen" : "";
  }

  // 拍點：x 第幾拍（含小數）、f 這拍過了多少、bar 小節第幾拍、down 小節第一拍
  function beatAt(sh, t) {
    if (!sh.beat) return null;
    var P = 60 / sh.beat[0], x = (t - sh.beat[1]) / P, k = Math.floor(x), bar = mod(k, 4);
    return { P: P, x: x, k: k, f: x - k, bar: bar, down: !!sh.beat[2] && bar === 0 };
  }
  var beatPulse = function (b) { return Math.exp(-b.f * b.P / Math.min(0.16, b.P * 0.35)); };

  // 手燈色順位、亮度（PenlightSync「網站」取色模式）
  function lampLook(sh, t, cue) {
    var n = sh.pen.length, bpm = sh.beat ? sh.beat[0] : 0, cx = sh.climax;
    var climax = cx != null && t >= cx && t < cx + (bpm ? 8 * 60 / bpm : 4);
    var hype = cue === "jump" || cue === "call" || cue === "clap" || climax;
    var idx = 0;
    if (n > 1 && bpm) {
      var x = (t - sh.beat[1]) / (60 / bpm), k = Math.floor(x), bar = mod(k, 4);
      var roll = climax || (hype && bpm >= 125) || (bar === 3 && x - k >= 0.5 && bpm >= 115);
      idx = mod(roll ? Math.floor(x * 2) : (hype || bpm >= 135) ? k : Math.floor(k / 2), n);
    } else if (n > 1) idx = mod(Math.floor(t / 4), n);
    return { idx: idx, bright: climax ? 1 : cue === "listen" ? 0.5 : cue === "sway" ? 0.85 : 1, climax: climax };
  }

  // 某一秒的目標狀態（還沒平滑）。playing false 時只有慢慢的擺動
  function target(sh, t, playing) {
    var li = lineAt(sh, t), l = sh.lines[li], cue = cueAt(sh, t, li), b = beatAt(sh, t), look = lampLook(sh, t, cue);
    var sing = !!(playing && l && l.acts.indexOf("sing") >= 0);
    var offb = !!(l && l.call && String(l.call).indexOf("反拍") >= 0);
    var clapOn = !!(playing && (cue === "clap" || offb)), jumpOn = !!(playing && cue === "jump");
    var hit = 0;
    if (playing && b) hit = beatPulse(b) * (b.down ? 1 : 0.5);
    else if (playing && l) hit = Math.exp(-(t - l.t) / 0.4) * (l.acts.length ? 1 : 0.65);
    // 兩手合起來的程度：拍點上是 1、兩拍中間張最開；反拍拍手的開合週期拉長成兩拍
    var clapPulse = clapOn ? (b ? 0.5 + 0.5 * Math.cos(2 * Math.PI * (offb ? (b.x - 1) / 2 : b.x)) : hit) : 0;
    return {
      line: li, cue: cue, sing: sing, offbeat: offb, climax: look.climax,
      swing: b ? b.x : t * (playing ? 1.6 : 0.35),
      amp: playing ? (cue === "listen" && !sing ? 0.14 : cue === "sway" && !sing ? 0.28 : 0.42) : 0.08,
      hit: hit, raise: sing ? 1 : cue === "sway" ? 0.42 : 0.35, clap: clapOn ? 1 : 0, jump: jumpOn ? 0.16 : 0,
      clapPulse: clapPulse, colIdx: look.idx, bright: look.bright,
      // 給燈光（shared/lighting.js）：整首安靜聽、小節第幾拍、小節第一拍、這拍過了多少、一拍幾秒（沒拍點是 0）
      ballad: sh.ballad, bar: b ? b.bar : 0, down: !!(b && b.down), beatF: b ? b.f : 0, beatP: b ? b.P : 0
    };
  }

  // 一首歌的演出：每一幀 step(t 秒, playing, dt 秒) 回傳給 3D 的狀態（舉高、拍手、跳躍平滑過渡）；
  // fire 是 true 的那一幀要噴火柱（播過副歌高潮；倒回高潮前再播到會再噴）
  function createShow(song, opts) {
    var sh = prepare(song), still = !!(opts && opts.still);
    var raise = 0.35, clap = 0, jump = 0, fired = false, prevT = -1;
    return {
      song: sh,
      step: function (t, playing, dt) {
        var g = target(sh, t, playing), ease = Math.min(1, (dt || 0) * 2.2);
        raise += (g.raise - raise) * ease;
        clap += (g.clap - clap) * Math.min(1, ease * 1.5);
        jump += (g.jump - jump) * ease;
        var fire = false, cx = sh.climax;
        if (cx != null) {
          if (t < cx - 0.3) fired = false;
          else if (playing && !fired && ((t >= cx - 0.05 && t < cx + 0.8) || (prevT >= cx - 6 && prevT < cx - 0.05 && t >= cx - 0.05 && t < cx + 6))) {
            fired = true; fire = true;
          }
        }
        prevT = t;
        return {
          songId: sh.id,
          t: t, swing: still ? 0 : g.swing, amp: still ? 0 : g.amp, hit: still ? 0 : g.hit, raise: raise,
          colIdx: g.colIdx, bright: g.bright, clap: clap, clapPulse: g.clapPulse, jump: still ? 0 : jump,
          line: g.line, cue: g.cue, offbeat: g.offbeat, climax: g.climax, toClimax: cx != null ? cx - t : null, fire: fire, playing: !!playing,
          ballad: g.ballad, bar: g.bar, down: g.down, beatF: g.beatF, beatP: g.beatP
        };
      }
    };
  }

  // 單鈕自動辨識應援動作：完全依目前播歌的逐句應援標記執行（拍手／反拍／跳躍／舉燈／喊聲／輕搖／揮手燈）；
  // 未播歌或該句沒有指定應援標記時，一律維持揮手燈，不自行亂跳或亂拍手
  function resolveCheer(ctx) {
    var c = ctx || {};
    var now = typeof c.now === "number" ? c.now : 0;
    var recent = Array.isArray(c.taps) ? c.taps.filter(function (ts) { return now - ts <= 1800 && ts <= now; }) : [];
    var streak = Math.max(1, recent.length);
    var cue = c.playing ? String(c.cue || "") : "";
    if (cue === "clap" || cue === "offbeat" || (c.playing && c.offbeat)) {
      var isOff = cue === "offbeat" || !!c.offbeat;
      return { action: "clap", sub: isOff ? "offbeat" : "clap", source: "song", streak: streak };
    }
    if (cue === "jump") return { action: "jump", sub: "jump", source: "song", streak: streak };
    if (cue === "sing") return { action: "raise", sub: "raise", source: "song", streak: streak };
    if (cue === "call") return { action: "call", sub: "call", source: "song", streak: streak };
    if (cue === "sway" || cue === "listen") {
      return { action: "sway", sub: "sway", source: "song", streak: streak };
    }
    if (cue === "wave" || cue === "gesture") {
      return { action: "wave", sub: "wave", source: "song", streak: streak };
    }
    return { action: "wave", sub: "wave", source: "default", streak: streak };
  }

  // 這一句的細分應援種類（含反拍判斷），供字幕與預告共用
  function lineCue(sh, l) {
    if (!l) return "";
    if (l.listen) return "listen";
    if (!l.acts || !l.acts.length) return sh && sh.ballad ? "listen" : "";
    var m = mainAct(l.acts);
    if (m === "clap" && l.call && String(l.call).indexOf("反拍") >= 0) return "offbeat";
    return m;
  }

  // 進拍前 4 拍預告：找接下來即將出現的新應援句（不同動作，或新的唱／喊短句），讓觀眾來得及準備
  function nextCue(sh, t, curIdx) {
    if (!sh || !sh.tagged || !sh.lines || !sh.lines.length) return null;
    var b = beatAt(sh, t), P = b ? b.P : 0.65;
    var leadWin = b ? Math.min(3.6, Math.max(1.8, 4 * P)) : 2.6;
    var curL = curIdx >= 0 ? sh.lines[curIdx] : null;
    var curC = curL ? lineCue(sh, curL) : "";
    var curActive = !!(curC && curC !== "listen" && curC !== "free");
    var curCall = curL && curL.call ? String(curL.call) : "";
    var curSing = curL && curL.sing && curL.sing.length ? curL.sing.join("|") : "";
    var start = curIdx >= 0 ? curIdx + 1 : 0;
    for (var i = start; i < sh.lines.length; i++) {
      var nl = sh.lines[i], rem = nl.t - t;
      if (rem <= 0.12) continue;
      if (rem > leadWin) break;
      var nc = lineCue(sh, nl);
      if (!nc || nc === "listen" || nc === "free") continue;
      var nCall = nl.call ? String(nl.call) : "";
      var nSing = nl.sing && nl.sing.length ? nl.sing.join("|") : "";
      var isNew = !curActive || nc !== curC || (nCall && nCall !== curCall) || (nSing && nSing !== curSing);
      if (!isNew) continue;
      var beatsLeft = Math.min(4, Math.max(1, Math.ceil(rem / P)));
      return { idx: i, t: nl.t, rem: rem, cue: nc, line: nl, beatsLeft: beatsLeft, totalBeats: 4 };
    }
    return null;
  }

  return { prepare: prepare, lineAt: lineAt, cueAt: cueAt, lineCue: lineCue, nextCue: nextCue, beatAt: beatAt, lampLook: lampLook, target: target, createShow: createShow, resolveCheer: resolveCheer };
});
