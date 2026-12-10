// 沉浸模式的 3D 場館（設計見 docs/immersive-mode.md）
// 打包：cd tools/stage3d && npm run build → assets/stage3d.js
//
// 透視規則（避免奇怪的透視）：
// 1. 攝影機永遠不俯仰、不翻滾，只看正前方（-Z）。畫面構圖靠「鏡頭位移」（非對稱視錐）完成，直線永遠是直的。
// 2. 舞台大螢幕和視線垂直，所以網頁上的 YouTube 影片（平的 DOM）疊上去完全不會梯形變形。
// 3. 「視窗投影」：瀏覽器畫面就是螢幕那個深度的一扇窗。攝影機為了視差稍微移動時，跟著改視錐，
//    螢幕那個深度的東西永遠釘在原位（跟 DOM 影片對齊），比較近的觀眾移動得多、比較遠的移動得少。
// 4. 鏡頭焦距用畫面對角線算（約等於 35mm 鏡頭），直拿、橫拿、寬螢幕的透視強度都差不多。
import {
  WebGLRenderer, Scene, PerspectiveCamera, Mesh, Group, Vector3,
  PlaneGeometry, BoxGeometry, MeshBasicMaterial, ShaderMaterial, AdditiveBlending
} from "three";
import { createUniforms, setPenUniforms, applyShowState } from "./fx/common.js";
import { lipMaterial, parMaterial, wallMaterial } from "./fx/led.js";
import { createFlames, applyFire } from "./fx/fire.js";
import { createBeams } from "./fx/beams.js";
import { crowdGeo, headMaterial, stickMaterial, bokehMaterial } from "./fx/penlights.js";

const SCREEN_W = 16;        // 舞台大螢幕寬 16 公尺（16:9）
const LENS = 0.78;          // 攝影機到畫面的距離＝畫面對角線 × LENS（像素），約 35mm 鏡頭
const GROUND = 0x05060a;    // 場館黑

export function createVenue(canvas, { mobile = false } = {}) {
  const renderer = new WebGLRenderer({ canvas, antialias: !mobile, alpha: false, powerPreference: "high-performance" });
  renderer.setClearColor(GROUND, 1);
  renderer.setPixelRatio(Math.min(devicePixelRatio || 1, mobile ? 1.25 : 1.75));
  const scene = new Scene();
  const camera = new PerspectiveCamera(40, 1, .3, 400);

  // 所有材質共用的數值，每一幀改這裡就好（fx/common.js）
  const U = createUniforms();

  // ── 舞台硬體：深色、不受光的材質（場館裡只看得到輪廓） ──
  // 參考 Ado 的現場（日產體育場、埼玉超級競技場、K-Arena 橫濱）：上下兩層舞台（Ado 在上層、樂團在下層兩側），
  // 主螢幕兩側是一片片高低錯落的 LED 板，上層平台前緣一排燈頭往上打交叉光束，高潮時舞台頂上噴火柱
  const dark = new MeshBasicMaterial({ color: 0x0a0c13 });
  const darker = new MeshBasicMaterial({ color: 0x06070c });
  const stage = new Group();
  scene.add(stage);
  const box = (w, h, d, m) => { const o = new Mesh(new BoxGeometry(w, h, d), m); stage.add(o); return o; };
  const deck = box(34, 1, 6, dark);                       // 下層主舞台（樂團）
  const riser = box(SCREEN_W + 3, 1, 2.6, darker);        // 上層平台：Ado 站的地方，就在螢幕正下方
  const bands = [-1, 1].map(() => box(6, .6, 3, darker)); // 下層兩側的樂團平台
  // 舞台前緣 LED 燈條（fx/led.js）
  const lipMat = lipMaterial(U);
  const lip = box(34, .09, .06, lipMat);                  // 下層舞台前緣
  const lip2 = box(SCREEN_W + 3, .07, .06, lipMat);       // 上層平台前緣
  const truss = box(38, .45, .45, darker);                // 螢幕上方的燈架
  const bezel = [0, 1, 2, 3].map(() => box(1, 1, .25, darker)); // 螢幕外框

  // 上層平台正面的一排圓形 LED 燈（像日產體育場舞台前那排），每拍單雙號輪流亮
  const parN = mobile ? 6 : 8;
  const parMat = parMaterial(U, parN, [SCREEN_W + 3, .9]);
  const pars = new Mesh(new PlaneGeometry(1, 1), parMat);
  stage.add(pars);

  // 主螢幕兩側的 LED 板：高低、寬窄、前後都錯開（埼玉那種一片一片的直立板），整面牆共用一個畫面
  // 畫面三種輪流慢慢換：流動的色帶、從螢幕中心往外擴的光圈（日出）、往上捲的橫條
  const wallMat = wallMaterial(U);
  // 每邊 5 片：[寬, 高出螢幕頂多少, 往後退多少]
  const PANELS = [[1.6, 1.2, 0], [2.6, 3.2, .5], [1.1, .4, .2], [3.2, 2.2, .8], [2.0, 4.2, .4]];
  const walls = [-1, 1].flatMap(side => PANELS.map((p, j) => { const m = new Mesh(new PlaneGeometry(1, 1), wallMat); m.userData = { side, j }; stage.add(m); return m; }));

  // 舞台上的橫向光暈（K-Arena 那條橫過整個舞台的光）
  const flareMat = new ShaderMaterial({
    uniforms: U, transparent: true, depthWrite: false, blending: AdditiveBlending,
    vertexShader: /* glsl */`varying vec2 vP; void main() { vP = position.xy; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }`,
    fragmentShader: /* glsl */`
      varying vec2 vP; uniform vec3 uC1; uniform float uHit, uRaise, uFireK;
      void main() {
        float core = exp(-abs(vP.y) * 45.0) * exp(-abs(vP.x) * .07);
        float a = (exp(-abs(vP.y) * 8.0) * exp(-abs(vP.x) * .045) * .55 + core) * (.12 + uHit * .4 + uRaise * .2 + uFireK * .3);
        gl_FragColor = vec4(mix(uC1, vec3(1.0), .55 + core * .45), a);
      }`
  });
  const flare = new Mesh(new PlaneGeometry(90, 3), flareMat);
  stage.add(flare);

  // 火柱：副歌高潮時從 LED 板頂上和上層平台兩端一起往上噴（日產體育場那種），fire() 觸發
  const flames = createFlames(U, 6);
  flames.forEach(f => stage.add(f));
  let fireAt = -99, lastT = 0;

  // 螢幕背後透出的光（加法混色，顏色跟手燈）
  const glowMat = new ShaderMaterial({
    uniforms: { ...U, uHalf: { value: [8, 4.5] } },
    transparent: true, depthWrite: false, blending: AdditiveBlending,
    vertexShader: /* glsl */`
      varying vec2 vP;
      uniform vec2 uHalf;
      void main() { vP = position.xy; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }`,
    fragmentShader: /* glsl */`
      varying vec2 vP;
      uniform vec2 uHalf; uniform vec3 uC1, uC2; uniform float uHit, uRaise;
      void main() {
        vec2 q = max(abs(vP) - uHalf, 0.0);
        float d = length(q);
        float g = exp(-d * .5) * (.2 + uHit * .22) * (1.0 - uRaise * .55);
        vec3 c = mix(uC1, uC2, smoothstep(-uHalf.x, uHalf.x, vP.x) * .5);
        gl_FragColor = vec4(c, g);
      }`
  });
  const glow = new Mesh(new PlaneGeometry(60, 40), glowMat);
  stage.add(glow);

  // 舞台上方的光霧：從舞台往上淡掉的一層光
  const washMat = new ShaderMaterial({
    uniforms: U, transparent: true, depthWrite: false, blending: AdditiveBlending,
    vertexShader: /* glsl */`varying vec2 vUv; void main() { vUv = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }`,
    fragmentShader: /* glsl */`
      varying vec2 vUv; uniform vec3 uC1, uC2; uniform float uHit, uRaise;
      void main() {
        float a = pow(1.0 - vUv.y, 2.2) * (1.0 - pow(abs(vUv.x - .5) * 2.0, 3.0)) * (.07 + uHit * .06 + uRaise * .05);
        gl_FragColor = vec4(mix(uC1, uC2, vUv.x), a);
      }`
  });
  const wash = new Mesh(new PlaneGeometry(44, 10), washMat);
  stage.add(wash);

  // ── 燈光：圓錐＋邊緣淡出的著色器（不需要後製）。四種：
  //   truss 燈架上的燈往觀眾席掃；mh 上層平台前緣的燈頭往上打、一左一右交叉成 X；
  //   up 下層舞台前緣往上打的射燈；follow 場館兩側高處打向舞台的追蹤燈
  const NT = mobile ? 6 : 10, NM = mobile ? 6 : 10, NU = mobile ? 4 : 8;
  const BEAMS = createBeams(stage, U, { truss: NT, mh: NM, up: NU, follow: 2 });
  const beams = BEAMS.beams;

  // ── 觀眾：一人一個頭肩剪影＋一支手燈，全部用 instancing（一次畫完） ──
  const N = mobile ? 1200 : 2400;
  // aSeed：x 每個人的小偏差、y 顏色順位（鄰座交錯）、z 亮度偏差、w 身材
  const headGeo = crowdGeo({ aBase: 3, aSeed: 4 }, N);
  const stickGeo = crowdGeo({ aBase: 3, aSeed: 4 }, N);

  // 剪影＋手燈（fx/penlights.js）
  const headMat = headMaterial(U), stickMat = stickMaterial(U);
  const heads = new Mesh(headGeo, headMat), sticks = new Mesh(stickGeo, stickMat);
  heads.frustumCulled = sticks.frustumCulled = false;
  sticks.renderOrder = 2;
  scene.add(heads, sticks);

  // 身邊的手燈：離鏡頭幾公尺、對不到焦，糊成一團團圓圓的光斑（現場影片拍觀眾席時前景那種），只在畫面下緣兩側
  const NB = mobile ? 12 : 22;
  const bokehGeo = crowdGeo({ aBase: 3, aSeed: 4 }, NB);
  const bokehMat = bokehMaterial(U);
  const bokeh = new Mesh(bokehGeo, bokehMat);
  bokeh.frustumCulled = false; bokeh.renderOrder = 4;
  scene.add(bokeh);

  // ── 版面：從 DOM 上影片的位置推回 3D 世界 ──
  let L = null;                       // 目前的版面
  const cam = { x: 0, y: 0, tx: 0, ty: 0 };
  function layout(rect, vw, vh) {
    if (!rect || !rect.width || !vw || !vh) return;
    renderer.setSize(vw, vh, false);
    const k = SCREEN_W / rect.width;                         // 螢幕那個深度，每個 CSS 像素幾公尺
    const Dpx = Math.hypot(vw, vh) * LENS, D = Dpx * k;       // 攝影機到螢幕的距離
    const Xs = (rect.left + rect.width / 2 - vw / 2) * k;     // 世界座標：畫面中心在 (0, 0, -D)
    const Ys = (vh / 2 - rect.top - rect.height / 2) * k;
    const Hs = rect.height * k, top = Ys + Hs / 2, bottom = Ys - Hs / 2;
    // stageTop 上層平台（Ado）、deckTop 下層主舞台（樂團）、floor 觀眾席地板
    const stageTop = bottom - .45, deckTop = stageTop - .9, floor = deckTop - 1.3;
    L = { vw, vh, k, D, Dpx, Xs, Ys, Hs, top, bottom, stageTop, deckTop, floor, z: -D };
    cam.x = Xs; cam.y = Ys;                                  // 攝影機正對螢幕中心、眼睛在螢幕中間的高度（地平線落在螢幕中段）
    U.uCen.value = [Xs, Ys];

    // 舞台：上層平台在螢幕正下方（往前 2.6 公尺），下層主舞台再往觀眾那邊伸出到 6 公尺
    const RW = SCREEN_W + 3;
    deck.scale.set(1, deckTop - floor, 1); deck.position.set(Xs, (deckTop + floor) / 2, -D + 3);
    riser.scale.set(1, stageTop - deckTop, 1); riser.position.set(Xs, (stageTop + deckTop) / 2, -D + 1.3);
    bands.forEach((b, i) => b.position.set(Xs + (i ? 1 : -1) * (RW / 2 + 3.4), deckTop + .3, -D + 2.2));
    lip.position.set(Xs, deckTop, -D + 6);
    lip2.position.set(Xs, stageTop, -D + 2.6);
    pars.scale.set(RW, .9, 1); pars.position.set(Xs, (stageTop + deckTop) / 2, -D + 2.62);
    truss.position.set(Xs, top + 2.4, -D + 2);
    const bw = .35, z = -D - .02;
    bezel[0].scale.set(SCREEN_W + bw * 2, bw, 1); bezel[0].position.set(Xs, top + bw / 2, z);
    bezel[1].scale.set(SCREEN_W + bw * 2, bw, 1); bezel[1].position.set(Xs, bottom - bw / 2, z);
    bezel[2].scale.set(bw, Hs, 1); bezel[2].position.set(Xs - SCREEN_W / 2 - bw / 2, Ys, z);
    bezel[3].scale.set(bw, Hs, 1); bezel[3].position.set(Xs + SCREEN_W / 2 + bw / 2, Ys, z);
    glow.position.set(Xs, Ys, -D - .3); glowMat.uniforms.uHalf.value = [SCREEN_W / 2, Hs / 2];
    wash.position.set(Xs, stageTop + 5, -D - .2);
    flare.position.set(Xs, stageTop + .08, -D + 2.4);
    // LED 板：從螢幕外框往外排，片和片之間留 30 公分縫；板子底部藏在上層平台後面
    walls.forEach(m => {
      const { side, j } = m.userData;
      let x = SCREEN_W / 2 + bw + .5;
      for (let q = 0; q < j; q++) x += PANELS[q][0] + .3;
      const [w, up, back] = PANELS[j], y0 = deckTop, y1 = top + up;
      m.scale.set(w, y1 - y0, 1);
      m.position.set(Xs + side * (x + w / 2), (y0 + y1) / 2, -D - .5 - back);
    });
    // 火柱：兩側樂團平台的兩端（每邊兩支，要在畫面裡看得到）＋上層平台兩端
    const bx = RW / 2 + 3.4;
    const spots = [[-bx - 2.4, 0], [-bx + 2.4, 0], [bx - 2.4, 0], [bx + 2.4, 0], [-RW / 2 + .6, 1], [RW / 2 - .6, 1]];
    flames.forEach((f, i) => {
      const [x, up] = spots[i];
      f.position.set(Xs + x, up ? stageTop : deckTop + .6, -D + (up ? 2.2 : 3.4));
      f.scale.set(up ? 1.2 : 1.6, up ? 5 : 7, 1);
    });
    beams.forEach(b => {
      const { kind, i, n } = b.userData;
      if (kind === "truss") b.position.set(Xs + (i - (n - 1) / 2) * (34 / n), top + 2.2, -D + 2);
      else if (kind === "mh") b.position.set(Xs + (i - (n - 1) / 2) * ((RW - 1.2) / (n - 1)), stageTop + .25, -D + 2.3);
      else if (kind === "up") b.position.set(Xs + (i - (n - 1) / 2) * (31 / n), deckTop + .1, -D + 5.7);
      else b.position.set(Xs + (i ? 1 : -1) * 30, top + 7, -D * .25);
    });
    BEAMS.placeLenses();
    U.uFog.value = 1.5 / D;                                   // 霧跟距離成比例，不同裝置看起來一樣深

    // 觀眾：一排一排站好（排距 62 公分、座位 50 公分，隔排錯開半個位子），每排寬度剛好蓋滿看得到的範圍（再多一點給視差）
    // 你坐在看台：最近的觀眾也在 1/3 距離外（太近的手燈會變成一條條大光棒）
    // 顏色順位＝排＋座位：兩色時像棋盤一樣鄰座交錯，三色以上斜斜地輪
    const zFar = -(D - 6), zNear = -Math.max(8, D * .32), half = vw / 2 / Dpx, ROW = .62, SEAT = .5;
    const hb = headGeo.attributes.aBase.array, hs = headGeo.attributes.aSeed.array;
    const sb = stickGeo.attributes.aBase.array, ss = stickGeo.attributes.aSeed.array;
    let seed = 7, i = 0;
    const rnd = () => (seed = (seed * 16807) % 2147483647) / 2147483647;
    for (let row = 0, z = zNear; z >= zFar && i < N; row++, z -= ROW) {
      const hw = -z * half + 2.2, seats = Math.floor(hw * 2 / SEAT), x0 = Xs - hw + (row % 2) * SEAT / 2;
      for (let seat = 0; seat < seats && i < N; seat++, i++) {
        const x = x0 + seat * SEAT + (rnd() - .5) * .12, zz = z + (rnd() - .5) * .16, size = .9 + rnd() * .22, ph = rnd();
        const fl = floor + (rnd() - .5) * .08, order = row + seat;
        hb.set([x, fl + 1.05 * size, zz], i * 3); hs.set([ph, order, rnd(), size], i * 4);
        sb.set([x + (seat % 2 ? -.2 : .2) * size, fl + (1.72 + rnd() * .2) * size, zz + .05], i * 3); ss.set([ph, order, rnd(), .7 + rnd() * .2], i * 4);
      }
    }
    headGeo.instanceCount = stickGeo.instanceCount = i;
    // 光斑：離鏡頭 3–6 公尺，貼著畫面下緣、偏左右兩邊（中間留給字幕）
    const bb = bokehGeo.attributes.aBase.array, bs = bokehGeo.attributes.aSeed.array, vhalf = vh / 2 / Dpx;
    for (let j = 0; j < NB; j++) {
      const d = 3 + rnd() * 3, side = j % 2 ? 1 : -1, hw = d * half;
      const x = Xs + side * hw * (.42 + rnd() * .62), y = Ys - d * vhalf * (.8 + rnd() * .3);
      bb.set([x, y, -d], j * 3); bs.set([rnd(), j, rnd(), .2 + rnd() * .22], j * 4);
    }
    bokehGeo.instanceCount = NB;
    [headGeo, stickGeo, bokehGeo].forEach(g => { g.attributes.aBase.needsUpdate = true; g.attributes.aSeed.needsUpdate = true; });
  }

  // 非對稱視錐：螢幕那個深度永遠對到瀏覽器畫面同一個位置（攝影機移動也一樣）
  function project(cx, cy) {
    const { vw, vh, k, D } = L, n = camera.near;
    const l = (-vw / 2 * k - cx) * n / D, r = (vw / 2 * k - cx) * n / D;
    const t = (vh / 2 * k - cy) * n / D, b = (-vh / 2 * k - cy) * n / D;
    camera.position.set(cx, cy, 0);
    camera.quaternion.identity();
    camera.projectionMatrix.makePerspective(l, r, t, b, n, camera.far);
    camera.projectionMatrixInverse.copy(camera.projectionMatrix).invert();
  }

  function setPen(cols) {
    const c = setPenUniforms(U, cols);
    lipMat.uniforms.uMono.value = new Set(c.map(x => x.toLowerCase())).size < 2 ? 1 : 0;
    BEAMS.setColors(c);
  }

  // 副歌高潮噴一次火柱（跟網站的彩帶同時）
  function fire() { fireAt = lastT; }

  // s：{ t 秒, swing 拍子（小數）, amp 擺幅, hit 重拍 0–1, raise 大合唱 0–1, px/py 游標 -1–1, still 減少動態,
  //      colIdx PenlightSync 現在的顏色順位, bright 亮度（安靜聽 0.5）, clap 拍手 0–1, clapPulse 拍手那一下 0–1, jump 跳躍高度（公尺） }
  function render(s) {
    if (!L) return;
    applyShowState(U, s);
    lastT = s.t;
    const life = s.t - fireAt, showFire = applyFire(U, life), fk = U.uFireK.value;
    // 視差：游標＋很慢的晃動，最多左右 0.9、上下 0.4 公尺；不俯仰、不轉
    const tx = s.still ? 0 : s.px * .9 + Math.sin(s.t * .11) * .35, ty = s.still ? 0 : -s.py * .4 + Math.sin(s.t * .07 + 1) * .15;
    cam.tx += (tx - cam.tx) * .04; cam.ty += (ty - cam.ty) * .04;
    // 燈光束（fx/beams.js）：追蹤燈從場館兩側高處打向舞台中間，慢慢游移
    BEAMS.update(s, {
      floorY: L.floor, fk,
      follow: (b, st, out) => out.set(L.Xs + Math.sin(st.t * .21 + b.userData.ph) * 3, L.stageTop + 1.6, -L.D + 3 + Math.sin(st.t * .17 + b.userData.ph) * .8)
    });
    flames.forEach(f => { f.visible = showFire; });
    project(L.Xs + cam.tx, L.Ys + cam.ty);
    renderer.render(scene, camera);
  }

  function dispose() {
    renderer.dispose();
    scene.traverse(o => { if (o.geometry) o.geometry.dispose(); if (o.material) o.material.dispose(); });
  }

  return { layout, render, setPen, fire, dispose, debug: { scene, camera, beams, get L() { return L; } } };
}
