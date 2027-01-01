// 共用輕量教學引導引擎（一般應援頁 + 3D 應援場館共用，無外部相依）
// - ADO_COACH.start(steps, opts)：聚光燈步驟引導（自動避開螢幕邊界、支援鍵盤與無障礙、跳過不存在的元素）
// - ADO_COACH.shouldAuto(key)：是否首次自動顯示（支援 ?tour=1 強制開啟、?notour=1 關閉、自動化測試預設不自動擋畫面）
// - ADO_COACH.microHint(key, text, opts)：情境式一次性浮動微提示（不阻擋操作、自動消失）
(function (root, factory) {
  var api = factory();
  if (typeof module === "object" && module.exports) module.exports = api;
  else root.ADO_COACH = api;
})(typeof globalThis !== "undefined" ? globalThis : this, function () {
  "use strict";

  var cur = null;
  var activeHint = null;

  function seen(key) {
    if (!key) return false;
    try { return localStorage.getItem(key) === "1"; } catch (e) { return false; }
  }

  function markSeen(key) {
    if (!key) return;
    try { localStorage.setItem(key, "1"); } catch (e) {}
  }

  function queryParam(name) {
    try { return new URLSearchParams(location.search).get(name); } catch (e) { return null; }
  }

  function shouldAuto(key) {
    var force = queryParam("tour");
    if (force === "1" || force === "true") return true;
    var skip = queryParam("notour");
    if (skip === "1" || skip === "true") return false;
    if (typeof navigator !== "undefined" && navigator.webdriver) return false;
    return !seen(key);
  }

  function isVisible(el) {
    if (!el || !el.isConnected) return false;
    var s = getComputedStyle(el);
    if (s.display === "none" || s.visibility === "hidden" || parseFloat(s.opacity) === 0) return false;
    var r = el.getBoundingClientRect();
    return r.width > 0 && r.height > 0;
  }

  function resolveTarget(spec) {
    if (!spec) return null;
    if (typeof spec === "function") {
      var res = spec();
      return isVisible(res) ? res : null;
    }
    var list = Array.isArray(spec) ? spec : [spec];
    for (var i = 0; i < list.length; i++) {
      var item = list[i];
      var el = typeof item === "string" ? document.querySelector(item) : item;
      if (isVisible(el)) return el;
    }
    return null;
  }

  function clampRect(r, pad, maxH) {
    var vw = window.innerWidth, vh = window.innerHeight;
    var left = Math.max(6, r.left - pad);
    var top = Math.max(6, r.top - pad);
    var right = Math.min(vw - 6, r.right + pad);
    var bottom = Math.min(vh - 6, r.bottom + pad);
    var width = Math.max(24, right - left);
    var height = Math.max(24, bottom - top);
    if (maxH && height > maxH) height = maxH;
    return { left: left, top: top, width: width, height: height, right: left + width, bottom: top + height };
  }

  function stop(markDone) {
    if (!cur) return;
    var st = cur;
    cur = null;
    if (st.step && typeof st.step.afterLeave === "function") {
      try { st.step.afterLeave(); } catch (e) {}
    }
    window.removeEventListener("resize", st.onLayout);
    window.removeEventListener("scroll", st.onLayout, true);
    document.removeEventListener("keydown", st.onKey, true);
    if (st.raf) cancelAnimationFrame(st.raf);
    if (st.root && st.root.parentNode) st.root.parentNode.removeChild(st.root);
    if (markDone !== false && st.opts.key) markSeen(st.opts.key);
    if (st.prevFocus && st.prevFocus.isConnected && typeof st.prevFocus.focus === "function") {
      try { st.prevFocus.focus({ preventScroll: true }); } catch (e) {}
    }
    if (typeof st.opts.onEnd === "function") {
      try { st.opts.onEnd(!!st.completed); } catch (e) {}
    }
  }

  function start(rawSteps, opts) {
    if (typeof document === "undefined") return false;
    stop(false);
    opts = opts || {};
    var steps = (rawSteps || []).filter(Boolean);
    if (!steps.length) return false;

    var L = Object.assign({
      prev: "上一步",
      next: "下一步",
      done: "開始使用",
      skip: "略過",
      close: "關閉教學",
      ariaLabel: "使用教學",
      stepOf: "{0} / {1}"
    }, opts.labels || {});

    var root = document.createElement("div");
    root.className = "coach-root" + (opts.theme ? " is-" + opts.theme : "");
    root.setAttribute("role", "dialog");
    root.setAttribute("aria-modal", "true");
    root.setAttribute("aria-label", L.ariaLabel);
    root.innerHTML =
      '<div class="coach-scrim" aria-hidden="true"></div>' +
      '<div class="coach-hole" aria-hidden="true" hidden></div>' +
      '<div class="coach-card" tabindex="-1">' +
        '<div class="coach-head">' +
          '<span class="coach-count" aria-live="polite"></span>' +
          '<div class="coach-dots" aria-hidden="true"></div>' +
          '<button type="button" class="coach-x" aria-label="' + escAttr(L.close) + '">' +
            '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M6 6l12 12M18 6L6 18"/></svg>' +
          '</button>' +
        '</div>' +
        '<h3 class="coach-title"></h3>' +
        '<p class="coach-body"></p>' +
        '<p class="coach-sub" hidden></p>' +
        '<div class="coach-foot">' +
          '<button type="button" class="coach-skip">' + escHtml(L.skip) + '</button>' +
          '<div class="coach-nav">' +
            '<button type="button" class="coach-prev" hidden>' + escHtml(L.prev) + '</button>' +
            '<button type="button" class="coach-next"></button>' +
          '</div>' +
        '</div>' +
      '</div>';

    document.body.appendChild(root);

    var scrim = root.querySelector(".coach-scrim");
    var hole = root.querySelector(".coach-hole");
    var card = root.querySelector(".coach-card");
    var countEl = root.querySelector(".coach-count");
    var dotsEl = root.querySelector(".coach-dots");
    var titleEl = root.querySelector(".coach-title");
    var bodyEl = root.querySelector(".coach-body");
    var subEl = root.querySelector(".coach-sub");
    var xBtn = root.querySelector(".coach-x");
    var skipBtn = root.querySelector(".coach-skip");
    var prevBtn = root.querySelector(".coach-prev");
    var nextBtn = root.querySelector(".coach-next");

    var st = {
      steps: steps,
      opts: opts,
      idx: -1,
      step: null,
      target: null,
      root: root,
      prevFocus: document.activeElement,
      completed: false,
      raf: 0,
      onLayout: null,
      onKey: null
    };
    cur = st;

    function layout() {
      if (!cur || cur !== st) return;
      var step = st.step;
      if (!step) return;
      var el = resolveTarget(step.target);
      st.target = el;
      var vw = window.innerWidth, vh = window.innerHeight;
      var pad = step.pad != null ? step.pad : 6;
      var maxH = step.maxHeightRatio ? Math.round(vh * step.maxHeightRatio) : 0;

      card.style.left = "";
      card.style.top = "";
      var cw = card.offsetWidth || Math.min(340, vw - 24);
      var ch = card.offsetHeight || 190;
      var margin = 12, gap = 14;

      if (el && !step.center) {
        var rawRect = typeof step.getRect === "function" ? (step.getRect(el) || el.getBoundingClientRect()) : el.getBoundingClientRect();
        var r = clampRect(rawRect, pad, maxH);
        scrim.hidden = true;
        hole.hidden = false;
        hole.style.left = r.left + "px";
        hole.style.top = r.top + "px";
        hole.style.width = r.width + "px";
        hole.style.height = r.height + "px";
        hole.style.borderRadius = (step.radius != null ? step.radius : 14) + "px";

        var below = vh - r.bottom - margin - gap;
        var above = r.top - margin - gap;
        var right = vw - r.right - margin - gap;
        var left = r.left - margin - gap;

        var cx = r.left + r.width / 2 - cw / 2;
        var cy = r.top + r.height / 2 - ch / 2;
        var px, py;

        if (below >= ch) {
          px = cx; py = r.bottom + gap;
        } else if (above >= ch) {
          px = cx; py = r.top - gap - ch;
        } else if (vw >= 700 && right >= cw) {
          px = r.right + gap; py = cy;
        } else if (vw >= 700 && left >= cw) {
          px = r.left - gap - cw; py = cy;
        } else {
          // 目標很大時（如手機直拿歌詞區或全螢幕 3D 場館），停在剩餘空間較大的一側
          px = (vw - cw) / 2;
          py = below >= above ? Math.max(margin, vh - ch - margin - 6) : margin + 6;
        }

        px = Math.max(margin, Math.min(vw - cw - margin, px));
        py = Math.max(margin, Math.min(vh - ch - margin, py));
        card.style.left = Math.round(px) + "px";
        card.style.top = Math.round(py) + "px";
      } else {
        hole.hidden = true;
        scrim.hidden = false;
        card.style.left = Math.round(Math.max(margin, (vw - cw) / 2)) + "px";
        card.style.top = Math.round(Math.max(margin, (vh - ch) / 2)) + "px";
      }
    }

    function scheduleLayout() {
      if (st.raf) return;
      st.raf = requestAnimationFrame(function () {
        st.raf = 0;
        layout();
      });
    }

    function show(index, dir) {
      if (!cur || cur !== st) return;
      if (st.step && typeof st.step.afterLeave === "function") {
        try { st.step.afterLeave(); } catch (e) {}
      }
      var i = index;
      while (i >= 0 && i < st.steps.length) {
        var cand = st.steps[i];
        if (typeof cand.when === "function" && !cand.when()) {
          i += dir < 0 ? -1 : 1;
          continue;
        }
        if (typeof cand.beforeEnter === "function") {
          try { cand.beforeEnter(); } catch (e) {}
        }
        if (cand.target && !cand.center && !cand.allowMissing && !resolveTarget(cand.target)) {
          if (typeof cand.afterLeave === "function") {
            try { cand.afterLeave(); } catch (e) {}
          }
          i += dir < 0 ? -1 : 1;
          continue;
        }
        break;
      }

      if (i < 0 || i >= st.steps.length) {
        if (i >= st.steps.length) st.completed = true;
        stop(true);
        return;
      }

      st.idx = i;
      st.step = st.steps[i];

      var visibleIndices = [];
      for (var k = 0; k < st.steps.length; k++) {
        var s = st.steps[k];
        if (typeof s.when === "function" && !s.when()) continue;
        visibleIndices.push(k);
      }
      var pos = Math.max(0, visibleIndices.indexOf(i));
      var total = Math.max(1, visibleIndices.length);
      var isLast = pos >= total - 1;

      countEl.textContent = typeof L.stepOf === "function"
        ? L.stepOf(pos + 1, total)
        : String(L.stepOf).replace("{0}", String(pos + 1)).replace("{1}", String(total));
      dotsEl.innerHTML = visibleIndices.map(function (_, j) {
        return '<i class="' + (j === pos ? "is-on" : j < pos ? "is-done" : "") + '"></i>';
      }).join("");

      titleEl.textContent = typeof st.step.title === "function" ? st.step.title() : (st.step.title || "");
      bodyEl.textContent = typeof st.step.body === "function" ? st.step.body() : (st.step.body || "");
      var subText = typeof st.step.sub === "function" ? st.step.sub() : (st.step.sub || "");
      subEl.textContent = subText;
      subEl.hidden = !subText;

      prevBtn.hidden = pos === 0;
      nextBtn.textContent = isLast ? L.done : L.next;

      var targetEl = resolveTarget(st.step.target);
      if (targetEl && !st.step.center && st.step.scrollIntoView !== false) {
        var r0 = targetEl.getBoundingClientRect();
        if (r0.top < 40 || r0.bottom > window.innerHeight - 40) {
          try { targetEl.scrollIntoView({ block: "center", behavior: "instant" }); } catch (e) {
            try { targetEl.scrollIntoView({ block: "center" }); } catch (e2) {}
          }
        }
      }

      layout();
      // 等待一步字體或面板展開後的實際尺寸再對齊一次
      scheduleLayout();
      nextBtn.focus({ preventScroll: true });
    }

    st.onLayout = scheduleLayout;
    st.onKey = function (e) {
      if (!cur || cur !== st) return;
      if (e.key === "Escape") {
        e.preventDefault();
        e.stopImmediatePropagation();
        stop(true);
      } else if (e.key === "ArrowRight") {
        e.preventDefault();
        e.stopImmediatePropagation();
        show(st.idx + 1, 1);
      } else if (e.key === "ArrowLeft") {
        e.preventDefault();
        e.stopImmediatePropagation();
        if (st.idx > 0) show(st.idx - 1, -1);
      } else if (e.key === "Tab") {
        var focusables = [].slice.call(card.querySelectorAll("button:not([hidden]):not(:disabled)"));
        if (!focusables.length) return;
        var first = focusables[0], last = focusables[focusables.length - 1];
        if (e.shiftKey && document.activeElement === first) {
          e.preventDefault();
          last.focus();
        } else if (!e.shiftKey && document.activeElement === last) {
          e.preventDefault();
          first.focus();
        }
      }
    };

    xBtn.addEventListener("click", function () { stop(true); });
    skipBtn.addEventListener("click", function () { stop(true); });
    prevBtn.addEventListener("click", function () { show(st.idx - 1, -1); });
    nextBtn.addEventListener("click", function () { show(st.idx + 1, 1); });

    window.addEventListener("resize", st.onLayout);
    window.addEventListener("scroll", st.onLayout, true);
    document.addEventListener("keydown", st.onKey, true);

    if (typeof opts.onStart === "function") {
      try { opts.onStart(); } catch (e) {}
    }
    show(0, 1);
    return true;
  }

  function microHint(key, text, opts) {
    if (typeof document === "undefined" || !text) return false;
    opts = opts || {};
    if (!opts.force) {
      if (typeof navigator !== "undefined" && navigator.webdriver && queryParam("tour") !== "1") return false;
      if (key && seen(key)) return false;
    }
    if (key) markSeen(key);
    if (activeHint) {
      clearTimeout(activeHint.timer);
      if (activeHint.el.parentNode) activeHint.el.parentNode.removeChild(activeHint.el);
      activeHint = null;
    }
    var el = document.createElement("div");
    el.className = "coach-hint" + (opts.pos === "top" ? " is-top" : "") + (opts.theme ? " is-" + opts.theme : "");
    el.setAttribute("role", "status");
    el.setAttribute("aria-live", "polite");
    el.innerHTML =
      '<span class="coach-hint-dot" aria-hidden="true"></span>' +
      '<span class="coach-hint-text">' + escHtml(text) + '</span>' +
      '<button type="button" class="coach-hint-x" aria-label="' + escAttr(opts.closeLabel || "關閉") + '">' +
        '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M6 6l12 12M18 6L6 18"/></svg>' +
      '</button>';
    document.body.appendChild(el);
    var close = function () {
      if (!activeHint || activeHint.el !== el) return;
      clearTimeout(activeHint.timer);
      activeHint = null;
      el.classList.add("is-out");
      setTimeout(function () { if (el.parentNode) el.parentNode.removeChild(el); }, 220);
    };
    el.querySelector(".coach-hint-x").addEventListener("click", close);
    var timer = setTimeout(close, opts.duration || 4800);
    activeHint = { el: el, timer: timer };
    return true;
  }

  function escHtml(s) {
    return String(s).replace(/[&<>]/g, function (c) { return { "&": "&amp;", "<": "&lt;", ">": "&gt;" }[c]; });
  }
  function escAttr(s) {
    return escHtml(s).replace(/"/g, "&quot;");
  }

  return {
    start: start,
    stop: stop,
    active: function () { return !!cur; },
    seen: seen,
    markSeen: markSeen,
    shouldAuto: shouldAuto,
    microHint: microHint
  };
});
