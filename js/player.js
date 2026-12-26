// 影片播放器模組：影片規格純函式、niconico postMessage 嵌入封裝（與 YT.Player 同介面）、
// YouTube IFrame API 延遲載入器，以及合輯片段（start/end）區間鎖定與迷你控制列。
(function (root, factory) {
  if (typeof define === "function" && define.amd) {
    define([], factory);
  } else if (typeof module === "object" && module.exports) {
    module.exports = factory();
  } else {
    root.ADO_PLAYER = factory();
  }
})(typeof globalThis !== "undefined" ? globalThis : typeof self !== "undefined" ? self : this, function () {
  "use strict";

  const NICO_ORIGIN = "https://embed.nicovideo.jp";
  let nicoSeq = 0;

  // ── 純函式：影片規格（YouTube / niconico / Live 合輯片段） ──
  const specVid = spec => (spec && (spec.yt || spec.nico)) || "";
  const specKind = spec => (spec && !spec.yt && spec.nico ? "nico" : "yt");
  const playerKind = player => (player && player.kind === "nico" ? "nico" : "yt");

  function activeVideoSpec(s, src = "mv") {
    if (!s) return { yt: "", nico: "", start: 0, end: 0 };
    if (src === "live" && s.liveVideo) {
      const st = Number.isFinite(s.liveVideo.start) && s.liveVideo.start > 0 ? s.liveVideo.start : 0;
      const en = Number.isFinite(s.liveVideo.end) && s.liveVideo.end > st ? s.liveVideo.end : 0;
      return { yt: s.liveVideo.yt || "", nico: "", start: st, end: en };
    }
    return { yt: s.yt || "", nico: s.yt ? "" : s.nico || "", start: 0, end: 0 };
  }

  function isClipSpec(spec) {
    return Boolean(spec && spec.yt && spec.end > spec.start);
  }

  function activeVideoKey(spec) {
    return specVid(spec) ? `${specVid(spec)}:${spec.start}:${spec.end}` : "";
  }

  function activeVideoUrl(spec) {
    if (!specVid(spec)) return "";
    if (specKind(spec) === "nico") return `https://www.nicovideo.jp/watch/${spec.nico}`;
    return `https://www.youtube.com/watch?v=${spec.yt}${spec.start > 0 ? `&t=${Math.floor(spec.start)}s` : ""}`;
  }

  function buildLoadOpts(spec, relStart = 0) {
    const startSeconds = spec.start + Math.max(0, relStart);
    return spec.end > spec.start
      ? { videoId: spec.yt, startSeconds, endSeconds: spec.end }
      : { videoId: spec.yt, startSeconds };
  }

  // ── niconico 嵌入播放器：包成跟 YT.Player 一樣的方法（getCurrentTime、seekTo、playVideo…） ──
  // 只給 YouTube 沒有官方版的歌（songs.js 的 nico）。用 embed.nicovideo.jp 的 postMessage 介面（非官方文件，2026-12 實測）：
  // 時間單位是毫秒、約每 0.27 秒回報一次目前時間（中間用時鐘補）；playerStatus 1 待機、2 播放、3 暫停、4 播完；不能調速度
  function NicoPlayer(elId, { videoId, startSeconds = 0, autoplay = true, events = {} }) {
    const pid = String(++nicoSeq);
    // started：影片真的開始走了沒。還沒開始走之前送 seek 會被吃掉，所以先記在 pendSeek（毫秒），等播放中、回報的時間大於 0 才跳
    let frame = null, st = -1, cur = 0, curAt = 0, dur = 0, loaded = false, started = false;
    let pendSeek = null, seekT = null, seekAt = 0, pending = null, dead = false, readyFired = false;

    const send = (eventName, data) => {
      if (frame && frame.contentWindow) {
        frame.contentWindow.postMessage(
          Object.assign({ eventName, playerId: pid, sourceConnectorType: 1 }, data ? { data } : {}),
          NICO_ORIGIN
        );
      }
    };
    const doSeek = ms => {
      send("seek", { time: Math.round(ms) });
      cur = seekT = ms;
      curAt = seekAt = performance.now();
    };
    const setSt = v => {
      if (v === st) return;
      st = v;
      if (events.onStateChange) events.onStateChange({ data: v });
    };
    const mount = (id, from, play) => {
      const old = document.getElementById(elId), f = document.createElement("iframe");
      f.id = elId;
      f.title = "niconico";
      f.allow = "autoplay; fullscreen; encrypted-media";
      f.allowFullscreen = true;
      f.src = `${NICO_ORIGIN}/watch/${encodeURIComponent(id)}?jsapi=1&playerId=${pid}`;
      if (old) old.replaceWith(f);
      frame = f;
      loaded = false;
      started = false;
      pendSeek = from > 0 ? from * 1000 : null;
      cur = Math.max(0, from) * 1000;
      curAt = performance.now();
      dur = 0;
      st = -1;
      pending = { play };
    };
    const onMsg = e => {
      if (dead || e.origin !== NICO_ORIGIN || !frame || e.source !== frame.contentWindow) return;
      const d = e.data || {};
      if (d.playerId && d.playerId !== pid) return;
      const x = d.data || {};
      if (d.eventName === "loadComplete") {
        loaded = true;
        if (x.videoInfo && x.videoInfo.lengthInSeconds) dur = x.videoInfo.lengthInSeconds * 1000;
        send("commentVisibilityChange", { commentVisibility: false }); // 彈幕會蓋住畫面，練歌時先關掉
        const pd = pending;
        pending = null;
        if (!readyFired) {
          readyFired = true;
          setSt(5);
          if (events.onReady) events.onReady({ target: api });
        } else {
          setSt(5);
        }
        if (pd && pd.play) send("play");
      } else if (d.eventName === "playerMetadataChange") {
        if (x.duration > 0) dur = x.duration;
        if (!started && st === 1 && x.currentTime > 0) {
          started = true;
          if (pendSeek != null) { doSeek(pendSeek); pendSeek = null; return; }
        }
        // 還沒跳到要的位置前，播放器回報的是舊時間：不要拿來蓋掉
        if (pendSeek != null || !Number.isFinite(x.currentTime)) return;
        if (seekT != null && performance.now() - seekAt < 1200 && Math.abs(x.currentTime - seekT) > 1500) return;
        seekT = null;
        cur = x.currentTime;
        curAt = performance.now();
      } else if (d.eventName === "playerStatusChange" || d.eventName === "statusChange") {
        const ps = x.playerStatus;
        if (d.eventName === "statusChange" && ps === 2 && x.seekStatus) setSt(3);
        else if (ps === 2) setSt(1);
        else if (ps === 3) setSt(2);
        else if (ps === 4) setSt(0);
      } else if (d.eventName === "error") {
        if (events.onError) events.onError({ data: x });
      }
    };
    addEventListener("message", onMsg);

    const api = {
      kind: "nico",
      // 兩次回報之間用時鐘補；最多補 0.4 秒（緩衝卡住時回報的時間不動，不要一直往前算）
      getCurrentTime: () => {
        const t = cur + (st === 1 ? Math.min(400, performance.now() - curAt) : 0);
        return Math.max(0, dur ? Math.min(dur, t) : t) / 1000;
      },
      getDuration: () => dur / 1000,
      getPlayerState: () => st,
      seekTo: sec => {
        const ms = Math.max(0, sec) * 1000;
        cur = ms;
        curAt = performance.now();
        if (started) doSeek(ms);
        else pendSeek = ms;
      },
      playVideo: () => { if (loaded) send("play"); else if (pending) pending.play = true; },
      pauseVideo: () => { if (loaded) send("pause"); else if (pending) pending.play = false; },
      mute: () => send("mute", { mute: true }),
      unMute: () => send("mute", { mute: false }),
      setPlaybackRate: () => {},
      loadVideoById: o => { const id = typeof o === "string" ? o : o.videoId; mount(id, (o && o.startSeconds) || 0, true); },
      cueVideoById: o => { const id = typeof o === "string" ? o : o.videoId; mount(id, (o && o.startSeconds) || 0, false); },
      destroy: () => {
        dead = true;
        removeEventListener("message", onMsg);
        if (frame) frame.remove();
        frame = null;
      }
    };
    mount(videoId, startSeconds, autoplay);
    return api;
  }

  // ── YouTube IFrame API 延遲載入器（處理 file://、離線／重新連線與失敗重試） ──
  function createYTLoader(deps) {
    const { T, videoMsg, onApiReady, onOnline, onOffline, hasNoVideoOnScreen, canRetry, scheduleReadyCheck } = deps;
    let ytScriptEl = null;

    if (location.protocol === "file:") {
      videoMsg(T("直接點開檔案時 YouTube 不允許嵌入播放。請改用資料夾裡的「開啟網站.command」，或放上 GitHub Pages 再看。"));
      return {
        loadYT: null,
        resetScript: () => {},
        hasScript: () => false
      };
    }

    const OFFLINE = T("離線中：影片要連上網路才能播，歌詞和應援重點照樣可以看。");
    const loadYT = () => {
      if ((window.YT && window.YT.Player) || ytScriptEl) return;
      const yts = document.createElement("script");
      ytScriptEl = yts;
      yts.src = "https://www.youtube.com/iframe_api";
      yts.onload = () => { if (ytScriptEl === yts) ytScriptEl = null; };
      yts.onerror = () => {
        if (ytScriptEl === yts) ytScriptEl = null;
        yts.remove();
        if (hasNoVideoOnScreen()) return;
        if (!navigator.onLine) videoMsg(OFFLINE);
        else if (canRetry()) scheduleReadyCheck();
        else videoMsg(T("無法載入 YouTube 播放器，請到 YouTube 觀看。"));
      };
      document.head.appendChild(yts);
    };

    window.onYouTubeIframeAPIReady = () => { onApiReady(); };
    if (!navigator.onLine) videoMsg(OFFLINE);
    addEventListener("online", () => { onOnline(loadYT); });
    addEventListener("offline", () => { onOffline(OFFLINE); });

    return {
      loadYT,
      resetScript: () => {
        if (ytScriptEl) { ytScriptEl.remove(); ytScriptEl = null; }
      },
      hasScript: () => Boolean(ytScriptEl)
    };
  }

  // ── 合輯片段（LIVE_VIDEOS start/end）區間鎖定與單曲迷你控制列 ──
  function createClipController(deps) {
    const { T, fmt, getSong, isSongVisible, isReady, getPlayer, getVid, getSpec, getDur, isPlaying, play, pause, seek, ended, toast } = deps;
    const clipBarEl = document.getElementById("clipBar");
    const clipPlayEl = document.getElementById("clipPlay");
    const clipReplayEl = document.getElementById("clipReplay");
    const clipRangeEl = document.getElementById("clipRange");
    const clipTimeEl = document.getElementById("clipTime");
    const clipIcoPlay = clipPlayEl ? clipPlayEl.querySelector(".ico-play") : null;
    const clipIcoPause = clipPlayEl ? clipPlayEl.querySelector(".ico-pause") : null;

    let clipEndedFlag = false;
    let clipGuardGraceUntil = 0;
    let clipGuardToastAt = 0;
    let clipDragging = false;
    let lastClipTimeText = "";
    let lastClipPlaying = null;

    function resetGuard(graceMs = 1200) {
      clipEndedFlag = false;
      clipGuardGraceUntil = performance.now() + graceMs;
    }

    function showClipGuardToast() {
      const nowMs = performance.now();
      if (nowMs - clipGuardToastAt < 4000) return;
      clipGuardToastAt = nowMs;
      toast(T("已鎖定在本曲片段內"));
    }

    function guard() {
      const player = getPlayer();
      const s = getSong();
      const vid = getVid();
      if (!isReady() || !player || !s || !isSongVisible() || !vid) return;
      const spec = getSpec();
      if (!isClipSpec(spec) || vid !== activeVideoKey(spec)) return;
      let st = -1, raw = 0;
      try {
        st = player.getPlayerState();
        raw = player.getCurrentTime() || 0;
      } catch (e) { return; }
      if (st !== 1) return;
      if (performance.now() < clipGuardGraceUntil) return;

      if (raw < spec.start - 0.8) {
        resetGuard(1000);
        try { player.seekTo(spec.start, true); } catch (e) {}
        showClipGuardToast();
      } else if (raw > spec.end + 2.5) {
        resetGuard(1000);
        try { player.seekTo(spec.start, true); } catch (e) {}
        showClipGuardToast();
      } else if (raw >= spec.end - 0.15) {
        if (!clipEndedFlag) {
          clipEndedFlag = true;
          try { player.pauseVideo(); } catch (e) {}
          ended();
        }
      } else if (clipEndedFlag && raw < spec.end - 1) {
        clipEndedFlag = false;
      }
    }

    function setClipRangeVisual(val, dur) {
      if (!clipRangeEl) return;
      const pct = dur > 0 ? Math.max(0, Math.min(100, (val / dur) * 100)) : 0;
      clipRangeEl.style.setProperty("--clip-pct", `${pct.toFixed(2)}%`);
    }

    function update(t, playing) {
      if (!clipBarEl) return;
      const spec = getSong() && isSongVisible() ? getSpec() : null;
      const show = isClipSpec(spec);
      if (clipBarEl.hidden !== !show) clipBarEl.hidden = !show;
      if (!show) return;

      const dur = Math.max(1, spec.end - spec.start);
      const clamped = Math.max(0, Math.min(dur, Number.isFinite(t) ? t : 0));
      if (playing !== lastClipPlaying) {
        lastClipPlaying = playing;
        if (clipIcoPlay) clipIcoPlay.hidden = playing;
        if (clipIcoPause) clipIcoPause.hidden = !playing;
        if (clipPlayEl) {
          const lbl = T(playing ? "暫停" : "播放");
          clipPlayEl.setAttribute("aria-label", lbl);
          clipPlayEl.title = lbl;
        }
      }
      if (clipRangeEl && !clipDragging) {
        const maxStr = String(dur);
        if (clipRangeEl.max !== maxStr) clipRangeEl.max = maxStr;
        clipRangeEl.value = clamped.toFixed(1);
        setClipRangeVisual(clamped, dur);
      }
      if (clipTimeEl && !clipDragging) {
        const txt = `${fmt(clamped)} / ${fmt(dur)}`;
        if (txt !== lastClipTimeText) {
          lastClipTimeText = txt;
          clipTimeEl.textContent = txt;
        }
      }
    }

    if (clipPlayEl) {
      clipPlayEl.addEventListener("click", () => {
        if (isPlaying()) pause();
        else play();
      });
    }
    if (clipReplayEl) {
      clipReplayEl.addEventListener("click", () => seek(0));
    }
    if (clipRangeEl) {
      const startDrag = () => { clipDragging = true; };
      const commitDrag = () => {
        if (!clipDragging) return;
        clipDragging = false;
        const v = parseFloat(clipRangeEl.value);
        if (Number.isFinite(v)) seek(v);
      };
      clipRangeEl.addEventListener("pointerdown", startDrag);
      clipRangeEl.addEventListener("touchstart", startDrag, { passive: true });
      clipRangeEl.addEventListener("input", () => {
        const dur = getDur();
        const v = Math.max(0, Math.min(dur, parseFloat(clipRangeEl.value) || 0));
        setClipRangeVisual(v, dur);
        if (clipTimeEl) {
          lastClipTimeText = `${fmt(v)} / ${fmt(dur)}`;
          clipTimeEl.textContent = lastClipTimeText;
        }
      });
      clipRangeEl.addEventListener("change", () => {
        clipDragging = false;
        const v = parseFloat(clipRangeEl.value);
        if (Number.isFinite(v)) seek(v);
      });
      clipRangeEl.addEventListener("pointerup", commitDrag);
      clipRangeEl.addEventListener("pointercancel", () => { clipDragging = false; });
    }

    return {
      resetGuard,
      guard,
      update,
      isEnded: () => clipEndedFlag,
      setEnded: v => { clipEndedFlag = Boolean(v); }
    };
  }

  return {
    specVid,
    specKind,
    playerKind,
    activeVideoSpec,
    isClipSpec,
    activeVideoKey,
    activeVideoUrl,
    buildLoadOpts,
    NicoPlayer,
    createYTLoader,
    createClipController
  };
});
