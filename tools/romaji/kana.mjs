// 假名轉羅馬拼音（Hepburn，歌詞常見寫法：長音照假名寫成 ou／uu，不加長音符號）
// 給 tools/romaji/romaji.mjs 用；斷詞與讀音由 kuromoji 提供，這裡只處理「讀音假名 → 羅馬字」與詞之間的空格

const BASE = {
  あ: "a", い: "i", う: "u", え: "e", お: "o",
  か: "ka", き: "ki", く: "ku", け: "ke", こ: "ko",
  さ: "sa", し: "shi", す: "su", せ: "se", そ: "so",
  た: "ta", ち: "chi", つ: "tsu", て: "te", と: "to",
  な: "na", に: "ni", ぬ: "nu", ね: "ne", の: "no",
  は: "ha", ひ: "hi", ふ: "fu", へ: "he", ほ: "ho",
  ま: "ma", み: "mi", む: "mu", め: "me", も: "mo",
  や: "ya", ゆ: "yu", よ: "yo",
  ら: "ra", り: "ri", る: "ru", れ: "re", ろ: "ro",
  わ: "wa", ゐ: "i", ゑ: "e", を: "o", ん: "n",
  が: "ga", ぎ: "gi", ぐ: "gu", げ: "ge", ご: "go",
  ざ: "za", じ: "ji", ず: "zu", ぜ: "ze", ぞ: "zo",
  だ: "da", ぢ: "ji", づ: "zu", で: "de", ど: "do",
  ば: "ba", び: "bi", ぶ: "bu", べ: "be", ぼ: "bo",
  ぱ: "pa", ぴ: "pi", ぷ: "pu", ぺ: "pe", ぽ: "po",
  ゔ: "vu",
  ぁ: "a", ぃ: "i", ぅ: "u", ぇ: "e", ぉ: "o", ゃ: "ya", ゅ: "yu", ょ: "yo", ゎ: "wa",
  ヵ: "ka", ヶ: "ka", ゕ: "ka", ゖ: "ka"
};
// 兩個假名一組的音（拗音、外來語音）
const PAIR = {};
const YOON = { き: "ky", ぎ: "gy", に: "ny", ひ: "hy", び: "by", ぴ: "py", み: "my", り: "ry", し: "sh", じ: "j", ち: "ch", ぢ: "j" };
for (const [k, c] of Object.entries(YOON)) {
  PAIR[k + "ゃ"] = c + "a"; PAIR[k + "ゅ"] = c + "u"; PAIR[k + "ょ"] = c + "o";
  if (["し", "じ", "ち"].includes(k)) PAIR[k + "ぇ"] = c + "e";
}
Object.assign(PAIR, {
  ふぁ: "fa", ふぃ: "fi", ふぇ: "fe", ふぉ: "fo", ふゅ: "fyu",
  てぃ: "ti", でぃ: "di", とぅ: "tu", どぅ: "du", てゅ: "tyu", でゅ: "dyu",
  うぃ: "wi", うぇ: "we", うぉ: "wo", いぇ: "ye", つぁ: "tsa", つぃ: "tsi", つぇ: "tse", つぉ: "tso",
  ゔぁ: "va", ゔぃ: "vi", ゔぇ: "ve", ゔぉ: "vo", くぁ: "kwa", ぐぁ: "gwa"
});

const toHira = s => s.replace(/[ァ-ヴ]/g, c => String.fromCharCode(c.charCodeAt(0) - 0x60));

export function kanaToRomaji(kana) {
  const s = toHira(kana);
  let out = "", i = 0, sokuon = false;
  while (i < s.length) {
    const two = s.slice(i, i + 2), one = s[i];
    let r = null, step = 1;
    if (PAIR[two]) { r = PAIR[two]; step = 2; }
    else if (BASE[one] !== undefined) r = BASE[one];
    if (one === "っ" || one === "ッ") { sokuon = true; i++; continue; }
    if (one === "ー") { const m = out.match(/[aeiou]$/); out += m ? m[0] : ""; i++; continue; }
    if (r === null) { // 不是假名：英文字母、數字、符號照抄；片假名複合詞裡的中點轉空白
      if (sokuon) sokuon = false;
      out += one === "・" ? " " : one; i++; continue;
    }
    if (one === "ん") {
      const nextTwo = s.slice(i + 1, i + 3), nextOne = s[i + 1];
      const nextR = PAIR[nextTwo] || (nextOne ? BASE[nextOne] : null);
      if (nextR && /^[aiueoy]/.test(nextR)) r = "n'";
    }
    if (sokuon) {
      if (!/^[aeiou]/.test(r)) out += r.startsWith("ch") ? "t" : r[0];
      sokuon = false;
    }
    out += r; i += step;
  }
  return out;
}

const PUNCT = {
  "、": ",", "。": ".", "！": "!", "？": "?", "，": ",", "．": ".",
  "～": "~", "〜": "~", "…": "...", "‥": "..", "･": ".",
  "・": " ", "　": " ",
  "「": "", "」": "", "『": "", "』": "",
  "（": "(", "）": ")", "【": "[", "】": "]",
  "：": ":", "；": ";", "♪": "♪",
  "︕": "!", "‼": "!!", "／": "/", "＃": "#", "＆": "&", "％": "%",
  "—": "-", "―": "-",
  "“": "\"", "”": "\"", "‘": "'", "’": "'"
};

const SYMBOL_TOKEN_RE = /^[^\p{L}\p{N}\s]+$/u;
const MERGE_START_RE = /^[ぁぃぅぇぉゃゅょゎァィゥェォャュョヮっッー]/;
const WA_ENDING_WORDS = new Set(["こんにちは", "こんばんは", "では", "それでは", "本当は", "実は", "時には", "果ては", "さては", "要は"]);

function normalizeSymbol(surf) {
  let out = "";
  for (const c of surf) out += PUNCT[c] !== undefined ? PUNCT[c] : c;
  return out;
}

// 詞要不要黏在前一個詞後面（助動詞、接續助詞「て／で／ば」、接尾），其餘用空格隔開
function glue(t, prev) {
  if (!prev) return false;
  if (t.pos === "記号") return true;
  if (t.pos === "助動詞") return true;
  const origSurf = t._origSurf ?? t.surface_form;
  if (t.pos === "助詞" && t.pos_detail_1 === "接続助詞" && ["て", "で", "ば"].includes(origSurf)) return true;
  if (t.pos_detail_1 === "接尾") return true;
  return false;
}

// tokens：kuromoji 的斷詞結果
export function tokensToRomaji(tokens) {
  // 預先合併以小假名（ぁぃぅぇぉゃゅょゎ）、詞首促音（っ／ッ）或長音記號（ー）開頭的 token 到前一詞，
  // 避免 kuromoji 切斷拗音／長音（如 うっせ|ぇわ、ちゃち|ゃっちゃっちゃちゃ、や|ー|だ|ー、べ|ー|って）
  const merged = [];
  for (let i = 0; i < tokens.length; i++) {
    const t = tokens[i];
    const surf = t.surface_form;
    const prev = merged[merged.length - 1];
    if (
      prev &&
      MERGE_START_RE.test(surf) &&
      !/^[\s　]+$/.test(prev.surface_form) &&
      !SYMBOL_TOKEN_RE.test(prev.surface_form) &&
      !/^[\x00-\x7f]+$/.test(prev.surface_form)
    ) {
      const prevReading = prev.reading && prev.reading !== "*" ? prev.reading : prev.surface_form;
      const curReading = t.reading && t.reading !== "*" ? t.reading : surf;
      prev.surface_form += surf;
      prev.reading = prevReading + curReading;
      continue;
    }
    merged.push({ ...t, _origSurf: surf });
  }

  const items = [];
  for (let i = 0; i < merged.length; i++) {
    const t = merged[i];
    const surf = t.surface_form;
    if (/^[\s　]+$/.test(surf)) { items.push({ space: true }); continue; }
    let r = "", endsSokuon = false, endsN = false, isSymbol = false;
    if (SYMBOL_TOKEN_RE.test(surf)) {
      r = normalizeSymbol(surf);
      isSymbol = true;
    } else if (/^[\x00-\x7f]+$/.test(surf)) {
      r = surf; // 英文照抄
    } else if (t.pos === "助詞" && surf === "は") {
      r = "wa";
    } else if (t.pos === "助詞" && surf === "へ") {
      // 「へのかっぱ」（屁の河童）的「へ」是名詞「屁」，不是助詞 e
      const next1 = merged[i + 1]?.surface_form;
      const next2 = merged[i + 2]?.surface_form || "";
      r = next1 === "の" && /^(?:かっぱ|カッパ|河童)$/.test(next2) ? "he" : "e";
    } else if (t.pos === "助詞" && surf === "を") {
      r = "o";
    } else if (surf === "へのかっぱ") {
      r = "he no kappa";
    } else {
      let reading = t.reading && t.reading !== "*" ? t.reading : surf;
      // 非助詞的招呼語／接續詞／副詞（こんにちは、こんばんは、では、それでは、本当は、実は…）尾音「は」讀作 wa
      if (surf.endsWith("は") && reading.endsWith("ハ") && (t.pronunciation?.endsWith("ワ") || WA_ENDING_WORDS.has(surf))) {
        reading = reading.slice(0, -1) + "ワ";
      }
      endsSokuon = /[っッ]$/.test(reading);
      endsN = /[んン]$/.test(reading);
      r = kanaToRomaji(reading);
    }
    items.push({ t, surf, r, endsSokuon, endsN, isSymbol });
  }
  // 跨詞長音（若前詞為純 ASCII 無法預先合併，例如 No|ー）
  for (let i = 1; i < items.length; i++) {
    const cur = items[i], prev = items[i - 1];
    if (/^ー+$/.test(cur.surf) && prev && !prev.space && prev.r) {
      const m = prev.r.match(/[aeiou]$/i);
      if (m) prev.r += m[0].repeat(cur.surf.length);
      cur.r = "";
      cur.drop = true;
    }
  }
  // 跨詞促音：kuromoji 常將「笑っ｜て」「待っ｜てる」「なっ｜ちゃっ｜て」「真っ｜二つ」拆開，
  // 詞尾的 っ/ッ 需借用下一詞首子音補成雙子音並黏合為同一個發音詞（獨立感動詞如「あっ」不跨詞黏合）
  for (let i = 0; i < items.length - 1; i++) {
    const cur = items[i], next = items[i + 1];
    if (!cur.endsSokuon || !next || next.space || !next.r) continue;
    if (cur.t.pos === "感動詞" || next.isSymbol) continue;
    const m = /^([bcdfghjklmnpqrstvwxyz])/i.exec(next.r);
    if (!m) continue;
    cur.r += /^ch/i.test(next.r) ? "t" : m[1].toLowerCase();
    next.forceSticky = true;
  }
  const parts = [];
  let prev = null;
  let prevItem = null;
  for (let i = 0; i < items.length; i++) {
    const it = items[i];
    if (it.drop) continue;
    if (it.space) { parts.push(" "); prev = null; prevItem = null; continue; }
    const { t, surf, r, isSymbol, forceSticky } = it;
    if (r === "") {
      // 「」『』等轉成空字串的符號：不影響空格判定，但阻斷跨詞黏合
      prev = null;
      continue;
    }
    const isCloseSym = isSymbol && (/^[,.!?~):;%\]”’']/.test(r) || /^[”’」』）)】、。！？，．～〜…‥･：；︕‼％]/.test(surf));
    const prevWasOpen = prevItem?.isSymbol && (/[(\[#“‘]$/.test(prevItem.surf) || /[(\[#]$/.test(prevItem.r) || (prevItem.r === "\"" && prevItem.surf === "“"));
    const isAposBetweenAscii = isSymbol && r === "'" && prevItem && /^[A-Za-z]+$/.test(prevItem.r);
    const prevWasAposBetweenAscii = prevItem?.isAposBetweenAscii && /^[A-Za-z]+$/.test(r);
    if (isAposBetweenAscii) it.isAposBetweenAscii = true;
    const sticky = forceSticky || prevWasOpen || prevWasAposBetweenAscii || isAposBetweenAscii || isCloseSym || (!isSymbol && glue(t, prev));
    if (parts.length && !sticky && parts[parts.length - 1] !== " ") parts.push(" ");
    else if (parts.length && sticky && prevItem?.endsN && /^[aiueoy]/i.test(r)) parts.push("'");
    parts.push(r);
    prev = t;
    prevItem = it;
  }
  return parts
    .join("")
    .replace(/\s+/g, " ")
    .replace(/\s+([,.!?)\]])/g, "$1")
    .replace(/([(\[#])\s+/g, "$1")
    .trim();
}

// 歌詞裡「漢字(かな)」「luv(ラヴ)」「人か悪魔か（どちら）」等讀音標記
const RUBY_RE = /([一-鿿々〆ヵヶ]+(?:[ァ-ヴー]+|(?:[ぁ-ゖ][一-鿿々〆ヵヶ]+)+[ぁ-ゖ]?)?|[A-Za-z]+)[(（]([぀-ヿー]+)[)）]/g;

export const applyRuby = txt => txt.replace(RUBY_RE, "$2");

// 保留原本漢字邊界給 kuromoji 斷詞，再把 ruby 區間的讀音套回對應 token，
// 避免直接把漢字換成假名後造成 kuromoji 把周圍助詞吞成未知大詞（如「役者(やくしゃ)は揃(そろ)った」）
export function tokenizeWithRuby(tk, text) {
  let plain = "";
  const spans = [];
  let last = 0;
  for (const m of text.matchAll(RUBY_RE)) {
    plain += text.slice(last, m.index);
    const start = plain.length;
    plain += m[1];
    spans.push({ start, end: plain.length, base: m[1], reading: m[2] });
    last = m.index + m[0].length;
  }
  plain += text.slice(last);
  const rawTokens = tk.tokenize(plain);
  if (!spans.length) return rawTokens;

  const out = [];
  let ti = 0, si = 0;
  while (ti < rawTokens.length) {
    const t = rawTokens[ti];
    const tStart = t.word_position - 1;
    const tEnd = tStart + t.surface_form.length;
    while (si < spans.length && spans[si].end <= tStart) si++;
    if (si >= spans.length || spans[si].start >= tEnd) {
      out.push(t);
      ti++;
      continue;
    }
    let gEnd = Math.max(tEnd, spans[si].end);
    let tj = ti + 1;
    let sj = si;
    while (true) {
      let extended = false;
      while (sj + 1 < spans.length && spans[sj + 1].start < gEnd) {
        sj++;
        if (spans[sj].end > gEnd) { gEnd = spans[sj].end; extended = true; }
      }
      while (tj < rawTokens.length && (rawTokens[tj].word_position - 1) < gEnd) {
        const end = rawTokens[tj].word_position - 1 + rawTokens[tj].surface_form.length;
        if (end > gEnd) { gEnd = end; extended = true; }
        tj++;
      }
      if (!extended) break;
    }
    let reading = "";
    let pos = tStart;
    for (let k = si; k <= sj; k++) {
      if (spans[k].start > pos) {
        const gap = plain.slice(pos, spans[k].start);
        if (/^[\u3040-\u30ffー]+$/.test(gap)) reading += gap;
        else reading += tk.tokenize(gap).map(x => x.reading && x.reading !== "*" ? x.reading : x.surface_form).join("");
      }
      reading += spans[k].reading;
      pos = spans[k].end;
    }
    if (pos < gEnd) {
      const gap = plain.slice(pos, gEnd);
      if (/^[\u3040-\u30ffー]+$/.test(gap)) reading += gap;
      else reading += tk.tokenize(gap).map(x => x.reading && x.reading !== "*" ? x.reading : x.surface_form).join("");
    }
    const base = rawTokens[ti];
    const surf = plain.slice(tStart, gEnd);
    out.push({
      ...base,
      surface_form: /^[\x00-\x7f]+$/.test(surf) ? reading : surf,
      pos: tj - ti === 1 ? base.pos : "名詞",
      pos_detail_1: tj - ti === 1 ? base.pos_detail_1 : "一般",
      reading
    });
    ti = tj;
    si = sj + 1;
  }
  return out;
}
