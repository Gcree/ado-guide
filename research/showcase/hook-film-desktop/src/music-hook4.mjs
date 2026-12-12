// 原創配樂合成：128 BPM，C 大調王道進行 F–G–Em–Am，13 小節；4.22–4.69 全靜音（招牌手法），4.69 落拍
import fs from "node:fs";
const SR = 44100, BPM = 120, B = 60 / BPM, BARS = 19, LEN = Math.ceil(BARS * 4 * B * SR) + SR;
const L = new Float32Array(LEN), R = new Float32Array(LEN);
const mtof = m => 440 * Math.pow(2, (m - 69) / 12);
let seed = 7; const rnd = () => ((seed = (seed * 16807) % 2147483647) / 2147483647) * 2 - 1;
const add = (i, l, r) => { if (i >= 0 && i < LEN) { L[i] += l; R[i] += r; } };
// 段落：mute 區間（拍）
const MUTES = [4, 68], OUTRO = 999, MUTE0 = 1e9;
const muted = beat => MUTES.includes(beat);
const nextMute = beat => Math.min(...MUTES.filter(m => m > beat), 1e9);
// intro 織體：第 1 小節＋第 13 小節（循環接回）＋ 第 2、3 小節到靜音前 → 濾波版；10 拍之後全開
const energy = beat => beat < 8 ? 1 : beat < 20 ? 0.75 : beat < 21 ? 0.55 : 1;
const chords = [[53, 57, 60, 64], [55, 59, 62, 65], [52, 55, 59, 62], [57, 60, 64, 67]]; // F G Em Am（Fmaj7 G7 Em7 Am7）
const roots = [41, 43, 40, 45];
const chordAt = beat => Math.floor(beat / 4) % 4;
// ── kick
function kick(t, g = 1) { const i0 = Math.round(t * SR); let ph = 0; for (let k = 0; k < 0.4 * SR; k++) { const x = k / SR; const f = 45 + 110 * Math.exp(-x * 28); ph += 2 * Math.PI * f / SR; const v = Math.sin(ph) * Math.exp(-x * 7) * g * 0.9 + (k < 80 ? rnd() * 0.2 * g : 0); add(i0 + k, v, v); } }
// 手拍：三下很近的噪音爆發（手掌碰撞）＋一點房間尾音，帶通 900–1600Hz
function handClap(t, g = 1, { f = 1200, pan = 0, tail = 1, out = null } = {}) {
  const i0 = Math.round(t * SR); let low = 0, band = 0; const F = 2 * Math.sin(Math.PI * f / SR), q = 0.9;
  for (let k = 0; k < 0.32 * SR; k++) { const x = k / SR;
    let env = 0; for (const d of [0, 0.008, 0.017]) if (x >= d) env += Math.exp(-(x - d) * 260) * (d === 0.017 ? 1 : 0.7);
    if (x >= 0.017) env += 0.22 * tail * Math.exp(-(x - 0.017) * 16);
    const n = rnd(); low += F * band; const high = n - low - q * band; band += F * high;
    const v = band * env * 3.2 * g; if (out) { out[0][i0 + k] += v * (1 - pan); out[1][i0 + k] += v * (1 + pan); } else add(i0 + k, v * (1 - pan), v * (1 + pan)); } }
// 一群人一起拍：8 個人，各自早晚 ±12ms、音色不同
function crowdClap(t, g = 1) { for (let j = 0; j < 8; j++) handClap(t + (rnd() * 0.012), g * 0.32, { f: 900 + ((j * 97) % 700), pan: (j - 3.5) * 0.18, tail: 1.4 }); }
function clap(t, g = 1) { handClap(t, g * 0.75, { f: 1150, pan: -0.08 }); handClap(t + 0.004, g * 0.55, { f: 1500, pan: 0.1 }); }
function hat(t, g = 1, open = false) { const i0 = Math.round(t * SR); let lp = 0; const d = open ? 0.18 : 0.05; for (let k = 0; k < d * 2 * SR; k++) { const x = k / SR; const n = rnd(); lp += 0.6 * (n - lp); const v = (n - lp) * Math.exp(-x / d * 3) * 0.16 * g; add(i0 + k, v * 1.1, v * 0.9); } }
function crash(t, g = 1) { const i0 = Math.round(t * SR); let lp = 0; for (let k = 0; k < 1.8 * SR; k++) { const x = k / SR; const n = rnd(); lp += 0.5 * (n - lp); const v = (n - lp) * Math.exp(-x * 2.2) * 0.22 * g; add(i0 + k, v * (1 + 0.2 * Math.sin(x * 7)), v * (1 - 0.2 * Math.sin(x * 7))); } }
// saw 經過狀態變數低通
function synth(t, dur, midi, { g = 0.1, cut = 2000, res = 0.2, det = [0], pan = 0, att = 0.005, rel = 0.08, env = null, wave = "saw" } = {}) {
  const i0 = Math.round(t * SR), n = Math.round((dur + rel) * SR); const f0 = mtof(midi);
  const ph = det.map(() => Math.random()); let low = 0, band = 0;
  for (let k = 0; k < n; k++) {
    const x = k / SR; let a = x < att ? x / att : 1; if (x > dur) a *= Math.max(0, 1 - (x - dur) / rel);
    let s = 0; det.forEach((d, j) => { const f = f0 * Math.pow(2, d / 1200); ph[j] = (ph[j] + f / SR) % 1; s += wave === "saw" ? ph[j] * 2 - 1 : (ph[j] < 0.5 ? 1 : -1); }); s /= det.length;
    const c = env ? env(x) : cut; const F = 2 * Math.sin(Math.PI * Math.min(c, SR / 6) / SR); low += F * band; const high = s - low - res * band; band += F * high;
    const v = low * a * g; add(i0 + k, v * (1 - pan), v * (1 + pan));
  }
}
const totalBeats = BARS * 4;
for (let beat = 0; beat < totalBeats; beat++) {
  const t = beat * B, e = energy(beat), ci = chordAt(beat);
  if (muted(beat)) continue;
  if (beat >= OUTRO) { if (beat === OUTRO) { kick(t, 1); chords[3].concat([45, 57]).forEach((m, j) => synth(t, 5.4 * B, m, { g: 0.05, det: [-14, -5, 6, 15], pan: (j - 2.5) * 0.2, att: 0.01, rel: 0.6, env: x => 3000 * Math.exp(-x * 0.5) + 400 })); } continue; }
  const full = e >= 1; const p2 = beat >= 12 && beat < 16;
  if (p2) crowdClap(t, 1.15);
  // kick 每拍（intro 也有，hook 要有能量）
  kick(t, full ? 1 : 0.8);
  if (full && (beat % 4 === 1 || beat % 4 === 3)) clap(t, 1);
  if (!full && !p2 && beat >= 8 && (beat % 4 === 1 || beat % 4 === 3)) clap(t, 0.5);
  if (!p2) hat(t + B / 2, full ? 1 : 0.7, full && beat % 2 === 1);
  if (full) { hat(t + B / 4, 0.4); hat(t + 3 * B / 4, 0.4); }
  // bass：八分音符反拍＋根音
  const root = roots[ci];
  if (beat >= 8 || full) { synth(t + B / 2, B / 2 * 0.85, root, { g: full ? 0.22 : 0.14, cut: full ? 700 : 400, det: [0, 7], wave: "saw" }); if (full) synth(t, B / 2 * 0.6, root - 12, { g: 0.18, cut: 260, det: [0] }); }
  // pad：每小節開頭一個和弦
  if (beat % 4 === 0) { const d = Math.min(4, nextMute(beat) - beat) * B; chords[ci].forEach((m, j) => synth(t, d * 0.97, m, { g: full ? 0.045 : 0.035, det: [-14, -5, 6, 15], pan: (j - 1.5) * 0.25, att: 0.02, rel: 0.25, env: x => (full ? 2600 : 1200) + 800 * Math.sin(x * 2) })); }
  // 琶音 lead：16 分，和弦音上行
  const arp = chords[ci].map(m => m + 12);
  for (let s = 0; s < 4; s++) { const idx = (beat * 4 + s) % 8; const m = idx < 4 ? arp[idx] : arp[7 - idx] + (idx === 4 ? 12 : 0); synth(t + s * B / 4, B / 4 * 0.7, m, { g: full ? 0.05 : 0.035, det: [-6, 6], pan: s % 2 ? 0.3 : -0.3, rel: 0.12, env: x => (full ? 5200 : 2400) * Math.exp(-x * 9) + 300, res: 0.3, wave: "square" }); }
  // lead melody（只在全開段）：每小節一句
  if (full) { const mel = [[0, 72, 1], [1, 74, 0.5], [1.5, 76, 1.5], [3, 79, 1]]; if (beat % 4 === 0) { const shift = [0, 2, -1, 0][ci]; mel.forEach(([o, m, d]) => synth(t + o * B, d * B * 0.9, m + shift, { g: 0.05, det: [-8, 0, 8], att: 0.01, rel: 0.15, env: x => 3200 + 1500 * Math.exp(-x * 4) })); } }
}
// 上揚（噪音）＋落拍 crash
for (const [b0, b1] of [[1, 4], [17, 21], [64, 68]]) { const i0 = Math.round(b0 * B * SR), i1 = Math.round(b1 * B * SR); let lp = 0; for (let i = i0; i < i1; i++) { const k = (i - i0) / (i1 - i0); const n = rnd(); const a = 0.03 + 0.4 * k; lp += a * (n - lp); const v = lp * 0.25 * k * k; add(i, v, v); } }
crash(0, 0.8); crash(5 * B, 1.1); crash(8 * B, 0.7); crash(21 * B, 1.1); crash(31 * B, 0.9); crash(34 * B, 0.6); crash(69 * B, 1.2);
// 限幅＋寫 WAV
const absv = new Float32Array(LEN); for (let i = 0; i < LEN; i++) absv[i] = Math.max(Math.abs(L[i]), Math.abs(R[i]));
const sorted = Float32Array.from(absv).sort(); let pk = sorted[Math.floor(LEN * 0.9995)];   // 99.95 百分位，少數尖峰交給 tanh 軟削
const gain = 0.89 / pk, out = Buffer.alloc(44 + LEN * 4);
out.write("RIFF", 0); out.writeUInt32LE(36 + LEN * 4, 4); out.write("WAVEfmt ", 8); out.writeUInt32LE(16, 16); out.writeUInt16LE(1, 20); out.writeUInt16LE(2, 22); out.writeUInt32LE(SR, 24); out.writeUInt32LE(SR * 4, 28); out.writeUInt16LE(4, 32); out.writeUInt16LE(16, 34); out.write("data", 36); out.writeUInt32LE(LEN * 4, 40);
for (let i = 0; i < LEN; i++) { out.writeInt16LE(Math.round(Math.tanh(L[i] * gain * 1.2) * 30000), 44 + i * 4); out.writeInt16LE(Math.round(Math.tanh(R[i] * gain * 1.2) * 30000), 46 + i * 4); }
fs.writeFileSync("music-hook4.wav", out); console.log("music.wav", (LEN / SR).toFixed(2), "s; 4bars=", (16 * B).toFixed(3));

{ const n = Math.round(0.4 * SR); const o = [new Float32Array(n), new Float32Array(n)];
  handClap(0.0, 1, { f: 1300, tail: 0.3, out: o }); handClap(0.003, 0.6, { f: 950, tail: 0.2, out: o });
  let p = 0; for (let i = 0; i < n; i++) p = Math.max(p, Math.abs(o[0][i]), Math.abs(o[1][i]));
  const b = Buffer.alloc(44 + n * 4); b.write("RIFF", 0); b.writeUInt32LE(36 + n * 4, 4); b.write("WAVEfmt ", 8); b.writeUInt32LE(16, 16); b.writeUInt16LE(1, 20); b.writeUInt16LE(2, 22); b.writeUInt32LE(SR, 24); b.writeUInt32LE(SR * 4, 28); b.writeUInt16LE(4, 32); b.writeUInt16LE(16, 34); b.write("data", 36); b.writeUInt32LE(n * 4, 40);
  for (let i = 0; i < n; i++) { b.writeInt16LE(Math.round(o[0][i] / p * 29000), 44 + i * 4); b.writeInt16LE(Math.round(o[1][i] / p * 29000), 46 + i * 4); }
  fs.writeFileSync("clap-you.wav", b); }
