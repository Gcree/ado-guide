// 首頁主視覺模組：CD 圖示元件、斜線 MV 輪播（#glassStage）、新手須知 3D 輪播（#homeNotes [data-hnc]）、
// 以及主視覺右上角的巡演開演倒數膠囊（#tourCd）。
(function (root, factory) {
  if (typeof define === "function" && define.amd) {
    define([], factory);
  } else if (typeof module === "object" && module.exports) {
    module.exports = factory();
  } else {
    root.ADO_HOME_HERO = factory();
  }
})(typeof globalThis !== "undefined" ? globalThis : typeof self !== "undefined" ? self : this, function () {
  "use strict";

  function createHomeHero(deps) {
    const {
      SONGS, homeV, songV, reduce, T, esc, penOf, PENC,
      tapPlay, route, setQuietNav
    } = deps;

    // ── CD 本體：首頁書架滑過時抽出的 CD、歌曲頁標題旁的小唱片共用 ──
    const inks = s => {
      const { keys } = penOf(s);
      const cs = keys.filter(k => k !== "彩").map(k => PENC[k][1]);
      const rb = keys.includes("彩");
      return [cs[0] || (rb ? "#ff7ab8" : "#5fd4ff"), cs[1] || (rb ? "#5fd4ff" : "#c9d3e3")];
    };
    let moldN = 0;
    window.ADO_CD = s => {
      const [p1, p2] = inks(s), id = `cd-mold-${++moldN}`;
      return `<span class="cd" style="--p1:${p1};--p2:${p2}"><span class="cd-face"></span><span class="cd-rain"></span><span class="cd-spin"><svg class="cd-mold" viewBox="0 0 100 100" aria-hidden="true">`
        + `<path id="${id}" d="M50 50m-10.6 0a10.6 10.6 0 1 1 21.2 0a10.6 10.6 0 1 1 -21.2 0" fill="none"/><text><textPath href="#${id}">ADO · ${esc(s.ja)} · 応援 ·</textPath></text></svg></span></span>`;
    };

    let heroShow = () => {};

    // ── 首頁主視覺：斜線輪播（#glassStage） ──
    if (document.getElementById("glassStage")) {
      const N = 10, POOL = SONGS.filter(s => s.yt && !s.hold && !s.cover && !s.collab && !s.upcoming);
      const hero = document.querySelector(".hero"), stage = document.getElementById("glassStage"), list = document.getElementById("glass"), goBtn = document.getElementById("glassGo"), goT = document.getElementById("glassGoT"), heroField = document.getElementById("heroSearch"), qIn = document.getElementById("q");
      // 斜線方向（往右下）；尺寸都以正中間那張的邊長 card 為單位：旁邊那張的距離、堆疊間距、往鏡頭靠近多少
      const UX = .848, UY = .53, TURN = 15, GROW = .1, TILT = 6, SP = 1.067, ST = .267, DEPTH = .3;
      const STEP_MS = 900, HOLD_MS = 1400;
      let picks = [], cards = [], card = 300, t = 0, tw = null, raf = 0, built = false, busy = false, waitT = 0;
      const wrap = o => ((o % N) + N * 1.5) % N - N / 2;
      const cur = () => ((Math.round(tw ? tw.to : t) % N) + N) % N;

      // 縮圖先用中尺寸 WebP（快、體積省約 40%），靠近中間才換高解析 WebP；YouTube 沒有高解析時回 120×90 的灰圖，就留在中尺寸
      const isBot = /Googlebot|Google-InspectionTool|Storebot-Google|AdsBot-Google|Mediapartners-Google|bingbot|Applebot|YandexBot|DuckDuckBot|Baiduspider/i.test(navigator.userAgent || "");
      const hiRes = li => {
        if (li._hi || isBot) return;
        li._hi = true;
        const probe = new Image();
        probe.onload = () => { if (probe.naturalWidth >= 200) li.querySelector("img").src = probe.src; };
        probe.src = `https://i.ytimg.com/vi_webp/${li._song.yt}/maxresdefault.webp`;
      };
      function build() {
        picks = [...POOL].sort(() => Math.random() - .5).slice(0, N);
        list.innerHTML = "";
        cards = picks.map((s, i) => {
          const li = document.createElement("li");
          li.className = "glass-card";
          li.setAttribute("aria-roledescription", T("投影片"));
          li.setAttribute("aria-label", T("第 {0}／{1} 首", i + 1, N));
          const imgAttrs = i === 0 ? ' fetchpriority="high"' : (i >= 3 && i <= N - 3 ? ' loading="lazy"' : "");
          li.innerHTML = `<a href="song/${s.id}/" data-glass="${s.id}" draggable="false" aria-label="${esc(T("{0}，打開應援頁", s.ja))}"><img src="https://i.ytimg.com/vi_webp/${s.yt}/mqdefault.webp" alt="" width="320" height="180" decoding="async"${imgAttrs} draggable="false"><span class="glass-sheen" aria-hidden="true"></span></a>`;
          li._song = s;
          li._a = li.firstElementChild;
          li._img = li._a.firstElementChild;
          list.append(li);
          return li;
        });
        built = true;
        t = 0; tw = null;
        measure(); paint(); settle();
      }
      // 卡片邊長跟著舞台大小：寬的 27%（手機 40%）、高的 42%，取小的
      function measure() {
        // 頂欄直接蓋在主視覺上（不佔位置）：主視覺往上拉到頁面最頂端（--hero-pull），撐滿一整個畫面；
        // --bar-h 是頂欄高度，右上角的倒數膠囊、手機版的標題從頂欄底下開始排
        hero.style.setProperty("--hero-pull", "0px");
        const natTop = Math.round(hero.getBoundingClientRect().top + scrollY), barEl = document.getElementById("bar");
        hero.style.setProperty("--hero-pull", natTop + "px");
        hero.style.setProperty("--hero-top", "0px");
        if (barEl) hero.style.setProperty("--bar-h", Math.round(barEl.getBoundingClientRect().bottom) + "px");
        hero.style.setProperty("--sbw", Math.max(0, innerWidth - document.documentElement.clientWidth) + "px");
        const w = stage.clientWidth, h = stage.clientHeight;
        card = Math.round(Math.max(140, Math.min(300, w * (w < 700 ? .4 : .27), h * .42)));
        list.style.setProperty("--card", card + "px");
      }
      // 依目前位置 t（移動中是小數）擺每一張
      function paint() {
        const vel = tw ? Math.max(0, 1 - (performance.now() - tw.start) / tw.dur) : 0;
        cards.forEach((li, i) => {
          const o = wrap(i - t), a = Math.abs(o), sg = o < 0 ? -1 : 1;
          if (a >= 3.9) {
            li.style.visibility = "hidden";
            li.style.opacity = "0";
            if (li._img) { li._img.style.filter = ""; li._img.style.transform = ""; }
            li.classList.remove("is-on");
            return;
          }
          const dist = sg * (Math.min(a, 1) * SP + Math.max(0, a - 1) * ST) * card;
          const d = Math.min(1, Math.max(0, a - .6) / 1.4);
          const h = reduce ? 0 : d * 6 + vel * Math.min(a, 1) * 5;
          const blur = reduce ? 0 : Math.max(0, a - 1.2) * 1.3 + vel * .8 * Math.min(a, 1);
          li.style.visibility = "";
          li.style.transform = `perspective(${(card * 3.67).toFixed(0)}px) translate3d(${(dist * UX).toFixed(1)}px, ${(dist * UY).toFixed(1)}px, ${(DEPTH * card * a).toFixed(1)}px) `
            + `rotate3d(${(-UY * sg).toFixed(3)}, ${(UX * sg).toFixed(3)}, 0, ${(TILT * Math.min(a, 2.5)).toFixed(2)}deg) rotate(${(sg * TURN * a).toFixed(2)}deg) scale(${(1 + GROW * a).toFixed(3)})`;
          li.style.opacity = Math.max(0, Math.min(1, (3.9 - a) / .6)).toFixed(3);
          li.style.zIndex = String(100 + Math.round(a * 100));
          // 紫青色偏由 .glass-sheen 內光 inset box-shadow 畫在圓角內，blur/saturate 掛在內層 <img>（被 <a> overflow:hidden 裁切），徹底避免 iOS Safari 3D 透視圖層 ClampToEdge 紫紅破圖斜線
          const ca = reduce || d < .01 ? 0 : .75 * d;
          li.style.setProperty("--hx", ca ? `${h.toFixed(1)}px` : "0px");
          li.style.setProperty("--hy", ca ? `${(h * .4).toFixed(1)}px` : "0px");
          li.style.setProperty("--ca", ca ? ca.toFixed(2) : "0");
          if (li._img) {
            if (d < .01 && blur < .05) {
              li._img.style.filter = "";
              li._img.style.transform = "";
            } else {
              li._img.style.filter = `blur(${blur.toFixed(2)}px) saturate(${(1 + d * .35).toFixed(2)})`;
              li._img.style.transform = blur >= .05 ? `scale(${(1 + blur * .025).toFixed(3)})` : "";
            }
          }
          li.style.setProperty("--sheen", (d * .7).toFixed(3));
          li.classList.toggle("is-on", a < .2);
          // 手機版（卡片 ≤ 200px）只升正中間那張高解析，桌面版升正中間與相鄰未模糊的卡片
          if (a < (card <= 200 ? .5 : 1.2)) hiRes(li);
        });
      }
      const syncGoWidth = () => {
        const w = goBtn.offsetWidth;
        if (w) heroField.style.setProperty("--go-w", w + "px");
      };
      if (window.ResizeObserver && goBtn && heroField) {
        new ResizeObserver(es => {
          const boxSize = es[0].borderBoxSize;
          const w = Math.round(boxSize && boxSize[0] ? boxSize[0].inlineSize : es[0].contentRect.width);
          if (w) heroField.style.setProperty("--go-w", w + "px");
        }).observe(goBtn);
      }
      // 停下來以後：只有正中間那張可以 Tab 到；搜尋欄右端的「練這首」換成這首
      function settle() {
        const c = cur(), s = picks[c];
        if (!s) return;
        cards.forEach((li, i) => {
          const on = i === c;
          li.setAttribute("aria-hidden", String(!on));
          li.querySelector("a").tabIndex = on ? 0 : -1;
        });
        goBtn.href = `song/${s.id}/`;
        goBtn.dataset.id = s.id;
        goBtn.setAttribute("aria-label", T("練這首〈{0}〉", s.ja));
        if (goT.textContent !== s.ja) {
          goT.textContent = s.ja;
          goT.lang = "ja";
          goBtn.title = s.ja;
          if (!reduce) goT.animate([{ transform: "translateY(35%)", filter: "blur(3px)" }, { transform: "none", filter: "none" }], { duration: 320, easing: "cubic-bezier(.05, .7, .1, 1)" });
        }
        if (!window.ResizeObserver) requestAnimationFrame(syncGoWidth);
      }
      function frame(now) {
        raf = 0;
        if (tw) {
          const p = Math.min(1, (now - tw.start) / tw.dur);
          t = tw.from + (tw.to - tw.from) * (1 - Math.pow(1 - p, 4));
          if (p >= 1) { t = tw.to; tw = null; settle(); }
          paint();
        }
        if (tw) raf = requestAnimationFrame(frame);
      }
      function goTo(target) {
        if (!built || busy) return;
        waitT = performance.now();
        if (reduce) { tw = null; t = target; paint(); settle(); return; }
        const k = Math.min(2, .7 + .3 * Math.abs(target - t));
        tw = { from: t, to: target, start: performance.now(), dur: STEP_MS * k };
        if (!raf) raf = requestAnimationFrame(frame);
      }
      const go = d => goTo(Math.round(tw ? tw.to : t) + d);

      // 自動輪播：首頁看得到、舞台在畫面裡、焦點不在舞台裡、沒在拖、沒按空白鍵暫停，才會自己走
      let paused = reduce, focused = false, inView = false, auto = 0;
      const autoOn = () => !paused && !focused && inView && !drag && !busy && !homeV.hidden && !document.hidden && document.activeElement !== qIn;
      function syncAuto() {
        clearInterval(auto);
        if (autoOn()) auto = setInterval(() => { if (autoOn() && !tw && performance.now() - waitT >= HOLD_MS) go(1); }, 200);
      }
      new IntersectionObserver(([e]) => { inView = e.isIntersecting; syncAuto(); }).observe(stage);
      document.addEventListener("visibilitychange", syncAuto);
      if (qIn) {
        qIn.addEventListener("focus", syncAuto);
        qIn.addEventListener("blur", syncAuto);
      }
      stage.addEventListener("focusin", () => { focused = true; syncAuto(); });
      stage.addEventListener("focusout", e => { if (!stage.contains(e.relatedTarget)) { focused = false; syncAuto(); } });
      stage.addEventListener("keydown", e => {
        if (e.key === " ") { e.preventDefault(); paused = !paused; syncAuto(); return; }
        const d = { ArrowRight: 1, ArrowDown: 1, ArrowLeft: -1, ArrowUp: -1 }[e.key];
        if (!d) return;
        e.preventDefault(); e.stopPropagation();
        go(d);
        settle();
        cards[cur()].querySelector("a").focus({ preventScroll: true });
      });
      let wheelAcc = 0, wheelAt = 0;
      stage.addEventListener("wheel", e => {
        if (Math.abs(e.deltaX) <= Math.abs(e.deltaY)) return;
        e.preventDefault();
        wheelAcc += e.deltaX;
        const now = performance.now();
        if (Math.abs(wheelAcc) > 40 && now - wheelAt > 260) { go(Math.sign(wheelAcc)); wheelAcc = 0; wheelAt = now; }
      }, { passive: false });

      let drag = null, swallowClick = false;
      stage.addEventListener("pointerdown", e => {
        if (!built || busy || e.button !== 0) return;
        drag = { x: e.clientX, y: e.clientY, t0: t, on: false, id: e.pointerId, lt: t, lw: performance.now(), v: 0 };
      });
      stage.addEventListener("pointermove", e => {
        if (!drag || e.pointerId !== drag.id) return;
        const dx = e.clientX - drag.x, dy = e.clientY - drag.y;
        if (!drag.on) {
          if (Math.abs(dx) < 8 || Math.abs(dx) < Math.abs(dy) * .8) { if (Math.abs(dy) > 12) drag = null; return; }
          drag.on = true; drag.t0 = t; tw = null;
          try { stage.setPointerCapture(e.pointerId); } catch (err) {}
          stage.classList.add("is-drag"); syncAuto();
        }
        const nt = drag.t0 - (dx * UX + dy * UY) / (SP * card * .9), now = performance.now();
        drag.v = drag.v * .6 + ((nt - drag.lt) / Math.max(.001, (now - drag.lw) / 1000)) * .4;
        drag.lt = nt; drag.lw = now; t = nt;
        paint();
      });
      const endDrag = e => {
        if (!drag) return;
        const d = drag; drag = null;
        stage.classList.remove("is-drag");
        if (!d.on) { syncAuto(); return; }
        swallowClick = true; setTimeout(() => { swallowClick = false; }, 300);
        try { if (e && e.pointerId != null && stage.hasPointerCapture(e.pointerId)) stage.releasePointerCapture(e.pointerId); } catch (err) {}
        goTo(Math.round(t + Math.max(-3, Math.min(3, d.v * .14))));
        syncAuto();
      };
      stage.addEventListener("pointerup", endDrag);
      stage.addEventListener("pointercancel", endDrag);

      const open = (li, kb) => { tapPlay(li._song); launch(li, kb); };
      list.addEventListener("click", e => {
        const a = e.target.closest("a[data-glass]");
        if (!a || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || e.button !== 0) return;
        e.preventDefault();
        if (swallowClick || busy) return;
        const li = a.parentElement, i = cards.indexOf(li), o = wrap(i - t);
        if (Math.abs(o) > .3) { goTo(Math.round(t + o)); return; }
        open(li, e.detail === 0);
      });
      goBtn.addEventListener("click", e => {
        if (!built || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || e.button !== 0) return;
        e.preventDefault();
        if (busy) return;
        const i = Math.max(0, picks.findIndex(s => s.id === goBtn.dataset.id));
        if (tw || Math.abs(wrap(i - t)) > .01) { tw = null; t = Math.round(t + wrap(i - t)); paint(); settle(); }
        open(cards[i], e.detail === 0);
      });

      // 正中間那張放大成歌曲頁的影片框：首頁淡掉 → 換頁 → 替身從卡片的位置飛到影片框，落地後淡掉
      async function launch(li, kb) {
        const s = li._song;
        if (reduce) { location.hash = s.id; return; }
        busy = true; syncAuto();
        const img = li._img || li.querySelector("img"), from = (li._a || img).getBoundingClientRect();
        const ghost = Object.assign(document.createElement("div"), { className: "arc-fly" });
        Object.assign(ghost.style, { left: from.left + "px", top: from.top + "px", width: from.width + "px", height: from.height + "px" });
        const gi = new Image(); gi.src = img.currentSrc || img.src; gi.alt = ""; ghost.append(gi);
        document.body.append(ghost);
        const r0 = parseFloat(getComputedStyle(img).borderTopLeftRadius) || 0;
        let fades = [];
        try {
          li.style.visibility = "hidden";
          fades = [homeV, document.getElementById("bar")].map(el => el.animate([{ opacity: 1 }, { opacity: 0 }], { duration: 200, easing: "cubic-bezier(.3, 0, 1, 1)", fill: "forwards" }));
          await Promise.all(fades.map(f => f.finished.catch(() => {})));
          if (location.hash.slice(1) === s.id) route();
          else {
            const routed = new Promise(r => addEventListener("hashchange", r, { once: true }));
            setQuietNav(true);
            location.hash = s.id;
            await routed;
          }
          fades.forEach(f => { try { f.cancel(); } catch (err) {} });
          fades = [];
          const screen = document.getElementById("screen"), to = screen.getBoundingClientRect();
          screen.style.visibility = "hidden";
          if (songV) songV.animate([{ opacity: 0 }, { opacity: 1 }], { duration: 360, delay: 80, easing: "cubic-bezier(.05, .7, .1, 1)", fill: "backwards" });
          const radius = parseFloat(getComputedStyle(screen).borderTopLeftRadius) || 0;
          await ghost.animate([
            { transform: "none", borderRadius: `${r0}px` },
            { transform: `translate(${to.left - from.left}px, ${to.top - from.top}px) scale(${to.width / from.width}, ${to.height / from.height})`, borderRadius: `${radius * from.width / to.width}px / ${radius * from.height / to.height}px` }
          ], { duration: 560, easing: "cubic-bezier(.25, .35, .2, 1)", fill: "forwards" }).finished.catch(() => {});
          screen.style.visibility = "";
          await ghost.animate([{ opacity: 1 }, { opacity: 0 }], { duration: 160, easing: "ease-out", fill: "forwards" }).finished.catch(() => {});
          if (kb) document.querySelector(".songbar a.ib")?.focus({ preventScroll: true });
        } finally {
          fades.forEach(f => { try { f.cancel(); } catch (err) {} });
          const screen = document.getElementById("screen");
          if (screen) screen.style.visibility = "";
          ghost.remove();
          li.style.visibility = "";
          busy = false;
          syncAuto();
        }
      }

      heroShow = () => { if (!built) build(); else { measure(); paint(); } syncAuto(); };
      let rw = innerWidth, rh = innerHeight;
      addEventListener("resize", () => {
        if (!built || (Math.abs(innerWidth - rw) < 20 && Math.abs(innerHeight - rh) < 60)) return;
        rw = innerWidth; rh = innerHeight;
        if (!homeV.hidden) { measure(); paint(); }
      });
    }

    // ── 首頁新手須知 3D 輪播（#homeNotes [data-hnc]） ──
    {
      const notesRoot = document.querySelector("#homeNotes [data-hnc]");
      if (notesRoot) {
        const stage = notesRoot.querySelector(".hnc-stage");
        const slides = [...notesRoot.querySelectorAll(".hnc-slide")];
        const dots = [...notesRoot.querySelectorAll(".hnc-dot[data-hnc-to]")];
        const n = slides.length;
        if (n > 0) {
          let cur = 0;
          const posOf = i => {
            const half = Math.floor(n / 2);
            let d = (i - cur) % n;
            if (d > half) d -= n;
            if (d < -half) d += n;
            return d === 0 ? "center" : d === -1 ? "prev" : d === 1 ? "next" : d < -1 ? "far-l" : "far-r";
          };
          const sync = () => {
            slides.forEach((el, i) => {
              const p = posOf(i);
              const active = p === "center";
              el.dataset.pos = p;
              el.querySelectorAll("a, input").forEach(ctrl => {
                if (active) ctrl.removeAttribute("tabindex");
                else ctrl.setAttribute("tabindex", "-1");
              });
            });
            dots.forEach((dot, i) => dot.setAttribute("aria-selected", i === cur ? "true" : "false"));
          };
          const go = next => {
            cur = ((next % n) + n) % n;
            sync();
          };
          sync();
          notesRoot.addEventListener("click", ev => {
            const btn = ev.target.closest("[data-hnc-dir]");
            if (btn) { go(cur + Number(btn.dataset.hncDir)); return; }
            const dot = ev.target.closest("[data-hnc-to]");
            if (dot) { go(Number(dot.dataset.hncTo)); return; }
            const side = ev.target.closest(".hnc-slide");
            if (side && (side.dataset.pos === "prev" || side.dataset.pos === "next")) {
              go(Number(side.dataset.idx));
            }
          });
          notesRoot.addEventListener("keydown", ev => {
            if (ev.key === "ArrowLeft") { ev.preventDefault(); go(cur - 1); }
            else if (ev.key === "ArrowRight") { ev.preventDefault(); go(cur + 1); }
          });
          if (stage) {
            let sx = 0, sy = 0, tracking = false;
            stage.addEventListener("pointerdown", ev => {
              if (ev.pointerType === "mouse" && ev.button !== 0) return;
              if (ev.target.closest("label, input, a, button")) return;
              sx = ev.clientX; sy = ev.clientY; tracking = true;
            });
            const end = ev => {
              if (!tracking) return;
              tracking = false;
              const dx = ev.clientX - sx, dy = ev.clientY - sy;
              if (Math.abs(dx) >= 42 && Math.abs(dx) > Math.abs(dy) * 1.2) {
                go(cur + (dx < 0 ? 1 : -1));
              }
            };
            stage.addEventListener("pointerup", end);
            stage.addEventListener("pointercancel", () => { tracking = false; });
          }
        }
      }
    }

    // ── 首頁巡演倒數（天、時、分） ──
    let renderCountdown = () => {};
    {
      const $ = id => document.getElementById(id), box = $("tourCd"), data = $("tourCdData");
      let CD = null;
      try { CD = data && JSON.parse(data.textContent); } catch (e) {}
      if (box && CD && CD.shows && CD.shows.length) {
        const shows = CD.shows.map(s => ({ ...s, ms: Date.parse(s.at) })).sort((a, b) => a.ms - b.ms);
        const el = { d: $("tcdD"), h: $("tcdH"), m: $("tcdM") }, two = n => String(n).padStart(2, "0");
        const put = (e, t) => {
          if (e.textContent === t) return;
          e.textContent = t;
          if (!reduce) { e.classList.remove("tick"); void e.offsetWidth; e.classList.add("tick"); }
        };
        let cur = null;
        renderCountdown = () => {
          if (homeV.hidden || document.hidden) return;
          const now = Date.now(), x = shows.find(s => now < s.ms + 4 * 3600e3);
          if (!x) { $("tourBanner").hidden = true; clearInterval(timer); return; }
          if (x !== cur) {
            cur = x;
            $("tcdDate").textContent = x.d; $("tcdVenue").textContent = x.v; $("tcdTime").textContent = x.t;
          }
          const live = now >= x.ms;
          box.classList.toggle("is-live", live);
          $("tcdLive").hidden = !live;
          // 只到分：剩 30 秒也算 1 分（無條件進位），開演那一刻剛好歸零
          const left = Math.max(0, Math.ceil((x.ms - now) / 60e3));
          const d = Math.floor(left / 1440), h = Math.floor(left % 1440 / 60), m = left % 60;
          put(el.d, String(d)); put(el.h, two(h)); put(el.m, two(m));
          const sr = live ? CD.t.live : CD.t.sr.replace("{0}", x.name).replace("{1}", d).replace("{2}", h).replace("{3}", m);
          if ($("tcdSr").textContent !== sr) $("tcdSr").textContent = sr;
        };
        const timer = setInterval(renderCountdown, 5000);
        document.addEventListener("visibilitychange", renderCountdown);
        renderCountdown();
      }
    }

    return {
      show() {
        heroShow();
        renderCountdown();
      }
    };
  }

  return { createHomeHero };
});
