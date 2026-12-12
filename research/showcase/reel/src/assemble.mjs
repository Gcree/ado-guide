// 合成：EDL 剪接 → 疊字 → 配樂＋SFX → loudnorm −15 LUFS（兩段式）
import fs from "node:fs"; import { execFileSync, spawnSync } from "node:child_process";
const LIB = "/Users/kuti/Documents/剪輯素材/";
const DUR = 24.375, edl = JSON.parse(fs.readFileSync("edl.json"));
const withMusic = process.argv[2] !== "nobgm";
const out = process.argv[3] || (withMusic ? "out/showreel.mp4" : "out/showreel-nobgm.mp4");
fs.mkdirSync("out", { recursive: true });
const SFX = [ // [檔案, 開始秒, dB, 長度上限]
  ["登場重擊 BOOM/BOOM_transition-explosion_02.mp3", 0.24, 0],
  ["推移轉場 WOOSH/WOOSH_swing1_03.mp3", 2.70, -3],
  ["物品操作 FOLEY/FOLEY_Keyboard-Typing-1-Producer_03.mp3", 3.17, 6, 1.2],
  ["開場上揚 RISER/RISER_Subdrop_07.mp3", 4.59, -5],
  ["物品操作 FOLEY/FOLEY_Enter-Click_01.mp3", 4.63, 6],
  ["推移轉場 WOOSH/WOOSH_ambient-metal-whoosh-2_01.mp3", 4.77, -2],
  ["彈出提示 POP/POP_bubble-pop_07.mp3", 5.05, -4],
  ["推移轉場 WOOSH/WOOSH_transition-base_04.mp3", 5.83, 0],
  ["推移轉場 WOOSH/WOOSH_whoosh-6316_06.mp3", 9.73, 0],
  ["推移轉場 WOOSH/WOOSH_swing1_03.mp3", 12.55, -3],
  ["推移轉場 WOOSH/WOOSH_fast-whoosh_02.mp3", 14.44, 3],
  ["決定敲擊 DECISION/DECISION_拍子木1_01.mp3", 17.87, 0],
  ["推移轉場 WOOSH/WOOSH_シーン切り替え1-換場景可用_10.mp3", 20.12, 0],
  ["反轉倒帶 REVERSE/REVERSE_time-rev2_04.mp3", 22.06, 0],
];
// ── 聲音（第一段：混音→量響度）
const aArgs = ["-y", "-loglevel", "error"], af = [], aIn = []; let an = 0;
if (!withMusic) { aArgs.push("-f", "lavfi", "-t", String(DUR), "-i", "anullsrc=r=48000:cl=stereo"); af.push(`[${an}:a]anull[am]`); aIn.push("[am]"); an++; }
if (withMusic) { aArgs.push("-i", "music.wav"); af.push(`[${an}:a]atrim=0:${DUR},afade=t=out:st=${DUR - 0.03}:d=0.03,aresample=48000,volume=-1dB[am]`); aIn.push("[am]"); an++; }
SFX.forEach(([p, t, db, max], k) => {
  aArgs.push("-i", LIB + p); const ms = Math.round(t * 1000);
  af.push(`[${an}:a]aresample=48000,aformat=channel_layouts=stereo${max ? `,atrim=0:${max},afade=t=out:st=${max - 0.12}:d=0.12` : ""},volume=${db - 4}dB,adelay=${ms}|${ms}[s${k}]`);
  aIn.push(`[s${k}]`); an++;
});
af.push(`${aIn.join("")}amix=inputs=${aIn.length}:normalize=0:duration=longest,apad,atrim=0:${DUR},alimiter=limit=0.89:attack=2:release=60[amix]`);
fs.writeFileSync("afilter.txt", af.join(";\n"));
execFileSync("ffmpeg", [...aArgs, "-/filter_complex", "afilter.txt", "-map", "[amix]", "-t", String(DUR), "out/_mix.wav"]);
// ── 影像
const args = ["-y", "-loglevel", "error"], f = [];
edl.forEach(s => { args.push("-ss", String(s.in), "-t", (s.end - s.start + 0.05).toFixed(4), "-i", `clips/${s.clip}.mp4`); });
edl.forEach((s, i) => f.push(`[${i}:v]trim=duration=${(s.end - s.start).toFixed(5)},setpts=PTS-STARTPTS,fps=60[v${i}]`));
f.push(edl.map((_, i) => `[v${i}]`).join("") + `concat=n=${edl.length}:v=1:a=0[vc]`);
let n = edl.length;
args.push("-framerate", "60", "-i", "ov/%05d.png"); const ovI = n++;
f.push(`[vc][${ovI}:v]overlay=0:0:eof_action=pass:format=auto,format=yuv420p[vout]`);
fs.writeFileSync("filter.txt", f.join(";\n"));
const r1 = spawnSync("ffmpeg", ["-hide_banner", "-i", "out/_mix.wav", "-af", "loudnorm=I=-15:TP=-1.0:LRA=11:print_format=json", "-f", "null", "-"], { encoding: "utf8" });
const js = r1.stderr.slice(r1.stderr.lastIndexOf("{")); const J = JSON.parse(js.slice(0, js.indexOf("}") + 1));
console.log("pass1", J.input_i, "LUFS", J.input_tp, "dBTP");
const ln = `loudnorm=I=-15:TP=-1.0:LRA=11:measured_I=${J.input_i}:measured_TP=${J.input_tp}:measured_LRA=${J.input_lra}:measured_thresh=${J.input_thresh}:offset=${J.target_offset}:linear=true,aresample=48000`;
execFileSync("ffmpeg", ["-y", "-loglevel", "error", "-i", "out/_mix.wav", "-af", withMusic ? ln : "volume=-0.3dB,alimiter=limit=0.85:attack=1:release=50,aresample=48000", "out/_mixn.wav"]);
// 第二段：影像＋正規化後的聲音
execFileSync("ffmpeg", [...args, "-i", "out/_mixn.wav", "-/filter_complex", "filter.txt", "-map", "[vout]", "-map", `${n}:a`, "-t", String(DUR),
  "-c:v", "libx264", "-preset", "slow", "-crf", "16", "-profile:v", "high", "-pix_fmt", "yuv420p", "-r", "60", "-g", "120", "-movflags", "+faststart",
  "-c:a", "aac", "-b:a", "256k", "-ar", "48000", out], { stdio: "inherit" });
const r2 = spawnSync("ffmpeg", ["-hide_banner", "-i", out, "-af", "ebur128=peak=true", "-f", "null", "-"], { encoding: "utf8" });
const tail = r2.stderr.slice(r2.stderr.lastIndexOf("Summary"));
console.log(out, (tail.match(/I:\s+(-?[\d.]+) LUFS/) || [])[1], "LUFS; true peak", (tail.match(/Peak:\s+(-?[\d.]+) dBFS/) || [])[1], "dBFS");
