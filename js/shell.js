// 全站共用外殼（主站 app.js 與獨立靜態頁 js/page-ui.js 共用）：
// 安全存取 localStorage／sessionStorage、外觀主題切換、頂欄設定選單鍵盤導覽、
// PenlightSync 系統偵測、出發檢查清單同步、Service Worker 註冊與更新提示。
// 零依賴（不依賴 app.js 或 i18n.js），可在任何頁面獨立執行。
(function (root, factory) {
  if (typeof define === "function" && define.amd) {
    define([], factory);
  } else if (typeof module === "object" && module.exports) {
    module.exports = factory();
  } else {
    root.ADO_SHELL = factory();
  }
})(typeof globalThis !== "undefined" ? globalThis : typeof self !== "undefined" ? self : this, function () {
  "use strict";

  const store = {
    get(k) {
      try { return localStorage.getItem(k); } catch (e) { return null; }
    },
    set(k, v) {
      try {
        if (v == null) localStorage.removeItem(k);
        else localStorage.setItem(k, v);
      } catch (e) {}
    }
  };

  const session = {
    get(k) {
      try { return sessionStorage.getItem(k); } catch (e) { return null; }
    },
    set(k, v) {
      try {
        if (v == null) sessionStorage.removeItem(k);
        else sessionStorage.setItem(k, v);
      } catch (e) {}
    }
  };

  function detectLampOs() {
    if (typeof navigator === "undefined") return "";
    const pf = (navigator.userAgentData && navigator.userAgentData.platform) || navigator.platform || "";
    const ua = navigator.userAgent || "";
    if (/mac/i.test(pf) && (navigator.maxTouchPoints || 0) <= 1) return "mac";
    if (/win/i.test(pf) || /windows nt/i.test(ua)) return "win";
    return "";
  }

  function initLampOs(opts = {}) {
    const os = detectLampOs();
    document.querySelectorAll("[data-lamp-os]").forEach(a => {
      a.hidden = a.getAttribute("data-lamp-os") !== os;
      if (typeof opts.onDownload === "function") {
        a.addEventListener("click", () => opts.onDownload(a.getAttribute("data-lamp-os"), a));
      }
    });
    document.querySelectorAll("[data-lamp-none]").forEach(el => { el.hidden = !!os; });
    document.querySelectorAll("[data-lamp-note]").forEach(el => { el.hidden = !os; });
    return os;
  }

  function initMenus(opts = {}) {
    const pairs = opts.pairs || [["barMenuBtn", "barMenuPop"]];
    const menus = pairs
      .map(([b, p]) => ({ btn: document.getElementById(b), pop: document.getElementById(p) }))
      .filter(m => m.btn && m.pop);
    const menuItems = m => [...m.pop.querySelectorAll('[role^="menuitem"]')].filter(el => !el.hidden);

    function closeAll(except) {
      menus.forEach(m => {
        if (m === except || m.pop.hidden) return;
        m.pop.hidden = true;
        m.btn.setAttribute("aria-expanded", "false");
      });
    }

    function isAnyOpen() {
      return menus.some(m => !m.pop.hidden);
    }

    menus.forEach(m => {
      m.btn.addEventListener("click", ev => {
        const open = m.pop.hidden;
        closeAll(m);
        m.pop.hidden = !open;
        m.btn.setAttribute("aria-expanded", String(open));
        if (open && ev.detail === 0) {
          const tgt = m.pop.querySelector('[aria-checked="true"]') || menuItems(m)[0];
          if (tgt) tgt.focus();
        }
        if (open && typeof opts.onOpen === "function") opts.onOpen(m);
      });
      m.pop.addEventListener("keydown", ev => {
        const items = menuItems(m);
        const i = items.indexOf(document.activeElement);
        if (ev.key === "ArrowDown" || ev.key === "ArrowUp") {
          ev.preventDefault();
          if (items.length) items[(i + (ev.key === "ArrowDown" ? 1 : -1) + items.length) % items.length].focus();
        } else if (ev.key === "Home" || ev.key === "End") {
          ev.preventDefault();
          if (items.length) items[ev.key === "Home" ? 0 : items.length - 1].focus();
        } else if (ev.key === "Tab") {
          closeAll();
        }
      });
      m.pop.addEventListener("click", ev => {
        if (!ev.target.closest('[role^="menuitem"]')) return;
        closeAll();
        if (ev.detail === 0) m.btn.focus();
      });
    });

    document.addEventListener("click", ev => {
      if (!ev.target.closest(".menu")) closeAll();
    });

    document.addEventListener("keydown", ev => {
      if (ev.key !== "Escape") return;
      const openMenu = menus.find(m => !m.pop.hidden);
      if (openMenu) {
        ev.stopPropagation();
        closeAll();
        openMenu.btn.focus();
      } else if (typeof opts.onEscapeNoneOpen === "function") {
        opts.onEscapeNoneOpen(ev);
      }
    });

    return { menus, closeAll, isAnyOpen };
  }

  function initTheme(opts = {}) {
    const mq = matchMedia("(prefers-color-scheme: light)");
    const themePref = () => {
      const p = store.get("theme");
      return p === "light" || p === "dark" ? p : "system";
    };

    function syncThemeColor() {
      const light = document.documentElement.dataset.theme === "light";
      const mc = document.querySelector('meta[name="theme-color"]');
      if (mc) mc.content = light ? "#ffffff" : "#070a12";
    }

    function applyTheme(forcedMode) {
      const mode = forcedMode || themePref();
      const light = mode === "light" || (mode !== "dark" && mq.matches);
      document.documentElement.dataset.theme = light ? "light" : "dark";
      document.querySelectorAll("[data-theme-pick]").forEach(b => {
        b.setAttribute("aria-checked", String(b.dataset.themePick === mode));
      });
      syncThemeColor();
      if (typeof opts.onApply === "function") opts.onApply(mode);
    }

    document.querySelectorAll("[data-theme-pick]").forEach(b => {
      b.addEventListener("click", () => {
        const mode = b.dataset.themePick;
        store.set("theme", mode === "system" ? null : mode);
        if (typeof opts.onPick === "function") opts.onPick(() => applyTheme(mode), mode);
        else applyTheme(mode);
      });
    });

    const onSysChange = () => {
      if (themePref() === "system") applyTheme("system");
    };
    if (mq.addEventListener) mq.addEventListener("change", onSysChange);
    else if (mq.addListener) mq.addListener(onSysChange);

    applyTheme();
    return { themePref, applyTheme, syncThemeColor };
  }

  function initGuideCheck(box, opts = {}) {
    if (!box) return null;
    const key = box.getAttribute("data-check-key");
    const boxes = [...box.querySelectorAll("input[data-check]")];
    if (!key || !boxes.length) return null;

    const prog = box.querySelector("[data-check-prog]");
    const fill = box.querySelector("[data-check-fill]");
    const reset = box.querySelector("[data-check-reset]");
    const readyTarget = typeof opts.readyTarget === "function" ? opts.readyTarget(box) : (opts.readyTarget || box);

    let saved = {};
    try { saved = JSON.parse(store.get(key) || "{}") || {}; } catch (e) { saved = {}; }
    boxes.forEach(b => { b.checked = !!saved[b.getAttribute("data-check")]; });

    let lastN = -1;
    function paint() {
      const n = boxes.filter(b => b.checked).length;
      const all = n === boxes.length;
      if (prog) {
        if (typeof opts.onPop === "function" && lastN >= 0 && n !== lastN) opts.onPop(prog, all ? 1.25 : 1.12);
        const allTxt = box.getAttribute("data-all");
        const tpl = box.getAttribute("data-tpl");
        if (all && allTxt != null) prog.textContent = allTxt;
        else if (tpl != null) prog.textContent = tpl.replace("{0}", n).replace("{1}", boxes.length);
      }
      lastN = n;
      if (fill) fill.style.width = `${(n / boxes.length) * 100}%`;
      if (opts.toggleDone !== false) box.classList.toggle("is-done", all);
      if (readyTarget) readyTarget.classList.toggle("is-ready", all);
      if (reset) reset.hidden = !n;
      return { n, total: boxes.length, all };
    }

    function save() {
      const o = {};
      boxes.forEach(b => { if (b.checked) o[b.getAttribute("data-check")] = 1; });
      store.set(key, Object.keys(o).length ? JSON.stringify(o) : null);
    }

    box.addEventListener("change", ev => {
      const b = ev.target && ev.target.closest ? ev.target.closest("input[data-check]") : null;
      if (!b) return;
      save();
      const state = paint();
      if (state.all && b.checked && window.ADO_MICRO && window.ADO_MICRO.burst) window.ADO_MICRO.burst(box);
      if (typeof opts.onChange === "function") opts.onChange(b, state);
    });

    if (reset) {
      reset.addEventListener("click", () => {
        boxes.forEach(b => { b.checked = false; });
        save();
        paint();
        boxes[0].focus();
      });
    }

    paint();
    return { paint, save };
  }

  function initGuideChecks(scope, opts = {}) {
    const rootEl = scope || document;
    const ctrls = [];
    rootEl.querySelectorAll("[data-check-key]").forEach(box => {
      const c = initGuideCheck(box, opts);
      if (c) ctrls.push(c);
    });
    return ctrls;
  }

  function showStandaloneUpdateToast() {
    const lang = document.documentElement.dataset.lang || "zh";
    const copy = {
      zh: ["網站已更新到最新版", "重新整理", "關閉"],
      en: ["Site updated to the latest version", "Reload", "Close"],
      ja: ["サイトが最新版に更新されました", "再読み込み", "閉じる"]
    }[lang] || ["網站已更新到最新版", "重新整理", "關閉"];

    let el = document.getElementById("pwaToast");
    if (!el) {
      el = document.createElement("div");
      el.className = "toast pwa-toast";
      el.id = "pwaToast";
      el.setAttribute("role", "status");
      el.setAttribute("aria-live", "polite");
      el.innerHTML = '<span class="pwa-toast-text"></span><button type="button" class="pwa-toast-btn"></button><button type="button" class="pwa-toast-x">✕</button>';
      document.body.appendChild(el);
    }
    const txt = el.querySelector(".pwa-toast-text");
    const btn = el.querySelector(".pwa-toast-btn");
    const x = el.querySelector(".pwa-toast-x");
    let hideT = 0;
    const hide = () => {
      clearTimeout(hideT);
      el.classList.remove("show");
      setTimeout(() => { if (!el.classList.contains("show")) el.hidden = true; }, 240);
    };
    if (txt) txt.textContent = copy[0];
    if (btn) {
      btn.textContent = copy[1];
      btn.hidden = false;
      btn.onclick = () => location.reload();
    }
    if (x) {
      x.setAttribute("aria-label", copy[2]);
      x.hidden = false;
      x.onclick = hide;
    }
    el.hidden = false;
    requestAnimationFrame(() => el.classList.add("show"));
    hideT = setTimeout(hide, 10000);
  }

  function registerSw(opts = {}) {
    if (typeof navigator === "undefined" || !("serviceWorker" in navigator)) return;
    const enabled = opts.enabled != null ? Boolean(opts.enabled) : Boolean(document.documentElement.dataset.lyrics);
    const root = opts.root != null ? opts.root : (document.documentElement.dataset.root || "");

    if (enabled) {
      const hadCtrl = Boolean(navigator.serviceWorker.controller);
      let swNotified = false;
      navigator.serviceWorker.addEventListener("controllerchange", () => {
        if (!hadCtrl || swNotified) return;
        swNotified = true;
        if (typeof opts.onUpdate === "function") opts.onUpdate();
        else showStandaloneUpdateToast();
      });
      addEventListener("load", () => {
        navigator.serviceWorker.register(
          new URL(root + "sw.js", document.baseURI).href,
          { scope: new URL(root || "./", document.baseURI).pathname }
        ).catch(() => {});
      });
    } else if (opts.unregisterInDev) {
      navigator.serviceWorker.getRegistrations().then(rs => rs.forEach(r => r.unregister())).catch(() => {});
      if (typeof caches !== "undefined") {
        caches.keys().then(ks => ks.filter(k => k.startsWith("ado-")).forEach(k => caches.delete(k))).catch(() => {});
      }
    }
  }

  return {
    store,
    session,
    detectLampOs,
    initLampOs,
    initMenus,
    initTheme,
    initGuideCheck,
    initGuideChecks,
    registerSw
  };
});
