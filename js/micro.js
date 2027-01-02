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

  // 頂欄導覽的波形：整條導覽底下是一排固定位置的細條，只有波峰附近那幾條看得到；波峰用彈簧滑到目標，
  // 經過的細條依序升起再落下。滑鼠在導覽上時持續起伏，移開後慢慢停住就不再重畫（閒置時不跑 requestAnimationFrame）
  function waveLine(box, cv) {
    const H = 12, PITCH = 5, BAR = 2, ctx = cv.getContext("2d");
    let x = 0, w = 0, tx = 0, tw = 0, vx = 0, vw = 0, amp = 0, energy = 0, hot = false, phase = 0, live = false, raf = 0, last = 0, W = 0, top = null;
    let hoverC = "", pvC = "", carryC = "", tintUntil = 0;
    const KEY = "ado-wave";
    function draw() {
      const dpr = Math.min(3, window.devicePixelRatio || 1), nw = box.clientWidth;
      if (nw !== W || cv.width !== Math.round(nw * dpr)) {
        W = nw; cv.width = Math.round(W * dpr); cv.height = H * dpr;
        cv.style.width = `${W}px`; cv.style.height = `${H}px`;
      }
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      ctx.clearRect(0, 0, W, H);
      ctx.fillStyle = getComputedStyle(cv).color;
      const half = w / 2;
      for (let i = Math.max(0, Math.floor((x - half) / PITCH)); i * PITCH <= Math.min(W, x + half); i++) {
        const cx = i * PITCH + BAR / 2, d = Math.abs(cx - x) / half;
        if (d >= 1) continue;
        const env = Math.cos(d * Math.PI / 2) ** 1.2;
        const osc = .62 + .24 * Math.sin(i * 1.9 - phase) + .14 * Math.sin(i * .83 + phase * .6);
        const h = (H - 1) * env * osc * amp;
        if (h < .4) continue;
        ctx.globalAlpha = Math.min(1, h / 2);
        ctx.fillRect(i * PITCH, (H - h) / 2, BAR, h);
      }
    }
    function step(now) {
      raf = 0;
      const dt = Math.min(.1, (now - (last || now - 16)) / 1000);
      last = now;
      // 接近臨界阻尼的彈簧：先快後慢、途中改目標也不會頓；切小步算，掉幀時也穩
      for (let left = dt; left > 0; left -= .008) {
        const k = Math.min(.008, left);
        vx += ((tx - x) * 130 - vx * 21) * k; x += vx * k;
        vw += ((tw - w) * 130 - vw * 21) * k; w += vw * k;
      }
      const want = hot ? 1 : Math.min(1, Math.abs(vx) / 160);
      energy += (want - energy) * (1 - Math.exp(-dt * (want > energy ? 9 : 4.5)));
      amp += (.78 + .22 * energy - amp) * (1 - Math.exp(-dt * 14));
      phase += dt * 7.5 * energy;
      draw();
      const still = !hot && energy < .03 && Math.abs(tx - x) < .1 && Math.abs(vx) < .5 && Math.abs(tw - w) < .1 && Math.abs(amp - .78) < .012 && now > tintUntil;
      if (still || !cv.offsetParent || document.hidden) last = 0; else raf = requestAnimationFrame(step);
    }
    const wake = () => { if (!raf) raf = requestAnimationFrame(step); };
    function to(cx, width, bottom, hover) {
      // 只有滑鼠移進來、換項、移開才滑動；進頁、字型載入、視窗縮放直接就位畫一次（升起的動畫在 css/14-waveform.css）
      const from = live ? null : carried();
      if (from) { live = true; cv.classList.add("is-carried"); x = from.x; w = from.w; amp = .78; }
      const glide = hover || hot || raf || (from && Math.abs(from.x - cx) > 2);
      tx = cx; tw = width; hot = hover;
      if (top !== bottom) { top = bottom; cv.style.top = `${bottom - H + 1}px`; }
      if (reduce() || !live || !glide) { live = true; x = tx; w = tw; vx = vw = 0; amp = .78; draw(); return; }
      wake();
    }
    // 手燈色：滑過或聚焦一首歌、正在試聽時，波形染成那首的手燈色（歌曲格子上的 --glow）；淺色模式由 --wv-mix 調深
    function tint() {
      const c = hoverC || pvC || carryC, v = c ? `color-mix(in srgb, ${c} var(--wv-mix), var(--text))` : "";
      if (cv.style.getPropertyValue("--wave-c") === v) return;
      if (v) cv.style.setProperty("--wave-c", v); else cv.style.removeProperty("--wave-c");
      if (!live) return;
      if (reduce()) { draw(); return; }
      tintUntil = performance.now() + 480;
      wake();
    }
    const glowAt = e => {
      const el = e.target && e.target.closest && e.target.closest('li[style*="--glow"], a[style*="--glow"]');
      return el ? el.style.getPropertyValue("--glow").trim() : "";
    };
    const onPoint = e => { const c = glowAt(e); if (c !== hoverC) { hoverC = c; tint(); } };
    document.addEventListener("pointerover", onPoint, { passive: true });
    document.addEventListener("focusin", onPoint);
    addEventListener("ado-preview", e => { pvC = (e.detail && e.detail.c) || ""; tint(); });
    // 跨頁接續：離開時記下波峰位置（離畫面右緣多遠，導覽靠右對齊）和歌的顏色，下一頁從那裡滑過來、顏色慢慢退回品牌藍
    addEventListener("pagehide", () => {
      const song = document.body.classList.contains("on-song") && document.getElementById("song");
      const c = hoverC || pvC || (song ? song.style.getPropertyValue("--song-c1").trim() : "");
      const seen = live && cv.offsetParent;
      try { sessionStorage.setItem(KEY, JSON.stringify({ r: seen ? innerWidth - box.getBoundingClientRect().left - x : null, w, c, at: Date.now() })); } catch (e) {}
    });
    function carried() {
      let st = null;
      try { st = JSON.parse(sessionStorage.getItem(KEY) || "null"); sessionStorage.removeItem(KEY); } catch (e) {}
      if (!st || reduce() || !(Date.now() - st.at < 8000)) return null;
      if (st.c) {
        carryC = st.c;
        cv.style.transition = "none"; tint(); void getComputedStyle(cv).color; cv.style.transition = "";
        setTimeout(() => { carryC = ""; tint(); }, 700);
      }
      return st.r != null && st.w > 0 ? { x: innerWidth - st.r - box.getBoundingClientRect().left, w: st.w } : null;
    }
    const repaint = () => { if (live) draw(); };
    new MutationObserver(repaint).observe(document.documentElement, { attributes: true, attributeFilter: ["data-theme", "class"] });
    document.addEventListener("visibilitychange", () => { if (!document.hidden && hot) wake(); });
    return { to };
  }

  // 滑動指示：box 裡選中的那一項（aria-pressed="true" 或 aria-current="page"）底下有一塊會滑過去的指示
  //   mode "pill"：墊在按鈕底下的實心膠囊（分段切換）
  //   mode "ring"：浮在上面的外框，滑動時看得到、到了就淡掉，由選中的膠囊自己的底色接手（篩選膠囊）
  //   mode "line"：一排波形，波峰滑到滑鼠所在那一項，離開回到目前這頁（頂欄導覽，畫法見 waveLine）
  function seg(box, { item, target = el => el, mode = "pill", follow = false } = {}) {
    if (!hasWin || !box || box._seg) return;
    const ind = document.createElement(mode === "line" ? "canvas" : "span");
    ind.className = `seg-ind is-${mode}`;
    ind.setAttribute("aria-hidden", "true");
    box.classList.add("has-seg", `has-seg-${mode}`);
    box.appendChild(ind);
    let placed = false, hovered = null, last = "", fadeT = 0;
    const wave = mode === "line" ? waveLine(box, ind) : null;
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
      const x = p.x, y = p.y, w = tg.offsetWidth, h = tg.offsetHeight;
      if (wave) { ind.style.opacity = "1"; wave.to(x + w / 2, w, y + h, !!hovered); return; }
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
      addEventListener("pageshow", e => { if (e.persisted) { hovered = null; schedule(); } });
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

  // 波形分隔線（頁尾上緣、場館列表的國家標題）：還在畫面下方的先壓平，捲到時長出來；樣式在 css/14-waveform.css
  function waves(sel) {
    if (!hasWin || reduce() || !("IntersectionObserver" in window)) return;
    const io = new IntersectionObserver(es => es.forEach(e => {
      if (!e.isIntersecting) return;
      e.target.classList.add("wv-in");
      io.unobserve(e.target);
    }), { rootMargin: "0px 0px -6% 0px" });
    document.querySelectorAll(sel).forEach(el => {
      if (el._wv || el.getBoundingClientRect().top < innerHeight) return;
      el._wv = 1;
      el.classList.add("wv-pre");
      io.observe(el);
    });
  }

  // 完成時刻：一道波形從 el 上緣中間往兩側展開一次（清單全勾、推薦練習全練過）；樣式在 css/14-waveform.css
  function burst(el) {
    if (!hasWin || !el || reduce()) return;
    const r = el.getBoundingClientRect();
    if (!r.width) return;
    const b = document.createElement("span");
    b.className = "wv-burst";
    b.setAttribute("aria-hidden", "true");
    // 上緣捲到頂欄後面時，改放在看得到的地方
    b.style.cssText = `left:${r.left + scrollX}px;width:${r.width}px;top:${Math.max(r.top, 96) + scrollY}px`;
    document.body.appendChild(b);
    setTimeout(() => b.remove(), 1750);
  }

  // 全套 16-bit 像素游標互動特效（只在電腦滑鼠、未開減少動態效果時啟用）
  // 依目前游標種類觸發對應 16-bit 像素回饋：
  //   - default      空畫面點擊：藍玫瑰花冠飄出 7–9 片像素花瓣
  //   - pointer      點連結／按鈕：Hibana 手燈燈尖迸出青金星芒
  //   - grab/grabbing 抓起與拖曳：黑膠唱片衝擊波紋＋拖曳軌跡飄出音符
  //   - text         點文字輸入框：藍玫瑰花芽微光綻開
  //   - not-allowed  點停用／禁止項：紅光荊棘叉叉短促震顫
  //   - zoom-in      點放大項：青藍像素對焦擴散框
  //   - move/crosshair/wait/progress/help/sing/clap/rose：皆對應專屬像素動畫
  let cursorFxInit = false;
  function cursorFx() {
    if (cursorFxInit || !hasWin || typeof document === "undefined") return;
    if (!window.matchMedia || !matchMedia("(pointer: fine)").matches) return;
    cursorFxInit = true;

    const SPR = {
      petal1: '<svg xmlns="http://www.w3.org/2000/svg" width="14" height="12" viewBox="0 0 7 6" shape-rendering="crispEdges"><rect x="2" y="0" width="3" height="1" fill="#0f172a"/><rect x="1" y="1" width="1" height="1" fill="#0f172a"/><rect x="2" y="1" width="2" height="1" fill="#7dd3fc"/><rect x="4" y="1" width="1" height="1" fill="#02b4f5"/><rect x="5" y="1" width="1" height="1" fill="#0f172a"/><rect x="0" y="2" width="1" height="2" fill="#0f172a"/><rect x="1" y="2" width="1" height="1" fill="#e0f2fe"/><rect x="2" y="2" width="2" height="1" fill="#02b4f5"/><rect x="4" y="2" width="2" height="1" fill="#2563eb"/><rect x="6" y="2" width="1" height="2" fill="#0f172a"/><rect x="1" y="3" width="2" height="1" fill="#02b4f5"/><rect x="3" y="3" width="2" height="1" fill="#1d4ed8"/><rect x="5" y="3" width="1" height="1" fill="#172554"/><rect x="1" y="4" width="1" height="1" fill="#0f172a"/><rect x="2" y="4" width="3" height="1" fill="#1d4ed8"/><rect x="5" y="4" width="1" height="1" fill="#0f172a"/><rect x="2" y="5" width="3" height="1" fill="#0f172a"/></svg>',
      petal2: '<svg xmlns="http://www.w3.org/2000/svg" width="12" height="14" viewBox="0 0 6 7" shape-rendering="crispEdges"><rect x="2" y="0" width="2" height="1" fill="#0f172a"/><rect x="1" y="1" width="1" height="1" fill="#0f172a"/><rect x="2" y="1" width="2" height="1" fill="#e0f2fe"/><rect x="4" y="1" width="1" height="1" fill="#0f172a"/><rect x="0" y="2" width="1" height="3" fill="#0f172a"/><rect x="1" y="2" width="2" height="1" fill="#7dd3fc"/><rect x="3" y="2" width="1" height="1" fill="#02b4f5"/><rect x="4" y="2" width="1" height="1" fill="#2563eb"/><rect x="5" y="2" width="1" height="3" fill="#0f172a"/><rect x="1" y="3" width="2" height="1" fill="#02b4f5"/><rect x="3" y="3" width="2" height="1" fill="#1d4ed8"/><rect x="1" y="4" width="1" height="1" fill="#2563eb"/><rect x="2" y="4" width="2" height="1" fill="#1d4ed8"/><rect x="4" y="4" width="1" height="1" fill="#172554"/><rect x="1" y="5" width="1" height="1" fill="#0f172a"/><rect x="2" y="5" width="2" height="1" fill="#172554"/><rect x="4" y="5" width="1" height="1" fill="#0f172a"/><rect x="2" y="6" width="2" height="1" fill="#0f172a"/></svg>',
      petal3: '<svg xmlns="http://www.w3.org/2000/svg" width="10" height="10" viewBox="0 0 5 5" shape-rendering="crispEdges"><rect x="2" y="0" width="1" height="1" fill="#0f172a"/><rect x="1" y="1" width="1" height="1" fill="#0f172a"/><rect x="2" y="1" width="1" height="1" fill="#e0f2fe"/><rect x="3" y="1" width="1" height="1" fill="#0f172a"/><rect x="0" y="2" width="1" height="1" fill="#0f172a"/><rect x="1" y="2" width="1" height="1" fill="#7dd3fc"/><rect x="2" y="2" width="1" height="1" fill="#02b4f5"/><rect x="3" y="2" width="1" height="1" fill="#1d4ed8"/><rect x="4" y="2" width="1" height="1" fill="#0f172a"/><rect x="1" y="3" width="1" height="1" fill="#0f172a"/><rect x="2" y="3" width="1" height="1" fill="#2563eb"/><rect x="3" y="3" width="1" height="1" fill="#0f172a"/><rect x="2" y="4" width="1" height="1" fill="#0f172a"/></svg>',
      sparkC: '<svg xmlns="http://www.w3.org/2000/svg" width="12" height="12" viewBox="0 0 7 7" shape-rendering="crispEdges"><rect x="3" y="0" width="1" height="1" fill="#0f172a"/><rect x="2" y="1" width="3" height="1" fill="#0f172a"/><rect x="3" y="1" width="1" height="5" fill="#7dd3fc"/><rect x="1" y="2" width="5" height="3" fill="#0f172a"/><rect x="2" y="2" width="3" height="3" fill="#02b4f5"/><rect x="0" y="3" width="1" height="1" fill="#0f172a"/><rect x="6" y="3" width="1" height="1" fill="#0f172a"/><rect x="1" y="3" width="5" height="1" fill="#7dd3fc"/><rect x="3" y="3" width="1" height="1" fill="#ffffff"/><rect x="2" y="5" width="3" height="1" fill="#0f172a"/><rect x="3" y="6" width="1" height="1" fill="#0f172a"/></svg>',
      sparkG: '<svg xmlns="http://www.w3.org/2000/svg" width="12" height="12" viewBox="0 0 7 7" shape-rendering="crispEdges"><rect x="3" y="0" width="1" height="1" fill="#0f172a"/><rect x="2" y="1" width="3" height="1" fill="#0f172a"/><rect x="3" y="1" width="1" height="5" fill="#fef08a"/><rect x="1" y="2" width="5" height="3" fill="#0f172a"/><rect x="2" y="2" width="3" height="3" fill="#fbbf24"/><rect x="0" y="3" width="1" height="1" fill="#0f172a"/><rect x="6" y="3" width="1" height="1" fill="#0f172a"/><rect x="1" y="3" width="5" height="1" fill="#fef08a"/><rect x="3" y="3" width="1" height="1" fill="#ffffff"/><rect x="2" y="5" width="3" height="1" fill="#0f172a"/><rect x="3" y="6" width="1" height="1" fill="#0f172a"/></svg>',
      noteC: '<svg xmlns="http://www.w3.org/2000/svg" width="12" height="14" viewBox="0 0 6 7" shape-rendering="crispEdges"><rect x="2" y="0" width="4" height="3" fill="#0f172a"/><rect x="2" y="2" width="3" height="4" fill="#0f172a"/><rect x="0" y="4" width="5" height="3" fill="#0f172a"/><rect x="3" y="1" width="2" height="1" fill="#7dd3fc"/><rect x="3" y="2" width="1" height="3" fill="#02b4f5"/><rect x="1" y="5" width="3" height="1" fill="#02b4f5"/><rect x="1" y="5" width="1" height="1" fill="#e0f2fe"/></svg>',
      noteG: '<svg xmlns="http://www.w3.org/2000/svg" width="12" height="14" viewBox="0 0 6 7" shape-rendering="crispEdges"><rect x="2" y="0" width="4" height="3" fill="#0f172a"/><rect x="2" y="2" width="3" height="4" fill="#0f172a"/><rect x="0" y="4" width="5" height="3" fill="#0f172a"/><rect x="3" y="1" width="2" height="1" fill="#fef08a"/><rect x="3" y="2" width="1" height="3" fill="#fbbf24"/><rect x="1" y="5" width="3" height="1" fill="#fbbf24"/><rect x="1" y="5" width="1" height="1" fill="#ffffff"/></svg>',
      ring: '<svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 10 10" shape-rendering="crispEdges"><rect x="3" y="0" width="4" height="1" fill="#7dd3fc"/><rect x="1" y="1" width="2" height="1" fill="#02b4f5"/><rect x="7" y="1" width="2" height="1" fill="#02b4f5"/><rect x="0" y="3" width="1" height="4" fill="#7dd3fc"/><rect x="9" y="3" width="1" height="4" fill="#7dd3fc"/><rect x="1" y="8" width="2" height="1" fill="#02b4f5"/><rect x="7" y="8" width="2" height="1" fill="#02b4f5"/><rect x="3" y="9" width="4" height="1" fill="#7dd3fc"/></svg>',
      thornX: '<svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" viewBox="0 0 7 7" shape-rendering="crispEdges"><rect x="0" y="0" width="3" height="3" fill="#0f172a"/><rect x="4" y="0" width="3" height="3" fill="#0f172a"/><rect x="2" y="2" width="3" height="3" fill="#0f172a"/><rect x="0" y="4" width="3" height="3" fill="#0f172a"/><rect x="4" y="4" width="3" height="3" fill="#0f172a"/><rect x="1" y="1" width="1" height="1" fill="#fda4af"/><rect x="5" y="1" width="1" height="1" fill="#f43f5e"/><rect x="2" y="2" width="1" height="1" fill="#f43f5e"/><rect x="4" y="2" width="1" height="1" fill="#f43f5e"/><rect x="3" y="3" width="1" height="1" fill="#ffffff"/><rect x="2" y="4" width="1" height="1" fill="#f43f5e"/><rect x="4" y="4" width="1" height="1" fill="#be123c"/><rect x="1" y="5" width="1" height="1" fill="#f43f5e"/><rect x="5" y="5" width="1" height="1" fill="#be123c"/></svg>',
      zoomBox: '<svg xmlns="http://www.w3.org/2000/svg" width="22" height="22" viewBox="0 0 11 11" shape-rendering="crispEdges"><rect x="0" y="0" width="4" height="1" fill="#0f172a"/><rect x="0" y="0" width="1" height="4" fill="#0f172a"/><rect x="1" y="1" width="3" height="1" fill="#7dd3fc"/><rect x="1" y="1" width="1" height="3" fill="#7dd3fc"/><rect x="7" y="0" width="4" height="1" fill="#0f172a"/><rect x="10" y="0" width="1" height="4" fill="#0f172a"/><rect x="7" y="1" width="3" height="1" fill="#7dd3fc"/><rect x="9" y="1" width="1" height="3" fill="#7dd3fc"/><rect x="0" y="7" width="1" height="4" fill="#0f172a"/><rect x="0" y="10" width="4" height="1" fill="#0f172a"/><rect x="1" y="7" width="1" height="3" fill="#02b4f5"/><rect x="1" y="9" width="3" height="1" fill="#02b4f5"/><rect x="10" y="7" width="1" height="4" fill="#0f172a"/><rect x="7" y="10" width="4" height="1" fill="#0f172a"/><rect x="9" y="7" width="1" height="3" fill="#02b4f5"/><rect x="7" y="9" width="3" height="1" fill="#02b4f5"/></svg>',
      qmark: '<svg xmlns="http://www.w3.org/2000/svg" width="12" height="16" viewBox="0 0 6 8" shape-rendering="crispEdges"><rect x="1" y="0" width="4" height="1" fill="#0f172a"/><rect x="0" y="1" width="6" height="3" fill="#0f172a"/><rect x="2" y="3" width="3" height="3" fill="#0f172a"/><rect x="2" y="6" width="3" height="2" fill="#0f172a"/><rect x="1" y="1" width="4" height="1" fill="#fef08a"/><rect x="1" y="2" width="1" height="1" fill="#fbbf24"/><rect x="4" y="2" width="1" height="1" fill="#fbbf24"/><rect x="3" y="3" width="1" height="2" fill="#fbbf24"/><rect x="3" y="6" width="1" height="1" fill="#fef08a"/></svg>',
      wave: '<svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" viewBox="0 0 7 7" shape-rendering="crispEdges"><rect x="1" y="0" width="3" height="1" fill="#0f172a"/><rect x="3" y="1" width="3" height="2" fill="#0f172a"/><rect x="5" y="3" width="2" height="3" fill="#0f172a"/><rect x="1" y="1" width="3" height="1" fill="#7dd3fc"/><rect x="4" y="2" width="1" height="1" fill="#02b4f5"/><rect x="5" y="3" width="1" height="3" fill="#02b4f5"/></svg>',
      arrowU: '<svg xmlns="http://www.w3.org/2000/svg" width="10" height="10" viewBox="0 0 5 5" shape-rendering="crispEdges"><rect x="2" y="0" width="1" height="1" fill="#0f172a"/><rect x="1" y="1" width="3" height="1" fill="#0f172a"/><rect x="0" y="2" width="5" height="2" fill="#0f172a"/><rect x="2" y="1" width="1" height="1" fill="#ffffff"/><rect x="1" y="2" width="3" height="1" fill="#02b4f5"/></svg>'
    };
    const PETALS = [SPR.petal1, SPR.petal2, SPR.petal3];
    const INTERACTIVE = 'a, button, input, textarea, select, option, label, summary, [role="button"], [role="link"], [role="tab"], [role="menuitem"], [role="switch"], [role="checkbox"], [role="slider"], [contenteditable="true"], iframe, video, audio, canvas, dialog, .btn, .vm-block, .song-card, .tcard, .act-card, .gcard, .lyric-line, .row';
    const CUR_FILE_RE = /(?:cursors|svg)\/([a-z-]+)\.svg/;
    const CUR_KW_RE = /\b(not-allowed|grabbing|grab|zoom-in|crosshair|pointer|text|move|wait|progress|help|default)\b/;

    let layer = null;
    let down = null;
    let dragKind = null;
    let lastDragAt = 0;
    let lastDragPos = null;

    const ensureLayer = () => {
      if (layer && layer.isConnected) return layer;
      if (!document.body) return null;
      layer = document.createElement("div");
      layer.className = "ado-petal-layer";
      layer.setAttribute("aria-hidden", "true");
      document.body.appendChild(layer);
      return layer;
    };

    const emit = (html, x, y, keyframes, opts) => {
      if (reduce()) return;
      const box = ensureLayer();
      if (!box) return;
      while (box.childElementCount >= 56) box.firstElementChild.remove();
      const el = document.createElement("span");
      el.className = "ado-petal";
      el.innerHTML = html;
      if (!el.animate) { el.remove(); return; }
      el.style.left = `${x}px`;
      el.style.top = `${y}px`;
      box.appendChild(el);
      try {
        const anim = el.animate(keyframes, { fill: "forwards", ...opts });
        anim.onfinish = () => el.remove();
        anim.oncancel = () => el.remove();
      } catch (e) { el.remove(); }
    };

    const detectKind = (target, clientX, clientY) => {
      let el = target && target.nodeType === 1 ? target : null;
      // disabled button 在部分瀏覽器會把 pointerdown 送到父層，用座標補查一次最準
      if (document.elementFromPoint && Number.isFinite(clientX) && Number.isFinite(clientY)) {
        const hit = document.elementFromPoint(clientX, clientY);
        if (hit && hit.nodeType === 1) el = hit;
      }
      if (!el) return "default";
      const explicit = el.closest && el.closest("[data-cursor-fx]");
      if (explicit && explicit.dataset.cursorFx) return explicit.dataset.cursorFx;
      if (el.closest && el.closest('[disabled], [aria-disabled="true"]')) return "not-allowed";
      const cur = getComputedStyle(el).cursor || "";
      const mf = cur.match(CUR_FILE_RE);
      if (mf) return mf[1];
      const mk = cur.match(CUR_KW_RE);
      if (mk) return mk[1];
      if (el.closest && el.closest('input[type="text"], input[type="search"], input[type="url"], input[type="email"], textarea, [contenteditable="true"]')) return "text";
      if (el.closest && el.closest('a[href], button, [role="button"], summary, label[for], select')) return "pointer";
      return "default";
    };

    // 1. default / rose：藍玫瑰花冠飄出 16-bit 藍色花瓣
    const burstPetals = (cx, cy, count = 8) => {
      for (let i = 0; i < count; i++) {
        const ang = (Math.PI * 2 * i) / count + (Math.random() - 0.5) * 0.7;
        const dist = 16 + Math.random() * 34;
        const vx = Math.cos(ang) * dist;
        const vy = Math.sin(ang) * dist * 0.65 - (10 + Math.random() * 20);
        const sway = (Math.random() < 0.5 ? -1 : 1) * (14 + Math.random() * 22);
        const fall = 42 + Math.random() * 48;
        const r0 = (Math.random() - 0.5) * 40;
        const r1 = r0 + (Math.random() < 0.5 ? -1 : 1) * (60 + Math.random() * 90);
        const r2 = r1 + (Math.random() < 0.5 ? -1 : 1) * (50 + Math.random() * 80);
        const sc = 0.85 + Math.random() * 0.4;
        emit(PETALS[i % PETALS.length], cx + (Math.random() - 0.5) * 8, cy + (Math.random() - 0.5) * 8, [
          { transform: `translate(-50%,-50%) translate(0,0) rotate(${r0}deg) scale(${sc * 0.55})`, opacity: 0 },
          { transform: `translate(-50%,-50%) translate(${vx * 0.75}px,${vy}px) rotate(${(r0 + r1) * 0.5}deg) scale(${sc})`, opacity: 1, offset: 0.18 },
          { transform: `translate(-50%,-50%) translate(${vx + sway}px,${vy + fall * 0.42}px) rotate(${r1}deg) scale(${sc},${sc * 0.62})`, opacity: 0.95, offset: 0.55 },
          { transform: `translate(-50%,-50%) translate(${vx - sway * 0.45}px,${vy + fall}px) rotate(${r2}deg) scale(${sc * 0.82})`, opacity: 0 }
        ], { duration: 860 + Math.random() * 420, delay: i * 18, easing: "cubic-bezier(.22,.61,.36,1)" });
      }
    };

    // 2. pointer：Hibana キラキラ手燈燈尖青金星芒閃耀
    const burstHibana = (x, y) => {
      emit(SPR.ring, x + 2, y + 2, [
        { transform: "translate(-50%,-50%) scale(0.35)", opacity: 0.95 },
        { transform: "translate(-50%,-50%) scale(1.45)", opacity: 0 }
      ], { duration: 360, easing: "cubic-bezier(.16,1,.3,1)" });
      const n = 6;
      for (let i = 0; i < n; i++) {
        const ang = (Math.PI * 2 * i) / n + (Math.random() - 0.5) * 0.5;
        const d = 14 + Math.random() * 20;
        const tx = Math.cos(ang) * d, ty = Math.sin(ang) * d;
        const sc = 0.65 + Math.random() * 0.45;
        emit(i % 2 === 0 ? SPR.sparkC : SPR.sparkG, x + 2, y + 2, [
          { transform: `translate(-50%,-50%) translate(0,0) scale(${sc * 0.4}) rotate(0deg)`, opacity: 1 },
          { transform: `translate(-50%,-50%) translate(${tx * 0.75}px,${ty * 0.75}px) scale(${sc}) rotate(45deg)`, opacity: 1, offset: 0.45 },
          { transform: `translate(-50%,-50%) translate(${tx}px,${ty}px) scale(0.2) rotate(90deg)`, opacity: 0 }
        ], { duration: 420 + Math.random() * 180, delay: i * 14, easing: "cubic-bezier(.16,1,.3,1)" });
      }
    };

    // 3. grab / grabbing：黑膠抓起脈衝＋拖曳軌跡飄音符
    const burstGrabStart = (x, y) => {
      emit(SPR.ring, x, y, [
        { transform: "translate(-50%,-50%) scale(0.5)", opacity: 0.95 },
        { transform: "translate(-50%,-50%) scale(1.65)", opacity: 0 }
      ], { duration: 420, easing: "cubic-bezier(.16,1,.3,1)" });
      for (let i = 0; i < 4; i++) {
        const ang = -Math.PI * 0.85 + (Math.PI * 0.7 * i) / 3 + (Math.random() - 0.5) * 0.25;
        const tx = Math.cos(ang) * (18 + Math.random() * 14);
        const ty = Math.sin(ang) * (18 + Math.random() * 14) - 8;
        emit(i % 2 === 0 ? SPR.noteC : SPR.noteG, x, y, [
          { transform: "translate(-50%,-50%) scale(0.5)", opacity: 0 },
          { transform: `translate(-50%,-50%) translate(${tx * 0.6}px,${ty * 0.6}px) scale(0.95)`, opacity: 1, offset: 0.3 },
          { transform: `translate(-50%,-50%) translate(${tx}px,${ty - 10}px) scale(0.75)`, opacity: 0 }
        ], { duration: 640 + Math.random() * 180, delay: i * 35, easing: "cubic-bezier(.22,.61,.36,1)" });
      }
    };
    const emitDragTrail = (x, y) => {
      const tx = (Math.random() - 0.5) * 20;
      const ty = -(14 + Math.random() * 18);
      const spr = Math.random() < 0.55 ? SPR.noteC : Math.random() < 0.85 ? SPR.noteG : SPR.sparkC;
      emit(spr, x + (Math.random() - 0.5) * 10, y + (Math.random() - 0.5) * 10, [
        { transform: "translate(-50%,-50%) scale(0.55)", opacity: 0.9 },
        { transform: `translate(-50%,-50%) translate(${tx}px,${ty}px) scale(0.9) rotate(${(Math.random() - 0.5) * 30}deg)`, opacity: 0 }
      ], { duration: 560, easing: "ease-out" });
    };

    // 4. text：花莖 I-Beam 輕點喚醒花芽微光（克制不遮字）
    const burstText = (x, y) => {
      for (let i = 0; i < 3; i++) {
        const tx = (i - 1) * 12 + (Math.random() - 0.5) * 4;
        const ty = -(10 + Math.random() * 12);
        emit(i === 1 ? SPR.petal3 : SPR.sparkC, x, y - 4, [
          { transform: "translate(-50%,-50%) scale(0.4)", opacity: 0 },
          { transform: `translate(-50%,-50%) translate(${tx * 0.6}px,${ty * 0.6}px) scale(0.85)`, opacity: 0.95, offset: 0.35 },
          { transform: `translate(-50%,-50%) translate(${tx}px,${ty}px) scale(0.5)`, opacity: 0 }
        ], { duration: 460, delay: i * 30, easing: "ease-out" });
      }
    };

    // 5. not-allowed：荊棘紅光叉叉短促左右震顫
    const burstDeny = (x, y) => {
      emit(SPR.thornX, x, y, [
        { transform: "translate(-50%,-50%) translateX(0) scale(0.75)", opacity: 1 },
        { transform: "translate(-50%,-50%) translateX(-7px) scale(1.1)", opacity: 1, offset: 0.2 },
        { transform: "translate(-50%,-50%) translateX(7px) scale(1.1)", opacity: 1, offset: 0.45 },
        { transform: "translate(-50%,-50%) translateX(-4px) scale(1)", opacity: 0.85, offset: 0.7 },
        { transform: "translate(-50%,-50%) translateX(0) scale(0.7)", opacity: 0 }
      ], { duration: 420, easing: "ease-in-out" });
    };

    // 6. zoom-in：藍晶放大鏡像素對焦擴散框
    const burstZoom = (x, y) => {
      for (let i = 0; i < 2; i++) {
        emit(SPR.zoomBox, x, y, [
          { transform: `translate(-50%,-50%) scale(${0.45 + i * 0.2})`, opacity: 0.95 },
          { transform: `translate(-50%,-50%) scale(${1.55 + i * 0.35})`, opacity: 0 }
        ], { duration: 420, delay: i * 90, easing: "cubic-bezier(.16,1,.3,1)" });
      }
    };

    // 7. move：四向藍玫瑰小箭頭向外彈射
    const burstMove = (x, y) => {
      const dirs = [[0, -22, 0], [22, 0, 90], [0, 22, 180], [-22, 0, 270]];
      dirs.forEach(([dx, dy, rot]) => {
        emit(SPR.arrowU, x, y, [
          { transform: `translate(-50%,-50%) translate(0,0) rotate(${rot}deg) scale(0.6)`, opacity: 1 },
          { transform: `translate(-50%,-50%) translate(${dx}px,${dy}px) rotate(${rot}deg) scale(1.05)`, opacity: 0 }
        ], { duration: 440, easing: "cubic-bezier(.16,1,.3,1)" });
      });
    };

    // 8. crosshair：舞台追光準星鎖定收縮脈衝
    const burstCrosshair = (x, y) => {
      emit(SPR.zoomBox, x, y, [
        { transform: "translate(-50%,-50%) scale(1.65) rotate(0deg)", opacity: 0.9 },
        { transform: "translate(-50%,-50%) scale(0.45) rotate(45deg)", opacity: 1, offset: 0.65 },
        { transform: "translate(-50%,-50%) scale(0.25) rotate(45deg)", opacity: 0 }
      ], { duration: 420, easing: "cubic-bezier(.22,1,.36,1)" });
      emit(SPR.sparkC, x, y, [
        { transform: "translate(-50%,-50%) scale(0.3)", opacity: 1 },
        { transform: "translate(-50%,-50%) scale(1.2)", opacity: 0 }
      ], { duration: 360, delay: 140, easing: "ease-out" });
    };

    // 9. wait / progress：鳥籠／背景處理飄出音符
    const burstNotes = (x, y) => {
      for (let i = 0; i < 4; i++) {
        const tx = (i - 1.5) * 14 + (Math.random() - 0.5) * 6;
        const ty = -(22 + Math.random() * 20);
        emit(i % 2 === 0 ? SPR.noteG : SPR.noteC, x + 6, y + 6, [
          { transform: "translate(-50%,-50%) scale(0.5)", opacity: 0 },
          { transform: `translate(-50%,-50%) translate(${tx * 0.5}px,${ty * 0.5}px) scale(1)`, opacity: 1, offset: 0.3 },
          { transform: `translate(-50%,-50%) translate(${tx}px,${ty}px) scale(0.8)`, opacity: 0 }
        ], { duration: 760, delay: i * 65, easing: "ease-out" });
      }
    };

    // 10. help：金黃問號氣泡彈跳
    const burstHelp = (x, y) => {
      emit(SPR.qmark, x + 12, y + 4, [
        { transform: "translate(-50%,-50%) translateY(6px) scale(0.5)", opacity: 0 },
        { transform: "translate(-50%,-50%) translateY(-16px) scale(1.15)", opacity: 1, offset: 0.35 },
        { transform: "translate(-50%,-50%) translateY(-24px) scale(0.95)", opacity: 0 }
      ], { duration: 680, easing: "cubic-bezier(.34,1.56,.64,1)" });
      emit(SPR.sparkC, x + 20, y - 4, [
        { transform: "translate(-50%,-50%) scale(0.4)", opacity: 1 },
        { transform: "translate(-50%,-50%) translate(8px,-10px) scale(0.9)", opacity: 0 }
      ], { duration: 480, delay: 60, easing: "ease-out" });
    };

    // 11. sing：復古麥克風發射青藍音波與音符
    const burstSing = (x, y) => {
      for (let i = 0; i < 2; i++) {
        emit(SPR.wave, x + 10, y - 2, [
          { transform: "translate(-50%,-50%) translate(0,0) scale(0.55)", opacity: 0.95 },
          { transform: `translate(-50%,-50%) translate(${16 + i * 10}px,${-(14 + i * 8)}px) scale(${1.15 + i * 0.25})`, opacity: 0 }
        ], { duration: 540, delay: i * 95, easing: "ease-out" });
      }
      burstNotes(x + 6, y - 4);
    };

    // 12. clap：雙 Hibana 手燈交叉金色拍點星芒爆發
    const burstClap = (x, y) => {
      for (let i = 0; i < 7; i++) {
        const ang = -Math.PI + (Math.PI * i) / 6 + (Math.random() - 0.5) * 0.2;
        const d = 18 + Math.random() * 20;
        emit(i % 3 === 0 ? SPR.sparkC : SPR.sparkG, x, y - 4, [
          { transform: "translate(-50%,-50%) scale(0.4)", opacity: 1 },
          { transform: `translate(-50%,-50%) translate(${Math.cos(ang) * d}px,${Math.sin(ang) * d - 6}px) scale(1.1) rotate(90deg)`, opacity: 0 }
        ], { duration: 500 + Math.random() * 140, delay: i * 18, easing: "cubic-bezier(.16,1,.3,1)" });
      }
    };

    const triggerImmediate = (kind, x, y) => {
      if (kind === "pointer") burstHibana(x, y);
      else if (kind === "grab" || kind === "grabbing") burstGrabStart(x, y);
      else if (kind === "text") burstText(x, y);
      else if (kind === "not-allowed") burstDeny(x, y);
      else if (kind === "zoom-in") burstZoom(x, y);
      else if (kind === "move") burstMove(x, y);
      else if (kind === "crosshair") burstCrosshair(x, y);
      else if (kind === "wait" || kind === "progress") burstNotes(x, y);
      else if (kind === "help") burstHelp(x, y);
      else if (kind === "sing") burstSing(x, y);
      else if (kind === "clap") burstClap(x, y);
      else if (kind === "rose") burstPetals(x + 10, y + 10, 11);
    };

    addEventListener("pointerdown", e => {
      if (e.button !== 0 || e.pointerType === "touch") { down = null; dragKind = null; return; }
      const kind = detectKind(e.target, e.clientX, e.clientY);
      down = { x: e.clientX, y: e.clientY, kind };
      if (kind !== "default") triggerImmediate(kind, e.clientX, e.clientY);
      if (kind === "grab" || kind === "grabbing" || kind === "move") {
        dragKind = kind;
        lastDragAt = performance.now();
        lastDragPos = [e.clientX, e.clientY];
      } else {
        dragKind = null;
      }
    }, { passive: true, capture: true });

    addEventListener("pointermove", e => {
      if (!dragKind || !(e.buttons & 1) || e.pointerType === "touch") return;
      const now = performance.now();
      if (now - lastDragAt < 85) return;
      const dx = e.clientX - lastDragPos[0], dy = e.clientY - lastDragPos[1];
      if (dx * dx + dy * dy < 625) return;
      lastDragAt = now;
      lastDragPos = [e.clientX, e.clientY];
      if (dragKind === "move") burstMove(e.clientX, e.clientY);
      else emitDragTrail(e.clientX, e.clientY);
    }, { passive: true });

    const endDrag = e => {
      if (!dragKind) return;
      if (dragKind === "grab" || dragKind === "grabbing") {
        emitDragTrail(e.clientX, e.clientY);
      }
      dragKind = null;
    };
    addEventListener("pointerup", endDrag, { passive: true });
    addEventListener("pointercancel", () => { dragKind = null; }, { passive: true });

    // 預設藍玫瑰游標只在「空畫面輕點（非互動、非拖曳反白）」時飄出藍玫瑰花瓣
    addEventListener("click", e => {
      if (!down || e.detail < 1 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
      const dx = e.clientX - down.x, dy = e.clientY - down.y;
      const kind = down.kind;
      down = null;
      if (kind !== "default") return;
      if (dx * dx + dy * dy > 64) return;
      if (window.getSelection && window.getSelection().toString().trim()) return;
      if (e.target && e.target.closest && e.target.closest(INTERACTIVE)) return;
      burstPetals(e.clientX + 14, e.clientY + 14, 7 + Math.floor(Math.random() * 3));
    });
  }
  if (hasWin && typeof document !== "undefined") {
    if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", cursorFx, { once: true });
    else cursorFx();
  }

  return { SPRING, reduce, pop, countTo, done, announce, seg, reveal, enter, smooth, heads, waves, burst, cursorFx, rosePetals: cursorFx };
});
