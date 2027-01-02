// 3D 場館頁的介面元件（build 時產生 HTML；scripts/build.mjs 準備資料後呼叫 venuePage()）
//
// 每個場館頁都用同一套全螢幕版面：場館畫面佔滿整頁，左上座位卡、右上選單＋調整＋視角、底下操控列＋面板。
// 元件只管「長什麼樣子」，資料（座位圖、歌單、場次、文案）都從 ctx 傳進來；行為在 js/venue-page.js（照 id 找元素），
// 樣式在 style.css 的「3D 場館：全螢幕版面」那段（.vf-*，尺寸、顏色都是 --vf-* 變數）。說明見 docs/venue-ui.md。
//
// 要調整某一塊：改下面對應的函式就好，三種語言、每個場館一起換。新增元件時：
//   - 元素 id 沿用 venue-* / vf-*，js/venue-page.js 和 scripts/test-venue.mjs 照 id 找
//   - 文字一律從 ctx.VC（shared/venue-copy.js）拿，介面字在 ctx.UI（VC.ui）
import { createRequire } from "node:module";

const require = createRequire(import.meta.url);
const { esc } = require("../shared/render.js");

// ── 圖示（24×24、線條；顏色、粗細在 CSS 的 .vf svg） ──
export const ICO = {
  menu: `<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 7h16M4 12h16M4 17h16"/></svg>`,
  close: `<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M6 6l12 12M18 6L6 18"/></svg>`,
  edit: `<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 20h4L19 9l-4-4L4 16v4zM13.5 6.5l4 4"/></svg>`,
  swap: `<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 8h14l-4-4M20 16H6l4 4"/></svg>`,
  tune: `<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 7h9M17 7h3M4 17h3M11 17h9"/><circle cx="15" cy="7" r="2"/><circle cx="9" cy="17" r="2"/></svg>`,
  chev: `<svg class="vf-chev" viewBox="0 0 24 24" aria-hidden="true"><path d="M6 9l6 6 6-6"/></svg>`,
  up: `<svg class="vf-chev" viewBox="0 0 24 24" aria-hidden="true"><path d="M6 15l6-6 6 6"/></svg>`,
  seat: `<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M7 4v8h10V4M5 12h14v3H5zM7 15v5M17 15v5"/></svg>`,
  over: `<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 4l8 4-8 4-8-4zM4 12l8 4 8-4M4 16l8 4 8-4"/></svg>`,
  ado: `<svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="7" r="3"/><path d="M6 20c0-3.6 2.7-6 6-6s6 2.4 6 6"/></svg>`,
  link: `<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M10 14a4 4 0 0 0 5.7 0l3-3a4 4 0 0 0-5.7-5.7l-1 1M14 10a4 4 0 0 0-5.7 0l-3 3a4 4 0 0 0 5.7 5.7l1-1"/></svg>`,
  camera: `<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 7h3l2-2.5h6L17 7h3v12H4z"/><circle cx="12" cy="13" r="3.6"/></svg>`,
  search: `<svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="11" cy="11" r="6"/><path d="M20 20l-4.5-4.5"/></svg>`,
  x: `<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M7 7l10 10M17 7L7 17"/></svg>`,
  play: `<svg class="ico-play" viewBox="0 0 24 24" aria-hidden="true"><path d="M8 5.5v13l10-6.5z"/></svg><svg class="ico-pause" viewBox="0 0 24 24" aria-hidden="true"><path d="M8.5 5.5v13M15.5 5.5v13"/></svg>`,
  climax: `<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 6l7 6-7 6zM13 6l7 6-7 6z"/></svg>`,
  note: `<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M9 18V6l10-2v12"/><circle cx="6.5" cy="18" r="2.5"/><circle cx="16.5" cy="16" r="2.5"/></svg>`,
  loop: `<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M17 2l4 4-4 4M3 11V9a3 3 0 0 1 3-3h15M7 22l-4-4 4-4M21 13v2a3 3 0 0 1-3 3H3"/></svg>`,
  back: `<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M19 12H5M11 6l-6 6 6 6"/></svg>`,
  muted: `<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 9.5h3.5L12 5.5v13l-4.5-4H4z"/><path d="M16 9.5l5 5M21 9.5l-5 5"/></svg>`,
  tap: `<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M9 11V5.5a1.5 1.5 0 0 1 3 0V11m0-1.5a1.5 1.5 0 0 1 3 0V11m0-.5a1.5 1.5 0 0 1 3 0v3.5a6.5 6.5 0 0 1-6.5 6.5h-.6a5 5 0 0 1-4-2l-2.6-3.6a1.5 1.5 0 0 1 2.3-1.9L9 14"/></svg>`,
  zoomIn: `<svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="11" cy="11" r="6.5"/><path d="M20.5 20.5l-4.9-4.9M11 8v6M8 11h6"/></svg>`,
  eyeOff: `<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M3 3l18 18M10.6 10.6a2.5 2.5 0 0 0 3.4 3.4M9.4 5.5A9.7 9.7 0 0 1 12 5c5 0 8.5 4.2 9.5 7a11.3 11.3 0 0 1-3.1 4.3M6.2 6.2A11.4 11.4 0 0 0 2.5 12c1 2.8 4.5 7 9.5 7 1.6 0 3.1-.4 4.4-1"/></svg>`,
  eye: `<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M2.5 12C3.5 9.2 7 5 12 5s8.5 4.2 9.5 7c-1 2.8-4.5 7-9.5 7S3.5 14.8 2.5 12z"/><circle cx="12" cy="12" r="3"/></svg>`,
  cheer: `<svg class="ico-cheer-wave" viewBox="0 0 24 24" aria-hidden="true"><path d="M13.5 14.5L7 21M12.2 13.2l6.2-6.2a1.8 1.8 0 0 1 2.6 2.6l-6.2 6.2a1.8 1.8 0 0 1-2.6-2.6zM6.5 4v3M5 5.5h3M11.5 3v2M19.5 14.5h2"/></svg><svg class="ico-cheer-clap" viewBox="0 0 24 24" aria-hidden="true"><path d="M9.5 11.5L6.8 8.8a1.4 1.4 0 0 1 2-2l2.7 2.7m-1.5-4.3a1.4 1.4 0 0 1 2-2l3.8 3.8M11 19.5a5.5 5.5 0 0 1-4.8-2.8l-2-3.4a1.4 1.4 0 0 1 2.4-1.4L8 14m3 5.5c3 0 5.5-2.5 5.5-5.5V9.5a1.4 1.4 0 0 0-2.8 0M17.5 4.5l1.5-1.5M20 8.5h2M14 3.5V2"/></svg><svg class="ico-cheer-jump" viewBox="0 0 24 24" aria-hidden="true"><path d="M12 19V5M6.5 10.5L12 5l5.5 5.5M7 20.5h10"/></svg><svg class="ico-cheer-sing" viewBox="0 0 24 24" aria-hidden="true"><path d="M12 3v3M5.6 5.6l2.1 2.1M18.4 5.6l-2.1 2.1M12 9v12M9.5 11.5h5a1 1 0 0 1 1 1v3.5a3.5 3.5 0 0 1-7 0v-3.5a1 1 0 0 1 1-1z"/></svg>`,
  help: `<svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="9"/><path d="M9.5 9.5a2.5 2.5 0 1 1 3.5 2.3c-.7.3-1 .8-1 1.7v.5M12 17h.01"/></svg>`,
  brand: `<svg class="vf-brand-ico" viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="11" fill="#02b4f5"/><path d="M12 5.2c-2.3 0-3.7 1.7-3.7 4 0 1.6-.5 3.4-1.2 5.2-.5 1.3-.6 2.6-.2 3.6h10.2c.4-1 .3-2.3-.2-3.6-.7-1.8-1.2-3.6-1.2-5.2 0-2.3-1.4-4-3.7-4z" fill="#070a12"/></svg>`,
  chevR: `<svg class="vf-menu-chev" viewBox="0 0 24 24" aria-hidden="true"><path d="M9 6l6 6-6 6"/></svg>`,
  home: `<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M3.5 10.5L12 3.5l8.5 7M5.5 9.5v10h13v-10M10 19.5v-5.5h4v5.5"/></svg>`,
  book: `<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4.5 5.5A2.5 2.5 0 0 1 7 3h12.5v16H7a2.5 2.5 0 0 0-2.5 2.5zM7 19h12.5M9 7.5h6.5M9 11h4.5"/></svg>`,
  check: `<svg viewBox="0 0 24 24" aria-hidden="true"><rect x="4" y="4" width="16" height="16" rx="4"/><path d="M8.5 12.2l2.4 2.4 4.8-5.2"/></svg>`,
  spark: `<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 3.5l1.9 5.6 5.6 1.9-5.6 1.9L12 18.5l-1.9-5.6-5.6-1.9 5.6-1.9z"/></svg>`
};

// 文案裡的按鈕字（例如「▶ 播放」）拿掉前面的符號：圖示另外畫
const bare = s => String(s).replace(/^[^\p{L}\p{N}]+/u, "");

// ── 基本按鈕 ──
// 圓形圖示鈕（選單、收合…）：只有圖示，名字放 aria-label
export const round = (id, label, ico, attrs = "") => `<button type="button" class="vf-round" id="${id}" aria-label="${esc(label)}"${attrs}>${ico}</button>`;
// 膠囊鈕：圖示＋字
export const pill = (id, ico, text, attrs = "", cls = "") => `<button type="button" class="vf-pill${cls ? " " + cls : ""}"${id ? ` id="${id}"` : ""}${attrs}>${ico}<span>${esc(text)}</span></button>`;
// 區塊收合鈕：展開時 aria-expanded=true，data-on／data-off 是兩種狀態的名字（js/venue-page.js 的 label() 換）
export const collapse = (id, cls, onLabel, offLabel, ico, attrs = "") =>
  `<button type="button" class="${cls}" id="${id}"${attrs} aria-expanded="true" aria-label="${esc(onLabel)}" title="${esc(onLabel)}" data-on="${esc(onLabel)}" data-off="${esc(offLabel)}">${ico}</button>`;
// 加減框（排、號、倍數）：which 是 row／num／zoom
export function stepBox(c, id, lbl, which, inputHtml) {
  const zoom = which === "zoom";
  const btn = d => `<button type="button" data-${zoom ? "zoom" : "step"}="${zoom ? d : which}"${zoom ? "" : ` data-d="${d}"`} aria-label="${esc(`${lbl}：${d < 0 ? c.VC.minus : c.VC.plus}`)}">${d < 0 ? "−" : "+"}</button>`;
  return `<div class="vf-step-box"><label for="${id}">${esc(lbl)}</label><span class="vf-stepper">${btn(-1)}${inputHtml}${btn(1)}</span></div>`;
}
const modeBtn = (m, label, ico, on) => `<button type="button" class="vf-mode" data-mode="${m}" aria-pressed="${on}">${ico}<span>${esc(label)}</span></button>`;
const codePh = (c, ph, re) => c.venue.example ? ph.replace(re, c.venue.example) : ph;

// ── 3D 畫面：載入中、開不了 3D 的提示（3D 的 canvas 由 js/venue-page.js 放進來） ──
export function stage(c) {
  const { VC, UI } = c;
  return `<div class="venue-stage vf-stage" id="venueStage">
    <div class="venue-cmp-labels" id="venueCmpLabels" hidden aria-hidden="true"><span></span><span></span></div>
    <p class="venue-loading" id="venueLoading" data-nosnippet>${esc(VC.loading)}</p>
    <div class="venue-fallback" id="venueFallback" hidden data-nosnippet>
      <p id="venueFallbackMsg">${esc(VC.noGl)}</p>
      <button type="button" class="vf-pill" id="venueOpen3d" hidden>${esc(VC.open3d)}</button>
    </div>
    <div id="venueCtxLost" role="alert" hidden data-nosnippet style="position:absolute;left:50%;bottom:16px;transform:translateX(-50%);z-index:20;max-width:min(92vw,460px);width:max-content">
      <div style="display:flex;flex-wrap:wrap;align-items:center;justify-content:center;gap:8px;padding:10px 14px;border-radius:14px;background:rgba(10,13,22,.94);border:1px solid rgba(255,255,255,.16);color:#eef2f8;box-shadow:0 12px 36px rgba(0,0,0,.55);font-size:13px">
        <span>${esc(UI.ctxLost)}</span>
        <button type="button" class="vf-pill" id="venueCtxReload">${esc(UI.ctxReload)}</button>
        <button type="button" class="vf-pill" id="venueCtx2d">${esc(UI.ctx2d)}</button>
      </div>
    </div>
    <noscript><p class="venue-fallback">${esc(VC.noGl)}</p></noscript>
  </div>`;
}

// ── 左上：座位卡（場館名＋收合、迷你座位圖、目前座位）＋選座位彈出框＋切換場館 ──
export function seatCard(c) {
  const { VC, UI, vName, venue, L } = c;
  // 座位卡很窄：場館有短名（venue.short）就用短名，完整名稱放 title
  const short = venue.short && venue.short[L.code];
  return `<section class="vf-card vf-seatcard" aria-label="${esc(VC.map)}">
        <div class="vf-venue"><span${short ? ` title="${esc(vName)}"` : ""}>${esc(short || vName)}</span><span class="venue-tag${c.demo ? " is-demo" : ""}">${esc(c.demo ? VC.demoTag : VC.predicted)}</span>${collapse("vfTlBtn", "vf-mini", UI.minTl, UI.maxTl, ICO.up)}</div>
        ${c.demo ? `<p class="vf-demo-note" role="note">${esc(c.demoShort || VC.demoShort)}</p>` : ""}
        <figure class="venue-map-wrap vf-map" id="vfMapHome">
          ${c.mapHtml}
          <figcaption class="sr-only">${esc(VC.map)}</figcaption>
          <!-- 點座位圖（或這顆）放大成畫面中間的視窗，在大圖上點區選座位（js/venue-page.js） -->
          <button type="button" class="vf-mapzoom" id="vfMapOpen" aria-haspopup="dialog" aria-controls="vfMapDlg" aria-label="${esc(UI.mapOpen)}" title="${esc(UI.mapOpen)}">${ICO.zoomIn}<span>${esc(UI.mapZoom)}</span></button>
        </figure>
        <button type="button" class="vf-seatbtn" id="vfSeatBtn" aria-expanded="false" aria-controls="venuePick" title="${esc(UI.editSeat)}"><span id="venueSeatName">${esc(VC.pick)}</span>${ICO.edit}</button>
        <p class="vf-rand-note" id="vfRandNote" hidden>${esc(UI.randSeat)}</p>
      </section>`;
}

export function seatPicker(c) {
  const { VC, UI } = c;
  const presets = [
    ["front", UI.presetFront],
    ["mid", UI.presetMid],
    ["high", UI.presetHigh],
    ["side", UI.presetSide],
    ["rand", UI.presetRand]
  ];
  return `<form class="vf-pop vf-pick" id="venuePick" autocomplete="off" hidden>
        <h2>${esc(VC.pick)}</h2>
        <div class="venue-code">
          <label class="sr-only" for="venueCode">${esc(VC.code)}</label>
          <input id="venueCode" type="text" inputmode="text" enterkeyhint="go" spellcheck="false" placeholder="${esc(codePh(c, VC.codePh, "D 20 70"))}">
          <button type="submit" class="vf-go">${esc(VC.go)}</button>
        </div>
        <label class="venue-field"><span>${esc(VC.block)}</span><select id="venueBlock"></select></label>
        <div id="vfPresets" role="group" aria-label="${esc(UI.presets)}" style="display:flex;flex-wrap:wrap;gap:6px;margin-top:10px;padding-top:10px;border-top:1px solid var(--vf-line,rgba(255,255,255,.12))">
          ${presets.map(([k, lbl]) => `<button type="button" class="vf-pill" data-preset="${k}" style="min-height:28px;padding:0 10px;font-size:12px">${esc(lbl)}</button>`).join("")}
        </div>
        <p class="venue-msg" id="venuePickMsg" role="alert" hidden></p>
      </form>`;
}

// 切換場館：兩個以上場館才有
// 按鈕在左上；視窗（畫面正中間，可以搜尋場館名、城市，三種語言的名字都算）放在 venueDialogs()
export function venueSwitch(c) {
  const { UI, venues } = c;
  if (venues.length < 2) return "";
  return pill("vfVenuesBtn", ICO.swap, UI.switchVenue, ` aria-haspopup="dialog" aria-expanded="false" aria-controls="vfVenues"`);
}

// ── 畫面中間的視窗：放大的座位圖、快捷鍵說明、切換場館（<dialog>，放在 #vfUi 外面，左上收起來時也打得開） ──
export function venueDialogs(c) {
  const { UI, VC, L, venue, venues, vName } = c;
  const x = `<button type="button" class="vf-mini vf-modal-x" data-close aria-label="${esc(UI.close)}" title="${esc(UI.close)}">${ICO.x}</button>`;
  const mapDlg = `<dialog class="vf-modal vf-mapdlg" id="vfMapDlg" aria-labelledby="vfMapH">
    <div class="vf-modal-head"><h2 id="vfMapH">${esc(String(UI.mapTitle).replace("{0}", vName))}</h2>${x}</div>
    <p class="vf-modal-sub">${esc(UI.mapHint)}</p>
    <div class="vf-mapdlg-body" id="vfMapBody"></div>
  </dialog>`;
  const guideSteps = [
    [UI.helpG1T, UI.helpG1B],
    [UI.helpG2T, UI.helpG2B],
    [UI.helpG3T, UI.helpG3B],
    [UI.helpG4T, UI.helpG4B]
  ];
  const touchRows = [
    [UI.helpT1K, UI.helpT1D],
    [UI.helpT2K, UI.helpT2D],
    [UI.helpT3K, UI.helpT3D],
    [UI.helpT4K, UI.helpT4D],
    [UI.helpT5K, UI.helpT5D]
  ];
  const helpRows = [
    ["1 / 2 / 3", UI.helpCam],
    ["← ↑ ↓ → / WASD", UI.helpPan],
    ["+ / − / 0", UI.helpZoom],
    ["[ / ]", UI.helpStep],
    ["/", UI.helpPick],
    ["Space", UI.helpPlay],
    ["H", UI.helpPure],
    ["P", UI.helpPump],
    ["F", UI.helpFire],
    ["Shift + S", UI.helpEye],
    ["? / Esc", UI.helpClose]
  ];
  const helpDlg = `<dialog class="vf-modal vf-help" id="venueHelpDlg" aria-labelledby="venueHelpH">
    <div class="vf-modal-head"><h2 id="venueHelpH">${esc(UI.helpTitle)}</h2>${x}</div>
    <p class="vf-modal-sub">${esc(UI.helpSub)}</p>
    <div class="help-tabs" role="tablist" aria-label="${esc(UI.helpTitle)}">
      <button type="button" class="help-tab" role="tab" id="venueHelpTab1" aria-selected="true" aria-controls="venueHelpPanel1">${esc(UI.helpTabGuide)}</button>
      <button type="button" class="help-tab" role="tab" id="venueHelpTab2" aria-selected="false" aria-controls="venueHelpPanel2" tabindex="-1">${esc(UI.helpTabKeys)}</button>
    </div>
    <div class="help-panel" id="venueHelpPanel1" role="tabpanel" aria-labelledby="venueHelpTab1">
      <ol class="help-steps">
        ${guideSteps.map(([t, b], i) => `<li class="help-step"><span class="help-num">${i + 1}</span><div><b>${esc(t)}</b><p>${esc(b)}</p></div></li>`).join("")}
      </ol>
    </div>
    <div class="help-panel" id="venueHelpPanel2" role="tabpanel" aria-labelledby="venueHelpTab2" hidden>
      <p class="help-subh">${esc(UI.helpTouchH)}</p>
      <dl class="help-kbd">
        ${touchRows.map(([k, desc]) => `<dt><kbd>${esc(k)}</kbd></dt><dd>${esc(desc)}</dd>`).join("")}
      </dl>
      <p class="help-subh">${esc(UI.helpKeysH)}</p>
      <dl class="help-kbd">
        ${helpRows.map(([k, desc]) => `<dt><kbd>${esc(k)}</kbd></dt><dd>${esc(desc)}</dd>`).join("")}
      </dl>
    </div>
    <div class="help-foot">
      <button type="button" class="help-replay" id="venueHelpReplay">${esc(UI.helpReplay)}</button>
    </div>
  </dialog>`;
  if (venues.length < 2) return `${mapDlg}\n  ${helpDlg}`;
  const demo = new Set(c.venueDemo || []);
  const q = v => [v.id, ...Object.values(v.name || {}), ...Object.values(v.city || {}), ...Object.values(v.short || {})].join(" ").toLowerCase();
  const item = v => `<li data-q="${esc(q(v))}"><a href="venue/${v.id}/"${v.id === venue.id ? ' aria-current="page"' : ""}><b>${esc(v.name[L.code])}</b><small>${esc(v.city[L.code])}${demo.has(v.id) ? `<span class="venue-tag is-demo">${esc(VC.demoTag)}</span>` : ""}</small></a></li>`;
  const groups = Object.entries(VC.countries || {}).map(([code, cn]) => {
    const list = venues.filter(v => v.country === code);
    return list.length ? `<li class="vf-venue-group" data-group><h3>${esc(cn.name)}</h3><ul>${list.map(item).join("")}</ul></li>` : "";
  }).join("");
  const rest = venues.filter(v => !(VC.countries || {})[v.country]);
  return `${mapDlg}
  ${helpDlg}
  <dialog class="vf-modal vf-venues" id="vfVenues" aria-labelledby="vfVenuesH">
    <div class="vf-modal-head"><h2 id="vfVenuesH">${esc(UI.switchVenue)}</h2>${x}</div>
    <div class="vf-search">${ICO.search}<input id="vfVenueQ" type="search" autocomplete="off" spellcheck="false" enterkeyhint="go" aria-label="${esc(UI.venueSearch)}" placeholder="${esc(UI.venueSearch)}"></div>
    <ul class="vf-venue-list" id="vfVenueList">${groups}${rest.length ? `<li class="vf-venue-group" data-group><ul>${rest.map(item).join("")}</ul></li>` : ""}</ul>
    <p class="vf-venue-empty" id="vfVenueEmpty" hidden>${esc(UI.venueEmpty)}</p>
    <a class="vf-pop-more" href="venue/">${esc(UI.venues)}</a>
  </dialog>`;
}

export function topLeft(c) {
  return `<div class="vf-tl">
      ${seatCard(c)}
      ${seatPicker(c)}
      ${venueSwitch(c)}
    </div>`;
}

// ── 右上：選單鈕、收合鈕、調整（視線高度、身高、拍點聲）、視角切換 ──
export function adjust(c) {
  const { VC, UI } = c;
  return `${pill("vfAdjustBtn", ICO.tune, UI.adjust, ` aria-expanded="false" aria-controls="vfAdjust"`).replace("</button>", `<span class="vf-plus" aria-hidden="true">+</span></button>`)}
      <div class="vf-pop vf-adjust" id="vfAdjust" hidden>
        <fieldset class="venue-eye">
          <legend>${esc(VC.eyeLabel)}</legend>
          <label><input type="radio" name="venueEye" value="stand" checked><span>${esc(VC.stand)}</span></label>
          <label><input type="radio" name="venueEye" value="sit"><span>${esc(VC.sit)}</span></label>
          <p>${esc(VC.sitNote)}</p>
          <label class="venue-height"><span>${esc(VC.myHeight)}</span><input id="venueHeight" type="number" inputmode="numeric" min="120" max="210" step="1" placeholder="${esc(VC.heightPh)}"><span>${esc(VC.cm)}</span></label>
        </fieldset>
        <div class="vf-adjust-row vf-life">
          <button type="button" class="vf-pill" id="venueLife" aria-pressed="false">${esc(VC.life)}</button>
          <p>${esc(VC.lifeNote)}</p>
          <div class="vf-life-cal" id="venueLifeCal" hidden>
            <label for="venueCard">${esc(VC.lifeCard)}</label>
            <input id="venueCard" type="range" min="150" max="520" step="1">
            <label class="venue-height"><span>${esc(VC.lifeDist)}</span><input id="venueDist" type="number" inputmode="numeric" min="15" max="200" step="1"><span>${esc(VC.cm)}</span></label>
            <button type="button" class="vf-pill" id="venueLifeReset">${esc(VC.lifeReset)}</button>
          </div>
        </div>
        <div class="vf-adjust-row">
          <button type="button" class="vf-pill" id="venueClick" aria-pressed="false">${esc(VC.click)}</button>
          <span class="venue-click-note" id="venueClickNote" aria-live="polite"></span>
        </div>
        <div class="vf-adjust-row">
          <button type="button" class="vf-pill" id="venueAmbience" aria-pressed="true">${esc(UI.ambience)}</button>
          <p class="venue-click-note">${esc(UI.ambienceNote)}</p>
        </div>
        <div class="vf-adjust-row">
          <button type="button" class="vf-pill" id="venueLedChart" aria-pressed="false">${esc(UI.ledChart)}</button>
          <p class="venue-click-note">${esc(UI.ledChartNote)}</p>
        </div>
        <div class="vf-adjust-row vf-lamp-row" id="venueLampRow">
          <button type="button" class="vf-pill" id="venueLamp" aria-pressed="false">${esc(UI.lamp)}<span class="vf-lamp-st" id="venueLampStatus" aria-live="polite"></span></button>
          <p class="venue-click-note">${esc(UI.lampNote)}</p>
        </div>
        ${c.roam ? `<div class="vf-adjust-row">
          <button type="button" class="vf-pill" id="venueRoam" aria-pressed="false">${esc(c.roam === "balloon" ? UI.roamBalloon : UI.roamCart)}</button>
          <p class="venue-click-note">${esc(UI.roamNote)}</p>
        </div>` : ""}
      </div>`;
}

export function viewModes(c) {
  const { VC, UI } = c;
  return `<div class="vf-modes venue-modes" role="group" aria-label="${esc(UI.view)}">
        ${modeBtn("seat", VC.mSeat, ICO.seat, false)}${modeBtn("over", VC.mOver, ICO.over, true)}${modeBtn("ado", VC.mAdo, ICO.ado, false)}
      </div>`;
}

// 俯瞰熱區色圖：只在俯瞰視角顯示（樓層／距離／遮擋／票種；示意場館沒有票種）
export function heatBar(c) {
  const { UI } = c;
  const btn = (k, lbl, on) => `<button type="button" class="vf-heat-btn" data-heat="${k}" aria-pressed="${on}">${esc(lbl)}</button>`;
  return `<div class="vf-heat" id="vfHeat" role="group" aria-label="${esc(UI.heat)}">
        <div class="vf-heat-btns">
          ${btn("level", UI.heatLevel, true)}${btn("dist", UI.heatDist, false)}${btn("occ", UI.heatOcc, false)}${c.demo ? "" : btn("ticket", UI.heatTicket, false)}
        </div>
        <div class="vf-heat-legend" id="vfHeatLegend" hidden></div>
      </div>`;
}

export function topRight(c) {
  const { UI } = c;
  return `<div class="vf-tr">
      ${round("vfMenuBtn", UI.menu, ICO.menu, ` aria-expanded="false" aria-controls="vfMenu"`)}
      ${collapse("vfTrBtn", "vf-round", UI.minTr, UI.maxTr, ICO.up)}
      ${adjust(c)}
      ${viewModes(c)}
      ${heatBar(c)}
    </div>`;
}

// ── 應援字幕：進拍預告＋動作／喊聲短句／反拍節拍＋字句高亮（手機單排在操控列上方，桌面大字置中） ──
export const caption = () => `<p class="venue-caption" id="venueCaption" hidden><span class="venue-next" id="venueNext" hidden><span class="venue-next-tag" id="venueNextTag"></span><span class="venue-next-phrase" id="venueNextPhrase"></span><span class="venue-next-beats" id="venueNextBeats" aria-hidden="true"><i></i><i></i><i></i><i></i></span></span><span class="venue-cue-row" id="venueCueRow" hidden><span class="venue-cue" id="venueCue" hidden></span><span class="venue-call" id="venueCall" hidden></span><span class="venue-rhythm" id="venueRhythm" hidden aria-hidden="true"><i></i><i></i><i></i><i></i></span></span><span class="venue-ticker"><span class="venue-ticker-in" id="venueTicker"><span class="venue-line" id="venueLine" lang="ja"></span><span class="venue-ly-sub" id="venueLySub" hidden></span></span></span></p>`;

// ── 底下操控列：迷你播放、現在的歌、開演、面板收合 ──
export function actionBar(c) {
  const { VC, UI } = c;
  return `<div class="vf-actions">
        <button type="button" class="vf-round vf-miniplay" id="vfMiniPlay" aria-pressed="false" aria-label="${esc(bare(VC.play))}" hidden>${ICO.play}</button>
        <button type="button" class="vf-pill vf-now" id="vfNowBtn" title="${esc(UI.openSong)}" hidden>${ICO.note}<span id="vfNowName"></span></button>
        <button type="button" class="vf-pill venue-show-btn" id="venueShow" aria-pressed="false" title="${esc(VC.showLabel)}" hidden><span aria-hidden="true">✦</span> ${esc(VC.show)}</button>
        ${round("venueHelpBtn", UI.help, ICO.help, ` aria-haspopup="dialog" aria-controls="venueHelpDlg" title="${esc(UI.help)} (?)"`)}
        ${round("vfPureBtn", UI.hideUi, ICO.eyeOff, ` aria-pressed="false" title="${esc(UI.hideUi)} (H)"`)}
        ${collapse("vfSheetBtn", "vf-round", UI.minSheet, UI.maxSheet, ICO.chev, ` aria-controls="vfSheet"`)}
      </div>`;
}

// ── 面板：分頁（座位、歌曲設定、比較）＋精簡／更多 ──
const TABS = [["seat", "vfTabSeat", "tabSeat"], ["song", "vfTabSong", "tabSong"], ["cmp", "vfTabCmp", "tabCmp"]];

export function seatTab(c) {
  const { VC, UI } = c;
  return `<section class="venue-info is-empty" id="venueInfo" aria-live="polite" aria-labelledby="venueSeatName">
            <dl class="venue-stats" id="venueStats"></dl>
            <div class="vf-steps">
              ${stepBox(c, "venueRow", VC.row, "row", `<input id="venueRow" type="number" inputmode="numeric" min="0" max="99">`)}
              ${stepBox(c, "venueNum", VC.num, "num", `<input id="venueNum" type="number" inputmode="numeric" min="1" max="999">`)}
              ${stepBox(c, "vfZoom", UI.zoom, "zoom", `<output id="vfZoom" for="venueStage">1.0x</output>`)}
            </div>
            <div class="vf-extra">
              <ul class="venue-notes" id="venueNotes" hidden></ul>
              <figure class="venue-side-fig">
                <svg class="venue-side" id="venueSide" role="img" viewBox="0 0 320 150" aria-label="${esc(VC.side)}"></svg>
                <figcaption>${esc(VC.side)}</figcaption>
              </figure>
              <section class="venue-reviews" id="venueReviews" aria-labelledby="venueReviewsH" hidden>
                <h3 id="venueReviewsH">${esc(VC.reviews)}</h3>
                <ul id="venueReviewList"></ul>
                <p class="venue-reviews-empty" id="venueReviewEmpty">${esc(VC.reviewsNone)}</p>
                <p class="venue-reviews-foot">${esc(VC.reviewsNote)} <a id="venueReviewLink" href="${esc(c.reportForm)}" target="_blank" rel="noopener">${esc(VC.reviewsWrite)}</a></p>
              </section>
              <div class="vf-share">
                ${pill("venueCopy", ICO.link, VC.copy, "", "venue-copy")}
                ${pill("venueCardBtn", ICO.camera, VC.card, " hidden", "venue-copy")}
              </div>
              ${c.demo ? `<p class="venue-disclaimer is-demo"><strong>${esc(VC.demoTag)}</strong>${esc(c.demoNote)}</p>` : ""}
              ${c.venueGuide ? `<p class="venue-disclaimer venue-guide-note">${esc(c.venueGuide)}</p>` : ""}
              <p class="venue-disclaimer" id="venueDisclaimer"><strong>${esc(VC.predicted)}</strong>${esc(VC.disclaimer)}</p>
            </div>
          </section>`;
}

export function songTab(c) {
  const { VC, UI } = c;
  return `<section class="venue-song" id="venueSong" aria-labelledby="venueSongH" hidden>
            <h2 class="sr-only" id="venueSongH">${esc(VC.songTitle)}</h2>
            <div class="vf-songpick">
              <label class="sr-only" for="venueSongQ">${esc(UI.songSearchLbl)}</label>
              <div class="vf-search">${ICO.search}<input id="venueSongQ" type="search" role="combobox" aria-autocomplete="list" aria-expanded="false" aria-controls="venueSongList" autocomplete="off" spellcheck="false" enterkeyhint="search" placeholder="${esc(UI.songSearch)}"></div>
              <ul class="vf-songlist" id="venueSongList" role="listbox" aria-label="${esc(VC.song)}" hidden></ul>
            </div>
            <div class="vf-songnow" id="venueSongNow" hidden>
              <div class="vf-songnow-head">
                <p class="vf-songnow-name"><b id="venueSongNowJa" lang="ja"></b><small id="venueSongNowSub"></small></p>
                <button type="button" class="vf-mini" id="venueSongClear" aria-label="${esc(UI.songClear)}" title="${esc(UI.songClear)}">${ICO.x}</button>
              </div>
              <div class="vf-src" id="venueSongSrc" role="group" aria-label="${esc(UI.src)}" hidden>
                <button type="button" data-src="live" aria-pressed="true">${esc(UI.srcLive)}<small id="venueSongConcert"></small></button>
                <button type="button" data-src="mv" aria-pressed="false">${esc(UI.srcMv)}</button>
              </div>
              <div class="vf-player">
                <button type="button" class="vf-go vf-playbtn" id="venueSongPlay" aria-pressed="false" disabled>${ICO.play}<span data-label>${esc(bare(VC.play))}</span></button>
                <input class="vf-seek" id="venueSongSeek" type="range" min="0" max="1" step="0.1" value="0" aria-label="${esc(UI.seek)}" disabled>
                <span class="vf-time"><span id="venueSongTime">0:00</span> / <span id="venueSongDur">0:00</span></span>
                <button type="button" class="vf-pill" id="venueSongClimax" title="${esc(VC.toClimax)}" disabled>${ICO.climax}<span>${esc(UI.climax)}</span></button>
              </div>
              <!-- 練習工具（最少的幾樣）：重複這句、速度、回練習頁（js/venue-page.js） -->
              <div class="vf-tools" role="group" aria-label="${esc(UI.tools)}">
                <button type="button" class="vf-pill" id="venueLoop" aria-pressed="false" title="${esc(UI.loopTip)}" disabled>${ICO.loop}<span>${esc(UI.loop)}</span></button>
                <button type="button" class="vf-pill" id="venueRate" title="${esc(UI.rate)}" disabled><b>1×</b><span>${esc(UI.rate)}</span></button>
                <a class="vf-pill vf-back" id="venueBack" href="songs/" hidden>${ICO.back}<span>${esc(UI.backSong)}</span></a>
              </div>
              <p class="venue-song-msg" id="venueSongMsg" role="status" hidden><span></span> <button type="button" class="vf-pill" id="venueUnmute" hidden>${esc(VC.unmute)}</button></p>
            </div>
            <div class="vf-extra">
              <p class="venue-song-lead">${esc(c.demo && VC.songLeadAll ? VC.songLeadAll : VC.songLead)}</p>
              <p class="venue-song-note">${esc(VC.songNote)}</p>
            </div>
          </section>`;
}

export function compareTab(c) {
  const { VC, UI } = c;
  return `<form class="venue-cmp" id="venueCmp" autocomplete="off">
            <label for="venueVs">${esc(VC.cmpTitle)}</label>
            <div class="venue-cmp-row">
              <input id="venueVs" type="text" inputmode="text" enterkeyhint="go" placeholder="${esc(codePh(c, VC.cmpPh, /[A-Z] ?\d+ \d+/))}">
              <button type="submit" class="vf-go">${esc(VC.cmpGo)}</button>
              <button type="button" class="vf-pill" id="venueSwapVs" hidden>${ICO.swap}<span>${esc(UI.swapVs)}</span></button>
              <button type="button" class="vf-pill" id="venueSyncZoom" aria-pressed="false" title="${esc(UI.syncZoomTip)}" hidden>${esc(UI.syncZoom)}</button>
              <button type="button" class="vf-pill" id="venueVsClear" hidden>${esc(VC.cmpClear)}</button>
            </div>
            <p class="venue-cmp-msg" id="venueVsMsg" role="status" hidden></p>
            <div class="venue-cmp-scroll"><table class="venue-cmp-table" id="venueCmpTable" hidden></table></div>
          </form>`;
}

export function sheet(c) {
  const { UI } = c;
  const body = { seat: seatTab(c), song: songTab(c), cmp: compareTab(c) };
  return `<section class="vf-sheet" id="vfSheet" aria-label="${esc(UI.tabSeat)}">
        <div class="vf-sheet-head">
          <div class="vf-tabs" role="tablist">
            ${TABS.map(([k, id, lbl], i) => `<button type="button" role="tab" id="${id}Btn" data-tab="${k}" aria-selected="${!i}" aria-controls="${id}"${i ? ' tabindex="-1"' : ""}>${esc(UI[lbl])}</button>`).join("\n            ")}
          </div>
          <button type="button" class="vf-more" id="vfMoreBtn" aria-expanded="false" data-on="${esc(UI.less)}" data-off="${esc(UI.more)}"><span>${esc(UI.more)}</span>${ICO.chev}</button>
        </div>
${TABS.map(([k, id], i) => `
        <div class="vf-panel" id="${id}" role="tabpanel" aria-labelledby="${id}Btn"${i ? " hidden" : ""}>
          ${body[k]}
        </div>`).join("\n")}
      </section>`;
}

export function cheerFab(c) {
  const { UI } = c;
  return `<div class="vf-cheer-wrap">
        <span class="vf-cheer-fx" id="venueCheerFx" aria-live="polite" hidden></span>
        <button type="button" class="vf-cheer-btn" id="venueCheer" title="${esc(UI.cheerTip)}" aria-label="${esc(UI.cheerTip)}" hidden>${ICO.cheer}<span id="venueCheerLbl">${esc(UI.cheer)}</span></button>
      </div>`;
}

export function bottom(c) {
  return `<div class="vf-bottom">
      ${cheerFab(c)}
      ${caption()}
      ${actionBar(c)}
      ${sheet(c)}
    </div>`;
}

// ── 右側選單：依格式塔分區重整資訊架構（頂欄品牌 → 這個場館情境卡 → 站內導覽群組 → 底部語言切換器） ──
export function menu(c) {
  const { UI, VC, L, shows, tc, tourRest, venues, vName } = c;
  const navRow = (href, ico, text, isCur = false) =>
    `<li><a class="vf-menu-nav${isCur ? " is-here" : ""}" href="${href}">${ico}<span>${esc(text)}</span>${isCur ? '<i class="vf-menu-dot" aria-hidden="true"></i>' : ""}${ICO.chevR}</a></li>`;
  return `<div class="vf-scrim" id="vfScrim" hidden></div>
  <nav class="vf-menu" id="vfMenu" aria-label="${esc(UI.menu)}" aria-hidden="true" inert>
    <div class="vf-menu-head">
      <a class="vf-brand" href="./">${ICO.brand}<span>${esc(L.name)}</span></a>
      ${round("vfMenuClose", UI.close, ICO.close)}
    </div>
    <div class="vf-menu-body">
      <section class="vf-menu-sec" aria-labelledby="vfMenuVenueH">
        <h2 class="vf-menu-h" id="vfMenuVenueH">${esc(UI.thisVenue)}</h2>
        <div class="vf-menu-card">
          <div class="vf-menu-vhead">
            <strong class="vf-menu-vname">${esc(vName)}</strong>
            <span class="venue-tag${c.demo ? " is-demo" : ""}">${esc(c.demo ? VC.demoTag : VC.predicted)}</span>
          </div>
          <p class="venue-countdown" id="venueCountdown" aria-live="off" hidden></p>
          ${c.demo
            ? `<p class="vf-menu-demo">${esc(c.demoNote)}</p>`
            : `<ul class="vf-menu-shows">${shows.map(sh => `<li><a class="vf-menu-show" href="${tourRest}#show-${esc(sh.id)}"><span><b>${esc(c.fmtShow(sh))}</b><small>${esc(tc.name)}${sh.note && sh.note[L.code] ? `・${esc(sh.note[L.code])}` : ""}</small></span>${ICO.chevR}</a></li>`).join("")}</ul>`}
          <div class="vf-menu-quick${c.demo ? " is-single" : ""}">
            <a class="vf-menu-qbtn" href="guide/#check">${ICO.check}<span>${esc(VC.toCheck)}</span></a>
            ${c.demo ? "" : `<a class="vf-menu-qbtn" href="${tourRest}">${ICO.spark}<span>${esc(VC.toTour)}</span></a>`}
          </div>
        </div>
      </section>

      <section class="vf-menu-sec" aria-labelledby="vfMenuPagesH">
        <h2 class="vf-menu-h" id="vfMenuPagesH">${esc(UI.pages)}</h2>
        <ul class="vf-menu-group">
          ${navRow("./", ICO.home, UI.home)}
          ${navRow("songs/", ICO.note, UI.songs)}
          ${venues.length > 1 ? navRow("venue/", ICO.over, UI.venues, true) : ""}
          ${navRow("guide/", ICO.book, UI.guide)}
          ${c.demo ? "" : navRow(tourRest, ICO.spark, tc.shortName)}
        </ul>
      </section>
    </div>

    <div class="vf-menu-foot">
      <h2 class="vf-menu-h" id="vfMenuLangH">${esc(UI.lang)}</h2>
      <p class="vf-langs" aria-labelledby="vfMenuLangH"><!-- vf:langs --></p>
    </div>
  </nav>`;
}

// ── 整頁 <main>：上面幾塊組起來，最後放頁面腳本要的設定（cfgJson 是已經轉好的 JSON） ──
// ctx：{ L, VC, venue, vName, mapHtml, venues（有 3D 頁的場館）, shows, tc, tourRest, fmtShow, reportForm, cfgJson, demo（示意場館：沒有場次，不連巡演頁） }
export function venuePage(ctx) {
  const c = { ...ctx, UI: ctx.VC.ui };
  return `<main class="vf venue-app" id="main">
  <h1 class="sr-only">${esc(c.h1)}</h1>
  ${stage(c)}

  <div class="vf-ui" id="vfUi">
    ${topLeft(c)}

    ${topRight(c)}

    <p class="venue-hint vf-hint" id="venueHint">${esc(c.VC.hintOver)}</p>

    ${bottom(c)}
  </div>

  <!-- 純觀演模式（隱藏全部 HUD，只留 3D 舞台與應援字幕）：右上微弱懸浮退出鈕 -->
  <button type="button" class="vf-pill vf-pure-exit" id="vfPureExit" hidden aria-label="${esc(c.VC.ui.showUi)}" title="${esc(c.VC.ui.showUi)} (H / Esc)">${ICO.eye}<span>${esc(c.VC.ui.showUi)}</span></button>

  <!-- 影片只能靜音播的時候（瀏覽器擋有聲自動播放）：最外層一顆「目前沒有聲音・開聲音」，介面收起來也看得到（js/venue-page.js songMsg） -->
  <!-- 「開聲音」容易被當成叫你開手機音量：寫成「點這裡開聲音」，外圈一直往外擴、右邊一隻手指在點，看得出是要按的按鈕 -->
  <button type="button" class="vf-unmute" id="vfUnmute" hidden>${ICO.muted}<span><b>${esc(c.VC.ui.mutedNow)}</b><small>${esc(c.VC.ui.tapUnmute)}</small></span><i class="vf-unmute-tap" aria-hidden="true">${ICO.tap}</i></button>

  ${venueDialogs(c)}

  ${menu(c)}
  <script type="application/json" id="venueCfg">${c.cfgJson}</script>
</main>`;
}
