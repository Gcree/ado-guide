#!/usr/bin/env node
// 工作站的命令列：介面上能做的事，這裡都能用一行指令做（給人用，也給 Claude 用）
// 跟介面用同一套 core.mjs，所以檢查、寫入規則完全一樣。說明：node tools/studio/cli.mjs help
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import * as core from "./core.mjs";

const HELP = `新歌工作站命令列：node tools/studio/cli.mjs <指令> [參數]

  共通參數：--dry-run 只顯示會改什麼、不寫入；--json 輸出 JSON（給程式／Claude 讀）

查看
  list [--status ok|orig|sug|free|hold]     歌單（id、歌名、狀態、句數、BPM、副歌高潮、手燈）
  show <id>                                 一首歌的完整資料、歌詞統計、情報包、分析快取
  lyrics <id> [--from N] [--to M] [--live]  逐句列出（編號、時間、日文、中文、應援）

新增
  fetch <YouTube 網址> [--id <id>] [--ja 歌名] [--zh 中文] [--en 英文] [--ro 羅馬拼音] [--cover] [--no-audio]
                                            貼網址匯入新歌：讀影片資訊、官方日文／繁中字幕當歌詞初稿、音訊存到 tools/studio/work/<id>/
                                            日文歌名要給 --id（網址用的英文）；--dry-run 只下載資訊和字幕來看，不改歌單
  add --id <id> --yt <網址或ID> --ja <日文歌名> --len m:ss [--zh 中文] [--en 英文] [--ro 羅馬拼音] [--date YYYY-MM-DD] [--cover]
  add --id <id> --nico <niconico 網址或 sm ID> --ja <日文歌名> [--cover] …   只在 niconico 的歌（長度、日期、縮圖自動從 niconico 帶入）
                                            新增一首「整理中」的歌（songs.js＋空的歌詞）
  video <id> <YouTube網址或ID> [--len m:ss] [--date YYYY-MM-DD] [--keep-date]
                                            替既有的歌（例如預留曲目或先行音源）補上或替換官方 YouTube 影片

拍點與副歌高潮（音訊分析）
  analyze <id> [--apply] [--overwrite] [--bpm 195] [--climax 148.08] [--fresh]
                                            從 work/<id>/ 的音訊算 BPM、第一小節、段落、副歌高潮候選，和現有資料比較
                                            --apply 寫進 BEAT／CLIMAX（已經有值要加 --overwrite）；--bpm 選兩倍／一半速度的備選
  fetch-audio <id>                          已經在歌單裡的歌，補下載音訊
  bench [id …] [--download] [--fresh]       拿現有的 BEAT／CLIMAX 對答案，量分析準不準（結果存 tools/studio/work/bench.json）

自動對時與翻譯（M3）
  separate <id> [--fresh]                   分離人聲 → tools/studio/work/<id>/vocals.wav（Demucs）
  align <id> [--apply] [--model large-v3] [--language ja|es|en|…] [--rebuild-gaps]
                                            把目前的歌詞對到人聲上，列出每句的新時間和信心；--apply 寫回
                                            --rebuild-gaps 依對齊結果重新補（間奏）（尾奏）（貼的是沒時間的歌詞時用）
  translate <id> [--apply] [--all]          沒有中文的句子交給 agy 翻（--all 全部重翻）；--apply 寫進 tr，標記待確認

歌曲資料
  meta <id> [--status ok|orig|sug|free|hold] [--acts clap,wave|none] [--tips "重點1|重點2"] [--tips-en "…|…"] [--tips-ja "…|…"]
            [--pen 赤白|?赤白|none] [--climax 148.08|none] [--live-yt <ID|none>] [--live-concert "名稱"] [--beat 195,0.124,1|none]
                                            手燈色開頭加 ? ＝ 預測（網站不顯示）

歌詞
  line <id> <N> [--time 12.3|+0.05|-0.1] [--jp …] [--tr …] [--acts call,sing|none] [--sing 字1,字2|none] [--call …] [--offbeat] [--how …] [--duration 秒|none] [--live]
                                            改第 N 句（從 1 開始）；--offbeat 設反拍拍手（acts 含 clap＋call「反拍」）
  lines <id> --file edits.json [--live]     一次改很多句；edits.json＝[{"n":3,"tr":"…","acts":["clap"],"offbeat":true}, …]（--file - 從標準輸入讀）
  shift <id> --by 0.3 [--from N] [--to M] [--live]
                                            整段平移時間
  lyrics-import <id> --file 歌詞.json|.tsv|.lrc [--keep-acts] [--live] [--align] [--language ja|es|en|…]
                                            整首換掉；.tsv 每行「時間<Tab>日文<Tab>中文」，.json 是 [{time,jp,tr,…}]
                                            沒有時間也可以：每行「日文<Tab>中文」，加 --align 匯入後馬上自動對時（--live 不支援 --align）
  fix-overlaps <id> [--live] [--apply]      檢查並修剪與下一句重疊的 duration；加上 --apply 寫回

檢查與發布
  check                                     資料檢查＋卡拉OK測試＋工作站提醒
  status                                    git：目前分支、歌曲資料有哪些變更
  sync                                      從 GitHub 拉最新（只能在 main）
  publish -m "commit 訊息" [--changelog "更新日誌"]
                                            檢查 → 只 commit 歌曲資料 → 推上 main；--changelog 順便寫進 CHANGELOG.md（同一天併進當天那一版）
  changelog "內容"                          只寫更新日誌（同一天併進當天那一版，不然第三碼 +1）

應援建議（M5）
  suggest <id> [--apply]                    從歌詞找可能有應援的句子（附現有歌曲裡的命中率）；--apply 寫進去（請把歌曲維持「暫定建議」）

應援動作：${core.ACTS.join(", ")}
手燈色：${core.PEN_KEYS.join("")}（青 水 白 赤 桃 紫 橙 黄 緑 彩）
`;

// ── 參數 ──
export const BOOL_FLAGS = new Set([
  "dryRun", "json", "help", "live", "cover", "noAudio", "apply",
  "overwrite", "fresh", "download", "rebuildGaps", "all", "keepActs",
  "align", "penGuess", "keepDate", "offbeat"
]);

export function parse(argv) {
  const pos = [], opt = {};
  for (let i = 0; i < argv.length; i++) {
    const a = argv[i];
    if (a === "-m") { opt.m = argv[++i]; continue; }
    if (a === "-h") { opt.help = true; continue; }
    if (!a.startsWith("--") || a === "--") { pos.push(a); continue; }
    const eq = a.indexOf("=");
    const rawKey = eq >= 0 ? a.slice(2, eq) : a.slice(2);
    const key = rawKey.replace(/-([a-z])/g, (_, c) => c.toUpperCase());
    if (eq >= 0) { opt[key] = a.slice(eq + 1); continue; }
    if (BOOL_FLAGS.has(key)) { opt[key] = true; continue; }
    const next = argv[i + 1];
    if (next === undefined || (next.startsWith("--") && !/^--?\d/.test(next))) opt[key] = true;
    else { opt[key] = next; i++; }
  }
  return { pos, opt };
}

function printHelp(cmd) {
  if (!cmd) { console.log(HELP); return; }
  const lines = HELP.split("\n");
  const idx = lines.findIndex(l => l.startsWith(`  ${cmd} `) || l === `  ${cmd}`);
  if (idx < 0) { console.log(HELP); return; }
  const block = [lines[0], lines[2], "", lines[idx]];
  for (let j = idx + 1; j < lines.length && /^\s{20,}/.test(lines[j]); j++) block.push(lines[j]);
  console.log(block.join("\n"));
}

// 讀檔（- ＝標準輸入）：去掉開頭的 BOM，UTF-16 的檔案（PowerShell 的 > 存出來是這樣）也讀得懂；不然 JSON.parse 會讀不懂
const readInput = f => core.decodeText(fs.readFileSync(f === "-" ? 0 : f));
const need = (v, msg) => { if (v == null || v === true) throw new Error(msg); return v; };
const num = (v, name) => { const n = Number(v); if (!Number.isFinite(n)) throw new Error(`${name} 要是數字（收到 ${v}）`); return n; };

// ── 輸出 ──
function out(opt, data, text) {
  if (opt.json) console.log(JSON.stringify(data, null, 2));
  else console.log(text);
}

function report(opt, r) {
  const data = { ok: true, dryRun: !!opt.dryRun, changes: r.changes, warnings: r.warnings || [], written: r.written || [] };
  const lines = [];
  if (!r.changes.length) lines.push("沒有變更。");
  else lines.push(...r.changes.map(c => `• ${c}`));
  (r.warnings || []).forEach(w => lines.push(`提醒：${w}`));
  if (r.changes.length) lines.push(opt.dryRun ? "（--dry-run：沒有寫入）" : `已寫入：${r.written.join("、")}。記得 check，再 publish 或 commit。`);
  out(opt, data, lines.join("\n"));
}

const STATUS = { "": "正式", orig: "參考原曲", sug: "暫定", free: "自由", hold: "整理中" };
const pad = (s, n) => { s = String(s); const w = [...s].reduce((a, c) => a + (/[ᄀ-￿]/.test(c) ? 2 : 1), 0); return s + " ".repeat(Math.max(0, n - w)); };

async function main() {
  const { pos, opt } = parse(process.argv.slice(2));
  const [cmd, id, arg2] = pos;
  const write = r => report(opt, core.commit(r, { dryRun: !!opt.dryRun }));

  if (cmd === "help") { printHelp(id); return; }
  if (opt.help || cmd === undefined) { printHelp(cmd); return; }

  switch (cmd) {

    case "list": {
      const rows = core.list(undefined, { status: opt.status === true ? undefined : opt.status });
      return out(opt, rows, rows.map(r => `${pad(r.id, 14)}${pad(STATUS[r.status], 8)}${pad(r.lines + " 句", 8)}${pad(r.bpm ? r.bpm + " BPM" : "—", 11)}${pad(r.pen || "—", 6)}${r.ja}${r.cover ? "（翻唱）" : ""}`).join("\n") + `\n共 ${rows.length} 首`);
    }

    case "show": {
      const s = core.show(need(id, "要給 id，例如 show shinka"));
      return out(opt, s, [
        `〈${s.ja}〉${s.id}　${s.statusName}${s.cover ? "・翻唱" : ""}`,
        `MV ${s.yt}　長度 ${s.len}　發布 ${s.date}`,
        `應援動作：${s.acts.join(", ") || "—"}`,
        `應援重點：${s.tips.map(t => t.zh).join("／") || "—"}`,
        `手燈：${s.pen || "—"}${s.penGuess ? "（預測，不顯示）" : ""}　副歌高潮：${s.climax ?? "—"}　BEAT：${s.beat ? s.beat.join(", ") : "—"}`,
        `LIVE 映像：${s.liveVideo ? `${s.liveVideo.concert}（${s.liveVideo.yt}）` : "—"}`,
        `歌詞：${s.lyrics.lines} 句，沒翻譯 ${s.lyrics.noTranslation} 句，有逐句應援 ${s.lyrics.withActs} 句${s.live ? `；現場版 ${s.live.lines} 句` : ""}`,
        `情報包：${s.research || "—"}　分析快取：${s.analysis.join(", ") || "—"}`
      ].join("\n"));
    }

    case "lyrics": {
      const rows = core.lyrics(need(id, "要給 id"), { live: !!opt.live, from: opt.from ? num(opt.from, "--from") : 1, to: opt.to ? num(opt.to, "--to") : undefined });
      return out(opt, rows, rows.map(l => {
        const extra = [l.acts?.length ? `[${l.acts.join(",")}]` : "", l.sing ? `唱:${l.sing.join(",")}` : "", l.call ? `喊:${l.call}` : ""].filter(Boolean).join(" ");
        return `${String(l.n).padStart(3)}  ${core.fmtTime(l.time)}  ${l.jp}${l.tr ? `　｜${l.tr}` : ""}${extra ? `　${extra}` : ""}`;
      }).join("\n"));
    }

    case "fetch": {
      const url = need(id, "要給 YouTube 網址，例如 fetch https://youtu.be/xxxxxxxxxxx --id shinka");
      const onLog = opt.json ? () => {} : m => process.stderr.write(`  ${m}`);
      const r = await core.fetchSong(url, { id: opt.id === true ? undefined : opt.id, ja: opt.ja, zh: opt.zh, en: opt.en, ro: opt.ro, cover: opt.cover ? true : undefined, noAudio: !!opt.noAudio }, { dryRun: !!opt.dryRun, onLog });
      const res = core.commit(r, { dryRun: !!opt.dryRun });
      if (opt.json) return out(opt, { ok: true, dryRun: !!opt.dryRun, ...r.summary, changes: r.changes, warnings: r.warnings, written: res.written }, "");
      report(opt, res);
      console.log(`\n下一步：node tools/studio/cli.mjs lyrics ${r.summary.id}　看歌詞初稿；在工作台打開 ?song=${r.summary.id} 對時`);
      return;
    }

    case "fetch-audio": {
      const f = await core.fetchAudio(need(id, "要給 id"), { onLog: m => process.stderr.write(`  ${m}`) });
      return out(opt, { ok: true, file: f }, `音訊：${f}`);
    }

    case "analyze": {
      need(id, "要給 id，例如 analyze shinka");
      const r = await core.analyze(id, {
        apply: !!opt.apply, dryRun: !!opt.dryRun, overwrite: !!opt.overwrite, fresh: !!opt.fresh,
        bpm: opt.bpm === true ? undefined : opt.bpm, climax: opt.climax === true ? undefined : opt.climax,
        onLog: opt.json ? undefined : m => process.stderr.write(`  ${m}`)
      });
      const res = core.commit(r, { dryRun: !!opt.dryRun });
      if (opt.json) { const { files, ...rest } = r; return out(opt, { ok: true, ...rest, written: res.written }, ""); }
      const b = r.beat, cur = r.current;
      console.log([
        `〈${r.ja}〉`,
        `BPM ${b.bpm}${b.alternatives.length ? `（備選：${b.alternatives.map(x => `${x.bpm}`).join("、")}）` : ""}　第一小節 ${b.firstBar} 秒　第一拍${b.barKnown ? "確定" : "不確定"}`,
        `　拍點穩定度：${Math.round(b.inliers * 100)}% 落在格子上，平均差 ${b.rmsMs} 毫秒${b.reliable ? "" : "（不穩）"}`,
        `副歌高潮候選：${r.climaxCandidates.slice(0, 3).map(c => `${core.fmtTime(c.t)}（${c.from}）`).join("、") || "—"}`,
        `段落：${r.sections.map(s => `${s.label}${s.chorus ? "★" : ""} ${core.fmtTime(s.start)}`).join("　")}`,
        "",
        `建議　BEAT ${JSON.stringify(r.suggest.beat)}　CLIMAX ${r.suggest.climax ?? "—"}`,
        `現在　BEAT ${cur.beat ? JSON.stringify(cur.beat) : "—"}　CLIMAX ${cur.climax ?? "—"}`
      ].join("\n"));
      if (opt.apply) report(opt, res);
      else r.warnings.forEach(w => console.log(`提醒：${w}`));
      if (!opt.apply) console.log(`\n要寫進去：analyze ${id} --apply${cur.beat || cur.climax != null ? " --overwrite" : ""}`);
      return;
    }

    case "bench": {
      const ids = pos.slice(1);
      const r = await core.bench(ids, { download: !!opt.download, fresh: !!opt.fresh, onLog: opt.json ? () => {} : m => process.stderr.write(`  ${m}`) });
      if (opt.json) return out(opt, r, "");
      const s = r.summary;
      console.log([
        `分析了 ${s.songs} 首（沒有音訊略過 ${s.skipped}、失敗 ${s.errors}）`,
        `BPM：對 ${s.bpm.ok}、差兩倍 ${s.bpm.octave}、錯 ${s.bpm.wrong}；正確答案在備選裡 ${s.bpm.inAlternatives}`,
        `拍點位置（BPM 對的歌）：${s.beatPhase.within50ms}/${s.beatPhase.of} 首差 50 毫秒內，中位數 ${s.beatPhase.medianMs} 毫秒`,
        `小節第一拍：${s.bar.ok}/${s.bar.of} 對`,
        `副歌高潮（差 1.5 秒內）：合併 ${s.climax.ok}/${s.climax.of}，前三個候選 ${s.climax.top3}/${s.climax.of}，只看歌詞 ${s.climax.lyricOnly}/${s.climax.of}`,
        "",
        ...r.rows.filter(x => x.error || (x.bpm && x.bpm !== "ok") || x.bar === "wrong" || x.climaxOk === false).map(x =>
          `  ${x.id.padEnd(14)}${x.error ? "失敗：" + x.error : `BPM ${x.got?.[0]}／${x.want?.[0] ?? "—"} ${x.bpm || ""}${x.bar === "wrong" ? "　第一拍錯" : ""}${x.climaxOk === false ? `　高潮 ${x.climax}／${x.climaxWant}` : ""}`}`),
        "",
        "完整結果：tools/studio/work/bench.json（貼給 Claude 看）"
      ].join("\n"));
      return;
    }

    case "changelog":
      return write(core.addChangelog(need(id, "要給內容，例如 changelog \"〈シンカ〉補上應援\"")));

    case "suggest": {
      const db = core.load();
      const e = db.lyrics.find(x => x.id === need(id, "要給 id"));
      if (!e) throw new Error(`沒有 ${id} 的歌詞`);
      const sug = core.suggestLines(e.lyrics);
      const ss = core.suggestSong(db.songs.SONGS.find(s => s.id === id) || {});
      if (opt.json) return out(opt, { ok: true, lines: sug, song: ss }, "");
      console.log(sug.length ? sug.map(x => `${String(x.n).padStart(3)}  ${x.jp}\n     → ${x.acts.join(",")}（${x.why}）`).join("\n") : "沒有建議的句子（歌詞特徵不明顯；應援要等現場資料）");
      if (ss) console.log(`\n歌曲：應援重點建議寫「${ss.tips[0]}」（${ss.why}）`);
      if (!opt.apply || !sug.length) return;
      return write(core.editLines(id, sug.map(x => ({ n: x.n, acts: x.acts })), {}, db));
    }

    case "add": {
      // --nico：只在 niconico 的歌。縮圖網址一定從 niconico 查；歌名、長度、日期沒給就用查到的
      let nicoThumb, len = opt.len, date = opt.date;
      if (opt.nico) {
        const info = await core.niconicoInfo(opt.nico);
        nicoThumb = info.thumb; len = len || info.len; date = date || info.date;
      }
      return write(core.addSong({ id: opt.id, yt: opt.yt, nico: opt.nico, nicoThumb, ja: opt.ja, zh: opt.zh, en: opt.en, ro: opt.ro, len, date, cover: !!opt.cover }));
    }

    case "video": {
      const onLog = opt.json ? () => {} : m => process.stderr.write(`  ${m}`);
      const r = await core.updateVideo(need(id, "要給 id，例如 video lagata https://youtu.be/twOUCvWppnY"), need(arg2, "要給 YouTube 網址或 11 碼 ID"), {
        len: opt.len, date: opt.date, keepDate: !!opt.keepDate, onLog
      });
      return write(r);
    }

    case "meta": {
      need(id, "要給 id");
      const o = {};
      for (const k of ["status", "acts", "tips", "tipsEn", "tipsJa", "pen", "climax", "liveYt", "liveConcert", "beat"]) if (opt[k] != null && opt[k] !== true) o[k] = opt[k];
      if (opt.penGuess) o.penGuess = true;
      if (!Object.keys(o).length) throw new Error("沒有要改的東西（看 help 的 meta）");
      return write(core.setMeta(id, o));
    }

    case "line": {
      need(id, "要給 id"); const n = num(need(arg2, "要給句子編號，例如 line shinka 12 --tr …"), "句子編號");
      const ed = { n };
      for (const k of ["time", "jp", "tr", "acts", "sing", "call", "how", "duration"]) if (opt[k] != null && opt[k] !== true) ed[k] = opt[k];
      if (opt.offbeat) ed.offbeat = true;
      return write(core.editLines(id, [ed], { live: !!opt.live }));
    }

    case "lines": {
      const edits = JSON.parse(readInput(need(opt.file, "要給 --file edits.json（或 --file - 從標準輸入）")));
      return write(core.editLines(need(id, "要給 id"), edits, { live: !!opt.live }));
    }

    case "shift":
      return write(core.shiftLines(need(id, "要給 id"), {
        by: num(need(opt.by, "要給 --by 秒數"), "--by"), from: opt.from ? num(opt.from, "--from") : 1, to: opt.to ? num(opt.to, "--to") : undefined, live: !!opt.live
      }));

    case "lyrics-import": {
      if (opt.live && opt.align) throw new Error("--live 和 --align 不能一起用（現場版目前不支援自動對時，請只匯入歌詞）");
      need(id, "要給 id");
      const f = need(opt.file, "要給 --file");
      const text = readInput(f);
      const looksJson = /^\s*(\{|\[\s*[{\]])/.test(text);   // LRC 也是 [ 開頭（[00:12.34]、[ti:…]），要看 [ 後面是不是 {
      const input = /\.json$/i.test(f) || looksJson ? JSON.parse(text) : text;
      const liveMeta = opt.live && opt.liveYt
        ? { yt: opt.liveYt, concert: opt.liveConcert, duration: opt.duration != null && opt.duration !== true ? num(opt.duration, "--duration") : undefined }
        : null;
      const r = core.importLyrics(id, input, { live: !!opt.live, liveMeta, keepActs: !!opt.keepActs });
      if (!opt.align) return write(r);
      if (opt.dryRun) return write(r);
      core.commit(r);
      if (!core.audioFile(id)) await core.fetchAudio(id, { onLog: m => process.stderr.write(`  ${m}`) });
      const a = await core.align(id, { apply: true, dryRun: !!opt.dryRun, language: opt.language === true ? undefined : opt.language, rebuildGaps: !!r.untimed, onLog: m => process.stderr.write(`  ${m}`) });
      return write({ files: a.files, changes: [...r.changes, ...a.changes], warnings: a.warnings });
    }

    case "fix-overlaps": {
      need(id, "要給 id，例如 fix-overlaps usseewa --live");
      const gap = opt.gap != null && opt.gap !== true ? num(opt.gap, "--gap") : 0.02;
      const r = core.fixOverlaps(id, { live: !!opt.live, gap });
      if (opt.apply) return write(r);
      const data = { ok: true, applied: false, dryRun: !!opt.dryRun, fixedCount: r.fixedCount, changes: r.changes, warnings: r.warnings, written: [] };
      return out(opt, data, r.fixedCount
        ? `找到 ${r.fixedCount} 處重疊 duration（加上 --apply 寫回）`
        : "沒有發現重疊的 duration。");
    }

    case "separate": {
      const f = await core.separateVocals(need(id, "要給 id"), { fresh: !!opt.fresh, onLog: m => process.stderr.write(`  ${m}`) });
      return out(opt, { ok: true, file: f }, `人聲：${f}`);
    }

    case "align": {
      need(id, "要給 id，例如 align shinka");
      const r = await core.align(id, { apply: !!opt.apply, dryRun: !!opt.dryRun, model: opt.model === true ? undefined : opt.model, language: opt.language === true ? undefined : opt.language, fresh: !!opt.fresh, rebuildGaps: !!opt.rebuildGaps, onLog: opt.json ? undefined : m => process.stderr.write(`  ${m}`) });
      const res = core.commit(r, { dryRun: !!opt.dryRun });
      if (opt.json) { const { files, ...rest } = r; return out(opt, { ok: true, ...rest, written: res.written }, ""); }
      const NAME = { high: "高", mid: "中", low: "低", none: "—" };
      console.log(r.rows.map(x => `${String(x.n).padStart(3)}  ${core.fmtTime(x.old)} → ${x.start == null ? "  沒對上 " : core.fmtTime(x.start)}  ${x.delta == null ? "      " : (x.delta >= 0 ? "+" : "") + x.delta.toFixed(2).padStart(5)}  信心 ${NAME[x.level]}  ${x.jp}`).join("\n"));
      const s = r.summary;
      console.log(`\n${r.model}（${r.device}，${r.seconds} 秒）：${s.of} 句，信心高 ${s.high}、中 ${s.mid}、低 ${s.low}、沒對上 ${s.none}`);
      if (opt.apply) report(opt, res); else { r.warnings.forEach(w => console.log(`提醒：${w}`)); console.log(`\n要寫回：align ${id} --apply`); }
      return;
    }

    case "translate": {
      need(id, "要給 id");
      const r = await core.translate(id, { apply: !!opt.apply, dryRun: !!opt.dryRun, all: !!opt.all, onLog: opt.json ? undefined : m => process.stderr.write(`  ${m}`) });
      const res = core.commit(r, { dryRun: !!opt.dryRun });
      if (opt.json) { const { files, ...rest } = r; return out(opt, { ok: true, ...rest, written: res.written }, ""); }
      if (r.rows.length) console.log(r.rows.map(x => `${String(x.n).padStart(3)}  ${x.jp}\n     → ${x.tr}${x.old ? `（原本：${x.old}）` : ""}`).join("\n"));
      if (opt.apply) report(opt, res); else { r.warnings.forEach(w => console.log(`提醒：${w}`)); if (r.rows.length) console.log(`\n要寫進去：translate ${id} --apply`); }
      return;
    }

    case "check": {
      const r = await core.check();
      out(opt, r, [...r.steps.map(s => `${s.ok ? "✓" : "✗"} ${s.name}${s.ok ? "" : "\n" + s.out}`), ...r.notes.map(n => `提醒：${n}`)].join("\n"));
      if (!r.ok) process.exitCode = 1;
      return;
    }

    case "status": {
      const r = await core.gitStatus();
      return out(opt, r, `分支：${r.branch}（發布用 ${r.publishBranch}）\n${r.changed.length ? r.changed.map(c => `  ${c.status.padEnd(2)} ${c.file}`).join("\n") : "  歌曲資料沒有變更"}${r.ahead ? `\n還有 ${r.ahead} 個 commit 沒推上去` : ""}`);
    }

    case "sync": {
      const r = await core.sync();
      out(opt, r, r.ok ? `已同步\n${r.out}` : `${r.error}\n${r.out || ""}`);
      if (!r.ok) process.exitCode = 1;
      return;
    }

    case "publish": {
      const r = await core.publish(need(opt.m, "要給 -m \"commit 訊息\""), { changelog: opt.changelog === true ? undefined : opt.changelog });
      out(opt, r, [...(r.log || []).map(s => `${s.ok ? "✓" : "✗"} ${s.name}${s.ok ? "" : "\n" + (s.out || "").split("\n").slice(-12).join("\n")}`), r.ok ? `已推上：${r.head}` : r.error].join("\n"));
      if (!r.ok) process.exitCode = 1;
      return;
    }

    default:
      throw new Error(`不認得的指令「${cmd}」，用 help 看全部指令`);
  }
}

const isMain = Boolean(process.argv[1] && path.resolve(process.argv[1]) === fileURLToPath(import.meta.url));
if (isMain) {
  main().catch(e => {
    const opt = parse(process.argv.slice(2)).opt;
    if (opt.json) console.log(JSON.stringify({ ok: false, error: e.message }, null, 2));
    else console.error(`✗ ${e.message}`);
    process.exitCode = 1;
  });
}
