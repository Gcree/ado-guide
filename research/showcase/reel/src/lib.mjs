import { chromium } from "playwright";
export const BASE = "http://localhost:8767/";
// 假 YouTube：時間照真實時間走；畫面用該首歌的封面（網站本來就會顯示的縮圖），不播 MV
export const FAKE_YT = `
window.YT = { PlayerState: { ENDED: 0, PLAYING: 1, PAUSED: 2, BUFFERING: 3, CUED: 5 }, Player: function (el, o) {
  var self = this, t = (o.playerVars && o.playerVars.start) || 0, playing = false, last = performance.now(), muted = false, rate = 1;
  var vid = o.videoId || "";
  var d = document.createElement("div"); d.className = "fake-yt";
  d.style.cssText = "width:100%;height:100%;background:#000 center/cover no-repeat;";
  var setImg = function (v) { if (v) d.style.backgroundImage = "url(https://i.ytimg.com/vi/" + v + "/maxresdefault.jpg)"; };
  setImg(vid);
  if (typeof el === "string") el = document.getElementById(el);
  el.replaceWith(d);
  var tick = function () { var n = performance.now(); if (playing) t += (n - last) / 1000 * rate; last = n; };
  var fire = function (st) { o.events && o.events.onStateChange && o.events.onStateChange({ data: st, target: self }); };
  Object.assign(self, {
    getCurrentTime: function () { tick(); return t; }, getDuration: function () { return 300; },
    getPlayerState: function () { return playing ? 1 : 2; },
    playVideo: function () { tick(); playing = true; setTimeout(function () { fire(1); }, 30); },
    pauseVideo: function () { tick(); playing = false; setTimeout(function () { fire(2); }, 30); },
    seekTo: function (x) { tick(); t = x; }, setPlaybackRate: function (r) { tick(); rate = r; }, getPlaybackRate: function () { return rate; },
    loadVideoById: function (v) { tick(); var id = typeof v === "string" ? v : v && v.videoId; setImg(id); t = (v && v.startSeconds) || 0; playing = true; setTimeout(function () { fire(1); }, 30); },
    cueVideoById: function (v) { var id = typeof v === "string" ? v : v && v.videoId; setImg(id); t = (v && v.startSeconds) || 0; },
    mute: function () { muted = true; }, unMute: function () { muted = false; }, isMuted: function () { return muted; },
    setVolume: function () {}, getVolume: function () { return 100; }, getIframe: function () { return d; },
    destroy: function () { d.remove(); }
  });
  window.__yt = self;
  setTimeout(function () { o.events && o.events.onReady && o.events.onReady({ target: self }); }, 50);
} };
setTimeout(function () { window.onYouTubeIframeAPIReady && window.onYouTubeIframeAPIReady(); }, 0);`;

export async function launch() {
  return chromium.launch({ headless: true, args: ["--use-angle=metal", "--enable-gpu", "--ignore-gpu-blocklist", "--autoplay-policy=no-user-gesture-required"] });
}
export async function mobileCtx(browser, theme = "dark") {
  const c = await browser.newContext({ viewport: { width: 432, height: 768 }, deviceScaleFactor: 2.5, isMobile: true, hasTouch: true, serviceWorkers: "block", reducedMotion: "no-preference", locale: "zh-TW" });
  await c.addInitScript(t => { try { localStorage.setItem("theme", t); } catch (e) {} }, theme);
  await c.route("**/*", route => {
    const u = route.request().url();
    if (u.startsWith(BASE)) return route.continue();
    if (u.includes("youtube.com/iframe_api")) return route.fulfill({ contentType: "text/javascript", body: FAKE_YT });
    if (u.includes("i.ytimg.com") || u.includes("fonts.g") || u.includes("font.emtech.cc")) return route.continue();
    return route.abort();
  });
  return c;
}
export const HIDE = "#toast,#pwaToast{display:none!important}";
