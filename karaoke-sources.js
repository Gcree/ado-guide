/*
 * Karaoke timed-lyrics sources adapter for ado-guide
 *
 * Keeps local hand-edited lyrics (jp, tr, acts, call, sing) authoritative.
 * Fetches syllable/word timings from open providers (Musixmatch / QQ / KuGou / NetEase / AMLL / LRCLIB),
 * normalises them into a unified schema (timed-lyrics-v1), aligns them to local line anchors,
 * and maps timings to visible .k units.
 */
(function (root, factory) {
  if (typeof define === "function" && define.amd) {
    define([], factory);
  } else if (typeof module === "object" && module.exports) {
    module.exports = factory();
  } else {
    root.KARAOKE_SOURCES = factory();
  }
})(typeof globalThis !== "undefined" ? globalThis : typeof self !== "undefined" ? self : this, function () {
  "use strict";

  const CACHE_VERSION = "v1";
  const CACHE_PREFIX = "ado-karaoke-";
  const MAX_CACHE_SONGS = 20;
  const MAX_LINES = 500;
  const MAX_WORDS = 300;
  const CACHE_INDEX_KEY = "__ado_karaoke_lru__";
  const DEFAULT_WORKER = "https://lyrics.txw.qzz.io";
  const AMLL_API = "https://api.amll.dev";
  const LRCLIB_API = "https://lrclib.net/api";
  const PROVIDER_KEY_MULTI = "開源多來源（QQ / 網易雲 / 酷狗 / Musixmatch）";
  const PROVIDER_KEY_AMLL = "AMLL TTML DB";
  const PROVIDER_KEY_LRCLIB = "LRCLIB（逐行時間）";

  function tLabel(src, ...args) {
    let val = src;
    try {
      const lang = (typeof document !== "undefined" && document.documentElement && document.documentElement.dataset && document.documentElement.dataset.lang) || "zh";
      if (lang !== "zh") {
        const i18n = (typeof globalThis !== "undefined" && globalThis.ADO_I18N) || (typeof window !== "undefined" && window.ADO_I18N);
        const dict = i18n && i18n[lang];
        if (dict && Object.prototype.hasOwnProperty.call(dict, src)) {
          val = dict[src];
        }
      }
    } catch (e) {}
    return String(val).replace(/\{(\d+)\}/g, (_, i) => (args[i] !== undefined ? String(args[i]) : `{${i}}`));
  }

  function getProviderOrder() {
    return Object.freeze([
      tLabel(PROVIDER_KEY_MULTI),
      PROVIDER_KEY_AMLL,
      tLabel(PROVIDER_KEY_LRCLIB)
    ]);
  }

  const pending = new Map();
  let lruClock = 0;

  function finite(value) {
    const number = Number(value);
    return Number.isFinite(number) ? number : null;
  }

  function to22Id(str) {
    const chars = "0123456789abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ";
    let h1 = 0x811c9dc5, h2 = 0x41c64e6d, h3 = 0x9e3779b9, h4 = 0x27d4eb2f;
    const text = String(str || "");
    for (let i = 0; i < text.length; i++) {
      const ch = text.charCodeAt(i);
      h1 = Math.imul(h1 ^ ch, 0x01000193);
      h2 = Math.imul(h2 ^ ch, 0x5bd1e995);
      h3 = Math.imul(h3 ^ ch, 0x1b873593);
      h4 = Math.imul(h4 ^ ch, 0xcc9e2d51);
    }
    let out = "";
    let v1 = Math.abs(h1), v2 = Math.abs(h2), v3 = Math.abs(h3), v4 = Math.abs(h4);
    for (let i = 0; i < 22; i++) {
      const val = (v1 + v2 * 3 + v3 * 7 + v4 * 13 + i * 31) >>> 0;
      out += chars[val % 62];
      v1 = (v1 >>> 1) | ((v2 & 1) << 30);
      v2 = (v2 >>> 1) | ((v3 & 1) << 30);
      v3 = (v3 >>> 1) | ((v4 & 1) << 30);
      v4 = (v4 >>> 1) | ((v1 & 1) << 30);
    }
    return out;
  }

  function normaliseText(value) {
    return String(value == null ? "" : value)
      .normalize("NFKC")
      .replace(/[\[(](?:wave|clap|mic|chant|jump|spin|turn)[\])]/gi, "")
      .toLocaleLowerCase()
      .replace(/[\s\u3000、。！？!?.,，．・「」『』（）()\[\]{}【】<>《》:：;；…—–\-‐‑〜~_「」『』“”‘’'"']/g, "");
  }

  function stripRuby(txt, mode = "kanji") {
    const re = /([\u4e00-\u9fff々〆ヵヶ]+)[(（]([\u3040-\u30ffー]+)[)）]/g;
    return String(txt || "").replace(re, mode === "reading" ? "$2" : "$1");
  }

  function extractUnits(jp) {
    const units = [];
    const re = /([\u4e00-\u9fff々〆ヵヶ]+)[(（]([\u3040-\u30ffー]+)[)）]/g;
    let last = 0, m;
    while ((m = re.exec(jp))) {
      for (const c of jp.slice(last, m.index)) units.push({ text: c, reading: c, isRuby: false });
      units.push({ text: m[1], reading: m[2], isRuby: true });
      last = re.lastIndex;
    }
    for (const c of jp.slice(last)) units.push({ text: c, reading: c, isRuby: false });
    return units;
  }

  function parseTime(value) {
    if (typeof value === "number") return Number.isFinite(value) ? value : null;
    const text = String(value == null ? "" : value).trim();
    if (!text) return null;
    if (/^-?\d+(?:\.\d+)?$/.test(text)) return Number(text);
    const unit = text.match(/^(-?\d+(?:\.\d+)?)(ms|s)$/i);
    if (unit) return Number(unit[1]) * (unit[2].toLowerCase() === "ms" ? 0.001 : 1);
    const clock = text.match(/^(?:(\d+):)?(\d{1,2}):(\d{1,2})(?:[.:](\d+))?$/);
    if (!clock) return null;
    const hours = Number(clock[1] || 0);
    const minutes = Number(clock[2] || 0);
    const seconds = Number(clock[3] || 0);
    const fraction = clock[4] ? Number(`0.${clock[4]}`) : 0;
    return hours * 3600 + minutes * 60 + seconds + fraction;
  }

  function normaliseWords(rawWords) {
    if (!Array.isArray(rawWords)) return [];
    const out = [];
    const limit = Math.min(rawWords.length, MAX_WORDS);
    for (let index = 0; index < limit; index++) {
      const raw = rawWords[index];
      if (!raw || typeof raw !== "object") continue;
      const text = String(raw.text ?? raw.Text ?? raw.c ?? "");
      if (!text) continue;
      const start = parseTime(raw.start ?? raw.StartTime ?? raw.ts ?? raw.time);
      let end = parseTime(raw.end ?? raw.EndTime ?? raw.te);
      const next = rawWords[index + 1];
      const nextStart = next && parseTime(next.start ?? next.StartTime ?? next.ts ?? next.time);
      if (end == null && nextStart != null) end = nextStart;
      if (start == null) continue;
      if (end == null || end <= start) end = start + 0.04;
      out.push({ text, start, end });
    }
    return out;
  }

  function normaliseLines(lines, sourceName, granularity = "word") {
    if (!Array.isArray(lines)) return null;
    const capped = lines.length > MAX_LINES ? lines.slice(0, MAX_LINES) : lines;
    const result = capped.map((line) => {
      const words = normaliseWords(line && (line.words || line.Syllables || line.syllables));
      if (!words.length) return null;
      const start = finite(line.start ?? line.StartTime) ?? words[0].start;
      const end = Math.max(
        finite(line.end ?? line.EndTime) ?? words[words.length - 1].end,
        words[words.length - 1].end
      );
      return {
        start: Math.max(0, start),
        end: Math.max(start + 0.04, end),
        text: words.map((word) => word.text).join(""),
        words
      };
    }).filter(Boolean).sort((a, b) => a.start - b.start);

    if (!result.length) return null;
    return {
      format: "timed-lyrics-v1",
      source: sourceName || tLabel("開源來源"),
      granularity,
      lines: result
    };
  }

  function normaliseBeautifulLyrics(payload) {
    if (!payload || typeof payload !== "object") return null;
    const type = String(payload.Type ?? payload.type ?? "").toLowerCase();
    if (type !== "syllable" && !Array.isArray(payload.Content) && !Array.isArray(payload.content)) return null;
    const content = payload.Content || payload.content || [];
    const lines = [];
    content.forEach((entry) => {
      if (!entry || String(entry.Type ?? entry.type ?? "").toLowerCase() !== "vocal") return;
      const lead = entry.Lead || entry.lead || entry;
      const syllables = lead.Syllables || lead.syllables || [];
      const words = syllables.map((word) => ({
        text: word.Text ?? word.text ?? "",
        start: word.StartTime ?? word.start,
        end: word.EndTime ?? word.end
      }));
      const line = normaliseLines([{
        start: lead.StartTime ?? lead.start,
        end: lead.EndTime ?? lead.end,
        words
      }], "", "word");
      if (line) lines.push(line.lines[0]);
    });
    const provider = payload.Source?.Provider || payload.Attribution?.provider || "open-provider-pool";
    const providerLabel = {
      qqmusic: tLabel("QQ 音樂 QRC"),
      netease: tLabel("網易雲音樂 YRC"),
      kugou: tLabel("酷狗音樂 KRC"),
      spicylyrics: "Apple Music",
      musixmatch: "Musixmatch RichSync"
    }[provider] || tLabel("開源多來源（{0}）", provider);
    return normaliseLines(lines, providerLabel, "word");
  }

  function decodeXmlEntities(str) {
    if (!str || str.indexOf("&") === -1) return str || "";
    return str.replace(/&(?:#x([0-9a-fA-F]+)|#(\d+)|(amp|lt|gt|quot|apos));/g, (match, hex, dec, named) => {
      if (named) {
        if (named === "amp") return "&";
        if (named === "lt") return "<";
        if (named === "gt") return ">";
        if (named === "quot") return '"';
        if (named === "apos") return "'";
      }
      const code = hex ? parseInt(hex, 16) : parseInt(dec, 10);
      if (Number.isFinite(code) && code >= 0 && code <= 0x10ffff) {
        try {
          return String.fromCodePoint(code);
        } catch (e) {
          return match;
        }
      }
      return match;
    });
  }

  function createXmlNode(tagName, attrs) {
    return {
      tagName,
      attrs,
      children: [],
      childNodes: [],
      hasAttribute(k) {
        return Object.prototype.hasOwnProperty.call(attrs, k);
      },
      getAttribute(k) {
        return Object.prototype.hasOwnProperty.call(attrs, k) ? attrs[k] : null;
      }
    };
  }

  function parseXmlFallback(source) {
    let str = String(source || "");
    if (str.charCodeAt(0) === 0xfeff) str = str.slice(1);
    const len = str.length;
    let pos = 0;
    const root = createXmlNode("#document", {});
    const stack = [root];

    while (pos < len) {
      const lt = str.indexOf("<", pos);
      if (lt === -1) {
        const tail = str.slice(pos);
        if (tail) stack[stack.length - 1].childNodes.push(decodeXmlEntities(tail));
        break;
      }
      if (lt > pos) {
        stack[stack.length - 1].childNodes.push(decodeXmlEntities(str.slice(pos, lt)));
      }
      pos = lt;

      if (str.startsWith("<!--", pos)) {
        const end = str.indexOf("-->", pos + 4);
        if (end === -1) return null;
        pos = end + 3;
        continue;
      }
      if (str.startsWith("<![CDATA[", pos)) {
        const end = str.indexOf("]]>", pos + 9);
        if (end === -1) return null;
        stack[stack.length - 1].childNodes.push(str.slice(pos + 9, end));
        pos = end + 3;
        continue;
      }
      if (str.startsWith("<?", pos)) {
        const end = str.indexOf("?>", pos + 2);
        if (end === -1) return null;
        pos = end + 2;
        continue;
      }
      if (str.startsWith("<!", pos)) {
        const end = str.indexOf(">", pos + 2);
        if (end === -1) return null;
        pos = end + 1;
        continue;
      }
      if (str.startsWith("</", pos)) {
        pos += 2;
        const closeEnd = str.indexOf(">", pos);
        if (closeEnd === -1) return null;
        const closeName = str.slice(pos, closeEnd).trim();
        if (!closeName || stack.length <= 1) return null;
        const top = stack.pop();
        if (top.tagName !== closeName) return null;
        pos = closeEnd + 1;
        continue;
      }

      pos += 1;
      const nameStart = pos;
      while (pos < len && !/[\s/>]/.test(str[pos])) pos++;
      const tagName = str.slice(nameStart, pos);
      if (!tagName || !/^[A-Za-z_][\w:.-]*$/.test(tagName)) return null;

      const attrs = {};
      let selfClosing = false;
      while (pos < len) {
        while (pos < len && /\s/.test(str[pos])) pos++;
        if (pos >= len) return null;
        if (str[pos] === ">") {
          pos += 1;
          break;
        }
        if (str[pos] === "/" && str[pos + 1] === ">") {
          selfClosing = true;
          pos += 2;
          break;
        }
        const attrStart = pos;
        while (pos < len && !/[\s=/>]/.test(str[pos])) pos++;
        const attrName = str.slice(attrStart, pos);
        if (!attrName) return null;
        while (pos < len && /\s/.test(str[pos])) pos++;
        let attrVal = "";
        if (str[pos] === "=") {
          pos += 1;
          while (pos < len && /\s/.test(str[pos])) pos++;
          const quote = str[pos];
          if (quote !== '"' && quote !== "'") return null;
          pos += 1;
          const valStart = pos;
          const valEnd = str.indexOf(quote, pos);
          if (valEnd === -1) return null;
          attrVal = decodeXmlEntities(str.slice(valStart, valEnd));
          pos = valEnd + 1;
        }
        attrs[attrName] = attrVal;
      }

      const node = createXmlNode(tagName, attrs);
      const parent = stack[stack.length - 1];
      parent.children.push(node);
      parent.childNodes.push(node);
      if (!selfClosing) stack.push(node);
    }

    if (stack.length !== 1 || root.children.length === 0) return null;
    return root;
  }

  function localTagName(node) {
    const raw = String((node && (node.localName || node.tagName || node.nodeName)) || "");
    const idx = raw.indexOf(":");
    return (idx >= 0 ? raw.slice(idx + 1) : raw).toLowerCase();
  }

  function isIgnoredTtmlRole(node) {
    if (!node || typeof node.getAttribute !== "function") return false;
    const role = node.getAttribute("ttm:role") || node.getAttribute("role") || "";
    return role === "x-bg" || role === "x-translation" || role === "x-roman";
  }

  function getElementChildren(node) {
    if (!node) return [];
    if (Array.isArray(node.children)) return node.children;
    if (node.children && typeof node.children.length === "number") return Array.from(node.children);
    if (node.childNodes && typeof node.childNodes.length === "number") {
      return Array.from(node.childNodes).filter((n) => n && n.nodeType === 1);
    }
    return [];
  }

  function hasTimedDescendant(node) {
    const kids = getElementChildren(node);
    for (let i = 0; i < kids.length; i++) {
      const child = kids[i];
      if (isIgnoredTtmlRole(child)) continue;
      if (localTagName(child) === "span" && typeof child.hasAttribute === "function" && child.hasAttribute("begin")) {
        return true;
      }
      if (hasTimedDescendant(child)) return true;
    }
    return false;
  }

  function collectTimedSpans(node, out) {
    const kids = getElementChildren(node);
    for (let i = 0; i < kids.length; i++) {
      const child = kids[i];
      if (isIgnoredTtmlRole(child)) continue;
      const isSpan = localTagName(child) === "span";
      const hasBegin = isSpan && typeof child.hasAttribute === "function" && child.hasAttribute("begin");
      if (hasBegin && !hasTimedDescendant(child)) {
        out.push(child);
      } else {
        collectTimedSpans(child, out);
      }
    }
  }

  function getCleanTtmlText(node) {
    if (!node) return "";
    if (Array.isArray(node.childNodes)) {
      let out = "";
      for (let i = 0; i < node.childNodes.length; i++) {
        const child = node.childNodes[i];
        if (typeof child === "string") out += child;
        else if (child && typeof child === "object") {
          if (child.nodeType === 3 || child.nodeType === 4) out += child.nodeValue || "";
          else if (!isIgnoredTtmlRole(child)) out += getCleanTtmlText(child);
        }
      }
      return out;
    }
    if (node.childNodes && typeof node.childNodes.length === "number") {
      let out = "";
      for (let i = 0; i < node.childNodes.length; i++) {
        const child = node.childNodes[i];
        if (!child) continue;
        if (child.nodeType === 3 || child.nodeType === 4) out += child.nodeValue || "";
        else if (child.nodeType === 1 && !isIgnoredTtmlRole(child)) out += getCleanTtmlText(child);
      }
      return out;
    }
    const kids = getElementChildren(node);
    if (kids.length && kids.some(isIgnoredTtmlRole)) {
      return kids.filter((c) => !isIgnoredTtmlRole(c)).map(getCleanTtmlText).join("");
    }
    return node.textContent || "";
  }

  function parseTtml(text) {
    let paragraphs = [];
    if (typeof DOMParser === "function") {
      let doc;
      try {
        doc = new DOMParser().parseFromString(String(text || ""), "application/xml");
      } catch (e) {
        return null;
      }
      if (!doc || (typeof doc.getElementsByTagName === "function" && doc.getElementsByTagName("parsererror").length > 0)) return null;
      paragraphs = Array.from(doc.getElementsByTagName("p"));
    } else {
      const tree = parseXmlFallback(text);
      if (!tree) return null;
      let hasParserError = false;
      const walk = (node) => {
        const kids = getElementChildren(node);
        for (let i = 0; i < kids.length; i++) {
          const child = kids[i];
          const tag = localTagName(child);
          if (tag === "parsererror") {
            hasParserError = true;
            return;
          }
          if (tag === "p") paragraphs.push(child);
          else walk(child);
          if (hasParserError) return;
        }
      };
      walk(tree);
      if (hasParserError) return null;
    }

    const lines = [];
    let hasWordSpans = false;
    paragraphs.forEach((paragraph) => {
      if (isIgnoredTtmlRole(paragraph)) return;
      const timedNodes = [];
      collectTimedSpans(paragraph, timedNodes);
      const start = parseTime(paragraph.getAttribute("begin"));
      const end = parseTime(paragraph.getAttribute("end"));
      const words = timedNodes.map((node, index) => ({
        text: getCleanTtmlText(node),
        start: parseTime(node.getAttribute("begin")),
        end: parseTime(node.getAttribute("end"))
          ?? (timedNodes[index + 1] ? parseTime(timedNodes[index + 1].getAttribute("begin")) : end)
      }));
      const fallbackText = getCleanTtmlText(paragraph);
      if (words.some((word) => word.text.trim())) {
        hasWordSpans = true;
        lines.push({ start, end, words });
      } else if (fallbackText.trim() && start != null) {
        lines.push({ start, end: end ?? start + 2, words: [{ text: fallbackText, start, end: end ?? start + 2 }] });
      }
    });
    return normaliseLines(lines, PROVIDER_KEY_AMLL, hasWordSpans ? "word" : "line");
  }

  function parseEnhancedLrc(text) {
    const lines = [];
    String(text || "").split(/\r?\n/).forEach((rawLine) => {
      const match = rawLine.match(/^\s*\[(\d+):(\d{1,2}(?:\.\d+)?)\](.*)$/);
      if (!match) return;
      const lineStart = Number(match[1]) * 60 + Number(match[2]);
      const body = match[3] || "";
      const timed = [];
      const token = /<((?:\d+:)?\d{1,2}:\d{1,2}(?:[.:]\d+)?)>/g;
      let cursor = 0;
      let hit;
      while ((hit = token.exec(body))) {
        if (cursor < hit.index && timed.length) {
          timed[timed.length - 1].text += body.slice(cursor, hit.index);
        }
        const start = parseTime(hit[1]);
        if (start != null) timed.push({ text: "", start, end: start + 0.04 });
        cursor = token.lastIndex;
      }
      if (cursor < body.length && timed.length) timed[timed.length - 1].text += body.slice(cursor);
      if (!timed.length) return;
      timed.forEach((word, index) => {
        const next = timed[index + 1];
        word.end = next ? Math.max(word.start + 0.04, next.start) : Math.max(word.start + 0.04, lineStart + 4);
      });
      lines.push({ start: lineStart, end: timed[timed.length - 1].end, words: timed });
    });
    return normaliseLines(lines, "Musixmatch RichSync", "word");
  }

  function parseLrclibSyncedLyrics(text) {
    const lines = [];
    String(text || "").split(/\r?\n/).forEach((rawLine) => {
      const tags = [...rawLine.matchAll(/\[(\d+):(\d{1,2}(?:\.\d+)?)\]/g)];
      if (!tags.length) return;
      const lineText = rawLine.replace(/\[\d+:\d{1,2}(?:\.\d+)?\]/g, "").trim();
      if (!lineText) return;
      tags.forEach((tag) => {
        const start = Number(tag[1]) * 60 + Number(tag[2]);
        if (Number.isFinite(start)) lines.push({ start, text: lineText });
      });
    });
    lines.sort((a, b) => a.start - b.start);
    const timed = lines.map((line, index) => {
      const next = lines[index + 1];
      const end = next ? Math.max(line.start + 0.04, next.start) : line.start + 4;
      return { start: line.start, end, words: [{ text: line.text, start: line.start, end }] };
    });
    return normaliseLines(timed, tLabel("LRCLIB syncedLyrics（逐行時間）"), "line");
  }

  function parseLrclib(payload) {
    if (!payload || typeof payload !== "object") return null;
    if (payload.syncedLyrics) return parseLrclibSyncedLyrics(payload.syncedLyrics);
    return null;
  }

  function getLocalStorage() {
    try {
      return typeof localStorage !== "undefined" ? localStorage : null;
    } catch (e) {
      return null;
    }
  }

  function cacheKey(song) {
    return `${CACHE_PREFIX}${CACHE_VERSION}-${String(song && song.id || "unknown")}`;
  }

  function sanitiseCachedLines(rawLines) {
    if (!Array.isArray(rawLines)) return [];
    const out = [];
    const lineLimit = Math.min(rawLines.length, MAX_LINES);
    for (let i = 0; i < lineLimit; i++) {
      const line = rawLines[i];
      if (!line || typeof line !== "object") continue;
      const words = Array.isArray(line.words) ? line.words.slice(0, MAX_WORDS) : [];
      out.push({ ...line, words });
    }
    return out;
  }

  function readCache(song) {
    const storage = getLocalStorage();
    if (!storage) return null;
    const key = cacheKey(song);
    try {
      const val = JSON.parse(storage.getItem(key) || "null");
      if (!val || typeof val !== "object" || Array.isArray(val) || val.format !== "timed-lyrics-v1" || !Array.isArray(val.lines)) {
        return null;
      }
      const lines = sanitiseCachedLines(val.lines);
      if (!lines.length) return null;
      const existingLru = Number.isFinite(val._lru) ? val._lru : 0;
      lruClock = Math.max(lruClock + 1, Date.now() * 1000, existingLru + 1);
      if (typeof storage.key === "function" && typeof storage.length === "number") {
        try {
          storage.setItem(key, JSON.stringify({ ...val, lines, _lru: lruClock }));
        } catch (e) {}
      } else {
        try {
          const idxRaw = JSON.parse(storage.getItem(CACHE_INDEX_KEY) || "[]");
          if (Array.isArray(idxRaw)) {
            const nextIdx = idxRaw.filter((k) => k !== key);
            nextIdx.push(key);
            storage.setItem(CACHE_INDEX_KEY, JSON.stringify(nextIdx));
          }
        } catch (e) {}
      }
      return {
        format: val.format,
        source: typeof val.source === "string" ? tLabel(val.source) : val.source,
        granularity: val.granularity,
        lines
      };
    } catch (e) {
      return null;
    }
  }

  function writeCache(song, value) {
    const storage = getLocalStorage();
    if (!storage || !value) return;
    const key = cacheKey(song);
    const keyPrefix = `${CACHE_PREFIX}${CACHE_VERSION}-`;
    const lines = sanitiseCachedLines(value.lines);
    const cleanPayload = {
      format: value.format,
      source: value.source,
      granularity: value.granularity,
      lines
    };
    try {
      if (typeof storage.key === "function" && typeof storage.length === "number") {
        const entries = [];
        let maxLru = 0;
        for (let i = 0; i < storage.length; i++) {
          const k = storage.key(i);
          if (!k || !k.startsWith(keyPrefix) || k === key) continue;
          let lru = 0;
          try {
            const parsed = JSON.parse(storage.getItem(k) || "null");
            if (parsed && Number.isFinite(parsed._lru)) lru = parsed._lru;
          } catch (e) {}
          if (lru > maxLru) maxLru = lru;
          entries.push({ key: k, lru });
        }
        lruClock = Math.max(lruClock + 1, Date.now() * 1000, maxLru + 1);
        entries.sort((a, b) => a.lru - b.lru);
        while (entries.length >= MAX_CACHE_SONGS) {
          const oldest = entries.shift();
          if (oldest) storage.removeItem(oldest.key);
        }
        const serialized = JSON.stringify({ ...cleanPayload, _lru: lruClock });
        try {
          storage.setItem(key, serialized);
        } catch (err) {
          if (entries.length) {
            storage.removeItem(entries[0].key);
            storage.setItem(key, serialized);
          }
        }
      } else {
        let order = [];
        try {
          const parsed = JSON.parse(storage.getItem(CACHE_INDEX_KEY) || "[]");
          if (Array.isArray(parsed)) order = parsed.filter((k) => typeof k === "string" && k !== key);
        } catch (e) {}
        order.push(key);
        while (order.length > MAX_CACHE_SONGS) {
          const oldest = order.shift();
          if (oldest && oldest !== key) storage.removeItem(oldest);
        }
        storage.setItem(key, JSON.stringify(cleanPayload));
        storage.setItem(CACHE_INDEX_KEY, JSON.stringify(order));
      }
    } catch (e) {
      // Ignore quota errors
    }
  }

  function notify(options, event) {
    if (options && typeof options.onStatus === "function") {
      try { options.onStatus(event); } catch (e) {}
    }
  }

  async function fetchJson(url, options) {
    const controller = typeof AbortController === "function" ? new AbortController() : null;
    const timeout = setTimeout(() => controller && controller.abort(), (options && options.timeoutMs) || 9000);
    try {
      const response = await fetch(url, {
        signal: controller ? controller.signal : undefined,
        headers: (options && options.headers) || { Accept: "application/json" }
      });
      if (!response.ok) return null;
      return await response.json();
    } catch (e) {
      return null;
    } finally {
      clearTimeout(timeout);
    }
  }

  function sourceTitle(song) {
    if (!song) return "";
    return song.ja || song.title || "";
  }

  function sourceDuration(song, options) {
    return finite(options && options.duration) || finite(song && song.dur) || null;
  }

  async function fetchWorker(song, options) {
    const base = String((options && options.workerUrl) || DEFAULT_WORKER).replace(/\/$/, "");
    const trackId = to22Id(`ado-${song.id}`);
    const url = new URL(`${base}/lyrics/${trackId}`);
    url.searchParams.set("track_name", sourceTitle(song));
    url.searchParams.set("artist_name", "Ado");
    const dur = sourceDuration(song, options);
    if (dur && dur > 0) url.searchParams.set("duration", String(Math.round(dur)));

    const payload = await fetchJson(url.toString(), {
      timeoutMs: (options && options.timeoutMs) || 9000,
      headers: { Accept: "application/json", Authorization: "Bearer static-site" }
    });
    return normaliseBeautifulLyrics(payload);
  }

  function isAdoName(name) {
    const text = String(name || "");
    return /\bado\b/i.test(text) || text.includes("アド");
  }

  function isAdoCandidate(candidate) {
    if (!candidate || typeof candidate !== "object") return false;
    const raw = candidate.artists ?? candidate.artistNames ?? candidate.artistName ?? candidate.artist;
    if (raw == null) return false;
    const list = Array.isArray(raw) ? raw : [raw];
    return list.some((entry) => {
      const name = typeof entry === "string"
        ? entry
        : (entry && (entry.name || entry.artistName || entry.text)) || "";
      return isAdoName(name);
    });
  }

  async function fetchAmll(song, options) {
    const url = new URL(`${AMLL_API}/v1/lyrics/search`);
    url.searchParams.set("musicName", sourceTitle(song));
    url.searchParams.set("artistName", "Ado");
    url.searchParams.set("pageSize", "10");

    const search = await fetchJson(url.toString(), { timeoutMs: (options && options.timeoutMs) || 7000 });
    const items = search && search.status === 200 && search.data && Array.isArray(search.data.items)
      ? search.data.items : [];
    const wantedTitle = normaliseText(sourceTitle(song));
    const item = items.find((candidate) => {
      if (!candidate || !isAdoCandidate(candidate)) return false;
      const titles = Array.isArray(candidate.musicNames)
        ? candidate.musicNames
        : (candidate.musicName ? [candidate.musicName] : []);
      return titles.some((t) => normaliseText(t) === wantedTitle);
    });
    if (!item) return null;

    const lyricUrl = new URL(`${AMLL_API}/v1/lyrics/get`);
    lyricUrl.searchParams.set("id", String(item.id));
    const fetched = await fetchJson(lyricUrl.toString(), { timeoutMs: (options && options.timeoutMs) || 7000 });
    const ttml = fetched && fetched.status === 200 && fetched.data && fetched.data.lyrics;
    return ttml ? parseTtml(ttml) : null;
  }

  async function fetchLrclib(song, options) {
    const title = sourceTitle(song);
    let url = new URL(`${LRCLIB_API}/search`);
    url.searchParams.set("track_name", title);
    url.searchParams.set("artist_name", "Ado");
    let search = await fetchJson(url.toString(), { timeoutMs: (options && options.timeoutMs) || 7000 });
    let usedFallback = false;
    if (!Array.isArray(search) || !search.length) {
      url = new URL(`${LRCLIB_API}/search`);
      url.searchParams.set("q", title);
      search = await fetchJson(url.toString(), { timeoutMs: (options && options.timeoutMs) || 7000 });
      usedFallback = true;
    }
    if (!Array.isArray(search) || !search.length) return null;

    const wantedDur = sourceDuration(song, options);
    const sorted = search.filter((c) => {
      if (!c || !c.syncedLyrics) return false;
      if (usedFallback && !isAdoName(c.artistName)) return false;
      return true;
    }).sort((a, b) => {
      const da = wantedDur && a.duration ? Math.abs(a.duration - wantedDur) : 999;
      const db = wantedDur && b.duration ? Math.abs(b.duration - wantedDur) : 999;
      return da - db;
    });
    if (!sorted.length) return null;
    return parseLrclib(sorted[0]);
  }

  function normaliseLocalPayload(payload, opts) {
    if (!payload || typeof payload !== "object" || Array.isArray(payload) || !Array.isArray(payload.lines)) return null;
    if (payload.format && payload.format !== "timed-lyrics-v1") return null;
    const cleanLines = sanitiseCachedLines(payload.lines).map((line) => {
      if (!line || typeof line !== "object") return line;
      if (line.words || line.Syllables || line.syllables) return line;
      const start = parseTime(line.start ?? line.StartTime);
      if (typeof line.text === "string" && line.text && start != null) {
        const end = parseTime(line.end ?? line.EndTime);
        return { ...line, words: [{ text: line.text, start, end: end != null ? end : start + 0.04 }] };
      }
      return line;
    });
    const fallbackLabel = typeof opts.localLabel === "string" && opts.localLabel ? opts.localLabel : tLabel("靜態快取");
    const sourceName = (typeof payload.source === "string" && payload.source) ? tLabel(payload.source) : fallbackLabel;
    const granularity = payload.granularity === "line" ? "line" : "word";
    const timed = normaliseLines(cleanLines, sourceName, granularity);
    if (!timed) return null;
    timed.source = sourceName;
    return timed;
  }

  async function load(song, options) {
    if (!song || !song.id) return null;
    const opts = options || {};
    const key = cacheKey(song);
    if (pending.has(key)) return pending.get(key);

    const cached = readCache(song);
    if (cached && (!opts.wordOnly || cached.granularity === "word")) {
      notify(opts, { state: "cache", source: cached.source, granularity: cached.granularity });
      return cached;
    }

    const localUrl = typeof opts.localUrl === "string" && opts.localUrl.trim() ? opts.localUrl.trim() : "";
    if (!localUrl && typeof navigator !== "undefined" && navigator.onLine === false) {
      notify(opts, { state: "offline" });
      return null;
    }

    const request = (async () => {
      let timed = null;
      let localFallback = null;
      const defaultLocalSource = typeof opts.localLabel === "string" && opts.localLabel
        ? opts.localLabel
        : tLabel("靜態快取");

      if (localUrl) {
        notify(opts, { state: "loading", source: defaultLocalSource });
        const payload = await fetchJson(localUrl, { timeoutMs: (opts && opts.timeoutMs) || 7000 });
        const localTimed = normaliseLocalPayload(payload, opts);
        if (localTimed) {
          if (localTimed.granularity === "word") {
            writeCache(song, localTimed);
            notify(opts, {
              state: "ready",
              source: localTimed.source || defaultLocalSource,
              granularity: localTimed.granularity
            });
            return localTimed;
          }
          localFallback = localTimed;
          if (typeof navigator !== "undefined" && navigator.onLine === false) {
            if (opts.wordOnly) {
              notify(opts, { state: "offline" });
              return null;
            }
            writeCache(song, localFallback);
            notify(opts, {
              state: "ready",
              source: localFallback.source || defaultLocalSource,
              granularity: localFallback.granularity
            });
            return localFallback;
          }
        } else if (typeof navigator !== "undefined" && navigator.onLine === false) {
          notify(opts, { state: "offline" });
          return null;
        }
      }

      if (opts.workerUrl) {
        notify(opts, { state: "loading", source: tLabel(PROVIDER_KEY_MULTI) });
        timed = await fetchWorker(song, opts);
      }
      if (!timed) {
        notify(opts, { state: opts.workerUrl ? "fallback" : "loading", source: PROVIDER_KEY_AMLL });
        const amllTimed = await fetchAmll(song, opts);
        if (amllTimed && (amllTimed.granularity === "word" || !localFallback)) {
          timed = amllTimed;
        }
      }
      if (!timed && localFallback && !opts.wordOnly) {
        timed = localFallback;
      }
      if (!timed && !opts.wordOnly) {
        notify(opts, { state: "fallback", source: tLabel(PROVIDER_KEY_LRCLIB) });
        timed = await fetchLrclib(song, opts);
      }
      if (opts.wordOnly && timed && timed.granularity !== "word") {
        timed = null;
      }
      if (timed) {
        writeCache(song, timed);
        notify(opts, { state: "ready", source: timed.source, granularity: timed.granularity });
      } else {
        notify(opts, { state: "miss" });
      }
      return timed;
    })();

    pending.set(key, request);
    try {
      return await request;
    } finally {
      pending.delete(key);
    }
  }

  function flattenWords(lines) {
    const words = [];
    (lines || []).forEach((line) => (line.words || []).forEach((word) => {
      words.push({ ...word, sourceWord: words.length });
    }));
    return words;
  }

  function median(values) {
    const sorted = values.filter(Number.isFinite).sort((a, b) => a - b);
    if (!sorted.length) return 0;
    const middle = Math.floor(sorted.length / 2);
    return sorted.length % 2 ? sorted[middle] : (sorted[middle - 1] + sorted[middle]) / 2;
  }

  function isStageDirection(rawText) {
    const t = String(rawText || "").trim();
    return /^[（(](?:間奏|尾奏|前奏|鼓聲進來|觀眾接唱)[）)]$|^（.*）$/.test(t);
  }

  function alignToLocalLyrics(timedLyrics, localLyrics) {
    if (!timedLyrics || !Array.isArray(timedLyrics.lines) || !Array.isArray(localLyrics)) return null;
    const words = flattenWords(timedLyrics.lines);
    const chars = [];
    words.forEach((word, wordIndex) => {
      Array.from(normaliseText(word.text)).forEach((char) => {
        chars.push({ char, wordIndex, start: word.start, end: word.end });
      });
    });
    const sourceText = chars.map((entry) => entry.char).join("");
    if (!sourceText) return null;

    const matches = [];
    let cursor = 0;
    localLyrics.forEach((line, index) => {
      const rawJp = line && (line.jp || line.ja);
      if (!rawJp || isStageDirection(rawJp)) return;

      const kanjiText = normaliseText(stripRuby(rawJp, "kanji"));
      if (kanjiText.length < 2) return;

      let position = sourceText.indexOf(kanjiText, cursor);
      let matchedText = kanjiText;
      if (position < 0) {
        const readText = normaliseText(stripRuby(rawJp, "reading"));
        if (readText.length >= 2) {
          position = sourceText.indexOf(readText, cursor);
          if (position >= 0) matchedText = readText;
        }
      }
      if (position < 0) return;

      const first = chars[position];
      const last = chars[position + matchedText.length - 1];
      if (!first || !last) return;
      const localStart = finite(line.time ?? line.t);
      if (localStart == null) return;
      const firstWord = first.wordIndex;
      const lastWord = last.wordIndex;
      const matchedWords = words.slice(firstWord, lastWord + 1);
      if (!matchedWords.length) return;

      matches.push({
        index,
        position,
        start: first.start,
        end: Math.max(first.start + 0.04, last.end),
        localStart,
        words: matchedWords
      });
      cursor = position + matchedText.length;
    });

    const eligible = localLyrics.filter((line) => {
      const raw = line && (line.jp || line.ja);
      return raw && !isStageDirection(raw) && normaliseText(stripRuby(raw, "kanji")).length >= 2;
    }).length;
    const minimum = Math.min(3, Math.max(1, Math.ceil(eligible * 0.6)));
    if (matches.length < minimum) return null;
    if (eligible >= 6 && matches.length / eligible < 0.20) return null;

    const offset = median(matches.map((match) => match.localStart - match.start));
    const aligned = Array(localLyrics.length).fill(null);
    matches.forEach((match) => {
      const lineOffset = match.localStart - match.start;
      const wordsWithOffset = match.words.map((word) => ({
        text: word.text,
        start: Math.max(0, word.start + lineOffset),
        end: Math.max(word.start + lineOffset + 0.04, word.end + lineOffset)
      }));
      aligned[match.index] = {
        start: Math.max(0, match.localStart),
        end: Math.max(match.localStart + 0.04, match.end + lineOffset),
        granularity: timedLyrics.granularity || "word",
        words: wordsWithOffset
      };
    });

    return {
      format: "timed-lyrics-v1-aligned",
      songId: null,
      source: timedLyrics.source,
      granularity: timedLyrics.granularity || "word",
      offset,
      matchedLines: matches.length,
      totalLines: eligible,
      lines: aligned
    };
  }

  function mapUnitsToWords(units, words, lineStart = 0, lineEnd = 4) {
    if (!Array.isArray(units) || !units.length) {
      return { timings: [], matchedUnits: 0, totalMeaningfulUnits: 0 };
    }

    const charStream = [];
    (words || []).forEach((w) => {
      const norm = normaliseText(w.text);
      const chars = Array.from(norm);
      if (!chars.length) return;
      const dur = Math.max(0.02, w.end - w.start);
      chars.forEach((c, idx) => {
        const cStart = w.start + (dur * idx) / chars.length;
        const cEnd = w.start + (dur * (idx + 1)) / chars.length;
        charStream.push({ char: c, start: cStart, end: cEnd, word: w });
      });
    });

    const fullCharText = charStream.map((c) => c.char).join("");
    const timings = new Array(units.length).fill(null);
    let cursor = 0;
    let matchedUnits = 0;
    let totalMeaningfulUnits = 0;

    units.forEach((u, i) => {
      let wanted = normaliseText(u && u.text);
      if (!wanted && u && u.isRuby) wanted = normaliseText(u.reading);
      if (!wanted) return;
      totalMeaningfulUnits++;

      let pos = fullCharText.indexOf(wanted, cursor);
      if (pos < 0 && u && u.isRuby) {
        const readWanted = normaliseText(u.reading);
        if (readWanted) {
          pos = fullCharText.indexOf(readWanted, cursor);
          if (pos >= 0) wanted = readWanted;
        }
      }

      if (pos >= 0) {
        const first = charStream[pos];
        const last = charStream[pos + wanted.length - 1];
        timings[i] = {
          start: first.start,
          end: Math.max(first.start + 0.02, last.end)
        };
        cursor = pos + wanted.length;
        matchedUnits++;
      }
    });

    // Interpolate whitespace / punctuation and unmatched gaps in two O(U) passes
    const nextMatched = new Array(units.length).fill(null);
    let nextT = null;
    for (let i = units.length - 1; i >= 0; i--) {
      nextMatched[i] = nextT;
      if (timings[i]) nextT = timings[i];
    }
    let prevT = null;
    for (let i = 0; i < units.length; i++) {
      if (timings[i]) {
        prevT = timings[i];
      } else {
        const next = nextMatched[i];
        const s = prevT ? prevT.end : (next ? Math.max(0, next.start - 0.05) : lineStart);
        const e = next ? next.start : (prevT ? prevT.end + 0.05 : lineEnd);
        timings[i] = { start: s, end: Math.max(s + 0.02, e) };
      }
    }

    return { timings, matchedUnits, totalMeaningfulUnits };
  }

  return Object.freeze({
    CACHE_VERSION,
    DEFAULT_WORKER,
    AMLL_API,
    LRCLIB_API,
    get PROVIDER_ORDER() {
      return getProviderOrder();
    },
    getProviderOrder,
    to22Id,
    normaliseText,
    stripRuby,
    extractUnits,
    parseTime,
    normaliseWords,
    normaliseLines,
    normaliseBeautifulLyrics,
    parseTtml,
    parseEnhancedLrc,
    parseLrclib,
    load,
    alignToLocalLyrics,
    mapUnitsToWords
  });
});
