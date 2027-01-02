// 3D 場館建築（arch.js）的座位檢查：9 個場館、每個有賣的座位
//   1. 坐（1.15m）、站（1.55m）的眼睛不能落在任何不透明的建築方塊裡（鏡頭會看到牆的裡面、整片黑）
//   2. 背陰牆（underWalls）和壁柱不能擋到看籠子、主螢幕的視線
// 另外鎖住 roof.js 的 roofY 跟 shared/venue.js 的逐位相同
// 用法：node --test tools/stage3d/arch.test.mjs（要先 npm ci --prefix tools/stage3d，arch.js 會 import three）
import test from "node:test";
import assert from "node:assert/strict";
import path from "node:path";
import { createRequire } from "node:module";
import { fileURLToPath } from "node:url";
import { collectVenueArch } from "./arch.js";
import { collectBowl } from "./bowl.js";
import { collectTaipeiDetails } from "./taipei-details.js";
import { collectTokyoDetails } from "./tokyo-details.js";
import { collectKyoceraDetails } from "./kyocera-details.js";
import { collectNtsuDetails } from "./ntsu-details.js";
import { collectNissanDetails } from "./nissan-details.js";
import { collectAriakeDetails, collectAsueDetails, collectNagoyaDetails } from "./tour2027-details.js";
import { roofY as calcRoofY } from "./roof.js";
import { boardMatrix, collectBoards } from "./boards.js";
import { seatColorOf } from "./seatcolor.js";
import { buildBalloonTrack, buildCartTrack } from "./fx/venue-fx.js";
import { placeSigns } from "./signs.js";
import { buildVenueShell } from "./shell.js";
import { createAdoModel, ADO_STAGE_HEIGHT } from "./ado-model.js";
import { createImmersion } from "./fx/immersion.js";
import { createUniforms, setPenUniforms } from "./fx/common.js";
import { Box3, Color, Group, Matrix4, PerspectiveCamera, Quaternion, Scene, Texture, Vector3 } from "three";

const require = createRequire(import.meta.url);
const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "../..");
const V = require(path.join(root, "shared/venue.js"));
const PROD = require(path.join(root, "productions/utattemita-2027.js"));

const VENUES = [
  "ariake-arena", "asue-arena-osaka", "kaohsiung-national-stadium", "kyocera-dome-osaka", "nissan-stadium",
  "ntsu-arena", "port-messe-nagoya", "taipei-dome", "tokyo-dome"
];
const OPAQUE = [
  "parapets", "fascia", "underWalls", "pilasters", "sideCaps", "concourses", "rearWalls", "stairs",
  "vomTunnels", "vomHeaders", "cols", "darkMetal", "spkBoxes", "fohParts", "stageRig"
];
const EYES = [1.15, 1.55];
const MAX_MS = process.env.CI ? 500 : 250; // CI 共享虛擬機寬限 500ms；本機維持 250ms 嚴格上限
const CELL = 4;

// 跟頁面一樣的算法：js/venue-page.js 的 forVenue／area，venue3d.js 的 z0／zStage／big／behind
function setup(id) {
  const venue = require(path.join(root, `venues/${id}.js`));
  const prod = V.forVenue(PROD, venue);
  const area = V.area(venue, prod);
  const z0 = area ? area.z0 : -venue.floor.d / 2;
  const zStage = z => z0 + z;
  const big = Math.max(1, venue.shell.walls.x / 57);
  const seats = V.allSeats(venue, prod);
  const behind = new Set(V.layout(venue, prod).behind || []);
  return { venue, prod, seats, zStage, big, sold: seats.filter(s => !behind.has(s.block)) };
}

// 場館座標 → 方塊自己的座標（單位方塊 ±0.5），位置、旋轉（含喇叭的 rx）、縮放都算進去
const toLocal = (e, x, y, z) => [
  e[0] * x + e[4] * y + e[8] * z + e[12],
  e[1] * x + e[5] * y + e[9] * z + e[13],
  e[2] * x + e[6] * y + e[10] * z + e[14]
];
const inside = p => p.every(v => Math.abs(v) <= 0.5);

function segmentHits(a, b) {
  let lo = 0, hi = 1;
  for (let i = 0; i < 3; i++) {
    const d = b[i] - a[i];
    if (Math.abs(d) < 1e-12) {
      if (Math.abs(a[i]) > 0.5) return false;
      continue;
    }
    const p = (-0.5 - a[i]) / d, q = (0.5 - a[i]) / d;
    lo = Math.max(lo, Math.min(p, q));
    hi = Math.min(hi, Math.max(p, q));
    if (lo > hi) return false;
  }
  return true;
}

function eyesInBoxes(arch, sold) {
  const grid = new Map();
  for (const s of sold) {
    const k = `${Math.floor(s.x / CELL)},${Math.floor(s.z / CELL)}`;
    if (!grid.has(k)) grid.set(k, []);
    grid.get(k).push(s);
  }
  const found = [];
  for (const batch of OPAQUE) {
    for (const m of arch[batch]) {
      const e = m.elements, inv = m.clone().invert().elements;
      const rx = (Math.abs(e[0]) + Math.abs(e[4]) + Math.abs(e[8])) / 2, rz = (Math.abs(e[2]) + Math.abs(e[6]) + Math.abs(e[10])) / 2;
      for (let gx = Math.floor((e[12] - rx) / CELL); gx <= Math.floor((e[12] + rx) / CELL); gx++) {
        for (let gz = Math.floor((e[14] - rz) / CELL); gz <= Math.floor((e[14] + rz) / CELL); gz++) {
          for (const s of grid.get(`${gx},${gz}`) || []) {
            for (const h of EYES) if (inside(toLocal(inv, s.x, s.y + h, s.z))) found.push(`${batch} ${s.block}-${s.row}-${s.num} @${h}`);
          }
        }
      }
    }
  }
  return found;
}

function blockedRays(mats, seats, target) {
  const boxes = mats.map(m => {
    const inv = m.clone().invert().elements;
    return { inv, t: toLocal(inv, ...target) };
  });
  const found = [];
  for (const s of seats) for (const h of EYES) {
    if (boxes.some(b => segmentHits(toLocal(b.inv, s.x, s.y + h, s.z), b.t))) found.push(`${s.block}-${s.row}-${s.num} @${h}`);
  }
  return found;
}

const summary = list => `${list.length} 個，例如：${list.slice(0, 5).join("、")}`;

test("檢查工具本身：方塊裡、方塊外、穿過方塊的視線都判得出來", () => {
  const { venue, prod, seats, zStage, big, sold } = setup("ariake-arena");
  const wall = collectVenueArch({ venue, prod, seats, zStage, big }).underWalls[0], e = wall.elements;
  const at = (dy, dn = 0) => ({ block: "T", row: 1, num: 1, x: e[12] + e[8] * dn, y: e[13] + dy, z: e[14] + e[10] * dn });
  const none = Object.fromEntries(OPAQUE.map(k => [k, []]));
  assert.equal(eyesInBoxes({ ...none, underWalls: [wall] }, [at(-1.15)]).length > 0, true);
  assert.equal(eyesInBoxes({ ...none, underWalls: [wall] }, [at(100)]).length, 0);
  assert.equal(blockedRays([wall], [at(-1.15, 5)], [e[12] - e[8] * 5, e[13], e[14] - e[10] * 5]).length > 0, true);
  assert.equal(sold.length < seats.length, true, "有明的舞台後方有不賣的區");
});

test("roofY：roof.js 跟 shared/venue.js 在 9 館逐位相同", () => {
  for (const id of VENUES) {
    const venue = require(path.join(root, `venues/${id}.js`)), { walls } = venue.shell;
    // 0 中央、±0.37／±0.5 半跨、±1 牆和牆角、±1.3 牆外
    const steps = [-1.3, -1, -0.5, -0.37, 0, 0.37, 0.5, 1, 1.3];
    for (const fx of steps) for (const fz of steps) {
      const x = walls.x * fx, z = walls.z * fz, y = calcRoofY(venue, x, z);
      assert.ok(Number.isFinite(y), `${id} (${x}, ${z}) 不是數字`);
      assert.equal(y, V.roofY(venue, x, z), `${id} (${x}, ${z})`);
    }
  }
});

for (const id of VENUES) {
  test(`${id}：座位的眼睛不在牆裡，背陰牆不擋視線`, t => {
    const { venue, prod, seats, zStage, big, sold } = setup(id);
    const t0 = performance.now();
    const arch = collectVenueArch({ venue, prod, seats, zStage, big });
    const ms = performance.now() - t0;
    for (const k of OPAQUE) assert.ok(Array.isArray(arch[k]), `collectVenueArch 沒有回傳 ${k}`);

    const eyes = eyesInBoxes(arch, sold);
    assert.equal(eyes.length, 0, `眼睛在方塊裡：${summary(eyes)}`);

    const cage = prod.cage.at, main = V.screens(venue, prod).find(sc => sc.feed === "penlight");
    const walls = [...arch.underWalls, ...arch.pilasters];
    const toCage = blockedRays(walls, sold, [cage[0], cage[1] + 1.5, zStage(cage[2])]);
    assert.equal(toCage.length, 0, `背陰牆擋到籠子：${summary(toCage)}`);
    const toScreen = blockedRays(walls, sold, [main.at[0], main.at[1], zStage(main.at[2])]);
    assert.equal(toScreen.length, 0, `背陰牆擋到主螢幕：${summary(toScreen)}`);

    t.diagnostic(`${id}：有賣 ${sold.length} 席（全部檢查）、背陰牆 ${arch.underWalls.length} 跨、collectVenueArch ${ms.toFixed(1)}ms`);
    assert.ok(ms < MAX_MS, `collectVenueArch 花了 ${ms.toFixed(1)}ms，上限 ${MAX_MS}ms`);
  });
}

// ── 看台封實（bowl.js、arch.js 的 buildPartShell）：大巨蛋以外 8 館，不能再出現懸空踏階、斷裂短牆、缺欄杆、區跟區之間的縫 ──
// 場館座標 (px, pz) 有沒有被某個方塊蓋到（水平方向，tol 是前後容許）；方塊要跟 y0–y1 有重疊
const covers = (mats, [px, pz], y0, y1, tol) => mats.some(m => {
  const e = m.elements, sx = Math.hypot(e[0], e[1], e[2]), sy = Math.hypot(e[4], e[5], e[6]), sz = Math.hypot(e[8], e[9], e[10]);
  if (e[13] + sy / 2 < y0 || e[13] - sy / 2 > y1) return false;
  const dx = px - e[12], dz = pz - e[14];
  return Math.abs((dx * e[0] + dz * e[2]) / sx) <= sx / 2 + 0.1 && Math.abs((dx * e[8] + dz * e[10]) / sz) <= sz / 2 + tol;
});
// 沿一排均勻取 5 點，回傳被蓋到的比例；dv 是往場內多少公尺
function rowCover(bowl, r, dv, mats, y0, y1, n = 5) {
  let hit = 0;
  for (let i = 0; i < n; i++) if (covers(mats, bowl.at(r, r.t0 + ((r.t1 - r.t0) * (i + 0.5)) / n, dv), r.y + y0, r.y + y1, 0.25)) hit++;
  return hit / n;
}
const frontRail = (bowl, arch, p) => rowCover(bowl, p.rows[0], 0.5, arch.rails, 0.6, 1.2);
const rearWall = (bowl, arch, p) => rowCover(bowl, p.rows.at(-1), -0.82, arch.rearWalls, -0.1, 1.5);
// 第 1 排正前方緊接著矮 1m 以內的另一區（東京 D 第 10 排→E 第 11 排）：同一片看台，中間本來就沒有欄杆。取 5 點過半才算
function continuesInFront(bowl, p) {
  const r = p.rows[0], near = bowl.rows.filter(q => q.part !== p && q.y < r.y && q.y > r.y - 1);
  let hit = 0;
  for (let i = 0; i < 5; i++) {
    const [x, z] = bowl.at(r, r.t0 + ((r.t1 - r.t0) * (i + 0.5)) / 5, 1);
    if (near.some(q => { const t = x * q.ax + z * q.az, v = x * q.nx + z * q.nz; return t > q.t0 - 0.8 && t < q.t1 + 0.8 && Math.abs(v - q.v) < 0.5; })) hit++;
  }
  return hit >= 3;
}
const blocksOf = (bowl, names) => { const l = bowl.parts.filter(p => names.includes(p.rows[0].block)); assert.ok(l.length >= names.length, `找不到區：${names}`); return l; };
const MIN_CONCOURSES = {   // 修復前：世運、日產 0
  "ariake-arena": 200, "asue-arena-osaka": 60, "kaohsiung-national-stadium": 150, "kyocera-dome-osaka": 220,
  "nissan-stadium": 200, "ntsu-arena": 30, "tokyo-dome": 300
};

for (const id of VENUES.filter(v => v !== "taipei-dome")) {
  test(`${id}：看台封實（落地、區間密合、前緣欄杆、背牆、走道平台）`, t => {
    const { venue, prod, seats, zStage, big, sold } = setup(id), bowl = collectBowl(seats);
    const arch = collectVenueArch({ venue, prod, seats, zStage, big, bowl }), parts = bowl.parts.filter(p => !p.inside);

    // 踏階：數值正常、眼睛不在裡面、不蓋到任何座位（含地板席）的人
    const stairs = bowl.treads.map(b => new Matrix4().compose(new Vector3(b.x, b.y, b.z), new Quaternion().setFromAxisAngle(new Vector3(0, 1, 0), b.yaw), new Vector3(b.w, b.h, b.d)));
    for (const m of stairs) assert.ok(m.elements.every(Number.isFinite) && m.determinant() > 0, "踏階的矩陣有問題");
    const eyes = eyesInBoxes({ ...Object.fromEntries(OPAQUE.map(k => [k, []])), stairs }, sold);
    assert.equal(eyes.length, 0, `眼睛在踏階裡：${summary(eyes)}`);

    // 正下方、正後方都沒有更低座位的踏階一路落地：不落地的踏階底下一定找得到更低的座位
    for (const b of bowl.treads) if (b.grounded) assert.ok(b.y - b.h / 2 <= 0.01, "落地踏階的底部要到地面");
    const floating = bowl.parts.filter(p => p.rows[0].y < 4 && !p.rows[0].grounded && p.rows[0].y > 2.25);
    assert.equal(floating.length, 0, `地面看台懸空：${summary(floating.map(p => p.key))}`);

    // 相鄰區同高度的排接成一圈：接縫中點一定踩得到踏階
    const treadGrid = new Map();
    for (const b of bowl.treads) {
      const rad = Math.hypot(b.w, b.d) / 2;
      for (let gx = Math.floor((b.x - rad) / CELL); gx <= Math.floor((b.x + rad) / CELL); gx++) for (let gz = Math.floor((b.z - rad) / CELL); gz <= Math.floor((b.z + rad) / CELL); gz++) {
        const k = `${gx},${gz}`; if (!treadGrid.has(k)) treadGrid.set(k, []); treadGrid.get(k).push(b);
      }
    }
    const open = bowl.links.filter(l => !(treadGrid.get(`${Math.floor(l.x / CELL)},${Math.floor(l.z / CELL)}`) || []).some(b => {
      const dx = l.x - b.x, dz = l.z - b.z, c = Math.cos(b.yaw), n = Math.sin(b.yaw);
      return Math.abs(b.y + b.h / 2 - l.y) < 0.5 && Math.abs(dx * c - dz * n) <= b.w / 2 + 0.02 && Math.abs(dx * n + dz * c) <= b.d / 2 + 0.02;
    }));
    assert.ok(open.length <= bowl.links.length * 0.01, `區跟區之間有縫：${summary(open.map(l => `${l.a.block}-${l.a.row}／${l.b.block}-${l.b.row}`))}`);

    // 前緣欄杆、最後一排背牆
    const noRail = parts.filter(p => frontRail(bowl, arch, p) < 0.6 && !continuesInFront(bowl, p));
    assert.equal(noRail.length, 0, `前緣缺欄杆：${summary(noRail.map(p => p.key))}`);
    // 背牆擋到別人看舞台就不做，但踏階要是落地的實心量體（背面沒有洞）
    const noWall = parts.filter(p => rearWall(bowl, arch, p) < 0.6), hollow = noWall.filter(p => !p.rows.at(-1).grounded);
    assert.equal(hollow.length, 0, `最後一排背面是空的：${summary(hollow.map(p => p.key))}`);
    assert.ok(noWall.length <= parts.length * 0.02, `缺背牆：${summary(noWall.map(p => p.key))}`);
    // 前段的背牆不能高過後段第 1 排的護牆（不然後段前排看不到場地）
    const tall = parts.filter(p => [1, 2, 3, 4].some(d => rowCover(bowl, p.rows[0], d, arch.rearWalls, 0.6, 1.2) > 0.2));
    assert.equal(tall.length, 0, `前方背牆太高：${summary(tall.map(p => p.key))}`);
    if (MIN_CONCOURSES[id]) assert.ok(arch.concourses.length >= MIN_CONCOURSES[id], `走道平台只有 ${arch.concourses.length} 塊`);
    t.diagnostic(`${id}：${parts.length} 區、踏階 ${bowl.treads.length}、接縫 ${bowl.links.length}（未蓋 ${open.length}）、欄杆 ${arch.rails.length}、背牆 ${arch.rearWalls.length}（缺 ${noWall.length} 區）、平台 ${arch.concourses.length}、側牆 ${arch.sideCaps.length}`);
  });
}

test("東京巨蛋 A 區、有明 F／H 區：前緣欄杆從頭到尾不中斷", () => {
  for (const [id, names] of [["tokyo-dome", ["A02", "A03", "A04", "A05", "A22", "A23", "A24", "A25", "A26", "A27", "A28"]], ["ariake-arena", ["F", "H"]]]) {
    const { venue, prod, seats, zStage, big } = setup(id), bowl = collectBowl(seats), arch = collectVenueArch({ venue, prod, seats, zStage, big, bowl });
    for (const p of blocksOf(bowl, names)) {
      const c = rowCover(bowl, p.rows[0], 0.5, arch.rails, 0.6, 1.2, 20);
      assert.ok(c >= 0.9, `${id} ${p.key} 前緣欄杆只蓋到 ${Math.round(c * 100)}%`);
    }
  }
});

test("名古屋可動席：看台落地，不壓到地板席", () => {
  const { seats } = setup("port-messe-nagoya"), bowl = collectBowl(seats), floor = seats.filter(s => s.kind === "floor"), hit = [];
  for (const b of bowl.treads) {
    assert.ok(b.y - b.h / 2 <= 0.01, "可動席的踏階要落地");
    const c = Math.cos(b.yaw), n = Math.sin(b.yaw);
    for (const s of floor) { const dx = s.x - b.x, dz = s.z - b.z; if (Math.abs(dx * c - dz * n) < b.w / 2 + 0.2 && Math.abs(dx * n + dz * c) < b.d / 2 + 0.2) hit.push(`${s.block}-${s.row}-${s.num}`); }
  }
  assert.equal(hit.length, 0, `踏階壓到地板席：${summary(hit)}`);
});

// 大巨蛋下層後排在中層屋簷底下：屋簷可以壓迫，但不能擋到籠子和主螢幕上緣
test("taipei-dome：上層屋簷不擋下面看籠子、主螢幕", () => {
  const { venue, prod, seats, zStage, big, sold } = setup("taipei-dome");
  const arch = collectVenueArch({ venue, prod, seats, zStage, big });
  const eaves = [...arch.fascia, ...arch.concourses], stand = sold.filter(s => s.kind !== "floor");
  const cage = prod.cage.at, main = V.screens(venue, prod).find(sc => sc.feed === "penlight");
  for (const [name, target] of [["籠子", [cage[0], cage[1] + 1.5, zStage(cage[2])]], ["主螢幕上緣", [main.at[0], main.at[1] + main.h / 2, zStage(main.at[2])]]]) {
    const blocked = blockedRays(eaves, stand, target).filter(s => s.endsWith("@1.15"));
    assert.equal(blocked.length, 0, `屋簷擋到${name}：${summary(blocked)}`);
  }
});

test("taipei-dome：控台照製作的位置、採開放式矮台只畫一座、不壓地板席、不擋看台看籠子", () => {
  const { venue, prod, seats, zStage, big, sold } = setup("taipei-dome"), foh = prod.venues["taipei-dome"].foh;
  const { fohParts } = collectVenueArch({ venue, prod, seats, zStage, big });
  assert.ok(fohParts.length >= 6, `開放式控台應含平台、控台桌、兩側機櫃與三面螢幕（實際 ${fohParts.length} 件）`);
  const fz = zStage(foh.at[1]);
  for (const m of fohParts) assert.ok(Math.abs(m.elements[12] - foh.at[0]) <= foh.w / 2 && Math.abs(m.elements[14] - fz) <= foh.d / 2, "控台零件皆落在設定範圍內");
  const floor = seats.filter(s => s.kind === "floor");
  for (const m of fohParts) { const inv = m.clone().invert().elements; for (const s of floor) for (const h of [0.4, 1.4]) assert.ok(!inside(toLocal(inv, s.x, h, s.z)), `控台壓到 ${s.block}-${s.row}-${s.num}`); }
  const c = prod.cage.at, blocked = blockedRays(fohParts, sold, [c[0], c[1] + 1.5, zStage(c[2])]);
  assert.equal(blocked.length, 0, `擋到看籠子的視線：${summary(blocked)}`);
});

test("安可大氣球（buildBalloonTrack）：大巨蛋、東京巨蛋繞場不碰舞台、螢幕、看台觀眾和屋頂", () => {
  for (const id of ["taipei-dome", "tokyo-dome"]) {
    const { venue, prod, seats, zStage } = setup(id), front = zStage(prod.stage.setback + prod.stage.d), zBack = V.area(venue, prod).z1;
    const track = buildBalloonTrack({ venue, front, zBack }), screens = V.screens(venue, prod);
    for (let i = 0; i < 120; i++) {
      const p = track.at(i / 120), R = 4.2, cy = p.y + 6.2;
      assert.ok(p.z - R > front, `${id} 第 ${i} 點在舞台前面`);
      for (const q of screens) {
        const w = ((q.yaw || 0) * Math.PI) / 180, dx = p.x - q.at[0], dz = p.z - zStage(q.at[2]);
        const u = Math.max(0, Math.abs(dx * Math.cos(w) - dz * Math.sin(w)) - q.w / 2), n = dx * Math.sin(w) + dz * Math.cos(w), v = Math.max(0, Math.abs(cy - q.at[1]) - q.h / 2);
        assert.ok(Math.hypot(u, n, v) > R + 0.5, `${id} 第 ${i} 點碰到螢幕 ${q.id}`);
      }
      // 觀眾頭頂 2.1m：氣球、吊籃（y 起算 1.1m 高）都不碰
      for (const s of seats) if (Math.hypot(s.x - p.x, s.z - p.z) < R + 0.5) assert.ok(s.y + 2.1 < p.y || s.y > cy + R, `${id} 第 ${i} 點碰到 ${s.block}-${s.row}-${s.num}`);
      assert.ok(cy + R + 1 < calcRoofY(venue, p.x, p.z), `${id} 第 ${i} 點碰到屋頂`);
    }
  }
});

// 計分板、環帶（boards.js）：不能擋到看籠子的視線、不能壓到座位，也不能穿出屋頂
for (const id of ["tokyo-dome", "kyocera-dome-osaka", "taipei-dome"]) {
  test(`${id}：計分板不擋視線、不壓座位、在屋頂下面`, () => {
    const { venue, prod, sold, zStage } = setup(id), parts = collectBoards(venue), mats = parts.map(boardMatrix);
    assert.ok(parts.length, "三座巨蛋都有計分板");
    const c = prod.cage.at, target = [c[0], c[1] + 1.6, zStage(c[2])];
    const blocked = blockedRays(mats, sold, target);
    assert.equal(blocked.length, 0, `擋到看籠子的視線：${summary(blocked)}`);
    const all = V.allSeats(venue, prod).filter(s => s.kind !== "floor"), hit = [];
    for (const m of mats) {
      const inv = m.clone().invert().elements;
      // 椅子到站著的頭頂（2.1m）都不能碰到
      for (const s of all) for (const h of [0.4, 0.9, 1.4, 1.9, 2.1]) if (inside(toLocal(inv, s.x, s.y + h, s.z))) hit.push(`${s.block}-${s.row}-${s.num}`);
    }
    assert.equal(hit.length, 0, `壓到座位：${summary(hit)}`);
    for (const p of parts) for (const k of [-0.5, 0.5]) {
      const x = p.x + Math.cos(p.yaw) * p.w * k, z = p.z - Math.sin(p.yaw) * p.w * k;
      assert.ok(p.y + p.h / 2 + 0.3 < calcRoofY(venue, x, z), `${p.id} 上緣穿出屋頂`);
    }
  });
}

// 中小型館的控台：每館都畫得出來（沒被座位擋掉）；眼睛、視線檢查在上面的 OPAQUE 迴圈
for (const id of ["ariake-arena", "asue-arena-osaka", "port-messe-nagoya", "ntsu-arena"]) {
  test(`${id}：控台不壓座位、不擋看台看籠子`, () => {
    const { venue, prod, seats, zStage, big, sold } = setup(id), arch = collectVenueArch({ venue, prod, seats, zStage, big });
    const z = zStage(prod.venues[id].foh.at[1]);
    const desk = arch.fohParts.filter(m => Math.abs(m.elements[14] - z) < 3 && Math.abs(m.elements[12]) < 6 && m.elements[13] < 1.3);
    assert.ok(desk.length >= 7, "控台沒有畫出來");
    const c = prod.cage.at, blocked = blockedRays(desk, sold, [c[0], c[1] + 1.6, zStage(c[2])]);
    assert.equal(blocked.length, 0, `擋到看籠子的視線：${summary(blocked)}`);
  });
}

test("實際椅色：全站 9 座場館都有參考椅色，每張看台椅都對得到有效色碼", () => {
  for (const id of VENUES) {
    const { venue, seats } = setup(id), of = seatColorOf(venue, seats);
    assert.ok(venue.seatColors && of, `${id} 應設定 seatColors`);
    for (const s of seats) {
      const hex = of(s);
      if (s.kind === "floor") assert.equal(hex, null);
      else assert.match(hex || "", /^#[0-9a-f]{6}$/, `${id} ${s.block}-${s.row}-${s.num}`);
    }
  }
});

test("安可跑道台車（venue-fx buildCartTrack）：日產與世運全程避開所有地板席並維持在場地內", () => {
  for (const id of ["kaohsiung-national-stadium", "nissan-stadium"]) {
    const { venue, prod, seats, zStage } = setup(id);
    const floor = seats.filter(s => s.kind === "floor");
    const area = V.area(venue, prod);
    const front = zStage(prod.stage.setback + prod.stage.d);
    const track = buildCartTrack({ venue, seats, front, zBack: area.z1 });
    assert.ok(Number.isFinite(track.total) && track.total > 200, `${id} 跑道長度合理`);
    let minFloorDist = Infinity;
    for (let i = 0; i < 200; i++) {
      const p = track.at(i / 200);
      assert.ok(Number.isFinite(p.x) && Number.isFinite(p.z) && Number.isFinite(p.yaw), `${id} 第 ${i} 點座標有效`);
      assert.ok(V.onFloor(venue, p.x, p.z, 0.5), `${id} 第 ${i} 點 (${p.x.toFixed(1)}, ${p.z.toFixed(1)}) 超出場地邊界`);
      for (const s of floor) {
        const d = Math.hypot(s.x - p.x, s.z - p.z);
        if (d < minFloorDist) minFloorDist = d;
      }
    }
    assert.ok(minFloorDist >= 1.2, `${id} 台車離地板席最近只有 ${minFloorDist.toFixed(2)}m，可能撞入地板席`);
  }
});

test("露天棚頂 openDeg：世運開口內無棚頂、日產全圈封閉", () => {
  for (const id of ["kaohsiung-national-stadium", "nissan-stadium"]) {
    const { venue, prod, seats, zStage, big } = setup(id);
    const arch = collectVenueArch({ venue, prod, seats, zStage, big });
    assert.ok(arch.canopies.length > 0, `${id} 有產生棚頂`);
    const openDeg = venue.shell.canopy.openDeg || 0;
    if (openDeg > 0) {
      for (const m of arch.canopies) {
        const x = m.elements[12], z = m.elements[14];
        const ang = Math.abs(Math.atan2(x, -z)) * 180 / Math.PI;
        assert.ok(ang >= openDeg - 5, `${id} 棚頂 (${x.toFixed(1)}, ${z.toFixed(1)}) 落在開口 ±${openDeg}° 內 (${ang.toFixed(1)}°)`);
      }
    }
  }
});

test("區號牌（signs.js）與場館外殼（shell.js）：9 館皆無 NaN 頂點或無效矩陣", () => {
  const prevDoc = globalThis.document;
  globalThis.document = {
    createElement() {
      return {
        width: 0, height: 0,
        getContext() {
          return {
            fillStyle: "", globalAlpha: 1,
            fillRect() {},
            createImageData(w, h) { return { data: new Uint8ClampedArray(w * h * 4) }; },
            putImageData() {}
          };
        }
      };
    }
  };
  try {
    for (const id of VENUES) {
      const { venue, prod, seats, big } = setup(id);
      const behind = new Set(V.layout(venue, prod).behind || []);
      const signs = placeSigns({ seats, behind, big, openRoof: !!venue.shell.roof.open });
      assert.ok(signs.length > 0, `${id} 應產生區號牌`);
      for (const sg of signs) {
        for (const k of ["x", "y", "z", "w", "h", "yaw"]) {
          assert.ok(Number.isFinite(sg[k]), `${id} sign ${sg.block}.${k} 不是有限數值`);
        }
        assert.ok(sg.w > 0 && sg.h > 0, `${id} sign ${sg.block} 尺寸應為正`);
      }

      const scene = new Scene();
      const ceilingGroup = new Group();
      scene.add(ceilingGroup);
      buildVenueShell({
        scene, venue, big, mobile: false, ceilingGroup,
        roofY: (x, z) => calcRoofY(venue, x, z),
        wallPanelTexture: () => new Texture()
      });
      let meshCount = 0;
      scene.traverse(obj => {
        if (!obj.geometry) return;
        meshCount++;
        const pos = obj.geometry.attributes && obj.geometry.attributes.position;
        if (pos) {
          for (let i = 0; i < pos.array.length; i++) {
            assert.ok(Number.isFinite(pos.array[i]), `${id} shell 頂點 ${i} 為 NaN/Infinity`);
          }
        }
        if (obj.isInstancedMesh && obj.instanceMatrix) {
          const arr = obj.instanceMatrix.array;
          for (let i = 0; i < obj.count * 16; i++) {
            assert.ok(Number.isFinite(arr[i]), `${id} shell instanceMatrix[${i}] 為 NaN/Infinity`);
          }
        }
      });
      assert.ok(meshCount > 0, `${id} shell 應建立幾何物件`);
    }
  } finally {
    if (prevDoc === undefined) delete globalThis.document;
    else globalThis.document = prevDoc;
  }
});

test("臺北大巨蛋建築細節（taipei-details.js）：標竿、包廂、柱列、天花肋樑與護牆皆有限值、不壓到有賣座位的眼睛、不擋看台看籠子", () => {
  const { venue, prod, zStage, sold } = setup("taipei-dome");
  const g = collectTaipeiDetails(venue);
  assert.ok(g, "collectTaipeiDetails 應回傳物件");
  for (const k of ["yellow", "concrete", "ledge", "soffit", "darkMetal", "greenPad", "glass", "warmGlow", "ribbon", "netMesh"]) {
    assert.ok(Array.isArray(g[k]) && g[k].length > 0, `taipei-details.${k} 應有幾何`);
    for (const m of g[k]) for (let i = 0; i < 16; i++) assert.ok(Number.isFinite(m.elements[i]), `${k} 矩陣含 NaN`);
  }
  const solid = [...g.yellow, ...g.concrete, ...g.ledge, ...g.soffit, ...g.darkMetal, ...g.greenPad, ...g.ribbon];
  const hit = [];
  for (const m of solid) {
    const inv = m.clone().invert().elements;
    for (const s of sold) {
      for (const h of [1.15, 1.55]) if (inside(toLocal(inv, s.x, s.y + h, s.z))) hit.push(`${s.block}-${s.row}-${s.num} @${h}`);
    }
  }
  assert.equal(hit.length, 0, `大巨蛋細節不應蓋住座位眼睛：${summary(hit)}`);
  // B1 懸挑天花（soffit）不可擋到任何看台坐姿視線看籠子或主螢幕上緣
  const stand = sold.filter(s => s.kind !== "floor");
  const cage = prod.cage.at, main = V.screens(venue, prod).find(sc => sc.feed === "penlight");
  for (const [name, target] of [["籠子", [cage[0], cage[1] + 1.5, zStage(cage[2])]], ["主螢幕上緣", [main.at[0], main.at[1] + main.h / 2, zStage(main.at[2])]]]) {
    const blocked = blockedRays(g.soffit, stand, target).filter(s => s.endsWith("@1.15"));
    assert.equal(blocked.length, 0, `B1 懸挑天花擋到${name}：${summary(blocked)}`);
  }
});

test("Ado 3D 剪影模型（ado-model.js）：符合 1.62m 真實舞台身高（157cm＋5cm 舞台靴）、腳底貼地且頂點皆有限值", () => {
  const U = { uHit: { value: 0 }, uRaise: { value: 0 }, uFireK: { value: 0 }, uHouse: { value: 0 }, uWarmHeat: { value: 0 }, uBlackout: { value: 0 }, uHdr: { value: 0 } };
  const model = createAdoModel({ U, rimColU: { value: new Color("#5fd4ff") }, reduce: false });
  model.group.updateMatrixWorld(true);
  const box = new Box3().setFromObject(model.group);
  assert.ok(Math.abs(box.min.y) < 0.02, `腳底應精準貼地 y≈0，實際 ${box.min.y.toFixed(3)}`);
  const h = box.max.y - box.min.y;
  assert.ok(Math.abs(h - ADO_STAGE_HEIGHT) < 0.06, `舞台身高應約 ${ADO_STAGE_HEIGHT}m，實際 ${h.toFixed(3)}m`);
  let verts = 0;
  model.group.traverse(o => {
    const p = o.geometry && o.geometry.attributes && o.geometry.attributes.position;
    if (!p) return;
    verts += p.count;
    for (let i = 0; i < p.array.length; i++) assert.ok(Number.isFinite(p.array[i]), `Ado 模型頂點 ${i} 含 NaN`);
  });
  assert.ok(verts > 300, `Ado 3D 模型應具足夠立體網格精度，實際 ${verts} 頂點`);
  // 驗證高潮演唱動畫不產生 NaN
  for (let i = 0; i < 30; i++) model.update(i * 0.1, { playing: true, hit: 0.7, raise: 1, jump: 0.16, swing: i * 0.25, cue: "sing", climax: true }, true);
  model.group.updateMatrixWorld(true);
  const b2 = new Box3().setFromObject(model.group);
  assert.ok(Number.isFinite(b2.min.y) && Number.isFinite(b2.max.y) && b2.min.y >= -0.02);
});

test("東京巨蛋建築細節（tokyo-details.js）：外野 4.24m 深綠牆、黃色標竿、VIP 玻璃包廂與 2F 飾帶皆有限值且不壓到任何座位眼睛或擋住籠子視線", () => {
  const { venue, prod, zStage, sold } = setup("tokyo-dome");
  const g = collectTokyoDetails(venue);
  for (const k of ["greenPad", "yellow", "poleWing", "backscreen", "fascia", "suiteFrame", "suiteGlass", "suiteGlow", "concrete", "netPosts"]) {
    assert.ok(Array.isArray(g[k]) && g[k].length > 0, `tokyo-details.${k} 應有幾何`);
    for (const m of g[k]) for (let i = 0; i < 16; i++) assert.ok(Number.isFinite(m.elements[i]), `${k} 矩陣含 NaN`);
  }
  const solid = [...g.greenPad, ...g.backscreen, ...g.fascia, ...g.suiteFrame, ...g.concrete];
  const hit = [];
  for (const m of solid) {
    const inv = m.clone().invert().elements;
    for (const s of sold) {
      for (const h of [1.15, 1.55]) if (inside(toLocal(inv, s.x, s.y + h, s.z))) hit.push(`${s.block}-${s.row}-${s.num} @${h}`);
    }
  }
  assert.equal(hit.length, 0, `東京巨蛋細節不應蓋住任何座位眼睛：${summary(hit)}`);
  // 外野牆、飾帶、休息區與包廂皆不可擋到看台任何座位看 Ado 籠子的視線
  const stand = sold.filter(s => s.kind !== "floor");
  const cage = prod.cage.at;
  const blocked = blockedRays(solid, stand, [cage[0], cage[1] + 1.5, zStage(cage[2])]);
  assert.equal(blocked.length, 0, `東京巨蛋細節不應擋到看台看籠子：${summary(blocked)}`);
  // 低矮 2.1m 室內控台（foh）亦不可擋到本壘後方任何看台（如 A25）看籠子
  const arch = collectVenueArch({ venue, seats: sold, prod, zStage, big: Math.max(1, venue.shell.walls.x / 57) });
  const fohBlocked = blockedRays(arch.fohParts, stand, [cage[0], cage[1] + 1.5, zStage(cage[2])]);
  assert.equal(fohBlocked.length, 0, `東京巨蛋室內控台不應擋到看台看籠子：${summary(fohBlocked)}`);
});

test("京瓷巨蛋建築細節（kyocera-details.js）：外野 4.2m 深藍牆、黃色標竿、6F–8F ビスタルーム包廂、3F／5F 飾帶與開放式控台皆有限值且不壓座位眼睛或擋住籠子視線", () => {
  const { venue, prod, zStage, sold } = setup("kyocera-dome-osaka");
  const g = collectKyoceraDetails(venue);
  for (const k of ["bluePad", "yellow", "poleWing", "backscreen", "fascia", "suiteFrame", "suiteGlass", "suiteGlow", "concrete", "netPosts"]) {
    assert.ok(Array.isArray(g[k]) && g[k].length > 0, `kyocera-details.${k} 應有幾何`);
    for (const m of g[k]) for (let i = 0; i < 16; i++) assert.ok(Number.isFinite(m.elements[i]), `${k} 矩陣含 NaN`);
  }
  const solid = [...g.bluePad, ...g.backscreen, ...g.fascia, ...g.suiteFrame, ...g.concrete];
  const hit = [];
  for (const m of solid) {
    const inv = m.clone().invert().elements;
    for (const s of sold) {
      for (const h of [1.15, 1.55]) if (inside(toLocal(inv, s.x, s.y + h, s.z))) hit.push(`${s.block}-${s.row}-${s.num} @${h}`);
    }
  }
  assert.equal(hit.length, 0, `京瓷巨蛋細節不應蓋住任何座位眼睛：${summary(hit)}`);
  const stand = sold.filter(s => s.kind !== "floor");
  const cage = prod.cage.at;
  const blocked = blockedRays(solid, stand, [cage[0], cage[1] + 1.5, zStage(cage[2])]);
  assert.equal(blocked.length, 0, `京瓷巨蛋細節不應擋到看台看籠子：${summary(blocked)}`);
  const arch = collectVenueArch({ venue, seats: sold, prod, zStage, big: Math.max(1, venue.shell.walls.x / 57) });
  const fohBlocked = blockedRays(arch.fohParts, stand, [cage[0], cage[1] + 1.5, zStage(cage[2])]);
  assert.equal(fohBlocked.length, 0, `京瓷巨蛋開放式控台不應擋到看台看籠子：${summary(fohBlocked)}`);
});

test("林口體育館建築細節（ntsu-details.js）：48 根 V 型 SRC 柱、PC 拉力環樑、黃橙藍分色帶、舞台黑幕與中央懸吊喇叭皆有限值且不壓座位眼睛或擋住籠子視線", () => {
  const { venue, prod, zStage, sold } = setup("ntsu-arena");
  const g = collectNtsuDetails(venue);
  for (const k of ["vCols", "clerestory", "bandY", "bandO", "bandL", "blackDrape", "rigDark", "rigGlow"]) {
    assert.ok(Array.isArray(g[k]) && g[k].length > 0, `ntsu-details.${k} 應有幾何`);
    for (const m of g[k]) for (let i = 0; i < 16; i++) assert.ok(Number.isFinite(m.elements[i]), `${k} 矩陣含 NaN`);
  }
  const solid = [...g.vCols, ...g.bandY, ...g.bandO, ...g.bandL, ...g.blackDrape, ...g.rigDark];
  const hit = [];
  for (const m of solid) {
    const inv = m.clone().invert().elements;
    for (const s of sold) {
      for (const h of [1.15, 1.55]) if (inside(toLocal(inv, s.x, s.y + h, s.z))) hit.push(`${s.block}-${s.row}-${s.num} @${h}`);
    }
  }
  assert.equal(hit.length, 0, `林口體育館細節不應蓋住任何座位眼睛：${summary(hit)}`);
  const stand = sold.filter(s => s.kind !== "floor");
  const cage = prod.cage.at;
  const blocked = blockedRays(solid, stand, [cage[0], cage[1] + 1.5, zStage(cage[2])]);
  assert.equal(blocked.length, 0, `林口體育館細節不應擋到看台看籠子：${summary(blocked)}`);
});

test("日產體育場建築細節（nissan-details.js）：南北 22.5×9.0m 大螢幕、全周 580 灯照明帶、西側 VIP／記者席、2F 飾帶與開放式控台皆有限值且不壓座位或擋視線", () => {
  const { venue, prod, zStage, sold } = setup("nissan-stadium");
  const g = collectNissanDetails(venue);
  for (const k of ["boardFrame", "boardFace", "lightHousing", "lightGlow", "vipFrame", "vipGlass", "vipGlow", "fascia", "ribbon"]) {
    assert.ok(Array.isArray(g[k]) && g[k].length > 0, `nissan-details.${k} 應有幾何`);
    for (const m of g[k]) for (let i = 0; i < 16; i++) assert.ok(Number.isFinite(m.elements[i]), `${k} 矩陣含 NaN`);
  }
  const solid = [...g.boardFrame, ...g.lightHousing, ...g.vipFrame, ...g.fascia];
  const hit = [];
  for (const m of solid) {
    const inv = m.clone().invert().elements;
    for (const s of sold) {
      for (const h of [1.15, 1.55]) if (inside(toLocal(inv, s.x, s.y + h, s.z))) hit.push(`${s.block}-${s.row}-${s.num} @${h}`);
    }
  }
  assert.equal(hit.length, 0, `日產體育場細節不應蓋住任何座位眼睛：${summary(hit)}`);
  const stand = sold.filter(s => s.kind !== "floor");
  const cage = prod.cage.at;
  const blocked = blockedRays(solid, stand, [cage[0], cage[1] + 1.5, zStage(cage[2])]);
  assert.equal(blocked.length, 0, `日產體育場細節不應擋到看台看籠子：${summary(blocked)}`);
  const arch = collectVenueArch({ venue, seats: sold, prod, zStage, big: Math.max(1, venue.shell.walls.x / 57) });
  const fohBlocked = blockedRays(arch.fohParts, stand, [cage[0], cage[1] + 1.5, zStage(cage[2])]);
  assert.equal(fohBlocked.length, 0, `日產體育場開放式控台不應擋到看台看籠子：${summary(fohBlocked)}`);
});

test("2027 巡演三館建築細節（tour2027-details.js）：有明・Asue 大阪・Port Messe 名古屋皆有限值且不壓任何座位眼睛或擋住籠子視線", () => {
  const cases = [
    ["ariake-arena", collectAriakeDetails, ["bezel", "ribbon", "cedar", "concrete", "cornerWall", "upperWall", "vipFrame", "vipGlass", "vipGlow", "lightGlow"], ["bezel", "ribbon", "cedar", "concrete", "cornerWall", "upperWall", "vipFrame"]],
    ["asue-arena-osaka", collectAsueDetails, ["catwalk", "lightGlow", "concrete", "boardFrame", "boardFace", "vipGlass", "vipGlow"], ["catwalk", "concrete", "boardFrame"]],
    ["port-messe-nagoya", collectNagoyaDetails, ["steel", "lightGlow", "cedar", "doorDark", "doorGlow", "blackDrape"], ["steel", "cedar", "blackDrape"]]
  ];
  for (const [id, collectFn, allKeys, solidKeys] of cases) {
    const { prod, zStage, sold } = setup(id);
    const g = collectFn();
    for (const k of allKeys) {
      assert.ok(Array.isArray(g[k]) && g[k].length > 0, `${id}.${k} 應有幾何`);
      for (const m of g[k]) for (let i = 0; i < 16; i++) assert.ok(Number.isFinite(m.elements[i]), `${id}.${k} 矩陣含 NaN`);
    }
    const solid = solidKeys.flatMap(k => g[k]);
    const hit = [];
    for (const m of solid) {
      const inv = m.clone().invert().elements;
      for (const s of sold) for (const h of [1.15, 1.55]) if (inside(toLocal(inv, s.x, s.y + h, s.z))) hit.push(`${s.block}-${s.row}-${s.num}@${h}`);
    }
    assert.equal(hit.length, 0, `${id} 建築細節不應蓋住任何座位眼睛：${summary(hit)}`);
    const stand = sold.filter(s => s.kind !== "floor");
    const cage = prod.cage.at;
    const blocked = blockedRays(solid, stand, [cage[0], cage[1] + 1.5, zStage(cage[2])]);
    assert.equal(blocked.length, 0, `${id} 建築細節不應擋到看台看籠子：${summary(blocked)}`);
  }
});

test("第一人稱手燈（immersion.js）：跟著 uPal[uColIdx] 多色變換並綁定 uBright", () => {
  const scene = new Scene(), camera = new PerspectiveCamera(60, 1, 0.2, 200);
  const U = createUniforms();
  setPenUniforms(U, ["#ff2244", "#22ee66", "#3366ff"]);
  const imm = createImmersion({
    scene, camera, U,
    st: { w: 28, h: 1.8, d: 14, setback: 2 },
    front: -22, trussY: 18, zBack: 38,
    venue: { floor: { w: 54, d: 76 }, shell: { walls: { x: 57, z: 62 } } },
    reduce: true
  });
  U.uColIdx.value = 0;
  U.uBright.value = 1;
  imm.update(0.016, true, { t: 1, swing: 1, hit: 0, raise: 0.35 }, { house: 0, mode: "seat", cmp: null, pr: 1, light: { blinderThermal: 0, strobe: 0, back: 0 } });
  assert.equal(imm.state().penlight, true);
  assert.equal(imm.state().penlightColor, "#ff2244", "第 0 色應為紅");

  U.uColIdx.value = 1;
  U.uBright.value = 0.5;
  imm.update(0.016, true, { t: 2, swing: 2, hit: 0, raise: 0.35 }, { house: 0, mode: "seat", cmp: null, pr: 1, light: { blinderThermal: 0, strobe: 0, back: 0 } });
  assert.equal(imm.state().penlightColor, "#22ee66", "換到第 1 色應同步切為綠（不再卡死第一色）");

  U.uColIdx.value = 2;
  imm.update(0.016, true, { t: 3, swing: 3, hit: 0, raise: 0.35 }, { house: 0, mode: "seat", cmp: null, pr: 1, light: { blinderThermal: 0, strobe: 0, back: 0 } });
  assert.equal(imm.state().penlightColor, "#3366ff", "換到第 2 色應同步切為藍");

  let foundBrightUniform = false;
  camera.traverse(o => {
    if (o.material && o.material.uniforms && o.material.uniforms.uBright === U.uBright) foundBrightUniform = true;
  });
  assert.equal(foundBrightUniform, true, "燈管材質應共用 U.uBright 以同步抒情段亮度");
});
