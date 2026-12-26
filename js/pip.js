// 歌詞子母畫面小窗模組（Document Picture-in-Picture ＋ Canvas PiP 備援）：
// 維持小窗樣式、節拍／間奏倒數繪製、上一首／下一首／播放控制，以及切回首頁時的乾淨收尾。
(function (root, factory) {
  if (typeof define === "function" && define.amd) {
    define([], factory);
  } else if (typeof module === "object" && module.exports) {
    module.exports = factory();
  } else {
    root.ADO_PIP = factory();
  }
})(typeof globalThis !== "undefined" ? globalThis : typeof self !== "undefined" ? self : this, function () {
  "use strict";

  const stripFurigana = s => (s || "").replace(/([\u4e00-\u9fff々〆ヵヶ]+)[(（]([\u3040-\u30ffー]+)[)）]/g, "$1");

  const PIP_STYLES = `
    html, body {
      width: 100%; height: 100%; margin: 0; overflow: hidden;
      background: var(--ground, #04060c); color: var(--text, #f8fafc);
      font-family: var(--font, system-ui, -apple-system, sans-serif);
      user-select: none;
    }
    [hidden] { display: none !important; }
    .document-pip {
      box-sizing: border-box; position: relative;
      display: flex !important; flex-direction: column; gap: 0;
      width: 100%; height: 100%; min-height: 100%; padding: 0;
      overflow: hidden; background: var(--ground, #04060c);
      color: var(--text, #f8fafc);
    }
    .document-pip .pip-progress {
      position: absolute; inset: 0 0 auto; z-index: 2; height: 3px;
      overflow: hidden; background: var(--surface, #121829);
      pointer-events: none;
    }
    .document-pip .pip-progress-fill {
      position: absolute; inset: 0 auto 0 0; width: 100%;
      background: var(--accent, #02b4f5);
      transform: scaleX(0); transform-origin: left center;
      transition: transform .1s linear;
      box-shadow: 0 0 8px var(--accent, #02b4f5);
    }
    .document-pip .pip-controls {
      flex: none; display: grid; grid-template-columns: 44px minmax(0, 1fr) 44px;
      align-items: center; gap: 8px; min-width: 0; min-height: 64px;
      padding: 12px 18px 4px; box-sizing: border-box;
    }
    .document-pip .pip-track-controls {
      display: flex; align-items: center; min-width: 0; height: 44px;
      overflow: hidden; border-radius: 999px;
      background: var(--surface, #121829);
      border: 1px solid var(--line, rgba(255, 255, 255, 0.1));
    }
    .document-pip .pip-song-label {
      flex: 1 1 auto; min-width: 0; height: 44px; display: flex;
      align-items: center; justify-content: center; gap: 8px; padding: 0 6px;
    }
    .document-pip .pip-song-number {
      flex: none; color: var(--accent, #02b4f5); font-size: 13px;
      font-weight: 700; font-variant-numeric: tabular-nums; white-space: nowrap;
    }
    .document-pip .pip-title {
      min-width: 0; overflow: hidden; color: var(--text, #f8fafc);
      font-size: 14.5px; font-weight: 600; line-height: 1.35;
      text-overflow: ellipsis; white-space: nowrap;
    }
    .document-pip .pip-action {
      width: 44px; min-width: 44px; height: 44px; min-height: 44px;
      display: inline-flex; align-items: center; justify-content: center;
      padding: 0; border: 0; border-radius: 50%;
      background: var(--surface, #121829);
      border: 1px solid var(--line, rgba(255, 255, 255, 0.1));
      color: var(--text, #f8fafc); font: inherit; cursor: pointer;
      transition: background .15s, border-color .15s, color .15s;
    }
    .document-pip .pip-controls > .pip-action { flex: none; }
    .document-pip .pip-track-controls .pip-action {
      width: 36px; min-width: 36px; height: 36px; min-height: 36px;
      margin: 4px; background: transparent; border: 0;
      color: var(--muted, #94a3b8);
    }
    .document-pip .pip-action:hover {
      background: var(--raised, #1a2238); color: var(--accent, #02b4f5);
      border-color: var(--accent, #02b4f5);
    }
    .document-pip .pip-action svg {
      flex: none; width: 18px; height: 18px; fill: none;
      stroke: currentColor; stroke-width: 2; stroke-linecap: round; stroke-linejoin: round;
    }
    .document-pip .pip-lyrics {
      flex: 1 1 auto; display: flex; flex-direction: column; justify-content: center;
      min-height: 0; overflow: hidden; padding: 0 18px 8px;
    }
    .document-pip .pip-line-group { min-width: 0; }
    .document-pip .pip-current-line, .document-pip .pip-next-line { min-width: 0; }
    .document-pip .pip-empty {
      margin: 0; padding: 12px 9px; border-radius: 8px;
      color: var(--muted, #94a3b8); font-size: 13.5px; line-height: 1.45; text-align: center;
    }
    .document-pip .ln {
      width: 100%; box-sizing: border-box; display: flex; flex-direction: column;
      align-items: flex-start; gap: 3px; margin: 0; padding: 6px 12px;
      border-radius: 10px; background: transparent; color: var(--text, #f8fafc);
      cursor: default; pointer-events: none; text-align: left;
      border-left: 3px solid transparent;
    }
    .document-pip .pip-current-line .ln {
      min-height: 52px; border-left: 3px solid var(--accent, #02b4f5);
      background: color-mix(in srgb, var(--text, #fff) 6%, transparent);
    }
    .document-pip .pip-current-line .ja {
      font-size: clamp(15px, 3.8vw, 19px); font-weight: 700; line-height: 1.35; color: var(--text, #f8fafc);
    }
    .document-pip .pip-current-line .ja ruby { ruby-position: over; }
    .document-pip .pip-current-line .ja rt { font-size: 10px; color: var(--faint, #64748b); font-weight: normal; }
    .document-pip .pip-current-line .zh {
      font-size: clamp(12px, 2.8vw, 14px); color: var(--muted, #94a3b8); line-height: 1.3;
    }
    .document-pip .pip-next-line { margin-top: 4px; opacity: .52; }
    .document-pip .pip-next-line .ln { padding: 4px 12px; }
    .document-pip .pip-next-line .ja {
      font-size: clamp(11.5px, 2.7vw, 13.5px); line-height: 1.3; color: var(--muted, #94a3b8);
    }
    .document-pip .pip-next-line .zh {
      font-size: clamp(10.5px, 2.4vw, 12px); color: var(--faint, #64748b); line-height: 1.3;
    }
    .document-pip .acts { display: flex; align-items: center; gap: 6px; margin-top: 2px; }
    .document-pip .acts svg { width: 14px; height: 14px; }
    .document-pip .call { font-size: 11px; padding: 1px 6px; border-radius: 999px; margin-left: 6px; }
    .document-pip .gap-node {
      display: flex; align-items: center; gap: 10px; padding: 8px 12px;
      border-radius: 10px; border-left: 3px solid var(--accent, #02b4f5);
      background: color-mix(in srgb, var(--text, #fff) 6%, transparent);
    }
    .document-pip .gap-node.charge { border-left-color: var(--act, #ffd84a); }
    .document-pip .gap-badge { display: inline-flex; align-items: baseline; gap: 3px; font-variant-numeric: tabular-nums; color: var(--text, #f8fafc); }
    .document-pip .gap-badge b { font-size: 20px; font-weight: 800; line-height: 1; }
    .document-pip .gap-track { flex: 1; height: 5px; border-radius: 2px; background: rgba(255,255,255,.14); overflow: hidden; }
    .document-pip .gap-track i { display: block; height: 100%; background: var(--act, var(--accent, #02b4f5)); transform-origin: 0 50%; }
    .document-pip .gap-beats { display: flex; flex: 1; gap: 5px; }
    .document-pip .gap-beats i { width: 14px; height: 10px; border-radius: 2px; background: rgba(255,255,255,.14); }
    .document-pip .gap-beats i.on { background: var(--act, var(--accent, #02b4f5)); box-shadow: 0 0 8px var(--act, var(--accent, #02b4f5)); }
    .document-pip .gap-next { display: inline-grid; place-items: center; width: 22px; height: 22px; border-radius: 6px; color: var(--act, var(--accent, #02b4f5)); background: color-mix(in srgb, var(--act, var(--accent, #02b4f5)) 18%, transparent); }
    .document-pip .gap-next svg { width: 14px; height: 14px; }
  `;

  function createPipController(deps) {
    const {
      T, esc, ACT, mainAct, gapActOf,
      getSong, isSongVisible, getLines, getLineEls, getCurLine, getGapEls, getCurGap, getOpt,
      now, dur, isPlaying, beatLen, nextIdxAt, play, pause, toast
    } = deps;

    const toolPipBtn = document.getElementById("toolPipBtn");
    const toolPipMenuBtn = document.getElementById("toolPipMenuBtn");

    let pipWin = null, pipEls = null, canvasPip = null, isPipActive = false, docPipFailed = false;
    let lastPipLine = -2, lastPipGap = -2, lastCanvasGapSig = "", lastPipPlayState = null;
    let lastPipSongNo = -1, lastPipLines = null, lastPipPct = -1;

    const hasDocPip = () => !docPipFailed && !!(window.documentPictureInPicture && typeof window.documentPictureInPicture.requestWindow === "function");

    function copyStylesToPip(targetDoc) {
      document.querySelectorAll('link[rel="stylesheet"]').forEach(l => {
        const s = targetDoc.createElement("link");
        s.rel = "stylesheet";
        s.href = l.href;
        targetDoc.head.appendChild(s);
      });
      document.querySelectorAll("style").forEach(st => {
        targetDoc.head.appendChild(st.cloneNode(true));
      });
      const extra = targetDoc.createElement("style");
      extra.textContent = PIP_STYLES;
      targetDoc.head.appendChild(extra);
    }

    function copySvgIconsToPip(targetDoc) {
      const sprite = document.querySelector("body > svg");
      if (sprite) targetDoc.body.appendChild(sprite.cloneNode(true));
    }

    function updateButtonStates(active) {
      isPipActive = active;
      [toolPipBtn, toolPipMenuBtn].forEach(b => {
        if (b) b.setAttribute("aria-pressed", active ? "true" : "false");
      });
    }

    function syncState() {
      if (!pipWin || pipWin.closed) return;
      const doc = pipWin.document;
      const opt = getOpt();
      doc.documentElement.lang = document.documentElement.lang || "zh-Hant-TW";
      if (document.documentElement.dataset.theme) {
        doc.documentElement.dataset.theme = document.documentElement.dataset.theme;
      } else {
        delete doc.documentElement.dataset.theme;
      }
      const mainEl = pipEls ? pipEls.main : doc.querySelector("main.document-pip");
      if (mainEl) {
        mainEl.classList.toggle("hide-ja", !opt.ja);
        mainEl.classList.toggle("hide-kana", !opt.kana);
        mainEl.classList.toggle("hide-zh", !opt.zh);
        mainEl.classList.toggle("karaoke", !!opt.karaoke);
        if (!opt.karaoke && pipEls && pipEls.curKs) {
          pipEls.curKs.forEach(k => k.classList.remove("lit"));
        }
      }
    }

    function stopCanvasPip() {
      if (!canvasPip) return;
      try { canvasPip.video.pause(); } catch (e) {}
      try {
        const stream = canvasPip.video.srcObject;
        if (stream && typeof stream.getTracks === "function") {
          stream.getTracks().forEach(tr => tr.stop());
        }
        canvasPip.video.srcObject = null;
        canvasPip.video.remove();
      } catch (e) {}
      canvasPip = null;
    }

    function renderCanvasPip(playing, l, nextL, gapInfo) {
      if (!canvasPip) return;
      const { canvas, ctx } = canvasPip;
      const w = canvas.width, h = canvas.height;
      const S = getSong();

      const grad = ctx.createRadialGradient(w / 2, 0, 10, w / 2, h / 2, w / 2);
      grad.addColorStop(0, "#101d36");
      grad.addColorStop(1, "#070b14");
      ctx.fillStyle = grad;
      ctx.fillRect(0, 0, w, h);

      ctx.fillStyle = "#02b4f5";
      ctx.font = 'bold 20px "LINESeedTW", "LINE Seed TW", "LINE Seed JP", -apple-system, BlinkMacSystemFont, sans-serif';
      ctx.textAlign = "left";
      ctx.fillText(S ? `Ado〈${S.ja}〉` : T("Ado 應援指南"), 24, 38);

      ctx.fillStyle = "#64748b";
      ctx.font = '15px "LINESeedTW", "LINE Seed TW", "LINE Seed JP", sans-serif';
      ctx.textAlign = "right";
      ctx.fillText(playing ? T("正在播放 ⏸") : T("已暫停 ▶"), w - 24, 38);

      ctx.strokeStyle = "rgba(255, 255, 255, 0.08)";
      ctx.lineWidth = 1;
      ctx.beginPath();
      ctx.moveTo(24, 52);
      ctx.lineTo(w - 24, 52);
      ctx.stroke();

      let curY = 96;
      if (gapInfo) {
        const col = gapInfo.color || "#02b4f5";
        ctx.fillStyle = col;
        ctx.font = 'bold 18px "LINESeedTW", "LINE Seed TW", "LINE Seed JP", -apple-system, BlinkMacSystemFont, sans-serif';
        ctx.textAlign = "left";
        ctx.fillText(gapInfo.label, 24, curY);
        ctx.fillStyle = "#ffffff";
        ctx.font = 'bold 34px "LINESeedTW", "LINE Seed TW", "LINE Seed JP", -apple-system, BlinkMacSystemFont, sans-serif';
        ctx.fillText(`♪ ${gapInfo.sec}`, 24, curY + 42);
        const bx = 110, by = curY + 22, bw = w - 134;
        if (gapInfo.short) {
          const cw = 36, ch = 18, cg = 10;
          for (let j = 0; j < 4; j++) {
            ctx.fillStyle = j < gapInfo.lit ? col : "rgba(255,255,255,.16)";
            ctx.fillRect(bx + j * (cw + cg), by, cw, ch);
          }
        } else {
          ctx.fillStyle = "rgba(255,255,255,.16)";
          ctx.fillRect(bx, by + 4, bw, 10);
          ctx.fillStyle = col;
          ctx.fillRect(bx, by + 4, Math.max(4, bw * gapInfo.prog), 10);
        }
      } else {
        if (l && l.acts && l.acts.length) {
          const act = mainAct(l.acts);
          const badgeText = l.call ? `【${l.call}】` : `【${ACT[act]?.name || act}】`;
          ctx.fillStyle = act === "wave" ? "#ffd84a" : (act === "call" ? "#ff7ab8" : "#2dc7ff");
          ctx.font = 'bold 16px "LINESeedTW", "LINE Seed TW", "LINE Seed JP", -apple-system, BlinkMacSystemFont, sans-serif';
          ctx.textAlign = "left";
          ctx.fillText(badgeText, 24, curY);
          curY += 34;
        } else {
          curY += 10;
        }

        ctx.fillStyle = "#ffffff";
        ctx.font = 'bold 26px "LINESeedTW", "LINE Seed TW", "LINE Seed JP", -apple-system, BlinkMacSystemFont, sans-serif';
        ctx.textAlign = "left";
        const curJp = l ? stripFurigana(l.ja || l.zh || "") : (S ? `〈${S.ja}〉` : T("等待播放…"));
        ctx.fillText(curJp, 24, curY, w - 48);

        if (l && l.ja && l.zh) {
          ctx.fillStyle = "#94a3b8";
          ctx.font = '17px "LINESeedTW", "LINE Seed TW", "LINE Seed JP", -apple-system, BlinkMacSystemFont, sans-serif';
          ctx.fillText(l.zh, 24, curY + 34, w - 48);
        }
      }

      if (nextL && (nextL.ja || nextL.zh)) {
        ctx.strokeStyle = "rgba(255, 255, 255, 0.06)";
        ctx.beginPath();
        ctx.moveTo(24, h - 54);
        ctx.lineTo(w - 24, h - 54);
        ctx.stroke();

        ctx.fillStyle = "#475569";
        ctx.font = 'bold 13px "LINESeedTW", "LINE Seed TW", "LINE Seed JP", -apple-system, BlinkMacSystemFont, sans-serif';
        ctx.fillText(T("下一句"), 24, h - 24);

        ctx.fillStyle = "#64748b";
        ctx.font = '14px "LINESeedTW", "LINE Seed TW", "LINE Seed JP", -apple-system, BlinkMacSystemFont, sans-serif';
        ctx.fillText(stripFurigana(nextL.ja || nextL.zh), 74, h - 24, w - 100);
      }
    }

    // 沒有 Document PiP 的瀏覽器改用畫布影片：開歌曲時先把影片準備好，按下按鈕才能立刻進子母畫面
    function prepCanvasPip() {
      if (canvasPip || !document.pictureInPictureEnabled) return;
      const canvas = document.createElement("canvas");
      if (typeof canvas.captureStream !== "function") return;
      canvas.width = 640;
      canvas.height = 360;
      const ctx = canvas.getContext("2d");
      const video = document.createElement("video");
      video.muted = true;
      video.playsInline = true;
      video.setAttribute("aria-hidden", "true");
      video.style.cssText = "position:fixed;left:0;bottom:0;width:1px;height:1px;opacity:0;pointer-events:none";
      const stream = canvas.captureStream(25);
      video.srcObject = stream;
      document.body.appendChild(video);
      canvasPip = { canvas, ctx, video, stream };
      video.addEventListener("leavepictureinpicture", () => {
        updateButtonStates(false);
        stopCanvasPip();
      });
      renderCanvasPip(false, null, null);
      video.play().catch(() => {});
    }

    async function openCanvasPip() {
      if (document.pictureInPictureElement) {
        await document.exitPictureInPicture().catch(() => {});
        updateButtonStates(false);
        stopCanvasPip();
        return;
      }

      if (!document.pictureInPictureEnabled) {
        toast(T("您的瀏覽器不支援子母畫面 (Picture-in-Picture) 功能"));
        return;
      }

      prepCanvasPip();
      if (!canvasPip) {
        toast(T("您的瀏覽器不支援子母畫面 (Picture-in-Picture) 功能"));
        return;
      }
      lastPipLine = -2;
      lastPipGap = -2;
      lastCanvasGapSig = "";
      const LINES = getLines();
      const curLine = getCurLine();
      const nextIdx = curLine >= 0 ? curLine + 1 : nextIdxAt(now());
      renderCanvasPip(isPlaying(), curLine >= 0 ? LINES[curLine] : null, nextIdx < LINES.length ? LINES[nextIdx] : null, null);

      // 先送出 PiP 請求再做其他 await，不然點擊的授權會在等待中失效
      try {
        const req = canvasPip.video.requestPictureInPicture();
        canvasPip.video.play().catch(() => {});
        await req;
        updateButtonStates(true);
      } catch (err) {
        console.warn("Canvas PiP request failed:", err);
        toast(T("無法開啟歌詞小窗，請再按一次"));
      }
    }

    async function openDocPip() {
      if (pipWin && !pipWin.closed) {
        pipWin.close();
        pipWin = null;
        pipEls = null;
        updateButtonStates(false);
        return;
      }

      try {
        pipWin = await window.documentPictureInPicture.requestWindow({
          width: 450,
          height: 225
        });
      } catch (err) {
        pipWin = null;
        pipEls = null;
        // requestWindow 失敗通常已用掉這次點擊的授權，授權還在才試備援，不然備援一定被擋
        if (navigator.userActivation && navigator.userActivation.isActive) {
          console.warn("documentPictureInPicture failed, falling back to Canvas PiP:", err);
          return openCanvasPip();
        }
        // 這台瀏覽器的新式小窗不能用：之後改走畫布備援，先把影片準備好讓下一次點擊直接成功
        console.warn("documentPictureInPicture failed:", err);
        docPipFailed = true;
        prepCanvasPip();
        toast(document.pictureInPictureEnabled ? T("無法開啟歌詞小窗，請再按一次") : T("您的瀏覽器不支援子母畫面 (Picture-in-Picture) 功能"));
        return;
      }

      updateButtonStates(true);
      lastPipLine = -2;
      lastPipGap = -2;
      lastCanvasGapSig = "";
      lastPipPlayState = null;
      lastPipSongNo = -1;
      lastPipLines = null;
      lastPipPct = -1;

      pipWin.addEventListener("pagehide", () => {
        pipWin = null;
        pipEls = null;
        updateButtonStates(false);
      });

      const doc = pipWin.document;
      const S = getSong();
      doc.documentElement.lang = document.documentElement.lang || "zh-Hant-TW";
      doc.title = `${T("歌詞小窗")}｜${S ? S.ja : T("Ado 應援指南")}`;

      copyStylesToPip(doc);
      copySvgIconsToPip(doc);

      const mainEl = doc.createElement("main");
      mainEl.className = "document-pip song-page";
      mainEl.innerHTML = `
        <div class="pip-progress" role="progressbar" aria-label="${esc(T("播放進度"))}" aria-valuemin="0" aria-valuemax="100" aria-valuenow="0">
          <span class="pip-progress-fill"></span>
        </div>
        <header class="pip-controls" aria-label="${esc(T("字幕窗控制"))}">
          <button type="button" class="pip-action pip-return" title="${esc(T("返回主頁"))}" aria-label="${esc(T("返回主頁"))}">
            <svg viewBox="0 0 24 24"><path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6"/><polyline points="15 3 21 3 21 9"/><line x1="10" y1="14" x2="21" y2="3"/></svg>
          </button>
          <div class="pip-track-controls" role="group" aria-label="${esc(T("切換歌曲"))}">
            <button type="button" class="pip-action pip-prev" title="${esc(T("上一首"))}" aria-label="${esc(T("上一首"))}">
              <svg viewBox="0 0 24 24"><path d="M14 6l-6 6 6 6"/></svg>
            </button>
            <div class="pip-song-label" aria-live="polite">
              <span class="pip-song-number"></span>
              <span class="pip-title"></span>
            </div>
            <button type="button" class="pip-action pip-next" title="${esc(T("下一首"))}" aria-label="${esc(T("下一首"))}">
              <svg viewBox="0 0 24 24"><path d="M10 6l6 6-6 6"/></svg>
            </button>
          </div>
          <button type="button" class="pip-action pip-play" title="${esc(T("播放"))}" aria-label="${esc(T("播放主頁影片"))}">
            <svg class="icon-play" viewBox="0 0 24 24"><polygon points="5 3 19 12 5 21 5 3"/></svg>
            <svg class="icon-pause" viewBox="0 0 24 24" style="display:none"><rect x="6" y="4" width="4" height="16"/><rect x="14" y="4" width="4" height="16"/></svg>
          </button>
        </header>
        <section class="pip-lyrics" aria-label="${esc(T("同步歌詞"))}">
          <div class="pip-line-group pip-current-group">
            <div class="pip-current-line"></div>
          </div>
          <div class="pip-line-group pip-next-group">
            <div class="pip-next-line"></div>
          </div>
        </section>
      `;
      doc.body.appendChild(mainEl);

      const playBtn = mainEl.querySelector(".pip-play");
      pipEls = {
        main: mainEl,
        progressBar: mainEl.querySelector(".pip-progress"),
        fill: mainEl.querySelector(".pip-progress-fill"),
        noEl: mainEl.querySelector(".pip-song-number"),
        titleEl: mainEl.querySelector(".pip-title"),
        playBtn,
        playSvg: playBtn.querySelector(".icon-play"),
        pauseSvg: playBtn.querySelector(".icon-pause"),
        curContainer: mainEl.querySelector(".pip-current-line"),
        nextContainer: mainEl.querySelector(".pip-next-line"),
        nextGroup: mainEl.querySelector(".pip-next-group"),
        curKs: []
      };
      syncState();

      mainEl.querySelector(".pip-return").addEventListener("click", () => {
        try { window.focus(); } catch (e) {}
      });
      mainEl.querySelector(".pip-prev").addEventListener("click", () => {
        const prev = document.getElementById("prevSong");
        if (prev && prev.getAttribute("href")) prev.click();
      });
      mainEl.querySelector(".pip-next").addEventListener("click", () => {
        const next = document.getElementById("nextSong");
        if (next && next.getAttribute("href")) next.click();
      });
      playBtn.addEventListener("click", () => {
        if (isPlaying()) pause(); else play();
      });

      update();
    }

    function toggle() {
      if (!getSong() || !isSongVisible()) return;
      if (hasDocPip()) openDocPip();
      else openCanvasPip();
    }

    function update() {
      if (!isPipActive) return;
      const S = getSong();
      const LINES = getLines();
      const lineEls = getLineEls();
      const curLine = getCurLine();
      const gapEls = getGapEls();
      const curGap = getCurGap();
      const opt = getOpt();

      // 換歌或歌詞檔晚到時，就算行號一樣也要重畫，不然會留著上一首的文字
      if (lastPipLines !== LINES || (S && lastPipSongNo !== S.no)) {
        lastPipLines = LINES;
        lastPipLine = -2;
      }
      const playing = isPlaying();
      const t = now();
      const d = dur();
      const progress = d > 0 ? Math.max(0, Math.min(1, t / d)) : 0;
      const l = curLine >= 0 ? LINES[curLine] : null;
      const nextIdx = curLine >= 0 ? curLine + 1 : nextIdxAt(t);

      if (pipWin && !pipWin.closed && pipEls) {
        const doc = pipWin.document;

        if (pipEls.fill) pipEls.fill.style.transform = `scaleX(${progress})`;
        const pct = Math.round(progress * 100);
        if (pipEls.progressBar && pct !== lastPipPct) {
          lastPipPct = pct;
          pipEls.progressBar.setAttribute("aria-valuenow", String(pct));
        }

        if (S && lastPipSongNo !== S.no) {
          lastPipSongNo = S.no;
          if (pipEls.noEl) pipEls.noEl.textContent = String(S.no).padStart(2, "0");
          if (pipEls.titleEl) pipEls.titleEl.textContent = S.ja;
          doc.title = `${T("歌詞小窗")}｜${S.ja}`;
        }

        if (lastPipPlayState !== playing) {
          lastPipPlayState = playing;
          if (pipEls.playBtn) {
            if (pipEls.playSvg) pipEls.playSvg.style.display = playing ? "none" : "";
            if (pipEls.pauseSvg) pipEls.pauseSvg.style.display = playing ? "" : "none";
            pipEls.playBtn.setAttribute("title", playing ? T("暫停") : T("播放"));
            pipEls.playBtn.setAttribute("aria-label", playing ? T("暫停主頁影片") : T("播放主頁影片"));
          }
        }

        const gapObj = curLine < 0 && curGap >= 0 ? gapEls[curGap] : null;
        if (lastPipLine !== curLine || lastPipGap !== (gapObj ? curGap : -1)) {
          lastPipLine = curLine;
          lastPipGap = gapObj ? curGap : -1;
          const { curContainer, nextContainer, nextGroup } = pipEls;
          pipEls.gap = null;

          if (curContainer) {
            if (curLine >= 0 && lineEls[curLine]) {
              const cloned = lineEls[curLine].cloneNode(true);
              cloned.querySelectorAll(".chorus-glyph-wave").forEach(el => el.remove());
              curContainer.replaceChildren(cloned);
              pipEls.curKs = [...cloned.querySelectorAll(".k")];
            } else if (gapObj) {
              const gapClone = gapObj.el.cloneNode(true);
              gapClone.removeAttribute("tabindex");
              gapClone.classList.add("now");
              curContainer.replaceChildren(gapClone);
              pipEls.curKs = [];
              pipEls.gap = {
                el: gapClone,
                sec: gapClone.querySelector("b"),
                fill: gapClone.querySelector(".gap-track i"),
                cells: [...gapClone.querySelectorAll(".gap-beats i")]
              };
            } else {
              curContainer.innerHTML = `<p class="pip-empty">${S ? T("〈{0}〉等待播放…", esc(S.ja)) : T("等待同步…")}</p>`;
              pipEls.curKs = [];
            }
          }

          if (nextContainer && nextGroup) {
            const upcomingIdx = curLine >= 0 ? curLine + 1 : (gapObj && gapObj.next >= 0 ? gapObj.next : nextIdx);
            if (upcomingIdx >= 0 && upcomingIdx < lineEls.length && lineEls[upcomingIdx]) {
              const nextClone = lineEls[upcomingIdx].cloneNode(true);
              nextClone.querySelectorAll(".chorus-glyph-wave").forEach(el => el.remove());
              nextContainer.replaceChildren(nextClone);
              nextGroup.hidden = false;
            } else {
              nextContainer.textContent = "";
              nextGroup.hidden = true;
            }
          }
        }

        if (gapObj && pipEls.gap) {
          const pGap = pipEls.gap;
          pGap.el.classList.toggle("charge", gapObj.el.classList.contains("charge"));
          if (pGap.sec && gapObj.secEl) pGap.sec.textContent = gapObj.secEl.textContent;
          if (pGap.fill && gapObj.fillEl) pGap.fill.style.transform = gapObj.fillEl.style.transform;
          if (pGap.cells.length && gapObj.cells.length === pGap.cells.length) {
            pGap.cells.forEach((c, j) => c.classList.toggle("on", gapObj.cells[j].classList.contains("on")));
          }
        }

        if (opt.karaoke && curLine >= 0 && lineEls[curLine]) {
          const curKs = pipEls.curKs;
          const origKs = lineEls[curLine]._ks || lineEls[curLine].querySelectorAll(".k");
          if (curKs && curKs.length && origKs && curKs.length === origKs.length) {
            for (let idx = 0; idx < curKs.length; idx++) {
              curKs[idx].classList.toggle("lit", origKs[idx].classList.contains("lit"));
            }
          }
        }
      }

      if (canvasPip && document.pictureInPictureElement === canvasPip.video) {
        const gapObj = curLine < 0 && curGap >= 0 ? gapEls[curGap] : null;
        let gapInfo = null, gapSig = "";
        if (gapObj) {
          const rem = Math.max(0, gapObj.end - t), P = beatLen(t), charge = rem <= P * 4;
          const beatRem = Math.min(4, Math.max(1, Math.ceil(rem / P)));
          const lit = charge ? Math.min(4, Math.max(1, 5 - beatRem)) : 0;
          const nl = gapObj.next >= 0 ? LINES[gapObj.next] : null;
          const act = nl && nl.acts.length ? gapActOf(nl) : "";
          const prog = Math.min(1, Math.max(0, 1 - rem / gapObj.dur));
          const secText = charge ? String(beatRem) : String(Math.max(1, Math.ceil(rem)));
          const actColors = { sing: "#02b4f5", clap: "#02b4f5", wave: "#ffd84a", jump: "#5fd68a", call: "#ff7aa8", gesture: "#bc9cff" };
          gapInfo = {
            sec: secText,
            short: gapObj.short || charge,
            lit,
            prog,
            color: actColors[act] || "#02b4f5",
            label: act && ACT[act] ? T("下一個 {0}", ACT[act].name) : T("準備開始")
          };
          gapSig = `${curGap}|${secText}|${charge ? 1 : 0}|${lit}|${gapInfo.short ? 1 : 0}|${gapInfo.short ? 0 : Math.round(prog * 20)}`;
        }
        if (lastPipLine !== curLine || lastCanvasGapSig !== gapSig || lastPipPlayState !== playing || (S && lastPipSongNo !== S.no)) {
          lastPipLine = curLine;
          lastCanvasGapSig = gapSig;
          lastPipPlayState = playing;
          if (S) lastPipSongNo = S.no;
          const upcomingIdx = curLine >= 0 ? curLine + 1 : (gapObj && gapObj.next >= 0 ? gapObj.next : nextIdx);
          renderCanvasPip(playing, l, upcomingIdx >= 0 && upcomingIdx < LINES.length ? LINES[upcomingIdx] : null, gapInfo);
        }
      }
    }

    function prepare() {
      if (!hasDocPip()) prepCanvasPip();
    }

    function close() {
      if (pipWin && !pipWin.closed) {
        try { pipWin.close(); } catch (e) {}
      }
      pipWin = null;
      pipEls = null;
      if (document.pictureInPictureElement) {
        document.exitPictureInPicture().catch(() => {});
      }
      stopCanvasPip();
      updateButtonStates(false);
    }

    if (toolPipBtn) toolPipBtn.addEventListener("click", toggle);
    if (toolPipMenuBtn) toolPipMenuBtn.addEventListener("click", toggle);

    return {
      toggle,
      update,
      syncState,
      prepare,
      close,
      isActive: () => isPipActive
    };
  }

  return {
    PIP_STYLES,
    stripFurigana,
    createPipController
  };
});
