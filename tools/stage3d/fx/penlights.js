// 觀眾：一人一個頭肩剪影＋一支手燈，全部用 instancing（一次畫完）。沉浸模式和場館頁共用
//   沉浸模式：鏡頭永遠看 -z，剪影是貼在 xy 平面的方片，aBase 是剪影底部（肩膀下緣）
//   場館頁（billboard）：鏡頭到處跑，剪影繞 y 軸轉向鏡頭；aBase 是座位地板，aMeta = [面向舞台的 yaw, 站著的身高]，
//     站坐（uStand）決定頭頂多高，手燈往「這個人面向的舞台」前後擺
import { InstancedBufferGeometry, InstancedBufferAttribute, PlaneGeometry, ShaderMaterial, AdditiveBlending } from "three";
import { FOG } from "./common.js";

const quad = new PlaneGeometry(1, 1);
// count 個方片，extra：{ 屬性名: 幾個分量 }
export function crowdGeo(extra, count) {
  const g = new InstancedBufferGeometry();
  g.index = quad.index; g.setAttribute("position", quad.getAttribute("position")); g.setAttribute("uv", quad.getAttribute("uv"));
  g.instanceCount = 0;
  Object.entries(extra).forEach(([k, n]) => g.setAttribute(k, new InstancedBufferAttribute(new Float32Array(count * n), n)));
  return g;
}

// 手燈現在的顏色（PenlightSync 的第 uColIdx 色，再依座位錯開）；跳躍時全場一起彈
const CROWD = /* glsl */`
  uniform vec3 uPal[8];
  uniform float uNCol, uColIdx, uSwing, uJump, uClap, uClapPulse, uStand;
  vec3 palAt(float i) {
    int k = int(mod(i + .5, uNCol));
    vec3 c = uPal[0];
    for (int j = 1; j < 8; j++) if (j == k) c = uPal[j];
    return c;
  }
  float bounce(float ph) { return uJump * abs(sin((uSwing + ph * .12) * 3.14159265)); }
`;
// 場館頁：轉向鏡頭的水平方向（R）、這個人面向舞台的方向（F）、頭頂高度；uSkipA/B 隱藏自己與並排比較座位
const BILL = /* glsl */`
  attribute vec2 aMeta;
  uniform vec3 uSkipA, uSkipB;
  vec3 billR(vec3 p) { vec3 to = cameraPosition - p; vec2 h = normalize(vec2(to.z, -to.x) + 1e-5); return vec3(h.x, 0.0, h.y); }
  vec3 faceF() { return vec3(sin(aMeta.x), 0.0, cos(aMeta.x)); }
  float headTop() { return aMeta.y * mix(.74, 1.0, uStand); }   // 坐著頭頂約是身高的 74%
  bool isSkipped(vec3 p) { vec3 dA = p - uSkipA, dB = p - uSkipB; return dot(dA, dA) < 0.04 || dot(dB, dB) < 0.04; }
`;

// 剪影的形狀（從背後看）：頭髮＋耳朵＋脖子＋斜肩，每個人四種髮型之一（短髮、鮑伯、長直髮、馬尾）。單位是公尺（再乘身材 aSeed.w）
// 遮擋計算（shared/venue.js 的 occlusion）用的是同一個輪廓：頭頂 y = .69、肩膀以上半寬 .105，改髮型不能超出也不能縮小
const BODY = /* glsl */`
  float sdE(vec2 p, vec2 r) { return (length(p / r) - 1.0) * min(r.x, r.y); }
  float sdR(vec2 p, vec2 b, float r) { vec2 q = abs(p) - b + r; return length(max(q, 0.0)) + min(max(q.x, q.y), 0.0) - r; }
  float smin(float a, float b, float k) { float h = max(k - abs(a - b), 0.0) / k; return min(a, b) - h * h * k * .25; }
  float hairKind(float seed) { return floor(fract(seed * 7.31) * 4.0); }   // 0 短髮、1 鮑伯、2 長直髮、3 馬尾
  // 馬尾垂下來的那一束（微捲，往左或往右偏一點）
  float tailSd(vec2 p, float seed) {
    float cx = (fract(seed * 3.7) > .5 ? .013 : -.013) + .008 * sin(p.y * 38.0 + seed * 6.3);
    return sdR(vec2(p.x - cx, p.y - .45), vec2(mix(.016, .037, smoothstep(.32, .46, p.y)) * mix(1.0, .5, smoothstep(.49, .55, p.y)), .125), .012);
  }
  float hairSd(vec2 p, float kind, float seed) {
    float h;
    if (kind < .5) h = sdE(p - vec2(0.0, .568), vec2(.098, .122));
    else if (kind < 1.5) h = min(sdE(p - vec2(0.0, .56), vec2(.103, .13)), sdR(p - vec2(0.0, .5), vec2(.105 - .022 * smoothstep(.45, .395, p.y), .105), .05));
    else if (kind < 2.5) h = min(sdE(p - vec2(0.0, .56), vec2(.105, .13)), sdR(p - vec2(0.0, .42), vec2(.103 - .026 * smoothstep(.42, .25, p.y), .175), .05));
    else h = min(sdE(vec2(p.x * (1.0 + .015 * sin(p.y * 90.0 + seed * 20.0)), p.y - .568), vec2(.103, .122)), tailSd(p, seed));
    return max(h, max(abs(p.x) - .105, p.y - .69));
  }
  // 頭髮蓋不到的皮膚：後腦下緣，短髮和馬尾再加兩邊的耳朵
  float skinSd(vec2 p, float kind) {
    float s = sdE(p - vec2(0.0, .545), vec2(.084, .115));
    return kind < .5 || kind > 2.5 ? min(s, sdE(vec2(abs(p.x) - .092, p.y - .545), vec2(.013, .029))) : s;
  }
  // 脖子（半寬 .038–.042）順著接到斜肩，肩寬每個人差一點（半寬 .252–.264）
  float torsoSd(vec2 p, float lit) {
    float x = abs(p.x);
    float neck = max(x - .042 + .004 * smoothstep(.36, .45, p.y), abs(p.y - .385) - .085);
    vec2 q = vec2(dot(vec2(x - .04, p.y - .352), vec2(.3872, .922)), x - .252 - .012 * lit + .02 * smoothstep(.2, 0.0, p.y)) + .06;
    return smin(neck, length(max(q, 0.0)) + min(max(q.x, q.y), 0.0) - .06, .03);
  }
`;
// 場燈亮著時的樣子（場館頁）：深色頭髮有髮絲和一圈光澤、衣服大多是黑灰深藍，少數 Ado 藍和灰白；amb 是場燈打在身上的顏色
const DRESSED = /* glsl */`
  vec3 wardrobe(float k) {
    if (k < .20) return vec3(.137, .149, .169);   // 炭灰
    if (k < .42) return vec3(.075, .082, .098);   // 黑
    if (k < .58) return vec3(.090, .122, .192);   // 深藍
    if (k < .70) return vec3(.180, .220, .263);   // 石板灰
    if (k < .79) return vec3(.176, .188, .149);   // 橄欖
    if (k < .88) return vec3(.208, .106, .133);   // 酒紅
    if (k < .92) return vec3(.114, .306, .471);   // Ado 藍
    if (k < .96) return vec3(.157, .376, .565);
    return vec3(.541, .557, .580);                // 灰白
  }
  vec3 dressed(vec2 p, float kind, float hair, float skin, float torso, float seed, float lit, float dist, vec3 amb) {
    float x = abs(p.x);
    vec3 hairCol = mix(vec3(.063, .071, .094), vec3(.145, .118, .102), fract(seed * 13.7 + lit * 3.1));
    if (hair < 0.0) {
      // 髮絲順著頭型往頭頂收；遠了看不出來就淡掉，免得閃
      float up = max(p.y - .57, 0.0) / .13, u = p.x / sqrt(max(.08, 1.0 - up * up));
      float strand = (sin(u * 430.0 + sin(p.y * 23.0 + seed * 40.0) * 1.3) * .6 + sin(u * 797.0 + p.y * 17.0 + seed * 60.0) * .4) * smoothstep(9.0, 2.5, dist);
      float band = (p.y - .635 + p.x * p.x * 3.2) / .017;
      float sheen = exp(-band * band) * smoothstep(.095, .03, x);
      vec3 c = hairCol * (.62 + .5 * smoothstep(0.0, -.055, hair) + .17 * strand) + amb * sheen * (.32 + .16 * strand);
      if (kind > 2.5) {
        float tail = tailSd(p, seed);
        c *= mix(.55, 1.0, smoothstep(0.0, .012, abs(tail)));   // 馬尾的邊壓暗，跟後腦分開
        if (tail < 0.0) c = mix(c, mix(vec3(.03), vec3(.08, .17, .26), step(.7, lit)), smoothstep(.0065, .003, abs(p.y - .552 + p.x * p.x * 6.0)));   // 髮圈
      }
      return c;
    }
    float collar = .372 + 5.0 * x * x;
    if (p.y > collar) {
      // 鮑伯和長髮蓋住後頸：露出來的縫是頭髮的陰影
      if (kind > .5 && kind < 2.5) return hairCol * .6;
      vec3 c = mix(vec3(.40, .285, .225), vec3(.56, .425, .345), fract(seed * 5.3 + lit));
      return c * mix(.6, 1.0, smoothstep(0.0, .025, hair)) * mix(.75, 1.0, smoothstep(0.0, -.02, min(skin, torso)));
    }
    vec3 c = wardrobe(fract(seed * 53.17 + lit * 17.9)) * (.9 + .2 * lit);
    c *= mix(.58, 1.04, smoothstep(0.0, .33, p.y));
    c += amb * smoothstep(-.05, 0.0, torso) * smoothstep(.15, .3, p.y) * .14;       // 肩膀上緣接到場燈
    c *= mix(.6, 1.0, smoothstep(.006, .013, collar - p.y));                        // 領口
    c *= 1.0 - .22 * smoothstep(.012, 0.0, abs(x - .188 - .05 * p.y)) * smoothstep(.24, .14, p.y);   // 手臂和身體的縫
    return c * mix(.62, 1.0, smoothstep(0.0, .035, hair));                          // 頭髮落在衣服上的影子
  }
`;

// 剪影：頭頂和肩膀上緣被手燈的顏色勾一條邊。base 是熄燈後剪影的顏色；lit 是場燈打在身上的顏色（場館頁，跟著 uHouse 變成看得到頭髮和衣服）
export function headMaterial(U, { billboard = false, base = [.012, .014, .022], lit = null } = {}) {
  const v3 = c => `vec3(${c.map(v => v.toFixed(3)).join(", ")})`;
  const place = billboard ? /* glsl */`
        vec2 o = vec2(position.x * .62, position.y * .78 + .39) * aSeed.w;
        vec3 b = aBase + vec3(0.0, headTop() - .69 * aSeed.w, 0.0);
        vec3 w = b + billR(b) * o.x + vec3(0.0, o.y, 0.0);`
    : /* glsl */`
        vec3 w = aBase + vec3(position.x * .62, position.y * .78 + .39, 0.0) * aSeed.w;`;
  return new ShaderMaterial({
    uniforms: U,
    vertexShader: /* glsl */`
      attribute vec3 aBase; attribute vec4 aSeed;
      varying vec2 vP; varying float vD; varying vec3 vCol; varying float vSeed; varying float vLit; varying vec3 vW;
      ${CROWD}
      ${billboard ? BILL : ""}
      void main() {
        ${billboard ? "if (isSkipped(aBase)) { gl_Position = vec4(2.0, 2.0, 2.0, 1.0); return; }" : ""}
        ${place}
        w.y += bounce(aSeed.x);
        vP = vec2(position.x * .62, position.y * .78 + .39);
        vCol = palAt(uColIdx + aSeed.y);
        vSeed = aSeed.x; vLit = aSeed.z; vW = w;
        vec4 mv = modelViewMatrix * vec4(w, 1.0); vD = -mv.z;
        gl_Position = projectionMatrix * mv;
      }`,
    fragmentShader: /* glsl */`
      varying vec2 vP; varying float vD; varying vec3 vCol; varying float vSeed; varying float vLit; varying vec3 vW;
      uniform float uRaise, uHit, uBright, uWarmHeat, uBeamSweep, uStrobeK, uBlackout, uHdr${lit ? ", uHouse" : ""};
      uniform vec3 uStageCol;
      ${FOG}
      ${BODY}
      ${lit ? DRESSED : ""}
      void main() {
        float kind = hairKind(vSeed);
        float hair = hairSd(vP, kind, vSeed), skin = skinSd(vP, kind), torso = torsoSd(vP, vLit);
        float d = min(min(hair, skin), torso);
        if (d > 0.0) discard;
        // 勾邊：頭頂最亮，肩線淡一點，脖子和手臂不勾
        float edge = smoothstep(.5, .7, vP.y) + .5 * smoothstep(.18, .3, vP.y) * smoothstep(.4, .33, vP.y);
        float rim = smoothstep(-.03, 0.0, d) * edge;
        float topEdge = smoothstep(-.045, 0.0, d) * smoothstep(.35, .69, vP.y);
        // 1. 自己手燈的反光勾邊
        vec3 glow = vCol * rim * (.16 + uRaise * .3 + uHit * .1) * uBright * fogK(vD);
        // 2. 舞台光與暖鎢絲盲閃掃過全場觀眾席頭頂與肩膀輪廓（保持剪影深邃黑底，只在髮緣與肩線勾出銳利暖金／冷藍光邊）
        float live = (1.0 - uBlackout)${lit ? " * (1.0 - uHouse)" : ""};
        float closeGuard = smoothstep(0.6, 2.2, vD);
        float wave = pow(0.5 + 0.5 * sin(vW.x * 0.085 + vW.z * 0.04 - uBeamSweep * 1.6), 4.0);
        float stageFade = exp(-max(0.0, vW.z + 40.0) * 0.0085);
        vec3 stageWash = uStageCol * topEdge * (0.12 + 0.32 * wave + uHit * 0.12) * stageFade;
        vec3 warmWash = vec3(1.0, 0.64, 0.24) * (topEdge * 0.44 + rim * 0.18) * uWarmHeat * (0.45 + 0.55 * stageFade) * (0.35 + 0.65 * closeGuard);
        vec3 strobeRim = vec3(0.92, 0.96, 1.0) * topEdge * uStrobeK * 0.55;
        vec3 col = ${v3(base)} + glow + (stageWash + warmWash + strobeRim) * live;
        ${lit ? `if (uHouse > 0.0) col = mix(col, dressed(vP, kind, hair, skin, torso, vSeed, vLit, vD, ${v3(lit)}), uHouse);` : ""}
        if (uHdr > 0.5) col = pow(max(col, vec3(0.0)), vec3(2.2));
        gl_FragColor = vec4(col, 1.0);
      }`
  });
}

// 手燈：以手為支點「前後」擺（往舞台倒、再往回），跟著拍子；拍手時放到胸前，跟著拍子平順地一開一合，合起來那下亮一點
// 離鏡頭太近的淡掉（像相機的淺景深）；near 是開始淡掉的距離
// 場館頁的巨蛋有幾萬支手燈疊在一起（加亮混色）：越遠越暗、光暈越小、白芯淡一點，才看得出一顆一顆的顏色，不會糊成一片白
export function stickMaterial(U, { billboard = false, near = [9, 16] } = {}) {
  const place = billboard ? /* glsl */`
        vec3 R = billR(aBase), F = faceF(), S = vec3(F.z, 0.0, -F.x);
        vec3 b = aBase + vec3(0.0, headTop() - .05 + (aSeed.z - .5) * .2, 0.0) + S * side * .2;
        vec3 axis = R * sin(r) + vec3(0.0, cos(a) * cos(r), 0.0) + F * sin(a);
        // 遠的手燈放大（不然小於一個像素會閃、會消失），亮度照比例調低：遠看是一顆顆光點
        float grow = max(1.0, distance(cameraPosition, aBase) / 16.0);
        vec3 w = b + (R * (m.x * aSeed.w) + axis * (m.y * aSeed.w)) * grow - S * side * open * .07 * aSeed.w;
        w.y += uRaise * (.3 + aSeed.z * .25) * uStand + uClap * (.1 + open * .02) + bounce(aSeed.x);`
    : /* glsl */`
        vec3 axis = vec3(sin(r), cos(a) * cos(r), -sin(a));
        vec3 w = aBase + vec3(m.x * aSeed.w, 0.0, 0.0) + axis * (m.y * aSeed.w);
        w.x += side * open * .07 * aSeed.w;
        w.y += uRaise * (.3 + aSeed.z * .25) + uClap * (.1 + open * .02) + bounce(aSeed.x);`;
  const far = billboard ? " varying float vFar;" : "";
  return new ShaderMaterial({
    uniforms: U, transparent: true, depthWrite: false, blending: AdditiveBlending,
    vertexShader: /* glsl */`
      attribute vec3 aBase; attribute vec4 aSeed;
      uniform float uAmp, uRaise, uBright;
      varying vec2 vM; varying vec3 vCol; varying float vA;${far}
      const vec2 SIZE = vec2(.3, .36);
      ${FOG}
      ${CROWD}
      ${billboard ? BILL : ""}
      void main() {
        ${billboard ? "if (isSkipped(aBase)) { gl_Position = vec4(2.0, 2.0, 2.0, 1.0); return; }" : ""}
        vec2 m = vec2(position.x, position.y + .5) * SIZE;
        vM = m;
        float free = 1.0 - uClap;
        float a = (uAmp * sin(uSwing * 3.14159265 + aSeed.x * .5) + .16 + (aSeed.x - .5) * .2) * free;
        // 拍手：手在胸前一開一合（uClapPulse 1 = 兩手合起來），握燈的那隻手往中間靠、棒子跟著往內斜一點
        float side = aSeed.x > .5 ? 1.0 : -1.0;
        float open = uClap * (1.0 - uClapPulse);
        float r = side * open * .28;
        ${place}
        vec4 mv = modelViewMatrix * vec4(w, 1.0);
        float d = -mv.z;
        gl_Position = projectionMatrix * mv;
        vCol = palAt(uColIdx + aSeed.y);
        ${billboard ? "vFar = smoothstep(20.0, 95.0, d);" : ""}
        vA = ${billboard ? "pow(grow, -0.62) * mix(1.25, 0.9, smoothstep(18.0, 95.0, d)) *" : ""} mix(.3, 1.0, fogK(d)) * mix(.35, 1.0, smoothstep(${near[0].toFixed(1)}, ${near[1].toFixed(1)}, d)) * (.55 + aSeed.z * .45) * uBright * (1.0 + pow(uClapPulse, 6.0) * uClap * .7);
      }`,
    fragmentShader: /* glsl */`
      varying vec2 vM; varying vec3 vCol; varying float vA;${far}
      uniform float uRaise, uHit, uHdr;
      void main() {
        // 棒子：從看台看過去只剩一小截發光的棒子＋一團圓圓的光
        vec2 q = vec2(abs(vM.x), max(0.0, max(.07 - vM.y, vM.y - .23)));
        float d = length(q);
        float core = smoothstep(.026, .014, d);
        float r = length(vM - vec2(0.0, .16));
        float halo = exp(-r * r * ${billboard ? "mix(110.0, 170.0, vFar)" : "110.0"}) * ${billboard ? "mix(.5, .36, vFar)" : ".5"} + exp(-d * d * 500.0) * .35;
        float a = (core * .9 + halo) * vA * (.4 + uRaise * .25 + uHit * .2);
        if (a < .004) discard;
        vec3 col = mix(vCol, vec3(1.0), core * ${billboard ? ".35" : ".45"});
        // HDR 模式下讓遠方手燈海微泛星芒，同時抑制貼近鏡頭的失焦大手燈過曝
        if (uHdr > 0.5) { col = pow(max(col, vec3(0.0)), vec3(1.72)) * (0.95 + core * 0.32 * ${billboard ? "smoothstep(0.0, 0.25, vFar)" : "1.0"}); a *= 0.82; }
        gl_FragColor = vec4(col, a);
      }`
  });
}

// 身邊的手燈：離鏡頭幾公尺、對不到焦，糊成一團團圓圓的光斑（沉浸模式畫面下緣兩側）
export function bokehMaterial(U) {
  return new ShaderMaterial({
    uniforms: U, transparent: true, depthWrite: false, blending: AdditiveBlending,
    vertexShader: /* glsl */`
      attribute vec3 aBase; attribute vec4 aSeed;
      uniform float uAmp, uRaise;
      varying vec2 vUv; varying vec3 vCol;
      ${CROWD}
      void main() {
        vUv = uv;
        vec3 w = aBase + vec3(position.xy * aSeed.w, 0.0);
        w.x += sin(uSwing * 3.14159265 + aSeed.x * 6.0) * uAmp * .5 * (1.0 - uClap);
        w.y += uRaise * .35 + bounce(aSeed.x) - uClap * .15;
        vCol = palAt(uColIdx + aSeed.y);
        gl_Position = projectionMatrix * modelViewMatrix * vec4(w, 1.0);
      }`,
    fragmentShader: /* glsl */`
      varying vec2 vUv; varying vec3 vCol;
      uniform float uBright, uRaise, uHit;
      void main() {
        float r = length(vUv - .5) * 2.0;
        float disc = smoothstep(1.0, .86, r), rim = smoothstep(.6, .92, r) * disc;
        float a = (disc * .55 + rim * .45) * .09 * uBright * (1.0 + uRaise * .5 + uHit * .3);
        if (a < .003) discard;
        gl_FragColor = vec4(vCol, a);
      }`
  });
}
