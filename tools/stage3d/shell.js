// 場館外殼（九館共用）：外牆、屋頂面、屋頂鋼構、頂棚燈；露天場館只有夜空星點。
// 形狀全部讀 venue.shell（plan 平面、roof 屋頂曲面、structure 鋼構、finish 材質），沒有各館專用的著色器。
//   外牆、星點加進 scene；屋頂面、鋼構、燈加進 ceilingGroup（俯瞰時整組隱藏）
//   圖層：外牆在第 0 層；屋頂那組和星點在第 4 層（觀眾鏡頭 IMAG 不拍）
//   每館最多 4 個 draw call、8k 三角形；全部關掉 raycast，不擋座位點選
//   計分板、環帶另外在 boards.js
import {
  BackSide, BoxGeometry, BufferGeometry, CanvasTexture, CylinderGeometry, DoubleSide, Float32BufferAttribute, FrontSide,
  InstancedMesh, Matrix4, Mesh, MeshBasicMaterial, MeshLambertMaterial, MeshStandardMaterial, PlaneGeometry,
  Points, PointsMaterial, Quaternion, RepeatWrapping, SRGBColorSpace, Vector3
} from "three";
import { roofY as venueRoofY } from "./roof.js";

const noRay = () => {};
const CEILING_LAYER = 4;
const SKIN = 0.25;                                        // 屋頂面比 roofY 高一點，鋼構和燈才不會穿進去
const UP = new Vector3(0, 1, 0), FORWARD = new Vector3(0, 0, 1);

// roofY 是已經綁好場館的 (x, z) => y；沒傳就用 roof.js 的算
// 回傳 lightsMat：頂棚燈的材質，開演時由 updateShow 調 opacity 熄燈（露天或沒有燈是 null）
export function buildVenueShell({ scene, venue, roofY = (x, z) => venueRoofY(venue, x, z), big = 1, mobile = false, ceilingGroup, wallPanelTexture }) {
  const shell = venue.shell || {};
  const roof = shell.roof || {};
  if (roof.open) { scene.add(starfield(big, mobile)); return { lightsMat: null }; }

  const wx = shell.walls.x, wz = shell.walls.z;
  const plan = shell.plan || { shape: "rect" };
  const struct = shell.structure || { type: "none" };
  const finish = shell.finish || {};
  const ctx = {
    wx, wz, roof, plan, struct, finish, big,
    center: plan.center || [0, 0],
    profile: roof.profile || (roof.k ? "paraboloid" : "flat"),
    depth: struct.depth || 2.4,
    yAt: roofY
  };

  const wall = buildWall(ctx, wallPanelTexture());
  wall.raycast = noRay;
  scene.add(wall);

  const steel = [], lights = [];
  if (struct.type === "trusses") (ctx.profile === "flat" ? warrenTrusses : curvedTrusses)(ctx, steel, lights);
  else if (struct.type === "trigrid") trigrid(ctx, steel, lights);
  else if (struct.type === "crossed") crossedRibs(ctx, steel, lights);
  else if (struct.type === "rings") superRing(ctx, steel, lights);
  else {
    lightRing(ctx, lights, 12, plan.r * 0.35);
    lightRing(ctx, lights, 18, plan.r * 0.68);
  }

  const lightsMat = lights.length ? new MeshBasicMaterial({ color: "#fff4e0", transparent: true, opacity: 0.92 }) : null;
  const meshes = [
    buildRoof(ctx),
    // 屋頂鋼構採金屬 PBR（接雙態 PMREM 反光與舞台光高光，0 額外 draw call）
    instanced(strutGeometry(), new MeshStandardMaterial({ color: struct.color || "#626873", roughness: 0.44, metalness: 0.62, envMapIntensity: 0.9 }), steel),
    instanced(new CylinderGeometry(0.5, 0.5, 1, 12), lightsMat, lights)
  ];
  for (const mesh of meshes) {
    if (!mesh) continue;
    mesh.raycast = noRay;
    mesh.layers.set(CEILING_LAYER);
    ceilingGroup.add(mesh);
  }
  return { lightsMat };
}

// ── 露天：夜空星點 ──
function starfield(big, mobile) {
  const pts = [], R = 210 * big;
  for (let i = 0; i < (mobile ? 180 : 320); i++) {
    const a = Math.sin(i * 12.9898) * 43758.5453, b = Math.sin(i * 78.233) * 43758.5453;
    const th = (a - Math.floor(a)) * Math.PI * 2, ph = 0.14 + (b - Math.floor(b)) * 0.42;
    pts.push(Math.cos(th) * Math.cos(ph) * R, Math.sin(ph) * R + 20, Math.sin(th) * Math.cos(ph) * R);
  }
  const geo = new BufferGeometry();
  geo.setAttribute("position", new Float32BufferAttribute(pts, 3));
  const stars = new Points(geo, new PointsMaterial({ color: "#cfdcf5", size: 1.4 * big, transparent: true, opacity: 0.55, fog: false }));
  stars.raycast = noRay;
  stars.layers.set(CEILING_LAYER);
  return stars;
}

// ── 外牆：只畫朝內那一面；一定高過屋頂面，接縫才不會漏光 ──
function buildWall({ wx, wz, plan, struct, finish, roof, center: [cx, cz], profile, depth, yAt }, tex) {
  const circle = plan.shape === "circle", r = plan.r;
  let h;
  if (circle) h = Math.max(yAt(cx, cz), yAt(cx + r, cz), yAt(cx, cz + r)) + 1.5;
  else {
    h = Math.max(yAt(wx, wz), yAt(0, 0), yAt(wx, 0), yAt(0, wz)) + 1.2;
    // 桁架在淨高線上面：屋頂面又更高，牆要包到那裡
    if (struct.side === "above" && (struct.depth || profile === "flat")) h = Math.max(h, roof.y0 + depth + 1.2);
  }
  tex.repeat.set(
    circle ? Math.max(12, Math.round((2 * Math.PI * r) / 14)) : Math.max(6, Math.round(wx / 6)),
    Math.max(3, Math.round(h / 8))
  );
  const mesh = new Mesh(
    circle ? new CylinderGeometry(r, r, h, 64, 1, true) : new BoxGeometry(wx * 2, h, wz * 2),
    new MeshStandardMaterial({
      color: circle && finish.wall === "concrete" ? "#56585e" : "#4a4c52",
      map: tex, roughness: 0.9, metalness: 0.05, side: BackSide
    })
  );
  mesh.position.set(circle ? cx : 0, h / 2 - 0.05, circle ? cz : 0);
  return mesh;
}

// 圓頂底色。membrane 白色膜、super-ring 深色屋頂襯著淺色圓環、lattice 深色屋頂襯著淺色鋼管
const CAP_COLOR = { concrete: "#7a7e86", steel: "#454a54", membrane: "#d3dae4", "super-ring": "#666b72", lattice: "#2b2e34" };

// ── 屋頂面：正面朝下（FrontSide），從上面看會被剔除 ──
function buildRoof({ wx, wz, plan, struct, finish, roof, center, profile, depth, yAt }) {
  if (profile === "cap") {
    const color = CAP_COLOR[finish.roof] || "#646874", rings = struct.type === "rings";
    const isMembrane = finish.roof === "membrane";
    // 圓頂採物理粗糙度：PTFE 氣膜微緞面（0.64）、鋼板／混凝土霧面（0.82），接住場館 PMREM 與舞台反光
    const mat = new MeshStandardMaterial({
      color, vertexColors: true,
      roughness: isMembrane ? 0.64 : (finish.roof === "steel" || finish.roof === "lattice" ? 0.62 : 0.84),
      metalness: finish.roof === "steel" || finish.roof === "lattice" ? 0.25 : 0.02,
      envMapIntensity: 0.78,
      side: rings ? DoubleSide : FrontSide
    });
    const geo = capGeometry(center, plan.r + 0.5, yAt, rings ? (pos, col, idx) => ringBands({ plan, center, yAt }, pos, col, idx) : null);
    if (isMembrane) {
      // 貼圖的格線對齊鋼索（crossedRibs 的兩個方向），一格一片膜
      const { pitch, offset } = ribGrid(plan, struct), p = geo.attributes.position, uv = [];
      for (let i = 0; i < p.count; i++) {
        const dx = p.getX(i) - center[0], dz = p.getZ(i) - center[1];
        uv.push((dx + dz) * Math.SQRT1_2 / pitch - offset, (dz - dx) * Math.SQRT1_2 / pitch - offset);
      }
      geo.setAttribute("uv", new Float32BufferAttribute(uv, 2));
      mat.map = membraneTexture();
    }
    return new Mesh(geo, mat);
  }
  const flat = profile === "flat", div = flat ? 2 : 28;
  const geo = new PlaneGeometry(wx * 2, wz * 2, div, div);
  geo.rotateX(Math.PI / 2);                               // 法線 +Z → -Y
  if (flat) {
    const mesh = new Mesh(geo, new MeshStandardMaterial({ color: "#42464e", roughness: 0.86, metalness: 0.08, envMapIntensity: 0.75, side: FrontSide }));
    mesh.position.y = roof.y0 + (struct.side === "above" ? depth : 0) + 0.15;
    return mesh;
  }
  const pos = geo.attributes.position;
  for (let i = 0; i < pos.count; i++) pos.setY(i, yAt(pos.getX(i), pos.getZ(i)) + SKIN);
  geo.computeVertexNormals();
  if (finish.roof !== "timber-louver") return new Mesh(geo, new MeshStandardMaterial({ color: "#42464e", roughness: 0.84, metalness: 0.08, envMapIntensity: 0.75, side: FrontSide }));
  const map = timberLouverTexture();
  map.repeat.set(Math.max(4, Math.round(wx / 14)), Math.max(4, Math.round(wz / 10)));
  return new Mesh(geo, new MeshStandardMaterial({ color: "#c4b4a0", map, roughness: 0.76, metalness: 0.0, envMapIntensity: 0.72, side: FrontSide }));
}

// 圓頂：中心一點＋同心圓環；頂點色由中央往牆邊漸暗（假 AO）
// extra：同一個 mesh 再多畫的東西（京瓷的圓環），往 pos／col／idx 後面加
function capGeometry([cx, cz], radius, yAt, extra) {
  const seg = 48, rings = 10, pos = [], col = [], idx = [];
  const vertex = (x, z, ri) => {
    pos.push(x, yAt(x, z) + SKIN, z);
    const k = 1.05 - 0.33 * (ri / rings);
    col.push(k, k, k);
  };
  vertex(cx, cz, 0);
  for (let ri = 1; ri <= rings; ri++) for (let s = 0; s < seg; s++) {
    const a = (s / seg) * Math.PI * 2, r = (radius * ri) / rings;
    vertex(cx + Math.cos(a) * r, cz + Math.sin(a) * r, ri);
  }
  const at = (ri, s) => (ri ? 1 + (ri - 1) * seg + (s % seg) : 0);
  for (let ri = 0; ri < rings; ri++) for (let s = 0; s < seg; s++) {
    const a = at(ri, s), b = at(ri + 1, s), c = at(ri + 1, s + 1), d = at(ri, s + 1);
    idx.push(a, b, c);                                    // 內 → 外 → 順著角度：法線朝下
    if (ri) idx.push(a, c, d);
  }
  if (extra) extra(pos, col, idx);
  const geo = new BufferGeometry();
  geo.setAttribute("position", new Float32BufferAttribute(pos, 3));
  geo.setAttribute("color", new Float32BufferAttribute(col, 3));
  geo.setIndex(idx);
  geo.computeVertexNormals();
  return geo;
}

// 膜屋頂的一格：四邊（鋼索的位置）暗、中間鼓起來比較亮，中間各一道淡淡的膜片接縫
function membraneTexture() {
  const n = 128, c = document.createElement("canvas");
  c.width = c.height = n;
  const g = c.getContext("2d"), img = g.createImageData(n, n);
  for (let y = 0; y < n; y++) for (let x = 0; x < n; x++) {
    const u = Math.min(x, n - 1 - x) / (n / 2), v = Math.min(y, n - 1 - y) / (n / 2);
    const puff = 1 - 0.17 * Math.pow(1 - u, 4) - 0.17 * Math.pow(1 - v, 4);
    const seam = Math.abs(x - n / 2) < 1 || Math.abs(y - n / 2) < 1 ? 0.95 : 1;
    const k = Math.round(255 * puff * seam), o = (y * n + x) * 4;
    img.data[o] = k; img.data[o + 1] = k; img.data[o + 2] = Math.round(k * 0.985); img.data[o + 3] = 255;
  }
  g.putImageData(img, 0, 0);
  const tex = new CanvasTexture(c);
  tex.wrapS = tex.wrapT = RepeatWrapping;
  tex.colorSpace = SRGBColorSpace;
  tex.anisotropy = 4;
  return tex;
}

// 杉木格柵天花：沿 X 的木條＋深色吸音縫，再疊兩道橫向貓道暗帶（四邊可無縫重複）
function timberLouverTexture() {
  const c = document.createElement("canvas");
  c.width = c.height = 256;
  const g = c.getContext("2d");
  g.fillStyle = "#2d2722";
  g.fillRect(0, 0, 256, 256);
  const dark = [140, 114, 88], light = [164, 136, 106];   // #8c7258 – #a4886a
  for (let i = 0; i < 32; i++) {
    const n = Math.sin((i + 1) * 12.9898) * 43758.5453, t = n - Math.floor(n);
    g.fillStyle = `rgb(${dark.map((v, k) => Math.round(v + (light[k] - v) * t)).join(",")})`;
    g.fillRect(0, i * 8 + 1, 256, 6);
  }
  g.fillStyle = "#1e2026";
  g.globalAlpha = 0.5;
  for (const x of [0, 126, 254]) g.fillRect(x, 0, x === 126 ? 4 : 2, 256);
  g.globalAlpha = 1;
  const tex = new CanvasTexture(c);
  tex.wrapS = tex.wrapT = RepeatWrapping;
  tex.colorSpace = SRGBColorSpace;
  tex.anisotropy = 4;
  return tex;
}

// ── 鋼構與燈的零件 ──
// 單位方塊拿掉前後兩個端面（BoxGeometry 的最後兩組索引）：端面都埋在節點裡看不到，每根 12 → 8 個三角形
function strutGeometry() {
  const geo = new BoxGeometry(1, 1, 1);
  geo.setIndex(Array.from(geo.index.array).slice(0, 24));
  geo.clearGroups();
  return geo;
}

function instanced(geo, mat, matrices) {
  if (!matrices.length) return null;
  const mesh = new InstancedMesh(geo, mat, matrices.length);
  matrices.forEach((m, i) => mesh.setMatrixAt(i, m));
  return mesh;
}

// p0 → p1 的一根桿件；thickX 是水平寬、thickY 是垂直高
function pushSegment(arr, p0, p1, thickX, thickY) {
  const a = new Vector3(...p0), b = new Vector3(...p1);
  const dir = b.clone().sub(a), len = dir.length();
  if (len < 1e-4) return;
  dir.divideScalar(len);
  if (dir.z < 0) dir.negate();                            // 方塊前後對稱：避開 180° 反轉造成的歪斜
  arr.push(new Matrix4().compose(a.add(b).multiplyScalar(0.5), new Quaternion().setFromUnitVectors(FORWARD, dir), new Vector3(thickX, thickY, len)));
}

// 一片圓燈：貼著屋頂的斜度擺，邊緣才不會插進屋頂面
function pushLight(arr, yAt, x, z, dy, d) {
  const e = 0.5;
  const n = new Vector3((yAt(x - e, z) - yAt(x + e, z)) / (2 * e), 1, (yAt(x, z - e) - yAt(x, z + e)) / (2 * e)).normalize();
  arr.push(new Matrix4().compose(new Vector3(x, yAt(x, z) + dy, z), new Quaternion().setFromUnitVectors(UP, n), new Vector3(d, 0.08, d)));
}

function lightRing({ center: [cx, cz], yAt, big }, lights, n, r) {
  for (let i = 0; i < n; i++) {
    const a = ((i + 0.5) / n) * Math.PI * 2;
    pushLight(lights, yAt, cx + Math.cos(a) * r, cz + Math.sin(a) * r, -0.15, 0.9 * big);
  }
}

// ── 有明：東西向主桁架沿著內凹屋頂；下弦在格柵天花下面，上弦藏在天花上面 ──
function curvedTrusses({ wx, wz, struct, big, yAt }, steel, lights) {
  const count = struct.count || 22, bays = 8, half = wx - 0.6;
  for (let i = 0; i < count; i++) {
    const z = -wz + 3 + ((wz * 2 - 6) * i) / (count - 1);
    const node = (j, dy) => { const x = -half + (half * 2 * j) / bays; return [x, yAt(x, z) + dy, z]; };
    for (let j = 0; j <= bays; j++) {
      pushSegment(steel, node(j, -0.25), node(j, 0.9), 0.2, 0.2);
      if (j === bays) break;
      pushSegment(steel, node(j, -0.25), node(j + 1, -0.25), 0.34, 0.16);
      pushSegment(steel, node(j, 0.9), node(j + 1, 0.9), 0.3, 0.16);
    }
    if (i % 3 === 1) for (let k = -2; k <= 2; k++) pushLight(lights, yAt, (k / 2) * wx * 0.74, z, -0.32, 0.9 * big);
  }
}

// ── 名古屋：平屋頂華倫桁架；下弦底面就是淨高線 roof.y0，上弦在 y0 + depth ──
function warrenTrusses({ wx, wz, roof, struct, depth, big, yAt }, steel, lights) {
  const count = struct.count || 16, bays = 8, half = wx - 0.5, t = 0.24;
  const bottom = roof.y0 + t / 2, top = roof.y0 + depth;
  for (let i = 0; i < count; i++) {
    const z = -wz + 6 + ((wz * 2 - 12) * i) / (count - 1);
    const node = (j, y) => [-half + (half * 2 * j) / bays, y, z];
    for (let j = 0; j <= bays; j++) {
      pushSegment(steel, node(j, bottom), node(j, top), 0.14, 0.14);
      if (j === bays) break;
      pushSegment(steel, node(j, bottom), node(j + 1, bottom), t, t);
      pushSegment(steel, node(j, top), node(j + 1, top), t, t);
      const rise = j % 2 === 0;
      pushSegment(steel, node(j, rise ? bottom : top), node(j + 1, rise ? top : bottom), 0.16, 0.16);
    }
    // 高天井燈 6 × 8：掛在每隔一榀桁架的下弦底下
    if (i % 2 === 0) for (let k = 0; k < 6; k++) pushLight(lights, yAt, wx * (-0.85 + 0.34 * k), z, -0.04, 1.1 * big);
  }
}

// ── 林口：球面三角網架＝環向圈＋徑向桿＋交錯斜桿；最內圈本來就是三角形，不用斜桿 ──
function trigrid({ plan, struct, center: [cx, cz], yAt, big }, steel, lights) {
  const rings = struct.rings || 5, seg = struct.segments || 24, R = plan.r - 0.4, t = 0.2;
  const node = (ri, s) => {
    const a = (s / seg) * Math.PI * 2, r = (R * ri) / rings;
    const x = cx + Math.cos(a) * r, z = cz + Math.sin(a) * r;
    return [x, yAt(x, z) - 0.35, z];
  };
  for (let ri = 1; ri <= rings; ri++) for (let s = 0; s < seg; s++) {
    pushSegment(steel, node(ri, s), node(ri, s + 1), t, t);
    pushSegment(steel, node(ri - 1, s), node(ri, s), t, t);
    if (ri === 1) continue;
    const flip = (ri + s) % 2;
    pushSegment(steel, node(ri - 1, s + flip), node(ri, s + 1 - flip), t * 0.8, t * 0.8);
  }
  // 燈放在兩圈環向桿中間，不跟桿件重疊
  lightRing({ center: [cx, cz], yAt, big }, lights, 8, (R * 1.5) / rings);
  lightRing({ center: [cx, cz], yAt, big }, lights, 24, (R * (rings - 1.5)) / rings);
}

// ── 東京（鋼索）、臺北（鋼管）：兩個斜 45° 方向的平行線交叉成菱形格，貼著屋頂面走 ──
//   struct.count：兩個方向加起來幾條，平均分在屋頂上；struct.thick：粗細
function ribGrid(plan, struct) {
  const n = Math.round(struct.count / 2), pitch = (plan.r * 2) / (n + 1);
  return { n, pitch, offset: ((n - 1) / 2) % 1 };         // 第 i 條離圓心 (i - (n-1)/2) × pitch
}
function crossedRibs({ plan, struct, center: [cx, cz], yAt, big }, steel, lights) {
  const { n, pitch } = ribGrid(plan, struct), R = plan.r - 0.4, t = struct.thick, k = Math.SQRT1_2;
  for (let i = 0; i < n; i++) {
    const off = (i - (n - 1) / 2) * pitch, half = Math.sqrt(R * R - off * off);
    // 節點放在跟另一個方向的交點，兩端收在圓周上；兩個方向的節點同一個高度才會接在一起
    const ts = [-half];
    for (let j = 0; j < n; j++) { const v = (j - (n - 1) / 2) * pitch; if (Math.abs(v) < half - 0.5) ts.push(v); }
    ts.push(half);
    for (const flip of [1, -1]) {
      const node = v => {
        // flip 1：off 沿著 (1, 1)、線沿著 (-1, 1)；flip -1 反過來
        const x = cx + (flip > 0 ? off - v : v - off) * k, z = cz + (off + v) * k;
        return [x, yAt(x, z) + SKIN - t / 2, z];
      };
      for (let j = 1; j < ts.length; j++) pushSegment(steel, node(ts[j - 1]), node(ts[j]), t, t);
    }
  }
  lightRing({ center: [cx, cz], yAt: (x, z) => yAt(x, z) - t, big }, lights, 36, plan.r * 0.94);
}

// ── 京瓷：6 圈圓環＋中央圓盤（スーパーリング），環跟環之間、最外圈到牆邊露出桁架 ──
//   環的直徑沒有來源，照場內照片的比例推估；RING_BANDS 是 [內緣, 外緣] ÷ 館體半徑
const RING_BANDS = [[0.24, 0.3], [0.3, 0.36], [0.405, 0.465], [0.465, 0.525], [0.565, 0.63], [0.63, 0.695]];
const RING_DISC = 0.21, RING_SEG = 48;
function ringBands({ plan, center: [cx, cz], yAt }, pos, col, idx) {
  const y = r => yAt(cx + r, cz);
  // 底色是屋頂的灰（CAP_COLOR）：頂點色大於 1 把環提亮成淺灰白
  const band = (r0, y0, r1, y1, k0, k1) => {
    const base = pos.length / 3;
    for (let s = 0; s < RING_SEG; s++) {
      const a = (s / RING_SEG) * Math.PI * 2, c = Math.cos(a), d = Math.sin(a);
      pos.push(cx + c * r0, y0, cz + d * r0, cx + c * r1, y1, cz + d * r1);
      col.push(k0, k0, k0, k1, k1, k1);
    }
    for (let s = 0; s < RING_SEG; s++) {
      const a = base + s * 2, b = a + 1, n = (s + 1) % RING_SEG, d = base + n * 2, c = d + 1;
      idx.push(a, b, c, a, c, d);
    }
  };
  const L = 2.9;
  for (const [f0, f1] of RING_BANDS) {
    const r0 = f0 * plan.r, r1 = f1 * plan.r, low = y(r1) - 0.45, high = low + (y(r0) - y(r1)) * 0.45;
    band(r0, high, r1, low, L * 0.82, L);
    band(r0, y(r0) + SKIN, r0, high, L * 0.3, L * 0.55);  // 內側立面：階梯的陰影
    band(r1, low, r1, y(r1) + SKIN, L * 0.6, L * 0.35);
  }
  const rd = RING_DISC * plan.r, yd = y(rd) - 0.45;
  band(0.02, yd + 1.1, rd * 0.5, yd + 0.8, L * 0.75, L * 0.85);
  band(rd * 0.5, yd + 0.8, rd, yd, L * 0.85, L);
  band(rd, yd, rd, y(rd) + SKIN, L * 0.6, L * 0.35);
}
function superRing({ plan, center: [cx, cz], yAt, big }, steel, lights) {
  const seg = RING_SEG, node = (f, s, dy) => {
    const a = (s / seg) * Math.PI * 2, x = cx + Math.cos(a) * f * plan.r, z = cz + Math.sin(a) * f * plan.r;
    return [x, yAt(x, z) + dy, z];
  };
  // 環跟環之間：一圈之字形斜桿
  for (const [f0, f1] of [[RING_DISC, 0.24], [0.36, 0.405], [0.525, 0.565]]) {
    for (let s = 0; s < seg; s++) pushSegment(steel, node(s % 2 ? f0 : f1, s, -0.3), node(s % 2 ? f1 : f0, s + 1, -0.3), 0.22, 0.22);
  }
  // 最外圈到牆邊：兩層菱形桁架
  const outer = [0.7, 0.845, 0.99];
  for (let i = 1; i < outer.length; i++) for (let s = 0; s < seg; s++) {
    const flip = (i + s) % 2;
    pushSegment(steel, node(outer[i], s, -0.45), node(outer[i], s + 1, -0.45), 0.4, 0.4);
    pushSegment(steel, node(outer[i - 1], s + flip, -0.45), node(outer[i], s + 1 - flip, -0.45), 0.36, 0.36);
  }
  // 照明沿著最外圈圓環的外緣一圈（照片上最亮的那條）
  lightRing({ center: [cx, cz], yAt: (x, z) => yAt(x, z) - 0.6, big }, lights, 36, plan.r * 0.712);
}
