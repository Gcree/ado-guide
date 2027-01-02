// 京瓷巨蛋大阪（京セラドーム大阪）專屬建築細節模組（對應 2023 改修後實景）：
//   1. 4.2m 標誌性深藍外野全壘打牆（外野フェンス，區別於東京巨蛋綠色牆面）＋頂部亮黃全壘打線＋中外野霧黑打者視覺牆（バックスクリーン）
//   2. 左右兩翼 20m 黃色全壘打標竿（ファウルポール，位於 100m 界外線與 R_FENCE 圓弧交點）＋ 界外側半透明黃色判球網翼
//   3. 6F・7F・8F 三層環形ビスタルーム（Vista Room 特別觀覽包廂）：白灰陽台飾帶、深色玻璃帷幕、垂直窗框與暖色室內微光（自動讓開本壘副螢幕與一三壘側螢幕）
//   4. 5F 上段看台（Y／B 區）與 3F 下段（V／M／W 區）連續弧形混凝土外緣飾帶
//   5. 1F 內野護網細柱與外圍 24 根環形結構柱（支撐スーパーリング圓頂）
// 座標系同 venues/kyocera-dome-osaka.js：原點同心圓圓心（本壘 [0, 43.75]、中外野 -z、一壘 +x），全數以 InstancedMesh 批次繪製。
import {
  BoxGeometry, DoubleSide, InstancedMesh,
  MeshBasicMaterial, MeshStandardMaterial, Object3D
} from "three";

const LAYER_DETAIL = 4;
const noRay = () => {};
const D = Math.PI / 180;
const R_FENCE = 77.3;
const HOME_Z = 43.75;

const dummy = new Object3D();
function pushBox(list, x, y, z, yaw, sx, sy, sz, pitch = 0) {
  dummy.position.set(x, y, z);
  dummy.rotation.set(pitch, yaw, 0, "YXZ");
  dummy.scale.set(sx, sy, sz);
  dummy.updateMatrix();
  list.push(dummy.matrix.clone());
}

// 計算 45° 界外線從本壘 [0, 43.75] 延伸與 R_FENCE=77.3 圓弧之精準交點
function foulPolePos() {
  const a = 2, b = -2 * HOME_Z, c = HOME_Z * HOME_Z - R_FENCE * R_FENCE;
  const t = (-b + Math.sqrt(b * b - 4 * a * c)) / (2 * a);
  const z = HOME_Z - t;
  const degFromCF = Math.atan2(t, -z) / D;
  return { x: t, z, degFromCF };
}

// 收集所有京瓷巨蛋專屬建築細節矩陣（供 3D 繪製與 arch.test.mjs 視線／碰撞驗證共用）
export function collectKyoceraDetails(venue) {
  const out = {
    bluePad: [],       // 外野 4.2m 標誌性深藍緩衝牆（京瓷巨蛋專屬藍色調）
    yellow: [],        // 黃色全壘打頂線＋左右 20m 全壘打標竿主桿
    poleWing: [],      // 標竿界外側半透明黃色判球網翼
    backscreen: [],    // 中外野霧黑打者視覺牆（位於下段 18 排前緣與計分板下方）
    fascia: [],        // 3F／5F 看台前緣與 6F–8F ビスタルーム白灰弧形飾帶
    suiteFrame: [],    // 6F–8F ビスタルーム上下樑與隔間窗框立柱
    suiteGlass: [],    // 6F–8F ビスタルーム深色玻璃帷幕面
    suiteGlow: [],     // 6F–8F ビスタルーム暖白飯店式室內燈光帶
    concrete: [],      // 外圍 24 根結構柱
    netPosts: []       // 內野一三壘護網細柱
  };

  const pole = foulPolePos();

  // ── 1. 外野 4.2m 標誌性深藍全壘打牆＋亮黃全壘打線（沿 R_FENCE - 0.15m 圓弧，兩翼收在標竿內側避開邊角視線）──
  const rWall = R_FENCE - 0.15;
  const wallSegs = 48;
  const maxDeg = pole.degFromCF - 2.2; // 左右各離標竿內縮 2.2°（約 2.9m），避免極端邊角座位斜視遮擋
  const spanRad = (maxDeg * 2) * D;
  const segLen = (spanRad * rWall) / wallSegs + 0.14;
  for (let i = 0; i < wallSegs; i++) {
    const deg = -maxDeg + ((i + 0.5) / wallSegs) * (maxDeg * 2);
    const rad = deg * D;
    // deg = 0 在中外野 (0, -rWall)，正值往一壘 (+x)
    const x = rWall * Math.sin(rad);
    const z = -rWall * Math.cos(rad);
    const nx = -Math.sin(rad), nz = Math.cos(rad); // 朝圓心
    const yaw = Math.atan2(nx, nz);
    const isCenter = Math.abs(deg) < 9.5;
    if (isCenter) {
      // 中外野バックスクリーン：霧黑吸光面（高 6.6m，低於下段 18 排腳底 7.25m）
      pushBox(out.backscreen, x - nx * 0.25, 3.3, z - nz * 0.25, yaw, segLen, 6.6, 0.45);
      pushBox(out.yellow, x, 4.02, z, yaw, segLen, 0.15, 0.15);
    } else {
      // 京瓷巨蛋標誌性深藍外野牆（4.0m 緩衝墊＋頂部亮黃全壘打線，總高 ~4.15m，嚴格低於 18 排 7.25m）
      pushBox(out.bluePad, x, 1.98, z, yaw, segLen, 3.96, 0.36);
      pushBox(out.yellow, x, 4.03, z, yaw, segLen, 0.15, 0.15);
    }
  }

  // ── 2. 左右兩翼 20m 黃色全壘打標竿（ファウルポール）＋ 界外判球網翼 ──
  for (const sgn of [-1, 1]) {
    const px = sgn * pole.x;
    const pz = pole.z;
    pushBox(out.yellow, px, 10.0, pz, 0, 0.34, 20.0, 0.34);
    const wingYaw = sgn > 0 ? Math.PI * 0.25 : -Math.PI * 0.25;
    pushBox(out.poleWing, px - sgn * 0.42, 12.0, pz + 0.42, wingYaw, 1.05, 15.6, 0.06);
  }

  // ── 3. 6F・7F・8F 三層環形ビスタルーム（Vista Room VIP 玻璃包廂）──
  // 座標系對齊 boards.js：a = 0 為本壘 (+z)，正值往一壘 (+x)，圓心同 plan.center = [0, -1]
  // 位於上段看台 U2 末排（r = 92.41m, y = 23.45m）後方與上方、屋頂邊緣（r = 96m, y = 32m）下方
  const plan = venue.shell && venue.shell.plan;
  const cx = plan && plan.center ? plan.center[0] : 0;
  const cz = plan && plan.center ? plan.center[1] : -1;
  const rVista = 94.1;
  const tiers = [
    { yBase: 24.45, h: 2.35 }, // 6F ビスタルーム
    { yBase: 27.05, h: 2.35 }, // 7F ビスタルーム
    { yBase: 29.65, h: 2.15 }  // 8F ビスタルーム（緊貼屋頂緣下）
  ];
  const vistaBays = 44; // -112° .. +112° 涵蓋一壘、本壘後方到三壘側
  const vSpan = 224;
  const bayDeg = vSpan / vistaBays;
  const bayW = (bayDeg * D) * rVista + 0.12;
  for (let i = 0; i < vistaBays; i++) {
    const aDeg = -112 + (i + 0.5) * bayDeg;
    const absA = Math.abs(aDeg);
    // 避開本壘後方副計分板（a = 0°, ±6.5°）與一三壘側大型側螢幕（a = ±62°, ±8.5°）
    if (absA < 6.8 || Math.abs(absA - 62) < 8.5) continue;
    const aRad = aDeg * D;
    const sx = cx + rVista * Math.sin(aRad);
    const sz = cz + rVista * Math.cos(aRad);
    const nx = -Math.sin(aRad), nz = -Math.cos(aRad); // 朝圓心
    const yaw = Math.atan2(nx, nz);
    for (const t of tiers) {
      // 陽台底緣白灰混凝土飾帶
      pushBox(out.fascia, sx, t.yBase, sz, yaw, bayW, 0.34, 0.52);
      // 包廂深色玻璃帷幕面（略退 0.16m）
      pushBox(out.suiteGlass, sx - nx * 0.16, t.yBase + t.h * 0.52, sz - nz * 0.16, yaw, bayW - 0.14, t.h - 0.38, 0.10);
      // 暖白飯店式室內微光燈帶（退 0.48m，開演時形成三層環狀包廂質感）
      pushBox(out.suiteGlow, sx - nx * 0.48, t.yBase + t.h * 0.74, sz - nz * 0.48, yaw, bayW * 0.68, 0.28, 0.08);
      // 垂直隔間立柱
      pushBox(out.suiteFrame, sx + Math.cos(aRad) * (bayW * 0.48) - nx * 0.10, t.yBase + t.h * 0.52, sz - Math.sin(aRad) * (bayW * 0.48) - nz * 0.10, yaw, 0.18, t.h, 0.26);
    }
    // 8F 頂部收邊樑
    pushBox(out.suiteFrame, sx, 31.88, sz, yaw, bayW, 0.26, 0.55);
  }

  // ── 4. 5F 上段看台（r = 77.7m, y = 14.12m）與 3F 下段看台（r = 63.8m, y = 3.12m）連續白灰弧形外緣飾帶 ──
  const ringSegs = 64;
  const uLen = (Math.PI * 2 * 77.7) / ringSegs + 0.12;
  for (let i = 0; i < ringSegs; i++) {
    const a = ((i + 0.5) / ringSegs) * Math.PI * 2;
    const x = 77.7 * Math.sin(a), z = -77.7 * Math.cos(a);
    const yaw = Math.atan2(-Math.sin(a), Math.cos(a));
    // 5F 上段前緣飾帶（底緣 13.76m > 下段 33 排站姿眼高 13.30m，絕不遮擋任何視線）
    pushBox(out.fascia, x, 14.12, z, yaw, uLen, 0.72, 0.36);
  }
  // 3F 下段 1 排前緣飾帶（僅內野 72°..288.6° 區段，y = 3.12m 位於下段 1 排 3.5m 下方、前排 P 列 2.35m 上方）
  const lSegs = 36;
  const lStart = 72.5 * D, lEnd = 287.5 * D;
  const lLen = ((lEnd - lStart) * 63.85) / lSegs + 0.12;
  for (let i = 0; i < lSegs; i++) {
    const a = lStart + ((i + 0.5) / lSegs) * (lEnd - lStart);
    const x = 63.85 * Math.sin(a), z = -63.85 * Math.cos(a);
    const yaw = Math.atan2(-Math.sin(a), Math.cos(a));
    pushBox(out.fascia, x, 3.12, z, yaw, lLen, 0.52, 0.34);
  }

  // ── 5. 內野一三壘護網細柱（極細 7cm 柱身，貼近前排外緣，不影響視線）──
  for (const [deg0, deg1] of [[84, 162], [198, 276]]) {
    for (let deg = deg0; deg <= deg1; deg += 13) {
      const a = deg * D;
      const x = 51.4 * Math.sin(a), z = -51.4 * Math.cos(a);
      pushBox(out.netPosts, x, 2.75, z, 0, 0.07, 5.5, 0.07);
    }
  }

  // ── 6. 巨蛋外圍 24 根結構柱（支撐スーパーリング圓頂外環樑，r = 95.1m 緊貼外牆內側）──
  if (plan && plan.r) {
    const rCol = plan.r - 0.9;
    const colN = 24;
    for (let i = 0; i < colN; i++) {
      const a = (i / colN) * Math.PI * 2;
      const x = cx + rCol * Math.cos(a);
      const z = cz + rCol * Math.sin(a);
      const yaw = Math.atan2(-Math.cos(a), -Math.sin(a));
      pushBox(out.concrete, x, 20.5, z, yaw, 0.90, 23.0, 0.90);
    }
  }

  return out;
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

export function buildKyoceraDetails({ scene, venue }) {
  const g = collectKyoceraDetails(venue);
  const box = new BoxGeometry(1, 1, 1);
  const batches = [
    [box, new MeshStandardMaterial({ color: "#193668", roughness: 0.78, metalness: 0.02, envMapIntensity: 0.6 }), g.bluePad, null],
    [box, new MeshStandardMaterial({ color: "#141924", roughness: 0.90, metalness: 0.04, envMapIntensity: 0.5 }), g.backscreen, null],
    [box, new MeshBasicMaterial({ color: "#f6cf33" }), g.yellow, null],
    [box, new MeshBasicMaterial({ color: "#f6cf33", transparent: true, opacity: 0.34, side: DoubleSide, depthWrite: false }), g.poleWing, LAYER_DETAIL],
    [box, new MeshStandardMaterial({ color: "#8e95a3", roughness: 0.84, metalness: 0.04, envMapIntensity: 0.8 }), g.fascia, null],
    [box, new MeshStandardMaterial({ color: "#3d4350", roughness: 0.48, metalness: 0.48, envMapIntensity: 0.85 }), g.suiteFrame, LAYER_DETAIL],
    [box, new MeshStandardMaterial({ color: "#7aa8d6", roughness: 0.12, metalness: 0.15, transparent: true, opacity: 0.28, depthWrite: false, envMapIntensity: 1.1 }), g.suiteGlass, LAYER_DETAIL],
    [box, new MeshBasicMaterial({ color: "#f7d49c", transparent: true, opacity: 0.44 }), g.suiteGlow, LAYER_DETAIL],
    [box, new MeshStandardMaterial({ color: "#525866", roughness: 0.86, metalness: 0.02, envMapIntensity: 0.8 }), g.concrete, LAYER_DETAIL],
    [box, new MeshStandardMaterial({ color: "#222730", roughness: 0.46, metalness: 0.55, envMapIntensity: 0.85 }), g.netPosts, LAYER_DETAIL]
  ];
  for (const [geo, mat, mats, layer] of batches) {
    const m = makeInstanced(geo, mat, mats, layer);
    if (m) scene.add(m);
  }
  return g;
}
