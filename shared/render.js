(function (root, factory) {
  if (typeof define === "function" && define.amd) {
    define([], factory);
  } else if (typeof module === "object" && module.exports) {
    module.exports = factory();
  } else {
    root.ADO_SHARED = factory();
  }
})(typeof globalThis !== "undefined" ? globalThis : typeof self !== "undefined" ? self : this, function () {
  "use strict";

  const ACT_MAP = {
    sing:    { name: "大合唱",   icon: "i-sing",    how: "跟著一起唱" },
    clap:    { name: "拍手",     icon: "i-clap",    how: "跟著節拍拍手" },
    wave:    { name: "舉手揮動", icon: "i-wave",    how: "舉手前後揮" },
    sway:    { name: "輕搖手燈", icon: "i-sway",    how: "胸前輕輕左右搖" },
    jump:    { name: "跳躍",     icon: "i-jump",    how: "跟著節奏跳" },
    call:    { name: "喊聲",     icon: "i-call",    how: "跟著喊短句" },
    gesture: { name: "手勢",     icon: "i-gesture", how: "跟 Ado 做同樣的動作" },
    listen:  { name: "安靜聽",   icon: "i-listen",  how: "留給 Ado 唱" }
  };

  const PENC = {
    青: ["藍", "#5d9dfe"],
    水: ["水藍", "#5fd4ff"],
    白: ["白", "#f2efe8"],
    赤: ["紅", "#ff4a5a"],
    桃: ["粉紅", "#ff7ab8"],
    紫: ["紫", "#a374ff"],
    橙: ["橘", "#ff9a3c"],
    黄: ["黃", "#ffd84a"],
    緑: ["綠", "#4ee08a"]
  };

  const RAINBOW = [..."赤橙黄緑水青紫"];
  const PEN_ORDER = ["青", "水", "白", "赤", "桃", "紫", "橙", "黄", "緑", "彩"];
  const TIER_LABEL = { 1: "必練", 2: "跟唱・聆聽", 3: "看巡演" };

  const defaultT = (src, ...args) =>
    String(src).replace(/\{(\d+)\}/g, (m, i) => (args[i] !== undefined ? args[i] : m));
  const resolveT = T => (typeof T === "function" ? T : defaultT);

  const ESC_MAP = { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" };
  const esc = str => String(str ?? "").replace(/[&<>"']/g, c => ESC_MAP[c]);

  const fmt = sec => {
    const n = Math.max(0, Number(sec) || 0);
    return `${Math.floor(n / 60)}:${String(Math.floor(n % 60)).padStart(2, "0")}`;
  };

  function isoDuration(len) {
    if (!len) return "";
    const match = String(len).trim().match(/^(\d+):([0-5]\d)$/);
    if (!match) return "";
    return `PT${Number(match[1])}M${Number(match[2])}S`;
  }

  const isNote = txt => /^（[^）]+）$/.test(String(txt || "").trim());

  function isOffbeat(txt, T) {
    if (!txt) return false;
    const s = String(txt);
    if (s.includes("反拍")) return true;
    if (typeof T === "function") {
      const tr = T("反拍");
      return !!tr && s.includes(tr);
    }
    return false;
  }

  function penName(k, T, full = false) {
    const t = resolveT(T);
    if (k === "彩") return t("彩色");
    const entry = PENC[k];
    if (!entry) return String(k || "");
    const word = t(entry[0]);
    return full ? t("{0}色", word) : word;
  }

  // 歌曲練習頁主視覺（推薦練習紙張輪播）正中間那首的應援小抄：動作＋手燈色、一句重點。建置時預渲染和 app.js 換歌共用同一份
  function paperTip(tips) {
    return (tips || []).slice(0, 4).reduce((best, t) => (!best || String(t).length < String(best).length ? t : best), "");
  }
  function paperActsHTML(s, PEN, T) {
    const t = resolveT(T);
    // 只畫圖示（動作各自的顏色）和手燈色圓點；文字給螢幕閱讀器和滑鼠提示
    const list = (s.acts || []).filter(a => a !== "listen" && ACT_MAP[a]);
    const names = list.map(a => t(ACT_MAP[a].name)).join(t("、"));
    const acts = list.length ? `<span class="sh-act-i" title="${esc(names)}">${list.map(a => `<svg class="a-${a}" aria-hidden="true"><use href="#${ACT_MAP[a].icon}"/></svg>`).join("")}<span class="sr-only">${esc(names)}</span></span>` : "";
    const p = penOf(s, PEN, t);
    const penT = t("手燈 {0}", p.shortText);
    const pen = p.none ? "" : `<span class="sh-pen" title="${esc(penT)}">${p.cols.slice(0, 7).map(c => `<i aria-hidden="true" style="--c:${c}"></i>`).join("")}<span class="sr-only">${esc(penT)}</span></span>`;
    return acts + pen;
  }

  function penOf(s, PEN, T) {
    if (typeof PEN === "function") {
      T = PEN;
      PEN = undefined;
    }
    const t = resolveT(T);
    const raw = s && !s.hold && PEN && PEN[s.id];
    const pen = raw && raw[0] !== "?" ? raw : "";
    const keys = [...(pen || "青")];
    const words = keys.map(k => penName(k, t));
    const none = !pen;
    const sep = t("、");
    return {
      keys,
      words,
      none,
      text: none
        ? t("藍色（未指定）")
        : keys.map(k => penName(k, t, true)).join(sep),
      shortText: none ? t("藍（未指定）") : words.join(sep),
      cols: keys.flatMap(k => (k === "彩" ? RAINBOW : [k]).map(c => (PENC[c] ? PENC[c][1] : PENC.青[1])))
    };
  }

  function penDots(s, PEN, T) {
    if (typeof PEN === "function") {
      T = PEN;
      PEN = undefined;
    }
    const t = resolveT(T);
    const p = penOf(s, PEN, t);
    const dots = p.keys
      .map(k => (k === "彩" ? '<i class="rb"></i>' : `<i style="--c:${PENC[k] ? PENC[k][1] : PENC.青[1]}"></i>`))
      .join("");
    return `<span class="dots" aria-label="${esc(t("螢光棒：") + p.shortText)}">${dots}</span>`;
  }

  function jaHTML(txt, sung = []) {
    const str = String(txt ?? "");
    const out = [];
    const re = /([\u4e00-\u9fff々〆ヵヶ]+)[(（]([\u3040-\u30ffー]+)[)）]/g;
    const hit = new Set();
    (Array.isArray(sung) ? sung : []).forEach(w => {
      if (!w) return;
      const i = str.lastIndexOf(w);
      if (i >= 0) for (let j = i; j < i + w.length; j++) hit.add(j);
    });
    // 英文、數字連在一起的字包成一組（.kw），一個單字不會被拆到兩行
    let kIndex = 0;
    let word = [];
    const flush = () => {
      if (word.length) out.push(word.length > 1 ? `<span class="kw">${word.join("")}</span>` : word[0]);
      word = [];
    };
    const k = (i, html, latin) => {
      const rot = (((kIndex * 7) % 15) - 7).toFixed(1) + "deg";
      const span = `<span class="k${hit.has(i) ? " sung" : ""}" style="--i:${kIndex++};--rot:${rot}">${html}</span>`;
      if (latin) word.push(span);
      else {
        flush();
        out.push(span);
      }
    };
    const chars = (chunk, at) => {
      for (const c of chunk) {
        k(at, esc(c), /[A-Za-z0-9'’!?,.\-]/.test(c));
        at += c.length;
      }
    };
    let last = 0;
    let m;
    while ((m = re.exec(str))) {
      chars(str.slice(last, m.index), last);
      k(m.index, `<ruby>${esc(m[1])}<rt>${esc(m[2])}</rt></ruby>`);
      last = re.lastIndex;
    }
    chars(str.slice(last), last);
    flush();
    return out.join("");
  }

  function jaStaticHTML(txt, sung = []) {
    const str = String(txt ?? "");
    const re = /([\u4e00-\u9fff々〆ヵヶ]+)[(（]([\u3040-\u30ffー]+)[)）]/g;
    const hit = new Set();
    (Array.isArray(sung) ? sung : []).forEach(w => {
      if (!w) return;
      const i = str.lastIndexOf(w);
      if (i >= 0) for (let j = i; j < i + w.length; j++) hit.add(j);
    });
    const out = [];
    let inSung = false;
    const setSung = next => {
      if (next === inSung) return;
      out.push(next ? '<span class="sung">' : "</span>");
      inSung = next;
    };
    const pushPlain = (chunk, at) => {
      for (const c of chunk) {
        setSung(hit.has(at));
        out.push(esc(c));
        at += c.length;
      }
    };
    let last = 0;
    let m;
    while ((m = re.exec(str))) {
      pushPlain(str.slice(last, m.index), last);
      setSung(hit.has(m.index));
      out.push(`<ruby>${esc(m[1])}<rt>${esc(m[2])}</rt></ruby>`);
      last = re.lastIndex;
    }
    pushPlain(str.slice(last), last);
    setSung(false);
    return out.join("");
  }

  function songCueHighlights(s, lines, code, T) {
    if (!s || s.hold || !Array.isArray(lines) || !lines.length) {
      return { items: [], totalGroups: 0, totalLines: 0 };
    }
    const t = resolveT(T);
    const cleanLyric = jp => {
      const stripped = String(jp || "").replace(/([\u4e00-\u9fff々〆ヵヶ]+)[(（][\u3040-\u30ffー]+[)）]/g, "$1").trim();
      return stripped.length > 36 ? stripped.slice(0, 35) + "…" : stripped;
    };
    const sep = code === "en" ? " / " : "／";
    const grouped = [];
    let totalLines = 0;

    for (const l of lines) {
      if (!l) continue;
      const sing = Array.isArray(l.sing) ? l.sing.filter(Boolean) : [];
      const rawActs = Array.isArray(l.acts) ? l.acts.filter(a => ACT_MAP[a] && a !== "listen") : [];
      const acts = sing.length && !rawActs.includes("sing") ? ["sing", ...rawActs] : rawActs;
      const callText = l.call ? (isOffbeat(l.call, t) ? t("反拍拍手") : t(l.call)) : "";
      if (!acts.length && !callText) continue;
      totalLines++;

      const time = Math.max(0, Number(l.time) || 0);
      const actKeys = acts.length ? acts : ["call"];
      const actNames = actKeys.map(a => t(ACT_MAP[a].name));
      let detail = "";
      if (callText) {
        detail = sing.length ? `${callText} · ${[...new Set(sing)].join(sep)}` : callText;
      } else if (sing.length) {
        detail = [...new Set(sing)].join(sep);
      } else if (l.jp) {
        detail = isNote(l.jp) ? t(l.jp.trim()) : cleanLyric(l.jp);
      } else {
        detail = actNames.join(sep);
      }

      const key = `${actKeys.join(",")}||${detail}`;
      const prev = grouped[grouped.length - 1];
      if (prev && prev.key === key && time - prev.lastTime <= 12) {
        prev.lastTime = time;
        continue;
      }
      grouped.push({
        key,
        time,
        lastTime: time,
        timeText: fmt(time),
        acts: actKeys,
        actNames,
        detail
      });
    }

    const items = grouped.slice(0, 16).map(({ time, timeText, acts, actNames, detail }) => ({
      time,
      timeText,
      acts,
      actNames,
      detail
    }));
    return { items, totalGroups: grouped.length, totalLines };
  }

  const credKey = n => String(n || "").replace(/\s*\(.*\)\s*$/, "").trim();
  const credHas = (s, part, key) =>
    !!(s && s.credit && Array.isArray(s.credit[part]) && s.credit[part].some(n => credKey(n) === key));

  function credRole(s, key, T) {
    const t = resolveT(T);
    const w = credHas(s, "w", key);
    const c = credHas(s, "c", key);
    return w && c ? t("詞曲") : w ? t("作詞") : c ? t("作曲") : credHas(s, "a", key) ? t("編曲") : "";
  }

  function relatedOf(s, SONGS, SERIES, T) {
    if (!s) return [];
    const t = resolveT(T);
    const songsList = Array.isArray(SONGS) ? SONGS : [];
    const seriesList = Array.isArray(SERIES) ? SERIES : [];
    const groups = [];
    const c = s.credit;
    if (c) {
      const names = [...(c.w || []), ...(c.c || []), ...(c.a || [])];
      const keys = [...new Set(names.map(credKey))];
      keys.forEach(key => {
        const songs = songsList.filter(
          x => x && x !== s && (!s.id || x.id !== s.id) && ["w", "c", "a"].some(p => credHas(x, p, key))
        );
        if (songs.length) {
          groups.push({
            kind: "who",
            name: names.find(n => credKey(n) === key),
            role: credRole(s, key, t),
            songs: songs.map(x => ({ s: x, role: credRole(x, key, t) }))
          });
        }
      });
    }
    const byId = new Map(songsList.map(x => [x.id, x]));
    seriesList.forEach(g => {
      if (!g || !Array.isArray(g.ids) || !g.ids.includes(s.id)) return;
      const songs = g.ids.filter(id => id !== s.id && byId.has(id)).map(id => ({ s: byId.get(id), role: "" }));
      if (songs.length) groups.push({ kind: "work", name: t(g.name), songs });
    });
    return groups;
  }

  const mainAct = acts => {
    const list = Array.isArray(acts) ? acts : [];
    return list.find(a => a !== "listen") || (list.length ? "listen" : "");
  };

  const lineAct = l => {
    if (!l) return "";
    const sing = Array.isArray(l.sing) ? l.sing : [];
    const acts = Array.isArray(l.acts) ? l.acts : [];
    return sing.length ? "sing" : mainAct(acts.filter(a => a !== "sing")) || mainAct(acts);
  };

  // 大字提醒「大合唱」子句時間窗：只唱整句裡的某一段（例如 giragira 的「ギラギラ」）時，
  // 把進度條與字元亮起縮在該片段原本的區間，不把「ギラギラ」拖到整句唱完才結束。
  function singWindow(line, end, wordTimings = null) {
    const start = Math.max(0, Number(line && (line.t ?? line.time)) || 0);
    const lineEnd = Math.max(start + 0.5, Number(end) || start + 0.5);
    const vocalEnd = start + Math.max(0.5, (lineEnd - start) * 0.9);
    const ja = String((line && line.ja) || "");
    const sing = Array.isArray(line && line.sing) ? line.sing.filter(Boolean) : [];
    if (!ja || !sing.length) {
      return { t0: start, t1: vocalEnd, startRatio: 0, endRatio: 1, partial: false };
    }
    const hit = new Set();
    sing.forEach(w => {
      const i = ja.lastIndexOf(w);
      if (i >= 0) for (let j = i; j < i + w.length; j++) hit.add(j);
    });
    if (!hit.size) {
      return { t0: start, t1: vocalEnd, startRatio: 0, endRatio: 1, partial: false };
    }
    const re = /([\u4e00-\u9fff々〆ヵヶ]+)[(（]([\u3040-\u30ffー]+)[)）]/g;
    const unitHit = [];
    let last = 0, m;
    while ((m = re.exec(ja))) {
      for (let i = last; i < m.index; i++) unitHit.push(hit.has(i));
      unitHit.push(hit.has(m.index));
      last = re.lastIndex;
    }
    for (let i = last; i < ja.length; i++) unitHit.push(hit.has(i));

    const total = Math.max(1, unitHit.length);
    let firstIdx = -1, lastIdx = -1;
    const sungUnitIndices = [];
    for (let i = 0; i < unitHit.length; i++) {
      if (unitHit[i]) {
        if (firstIdx < 0) firstIdx = i;
        lastIdx = i;
        sungUnitIndices.push(i);
      }
    }
    if (firstIdx < 0) {
      return { t0: start, t1: vocalEnd, startRatio: 0, endRatio: 1, partial: false };
    }
    const startRatio = firstIdx / total;
    const endRatio = (lastIdx + 1) / total;
    let t0 = start + startRatio * (vocalEnd - start);
    let t1 = start + endRatio * (vocalEnd - start);

    if (Array.isArray(wordTimings) && wordTimings.length === unitHit.length) {
      const starts = [], ends = [];
      for (const idx of sungUnitIndices) {
        const wt = wordTimings[idx];
        if (wt && Number.isFinite(wt.start)) starts.push(wt.start);
        if (wt && Number.isFinite(wt.end)) ends.push(wt.end);
      }
      if (starts.length && ends.length) {
        t0 = Math.min(...starts);
        t1 = Math.max(t0 + 0.25, Math.max(...ends));
      }
    }
    return { t0, t1, startRatio, endRatio, partial: startRatio > 0.02 || endRatio < 0.98 };
  }

  const defaultNamePart = (s, code) =>
    code === "ja"
      ? ""
      : code === "en"
        ? (s.en && s.en !== s.ja ? s.en : (s.ro && s.ro !== s.ja ? s.ro : ""))
        : (s.zh && s.zh !== s.ja ? s.zh : (s.en && s.en !== s.ja ? s.en : ""));

  function songInlineSummary(s, code, pen, tips, lines, T, namePart) {
    const t = resolveT(T);
    const dn = typeof namePart === "function"
      ? namePart(s, code)
      : typeof namePart === "string"
        ? namePart
        : defaultNamePart(s, code);
    const safeLines = Array.isArray(lines) ? lines : [];
    const safeTips = Array.isArray(tips) ? tips : [];
    const safePen = pen || { none: true, words: [] };
    const cheerLines = safeLines.filter(l => (l.acts || []).some(a => a !== "listen")).length;
    const actNames = (s.acts || []).filter(a => a !== "listen" && ACT_MAP[a]).map(a => t(ACT_MAP[a].name));
    const tie = s.tie ? t(s.tie) : "";
    const album = s.album ? t(s.album) : "";
    const liveNames = (s.lives || []).map(l => t(l.concert));
    const dateSlash = String(s.date || "").replace(/-/g, "/");
    const lenEn = s.len ? ` (${s.len})` : "";
    const lenJa = s.len ? `（${s.len}）` : "";
    const lenZh = s.len ? `（長度 ${s.len}）` : "";

    if (code === "en") {
      const leadEn = s.upcoming
        ? `Ado's "${dn || s.ja}"${dn ? ` (${s.ja})` : ""} is scheduled for cover album release on ${s.date}${lenEn}${tie ? `, featured in ${tie}` : ""}${album ? `, included on "${album}"` : ""}.`
        : `Ado's "${dn || s.ja}"${dn ? ` (${s.ja})` : ""} was released on ${s.date}${lenEn}${s.cover ? " as a cover track" : ""}${tie ? `, featured in ${tie}` : ""}${album ? `, and included on "${album}"` : ""}.`;
      const parts = [
        leadEn,
        safePen.none
          ? "No live penlight color on record yet: leave it to central control if the venue uses it, otherwise follow the stage lighting or the crowd."
          : `Recommended concert penlight color: ${(safePen.words || []).join(", ")}.`,
        safeTips.length
          ? `${s.orig ? "Original-song live reference (not yet confirmed at Ado shows) — main" : "Main"} audience participation${actNames.length ? ` (${actNames.join(", ")})` : ""}${cheerLines ? ` across ${cheerLines} cued lyric ${cheerLines === 1 ? "line" : "lines"}` : ""}: ${safeTips.join("; ")}.`
          : (s.free
            ? "There is no fixed chant or clap routine for this track—sway your penlight naturally to the beat and enjoy Ado's vocals."
            : s.upcoming
              ? "This track has not been released yet; official MV, audio, and chant cues will be updated after release."
              : "Confirmed live chant cues for this track are still being documented; practice along with the official MV and synced lyrics above."),
        liveNames.length ? `Official live audio/video releases are also available (${liveNames.join(", ")}).` : ""
      ];
      return parts.filter(Boolean).join(" ");
    }
    if (code === "ja") {
      const leadJa = s.upcoming
        ? `「${s.ja}」は ${dateSlash} リリース予定の Ado の${s.cover ? "カバー" : ""}楽曲${lenJa}です${tie ? `。タイアップ：${tie}` : ""}${album ? `${tie ? "、" : "。"}収録：${album}` : ""}。`
        : `「${s.ja}」は ${dateSlash} に公開された Ado の楽曲${lenJa}です${s.cover ? "（カバー曲）" : ""}${tie ? `。タイアップ：${tie}` : ""}${album ? `${tie ? "、" : "。"}収録：${album}` : ""}。`;
      const parts = [
        leadJa,
        safePen.none
          ? "ライブでのペンライト色の情報はまだありません。無線制御があればそのままで、なければステージの照明や周りに合わせましょう。"
          : `ライブのおすすめペンライト色は「${(safePen.words || []).join("・")}」です。`,
        safeTips.length
          ? `${s.orig ? "原曲ライブ参考（Ado公演未確認）の" : ""}主な応援ポイント${actNames.length ? `（${actNames.join("・")}）` : ""}${cheerLines ? `（同期歌詞 ${cheerLines} 行に合図あり）` : ""}：${safeTips.join("／")}。`
          : (s.free
            ? "この曲は固定のコールや手拍子の決まりがなく、リズムに合わせて自由にペンライトを振りながら Ado の歌声を聴くスタイルです。"
            : s.upcoming
              ? "この曲は未公開のため、リリース後に公式動画・音源やライブ応援情報を更新予定です。"
              : "この曲のライブ応援はまだ情報整理中のため、まずは公式MVと同期歌詞でメロディーを予習しておくのがおすすめです。"),
        liveNames.length ? `公式ライブ音源・映像（${liveNames.join("・")}）も公開されています。` : ""
      ];
      return parts.filter(Boolean).join(" ");
    }
    const leadZh = s.upcoming
      ? `〈${s.ja}〉${dn ? `（${dn}）` : ""}是 Ado 預計於 ${dateSlash} 發行的翻唱專輯曲目${lenZh}${tie ? `，為${tie}` : ""}${album ? `，收錄於${album.startsWith("《") ? album : `《${album}》`}` : ""}。`
      : `〈${s.ja}〉${dn ? `（${dn}）` : ""}是 Ado 於 ${dateSlash} 推出的${s.cover ? "翻唱" : ""}歌曲${lenZh}${tie ? `，為${tie}` : ""}${album ? `，收錄於${album.startsWith("《") ? album : `《${album}》`}` : ""}。`;
    const parts = [
      leadZh,
      safePen.none
        ? "本站還沒有這首的現場手燈色資料：有開中控就交給中控，沒有的話跟著舞台燈光或周圍觀眾。"
        : `演唱會推薦手燈顏色為「${(safePen.words || []).join("、")}」，也可搭配 PenlightSync 隨音樂自動變色。`,
      safeTips.length
        ? `${s.orig ? "以下為參考原曲現場慣例整理（Ado 現場尚未確認），" : ""}主要應援方式包含${actNames.length ? actNames.join("、") : "安靜聆聽"}${cheerLines ? `（共 ${cheerLines} 句標記動作）` : ""}：${safeTips.join("；")}。`
        : (s.free
          ? "這首歌沒有固定喊聲或拍手口號，現場可依節奏輕鬆揮動手燈、專心聆聽 Ado 的演唱。"
          : s.upcoming
            ? "這首曲目尚未正式發行，待官方釋出音源或影片後將補充歌詞與應援資訊。"
            : "這首歌的現場固定應援仍在蒐集確認中，建議先搭配官方 MV 與上方同步歌詞熟悉旋律與斷句。"),
      liveNames.length ? `目前已釋出官方演唱會現場紀錄（${liveNames.join("、")}），可切換 Live 版本對照現場氣氛。` : ""
    ];
    return parts.filter(Boolean).join("");
  }

  // ── 試聽鍵（js/preview.js 的底部試聽條）：播 Apple Music 的 30 秒試聽（前 15 秒）；只有 Apple 有試聽的歌才放 ──
  //    apple 是 apple-previews.js 的 { PREFIX, TRACKS }；CD 盤面用 MV 截圖。建置期（歌曲練習頁、巡演頁、新手須知）和瀏覽器（app.js）共用
  const PREVIEW_COPY = {
    zh: { btn: "試聽〈{0}〉" },
    en: { btn: "Preview “{0}”" },
    ja: { btn: "「{0}」を試聴" }
  };
  function previewBtn(s, apple, lang = "zh", cls = "") {
    const tr = s && apple && apple.TRACKS && apple.TRACKS[s.id];
    if (!tr) return "";
    const copy = PREVIEW_COPY[lang] || PREVIEW_COPY.zh;
    const label = copy.btn.replace("{0}", s.ja);
    const img = s.yt ? `https://i.ytimg.com/vi_webp/${s.yt}/mqdefault.webp` : "";
    return `<button type="button" class="pv-btn${cls ? ` ${cls}` : ""}" data-pv="${esc(s.id)}" data-pv-src="${esc(apple.PREFIX + tr[1])}" data-pv-am="https://music.apple.com/song/${tr[0]}" data-pv-img="${esc(img)}" data-pv-t="${esc(s.ja)}" aria-pressed="false" aria-label="${esc(label)}" title="${esc(label)}"><svg viewBox="0 0 24 24" aria-hidden="true"><path class="pv-ico-on" d="M4 13.5V12a8 8 0 0 1 16 0v1.5"/><path class="pv-ico-on" d="M4 14.2a1.7 1.7 0 0 1 1.7-1.7H7a1 1 0 0 1 1 1v5a1 1 0 0 1-1 1H5.7A1.7 1.7 0 0 1 4 17.8zM20 14.2a1.7 1.7 0 0 0-1.7-1.7H17a1 1 0 0 0-1 1v5a1 1 0 0 0 1 1h1.3a1.7 1.7 0 0 0 1.7-1.7z"/><rect class="pv-ico-off" x="7" y="7" width="10" height="10" rx="2"/></svg></button>`;
  }

  // 練習應援頁大字提醒字卡上的圖（app.js 的 cardFor），新手須知頁的「應援動作試看」也用同一套（scripts/build.mjs）。
  // 16-bit 像素風 Ado 布偶骨架 SVG（shape-rendering="crispEdges"）：
  // 動畫時間由外面寫入的 --ph（這拍走了多少，0＝拍點）和 --ph2（兩拍一輪）決定，樣式在 style.css 的「字卡動畫」
  const alertArt = (() => {
    const PLUSH_BODY = `<g class="ap-shadow"><rect x="17" y="42" width="14" height="2" fill="#0f172a" opacity=".35"/><rect x="19" y="41" width="10" height="1" fill="#0f172a" opacity=".2"/></g>`
      + `<g class="ap-char">`
      + `<g class="ap-hair-back"><rect x="11" y="21" width="26" height="14" fill="#161e31"/><rect x="10" y="25" width="28" height="11" fill="#161e31"/><rect x="9" y="32" width="5" height="6" fill="#161e31"/><rect x="34" y="32" width="5" height="6" fill="#161e31"/><rect x="13" y="34" width="5" height="5" fill="#161e31"/><rect x="30" y="34" width="5" height="5" fill="#161e31"/><rect x="17" y="35" width="14" height="3" fill="#161e31"/><rect x="12" y="21" width="24" height="5" fill="#1e3152"/><rect x="11" y="26" width="26" height="9" fill="#2fa3ad"/><rect x="12" y="26" width="24" height="3" fill="#1d6f7a"/><rect x="11" y="29" width="3" height="6" fill="#56c4cc"/><rect x="34" y="29" width="3" height="6" fill="#56c4cc"/><rect x="10" y="34" width="3" height="3" fill="#2fa3ad"/><rect x="10" y="37" width="1" height="1" fill="#56c4cc"/><rect x="14" y="35" width="3" height="3" fill="#2fa3ad"/><rect x="31" y="35" width="3" height="3" fill="#2fa3ad"/><rect x="35" y="34" width="3" height="3" fill="#2fa3ad"/><rect x="37" y="37" width="1" height="1" fill="#56c4cc"/></g>`
      + `<g class="ap-leg-l"><rect x="18" y="37" width="5" height="5" fill="#161e31"/><rect x="19" y="42" width="3" height="1" fill="#161e31"/><rect x="19" y="37" width="3" height="4" fill="#1e2a45"/><rect x="20" y="38" width="1" height="3" fill="#2b3a5c"/></g>`
      + `<g class="ap-leg-r"><rect x="25" y="37" width="5" height="5" fill="#161e31"/><rect x="26" y="42" width="3" height="1" fill="#161e31"/><rect x="26" y="37" width="3" height="4" fill="#1e2a45"/><rect x="27" y="38" width="1" height="3" fill="#2b3a5c"/></g>`
      + `<g class="ap-torso"><rect x="17" y="27" width="14" height="11" fill="#161e31"/><rect x="18" y="28" width="3" height="9" fill="#25314d"/><rect x="27" y="28" width="3" height="9" fill="#25314d"/><rect x="18" y="28" width="1" height="9" fill="#182135"/><rect x="29" y="28" width="1" height="9" fill="#182135"/><rect x="21" y="28" width="6" height="8" fill="#f4f7fb"/><rect x="21" y="35" width="6" height="1" fill="#d5deea"/><rect x="24" y="31" width="1" height="5" fill="#394661"/><rect x="19" y="27" width="10" height="4" fill="#161e31"/><rect x="20" y="28" width="2" height="2" fill="#2f3b54"/><rect x="26" y="28" width="2" height="2" fill="#2f3b54"/><rect x="20" y="30" width="2" height="2" fill="#161e31"/><rect x="26" y="30" width="2" height="2" fill="#161e31"/><rect x="22" y="27" width="4" height="4" fill="#147da8"/><rect x="22" y="28" width="4" height="2" fill="#22b2e0"/><rect x="23" y="27" width="2" height="4" fill="#22b2e0"/><rect x="23" y="28" width="1" height="1" fill="#70e2ff"/><rect x="24" y="29" width="1" height="1" fill="#70e2ff"/></g>`
      + `<g class="ap-head"><rect x="11" y="18" width="2" height="4" fill="#161e31"/><rect x="12" y="19" width="1" height="2" fill="#f7e6c9"/><rect x="35" y="18" width="2" height="4" fill="#161e31"/><rect x="35" y="19" width="1" height="2" fill="#f7e6c9"/><rect x="19" y="7" width="10" height="1" fill="#161e31"/><rect x="16" y="8" width="16" height="1" fill="#161e31"/><rect x="15" y="9" width="18" height="1" fill="#161e31"/><rect x="14" y="10" width="20" height="2" fill="#161e31"/><rect x="13" y="12" width="22" height="13" fill="#161e31"/><rect x="14" y="25" width="20" height="1" fill="#161e31"/><rect x="16" y="26" width="16" height="1" fill="#161e31"/><rect x="18" y="27" width="12" height="1" fill="#161e31"/><rect x="15" y="14" width="18" height="11" fill="#f7e6c9"/><rect x="16" y="25" width="16" height="1" fill="#e5cba8"/><rect x="18" y="26" width="12" height="1" fill="#e5cba8"/><rect x="16" y="22" width="1" height="1" fill="#161e31"/>`
      + `<g class="ap-face-cool"><rect x="16" y="18" width="5" height="1" fill="#161e31"/><rect x="17" y="19" width="4" height="2" fill="#3ba5c7"/><rect x="17" y="19" width="4" height="1" fill="#1a4563"/><rect x="18" y="21" width="2" height="1" fill="#1a4563"/><rect x="18" y="20" width="1" height="1" fill="#7ee0f5"/><rect x="27" y="18" width="5" height="1" fill="#161e31"/><rect x="27" y="19" width="4" height="2" fill="#3ba5c7"/><rect x="27" y="19" width="4" height="1" fill="#1a4563"/><rect x="28" y="21" width="2" height="1" fill="#1a4563"/><rect x="28" y="20" width="1" height="1" fill="#7ee0f5"/></g>`
      + `<g class="ap-face-happy"><rect x="17" y="19" width="1" height="1" fill="#161e31"/><rect x="18" y="18" width="2" height="1" fill="#161e31"/><rect x="20" y="19" width="1" height="1" fill="#161e31"/><rect x="27" y="19" width="1" height="1" fill="#161e31"/><rect x="28" y="18" width="2" height="1" fill="#161e31"/><rect x="30" y="19" width="1" height="1" fill="#161e31"/><rect x="16" y="21" width="2" height="1" fill="#f2b6a8"/><rect x="30" y="21" width="2" height="1" fill="#f2b6a8"/></g>`
      + `<g class="ap-face-shout"><rect x="17" y="17" width="3" height="1" fill="#161e31"/><rect x="20" y="18" width="1" height="1" fill="#161e31"/><rect x="28" y="17" width="3" height="1" fill="#161e31"/><rect x="27" y="18" width="1" height="1" fill="#161e31"/><rect x="17" y="19" width="4" height="2" fill="#3ba5c7"/><rect x="18" y="19" width="2" height="1" fill="#7ee0f5"/><rect x="27" y="19" width="4" height="2" fill="#3ba5c7"/><rect x="28" y="19" width="2" height="1" fill="#7ee0f5"/></g>`
      + `<g class="ap-mouth-cool"><rect x="22" y="24" width="1" height="1" fill="#161e31"/><rect x="23" y="23" width="2" height="1" fill="#161e31"/><rect x="25" y="24" width="1" height="1" fill="#161e31"/></g>`
      + `<g class="ap-mouth-happy"><rect x="22" y="23" width="4" height="2" fill="#161e31"/><rect x="23" y="24" width="2" height="1" fill="#e06c7a"/></g>`
      + `<g class="ap-mouth-shout"><rect x="22" y="22" width="4" height="4" fill="#161e31"/><rect x="23" y="23" width="2" height="2" fill="#b84458"/><rect x="23" y="24" width="2" height="1" fill="#f08392"/></g>`
      + `<rect x="19" y="8" width="10" height="1" fill="#2b446e"/><rect x="16" y="9" width="16" height="2" fill="#2b446e"/><rect x="15" y="11" width="18" height="4" fill="#2b446e"/><rect x="18" y="10" width="5" height="1" fill="#3f5f91"/><rect x="25" y="10" width="4" height="1" fill="#3f5f91"/><rect x="17" y="11" width="2" height="1" fill="#3f5f91"/><rect x="16" y="15" width="4" height="2" fill="#2b446e"/><rect x="17" y="17" width="2" height="1" fill="#1e3152"/><rect x="21" y="15" width="5" height="2" fill="#2b446e"/><rect x="23" y="17" width="2" height="1" fill="#1e3152"/><rect x="27" y="15" width="5" height="2" fill="#2b446e"/><rect x="29" y="17" width="2" height="1" fill="#1e3152"/><rect x="14" y="12" width="2" height="15" fill="#2b446e"/><rect x="14" y="24" width="2" height="4" fill="#1e3152"/><rect x="13" y="25" width="1" height="3" fill="#161e31"/><rect x="15" y="27" width="1" height="2" fill="#161e31"/><rect x="32" y="12" width="2" height="15" fill="#2b446e"/><rect x="32" y="24" width="2" height="4" fill="#1e3152"/><rect x="34" y="25" width="1" height="3" fill="#161e31"/><rect x="32" y="27" width="1" height="2" fill="#161e31"/></g>`
      + `<g class="ap-arm-l"><rect x="14" y="28" width="4" height="5" fill="#161e31"/><rect x="15" y="29" width="3" height="3" fill="#25314d"/><rect x="12" y="30" width="4" height="4" fill="#161e31"/><rect x="13" y="31" width="2" height="2" fill="#f4f7fb"/><rect x="13" y="32" width="2" height="1" fill="#cbd6e6"/></g>`
      + `<g class="ap-arm-r"><g class="ap-pen"><rect class="ap-pen-glow" x="33" y="18" width="5" height="11"/><rect x="34" y="18" width="3" height="11" fill="#161e31"/><rect class="ap-pen-blade" x="34" y="19" width="3" height="9"/><rect x="35" y="20" width="1" height="7" fill="#fff" opacity=".85"/><rect x="34" y="29" width="3" height="4" fill="#161e31"/><rect x="35" y="29" width="1" height="3" fill="#d8e1ed"/></g><rect x="30" y="28" width="4" height="5" fill="#161e31"/><rect x="30" y="29" width="3" height="3" fill="#25314d"/><rect x="32" y="30" width="4" height="4" fill="#161e31"/><rect x="33" y="31" width="2" height="2" fill="#f4f7fb"/><rect x="33" y="32" width="2" height="1" fill="#cbd6e6"/></g>`
      + `</g>`;
    const FX = {
      clap: `<g class="ap-fx ap-fx-clap"><rect x="24" y="8" width="1" height="3" fill="#facc15"/><rect x="20" y="10" width="1" height="2" fill="#facc15"/><rect x="19" y="9" width="1" height="1" fill="#fde047"/><rect x="28" y="10" width="1" height="2" fill="#facc15"/><rect x="29" y="9" width="1" height="1" fill="#fde047"/></g>`,
      call: `<g class="ap-fx ap-fx-call"><rect x="8" y="18" width="2" height="1" fill="#38bdf8"/><rect x="6" y="17" width="2" height="1" fill="#38bdf8"/><rect x="5" y="21" width="4" height="1" fill="#38bdf8"/><rect x="8" y="24" width="2" height="1" fill="#38bdf8"/><rect x="6" y="25" width="2" height="1" fill="#38bdf8"/></g>`,
      wave: `<g class="ap-fx ap-fx-wave"><rect x="36" y="7" width="3" height="1" fill="#7dd3fc"/><rect x="39" y="9" width="3" height="1" fill="#38bdf8"/><rect x="41" y="12" width="2" height="2" fill="#7dd3fc"/></g>`,
      sway: `<g class="ap-fx ap-fx-sway"><rect x="38" y="18" width="2" height="1" fill="#5eead4"/><rect x="40" y="20" width="2" height="2" fill="#99f6e4"/><rect x="38" y="23" width="2" height="1" fill="#5eead4"/></g>`,
      sing: `<g class="ap-fx ap-fx-sing"><rect x="9" y="13" width="1" height="5" fill="#38bdf8"/><rect x="10" y="13" width="2" height="1" fill="#38bdf8"/><rect x="7" y="17" width="3" height="2" fill="#38bdf8"/><rect x="13" y="10" width="1" height="4" fill="#7dd3fc"/><rect x="14" y="10" width="2" height="1" fill="#7dd3fc"/><rect x="12" y="13" width="2" height="2" fill="#7dd3fc"/></g>`,
      gesture: `<g class="ap-fx ap-fx-gesture"><rect x="15" y="-2" width="18" height="1" fill="#38bdf8" opacity=".45"/><rect x="11" y="-1" width="4" height="1" fill="#38bdf8" opacity=".5"/><rect x="33" y="-1" width="4" height="1" fill="#38bdf8" opacity=".5"/><rect x="9" y="0" width="2" height="2" fill="#7dd3fc" opacity=".8"/><rect x="37" y="0" width="2" height="2" fill="#7dd3fc" opacity=".8"/><rect x="11" y="2" width="5" height="1" fill="#7dd3fc" opacity=".9"/><rect x="32" y="2" width="5" height="1" fill="#7dd3fc" opacity=".9"/><rect x="16" y="3" width="16" height="1" fill="#bae6fd" opacity=".95"/></g>`,
      jump: `<g class="ap-fx ap-fx-jump"><rect x="7" y="9" width="3" height="1" fill="#7dd3fc"/><rect x="8" y="8" width="1" height="3" fill="#7dd3fc"/><rect x="39" y="6" width="3" height="1" fill="#7dd3fc"/><rect x="40" y="5" width="1" height="3" fill="#7dd3fc"/><rect x="41" y="16" width="1" height="1" fill="#38bdf8"/></g>`
    };
    const FX_CLIMAX = `<g class="ap-fx-climax" aria-hidden="true">`
      + `<g class="ap-star ap-star-1"><rect x="-1" y="-4" width="3" height="1" fill="#ffd84a"/><rect x="0" y="-5" width="1" height="3" fill="#ffd84a"/></g>`
      + `<g class="ap-star ap-star-2"><rect x="-2" y="32" width="3" height="1" fill="var(--pen, #7dd3fc)"/><rect x="-1" y="31" width="1" height="3" fill="var(--pen, #7dd3fc)"/></g>`
      + `<g class="ap-star ap-star-3"><rect x="45" y="-3" width="3" height="1" fill="var(--pen, #7dd3fc)"/><rect x="46" y="-4" width="1" height="3" fill="var(--pen, #7dd3fc)"/></g>`
      + `<g class="ap-star ap-star-4"><rect x="46" y="31" width="3" height="1" fill="#ffd84a"/><rect x="47" y="30" width="1" height="3" fill="#ffd84a"/></g>`
      + `</g>`;
    const beatRow = off => `<g class="al-beats">${[12, 20, 28, 36].map((x, j) => off && !(j % 2)
      ? `<line class="rest" x1="${x - 2}" y1="49" x2="${x + 2}" y2="49"/>`
      : `<circle${off ? ' class="tgt"' : ""} cx="${x}" cy="49" r="${off ? 1.8 : j ? 1.4 : 1.8}"/>`).join("")}</g>`;
    // 深色主題的剪影描邊：每張圖自帶一個 1 像素（SVG 座標 1 格）外擴的淺色描邊濾鏡，套在 .ap-char 上；淺色主題由 style.css 關掉
    let rimN = 0;
    const plushSvg = (act, extraCls = "", fx = "", vb = "-4 -8 56 56", tail = "", over = "") => {
      const rim = `ap-rim-${++rimN}`;
      const body = PLUSH_BODY.replace('<g class="ap-char">', `<g class="ap-char" style="--rim:url(#${rim})">`).replace(/<\/g>$/, `${over}</g>`);
      const climaxFx = act !== "cameo" && act !== "guide" ? FX_CLIMAX : "";
      return `<svg class="al-stage al-plush ap-${act}${extraCls ? " " + extraCls : ""}" viewBox="${vb}" shape-rendering="crispEdges" aria-hidden="true">`
        + `<defs><filter id="${rim}" x="-20%" y="-20%" width="140%" height="140%" color-interpolation-filters="sRGB"><feMorphology in="SourceAlpha" operator="dilate" radius="1" result="d"/><feFlood class="ap-rim-c" flood-color="#cfe6ff" flood-opacity=".88"/><feComposite in2="d" operator="in" result="o"/><feMerge><feMergeNode in="o"/><feMergeNode in="SourceGraphic"/></feMerge></filter></defs>`
        + `${body}${fx}${climaxFx}${tail}</svg>`;
    };

    const AL_TRIO = plushSvg("sing", "al-trio", FX.sing);
    const AL_CLAP = plushSvg("clap", "", FX.clap, "-4 -8 56 62", beatRow(false));
    const AL_CLAPS3 = plushSvg("claps3", "al-claps3", FX.clap, "-4 -8 56 56");
    const AL_OFFBEAT = plushSvg("offbeat", "", FX.clap, "-4 -8 56 62", beatRow(true));
    const AL_WAVE = plushSvg("wave", "al-wave", FX.wave);
    const AL_SWAY = plushSvg("sway", "al-sway", FX.sway);
    const AL_JUMP = plushSvg("jump", "", FX.jump);
    const AL_LISTEN = plushSvg("listen", "al-listen");
    const AL_SHOUTER = plushSvg("call", "al-shouter", FX.call);
    const AL_GESTURER = plushSvg("gesture", "al-shouter", FX.gesture);
    const alShout = text => `<div class="al-shout">${AL_SHOUTER}<div class="al-bubble"><div class="big">${esc(text)}</div></div></div>`;
    const alGesture = text => text
      ? `<div class="al-shout">${AL_GESTURER}<div class="al-bubble"><div class="big">${esc(text)}</div></div></div>`
      : plushSvg("gesture", "", FX.gesture);
    // 間奏待機：跟著兩拍一輪輕輕搖；最後 3 拍 app.js 加上 .ap-ready-jump／-pen／-clap／-gesture 換成預備動作（微蹲、舉手燈、張手、高舉待轉）
    const AL_IDLE = plushSvg("idle", "al-idle");
    // 過場、空狀態的客串小彩蛋（CSS 自己跑、不跟拍）：phones 戴耳機、record 抱著唱片、search 放大鏡、notes 筆記本、cheer 舉手燈慶祝
    const PHONES = `<g class="ap-phones"><rect x="14" y="7" width="20" height="1" fill="#0f172a"/><rect x="12" y="8" width="3" height="2" fill="#0f172a"/><rect x="33" y="8" width="3" height="2" fill="#0f172a"/><rect x="11" y="10" width="2" height="6" fill="#0f172a"/><rect x="35" y="10" width="2" height="6" fill="#0f172a"/><rect x="15" y="6" width="18" height="1" fill="#475569"/><rect x="9" y="15" width="5" height="8" fill="#0f172a"/><rect x="34" y="15" width="5" height="8" fill="#0f172a"/><rect class="ap-phones-led" x="10" y="16" width="3" height="6"/><rect class="ap-phones-led" x="35" y="16" width="3" height="6"/></g>`;
    const RECORD = `<g class="ap-record"><rect x="18" y="26" width="12" height="12" fill="#0b1120"/><rect x="17" y="27" width="14" height="10" fill="#0b1120"/><rect x="19" y="28" width="10" height="8" fill="#1e293b"/><rect x="20" y="29" width="8" height="6" fill="#0b1120"/><rect class="ap-record-label" x="22" y="30" width="4" height="4"/><rect x="23" y="31" width="2" height="2" fill="#0b1120"/><rect x="19" y="28" width="2" height="1" fill="#64748b"/></g>`;
    const SEARCH = `<g class="ap-search"><rect x="9" y="21" width="9" height="9" fill="#0f172a"/><rect x="10" y="20" width="7" height="11" fill="#0f172a"/><rect x="8" y="22" width="11" height="7" fill="#0f172a"/><rect x="10" y="22" width="7" height="7" fill="#bae6fd"/><rect x="10" y="22" width="3" height="2" fill="#f0f9ff"/><rect x="12" y="27" width="5" height="2" fill="#7dd3fc"/><rect x="16" y="29" width="3" height="3" fill="#0f172a"/><rect x="18" y="31" width="3" height="3" fill="#0f172a"/><rect x="17" y="30" width="2" height="2" fill="#64748b"/><rect x="19" y="32" width="1" height="1" fill="#94a3b8"/></g>`;
    const NOTES = `<g class="ap-notes"><rect x="17" y="26" width="14" height="12" fill="#0f172a"/><rect x="18" y="27" width="12" height="10" fill="#1d4ed8"/><rect x="19" y="27" width="10" height="10" fill="#0284c7"/><rect x="20" y="28" width="8" height="8" fill="#f8fafc"/><rect x="21" y="30" width="6" height="1" fill="#64748b"/><rect x="21" y="32" width="5" height="1" fill="#94a3b8"/><rect x="21" y="34" width="6" height="1" fill="#64748b"/><rect x="18" y="28" width="2" height="1" fill="#0f172a"/><rect x="18" y="31" width="2" height="1" fill="#0f172a"/><rect x="18" y="34" width="2" height="1" fill="#0f172a"/></g>`;
    const CHEER_FX = `<g class="ap-fx ap-fx-cheer"><rect x="4" y="9" width="3" height="1" fill="#ffd84a"/><rect x="5" y="8" width="1" height="3" fill="#ffd84a"/><rect x="41" y="7" width="3" height="1" fill="#ffd84a"/><rect x="42" y="6" width="1" height="3" fill="#ffd84a"/><rect x="8" y="17" width="2" height="2" fill="#7dd3fc"/><rect x="39" y="16" width="2" height="2" fill="#7dd3fc"/></g>`;
    const CAMEO_MAP = {
      phones: { over: PHONES, fx: "" },
      record: { over: RECORD, fx: "" },
      search: { over: SEARCH, fx: "" },
      notes: { over: NOTES, fx: "" },
      cheer: { over: "", fx: CHEER_FX }
    };
    const cameo = kind => {
      const k = CAMEO_MAP[kind] ? kind : "phones";
      const c = CAMEO_MAP[k];
      return plushSvg("cameo", `ap-cameo-${k}`, c.fx, "-4 -4 56 52", "", c.over);
    };

    // 首頁新手須知輪播專用：6 種對應裝扮的 16-bit 像素 Ado
    const GUIDE_COSTUMES = {
      photo: {
        // 糾察遮陽帽＋紅色警示徽章＋紅袖章；右側漂浮打叉相機
        over: `<g class="ap-gc ap-gc-photo">`
          // Visor cap
          + `<rect x="15" y="4" width="18" height="4" fill="#161e31"/>`
          + `<rect x="16" y="5" width="16" height="3" fill="#2b3a5c"/>`
          + `<rect x="17" y="5" width="14" height="1" fill="#475b85"/>`
          + `<rect x="12" y="8" width="24" height="2" fill="#161e31"/>`
          + `<rect x="13" y="8" width="22" height="1" fill="#ff5a5f"/>`
          // Red caution badge on cap
          + `<rect x="21" y="2" width="6" height="4" fill="#161e31"/>`
          + `<rect x="22" y="3" width="4" height="2" fill="#ff5a5f"/>`
          + `<rect x="23" y="3" width="2" height="1" fill="#fff"/>`
          // Red armband on left sleeve
          + `<rect x="14" y="29" width="4" height="2" fill="#161e31"/>`
          + `<rect x="14" y="29" width="3" height="2" fill="#ff5a5f"/>`
          + `<rect x="15" y="29" width="1" height="2" fill="#ffe1e1"/>`
          + `</g>`,
        fx: `<g class="ap-fx ap-gfx-photo">`
          // Floating pixel camera + red prohibition X
          + `<rect x="37" y="10" width="13" height="10" fill="#161e31"/>`
          + `<rect x="40" y="8" width="5" height="2" fill="#161e31"/>`
          + `<rect x="41" y="9" width="3" height="1" fill="#94a3b8"/>`
          + `<rect x="38" y="11" width="11" height="8" fill="#334155"/>`
          + `<rect x="39" y="12" width="2" height="1" fill="#fde047"/>`
          + `<rect x="41" y="12" width="5" height="5" fill="#0f172a"/>`
          + `<rect x="42" y="13" width="3" height="3" fill="#38bdf8"/>`
          + `<rect x="42" y="13" width="1" height="1" fill="#e0f2fe"/>`
          // Red X overlay
          + `<rect x="37" y="9" width="2" height="2" fill="#ff5a5f"/>`
          + `<rect x="39" y="11" width="2" height="2" fill="#ff5a5f"/>`
          + `<rect x="41" y="13" width="2" height="2" fill="#ff5a5f"/>`
          + `<rect x="43" y="15" width="2" height="2" fill="#ff5a5f"/>`
          + `<rect x="45" y="17" width="2" height="2" fill="#ff5a5f"/>`
          + `<rect x="47" y="19" width="2" height="2" fill="#ff5a5f"/>`
          + `<rect x="47" y="9" width="2" height="2" fill="#ff5a5f"/>`
          + `<rect x="45" y="11" width="2" height="2" fill="#ff5a5f"/>`
          + `<rect x="43" y="13" width="2" height="2" fill="#ff5a5f"/>`
          + `<rect x="41" y="15" width="2" height="2" fill="#ff5a5f"/>`
          + `<rect x="39" y="17" width="2" height="2" fill="#ff5a5f"/>`
          + `<rect x="37" y="19" width="2" height="2" fill="#ff5a5f"/>`
          // Alert ! on left
          + `<rect x="4" y="11" width="2" height="5" fill="#ff5a5f"/>`
          + `<rect x="4" y="17" width="2" height="2" fill="#ff5a5f"/>`
          + `</g>`
      },
      binoculars: {
        // 酷炫像素墨鏡＋青色反光＋深色高領披風；右側漂浮打叉望遠鏡
        over: `<g class="ap-gc ap-gc-binoculars">`
          // Dark mysterious collar / cape trim
          + `<rect x="16" y="25" width="16" height="4" fill="#0f172a"/>`
          + `<rect x="17" y="26" width="14" height="2" fill="#1e293b"/>`
          + `<rect x="17" y="27" width="14" height="1" fill="#ff7b4a"/>`
          // Cool dark sunglasses
          + `<rect x="15" y="17" width="18" height="1" fill="#0f172a"/>`
          + `<rect x="15" y="18" width="7" height="4" fill="#0f172a"/>`
          + `<rect x="26" y="18" width="7" height="4" fill="#0f172a"/>`
          + `<rect x="16" y="19" width="5" height="2" fill="#1e293b"/>`
          + `<rect x="27" y="19" width="5" height="2" fill="#1e293b"/>`
          // Cyan lens glint
          + `<rect x="17" y="19" width="2" height="1" fill="#38bdf8"/>`
          + `<rect x="18" y="20" width="1" height="1" fill="#7dd3fc"/>`
          + `<rect x="28" y="19" width="2" height="1" fill="#38bdf8"/>`
          + `<rect x="29" y="20" width="1" height="1" fill="#7dd3fc"/>`
          // Bridge
          + `<rect x="22" y="18" width="4" height="2" fill="#0f172a"/>`
          + `</g>`,
        fx: `<g class="ap-fx ap-gfx-binoculars">`
          // Floating pixel binoculars
          + `<rect x="37" y="11" width="5" height="8" fill="#161e31"/>`
          + `<rect x="44" y="11" width="5" height="8" fill="#161e31"/>`
          + `<rect x="41" y="13" width="4" height="2" fill="#161e31"/>`
          + `<rect x="38" y="12" width="3" height="6" fill="#475569"/>`
          + `<rect x="45" y="12" width="3" height="6" fill="#475569"/>`
          + `<rect x="38" y="17" width="3" height="2" fill="#38bdf8"/>`
          + `<rect x="45" y="17" width="3" height="2" fill="#38bdf8"/>`
          + `<rect x="42" y="14" width="2" height="1" fill="#94a3b8"/>`
          // Red X overlay
          + `<rect x="36" y="10" width="2" height="2" fill="#ff7b4a"/>`
          + `<rect x="38" y="12" width="2" height="2" fill="#ff7b4a"/>`
          + `<rect x="40" y="14" width="2" height="2" fill="#ff7b4a"/>`
          + `<rect x="42" y="15" width="2" height="2" fill="#ff7b4a"/>`
          + `<rect x="44" y="16" width="2" height="2" fill="#ff7b4a"/>`
          + `<rect x="46" y="18" width="2" height="2" fill="#ff7b4a"/>`
          + `<rect x="48" y="10" width="2" height="2" fill="#ff7b4a"/>`
          + `<rect x="46" y="12" width="2" height="2" fill="#ff7b4a"/>`
          + `<rect x="44" y="14" width="2" height="2" fill="#ff7b4a"/>`
          + `<rect x="42" y="14" width="2" height="2" fill="#ff7b4a"/>`
          + `<rect x="40" y="16" width="2" height="2" fill="#ff7b4a"/>`
          + `<rect x="38" y="18" width="2" height="2" fill="#ff7b4a"/>`
          + `<rect x="36" y="18" width="2" height="2" fill="#ff7b4a"/>`
          + `<rect x="48" y="18" width="2" height="2" fill="#ff7b4a"/>`
          // Small pixel shimmer on left
          + `<rect x="3" y="14" width="3" height="1" fill="#7dd3fc"/>`
          + `<rect x="4" y="13" width="1" height="3" fill="#7dd3fc"/>`
          + `</g>`
      },
      penlight: {
        // 雙手應援手燈＋手繩；頭頂無線中控電波
        over: `<g class="ap-gc ap-gc-penlight">`
          // Second penlight in left hand
          + `<g class="ap-pen-l">`
          + `<rect class="ap-pen-glow-l" x="8" y="18" width="5" height="11"/>`
          + `<rect x="9" y="18" width="3" height="11" fill="#161e31"/>`
          + `<rect class="ap-pen-blade-l" x="9" y="19" width="3" height="9"/>`
          + `<rect x="10" y="20" width="1" height="7" fill="#fff" opacity=".85"/>`
          + `<rect x="9" y="29" width="3" height="4" fill="#161e31"/>`
          + `<rect x="10" y="29" width="1" height="3" fill="#d8e1ed"/>`
          // Left wrist strap
          + `<rect x="8" y="32" width="1" height="3" fill="#7dd3fc"/>`
          + `<rect x="9" y="34" width="2" height="1" fill="#38bdf8"/>`
          + `</g>`
          // Right wrist strap
          + `<rect x="37" y="32" width="1" height="3" fill="#7dd3fc"/>`
          + `<rect x="35" y="34" width="2" height="1" fill="#38bdf8"/>`
          + `</g>`,
        fx: `<g class="ap-fx ap-gfx-penlight">`
          // Wireless sync signal arcs above head
          + `<rect x="23" y="3" width="2" height="2" fill="#02b4f5"/>`
          + `<rect x="20" y="0" width="8" height="1" fill="#38bdf8"/>`
          + `<rect x="18" y="1" width="2" height="1" fill="#38bdf8"/>`
          + `<rect x="28" y="1" width="2" height="1" fill="#38bdf8"/>`
          + `<rect x="17" y="-3" width="14" height="1" fill="#7dd3fc"/>`
          + `<rect x="14" y="-2" width="3" height="1" fill="#7dd3fc"/>`
          + `<rect x="31" y="-2" width="3" height="1" fill="#7dd3fc"/>`
          + `<rect x="13" y="-1" width="1" height="1" fill="#7dd3fc"/>`
          + `<rect x="34" y="-1" width="1" height="1" fill="#7dd3fc"/>`
          // Small pixel sparkles around lights
          + `<rect x="3" y="15" width="3" height="1" fill="#ffd84a"/>`
          + `<rect x="4" y="14" width="1" height="3" fill="#ffd84a"/>`
          + `<rect x="42" y="12" width="3" height="1" fill="#ff7ab8"/>`
          + `<rect x="43" y="11" width="1" height="3" fill="#ff7ab8"/>`
          + `</g>`
      },
      dresscode: {
        // 頭上盛開的藍色玫瑰髮飾＋手持藍玫瑰＋舒適球鞋；周圍花瓣飄落
        over: `<g class="ap-gc ap-gc-dresscode">`
          // Blue rose hair ornament (top-left of head)
          + `<rect x="12" y="7" width="8" height="7" fill="#161e31"/>`
          + `<rect x="11" y="9" width="2" height="3" fill="#161e31"/>`
          + `<rect x="19" y="8" width="3" height="2" fill="#161e31"/>`
          // Green leaves
          + `<rect x="11" y="10" width="2" height="2" fill="#4ee08a"/>`
          + `<rect x="19" y="9" width="2" height="1" fill="#4ee08a"/>`
          + `<rect x="20" y="10" width="2" height="2" fill="#22c55e"/>`
          // Blue rose petals
          + `<rect x="13" y="8" width="6" height="5" fill="#1d4ed8"/>`
          + `<rect x="14" y="9" width="4" height="3" fill="#02b4f5"/>`
          + `<rect x="15" y="9" width="2" height="2" fill="#76d9ff"/>`
          + `<rect x="16" y="10" width="1" height="1" fill="#eff9ff"/>`
          // Handheld mini blue rose (left side)
          + `<rect x="9" y="29" width="2" height="5" fill="#22c55e"/>`
          + `<rect x="8" y="31" width="1" height="1" fill="#4ee08a"/>`
          + `<rect x="7" y="25" width="6" height="5" fill="#161e31"/>`
          + `<rect x="8" y="26" width="4" height="3" fill="#02b4f5"/>`
          + `<rect x="9" y="27" width="2" height="1" fill="#b6e9ff"/>`
          // Comfy light sneakers
          + `<rect x="18" y="40" width="5" height="3" fill="#161e31"/>`
          + `<rect x="19" y="40" width="3" height="2" fill="#f1f5f9"/>`
          + `<rect x="19" y="41" width="3" height="1" fill="#02b4f5"/>`
          + `<rect x="25" y="40" width="5" height="3" fill="#161e31"/>`
          + `<rect x="26" y="40" width="3" height="2" fill="#f1f5f9"/>`
          + `<rect x="26" y="41" width="3" height="1" fill="#02b4f5"/>`
          + `</g>`,
        fx: `<g class="ap-fx ap-gfx-dresscode">`
          // Floating blue rose petals & pink/blue sparkles
          + `<rect x="4" y="15" width="2" height="2" fill="#02b4f5"/>`
          + `<rect x="5" y="16" width="2" height="1" fill="#76d9ff"/>`
          + `<rect x="42" y="10" width="2" height="2" fill="#ff6fae"/>`
          + `<rect x="41" y="11" width="2" height="1" fill="#fda4af"/>`
          + `<rect x="44" y="20" width="3" height="1" fill="#76d9ff"/>`
          + `<rect x="45" y="19" width="1" height="3" fill="#76d9ff"/>`
          + `<rect x="2" y="24" width="3" height="1" fill="#ff6fae"/>`
          + `<rect x="3" y="23" width="1" height="3" fill="#ff6fae"/>`
          + `</g>`
      },
      etiquette: {
        // 手持舞台麥克風＋胸前通行證掛繩；漂浮音符與聲波
        over: `<g class="ap-gc ap-gc-etiquette">`
          // Stage pass lanyard on torso
          + `<rect x="21" y="27" width="1" height="6" fill="#a374ff"/>`
          + `<rect x="26" y="27" width="1" height="6" fill="#a374ff"/>`
          + `<rect x="22" y="32" width="4" height="4" fill="#161e31"/>`
          + `<rect x="23" y="33" width="2" height="2" fill="#f1f5f9"/>`
          + `<rect x="23" y="33" width="2" height="1" fill="#a374ff"/>`
          // Pixel stage microphone (left hand raised slightly)
          + `<rect x="9" y="24" width="3" height="8" fill="#161e31"/>`
          + `<rect x="10" y="25" width="1" height="6" fill="#475569"/>`
          + `<rect x="8" y="18" width="5" height="6" fill="#161e31"/>`
          + `<rect x="9" y="19" width="3" height="4" fill="#cbd5e1"/>`
          + `<rect x="9" y="20" width="1" height="1" fill="#fff"/>`
          + `<rect x="10" y="21" width="1" height="1" fill="#64748b"/>`
          + `<rect x="11" y="19" width="1" height="1" fill="#76d9ff"/>`
          + `</g>`,
        fx: `<g class="ap-fx ap-gfx-etiquette">`
          // Floating music notes
          + `<rect x="3" y="10" width="1" height="6" fill="#a374ff"/>`
          + `<rect x="4" y="10" width="3" height="1" fill="#a374ff"/>`
          + `<rect x="1" y="15" width="3" height="2" fill="#c4b5fd"/>`
          + `<rect x="40" y="8" width="1" height="6" fill="#38bdf8"/>`
          + `<rect x="41" y="8" width="3" height="1" fill="#38bdf8"/>`
          + `<rect x="44" y="8" width="1" height="5" fill="#38bdf8"/>`
          + `<rect x="38" y="13" width="3" height="2" fill="#7dd3fc"/>`
          + `<rect x="42" y="12" width="3" height="2" fill="#7dd3fc"/>`
          // Soundwave bars
          + `<rect x="44" y="21" width="2" height="5" fill="#a374ff"/>`
          + `<rect x="47" y="19" width="2" height="9" fill="#c4b5fd"/>`
          + `</g>`
      },
      prep: {
        // 雙肩應援背包背帶＋手持迷你門票；完成時（.is-ready）切換開心臉與金色閃光
        over: `<g class="ap-gc ap-gc-prep">`
          // Backpack straps over shoulders
          + `<rect x="18" y="27" width="2" height="8" fill="#161e31"/>`
          + `<rect x="18" y="28" width="1" height="6" fill="#2dc7ff"/>`
          + `<rect x="28" y="27" width="2" height="8" fill="#161e31"/>`
          + `<rect x="29" y="28" width="1" height="6" fill="#2dc7ff"/>`
          // Backpack peeking from sides
          + `<rect x="15" y="27" width="2" height="6" fill="#075073"/>`
          + `<rect x="31" y="27" width="2" height="6" fill="#075073"/>`
          // Mini glowing concert ticket held in left hand
          + `<rect x="6" y="25" width="9" height="7" fill="#161e31"/>`
          + `<rect x="7" y="26" width="7" height="5" fill="#f1f5f9"/>`
          + `<rect x="7" y="26" width="2" height="5" fill="#2dc7ff"/>`
          + `<rect x="10" y="27" width="3" height="1" fill="#0f172a"/>`
          + `<rect x="10" y="29" width="2" height="1" fill="#64748b"/>`
          + `</g>`,
        fx: `<g class="ap-fx ap-gfx-prep">`
          // Checklist badge on top-right
          + `<rect x="39" y="7" width="9" height="11" fill="#161e31"/>`
          + `<rect x="40" y="8" width="7" height="9" fill="#1e293b"/>`
          + `<rect x="41" y="6" width="5" height="2" fill="#2dc7ff"/>`
          + `<rect x="41" y="10" width="2" height="1" fill="#4ee08a"/>`
          + `<rect x="44" y="10" width="2" height="1" fill="#cbd5e1"/>`
          + `<rect x="41" y="12" width="2" height="1" fill="#4ee08a"/>`
          + `<rect x="44" y="12" width="2" height="1" fill="#cbd5e1"/>`
          + `<rect x="41" y="14" width="2" height="1" fill="#64748b"/>`
          + `<rect x="44" y="14" width="2" height="1" fill="#cbd5e1"/>`
          // Golden ready sparkles (shown prominently when .is-ready)
          + `<g class="ap-ready-fx">`
          + `<rect x="4" y="11" width="3" height="1" fill="#ffd84a"/>`
          + `<rect x="5" y="10" width="1" height="3" fill="#ffd84a"/>`
          + `<rect x="23" y="1" width="3" height="1" fill="#4ee08a"/>`
          + `<rect x="24" y="0" width="1" height="3" fill="#4ee08a"/>`
          + `<rect x="45" y="21" width="3" height="1" fill="#ffd84a"/>`
          + `<rect x="46" y="20" width="1" height="3" fill="#ffd84a"/>`
          + `</g>`
          + `</g>`
      }
    };
    const GUIDE_KEYS = {
      "rule-photo": "photo",
      "rule-binoculars": "binoculars",
      "rule-penlight": "penlight",
      "rule-dresscode": "dresscode",
      "rule-etiquette": "etiquette",
      "is-prep": "prep"
    };
    const guide = id => {
      const key = GUIDE_KEYS[id] || "prep";
      const c = GUIDE_COSTUMES[key];
      return plushSvg("guide", `ap-guide ap-guide-${key}`, c.fx, "-6 -8 60 58", "", c.over);
    };
    return { trio: AL_TRIO, clap: AL_CLAP, claps3: AL_CLAPS3, offbeat: AL_OFFBEAT, wave: AL_WAVE, sway: AL_SWAY, jump: AL_JUMP, shout: alShout, gesture: alGesture, listen: AL_LISTEN, idle: AL_IDLE, cameo, guide };
  })();

  return {
    alertArt,
    ACT_MAP,
    previewBtn,
    PENC,
    RAINBOW,
    PEN_ORDER,
    TIER_LABEL,
    esc,
    fmt,
    isoDuration,
    isNote,
    isOffbeat,
    penName,
    penOf,
    paperTip,
    paperActsHTML,
    penDots,
    jaHTML,
    jaStaticHTML,
    songCueHighlights,
    credKey,
    credHas,
    credRole,
    relatedOf,
    mainAct,
    lineAct,
    singWindow,
    songInlineSummary
  };
});
