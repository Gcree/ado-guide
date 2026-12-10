// LED：舞台前緣燈條、上層平台正面的圓形燈、主螢幕兩側的 LED 板（沉浸模式和場館頁共用）
import { ShaderMaterial, AdditiveBlending } from "three";

// 舞台前緣 LED 燈條：一格一格 50 公分的燈，顏色沿著燈條流動循環（這首的手燈色；單色手燈的歌改成彩虹），重拍時整條亮一下
// 燈條要沿著本身的 x 軸擺（vX 是模型座標的 x）；uMono 1 = 彩虹
export function lipMaterial(U) {
  return new ShaderMaterial({
    uniforms: { ...U, uMono: { value: 0 } },
    vertexShader: /* glsl */`varying float vX; void main() { vX = position.x; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }`,
    fragmentShader: /* glsl */`
      varying float vX; uniform vec3 uC1, uC2, uC3; uniform float uTime, uHit, uRaise, uMono;
      vec3 hue(float h) { return clamp(abs(mod(h * 6.0 + vec3(0.0, 4.0, 2.0), 6.0) - 3.0) - 1.0, 0.0, 1.0); }
      void main() {
        float seg = floor(vX / .5), f = fract(vX / .5);
        float ph = fract(seg * .035 - uTime * .22);
        vec3 pen = ph < .3333 ? mix(uC1, uC2, ph * 3.0) : ph < .6667 ? mix(uC2, uC3, ph * 3.0 - 1.0) : mix(uC3, uC1, ph * 3.0 - 2.0);
        vec3 c = mix(pen, hue(fract(seg * .025 - uTime * .1)), uMono);
        float gap = smoothstep(.0, .08, f) * smoothstep(1.0, .92, f);
        float chase = .55 + .45 * pow(.5 + .5 * sin(seg * .55 - uTime * 3.2), 6.0);
        gl_FragColor = vec4(c * gap * chase * (.45 + uHit * .55 + uRaise * .3), 1.0);
      }`
  });
}

// 一排圓形 LED 燈（像日產體育場舞台前那排），每拍單雙號輪流亮。貼在 1×1 的平面上，n 顆、size 是實際寬高（公尺）
export function parMaterial(U, n, size) {
  return new ShaderMaterial({
    uniforms: { ...U, uN: { value: n }, uSize: { value: size } },
    transparent: true, depthWrite: false, blending: AdditiveBlending,
    vertexShader: /* glsl */`varying vec2 vUv; void main() { vUv = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }`,
    fragmentShader: /* glsl */`
      varying vec2 vUv; uniform vec3 uC1, uC2; uniform float uN, uSwing, uHit, uRaise, uFireK; uniform vec2 uSize;
      void main() {
        float x = vUv.x * uN, seg = floor(x);
        vec2 p = vec2((fract(x) - .5) * uSize.x / uN, (vUv.y - .5) * uSize.y);
        float r = length(p);
        vec2 h = fract(p / .055) - .5;                       // 燈面上一顆顆的 LED
        float dots = smoothstep(.5, .2, length(h));
        float disc = smoothstep(.3, .27, r);
        float on = mod(seg + floor(uSwing), 2.0);            // 每拍單雙號輪流
        float k = .22 + uHit * on * 1.1 + uRaise * .35 + uFireK * .6;
        vec3 c = mix(mod(seg, 2.0) < 1.0 ? uC1 : uC2, vec3(1.0), .25);
        float a = (disc * (.35 + .65 * dots) + exp(-r * r * 30.0) * .35) * k;
        gl_FragColor = vec4(c, a);
      }`
  });
}

// 主螢幕兩側的 LED 板：整面牆共用一個畫面（用世界座標算，uCen 是螢幕中心的 x、y）
// 畫面三種輪流慢慢換：流動的色帶、從螢幕中心往外擴的光圈（日出）、往上捲的橫條
export function wallMaterial(U) {
  return new ShaderMaterial({
    uniforms: U,
    vertexShader: /* glsl */`
      varying vec3 vW; varying vec2 vUv;
      void main() { vUv = uv; vW = (modelMatrix * vec4(position, 1.0)).xyz; gl_Position = projectionMatrix * viewMatrix * vec4(vW, 1.0); }`,
    fragmentShader: /* glsl */`
      varying vec3 vW; varying vec2 vUv;
      uniform vec3 uC1, uC2, uC3; uniform float uTime, uHit, uRaise, uFireK; uniform vec2 uCen;
      void main() {
        vec2 p = vW.xy - uCen;
        float led = smoothstep(.48, .22, length(fract(vW.xy / .13) - .5));
        float ph = uTime * .04 * 6.2832;
        float w1 = .5 + .5 * sin(ph), w2 = .5 + .5 * sin(ph + 2.094), w3 = .5 + .5 * sin(ph + 4.189);
        float m1 = .5 + .5 * sin(p.x * .32 - uTime * .9 + sin(p.y * .25 + uTime * .35) * 1.6);
        float m2 = .5 + .5 * sin(length(p * vec2(1.0, 1.25)) * .55 - uTime * 1.6);
        float m3 = smoothstep(.3, .7, fract(p.y * .22 - uTime * .35));
        float m = (m1 * w1 + m2 * w2 + m3 * w3) / (w1 + w2 + w3);
        vec3 c = mix(uC1, uC2, m);
        c = mix(c, uC3, smoothstep(.7, 1.0, m) * .5);
        c = mix(c, vec3(1.0, .96, .9), uRaise * .3);
        c = mix(c, vec3(1.0, .42, .1), uFireK * .55);
        float edge = min(min(vUv.x, 1.0 - vUv.x), min(vUv.y, 1.0 - vUv.y));
        float k = (.07 + m * .1 + uHit * .28 + uRaise * .28 + uFireK * .35) * (.25 + .75 * led) * smoothstep(0.0, .015, edge);
        gl_FragColor = vec4(c * k, 1.0);
      }`
  });
}

// 主螢幕兩旁的直式側螢幕：跟著主螢幕的顏色亮——這一句的手燈色（PenlightSync 的第 uColIdx 色）往上流成漸層，
// 重拍、大合唱更亮，噴火時偏橘；上面疊籠子特寫（mask：r 剪影、g 籠子欄杆、b 掃描線）。uLvl 是主螢幕現在的亮度（待機暗、開演開機）
export function sideScreenMaterial(U, mask) {
  return new ShaderMaterial({
    uniforms: { ...U, uMask: { value: mask }, uLvl: { value: 0.22 } },
    vertexShader: /* glsl */`varying vec2 vUv; void main() { vUv = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }`,
    fragmentShader: /* glsl */`
      varying vec2 vUv;
      uniform sampler2D uMask; uniform vec3 uPal[8], uC2; uniform float uNCol, uColIdx, uTime, uHit, uRaise, uFireK, uLvl;
      vec3 palAt(float i) {
        int k = int(mod(floor(i + .5), max(uNCol, 1.0)));
        vec3 c = uPal[0];
        for (int j = 1; j < 8; j++) if (j == k) c = uPal[j];
        return c;
      }
      void main() {
        vec4 m = texture2D(uMask, vUv);
        vec3 pen = palAt(uColIdx), pen2 = palAt(uColIdx + 1.0);
        float flow = .5 + .5 * sin(vUv.y * 5.0 - uTime * 1.4);
        vec3 bg = mix(pen, mix(pen2, uC2, .35), flow * .55);
        float glow = 1.0 - smoothstep(.05, .75, length((vUv - vec2(.5, .45)) * vec2(1.6, 1.0)));
        bg *= .35 + .65 * glow;
        bg = mix(bg, vec3(1.0, .96, .9), uRaise * .25);
        bg = mix(bg, vec3(1.0, .42, .1), uFireK * .5);
        float k = .55 + uHit * .45 + uRaise * .25 + uFireK * .3;
        vec3 c = bg * k;
        c = mix(c, vec3(.01, .015, .03), m.r);                       // 剪影
        c = mix(c, mix(vec3(.85, .9, 1.0), pen, .35), m.g * .7);      // 欄杆（擋在剪影前面）
        c *= 1.0 - m.b * .1;                                         // 掃描線
        gl_FragColor = vec4(c * uLvl, 1.0);
      }`
  });
}
