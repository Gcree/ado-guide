// 手機頂欄的漢堡選單：右上角那顆（#barNavBtn）打開滿版的站內導覽（#barNav，電腦版就是頂欄上那排連結）。
// 打開時頁面不能捲；用鍵盤打開時焦點移到目前這頁的連結；點連結、再按一次、按 Esc 或把視窗拉寬到電腦版就關。
// 主站跟著 app.js 打包；新手須知、巡演、沉浸導覽頁沒有主站腳本，建置時壓縮後內嵌（scripts/build.mjs 的 navInline）
(function () {
  var btn = document.getElementById("barNavBtn"), nav = document.getElementById("barNav");
  if (!btn || !nav) return;
  var root = document.documentElement;
  function isOpen() { return root.classList.contains("nav-open"); }
  function set(open, kbd) {
    root.classList.toggle("nav-open", open);
    btn.setAttribute("aria-expanded", String(open));
    if (open && kbd) {
      var cur = nav.querySelector('[aria-current="page"]') || nav.querySelector("a");
      if (cur) cur.focus({ preventScroll: true });
    }
  }
  // 用鍵盤打開（click 的 detail 是 0）才把焦點移進清單，手指點開不要出現焦點框
  btn.addEventListener("click", function (e) { set(!isOpen(), e.detail === 0); });
  nav.addEventListener("click", function (e) { if (e.target.closest("a")) set(false); });
  document.addEventListener("keydown", function (e) {
    if (e.key === "Escape" && isOpen()) { set(false); btn.focus(); }
  });
  var wide = matchMedia("(min-width: 761px)");
  var onWide = function () { if (wide.matches && isOpen()) set(false); };
  if (wide.addEventListener) wide.addEventListener("change", onWide); else if (wide.addListener) wide.addListener(onWide);
  // 從上一頁返回（bfcache）時不要停在打開的狀態
  addEventListener("pageshow", function () { if (isOpen()) set(false); });

  // 預載 3D 場館頁資源（venue.css、venue-app.js、assets/venue3d.js）：滑過場館連結或停在場館列表頁閒置時才觸發，尊重省流量模式
  var pre = root.dataset.venuePre;
  if (pre) {
    var prefetched = false;
    var prefetchVenue = function () {
      if (prefetched) return;
      var conn = navigator.connection;
      if (conn && (conn.saveData || /(^|-)2g$/.test(conn.effectiveType || ""))) return;
      prefetched = true;
      var up = root.dataset.root || "";
      pre.split(",").forEach(function (rel) {
        if (!rel) return;
        var l = document.createElement("link");
        l.rel = "prefetch";
        l.href = new URL(up + rel, document.baseURI).href;
        if (/\.js(\?|$)/.test(rel)) l.as = "script";
        else if (/\.css(\?|$)/.test(rel)) l.as = "style";
        document.head.appendChild(l);
      });
    };
    var onHint = function (e) {
      var a = e.target && e.target.closest && e.target.closest('a[href*="venue/"]');
      if (a) prefetchVenue();
    };
    document.addEventListener("pointerenter", onHint, true);
    document.addEventListener("touchstart", onHint, { capture: true, passive: true });
    if (/\/venue\/$/.test(location.pathname)) {
      var idle = window.requestIdleCallback || function (fn) { setTimeout(fn, 600); };
      idle(prefetchVenue);
    }
  }

  // ── 跨頁換頁動畫（pageswap；pagereveal 已在 <head> 內嵌腳本註冊，確保首幀前即時生效）──
  var reduceMq = matchMedia("(prefers-reduced-motion: reduce)");
  var vtApi = window.__adoVt;
  var lastLink = null, clickPt = null;
  document.addEventListener("click", function (e) {
    var a = e.target && e.target.closest && e.target.closest("a[href]");
    if (!a) return;
    lastLink = a;
    if (e.clientX || e.clientY) clickPt = [Math.round((e.clientX / Math.max(1, innerWidth)) * 100), Math.round((e.clientY / Math.max(1, innerHeight)) * 100)];
  }, true);

  if (vtApi) {
    addEventListener("pageswap", function (e) {
      if (!e.viewTransition || reduceMq.matches) return;
      var act = e.activation;
      if (!act || !act.entry || !act.from) return;
      var from = vtApi.classify(act.from.url), to = vtApi.classify(act.entry.url);
      var vt = vtApi.kind(from, to);
      root.dataset.vt = vt;
      if (vt === "to-stage" && clickPt) {
        root.style.setProperty("--vt-x", clickPt[0] + "%");
        root.style.setProperty("--vt-y", clickPt[1] + "%");
        try { sessionStorage.setItem("ado-vt-pt", clickPt.join(",")); } catch (err) {}
      }
      var morphEl = null;
      if (to.kind === "song" && from.kind !== "song" && lastLink) {
        var cand = lastLink.querySelector(".thumb, img") || (lastLink.closest(".song, .card, .paper, li") && lastLink.closest(".song, .card, .paper, li").querySelector(".thumb, img"));
        if (vtApi.inView(cand)) { cand.style.viewTransitionName = "song-hero"; morphEl = cand; }
      } else if (to.kind === "venue3d" && lastLink) {
        var map = lastLink.querySelector(".venue-map") || (lastLink.closest(".pass-card") && lastLink.closest(".pass-card").querySelector(".venue-map")) || document.querySelector(".vh-plane.is-on .venue-map");
        if (vtApi.inView(map)) { map.style.viewTransitionName = "venue-map"; morphEl = map; }
      }
      var doneSwap = function () {
        if (morphEl) morphEl.style.viewTransitionName = "";
        delete root.dataset.vt;
        root.style.removeProperty("--vt-x");
        root.style.removeProperty("--vt-y");
      };
      if (e.viewTransition.ready) e.viewTransition.ready.catch(function () {});
      if (e.viewTransition.finished) e.viewTransition.finished.then(doneSwap, doneSwap);
    });
  }

  // 首屏交錯彈簧浮現（獨立頁：場館列表、攻略、巡演；返回上一頁時由 MICRO.enter 自動略過）
  if (window.ADO_MICRO && window.ADO_MICRO.enter) {
    var kickEnter = function () {
      var els = document.querySelectorAll(".venue-card, .home-links-grid > li, .guide-hero-copy, .tour-hero-copy, .vh-item");
      if (els.length) window.ADO_MICRO.enter(els);
    };
    if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", kickEnter, { once: true });
    else requestAnimationFrame(kickEnter);
  }
})();
