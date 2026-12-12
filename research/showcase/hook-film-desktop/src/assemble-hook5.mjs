// 合成：幀序列＋配樂＋SFX。音效依「實測起音點」對到畫面時間、依「實測峰值」拉到目標音量，配樂被音效側鏈壓低
import fs from "node:fs"; import { execFileSync, spawnSync } from "node:child_process";
const LIB = "/Users/kuti/Documents/剪輯素材/", DUR = 38;
const withMusic = process.argv[2] !== "nobgm";
const out = withMusic ? "out/ado-guide-hook5.mp4" : "out/ado-guide-hook5-nobgm.mp4";
fs.mkdirSync("out", { recursive: true });
// 檔案 → [對齊點（秒，命中或最響處）, 檔案峰值 dBFS]（2026-12-12 實測）
const F = {
  boomD: ["登場重擊 BOOM/BOOM_dramatic-boom_03.mp3", .30, .2],
  boomC: ["登場重擊 BOOM/BOOM_cinematic-boom_01.mp3", .50, 1.4],
  whoosh: ["推移轉場 WOOSH/WOOSH_fast-whoosh_02.mp3", .55, -13.6],
  swing: ["推移轉場 WOOSH/WOOSH_swing1_03.mp3", .10, -3.9],
  trans: ["推移轉場 WOOSH/WOOSH_transition-base_04.mp3", .74, -8.9],
  metal: ["推移轉場 WOOSH/WOOSH_ambient-metal-whoosh-2_01.mp3", .25, -13.3],
  pop1: ["彈出提示 POP/POP_pop_01.mp3", .19, -.8],
  pop2: ["彈出提示 POP/POP_pop_02.mp3", .06, -6.1],
  bubble: ["彈出提示 POP/POP_bubble-pop_07.mp3", .13, -3.3],
  fairy: ["彈出提示 POP/POPUP_fairy-dust_03.mp3", .24, -24],
  idea: ["靈光提示 IDEA/IDEA_魔王魂-効果音-システム23_01.mp3", .03, -6.4],
  hit: ["打擊衝擊 HIT/HIT_打撃7_09.mp3", .03, -11.4],
  wrong: ["正確錯誤 QUIZ/QUIZ_クイズ不正解1_02.mp3", .0, -22.3],
  right: ["正確錯誤 QUIZ/QUIZ_クイズ正解2_03.mp3", .08, -15.9],
  clap: ["@clap-you.wav", .0, -1.0],
  heyC: ["@hey-crowd.wav", .05, -1.0],
  heyY: ["@hey-you.wav", .04, -1.0],
};
const EV = [ // [音效, 畫面時間, 目標峰值 dBFS, 長度上限]
  ["heyC", 1.0, -3], ["heyC", 1.5, -3], ["heyC", 2.5, -5], ["heyC", 3.0, -6],
  ["boomD", 2.50, -8],
  ["whoosh", 3.95, -12],
  ["pop1", 4.45, -12],
  ["swing", 6.00, -17],
  ["clap", 6.67, -5], ["clap", 7.17, -5], ["clap", 7.67, -5],
  ["wrong", 6.74, -19, 0.28],
  ["swing", 8.05, -14],
  ["pop2", 9.55, -15], ["pop2", 9.62, -15], ["pop2", 9.69, -15],
  ["idea", 10.0, -12],
  ["whoosh", 10.5, -11],
  ...[11.5, 12.5, 13.5, 14.5].flatMap(x => [["swing", x, -14], ["pop2", x + .02, -17]]),
  ["trans", 15.85, -14],
  ["pop1", 15.58, -13], ["pop1", 15.78, -15],
  ["hit", 16.0, -11], ["right", 16.0, -16],
  ["swing", 17.0, -15],
  ["bubble", 17.5, -12],
  ["swing", 21.0, -15],
  ["pop1", 22.6, -16],
  ["metal", 25.0, -14],
  ["bubble", 28.25, -14],
  ["whoosh", 30.05, -12],
  ...[30, 31, 32, 33].flatMap(x => [["hit", x, -9], ["pop1", x, -15]]),
  ["boomC", 34.5, -8],
  ["heyC", 34.5, -3], ["heyY", 34.5, -4], ["heyC", 35.0, -3], ["heyY", 35.0, -4],
  ["fairy", 35.8, -16, 2.0],
];
const args = ["-y", "-loglevel", "error"], fc = [];
if (withMusic) { args.push("-i", "music-hook4.wav"); fc.push(`[0:a]atrim=0:${DUR},afade=t=out:st=${DUR - 0.3}:d=0.3,aresample=48000,volume=-1dB[am]`); }
else { args.push("-f", "lavfi", "-t", String(DUR), "-i", "anullsrc=r=48000:cl=stereo"); fc.push(`[0:a]anull[am]`); }
const sl = [];
EV.forEach(([key, t, target, max], k) => {
  const [p, align, peak] = F[key]; const file = p.startsWith("@") ? p.slice(1) : LIB + p;
  args.push("-i", file);
  const start = Math.max(0, t - align), ms = Math.round(start * 1000), skip = Math.max(0, align - t);
  fc.push(`[${k + 1}:a]aresample=48000,aformat=channel_layouts=stereo${skip ? `,atrim=start=${skip}` : ""}${max ? `,atrim=0:${max},afade=t=out:st=${max - 0.15}:d=0.15` : ""},volume=${(target - peak).toFixed(1)}dB,adelay=${ms}|${ms}[s${k}]`);
  sl.push(`[s${k}]`);
});
fc.push(`${sl.join("")}amix=inputs=${sl.length}:normalize=0,apad=whole_dur=${DUR},atrim=0:${DUR},asplit=2[sfx][sc]`);
if (withMusic) fc.push(`[am][sc]sidechaincompress=threshold=0.04:ratio=3:attack=6:release=220:knee=4[amd]`);
else fc.push(`[sc]anullsink;[am]anull[amd]`);
fc.push(`[amd][sfx]amix=inputs=2:normalize=0:duration=first,atrim=0:${DUR},alimiter=limit=0.89:attack=2:release=60:level=0[amix]`);
fs.writeFileSync("afilter5.txt", fc.join(";\n"));
execFileSync("ffmpeg", [...args, "-/filter_complex", "afilter5.txt", "-map", "[amix]", "-t", String(DUR), "out/_mix5.wav"]);
let post = "volume=-2dB,alimiter=limit=0.75:attack=1:release=50:level=0,aresample=48000";
if (withMusic) {
  const r1 = spawnSync("ffmpeg", ["-hide_banner", "-i", "out/_mix5.wav", "-af", "loudnorm=I=-15:TP=-1.5:LRA=11:print_format=json", "-f", "null", "-"], { encoding: "utf8" });
  const js = r1.stderr.slice(r1.stderr.lastIndexOf("{")); const J = JSON.parse(js.slice(0, js.indexOf("}") + 1));
  console.log("pass1", J.input_i, "LUFS", J.input_tp, "dBTP");
  post = `loudnorm=I=-15:TP=-1.5:LRA=11:measured_I=${J.input_i}:measured_TP=${J.input_tp}:measured_LRA=${J.input_lra}:measured_thresh=${J.input_thresh}:offset=${J.target_offset}:linear=true,aresample=48000`;
}
execFileSync("ffmpeg", ["-y", "-loglevel", "error", "-i", "out/_mix5.wav", "-af", post, "out/_mix5n.wav"]);
execFileSync("ffmpeg", ["-y", "-loglevel", "error", "-framerate", "60", "-i", "h5frames/%05d.jpg", "-i", "out/_mix5n.wav", "-map", "0:v", "-map", "1:a", "-t", String(DUR),
  "-c:v", "libx264", "-preset", "slow", "-crf", "15", "-profile:v", "high", "-pix_fmt", "yuv420p", "-r", "60", "-g", "120", "-movflags", "+faststart",
  "-c:a", "aac", "-b:a", "256k", "-ar", "48000", out], { stdio: "inherit" });
const r2 = spawnSync("ffmpeg", ["-hide_banner", "-i", out, "-af", "ebur128=peak=true", "-f", "null", "-"], { encoding: "utf8" });
const tail = r2.stderr.slice(r2.stderr.lastIndexOf("Summary"));
console.log(out, (tail.match(/I:\s+(-?[\d.]+) LUFS/) || [])[1], "LUFS; true peak", (tail.match(/Peak:\s+(-?[\d.]+) dBFS/) || [])[1], "dBFS");
