// 合成「Hey!」喊聲：每個人＝h 氣音＋聲門脈衝經三個共振峰（e→i 滑），一群人錯開 0–35ms
import fs from "node:fs";
const SR = 48000; let seed = 7; const rnd = () => ((seed = (seed * 16807) % 2147483647) / 2147483647);
function voice(o, t0, f0, pan, g, bright = 1) {
  const i0 = Math.round(t0 * SR), N = Math.round(0.3 * SR); let ph = 0;
  const st = [0, 1, 2].map(() => ({ lo: 0, bp: 0 }));
  for (let k = 0; k < N; k++) { const x = k / SR;
    const vu = x < .035 ? 0 : Math.min(1, (x - .035) / .018) * (x < .15 ? 1 : Math.exp(-(x - .15) * 22));
    const hh = x < .05 ? Math.min(1, x / .012) * (1 - x / .05) : 0;
    const f = f0 * (1 + .12 * Math.min(1, x / .06) - .18 * Math.max(0, x - .12) / .15);
    ph += f / SR; if (ph >= 1) ph -= 1;
    const src = vu * (1 - 2 * ph) * .8 + (rnd() * 2 - 1) * (.9 * hh + .12 * vu);
    const gl = Math.min(1, x / .2);
    const F = [620 - 170 * gl, 1850 + 450 * gl, 2750], A = [1, .7 * bright, .35 * bright];
    let y = 0; F.forEach((fc, j) => { const s = st[j], q = .14, ff = 2 * Math.sin(Math.PI * fc / SR); s.lo += ff * s.bp; const hi = src - s.lo - q * s.bp; s.bp += ff * hi; y += s.bp * A[j]; });
    const v = y * g * .25; o[0][i0 + k] += v * (1 - pan); o[1][i0 + k] += v * (1 + pan); } }
function verb(o) { const n = o[0].length; for (const [d, gg] of [[.023, .35], [.041, .28], [.067, .22], [.097, .16], [.131, .1]]) { const D = Math.round(d * SR); for (let c = 0; c < 2; c++) { const src = Float32Array.from(o[c]); let lp = 0; for (let i = D; i < n; i++) { lp += .3 * (src[i - D] - lp); o[1 - c][i] += lp * gg; } } } }
function save(o, name) { const n = o[0].length; let p = 0; for (let i = 0; i < n; i++) p = Math.max(p, Math.abs(o[0][i]), Math.abs(o[1][i]));
  const b = Buffer.alloc(44 + n * 4); b.write("RIFF", 0); b.writeUInt32LE(36 + n * 4, 4); b.write("WAVEfmt ", 8); b.writeUInt32LE(16, 16); b.writeUInt16LE(1, 20); b.writeUInt16LE(2, 22); b.writeUInt32LE(SR, 24); b.writeUInt32LE(SR * 4, 28); b.writeUInt16LE(4, 32); b.writeUInt16LE(16, 34); b.write("data", 36); b.writeUInt32LE(n * 4, 40);
  for (let i = 0; i < n; i++) { b.writeInt16LE(Math.round(o[0][i] / p * 29000), 44 + i * 4); b.writeInt16LE(Math.round(o[1][i] / p * 29000), 46 + i * 4); }
  fs.writeFileSync(name, b); console.log(name, (n / SR).toFixed(2) + "s"); }
const mk = s => [new Float32Array(Math.round(s * SR)), new Float32Array(Math.round(s * SR))];
{ const o = mk(.9); for (let j = 0; j < 22; j++) { const fem = j % 3 === 0; voice(o, rnd() * .035, fem ? 230 + rnd() * 90 : 115 + rnd() * 60, (rnd() * 2 - 1) * .8, .6 + rnd() * .5); } verb(o); save(o, "hey-crowd.wav"); }
{ const o = mk(.6); voice(o, 0, 165, -.05, 1, 1.3); voice(o, .006, 168, .05, .7, 1.3); save(o, "hey-you.wav"); }
