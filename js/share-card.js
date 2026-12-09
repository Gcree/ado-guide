// 分享圖卡：待練清單、測驗成績畫成一張 1080×1350（IG／Threads 直式 4:5）的 PNG，手機叫出分享選單、電腦直接下載
// 圖卡一律深色底（跟網站深色主題同一套色），不跟淺色主題走，分享出去每張看起來都一樣
// 文字由 app.js 用 T() 翻好再傳進來，這個模組不碰語言
(function (root, factory) {
  if (typeof module === "object" && module.exports) module.exports = factory();
  else root.ADO_CARD = factory();
})(typeof globalThis !== "undefined" ? globalThis : this, function () {
  "use strict";

  const W = 1080, H = 1350, PAD = 84;
  const C = {
    bg0: "#070a12", bg1: "#0d1730", text: "#f4f6fb", muted: "#a9b1c6", faint: "#6c7590", line: "rgba(255,255,255,.1)", tint: "#02b4f5",
    grade: { S: "#ffd84a", A: "#5fd4ff", B: "#5fd68a", C: "#ffb36b", D: "#9aa1b4" },
    act: { sing: "#02b4f5", clap: "#02b4f5", wave: "#ffd84a", jump: "#5fd68a", call: "#ff7aa8", gesture: "#bc9cff", listen: "#9aa1b4" }
  };
  const RAINBOW = ["#ff4a5a", "#ff9a3c", "#ffd84a", "#4ee08a", "#5fd4ff", "#5d9dfe", "#a374ff"];

  function fontStacks() {
    const cs = typeof getComputedStyle === "function" ? getComputedStyle(document.documentElement) : null;
    const pick = (v, fb) => (cs && cs.getPropertyValue(v).trim()) || fb;
    return { ui: pick("--font", "system-ui, sans-serif"), ja: pick("--font-ja", "sans-serif") };
  }
  // 網頁字型是分段載入的（unicode-range），畫之前先把這張卡會用到的字載好，不然會退回系統字型
  async function ensureFonts(F, text) {
    if (!document.fonts || !document.fonts.load) return;
    const sample = String(text).slice(0, 2000);
    try {
      await Promise.race([
        Promise.all(["400", "700", "800"].flatMap(w => [document.fonts.load(`${w} 40px ${F.ui}`, sample), document.fonts.load(`${w} 40px ${F.ja}`, sample)])),
        new Promise(r => setTimeout(r, 2500))
      ]);
    } catch (e) {}
  }

  function canvas() {
    const cv = document.createElement("canvas");
    cv.width = W; cv.height = H;
    const ctx = cv.getContext("2d");
    const g = ctx.createLinearGradient(0, 0, W * .4, H);
    g.addColorStop(0, C.bg1); g.addColorStop(.55, C.bg0); g.addColorStop(1, C.bg0);
    ctx.fillStyle = g; ctx.fillRect(0, 0, W, H);
    return { cv, ctx };
  }
  // 背景的舞台光：手燈顏色的柔光從上方打下來
  function glow(ctx, colors) {
    const cols = colors.length ? colors : [C.tint];
    cols.slice(0, 4).forEach((col, i, arr) => {
      const x = W * (arr.length === 1 ? .7 : .15 + .7 * i / (arr.length - 1));
      const g = ctx.createRadialGradient(x, -80, 0, x, -80, 760);
      g.addColorStop(0, hexA(col === "rainbow" ? RAINBOW[i * 2 % RAINBOW.length] : col, .32));
      g.addColorStop(1, hexA(C.bg0, 0));
      ctx.fillStyle = g; ctx.fillRect(0, 0, W, H);
    });
  }
  function hexA(hex, a) {
    const m = /^#?([\da-f]{2})([\da-f]{2})([\da-f]{2})$/i.exec(hex);
    return m ? `rgba(${parseInt(m[1], 16)},${parseInt(m[2], 16)},${parseInt(m[3], 16)},${a})` : hex;
  }
  // 放不下就從後面截掉加「…」
  function fit(ctx, str, maxW) {
    str = String(str || "");
    if (ctx.measureText(str).width <= maxW) return str;
    let lo = 0, hi = str.length;
    while (lo < hi) { const mid = (lo + hi + 1) >> 1; if (ctx.measureText(str.slice(0, mid) + "…").width <= maxW) lo = mid; else hi = mid - 1; }
    return str.slice(0, lo) + "…";
  }
  function roundRect(ctx, x, y, w, h, r) {
    ctx.beginPath();
    ctx.moveTo(x + r, y); ctx.arcTo(x + w, y, x + w, y + h, r); ctx.arcTo(x + w, y + h, x, y + h, r);
    ctx.arcTo(x, y + h, x, y, r); ctx.arcTo(x, y, x + w, y, r); ctx.closePath();
  }
  function dot(ctx, x, y, r, col) {
    ctx.beginPath(); ctx.arc(x, y, r, 0, Math.PI * 2);
    if (col === "rainbow") {
      const g = ctx.createConicGradient ? ctx.createConicGradient(0, x, y) : null;
      if (g) { RAINBOW.forEach((c, i) => g.addColorStop(i / RAINBOW.length, c)); g.addColorStop(1, RAINBOW[0]); ctx.fillStyle = g; }
      else ctx.fillStyle = RAINBOW[0];
    } else ctx.fillStyle = col;
    ctx.fill();
  }
  function header(ctx, F, brand, kicker) {
    ctx.textBaseline = "alphabetic";
    ctx.fillStyle = C.tint; ctx.font = `800 30px ${F.ui}`;
    ctx.fillText(brand, PAD, PAD + 26);
    if (kicker) { ctx.fillStyle = C.muted; ctx.font = `400 28px ${F.ui}`; ctx.textAlign = "right"; ctx.fillText(kicker, W - PAD, PAD + 26); ctx.textAlign = "left"; }
  }
  function footer(ctx, F, site, note) {
    ctx.strokeStyle = C.line; ctx.lineWidth = 2;
    ctx.beginPath(); ctx.moveTo(PAD, H - PAD - 54); ctx.lineTo(W - PAD, H - PAD - 54); ctx.stroke();
    ctx.fillStyle = C.text; ctx.font = `700 30px ${F.ui}`; ctx.fillText(site, PAD, H - PAD);
    if (note) { ctx.fillStyle = C.faint; ctx.font = `400 26px ${F.ui}`; ctx.textAlign = "right"; ctx.fillText(fit(ctx, note, W - PAD * 2 - ctx.measureText(site).width - 40), W - PAD, H - PAD); ctx.textAlign = "left"; }
  }
  const toBlob = cv => new Promise((res, rej) => cv.toBlob(b => (b ? res(b) : rej(new Error("toBlob failed"))), "image/png"));

  // 待練清單：songs = [{ ja, sub, colors: ["#hex" | "rainbow"], acts: ["clap", …] }]
  // t = { brand, title, count, more, site, date }
  async function setlist(songs, t) {
    const F = fontStacks();
    await ensureFonts(F, [t.brand, t.title, t.count, t.more, t.site, t.date, ...songs.flatMap(s => [s.ja, s.sub])].join(""));
    const { cv, ctx } = canvas();
    glow(ctx, [...new Set(songs.flatMap(s => s.colors))]);
    header(ctx, F, t.brand, t.date);
    ctx.fillStyle = C.text; ctx.font = `800 76px ${F.ui}`;
    ctx.fillText(fit(ctx, t.title, W - PAD * 2), PAD, PAD + 140);
    ctx.fillStyle = C.muted; ctx.font = `400 32px ${F.ui}`;
    ctx.fillText(t.count, PAD, PAD + 196);
    // 清單：一列一首（編號、手燈色點、日文歌名、副標）；放不下的最後一列改成「還有 N 首」
    const top = PAD + 260, bottom = H - PAD - 90, rowH = songs.length > 10 ? 72 : 88;
    const maxRows = Math.floor((bottom - top) / rowH);
    const shown = songs.length > maxRows ? songs.slice(0, maxRows - 1) : songs;
    shown.forEach((s, i) => {
      const y = top + i * rowH, mid = y + rowH / 2;
      if (i) { ctx.strokeStyle = C.line; ctx.lineWidth = 1.5; ctx.beginPath(); ctx.moveTo(PAD, y); ctx.lineTo(W - PAD, y); ctx.stroke(); }
      ctx.textBaseline = "middle";
      ctx.fillStyle = C.faint; ctx.font = `700 28px ${F.ui}`;
      ctx.fillText(String(i + 1).padStart(2, "0"), PAD, mid);
      const cols = s.colors.slice(0, 3);
      cols.forEach((c, k) => dot(ctx, PAD + 76 + k * 22, mid, 9, c));
      const nameX = PAD + 76 + Math.max(1, cols.length) * 22 + 18;
      const subW = s.sub ? Math.min(300, (ctx.font = `400 26px ${F.ui}`, ctx.measureText(s.sub).width)) : 0;
      ctx.fillStyle = C.text; ctx.font = `700 ${rowH > 80 ? 38 : 34}px ${F.ja}`;
      const name = fit(ctx, s.ja, W - PAD - nameX - (subW ? subW + 24 : 0));
      ctx.fillText(name, nameX, mid);
      if (s.sub) { ctx.fillStyle = C.muted; ctx.font = `400 26px ${F.ui}`; ctx.textAlign = "right"; ctx.fillText(fit(ctx, s.sub, 300), W - PAD, mid); ctx.textAlign = "left"; }
      ctx.textBaseline = "alphabetic";
    });
    if (shown.length < songs.length) {
      ctx.textBaseline = "middle"; ctx.fillStyle = C.muted; ctx.font = `700 30px ${F.ui}`;
      ctx.fillText(typeof t.more === "function" ? t.more(songs.length - shown.length) : String(t.more || ""), PAD + 76, top + shown.length * rowH + rowH / 2);
      ctx.textBaseline = "alphabetic";
    }
    footer(ctx, F, t.site, t.tagline);
    return toBlob(cv);
  }

  // 測驗成績：r = { song, sub, colors, grade, score, perfect, good, miss, stray, combo, rate, acts: [{ act, name, hit, total }] }
  // t = { brand, kicker, scoreText, perfect, good, miss, stray, comboText, site, tagline }
  async function quiz(r, t) {
    const F = fontStacks();
    await ensureFonts(F, [t.brand, t.kicker, t.scoreText, t.comboText, t.site, t.tagline, t.stray, r.song, r.sub, ...r.acts.map(a => a.name)].join("") + "SABCD0123456789");
    const { cv, ctx } = canvas();
    glow(ctx, r.colors);
    header(ctx, F, t.brand, t.kicker);
    // 歌名
    ctx.fillStyle = C.text; ctx.font = `800 64px ${F.ja}`;
    ctx.fillText(fit(ctx, `〈${r.song}〉`, W - PAD * 2), PAD - 20, PAD + 136);
    if (r.sub) { ctx.fillStyle = C.muted; ctx.font = `400 30px ${F.ui}`; ctx.fillText(fit(ctx, r.sub, W - PAD * 2), PAD, PAD + 188); }
    // 等第：大圓圈＋字母，右邊分數
    const gc = C.grade[r.grade] || C.text, cx = PAD + 150, cy = PAD + 390;
    ctx.beginPath(); ctx.arc(cx, cy, 150, 0, Math.PI * 2); ctx.fillStyle = hexA(gc, .14); ctx.fill();
    ctx.lineWidth = 8; ctx.strokeStyle = gc; ctx.stroke();
    ctx.fillStyle = gc; ctx.font = `800 190px ${F.ui}`; ctx.textAlign = "center"; ctx.textBaseline = "middle";
    ctx.fillText(r.grade, cx, cy + 8);
    ctx.textAlign = "left";
    ctx.fillStyle = C.text; ctx.font = `800 108px ${F.ui}`; ctx.fillText(String(r.score), cx + 210, cy - 34);
    ctx.fillStyle = C.muted; ctx.font = `400 34px ${F.ui}`; ctx.fillText(t.scoreText, cx + 214, cy + 52);
    if (t.comboText) { ctx.fillStyle = C.faint; ctx.font = `400 28px ${F.ui}`; ctx.fillText(fit(ctx, t.comboText, W - PAD - cx - 214), cx + 214, cy + 100); }
    ctx.textBaseline = "alphabetic";
    // Perfect／Good／Miss／多按 四格
    const boxY = PAD + 590, boxW = (W - PAD * 2 - 3 * 20) / 4;
    [[t.perfect, r.perfect, C.grade.S], [t.good, r.good, C.grade.A], [t.miss, r.miss, "#ff7a8a"], [t.stray, r.stray, C.muted]].forEach(([label, n, col], i) => {
      const x = PAD + i * (boxW + 20);
      roundRect(ctx, x, boxY, boxW, 130, 22); ctx.fillStyle = "rgba(255,255,255,.05)"; ctx.fill();
      ctx.fillStyle = col; ctx.font = `800 52px ${F.ui}`; ctx.textAlign = "center"; ctx.fillText(String(n), x + boxW / 2, boxY + 70);
      ctx.fillStyle = C.muted; ctx.font = `400 26px ${F.ui}`; ctx.fillText(label, x + boxW / 2, boxY + 108);
      ctx.textAlign = "left";
    });
    // 各動作命中率長條
    const acts = r.acts.slice(0, 5);
    let y = boxY + 200;
    acts.forEach(a => {
      const pct = a.total ? a.hit / a.total : 0, col = C.act[a.act] || C.tint;
      ctx.fillStyle = C.text; ctx.font = `700 30px ${F.ui}`; ctx.textBaseline = "middle";
      ctx.fillText(fit(ctx, a.name, 200), PAD, y);
      const bx = PAD + 220, bw = W - PAD * 2 - 220 - 130;
      roundRect(ctx, bx, y - 10, bw, 20, 10); ctx.fillStyle = "rgba(255,255,255,.08)"; ctx.fill();
      if (pct > 0) { roundRect(ctx, bx, y - 10, Math.max(20, bw * pct), 20, 10); ctx.fillStyle = col; ctx.fill(); }
      ctx.fillStyle = C.muted; ctx.font = `400 28px ${F.ui}`; ctx.textAlign = "right";
      ctx.fillText(`${a.hit}/${a.total}`, W - PAD, y);
      ctx.textAlign = "left"; ctx.textBaseline = "alphabetic";
      y += 64;
    });
    footer(ctx, F, t.site, t.tagline);
    return toBlob(cv);
  }

  // 手機（觸控）且瀏覽器能分享檔案：叫出分享選單；其他：直接下載
  // 回傳 "shared"｜"downloaded"｜"cancel"
  async function deliver(blob, filename, text) {
    const file = typeof File === "function" ? new File([blob], filename, { type: "image/png" }) : null;
    const coarse = typeof matchMedia === "function" && matchMedia("(pointer: coarse)").matches;
    if (file && coarse && navigator.canShare && navigator.canShare({ files: [file] })) {
      try { await navigator.share({ files: [file], text }); return "shared"; }
      catch (e) { if (e && e.name === "AbortError") return "cancel"; }
    }
    const url = URL.createObjectURL(blob), a = document.createElement("a");
    a.href = url; a.download = filename; a.rel = "noopener";
    document.body.appendChild(a); a.click(); a.remove();
    setTimeout(() => URL.revokeObjectURL(url), 30e3);
    return "downloaded";
  }

  return { setlist, quiz, deliver, W, H };
});
