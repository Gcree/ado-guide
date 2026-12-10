// 全站微互動：篩選膠囊、頂欄導覽、分段切換的滑動指示；按鈕原地「✓ 已完成」回饋；數字彈跳；區塊捲進畫面時依序浮現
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

  return { SPRING, reduce, pop, countTo, done, announce, seg, reveal };
});
