// 電影級即時 HDR 泛光＋變形鏡頭橫向炫光（Dual-Kawase 4 階金字塔＋Anamorphic Streak）
// 不依賴外部後製套件：直接用 Three.js HalfFloatType RenderTarget，保留主螢幕 YouTube 挖洞透明通道（alpha = 0）
// 規則：
//   - 場燈全亮待機、並排比較（cmp）、效能階級 0 或軟體算圖（SwiftShader）時自動旁路，不拖慢 CI 或低階裝置
//   - 效能階級 2：4 階 Dual-Kawase Bloom ＋ 橫向變形鏡頭光條（Anamorphic Streak）＋ 鏡頭暗角
//   - 效能階級 1：3 階 Dual-Kawase Bloom（關閉橫向光條，省一半頻寬）
import {
  WebGLRenderTarget, OrthographicCamera, Scene, Mesh, BufferGeometry, Float32BufferAttribute,
  ShaderMaterial, HalfFloatType, UnsignedByteType, LinearFilter, ClampToEdgeWrapping, NoToneMapping,
  Vector2
} from "three";

// 全螢幕單一三角形（比 Quad 少一條對角線 seam，省頂點著色）
function fullTri() {
  const g = new BufferGeometry();
  g.setAttribute("position", new Float32BufferAttribute([-1, -1, 0, 3, -1, 0, -1, 3, 0], 3));
  g.setAttribute("uv", new Float32BufferAttribute([0, 0, 2, 0, 0, 2], 2));
  return g;
}

const VERT = /* glsl */`
  varying vec2 vUv;
  void main() { vUv = uv; gl_Position = vec4(position.xy, 0.0, 1.0); }
`;

// 1. 高亮擷取（Soft-Knee Threshold）：只讓超過門檻的燈頭、光束核心、盲閃、雷射、火柱進泛光，保留高飽和色彩不灰化
const PREFILTER_FRAG = /* glsl */`
  uniform sampler2D tSrc;
  uniform vec2 uTexel;
  uniform float uThreshold, uKnee;
  varying vec2 vUv;
  vec3 sampleSafe(vec2 uv) {
    vec4 s = texture2D(tSrc, uv);
    // 挖洞（YouTube 透明處）不貢獻泛光，避免螢幕黑洞產生硬邊
    return min(s.rgb * s.a, vec3(14.0));
  }
  void main() {
    // 4-tap box filter 抑制細手燈／燈口閃爍（firefly suppression）
    vec3 c = (
      sampleSafe(vUv + uTexel * vec2(-0.5, -0.5)) +
      sampleSafe(vUv + uTexel * vec2( 0.5, -0.5)) +
      sampleSafe(vUv + uTexel * vec2(-0.5,  0.5)) +
      sampleSafe(vUv + uTexel * vec2( 0.5,  0.5))
    ) * 0.25;
    float br = max(c.r, max(c.g, c.b));
    float soft = clamp(br - uThreshold + uKnee, 0.0, 2.0 * uKnee);
    soft = (soft * soft) / max(4.0 * uKnee, 1e-4);
    float contrib = max(soft, br - uThreshold) / max(br, 1e-4);
    // 稍微拉高彩度，避免深藍／青／紅光泛開後褪色成灰白
    vec3 outC = c * max(0.0, contrib);
    float l = dot(outC, vec3(0.2126, 0.7152, 0.0722));
    outC = mix(vec3(l), outC, 1.18);
    gl_FragColor = vec4(max(outC, vec3(0.0)), 1.0);
  }
`;

// 2. Dual-Kawase 降採樣（5-tap）
const DOWN_FRAG = /* glsl */`
  uniform sampler2D tSrc;
  uniform vec2 uTexel;
  varying vec2 vUv;
  void main() {
    vec3 sum = texture2D(tSrc, vUv).rgb * 4.0;
    sum += texture2D(tSrc, vUv - uTexel).rgb;
    sum += texture2D(tSrc, vUv + uTexel).rgb;
    sum += texture2D(tSrc, vUv + vec2(uTexel.x, -uTexel.y)).rgb;
    sum += texture2D(tSrc, vUv + vec2(-uTexel.x, uTexel.y)).rgb;
    gl_FragColor = vec4(sum * 0.125, 1.0);
  }
`;

// 3. Dual-Kawase 升採樣（8-tap 柔滑疊回上一階）
const UP_FRAG = /* glsl */`
  uniform sampler2D tSrc;
  uniform sampler2D tPrev;
  uniform vec2 uTexel;
  uniform float uWeight;
  varying vec2 vUv;
  void main() {
    vec2 h = uTexel;
    vec3 sum = texture2D(tSrc, vUv + vec2(-h.x * 2.0, 0.0)).rgb;
    sum += texture2D(tSrc, vUv + vec2(-h.x,  h.y)).rgb * 2.0;
    sum += texture2D(tSrc, vUv + vec2(0.0,   h.y * 2.0)).rgb;
    sum += texture2D(tSrc, vUv + vec2( h.x,  h.y)).rgb * 2.0;
    sum += texture2D(tSrc, vUv + vec2( h.x * 2.0, 0.0)).rgb;
    sum += texture2D(tSrc, vUv + vec2( h.x, -h.y)).rgb * 2.0;
    sum += texture2D(tSrc, vUv + vec2(0.0,  -h.y * 2.0)).rgb;
    sum += texture2D(tSrc, vUv + vec2(-h.x, -h.y)).rgb * 2.0;
    vec3 prev = texture2D(tPrev, vUv).rgb;
    gl_FragColor = vec4(prev + (sum / 12.0) * uWeight, 1.0);
  }
`;

// 4. 水平變形鏡頭炫光條（Anamorphic Streak）：只抓超高亮度燈口、盲閃、雷射核心往左右拉出電影光絲
const STREAK_FRAG = /* glsl */`
  uniform sampler2D tSrc;
  uniform vec2 uTexel;
  uniform float uPass;
  varying vec2 vUv;
  void main() {
    float stepX = uTexel.x * (uPass < 0.5 ? 2.4 : 7.5);
    vec3 acc = vec3(0.0);
    float wSum = 0.0;
    for (int i = -4; i <= 4; i++) {
      float fi = float(i);
      float w = exp(-abs(fi) * 0.42);
      vec3 c = texture2D(tSrc, vUv + vec2(fi * stepX, 0.0)).rgb;
      if (uPass < 0.5) {
        float br = max(c.r, max(c.g, c.b));
        c *= smoothstep(0.65, 1.65, br);
      }
      acc += c * w;
      wSum += w;
    }
    gl_FragColor = vec4(acc / wSum, 1.0);
  }
`;

// 5. 最終合成：HDR Scene + Dual-Kawase Bloom + Anamorphic Streak → 保留彩度的電影曲線（AgX-style / ACES）→ sRGB
const COMPOSITE_FRAG = /* glsl */`
  uniform sampler2D tScene;
  uniform sampler2D tBloom;
  uniform sampler2D tStreak;
  uniform float uBloomStrength, uStreakStrength, uExposure, uVignette, uShow;
  varying vec2 vUv;

  // 近似 ACES Filmic，但在極高亮度藍／青／紅上稍微保留彩度（避免全變死白）
  vec3 filmic(vec3 x) {
    x *= uExposure;
    // 輕微色相保護：把極亮通道做柔和滾降
    vec3 a = x * (2.51 * x + 0.03);
    vec3 b = x * (2.43 * x + 0.59) + 0.14;
    vec3 mapped = clamp(a / b, 0.0, 1.0);
    // 在中間調以上補回一點飽和度，讓演唱會藍／紅／金光柱更有電光感
    float l = dot(mapped, vec3(0.2126, 0.7152, 0.0722));
    return clamp(mix(vec3(l), mapped, 1.0 + 0.14 * uShow), 0.0, 1.0);
  }

  void main() {
    vec4 sc = texture2D(tScene, vUv);
    vec3 bloom = texture2D(tBloom, vUv).rgb * uBloomStrength;
    vec3 streak = texture2D(tStreak, vUv).rgb * uStreakStrength;
    vec3 glow = bloom + streak;

    // 輕微電影暗角（只在開演時開啟，聚焦中央舞台與光束）
    vec2 q = vUv * 2.0 - 1.0;
    float vig = 1.0 - dot(q * vec2(0.85, 0.95), q * vec2(0.85, 0.95)) * uVignette * uShow;

    if (sc.a < 0.02) {
      // YouTube 挖洞區：保留 alpha = 0 讓底層影片完整顯示，同時把前景光束／薄霧與泛光以 premultiplied additive 疊在影片上
      vec3 spill = filmic(sc.rgb + glow * 0.42);
      gl_FragColor = vec4(spill, 1.0);
      #include <colorspace_fragment>
      gl_FragColor = vec4(gl_FragColor.rgb * 0.55, 0.0);
      return;
    }

    vec3 hdr = (sc.rgb + glow) * vig;
    vec3 col = filmic(hdr);
    gl_FragColor = vec4(col, sc.a);
    #include <colorspace_fragment>
  }
`;

export function createConcertBloom(renderer, { mobile = false } = {}) {
  const gl = renderer.getContext();
  const isWebGL2 = !!renderer.capabilities.isWebGL2;
  // 軟體算圖（CI SwiftShader）直接標為不可用，避免拖慢無頭測試
  let software = false;
  try {
    const dbg = gl.getExtension("WEBGL_debug_renderer_info");
    const ren = String(dbg ? gl.getParameter(dbg.UNMASKED_RENDERER_WEBGL) : gl.getParameter(gl.RENDERER) || "");
    software = /swiftshader|llvmpipe|software|mesa offscreen/i.test(ren);
  } catch {}
  const canHalfFloat = isWebGL2 && !!(gl.getExtension("EXT_color_buffer_half_float") || gl.getExtension("EXT_color_buffer_float"));
  const supported = !software && canHalfFloat;
  const rtType = canHalfFloat ? HalfFloatType : UnsignedByteType;
  let msaaSamples = 0;
  if (supported && !mobile && typeof gl.getInternalformatParameter === "function" && gl.RGBA16F) {
    try {
      const sArr = gl.getInternalformatParameter(gl.RENDERBUFFER, gl.RGBA16F, gl.SAMPLES);
      if (sArr && sArr.length && sArr[0] >= 2) msaaSamples = 2;
    } catch {}
  }
  const _sz = new Vector2();

  const cam = new OrthographicCamera(-1, 1, 1, -1, 0, 1);
  const quadScene = new Scene();
  const triGeo = fullTri();

  const preMat = new ShaderMaterial({
    uniforms: { tSrc: { value: null }, uTexel: { value: new Vector2() }, uThreshold: { value: 0.88 }, uKnee: { value: 0.36 } },
    vertexShader: VERT, fragmentShader: PREFILTER_FRAG, depthTest: false, depthWrite: false
  });
  const downMat = new ShaderMaterial({
    uniforms: { tSrc: { value: null }, uTexel: { value: new Vector2() } },
    vertexShader: VERT, fragmentShader: DOWN_FRAG, depthTest: false, depthWrite: false
  });
  const upMat = new ShaderMaterial({
    uniforms: { tSrc: { value: null }, tPrev: { value: null }, uTexel: { value: new Vector2() }, uWeight: { value: 0.85 } },
    vertexShader: VERT, fragmentShader: UP_FRAG, depthTest: false, depthWrite: false
  });
  const streakMat = new ShaderMaterial({
    uniforms: { tSrc: { value: null }, uTexel: { value: new Vector2() }, uPass: { value: 0 } },
    vertexShader: VERT, fragmentShader: STREAK_FRAG, depthTest: false, depthWrite: false
  });
  const compMat = new ShaderMaterial({
    uniforms: {
      tScene: { value: null }, tBloom: { value: null }, tStreak: { value: null },
      uBloomStrength: { value: 0.58 }, uStreakStrength: { value: 0.32 },
      uExposure: { value: 1.12 }, uVignette: { value: 0.14 }, uShow: { value: 1 }
    },
    vertexShader: VERT, fragmentShader: COMPOSITE_FRAG, depthTest: false, depthWrite: false
  });
  const quad = new Mesh(triGeo, compMat);
  quad.frustumCulled = false;
  quadScene.add(quad);

  let sceneRT = null, downRTs = [], upRTs = [], streakA = null, streakB = null;
  let curW = 0, curH = 0;

  function makeRT(w, h, opts = {}) {
    return new WebGLRenderTarget(Math.max(1, w), Math.max(1, h), {
      type: rtType, minFilter: LinearFilter, magFilter: LinearFilter,
      wrapS: ClampToEdgeWrapping, wrapT: ClampToEdgeWrapping,
      depthBuffer: !!opts.depth, stencilBuffer: false,
      samples: opts.samples || 0
    });
  }

  function ensureSize(w, h) {
    if (!supported) return;
    w = Math.max(2, Math.floor(w));
    h = Math.max(2, Math.floor(h));
    if (w === curW && h === curH && sceneRT) return;
    disposeRTs();
    curW = w; curH = h;
    // 桌機支援 RGBA16F MSAA 時開 2x 讓欄杆、桁架與遠景滑順，不支援或手機設 0 避免黑屏並省記憶體
    sceneRT = makeRT(w, h, { depth: true, samples: msaaSamples });
    downRTs = [];
    upRTs = [];
    let mw = Math.max(2, w >> 1), mh = Math.max(2, h >> 1);
    for (let i = 0; i < 4; i++) {
      downRTs.push(makeRT(mw, mh));
      if (i < 3) upRTs.push(makeRT(mw, mh));
      mw = Math.max(2, mw >> 1);
      mh = Math.max(2, mh >> 1);
    }
    const sw = Math.max(2, w >> 2), sh = Math.max(2, h >> 2);
    streakA = makeRT(sw, sh);
    streakB = makeRT(sw, sh);
  }

  function disposeRTs() {
    if (sceneRT) { sceneRT.dispose(); sceneRT = null; }
    downRTs.forEach(r => r.dispose()); downRTs = [];
    upRTs.forEach(r => r.dispose()); upRTs = [];
    if (streakA) { streakA.dispose(); streakA = null; }
    if (streakB) { streakB.dispose(); streakB = null; }
  }

  function render(scene, camera, { tier = 2, showK = 1, energy = 0.5, thermal = 0, strobe = 0 } = {}) {
    if (!supported || tier <= 0 || showK < 0.04) {
      renderer.render(scene, camera);
      return false;
    }
    const sz = renderer.getDrawingBufferSize(_sz);
    ensureSize(sz.x, sz.y);
    if (!sceneRT) { renderer.render(scene, camera); return false; }

    const prevTM = renderer.toneMapping;
    const prevAutoClear = renderer.autoClear;
    try {
      renderer.toneMapping = NoToneMapping;
      renderer.autoClear = true;

      // 1. 主場景渲染到 HDR HalfFloat RenderTarget
      renderer.setRenderTarget(sceneRT);
      renderer.render(scene, camera);

      // 2. 高亮擷取（1/2 解析度）
      quad.material = preMat;
      preMat.uniforms.tSrc.value = sceneRT.texture;
      preMat.uniforms.uTexel.value.set(1 / curW, 1 / curH);
      preMat.uniforms.uThreshold.value = 0.88 - 0.08 * Math.min(1, thermal + strobe * 0.5);
      renderer.setRenderTarget(downRTs[0]);
      renderer.render(quadScene, cam);

      // 3. Dual-Kawase 降採樣金字塔
      const levels = tier >= 2 ? 4 : 3;
      quad.material = downMat;
      for (let i = 1; i < levels; i++) {
        const prev = downRTs[i - 1];
        downMat.uniforms.tSrc.value = prev.texture;
        downMat.uniforms.uTexel.value.set(1 / prev.width, 1 / prev.height);
        renderer.setRenderTarget(downRTs[i]);
        renderer.render(quadScene, cam);
      }

      // 4. Dual-Kawase 升採樣疊加
      quad.material = upMat;
      let src = downRTs[levels - 1];
      for (let i = levels - 2; i >= 0; i--) {
        upMat.uniforms.tSrc.value = src.texture;
        upMat.uniforms.tPrev.value = downRTs[i].texture;
        upMat.uniforms.uTexel.value.set(1 / src.width, 1 / src.height);
        upMat.uniforms.uWeight.value = i === 0 ? 0.92 : 0.82;
        renderer.setRenderTarget(upRTs[i]);
        renderer.render(quadScene, cam);
        src = upRTs[i];
      }

      // 5. 橫向變形鏡頭炫光（Anamorphic Streak，tier 2 開啟）
      let streakTex = upRTs[0].texture;
      let streakAmt = 0;
      if (tier >= 2) {
        quad.material = streakMat;
        streakMat.uniforms.tSrc.value = downRTs[1].texture;
        streakMat.uniforms.uTexel.value.set(1 / downRTs[1].width, 1 / downRTs[1].height);
        streakMat.uniforms.uPass.value = 0;
        renderer.setRenderTarget(streakA);
        renderer.render(quadScene, cam);

        streakMat.uniforms.tSrc.value = streakA.texture;
        streakMat.uniforms.uTexel.value.set(1 / streakA.width, 1 / streakA.height);
        streakMat.uniforms.uPass.value = 1;
        renderer.setRenderTarget(streakB);
        renderer.render(quadScene, cam);
        streakTex = streakB.texture;
        streakAmt = (0.14 + energy * 0.09 + thermal * 0.14 + strobe * 0.16) * showK;
      }

      // 6. 最終電影色調合成輸出到螢幕（保留透明挖洞）
      quad.material = compMat;
      compMat.uniforms.tScene.value = sceneRT.texture;
      compMat.uniforms.tBloom.value = upRTs[0].texture;
      compMat.uniforms.tStreak.value = streakTex;
      compMat.uniforms.uBloomStrength.value = (0.26 + energy * 0.12 + thermal * 0.1 + strobe * 0.1) * showK;
      compMat.uniforms.uStreakStrength.value = streakAmt;
      compMat.uniforms.uShow.value = showK;
      renderer.setRenderTarget(null);
      renderer.render(quadScene, cam);
    } finally {
      renderer.setRenderTarget(null);
      renderer.toneMapping = prevTM;
      renderer.autoClear = prevAutoClear;
    }
    return true;
  }

  return {
    supported,
    render,
    resize(w, h) { if (curW && (w !== curW || h !== curH)) ensureSize(w, h); },
    dispose() {
      disposeRTs();
      triGeo.dispose();
      preMat.dispose(); downMat.dispose(); upMat.dispose(); streakMat.dispose(); compMat.dispose();
    }
  };
}
