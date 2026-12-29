// 歌曲資料（顯示在網站上、原本由 AI 補的部分）的讀寫：songs.js 的狀態／應援動作／應援重點、PEN 手燈色、CLIMAX 副歌高潮、
// LIVE_VIDEOS 官方 LIVE 映像，以及應援重點在 i18n.js 的英日翻譯。工作站的 core.mjs（require）用這一份
// 原則：只改這一首歌碰到的那幾行，其他行一個字都不動；某一行的排版跟預期不同就丟錯，不冒險寫入
(function (root, factory) {
  const api = factory();
  if (typeof module === "object" && module.exports) module.exports = api;
  else root.SongMetaStore = api;
})(typeof self !== "undefined" ? self : this, function () {
  const PEN_KEYS = [..."青水白赤桃紫橙黄緑彩"];
  const VALID_ACTS = ["sing", "call", "clap", "wave", "sway", "jump", "gesture", "listen"];
  const STATUSES = ["", "orig", "sug", "free", "hold"];
  const LANGS = ["en", "ja"];
  const STATUS_NAME = { "": "正式", orig: "參考原曲", sug: "暫定建議", free: "自由應援", hold: "整理中" };

  // 執行 UMD 檔（songs.js、i18n.js）拿到它輸出的資料
  function evalUmd(src) {
    const module = { exports: {} };
    new Function("module", "exports", "define", src)(module, module.exports, undefined);
    return module.exports;
  }

  const str = v => JSON.stringify(v);
  const val = v => (Array.isArray(v) ? `[${v.map(str).join(", ")}]` : str(v));
  const escRe = s => String(s).replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
  // 一行物件的排版：{ id: "x", ja: "…", acts: ["a", "b"], cover: true  }
  const objLine = (o, close = "  }") => `{ ${Object.entries(o).map(([k, v]) => `${k}: ${val(v)}`).join(", ")}${close}`;

  const splitLines = raw => ({ crlf: raw.includes("\r\n"), lines: raw.replace(/\r\n/g, "\n").split("\n") });
  const joinLines = (p, lines) => (p.crlf ? lines.join("\n").replace(/\n/g, "\r\n") : lines.join("\n"));

  // 找出 `  const NAME = {…};` 這一行（一行寫完的對照表）
  function findMapLine(lines, name) {
    const i = lines.findIndex(l => l.startsWith(`  const ${name} = {`) && l.endsWith("};"));
    if (i < 0) throw new Error(`songs.js 裡找不到一行寫完的 const ${name} = {…};`);
    return i;
  }

  const mapLine = o => `{ ${Object.entries(o).map(([k, v]) => `${k}: ${val(v)}`).join(", ")} }`;

  // ── 讀取：這首歌目前的資料 ──
  function readMeta(songsSrc, i18nSrc, id) {
    const data = evalUmd(songsSrc), dict = i18nSrc ? evalUmd(i18nSrc) : {};
    const s = data.SONGS.find(x => x.id === id);
    if (!s) throw new Error(`songs.js 裡沒有 ${id}`);
    const status = s.hold ? "hold" : s.sug ? "sug" : s.free ? "free" : s.orig ? "orig" : "";
    const pen = data.PEN[id] || "";
    const lv = data.LIVE_VIDEOS[id];
    return {
      id,
      status,
      acts: (s.acts || []).slice(),
      tips: (s.tips || []).map(zh => ({ zh, en: (dict.en || {})[zh] || "", ja: (dict.ja || {})[zh] || "" })),
      pen: pen.replace(/^\?/, ""),
      penGuess: pen.startsWith("?"),
      climax: typeof data.CLIMAX[id] === "number" ? data.CLIMAX[id] : null,
      liveVideo: lv ? { yt: lv.yt, concert: lv.concert || "" } : null,
      len: s.len,
      upcoming: Boolean(s.upcoming)
    };
  }

  // ── 檢查：跟 scripts/check-data.mjs 同樣的規則 ──
  function validate(meta) {
    const errors = [], warnings = [];
    if (!STATUSES.includes(meta.status)) errors.push(`不認得的狀態「${meta.status}」`);
    if (!Array.isArray(meta.acts)) errors.push("應援動作必須是陣列");
    else meta.acts.forEach(a => { if (!VALID_ACTS.includes(a)) errors.push(`不認得的應援動作「${a}」`); });
    const tips = (meta.tips || []).filter(t => (t.zh || "").trim());
    if ((!meta.status || meta.status === "orig") && !tips.length) errors.push(`狀態是「${STATUS_NAME[meta.status]}」時至少要有一條應援重點（或把狀態改成自由、整理中）`);
    [...(meta.pen || "")].forEach(c => { if (!PEN_KEYS.includes(c)) errors.push(`手燈色有不認得的顏色「${c}」`); });
    if (new Set(meta.pen || "").size !== (meta.pen || "").length) errors.push("手燈色有重複的顏色");
    if (meta.len && !/^\d+:[0-5]\d$/.test(meta.len)) errors.push(`歌曲長度格式錯誤（${meta.len}）`);
    const dur = typeof meta.len === "string" && /^\d+:\d+$/.test(meta.len) ? meta.len.split(":").reduce((a, b) => a * 60 + +b, 0) : NaN;
    if (meta.climax != null && !(typeof meta.climax === "number" && Number.isFinite(meta.climax) && meta.climax > 0 && Number.isFinite(dur) && meta.climax < dur)) {
      errors.push(`副歌高潮 ${meta.climax} 秒無效或超出 MV 長度（${meta.len}）`);
    }
    if (meta.liveVideo) {
      if (!/^[\w-]{11}$/.test(meta.liveVideo.yt || "")) errors.push(`LIVE 映像的 YouTube ID 要是 11 碼（${meta.liveVideo.yt}）`);
      if (!(meta.liveVideo.concert || "").trim()) errors.push("LIVE 映像要填演唱會名稱");
    }
    if (meta.status && meta.status !== "free" && meta.status !== "orig") warnings.push(`狀態是「${STATUS_NAME[meta.status]}」，網站上不會顯示應援重點、動作和手燈色`);
    tips.forEach(t => { if (!(t.en || "").trim() || !(t.ja || "").trim()) warnings.push(`「${t.zh}」沒有${!(t.en || "").trim() && !(t.ja || "").trim() ? "英、日" : !(t.en || "").trim() ? "英文" : "日文"}翻譯，那個語言的網頁會顯示中文`); });
    return { errors, warnings };
  }

  // ── 寫入：回傳新的 songs.js、i18n.js 內容和變更摘要 ──
  function applyMeta(songsSrc, i18nSrc, meta) {
    const id = meta.id, changes = [];
    const data = evalUmd(songsSrc);
    const p = splitLines(songsSrc), lines = p.lines;

    // 1. SONGS 那一行
    const si = lines.findIndex(l => l.startsWith(`    { id: ${str(id)},`));
    if (si < 0) throw new Error(`songs.js 裡找不到 ${id} 那一行`);
    // 只讀這一行本身（songs.js 執行時會替每首歌補上 credit、lives 等欄位，原檔裡沒有）
    const trail = lines[si].endsWith(",") ? "," : "";
    const song = new Function(`return (${lines[si].trim().replace(/,$/, () => "")});`)();
    const close = /  },?$/.test(lines[si]) ? "  }" : " }";
    if (`    ${objLine(song, close)}${trail}` !== lines[si]) throw new Error(`songs.js 裡 ${id} 那一行的排版跟預期不同，為了不改壞，沒有寫入`);
    const next = {};
    const tips = meta.tips.map(t => t.zh.trim()).filter(Boolean);
    // acts、tips 固定接在 len 後面；orig/sug/free/hold 拿掉，下面再依新狀態放回去
    for (const [k, v] of Object.entries(song)) {
      if (["acts", "tips", "orig", "sug", "free", "hold"].includes(k)) continue;
      next[k] = v;
      if (k === "len") {
        // 原本就有的欄位（即使是空陣列）照樣留著
        if (meta.acts.length || Object.hasOwn(song, "acts")) next.acts = meta.acts.slice();
        if (tips.length || Object.hasOwn(song, "tips")) next.tips = tips;
      }
    }
    // 狀態放在 tips（或 claps）後面、cover 等標記前面，跟原本的寫法一樣
    const ordered = {};
    let placed = !meta.status;
    for (const [k, v] of Object.entries(next)) {
      if (!placed && (k === "cover" || k === "live" || k === "upcoming" || k === "collab")) { ordered[meta.status] = true; placed = true; }
      ordered[k] = v;
    }
    if (!placed) ordered[meta.status] = true;
    const newLine = `    ${objLine(ordered, close)}${trail}`;
    if (newLine !== lines[si]) {
      const old = data.SONGS.find(x => x.id === id);
      const oldStatus = old.hold ? "hold" : old.sug ? "sug" : old.free ? "free" : old.orig ? "orig" : "";
      if (oldStatus !== meta.status) changes.push(`狀態：${STATUS_NAME[oldStatus]} → ${STATUS_NAME[meta.status]}`);
      if (str(old.acts || []) !== str(meta.acts)) changes.push(`應援動作：${meta.acts.join(", ") || "（無）"}`);
      if (str(old.tips || []) !== str(tips)) changes.push(`應援重點：${tips.length} 條`);
      lines[si] = newLine;
    }

    // 2. LIVE_VIDEOS（多行的表）：整段照原本的格式重排
    {
      const a = lines.indexOf("  const LIVE_VIDEOS = {");
      const b = a < 0 ? -1 : lines.indexOf("  };", a);
      if (a < 0 || b < 0) throw new Error("songs.js 裡找不到 const LIVE_VIDEOS = { … };");
      const isEntryLine = l => { const t = l.trim(); return t.length > 0 && !t.startsWith("//"); };
      let lastIdx = -1;
      for (let idx = b - 1; idx > a; idx--) if (isEntryLine(lines[idx])) { lastIdx = idx; break; }
      // 每一項一行：    id: { yt: "…", concert: "…" },（最後一項沒有逗號）
      const k = lines.slice(a + 1, b).findIndex(l => l.startsWith(`    ${id}: {`));
      const has = Object.hasOwn(data.LIVE_VIDEOS, id);
      if (has !== k >= 0) throw new Error(`songs.js 的 LIVE_VIDEOS 裡 ${id} 那一項的寫法跟預期不同，為了不改壞，沒有寫入`);
      const lv = meta.liveVideo, old = data.LIVE_VIDEOS[id];
      const want = lv ? { ...(old || {}), yt: lv.yt, concert: lv.concert.trim() } : null;
      if (str(want) !== str(old || null)) {
        if (k >= 0) {
          const j = a + 1 + k, last = j === lastIdx;
          if (want) lines[j] = `    ${id}: ${mapLine(want)}${last ? "" : ","}`;
          else {
            lines.splice(j, 1);
            if (last) {
              let prev = j - 1;
              while (prev > a && !isEntryLine(lines[prev])) prev--;
              if (prev > a) lines[prev] = lines[prev].replace(/,$/, () => "");
            }
          }
        } else {
          if (lastIdx > a) lines[lastIdx] = lines[lastIdx].replace(/,?$/, () => ",");
          lines.splice(lastIdx > a ? lastIdx + 1 : b, 0, `    ${id}: ${mapLine(want)}`);
        }
        changes.push(lv ? `LIVE 映像：${lv.concert.trim()}（${lv.yt}）` : "LIVE 映像：移除");
      }
    }
    let songsOut = joinLines(p, lines);

    // 3. 一行對照表：PEN、CLIMAX（共用 setMapEntry）
    const setMap = (name, value, label) => {
      const nextSrc = setMapEntry(songsOut, name, id, value);
      if (nextSrc !== songsOut) {
        songsOut = nextSrc;
        changes.push(label);
      }
    };
    setMap("PEN", meta.pen ? (meta.penGuess ? "?" : "") + meta.pen : null, `手燈色：${meta.pen || "（不指定，網站顯示藍）"}`);
    setMap("CLIMAX", meta.climax, `副歌高潮：${meta.climax == null ? "（不指定）" : meta.climax + " 秒"}`);

    // 4. i18n.js：應援重點的英日翻譯（有填才寫；已有的 key 就換掉值）
    let i18nOut = i18nSrc;
    if (i18nSrc) {
      const q = splitLines(i18nSrc), il = q.lines, dict = evalUmd(i18nSrc);
      let n = 0;
      for (const lang of LANGS) {
        const start = il.indexOf(`    ${lang}: {`);
        if (start < 0) throw new Error(`i18n.js 裡找不到 ${lang}: {`);
        let end = start + 1;
        while (end < il.length && !/^    }/.test(il[end]) && !/^    \w+:\s*\{/.test(il[end])) end++;
        if (end >= il.length || !/^    }/.test(il[end])) throw new Error(`i18n.js 裡找不到 ${lang} 的結尾 }`);
        for (const t of meta.tips) {
          const zh = t.zh.trim(), tr = (t[lang] || "").trim();
          if (!zh || !tr || (dict[lang] || {})[zh] === tr) continue;
          const prefix = `      ${str(zh)}: `;
          const k = il.slice(start + 1, end).findIndex(l => l.startsWith(prefix));
          if (k >= 0) {
            const j = start + 1 + k;
            il[j] = prefix + str(tr) + (il[j].trimEnd().endsWith(",") ? "," : "");
          } else {
            let last = end - 1;
            while (last > start && (!il[last].trim() || il[last].trim().startsWith("//"))) last--;
            if (last > start && !il[last].trimEnd().endsWith(",")) il[last] = il[last].replace(/\s*$/, () => ",");
            il.splice(last + 1, 0, prefix + str(tr));
            end++;
          }
          n++;
        }
      }
      if (n) { i18nOut = joinLines(q, il); changes.push(`翻譯：${n} 句`); }
      // 確認改完的檔案還讀得出來，而且值是我們要的
      const check = evalUmd(i18nOut);
      for (const lang of LANGS) for (const t of meta.tips) if (t.zh.trim() && (t[lang] || "").trim() && check[lang][t.zh.trim()] !== t[lang].trim()) throw new Error(`i18n.js 寫入後讀回來不一致（${lang}：${t.zh}），沒有寫入`);
    }

    // 寫入前再讀一次確認
    const after = readMeta(songsOut, i18nOut, id);
    const wantLv = meta.liveVideo ? { yt: meta.liveVideo.yt, concert: meta.liveVideo.concert.trim() } : null;
    if (
      after.status !== meta.status ||
      str(after.acts) !== str(meta.acts) ||
      after.pen !== meta.pen ||
      after.penGuess !== Boolean(meta.pen && meta.penGuess) ||
      after.climax !== meta.climax ||
      str(after.tips.map(t => t.zh)) !== str(tips) ||
      str(after.liveVideo) !== str(wantLv)
    ) {
      throw new Error("songs.js 寫入後讀回來不一致，沒有寫入");
    }
    return { songs: songsOut, i18n: i18nOut, changes, songsChanged: songsOut !== songsSrc, i18nChanged: i18nOut !== i18nSrc };
  }

  // ── 一行對照表（BEAT、PEN、CLIMAX…）的單一項：值可以是數字、字串或陣列；null 就拿掉 ──
  // 回傳新的 songs.js 內容；其他項一個字都不動
  function setMapEntry(songsSrc, name, id, value) {
    const data = evalUmd(songsSrc);
    if (!Object.hasOwn(data, name)) throw new Error(`songs.js 沒有輸出 ${name}`);
    const p = splitLines(songsSrc), lines = p.lines;
    const i = findMapLine(lines, name), line = lines[i];
    const eid = escRe(id);
    const re = new RegExp(`(\\{ |, )${eid}: ("(?:[^"\\\\]|\\\\.)*"|-?[\\d.]+|\\[(?:[^\\]"]|"(?:[^"\\\\]|\\\\.)*")*\\])(?=, | \\})`);
    const m = line.match(re), has = Object.hasOwn(data[name], id);
    if (has !== !!m) throw new Error(`songs.js 的 ${name} 裡 ${id} 那一項的寫法跟預期不同，為了不改壞，沒有寫入`);
    const empty = value == null || value === "";
    if (m && !empty && str(JSON.parse(m[2])) === str(value)) return songsSrc;
    if (!m && empty) return songsSrc;
    let nl;
    if (m && empty) {
      if (m[1] === "{ ") {
        const afterKey = new RegExp(`\\{ ${eid}: ${escRe(m[2])}, `);
        nl = afterKey.test(line)
          ? line.replace(afterKey, () => "{ ")
          : line.replace(new RegExp(`\\{ ${eid}: ${escRe(m[2])} \\}`), () => "{}");
      } else {
        nl = line.replace(re, () => "");
      }
    } else if (m) {
      nl = line.replace(re, (_, pfx) => `${pfx}${id}: ${val(value)}`);
    } else if (Object.keys(data[name]).length === 0) {
      nl = line.replace(/\{\s*\};$/, () => `{ ${id}: ${val(value)} };`);
    } else {
      nl = line.replace(/ \};$/, () => `, ${id}: ${val(value)} };`);
    }
    lines[i] = nl;
    const out = joinLines(p, lines);
    const after = evalUmd(out)[name];
    if (str(empty ? undefined : value) !== str(after[id]) || Object.keys(after).length !== Object.keys(data[name]).length + (empty ? -1 : has ? 0 : 1)) {
      throw new Error(`songs.js 的 ${name} 寫入後讀回來不一致，沒有寫入`);
    }
    return out;
  }

  // ── 新增一首歌到 SONGS：原創曲放在「// 翻唱」那行前面，翻唱曲（cover: true）放在最後 ──
  function addSong(songsSrc, song) {
    const data = evalUmd(songsSrc);
    if (data.SONGS.some(s => s.id === song.id)) throw new Error(`songs.js 已經有 ${song.id}`);
    const p = splitLines(songsSrc), lines = p.lines;
    const a = lines.indexOf("  const SONGS = ["), b = a < 0 ? -1 : lines.indexOf("  ];", a);
    if (a < 0 || b < 0) throw new Error("songs.js 裡找不到 const SONGS = [ … ];");
    const cover = lines.findIndex((l, k) => k > a && k < b && l.trim() === "// 翻唱");
    const at = song.cover || cover < 0 ? b : cover;
    // 插入位置前一行要有逗號
    let prev = at - 1;
    while (prev > a && !lines[prev].trim().startsWith("{")) prev--;
    if (prev > a && !lines[prev].endsWith(",")) lines[prev] += ",";
    lines.splice(at, 0, `    ${objLine(song)}${at === b ? "" : ","}`);
    const out = joinLines(p, lines);
    const after = evalUmd(out).SONGS;
    const got = after.find(s => s.id === song.id);
    if (after.length !== data.SONGS.length + 1 || !got || got.yt !== song.yt || got.len !== song.len) throw new Error("songs.js 新增後讀回來不一致，沒有寫入");
    return out;
  }

  // ── 更新既有歌曲的影片（yt、len、date、upcoming），例如把預留曲目補上先行音源或換成官方 MV ──
  function setSongVideo(songsSrc, { id, yt, len, date, upcoming } = {}) {
    if (!/^[\w-]{11}$/.test(yt || "")) throw new Error(`YouTube ID 要是 11 碼（收到 ${yt}）`);
    if (!/^\d+:[0-5]\d$/.test(len || "")) throw new Error(`歌曲長度要寫成 m:ss（收到 ${len}）`);
    if (date != null && !/^\d{4}-\d\d-\d\d$/.test(date)) throw new Error(`發布日期要寫成 YYYY-MM-DD（收到 ${date}）`);
    const data = evalUmd(songsSrc);
    const dup = data.SONGS.find(s => s.id !== id && s.yt && s.yt === yt);
    if (dup) throw new Error(`這支影片已經在歌單裡了：〈${dup.ja}〉（${dup.id}）`);

    const p = splitLines(songsSrc), lines = p.lines;
    const si = lines.findIndex(l => l.startsWith(`    { id: ${str(id)},`));
    if (si < 0) throw new Error(`songs.js 裡找不到 ${id} 那一行`);
    const trail = lines[si].endsWith(",") ? "," : "";
    const song = new Function(`return (${lines[si].trim().replace(/,$/, () => "")});`)();
    const close = /  },?$/.test(lines[si]) ? "  }" : " }";
    if (`    ${objLine(song, close)}${trail}` !== lines[si]) {
      throw new Error(`songs.js 裡 ${id} 那一行的排版跟預期不同，為了不改壞，沒有寫入`);
    }

    const next = {};
    for (const [k, v] of Object.entries(song)) {
      if (k === "nico" || k === "nicoThumb") continue;
      if (k === "upcoming") {
        if (upcoming === true) next.upcoming = true;
        continue;
      }
      if (k === "yt") next.yt = yt;
      else if (k === "len") next.len = len;
      else if (k === "date" && date != null) next.date = date;
      else next[k] = v;
    }
    if (upcoming === true && !Object.hasOwn(next, "upcoming")) next.upcoming = true;

    const newLine = `    ${objLine(next, close)}${trail}`;
    if (newLine === lines[si]) return { songs: songsSrc, changed: false, prev: song, next };
    lines[si] = newLine;
    const out = joinLines(p, lines);
    const got = evalUmd(out).SONGS.find(s => s.id === id);
    const wantDate = date != null ? date : song.date;
    if (!got || got.yt !== yt || got.len !== len || got.date !== wantDate || Boolean(got.upcoming) !== Boolean(upcoming)) {
      throw new Error("songs.js 更新影片後讀回來不一致，沒有寫入");
    }
    return { songs: out, changed: true, prev: song, next };
  }

  return { PEN_KEYS, VALID_ACTS, STATUSES, STATUS_NAME, evalUmd, readMeta, validate, applyMeta, setMapEntry, addSong, setSongVideo };
});
