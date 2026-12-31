// Ado 舞台 3D 剪影模型（參考《Bad Apple!!》實拍影繪 MV sm47153146 與現場籠內實演比例建模）
// ── 真實身高與比例 ──
//   Ado 本人公開身高：157 cm；現場／MV 著約 5 cm 厚底／粗跟舞台靴 → 舞台總高 1.62 m（腳底 y = 0、頭頂 y = 1.62）
//   7.1 頭身纖細比例：
//     - 過肩柔順長直髮（附可隨動作微擺的後髮片與側面髮束）
//     - 俐落有肩線的修身 A 字及膝長大衣（下擺收於約 72% 身高處＝離地 0.45 m，清晰露出下方雙腿）
//     - 大衣下擺露出的寬褲管＋粗跟舞台靴（自信微開站姿，左右腳前後微錯）
//     - 關節可動雙臂：右手持無線動圈麥克風就口演唱；左手主歌微叉腰／曲肘留白，副歌與高潮自然抬手向觀眾伸展
//   ── 著色 ──
//   單一共用背光剪影 Fresnel 勾邊 ShaderMaterial：正面維持極黑剪影（#020308），僅沿輪廓邊緣吃舞台背光與火光色，
//   在正面座位、側面看台與側螢幕近景導播鏡頭（cageLow／cageOrbit）下皆具備真實立體感，且無 Metal pow(0) NaN 風險。
import {
  Group, Mesh, BufferGeometry, Float32BufferAttribute,
  CylinderGeometry, SphereGeometry, BoxGeometry, ShaderMaterial
} from "three";

export const ADO_HEIGHT_BARE = 1.57;   // 公認本人公開身高（m）
export const ADO_HEEL_HEIGHT = 0.05;   // 現場粗跟／厚底靴增高（m）
export const ADO_STAGE_HEIGHT = 1.62;  // 舞台站立總高（m）
export const ADO_EYE_HEIGHT = 1.51;    // 舞台視線高度（1.62 - 0.11 m）

// 依高度剖面產生平滑橢圓柱體（用於 A 字長大衣、寬褲管、手臂袖管），頂底封口且具平滑法線供 Fresnel 勾邊
function loftEllipse(profile, segs = 18, capTop = true, capBot = false) {
  const pos = [], idx = [];
  const rings = profile.length;
  for (let r = 0; r < rings; r++) {
    const [y, rx, rz, ox = 0, oz = 0, ripple = 0] = profile[r];
    for (let s = 0; s <= segs; s++) {
      const a = (s / segs) * Math.PI * 2;
      const fold = ripple ? 1 + ripple * Math.sin(a * 5 + 0.6) : 1;
      pos.push(ox + Math.cos(a) * rx * fold, y, oz + Math.sin(a) * rz * fold);
    }
  }
  const stride = segs + 1;
  for (let r = 0; r < rings - 1; r++) {
    for (let s = 0; s < segs; s++) {
      const a = r * stride + s, b = a + 1, c = a + stride, d = c + 1;
      idx.push(a, c, b, b, c, d);
    }
  }
  if (capTop) {
    const topR = profile[rings - 1];
    const ci = pos.length / 3;
    pos.push(topR[3] || 0, topR[0], topR[4] || 0);
    const base = (rings - 1) * stride;
    for (let s = 0; s < segs; s++) idx.push(ci, base + s + 1, base + s);
  }
  if (capBot) {
    const botR = profile[0];
    const ci = pos.length / 3;
    pos.push(botR[3] || 0, botR[0], botR[4] || 0);
    for (let s = 0; s < segs; s++) idx.push(ci, s, s + 1);
  }
  const geo = new BufferGeometry();
  geo.setAttribute("position", new Float32BufferAttribute(pos, 3));
  geo.setIndex(idx);
  geo.computeVertexNormals();
  return geo;
}

// 背光極黑剪影材質（高對比純黑本體＋極細銳利外緣背光，消除關節內部接縫亮線、全顯卡無 NaN）
function createSilhouetteMaterial(U, rimColU) {
  return new ShaderMaterial({
    uniforms: {
      ...U,
      uRimCol: rimColU,
      uRimStr: { value: 0.42 }
    },
    vertexShader: /* glsl */`
      varying vec3 vN;
      varying vec3 vV;
      varying float vLocalY;
      void main() {
        vec4 mv = modelViewMatrix * vec4(position, 1.0);
        vN = normalize(normalMatrix * normal);
        vV = normalize(-mv.xyz);
        vLocalY = position.y;
        gl_Position = projectionMatrix * mv;
      }`,
    fragmentShader: /* glsl */`
      uniform vec3 uRimCol;
      uniform float uRimStr, uHit, uRaise, uFireK, uHouse, uWarmHeat, uBlackout, uHdr;
      varying vec3 vN;
      varying vec3 vV;
      varying float vLocalY;
      void main() {
        float ndv = clamp(abs(dot(normalize(vN), normalize(vV))), 0.0, 1.0);
        float inv = 1.0 - ndv;
        // 5 次方純乘法極細輪廓邊緣光：本體維持 Bad Apple!! 般純黑剪影，不暴露零件接縫
        float inv2 = inv * inv;
        float rim = inv2 * inv2 * inv;
        float topBias = 0.38 + 0.62 * smoothstep(-0.35, 0.85, vLocalY);
        float houseK = mix(1.0, 0.22, uHouse);
        float blk = 1.0 - uBlackout * 0.82;
        float energy = (0.52 + uHit * 0.44 + uRaise * 0.26 + uFireK * 0.55) * houseK * blk;
        vec3 baseCol = mix(vec3(0.004, 0.006, 0.012), vec3(0.016, 0.020, 0.032), uHouse);
        vec3 rimCol = mix(uRimCol, vec3(1.0, 0.76, 0.42), uWarmHeat * 0.35);
        rimCol = mix(rimCol, vec3(1.0, 0.52, 0.2), uFireK * 0.55);
        float hdrBoost = mix(1.0, 1.25, uHdr);
        vec3 col = baseCol + rimCol * rim * topBias * uRimStr * energy * hdrBoost;
        gl_FragColor = vec4(col, 1.0);
        #include <colorspace_fragment>
      }`
  });
}

// 單隻靴子＋寬褲管（以髖部為基準向上下建構，腳底精準落在 y = 0）
function buildLeg(mat, side) {
  const g = new Group();
  // 寬褲管（從大腿中段到大衣下擺下方的微喇叭褲腳，y = 0.075..0.64）
  const pant = new Mesh(loftEllipse([
    [0.075, 0.068, 0.074, 0, 0.008, 0.03],
    [0.18, 0.056, 0.062, 0, 0.004, 0.02],
    [0.34, 0.052, 0.058, 0, 0.0],
    [0.52, 0.064, 0.068, 0, 0.0],
    [0.64, 0.074, 0.078, 0, 0.0]
  ], 14, false, true), mat);
  g.add(pant);

  // 舞台粗跟靴：前掌厚底＋後粗跟（留出明顯足弓鞋跟線條，對齊 Bad Apple!! 實拍剪影）
  const ankle = new Mesh(new CylinderGeometry(0.038, 0.044, 0.09, 12), mat);
  ankle.position.set(0, 0.085, 0.005);
  g.add(ankle);

  const vamp = new Mesh(new BoxGeometry(0.076, 0.048, 0.145), mat);
  vamp.position.set(0, 0.036, 0.055);
  vamp.rotation.x = 0.12;
  g.add(vamp);

  const toe = new Mesh(new SphereGeometry(0.038, 10, 8), mat);
  toe.scale.set(1.0, 0.62, 1.35);
  toe.position.set(0, 0.024, 0.118);
  g.add(toe);

  // 5cm 舞台粗跟（鞋跟在後、與前掌間留出真實足弓凹口）
  const heel = new Mesh(new BoxGeometry(0.056, 0.052, 0.048), mat);
  heel.position.set(0, 0.026, -0.026);
  g.add(heel);

  const sole = new Mesh(new BoxGeometry(0.078, 0.022, 0.115), mat);
  sole.position.set(0, 0.011, 0.068);
  g.add(sole);

  g.rotation.y = side * 0.16;
  return g;
}

// 關節手臂（含結構感大衣袖管與圓順肩頭、袖口、手掌；pivot 在肩關節）
function buildArm(mat, withMic = false) {
  const shoulder = new Group();
  // 圓潤大衣肩頭，無縫銜接上身肩線與上臂袖管
  const cap = new Mesh(new SphereGeometry(0.056, 12, 10), mat);
  cap.scale.set(1.0, 1.05, 0.96);
  shoulder.add(cap);
  // 上臂大衣袖（長度 0.27 m，由上往下延伸至 y = -0.27）
  const upper = new Mesh(loftEllipse([
    [-0.27, 0.042, 0.044],
    [-0.14, 0.049, 0.050],
    [-0.02, 0.055, 0.055],
    [0.015, 0.046, 0.046]
  ], 12, true, true), mat);
  shoulder.add(upper);

  const elbow = new Group();
  elbow.position.set(0, -0.265, 0);
  shoulder.add(elbow);
  // 圓順肘關節過渡，彎肘時輪廓連續不生硬
  const elbowCap = new Mesh(new SphereGeometry(0.042, 10, 8), mat);
  elbow.add(elbowCap);

  // 前臂修長大衣袖＋微敞袖口（長度 0.24 m）
  const fore = new Mesh(loftEllipse([
    [-0.235, 0.044, 0.044],  // 俐落大衣袖口（對齊 Bad Apple!! 縮圖輪廓）
    [-0.18, 0.036, 0.038],
    [-0.06, 0.040, 0.041],
    [0.01, 0.039, 0.040]
  ], 12, true, true), mat);
  elbow.add(fore);

  // 手掌與纖細指節輪廓
  const hand = new Group();
  hand.position.set(0, -0.25, 0.01);
  elbow.add(hand);

  const palm = new Mesh(new SphereGeometry(0.031, 10, 8), mat);
  palm.scale.set(0.75, 1.35, 0.62);
  palm.position.set(0, -0.028, 0);
  hand.add(palm);

  if (withMic) {
    // 手持無線動圈麥克風（朝向口部斜舉，具清晰圓形網頭與握柄）
    const mic = new Group();
    mic.position.set(0, -0.02, 0.01);
    mic.rotation.set(-0.72, 0, -0.45);
    const shaft = new Mesh(new CylinderGeometry(0.013, 0.011, 0.165, 10), mat);
    shaft.position.y = -0.015;
    const head = new Mesh(new SphereGeometry(0.027, 12, 10), mat);
    head.position.y = -0.112;
    mic.add(shaft, head);
    hand.add(mic);
  } else {
    // 左手微張手指剪影（高潮伸手時更有戲劇張力，如 Bad Apple!! 伸手幀）
    for (let i = -1; i <= 1; i++) {
      const f = new Mesh(new CylinderGeometry(0.006, 0.008, 0.065, 6), mat);
      f.position.set(i * 0.014, -0.072, i === 0 ? 0.006 : 0);
      f.rotation.z = i * 0.16;
      hand.add(f);
    }
  }

  return { shoulder, elbow, hand };
}

export function createAdoModel({ U, rimColU, reduce = false }) {
  const mat = createSilhouetteMaterial(U, rimColU);
  const root = new Group();
  const body = new Group();
  root.add(body);

  // ── 1. 下半身雙腿（寬褲＋5cm 舞台粗跟靴，微開自信站姿，腳底 y = 0） ──
  const legL = buildLeg(mat, -1);
  legL.position.set(-0.095, 0, 0.04);
  const legR = buildLeg(mat, 1);
  legR.position.set(0.105, 0, -0.035);
  body.add(legL, legR);

  // ── 2. 上身 pivot（位於腰髖高度 y = 0.92，供演唱傾身、律動、點頭） ──
  const torso = new Group();
  torso.position.set(0, 0.92, 0);
  body.add(torso);

  // A 字及膝修身長大衣（世界座標 y = 0.44..1.32 → 相對 torso y = -0.48..+0.40）
  // 精準對齊 Bad Apple!! 實拍：俐落方肩、收腰、自然展開的及膝 A 字下擺，完整露出下方雙腿
  const coat = new Mesh(loftEllipse([
    [-0.48, 0.255, 0.155, 0, -0.012, 0.045], // 及膝大衣下擺（離地 0.44 m）
    [-0.30, 0.215, 0.135, 0, -0.008, 0.03],
    [-0.12, 0.172, 0.112, 0, -0.004, 0.015], // 髖部
    [0.06, 0.128, 0.092, 0, 0.0, 0.0],       // 收腰
    [0.22, 0.148, 0.102, 0, 0.005, 0.0],     // 胸廓
    [0.37, 0.186, 0.092, 0, 0.0, 0.0],       // 俐落修身肩線（總肩寬約 37cm）
    [0.405, 0.145, 0.075, 0, 0.0, 0.0],      // 斜肩收至領口
    [0.43, 0.068, 0.062, 0, 0.0, 0.0]        // 立領口
  ], 22, true, false), mat);
  torso.add(coat);

  // ── 3. 頭頸與標誌性過肩直長髮（pivot 在頸根 y = 0.41 → 世界 y = 1.33） ──
  const headGroup = new Group();
  headGroup.position.set(0, 0.41, 0.005);
  torso.add(headGroup);

  const neck = new Mesh(new CylinderGeometry(0.043, 0.050, 0.11, 12), mat);
  neck.position.set(0, 0.045, 0);
  headGroup.add(neck);

  // 圓潤頭冠髮型（頭頂落在 headGroup y = 0.285 → 世界 y = 1.615 m，完全圓滑不平頂）
  const crown = new Mesh(new SphereGeometry(0.098, 20, 16), mat);
  crown.scale.set(0.92, 1.08, 1.02);
  crown.position.set(0, 0.182, 0.002);
  headGroup.add(crown);

  const jaw = new Mesh(new SphereGeometry(0.064, 14, 10), mat);
  jaw.scale.set(0.84, 1.04, 0.96);
  jaw.position.set(0, 0.116, 0.022);
  headGroup.add(jaw);

  // 過肩柔順長直髮（從圓潤髮冠側面與後方自然垂落至肩胛下方，無額外方角或接縫）
  const hairBack = new Group();
  hairBack.position.set(0, 0.19, -0.015);
  headGroup.add(hairBack);

  const hairCurtain = new Mesh(loftEllipse([
    [-0.41, 0.132, 0.036, 0, -0.068, 0.06], // 及背長髮尾（離地約 1.11 m）
    [-0.26, 0.120, 0.048, 0, -0.052, 0.04],
    [-0.12, 0.106, 0.066, 0, -0.028, 0.02],
    [-0.02, 0.092, 0.086, 0, -0.004, 0.0],
    [0.055, 0.070, 0.076, 0, 0.006, 0.0],   // 平滑收進頭頂圓冠內部，絕不出現平頂方角
    [0.090, 0.025, 0.030, 0, 0.010, 0.0]
  ], 20, true, false), mat);
  hairBack.add(hairCurtain);

  // ── 4. 雙臂關節（略微內收貼合肩線，左自由手、右持麥手） ──
  const armL = buildArm(mat, false);
  armL.shoulder.position.set(-0.166, 0.348, 0);
  torso.add(armL.shoulder);

  const armR = buildArm(mat, true);
  armR.shoulder.position.set(0.166, 0.348, 0);
  torso.add(armR.shoulder);

  // 靜態待機姿勢（經典 Bad Apple!! 持麥站姿：右手持麥就口、左手微曲肘留出腰間負空間）
  let energySmooth = 0.25;
  let reachSmooth = 0;

  function applyPose(t, s, showOn) {
    const active = showOn && !reduce;
    const hit = active && s ? (s.hit || 0) : 0;
    const raise = active && s ? (s.raise || 0) : 0;
    const jump = active && s ? (s.jump || 0) : 0;
    const swing = active && s ? (s.swing || 0) : 0;
    const cue = active && s ? (s.cue || "") : "";
    const singing = !!(active && s && s.playing && cue !== "listen");

    // 平滑追蹤能量與伸手狀態（高潮、大合唱、喊聲、副歌主動抬起左手向觀眾張開）
    const wantReach = active && s && s.playing && (raise > 0.62 || s.climax || cue === "sing" || cue === "call" || cue === "jump") ? 1 : 0;
    const wantEnergy = active ? Math.min(1, 0.25 + raise * 0.45 + hit * 0.35 + (s && s.climax ? 0.3 : 0)) : 0.12;
    energySmooth += (wantEnergy - energySmooth) * 0.08;
    reachSmooth += (wantReach - reachSmooth) * 0.06;

    // 身體微幅自然重心律動與跳躍（腳底維持站穩於籠內地板 y >= 0）
    const sway = active ? Math.sin(swing * Math.PI * 0.5) * (0.045 + raise * 0.04) : 0;
    const bounce = active ? Math.max(0, hit * 0.026 + jump * Math.abs(Math.sin(swing * Math.PI)) * 0.14) : 0;
    body.position.set(sway, bounce, 0);
    body.rotation.y = active ? Math.sin(t * 0.45) * 0.16 - 0.12 : -0.14; // 微微 3/4 側身讓剪影更具立體張力

    // 上身情感前傾與隨節奏呼吸
    torso.rotation.x = active ? 0.04 + energySmooth * 0.07 + hit * 0.03 : 0.03;
    torso.rotation.z = active ? Math.sin(swing * Math.PI * 0.5) * 0.045 : 0;

    // 頭部跟著樂句微仰／點頭、長髮自然慣性輕擺
    headGroup.rotation.x = active ? -0.05 - reachSmooth * 0.12 + hit * 0.06 : -0.03;
    headGroup.rotation.y = active ? Math.sin(t * 0.72) * 0.12 : 0.08;
    hairBack.rotation.x = active ? 0.06 + energySmooth * 0.12 + hit * 0.07 : 0.04;
    hairBack.rotation.z = active ? -Math.sin(swing * Math.PI * 0.5) * (0.06 + energySmooth * 0.07) : 0;

    // 右手（持麥克風）：演唱時手肘微張、前臂自然內收舉麥就口（對齊 Bad Apple!! 實拍剪影）
    const micK = showOn ? (singing ? 1 : 0.90) : 0.94;
    armR.shoulder.rotation.set(
      -1.08 * micK - hit * 0.04,
      -0.12,
      0.32 + (1 - micK) * 0.06
    );
    armR.elbow.rotation.set(
      -2.08 * micK - hit * 0.04,
      0,
      -0.42 * micK
    );

    // 左手（自由手）：
    //   一般／主歌（reachSmooth ≈ 0）：手肘微張、手收於腰側，呈現 Bad Apple!! 經典腰側三角形負空間
    //   副歌／大合唱／高潮（reachSmooth → 1）：向側上方高舉伸展（如 Bad Apple!! 伸手畫面）
    const r = reachSmooth;
    const waveL = active ? Math.sin(swing * Math.PI * 0.5 + 0.8) * 0.10 : 0;
    armL.shoulder.rotation.set(
      (-0.08) * (1 - r) + (-0.55 + waveL) * r,
      0,
      (-0.42) * (1 - r) + (-2.12 - hit * 0.12) * r
    );
    armL.elbow.rotation.set(
      (-0.32) * (1 - r) + (-0.18) * r,
      0,
      (0.86) * (1 - r) + (-0.12) * r
    );
  }

  applyPose(0, null, false);

  return {
    group: root,
    material: mat,
    update: applyPose,
    reset() { applyPose(0, null, false); }
  };
}
