// Ado 布偶應援字卡｜純享 GIF 的畫面：一次一個動作，只有布偶人物
// 布偶、動作、手燈色直接用網站的 alertArt／PENC／style.css；時間照網站的 --ph／--ph2：
//   --ph＝這拍走了多少（0＝拍點）、--ph2＝((第幾拍 % 2)＋--ph)／2。
// 速度跟新手須知「應援動作試看」一樣一拍 0.5 秒（scripts/build.mjs 的 SPB=.5），也是練習頁沒有拍點資料時的預設。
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

  const SPB = 0.5;          // 一拍幾秒（網站的正常速度）
  const RAINBOW_S = 3;      // 網站彩色手燈一輪 3 秒
  // 手燈色跟宣傳短片／社群總覽圖同一套
  const PEN = { jump: "青", clap: "橙", offbeat: "黄", call: "紫", wave: "赤", sing: "彩", gesture: "桃", listen: "白" };
  // 喊聲在網站上是「布偶＋對話框」，這裡只取布偶那張 SVG
  const artOf = kind => {
    if (kind === "sing") return ART.trio;
    if (kind === "call") { const d = document.createElement("div"); d.innerHTML = ART.shout("x"); return d.querySelector("svg").outerHTML; }
    if (kind === "gesture") return ART.gesture();
    return ART[kind];
  };

  const kind = new URLSearchParams(location.search).get("act") || "jump";
  if (!PEN[kind]) throw new Error("沒有這個動作：" + kind);
  // 320×320，一個 SVG 單位＝5px（viewBox 56 寬 → 280px）；布偶跳起到落地佔 SVG 的 y −1～44，上下置中
  const W = 320, H = 320, w = 280;
  const e = document.createElement("div");
  e.className = "try-al plush"; e.dataset.kind = kind; e.innerHTML = artOf(kind);
  Object.assign(e.style, { left: (W - w) / 2 + "px", top: "14px" });
  e.style.setProperty("--w", w + "px");
  if (PEN[kind] === "彩") e.classList.add("pen-rainbow"); else e.style.setProperty("--pen", PENC[PEN[kind]][1]);
  stage.appendChild(e);
  Object.assign(stage.style, { width: W + "px", height: H + "px" });

  // 動作本身兩拍一輪；彩色手燈 3 秒一輪，要 6 拍才接得回去
  const beats = PEN[kind] === "彩" ? 6 : 2;
  window.setT = t => {
    const bx = t / SPB, bk = Math.floor(bx + 1e-9), bf = Math.max(0, bx - bk);
    e.style.setProperty("--ph", bf.toFixed(4));
    e.style.setProperty("--ph2", (((bk % 2) + bf) / 2).toFixed(4));
    e.style.setProperty("--rbt", (t % RAINBOW_S).toFixed(4));
  };
  window.SPEC = { w: W, h: H, bpm: 60 / SPB, beats, seconds: beats * SPB, name: "ado-plush-" + kind };
  window.setT(+(new URLSearchParams(location.search).get("t") || 0));
  window.READY = true;
})().catch(e => { document.body.insertAdjacentHTML("beforeend", `<pre style="color:#f88;font:16px monospace">${e.stack}</pre>`); throw e; });
