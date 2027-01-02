// 程序化場館環境反射（PMREM）：不載入 HDRI，用幾片發光板搭迷你場館，啟動時烘兩張給金屬、玻璃當環境反射
//   - house：場燈全亮的待機場館（天花板燈帶、混凝土灰看台、調暗的舞台螢幕）
//   - show：熄燈開演（全黑天花板、舞台 LED 牆、桁架燈條、側燈塔、看台一圈手燈微光）
// 規則：
//   - 只在建立場館時烘一次，烘完立刻丟掉產生器、暫存場景的幾何和材質，只留下兩張預濾波環境貼圖
//   - 軟體算圖（SwiftShader）、不支援 HalfFloat 或中途失敗時三個貼圖欄位都是 null，場館照原本的燈光畫
import { PMREMGenerator, Scene, Mesh, BoxGeometry, MeshBasicMaterial, Color, BackSide } from "three";

const EMPTY = () => ({ house: null, show: null, texture: null, dispose() {} });

function canBake(renderer) {
  const gl = renderer.getContext();
  if (!gl || gl.isContextLost()) return false;
  const dbg = gl.getExtension("WEBGL_debug_renderer_info");
  const ren = String(gl.getParameter(dbg ? dbg.UNMASKED_RENDERER_WEBGL : gl.RENDERER) || "");
  if (/swiftshader|llvmpipe|software|mesa offscreen/i.test(ren)) return false;
  return !!(gl.getExtension("EXT_color_buffer_half_float") || gl.getExtension("EXT_color_buffer_float"));
}

// 迷你場館：觀察點在原點，舞台在 -z（跟場館座標一致），單位約等於「場館縮小十倍」的公尺
function createEnvScene(build) {
  const scene = new Scene(), box = new BoxGeometry(1, 1, 1), mats = [];
  const add = (color, k, [w, h, d], [x, y, z], side) => {
    const mat = new MeshBasicMaterial({ color: new Color(color).multiplyScalar(k), fog: false, toneMapped: false });
    if (side !== undefined) mat.side = side;
    mats.push(mat);
    const m = new Mesh(box, mat);
    m.scale.set(w, h, d);
    m.position.set(x, y, z);
    scene.add(m);
  };
  build(add);
  return { scene, dispose() { box.dispose(); mats.forEach(m => m.dispose()); } };
}

// 場燈全亮的待機場館
function buildHouse(add, open) {
  // 場館外殼：室內是受光的深灰，露天是深夜藍
  add(open ? "#0d1528" : "#2b2d32", 1, [24, 12, 24], [0, 3, 0], BackSide);
  if (open) {
    // 露天：天頂夜空的冷光，中央稍亮、往外漸暗
    add("#1e3560", 0.9, [20, 0.1, 20], [0, 8.8, 0]);
    add("#1e3560", 1.6, [9, 0.1, 9], [0, 8.6, 0]);
  } else {
    // 室內：天花板高棚燈一排排的暖白光帶
    for (const z of [-7, -2.4, 2.4, 7]) add("#ffe8cc", 2.8, [15, 0.1, 0.55], [0, 8.6, z]);
  }
  // 看台與地板：場燈打在混凝土上的中性灰反光，越低越暗
  for (const s of [-1, 1]) {
    add("#85868a", 0.62, [0.1, 2.8, 19], [s * 11.5, 1.2, 1]);
    add("#77797e", 0.38, [0.1, 2, 19], [s * 11.3, 3.8, 1]);
  }
  add("#85868a", 0.62, [20, 2.8, 0.1], [0, 1.2, 11.5]);
  add("#77797e", 0.38, [20, 2, 0.1], [0, 3.8, 11.3]);
  add("#606267", 0.4, [22, 0.1, 22], [0, -2.8, 0]);
  // 舞台：調暗的深藍待機畫面
  add("#1c3c74", 0.7, [12, 3.2, 0.1], [0, 1.8, -10.5]);
}

// 熄燈開演
function buildShow(add, open) {
  // 外殼幾乎全黑，天花板不留任何場燈；露天只剩一點夜空
  add(open ? "#050912" : "#040509", 1, [24, 12, 24], [0, 3, 0], BackSide);
  if (open) add("#1e3560", 0.3, [18, 0.1, 18], [0, 8.8, 0]);
  // 舞台 LED 牆：中央亮青、兩側 Ado 藍，往上反射到舞台地板、籠子鋼管與玻璃欄杆
  add("#8ad8ff", 4.2, [5.4, 3.2, 0.1], [0, 1.8, -10.5]);
  add("#d6ecff", 5, [13, 0.18, 0.3], [0, 6.2, -9.4]);                 // 上方桁架燈條：給鋼管一道細長高光
  for (const s of [-1, 1]) {
    add("#38b6ff", 2.6, [3.6, 2.6, 0.1], [s * 5.4, 1.6, -10.3]);
    add("#38b6ff", 2, [0.35, 6, 0.35], [s * 8.4, 2.4, -9.6]);         // 側燈塔
  }
  // 看台一圈手燈的微光（y -0.5–1.2）：冷暖交錯，鏡頭繞到哪一面都有層次
  const COOL = "#3f62c8", WARM = "#b8703e";
  for (const s of [-1, 1]) [-5, 0, 5, 10].forEach((z, i) => {
    add((i + (s > 0 ? 1 : 0)) % 2 ? WARM : COOL, 0.42, [0.1, 1.7, 4.6], [s * 11.4, 0.35, z - 0.8]);
  });
  [-8, -4, 0, 4, 8].forEach((x, i) => add(i % 2 ? COOL : WARM, 0.42, [3.7, 1.7, 0.1], [x, 0.35, 11.4]));
}

// 回傳 { house, show, texture, dispose() }：house／show 依場燈狀態換給 scene.environment，texture 等於 house（相容舊呼叫端）
// 離開場館時呼叫 dispose()，兩張一起釋放，重複呼叫也安全
export function createVenueEnvMap(renderer, { open = false } = {}) {
  let pmrem = null, prevRT = null, prevAuto = null;
  const rts = [];
  const dispose = () => { rts.splice(0).forEach(rt => rt.dispose()); };
  const bake = build => {
    const env = createEnvScene(add => build(add, open));
    try {
      const rt = pmrem.fromScene(env.scene, 0.04);
      rts.push(rt);
      return rt.texture;
    } finally { env.dispose(); }
  };
  try {
    if (!canBake(renderer)) return EMPTY();
    prevRT = renderer.getRenderTarget();
    prevAuto = [renderer.autoClear, renderer.autoClearColor, renderer.autoClearDepth, renderer.autoClearStencil];
    pmrem = new PMREMGenerator(renderer);
    const house = bake(buildHouse), show = bake(buildShow);
    return { house, show, texture: house, dispose };
  } catch {
    dispose();                                                        // 第二張失敗時，第一張也要還回去
    // 中途失敗時 PMREM 可能還沒把渲染器狀態還原
    if (prevAuto) {
      [renderer.autoClear, renderer.autoClearColor, renderer.autoClearDepth, renderer.autoClearStencil] = prevAuto;
      renderer.setRenderTarget(prevRT);
    }
    return EMPTY();
  } finally {
    if (pmrem) pmrem.dispose();
  }
}
