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
})();
