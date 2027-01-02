// 場館地板（九館共用）：一塊地板、一張 1024×1024 程序貼圖，取代原本到處重複的格子地板。
// 分三類：
//   track    田徑場（日產、世運）：跑道＋場內草皮，座位區鋪演唱會保護墊
//   baseball 棒球巨蛋（東京、京瓷、台北）：人工草皮＋警戒區＋界外線，座位區鋪保護墊
//   hall     室內館、展覽館（有明、大阪、林口、名古屋）：整面模組地板
// 每館都疊：舞台前的護欄溝、走道上的線槽蓋板。全部霧面、低彩度，不畫廣告和標誌。
//   貼圖一次鋪滿整塊地板，用公尺畫（toCX／toCY 換成像素）；三角形數、draw call 跟原本的地板一樣
// 顏色：跑道、草皮、警戒區的色相照場內照片（出處在 research/venue/<id>.json 的 floor.colors），壓暗、降彩度，才不會搶走舞台；
//   室內館、展覽館的地板查不到照片，是示意
import { CanvasTexture, Mesh, MeshStandardMaterial, SRGBColorSpace, Shape, ShapeGeometry } from "three";

const W = 1024, H = 1024;
const TRACK = { half: 84.39 / 2, r: 36.5, lane: 1.22 };   // 標準 400m 跑道：直道一半長、彎道內圈半徑、每道寬
// 道數、草皮尺寸出處：research/venue/<id>.json；世運的草皮尺寸沒有來源，不畫邊
const TRACK_SPEC = {
  "nissan-stadium": { lanes: 9, pitch: [72, 107], track: "#613b37", line: "#8c7673", outer: "#39443f", turf: ["#27382a", "#314633"] },
  "kaohsiung-national-stadium": { lanes: 8, track: "#43566c", line: "#7b8b9d", outer: "#593d38", turf: ["#2a3a25", "#35482d"] }
};
const TRACK_DEFAULT = { lanes: 8, track: "#3d434e", line: "#525a68", outer: "#393e48", turf: ["#25332a", "#2f4035"] };
// 本壘在哪（場館座標 z），跟 venues/*.js 的球場幾何一樣
const HOME_Z = { "tokyo-dome": 53.5, "taipei-dome": 53.5, "kyocera-dome-osaka": 43.75 };
// 棒球巨蛋：草皮、警戒區的顏色
const DIAMOND = {
  "tokyo-dome": { turf: "#2a4434", warn: "#4c362d" },
  "taipei-dome": { turf: "#384327", warn: "#623f31" },
  "kyocera-dome-osaka": { turf: "#313f29", warn: "#5b322b" }
};
const BASE = 27.43;                                       // 壘間距離
const MAT_PAD = 1.4;                                      // 保護墊比座位區多鋪幾公尺

export function buildVenueFloor({ venue, seats, prod, zStage }) {
  const f = venue.floor, hw = f.w / 2, hd = f.d / 2, ch = f.chamfer || 0;
  const poly = f.shape || [[-hw + ch, -hd], [hw - ch, -hd], [hw, -hd + ch], [hw, hd - ch], [hw - ch, hd], [-hw + ch, hd], [-hw, hd - ch], [-hw, -hd + ch]];
  const floorShape = new Shape();
  poly.forEach(([x, z], i) => (i ? floorShape.lineTo(x, -z) : floorShape.moveTo(x, -z)));
  const geo = new ShapeGeometry(floorShape);

  // 貼圖範圍：floor.w × floor.d，外形超出去的（東京、台北的外野圓弧）一起包進來，UV 才會都在 0–1
  const pos = geo.attributes.position, uv = geo.attributes.uv;
  let x0 = -hw, x1 = hw, y0 = -hd, y1 = hd;
  for (let i = 0; i < pos.count; i++) {
    x0 = Math.min(x0, pos.getX(i)); x1 = Math.max(x1, pos.getX(i));
    y0 = Math.min(y0, pos.getY(i)); y1 = Math.max(y1, pos.getY(i));
  }
  for (let i = 0; i < pos.count; i++) uv.setXY(i, (pos.getX(i) - x0) / (x1 - x0), (pos.getY(i) - y0) / (y1 - y0));

  const { map, roughnessMap } = floorTexture({ venue, seats, prod, zStage, poly, x0, x1, y0, y1 });
  const mat = new MeshStandardMaterial({
    color: "#c4c8d0",
    map,
    roughnessMap,
    roughness: 1.0,
    metalness: 0.04,
    envMapIntensity: 0.85
  });
  const mesh = new Mesh(geo, mat);
  mesh.rotation.x = -Math.PI / 2;                         // 本地 (x, y) → 世界 (x, 0, -y)
  mesh.raycast = () => {};
  return { mesh };
}

function floorTexture({ venue, seats, prod, zStage, poly, x0, x1, y0, y1 }) {
  const c = document.createElement("canvas");
  c.width = W; c.height = H;
  const g = c.getContext("2d");
  // 場館座標（公尺）→ 像素：舞台那端（-z）在畫布上緣
  const kx = W / (x1 - x0), ky = H / (y1 - y0);
  const toCX = x => (x - x0) * kx, toCY = z => (z + y1) * ky;
  const zMax = -y0;
  // 用公尺畫的方塊、線；線對齊整數像素、至少 1 像素寬，每條接縫才一樣深
  const rect = (color, xa, za, xb, zb) => {
    g.fillStyle = color;
    g.fillRect(toCX(xa), toCY(za), (xb - xa) * kx, (zb - za) * ky);
  };
  const vLine = (color, x, za, zb, w) => {
    const px = Math.max(1, Math.round(w * kx));
    g.fillStyle = color;
    g.fillRect(Math.round(toCX(x) - px / 2), toCY(za), px, (zb - za) * ky);
  };
  const hLine = (color, z, xa, xb, w) => {
    const px = Math.max(1, Math.round(w * ky));
    g.fillStyle = color;
    g.fillRect(toCX(xa), Math.round(toCY(z) - px / 2), (xb - xa) * kx, px);
  };
  // 曲線、斜線：座標系換成公尺再畫，線寬也是公尺
  const inMetres = draw => {
    g.save();
    g.setTransform(kx, 0, 0, ky, toCX(0), toCY(0));
    draw();
    g.restore();
  };
  const strokePoly = (color, w) => inMetres(() => {
    g.beginPath();
    poly.forEach(([x, z], i) => (i ? g.lineTo(x, z) : g.moveTo(x, z)));
    g.closePath();
    g.lineJoin = "round";
    g.strokeStyle = color;
    g.lineWidth = w * 2;                                  // 外面那一半在地板外，看不到
    g.stroke();
  });
  const ctx = { g, x0, x1, zMin: -y1, zMax, rect, vLine, hLine, inMetres, strokePoly };

  const hd = venue.floor.d / 2, stage = prod && prod.stage;
  const zFront = stage && zStage ? zStage(stage.setback + stage.d) : -hd;
  const stW = stage ? stage.w : 24;
  const floorSeats = (seats || []).filter(s => s.kind === "floor");
  let box = null;
  if (floorSeats.length) {
    box = { x0: Infinity, x1: -Infinity, z0: Infinity, z1: -Infinity };
    for (const s of floorSeats) {
      box.x0 = Math.min(box.x0, s.x); box.x1 = Math.max(box.x1, s.x);
      box.z0 = Math.min(box.z0, s.z); box.z1 = Math.max(box.z1, s.z);
    }
  }

  const kind = floorKind(venue);
  if (kind === "hall") drawHall(ctx);
  else {
    if (kind === "track") drawTrack(ctx, { ...TRACK_DEFAULT, ...TRACK_SPEC[venue.id] });
    else drawBaseball(ctx, HOME_Z[venue.id] ?? hd * 0.78, DIAMOND[venue.id]);
    if (box) drawTiles(ctx, "#3e414a", box.x0 - MAT_PAD, zFront, box.x1 + MAT_PAD, Math.min(zMax, box.z1 + MAT_PAD), true);
  }
  grain(g);
  // 靜態接觸陰影（Contact AO）：靠看台牆邊與舞台四周壓暗，讓建築與舞台真實「落地」，每幀 0 額外 GPU 成本
  drawContactAO(ctx, { stage, zStage, zFront, stW, box, zMax, toCX, toCY });
  if (box) {
    // 舞台前的護欄溝
    const pitEnd = Math.max(zFront + 1.2, box.z0 - 0.5);
    rect("#262932", -stW / 2, zFront, stW / 2, pitEnd);
    hLine("#5a606e", pitEnd, -stW / 2, stW / 2, 0.12);
    // 護欄溝接縫陰影
    hLine("rgba(4,6,12,0.34)", pitEnd + 0.14, -stW / 2, stW / 2, 0.22);
    // 線槽蓋板：從護欄溝沿著最靠中間的走道拉到控台
    const { x, w } = centerAisle(floorSeats), za = zFront + 1, zb = Math.min(zMax, box.z1 + 3);
    rect("rgba(4,6,12,0.26)", x - w / 2 - 0.14, za, x + w / 2 + 0.14, zb);
    rect("#282b33", x - w / 2, za, x + w / 2, zb);
    for (const s of [-1, 1]) vLine("#6e6a56", x + s * (w / 2 - 0.06), za, zb, 0.1);
  }

  const tex = new CanvasTexture(c);
  tex.colorSpace = SRGBColorSpace;
  tex.anisotropy = 4;

  // 物理粗糙度貼圖（512×512 線性空間 NoColorSpace）：草皮全霧面（0.94）、跑道霧面橡膠（0.82）、
  // 保護墊與場館模組地磚採逐塊 2m 板塊粗糙度變化（0.74–0.86）＋霧面接縫（0.90），線槽改防滑霧面橡膠（0.76），避免反光成一整片鏡面冰層
  const RW = 512, RH = 512;
  const rc = document.createElement("canvas");
  rc.width = RW; rc.height = RH;
  const rg = rc.getContext("2d");
  const rkx = RW / (x1 - x0), rky = RH / (y1 - y0);
  const rX = x => (x - x0) * rkx, rY = z => (z + y1) * rky;
  const rRect = (v, xa, za, xb, zb) => {
    const u = Math.round(v * 255);
    rg.fillStyle = `rgb(${u},${u},${u})`;
    rg.fillRect(rX(xa), rY(za), (xb - xa) * rkx, (zb - za) * rky);
  };
  const rTiles = (xa, za, xb, zb, baseLo, span, seamV) => {
    const T = 2, nx = Math.ceil((xb - xa) / T), nz = Math.ceil((zb - za) / T);
    rRect(baseLo + span * 0.5, xa, za, xb, zb);
    for (let i = 0; i < nx; i++) for (let j = 0; j < nz; j++) {
      const rv = baseLo + noise(i + 11, j + 17) * span;
      rRect(rv, xa + i * T, za + j * T, Math.min(xb, xa + (i + 1) * T), Math.min(zb, za + (j + 1) * T));
    }
    const su = Math.round(seamV * 255);
    rg.fillStyle = `rgb(${su},${su},${su})`;
    for (let i = 1; i < nx; i++) rg.fillRect(Math.round(rX(xa + i * T)), rY(za), 1, (zb - za) * rky);
    for (let j = 1; j < nz; j++) rg.fillRect(rX(xa), Math.round(rY(za + j * T)), (xb - xa) * rkx, 1);
  };
  if (kind === "hall") {
    rTiles(x0, -y1, x1, zMax, 0.70, 0.14, 0.88);
  } else {
    // 球場／田徑場底層草皮全霧面、跑道微霧面橡膠
    rRect(kind === "track" ? 0.82 : 0.94, x0, -y1, x1, zMax);
    if (box) {
      // 演唱會塑膠保護墊（HDPE）：逐塊 2m 粗糙度變化＋接縫壓霧，讓舞台反光真實破碎不平塗
      rTiles(box.x0 - MAT_PAD, zFront, box.x1 + MAT_PAD, Math.min(zMax, box.z1 + MAT_PAD), 0.74, 0.12, 0.90);
    }
  }
  if (box) {
    const pitEnd = Math.max(zFront + 1.2, box.z0 - 0.5);
    rRect(0.72, -stW / 2, zFront, stW / 2, pitEnd);
    const { x, w } = centerAisle(floorSeats), za = zFront + 1, zb = Math.min(zMax, box.z1 + 3);
    rRect(0.76, x - w / 2, za, x + w / 2, zb);
  }
  const roughnessMap = new CanvasTexture(rc);
  roughnessMap.anisotropy = 4;

  return { map: tex, roughnessMap };
}

function floorKind(venue) {
  const { plan, kind } = venue.shell;
  if (plan?.shape === "track") return "track";
  // 林口、大阪的 kind 也是 dome，但場內是室內館大小
  return venue.id.includes("dome") || (kind === "dome" && venue.floor.w > 110) ? "baseball" : "hall";
}

// 最靠近中線的走道：有些場館中線上是座位（中間那區跨過 x = 0），蓋板改走旁邊那條，才不會壓在椅子底下
function centerAisle(floorSeats) {
  const xs = [...new Set(floorSeats.map(s => s.x))].sort((a, b) => a - b);
  let best = null;
  for (let i = 1; i < xs.length; i++) {
    const gap = xs[i] - xs[i - 1], x = (xs[i] + xs[i - 1]) / 2;
    if (gap > 0.9 && (!best || Math.abs(x) < Math.abs(best.x) - 0.01)) best = { x, w: Math.min(0.9, gap - 0.5) };
  }
  return best || { x: 0, w: 0.9 };
}

// 固定的亂數 0–1：每次打開都一樣
function noise(i, j) {
  const n = Math.sin(i * 12.9898 + j * 78.233) * 43758.5453;
  return n - Math.floor(n);
}

// 靜態接觸遮蔽陰影（看台內圍裙牆＋舞台四周落地陰影＋保護墊邊緣陰影）
function drawContactAO({ g, strokePoly }, { stage, zStage, zFront, stW, box, zMax, toCX, toCY }) {
  // 1. 看台裙牆內圈落地陰影（柔和兩層）
  strokePoly("rgba(4,6,12,0.16)", 4.6);
  strokePoly("rgba(4,6,12,0.34)", 1.9);

  // 2. 保護墊四周微暗收邊（棒球／田徑場有保護墊時避免像平面貼紙）
  if (box) {
    const padX0 = toCX(box.x0 - MAT_PAD), padX1 = toCX(box.x1 + MAT_PAD);
    const padZ0 = toCY(zFront), padZ1 = toCY(Math.min(zMax, box.z1 + MAT_PAD));
    g.save();
    g.strokeStyle = "rgba(4,6,12,0.28)";
    g.lineWidth = Math.max(2, (padX1 - padX0) * 0.008);
    g.strokeRect(padX0, padZ0, padX1 - padX0, padZ1 - padZ0);
    g.restore();
  }

  // 3. 舞台底座四周落地接觸陰影（前緣與左右兩翼外擴漸層）
  if (stage && zStage) {
    const zBackSt = zStage(stage.setback);
    const xL = toCX(-stW / 2), xR = toCX(stW / 2);
    const yTop = toCY(zBackSt), yFront = toCY(zFront);
    const frontSpread = Math.max(6, toCY(zFront + 3.4) - yFront);
    const sideSpread = Math.max(5, toCX(stW / 2 + 2.8) - xR);

    g.save();
    // 舞台正前方外擴陰影
    const gFront = g.createLinearGradient(0, yFront, 0, yFront + frontSpread);
    gFront.addColorStop(0, "rgba(4,6,12,0.46)");
    gFront.addColorStop(0.45, "rgba(4,6,12,0.18)");
    gFront.addColorStop(1, "rgba(4,6,12,0)");
    g.fillStyle = gFront;
    g.fillRect(xL - sideSpread * 0.4, yFront, (xR - xL) + sideSpread * 0.8, frontSpread);

    // 舞台左右兩翼外擴陰影
    const gLeft = g.createLinearGradient(xL, 0, xL - sideSpread, 0);
    gLeft.addColorStop(0, "rgba(4,6,12,0.42)");
    gLeft.addColorStop(1, "rgba(4,6,12,0)");
    g.fillStyle = gLeft;
    g.fillRect(xL - sideSpread, yTop, sideSpread, yFront - yTop + frontSpread * 0.35);

    const gRight = g.createLinearGradient(xR, 0, xR + sideSpread, 0);
    gRight.addColorStop(0, "rgba(4,6,12,0.42)");
    gRight.addColorStop(1, "rgba(4,6,12,0)");
    g.fillStyle = gRight;
    g.fillRect(xR, yTop, sideSpread, yFront - yTop + frontSpread * 0.35);

    // 舞台本體正下方壓黑（防止底座接縫透亮）
    g.fillStyle = "rgba(4,6,12,0.52)";
    g.fillRect(xL, yTop, xR - xL, yFront - yTop);
    g.restore();
  }
}

// 整張的細微顆粒：霧面、不反光的感覺
function grain(g) {
  for (let i = 0; i < 9000; i++) {
    g.fillStyle = i % 2 ? "rgba(255,255,255,.022)" : "rgba(0,0,0,.06)";
    g.fillRect(Math.floor(noise(i, 1) * W), Math.floor(noise(i, 2) * H), 1 + (i % 3 === 0), 1);
  }
}

// 模組地板：2m 一片、深淺差一點點，每 4 片一道比較明顯的接縫；edge：外圍收邊條
function drawTiles({ rect, vLine, hLine }, base, xa, za, xb, zb, edge) {
  const T = 2, seam = "rgba(12,14,20,.34)", joint = "rgba(12,14,20,.55)";
  rect(base, xa, za, xb, zb);
  const nx = Math.ceil((xb - xa) / T), nz = Math.ceil((zb - za) / T);
  for (let i = 0; i < nx; i++) for (let j = 0; j < nz; j++) {
    const t = noise(i + 1, j + 1) - 0.5, x = xa + i * T, z = za + j * T;
    rect(t > 0 ? `rgba(255,255,255,${(t * 0.07).toFixed(3)})` : `rgba(0,0,0,${(-t * 0.2).toFixed(3)})`, x, z, Math.min(xb, x + T), Math.min(zb, z + T));
  }
  for (let i = 1; i < nx; i++) vLine(i % 4 ? seam : joint, xa + i * T, za, zb, 0.05);
  for (let j = 1; j < nz; j++) hLine(j % 4 ? seam : joint, za + j * T, xa, xb, 0.05);
  if (!edge) return;
  for (const x of [xa, xb]) vLine("#2c2f37", x, za, zb, 0.3);
  hLine("#2c2f37", zb, xa, xb, 0.3);
}

// ── 室內館、展覽館 ──
function drawHall(ctx) {
  drawTiles(ctx, "#484b54", ctx.x0, ctx.zMin, ctx.x1, ctx.zMax, false);
  // 靠牆一圈伸縮縫：先畫粗的深色，再蓋回收邊條的顏色，剩下一條細線
  ctx.strokePoly("#2e3139", 0.85);
  ctx.strokePoly("#42454e", 0.65);
}

// ── 田徑場 ──
function drawTrack({ g, x0, x1, zMin, zMax, rect, inMetres }, { lanes, pitch, track, line, outer, turf }) {
  const { half, r, lane } = TRACK;
  // 兩條直線＋兩個半圓
  const oval = rad => {
    g.beginPath();
    g.moveTo(-rad, -half);
    g.arc(0, -half, rad, Math.PI, Math.PI * 2);
    g.lineTo(rad, half);
    g.arc(0, half, rad, 0, Math.PI);
    g.closePath();
  };
  rect(outer, x0, zMin, x1, zMax);                    // 跑道外的緩衝區
  inMetres(() => {
    oval(r + lanes * lane);
    g.fillStyle = track;
    g.fill();
    g.strokeStyle = line;
    g.lineWidth = 0.14;
    for (let i = 0; i <= lanes; i++) { oval(r + i * lane); g.stroke(); }
    // 場內草皮：割草深淺帶
    oval(r - 0.3);
    g.clip();
    const n = 26, band = ((half + r) * 2) / n;
    for (let i = 0; i < n; i++) {
      g.fillStyle = turf[i % 2 ? 0 : 1];
      g.fillRect(-r, -half - r + i * band, r * 2, band + 0.1);
    }
    if (!pitch) return;
    // 足球場範圍外的草皮（兩端半圓）收成中間色，深淺帶淡一點
    g.beginPath();
    g.rect(-r, -half - r, r * 2, (half + r) * 2);
    roundedRect(g, -pitch[0] / 2, -pitch[1] / 2, pitch[0], pitch[1], 4);
    g.globalAlpha = 0.45;
    g.fillStyle = "#2a392f";
    g.fill("evenodd");
  });
}

function roundedRect(g, x, y, w, h, r) {
  g.moveTo(x + r, y);
  g.arcTo(x + w, y, x + w, y + h, r);
  g.arcTo(x + w, y + h, x, y + h, r);
  g.arcTo(x, y + h, x, y, r);
  g.arcTo(x, y, x + w, y, r);
  g.closePath();
}

// ── 棒球巨蛋：外野在舞台那端（-z），本壘在 +z ──
function drawBaseball({ g, x0, x1, zMin, zMax, rect, inMetres, strokePoly }, homeZ, { turf = "#293832", warn = "#3c3834" } = {}) {
  rect(turf, x0, zMin, x1, zMax);
  const band = 6;
  for (let z = zMin, i = 0; z < zMax; z += band, i++) if (i % 2) rect("rgba(0,0,0,.13)", x0, z, x1, Math.min(zMax, z + band));
  inMetres(() => {
    const k = Math.SQRT1_2;
    g.lineJoin = "round";
    // 內野方塊只描淡淡的邊；界外線畫到地板外，超出的部分看不到
    g.strokeStyle = "rgba(195,205,215,0.10)";
    g.lineWidth = 0.3;
    g.beginPath();
    g.moveTo(0, homeZ);
    g.lineTo(BASE * k, homeZ - BASE * k);
    g.lineTo(0, homeZ - BASE * k * 2);
    g.lineTo(-BASE * k, homeZ - BASE * k);
    g.closePath();
    g.stroke();
    g.strokeStyle = "rgba(195,205,215,0.22)";
    g.lineWidth = 0.22;
    g.beginPath();
    g.moveTo(-130 * k, homeZ - 130 * k);
    g.lineTo(0, homeZ);
    g.lineTo(130 * k, homeZ - 130 * k);
    g.stroke();
  });
  // 警戒區：沿著地板邊緣一圈，蓋掉線的末端
  strokePoly("#322f2c", 4.7);
  strokePoly(warn, 4.5);
}
