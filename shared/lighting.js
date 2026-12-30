// 燈光師（LD）：把演出狀態（shared/show.js）和導播分鏡（shared/director.js）換成每一組燈現在開多亮、排成什麼陣型
// 3D 場館頁（tools/stage3d/venue3d.js）每一幀呼叫 step()，結果餵給光束、盲閃、頻閃、雷射和舞台補光。不依賴 three.js，可以單元測試
//
// 原則（研究見 research/stage-lighting-study.md）：
//   黑暗才是畫布：主歌、抒情只開一兩組燈，地板光束、側燈、盲閃、雷射留到副歌和高潮才放
//   Ado 正面不打光：籠子靠後面的背光（back）和頂光（cageCone）勾出剪影，追蹤燈打的是兩旁的樂手
//   暖冷對比：舞台光束照手燈色（冷），觀眾盲閃是鎢絲燈（暖），關掉後像真的燈絲慢慢轉紅熄滅
//   一段只用兩種顏色：主色＋白，或主色＋一個點綴色
(function (root, factory) {
  if (typeof module === "object" && module.exports) module.exports = factory();
  else root.ADO_LIGHTING = factory();
})(typeof globalThis !== "undefined" ? globalThis : this, function () {
  "use strict";
  // 燈組：truss 頂棚桁架、mh 平台搖頭燈、up 舞台前緣往上、back 籠後背光、boom 兩翼側燈塔、follow 追蹤燈、cageCone 籠頂光錐
  var GROUPS = ["truss", "mh", "up", "back", "boom", "follow", "cageCone"];
  // 各種段落的燈光。lv：各組亮度（照 GROUPS 的順序）；spread 光束粗細倍率；gobo 光束條紋深度；spin 條紋轉速；
  //   speed 掃動快慢；laser 雷射；blind 盲閃（鎢絲）目標
  var CUES = {
    standby: { lv: [0, 0, 0, 0.1, 0, 0, 0.22], preset: "standby", spread: 0.9, gobo: 0, spin: 0, speed: 0.15, color: "primary", laser: 0, blind: 0 },
    idle: { lv: [0.34, 0.42, 0.2, 0.6, 0.2, 0.15, 0.42], preset: "xcross", spread: 0.85, gobo: 0.3, spin: 0.2, speed: 0.5, color: "whiteAccent", laser: 0.5, blind: 0 },
    intro: { lv: [0.12, 0.3, 0.08, 0.75, 0.06, 0, 0.4], preset: "apex", spread: 0.7, gobo: 0.25, spin: 0.15, speed: 0.3, color: "primary", laser: 0.25, blind: 0 },
    calm: { lv: [0.26, 0, 0, 0.5, 0.04, 0, 0.42], preset: "wave", spread: 1.3, gobo: 0.5, spin: 0.1, speed: 0.28, color: "primary", laser: 0, blind: 0 },
    lyric: { lv: [0.4, 0.06, 0, 0.62, 0.08, 0.1, 0.42], preset: "curtain", spread: 0.95, gobo: 0.2, spin: 0.1, speed: 0.35, color: "whiteAccent", laser: 0, blind: 0 },
    build: { lv: [0.45, 0.42, 0.12, 0.85, 0.12, 0, 0.55], preset: "apex", spread: 0.6, gobo: 0.2, spin: 0.4, speed: 0.6, color: "primary", laser: 0, blind: 0 },
    chart: { lv: [0.4, 0.68, 0.5, 0.55, 0.4, 0.15, 0.4], preset: "chase", spread: 0.65, gobo: 0.15, spin: 0.6, speed: 0.8, color: "splitLR", laser: 0.55, blind: 0 },
    gap: { lv: [0.22, 0.72, 0.3, 0.6, 0.5, 0.15, 0.36], preset: "xcross", spread: 0.6, gobo: 0.35, spin: 0.7, speed: 0.7, color: "dual", laser: 0.75, blind: 0 },
    sing: { lv: [0.72, 0.68, 0.46, 0.8, 0.45, 0.4, 0.52], preset: "fanout", spread: 1.05, gobo: 0.3, spin: 0.35, speed: 0.55, color: "whiteAccent", laser: 0.35, blind: 0.5 },
    climax: { lv: [1, 1, 0.9, 1, 0.95, 0.6, 0.75], preset: "ballyhoo", spread: 0.85, gobo: 0.35, spin: 1.2, speed: 1.25, color: "dual", laser: 1, blind: 0.72 },
    outro: { lv: [0.42, 0.12, 0.05, 0.6, 0.1, 0.2, 0.42], preset: "wave", spread: 1.35, gobo: 0.4, spin: 0.12, speed: 0.3, color: "whiteAccent", laser: 0, blind: 0.4 },
    // 整首安靜聽的歌（ballad）唱到大合唱、高潮：只把頂棚和背光推亮，不放搖頭燈、側燈、盲閃、雷射
    balladLift: { lv: [0.55, 0.1, 0, 0.9, 0.1, 0.1, 0.62], preset: "wave", spread: 1.35, gobo: 0.5, spin: 0.12, speed: 0.35, color: "whiteAccent", laser: 0, blind: 0 }
  };
  // 沒選歌的空轉（點擊「開演」立刻看到的四幕迷你演唱會燈光秀）：每格（8 秒）切換一整套舞台編舞與冷暖對比
  var IDLE_ACTS = [
    { lv: [0.58, 0.72, 0.42, 0.88, 0.48, 0.25, 0.56], preset: "xcross", spread: 0.72, gobo: 0.36, spin: 0.45, speed: 0.62, color: "dual", laser: 0.72, blind: 0 },
    { lv: [0.78, 0.72, 0.52, 0.92, 0.52, 0.4, 0.62], preset: "fanout", spread: 1.0, gobo: 0.32, spin: 0.35, speed: 0.55, color: "whiteAccent", laser: 0.52, blind: 0.52 },
    { lv: [0.46, 0.38, 0.68, 0.95, 0.34, 0.2, 0.6], preset: "curtain", spread: 0.64, gobo: 0.45, spin: 0.28, speed: 0.42, color: "primary", laser: 0.4, blind: 0 },
    { lv: [0.64, 0.82, 0.48, 0.84, 0.62, 0.32, 0.54], preset: "wave", spread: 0.92, gobo: 0.52, spin: 0.62, speed: 0.68, color: "splitLR", laser: 0.86, blind: 0.24 }
  ];
  var UP = 0.06, DOWN = 0.55;        // 鎢絲燈：點亮快、冷卻慢（秒）
  var FLASH_GAP = 0.34;              // 頻閃兩次至少隔這麼久：一秒最多閃三次（WCAG 2.3.1 光敏安全）
  var clamp = function (v, a, b) { return v < a ? a : v > b ? b : v; };
  var damp = function (tau, dt) { return tau <= 0 ? 1 : 1 - Math.exp(-dt / tau); };

  // 這一刻該用哪一套燈（CUES 的名字）
  function cueName(s, seg) {
    var type = (seg && seg.type) || "idle";
    if (type === "standby") return "standby";
    if (s && s.ballad) return type === "sing" || type === "climax" || s.climax ? "balladLift" : "calm";
    if (s && s.climax) return "climax";
    if (type === "lyric" || type === "calm" || type === "gap" || type === "intro") {
      // 進大合唱、高潮前兩小節（沒拍點 3 秒）：光束往籠頂收，把張力堆起來
      var left = seg.next && s ? seg.next.t0 - s.t : Infinity, bars = s && s.beatP ? 8 * s.beatP : 3;
      if (type !== "calm" && left > 0 && left <= bars && (seg.next.type === "sing" || seg.next.type === "climax")) return "build";
      if (type === "lyric" && s && s.cue === "listen") return "calm";
    }
    return CUES[type] ? type : "idle";
  }

  // 建一個燈光師。step(s, seg, fk, dt) 每一幀呼叫：
  //   s 演出狀態（show.step 的回傳）；seg 現在的分鏡 { type, tr, key, t0, next: { type, tr, t0 } }；fk 火光 0–1；dt 秒
  // 回傳同一個物件（每一幀重複用，不要存起來比較）
  function createLighting(opts) {
    var reduce = !!(opts && opts.reduce);
    var out = {
      cue: "standby", preset: "standby", colorMode: "primary",
      truss: 0, mh: 0, up: 0, back: 0, boom: 0, follow: 0, cageCone: 0, pod: 0,
      beamSpread: 1, goboDepth: 0, goboSpin: 0, spinPhase: 0, sweep: 0, chase: 0,
      blinderThermal: 0, strobe: 0, laserGain: 0, blackout: 0, energy: 0
    };
    var raw = GROUPS.map(function () { return 0; });
    var spin = 0, sweep = 0, lastTick = null, lastFlash = -99, lastT = null, segKey = null, segT = 0, flashHold = 0;

    function reset() {
      for (var i = 0; i < raw.length; i++) { raw[i] = 0; out[GROUPS[i]] = 0; }
      out.cue = "standby"; out.preset = "standby"; out.colorMode = "primary";
      out.pod = out.blinderThermal = out.strobe = out.laserGain = out.blackout = out.energy = out.chase = 0;
      lastTick = null; lastFlash = -99; lastT = null; segKey = null; segT = 0; flashHold = 0;
    }

    function step(s, seg, fk, dt) {
      s = s || {}; seg = seg || { type: "idle" }; fk = fk || 0; dt = clamp(dt || 0, 0, 0.1);
      var t = s.t || 0, name = cueName(s, seg), paused = s.playing === false;
      var idleIdx = name === "idle" && typeof seg.key === "number" ? ((seg.key % IDLE_ACTS.length) + IDLE_ACTS.length) % IDLE_ACTS.length : -1;
      var cue = idleIdx >= 0 ? IDLE_ACTS[idleIdx] : CUES[name];
      if (lastT != null && t < lastT - 0.05) { lastFlash = -99; lastTick = null; }      // 倒帶
      lastT = t;
      var key = seg.key != null ? seg.key : seg.type + "@" + (seg.t0 || 0);
      if (key !== segKey) { if (segKey != null && seg.tr === "flash" && !s.ballad) flashHold = 0.9; segKey = key; segT = 0; }
      segT += dt;
      flashHold = Math.max(0, flashHold - dt);

      // 黑場：副歌高潮前一拍全暗，下一拍一次爆開。LED 換格會對齊拍子，跟標的高潮秒數（噴火照這個）差一點，先到的那個就結束黑場
      var lead = seg.next && seg.next.tr === "flash" ? seg.next.t0 - t : -1;
      if (lead > 0 && s.toClimax > 0) lead = Math.min(lead, s.toClimax);
      out.blackout = !paused && !s.ballad && !s.climax && lead > 0 && lead <= clamp(s.beatP || 0.35, 0.25, 0.6) ? 1 : 0;

      // 各組亮度：開得快、收得慢一點；黑場瞬間切、爆開也瞬間到
      var sum = 0, hot = name === "climax" || flashHold > 0;
      for (var i = 0; i < GROUPS.length; i++) {
        var want = cue.lv[i];
        raw[i] += (want - raw[i]) * damp(want > raw[i] ? (hot ? 0.05 : 0.22) : 0.45, dt);
        if (Math.abs(raw[i] - want) < 0.002) raw[i] = want;
        out[GROUPS[i]] = out.blackout ? 0 : raw[i];
        sum += out[GROUPS[i]];
      }
      out.energy = sum / GROUPS.length;
      // 中場懸吊幾何燈具組（pod）：跟隨頂棚與搖頭燈的高能層次，主歌／抒情低調留白，副歌與高潮全開
      out.pod = out.blackout ? 0 : clamp(out.truss * 0.55 + out.mh * 0.6, 0, 1);

      out.cue = name; out.colorMode = cue.color;
      out.preset = cue.preset;
      out.beamSpread += (cue.spread - out.beamSpread) * damp(0.35, dt);
      out.goboDepth += (cue.gobo - out.goboDepth) * damp(0.4, dt);
      out.goboSpin = reduce ? 0 : cue.spin;
      // 掃動、條紋轉動用累加的，換段落改速度時不會跳
      if (!reduce) { sweep += dt * cue.speed * (paused ? 0.4 : 1); spin += dt * cue.spin; }
      out.sweep = sweep; out.spinPhase = spin;
      out.chase = !reduce && !paused && (out.preset === "chase" || out.preset === "ballyhoo") ? 1 : 0;

      // 鎢絲盲閃：大合唱維持暖光、高潮和噴火衝到頂、尾奏慢慢收
      var allow = !s.ballad && name !== "calm" && name !== "standby", heat = 0;
      if (allow) {
        heat = cue.blind;
        if (name === "sing") heat = clamp(0.5 + (s.hit || 0) * 0.13, 0.45, 0.65);
        else if (name === "climax") heat = segT < 1.2 || (s.down && !reduce) ? 1 : cue.blind;
        else if (name === "outro") heat = cue.blind * Math.exp(-segT / 5);
        if (paused) heat *= 0.4;
        heat = Math.max(heat, flashHold > 0 ? 1 : 0, clamp(fk * 1.2, 0, 1));
        if (out.blackout) heat = 0;
      }
      out.blinderThermal += (heat - out.blinderThermal) * damp(heat > out.blinderThermal ? UP : DOWN, dt);
      if (heat === 0 && out.blinderThermal < 0.004) out.blinderThermal = 0;

      // 冷白頻閃：應援段小節第一拍（跳躍每拍）、高潮每半拍，兩次之間至少隔 FLASH_GAP
      out.strobe *= Math.exp(-dt / 0.055);
      if (out.strobe < 0.02) out.strobe = 0;
      var beatOn = s.beatP > 0, tick = null;
      if (!reduce && !paused && beatOn && !out.blackout && allow) {
        if (name === "climax") tick = Math.floor(s.swing * 2);
        else if (name === "chart") tick = s.cue === "jump" ? Math.floor(s.swing) : Math.floor(s.swing / 4);
      }
      if (tick !== null && lastTick !== null && tick !== lastTick && t - lastFlash >= FLASH_GAP) { out.strobe = 1; lastFlash = t; }
      lastTick = tick;
      if (reduce || !allow || out.blackout) out.strobe = 0;      // 黑場要全黑，頻閃的尾光也收掉

      // 雷射：抒情、主歌不開
      var laser = !allow || out.blackout ? 0 : cue.laser;
      out.laserGain += (laser - out.laserGain) * damp(laser > out.laserGain ? 0.15 : 0.3, dt);
      if (laser === 0 && (out.laserGain < 0.01 || out.blackout)) out.laserGain = 0;
      return out;
    }
    return { step: step, reset: reset, state: out };
  }

  return { GROUPS: GROUPS, CUES: CUES, FLASH_GAP: FLASH_GAP, cueName: cueName, createLighting: createLighting };
});
