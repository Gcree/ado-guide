// 火柱：副歌高潮時噴（沉浸模式和場館頁共用）。位置、大小由呼叫的人擺
import { Mesh, PlaneGeometry, ShaderMaterial, AdditiveBlending } from "three";

// n 支火柱（底部在原點、往上長 1 公尺，用 scale 調大小）；uS 讓每支錯開一點點噴
export function createFlames(U, n) {
  const flameGeo = new PlaneGeometry(1, 1); flameGeo.translate(0, .5, 0);
  return Array.from({ length: n }, (_, i) => {
    const m = new Mesh(flameGeo, new ShaderMaterial({
      uniforms: { ...U, uS: { value: i } }, transparent: true, depthWrite: false, blending: AdditiveBlending,
      vertexShader: /* glsl */`varying vec2 vUv; void main() { vUv = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }`,
      fragmentShader: /* glsl */`
        varying vec2 vUv; uniform float uFireT, uTime, uS;
        void main() {
          float life = uFireT - mod(uS, 3.0) * .07;               // 每支錯開一點點噴
          if (life < 0.0 || life > 2.2) discard;
          float h = smoothstep(0.0, .15, life) * (1.0 - smoothstep(1.0, 1.9, life));
          float y = vUv.y / max(h, .01);
          if (y > 1.0) discard;
          float n = sin(y * 11.0 - uTime * 18.0 + uS * 3.0) * .06 + sin(y * 27.0 - uTime * 29.0 + uS) * .03;
          float x = abs(vUv.x - .5 + n * y);
          float w = mix(.3, .03, pow(y, .8));
          float a = smoothstep(w, w * .25, x) * pow(1.0 - y, .5) * smoothstep(1.9, 1.2, life + y * .3);
          vec3 c = mix(vec3(1.0, .93, .72), vec3(1.0, .42, .08), smoothstep(.05, .55, y));
          c = mix(c, vec3(.75, .12, .02), smoothstep(.6, 1.0, y));
          gl_FragColor = vec4(c, a * .9);
        }`
    }));
    m.renderOrder = 3;
    return m;
  });
}

// 噴火後經過 life 秒，火光照亮場館的程度 0–1；寫進 U.uFireT、U.uFireK，回傳火柱該不該顯示
export function applyFire(U, life) {
  const fk = life >= 0 && life < 2.4 ? Math.min(1, life * 6) * (1 - Math.min(1, Math.max(0, (life - 1) / 1.3))) : 0;
  U.uFireT.value = life; U.uFireK.value = fk;
  return life >= 0 && life < 2.4;
}
