import { test } from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { createRequire } from "node:module";
import * as venueUi from "../scripts/venue-ui.mjs";
import * as studioCore from "../tools/studio/core.mjs";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const require = createRequire(import.meta.url);
const V = require(path.join(root, "shared/venue.js"));
const VC = require(path.join(root, "shared/venue-copy.js"));
const LyricsStore = require(path.join(root, "tools/studio/lyrics-store.js"));

test("venue-ui.mjs 與 js/venue-page.js、scripts/test-venue.mjs 的 DOM ID 契約一致", () => {
  const venue = require(path.join(root, "venues/ariake-arena.js"));
  const prod = require(path.join(root, "productions/utattemita-2027.js"));
  const mapHtml = V.mapSvg(venue, prod);
  const ctx = {
    L: { code: "zh", name: "Ado 應援指南" },
    VC: VC.zh,
    venue,
    venues: [
      { id: "ariake-arena", name: venue.name.zh, city: venue.city?.zh || "", country: venue.country, region: venue.region, shows: 2, demo: false },
      { id: "asue-arena-osaka", name: "Asue Arena", city: "大阪", country: "JP", region: "kansai", shows: 2, demo: false }
    ],
    vName: venue.name.zh,
    h1: `${venue.name.zh} 3D`,
    mapHtml,
    demo: false,
    roam: "cart",
    shows: [{ id: "tokyo-1", date: "2027-01-10", city: "東京", time: "17:00" }],
    tc: { name: "巡演", shortName: "巡演" },
    tourRest: "tour/utattemita-2027/",
    fmtShow: sh => `${sh.date} ${sh.time}`,
    reportForm: "https://example.com",
    cfgJson: "{}"
  };

  const rendered = venueUi.venuePage(ctx);
  const renderedIds = new Set([...rendered.matchAll(/\bid="([^"]+)"/g)].map(m => m[1]));

  const pageSrc = fs.readFileSync(path.join(root, "js/venue-page.js"), "utf8");
  const pageIds = new Set([...pageSrc.matchAll(/\$\(\s*"([^"]+)"\s*\)|getElementById\(\s*"([^"]+)"\s*\)/g)].map(m => m[1] || m[2]));
  const missingPage = [...pageIds].filter(id => !renderedIds.has(id));
  assert.deepEqual(missingPage, [], `js/venue-page.js 查詢的 DOM ID 不存在於 venue-ui.mjs 渲染結果：${missingPage.join(", ")}`);

  const testSrc = fs.readFileSync(path.join(root, "scripts/test-venue.mjs"), "utf8");
  const testIds = new Set([...testSrc.matchAll(/#((?:venue|vf)[A-Za-z0-9_-]+)/g)].map(m => m[1]));
  const missingTest = [...testIds].filter(id => !renderedIds.has(id));
  assert.deepEqual(missingTest, [], `scripts/test-venue.mjs 查詢的 DOM ID 不存在於 venue-ui.mjs 渲染結果：${missingTest.join(", ")}`);

  for (const requiredId of ["venueHelpDlg", "venueHelpBtn", "venueSwapVs", "venueSyncZoom", "vfPresets", "venueCtxLost", "venueCtxReload", "venueCtx2d", "venueCheer", "venueCheerLbl", "venueCheerFx", "venueNext", "venueNextTag", "venueNextPhrase", "venueNextBeats", "venueCueRow", "venueCall", "venueRhythm", "venueLampRow", "venueLamp", "venueLampStatus"]) {
    assert.ok(renderedIds.has(requiredId), `venue-ui.mjs 應渲染新互動元件 #${requiredId}`);
  }
});

test("venues/notes/*.json 全部 9 座場館具備完整三語（zh/en/ja）對齊與長度限制", () => {
  const notesDir = path.join(root, "venues/notes");
  const files = fs.readdirSync(notesDir).filter(f => f.endsWith(".json")).sort();
  assert.equal(files.length, 9, `預期 9 個場館心得檔，實際 ${files.length}`);
  let total = 0;
  for (const f of files) {
    const notes = JSON.parse(fs.readFileSync(path.join(notesDir, f), "utf8"));
    const byLang = { zh: 0, en: 0, ja: 0 };
    for (const n of notes) {
      byLang[n.lang] = (byLang[n.lang] || 0) + 1;
      assert.ok(n.text && n.text.length <= 240, `${f} (${n.block}/${n.lang}) 字數超過 240：${n.text?.length}`);
    }
    assert.ok(byLang.zh > 0, `${f} 應有 zh 心得`);
    assert.equal(byLang.en, byLang.zh, `${f} en 筆數 (${byLang.en}) 應等於 zh (${byLang.zh})`);
    assert.equal(byLang.ja, byLang.zh, `${f} ja 筆數 (${byLang.ja}) 應等於 zh (${byLang.zh})`);
    total += notes.length;
  }
  assert.equal(total, 132, `預期總計 132 筆三語心得（44×3），實際 ${total}`);
});

test("shared/venue-copy.js 英文文案統一採用美式拼字（無 colour / modelled）", () => {
  const enText = JSON.stringify(VC.en);
  assert.doesNotMatch(enText, /\bcolours?\b/i);
  assert.doesNotMatch(enText, /\bmodelled\b/i);
});

test("LyricsStore.validate 強制執行反拍拍手慣例（acts 含 clap，call 寫「反拍」）", () => {
  const base = { id: "t", youtubeId: "abcdefghijk", duration: 60 };
  const ok = LyricsStore.validate({ ...base, lyrics: [{ time: 1, jp: "（間奏）", tr: "", acts: ["clap"], call: "反拍" }] });
  assert.deepEqual(ok.errors, []);

  const missingClap = LyricsStore.validate({ ...base, lyrics: [{ time: 1, jp: "（間奏）", tr: "", acts: ["call"], call: "反拍" }] });
  assert.ok(missingClap.errors.some(e => e.includes("clap")), `預期拒絕缺少 clap 的反拍標記，收到：${missingClap.errors}`);

  const englishOffbeat = LyricsStore.validate({ ...base, lyrics: [{ time: 1, jp: "（間奏）", tr: "", acts: ["clap"], call: "offbeat" }] });
  assert.ok(englishOffbeat.errors.some(e => e.includes("反拍")), `預期拒絕英文 offbeat，收到：${englishOffbeat.errors}`);

  const howOffbeat = LyricsStore.validate({ ...base, lyrics: [{ time: 1, jp: "（間奏）", tr: "", acts: ["clap"], how: "反拍拍手" }] });
  assert.ok(howOffbeat.errors.some(e => e.includes("how")), `預期拒絕把反拍寫在 how，收到：${howOffbeat.errors}`);
});

test("studio core.editLines 支援 offbeat: true 自動設 acts: [\"clap\"] 與 call: \"反拍\"", () => {
  const songsSrc = `((r,f)=>{if(typeof module==="object")module.exports=f();})(this,()=>{
  const SONGS = [
    { id: "demo", ja: "デモ", zh: "Demo", en: "Demo", ro: "Demo", date: "2026-01-01", yt: "abcdefghijk", len: "1:00", sug: true  }
  ];
  const UT = {};
  const PEN = {};
  const BEAT = {};
  const CLIMAX = {};
  const LIVES = {};
  const LIVE_VIDEOS = {
  };
  return { SONGS, UT, PEN, BEAT, CLIMAX, LIVES, LIVE_VIDEOS };
});\n`;
  const lyricsSrc = `((r,f)=>{if(typeof module==="object")module.exports=f();})(this,()=>{
  var SONGS = ${JSON.stringify([{ id: "demo", title: "デモ", youtubeId: "abcdefghijk", duration: 60, lyrics: [{ time: 1, jp: "テスト", tr: "測試" }] }], null, 2)};

  return SONGS;
});\n`;
  const liveSrc = `((r,f)=>{if(typeof module==="object")module.exports=f();})(this,()=>{
  var LIVE_SONGS = [];

  return LIVE_SONGS;
});\n`;
  const db = studioCore.loadFrom({ "songs.js": songsSrc, "song-lyrics.js": lyricsSrc, "song-lyrics-live.js": liveSrc, "i18n.js": "module.exports={en:{},ja:{}};\n" });
  const r = studioCore.editLines("demo", [{ n: 1, offbeat: true }], {}, db);
  assert.ok(r.files["song-lyrics.js"], "預期寫入 song-lyrics.js");
  const after = studioCore.loadFrom({ ...db.src, ...r.files });
  const l1 = after.lyrics.find(x => x.id === "demo").lyrics[0];
  assert.ok(l1.acts.includes("clap"), "offbeat 必須自動加入 clap");
  assert.equal(l1.call, "反拍");
});
