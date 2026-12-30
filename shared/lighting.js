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
  //   speed 掃動快慢；laser 雷射；blind 盲閃（鎢絲）目標；phaser 進階對稱波浪強度；prism 8 面旋轉稜鏡分光；bar 前緣像素條模式（0流 1追 2展翼 3爆閃 4黑場紅線）
  var CUES = {
    standby: { lv: [0, 0, 0, 0.1, 0, 0, 0.22], preset: "standby", spread: 0.9, gobo: 0, spin: 0, speed: 0.15, color: "primary", laser: 0, blind: 0, phaser: 0, prism: 0, bar: 0 },
    idle: { lv: [0.34, 0.42, 0.2, 0.6, 0.2, 0.15, 0.42], preset: "xcross", spread: 0.85, gobo: 0.3, spin: 0.2, speed: 0.5, color: "whiteAccent", laser: 0.5, blind: 0, phaser: 0.35, prism: 0.25, bar: 2 },
    intro: { lv: [0.42, 0.56, 0.32, 0.86, 0.24, 0.12, 0.54], preset: "apex", spread: 0.66, gobo: 0.28, spin: 0.22, speed: 0.44, color: "whiteAccent", laser: 0.36, blind: 0, phaser: 0.48, prism: 0.15, bar: 2 },
    calm: { lv: [0.3, 0, 0, 0.55, 0.04, 0, 0.44], preset: "wave", spread: 1.3, gobo: 0.5, spin: 0.1, speed: 0.28, color: "primary", laser: 0, blind: 0, phaser: 0, prism: 0, bar: 0 },
    lyric: { lv: [0.54, 0.22, 0.08, 0.78, 0.18, 0.14, 0.52], preset: "curtain", spread: 0.88, gobo: 0.24, spin: 0.2, speed: 0.42, color: "whiteAccent", laser: 0, blind: 0, phaser: 0.34, prism: 0, bar: 1 },
    build: { lv: [0.56, 0.54, 0.24, 0.88, 0.24, 0.1, 0.58], preset: "apex", spread: 0.58, gobo: 0.22, spin: 0.45, speed: 0.64, color: "primary", laser: 0.18, blind: 0, phaser: 0.76, prism: 0.22, bar: 2 },
    chart: { lv: [0.66, 0.82, 0.62, 0.74, 0.56, 0.22, 0.5], preset: "chase", spread: 0.62, gobo: 0.2, spin: 0.65, speed: 0.84, color: "splitLR", laser: 0.68, blind: 0, phaser: 0.86, prism: 0.36, bar: 1 },
    gap: { lv: [0.42, 0.8, 0.42, 0.72, 0.58, 0.24, 0.46], preset: "xcross", spread: 0.58, gobo: 0.35, spin: 0.72, speed: 0.74, color: "dual", laser: 0.78, blind: 0, phaser: 0.65, prism: 0.78, bar: 2 },
    sing: { lv: [0.82, 0.78, 0.56, 0.88, 0.58, 0.42, 0.6], preset: "fanout", spread: 1.0, gobo: 0.32, spin: 0.4, speed: 0.58, color: "whiteAccent", laser: 0.55, blind: 0.52, phaser: 0.56, prism: 0.38, bar: 2 },
    climax: { lv: [1, 1, 0.9, 1, 0.95, 0.6, 0.75], preset: "ballyhoo", spread: 0.85, gobo: 0.35, spin: 1.2, speed: 1.25, color: "dual", laser: 1, blind: 0.72, phaser: 0.88, prism: 0.86, bar: 3 },
    outro: { lv: [0.42, 0.12, 0.05, 0.6, 0.1, 0.2, 0.42], preset: "wave", spread: 1.35, gobo: 0.4, spin: 0.12, speed: 0.3, color: "whiteAccent", laser: 0, blind: 0.4, phaser: 0.2, prism: 0.15, bar: 0 },
    // 整首安靜聽的歌（ballad）唱到大合唱、高潮：只把頂棚和背光推亮，不放搖頭燈、側燈、盲閃、雷射
    balladLift: { lv: [0.55, 0.1, 0, 0.9, 0.1, 0.1, 0.62], preset: "wave", spread: 1.35, gobo: 0.5, spin: 0.12, speed: 0.35, color: "whiteAccent", laser: 0, blind: 0, phaser: 0, prism: 0, bar: 0 }
  };
  // 沒選歌的空轉（點擊「開演」立刻看到的四幕迷你演唱會燈光秀）：每格（8 秒）切換一整套舞台編舞與冷暖對比
  var IDLE_ACTS = [
    { lv: [0.58, 0.72, 0.42, 0.88, 0.48, 0.25, 0.56], preset: "xcross", spread: 0.72, gobo: 0.36, spin: 0.45, speed: 0.62, color: "dual", laser: 0.72, blind: 0, phaser: 0.65, prism: 0.35, bar: 2 },
    { lv: [0.78, 0.72, 0.52, 0.92, 0.52, 0.4, 0.62], preset: "fanout", spread: 1.0, gobo: 0.32, spin: 0.35, speed: 0.55, color: "whiteAccent", laser: 0.52, blind: 0.52, phaser: 0.45, prism: 0.2, bar: 2 },
    { lv: [0.46, 0.38, 0.68, 0.95, 0.34, 0.2, 0.6], preset: "razor", spread: 0.44, gobo: 0.2, spin: 0.28, speed: 0.52, color: "primary", laser: 0.4, blind: 0, phaser: 0.78, prism: 0.15, bar: 1, sparse: 0.55 },
    { lv: [0.64, 0.82, 0.48, 0.84, 0.62, 0.32, 0.54], preset: "lattice", spread: 0.56, gobo: 0.32, spin: 0.78, speed: 0.76, color: "splitLR", laser: 0.86, blind: 0.24, phaser: 0.82, prism: 0.82, bar: 3 }
  ];
  // 單曲實演燈光腳本（對齊真實現場時間碼與色彩反差；找不到時走通用 CUES）
  // anobando（那個樂團／That Band）：參考 K-Arena Yokohama 2024 實演錄影（rzVKfAQp2No）
  //   特徵：1. 主歌極窄剃刀光束（razor）留白點射＋紅白雙色反差  2. 副歌前硬黑場瞬間爆開
  //         3. 副歌一猩紅掃射＋冰白幾何交叉雷射網（lattice）     4. 副歌二劇烈翻轉為螢光翠綠＋白刀光與綠雷射網
  //         5. 尾段暖金→電光青漸變→吉他獨奏深紅轉洋紅              6. C 段抽乾成冷銀白鋼藍單色＋拍手頻閃
  //         7. 終段副歌猩紅＋電光洋紅＋白光＋雷射全開→尾奏赤紅→末拍硬切全黑
  var SONG_SCRIPTS = {
    anobando: [
      // 0:00 Intro：猩紅頂光＋舞台前緣雙白刀光 V 扇＋炙白圓弧背光
      { t0: 0, cue: "intro", lv: [0.68, 0.56, 0.48, 0.94, 0.22, 0.12, 0.58], preset: "apex", spread: 0.48, gobo: 0.12, spin: 0.2, speed: 0.45, color: "whiteAccent", c1: "#ff1624", c2: "#f0f7ff", laser: 0.45, laserCol: "#eef6ff", blind: 0.18, phaser: 0.5, prism: 0, bar: 2 },
      // 0:09.5 開場停頓硬黑場（只留極微弱剪影＋前緣紅線餘光）
      { t0: 9.5, cue: "blackout", lv: [0, 0, 0, 0.08, 0, 0, 0.12], preset: "standby", spread: 0.4, gobo: 0, spin: 0, speed: 0.1, color: "primary", c1: "#c8101c", c2: "#f0f7ff", laser: 0, blind: 0, blackout: 1, phaser: 0, prism: 0, bar: 4 },
      // 0:13.8 Verse 1（あのバンドの歌が…）：極窄剃刀光束稀疏點射＋紅白前緣像素追逐（0:22）
      { t0: 13.8, cue: "lyric", lv: [0.22, 0.62, 0.46, 0.72, 0.14, 0.16, 0.42], preset: "razor", spread: 0.36, gobo: 0.08, spin: 0.18, speed: 0.58, color: "dual", c1: "#ff1624", c2: "#cbe8ff", laser: 0, blind: 0, sparse: 0.78, phaser: 0.72, prism: 0, bar: 1 },
      // 0:35.2 Pre-Chorus 1（背中を押すなよ / もうそこに列車が来る）：赤紅壓迫＋暖橘前緣地板光收束
      { t0: 35.2, cue: "build", lv: [0.5, 0.58, 0.76, 0.92, 0.26, 0.14, 0.62], preset: "apex", spread: 0.46, gobo: 0.15, spin: 0.45, speed: 0.72, color: "dual", c1: "#ff1810", c2: "#ff8c2e", laser: 0, blind: 0.28, phaser: 0.85, prism: 0.2, bar: 2 },
      // 0:41.5 進副歌一前招牌硬黑場（約 1.7 秒全場驟暗，只留 0:42 細紅水平前緣條燈）
      { t0: 41.5, cue: "blackout", lv: [0, 0, 0, 0.06, 0, 0, 0.08], preset: "standby", spread: 0.38, gobo: 0, spin: 0, speed: 0.1, color: "primary", c1: "#ff1420", c2: "#f0f7ff", laser: 0, blind: 0, blackout: 1, phaser: 0, prism: 0, bar: 4 },
      // 0:43.2 Chorus 1（目を閉じる 暗闇に差す後光）：猩紅寬掃＋純白幾何交叉雷射網（K-Arena 經典畫面）
      { t0: 43.2, cue: "climax", lv: [0.84, 0.92, 0.74, 0.98, 0.82, 0.32, 0.66], preset: "lattice", spread: 0.42, gobo: 0.18, spin: 0.65, speed: 0.92, color: "whiteAccent", c1: "#ff1224", c2: "#f2f8ff", laser: 0.96, laserCol: "#dceeff", blind: 0.36, flash: 1, strobe: "bar", phaser: 0.82, prism: 0.45, bar: 2 },
      // 0:57.5 Chorus 1 後半（胸の奥 / わたしが放つ音以外）：加入電光洋紅斜切交錯＋稜鏡展開
      { t0: 57.5, cue: "climax", lv: [0.92, 0.96, 0.82, 1.0, 0.88, 0.36, 0.72], preset: "lattice", spread: 0.46, gobo: 0.22, spin: 0.85, speed: 1.05, color: "dual", c1: "#ff1428", c2: "#ff3ca6", laser: 1.0, laserCol: "#e8f2ff", blind: 0.56, flash: 1, strobe: "bar", phaser: 0.88, prism: 0.72, bar: 3 },
      // 1:04.8 間奏 1：火紅中心光環＋暖琥珀盲閃餘溫與高速交叉光
      { t0: 64.8, cue: "gap", lv: [0.68, 0.82, 0.64, 0.96, 0.58, 0.26, 0.64], preset: "xcross", spread: 0.56, gobo: 0.24, spin: 0.6, speed: 0.82, color: "dual", c1: "#ff2414", c2: "#ffbe6b", laser: 0.62, laserCol: "#ff3b2e", blind: 0.52, phaser: 0.65, prism: 0.55, bar: 2 },
      // 1:14.6 Verse 2（不協和音に…）：深猩紅對比冰藍頂棚斜光交會＋稀疏剃刀光柱
      { t0: 74.6, cue: "lyric", lv: [0.46, 0.58, 0.38, 0.78, 0.28, 0.24, 0.48], preset: "razor", spread: 0.42, gobo: 0.14, spin: 0.28, speed: 0.62, color: "splitLR", c1: "#ff1428", c2: "#7ec8ff", laser: 0.18, laserCol: "#b8e2ff", blind: 0, sparse: 0.62, phaser: 0.64, prism: 0, bar: 1 },
      // 1:29.5 Pre-Chorus 2 鋪陳收束＋閃白過門
      { t0: 89.5, cue: "build", lv: [0.62, 0.72, 0.58, 0.92, 0.42, 0.2, 0.6], preset: "apex", spread: 0.44, gobo: 0.15, spin: 0.5, speed: 0.78, color: "whiteAccent", c1: "#ff1630", c2: "#ffffff", laser: 0.35, laserCol: "#ffffff", blind: 0.32, phaser: 0.86, prism: 0.25, bar: 2 },
      // 1:34.1 Chorus 2（目を閉じる…）：標誌性螢光翠綠全面翻轉＋純白刀光與綠色幾何雷射網！
      { t0: 94.1, cue: "climax", lv: [0.88, 0.94, 0.78, 0.98, 0.8, 0.32, 0.68], preset: "lattice", spread: 0.44, gobo: 0.2, spin: 0.72, speed: 0.95, color: "whiteAccent", c1: "#1ee848", c2: "#ecfff2", laser: 1.0, laserCol: "#2eff5c", blind: 0.24, flash: 1, strobe: "bar", phaser: 0.84, prism: 0.62, bar: 2 },
      // 1:53.5 色彩三段瀑布（わたしが放つ音以外）：翠綠突轉暖金琥珀斜光
      { t0: 113.5, cue: "sing", lv: [0.76, 0.8, 0.58, 0.92, 0.54, 0.3, 0.62], preset: "fanout", spread: 0.62, gobo: 0.25, spin: 0.42, speed: 0.68, color: "whiteAccent", c1: "#f59d2a", c2: "#fff0c8", laser: 0.58, laserCol: "#ffcf66", blind: 0.48, phaser: 0.45, prism: 0.35, bar: 2 },
      // 1:58.5 「いらない」冷電光青／冰青突轉
      { t0: 118.5, cue: "gap", lv: [0.64, 0.72, 0.52, 0.86, 0.46, 0.28, 0.58], preset: "xcross", spread: 0.52, gobo: 0.22, spin: 0.48, speed: 0.62, color: "whiteAccent", c1: "#18d4e8", c2: "#cff8ff", laser: 0.52, laserCol: "#48f0ff", blind: 0.14, phaser: 0.52, prism: 0.4, bar: 1 },
      // 2:04.2 吉他獨奏前半：壓暗深紅聚焦左側吉他手追蹤燈＋玫瑰洋紅 8 面旋轉稜鏡刀光
      { t0: 124.2, cue: "gap", lv: [0.26, 0.64, 0.42, 0.7, 0.32, 0.72, 0.45], preset: "razor", spread: 0.38, gobo: 0.12, spin: 0.55, speed: 0.66, color: "dual", c1: "#d81228", c2: "#ff48a0", laser: 0.28, laserCol: "#ff5cb0", blind: 0, sparse: 0.55, phaser: 0.68, prism: 0.92, bar: 1, solo: -1 },
      // 2:10.5 吉他獨奏後半：熱洋紅＋純白弧扇稜鏡爆開
      { t0: 130.5, cue: "chart", lv: [0.72, 0.86, 0.66, 0.94, 0.64, 0.66, 0.62], preset: "fanout", spread: 0.5, gobo: 0.2, spin: 0.82, speed: 0.88, color: "whiteAccent", c1: "#ff2e84", c2: "#fff2f8", laser: 0.68, laserCol: "#ff74b8", blind: 0.34, flash: 1, phaser: 0.76, prism: 0.88, bar: 2, solo: -1 },
      // 2:16.5 C 段（背中を押すなよ / 出発のベルが鳴る）：徹底抽乾色彩，純冷銀白＋鋼藍高反差逆光牆
      { t0: 136.5, cue: "calm", lv: [0.46, 0.34, 0.22, 0.96, 0.16, 0.2, 0.66], preset: "curtain", spread: 0.66, gobo: 0.18, spin: 0.12, speed: 0.3, color: "whiteAccent", c1: "#7d9fe0", c2: "#eef4ff", laser: 0, blind: 0, flash: 1, phaser: 0, prism: 0, bar: 0 },
      // 2:30.5 「乗客は私一人だけ」低光懸停張力（暗場只留銀白背光環＋微光前緣）
      { t0: 150.5, cue: "build", lv: [0.14, 0.2, 0.16, 0.82, 0.06, 0.12, 0.52], preset: "apex", spread: 0.42, gobo: 0.08, spin: 0.1, speed: 0.22, color: "whiteAccent", c1: "#a8c0f0", c2: "#ffffff", laser: 0, blind: 0, phaser: 0.25, prism: 0, bar: 4 },
      // 2:34.8 拍手段（手を叩く わたしだけの音）：銀白逆光＋對齊拍點的冷白頻閃＋像素條燈跳動
      { t0: 154.8, cue: "chart", lv: [0.48, 0.68, 0.52, 0.94, 0.38, 0.22, 0.58], preset: "razor", spread: 0.4, gobo: 0.1, spin: 0.45, speed: 0.72, color: "whiteAccent", c1: "#c8dcff", c2: "#ffffff", laser: 0.32, laserCol: "#e6f2ff", blind: 0.2, flash: 1, strobe: "beat", sparse: 0.45, phaser: 0.8, prism: 0.25, bar: 3 },
      // 2:40.2 「足鳴らす 足跡残すまで」全團轟入！重新點燃猩紅火光
      { t0: 160.2, cue: "build", lv: [0.76, 0.84, 0.74, 0.96, 0.62, 0.28, 0.66], preset: "apex", spread: 0.46, gobo: 0.18, spin: 0.65, speed: 0.9, color: "whiteAccent", c1: "#ff1424", c2: "#ffffff", laser: 0.58, laserCol: "#ffd8e0", blind: 0.48, flash: 1, phaser: 0.9, prism: 0.5, bar: 2 },
      // 2:44.7 終段副歌（目を開ける 孤独の称号）：猩紅＋洋紅＋純白剃刀光＋8 面稜鏡＋全場交叉雷射網全開！
      { t0: 164.7, cue: "climax", lv: [0.96, 1.0, 0.88, 1.0, 0.94, 0.44, 0.76], preset: "lattice", spread: 0.44, gobo: 0.22, spin: 0.95, speed: 1.15, color: "dual", c1: "#ff1224", c2: "#ff3098", laser: 1.0, laserCol: "#dceeff", blind: 0.68, flash: 1, strobe: "bar", phaser: 0.92, prism: 0.85, bar: 2 },
      // 2:58.0 終段高潮頂點（ほかに何も聴きたくない / わたしが放つ音以外）：白熱洋紅全陣狂掃＋稜鏡＋盲閃衝頂
      { t0: 178.0, cue: "climax", lv: [1.0, 1.0, 0.96, 1.0, 1.0, 0.55, 0.84], preset: "ballyhoo", spread: 0.54, gobo: 0.28, spin: 1.25, speed: 1.32, color: "whiteAccent", c1: "#ff1c68", c2: "#ffffff", laser: 1.0, laserCol: "#f2f8ff", blind: 0.92, flash: 1, strobe: "half", phaser: 1.0, prism: 0.95, bar: 3 },
      // 3:05.5 進尾奏前瞬間停頓暗切
      { t0: 185.5, cue: "blackout", lv: [0.1, 0.14, 0.12, 0.22, 0.08, 0, 0.2], preset: "standby", spread: 0.4, gobo: 0, spin: 0.1, speed: 0.2, color: "primary", c1: "#d0101c", c2: "#ff7040", laser: 0, blind: 0, blackout: 1, phaser: 0, prism: 0, bar: 4 },
      // 3:07.2 尾奏（疾走搖滾赤紅收尾）：炙熱猩紅＋琥珀暖光＋前緣赤紅光柱連射
      { t0: 187.2, cue: "outro", lv: [0.84, 0.9, 0.82, 0.98, 0.74, 0.34, 0.68], preset: "xcross", spread: 0.48, gobo: 0.2, spin: 0.75, speed: 0.96, color: "dual", c1: "#ff1418", c2: "#ff8c38", laser: 0.72, laserCol: "#ff3828", blind: 0.62, flash: 1, strobe: "bar", phaser: 0.78, prism: 0.45, bar: 2 },
      // 3:26.2 末拍和弦硬切全黑（全場只留觀眾手燈海）
      { t0: 206.2, cue: "blackout", lv: [0, 0, 0, 0, 0, 0, 0], preset: "standby", spread: 0.4, gobo: 0, spin: 0, speed: 0, color: "primary", c1: "#ff1418", c2: "#ffffff", laser: 0, blind: 0, blackout: 1, phaser: 0, prism: 0, bar: 0 }
    ]
  };
  function scriptCueAt(script, t) {
    var cur = script[0];
    for (var i = 1; i < script.length; i++) {
      if (t >= script[i].t0) cur = script[i];
      else break;
    }
    return cur;
  }
  // 主歌連續多格時輪換陣型，避免連唱 40 秒都停在同一張靜止 curtain
  var VERSE_MODS = [
    { preset: "curtain", spread: 0.88, phaser: 0.26, sparse: 0 },
    { preset: "razor", spread: 0.52, phaser: 0.56, sparse: 0.5 },
    { preset: "wave", spread: 1.02, phaser: 0.32, sparse: 0 },
    { preset: "apex", spread: 0.68, phaser: 0.44, sparse: 0 }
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
      beamSpread: 1, goboDepth: 0, goboSpin: 0, spinPhase: 0, sweep: 0, chase: 0, sparse: 0,
      phaser: 0, prism: 0, barMode: 0, solo: 0,
      blinderThermal: 0, strobe: 0, laserGain: 0, blackout: 0, energy: 0,
      c1: null, c2: null, laserCol: null
    };
    var raw = GROUPS.map(function () { return 0; });
    var spin = 0, sweep = 0, lastTick = null, lastFlash = -99, lastT = null, segKey = null, segT = 0, flashHold = 0, scriptKey = null, prevVidLuma = null;

    function reset() {
      for (var i = 0; i < raw.length; i++) { raw[i] = 0; out[GROUPS[i]] = 0; }
      out.cue = "standby"; out.preset = "standby"; out.colorMode = "primary";
      out.pod = out.blinderThermal = out.strobe = out.laserGain = out.blackout = out.energy = out.chase = out.sparse = 0;
      out.phaser = out.prism = out.barMode = out.solo = 0;
      out.c1 = out.c2 = out.laserCol = null;
      lastTick = null; lastFlash = -99; lastT = null; segKey = null; segT = 0; flashHold = 0; scriptKey = null; prevVidLuma = null;
    }

    // vid（選填）：從 video-colors/*.json 即時取樣的影片狀態 { active, c1, c2, luma, vivid }
    //   對沒有手寫時間碼腳本的 ~190 首歌，自動偵測原片硬黑場（luma < 0.048）、爆閃跳升（Δluma > 0.24）與章節翻色
    function step(s, seg, fk, dt, vid) {
      s = s || {}; seg = seg || { type: "idle" }; fk = fk || 0; dt = clamp(dt || 0, 0, 0.1);
      var t = s.t || 0, paused = s.playing === false;
      var script = seg.type !== "standby" && s.songId && SONG_SCRIPTS[s.songId] ? SONG_SCRIPTS[s.songId] : null;
      var scCue = script ? scriptCueAt(script, t) : null;
      var name = scCue ? scCue.cue : cueName(s, seg);
      var idleIdx = !scCue && name === "idle" && typeof seg.key === "number" ? ((seg.key % IDLE_ACTS.length) + IDLE_ACTS.length) % IDLE_ACTS.length : -1;
      var cue = scCue || (idleIdx >= 0 ? IDLE_ACTS[idleIdx] : CUES[name]);
      if (lastT != null && (t < lastT - 0.05 || t > lastT + 1.5)) {
        if (t < lastT - 0.05) { lastFlash = -99; scriptKey = null; }
        lastTick = null; prevVidLuma = null;
      }      // 倒帶或大幅快轉跳秒時重設拍點與爆閃基準，避免拖曳進度條誤觸頻閃
      lastT = t;
      var key = scCue ? (s.songId + "@" + scCue.t0) : (seg.key != null ? seg.key : seg.type + "@" + (seg.t0 || 0));
      if (key !== segKey) {
        if (segKey != null && !s.ballad) {
          if (scCue && scCue.flash) flashHold = 0.42;
          else if (!scCue && seg.tr === "flash") flashHold = 0.9;
        }
        segKey = key; segT = 0;
      }
      segT += dt;
      flashHold = Math.max(0, flashHold - dt);

      // 自動從 video-colors 偵測真正的全黑過場（luma < 0.024，不誤殺正常暗場演出）與爆閃（Δluma > 0.24）；
      // 暫停時保留影片翻色不跳回預設藍，只停用自動黑場與爆閃
      var vidOn = !scCue && !s.ballad && name !== "standby" && !!(vid && vid.active);
      var vidAuto = vidOn && !paused;
      var autoBlackout = 0, autoFlash = 0;
      if (vidAuto && vid.luma != null && Number.isFinite(+vid.luma)) {
        var vl = clamp(+vid.luma, 0, 1);
        if (vl < 0.024 && !s.climax && name !== "climax") autoBlackout = 1;
        if (prevVidLuma != null && vl - prevVidLuma > 0.24 && !reduce && t - lastFlash >= FLASH_GAP) {
          autoFlash = 1;
          flashHold = Math.max(flashHold, 0.36);
        }
        prevVidLuma = vl;
      } else {
        prevVidLuma = null;
      }

      // 黑場：單曲腳本可精準指定硬黑場（如 That Band 0:10、0:42、3:26）；通用模式則在副歌高潮前一拍或原片驟暗時全暗
      if (scCue) {
        out.blackout = !paused && scCue.blackout ? 1 : 0;
      } else {
        var lead = seg.next && seg.next.tr === "flash" ? seg.next.t0 - t : -1;
        if (lead > 0 && s.toClimax > 0) lead = Math.min(lead, s.toClimax);
        var preClimax = !paused && !s.ballad && !s.climax && lead > 0 && lead <= clamp(s.beatP || 0.35, 0.25, 0.6);
        out.blackout = preClimax || autoBlackout ? 1 : 0;
      }

      // 各組亮度：開得快、收得慢一點；黑場瞬間切、爆開也瞬間到
      var sum = 0, hot = name === "climax" || flashHold > 0 || (scCue && scCue.flash) || autoFlash > 0;
      for (var i = 0; i < GROUPS.length; i++) {
        var want = cue.lv[i];
        raw[i] += (want - raw[i]) * damp(want > raw[i] ? (hot ? 0.05 : 0.22) : (scCue ? 0.26 : 0.45), dt);
        if (Math.abs(raw[i] - want) < 0.002) raw[i] = want;
        out[GROUPS[i]] = out.blackout ? 0 : raw[i];
        sum += out[GROUPS[i]];
      }
      out.energy = sum / GROUPS.length;
      // 中場懸吊幾何燈具組（pod）：跟隨頂棚與搖頭燈的高能層次，主歌／抒情低調留白，副歌與高潮全開
      out.pod = out.blackout ? 0 : clamp(out.truss * 0.55 + out.mh * 0.6, 0, 1);

      var verseMod = !scCue && name === "lyric" && typeof seg.key === "number" ? VERSE_MODS[((seg.key % VERSE_MODS.length) + VERSE_MODS.length) % VERSE_MODS.length] : null;
      out.cue = name; out.colorMode = cue.color;
      out.preset = verseMod ? verseMod.preset : cue.preset;
      // 舞台色彩優先序：1. 手寫單曲時間碼腳本 > 2. 原片 video-colors 高明度高飽和翻色（避免暗灰底色把舞台洗髒）> 3. 歌曲官方應援主色（null）
      if (scCue && scCue.c1) {
        out.c1 = scCue.c1;
        out.c2 = scCue.c2 || null;
        out.laserCol = scCue.laserCol || null;
      } else if (vidOn && vid.vivid && vid.luma != null && Number.isFinite(+vid.luma) && +vid.luma > 0.24 && vid.c1) {
        out.c1 = vid.c1;
        out.c2 = vid.c2 || null;
        out.laserCol = (cue.laser > 0.2 ? (vid.c2 || vid.c1) : null);
      } else {
        out.c1 = out.c2 = out.laserCol = null;
      }
      out.sparse = verseMod ? verseMod.sparse : (cue.sparse ? cue.sparse : 0);
      out.phaser = reduce || paused || out.blackout ? 0 : (verseMod ? verseMod.phaser : (cue.phaser || 0));
      var wantPrism = reduce || out.blackout ? 0 : (cue.prism || 0);
      out.prism += (wantPrism - out.prism) * damp(0.28, dt);
      if (wantPrism === 0 && out.prism < 0.01) out.prism = 0;
      out.solo = scCue && scCue.solo ? scCue.solo : (name === "gap" && !s.ballad ? -1 : 0);
      out.barMode = out.blackout ? (scCue && scCue.bar === 0 ? 0 : 4) : (cue.bar != null ? cue.bar : 0);
      out.beamSpread += ((verseMod ? verseMod.spread : cue.spread) - out.beamSpread) * damp(scCue ? 0.18 : 0.35, dt);
      out.goboDepth += (cue.gobo - out.goboDepth) * damp(0.4, dt);
      out.goboSpin = reduce ? 0 : cue.spin;
      // 掃動、條紋轉動用累加的，換段落改速度時不會跳
      if (!reduce) { sweep += dt * cue.speed * (paused ? 0.4 : 1); spin += dt * cue.spin; }
      out.sweep = sweep; out.spinPhase = spin;
      out.chase = !reduce && !paused && (out.preset === "chase" || out.preset === "ballyhoo" || out.preset === "razor") ? 1 : 0;

      // 鎢絲盲閃：大合唱維持暖光、高潮和噴火衝到頂、尾奏慢慢收
      var allow = !s.ballad && name !== "calm" && name !== "standby" && name !== "blackout", heat = 0;
      if (allow) {
        heat = cue.blind;
        if (!scCue && name === "sing") heat = clamp(0.5 + (s.hit || 0) * 0.13, 0.45, 0.65);
        else if (!scCue && name === "climax") heat = segT < 1.2 || (s.down && !reduce) ? 1 : cue.blind;
        else if (!scCue && name === "outro") heat = cue.blind * Math.exp(-segT / 5);
        if (paused) heat *= 0.4;
        heat = Math.max(heat, flashHold > 0 ? (scCue || autoFlash ? 0.72 : 1) : 0, clamp(fk * 1.2, 0, 1));
        if (out.blackout) heat = 0;
      }
      out.blinderThermal += (heat - out.blinderThermal) * damp(heat > out.blinderThermal ? UP : DOWN, dt);
      if (heat === 0 && out.blinderThermal < 0.004) out.blinderThermal = 0;

      // 冷白頻閃：應援段小節第一拍（跳躍每拍）、高潮每半拍，或原片爆閃點，兩次之間至少隔 FLASH_GAP（WCAG 2.3.1）
      out.strobe *= Math.exp(-dt / 0.055);
      if (out.strobe < 0.02) out.strobe = 0;
      var beatOn = s.beatP > 0, tick = null;
      if (!reduce && !paused && !out.blackout && allow) {
        if ((autoFlash || (scCue && scCue.flash && key !== scriptKey)) && t - lastFlash >= FLASH_GAP) {
          out.strobe = 1; lastFlash = t;
        }
        if (beatOn) {
          if (scCue && scCue.strobe) {
            if (scCue.strobe === "half") tick = Math.floor(s.swing * 2);
            else if (scCue.strobe === "beat") tick = Math.floor(s.swing);
            else if (scCue.strobe === "bar") tick = Math.floor(s.swing / 4);
          } else if (!scCue) {
            if (name === "climax") tick = Math.floor(s.swing * 2);
            else if (name === "chart") tick = s.cue === "jump" ? Math.floor(s.swing) : Math.floor(s.swing / 4);
          }
        }
      }
      scriptKey = key;
      if (tick !== null && lastTick !== null && tick !== lastTick && t - lastFlash >= FLASH_GAP) { out.strobe = 1; lastFlash = t; }
      lastTick = tick;
      if (reduce || !allow || out.blackout) out.strobe = 0;      // 黑場要全黑，頻閃的尾光也收掉

      // 雷射：抒情、主歌不開
      var laser = !allow || out.blackout ? 0 : cue.laser;
      out.laserGain += (laser - out.laserGain) * damp(laser > out.laserGain ? 0.12 : 0.25, dt);
      if (laser === 0 && (out.laserGain < 0.01 || out.blackout)) out.laserGain = 0;
      return out;
    }
    return { step: step, reset: reset, state: out };
  }

  return { GROUPS: GROUPS, CUES: CUES, SONG_SCRIPTS: SONG_SCRIPTS, FLASH_GAP: FLASH_GAP, cueName: cueName, createLighting: createLighting };
});
