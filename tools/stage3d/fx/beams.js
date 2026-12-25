// 燈光束：圓錐＋邊緣淡出的著色器（不需要後製），全部光束與燈頭各合為 1 個 InstancedMesh（共 2 個 draw call）。
// 四種：truss 燈架上的燈往觀眾席掃；mh 上層平台前緣的燈頭往上打、一左一右交叉成 X；
//       up 下層舞台前緣往上打的射燈；follow 場館兩側高處打向舞台的追蹤燈
// 位置由呼叫的人擺在回傳的 beams[k].position（每支的 userData 有 kind、i、n），擺好後呼叫 placeLenses()
import {
  InstancedMesh, InstancedBufferAttribute, PlaneGeometry, CylinderGeometry,
  ShaderMaterial, AdditiveBlending, DoubleSide, Color, Vector3, Quaternion, Matrix4
} from "three";
import { FOG } from "./common.js";

const LEN = { truss: 24, mh: 30, up: 22, follow: 40 };
const STRENGTH = { truss: .3, mh: .4, up: .24, follow: .32 };
const RADIUS = { truss: [.1, 2.2], mh: [.04, .55], up: [.05, .9], follow: [.12, 1.3] };
const LENS_SIZE = { truss: .55, mh: .6, up: .4 };
const WARM = new Color("#fff3df"), COOL = new Color("#eef2ff");
const noRay = () => {};

// counts：{ truss, mh, up, follow }；scale 讓光束整體變長（場館比沉浸模式大）
export function createBeams(parent, U, counts, { scale = 1 } = {}) {
  const L = Object.fromEntries(Object.entries(LEN).map(([k, v]) => [k, v * scale]));
  const beams = [];
  const lensIndices = [];

  for (const kind of ["truss", "mh", "up", "follow"]) {
    const n = counts[kind] || 0;
    for (let i = 0; i < n; i++) {
      const idx = beams.length;
      const lensIdx = kind !== "follow" ? lensIndices.length : -1;
      if (lensIdx >= 0) lensIndices.push(idx);
      beams.push({
        position: new Vector3(),
        userData: { kind, i, n, side: i % 2 ? 1 : -1, ph: i * 1.7, col: i % 3, idx, lensIdx }
      });
    }
  }

  const totalBeams = beams.length;
  const totalLenses = lensIndices.length;

  // ── 1. 光束圓錐（單一 InstancedMesh）：單位圓柱在頂點著色器依每支的 (r0, r1, len, strength) 塑形 ──
  const unitCyl = new CylinderGeometry(1, 1, 1, 28, 1, true);
  unitCyl.translate(0, -0.5, 0);
  const geomArr = new Float32Array(totalBeams * 4);   // (r0, r1, baseLen, strength)
  const colArr = new Float32Array(totalBeams * 3);    // rgb
  const dynArr = new Float32Array(totalBeams * 2);    // (curLen, intensity)
  for (let k = 0; k < totalBeams; k++) {
    const { kind } = beams[k].userData;
    const [r0, r1] = RADIUS[kind];
    geomArr[k * 4] = r0;
    geomArr[k * 4 + 1] = r1 * scale;
    geomArr[k * 4 + 2] = L[kind];
    geomArr[k * 4 + 3] = STRENGTH[kind];
    dynArr[k * 2] = L[kind];
    dynArr[k * 2 + 1] = 0.5;
  }
  const aBeamCol = new InstancedBufferAttribute(colArr, 3);
  const aBeamDyn = new InstancedBufferAttribute(dynArr, 2);
  unitCyl.setAttribute("aGeom", new InstancedBufferAttribute(geomArr, 4));
  unitCyl.setAttribute("aCol", aBeamCol);
  unitCyl.setAttribute("aDyn", aBeamDyn);

  const beamMat = new ShaderMaterial({
    uniforms: { ...U },
    transparent: true, depthWrite: false, blending: AdditiveBlending, side: DoubleSide,
    vertexShader: /* glsl */`
      attribute vec4 aGeom;
      attribute vec3 aCol;
      attribute vec2 aDyn;
      varying float vT; varying vec3 vN; varying vec3 vV; varying float vD;
      varying vec3 vCol; varying float vI; varying float vK;
      void main() {
        float t = -position.y;
        float curLen = aDyn.x;
        float r = mix(aGeom.x, aGeom.y, t);
        vec3 p = vec3(position.x * r, position.y * curLen, position.z * r);
        vec3 ln = normalize(vec3(normal.x, (aGeom.y - aGeom.x) / max(curLen, 0.01), normal.z));
        vec4 mv = modelViewMatrix * instanceMatrix * vec4(p, 1.0);
        vT = t;
        vN = normalize(normalMatrix * (mat3(instanceMatrix) * ln));
        vV = normalize(-mv.xyz);
        vD = -mv.z;
        vCol = aCol;
        vI = aDyn.y;
        vK = aGeom.w;
        gl_Position = projectionMatrix * mv;
      }`,
    fragmentShader: /* glsl */`
      varying float vT; varying vec3 vN; varying vec3 vV; varying float vD;
      varying vec3 vCol; varying float vI; varying float vK;
      ${FOG}
      void main() {
        float f = pow(abs(dot(normalize(vN), normalize(vV))), 1.8);
        float a = vI * vK * f * pow(1.0 - vT, 1.3) * smoothstep(0.0, .03, vT) * mix(.45, 1.0, fogK(vD));
        gl_FragColor = vec4(vCol, a);
      }`
  });
  const beamMesh = new InstancedMesh(unitCyl, beamMat, Math.max(1, totalBeams));
  beamMesh.count = totalBeams;
  beamMesh.frustumCulled = false;
  beamMesh.raycast = noRay;
  if (totalBeams > 0) parent.add(beamMesh);

  // ── 2. 燈頭亮點（單一 InstancedMesh）：燈本身的亮點，朝向觀眾時最亮（追蹤燈太遠不畫）──
  const lensGeo = new PlaneGeometry(1, 1);
  const lensColArr = new Float32Array(Math.max(1, totalLenses) * 3);
  const lensIArr = new Float32Array(Math.max(1, totalLenses));
  const aLensCol = new InstancedBufferAttribute(lensColArr, 3);
  const aLensI = new InstancedBufferAttribute(lensIArr, 1);
  lensGeo.setAttribute("aCol", aLensCol);
  lensGeo.setAttribute("aI", aLensI);

  const lensMat = new ShaderMaterial({
    transparent: true, depthWrite: false, blending: AdditiveBlending,
    vertexShader: /* glsl */`
      attribute vec3 aCol;
      attribute float aI;
      varying vec2 vUv; varying vec3 vCol; varying float vI;
      void main() {
        vUv = uv; vCol = aCol; vI = aI;
        gl_Position = projectionMatrix * modelViewMatrix * instanceMatrix * vec4(position, 1.0);
      }`,
    fragmentShader: /* glsl */`
      varying vec2 vUv; varying vec3 vCol; varying float vI;
      void main() {
        float r = length(vUv - .5) * 2.0;
        float core = smoothstep(.42, .28, r), halo = exp(-r * r * 7.0);
        gl_FragColor = vec4(mix(vCol, vec3(1.0), core * .65), (core * .8 + halo * .45) * vI);
      }`
  });
  const lensMesh = new InstancedMesh(lensGeo, lensMat, Math.max(1, totalLenses));
  lensMesh.count = totalLenses;
  lensMesh.renderOrder = 3;
  lensMesh.frustumCulled = false;
  lensMesh.raycast = noRay;
  if (totalLenses > 0) parent.add(lensMesh);

  const tmpPos = new Vector3(), tmpScale = new Vector3(), tmpMat = new Matrix4();
  const ID_Q = new Quaternion(), ONE = new Vector3(1, 1, 1), tmpCol = new Color();

  // 燈頭亮點貼在燈口前面一點（朝觀眾那邊）
  function placeLenses() {
    const sSqrt = Math.sqrt(scale);
    for (let li = 0; li < totalLenses; li++) {
      const b = beams[lensIndices[li]];
      const { kind } = b.userData;
      const sz = LENS_SIZE[kind] * sSqrt;
      tmpPos.copy(b.position).add(tmpScale.set(0, kind === "truss" ? -0.3 : 0, 0.3));
      tmpMat.compose(tmpPos, ID_Q, tmpScale.set(sz, sz, sz));
      lensMesh.setMatrixAt(li, tmpMat);
    }
    if (totalLenses > 0) lensMesh.instanceMatrix.needsUpdate = true;
  }

  // 顏色：追蹤燈暖白；交叉光束大多是白光（K-Arena、埼玉那種），夾幾支手燈色；其他照手燈色輪
  function setColors(c) {
    for (let k = 0; k < totalBeams; k++) {
      const { kind, i, col, lensIdx } = beams[k].userData;
      if (kind === "follow") tmpCol.copy(WARM);
      else if (kind === "mh" && i % 3 !== 1) tmpCol.copy(COOL);
      else tmpCol.set(c[col % c.length]);
      colArr[k * 3] = tmpCol.r; colArr[k * 3 + 1] = tmpCol.g; colArr[k * 3 + 2] = tmpCol.b;
      if (lensIdx >= 0) {
        lensColArr[lensIdx * 3] = tmpCol.r;
        lensColArr[lensIdx * 3 + 1] = tmpCol.g;
        lensColArr[lensIdx * 3 + 2] = tmpCol.b;
      }
    }
    aBeamCol.needsUpdate = true;
    if (totalLenses > 0) aLensCol.needsUpdate = true;
  }

  const dir = new Vector3(), q = new Quaternion(), DOWN = new Vector3(0, -1, 0), target = new Vector3();
  // 每一幀：s 是演出狀態（t、swing、hit、raise），floorY 是觀眾席地板高（燈架的燈打到這裡），
  // follow(b, s, out) 把追蹤燈要打的點寫進 out，fk 是火光程度
  function update(s, { floorY, follow, fk = 0 }) {
    for (let k = 0; k < totalBeams; k++) {
      const b = beams[k];
      const { kind, side, ph, i, n, lensIdx } = b.userData;
      let curLen = L[kind], intensity = 0.5;
      if (kind === "truss") {
        // 燈架的燈打到觀眾席地上（不會穿過鏡頭）：pitch 是離垂直的角度，長度剛好到地板
        const yaw = side * (.15 + .25 * Math.sin(s.t * .31 + ph)) + Math.sin(s.swing * Math.PI * .5 + ph) * .06;
        const pitch = .35 + .35 * (.5 + .5 * Math.sin(s.t * .23 + ph * 1.3)) + s.raise * .2;
        dir.set(Math.sin(yaw) * Math.sin(pitch), -Math.cos(pitch), Math.cos(yaw) * Math.sin(pitch)).normalize();
        curLen = Math.min(1.4, (b.position.y - floorY) / -dir.y / L.truss) * L.truss;
        intensity = .55 + s.hit * .6 + s.raise * .5;
      } else if (kind === "mh") {
        // 上層平台的燈頭：單雙號往反方向倒，交叉成一排 X；兩兩一組慢慢開合，大合唱時整排往觀眾倒
        const x = (i - (n - 1) / 2) / ((n - 1) / 2), alt = i % 2 ? 1 : -1;
        const open = .5 + .5 * Math.sin(s.t * .45 + Math.floor(i / 2) * .7);
        const fan = alt * (.16 + .34 * open) + x * .12 + Math.sin(s.swing * Math.PI + i) * .04;
        const lean = .08 + .14 * (.5 + .5 * Math.sin(s.t * .3 + ph)) + s.raise * .45;
        dir.set(Math.sin(fan), Math.cos(fan) * Math.cos(lean), Math.sin(lean)).normalize();
        intensity = .35 + s.hit * 1.0 + s.raise * .45 + fk * .3;
      } else if (kind === "up") {
        // 舞台前緣的射燈：往上打成扇形，跟著拍子左右擺；大合唱時往觀眾那邊倒
        const x = (i - (n - 1) / 2) / ((n - 1) / 2);            // -1（最左）到 1（最右）
        const fan = x * (.32 + .18 * Math.sin(s.t * .4)) + Math.sin(s.swing * Math.PI + i * .4) * .1;
        const lean = .12 + s.raise * .4 + .06 * Math.sin(s.t * .5 + ph);
        dir.set(Math.sin(fan), Math.cos(fan) * Math.cos(lean), Math.sin(lean)).normalize();
        intensity = .45 + s.hit * .9 + s.raise * .4;
      } else {
        // 追蹤燈：從場館兩側高處打向舞台中間，慢慢游移
        follow(b, s, target);
        dir.subVectors(target, b.position);
        curLen = dir.length(); dir.normalize();
        intensity = .7 + s.raise * .3;
      }
      q.setFromUnitVectors(DOWN, dir);
      tmpMat.compose(b.position, q, ONE);
      beamMesh.setMatrixAt(k, tmpMat);
      dynArr[k * 2] = curLen;
      dynArr[k * 2 + 1] = intensity;
      // 燈頭亮點：燈口越朝向觀眾越亮
      if (lensIdx >= 0) lensIArr[lensIdx] = intensity * (.3 + .7 * Math.max(0, dir.z));
    }
    beamMesh.instanceMatrix.needsUpdate = true;
    aBeamDyn.needsUpdate = true;
    if (totalLenses > 0) aLensI.needsUpdate = true;
  }

  return { beams, beamMesh, lensMesh, placeLenses, setColors, update };
}
