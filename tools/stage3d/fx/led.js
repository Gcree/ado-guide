// LED：舞台前緣燈條、上層平台正面的圓形燈、主螢幕兩側的 LED 板（沉浸模式和場館頁共用）
import { ShaderMaterial, AdditiveBlending, Color } from "three";

// 舞台前緣像素燈條矩陣（GLP X4 Bar 20 / JDC1 風格）：每 50 公分一顆獨立像素段，支援 5 種演出模式：
//   uBarMode: 0 流動手燈帶、1 紅白交錯斜向追逐（That Band 0:22）、2 Wings=2 中心對稱外擴波、3 JDC1 白熱爆閃條、4 黑場細紅餘光線（That Band 0:42）
export function lipMaterial(U) {
  return new ShaderMaterial({
    uniforms: {
      ...U,
      uMono: { value: 0 },
      uBarMode: { value: 0 },
      uBarAccent: { value: new Color("#eef6ff") },
      uBarHalfW: { value: 18 }
    },
    vertexShader: /* glsl */`varying float vX; void main() { vX = position.x; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }`,
    fragmentShader: /* glsl */`
      varying float vX;
      uniform vec3 uC1, uC2, uC3, uStageCol, uBarAccent;
      uniform float uTime, uSwing, uHit, uRaise, uMono, uBarMode, uBarHalfW, uStrobeK, uWarmHeat, uHouse, uBlackout, uHdr, uReduce;
      vec3 hue(float h) { return clamp(abs(mod(h * 6.0 + vec3(0.0, 4.0, 2.0), 6.0) - 3.0) - 1.0, 0.0, 1.0); }
      void main() {
        float t = uReduce > 0.5 ? 0.0 : uTime;
        float sw = uReduce > 0.5 ? 0.0 : uSwing;
        float seg = floor(vX / .5), f = fract(vX / .5);
        float gap = smoothstep(.0, .09, f) * smoothstep(1.0, .91, f);
        float nx = clamp(abs(vX) / max(uBarHalfW, 1.0), 0.0, 1.0);
        vec3 c; float lvl;
        if (uHouse > 0.85 || uBarMode < 0.5) {
          // 0. 經典流動手燈色帶（待機／抒情）
          float ph = fract(seg * .035 - t * .22);
          vec3 pen = ph < .3333 ? mix(uC1, uC2, ph * 3.0) : ph < .6667 ? mix(uC2, uC3, ph * 3.0 - 1.0) : mix(uC3, uC1, ph * 3.0 - 2.0);
          c = mix(pen, hue(fract(seg * .025 - t * .1)), uMono);
          float cs = .5 + .5 * sin(seg * .55 - t * 3.2);
          float cs2 = cs * cs;
          float chase = .55 + .45 * cs2 * cs2 * cs2;
          lvl = chase * (.45 + uHit * .55 + uRaise * .3) * (1.0 - uBlackout * .96);
        } else if (uBarMode > 3.5) {
          // 4. 硬黑場招牌細紅水平像素線（That Band 0:42）：全場漆黑只留幾段低調赤紅餘火
          float sparseSeg = step(0.55, fract(sin(seg * 12.9898) * 43758.5453));
          float pulse = 0.72 + 0.28 * sin(t * 2.4 + seg * 0.7);
          c = mix(uStageCol, vec3(1.0, 0.08, 0.12), 0.65);
          lvl = sparseSeg * pulse * 0.68;
        } else if (uBarMode < 1.5) {
          // 1. 紅白／主副色交錯像素追逐（That Band 0:22 舞台前緣條燈）
          float beatStep = floor(sw * 2.0);
          float alt = mod(seg + beatStep, 2.0);
          float activeCell = step(0.35, fract((seg * 0.22 - sw * 0.55)));
          c = mix(uStageCol * 1.2, uBarAccent * 1.15, alt);
          lvl = (0.28 + 0.95 * activeCell) * (0.65 + uHit * 0.55);
        } else if (uBarMode < 2.5) {
          // 2. grandMA3 Wings=2 中心對稱外擴像素波（從 Ado 籠子正前方往兩翼奔流）
          float ph = fract(sw * 0.5 - nx * 2.4);
          float wave = ph < 0.34 ? sin((ph / 0.34) * 3.14159265) : 0.0;
          c = mix(uStageCol * 1.25, uBarAccent * 1.25, wave * 0.72);
          lvl = 0.26 + wave * 1.15 + uHit * 0.38;
        } else {
          // 3. GLP JDC1 混合白熱頻閃條＋高飽和 RGB 底板
          float ph = fract(sw * 1.0 - nx * 3.0);
          float pulse = ph < 0.4 ? 1.0 : 0.28;
          c = mix(uStageCol * 1.25, vec3(1.18, 1.2, 1.25), clamp(uStrobeK * 0.92 + uWarmHeat * 0.25 + pulse * 0.35, 0.0, 1.0));
          lvl = (0.55 + pulse * 0.75 + uStrobeK * 1.35 + uHit * 0.45);
        }
        c = mix(c, vec3(1.0, 0.72, 0.34), uWarmHeat * 0.35 * (1.0 - step(3.5, uBarMode)));
        float gain = mix(min(1.0, lvl), min(2.4, lvl * 1.35), uHdr);
        gl_FragColor = vec4(c * gap * gain, 1.0);
        #include <colorspace_fragment>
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
        #include <colorspace_fragment>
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
