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
// 場館頁：轉向鏡頭的水平方向（R）、這個人面向舞台的方向（F）、頭頂高度
const BILL = /* glsl */`
  attribute vec2 aMeta;
  vec3 billR(vec3 p) { vec3 to = cameraPosition - p; vec2 h = normalize(vec2(to.z, -to.x) + 1e-5); return vec3(h.x, 0.0, h.y); }
  vec3 faceF() { return vec3(sin(aMeta.x), 0.0, cos(aMeta.x)); }
  float headTop() { return aMeta.y * mix(.74, 1.0, uStand); }   // 坐著頭頂約是身高的 74%
`;

// 剪影：頭＋肩；頭頂和肩膀上緣被自己手燈的顏色勾一條邊。base 是剪影的顏色；lit 是場燈亮著時的顏色（場館頁，跟著 uHouse 變）
export function headMaterial(U, { billboard = false, base = [.012, .014, .022], lit = null } = {}) {
  const v3 = c => `vec3(${c.map(v => v.toFixed(3)).join(", ")})`;
  const baseCol = lit ? `mix(${v3(base)}, ${v3(lit)} * (.75 + .25 * vP.y), uHouse)` : v3(base);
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
      varying vec2 vP; varying float vD; varying vec3 vCol;
      ${CROWD}
      ${billboard ? BILL : ""}
      void main() {
        ${place}
        w.y += bounce(aSeed.x);
        vP = vec2(position.x * .62, position.y * .78 + .39);
        vCol = palAt(uColIdx + aSeed.y);
        vec4 mv = modelViewMatrix * vec4(w, 1.0); vD = -mv.z;
        gl_Position = projectionMatrix * mv;
      }`,
    fragmentShader: /* glsl */`
      varying vec2 vP; varying float vD; varying vec3 vCol;
      uniform float uRaise, uHit, uBright, uHouse;
      ${FOG}
      float sdE(vec2 p, vec2 r) { return (length(p / r) - 1.0) * min(r.x, r.y); }
      void main() {
        float head = sdE(vP - vec2(0.0, .56), vec2(.105, .13));
        float body = sdE(vP - vec2(0.0, .12), vec2(.27, .2));
        float d = min(head, body);
        if (d > 0.0) discard;
        float rim = smoothstep(-.03, 0.0, d) * smoothstep(.5, .7, vP.y);
        vec3 lit = vCol * rim * (.16 + uRaise * .3 + uHit * .1) * uBright * fogK(vD);
        gl_FragColor = vec4(${baseCol} + lit, 1.0);
      }`
  });
}

// 手燈：以手為支點「前後」擺（往舞台倒、再往回），跟著拍子；拍手時放到胸前，跟著拍子平順地一開一合，合起來那下亮一點
// 離鏡頭太近的淡掉（像相機的淺景深）；near 是開始淡掉的距離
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
  return new ShaderMaterial({
    uniforms: U, transparent: true, depthWrite: false, blending: AdditiveBlending,
    vertexShader: /* glsl */`
      attribute vec3 aBase; attribute vec4 aSeed;
      uniform float uAmp, uRaise, uBright;
      varying vec2 vM; varying vec3 vCol; varying float vA;
      const vec2 SIZE = vec2(.3, .36);
      ${FOG}
      ${CROWD}
      ${billboard ? BILL : ""}
      void main() {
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
        vA = ${billboard ? "inversesqrt(grow) * 1.3 *" : ""} mix(.3, 1.0, fogK(d)) * mix(.35, 1.0, smoothstep(${near[0].toFixed(1)}, ${near[1].toFixed(1)}, d)) * (.55 + aSeed.z * .45) * uBright * (1.0 + pow(uClapPulse, 6.0) * uClap * .7);
      }`,
    fragmentShader: /* glsl */`
      varying vec2 vM; varying vec3 vCol; varying float vA;
      uniform float uRaise, uHit;
      void main() {
        // 棒子：從看台看過去只剩一小截發光的棒子＋一團圓圓的光
        vec2 q = vec2(abs(vM.x), max(0.0, max(.07 - vM.y, vM.y - .23)));
        float d = length(q);
        float core = smoothstep(.026, .014, d);
        float r = length(vM - vec2(0.0, .16));
        float halo = exp(-r * r * 110.0) * .5 + exp(-d * d * 500.0) * .35;
        float a = (core * .9 + halo) * vA * (.4 + uRaise * .25 + uHit * .2);
        if (a < .004) discard;
        gl_FragColor = vec4(mix(vCol, vec3(1.0), core * .45), a);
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
