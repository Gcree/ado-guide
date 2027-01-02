// 底部試聽條（PREVIEWING）：歌單上的試聽鍵（.pv-btn，樣子由 shared/render.js 的 previewBtn 產生）一按，
// 畫面底部浮出一條細長條：左邊 PREVIEWING＋歌名、中間一張轉動的 CD（盤面是 MV 截圖）、右邊計時＋停止，播 15 秒自動淡出。
//   - 音源是 Apple Music 的 30 秒試聽（apple-previews.js，scripts/apple-previews.mjs 產生）；只有 Apple 有試聽的歌才有試聽鍵。
//     YouTube 播放器依條款不能藏起來只出聲，所以這裡不用 YouTube
//   - 同時只播一首；按別首就換，再按同一首就停
//   - 換到站內別頁時接著播：離開前把歌和秒數記在 sessionStorage，新頁載入後從那一秒繼續（中間會斷一下）；
//     進練歌頁（/song/）不接，瀏覽器擋自動播放（iPhone Safari）時停在原處，點試聽條繼續
//   - 首頁／歌曲練習頁跟著 app.js 一起打包；巡演頁、新手須知頁由 scripts/build.mjs 壓縮後內嵌
(function () {
  "use strict";
  if (typeof window === "undefined" || window.ADO_PREVIEW) return;
  const doc = document, html = doc.documentElement;
  const LEN = 15, FADE = 1.2;
  const lang = html.dataset.lang || ((html.lang || "").startsWith("ja") ? "ja" : (html.lang || "").startsWith("en") ? "en" : "zh");
  const COPY = {
    zh: { region: "歌曲試聽", sub: "試聽中", stop: "停止試聽", open: "練這首", am: "在 Apple Music 聽完整版", err: "這首暫時無法試聽", offline: "離線中，試聽要連上網路", blocked: "瀏覽器擋住了播放，再按一次試聽鍵", resume: "點這條繼續試聽" },
    en: { region: "Song preview", sub: "", stop: "Stop preview", open: "Practice", am: "Listen on Apple Music", err: "Preview unavailable", offline: "Offline: previews need a connection", blocked: "Playback was blocked. Tap preview again.", resume: "Tap here to keep listening" },
    ja: { region: "試聴", sub: "試聴中", stop: "試聴を停止", open: "練習する", am: "Apple Music でフルを聴く", err: "いまは試聴できません", offline: "オフライン：試聴にはネット接続が必要です", blocked: "再生がブロックされました。もう一度押してください", resume: "タップして続きを再生" }
  };
  const C = COPY[lang] || COPY.zh;

  let bar = null, els = {}, audio = null;
  let cur = null, lastBtn = null;
  let raf = 0, hideT = 0, msgT = 0, placeTick = 0;
  let seekTo = 0;            // 換頁接著播：音檔還沒載好前先記著要跳到哪一秒
  const KEY = "ado-pv";

  const pad = n => String(Math.max(0, Math.floor(n))).padStart(2, "0");
  const clock = s => `${pad(s / 60)}:${pad(s % 60)}`;
  const isOn = () => !!(bar && bar.classList.contains("is-on"));

  function build() {
    if (bar) return;
    bar = doc.createElement("section");
    bar.className = "pv-bar";
    bar.id = "pvBar";
    bar.setAttribute("aria-label", C.region);
    bar.inert = true;
    bar.innerHTML =
      `<div class="pv-text">` +
        `<p class="pv-eyebrow"><b>PREVIEWING</b>${C.sub ? `<span class="pv-sub">${C.sub}</span>` : ""}</p>` +
        `<p class="pv-msg" role="status"></p>` +
        `<a class="pv-title" lang="ja" href=""></a>` +
      `</div>` +
      `<span class="pv-cd" aria-hidden="true"><span class="pv-cd-disc"><img class="pv-cd-img" alt="" decoding="async"></span></span>` +
      `<div class="pv-right">` +
        `<a class="pv-am" href="" target="_blank" rel="noopener" aria-label="${C.am}" title="${C.am}"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M9 18V6l11-2v12"/><circle cx="6.5" cy="18" r="2.5"/><circle cx="17.5" cy="16" r="2.5"/></svg><span>Apple Music</span></a>` +
        `<span class="pv-time"><span class="pv-cur">00:00</span><span aria-hidden="true"> / </span><span class="pv-len">${clock(LEN)}</span></span>` +
        `<button type="button" class="pv-stop" aria-label="${C.stop}" title="${C.stop}"><svg viewBox="0 0 24 24" aria-hidden="true"><rect x="7" y="7" width="10" height="10" rx="1.8"/></svg></button>` +
      `</div>` +
      `<span class="pv-prog" aria-hidden="true"><i></i></span>`;
    doc.body.appendChild(bar);
    ["title", "msg", "cur", "stop", "prog", "am"].forEach(k => { els[k] = bar.querySelector(`.pv-${k}`); });
    els.prog = els.prog.firstChild;
    els.img = bar.querySelector(".pv-cd-img");
    els.stop.addEventListener("click", () => stop());
    // 點歌名去練這首：首頁上交給 app.js 換頁（它看 a[data-id]），其他頁就是一般連結
    els.title.addEventListener("click", () => stop());
    els.am.addEventListener("click", () => stop());
    bar.addEventListener("keydown", e => { if (e.key === "Escape") { e.stopPropagation(); stop(); } });
    // 換頁後瀏覽器不讓自動出聲：點試聽條（停止鍵、連結以外的地方）就從原處繼續
    bar.addEventListener("click", e => {
      if (!bar.classList.contains("is-blocked") || e.target.closest("a, button")) return;
      bar.classList.remove("is-blocked");
      msg("");
      const p = audio.play();
      if (p && p.catch) p.catch(() => {});
    });

    audio = new Audio();
    audio.preload = "none";
    audio.addEventListener("playing", () => { if (cur) { bar.classList.add("is-playing"); bar.classList.remove("is-blocked"); msg(""); } });
    audio.addEventListener("loadedmetadata", () => { if (seekTo) { try { audio.currentTime = seekTo; } catch (e) {} seekTo = 0; } });
    audio.addEventListener("pause", () => bar.classList.remove("is-playing"));
    audio.addEventListener("waiting", () => bar.classList.remove("is-playing"));
    audio.addEventListener("ended", () => finish());
    audio.addEventListener("error", () => { if (cur && audio.getAttribute("src")) { bar.classList.remove("is-playing"); msg(navigator.onLine ? C.err : C.offline, true); } });
  }

  function msg(text, sticky) {
    clearTimeout(msgT);
    if (!els.msg) return;
    els.msg.textContent = text || "";
    bar.classList.toggle("has-msg", !!text);
    if (text && !sticky) msgT = setTimeout(() => msg(""), 6000);
  }

  function setPressed() {
    doc.querySelectorAll(".pv-btn").forEach(b => {
      const on = !!cur && b.dataset.pv === cur.id;
      b.setAttribute("aria-pressed", String(on));
      b.classList.toggle("is-on", on);
    });
  }

  // 底部有浮動導覽（巡演頁手機版 #tourLocal、歌曲頁 #dock）時墊在它上面
  function place() {
    placeTick = 0;
    if (!bar) return;
    let lift = 0;
    const vh = innerHeight;
    doc.querySelectorAll("#tourLocal, #dock, [data-pv-avoid]").forEach(el => {
      const cs = getComputedStyle(el);
      if (cs.position !== "fixed" && cs.position !== "sticky") return;
      if (cs.display === "none" || cs.visibility === "hidden" || +cs.opacity < 0.05) return;
      const r = el.getBoundingClientRect();
      if (!r.height || r.top >= vh - 1 || r.top < vh * 0.5) return;
      lift = Math.max(lift, vh - r.top);
    });
    bar.style.setProperty("--pv-lift", `${Math.round(lift)}px`);
  }
  const queuePlace = () => { if (!placeTick && isOn()) placeTick = requestAnimationFrame(place); };
  addEventListener("scroll", queuePlace, { passive: true });
  addEventListener("resize", queuePlace);
  // 底部導覽滑進來或收起的動畫結束後再量一次：裝置慢時它會比試聽條晚到，只靠 show() 裡的定時重量會疊在一起
  doc.addEventListener("transitionend", e => {
    if (e.target.matches && e.target.matches("#tourLocal, #dock, [data-pv-avoid]")) queuePlace();
  });

  function show() {
    clearTimeout(hideT);
    bar.inert = false;
    bar.removeAttribute("aria-hidden");
    place();
    void bar.offsetWidth;
    bar.classList.add("is-on");
    setTimeout(place, 420);
  }

  function hide() {
    if (!bar) return;
    // 焦點在試聽條裡（按了停止）：還給當初按的試聽鍵
    if (bar.contains(doc.activeElement)) {
      if (lastBtn && lastBtn.isConnected) lastBtn.focus({ preventScroll: true });
      else doc.activeElement.blur();
    }
    bar.classList.remove("is-on", "is-playing");
    clearTimeout(hideT);
    hideT = setTimeout(() => { if (!isOn()) { bar.inert = true; bar.setAttribute("aria-hidden", "true"); } }, 420);
  }

  function progress(t) {
    const v = Math.min(LEN, Math.max(0, t));
    els.cur.textContent = clock(v);
    els.prog.style.transform = `scaleX(${(v / LEN).toFixed(4)})`;
  }

  // 計時跟著音檔走；最後 1.2 秒把音量收掉（iPhone 不能調音量，就直接停）
  function tick() {
    raf = 0;
    if (!cur) return;
    const t = seekTo || audio.currentTime || 0;
    progress(t);
    const left = LEN - t;
    if (left <= 0.03) { finish(); return; }
    try { audio.volume = left < FADE ? Math.max(0, left / FADE) : 1; } catch (e) {}
    raf = requestAnimationFrame(tick);
  }

  function play(d, btn, from = 0) {
    if (!from && cur && cur.id === d.id && isOn()) { stop(); return; }
    build();
    cur = d;
    lastBtn = btn || null;
    els.title.textContent = d.t;
    els.title.setAttribute("href", d.href);
    els.title.title = `${C.open}：${d.t}`;
    if (d.songId) els.title.dataset.id = d.songId; else delete els.title.dataset.id;
    els.am.setAttribute("href", d.am);
    if (d.img) els.img.src = d.img; else els.img.removeAttribute("src");
    bar.style.setProperty("--pv-c", d.c || "");
    bar.classList.remove("is-playing", "is-blocked");
    seekTo = from;
    progress(from);
    msg(navigator.onLine ? "" : C.offline, true);
    show();
    setPressed();
    // 在點擊當下換音檔、開始播，手機（iPhone）才會出聲
    try { audio.pause(); } catch (e) {}
    audio.src = d.src;
    audio.volume = 1;
    const p = audio.play();
    if (p && p.catch) p.catch(err => {
      if (cur !== d || !err || err.name !== "NotAllowedError") return;
      if (from) { bar.classList.add("is-blocked"); msg(C.resume, true); }
      else msg(C.blocked, true);
    });
    cancelAnimationFrame(raf);
    raf = requestAnimationFrame(tick);
    try { window.dispatchEvent(new CustomEvent("ado-preview", { detail: { id: d.id, c: d.c || "" } })); } catch (e) {}
  }

  function stop() {
    cancelAnimationFrame(raf);
    raf = 0;
    const had = !!cur;
    cur = null;
    seekTo = 0;
    if (bar) bar.classList.remove("is-blocked");
    if (audio) {
      try { audio.pause(); } catch (e) {}
      audio.removeAttribute("src");
      try { audio.load(); } catch (e) {}
    }
    setPressed();
    if (had || isOn()) hide();
    if (had) { try { window.dispatchEvent(new CustomEvent("ado-preview", { detail: { id: null, c: "" } })); } catch (e) {} }
  }

  // 播完：計時停在 00:15，試聽條往下淡出
  function finish() {
    if (!cur) return;
    progress(LEN);
    stop();
  }

  function fromBtn(b) {
    const li = b.closest("li");
    const link = li && li.querySelector("a[href][data-id]");
    return {
      id: b.dataset.pv,
      songId: link ? link.dataset.id : b.dataset.pv,
      src: b.dataset.pvSrc,
      am: b.dataset.pvAm || "",
      img: b.dataset.pvImg || "",
      t: b.dataset.pvT || "",
      href: link ? link.getAttribute("href") : `song/${b.dataset.pv}/`,
      c: getComputedStyle(b).getPropertyValue("--glow").trim()
    };
  }

  doc.addEventListener("click", e => {
    const b = e.target.closest && e.target.closest(".pv-btn");
    if (!b || !b.dataset.pvSrc) return;
    e.preventDefault();
    play(fromBtn(b), b);
  });
  // 離開這頁：還在試聽就記下歌和秒數，新頁面載入後接著播；然後停掉（從上一頁快取回來時也會再接）
  addEventListener("pagehide", () => {
    if (cur && isOn()) {
      const t = seekTo || (audio && audio.currentTime) || 0;
      if (t < LEN - 1) {
        try { sessionStorage.setItem(KEY, JSON.stringify({ d: cur, t, at: Date.now() })); } catch (e) {}
      }
    }
    stop();
  });

  function resume() {
    let st = null;
    try { st = JSON.parse(sessionStorage.getItem(KEY) || "null"); sessionStorage.removeItem(KEY); } catch (e) {}
    if (!st || !st.d || !st.d.src || !(Date.now() - st.at < 10000)) return;
    if (/\/song\//.test(location.pathname)) return;   // 練歌頁會播歌本身，不接試聽
    play(st.d, null, Math.max(0.01, +st.t || 0));
  }
  addEventListener("pageshow", e => { if (e.persisted) resume(); });
  if (doc.body) resume(); else doc.addEventListener("DOMContentLoaded", resume, { once: true });

  window.ADO_PREVIEW = {
    LEN,
    play: (d, btn) => play(d, btn),
    stop: () => { if (cur || isOn()) stop(); },
    sync: setPressed,
    get current() { return cur ? cur.id : null; }
  };
})();
