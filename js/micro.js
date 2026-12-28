// 全站微互動：篩選膠囊、頂欄導覽、分段切換的滑動指示；按鈕原地「✓ 已完成」回饋；數字彈跳；區塊捲進畫面時依序浮現；
// 電腦上的平滑捲動（smooth）；段落標題進場（heads）
// 主站打包進 app.js，新手須知／巡演頁（不載主站腳本）由 scripts/build.mjs 內嵌同一份
// 一律尊重「減少動態效果」：開著就只做最終狀態，不做動畫
(function (root, factory) {
  if (typeof module === "object" && module.exports) module.exports = factory();
  else root.ADO_MICRO = factory();
})(typeof globalThis !== "undefined" ? globalThis : this, function () {
  "use strict";

  const hasWin = typeof window !== "undefined";
  const reduceMq = hasWin && window.matchMedia ? matchMedia("(prefers-reduced-motion: reduce)") : null;
  const reduce = () => !!(reduceMq && reduceMq.matches);
  // 多段過衝的彈簧（瀏覽器不支援 linear() 時退回單次回彈的 cubic-bezier）；跟 style.css 的 --spring 同一條曲線
  const SPRING = hasWin && window.CSS && CSS.supports && CSS.supports("transition-timing-function", "linear(0, 1)")
    ? "linear(0, .009, .035 2.1%, .141, .281 6.7%, .723 12.9%, .938 16.7%, 1.017, 1.077, 1.121, 1.149 24.3%, 1.159, 1.163, 1.161, 1.154 29.9%, 1.129 32.8%, 1.051 39.6%, 1.017 43.1%, .991, .977 51%, .975 57.1%, .997 69.8%, 1.003 76.9%, 1)"
    : "cubic-bezier(.34, 1.56, .64, 1)";

  // 數字或圖示彈一下（用 scale 屬性，不蓋掉元素原本的 transform）
  function pop(el, k = 1.22, ms = 460) {
    if (!el || reduce() || !el.animate) return;
    if (getComputedStyle(el).display === "inline") el.style.display = "inline-block";
    try { el.animate([{ scale: String(k) }, { scale: "1" }], { duration: ms, easing: SPRING }); } catch (e) {}
  }

  // 數字從 from 數到 to（開演倒數之類），結束時彈一下
  function countTo(el, to, { from = 0, ms = 700, fmt = String } = {}) {
    if (!el) return;
    if (reduce() || !Number.isFinite(to) || to === from) { el.textContent = fmt(to); return; }
    const t0 = performance.now();
    const step = now => {
      const p = Math.min(1, (now - t0) / ms), e = 1 - Math.pow(1 - p, 3);
      el.textContent = fmt(Math.round(from + (to - from) * e));
      if (p < 1) requestAnimationFrame(step); else pop(el, 1.15);
    };
    requestAnimationFrame(step);
  }

  // 給螢幕閱讀器的播報（原地回饋不再跳文字通知時，念的人也要知道完成了）
  let live = null;
  function announce(text) {
    if (!hasWin || !document.body) return;
    if (!live) {
      live = document.createElement("div");
      live.className = "sr-only"; live.setAttribute("aria-live", "polite"); live.setAttribute("role", "status");
      document.body.appendChild(live);
    }
    live.textContent = "";
    setTimeout(() => { live.textContent = text; }, 30);
  }

  // 按鈕原地變成「✓ 已複製」之類，ms 後彈回原本的字；按鈕裡有 <span> 就換 span 的字
  function done(btn, label, ms = 1700) {
    if (!btn) return;
    const t = btn.querySelector(":scope > span:not(.sr-only):not(.pop-check)") || btn;
    if (btn._doneT) clearTimeout(btn._doneT);
    else btn._doneOrig = t.innerHTML;
    btn.classList.add("is-done");
    t.textContent = "✓ " + label;
    pop(btn, 1.07, 380);
    announce(label);
    btn._doneT = setTimeout(() => {
      t.innerHTML = btn._doneOrig;
      btn.classList.remove("is-done");
      btn._doneT = 0;
    }, ms);
  }

  // 滑動指示：box 裡選中的那一項（aria-pressed="true" 或 aria-current="page"）底下有一塊會滑過去的指示
  //   mode "pill"：墊在按鈕底下的實心膠囊（分段切換）
  //   mode "ring"：浮在上面的外框，滑動時看得到、到了就淡掉，由選中的膠囊自己的底色接手（篩選膠囊）
  //   mode "line"：底線，滑鼠移到哪一項就跟過去，離開回到目前這頁（頂欄導覽）
  function seg(box, { item, target = el => el, mode = "pill", follow = false } = {}) {
    if (!hasWin || !box || box._seg) return;
    const ind = document.createElement("span");
    ind.className = `seg-ind is-${mode}`;
    ind.setAttribute("aria-hidden", "true");
    box.classList.add("has-seg", `has-seg-${mode}`);
    box.appendChild(ind);
    let placed = false, hovered = null, last = "", fadeT = 0;
    const items = () => [...box.querySelectorAll(item)];
    const active = () => items().find(el => el.getAttribute("aria-pressed") === "true" || el.getAttribute("aria-current") === "page");
    // 用版面位置（offsetLeft／Top），不受按下時縮放的 transform 影響
    const rel = el => {
      let x = 0, y = 0, n = el;
      while (n && n !== box) { x += n.offsetLeft; y += n.offsetTop; n = n.offsetParent; }
      return n === box ? { x, y } : null;
    };
    function place() {
      const el = hovered || active(), tg = el && target(el), p = tg && tg.offsetWidth ? rel(tg) : null;
      if (!p) { ind.style.opacity = "0"; placed = false; last = ""; return; }
      let x = p.x, y = p.y, w = tg.offsetWidth, h = tg.offsetHeight;
      if (mode === "line") { const inset = Math.min(12, w / 4); x += inset; w -= inset * 2; y += h - 3; h = 2; }
      const key = `${x},${y},${w},${h}`;
      if (key === last) return;
      const moving = placed && !reduce();
      if (!moving) ind.style.transition = "none";
      ind.style.transform = `translate(${x}px, ${y}px)`;
      ind.style.width = `${w}px`;
      ind.style.height = `${h}px`;
      if (mode === "ring") {
        // 第一次定位或減少動態效果：不顯示外框；真的滑動時才亮，到了淡掉
        clearTimeout(fadeT);
        ind.style.opacity = moving ? "1" : "0";
        if (moving) fadeT = setTimeout(() => { ind.style.opacity = "0"; }, 420);
      } else ind.style.opacity = "1";
      if (!moving) { void ind.offsetWidth; ind.style.transition = ""; }
      placed = true; last = key;
    }
    let raf = 0;
    const schedule = () => { if (!raf) raf = requestAnimationFrame(() => { raf = 0; place(); }); };
    new MutationObserver(schedule).observe(box, { subtree: true, attributes: true, attributeFilter: ["aria-pressed", "aria-current", "hidden"] });
    if (window.ResizeObserver) { const ro = new ResizeObserver(schedule); ro.observe(box); items().forEach(el => ro.observe(el)); }
    addEventListener("resize", schedule);
    if (document.fonts && document.fonts.ready) document.fonts.ready.then(schedule);
    if (follow && window.matchMedia && matchMedia("(hover: hover)").matches) {
      items().forEach(el => el.addEventListener("pointerenter", () => { hovered = el; schedule(); }));
      box.addEventListener("pointerleave", () => { hovered = null; schedule(); });
    }
    box._seg = { place: schedule };
    place();
    // 放不下要左右滑的時候（手機的頂欄導覽），一開始就把選中的那一項捲進畫面
    const cur = active(), cp = cur && box.scrollWidth > box.clientWidth ? rel(cur) : null;
    if (cp && cp.x + cur.offsetWidth > box.clientWidth) box.scrollLeft = cp.x + cur.offsetWidth - box.clientWidth + 8;
    return box._seg;
  }

  // 捲進畫面時依序由下往上浮現；一開始就在畫面裡（或看不到）的不動，避免閃一下
  function reveal(els, { step = 40, max = 8 } = {}) {
    if (!hasWin || reduce() || !("IntersectionObserver" in window)) return;
    const list = [...els].filter(el => el && !el._rv);
    if (!list.length) return;
    const io = new IntersectionObserver(entries => {
      const hits = entries.filter(e => e.isIntersecting)
        .sort((a, b) => a.boundingClientRect.top - b.boundingClientRect.top || a.boundingClientRect.left - b.boundingClientRect.left);
      hits.forEach((e, k) => {
        const el = e.target, d = Math.min(k, max) * step;
        io.unobserve(el);
        el.style.setProperty("--rv-d", `${d}ms`);
        el.classList.add("rv-in");
        // 動畫結束就把類別拿掉，元素原本的滑過／按下效果才不會被浮現用的 transition 蓋住
        setTimeout(() => { el.classList.remove("rv", "rv-in"); el.style.removeProperty("--rv-d"); }, d + 620);
      });
    }, { rootMargin: "0px 0px -6% 0px" });
    const vh = innerHeight;
    list.forEach(el => {
      el._rv = 1;
      const r = el.getBoundingClientRect();
      if (!r.width || r.top < vh) return;
      el.classList.add("rv");
      io.observe(el);
    });
  }

  // 首屏交錯彈簧浮現（進頁那一刻看得到的前幾張卡依序輕輕彈起；用 WAAPI 不改版面狀態，返回上一頁或減少動態時不播）
  function enter(els, { step = 38, max = 6, dy = 14, ms = 420 } = {}) {
    if (!hasWin || reduce()) return;
    const vt = document.documentElement.dataset.vt;
    if (vt === "out" || vt === "prev" || vt === "from-stage") return;
    const vh = innerHeight;
    const vis = [...els].filter(el => {
      if (!el || !el.animate || el._ent) return false;
      const r = el.getBoundingClientRect();
      return r.width > 0 && r.height > 0 && r.top < vh && r.bottom > 0;
    }).sort((a, b) => {
      const ra = a.getBoundingClientRect(), rb = b.getBoundingClientRect();
      return ra.top - rb.top || ra.left - rb.left;
    }).slice(0, max);
    vis.forEach((el, k) => {
      el._ent = 1;
      try {
        el.animate(
          [{ opacity: .25, transform: `translateY(${dy}px)` }, { opacity: 1, transform: "none" }],
          { duration: ms, delay: k * step, easing: SPRING, fill: "backwards" }
        );
      } catch (e) {}
    });
  }


  // 平滑捲動（電腦的滑鼠滾輪、觸控板）：滾輪不直接跳，頁面帶一點慣性滑到目標位置；點同一頁的錨點連結用先快後慢的緩動滑過去。
  // 仍是瀏覽器原生捲動（scrollY、黏著、捲軸照常）；鍵盤、拖捲軸、手機觸控不接管；游標在可以自己捲的框、對話框開著、
  // 或 skip(e) 回傳 true（例如練歌頁）時交給瀏覽器；減少動態效果時不做。anchors:false 不接管錨點連結（主站的 # 路由自己處理）。
  // 回傳 { to(y), toEl(el) }，不支援時回傳 null
  let smoothApi = null;
  function smooth({ skip, anchors = true } = {}) {
    if (smoothApi) return smoothApi;
    if (!hasWin || reduce() || !window.matchMedia || !matchMedia("(pointer: fine)").matches) return null;
    let tgt = scrollY, cur = scrollY, run = false, raf = 0, last = 0, tw = null;
    let lastWheelTgt = null, lastWheelScroll = null, lastWheelAt = 0;
    const max = () => document.documentElement.scrollHeight - innerHeight;
    const canScrollY = (el, dy) => el.scrollHeight > el.clientHeight + 1 && (dy > 0 ? el.scrollTop + el.clientHeight < el.scrollHeight - 1 : el.scrollTop > 0);
    const inner = (el, dy) => {
      const now = performance.now();
      if (el === lastWheelTgt && now - lastWheelAt < 250) {
        if (!lastWheelScroll) return false;
        if (lastWheelScroll.isConnected && canScrollY(lastWheelScroll, dy)) return true;
      }
      let found = null;
      for (let n = el; n && n.nodeType === 1 && n !== document.body && n !== document.documentElement; n = n.parentElement) {
        if (n.scrollHeight <= n.clientHeight + 1) continue;
        const oy = getComputedStyle(n).overflowY;
        if (oy === "auto" || oy === "scroll") {
          if (!found) found = n;
          if (canScrollY(n, dy)) {
            lastWheelTgt = el; lastWheelScroll = n; lastWheelAt = now;
            return true;
          }
        }
      }
      lastWheelTgt = el; lastWheelScroll = found; lastWheelAt = now;
      return false;
    };
    const stop = () => {
      if (raf) { cancelAnimationFrame(raf); raf = 0; }
      run = false; tw = null; last = 0;
      tgt = cur = scrollY;
    };
    const step = now => {
      raf = 0;
      if (skip && skip()) { stop(); return; }
      const dt = Math.min(64, now - (last || now));
      last = now;
      if (tw) {
        const p = Math.min(1, (now - tw.t0) / tw.d), e = p >= 1 ? 1 : 1 - Math.pow(2, -10 * p);
        cur = tw.a + (tw.b - tw.a) * e; tgt = cur;
        if (p >= 1) tw = null;
      } else {
        cur += (tgt - cur) * (1 - Math.pow(.9, dt / 16.67));
        if (Math.abs(tgt - cur) < .4) cur = tgt;
      }
      scrollTo(0, cur);
      run = !!tw || cur !== tgt;
      if (run) raf = requestAnimationFrame(step); else last = 0;
    };
    const kick = () => { run = true; if (!raf) raf = requestAnimationFrame(step); };
    addEventListener("wheel", e => {
      if (e.ctrlKey || e.defaultPrevented || Math.abs(e.deltaX) > Math.abs(e.deltaY)) return;
      if ((skip && skip(e)) || document.querySelector("dialog[open]") || inner(e.target, e.deltaY)) return;
      e.preventDefault();
      if (!run) tgt = cur = scrollY;
      tw = null;
      tgt = Math.max(0, Math.min(max(), tgt + e.deltaY * (e.deltaMode === 1 ? 40 : e.deltaMode === 2 ? innerHeight : 1)));
      kick();
    }, { passive: false });
    // 不是這裡在捲（鍵盤、拖捲軸、程式捲動）：目標跟著現在的位置
    addEventListener("scroll", () => { if (!run) tgt = cur = scrollY; }, { passive: true });
    addEventListener("hashchange", stop);
    addEventListener("resize", () => { lastWheelTgt = null; lastWheelScroll = null; tgt = Math.min(tgt, max()); });
    const to = y => {
      const b = Math.max(0, Math.min(max(), y)), a = scrollY;
      tw = { a, b, t0: performance.now(), d: Math.min(1400, 600 + Math.abs(b - a) * .18) };
      cur = a; kick();
    };
    const toEl = el => to(el.getBoundingClientRect().top + scrollY - (parseFloat(getComputedStyle(el).scrollMarginTop) || 0));
    if (anchors) document.addEventListener("click", e => {
      if (e.defaultPrevented || e.button || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
      const a = e.target.closest && e.target.closest('a[href*="#"]');
      if (!a || a.target) return;
      let u;
      try { u = new URL(a.href, location.href); } catch (err) { return; }
      if (u.origin !== location.origin || u.pathname !== location.pathname || u.search !== location.search || u.hash.length < 2) return;
      let el = null;
      try { el = document.getElementById(decodeURIComponent(u.hash.slice(1))); } catch (err) { return; }
      if (!el || !el.getClientRects().length) return;
      e.preventDefault();
      history.pushState(null, "", u.href); // 用完整網址：頁面有 <base> 時只寫 #id 會跳到別的路徑
      toEl(el);
    });
    smoothApi = { to, toEl, stop };
    return smoothApi;
  }

  // 段落標題進場：英文小標（.home-eyebrow）由左往右劃出來，大標題（h2）從一條看不見的線底下升上來，說明和旁邊的東西最後浮現。
  // sel 是標題區塊的選擇器；巢狀的只算最外層。只有還在畫面下方的才收起來等（一進頁面就看得到的不動）；可重複呼叫，已處理過的會跳過
  let hdIo = null;
  function heads(sel) {
    if (!hasWin || reduce() || !("IntersectionObserver" in window)) return;
    if (!hdIo) hdIo = new IntersectionObserver(es => es.forEach(e => {
      if (!e.isIntersecting) return;
      e.target.classList.add("hd-in");
      hdIo.unobserve(e.target);
    }), { rootMargin: "0px 0px -12% 0px" });
    const vh = innerHeight;
    document.querySelectorAll(sel).forEach(el => {
      if (el._hd || (el.parentElement && el.parentElement.closest(sel))) return;
      const r = el.getBoundingClientRect();
      if (!r.width) return;
      el._hd = 1;
      if (r.top < vh * .88) return;
      const h = el.querySelector("h2");
      if (h && !h.querySelector(".hd-t")) {
        const s = document.createElement("span");
        s.className = "hd-t";
        while (h.firstChild) s.appendChild(h.firstChild);
        h.appendChild(s);
      }
      el.classList.add("hd-pre");
      hdIo.observe(el);
    });
  }

  // 空畫面點擊時從藍玫瑰預設游標飄出 16-bit 像素花瓣（只在電腦滑鼠、未開減少動態效果、且點在非互動空白處時觸發）
  let petalInit = false;
  function rosePetals() {
    if (petalInit || !hasWin || typeof document === "undefined") return;
    if (!window.matchMedia || !matchMedia("(pointer: fine)").matches) return;
    petalInit = true;
    const PETALS = [
      '<svg xmlns="http://www.w3.org/2000/svg" width="14" height="12" viewBox="0 0 7 6" shape-rendering="crispEdges"><rect x="2" y="0" width="3" height="1" fill="#0f172a"/><rect x="1" y="1" width="1" height="1" fill="#0f172a"/><rect x="2" y="1" width="2" height="1" fill="#7dd3fc"/><rect x="4" y="1" width="1" height="1" fill="#02b4f5"/><rect x="5" y="1" width="1" height="1" fill="#0f172a"/><rect x="0" y="2" width="1" height="2" fill="#0f172a"/><rect x="1" y="2" width="1" height="1" fill="#e0f2fe"/><rect x="2" y="2" width="2" height="1" fill="#02b4f5"/><rect x="4" y="2" width="2" height="1" fill="#2563eb"/><rect x="6" y="2" width="1" height="2" fill="#0f172a"/><rect x="1" y="3" width="2" height="1" fill="#02b4f5"/><rect x="3" y="3" width="2" height="1" fill="#1d4ed8"/><rect x="5" y="3" width="1" height="1" fill="#172554"/><rect x="1" y="4" width="1" height="1" fill="#0f172a"/><rect x="2" y="4" width="3" height="1" fill="#1d4ed8"/><rect x="5" y="4" width="1" height="1" fill="#0f172a"/><rect x="2" y="5" width="3" height="1" fill="#0f172a"/></svg>',
      '<svg xmlns="http://www.w3.org/2000/svg" width="12" height="14" viewBox="0 0 6 7" shape-rendering="crispEdges"><rect x="2" y="0" width="2" height="1" fill="#0f172a"/><rect x="1" y="1" width="1" height="1" fill="#0f172a"/><rect x="2" y="1" width="2" height="1" fill="#e0f2fe"/><rect x="4" y="1" width="1" height="1" fill="#0f172a"/><rect x="0" y="2" width="1" height="3" fill="#0f172a"/><rect x="1" y="2" width="2" height="1" fill="#7dd3fc"/><rect x="3" y="2" width="1" height="1" fill="#02b4f5"/><rect x="4" y="2" width="1" height="1" fill="#2563eb"/><rect x="5" y="2" width="1" height="3" fill="#0f172a"/><rect x="1" y="3" width="2" height="1" fill="#02b4f5"/><rect x="3" y="3" width="2" height="1" fill="#1d4ed8"/><rect x="1" y="4" width="1" height="1" fill="#2563eb"/><rect x="2" y="4" width="2" height="1" fill="#1d4ed8"/><rect x="4" y="4" width="1" height="1" fill="#172554"/><rect x="1" y="5" width="1" height="1" fill="#0f172a"/><rect x="2" y="5" width="2" height="1" fill="#172554"/><rect x="4" y="5" width="1" height="1" fill="#0f172a"/><rect x="2" y="6" width="2" height="1" fill="#0f172a"/></svg>',
      '<svg xmlns="http://www.w3.org/2000/svg" width="10" height="10" viewBox="0 0 5 5" shape-rendering="crispEdges"><rect x="2" y="0" width="1" height="1" fill="#0f172a"/><rect x="1" y="1" width="1" height="1" fill="#0f172a"/><rect x="2" y="1" width="1" height="1" fill="#e0f2fe"/><rect x="3" y="1" width="1" height="1" fill="#0f172a"/><rect x="0" y="2" width="1" height="1" fill="#0f172a"/><rect x="1" y="2" width="1" height="1" fill="#7dd3fc"/><rect x="2" y="2" width="1" height="1" fill="#02b4f5"/><rect x="3" y="2" width="1" height="1" fill="#1d4ed8"/><rect x="4" y="2" width="1" height="1" fill="#0f172a"/><rect x="1" y="3" width="1" height="1" fill="#0f172a"/><rect x="2" y="3" width="1" height="1" fill="#2563eb"/><rect x="3" y="3" width="1" height="1" fill="#0f172a"/><rect x="2" y="4" width="1" height="1" fill="#0f172a"/></svg>'
    ];
    const INTERACTIVE = 'a, button, input, textarea, select, option, label, summary, [role="button"], [role="link"], [role="tab"], [role="menuitem"], [role="switch"], [role="checkbox"], [role="slider"], [contenteditable="true"], iframe, video, audio, canvas, dialog, .btn, .vm-block, .song-card, .tcard, .act-card, .gcard, .lyric-line, .row';
    const NON_DEFAULT_CUR = /\b(pointer|text|grab|grabbing|move|not-allowed|zoom-in|zoom-out|crosshair|wait|progress|help|resize)\b/;
    let layer = null;
    let down = null;
    const ensureLayer = () => {
      if (layer && layer.isConnected) return layer;
      if (!document.body) return null;
      layer = document.createElement("div");
      layer.className = "ado-petal-layer";
      layer.setAttribute("aria-hidden", "true");
      document.body.appendChild(layer);
      return layer;
    };
    const isBlank = target => {
      if (!target || target.nodeType !== 1) return false;
      if (target.closest && target.closest(INTERACTIVE)) return false;
      const cur = getComputedStyle(target).cursor || "";
      if (NON_DEFAULT_CUR.test(cur)) return false;
      return true;
    };
    const spawn = (clientX, clientY) => {
      if (reduce()) return;
      const box = ensureLayer();
      if (!box) return;
      // 從預設藍玫瑰游標的花冠中心（相對熱點 2,2 偏移約 +14,+14）飄出
      const cx = clientX + 14;
      const cy = clientY + 14;
      const count = 7 + Math.floor(Math.random() * 3);
      for (let i = 0; i < count; i++) {
        if (box.childElementCount >= 48) box.firstElementChild.remove();
        const el = document.createElement("span");
        el.className = "ado-petal";
        el.innerHTML = PETALS[i % PETALS.length];
        if (!el.animate) { el.remove(); return; }
        const ang = (Math.PI * 2 * i) / count + (Math.random() - 0.5) * 0.7;
        const dist = 16 + Math.random() * 34;
        const sx = cx + (Math.random() - 0.5) * 8;
        const sy = cy + (Math.random() - 0.5) * 8;
        const vx = Math.cos(ang) * dist;
        const vy = Math.sin(ang) * dist * 0.65 - (10 + Math.random() * 20);
        const sway = (Math.random() < 0.5 ? -1 : 1) * (14 + Math.random() * 22);
        const fall = 42 + Math.random() * 48;
        const r0 = (Math.random() - 0.5) * 40;
        const r1 = r0 + (Math.random() < 0.5 ? -1 : 1) * (60 + Math.random() * 90);
        const r2 = r1 + (Math.random() < 0.5 ? -1 : 1) * (50 + Math.random() * 80);
        const sc = 0.85 + Math.random() * 0.4;
        el.style.left = `${sx}px`;
        el.style.top = `${sy}px`;
        box.appendChild(el);
        try {
          const anim = el.animate([
            { transform: `translate(-50%,-50%) translate(0,0) rotate(${r0}deg) scale(${sc * 0.55})`, opacity: 0 },
            { transform: `translate(-50%,-50%) translate(${vx * 0.75}px,${vy}px) rotate(${(r0 + r1) * 0.5}deg) scale(${sc})`, opacity: 1, offset: 0.18 },
            { transform: `translate(-50%,-50%) translate(${vx + sway}px,${vy + fall * 0.42}px) rotate(${r1}deg) scale(${sc},${sc * 0.62})`, opacity: 0.95, offset: 0.55 },
            { transform: `translate(-50%,-50%) translate(${vx - sway * 0.45}px,${vy + fall}px) rotate(${r2}deg) scale(${sc * 0.82})`, opacity: 0 }
          ], { duration: 860 + Math.random() * 420, delay: i * 18, easing: "cubic-bezier(.22,.61,.36,1)", fill: "forwards" });
          anim.onfinish = () => el.remove();
        } catch (e) { el.remove(); }
      }
    };
    addEventListener("pointerdown", e => {
      down = e.button === 0 && e.pointerType !== "touch" ? [e.clientX, e.clientY] : null;
    }, { passive: true });
    addEventListener("click", e => {
      if (!down || e.detail < 1 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
      const dx = e.clientX - down[0], dy = e.clientY - down[1];
      down = null;
      if (dx * dx + dy * dy > 64) return;
      if (window.getSelection && window.getSelection().toString().trim()) return;
      if (!isBlank(e.target)) return;
      spawn(e.clientX, e.clientY);
    });
  }
  if (hasWin && typeof document !== "undefined") {
    if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", rosePetals, { once: true });
    else rosePetals();
  }

  return { SPRING, reduce, pop, countTo, done, announce, seg, reveal, enter, smooth, heads, rosePetals };
});
