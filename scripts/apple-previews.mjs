// 從 Apple Music（iTunes Search API）找每首歌的 30 秒試聽音檔，寫進 apple-previews.js（底部試聽條用，見 js/preview.js）
//   node scripts/apple-previews.mjs            重抓全部、寫檔、列出對到和沒對到的歌
//   node scripts/apple-previews.mjs --dry-run  只列出結果，不寫檔
// 對歌的規則：歌名（日文／英文／羅馬拼音，去掉 feat.、括號副標）要一樣；Live、Remix、伴奏、TV size、其他版本不要；
// 同名好幾首時挑長度最接近 MV（songs.js 的 len）的，再挑最早發行的。長度差超過 40 秒就不收（多半是別首同名歌）。
// 要手動指定或排除：改下面的 OVERRIDE（id → trackId，或 null 排除）
import fs from "node:fs";
import path from "node:path";
import { createRequire } from "node:module";
import { fileURLToPath } from "node:url";

const __filename = fileURLToPath(import.meta.url);
export const ROOT = path.resolve(path.dirname(__filename), "..");
const root = ROOT;
const require = createRequire(import.meta.url);
const { SONGS } = require(path.join(root, "songs.js"));
const DRY = process.argv.includes("--dry-run");
const ARTIST = 1492604670;  // Ado
const PREFIX = "https://audio-ssl.itunes.apple.com/itunes-assets/";
const OVERRIDE = {
  // 歌名寫法不同、MV 是短版，或是別人的歌（feat. Ado）：直接指定 Apple Music 曲目 ID
  sakura: 1771967021,            // 桜日和とタイムマシン（Ado & 初音ミク）
  dnd: 6812997401,               // DND (feat. KUROMI)
  ponpokorin: 1860193695,        // おどるポンポコリン（MV 是 1:25 的短版）
  unforgiven: 1701142689,        // LE SSERAFIM「UNFORGIVEN (feat. ナイル・ロジャース & Ado) [Japanese ver.]」
  takemetothebeach: 1783452556   // Imagine Dragons「Take Me to the Beach (feat. Ado)」
};

const sleep = ms => new Promise(r => setTimeout(r, ms));
async function api(qs) {
  for (let i = 0; i < 4; i++) {
    const res = await fetch(`https://itunes.apple.com/${qs}&country=JP&lang=ja_jp`);
    if (res.ok) return (await res.json()).results || [];
    await sleep(3000 * (i + 1));  // 太快會被擋（403／429），等一下再試
  }
  throw new Error(`iTunes API 失敗：${qs}`);
}

export const norm = s => String(s || "").toLowerCase().normalize("NFKC")
  .replace(/\s+(feat\.?|ft\.|with)\s.*$/i, "")
  .replace(/\s*[(（\[［].*?(feat|ft\.|from|uta from|映画|主題歌|テーマ|opening|ending).*?[)）\]］]/gi, "")
  .replace(/\s*[-–—]\s*(from|uta from).*$/i, "")
  .replace(/[\s\-_・･'’"!?！？()（）\[\]［］〜~.,、。:：/／&＆]/g, "");
const BAD = /live|remix|instrumental|inst\.|off ?vocal|karaoke|tv ?size|tv ?ver|version|ver\.|acoustic|piano|strings|edit|mix\b|ライブ|リミックス/i;
export const secOf = len => (len ? len.split(":").reduce((a, b) => a * 60 + +b, 0) : 0);

async function main() {
  const tracks = new Map();
  // fromAdo：從 Ado 名下的專輯抓到的（別人的歌 feat. Ado 也會掛在 Ado 名下，歌手欄不一定有 Ado）
  const keep = (r, fromAdo = false) => {
    if (r.wrapperType !== "track" || r.kind !== "song" || !r.previewUrl || !r.previewUrl.startsWith(PREFIX)) return;
    if (!fromAdo && !/\bado\b/i.test(`${r.artistName} ${r.trackName}`)) return;
    tracks.set(r.trackId, r);
  };

  // 1) Ado 名下所有專輯、單曲的曲目
  const albums = (await api(`lookup?id=${ARTIST}&entity=album&limit=200`)).filter(r => r.wrapperType === "collection" && !/live/i.test(r.collectionName));
  for (let i = 0; i < albums.length; i += 40) {
    (await api(`lookup?id=${albums.slice(i, i + 40).map(a => a.collectionId).join(",")}&entity=song&limit=200`)).forEach(r => keep(r, true));
    await sleep(1500);
  }

  function pick(s) {
    const names = new Set([s.ja, s.en, s.ro].filter(Boolean).map(norm));
    const want = secOf(s.len);
    const cands = [...tracks.values()]
      .filter(r => names.has(norm(r.trackName)) && !(BAD.test(r.trackName) && ![s.ja, s.en].some(n => BAD.test(n || ""))) && !BAD.test(r.collectionName || "") )
      .map(r => ({ r, diff: want ? Math.abs(r.trackTimeMillis / 1000 - want) : 0 }))
      .filter(c => !want || c.diff <= 40)
      .sort((a, b) => a.diff - b.diff || String(a.r.releaseDate).localeCompare(String(b.r.releaseDate)));
    return cands[0] ? cands[0].r : null;
  }

  // 2) 專輯裡沒有的（別人的歌 feat. Ado、合輯）：一首一首搜
  const out = {}, miss = [];
  for (const s of SONGS) {
    if (s.id in OVERRIDE) {
      const id = OVERRIDE[s.id];
      if (id == null) { miss.push(s); continue; }
      if (!tracks.has(id)) { (await api(`lookup?id=${id}`)).forEach(r => keep(r, true)); await sleep(1500); }
    }
    let r = s.id in OVERRIDE ? tracks.get(OVERRIDE[s.id]) : pick(s);
    if (!r) {
      (await api(`search?term=${encodeURIComponent(`Ado ${s.ja}`)}&entity=song&limit=25`)).forEach(r => keep(r));
      await sleep(2500);
      r = pick(s);
    }
    if (!r) { miss.push(s); continue; }
    out[s.id] = [r.trackId, r.previewUrl.slice(PREFIX.length)];
    console.log(`✓ ${s.id.padEnd(16)} ${s.ja}  ←  ${r.trackName}／${r.collectionName}（${Math.round(r.trackTimeMillis / 1000)}s，MV ${s.len || "?"}）`);
  }
  console.log(`\n對到 ${Object.keys(out).length}／${SONGS.length} 首；沒有試聽：${miss.map(s => s.ja).join("、")}`);

  if (!DRY) {
    const body = Object.entries(out).sort(([a], [b]) => a.localeCompare(b)).map(([id, v]) => `    ${JSON.stringify(id)}: ${JSON.stringify(v)}`).join(",\n");
    fs.writeFileSync(path.join(root, "apple-previews.js"), `// Apple Music 30 秒試聽（底部試聽條用，見 js/preview.js）：id → [Apple Music 曲目 ID, 試聽音檔路徑（前面接 PREFIX）]
// 由 scripts/apple-previews.mjs 產生，不要手改；要指定或排除某首，改那支腳本的 OVERRIDE 再重跑
(function (root, factory) {
  if (typeof module === "object" && module.exports) module.exports = factory();
  else root.ADO_APPLE = factory();
})(typeof globalThis !== "undefined" ? globalThis : this, function () {
  "use strict";
  return {
    PREFIX: ${JSON.stringify(PREFIX)},
    TRACKS: {
${body}
    }
  };
});
`);
    console.log("已寫入 apple-previews.js");
  }
}

if (process.argv[1] && path.resolve(process.argv[1]) === __filename) {
  main().catch(err => {
    console.error(err);
    process.exit(1);
  });
}
