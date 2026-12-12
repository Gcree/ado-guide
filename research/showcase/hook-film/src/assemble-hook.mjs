// 合成 motion graphic：幀序列＋配樂＋SFX → loudnorm −15 LUFS
import fs from "node:fs"; import { execFileSync, spawnSync } from "node:child_process";
const LIB = "/Users/kuti/Documents/剪輯素材/", DUR = 32;
const withMusic = process.argv[2] !== "nobgm";
const out = withMusic ? "out/ado-guide-hook.mp4" : "out/ado-guide-hook-nobgm.mp4";
fs.mkdirSync("out", { recursive: true });
const SFX = [ // [檔案, 開始秒, dB, 長度上限]
  ["登場重擊 BOOM/BOOM_dramatic-boom_03.mp3", 2.28, -2],
  ["推移轉場 WOOSH/WOOSH_fast-whoosh_02.mp3", 3.55, 0],
  ["彈出提示 POP/POP_pop_01.mp3", 4.30, -3],
  ["推移轉場 WOOSH/WOOSH_swing1_03.mp3", 5.85, -5],
  ...[0, 1, 2].map(i => ["決定敲擊 DECISION/DECISION_拍子木1_01.mp3", 6.64 + i * 0.5, -3]),
  ["推移轉場 WOOSH/WOOSH_swing1_03.mp3", 7.92, -3],
  ...[0, 1, 2].map(i => ["彈出提示 POP/POP_pop_02.mp3", 9.55 + i * 0.07, -5]),
  ["靈光提示 IDEA/IDEA_魔王魂-効果音-システム23_01.mp3", 10.0, -4],
  ["推移轉場 WOOSH/WOOSH_transition-base_04.mp3", 11.05, -1],
  ["彈出提示 POP/POP_bubble-pop_07.mp3", 11.82, -3],
  ["推移轉場 WOOSH/WOOSH_swing1_03.mp3", 15.38, -4],
  ["彈出提示 POP/POP_pop_01.mp3", 17.12, -6],
  ["推移轉場 WOOSH/WOOSH_ambient-metal-whoosh-2_01.mp3", 19.30, -4],
  ["彈出提示 POP/POP_bubble-pop_07.mp3", 22.92, -5],
  ["推移轉場 WOOSH/WOOSH_fast-whoosh_02.mp3", 24.25, -1],
  ...[0, 1, 2, 3].map(i => ["決定敲擊 DECISION/DECISION_拍子木1_01.mp3", 24.47 + i, 0]),
  ...[0, 1, 2, 3].map(i => ["彈出提示 POP/POP_pop_01.mp3", 24.37 + i, -4]),
  ["登場重擊 BOOM/BOOM_cinematic-boom_01.mp3", 28.70, -3],
  ["彈出提示 POP/POPUP_fairy-dust_03.mp3", 29.95, -6, 2.0],
];
const aArgs = ["-y", "-loglevel", "error"], af = [], aIn = []; let an = 0;
if (withMusic) { aArgs.push("-i", "music-hook.wav"); af.push(`[0:a]atrim=0:${DUR},afade=t=out:st=${DUR - 0.5}:d=0.5,aresample=48000,volume=-1dB[am]`); }
else { aArgs.push("-f", "lavfi", "-t", String(DUR), "-i", "anullsrc=r=48000:cl=stereo"); af.push(`[0:a]anull[am]`); }
aIn.push("[am]"); an++;
SFX.forEach(([p, t, db, max], k) => {
  aArgs.push("-i", LIB + p); const ms = Math.round(t * 1000);
  af.push(`[${an}:a]aresample=48000,aformat=channel_layouts=stereo${max ? `,atrim=0:${max},afade=t=out:st=${max - 0.15}:d=0.15` : ""},volume=${db - 4}dB,adelay=${ms}|${ms}[s${k}]`);
  aIn.push(`[s${k}]`); an++;
});
af.push(`${aIn.join("")}amix=inputs=${aIn.length}:normalize=0:duration=first,atrim=0:${DUR},alimiter=limit=0.89:attack=2:release=60[amix]`);
fs.writeFileSync("afilter.txt", af.join(";\n"));
execFileSync("ffmpeg", [...aArgs, "-/filter_complex", "afilter.txt", "-map", "[amix]", "-t", String(DUR), "out/_mix.wav"]);
let post = "volume=-0.3dB,alimiter=limit=0.85:attack=1:release=50,aresample=48000";
if (withMusic) {
  const r1 = spawnSync("ffmpeg", ["-hide_banner", "-i", "out/_mix.wav", "-af", "loudnorm=I=-15:TP=-1.0:LRA=11:print_format=json", "-f", "null", "-"], { encoding: "utf8" });
  const js = r1.stderr.slice(r1.stderr.lastIndexOf("{")); const J = JSON.parse(js.slice(0, js.indexOf("}") + 1));
  console.log("pass1", J.input_i, "LUFS", J.input_tp, "dBTP");
  post = `loudnorm=I=-15:TP=-1.0:LRA=11:measured_I=${J.input_i}:measured_TP=${J.input_tp}:measured_LRA=${J.input_lra}:measured_thresh=${J.input_thresh}:offset=${J.target_offset}:linear=true,aresample=48000`;
}
execFileSync("ffmpeg", ["-y", "-loglevel", "error", "-i", "out/_mix.wav", "-af", post, "out/_mixn.wav"]);
execFileSync("ffmpeg", ["-y", "-loglevel", "error", "-framerate", "60", "-i", "hframes/%05d.jpg", "-i", "out/_mixn.wav", "-map", "0:v", "-map", "1:a", "-t", String(DUR),
  "-c:v", "libx264", "-preset", "slow", "-crf", "15", "-profile:v", "high", "-pix_fmt", "yuv420p", "-r", "60", "-g", "120", "-movflags", "+faststart",
  "-c:a", "aac", "-b:a", "256k", "-ar", "48000", out], { stdio: "inherit" });
const r2 = spawnSync("ffmpeg", ["-hide_banner", "-i", out, "-af", "ebur128=peak=true", "-f", "null", "-"], { encoding: "utf8" });
const tail = r2.stderr.slice(r2.stderr.lastIndexOf("Summary"));
console.log(out, (tail.match(/I:\s+(-?[\d.]+) LUFS/) || [])[1], "LUFS; true peak", (tail.match(/Peak:\s+(-?[\d.]+) dBFS/) || [])[1], "dBFS");
