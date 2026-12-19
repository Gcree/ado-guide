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

// ── 換語系不換頁的感覺：三種語言各有自己的網址（搜尋引擎分得開），切換時還是會換到另一頁，但做到看起來像沒換：
// 1. 預先載好：一打開設定選單、或滑過／按到語言連結，就請瀏覽器在背景把另一語言的這一頁整頁載好（Speculation Rules
//    prerender，Chrome／Edge），按下去瞬間接上；不支援的瀏覽器退回 prefetch，只先抓 HTML
// 2. 接著看：按語言連結時把「捲到哪」（畫面上那一塊是頁面結構裡的第幾個元素）和 app.js 給的狀態（這首歌播到哪、MV／Live、
//    有沒有在播、歌單的篩選）寫進 localStorage，新語言的頁面一顯示就還原。轉場本來就有（<head> 的 pagereveal：同一種頁是交叉淡化）
// 省流量模式、2G 不預先載；不跟著版面一起換的獨立頁（沒有語言連結）什麼都不做
(function () {
  var KEY = "ado-lang-handoff", MAX_AGE = 20000;
  var root = document.documentElement;
  var langLinks = function () {
    return Array.prototype.filter.call(document.querySelectorAll("a[hreflang][href]"), function (a) {
      return a.getAttribute("aria-current") !== "true" && a.getAttribute("aria-checked") !== "true";
    });
  };
  var targetOf = function (a) {
    try {
      var u = new URL(a.href, location.href);
      return u.origin === location.origin && u.pathname !== location.pathname ? u : null;
    } catch (e) { return null; }
  };

  // ── 1. 預先載好另一語言的這一頁 ──
  var canSpec = !!(window.HTMLScriptElement && HTMLScriptElement.supports && HTMLScriptElement.supports("speculationrules"));
  var specEl = null, warmed = "", prefetched = {};
  var warm = function () {
    var conn = navigator.connection;
    if (conn && (conn.saveData || /(^|-)2g$/.test(conn.effectiveType || ""))) return;
    var urls = [];
    langLinks().forEach(function (a) {
      var u = targetOf(a);
      if (u && urls.indexOf(u.origin + u.pathname) < 0) urls.push(u.origin + u.pathname);
    });
    var key = urls.join(" ");
    if (!urls.length || key === warmed) return;
    warmed = key;
    if (canSpec) {
      // 歌曲頁換歌時語言連結會跟著換：拿掉舊的規則（瀏覽器會丟掉舊的預先載入），換新的
      if (specEl) specEl.remove();
      specEl = document.createElement("script");
      specEl.type = "speculationrules";
      specEl.textContent = JSON.stringify({ prerender: [{ urls: urls, eagerness: "immediate" }] });
      document.head.appendChild(specEl);
    } else {
      urls.forEach(function (u) {
        if (prefetched[u]) return;
        prefetched[u] = true;
        var l = document.createElement("link");
        l.rel = "prefetch";
        l.href = u;
        document.head.appendChild(l);
      });
    }
  };
  var onIntent = function (e) {
    var t = e.target;
    if (t && t.closest && (t.closest("a[hreflang]") || t.closest("#barMenuBtn"))) warm();
  };
  document.addEventListener("pointerenter", onIntent, true);
  document.addEventListener("focusin", onIntent, true);
  document.addEventListener("touchstart", onIntent, { capture: true, passive: true });
  document.addEventListener("click", onIntent, true);

  // ── 2a. 記下捲到哪：畫面上那一塊區塊，記成「最近一個有 id 的祖先」加上往下第幾個子元素的路徑，再記它離畫面頂端多遠。
  //    三種語言的版型一樣，譯文長短不同也找得到同一塊；找不到就照捲動比例。
  //    從畫面 30% 高往下探幾個點，跳過比一個畫面還高的容器（探到區塊之間的空隙時會碰到整頁的外框，拿它對齊等於沒對齊）──
  var SKIP = 'header, .menu, [role="menu"], [role="dialog"], dialog, .toast, #toast, #pwaToast';
  var PROBES = [0.3, 0.45, 0.2, 0.6, 0.75];
  var saveScroll = function () {
    var y = scrollY, max = Math.max(1, root.scrollHeight - innerHeight);
    var out = { y: Math.round(y), ratio: Math.min(1, y / max) };
    if (y < 4 || !document.elementsFromPoint) return out;
    for (var k = 0; k < PROBES.length; k++) {
      var els = document.elementsFromPoint(Math.round(innerWidth / 2), Math.round(innerHeight * PROBES[k]));
      for (var i = 0; i < els.length; i++) {
        var el = els[i];
        if (el === document.body || el === root) break;
        if (el.closest(SKIP)) continue;
        while (el.parentElement && el.parentElement !== document.body && /^inline/.test(getComputedStyle(el).display)) el = el.parentElement;
        // 黏住的區塊（新手須知的捲動舞台）位置跟著捲動變，拿來對齊會錯：這種頁照捲動比例還原
        for (var p = el; p && p !== document.body; p = p.parentElement) {
          if (/^(sticky|fixed)$/.test(getComputedStyle(p).position)) return out;
        }
        var r = el.getBoundingClientRect();
        if (r.height > innerHeight * 0.9) break;
        var top = Math.round(r.top), path = [];
        while (el && el !== document.body && !el.id) {
          path.unshift(Array.prototype.indexOf.call(el.parentElement.children, el));
          el = el.parentElement;
        }
        if (!el) break;
        out.id = el === document.body ? "" : el.id;
        out.path = path;
        out.top = top;
        return out;
      }
    }
    return out;
  };
  var restoreScroll = function (s) {
    if (!s || !(s.y >= 4)) return;
    var el = s.path ? (s.id ? document.getElementById(s.id) : document.body) : null;
    if (el) {
      for (var i = 0; i < s.path.length && el; i++) el = el.children[s.path[i]];
    }
    var r = el && el.getBoundingClientRect();
    if (r && (r.width || r.height)) scrollTo(0, Math.max(0, scrollY + r.top - s.top));
    else scrollTo(0, Math.round(s.ratio * Math.max(0, root.scrollHeight - innerHeight)));
  };

  // 按下語言連結：還沒換頁之前先記下來（捕獲階段，比選單收起來早）
  document.addEventListener("click", function (e) {
    if (e.defaultPrevented || e.button || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
    var a = e.target && e.target.closest && e.target.closest("a[hreflang][href]");
    if (!a || (a.target && a.target !== "_self")) return;
    var u = targetOf(a);
    if (!u) return;
    var app = null;
    try { app = window.ADO_HANDOFF && window.ADO_HANDOFF.save ? window.ADO_HANDOFF.save() : null; } catch (err) {}
    try { localStorage.setItem(KEY, JSON.stringify({ to: u.pathname, at: Date.now(), scroll: saveScroll(), app: app })); } catch (err) {}
  }, true);

  // ── 2b. 新語言的頁面：一顯示就還原。預先載好的頁面在背景時就跑過一次程式了，要等真的切過來（prerenderingchange）才讀 ──
  var arrive = function () {
    var d = null;
    try {
      d = JSON.parse(localStorage.getItem(KEY) || "null");
      if (d) localStorage.removeItem(KEY);
    } catch (e) { d = null; }
    if (!d || d.to !== location.pathname || !(Date.now() - d.at < MAX_AGE)) return;
    try { if (d.app && window.ADO_HANDOFF && window.ADO_HANDOFF.restore) window.ADO_HANDOFF.restore(d.app); } catch (e) {}
    restoreScroll(d.scroll);
  };
  // 主站的 nav.js 是 defer 腳本、排在 app.js 前面：等 DOMContentLoaded（所有 defer 腳本都跑完、app.js 開好歌捲回頂端之後）再還原；
  // 獨立頁內嵌在頁尾，一樣等 DOMContentLoaded
  if (document.prerendering) document.addEventListener("prerenderingchange", arrive, { once: true });
  else if (document.readyState !== "complete") document.addEventListener("DOMContentLoaded", arrive, { once: true });
  else arrive();
})();
