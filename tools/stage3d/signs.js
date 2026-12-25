// 看台區號牌：每區一塊，貼在最前排的水泥前緣樑（arch.js 的 fascia）正面，寫 venue.names 的區名（沒有就用區號）
//   全部的牌子合成一張貼圖（Texture Atlas）＋ InstancedBufferGeometry，整個場館只有 1 個 draw call
//   放第 4 層：觀眾鏡頭（ledwall.js 的 ccam）不拍；開演後跟著 U.uHouse 變暗
import {
  CanvasTexture, FrontSide, InstancedBufferAttribute, InstancedBufferGeometry, Mesh, PlaneGeometry,
  ShaderMaterial, SRGBColorSpace
} from "three";

const CW = 192, CH = 72;        // 每塊牌子在合圖裡的格子（px）
const FACE = 0.69;              // 牌面離第一排座位中心幾公尺：前緣樑正面在 0.62–0.67，再往場內一點才不會閃
const LOW_Y = 6.5;              // 跟 arch.js 一樣：這個高度以下的前緣樑只有 0.32m 高
const FONT = "system-ui, -apple-system, sans-serif";

// 座位的空間網格：clear() 判斷方塊有沒有碰到座位（含上面坐著、站著的人），尺寸跟 arch.js 的 seatClear 一樣
function seatGrid(seats) {
  const cell = 2, grid = new Map(), key = (gx, gz) => gx * 65536 + gz;
  for (const s of seats) {
    const k = key(Math.floor(s.x / cell), Math.floor(s.z / cell)), list = grid.get(k);
    if (list) list.push(s); else grid.set(k, [s]);
  }
  return function clear(cx, cz, yaw, halfW, halfD, yMin, yMax) {
    const c = Math.cos(yaw), n = Math.sin(yaw), rad = Math.hypot(halfW, halfD) + 0.35;
    for (let gx = Math.floor((cx - rad) / cell); gx <= Math.floor((cx + rad) / cell); gx++) {
      for (let gz = Math.floor((cz - rad) / cell); gz <= Math.floor((cz + rad) / cell); gz++) {
        for (const s of grid.get(key(gx, gz)) || []) {
          if (s.y + 2.1 <= yMin || s.y >= yMax) continue;
          const dx = s.x - cx, dz = s.z - cz;
          if (Math.abs(dx * c - dz * n) < halfW + 0.23 && Math.abs(dx * n + dz * c) < halfD + 0.22) return false;
        }
      }
    }
    return true;
  };
}

// 看台分段（同區、同方位角）和每段的最低排 r0、最高排 rb，算法跟 arch.js 相同
function standParts(seats) {
  const parts = new Map();
  for (const s of seats) {
    if (s.kind === "floor") continue;
    const k = `${s.block}|${s.yaw.toFixed(2)}`;
    let part = parts.get(k);
    if (!part) { part = { n: 0, t0: Infinity, t1: -Infinity, rows: new Map() }; parts.set(k, part); }
    let r = part.rows.get(s.row);
    if (!r) {
      const nx = Math.sin(s.yaw), nz = Math.cos(s.yaw);
      r = { block: s.block, level: s.level, y: s.y, yaw: s.yaw, ax: nz, az: -nx, nx, nz, t0: Infinity, t1: -Infinity, sx: 0, sz: 0, n: 0 };
      part.rows.set(s.row, r);
    }
    const t = s.x * r.ax + s.z * r.az;
    r.t0 = Math.min(r.t0, t); r.t1 = Math.max(r.t1, t);
    r.sx += s.x; r.sz += s.z; r.n++; part.n++;
  }
  return [...parts.values()].map(({ n, rows }) => {
    const list = [...rows.values()].sort((a, b) => a.y - b.y);
    let t0 = Infinity, t1 = -Infinity;
    for (const r of list) {
      t0 = Math.min(t0, r.t0); t1 = Math.max(t1, r.t1);
      // 排的中點：座位的平均位置沿排的方向移到兩端的正中間（座位間距不平均時平均位置會偏）
      r.width = r.t1 - r.t0; r.mid = (r.t0 + r.t1) / 2;
      const cx = r.sx / r.n, cz = r.sz / r.n, shift = r.mid - (cx * r.ax + cz * r.az);
      r.px = cx + r.ax * shift; r.pz = cz + r.az * shift;
    }
    return { n, t0, t1, r0: list[0], rb: list[list.length - 1] };
  });
}

// 牌子後面有沒有前緣樑：arch.js 每 ~7.5m 一跨，碰到前面看台的座位那一跨就不做，沒有樑牌子會浮在空中
function hasFascia({ r0, t0, t1 }, w, clear) {
  const fullW = t1 - t0 + 0.42, nBays = Math.max(1, Math.round(fullW / 7.5)), bayW = fullW / nBays;
  for (let b = 0; b < nBays; b++) {
    const u = t0 - 0.21 + (b + 0.5) * bayW - r0.mid;
    if (Math.abs(u) >= (bayW + w) / 2) continue;
    const x = r0.px + r0.ax * u + r0.nx * 0.5, z = r0.pz + r0.az * u + r0.nz * 0.5, hw = bayW / 2 - 0.02;
    if (!(r0.y <= LOW_Y && clear(x, z, r0.yaw, hw, 0.20, 0.2, r0.y - 0.1)) &&
        !clear(x, z, r0.yaw, hw, 0.14, r0.y - 0.2, r0.y + 1.0)) return false;
  }
  return true;
}

// 每區（同區同樓層）挑前排最寬、前面放得下的那一段放一塊
export function placeSigns({ seats, behind, big, openRoof }) {
  const parts = standParts(seats), clear = seatGrid(seats), sc = Math.sqrt(big);
  const best = new Map();
  for (const part of parts) {
    const { n, r0 } = part, { block, y, yaw, width } = r0;
    if (behind.has(block) || n < 4 || !(width >= 2.2) || !(y >= 0.45)) continue;
    const k = `${block}|${r0.level}`, cur = best.get(k);
    if (cur && cur.width >= width) continue;
    const low = y <= LOW_Y, sy = y + (low ? 0.29 : 0.12);
    const w = Math.min(Math.max(1.15, width * 0.16), 2.2 * sc), h = Math.min(low ? 0.30 : 0.62, 0.44 * sc);
    if (!hasFascia(part, w, clear)) continue;
    // 前面那層看台的封背牆（arch.js 的 rearWalls，正面在最後一排後面 0.675m）蓋住前緣樑時，改貼在封背牆上
    let face = FACE;
    for (const { rb, t0, t1 } of parts) {
      const cos = rb.nx * r0.nx + rb.nz * r0.nz;
      if (cos < 0.96) continue;
      // 牆的正面中點（相對 r0）；牆和牌子有一點夾角時，f 取牌子兩端比較突出的那一端
      const off = (t0 + t1) / 2 - rb.mid;
      const dx = rb.px + rb.ax * off - rb.nx * 0.675 - r0.px, dz = rb.pz + rb.az * off - rb.nz * 0.675 - r0.pz;
      const f = (dx * rb.nx + dz * rb.nz) / cos + Math.sqrt(Math.max(0, 1 - cos * cos)) / cos * w / 2;
      if (f + 0.02 <= face || f > 1.2 || Math.abs(dx * rb.ax + dz * rb.az) > (t1 - t0 + 1.02 + w) / 2) continue;
      const top = rb.y + 1.4, wallH = openRoof ? Math.min(4.5, rb.y + 1.2) : Math.min(6, rb.y + 2.4);
      if (top <= sy - h / 2 || top - wallH >= sy + h / 2) continue;
      // 封背牆也是分跨做的，碰到後面座位的那一跨不做：牌子對到的那幾跨至少要有一跨真的有牆
      const rearW = t1 - t0 + 1.02, nBays = Math.max(1, Math.round(rearW / 7.5)), bayW = rearW / nBays;
      for (let b = 0; b < nBays; b++) {
        const u = (b + 0.5) * bayW - rearW / 2;
        if (Math.abs(u + dx * rb.ax + dz * rb.az) >= (bayW + w) / 2) continue;
        const bx = r0.px + dx + rb.ax * u - rb.nx * 0.175, bz = r0.pz + dz + rb.az * u - rb.nz * 0.175;
        if (clear(bx, bz, rb.yaw, bayW / 2 - 0.04, 0.25, top - wallH, top + 0.2)) { face = f + 0.02; break; }
      }
    }
    const x = r0.px + r0.nx * face, z = r0.pz + r0.nz * face;
    if (!clear(x, z, yaw, w / 2, 0.02, sy - h / 2, sy + h / 2)) continue;
    best.set(k, { block, yaw, width, x, y: sy, z, w, h });
  }
  return [...best.values()];
}

function drawAtlas(signs, names, cols, rows) {
  const c = document.createElement("canvas");
  c.width = cols * CW; c.height = rows * CH;
  const g = c.getContext("2d");
  g.textAlign = "center"; g.textBaseline = "middle";
  signs.forEach(({ block, w, h }, i) => {
    // 牌子比格子寬長：先照牌子的真實比例畫（寬 W），再橫向壓進格子，貼到牌面上字才不會被拉寬
    const W = CH * w / h;
    g.setTransform(CW / W, 0, 0, 1, (i % cols) * CW, Math.floor(i / cols) * CH);
    g.fillStyle = "#171b24"; g.fillRect(0, 0, W, CH);
    g.fillStyle = "rgba(220,232,248,0.16)"; g.fillRect(4, 4, W - 8, 4);
    g.strokeStyle = "#626c7e"; g.lineWidth = 3; g.strokeRect(2.5, 2.5, W - 5, CH - 5);
    const text = String((names && names[block]) || block), maxW = W - 24;
    let px = 46;
    g.font = `700 ${px}px ${FONT}`;
    const tw = g.measureText(text).width;
    if (tw > maxW) { px = Math.floor(px * maxW / tw); g.font = `700 ${px}px ${FONT}`; }
    g.fillStyle = "#eef2f8"; g.fillText(text, W / 2, CH / 2 + 3);
  });
  const tex = new CanvasTexture(c);
  tex.colorSpace = SRGBColorSpace;
  tex.anisotropy = 4;
  return tex;
}

export function buildSectionSigns({ scene, venue, seats, behind = new Set(), big = 1, U }) {
  const signs = placeSigns({ seats, behind, big, openRoof: !!(venue.shell && venue.shell.roof && venue.shell.roof.open) });
  const count = signs.length;
  if (!count) return { mesh: null };

  const cols = Math.ceil(Math.sqrt(count)), rows = Math.ceil(count / cols);
  const aPos = new Float32Array(count * 3), aYaw = new Float32Array(count);
  const aSize = new Float32Array(count * 2), aCell = new Float32Array(count * 2);
  signs.forEach((s, i) => {
    aPos.set([s.x, s.y, s.z], i * 3);
    aYaw[i] = s.yaw;
    aSize.set([s.w, s.h], i * 2);
    aCell.set([i % cols, Math.floor(i / cols)], i * 2);
  });

  const base = new PlaneGeometry(1, 1);
  const geo = new InstancedBufferGeometry();
  geo.index = base.index;
  geo.setAttribute("position", base.getAttribute("position"));
  geo.setAttribute("uv", base.getAttribute("uv"));
  geo.setAttribute("aPos", new InstancedBufferAttribute(aPos, 3));
  geo.setAttribute("aYaw", new InstancedBufferAttribute(aYaw, 1));
  geo.setAttribute("aSize", new InstancedBufferAttribute(aSize, 2));
  geo.setAttribute("aCell", new InstancedBufferAttribute(aCell, 2));
  geo.instanceCount = count;

  const mat = new ShaderMaterial({
    uniforms: { uMap: { value: drawAtlas(signs, venue.names, cols, rows) }, uGrid: { value: [cols, rows] }, uHouse: U.uHouse },
    side: FrontSide,
    // 大場館俯瞰時 2cm 的間距比深度緩衝的精度還小，往鏡頭推一點才不會閃
    polygonOffset: true, polygonOffsetFactor: -1, polygonOffsetUnits: -2,
    vertexShader: /* glsl */`
      attribute vec3 aPos;
      attribute float aYaw;
      attribute vec2 aSize;
      attribute vec2 aCell;
      uniform vec2 uGrid;
      varying vec2 vUv;
      void main() {
        vUv = vec2((aCell.x + uv.x) / uGrid.x, 1.0 - (aCell.y + (1.0 - uv.y)) / uGrid.y);
        vec2 local = position.xy * aSize;
        float c = cos(aYaw), s = sin(aYaw);
        vec3 world = aPos + vec3(c * local.x, local.y, -s * local.x);
        gl_Position = projectionMatrix * modelViewMatrix * vec4(world, 1.0);
      }`,
    // 貼圖是 sRGB，取樣出來是線性值：先轉回螢幕色再變暗，不然底色和邊框會黑成一片
    fragmentShader: /* glsl */`
      uniform sampler2D uMap;
      uniform float uHouse;
      varying vec2 vUv;
      void main() {
        gl_FragColor = vec4(texture2D(uMap, vUv).rgb, 1.0);
        #include <colorspace_fragment>
        gl_FragColor.rgb *= mix(0.20, 1.0, uHouse);
      }`
  });

  const mesh = new Mesh(geo, mat);
  mesh.layers.set(4);
  mesh.raycast = () => {};
  mesh.frustumCulled = false;   // 頂點位置在 shader 裡算，three.js 不知道真正的範圍
  scene.add(mesh);
  return { mesh };
}
