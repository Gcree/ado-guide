// 林口體育館（國立體育大學綜合體育館，宗邁建築師事務所 1986 設計）專屬建築細節模組：
//   1. 48 根標誌性 V 型 SRC 斜柱（外圍 24 組雙臂 V 型結構柱，1:1 對齊屋頂 24 等分三角鋼架）＋ 屋頂下緣預力混凝土（PC）拉力環樑
//   2. 外周 3F 上方環形玻璃帷幕窗帶（位於 V 型柱與 PC 環樑之間）
//   3. 2F（B 層）與 3F（A 層）黃／橙／藍三色看台前緣識別帶（依區塊實際前緣貼合於腳底下方，零視線遮擋）
//   4. 舞台後方巨幅霧黑吸音布幕（對齊 2025-05-11 Ado「Hibana」台北場實景：舞台端無看台、後方以黑幕收尾）
//   5. 場館中央懸吊環形喇叭陣列與高空檢修燈橋（y = 25.4–27.2m，嚴格高於所有座位視線）
// 座標系同 venues/ntsu-arena.js：原點地板中心、舞台端 -z、橙區 +x、黃區 -x、藍區 +z，全數以 InstancedMesh 批次繪製。
import {
  BoxGeometry, InstancedMesh, Matrix4,
  MeshBasicMaterial, MeshLambertMaterial, Object3D, Quaternion, Vector3
} from "three";

const LAYER_DETAIL = 4;
const noRay = () => {};
const UP = new Vector3(0, 1, 0);

const dummy = new Object3D();
function pushBox(list, x, y, z, yaw, sx, sy, sz, pitch = 0) {
  dummy.position.set(x, y, z);
  dummy.rotation.set(pitch, yaw, 0, "YXZ");
  dummy.scale.set(sx, sy, sz);
  dummy.updateMatrix();
  list.push(dummy.matrix.clone());
}

// 由兩端點建構斜向構件矩陣（V 型柱斜臂與懸吊鋼索）
const _vA = new Vector3(), _vB = new Vector3(), _dir = new Vector3(), _mid = new Vector3(), _q = new Quaternion(), _s = new Vector3();
function pushStrut(list, x0, y0, z0, x1, y1, z1, thickX, thickZ) {
  _vA.set(x0, y0, z0);
  _vB.set(x1, y1, z1);
  _dir.subVectors(_vB, _vA);
  const len = _dir.length();
  if (len < 1e-4) return;
  _dir.divideScalar(len);
  _mid.addVectors(_vA, _vB).multiplyScalar(0.5);
  _q.setFromUnitVectors(UP, _dir);
  _s.set(thickX, len, thickZ);
  list.push(new Matrix4().compose(_mid, _q, _s));
}

function outward(part) {
  const [dx, dz] = part.dir;
  const a = [dz, -dx];
  return a[0] * part.c[0] + a[1] * part.c[1] >= 0 ? a : [-dz, dx];
}

// 收集所有林口體育館專屬建築細節矩陣（供 3D 繪製與 arch.test.mjs 視線／碰撞驗證共用）
export function collectNtsuDetails(venue) {
  const out = {
    vCols: [],       // 48 根 V 型 SRC 斜柱（24 組雙臂）＋ 外周混凝土拉力環樑
    clerestory: [],  // 外周 3F 上方環形玻璃帷幕窗帶
    bandY: [],       // 黃區 2F／3F 分色識別飾帶
    bandO: [],       // 橙區 2F／3F 分色識別飾帶
    bandL: [],       // 藍區 2F／3F 分色識別飾帶
    blackDrape: [],  // 舞台後方巨幅霧黑吸音布幕（與垂直布摺條）
    rigDark: [],     // 中央懸吊環形檢修燈橋、鋼索與喇叭箱體
    rigGlow: []      // 中央懸吊環微亮檢修／指示燈點
  };

  // ── 1. 48 根 V 型 SRC 結構柱（24 組雙臂）＋ 屋頂下緣預力混凝土（PC）拉力環樑 ──
  // 外徑 132m（r = 66m），3F 最外排在 r <= 61.9m、y <= 19.25m；V 型柱與環樑緊貼 r = 64.5m 外牆內側，絕不碰觸任何座位
  const plan = venue.shell && venue.shell.plan;
  const R = (plan && plan.r) ? plan.r - 1.4 : 64.6;
  const pairs = 24; // 24 組 × 2 根斜臂 = 48 根 V 型 SRC 柱，與屋頂 24 等分三角鋼架對齊
  const ringSegLen = (Math.PI * 2 * R) / pairs + 0.18;
  for (let i = 0; i < pairs; i++) {
    const aMid = (i / pairs) * Math.PI * 2;
    const dHalf = (Math.PI / pairs) * 0.82; // V 字開口張角
    const xBase = R * Math.cos(aMid), zBase = R * Math.sin(aMid);
    const aL = aMid - dHalf, aR = aMid + dHalf;
    // 左右兩根 V 型斜臂：從二樓環廊高度（y = 11.2m）往左右斜撐至預力拉力環樑（y = 21.6m）
    pushStrut(out.vCols, xBase, 11.2, zBase, R * Math.cos(aL), 21.6, R * Math.sin(aL), 0.72, 0.85);
    pushStrut(out.vCols, xBase, 11.2, zBase, R * Math.cos(aR), 21.6, R * Math.sin(aR), 0.72, 0.85);
    // V 字底部短基座柱向下落地至外圍牆基（僅在無座位干擾的 r = 64.6m 外牆側）
    pushBox(out.vCols, xBase, 5.6, zBase, Math.atan2(-Math.cos(aMid), -Math.sin(aMid)), 1.05, 11.2, 0.95);

    // 預力混凝土（PC）拉力環樑（沿 r = 64.8m、y = 21.65m 封閉一圈）
    const aSeg = ((i + 0.5) / pairs) * Math.PI * 2;
    const rx = (R + 0.2) * Math.cos(aSeg), rz = (R + 0.2) * Math.sin(aSeg);
    const yaw = Math.atan2(-Math.cos(aSeg), -Math.sin(aSeg));
    pushBox(out.vCols, rx, 21.65, rz, yaw, ringSegLen, 1.05, 1.15);

    // ── 2. 外周 3F 上方環形玻璃帷幕窗帶（y = 18.8..21.0m，貼於 r = 65.3m）──
    const gx = (R + 0.7) * Math.cos(aSeg), gz = (R + 0.7) * Math.sin(aSeg);
    pushBox(out.clerestory, gx, 19.95, gz, yaw, ringSegLen - 0.2, 2.15, 0.14);
  }

  // ── 3. 2F（B 層）與 3F（A 層）黃／橙／藍三色看台前緣識別飾帶 ──
  for (const b of venue.blocks || []) {
    const part = b.parts && b.parts[0];
    if (!part || !part.bands || !part.bands.length) continue;
    const band = part.bands[0];
    const [nx, nz] = outward(part);
    const d = band.d0 || 0;
    const mx = part.c[0] + nx * d;
    const mz = part.c[1] + nz * d;
    const [lo, hi] = part.slots;
    const w = (hi - lo + 1) * (part.pitch || 0.52) + 0.25;
    const yaw = Math.atan2(-nx, -nz);
    const target = b.id.startsWith("Y") ? out.bandY : b.id.startsWith("O") ? out.bandO : out.bandL;
    // 飾帶緊貼於該層第 1 排腳底下方 0.28m 處（高 0.26m），凸出 0.12m 朝場內形成清晰的分色環帶，絕不遮擋任何視線
    const yStrip = band.y0 - 0.28;
    pushBox(target, mx - nx * 0.22, yStrip, mz - nz * 0.22, yaw, w, 0.26, 0.18);
  }

  // ── 4. 舞台後方巨幅霧黑吸音布幕（z = -38.8m，橫跨舞台兩側，嚴格在所有座位後方）──
  // 主黑幕幅寬 52m × 高 19.5m（頂端留空不碰屋頂，底部落地），以 7 段微折呈現垂墜質感
  const drapeSegs = 7;
  const drapeW = 52;
  const segW = drapeW / drapeSegs;
  for (let i = 0; i < drapeSegs; i++) {
    const dx = -drapeW / 2 + (i + 0.5) * segW;
    const zOff = (i % 2 === 0) ? 0 : 0.18;
    pushBox(out.blackDrape, dx, 9.75, -38.8 + zOff, 0, segW + 0.08, 19.5, 0.22);
  }

  // ── 5. 場館中央懸吊環形喇叭陣列與高空檢修燈橋（對齊現場照片：場館正中央上空吊掛喇叭組）──
  const rigY = 26.8;
  const rigR = 8.6;
  const rigSides = 8;
  const sideLen = 2 * rigR * Math.tan(Math.PI / rigSides) + 0.25;
  for (let i = 0; i < rigSides; i++) {
    const a = ((i + 0.5) / rigSides) * Math.PI * 2;
    const rx = rigR * Math.cos(a), rz = 2 + rigR * Math.sin(a);
    const yaw = Math.atan2(-Math.cos(a), -Math.sin(a));
    // 八角鋼構燈橋環樑
    pushBox(out.rigDark, rx, rigY, rz, yaw, sideLen, 0.55, 0.55);
    // 內懸吊掛喇叭箱體（朝外擴聲覆蓋 2F／3F 看台，下緣 y = 24.9m 遠高於全場最高視線）
    pushBox(out.rigDark, rx * 0.94, rigY - 1.25, 2 + (rz - 2) * 0.94, yaw, 1.45, 1.35, 0.95, 0.22);
    // 燈橋底部微亮檢修指示點
    pushBox(out.rigGlow, rx, rigY - 0.32, rz, yaw, 0.42, 0.08, 0.22);
    // 向上拉至半球屋頂的細懸吊鋼索
    const ca = (i / rigSides) * Math.PI * 2;
    const cx = rigR * Math.cos(ca), cz = 2 + rigR * Math.sin(ca);
    pushStrut(out.rigDark, cx, rigY + 0.25, cz, cx, 31.4, cz, 0.06, 0.06);
  }
  // 中心十字支撐桁架
  pushBox(out.rigDark, 0, rigY, 2, 0, rigR * 1.95, 0.38, 0.38);
  pushBox(out.rigDark, 0, rigY, 2, Math.PI / 2, rigR * 1.95, 0.38, 0.38);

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

export function buildNtsuDetails({ scene, venue }) {
  const g = collectNtsuDetails(venue);
  const box = new BoxGeometry(1, 1, 1);
  const batches = [
    [box, new MeshLambertMaterial({ color: "#787f8c" }), g.vCols, LAYER_DETAIL],
    [box, new MeshBasicMaterial({ color: "#7fa7cc", transparent: true, opacity: 0.22, depthWrite: false }), g.clerestory, LAYER_DETAIL],
    [box, new MeshLambertMaterial({ color: "#c9a227" }), g.bandY, null],
    [box, new MeshLambertMaterial({ color: "#c86a2b" }), g.bandO, null],
    [box, new MeshLambertMaterial({ color: "#2f5f9e" }), g.bandL, null],
    [box, new MeshLambertMaterial({ color: "#101319" }), g.blackDrape, null],
    [box, new MeshLambertMaterial({ color: "#1f242e" }), g.rigDark, LAYER_DETAIL],
    [box, new MeshBasicMaterial({ color: "#d8e6f8", transparent: true, opacity: 0.55 }), g.rigGlow, LAYER_DETAIL]
  ];
  for (const [geo, mat, mats, layer] of batches) {
    const m = makeInstanced(geo, mat, mats, layer);
    if (m) scene.add(m);
  }
  return g;
}
