// 3D 演出效果共用的東西：所有材質共用的 uniforms、霧、手燈色設定
// 沉浸模式（venue.js）和 3D 場館頁（venue3d.js）都用這裡，改一次兩邊一起變
import { Color, CustomBlending, AddEquation, OneMinusDstColorFactor, OneFactor, SrcAlphaFactor, ZeroFactor } from "three";

// 霧（指數平方），讓遠處的燈慢慢沉進黑暗
export const FOG = /* glsl */`
  uniform float uFog;
  float fogK(float d) { return exp(-uFog * uFog * d * d); }
`;

// 柔和疊加（濾色，1−(1−a)(1−b)）：用於非 HDR 平面光暈（盲閃、薄霧）；alpha 維持相加，主螢幕挖洞（YouTube）照舊
export const GLOW = {
  transparent: true, depthWrite: false, blending: CustomBlending, blendEquation: AddEquation,
  blendSrc: OneMinusDstColorFactor, blendDst: OneFactor, blendSrcAlpha: OneFactor, blendDstAlpha: OneFactor
};

// 真實 HDR 加法發光（用於體積光束、雷射、星芒燈口）：超過 1.0 的能量會在 HDR Bloom 裡自然泛出飽滿電光暈
// alpha 通道採 Zero/One 保留底層 alpha（主螢幕 YouTube 挖洞維持 alpha = 0 不被前景光束／薄霧遮黑）
export const HDR_ADD = {
  transparent: true, depthWrite: false, blending: CustomBlending,
  blendEquation: AddEquation, blendSrc: SrcAlphaFactor, blendDst: OneFactor,
  blendEquationAlpha: AddEquation, blendSrcAlpha: ZeroFactor, blendDstAlpha: OneFactor
};

// 光束共用的算法（beams.js 的光束、venue3d.js 的籠頂光錐）
export const BEAM_GLSL = /* glsl */`
  // 薄霧的 Mie 散射：c 是光走的方向和「往鏡頭」方向的夾角餘弦，光朝你來最亮，側面與後方座位仍看得到柔和光柱
  // 三項權重合計 1（能量守恆）：前向 HG（g = 0.62）0.72＋微弱背向 HG（g = -0.25）0.16＋均勻浮塵 0.12
  // 最後一行對齊原本側看的亮度（c = 0 約 0.61），並用平滑肩部取代硬截斷，光束掃過鏡頭時不會突然跳亮
  float hazePhase(float c) {
    c = clamp(c, -1.0, 1.0);
    float fwd = 0.6156 / pow(max(1.3844 - 1.24 * c, 1e-4), 1.5);
    float back = 0.9375 / pow(max(1.0625 + 0.5 * c, 1e-4), 1.5);
    float p = 0.72 * fwd + 0.16 * back + 0.12;
    return 1.27 * p / (1.0 + 0.2 * p);
  }
  // 直視光束的軸時圓錐側面會塌成空心環：淡掉，交給燈口眩光
  float axialFade(float c) { return 1.0 - smoothstep(0.84, 0.988, abs(c)); }
  // 雙層電光色彩：外層維持極高飽和電光純色，只有最窄核心推向熾亮，避免多束交錯發白洗淡
  vec3 beamColor(vec3 col, float core, float hdrGain) {
    float hot = pow(max(clamp(core, 0.0, 1.0), 1e-4), 4.5);
    vec3 vivid = pow(max(col, vec3(1e-4)), vec3(1.12)) * 1.32;
    vec3 c = mix(vivid, mix(col * 1.55, vec3(1.08), 0.38), hot * 0.58);
    return mix(c / (1.0 + 0.32 * max(c.r, max(c.g, c.b))) * 1.38, c * 1.24, hdrGain);
  }
`;

// 所有材質共用的數值，每一幀改這裡就好
export function createUniforms() {
  return {
    uTime: { value: 0 }, uSwing: { value: 0 }, uAmp: { value: .08 }, uHit: { value: 0 }, uRaise: { value: 0 },
    uFog: { value: .018 }, uC1: { value: new Color("#02b4f5") }, uC2: { value: new Color("#f8fafc") }, uC3: { value: new Color("#02b4f5") },
    // 觀眾手燈：跟網站送給 PenlightSync 的一樣（手燈色清單、現在輪到第幾色、亮度），拍手／跳躍動作
    uPal: { value: Array.from({ length: 8 }, () => new Color("#5d9dfe")) }, uNCol: { value: 1 }, uColIdx: { value: 0 }, uBright: { value: 1 },
    uClap: { value: 0 }, uClapPulse: { value: 0 }, uJump: { value: 0 },
    // 火柱：uFireT 噴火後經過幾秒（沒噴是負的），uFireK 火光照亮場館的程度 0–1
    uFireT: { value: -99 }, uFireK: { value: 0 }, uCen: { value: [0, 0] },
    // 舞台光與全場觀眾席連動：主舞台色、暖鎢絲盲閃熱度、光束掃場相位、頻閃、黑場、是否啟用 HDR Bloom、減少動態
    uStageCol: { value: new Color("#02b4f5") }, uWarmHeat: { value: 0 }, uBeamSweep: { value: 0 },
    uStrobeK: { value: 0 }, uBlackout: { value: 0 }, uHdr: { value: 0 }, uReduce: { value: 0 },
    // 只有場館頁用：觀眾站著（1）或坐著（0）、場燈亮的程度（1 亮、0 熄）、隱藏自己與比較座位的座標（免重傳觀眾 GPU 緩衝）
    uStand: { value: 1 }, uHouse: { value: 0 },
    uSkipA: { value: [1e9, 1e9, 1e9] }, uSkipB: { value: [1e9, 1e9, 1e9] }
  };
}

// 這首的手燈色 → 舞台主色（uC1–3）和觀眾手燈色盤（uPal）
export function setPenUniforms(U, cols) {
  const c = cols && cols.length ? cols : ["#02b4f5", "#f8fafc"];
  U.uC1.value.set(c[0]); U.uC2.value.set(c[1] || c[0]); U.uC3.value.set(c[2] || c[0]);
  U.uPal.value.forEach((col, i) => col.set(c[i % c.length])); U.uNCol.value = Math.min(8, c.length);
  return c;
}

// 每一幀的演出狀態寫進 uniforms。s：{ t 秒, swing 拍子（小數）, amp 擺幅, hit 重拍 0–1, raise 大合唱 0–1,
//   colIdx 手燈色順位, bright 亮度, clap 拍手 0–1, clapPulse 拍手那一下 0–1, jump 跳躍高度（公尺） }
export function applyShowState(U, s) {
  U.uTime.value = s.t; U.uSwing.value = s.swing; U.uAmp.value = s.amp; U.uHit.value = s.hit; U.uRaise.value = s.raise;
  U.uColIdx.value = s.colIdx || 0; U.uBright.value = s.bright == null ? 1 : s.bright;
  U.uClap.value = s.clap || 0; U.uClapPulse.value = s.clapPulse || 0; U.uJump.value = s.jump || 0;
}
