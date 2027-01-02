// 3D 場館頁（venue/<id>/）的 3D 場景：看台、地板、屋頂、end stage、籠子、螢幕；選位、鏡頭飛行、坐站視線高度
// 打包：cd tools/stage3d && npm run build → assets/venue3d.js（頁面腳本 js/venue-page.js 有 WebGL 才 import）
// 座位資料、距離角度都由頁面用 shared/venue.js 算好傳進來，這裡只畫和操作鏡頭。規劃見 docs/venue3d-plan.md 3.3、3.4
//
// 鏡頭兩種：
//   座位（seat）：眼睛釘在座位上，拖曳轉頭（以座位正前方為準水平 ±150°、上下 ±60°），滾輪／雙指只改視角（肉眼的範圍，不做望遠鏡）
//   俯瞰（over）：繞場館轉（OrbitControls），點座位飛過去
// 飛行：沿著場館中間上方的曲線，先拉高再降下來（不直線穿牆）；減少動態效果時直接切換
import {
  WebGLRenderer, Scene, PerspectiveCamera, Color, FogExp2, Mesh, Group, InstancedMesh, Object3D, Vector3, Vector2, Raycaster,
  BoxGeometry, PlaneGeometry, CylinderGeometry, ConeGeometry, BufferGeometry, InstancedBufferGeometry, InstancedBufferAttribute, Float32BufferAttribute,
  MeshLambertMaterial, MeshStandardMaterial, MeshBasicMaterial, MeshMatcapMaterial, ShaderMaterial, SpriteMaterial, Sprite,
  HemisphereLight, DirectionalLight, PointLight, CanvasTexture, Texture, RepeatWrapping, SRGBColorSpace, AdditiveBlending, NoBlending, DoubleSide, MathUtils, Matrix4, AgXToneMapping
} from "three";
import { OrbitControls } from "three/examples/jsm/controls/OrbitControls.js";
import LIGHTING from "../../shared/lighting.js";
import { createUniforms, setPenUniforms, applyShowState, GLOW, HDR_ADD, BEAM_GLSL } from "./fx/common.js";
import { createConcertBloom } from "./fx/bloom.js";
import { createVenueEnvMap } from "./fx/envmap.js";
import { lipMaterial, parMaterial } from "./fx/led.js";
import { createLedWall } from "./ledwall.js";
import { createFlames, applyFire } from "./fx/fire.js";
import { createBeams } from "./fx/beams.js";
import { createVenueFx } from "./fx/venue-fx.js";
import { createImmersion } from "./fx/immersion.js";
import { crowdGeo, headMaterial, stickMaterial } from "./fx/penlights.js";
import { buildVenueArch } from "./arch.js";
import { collectBowl, rowTreads } from "./bowl.js";
import { buildVenueFloor } from "./floor.js";
import { buildSectionSigns } from "./signs.js";
import { roofY as calcRoofY } from "./roof.js";
import { buildVenueShell } from "./shell.js";
import { buildBoards } from "./boards.js";
import { seatColorOf } from "./seatcolor.js";
import { createAdoModel, ADO_EYE_HEIGHT } from "./ado-model.js";

const PEN = ["#5d9dfe", "#5fd4ff", "#f2efe8", "#ff4a5a", "#ff7ab8", "#a374ff", "#ffd84a", "#4ee08a"];
// 樓層顏色：日本的場館寫 1F–4F；臺北大巨蛋照官方分層寫 B1（下層）、L2（中層）、L3（VIP）、L4、L5（上層）
const LEVEL_COLOR = { "1F": "#59647d", "2F": "#3f5f9e", "3F": "#4b4f93", "4F": "#5a4a8c", "5F": "#4b4f93", "6F": "#7a5288", BAL: "#7a5288", B1: "#59647d", L2: "#3f5f9e", L3: "#7a5288", L4: "#4b4f93", L5: "#5a4a8c" };
const PICKED = new Color("#f59e0b");
const HFOV = 60;          // 座位視角預設的水平視角：肉眼模式，約人眼舒服看的範圍（計劃書 2.2）
const HFOV_MIN = 28;      // 最多放大到「認真盯著看」，不做望遠鏡（Ado 的演唱會禁止帶望遠鏡）
const OVER_POS = new Vector3(46, 52, 78);
const OVER_TARGET = new Vector3(0, 4, -6);

// 固定硬體（欄杆、螢幕框、鋼索、監聽喇叭…）的批次繪製：同材質的一組零件合成一個 InstancedMesh（一次 draw call），不參與點選
const noRay = () => {};
const xform = new Object3D();
// 一個零件的矩陣：位置、尺寸（單位方塊縮放）、繞 y 轉、繞 x 轉
function partMatrix(x, y, z, sx = 1, sy = 1, sz = 1, ry = 0, rx = 0) {
  xform.position.set(x, y, z);
  xform.rotation.set(rx, ry, 0);
  xform.scale.set(sx, sy, sz);
  xform.updateMatrix();
  return xform.matrix.clone();
}
function addBatch(parent, geo, mat, mats) {
  if (!mats.length) return;
  const mesh = new InstancedMesh(geo, mat, mats.length);
  mats.forEach((m, i) => mesh.setMatrixAt(i, m));
  mesh.raycast = noRay;
  parent.add(mesh);
}

export function createVenue3D(container, { venue, prod, seats, targets, heights, screens, area, screenText = null, reduce = false, mobile = false, arrive = true, canvas: initCanvas = null, context: initContext = null, initialSeat = null, initialEye = 1.55, initialStand = true, initialCompare = null, onPick, onZoom, onContextLost = null, onContextRestored = null } = {}) {
  const lay = (prod.venues && prod.venues[venue.id]) || {};
  const behind = new Set(lay.behind || []);
  // 舞台框 → 場館座標：舞台不靠牆（製作的 front）時原點往裡面移，舞台後面是後台
  const z0 = area ? area.z0 : -venue.floor.d / 2, backstage = z0 > -venue.floor.d / 2 + 0.5;
  const zStage = z => z0 + z;
  // 展覽館只用一部分：隔間牆在哪（場館座標 z）
  const partition = ((prod.venues || {})[venue.id] || {}).partition;
  const partZ = partition != null ? zStage(partition) : null;
  // 觀眾最後面（場館座標 z）：展覽館是隔間牆
  const zBack = area ? area.z1 : venue.floor.d / 2;
  // 俯瞰：一般場館用固定位置（有明、大阪）；展覽館只用一段（隔間牆、後台幕）時照用到的長度，
  //   從後面斜上方看進來（牆、幕只有朝觀眾那面看得到）：後段的地板和兩側看台也拍得到
  const used = zBack - z0, part = partZ != null || backstage;
  // 比有明大的場館（巨蛋、體育場）：俯瞰位置、霧、看得多遠照寬度放大
  const big = Math.max(1, venue.shell.walls.x / 57);
  //   大場館舞台不靠牆（世運的舞台往場內退）也用這個：照展覽館的算法鏡頭會在遠端看台裡面
  const wide = !part || big > 1;
  const overPos = wide ? OVER_POS.clone().multiplyScalar(big > 1 ? big * 1.1 : 1) : new Vector3(venue.shell.walls.x * 0.9, used * 0.42, zBack - used * 0.05);
  const overTarget = wide ? OVER_TARGET.clone().multiplyScalar(big) : new Vector3(0, 0, z0 + used * 0.45);
  const scr = screens || prod.screens || [];
  const V3 = (p, dy = 0) => new Vector3(p[0], p[1] + dy, zStage(p[2]));

  // ── 渲染器 ──
  // alpha：主螢幕放影片時，螢幕那塊畫成透明（挖洞），露出 canvas 下面 CSS3D 擺好的 YouTube
  // 若頁面偵測 WebGL 時已建好 canvas／context，直接沿用，避免重複建立 GPU context
  const rendererOpts = { antialias: !mobile, alpha: true, powerPreference: "high-performance" };
  if (initCanvas && initContext) { rendererOpts.canvas = initCanvas; rendererOpts.context = initContext; }
  const renderer = new WebGLRenderer(rendererOpts);
  // 檢查著色器錯誤要等 GPU 把整支編完，會卡住畫面；平常關掉，除錯時網址加 ?debug=1（或 ?debug3d）打開
  renderer.debug.checkShaderErrors = /[?&]debug(3d)?(=|&|$)/.test(location.search);
  const maxPixelRatio = Math.min(devicePixelRatio || 1, mobile ? 1.5 : 2);
  let pixelRatio = maxPixelRatio;
  renderer.setPixelRatio(pixelRatio);
  renderer.outputColorSpace = SRGBColorSpace;
  // 自己會發光的東西（主螢幕、光暈、Ado 背光）材質設 toneMapped: false，不被壓暗；AgX 為 Three.js 現代 PBR 標準，避免高飽和藍紅溢色
  renderer.toneMapping = AgXToneMapping;
  renderer.toneMappingExposure = 1.04;
  renderer.domElement.setAttribute("aria-hidden", "true");
  renderer.domElement.tabIndex = -1;
  container.prepend(renderer.domElement);

  const scene = new Scene();
  const envMap = createVenueEnvMap(renderer, { open: !!venue.shell.roof.open });
  let curEnvKind = "house";
  if (envMap.house) {
    scene.environment = envMap.house;
    scene.environmentIntensity = 0.44;
  }
  const initBg = venue.shell.roof.open ? "#090f1d" : "#15161a";
  const HOUSE_FOG_D = 0.0019 / big, SHOW_FOG_D = 0.0042 / big;
  scene.background = new Color(initBg);
  // 物理指數平方大氣霧（FogExp2）：待機保留細微建築空氣透視，開演增濃並染上散射舞台光色
  scene.fog = new FogExp2(initBg, HOUSE_FOG_D);
  const camera = new PerspectiveCamera(50, 1, initialSeat ? 0.2 : 1.5, 500 * big);
  camera.position.copy(overPos);
  camera.lookAt(overTarget);

  // 能量守恆配光：配合 PMREM IBL 略降半球光，保留立體陰影對比與高光層次
  const hemi = new HemisphereLight("#fff3e2", "#a89f92", 1.25);        // 地面色＝地板反光，屋頂朝下那面靠它照亮
  scene.add(hemi);
  const key = new DirectionalLight("#fff6ea", 1.5);
  key.position.set(-30, 60, 40);
  scene.add(key);
  const stageLight = new DirectionalLight("#7cc8ff", 1.2);
  stageLight.position.set(0, 20, -40);
  scene.add(stageLight);

  // ── 地板：外形（切角長方形或 floor.shape）和各館的地面貼圖都在 floor.js ──
  const f = venue.floor;
  const { mesh: floor } = buildVenueFloor({ venue, seats, prod, zStage });
  scene.add(floor);
  // 地面比外牆多 4m；圓形場館的圓心可能偏離原點（京瓷），要連偏移一起算才不會露出縫
  const plan = venue.shell.plan || {};
  const [pcx, pcz] = plan.center || [0, 0];
  const gx = Math.max(venue.shell.walls.x, (plan.r || 0) + Math.abs(pcx)) + 4;
  const gz = Math.max(venue.shell.walls.z, (plan.r || 0) + Math.abs(pcz)) + 4;
  const ground = new Mesh(new PlaneGeometry(gx * 2, gz * 2), new MeshLambertMaterial({ color: venue.id === "taipei-dome" ? "#1a1c22" : "#34373e" }));
  ground.rotation.x = -Math.PI / 2;
  ground.position.y = -0.02;
  scene.add(ground);

  // ── 外牆、屋頂、鋼構、頂棚燈（露天是星點）：都在 shell.js；屋頂那組和 arch.js 的頂棚零件放 ceilingGroup，俯瞰時整組隱藏 ──
  const wx = venue.shell.walls.x, wz = venue.shell.walls.z, roof = venue.shell.roof;
  const roofY = (x, z) => calcRoofY(venue, x, z);
  const ceilingGroup = new Group();
  scene.add(ceilingGroup);
  const shellRes = buildVenueShell({ scene, venue, roofY, big, mobile, ceilingGroup, wallPanelTexture });
  const { boardsMat } = buildBoards({ venue, ceilingGroup });   // 場館自己的計分板、環帶（只有查得到尺寸的館）
  // ── 展覽館：展示廳之間從天花板垂下來的垂壁（venue.shell.dropWalls），和這個製作的隔間牆（layout.partition）──
  {
    const wallMat = new MeshLambertMaterial({ color: "#121829" });
    // 垂壁半透明：俯瞰時（鏡頭在屋頂上面）才不會像一道牆把地板切開
    const dropMat = new MeshLambertMaterial({ color: "#1a2238", transparent: true, opacity: 0.45, depthWrite: false });
    const dw = venue.shell.dropWalls;
    if (dw) for (const z of dw.z) {
      if (partZ != null && z >= partZ - 0.5) continue;
      if (backstage && z <= z0 + 0.5) continue;
      const top = roofY(0, z), m = new Mesh(new BoxGeometry(wx * 2, top - dw.y, 0.4), dropMat);
      m.position.set(0, (top + dw.y) / 2, z);
      scene.add(m);
    }
    // 後台幕：舞台不靠牆時，舞台後面整面黑幕（只畫朝觀眾那面）；舞台後方的垂壁不畫
    //   球場、田徑場（地板有外形、看台一圈）：幕跟舞台一樣寬、到 28m 高（再寬會插進舞台兩側的看台；露天也沒有屋頂可以掛）
    if (backstage) {
      const ring = roof.open || !!f.shape;
      const top = ring ? Math.min(prod.stage.header ? prod.stage.header.y : 28, roofY(0, z0)) : roofY(0, z0), m = new Mesh(new PlaneGeometry(ring ? Math.min(wx * 2, prod.stage.w) : wx * 2, top), new MeshLambertMaterial({ color: "#05070c" }));
      m.position.set(0, top / 2, z0);
      scene.add(m);
    }
    // 隔間牆只畫朝舞台那一面：場內看是一道牆，俯瞰時鏡頭在牆後面也看得進來
    if (partZ != null) {
      const top = roofY(0, partZ), m = new Mesh(new PlaneGeometry(wx * 2, top), wallMat);
      m.rotation.y = Math.PI;
      m.position.set(0, top / 2, partZ);
      scene.add(m);
    }
  }

  // ── 看台：每一排一塊踏階（落地、相鄰區密合、前後不留縫的算法在 bowl.js），座位是 10 個三角形的椅子 ──
  const dummy = new Object3D();
  const bowl = venue.id === "taipei-dome" && venue.frames ? null : collectBowl(seats);   // 臺北大巨蛋的碗體在 taipei-details.js
  {
    const boxes = bowl ? bowl.treads : rowTreads(seats);
    // 頂點色當環境遮蔽：踏面前緣最亮、靠後排暗一點、立面往下漸暗
    const treadGeo = new BoxGeometry(1, 1, 1);
    {
      const p = treadGeo.attributes.position, c = new Float32Array(p.count * 3);
      for (let k = 0; k < p.count; k++) {
        const a = p.getY(k) > 0 ? (p.getZ(k) > 0 ? 1.15 : 0.60) : 0.25;
        c[k * 3] = c[k * 3 + 1] = c[k * 3 + 2] = a;
      }
      treadGeo.setAttribute("color", new Float32BufferAttribute(c, 3));
    }
    const treads = new InstancedMesh(treadGeo, new MeshStandardMaterial({ color: "#6b6e76", vertexColors: true, roughness: 0.88, metalness: 0.0, envMapIntensity: 0.75 }), boxes.length);
    boxes.forEach((b, i) => {
      dummy.position.set(b.x, b.y, b.z);
      dummy.rotation.set(0, b.yaw, 0);
      dummy.scale.set(b.w, b.h, b.d);
      dummy.updateMatrix();
      treads.setMatrixAt(i, dummy.matrix);
    });
    scene.add(treads);
  }
  // 沒有出口燈（或燈條）的場館，對應的材質是 null
  const { stripsMat, exitMat } = buildVenueArch({ scene, venue, prod, seats, zStage, big, ceilingGroup, bowl });
  // 座位：椅面＋微傾椅背（seatGeometry，朝場內是 +z）；顏色分樓層，舞台後方的區暗一點
  // 分 9 桶（地板區＋繞場館中心 8 個方位），每桶一個 InstancedMesh：鏡頭看不到的方位整桶不畫
  // 座位的全域編號（seats 的索引）↔ 桶內編號：seatLoc[全域] = { mesh, localIdx }、mesh.userData.globalIndices[桶內] = 全域
  // 直接寫入 instanceMatrix 陣列並快取樓層 Color（約 10 個物件），避免大巨蛋 5.5 萬席建 5.5 萬個 Color 與四元數
  const seatGeo = seatGeometry();
  // 桌機座椅採介電 PBR（射出塑膠 roughness 0.54）吃舞台斜角菲涅爾反光；手機維持 Lambert 保住 5.5 萬席流暢度
  const seatMat = mobile
    ? new MeshLambertMaterial({ color: "#ffffff", vertexColors: true })
    : new MeshStandardMaterial({ color: "#ffffff", vertexColors: true, roughness: 0.54, metalness: 0.02, envMapIntensity: 0.85 });
  const seatMeshes = [];
  const seatLoc = new Array(seats.length);
  const baseColor = new Array(seats.length);
  const seatIndex = new Map();
  let activeColor = baseColor, heatMode = "level";
  // 實際椅色（查得到來源的館）：坐進座位、走路、Ado 視角才用；俯瞰維持樓層色塊。第一次用到才算
  const realHex = seatColorOf(venue, seats);
  let realColor = null;
  {
    const colorPool = new Map();
    const getColor = (lv, isBeh) => {
      const key = lv + (isBeh ? "|b" : "");
      let c = colorPool.get(key);
      if (!c) {
        c = new Color(LEVEL_COLOR[lv] || "#556");
        if (isBeh) c.multiplyScalar(0.45);
        colorPool.set(key, c);
      }
      return c;
    };
    const buckets = Array.from({ length: 9 }, () => []);
    for (let gi = 0; gi < seats.length; gi++) {
      const s = seats[gi];
      buckets[s.kind === "floor" ? 0 : 1 + (Math.floor(((Math.atan2(s.x, s.z) + Math.PI) / (Math.PI * 2)) * 8) & 7)].push(gi);
    }
    for (const bucket of buckets) {
      const count = bucket.length;
      if (!count) continue;
      const m = new InstancedMesh(seatGeo, seatMat, count);
      const matArr = m.instanceMatrix.array, gIdx = new Uint32Array(count);
      for (let li = 0; li < count; li++) {
        const gi = bucket[li], s = seats[gi], o = li * 16;
        const cy = Math.cos(s.yaw), sy = Math.sin(s.yaw);
        matArr[o] = cy; matArr[o + 1] = 0; matArr[o + 2] = -sy; matArr[o + 3] = 0;
        matArr[o + 4] = 0; matArr[o + 5] = 1; matArr[o + 6] = 0; matArr[o + 7] = 0;
        matArr[o + 8] = sy; matArr[o + 9] = 0; matArr[o + 10] = cy; matArr[o + 11] = 0;
        matArr[o + 12] = s.x; matArr[o + 13] = s.y; matArr[o + 14] = s.z; matArr[o + 15] = 1;
        const c = getColor(s.kind === "floor" ? "1F" : s.level, behind.has(s.block));
        m.setColorAt(li, c);
        gIdx[li] = gi;
        seatLoc[gi] = { mesh: m, localIdx: li };
        seatIndex.set(s, gi);
        baseColor[gi] = c;
      }
      m.instanceMatrix.needsUpdate = true;
      if (m.instanceColor) m.instanceColor.needsUpdate = true;
      // 視錐剔除和點選都看這個範圍：矩陣寫完才能算
      m.computeBoundingBox();
      m.computeBoundingSphere();
      m.frustumCulled = true;
      m.layers.set(4);                                          // 第 4 層：觀眾鏡頭不拍；點選的 ray 也要開第 4 層
      m.userData.globalIndices = gIdx;
      scene.add(m);
      seatMeshes.push(m);
    }
  }

  // 區名：浮在每區上方，俯瞰時才顯示；打包成單張 Texture Atlas + 單一 InstancedMesh，且第一次進俯瞰才建立（啟動成本 0ms、繪製只要 1 個 draw call）
  const labels = new Group();
  labels.visible = false;
  scene.add(labels);
  let labelsBuilt = false;
  function ensureLabels() {
    if (labelsBuilt) return;
    labelsBuilt = true;
    const groups = new Map();
    for (let i = 0; i < seats.length; i++) {
      const s = seats[i];
      let g = groups.get(s.block);
      if (!g) { g = { n: 0, x: 0, y: 0, z: 0, floor: s.kind === "floor" }; groups.set(s.block, g); }
      g.n++; g.x += s.x; if (s.y > g.y) g.y = s.y; g.z += s.z;
    }
    if (!groups.size) return;
    labels.add(buildLabelsAtlas(groups, venue.names));
  }

  // ── 舞台 ──
  const st = prod.stage;
  const stage = new Group();
  scene.add(stage);
  const { map: deckTex, roughnessMap: deckRoughTex, bumpMap: deckBumpTex } = stageDeckMaps();
  const deckRx = Math.max(4, Math.round(st.w / 4)), deckRz = Math.max(2, Math.round(st.d / 4));
  for (const t of [deckTex, deckRoughTex, deckBumpTex]) t.repeat.set(deckRx, deckRz);
  const deckMat = new MeshStandardMaterial({ color: "#1a2030", map: deckTex, roughnessMap: deckRoughTex, bumpMap: deckBumpTex, bumpScale: 0.015, roughness: 1.0, metalness: 0.62, envMapIntensity: 1.15 });
  const deck = new Mesh(new BoxGeometry(st.w, st.h, st.d), deckMat);
  deck.position.set(0, st.h / 2, zStage(st.setback + st.d / 2));
  stage.add(deck);
  // 演出效果共用的數值（fx/common.js）
  const U = createUniforms();
  // 濕面高光黑地板鏡面倒影層（解析矩形主螢幕面積光反射＋籠子背光倒影＋兩側副螢幕光帶＋物理 Schlick 菲涅爾掠射增強）
  const deckReflU = { uVidCol: { value: new Color("#02b4f5") }, uVidMix: { value: 0 }, uVidLuma: { value: 0.6 } };
  const deckReflMat = new ShaderMaterial({
    uniforms: { ...U, ...deckReflU }, ...HDR_ADD,
    vertexShader: /* glsl */`varying vec2 vUv; varying vec3 vW; void main() { vUv = uv; vec4 wp = modelMatrix * vec4(position, 1.0); vW = wp.xyz; gl_Position = projectionMatrix * viewMatrix * wp; }`,
    fragmentShader: /* glsl */`
      varying vec2 vUv; varying vec3 vW;
      uniform vec3 uStageCol, uC2, uVidCol; uniform float uTime, uHit, uRaise, uFireK, uWarmHeat, uStrobeK, uHouse, uBlackout, uHdr, uVidMix, uVidLuma;
      void main() {
        float x = (vUv.x - 0.5) * 2.0, z = vUv.y;
        // 物理 Schlick 菲涅爾掠射：低角度（地板／下層看台）舞台倒影更強烈，高處俯看自然收斂
        float ndv = clamp(abs(normalize(cameraPosition - vW).y), 0.0, 1.0);
        float fresnel = 0.28 + 0.72 * pow(max(1.0 - ndv, 1e-4), 2.5);
        // 矩形主螢幕面光源（RectArea）在濕黑地板上拉出的寬平鏡面反射帶（靠後緣最亮、往前平滑衰減）
        float screenRect = (1.0 - smoothstep(0.28, 0.54, abs(x))) * smoothstep(0.0, 0.14, z) * pow(max(1e-4, 1.0 - z), 1.15);
        // 中央籠子與主螢幕的拉長核心倒影＋兩側副螢幕光帶＋細微舞台接縫紋理
        float center = exp(-x * x * 5.2) * smoothstep(0.0, 0.15, z) * (1.0 - smoothstep(0.55, 1.0, z));
        float wx2 = (abs(x) - 0.64) * 3.4;
        float wings = (exp(-wx2 * wx2) * 0.55) * smoothstep(0.05, 0.25, z) * (1.0 - smoothstep(0.65, 1.0, z));
        float micro = 0.84 + 0.16 * sin(vUv.x * 160.0) * sin(vUv.y * 55.0 + uTime * 0.2);
        vec3 screenCol = mix(uStageCol * 1.18, uVidCol * 1.25, uVidMix * 0.65);
        vec3 col = mix(screenCol, uC2, wings * 0.42);
        col = mix(col, vec3(1.0, 0.72, 0.34), uWarmHeat * 0.55);
        col = mix(col, vec3(1.0, 0.48, 0.16), uFireK * 0.78);
        col = mix(col, vec3(1.15, 1.18, 1.25), uStrobeK * 0.45);
        float screenPow = mix(0.42, 0.22 + uVidLuma * 0.85, uVidMix);
        float a = (screenRect * screenPow + center * 0.46 + wings * 0.32) * micro * fresnel * (0.42 + uHit * 0.26 + uRaise * 0.20 + uWarmHeat * 0.30 + uFireK * 0.48 + uStrobeK * 0.38) * (1.0 - uHouse) * (1.0 - uBlackout * 0.92);
        float gain = mix(min(0.65, a), min(1.38, a * 1.18), uHdr);
        gl_FragColor = vec4(col * gain, min(1.0, gain));
        #include <colorspace_fragment>
      }`
  });
  const deckRefl = new Mesh(new PlaneGeometry(st.w * 0.98, st.d * 0.96), deckReflMat);
  deckRefl.rotation.x = -Math.PI / 2;
  deckRefl.position.set(0, st.h + 0.016, zStage(st.setback + st.d / 2));
  deckRefl.raycast = noRay;
  stage.add(deckRefl);
  // 圓柱 Y 軸公告板剪影（樂團與 Ado 共用）：永遠水平面對鏡頭、高處看台俯視也不會仰躺，並帶動態舞台背光勾邊
  const silGeo = new PlaneGeometry(1, 1);
  const rimColU = { value: new Color("#5fd4ff") };
  function makeSilhouetteMesh(tex, opacity = 1, rimStrength = 0.65) {
    const mat = new ShaderMaterial({
      uniforms: {
        ...U,
        uMap: { value: tex },
        uRimCol: rimColU,
        uOp: { value: opacity },
        uRim: { value: rimStrength },
        uStep: { value: [1 / (tex.image ? tex.image.width : 160), 1 / (tex.image ? tex.image.height : 180)] }
      },
      transparent: true, depthWrite: false, side: DoubleSide,
      vertexShader: /* glsl */`
        varying vec2 vUv;
        void main() {
          vUv = uv;
          vec3 center = (modelMatrix * vec4(0.0, 0.0, 0.0, 1.0)).xyz;
          float sx = length(modelMatrix[0].xyz);
          float sy = length(modelMatrix[1].xyz);
          vec3 toCam = cameraPosition - center;
          vec2 h = normalize(vec2(toCam.z, -toCam.x) + vec2(1e-5, 0.0));
          vec3 right = vec3(h.x, 0.0, h.y);
          vec3 worldPos = center + right * (position.x * sx) + vec3(0.0, position.y * sy, 0.0);
          gl_Position = projectionMatrix * viewMatrix * vec4(worldPos, 1.0);
        }`,
      fragmentShader: /* glsl */`
        uniform sampler2D uMap;
        uniform vec3 uRimCol;
        uniform vec2 uStep;
        uniform float uOp, uRim, uHit, uRaise, uFireK, uHouse;
        varying vec2 vUv;
        void main() {
          vec4 c = texture2D(uMap, vUv);
          if (c.a < 0.03) discard;
          // 以相鄰像素透明度差偵測剪影外輪廓，疊加細微舞台背光勾邊（場燈亮時淡出）
          float aL = texture2D(uMap, vUv - vec2(uStep.x * 2.0, 0.0)).a;
          float aR = texture2D(uMap, vUv + vec2(uStep.x * 2.0, 0.0)).a;
          float aU = texture2D(uMap, vUv + vec2(0.0, uStep.y * 2.0)).a;
          float edge = clamp(c.a - min(min(aL, aR), aU), 0.0, 1.0) * smoothstep(0.12, 0.65, vUv.y);
          float rimK = uRim * (1.0 - uHouse * 0.65) * (0.55 + uHit * 0.45 + uRaise * 0.25 + uFireK * 0.6);
          vec3 col = c.rgb + uRimCol * edge * rimK;
          gl_FragColor = vec4(col, c.a * uOp);
        }`
    });
    const m = new Mesh(silGeo, mat);
    m.raycast = noRay;
    m.frustumCulled = false;
    return m;
  }
  // 舞台前緣監聽喇叭（wedge，附金屬孔洞網罩 PBR 貼圖）與下層樂團剪影（鼓、吉他、貝斯、鍵盤），支援獨奏追蹤燈聚焦
  const bandInfo = { guitar: null, bass: null, list: [] };
  {
    const { map: wMap, bumpMap: wBump, roughnessMap: wRough } = wedgeGrilleMaps();
    const wedgeMat = new MeshStandardMaterial({ color: "#161b26", map: wMap, bumpMap: wBump, bumpScale: 0.012, roughnessMap: wRough, roughness: 1.0, metalness: 0.42, envMapIntensity: 0.95 });
    const wedgeGeo = new BoxGeometry(0.95, 0.36, 0.55);
    const wzFront = zStage(st.setback + st.d - 0.7);
    const wn = st.w > 45 ? 8 : 6;
    const wedges = [];
    for (let i = 0; i < wn; i++) wedges.push(partMatrix(((i + 0.5) / wn - 0.5) * (st.w * 0.72), st.h + 0.18, wzFront, 1, 1, 1, 0, 0.28));
    addBatch(stage, wedgeGeo, wedgeMat, wedges);
    const cgBase = prod.cage && prod.cage.baseH ? prod.cage : null;
    const bandZ = zStage(st.setback + Math.min(st.d - 2.0, cgBase ? (cgBase.at[2] - st.setback + cgBase.d / 2 + 1.4) : (st.riser ? (st.riser.z || 0) + st.riser.d + 2.2 : st.d * 0.55)));
    const span = cgBase ? Math.max(cgBase.w * 0.76, 8.6) : Math.min(st.w * 0.36, 14);
    const roles = [["guitar", -span], ["drums", -span * 0.34], ["bass", span * 0.34], ["keys", span]];
    for (const [role, bx] of roles) {
      const sp = makeSilhouetteMesh(bandSilhouetteTexture(role), 0.94, 0.62);
      sp.scale.set(role === "drums" ? 2.4 : (role === "keys" ? 1.85 : 1.55), 1.92, 1);
      sp.position.set(bx, st.h + 0.96, bandZ);
      stage.add(sp);
      const entry = { role, mesh: sp, x: bx, z: bandZ, baseRim: 0.62 };
      bandInfo.list.push(entry);
      if (role === "guitar" || role === "bass") bandInfo[role] = entry;
    }
  }
  // 看台區號牌（signs.js）：跟著 U.uHouse 變暗；俯瞰時隱藏，改看浮在上方的區名
  const sectionSigns = buildSectionSigns({ scene, venue, seats, behind, big, U });
  U.uFog.value = 0.011;                                         // 場館大：80 公尺外的燈剩四成
  U.uCen.value = [0, 7];
  U.uReduce.value = reduce ? 1 : 0;
  // 舞台前緣像素燈條矩陣（GLP X4 Bar 20 / JDC1 風格，fx/led.js）
  const lipMat = lipMaterial(U);
  lipMat.uniforms.uBarHalfW.value = st.w * 0.5;
  const lip = new Mesh(new BoxGeometry(st.w, 0.14, 0.06), lipMat);
  lip.position.set(0, st.h - 0.08, zStage(st.setback + st.d) + 0.03);
  stage.add(lip);
  // 所有 LED（側螢幕、外側大螢幕、燈柱、主螢幕兩旁的板子、平台正面、方塊）：登記角色，畫面由導播排（ledwall.js、shared/director.js）
  const ledStage = { front: zStage(st.setback + st.d), top: st.h, truss: 16, back: zBack, width: venue.floor.w, cage: V3(prod.cage.at), drum: !!(prod.cage.shape === "round" && prod.cage.baseH) };
  const led = createLedWall({ renderer, scene, U, reduce, mobile, seats, stage: ledStage });
  // 上層平台（stage.riser，選填）：舞台後段再疊一層，正面整片 LED、籠子站在上面
  //   （林口 Hibana：最下面原本的舞台、中間比籠子寬的 LED 平台、最上面籠子）。riser.z：從舞台後緣往前多少開始
  const riser = st.riser;
  if (riser) {
    const rz0 = st.setback + (riser.z || 0), box = new Mesh(new BoxGeometry(riser.w, riser.h, riser.d), deckMat);
    box.position.set(0, st.h + riser.h / 2, zStage(rz0 + riser.d / 2));
    stage.add(box);
    const face = new Mesh(new PlaneGeometry(riser.w, riser.h));
    led.add(face, "riser", { w: riser.w, h: riser.h, x: 0, y: st.h + riser.h / 2 });
    face.position.set(0, st.h + riser.h / 2, zStage(rz0 + riser.d) + 0.03);
    stage.add(face);
    // 平台上的 LED 方塊（riser.boxes，日產：籠子兩旁各一個藍色方塊）：x 是中心，z 是從平台後緣往前多少（不寫就置中）
    for (const b of riser.boxes || []) {
      const bz = rz0 + (b.z == null ? (riser.d - b.d) / 2 : b.z) + b.d / 2, y0 = st.h + riser.h;
      const cube = new Mesh(new BoxGeometry(b.w, b.h, b.d), deckMat);
      cube.position.set(b.x, y0 + b.h / 2, zStage(bz));
      stage.add(cube);
      const face2 = new Mesh(new PlaneGeometry(b.w, b.h));
      led.add(face2, "box", { w: b.w, h: b.h, x: b.x, y: y0 + b.h / 2 });
      face2.position.set(b.x, y0 + b.h / 2, zStage(bz + b.d / 2) + 0.03);
      stage.add(face2);
    }
  }
  // 吊著的喇叭柱（stage.hang，日產：中間螢幕兩旁）：[x, 底的高度, 寬, 高]，掛在舞台後緣往前 1m
  for (const [hx, hy, hw, hh] of st.hang || []) {
    const col = new Mesh(new BoxGeometry(hw, hh, 1.2), new MeshLambertMaterial({ color: "#07090f" }));
    col.position.set(hx, hy + hh / 2, zStage(st.setback + 1));
    stage.add(col);
  }

  // 籠子（參數見 productions/；形狀之後照官方 Live 截圖調）：欄杆平均分在四邊，上下各一圈框
  const cg = prod.cage, cagePos = V3(cg.at);
  const cage = new Group();
  cage.position.copy(cagePos);
  stage.add(cage);
  const metal = new MeshStandardMaterial({ color: "#4a5366", metalness: 0.78, roughness: 0.28, emissive: "#101c32", emissiveIntensity: 0.24 });
  // 動態舞台主光（PointLight，採物理平方反比 decay = 2）：隨手燈主色、拍點與火柱照亮舞台底板、籠子金屬欄杆與前排地板
  const cageLight = new PointLight("#5fd4ff", 48, 95 * big, 2);
  cageLight.position.set(cagePos.x, cagePos.y + 3.2, cagePos.z + 5);
  scene.add(cageLight);
  // 舞台前地板的動態 LED／火柱／影片主色反光泛光（AdditiveBlending，吃效能極低）
  const spillD = Math.min(34, Math.max(18, used * 0.42));
  const spillU = { uVidCol: { value: new Color("#02b4f5") }, uVidMix: { value: 0 }, uVidLuma: { value: 0.6 } };
  const spillMat = new ShaderMaterial({
    uniforms: { ...U, ...spillU },
    transparent: true, depthWrite: false, blending: AdditiveBlending,
    vertexShader: /* glsl */`varying vec2 vUv; void main() { vUv = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }`,
    fragmentShader: /* glsl */`
      varying vec2 vUv;
      uniform vec3 uC1, uC2, uVidCol; uniform float uHit, uRaise, uFireK, uHouse, uVidMix, uVidLuma;
      void main() {
        vec2 p = vec2((vUv.x - 0.5) * 2.0, vUv.y);
        float glow = exp(-p.x * p.x * 2.2) * pow(max(1e-4, 1.0 - p.y), 1.85) * smoothstep(0.0, 0.08, p.y);
        vec3 baseCol = mix(uC1, uC2, smoothstep(0.15, 0.85, vUv.x));
        vec3 col = mix(baseCol, uVidCol, uVidMix * 0.85);
        col = mix(col, vec3(1.0, 0.44, 0.12), uFireK * 0.72);
        float lumaMul = mix(1.0, 0.45 + uVidLuma * 0.95, uVidMix);
        float k = mix((0.28 + uHit * 0.24 + uRaise * 0.18 + uFireK * 0.42) * lumaMul, 0.08, uHouse);
        gl_FragColor = vec4(col, glow * k);
      }`
  });
  const spill = new Mesh(new PlaneGeometry(st.w * 1.45, spillD), spillMat);
  spill.rotation.x = -Math.PI / 2;
  spill.position.set(0, 0.025, zStage(st.setback + st.d) + spillD / 2 - 1);
  scene.add(spill);
  {
    const per = 2 * (cg.w + cg.d), n = cg.bars, barGeo = new CylinderGeometry(cg.bar, cg.bar, cg.h, 6), bars = [];
    // 圓柱形（cg.shape: "round"，東京巨蛋那種 LED 圓柱）：欄杆排成一圈，上下各一圈環
    if (cg.shape === "round") for (let i = 0; i < n; i++) {
      const a = (i / n) * Math.PI * 2;
      bars.push(partMatrix((Math.cos(a) * cg.w) / 2, cg.h / 2, (Math.sin(a) * cg.d) / 2));
    }
    else for (let i = 0; i < n; i++) {
      let t = (i / n) * per, x, z;
      if (t < cg.w) { x = -cg.w / 2 + t; z = -cg.d / 2; }
      else if ((t -= cg.w) < cg.d) { x = cg.w / 2; z = -cg.d / 2 + t; }
      else if ((t -= cg.d) < cg.w) { x = cg.w / 2 - t; z = cg.d / 2; }
      else { t -= cg.w; x = -cg.w / 2; z = cg.d / 2 - t; }
      bars.push(partMatrix(x, cg.h / 2, z));
    }
    addBatch(cage, barGeo, metal, bars);
    if (cg.shape === "round") {
      // 巨型圓柱底座（cg.baseH，東京巨蛋「よだか」圓弧發光 LED 底座）：坐落在主舞台上、Ado 站在頂面
      if (cg.baseH) {
        const baseMat = new ShaderMaterial({
          uniforms: { ...U },
          side: DoubleSide,
          vertexShader: /* glsl */`varying vec2 vUv; varying vec3 vN; void main() { vUv = uv; vN = normalize(normalMatrix * normal); gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }`,
          fragmentShader: /* glsl */`
            varying vec2 vUv; varying vec3 vN;
            uniform vec3 uC1, uC2; uniform float uTime, uHit, uRaise, uFireK, uHouse;
            void main() {
              vec3 showCol = mix(uC1, uC2, 0.5 + 0.5 * sin(vUv.x * 12.566 + uTime * 0.8));
              showCol = mix(showCol, vec3(1.0, 0.55, 0.25), uFireK * 0.55);
              // 底座發白亮光帶（東京巨蛋廣角照裡舞台中央最搶眼的白色圓弧）
              float band = smoothstep(0.0, 0.14, vUv.y) * smoothstep(1.0, 0.84, vUv.y);
              // 亮度壓在全白以下：太亮會糊成一塊白，看不到手燈色沿著圓弧流動，轉播鏡頭也會過曝
              vec3 col = mix(vec3(0.92, 0.96, 1.0), showCol, 0.52) * (0.55 + 0.27 * band + uHit * 0.12 + uRaise * 0.06);
              col = mix(col, vec3(0.18, 0.21, 0.28), uHouse * 0.78);
              gl_FragColor = vec4(col, 1.0);
            }`
        });
        const drum = new Mesh(new CylinderGeometry(cg.w / 2, cg.w / 2, cg.baseH, 48, 1, true), baseMat);
        drum.position.y = -cg.baseH / 2;
        cage.add(drum);
        const cap = new Mesh(new CylinderGeometry(cg.w / 2, cg.w / 2, 0.08, 48), deckMat);
        cap.position.y = -0.04;
        cage.add(cap);
      }
      // 巨型半透明 LED 網格圓柱（cg.ledMesh，東京巨蛋「よだか」）：保留透視讓 Ado 剪影清晰，同時呈現細密發光格柵
      if (cg.ledMesh) {
        const meshMat = new ShaderMaterial({
          uniforms: { ...U },
          transparent: true, depthWrite: false, side: DoubleSide,
          vertexShader: /* glsl */`varying vec2 vUv; varying vec3 vN; varying vec3 vV; void main() { vUv = uv; vec4 mv = modelViewMatrix * vec4(position, 1.0); vN = normalize(normalMatrix * normal); vV = normalize(-mv.xyz); gl_Position = projectionMatrix * mv; }`,
          fragmentShader: /* glsl */`
            varying vec2 vUv; varying vec3 vN; varying vec3 vV;
            uniform vec3 uC1, uC2; uniform float uTime, uHit, uRaise, uFireK, uHouse;
            void main() {
              float gx = smoothstep(0.76, 0.96, abs(cos(vUv.x * 3.14159 * 72.0)));
              float gy = smoothstep(0.78, 0.96, abs(cos(vUv.y * 3.14159 * 28.0)));
              float grid = max(gx, gy);
              float rim = pow(max(1e-4, 1.0 - abs(dot(normalize(vN), normalize(vV)))), 1.35);
              float topGlow = smoothstep(0.18, 0.88, vUv.y);
              vec3 showCol = mix(uC1, uC2, smoothstep(0.15, 0.85, vUv.y) + 0.15 * sin(vUv.x * 6.283 + uTime * 0.7));
              showCol = mix(showCol, vec3(1.0, 0.45, 0.18), uFireK * 0.65);
              vec3 col = mix(showCol * 0.85, vec3(0.95, 0.97, 1.0), topGlow * 0.35 * (0.4 + uHit * 0.6));
              col = mix(col, vec3(0.22, 0.26, 0.35), uHouse * 0.82);
              // 中央下段（Ado 站立處）降低遮罩不透明度，確保剪影清晰銳利；上段與兩側輪廓較亮
              float centerClear = mix(0.24, 1.0, smoothstep(0.05, 0.42, vUv.y));
              float alpha = (grid * 0.38 + rim * 0.34 + topGlow * 0.16) * centerClear * mix(0.92 + uHit * 0.18 + uRaise * 0.12, 0.32, uHouse);
              gl_FragColor = vec4(col, clamp(alpha, 0.0, 0.72));
            }`
        });
        const cyl = new Mesh(new CylinderGeometry(cg.w / 2 - 0.03, cg.w / 2 - 0.03, cg.h, 48, 1, true), meshMat);
        cyl.position.y = cg.h / 2;
        cyl.renderOrder = 2;
        cage.add(cyl);
      }
      const rN = Math.max(2, Math.round(cg.h / 2.2) + 1);
      const ringYs = cg.ledMesh ? Array.from({ length: rN }, (_, i) => i === 0 ? 0.04 : (i === rN - 1 ? cg.h : (i / (rN - 1)) * cg.h)) : [0.04, cg.h];
      for (const y of ringYs) {
        const ring = new Mesh(new CylinderGeometry(cg.w / 2, cg.w / 2, y === cg.h || y < 0.1 ? 0.12 : 0.04, 40, 1, true), metal);
        ring.position.y = y;
        cage.add(ring);
      }
    }
    else {
      const beams = [];
      for (const y of [0.04, cg.h]) {
        for (const [w, d, x, z] of [[cg.w, 0.08, 0, -cg.d / 2], [cg.w, 0.08, 0, cg.d / 2], [0.08, cg.d, -cg.w / 2, 0], [0.08, cg.d, cg.w / 2, 0]]) beams.push(partMatrix(x, y, z, w, 0.08, d));
      }
      addBatch(cage, new BoxGeometry(1, 1, 1), metal, beams);
    }
    if (cg.roof === "flat") {
      const top = new Mesh(cg.shape === "round" ? new CylinderGeometry(cg.w / 2, cg.w / 2, 0.04, 32).toNonIndexed() : new PlaneGeometry(cg.w, cg.d), new MeshBasicMaterial({ color: "#101522", transparent: true, opacity: 0.6, side: DoubleSide }));
      if (cg.shape !== "round") top.rotation.x = -Math.PI / 2;
      top.position.y = cg.h;
      cage.add(top);
    }
    // 籠子裡的 Ado：真實 1.62m（157cm 身高＋5cm 舞台靴）立體關節剪影模型（參考 Bad Apple!! 實拍影繪）＋動態背光光暈
    var adoGlowTex = glowSpriteTexture(), adoSilTex = silhouetteTexture();
    var adoGlow = new Sprite(new SpriteMaterial({ map: adoGlowTex, color: "#5fd4ff", transparent: true, opacity: 0.55, blending: AdditiveBlending, depthWrite: false, toneMapped: false }));
    adoGlow.scale.set(2.3, 2.5, 1);
    adoGlow.position.set(0, 0.95, -0.18);
    cage.add(adoGlow);
    var adoModel = createAdoModel({ U, rimColU, reduce });
    var ado = adoModel.group;
    ado.position.set(0, 0, 0);
    cage.add(ado);
    // 頭頂打下來的籠頂光錐（HDR 雙層核心＋外暈）：vT 0 是錐頂、1 是籠子地板
    var coneMat = new ShaderMaterial({
      uniforms: { ...U, uCol: { value: new Color("#7cc8ff") }, uI: { value: 0.22 } },
      ...HDR_ADD,
      vertexShader: /* glsl */`
        varying float vT; varying vec3 vN; varying vec3 vV; varying vec3 vAxis;
        void main() {
          vT = clamp((6.0 - position.y) / 12.0, 0.0, 1.0);
          vec4 mv = modelViewMatrix * vec4(position, 1.0);
          vN = normalMatrix * normal;
          vV = -mv.xyz;
          vAxis = normalMatrix * vec3(0.0, -1.0, 0.0);
          gl_Position = projectionMatrix * mv;
        }`,
      fragmentShader: /* glsl */`
        varying float vT; varying vec3 vN; varying vec3 vV; varying vec3 vAxis;
        uniform vec3 uCol; uniform float uI, uHdr;
        ${BEAM_GLSL}
        void main() {
          vec3 V = normalize(vV);
          float c = dot(normalize(vAxis), V), ndv = max(dot(normalize(vN), V), 1e-4);
          float profile = pow(ndv, 1.5) * 0.6 + pow(ndv, 4.4) * 0.9;
          float fall = (1.0 - smoothstep(0.74, 1.0, vT)) * smoothstep(0.0, 0.06, vT) / (1.0 + vT * vT * 2.2);
          float a = uI * 1.35 * profile * fall * hazePhase(c) * axialFade(c);
          float gain = mix(min(0.8, a), min(1.85, a * 1.15), uHdr);
          gl_FragColor = vec4(beamColor(uCol, ndv, uHdr) * gain, min(1.0, gain));
          #include <colorspace_fragment>
        }`
    });
    var cone = new Mesh(new ConeGeometry(cg.w * 0.75, 12, 24, 1, true), coneMat);
    cone.position.set(0, 6, 0);
    cage.add(cone);
  }

  // ── 螢幕：主螢幕放靜態的手燈色畫面（選歌後換 MV），其他螢幕交給 LED 系統：feed cam 是側螢幕（role side）、wall 是外側大螢幕或燈柱
  //   場館配置可以直接寫 role 指定角色（side／wall／strip／panel／riser／box）
  let mainScreen = null;
  const screenHalos = [];
  // 螢幕框、橫樑＋落地柱、舞台燈架：拉絲鋼 matcap（不吃燈光，明暗由 updateShow 照場燈調）；籠子要隨演出發光，維持 MeshStandardMaterial
  const steelMatcap = steelMatcapTexture();
  const BEZEL_TINT = new Color("#1d222c"), RIG_TINT = new Color("#8892a6"), TRUSS_TINT = new Color("#6e788e");
  const bezelMat = new MeshMatcapMaterial({ matcap: steelMatcap, color: BEZEL_TINT });
  const rigMat = new MeshMatcapMaterial({ matcap: steelMatcap, color: RIG_TINT });
  const cableMat = new MeshBasicMaterial({ color: "#28324a" });
  const haloTex = adoGlowTex;
  const screenFrames = [], rigs = [], cables = [];                  // 螢幕框、橫樑＋吊掛馬達＋背面結構肋＋落地柱、鋼索：收集矩陣，各合成一個 InstancedMesh
  for (const sc of scr) {
    const pos = V3(sc.at), yaw = ((sc.yaw || 0) * Math.PI) / 180;
    const sinY = Math.sin(yaw), cosY = Math.cos(yaw);
    // 現代無邊框巡演 ROE LED 箱體背框（窄暗框＋退後陰影槽）
    screenFrames.push(partMatrix(pos.x - sinY * 0.24, pos.y, pos.z - cosY * 0.24, sc.w + 0.28, sc.h + 0.28, 0.36, yaw));
    // 寬幅螢幕背面加上實體垂直鋁擠型結構肋條（每 ~2.6m 一根，從側看台與 Ado 視角看背面極具巡演工程真實感）
    if (sc.w >= 4.5) {
      const ribs = Math.min(9, Math.max(2, Math.round(sc.w / 2.6)));
      for (let r = 0; r < ribs; r++) {
        const rxOff = ((r + 0.5) / ribs - 0.5) * (sc.w * 0.92);
        const bx = pos.x + cosY * rxOff - sinY * 0.48;
        const bz = pos.z - sinY * rxOff - cosY * 0.48;
        screenFrames.push(partMatrix(bx, pos.y, bz, 0.14, sc.h + 0.16, 0.24, yaw));
      }
      // 背面上下橫向加強繫樑
      for (const ryOff of [-sc.h * 0.32, sc.h * 0.32]) {
        screenFrames.push(partMatrix(pos.x - sinY * 0.52, pos.y + ryOff, pos.z - cosY * 0.52, sc.w * 0.96, 0.16, 0.18, yaw));
      }
    }
    // 四角鋼構補強角鐵（corner rigging gussets）
    for (const sx of [-1, 1]) for (const sy of [-1, 1]) {
      const gx = pos.x + cosY * (sx * (sc.w / 2 + 0.12)) - sinY * 0.18;
      const gz = pos.z - sinY * (sx * (sc.w / 2 + 0.12)) - cosY * 0.18;
      rigs.push(partMatrix(gx, pos.y + sy * (sc.h / 2 + 0.12), gz, 0.28, 0.28, 0.44, yaw));
    }
    const isMainFeed = sc.feed === "penlight";
    const mainArtMat = isMainFeed ? mainScreenMaterial(U, penlightTexture(sc.w / sc.h, screenText), sc.w / sc.h, reduce) : undefined;
    const screen = new Mesh(new PlaneGeometry(sc.w, sc.h), mainArtMat);
    if (!isMainFeed) led.add(screen, sc.role || (sc.feed === "cam" ? "side" : sc.w / sc.h < 0.3 ? "strip" : "wall"), { w: sc.w, h: sc.h, x: pos.x, y: pos.y });
    screen.position.copy(pos);
    screen.rotation.y = yaw;
    scene.add(screen);
    if (isMainFeed && !mainScreen) mainScreen = { sc, mesh: screen, pos, art: screen.material };
    // 螢幕上方雙層吊掛桁架橫樑（Touring Bumper Bar）
    const topY = pos.y + sc.h / 2 + 0.34;
    rigs.push(partMatrix(pos.x - sinY * 0.22, topY, pos.z - cosY * 0.22, sc.w + 0.48, 0.24, 0.46, yaw));
    rigs.push(partMatrix(pos.x - sinY * 0.22, topY + 0.24, pos.z - cosY * 0.22, sc.w + 0.32, 0.14, 0.34, yaw));
    // 室內場館：雙電動鏈條吊機馬達箱（Hoist Motor Cans）＋鋼索懸吊至屋頂；露天場館：背面雙桁架落地柱支撐
    const offX = Math.max(0.55, sc.w * 0.34);
    for (const sgn of [-1, 1]) {
      const rx = pos.x + cosY * (sgn * offX) - sinY * 0.24;
      const rz = pos.z - sinY * (sgn * offX) - cosY * 0.24;
      if (!roof.open) {
        // 黑色電動鏈條吊機馬達本體（Lodestar / CyberHoist 質感）
        screenFrames.push(partMatrix(rx, topY + 0.54, rz, 0.46, 0.52, 0.42, yaw));
        const ceilY = roofY(rx, rz);
        const cableH = ceilY - (topY + 0.78);
        if (cableH > 0.4) cables.push(partMatrix(rx, topY + 0.78 + cableH / 2, rz, 1, cableH, 1));
      } else {
        const legH = pos.y + sc.h / 2;
        if (legH > 0.4) {
          const lx = pos.x + cosY * (sgn * offX) - sinY * 0.58;
          const lz = pos.z - sinY * (sgn * offX) - cosY * 0.58;
          rigs.push(partMatrix(lx, legH / 2, lz, 0.38, legH, 0.38, yaw));
        }
      }
    }
    // 螢幕四周空氣感溢光光暈（AdditiveBlending，隨燈光與畫面亮度呼吸，放第 2 層不干擾觀眾鏡頭）
    if (sc.w >= 3 && sc.h >= 2.5) {
      const hMat = new MeshBasicMaterial({ map: haloTex, color: "#3898e8", transparent: true, opacity: 0.06, blending: AdditiveBlending, depthWrite: false, side: DoubleSide, toneMapped: false });
      const halo = new Mesh(new PlaneGeometry(sc.w * 1.48, sc.h * 1.42), hMat);
      halo.position.set(pos.x - sinY * 0.52, pos.y, pos.z - cosY * 0.52);
      halo.rotation.y = yaw;
      halo.layers.set(2);
      scene.add(halo);
      screenHalos.push({ mat: hMat, isMain: sc.feed === "penlight" });
    }
  }
  addBatch(scene, new BoxGeometry(1, 1, 1), bezelMat, screenFrames);
  // 兩翼側燈塔（boom）：移到舞台正面兩翼前緣，不擋主螢幕；旁邊就是看台的小場館往舞台裡收
  const hitsStand = (x0, x1, z0, z1, y1) => seats.some(s => s.kind !== "floor" && s.y < y1 && s.x > x0 - 0.4 && s.x < x1 + 0.4 && s.z > z0 - 0.4 && s.z < z1 + 0.4);
  const front = zStage(st.setback + st.d);
  const BOOM_Y = [2.5, 5.5, 8.5], boomZ = front - 1.2;
  const boomX = [-1, 1].map(sg => { const x = sg * (st.w / 2 + 1.2); return hitsStand(x - 0.5, x + 0.5, boomZ - 0.5, boomZ + 0.5, st.h + 10) ? sg * (st.w / 2 - 0.8) : x; });
  for (const x of boomX) {
    const y0 = Math.abs(x) > st.w / 2 ? 0 : st.h, y1 = st.h + 9.1;
    for (const dz of [-0.28, 0.28]) rigs.push(partMatrix(x, (y0 + y1) / 2, boomZ + dz, 0.07, y1 - y0, 0.07));
    for (let y = y0 + 0.6; y < y1; y += 1.1) rigs.push(partMatrix(x, y, boomZ, 0.05, 0.05, 0.56));
  }
  addBatch(scene, new BoxGeometry(1, 1, 1), rigMat, rigs);
  addBatch(scene, new CylinderGeometry(0.04, 0.04, 1, 5), cableMat, cables);

  // ── 演出：場燈熄掉後才開的燈光——光束、LED 板、圓形燈、火柱（fx/，跟沉浸模式共用） ──
  // 所有舞台光束與前橋吊艙集中在舞台正面與前緣上方（高於主螢幕上緣），完全不擋播放 YouTube 的主螢幕畫面
  const fx = new Group();
  fx.visible = false;
  scene.add(fx);
  // 主桁架：後方保留主支撐，並在舞台正面上緣（front - 0.3）加一座前緣燈桁架供往下打的燈群掛載
  const trussW = st.w + 4;
  const trussAlpha = trussLatticeTexture(trussW);
  const darkMat = new MeshMatcapMaterial({ matcap: steelMatcap, color: TRUSS_TINT, alphaMap: trussAlpha, alphaTest: 0.45, side: DoubleSide });
  // 燈架在主螢幕上緣再上去 1m（至少 16m）：螢幕架高之後（中間層平台）燈架才不會橫在螢幕前面
  //   有整面螢幕牆（日產）就在燈架底下最高的那塊上緣再上去 1m
  const TRUSS_Y = Math.max(16, ...scr.filter(sc => Math.abs(sc.at[0]) - sc.w / 2 < st.w / 2 + 2).map(sc => sc.at[1] + sc.h / 2 + 1));
  ledStage.truss = TRUSS_Y;
  const truss = new Mesh(new BoxGeometry(trussW, 0.65, 0.65), darkMat);
  truss.position.set(0, TRUSS_Y + 0.3, zStage(st.setback + 3));
  stage.add(truss);
  const frontTruss = new Mesh(new BoxGeometry(trussW, 0.52, 0.52), darkMat);
  frontTruss.position.set(0, TRUSS_Y + 0.35, front - 0.3);
  stage.add(frontTruss);
  // 舞台前緣上方懸吊幾何燈具組（Advance Pods，3 座 Arena／5 座 Dome）：全部移到舞台正面更前方（front + 2.2）且嚴格高於 TRUSS_Y，絕不切過 YouTube 主螢幕
  const podN = st.w >= 50 ? 5 : 3;
  const podY = TRUSS_Y + 0.45, podZ = front + 2.2, podW = Math.min(8.5, st.w * 0.16);
  const podSpecs = [];
  const podRigs = [], podCables = [];
  for (let p = 0; p < podN; p++) {
    const k = podN > 1 ? (p / (podN - 1)) * 2 - 1 : 0;
    const px = k * (st.w * 0.38);
    const py = Math.min(roof.open ? podY + 1.2 : roofY(px, podZ) - 1.2, podY + Math.abs(k) * 0.35);
    const pz = podZ + (1 - Math.abs(k)) * 1.1;
    const yaw = -k * 0.22;
    podSpecs.push({ x: px, y: py, z: pz, yaw, w: podW });
    podRigs.push(partMatrix(px, py + 0.24, pz, podW, 0.34, 0.42, yaw));
    const pStrip = new Mesh(new BoxGeometry(podW * 0.94, 0.1, 0.06), lipMat);
    pStrip.position.set(px, py + 0.04, pz + 0.22);
    pStrip.rotation.y = yaw;
    pStrip.raycast = noRay;
    stage.add(pStrip);
    if (!roof.open) {
      for (const sgn of [-1, 1]) {
        const cx = px + Math.cos(yaw) * sgn * (podW * 0.36);
        const cz = pz - Math.sin(yaw) * sgn * (podW * 0.36);
        const ch = roofY(cx, cz) - (py + 0.4);
        if (ch > 0.5) podCables.push(partMatrix(cx, py + 0.4 + ch / 2, cz, 1, ch, 1));
      }
    } else {
      // 露天體育場沒有屋頂可吊鋼索：用懸臂鋼樑把每座前吊艙往後拉接回前緣桁架，不讓燈座浮在夜空
      const armLen = Math.max(1.2, pz - (front - 0.3));
      podRigs.push(partMatrix(px, py + 0.35, (pz + front - 0.3) / 2, 0.22, 0.24, armLen));
    }
  }
  // 露天體育場的前緣桁架兩端加落地立柱支撐到場地地面（位於舞台寬度外側 st.w/2 + 0.4，需落地到 y = 0）
  if (roof.open) {
    const legH = TRUSS_Y + 0.35;
    for (const sgn of [-1, 1]) {
      podRigs.push(partMatrix(sgn * (st.w / 2 + 0.4), legH / 2, front - 0.3, 0.38, legH, 0.38));
      podRigs.push(partMatrix(sgn * (st.w / 2 + 0.4), TRUSS_Y + 0.35, (zStage(st.setback + 3) + front - 0.3) / 2, 0.32, 0.34, Math.abs(front - 0.3 - zStage(st.setback + 3))));
    }
  }
  addBatch(stage, new BoxGeometry(1, 1, 1), rigMat, podRigs);
  addBatch(stage, new CylinderGeometry(0.035, 0.035, 1, 5), cableMat, podCables);
  // 頂部通長橫樑發光燈條（stage.header，東京巨蛋「よだか」廣角照上方超出兩側螢幕的整條橫向光帶）
  if (st.header) {
    const hz = zStage(st.setback + (st.header.z || 1.8)), hy = st.header.y || (TRUSS_Y - 0.2);
    const hBeam = new Mesh(new BoxGeometry(st.header.w, 0.36, 0.42), rigMat);
    hBeam.position.set(0, hy + 0.22, hz);
    stage.add(hBeam);
    const hStrip = new Mesh(new BoxGeometry(st.header.w, 0.16, 0.08), lipMat);
    hStrip.position.set(0, hy, hz + 0.24);
    stage.add(hStrip);
  }
  // 舞台正面一排圓形 LED 燈，每拍單雙號輪流亮
  const parN = mobile ? 10 : 14;
  const pars = new Mesh(new PlaneGeometry(1, 1), parMaterial(U, parN, [st.w - 2, st.h * 0.8]));
  pars.scale.set(st.w - 2, st.h * 0.8, 1);
  pars.position.set(0, st.h / 2, front + 0.04);
  fx.add(pars);
  // 主螢幕兩側的 LED 板：高低、前後錯開，整面牆共用一個畫面（中心是主螢幕）
  const mainW = mainScreen ? mainScreen.sc.w : 20, mainTop = mainScreen ? mainScreen.pos.y + mainScreen.sc.h / 2 : 12.6;
  const mainZ = mainScreen ? mainScreen.pos.z : zStage(1);
  if (mainScreen) U.uCen.value = [mainScreen.pos.x, mainScreen.pos.y];
  const PANELS = [[2, 1.5, 0], [2.8, 4, 0.6], [1.4, 0.6, 0.3]];   // [寬, 高出螢幕頂多少, 往後退多少]
  // 看台貼著舞台的小場館（大阪）：插進看台的那幾塊不放
  // 場館配置自己排了整面螢幕牆（stage.panels: false，日產那種）就不放這些 LED 板
  for (const side of st.panels === false ? [] : [-1, 1]) {
    let x = mainW / 2 + 0.8;
    for (const [w, up, back] of PANELS) {
      const px = side * (x + w / 2), pz = mainZ - 0.4 - back;
      if (hitsStand(px - w / 2, px + w / 2, pz - 0.2, pz + 0.2, mainTop + up)) break;
      // 屋頂低的場館（名古屋 20m）：板子頂到屋頂下 1m 為止（露天的場館不用管）
      const top = roof.open ? mainTop + up : Math.min(mainTop + up, roofY(px, pz) - 1);
      const m = new Mesh(new PlaneGeometry(1, 1));
      led.add(m, "panel", { w, h: top - st.h, x: px, y: (st.h + top) / 2, group: "panels" });   // 兩旁的板子共用一個畫面
      m.scale.set(w, top - st.h, 1);
      m.position.set(px, (st.h + top) / 2, pz);
      fx.add(m);
      x += w + 0.4;
    }
  }
  led.finalize();
  // 舞台反光補光（Bounce Light，物理平方反比 decay = 2）：開演時將舞台主色／火光柔和反射到低層看台前緣、屋頂桁架與露天棚頂
  const bounceLight = new PointLight("#5fd4ff", 0, 160 * big, 2);
  bounceLight.position.set(0, Math.min(20, TRUSS_Y + 2), front + Math.min(18, used * 0.2));
  scene.add(bounceLight);
  // 火柱：舞台前緣四支、螢幕兩旁兩支，合併為單一 InstancedMesh 並 Y 軸柱狀公告板，副歌高潮噴（fire()）
  const FLAME_AT = [[-(st.w / 2 - 1.5), 1], [st.w / 2 - 1.5, 1], [-(st.w / 2 - 6), 1], [st.w / 2 - 6, 1], [-(mainW / 2 + 1), 0], [mainW / 2 + 1, 0]];
  const flames = createFlames(U, FLAME_AT.map(([x, isFront]) => ({
    x,
    y: st.h + (!isFront && riser && Math.abs(x) < riser.w / 2 + 0.5 ? riser.h : 0),
    z: isFront ? front - 1 : zStage(st.setback + 1),
    sx: isFront ? 2.2 : 1.8,
    sy: isFront ? 10 : 8
  })));
  flames.visible = false;
  fx.add(flames);
  // 光束（7 大燈群）：truss 主頂棚、pod 中場懸吊燈組、mh 平台搖頭燈、up 舞台前緣光幕（X4 Bar）、back 籠後背光幕、boom 兩翼側燈塔、follow 追蹤燈
  const podBeams = mobile ? podN * 2 : podN * 3;
  const BEAMS = createBeams(fx, U, mobile
    ? { truss: 8, pod: podBeams, mh: 8, up: 8, back: 6, boom: 4, follow: 2 }
    : { truss: 14, pod: podBeams, mh: 14, up: 14, back: 10, boom: 6, follow: 2 }, { scale: 1.65, tier: mobile ? 1 : 2, reduce });
  // 籠後背光：籠子後緣和主螢幕之間、跟籠子地板同高；旁邊有方塊的（日產、世運）不要插進去
  const cageBack = cg.at[2] - cg.d / 2, boxIn = Math.min(Infinity, ...((riser && riser.boxes) || []).map(b => Math.abs(b.x) - b.w / 2 - 0.2));
  const backZ = zStage(Math.min(st.setback + 1.2, cageBack - 0.35)), backHalf = Math.min(cg.w / 2 + 2.2, boxIn, riser ? riser.w / 2 - 0.4 : Infinity);
  // 光斑會落在哪些平面（高的在前）
  const decks = [];
  if (riser) { const rz = st.setback + (riser.z || 0); decks.push({ x0: -riser.w / 2, x1: riser.w / 2, z0: zStage(rz), z1: zStage(rz + riser.d), y: st.h + riser.h }); }
  decks.push({ x0: -st.w / 2, x1: st.w / 2, z0: zStage(st.setback), z1: front, y: st.h });
  const apex = new Vector3(cagePos.x, cagePos.y + cg.h + 1.2, cagePos.z);
  const perPod = Math.max(1, Math.round(podBeams / podN));
  BEAMS.beams.forEach(b => {
    const { kind, i, n } = b.userData, x = (i - (n - 1) / 2) / Math.max(1, (n - 1) / 2);
    // 所有舞台燈群集中在「舞台正面的前面／前緣上方」：絕不插在播放 YouTube 的主螢幕前面
    if (kind === "truss") b.position.set(x * (st.w / 2), TRUSS_Y, front - 0.3);
    else if (kind === "pod") {
      const pi = Math.min(podN - 1, Math.floor(i / perPod)), sub = perPod > 1 ? ((i % perPod) / (perPod - 1)) * 2 - 1 : 0;
      const pd = podSpecs[pi];
      b.position.set(pd.x + Math.cos(pd.yaw) * sub * (pd.w * 0.38), pd.y, pd.z - Math.sin(pd.yaw) * sub * (pd.w * 0.38));
    }
    else if (kind === "mh") b.position.set(x * (st.w / 2 - 1.4), st.h + 0.14, front + 0.08);
    else if (kind === "up") b.position.set(x * (st.w / 2 - 0.8), 0.16, front + 0.55);
    else if (kind === "back") {
      // 舞台正前方兩側分列（避開中央主螢幕視線區），往上／往觀眾展開形成包圍式光牆
      const halfN = Math.max(1, n / 2), isR = i >= halfN;
      const local = halfN > 1 ? (i % halfN) / (halfN - 1) : 0.5;
      const inner = Math.min(st.w * 0.42, Math.max(mainW * 0.46, cg.w * 0.7));
      const outer = st.w / 2 - 0.6;
      const bx = (isR ? 1 : -1) * (inner + local * Math.max(1.5, outer - inner));
      b.position.set(bx, 0.16, front + 0.95);
    }
    else if (kind === "boom") b.position.set(boomX[i % 2], st.h + BOOM_Y[Math.floor(i / 2)], boomZ);
    else {
      const fz = Math.min(zBack - 6, wz - 4), fx = (i ? 1 : -1) * Math.min(30, wx - 8);
      b.position.set(fx, Math.min(20, roofY(fx, fz) - 2), fz);
    }
  });
  BEAMS.placeLenses();
  // 大場館專屬特效（世運對開門／噴水柱／台車繞場；大巨蛋交叉雷射扇＋液態天幕＋屋頂落點／大氣球繞場）
  const roofBounds = plan.shape === "circle" && plan.r ? { x: wx, z: wz, r: plan.r - 2, cx: pcx, cz: pcz } : { x: wx, z: wz };
  const venueFx = createVenueFx({
    scene, stage, U, st, mainScreen, cagePos, front, trussY: TRUSS_Y, zBack, venue, seats,
    fxCfg: lay.fx, roofY: roof.open ? null : roofY, roofBounds, mobile, reduce, silhouetteTex: adoSilTex, glowTex: adoGlowTex
  });
  // 全場館演唱會沉浸層（微塵光點、低空乾冰薄霧、銀テープ彩帶、桁架與吊艙盲閃／頻閃、籠後背光薄霧、第一人稱手中手燈）
  const immersion = createImmersion({
    scene, camera, U, st, front, trussY: TRUSS_Y, zBack, venue,
    towers: [
      ...boomX.flatMap(x => [4, 7].map(y => [x, st.h + y, boomZ + 0.3])),
      ...podSpecs.map(p => [p.x, p.y - 0.05, p.z + 0.25])
    ],
    backHaze: { x: cagePos.x, y: cagePos.y, z: backZ + 0.12, w: Math.max(7, cg.w * 1.45), h: Math.max(5.5, cg.h * 1.15) },
    mobile, reduce, glowTex: adoGlowTex
  });
  // 電影級多階 HDR Dual-Kawase 泛光＋變形鏡頭橫向光絲（場燈全亮、並排或低效能自動旁路）
  const bloom = createConcertBloom(renderer, { mobile });
  const BLOOM_SCALES = [1, 0.85, 0.7];
  let bloomScaleIdx = mobile ? 1 : 0;
  let bloomScale = BLOOM_SCALES[bloomScaleIdx];
  // 燈光師：每一幀照演出狀態和分鏡決定每組燈多亮、什麼陣型
  const lighting = LIGHTING.createLighting({ reduce }), TUNGSTEN = new Color("#ffb45e"), warmCol = new Color();
  // 追蹤燈照兩旁的樂手，不照籠子：Ado 正面不打光，只留剪影
  const followX = Math.min(st.w * 0.3, cg.w / 2 + 7), followZ = zStage(st.setback + Math.min(st.d - 2, cg.at[2] - st.setback + cg.d / 2 + 1.4));
  let fireAt = -99, fireAge = 99, lastT = 0, house = 1, houseTo = 1, showOn = false, showSrc = null, bootAt = -1;
  const maxPerfTier = mobile ? 1 : 2;
  let shock = 0, perfTier = maxPerfTier, lastShowS = null, handheldWasOn = false;
  function setPen(cols) {
    const c = setPenUniforms(U, cols && cols.length ? cols : ["#02b4f5", "#f8fafc"]);
    lipMat.uniforms.uMono.value = new Set(c.map(x => x.toLowerCase())).size < 2 ? 1 : 0;
    BEAMS.setColors(c);
  }
  setPen(["#02b4f5", "#f8fafc"]);
  // 沒選歌時的演出：120 BPM 的拍子空轉，手燈半舉
  function idleShow(t) {
    const swing = reduce ? 0 : t * 2, f = swing - Math.floor(swing);
    return { t, swing, amp: 0.42, hit: reduce ? 0 : Math.exp(-f * 3.2), raise: 0.35, colIdx: Math.floor(swing / 2), bright: 1, clap: 0, clapPulse: 0, jump: 0 };
  }
  // 場燈是中性暖白，開演後環境光轉成冷藍
  const WARM_HEMI = new Color("#fff3e2"), SHOW_HEMI = new Color("#7f93d8");
  const WARM_GROUND = new Color("#a89f92"), SHOW_GROUND = new Color("#1d202b");
  const HOUSE_BG = new Color(roof.open ? "#090f1d" : "#15161a"), SHOW_BG = new Color("#020308");
  // 走道階梯燈條、出口燈：場燈亮時低調，開演後變亮
  const STRIP_HOUSE = new Color("#c8b078"), STRIP_SHOW = new Color("#f5c86b");
  const EXIT_HOUSE = new Color("#247a58"), EXIT_SHOW = new Color("#34e09e");
  const FIRE_COL = new Color("#ff6b2b"), CAGE_BASE = new Color("#101c32"), dynCol = new Color(), scriptCol1 = new Color(), scriptCol2 = new Color();
  // 影片離線色彩時間軸狀態（取樣亮部重點色 c2 判斷是否真正高飽和翻色，避免暗灰背景色把舞台光束洗暗洗髒）
  const vidCol = { active: false, c1: new Color("#02b4f5"), c2: new Color("#5fd4ff"), hex1: null, hex2: null, luma: 0.6, vivid: false };
  const vidHsl1 = {}, vidHsl2 = {};
  function setVideoColor(c1, c2, luma) {
    if (!c1) {
      vidCol.active = false; vidCol.vivid = false; vidCol.hex1 = vidCol.hex2 = null;
      spillU.uVidMix.value = 0; deckReflU.uVidMix.value = 0;
      return;
    }
    vidCol.active = true;
    vidCol.c1.setRGB(c1[0], c1[1], c1[2]);
    if (c2) vidCol.c2.setRGB(c2[0], c2[1], c2[2]);
    else vidCol.c2.copy(vidCol.c1);
    vidCol.luma = MathUtils.clamp(luma == null ? 0.6 : luma, 0, 1);
    vidCol.c1.getHSL(vidHsl1);
    vidCol.c2.getHSL(vidHsl2);
    // 用兩色中較亮且高飽和的一色當舞台翻色候選，避開暗場影片的暗紫／暗褐背景平均色
    const best = vidHsl2.l > vidHsl1.l ? vidCol.c2 : vidCol.c1;
    const bestH = vidHsl2.l > vidHsl1.l ? vidHsl2 : vidHsl1;
    vidCol.vivid = bestH.s > 0.52 && bestH.l > 0.24 && vidCol.luma > 0.24;
    vidCol.hex1 = "#" + best.getHexString();
    vidCol.hex2 = "#" + (best === vidCol.c2 ? vidCol.c1 : vidCol.c2).getHexString();
    spillU.uVidCol.value.copy(best);
    spillU.uVidMix.value = 1;
    spillU.uVidLuma.value = vidCol.luma;
    deckReflU.uVidCol.value.copy(best);
    deckReflU.uVidMix.value = 1;
    deckReflU.uVidLuma.value = vidCol.luma;
  }
  function updateShow(now, dt) {
    house += (houseTo - house) * Math.min(1, dt * (reduce ? 60 : 2.5));
    // 雙態 PMREM 無縫切換（house = 0.5 過零點壓低環境光強度再切貼圖，避免開燈／熄燈反射硬切跳閃）
    if (envMap.house && envMap.show) {
      const wantShow = house < 0.5;
      if (wantShow !== (curEnvKind === "show")) {
        curEnvKind = wantShow ? "show" : "house";
        scene.environment = wantShow ? envMap.show : envMap.house;
      }
      const seam = Math.min(1, Math.abs(house - 0.5) * 4);
      const targetEnv = wantShow ? (0.48 + (lastShowS ? (lastShowS.hit || 0) * 0.14 : 0)) : 0.44;
      scene.environmentIntensity = targetEnv * (0.18 + 0.82 * seam);
    }
    hemi.intensity = 0.16 + 1.48 * house;
    hemi.color.copy(SHOW_HEMI).lerp(WARM_HEMI, house);
    hemi.groundColor.copy(SHOW_GROUND).lerp(WARM_GROUND, house);
    if (shellRes && shellRes.lightsMat) shellRes.lightsMat.opacity = 0.05 + 0.87 * house;   // 開演後頂棚燈只留一點餘光
    if (boardsMat) boardsMat.color.setScalar(0.1 + 0.9 * house);
    if (stripsMat) {
      stripsMat.color.copy(STRIP_SHOW).lerp(STRIP_HOUSE, house);
      stripsMat.opacity = 0.72 - 0.47 * house;
    }
    if (exitMat) exitMat.color.copy(EXIT_SHOW).lerp(EXIT_HOUSE, house);
    U.uHouse.value = house;
    key.intensity = 1.5 * house;
    scene.background.copy(SHOW_BG).lerp(HOUSE_BG, house);
    scene.fog.color.copy(scene.background);
    scene.fog.density = HOUSE_FOG_D + (SHOW_FOG_D - HOUSE_FOG_D) * (1 - house);
    // matcap 不吃燈光：場燈全亮是原色，開演後降到 0.32 倍
    const steel = 0.32 + 0.68 * house;
    bezelMat.color.copy(BEZEL_TINT).multiplyScalar(steel);
    rigMat.color.copy(RIG_TINT).multiplyScalar(steel);
    darkMat.color.copy(TRUSS_TINT).multiplyScalar(steel);
    // 主螢幕：開演前待機（暗），開演那一下閃幾下開機（2.7）
    if (mainScreen) {
      const k = bootAt < 0 ? 1 : Math.min(1, (now - bootAt) / 900);
      const lvl = showOn && !reduce && k < 1 ? (k < 0.35 ? (Math.floor(k * 26) % 2 ? 0.85 : 0.12) : 0.35 + 0.65 * (k - 0.35) / 0.65)
        : 0.22 + 0.78 * (1 - house);
      const on = showOn && k >= 1 ? Math.max(lvl, 1 - house * 0.78) : lvl;
      if (mainScreen.art.uniforms && mainScreen.art.uniforms.uLvl) mainScreen.art.uniforms.uLvl.value = on;
      else if (mainScreen.art.color) mainScreen.art.color.setScalar(on);
      led.setLevel(on);
    }
    if (arriveMs >= 0) crowdCount(dt);
    heads.visible = !(mode === "over" && heatMode !== "level" && !showOn);
    fx.visible = sticks.visible = showOn || house < 0.98;
    if (!fx.visible) {
      stageLight.color.set("#7cc8ff"); stageLight.intensity = 0.45;
      cageLight.color.set("#5fd4ff"); cageLight.intensity = 44;
      bounceLight.intensity = 0;
      rimColU.value.set("#5fd4ff");
      metal.emissive.copy(CAGE_BASE); metal.emissiveIntensity = 0.24;
      coneMat.uniforms.uCol.value.set("#7cc8ff"); coneMat.uniforms.uI.value = 0.22;
      adoGlow.material.color.set("#5fd4ff"); adoGlow.material.opacity = 0.45;
      adoGlow.position.set(0, 0.95, -0.18);
      adoModel.reset();
      const preHalo = 0.055 * (0.4 + 0.6 * led.level());
      for (const h of screenHalos) { h.mat.color.set("#3898e8"); h.mat.opacity = preHalo; }
      venueFx.update(dt, showOn, null, house);
      const effPr = pixelRatio * (bloom.supported && perfTier > 0 && (1 - house) >= 0.04 ? bloomScale : 1);
      immersion.update(dt, false, null, { house, mode, cmp, pr: effPr });
      lastShowS = null; shock = 0; lighting.reset();
      U.uWarmHeat.value = 0; U.uStrobeK.value = 0; U.uBlackout.value = 0; U.uHdr.value = 0;
      if (handheldWasOn && mode === "seat" && seat && !fly && !walk) { handheldWasOn = false; applySeatCam(); }
      if (mode !== "ado") { ado.visible = true; adoGlow.visible = true; }
      led.update(now, dt, null, false);
      return;
    }
    const t = now / 1000, s = (showSrc && showSrc(t)) || idleShow(t);
    lastShowS = s;
    applyShowState(U, s);
    led.update(now, dt, s, showOn);
    if (s.fire) { fireAt = s.t; fireAge = 0.02; shock = Math.max(shock, 0.95); }
    else if (fireAt > s.t + 0.5) { fireAt = -99; fireAge = 99; }     // 倒帶到噴火之前：火柱收掉
    else if (fireAge < 3) fireAge += dt;
    shock = Math.max(0, shock - dt * 1.9);
    lastT = s.t;
    flames.visible = applyFire(U, fireAge);
    const vidFeed = vidCol.active ? { active: true, c1: vidCol.hex1, c2: vidCol.hex2, luma: vidCol.luma, vivid: vidCol.vivid } : null;
    const L = lighting.step(s, led.currentSeg(), U.uFireK.value, dt, vidFeed);
    venueFx.update(dt, showOn, s, house, L.laserGain, L);
    const effPr = pixelRatio * (bloom.supported && perfTier > 0 && (1 - house) >= 0.04 ? bloomScale : 1);
    immersion.update(dt, showOn, s, { house, mode, cmp, pr: effPr, light: L });
    // 舞台前緣像素燈條模式（GLP X4 Bar / JDC1）與獨奏樂手勾邊強化
    lipMat.uniforms.uBarMode.value = L.barMode || 0;
    lipMat.uniforms.uBarAccent.value.set(L.c2 || "#eef6ff");
    for (const bm of bandInfo.list) {
      const focused = (L.solo < 0 && bm.role === "guitar") || (L.solo > 0 && bm.role === "bass");
      bm.mesh.material.uniforms.uRim.value = focused ? 1.45 : bm.baseRim;
    }
    // 繞場中 Ado 走出籠子（在氣球／台車上），籠子裡暫時不重複顯示剪影
    if (mode !== "ado") {
      const inCage = !venueFx.isRoam();
      ado.visible = inCage;
      adoGlow.visible = inCage;
    }
    // 動態舞台反光：單曲時間碼腳本直接走腳本色；一般歌曲以歌曲官方應援主色為骨幹、柔和融合影片高光色（不讓暗場畫面把全場亮度砍半）
    const fk = U.uFireK.value, hit = s.hit || 0, raise = s.raise || 0;
    const vLuma = vidCol.active ? (0.80 + Math.min(0.38, vidCol.luma * 0.68)) : 1.0;
    dynCol.copy(U.uC1.value);
    if (L.c1) {
      scriptCol1.set(L.c1);
      dynCol.copy(scriptCol1);
      if (vidCol.active) dynCol.lerp(vidCol.c2, 0.2);
    } else if (vidCol.active) {
      dynCol.lerp(vidCol.c2, 0.45);
    }
    dynCol.lerp(FIRE_COL, fk * 0.78);
    rimColU.value.copy(dynCol);
    const showK = 1 - house;
    // 燈光師的層次：amb 是整體能量（主歌約 0.6、高潮約 1.35 倍），盲閃亮時暖光灑到看台前緣，跟舞台的冷色對比
    const amb = L.blackout ? 0.12 : 0.42 + L.energy, heat = L.blinderThermal;
    U.uStageCol.value.copy(dynCol);
    U.uWarmHeat.value = heat;
    U.uBeamSweep.value = L.sweep;
    U.uStrobeK.value = L.strobe;
    U.uBlackout.value = L.blackout;
    warmCol.copy(dynCol).lerp(TUNGSTEN, Math.min(0.82, heat * 1.15));
    // 大氣散射染色：場館空氣霧氣吸收並散射微量舞台／盲閃／火光色，黑場時沉回深黑
    scene.fog.color.lerp(warmCol, showK * Math.min(0.14, 0.09 * amb + fk * 0.08 + heat * 0.05));
    scene.fog.density = HOUSE_FOG_D + (SHOW_FOG_D * (0.90 + 0.25 * amb + fk * 0.32) - HOUSE_FOG_D) * showK;
    hemi.groundColor.lerp(warmCol, showK * (0.24 + hit * 0.14 + fk * 0.32) * Math.min(1, amb));
    hemi.color.lerp(warmCol, showK * (0.16 + hit * 0.1 + fk * 0.22 + heat * 0.2) * Math.min(1.2, amb));
    hemi.intensity += showK * ((hit * 0.08 + raise * 0.05 + fk * 0.14) * vLuma * amb + heat * 0.12);
    stageLight.color.copy(dynCol);
    stageLight.intensity = (0.95 + hit * 0.95 + raise * 0.55 + fk * 1.4) * vLuma * amb;
    cageLight.color.copy(dynCol);
    cageLight.intensity = (56 + hit * 56 + raise * 32 + fk * 88) * vLuma * amb;
    bounceLight.color.copy(warmCol);
    bounceLight.intensity = showK * ((38 + hit * 42 + raise * 24 + fk * 78) * vLuma * amb + heat * 110 + L.strobe * 46);
    metal.emissive.copy(CAGE_BASE).lerp(dynCol, 0.55 + hit * 0.35 + fk * 0.4);
    metal.emissiveIntensity = (0.42 + hit * 0.45 + raise * 0.22 + fk * 0.75) * vLuma * amb;
    if (L.c2 || L.c1) coneMat.uniforms.uCol.value.copy(scriptCol2.set(L.c2 || L.c1));
    else coneMat.uniforms.uCol.value.copy(vidCol.active ? vidCol.c2 : dynCol);
    coneMat.uniforms.uI.value = L.cageCone * (0.85 + hit * 0.35 + fk * 0.4) * vLuma;
    // 剪影的背光：跟著籠後背光走，黑場時一起暗
    adoGlow.material.color.copy(dynCol);
    adoGlow.material.opacity = (0.12 + L.back * 0.62 + hit * 0.2 + fk * 0.3) * Math.min(1.25, vLuma) * (L.blackout ? 0.2 : 1);
    const ledLvl = led.level();
    for (const h of screenHalos) {
      h.mat.color.copy(h.isMain && vidCol.active ? vidCol.c1 : dynCol);
      h.mat.opacity = ((h.isMain ? 0.24 : 0.28) * ledLvl + hit * 0.14 + raise * 0.07 + fk * 0.12) * vLuma;
    }
    adoModel.update(t, s, showOn);
    if (!reduce) {
      const sway = Math.sin(s.swing * Math.PI * 0.5) * (0.045 + raise * 0.04);
      const bob = hit * 0.026 + (s.jump || 0) * Math.abs(Math.sin(s.swing * Math.PI)) * 0.14;
      adoGlow.position.set(sway, 0.95 + bob, -0.18);
    }
    BEAMS.update(s, {
      light: L, dt, floorY: 0, decks, apex,
      roofY: roof.open ? null : roofY,
      roofBounds,
      follow: (b, st2, out) => {
        // 吉他／貝斯獨奏時，追蹤燈主動聚焦到該位樂手剪影位置，平常照兩側樂團（Ado 正面永遠不打正面光）
        if (L.solo < 0 && bandInfo.guitar) return out.set(bandInfo.guitar.x + Math.sin(st2.t * 0.4 + b.userData.ph) * 0.5, st.h + 1.0, bandInfo.guitar.z);
        if (L.solo > 0 && bandInfo.bass) return out.set(bandInfo.bass.x + Math.sin(st2.t * 0.4 + b.userData.ph) * 0.5, st.h + 1.0, bandInfo.bass.z);
        return out.set((b.userData.i ? 1 : -1) * followX + Math.sin(st2.t * 0.21 + b.userData.ph) * 1.2, st.h + 0.9, followZ + Math.sin(st2.t * 0.17 + b.userData.ph) * 0.6);
      }
    });
  }

  // ── 主螢幕的三種畫面：art 靜態手燈色畫面、video 挖洞放 YouTube、lyrics 程式畫的歌詞＋手燈色（?screen=lyrics、影片載不到時） ──
  // 挖洞：螢幕用「寫入透明」的材質畫（顏色、alpha 都寫 0，不混色），前面的籠子、人頭照常寫深度和顏色，會正確擋住影片
  // 影片元素放在 canvas 下面，每一幀算一個透視變換（matrix3d）把它的四個角對到主螢幕四個角投影到畫面上的位置：
  // 跟 three.js 的 CSS3DRenderer 看起來一樣（照座位角度有透視），但只有一層、用畫面像素，不靠 perspective＋preserve-3d 的巢狀圖層和
  // 很小的縮放——iPhone Safari 在那種寫法下從側面看會整塊不畫（2026-12 實機：F 區 9 排 96 號主螢幕全黑）
  const VIDEO_PX = 1280;                                       // 影片元素的 CSS 寬度
  const holeMat = new MeshBasicMaterial({ color: 0x000000, transparent: false, opacity: 0, blending: NoBlending, fog: false });
  let screenMode = "art", vLayer = null, vEl = null, vH = 0, lyricTex = null;
  const mE = new Matrix4(), mM = new Matrix4(), mVp = new Matrix4(), mInv = new Matrix4(), camLocal = new Vector3();
  function ensureLayer() {
    if (vLayer) return;
    vLayer = document.createElement("div");
    vLayer.className = "venue-css3d";
    vLayer.setAttribute("aria-hidden", "true");
    Object.assign(vLayer.style, { position: "absolute", inset: "0", pointerEvents: "none", overflow: "hidden" });
    container.insertBefore(vLayer, renderer.domElement);
  }
  function setScreen(mode, opts = {}) {
    if (!mainScreen) return;
    const { sc, mesh } = mainScreen;
    if (vEl) { vEl.remove(); vEl = null; }
    screenMode = mode;
    if (mode === "video" && opts.el) {
      ensureLayer();
      const el = opts.el;
      vH = Math.round(VIDEO_PX * sc.h / sc.w);
      Object.assign(el.style, { position: "absolute", left: "0", top: "0", width: VIDEO_PX + "px", height: vH + "px", background: "#000", transformOrigin: "0 0", visibility: "hidden" });
      vLayer.appendChild(el);
      vEl = el;
      mesh.material = holeMat;
      vLayer.hidden = false;
    } else {
      if (vLayer) vLayer.hidden = true;
      if (mode === "lyrics") {
        if (!lyricTex) lyricTex = lyricsTexture(sc.w / sc.h);
        lyricTex.draw(opts);
        mesh.material = lyricTex.material;
      } else mesh.material = mainScreen.art;
    }
  }
  // 每一幀把影片元素貼到主螢幕：元素像素 → 螢幕上的公尺 → 世界 → 鏡頭 → 投影 → 畫面像素，合成一個 4×4 給 matrix3d
  // 第三列換成 (0,0,1,0)：深度用不到（只畫平面），留著讓矩陣可逆（不可逆的變換瀏覽器不畫）；鏡頭在螢幕背面時不放影片、換回手燈色畫面
  function placeVideo() {
    const { sc, mesh } = mainScreen;
    const w = container.clientWidth, h = container.clientHeight;
    mesh.updateMatrixWorld();
    camera.updateMatrixWorld();
    camLocal.setFromMatrixPosition(camera.matrixWorld).applyMatrix4(mInv.copy(mesh.matrixWorld).invert());
    const front = camLocal.z > 0.05;
    mesh.material = front ? holeMat : mainScreen.art;
    if (!front || !w || !h) { vEl.style.visibility = "hidden"; return; }
    mE.set(sc.w / VIDEO_PX, 0, 0, -sc.w / 2, 0, -sc.h / vH, 0, sc.h / 2, 0, 0, 1, 0, 0, 0, 0, 1);
    mVp.set(w / 2, 0, 0, w / 2, 0, -h / 2, 0, h / 2, 0, 0, 1, 0, 0, 0, 0, 1);
    mM.multiplyMatrices(camera.projectionMatrix, camera.matrixWorldInverse).multiply(mesh.matrixWorld).multiply(mE).premultiply(mVp);
    const e = mM.elements;                                     // 直行優先（column-major），跟 CSS matrix3d 一樣
    e[2] = 0; e[6] = 0; e[10] = 1; e[14] = 0;
    vEl.style.transform = "matrix3d(" + e.map(v => +v.toPrecision(9)).join(",") + ")";
    vEl.style.visibility = "visible";
  }
  // lyrics 模式：換句時更新畫面（{ line 日文歌詞, cue 動作標籤, pen 手燈色 }）
  function setScreenText(opts) { if (screenMode === "lyrics" && lyricTex) lyricTex.draw(opts); }

  // ── 觀眾：每個有賣的座位一個人（舞台後方的區不賣，空著）；自己與並排比較座位改由著色器 uniform uSkipA/B 隱藏，免重傳 GPU 緩衝 ──
  // 人偶是轉向鏡頭的頭肩剪影＋一支手燈（fx/penlights.js），身高照 heights（shared/venue.js 的 crowdHeight，遮擋計算用同一群人）
  // 手機最多 6,000 人（身邊 14m 全滿）、桌機超過 30,000 人時身邊 22m 全滿、遠處優雅抽稀以保住大場館流暢度
  const people = [];
  for (let i = 0; i < seats.length; i++) if (!behind.has(seats[i].block)) people.push(i);
  const CAP = mobile ? 6000 : 30000;
  const NEAR_R = mobile ? 14 : 22, NEAR_R2 = NEAR_R * NEAR_R;
  const REFILL_R2 = mobile ? 16 : 36; // 單步換位或相鄰幾排內只改 uSkipA/B，零 GPU 緩衝上傳
  const crowdN = Math.min(CAP, people.length);
  // 頭肩與手燈共用 aBase、aMeta 緩衝區，省下 1/3 GPU 記憶體與上傳量
  const headGeoC = crowdGeo({ aBase: 3, aSeed: 4, aMeta: 2 }, crowdN);
  const stickGeoC = crowdGeo({ aSeed: 4 }, crowdN);
  stickGeoC.setAttribute("aBase", headGeoC.attributes.aBase);
  stickGeoC.setAttribute("aMeta", headGeoC.attributes.aMeta);
  const heads = new Mesh(headGeoC, headMaterial(U, { billboard: true, base: [0.03, 0.035, 0.05], lit: [0.2, 0.22, 0.3] }));
  const sticks = new Mesh(stickGeoC, stickMaterial(U, { billboard: true, near: [0.45, 0.95] }));
  heads.frustumCulled = sticks.frustumCulled = false;
  heads.renderOrder = -1;                                         // 透明＋depthWrite 觀眾必須在所有光束／透明物件之前畫，避免蓋掉前方光束
  sticks.renderOrder = 2;
  sticks.visible = false;
  scene.add(heads, sticks);
  const rnd01 = i => { let h = Math.imul(i ^ 0x9e3779b9, 0x85ebca6b); h ^= h >>> 13; h = Math.imul(h, 0xc2b2ae35); h ^= h >>> 16; return (h >>> 0) / 4294967296; };
  // 進場順序隨機打散：開演前「觀眾陸續坐滿」只要慢慢增加畫的人數（2.7）
  people.sort((a, b) => rnd01(a * 7 + 5) - rnd01(b * 7 + 5));
  let crowdFull = 0, arriveMs = -1, crowdBuilt = false, crowdAnchor = null;
  const ARRIVE_MS = 7000;
  function crowdCount(dt = 0) {
    let n = crowdFull;
    if (arriveMs >= 0 && !reduce && !showOn) {
      arriveMs += Math.max(0, dt) * 1000;
      const k = Math.min(1, arriveMs / ARRIVE_MS);
      n = Math.round(crowdFull * (1 - Math.pow(1 - k, 2)));
      if (k >= 1) arriveMs = -1;
    } else arriveMs = -1;
    headGeoC.instanceCount = stickGeoC.instanceCount = n;
  }
  function setSkipUniforms(me, me2) {
    const a = U.uSkipA.value, b = U.uSkipB.value;
    if (me) { a[0] = me.x; a[1] = me.y; a[2] = me.z; } else { a[0] = a[1] = a[2] = 1e9; }
    if (me2) { b[0] = me2.x; b[1] = me2.y; b[2] = me2.z; } else { b[0] = b[1] = b[2] = 1e9; }
  }
  function fillCrowd(me, me2) {
    setSkipUniforms(me, me2);
    const thin = people.length > CAP;
    // 在錨點附近（桌機 6m／手機 4m 內）單步換位免重傳緩衝；跨區跳位才重排近景由遠到近繪製順序
    if (crowdBuilt) {
      if (!me && !crowdAnchor) return;
      if (me && crowdAnchor) {
        const dx = me.x - crowdAnchor[0], dz = me.z - crowdAnchor[1];
        if (dx * dx + dz * dz < REFILL_R2) return;
      }
    }
    crowdBuilt = true;
    crowdAnchor = me ? [me.x, me.z] : null;
    const hb = headGeoC.attributes.aBase.array, hs = headGeoC.attributes.aSeed.array, hm = headGeoC.attributes.aMeta.array;
    const ss = stickGeoC.attributes.aSeed.array;
    const nearReserve = mobile ? 600 : 2800;
    const keepRate = Math.max(0.05, (CAP - nearReserve) / Math.max(1, people.length));
    const mx = me ? me.x : 0, mz = me ? me.z : 0;
    let n = 0;
    // 先寫遠處觀眾、最後寫身邊 NEAR_R 內觀眾（並依距離由遠到近排序）：
    // 確保近景柔邊（假景深）正確混合在後方觀眾之上而非露底，且抽稀模式保留 100% 周遭滿座
    const writePerson = (i, s) => {
      const h = heights ? heights[i] : 1.65, size = h / 1.65;
      const ph = rnd01(i * 3 + 1), lit = rnd01(i * 3 + 2), order = s.row + s.num;
      const n2 = n * 2, n3 = n * 3, n4 = n * 4;
      hb[n3] = s.x; hb[n3 + 1] = s.y; hb[n3 + 2] = s.z;
      hm[n2] = s.yaw; hm[n2 + 1] = h;
      hs[n4] = ph; hs[n4 + 1] = order; hs[n4 + 2] = lit; hs[n4 + 3] = size;
      ss[n4] = ph; ss[n4 + 1] = order; ss[n4 + 2] = lit; ss[n4 + 3] = 0.7 + lit * 0.2;
      n++;
    };
    if (me) {
      const nearIdx = [];
      for (let k = 0; k < people.length; k++) {
        const i = people[k], s = seats[i];
        const dx = s.x - mx, dz = s.z - mz;
        const d2 = dx * dx + dz * dz;
        if (d2 < NEAR_R2) nearIdx.push([i, d2]);
      }
      nearIdx.sort((a, b) => b[1] - a[1]);
      const farCap = Math.max(0, crowdN - nearIdx.length);
      for (let k = 0; k < people.length && n < farCap; k++) {
        const i = people[k], s = seats[i];
        const dx = s.x - mx, dz = s.z - mz;
        if (dx * dx + dz * dz < NEAR_R2) continue;
        if (thin && rnd01(i) >= keepRate) continue;
        writePerson(i, s);
      }
      for (let k = 0; k < nearIdx.length && n < crowdN; k++) {
        const i = nearIdx[k][0];
        writePerson(i, seats[i]);
      }
    } else {
      for (let k = 0; k < people.length && n < crowdN; k++) {
        const i = people[k], s = seats[i];
        if (thin && rnd01(i) >= keepRate) continue;
        writePerson(i, s);
      }
    }
    crowdFull = n;
    crowdCount(0);
    headGeoC.attributes.aBase.needsUpdate = true;
    headGeoC.attributes.aSeed.needsUpdate = true;
    headGeoC.attributes.aMeta.needsUpdate = true;
    stickGeoC.attributes.aSeed.needsUpdate = true;
  }
  if (arrive) arriveMs = 0;

  // ── 選到的座位：俯瞰時一根光柱標出來 ──
  const pin = new Group();
  const beam = new Mesh(new CylinderGeometry(0.25, 0.25, 30, 12, 1, true), new MeshBasicMaterial({ color: "#f59e0b", transparent: true, opacity: 0.35, blending: AdditiveBlending, depthWrite: false, toneMapped: false }));
  beam.position.y = 15;
  pin.add(beam);
  const ring = new Mesh(new CylinderGeometry(0.9, 0.9, 0.06, 24), new MeshBasicMaterial({ color: "#f59e0b", toneMapped: false }));
  ring.position.y = 0.05;
  pin.add(ring);
  pin.visible = false;
  scene.add(pin);

  // ── 兩個座位並排（2.8）：同一個畫布切兩半，左（上）是你操作的鏡頭，右（下）是比較的座位、看著籠子 ──
  let cmp = null;
  const cam2 = new PerspectiveCamera(50, 1, 0.2, 500 * big);
  const pin2 = pin.clone(true);
  pin2.traverse(o => { if (o.material) { o.material = o.material.clone(); o.material.color.set("#5fd4ff"); } });
  pin2.traverse(o => o.layers.set(1));                                 // B 的光柱只給 A 的鏡頭看（B 自己就站在光柱裡）
  camera.layers.enable(1);
  camera.layers.enable(2); cam2.layers.enable(2);                       // LED 在第 2 層（觀眾鏡頭不拍）
  camera.layers.enable(4); cam2.layers.enable(4);                       // 座椅、屋頂在第 4 層（觀眾鏡頭不拍）
  scene.add(pin2);
  const splitVert = () => container.clientHeight > container.clientWidth * 1.05;   // 直的畫面上下切

  // ── 鏡頭 ──
  const orbit = new OrbitControls(camera, renderer.domElement);
  orbit.target.copy(overTarget);
  orbit.enableDamping = true;
  orbit.dampingFactor = 0.08;
  orbit.minDistance = 12;
  orbit.maxDistance = 170 * big;
  orbit.maxPolarAngle = Math.PI / 2 - 0.04;
  orbit.update();
  // 待機節電降幀：有互動或狀態變更時喚醒全速 60fps，靜止超過 800ms 且未開演時自動降到 ~11fps 避免手機挑座位先發燙降頻
  let activeUntil = performance.now() + 1400, lastDraw = 0;
  const wake = (ms = 800) => { activeUntil = Math.max(activeUntil, performance.now() + ms); };
  orbit.addEventListener("change", () => wake(650));

  let mode = "over", seat = null, seatIdx = -1, eyeH = 1.55;
  let yaw = 0, pitch = 0, hfov = HFOV, fwdYaw = 0;   // 座位視角：yaw/pitch 是看的方向（弧度，three.js 的轉法）
  let fly = null;
  const cageTarget = new Vector3(...targets.cage);
  // Ado 視角：眼睛在籠子正中、離籠子地板 1.5m，面向觀眾（+z）
  const adoEye = cagePos.clone().add(new Vector3(0, ADO_EYE_HEIGHT, 0));
  const HFOV_ADO = 80;
  const eyePos = () => (mode === "ado" ? adoEye.clone() : new Vector3(seat.x, seat.y + eyeH, seat.z));
  const looking = () => mode === "seat" || mode === "ado";      // 眼睛固定、拖曳轉頭的模式
  const hfovMax = () => (mode === "ado" ? HFOV_ADO : HFOV);

  // 倍數：肉眼預設視角（座位 60°、Ado 視角 80°）÷ 現在的視角；俯瞰時是 1
  const zoomNow = () => (looking() ? +(hfovMax() / hfov).toFixed(2) : 1);
  // 真實大小：畫面在你眼前佔多大角度，就給 3D 鏡頭多大的視角，畫面裡的東西跟現場看到的一樣大
  //   life = { mm: 一個 CSS 像素幾 mm, dist: 眼睛離螢幕幾 mm }（頁面負責估、讓人校正）；轉手機、改視窗大小時跟著重算
  //   這是「現場肉眼的大小」，不是望遠鏡，所以不受 HFOV_MIN 限制（手機上大約 4–5 倍）
  let life = null;
  const lifeHfov = () => {
    const w = (cmp && !splitVert() ? container.clientWidth / 2 : container.clientWidth) * life.mm;
    return MathUtils.clamp(MathUtils.radToDeg(2 * Math.atan(w / 2 / life.dist)), 3, hfovMax());
  };
  // 自己拉倍數（＋－、雙指、滾輪）就離開真實大小
  const lifeOff = () => { if (life) { life = null; zoomSent = null; } };
  let zoomSent = null;
  function setFov() {
    if (life && looking()) hfov = lifeHfov();
    const aspect = camera.aspect || 1;
    const h = looking() ? hfov : 62;
    camera.near = mode === "over" ? 1.5 : 0.2;
    camera.fov = Math.min(80, MathUtils.radToDeg(2 * Math.atan(Math.tan(MathUtils.degToRad(h) / 2) / aspect)));
    camera.updateProjectionMatrix();
    const z = zoomNow();
    if (onZoom && z !== zoomSent) { zoomSent = z; onZoom(z, !!life); }
  }
  function lookDir() {
    return new Vector3(Math.sin(yaw) * Math.cos(pitch), Math.sin(pitch), Math.cos(yaw) * Math.cos(pitch));
  }
  function aimAt(p) {
    const d = p.clone().sub(camera.position);
    yaw = Math.atan2(d.x, d.z);
    pitch = Math.atan2(d.y, Math.hypot(d.x, d.z));
  }
  const wrap = a => Math.atan2(Math.sin(a), Math.cos(a));
  function clampLook() {
    const rel = wrap(yaw - fwdYaw), lim = MathUtils.degToRad(150);
    yaw = fwdYaw + MathUtils.clamp(rel, -lim, lim);
    pitch = MathUtils.clamp(pitch, -MathUtils.degToRad(60), MathUtils.degToRad(60));
  }
  function applySeatCam(oy = 0, dyaw = 0, dpitch = 0) {
    const p = eyePos();
    if (oy) p.y += oy;
    camera.position.copy(p);
    const y = yaw + dyaw, pt = pitch + dpitch;
    camera.lookAt(p.x + Math.sin(y) * Math.cos(pt), p.y + Math.sin(pt), p.z + Math.cos(y) * Math.cos(pt));
  }

  function startFly(toPos, toLook, done) {
    const fromPos = camera.position.clone();
    const fromLook = camera.position.clone().add(camera.getWorldDirection(new Vector3()).multiplyScalar(20));
    if (reduce) { camera.position.copy(toPos); camera.lookAt(toLook); done(); return; }
    const mid = fromPos.clone().lerp(toPos, 0.5);
    const ctrl = new Vector3(mid.x * 0.5, Math.max(fromPos.y, toPos.y) + Math.min(30, fromPos.distanceTo(toPos) * 0.35), mid.z * 0.5);
    fly = { t0: performance.now(), dur: 1200, fromPos, toPos, fromLook, toLook, ctrl, done };
  }
  function stepFly(now) {
    const k = Math.min(1, (now - fly.t0) / fly.dur), e = k < 0.5 ? 4 * k * k * k : 1 - Math.pow(-2 * k + 2, 3) / 2;
    const a = fly.fromPos.clone().lerp(fly.ctrl, e), b = fly.ctrl.clone().lerp(fly.toPos, e);
    camera.position.copy(a.lerp(b, e));
    camera.lookAt(fly.fromLook.clone().lerp(fly.toLook, e));
    if (k >= 1) { const d = fly.done; fly = null; d(); }
  }

  // 籠子裡的剪影、背光和光錐：Ado 視角時藏起來（鏡頭就在那裡）
  function showAdo(on) { ado.visible = on; adoGlow.visible = on; cone.visible = on; }
  function enterAdo(opts = {}) {
    walk = null;
    mode = "ado";
    useSeatColors(false);
    orbit.enabled = false;
    labels.visible = false;
    if (ceilingGroup) ceilingGroup.visible = true;
    if (sectionSigns && sectionSigns.mesh) sectionSigns.mesh.visible = true;
    pin.visible = !!seat;                                       // 從舞台上找得到你的座位
    showAdo(false);
    fwdYaw = 0;
    hfov = HFOV_ADO;
    const look = seat ? new Vector3(seat.x, seat.y + 1, seat.z) : new Vector3(0, 6, zBack);
    const finish = () => { camera.position.copy(adoEye); aimAt(look); clampLook(); applySeatCam(); setFov(); };
    if (opts.fly) startFly(adoEye, look, finish);
    else finish();
  }
  // ── 從入口走到座位（2.6）：沿著路線走，看前方 5m，最後轉向籠子；點畫面跳過 ──
  let walk = null;
  function startWalk(pts, eye, done) {
    const P = pts.map(p => new Vector3(p.at[0], p.at[1] + eye, p.at[2]));
    const cum = [0];
    for (let i = 1; i < P.length; i++) cum.push(cum[i - 1] + P[i].distanceTo(P[i - 1]));
    const L = cum[cum.length - 1];
    mode = "walk";
    useSeatColors(false);
    fly = null;
    orbit.enabled = false;
    labels.visible = false;
    if (ceilingGroup) ceilingGroup.visible = true;
    if (sectionSigns && sectionSigns.mesh) sectionSigns.mesh.visible = true;
    pin.visible = true;
    showAdo(true);
    hfov = HFOV;
    setFov();
    walk = { P, cum, L, t0: performance.now(), speed: Math.max(3, L / 14), done, look: null };
    stepWalk(walk.t0);
  }
  function walkAt(d) {
    const { P, cum } = walk;
    let i = 1;
    while (i < P.length - 1 && cum[i] < d) i++;
    const k = cum[i] > cum[i - 1] ? (d - cum[i - 1]) / (cum[i] - cum[i - 1]) : 1;
    return P[i - 1].clone().lerp(P[i], MathUtils.clamp(k, 0, 1));
  }
  function stepWalk(now) {
    const w = walk;
    let d;
    if (reduce) {                                                        // 減少動態：每 1.2 秒跳到下一個點
      const i = Math.min(w.P.length - 1, Math.floor((now - w.t0) / 1200));
      d = w.cum[i];
    } else d = Math.min(w.L, ((now - w.t0) / 1000) * w.speed);
    const pos = walkAt(d);
    const ahead = walkAt(Math.min(w.L, d + 5)).setY(pos.y);
    const toCage = MathUtils.clamp(1 - (w.L - d) / 6, 0, 1);
    const target = ahead.distanceTo(pos) < 0.3 ? cageTarget.clone() : ahead.lerp(cageTarget, toCage * toCage);
    w.look = w.look ? w.look.lerp(target, reduce ? 1 : 0.12) : target;
    camera.position.copy(pos);
    camera.lookAt(w.look);
    if (d >= w.L && (!reduce || now - w.t0 >= 1200 * w.P.length)) endWalk();
  }
  function endWalk() {
    const done = walk && walk.done;
    walk = null;
    enterSeat({ fly: false });
    if (done) done();
  }
  function enterSeat(opts = {}) {
    walk = null;
    showAdo(true);
    mode = "seat";
    useSeatColors(false);
    orbit.enabled = false;
    labels.visible = false;
    if (ceilingGroup) ceilingGroup.visible = true;
    if (sectionSigns && sectionSigns.mesh) sectionSigns.mesh.visible = true;
    pin.visible = false;
    fwdYaw = seat.yaw;
    const to = eyePos();
    const finish = () => { camera.position.copy(to); aimAt(cageTarget); clampLook(); applySeatCam(); setFov(); };
    hfov = HFOV;
    if (opts.fly) startFly(to, cageTarget, finish);
    else finish();
  }
  function enterOver(opts = {}) {
    walk = null;
    showAdo(true);
    mode = "over";
    useSeatColors(true);
    ensureLabels();
    labels.visible = true;
    if (ceilingGroup) ceilingGroup.visible = false;
    if (sectionSigns && sectionSigns.mesh) sectionSigns.mesh.visible = false;
    pin.visible = !!seat;
    setFov();
    let pos = overPos.clone(), target = overTarget.clone();
    if (seat) {
      // 從座位往後上方拉開（背對籠子的方向），看得到座位和舞台：地板前排不會拉到舞台後面去
      const s = new Vector3(seat.x, seat.y, seat.z), away = new Vector3(seat.x - cageTarget.x, 0, seat.z - cageTarget.z).normalize();
      pos = s.clone().add(away.multiplyScalar(22)).add(new Vector3(0, 24, 0));
      target = s.clone().lerp(cageTarget, 0.45);
    }
    const finish = () => { camera.position.copy(pos); orbit.target.copy(target); orbit.enabled = true; orbit.update(); };
    if (opts.fly) { orbit.enabled = false; startFly(pos, target, finish); }
    else finish();
  }

  const PICKED_HEAT = new Color("#ffffff");
  function highlight(i) {
    if (seatIdx >= 0 && seatLoc[seatIdx]) {
      const prev = seatLoc[seatIdx];
      prev.mesh.setColorAt(prev.localIdx, activeColor[seatIdx] || baseColor[seatIdx]);
      prev.mesh.instanceColor.needsUpdate = true;
    }
    seatIdx = i;
    if (i >= 0 && seatLoc[i]) {
      const cur = seatLoc[i];
      cur.mesh.setColorAt(cur.localIdx, heatMode === "level" ? PICKED : PICKED_HEAT);
      cur.mesh.instanceColor.needsUpdate = true;
    }
  }
  // 俯瞰＝樓層色塊，其他視角＝實際椅色（有開熱區圖時都不動）。進各個視角時呼叫，顏色沒變就不重寫
  function useSeatColors(over) {
    if (heatMode !== "level") return;
    paintSeats(over || !realHex ? baseColor : (realColor = realColor || buildRealColors()));
  }
  function buildRealColors() {
    const pool = new Map();
    return seats.map((s, i) => {
      const hex = realHex(s);
      if (!hex) return baseColor[i];
      const dim = behind.has(s.block), key = dim ? hex + "|b" : hex;
      if (!pool.has(key)) pool.set(key, new Color(hex).multiplyScalar(dim ? 0.45 : 1));
      return pool.get(key);
    });
  }
  function paintSeats(colors) {
    if (colors === activeColor) return;
    activeColor = colors;
    for (let i = 0; i < seats.length; i++) {
      const { mesh, localIdx } = seatLoc[i];
      mesh.setColorAt(localIdx, i === seatIdx ? (heatMode === "level" ? PICKED : PICKED_HEAT) : colors[i]);
    }
    for (const m of seatMeshes) m.instanceColor.needsUpdate = true;
  }
  // 俯瞰熱區色圖：hexList 為 null 回到樓層原色；否則照每個座位的十六進位色陣列重新上色
  function setHeat(name, hexList) {
    heatMode = hexList ? (name || "custom") : "level";
    if (hexList) paintSeats(hexList.map((hex, i) => (hex ? new Color(hex) : baseColor[i])));
    else useSeatColors(mode === "over");
  }

  // ── 操作：座位視角的拖曳、縮放；點座位 ──
  const el = renderer.domElement;
  const pointers = new Map();
  let downAt = null, pinch0 = 0, hfov0 = HFOV, pinched = false;
  el.addEventListener("pointerdown", e => {
    wake(1000);
    if (walk) { endWalk(); return; }                                    // 走路中點一下：直接到座位
    pointers.set(e.pointerId, { x: e.clientX, y: e.clientY });
    if (pointers.size === 1 && !pinched) {
      downAt = { x: e.clientX, y: e.clientY, t: performance.now(), moved: false };
    } else if (pointers.size >= 2) {
      pinched = true;
      if (downAt) downAt.moved = true;
      const [a, b] = [...pointers.values()];
      pinch0 = Math.hypot(a.x - b.x, a.y - b.y);
      hfov0 = hfov;
    }
    if (looking()) el.setPointerCapture(e.pointerId);
  });
  el.addEventListener("pointermove", e => {
    const p = pointers.get(e.pointerId);
    if (!p) return;
    wake(800);
    const dx = e.clientX - p.x, dy = e.clientY - p.y;
    p.x = e.clientX; p.y = e.clientY;
    if (downAt && Math.hypot(e.clientX - downAt.x, e.clientY - downAt.y) > 6) downAt.moved = true;
    if (!looking() || fly) return;
    if (pointers.size === 2) {
      pinched = true;
      const [a, b] = [...pointers.values()], d = Math.hypot(a.x - b.x, a.y - b.y);
      if (pinch0 > 0 && d > 0) { lifeOff(); hfov = MathUtils.clamp(hfov0 * pinch0 / d, HFOV_MIN, hfovMax()); setFov(); }
      return;
    }
    const k = MathUtils.degToRad(camera.fov) / (cmp && splitVert() ? el.clientHeight / 2 : el.clientHeight);
    yaw += dx * k; pitch += dy * k;
    clampLook();
    applySeatCam();
  });
  const up = e => {
    wake(700);
    pointers.delete(e.pointerId);
    if (pointers.size < 2) pinch0 = 0;
    if (!pinched && pointers.size === 0 && downAt && !downAt.moved && performance.now() - downAt.t < 500 && e.type === "pointerup") pick(e);
    if (!pointers.size) { downAt = null; pinched = false; }
  };
  el.addEventListener("pointerup", up);
  el.addEventListener("pointercancel", up);
  el.addEventListener("wheel", e => {
    wake(800);
    if (!looking()) return;
    e.preventDefault();
    lifeOff();
    hfov = MathUtils.clamp(hfov * Math.exp(e.deltaY * 0.0015), HFOV_MIN, hfovMax());
    setFov();
  }, { passive: false });

  const ray = new Raycaster(), ndc = new Vector2();
  ray.layers.enable(4);                                                 // 座椅在第 4 層，沒開這層點座位會沒反應
  function pick(e) {
    const r = el.getBoundingClientRect();
    let px = (e.clientX - r.left) / r.width, py = (e.clientY - r.top) / r.height;
    if (cmp) {                                                          // 並排：只有自己那一半可以點
      if (splitVert()) { if (py > 0.5) return; py *= 2; } else { if (px > 0.5) return; px *= 2; }
    }
    ndc.set(px * 2 - 1, -py * 2 + 1);
    ray.setFromCamera(ndc, camera);
    const hit = ray.intersectObjects(seatMeshes, false)[0];
    const gi = hit && hit.instanceId != null ? hit.object.userData.globalIndices[hit.instanceId] : -1;
    if (gi >= 0 && onPick) onPick(seats[gi]);
  }

  // ── 尺寸、畫面迴圈（看不到時暫停；太慢就降解析度） ──
  // 兩半各自的位置（CSS px，左下角是原點）
  function halves() {
    const w = container.clientWidth, h = container.clientHeight;
    return splitVert() ? { a: [0, h / 2, w, h / 2], b: [0, 0, w, h / 2] } : { a: [0, 0, w / 2, h], b: [w / 2, 0, w / 2, h] };
  }
  function renderSplit() {
    const { a, b } = halves();
    renderer.setScissorTest(true);
    camera.aspect = a[2] / a[3];
    setFov();
    renderer.setViewport(...a); renderer.setScissor(...a);
    renderer.render(scene, camera);
    cam2.aspect = b[2] / b[3];
    cam2.fov = Math.min(80, MathUtils.radToDeg(2 * Math.atan(Math.tan(MathUtils.degToRad(HFOV) / 2) / cam2.aspect)));
    cam2.updateProjectionMatrix();
    renderer.setViewport(...b); renderer.setScissor(...b);
    renderer.render(scene, cam2);
    renderer.setScissorTest(false);
    renderer.setViewport(0, 0, container.clientWidth, container.clientHeight);
  }
  function placeCam2() {
    if (!cmp) return;
    cam2.position.set(cmp.seat.x, cmp.seat.y + eyeH, cmp.seat.z);
    cam2.lookAt(cageTarget);
  }
  function resize() {
    wake(600);
    const w = container.clientWidth, h = container.clientHeight;
    if (!w || !h) return;
    renderer.setSize(w, h, false);
    bloom.resize(Math.round(w * pixelRatio), Math.round(h * pixelRatio));
    camera.aspect = w / h;
    setFov();
  }
  const ro = new ResizeObserver(resize);
  ro.observe(container);
  resize();

  // 零額外 Pass 物理 Mie 前向散射薄霧參數：投影舞台光心到螢幕 UV，背對舞台時 stageFacing 歸零避免反向投影穿幫
  const stageAirPos = new Vector3(0, st.h + 4.5, zStage(st.setback + st.d * 0.45));
  const _airTo = new Vector3(), _airDir = new Vector3(), _airProj = new Vector3(), _stageUv = new Vector2(0.5, 0.5);
  function mieVeilOpts(cam, showK) {
    _airTo.copy(stageAirPos).sub(cam.position).normalize();
    cam.getWorldDirection(_airDir);
    const dot = _airDir.dot(_airTo);
    if (dot <= 0.05 || lighting.state.blackout) return { stageUv: _stageUv, stageFacing: 0, hazeCol: warmCol, hazeAmt: 0 };
    _airProj.copy(stageAirPos).project(cam);
    _stageUv.set(_airProj.x * 0.5 + 0.5, _airProj.y * 0.5 + 0.5);
    const stageFacing = MathUtils.smoothstep(dot, 0.05, 0.72);
    const hazeAmt = Math.min(0.85, (0.42 + lighting.state.energy * 0.28 + lighting.state.blinderThermal * 0.22 + U.uFireK.value * 0.28) * showK);
    return { stageUv: _stageUv, stageFacing, hazeCol: warmCol, hazeAmt };
  }

  // ready：著色器編好、可以畫了（見下面 whenReady）；在那之前捲進畫面、切回分頁都不畫，不然會卡住等編譯
  let ready = false, disposed = false, contextLost = false;
  let visible = true, raf = 0, frames = 0, tAcc = 0, goodWindows = 0, warmup = 90, last = performance.now();
  const io = new IntersectionObserver(es => { visible = es[0].isIntersecting; if (visible && !raf) loop(); });
  io.observe(container);
  function loop() {
    raf = 0;
    if (!ready || disposed || contextLost || !visible || document.hidden) return;
    const now = performance.now();
    // 待機靜止節電：場燈全亮、無飛行／走路／入場動畫／拖曳且距上次互動逾 800ms 時，降頻至 ~11fps（主螢幕微動仍保活，觸控立即 60fps）
    const idleStandby = !showOn && house > 0.995 && !fly && !walk && arriveMs < 0 && !pointers.size && now > activeUntil;
    if (idleStandby && now - lastDraw < 90) {
      raf = requestAnimationFrame(loop);
      return;
    }
    const rawDt = now - last;
    last = now;
    lastDraw = now;
    updateShow(now, Math.min(0.1, Math.max(0, rawDt) / 1000));
    if (fly) stepFly(now);
    else if (walk) stepWalk(now);
    else if (mode === "over") orbit.update();
    else if (mode === "seat" && seat && showOn && !reduce && lastShowS) {
      // 現場手持呼吸微震＋拍點低頻震動＋噴火衝擊波＋主動應援跳躍／拍手體感（不更動使用者轉好的 yaw/pitch）
      const t = now / 1000, hit = lastShowS.hit || 0, raise = lastShowS.raise || 0;
      const ch = immersion.getCamOffset();
      const sway = Math.sin(t * 1.15) * 0.0022 + Math.sin(t * 2.7) * 0.0009;
      const bob = Math.sin(t * 1.75) * 0.014 + hit * 0.012 + (lastShowS.jump || 0) * Math.abs(Math.sin(lastShowS.swing * Math.PI)) * 0.045 + ch.dy;
      const sh = shock > 0.01 ? shock * shock : 0;
      const dYaw = sway + (sh ? Math.sin(t * 48) * 0.009 * sh : 0) + ch.dYaw;
      const dPitch = Math.cos(t * 0.92) * 0.0016 + hit * 0.0018 * (0.5 + raise * 0.5) + (sh ? Math.cos(t * 54) * 0.008 * sh : 0) + ch.dPitch;
      applySeatCam(bob, dYaw, dPitch);
      handheldWasOn = true;
    } else if (handheldWasOn && mode === "seat" && seat && !fly && !walk) {
      // showOn 關閉時立刻歸零手持偏移，避免殘留約 1.5 秒直到場燈亮完
      handheldWasOn = false;
      applySeatCam();
    }
    // 俯瞰／Ado 視角按應援時，自己座位的光柱也跟著脈衝發亮
    if (pin.visible) {
      const ce = immersion.cheerEnergy();
      const sc = 1 + ce * 0.45;
      pin.scale.set(sc, 1 + ce * 0.25, sc);
    }
    U.uHdr.value = 0;                                             // 觀眾轉播（IMAG）畫在 8-bit SDR target，避免 HDR 裁切與重複壓暗
    led.render(camera, container.clientHeight * pixelRatio, Math.min(100, Math.max(0, rawDt)), now);   // 觀眾鏡頭（有需要才畫）
    if (cmp) {
      // 並排時不放影片（只對得上一個鏡頭），主螢幕換回手燈色畫面
      const swap = screenMode === "video" && mainScreen;
      if (swap) mainScreen.mesh.material = mainScreen.art;
      if (vLayer) vLayer.style.visibility = "hidden";
      U.uHdr.value = 0;
      renderSplit();
      if (swap) mainScreen.mesh.material = holeMat;
    } else {
      if (vLayer) vLayer.style.visibility = "";
      if (vEl) placeVideo();
      const showK = 1 - house;
      const useBloom = bloom.supported && perfTier > 0 && showK >= 0.04;
      U.uHdr.value = useBloom ? 1 : 0;
      if (useBloom) {
        bloom.render(scene, camera, {
          tier: perfTier, showK,
          energy: lighting.state.energy,
          thermal: lighting.state.blinderThermal,
          strobe: lighting.state.strobe,
          time: now / 1000,
          reduce,
          renderScale: bloomScale,
          ...mieVeilOpts(camera, showK)
        });
      } else {
        renderer.render(scene, camera);
      }
    }
    // 自適應效能守門員（每 60 幀評估）：先跳過剛載入、剛開演著色器編譯的暖機幀，以及待機降頻幀
    if (idleStandby) {
      frames = 0; tAcc = 0;
    } else if (warmup > 0) {
      warmup--;
    } else if (rawDt > 0 && rawDt <= 250) {
      tAcc += Math.min(100, rawDt);
      if (++frames === 60) {
        const avgMs = tAcc / frames;
        const canScaleBloom = bloom.supported && perfTier > 0 && (1 - house) >= 0.04;
        if (avgMs > 28) {
          goodWindows = 0;
          if (canScaleBloom && bloomScaleIdx < BLOOM_SCALES.length - 1) {
            bloomScale = BLOOM_SCALES[++bloomScaleIdx];
          } else if (pixelRatio > 1.25) {
            pixelRatio = Math.max(1, pixelRatio - 0.25);
            renderer.setPixelRatio(pixelRatio);
            resize();
          } else if (avgMs > 34 && perfTier > 1) {
            perfTier = 1;
            immersion.setTier(perfTier); BEAMS.setTier(perfTier);
          } else if (avgMs > 48 && perfTier > 0) {
            perfTier = 0;
            immersion.setTier(perfTier); BEAMS.setTier(perfTier);
          }
        } else if (avgMs < 24 && (perfTier < maxPerfTier || pixelRatio < maxPixelRatio || bloomScaleIdx > (mobile ? 1 : 0))) {
          if (++goodWindows >= 2) {
            goodWindows = 0;
            if (perfTier < maxPerfTier) {
              perfTier++;
              immersion.setTier(perfTier); BEAMS.setTier(perfTier);
            } else if (pixelRatio < maxPixelRatio) {
              pixelRatio = Math.min(maxPixelRatio, pixelRatio + 0.25);
              renderer.setPixelRatio(pixelRatio);
              resize();
            } else if (bloomScaleIdx > (mobile ? 1 : 0)) {
              bloomScale = BLOOM_SCALES[--bloomScaleIdx];
            }
          }
        } else {
          goodWindows = 0;
        }
        frames = 0; tAcc = 0;
      }
    }
    raf = requestAnimationFrame(loop);
  }
  const onVisChange = () => { if (!document.hidden && !contextLost && !raf) { last = performance.now(); loop(); } };
  document.addEventListener("visibilitychange", onVisChange);
  const onCtxLost = e => {
    e.preventDefault();
    contextLost = true;
    if (raf) { cancelAnimationFrame(raf); raf = 0; }
    if (onContextLost) onContextLost(e);
  };
  const onCtxRestored = e => {
    contextLost = false;
    last = performance.now();
    resize();
    if (onContextRestored) onContextRestored(e);
    if (ready && !disposed && visible && !document.hidden && !raf) loop();
  };
  el.addEventListener("webglcontextlost", onCtxLost, false);
  el.addEventListener("webglcontextrestored", onCtxRestored, false);
  // 啟動直接套用初始座位與並排狀態：只跑一次 fillCrowd，且首幀就畫正確視角（不先在俯瞰模式多畫一幀並上傳 200 張區名貼圖）
  if (initialCompare) {
    cmp = { seat: initialCompare };
    pin2.visible = true;
    pin2.position.set(initialCompare.x, initialCompare.y, initialCompare.z);
  }
  if (initialSeat) {
    seat = initialSeat;
    eyeH = initialEye;
    U.uStand.value = initialStand ? 1 : 0;
    const idx = seatIndex.has(initialSeat) ? seatIndex.get(initialSeat) : seats.indexOf(initialSeat);
    highlight(idx);
    fillCrowd(initialSeat, cmp && cmp.seat);
    led.setSeat(initialSeat);
    pin.position.set(initialSeat.x, initialSeat.y, initialSeat.z);
    if (cmp) placeCam2();
    enterSeat({ fly: false });
  } else {
    eyeH = initialEye;
    U.uStand.value = initialStand ? 1 : 0;
    fillCrowd(null, cmp && cmp.seat);
    if (cmp) placeCam2();
    ensureLabels();
    labels.visible = true;
    if (ceilingGroup) ceilingGroup.visible = false;
    if (sectionSigns && sectionSigns.mesh) sectionSigns.mesh.visible = false;
  }
  // 著色器先交給瀏覽器在背景編譯，全部好了才畫第一幀：直接畫會卡住整頁等編譯（實測約 1 秒）。
  // 不用 three 的 compileAsync：編譯途中 dispose() 會讓它的計時器丟錯，Promise 也不會結束。
  // 瀏覽器不支援背景編譯、context 掉了、或等超過 15 秒：不再等，直接畫（跟以前一樣）。
  // 結果：true 第一幀畫好了；false 還沒好就被 dispose() 了。第一幀畫不出來會 reject
  function shadersDone() {
    return renderer.getContext().isContextLost() || renderer.info.programs.every(p => p.isReady());
  }
  renderer.compile(scene, camera);
  const compileAt = performance.now();
  let prewarmHandle = 0, prewarmIsIdle = false;
  function schedulePrewarm() {
    // 軟體算圖（SwiftShader 等，bloom.supported 為 false）不做額外背景編譯，避免拖慢無頭 CI 測試
    if (disposed || contextLost || reduce || !bloom.supported || !venueFx.prewarm) return;
    const run = () => {
      prewarmHandle = 0;
      if (disposed || contextLost) return;
      venueFx.prewarm();
      try { renderer.compile(scene, camera); } catch {}
    };
    if (typeof requestIdleCallback === "function") {
      prewarmIsIdle = true;
      prewarmHandle = requestIdleCallback(run, { timeout: 2500 });
    } else {
      prewarmIsIdle = false;
      prewarmHandle = setTimeout(run, 450);
    }
  }
  const whenReady = new Promise((resolve, reject) => {
    (function check() {
      if (disposed) { resolve(false); return; }
      if (!shadersDone() && performance.now() - compileAt < 15000) { setTimeout(check, 10); return; }
      try {
        ready = true;
        last = performance.now();
        wake(1200);
        if (!raf) loop();
        schedulePrewarm();
        resolve(true);
      } catch (e) { reject(e); }
    })();
  });

  return {
    ready: whenReady,
    setSeat(s, eye, opts = {}) {
      wake(1400);
      seat = s;
      eyeH = eye;
      U.uStand.value = (opts.stand ?? eye > 1.3) ? 1 : 0;
      highlight(seatIndex.has(s) ? seatIndex.get(s) : seats.indexOf(s));
      fillCrowd(s, cmp && cmp.seat);
      led.setSeat(s);
      pin.position.set(s.x, s.y, s.z);
      enterSeat({ fly: !!opts.fly });
    },
    setEye(eye, stand = eye > 1.3) {
      wake(600);
      eyeH = eye;
      placeCam2();
      U.uStand.value = stand ? 1 : 0;
      if (mode === "seat" && seat && !fly) { const d = lookDir(); camera.position.copy(eyePos()); aimAt(camera.position.clone().add(d)); applySeatCam(); }
    },
    setMode(m, opts = {}) {
      wake(1400);
      if (m === "seat" && seat) enterSeat(opts);
      else if (m === "over") enterOver(opts);
      else if (m === "ado") enterAdo(opts);
    },
    getState() {
      return { mode, flying: !!fly || !!walk, crowd: headGeoC.instanceCount, compare: cmp && `${cmp.seat.block}-${cmp.seat.row}-${cmp.seat.num}`,
        split: cmp ? (splitVert() ? "v" : "h") : null, cam2: cmp ? cam2.position.toArray().map(v => +v.toFixed(2)) : null, seat: seat && `${seat.block}-${seat.row}-${seat.num}`, camera: camera.position.toArray().map(v => +v.toFixed(2)), fov: +camera.fov.toFixed(1), pixelRatio,
        show: showOn, house: +house.toFixed(2), fire: U.uFireK.value > 0, screen: screenMode, heat: heatMode,
        venueFx: venueFx.state(),
        immersion: immersion.state(),
        lighting: { cue: lighting.state.cue, preset: lighting.state.preset, thermal: +lighting.state.blinderThermal.toFixed(2), laser: +lighting.state.laserGain.toFixed(2), energy: +lighting.state.energy.toFixed(2), blackout: lighting.state.blackout, bloom: bloom.supported && perfTier > 0 && (1 - house) >= 0.04, ...BEAMS.state() },
        draw: renderer.info.render.calls,
        perf: { tier: perfTier, pixelRatio, bloomScale },
        videoColor: vidCol.active,
        led: led.state(),
        sides: led.state().side.map(() => +led.level().toFixed(2)),
        dir: camera.getWorldDirection(new Vector3()).toArray().map(v => +v.toFixed(2)) };
    },
    // 演出：on 開演（場燈熄、燈光開）／散場；src(t 秒) 回傳這一幀的演出狀態（同沉浸模式 render() 的參數），沒有就空轉
    setShow(on, src) {
      wake(1500);
      if (on && !showOn) { bootAt = performance.now(); arriveMs = -1; crowdCount(0); warmup = Math.max(warmup, 45); }   // 開演：人一定都到了，並給懶載入著色器 45 幀暖機
      showOn = !!on; houseTo = on ? 0 : 1;
      if (src !== undefined) showSrc = src;
    },
    // 跟另一個座位並排比較；s 為 null 取消
    setCompare(s) {
      wake(800);
      cmp = s ? { seat: s } : null;
      pin2.visible = !!s;
      if (s) { pin2.position.set(s.x, s.y, s.z); placeCam2(); }
      fillCrowd(seat, s);
      if (!s) resize();
    },
    // 現在畫面的截圖（分享卡用）：放影片時主螢幕是挖空的，截圖時先換回手燈色畫面
    snapshot(maxW = 1200) {
      const src = renderer.domElement;
      if (!src.width || !src.height) return null;
      const swap = screenMode === "video" && mainScreen;
      if (swap) mainScreen.mesh.material = mainScreen.art;
      try {
        if (cmp) { camera.aspect = container.clientWidth / container.clientHeight; setFov(); }   // 並排時截自己那個鏡頭的全畫面
        const showK = 1 - house;
        if (bloom.supported && perfTier > 0 && showK >= 0.04) {
          U.uHdr.value = 1;
          bloom.render(scene, camera, {
            tier: perfTier, showK,
            energy: lighting.state.energy,
            thermal: lighting.state.blinderThermal,
            strobe: lighting.state.strobe,
            reduce,
            ...mieVeilOpts(camera, showK)
          });
        } else {
          U.uHdr.value = 0;
          renderer.render(scene, camera);
        }
        const k = Math.min(1, maxW / src.width);
        const out = document.createElement("canvas");
        out.width = Math.round(src.width * k); out.height = Math.round(src.height * k);
        const c2 = out.getContext("2d");
        c2.fillStyle = "#020308"; c2.fillRect(0, 0, out.width, out.height);
        c2.drawImage(src, 0, 0, out.width, out.height);
        return out;
      } finally {
        if (swap) mainScreen.mesh.material = holeMat;
      }
    },
    // 從入口走到座位：pts 是 walkPath 的結果（腳底座標），eye 視線高度，done 走到時呼叫
    // 倍數（1 = 肉眼）：只在座位、Ado 視角有用，最多放大到 HFOV_MIN（不做望遠鏡）；回傳實際的倍數
    zoom(k) {
      wake(600);
      lifeOff();
      if (!looking()) return 1;
      hfov = MathUtils.clamp(hfovMax() / Math.max(1, k), HFOV_MIN, hfovMax());
      setFov();
      return zoomNow();
    },
    zoomMax: () => +(HFOV / HFOV_MIN).toFixed(2),
    // 真實大小：cfg = { mm, dist }（見上面 life），null 關掉回肉眼 1 倍；回傳現在的倍數
    lifeSize(cfg) {
      wake(600);
      life = cfg && cfg.mm > 0 && cfg.dist > 0 ? { mm: cfg.mm, dist: cfg.dist } : null;
      if (!life && looking()) hfov = hfovMax();
      zoomSent = null;
      setFov();
      return zoomNow();
    },
    isLife: () => !!life,
    getZoom: zoomNow,
    walk(pts, eye, done) { wake(1200); if (seat && pts && pts.length > 1) startWalk(pts, eye, done); },
    // 座位視角轉頭看籠子（cage）或主螢幕（screen），視角回到肉眼預設
    look(which) {
      wake(600);
      if (mode !== "seat" || !seat || fly) return;
      aimAt(which === "screen" && targets.screen ? new Vector3(...targets.screen) : cageTarget);
      clampLook(); hfov = HFOV; applySeatCam(); setFov();
    },
    setPen: cols => { wake(600); return setPen(cols); },
    setVideoColor: (c1, c2, luma) => { wake(600); return setVideoColor(c1, c2, luma); },
    setHeat: (name, hexList) => { wake(600); return setHeat(name, hexList); },
    setRoam: on => { wake(800); return venueFx.setRoam(on); },
    setLedChart: on => { wake(600); return led.setChartMode(on); },
    setScreen: (m, opts) => { wake(600); return setScreen(m, opts); },
    setScreenText: o => { wake(600); return setScreenText(o); },
    // LED：這一句（{ idx, line, sub, pop, popLabel, kind }，null 清掉）、這首歌（{ lines, beat, climax, dur, ballad }，null 沒選歌）、
    //   標籤文字（{ cues 動作名稱, youTitle「你在這裡」, you 座位 }）
    setSideText: o => { wake(600); return led.setLine(o); },
    setSideSong: o => { wake(600); return led.setSong(o); },
    setSideInfo: o => { wake(600); return led.setInfo(o); },
    fire() { wake(1200); fireAt = lastT > 0 ? lastT : performance.now() / 1000; fireAge = 0.02; shock = 1; venueFx.triggerWater(); immersion.launchConfetti(); },
    cheer: (action, opts) => { wake(800); return immersion.cheer(action, opts); },
    pump: () => { wake(800); return immersion.pump(); },
    confetti: () => { wake(1200); return immersion.launchConfetti(); },
    resize,
    dispose() {
      disposed = true;
      cancelAnimationFrame(raf);
      raf = 0;
      if (prewarmHandle) {
        if (prewarmIsIdle && typeof cancelIdleCallback === "function") cancelIdleCallback(prewarmHandle);
        else clearTimeout(prewarmHandle);
        prewarmHandle = 0;
      }
      document.removeEventListener("visibilitychange", onVisChange);
      el.removeEventListener("webglcontextlost", onCtxLost);
      el.removeEventListener("webglcontextrestored", onCtxRestored);
      ro.disconnect();
      io.disconnect();
      orbit.dispose();
      led.dispose();
      bloom.dispose();
      scene.environment = null;
      envMap.dispose();
      const seenGeo = new Set(), seenMat = new Set(), seenTex = new Set();
      const freeTex = t => { if (t && t instanceof Texture && !seenTex.has(t)) { seenTex.add(t); t.dispose(); } };
      const freeMat = m => {
        if (!m || seenMat.has(m)) return;
        seenMat.add(m);
        for (const k of ["map", "alphaMap", "matcap", "emissiveMap", "normalMap", "bumpMap", "roughnessMap", "metalnessMap", "aoMap", "envMap"]) freeTex(m[k]);
        if (m.uniforms) for (const u of Object.values(m.uniforms)) if (u && u.value) freeTex(u.value);
        m.dispose();
      };
      scene.traverse(o => {
        if (o.geometry && !seenGeo.has(o.geometry)) { seenGeo.add(o.geometry); o.geometry.dispose(); }
        if (Array.isArray(o.material)) o.material.forEach(freeMat);
        else freeMat(o.material);
      });
      freeMat(holeMat);
      if (mainScreen) freeMat(mainScreen.art);
      if (lyricTex) freeMat(lyricTex.material);
      freeTex(steelMatcap);
      freeTex(trussAlpha);
      freeTex(deckTex);
      freeTex(deckRoughTex);
      freeTex(deckBumpTex);
      freeTex(adoGlowTex);
      freeTex(adoSilTex);
      renderer.dispose();
      el.remove();
      if (vLayer) vLayer.remove();
    }
  };
}

// ── 畫布貼圖 ──
function canvas(w, h) {
  const c = document.createElement("canvas");
  c.width = w; c.height = h;
  return [c, c.getContext("2d")];
}

// 區名合圖（Texture Atlas + InstancedBufferGeometry）：全部區名只畫 1 張畫布、1 個 draw call
function buildLabelsAtlas(groups, names) {
  const entries = [...groups.entries()];
  const count = entries.length;
  const cell = count > 64 ? 96 : 128;
  const cols = Math.ceil(Math.sqrt(count)), rows = Math.ceil(count / cols);
  const [c, g] = canvas(cols * cell, rows * cell);
  const half = cell / 2, rad = cell * (56 / 128), maxW = cell * (104 / 128);
  const posArr = new Float32Array(count * 3);
  const cellArr = new Float32Array(count * 3);
  g.textAlign = "center"; g.textBaseline = "middle";
  for (let i = 0; i < count; i++) {
    const [id, gr] = entries[i];
    const col = i % cols, row = Math.floor(i / cols);
    const cx = col * cell + half, cy = row * cell + half;
    const text = (names && names[id]) || id;
    g.fillStyle = "rgba(5,7,13,.72)";
    g.beginPath(); g.arc(cx, cy, rad, 0, Math.PI * 2); g.fill();
    g.fillStyle = "#f8fafc";
    let px = Math.round(cell * (text.length > 1 ? 50 : 64) / 128);
    g.font = `700 ${px}px system-ui, sans-serif`;
    const w = g.measureText(text).width;
    if (w > maxW) { px = Math.floor(px * maxW / w); g.font = `700 ${px}px system-ui, sans-serif`; }
    g.fillText(text, cx, cy + cell * (4 / 128));
    posArr[i * 3] = gr.x / gr.n;
    posArr[i * 3 + 1] = gr.y + (gr.floor ? 3 : 5);
    posArr[i * 3 + 2] = gr.z / gr.n;
    cellArr[i * 3] = col;
    cellArr[i * 3 + 1] = row;
    cellArr[i * 3 + 2] = gr.floor ? 2.6 : 4;
  }
  const tex = new CanvasTexture(c);
  const base = new PlaneGeometry(1, 1);
  const geo = new InstancedBufferGeometry();
  geo.index = base.index;
  geo.setAttribute("position", base.getAttribute("position"));
  geo.setAttribute("uv", base.getAttribute("uv"));
  geo.setAttribute("aPos", new InstancedBufferAttribute(posArr, 3));
  geo.setAttribute("aCell", new InstancedBufferAttribute(cellArr, 3));
  geo.instanceCount = count;
  const mat = new ShaderMaterial({
    uniforms: { uMap: { value: tex }, uGrid: { value: [cols, rows] } },
    transparent: true, depthTest: false, depthWrite: false,
    vertexShader: /* glsl */`
      attribute vec3 aPos;
      attribute vec3 aCell;
      uniform vec2 uGrid;
      varying vec2 vUv;
      void main() {
        vUv = vec2((aCell.x + uv.x) / uGrid.x, 1.0 - (aCell.y + (1.0 - uv.y)) / uGrid.y);
        vec4 mv = modelViewMatrix * vec4(aPos, 1.0);
        mv.xy += position.xy * aCell.z;
        gl_Position = projectionMatrix * mv;
      }`,
    fragmentShader: /* glsl */`
      uniform sampler2D uMap;
      varying vec2 vUv;
      void main() {
        vec4 c = texture2D(uMap, vUv);
        if (c.a < 0.02) discard;
        gl_FragColor = c;
      }`
  });
  const mesh = new Mesh(geo, mat);
  mesh.frustumCulled = false;
  mesh.renderOrder = 10;
  return mesh;
}

// 主螢幕的靜態畫面：深色底、散景的手燈光點（站上的手燈色）、中間一條 Ado 藍的光帶，寫巡演名
//   text（示意場館，頁面傳進來）：{ title, sub }——光帶換成粉紅（跟頁面上的「示意」標籤同色），巡演名換成「示意畫面」和照哪一場擺
function penlightTexture(aspect, text = null) {
  const W = 1024, H = Math.round(W / aspect);
  const [c, g] = canvas(W, H);
  // 主螢幕動態標題覆蓋層（透明底高解析排版，底層交給 60fps 即時 HDR 巨型 LED 著色器繪製蝕日光環、頻譜與箱體接縫）
  g.clearRect(0, 0, W, H);
  g.textAlign = "center"; g.textBaseline = "middle";
  g.shadowColor = "rgba(2,180,245,0.65)"; g.shadowBlur = Math.round(H * 0.045);
  g.fillStyle = "#f8fafc";
  g.font = `900 ${Math.round(H * 0.165)}px system-ui, sans-serif`;
  g.fillText("Ado", W / 2, H * 0.36);
  g.shadowBlur = 0;
  const font = '"Hiragino Sans", "PingFang TC", "Noto Sans CJK TC", system-ui, sans-serif';
  if (text) {
    g.font = `700 ${Math.round(H * 0.056)}px ${font}`;
    g.fillStyle = "#fbcfe8";
    g.fillText(text.title, W / 2, H * 0.50);
    g.font = `500 ${Math.round(H * 0.034)}px ${font}`;
    g.fillStyle = "rgba(248,250,252,.78)";
    g.fillText(text.sub, W / 2, H * 0.58);
    // 細緻取景四角框
    g.strokeStyle = "rgba(251,207,232,.52)"; g.lineWidth = Math.max(2, H * 0.005);
    const m = H * 0.06, L = H * 0.11;
    for (const [x, y, dx, dy] of [[m, m, 1, 1], [W - m, m, -1, 1], [m, H - m, 1, -1], [W - m, H - m, -1, -1]]) {
      g.beginPath(); g.moveTo(x, y + dy * L); g.lineTo(x, y); g.lineTo(x + dx * L, y); g.stroke();
    }
  } else {
    g.font = `700 ${Math.round(H * 0.044)}px system-ui, sans-serif`;
    g.fillStyle = "rgba(224,242,254,.88)";
    g.fillText("UTATTEMITA TOUR 2027", W / 2, H * 0.49);
    // 精緻細水平裝飾線與兩側端點
    g.strokeStyle = "rgba(125,211,252,.45)"; g.lineWidth = Math.max(2, H * 0.0035);
    g.beginPath(); g.moveTo(W * 0.32, H * 0.55); g.lineTo(W * 0.68, H * 0.55); g.stroke();
  }
  const tex = new CanvasTexture(c);
  tex.colorSpace = SRGBColorSpace;
  tex.anisotropy = 4;
  return tex;
}

// 主螢幕 60fps 即時 HDR 巡演 LED 視覺著色器（待機＆開演空轉用；播 YouTube 時切換為 holeMat）
//   整合：Ado 招牌背光蝕日光環＋旋轉刻度環＋底部對稱頻譜地平線＋ROE 1.0m×0.5m 實體箱體縫與微校色差＋距離自適應 SMD 燈珠百葉
function mainScreenMaterial(U, labelTex, aspect, reduce) {
  return new ShaderMaterial({
    uniforms: {
      ...U,
      uLabel: { value: labelTex },
      uAsp: { value: aspect },
      uLvl: { value: 0.22 },
      uReduce: { value: reduce ? 1 : 0 }
    },
    vertexShader: /* glsl */`
      varying vec2 vUv; varying vec3 vW; varying vec3 vN; varying vec3 vV; varying float vD;
      void main() {
        vUv = uv;
        vec4 wp = modelMatrix * vec4(position, 1.0);
        vW = wp.xyz;
        vN = normalize(mat3(modelMatrix) * normal);
        vV = normalize(cameraPosition - wp.xyz);
        vec4 mv = viewMatrix * wp;
        vD = -mv.z;
        gl_Position = projectionMatrix * mv;
      }`,
    fragmentShader: /* glsl */`
      varying vec2 vUv; varying vec3 vW; varying vec3 vN; varying vec3 vV; varying float vD;
      uniform sampler2D uLabel;
      uniform vec3 uC1, uC2, uStageCol;
      uniform float uTime, uSwing, uHit, uRaise, uFireK, uWarmHeat, uStrobeK, uBlackout, uHouse, uHdr, uAsp, uLvl, uReduce;
      float sq(float x) { return x * x; }
      float h21(vec2 p) { return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453); }
      float noise(vec2 p) {
        vec2 i = floor(p), f = fract(p); f = f * f * (3.0 - 2.0 * f);
        return mix(mix(h21(i), h21(i + vec2(1, 0)), f.x), mix(h21(i + vec2(0, 1)), h21(i + vec2(1, 1)), f.x), f.y);
      }
      void main() {
        float t = uReduce > 0.5 ? 0.0 : uTime;
        float sw = uReduce > 0.5 ? 0.0 : uSwing;
        float showK = 1.0 - uHouse;
        vec3 pri = dot(uStageCol, uStageCol) > 0.01 ? mix(uC1, uStageCol, 0.72) : uC1;
        vec3 acc = mix(uC2, vec3(0.92, 0.97, 1.0), 0.52);

        // 1. 深黑曜石底＋極細多層暗墨冷煙（低調襯托中央蝕日與排版，不搶戲）
        vec2 p = (vUv - vec2(0.5, 0.46)) * vec2(uAsp, 1.0);
        float r = length(p) + 1e-4, ang = atan(p.y, p.x + 1e-6);
        float n1 = noise(p * 2.4 + vec2(t * 0.11, -t * 0.08));
        float n2 = noise(p * 5.2 + vec2(n1 * 1.4 - t * 0.09, n1 * 1.1 + t * 0.07));
        float n3 = noise(p * 10.5 - vec2(t * 0.14, n2 * 0.8));
        float mist = smoothstep(0.30, 0.88, n1 * 0.48 + n2 * 0.36 + n3 * 0.16);
        float hair = smoothstep(0.60, 0.625, n2) * smoothstep(0.66, 0.63, n2) * smoothstep(0.22, 0.72, r);
        // 建築感細微背景座標網格（極低調，增加巨型舞台工程質感）
        vec2 archG = abs(fract(p * 3.0) - 0.5);
        float gridLine = (1.0 - smoothstep(0.494, 0.482, max(archG.x, archG.y))) * smoothstep(0.18, 0.55, r);
        vec3 c = vec3(0.005, 0.009, 0.020) + pri * (mist * (0.13 + 0.15 * showK) + gridLine * 0.055 * showK);
        c += acc * hair * (0.08 + 0.18 * showK + uHit * 0.12);

        // 2. Ado 籠後巨型蝕日光環（Eclipse Corona）：外環銳利發光、中央保留深邃暗心讓 Ado 標題與籠子剪影極致清晰
        float ringR = 0.285 + uHit * 0.012 + uRaise * 0.018;
        float corona = exp(-sq((r - ringR) * 18.0)) * (0.38 + 0.62 * showK);
        float outerHalo = exp(-sq((r - ringR) * 5.2)) * (0.16 + 0.22 * showK + uHit * 0.14);
        float innerMask = smoothstep(0.04, ringR * 0.92, r);
        float ticks = step(0.66, fract((ang / 6.283185 + t * 0.016) * 60.0)) * exp(-sq((r - (ringR + 0.048)) * 68.0));
        float shockPh = fract(sw * 0.25);
        float shock = exp(-sq((r - (ringR + shockPh * 0.72)) * 30.0)) * (1.0 - shockPh) * showK * (0.28 + uHit * 0.55);
        c *= 0.45 + 0.55 * innerMask;
        c += pri * (outerHalo * 0.92 + corona * 0.85) + acc * (corona * 0.58 + ticks * 0.48 * showK + shock * 0.58);

        // 3. 底部對稱立體頻譜地平線（開演時隨節拍跳動，不擋中央標題）
        if (showK > 0.02 && vUv.y < 0.30) {
          float bands = 42.0;
          float bi = floor(vUv.x * bands), bf = fract(vUv.x * bands);
          float bm = smoothstep(0.14, 0.28, bf) * smoothstep(0.86, 0.72, bf);
          float sym = abs((bi + 0.5) / bands - 0.5) * 2.0;
          float bs = 0.5 + 0.5 * sin(sym * 11.0 - sw * 1.4 - t * 2.0);
          float barH = (0.04 + 0.16 * bs * bs * (1.0 - sym * 0.35)) * (0.65 + uHit * 0.65 + uRaise * 0.25);
          float fill = step(vUv.y, barH) * smoothstep(0.12, 0.35, fract(vUv.y * 55.0));
          float cap = exp(-sq((vUv.y - (barH + 0.012)) * 110.0));
          c += (mix(pri, acc, vUv.y / 0.25) * fill * 0.62 + acc * cap * 0.95) * bm * showK;
        }

        // 4. 統一將程序化背景轉入線性空間，再疊合已由 WebGL 解碼為線性的 uLabel（避免文字二次 gamma 壓暗）
        c = pow(max(c, vec3(1e-5)), vec3(2.15));
        vec4 lbl = texture2D(uLabel, vUv);
        float sheen = uReduce > 0.5 ? 0.0 : exp(-sq((vUv.x * 1.1 + vUv.y * 0.4 - fract(t * 0.16) * 2.4 + 0.4) * 14.0)) * 0.35;
        vec3 lblCol = lbl.rgb * (0.95 + sheen + uHit * 0.18);
        c = mix(c, lblCol, lbl.a * (0.72 + 0.28 * showK));

        // 5. 同步硬黑場、火柱與冷白頻閃
        c = mix(c, vec3(1.0, 0.22, 0.03), uFireK * 0.55);
        c *= uLvl * uLvl;
        float border = min(min(vUv.x, 1.0 - vUv.x), min(vUv.y, 1.0 - vUv.y));
        if (uBlackout > 0.5 && showK > 0.5) {
          c = c * 0.04 + pri * (1.0 - smoothstep(0.006, 0.02, border)) * 0.12;
        } else if (showK > 0.5) {
          c += vec3(0.95, 0.98, 1.05) * uStrobeK * 0.32 + vec3(1.0, 0.52, 0.12) * uWarmHeat * 0.06;
        }

        // 6. 實體 ROE 1.0m×0.5m LED 箱體黑縫＋每箱微校色差＋距離自適應抗反光百葉
        vec2 cabIdx = floor(vec2(vW.x, vW.y * 2.0));
        vec2 cabUV = abs(fract(vec2(vW.x, vW.y * 2.0)) - 0.5);
        float seam = smoothstep(0.496, 0.472, max(cabUV.x, cabUV.y));
        float binJ = 0.978 + 0.044 * h21(cabIdx + vec2(5.3, 9.1));
        c *= binJ * (0.72 + 0.28 * seam);
        float nearPx = smoothstep(54.0, 14.0, vD);
        if (nearPx > 0.02) {
          float louver = 0.84 + 0.16 * smoothstep(0.18, 0.52, fract(vW.y * 22.0));
          float pitch = 0.88 + 0.12 * smoothstep(0.46, 0.24, length(fract(vW.xy * 18.0) - 0.5));
          c *= mix(1.0, louver * pitch, nearPx * 0.72);
        }
        float ndv = clamp(abs(dot(normalize(vN), normalize(vV))), 1e-4, 0.9999);
        c *= 0.65 + 0.35 * pow(ndv, 0.65);
        if (uHouse > 0.01) {
          float carbonSpec = pow(1.0 - ndv, 2.2) * 0.65 + (0.35 + 0.65 * vUv.y) * 0.35;
          c += vec3(0.004, 0.006, 0.011) * uHouse * (0.55 + 0.45 * seam) * (0.45 + 0.75 * carbonSpec);
        }
        c *= smoothstep(0.0, 0.012, border);
        if (uHdr > 0.5) c *= 1.18 + uStrobeK * 0.32;
        gl_FragColor = vec4(c, 1.0);
        #include <colorspace_fragment>
      }`
  });
}

// 主螢幕的備案畫面（iOS、影片載不到）：手燈色的漸層底＋現在這句歌詞＋動作標籤，換句時重畫
function lyricsTexture(aspect) {
  const W = 1024, H = Math.round(W / aspect);
  const [c, g] = canvas(W, H);
  const tex = new CanvasTexture(c);
  tex.colorSpace = SRGBColorSpace;
  tex.anisotropy = 4;
  const material = new MeshBasicMaterial({ map: tex, toneMapped: false, fog: false });
  function draw({ line = "", cue = "", pen = [] } = {}) {
    const cols = pen && pen.length ? pen : ["#02b4f5", "#f8fafc"];
    g.globalCompositeOperation = "source-over";
    g.fillStyle = "#04060c"; g.fillRect(0, 0, W, H);
    cols.slice(0, 4).forEach((col, i, a) => {
      const x = W * (i + 0.5) / a.length, gr = g.createRadialGradient(x, H * 1.05, 0, x, H * 1.05, H * 0.9);
      gr.addColorStop(0, col); gr.addColorStop(1, "transparent");
      g.globalAlpha = 0.55; g.fillStyle = gr; g.fillRect(0, 0, W, H);
    });
    g.globalAlpha = 1;
    g.textAlign = "center"; g.textBaseline = "middle";
    g.fillStyle = "rgba(248,250,252,.55)";
    g.font = `700 ${Math.round(H * 0.06)}px system-ui, sans-serif`;
    g.fillText("Ado", W / 2, H * 0.12);
    if (cue) {
      g.font = `800 ${Math.round(H * 0.08)}px system-ui, sans-serif`;
      g.fillStyle = cols[0];
      g.fillText(cue, W / 2, H * 0.32);
    }
    g.fillStyle = "#f8fafc";
    let size = Math.round(H * 0.11);
    g.font = `700 ${size}px "Hiragino Sans", "Noto Sans JP", system-ui, sans-serif`;
    while (size > 24 && g.measureText(line).width > W * 0.9) { size -= 4; g.font = `700 ${size}px "Hiragino Sans", "Noto Sans JP", system-ui, sans-serif`; }
    g.fillText(line, W / 2, H * 0.55);
    tex.needsUpdate = true;
  }
  return { material, draw };
}

function silhouetteTexture() {
  const [c, g] = canvas(512, 768);
  drawSilhouette(g, 256, 36, 704, "#020308");
  const tex = new CanvasTexture(c);
  tex.colorSpace = SRGBColorSpace;
  return tex;
}

function glowSpriteTexture() {
  const [c, g] = canvas(128, 128);
  const gr = g.createRadialGradient(64, 64, 4, 64, 64, 64);
  gr.addColorStop(0, "rgba(255,255,255,.9)");
  gr.addColorStop(0.35, "rgba(255,255,255,.4)");
  gr.addColorStop(1, "rgba(255,255,255,0)");
  g.fillStyle = gr;
  g.fillRect(0, 0, 128, 128);
  const tex = new CanvasTexture(c);
  tex.colorSpace = SRGBColorSpace;
  return tex;
}

// 10 三角形座椅（椅面＋前緣＋微傾椅背），含頂點色 AO；比原本 12 三角形方塊更擬真且省 17% 面數
function seatGeometry() {
  const q = [], col = [];
  const quad = (a, b, c, d, k0, k1) => {
    q.push(...a, ...b, ...c, ...a, ...c, ...d);
    for (const k of [k0, k0, k1, k0, k1, k1]) col.push(k, k, k);
  };
  const w = 0.225, wb = 0.2;
  quad([-w, .43, .2], [w, .43, .2], [w, .4, -.14], [-w, .4, -.14], 1.1, .5);           // 椅面
  quad([-w, .33, .2], [w, .33, .2], [w, .43, .2], [-w, .43, .2], .5, 1.0);             // 椅面前緣
  quad([-w, .42, -.12], [w, .42, -.12], [wb, .84, -.2], [-wb, .84, -.2], .5, 1.1);     // 椅背正面
  quad([w, .3, -.18], [-w, .3, -.18], [-wb, .84, -.25], [wb, .84, -.25], .4, .9);      // 椅背背面
  quad([-wb, .84, -.2], [wb, .84, -.2], [wb, .84, -.25], [-wb, .84, -.25], 1.25, 1.25); // 椅背頂緣
  const g = new BufferGeometry();
  g.setAttribute("position", new Float32BufferAttribute(q, 3));
  g.setAttribute("color", new Float32BufferAttribute(col, 3));
  g.computeVertexNormals();
  return g;
}

// 拉絲鋼 matcap（螢幕框、橫樑、燈架共用）：左上受光的球、右下一圈冷色反光、細橫紋
function steelMatcapTexture() {
  const S = 128, [c, g] = canvas(S, S);
  g.fillStyle = "#1e232c";
  g.fillRect(0, 0, S, S);
  const lit = g.createRadialGradient(48, 42, 0, 48, 42, 92);
  lit.addColorStop(0, "#e8ecf4");
  lit.addColorStop(0.42, "#6a7382");
  lit.addColorStop(1, "#181d26");
  g.fillStyle = lit;
  g.fillRect(0, 0, S, S);
  const rim = g.createRadialGradient(98, 102, 0, 98, 102, 40);
  rim.addColorStop(0, "rgba(110,145,195,.25)");
  rim.addColorStop(1, "rgba(110,145,195,0)");
  g.fillStyle = rim;
  g.fillRect(0, 0, S, S);
  for (let y = 0; y < S; y += 2) {
    const n = Math.sin(y * 12.9898) * 43758.5453;
    g.fillStyle = n - Math.floor(n) > 0.5 ? "rgba(255,255,255,.04)" : "rgba(0,0,0,.04)";
    g.fillRect(0, y, S, 1);
  }
  const tex = new CanvasTexture(c);
  tex.colorSpace = SRGBColorSpace;
  return tex;
}

// 舞台主桁架的鏤空遮罩貼圖：上下弦桿＋直桿＋斜撐（白色保留、黑色鏤空），整支桁架 1 個 draw call
function trussLatticeTexture(span) {
  const [c, g] = canvas(256, 128);
  g.fillStyle = "#000000";
  g.fillRect(0, 0, 256, 128);
  g.fillStyle = "#ffffff";
  g.fillRect(0, 0, 256, 16);
  g.fillRect(0, 112, 256, 16);
  g.fillRect(0, 0, 12, 128);
  g.fillRect(122, 0, 12, 128);
  g.fillRect(244, 0, 12, 128);
  g.strokeStyle = "#ffffff";
  g.lineWidth = 10;
  g.beginPath();
  g.moveTo(6, 12); g.lineTo(128, 116); g.lineTo(250, 12);
  g.moveTo(6, 116); g.lineTo(128, 12); g.lineTo(250, 116);
  g.stroke();
  const tex = new CanvasTexture(c);
  tex.wrapS = RepeatWrapping;
  tex.wrapT = RepeatWrapping;
  tex.repeat.set(Math.max(8, Math.round(span / 1.1)), 1);
  tex.anisotropy = 4;
  return tex;
}

// 程序化舞台底板 PBR 貼圖組（鋁框木板接縫反照率＋線性空間粗糙度貼圖＋微凹凸貼圖）：
// 面板本體微鏡面（roughness 0.17–0.28 帶使用磨痕差異）、接縫膠帶霧面（roughness 0.56），讓 PMREM 與舞台光反射真實破碎不塑膠
function stageDeckMaps() {
  const S = 256;
  const [c, g] = canvas(S, S);
  const [rc, rg] = canvas(S, S);
  const [bc, bg] = canvas(S, S);
  g.fillStyle = "#b2bdd4"; g.fillRect(0, 0, S, S);
  rg.fillStyle = "rgb(52,52,52)"; rg.fillRect(0, 0, S, S);       // 基礎粗糙度 ~0.20（Marley 黑舞台墊）
  bg.fillStyle = "rgb(148,148,148)"; bg.fillRect(0, 0, S, S);
  const rnd = i => { const n = Math.sin(i * 12.9898 + 78.233) * 43758.5453; return n - Math.floor(n); };
  for (let y = 0; y < S; y += 32) {
    g.fillStyle = (y / 32) % 2 ? "rgba(255,255,255,.04)" : "rgba(0,0,0,.05)";
    g.fillRect(0, y, S, 32);
  }
  // 每塊 64×64 舞台板塊微調粗糙度＋輕微鞋底刮痕，打破鏡面死板反光
  for (let ix = 0; ix < 4; ix++) for (let iy = 0; iy < 4; iy++) {
    const v = Math.round((0.17 + rnd(ix * 7 + iy * 13 + 3) * 0.10) * 255);
    rg.fillStyle = `rgb(${v},${v},${v})`;
    rg.fillRect(ix * 64, iy * 64, 64, 64);
  }
  for (let i = 0; i < 240; i++) {
    const x = rnd(i * 3 + 1) * S, y = rnd(i * 3 + 2) * S;
    const w = 6 + rnd(i * 3 + 3) * 26, h = 1 + rnd(i * 3 + 4) * 4;
    const rv = Math.round((0.24 + rnd(i * 3 + 5) * 0.18) * 255);
    rg.fillStyle = `rgba(${rv},${rv},${rv},0.35)`;
    rg.fillRect(x, y, w, h);
    bg.fillStyle = i % 2 ? "rgba(170,170,170,0.22)" : "rgba(126,126,126,0.22)";
    bg.fillRect(x, y, w, h);
  }
  // 鋁框板縫（深色＋高粗糙霧面膠帶＋微凹縫）
  g.strokeStyle = "rgba(6,8,16,.45)"; g.lineWidth = 2;
  rg.strokeStyle = "rgb(146,146,146)"; rg.lineWidth = 4;        // 接縫膠帶 roughness ~0.57
  bg.strokeStyle = "rgb(72,72,72)"; bg.lineWidth = 2;
  for (let p = 0; p < S; p += 64) {
    for (const ctx2 of [g, rg, bg]) {
      ctx2.beginPath(); ctx2.moveTo(p, 0); ctx2.lineTo(p, S); ctx2.stroke();
      ctx2.beginPath(); ctx2.moveTo(0, p); ctx2.lineTo(S, p); ctx2.stroke();
    }
  }
  const wrap = (cv, srgb) => {
    const tex = new CanvasTexture(cv);
    tex.wrapS = tex.wrapT = RepeatWrapping;
    if (srgb) tex.colorSpace = SRGBColorSpace;
    tex.anisotropy = 4;
    return tex;
  };
  return { map: wrap(c, true), roughnessMap: wrap(rc, false), bumpMap: wrap(bc, false) };
}

// 程序化場館內牆貼圖（吸音板直條紋理）
function wallPanelTexture() {
  const [c, g] = canvas(128, 128);
  g.fillStyle = "#b8c2d8";
  g.fillRect(0, 0, 128, 128);
  g.fillStyle = "rgba(0,0,0,.16)";
  for (let x = 0; x < 128; x += 16) g.fillRect(x, 0, 3, 128);
  g.fillStyle = "rgba(255,255,255,.05)";
  g.fillRect(0, 62, 128, 3);
  const tex = new CanvasTexture(c);
  tex.wrapS = tex.wrapT = RepeatWrapping;
  tex.colorSpace = SRGBColorSpace;
  return tex;
}

// 舞台前緣監聽喇叭金屬網罩 PBR 貼圖（消掉純黑方塊塑膠感；0 額外 draw call）
function wedgeGrilleMaps() {
  const S = 128;
  const [c, g] = canvas(S, S);
  const [rc, rg] = canvas(S, S);
  const [bc, bg] = canvas(S, S);
  // 外框磨砂箱體漆
  g.fillStyle = "#c8d0dc"; g.fillRect(0, 0, S, S);
  rg.fillStyle = "rgb(185,185,185)"; rg.fillRect(0, 0, S, S);
  bg.fillStyle = "rgb(160,160,160)"; bg.fillRect(0, 0, S, S);
  // 中央金屬穿孔網罩＋內部雙同軸低音／號角暗影
  g.fillStyle = "#7a8496"; g.fillRect(10, 12, S - 20, S - 24);
  rg.fillStyle = "rgb(112,112,112)"; rg.fillRect(10, 12, S - 20, S - 24);
  bg.fillStyle = "rgb(128,128,128)"; bg.fillRect(10, 12, S - 20, S - 24);
  g.fillStyle = "rgba(0,0,0,0.42)";
  g.beginPath(); g.arc(46, 64, 24, 0, Math.PI * 2); g.fill();
  g.beginPath(); g.arc(88, 64, 15, 0, Math.PI * 2); g.fill();
  // 細密穿孔網格
  g.fillStyle = "rgba(0,0,0,0.48)";
  bg.fillStyle = "rgb(64,64,64)";
  for (let y = 16; y < S - 14; y += 6) {
    const ox = ((y / 6) % 2) * 3;
    for (let x = 14 + ox; x < S - 14; x += 6) {
      g.fillRect(x, y, 3, 3);
      bg.fillRect(x, y, 3, 3);
    }
  }
  const make = (cv, srgb) => {
    const tex = new CanvasTexture(cv);
    if (srgb) tex.colorSpace = SRGBColorSpace;
    tex.anisotropy = 4;
    return tex;
  };
  return { map: make(c, true), roughnessMap: make(rc, false), bumpMap: make(bc, false) };
}

// 下層樂團寫實剪影（256×288 高解析真實輪廓：爵士鼓組與鼓手、電吉他／貝斯手、雙層合成器鍵盤手；不預畫假藍球，全交給著色器動態舞台背光勾邊）
function bandSilhouetteTexture(role) {
  const W = 256, H = 288;
  const [c, g] = canvas(W, H);
  g.clearRect(0, 0, W, H);
  g.fillStyle = "#05070e";
  g.strokeStyle = "#05070e";
  g.lineJoin = "round";
  g.lineCap = "round";

  if (role === "drums") {
    // 落地雙鈸架與斜擺銅鈸（左 Hi-Hat／Crash、右 Ride／Crash）
    g.lineWidth = 3.2;
    for (const [bx, ty, tx] of [[42, 108, 48], [68, 86, 72], [192, 90, 186], [218, 114, 210]]) {
      g.beginPath(); g.moveTo(bx, 274); g.lineTo(tx, ty); g.stroke();
      g.beginPath(); g.moveTo(bx - 12, 274); g.lineTo(bx, 248); g.lineTo(bx + 12, 274); g.stroke();
    }
    // 銅鈸薄片（微斜橢圓）
    const cymbal = (cx, cy, rx, ry, rot) => {
      g.save(); g.translate(cx, cy); g.rotate(rot);
      g.beginPath(); g.ellipse(0, 0, rx, ry, 0, 0, Math.PI * 2); g.fill();
      g.restore();
    };
    cymbal(44, 108, 22, 4.5, -0.14);
    cymbal(72, 86, 26, 4.5, 0.22);
    cymbal(186, 90, 27, 4.5, -0.2);
    cymbal(212, 116, 23, 4.5, 0.16);
    // 鼓手（前傾坐姿、自然垂髮與雙臂舉鼓棒）
    g.beginPath(); g.ellipse(128, 104, 14, 17, 0.08, 0, Math.PI * 2); g.fill();
    g.beginPath();
    g.moveTo(108, 128); g.quadraticCurveTo(128, 118, 148, 128);
    g.lineTo(154, 184); g.lineTo(102, 184); g.closePath(); g.fill();
    g.lineWidth = 10;
    g.beginPath(); g.moveTo(108, 134); g.lineTo(88, 162); g.lineTo(104, 174); g.stroke();
    g.beginPath(); g.moveTo(148, 134); g.lineTo(168, 158); g.lineTo(154, 172); g.stroke();
    g.lineWidth = 2.6;
    g.beginPath(); g.moveTo(104, 174); g.lineTo(84, 142); g.moveTo(154, 172); g.lineTo(176, 140); g.stroke();
    // 雙掛筒鼓、落地鼓、小鼓與大型 22" 大鼓
    g.beginPath(); g.roundRect(88, 160, 36, 26, 5); g.fill();
    g.beginPath(); g.roundRect(132, 160, 36, 26, 5); g.fill();
    g.beginPath(); g.roundRect(58, 198, 36, 46, 5); g.fill();
    g.beginPath(); g.roundRect(162, 194, 42, 54, 5); g.fill();
    g.beginPath(); g.arc(128, 224, 48, 0, Math.PI * 2); g.fill();
    g.fillRect(78, 264, 100, 12);
  } else if (role === "keys") {
    // 鍵盤手（站姿微傾彈奏）
    g.beginPath(); g.ellipse(128, 66, 15, 18, -0.06, 0, Math.PI * 2); g.fill();
    g.beginPath();
    g.moveTo(100, 96); g.quadraticCurveTo(128, 86, 156, 96);
    g.lineTo(152, 176); g.lineTo(104, 176); g.closePath(); g.fill();
    // 雙臂伸向鍵盤
    g.lineWidth = 11;
    g.beginPath(); g.moveTo(102, 104); g.lineTo(84, 138); g.lineTo(104, 150); g.stroke();
    g.beginPath(); g.moveTo(154, 104); g.lineTo(172, 138); g.lineTo(152, 150); g.stroke();
    // 雙腿（半藏於雙層合成器架後方）
    g.fillRect(106, 176, 18, 98);
    g.fillRect(132, 176, 18, 98);
    // 上下雙層合成器鍵盤本體
    g.beginPath(); g.roundRect(46, 146, 164, 16, 4); g.fill();
    g.beginPath(); g.roundRect(36, 170, 184, 18, 4); g.fill();
    // 重型 X 型雙支撐琴架與踏板
    g.lineWidth = 7.5;
    g.beginPath();
    g.moveTo(64, 188); g.lineTo(186, 274);
    g.moveTo(192, 188); g.lineTo(70, 274);
    g.stroke();
    g.lineWidth = 5;
    g.beginPath(); g.moveTo(66, 156); g.lineTo(72, 172); g.moveTo(190, 156); g.lineTo(184, 172); g.stroke();
  } else {
    // 吉他手（dir = 1）／貝斯手（dir = -1）：自信分腿現場站姿＋長大衣／夾克輪廓＋斜背電吉他／長頸電貝斯
    const dir = role === "guitar" ? 1 : -1;
    const isBass = role === "bass";
    // 頭與微飄髮絲
    g.beginPath(); g.ellipse(128 - dir * 4, 54, 15, 19, -dir * 0.1, 0, Math.PI * 2); g.fill();
    g.beginPath();
    g.moveTo(128 - dir * 18, 48);
    g.quadraticCurveTo(128 - dir * 26, 68, 128 - dir * 16, 86);
    g.lineTo(128 + dir * 10, 76); g.closePath(); g.fill();
    // 肩線與修身舞台夾克
    g.beginPath();
    g.moveTo(98, 86); g.quadraticCurveTo(128, 76, 158, 86);
    g.lineTo(152, 168); g.lineTo(104, 168); g.closePath(); g.fill();
    // 自信寬步站姿雙腿＋短靴
    g.beginPath();
    g.moveTo(104, 164); g.lineTo(126, 164); g.lineTo(110, 274); g.lineTo(86, 274); g.closePath(); g.fill();
    g.beginPath();
    g.moveTo(130, 164); g.lineTo(152, 164); g.lineTo(170, 274); g.lineTo(146, 274); g.closePath(); g.fill();
    // 樂器本體（電吉他／電貝斯琴身雙切角輪廓＋長琴頸＋琴頭）
    g.save();
    g.translate(128, 144);
    g.rotate(dir * (isBass ? -0.46 : -0.36));
    // 琴身
    g.beginPath();
    g.ellipse(-dir * 22, 6, 30, 21, 0, 0, Math.PI * 2);
    g.ellipse(dir * 6, 2, 16, 14, 0, 0, Math.PI * 2);
    g.fill();
    // 琴頸與琴頭
    const neckLen = isBass ? 96 : 76;
    g.fillRect(dir > 0 ? 12 : -12 - neckLen, -4.5, neckLen, 9);
    g.beginPath();
    g.ellipse(dir * (16 + neckLen), -2, 13, 6.5, dir * 0.12, 0, Math.PI * 2);
    g.fill();
    g.restore();
    // 雙臂按弦與撥弦姿勢
    g.lineWidth = 11;
    g.beginPath();
    g.moveTo(128 + dir * 26, 92);
    g.lineTo(128 + dir * 48, 118);
    g.lineTo(128 + dir * (isBass ? 62 : 52), isBass ? 104 : 112);
    g.stroke();
    g.beginPath();
    g.moveTo(128 - dir * 26, 92);
    g.lineTo(128 - dir * 36, 128);
    g.lineTo(128 - dir * 10, 148);
    g.stroke();
  }
  const tex = new CanvasTexture(c);
  tex.colorSpace = SRGBColorSpace;
  tex.anisotropy = 4;
  return tex;
}

// Ado 招牌全身剪影（參考《Bad Apple!!》實拍影繪 sm47153146：過肩直長髮、俐落肩線 A 字及膝長大衣、露出雙腿寬褲與粗跟靴、右手持麥就口、左手曲肘留白）
function drawSilhouette(g, cx, top, h, color) {
  const u = h / 100;
  const x = v => cx + v * u, y = v => top + v * u;
  g.fillStyle = color;
  g.strokeStyle = color;
  g.lineJoin = "round";
  g.lineCap = "round";

  // 頭型（微 3/4 側臉＋瀏海輪廓，7.1 頭身）
  g.beginPath();
  g.ellipse(x(1.0), y(6.8), 5.0 * u, 6.4 * u, 0.08, 0, Math.PI * 2);
  g.fill();
  // 細頸
  g.fillRect(x(-2.4), y(11.8), 5.0 * u, 5.2 * u);

  // 過肩柔順長直髮（從頭頂圓弧自然順流至肩胛後方）
  g.beginPath();
  g.moveTo(x(-4.2), y(3.6));
  g.bezierCurveTo(x(-8.8), y(8.5), x(-10.5), y(18.5), x(-11.8), y(24.5));
  g.lineTo(x(-4.5), y(24.5));
  g.lineTo(x(4.2), y(19.5));
  g.bezierCurveTo(x(6.2), y(13.0), x(6.8), y(6.5), x(4.2), y(2.4));
  g.bezierCurveTo(x(1.2), y(-0.4), x(-2.2), y(0.4), x(-4.2), y(3.6));
  g.closePath();
  g.fill();

  // 俐落修身 A 字及膝長大衣（肩線清晰、收腰、於 72% 身高處俐落收擺）
  g.beginPath();
  g.moveTo(x(-9.8), y(17.4));
  g.lineTo(x(-3.5), y(15.6));
  g.lineTo(x(3.8), y(15.6));
  g.lineTo(x(9.4), y(17.6));
  g.lineTo(x(8.6), y(35.0));
  g.quadraticCurveTo(x(12.2), y(53.0), x(15.4), y(72.0));
  g.quadraticCurveTo(x(0.0), y(73.6), x(-15.6), y(72.2));
  g.quadraticCurveTo(x(-11.8), y(53.0), x(-8.8), y(35.0));
  g.closePath();
  g.fill();

  // 大衣下擺露出的雙腿寬褲（微開自信站姿，左右腿間留清晰空隙）
  // 左腿（微往前站）
  g.beginPath();
  g.moveTo(x(-10.5), y(70.5));
  g.lineTo(x(-2.4), y(70.5));
  g.lineTo(x(-4.0), y(94.0));
  g.lineTo(x(-12.6), y(94.2));
  g.closePath();
  g.fill();
  // 右腿（微往後微張）
  g.beginPath();
  g.moveTo(x(2.2), y(70.5));
  g.lineTo(x(10.0), y(70.5));
  g.lineTo(x(12.4), y(93.5));
  g.lineTo(x(4.4), y(93.5));
  g.closePath();
  g.fill();

  // 5cm 粗跟舞台靴（左前腳厚底靴、右後腳可見明顯鞋跟足弓線條）
  g.beginPath();
  g.moveTo(x(-12.2), y(93.5));
  g.lineTo(x(-4.6), y(93.5));
  g.lineTo(x(-3.2), y(98.2));
  g.lineTo(x(-5.4), y(99.6));
  g.lineTo(x(-13.2), y(99.4));
  g.lineTo(x(-13.0), y(97.0));
  g.closePath();
  g.fill();

  g.beginPath();
  g.moveTo(x(4.6), y(93.0));
  g.lineTo(x(11.8), y(93.0));
  g.lineTo(x(15.6), y(98.0));
  g.lineTo(x(14.8), y(99.6));
  g.lineTo(x(9.4), y(99.5));
  g.lineTo(x(8.2), y(97.4));
  g.lineTo(x(6.8), y(97.4));
  g.lineTo(x(6.4), y(99.6));
  g.lineTo(x(4.2), y(99.6));
  g.closePath();
  g.fill();

  // 左手（曲肘微靠腰側，保留 Bad Apple!! 經典腰間三角形負空間）
  g.lineWidth = 4.2 * u;
  g.beginPath();
  g.moveTo(x(-9.2), y(19.0));
  g.lineTo(x(-13.8), y(33.5));
  g.lineTo(x(-8.8), y(43.5));
  g.stroke();

  // 右手（舉手持無線動圈麥克風就口演唱）
  g.beginPath();
  g.moveTo(x(8.8), y(19.0));
  g.lineTo(x(14.2), y(30.5));
  g.lineTo(x(17.8), y(17.8));
  g.stroke();
  // 無線麥克風（水平伸向口部，含清晰圓形收音網頭）
  g.lineWidth = 1.9 * u;
  g.beginPath();
  g.moveTo(x(20.6), y(15.0));
  g.lineTo(x(10.6), y(14.4));
  g.stroke();
  g.beginPath();
  g.arc(x(9.8), y(14.3), 1.9 * u, 0, Math.PI * 2);
  g.fill();
}
