// 日產體育場（橫濱國際綜合競技場）專屬建築細節模組（對應現行官方設施規格與 2026「Ao」實景）：
//   1. 南北兩座大型 LED 映像裝置（官方尺寸各 22.53m × 8.96m＝201.8㎡）：設於北側（N）與南側（S）2F 上緣、屋頂棚架下方，附鋼構支撐架與深藍顯示面
//   2. 屋根下全周 580 灯級 LED 照明帶（日產體育場標誌性的「無角塔、全周環形棚下投光燈」設計）：沿 360° 橢圓棚頂內緣環布燈具箱與亮白發光條
//   3. 西側メインスタンド VIP 貴賓室＋記者席（144 席）玻璃包廂廊道與可動防雨庇（位於 W14 後方、W23 2F 懸挑下方）
//   4. 2F 懸挑前緣全圈白灰混凝土飾帶＋東西直道深藍環帶裝飾條＋1F 400m 跑道外緣低矮混凝土擋牆
// 座標系同 venues/nissan-stadium.js：原點跑道中央、南側舞台端 -z、東側 -x、北側 +z、西側主看台 +x，全數以 InstancedMesh 批次繪製。
import {
  BoxGeometry, InstancedMesh,
  MeshBasicMaterial, MeshLambertMaterial, Object3D
} from "three";

const LAYER_DETAIL = 4;
const noRay = () => {};
const ST = 84.39 / 2; // 400m 標準跑道半直道 42.195m

const dummy = new Object3D();
function pushBox(list, x, y, z, yaw, sx, sy, sz, pitch = 0) {
  dummy.position.set(x, y, z);
  dummy.rotation.set(pitch, yaw, 0, "YXZ");
  dummy.scale.set(sx, sy, sz);
  dummy.updateMatrix();
  list.push(dummy.matrix.clone());
}

// 沿橢圓跑道周線均勻取樣（兩側直道 ±ST + 南北半圓半徑 r）
function sampleOval(r, straightSegs, curveSegs) {
  const pts = [];
  // 東直道 (-r, -ST..+ST)
  for (let i = 0; i < straightSegs; i++) {
    const z = -ST + ((i + 0.5) / straightSegs) * (2 * ST);
    pts.push({ x: -r, z, nx: 1, nz: 0, len: (2 * ST) / straightSegs, straight: "E" });
  }
  // 北半圓 (+ST)
  for (let i = 0; i < curveSegs; i++) {
    const a = Math.PI - ((i + 0.5) / curveSegs) * Math.PI; // PI (西? no: cos(PI)=-1 東) -> 0 (西 +r)
    pts.push({
      x: r * Math.cos(a), z: ST + r * Math.sin(a),
      nx: -Math.cos(a), nz: -Math.sin(a),
      len: (Math.PI * r) / curveSegs, straight: null
    });
  }
  // 西直道 (+r, +ST..-ST)
  for (let i = 0; i < straightSegs; i++) {
    const z = ST - ((i + 0.5) / straightSegs) * (2 * ST);
    pts.push({ x: r, z, nx: -1, nz: 0, len: (2 * ST) / straightSegs, straight: "W" });
  }
  // 南半圓 (-ST)
  for (let i = 0; i < curveSegs; i++) {
    const a = -((i + 0.5) / curveSegs) * Math.PI; // 0 (+r) -> -PI (-r)
    pts.push({
      x: r * Math.cos(a), z: -ST + r * Math.sin(a),
      nx: -Math.cos(a), nz: -Math.sin(a),
      len: (Math.PI * r) / curveSegs, straight: null
    });
  }
  return pts;
}

// 收集所有日產體育場專屬建築細節矩陣（供 3D 繪製與 arch.test.mjs 視線／碰撞驗證共用）
export function collectNissanDetails(venue) {
  const out = {
    boardFrame: [],   // 南北 22.53×8.96m 大型映像裝置外框與支撐鋼架
    boardFace: [],    // 南北大型映像裝置深藍 LED 螢幕面
    lightHousing: [], // 棚頂內緣 360° LED 投光燈組外殼
    lightGlow: [],    // 棚頂內緣 360° 亮白 LED 照明燈帶（580 灯規模）
    vipFrame: [],     // 西側メインスタンド VIP 貴賓室／記者席窗框與可動防雨庇
    vipGlass: [],     // 西側 VIP／記者席深色玻璃帷幕
    vipGlow: [],      // 西側 VIP／記者席暖白室內燈帶
    fascia: [],       // 2F 前緣全圈白灰飾帶與 1F 跑道外緣擋牆
    ribbon: []        // 東西看台 2F 前緣深藍環帶飾條
  };

  // ── 1. 南北兩座官方大型映像裝置（各 22.53m × 8.96m＝201.8㎡）──
  // 2F 末排在 y = 26.58m、z = ±137.2m；螢幕置於 z = ±139.2m、y = 29.6..38.56m（高於 2F 站姿眼高 28.13m、低於棚頂 42.0m）
  for (const sgn of [-1, 1]) {
    const bz = sgn * 139.2;
    const yaw = sgn > 0 ? Math.PI : 0; // 面向場內
    const w = 22.53, h = 8.96, yc = 29.6 + h / 2;
    // 外框箱體
    pushBox(out.boardFrame, 0, yc, bz, yaw, w + 1.2, h + 1.2, 0.9);
    // 內側 LED 顯示面
    pushBox(out.boardFace, 0, yc, bz - sgn * 0.48, yaw, w, h, 0.12);
    // 左右兩組鋼構支撐立柱（向下落至 2F 後方結構樑 y = 26.5m，嚴格在座位後方 z = ±139.5m）
    for (const px of [-8.2, 8.2]) {
      pushBox(out.boardFrame, px, 28.0, bz + sgn * 0.35, yaw, 0.9, 3.6, 0.9);
      pushBox(out.boardFrame, px, 40.3, bz + sgn * 0.35, yaw, 0.65, 3.4, 0.65);
    }
  }

  // ── 2. 屋根下全周 LED 照明帶（580 灯規模，無照明鐵塔、沿 360° 棚頂內緣環布）──
  // 棚頂內緣約在 R_canopy_in = 70.5m、y = 41.35m（嚴格位於棚頂下緣 42.0m 下方，遠高於所有視線）
  const lightRing = sampleOval(70.5, 12, 16); // 共 56 組燈組繞全場 360°
  for (const p of lightRing) {
    const yaw = Math.atan2(p.nx, p.nz);
    // 傾斜朝場內投光之黑色燈具外殼
    pushBox(out.lightHousing, p.x, 41.45, p.z, yaw, Math.min(4.6, p.len * 0.68), 0.55, 0.85, 0.42);
    // 高亮白光 LED 發光面（面向場內下方）
    pushBox(out.lightGlow, p.x + p.nx * 0.38, 41.22, p.z + p.nz * 0.38, yaw, Math.min(4.2, p.len * 0.62), 0.28, 0.14, 0.42);
  }

  // ── 3. 西側メインスタンド VIP 貴賓室・記者席（144 席）＋ 可動防雨庇 ──
  // 位於西側（+x）1F 末排 W14（x = 79.7m, y = 8.61m）後方與 2F 前緣（y = 12.2m）之間，長 76m（z = -38..+38m）
  const vipBays = 16;
  const vipSpan = 76;
  const bayLen = vipSpan / vipBays;
  for (let i = 0; i < vipBays; i++) {
    const vz = -vipSpan / 2 + (i + 0.5) * bayLen;
    const yaw = -Math.PI / 2; // 面向場內 (-x)
    // 深色玻璃帷幕面（x = 80.6m，嚴格在 W14 末排 x = 79.7m 後方）
    pushBox(out.vipGlass, 80.6, 10.25, vz, yaw, bayLen - 0.12, 2.35, 0.12);
    // 上下水平窗框樑
    pushBox(out.vipFrame, 80.5, 9.0, vz, yaw, bayLen + 0.08, 0.24, 0.45);
    pushBox(out.vipFrame, 80.5, 11.52, vz, yaw, bayLen + 0.08, 0.26, 0.45);
    // 垂直金屬隔間立柱
    pushBox(out.vipFrame, 80.45, 10.25, -vipSpan / 2 + i * bayLen, yaw, 0.18, 2.6, 0.32);
    // 暖白貴賓室／記者席室內燈帶（x = 81.05m）
    pushBox(out.vipGlow, 81.05, 10.95, vz, yaw, bayLen * 0.72, 0.28, 0.08);
    // 標誌性可動防雨庇（可動庇，於 y = 11.72m 略微前伸覆蓋 VIP／記者席前緣，嚴格高於 W14 站姿眼高 10.16m）
    pushBox(out.vipFrame, 79.1, 11.74, vz, yaw, bayLen + 0.1, 0.18, 2.4);
  }

  // ── 4. 2F 懸挑前緣全圈白灰飾帶＋東西直道深藍環帶＋1F 跑道外緣擋牆 ──
  const f2Ring = sampleOval(69.1, 14, 18); // 2F 前緣在 R = 52 + 17.5 = 69.5m、y0 = 12.2m
  for (const p of f2Ring) {
    const yaw = Math.atan2(p.nx, p.nz);
    // 2F 前緣白灰厚飾帶（y = 11.68m、底緣 11.30m > 1F 末排站姿眼高 10.16m，零視線遮擋）
    pushBox(out.fascia, p.x, 11.68, p.z, yaw, p.len + 0.16, 0.76, 0.38);
    // 東西直道 2F 飾帶上緣嵌入橫濱藍環帶飾條
    if (p.straight) {
      pushBox(out.ribbon, p.x + p.nx * 0.22, 11.72, p.z + p.nz * 0.22, yaw, p.len + 0.1, 0.42, 0.08);
    }
  }

  // 1F 跑道外緣混凝土擋牆（R = 51.6m、高 1.08m，緊貼 1F 第 1 排腳底 1.2m 下方，界定 400m 跑道邊界）
  const f1Ring = sampleOval(51.6, 12, 16);
  for (const p of f1Ring) {
    const yaw = Math.atan2(p.nx, p.nz);
    pushBox(out.fascia, p.x, 0.54, p.z, yaw, p.len + 0.14, 1.08, 0.32);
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

export function buildNissanDetails({ scene, venue }) {
  const g = collectNissanDetails(venue);
  const box = new BoxGeometry(1, 1, 1);
  const batches = [
    [box, new MeshLambertMaterial({ color: "#202530" }), g.boardFrame, LAYER_DETAIL],
    [box, new MeshBasicMaterial({ color: "#1c3352" }), g.boardFace, LAYER_DETAIL],
    [box, new MeshLambertMaterial({ color: "#242933" }), g.lightHousing, LAYER_DETAIL],
    [box, new MeshBasicMaterial({ color: "#e8f3ff", transparent: true, opacity: 0.85 }), g.lightGlow, LAYER_DETAIL],
    [box, new MeshLambertMaterial({ color: "#434956" }), g.vipFrame, LAYER_DETAIL],
    [box, new MeshBasicMaterial({ color: "#7aa6d4", transparent: true, opacity: 0.25, depthWrite: false }), g.vipGlass, LAYER_DETAIL],
    [box, new MeshBasicMaterial({ color: "#f6d49b", transparent: true, opacity: 0.42 }), g.vipGlow, LAYER_DETAIL],
    [box, new MeshLambertMaterial({ color: "#8a919e" }), g.fascia, null],
    [box, new MeshBasicMaterial({ color: "#1c4a8a" }), g.ribbon, null]
  ];
  for (const [geo, mat, mats, layer] of batches) {
    const m = makeInstanced(geo, mat, mats, layer);
    if (m) scene.add(m);
  }
  return g;
}
