// Ado 布偶應援字卡｜純享 GIF 的畫面
// 布偶、動作、手燈色直接用網站的 alertArt／PENC／style.css；時間照 app.js 的 alerts()：
//   --ph＝這拍走了多少（0＝拍點）、--ph2＝((小節內第幾拍 % 2)＋--ph)／2、四拍記號亮「現在這拍」的前半拍。
// window.setT(秒) 把畫面定在某一秒；window.SPEC 給 render.mjs 讀尺寸、長度。
"use strict";
(async () => {
  const stage = document.getElementById("stage");
  const css = await (await fetch("/style.css", { cache: "no-store" })).text();
  const c0 = css.indexOf("/* ── 字卡動畫"), c1 = css.indexOf("@media (max-width: 900px)", c0);
  if (c0 < 0 || c1 < 0 || !/\.al-plush|ap-jump-body/.test(css.slice(c0, c1))) throw new Error("style.css 找不到布偶字卡動畫");
  document.getElementById("site-css").textContent = css.slice(c0, c1);
  const SH = window.ADO_SHARED, ART = SH.alertArt, PENC = SH.PENC;
  if (!ART || !/al-plush/.test(ART.jump)) throw new Error("alertArt 不是布偶版");

  const BPM = 120;          // 網站沒有拍點資料時的預設拍速（每秒 2 拍），GIF 一格 4/100 秒剛好整除
  const RAINBOW_S = 3;      // 網站彩色手燈一輪 3 秒
  // 動作順序、手燈色、強調色跟宣傳短片／社群總覽圖同一套
  const ACTC = { sing: "#02b4f5", clap: "#02b4f5", offbeat: "#02b4f5", wave: "#ffd84a", jump: "#5fd68a", call: "#ff7aa8", gesture: "#bc9cff", listen: "#9aa1b4" };
  const MOVES = [
    { kind: "jump", pen: "青" }, { kind: "clap", pen: "橙" }, { kind: "offbeat", pen: "黄" }, { kind: "call", pen: "紫" },
    { kind: "wave", pen: "赤" }, { kind: "sing", pen: "彩" }, { kind: "gesture", pen: "桃" }, { kind: "listen", pen: "白" }
  ];
  // 喊聲字卡在網站上是「布偶＋對話框（那首歌的喊聲）」；純享版只留布偶和聲波，不放字
  const artOf = kind => {
    if (kind === "sing") return ART.trio;
    if (kind === "call") { const d = document.createElement("div"); d.innerHTML = ART.shout("x"); return d.querySelector("svg").outerHTML; }
    if (kind === "gesture") return ART.gesture();
    return ART[kind];
  };

  const Q = new URLSearchParams(location.search);
  const one = Q.get("act");
  const plushes = [];
  function plush(parent, m, x, y, w) {
    const e = document.createElement("div");
    e.className = "try-al plush"; e.dataset.kind = m.kind; e.innerHTML = artOf(m.kind);
    Object.assign(e.style, { left: x + "px", top: y + "px" });
    e.style.setProperty("--w", w + "px"); e.style.setProperty("--act", ACTC[m.kind]);
    if (m.pen === "彩") e.classList.add("pen-rainbow"); else e.style.setProperty("--pen", PENC[m.pen][1]);
    parent.appendChild(e); plushes.push(e);
  }

  let W, H, beats;
  if (one) {
    const m = MOVES.find(x => x.kind === one);
    if (!m) throw new Error("沒有這個動作：" + one);
    // 單一動作：320×320，一個 SVG 單位＝5px（viewBox 56 寬 → 280px）。
    // 布偶（含跳起、光環）佔 SVG 的 y −2～44，拍手類多一排四拍記號到 y≈51，各自上下置中
    const withBeats = m.kind === "clap" || m.kind === "offbeat";
    W = H = 320; plush(stage, m, 20, withBeats ? 2 : 16, 280);
    beats = m.pen === "彩" ? 6 : 4;   // 4 拍＝四拍記號一輪；彩色手燈要 6 拍（3 秒）才接得回去
  } else {
    // 八宮格：4×2，每格 240×264，一個 SVG 單位＝4px
    const M = 16, G = 12, CW = 240, CH = 264;
    W = M * 2 + CW * 4 + G * 3; H = M * 2 + CH * 2 + G;
    MOVES.forEach((m, i) => {
      const x = M + (i % 4) * (CW + G), y = M + Math.floor(i / 4) * (CH + G);
      const t = document.createElement("div"); t.className = "tile";
      Object.assign(t.style, { left: x + "px", top: y + "px", width: CW + "px", height: CH + "px" });
      stage.appendChild(t);
      plush(stage, m, x + 8, y + 6, 224);
    });
    beats = 12;   // 四拍記號（4 拍）和彩色手燈（6 拍）的公倍數
  }
  Object.assign(stage.style, { width: W + "px", height: H + "px" });

  window.setT = t => {
    const bx = t * BPM / 60, bk = Math.floor(bx + 1e-9), bf = Math.max(0, bx - bk), bar = ((bk % 4) + 4) % 4;
    for (const e of plushes) {
      e.style.setProperty("--ph", bf.toFixed(4));
      e.style.setProperty("--ph2", (((bar % 2) + bf) / 2).toFixed(4));
      e.style.setProperty("--rbt", (t % RAINBOW_S).toFixed(4));
      e.querySelectorAll(".al-beats > *").forEach((b, j) => b.classList.toggle("on", j === bar && bf < .5));
    }
  };
  window.SPEC = { w: W, h: H, bpm: BPM, beats, seconds: beats * 60 / BPM, name: one ? "ado-plush-" + one : "ado-plush-all8" };
  window.setT(+(Q.get("t") || 0));
  window.READY = true;
})().catch(e => { document.body.insertAdjacentHTML("beforeend", `<pre style="color:#f88;font:16px monospace">${e.stack}</pre>`); throw e; });
