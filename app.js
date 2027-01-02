(() => {
  "use strict";
  const SHARED = window.ADO_SHARED || {};
  const SETLIST = window.ADO_SETLIST || {};
  const SHELL = window.ADO_SHELL || {};
  const PLAYER = window.ADO_PLAYER || {};

  // ── 語言：<html data-lang> 由建置寫入（zh／en／ja）；文字以中文原文當 key 查 i18n.js 的字典，查不到就顯示中文
  // ROOT：英文、日文版在 /en/、/jp/ 底下，歌詞檔、更新日誌這些共用檔案要往上一層找
  const LANG = document.documentElement.dataset.lang || "zh";
  const ROOT = document.documentElement.dataset.root || "";
  // 這是哪一種頁：home＝首頁（落地頁，沒有歌單）、songs＝歌曲練習頁（songs/，沒有主視覺）；歌曲頁是空的，兩種區塊都有
  // 歌單從首頁搬到 songs/ 以後，舊的 #songs、#list=…、#…?f=… 連結轉過去，# 後面原封不動帶著；
  // 歌曲獨立頁（只載入 core.css + song.css）收到 #songs 或不帶 ?play=1 的 #list=… 時也直接轉去 songs/，避免把 #home 打開
  const PAGE_KIND = document.documentElement.dataset.page || "";
  const PAGE_SONG = document.documentElement.dataset.song || "", PAGE_TITLE = document.title;
  const hasPlayQuery = h => {
    const qIdx = h.indexOf("?");
    return qIdx >= 0 && new URLSearchParams(h.slice(qIdx + 1)).get("play") === "1";
  };
  const songsPageHash = h => {
    if (PAGE_KIND === "home") return /^#(songs$|list=)/.test(h) || /^#[^?]*\?(.*&)?f=/.test(h);
    if (PAGE_SONG) return !hasPlayQuery(h) && (/^#(songs$|list=)/.test(h) || /^#[^?]*\?(.*&)?f=/.test(h));
    return false;
  };
  const toSongsPage = h => location.replace(new URL("songs/" + (h === "#songs" ? "" : h), document.baseURI));
  // 只換 # 的網址：songs/ 和歌曲頁有 <base href="../">，直接寫 "#x" 會被解析成首頁的網址，要接在這一頁的路徑後面
  const hereHash = h => location.pathname + location.search + h;
  if (songsPageHash(location.hash)) { toSongsPage(location.hash); return; }
  const DICT = (window.ADO_I18N || {})[LANG] || {};
  const EN_SING_RE = /\b1 (songs|times|cues|matches|results|shows|cued lines)\b/g;
  const EN_SING_MAP = { songs: "song", times: "time", cues: "cue", matches: "match", results: "result", shows: "show", "cued lines": "cued line" };
  const T = (src, ...args) => {
    let out = (DICT[src] ?? src).replace(/\{(\d+)\}/g, (_, i) => args[i]);
    if (LANG === "en" && args.length) {
      out = out.replace(EN_SING_RE, (_, w) => `1 ${EN_SING_MAP[w]}`).replace(/\b1 more cues appear\b/g, "1 more cue appears");
    }
    return out;
  };
  // 英文版歌詞下面那行放羅馬拼音，日文版不放，中文版放中譯
  const subLine = item => (LANG === "en" ? item.ro || "" : LANG === "ja" ? "" : item.tr || "");
  // 反拍：喊聲標籤裡有「反拍」（或翻譯後的同一個詞）就用反拍的提示樣式
  const isOffbeat = txt => (SHARED.isOffbeat ? SHARED.isOffbeat(txt, T) : (!!txt && (txt.includes("反拍") || txt.includes(T("反拍")))));
  const isNote = SHARED.isNote || (txt => /^（[^）]+）$/.test(String(txt || "").trim()));

  // ── 動作 ──
  const ACT_MAP = SHARED.ACT_MAP || {
    sing:    { name: "大合唱",   icon: "i-sing",    how: "跟著一起唱" },
    clap:    { name: "拍手",     icon: "i-clap",    how: "跟著節拍拍手" },
    wave:    { name: "舉手揮動", icon: "i-wave",    how: "舉手前後揮" },
    sway:    { name: "輕搖手燈", icon: "i-sway",    how: "胸前輕輕左右搖" },
    jump:    { name: "跳躍",     icon: "i-jump",    how: "跟著節奏跳" },
    call:    { name: "喊聲",     icon: "i-call",    how: "跟著喊短句" },
    gesture: { name: "手勢",     icon: "i-gesture", how: "跟 Ado 做同樣的動作" },
    listen:  { name: "安靜聽",   icon: "i-listen",  how: "留給 Ado 唱" }
  };
  const ACT = Object.fromEntries(Object.entries(ACT_MAP).map(([k, v]) => [k, { name: T(v.name), icon: v.icon, how: T(v.how) }]));

  const { SONGS, UT, PEN, BEAT, CLIMAX, SERIES = [], PRACTICE = {} } = window.ADO_SONGS;
  // hold：應援和螢光棒顏色還沒有可靠來源（例如剛出的新歌），資料先留著、畫面不顯示，確認後拿掉 hold；sug 的建議也一樣先不顯示；沒有 tips 又不是 free 的歌也先視為 hold
  SONGS.forEach(s => { if (s.sug || (!s.free && (!s.tips || !s.tips.length))) s.hold = true; if (s.hold) { s.acts = []; s.tips = []; } });
  SONGS.forEach(s => { s.ut = UT[s.id] ? `https://www.uta-net.com/song/${UT[s.id]}/` : `https://www.uta-net.com/artist/29298/`; s.acts = s.acts || []; s.tips = (s.tips || []).map(t => T(t)); s.dur = s.len ? s.len.split(":").reduce((a, b) => a * 60 + +b, 0) : 0; });
  // 推出順序：MV 在 YouTube 公開的日期（日本時間）；編號照這個順序
  SONGS.sort((a, b) => a.date.localeCompare(b.date)).forEach((s, i) => s.no = i + 1);
  const VALID_SONG_IDS = new Set(SONGS.map(s => s.id));
  // 歌詞：正式網站由 scripts/build.mjs 拆成每首一個檔（lyrics/<id>.json），<html data-lyrics> 是版本；
  // 歌曲獨立頁帶有 data-song-ly-v 時直接 1-RTT 抓該首歌詞，不必等 hashes.json；首頁不主動抓 index.json／hashes.json，用到歌單或切歌才載。
  // 直接開原始檔時沒有拆，改讀整份 song-lyrics.js
  // 應援數量：歌詞裡有動作的行數（「安靜聽」不算）；index.json 裡沒有的歌就是沒有逐行歌詞
  const LYV = document.documentElement.dataset.lyrics, LY = {}, lyWait = {}, LY_LIVE = {}, lyLiveWait = {}, lyLiveLoaded = new Set();
  let lyReady = false, hashesFound = false, lyRenderedKey = "";
  let lyHashes = { mv: {}, live: {}, karaoke: {} };
  let hashesPromise = null, lyPromise = null;
  const loadScript = src => new Promise(res => {
    const el = document.createElement("script");
    el.src = src;
    el.onload = el.onerror = res;
    document.head.appendChild(el);
  });
  const getJSON = url => fetch(url).then(r => (r.ok ? r.json() : null)).catch(() => null);
  function ensureHashesLoaded() {
    if (hashesPromise) return hashesPromise;
    hashesPromise = LYV
      ? getJSON(`${ROOT}lyrics/hashes.json?v=${LYV}`).then(h => {
          if (h && typeof h === "object" && !Array.isArray(h)) {
            hashesFound = true;
            lyHashes = {
              mv: (h.mv && typeof h.mv === "object") ? h.mv : {},
              live: (h.live && typeof h.live === "object") ? h.live : {},
              karaoke: (h.karaoke && typeof h.karaoke === "object") ? h.karaoke : {}
            };
          }
          return lyHashes;
        })
      : Promise.resolve(lyHashes);
    return hashesPromise;
  }
  function ensureLyLoaded() {
    if (lyPromise) return lyPromise;
    lyPromise = (LYV
      ? Promise.all([getJSON(`${ROOT}lyrics/index.json?v=${LYV}`), ensureHashesLoaded()]).then(([idx]) => idx)
      : Promise.all([
          loadScript(ROOT + "song-lyrics.js"),
          loadScript(ROOT + "song-lyrics-live.js")
        ]).then(() => {
          const idx = {};
          (window.SONG_LYRICS || []).forEach(b => { LY[b.id] = b; if (b.lyrics && b.lyrics.length) idx[b.id] = b.lyrics.filter(l => (l.acts || []).some(a => a !== "listen")).length; });
          (window.SONG_LYRICS_LIVE || []).forEach(b => {
            const baseId = b.baseId || b.id.replace(/-live$/, "");
            LY_LIVE[baseId] = b;
            lyLiveLoaded.add(baseId);
          });
          return idx;
        })
    ).then(idx => {
      lyReady = true;
      SONGS.forEach(s => { s.lines = !!idx && s.id in idx; s.cheer = s.lines && !s.hold ? idx[s.id] : 0; });
      if (typeof homeReady !== "undefined" && homeReady) renderList();
      if (S && !songV.hidden) {
        paintNav(S);
        const curSrc = currentVideoSource(S);
        if (lyRenderedKey !== `${S.id}:${curSrc}`) fillSong();
      }
    });
    return lyPromise;
  }
  // 這首的歌詞載好了沒（拆檔時打開才載）；有直抓單曲 JSON 時不必等 lyReady 就直接可用
  const lyHave = (s, source = (typeof currentVideoSource === "function" ? currentVideoSource(s) : "mv")) => {
    if (!LYV) return lyReady;
    if (source === "live" && s.liveVideo) return lyLiveLoaded.has(s.id) || (lyReady && !s.lines);
    if (LY[s.id]) return true;
    if (!lyReady) return false;
    return !s.lines;
  };
  const fetchLy = id => {
    if (LY[id]) return Promise.resolve(true);
    if (!lyWait[id]) {
      const directV = id === PAGE_SONG && document.documentElement.dataset.songLyV;
      const req = directV
        ? getJSON(`${ROOT}lyrics/${id}.json?v=${directV}`)
        : ensureHashesLoaded().then(() => {
            const v = (lyHashes.mv && lyHashes.mv[id]) || LYV;
            return getJSON(`${ROOT}lyrics/${id}.json?v=${v}`);
          });
      lyWait[id] = req.then(b => {
        if (b) { LY[id] = b; return true; }
        delete lyWait[id];
        return false;
      }, () => {
        delete lyWait[id];
        return false;
      });
    }
    return lyWait[id];
  };
  const fetchLyLive = id => {
    if (lyLiveLoaded.has(id)) return Promise.resolve(true);
    if (!lyLiveWait[id]) {
      lyLiveWait[id] = ensureHashesLoaded().then(() => {
        const v = (lyHashes.live && lyHashes.live[id]) || LYV;
        return fetch(`${ROOT}lyrics-live/${id}.json?v=${v}`);
      }).then(async r => {
        if (r.ok) {
          const b = await r.json();
          if (b) LY_LIVE[id] = b;
          lyLiveLoaded.add(id);
          return true;
        }
        if (r.status === 404) {
          lyLiveLoaded.add(id);
          return true;
        }
        delete lyLiveWait[id];
        return false;
      }).catch(() => {
        delete lyLiveWait[id];
        return false;
      });
    }
    return lyLiveWait[id];
  };
  function loadLyrics(s, source = (typeof currentVideoSource === "function" ? currentVideoSource(s) : "mv")) {
    if (!LYV) return ensureLyLoaded().then(() => true);
    if (lyHave(s, source)) return Promise.resolve(true);
    if (source === "live" && s.liveVideo) {
      return fetchLyLive(s.id).then(ok => (ok && !LY_LIVE[s.id] && !LY[s.id] ? fetchLy(s.id) : ok));
    }
    return fetchLy(s.id);
  }
  const firstSong = (location.hash.slice(1) || PAGE_SONG || "").split(/[?@]/)[0];
  const firstSongObj = SONGS.find(s => s.id === firstSong);
  if (LYV && firstSongObj) {
    fetchLy(firstSong);
    if (firstSongObj.liveVideo) fetchLyLive(firstSong);
  }
  if (PAGE_KIND !== "home" || firstSongObj) {
    ensureLyLoaded();
  }
  const BY = Object.fromEntries(SONGS.map(s => [s.id, s]));
  const PENC_RAW = SHARED.PENC || { 青: ["藍", "#5d9dfe"], 水: ["水藍", "#5fd4ff"], 白: ["白", "#f2efe8"], 赤: ["紅", "#ff4a5a"], 桃: ["粉紅", "#ff7ab8"], 紫: ["紫", "#a374ff"], 橙: ["橘", "#ff9a3c"], 黄: ["黃", "#ffd84a"], 緑: ["綠", "#4ee08a"] };
  const PENC = Object.fromEntries(Object.entries(PENC_RAW).map(([k, [n, col]]) => [k, [T(n), col]]));
  const RAINBOW = SHARED.RAINBOW || [..."赤橙黄緑水青紫"];
  const PEN_ORDER = SHARED.PEN_ORDER || ["青", "水", "白", "赤", "桃", "紫", "橙", "黄", "緑", "彩"];
  const penName = k => (SHARED.penName ? SHARED.penName(k, T) : (k === "彩" ? T("彩色") : PENC[k][0]));
  function penOf(s) {
    if (SHARED.penOf) return SHARED.penOf(s, PEN, T);
    const pen = !s.hold && PEN[s.id] && PEN[s.id][0] !== "?" && PEN[s.id], keys = [...(pen || "青")];
    return { keys, none: !pen, cols: keys.flatMap(k => (k === "彩" ? RAINBOW : [k]).map(c => PENC[c][1])) };
  }

  const fmt = SHARED.fmt || (s => `${Math.floor(s / 60)}:${String(Math.floor(s % 60)).padStart(2, "0")}`);
  const esc = SHARED.esc || (s => String(s).replace(/[&<>"']/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c])));
  const icon = a => `<svg class="a-${a}" role="img" aria-label="${esc(ACT[a].name)}"><use href="#${ACT[a].icon}"/></svg>`;
  // 一行的主色：第一個不是「安靜聽」的動作
  const mainAct = SHARED.mainAct || (acts => acts.find(a => a !== "listen") || (acts.length ? "listen" : ""));
  // 歌詞行的底色：有要唱的字時整行不染色，只染那幾個字；其他行用第一個不是「唱」的動作
  const lineAct = SHARED.lineAct || (l => l.sing.length ? "sing" : mainAct(l.acts.filter(a => a !== "sing")) || mainAct(l.acts));
  // 提醒文字：有標籤用標籤，有要唱的字就寫出來
  const cueLabel = l => l.call || (l.sing.length ? T("唱「{0}」", l.sing.join(T("」「"))) : l.acts.map(a => ACT[a].name).join(T("、")));
  const store = SHELL.store || { get: k => { try { return localStorage.getItem(k); } catch (e) { return null; } }, set: (k, v) => { try { v == null ? localStorage.removeItem(k) : localStorage.setItem(k, v); } catch (e) {} } };
  const session = SHELL.session || { get: k => { try { return sessionStorage.getItem(k); } catch (e) { return null; } }, set: (k, v) => { try { v == null ? sessionStorage.removeItem(k) : sessionStorage.setItem(k, v); } catch (e) {} } };
  const reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;
  // 一拍幾秒：有拍點用拍點；現場版沒有對齊的第一拍時仍用這首的 BPM；都沒有就當每秒 2 拍
  const beatLen = (t, b = beatAt(t)) => b ? b.P : (S && BEAT[S.id] && BEAT[S.id][0] > 0 ? 60 / BEAT[S.id][0] : .5);
  // 間奏倒數：幾秒以內算短過門（節拍燈），以上算長間奏（進度條）
  const GAP_SHORT = 6;
  // 間奏後那句的主要動作（反拍算拍手、有要唱的字算唱）
  const gapActOf = l => (isOffbeat(l.call) ? "clap" : l.sing.length ? "sing" : mainAct(l.acts));
  // 重播一次 CSS 進場動畫：拿掉 class、強迫重排、再加回去；播完就收掉，下次重畫不會又播
  const replay = (el, cls, ms = 500) => { if (!el || reduce) return; el.classList.remove(cls); void el.offsetWidth; el.classList.add(cls); clearTimeout(el._replay); el._replay = setTimeout(() => el.classList.remove(cls), ms); };
  // 換頁、換主題、切上下首時做 View Transition；點清單卡片時順帶把縮圖無縫變形進影片框
  let activeVt = null, pendingSongDir = "", pendingMorphEl = null;
  const transition = (fn, cls) => {
    if (reduce || !document.startViewTransition) { pendingMorphEl = null; return fn(); }
    const morphFrom = pendingMorphEl;
    pendingMorphEl = null;
    if (morphFrom && morphFrom.isConnected) {
      const r = morphFrom.getBoundingClientRect();
      if (r.width > 0 && r.height > 0 && r.bottom > 0 && r.top < innerHeight) morphFrom.style.viewTransitionName = "song-hero";
    }
    if (cls) document.documentElement.classList.add(cls);
    const scr = document.getElementById("screen");
    const vt = document.startViewTransition(() => {
      if (morphFrom) morphFrom.style.viewTransitionName = "";
      fn();
      if (morphFrom && scr && !songV.hidden) scr.style.viewTransitionName = "song-hero";
    });
    activeVt = vt;
    // 連續快速切歌時舊的 ViewTransition 會被新轉場中斷並 reject .ready / .updateCallbackDone，需一併吸收避免 unhandledrejection
    vt.ready?.catch(() => {});
    vt.updateCallbackDone?.catch(() => {});
    vt.finished?.catch(() => {}).finally(() => {
      if (scr && scr.style.viewTransitionName === "song-hero") scr.style.viewTransitionName = "";
      if (cls && activeVt === vt) document.documentElement.classList.remove(cls);
    });
  };
  const toast = (() => {
    const el = document.getElementById("toast");
    let t = 0;
    return (msg, opts) => {
      if (opts && opts.cameo) {
        el.classList.add("has-cameo");
        el.innerHTML = `${SHARED.alertArt.cameo(opts.cameo)}<span>${esc(msg)}</span>`;
      } else {
        el.classList.remove("has-cameo");
        el.textContent = msg;
      }
      /* 「加到主畫面」提示也在畫面上時，疊在它上面 */
      const pwa = document.getElementById("pwaToast");
      el.style.bottom = pwa && !pwa.hidden && pwa.classList.contains("show") ? `${Math.round(innerHeight - pwa.getBoundingClientRect().top + 10)}px` : "";
      el.classList.add("show");
      clearTimeout(t);
      t = setTimeout(() => el.classList.remove("show"), Math.min(7000, 2600 + String(msg).length * (LANG === "zh" || LANG === "ja" ? 80 : 30)));
    };
  })();

  // ── 首頁 ──
  const homeEl = document.getElementById("home");
  const homeV = homeEl, songV = document.getElementById("song");
  const list = document.getElementById("songList"), q = document.getElementById("q"), barSearchBtn = document.getElementById("barSearchBtn"), countEl = document.getElementById("songCount");
  const listQ = document.getElementById("listQ"), listSearch = document.getElementById("listSearch"), listQClear = document.getElementById("listQClear"), listSearchHint = document.getElementById("listSearchHint");
  const heroSearchWrap = document.getElementById("heroSearchWrap"), qClear = document.getElementById("qClear"), heroSuggest = document.getElementById("heroSuggest"), heroSuggestList = document.getElementById("heroSuggestList"), heroSuggestFoot = document.getElementById("heroSuggestFoot");
  const emptyEl = document.getElementById("songEmpty");
  const sortBtn = document.getElementById("sortBtn"), sortLabel = document.getElementById("sortLabel");
  // 音樂牆一次全部列出（不分批），清單長度固定，從別頁按上一頁回來瀏覽器捲得回原位
  let filter = "original", sort = store.get("list-sort") === "cheer" ? "cheer" : "date";
  // 目前排序下的歌曲順序；切換上一首、下一首也照這個
  const ordered = () => sort === "cheer" ? [...SONGS].sort((a, b) => b.cheer - a.cheer || a.no - b.no) : SONGS;
  // 縮圖網址：YouTube 改用 WebP（mq 320×180／hq 480×360，體積省約 30–50%）；只在 niconico 的歌用 niconico 的 .M／.L
  const thumbSrc = (s, big) => s.yt ? `https://i.ytimg.com/vi_webp/${s.yt}/${big ? "hq" : "mq"}default.webp` : s.nico && s.nicoThumb ? `${s.nicoThumb}.${big ? "L" : "M"}` : "";
  const thumb = (s, w, h, lazy) => thumbSrc(s)
    ? `<img class="thumb" src="${thumbSrc(s)}" alt="" width="${w}" height="${h}" decoding="async"${lazy ? ' loading="lazy"' : ""}>`
    : `<span class="thumb thumb-ph" aria-hidden="true" data-ch="${esc([...s.ja][0] || "")}"><span>${esc(s.upcoming ? T("預留曲目") : T("尚無 MV"))}</span></span>`;
  // 歌名下面那行：中文名（和日文一樣時用英文名）、是不是翻唱
  // 歌名下面那行：中文版放官方中文名，英文版放英文名（若與日文相同則用羅馬拼音），日文版不放；翻唱／合作曲加註
  const otherName = s => (LANG === "ja" ? "" : LANG === "en" ? (s.en && s.en !== s.ja ? s.en : (s.ro && s.ro !== s.ja ? s.ro : "")) : (s.zh !== s.ja ? s.zh : (s.en && s.en !== s.ja ? s.en : "")));
  const subOf = s => [otherName(s), s.cover ? T("翻唱") : (s.collab ? T("合作") : ""), s.upcoming ? T("即將發行") : ""].filter(Boolean).join("・");
  const actIcons = s => s.acts.filter(a => a !== "listen").map(icon).join("");

  const hasLiveVideo = s => Boolean(s.liveVideo || (s.live && s.yt));
  const hasLiveAudio = s => Boolean((s.lives && s.lives.length > 0) && !s.liveVideo && !s.live);
  const hasLive = s => Boolean((s.lives && s.lives.length > 0) || s.liveVideo || s.live);

  const FREQ_TIERS = [1, 2, 3];
  const FREQ_BY_TIER = Object.fromEntries(FREQ_TIERS.map(t => [t, (PRACTICE[t] || []).filter(id => BY[id])]));
  const FREQ_ALL = FREQ_TIERS.flatMap(t => FREQ_BY_TIER[t]);
  const FREQ_ORDER = new Map(FREQ_ALL.map((id, i) => [id, i]));
  const FREQ_TIER = new Map(FREQ_TIERS.flatMap(t => FREQ_BY_TIER[t].map(id => [id, t])));
  const TIER_LABEL = SHARED.TIER_LABEL || { 1: "必練", 2: "跟唱・聆聽", 3: "看巡演" };

  // ── 待練清單 & 熟練度（js/setlist.js） ──
  const parseListHash = (h, valid = VALID_SONG_IDS) => {
    if (SETLIST.parseListHash) return SETLIST.parseListHash(h, valid);
    const m = String(h || "").match(/^#?list=([^@?#]+)/);
    if (!m) return null;
    const out = [], seen = new Set();
    m[1].split(",").forEach(raw => {
      const id = raw.trim();
      if (!id || seen.has(id) || (valid && !valid.has(id))) return;
      seen.add(id); out.push(id);
    });
    return out;
  };
  const formatListHash = ids => (SETLIST.formatListHash ? SETLIST.formatListHash(ids) : "#list=" + ids.join(","));
  const loadSetlist = (st = store, valid = VALID_SONG_IDS) => {
    if (SETLIST.loadSetlist) return SETLIST.loadSetlist(st, valid);
    try {
      const arr = JSON.parse(st.get("practice-setlist") || "[]");
      if (!Array.isArray(arr)) return [];
      const out = [], seen = new Set();
      arr.forEach(id => { if (typeof id === "string" && !seen.has(id) && (!valid || valid.has(id))) { seen.add(id); out.push(id); } });
      return out;
    } catch (e) { return []; }
  };
  const saveSetlist = (st, ids) => {
    if (SETLIST.saveSetlist) return SETLIST.saveSetlist(st, ids);
    st.set("practice-setlist", JSON.stringify(ids));
  };
  const toggleSetlistId = (ids, id) => {
    if (SETLIST.toggleSetlistId) return SETLIST.toggleSetlistId(ids, id);
    const has = ids.includes(id);
    return { ids: has ? ids.filter(x => x !== id) : [...ids, id], added: !has };
  };
  // 練習次數：{ 歌曲 id: 次數 }，記在這台裝置（算法見下面的 countPractice）
  const PRACTICE_KEY = "practice-count";
  const loadPractice = (st = store) => {
    try {
      const o = JSON.parse(st.get(PRACTICE_KEY) || "{}");
      if (!o || typeof o !== "object" || Array.isArray(o)) return {};
      const out = {};
      Object.entries(o).forEach(([id, n]) => { if (BY[id] && Number.isInteger(n) && n > 0) out[id] = n; });
      return out;
    } catch (e) { return {}; }
  };
  // 全站微互動（js/micro.js）：滑動指示、原地完成、數字彈跳、區塊浮現；沒載到就全部略過
  const MICRO = window.ADO_MICRO || null;
  const microPop = (el, k) => { if (MICRO && el) MICRO.pop(el, k); };
  let smoothCtrl = null;
  if (MICRO) {
    // 頂欄導覽：底線跟著滑鼠走；歌詞字體大小：實心膠囊滑過去
    document.querySelectorAll(".bar-nav").forEach(box => MICRO.seg(box, { item: ".bar-nav-link", mode: "line", follow: true }));
    if (MICRO.waves) MICRO.waves(".site-foot");
    document.querySelectorAll(".sheet-seg").forEach(box => MICRO.seg(box, { item: "button", mode: "pill" }));
    // 電腦上的平滑捲動；練歌頁（歌詞會自己跟著捲）不接管，# 路由也交給主站自己處理
    if (MICRO.smooth) smoothCtrl = MICRO.smooth({ skip: () => document.body.classList.contains("on-song"), anchors: false });
  }
  // 分享圖卡（js/share-card.js）：按「存成圖片」才動態載入；圖上的網址、日期、每首歌的手燈色
  const CARD_SITE = "ado.kuti.cc";
  let shareCardPromise = null;
  function ensureShareCard() {
    if (window.ADO_CARD) return Promise.resolve(window.ADO_CARD);
    if (shareCardPromise) return shareCardPromise;
    const src = document.documentElement.dataset.shareCard || `${ROOT}js/share-card.js`;
    shareCardPromise = loadScript(src).then(() => {
      if (!window.ADO_CARD) shareCardPromise = null;
      return window.ADO_CARD || null;
    });
    return shareCardPromise;
  }
  const cardColors = s => { const p = penOf(s); return p.none ? [] : p.keys.map(k => (k === "彩" ? "rainbow" : PENC[k] ? PENC[k][1] : null)).filter(Boolean); };
  const cardDate = () => new Date().toLocaleDateString(LANG === "ja" ? "ja-JP" : LANG === "en" ? "en-US" : "zh-TW", { year: "numeric", month: "2-digit", day: "2-digit" });

  let S = null;
  let mySetlist = loadSetlist(store, VALID_SONG_IDS);
  let sharedList = null;
  let activePlayList = null;
  const NAV_QUEUE_KEY = "nav-queue";
  function loadNavQueue() {
    try {
      const parsed = JSON.parse(session.get(NAV_QUEUE_KEY) || "null");
      return Array.isArray(parsed) ? parsed.filter(id => BY[id]) : null;
    } catch (e) { return null; }
  }
  function saveNavQueue(ids) {
    navQueue = Array.isArray(ids) && ids.length ? [...new Set(ids.filter(id => BY[id]))] : null;
    try {
      if (navQueue) sessionStorage.setItem(NAV_QUEUE_KEY, JSON.stringify(navQueue));
      else sessionStorage.removeItem(NAV_QUEUE_KEY);
    } catch (e) {}
  }
  let navQueue = loadNavQueue();
  const cntSetlistEl = document.getElementById("cntSetlist");
  const setlistBarEl = document.getElementById("setlistBar");
  const setlistInfoEl = document.getElementById("setlistInfo");
  const setlistPlayBtn = document.getElementById("setlistPlayBtn");
  const setlistShareBtn = document.getElementById("setlistShareBtn");
  const setlistClearBtn = document.getElementById("setlistClearBtn");
  const setlistSaveBtn = document.getElementById("setlistSaveBtn");
  const setlistExitBtn = document.getElementById("setlistExitBtn");
  const toolSetlistBtn = document.getElementById("toolSetlistBtn");

  const activeSetlistIds = () => (sharedList || mySetlist).filter(id => BY[id]);

  function syncToolSetlistBtn() {
    if (!toolSetlistBtn) return;
    const inList = !!(S && mySetlist.includes(S.id));
    toolSetlistBtn.setAttribute("aria-pressed", String(inList));
    const label = T(inList ? "移出待練清單" : "加入待練清單");
    const span = toolSetlistBtn.querySelector("span");
    if (span) span.textContent = label;
  }

  function syncSetlistUi() {
    if (cntSetlistEl && cntSetlistEl.textContent !== String(mySetlist.length)) {
      const had = cntSetlistEl.textContent !== "";
      cntSetlistEl.textContent = String(mySetlist.length);
      if (had) microPop(cntSetlistEl, 1.4);
    }
    syncToolSetlistBtn();
    if (!setlistBarEl) return;
    const showBar = filter === "setlist" || !!sharedList;
    setlistBarEl.hidden = !showBar;
    const ids = activeSetlistIds();
    if (setlistInfoEl) {
      if (sharedList) {
        setlistInfoEl.hidden = false;
        setlistInfoEl.textContent = T("分享的待練清單（共 {0} 首）", sharedList.length);
      } else {
        setlistInfoEl.hidden = true;
        setlistInfoEl.textContent = "";
      }
    }
    if (setlistPlayBtn) setlistPlayBtn.disabled = ids.length === 0;
    if (setlistShareBtn) setlistShareBtn.disabled = ids.length === 0;
    const imgBtn = document.getElementById("setlistImgBtn");
    if (imgBtn) imgBtn.disabled = ids.length === 0;
    if (setlistClearBtn) setlistClearBtn.disabled = mySetlist.length === 0;
    if (setlistSaveBtn) setlistSaveBtn.hidden = !sharedList;
    if (setlistExitBtn) setlistExitBtn.hidden = !sharedList;
  }

  function syncFilterChips() {
    document.querySelectorAll("[data-f]").forEach(x => x.setAttribute("aria-pressed", String(x.dataset.f === filter)));
  }

  function toggleSetlistSong(id, fromBtn) {
    if (!BY[id]) return;
    const res = toggleSetlistId(mySetlist, id);
    mySetlist = res.ids;
    saveSetlist(store, mySetlist);
    syncSetlistUi();
    const label = T(res.added ? "移出待練清單" : "加入待練清單");
    list?.querySelectorAll(`.setlist-btn[data-setlist-id="${id}"]`).forEach(btn => {
      btn.setAttribute("aria-pressed", String(res.added));
      btn.setAttribute("aria-label", label);
      btn.title = label;
    });
    if (filter === "setlist" && !sharedList) renderList();
    // 歌單上的書籤：圖示彈一下；「更多」選單裡的那顆：原地變成「✓ 已加入」，不另外跳通知
    list?.querySelectorAll(`.setlist-btn[data-setlist-id="${id}"] svg`).forEach(svg => microPop(svg, 1.35));
    if (fromBtn && MICRO) MICRO.done(fromBtn, T(res.added ? "已加入待練清單" : "已移出待練清單"));
    else toast(T(res.added ? "已加入待練清單" : "已移出待練清單"));
  }

  // 螢光棒顏色的小圓點
  const penDots = s => (SHARED.penDots ? SHARED.penDots(s, PEN, T) : (() => {
    const p = penOf(s);
    const short = p.shortText || p.keys.map(penName).join(T("、"));
    return `<span class="dots" aria-label="${esc(T("螢光棒：") + short)}">${p.keys.map(k => k === "彩" ? '<i class="rb"></i>' : `<i style="--c:${PENC[k][1]}"></i>`).join("")}</span>`;
  })());

  const tierTagOf = s => {
    if (filter !== "frequent" || freqSub !== "all") return "";
    const t = FREQ_TIER.get(s.id);
    return t ? `<span class="tier-tag is-t${t}">${T(TIER_LABEL[t])}</span>` : "";
  };

  const liveTagOf = s => {
    if (filter === "live") {
      if (hasLiveVideo(s)) return `<span class="live-tag is-video">${T("Live 影片")}</span>`;
      if (hasLiveAudio(s)) return `<span class="live-tag is-audio">${T("Live 音源")}</span>`;
    } else if (hasLiveVideo(s)) {
      return `<span class="live-tag is-video">${T("Live 影片")}</span>`;
    }
    return "";
  };

  // 全部歌曲（音樂牆）：一格一首的封面，歌名疊在封面下緣；現場／常唱標籤、應援動作、待練書籤、播放鍵滑過才出現（手機一直顯示書籤和動作）。
  // 封面底邊一條光是這首的手燈色。照推出順序時一年一組（yearGroupHtml）；樣子跟 scripts/build.mjs 的 tileHtml 一致
  const tileGlow = s => { const c = cardColors(s); return c.find(x => x !== "rainbow") || (c[0] === "rainbow" ? "#a374ff" : ""); };
  const coverHtml = s => thumbSrc(s, true)
    ? `<img class="thumb" src="${thumbSrc(s, true)}" alt="" width="480" height="360" decoding="async" loading="lazy">`
    : thumb(s, 480, 360, true);
  // 試聽鍵（js/preview.js 的底部試聽條）：Apple Music 有試聽的歌才有（apple-previews.js）
  const pvBtn = (s, cls) => (SHARED.previewBtn ? SHARED.previewBtn(s, window.ADO_APPLE, LANG, cls) : "");
  const PLAY_ICO = `<span class="cover-play" aria-hidden="true"><svg viewBox="0 0 24 24"><path d="M8 5.2v13.6L19 12z"/></svg></span>`;
  const rowHtml = (s, mySet = new Set(mySetlist), plays = loadPractice(), opt = {}) => {
    const n = plays[s.id] || 0, playsTitle = n ? T("已練 {0} 次", n) : "";
    const playsBadge = n ? `<span class="practice-n" title="${esc(playsTitle)}" aria-label="${esc(playsTitle)}"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M17 2l4 4-4 4M3 11V9a3 3 0 0 1 3-3h15M7 22l-4-4 4-4M21 13v2a3 3 0 0 1-3 3H3"/></svg>${n}</span>` : "";
    const inList = mySet.has(s.id);
    const setlistLbl = T(inList ? "移出待練清單" : "加入待練清單");
    const setlistBtn = `<button type="button" class="setlist-btn" data-setlist-id="${s.id}" aria-pressed="${inList}" aria-label="${esc(setlistLbl)}" title="${esc(setlistLbl)}"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M6 4a2 2 0 0 1 2-2h8a2 2 0 0 1 2 2v17l-6-4-6 4V4z"/></svg></button>`;
    const glow = tileGlow(s);
    const tags = `${tierTagOf(s)}${liveTagOf(s)}${s.orig ? `<span class="orig-tag">${T("參考原曲")}</span>` : ""}`;
    const acts = `${actIcons(s)}${s.free ? `<span class="free">${T("自由搖")}</span>` : ""}${sort === "cheer" && s.cheer ? `<span class="cnt">${T("{0} 句", s.cheer)}</span>` : ""}`;
    return `<li class="tile${n ? " is-played" : ""}"${glow ? ` style="--glow:${glow}"` : ""}><a class="tile-a" href="song/${s.id}/" data-id="${s.id}"><span class="tile-text"><span class="ja" lang="ja">${esc(s.ja)}</span><span class="sub"><span class="zh">${esc(subOf(s))}</span>${penDots(s)}${playsBadge}</span></span><span class="cover">${coverHtml(s)}${tags ? `<span class="cover-tags">${tags}</span>` : ""}${acts ? `<span class="acts">${acts}</span>` : ""}${PLAY_ICO}</span></a>${pvBtn(s)}${setlistBtn}</li>`;
  };
  // 年份格：空心大數字＋這一年幾首；只是分隔，螢幕閱讀器略過（清單項目只算歌）
  // 一年一組：左邊年份標示（捲動時黏住，換年時被下一年推走），右邊那年的封面；樣子跟 scripts/build.mjs 一致
  const yearGroupHtml = (y, inner, n) => `<li class="wall-yr"${y ? ` data-year="${y}"` : ""}>${y ? `<h3 class="wall-yr-head"><span class="wall-year-n">${y}</span><span class="wall-year-c">${esc(T("{0} 首", n))}</span></h3>` : ""}<ul class="wall-yr-tiles">${inner}</ul></li>`;
  let searchTimer = 0;
  const FILTER_LABEL = { original: "原創曲", collab: "合作曲", cover: "翻唱", live: "現場", frequent: "常唱精選", cheer: "有應援", setlist: "待練清單", all: "全部" };
  const cleanSearchStr = s => String(s || "").toLowerCase().replace(/[\s\-_'’"!?！？()（）/]/g, "");
  function matchScore(s, term, cleanTerm) {
    if (!term) return 0;
    const pool = [s.ja, s.zh, s.en || "", s.ro || "", s.id, ...(s.alias || [])];
    let best = 3;
    for (const raw of pool) {
      if (!raw) continue;
      const lower = raw.toLowerCase();
      if (lower === term) return 0;
      const cleaned = cleanSearchStr(lower);
      if (cleanTerm && cleaned === cleanTerm) return 0;
      if (lower.startsWith(term) || (cleanTerm && cleaned.startsWith(cleanTerm))) {
        if (best > 1) best = 1;
      } else if (lower.includes(term) || (cleanTerm && cleaned.includes(cleanTerm))) {
        if (best > 2) best = 2;
      }
    }
    return best < 3 ? best : -1;
  }
  function syncFieldClear(inp, btn) {
    if (!inp) return;
    const has = Boolean(inp.value);
    if (btn) btn.hidden = !has;
    const field = inp.closest(".field");
    if (field) field.classList.toggle("has-val", has);
  }
  function matchesCategory(s) {
    if (filter === "original") return !s.cover && !s.collab;
    if (filter === "collab") return !!s.collab;
    if (filter === "frequent") {
      const tier = FREQ_TIER.get(s.id);
      return !!tier && (freqSub === "all" || String(tier) === freqSub);
    }
    if (filter === "cheer") return s.tips.length > 0 && !s.free && !s.hold;
    if (filter === "live") {
      if (liveSub === "video") return hasLiveVideo(s);
      if (liveSub === "audio") return hasLiveAudio(s);
      return hasLive(s);
    }
    if (filter === "cover") return !!s.cover;
    return true;
  }
  function switchToAllFilter(refocus) {
    sharedList = null;
    filter = "all";
    syncFilterChips();
    syncSubFilters();
    syncSetlistUi();
    renderList();
    replay(list, "swap");
    if (refocus && listQ) listQ.focus({ preventScroll: true });
  }
  // free：粉絲說沒有固定應援；hold（含 sug）：還查不到可靠的應援資料
  function currentListSongs() {
    const rawTerm = (listQ ? listQ.value : "").trim();
    const term = rawTerm.toLowerCase();
    const cleanTerm = cleanSearchStr(term);
    const matchesTerm = s => !term || matchScore(s, term, cleanTerm) >= 0;
    if (filter === "setlist") {
      const sourceIds = sharedList || mySetlist;
      const rows = sourceIds.map(id => BY[id]).filter(Boolean).filter(matchesTerm);
      if (sort === "cheer") rows.sort((a, b) => b.cheer - a.cheer || a.no - b.no);
      return rows;
    }
    const rows = ordered().filter(s => matchesTerm(s) && matchesCategory(s));
    if (filter === "frequent" && sort !== "cheer") rows.sort((a, b) => FREQ_ORDER.get(a.id) - FREQ_ORDER.get(b.id));
    return rows;
  }
  function renderList() {
    if (!list) return;
    clearTimeout(searchTimer);
    searchTimer = 0;
    const rawTerm = (listQ ? listQ.value : "").trim();
    const term = rawTerm.toLowerCase();
    const cleanTerm = cleanSearchStr(term);
    const matchesTerm = s => !term || matchScore(s, term, cleanTerm) >= 0;
    const rows = currentListSongs();
    const mySet = new Set(mySetlist), plays = loadPractice();
    // 照推出順序瀏覽時，一年一組（yearGroupHtml）；其他排法（搜尋、待練、常唱）就是一整面牆
    const yearOn = sort === "date" && !term && filter !== "setlist" && filter !== "frequent";
    if (yearOn) {
      const groups = [];
      rows.forEach(s => { const y = (s.date || "").slice(0, 4); let g = groups[groups.length - 1]; if (!g || g.y !== y) groups.push(g = { y, items: [] }); g.items.push(s); });
      list.innerHTML = groups.map(g => yearGroupHtml(g.y, g.items.map(s => rowHtml(s, mySet, plays)).join(""), g.items.length)).join("");
    } else list.innerHTML = rows.map(s => rowHtml(s, mySet, plays)).join("");
    list.classList.toggle("is-years", yearOn);
    if (window.ADO_PREVIEW) ADO_PREVIEW.sync();
    const plain = !term && (filter === "original" || filter === "all"), total = rows.length;
    const allMatchCount = term && filter !== "all" ? SONGS.filter(matchesTerm).length : 0;
    const countText = plain ? T("{0} 首", total) : T("{0} 首符合", total);
    if (countEl.textContent !== countText) { const had = !!countEl.textContent; countEl.textContent = countText; if (had) microPop(countEl, 1.12); }
    if (listSearchHint) {
      if (total > 0 && term && filter !== "all" && allMatchCount > total) {
        listSearchHint.hidden = false;
        listSearchHint.innerHTML = `<span>${esc(T("其他分類另有 {0} 首符合「{1}」", allMatchCount - total, rawTerm))}</span><button type="button" class="text-link-btn" data-switch-all>${esc(T("查看全部 {0} 首", allMatchCount))}</button>`;
      } else {
        listSearchHint.hidden = true;
        listSearchHint.innerHTML = "";
      }
    }
    emptyEl.hidden = total > 0;
    if (!total) {
      if (term && filter !== "all" && allMatchCount > 0) {
        const catName = T(FILTER_LABEL[filter] || filter);
        emptyEl.innerHTML = `<p>${esc(T("目前「{0}」分類找不到「{1}」，但在全部歌曲找到 {2} 首。", catName, rawTerm, allMatchCount))}</p><button type="button" class="pill-btn empty-action" id="emptyShowAllBtn" data-switch-all>${esc(T("改在全部歌曲中顯示（{0} 首）", allMatchCount))}</button>`;
      } else if (term) {
        emptyEl.innerHTML = `<p class="empty-cameo">${SHARED.alertArt.cameo("search")}<span>${esc(T("找不到「{0}」，試試日文、中文或英文歌名。", rawTerm))}</span></p>`;
      } else if (filter === "setlist") {
        emptyEl.innerHTML = `<p class="empty-cameo">${SHARED.alertArt.cameo("record")}<span>${esc(T("待練清單是空的，點歌曲右側的書籤圖示即可加入。"))}</span></p>`;
      } else {
        emptyEl.innerHTML = `<p>${esc(T("這個分類目前沒有歌。"))}</p>`;
      }
    } else {
      emptyEl.innerHTML = "";
    }
  }
  // 首頁上所有歌曲連結（清單、書架、主視覺）：普通左鍵點擊用 SPA 即時切換；帶修飾鍵就讓瀏覽器開新分頁
  homeEl.addEventListener("click", ev => {
    const sb = ev.target.closest(".setlist-btn");
    if (sb) {
      ev.preventDefault();
      ev.stopPropagation();
      const id = sb.dataset.setlistId;
      if (id && BY[id]) toggleSetlistSong(id);
      return;
    }
    const a = ev.target.closest("a[data-id]");
    if (!a || ev.metaKey || ev.ctrlKey || ev.shiftKey || ev.altKey || ev.button !== 0) return;
    if (BY[a.dataset.id]) {
      ev.preventDefault();
      if (a.closest("#songList")) {
        saveNavQueue(currentListSongs().map(s => s.id));
      } else if (a.closest("#shelf") || a.closest("#songsHero")) {
        saveNavQueue([...document.querySelectorAll("#shelf a[data-id]")].map(el => el.dataset.id));
      } else {
        saveNavQueue(null);
      }
      location.hash = a.dataset.id;
    }
  });
  if (toolSetlistBtn) {
    toolSetlistBtn.addEventListener("click", () => {
      if (S) toggleSetlistSong(S.id, toolSetlistBtn);
    });
  }
  if (setlistPlayBtn) {
    setlistPlayBtn.addEventListener("click", () => {
      const ids = activeSetlistIds();
      if (!ids.length) return;
      activePlayList = [...ids];
      saveNavQueue(null);
      if (BY[ids[0]]) tapPlay(BY[ids[0]]);
      if (PAGE_SONG) goSong(ids[0]);
      else location.hash = ids[0];
    });
  }
  if (setlistShareBtn) {
    setlistShareBtn.addEventListener("click", async () => {
      const ids = activeSetlistIds();
      if (!ids.length) return;
      const base = LYV ? new URL("songs/", document.baseURI).href : `${location.origin}${location.pathname}`;
      const url = base + formatListHash(ids);
      try { await navigator.clipboard.writeText(url); MICRO ? MICRO.done(setlistShareBtn, T("已複製")) : toast(T("已複製待練清單分享連結")); }
      catch (e) { prompt(T("複製這個連結："), url); }
    });
  }
  // 存成圖片：把清單畫成一張直式圖卡（歌名＋手燈色），手機叫出分享、電腦下載（按下才動態載入 share-card.js）
  const setlistImgBtn = document.getElementById("setlistImgBtn");
  if (setlistImgBtn && (window.ADO_CARD || document.documentElement.dataset.shareCard || !LYV)) {
    setlistImgBtn.hidden = false;
    setlistImgBtn.addEventListener("click", async () => {
      const ids = activeSetlistIds();
      if (!ids.length || setlistImgBtn.disabled) return;
      setlistImgBtn.disabled = true;
      try {
        const card = await ensureShareCard();
        if (!card) throw new Error("share-card unavailable");
        const songs = ids.map(id => BY[id]).map(s => ({ ja: s.ja, sub: otherName(s) || "", colors: cardColors(s) }));
        const blob = await card.setlist(songs, {
          brand: T("Ado 應援指南"), title: T(sharedList ? "待練清單" : "我的待練清單"), count: T("共 {0} 首", ids.length),
          more: n => T("……還有 {0} 首", n), site: CARD_SITE, date: cardDate(), tagline: T("看 MV 跟著歌詞一起練應援")
        });
        const how = await card.deliver(blob, "ado-setlist.png", T("我的 Ado 待練清單") + ` ${CARD_SITE}`);
        if (how === "downloaded") MICRO ? MICRO.done(setlistImgBtn, T("已下載")) : toast(T("已下載圖片"));
      } catch (e) { toast(T("圖片做不出來，請再試一次")); }
      finally { setlistImgBtn.disabled = activeSetlistIds().length === 0; }
    });
  }
  if (setlistClearBtn) {
    setlistClearBtn.addEventListener("click", () => {
      mySetlist = [];
      saveSetlist(store, mySetlist);
      syncSetlistUi();
      renderList();
      toast(T("已清空待練清單"));
    });
  }
  if (setlistSaveBtn) {
    setlistSaveBtn.addEventListener("click", () => {
      if (!sharedList) return;
      const merged = [...mySetlist];
      sharedList.forEach(id => { if (BY[id] && !merged.includes(id)) merged.push(id); });
      mySetlist = merged;
      saveSetlist(store, mySetlist);
      sharedList = null;
      filter = "setlist";
      if (parseListHash(location.hash, VALID_SONG_IDS) !== null) history.replaceState(null, "", hereHash(PAGE_KIND === "songs" ? "" : "#songs"));
      syncFilterChips();
      syncSetlistUi();
      renderList();
      toast(T("已儲存為我的待練清單"));
    });
  }
  if (setlistExitBtn) {
    setlistExitBtn.addEventListener("click", () => {
      sharedList = null;
      if (!mySetlist.length) filter = "original";
      if (parseListHash(location.hash, VALID_SONG_IDS) !== null) history.replaceState(null, "", hereHash(PAGE_KIND === "songs" ? "" : "#songs"));
      syncFilterChips();
      syncSubFilters();
      syncSetlistUi();
      renderList();
    });
  }
  // ── 職責分離搜尋：主視覺即時快搜全站（#q）＋歌單區就近篩選（#listQ） ──
  const songsSec = document.getElementById("songs");
  songsSec?.addEventListener("click", ev => {
    if (ev.target.closest("[data-switch-all]")) switchToAllFilter(ev.detail === 0);
  });

  if (listQ) {
    syncFieldClear(listQ, listQClear);
    listQ.addEventListener("input", ev => {
      syncFieldClear(listQ, listQClear);
      toListTop();
      clearTimeout(searchTimer);
      if (!navigator.webdriver && ev && ev.isTrusted && ev.inputType === "insertText" && (!ev.data || ev.data.length === 1) && listQ.value) {
        searchTimer = setTimeout(() => { searchTimer = 0; renderList(); }, 80);
      } else {
        renderList();
      }
    });
    listQ.addEventListener("keydown", ev => {
      if (ev.key !== "Escape") return;
      ev.preventDefault();
      if (listQ.value) {
        listQ.value = "";
        syncFieldClear(listQ, listQClear);
        renderList();
      } else {
        listQ.blur();
      }
    });
  }
  if (listQClear && listQ) {
    listQClear.addEventListener("click", () => {
      listQ.value = "";
      syncFieldClear(listQ, listQClear);
      renderList();
      listQ.focus();
    });
  }

  let qsItems = [], qsActive = -1, lastQsMouse = "";
  function closeHeroSuggest() {
    if (!heroSuggest || heroSuggest.hidden && qsActive === -1) return;
    heroSuggest.hidden = true;
    q.setAttribute("aria-expanded", "false");
    q.removeAttribute("aria-activedescendant");
    qsActive = -1;
  }
  function setQsActive(idx) {
    if (!heroSuggestList || !qsItems.length) {
      qsActive = -1;
      q.removeAttribute("aria-activedescendant");
      return;
    }
    qsActive = idx >= 0 && idx < qsItems.length ? idx : -1;
    const els = heroSuggestList.querySelectorAll(".qs-item");
    els.forEach((el, i) => {
      const on = i === qsActive;
      el.classList.toggle("is-active", on);
      el.setAttribute("aria-selected", String(on));
    });
    if (qsActive >= 0 && els[qsActive]) {
      q.setAttribute("aria-activedescendant", els[qsActive].id);
      els[qsActive].scrollIntoView({ block: "nearest" });
    } else {
      q.removeAttribute("aria-activedescendant");
    }
  }
  const qsCatTag = s => s.cover
    ? `<span class="qs-cat is-cover">${esc(T("翻唱"))}</span>`
    : (s.collab ? `<span class="qs-cat is-collab">${esc(T("合作曲"))}</span>` : `<span class="qs-cat is-orig">${esc(T("原創曲"))}</span>`);
  function renderHeroSuggest() {
    if (!heroSuggest || !heroSuggestList || !heroSuggestFoot) return;
    const rawTerm = q.value.trim();
    const term = rawTerm.toLowerCase();
    const cleanTerm = cleanSearchStr(term);
    if (!term) {
      qsItems = [];
      closeHeroSuggest();
      return;
    }
    const matched = ordered()
      .map(s => ({ s, score: matchScore(s, term, cleanTerm) }))
      .filter(x => x.score >= 0)
      .sort((a, b) => a.score - b.score)
      .map(x => x.s);
    qsItems = matched.slice(0, 6);
    qsActive = -1;
    lastQsMouse = "";
    if (qsItems.length) {
      heroSuggestList.innerHTML = qsItems.map((s, i) => {
        const subLine = [otherName(s), s.upcoming ? T("即將發行") : ""].filter(Boolean).join("・");
        return `<a class="qs-item" role="option" id="qs-opt-${i}" href="song/${s.id}/" data-id="${s.id}" aria-selected="false" tabindex="-1">${thumb(s, 64, 36, false)}<span class="qs-main"><span class="qs-ja" lang="ja">${esc(s.ja)}</span>${subLine ? `<span class="qs-sub">${esc(subLine)}</span>` : ""}</span><span class="qs-meta">${qsCatTag(s)}${penDots(s)}</span></a>`;
      }).join("");
      heroSuggestList.hidden = false;
      heroSuggestFoot.hidden = false;
      heroSuggestFoot.innerHTML = `<button type="button" class="qs-more" id="qsMoreBtn">${esc((listQ ? T("在下方清單查看全部 {0} 首結果 ↓", matched.length) : T("到歌曲練習查看全部 {0} 首結果 →", matched.length)))}</button>`;
    } else {
      heroSuggestList.innerHTML = "";
      heroSuggestList.hidden = true;
      heroSuggestFoot.hidden = false;
      heroSuggestFoot.innerHTML = `<p class="qs-empty">${esc(T("找不到「{0}」，試試日文、中文或英文歌名。", rawTerm))}</p>`;
    }
    heroSuggest.hidden = false;
    q.setAttribute("aria-expanded", "true");
    q.removeAttribute("aria-activedescendant");
  }
  // 首頁沒有歌單：帶著搜尋字到歌曲練習頁（songs/?q=…），那邊載入後再篩
  function jumpToListSearch(rawTerm) {
    if (!listQ) { location.href = "songs/?q=" + encodeURIComponent(rawTerm); return; }
    listQ.value = rawTerm;
    syncFieldClear(listQ, listQClear);
    closeHeroSuggest();
    const term = rawTerm.toLowerCase();
    const cleanTerm = cleanSearchStr(term);
    const matchesTerm = s => !term || matchScore(s, term, cleanTerm) >= 0;
    const basePool = filter === "setlist" ? (sharedList || mySetlist).map(id => BY[id]).filter(Boolean) : SONGS.filter(matchesCategory);
    if (filter !== "all" && !basePool.some(matchesTerm) && SONGS.some(matchesTerm)) {
      sharedList = null;
      filter = "all";
      syncFilterChips();
      syncSubFilters();
      syncSetlistUi();
    }
    renderList();
    songsSec.scrollIntoView({ block: "start", behavior: reduce ? "auto" : "smooth" });
    listQ.focus({ preventScroll: true });
  }
  if (q) {
  syncFieldClear(q, qClear);
  q.addEventListener("input", () => {
    syncFieldClear(q, qClear);
    renderHeroSuggest();
  });
  q.addEventListener("focus", () => {
    // 「加到主畫面」提示是捲過主視覺才出來的；捲回來用搜尋欄時收掉，不然會蓋住清除鈕和搜尋建議（不算使用者關掉）
    hidePwaToast(false);
    if (q.value.trim()) renderHeroSuggest();
  });
  q.addEventListener("keydown", ev => {
    if (ev.key === "ArrowDown") {
      if (heroSuggest.hidden && q.value.trim()) {
        ev.preventDefault();
        renderHeroSuggest();
      } else if (!heroSuggest.hidden && qsItems.length) {
        ev.preventDefault();
        setQsActive((qsActive + 1) % qsItems.length);
      }
    } else if (ev.key === "ArrowUp") {
      if (!heroSuggest.hidden && qsItems.length) {
        ev.preventDefault();
        setQsActive(qsActive <= 0 ? qsItems.length - 1 : qsActive - 1);
      }
    } else if (ev.key === "Enter") {
      if (!heroSuggest.hidden || q.value.trim()) {
        ev.preventDefault();
        if (!heroSuggest.hidden && qsActive >= 0 && qsItems[qsActive]) {
          const id = qsItems[qsActive].id;
          closeHeroSuggest();
          location.hash = id;
        } else if (q.value.trim()) {
          jumpToListSearch(q.value.trim());
        }
      }
    } else if (ev.key === "Escape") {
      ev.preventDefault();
      if (!heroSuggest.hidden) {
        closeHeroSuggest();
      } else if (q.value) {
        q.value = "";
        syncFieldClear(q, qClear);
      } else {
        q.blur();
      }
    }
  });
  }
  if (heroSuggestList) {
    heroSuggestList.addEventListener("mousemove", ev => {
      const pos = `${ev.clientX},${ev.clientY}`;
      if (pos === lastQsMouse) return;
      lastQsMouse = pos;
      const item = ev.target.closest(".qs-item");
      if (!item) return;
      const idx = [...heroSuggestList.children].indexOf(item);
      if (idx >= 0 && idx !== qsActive) setQsActive(idx);
    });
  }
  if (heroSuggest) {
    heroSuggest.addEventListener("click", ev => {
      if (ev.target.closest(".qs-item")) {
        closeHeroSuggest();
      } else if (ev.target.closest("#qsMoreBtn")) {
        jumpToListSearch(q.value.trim());
      }
    });
  }
  if (qClear) {
    qClear.addEventListener("click", () => {
      q.value = "";
      syncFieldClear(q, qClear);
      closeHeroSuggest();
      q.focus();
    });
  }
  if (heroSearchWrap) {
    document.addEventListener("pointerdown", ev => {
      if (!heroSuggest.hidden && !heroSearchWrap.contains(ev.target)) closeHeroSuggest();
    });
    heroSearchWrap.addEventListener("focusout", ev => {
      if (ev.relatedTarget && !heroSearchWrap.contains(ev.relatedTarget)) closeHeroSuggest();
    });
  }
  let liveSub = "all"; // "all" | "video" | "audio"
  let freqSub = "all"; // "all" | "1" | "2" | "3"
  const SUB_FILTERS = [
    {
      key: "frequent",
      el: document.getElementById("freqSubFilter"),
      attr: "freqSub",
      sel: "[data-freq-sub]",
      get: () => freqSub,
      set: v => { freqSub = v; },
      counts: {
        cntFreqAll: () => FREQ_ALL.length,
        cntFreq1: () => FREQ_BY_TIER[1].length,
        cntFreq2: () => FREQ_BY_TIER[2].length,
        cntFreq3: () => FREQ_BY_TIER[3].length
      }
    },
    {
      key: "live",
      el: document.getElementById("liveSubFilter"),
      attr: "sub",
      sel: "[data-sub]",
      get: () => liveSub,
      set: v => { liveSub = v; },
      counts: {
        cntLiveAll: () => SONGS.filter(hasLive).length,
        cntLiveVideo: () => SONGS.filter(hasLiveVideo).length,
        cntLiveAudio: () => SONGS.filter(hasLiveAudio).length
      }
    }
  ];
  function syncSubFilters() {
    SUB_FILTERS.forEach(sf => {
      if (!sf.el) return;
      sf.el.hidden = filter !== sf.key;
      Object.entries(sf.counts).forEach(([id, fn]) => {
        const el = document.getElementById(id);
        if (el) el.textContent = fn();
      });
      const cur = sf.get();
      sf.el.querySelectorAll(sf.sel).forEach(b => {
        const active = b.dataset[sf.attr] === cur;
        b.classList.toggle("active", active);
        b.setAttribute("aria-pressed", String(active));
      });
    });
  }
  syncSubFilters();
  syncSetlistUi();

  // 歌曲練習頁：搜尋＋篩選捲動時黏在頂欄下面（手機只黏篩選那一排），黏住了才加毛玻璃底色。
  // 黏住時換篩選、打字，清單會變短，先捲回清單開頭，不然畫面會掉到清單後面
  let toListTop = () => {};
  const listBar = document.getElementById("listBar");
  if (listBar && document.documentElement.dataset.page === "songs") {
    const barEl = document.querySelector(".bar"), headEl = listBar.parentElement.querySelector(".sec-head");
    let stickEl = listBar, tick = 0, lastTop = -1, lastStickH = 0;
    const stickTop = () => (barEl ? Math.max(0, Math.round(barEl.getBoundingClientRect().bottom)) : 0);
    const syncStick = () => {
      tick = 0;
      const el = getComputedStyle(listBar).display === "contents" ? listBar.querySelector(".chips") : listBar;
      if (!el) return;
      if (el !== stickEl) { stickEl.classList.remove("is-stuck"); stickEl = el; }
      const top = stickTop();
      if (top !== lastTop) { lastTop = top; document.documentElement.style.setProperty("--bar-stick", top + "px"); }
      // 篩選列黏住時的高度：音樂牆的年份標示黏在它下面
      const sh = Math.round(el.offsetHeight);
      if (sh && sh !== lastStickH) { lastStickH = sh; document.documentElement.style.setProperty("--list-stick-h", sh + "px"); }
      const r = stickEl.getBoundingClientRect(), h = headEl ? headEl.getBoundingClientRect() : r;
      stickEl.classList.toggle("is-stuck", r.height > 0 && r.top <= top + 1 && h.bottom < r.top - 4);
    };
    const queue = () => { if (!tick) tick = requestAnimationFrame(syncStick); };
    addEventListener("scroll", queue, { passive: true });
    addEventListener("resize", queue);
    syncStick();
    toListTop = () => {
      if (!stickEl.classList.contains("is-stuck") || !headEl) return;
      if (smoothCtrl) smoothCtrl.stop();
      scrollTo({ top: Math.max(0, headEl.getBoundingClientRect().top + scrollY - stickTop() - 16), behavior: "auto" });
      if (smoothCtrl) smoothCtrl.stop();
    };
  }

  document.querySelectorAll("[data-f]").forEach(b => b.addEventListener("click", () => {
    toListTop();
    filter = b.dataset.f;
    if (filter === "live") liveSub = "all";
    if (filter === "frequent") freqSub = "all";
    syncSubFilters();
    syncFilterChips();
    syncSetlistUi();
    renderList(); replay(list, "swap");
  }));

  SUB_FILTERS.forEach(sf => {
    if (!sf.el) return;
    sf.el.addEventListener("click", ev => {
      const btn = ev.target.closest(sf.sel);
      if (!btn) return;
      sf.set(btn.dataset[sf.attr]);
      syncSubFilters();
      renderList(); replay(list, "swap");
    });
  });
  const SORT_NAME = { date: T("推出順序"), cheer: T("動作多的在前") };
  function syncSort() {
    if (!sortBtn) return;
    sortLabel.textContent = SORT_NAME[sort];
    sortBtn.setAttribute("aria-label", T("排序：{0}（點一下切換）", SORT_NAME[sort]));
  }
  sortBtn?.addEventListener("click", () => {
    sort = sort === "cheer" ? "date" : "cheer"; store.set("list-sort", sort === "cheer" ? "cheer" : null);
    syncSort(); renderList(); replay(list, "swap");
  });
  let homeReady = false;
  function ensureHomeReady() {
    if (homeReady) return;
    homeReady = true;
    syncSort();
    syncFilterChips();
    syncSubFilters();
    syncSetlistUi();
    renderList();
    setupPaper();
    setupShelf(LATEST, "latestShelf");
    if (MICRO) {
      document.querySelectorAll(".chips, .sub-chips").forEach(box => MICRO.seg(box, { item: ".chip, .sub-chip", target: el => el.firstElementChild || el, mode: "ring" }));
      // 書架卡片、首頁入口卡與新手須知、常見問題捲進畫面時依序浮現（長歌單不做，找歌不用等）
      MICRO.reveal(document.querySelectorAll("#latestShelf > li, #faq .faq-q, #faq .faq-a, .home-links-grid > li, #homeNotes .hnc"));
      // 進頁當下首屏可見的卡片也做輕量交錯彈簧浮現
      if (MICRO.enter) MICRO.enter(document.querySelectorAll("#latestShelf > li, .home-links-grid > li"));
      // 段落標題進場：英文小標劃出來、大標題從底下升上來（跟巡演頁同一套）
      if (MICRO.heads) MICRO.heads(".home-head");
    }
  }

  // 書架：推薦先練的 9 首＋最近發佈的 6 首；下方進度條跟著捲動走，箭頭到底就停用
  const STARTERS = FREQ_BY_TIER[1].map(id => BY[id]).filter(Boolean);
  const LATEST = SONGS.filter(s => !s.upcoming).sort((a, b) => (b.date || "").localeCompare(a.date || "") || a.no - b.no).slice(0, 6);
  const cdHover = matchMedia("(hover: hover) and (pointer: fine)").matches && !reduce;
  function setupShelf(songs, prefix) {
    const shelf = document.getElementById(prefix);
    const shelfNav = document.getElementById(`${prefix}Nav`);
    const shelfThumb = document.getElementById(`${prefix}Thumb`);
    const shelfPrev = document.getElementById(`${prefix}Prev`);
    const shelfNext = document.getElementById(`${prefix}Next`);
    if (!shelf) return;
    // 唱片櫃最前面的展示位：每首是一張唱片（封套＋從封套抽出一點的黑膠，圈心是這首的手燈色）；樣子跟 scripts/build.mjs 的 shelfHtml 一致
    shelf.innerHTML = songs.map((s, i) => { const glow = tileGlow(s); return `<li${glow ? ` style="--glow:${glow}"` : ""}><a class="card" href="song/${s.id}/" data-id="${s.id}"><span class="lw-rec"><span class="lw-vinyl" aria-hidden="true"></span><span class="lw-sleeve">${thumbSrc(s, true) ? `<img class="thumb" src="${thumbSrc(s, true)}" alt="" width="480" height="360" decoding="async"${i ? ' loading="lazy"' : ""}>` : thumb(s, 480, 360, false)}</span></span><span class="card-text">${s.date ? `<span class="card-date">${esc(s.date.replace(/-/g, "."))}</span>` : ""}<span class="card-ja" lang="ja">${esc(s.ja)}</span><span class="card-sub"><span>${esc(subOf(s))}</span><span class="acts">${actIcons(s)}</span></span></span></a>${pvBtn(s, "pv-btn-card")}</li>`; }).join("");
    let shelfTick = 0;
    function measureShelf() {
      shelfTick = 0;
      // 在歌曲頁時首頁是隱藏的，量到的寬度是 0：別把切換鈕藏起來，不然回首頁那一格清單會往下掉、捲動位置對不上
      if (!shelf.clientWidth) return;
      const max = shelf.scrollWidth - shelf.clientWidth;
      const frac = shelf.scrollWidth ? Math.min(1, shelf.clientWidth / shelf.scrollWidth) : 1;
      const pos = max > 0 ? shelf.scrollLeft / max : 0;
      shelfNav.hidden = max <= 1;
      shelfThumb.style.width = `${frac * 100}%`;
      shelfThumb.style.left = `${pos * (1 - frac) * 100}%`;
      // 按到底那顆會停用；鍵盤焦點如果在它上面，移到另一顆，不要掉到頁面最上面
      const had = document.activeElement;
      shelfPrev.disabled = pos <= .01;
      shelfNext.disabled = pos >= .99;
      if (had === shelfPrev && shelfPrev.disabled) shelfNext.focus();
      else if (had === shelfNext && shelfNext.disabled) shelfPrev.focus();
    }
    // 滑過封面：銀色 CD 從封面後面抽出一點，跟著游標傾斜、反光；第一次滑過才放進 DOM（觸控裝置、減少動態效果不做）
    // 最近幾首改成唱片櫃（.latest-wall，每張自己帶黑膠）時不再抽銀色 CD
    if (cdHover && !shelf.classList.contains("latest-wall")) {
      shelf.addEventListener("pointerover", e => {
        const card = e.target.closest(".card[data-id]");
        if (!card || card.querySelector(".card-disc") || !window.ADO_CD || !BY[card.dataset.id]) return;
        const disc = document.createElement("span");
        disc.className = "card-disc"; disc.setAttribute("aria-hidden", "true");
        disc.innerHTML = window.ADO_CD(BY[card.dataset.id]);
        card.prepend(disc);
      });
      shelf.addEventListener("pointermove", e => {
        const card = e.target.closest(".card[data-id]");
        if (!card) return;
        const r = card.getBoundingClientRect();
        card.style.setProperty("--px", ((e.clientX - r.left) / r.width - .5).toFixed(3));
        card.style.setProperty("--py", ((e.clientY - r.top) / r.height - .5).toFixed(3));
      }, { passive: true });
    }
    shelf.addEventListener("scroll", () => { if (!shelfTick) shelfTick = requestAnimationFrame(measureShelf); }, { passive: true });
    if (window.ResizeObserver) new ResizeObserver(() => measureShelf()).observe(shelf);
    [[shelfPrev, -1], [shelfNext, 1]].forEach(([b, dir]) => b.addEventListener("click", () => shelf.scrollBy({ left: dir * shelf.clientWidth * .8, behavior: reduce ? "auto" : "smooth" })));
    measureShelf();
  }

  // 歌曲練習頁主視覺：推薦練習 9 首排成紙張輪播。正中間那張攤平，兩邊揉成紙團，轉到中間時慢慢攤開。
  // 畫圖在 js/paper.js（WebGL）；不支援 WebGL 時改成平面卡片，動作一樣。位置 t 是小數（移動中），第 i 張的偏移 o = i - t
  function setupPaper() {
    const hero = document.getElementById("songsHero");
    if (!hero) return;
    const stage = document.getElementById("paperStage"), canvas = document.getElementById("paperCanvas"), flat = document.getElementById("paperFlat");
    const picksEl = document.getElementById("shelf"), nowEl = document.getElementById("paperNow");
    const titleEl = document.getElementById("paperTitle"), metaEl = document.getElementById("paperMeta"), goEl = document.getElementById("paperGo");
    const actsEl = document.getElementById("paperActs"), tipEl = document.getElementById("paperTip"), bigEl = document.getElementById("paperBig"), bigTrack = document.getElementById("paperBigTrack");
    const progT = document.getElementById("paperProgT"), allEl = document.getElementById("paperAll");
    const prevB = document.getElementById("paperPrev"), nextB = document.getElementById("paperNext"), playB = document.getElementById("paperPlay");
    const songs = STARTERS.filter(s => s.yt), N = songs.length;
    if (!N) { hero.hidden = true; return; }
    const pad2 = n => String(n).padStart(2, "0");
    if (picksEl.children.length !== N) picksEl.innerHTML = songs.map((s, i) => `<li><a class="sh-pick" href="song/${s.id}/" data-id="${s.id}"><span class="card-text"><span class="card-ja" lang="ja">${esc(s.ja)}</span></span></a></li>`).join("");
    const picks = [...picksEl.querySelectorAll("a[data-id]")];
    // 間距（以正中間那張的邊長為單位）：旁邊那張、再外面每一張；停留多久換下一首、每一步走多久
    const A = 1.06, B = .86, HOLD = 3800, STEP = 1050;
    const paper = window.ADO_PAPER ? window.ADO_PAPER(canvas) : null;
    hero.classList.toggle("is-gl", !!paper);
    let t = 0, tw = null, raf = 0, last = 0, S = 300, W = 0, H = 0, elapsed = 0, shown = -1, plays = loadPractice();
    let paused = reduce, focused = false, hovering = false, inView = false, drag = null, swallowClick = false, drawn = 0;
    // 滑鼠讓正中間那張跟著傾斜（tilt 慢慢追 aim）；拖得越快紙越皺（wob）
    const tilt = { x: 0, y: 0 }, aim = { x: 0, y: 0 };
    let wob = 0;
    // 從推薦裡第一首還沒練過的開始；全部練過就從第一首
    t = Math.max(0, songs.findIndex(s => !plays[s.id]));
    const wrap = o => ((o % N) + N * 1.5) % N - N / 2;
    const cur = () => ((Math.round(tw ? tw.to : t) % N) + N) % N;
    const hexRgb = h => { const m = /^#?([0-9a-f]{6})$/i.exec(h || ""); return m ? [0, 2, 4].map(k => parseInt(m[1].slice(k, k + 2), 16) / 255) : [.8, .8, .82]; };
    const glowOf = s => cardColors(s).find(c => c !== "rainbow") || (cardColors(s)[0] === "rainbow" ? "#a374ff" : "");

    if (paper) {
      // WebGL 材質需 crossOrigin="anonymous"；YouTube 僅 vi/*.jpg 帶 Access-Control-Allow-Origin: *，vi_webp 不帶 CORS 標頭
      paper.setCards(songs.map((s, i) => ({
        lo: `https://i.ytimg.com/vi/${s.yt}/mqdefault.jpg`,
        hi: `https://i.ytimg.com/vi/${s.yt}/maxresdefault.jpg`,
        tint: hexRgb(glowOf(s)).map(v => .55 + v * .3),
        seed: i * 7 + 3
      })), () => { hero.classList.add("is-ready"); kick(); });
    } else {
      // 平面卡片：每首一張圖，位置跟 WebGL 版一樣算
      flat.innerHTML = songs.map(s => `<img class="sh-card" src="https://i.ytimg.com/vi_webp/${s.yt}/mqdefault.webp" alt="" width="320" height="180" decoding="async" draggable="false">`).join("");
    }
    const flatCards = paper ? [] : [...flat.querySelectorAll("img")];

    // 紙的背面：一張橫線筆記紙，印著歌名、手燈色和這首的應援重點（揉起來時從縫裡看得到）
    function sheet(s, i) {
      const Z = 512, cv = document.createElement("canvas");
      cv.width = cv.height = Z;
      const x = cv.getContext("2d"), jaFont = getComputedStyle(titleEl).fontFamily, bodyFont = getComputedStyle(document.body).fontFamily;
      x.fillStyle = "#f4f1e9";
      x.fillRect(0, 0, Z, Z);
      x.lineWidth = 2;
      x.strokeStyle = "rgba(70, 110, 200, .22)";
      for (let y = 112; y < Z; y += 36) { x.beginPath(); x.moveTo(0, y); x.lineTo(Z, y); x.stroke(); }
      x.strokeStyle = "rgba(225, 70, 95, .4)";
      x.beginPath(); x.moveTo(56, 0); x.lineTo(56, Z); x.stroke();
      x.fillStyle = "rgba(225, 70, 95, .85)";
      x.font = `800 17px ${bodyFont}`;
      x.fillText(`No.${pad2(i + 1)}  ${T("應援小抄")}`, 72, 40);
      x.fillStyle = "rgba(28, 28, 40, .9)";
      x.font = `800 46px ${jaFont}`;
      let title = s.ja;
      while (title.length > 1 && x.measureText(title).width > Z - 96) title = title.slice(0, -1);
      x.fillText(title, 72, 92);
      // 手燈色：右上角幾個小圓點
      penOf(s).cols.slice(0, 5).forEach((c, k) => { x.fillStyle = c; x.beginPath(); x.arc(Z - 34 - k * 22, 34, 8, 0, Math.PI * 2); x.fill(); });
      x.fillStyle = "rgba(38, 48, 96, .8)";
      x.font = `600 21px ${bodyFont}`;
      const lines = [];
      s.tips.forEach(tip => {
        let line = "";
        for (const ch of `・${tip}`) {
          if (x.measureText(line + ch).width > Z - 96) { lines.push(line); line = "  "; }
          line += ch;
        }
        lines.push(line);
      });
      lines.slice(0, 11).forEach((ln, k) => x.fillText(ln, 72, 140 + k * 36));
      return cv;
    }

    // 9 首練過幾首（實際播過整首六成算一次，記在這台裝置）：右上角的進度條、底下小縮圖的勾、說明裡的「已練 N 次」
    function progress() {
      plays = loadPractice();
      const n = songs.filter(s => plays[s.id]).length;
      progT.textContent = n === N ? T("{0} 首都練過了", N) : T("練過 {0}／{1} 首", n, N);
      picks.forEach((a, k) => a.classList.toggle("is-played", !!plays[songs[k].id]));
      // 全部練過的那一次，進度上方展開一道波形；記在這台裝置，只慶祝一次
      if (n < N) store.set("starter-done", null);
      else if (!store.get("starter-done")) {
        store.set("starter-done", "1");
        if (MICRO && MICRO.burst) setTimeout(() => MICRO.burst(picksEl.parentElement), 900);
      }
      if (shown >= 0) { const k = shown; shown = -2; caption(k, true); }
    }

    // 每張卡的位置、揉皺程度、翻滾角度（idle：沒在動時紙團慢慢飄、轉）
    function place(i, now) {
      const o = wrap(i - t), a = Math.abs(o), sg = o < 0 ? -1 : 1, e = Math.min(1, a);
      const c0 = e * e * (3 - 2 * e) + .16 * Math.min(1, Math.max(0, a - 1)), c = c0 + (1 - Math.min(1, c0)) * wob, flatK = 1 - Math.min(1, c0);
      const sh = paper && paper.shapeOf(i), sp = sh ? sh.spin : [0, 0, 0], ph = sh ? sh.phase : i;
      const idle = reduce ? 0 : now / 1000;
      return {
        i, o, a, c,
        x: sg * (Math.min(a, 1) * A + Math.max(0, a - 1) * B),
        y: Math.sin(idle * .8 + ph) * .03 * c + .02 * (1 - c),
        z: -.3 * Math.min(a, 2.6),
        rx: c * (sp[0] * .7 + Math.sin(idle * .45 + ph) * .18) - .05 * (1 - c) - tilt.y * .26 * flatK,
        ry: c * (sp[1] * .5 + Math.cos(idle * .35 + ph) * .2) - o * .35 + .1 * (1 - c) + tilt.x * .32 * flatK,
        rz: c * (sp[2] * 1.1 + idle * .12 * (sp[2] < 0 ? -1 : 1)) - .045 * (1 - c),
        k: 1 - .08 * c,
        alpha: Math.max(0, Math.min(1, (4.05 - a) / .7))
      };
    }
    function render(now) {
      if (!W) return;
      const items = [];
      for (let i = 0; i < N; i++) {
        const it = place(i, now);
        if (it.alpha > 0) items.push(it);
        if (paper && it.a < 1.6) paper.hi(i);
      }
      if (paper) {
        paper.draw(items, { shadow: document.documentElement.dataset.theme === "light" ? .2 : .5 });
        return;
      }
      flatCards.forEach((img, i) => {
        const it = place(i, now);
        img.style.transform = `translate(-50%, -50%) translate3d(${(it.x * S).toFixed(1)}px, ${(-it.y * S).toFixed(1)}px, 0) rotate(${(it.rz * .4).toFixed(3)}rad) scale(${(it.k * (1 - .34 * Math.min(1, it.c))).toFixed(3)})`;
        img.style.opacity = (it.alpha * (1 - .35 * Math.min(1, it.c))).toFixed(3);
        img.style.zIndex = String(100 - Math.round(it.a * 10));
        img.classList.toggle("is-on", it.a < .5);
      });
    }

    // 背景的超大歌名：一條橫跨整個畫面、慢慢往左跑的空心字（日文名＋另一個名字重複到比畫面寬，放兩份接成無縫循環）
    let bigFor = "";
    function fitBig() {
      const s = songs[shown < 0 ? cur() : shown];
      if (!s || !W) return;
      const fs = Math.round(Math.max(96, Math.min(260, H * .46)));
      const unit = `${s.ja}\u3000${otherName(s) || ""}\u3000\u3000`;
      const units = [...unit].reduce((n, ch) => n + (/[\u3000-\u9fff\uff00-\uffef]/.test(ch) ? 1 : .6), 0);
      const reps = Math.max(1, Math.ceil(W / Math.max(1, units * fs * .96)));
      const key = `${s.id}|${reps}`;
      bigEl.style.fontSize = fs + "px";
      if (bigFor === key) return;
      bigFor = key;
      const run = `<span lang="ja">${esc(unit.repeat(reps))}</span>`;
      bigTrack.innerHTML = run + run;
    }

    // 正中間那首：編號、歌名、副標（練過幾次）、應援動作與手燈色、一句重點、「開始練習」連結、背景大字、小縮圖位置、光暈顏色
    function caption(i, quiet) {
      const s = songs[i];
      if (!s || shown === i) return;
      const first = shown < 0 || quiet;
      shown = i;
      const n = plays[s.id] || 0;
      titleEl.textContent = s.ja;
      metaEl.innerHTML = [subOf(s), s.len].filter(Boolean).map(x => `<span>${esc(x)}</span>`).join("")
        + `<span class="sh-played${n ? " is-on" : ""}">${esc(n ? T("已練 {0} 次", n) : T("還沒練過"))}</span>`;
      actsEl.innerHTML = SHARED.paperActsHTML ? SHARED.paperActsHTML(s, PEN, T) : "";
      tipEl.textContent = SHARED.paperTip ? SHARED.paperTip(s.tips) : (s.tips[0] || "");
      fitBig();
      goEl.href = `song/${s.id}/`;
      goEl.dataset.id = s.id;
      goEl.setAttribute("aria-label", T("開始練習〈{0}〉", s.ja));
      picks.forEach((a, k) => { if (k === i) a.setAttribute("aria-current", "true"); else a.removeAttribute("aria-current"); });
      const g = glowOf(s);
      if (g) hero.style.setProperty("--glow", g); else hero.style.removeProperty("--glow");
      if (first || reduce) return;
      [titleEl, metaEl.parentNode, tipEl].forEach((el, k) => el.animate([{ opacity: 0, transform: "translateY(10px)", filter: "blur(4px)" }, { opacity: 1, transform: "none", filter: "none" }], { duration: 440, delay: k * 35, easing: "cubic-bezier(.05, .7, .1, 1)", fill: "backwards" }));
      bigEl.animate([{ opacity: 0, filter: "blur(14px)" }, { opacity: 1, filter: "none" }], { duration: 700, easing: "cubic-bezier(.05, .7, .1, 1)" });
    }

    // 自動輪播：看得到、焦點不在輪播裡、滑鼠沒停在正中間那張或說明上、沒在拖、沒按暫停，才會自己走
    const autoOn = () => !paused && !focused && !hovering && inView && !drag && !document.hidden;
    const need = () => inView && !document.hidden && !!W;
    function kick() {
      if (raf || !need()) return;
      last = performance.now();
      raf = requestAnimationFrame(frame);
    }
    function frame(now) {
      raf = 0;
      const dt = Math.min(100, now - last);
      last = now;
      if (tw) {
        const p = Math.min(1, (now - tw.start) / tw.dur);
        t = tw.from + (tw.to - tw.from) * (1 - Math.pow(1 - p, 3));
        if (p >= 1) { t = tw.to; tw = null; }
      }
      if (autoOn() && !tw) {
        elapsed += dt;
        if (elapsed >= HOLD) go(1);
      }
      const k = 1 - Math.pow(.88, dt / 16.7), dtx = aim.x - tilt.x, dty = aim.y - tilt.y;
      tilt.x += dtx * k; tilt.y += dty * k;
      wob += ((drag && drag.on ? Math.min(.34, Math.abs(drag.v) * .05) : 0) - wob) * k;
      const busy = tw || drag || Math.abs(dtx) + Math.abs(dty) > .004 || wob > .004;
      const on = picks[cur()];
      if (on) on.style.setProperty("--p", tw ? "0" : Math.min(1, elapsed / HOLD).toFixed(3));
      // 沒在換歌、沒在拖的時候紙團只是慢慢飄，30fps 就夠，省電
      if (busy || now - drawn > 31) { drawn = now; render(now); }
      if (need() && (!reduce || tw || drag || autoOn())) raf = requestAnimationFrame(frame);
    }
    function goTo(target) {
      const from = cur();
      elapsed = 0;
      picks.forEach(a => a.style.removeProperty("--p"));
      if (reduce) { tw = null; t = target; }
      else {
        const k = Math.min(1.8, .75 + .25 * Math.abs(target - t));
        tw = { from: t, to: target, start: performance.now(), dur: STEP * k };
      }
      caption(cur());
      if (from !== cur()) nowEl.setAttribute("aria-live", autoOn() ? "off" : "polite");
      kick();
      if (reduce) render(performance.now());
    }
    const go = d => goTo(Math.round(tw ? tw.to : t) + d);
    const goIdx = i => goTo(Math.round(tw ? tw.to : t) + Math.round(wrap(i - (tw ? tw.to : t))));
    function setPaused(p) {
      paused = p;
      playB.classList.toggle("is-paused", p);
      playB.setAttribute("aria-label", T(p ? "繼續輪播" : "暫停輪播"));
      nowEl.setAttribute("aria-live", p ? "polite" : "off");
      kick();
    }
    function open(i) {
      const s = songs[i];
      if (!s) return;
      saveNavQueue(songs.map(x => x.id));
      location.hash = s.id;
    }

    // 尺寸：卡片邊長跟著舞台大小（高的 78%、寬的 30%，手機寬的 60%，最大 420）；頂欄蓋在主視覺上，跟首頁一樣往上拉
    function measure() {
      if (!hero.offsetParent) return;
      hero.style.setProperty("--hero-pull", "0px");
      const natTop = Math.round(hero.getBoundingClientRect().top + scrollY), barEl = document.getElementById("bar");
      hero.style.setProperty("--hero-pull", natTop + "px");
      if (barEl) hero.style.setProperty("--bar-h", Math.round(barEl.offsetHeight) + "px");
      hero.style.setProperty("--sbw", Math.max(0, innerWidth - document.documentElement.clientWidth) + "px");
      W = stage.clientWidth; H = stage.clientHeight;
      S = Math.round(Math.max(150, Math.min(420, H * .78, W * (W < 700 ? .6 : .3))));
      stage.style.setProperty("--s", S + "px");
      if (paper) paper.resize(W, H, S, .5, .5);
      fitBig();
      render(performance.now());
    }
    if (window.ResizeObserver) new ResizeObserver(measure).observe(stage);
    addEventListener("resize", measure);
    // 從歌曲頁回來（練完一首）時重算練過幾首
    new IntersectionObserver(([e]) => { inView = e.isIntersecting; if (inView) { progress(); measure(); kick(); } }).observe(stage);
    addEventListener("storage", e => { if (e.key === PRACTICE_KEY) progress(); });
    document.addEventListener("visibilitychange", kick);

    // 點到哪一張：算每張卡在畫面上的中心和大小，挑最前面（離正中間最近）的那張
    function hit(e) {
      const r = stage.getBoundingClientRect(), px = e.clientX - r.left, py = e.clientY - r.top, now = performance.now();
      let best = -1, ba = 9;
      for (let i = 0; i < N; i++) {
        const it = place(i, now);
        if (it.alpha < .3) continue;
        const p = paper ? paper.project(it.x, it.y, it.z) : { x: W / 2 + it.x * S, y: H / 2 - it.y * S, s: S };
        const half = p.s * it.k * (.52 - .2 * Math.min(1, it.c));
        if (Math.abs(px - p.x) < half && Math.abs(py - p.y) < half && it.a < ba) { ba = it.a; best = i; }
      }
      return best;
    }
    stage.addEventListener("pointerdown", e => {
      if (e.button !== 0) return;
      drag = { x: e.clientX, y: e.clientY, t0: t, on: false, id: e.pointerId, lt: t, lw: performance.now(), v: 0 };
    });
    stage.addEventListener("pointermove", e => {
      if (!drag) {
        if (e.pointerType !== "mouse") return;
        if (!reduce) {
          const r = stage.getBoundingClientRect();
          aim.x = Math.max(-1, Math.min(1, (e.clientX - r.left - W / 2) / (S * 1.2)));
          aim.y = Math.max(-1, Math.min(1, (e.clientY - r.top - H / 2) / (S * 1.2)));
          kick();
        }
        const i = hit(e), onCenter = i >= 0 && Math.abs(wrap(i - t)) < .3;
        stage.classList.toggle("is-hot", i >= 0);
        if (onCenter !== hovering) { hovering = onCenter; kick(); }
        return;
      }
      if (e.pointerId !== drag.id) return;
      const dx = e.clientX - drag.x, dy = e.clientY - drag.y;
      if (!drag.on) {
        if (Math.abs(dx) < 8 || Math.abs(dx) < Math.abs(dy) * .8) { if (Math.abs(dy) > 12) drag = null; return; }
        drag.on = true; drag.t0 = t; tw = null;
        try { stage.setPointerCapture(e.pointerId); } catch (err) {}
        stage.classList.add("is-drag");
      }
      const nt = drag.t0 - dx / (A * S), now = performance.now();
      drag.v = drag.v * .6 + ((nt - drag.lt) / Math.max(.001, (now - drag.lw) / 1000)) * .4;
      drag.lt = nt; drag.lw = now; t = nt;
      caption(((Math.round(t) % N) + N) % N);
      kick();
      if (reduce) render(now);
    });
    const endDrag = e => {
      if (!drag) return;
      const d = drag; drag = null;
      stage.classList.remove("is-drag");
      if (!d.on) return;
      swallowClick = true; setTimeout(() => { swallowClick = false; }, 300);
      try { if (e && e.pointerId != null && stage.hasPointerCapture(e.pointerId)) stage.releasePointerCapture(e.pointerId); } catch (err) {}
      goTo(Math.round(t + Math.max(-3, Math.min(3, d.v * .14))));
    };
    stage.addEventListener("pointerup", endDrag);
    stage.addEventListener("pointercancel", endDrag);
    stage.addEventListener("pointerleave", () => { stage.classList.remove("is-hot"); aim.x = aim.y = 0; hovering = false; kick(); });
    // 點旁邊的紙團：轉到正中間；點正中間那張：打開那首
    stage.addEventListener("click", e => {
      if (swallowClick) return;
      const i = hit(e);
      if (i < 0) return;
      if (Math.abs(wrap(i - t)) > .3) goIdx(i);
      else open(i);
    });
    // 觸控板左右滑（只認水平方向，直向滾輪照常捲頁面）
    let wheelAcc = 0, wheelAt = 0;
    stage.addEventListener("wheel", e => {
      if (Math.abs(e.deltaX) <= Math.abs(e.deltaY)) return;
      e.preventDefault();
      wheelAcc += e.deltaX;
      const now = performance.now();
      if (Math.abs(wheelAcc) > 40 && now - wheelAt > 260) { go(Math.sign(wheelAcc)); wheelAcc = 0; wheelAt = now; }
    }, { passive: false });
    // 鍵盤：左右鍵換一首，Enter 打開正中間那首，空白鍵暫停／繼續
    stage.addEventListener("keydown", e => {
      if (e.key === " ") { e.preventDefault(); setPaused(!paused); return; }
      if (e.key === "Enter") { e.preventDefault(); open(cur()); return; }
      const d = { ArrowRight: 1, ArrowLeft: -1 }[e.key];
      if (!d) return;
      e.preventDefault();
      go(d);
    });
    prevB.addEventListener("click", () => go(-1));
    nextB.addEventListener("click", () => go(1));
    playB.addEventListener("click", () => setPaused(!paused));
    // 底下的小縮圖是歌單連結：滑過或聚焦先把那首轉到正中間，點下去才打開
    let pickT = 0;
    picksEl.addEventListener("pointerover", e => {
      const a = e.target.closest("a[data-id]");
      if (!a || e.pointerType !== "mouse") return;
      clearTimeout(pickT);
      pickT = setTimeout(() => goIdx(picks.indexOf(a)), 90);
    });
    picksEl.addEventListener("pointerout", () => clearTimeout(pickT));
    picksEl.addEventListener("focusin", e => { const a = e.target.closest("a[data-id]"); if (a) goIdx(picks.indexOf(a)); });
    // 鍵盤焦點在輪播裡、滑鼠停在說明或底下的控制列上：暫停自動輪播（滑鼠點按鈕留下的焦點不算；焦點在暫停鈕上也不算，按了「繼續」就要繼續走）
    hero.addEventListener("focusin", e => {
      focused = !!e.target.closest(".sh-stage, .sh-now, .sh-dock") && e.target !== playB && e.target.matches(":focus-visible");
      kick();
    });
    hero.addEventListener("focusout", e => { if (!hero.contains(e.relatedTarget)) { focused = false; kick(); } });
    [nowEl, picksEl.parentElement].forEach(el => {
      el.addEventListener("pointerenter", e => { if (e.pointerType === "mouse") { hovering = true; kick(); } });
      el.addEventListener("pointerleave", () => { hovering = false; kick(); });
    });

    // 「看全部 N 首」：捲到下面的全部歌曲（不改網址的 #，不然會被當成歌名）
    // 「看全部 N 首」：切到「全部」再捲到清單，數字才對得上（不改網址的 #，不然會被當成歌名）
    if (allEl) allEl.addEventListener("click", e => {
      const box = document.getElementById("songs");
      if (!box) return;
      e.preventDefault();
      const chip = box.querySelector('[data-f="all"]');
      if (chip && chip.getAttribute("aria-pressed") !== "true") chip.click();
      box.scrollIntoView({ behavior: reduce ? "auto" : "smooth", block: "start" });
    });

    setPaused(paused);
    progress();
    caption(cur());
    measure();
    kick();
    // 背面的小抄等字型載好再畫，不然會用到後備字型
    if (paper) (document.fonts ? document.fonts.ready : Promise.resolve()).then(() => songs.forEach((s, i) => paper.setBack(i, sheet(s, i))));
  }

  if (!PAGE_SONG) ensureHomeReady();

  // 圖示說明：只列清單裡用得到的動作
  const usedActs = new Set(SONGS.flatMap(s => s.acts.filter(a => a !== "listen")));
  const homeLegendEl = document.getElementById("homeLegend");
  if (homeLegendEl) homeLegendEl.innerHTML = Object.keys(ACT).filter(a => usedActs.has(a))
    .map(a => `<span class="a-${a}">${icon(a)}${ACT[a].name}</span>`).join("");

  // ── 頂欄：一往下捲就變半透明；主視覺與歌單搜尋框都離開視野後才顯示頂欄搜尋鈕 ──
  const bar = document.getElementById("bar"), heroSearch = document.getElementById("heroSearch");
  const isElInView = el => {
    if (!el) return false;
    const r = el.getBoundingClientRect();
    return r.bottom > bar.offsetHeight + 8 && r.top < innerHeight - 8;
  };
  let barTick = 0;
  function syncBar() {
    barTick = 0;
    const stuck = scrollY > 4;
    let hideSearch = true;
    if (barSearchBtn && !homeEl.hidden) {
      const barH = bar.offsetHeight, ih = innerHeight;
      const inView = el => {
        if (!el) return false;
        const r = el.getBoundingClientRect();
        return r.bottom > barH + 8 && r.top < ih - 8;
      };
      hideSearch = inView(heroSearch) || inView(listSearch);
    }
    bar.classList.toggle("is-stuck", stuck);
    if (barSearchBtn) barSearchBtn.hidden = hideSearch;
  }
  const onBarScrollOrResize = () => { if (!barTick) barTick = requestAnimationFrame(syncBar); };
  addEventListener("scroll", onBarScrollOrResize, { passive: true });
  addEventListener("resize", onBarScrollOrResize, { passive: true });
  if (barSearchBtn) {
    barSearchBtn.addEventListener("click", () => {
      // 首頁沒有歌單：回到最上面用主視覺的搜尋欄
      if (!songsSec) { scrollTo({ top: 0, behavior: reduce ? "auto" : "smooth" }); if (q) q.focus({ preventScroll: true }); return; }
      songsSec.scrollIntoView({ block: "start", behavior: reduce ? "auto" : "smooth" });
      if (listQ) listQ.focus({ preventScroll: true });
    });
  }
  syncBar();

  // ── 共用外殼（js/shell.js）：下拉選單、外觀主題切換、PenlightSync 系統偵測 ──
  let pip = null;
  let nextUpState = null;
  const shellMenus = SHELL.initMenus({
    onOpen: m => { if (m.btn.id === "barMenuBtn") loadLampRelease(); },
    onEscapeNoneOpen: ev => {
      if (nextUpState) { ev.stopPropagation(); cancelNextUp(); }
    }
  });
  const shellTheme = SHELL.initTheme({
    onApply: () => { if (pip) pip.syncState(); },
    onPick: apply => transition(apply, "vt-theme")
  });
  const syncThemeColor = shellTheme.syncThemeColor;

  // ── 手燈 App 下載（PenlightSync）：依作業系統留對應下載鈕，打開選單時才抓最新版本 ──
  const lampDlWinLink = document.getElementById("lampDlWinLink"), lampDlMacLink = document.getElementById("lampDlMacLink");
  const lampDlWinDesc = document.getElementById("lampDlWinDesc"), lampDlMacDesc = document.getElementById("lampDlMacDesc");
  SHELL.initLampOs({
    onDownload: os => toast(T("✨ 已開始下載 PenlightSync {0} 版！", os === "mac" ? "macOS" : "Windows"))
  });
  const LAMP_RELEASE_KEY = "penlight-sync-release-v1";
  const LAMP_DL_PREFIX = "https://github.com/Gcree/penlight-sync/releases/download/";
  let lampReleaseLoaded = false;
  function applyLampRelease(data) {
    if (!data || !Array.isArray(data.assets)) return;
    const tag = typeof data.tag_name === "string" ? data.tag_name : "";
    const fill = (re, link, desc) => {
      if (!link || !desc) return;
      const asset = data.assets.find(a => a && typeof a.name === "string" && re.test(a.name) && typeof a.browser_download_url === "string" && a.browser_download_url.startsWith(LAMP_DL_PREFIX));
      if (!asset) return;
      link.href = asset.browser_download_url;
      desc.textContent = `${tag ? `${tag}・` : ""}${(asset.size / 1048576).toFixed(1)} MB`;
    };
    fill(/win/i, lampDlWinLink, lampDlWinDesc);
    fill(/mac/i, lampDlMacLink, lampDlMacDesc);
  }
  function loadLampRelease() {
    if (lampReleaseLoaded) return;
    lampReleaseLoaded = true;
    try {
      const cached = JSON.parse(session.get(LAMP_RELEASE_KEY) || "null");
      if (cached && typeof cached === "object" && typeof cached.ts === "number" && Date.now() - cached.ts < 3600000 && cached.data) {
        applyLampRelease(cached.data);
        return;
      }
    } catch (e) {}
    fetch("https://api.github.com/repos/Gcree/penlight-sync/releases/latest")
      .then(r => r.ok ? r.json() : null)
      .then(data => {
        if (!data || !Array.isArray(data.assets)) return;
        applyLampRelease(data);
        session.set(LAMP_RELEASE_KEY, JSON.stringify({
          ts: Date.now(),
          data: {
            tag_name: data.tag_name,
            assets: data.assets.map(a => ({ name: a.name, size: a.size, browser_download_url: a.browser_download_url }))
          }
        }));
      })
      .catch(() => { lampReleaseLoaded = false; });
  }

  // ── 加入主畫面 Toast（PWA Install Toast） ──
  const pwaToast = document.getElementById("pwaToast");
  const pwaToastText = document.getElementById("pwaToastText");
  const pwaActionBtn = document.getElementById("pwaActionBtn");
  const pwaXBtn = document.getElementById("pwaXBtn");
  const pwaInstallBtn = document.getElementById("pwaInstallBtn");
  const toolInstallBtn = document.getElementById("toolInstallBtn");

  let deferredInstallPrompt = null;
  let pwaToastTimer = 0;
  let pwaToastMode = "install";
  const isPWA = window.matchMedia("(display-mode: standalone)").matches || window.navigator.standalone === true;

  window.addEventListener("beforeinstallprompt", ev => {
    ev.preventDefault();
    deferredInstallPrompt = ev;
  });

  window.addEventListener("appinstalled", () => {
    deferredInstallPrompt = null;
    hidePwaToast();
    toast(T("✨ 已成功加入主畫面！"));
  });

  function showPwaToast(autoDismiss = 8000) {
    if (!pwaToast || isPWA) return;
    pwaToastMode = "install";
    clearTimeout(pwaToastTimer);
    pwaToast.hidden = false;
    pwaToastText.textContent = T("將網站加到主畫面練習？");
    pwaActionBtn.textContent = T("加入主畫面");
    pwaActionBtn.hidden = false;
    pwaXBtn.hidden = false;

    requestAnimationFrame(() => {
      pwaToast.classList.add("show");
    });

    if (autoDismiss > 0) {
      pwaToastTimer = setTimeout(() => hidePwaToast(false), autoDismiss);
    }
  }

  function showUpdateToast() {
    if (!pwaToast) return;
    pwaToastMode = "update";
    clearTimeout(pwaToastTimer);
    pwaToast.hidden = false;
    pwaToastText.textContent = T("網站已更新到最新版");
    pwaActionBtn.textContent = T("重新整理");
    pwaActionBtn.hidden = false;
    pwaXBtn.hidden = false;

    requestAnimationFrame(() => {
      pwaToast.classList.add("show");
    });

    pwaToastTimer = setTimeout(() => hidePwaToast(false), 10000);
  }

  function hidePwaToast(recordDismiss = false) {
    if (!pwaToast) return;
    clearTimeout(pwaToastTimer);
    pwaToast.classList.remove("show");
    setTimeout(() => {
      if (!pwaToast.classList.contains("show")) pwaToast.hidden = true;
    }, 240);
    if (recordDismiss) {
      store.set("install-dismissed", String(Date.now()));
    }
  }

  function handlePwaInstall() {
    clearTimeout(pwaToastTimer);
    if (pwaToastMode === "update") {
      location.reload();
      return;
    }
    const isIOS = /iphone|ipad|ipod/i.test(navigator.userAgent || "") || (navigator.platform === "MacIntel" && navigator.maxTouchPoints > 1);

    if (pwaActionBtn.textContent === T("知道了")) {
      hidePwaToast(true);
      return;
    }

    if (deferredInstallPrompt) {
      deferredInstallPrompt.prompt();
      deferredInstallPrompt.userChoice.then(choice => {
        if (choice.outcome === "accepted") {
          pwaToastText.textContent = T("✨ 正在加入主畫面…");
          pwaActionBtn.hidden = true;
          pwaXBtn.hidden = true;
          pwaToastTimer = setTimeout(() => hidePwaToast(true), 2000);
        } else {
          hidePwaToast(true);
        }
        deferredInstallPrompt = null;
      });
      return;
    }

    if (isIOS) {
      pwaToastText.innerHTML = T("請點瀏覽器的<b>分享</b>按鈕，再選<b>「加入主畫面」</b>");
      pwaActionBtn.textContent = T("知道了");
      pwaToastTimer = setTimeout(() => hidePwaToast(true), 6000);
      return;
    }

    if (isPWA) {
      pwaToastText.textContent = T("目前已在主畫面 App 模式下開啟囉！");
      pwaActionBtn.hidden = true;
      pwaToastTimer = setTimeout(() => hidePwaToast(false), 2600);
      return;
    }

    // 一般桌面瀏覽器
    pwaToastText.textContent = T("請點網址列右側 ⊕ 或選單選擇加入主畫面");
    pwaActionBtn.hidden = true;
    pwaToastTimer = setTimeout(() => hidePwaToast(true), 3500);
  }

  if (pwaActionBtn) {
    pwaActionBtn.addEventListener("click", handlePwaInstall);
  }
  if (pwaXBtn) {
    pwaXBtn.addEventListener("click", () => hidePwaToast(pwaToastMode === "install"));
  }
  if (pwaInstallBtn) {
    pwaInstallBtn.addEventListener("click", () => {
      if (isPWA) toast(T("目前已在主畫面 App 模式下開啟囉！"));
      else { showPwaToast(0); handlePwaInstall(); }
    });
  }
  if (toolInstallBtn) {
    toolInstallBtn.addEventListener("click", () => {
      if (isPWA) toast(T("目前已在主畫面 App 模式下開啟囉！"));
      else { showPwaToast(0); handlePwaInstall(); }
    });
  }

  // 第一次造訪或超過 7 天：主動提示 toast。只在首頁提示（不遮擋歌詞），而且等主視覺的搜尋欄捲出畫面才出來，
  // 不然提示會剛好蓋在搜尋欄和「練這首」按鈕上；載入後至少等 2.5 秒
  if (!isPWA) {
    const dismissedTime = parseInt(store.get("install-dismissed") || "0", 10);
    const oneWeek = 7 * 24 * 60 * 60 * 1000;
    const heroSearchWrap = document.getElementById("heroSearchWrap");
    if (heroSearchWrap && (!dismissedTime || (Date.now() - dismissedTime > oneWeek))) {
      setTimeout(() => {
        const io = new IntersectionObserver(([e]) => {
          if (e.isIntersecting || homeV.hidden || document.body.classList.contains("on-song")) return;
          io.disconnect();
          showPwaToast(8000);
        });
        io.observe(heroSearchWrap);
      }, 2500);
    }
  }

  // ── 歌曲頁 ──
  const box = document.getElementById("lines"), legend = document.getElementById("legend");
  const sTitleEl = document.getElementById("sTitle"), mvEl = document.querySelector("#song .mv");
  // 在歌曲獨立頁（song/<id>/）上切歌：網址換成那首的獨立頁，不重新載入整頁；從首頁進來的（#id）照舊用 #
  const backBtn = document.querySelector(".songbar a.ib");
  const getEntryReturnUrl = () => {
    if (!document.referrer) return "";
    try {
      const ref = new URL(document.referrer);
      if (ref.origin !== location.origin) return "";
      const here = new URL(location.href);
      if (ref.pathname === here.pathname && ref.search === here.search && ref.hash === here.hash) return "";
      return ref.href;
    } catch (e) { return ""; }
  };
  const entryReturnUrl = getEntryReturnUrl();
  let enteredSongFromHome = false;
  let songNavDepth = 0;
  function syncBackBtn() {
    if (!backBtn) return;
    if (!enteredSongFromHome && entryReturnUrl) {
      backBtn.href = entryReturnUrl;
      backBtn.setAttribute("aria-label", T("返回上一頁"));
    } else {
      // 從首頁主視覺開的歌回首頁；歌曲練習頁、歌曲頁回歌單（songs/）
      backBtn.href = PAGE_KIND === "home" ? "./" : "songs/";
      backBtn.setAttribute("aria-label", T(PAGE_KIND === "home" ? "回首頁" : "回歌曲清單"));
    }
  }
  syncBackBtn();
  const pathSong = () => { const m = location.pathname.match(/\/song\/([^/]+)\/?$/); return m && BY[m[1]] ? m[1] : ""; };
  // 首頁、歌曲練習頁在同一頁換 #；songs/ 有 <base href="../">，要寫成完整路徑才不會連到首頁
  const songHref = id => (PAGE_SONG ? `song/${id}/` : PAGE_KIND === "songs" ? hereHash("#" + id) : "#" + id);
  let lastPath = location.pathname;
  function goSong(id, dir) {
    if (!id) return;
    const cls = dir === "next" ? "vt-song-next" : dir === "prev" ? "vt-song-prev" : "";
    if (!PAGE_SONG) { pendingSongDir = dir || ""; location.hash = id; return; }
    history.pushState(null, "", new URL(`song/${id}/`, document.baseURI));
    lastPath = location.pathname;
    transition(route, cls);
  }
  // 上一頁、下一頁：路徑變了才換歌（只換 # 的交給 hashchange）
  addEventListener("popstate", () => { if (location.pathname === lastPath) return; lastPath = location.pathname; transition(route); });
  ["prevSong", "nextSong"].forEach(k => document.getElementById(k).addEventListener("click", ev => {
    const a = ev.currentTarget, dir = k === "nextSong" ? "next" : "prev";
    if (!a.getAttribute("href") || ev.metaKey || ev.ctrlKey || ev.shiftKey || ev.altKey || ev.button !== 0) return;
    if (!PAGE_SONG) { pendingSongDir = dir; return; }
    ev.preventDefault();
    goSong(getSongIdFromEl(a), dir);
  }));
  let LINES = [], TAGGED = false, lineEls = [], curLine = -1, curKey = "", lastCueNextHtml = "", lastTrackPct = -1, maxLitLine = -1;
  let frameId = 0;
  function ensureFrame() { if (!songV.hidden && S && !frameId) frameId = requestAnimationFrame(frame); }
  function stopFrame() { if (frameId) { cancelAnimationFrame(frameId); frameId = 0; } }
  document.addEventListener("visibilitychange", () => { if (!document.hidden && !songV.hidden && S && isPlaying()) ensureFrame(); });

  // 歌詞捲動：自己做 0.26 秒先快後慢的動畫，把目前這行放到框的正中央；新的一行來了就從現在位置接著捲，不會疊在一起
  // 歌詞在唱到的那一刻亮起，不提前（提前會覺得歌詞比音樂快）
  const sc = document.getElementById("lyScroll");
  // 手機直拿：整頁捲動，不在歌詞框裡捲（Safari 要整頁捲動才會把網址列、工具列縮小）；歌曲切換列和 MV 黏在上面，歌詞從下面捲過去
  const pageScrollMq = matchMedia("(max-width: 900px) and (min-height: 501px)");
  const pageScroll = () => pageScrollMq.matches;
  // 歌曲切換列：往下捲（含自動捲歌詞）就收起來讓位給歌詞，往上滑一點、或回到最上面就出來，換歌不用捲回頂端
  const songBarEl = document.querySelector("#song .songbar");
  const setBar = hide => document.body.classList.toggle("songbar-hidden", hide);
  let lastY = scrollY;
  addEventListener("scroll", () => {
    const y = scrollY, d = y - lastY;
    lastY = y;
    if (!pageScroll() || !document.body.classList.contains("on-song")) { if (document.body.classList.contains("songbar-hidden")) setBar(false); return; }
    if (y < 40) setBar(false);
    else if (d > 4) setBar(true);
    else if (d < -4 && glideId === null) setBar(false);
  }, { passive: true });
  const getTop = () => pageScroll() ? scrollY : sc.scrollTop;
  const setTop = v => { if (pageScroll()) scrollTo({ top: v, behavior: "instant" }); else sc.scrollTop = v; };
  let glideId = null, holdUntil = 0;
  function glide(to) {
    if (glideId !== null) cancelAnimationFrame(glideId);
    glideId = null;
    if (reduce) { setTop(to); return; }
    const from = getTop(), d = to - from, t0 = performance.now();
    const step = ms => { const k = Math.min(1, (ms - t0) / 260); setTop(from + d * (1 - Math.pow(1 - k, 3))); glideId = k < 1 ? requestAnimationFrame(step) : null; };
    glideId = requestAnimationFrame(step);
  }
  // 整頁捲動時看得到歌詞的範圍：黏在上面的 MV 下緣（切換列收起來時 MV 往上補位），到底部工具列上緣
  function pageView(barHidden) {
    const left = document.querySelector("#song .left"), dock = document.getElementById("dock");
    const top = (parseFloat(getComputedStyle(songBarEl).top) || 0) + (barHidden ? 0 : songBarEl.offsetHeight) + left.offsetHeight;
    const dockTop = dock ? dock.getBoundingClientRect().top : innerHeight;
    return { top, h: Math.max(0, Math.min(innerHeight, dockTop) - top) };
  }
  let follow = true;
  const followBtn = document.getElementById("followBtn");
  function setFollow(on) {
    follow = !!on;
    if (followBtn) followBtn.hidden = follow || !OPT.scroll || curLine < 0;
    if (follow) {
      holdUntil = 0;
      if (curLine >= 0 && lineEls[curLine]) centerLine(lineEls[curLine]);
    }
  }
  if (followBtn) followBtn.addEventListener("click", () => setFollow(true));
  function centerLine(el) {
    if (!el || !el.offsetParent || !follow || performance.now() < holdUntil) return;
    const r = el.getBoundingClientRect();
    let to;
    if (pageScroll()) {
      // 先照「切換列收起來」算；算出來還在頁首附近，就讓切換列留著再算一次
      const root = document.scrollingElement || document.documentElement, max = root.scrollHeight - innerHeight;
      const at = v => Math.max(0, Math.min(max, scrollY + r.top - v.top - (v.h - r.height) / 2));
      to = at(pageView(true));
      if (to < 40) to = at(pageView(false));
      setBar(to >= 40);
    } else {
      const b = sc.getBoundingClientRect();
      to = Math.max(0, Math.min(sc.scrollHeight - sc.clientHeight, sc.scrollTop + r.top - b.top - (sc.clientHeight - r.height) / 2));
    }
    if (Math.abs(to - getTop()) >= 4) glide(to);
  }
  // 自己滑歌詞時暫停自動捲動不跟手指搶；播放中滑開則浮出「回到目前這句」膠囊
  let userScrollTimer = null;
  ["wheel", "touchmove"].forEach(ev => addEventListener(ev, e => {
    if (!pageScroll() && !sc.contains(e.target)) return;
    if (e.target && e.target.closest && e.target.closest(".dock, .sheet, dialog, .songbar")) return;
    holdUntil = performance.now() + 3000;
    if (follow && isPlaying() && OPT.scroll && curLine >= 0) {
      setFollow(false);
    }
    sc.classList.add("user-scrolling");
    clearTimeout(userScrollTimer);
    userScrollTimer = setTimeout(() => { sc.classList.remove("user-scrolling"); }, 1500);
    if (glideId !== null) { cancelAnimationFrame(glideId); glideId = null; }
  }, { passive: true }));
  // 底部留半個框的空白，最後幾行也能捲到中間
  const padEnd = () => {
    const half = LINES.length ? Math.round((pageScroll() ? innerHeight : sc.clientHeight) / 2) + "px" : "";
    sc.style.paddingBottom = pageScroll() ? "" : half;
    if (songBarEl.offsetHeight) document.getElementById("song").style.setProperty("--songbar-h", songBarEl.offsetHeight + "px");
  };
  addEventListener("resize", padEnd);

  const getBuiltinSong = (id, source = (typeof currentVideoSource === "function" ? currentVideoSource(S) : "mv")) => {
    if (source === "live" && LY_LIVE[id]) return LY_LIVE[id];
    return LY[id] || null;
  };
  // 內建歌詞：動作只看每行的 acts，依 じゅん🌝ぴ 的 note 整理
  function parseBuiltin(builtin) {
    const lines = (builtin.lyrics || []).map(item => ({
      t: +item.time || 0,
      dur: item.duration != null && +item.duration > 0 ? +item.duration : null,
      ja: (j => (j && isNote(j) ? T(j) : j))(String(item.jp || "").trim()) || null,
      ro: String(item.ro || "").trim() || null,
      zh: String(subLine(item)).trim() || null,
      acts: S.hold ? [] : (item.acts || []).filter(a => ACT[a] && a !== "listen"),
      listen: S.hold ? false : (item.acts || []).includes("listen"),
      sing: S.hold ? [] : item.sing || [],
      call: S.hold ? null : (item.call ? T(item.call) : null)
    }));
    return lines.sort((a, b) => a.t - b.t);
  }
  function loadSongData(source = (typeof currentVideoSource === "function" ? currentVideoSource(S) : "mv")) {
    const builtin = getBuiltinSong(S.id, source);
    LINES = builtin && builtin.lyrics ? parseBuiltin(builtin) : [];
    TAGGED = LINES.some(l => l.acts.length);
  }
  function lineEnd(i, fallback = DUR()) {
    const l = LINES[i];
    if (!l) return fallback;
    const next = LINES[i + 1] ? LINES[i + 1].t : fallback;
    return l.dur != null ? Math.min(next, l.t + l.dur) : next;
  }
  function lastStartedAt(t) {
    let k = -1;
    for (let i = 0; i < LINES.length; i++) { if (t >= LINES[i].t) k = i; else break; }
    return k;
  }
  const nextIdxAt = t => lastStartedAt(t) + 1;
  function lineAt(t) {
    const k = lastStartedAt(t);
    if (k < 0) return -1;
    const l = LINES[k];
    if (l.dur != null && t >= l.t + l.dur) return -1;
    return k;
  }

  // 假名：歌詞裡寫「漢字(かな)」就會標在漢字上方；每個字包成 .k 給卡拉OK與字體飛入動畫用
  // sung 是觀眾要唱的字，取最後一次出現的位置（Ado 先唱、觀眾接時，觀眾在後面）
  function jaHTML(txt, sung = []) {
    if (SHARED.jaHTML) return SHARED.jaHTML(txt, sung);
    const out = [], re = /([\u4e00-\u9fff々〆ヵヶ]+)[(（]([\u3040-\u30ffー]+)[)）]/g, hit = new Set();
    sung.forEach(w => { const i = txt.lastIndexOf(w); if (i >= 0) for (let j = i; j < i + w.length; j++) hit.add(j); });
    // 英文、數字連在一起的字包成一組（.kw），一個單字不會被拆到兩行
    let kIndex = 0, word = [];
    const flush = () => { if (word.length) out.push(word.length > 1 ? `<span class="kw">${word.join("")}</span>` : word[0]); word = []; };
    const k = (i, html, latin) => {
      const rot = (((kIndex * 7) % 15) - 7).toFixed(1) + "deg";
      const span = `<span class="k${hit.has(i) ? " sung" : ""}" style="--i:${kIndex++};--rot:${rot}">${html}</span>`;
      if (latin) word.push(span); else { flush(); out.push(span); }
    };
    const chars = (str, at) => { for (const c of str) { k(at, esc(c), /[A-Za-z0-9'’!?,.\-]/.test(c)); at += c.length; } };
    let last = 0, m;
    while ((m = re.exec(txt))) { chars(txt.slice(last, m.index), last); k(m.index, `<ruby>${esc(m[1])}<rt>${esc(m[2])}</rt></ruby>`); last = re.lastIndex; }
    chars(txt.slice(last), last);
    flush();
    return out.join("");
  }
  // 歌詞列事件委派：整份歌詞只綁一組 click / keydown，避免每行建立獨立監聽器
  box.addEventListener("click", ev => {
    const loopBtn = ev.target.closest(".ln-loop");
    if (loopBtn) {
      ev.stopPropagation();
      const ln = loopBtn.closest(".ln[data-idx]");
      if (!ln) return;
      const i = +ln.dataset.idx;
      if (LOOP && LOOP.a === i && LOOP.b === i) clearLoop(true);
      else setLoop(i);
      return;
    }
    const ln = ev.target.closest(".ln[data-idx]");
    if (ln) { lineTap(+ln.dataset.idx); return; }
    const gap = ev.target.closest(".gap-node[data-jump-to]");
    if (gap) seek(+gap.dataset.jumpTo);
  });
  box.addEventListener("keydown", ev => {
    if (ev.key !== "Enter" && ev.key !== " ") return;
    if (ev.target.closest(".ln-loop")) return;
    const ln = ev.target.closest(".ln[data-idx]");
    if (ln) { ev.preventDefault(); lineTap(+ln.dataset.idx); return; }
    const gap = ev.target.closest(".gap-node[data-jump-to]");
    if (gap) { ev.preventDefault(); seek(+gap.dataset.jumpTo); }
  });

  function renderLines(lyFailed = false) {
    // 歌詞換了（換歌、切 MV／Live）：提示框下半部的時間軸重畫、重新看放不放得下
    clearRippleTimers();
    maxLitLine = -1;
    lastCueNextHtml = "";
    lastTrackPct = -1;
    queueMicrotask(() => { trackSig = null; upHtml = ""; fitCueMore(); });
    if (!lyHave(S) && !lyFailed) {
      // 歌曲獨立頁已由建置預渲染靜態歌詞：等待 JSON 時保留畫面不閃爍、不造成 CLS
      if (S.id === PAGE_SONG && box.children.length > 0 && !box.querySelector(".empty.is-loading")) return;
      box.innerHTML = `<div class="empty is-loading">${SHARED.alertArt.cameo("phones")}<span>${T("正在載入歌詞…")}</span></div>`;
      legend.innerHTML = ""; legend.hidden = true; SING = []; singJump.hidden = true;
      return;
    }
    lyRenderedKey = `${S.id}:${currentVideoSource(S)}`;
    box.innerHTML = "";
    const lyricsTapHint = document.getElementById("lyricsTapHint");
    if (lyricsTapHint) lyricsTapHint.hidden = !LINES.length;
    if (!LINES.length) {
      box.innerHTML = `<div class="empty">${SHARED.alertArt.cameo("notes")}<b>${T("這首還沒有逐行時間軸")}</b>${S.tips.length ? `<ul class="summary">${S.tips.map(t => `<li>${esc(t)}</li>`).join("")}</ul><span>${T("先邊看 MV 邊照上面的重點練。")}</span>` : `<span>${T("應援還在整理，先看 MV 熟悉旋律，副歌跟著現場氣氛就好。")}</span>`}<span>${T('歌詞請看<a href="{0}" target="_blank" rel="noopener">歌ネット的正版歌詞頁</a>。', S.ut)}</span></div>`;
      legend.innerHTML = ""; legend.hidden = true; SING = []; singJump.hidden = true; setTop(0); padEnd(); return;
    }
    const LOOP_ICO = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M17 2l4 4-4 4M3 11V9a3 3 0 0 1 3-3h15M7 22l-4-4 4-4M21 13v2a3 3 0 0 1-3 3H3"/></svg>';
    const loopLabel = esc(T("重複這句"));
    const isGapLine = l => !!(l && l.ja && isNote(l.ja) && /(間奏|前奏|尾奏|イントロ|アウトロ|Intro|Interlude|Outro)/i.test(l.ja));
    const estEndOf = (i, nextT) => {
      const l = LINES[i];
      if (!l) return 0;
      if (l.dur != null) return Math.min(nextT, l.t + l.dur);
      if (isGapLine(l)) return nextT;
      const plain = (l.ja || "").replace(/[（(][^）)]+[）)]/g, "").trim();
      const est = Math.min(6.0, Math.max(2.6, plain.length * 0.28));
      return Math.min(nextT, l.t + est);
    };
    // 間奏倒數：短過門（<= GAP_SHORT 秒）用 4 格節拍燈抓起拍，長間奏用進度條；尾端預告下一個動作的顏色和圖示
    const gapInner = (start, end, ni) => {
      const nl = LINES[ni], m = nl && nl.acts.length ? gapActOf(nl) : "", nx = m && m !== "listen" ? m : "";
      return `<span class="gap-badge"><span class="gap-note" aria-hidden="true">♪</span><b>${Math.max(1, Math.ceil(end - start))}</b></span>`
        + (end - start <= GAP_SHORT ? `<span class="gap-beats${nx ? " a-" + nx : ""}" aria-hidden="true"><i></i><i></i><i></i><i></i></span>` : `<span class="gap-track" aria-hidden="true"><i></i></span>`)
        + (nx ? `<span class="gap-next a-${nx}" title="${esc(cueLabel(nl))}"><svg aria-hidden="true"><use href="#${ACT[nx].icon}"/></svg></span>` : "");
    };
    const makeGapEl = (start, end, jumpTo, ni = -1) => {
      const gEl = document.createElement("div");
      gEl.className = "gap-node";
      gEl.setAttribute("role", "button");
      gEl.tabIndex = 0;
      gEl.dataset.gapStart = String(start);
      gEl.dataset.gapEnd = String(end);
      gEl.dataset.next = String(ni);
      gEl.dataset.jumpTo = String(Math.max(0, jumpTo));
      gEl.innerHTML = gapInner(start, end, ni);
      return gEl;
    };
    const songDur = (getBuiltinSong(S.id) && +getBuiltinSong(S.id).duration) || DUR() || 0;
    const frag = document.createDocumentFragment();
    LINES.forEach((l, i) => {
      const el = document.createElement("div");
      const m = lineAct(l);
      const actKey = l.acts.join(",");
      const samePrev = !!actKey && i > 0 && LINES[i - 1].acts.join(",") === actKey;
      const sameNext = !!actKey && i + 1 < LINES.length && LINES[i + 1].acts.join(",") === actKey;
      const cueCls = actKey ? `${samePrev ? " cue-cont" : " cue-start"}${sameNext ? "" : " cue-end"}` : "";
      const nextT = LINES[i + 1] ? LINES[i + 1].t : Math.max(l.t + 4, songDur);
      const explicitGap = isGapLine(l);
      el.className = "ln" + (m ? " a-" + m : "") + (l.acts.includes("sing") ? " sing" : "") + cueCls + (explicitGap ? " gap-node is-gap-line" : "");
      el.dataset.idx = String(i);
      if (explicitGap) { el.tabIndex = 0; el.setAttribute("role", "button"); }
      const ja = l.ja ? jaHTML(l.ja, l.sing) : `<span class="ph">${T("日文歌詞（{0}）", fmt(l.t))}</span>`;
      const roHtml = l.ro && LANG !== "en"
        ? `<div class="ro" aria-hidden="true">${l.ro.split(/\s+/).filter(Boolean).map(w => `<span class="rw">${esc(w)}</span>`).join(" ")}</div>`
        : "";
      const zh = l.zh ? esc(l.zh) : (l.ja || LANG !== "zh" ? "" : `<span class="ph">中譯</span>`);
      // 喊聲標籤只放在同一句喊聲的第一行
      let callHtml = "";
      if (l.call && !(i && LINES[i - 1].call === l.call)) {
        if (isOffbeat(l.call)) {
          callHtml = `<span class="call call-offbeat"><svg class="ico-clap"><use href="#i-clap"/></svg><span class="call-txt">${T("反拍拍手")}</span><span class="call-rhythm"><b>${T("空")}</b><i>${T("拍")}</i><b>${T("空")}</b><i>${T("拍")}</i></span></span>`;
        } else {
          callHtml = `<span class="call">${esc(l.call)}</span>`;
        }
      }
      // 行內間奏倒數節點：前奏（>= 3 秒）或兩句間未標（間奏）但有 >= 4 秒器樂空檔時自動嵌入
      if (!explicitGap) {
        const prevEnd = i > 0 ? estEndOf(i - 1, l.t) : 0;
        const gapDur = l.t - prevEnd;
        const minGap = i === 0 ? 3.0 : 4.0;
        if (gapDur >= minGap) {
          frag.appendChild(makeGapEl(prevEnd, l.t, l.t - 2, i));
        }
      }
      // 連續相同應援動作只在第一句顯示動作圖示，避免每行重複洗版
      const actsHtml = l.acts.length && !samePrev ? `<div class="acts">${l.acts.map(icon).join("")}</div>` : "";
      if (explicitGap) {
        const ni = l.acts.length ? -1 : i + 1;
        el.dataset.gapStart = String(l.t);
        el.dataset.gapEnd = String(nextT);
        el.dataset.next = String(ni);
        el.innerHTML = `${gapInner(l.t, nextT, ni)}${actsHtml}${callHtml}`;
      } else {
        el.innerHTML = `<div class="ja" lang="ja" role="button" tabindex="0">${ja}</div>${roHtml}${zh ? `<div class="zh">${zh}</div>` : ""}${actsHtml}${callHtml}<button type="button" class="ln-loop" aria-label="${loopLabel}" title="${loopLabel}">${LOOP_ICO}</button>`;
      }
      frag.appendChild(el);
    });
    // 尾奏倒數節點：最後一句唱完距離歌曲結束還有 >= 4.5 秒時補上尾奏倒數
    if (LINES.length && songDur > 0) {
      const lastIdx = LINES.length - 1;
      if (!isGapLine(LINES[lastIdx])) {
        const lastEnd = estEndOf(lastIdx, songDur);
        if (songDur - lastEnd >= 4.5) {
          frag.appendChild(makeGapEl(lastEnd, songDur, lastEnd));
        }
      }
    }
    box.appendChild(frag);
    lineEls = [...box.querySelectorAll(".ln")];
    lineEls.forEach(el => {
      el._ks = [...el.querySelectorAll(".k")];
      el._rws = [...el.querySelectorAll(".rw")];
      el._lastLit = 0;
      el._lastRoLit = 0;
      el._wordTimings = null;
      el._sungStarts = null;
    });
    gapEls = [...box.querySelectorAll(".gap-node")].map(el => ({
      el, secEl: el.querySelector("b"), fillEl: el.querySelector(".gap-track i"), cells: [...el.querySelectorAll(".gap-beats i")],
      start: +el.dataset.gapStart, end: +el.dataset.gapEnd, dur: Math.max(0.5, +el.dataset.gapEnd - +el.dataset.gapStart),
      next: el.dataset.next != null ? +el.dataset.next : -1,
      _state: -1, _lastSec: -1, _lastLit: -1
    }));
    gapEls.forEach(g => { g.short = g.end - g.start <= GAP_SHORT; });
    curGap = -1;
    clearLoop();
    setFollow(true);
    curLine = -1; box.classList.remove("has-now");
    const used = new Set(LINES.flatMap(l => l.acts));
    focusAct = "";
    const legendActs = Object.keys(ACT).filter(a => used.has(a));
    legend.innerHTML = legendActs.map(a => `<button class="a-${a}" data-act="${a}" aria-pressed="false" title="${esc(T("只亮出要{0}的句子", ACT[a].name))}"><i></i>${ACT[a].name}</button>`).join("");
    legend.hidden = legendActs.length === 0;
    SING = LINES.filter((l, i) => l.acts.includes("sing") && !(i && LINES[i - 1].acts.includes("sing"))).map(l => l.t);
    singJump.hidden = !SING.length;
    document.querySelectorAll("[data-sing-only]").forEach(b => { if (b !== singOnly) b.hidden = !SING.length; });
    setTop(0); holdUntil = 0; padEnd();
    if (karaokeTiming && S && karaokeTiming.songId === S.id) {
      applyKaraokeTimingToDom(S);
    }
  }

  // ── 卡拉 OK 逐字時間整合（按需動態載入 karaoke-sources.js，避免首頁與歌單頁初始解析開銷） ──
  let karaokeTiming = null;
  let karaokeLoadSeq = 0;
  let karaokeLoadingId = null;
  let karaokeApiPromise = null;
  let lastUpdateT = -1;

  function ensureKaraokeSources() {
    if (window.KARAOKE_SOURCES) return Promise.resolve(window.KARAOKE_SOURCES);
    if (karaokeApiPromise) return karaokeApiPromise;
    const kv = document.documentElement.dataset.karaoke || "dev";
    karaokeApiPromise = new Promise(resolve => {
      const sc = document.createElement("script");
      sc.src = `${ROOT}karaoke-sources.js?v=${encodeURIComponent(kv)}`;
      sc.async = true;
      sc.onload = () => resolve(window.KARAOKE_SOURCES || null);
      sc.onerror = () => { karaokeApiPromise = null; resolve(null); };
      document.head.appendChild(sc);
    });
    return karaokeApiPromise;
  }

  function applyKaraokeTimingToDom(song) {
    if (!song || !lineEls.length || !LINES.length) return;
    const api = window.KARAOKE_SOURCES;
    lineEls.forEach((el, i) => {
      const lineData = LINES[i];
      if (!lineData) return;
      const timedLine = karaokeTiming && karaokeTiming.lines && karaokeTiming.lines[i];
      const ks = el._ks || (el._ks = [...el.querySelectorAll(".k")]);
      if (!ks.length) return;

      if (timedLine && timedLine.granularity === "word" && Array.isArray(timedLine.words) && timedLine.words.length && api && typeof api.mapUnitsToWords === "function") {
        const units = api.extractUnits(lineData.ja || "");
        const nextTime = lineEnd(i, lineData.t + 4);
        const mapped = api.mapUnitsToWords(units, timedLine.words, lineData.t, nextTime);
        const matchRatio = mapped.totalMeaningfulUnits > 0 ? (mapped.matchedUnits / mapped.totalMeaningfulUnits) : 0;
        if (matchRatio >= 0.5) {
          const wordTimings = [];
          const sungStarts = [];
          ks.forEach((k, ki) => {
            const timing = mapped.timings[ki];
            if (timing && Number.isFinite(timing.start)) {
              k._kStart = timing.start;
              k._kEnd = timing.end;
              k.dataset.start = String(timing.start);
              k.dataset.end = String(timing.end);
              wordTimings.push({ start: timing.start, end: timing.end });
            } else {
              delete k._kStart;
              delete k._kEnd;
              delete k.dataset.start;
              delete k.dataset.end;
              wordTimings.push({ start: null, end: null });
            }
            if (k.classList.contains("sung")) sungStarts.push(k._kStart != null ? k._kStart : null);
          });
          el._wordTimings = wordTimings;
          el._sungStarts = sungStarts.length && sungStarts.every(Number.isFinite) ? sungStarts : null;
          el.dataset.karaokeSource = "word";
          return;
        }
      }

      ks.forEach(k => {
        delete k._kStart;
        delete k._kEnd;
        delete k.dataset.start;
        delete k.dataset.end;
      });
      el._wordTimings = null;
      el._sungStarts = null;
      el.dataset.karaokeSource = (timedLine && timedLine.granularity === "line") ? "line" : "fallback";
    });
  }

  async function loadKaraokeTiming(song) {
    if (!song) return;
    if (karaokeLoadingId === song.id) return;
    const seq = ++karaokeLoadSeq;
    karaokeLoadingId = song.id;
    karaokeTiming = null;

    const api = await ensureKaraokeSources();
    if (seq !== karaokeLoadSeq || S !== song) return;
    if (!api || typeof api.load !== "function" || typeof api.alignToLocalLyrics !== "function") {
      if (seq === karaokeLoadSeq) karaokeLoadingId = null;
      applyKaraokeTimingToDom(song);
      return;
    }

    if (LYV) await ensureHashesLoaded();
    if (seq !== karaokeLoadSeq || S !== song) return;

    const karaokeHash = lyHashes.karaoke && lyHashes.karaoke[song.id];
    const localUrl = hashesFound
      ? (karaokeHash ? `${ROOT}karaoke/${song.id}.json?v=${karaokeHash}` : null)
      : (LYV ? `${ROOT}karaoke/${song.id}.json?v=${LYV}` : null);

    let timed = null;
    try {
      timed = await api.load(song, {
        duration: DUR(),
        localUrl,
        localLabel: T("（靜態快取）")
      });
    } catch (e) {
      timed = null;
    }

    if (seq !== karaokeLoadSeq || S !== song) return;
    karaokeLoadingId = null;

    if (!timed) {
      applyKaraokeTimingToDom(song);
      return;
    }

    const aligned = api.alignToLocalLyrics(timed, LINES);
    if (!aligned) {
      applyKaraokeTimingToDom(song);
      return;
    }

    aligned.songId = song.id;
    karaokeTiming = aligned;
    applyKaraokeTimingToDom(song);
  }

  // 圖例：再點一次取消
  let focusAct = "";
  legend.addEventListener("click", e => {
    const b = e.target.closest("[data-act]"); if (!b) return;
    focusAct = focusAct === b.dataset.act ? "" : b.dataset.act;
    legend.querySelectorAll("[data-act]").forEach(x => x.setAttribute("aria-pressed", x.dataset.act === focusAct));
    lineEls.forEach((el, i) => el.classList.toggle("dim", !!focusAct && !LINES[i].acts.includes(focusAct)));
  });

  // ── 播放器模組（js/player.js）：niconico 嵌入、影片規格純函式與 YouTube 載入 ──
  const { specVid, specKind, playerKind: playerKindOf, activeVideoSpec: specFor, isClipSpec, activeVideoKey, activeVideoUrl, buildLoadOpts, NicoPlayer, createYTLoader, createClipController } = PLAYER;
  const playerKind = () => playerKindOf(player);

  // 播放：同 Vaundy 版，YouTube 播放器只建立一次，換歌用 cueVideoById 換影片
  // 直接點開檔案（file://）時瀏覽器不送來源網址，YouTube 會拒絕嵌入，所以改顯示提示
  let player = null, ready = false, vid = "", readyTimer = 0, playerRetries = 0, START = 0, muteTimer = 0, vloadTimer = 0;
  // 換語系前是暫停的：新語言的頁面接著同一秒，但播放器一準備好或一開始播就停住（ADO_HANDOFF.restore 設的，開別首歌時清掉）
  let resumePaused = false;
  const vstatus = document.getElementById("vstatus"), vmsg = document.getElementById("vmsg"), vload = document.getElementById("vload");

  // ── 影片版本（MV / Live）控制 ──
  let videoSourceOverride = null; // null | "mv" | "live"
  let routeSource = null;
  let switchSeq = 0;

  function currentVideoSource(s = S) {
    if (!s || !s.liveVideo) return "mv";
    if (s === S && (videoSourceOverride === "mv" || videoSourceOverride === "live")) return videoSourceOverride;
    return TOOL["prefer-live"] ? "live" : "mv";
  }

  const activeVideoSpec = (s = S, src = currentVideoSource(s)) => specFor(s, src);
  const activeVideoId = (s = S) => specVid(activeVideoSpec(s));

  function updateVideoSourceUi() {
    const pill = document.getElementById("videoSourcePill");
    if (!pill) return;
    const hasLive = Boolean(S && S.liveVideo);
    pill.hidden = !hasLive;
    if (!hasLive) return;

    const isLive = currentVideoSource(S) === "live";
    const mvBtn = pill.querySelector('[data-video-source="mv"]');
    const liveBtn = pill.querySelector('[data-video-source="live"]');

    if (mvBtn) {
      mvBtn.classList.toggle("active", !isLive);
      mvBtn.setAttribute("aria-pressed", String(!isLive));
    }
    if (liveBtn) {
      liveBtn.classList.toggle("active", isLive);
      liveBtn.setAttribute("aria-pressed", String(isLive));
      liveBtn.title = S.liveVideo.concert ? `${S.ja} (${T(S.liveVideo.concert)})` : T("現場版");
    }
  }

  function syncCardYtEl(el, specOrYt) {
    if (!el) return;
    const url = typeof specOrYt === "string"
      ? (specOrYt ? `https://www.youtube.com/watch?v=${specOrYt}` : "")
      : activeVideoUrl(specOrYt);
    if (url) {
      el.href = url;
      el.target = "_blank";
      el.rel = "noopener";
      el.textContent = typeof specOrYt !== "string" && specKind(specOrYt) === "nico" ? T("在 niconico 開啟 ↗") : T("在 YouTube 開啟 ↗");
    } else {
      el.removeAttribute("href");
      el.removeAttribute("target");
      el.removeAttribute("rel");
      el.textContent = T("尚未公開");
    }
  }

  function updateExternalLinks(s = S) {
    if (!s) return;
    const spec = activeVideoSpec(s);
    const url = activeVideoUrl(spec);
    const ytLink2 = document.getElementById("ytLink2");
    if (ytLink2) {
      if (url) {
        ytLink2.href = url;
        ytLink2.hidden = false;
      } else {
        ytLink2.removeAttribute("href");
        ytLink2.hidden = true;
      }
    }
    syncCardYtEl(document.getElementById("cardYt"), spec);
  }

  const normLyricText = txt => String(txt || "")
    .replace(/([\u4e00-\u9fff々〆ヵヶ]+)[(（][\u3040-\u30ffー]+[)）]/g, "$1")
    .replace(/[\s\u3000、。！？!?.,，．・「」『』（）()\[\]{}【】<>《》:：;；…—–\-‐‑〜~_“”‘’'"']/g, "")
    .toLowerCase();

  function switchVideoSource(source, opts) {
    if (!S || !S.liveVideo) return;
    const targetSource = source === "live" ? "live" : "mv";
    if (currentVideoSource(S) === targetSource) return;

    const song = S;
    const seq = ++switchSeq;
    const curTime = now();
    const curIdx = lineAt(curTime);
    const oldLen = LINES.length;
    const curLineObj = curIdx >= 0 ? LINES[curIdx] : null;
    const curNorm = curLineObj && curLineObj.ja ? normLyricText(curLineObj.ja) : "";
    videoSourceOverride = targetSource;
    updateVideoSourceUi();
    videoMsg("");
    hideAlert();

    const doSwitch = (ok = true) => {
      if (seq !== switchSeq || S !== song || songV.hidden) return;
      loadSongData(targetSource);
      curKey = null;
      hideAlert();
      renderLines(!ok);

      const targetSpec = activeVideoSpec(song, targetSource);
      const targetKey = activeVideoKey(targetSpec);
      if (player && ready && specVid(targetSpec) && playerKind() === specKind(targetSpec)) {
        let targetStart = 0;
        if (opts && typeof opts.startSeconds === "number") {
          targetStart = opts.startSeconds;
        } else if (curIdx >= 0 && LINES.length) {
          let matchIdx = -1;
          if (curNorm) {
            const est = oldLen ? (curIdx / oldLen) * LINES.length : curIdx;
            let bestDist = Infinity;
            for (let i = 0; i < LINES.length; i++) {
              if (normLyricText(LINES[i].ja) === curNorm) {
                const d = Math.abs(i - est);
                if (d < bestDist) { bestDist = d; matchIdx = i; }
              }
            }
          }
          if (matchIdx < 0) matchIdx = Math.min(curIdx, LINES.length - 1);
          targetStart = LINES[matchIdx].t;
        } else {
          targetStart = Math.max(0, Math.min(DUR(), curTime));
        }
        vid = targetKey;
        resetClipGuard(1400);
        videoMsg("");
        setVideoLoading(true);
        try {
          player.unMute();
          autoMuted = false;
          player.loadVideoById(buildLoadOpts(targetSpec, targetStart));
        } catch (e) {}
        syncSwitchLoading();
        ensurePlaying();
      }
      updateExternalLinks(song);
      updateClipBar(0, false);
      ensureFrame();

      if (targetSource === "live") {
        karaokeLoadSeq++;
        karaokeLoadingId = null;
        karaokeTiming = null;
        applyKaraokeTimingToDom(song);
      } else if (OPT.karaoke && LINES.length > 0) {
        loadKaraokeTiming(song);
      }
    };

    if (!lyReady || !lyHave(song, targetSource)) {
      setVideoLoading(true);
      (lyReady ? Promise.resolve() : ensureLyLoaded())
        .then(() => loadLyrics(song, targetSource))
        .then(ok => doSwitch(ok !== false));
    } else {
      doSwitch(true);
    }
  }

  // 長度：片段（如合輯章節）用 end - start；整支影片以 YouTube 回報的為準，還沒載好才用資料裡的長度
  const DUR = () => {
    const spec = activeVideoSpec(S);
    if (spec.end > spec.start) return spec.end - spec.start;
    try { const d = ready && vid && vid === activeVideoKey(spec) && player.getDuration(); if (d) return d; } catch (e) {}
    return S ? S.dur : 1;
  };
  function videoMsg(text, loading = false) {
    vstatus.hidden = !text;
    vstatus.classList.toggle("is-loading", !!text && loading);
    if (text) vmsg.textContent = text;
  }
  function setVideoLoading(on) {
    if (!vload) return;
    clearTimeout(vloadTimer);
    vload.hidden = !on;
    if (on) {
      // 保底關閉：避免部分瀏覽器未觸發狀態事件而一直蓋住畫面
      vloadTimer = setTimeout(() => { vload.hidden = true; }, 4500);
    }
  }
  const syncSwitchLoading = () => {
    let st = -1;
    try { st = player.getPlayerState(); } catch (e) {}
    setVideoLoading(st === -1 || st === 3);
  };
  const now = () => {
    const spec = activeVideoSpec(S);
    try {
      if (!ready || !vid || vid !== activeVideoKey(spec)) return 0;
      const raw = player.getCurrentTime() || 0;
      const rel = Math.max(0, raw - spec.start);
      return spec.end > spec.start ? Math.min(spec.end - spec.start, rel) : rel;
    } catch (e) { return 0; }
  };
  const isPlaying = () => {
    const spec = activeVideoSpec(S);
    try { return ready && !!vid && vid === activeVideoKey(spec) && [1, 3].includes(player.getPlayerState()); } catch (e) { return false; }
  };
  // 合輯片段（LIVE_VIDEOS start/end）區間鎖定與單曲迷你控制列（js/player.js）
  const clipCtrl = createClipController({
    T, fmt,
    getSong: () => S,
    isSongVisible: () => !songV.hidden,
    isReady: () => ready,
    getPlayer: () => player,
    getVid: () => vid,
    getSpec: () => activeVideoSpec(S),
    getDur: () => DUR(),
    isPlaying: () => isPlaying(),
    play: () => play(),
    pause: () => pause(),
    seek: t => seek(t),
    ended: () => ended(),
    toast
  });
  const resetClipGuard = graceMs => clipCtrl.resetGuard(graceMs);
  const guardClip = () => clipCtrl.guard();
  const updateClipBar = (t, playing) => clipCtrl.update(t, playing);

  function play() {
    cancelNextUp();
    if (!ready || !player || !S || !activeVideoId(S) || !vid) return;
    const spec = activeVideoSpec(S);
    try {
      if (isClipSpec(spec)) {
        const raw = player.getCurrentTime() || 0;
        const st = player.getPlayerState();
        if (st === 0 || clipCtrl.isEnded() || raw < spec.start - 0.5 || raw >= spec.end - 0.25) {
          resetClipGuard(1000);
          player.seekTo(spec.start, true);
        }
      }
      player.playVideo();
      ensureFrame();
    } catch (e) {}
  }
  function pause() { clearTimeout(muteTimer); if (ready && player) try { player.pauseVideo(); } catch (e) {} ensureFrame(); }
  function seek(t) {
    cancelNextUp();
    const spec = activeVideoSpec(S);
    if (!ready || !player || !S || !specVid(spec) || !vid) return;
    resetClipGuard(1000);
    try { player.seekTo(spec.start + Math.max(0, Math.min(DUR(), t)), true); player.playVideo(); } catch (e) {}
    ensureFrame();
  }

  // 播放速度：放慢練應援時間點，記在這台裝置
  // 電腦是工具列上的下拉選單，手機是一顆按鈕輪流切換（1 → 0.75 → 0.5）
  let RATE = [.5, .75].includes(+store.get("mv-rate")) ? +store.get("mv-rate") : 1;
  const RATES = [1, .75, .5], rateCycle = document.getElementById("rateCycle"), rateNow = document.getElementById("rateNow");
  const applyRate = () => { try { player.setPlaybackRate(RATE); } catch (e) {} };
  function paintRate() {
    document.querySelectorAll("[data-rate]").forEach(b => b.setAttribute("aria-pressed", String(+b.dataset.rate === RATE)));
    const rbv = document.getElementById("rateBtnVal");
    if (rbv) rbv.textContent = `${RATE}×`;
    if (rateNow) rateNow.textContent = `${RATE}×`;
    if (rateCycle) rateCycle.setAttribute("aria-label", T("播放速度：{0}（點一下切換）", `${RATE}×`));
  }
  const nicoRateNote = () => { if (RATE !== 1 && S && specKind(activeVideoSpec(S)) === "nico") toast(T("niconico 的影片不能調整播放速度，會用原速播放")); };
  function setRate(r) { RATE = r; store.set("mv-rate", RATE === 1 ? null : String(RATE)); if (ready) applyRate(); paintRate(); nicoRateNote(); }
  document.querySelectorAll("[data-rate]").forEach(b => b.addEventListener("click", () => setRate(+b.dataset.rate)));
  if (rateCycle) rateCycle.addEventListener("click", () => setRate(RATES[(RATES.indexOf(RATE) + 1) % RATES.length]));
  paintRate();

  // 跳到大合唱：每段連續 sing 行的第一行
  const singJump = document.getElementById("singJump"), singPrev = document.getElementById("singPrev"), singNext = document.getElementById("singNext");
  let SING = [];
  const singAt = (dir, t) => {
    if (dir < 0) {
      for (let i = SING.length - 1; i >= 0; i--) {
        if (SING[i] < t - 1.5) return SING[i];
      }
      return undefined;
    }
    for (let i = 0; i < SING.length; i++) {
      if (SING[i] > t + .5) return SING[i];
    }
    return undefined;
  };
  singPrev.addEventListener("click", () => { const t = singAt(-1, now()); if (t != null) seek(t); });
  singNext.addEventListener("click", () => { const t = singAt(1, now()); if (t != null) seek(t); });

  // ── 重複這句（R）：把現在這句（前奏、間奏時是下一句）設成循環，播到句尾自動回到句首，用來反覆練密集的喊聲、反拍段落 ──
  // 重複中點別的句子會把範圍延伸到那句（A-B 循環）；← → 整段往前後移一句；拉影片進度條跳出範圍就自動取消
  let LOOP = null, loopSeekAt = 0, loopTimer = 0;
  const loopBtns = [...document.querySelectorAll("[data-loop]")];
  const toolLoopLbl = document.getElementById("toolLoopLbl");
  // 句首往前留一點，第一個字才不會被切掉；句尾最多 10 秒（後面接長間奏的句子不要連間奏一起重複）
  const loopA = () => Math.max(0, LINES[LOOP.a].t - .35);
  const loopB = () => Math.min(lineEnd(LOOP.b), LINES[LOOP.b].t + 10) + .15;
  function paintLoop() {
    loopBtns.forEach(b => { b.setAttribute("aria-pressed", String(!!LOOP)); b.disabled = !LINES.length; });
    if (toolLoopLbl) {
      const mul = LOOP && LOOP.n > 0 ? ` ×${LOOP.n + 1}` : "";
      toolLoopLbl.textContent = !LOOP ? T("重複") : (LOOP.a === LOOP.b ? (LOOP.n > 0 ? `${T("重複")}${mul}` : T("重複中")) : `${LOOP.a + 1}–${LOOP.b + 1}${mul}`);
    }
    lineEls.forEach((el, i) => {
      el.classList.toggle("in-loop", !!LOOP && i >= LOOP.a && i <= LOOP.b);
      const lb = el.querySelector(".ln-loop");
      if (lb) lb.setAttribute("aria-pressed", String(!!LOOP && i >= LOOP.a && i <= LOOP.b));
    });
    const d = trackDur || DUR();
    [cueTrack, miniCueTrack].filter(Boolean).forEach(tr => {
      const band = tr.querySelector(".loop-band");
      if (!band) return;
      if (!LOOP || !(d > 0)) { band.hidden = true; return; }
      const a = loopA(), b = Math.min(d, loopB());
      band.hidden = false;
      band.style.left = `${(a / d * 100).toFixed(2)}%`;
      band.style.width = `${Math.max(.8, (b - a) / d * 100).toFixed(2)}%`;
    });
  }
  function loopSeek() { loopSeekAt = performance.now(); holdUntil = 0; seek(loopA()); }
  function setLoop(a, b = a) {
    if (!LINES[a] || !LINES[b]) return clearLoop();
    LOOP = { a: Math.min(a, b), b: Math.max(a, b), n: 0 };
    paintLoop();
    loopSeek();
    // 背景分頁時畫面不會更新，另外用計時器看要不要跳回句首
    clearInterval(loopTimer);
    loopTimer = setInterval(() => { if (document.hidden) loopCheck(now(), isPlaying()); }, 250);
  }
  function clearLoop(announce) {
    clearInterval(loopTimer);
    const was = !!LOOP;
    LOOP = null;
    paintLoop();
    if (was && announce) toast(T("已取消重複"));
    if (was) ensureFrame();
  }
  function toggleLoop() {
    if (LOOP) return clearLoop(true);
    if (!LINES.length || !ready) return;
    const t = now(), li = lineAt(t);
    setLoop(li >= 0 ? li : Math.min(LINES.length - 1, nextIdxAt(t)));
    toast(T("重複這句，再按一次「重複」或 R 取消；點別句可以延伸範圍"));
  }
  function shiftLoop(d) {
    if (!LOOP) return;
    const len = LOOP.b - LOOP.a, a = Math.max(0, Math.min(LINES.length - 1 - len, LOOP.a + d));
    setLoop(a, a + len);
  }
  // 點歌詞：平常是跳到那句；重複中點範圍外的句子 → 範圍延伸到那句
  function lineTap(i) {
    if (!LINES[i]) return;
    setFollow(true);
    if (LOOP && (i < LOOP.a || i > LOOP.b)) { setLoop(Math.min(LOOP.a, i), Math.max(LOOP.b, i)); return; }
    seek(LINES[i].t);
  }
  function loopCheck(t, playing) {
    if (!LOOP || !playing || performance.now() - loopSeekAt < 700) return;
    const a = loopA(), b = loopB();
    // 遠遠跑出範圍：使用者自己拉了進度條或跳段，不再拉回來
    if (t < a - 1.5 || t > b + 2.5) return clearLoop(true);
    if (t >= b) {
      LOOP.n = (LOOP.n || 0) + 1;
      paintLoop();
      [cueTrack, miniCueTrack].forEach(tr => {
        const band = tr && tr.querySelector(".loop-band");
        if (band && !band.hidden) replay(band, "al-bump", 260);
      });
      if (alKey) replay(alCard, "al-bump", 260);
      loopSeek();
    }
  }
  loopBtns.forEach(b => b.addEventListener("click", () => { closeSheets(); toggleLoop(); }));

  // 練習次數：實際播過的長度（跳過的不算）累積到整首的六成就記一次；同一首重播、重複段落也算，換歌重算
  let pcAcc = 0, pcLast = -1;
  function resetPracticeCount() { pcAcc = 0; pcLast = -1; }
  function countPractice(t, playing) {
    if (!S || songV.hidden || !playing) { pcLast = -1; return; }
    const d = pcLast < 0 ? 0 : t - pcLast;
    pcLast = t;
    if (d > 0 && d < 1.5) pcAcc += d;
    const dur = DUR();
    if (!(dur > 30) || pcAcc < dur * .6) return;
    pcAcc = 0;
    const plays = loadPractice(), n = (plays[S.id] || 0) + 1;
    plays[S.id] = n;
    store.set(PRACTICE_KEY, JSON.stringify(plays));
    if ([5, 10, 20, 30, 50, 100].includes(n)) toast(T("〈{0}〉已練 {1} 次！", S.ja, n), { cameo: "cheer" });
    if (homeReady) renderList();
  }

  function resetPlayer() {
    clearTimeout(readyTimer);
    clearTimeout(muteTimer);
    if (player) { try { player.destroy(); } catch (e) {} }
    player = null;
    ready = false;
    const screen = document.getElementById("screen");
    if (screen && !document.getElementById("ytp")) {
      const el = document.createElement("div");
      el.id = "ytp";
      screen.prepend(el);
    }
  }

  const IS_SEARCH_BOT = /Googlebot|Google-InspectionTool|Storebot-Google|AdsBot-Google|Mediapartners-Google|bingbot|Applebot|YandexBot|DuckDuckBot|Baiduspider/i.test(navigator.userAgent || "");

  function scheduleReadyCheck() {
    clearTimeout(readyTimer);
    if (IS_SEARCH_BOT) return;
    if (ready || !S || songV.hidden || !activeVideoId(S) || !navigator.onLine || location.protocol === "file:") return;
    readyTimer = setTimeout(() => {
      if (ready || !S || songV.hidden || !navigator.onLine) return;
      if (playerRetries < 2) {
        playerRetries++;
        resetPlayer();
        if ((window.YT && YT.Player) || specKind(activeVideoSpec(S)) === "nico") {
          const spec = activeVideoSpec(S);
          vid = activeVideoKey(spec);
          createPlayer(spec, true);
        } else {
          ytLoader.resetScript();
          if (typeof reloadYT === "function") reloadYT();
          scheduleReadyCheck();
        }
      } else {
        setVideoLoading(false);
        videoMsg(specKind(activeVideoSpec(S)) === "nico" ? T("影片連線延遲，請到 niconico 觀看。") : T("影片連線延遲，請到 YouTube 觀看。"));
      }
    }, 4500);
  }

  function createPlayer(spec, startPlaying = true) {
    if (IS_SEARCH_BOT) { setVideoLoading(false); videoMsg(""); return; }
    const nico = specKind(spec) === "nico";
    if (player || !specVid(spec) || (!nico && (!window.YT || !YT.Player))) return;
    const origin = location.protocol.startsWith("http") ? location.origin : undefined;
    const startAt = START;
    const opts = {
      videoId: specVid(spec),
      playerVars: {
        rel: 0,
        playsinline: 1,
        modestbranding: 1,
        autoplay: startPlaying ? 1 : 0,
        enablejsapi: 1,
        iv_load_policy: 3,
        start: Math.floor(spec.start + START),
        ...(spec.end > spec.start ? { end: Math.floor(spec.end) } : {}),
        ...(origin ? { origin } : {})
      },
      events: {
        onReady: () => {
          ready = true;
          playerRetries = 0;
          clearTimeout(readyTimer);
          videoMsg("");
          setVideoLoading(false);
          applyRate();
          // 等播放器的期間已經回首頁：不要在背景出聲
          if (!S || songV.hidden) { try { player.pauseVideo(); } catch (e) {} START = 0; return; }
          // 等播放器的期間換了歌：交給 loadVideo 換片
          if (vid !== activeVideoKey(activeVideoSpec(S))) { loadVideo(); return; }
          if (startPlaying && resumePaused) {
            resumePaused = false;
            try { player.seekTo(spec.start + START, true); player.pauseVideo(); } catch (e) {}
          } else if (startPlaying) {
            // 點連結時播放器先建好，之後才知道網址上的 @秒數
            if (START && START !== startAt) seek(START);
            try { player.unMute(); autoMuted = false; player.playVideo(); } catch (e) {}
            ensurePlaying();
          }
          START = 0;
          ensureFrame();
        },
        // 換影片後 YouTube 會把速度重設成 1，播放或載入完成時再套一次
        onStateChange: e => {
          if (e.data === 3) setVideoLoading(true);
          else if (e.data === 0 || e.data === 1 || e.data === 2 || e.data === 5) setVideoLoading(false);
          if (e.data === 1) {
            cancelNextUp();
            if (resumePaused) { resumePaused = false; try { player.pauseVideo(); } catch (err) {} }
            videoMsg("");
            applyRate();
            const spec = activeVideoSpec(S);
            if (isClipSpec(spec) && vid === activeVideoKey(spec)) {
              try {
                const raw = player.getCurrentTime() || 0;
                if (clipCtrl.isEnded() && (raw < spec.start - 0.8 || raw >= spec.end - 0.25)) {
                  resetClipGuard(1000);
                  player.seekTo(spec.start, true);
                }
              } catch (err) {}
            } else {
              clipCtrl.setEnded(false);
            }
          }
          else if (e.data === 5) applyRate();
          if (e.data === 0) {
            if (!clipCtrl.isEnded()) {
              clipCtrl.setEnded(true);
              ended();
            }
          }
          ensureFrame();
        },
        onError: () => { clearTimeout(muteTimer); setVideoLoading(false); videoMsg(nico ? T("無法播放影片，請到 niconico 觀看。") : T("無法播放影片，請到 YouTube 觀看。")); }
      }
    };
    player = nico
      ? NicoPlayer("ytp", { videoId: spec.nico, startSeconds: spec.start + START, autoplay: startPlaying, events: Object.assign({}, opts.events, { onReady: e => { opts.events.onReady(e); nicoRateNote(); } }) })
      : new YT.Player("ytp", opts);
    scheduleReadyCheck();
  }

  function loadVideo() {
    if (!S || songV.hidden) return;
    if (IS_SEARCH_BOT) {
      clearTimeout(readyTimer);
      clearTimeout(muteTimer);
      setVideoLoading(false);
      videoMsg("");
      return;
    }
    const targetSpec = activeVideoSpec(S);
    const targetKey = activeVideoKey(targetSpec);
    if (!specVid(targetSpec)) {
      clearTimeout(readyTimer);
      clearTimeout(muteTimer);
      if (ready && player && typeof player.pauseVideo === "function") {
        try { player.pauseVideo(); } catch (e) {}
      }
      vid = "";
      START = 0;
      setVideoLoading(false);
      videoMsg(S.upcoming
        ? T("這首尚未公開官方 MV，發行後就會補上影片與同步歌詞。")
        : T("這首目前沒有官方 YouTube 影片，可透過下方串流平台收聽。"));
      return;
    }
    // YouTube 和 niconico 換來換去：播放器換一種，舊的拆掉重建
    if (player && playerKind() !== specKind(targetSpec)) resetPlayer();
    if (specKind(targetSpec) !== "nico" && (!window.YT || !YT.Player)) {
      if (navigator.onLine && location.protocol !== "file:") {
        if (!ytLoader.hasScript() && typeof reloadYT === "function") reloadYT();
        scheduleReadyCheck();
      }
      return;
    }
    const startSec = START || 0;
    if (!player) {
      vid = targetKey;
      resetClipGuard(1600);
      createPlayer(targetSpec, true);
      return;
    }
    if (!ready) {
      scheduleReadyCheck();
      return;
    }
    // 打開歌曲或切歌播放
    if (vid !== targetKey) {
      vid = targetKey;
      resetClipGuard(1400);
      setVideoLoading(true);
      try {
        player.unMute();
        autoMuted = false;
        player.loadVideoById(buildLoadOpts(targetSpec, startSec));
      } catch (e) {}
      syncSwitchLoading();
    } else {
      if (START) seek(START);
      else if (isClipSpec(targetSpec)) resetClipGuard(800);
      try {
        player.unMute();
        autoMuted = false;
        player.playVideo();
      } catch (e) {}
    }
    START = 0;
    ensurePlaying();
  }

  // 取得點擊目標的歌曲 ID
  function getSongIdFromEl(el) {
    if (!el) return null;
    if (el.dataset && el.dataset.id) return el.dataset.id;
    const href = el.getAttribute("href") || "";
    if (href.startsWith("#")) return href.slice(1).split("@")[0].split("?")[0];
    const m = href.match(/(?:^|\/)song\/([^\/?#]+)/);
    return m ? m[1] : null;
  }

  // 使用者手勢直接啟動播放，避免瀏覽器與 YouTube 判定為背景自動播放而插入廣告與強制靜音
  // iPhone／Safari 只讓「點擊當下」叫的播放出聲：換頁有轉場，等 openSong 再播已經不算點擊，所以要在這裡先播
  document.addEventListener("click", e => {
    if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || e.button !== 0) return;  // 開新分頁：這頁不要出聲
    const a = e.target.closest("a[data-id], a[href^='#'], #prevSong, #nextSong");
    if (!a) return;
    const targetId = getSongIdFromEl(a);
    const targetSong = targetId && BY[targetId];
    if (targetSong) tapPlay(targetSong);
  });
  function tapPlay(targetSong) {
    const src = targetSong === S ? currentVideoSource(targetSong) : (targetSong.liveVideo && TOOL["prefer-live"] ? "live" : "mv");
    const targetSpec = activeVideoSpec(targetSong, src);
    const targetKey = activeVideoKey(targetSpec);
    if (!specVid(targetSpec)) {
      if (player && ready && typeof player.pauseVideo === "function") {
        try { player.pauseVideo(); } catch (err) {}
      }
      return;
    }
    // 換到另一個平台的影片：播放器要重建，交給 openSong → loadVideo
    if (player && playerKind() !== specKind(targetSpec)) { try { player.pauseVideo(); } catch (err) {} return; }
    if (player && ready) {
      try {
        player.unMute();
        autoMuted = false;
        if (vid !== targetKey) {
          vid = targetKey;
          resetClipGuard(1400);
          setVideoLoading(true);
          player.loadVideoById(buildLoadOpts(targetSpec, 0));
          syncSwitchLoading();
        } else {
          player.playVideo();
        }
      } catch (err) {}
    }
  }

  // 瀏覽器不讓有聲音的影片自己播時（直接打開網址、還沒點過畫面，iPhone 常見），改成靜音播放並顯示浮動開聲膠囊（不擋底部工具列）
  const unmutePill = document.getElementById("unmutePill");
  function showUnmutePill(on) {
    if (!unmutePill) return;
    unmutePill.hidden = !on;
    if (on) unmutePill.textContent = T("瀏覽器不讓影片自動出聲，先靜音播放；點一下畫面就有聲音");
  }
  function ensurePlaying() {
    clearTimeout(muteTimer);
    showUnmutePill(false);
    muteTimer = setTimeout(() => {
      if (!ready || !player || songV.hidden) return;
      try {
        const st = player.getPlayerState();
        if (st === 0 || st === 1 || st === 2 || st === 3 || nextUpState) return;  // 已播畢、在播、使用者自己暫停了、還在緩衝、或倒數下一首中
        player.mute(); player.playVideo(); autoMuted = true;
        showUnmutePill(true);
      } catch (e) {}
    }, playerKind() === "nico" ? 7000 : 3000);  // niconico 載好到真的開始播要 4 秒多，3 秒就判斷會誤把有聲播放改成靜音
  }
  // 被迫靜音之後，使用者在頁面上點的第一下（任何地方或開聲膠囊）就順便開聲音：點擊當下叫 unMute 才算數
  let autoMuted = false;
  const unmuteOnTap = () => {
    if (!autoMuted || !ready) return;
    autoMuted = false;
    showUnmutePill(false);
    try { player.unMute(); } catch (e) {}
  };
  if (unmutePill) unmutePill.addEventListener("click", unmuteOnTap);
  ["click", "keydown"].forEach(t => document.addEventListener(t, unmuteOnTap, true));
  const ytLoader = createYTLoader({
    T,
    videoMsg,
    onApiReady: () => { loadVideo(); },
    hasNoVideoOnScreen: () => Boolean(S && !songV.hidden && !activeVideoId(S)),
    canRetry: () => Boolean(S && !songV.hidden && playerRetries < 2),
    scheduleReadyCheck,
    onOnline: loadYT => {
      if (!ready && S && !songV.hidden) {
        playerRetries = 0;
        if (activeVideoId(S)) { videoMsg(T("正在載入影片…"), true); scheduleReadyCheck(); }
        if (specKind(activeVideoSpec(S)) !== "nico") loadYT();
      }
    },
    onOffline: OFFLINE => {
      if (!ready && !(S && !songV.hidden && !activeVideoId(S))) {
        clearTimeout(readyTimer);
        videoMsg(OFFLINE);
      }
    }
  });
  const reloadYT = ytLoader.loadYT;
  // 離線用的 Service Worker（js/shell.js）：正式建置註冊 sw.js 並顯示更新提示；本機開原始檔時清掉殘留 SW
  SHELL.registerSw({ enabled: Boolean(LYV), root: ROOT, onUpdate: showUpdateToast, unregisterInDev: true });

  function openSong(s, t = 0) {
    if (window.ADO_PREVIEW) ADO_PREVIEW.stop();
    cancelNextUp();
    closeSheets(); playerRetries = 0;
    switchSeq++; karaokeLoadSeq++; karaokeLoadingId = null; karaokeTiming = null;
    clearRippleTimers(); lastCueNextHtml = ""; lastTrackPct = -1; lyRenderedKey = "";
    S = s; curKey = null; hideAlert(); START = t; resumePaused = false; clearLoop(); resetPracticeCount();
    if (routeSource) {
      videoSourceOverride = routeSource;
      routeSource = null;
    } else {
      videoSourceOverride = null;
    }
    updateVideoSourceUi();
    if (typeof syncImmersiveBtn === "function") syncImmersiveBtn();
    const curSrc = currentVideoSource(s);
    if (typeof reloadYT === "function" && navigator.onLine && specKind(activeVideoSpec(s, curSrc)) !== "nico") reloadYT();
    loadSongData(curSrc);
    // 上一首播不了留下的錯誤訊息，換歌時先收掉；播放器還沒好時保留載入動畫與提示
    if (ready) videoMsg("");
    else if (navigator.onLine && location.protocol !== "file:") videoMsg(T("正在載入影片…"), true);
    // 在這首自己的頁面（song/<id>/）時保留建置時寫好的完整標題，給搜尋引擎看
    document.title = s.id === PAGE_SONG ? PAGE_TITLE : `${s.ja}｜${T("Ado 應援指南")}`;
    const sub = otherName(s);
    // 歌名前的小唱片：首頁唱片架飛過來的落點，播放時會轉
    sTitleEl.innerHTML = esc(s.ja) + (sub ? `<span lang="${LANG === "zh" && s.zh !== s.ja ? "zh-Hant-TW" : "en"}">${esc(sub)}</span>` : "");
    updateExternalLinks(s);
    // 正版歌詞、現場音源、YouTube 連結都只放在「速覽」
    document.getElementById("cardLyrics").href = s.ut;
    const p = penOf(s);
    // 頁面背景上緣的光暈用這首的手燈色（style.css「歌曲頁視覺改版」）；沒指定顏色的歌用品牌藍
    const glow = p.none || !p.cols || !p.cols.length ? ["#2dc7ff"] : p.cols.map(c => (/^#|^rgb/.test(c) ? c : "#2dc7ff"));
    songV.style.setProperty("--song-c1", glow[0]);
    songV.style.setProperty("--song-c2", glow[1] || glow[0]);
    document.getElementById("pen").innerHTML = T("螢光棒") + p.keys.map(k => k === "彩" ? '<i class="rb"></i>' : `<i style="--c:${PENC[k][1]}"></i>`).join("")
      + `<b>${p.keys.map(penName).join(T("、"))}${p.none ? T("（沒指定）") : ""}</b>`;
    // 接關聯曲：換到的是上一首說好的那首，告訴使用者為什麼接這首
    if (TOOL.related && nextUp && nextUp.id === s.id && nextUp.why) toast(T("接著聽關聯曲：{0}", nextUp.why));
    if (!TOOL.shuffle && !TOOL.related && activePlayList && activePlayList.length) {
      const plIdx = activePlayList.indexOf(s.id);
      if (plIdx >= 0) toast(T("清單第 {0}／{1} 首", plIdx + 1, activePlayList.length));
      else activePlayList = null;
    }
    syncToolSetlistBtn();
    shuffleSeen(s);
    paintNav(s);
    fillSong();
    paintRelated(s);
    loadVideo();
    updateAmbientColors(s);
    if (pip) pip.prepare();
    ensureFrame();
  }
  // 歌詞相關的部分：歌詞檔載好後會再跑一次
  function fillSong() {
    const s = S;
    if (!s) return;
    const curSrc = currentVideoSource(s);
    ensureLyLoaded();
    if (!lyHave(s, curSrc)) {
      const hasDirect = s.id === PAGE_SONG && document.documentElement.dataset.songLyV && curSrc === "mv";
      if (lyReady || hasDirect) {
        loadLyrics(s, curSrc).then(ok => {
          if (S === s && !songV.hidden && currentVideoSource(s) === curSrc) {
            if (ok) fillSong();
            else if (lyReady) renderLines(true);
          }
        });
      }
    }
    loadSongData(curSrc);
    renderLines();
    if (karaokeTiming && S && karaokeTiming.songId === S.id) {
      applyKaraokeTimingToDom(S);
    } else if (OPT.karaoke && curSrc === "mv" && LINES.length > 0 && (!karaokeTiming || karaokeTiming.songId !== s.id)) {
      loadKaraokeTiming(s);
    }
    const cueOrigBadge = document.getElementById("cueOrigBadge");
    const cueOrigNote = document.getElementById("cueOrigNote");
    if (cueOrigBadge) { cueOrigBadge.textContent = T("參考原曲"); cueOrigBadge.hidden = !s.orig; }
    if (cueOrigNote) { cueOrigNote.textContent = T("依原曲現場慣例整理，Ado 現場尚未確認，依當天氣氛調整。"); cueOrigNote.hidden = !s.orig; }
    document.getElementById("cueSummary").innerHTML = (TAGGED || (!s.free && !s.hold && s.tips.length)) ? s.tips.map(t => `<li>${esc(t)}</li>`).join("") : "";
    document.getElementById("cueIcon").innerHTML = `<use href="#${ACT[s.acts[0] || "listen"].icon}"/>`;
    cueBox.className = "cue";
    document.getElementById("cueName").textContent = T("按播放開始");
    document.getElementById("cueHow").textContent = !lyHave(s, curSrc) ? "" : LINES.length ? T("播放後，這裡會顯示現在要做的動作。") : T("這首還沒有逐行時間軸，不會跳提示，照歌詞欄的重點練。");
    cueNext.innerHTML = "";
    lastCueNextHtml = "";

    // 同步更新歌曲應援速覽卡片（若存在於 DOM 中）
    const cardJa = document.getElementById("cardJa");
    if (cardJa) {
      const sub = otherName(s);
      cardJa.textContent = s.ja + (sub ? (LANG === "en" ? ` (${sub})` : `（${sub}）`) : "");
      const p = penOf(s);
      const penText = p.keys.map(penName).join(T("、")) + (p.none ? T("（未指定）") : "");
      document.getElementById("cardPen").textContent = penText;
      const aka = LANG === "zh" ? [...new Set([s.zh !== s.ja ? s.zh : "", ...(s.alias || []), s.en && s.en !== s.ja ? s.en : ""].filter(Boolean))].join("・") : LANG === "en" ? [s.ro && s.ro !== s.en && s.ro !== sub ? s.ro : ""].filter(Boolean).join("・") : "";
      [["cardAka", aka], ["cardTie", s.tie ? T(s.tie) : ""], ["cardAlbum", s.album ? T(s.album) : ""], ["cardDate", (s.date || "").replace(/-/g, "/")]].forEach(([k, v]) => {
        const dt = document.getElementById(k + "Dt"), dd = document.getElementById(k + "Dd");
        if (dt && dd) { dd.textContent = v; dt.hidden = dd.hidden = !v; }
      });
      document.getElementById("cardTips").textContent = s.tips && s.tips.length ? `${s.orig ? `[${T("參考原曲")}] ` : ""}${s.tips.join(T("；"))}` : (s.free ? T("沒有固定應援，自由跟著節奏搖手燈。") : T("應援還在整理，先熟悉旋律。"));
      syncCardYtEl(document.getElementById("cardYt"), activeVideoSpec(s));
      const cardStream = document.getElementById("cardStream");
      if (cardStream) cardStream.innerHTML = (s.stream || []).map(x => `<a href="${esc(x.url)}" class="live-chip" target="_blank" rel="noopener">${esc(x.name)} ↗</a>`).join(" ");
      const cardLiveDt = document.getElementById("cardLiveDt");
      const cardLiveDd = document.getElementById("cardLiveDd");
      if (cardLiveDt && cardLiveDd) {
        const lives = s.lives;
        if (lives.length > 0) {
          cardLiveDt.hidden = false;
          cardLiveDd.hidden = false;
          cardLiveDd.innerHTML = lives.map(l => `<a href="https://www.youtube.com/watch?v=${esc(l.yt)}" class="live-chip" target="_blank" rel="noopener">${esc(T(l.concert))} ↗</a>`).join(" ");
        } else {
          cardLiveDt.hidden = true;
          cardLiveDd.hidden = true;
          cardLiveDd.innerHTML = "";
        }
      }
    }
    syncInlineCues(s);
    ensureFrame();
    scheduleSongCoach(START > 0);
  }

  // 現在動作：以目前這一行為準。沒有動作的行不提示（聽 Ado 唱）
  // 整首沒有逐行標記的歌（自由搖、應援還在整理），整首用同一個提示，不跳字卡
  function songCue() {
    if (S.free) return { acts: [], name: T("自由跟著節奏"), how: T("沒有固定應援，跟著現場氣氛就好。") };
    if (S.hold) return { acts: [], name: T("應援還在整理"), how: T("先熟悉旋律，跟著現場氣氛就好。") };
    return null;
  }
  function cueAt(t) {
    const li = lineAt(t), l = LINES[li];
    if (!l) return null;
    if (!TAGGED) { const c = songCue(); if (c) return { key: "song", ...c, whole: true, beat: c.acts.length > 0 }; }
    if (!l.acts.length) return { key: li, acts: [], name: "", how: "", listen: true };
    return { key: li, acts: l.acts, name: cueLabel(l), how: l.acts.map(a => ACT[a].how).join("，"), claps: currentVideoSource(S) === "live" ? null : S.claps, beat: true, listenLine: l.listen };
  }
  // 接下來的 n 個動作（同一個動作連續好幾句只算一次，安靜聽的句子跳過）
  function nextChanges(t, n) {
    const out = [], sig = l => l.acts.join(",") + cueLabel(l);
    let prev = LINES[lineAt(t)];
    for (let i = nextIdxAt(t); i < LINES.length && out.length < n; i++) {
      const l = LINES[i];
      if (prev && sig(l) === sig(prev)) continue;
      prev = l;
      if (l.acts.length) out.push({ t: l.t, acts: l.acts, name: cueLabel(l) });
    }
    return out;
  }
  function nextChange(t) {
    const li = lineAt(t), cur = LINES[li], sig = l => l.acts.join(",") + cueLabel(l);
    for (let i = nextIdxAt(t); i < LINES.length; i++) {
      if (!cur || sig(LINES[i]) !== sig(cur)) { const l = LINES[i]; if (!l.acts.length) continue; return { t: l.t, acts: l.acts, name: cueLabel(l), idx: i, line: l }; }
    }
    return null;
  }

  // 拍點：x 是第幾拍（含小數）、f 是這拍過了多少、bar 是小節裡的第幾拍、down 是小節第一拍；這首沒有拍點資料回 null
  function beatAt(t) {
    if (!S || currentVideoSource(S) === "live") return null;
    const bt = BEAT[S.id]; if (!bt) return null;
    const P = 60 / bt[0], x = (t - bt[1]) / P, k = Math.floor(x), bar = ((k % 4) + 4) % 4;
    return { P, x, k, f: x - k, bar, known: !!bt[2], down: !!bt[2] && bar === 0 };
  }
  // 拍子剛到時是 1，很快退到 0
  const beatPulse = b => Math.exp(-b.f * b.P / Math.min(.16, b.P * .35));

  // 大字提醒：字卡＋四周邊框光，不蓋住 MV 和歌詞
  // 動作前一小節邊框先微亮預告（不倒數），動作開始那拍整個亮；字卡內容跟著拍子動
  const al = document.getElementById("alert"), alIcon = document.getElementById("alIcon"), alName = document.getElementById("alName"),
        alBody = document.getElementById("alBody"), alHow = document.getElementById("alHow"), cueFrame = document.getElementById("cueFrame");
  const screenEl = document.getElementById("screen");
  let alertOn = store.get("alert-off") !== "1", alKey = "", alKind = "", alDots = [], alWords = [], alSing = [], alBeats = [], alGap = null, lastAlPen = "";
  const alCard = al.querySelector(".card");
  // 大字提醒開關：Phase 3 統一以 [data-alert] 驅動桌機工具列與手機設定抽屜，零雙軌同步債
  const alertBtns = [...document.querySelectorAll("[data-alert]")];
  const paintAlert = () => alertBtns.forEach(b => b.setAttribute("aria-pressed", alertOn));
  paintAlert();
  alertBtns.forEach(b => b.addEventListener("click", () => { alertOn = !alertOn; paintAlert(); store.set("alert-off", alertOn ? "0" : "1"); ensureFrame(); }));
  const dotsHTML = (n, first) => `<div class="dots">${Array.from({ length: n }, (_, i) => `<i${first && !i ? ' class="first"' : ""}></i>`).join("")}</div>`;
  // 字卡動畫：畫成現場真的會做的樣子（兩隻手在拍、小人在跳、舉著手燈揮）。
  // 時間不靠 CSS 自己跑：alerts() 每格寫入 --ph（這拍走了多少，0＝拍點）和 --ph2（兩拍一輪），
  // CSS 動畫停住、用負的 animation-delay 對到那個相位，所以暫停、拖時間軸都跟著 MV 走
  // 字卡上的圖（16-bit Ado 布偶骨架 SVG 動畫）在 shared/render.js，新手須知頁的「應援動作試看」也用同一套
  const ART = SHARED.alertArt;
  // 影片載入中與等待畫面改由戴耳機的像素 Ado 客串（各自產生唯一濾鏡 ID）
  [vload, vstatus].forEach(boxEl => {
    const sp = boxEl && boxEl.querySelector(".spinner");
    if (sp) sp.outerHTML = ART.cameo("phones");
  });
  const AL_TRIO = ART.trio, AL_CLAP = ART.clap, AL_OFFBEAT = ART.offbeat, AL_WAVE = ART.wave, AL_SWAY = ART.sway, AL_JUMP = ART.jump, AL_LISTEN = ART.listen;
  const alShout = text => ART.shout(text);
  const alGesture = text => ART.gesture(text);
  // 像素 Ado 手燈色：多色曲與有拍點的彩虹曲跟 lampLook(t) 即時跟拍換色；無拍點的彩虹曲用 CSS 平滑循環
  function syncAlertPen(t) {
    const pen = S ? penOf(S) : { keys: [], cols: [] };
    const isRb = pen.keys.includes("彩");
    const hasBeat = !!(S && BEAT[S.id] && currentVideoSource(S) !== "live");
    if (!reduce && pen.cols.length > 1 && (!isRb || hasBeat)) {
      al.classList.remove("pen-rainbow");
      let look = null;
      try { look = lampLook(t); } catch (e) {}
      const col = (look && pen.cols[look.idx]) || pen.cols[0];
      if (col && col !== lastAlPen) {
        al.style.setProperty("--pen", col);
        lastAlPen = col;
      }
    } else if (!reduce && isRb && !hasBeat) {
      al.classList.add("pen-rainbow");
      if (lastAlPen) { al.style.removeProperty("--pen"); lastAlPen = ""; }
    } else {
      al.classList.remove("pen-rainbow");
      const col = pen.cols[0] || "";
      if (col !== lastAlPen) {
        if (col) al.style.setProperty("--pen", col);
        else al.style.removeProperty("--pen");
        lastAlPen = col;
      }
    }
  }
  function cardFor(cue, l) {
    const offbeat = isOffbeat(l.call) || isOffbeat(cue.name);
    if (offbeat) {
      return {
        act: "clap",
        name: T("反拍拍手（第 2、4 拍）"),
        kind: "offbeat",
        body: AL_OFFBEAT,
        how: T("口訣：一 [拍] 三 [拍]（空・拍・空・拍）")
      };
    }
    const act = l.sing.length ? "sing" : l.call ? (l.acts.includes("call") ? "call" : mainAct(l.acts)) : mainAct(l.acts);
    const extra = l.acts.filter(a => a !== act).map(a => ACT[a].name);
    const head = { act, name: ACT[act].name + (extra.length ? `<em>＋${extra.join(T("、"))}</em>` : "") };
    // 整句都要唱（沒標要唱哪幾個字）時，整句放大
    const words = l.sing.length ? l.sing : act === "sing" && l.ja && !l.call ? [l.ja] : null;
    if (words) return { ...head, kind: "sing", words, body: `${AL_TRIO}<div class="words">${words.map(w => jaHTML(w)).join("　")}</div><div class="al-prog"><i></i></div>`, how: "" };
    if (act === "gesture") return { ...head, kind: "gesture", body: alGesture(l.call || ACT.gesture.how), how: "" };
    if (l.call) return { ...head, kind: "big", body: alShout(l.call), how: "" };
    if (act === "clap") return { ...head, kind: "clap", body: AL_CLAP, how: ACT.clap.how };
    if (act === "wave") return { ...head, kind: "wave", body: AL_WAVE, how: ACT.wave.how };
    if (act === "sway") return { ...head, kind: "sway", body: AL_SWAY, how: ACT.sway.how };
    if (act === "jump") return { ...head, kind: "jump", body: AL_JUMP, how: ACT.jump.how };
    if (act === "listen") return { ...head, kind: "listen", body: AL_LISTEN, how: ACT.listen.how };
    return { ...head, kind: "big", body: alShout(ACT[act].how), how: "" };
  }
  function showCard(key, c) {
    if (key === alKey) return;
    // 從間奏字卡接到正式動作：像素 Ado 逐格彈進來；連續動作切換加兩格輕彈切招
    const fromGap = alKind === "gap" && c.kind !== "gap";
    const swapAct = !fromGap && !!alKind && alKind !== "gap" && c.kind !== "gap" && alKind !== c.kind;
    alKey = key; alKind = c.kind; alSing = c.words || []; lastAlPen = "";
    al.className = `alert show a-${c.act}${c.cls ? " " + c.cls : ""}${fromGap && !reduce ? " al-enter" : ""}${swapAct && !reduce ? " al-swap" : ""}`;
    if (fromGap) { clearTimeout(al._enter); al._enter = setTimeout(() => al.classList.remove("al-enter"), 320); }
    if (swapAct) { clearTimeout(al._swap); al._swap = setTimeout(() => al.classList.remove("al-swap"), 220); }
    alIcon.innerHTML = `<use href="#${ACT[c.act].icon}"/>`;
    alName.innerHTML = c.name; alBody.innerHTML = c.body; alHow.textContent = c.how;
    alDots = [...alBody.querySelectorAll(".dots i")];
    alWords = [...alBody.querySelectorAll(".k")];
    alBeats = [...alBody.querySelectorAll(".al-beats > *")];
    alGap = c.kind === "gap" ? { svg: alBody.querySelector(".al-stage"), sec: alBody.querySelector(".al-gap-sec b"), cells: [...alBody.querySelectorAll(".al-gap-beats i")], ready: c.ready, on: "", lastSec: "" } : null;
    if (Date.now() - snapAt < 300) replay(alCard, "al-bump", 260);
    placeCard();
    syncAlertPen(now());
  }
  function placeCard() {
    const r = (mvEl || screenEl).getBoundingClientRect(), c = cueBox.getBoundingClientRect();
    al.style.setProperty("--al-left", Math.round(r.left + r.width / 2) + "px");
    al.style.setProperty("--al-max", Math.round(r.width - 16) + "px");
    const dock = document.getElementById("dock"), dr = dock ? dock.getBoundingClientRect() : null;
    const floorY = dr && dr.height > 0 && dr.top > innerHeight * .5 && dr.top < innerHeight ? dr.top - 10 : innerHeight - 12;
    const top = c.height > 0 ? (c.top + 40) : (r.bottom + 12);
    al.style.setProperty("--al-top", Math.round(Math.max(8, Math.min(top, floorY - al.offsetHeight))) + "px");
  }
  let alScrollRaf = 0;
  addEventListener("resize", () => { if (alKey) placeCard(); });
  addEventListener("scroll", () => {
    if (!alKey || alScrollRaf) return;
    alScrollRaf = requestAnimationFrame(() => { alScrollRaf = 0; if (alKey) placeCard(); });
  }, { passive: true });
  function hideAlert() { if (alKey) { al.className = "alert"; alKey = ""; alKind = ""; alGap = null; lastAlPen = ""; } cueFrame.style.opacity = 0; }
  // 跳轉時間軸：這一小段時間字卡、間奏倒數、歌詞都不做淡入淡出，直接切到新狀態，再加一下逐格小彈跳
  let snapAt = 0, snapTimer = 0;
  function seekSnap() {
    snapAt = Date.now();
    document.body.classList.add("seek-snap");
    clearTimeout(snapTimer);
    snapTimer = setTimeout(() => {
      document.body.classList.remove("seek-snap");
      const g = curGap >= 0 && gapEls[curGap];
      if (g) replay(g.el, "al-bump", 260);
    }, 90);
    if (alKey) replay(alCard, "al-bump", 260);
  }
  // 起拍提示（預設關閉，在「更多」裡開）：倒數最後 4 拍跟著節拍燈各滴一聲木魚、手機各震一下，最後一拍高一點、長一點
  let cueAc = null;
  function cueAudio() {
    const AC = window.AudioContext || window.webkitAudioContext;
    if (!cueAc && AC) { try { cueAc = new AC(); } catch (e) {} }
    if (cueAc && cueAc.state !== "running") Promise.resolve(cueAc.resume()).catch(() => {});
    return cueAc;
  }
  function cueHint(left) {
    const last = left === 1;
    if (TOOL["cue-vibe"] && navigator.vibrate) navigator.vibrate(last ? 45 : 20);
    if (!TOOL["cue-sound"]) return;
    const ac = cueAudio();
    if (!ac || ac.state !== "running") return;
    const at = ac.currentTime + .005, o = ac.createOscillator(), g = ac.createGain(), f = last ? 1175 : 880;
    o.type = "triangle";
    o.frequency.setValueAtTime(f * 1.35, at);
    o.frequency.exponentialRampToValueAtTime(f, at + .02);
    g.gain.setValueAtTime(.0001, at);
    g.gain.exponentialRampToValueAtTime(.22, at + .004);
    g.gain.exponentialRampToValueAtTime(.0001, at + .09);
    o.connect(g); g.connect(ac.destination);
    o.start(at); o.stop(at + .1);
  }
  // 上次開著提示音：瀏覽器要使用者先點過或按過鍵才准出聲
  ["pointerdown", "keydown"].forEach(ev => document.addEventListener(ev, () => { if (TOOL["cue-sound"]) cueAudio(); }, { passive: true }));
  // 共用倒數字卡：間奏（gapCard）與無間奏主歌進動作最後 4 拍預告（leadCard）統一走同一套視覺與節奏
  function renderCountdownCard(key, { act, callText, short, startT, endT, dur, t, b }) {
    const rem = Math.max(0, endT - t), P = beatLen(t, b);
    if (alKey !== key) {
      const call = callText && !isOffbeat(callText) ? `<em>「${esc(callText)}」</em>` : "";
      const meter = `<div class="al-gap-meter"><div class="al-gap-bar"><i></i></div><div class="al-gap-beats"><i></i><i></i><i></i><i></i></div></div>`;
      showCard(key, {
        act, kind: "gap", cls: `is-gap ${short ? "is-short" : "is-long"}`,
        ready: act === "jump" ? "jump" : act === "clap" ? "clap" : act === "gesture" ? "gesture" : "pen",
        name: esc(T("下一個 {0}", ACT[act].name)) + call,
        body: `<div class="al-gap">${ART.idle}<div class="al-gap-info"><div class="al-gap-sec"><span aria-hidden="true">♪</span><b></b></div>${meter}</div></div>`,
        how: ""
      });
    }
    const charge = rem <= P * 4, ready = rem <= P * 3;
    al.classList.toggle("is-charge", charge);
    al.classList.remove("is-climax");
    if (alGap) {
      const beatRem = Math.min(4, Math.max(1, Math.ceil(rem / P)));
      const sec = charge ? String(beatRem) : String(Math.max(1, Math.ceil(rem)));
      if (alGap.sec && sec !== alGap.lastSec) {
        alGap.sec.textContent = sec;
        if (charge && !reduce) replay(alGap.sec, "al-tick", 180);
        // 剛跨進這一拍才提示：從一拍中間開始播或拖進來時，等下一拍，才不會打在拍子外
        if (charge && beatRem - rem / P < .3) cueHint(beatRem);
        alGap.lastSec = sec;
      }
      const want = ready ? "ap-ready-" + alGap.ready : "";
      if (want !== alGap.on && alGap.svg) {
        if (alGap.on) alGap.svg.classList.remove(alGap.on);
        if (want) alGap.svg.classList.add(want);
        alGap.on = want;
      }
      if (alGap.cells.length) {
        const lit = charge ? Math.min(4, Math.max(1, 5 - beatRem)) : 0;
        alGap.cells.forEach((c, j) => c.classList.toggle("on", j < lit));
      }
      if (!short && !charge) {
        al.style.setProperty("--gp", Math.min(1, Math.max(0, 1 - rem / Math.max(0.5, dur))).toFixed(4));
      }
    }
    syncAlertPen(t);
    // 跟拍：待機搖擺走兩拍一輪（--ph2），預備動作走單拍（--ph）；減少動態時停住
    const bx = b ? b.x : (t - startT) / P, bk = Math.floor(bx), bf = bx - bk;
    const bar = b && b.known ? b.bar : ((bk % 4) + 4) % 4;
    al.style.setProperty("--ph", reduce ? "0" : bf.toFixed(3));
    al.style.setProperty("--ph2", reduce ? "0" : (((bar % 2) + bf) / 2).toFixed(3));
    cueFrame.style.opacity = charge ? (.15 + .35 * (1 - rem / (P * 4))).toFixed(2) : 0;
    return true;
  }
  // 間奏字卡：前奏／間奏（安靜、沒有動作的空檔）而且空檔一結束就有動作時出現。
  // 像素 Ado 先跟拍搖擺待機，最後 3 拍換預備動作，最後 4 拍統一收斂成 4 格節拍燈＋4→3→2→1 逐拍彈跳
  function gapCard(t, cue, b) {
    const g = curGap >= 0 ? gapEls[curGap] : null;
    const nl = g && g.next >= 0 ? LINES[g.next] : null;
    if (!nl || !nl.acts.length || (cue && !cue.listen) || !TAGGED) return false;
    const act = gapActOf(nl);
    if (!act || act === "listen") return false;
    return renderCountdownCard("g" + curGap, {
      act, callText: nl.call, short: g.short,
      startT: g.start, endT: g.end, dur: g.dur, t, b
    });
  }
  // 無間奏動作預告：主歌安靜聽或部分大合唱結束後，距離下一個動作剩最後 4 拍時也彈出 4 格節拍燈＋預備動作
  function leadCard(t, cue, b) {
    if (!TAGGED || (cue && cue.whole)) return false;
    const nx = nextChange(t);
    if (!nx || !nx.line) return false;
    const act = gapActOf(nx.line);
    if (!act || act === "listen") return false;
    const P = beatLen(t, b), leadWin = Math.min(P * 4, 3.6), rem = nx.t - t;
    if (rem <= 0.12 || rem > leadWin) return false;
    return renderCountdownCard("lead" + nx.idx, {
      act, callText: nx.line.call, short: true,
      startT: nx.t - leadWin, endT: nx.t, dur: leadWin, t, b
    });
  }
  function alerts(t, playing, cue) {
    // 測驗中不提示：字卡和邊框光都會洩題
    if (!alertOn || !playing) return hideAlert();
    const b = beatAt(t), pulse = b && !reduce ? beatPulse(b) * (b.known && !b.down ? .6 : 1) : 0;
    if (gapCard(t, cue, b)) { al.style.setProperty("--pulse", pulse.toFixed(3)); return; }
    if (!cue) return hideAlert();
    const cx = S && currentVideoSource(S) !== "live" ? CLIMAX[S.id] : null;
    const isClimax = cx != null && t >= cx - .1 && t <= cx + 18 && OPT.light !== false && !reduce;
    // 「唱」最後的 Clap Clap Clap：像素 Ado 拍手＋三格像素燈
    if (cue.claps && currentVideoSource(S) !== "live" && t >= cue.claps && t < cue.claps + 2.2) {
      if (alKey !== "claps3") showCard("claps3", { act: "clap", name: T("拍三下"), kind: "claps3", body: `<div class="al-claps3-wrap">${ART.claps3}${dotsHTML(3)}</div>`, how: T("啪、啪、啪") });
      al.style.setProperty("--pulse", pulse.toFixed(3));
      const d = t - cue.claps;
      let hitNow = false;
      alDots.forEach((x, j) => {
        const on = d > j * .55 && d < j * .55 + .3;
        x.classList.toggle("on", on);
        if (on) hitNow = true;
      });
      al.classList.toggle("is-clap-hit", hitNow);
      al.classList.toggle("is-climax", isClimax);
      syncAlertPen(t);
      cueFrame.style.opacity = .8;
      return;
    }
    const l = LINES[cue.key];
    if (cue.listen || cue.whole || !l) {
      if (!cue.whole && leadCard(t, cue, b)) { al.style.setProperty("--pulse", pulse.toFixed(3)); return; }
      if (alKey) { al.className = "alert"; alKey = ""; alKind = ""; alGap = null; lastAlPen = ""; }
      // 預告：下一個動作前一小節（沒有拍點資料時 2 秒），邊框慢慢亮起
      const nx = nextChange(t), lead = b ? b.P * 4 : 2, left = nx ? nx.t - t : Infinity;
      cueFrame.style.opacity = left > 0 && left < lead ? (.15 + .35 * (1 - left / lead)).toFixed(2) : 0;
      return;
    }
    const end = lineEnd(cue.key);
    const lineEl = lineEls[cue.key];
    const wordTimings = lineEl && lineEl._wordTimings || null;
    const sw = l.sing.length && SHARED.singWindow ? SHARED.singWindow(l, end, wordTimings) : null;
    // 只唱句子裡前面或中間的一小段（沒有其他持續動作）時，唱完該片段就接下一招預告或收起字卡
    if (sw && sw.endRatio < 0.98 && t > sw.t1 + 0.35 && l.acts.every(a => a === "sing")) {
      if (leadCard(t, cue, b)) { al.style.setProperty("--pulse", pulse.toFixed(3)); return; }
      if (alKey) { al.className = "alert"; alKey = ""; alKind = ""; alGap = null; lastAlPen = ""; }
      const nx = nextChange(t), lead = b ? b.P * 4 : 2, left = nx ? nx.t - t : Infinity;
      cueFrame.style.opacity = left > 0 && left < lead ? (.15 + .35 * (1 - left / lead)).toFixed(2) : 0;
      return;
    }
    const nextKey = "l" + cue.key;
    if (nextKey !== alKey) showCard(nextKey, cardFor(cue, l));
    al.style.setProperty("--pulse", pulse.toFixed(3));
    al.classList.toggle("is-climax", isClimax);
    syncAlertPen(t);
    cueFrame.style.opacity = (.6 + .4 * pulse).toFixed(2);
    // 字卡動畫的時間：現場版沒有對齊好的第一拍偏移時，仍沿用該首已知 BPM（對齊句首）；完全沒拍點資料才當成每秒 2 拍；減少動態時停在拍點姿勢，只剩下面的拍子記號在亮
    const fallbackBps = (S && BEAT[S.id] && BEAT[S.id][0] > 0) ? (BEAT[S.id][0] / 60) : 2;
    const bx = b ? b.x : (t - l.t) * fallbackBps, bk = Math.floor(bx), bf = bx - bk;
    const bar = b && b.known ? b.bar : ((bk % 4) + 4) % 4;
    al.style.setProperty("--ph", reduce ? "0" : bf.toFixed(3));
    al.style.setProperty("--ph2", reduce ? "0" : (((bar % 2) + bf) / 2).toFixed(3));
    alBeats.forEach((x, j) => x.classList.toggle("on", j === bar && bf < .5));
    if (alKind === "sing") {
      // 唱到的字亮起：只取 l.sing 實際落在這句裡的時間區間（有逐字時間優先用逐字時間）
      const t0 = sw ? sw.t0 : l.t;
      const t1 = sw ? sw.t1 : (l.t + Math.max(.5, (end - l.t) * .9));
      const singFrac = Math.max(0, Math.min(1, (t - t0) / Math.max(.25, t1 - t0)));
      const sungWordTimings = lineEl && lineEl._sungStarts;
      if (sungWordTimings && sungWordTimings.length === alWords.length) {
        alWords.forEach((k, i) => k.classList.toggle("lit", t >= sungWordTimings[i]));
      } else {
        const lit = Math.round(singFrac * alWords.length);
        alWords.forEach((k, i) => k.classList.toggle("lit", i < lit));
      }
      al.style.setProperty("--prog", singFrac.toFixed(3));
    }
  }

  // ── Folia 風格：字型輪廓音波衝擊 (Glyph Shockwave) ──
  const rippleTimers = new Set();
  function clearRippleTimers() {
    rippleTimers.forEach(id => clearTimeout(id));
    rippleTimers.clear();
  }
  function addRippleTimer(fn, ms) {
    const id = setTimeout(() => {
      rippleTimers.delete(id);
      fn();
    }, ms);
    rippleTimers.add(id);
    return id;
  }
  function spawnGlyphWave(targetEl) {
    if (!targetEl || OPT.light === false || reduce) return;
    const old = targetEl.querySelectorAll(".chorus-glyph-wave");
    old.forEach(w => w.remove());

    const wave = document.createElement("span");
    wave.className = "chorus-glyph-wave";
    wave.setAttribute("aria-hidden", "true");
    wave.innerHTML = targetEl.innerHTML;
    targetEl.appendChild(wave);
    const fbId = addRippleTimer(() => wave.remove(), 950);
    wave.addEventListener("animationend", () => {
      clearTimeout(fbId);
      rippleTimers.delete(fbId);
      wave.remove();
    }, { once: true });
  }

  function triggerChorusRipples(lineEl, lineData, isClimax) {
    if (!lineEl || OPT.light === false || reduce) return;
    const sungEls = lineEl.querySelectorAll(".sung");
    if (sungEls.length) {
      sungEls.forEach((el, idx) => {
        addRippleTimer(() => { spawnGlyphWave(el); }, idx * 90);
      });
    } else if (lineData && (lineData.acts.includes("sing") || isClimax)) {
      const jaEl = lineEl.querySelector(".ja");
      if (jaEl) spawnGlyphWave(jaEl);
    }
  }

  // 畫面更新
  const cueBox = document.querySelector(".cue"), cueIcon = document.getElementById("cueIcon"), cueName = document.getElementById("cueName"), cueHow = document.getElementById("cueHow"), cueNext = document.getElementById("cueNext");
  const cueBeatsEl = document.getElementById("cueBeats"), cueBeatEls = cueBeatsEl ? [...cueBeatsEl.querySelectorAll("i")] : [];
  // ── 電腦版提示框下半部：「接下來」清單＋整首應援時間軸。框夠高才顯示，框矮時只留大字提醒 ──
  const cueMore = document.getElementById("cueMore"), cueUpWrap = document.getElementById("cueUpWrap"), cueUp = document.getElementById("cueUp"), cueTrack = document.getElementById("cueTrack"), miniCueTrack = document.getElementById("miniCueTrack");
  // 手機弧形進度條兩端的時間：左邊已播、右邊剩餘（只在秒數變了才改字）
  const mctNow = document.getElementById("mctNow"), mctLeft = document.getElementById("mctLeft");
  let trackSig = "", trackDur = 0, upHtml = "", lastMctSec = -1;
  // 時間軸：每段動作依歌詞時間畫成色塊（同一個動作連續的句子併成一段）；同步寫入桌機 #cueTrack 與手機迷你 #miniCueTrack
  function buildTrack() {
    const d = DUR();
    const sig = S && LINES.length && TAGGED && d > 0 ? `${S.id}|${Math.round(d)}|${LINES.length}|${LINES[0].t}|${LINES[LINES.length - 1].t}` : "";
    if (sig === trackSig) return;
    trackSig = sig; trackDur = d; lastMctSec = -1;
    if (!sig) {
      cueTrack.innerHTML = "";
      if (miniCueTrack) { miniCueTrack.innerHTML = ""; miniCueTrack.hidden = true; }
      return;
    }
    const segs = [];
    LINES.forEach((l, i) => {
      const a = mainAct(l.acts);
      if (!a || a === "listen") return;
      const end = Math.min(d, lineEnd(i, l.t + 4)), last = segs[segs.length - 1];
      if (last && last.a === a && Math.abs(last.e - l.t) < .05) last.e = end; else segs.push({ a, s: l.t, e: end });
    });
    const html = `<div class="segs">${segs.map(g => `<i class="a-${g.a}" style="left:${(g.s / d * 100).toFixed(2)}%;width:${Math.max(.5, (g.e - g.s) / d * 100).toFixed(2)}%"></i>`).join("")}</div><span class="loop-band" hidden></span><b class="head"></b><span class="track-tip" aria-hidden="true"></span>`;
    cueTrack.innerHTML = html;
    if (miniCueTrack) {
      miniCueTrack.innerHTML = html;
      miniCueTrack.hidden = segs.length === 0;
    }
    paintLoop();
  }
  // 依提示框剩下的高度決定顯示幾樣：上面留給標題和現在的動作（或大字提醒字卡）
  function fitCueMore() {
    const ok = !!(S && LINES.length && TAGGED) && cueBox.offsetParent !== null;
    const room = ok ? cueBox.clientHeight - 190 : 0;
    cueMore.hidden = room < 30;
    cueUpWrap.hidden = room < 170;
    cueBox.dataset.more = cueUpWrap.hidden ? (cueMore.hidden ? "" : "track") : "up";
    buildTrack();
  }
  if (window.ResizeObserver) new ResizeObserver(() => fitCueMore()).observe(cueBox);
  function paintCueMore(t) {
    const hasMini = !!(miniCueTrack && S && LINES.length && TAGGED);
    if (cueMore.hidden && !hasMini) return;
    buildTrack();
    if (trackDur) {
      const p = Math.min(1, Math.max(0, t / trackDur));
      const pStr = p.toFixed(4);
      if (!cueMore.hidden && !cueTrack.classList.contains("is-scrubbing")) cueTrack.style.setProperty("--p", pStr);
      if (miniCueTrack && !miniCueTrack.hidden && !miniCueTrack.classList.contains("is-scrubbing")) miniCueTrack.style.setProperty("--p", pStr);
      if (mctNow && miniCueTrack && !miniCueTrack.hidden) {
        const sec = Math.floor(Math.max(0, t));
        if (sec !== lastMctSec) {
          lastMctSec = sec;
          mctNow.textContent = fmt(sec);
          mctLeft.textContent = `-${fmt(Math.max(0, Math.ceil(trackDur - sec)))}`;
        }
      }
      const pct = Math.round(p * 100);
      if (pct !== lastTrackPct) {
        lastTrackPct = pct;
        if (!cueMore.hidden) cueTrack.setAttribute("aria-valuenow", String(pct));
        if (miniCueTrack && !miniCueTrack.hidden) miniCueTrack.setAttribute("aria-valuenow", String(pct));
      }
    }
    if (cueMore.hidden || cueUpWrap.hidden) return;
    const html = nextChanges(t, 3).map(x => {
      const left = x.t - t;
      return `<li><button type="button" data-t="${x.t}" title="${esc(T("跳到 {0}", fmt(x.t)))}"><span class="when">${left <= 60 ? T("{0} 秒後", Math.max(1, Math.ceil(left))) : fmt(x.t)}</span><b class="a-${mainAct(x.acts)}">${esc(x.name)}</b></button></li>`;
    }).join("") || `<li class="end">${T("這首的應援到這裡結束")}</li>`;
    if (html !== upHtml) { cueUp.innerHTML = html; upHtml = html; }
  }
  // 點「接下來」的項目或時間軸：跳到那裡（動作前 2 秒，來得及準備）
  cueUp.addEventListener("click", e => { const b = e.target.closest("[data-t]"); if (b) seek(Math.max(0, +b.dataset.t - 2)); });
  const trackCueLabelAt = targetT => {
    const li = lineAt(targetT), l = li >= 0 ? LINES[li] : null;
    if (l && l.acts && l.acts.length) {
      const m = mainAct(l.acts);
      if (m && m !== "listen") return `${fmt(targetT)} · ${isOffbeat(l.call) ? T("反拍拍手") : (ACT[m] ? ACT[m].name : m)}`;
    }
    return fmt(targetT);
  };
  [cueTrack, miniCueTrack].filter(Boolean).forEach(tr => {
    let scrub = null;
    const setTip = (clientX, pct) => {
      const tip = tr.querySelector(".track-tip");
      if (!tip || !trackDur) return;
      const r = tr.getBoundingClientRect();
      const targetT = pct * trackDur;
      tip.textContent = trackCueLabelAt(targetT);
      const px = Math.max(0, Math.min(r.width, clientX - r.left));
      tip.style.left = `${Math.round(Math.max(28, Math.min(r.width - 28, px)))}px`;
      tip.classList.add("show");
    };
    const hideTip = () => {
      const tip = tr.querySelector(".track-tip");
      if (tip) tip.classList.remove("show");
    };
    const pctAt = clientX => {
      const r = tr.getBoundingClientRect();
      return r.width > 0 ? Math.max(0, Math.min(1, (clientX - r.left) / r.width)) : 0;
    };
    tr.addEventListener("pointerdown", e => {
      if (!trackDur || (e.pointerType === "mouse" && e.button !== 0)) return;
      const p = pctAt(e.clientX);
      scrub = { id: e.pointerId, startX: e.clientX, moved: false, p };
      tr.classList.add("is-scrubbing");
      tr.style.setProperty("--p", p.toFixed(4));
      setTip(e.clientX, p);
      try { tr.setPointerCapture(e.pointerId); } catch (err) {}
    });
    tr.addEventListener("pointermove", e => {
      if (!trackDur) return;
      if (scrub && e.pointerId === scrub.id) {
        const p = pctAt(e.clientX);
        scrub.p = p;
        if (Math.abs(e.clientX - scrub.startX) >= 4) scrub.moved = true;
        tr.style.setProperty("--p", p.toFixed(4));
        setTip(e.clientX, p);
      } else if (e.pointerType === "mouse") {
        setTip(e.clientX, pctAt(e.clientX));
      }
    });
    const endScrub = e => {
      if (!scrub || e.pointerId !== scrub.id) return;
      const s0 = scrub;
      scrub = null;
      tr.classList.remove("is-scrubbing");
      try { tr.releasePointerCapture(e.pointerId); } catch (err) {}
      if (e.type !== "pointercancel" && trackDur) {
        const targetT = s0.p * trackDur;
        seek(s0.moved ? targetT : Math.max(0, targetT - 1));
      }
      if (e.pointerType !== "mouse" || e.type === "pointercancel") hideTip();
    };
    tr.addEventListener("pointerup", endScrub);
    tr.addEventListener("pointercancel", endScrub);
    tr.addEventListener("pointerleave", () => { if (!scrub) hideTip(); });
    tr.addEventListener("keydown", e => {
      if (!trackDur || !ready) return;
      const step = e.shiftKey ? 15 : 5;
      if (e.key === "ArrowLeft" || e.key === "ArrowDown") {
        e.preventDefault(); e.stopPropagation(); seek(Math.max(0, now() - step));
      } else if (e.key === "ArrowRight" || e.key === "ArrowUp") {
        e.preventDefault(); e.stopPropagation(); seek(Math.min(DUR(), now() + step));
      } else if (e.key === "Home") {
        e.preventDefault(); seek(0);
      } else if (e.key === "End") {
        e.preventDefault(); seek(DUR());
      }
    });
  });

  // ── Phase 2 行內間奏倒數節點狀態與手機播放鍵配線（重複／沉浸／小窗直接與桌機共用同一組按鈕）──
  let gapEls = [], curGap = -1;
  const mobPlayBtn = document.getElementById("mobPlayBtn");
  if (mobPlayBtn) mobPlayBtn.addEventListener("click", () => {
    if (!ready || !player) return;
    try { if (isPlaying()) player.pauseVideo(); else player.playVideo(); } catch (e) {}
  });
  document.querySelectorAll("[data-immersive]").forEach(b => {
    if (b.id !== "tool-immersive") b.addEventListener("click", () => {
      const im = document.getElementById("tool-immersive");
      if (im) im.click();
    });
  });

  // 「現在要做的事」前面的波形：播放時每一拍彈一下；沒有拍點資料時用已知 BPM，都沒有就每秒 2 拍。暫停回到靜態
  const cueH2 = cueBox.querySelector("h2");
  function paintCueWave(t, playing) {
    const on = playing && !reduce;
    if (cueH2.classList.contains("is-beat") !== on) cueH2.classList.toggle("is-beat", on);
    if (!on || !cueH2.offsetParent) return;
    const b = beatAt(t), x = t / beatLen(t, b);
    cueH2.style.setProperty("--ph", (b ? b.f : x - Math.floor(x)).toFixed(2));
  }

  function update() {
    if (!S || songV.hidden) return null;
    const t = now(), playing = isPlaying();
    // 跳轉偵測（點歌詞、拖時間軸、YouTube 自己的進度條都算）：往回跳，或一格往前超過 1.2 秒
    if (lastUpdateT >= 0 && (t < lastUpdateT - .25 || t > lastUpdateT + 1.2)) seekSnap();
    paintCueMore(t);
    paintCueWave(t, playing);
    if (mobPlayBtn) mobPlayBtn.setAttribute("aria-pressed", String(playing));
    // 行內間奏倒數節點：前奏／間奏／尾奏一律依時間區間高亮、更新倒數秒數與進度線，並自動置中
    let activeImplicitGap = false;
    if (gapEls.length) {
      let gi = -1;
      if (playing || t > 0) {
        gi = gapEls.findIndex(g => t >= g.start - 0.1 && t < g.end);
      }
      if (gi >= 0 && !gapEls[gi].el.classList.contains("ln")) activeImplicitGap = true;
      const P = beatLen(t);
      gapEls.forEach((g, idx) => {
        const isNow = idx === gi;
        if (isNow) {
          const rem = Math.max(0, g.end - t);
          if (g._state !== 1) {
            g._state = 1;
            g.el.classList.add("now");
            g.el.classList.remove("past");
          }
          g.el.classList.toggle("charge", rem <= P * 4);
          if (g.secEl) {
            const sec = Math.max(1, Math.ceil(rem));
            if (sec !== g._lastSec) { g._lastSec = sec; g.secEl.textContent = String(sec); }
          }
          if (g.fillEl) g.fillEl.style.transform = `scaleX(${Math.min(1, Math.max(0, 1 - rem / g.dur)).toFixed(4)})`;
          if (g.cells.length) {
            const lit = rem <= P * 4 ? Math.min(4, Math.floor(4 - rem / P) + 1) : 0;
            if (lit !== g._lastLit) {
              g._lastLit = lit;
              g.cells.forEach((c, j) => c.classList.toggle("on", j < lit));
            }
          }
        } else {
          const st = t >= g.end ? 2 : 0;
          if (g._state !== st) {
            g._state = st;
            g._lastSec = -1;
            g._lastLit = -1;
            const past = st === 2;
            g.el.classList.remove("now", "charge");
            g.el.classList.toggle("past", past);
            if (g.fillEl) g.fillEl.style.transform = past ? "scaleX(1)" : "scaleX(0)";
            if (g.cells.length) g.cells.forEach(c => c.classList.toggle("on", past));
          }
        }
      });
      if (gi !== curGap) {
        curGap = gi;
        if (gi >= 0 && playing && OPT.scroll) centerLine(gapEls[gi].el);
      }
    }
    sTitleEl.classList.toggle("spinning", playing);
    if (SING.length) { singPrev.disabled = singAt(-1, t) == null; singNext.disabled = singAt(1, t) == null; }
    const started = playing || t > 0, cue = cueAt(t);
    cueBox.classList.toggle("playing", playing); cueBox.classList.toggle("alerting", playing && alertOn);
    if (started && cue) {
      const key = cue.name + cue.acts.join();
      if (key !== curKey) {
        const offbeat = isOffbeat(cue.name);
        cueIcon.innerHTML = offbeat ? `<use href="#i-clap"/>` : (cue.acts.length ? `<use href="#${ACT[cue.acts[0]].icon}"/>` : "");
        cueBox.className = "cue" + (cue.listen ? " idle" : offbeat ? " a-clap" : (cue.acts.length ? " a-" + mainAct(cue.acts) : "")) + (playing ? " playing" : "") + (playing && alertOn ? " alerting" : "");
        if (offbeat) {
          cueName.innerHTML = `<span class="cue-offbeat-title">${T("反拍拍手")}</span><span class="cue-offbeat-pattern"><b>1${T("空")}</b><b class="clap">2${T("拍")}</b><b>3${T("空")}</b><b class="clap">4${T("拍")}</b></span>`;
          cueHow.textContent = T("第 2、4 拍拍手（口訣：空・拍・空・拍）");
        } else {
          cueName.textContent = cue.name;
          cueHow.textContent = cue.how;
        }
        if (curKey) replay(cueName.parentElement, "swap", 400);
        curKey = key;
      }
      const nx = nextChange(t);
      const nextHtml = nx ? (nx.t - t <= 5 ? T("{0} 秒後", Math.ceil(nx.t - t)) : T("下一個 {0}", fmt(nx.t))) + `<b class="a-${mainAct(nx.acts)}">${esc(nx.name)}</b>` : "";
      if (nextHtml !== lastCueNextHtml) { cueNext.innerHTML = nextHtml; lastCueNextHtml = nextHtml; }
    } else if (started) {
      // 第一句之前的前奏：先空著，顯示下一個動作；整首沒有時間軸的新歌：不要一直停在「按播放開始」
      const key = LINES.length ? "intro" : "free";
      if (key !== curKey) {
        cueIcon.innerHTML = "";
        cueBox.className = "cue idle" + (playing ? " playing" : "") + (playing && alertOn ? " alerting" : "");
        cueName.textContent = LINES.length ? "" : T("自由跟著節奏"); cueHow.textContent = LINES.length ? "" : T("應援還在整理，跟著現場氣氛就好"); curKey = key;
      }
      const nx = LINES.length && nextChange(t);
      const nextHtml = nx ? (nx.t - t <= 5 ? T("{0} 秒後", Math.ceil(nx.t - t)) : T("下一個 {0}", fmt(nx.t))) + `<b class="a-${mainAct(nx.acts)}">${esc(nx.name)}</b>` : "";
      if (nextHtml !== lastCueNextHtml) { cueNext.innerHTML = nextHtml; lastCueNextHtml = nextHtml; }
    }
    const li = activeImplicitGap ? -1 : lineAt(t);
    if (started && li !== curLine && lineEls.length) {
      const cx = S && currentVideoSource(S) !== "live" ? CLIMAX[S.id] : null;
      const isClimax = cx != null && (t >= cx - 2.5 && t <= cx + 28);
      const pastUntil = li >= 0 ? li : nextIdxAt(t);
      lineEls.forEach((e, i) => {
        const isNow = i === li;
        e.classList.toggle("now", isNow);
        if (isNow) e.setAttribute("aria-current", "true");
        else e.removeAttribute("aria-current");
        e.classList.toggle("past", i < pastUntil);
        e.classList.toggle("climax-surge", isNow && isClimax);
      });
      box.classList.toggle("has-now", li >= 0);
      if (OPT.karaoke && maxLitLine >= 0 && (li < curLine || (li >= 0 && maxLitLine > li) || (li < 0 && pastUntil <= maxLitLine))) {
        const clearFrom = li >= 0 ? li + 1 : Math.max(0, pastUntil);
        for (let i = clearFrom; i <= maxLitLine; i++) {
          const le = lineEls[i];
          if (!le) continue;
          (le._ks || []).forEach(k => { if (k._lit || k.classList.contains("lit")) { k.classList.remove("lit"); k._lit = false; } });
          le._lastLit = 0;
        }
        maxLitLine = li >= 0 ? li : Math.max(-1, pastUntil - 1);
      }
      if (li >= 0 && OPT.scroll) centerLine(lineEls[li]);
      if (li >= 0 && lineEls[li] && !reduce) {
        triggerChorusRipples(lineEls[li], LINES[li], isClimax);
      }
      curLine = li;
    } else if (!started && maxLitLine >= 0) {
      for (let i = 0; i <= maxLitLine; i++) {
        const le = lineEls[i];
        if (!le) continue;
        (le._ks || []).forEach(k => { if (k._lit || k.classList.contains("lit")) { k.classList.remove("lit"); k._lit = false; } });
        le._lastLit = 0;
      }
      maxLitLine = -1;
    }
    if (OPT.karaoke && li >= 0 && lineEls[li]) {
      const le = lineEls[li], ks = le._ks || [];
      if (ks.length) {
        if (li > maxLitLine) maxLitLine = li;
        const canWave = !reduce && playing && Math.abs(t - lastUpdateT) < 0.35;
        if (le.dataset.karaokeSource === "word") {
          for (let i = 0; i < ks.length; i++) {
            const k = ks[i], start = k._kStart;
            const nowLit = start != null && t >= start;
            if (nowLit !== !!k._lit) {
              k._lit = nowLit;
              k.classList.toggle("lit", nowLit);
              if (nowLit && k.classList.contains("sung") && canWave) spawnGlyphWave(k);
            }
          }
        } else {
          const end = lineEnd(li), frac = Math.max(0, Math.min(1, (t - LINES[li].t) / Math.max(.5, (end - LINES[li].t) * .9)));
          const lit = Math.round(frac * ks.length);
          const prevLit = le._lastLit || 0;
          if (lit !== prevLit) {
            if (lit > prevLit) {
              for (let i = prevLit; i < lit; i++) {
                const k = ks[i];
                k._lit = true;
                k.classList.add("lit");
                if (k.classList.contains("sung") && canWave) spawnGlyphWave(k);
              }
            } else {
              for (let i = lit; i < prevLit; i++) {
                ks[i]._lit = false;
                ks[i].classList.remove("lit");
              }
            }
            le._lastLit = lit;
          }
        }
      }
    }
    if (followBtn) {
      followBtn.hidden = follow || !playing || !OPT.scroll || li < 0;
    }
    if (OPT.ro && li >= 0 && lineEls[li]) {
      const le = lineEls[li], rws = le._rws || [];
      if (rws.length) {
        const end = lineEnd(li), frac = Math.max(0, Math.min(1, (t - LINES[li].t) / Math.max(.4, (end - LINES[li].t) * .9)));
        const litRo = Math.round(frac * rws.length);
        const prevRo = le._lastRoLit || 0;
        if (litRo !== prevRo) {
          if (litRo > prevRo) {
            for (let i = prevRo; i < litRo; i++) rws[i].classList.add("lit");
          } else {
            for (let i = litRo; i < prevRo; i++) rws[i].classList.remove("lit");
          }
          le._lastRoLit = litRo;
        }
      }
    }
    lastUpdateT = t;
    alerts(t, playing, cue);
    return cue;
  }

  // 語言切換
  // 歌詞顯示選項：預設值 → 記在這台裝置
  const OPT = { ja: true, kana: true, ro: false, zh: true, karaoke: false, sing: false, scroll: true, size: "m", blur: true, fly: true, light: true, hide: false };
  try {
    const savedOpt = JSON.parse(store.get("view-opts") || "null");
    if (savedOpt && typeof savedOpt === "object" && !Array.isArray(savedOpt)) {
      ["ja", "kana", "ro", "zh", "karaoke", "sing", "scroll", "blur", "fly", "light", "hide"].forEach(k => {
        if (typeof savedOpt[k] === "boolean") OPT[k] = savedOpt[k];
      });
      if (savedOpt.size === "s" || savedOpt.size === "m" || savedOpt.size === "l") OPT.size = savedOpt.size;
    }
  } catch (e) {}
  function applyOpts() {
    box.classList.toggle("hide-ja", !OPT.ja); box.classList.toggle("hide-kana", !OPT.kana); box.classList.toggle("show-ro", !!OPT.ro); box.classList.toggle("hide-zh", !OPT.zh);
    box.classList.toggle("karaoke", OPT.karaoke); box.classList.toggle("only-sing", OPT.sing);
    box.classList.toggle("size-s", OPT.size === "s"); box.classList.toggle("size-l", OPT.size === "l");
    box.classList.toggle("depth-focus", OPT.blur !== false);
    box.classList.toggle("fly-in", OPT.fly !== false);
    // 背詞模式：還沒唱到的句子遮起來（樣式在 .hide-ahead），唱到那句才揭曉
    box.classList.toggle("hide-ahead", !!OPT.hide);
    document.body.classList.toggle("no-lights", OPT.light === false);
    if (!OPT.karaoke) {
      box.querySelectorAll(".k.lit").forEach(k => { k.classList.remove("lit"); k._lit = false; });
      lineEls.forEach(le => { le._lastLit = 0; });
      maxLitLine = -1;
    }
    document.querySelectorAll("[data-opt]").forEach(b => b.setAttribute("aria-pressed", !!OPT[b.dataset.opt]));
    document.querySelectorAll("[data-size]").forEach(b => b.setAttribute("aria-pressed", b.dataset.size === OPT.size));
    document.querySelectorAll("[data-sing-only]").forEach(b => b.setAttribute("aria-pressed", OPT.sing));
    if (pip) pip.syncState();
  }
  const singOnly = document.getElementById("singOnly");
  const setOpt = (k, v) => {
    OPT[k] = v;
    store.set("view-opts", JSON.stringify(OPT));
    applyOpts();
    holdUntil = 0;
    if (k === "karaoke" && v && S && !songV.hidden && currentVideoSource(S) === "mv" && LINES.length > 0 && (!karaokeTiming || karaokeTiming.songId !== S.id)) {
      loadKaraokeTiming(S);
    }
    if (OPT.scroll && lineEls[curLine]) centerLine(lineEls[curLine]);
    ensureFrame();
  };
  document.querySelectorAll("[data-sing-only]").forEach(b => b.addEventListener("click", () => setOpt("sing", !OPT.sing)));
  document.querySelectorAll("[data-size]").forEach(b => b.addEventListener("click", () => setOpt("size", b.dataset.size)));
  document.querySelectorAll("[data-opt]").forEach(b => b.addEventListener("click", () => setOpt(b.dataset.opt, !OPT[b.dataset.opt])));
  applyOpts();
  // 歌詞下面那一行：中文版是中譯、英文版是羅馬拼音、日文版沒有，開關的名稱跟著換
  const optSub = document.getElementById("optSub");
  if (LANG === "en") optSub.firstElementChild.textContent = T("羅馬拼音");
  if (LANG === "ja") optSub.hidden = true;
  // ── 「速覽」「顯示」「更多」「速度」選單 ──
  // 電腦：貼著按鈕浮出（非強制回應的 dialog，點外面或 Esc 關掉）；手機、平板直放、手機橫拿：從畫面底部拉出的抽屜（強制回應，點暗處、往下滑或 Esc 關掉）
  const SHEET_MQ = matchMedia("(max-width: 900px), (orientation: landscape) and (max-height: 500px)");
  const SHEETS = [
    { dlg: document.getElementById("guideDlg"), btns: ["guideBtn", "mobGuideBtn"] },
    { dlg: document.getElementById("dispDlg"), btns: ["dispBtn"] },
    { dlg: document.getElementById("moreDlg"), btns: ["dockMore"] },
    { dlg: document.getElementById("rateDlg"), btns: ["rateBtn"] },
    { dlg: document.getElementById("songPickDlg"), btns: ["songPickBtn"] },
    { dlg: document.getElementById("songHelpDlg"), btns: ["songHelpBtn", "mobHelpBtn"] }
  ].map(x => ({ ...x, btns: x.btns.map(id => document.getElementById(id)).filter(Boolean) }));
  let sheetFrom = null, sheetOpenY = 0, sheetOpenAt = 0;
  function placeSheet(sh, btn) {
    const panel = sh.dlg.firstElementChild, r = btn.getBoundingClientRect(), w = panel.offsetWidth, h = panel.offsetHeight;
    // 對齊按鈕中間（靠近畫面邊緣時往內收）；下面放得下往下開，不然往上開（工具列在畫面下方，所以通常往上）
    // 兩邊都放不下就開在空間大的那邊，選單裡面自己捲
    panel.style.maxHeight = "";
    const left = Math.max(12, Math.min(innerWidth - w - 12, r.left + r.width / 2 - w / 2)), below = innerHeight - r.bottom - 18, above = r.top - 18;
    const down = h <= below || (h > above && below >= above);
    if (h > (down ? below : above)) panel.style.maxHeight = (down ? below : above) + "px";
    const top = down ? r.bottom + 6 : r.top - 6 - Math.min(h, above);
    Object.assign(sh.dlg.style, { left: left + "px", top: top + "px" });
  }
  function closeSheets() { SHEETS.forEach(sh => { if (sh.dlg.open) sh.dlg.close(); }); }
  function openSheet(sh, btn) {
    const was = sh.dlg.open;
    closeSheets();
    if (was) return;
    sheetFrom = btn;
    sheetOpenY = scrollY;
    sheetOpenAt = performance.now();
    const asSheet = SHEET_MQ.matches;
    sh.dlg.classList.toggle("as-sheet", asSheet);
    sh.dlg.style.left = sh.dlg.style.top = "";
    if (asSheet) sh.dlg.showModal(); else { sh.dlg.show(); placeSheet(sh, btn); }
    // 抽屜裡的項目依序滑上來：照看得到的順序編號（樣式在 .sheet.as-sheet[open] .pop-item）
    if (asSheet) [...sh.dlg.querySelectorAll(".pop-item, .sheet-row")].filter(el => el.getClientRects().length).forEach((el, i) => el.style.setProperty("--i", Math.min(i, 12)));
    sh.btns.forEach(b => b.setAttribute("aria-expanded", "true"));
    // 用鍵盤打開時焦點移到第一個可見項目
    if (!asSheet) {
      const focusable = [...sh.dlg.querySelectorAll("button:not(:disabled), a[href], input:not(:disabled), select:not(:disabled)")].find(el => el.getClientRects().length > 0);
      (focusable || sh.dlg).focus({ preventScroll: true });
    }
  }
  SHEETS.forEach(sh => {
    sh.btns.forEach(b => b.addEventListener("click", ev => { ev.stopPropagation(); openSheet(sh, b); }));
    sh.dlg.querySelectorAll(".sheet-close").forEach(btn => btn.addEventListener("click", () => sh.dlg.close()));
    sh.dlg.addEventListener("close", () => {
      sh.btns.forEach(b => b.setAttribute("aria-expanded", "false"));
      sh.dlg.classList.remove("dragging"); sh.dlg.firstElementChild.style.transform = "";
      if (sheetFrom && document.activeElement && (sh.dlg.contains(document.activeElement) || document.activeElement === document.body)) sheetFrom.focus({ preventScroll: true });
    });
    // 抽屜：點到暗處（dialog 本身，不是裡面的面板）就關
    sh.dlg.addEventListener("click", e => { if (e.target === sh.dlg) sh.dlg.close(); });
    // 抽屜：抓著上面的把手或標題往下拉，拉超過 80px 就關
    const panel = sh.dlg.firstElementChild;
    let drag = null;
    panel.addEventListener("pointerdown", e => {
      if (!sh.dlg.classList.contains("as-sheet") || !e.target.closest(".sheet-grip, .sheet-title, .card-title")) return;
      drag = { y: e.clientY, id: e.pointerId };
      try { panel.setPointerCapture(e.pointerId); } catch (err) {}
      sh.dlg.classList.add("dragging");
    });
    panel.addEventListener("pointermove", e => { if (drag && e.pointerId === drag.id) panel.style.transform = `translateY(${Math.max(0, e.clientY - drag.y)}px)`; });
    const end = e => {
      if (!drag || e.pointerId !== drag.id) return;
      const dy = e.clientY - drag.y; drag = null; sh.dlg.classList.remove("dragging");
      if (dy > 80) sh.dlg.close(); else panel.style.transform = "";
    };
    panel.addEventListener("pointerup", end);
    panel.addEventListener("pointercancel", end);
  });
  // 浮出的選單：點外面、按 Esc、Tab 離開、捲動或改變視窗大小就關
  document.addEventListener("click", e => SHEETS.forEach(sh => { if (sh.dlg.open && !sh.dlg.classList.contains("as-sheet") && !sh.dlg.contains(e.target)) sh.dlg.close(); }));
  document.addEventListener("focusin", e => SHEETS.forEach(sh => {
    if (sh.dlg.open && !sh.dlg.classList.contains("as-sheet") && !sh.dlg.contains(e.target) && !sh.btns.includes(e.target)) sh.dlg.close();
  }));
  document.addEventListener("keydown", e => {
    if (e.key === "Escape") {
      const sh = SHEETS.find(x => x.dlg.open && !x.dlg.classList.contains("as-sheet"));
      if (!sh) return;
      e.stopImmediatePropagation(); sh.dlg.close();
    } else if (e.key === "Tab") {
      const sh = SHEETS.find(x => x.dlg.open && !x.dlg.classList.contains("as-sheet"));
      if (!sh) return;
      const focusables = [...sh.dlg.querySelectorAll("button:not(:disabled), a[href], input:not(:disabled), select:not(:disabled), [tabindex]:not([tabindex='-1'])")].filter(el => el.getClientRects().length > 0);
      if (!focusables.length) { sh.dlg.close(); return; }
      const first = focusables[0], last = focusables[focusables.length - 1];
      if ((e.shiftKey && document.activeElement === first) || (!e.shiftKey && document.activeElement === last)) {
        sh.dlg.close();
      }
    }
  }, true);
  addEventListener("scroll", () => {
    if (performance.now() - sheetOpenAt <= 150 || Math.abs(scrollY - sheetOpenY) <= 8) return;
    SHEETS.forEach(sh => { if (sh.dlg.open && !sh.dlg.classList.contains("as-sheet")) sh.dlg.close(); });
  }, { passive: true });
  addEventListener("resize", () => SHEETS.forEach(sh => { if (sh.dlg.open && sh.dlg.classList.contains("as-sheet") !== SHEET_MQ.matches) sh.dlg.close(); }));
  // 選單裡的動作（分享、回報、沉浸模式這些）做完就收起來；開關類的（日文、卡拉OK…）和會開啟其他視窗的留著，避免剛開就被關掉
  document.querySelectorAll("#moreDlg button:not([aria-pressed]):not([aria-haspopup='dialog']), #moreDlg a, #toolPipMenuBtn, #rateDlg [data-rate]").forEach(el => el.addEventListener("click", () => setTimeout(closeSheets, 0)));

  // ── 一般應援頁使用教學：雙分頁切換、首次 4 步聚光燈引導、重播與 Live 情境微提示 ──
  const songHelpDlg = document.getElementById("songHelpDlg");
  const songHelpReplay = document.getElementById("songHelpReplay");
  if (songHelpDlg) {
    const hTabs = [...songHelpDlg.querySelectorAll('[role="tab"]')];
    const setHelpTab = tab => {
      hTabs.forEach(t => {
        const on = t === tab;
        t.setAttribute("aria-selected", String(on));
        t.tabIndex = on ? 0 : -1;
        const panel = document.getElementById(t.getAttribute("aria-controls"));
        if (panel) panel.hidden = !on;
      });
    };
    hTabs.forEach(t => {
      t.addEventListener("click", () => setHelpTab(t));
      t.addEventListener("keydown", e => {
        if (e.key !== "ArrowLeft" && e.key !== "ArrowRight") return;
        e.preventDefault();
        const i = (hTabs.indexOf(t) + (e.key === "ArrowRight" ? 1 : -1) + hTabs.length) % hTabs.length;
        hTabs[i].focus(); setHelpTab(hTabs[i]);
      });
    });
  }

  let songCoachTimer = 0;
  function startSongCoach(manual) {
    if (!window.ADO_COACH || !S || songV.hidden) return false;
    closeSheets();
    const isCompact = matchMedia("(max-width: 900px)").matches;
    const isTouch = matchMedia("(pointer: coarse)").matches;
    const hasLines = LINES.length > 0;
    const steps = [
      {
        target: isCompact ? ["#miniCueTrack", "#screen"] : ["#cueTrack", "#screen"],
        scrollIntoView: !isCompact,
        getRect: el => {
          const r = el.getBoundingClientRect();
          if (!isCompact || el.id !== "miniCueTrack") return r;
          const timeEl = document.querySelector(".mct-time");
          if (!timeEl) return r;
          const tr = timeEl.getBoundingClientRect();
          const left = Math.min(r.left, tr.left), right = Math.max(r.right, tr.right);
          const top = Math.min(r.top, tr.top), bottom = Math.max(r.bottom, tr.bottom);
          return { left, top, right, bottom, width: right - left, height: bottom - top };
        },
        title: () => hasLines ? T("看色塊掌握應援段落") : T("跟著影片與手燈色練習"),
        body: () => hasLines
          ? T("播 MV 時跟著顏色準備動作；點或拖時間軸上的色塊，直接跳到想練的那段。")
          : T("先按下播放跟著 MV 熟悉旋律，影片下方會標出這首歌的推薦手燈色與重點。"),
        sub: () => S && S.liveVideo ? T("影片下方可切換 MV 與官方 Live 現場版。") : ""
      },
      {
        when: () => hasLines,
        target: ["#lyScroll", "#lines"],
        scrollIntoView: !isCompact,
        maxHeightRatio: isCompact ? 0.36 : 0.42,
        getRect: el => {
          const r = el.getBoundingClientRect();
          if (!isCompact) return r;
          const mvEl = document.querySelector("#song .mv");
          const mvBottom = mvEl ? mvEl.getBoundingClientRect().bottom : 0;
          const top = Math.max(r.top, mvBottom + 6);
          const bottom = Math.min(r.bottom, top + Math.round(innerHeight * 0.32));
          return { left: r.left, top, right: r.right, bottom: Math.max(top + 72, bottom), width: r.width, height: Math.max(72, bottom - top) };
        },
        title: T("點任一句歌詞直接跳播"),
        body: T("歌詞顏色對應大合唱、拍手、喊聲等動作；哪句不熟，直接點那一句就會從頭重播。"),
        sub: () => isCompact ? T("上下滑歌詞可自由預覽，點「回到目前這句」恢復自動捲動。") : T("右上「大合唱」可快速跳到合唱段，「顯示」能切假名、羅馬拼音與背詞遮罩。")
      },
      {
        when: () => hasLines,
        target: ["#toolLoop"],
        scrollIntoView: false,
        radius: isCompact ? 999 : 14,
        title: T("難的地方放慢、重複練"),
        body: () => isCompact
          ? T("點右下循環圖示（重複）會一直重播這一句，重複中點別句還能延伸成 A–B 區間反覆練。")
          : T("按「重複」會一直重播這一句，重複中點別句還能延伸成 A–B 區間反覆練。"),
        sub: () => isCompact ? T("播放速度、字體大小、起拍提示音都在右下「設定」裡。") : T("左側可調 0.5×／0.75× 速度，按鍵盤 R 也能快速開關重複。")
      },
      {
        target: ["#tool-immersive", "#dockMore"],
        scrollIntoView: false,
        radius: isCompact ? 999 : 14,
        title: T("一鍵進 3D 場館預習"),
        body: () => isCompact
          ? T("點右下「沉浸」圖示會帶著這首歌與目前秒數坐進 3D 演唱會場館；點最上方歌名就能快速換歌。")
          : T("按「沉浸」會帶著這首歌與目前秒數坐進 3D 演唱會場館；點最上方歌名就能快速換歌。"),
        sub: () => isTouch ? T("忘記操作隨時點右上角「？」重看教學。") : T("忘記操作隨時點右上角「？」（快捷鍵 ?）重看教學。")
      }
    ];
    return window.ADO_COACH.start(steps, {
      key: "ado-tour-song-v1",
      labels: {
        prev: T("上一步"),
        next: T("下一步"),
        done: T("開始練習"),
        skip: T("略過"),
        close: T("關閉教學"),
        ariaLabel: T("應援練習使用教學"),
        stepOf: (a, b) => T("第 {0}／{1} 步", a, b)
      }
    });
  }
  function scheduleSongCoach(hasTimestamp) {
    clearTimeout(songCoachTimer);
    if (!window.ADO_COACH || !S || songV.hidden) return;
    const forceTour = (() => { try { return new URLSearchParams(location.search).get("tour") === "1"; } catch (e) { return false; } })();
    if (window.ADO_COACH.shouldAuto("ado-tour-song-v1") && (!hasTimestamp || forceTour)) {
      songCoachTimer = setTimeout(() => {
        if (!S || songV.hidden || isPlaying()) return;
        if (dlg.open || logDlg.open || SHEETS.some(sh => sh.dlg.open) || shellMenus.isAnyOpen()) return;
        startSongCoach(false);
      }, 650);
      return;
    }
    // 已看過主引導時，若這首有官方 Live 現場版且還沒提示過，顯示一次不阻斷的情境微提示
    if (S.liveVideo && currentVideoSource(S) !== "live" && window.ADO_COACH.seen("ado-tour-song-v1")) {
      songCoachTimer = setTimeout(() => {
        if (!S || songV.hidden || !S.liveVideo || currentVideoSource(S) === "live") return;
        window.ADO_COACH.microHint("ado-hint-song-live-v1", T("這首有官方現場版，點影片下方的 Live 就能切換"), {
          closeLabel: T("關閉")
        });
      }, 1800);
    }
  }
  if (songHelpReplay) {
    songHelpReplay.addEventListener("click", () => {
      closeSheets();
      setTimeout(() => startSongCoach(true), 80);
    });
  }

  // ── 歌曲頁左上角歌名下拉選單：快速搜尋、篩選、換歌 ──
  const songPickBtn = document.getElementById("songPickBtn");
  const songPickDlg = document.getElementById("songPickDlg");
  const songPickQ = document.getElementById("songPickQ");
  const songPickChips = document.getElementById("songPickChips");
  const songPickList = document.getElementById("songPickList");
  let spFilter = "all", spActive = -1;
  const toHira = str => String(str || "").toLowerCase().replace(/[\u30a1-\u30f6]/g, ch => String.fromCharCode(ch.charCodeAt(0) - 0x60));
  function matchSongPick(x, q) {
    if (x.upcoming) return false;
    if (spFilter === "setlist" && !(mySetlist || []).includes(x.id)) return false;
    if (spFilter === "tagged" && !(x.tips && x.tips.length) && x.free) return false;
    if (spFilter === "orig" && (x.cover || x.collab)) return false;
    if (spFilter === "cover" && !x.cover) return false;
    if (spFilter === "live" && !hasLive(x)) return false;
    if (!q) return true;
    const nq = toHira(q);
    return [x.ja, x.zh, x.en, x.ro, x.id, ...(x.alias || [])].some(v => v && toHira(v).includes(nq));
  }
  function renderSongPick() {
    if (!songPickList) return;
    const q = (songPickQ && songPickQ.value || "").trim();
    const hits = SONGS.filter(x => matchSongPick(x, q));
    spActive = -1;
    if (!hits.length) {
      songPickList.innerHTML = `<li class="sp-empty">找不到符合的歌曲</li>`;
      return;
    }
    songPickList.innerHTML = hits.map(x => {
      const isCur = S && S.id === x.id;
      const sub = otherName(x);
      return `<li><button type="button" class="sp-item${isCur ? " is-cur" : ""}" data-sp-id="${x.id}" role="option" aria-selected="${isCur}">${thumb(x, 40, 40, true)}<span class="sp-t"><b lang="ja">${esc(x.ja)}</b>${sub ? `<small>${esc(sub)}</small>` : ""}</span>${isCur ? '<span class="sp-cur-dot" aria-hidden="true"></span>' : ""}</button></li>`;
    }).join("");
    if (S && !q) {
      const curEl = songPickList.querySelector(".sp-item.is-cur");
      if (curEl) curEl.scrollIntoView({ block: "nearest" });
    }
  }
  if (songPickBtn && songPickDlg) {
    songPickBtn.addEventListener("keydown", e => {
      if (e.key === "Enter" || e.key === " ") { e.preventDefault(); songPickBtn.click(); }
    });
    const origClick = () => {
      setTimeout(() => {
        if (!songPickDlg.open) return;
        if (songPickQ) songPickQ.value = "";
        renderSongPick();
        if (songPickQ && !songPickDlg.classList.contains("as-sheet")) songPickQ.focus({ preventScroll: true });
      }, 0);
    };
    songPickBtn.addEventListener("click", origClick);
    if (songPickQ) {
      songPickQ.addEventListener("input", renderSongPick);
      songPickQ.addEventListener("keydown", e => {
        const items = [...songPickList.querySelectorAll(".sp-item")];
        if (!items.length) return;
        if (e.key === "ArrowDown") {
          e.preventDefault();
          spActive = (spActive + 1) % items.length;
          items.forEach((el, i) => el.classList.toggle("is-hi", i === spActive));
          items[spActive].scrollIntoView({ block: "nearest" });
        } else if (e.key === "ArrowUp") {
          e.preventDefault();
          spActive = (spActive - 1 + items.length) % items.length;
          items.forEach((el, i) => el.classList.toggle("is-hi", i === spActive));
          items[spActive].scrollIntoView({ block: "nearest" });
        } else if (e.key === "Enter") {
          e.preventDefault();
          const target = items[spActive >= 0 ? spActive : 0];
          if (target) target.click();
        }
      });
    }
    if (songPickChips) {
      songPickChips.addEventListener("click", e => {
        const b = e.target.closest("[data-spf]");
        if (!b) return;
        spFilter = b.dataset.spf;
        songPickChips.querySelectorAll("[data-spf]").forEach(el => el.setAttribute("aria-selected", String(el === b)));
        renderSongPick();
      });
    }
    if (songPickList) {
      songPickList.addEventListener("click", e => {
        const b = e.target.closest("[data-sp-id]");
        if (!b) return;
        closeSheets();
        goSong(b.dataset.spId);
      });
    }
  }

  // ── 練習工具 ──
  // 優先級判斷：現場影片 (Live Video) > MV > 演唱會音源 (Live Audio)；有現場影片時預設 Live 優先；播完自動下一首預設開啟
  const TOOL_DEFAULTS = { autonext: true, shuffle: false, related: false, lamp: false, "prefer-live": true, "cue-sound": false, "cue-vibe": false };
  const readTool = k => { const v = store.get("tool-" + k); return v === null ? TOOL_DEFAULTS[k] : v === "1"; };
  const TOOL = { autonext: readTool("autonext"), shuffle: readTool("shuffle"), related: readTool("related") && !readTool("shuffle"), lamp: readTool("lamp"), "prefer-live": readTool("prefer-live"), "cue-sound": readTool("cue-sound"), "cue-vibe": readTool("cue-vibe") };

  // ── 隨機播放：下一首（按鈕、播完自動下一首、歌詞小窗的下一首）照洗過的順序走，全部輪過一次才會重複；上一首回到剛剛聽的那首 ──
  // 洗好的順序和聽過的紀錄只記在這個分頁（sessionStorage），關掉分頁就重來
  const shufList = k => { try { return JSON.parse(session.get(k) || "[]").filter(id => BY[id]); } catch (e) { return []; } };
  function shuffleNext(s) {
    let q = shufList("shuffle-queue").filter(id => id !== s.id);
    if (!q.length) {
      q = SONGS.map(x => x.id).filter(id => id !== s.id);
      for (let i = q.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [q[i], q[j]] = [q[j], q[i]]; }
    }
    session.set("shuffle-queue", JSON.stringify(q));
    return BY[q[0]];
  }
  // 聽過的順序：往回走（按上一首）時退一格，不然接在後面
  function shuffleSeen(s) {
    if (!TOOL.shuffle && !TOOL.related) return;
    const h = shufList("shuffle-hist");
    if (h[h.length - 2] === s.id) h.pop(); else if (h[h.length - 1] !== s.id) h.push(s.id);
    session.set("shuffle-hist", JSON.stringify(h.slice(-80)));
    session.set("shuffle-queue", JSON.stringify(shufList("shuffle-queue").filter(id => id !== s.id)));
  }
  function navSeq(s) {
    if (activePlayList && activePlayList.length && activePlayList.includes(s.id)) {
      return activePlayList.map(id => BY[id]).filter(Boolean);
    }
    if (navQueue && navQueue.length && navQueue.includes(s.id)) {
      return navQueue.map(id => BY[id]).filter(Boolean);
    }
    const cur = currentListSongs();
    if (cur.includes(s)) return cur;
    return ordered();
  }
  function navTargets(s) {
    const seq = navSeq(s), at = seq.indexOf(s);
    if (!TOOL.shuffle && !TOOL.related) return [seq[at - 1] || null, seq[at + 1] || null];
    const h = shufList("shuffle-hist"), prev = h[h.length - 1] === s.id ? BY[h[h.length - 2]] : null;
    if (TOOL.shuffle) return [prev, shuffleNext(s)];
    // 接關聯曲：這個分頁還沒聽過的關聯曲先接；都聽過了就照目前清單順序往下
    const r = relNext(s);
    return [prev, r ? r.s : seq[at + 1] || seq[0], r ? r.why : ""];
  }
  // 下一首按鈕指向哪首、為什麼（接關聯曲時換到那首會跳提示）
  let nextUp = null;
  function paintNav(s) {
    const [prev, next, why] = navTargets(s);
    nextUp = next ? { id: next.id, why } : null;
    const nextWord = TOOL.shuffle ? T("下一首（隨機）") : TOOL.related ? T("下一首（關聯曲）") : T("下一首");
    [["prevSong", prev, T("上一首")], ["nextSong", next, nextWord]].forEach(([id, x, word]) => {
      const a = document.getElementById(id);
      if (x) {
        a.setAttribute("href", songHref(x.id));
        a.setAttribute("aria-label", `${word}：${x.ja}`);
        a.removeAttribute("aria-disabled");
        a.title = `${word}：${x.ja}${id === "nextSong" && why ? `（${why}）` : ""}`;
      } else {
        a.removeAttribute("href");
        a.removeAttribute("title");
        a.setAttribute("aria-label", word);
        a.setAttribute("aria-disabled", "true");
      }
    });
    const nb = document.getElementById("nextSong");
    nb.classList.toggle("is-shuffle", TOOL.shuffle);
    nb.classList.toggle("is-related", TOOL.related);
  }

  // ── 關聯曲：同一位作詞／作曲／編曲者、同一部作品（songs.js 的 CREDIT、SERIES） ──
  // 名字後面括號裡的團名只顯示，比對時拿掉
  const credKey = SHARED.credKey || (n => n.replace(/\s*\(.*\)\s*$/, "").trim());
  const credHas = SHARED.credHas || ((s, part, key) => !!(s.credit && (s.credit[part] || []).some(n => credKey(n) === key)));
  function credRole(s, key) {
    if (SHARED.credRole) return SHARED.credRole(s, key, T);
    const w = credHas(s, "w", key), c = credHas(s, "c", key);
    return w && c ? T("詞曲") : w ? T("作詞") : c ? T("作曲") : credHas(s, "a", key) ? T("編曲") : "";
  }
  const relCache = {};
  function relatedOf(s) {
    if (relCache[s.id]) return relCache[s.id];
    if (SHARED.relatedOf) return (relCache[s.id] = SHARED.relatedOf(s, SONGS, SERIES, T));
    const groups = [], c = s.credit;
    if (c) {
      const names = [...c.w || [], ...c.c || [], ...c.a || []], keys = [...new Set(names.map(credKey))];
      keys.forEach(key => {
        const songs = SONGS.filter(x => x !== s && ["w", "c", "a"].some(p => credHas(x, p, key)));
        if (songs.length) groups.push({ kind: "who", name: names.find(n => credKey(n) === key), role: credRole(s, key), songs: songs.map(x => ({ s: x, role: credRole(x, key) })) });
      });
    }
    SERIES.forEach(g => {
      if (!g.ids.includes(s.id)) return;
      const songs = g.ids.filter(id => id !== s.id && BY[id]).map(id => ({ s: BY[id], role: "" }));
      if (songs.length) groups.push({ kind: "work", name: T(g.name), songs });
    });
    return relCache[s.id] = groups;
  }
  // 理由寫成一句：「同為 てにをは 的作品」「同一部作品：《…》」
  const relWhy = g => g.kind === "who" ? T("同為 {0} 的作品", credKey(g.name)) : T("同一部作品：{0}", g.name);
  function relNext(s) {
    const heard = new Set(shufList("shuffle-hist"));
    for (const g of relatedOf(s)) for (const r of g.songs) if (!heard.has(r.s.id)) return { s: r.s, why: relWhy(g) };
    return null;
  }
  function relHtml(s) {
    return relatedOf(s).map(g => `<div class="rel-g"><p class="rel-h"><b${g.kind === "who" ? ' lang="ja"' : ""}>${esc(g.name)}</b><small>${g.kind === "who" ? T("這首的{0}", esc(g.role)) : T("同一部作品")}</small></p><ul class="rel-list">${g.songs.map(({ s: x, role }) =>
      `<li><a class="rel-link" href="${songHref(x.id)}" data-id="${x.id}">${thumb(x, 64, 36, true)}<span class="rel-t"><b lang="ja">${esc(x.ja)}</b>${role || x.cover ? `<small>${[role, x.cover ? T("翻唱") : ""].filter(Boolean).join("・")}</small>` : ""}</span></a></li>`).join("")}</ul></div>`).join("");
  }
  const extIco = `<svg class="ext" viewBox="0 0 24 24" aria-hidden="true"><path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6"/><polyline points="15 3 21 3 21 9"/><line x1="10" y1="14" x2="21" y2="3"/></svg>`;
  function buildCueSectionHtml(s) {
    if (!s || !SHARED.songCueHighlights) return "";
    const builtin = getBuiltinSong(s.id, "mv");
    const rawLines = builtin && builtin.lyrics;
    if (!rawLines || !rawLines.length) return "";
    const cueSummary = SHARED.songCueHighlights(s, rawLines, LANG, T);
    if (!cueSummary || !cueSummary.items.length) return "";
    const more = cueSummary.totalGroups > cueSummary.items.length
      ? `<p class="guide-cues-more">${esc(T("其餘還有 {0} 處應援段落，播放上方 MV 可跟著同步歌詞完整練習。", cueSummary.totalGroups - cueSummary.items.length))}</p>`
      : "";
    return `<section class="guide-cues" aria-label="${esc(T("應援時間軸重點"))}"><h3 class="guide-cues-h">${esc(T("應援時間軸重點"))}</h3><p class="guide-cues-sub">${esc(T("整首歌共 {0} 句標記應援，以下整理主要段落與時間點：", cueSummary.totalLines))}</p><ol class="guide-cues-list">${cueSummary.items.map(it => `<li><time class="guide-cue-t">${esc(it.timeText)}</time><span class="guide-cue-acts">${it.actNames.map(n => `<b>${esc(n)}</b>`).join("")}</span><span class="guide-cue-txt">${esc(it.detail)}</span></li>`).join("")}</ol>${more}</section>`;
  }
  function syncInlineCues(s) {
    const inlineEl = document.getElementById("songGuideInline");
    if (!inlineEl || inlineEl.dataset.song !== s.id || inlineEl.querySelector(".guide-cues")) return;
    const html = buildCueSectionHtml(s);
    if (!html) return;
    const targetNode = inlineEl.querySelector(".guide-meta-fold, .song-guide-card, .rel-block");
    if (targetNode) targetNode.insertAdjacentHTML("beforebegin", html);
    else inlineEl.insertAdjacentHTML("beforeend", html);
  }
  function paintRelated(s) {
    const groups = relatedOf(s), n = new Set(groups.flatMap(g => g.songs.map(r => r.s.id))).size;
    // 速覽卡：詞曲、關聯曲、本站沒收的同作者作品（建置出來的歌曲頁沒有這塊，第一次用到時補上）
    const card = document.getElementById("songGuideCard");
    if (!card) return;
    let more = document.getElementById("cardMore");
    if (!more) { more = document.createElement("div"); more.id = "cardMore"; card.appendChild(more); }
    const c = s.credit, who = list => list.map(n => `<span lang="ja">${esc(n)}</span>`).join(T("、"));
    const rows = !c ? [] : [[T("作詞"), c.w], [T("作曲"), c.c], [T("編曲"), c.a]].filter(([, v]) => v && v.length).map(([k, v]) => `<dt>${k}</dt><dd>${who(v)}</dd>`);
    if (c && c.x && c.x.length) rows.push(`<dt>${T("延伸聽")}</dt><dd><span class="card-note">${T("本站還沒收、Ado 也唱過的同作者作品")}</span>${c.x.map(t => `<a href="https://www.youtube.com/results?search_query=${encodeURIComponent("Ado " + t)}" target="_blank" rel="noopener" class="live-chip" lang="ja">${esc(t)} ${extIco}</a>`).join(" ")}</dd>`);
    const relHtmlStr = (rows.length ? `<dl class="card-dl card-credit">${rows.join("")}</dl>` : "")
      + (n ? `<section class="rel-block" aria-label="${esc(T("關聯曲"))}"><h3 class="rel-title">${T("關聯曲")}<small>${T("同一位創作者、同一部作品，點了直接換歌")}</small></h3>${relHtml(s)}</section>` : "");
    more.innerHTML = relHtmlStr;
    const inlineEl = document.getElementById("songGuideInline");
    if (inlineEl && inlineEl.dataset.song !== s.id) {
      inlineEl.dataset.song = s.id;
      const dn = otherName(s), p = penOf(s), tipText = s.tips && s.tips.length ? s.tips.join(T("；")) : (s.free ? T("沒有固定應援，自由跟著節奏搖手燈。") : T("應援還在整理，先熟悉旋律。"));
      const cloned = card.cloneNode(true);
      // 內嵌詳情表移除已寫在上方速覽與標題的重複欄位（也叫／發布日期／推薦燈色／應援重點），只留查閱型資料
      ["cardAkaDt", "cardAkaDd", "cardDateDt", "cardDateDd"].forEach(id => { const el = cloned.querySelector("#" + id); if (el) el.remove(); });
      ["cardPen", "cardTips"].forEach(id => {
        const dd = cloned.querySelector("#" + id);
        if (dd) { const dt = dd.previousElementSibling; if (dt && dt.tagName === "DT") dt.remove(); dd.remove(); }
      });
      cloned.removeAttribute("id");
      cloned.querySelectorAll("[id]").forEach(el => el.removeAttribute("id"));
      const h3 = cloned.querySelector(".card-title"); if (h3) h3.remove();
      const relNode = cloned.querySelector(".rel-block");
      if (relNode) relNode.remove();
      const dateStr = LANG === "en" ? (s.date || "") : (s.date || "").replace(/-/g, "/");
      const metaParts = s.upcoming
        ? [LANG === "en" ? `Scheduled ${dateStr}` : LANG === "ja" ? `${dateStr} リリース予定` : `預計 ${dateStr} 發行`, s.len].filter(Boolean)
        : [dateStr, s.len].filter(Boolean);
      const builtin = getBuiltinSong(s.id, "mv");
      const rawLines = builtin && builtin.lyrics ? builtin.lyrics : [];
      const lead = SHARED.songInlineSummary
        ? SHARED.songInlineSummary(s, LANG, p, s.tips, rawLines, T, x => otherName(x))
        : (LANG === "en"
          ? `Ado's "${dn || s.ja}"${dn ? ` (${s.ja})` : ""}${metaParts.length ? ` (${metaParts.join(", ")})` : ""}. ${p.none ? "No live penlight color on record yet: leave it to central control if the venue uses it, otherwise follow the stage lighting or the crowd." : `Recommended penlight: ${p.keys.map(penName).join(", ")}.`} ${tipText}`
          : LANG === "ja"
          ? `「${s.ja}」${metaParts.length ? `（${metaParts.join("・")}）` : ""}。${p.none ? "ライブでのペンライト色の情報はまだありません。無線制御があればそのままで、なければステージの照明や周りに合わせましょう。" : `おすすめペンライト：${p.keys.map(penName).join("・")}。`}${tipText}`
          : `〈${s.ja}〉${dn ? `（${dn}）` : ""}${metaParts.length ? `（${metaParts.join("・")}）` : ""}。${p.none ? "本站還沒有這首的現場手燈色資料：有開中控就交給中控，沒有的話跟著舞台燈光或周圍觀眾。" : `推薦手燈：${p.keys.map(penName).join("、")}。`}${tipText}`);
      inlineEl.innerHTML = `<h2 class="guide-inline-h">${T("〈{0}〉應援速覽", `${esc(s.ja)}${dn ? (LANG === "en" ? ` (${esc(dn)})` : `（${esc(dn)}）`) : ""}`)}</h2><p class="guide-inline-lead">${esc(lead)}</p>${buildCueSectionHtml(s)}`;
      const fold = document.createElement("details");
      fold.className = "guide-meta-fold";
      const sum = document.createElement("summary");
      sum.textContent = T("歌曲應援詳情");
      fold.appendChild(sum);
      fold.appendChild(cloned);
      inlineEl.appendChild(fold);
      if (relNode) inlineEl.appendChild(relNode);
    }
    if (inlineEl && inlineEl.dataset.song === s.id) {
      const prevNext = inlineEl.querySelector(".next-practice");
      if (prevNext) prevNext.remove();
      const nextHtml = buildNextPracticeHtml(s);
      if (nextHtml) {
        const relIn = inlineEl.querySelector(".rel-block:not(.next-practice)");
        if (relIn) relIn.insertAdjacentHTML("beforebegin", nextHtml);
        else inlineEl.insertAdjacentHTML("beforeend", nextHtml);
      }
    }
  }
  function buildNextPracticeHtml(s) {
    if (!s) return "";
    const plays = loadPractice();
    const cnt = id => plays[id] || 0;
    const ok = id => id !== s.id && BY[id] && !BY[id].upcoming;
    const pick = (ids, n, taken) => ids.filter(id => ok(id) && !taken.includes(id))
      .map(id => ({ id, k: cnt(id) + Math.random() * .4 }))
      .sort((a, b) => a.k - b.k)
      .slice(0, n)
      .map(x => x.id);
    const out = [], tag = {};
    pick(mySetlist || [], 2, out).forEach(id => { out.push(id); tag[id] = T("待練清單"); });
    const mustPool = SONGS.filter(x => FREQ_TIER.has(x.id) || (x.tips && x.tips.length)).map(x => x.id);
    pick(mustPool, 5 - out.length, out).forEach(id => { out.push(id); tag[id] = T("推薦必練"); });
    if (out.length < 5) pick(SONGS.map(x => x.id), 5 - out.length, out).forEach(id => { out.push(id); tag[id] = ""; });
    if (!out.length) return "";
    const cards = out.map(id => {
      const x = BY[id], n = cnt(id);
      const sub = [tag[id], n ? T("練過 {0} 次", n) : ""].filter(Boolean).join("・");
      return `<li><a class="rel-link" href="${songHref(x.id)}" data-id="${x.id}">${thumb(x, 320, 180, true)}<span class="rel-t"><b lang="ja">${esc(x.ja)}</b>${sub ? `<small>${esc(sub)}</small>` : ""}</span></a></li>`;
    }).join("");
    return `<section class="rel-block next-practice" aria-label="${esc(T("接著練"))}"><h3 class="rel-title">${esc(T("接著練"))}<small>${esc(T("優先挑你還沒練熟的歌，點了直接換歌"))}</small></h3><ul class="rel-list">${cards}</ul></section>`;
  }
  // 點關聯曲：跟上一首、下一首一樣，在歌曲獨立頁不重新載入整頁
  document.addEventListener("click", ev => {
    const a = ev.target.closest("a.rel-link");
    if (!a) return;
    const d = a.closest("details"); if (d) d.open = false;
    if (a.closest("#guideDlg")) closeSheets();
    if (!PAGE_SONG || ev.metaKey || ev.ctrlKey || ev.shiftKey || ev.altKey || ev.button !== 0) return;
    ev.preventDefault();
    goSong(a.dataset.id);
  });
  // 震動只有支援的手機才有（iPhone 的 Safari 沒有）
  const cueVibeBtn = document.getElementById("tool-cue-vibe");
  if (cueVibeBtn) cueVibeBtn.hidden = !(navigator.vibrate && matchMedia("(pointer: coarse)").matches);
  const paintTools = () => document.querySelectorAll("[data-tool]").forEach(b => b.setAttribute("aria-pressed", TOOL[b.dataset.tool]));

  // ── 邊框光暈與沉浸導覽跳轉 ──
  const toolImmersive = document.getElementById("tool-immersive");

  function updateAmbientColors(s) {
    if (!s || !cueFrame) return;
    const p = penOf(s);
    const cols = p && p.cols && p.cols.length ? p.cols : ["#5d9dfe", "#ff4a5a"];
    cueFrame.style.setProperty("--c1", cols[0]);
    cueFrame.style.setProperty("--c2", cols[1 % cols.length]);
  }

  // 「沉浸」（按鈕、更多選單、F 鍵）：到沉浸導覽（venue/<場館>/），在場館的座位上看這首，帶著秒數和影片版本。
  // 取代原本的沉浸模式。去哪個場館：上次在沉浸導覽看的那個（venue-last，沉浸導覽寫的）有這首就去那裡；
  // 有場次的場館只放預熱歌單，沒有這首就去示意場館（建置時寫進 #immData，見 scripts/build.mjs）
  const IMM = (() => { try { return JSON.parse(document.getElementById("immData").textContent); } catch (e) { return null; } })();
  function immVenueFor(s) {
    if (!IMM || !IMM.ok.includes(s.id)) return "";
    const has = v => IMM.demo.includes(v) || (IMM.lock[v] && (IMM.tours[IMM.lock[v]] || []).includes(s.id));
    let last = "";
    try { last = localStorage.getItem("venue-last") || ""; } catch (e) {}
    return last && has(last) ? last : IMM.def;
  }
  function syncImmersiveBtn() {
    const ok = !!(S && immVenueFor(S));
    document.querySelectorAll("[data-immersive]").forEach(b => { b.disabled = !ok; });
  }
  function toggleImmersive() {
    if (!S || songV.hidden) return;
    const v = immVenueFor(S);
    if (!v) { toast(T("這首還不能在沉浸導覽播放")); return; }
    const src = currentVideoSource(S), q = new URLSearchParams({ song: S.id });
    const t = Math.floor(now());
    // 沉浸導覽沒有這首的現場版時會放 MV，秒數對不上，從頭開始
    if (src === "live" && !IMM.live.includes(S.id)) q.set("src", "mv");
    else {
      if (src === "mv" && S.liveVideo) q.set("src", "mv");
      if (t > 0) q.set("t", String(t));
    }
    q.set("from", "song");
    try { if (player && ready) player.pauseVideo(); } catch (e) {}
    location.href = new URL(`venue/${v}/?${q}`, document.baseURI).href;
  }

  if (toolImmersive) toolImmersive.addEventListener("click", toggleImmersive);

  // ── 歌詞子母畫面小窗（js/pip.js 按需動態載入：Document PiP ＋ Canvas PiP 備援） ──
  const pipDeps = {
    T, esc, ACT, mainAct, gapActOf,
    getSong: () => S,
    isSongVisible: () => !songV.hidden,
    getLines: () => LINES,
    getLineEls: () => lineEls,
    getCurLine: () => curLine,
    getGapEls: () => gapEls,
    getCurGap: () => curGap,
    getOpt: () => OPT,
    now,
    dur: DUR,
    isPlaying,
    beatLen,
    nextIdxAt,
    play,
    pause,
    toast
  };
  let pipPromise = null;
  function initPip(mod) {
    if (pip) return pip;
    if (!mod || !mod.createPipController) return null;
    pip = mod.createPipController(pipDeps);
    if (S && !songV.hidden) pip.prepare();
    return pip;
  }
  function ensurePip() {
    if (pip) return Promise.resolve(pip);
    if (window.ADO_PIP && window.ADO_PIP.createPipController) return Promise.resolve(initPip(window.ADO_PIP));
    if (pipPromise) return pipPromise;
    const src = document.documentElement.dataset.pipJs || `${ROOT}js/pip.js`;
    pipPromise = loadScript(src).then(() => {
      if (!window.ADO_PIP || !window.ADO_PIP.createPipController) { pipPromise = null; return null; }
      return initPip(window.ADO_PIP);
    });
    return pipPromise;
  }
  function togglePip() {
    if (pip) { pip.toggle(); return; }
    ensurePip().then(ctrl => { if (ctrl) ctrl.toggle(); });
  }
  if (window.ADO_PIP && window.ADO_PIP.createPipController) {
    initPip(window.ADO_PIP);
  } else {
    const onLazyPipClick = () => { if (!pip) togglePip(); };
    const toolPipBtnEl = document.getElementById("toolPipBtn");
    const toolPipMenuBtnEl = document.getElementById("toolPipMenuBtn");
    if (toolPipBtnEl) toolPipBtnEl.addEventListener("click", onLazyPipClick);
    if (toolPipMenuBtnEl) toolPipMenuBtnEl.addEventListener("click", onLazyPipClick);
  }

  document.querySelectorAll("[data-tool]").forEach(b => b.addEventListener("click", () => {
    const k = b.dataset.tool;
    if (k === "lamp" && TOOL.lamp && lampStatusText === T("找不到 PenlightSync")) {
      toast(T("請先在電腦開啟 PenlightSync App，並在色彩頁將「取色來源」選為網站"));
      lampConnect();
      return;
    }
    TOOL[k] = !TOOL[k]; store.set("tool-" + k, TOOL[k] ? "1" : (TOOL_DEFAULTS[k] ? "0" : null)); paintTools();
    // 隨機播放、接關聯曲只能開一個
    if ((k === "shuffle" || k === "related") && TOOL[k]) { const o = k === "shuffle" ? "related" : "shuffle"; TOOL[o] = false; store.set("tool-" + o, null); paintTools(); }
    if ((k === "shuffle" || k === "related") && S) {
      if (TOOL[k]) { session.set("shuffle-hist", "[]"); session.set("shuffle-queue", "[]"); shuffleSeen(S); }
      paintNav(S);
      if (k === "shuffle") toast(TOOL.shuffle ? T("隨機播放：下一首會隨機挑，{0} 首輪完才重複", SONGS.length) : T("已關閉隨機播放"));
      else toast(TOOL.related ? T("接關聯曲：下一首先接同一位創作者或同一部作品的歌") : T("已關閉接關聯曲"));
    }
    if (k === "autonext" && !TOOL.autonext) cancelNextUp();
    if (k === "cue-sound" || k === "cue-vibe") {
      if (TOOL[k]) {
        // 提示跟著大字提醒的倒數走：提醒關著就一起打開；馬上試一下，知道是什麼感覺
        if (!alertOn) { alertOn = true; paintAlert(); store.set("alert-off", "0"); }
        if (k === "cue-vibe") navigator.vibrate(45);
        else { const ac = cueAudio(); if (ac) Promise.resolve(ac.resume()).then(() => cueHint(1)).catch(() => {}); }
      }
      toast(TOOL[k] ? T("已開啟：動作開始前 4 拍會提示") : T("已關閉起拍提示"));
    }
    if (k === "lamp") {
      if (TOOL.lamp) { lampConnect(); }
      else { lampDisconnect(true); }
    }
    if (k === "prefer-live") {
      toast(TOOL["prefer-live"] ? T("已開啟：有官方現場畫面的歌曲優先播放 Live 版") : T("已關閉優先播放 Live 版"));
      if (S && S.liveVideo) {
        switchVideoSource(TOOL["prefer-live"] ? "live" : "mv");
      }
    }
  }));
  paintTools();

  const videoSourcePill = document.getElementById("videoSourcePill");
  if (videoSourcePill) {
    videoSourcePill.addEventListener("click", e => {
      const btn = e.target.closest("[data-video-source]");
      if (!btn || btn.disabled) return;
      switchVideoSource(btn.dataset.videoSource);
    });
  }
  // 播完自動下一首：浮出 3.5 秒視覺倒數條（像素 Ado 揮手燈待機），可取消或立即切換
  const nextUpEl = document.getElementById("nextUp");
  const nextUpArt = document.getElementById("nextUpArt");
  const nextUpTitle = document.getElementById("nextUpTitle");
  const nextUpGo = document.getElementById("nextUpGo");
  const nextUpCancel = document.getElementById("nextUpCancel");
  const nextUpFill = document.getElementById("nextUpFill");
  const NEXT_UP_MS = 3500;
  function cancelNextUp() {
    if (!nextUpState) return;
    if (nextUpState.raf) cancelAnimationFrame(nextUpState.raf);
    nextUpState = null;
    if (nextUpEl) {
      nextUpEl.classList.remove("show");
      nextUpEl.hidden = true;
    }
    if (nextUpFill) nextUpFill.style.transform = "scaleX(0)";
  }
  function showNextUp(nx) {
    if (!nx || !nextUpEl) { if (nx) goSong(nx.id); return; }
    cancelNextUp();
    if (nextUpArt && !nextUpArt.firstChild) nextUpArt.innerHTML = ART.wave;
    if (nextUpTitle) nextUpTitle.textContent = nx.ja;
    const dock = document.getElementById("dock");
    if (dock) {
      const dr = dock.getBoundingClientRect();
      nextUpEl.style.bottom = dr.height > 0 && dr.top < innerHeight ? `${Math.round(innerHeight - dr.top + 12)}px` : "";
    }
    nextUpEl.hidden = false;
    void nextUpEl.offsetWidth;
    nextUpEl.classList.add("show");
    const t0 = performance.now();
    const st = { id: nx.id, raf: 0 };
    nextUpState = st;
    const tick = nowMs => {
      if (nextUpState !== st) return;
      const p = Math.min(1, Math.max(0, (nowMs - t0) / NEXT_UP_MS));
      if (nextUpFill) nextUpFill.style.transform = `scaleX(${p.toFixed(4)})`;
      if (p >= 1) {
        const targetId = st.id;
        cancelNextUp();
        goSong(targetId);
        return;
      }
      st.raf = requestAnimationFrame(tick);
    };
    st.raf = requestAnimationFrame(tick);
  }
  if (nextUpGo) nextUpGo.addEventListener("click", () => {
    const id = nextUpState && nextUpState.id;
    cancelNextUp();
    if (id) goSong(id);
  });
  if (nextUpCancel) nextUpCancel.addEventListener("click", cancelNextUp);
  function ended() {
    if (!TOOL.autonext || !S) return;
    let nx = null;
    if (!TOOL.shuffle && !TOOL.related) {
      const seq = navSeq(S), at = seq.indexOf(S);
      nx = at >= 0 ? seq.slice(at + 1).find(x => Boolean(x && (x.yt || x.nico))) : null;
    } else {
      nx = navTargets(S)[1];
    }
    if (nx) showNextUp(nx);
  }

  // ── 手燈連動（PenlightSync，js/penlight.js） ──
  let lampHasConnected = false;
  let lampLastSent = null, lampLastSentWallTime = 0, lampSeq = 0, lampStatusText = "";
  const lampStatusEl = document.getElementById("tool-lamp-status");
  const toolLampEl = document.getElementById("tool-lamp");
  const lampLiveBadgeEl = document.getElementById("lampLiveBadge");

  function setLampStatus(text, isLinked = false) {
    lampStatusText = text;
    if (lampStatusEl) lampStatusEl.textContent = text ? " " + text : "";
    if (toolLampEl) {
      if (isLinked) toolLampEl.classList.add("lamp-linked");
      else toolLampEl.classList.remove("lamp-linked");
    }
    if (lampLiveBadgeEl) {
      lampLiveBadgeEl.hidden = !isLinked;
    }
  }

  function handleLampState(nextState, detail = {}) {
    if (detail.msg && detail.msg.type === "hello") {
      if (detail.lamp === "linked") {
        const wasLinked = lampStatusText === T("已連動");
        setLampStatus(T("已連動"), true);
        if (!wasLinked) toast(T("✨ 已與 PenlightSync 手燈連動！"));
      } else if (detail.lamp === "connecting") {
        setLampStatus(T("手燈連線中…"), false);
      } else {
        setLampStatus(T("App 已開，手燈未連"), false);
      }
      return;
    }
    if (nextState === "connecting" || nextState === "reconnecting") {
      if (TOOL.lamp) setLampStatus(T("連線中…"), false);
    } else if (nextState === "connected") {
      if (!lampHasConnected) {
        lampHasConnected = true;
        toast(T("已連上 PenlightSync"));
      }
      lampLastSent = null;
    } else if (nextState === "unavailable") {
      const isSec = detail.reason === "SecurityError" || (detail.error && detail.error.name === "SecurityError");
      setLampStatus(isSec ? T("瀏覽器阻擋本機連線（建議用 Chrome／Edge）") : T("找不到 PenlightSync"), false);
    } else if (nextState === "error") {
      if (detail.reason === "SecurityError" || (detail.error && detail.error.name === "SecurityError")) {
        setLampStatus(T("瀏覽器阻擋本機連線（建議用 Chrome／Edge）"), false);
      }
    } else if (nextState === "disconnected") {
      lampLastSent = null;
      if (!TOOL.lamp || detail.enabled === false) setLampStatus("", false);
    }
  }

  function createFallbackLampClient(onState) {
    let ws = null, timer = null, retries = 0, enabled = false, state = "disconnected";
    const setState = (s, d = {}) => { state = s; onState(s, { state: s, enabled, retryCount: retries, ...d }); };
    const connect = () => {
      if (timer) { clearTimeout(timer); timer = null; }
      if (!enabled || typeof WebSocket !== "function") { if (typeof WebSocket !== "function") setState("unavailable"); return; }
      if (ws && (ws.readyState === WebSocket.CONNECTING || ws.readyState === WebSocket.OPEN)) return;
      setState("connecting");
      try {
        const cur = new WebSocket("ws://127.0.0.1:51730/ado");
        ws = cur;
        cur.onopen = () => { if (cur !== ws) return; retries = 0; setState("connected"); };
        cur.onmessage = ev => {
          if (cur !== ws) return;
          try {
            const msg = JSON.parse(ev.data);
            if (msg && msg.type === "hello") setState("connected", { lamp: msg.lamp ?? null, msg });
          } catch (e) {}
        };
        cur.onerror = () => {};
        cur.onclose = () => {
          if (cur !== ws) return;
          ws = null;
          if (!enabled) { setState("disconnected"); return; }
          if (retries < 12) { retries++; setState("reconnecting"); timer = setTimeout(connect, 5000); }
          else setState("unavailable");
        };
      } catch (e) {
        if (!enabled) return;
        if (e && e.name === "SecurityError") { setState("unavailable", { reason: "SecurityError", error: e }); return; }
        if (retries < 12) { retries++; setState("reconnecting"); timer = setTimeout(connect, 5000); }
        else setState("unavailable");
      }
    };
    const sendImmediate = p => {
      if (!ws || ws.readyState !== WebSocket.OPEN) return false;
      try { ws.send(typeof p === "string" ? p : JSON.stringify(p)); return true; } catch (e) { return false; }
    };
    const disconnect = stop => {
      if (timer) { clearTimeout(timer); timer = null; }
      retries = 0;
      if (ws) {
        if (stop) sendImmediate(stop);
        try { ws.close(); } catch (e) {}
        ws = null;
      }
      setState("disconnected");
    };
    return {
      connect,
      disconnect,
      send: sendImmediate,
      sendImmediate,
      isConnected: () => !!(ws && ws.readyState === WebSocket.OPEN),
      isEnabled: () => enabled,
      setEnabled: v => { enabled = !!v; if (!enabled && timer) { clearTimeout(timer); timer = null; } },
      get state() { return state; }
    };
  }

  let lampClient = null;
  let penlightPromise = null;
  function ensurePenlight() {
    if (window.ADO_PENLIGHT && window.ADO_PENLIGHT.createPenlightClient) return Promise.resolve(window.ADO_PENLIGHT);
    if (penlightPromise) return penlightPromise;
    const src = document.documentElement.dataset.penlightJs || `${ROOT}js/penlight.js`;
    penlightPromise = loadScript(src).then(() => {
      if (!window.ADO_PENLIGHT) penlightPromise = null;
      return window.ADO_PENLIGHT || null;
    });
    return penlightPromise;
  }
  function getOrCreateLampClient(mod) {
    if (lampClient) return lampClient;
    lampClient = mod && mod.createPenlightClient
      ? mod.createPenlightClient({ url: "ws://127.0.0.1:51730/ado", throttleMs: 200, maxRetries: 8, onState: handleLampState })
      : createFallbackLampClient(handleLampState);
    return lampClient;
  }

  function lampDisconnect(sendStop) {
    if (lampClient) {
      lampClient.setEnabled(false);
      lampClient.disconnect(sendStop ? { v: 1, type: "stop" } : undefined);
    }
    setLampStatus("", false);
    lampLastSent = null;
  }

  function lampStop() {
    if (lampClient && lampClient.isConnected()) {
      lampClient.sendImmediate({ v: 1, type: "stop" });
    }
    lampLastSent = null;
  }

  function lampConnect() {
    if (!TOOL.lamp || matchMedia("(pointer: coarse)").matches) return;
    if (lampClient) {
      lampClient.setEnabled(true);
      lampClient.connect();
      return;
    }
    ensurePenlight().then(mod => {
      if (!TOOL.lamp || matchMedia("(pointer: coarse)").matches) return;
      const client = getOrCreateLampClient(mod);
      client.setEnabled(true);
      client.connect();
    });
  }

  function currentCue(t) {
    if (!TAGGED) return "free";
    const gi = gapEls.length && (t > 0 || isPlaying()) ? gapEls.findIndex(g => t >= g.start - 0.1 && t < g.end) : -1;
    const li = gi >= 0 && !gapEls[gi].el.classList.contains("ln") ? -1 : lineAt(t);
    if (li < 0) return "";
    const l = LINES[li];
    if (l && l.listen) return "listen";
    const c = cueAt(t);
    if (!c) return "";
    // 只有在整首歌為抒情歌（如夜明けと蛍、ドライフラワー），或該句明確標記為 listen 時，才送 listen
    const isBallad = S && S.acts && S.acts.length === 1 && S.acts[0] === "listen";
    if (c.acts && c.acts.length) {
      if (c.acts.includes("listen")) return "listen";
      return mainAct(c.acts) || "";
    }
    if (isBallad) return "listen";
    return "";
  }

  // 跟 PenlightSync「網站」取色模式（SiteLightEvaluator，自動節奏）同一套規則：沉浸模式的 3D 觀眾手燈用，現場看起來跟實體手燈一致
  // 一般段落每 2 拍換色；拍手、喊聲、跳躍、135 BPM 以上每拍換；副歌高潮（8 拍）連續鼓聲每半拍換；沒有拍點資料每 4 秒換；安靜聽亮度減半
  function lampLook(t) {
    const isLive = S && currentVideoSource(S) === "live";
    const n = penOf(S).cols.length || 1, bd = S ? BEAT[S.id] : null, cueName = currentCue(t), cx = isLive ? null : CLIMAX[S.id];
    const bpm = bd && bd[0] > 0 ? bd[0] : 0;
    const climax = cx != null && t >= cx && t < cx + (bpm ? 8 * 60 / bpm : 4);
    const listen = cueName === "listen", hype = cueName === "jump" || cueName === "call" || cueName === "clap" || climax;
    const mod = k => ((k % n) + n) % n;
    let idx = 0;
    if (n > 1 && bpm) {
      const x = (t - (isLive ? 0 : bd[1])) / (60 / bpm), k = Math.floor(x), bar = mod4(k);
      const roll = climax || (hype && bpm >= 125) || (bar === 3 && x - k >= .5 && bpm >= 115);
      idx = mod(roll ? Math.floor(x * 2) : (hype || bpm >= 135) ? k : Math.floor(k / 2));
    } else if (n > 1) idx = mod(Math.floor(t / 4));
    return { idx, bright: climax ? 1 : listen ? .5 : 1, cue: cueName };
  }
  const mod4 = k => ((k % 4) + 4) % 4;

  function lampFrame(t, playing) {
    if (!TOOL.lamp || !lampClient || !lampClient.isConnected()) return;
    if (!S || songV.hidden) return;

    const nowWall = performance.now();
    // 一秒最多 5 則（發送間隔至少 200ms）
    if (nowWall - lampLastSentWallTime < 200) return;

    const cue = currentCue(t);
    let shouldSend = false;

    if (!lampLastSent) {
      shouldSend = true;
    } else if (lampLastSent.song !== S.id) {
      shouldSend = true;
    } else if (lampLastSent.playing !== playing) {
      shouldSend = true;
    } else if (lampLastSent.rate !== RATE) {
      shouldSend = true;
    } else if (lampLastSent.cue !== cue) {
      shouldSend = true;
    } else {
      // 預估影片秒數（真實經過秒數乘以播放速度）
      const elapsedSec = (nowWall - lampLastSentWallTime) / 1000;
      const predictedT = lampLastSent.playing ? (lampLastSent.t + elapsedSec * lampLastSent.rate) : lampLastSent.t;
      if (Math.abs(t - predictedT) > 0.3) {
        shouldSend = true; // 偵測到跳轉超過 0.3 秒
      } else if (playing && nowWall - lampLastSentWallTime >= 1000) {
        shouldSend = true; // 播放中每 1 秒心跳校時
      }
    }

    if (shouldSend) {
      const pen = penOf(S);
      const isLive = currentVideoSource(S) === "live";
      const bData = isLive ? null : BEAT[S.id];
      const beat = bData ? { bpm: bData[0], offset: bData[1], barKnown: Boolean(bData[2]) } : null;
      const climax = !isLive && CLIMAX[S.id] != null ? CLIMAX[S.id] : null;
      const roundedT = Math.round(t * 100) / 100;

      lampSeq++;
      const payload = {
        v: 1,
        type: "state",
        seq: lampSeq,
        song: S.id,
        title: S.zh || S.ja || S.id,
        playing: Boolean(playing),
        t: roundedT,
        rate: RATE,
        colors: pen.cols,
        colorsSet: !pen.none,
        beat,
        climax,
        cue
      };

      try {
        const ok = lampClient.send(payload);
        if (ok !== false) {
          lampLastSent = { song: S.id, playing: Boolean(playing), rate: RATE, cue, t: roundedT };
          lampLastSentWallTime = nowWall;
        }
      } catch (e) {}
    }
  }

  if (TOOL.lamp && !matchMedia("(pointer: coarse)").matches) {
    lampConnect();
  }
  addEventListener("pagehide", lampStop);

  // 分享目前時間：網址後面加 @秒數，打開就從那裡開始
  document.getElementById("shareBtn").addEventListener("click", async () => {
    if (!S) return;
    // 正式網站（有每首歌的獨立頁）分享那首的頁面，連結預覽才會是那首歌；本機預覽沒有獨立頁，用 # 網址
    const t = Math.floor(now()), at = t ? `#${S.id}@${t}` : "";
    // 建置過的網頁才有 data-lyrics；baseURI 是這個語言的根目錄（歌曲頁有 <base href="../../">）
    const url = LYV ? new URL(`song/${S.id}/`, document.baseURI).href + at : `${location.origin}${location.pathname}${at || "#" + S.id}`;
    closeSheets();
    const text = `${S.ja}${t ? " " + fmt(t) : ""}｜${T("Ado 應援指南")}`;
    if (navigator.share && matchMedia("(pointer: coarse)").matches) { try { await navigator.share({ title: text, url }); return; } catch (e) { if (e.name === "AbortError") return; } }
    try { await navigator.clipboard.writeText(url); toast(t ? T("已複製連結（從 {0} 開始）", fmt(t)) : T("已複製連結")); }
    catch (e) { prompt(T("複製這個連結："), url); }
  });

  // 回報錯誤／意見回饋：開啟預先填好的 Google 表單（表單「Ado 應援指南｜回報與意見回饋」，帳號 kuti36.work）
  // entry 是各題的編號；form 留空時改成複製文字
  const REPORT = { form: "https://docs.google.com/forms/d/e/1FAIpQLSd7f7-x0jHfDrObA4cD7D6HiAyZ2CN2BOiP1gTIffZYKW3XPg/viewform", entry: { song: "1258710218", time: "504224952", line: "1328755778", kind: "792721747", note: "1740176641" } };
  const dlg = document.getElementById("reportDlg"), rpKind = document.getElementById("rpKind"), rpNote = document.getElementById("rpNote");
  let rpData = null;
  // 歌曲頁的「回報錯誤」帶入歌曲、時間和這一句；頁尾的「意見回饋」不指定歌曲
  function openReport(onSong) {
    closeSheets();
    document.getElementById("reportH").textContent = onSong ? T("回報錯誤") : T("意見回饋");
    document.getElementById("rpWhere").hidden = !onSong;
    if (onSong) {
      pause();
      const t = now(), l = LINES[lineAt(t)];
      rpData = { song: `${S.ja}（${S.id}）`, time: fmt(t) + `（${t.toFixed(1)} 秒）`, line: l ? (l.ja || l.zh || "") : T("（還沒開始）") };
      rpKind.selectedIndex = 0;
    } else {
      rpData = { song: "", time: "", line: "" };
      rpKind.value = "功能建議";
    }
    document.getElementById("rpSong").textContent = rpData.song;
    document.getElementById("rpTime").textContent = rpData.time;
    document.getElementById("rpLine").textContent = rpData.line;
    rpNote.value = "";
    document.getElementById("rpHint").textContent = REPORT.form ? T("按送出會開啟 Google 表單，上面的內容已經幫你填好。") : T("回報表單還沒開放，按送出會把內容複製起來。");
    document.getElementById("rpSend").textContent = REPORT.form ? T("開啟表單") : T("複製內容");
    dlg.showModal();
  }
  document.getElementById("reportBtn").addEventListener("click", () => { if (S) openReport(true); });
  document.getElementById("feedbackBtn").addEventListener("click", () => openReport(false));
  // 首頁常見問題旁邊的「沒找到答案？問問站長」也打開同一個意見回饋
  document.querySelectorAll("[data-feedback]").forEach(b => b.addEventListener("click", () => openReport(false)));
  dlg.addEventListener("close", async () => {
    if (dlg.returnValue !== "send" || !rpData) return;
    const d = { ...rpData, kind: rpKind.value, note: rpNote.value.trim() };
    if (REPORT.form) {
      const q = Object.entries(REPORT.entry).filter(([k, e]) => e && d[k]).map(([k, e]) => `entry.${e}=${encodeURIComponent(d[k])}`).join("&");
      const win = open(`${REPORT.form}?usp=pp_url&${q}`, "_blank", "noopener");
      if (win) return;
    }
    const text = `【Ado 應援指南 回報】${d.song ? `\n歌曲：${d.song}\n時間：${d.time}\n這一句：${d.line}` : ""}\n問題：${d.kind}${d.note ? "\n說明：" + d.note : ""}`;
    try { await navigator.clipboard.writeText(text); toast(T("已複製回報內容")); } catch (e) { prompt(T("複製這段內容："), text); }
  });

  // 更新日誌：第一次打開時讀 CHANGELOG.md（## 版本、- 項目、`程式碼`、[文字](網址)）
  const logDlg = document.getElementById("logDlg"), logBody = document.getElementById("logBody");
  const LOG_URL = "https://github.com/Gcree/ado-guide/blob/main/CHANGELOG.md";
  let logLoaded = false;
  const inline = t => esc(t).replace(/`([^`]+)`/g, "<code>$1</code>").replace(/\[([^\]]+)\]\((https?:[^)\s]+)\)/g, '<a href="$2" target="_blank" rel="noopener">$1</a>');
  function renderLog(md) {
    let html = "", open = false;
    for (const raw of md.split("\n")) {
      const ln = raw.trim(), h = ln.match(/^##\s+(\S+)(?:\s+[—-]\s+(.+))?$/);
      if (h || !ln.startsWith("- ")) { if (open) { html += "</ul>"; open = false; } }
      if (h) html += `<h3>${inline(h[1])}${h[2] ? `<small>${inline(h[2])}</small>` : ""}</h3>`;
      else if (ln.startsWith("- ")) { if (!open) { html += "<ul>"; open = true; } html += `<li>${inline(ln.slice(2))}</li>`; }
    }
    return html + (open ? "</ul>" : "");
  }
  document.getElementById("logBtn").addEventListener("click", async () => {
    logDlg.showModal();
    if (logLoaded) return;
    try {
      const r = await fetch(ROOT + "CHANGELOG.md", { cache: "no-cache" });
      if (!r.ok) throw 0;
      logBody.innerHTML = renderLog(await r.text()); logLoaded = true;
    } catch (e) { logBody.innerHTML = `<p>${T('讀不到更新日誌，可以到 <a href="{0}" target="_blank" rel="noopener">GitHub</a> 看。', LOG_URL)}</p>`; }
  });

  // 鍵盤：首頁按 / 聚焦搜尋；歌曲頁空白鍵播放／暫停，← → 上一句、下一句（在輸入框裡不搶按鍵）
  addEventListener("keydown", e => {
    if (e.metaKey || e.ctrlKey || e.altKey || dlg.open || logDlg.open || SHEETS.some(sh => sh.dlg.open) || shellMenus.isAnyOpen()) return;
    if (e.target.closest("input, textarea, select, [contenteditable]")) return;
    if (!homeEl.hidden && e.key === "/") {
      e.preventDefault();
      if (isElInView(heroSearch)) {
        q.focus();
        if (q.value.trim()) renderHeroSuggest();
      } else if (listQ) {
        if (!isElInView(listSearch)) songsSec.scrollIntoView({ block: "start", behavior: reduce ? "auto" : "smooth" });
        listQ.focus({ preventScroll: !isElInView(listSearch) });
      } else if (q) {
        scrollTo({ top: 0, behavior: reduce ? "auto" : "smooth" });
        q.focus({ preventScroll: true });
      }
      return;
    }
    if (!S || songV.hidden) return;
    if (e.key === "?") {
      const sh = SHEETS.find(x => x.dlg && x.dlg.id === "songHelpDlg");
      if (sh && sh.btns[0]) { e.preventDefault(); openSheet(sh, sh.btns[0]); }
      return;
    }
    if (e.key === "f" || e.key === "F") {
      e.preventDefault();
      toggleImmersive();
      return;
    }
    if (!ready) return;
    if (e.key === "r" || e.key === "R") {
      e.preventDefault();
      toggleLoop();
    } else if (e.key === "p" || e.key === "P") {
      e.preventDefault();
      togglePip();
    } else if (e.key === " " || e.key === "k" || e.key === "K") {
      if (e.target.closest("button, summary, a") && e.key === " ") return;
      e.preventDefault(); isPlaying() ? pause() : play();
    } else if ((e.key === "ArrowLeft" || e.key === "ArrowRight") && LINES.length && e.target !== cueTrack) {
      e.preventDefault();
      // 重複中：整段循環往前／往後移一句
      if (LOOP) { shiftLoop(e.key === "ArrowRight" ? 1 : -1); return; }
      const t = now(), li = lineAt(t), cur = lastStartedAt(t);
      // 往前：這句剛開始 1.5 秒內就回上一句，不然回這句開頭（空白間奏中則回到上一句）
      const to = e.key === "ArrowRight" ? LINES[cur + 1] : (li >= 0 ? (t - LINES[li].t > 1.5 ? LINES[li] : LINES[li - 1]) : LINES[cur]);
      if (to) { holdUntil = 0; seek(to.t); }
    }
  });

  // ── 路由：#歌曲 id 開歌曲頁，其他回首頁 ──
  // 回清單時捲回離開前的位置
  let listY = 0, lastView = null, hasRouted = false;
  // GA 換頁：只在真的換到另一首歌或回首頁時記一次（跳秒數 @t、首頁錨點 #faq 不算），第一次進站由 gtag config 自己記
  function trackView(s) {
    const view = s ? s.id : "";
    if (view === lastView) return;
    const first = lastView === null;
    lastView = view;
    if (first || typeof gtag !== "function") return;
    gtag("event", "page_view", {
      page_title: document.title,
      page_location: location.href.split("@")[0],
      ...(s ? { song_id: s.id, song_name: s.ja } : {})
    });
  }
  // 語言切換的連結跟著目前這首歌走：中文在根目錄、英文在 en/、日文在 jp/；沒開歌時留在同一種頁（歌曲練習頁連到另一語言的歌曲練習頁，不是首頁）
  const LANG_DIR = { zh: "", en: "en/", ja: "jp/" };
  function syncLangLinks(s) {
    const rest = s ? `song/${s.id}/` : PAGE_KIND === "songs" ? "songs/" : "";
    document.querySelectorAll("[data-lang-link]").forEach(a => {
      const code = a.dataset.langLink, here = code === LANG;
      a.href = (here ? "" : ROOT + LANG_DIR[code]) + rest || "./";
      if (a.hasAttribute("aria-checked")) a.setAttribute("aria-checked", String(here));
      else if (here) a.setAttribute("aria-current", "true"); else a.removeAttribute("aria-current");
    });
  }
  function route() {
    if (songsPageHash(location.hash)) { toSongsPage(location.hash); return; }
    // 每首歌的獨立頁（song/<id>/）沒有 # 時直接開那首
    const rawH = location.hash.slice(1) || pathSong();
    let h = rawH;
    routeSource = null;
    let routeFilter = null;
    let routePlay = false;
    const qIdx = h.indexOf("?");
    if (qIdx >= 0) {
      const q = new URLSearchParams(h.slice(qIdx + 1));
      const sVal = (q.get("src") || "").toLowerCase();
      if (sVal === "live" || sVal === "mv") routeSource = sVal;
      const fVal = (q.get("f") || "").toLowerCase();
      if (fVal) routeFilter = fVal;
      routePlay = q.get("play") === "1";
      h = h.slice(0, qIdx);
    }
    const parsedList = parseListHash(h, VALID_SONG_IDS);
    // #list=a,b,c?play=1：直接從清單第一首開始練（巡演頁的「練這組」），上一首／下一首照清單走；回首頁時仍顯示這份分享清單
    if (parsedList && parsedList.length && routePlay) {
      sharedList = parsedList;
      filter = "setlist";
      activePlayList = [...parsedList];
      saveNavQueue(null);
      h = parsedList[0];
      if (!PAGE_SONG) history.replaceState(null, "", hereHash(`#${h}`));
      else if (h !== PAGE_SONG) history.replaceState(null, "", new URL(`song/${h}/`, document.baseURI));
      else history.replaceState(null, "", location.pathname);
    }
    let [id, at] = h.split("@"), s = BY[id];
    if (!s && parsedList === null && h === "random") {
      const pool = SONGS.filter(x => !x.hold && !x.sug && Boolean(x.yt) && (x.free || (x.tips && x.tips.length > 0)));
      const pick = pool[Math.floor(Math.random() * pool.length)];
      if (pick) {
        s = pick;
        id = pick.id;
        if (!PAGE_SONG) history.replaceState(null, "", hereHash(`#${pick.id}`));
        else if (pick.id !== PAGE_SONG) history.replaceState(null, "", new URL(`song/${pick.id}/`, document.baseURI));
      }
    }
    syncLangLinks(s);
    if (s) {
      closeHeroSuggest();
      if (!homeV.hidden) listY = scrollY;
      if (hasRouted && !homeV.hidden) {
        enteredSongFromHome = true;
        songNavDepth = 0;
      } else if (hasRouted && S && S !== s) {
        songNavDepth++;
      }
      syncBackBtn();
      document.documentElement.classList.add("seen");
      document.body.classList.add("on-song"); document.documentElement.classList.add("on-song"); syncThemeColor();
      hidePwaToast(false);
      homeV.hidden = true; songV.hidden = false;
      ensureFrame();
      if (smoothCtrl) smoothCtrl.stop();
      openSong(s, Math.max(0, Math.floor(+at || 0)));
      if (sc) sc.scrollTop = 0;
      scrollTo({ top: 0, left: 0, behavior: "instant" });
      if (smoothCtrl) smoothCtrl.stop();
      if (hasRouted && sTitleEl && (!document.activeElement || document.activeElement === document.body || !songV.contains(document.activeElement) || (document.activeElement.tagName === "A" && !document.activeElement.hasAttribute("href")))) {
        sTitleEl.tabIndex = -1;
        sTitleEl.focus({ preventScroll: true });
      }
      trackView(s);
    } else {
      const wasSong = !songV.hidden;
      activePlayList = null;
      saveNavQueue(null);
      if (parsedList !== null) {
        sharedList = parsedList;
        filter = "setlist";
      } else if (routeFilter && ["original", "collab", "all", "frequent", "cheer", "live", "cover", "setlist"].includes(routeFilter)) {
        sharedList = null;
        filter = routeFilter;
        if (filter === "live") liveSub = "all";
        if (filter === "frequent") freqSub = "all";
      } else if (wasSong && sharedList && !h) {
        sharedList = null;
        if (filter === "setlist" && !mySetlist.length) filter = "original";
      }
      ensureHomeReady();
      closeSheets();
      clearTimeout(songCoachTimer);
      if (window.ADO_COACH) window.ADO_COACH.stop(false);
      stopFrame();
      clearTimeout(readyTimer); clearTimeout(muteTimer); clearRippleTimers();
      switchSeq++; karaokeLoadSeq++; karaokeLoadingId = null; karaokeTiming = null;
      if (pip) pip.close();
      lampStop(); pause(); hideAlert(); cancelNextUp(); setVideoLoading(false); S = null;
      document.body.classList.remove("on-song"); document.documentElement.classList.remove("on-song"); syncThemeColor();
      songV.hidden = true; homeV.hidden = false;
      syncBar();
      document.title = PAGE_SONG ? T("Ado 應援指南") : PAGE_TITLE;
      syncFilterChips();
      syncSubFilters();
      syncSetlistUi();
      renderList();
      heroShow();
      syncHeroVisit();
      const targetId = parsedList !== null ? "songs" : h;
      const target = targetId && document.getElementById(targetId);
      if (smoothCtrl) smoothCtrl.stop();
      if (target) target.scrollIntoView({ block: "start" }); else scrollTo({ top: listY, left: 0, behavior: "instant" });
      if (smoothCtrl) smoothCtrl.stop();
      requestAnimationFrame(syncBar);
      if (MICRO && MICRO.heads) requestAnimationFrame(() => MICRO.heads(".home-head"));
      if (hasRouted && wasSong && (!document.activeElement || document.activeElement === document.body || songV.contains(document.activeElement))) {
        const focusEl = target || document.getElementById("heroH");
        if (focusEl) { focusEl.tabIndex = -1; focusEl.focus({ preventScroll: true }); }
      }
      trackView(null);
    }
    hasRouted = true;
  }
  // 點清單／最新歌曲卡片進歌曲頁時，記下被點的縮圖供站內 View Transition 共元素飛入影片框
  document.addEventListener("click", e => {
    const a = e.target && e.target.closest && e.target.closest('a[href^="#"]');
    if (!a || a.closest("#glassStage") || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || e.button !== 0) return;
    const th = a.querySelector(".thumb") || a.closest(".song, .card, li")?.querySelector(".thumb");
    if (th) pendingMorphEl = th;
  }, true);
  // 主視覺正中間那張點下去時自己做轉場（縮圖放大成影片框），這次換頁不用交叉淡化
  let quietNav = false, heroShow = () => {};
  addEventListener("hashchange", () => {
    const dir = pendingSongDir;
    pendingSongDir = "";
    const cls = dir === "next" ? "vt-song-next" : dir === "prev" ? "vt-song-prev" : "";
    if (quietNav) { quietNav = false; pendingMorphEl = null; route(); } else transition(route, cls);
  });

  // ── 首頁主視覺（js/home-hero.js，僅首頁載入）：CD 圖示、斜線輪播、新手須知 3D 輪播、巡演倒數 ──
  const homeHero = window.ADO_HOME_HERO && window.ADO_HOME_HERO.createHomeHero
    ? window.ADO_HOME_HERO.createHomeHero({
      SONGS, homeV, songV, reduce, T, esc, penOf, PENC,
      tapPlay, route,
      setQuietNav: v => { quietNav = v; }
    })
    : null;
  heroShow = () => { if (homeHero) homeHero.show(); };

  // ── 首頁新手須知：行前注意事項的勾選框（委派給 ADO_SHELL.initGuideCheck，與新手須知頁共用「guide-check」） ──
  {
    const checkBox = document.querySelector("#homeNotes [data-check-key]");
    if (checkBox) {
      const ticket = checkBox.closest(".is-prep");
      SHELL.initGuideCheck(checkBox, {
        readyTarget: ticket,
        toggleDone: false,
        onChange: b => {
          if (b.checked) {
            microPop(b.nextElementSibling, 1.25);
            const mascot = ticket && ticket.querySelector(".ap-guide");
            if (mascot) replay(mascot, "ap-boop", 380);
          }
        }
      });
      const prepMascot = ticket && ticket.querySelector(".ap-guide");
      if (prepMascot) prepMascot.addEventListener("click", () => replay(prepMascot, "ap-boop", 380));
    }
  }
  // 點擊客串像素 Ado 的小反應彩蛋（不攔截首頁第 1–5 張規定卡連結）
  document.addEventListener("click", ev => {
    const cameoSvg = ev.target.closest && ev.target.closest(".empty-cameo .ap-cameo, .empty > .ap-cameo");
    if (cameoSvg) replay(cameoSvg, "ap-boop", 380);
  });

  // ── 首頁訪客人數徽章：每個瀏覽器首次打開首頁時向計數端點登記一次，記住專屬序號並同步顯示累計總數 ──
  let visitInited = false;
  function appendTplNumber(parent, tpl, numText, cls) {
    const [pre, post = ""] = tpl.split("\u0000");
    if (pre) parent.append(document.createTextNode(pre));
    const b = document.createElement("b");
    b.className = cls;
    b.textContent = numText;
    parent.append(b);
    if (post) parent.append(document.createTextNode(post));
  }
  function paintHeroVisit(n, total) {
    const el = document.getElementById("heroVisit");
    if (!el) return;
    const num = Math.floor(Number(n));
    if (!Number.isSafeInteger(num) || num <= 0) return;
    const tot = Math.floor(Number(total));
    const hasTotal = Number.isSafeInteger(tot) && tot >= num;
    const locale = LANG === "ja" ? "ja-JP" : LANG === "en" ? "en-US" : "zh-TW";
    el.textContent = "";
    const bar = document.createElement("span");
    bar.className = "hero-visit-bar";
    bar.setAttribute("aria-hidden", "true");
    const nthEl = document.createElement("span");
    nthEl.className = "hero-visit-nth";
    appendTplNumber(nthEl, T("你是第 {0} 位來到這的 Ado 民", "\u0000"), num.toLocaleString(locale), "hero-visit-n");
    el.append(bar, nthEl);
    if (hasTotal) {
      const totEl = document.createElement("span");
      totEl.className = "hero-visit-total";
      appendTplNumber(totEl, T("共 {0} 位", "\u0000"), tot.toLocaleString(locale), "hero-visit-n");
      el.append(" ", totEl);
    }
    el.hidden = false;
  }
  function syncHeroVisit() {
    const el = document.getElementById("heroVisit");
    if (!el || homeV.hidden || visitInited || IS_SEARCH_BOT) return;
    // 換語系的預先載入（js/nav.js）：還在背景、使用者不一定會切過來，等真的顯示了才登記
    if (document.prerendering) { document.addEventListener("prerenderingchange", syncHeroVisit, { once: true }); return; }
    visitInited = true;
    const KEY = "ado-visitor-nth";
    const saved = Number.parseInt(store.get(KEY) || "", 10);
    const api = (document.querySelector('meta[name="ado-visit-api"]')?.content || "").trim().replace(/\/+$/, "");
    if (Number.isSafeInteger(saved) && saved > 0) {
      paintHeroVisit(saved);
      if (!api) return;
      fetch(api, { method: "GET", mode: "cors", cache: "no-store" })
        .then(r => (r.ok ? r.json() : null))
        .then(d => {
          const total = d && Number.isSafeInteger(d.count) && d.count > 0 ? Math.max(d.count, saved) : 0;
          if (total) paintHeroVisit(saved, total);
        })
        .catch(() => {});
      return;
    }
    if (!api) return;
    fetch(api, { method: "POST", mode: "cors", cache: "no-store" })
      .then(r => (r.ok ? r.json() : null))
      .then(d => {
        const count = d && Number.isSafeInteger(d.count) && d.count > 0 ? d.count : 0;
        if (!count) return;
        store.set(KEY, String(count));
        paintHeroVisit(count, count);
      })
      .catch(() => {});
  }

  // ── 換語系接著看（js/nav.js 呼叫）：按語言連結時 save() 記下這首歌播到哪、MV 或 Live、在播還是暫停（歌單頁則是 # 後面的篩選），
  // 新語言的頁面一顯示就 restore()。另一語言的頁面常常已在背景預先載好、開過這首歌，所以這裡是「接回同一秒」不是重開
  window.ADO_HANDOFF = {
    save() {
      if (S && !songV.hidden) {
        const out = { song: S.id, src: currentVideoSource(S) };
        // 播放器還沒準備好（還在載入）就不記秒數和播放狀態，新頁面照平常自己開始播
        if (ready && vid) { out.t = Math.round(now() * 10) / 10; out.paused = !isPlaying(); }
        return out;
      }
      return location.hash.length > 1 ? { hash: location.hash } : null;
    },
    restore(d) {
      if (!d || typeof d !== "object") return;
      if (d.song) {
        if (!S || S.id !== d.song || songV.hidden) return;
        const src = d.src === "live" && S.liveVideo ? "live" : "mv";
        const t = Math.max(0, +d.t || 0);
        if (t < 1 && !d.paused && src === currentVideoSource(S)) return;
        routeSource = src;
        openSong(S, t);
        resumePaused = !!d.paused;
        return;
      }
      const h = typeof d.hash === "string" ? d.hash : "";
      if (h.length > 1 && !location.hash && !PAGE_SONG && !songsPageHash(h)) {
        history.replaceState(null, "", hereHash(h));
        route();
      }
    }
  };

  route();
  // 從首頁搜尋帶過來的字（songs/?q=…）：填進歌單篩選，網址拿掉 ?q
  if (PAGE_KIND === "songs" && !location.hash) {
    const pq = new URLSearchParams(location.search).get("q");
    if (pq && pq.trim()) {
      history.replaceState(null, "", location.pathname);
      jumpToListSearch(pq.trim().slice(0, 60));
    }
  }

  // 返回按鈕：從站內其他頁（如巡演專頁）進來就準確回上一頁；從本頁首頁點進來就平滑清 hash；外部點進來則導回首頁
  if (backBtn) {
    backBtn.addEventListener("click", ev => {
      if (ev.metaKey || ev.ctrlKey || ev.shiftKey || ev.altKey || ev.button !== 0) return;
      if (enteredSongFromHome) {
        if (!PAGE_SONG && location.hash) {
          ev.preventDefault();
          location.hash = "";
        }
        return;
      }
      if (entryReturnUrl) {
        ev.preventDefault();
        if (songNavDepth === 0 && history.length > 1) {
          history.back();
        } else {
          location.href = entryReturnUrl;
        }
        return;
      }
      if (!PAGE_SONG && location.hash) {
        ev.preventDefault();
        location.hash = "";
      }
    });
  }
  const markBtn = document.querySelector("header.bar a.mark");
  if (markBtn) {
    markBtn.addEventListener("click", ev => {
      if (PAGE_KIND === "home" && location.hash) {
        ev.preventDefault();
        location.hash = "";
      }
    });
  }

  // ── 播放同步迴圈：只在歌曲頁且播放中才排下一幀；首頁、歌單頁與暫停狀態完全停止 rAF ──
  function frame() {
    frameId = 0;
    let keepRunning = false;
    try {
      if (songV.hidden || !S) return;
      guardClip();
      update();
      const playing = isPlaying(), t = now();
      updateClipBar(t, playing);
      lampFrame(t, playing);
      loopCheck(t, playing);
      countPractice(t, playing);
      if (pip) pip.update();
      keepRunning = playing;
    } catch (err) {
      console.error(err);
      keepRunning = !songV.hidden && !!S && isPlaying();
    } finally {
      if (keepRunning && !frameId) {
        frameId = requestAnimationFrame(frame);
      }
    }
  }
})();
