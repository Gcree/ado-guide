// 「Adoの歌ってみたツアー2027」三座巡演場館專屬建築細節模組：
//   1. 有明競技場（ariake-arena）：全周型 LED リボンビジョン（2F／3F／4F 前緣）、3F 側邊 VIP 玻璃包廂、外周國產杉木垂直格柵、黑化天花貓道與高出力 LED 吊掛照明
//   2. Asue 競技場大阪（asue-arena-osaka）：半地下混凝土圓頂中央採光環＋雙層同心圓懸吊照明貓道環、外圍 24 根混凝土殼體肋柱、兩端大型映像裝置與 E 側上層貴賓／放送室玻璃廊道
//   3. Port Messe 名古屋 新第1展示館（port-messe-nagoya）：5 條貫穿全館的現代感連續直線天花 LED 照明帶、西側コンコース 5 處耐火木質大開口出入口（W5.2×H2.6m）、外牆重型鋼構桁架柱、13m 垂壁軌道與南端展示ホールD 後台黑幕
// 全數以 InstancedMesh 批次繪製並關閉 raycast，確保 0 座位碰撞與 0 視線遮擋。
import {
  BoxGeometry, InstancedMesh,
  MeshBasicMaterial, MeshStandardMaterial, Object3D
} from "three";

const LAYER_DETAIL = 4;
const noRay = () => {};

const dummy = new Object3D();
function pushBox(list, x, y, z, yaw, sx, sy, sz, pitch = 0) {
  dummy.position.set(x, y, z);
  dummy.rotation.set(pitch, yaw, 0, "YXZ");
  dummy.scale.set(sx, sy, sz);
  dummy.updateMatrix();
  list.push(dummy.matrix.clone());
}

function makeInstanced(geo, mat, mats, layer) {
  if (!mats || !mats.length) return null;
  const m = new InstancedMesh(geo, mat, mats.length);
  for (let i = 0; i < mats.length; i++) m.setMatrixAt(i, mats[i]);
  m.instanceMatrix.needsUpdate = true;
  m.raycast = noRay;
  if (layer != null) m.layers.set(layer);
  return m;
}

// ── 1. 有明競技場（Ariake Arena）────────────────────────────────────────────
export function collectAriakeDetails() {
  const out = {
    bezel: [],      // リボンビジョン黑色外框（2F／3F／4F 掛在看台前緣，俯瞰保留）
    catwalk: [],    // 黑化天花貓道與吊燈殼體（掛在 ceilingGroup，俯瞰時隨屋頂一起隱藏不切過場館中央）
    ribbon: [],     // 全周型 LED リボンビジョン冷藍光帶
    cedar: [],      // 上層外周國產杉木垂直格柵（呼應杉木百葉天花）
    vipFrame: [],   // 3F 兩側 VIP 玻璃包廂窗框與隔間立柱
    vipGlass: [],   // 3F VIP 包廂深色玻璃面
    vipGlow: [],    // 3F VIP 包廂暖白室內微光
    lightGlow: []   // 黑化貓道下方高出力 LED 吊掛照明發光條（掛在 ceilingGroup）
  };

  // 全周型リボンビジョン（緊貼各層第 1 排腳底下方，絕不遮擋任何座位視線）
  //   2F B／D 側前緣（x = ±27.35m, y = 5.05m）、3F E／G 端前緣（z = ±38.35m, y = 10.58m）、4F F／H 側前緣（x = ±41.85m, y = 14.96m）
  for (const sgn of [-1, 1]) {
    const yawX = sgn > 0 ? -Math.PI / 2 : Math.PI / 2;
    // 2F 兩長邊
    pushBox(out.bezel, sgn * 27.42, 5.05, 0, yawX, 70.0, 0.56, 0.16);
    pushBox(out.ribbon, sgn * 27.32, 5.05, 0, yawX, 69.6, 0.34, 0.06);
    // 4F 兩長邊（底緣 14.68m > 2F 末排站姿眼高 12.46m；舞台端收在 z = -31m 避開 F／H 斜角區視線）
    pushBox(out.bezel, sgn * 41.88, 14.96, 3.0, yawX, 66.0, 0.56, 0.16);
    pushBox(out.ribbon, sgn * 41.78, 14.96, 3.0, yawX, 65.6, 0.34, 0.06);
    // 3F 正對舞台短邊（G 區前緣 z = +38.38m）；舞台正後方 E 區不跨至兩角以避開 4F F／H 斜角區視線
    const yawZ = sgn > 0 ? Math.PI : 0;
    if (sgn > 0) {
      pushBox(out.bezel, 0, 10.58, 38.38, Math.PI, 54.0, 0.56, 0.16);
      pushBox(out.ribbon, 0, 10.58, 38.28, Math.PI, 53.6, 0.34, 0.06);
    }

    // 3F 兩側 VIP 玻璃包廂（x = ±41.35m 位於 2F 末排 40.35m 後方、4F 15.4m 下方，y = 12.6..14.65m）
    const bays = 10, span = 56, bayW = span / bays;
    for (let i = 0; i < bays; i++) {
      const vz = 2.0 - span / 2 + (i + 0.5) * bayW;
      pushBox(out.vipGlass, sgn * 41.45, 13.65, vz, yawX, bayW - 0.14, 1.85, 0.10);
      pushBox(out.vipFrame, sgn * 41.35, 12.68, vz, yawX, bayW + 0.06, 0.20, 0.38);
      pushBox(out.vipFrame, sgn * 41.35, 14.62, vz, yawX, bayW + 0.06, 0.20, 0.38);
      pushBox(out.vipFrame, sgn * 41.32, 13.65, 2.0 - span / 2 + i * bayW, yawX, 0.16, 2.0, 0.28);
      pushBox(out.vipGlow, sgn * 41.85, 14.15, vz, yawX, bayW * 0.68, 0.24, 0.08);
    }

    // 上層外周國產杉木垂直吸音格柵（位於 4F／3F 末排之上 y = 23.6..27.6m，緊貼外牆內側）
    for (let z = -52; z <= 52; z += 4) {
      pushBox(out.cedar, sgn * 56.3, 25.5, z, yawX, 0.42, 4.2, 0.35);
    }
    for (let x = -48; x <= 48; x += 4) {
      pushBox(out.cedar, x, 25.5, sgn * 61.3, yawZ, 0.42, 4.2, 0.35);
    }
  }

  // 黑化天花貓道＋高出力 LED 吊掛照明（緊貼 23m 內凹杉木屋頂下方 y = 22.85m，裝進 ceilingGroup，俯瞰時不懸空切過搖滾區）
  for (const cx of [-15, 15]) {
    pushBox(out.catwalk, cx, 22.95, 2, 0, 1.0, 0.34, 62.0);
    for (let z = -26; z <= 30; z += 8) {
      pushBox(out.catwalk, cx, 22.60, z, 0, 1.35, 0.24, 0.72);
      pushBox(out.lightGlow, cx, 22.45, z, 0, 1.10, 0.10, 0.46);
    }
  }
  for (const cz of [-22, 26]) {
    pushBox(out.catwalk, 0, 23.0, cz, 0, 31.0, 0.32, 0.85);
  }

  return out;
}

export function buildAriakeDetails({ scene, ceilingGroup = null }) {
  const g = collectAriakeDetails();
  const box = new BoxGeometry(1, 1, 1);
  const ceil = ceilingGroup || scene;
  const batches = [
    [scene, box, new MeshStandardMaterial({ color: "#181b22", roughness: 0.46, metalness: 0.55, envMapIntensity: 0.85 }), g.bezel, LAYER_DETAIL],
    [ceil, box, new MeshStandardMaterial({ color: "#181b22", roughness: 0.46, metalness: 0.55, envMapIntensity: 0.85 }), g.catwalk, LAYER_DETAIL],
    [scene, box, new MeshBasicMaterial({ color: "#2563a8" }), g.ribbon, null],
    [scene, box, new MeshStandardMaterial({ color: "#8c6744", roughness: 0.76, metalness: 0.0, envMapIntensity: 0.7 }), g.cedar, LAYER_DETAIL],
    [scene, box, new MeshStandardMaterial({ color: "#3b414e", roughness: 0.48, metalness: 0.48, envMapIntensity: 0.85 }), g.vipFrame, LAYER_DETAIL],
    [scene, box, new MeshStandardMaterial({ color: "#7aa6d4", roughness: 0.12, metalness: 0.15, transparent: true, opacity: 0.28, depthWrite: false, envMapIntensity: 1.1 }), g.vipGlass, LAYER_DETAIL],
    [scene, box, new MeshBasicMaterial({ color: "#f6d49b", transparent: true, opacity: 0.42 }), g.vipGlow, LAYER_DETAIL],
    [ceil, box, new MeshBasicMaterial({ color: "#eef6ff", transparent: true, opacity: 0.82 }), g.lightGlow, LAYER_DETAIL]
  ];
  for (const [parent, geo, mat, mats, layer] of batches) {
    const m = makeInstanced(geo, mat, mats, layer);
    if (m) parent.add(m);
  }
  return g;
}

// ── 2. Asue 競技場大阪（Asue Arena Osaka / 大阪市中央体育館）────────────────
export function collectAsueDetails() {
  const out = {
    catwalk: [],    // 圓頂雙層同心圓照明貓道環與中央天窗結構環
    lightGlow: [],  // 圓頂照明燈帶與中央自然採光天窗微光環
    concrete: [],   // 外圍 24 根半地下混凝土圓頂肋柱
    boardFrame: [], // 兩端大型映像裝置外框與貴賓／放送室窗框
    boardFace: [],  // 兩端大型映像裝置深藍顯示面
    vipGlass: [],   // E 側上層貴賓／放送室玻璃面
    vipGlow: []     // 貴賓／放送室暖白微光
  };

  // 中央圓形採光天窗環（r = 7.2m, y = 25.3m）與雙層同心圓照明貓道環（r = 18.5m@23.6m、r = 33.5m@21.3m）
  const rings = [
    { r: 7.2, y: 25.35, n: 16, w: 0.45, h: 0.35, glow: true, glowOp: "oculus" },
    { r: 18.5, y: 23.65, n: 24, w: 0.85, h: 0.42, glow: true, glowOp: "lamp" },
    { r: 33.5, y: 21.35, n: 32, w: 0.85, h: 0.42, glow: true, glowOp: "lamp" }
  ];
  for (const rg of rings) {
    const segLen = (Math.PI * 2 * rg.r) / rg.n + 0.12;
    for (let i = 0; i < rg.n; i++) {
      const a = ((i + 0.5) / rg.n) * Math.PI * 2;
      const x = rg.r * Math.cos(a), z = rg.r * Math.sin(a);
      const yaw = Math.atan2(-Math.cos(a), -Math.sin(a));
      pushBox(out.catwalk, x, rg.y, z, yaw, segLen, rg.h, rg.w);
      if (rg.glowOp === "oculus" || i % 2 === 0) {
        pushBox(out.lightGlow, x, rg.y - rg.h * 0.62, z, yaw, segLen * 0.68, 0.12, 0.36);
      }
    }
  }

  // 外圍 24 根半地下混凝土圓頂肋柱（r = 52.1m，嚴格在所有 2F／1F 座位 r <= 47.9m 外側）
  const ribs = 24;
  for (let i = 0; i < ribs; i++) {
    const a = (i / ribs) * Math.PI * 2;
    const x = 52.1 * Math.cos(a), z = 52.1 * Math.sin(a);
    const yaw = Math.atan2(-Math.cos(a), -Math.sin(a));
    pushBox(out.concrete, x, 13.5, z, yaw, 0.85, 11.4, 0.95);
  }

  // 兩端大型映像裝置（E 端 +z 與 N 端 -z，位於 z = ±50.4m, y = 12.6..16.4m，嚴格在 E／N 末排 45.7m 後方與 1F 站姿 7.55m 上方）
  for (const sgn of [-1, 1]) {
    const yaw = sgn > 0 ? Math.PI : 0;
    pushBox(out.boardFrame, 0, 14.5, sgn * 50.4, yaw, 12.8, 4.4, 0.65);
    pushBox(out.boardFace, 0, 14.5, sgn * 50.04, yaw, 12.0, 3.8, 0.10);
  }

  // E 側上層貴賓室／放送室玻璃廊道（z = +50.4m 兩翼，y = 9.0..11.4m）
  for (const bx of [-14.5, -10.0, 10.0, 14.5]) {
    pushBox(out.vipGlass, bx, 10.2, 50.3, Math.PI, 4.1, 2.0, 0.10);
    pushBox(out.boardFrame, bx, 9.15, 50.25, Math.PI, 4.4, 0.22, 0.36);
    pushBox(out.boardFrame, bx, 11.25, 50.25, Math.PI, 4.4, 0.22, 0.36);
    pushBox(out.vipGlow, bx, 10.65, 50.7, Math.PI, 3.0, 0.24, 0.08);
  }

  return out;
}

export function buildAsueDetails({ scene, ceilingGroup = null }) {
  const g = collectAsueDetails();
  const box = new BoxGeometry(1, 1, 1);
  const ceil = ceilingGroup || scene;
  const batches = [
    [ceil, box, new MeshStandardMaterial({ color: "#2b303a", roughness: 0.44, metalness: 0.58, envMapIntensity: 0.88 }), g.catwalk, LAYER_DETAIL],
    [ceil, box, new MeshBasicMaterial({ color: "#e6f2ff", transparent: true, opacity: 0.78 }), g.lightGlow, LAYER_DETAIL],
    [scene, box, new MeshStandardMaterial({ color: "#6a717e", roughness: 0.86, metalness: 0.02, envMapIntensity: 0.8 }), g.concrete, LAYER_DETAIL],
    [scene, box, new MeshStandardMaterial({ color: "#232833", roughness: 0.46, metalness: 0.52, envMapIntensity: 0.85 }), g.boardFrame, LAYER_DETAIL],
    [scene, box, new MeshBasicMaterial({ color: "#1c3352" }), g.boardFace, LAYER_DETAIL],
    [scene, box, new MeshStandardMaterial({ color: "#7aa6d4", roughness: 0.12, metalness: 0.15, transparent: true, opacity: 0.28, depthWrite: false, envMapIntensity: 1.1 }), g.vipGlass, LAYER_DETAIL],
    [scene, box, new MeshBasicMaterial({ color: "#f6d49b", transparent: true, opacity: 0.42 }), g.vipGlow, LAYER_DETAIL]
  ];
  for (const [parent, geo, mat, mats, layer] of batches) {
    const m = makeInstanced(geo, mat, mats, layer);
    if (m) parent.add(m);
  }
  return g;
}

// ── 3. Port Messe 名古屋 新第1展示館（Port Messe Nagoya Hall 1）──────────────
export function collectNagoyaDetails() {
  const out = {
    steel: [],      // 外牆重型鋼構桁架柱（每 17.5m）＋ 13m 可動間仕切壁軌道樑
    lightGlow: [],  // 5 條貫穿全館的 20m 天花現代感連續直線 LED 照明帶
    cedar: [],      // 西側コンコース 5 處大開口出入口之耐火木質門框意匠（W5.2×H2.6m）
    doorDark: [],   // 西側 5 處出入口門洞深色陰影
    doorGlow: [],   // 出入口上方誘導燈帶
    blackDrape: []  // 南端展示ホールD 後台隔離霧黑吸音布幕（z = -31.5m）
  };

  // 5 條貫穿展示館南北的連續直線 LED 照明帶（y = 19.82m，貼合 20m 桁架下緣）
  for (const lx of [-36, -18, 0, 18, 36]) {
    pushBox(out.lightGlow, lx, 19.82, 34, 0, 0.36, 0.12, 130.0);
  }

  // 東西外牆重型鋼構桁架柱（x = ±47.55m，薄度 0.45m 嚴格在所有ブリージア座位 maxX = 46.52m 外側）
  for (const sgn of [-1, 1]) {
    for (let z = -87.5; z <= 87.5; z += 17.5) {
      pushBox(out.steel, sgn * 47.58, 10.0, z, 0, 0.48, 20.0, 1.05);
    }
  }

  // 三處官方 13m 垂壁下緣之可動間仕切壁軌道樑（z = -35, 0, +35m，y = 13.0m）
  for (const dz of [-35, 0, 35]) {
    pushBox(out.steel, 0, 13.02, dz, 0, 95.4, 0.42, 0.55);
  }

  // 西側コンコース（+x = 47.5m）5 處官方大開口出入口（W 5.2m × H 2.6m，配名古屋港灣耐火木質門框與導引燈）
  const portalsZ = [-55, -17, 18, 55, 92];
  for (const pz of portalsZ) {
    const yaw = -Math.PI / 2;
    // 門洞本體（z = pz，位於最外排後方與牆面交界）
    pushBox(out.doorDark, 47.62, 1.35, pz, yaw, 5.2, 2.7, 0.24);
    // 耐火木質門眉與左右立框（呼應 2022 新館コンコース木質空間意匠）
    pushBox(out.cedar, 47.42, 3.05, pz, yaw, 6.4, 0.72, 0.36);
    pushBox(out.cedar, 47.42, 1.35, pz - 2.9, yaw, 0.56, 2.7, 0.36);
    pushBox(out.cedar, 47.42, 1.35, pz + 2.9, yaw, 0.56, 2.7, 0.36);
    // 入口柔和暖白導引燈帶
    pushBox(out.doorGlow, 47.38, 2.76, pz, yaw, 4.6, 0.12, 0.12);
  }

  // 南端展示ホールD 後台隔離霧黑吸音布幕（z = -31.5m，位於舞台原點 -28m 後方，高 13m 銜接垂壁下緣）
  const segs = 9, spanW = 92, segW = spanW / segs;
  for (let i = 0; i < segs; i++) {
    const dx = -spanW / 2 + (i + 0.5) * segW;
    pushBox(out.blackDrape, dx, 6.5, -31.5 + (i % 2 === 0 ? 0 : 0.18), 0, segW + 0.08, 13.0, 0.22);
  }

  return out;
}

export function buildNagoyaDetails({ scene, ceilingGroup = null }) {
  const g = collectNagoyaDetails();
  const box = new BoxGeometry(1, 1, 1);
  const ceil = ceilingGroup || scene;
  const batches = [
    [scene, box, new MeshStandardMaterial({ color: "#3a404c", roughness: 0.44, metalness: 0.62, envMapIntensity: 0.88 }), g.steel, LAYER_DETAIL],
    [ceil, box, new MeshBasicMaterial({ color: "#ebf4ff", transparent: true, opacity: 0.72 }), g.lightGlow, LAYER_DETAIL],
    [scene, box, new MeshStandardMaterial({ color: "#9c744c", roughness: 0.76, metalness: 0.0, envMapIntensity: 0.7 }), g.cedar, LAYER_DETAIL],
    [scene, box, new MeshBasicMaterial({ color: "#0b0d12" }), g.doorDark, LAYER_DETAIL],
    [scene, box, new MeshBasicMaterial({ color: "#f6d79c", transparent: true, opacity: 0.65 }), g.doorGlow, LAYER_DETAIL],
    [scene, box, new MeshStandardMaterial({ color: "#11141b", roughness: 0.94, metalness: 0.0, envMapIntensity: 0.4 }), g.blackDrape, null]
  ];
  for (const [parent, geo, mat, mats, layer] of batches) {
    const m = makeInstanced(geo, mat, mats, layer);
    if (m) parent.add(m);
  }
  return g;
}
