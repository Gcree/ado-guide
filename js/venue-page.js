// 3D 場館頁（venue/<id>/）的頁面腳本：選座位、資訊卡、迷你座位圖、側面視線圖、網址記座位，以及載入 3D（assets/venue3d.js）。
// 建置時跟 shared/venue.js、venues/<id>.js、productions/<id>.js 一起壓縮內嵌進頁面；沒有 3D 時這支照樣能用（2D 版）。
(function () {
  "use strict";
  if (Array.isArray(window.__VENUE_INITS)) { window.__VENUE_INITS.forEach(function (fn) { fn(); }); window.__VENUE_INITS = null; }
  if (typeof window.__VENUE_INIT === "function") { window.__VENUE_INIT(); window.__VENUE_INIT = null; }
  var V = window.ADO_VENUE;
  var cfgEl = document.getElementById("venueCfg");
  if (!V || !cfgEl) return;
  var cfg = JSON.parse(cfgEl.textContent);
  var T = cfg.t, lang = cfg.lang, UI = T.ui || {};
  function readInlineVenueData() {
    var el = document.querySelector('script[id="venueData"]');
    if (!el) return null;
    try { return JSON.parse(el.textContent); } catch (e) { return null; }
  }
  var venue = window.__ADO_VENUE_DATA || (window.ADO_VENUES && window.ADO_VENUES[cfg.venue]) || readInlineVenueData();
  var prodRaw = window.__ADO_PROD_DATA || (window.ADO_PRODUCTIONS && window.ADO_PRODUCTIONS[cfg.prod]);
  if (!venue || !prodRaw) return;
  var prod = V.forVenue(prodRaw, venue);
  var lay = V.layout(venue, prod);
  var seats = V.allSeats(venue, prod);
  var byCode = new Map(seats.map(function (s) { return [V.seatCode(s), s]; }));
  var tg = V.targets(venue, prod);
  var EYE = { stand: 1.55, sit: 1.15 };
  // 視線高度：沒填身高用標準值；填了身高，站著是身高 − 11cm、坐著是身高的 69%（標準身高約 166cm 時剛好是 1.55／1.15）
  var eyeOf = function () { var h = state.height; return h ? (state.eye === "sit" ? h * 0.69 : h - 0.11) : EYE[state.eye]; };
  var behindSet = {};
  (lay.behind || []).forEach(function (b) { behindSet[b] = true; });
  var adoBase = [tg.cage[0], tg.cage[1] - 1.3, tg.cage[2]];
  // 聲音延遲：喇叭假設吊在舞台前緣左右兩側、離地 12m（典型 end stage 的配置），聲速 343m/s，取近的那組
  // 大型體育場／巨蛋會加設時間對齊的延遲音響塔（維持主舞台發聲基準避免重影，同時提升遠距清晰度）
  var PA = [-1, 1].map(function (k) { return V.toVenue(venue, [k * (prod.stage.w / 2 + 1), 12, prod.stage.setback + prod.stage.d], prod); });
  var hasDelayTowers = !!(venue.delayTowers && venue.delayTowers.length) || !!(venue.shell && venue.shell.walls && Math.max(venue.shell.walls.x, venue.shell.walls.z) >= 90);
  function soundDelay(s, eye) {
    var e = [s.x, s.y + eye, s.z];
    return Math.min.apply(null, PA.map(function (p) { return Math.hypot(p[0] - e[0], p[1] - e[1], p[2] - e[2]); })) / 343;
  }
  var occCache = {};
  // 籠子被前面的人擋住幾 %：一般（照身高分佈）和最差（前面每個人都至少 180cm，或比你高 10cm）
  function blockedAt(s, eye) {
    var key = V.seatCode(s) + "|" + eye.toFixed(2) + "|" + state.eye;
    if (occCache[key]) return occCache[key];
    var stand = state.eye !== "sit", tall = Math.max(1.8, (state.height || 0) + 0.1);
    var o = { heightOf: V.crowdHeight, stand: stand, skip: function (p) { return !!behindSet[p.block]; } };
    var r = {
      typ: V.occlusion(seats, s, eye, adoBase, o),
      worst: V.occlusion(seats, s, eye, adoBase, { heightOf: function (p) { return Math.max(V.crowdHeight(p), tall); }, stand: stand, skip: o.skip }),
      tall: Math.round(tall * 100)
    };
    occCache[key] = r;
    return r;
  }
  var reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;
  // 觸控誤觸：iPhone Safari 不照 CSS 的 touch-action 擋雙指縮放整頁，這裡擋掉（3D 的雙指縮放走 pointer 事件，不受影響）；
  // 輸入框收起鍵盤後 iPhone 可能把整頁留在捲走的位置，拉回原位
  ["gesturestart", "gesturechange", "gestureend"].forEach(function (t) {
    document.addEventListener(t, function (e) { e.preventDefault(); }, { passive: false });
  });
  var typing = function (el) { return !!el && /^(INPUT|SELECT|TEXTAREA)$/.test(el.tagName); };
  document.addEventListener("focusout", function (e) {
    if (!typing(e.target)) return;
    setTimeout(function () { if (!typing(document.activeElement) && (window.scrollY || window.scrollX)) window.scrollTo(0, 0); }, 80);
  });
  var $ = function (id) { return document.getElementById(id); };
  var fmt = function (s) { var a = arguments; return String(s).replace(/\{(\d)\}/g, function (m, i) { return a[+i + 1]; }); };
  var state = { seat: null, eye: "stand", mode: "over", show: false, song: null, height: 0 };
  var v3d = null;
  // 版面（vf-*，scripts/venue-ui.mjs）的開關：下面的控制器載好前先是空的，呼叫都不做事
  var vf = { closePops: function () {}, openPick: function () { codeIn.focus(); }, zoom: function () {}, immerse: function () {}, ensureUi: function () {}, openSong: function () {}, openSeat: function () {} };

  // ── 區的清單：地板、各層看台（一區跨兩層的寫成「1F・2F」）──
  var blockIds = [], blockSet = {};
  for (var bi = 0; bi < seats.length; bi++) {
    var bk = seats[bi].block;
    if (!blockSet[bk]) { blockSet[bk] = true; blockIds.push(bk); }
  }
  var levelOf = {}, lvSets = {};
  seats.forEach(function (s) {
    if (s.kind === "floor") { levelOf[s.block] = "floor"; return; }
    var set = lvSets[s.block] = lvSets[s.block] || [];
    if (set.indexOf(s.level) < 0) { set.push(s.level); set.sort(); }
    levelOf[s.block] = set.join("・");
  });
  var levelKeys = ["floor"].concat(Object.keys(lvSets).map(function (b) { return levelOf[b]; }).filter(function (k, i, a) { return a.indexOf(k) === i; }).sort());
  function levelLabel(lv) {
    if (lv === "floor") return T.floor;
    return String(lv).split("・").map(function (part) {
      if (part === "下段") return UI.levelLower || part;
      if (part === "上段") return UI.levelUpper || part;
      return part;
    }).join(lang === "en" ? " / " : "・");
  }
  var sel = $("venueBlock"), rowIn = $("venueRow"), numIn = $("venueNum"), codeIn = $("venueCode"), msg = $("venuePickMsg");
  levelKeys.forEach(function (lv) {
    var ids = blockIds.filter(function (b) { return levelOf[b] === lv; });
    // 有 names 的場館（林口）照 venue.blocks 的順序（繞場一圈：橙 → 藍 → 黃），其他場館照字母排
    if (venue.names) { var order = venue.blocks.map(function (x) { return x.id; }); ids.sort(function (a, c) { return order.indexOf(a) - order.indexOf(c); }); }
    else ids.sort();
    if (!ids.length) return;
    var g = document.createElement("optgroup");
    var lvTxt = levelLabel(lv);
    g.label = lvTxt;
    ids.forEach(function (b) {
      var o = document.createElement("option");
      o.value = b;
      o.textContent = lv === "floor" ? T.floor + " " + b : lvTxt + " " + V.blockName(venue, b);
      g.appendChild(o);
    });
    sel.appendChild(g);
  });

  // ── 快速視野預設（從各場館實際座位動態算出，適用全部 9 座場館）──
  function presetSeat(kind) {
    var pool = seats.filter(function (s) { return !behindSet[s.block]; });
    if (!pool.length) pool = seats;
    if (!pool.length) return null;
    if (kind === "rand") {
      var cand = pool.length > 1 && state.seat ? pool.filter(function (s) { return s !== state.seat; }) : pool;
      return cand[Math.floor(Math.random() * cand.length)];
    }
    var cx = tg.cage[0], cz = tg.cage[2];
    var distOf = function (s) { return Math.hypot(s.x - cx, s.z - cz); };
    var stands = pool.filter(function (s) { return s.kind !== "floor"; });
    var floors = pool.filter(function (s) { return s.kind === "floor"; });
    var yMin = Infinity, yMax = -Infinity;
    stands.forEach(function (s) { if (s.y < yMin) yMin = s.y; if (s.y > yMax) yMax = s.y; });
    if (!stands.length) { yMin = 0; yMax = 0; }
    var ySpan = Math.max(0.1, yMax - yMin);
    if (kind === "front") {
      var base = floors.length ? floors : stands;
      return base.reduce(function (best, s) {
        var sc = distOf(s) + Math.abs(s.x - cx) * 1.5;
        return !best || sc < best.sc ? { s: s, sc: sc } : best;
      }, null).s;
    }
    if (kind === "mid") {
      var targetY = yMin + ySpan * 0.45;
      var src = stands.length ? stands : pool;
      var ds = src.map(distOf).sort(function (a, b) { return a - b; });
      var medD = ds[Math.floor(ds.length / 2)] || 40;
      return src.reduce(function (best, s) {
        var sc = Math.abs(s.x - cx) * 2.2 + Math.abs(s.y - targetY) * 3.0 + Math.abs(distOf(s) - medD) * 0.4;
        return !best || sc < best.sc ? { s: s, sc: sc } : best;
      }, null).s;
    }
    if (kind === "high") {
      var hiY = yMin + ySpan * 0.8;
      var hiPool = stands.filter(function (s) { return s.y >= hiY; });
      if (!hiPool.length) hiPool = stands.length ? stands : pool;
      return hiPool.reduce(function (best, s) {
        var sc = Math.abs(s.x - cx) * 2.4 - (s.y - yMin) * 1.6;
        return !best || sc < best.sc ? { s: s, sc: sc } : best;
      }, null).s;
    }
    if (kind === "side") {
      var srcSide = stands.length ? stands : pool;
      var maxX = 1;
      srcSide.forEach(function (s) { var ax = Math.abs(s.x - cx); if (ax > maxX) maxX = ax; });
      var targetYSide = yMin + ySpan * 0.35;
      return srcSide.reduce(function (best, s) {
        var ang = Math.abs(Math.atan2(s.x - cx, Math.max(1, s.z - cz)) * 180 / Math.PI);
        var sc = Math.abs(ang - 62) * 1.8 - (Math.abs(s.x - cx) / maxX) * 25 + Math.abs(s.y - targetYSide) * 1.5;
        return !best || sc < best.sc ? { s: s, sc: sc } : best;
      }, null).s;
    }
    return pool[0];
  }
  var presetsBox = $("vfPresets");
  if (presetsBox) presetsBox.addEventListener("click", function (e) {
    var b = e.target.closest("[data-preset]");
    if (!b) return;
    var s = presetSeat(b.getAttribute("data-preset"));
    if (s) choose(s, { fly: true });
  });

  var rowsOf = function (b) {
    var rs = [];
    seats.forEach(function (s) { if (s.block === b && rs.indexOf(s.row) < 0) rs.push(s.row); });
    return rs.sort(function (a, c) { return a - c; });
  };
  var rangesText = function (rr) { return rr.map(function (r) { return r[0] === r[1] ? r[0] : r[0] + "–" + r[1]; }).join("、"); };

  // 一區的代表座位：中間那排、那排中間的號碼
  function middleSeat(b) {
    var rs = rowsOf(b), row = rs[Math.floor(rs.length / 2)];
    var nums = seats.filter(function (s) { return s.block === b && s.row === row; }).map(function (s) { return s.num; }).sort(function (a, c) { return a - c; });
    return byCode.get(b + "-" + row + "-" + nums[Math.floor(nums.length / 2)]);
  }

  // ── 資訊卡 ──
  var label = function (s) { return fmt(s.kind === "floor" ? T.seatFloor : T.seatStand, V.blockName(venue, s.block), s.row, s.num); };
  var turn = function (deg) { return Math.abs(deg) < 3 ? T.ahead : fmt(deg > 0 ? T.right : T.left, Math.abs(deg)); };
  var tilt = function (deg) { return Math.abs(deg) < 2 ? "" : fmt(deg < 0 ? T.down : T.up, Math.abs(deg)); };
  var tag = function (t) { return ' <span class="venue-tag">' + t + "</span>"; };
  var esc = function (t) { return String(t).replace(/[&<>"]/g, function (c) { return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]; }); };

  // 一個座位的數字（純文字；分享卡、比較表共用）
  function seatStats(s) {
    var eye = eyeOf(), vc = V.view(s, tg.cage, eye), sz = V.nakedEye(vc.dist), occ = blockedAt(s, eye), delay = soundDelay(s, eye);
    var gates = V.gatesFor(venue, s), tix = V.ticketsFor(prod, s, venue.id).map(function (t) { return t.name[lang]; });
    return {
      dist: { k: T.toCage, v: "≈ " + Math.round(vc.dist) + " m", n: vc.dist, low: true },
      dir: { k: T.dir, v: turn(vc.yaw) + (tilt(vc.pitch) ? "・" + tilt(vc.pitch) : "") },
      size: { k: T.adoSize, v: fmt(T.cardAdo, sz.deg.toFixed(1), String(sz.fingers)), n: sz.deg },
      blocked: { k: T.blocked, v: fmt(T.blockedVal, occ.typ, occ.worst), n: occ.typ, low: true },
      delay: { k: T.delay, v: fmt(T.delayVal, delay.toFixed(2)), n: +delay.toFixed(2), low: true },
      eyeH: { k: T.eyeH, v: fmt(T.eyeVal, (s.y + eye).toFixed(1)) },
      // 示意場館（Ado 沒有在這裡的場次）不顯示票種
      ticket: lay.demo ? null : { k: T.ticket, v: (tix.length ? tix.join("・") : T.noTicket) + "（" + T.predicted + "）" },
      gate: gates.ids.length ? { k: T.gate, v: fmt(T.gateVal, gates.ids.join(lang === "en" ? ", " : "、")) } : null
    };
  }

  function renderInfo() {
    var s = state.seat, box = $("venueInfo");
    box.classList.toggle("is-empty", !s);
    if (!s) return;
    var eye = eyeOf();
    var vc = V.view(s, tg.cage, eye), vs = tg.screen ? V.view(s, tg.screen, eye) : null;
    var tix = V.ticketsFor(prod, s, venue.id).map(function (t) { return t.name[lang]; });
    var gates = V.gatesFor(venue, s);
    var notes = [];
    var eyeSz = V.nakedEye(vc.dist), occ = blockedAt(s, eye), delay = soundDelay(s, eye);
    var useDelayTower = hasDelayTowers && vc.dist >= 45;
    state.delay = delay;
    state.dist = vc.dist;
    updateReverbMix(vc.dist);
    paintClick();
    if (eyeSz.screenFirst) notes.push({ html: esc(T.screenFirst) + (v3d && tg.screen ? ' <button type="button" class="chip sm" data-look="screen">' + esc(T.lookScreen) + '</button> <button type="button" class="chip sm" data-look="cage">' + esc(T.lookCage) + "</button>" : "") });
    notes.push(fmt(T.blockedNote, occ.tall));
    if (delay >= 0.1) notes.push(fmt(T.delayNote, delay.toFixed(2)));
    if (useDelayTower && UI.delayTowerNote) notes.push(fmt(UI.delayTowerNote, delay.toFixed(2)));
    if (behindSet[s.block]) notes.push(T.behind);
    if (s.kind === "floor") notes.push(T.floorNote);
    $("venueSeatName").textContent = label(s);
    sideInfo();
    var delayHtml = esc(fmt(T.delayVal, delay.toFixed(2))) + tag(T.approx);
    if (useDelayTower && UI.delayTowerNote) delayHtml = '<span title="' + esc(fmt(UI.delayTowerNote, delay.toFixed(2))) + '">' + delayHtml + "</span>";
    var rows = [
      [T.toCage, "≈ " + Math.round(vc.dist) + " m"],
      [T.dir, esc(turn(vc.yaw)) + (tilt(vc.pitch) ? "・" + esc(tilt(vc.pitch)) : "")],
      vs ? [T.toScreen, "≈ " + Math.round(vs.dist) + " m"] : null,
      [T.adoSize, esc(fmt(T.adoSizeVal, eyeSz.deg.toFixed(1), String(eyeSz.fingers)))],
      [T.blocked, esc(fmt(T.blockedVal, occ.typ, occ.worst)) + tag(T.approx)],
      [T.delay, delayHtml],
      [T.eyeH, esc(fmt(T.eyeVal, (s.y + eye).toFixed(1)))],
      lay.demo ? null : [T.ticket, (tix.length ? esc(tix.join("・")) : esc(T.noTicket)) + tag(T.predicted)],
      gates.ids.length ? [T.gate, esc(fmt(T.gateVal, gates.ids.join(lang === "en" ? ", " : "、"))) + (gates.approx ? tag(T.approx) : "") +
        (v3d ? ' <button type="button" class="chip sm venue-walk-btn" data-walk>' + esc(T.walk) + "</button>" : "")] : null
    ].filter(Boolean);
    var st = seatStats(s);
    state.card = {
      title: label(s),
      rows: ["dist", "dir", "size", "blocked", "delay", st.gate ? "gate" : "eyeH"].map(function (k) { return [st[k].k, st[k].v]; })
    };
    renderCompare();
    renderReviews(s);
    $("venueStats").innerHTML = rows.map(function (r) { return "<div><dt>" + esc(r[0]) + "</dt><dd>" + r[1] + "</dd></div>"; }).join("");
    var nb = $("venueNotes");
    nb.innerHTML = notes.map(function (n) { return "<li>" + (typeof n === "string" ? esc(n) : n.html) + "</li>"; }).join("");
    nb.hidden = !notes.length;
    renderSide(s, vc, eye);
  }

  // ── 側面視線圖：左邊是籠子，右邊是你；水平是到籠子的水平距離，垂直是高度 ──
  function renderSide(s, vc, eye) {
    var svg = $("venueSide");
    if (!svg) return;
    var W = 320, H = 150, pad = 14;
    var span = Math.max(vc.flat + 6, 30), top = Math.max(s.y + eye + 4, 14);
    var k = Math.min((W - 2 * pad) / span, (H - 2 * pad) / top);
    var X = function (d) { return pad + d * k; }, Y = function (y) { return H - pad - y * k; };
    var c = prod.cage, st = prod.stage;
    var front = st.setback + st.d - c.at[2];          // 籠子到舞台前緣
    var ex = X(vc.flat), ey = Y(s.y + eye), cx = X(0), cy = Y(tg.cage[1]);
    var p = [];
    p.push('<line class="vs-ground" x1="0" x2="' + W + '" y1="' + Y(0) + '" y2="' + Y(0) + '"/>');
    p.push('<rect class="vs-stage" x="' + X(-3) + '" y="' + Y(st.h) + '" width="' + ((front + 3) * k) + '" height="' + (st.h * k) + '"/>');
    // 上層平台（stage.riser）：籠子站在上面
    if (st.riser) { var rf = st.setback + (st.riser.z || 0) + st.riser.d - c.at[2]; p.push('<rect class="vs-stage" x="' + X(-3) + '" y="' + Y(st.h + st.riser.h) + '" width="' + ((rf + 3) * k) + '" height="' + (st.riser.h * k) + '"/>'); }
    p.push('<rect class="vs-cage" x="' + X(-c.d / 2) + '" y="' + Y(c.at[1] + c.h) + '" width="' + (c.d * k) + '" height="' + (c.h * k) + '"/>');
    if (s.y > 0.5) p.push('<path class="vs-stand" d="M' + (ex - 10) + " " + Y(0) + "V" + Y(s.y) + "H" + (ex + 6) + "V" + Y(0) + 'Z"/>');
    p.push('<line class="vs-sight" x1="' + ex + '" y1="' + ey + '" x2="' + cx + '" y2="' + cy + '"/>');
    p.push('<circle class="vs-eye" cx="' + ex + '" cy="' + ey + '" r="4"/>');
    p.push('<circle class="vs-ado" cx="' + cx + '" cy="' + cy + '" r="3"/>');
    p.push('<text class="vs-txt" x="' + ((ex + cx) / 2) + '" y="' + (Math.min(ey, cy) - 6) + '" text-anchor="middle">' + Math.round(vc.dist) + " m</text>");
    svg.setAttribute("viewBox", "0 0 " + W + " " + H);
    svg.innerHTML = p.join("");
    svg.setAttribute("aria-label", fmt(T.sideAlt, (s.y + eye).toFixed(1), Math.round(vc.flat)));
  }

  // ── 迷你座位圖：選到的區亮起來，座位位置放一個點 ──
  var map = document.querySelector(".venue-map-wrap svg");
  var mapScale = map ? +map.getAttribute("data-scale") : 1;
  var MW = venue.shell.walls.x + 4, MD = venue.shell.walls.z + 4;
  function renderMap() {
    if (!map) return;
    var s = state.seat;
    [].forEach.call(map.querySelectorAll(".vm-block"), function (g) {
      var on = !!s && g.getAttribute("data-block") === s.block;
      g.classList.toggle("is-on", on);
      g.setAttribute("aria-pressed", String(on));
    });
    var mk = map.querySelector("#vmMark");
    if (mk) {
      mk.style.display = s ? "" : "none";
      if (s) {
        var bg = map.querySelector('.vm-block[data-block="' + s.block + '"]');
        var sh = bg && bg.getAttribute("data-shift"), dx = 0, dz = 0;
        if (sh) { var sp = sh.split(","); dx = +sp[0] || 0; dz = +sp[1] || 0; }
        mk.setAttribute("transform", "translate(" + (s.x + dx + MW) * mapScale + " " + (s.z + dz + MD) * mapScale + ")");
      }
    }
  }
  // 左上的座位圖很小：點一下（或角落的放大鈕）放大成畫面中間的視窗，在大圖上點區才選座位、選完自己關。
  // 放大時把同一張圖搬進視窗、關掉再搬回來（亮哪一區、座位點都跟著同一張圖）
  var mapDlg = $("vfMapDlg"), mapHome = $("vfMapHome");
  var mapIsBig = function () { return !!(mapDlg && mapDlg.open); };
  function restoreMap() {
    if (map && mapHome && map.parentNode !== mapHome) mapHome.insertBefore(map, mapHome.firstChild);
  }
  function openMap() {
    if (!map || !mapDlg || mapIsBig()) return;
    vf.closePops();
    $("vfMapBody").appendChild(map);
    mapDlg.showModal();
  }
  if (mapDlg && mapHome) mapDlg.addEventListener("close", restoreMap);
  if ($("vfMapOpen")) $("vfMapOpen").addEventListener("click", function (e) { e.stopPropagation(); openMap(); });
  if (map) {
    var pickBlock = function (g) {
      var b = g.getAttribute("data-block");
      if (!b) return;
      choose(middleSeat(b), { fly: true });
      if (mapIsBig()) { mapDlg.close(); restoreMap(); }
    };
    map.addEventListener("click", function (e) {
      var g = e.target.closest(".vm-block");
      if (mapDlg && !mapIsBig()) { e.stopPropagation(); openMap(); return; }
      if (g) pickBlock(g);
    });
    map.addEventListener("keydown", function (e) {
      if (e.key !== "Enter" && e.key !== " ") return;
      var g = e.target.closest(".vm-block");
      if (!g) return;
      e.preventDefault();
      if (mapDlg && !mapIsBig()) openMap(); else pickBlock(g);
    });
  }

  // ── 選座位 ──
  function syncPicker() {
    var s = state.seat;
    if (!s) return;
    sel.value = s.block;
    rowIn.value = s.row;
    numIn.value = s.num;
    codeIn.value = V.seatCode(s);
  }
  var booted = false;
  function syncUrl() {
    if (!booted) return;
    var u = new URL(location.href);
    // 隨機帶入的座位不寫進網址：重新整理會換一個，但分享連結（shareUrl）會明確帶上 ?seat=
    if (state.seat && !state.randomSeat) u.searchParams.set("seat", V.seatCode(state.seat)); else u.searchParams.delete("seat");
    if (state.eye === "sit") u.searchParams.set("eye", "sit"); else u.searchParams.delete("eye");
    if ((state.mode === "over" && state.seat) || state.mode === "ado") u.searchParams.set("view", state.mode); else u.searchParams.delete("view");
    if (heatMode && heatMode !== "level") u.searchParams.set("heat", heatMode); else u.searchParams.delete("heat");
    if (songsLoaded) {
      if (state.song) u.searchParams.set("song", state.song); else u.searchParams.delete("song");
      if (state.song && state.src === "mv" && songById[state.song] && songById[state.song].live) u.searchParams.set("src", "mv"); else u.searchParams.delete("src");
    }
    if (state.height) u.searchParams.set("h", Math.round(state.height * 100)); else u.searchParams.delete("h");
    if (state.vs) u.searchParams.set("vs", V.seatCode(state.vs)); else u.searchParams.delete("vs");
    history.replaceState(null, "", u.pathname + u.search + u.hash);
  }
  function say(text) { msg.textContent = text || ""; msg.hidden = !text; }

  function choose(s, opt) {
    opt = opt || {};
    if (!s) return;
    if (booted) initView = null;
    state.seat = s;
    state.randomSeat = !!opt.random;
    if ($("vfRandNote")) $("vfRandNote").hidden = !state.randomSeat;
    if (state.vs === s) { state.vs = null; vsIn.value = ""; if (v3d) v3d.setCompare(null); }
    say("");
    vf.closePops();
    syncPicker();
    renderInfo();
    renderMap();
    syncUrl();
    if (v3d) { v3d.setSeat(s, eyeOf(), { fly: opt.fly !== false && !reduce, stand: state.eye !== "sit" }); setMode("seat"); }
  }

  function tryPick(block, row, num) {
    var s = byCode.get(block + "-" + row + "-" + num);
    if (s) { choose(s, { fly: true }); return true; }
    var rs = rowsOf(block);
    if (!rs.length) { say(T.notFound); return false; }
    var rr = V.rowRanges(seats, block, row);
    say(T.notFound + " " + (rr.length ? fmt(T.rowHint, rangesText(rr)) : fmt(T.rowRange, rs[0], rs[rs.length - 1])));
    return false;
  }

  $("venuePick").addEventListener("submit", function (e) {
    e.preventDefault();
    var p = V.parseAny(codeIn.value.replace(/^(地板|アリーナ|floor)\s*/i, ""));
    if (!p) { say(T.notFound); return; }
    tryPick(p.block, p.row, p.num);
  });
  sel.addEventListener("change", function () { choose(middleSeat(sel.value), { fly: true }); });
  // 排、號的加減：跳到這排（這區）下一個存在的座位
  function step(which, d) {
    var s = state.seat || middleSeat(sel.value);
    if (which === "row") {
      var rs = rowsOf(s.block), i = rs.indexOf(s.row) + d;
      if (i < 0 || i >= rs.length) return;
      var row = rs[i];
      var cand = seats.filter(function (x) { return x.block === s.block && x.row === row; });
      cand.sort(function (a, b) { return Math.abs(a.num - s.num) - Math.abs(b.num - s.num); });
      choose(cand[0], { fly: false });
    } else {
      var nums = seats.filter(function (x) { return x.block === s.block && x.row === s.row; }).map(function (x) { return x.num; }).sort(function (a, b) { return a - b; });
      var j = nums.indexOf(s.num) + d;
      if (j < 0 || j >= nums.length) return;
      choose(byCode.get(s.block + "-" + s.row + "-" + nums[j]), { fly: false });
    }
  }
  [].forEach.call(document.querySelectorAll("[data-step]"), function (b) {
    b.addEventListener("click", function () { step(b.getAttribute("data-step"), +b.getAttribute("data-d")); });
  });
  [rowIn, numIn].forEach(function (inp) {
    inp.addEventListener("change", function () { tryPick(sel.value, +rowIn.value, +numIn.value); });
  });

  // ── 坐／站 ──
  [].forEach.call(document.querySelectorAll('input[name="venueEye"]'), function (r) {
    r.addEventListener("change", function () {
      if (!r.checked) return;
      state.eye = r.value;
      renderInfo();
      syncUrl();
      if (v3d) v3d.setEye(eyeOf(), state.eye !== "sit");
      if (heatMode === "occ") applyHeat("occ");
    });
  });
  // 自己的身高（選填，公分）：視線高度和「最差情況」照這個算
  var hIn = $("venueHeight");
  hIn.addEventListener("change", function () {
    var v = +hIn.value;
    state.height = v >= 120 && v <= 210 ? v / 100 : 0;
    if (!state.height) hIn.value = "";
    renderInfo();
    syncUrl();
    if (v3d) v3d.setEye(eyeOf(), state.eye !== "sit");
    if (heatMode === "occ") applyHeat("occ");
  });
  // 真實大小：畫面在眼前佔的角度＝3D 鏡頭的視角，Ado 看起來跟現場肉眼一樣大
  //   一個 CSS 像素幾 mm、眼睛離螢幕多遠：先照裝置估（手機約 0.165mm、30cm；平板 0.19mm、40cm；電腦 0.22mm、60cm），
  //   拿信用卡校正（直放，寬 53.98mm）；存在這台裝置（localStorage），不放網址（每台螢幕不一樣）
  var CARD_MM = 53.98, LIFE_KEY = "ado-venue-life";
  var lifeGuess = (function () {
    var coarse = matchMedia("(pointer: coarse)").matches, short = Math.min(screen.width, screen.height);
    return coarse && short < 600 ? { mm: 0.165, dist: 300 } : coarse ? { mm: 0.19, dist: 400 } : { mm: 0.22, dist: 600 };
  })();
  var life = (function () {
    try { var j = JSON.parse(localStorage.getItem(LIFE_KEY) || "null"); if (j && j.mm > 0.05 && j.mm < 1 && j.dist >= 150 && j.dist <= 2000) return j; } catch (e) {}
    return { on: false, mm: lifeGuess.mm, dist: lifeGuess.dist };
  })();
  var lifeBtn = $("venueLife"), cardIn = $("venueCard"), distIn = $("venueDist"), lifePop = lifeBtn.closest(".vf-pop");
  // 卡片框：放在 body 上、畫面正中間（手機上比彈出框寬）；只在校正區看得到的時候出現
  var cardBox = document.createElement("div");
  cardBox.className = "vf-life-card";
  cardBox.id = "venueCardBox";
  cardBox.setAttribute("aria-hidden", "true");
  cardBox.hidden = true;
  document.body.appendChild(cardBox);
  function showCard() { cardBox.hidden = !life.on || (lifePop && lifePop.hidden); }
  if (lifePop) new MutationObserver(showCard).observe(lifePop, { attributes: true, attributeFilter: ["hidden"] });
  function saveLife() { try { localStorage.setItem(LIFE_KEY, JSON.stringify(life)); } catch (e) {} }
  function paintLife() {
    lifeBtn.setAttribute("aria-pressed", life.on ? "true" : "false");
    $("venueLifeCal").hidden = !life.on;
    var px = Math.round(CARD_MM / life.mm);
    cardIn.value = px;
    cardBox.style.width = px + "px";
    distIn.value = Math.round(life.dist / 10);
    showCard();
  }
  function applyLife() {
    paintLife();
    saveLife();
    if (!v3d) return;
    // 打開時先坐回座位（俯瞰沒有「肉眼」可言）
    if (life.on && state.mode !== "seat" && state.mode !== "ado" && state.seat) { setMode("seat"); v3d.setMode("seat", { fly: !reduce }); }
    vf.zoom(v3d.lifeSize(life.on ? { mm: life.mm, dist: life.dist } : null), life.on);
  }
  lifeBtn.addEventListener("click", function () { life.on = !life.on; applyLife(); });
  cardIn.addEventListener("input", function () { life.mm = CARD_MM / +cardIn.value; applyLife(); });
  distIn.addEventListener("change", function () {
    var v = +distIn.value;
    if (v >= 15 && v <= 200) life.dist = v * 10;
    applyLife();
  });
  $("venueLifeReset").addEventListener("click", function () { life.mm = lifeGuess.mm; life.dist = lifeGuess.dist; applyLife(); });
  paintLife();

  // 從入口走到座位（2.6）：路線照 shared/venue.js 的 walkPath 推估
  $("venueStats").addEventListener("click", function (e) {
    if (!e.target.closest("[data-walk]") || !v3d || !state.seat) return;
    var ar = V.area(venue, prod);
    var pts = V.walkPath(venue, seats, state.seat, ar.wall != null ? { back: ar.wall } : {}), g = pts[0].gate;
    setMode("seat");
    $("venueHint").textContent = g ? fmt(T.walkingGate, g) : T.walking;
    stage.scrollIntoView({ block: "nearest", behavior: reduce ? "auto" : "smooth" });
    v3d.walk(pts, eyeOf(), function () { setMode("seat"); });
  });
  // 看大螢幕／看籠子（肉眼模式：遠的位置主要看螢幕）
  $("venueNotes").addEventListener("click", function (e) {
    var b = e.target.closest("[data-look]");
    if (!b || !v3d) return;
    if (state.mode !== "seat" && state.seat) { setMode("seat"); v3d.setMode("seat", { fly: false }); }
    v3d.look(b.getAttribute("data-look"));
  });

  // ── 分享連結 ──
  // 即使目前座位是隨機帶入（網址列不記），分享連結一律明確帶上 ?seat=，避免對方點開跳到別的座位
  // 這區有分享頁（每區一張預覽圖）就複製那個網址：venue/<場館>/b/<區>/?seat=…，打開會轉回這頁同一個座位
  function shareUrl() {
    var u = new URL(location.href);
    if (state.seat) u.searchParams.set("seat", V.seatCode(state.seat));
    var blk = state.seat && state.seat.block;
    if (!blk || (cfg.shareBlocks || []).indexOf(blk) < 0) return u.href;
    return u.origin + u.pathname.replace(/[^/]*$/, "") + "b/" + blk.toLowerCase() + "/" + u.search + u.hash;
  }
  $("venueCopy").addEventListener("click", function () {
    var b = this, url = shareUrl();
    var done = function () { b.classList.add("is-done"); b.querySelector("span").textContent = T.copied; setTimeout(function () { b.classList.remove("is-done"); b.querySelector("span").textContent = T.copy; }, 1800); };
    if (navigator.clipboard && navigator.clipboard.writeText) navigator.clipboard.writeText(url).then(done, function () { prompt("", url); });
    else prompt("", url);
  });

  // ── 座位心得（2.9）：同一區的文字心得；若該區已有目前語言的心得則只顯示目前語言，避免重複塞入未翻譯段落 ──
  function renderReviews(s) {
    var box = $("venueReviews"), all = V.notesFor(cfg.notes, s, lang);
    var own = all.filter(function (n) { return n.lang === lang; });
    var list = own.length ? own : all;
    box.hidden = false;
    $("venueReviewList").innerHTML = list.slice(0, 5).map(function (n) {
      var meta = [n.rows ? fmt(T.reviewTag, n.block, n.rows[0] === n.rows[1] ? n.rows[0] : n.rows[0] + "–" + n.rows[1]) : n.block, n.event, n.date].filter(Boolean).join("・");
      var src = n.source.url ? '<a href="' + esc(n.source.url) + '" target="_blank" rel="noopener">' + esc(n.source.name) + "</a>" : esc(n.source.name);
      return '<li lang="' + esc(n.lang) + '"><p>' + esc(n.text) + '</p><span class="venue-review-meta">' + esc(meta) + "・" + src + "</span></li>";
    }).join("");
    $("venueReviewEmpty").hidden = list.length > 0;
    if (cfg.form && cfg.form.url) $("venueReviewLink").href = cfg.form.url + "?usp=pp_url&entry." + cfg.form.entry + "=" + encodeURIComponent((UI.reviewPrefix || "【座位心得】") + cfg.venueName + " " + V.seatCode(s));
  }

  // ── 兩個座位並排（2.8）：輸入另一個座號，3D 畫面切兩半、下面一張比較表；支援 A↔B 互換與 1.0× 倍率同步 ──
  var vsIn = $("venueVs"), swapVsBtn = $("venueSwapVs"), syncZoomBtn = $("venueSyncZoom"), syncZoom = false;
  function enforceSyncZoom() {
    if (!syncZoom || !state.vs || !v3d) return;
    if (life.on) { life.on = false; paintLife(); saveLife(); }
    if (Math.abs(v3d.getZoom() - 1) > 0.01) vf.zoom(v3d.zoom(1), false);
  }
  function renderCompare() {
    var a = state.seat, b = state.vs, tb = $("venueCmpTable"), lb = $("venueCmpLabels");
    $("venueVsClear").hidden = !b;
    if (swapVsBtn) swapVsBtn.hidden = !(a && b);
    if (syncZoomBtn) { syncZoomBtn.hidden = !(a && b && v3d); syncZoomBtn.setAttribute("aria-pressed", String(syncZoom)); }
    tb.hidden = !(a && b);
    lb.hidden = !(a && b && v3d);
    stage.classList.toggle("is-cmp", !!(a && b && v3d));
    stage.classList.toggle("is-cmp-v", !!(a && b && v3d) && stage.clientHeight > stage.clientWidth * 1.05);
    if (!a || !b) { tb.innerHTML = ""; return; }
    var A = seatStats(a), B = seatStats(b);
    var syncTag = syncZoom ? " · 1.0×" : "";
    lb.children[0].textContent = "A　" + label(a) + syncTag;
    lb.children[1].textContent = "B　" + label(b) + syncTag;
    var head = "<thead><tr><th></th><th>A　" + esc(label(a)) + "</th><th>B　" + esc(label(b)) + "</th></tr></thead>";
    var body = ["dist", "dir", "size", "blocked", "delay", "eyeH", "ticket", "gate"].filter(function (k) { return A[k] && B[k]; }).map(function (k) {
      var x = A[k], y = B[k], bx = "", by = "";
      if (x.n != null && x.n !== y.n) { var aWin = x.low ? x.n < y.n : x.n > y.n; bx = aWin ? ' class="is-better"' : ""; by = aWin ? "" : ' class="is-better"'; }
      return "<tr><th scope=\"row\">" + esc(x.k) + "</th><td" + bx + ">" + esc(x.v) + "</td><td" + by + ">" + esc(y.v) + "</td></tr>";
    }).join("");
    tb.innerHTML = head + "<tbody>" + body + "</tbody>";
  }
  function setVs(b) {
    state.vs = b && b !== state.seat ? b : null;
    vsIn.value = state.vs ? V.seatCode(state.vs).replace(/-/g, " ") : "";
    $("venueVsMsg").hidden = true;
    if (v3d) v3d.setCompare(state.vs);
    enforceSyncZoom();
    renderCompare();
    syncUrl();
  }
  $("venueCmp").addEventListener("submit", function (e) {
    e.preventDefault();
    var p = V.parseAny(vsIn.value.replace(/^(地板|アリーナ|floor)\s*/i, ""));
    var b = p && byCode.get(p.block + "-" + p.row + "-" + p.num);
    if (!b) { $("venueVsMsg").textContent = T.notFound; $("venueVsMsg").hidden = false; return; }
    if (!state.seat) { choose(b, { fly: true }); vsIn.value = ""; return; }
    setVs(b);
  });
  $("venueVsClear").addEventListener("click", function () { setVs(null); });
  if (swapVsBtn) swapVsBtn.addEventListener("click", function () {
    if (!state.seat || !state.vs) return;
    var prevA = state.seat, prevB = state.vs;
    state.vs = prevA;
    choose(prevB, { fly: false });
    setVs(prevA);
  });
  if (syncZoomBtn) syncZoomBtn.addEventListener("click", function () {
    syncZoom = !syncZoom;
    enforceSyncZoom();
    renderCompare();
    maybeStartVenueCoach();
  });
  addEventListener("resize", function () { if (state.vs) renderCompare(); });

  // ── 存成圖片：座位卡（js/share-card.js 按下才動態載入）；有 3D 就放現在這個畫面 ──
  var cardBtn = $("venueCardBtn"), cardLoading = null;
  var mapPts = [];
  for (var mi = 0; mi < seats.length; mi++) { if (!behindSet[seats[mi].block]) mapPts.push(seats[mi].x, seats[mi].z); }
  var st0 = V.toVenue(venue, [-prod.stage.w / 2, 0, prod.stage.setback], prod), st1 = V.toVenue(venue, [prod.stage.w / 2, 0, prod.stage.setback + prod.stage.d], prod);
  function ensureCard() {
    if (window.ADO_CARD) return Promise.resolve(window.ADO_CARD);
    if (!cfg.cardAsset) return Promise.resolve(null);
    if (cardLoading) return cardLoading;
    cardLoading = new Promise(function (resolve, reject) {
      var sc = document.createElement("script");
      sc.src = new URL(cfg.cardAsset, document.baseURI).href;
      sc.onload = function () { resolve(window.ADO_CARD || null); };
      sc.onerror = function (e) { cardLoading = null; reject(e); };
      document.head.appendChild(sc);
    });
    return cardLoading;
  }
  cardBtn.hidden = !(window.ADO_CARD || cfg.cardAsset);
  cardBtn.addEventListener("click", function () {
    var s = state.seat;
    if (!s || cardBtn.disabled) return;
    cardBtn.disabled = true;
    var W = venue.shell.walls;
    ensureCard().then(function (CARD) {
      if (!CARD) return null;
      return CARD.seat({
        brand: cfg.brand, kicker: cfg.tourName, title: state.card.title, sub: cfg.venueName,
        image: v3d ? v3d.snapshot() : null,
        map: { pts: mapPts, me: [s.x, s.z], cage: [tg.cage[0], tg.cage[2]], w: W.x * 2, d: W.z * 2,
          stage: [Math.min(st0[0], st1[0]), Math.min(st0[2], st1[2]), Math.max(st0[0], st1[0]), Math.max(st0[2], st1[2])] },
        rows: state.card.rows, site: "ado.kuti.cc", tagline: T.cardNote, colors: song.data ? song.data.pen : []
      }).then(function (blob) {
        return CARD.deliver(blob, "ado-" + venue.id + "-" + V.seatCode(s) + ".png", state.card.title + " " + shareUrl());
      });
    }).then(function (r) {
      if (!r || r === "cancel") return;
      cardBtn.classList.add("is-done");
      cardBtn.querySelector("span").textContent = T.cardDone;
      setTimeout(function () { cardBtn.classList.remove("is-done"); cardBtn.querySelector("span").textContent = T.card; }, 1800);
    }).catch(function (e) { console.warn("card", e); }).then(function () { cardBtn.disabled = false; });
  });

  // ── 鏡頭模式 ──
  function setMode(m) {
    var prev = state.mode;
    state.mode = m;
    if (app) app.classList.toggle("is-over", m === "over");
    [].forEach.call(document.querySelectorAll("[data-mode]"), function (b) { b.setAttribute("aria-pressed", String(b.getAttribute("data-mode") === m)); });
    $("venueHint").textContent = m === "seat" ? T.hint : m === "ado" ? T.hintAdo : T.hintOver;
    syncUrl();
    if (booted && m === "over" && prev !== "over" && v3d && window.ADO_COACH && !window.ADO_COACH.active() && UI.hintHeat) {
      var hb = $("vfHeat");
      if (hb && !window.ADO_COACH.seen("ado-hint-venue-heat-v1")) {
        hb.classList.remove("is-pulse");
        void hb.offsetWidth;
        hb.classList.add("is-pulse");
      }
      window.ADO_COACH.microHint("ado-hint-venue-heat-v1", UI.hintHeat, { pos: "top", theme: "dark", closeLabel: UI.close });
    }
  }
  // ── 俯瞰熱區色圖：依距離／遮擋率／票種幫全場座位上色（3D 俯瞰視角使用）──
  var heatMode = "level", heatCache = {};
  var HEAT_DARK = "#242a3a";
  var TICKET_COLOR = { VIP: "#fbbf24", S: "#38bdf8", A: "#a78bfa" };
  function lerpHex(c0, c1, k) {
    k = Math.max(0, Math.min(1, k));
    var p = function (h, o) { return parseInt(h.slice(o, o + 2), 16); };
    var ch = function (o) { return ("0" + Math.round(p(c0, o) + (p(c1, o) - p(c0, o)) * k).toString(16)).slice(-2); };
    return "#" + ch(1) + ch(3) + ch(5);
  }
  function ramp3(a, b, c, k) {
    return k < 0.5 ? lerpHex(a, b, k * 2) : lerpHex(b, c, (k - 0.5) * 2);
  }
  function heatColors(mode) {
    if (mode === "level") return { list: null };
    if (mode === "dist") {
      if (heatCache.dist) return heatCache.dist;
      var ds = new Array(seats.length), dMin = Infinity, dMax = 0;
      for (var i = 0; i < seats.length; i++) {
        var s = seats[i];
        if (behindSet[s.block]) { ds[i] = -1; continue; }
        var d = Math.hypot(s.x - tg.cage[0], s.y + 1.4 - tg.cage[1], s.z - tg.cage[2]);
        ds[i] = d;
        if (d < dMin) dMin = d;
        if (d > dMax) dMax = d;
      }
      var span = Math.max(1, dMax - dMin);
      var list = ds.map(function (d) { return d < 0 ? HEAT_DARK : ramp3("#22d3ee", "#facc15", "#f43f5e", (d - dMin) / span); });
      return (heatCache.dist = { list: list, min: Math.round(dMin), max: Math.round(dMax) });
    }
    if (mode === "occ") {
      var eye = eyeOf(), stand = state.eye !== "sit", key = "occ|" + eye.toFixed(2) + "|" + stand;
      if (heatCache[key]) return heatCache[key];
      // 每區每排取中心代表座算遮擋（單視線快速估算），大巨蛋 4.5 萬席也能在數十毫秒內完成
      var groups = new Map();
      for (var j = 0; j < seats.length; j++) {
        var sj = seats[j];
        if (behindSet[sj.block]) continue;
        var gk = sj.block + "|" + sj.row;
        if (!groups.has(gk)) groups.set(gk, []);
        groups.get(gk).push(j);
      }
      var opts = { heightOf: V.crowdHeight, stand: stand, lean: [0], skip: function (p) { return !!behindSet[p.block]; } };
      var out = new Array(seats.length);
      for (var k = 0; k < seats.length; k++) out[k] = HEAT_DARK;
      groups.forEach(function (idxs) {
        var rep = seats[idxs[Math.floor(idxs.length / 2)]];
        var pct = V.occlusion(seats, rep, eye, adoBase, opts);
        var col = ramp3("#34d399", "#fbbf24", "#ef4444", Math.min(1, pct / 80));
        for (var m = 0; m < idxs.length; m++) out[idxs[m]] = col;
      });
      return (heatCache[key] = { list: out });
    }
    if (mode === "ticket") {
      if (heatCache.ticket) return heatCache.ticket;
      var seen = {}, items = [];
      var tList = seats.map(function (s) {
        if (behindSet[s.block]) return HEAT_DARK;
        var ts = V.ticketsFor(prod, s, venue.id);
        if (!ts.length) return HEAT_DARK;
        var t0 = ts[0], col = TICKET_COLOR[t0.id] || "#60a5fa";
        if (!seen[t0.id]) { seen[t0.id] = true; items.push({ id: t0.id, name: t0.name[lang] || t0.id, col: col }); }
        return col;
      });
      return (heatCache.ticket = { list: tList, items: items });
    }
    return { list: null };
  }
  function paintHeatLegend(mode, res) {
    var box = $("vfHeatLegend");
    if (!box) return;
    if (mode === "level") { box.hidden = true; box.innerHTML = ""; return; }
    box.hidden = false;
    if (mode === "dist") {
      box.innerHTML = '<span>' + esc(fmt(UI.heatNear, res.min)) + '</span><i class="vf-heat-bar is-dist" aria-hidden="true"></i><span>' + esc(fmt(UI.heatFar, res.max)) + '</span>';
    } else if (mode === "occ") {
      box.innerHTML = '<span>' + esc(UI.heatClear) + '</span><i class="vf-heat-bar is-occ" aria-hidden="true"></i><span>' + esc(UI.heatBlocked) + '</span>';
    } else if (mode === "ticket") {
      box.innerHTML = (res.items || []).map(function (it) {
        return '<span class="vf-heat-dot"><i style="background:' + it.col + '" aria-hidden="true"></i>' + esc(it.name) + '</span>';
      }).join("");
    }
  }
  function applyHeat(mode) {
    heatMode = mode || "level";
    [].forEach.call(document.querySelectorAll("[data-heat]"), function (b) {
      b.setAttribute("aria-pressed", String(b.getAttribute("data-heat") === heatMode));
    });
    var res = heatColors(heatMode);
    paintHeatLegend(heatMode, res);
    if (v3d && v3d.setHeat) v3d.setHeat(heatMode, res.list);
    syncUrl();
  }
  [].forEach.call(document.querySelectorAll("[data-heat]"), function (b) {
    b.addEventListener("click", function () {
      var m = b.getAttribute("data-heat");
      applyHeat(m);
    });
  });
  [].forEach.call(document.querySelectorAll("[data-mode]"), function (b) {
    b.addEventListener("click", function () {
      var m = b.getAttribute("data-mode");
      if (m === "seat" && !state.seat) { vf.openPick(); return; }
      setMode(m);
      if (v3d) v3d.setMode(m, { fly: !reduce });
    });
  });

  // ── 鍵盤操控與使用教學視窗：1–3 視角、方向鍵／WASD 轉頭或旋轉、+/-/0 縮放、[/] 換號換排、? 使用教學視窗、/ 選座位、Shift+S 坐站、H 純觀演、Space 播放、P 揮手燈、F 特效 ──
  var helpDlg = $("venueHelpDlg"), helpBtn = $("venueHelpBtn"), helpReplay = $("venueHelpReplay");
  function toggleHelp() {
    if (!helpDlg) return;
    if (helpDlg.open) helpDlg.close();
    else { vf.closePops(); helpDlg.showModal(); }
  }
  if (helpBtn) helpBtn.addEventListener("click", function (e) { e.stopPropagation(); toggleHelp(); });
  if (helpDlg) {
    var vhTabs = [].slice.call(helpDlg.querySelectorAll('[role="tab"]'));
    var setVhTab = function (tab) {
      vhTabs.forEach(function (t) {
        var on = t === tab;
        t.setAttribute("aria-selected", String(on));
        t.tabIndex = on ? 0 : -1;
        var p = document.getElementById(t.getAttribute("aria-controls"));
        if (p) p.hidden = !on;
      });
    };
    vhTabs.forEach(function (t) {
      t.addEventListener("click", function () { setVhTab(t); });
      t.addEventListener("keydown", function (e) {
        if (e.key !== "ArrowLeft" && e.key !== "ArrowRight") return;
        e.preventDefault();
        var i = (vhTabs.indexOf(t) + (e.key === "ArrowRight" ? 1 : -1) + vhTabs.length) % vhTabs.length;
        vhTabs[i].focus(); setVhTab(vhTabs[i]);
      });
    });
  }
  var venueCoachStarted = false;
  function startVenueCoach(manual) {
    if (!window.ADO_COACH) return false;
    if (helpDlg && helpDlg.open) helpDlg.close();
    if (vf.isPure && vf.isPure()) vf.setPure(false);
    vf.closePops();
    var isTouch = matchMedia("(pointer: coarse)").matches;
    var has3d = !!v3d;
    var prevTabWasSeat = true;
    var steps = [
      {
        beforeEnter: function () { vf.ensureUi({ tl: true }); },
        target: [".vf-seatcard", "#vfSeatBtn"],
        title: UI.tour1T,
        body: function () { return state.randomSeat ? UI.tour1BRand : UI.tour1B; },
        sub: UI.tour1S
      },
      {
        when: function () { return has3d; },
        beforeEnter: function () { vf.ensureUi({ tr: true }); },
        target: [".vf-modes"],
        title: UI.tour2T,
        body: isTouch ? UI.tour2BTouch : UI.tour2BMouse,
        sub: UI.tour2S
      },
      {
        when: function () { return has3d; },
        beforeEnter: function () {
          var seatTabEl = document.querySelector('[data-tab="seat"]');
          prevTabWasSeat = !seatTabEl || seatTabEl.getAttribute("aria-selected") === "true";
          vf.ensureUi({ sheet: true });
          vf.openSong();
        },
        afterLeave: function () {
          if (prevTabWasSeat && !state.song) vf.openSeat();
        },
        target: ["#vfSheet", "#vfTabSongBtn", ".vf-actions"],
        title: UI.tour3T,
        body: UI.tour3B,
        sub: isTouch ? UI.tour3STouch : UI.tour3SMouse
      },
      {
        when: function () { return has3d && !!$("venueCheer") && !$("venueCheer").hidden; },
        target: ["#venueCheer"],
        radius: 999,
        pad: 8,
        title: UI.tourCheerT,
        body: UI.tourCheerB,
        sub: isTouch ? UI.tourCheerSTouch : UI.tourCheerSMouse
      },
      {
        when: function () { return has3d; },
        beforeEnter: function () { vf.ensureUi({ tr: true }); },
        target: ["#vfAdjustBtn", "#venueHelpBtn"],
        title: UI.tour4T,
        body: UI.tour4B,
        sub: isTouch ? UI.tour4STouch : UI.tour4SMouse
      }
    ];
    return window.ADO_COACH.start(steps, {
      key: "ado-tour-venue-v1",
      theme: "dark",
      labels: {
        prev: UI.tourPrev,
        next: UI.tourNext,
        done: UI.tourDone,
        skip: UI.tourSkip,
        close: UI.tourClose,
        ariaLabel: UI.helpTitle,
        stepOf: UI.tourStepOf
      }
    });
  }
  function maybeStartVenueCoach() {
    if (venueCoachStarted || !window.ADO_COACH) return;
    var force = false;
    try { force = new URLSearchParams(location.search).get("tour") === "1"; } catch (e) {}
    if (!force && (autoPlay || fromSong || song.playing)) return;
    if (!window.ADO_COACH.shouldAuto("ado-tour-venue-v1")) return;
    venueCoachStarted = true;
    setTimeout(function () {
      if (document.querySelector("dialog[open]") || song.playing) return;
      startVenueCoach(false);
    }, 500);
  }
  if (helpReplay) {
    helpReplay.addEventListener("click", function () {
      if (helpDlg && helpDlg.open) helpDlg.close();
      setTimeout(function () { startVenueCoach(true); }, 80);
    });
  }
  function nudgeCanvas(dx, dy) {
    var canvas = stage && stage.querySelector("canvas");
    if (!canvas || typeof PointerEvent !== "function") return;
    var r = canvas.getBoundingClientRect();
    if (!r.width || !r.height) return;
    var cx = r.left + r.width / 2, cy = r.top + r.height / 2;
    var origCap = canvas.setPointerCapture, origRel = canvas.releasePointerCapture;
    canvas.setPointerCapture = function () {};
    canvas.releasePointerCapture = function () {};
    try {
      var base = { bubbles: true, cancelable: true, pointerId: 1, pointerType: "mouse", isPrimary: true, button: 0, buttons: 1 };
      canvas.dispatchEvent(new PointerEvent("pointerdown", Object.assign({ clientX: cx, clientY: cy }, base)));
      for (var i = 1; i <= 4; i++) {
        canvas.dispatchEvent(new PointerEvent("pointermove", Object.assign({ clientX: cx + (dx * i) / 4, clientY: cy + (dy * i) / 4 }, base)));
      }
      canvas.dispatchEvent(new PointerEvent("pointerup", Object.assign({ clientX: cx + dx, clientY: cy + dy, buttons: 0 }, base)));
    } catch (err) {} finally {
      canvas.setPointerCapture = origCap;
      canvas.releasePointerCapture = origRel;
    }
  }
  function wheelCanvas(deltaY) {
    var canvas = stage && stage.querySelector("canvas");
    if (!canvas || typeof WheelEvent !== "function") return;
    try { canvas.dispatchEvent(new WheelEvent("wheel", { deltaY: deltaY, bubbles: true, cancelable: true })); } catch (err) {}
  }
  function toggleEyePosture() {
    var other = document.querySelector('input[name="venueEye"][value="' + (state.eye === "sit" ? "stand" : "sit") + '"]');
    if (other) { other.checked = true; other.dispatchEvent(new Event("change")); }
  }
  document.addEventListener("keydown", function (e) {
    if (e.target.closest("input,select,textarea,button") || e.metaKey || e.ctrlKey || e.altKey) return;
    if (e.key === "?") { e.preventDefault(); toggleHelp(); return; }
    if (document.querySelector("dialog[open]")) return;
    var MODES = { 1: "seat", 2: "over", 3: "ado" };
    if (MODES[e.key]) { var mb = document.querySelector('[data-mode="' + MODES[e.key] + '"]'); if (mb && v3d) mb.click(); }
    else if (e.key === "ArrowLeft" || e.key === "a" || e.key === "A") { if (v3d) { e.preventDefault(); nudgeCanvas(e.shiftKey ? 104 : 56, 0); } }
    else if (e.key === "ArrowRight" || e.key === "d" || e.key === "D") { if (v3d) { e.preventDefault(); nudgeCanvas(e.shiftKey ? -104 : -56, 0); } }
    else if (e.key === "ArrowUp" || e.key === "w" || e.key === "W") { if (v3d) { e.preventDefault(); nudgeCanvas(0, e.shiftKey ? 76 : 42); } }
    else if (e.key === "ArrowDown" || (e.key === "s" && !e.shiftKey && v3d)) { if (v3d) { e.preventDefault(); nudgeCanvas(0, e.shiftKey ? -76 : -42); } }
    else if (e.key === "+" || e.key === "=") {
      if (!v3d) return;
      e.preventDefault();
      if (state.mode === "over") wheelCanvas(-180);
      else if (vf.stepZoom) vf.stepZoom(1);
    } else if (e.key === "-" || e.key === "_") {
      if (!v3d) return;
      e.preventDefault();
      if (state.mode === "over") wheelCanvas(180);
      else if (vf.stepZoom) vf.stepZoom(-1);
    } else if (e.key === "0") {
      if (!v3d) return;
      e.preventDefault();
      if (state.mode === "over") v3d.setMode("over", { fly: !reduce });
      else {
        if (life.on) { life.on = false; paintLife(); saveLife(); }
        vf.zoom(v3d.zoom(1), false);
      }
    } else if (e.key === "[" || e.key === "{") { e.preventDefault(); step(e.shiftKey || e.key === "{" ? "row" : "num", -1); }
    else if (e.key === "]" || e.key === "}") { e.preventDefault(); step(e.shiftKey || e.key === "}" ? "row" : "num", 1); }
    else if (e.key === " " && v3d && !playBtn.disabled) { e.preventDefault(); playBtn.click(); }
    else if (e.key === "/") { e.preventDefault(); if (vf.isPure && vf.isPure()) vf.setPure(false); vf.openPick(); codeIn.select(); }
    else if (e.key === "h" || e.key === "H") { if (vf.setPure) { e.preventDefault(); vf.setPure(!vf.isPure()); } }
    else if ((e.key === "p" || e.key === "P") && v3d) { e.preventDefault(); triggerCheer(false); }
    else if ((e.key === "f" || e.key === "F") && v3d && state.show) { e.preventDefault(); if (v3d.fire) v3d.fire(); ambBoom(); }
    else if (e.key === "S" || (e.key === "s" && !v3d)) { e.preventDefault(); toggleEyePosture(); }
  });

  // ── 3D：有 WebGL 才載；減少動態效果時先給 2D，按鈕再開 ──
  // 偵測 WebGL 時建好的 canvas 與 context 直接沿用給 Three.js，避免重複初始化兩次 GPU context
  var app = document.querySelector(".venue-app"), stage = $("venueStage");
  var isMobile = matchMedia("(pointer: coarse)").matches;
  var glProbe = null;
  function probeGl() {
    if (glProbe) return glProbe;
    if (window.__ADO_GL_PROBE) {
      glProbe = window.__ADO_GL_PROBE;
      window.__ADO_GL_PROBE = null;
      return glProbe;
    }
    try {
      var c = document.createElement("canvas");
      var attrs = { antialias: !isMobile, alpha: true, powerPreference: "high-performance" };
      var ctx = c.getContext("webgl2", attrs) || c.getContext("webgl", attrs);
      if (ctx) { glProbe = { canvas: c, context: ctx }; return glProbe; }
    } catch (e) {}
    return null;
  }
  function show2d(text, canOpen) {
    app.classList.add("is-2d");
    $("venueLoading").hidden = true;
    $("venueFallbackMsg").textContent = text;
    $("venueOpen3d").hidden = !canOpen;
    $("venueFallback").hidden = false;
    maybeStartVenueCoach();
  }
  function load3d() {
    app.classList.remove("is-2d");
    $("venueFallback").hidden = true;
    $("venueLoading").hidden = false;
    var p = probeGl();
    glProbe = null;
    // 選歌清單趁 3D 載入時背景抓取，不佔 HTML 體積也不影響首次打開選歌清單的速度
    var songsReady = ensureSongs();
    Promise.all([import(new URL(cfg.asset, document.baseURI).href), qSong ? songsReady : Promise.resolve()]).then(function (arr) {
      var m = arr[0];
      var initSeat = state.seat, initCompare = state.vs || null, initEye = eyeOf(), initStand = state.eye !== "sit";
      var made = m.createVenue3D(stage, {
        venue: venue, prod: prod, seats: seats, targets: tg, reduce: reduce,
        screens: V.screens(venue, prod), area: V.area(venue, prod), screenText: cfg.screenText || null,
        heights: seats.map(V.crowdHeight),
        mobile: isMobile,
        canvas: p ? p.canvas : null,
        context: p ? p.context : null,
        initialSeat: initSeat,
        initialEye: initEye,
        initialStand: initStand,
        initialCompare: initCompare,
        onPick: function (s) { choose(s, { fly: true }); },
        onZoom: function (z, isLife) {
          // 並排比較開啟同步倍率時，鎖定 A 鏡頭在 1.0× 與 B 鏡頭一致
          if (syncZoom && state.vs && v3d && Math.abs(z - 1) > 0.01) {
            if (life.on) { life.on = false; paintLife(); saveLife(); }
            vf.zoom(v3d.zoom(1), false);
            return;
          }
          // 自己拉倍數（雙指、滾輪、＋－）會離開真實大小；3D 剛建好、還沒套真實大小時（v3d 還是 null）的回報不算
          if (!isLife && life.on && v3d) { life.on = false; paintLife(); saveLife(); }
          vf.zoom(z, isLife);
        },
        onContextLost: function () {
          if ($("venueCtxLost")) $("venueCtxLost").hidden = false;
        },
        onContextRestored: function () {
          if ($("venueCtxLost")) $("venueCtxLost").hidden = true;
        }
      });
      // 著色器在背景編譯，第一幀畫好才收掉「載入中」、接上控制；這段時間頁面可以操作，v3d 還是 null，改了什麼下面補套用
      return made.ready.then(function (ok) { if (ok) start3d(made, initSeat, initCompare, initEye, initStand); });
    }).catch(function (err) {
      console.warn("venue3d", err);
      show2d(T.noGl, false);
    });
  }
  function start3d(made, initSeat, initCompare, initEye, initStand) {
    v3d = made;
    $("venueLoading").hidden = true;
    app.classList.add("is-3d");
    window.__venue3d = v3d;
    sideInfo(); sideSong();
    if (v3d.setSideText) v3d.setSideText(sideNow);
    if (life.on) v3d.lifeSize({ mm: life.mm, dist: life.dist });
    $("venueShow").hidden = false;
    if ($("venueCheer")) $("venueCheer").hidden = false;
    $("venueSong").hidden = false;
    if (song.data) v3d.setPen(song.data.pen);
    if (state.show) v3d.setShow(true, showFrame);
    if (eyeOf() !== initEye || (state.eye !== "sit") !== initStand) v3d.setEye(eyeOf(), state.eye !== "sit");
    if ((state.vs || null) !== initCompare) v3d.setCompare(state.vs || null);
    if (heatMode !== "level") applyHeat(heatMode);
    if (ledChartOn && v3d.setLedChart) v3d.setLedChart(true);
    tryAutoplay();
    if (initView === "over" || initView === "ado") {
      var v0 = initView;
      initView = null;
      v3d.setMode(v0, { fly: false });
      setMode(v0);
      if (state.seat) renderInfo();
    } else if (state.seat !== initSeat) {
      if (state.seat) { v3d.setSeat(state.seat, eyeOf(), { fly: false, stand: state.eye !== "sit" }); setMode("seat"); renderInfo(); }
      else setMode("over");
    } else if (state.seat) {
      setMode("seat");
      renderInfo();
    } else {
      setMode("over");
    }
    enforceSyncZoom();
    renderCompare();
    maybeStartVenueCoach();
  }
  function dispose3d() {
    if (v3d) { try { v3d.dispose(); } catch (e) {} v3d = null; window.__venue3d = null; }
    var stale = stage && stage.querySelector("canvas");
    if (stale) stale.remove();
    app.classList.remove("is-3d");
    if ($("venueCtxLost")) $("venueCtxLost").hidden = true;
  }
  // 從歌曲頁過來：載入中的波形沿用那首的手燈色（js/micro.js 離開時記的）
  try {
    var wv = JSON.parse(sessionStorage.getItem("ado-wave") || "null");
    if (wv && wv.c && Date.now() - wv.at < 8000) $("venueLoading").style.setProperty("--wv-c", wv.c);
  } catch (e) {}
  $("venueOpen3d").addEventListener("click", load3d);
  if ($("venueCtxReload")) $("venueCtxReload").addEventListener("click", function () { dispose3d(); load3d(); });
  if ($("venueCtx2d")) $("venueCtx2d").addEventListener("click", function () { dispose3d(); show2d(T.noGl, true); openMap(); });

  // ── 演出：開演＝場燈熄掉、舞台燈光打開（3D 才有） ──
  function setShow(on) {
    var wasOn = state.show;
    state.show = on;
    $("venueShow").setAttribute("aria-pressed", String(on));
    app.classList.toggle("is-show", on);
    if (v3d) v3d.setShow(on, on ? showFrame : null);
    if (on && !wasOn) ambBlackout();
    else if (!on) { stopAmb(); stopCheerHold(); lampStop(); if ($("venueCheerFx")) $("venueCheerFx").hidden = true; if (v3d && v3d.setVideoColor) v3d.setVideoColor(null); }
    if (!on && song.playing) pauseSong();
    paintCheerCue();
  }
  $("venueShow").addEventListener("click", function () { setShow(!state.show); });

  // ── 開演那一秒（2.7）：倒數到這個場館的下一場；開演時間到了（或開演中打開頁面）場燈自己熄 ──
  var SHOWS = (cfg.shows || []).map(function (sh) { return { label: sh.label, at: Date.parse(sh.date + "T" + sh.start + ":00+09:00") }; });
  var SHOW_LEN = 3 * 3600e3, autoDimmed = false;
  function tickCountdown() {
    var el = $("venueCountdown"), now = Date.now();
    var cur = SHOWS.filter(function (x) { return now >= x.at && now < x.at + SHOW_LEN; })[0];
    var next = SHOWS.filter(function (x) { return x.at > now; })[0];
    if (cur) {
      el.textContent = fmt(T.liveNow, cur.label);
      el.classList.add("is-live");
      if (!autoDimmed) { autoDimmed = true; if (!state.show) setShow(true); }
    } else if (next) {
      var ms = next.at - now;
      el.textContent = fmt(T.countdown, next.label, Math.floor(ms / 864e5), Math.floor((ms % 864e5) / 36e5), Math.floor((ms % 36e5) / 6e4));
      el.classList.remove("is-live");
      autoDimmed = false;
    }
    el.hidden = !(cur || next);
  }

  // ── 跟著一首歌看演出：選歌 → 載這首的逐句歌詞 → 播放時每一幀用 shared/show.js 算觀眾動作 ──
  // 時鐘：先用頁面自己的計時（沒有影片）；有影片時改用影片的時間
  // 影片放在 3D 舞台的主螢幕框裡（three.js CSS3DRenderer：照你的位置有透視，前面的籠子、人頭會擋住）
  // 有現場影片（和它的逐句歌詞）的歌預設放現場版，可以切回 MV（網址記 src=mv）
  var SHOW = window.ADO_SHOW;
  var songById = {}, songList = [];
  var songsLoaded = !cfg.songsUrl, songsPromise = null;
  var kanaNorm = function (str) { return str.replace(/[ァ-ヶ]/g, function (c) { return String.fromCharCode(c.charCodeAt(0) - 0x60); }); };
  var cleanSong = function (str) { return kanaNorm(String(str || "").toLowerCase().normalize("NFKC")).replace(/[\s\-_'’"!?！？()（）・/.,、。〜~]/g, ""); };
  function ingestSongs(groups) {
    (groups || []).forEach(function (g) {
      (g.songs || []).forEach(function (x) {
        x.group = g.name;
        x.qc = x.q ? x.q.split("\n").map(cleanSong) : [];
        songById[x.id] = x;
        songList.push(x);
      });
    });
    songsLoaded = true;
  }
  if (cfg.songs && cfg.songs.length) ingestSongs(cfg.songs);
  function ensureSongs() {
    if (songsLoaded) return Promise.resolve();
    if (songsPromise) return songsPromise;
    songsPromise = fetch(new URL(cfg.songsUrl, document.baseURI).href)
      .then(function (r) { return r.ok ? r.json() : []; }, function () { return []; })
      .then(function (groups) {
        ingestSongs(groups);
        if (songPick) songPick.paint();
      });
    return songsPromise;
  }
  var song = { data: null, show: null, src: "mv", playing: false, t0: 0, at: 0, lastWall: 0, line: -2, cue: "", leadKey: "", nextKey: "", barMark: -1, beatKick: -1, tick: -1, rate: 1, loop: null, lastState: null };
  var playBtn = $("venueSongPlay"), climaxBtn = $("venueSongClimax");
  var miniPlay = $("vfMiniPlay"), seekIn = $("venueSongSeek");
  var mmss = function (t) { t = Math.max(0, Math.floor(t)); return Math.floor(t / 60) + ":" + ("0" + (t % 60)).slice(-2); };
  var vid = { kind: "", player: null, host: null, ready: false, rep: 0, repWall: 0, timer: 0, muteTimer: 0 };
  var srcOf = function (x) { return x && x.live && state.src !== "mv" ? "live" : "mv"; };
  // 現場影片是整場演唱會的一段（live.start／end）：影片時間 = 歌的時間 + 片段開頭；逐句歌詞、拍點都用歌的時間
  var clipOff = function () { return song.src === "live" && song.data && song.data.live ? song.data.live.start || 0 : 0; };
  var clipDur = function () { var l = song.src === "live" && song.data && song.data.live; return l && l.end > l.start ? l.end - l.start : 0; };
  function songMsg(text, unmute) {
    var m = $("venueSongMsg");
    m.hidden = !text;
    m.querySelector("span").textContent = text || "";
    $("venueUnmute").hidden = !unmute;
    if ($("vfUnmute")) $("vfUnmute").hidden = !unmute;
  }
  var ytWaiters = [];
  function loadYT(cb) {
    if (window.YT && window.YT.Player) { cb(true); return; }
    ytWaiters.push(cb);
    if (ytWaiters.length > 1) return;
    var done = function (ok) { var w = ytWaiters; ytWaiters = []; w.forEach(function (f) { f(ok); }); };
    var prev = window.onYouTubeIframeAPIReady;
    window.onYouTubeIframeAPIReady = function () { if (prev) prev(); done(true); };
    var sc = document.createElement("script");
    sc.src = "https://www.youtube.com/iframe_api";
    sc.onerror = function () { sc.remove(); done(false); };
    document.head.appendChild(sc);
    setTimeout(function () { if (ytWaiters.length) done(!!(window.YT && window.YT.Player)); }, 10000);
  }
  // niconico 嵌入播放器（只在 niconico 的歌，songs.js 的 nico）：包成 YT.Player 同一組方法，下面的播放邏輯不用分兩套
  // 規則跟練習頁 app.js 的 NicoPlayer 一樣（embed.nicovideo.jp 的 postMessage，非官方文件，2026-12 實測）：
  // 時間是毫秒、約 0.27 秒回報一次（中間用時鐘補，最多 0.4 秒）；playerStatus 2 播放、3 暫停、4 播完；
  // 影片真的開始走之前送 seek 會被吃掉，先記著，等回報的時間 > 0 才跳；不能調速度
  var NICO = "https://embed.nicovideo.jp";
  function isNicoSong(x) { return !!(x && !x.yt && x.nico && srcOf(x) !== "live"); }
  function NicoPlayer(el, o) {
    var ev = o.events || {}, st = -1, cur = 0, curAt = performance.now(), dur = 0, loaded = false, started = false;
    var pendSeek = null, seekT = null, seekAt = 0, wantPlay = false, muted = false, dead = false;
    var f = document.createElement("iframe");
    f.title = "niconico"; f.allow = "autoplay; fullscreen; encrypted-media";
    f.referrerPolicy = "strict-origin-when-cross-origin";   // niconico 沒有來源網址就不啟動
    f.style.cssText = "width:100%;height:100%;border:0;display:block";
    f.src = NICO + "/watch/" + encodeURIComponent(o.videoId) + "?jsapi=1&playerId=1";
    el.replaceWith(f);
    function send(name, data) { if (f.contentWindow) f.contentWindow.postMessage(Object.assign({ eventName: name, playerId: "1", sourceConnectorType: 1 }, data ? { data: data } : {}), NICO); }
    function doSeek(ms) { send("seek", { time: Math.round(ms) }); cur = seekT = ms; curAt = seekAt = performance.now(); }
    function setSt(v) { if (v === st) return; st = v; if (ev.onStateChange) ev.onStateChange({ data: v }); }
    function onMsg(e) {
      if (dead || e.origin !== NICO || e.source !== f.contentWindow) return;
      var d = e.data || {}, x = d.data || {};
      if (d.eventName === "loadComplete") {
        loaded = true;
        if (x.videoInfo && x.videoInfo.lengthInSeconds) dur = x.videoInfo.lengthInSeconds * 1000;
        send("commentVisibilityChange", { commentVisibility: false });   // 彈幕會蓋住大螢幕
        if (muted) send("mute", { mute: true });
        setSt(5);
        if (ev.onReady) ev.onReady({ target: api });
        if (wantPlay) send("play");
      } else if (d.eventName === "playerMetadataChange") {
        if (x.duration > 0) dur = x.duration;
        if (!started && st === 1 && x.currentTime > 0) { started = true; if (pendSeek != null) { doSeek(pendSeek); pendSeek = null; return; } }
        if (pendSeek != null || !isFinite(x.currentTime)) return;
        if (seekT != null && performance.now() - seekAt < 1200 && Math.abs(x.currentTime - seekT) > 1500) return;   // 跳轉後一秒內的舊時間不採用
        seekT = null; cur = x.currentTime; curAt = performance.now();
      } else if (d.eventName === "playerStatusChange") {
        var ps = x.playerStatus;
        if (ps === 2) setSt(1);
        else if (ps === 3) { cur = api.getCurrentTime() * 1000; curAt = performance.now(); setSt(2); }
        else if (ps === 4) setSt(0);
      } else if (d.eventName === "error" && ev.onError) ev.onError({ data: x });
    }
    addEventListener("message", onMsg);
    var api = {
      getCurrentTime: function () { var t = cur + (st === 1 ? Math.min(400, performance.now() - curAt) : 0); return Math.max(0, dur ? Math.min(dur, t) : t) / 1000; },
      getDuration: function () { return dur / 1000; },
      getPlayerState: function () { return st; },
      seekTo: function (sec) { var ms = Math.max(0, sec) * 1000; cur = ms; curAt = performance.now(); if (started) doSeek(ms); else pendSeek = ms; },
      playVideo: function () { wantPlay = true; if (loaded) send("play"); },
      pauseVideo: function () { wantPlay = false; if (loaded) send("pause"); },
      mute: function () { muted = true; send("mute", { mute: true }); },
      unMute: function () { muted = false; send("mute", { mute: false }); },
      isMuted: function () { return muted; },
      setVolume: function () {},
      setPlaybackRate: function () {},
      destroy: function () { dead = true; removeEventListener("message", onMsg); f.remove(); }
    };
    return api;
  }
  // 3D 主螢幕：有影片時是手燈色畫面（影片在畫面上那塊），影片載不到時畫歌詞
  function screenText() {
    if (!v3d || !song.data || vid.kind !== "fail") return;
    var l = song.show && song.show.song.lines[song.line];
    var callTxt = l && l.call && !isOffbeatTxt(l.call) ? trCall(l.call) : "";
    var lineTxt = l ? (isStageNote(l.jp) && callTxt ? callTxt : stripRuby(l.jp)) : "";
    var cueTxt = cueComboLabel(l, song.cue) + (callTxt && !isStageNote(l.jp) ? "「" + callTxt + "」" : "");
    v3d.setScreenText({ line: lineTxt, cue: cueTxt, pen: song.data.pen });
  }
  function paintScreen() {
    app.classList.toggle("has-screen", !!song.data && (vid.kind === "yt" || vid.kind === "loading"));
  }
  function dropVideo() {
    clearTimeout(vid.timer); clearTimeout(vid.muteTimer);
    if (vid.player) { try { vid.player.destroy(); } catch (e) {} }
    if (vid.host) vid.host.remove();
    vid = { kind: "", player: null, host: null, ready: false, rep: 0, repWall: 0, timer: 0, muteTimer: 0 };
    songMsg("");
  }
  function videoFail() {
    if (vid.kind === "fail") return;
    var at = songTime();
    dropVideo();
    vid.kind = "fail";
    song.at = at; song.t0 = performance.now();
    songMsg(T.videoFail);
    if (v3d) { v3d.setScreen("lyrics", {}); screenText(); }
    paintScreen();
  }
  function startVideo(x) {
    if (vid.kind || !v3d) return;
    vid.kind = "loading";
    songMsg(T.videoLoading);
    paintScreen();
    var nico = isNicoSong(x);
    (nico ? function (cb) { cb(true); } : loadYT)(function (ok) {
      if (song.data !== x || vid.kind !== "loading") return;
      if (!ok) { videoFail(); return; }
      var host = document.createElement("div"), inner = document.createElement("div");
      host.className = "venue-video";
      host.appendChild(inner);
      vid.host = host;
      v3d.setScreen("video", { el: host });
      var origin = location.protocol.indexOf("http") === 0 ? location.origin : undefined;
      var pv = { rel: 0, playsinline: 1, modestbranding: 1, autoplay: 0, controls: 0, disablekb: 1, iv_load_policy: 3, enablejsapi: 1, origin: origin };
      if (clipOff()) pv.start = Math.floor(clipOff());
      if (clipDur()) pv.end = Math.ceil(clipOff() + clipDur());
      vid.player = new (nico ? NicoPlayer : YT.Player)(inner, {
        videoId: nico ? x.nico : srcOf(x) === "live" ? x.live.yt : x.yt, width: "100%", height: "100%",
        playerVars: pv,
        events: {
          onReady: function () {
            if (song.data !== x) return;
            clearTimeout(vid.timer);
            // 先用頁面自己的計時算出現在該在哪（影片還沒好之前拖過進度、從練習頁帶秒數過來），再換成看影片的時間
            var at = songTime();
            vid.ready = true; vid.kind = "yt";
            songMsg("");
            try { if (at > 0.5 || clipOff()) vid.player.seekTo(at + clipOff(), true); } catch (e) {}
            try { if (song.rate !== 1) vid.player.setPlaybackRate(song.rate); } catch (e) {}
            vid.rep = at; vid.repWall = performance.now();
            if (song.playing) ytPlay();
            paintScreen(); paintDur();
          },
          onStateChange: function (e) {
            if (!vid.ready) return;
            var st = e.data;
            if (st === 1) { clearTimeout(vid.muteTimer); if (!song.playing) { song.playing = true; paintPlay(); if (!state.show) setShow(true); } }
            else if ((st === 2 || st === 0) && song.playing) { song.at = safeTime(); song.playing = false; paintPlay(); }
          },
          onError: videoFail
        }
      });
      vid.timer = setTimeout(function () { if (!vid.ready) videoFail(); }, nico ? 15000 : 12000);
    });
  }
  function safeTime() { try { return Math.max(0, (vid.player.getCurrentTime() || 0) - clipOff()); } catch (e) { return song.at; } }
  // 有聲自動播放被擋（瀏覽器規則）：先靜音播，給一顆「開聲音」
  function ytPlay() {
    try { vid.player.playVideo(); } catch (e) { return; }
    clearTimeout(vid.muteTimer);
    vid.muteTimer = setTimeout(function () {
      if (!vid.ready || !song.playing) return;
      var st = -1; try { st = vid.player.getPlayerState(); } catch (e) {}
      if (st !== 1) { try { vid.player.mute(); vid.player.playVideo(); } catch (e) {} songMsg(T.muted, true); }
      // 有在播但被靜音了（iPhone 有時自己靜音）也要說
      else { try { if (vid.player.isMuted && vid.player.isMuted()) songMsg(T.muted, true); } catch (e) {} }
    }, isNicoSong(song.data) ? 7000 : 1500);   // niconico 從按播放到真的開始播要 4 秒多，太早判斷會誤把有聲播放改成靜音
  }
  // 開聲音：影片沒有自己的控制列，靠這顆；iPhone 有時不讓網頁替影片開聲音，開不了就把提示留著
  function unmute() {
    try { vid.player.unMute(); vid.player.setVolume && vid.player.setVolume(100); } catch (e) {}
    songMsg("");
    setTimeout(function () { try { if (vid.player && vid.player.isMuted && vid.player.isMuted()) songMsg(T.muted, true); } catch (e) {} }, 700);
  }
  $("venueUnmute").addEventListener("click", unmute);
  if ($("vfUnmute")) $("vfUnmute").addEventListener("click", function (e) { e.stopPropagation(); unmute(); });

  // 時鐘：影片好了用影片的時間（getCurrentTime 更新得慢，兩次之間用經過的時間補）；不然用頁面自己的計時
  function songTime() {
    if (vid.ready) {
      var now = performance.now(), t = safeTime();
      if (t !== vid.rep) { vid.rep = t; vid.repWall = now; }
      return song.playing ? vid.rep + Math.min(1, (now - vid.repWall) / 1000) * song.rate : t;
    }
    return song.playing ? song.at + (performance.now() - song.t0) / 1000 * song.rate : song.at;
  }
  function seekSong(t) {
    t = Math.max(0, t);
    song.at = t; song.t0 = performance.now();
    if (vid.ready) { try { vid.player.seekTo(t + clipOff(), true); } catch (e) {} vid.rep = t; vid.repWall = performance.now(); }
    // 沒在播時畫面迴圈不會更新時間，這裡先寫上
    $("venueSongTime").textContent = mmss(t);
    if (seekIn && !seeking) seekIn.value = String(t);
    paintScreen();
    if (song.show && state.show) lampFrame(t, song.playing, song.lastState, true);
  }
  // 播放鍵：選歌卡那顆（有字）和底下迷你播放鍵（只有圖示）一起換
  function paintPlay() {
    var label = song.playing ? T.pause : T.play, bare = label.replace(/^[^\p{L}\p{N}]+/u, "");   // 有圖示的按鈕不要文案前面的 ▶／❚❚
    [playBtn, miniPlay].forEach(function (b) {
      if (!b) return;
      b.setAttribute("aria-pressed", String(song.playing));
      var span = b.querySelector("[data-label]");
      if (span) span.textContent = bare;
      else { b.setAttribute("aria-label", bare); b.title = bare; }
    });
    paintScreen();
    paintCheerCue();
    if ($("venueCaption")) $("venueCaption").classList.toggle("is-playing", !!song.playing);
  }
  function paintDur() {
    var d = songDur();
    if ($("venueSongDur")) $("venueSongDur").textContent = mmss(d);
    if (seekIn) { seekIn.max = String(d || 1); seekIn.disabled = !song.show; }
  }
  // 窄畫面（手機、平板、矮的視窗）開始播：各區塊自己收起來，讓出畫面給螢幕和歌詞（沉浸模式）
  var NARROW = "(max-width: 1199px), (max-height: 699px)";
  function playSong() {
    if (!song.show) return;
    var dur = songDur();
    if (dur && songTime() >= dur - 0.5) seekSong(0);
    song.at = songTime(); song.playing = true; song.t0 = performance.now();
    paintPlay();
    if (!state.show) setShow(true);
    if (vid.ready) ytPlay();
    else if (!vid.kind) startVideo(song.data);
    if (matchMedia(NARROW).matches) vf.immerse();
  }
  // 從練習頁按「沉浸」過來：歌和 3D 都好了就自己開始播。瀏覽器不讓有聲自動播放時，ytPlay 會改成靜音播、給一顆「開聲音」
  function tryAutoplay() {
    if (!autoPlay || !song.show || !v3d) return;
    autoPlay = false;
    playSong();
  }
  function pauseSong() {
    song.at = songTime(); song.playing = false; paintPlay();
    if (vid.ready) { try { vid.player.pauseVideo(); } catch (e) {} }
    if (song.show) lampFrame(song.at, false, song.lastState, true);
  }
  function songDur() {
    if (clipDur()) return clipDur();
    if (vid.ready) { try { var d = vid.player.getDuration(); if (d > 0) return d; } catch (e) {} }
    return song.dur || (song.data ? song.data.dur : 0);
  }
  // 每一幀（3D 的畫面迴圈呼叫）：回傳給 3D 的演出狀態；沒選歌時回 null（3D 自己空轉）
  function showFrame() {
    if (!song.show) {
      song.lastState = null;
      var idleSw = performance.now() / 1000 * 2;
      clickTick(idleSw, true);
      cheerHoldTick(idleSw, null);
      return null;
    }   // 沒選歌：跟 3D 空轉一樣 120 BPM
    var now = performance.now(), dt = song.lastWall ? Math.min(0.1, (now - song.lastWall) / 1000) : 0;
    song.lastWall = now;
    var t = songTime();
    // 繞場聯動：大場館（大巨蛋氣球／世運台車）在歌曲最後 25% 自動啟動安可繞場（若未手動鎖定）
    if (roamBtn && roamManual === null && v3d && v3d.setRoam) {
      var d0 = songDur();
      var wantRoam = d0 > 30 && t >= d0 * 0.75;
      if (wantRoam !== roamOn) setRoamState(wantRoam, false);
    }
    // 重複這句：播到句尾回到句首
    if (song.loop && song.playing && t >= song.loop.end) { seekSong(song.loop.start); t = song.loop.start; }
    var dur = songDur();
    if (song.playing && !vid.ready && dur && t >= dur) { song.at = dur; song.playing = false; paintPlay(); t = song.at; }
    var s = song.show.step(t, song.playing, dt);
    song.lastState = s;
    if (song.show.song.beat) clickTick(s.swing, song.playing);
    cheerHoldTick(song.playing ? s.swing : performance.now() / 1000 * 2, song.playing ? s : null);
    if (s.fire) ambBoom();
    ambDuck(song.playing, false);
    if (v3d && v3d.setVideoColor) {
      var vcKey = song.data ? vidColKey(song.data.id, song.src) : "";
      var vc = vcKey && vidColCache[vcKey];
      if (vc && vc.f && vc.f.length) sampleVidCol(vc, t);
      else v3d.setVideoColor(null);
    }
    paintCaption(s);
    lampFrame(t, song.playing, s, false);
    return s;
  }
  // 拖進度條的時候不要每一幀把它拉回去
  var seeking = false;
  if (seekIn) {
    seekIn.addEventListener("input", function () { seeking = true; setLoop(null); seekSong(+seekIn.value); $("venueSongTime").textContent = mmss(+seekIn.value); });
    seekIn.addEventListener("change", function () { seeking = false; });
  }
  // 應援字幕：保留全螢幕一致視覺，補上句內大合唱字詞高亮（<mark class="venue-sung">）、假名注音、複合動作、喊聲／動作指令、反拍即時節拍燈與進拍前 4 拍預告
  var subOf = function (l) { return !l ? "" : lang === "en" ? l.ro || "" : lang === "ja" ? "" : l.tr || ""; };
  var escHtml = function (s) {
    return String(s == null ? "" : s).replace(/[&<>"']/g, function (c) {
      return c === "&" ? "&amp;" : c === "<" ? "&lt;" : c === ">" ? "&gt;" : c === '"' ? "&quot;" : "&#39;";
    });
  };
  var isStageNote = function (jp) { return /^[（(][^）)]+[）)]$/.test(String(jp || "").trim()); };
  var isOffbeatTxt = function (txt) { return !!txt && String(txt).indexOf("反拍") >= 0; };
  var stripRuby = function (s) { return String(s || "").replace(/[(（][ぁ-ゖァ-ヺー・]+[)）]/g, ""); };
  var trCall = function (txt) {
    if (!txt) return "";
    var s = String(txt);
    return (T.callTr && T.callTr[s]) || s;
  };
  function cueComboLabel(l, cueKey) {
    if (!cueKey) return "";
    var primary = T.cues && T.cues[cueKey] ? T.cues[cueKey] : "";
    if (!primary || !l || !l.acts || l.acts.length < 2) return primary;
    var join = (UI && UI.cueJoin) || "＋", out = [primary];
    for (var i = 0; i < l.acts.length; i++) {
      var a = l.acts[i];
      if (a === cueKey || (cueKey === "offbeat" && a === "clap")) continue;
      var lbl = T.cues && T.cues[a];
      if (lbl && out.indexOf(lbl) < 0) out.push(lbl);
    }
    return out.join(join);
  }
  function nextPhraseSummary(nl, nCue) {
    if (!nl) return "";
    if (nl.call && !isOffbeatTxt(nl.call)) return trCall(nl.call);
    if (nl.sing && nl.sing.length) return nl.sing.join(" / ");
    if (nCue === "sing" && nl.jp && !isStageNote(nl.jp)) return stripRuby(nl.jp);
    if (nCue === "offbeat") return ((UI && UI.offbeatBeats) || ["空", "拍", "空", "拍"]).join("・");
    return "";
  }
  // 把日文歌詞轉成帶 <ruby> 與 <mark class="venue-sung">（觀眾要唱的片段）的 HTML（與歌曲頁 shared/render.js 同一套命中規則：取最後一次出現位置）
  function formatLineHtml(jp, singList) {
    var str = String(jp || "");
    if (!str) return { html: "", hasPartialSing: false, isFullSing: false };
    var hit = new Uint8Array(str.length);
    if (Array.isArray(singList)) {
      for (var s = 0; s < singList.length; s++) {
        var w = singList[s];
        if (!w) continue;
        var pos = str.lastIndexOf(w);
        if (pos >= 0) for (var j = pos; j < pos + w.length; j++) hit[j] = 1;
      }
    }
    var segs = [], re = /([\u4e00-\u9fff々〆ヵヶ]+)[(（]([\u3040-\u30ffー]+)[)）]/g, last = 0, m;
    var sungCount = 0, totalCount = 0;
    function pushPlain(chunk, offset) {
      var buf = "", curSung = -1;
      for (var k = 0; k < chunk.length; k++) {
        var ch = chunk[k], isS = hit[offset + k] ? 1 : 0;
        if (!/\s/.test(ch)) { totalCount++; if (isS) sungCount++; }
        if (curSung !== isS && buf) { segs.push({ html: escHtml(buf), sung: curSung === 1 }); buf = ""; }
        curSung = isS; buf += ch;
      }
      if (buf) segs.push({ html: escHtml(buf), sung: curSung === 1 });
    }
    while ((m = re.exec(str))) {
      if (m.index > last) pushPlain(str.slice(last, m.index), last);
      var rubySung = !!hit[m.index];
      totalCount += m[1].length;
      if (rubySung) sungCount += m[1].length;
      segs.push({ html: "<ruby>" + escHtml(m[1]) + "<rt>" + escHtml(m[2]) + "</rt></ruby>", sung: rubySung });
      last = re.lastIndex;
    }
    if (last < str.length) pushPlain(str.slice(last), last);
    var out = [], inMark = false;
    for (var i = 0; i < segs.length; i++) {
      if (segs[i].sung && !inMark) { out.push('<mark class="venue-sung">'); inMark = true; }
      else if (!segs[i].sung && inMark) { out.push("</mark>"); inMark = false; }
      out.push(segs[i].html);
    }
    if (inMark) out.push("</mark>");
    var isFull = sungCount > 0 && totalCount > 0 && sungCount >= totalCount * 0.9;
    var hasPartial = sungCount > 0 && !isFull;
    return { html: out.join(""), hasPartialSing: hasPartial, isFullSing: isFull };
  }
  function paintBeats(el, litCount) {
    if (!el) return;
    var dots = el.children;
    for (var i = 0; i < dots.length; i++) dots[i].classList.toggle("is-on", i < litCount);
  }
  function paintOffbeatBar(el, bar) {
    if (!el) return;
    var dots = el.children;
    for (var i = 0; i < dots.length; i++) dots[i].classList.toggle("is-now", i === bar);
  }
  function retriggerTicker(tk) {
    if (!tk) return;
    tk.classList.remove("is-in", "is-long");
    void tk.offsetWidth;   // 重新觸發往上捲的動畫
    tk.classList.add("is-in");
    var over = tk.scrollWidth - tk.parentNode.clientWidth;
    if (over > 4) { tk.style.setProperty("--over", -over + "px"); tk.classList.add("is-long"); }
  }
  function paintCaption(s) {
    var tick = Math.floor(s.t * 4);
    if (tick !== song.tick) {
      song.tick = tick;
      $("venueSongTime").textContent = mmss(s.t);
      if (seekIn && !seeking) { seekIn.value = String(s.t); seekIn.setAttribute("aria-valuetext", mmss(s.t)); }
    }
    var sh = song.show.song, lines = sh.lines, l = lines[s.line];
    var cueKey = s.cue === "clap" && l && l.call && l.call.indexOf("反拍") >= 0 ? "offbeat" : s.cue;
    var nx = song.playing && SHOW && SHOW.nextCue ? SHOW.nextCue(sh, s.t, s.line) : null;
    var activeLine = !!(song.playing || song.at > 0) && s.line >= 0;
    var gapLead = !activeLine && !!nx;
    var on = activeLine || gapLead;
    var leadKey = gapLead ? ("lead:" + nx.idx) : "";
    var lineChanged = s.line !== song.line || cueKey !== song.cue;
    var modeChanged = lineChanged || leadKey !== song.leadKey;
    var cap = $("venueCaption"), cueRow = $("venueCueRow"), cue = $("venueCue"), callEl = $("venueCall"), rhythmEl = $("venueRhythm");
    var nextEl = $("venueNext"), nextTag = $("venueNextTag"), nextPhrase = $("venueNextPhrase"), nextBeats = $("venueNextBeats");
    var lineEl = $("venueLine"), sub = $("venueLySub"), tk = $("venueTicker");

    if (modeChanged) {
      song.line = s.line; song.cue = cueKey; song.leadKey = leadKey;
      song.barMark = -1; song.nextKey = ""; song.beatKick = -1;
      cap.hidden = !on;
      app.classList.toggle("is-caption", on);
      cap.classList.toggle("is-lead", gapLead);
      cap.classList.toggle("is-playing", !!song.playing);
      if (lineChanged) {
        paintCheerCue();
        paintScreen();
        sideText(activeLine ? l : null, activeLine ? cueKey : "", s.line);
      }
      if (activeLine) {
        var isActCue = !!(cueKey && cueKey !== "listen" && cueKey !== "free");
        cap.setAttribute("data-cue", cueKey || "");
        cap.classList.toggle("is-act", isActCue);
        var label = cueComboLabel(l, cueKey);
        cue.textContent = label;
        cue.hidden = !label;
        cue.setAttribute("data-cue", cueKey || "");
        var rawCall = l && l.call ? String(l.call) : "";
        var callTxt = rawCall && !isOffbeatTxt(rawCall) ? trCall(rawCall) : "";
        var noteLine = !!(l && isStageNote(l.jp));
        lineEl.classList.remove("is-lead-line");
        if (noteLine && callTxt) {
          lineEl.innerHTML = '<mark class="venue-sung">' + escHtml(callTxt) + "</mark>";
          lineEl.classList.remove("has-sung");
          lineEl.classList.add("is-sing-all");
          callEl.textContent = "";
          callEl.hidden = true;
        } else {
          var fmt = formatLineHtml(l ? l.jp : "", (l && l.sing) || []);
          lineEl.innerHTML = fmt.html;
          lineEl.classList.toggle("has-sung", fmt.hasPartialSing);
          lineEl.classList.toggle("is-sing-all", fmt.isFullSing || !!(l && l.acts && l.acts.indexOf("sing") >= 0 && !fmt.hasPartialSing && !callTxt));
          callEl.textContent = callTxt;
          callEl.hidden = !callTxt;
          callEl.setAttribute("data-cue", cueKey || "");
        }
        var isOff = cueKey === "offbeat";
        rhythmEl.hidden = !isOff;
        rhythmEl.classList.remove("is-countdown");
        rhythmEl.classList.toggle("is-offbeat", isOff);
        rhythmEl.setAttribute("data-cue", cueKey || "");
        if (isOff) {
          var beats = (UI && UI.offbeatBeats) || ["空", "拍", "空", "拍"];
          for (var bi = 0; bi < rhythmEl.children.length; bi++) {
            var bEl = rhythmEl.children[bi];
            bEl.textContent = beats[bi] || "";
            bEl.classList.toggle("is-hit-beat", bi === 1 || bi === 3);
            bEl.classList.remove("is-on", "is-now");
          }
        }
        cueRow.hidden = cue.hidden && callEl.hidden && rhythmEl.hidden;
        if (sub) { sub.textContent = noteLine && callTxt ? "" : subOf(l); sub.hidden = !sub.textContent; }
        retriggerTicker(tk);
        screenText();
      } else if (gapLead) {
        cap.setAttribute("data-cue", nx.cue || "");
        cap.classList.add("is-act");
        if (nextEl) nextEl.hidden = true;
        cue.textContent = ((UI && UI.cueNext) || "即將") + " · " + cueComboLabel(nx.line, nx.cue);
        cue.hidden = false;
        cue.setAttribute("data-cue", nx.cue || "");
        callEl.textContent = "";
        callEl.hidden = true;
        rhythmEl.hidden = false;
        rhythmEl.classList.remove("is-offbeat");
        rhythmEl.classList.add("is-countdown");
        rhythmEl.setAttribute("data-cue", nx.cue || "");
        for (var ci = 0; ci < rhythmEl.children.length; ci++) {
          var cEl = rhythmEl.children[ci];
          cEl.textContent = "";
          cEl.classList.remove("is-hit-beat", "is-now");
        }
        cueRow.hidden = false;
        var preview = nextPhraseSummary(nx.line, nx.cue) || stripRuby(nx.line.jp || "");
        lineEl.textContent = preview;
        lineEl.classList.remove("has-sung", "is-sing-all");
        lineEl.classList.add("is-lead-line");
        if (sub) { sub.textContent = ""; sub.hidden = true; }
        retriggerTicker(tk);
      } else {
        if (nextEl) nextEl.hidden = true;
      }
    }

    if (!on) return;

    // 進行中句子的進拍前 4 拍預告條（僅在有新動作／新喊聲或合唱短句要接上時出現，低頻只於拍數變化時更新 DOM）
    if (activeLine && nextEl) {
      var nKey = nx ? (nx.idx + ":" + nx.beatsLeft) : "";
      if (nKey !== song.nextKey) {
        song.nextKey = nKey;
        if (nx) {
          nextEl.hidden = false;
          nextEl.setAttribute("data-cue", nx.cue || "");
          if (nextTag) nextTag.textContent = ((UI && UI.cueNext) || "即將") + " · " + cueComboLabel(nx.line, nx.cue);
          if (nextPhrase) {
            var np = nextPhraseSummary(nx.line, nx.cue);
            nextPhrase.textContent = np;
            nextPhrase.hidden = !np;
          }
          paintBeats(nextBeats, Math.max(1, 5 - nx.beatsLeft));
        } else {
          nextEl.hidden = true;
        }
      }
    } else if (gapLead) {
      var gKey = "g:" + nx.beatsLeft;
      if (gKey !== song.nextKey) {
        song.nextKey = gKey;
        paintBeats(rhythmEl, Math.max(1, 5 - nx.beatsLeft));
      }
    }

    // 反拍拍手即時小節燈（第 1–4 拍隨演出時鐘走）＋節拍微脈衝（僅換拍時觸發，不佔每幀排版）
    if (activeLine && song.playing) {
      if (cueKey === "offbeat" && s.bar !== song.barMark) {
        song.barMark = s.bar;
        paintOffbeatBar(rhythmEl, s.bar);
      }
      if (!reduce && cueKey && cueKey !== "listen" && cueKey !== "free") {
        var bk = Math.floor(s.swing);
        if (bk !== song.beatKick) {
          song.beatKick = bk;
          cueRow.classList.remove("is-beat");
          void cueRow.offsetWidth;
          cueRow.classList.add("is-beat");
        }
      }
    }
  }
  // 3D 側螢幕的字：上方打這句歌詞（＋翻譯或拼音），該喊、拍手、跳、揮手燈、做動作時中間閃大字（含複合動作與喊聲短句）
  var sideNow = null, POP = { call: 1, clap: 1, offbeat: 1, jump: 1, wave: 1, gesture: 1 };
  function sideText(l, cueKey, idx) {
    var label = cueComboLabel(l, cueKey), pop = "", small = "";
    var rawCall = l && l.call ? String(l.call) : "";
    var callTxt = rawCall && !isOffbeatTxt(rawCall) ? trCall(rawCall) : "";
    if (l && (POP[cueKey] || (cueKey === "sing" && callTxt))) {
      if (callTxt) { pop = callTxt; small = label; } else pop = label;
    }
    var dispLine = l ? (isStageNote(l.jp) && callTxt ? callTxt : (l.jp || "")) : "";
    sideNow = l ? { idx: idx, line: dispLine, sub: isStageNote(l.jp) && callTxt ? "" : subOf(l), pop: pop, popLabel: small, kind: pop ? cueKey : "", pen: song.data && song.data.pen } : null;
    if (v3d && v3d.setSideText) v3d.setSideText(sideNow);
  }
  // 整首歌給 LED 的導播排分鏡（拍點、副歌高潮跟演出時鐘用同一份）；動作名稱、「你在這裡」的座位給 LED 上的字
  function sideSong() {
    if (!v3d || !v3d.setSideSong) return;
    var x = song.data;
    v3d.setSideSong(song.show && x ? { lines: song.show.song.lines, beat: song.show.song.beat, climax: song.show.song.climax, ballad: x.ballad, dur: song.dur || 0 } : null);
  }
  function sideInfo() {
    if (v3d && v3d.setSideInfo) v3d.setSideInfo({ cues: T.cues, youTitle: (T.ui && T.ui.youHere) || "", you: state.seat ? label(state.seat) : "" });
  }
  // ── 拍點聲：舞台燈亮的那一下是拍點，「咚」照你的位置晚幾秒才聽到（2.5 聲音的時間差） ──
  // 附場館空間殘響差異（Web Audio 合成脈衝響應，不載音訊檔）並依座位距離動態調整乾濕比（前排清脆、遠距看台殘響較重）
  var click = { on: false, ac: null, beat: null, rev: null, revWet: null, revBase: 0 };
  var clickBtn = $("venueClick");
  function updateReverbMix(dist) {
    if (!click.revWet || !click.ac || !click.revBase) return;
    var k = Math.max(0, Math.min(1, ((dist || 35) - 12) / 95));
    var wetVal = Math.min(0.85, click.revBase * (0.45 + 1.3 * k));
    try { click.revWet.gain.setTargetAtTime(wetVal, click.ac.currentTime, 0.08); } catch (e) {}
  }
  function buildReverb(ac) {
    if (venue.shell && venue.shell.roof && venue.shell.roof.open) return null; // 露天場館（世運／日產）：乾脆無室內回音
    var prof = (venue.id === "taipei-dome" || venue.id === "tokyo-dome" || venue.id === "kyocera-dome-osaka") ? { sec: 1.65, wet: 0.42, lp: 2600 }
      : venue.id === "ntsu-arena" ? { sec: 0.95, wet: 0.36, lp: 950 }
      : { sec: 0.8, wet: 0.26, lp: 2200 };
    try {
      var sr = ac.sampleRate || 44100, len = Math.round(sr * prof.sec), buf = ac.createBuffer(1, len, sr), ch = buf.getChannelData(0);
      for (var i = 0; i < len; i++) ch[i] = (Math.random() * 2 - 1) * Math.pow(1 - i / len, 2.6);
      var conv = ac.createConvolver(), lp = ac.createBiquadFilter(), wet = ac.createGain();
      conv.buffer = buf;
      lp.type = "lowpass"; lp.frequency.value = prof.lp;
      var k = Math.max(0, Math.min(1, ((state.dist || 35) - 12) / 95));
      wet.gain.value = Math.min(0.85, prof.wet * (0.45 + 1.3 * k));
      conv.connect(lp); lp.connect(wet); wet.connect(ac.destination);
      click.revWet = wet;
      click.revBase = prof.wet;
      return conv;
    } catch (e) { return null; }
  }
  function paintClick() {
    clickBtn.setAttribute("aria-pressed", String(click.on));
    $("venueClickNote").textContent = click.on ? fmt(T.clickNote, (state.delay || 0).toFixed(2)) : "";
  }
  clickBtn.addEventListener("click", function () {
    click.on = !click.on;
    if (click.on && !click.ac) {
      try { click.ac = new (window.AudioContext || window.webkitAudioContext)(); click.rev = buildReverb(click.ac); }
      catch (e) { click.on = false; }
    }
    if (click.ac && click.ac.state === "suspended") click.ac.resume();
    click.beat = null;
    paintClick();
    if (click.on && !state.show) setShow(true);
  });
  // 每一幀：拍子跨過整數那一刻排一聲「咚」，延遲 = 你的位置的聲音延遲，乾聲隨距離微幅衰減
  function clickTick(swing, playing) {
    if (!click.on || !click.ac) return;
    var k = Math.floor(swing);
    if (click.beat != null && k === click.beat + 1 && playing) {
      var ac = click.ac, t = ac.currentTime + (state.seat ? state.delay || 0 : 0) + 0.02;
      var dk = Math.max(0, Math.min(1, ((state.dist || 35) - 12) / 95));
      var dryPeak = 0.42 - 0.12 * dk;
      var o = ac.createOscillator(), g = ac.createGain();
      o.frequency.value = k % 4 === 0 ? 1320 : 880;
      g.gain.setValueAtTime(0.0001, t); g.gain.exponentialRampToValueAtTime(dryPeak, t + 0.004); g.gain.exponentialRampToValueAtTime(0.0001, t + 0.07);
      o.connect(g); g.connect(ac.destination);
      if (click.rev) g.connect(click.rev);
      o.start(t); o.stop(t + 0.08);
      click.count = (click.count || 0) + 1;
    }
    click.beat = k;
  }

  // ── 現場環境音景（Web Audio 程序化合成，0 外部音訊檔）：熄燈萬人歡呼、場館低鳴、噴火／銀彩帶重低音爆破 ──
  // 關閉環境音或散場時實際 stop() 並 disconnect 節點（保留合成好的粉紅噪音 AudioBuffer 供重新開啟使用），零背景 CPU 浪費
  var amb = { on: true, buf: null, src: null, gain: null, nodes: null, boomAt: -9, ducked: null };
  var ambBtn = $("venueAmbience");
  function ensureAudio() {
    if (!click.ac) {
      try { click.ac = new (window.AudioContext || window.webkitAudioContext)(); click.rev = buildReverb(click.ac); }
      catch (e) { return null; }
    }
    if (click.ac.state === "suspended") { try { click.ac.resume(); } catch (e) {} }
    return click.ac;
  }
  function stopAmb() {
    if (!amb.src) return;
    var src = amb.src, g = amb.gain, nodes = amb.nodes || [];
    amb.src = null; amb.gain = null; amb.nodes = null; amb.ducked = null;
    var cleanup = function () {
      try { src.disconnect(); } catch (e) {}
      nodes.forEach(function (n) { try { n.disconnect(); } catch (e) {} });
      try { if (g) g.disconnect(); } catch (e) {}
    };
    try {
      if (click.ac && click.ac.state === "running" && g) {
        var t = click.ac.currentTime;
        g.gain.cancelScheduledValues(t);
        g.gain.setValueAtTime(Math.max(0.0001, g.gain.value), t);
        g.gain.exponentialRampToValueAtTime(0.0001, t + 0.05);
        src.onended = cleanup;
        src.stop(t + 0.06);
      } else {
        src.stop();
        cleanup();
      }
    } catch (e) { cleanup(); }
  }
  function ensureAmb() {
    if (!amb || !amb.on) return null;
    var ac = ensureAudio();
    if (!ac) return null;
    if (amb.src && amb.gain) return amb;
    try {
      var sr = ac.sampleRate || 44100;
      if (!amb.buf || amb.buf.sampleRate !== sr) {
        var len = sr * 4, buf = ac.createBuffer(1, len, sr), ch = buf.getChannelData(0);
        var b0 = 0, b1 = 0, b2 = 0;
        for (var i = 0; i < len; i++) {
          var w = Math.random() * 2 - 1;
          b0 = 0.997 * b0 + w * 0.029;
          b1 = 0.985 * b1 + w * 0.032;
          b2 = 0.950 * b2 + w * 0.048;
          ch[i] = (b0 + b1 + b2 + w * 0.018) * 0.55;
        }
        amb.buf = buf;
      }
      var src = ac.createBufferSource();
      src.buffer = amb.buf; src.loop = true;
      var bp1 = ac.createBiquadFilter(); bp1.type = "bandpass"; bp1.frequency.value = 540; bp1.Q.value = 0.85;
      var bp2 = ac.createBiquadFilter(); bp2.type = "bandpass"; bp2.frequency.value = 1480; bp2.Q.value = 1.1;
      var lp = ac.createBiquadFilter(); lp.type = "lowpass"; lp.frequency.value = 2400;
      var g = ac.createGain(); g.gain.value = 0.0001;
      src.connect(bp1); src.connect(bp2);
      bp1.connect(lp); bp2.connect(lp);
      lp.connect(g); g.connect(ac.destination);
      if (click.rev) g.connect(click.rev);
      src.start();
      amb.src = src; amb.gain = g; amb.nodes = [bp1, bp2, lp];
    } catch (e) { return null; }
    return amb;
  }
  function ambBlackout() {
    var a = ensureAmb();
    if (!a || !click.ac) return;
    var t = click.ac.currentTime, g = a.gain.gain;
    try {
      g.cancelScheduledValues(t);
      g.setValueAtTime(Math.max(0.0001, g.value), t);
      // 熄燈瞬間萬人歡呼浪潮，2.8 秒後收斂成背景低鳴
      g.exponentialRampToValueAtTime(0.11, t + 0.45);
      g.exponentialRampToValueAtTime(0.085, t + 1.8);
      g.exponentialRampToValueAtTime(song.playing ? 0.012 : 0.028, t + 3.8);
      amb.ducked = null;
    } catch (e) {}
  }
  function ambDuck(playing, off) {
    if (!amb) return;
    if (!amb.on || off || !state.show) { stopAmb(); return; }
    if (!amb.gain || !click.ac) return;
    var target = playing ? 0.012 : 0.028;
    if (amb.ducked === target) return;
    amb.ducked = target;
    var t = click.ac.currentTime;
    try { amb.gain.gain.setTargetAtTime(target, t, 0.35); } catch (e) {}
  }
  function ambBoom() {
    if (!amb || !amb.on || !state.show) return;
    var ac = ensureAudio();
    if (!ac) return;
    var now = ac.currentTime;
    if (now - amb.boomAt < 0.8) return;
    amb.boomAt = now;
    try {
      // 低頻爆破震撼（58Hz → 26Hz）
      var o = ac.createOscillator(), og = ac.createGain();
      o.type = "sine";
      o.frequency.setValueAtTime(58, now);
      o.frequency.exponentialRampToValueAtTime(26, now + 0.42);
      og.gain.setValueAtTime(0.0001, now);
      og.gain.exponentialRampToValueAtTime(0.32, now + 0.018);
      og.gain.exponentialRampToValueAtTime(0.0001, now + 0.55);
      o.connect(og); og.connect(ac.destination);
      if (click.rev) og.connect(click.rev);
      o.start(now); o.stop(now + 0.58);
      // 空氣砲「嘶！」高頻氣流（銀テープ噴發感）
      var nLen = Math.round((ac.sampleRate || 44100) * 0.36);
      var nb = ac.createBuffer(1, nLen, ac.sampleRate || 44100), nd = nb.getChannelData(0);
      for (var i = 0; i < nLen; i++) nd[i] = (Math.random() * 2 - 1) * Math.pow(1 - i / nLen, 1.8);
      var ns = ac.createBufferSource(), hp = ac.createBiquadFilter(), ng = ac.createGain();
      ns.buffer = nb; hp.type = "highpass"; hp.frequency.value = 1800;
      ng.gain.setValueAtTime(0.11, now); ng.gain.exponentialRampToValueAtTime(0.0001, now + 0.35);
      ns.connect(hp); hp.connect(ng); ng.connect(ac.destination);
      if (click.rev) ng.connect(click.rev);
      ns.start(now); ns.stop(now + 0.36);
    } catch (e) {}
  }
  if (ambBtn) ambBtn.addEventListener("click", function () {
    amb.on = !amb.on;
    ambBtn.setAttribute("aria-pressed", String(amb.on));
    if (amb.on && state.show) { ensureAmb(); ambDuck(song.playing, false); }
    else stopAmb();
  });

  // ── 單鈕自動應援：完全依曲目應援標示執行（拍手／反拍／跳躍／舉燈／喊聲／輕搖），平時維持揮手燈；長按鎖定歌曲拍點 ──
  var cheerBtn = $("venueCheer"), cheerLbl = $("venueCheerLbl"), cheerFx = $("venueCheerFx");
  var CHEER_CUES = { wave: 1, clap: 1, offbeat: 1, jump: 1, sing: 1, call: 1, sway: 1, gesture: 1 };
  var cheer = { taps: [], last: null, lastFxKey: "", fxTimer: 0, hitTimer: 0, onBeatTimer: 0, holding: false, holdStartAt: 0, holdBeat: null, lastDownAt: 0, noiseBuf: null };
  function paintCheerCue() {
    if (!cheerBtn) return;
    var activeCue = song.playing && state.show && song.cue && CHEER_CUES[song.cue] ? song.cue : "";
    cheerBtn.classList.toggle("is-cue", !!activeCue);
    if (activeCue) {
      cheerBtn.setAttribute("data-cue", activeCue);
      var bpm = song.show && song.show.song && song.show.song.beat ? song.show.song.beat[0] : 120;
      var beatSec = Math.max(0.42, Math.min(1.2, 60 / Math.max(60, bpm)));
      if (activeCue === "offbeat" || activeCue === "sway") beatSec = Math.min(1.6, beatSec * 2);
      cheerBtn.style.setProperty("--cheer-beat", beatSec.toFixed(2) + "s");
      if (cheerLbl) cheerLbl.textContent = (UI.cheerShort && UI.cheerShort[activeCue]) || UI.cheer || "";
    } else {
      cheerBtn.removeAttribute("data-cue");
      cheerBtn.style.removeProperty("--cheer-beat");
      if (cheerLbl) cheerLbl.textContent = UI.cheer || "";
    }
  }
  function cheerNoise(ac) {
    var sr = ac.sampleRate || 44100;
    if (cheer.noiseBuf && cheer.noiseBuf.sampleRate === sr) return cheer.noiseBuf;
    var len = Math.round(sr * 0.14), buf = ac.createBuffer(1, len, sr), d = buf.getChannelData(0);
    for (var i = 0; i < len; i++) d[i] = Math.random() * 2 - 1;
    cheer.noiseBuf = buf;
    return buf;
  }
  function cheerSfx(action) {
    if (!amb || !amb.on) return;
    var ac = ensureAudio();
    if (!ac) return;
    var now = ac.currentTime, duck = song.playing ? 0.55 : 0.9;
    try {
      if (action === "clap") {
        // 雙瞬態擊掌聲（間隔 12ms 模擬雙掌貼合＋場館殘響）
        var nb = cheerNoise(ac);
        [0, 0.012].forEach(function (off, idx) {
          var s = ac.createBufferSource(), bp = ac.createBiquadFilter(), g = ac.createGain();
          s.buffer = nb; bp.type = "bandpass"; bp.frequency.value = idx ? 1750 : 1250; bp.Q.value = 1.4;
          var pk = (idx ? 0.18 : 0.13) * duck;
          g.gain.setValueAtTime(0.0001, now + off);
          g.gain.exponentialRampToValueAtTime(pk, now + off + 0.004);
          g.gain.exponentialRampToValueAtTime(0.0001, now + off + 0.085);
          s.connect(bp); bp.connect(g); g.connect(ac.destination);
          if (click.rev) g.connect(click.rev);
          s.start(now + off); s.stop(now + off + 0.09);
        });
      } else if (action === "jump") {
        // 跳躍低頻踏地回彈
        var o = ac.createOscillator(), og = ac.createGain();
        o.type = "sine";
        o.frequency.setValueAtTime(108, now);
        o.frequency.exponentialRampToValueAtTime(44, now + 0.14);
        og.gain.setValueAtTime(0.0001, now);
        og.gain.exponentialRampToValueAtTime(0.2 * duck, now + 0.012);
        og.gain.exponentialRampToValueAtTime(0.0001, now + 0.16);
        o.connect(og); og.connect(ac.destination);
        if (click.rev) og.connect(click.rev);
        o.start(now); o.stop(now + 0.17);
      } else {
        // 揮手燈／舉燈／喊聲／輕搖：細膩手燈破風聲
        var ws = ac.createBufferSource(), wbp = ac.createBiquadFilter(), wg = ac.createGain();
        ws.buffer = cheerNoise(ac);
        wbp.type = "bandpass";
        wbp.frequency.setValueAtTime(action === "sway" ? 900 : 1350, now);
        wbp.frequency.exponentialRampToValueAtTime(action === "call" || action === "raise" ? 2300 : 1850, now + 0.085);
        wbp.Q.value = 1.6;
        var wpk = (action === "sway" ? 0.045 : action === "call" || action === "raise" ? 0.09 : 0.07) * duck;
        wg.gain.setValueAtTime(0.0001, now);
        wg.gain.exponentialRampToValueAtTime(wpk, now + 0.024);
        wg.gain.exponentialRampToValueAtTime(0.0001, now + 0.1);
        ws.connect(wbp); wbp.connect(wg); wg.connect(ac.destination);
        ws.start(now); ws.stop(now + 0.11);
      }
    } catch (e) {}
  }
  function stopCheerHold() {
    cheer.holding = false;
    cheer.holdBeat = null;
  }
  // 長按鎖定演出時鐘的真實拍點：每拍過線精準觸發，反拍拍手自動只在第 2、4 拍合掌
  function cheerHoldTick(swing, s) {
    if (!cheer.holding || !v3d || !state.show) return;
    if (performance.now() - cheer.holdStartAt < 240) {
      cheer.holdBeat = Math.floor(swing);
      return;
    }
    var k = Math.floor(swing);
    if (cheer.holdBeat != null && k > cheer.holdBeat) {
      var isOff = !!(s && (s.offbeat || song.cue === "offbeat"));
      var isSlow = !!(s && (song.cue === "sway" || song.cue === "listen"));
      var fire = isOff ? (s.bar === 1 || s.bar === 3) : isSlow ? (k % 2 === 0) : true;
      if (fire) triggerCheer(true);
    }
    cheer.holdBeat = k;
  }
  function isCheerOnBeat(cur, isOff) {
    if (!cur || !cur.playing || !(cur.beatP > 0)) return false;
    if (isOff) {
      return (cur.bar === 1 && cur.beatF <= 0.22) || (cur.bar === 0 && cur.beatF >= 0.78) ||
             (cur.bar === 3 && cur.beatF <= 0.22) || (cur.bar === 2 && cur.beatF >= 0.78);
    }
    return cur.beatF <= 0.20 || cur.beatF >= 0.80;
  }
  function triggerCheer(isHold) {
    if (!v3d) return;
    if (!state.show) setShow(true);
    var now = performance.now();
    cheer.taps = cheer.taps.filter(function (ts) { return now - ts <= 1800; });
    cheer.taps.push(now);
    if (cheer.taps.length > 12) cheer.taps = cheer.taps.slice(-12);
    var cur = song.lastState;
    var isOff = !!(cur && cur.offbeat) || song.cue === "offbeat";
    var res = SHOW && SHOW.resolveCheer ? SHOW.resolveCheer({
      cue: cur ? cur.cue : song.cue,
      offbeat: isOff,
      climax: !!(cur && cur.climax),
      playing: !!song.playing,
      ballad: !!(song.data && song.data.ballad),
      hold: !!isHold,
      taps: cheer.taps,
      now: now
    }) : { action: "wave", sub: "wave", source: "default", streak: cheer.taps.length };
    var onBeat = !isHold && isCheerOnBeat(cur, isOff);
    res.onBeat = onBeat;
    cheer.last = res;
    if (v3d.cheer) v3d.cheer(res.action, { stand: state.eye !== "sit", streak: res.streak, sub: res.sub });
    else if (v3d.pump) v3d.pump();
    cheerSfx(res.action);
    try { if (!isHold && navigator.vibrate) navigator.vibrate(res.action === "jump" ? 20 : 10); } catch (e) {}
    if (cheerBtn) {
      cheerBtn.setAttribute("data-act", res.action);
      cheerBtn.classList.remove("is-hit");
      void cheerBtn.offsetWidth;
      cheerBtn.classList.add("is-hit");
      clearTimeout(cheer.hitTimer);
      cheer.hitTimer = setTimeout(function () { cheerBtn.classList.remove("is-hit"); }, 175);
      if (onBeat) {
        cheerBtn.classList.add("is-onbeat");
        clearTimeout(cheer.onBeatTimer);
        cheer.onBeatTimer = setTimeout(function () { cheerBtn.classList.remove("is-onbeat"); }, 260);
      }
    }
    // 僅在切換動作或標籤收起後再點按時簡潔顯示動作名（不跳手遊連擊數字），長按同動作保持安靜
    if (cheerFx) {
      var fxKey = res.sub || res.action;
      var changed = fxKey !== cheer.lastFxKey;
      if (changed || (!isHold && cheerFx.hidden)) {
        cheer.lastFxKey = fxKey;
        var acts = UI.cheerActs || {};
        cheerFx.textContent = acts[res.sub] || acts[res.action] || UI.cheer || "";
        cheerFx.setAttribute("data-act", res.action);
        cheerFx.hidden = false;
        cheerFx.classList.remove("is-pop");
        void cheerFx.offsetWidth;
        cheerFx.classList.add("is-pop");
        clearTimeout(cheer.fxTimer);
        cheer.fxTimer = setTimeout(function () { cheerFx.hidden = true; }, 1050);
      }
    }
  }
  if (cheerBtn) {
    cheerBtn.addEventListener("pointerdown", function (e) {
      if (e.button && e.button !== 0) return;
      cheer.lastDownAt = performance.now();
      cheer.holding = true;
      cheer.holdStartAt = cheer.lastDownAt;
      cheer.holdBeat = null;
      triggerCheer(false);
    });
    ["pointerup", "pointercancel", "pointerleave", "blur"].forEach(function (ev) {
      cheerBtn.addEventListener(ev, stopCheerHold);
    });
    cheerBtn.addEventListener("click", function () {
      if (performance.now() - cheer.lastDownAt <= 400) return;
      triggerCheer(false);
    });
  }

  // ── 側螢幕應援譜面開關（預設關閉：走真實演唱會導播畫面；開啟才顯示應援練習譜面）──
  var ledChartBtn = $("venueLedChart"), ledChartOn = false;
  if (ledChartBtn) ledChartBtn.addEventListener("click", function () {
    ledChartOn = !ledChartOn;
    ledChartBtn.setAttribute("aria-pressed", String(ledChartOn));
    if (v3d && v3d.setLedChart) v3d.setLedChart(ledChartOn);
  });

  // ── 實體手燈連動（PenlightSync，共用 js/penlight.js 與練習頁 localStorage["tool-lamp"]）──
  var lampRow = $("venueLampRow"), lampBtn = $("venueLamp"), lampSt = $("venueLampStatus");
  var lampCoarse = false;
  try { lampCoarse = matchMedia("(pointer: coarse)").matches; } catch (e) {}
  var lampEnabled = false;
  if (!lampCoarse) {
    try { lampEnabled = localStorage.getItem("tool-lamp") === "1"; } catch (e) {}
  } else if (lampRow) {
    lampRow.hidden = true;
  }
  var lampClient = null, lampScriptP = null, lampLast = null, lampLastWall = 0, lampSeq = 0, lampErrKind = "";
  function setLampUi(text, linked, errKind) {
    lampErrKind = errKind || "";
    if (lampBtn) {
      lampBtn.setAttribute("aria-pressed", String(lampEnabled));
      lampBtn.classList.toggle("is-linked", !!linked);
    }
    if (lampSt) lampSt.textContent = text ? " · " + text : "";
  }
  function loadPenlightLib() {
    if (window.ADO_PENLIGHT && window.ADO_PENLIGHT.createPenlightClient) return Promise.resolve(window.ADO_PENLIGHT);
    if (lampScriptP) return lampScriptP;
    var src = cfg.penlightAsset || (lang === "en" || lang === "ja" ? "../penlight.js" : "penlight.js");
    lampScriptP = new Promise(function (resolve) {
      var s = document.createElement("script");
      s.src = new URL(src, document.baseURI).href;
      s.async = true;
      s.onload = function () {
        if (!window.ADO_PENLIGHT) lampScriptP = null;
        resolve(window.ADO_PENLIGHT || null);
      };
      s.onerror = function () { lampScriptP = null; resolve(null); };
      document.head.appendChild(s);
    });
    return lampScriptP;
  }
  function handleLampState(nextState, detail) {
    detail = detail || {};
    if (detail.msg && detail.msg.type === "hello") {
      if (detail.lamp === "linked") setLampUi(UI.lampOn || "已連動", true, "");
      else if (detail.lamp === "connecting") setLampUi(UI.lampStickConnecting || "手燈連線中…", false, "");
      else setLampUi(UI.lampAppOnly || "App 已開，手燈未連", false, "");
      return;
    }
    if (nextState === "connecting" || nextState === "reconnecting") {
      if (lampEnabled) setLampUi(UI.lampConnecting || "連線中…", false, "");
    } else if (nextState === "connected") {
      lampLast = null;
      if (song.show && state.show) lampFrame(songTime(), song.playing, song.lastState, true);
    } else if (nextState === "unavailable") {
      var isSec = detail.error && detail.error.name === "SecurityError";
      setLampUi(isSec ? (UI.lampSafari || UI.lampMissing || "") : (UI.lampMissing || ""), false, isSec ? "sec" : "miss");
    } else if (nextState === "error") {
      if (detail.error && detail.error.name === "SecurityError") setLampUi(UI.lampSafari || UI.lampMissing || "", false, "sec");
    } else if (nextState === "disconnected") {
      lampLast = null;
      if (!lampEnabled || detail.enabled === false) setLampUi("", false, "");
    }
  }
  function lampStop() {
    if (lampClient && lampClient.isConnected()) lampClient.sendImmediate({ v: 1, type: "stop" });
    lampLast = null;
  }
  function lampConnect() {
    if (!lampEnabled || lampCoarse) return;
    setLampUi(UI.lampConnecting || "連線中…", false, "");
    if (lampClient) { lampClient.setEnabled(true); lampClient.connect(); return; }
    loadPenlightLib().then(function (mod) {
      if (!lampEnabled || lampCoarse) return;
      if (!mod || !mod.createPenlightClient) { setLampUi(UI.lampMissing || "", false, "miss"); return; }
      if (!lampClient) {
        lampClient = mod.createPenlightClient({ url: "ws://127.0.0.1:51730/ado", throttleMs: 200, maxRetries: 8, onState: handleLampState });
      }
      lampClient.setEnabled(true);
      lampClient.connect();
    });
  }
  function lampDisconnect(sendStop) {
    if (lampClient) {
      lampClient.setEnabled(false);
      lampClient.disconnect(sendStop ? { v: 1, type: "stop" } : undefined);
    }
    setLampUi("", false, "");
    lampLast = null;
  }
  function lampFrame(t, playing, s, force) {
    if (!lampEnabled || lampCoarse || !lampClient || !lampClient.isConnected()) return;
    if (!song.data || !song.show) return;
    var nowWall = performance.now();
    if (!force && nowWall - lampLastWall < 200) return;
    var x = song.data, sh = song.show.song;
    var cue = (s && s.cue) || "";
    var shouldSend = !!force || !lampLast || lampLast.song !== x.id || lampLast.playing !== !!playing || lampLast.rate !== song.rate || lampLast.cue !== cue;
    if (!shouldSend) {
      var elapsed = (nowWall - lampLastWall) / 1000;
      var predicted = lampLast.playing ? lampLast.t + elapsed * lampLast.rate : lampLast.t;
      if (Math.abs(t - predicted) > 0.3 || (playing && nowWall - lampLastWall >= 1000)) shouldSend = true;
    }
    if (!shouldSend) return;
    var b = sh.beat ? { bpm: sh.beat[0], offset: sh.beat[1], barKnown: Boolean(sh.beat[2]) } : null;
    var cx = sh.climax != null ? sh.climax : null;
    var roundedT = Math.round(t * 100) / 100;
    lampSeq++;
    var payload = {
      v: 1, type: "state", seq: lampSeq,
      song: x.id, title: x.name || x.ja || x.id,
      playing: Boolean(playing), t: roundedT, rate: song.rate,
      colors: x.pen && x.pen.length ? x.pen : ["#5d9dfe"],
      colorsSet: !x.penNone,
      beat: b, climax: cx, cue: cue
    };
    var ok = force ? lampClient.sendImmediate(payload) : lampClient.send(payload);
    if (ok !== false) {
      lampLast = { song: x.id, playing: Boolean(playing), rate: song.rate, cue: cue, t: roundedT };
      lampLastWall = nowWall;
    }
  }
  if (lampBtn) {
    setLampUi("", false, "");
    lampBtn.addEventListener("click", function () {
      if (lampEnabled && (lampErrKind === "miss" || lampErrKind === "sec")) { lampConnect(); return; }
      lampEnabled = !lampEnabled;
      try { localStorage.setItem("tool-lamp", lampEnabled ? "1" : "0"); } catch (e) {}
      if (lampEnabled) lampConnect();
      else lampDisconnect(true);
    });
  }
  if (lampEnabled) lampConnect();
  window.addEventListener("pagehide", lampStop);

  // ── 大場館安可繞場（大巨蛋氣球／世運台車）手動開關 ──
  var roamBtn = $("venueRoam"), roamOn = false, roamManual = null;
  function setRoamState(on, manual) {
    roamOn = !!on;
    if (manual) roamManual = roamOn;
    if (roamBtn) roamBtn.setAttribute("aria-pressed", String(roamOn));
    if (v3d && v3d.setRoam) v3d.setRoam(roamOn);
    if (roamOn && !state.show) setShow(true);
  }
  if (roamBtn) roamBtn.addEventListener("click", function () { setRoamState(!roamOn, true); });

  // 選了哪首：選歌卡上的歌名、現場／MV、底下迷你播放列
  function paintSongNow() {
    var x = song.data, now = $("venueSongNow");
    app.classList.toggle("is-song", !!x);
    if (miniPlay) miniPlay.hidden = !x;
    if ($("vfNowBtn")) { $("vfNowBtn").hidden = !x; $("vfNowName").textContent = x ? x.ja : ""; }
    if (!now) return;
    now.hidden = !x;
    if (!x) return;
    $("venueSongNowJa").textContent = x.ja;
    $("venueSongNowSub").textContent = x.sub || "";
    $("venueSongSrc").hidden = !x.live;
    $("venueSongConcert").textContent = x.live && x.live.concert ? x.live.concert : "";
    [].forEach.call($("venueSongSrc").querySelectorAll("[data-src]"), function (b) { b.setAttribute("aria-pressed", String(b.getAttribute("data-src") === song.src)); });
    if (songPick) songPick.paint();
  }
  // ── 影片離線色彩時間軸（方案 A）：依 MV／現場版按需載入 video-colors/<id>[-live].json，每幀零配置線性插值 ──
  // 透過 cfg.videoColors 解析成根目錄相對路徑（/en/、/jp/ 下才不會 404），並視需要帶上版本雜湊 ?v=
  var vidColSet = null, vidColCache = {}, vidColC1 = [0, 0, 0], vidColC2 = [0, 0, 0];
  function vidColKey(id, src) { return src === "live" ? id + "-live" : id; }
  function vidColUrl(file) {
    var base = cfg.videoColors || (lang === "en" || lang === "ja" ? "../video-colors/" : "video-colors/");
    var qs = cfg.videoColorsV ? "?v=" + encodeURIComponent(cfg.videoColorsV) : "";
    return new URL(base + file + qs, document.baseURI).href;
  }
  function parseHexRgb(hex) {
    var n = parseInt(String(hex || "#02b4f5").slice(1), 16) || 0;
    return [((n >> 16) & 255) / 255, ((n >> 8) & 255) / 255, (n & 255) / 255];
  }
  function loadVidColIndex() {
    if (vidColSet) return vidColSet;
    vidColSet = fetch(vidColUrl("index.json")).then(function (r) { return r.ok ? r.json() : null; })
      .then(function (d) { return new Set((d && d.songs) || []); })
      .catch(function () { return new Set(); });
    return vidColSet;
  }
  function loadVidCol(id, src) {
    var key = id ? vidColKey(id, src) : "";
    if (!key || vidColCache[key]) return;
    loadVidColIndex().then(function (set) {
      if (!set.has(key) || vidColCache[key]) return;
      fetch(vidColUrl(encodeURIComponent(key) + ".json"))
        .then(function (r) { return r.ok ? r.json() : null; })
        .then(function (d) {
          if (!d || !Array.isArray(d.f) || !d.f.length) return;
          // 預先轉成 0..1 RGB 陣列，播放時每幀 0 GC 物件配置
          vidColCache[key] = {
            fps: d.fps || 2,
            f: d.f.map(function (row) { return [parseHexRgb(row[0]), parseHexRgb(row[1]), +row[2] || 0]; })
          };
        }).catch(function () {});
    });
  }
  function sampleVidCol(track, t) {
    var f = track.f, pos = Math.max(0, t * track.fps);
    var i0 = Math.min(f.length - 1, Math.floor(pos)), i1 = Math.min(f.length - 1, i0 + 1);
    var k = pos - i0, a = f[i0], b = f[i1];
    for (var c = 0; c < 3; c++) {
      vidColC1[c] = a[0][c] + (b[0][c] - a[0][c]) * k;
      vidColC2[c] = a[1][c] + (b[1][c] - a[1][c]) * k;
    }
    var luma = a[2] + (b[2] - a[2]) * k;
    v3d.setVideoColor(vidColC1, vidColC2, luma);
  }

  function selectSong(id) {
    if (id && !songsLoaded && cfg.songsUrl) {
      ensureSongs().then(function () { if (songById[id]) selectSong(id); });
      return;
    }
    var x = songById[id];
    dropVideo();
    if (v3d) { v3d.setScreen("art"); if (v3d.setVideoColor) v3d.setVideoColor(null); }
    song.playing = false; song.at = 0; song.show = null; song.data = x || null; song.line = -2; song.cue = ""; song.leadKey = ""; song.nextKey = ""; song.barMark = -1; song.beatKick = -1; song.tick = -1; song.dur = 0; song.lastState = null;
    sideText(null); sideSong();
    song.src = srcOf(x);
    if (x) loadVidCol(id, song.src);
    if (isNicoSong(x)) song.rate = 1;
    state.song = x ? id : null;
    paintPlay();
    playBtn.disabled = climaxBtn.disabled = true;
    setLoop(null); paintTools();
    var capEl = $("venueCaption");
    capEl.hidden = true;
    capEl.classList.remove("is-lead", "is-act", "is-playing");
    if ($("venueNext")) $("venueNext").hidden = true;
    app.classList.remove("is-caption");
    paintCheerCue();
    $("venueSongTime").textContent = "0:00";
    if (seekIn) { seekIn.value = "0"; seekIn.disabled = true; }
    paintSongNow();
    paintDur();
    syncUrl();
    if (!x) { lampStop(); if (v3d) v3d.setPen(null); return; }
    if (v3d) v3d.setPen(x.pen);
    if (x.pen && x.pen[0]) app.style.setProperty("--venue-pen", x.pen[0]);   // 應援字幕的光暈
    // 現場版：用現場影片的逐句歌詞，拍點和副歌高潮是 MV 的時間，不用（跟練習頁一樣）
    var live = song.src === "live";
    var url = live ? cfg.lyricsLive + x.id + ".json?v=" + x.live.v : cfg.lyrics + x.id + ".json" + (x.v ? "?v=" + x.v : "");
    fetch(new URL(url, document.baseURI).href)
      .then(function (r) { return r.ok ? r.json() : { lyrics: [] }; }, function () { return { lyrics: [] }; })
      .then(function (ly) {
        if (song.data !== x || song.src !== (live ? "live" : "mv")) return;
        song.dur = +ly.duration || 0;
        // 現場版雖不能照套 MV 的第一拍偏移，仍保留真實 BPM（bars=0）讓燈光／Phaser／頻閃跟上節奏律動；
        // 非抒情歌亦從後段大合唱／應援段推算現場高潮點，避免 26 首主力現場曲全程沒有 climax 與爆點
        var lines = ly.lyrics || [];
        var liveBeat = live ? (x.beat && x.beat[0] > 0 ? [x.beat[0], 0, 0] : null) : x.beat;
        var liveClimax = live ? null : x.climax;
        if (live && !x.ballad && x.climax != null && song.dur > 45) {
          var peakLine = lines.find(function (l) {
            return (+l.time || 0) >= song.dur * 0.62 && Array.isArray(l.acts) && (l.acts.indexOf("sing") >= 0 || l.acts.indexOf("jump") >= 0 || l.acts.indexOf("call") >= 0);
          });
          liveClimax = peakLine ? +peakLine.time : Math.round(song.dur * 0.76);
        }
        song.show = SHOW.createShow({ id: x.id, pen: x.pen, beat: liveBeat, climax: liveClimax, ballad: x.ballad, hold: x.hold, lines: lines }, { still: reduce });
        sideSong();
        playBtn.disabled = false;
        // 現場版的高潮點為推算供舞台燈光與導播演出使用；「跳到副歌高潮」鈕仍只在有校正秒數的 MV 版啟用
        climaxBtn.disabled = live || x.climax == null;
        paintDur(); paintTools();
        // 從練習頁按「沉浸」過來：接著練習頁的秒數，打開歌曲設定（按播放才有聲音：瀏覽器不讓剛打開的頁面自己出聲）
        if (startAt != null) {
          seekSong(startAt); startAt = null;
          if (vf && vf.openSong) vf.openSong();
          // 秒數用過就從網址拿掉，重新整理不會又跳回去
          try { var u = new URL(location.href); u.searchParams.delete("t"); u.searchParams.delete("from"); history.replaceState(null, "", u); } catch (e) {}
        }
        tryAutoplay();
      });
  }
  playBtn.addEventListener("click", function () { if (song.playing) pauseSong(); else playSong(); });
  if (miniPlay) miniPlay.addEventListener("click", function () { if (song.playing) pauseSong(); else playSong(); });
  climaxBtn.addEventListener("click", function () {
    if (!song.show || climaxBtn.disabled) return;
    var cx = song.show.song.climax;
    if (cx == null) return;
    setLoop(null);
    seekSong(Math.max(0, cx - 4));
    if (!song.playing) playSong();
  });
  if ($("venueSongClear")) $("venueSongClear").addEventListener("click", function () { selectSong(""); if (songPick) songPick.focus(); });
  if ($("venueSongSrc")) [].forEach.call($("venueSongSrc").querySelectorAll("[data-src]"), function (b) {
    b.addEventListener("click", function () {
      var src = b.getAttribute("data-src");
      if (!song.data || src === song.src) return;
      state.src = src;
      selectSong(song.data.id);
    });
  });
  // ── 練習工具（最少的幾樣，取代練習頁的沉浸模式）：重複這句、速度、回練習頁 ──
  var loopBtn = $("venueLoop"), rateBtn = $("venueRate"), backA = $("venueBack");
  var RATES = [1, 0.75, 0.5];
  // 這句的範圍：前奏、間奏時是下一句；句首往前留 0.3 秒，句尾是下一句開頭（沒有下一句就照這句長度）
  function lineRange() {
    var lines = song.show && song.show.song.lines;
    if (!lines || !lines.length) return null;
    var t = songTime(), i = song.line;
    if (i < 0 || !lines[i] || t > (lines[i + 1] ? lines[i + 1].t : Infinity)) {
      i = lines.findIndex(function (l) { return l.t > t; });
      if (i < 0) i = lines.length - 1;
    }
    var l = lines[i], next = lines[i + 1];
    var end = next ? next.t : l.dur ? l.t + l.dur : (songDur() || l.t + 5);
    return { start: Math.max(0, l.t - 0.3), end: Math.max(end, l.t + 1) };
  }
  function setLoop(r) {
    song.loop = r;
    if (loopBtn) loopBtn.setAttribute("aria-pressed", String(!!r));
  }
  function paintTools() {
    var ok = !!song.show;
    if (loopBtn) loopBtn.disabled = !ok;
    if (rateBtn) rateBtn.hidden = isNicoSong(song.data);   // niconico 不能調速度
    if (rateBtn) { rateBtn.disabled = !song.data; rateBtn.querySelector("b").textContent = song.rate + "×"; rateBtn.setAttribute("aria-label", fmt(UI.rateNow, song.rate + "×")); }
    if (backA) backA.hidden = !song.data;
  }
  if (loopBtn) loopBtn.addEventListener("click", function () {
    if (song.loop) { setLoop(null); return; }
    var r = lineRange();
    if (!r) return;
    setLoop(r);
    seekSong(r.start);
    if (!song.playing) playSong();
  });
  if (rateBtn) rateBtn.addEventListener("click", function () {
    var r = RATES[(RATES.indexOf(song.rate) + 1) % RATES.length];
    song.at = songTime(); song.t0 = performance.now();
    song.rate = r;
    if (vid.ready) { try { vid.player.setPlaybackRate(r); } catch (e) {} vid.rep = song.at; vid.repWall = performance.now(); }
    paintTools();
  });
  // 回練習頁：同一首、同一秒、同一個影片版本（練習頁網址 song/<id>/#<id>@秒數?src=）
  if (backA) backA.addEventListener("click", function () {
    if (!song.data) return;
    var t = Math.floor(songTime()), x = song.data;
    var hash = "#" + x.id + (t > 0 ? "@" + t : "") + (x.live ? "?src=" + song.src : "");
    backA.href = new URL("song/" + x.id + "/", document.baseURI).href + hash;
  });

  // ── 選歌：打字搜尋歌名（日、中、英、羅馬拼音、別名，片假名平假名都算），方向鍵選、Enter 確定 ──
  var songPick = (function () {
    var qIn = $("venueSongQ"), list = $("venueSongList");
    if (!qIn || !list) return null;
    var clean = cleanSong;
    var shown = [], active = -1;
    function score(x, term) {
      var best = 9;
      x.qc.forEach(function (w) { if (w === term) best = 0; else if (w.indexOf(term) === 0) best = Math.min(best, 1); else if (w.indexOf(term) > 0) best = Math.min(best, 2); });
      return best;
    }
    function opt(x) {
      var li = document.createElement("li");
      li.id = "vsong-" + x.id; li.setAttribute("role", "option"); li.setAttribute("data-id", x.id);
      li.setAttribute("aria-selected", String(!!song.data && song.data.id === x.id));
      var b = document.createElement("b"); b.lang = "ja"; b.textContent = x.ja; li.appendChild(b);
      if (x.live || x.liveMain) { var tg = document.createElement("span"); tg.className = "vf-livetag"; tg.textContent = UI.srcLive || "Live"; b.appendChild(tg); }
      if (x.sub) { var sm = document.createElement("small"); sm.textContent = x.sub; li.appendChild(sm); }
      return li;
    }
    function render() {
      var term = clean(qIn.value);
      list.textContent = ""; shown = []; active = -1;
      if (!songsLoaded && cfg.songsUrl) { ensureSongs(); return; }
      if (!term) {
        var g0 = null;
        songList.forEach(function (x) {
          if (x.group !== g0) { g0 = x.group; var h = document.createElement("li"); h.setAttribute("role", "presentation"); h.className = "vf-songgroup"; h.textContent = g0; list.appendChild(h); }
          list.appendChild(opt(x)); shown.push(x);
        });
      } else {
        songList.map(function (x, i) { return { x: x, s: score(x, term), i: i }; })
          .filter(function (r) { return r.s < 9; })
          .sort(function (a, b) { return a.s - b.s || a.i - b.i; })
          .forEach(function (r) { list.appendChild(opt(r.x)); shown.push(r.x); });
        if (!shown.length) { var e = document.createElement("li"); e.setAttribute("role", "presentation"); e.className = "vf-songempty"; e.textContent = UI.songEmpty || ""; list.appendChild(e); }
        else setActive(0);
      }
    }
    function setActive(i) {
      active = i;
      [].forEach.call(list.querySelectorAll("[role=option]"), function (li, j) { li.classList.toggle("is-active", j === i); });
      var li = list.querySelectorAll("[role=option]")[i];
      if (li) { qIn.setAttribute("aria-activedescendant", li.id); li.scrollIntoView({ block: "nearest" }); }
      else qIn.removeAttribute("aria-activedescendant");
    }
    function open() { if (!list.hidden) return; render(); list.hidden = false; qIn.setAttribute("aria-expanded", "true"); }
    function close() { list.hidden = true; qIn.setAttribute("aria-expanded", "false"); qIn.removeAttribute("aria-activedescendant"); }
    function pick(id) { close(); qIn.value = ""; selectSong(id); if (matchMedia("(pointer: coarse)").matches) qIn.blur(); }
    qIn.addEventListener("focus", open);
    qIn.addEventListener("click", open);
    qIn.addEventListener("input", function () { list.hidden = true; open(); render(); });
    qIn.addEventListener("keydown", function (e) {
      if (e.key === "ArrowDown" || e.key === "ArrowUp") {
        e.preventDefault(); open();
        if (shown.length) setActive((active + (e.key === "ArrowDown" ? 1 : -1) + shown.length) % shown.length);
      } else if (e.key === "Enter") {
        e.preventDefault();
        if (shown[active]) pick(shown[active].id); else if (shown.length === 1) pick(shown[0].id);
      } else if (e.key === "Escape") {
        if (!list.hidden) { e.stopPropagation(); close(); }
      }
    });
    qIn.addEventListener("blur", function () { setTimeout(function () { if (document.activeElement !== qIn) close(); }, 150); });
    list.addEventListener("mousedown", function (e) { e.preventDefault(); });
    list.addEventListener("click", function (e) { var li = e.target.closest("[role=option]"); if (li) pick(li.getAttribute("data-id")); });
    return { paint: function () { if (!list.hidden) render(); }, focus: function () { qIn.focus(); } };
  })();
  paintSongNow();

  // ── 開頁：網址裡的座位、姿勢 ──
  // ── 版面控制：浮動按鈕、彈出框、右側選單、底部面板（分頁、詳細、收起）、各區塊收合、倍數 ──
  (function () {
    var ui = $("vfUi");
    if (!ui) return;
    var pops = [["vfSeatBtn", "venuePick"], ["vfAdjustBtn", "vfAdjust"]]
      .map(function (p) { return [$(p[0]), $(p[1])]; }).filter(function (p) { return p[0] && p[1]; });
    var menu = $("vfMenu"), menuBtn = $("vfMenuBtn"), scrim = $("vfScrim");
    function closePops(except) {
      pops.forEach(function (p) { if (p[1] !== except) { p[1].hidden = true; p[0].setAttribute("aria-expanded", "false"); } });
    }
    function openPop(p) { closePops(p[1]); p[1].hidden = false; p[0].setAttribute("aria-expanded", "true"); }
    pops.forEach(function (p) {
      p[0].addEventListener("click", function (e) {
        e.stopPropagation();
        if (p[1].hidden) { openPop(p); var f = p[1].querySelector("input[type=text]"); if (f && matchMedia("(pointer: fine)").matches) f.focus(); }
        else closePops();
      });
    });
    document.addEventListener("click", function (e) { if (!e.target.closest(".vf-pop")) closePops(); });
    // 選單用 class 滑進滑出、關著時 inert（不用 hidden：iPhone Safari 從 display:none 打開會只畫底色不畫字）
    function setMenu(open) {
      menu.classList.toggle("is-open", open);
      menu.inert = !open;
      menu.setAttribute("aria-hidden", String(!open));
      scrim.hidden = !open;
      menuBtn.setAttribute("aria-expanded", String(open));
      if (open) { closePops(); $("vfMenuClose").focus(); } else menuBtn.focus();
    }
    menuBtn.addEventListener("click", function () { setMenu(true); });
    $("vfMenuClose").addEventListener("click", function () { setMenu(false); });
    scrim.addEventListener("click", function () { setMenu(false); });
    document.addEventListener("keydown", function (e) {
      if (e.key !== "Escape") return;
      if (menu.classList.contains("is-open")) setMenu(false);
      else if (pure) setPure(false);
      else closePops();
    });

    // 純觀演模式：隱藏全部 HUD（左上座位卡、右上按鈕、底下操控列與面板），保留低調半透明應援圓鈕與右上退出鈕
    var pure = false, pureBtn = $("vfPureBtn"), pureExit = $("vfPureExit");
    var pureTargets = [ui.querySelector(".vf-tl"), ui.querySelector(".vf-tr"), ui.querySelector(".vf-actions"), $("vfSheet")].filter(Boolean);
    function setPure(on) {
      pure = !!on;
      if (pure) closePops();
      app.classList.toggle("is-pure", pure);
      if (pureBtn) pureBtn.setAttribute("aria-pressed", String(pure));
      if (pureExit) pureExit.hidden = !pure;
      pureTargets.forEach(function (el) { el.inert = pure; });
      if (!pure && pureBtn && document.activeElement === pureExit) pureBtn.focus();
    }
    if (pureBtn) pureBtn.addEventListener("click", function () { setPure(!pure); });
    if (pureExit) pureExit.addEventListener("click", function () { setPure(false); });

    // 底部面板：收起整塊、詳細（桌面預設展開）、分頁
    var sheet = $("vfSheet"), sheetBtn = $("vfSheetBtn"), moreBtn = $("vfMoreBtn");
    // 開合按鈕：有字的換字，只有圖示的換 aria-label／title（data-on 是展開時、data-off 是收起時的說明）
    var label = function (b, on) {
      b.setAttribute("aria-expanded", String(on));
      var span = b.querySelector("span"), t = b.getAttribute(on ? "data-on" : "data-off");
      if (span) span.textContent = t; else { b.setAttribute("aria-label", t); b.title = t; }
    };
    function setSheet(on) { sheet.hidden = !on; app.classList.toggle("is-sheet-off", !on); label(sheetBtn, on); }
    function setMore(on) { sheet.classList.toggle("is-more", on); label(moreBtn, on); }
    sheetBtn.addEventListener("click", function () { setSheet(sheet.hidden); });
    moreBtn.addEventListener("click", function () { setMore(!sheet.classList.contains("is-more")); });
    setMore(matchMedia("(min-width: 900px)").matches);
    var tabs = [].slice.call(ui.querySelectorAll("[data-tab]"));
    function setTab(b) {
      tabs.forEach(function (t) {
        var on = t === b;
        t.setAttribute("aria-selected", String(on));
        t.tabIndex = on ? 0 : -1;
        $(t.getAttribute("aria-controls")).hidden = !on;
      });
      if (b && b.getAttribute("data-tab") === "song") ensureSongs();
      if (sheet.hidden) setSheet(true);
    }
    tabs.forEach(function (t, i) {
      t.addEventListener("click", function () { setTab(t); });
      t.addEventListener("keydown", function (e) {
        var d = e.key === "ArrowRight" ? 1 : e.key === "ArrowLeft" ? -1 : 0;
        if (!d) return;
        var vis = tabs.filter(function (x) { return x.offsetParent; }), j = (vis.indexOf(t) + d + vis.length) % vis.length;
        vis[j].focus(); setTab(vis[j]);
      });
    });

    // 各區塊自己收合（只有圖示的按鈕）：左上座位圖、右上調整＋視角、底部面板
    var tl = ui.querySelector(".vf-tl"), tr = ui.querySelector(".vf-tr"), tlBtn = $("vfTlBtn"), trBtn = $("vfTrBtn");
    function setBlock(el, btn, open) { el.classList.toggle("is-min", !open); label(btn, open); closePops(); }
    tlBtn.addEventListener("click", function () { setBlock(tl, tlBtn, tl.classList.contains("is-min")); });
    trBtn.addEventListener("click", function () { setBlock(tr, trBtn, tr.classList.contains("is-min")); });
    // 底下的歌名：打開面板的歌曲設定
    var songTab = ui.querySelector('[data-tab="song"]');
    $("vfNowBtn").addEventListener("click", function () {
      if (!sheet.hidden && songTab.getAttribute("aria-selected") === "true") { setSheet(false); return; }
      setTab(songTab);
    });

    // 倍數：座位、Ado 視角才有；俯瞰時按 + 先坐回座位
    var zoomOut = $("vfZoom"), zoomNow = 1, ZSTEP = 0.5;
    function paintZoom(z, isLife) {
      zoomNow = z;
      zoomOut.textContent = z.toFixed(1) + "x";
      zoomOut.classList.toggle("is-life", !!isLife);
      var max = v3d ? v3d.zoomMax() : 1, look = state.mode === "seat" || state.mode === "ado";
      [].forEach.call(ui.querySelectorAll("[data-zoom]"), function (b) {
        var d = +b.getAttribute("data-zoom");
        b.disabled = !v3d || (d < 0 ? !look || z <= 1.001 : look && z >= max - 0.001) || (d > 0 && !look && !state.seat);
      });
    }
    function stepZoom(d) {
      if (!v3d) return;
      if (syncZoom && state.vs) { enforceSyncZoom(); return; }
      if (state.mode !== "seat" && state.mode !== "ado") {
        if (d < 0 || !state.seat) return;
        setMode("seat"); v3d.setMode("seat", { fly: !reduce });
      }
      paintZoom(v3d.zoom(Math.round((zoomNow + d * ZSTEP) / ZSTEP) * ZSTEP));
    }
    [].forEach.call(ui.querySelectorAll("[data-zoom]"), function (b) {
      b.addEventListener("click", function () { stepZoom(+b.getAttribute("data-zoom")); });
    });
    var setMode0 = setMode;
    setMode = function (m) { setMode0(m); if (v3d) paintZoom(v3d.getZoom(), v3d.isLife()); else paintZoom(1); };

    vf = {
      closePops: function () { closePops(); },
      openPick: function () { var p = pops[0]; openPop(p); codeIn.focus(); },
      // 開始播歌（窄畫面）：座位圖、視角按鈕、面板都收起來，只留螢幕、歌詞和底下的迷你播放列
      immerse: function () {
        setBlock(tl, tlBtn, false); setBlock(tr, trBtn, false); setSheet(false);
        if (window.ADO_COACH && !window.ADO_COACH.active() && UI.hintImmerse) {
          window.ADO_COACH.microHint("ado-hint-venue-immerse-v1", UI.hintImmerse, { pos: "top", theme: "dark", closeLabel: UI.close });
        }
      },
      // 確保指定面板展開（供教學引導高亮前呼叫）
      ensureUi: function (o) {
        o = o || {};
        if (o.tl) setBlock(tl, tlBtn, true);
        if (o.tr) setBlock(tr, trBtn, true);
        if (o.sheet) setSheet(true);
      },
      // 從練習頁過來：打開面板的歌曲設定
      openSong: function () { setTab(songTab); },
      openSeat: function () { var st = ui.querySelector('[data-tab="seat"]'); if (st) setTab(st); },
      setPure: setPure,
      isPure: function () { return pure; },
      stepZoom: stepZoom,
      zoom: paintZoom
    };
    paintZoom(1);
  })();

  // ── 畫面中間的視窗（放大座位圖、切換場館）：右上的 ×、點視窗外面、Esc 都關 ──
  [].forEach.call(document.querySelectorAll("dialog.vf-modal"), function (d) {
    d.addEventListener("click", function (e) {
      if (e.target === d || e.target.closest("[data-close]")) d.close();
    });
  });
  // 切換場館：搜尋場館名、城市（中英日的名字都算、大小寫和全半形不分），Enter 去第一個
  (function () {
    var dlg = $("vfVenues"), btn = $("vfVenuesBtn"), qi = $("vfVenueQ");
    if (!dlg || !btn || !qi) return;
    var norm = function (t) { return String(t || "").toLowerCase().normalize("NFKC").replace(/臺/g, "台").replace(/[\s\-_・·'’()（）]/g, ""); };
    var items = [].slice.call(dlg.querySelectorAll("li[data-q]"));
    function filter() {
      var term = norm(qi.value), n = 0;
      items.forEach(function (li) { var on = !term || norm(li.getAttribute("data-q")).indexOf(term) >= 0; li.hidden = !on; if (on) n++; });
      [].forEach.call(dlg.querySelectorAll("[data-group]"), function (g) { g.hidden = !g.querySelector("li[data-q]:not([hidden])"); });
      $("vfVenueEmpty").hidden = n > 0;
    }
    btn.addEventListener("click", function (e) {
      e.stopPropagation();
      vf.closePops();
      qi.value = ""; filter();
      dlg.showModal();
      btn.setAttribute("aria-expanded", "true");
      if (matchMedia("(pointer: fine)").matches) qi.focus(); else dlg.querySelector("[data-close]").focus();
    });
    dlg.addEventListener("close", function () { btn.setAttribute("aria-expanded", "false"); });
    qi.addEventListener("input", filter);
    qi.addEventListener("keydown", function (e) {
      // 搜尋框按 Esc：瀏覽器預設只清掉字，這裡直接關視窗（跟其他視窗一樣按一次就關）
      if (e.key === "Escape") { e.preventDefault(); dlg.close(); return; }
      if (e.key !== "Enter") return;
      var a = dlg.querySelector("li[data-q]:not([hidden]) a");
      if (a) { e.preventDefault(); location.href = a.href; }
    });
  })();

  var q = new URLSearchParams(location.search);
  if (q.get("eye") === "sit") {
    state.eye = "sit";
    var r = document.querySelector('input[name="venueEye"][value="sit"]');
    if (r) r.checked = true;
  }
  var h0 = +q.get("h");
  if (h0 >= 120 && h0 <= 210) { state.height = h0 / 100; hIn.value = h0; }
  if (q.get("src") === "mv") state.src = "mv";
  var fromSong = q.get("from") === "song";
  var startAt = +q.get("t") > 0 ? +q.get("t") : fromSong ? 0 : null;
  var autoPlay = fromSong && !!q.get("song");
  var qSong = q.get("song");
  if (qSong) {
    if (songsLoaded) { if (songById[qSong]) selectSong(qSong); else startAt = null; }
    else ensureSongs().then(function () { if (songById[qSong]) selectSong(qSong); else startAt = null; });
  } else startAt = null;
  // 記住看的是哪個場館：練習頁按「沉浸」時先來這裡（這個場館有那首歌的話）
  try { localStorage.setItem("venue-last", cfg.venue); } catch (e) {}
  var p0 = V.parseAny(q.get("seat"));
  var s0 = p0 && byCode.get(p0.block + "-" + p0.row + "-" + p0.num);
  // 網址沒有座位：隨機帶一個位置坐下（一開始是俯瞰的話看不出來在做什麼）。
  // 只從離籠子比較近的那一半挑（太遠只看得到很小的舞台）；舞台後面看不到的區不挑。?seat=none 維持俯瞰
  var sr = null;
  if (!s0 && q.get("seat") !== "none") {
    var c0 = tg.cage, far = function (p) { var dx = p.x - c0[0], dz = p.z - c0[2]; return dx * dx + dz * dz; };
    var pool = seats.filter(function (p) { return !behindSet[p.block]; });
    var ds = pool.map(far).sort(function (a, b) { return a - b; }), mid = ds[Math.floor(ds.length / 2)];
    pool = pool.filter(function (p) { return far(p) <= mid; });
    sr = pool.length ? pool[Math.floor(Math.random() * pool.length)] : null;
  }
  var qView = q.get("view"), initView = (qView === "over" || qView === "ado") ? qView : null;
  var qHeat = q.get("heat");
  if (qHeat === "dist" || qHeat === "occ" || (qHeat === "ticket" && !lay.demo)) applyHeat(qHeat);
  if (s0) choose(s0, { fly: false });
  else if (sr) choose(sr, { fly: false, random: true });
  else { sel.value = blockIds.indexOf("D") >= 0 ? "D" : blockIds[0]; renderInfo(); renderMap(); }
  setMode(initView || (s0 || sr ? "seat" : "over"));
  var pv = s0 && V.parseAny(q.get("vs")), sv = pv && byCode.get(pv.block + "-" + pv.row + "-" + pv.num);
  if (sv) setVs(sv);
  booted = true;

  tickCountdown();
  setInterval(tickCountdown, 1000);
  // ── 跨頁換頁動畫（離場 pageswap；入場 pagereveal 已在 <head> 註冊）──
  var vtVis = function (el) {
    if (!el) return false;
    var r = el.getBoundingClientRect();
    return r.width > 0 && r.height > 0;
  };
  addEventListener("pageswap", function (e) {
    if (!e.viewTransition || reduce) return;
    var root = document.documentElement;
    var toPath = "";
    try { toPath = new URL(e.activation.entry.url).pathname.replace(/^\/(en|jp)(?=\/|$)/, ""); } catch (err) {}
    var toVenue = /^\/venue\/[^/]+\/?/.test(toPath);
    root.dataset.vt = toVenue ? "fade" : "from-stage";
    var mapSvg = /^\/venue\/?$/.test(toPath) ? document.querySelector(".vf-map svg.venue-map") : null;
    if (vtVis(mapSvg)) mapSvg.style.viewTransitionName = "venue-map";
    else mapSvg = null;
    var doneSwap = function () {
      delete root.dataset.vt;
      if (mapSvg) mapSvg.style.viewTransitionName = "";
    };
    if (e.viewTransition.ready) e.viewTransition.ready.catch(function () {});
    if (e.viewTransition.finished) e.viewTransition.finished.then(doneSwap, doneSwap);
  });
  if (!probeGl()) show2d(T.noGl, false);
  else if (reduce) show2d(T.reduced, true);
  else load3d();
  window.__venuePage = { seats: seats, state: state, song: song, click: click, seekSong: seekSong, cheer: function () { return cheer.last; }, video: function () { return { kind: vid.kind, ready: vid.ready, src: song.src }; } };
})();
