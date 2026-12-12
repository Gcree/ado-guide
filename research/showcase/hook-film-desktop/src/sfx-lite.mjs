// 精簡音效軌（給 Edits 換配樂用）：只留 pop 和 BOOM 重擊，數字跳動時加滾動音，拿掉 Hey!、咻聲、拍手、答對答錯
// 用法：node sfx-lite.mjs → out/sfx-lite.wav（v6：44.06 秒、無配樂），再跟 hook6 的畫面合成
//       node sfx-lite.mjs v5 → 舊的 38 秒版（對 hook5 畫面）
// v6：畫面照配樂 Dance With Me（109 BPM）重排，三個疑問放慢。下面的時間都寫舊（hook5）畫面時間，
//     用 WARP（跟 hook6.html 同一張表）換算成成片時間
import fs from "node:fs"; import { execFileSync } from "node:child_process";
const V6 = process.argv[2] !== "v5";
const MB = 0.5507, WARP = [[0, 8, 0, 4], [8, 13, 4, 6], [13, 19, 6, 8], [19, 24, 8, 10], [24, 80, 10, 38]];
const toNew = t => { if (!V6) return t; const s = WARP.find(w => t < w[3]) || WARP[WARP.length - 1];
  return (s[0] + (t - s[2]) / (s[3] - s[2]) * (s[1] - s[0])) * MB; };
const stretch = t => V6 ? (toNew(t + .5) - toNew(t)) / .5 : 1; // 該處的放慢倍數（音效截斷長度跟著拉）
const LIB = "/Users/kuti/Documents/剪輯素材/", DUR = V6 ? 80 * MB : 38;
fs.mkdirSync("out", { recursive: true });
// 檔案 → [對齊點（秒）, 檔案峰值 dBFS]（2026-12-12 實測）
const F = {
  boomD: ["登場重擊 BOOM/BOOM_dramatic-boom_03.mp3", .30, .2],
  boomC: ["登場重擊 BOOM/BOOM_cinematic-boom_01.mp3", .50, 1.4],
  pop1: ["彈出提示 POP/POP_pop_01.mp3", .19, -.8],
  pop2: ["彈出提示 POP/POP_pop_02.mp3", .06, -6.1],
  bubble: ["彈出提示 POP/POP_bubble-pop_07.mp3", .13, -3.3],
  // kuti 給的點鈔機聲（3.2 秒）：0.35 秒前是機器啟動，從 0.35 秒開始才是連續點鈔
  count: ["@money-counting-machine.mp3", .0, -.2, .35],
};
// 數字跳動的畫面時間（hook5.html：17 秒後畫面時間 = 程式時間 + 1）
//   517 句應援 18.3–19.3、73 首手燈色 22.3–23.3、≈17 m 27.3–27.8、6,732 句 31.0–31.7
const EV = [ // [音效, 畫面時間, 目標峰值 dBFS, 長度上限]
  ["boomD", 2.50, -8],                                   // 只有你不知道要幹嘛
  ["pop1", 4.45, -12],
  ["pop2", 9.55, -15], ["pop2", 9.62, -15], ["pop2", 9.69, -15],
  ...[11.5, 12.5, 13.5, 14.5].map(x => ["pop2", x + .02, -15]),   // 產品快切
  ["pop1", 15.58, -13], ["pop1", 15.78, -15],
  ["pop1", 16.0, -12],                                   // 全部標好了
  ["bubble", 17.5, -12],
  ["count", 18.3, -5, 1.0],                             // 517
  ["count", 22.3, -5, 1.0],                             // 73
  ["pop1", 22.6, -16],
  ["count", 27.3, -5, 0.55],                            // ≈17 m
  ["bubble", 28.25, -14],
  ...[30, 31, 32, 33].map(x => ["pop1", x, -12]),        // 最後的數據快閃：統一只用 pop（6,732 不再配點鈔聲）
  ["boomC", 34.5, -8],                                   // 換你一起喊
];
const args = ["-y", "-loglevel", "error", "-f", "lavfi", "-t", String(DUR), "-i", "anullsrc=r=48000:cl=stereo"], fc = [], sl = ["[0:a]"];
EV.forEach(([key, t0, target, max0], k) => {
  const t = toNew(t0), max = max0 && max0 * stretch(t0);
  const [p, align, peak, srcStart = 0] = F[key];
  args.push("-i", p.startsWith("@") ? p.slice(1) : LIB + p);
  const start = Math.max(0, t - align), ms = Math.round(start * 1000), skip = Math.max(0, align - t) + srcStart;
  fc.push(`[${k + 1}:a]aresample=48000,aformat=channel_layouts=stereo${skip ? `,atrim=start=${skip},asetpts=PTS-STARTPTS` : ""}${max ? `,atrim=0:${max},afade=t=out:st=${max - 0.2}:d=0.2` : ""},volume=${(target - peak).toFixed(1)}dB,adelay=${ms}|${ms}[s${k}]`);
  sl.push(`[s${k}]`);
});
fc.push(`${sl.join("")}amix=inputs=${sl.length}:normalize=0,apad=whole_dur=${DUR},atrim=0:${DUR},volume=-2dB,alimiter=limit=0.75:attack=1:release=50:level=0[out]`);
fs.writeFileSync("out/sfx-lite-filter.txt", fc.join(";\n"));
execFileSync("ffmpeg", [...args, "-/filter_complex", "out/sfx-lite-filter.txt", "-map", "[out]", "-t", String(DUR), "-ar", "48000", "out/sfx-lite.wav"]);
console.log("out/sfx-lite.wav", EV.length, "events");
