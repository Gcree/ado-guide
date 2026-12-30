// 觀眾：一人一個頭肩手臂剪影＋握在手裡的一支手燈，全部用 instancing（共 2 個 draw call）。沉浸模式和場館頁共用
//   沉浸模式：鏡頭永遠看 -z，剪影是貼在 xy 平面的方片，aBase 是剪影底部（肩膀下緣）
//   場館頁（billboard）：鏡頭到處跑，剪影繞 y 軸轉向鏡頭；aBase 是座位地板，aMeta = [面向舞台的 yaw, 站著的身高]，
//     站坐（uStand）決定頭頂多高；開演時舉起握燈手臂，手燈握柄精準鎖在該觀眾的拳頭關節上一起擺動、拍手、跳躍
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
// 頭肩剪影與手燈共用同一份 handLocal()，確保每一根手燈的握把都精準插在該觀眾自己的拳頭裡
const CROWD = /* glsl */`
  uniform vec3 uPal[8];
  uniform float uNCol, uColIdx, uSwing, uAmp, uRaise, uJump, uClap, uClapPulse, uStand;
  vec3 palAt(float i) {
    int k = int(mod(i + .5, uNCol));
    vec3 c = uPal[0];
    for (int j = 1; j < 8; j++) if (j == k) c = uPal[j];
    return c;
  }
  float bounce(float ph) { return uJump * abs(sin((uSwing + ph * .12) * 3.14159265)); }
  // 右手為主（約 80% 右手、20% 左手），自然如真實演唱會現場
  float handSide(float ph) { return ph > .2 ? 1.0 : -1.0; }
  // 拳頭在人物局部座標（公尺，頭頂 y = .69、肩膀 y = .32）的精準位置；頭肩著色器與手燈著色器共用
  vec2 handLocal(float ph, float lit) {
    float side = handSide(ph);
    float sw = sin(uSwing * 3.14159265 + ph * .5);
    // 日本演唱會真實應援高度：平常胸前～耳際（不擋後方視線），大合唱時自然舉到頭頂旁
    float lift = uRaise * mix(.14, .22, uStand) + (lit - .5) * .05;
    float waveX = side * (.245 + .018 * uRaise - .022 * sw * uAmp);
    float waveY = .45 + lift + sw * uAmp * .075;
    float open = uClap * (1.0 - uClapPulse);
    float clapX = side * (.055 + open * .105);
    float clapY = .46 + open * .025;
    return mix(vec2(waveX, waveY), vec2(clapX, clapY), uClap);
  }
`;

// 場館頁：轉向鏡頭的水平方向（R）、這個人面向舞台的方向（F）、頭頂高度；uSkipA/B 隱藏自己與並排比較座位
const BILL = /* glsl */`
  attribute vec2 aMeta;
  uniform vec3 uSkipA, uSkipB;
  vec3 billR(vec3 p) { vec3 to = cameraPosition - p; vec2 h = normalize(vec2(to.z, -to.x) + 1e-5); return vec3(h.x, 0.0, h.y); }
  vec3 faceF() { return vec3(sin(aMeta.x), 0.0, cos(aMeta.x)); }
  float headTop() { return aMeta.y * mix(.74, 1.0, uStand); }   // 坐著頭頂約是身高的 74%
  float bodySize() { return aMeta.y / 1.65; }                   // 與 headGeoC 的 aSeed.w 一致，確保手燈與手臂 1:1 鎖合
  bool isSkipped(vec3 p) { vec3 dA = p - uSkipA, dB = p - uSkipB; return dot(dA, dA) < 0.04 || dot(dB, dB) < 0.04; }
`;

// 剪影的形狀（從背後看）：頭髮＋耳朵＋脖子＋斜肩＋開演時舉起握燈的手臂與拳頭。單位是公尺（再乘身材 size）
// 遮擋計算（shared/venue.js 的 occlusion）用的是同一個輪廓：頭頂 y = .69、肩膀以上半寬 .105，改髮型不能超出也不能縮小
const BODY = /* glsl */`
  float sdE(vec2 p, vec2 r) { return (length(p / r) - 1.0) * min(r.x, r.y); }
  float sdR(vec2 p, vec2 b, float r) { vec2 q = abs(p) - b + r; return length(max(q, 0.0)) + min(max(q.x, q.y), 0.0) - r; }
  float sdSeg(vec2 p, vec2 a, vec2 b) { vec2 pa = p - a, ba = b - a; float h = clamp(dot(pa, ba) / max(dot(ba, ba), 1e-5), 0.0, 1.0); return length(pa - ba * h); }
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
  // 漸細線段距離（讓上臂自然收細到前臂、手腕，近看比例修長真實不粗壯）
  float sdTaper(vec2 p, vec2 a, vec2 b, float ra, float rb) {
    vec2 pa = p - a, ba = b - a;
    float h = clamp(dot(pa, ba) / max(dot(ba, ba), 1e-5), 0.0, 1.0);
    return length(pa - ba * h) - mix(ra, rb, h);
  }
  // 單支手臂（漸細衣袖上臂＋自然微彎手肘＋修長前臂＋握緊手燈的拳頭＋握把尾端）
  float oneArmSd(vec2 p, float side, vec2 hand) {
    vec2 sh = vec2(side * .202, .312);
    float high = smoothstep(.46, .72, hand.y);
    vec2 mid = .5 * (sh + hand);
    vec2 elbow = mid + vec2(side * mix(.052, .022, high), -mix(.078, .03, high));
    float upper = sdTaper(p, sh, elbow, .032, .026);
    float fore = sdTaper(p, elbow, hand, .025, .018);
    float fist = sdE(p - hand, vec2(.022, .024));
    // 握把只從拳頭下方微微露出尾端，不往上冒出避免遠近看都像多了一根手指
    float gripTail = sdTaper(p, hand + vec2(-side * .002, -.036), hand + vec2(0.0, -.010), .010, .011);
    return min(min(smin(upper, fore, .014), fist), gripTail);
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

// 剪影：頭頂、肩膀與舉起握燈的手臂；開演時手燈光會真實照亮拳頭、前臂與側臉輪廓
export function headMaterial(U, { billboard = false, base = [.012, .014, .022], lit = null } = {}) {
  const v3 = c => `vec3(${c.map(v => v.toFixed(3)).join(", ")})`;
  // 擴大局部平面範圍以容納高舉的手臂與拳頭（x ∈ [-.42, .42]，y ∈ [-.02, 1.04]），原本頭頂 y=.69 位置完全不變
  const place = billboard ? /* glsl */`
        vec2 localP = vec2(position.x * .84, position.y * 1.06 + .51);
        vec2 o = localP * aSeed.w;
        vec3 b = aBase + vec3(0.0, headTop() - .69 * aSeed.w, 0.0);
        vec3 w = b + billR(b) * o.x + vec3(0.0, o.y, 0.0);`
    : /* glsl */`
        vec2 localP = vec2(position.x * .84, position.y * 1.06 + .51);
        vec3 w = aBase + vec3(localP, 0.0) * aSeed.w;`;
  return new ShaderMaterial({
    uniforms: U,
    vertexShader: /* glsl */`
      attribute vec3 aBase; attribute vec4 aSeed;
      varying vec2 vP; varying float vD; varying vec3 vCol; varying float vSeed; varying float vLit; varying vec3 vW;
      varying vec2 vHand;
      ${CROWD}
      ${billboard ? BILL : ""}
      void main() {
        ${billboard ? "if (isSkipped(aBase)) { gl_Position = vec4(2.0, 2.0, 2.0, 1.0); return; }" : ""}
        ${place}
        w.y += bounce(aSeed.x);
        vP = localP;
        vHand = handLocal(aSeed.x, aSeed.z);
        vCol = palAt(uColIdx + aSeed.y);
        vSeed = aSeed.x; vLit = aSeed.z; vW = w;
        vec4 mv = modelViewMatrix * vec4(w, 1.0); vD = -mv.z;
        gl_Position = projectionMatrix * mv;
      }`,
    fragmentShader: /* glsl */`
      varying vec2 vP; varying float vD; varying vec3 vCol; varying float vSeed; varying float vLit; varying vec3 vW;
      varying vec2 vHand;
      uniform float uHit, uBright, uWarmHeat, uBeamSweep, uStrobeK, uBlackout, uHdr${lit ? ", uHouse" : ""};
      uniform vec3 uStageCol;
      ${FOG}
      ${CROWD}
      ${BODY}
      ${lit ? DRESSED : ""}
      void main() {
        float kind = hairKind(vSeed);
        float hair = hairSd(vP, kind, vSeed), skin = skinSd(vP, kind), torso = torsoSd(vP, vLit);
        float body = min(min(hair, skin), torso);
        // 舉手握燈手臂：場燈熄掉開演時平滑升起，待機開燈時放下不干擾座位遮擋畫面
        float armShow = ${lit ? "1.0 - smoothstep(.35, .85, uHouse)" : "1.0"};
        float arm = 1.0;
        if (armShow > .02) {
          float side = handSide(vSeed);
          vec2 restHand = vec2(side * .24, .18);
          vec2 curHand = mix(restHand, vHand, armShow);
          arm = oneArmSd(vP, side, curHand);
          // 拍手時另一隻手也舉起來合掌
          if (uClap > .05) {
            vec2 otherHand = mix(vec2(-side * .24, .18), vec2(-vHand.x, vHand.y), uClap * armShow);
            arm = min(arm, oneArmSd(vP, -side, otherHand));
          }
        }
        float d = smin(body, arm, .022);
        if (d > 0.0) discard;
        // 勾邊：頭頂、肩膀上緣與手臂外側輪廓
        float edge = smoothstep(.5, .7, vP.y) + .5 * smoothstep(.18, .3, vP.y) * smoothstep(.4, .33, vP.y);
        float rim = smoothstep(-.03, 0.0, d) * edge;
        float topEdge = smoothstep(-.045, 0.0, d) * smoothstep(.35, .69, vP.y);
        // 1. 自己手燈照亮拳頭邊緣與側臉輪廓（僅勾勒外緣，避免手臂中間泛成實心亮塊）
        float nearHand = exp(-length(vP - vHand) * 16.0) * armShow;
        float outlineRim = smoothstep(-.018, 0.0, d);
        vec3 glow = vCol * (rim * (.16 + uRaise * .26 + uHit * .1) + nearHand * (.34 + uHit * .18) * outlineRim) * uBright * fogK(vD);
        // 2. 舞台光與暖鎢絲盲閃掃過全場觀眾席頭頂、肩膀與手臂最外緣輪廓線
        float live = (1.0 - uBlackout)${lit ? " * (1.0 - uHouse)" : ""};
        float closeGuard = smoothstep(0.6, 2.2, vD);
        float wv = 0.5 + 0.5 * sin(vW.x * 0.085 + vW.z * 0.04 - uBeamSweep * 1.6);
        float wave = wv * wv * wv * wv;
        float stageFade = exp(-max(0.0, vW.z + 40.0) * 0.0085);
        float armRim = smoothstep(-.014, 0.0, arm) * step(arm, body + .01) * .32 * (0.35 + 0.65 * closeGuard);
        vec3 stageWash = uStageCol * (topEdge + armRim) * (0.12 + 0.32 * wave + uHit * 0.12) * stageFade;
        vec3 warmWash = vec3(1.0, 0.64, 0.24) * ((topEdge + armRim * .45) * 0.38 + rim * 0.14) * uWarmHeat * (0.45 + 0.55 * stageFade) * (0.28 + 0.72 * closeGuard);
        vec3 strobeRim = vec3(0.92, 0.96, 1.0) * (topEdge + armRim) * uStrobeK * 0.52;
        vec3 col = ${v3(base)} + glow + (stageWash + warmWash + strobeRim) * live;
        ${lit ? `if (uHouse > 0.0) { vec3 dr = body < arm ? dressed(vP, kind, hair, skin, torso, vSeed, vLit, vD, ${v3(lit)}) : vec3(.10, .11, .14); col = mix(col, dr, uHouse); }` : ""}
        if (uHdr > 0.5) col = pow(max(col, vec3(1e-5)), vec3(2.2));
        gl_FragColor = vec4(col, 1.0);
      }`
  });
}

// 手燈：握柄底端精準鎖在人物自己的拳頭關節（handLocal）上，以手腕為支點前後自然揮舞；拍手時跟著雙手合到胸前
// 近距離維持真實 1:1 尺寸（不飄高、不脫手），遠距離以燈管中心適度放大維持萬人星海閃耀感
export function stickMaterial(U, { billboard = false, near = [9, 16] } = {}) {
  const place = billboard ? /* glsl */`
        float sz = bodySize();
        vec3 bodyB = aBase + vec3(0.0, headTop() - .69 * sz, 0.0);
        vec3 R = billR(bodyB), F = faceF();
        vec2 hand = handLocal(aSeed.x, aSeed.z);
        // 握柄支點：緊貼在該觀眾自己的拳頭上（極小前偏移 2cm，就算離鏡頭只有 0.9m 也嚴格鎖死在掌心不脫位）
        vec3 grip = bodyB + R * (hand.x * sz) + vec3(0.0, hand.y * sz + bounce(aSeed.x), 0.0) + F * (.02 * sz);
        // 以手腕為軸自然前後揮舞＋微向外斜；拍手時往中間微傾
        float tilt = side * (.10 + open * .22);
        vec3 axis = normalize(R * sin(tilt) + vec3(0.0, cos(a) * cos(tilt), 0.0) + F * sin(a));
        // 24m 內嚴格 1:1 握在手裡；遠處看台以燈管中段為中心適度放大（不往上拉離拳頭）
        float distC = distance(cameraPosition, grip);
        float growX = max(1.0, distC / 24.0);
        float growY = max(1.0, distC / 34.0);
        float stickLen = sz * (.90 + aSeed.z * .14);
        float my = mix(m.y, (m.y - .13) * growY + .13, step(1.001, growY));
        vec3 w = grip + R * (m.x * stickLen * growX) + axis * (my * stickLen);`
    : /* glsl */`
        vec2 hand = handLocal(aSeed.x, aSeed.z);
        float tilt = side * (.12 + open * .22);
        vec3 axis = normalize(vec3(sin(tilt), cos(a) * cos(tilt), -sin(a)));
        vec3 grip = aBase + vec3(hand.x * aSeed.w, hand.y * aSeed.w + bounce(aSeed.x), 0.0);
        vec3 w = grip + vec3(m.x * aSeed.w, 0.0, 0.0) + axis * (m.y * aSeed.w);`;
  const far = billboard ? " varying float vFar;" : "";
  return new ShaderMaterial({
    uniforms: U, transparent: true, depthWrite: false, blending: AdditiveBlending,
    vertexShader: /* glsl */`
      attribute vec3 aBase; attribute vec4 aSeed;
      uniform float uBright;
      varying vec2 vM; varying vec3 vCol; varying float vA;${far}
      const vec2 SIZE = vec2(.36, .36);
      ${FOG}
      ${CROWD}
      ${billboard ? BILL : ""}
      void main() {
        ${billboard ? "if (isSkipped(aBase)) { gl_Position = vec4(2.0, 2.0, 2.0, 1.0); return; }" : ""}
        vec2 m = vec2(position.x, position.y + .5) * SIZE;
        vM = m;
        float free = 1.0 - uClap;
        float a = (uAmp * sin(uSwing * 3.14159265 + aSeed.x * .5) + .18 + (aSeed.x - .5) * .18) * free;
        float side = handSide(aSeed.x);
        float open = uClap * (1.0 - uClapPulse);
        ${place}
        vec4 mv = modelViewMatrix * vec4(w, 1.0);
        float d = -mv.z;
        gl_Position = projectionMatrix * mv;
        vCol = palAt(uColIdx + aSeed.y);
        ${billboard ? "vFar = smoothstep(20.0, 95.0, d);" : ""}
        vA = ${billboard ? "pow(growX, -0.58) * mix(1.05, 0.92, smoothstep(20.0, 95.0, d)) *" : ""} mix(.3, 1.0, fogK(d)) * mix(.38, 1.0, smoothstep(${near[0].toFixed(1)}, ${near[1].toFixed(1)}, d)) * (.58 + aSeed.z * .42) * uBright * (1.0 + uClapPulse * uClapPulse * uClap * .7);
      }`,
    fragmentShader: /* glsl */`
      varying vec2 vM; varying vec3 vCol; varying float vA;${far}
      uniform float uRaise, uHit, uHdr;
      void main() {
        // 燈管直接從拳頭上緣（y = .018 到 .218）亮起；四邊加柔邊衰減確保近看絕對不會出現方形截斷邊
        float boxFade = smoothstep(.18, .08, abs(vM.x)) * smoothstep(0.0, .022, vM.y) * smoothstep(.36, .235, vM.y);
        if (boxFade < .004) discard;
        vec2 q = vec2(abs(vM.x), max(0.0, max(.018 - vM.y, vM.y - .218)));
        float d = length(q);
        float core = smoothstep(.0155, .0075, d);
        float r = length(vM - vec2(0.0, .12));
        // 近處（vFar=0）光暈緊貼燈管表面，避免在隔壁人頭上糊出巨大白霧球；遠處（vFar=1）保留萬人星海擴散感
        float wideHalo = exp(-r * r * ${billboard ? "mix(540.0, 195.0, vFar)" : "420.0"}) * ${billboard ? "mix(.085, .28, vFar)" : ".14"};
        float tightHalo = exp(-d * d * ${billboard ? "mix(2100.0, 820.0, vFar)" : "1400.0"}) * ${billboard ? "mix(.24, .26, vFar)" : ".25"};
        float halo = (wideHalo + tightHalo) * boxFade;
        // 純白色手燈能量略微收斂，避免比彩色手燈顯得粗胖刺眼
        float whiteDamp = mix(1.0, 0.70, smoothstep(0.75, 0.95, min(vCol.r, min(vCol.g, vCol.b))));
        float a = (core * .92 + halo) * vA * whiteDamp * (.42 + uRaise * .24 + uHit * .2);
        if (a < .004) discard;
        vec3 col = mix(vCol, vec3(1.0), core * ${billboard ? ".34" : ".42"});
        if (uHdr > 0.5) { col = pow(max(col, vec3(1e-5)), vec3(1.75)) * (0.95 + core * 0.34 * ${billboard ? "smoothstep(0.0, 0.25, vFar)" : "1.0"}); a *= 0.84; }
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
