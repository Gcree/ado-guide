// 電影級即時 HDR 泛光＋變形鏡頭橫向炫光（Dual-Kawase 4 階金字塔＋Anamorphic Streak）
// 不依賴外部後製套件：直接用 Three.js HalfFloatType RenderTarget，保留主螢幕 YouTube 挖洞透明通道（alpha = 0）
// 規則：
//   - 場燈全亮待機、並排比較（cmp）、效能階級 0 或軟體算圖（SwiftShader）時自動旁路，不拖慢 CI 或低階裝置
//   - 效能階級 2：4 階 Dual-Kawase Bloom ＋ 橫向變形鏡頭光條（Anamorphic Streak）＋ 鏡頭暗角
//   - 效能階級 1：3 階 Dual-Kawase Bloom（關閉橫向光條，省一半頻寬）
//   - renderScale（0.65–1）：只縮小內部 RenderTarget，DOM canvas 尺寸不動；數值請分段給，每次換尺寸都要重建 RT
import {
  WebGLRenderTarget, OrthographicCamera, Scene, Mesh, BufferGeometry, Float32BufferAttribute,
  ShaderMaterial, HalfFloatType, UnsignedByteType, LinearFilter, ClampToEdgeWrapping, NoToneMapping,
  Vector2, Color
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

// 5. 最終合成：HDR Scene + Dual-Kawase Bloom + Anamorphic Streak + 舞台方向的 Mie 薄霧 → 保留彩度的電影曲線（AgX-style）→ sRGB → 底片顆粒／抗色帶
const COMPOSITE_FRAG = /* glsl */`
  uniform sampler2D tScene;
  uniform sampler2D tBloom;
  uniform sampler2D tStreak;
  uniform float uBloomStrength, uStreakStrength, uExposure, uVignette, uShow, uTime, uReduce;
  uniform vec2 uStageUv;
  uniform vec3 uHazeCol;
  uniform float uStageFacing, uHazeAmt, uAspect;
  varying vec2 vUv;

  // AgX 風格的保彩度高光滾降：亮部先沿著原本的色相變亮，只有疊了很多束的最核心才平順地褪成白
  float curve(float x) { return clamp(x * (2.51 * x + 0.03) / (x * (2.43 * x + 0.59) + 0.14), 0.0, 1.0); }
  vec3 filmic(vec3 x) {
    x = clamp(x * uExposure, 0.0, 64.0);
    float peak = max(max(x.r, max(x.g, x.b)), 1e-4);
    float tp = curve(peak);
    // 逐通道曲線（中間調跟原本一樣）混入保色相曲線：亮部的藍／青／紅／金不會歪色、也不會三個通道一起撞頂
    vec3 perCh = vec3(curve(x.r), curve(x.g), curve(x.b));
    vec3 col = mix(perCh, x / peak * tp, 0.55 * smoothstep(0.25, 1.4, peak));
    // 中高亮度補一點飽和度，越接近頂端補得越少，避免硬邊裁切
    float l = dot(col, vec3(0.2126, 0.7152, 0.0722));
    col = mix(vec3(l), col, 1.0 + 0.16 * uShow * (1.0 - tp * tp));
    // 以對數亮度（曝光檔數）決定褪白：約 1.3 檔開始、4 檔以上幾乎全白
    float white = smoothstep(1.3, 4.2, log2(peak));
    return clamp(mix(col, vec3(tp), white * 0.94), 0.0, 1.0);
  }

  // 三角分布雜訊（-1 到 1），每秒換 24 次，像底片顆粒
  float h12(vec2 p) {
    vec3 p3 = fract(vec3(p.xyx) * 0.1031);
    p3 += dot(p3, p3.yzx + 33.33);
    return fract((p3.x + p3.y) * p3.z);
  }
  float grain() {
    vec2 p = gl_FragCoord.xy + floor(uTime * 24.0) * vec2(5.3, 9.7);
    return h12(p) - h12(p + 47.13);
  }

  // 薄霧的前向散射：看向舞台時空氣微微發亮，離舞台光中心越遠越淡（Henyey-Greenstein 風格的寬緩衰減，沒有圓形邊界）
  // 乘上長寬比，光暈在畫面上是正圓；0.25 把正中央峰值壓在約 0.09，暗部保持深黑
  float hazeScatter() {
    vec2 d = (vUv - uStageUv) * vec2(uAspect, 1.0);
    float r2 = dot(d, d);
    return 0.25 * (0.045 / (0.14 + r2 * 2.2) + 0.022 / (0.55 + r2 * 0.8)) * uStageFacing * uHazeAmt * uShow;
  }

  void main() {
    vec4 sc = texture2D(tScene, vUv);
    vec3 bloom = texture2D(tBloom, vUv).rgb * uBloomStrength;
    vec3 streak = texture2D(tStreak, vUv).rgb * uStreakStrength;
    vec3 glow = bloom + streak;
    vec3 veil = uHazeCol * hazeScatter();

    // 輕微電影暗角（只在開演時開啟，聚焦中央舞台與光束）
    vec2 q = vUv * 2.0 - 1.0;
    float vig = 1.0 - dot(q * vec2(0.85, 0.95), q * vec2(0.85, 0.95)) * uVignette * uShow;

    if (sc.a < 0.02) {
      // YouTube 挖洞區：保留 alpha = 0 讓底層影片完整顯示，同時把前景光束／薄霧與泛光以 premultiplied additive 疊在影片上
      vec3 spill = filmic(sc.rgb + glow * 0.42 + veil * 0.25);
      gl_FragColor = vec4(spill, 1.0);
      #include <colorspace_fragment>
      gl_FragColor = vec4(gl_FragColor.rgb * 0.55, 0.0);
      return;
    }

    vec3 hdr = (sc.rgb + glow + veil) * vig;
    vec3 col = filmic(hdr);
    gl_FragColor = vec4(col, sc.a);
    #include <colorspace_fragment>
    // 顆粒加在 sRGB 輸出上才對得到 8-bit 色階；暗部色帶最明顯所以最強，減少動態時關掉
    if (uReduce < 0.5) {
      float luma = dot(gl_FragColor.rgb, vec3(0.2126, 0.7152, 0.0722));
      float amp = 0.009 * mix(1.0, 0.3, smoothstep(0.05, 0.6, luma)) * sc.a;
      gl_FragColor.rgb = clamp(gl_FragColor.rgb + grain() * amp, 0.0, 1.0);
    }
  }
`;

const HAZE_COL = new Color("#38b6ff");
const unit = v => Number.isFinite(v) ? Math.min(1, Math.max(0, v)) : 0;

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
      uExposure: { value: 1.12 }, uVignette: { value: 0.14 }, uShow: { value: 1 },
      uTime: { value: 0 }, uReduce: { value: 0 },
      uStageUv: { value: new Vector2(0.5, 0.5) }, uStageFacing: { value: 0 },
      uHazeCol: { value: HAZE_COL.clone() }, uHazeAmt: { value: 0 }, uAspect: { value: 1.6 }
    },
    vertexShader: VERT, fragmentShader: COMPOSITE_FRAG, depthTest: false, depthWrite: false
  });
  const quad = new Mesh(triGeo, compMat);
  quad.frustumCulled = false;
  quadScene.add(quad);

  let sceneRT = null, downRTs = [], upRTs = [], streakA = null, streakB = null;
  let curW = 0, curH = 0, scale = 1;   // curW／curH 是縮放後的 RT 尺寸

  function makeRT(w, h, opts = {}) {
    return new WebGLRenderTarget(Math.max(1, w), Math.max(1, h), {
      type: rtType, minFilter: LinearFilter, magFilter: LinearFilter,
      wrapS: ClampToEdgeWrapping, wrapT: ClampToEdgeWrapping,
      depthBuffer: !!opts.depth, stencilBuffer: false,
      samples: opts.samples || 0
    });
  }

  // 內部解析度倍率；下一次 render 才真的換尺寸
  function setScale(s) {
    if (Number.isFinite(s)) scale = Math.min(1, Math.max(0.65, s));
    return scale;
  }

  // w、h 是畫布的實際像素；縮放後的整數尺寸沒變就不重建
  function ensureSize(w, h) {
    if (!supported) return;
    w = Math.max(2, Math.round(w * scale));
    h = Math.max(2, Math.round(h * scale));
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

  // stageUv 舞台光中心的畫面座標（0–1，可超出畫面）、stageFacing 鏡頭朝向舞台 0–1、hazeCol 空氣染色、hazeAmt 薄霧量 0–1；沒給就沒有薄霧
  function render(scene, camera, { tier = 2, showK = 1, energy = 0.5, thermal = 0, strobe = 0, time = 0, reduce = false, renderScale, stageUv, stageFacing = 0, hazeCol, hazeAmt = 0 } = {}) {
    if (!supported || tier <= 0 || showK < 0.04) {
      renderer.render(scene, camera);
      return false;
    }
    setScale(renderScale);                                  // 沒給就沿用上次（預設 1），截圖時不會來回重建 RT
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
      compMat.uniforms.uTime.value = time % 60;             // 取餘數，開很久雜訊也不會掉精度
      compMat.uniforms.uReduce.value = reduce ? 1 : 0;
      // 舞台在鏡頭後方時投影座標可能是無限大：座標無效就不畫薄霧，避免 NaN 進到著色器
      const uvOk = !stageUv || (Number.isFinite(stageUv.x) && Number.isFinite(stageUv.y));
      if (stageUv && uvOk) compMat.uniforms.uStageUv.value.set(Math.min(5, Math.max(-4, stageUv.x)), Math.min(5, Math.max(-4, stageUv.y)));
      else compMat.uniforms.uStageUv.value.set(0.5, 0.5);
      compMat.uniforms.uStageFacing.value = uvOk ? unit(stageFacing) : 0;
      compMat.uniforms.uHazeCol.value.set(hazeCol ?? HAZE_COL);
      compMat.uniforms.uHazeAmt.value = unit(hazeAmt);
      compMat.uniforms.uAspect.value = curW / curH;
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
    setScale,
    resize(w, h) { if (sceneRT) ensureSize(w, h); },
    dispose() {
      disposeRTs();
      triGeo.dispose();
      preMat.dispose(); downMat.dispose(); upMat.dispose(); streakMat.dispose(); compMat.dispose();
    }
  };
}
