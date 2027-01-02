// 「Adoの歌ってみたツアー2027」三座巡演場館專屬建築細節模組：
//   1. 有明競技場（ariake-arena）：全周型 LED リボンビジョン（2F／3F／4F 前緣）、3F 側邊 VIP 玻璃包廂、外周國產杉木垂直格柵、黑化天花貓道與高出力 LED 吊掛照明
//   2. Asue 競技場大阪（asue-arena-osaka）：半地下混凝土圓頂中央採光環＋雙層同心圓懸吊照明貓道環、外圍 24 根混凝土殼體肋柱、兩端大型映像裝置與 E 側上層貴賓／放送室玻璃廊道
//   3. Port Messe 名古屋 新第1展示館（port-messe-nagoya）：5 條貫穿全館的現代感連續直線天花 LED 照明帶、西側コンコース 5 處耐火木質大開口出入口（W5.2×H2.6m）、外牆重型鋼構桁架柱、13m 垂壁軌道與南端展示ホールD 後台黑幕
// 全數以 InstancedMesh 批次繪製並關閉 raycast，確保 0 座位碰撞與 0 視線遮擋。
import {
  BoxGeometry, InstancedMesh,
  MeshBasicMaterial, MeshStandardMaterial, Object3D
} from "three";
import { applyWorldConcrete } from "./fx/triplanar.js";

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
    cedar: [],      // 上層八角切角外周國產杉木垂直吸音格柵（掛在 ceilingGroup，呼應杉木百葉天花與久米設計實景，俯瞰時不擋鏡頭）
    concrete: [],   // 2F 四角 45° 連續護牆／樓板、4F 四角斜角平台與東北／西南機房調整室混凝土量體
    cornerWall: [], // 下層四角建築收邊深灰吸音牆（消除四角落空洞峽谷）
    upperWall: [],  // 上層八角切角外牆封板與收邊橫樑（掛在 ceilingGroup，座位視角密合包覆、俯瞰時隨屋頂一起掀開）
    vipFrame: [],   // 3F 兩側 VIP 玻璃包廂與調整室窗框、2F／4F 轉角護欄頂桿
    vipGlass: [],   // 3F VIP 包廂與四角調整室深色玻璃面、2F／4F 轉角玻璃護欄
    vipGlow: [],    // 3F VIP 包廂與調整室暖白室內微光
    lightGlow: []   // 黑化貓道下方高出力 LED 吊掛照明發光條（掛在 ceilingGroup）
  };

  const ariakeRoofY = (rx, rz) => 23 + 0.00098 * (rx * rx + rz * rz);
  const SQ2 = Math.SQRT1_2;

  // ── 1A. 四邊直線段：全周型リボンビジョン與 3F VIP 玻璃包廂 ──
  //   2F B／D 長邊（x = ±27.35m, z = ±34.7m）、3F G 端（z = +38.38m）、4F F／H 長邊（x = ±41.25m, z = ±38.4m）
  for (const sgn of [-1, 1]) {
    const yawX = sgn > 0 ? -Math.PI / 2 : Math.PI / 2;
    // 2F 兩長邊（貼齊 69.4m 直段看台，兩端無縫接入 45° 轉角）
    pushBox(out.bezel, sgn * 27.38, 5.05, 0, yawX, 69.6, 0.56, 0.16);
    pushBox(out.ribbon, sgn * 27.28, 5.05, 0, yawX, 69.2, 0.34, 0.06);
    // 4F 兩長邊（底緣 14.68m > 2F D 末排站姿眼高 12.46m；長 76.6m 對齊 z = ±38.4m 轉折角）
    pushBox(out.bezel, sgn * 41.28, 14.96, 0, yawX, 76.6, 0.56, 0.16);
    pushBox(out.ribbon, sgn * 41.18, 14.96, 0, yawX, 76.2, 0.34, 0.06);
    // 3F 正對舞台短邊（G 區前緣 z = +38.38m）
    if (sgn > 0) {
      pushBox(out.bezel, 0, 10.58, 38.38, Math.PI, 61.0, 0.56, 0.16);
      pushBox(out.ribbon, 0, 10.58, 38.28, Math.PI, 60.6, 0.34, 0.06);
    }

    // 3F 兩側 VIP 玻璃包廂（x = ±40.85m，位於 2F 末排 40.35m 後方、4F 15.4m 下方，y = 12.6..14.65m）
    const bays = 10, span = 58, bayW = span / bays;
    for (let i = 0; i < bays; i++) {
      const vz = -span / 2 + (i + 0.5) * bayW;
      pushBox(out.vipGlass, sgn * 40.95, 13.65, vz, yawX, bayW - 0.14, 1.85, 0.10);
      pushBox(out.vipFrame, sgn * 40.85, 12.68, vz, yawX, bayW + 0.06, 0.20, 0.38);
      pushBox(out.vipFrame, sgn * 40.85, 14.62, vz, yawX, bayW + 0.06, 0.20, 0.38);
      pushBox(out.vipFrame, sgn * 40.82, 13.65, -span / 2 + i * bayW, yawX, 0.16, 2.0, 0.28);
      pushBox(out.vipGlow, sgn * 41.35, 14.15, vz, yawX, bayW * 0.68, 0.24, 0.08);
    }
  }

  // ── 1B. 四個轉角建築銜接（對照官方 riyoannai.pdf p.8/11/12 與久米設計竣工照）──
  //   (sx, sz) = (-1,-1) NW 大角 F 1–30；(+1,+1) SE 大角 H 1–30
  //              (+1,-1) NE 小角 H 183–191＋調整室；(-1,+1) SW 小角 F 183–191＋調整室
  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const yawIn = Math.atan2(-sx, -sz); // 面向場館中心的 45° 朝向
      const ox = sx * SQ2, oz = sz * SQ2; // 往外角（遠離中心）的單位向量
      const isSmallCorner = sx * sz < 0;  // NE (+1,-1) 與 SW (-1,+1)

      // (1) 2F 45° 切角連續看台邊樑、玻璃護欄與轉角基座（連接 B/D z=±34.7 與 A/C x=±22.5）
      const c2x = sx * 25.3, c2z = sz * 36.5;
      pushBox(out.concrete, c2x + ox * 0.4, 5.20, c2z + oz * 0.4, yawIn, 7.6, 0.72, 1.4);
      pushBox(out.cornerWall, c2x + ox * 1.4, 2.45, c2z + oz * 1.4, yawIn, 7.4, 4.9, 1.2);
      pushBox(out.bezel, c2x - ox * 0.32, 5.05, c2z - oz * 0.32, yawIn, 7.4, 0.54, 0.14);
      pushBox(out.ribbon, c2x - ox * 0.39, 5.05, c2z - oz * 0.39, yawIn, 7.1, 0.32, 0.06);
      pushBox(out.vipGlass, c2x - ox * 0.20, 6.02, c2z - oz * 0.20, yawIn, 7.3, 0.96, 0.08);
      pushBox(out.vipFrame, c2x - ox * 0.20, 6.52, c2z - oz * 0.20, yawIn, 7.4, 0.08, 0.12);
      // 2F 轉角後方走道封牆（嚴格在 |x|∈[29,40], |z|∈[36,44], y∈[0,10.5]：低於 3F 且在 2F B/D 外側）
      pushBox(out.cornerWall, sx * 35.0, 5.25, sz * 40.5, yawIn, 11.5, 10.5, 2.2);

      // (2) 4F 四角 45° 連續下層前緣平台（|x|+|z| = 80.5m，連接 F/H 主段 z=±38.4 與 E/G 側緣外側 |x|>=33.1m，零碰觸 E/G 7–8 排座位腳部）
      //     高度嚴格壓在 y <= 16.45m（遠低於 4F 上層看台第 7/9 排往籠子視線 y >= 18.8m）
      const t4x = sx * 37.9, t4z = sz * 42.6;
      pushBox(out.concrete, t4x + ox * 2.0, 15.18, t4z + oz * 2.0, yawIn, 12.6, 0.64, 4.4);
      pushBox(out.bezel, t4x - ox * 0.30, 14.96, t4z - oz * 0.30, yawIn, 12.6, 0.56, 0.16);
      pushBox(out.ribbon, t4x - ox * 0.38, 14.96, t4z - oz * 0.38, yawIn, 12.2, 0.34, 0.06);
      pushBox(out.vipGlass, t4x - ox * 0.16, 15.96, t4z - oz * 0.16, yawIn, 12.4, 0.94, 0.08);
      pushBox(out.vipFrame, t4x - ox * 0.16, 16.45, t4z - oz * 0.16, yawIn, 12.5, 0.08, 0.12);
      // 下層平台後方封底支撐牆（y = 10.5..15.0m，避免從下往上看平台懸空透黑）
      pushBox(out.cornerWall, t4x + ox * 3.8, 12.75, t4z + oz * 3.8, yawIn, 11.4, 4.5, 1.4);

      if (isSmallCorner) {
        // (3A) 東北角（H 183–191 旁）與西南角（F 183–191 旁）：
        //      45° 上層機房／音響調整室建築量體，退縮於 4F 斜角走道後方（|x|+|z|=90.2m，完全對齊 riyoannai.pdf p.12 並零遮擋 183–191 視線）
        //      一路沿斜角直連 E／G 外擴側緣，並補齊 183–191 號前緣下方退縮階梯支撐牆
        const rx = sx * 40.2, rz = sz * 50.0; // 量體前緣中點 (|x|+|z| = 90.2m)
        pushBox(out.concrete, rx + ox * 2.8, 19.15, rz + oz * 2.8, yawIn, 10.6, 7.6, 5.6);
        // 建築水平飾帶（對齊 4F 上段護牆 y=19.8m 與頂緣收邊帶 y=22.9m）
        pushBox(out.vipFrame, rx - ox * 0.08, 19.80, rz - oz * 0.08, yawIn, 10.8, 0.28, 0.34);
        pushBox(out.vipFrame, rx - ox * 0.08, 22.85, rz - oz * 0.08, yawIn, 10.8, 0.34, 0.38);
        // 調整室／轉播室深色長條觀景窗與低調微光（呼應 3F VIP 包廂語彙）
        pushBox(out.vipGlass, rx - ox * 0.06, 21.15, rz - oz * 0.06, yawIn, 7.6, 1.45, 0.12);
        pushBox(out.vipFrame, rx - ox * 0.12, 20.38, rz - oz * 0.12, yawIn, 7.8, 0.16, 0.22);
        pushBox(out.vipFrame, rx - ox * 0.12, 21.92, rz - oz * 0.12, yawIn, 7.8, 0.16, 0.22);
        pushBox(out.vipGlow, rx + ox * 0.35, 21.45, rz + oz * 0.35, yawIn, 6.0, 0.24, 0.08);
        // 183–191 小斜段座位前緣下方實心階梯支撐牆（y = 15.4..19.9m，承接第 9 排地板至 4F 平台）
        const ux = sx * 46.8, uz = sz * 41.8;
        pushBox(out.concrete, ux + ox * 1.4, 17.65, uz + oz * 1.4, yawIn, 5.2, 4.5, 3.2);
      } else {
        // (3B) 西北角（F 1–30）與東南角（H 1–30）：
        //      第 7 排下方退縮支撐牆（y = 15.4..18.9m，封實看台底腹不透空）＋ 貼緊 E／G 側緣的收邊銜接柱牆
        const bx = sx * 40.4, bz = sz * 45.8;
        pushBox(out.concrete, bx + ox * 1.2, 17.15, bz + oz * 1.2, yawIn, 16.0, 3.5, 2.8);
        // 3F E／G（|x|<=36.9, |z|<=59.1）與 4F 大斜角 1 號端（|x|<=39.3, |z|<=55.8）間接縫收邊牆（嚴格落在兩區之外）
        pushBox(out.concrete, sx * 38.4, 19.2, sz * 58.6, 0, 2.2, 7.6, 3.4);
      }
    }
  }

  // ── 1C. 上層八角切角（45° 導角）外周背牆＋密集國產杉木垂直吸音格柵 ──
  //   緊貼最上排看台背後（東西 x=±55.6m、南北 z=±60.6m，四角以 |x|+|z|=98.2m 45° 切角連續包覆），
  //   格柵自收邊帶 y=21.8m 一路密合伸入內凹杉木屋頂（roofY + 0.45），完全消除背後方角黑洞
  const yBot = 21.8;
  const slatStep = 1.3;
  for (const sgn of [-1, 1]) {
    const yawX = sgn > 0 ? -Math.PI / 2 : Math.PI / 2;
    const yawZ = sgn > 0 ? Math.PI : 0;
    // 東西直牆（z = -42.4..+42.4）
    for (let z = -42.2; z <= 42.2; z += slatStep) {
      const yTop = ariakeRoofY(sgn * 55.6, z) + 0.45;
      pushBox(out.cedar, sgn * 55.55, (yBot + yTop) / 2, z, yawX, 0.26, yTop - yBot, 0.24);
    }
    pushBox(out.upperWall, sgn * 56.05, 24.5, 0, yawX, 85.4, 10.5, 0.55);
    pushBox(out.upperWall, sgn * 55.45, yBot - 0.16, 0, yawX, 85.6, 0.42, 0.38);

    // 南北直牆（x = -37.4..+37.4）
    for (let x = -37.2; x <= 37.2; x += slatStep) {
      const yTop = ariakeRoofY(x, sgn * 60.6) + 0.45;
      pushBox(out.cedar, x, (yBot + yTop) / 2, sgn * 60.55, yawZ, 0.26, yTop - yBot, 0.24);
    }
    pushBox(out.upperWall, 0, 24.5, sgn * 61.05, yawZ, 75.4, 10.5, 0.55);
    pushBox(out.upperWall, 0, yBot - 0.16, sgn * 60.45, yawZ, 75.6, 0.42, 0.38);
  }
  // 四個 45° 切角外牆（連接 (sx*55.6, sz*42.6) 至 (sx*37.6, sz*60.6)，全長 25.5m）
  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const yawIn = Math.atan2(-sx, -sz);
      const ox = sx * SQ2, oz = sz * SQ2;
      const mx = sx * 46.6, mz = sz * 51.6; // |x|+|z| = 98.2m
      // 切角吸音背牆（從 y=14.8m 封至屋頂上方，把四個大直角死角完全隔絕在場館外；掛在 ceilingGroup 俯瞰時不擋鏡頭）
      pushBox(out.upperWall, mx + ox * 0.55, 22.8, mz + oz * 0.55, yawIn, 26.2, 16.5, 0.65);
      // 切角收邊橫樑（與東西／南北收邊帶在 45° 完美密合）
      pushBox(out.upperWall, mx - ox * 0.12, yBot - 0.16, mz - oz * 0.12, yawIn, 26.0, 0.42, 0.38);
      // 切角密集杉木垂直吸音格柵
      const diagLen = 25.4;
      const steps = Math.floor(diagLen / slatStep);
      for (let i = 0; i <= steps; i++) {
        const f = i / steps;
        const px = sx * (55.6 - 18.0 * f);
        const pz = sz * (42.6 + 18.0 * f);
        const yTop = ariakeRoofY(px, pz) + 0.45;
        pushBox(out.cedar, px, (yBot + yTop) / 2, pz, yawIn, 0.26, yTop - yBot, 0.24);
      }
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
  const concreteMat = applyWorldConcrete(
    new MeshStandardMaterial({ color: "#5c6472", roughness: 0.84, metalness: 0.04, envMapIntensity: 0.8 }),
    { scale: 0.34, seamY: 2.4, strength: 0.13 }
  );
  const batches = [
    [scene, box, new MeshStandardMaterial({ color: "#181b22", roughness: 0.46, metalness: 0.55, envMapIntensity: 0.85 }), g.bezel, LAYER_DETAIL],
    [ceil, box, new MeshStandardMaterial({ color: "#181b22", roughness: 0.46, metalness: 0.55, envMapIntensity: 0.85 }), g.catwalk, LAYER_DETAIL],
    [scene, box, new MeshBasicMaterial({ color: "#2563a8" }), g.ribbon, null],
    [ceil, box, new MeshStandardMaterial({ color: "#846243", roughness: 0.76, metalness: 0.0, envMapIntensity: 0.72 }), g.cedar, LAYER_DETAIL],
    [scene, box, concreteMat, g.concrete, LAYER_DETAIL],
    [scene, box, new MeshStandardMaterial({ color: "#242830", roughness: 0.90, metalness: 0.04, envMapIntensity: 0.58 }), g.cornerWall, LAYER_DETAIL],
    [ceil, box, new MeshStandardMaterial({ color: "#242830", roughness: 0.90, metalness: 0.04, envMapIntensity: 0.58 }), g.upperWall, LAYER_DETAIL],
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
