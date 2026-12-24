// 場館自己的計分板、大螢幕、環帶（三座巨蛋）：讀 venue.shell.boards，只畫查得到尺寸的。
// 尺寸有出處；掛在哪個高度、哪個方位是照場內照片推估（research/venue/<id>.json 的 boards）。
// 畫面只放中性的漸層，不放廣告和標誌；演唱會時舞台有自己的螢幕，開演後這些會暗下來。
//   一塊板 { id, w, h, r, a, y0, c?, curve? }：以 c（不寫就用 plan.center）為圓心、半徑 r、方位 a 度（0 是本壘、180 是中外野），y0 是下緣
//   curve：沿著圓弧彎，切成每段約 6m；mirror：左右各一塊；pad：外框寬（嵌在圍欄上的環帶是 0）
//   全部合成一個 mesh（1 個 draw call），不參與點選；跟屋頂同一組，俯瞰時隱藏
import { BoxGeometry, BufferGeometry, Color, Euler, Float32BufferAttribute, Matrix4, Mesh, MeshBasicMaterial, PlaneGeometry, Quaternion, Vector3 } from "three";

const DEPTH = 0.45, PAD = 0.3, SEG = 6;
const FRAME = new Color("#15171c"), LOW = new Color("#101824"), HIGH = new Color("#263850");

// 每一段：板子的中心、朝向（面向圓心）、寬高。測試也用這份檢查有沒有擋到座位
export function collectBoards(venue) {
  const shell = venue.shell || {}, center = (shell.plan && shell.plan.center) || [0, 0], out = [];
  for (const b of shell.boards || []) {
    const [cx, cz] = b.c || center;
    for (const side of b.mirror ? [1, -1] : [1]) {
      const n = b.curve ? Math.max(1, Math.round(b.w / SEG)) : 1, arc = b.w / b.r;
      for (let i = 0; i < n; i++) {
        const a = side * ((b.a * Math.PI) / 180) + (b.curve ? ((i + 0.5) / n - 0.5) * arc : 0);
        const w = n > 1 ? 2 * b.r * Math.tan(arc / n / 2) : b.w;
        out.push({
          id: b.id, w, h: b.h, pad: b.pad ?? PAD, single: n === 1, yaw: a + Math.PI,
          x: cx + Math.sin(a) * b.r, y: b.y0 + b.h / 2, z: cz + Math.cos(a) * b.r
        });
      }
    }
  }
  return out;
}

// 單位方塊 → 整塊板子（含外框）的矩陣
export function boardMatrix(p) {
  return new Matrix4().compose(
    new Vector3(p.x, p.y, p.z),
    new Quaternion().setFromEuler(new Euler(0, p.yaw, 0)),
    new Vector3(p.w + (p.single ? p.pad * 2 : 0), p.h + p.pad * 2, DEPTH)
  );
}

export function buildBoards({ venue, ceilingGroup }) {
  const parts = collectBoards(venue);
  if (!parts.length) return { boardsMat: null };
  const pos = [], col = [], idx = [];
  const add = (geo, matrix, colorAt) => {
    geo.applyMatrix4(matrix);
    const p = geo.attributes.position, base = pos.length / 3;
    for (let i = 0; i < p.count; i++) {
      const c = colorAt(p.getY(i));
      pos.push(p.getX(i), p.getY(i), p.getZ(i));
      col.push(c.r, c.g, c.b);
    }
    for (const i of geo.index.array) idx.push(base + i);
  };
  const front = new Vector3(), mix = new Color();
  for (const p of parts) {
    add(new BoxGeometry(1, 1, 1), boardMatrix(p), () => FRAME);
    front.set(Math.sin(p.yaw), 0, Math.cos(p.yaw)).multiplyScalar(DEPTH / 2 + 0.03);
    const face = new Matrix4().makeRotationY(p.yaw).setPosition(p.x + front.x, p.y, p.z + front.z);
    add(new PlaneGeometry(p.w, p.h), face, y => mix.lerpColors(LOW, HIGH, (y - p.y) / p.h + 0.5));
  }
  const geo = new BufferGeometry();
  geo.setAttribute("position", new Float32BufferAttribute(pos, 3));
  geo.setAttribute("color", new Float32BufferAttribute(col, 3));
  geo.setIndex(idx);
  const boardsMat = new MeshBasicMaterial({ vertexColors: true });
  const mesh = new Mesh(geo, boardsMat);
  mesh.raycast = () => {};
  mesh.layers.set(4);                                     // 跟屋頂一樣：觀眾鏡頭 IMAG 不拍
  ceilingGroup.add(mesh);
  return { boardsMat };
}
