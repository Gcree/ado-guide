// 3D 場館列表頁（venue/）、9 座 3D 場館獨立頁（venue/<id>/）與各分區 OG 分享頁（venue/<id>/b/<block>/）
import fs from "node:fs";
import path from "node:path";
import * as venueUi from "../venue-ui.mjs";
import { hash, mustReplace } from "./assets.mjs";
import { htmlLang } from "./i18n.mjs";
import { json, namePart } from "./pages-song.mjs";

// 簡化高密度多邊形頂點（如 720 點的橢圓地板），並統一精簡座標小數以大幅縮小內嵌 SVG 體積
function rdpSimplify(pts, eps) {
  if (pts.length <= 4) return pts;
  const epsSq = eps * eps;
  const keep = new Uint8Array(pts.length);
  keep[0] = 1;
  keep[pts.length - 1] = 1;
  const stack = [[0, pts.length - 1]];
  while (stack.length) {
    const [a, b] = stack.pop();
    const [ax, ay] = pts[a], [bx, by] = pts[b];
    const dx = bx - ax, dy = by - ay, lenSq = dx * dx + dy * dy;
    let maxD = -1, idx = -1;
    for (let i = a + 1; i < b; i++) {
      const [px, py] = pts[i];
      let dSq;
      if (lenSq === 0) {
        const ex = px - ax, ey = py - ay;
        dSq = ex * ex + ey * ey;
      } else {
        const t = Math.max(0, Math.min(1, ((px - ax) * dx + (py - ay) * dy) / lenSq));
        const ex = px - (ax + t * dx), ey = py - (ay + t * dy);
        dSq = ex * ex + ey * ey;
      }
      if (dSq > maxD) { maxD = dSq; idx = i; }
    }
    if (maxD > epsSq && idx >= 0) {
      keep[idx] = 1;
      stack.push([a, idx], [idx, b]);
    }
  }
  const out = [];
  for (let i = 0; i < pts.length; i++) if (keep[i]) out.push(pts[i]);
  return out;
}

function optimizeVenueSvg(svg, { thumb = false } = {}) {
  const fmtNum = thumb
    ? n => String(Math.round(n))
    : n => String(+n.toFixed(1));
  const eps = thumb ? 0.65 : 0.35;
  let out = svg.replace(/points="([^"]+)"/g, (_m, raw) => {
    const pts = raw.trim().split(/\s+/).map(p => {
      const [x, y] = p.split(",");
      return [Number(x), Number(y)];
    }).filter(p => Number.isFinite(p[0]) && Number.isFinite(p[1]));
    const sim = pts.length > 16 ? rdpSimplify(pts, eps) : pts;
    return `points="${sim.map(([x, y]) => `${fmtNum(x)},${fmtNum(y)}`).join(" ")}"`;
  });
  if (thumb) {
    out = out
      .replace(/ data-block="[^"]*"/g, "")
      .replace(/ data-shift="[^"]*"/g, "")
      .replace(/ data-level="(?!(?:3F|4F|L3|L4|L5)")[^"]*"/g, "")
      .replace(/<g class="vm-block(?: vm-floorblock)?">([\s\S]*?)<\/g>/g, "$1")
      .replace(/\b(x|y|width|height|x1|y1|x2|y2)="(-?\d+\.\d+)"/g, (_m, k, v) => `${k}="${Math.round(Number(v))}"`);
  } else {
    // 所有 <text> 皆為置中標籤，將可繼承的 text-anchor 與 dominant-baseline 提升到 <svg> 根元素以消除數百次重複屬性
    if (out.includes(' text-anchor="middle" dominant-baseline="central"')) {
      out = out
        .replace(/ text-anchor="middle" dominant-baseline="central"/g, "")
        .replace("<svg ", '<svg text-anchor="middle" dominant-baseline="central" ');
    }
  }
  return out;
}

export function createVenueContext({ VENUE, VENUES, PRODUCTIONS, TOURS, UPDATED, esc }) {
  const VENUE_BY_ID = new Map(VENUES.map(v => [v.id, v]));
  // 場館用哪一個舞台製作：場次有 venue3d 指到這個場館的巡演（主打巡演優先）
  const venueTour = v => [...TOURS].sort((a, b) => (b.active ? 1 : 0) - (a.active ? 1 : 0)).find(t => (t.shows || []).some(sh => sh.venue3d === v.id));
  // 場館頁用哪個巡演、哪個舞台製作：有場次的照 venueTour；沒有場次但主打巡演的製作寫了這個場館（demo）的是示意場館
  //   示意場館：頁面照樣做，舞台借那個製作；不連巡演頁、不顯示票種、不進首頁的「下一場」。沒有頁面回傳 null
  const venueSetup = v => {
    const t = venueTour(v), p = t && PRODUCTIONS[t.production || t.id];
    if (p) return { v, tour: t, prod: VENUE.forVenue(p, v), demo: false };
    const d = TOURS.find(x => x.active && ((PRODUCTIONS[x.production || x.id] || {}).venues || {})[v.id] && PRODUCTIONS[x.production || x.id].venues[v.id].demo);
    return d ? { v, tour: d, prod: VENUE.forVenue(PRODUCTIONS[d.production || d.id], v), demo: true } : null;
  };
  const VENUE_PAGES = VENUES.map(venueSetup).filter(Boolean);
  const VENUE_LIST_UPDATED = VENUE_PAGES.map(x => x.v.updated).filter(Boolean).sort().pop() || UPDATED;
  // 有 3D 場館列表（venue/）嗎：兩個以上場館有頁面才做；頂欄、頁尾的連結跟著它
  const HAS_VENUE_LIST = VENUE_PAGES.length > 1;

  // 同一對（場館＋製作）共用同一份座位陣列物件，供 shared/venue.js 的 mapSvg WeakMap 快取直接命中；
  // thumb: true 縮圖不含文字與語系差異，跨頁跨三語直接快取整段 SVG
  const SEATS_CACHE = new Map();
  const cachedSeats = (venue, prod0) => {
    const prod = VENUE.forVenue(prod0, venue);
    const key = `${venue.id}::${prod.id}`;
    let s = SEATS_CACHE.get(key);
    if (!s) { s = VENUE.allSeats(venue, prod); SEATS_CACHE.set(key, s); }
    return s;
  };
  const THUMB_SVG_CACHE = new Map();

  // 場館平面圖 SVG：看台照這個配置（可動席收起來的不畫）＋地板區＋舞台；場館頁的迷你座位圖和場館列表的卡片縮圖共用
  //   thumb：列表縮圖，只看不點（不可聚焦、沒有區名和目前座位的點，整張對螢幕閱讀器隱藏，卡片文字就是說明）
  function venueMapSvg(venue, prod0, lang, VC, { seats = cachedSeats(venue, prod0), label = "", thumb = false } = {}) {
    const prod = VENUE.forVenue(prod0, venue);
    const thumbKey = thumb ? `${venue.id}::${prod.id}` : "";
    if (thumb && THUMB_SVG_CACHE.has(thumbKey)) return THUMB_SVG_CACHE.get(thumbKey);
    const S = 4, MW = venue.shell.walls.x + 4, MD = venue.shell.walls.z + 4;
    const mx = x => +((x + MW) * S).toFixed(1), mz = z => +((z + MD) * S).toFixed(1);
    const floorByBlock = new Map();
    const lay = VENUE.layout(venue, prod), floorSeatsOf = new Map();
    for (const s of seats) {
      if (s.kind !== "floor") continue;
      if (venue.mapWedge) { if (!floorSeatsOf.has(s.block)) floorSeatsOf.set(s.block, []); floorSeatsOf.get(s.block).push(s); }
      let b = floorByBlock.get(s.block);
      if (!b) floorByBlock.set(s.block, b = { x0: s.x, x1: s.x, z0: s.z, z1: s.z });
      else {
        if (s.x < b.x0) b.x0 = s.x;
        if (s.x > b.x1) b.x1 = s.x;
        if (s.z < b.z0) b.z0 = s.z;
        if (s.z > b.z1) b.z1 = s.z;
      }
    }
    const floorGroups = [...floorByBlock.entries()].map(([b, box]) => {
      const x0 = box.x0 - .3, x1 = box.x1 + .3, z0 = box.z0 - .45, z1 = box.z1 + .45;
      if (venue.mapWedge) {
        // 照實際剩下的座位畫（被場地邊緣裁掉的區是斜邊），區名放在座位的中心
        const own = floorSeatsOf.get(b), mid = k => own.reduce((t, s) => t + s[k], 0) / own.length;
        return `<g class="vm-block vm-floorblock" data-block="${b}" data-level="1F" tabindex="0" role="button" aria-label="${esc(`${VC.floor} ${b}`)}"><polygon class="vm-floor-seats" points="${VENUE.floorOutline(own).map(([x, z]) => `${mx(x)},${mz(z)}`).join(" ")}"/><text class="vm-label" x="${mx(mid("x"))}" y="${mz(mid("z"))}" text-anchor="middle" dominant-baseline="central">${b}</text></g>`;
      }
      return `<g class="vm-block vm-floorblock" data-block="${b}" data-level="1F" tabindex="0" role="button" aria-label="${esc(`${VC.floor} ${b}`)}"><rect class="vm-floor-seats" x="${mx(x0)}" y="${mz(z0)}" width="${((x1 - x0) * S).toFixed(1)}" height="${((z1 - z0) * S).toFixed(1)}" rx="3"/><text class="vm-label" x="${mx((x0 + x1) / 2)}" y="${mz((z0 + z1) / 2)}" text-anchor="middle" dominant-baseline="central">${b}</text></g>`;
    }).join("");
    const st = prod.stage, sz0 = VENUE.origin(venue, prod) + st.setback;
    const stageSvg = `<rect class="vm-stage" x="${mx(-st.w / 2)}" y="${mz(sz0)}" width="${st.w * S}" height="${st.d * S}" rx="4"/><text class="vm-stage-label" x="${mx(0)}" y="${mz(sz0 + st.d / 2)}" text-anchor="middle" dominant-baseline="central">${esc(VC.stageMark)}</text>`;
    const foh = lay.foh && lay.foh.map ? lay.foh : null, fohZ = foh && VENUE.origin(venue, prod) + foh.at[1];
    const fohSvg = foh ? `<rect class="vm-foh" x="${mx(foh.at[0] - foh.w / 2)}" y="${mz(fohZ - foh.d / 2)}" width="${foh.w * S}" height="${foh.d * S}" rx="3"/><text class="vm-stage-label vm-foh-label" x="${mx(foh.at[0])}" y="${mz(fohZ)}" text-anchor="middle" dominant-baseline="central">${esc(VC.fohMark)}</text>` : "";
    // 左右翼螢幕：標準擺法從舞台兩旁斜到標竿前面，圖上照螢幕的位置和角度畫（只有外野收起來的圖有空位畫）
    const wingSvg = lay.hideBehind ? VENUE.screens(venue, prod).filter(q => q.yaw).map(q => {
      const w = q.yaw * Math.PI / 180, dx = Math.cos(w) * q.w / 2, dz = -Math.sin(w) * q.w / 2, z = VENUE.origin(venue, prod) + q.at[2];
      return `<line class="vm-wing" x1="${mx(q.at[0] - dx)}" y1="${mz(z - dz)}" x2="${mx(q.at[0] + dx)}" y2="${mz(z + dz)}"/>`;
    }).join("") : "";
    const markSvg = thumb ? "" : `<g id="vmMark" class="vm-mark" style="display:none"><circle r="9"/><circle r="4"/></g>`;
    // 展覽館只用一部分（製作有 partition）：畫出隔間牆，圖裁到牆為止
    const ar = VENUE.area(venue, prod);
    //   舞台不靠牆（front）：舞台後面是後台，畫一條幕、圖從幕前面開始
    //   球場、田徑場（地板有外形，看台一圈）：幕只畫舞台那麼寬，圖不裁（舞台後面還有看台）
    const ring = !!venue.floor.shape;
    const backstage = ar.z0 > -venue.floor.d / 2 + 0.5;
    const hline = (z, hw = venue.shell.walls.x) => `<line class="vm-partition" x1="${mx(-hw)}" y1="${mz(z)}" x2="${mx(hw)}" y2="${mz(z)}"/>`;
    const wallSvg = (ar.wall != null ? hline(ar.wall) : "") + (backstage ? hline(ar.z0, ring ? prod.stage.w / 2 : undefined) : "");
    let svg = VENUE.mapSvg(venue, { seats, scale: S, lang, label: esc(label), hide: lay.hideBehind ? lay.behind : null, extra: wallSvg + stageSvg + wingSvg + fohSvg + floorGroups + markSvg });
    if (ar.wall != null || (backstage && !ring)) svg = svg.replace(/viewBox="0 0 ([\d.]+) ([\d.]+)"/, (m, w, h) => {
      const y0 = backstage && !ring ? mz(ar.z0 - 2) : 0, y1 = ar.wall != null ? mz(ar.wall + 2) : +h;
      return `viewBox="0 ${y0} ${w} ${+(y1 - y0).toFixed(1)}"`;
    });
    // 舞台後方的區（可能不賣）在圖上淡一點
    for (const b of (VENUE.layout(venue, prod).behind || [])) svg = svg.replace(`class="vm-block" data-block="${b}"`, `class="vm-block is-behind" data-block="${b}"`);
    if (!thumb) return optimizeVenueSvg(svg.replace('role="img"', `role="group" data-scale="${S}"`), { thumb: false });
    const outSvg = optimizeVenueSvg(svg
      .replace(/ role="img" aria-label="[^"]*"/, ' aria-hidden="true" focusable="false"')
      .replace(/<text class="vm-(?:label|stage-label)[^"]*"[^>]*>[^<]*<\/text>/g, "")
      .replace(/ tabindex="0" role="button" aria-label="[^"]*"/g, "")
      .replace('class="venue-map"', 'class="venue-map venue-map-thumb" preserveAspectRatio="xMidYMid meet"'), { thumb: true });
    THUMB_SVG_CACHE.set(thumbKey, outSvg);
    return outSvg;
  }

  return { VENUE_BY_ID, venueTour, venueSetup, VENUE_PAGES, VENUE_LIST_UPDATED, HAS_VENUE_LIST, cachedSeats, venueMapSvg };
}

// ── 3D 場館頁（venue/<id>/）：獨立靜態頁，不載主站腳本；頁面腳本和資料內嵌，3D 另外載 ──
//    版面：全螢幕，整頁就是場館畫面，按鈕、選單浮在上面（不套主站頂欄、頁尾）；介面元件在 scripts/venue-ui.mjs，這裡只準備資料
export function renderVenuePages({
  root, L, T, tpl, up, home, urls,
  SITE, UPDATED, REPORT_FORM,
  SONGS, SONG_BY_ID, LYRICS_BY_ID, lyIndex, mvHashes, liveHashes, BEAT, CLIMAX,
  VENUE, VENUE_COPY, VENUE_PAGES, cachedSeats, venueMapSvg, venueOg, isVenueIndexable,
  VENUE3DV, VENUE_APP_V, SHARE_CARD_V, PENLIGHT_V, VCV,
  venueDataFiles, prodDataFiles, venueSongsFiles,
  esc, penOf, page, setRouteCss, write
}) {
  const callTr = {};
  if (L.code !== "zh") {
    for (const b of LYRICS_BY_ID.values()) {
      for (const l of (b.lyrics || [])) {
        if (l.call && !(l.call in callTr)) {
          const tr = T(l.call);
          if (tr && tr !== l.call) callTr[l.call] = tr;
        }
      }
    }
  }
  const hasCallTr = Object.keys(callTr).length > 0;
  for (const setup of VENUE_PAGES) {
    const { v: venue, tour, prod, demo } = setup;
    const VC = VENUE_COPY[L.code];
    if (!VC) continue;
    const rest = `venue/${venue.id}/`;
    const url = home + rest;
    const venueIndexable = !isVenueIndexable || isVenueIndexable(setup, L.code);
    if (venueIndexable && !urls.includes(rest)) urls.push(rest);
    const vf = (str, ...a) => String(str).replace(/\{(\d)\}/g, (m, i) => a[+i]);
    const vName = venue.name[L.code], vCity = venue.city[L.code];
    // 示意場館的舞台照 Ado 哪一場擺（製作裡的 demoBasis）
    const basis = demo ? ((VENUE.layout(venue, prod).demoBasis || {})[L.code] || tour.copy[L.code].shortName) : "";
    // Ado 以前在這裡開過、目前沒有新場次（製作配置寫 demoPast）：說明文字用過去式（可寫年份，預設 2025）
    const pastVal = VENUE.layout(venue, prod).demoPast;
    const past = demo && !!pastVal;
    const pastYear = typeof pastVal === "number" || typeof pastVal === "string" ? String(pastVal) : "2025";
    // 中文的數字前面補空格：「在 2025 年 Hibana…」（Taipei／Kaohsiung 的 basis 不是數字開頭，不受影響）
    const basisTpl = L.code === "zh" && /^\d/.test(basis) ? " " + basis : basis;
    const title = vf(demo ? VC.demoTitle : VC.title, vName), desc = vf(demo ? (past ? VC.demoDescPast : VC.demoDesc) : VC.desc, vName, vCity, basisTpl, pastYear);
    const tc = tour.copy[L.code];
    const tourRest = `tour/${tour.id}/`;
    const shows = demo ? [] : (tour.shows || []).filter(sh => sh.venue3d === venue.id);

    // 迷你座位圖（跟場館列表的縮圖同一張，見 venueMapSvg）
    const seats = cachedSeats(venue, prod);
    const mapHtml = venueMapSvg(venue, prod, L.code, VC, { seats, label: vf(VC.mapAlt, vName) });

    const fmtShow = sh => L.code === "en" ? `${sh.date.replace(/-/g, ".")} (${sh.day.en}) · START ${sh.start}` : `${sh.date.replace(/-/g, ".")}（${sh.day[L.code]}）START ${sh.start}`;
    const RUNTIME_KEYS = ["ui", "reviewTag", "card", "cardDone", "cardAdo", "cardNote", "walk", "walking", "walkingGate", "countdown", "liveNow", "hintAdo", "delay", "delayVal", "delayNote", "clickNote", "adoSize", "adoSizeVal", "blocked", "blockedVal", "blockedNote", "screenFirst", "lookScreen", "lookCage", "play", "pause", "cues", "songNone", "videoLoading", "videoFail", "muted", "floor", "seatStand", "seatFloor", "notFound", "rowHint", "rowRange", "toCage", "toScreen", "dir", "ahead", "right", "left", "down", "up", "eyeH", "eyeVal", "ticket", "gate", "gateVal", "predicted", "approx", "behind", "floorNote", "noTicket", "copy", "copied", "noGl", "reduced", "hint", "hintOver", "sideAlt"];
    // 演出用的歌（有 MV、有逐句歌詞的），每首帶手燈色、拍點、副歌高潮；歌詞檔（lyrics/<id>.json）選了才載
    //   有場次的場館：鎖在這個巡演的預熱歌單
    //   示意場館（沒排場次）：歌曲練習頁的全部歌，分原創／合作／翻唱，新到舊
    // 手燈色是預測（PEN 開頭 ?）的歌照網站規則當成沒指定（藍色）
    const lenSec = x => { const m = String(x || "").match(/^(\d+):(\d\d)$/); return m ? +m[1] * 60 + +m[2] : 0; };
    const seenSong = new Set();
    const byNewest = (a, b) => String(b.date || "").localeCompare(String(a.date || ""));
    const groupSrc = demo
      ? [
          { name: VC.groupOriginals, list: SONGS.filter(s => !s.cover && !s.collab).sort(byNewest) },
          { name: VC.groupCollabs, list: SONGS.filter(s => !s.cover && s.collab).sort(byNewest) },
          { name: VC.groupCovers, list: SONGS.filter(s => s.cover).sort(byNewest) }
        ]
      : (tour.groups || []).map(g => ({ name: (g.short && (g.short[L.code] || g.short.zh)) || g.id, list: (g.songs || []).map(id => SONG_BY_ID.get(id)) }));
    const songGroups = groupSrc.map(g => ({
      name: g.name,
      songs: g.list.filter(x => x && !seenSong.has(x.id) && lyIndex[x.id] != null && (x.yt || x.nico) && seenSong.add(x.id)).map(x => {
        const np = namePart(x, L.code), b = LYRICS_BY_ID.get(x.id);
        // 現場版：有現場影片和它的逐句歌詞（lyrics-live/）就預設放現場版；live 是這首的主影片本身就是現場
        // start／end：現場影片是整場演唱會的一段時，從哪一秒到哪一秒（逐句歌詞的時間從片段開頭算）
        const lv = x.liveVideo && liveHashes[x.id] ? { yt: x.liveVideo.yt, concert: x.liveVideo.concert || "", v: liveHashes[x.id], start: +x.liveVideo.start > 0 ? +x.liveVideo.start : 0, end: +x.liveVideo.end > 0 ? +x.liveVideo.end : 0 } : null;
        const penInfo = penOf(x);
        return {
          id: x.id, name: np ? `${x.ja}（${np}）` : x.ja, ja: x.ja, sub: np || "", yt: x.yt, ...(x.yt ? {} : { nico: x.nico }), pen: penInfo.cols, ...(penInfo.none ? { penNone: true } : {}), beat: BEAT[x.id] || null, climax: CLIMAX[x.id] ?? null,
          ballad: (x.acts || []).length === 1 && x.acts[0] === "listen", hold: !!x.hold, dur: (b && +b.duration) || lenSec(x.len), v: mvHashes[x.id],
          q: [x.ja, x.zh, x.en, x.ro, x.id, ...(x.alias || [])].filter(Boolean).join("\n").toLowerCase(),
          live: lv, liveMain: !!x.live
        };
      })
    })).filter(g => g.songs.length);
    const songsKey = `${L.code}-${demo ? "demo" : tour.id}`;
    if (!venueSongsFiles[songsKey]) {
      const songsJson = JSON.stringify(songGroups);
      venueSongsFiles[songsKey] = { text: songsJson, v: hash(songsJson) };
    }
    const cfg = {
      brand: L.name, tourName: demo ? `${tc.shortName}・${VC.demoTag}` : tc.shortName, venueName: vName,
      // 座位心得（venues/notes/<id>.json，人工審核後才放）和投稿表單（同 app.js 的回報表單：歌曲欄放「座位心得＋座號」）
      notes: (() => { const f = path.join(root, "venues/notes", `${venue.id}.json`); return fs.existsSync(f) ? JSON.parse(fs.readFileSync(f, "utf8")) : []; })(),
      form: { url: REPORT_FORM, entry: "1258710218" },
      // 有預覽圖的區：複製連結時改用每區分享頁 venue/<場館>/b/<區>/（社群預覽會顯示那區看出去的畫面）
      shareBlocks: [...new Set(seats.map(s => s.block))].filter(b => venueOg(venue.id, b.toLowerCase())),
      venue: venue.id, prod: prod.id, lang: L.code,
      songsUrl: `${up}venue/songs/${songsKey}.json?v=${venueSongsFiles[songsKey].v}`,
      cardAsset: `${up}share-card.js?v=${SHARE_CARD_V}`,
      penlightAsset: `${up}penlight.js${PENLIGHT_V ? `?v=${PENLIGHT_V}` : ""}`,
      lyrics: `${up}lyrics/`, lyricsLive: `${up}lyrics-live/`,
      videoColors: `${up}video-colors/`, ...(VCV ? { videoColorsV: VCV } : {}),
      // 這個場館的場次（開演倒數、開演時間到了自動熄燈）；時間是日本時間
      shows: shows.map(sh => {
        const [, m, d] = sh.date.split("-").map(Number), day = sh.day[L.code];
        const label = L.code === "en" ? `${["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"][m - 1]} ${d} (${day}) ${sh.start} JST` : `${m}/${d}（${day}）${sh.start}`;
        return { date: sh.date, start: sh.start, label };
      }),
      asset: `${up}assets/venue3d.js${VENUE3DV ? `?v=${VENUE3DV}` : ""}`,
      // 示意場館：主螢幕不寫巡演名，改成「示意畫面」和舞台照 Ado 哪一場擺
      screenText: demo ? { title: VC.demoScreen, sub: (VENUE.layout(venue, prod).demoScreenSub || {})[L.code] || vf(VC.demoScreenSub, basis) } : null,
      t: Object.assign(Object.fromEntries(RUNTIME_KEYS.map(k => [k, VC[k]])), hasCallTr ? { callTr } : {})
    };

    // 3 座 2027 正式巡演場館的實戰導覽文字（容量、樓層分區、依 3D 模型實算的視距範圍、遮擋提醒、最近車站與置物櫃、場次）：
    // 放進既有底部面板「更多」展開區（.vf-extra），收合時完全不動 3D 主畫面與 HUD 排版，同時大幅充實場館頁實質資訊
    let venueGuide = "";
    if (!demo) {
      const behindSet = new Set(VENUE.layout(venue, prod).behind || []);
      const cageTgt = VENUE.targets(venue, prod).cage;
      const floorDists = seats.filter(s => s.kind === "floor").map(s => VENUE.view(s, cageTgt).dist);
      const standDists = seats.filter(s => s.kind !== "floor" && !behindSet.has(s.block)).map(s => VENUE.view(s, cageTgt).dist);
      const fMin = floorDists.length ? Math.round(Math.min(...floorDists)) : 0;
      const fMax = floorDists.length ? Math.round(Math.max(...floorDists)) : 0;
      const sMin = standDists.length ? Math.round(Math.min(...standDists)) : 0;
      const sMax = standDists.length ? Math.round(Math.max(...standDists)) : 0;
      const lvList = Object.keys(venue.levels || {});
      const inf = venue.info || {};
      const cap = (inf.capacity && inf.capacity[L.code]) || "";
      const stn = (inf.station && inf.station[L.code]) || "";
      const lck = (inf.lockers && inf.lockers[L.code]) || "";
      const showStr = shows.map(fmtShow).join(L.code === "en" ? " / " : "、");
      const VENUE_TIPS = {
        "ariake-arena": {
          zh: `看台分 ${lvList.join("／")} 三層固定席（${venue.official?.totalFixed?.toLocaleString() || "11,232"} 席）與 2F 可動席（${venue.official?.totalRetractable?.toLocaleString() || "2,928"} 席），整體呈碗狀包圍；3F、4F 階差明顯較不易被前排擋住，地板後方則建議開身高遮擋預覽確認視線。`,
          en: `Seating spans ${lvList.join("/")} fixed tiers (${venue.official?.totalFixed?.toLocaleString() || "11,232"} seats) plus 2F retractable stands (${venue.official?.totalRetractable?.toLocaleString() || "2,928"} seats) in a steep bowl: 3F and 4F have strong vertical sightlines with minimal head obstruction, while back floor seats benefit from checking the viewer height preview.`,
          ja: `スタンドは${lvList.join("・")}の固定席（${venue.official?.totalFixed?.toLocaleString() || "11,232"}席）と2F可動席（${venue.official?.totalRetractable?.toLocaleString() || "2,928"}席）のボウル構造。3F・4Fは段差が大きく視界が開けやすい一方、アリーナ後方は身長・遮蔽シミュレーションでの確認がおすすめです。`
        },
        "asue-arena-osaka": {
          zh: `場館為緊湊橢圓看台，固定席分為 1F（1–9 排）與 2F（10–24 排）共 ${venue.official?.totalFixed?.toLocaleString() || "5,932"} 席，另配地板側可動席 ${venue.official?.totalRetractable?.toLocaleString() || "1,390"} 席；正對舞台的是另一端短邊（E 區一帶）但距離最遠，長邊看台離舞台較近但需側看。`,
          en: `This compact oval arena holds ${venue.official?.totalFixed?.toLocaleString() || "5,932"} fixed seats across 1F (rows 1–9) and 2F (rows 10–24) plus ${venue.official?.totalRetractable?.toLocaleString() || "1,390"} retractable seats. The far short end (around Block E) faces the stage head-on at the longest distance, while the long side stands are closer with an angled view.`,
          ja: `コンパクトな楕円形アリーナで、固定席は1F（1–9列）・2F（10–24列）の計${venue.official?.totalFixed?.toLocaleString() || "5,932"}席、可動席${venue.official?.totalRetractable?.toLocaleString() || "1,390"}席。ステージ正面は反対側の短辺（Eブロック付近）ですが距離が最も遠く、長辺スタンドは近いぶん斜めからの視界になります。`
        },
        "port-messe-nagoya": {
          zh: `本館為 210m × 96m 全平展覽館，沒有永久固定看台，除大面積平面地板席外，兩側與北端設有 17 排階梯式可動席「ブリージア」（共 ${venue.official?.totalRetractable?.toLocaleString() || "5,848"} 席）。因平面地板中後段較容易受前排觀眾遮擋，建議善用身高設定與側螢幕視角確認觀賞高度。`,
          en: `Hall 1 is a 210m × 96m flat exhibition hall with no permanent stands—paired with wide flat floor blocks, 17-row tiered retractable stands ("Breezia", ${venue.official?.totalRetractable?.toLocaleString() || "5,848"} seats) line the sides and back. Mid-to-back flat floor seats face more standing obstruction, so check the height tool and side-screen sightlines.`,
          ja: `210m×96mのフラットな展示館で常設スタンドはなく、広い平面アリーナ席に加えて17段の可動階段席「ブリージア」（計${venue.official?.totalRetractable?.toLocaleString() || "5,848"}席）が配置されます。平面アリーナ中〜後方は前方の人で視界が遮られやすいため、身長設定とサイドスクリーンの見え方を事前に確認するのがおすすめです。`
        }
      }[venue.id];
      const tipText = (VENUE_TIPS && VENUE_TIPS[L.code]) || "";
      if (L.code === "en") {
        venueGuide = [
          `${vName} (${vCity}) hosts ${tc.name} on ${showStr}.`,
          cap ? `Capacity: ${cap}.` : "",
          fMin && sMin ? `Estimated distance from your seat to Ado's cage: floor ${fMin}–${fMax} m, stands ${sMin}–${sMax} m.` : "",
          tipText,
          stn ? `Nearest station: ${stn}.` : "",
          lck ? `Lockers: ${lck}.` : ""
        ].filter(Boolean).join(" ");
      } else if (L.code === "ja") {
        venueGuide = [
          `${vName}（${vCity}）では「${tc.name}」を ${showStr} に開催。`,
          cap ? `収容人数：${cap}。` : "",
          fMin && sMin ? `本モデル試算によるAdoの檻までの距離目安：アリーナ席 約${fMin}〜${fMax}m、スタンド／階段席 約${sMin}〜${sMax}m。` : "",
          tipText,
          stn ? `最寄り駅：${stn}。` : "",
          lck ? `ロッカー：${lck}。` : ""
        ].filter(Boolean).join("");
      } else {
        venueGuide = [
          `${vName}（${vCity}）為「${tc.name}」演出場館，場次時間：${showStr}。`,
          cap ? `總容納人數約 ${cap.replace(/^約\s*/, "")} 人。` : "",
          fMin && sMin ? `依 3D 模型實算至 Ado 籠子距離：地板區約 ${fMin}–${fMax} 公尺、看台區約 ${sMin}–${sMax} 公尺。` : "",
          tipText,
          stn ? `交通：${stn}。` : "",
          lck ? `置物櫃：${lck}。` : ""
        ].filter(Boolean).join("");
      }
    }

    // 頁面本體：scripts/venue-ui.mjs 的元件組起來（每個場館同一套全螢幕版面）
    const fullMain = venueUi.venuePage({
      L, VC, venue, vName, h1: vf(VC.h1, vName), mapHtml, shows, tc, tourRest, fmtShow, reportForm: REPORT_FORM, cfgJson: json(cfg), demo, demoNote: demo ? vf(past ? VC.demoNotePast : VC.demoNote, basisTpl, pastYear) : "", demoShort: demo ? (past ? vf(VC.demoShortPast, pastYear) : VC.demoShort) : "",
      venueGuide,
      roam: ((VENUE.layout(venue, prod) || {}).fx || {}).roam || "",
      venues: VENUE_PAGES.map(x => x.v), venueDemo: VENUE_PAGES.filter(x => x.demo).map(x => x.v.id)
    });

    const venueLd = {
      "@context": "https://schema.org",
      "@graph": [
        {
          "@type": "WebPage", "@id": `${url}#webpage`, "url": url, "name": title, "description": desc, "inLanguage": htmlLang(L),
          "isPartOf": { "@type": "WebSite", "@id": `${home}#website` },
          "about": { "@type": "StadiumOrArena", "name": venue.country === "TW" ? venue.name.zh : venue.name.ja, "alternateName": venue.country === "TW" ? [venue.name.en, venue.name.ja] : [venue.name.en, venue.name.zh], "address": { "@type": "PostalAddress", "addressLocality": venue.city.en, "addressCountry": venue.country || "JP" } },
          "dateModified": venue.updated || UPDATED,
          "breadcrumb": { "@id": `${url}#breadcrumb` }
        },
        {
          "@type": "BreadcrumbList", "@id": `${url}#breadcrumb`,
          "itemListElement": [
            { "@type": "ListItem", "position": 1, "name": L.name, "item": home },
            // 示意場館沒有巡演可連：第二層是場館列表
            demo ? { "@type": "ListItem", "position": 2, "name": VC.listH1, "item": home + "venue/" } : { "@type": "ListItem", "position": 2, "name": tc.shortName, "item": home + tourRest },
            { "@type": "ListItem", "position": 3, "name": VC.nav, "item": url }
          ]
        }
        // 常見問題在場館列表頁（venue/#faq），場館頁不放
      ]
    };
    const ogIdx = venueOg(venue.id, "index");
    // 僅在非減少動態效果且裝置支援 WebGL 時才預載 venue3d.js（~764 KB），並暫存 context 供 venue-page.js 直接沿用
    const conditionalVenue3dPreload = VENUE3DV
      ? `<script>!matchMedia("(prefers-reduced-motion:reduce)").matches&&typeof WebGLRenderingContext!="undefined"&&function(){try{var c=document.createElement("canvas"),a={antialias:!matchMedia("(pointer:coarse)").matches,alpha:!0,powerPreference:"high-performance"},x=c.getContext("webgl2",a)||c.getContext("webgl",a);if(x){window.__ADO_GL_PROBE={canvas:c,context:x};var l=document.createElement("link");l.rel="modulepreload";l.href=${JSON.stringify(cfg.asset)};document.head.appendChild(l)}}catch(e){}}()</script>`
      : "";
    const venueDataFile = venueDataFiles[venue.id];
    const prodDataFile = prodDataFiles[prod.id];
    const venueHeadExtra = [
      conditionalVenue3dPreload,
      venueDataFile ? `<script defer src="${up}venue-data/${venue.id}.js?v=${venueDataFile.v}"></script>` : "",
      prodDataFile ? `<script defer src="${up}venue-data/prod-${prod.id}.js?v=${prodDataFile.v}"></script>` : "",
      `<script defer src="${up}venue-app.js?v=${VENUE_APP_V}"></script>`
    ].filter(Boolean).join("\n");
    let venueHtml = page(tpl, L, T, { rest, base: "../../", title, desc, ld: venueLd, robots: venueIndexable ? undefined : "noindex, follow", og: ogIdx && { img: ogIdx, alt: title }, extra: venueHeadExtra });
    // 場館頁改載獨立瘦身的 venue.css（不載整站 style.css）
    venueHtml = setRouteCss(venueHtml, up, ["venue"], "venue venue.css");
    // 語言連結沿用模板頂欄算好的（每種語言的這一頁）
    const langs = [...venueHtml.matchAll(/data-lang-link="(\w+)"[^>]*? lang="([^"]+)" href="([^"]*)" aria-checked="(true|false)"><span>([^<]*)<\/span>/g)]
      .map(m => `<a href="${m[3]}" lang="${m[2]}" hreflang="${m[2]}"${m[4] === "true" ? ' aria-current="true"' : ""}>${m[5]}</a>`).join("");
    if (!langs) throw new Error("venue: 找不到語言連結");
    venueHtml = mustReplace(venueHtml, /<body>[\s\S]*<\/body>/, () => `<body class="on-venue venue-full">
${fullMain.replace("<!-- vf:langs -->", langs)}
<script>document.documentElement.dataset.theme="dark";var tc=document.querySelector('meta[name="theme-color"]');if(tc)tc.content="#05070d";</script>
</body>`, "venue <body>");
    write(`${L.dir}${rest}index.html`, venueHtml);

    // 每區分享頁（venue/<場館>/b/<區>/）：只有標題、說明、這區的預覽圖，打開就轉到場館頁（帶原本的 ?seat=…，沒帶就坐這區中間）
    //   GitHub Pages 是靜態的，og:image 沒辦法照 ?seat= 換，所以每區一個網址；不進 sitemap、noindex，canonical 指回場館頁
    for (const b of cfg.shareBlocks) {
      const bRest = `${rest}b/${b.toLowerCase()}/`, bUrl = SITE + L.dir + bRest;
      const blk = venue.blocks.find(x => x.id === b);
      const label = blk ? blk.label[L.code] : `${VC.floor} ${b}`;
      const bTitle = vf(VC.blockTitle, label, vName), code = VENUE.seatCode(VENUE.blockSeat(seats, b));
      const img = venueOg(venue.id, b.toLowerCase());
      write(`${L.dir}${bRest}index.html`, `<!DOCTYPE html>
<html lang="${htmlLang(L)}">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>${esc(bTitle)}</title>
<meta name="description" content="${esc(desc)}">
<meta name="robots" content="noindex, follow">
<link rel="canonical" href="${url}">
<meta property="og:type" content="website">
<meta property="og:url" content="${bUrl}">
<meta property="og:site_name" content="${esc(L.name)}">
<meta property="og:locale" content="${L.og}">
<meta property="og:title" content="${esc(bTitle)}">
<meta property="og:description" content="${esc(desc)}">
<meta property="og:image" content="${img}">
<meta property="og:image:alt" content="${esc(bTitle)}">
<meta property="og:image:width" content="1200">
<meta property="og:image:height" content="630">
<meta name="twitter:card" content="summary_large_image">
<meta name="twitter:title" content="${esc(bTitle)}">
<meta name="twitter:description" content="${esc(desc)}">
<meta name="twitter:image" content="${img}">
<script>location.replace("../../" + (location.search || "?seat=${code}") + location.hash);</script>
</head>
<body><p><a href="../../?seat=${code}">${esc(bTitle)}</a></p></body>
</html>
`);
    }
  }
}

// ── 3D 場館列表（venue/）：有兩個以上場館才做；照國家 → 地區分組，一個場館一張卡（平面圖縮圖、場館名、城市、場次）──
//    國家、地區的名稱和順序在 shared/venue-copy.js 的 countries；場館資料寫代碼（country、region）
export function renderVenueListPage({
  L, T, tpl, up, home, urls, tourInlineScript,
  VENUE, VENUE_COPY, VENUE_PAGES, VENUE_LIST_UPDATED, venueMapSvg,
  esc, page, setRouteCss, write
}) {
  const VC = VENUE_COPY[L.code];
  const listed = VENUE_PAGES;
  if (!VC || listed.length <= 1) return;

  const rest = "venue/", url = home + rest;
  if (L.code === "zh") urls.push(rest);
  const vf = (str, ...a) => String(str).replace(/\{(\d)\}/g, (m, i) => a[+i]);
  const showsOf = (v, tour) => tour.shows.filter(sh => sh.venue3d === v.id);
  // 卡片、主視覺的場次那一行：示意場館寫「尚無場次・示意」
  const showLine = ({ v, tour, prod, demo }) => {
    if (demo) return VENUE.layout(v, prod).demoPast ? VC.listDemoPast : VC.listDemo;
    const shows = showsOf(v, tour);
    const dates = shows.map(sh => { const [, m, d] = sh.date.split("-").map(Number); return L.code === "en" ? `${["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"][m - 1]} ${d}` : `${m}/${d}`; });
    return `${vf(VC.listShows, shows.length)}・${dates.join(L.code === "en" ? ", " : "、")}`;
  };
  for (const { v } of listed) {
    const c = VC.countries[v.country];
    if (!c || !c.regions[v.region]) throw new Error(`venue list: ${v.id} 的 country／region（${v.country}／${v.region}）不在 shared/venue-copy.js 的 countries（${L.code}）`);
  }
  // 場館同源資訊（主視覺底部數據條＋下方場館資訊卡共用同一份資料）
  const venueInfoOf = x => {
    const { v, tour, demo } = x;
    const inf = v.info || {};
    const shows = demo ? [] : showsOf(v, tour).slice().sort((a, b) => a.date.localeCompare(b.date));
    const first = shows[0];
    const fmtMd = s => {
      const [, m, d] = s.date.split("-").map(Number);
      return L.code === "en" ? `${m}/${d}` : `${m}/${d}`;
    };
    return {
      id: v.id,
      chip: inf.chip ? inf.chip[L.code] : (v.short ? v.short[L.code] : v.name[L.code]),
      kicker: inf.kicker || String(v.city.en || v.city[L.code]).toUpperCase(),
      name: v.short && v.id === "port-messe-nagoya" ? v.short[L.code] : v.name[L.code],
      lead: VC.heroLead,
      capacity: inf.capacity ? inf.capacity[L.code] : (v.official && v.official.max ? `~${v.official.max.toLocaleString("en-US")}` : "—"),
      station: inf.station ? inf.station[L.code] : v.city[L.code],
      timeLabel: first ? vf(VC.heroTime, fmtMd(first)) : VC.heroTimeNone,
      time: first ? `${first.open || "—"} / ${first.start || "—"} JST` : "—",
      lockers: inf.lockers ? inf.lockers[L.code] : "—"
    };
  };
  // 每座場館的平面圖只產生一次，Hero 與下方場館卡共用同一份 SVG（不重複算座位與幾何）
  const mapSvgCache = new Map();
  const cachedMapSvg = x => {
    if (!mapSvgCache.has(x.v.id)) {
      mapSvgCache.set(x.v.id, venueMapSvg(x.v, x.prod, L.code, VC, { thumb: true }));
    }
    return mapSvgCache.get(x.v.id);
  };
  const card = x => {
    const inf = x.v.info ? venueInfoOf(x) : null;
    const shortName = x.v.short && x.v.short[L.code];
    return `<li><a class="venue-card${x.demo ? " is-demo" : ""}" href="venue/${x.v.id}/">
          <span class="venue-card-map">${cachedMapSvg(x)}</span>
          <span class="venue-card-body">
            <strong class="venue-card-name"${shortName ? ` title="${esc(x.v.name[L.code])}"` : ""}>${esc(shortName || x.v.name[L.code])}</strong>
            <span class="venue-card-meta"><span>${esc(x.v.city[L.code])}</span><span>${esc(showLine(x))}</span></span>
            ${inf ? `<span class="venue-card-facts"><span>${esc(inf.capacity)}</span><span>${esc(inf.station)}</span></span>` : ""}
          </span>
        </a></li>`;
  };
  // 有場次的照第一場日期排，示意場館排最後
  const firstShow = x => (x.demo ? "9999" : showsOf(x.v, x.tour).map(sh => sh.date).sort()[0] || "");
  const groups = Object.entries(VC.countries).map(([code, c]) => ({
    code, name: c.name,
    regions: Object.entries(c.regions).map(([rc, rName]) => ({
      rc, name: rName, items: listed.filter(x => x.v.country === code && x.v.region === rc).sort((a, b) => firstShow(a).localeCompare(firstShow(b)))
    })).filter(r => r.items.length)
  })).filter(g => g.regions.length);

  // 主視覺直接複用現有 3D 場館的平面圖 SVG（cachedMapSvg），只用 CSS 3D 疊層＋陰影層＋舞台光柱做出立體感
  const stageCenterPct = svg => {
    const vb = (svg.match(/viewBox="([\d.\-]+) ([\d.\-]+) ([\d.\-]+) ([\d.\-]+)"/) || []).slice(1).map(Number);
    const st = svg.match(/<rect class="vm-stage"[^>]*x="([\d.\-]+)"[^>]*y="([\d.\-]+)"[^>]*width="([\d.\-]+)"[^>]*height="([\d.\-]+)"/);
    if (vb.length !== 4 || !st) return [50, 26];
    const [vx, vy, vw, vh] = vb;
    const cx = Number(st[1]) + Number(st[3]) / 2;
    const cy = Number(st[2]) + Number(st[4]) / 2;
    const s = Math.min(1 / vw, 1 / vh);
    const ox = (1 - vw * s) / 2, oy = (1 - vh * s) / 2;
    return [+((ox + (cx - vx) * s) * 100).toFixed(1), +((oy + (cy - vy) * s) * 100).toFixed(1)];
  };
  const buildHeroPlane = (x, i) => {
    const svg = cachedMapSvg(x);
    const [sx, sy] = stageCenterPct(svg);
    // 主層保留 .venue-map 供跨頁 view-transition 變形；陰影層抽掉 class 與不需要的 <g> 包裝避免選取衝突並減少重複標籤
    const shadowSvg = svg
      .replace('class="venue-map venue-map-thumb"', 'class="vh-shadow-svg"')
      .replace(/<g[^>]*>/g, "")
      .replace(/<\/g>/g, "");
    const lamps = [0, 1, 2, 3, 4, 5, 6, 7].map(k => `<i style="--li:${k}"></i>`).join("");
    return `<div class="vh-plane${i ? "" : " is-on"}" data-vh="${i}" data-vid="${esc(x.v.id)}">
          <div class="vh-model vh-model-${esc(x.v.id)}">
            <div class="vh-layer vh-rings" style="--lz:-26px" aria-hidden="true"><span></span><span></span><span></span></div>
            <div class="vh-layer vh-extrude" style="--lz:-12px" aria-hidden="true">${shadowSvg}</div>
            <div class="vh-layer vh-map-layer" style="--lz:0px">${svg}</div>
            <div class="vh-cage-beam" style="--cx:${sx}%;--cy:${sy}%" aria-hidden="true"></div>
            <div class="vh-layer vh-truss" style="--lz:62px" aria-hidden="true">${lamps}</div>
          </div>
        </div>`;
  };

  // 全幅 3D 主視覺只放本次巡演的 3 個主要場館（其餘示意場館在下方分組清單）
  const heroVenues = listed.filter(x => !x.demo).sort((a, b) => firstShow(a).localeCompare(firstShow(b)));
  const heroInfos = heroVenues.map(venueInfoOf);
  const firstInfo = heroInfos[0];
  const heroModels = heroVenues.map(buildHeroPlane).join("");
  const heroDataJson = JSON.stringify(heroInfos).replace(/</g, "\\u003c");
  const heroCountStr = `01 / ${String(heroInfos.length).padStart(2, "0")}`;

  const pageH1Text = VC.listTitle.split(/[｜|]/)[0].trim() || VC.listH1;
  const listMain = `<main class="col venue-main venue-list-main" id="main">
      <section class="stage-hero venue-hero" aria-labelledby="venuePageH">
        <h1 class="sr-only" id="venuePageH">${esc(pageH1Text)}</h1>
        <div class="stage-band venue-band is-intro" id="venueStage" data-venue="${esc(firstInfo.id)}">
          <div class="vh-atmos" aria-hidden="true">
            <div class="vh-grid"></div>
            <div class="vh-beams">
              <span class="vh-beam" style="--bx:22%;--ba:-18deg;--bw:260px;--bi:0"></span>
              <span class="vh-beam" style="--bx:36%;--ba:-9deg;--bw:290px;--bi:1"></span>
              <span class="vh-beam" style="--bx:50%;--ba:0deg;--bw:340px;--bi:2"></span>
              <span class="vh-beam" style="--bx:64%;--ba:9deg;--bw:290px;--bi:3"></span>
              <span class="vh-beam" style="--bx:78%;--ba:18deg;--bw:260px;--bi:4"></span>
            </div>
            <div class="vh-pool"></div>
            <div class="vh-motes"><i></i><i></i><i></i><i></i><i></i><i></i><i></i><i></i></div>
          </div>

          <div class="vh-viewport" id="vhViewport" tabindex="0" role="region" aria-label="${esc(VC.heroCanvasLabel)}">
            <div class="vh-scene" aria-hidden="true">
              <div class="vh-camera" id="vhCamera">
                <div class="vh-models">${heroModels}</div>
              </div>
            </div>
          </div>

          <p class="vh-tag" aria-hidden="true"><span class="vh-dot"></span><span>${esc(VC.heroTag)}</span></p>

          <div class="vh-copy">
            <p class="vh-kicker" id="vhKicker">${esc(firstInfo.kicker)}</p>
            <h2 class="vh-title" id="venueListH">${esc(firstInfo.name)}</h2>
            <p class="vh-lead" id="vhLead">${esc(firstInfo.lead)}</p>
            <a class="vh-cta" id="vhCta" href="venue/${esc(firstInfo.id)}/">${esc(VC.heroCta)}</a>
          </div>

          <div class="vh-br">
            <p class="vh-drag" aria-hidden="true"><span>${esc(VC.heroDrag)}</span><span class="vh-drag-arr">← →</span></p>
            <div class="vh-pager" role="group" aria-label="${esc(VC.ui.switchVenue)}">
              <button type="button" class="vh-arrow" id="vhPrev" aria-label="${esc(VC.heroPrev)}"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M15 6l-6 6 6 6"/></svg></button>
              <span class="vh-count" id="vhCount" aria-live="polite">${heroCountStr}</span>
              <button type="button" class="vh-arrow" id="vhNext" aria-label="${esc(VC.heroNext)}"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M9 6l6 6-6 6"/></svg></button>
            </div>
          </div>

          <dl class="vh-stats" id="vhStats">
            <div class="vh-stat"><dt>${esc(VC.heroCap)}</dt><dd id="vhCap">${esc(firstInfo.capacity)}</dd></div>
            <div class="vh-stat"><dt>${esc(VC.heroStation)}</dt><dd id="vhStation">${esc(firstInfo.station)}</dd></div>
            <div class="vh-stat"><dt id="vhTimeLbl">${esc(firstInfo.timeLabel)}</dt><dd id="vhTime">${esc(firstInfo.time)}</dd></div>
            <div class="vh-stat"><dt>${esc(VC.heroLockers)}</dt><dd id="vhLockers">${esc(firstInfo.lockers)}</dd></div>
          </dl>

          <script type="application/json" id="vhData">${heroDataJson}</script>
        </div>
      </section>
      ${groups.map(g => `<section class="venue-country" aria-labelledby="vc-${g.code}">
        <h2 class="venue-country-h" id="vc-${g.code}">${esc(g.name)}</h2>
        <div class="venue-regions">${g.regions.map(r => `<section class="venue-region" aria-labelledby="vr-${g.code}-${r.rc}">
          <h3 class="venue-region-h" id="vr-${g.code}-${r.rc}">${esc(r.name)}</h3>
          <ul class="venue-cards">${r.items.map(card).join("")}</ul>
        </section>`).join("")}</div>
      </section>`).join("")}
    </main>`;

  const listLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "CollectionPage", "@id": `${url}#webpage`, "url": url, "name": VC.listTitle, "description": VC.listDesc, "inLanguage": htmlLang(L), "isPartOf": { "@type": "WebSite", "@id": `${home}#website` }, "dateModified": VENUE_LIST_UPDATED,
        "mainEntity": { "@type": "ItemList", "itemListElement": listed.map(({ v }, i) => ({ "@type": "ListItem", "position": i + 1, "name": v.name[L.code], "url": `${home}venue/${v.id}/` })) }
      },
      { "@type": "BreadcrumbList", "itemListElement": [{ "@type": "ListItem", "position": 1, "name": L.name, "item": home }, { "@type": "ListItem", "position": 2, "name": VC.listH1, "item": url }] }
    ]
  };
  let listHtml = page(tpl, L, T, { rest, base: "../", title: VC.listTitle, desc: VC.listDesc, ld: listLd });
  listHtml = setRouteCss(listHtml, up, ["core", "venue-list"], "venue list route css");
  listHtml = mustReplace(listHtml, "<body>", '<body class="on-tour on-venue">', "venue list <body>");
  listHtml = mustReplace(listHtml, /(?:<canvas id="fx"|<div class="cueframe")[\s\S]*?<div class="shell">/, '<div class="shell">', "venue list strip canvases");
  listHtml = mustReplace(listHtml, /<main class="col" id="main">[\s\S]*?<\/main>/, () => listMain, "venue list <main>");
  listHtml = listHtml.replace(/<button type="button" id="(?:logBtn|feedbackBtn|pwaInstallBtn)"[^>]*>[^<]*<\/button>\s*/g, "");
  listHtml = mustReplace(listHtml, /<div class="toast" id="toast"[\s\S]*?<\/body>/, () => `${tourInlineScript}\n</body>`, "venue list strip dialogs & app scripts");
  write(`${L.dir}${rest}index.html`, listHtml);
}
