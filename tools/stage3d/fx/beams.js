// 燈光束：圓錐＋邊緣淡出的著色器（不需要後製）。沉浸模式和場館頁共用；兩邊都是「舞台在 -z、觀眾在 +z」
// 四種：truss 燈架上的燈往觀眾席掃；mh 上層平台前緣的燈頭往上打、一左一右交叉成 X；
//       up 下層舞台前緣往上打的射燈；follow 場館兩側高處打向舞台的追蹤燈
// 位置由呼叫的人擺（每支的 userData 有 kind、i、n），擺好後呼叫 placeLenses()
import { Mesh, PlaneGeometry, CylinderGeometry, ShaderMaterial, AdditiveBlending, DoubleSide, Color, Vector3, Quaternion } from "three";
import { FOG } from "./common.js";

const LEN = { truss: 24, mh: 30, up: 22, follow: 40 }, STRENGTH = { truss: .3, mh: .4, up: .24, follow: .32 };
const LENS_SIZE = { truss: .55, mh: .6, up: .4 };
const WARM = new Color("#fff3df"), COOL = new Color("#eef2ff");

// counts：{ truss, mh, up, follow }；scale 讓光束整體變長（場館比沉浸模式大）
export function createBeams(parent, U, counts, { scale = 1 } = {}) {
  const beamGeo = (len, r0, r1) => { const g = new CylinderGeometry(r0, r1, len, 28, 1, true); g.translate(0, -len / 2, 0); return g; };
  const L = Object.fromEntries(Object.entries(LEN).map(([k, v]) => [k, v * scale]));
  const GEO = { truss: beamGeo(L.truss, .1, 2.2 * scale), mh: beamGeo(L.mh, .04, .55 * scale), up: beamGeo(L.up, .05, .9 * scale), follow: beamGeo(L.follow, .12, 1.3 * scale) };
  const lensGeo = new PlaneGeometry(1, 1);
  const makeBeam = (kind, i, extra) => {
    const mat = new ShaderMaterial({
      uniforms: { ...U, uCol: { value: new Color() }, uI: { value: .5 }, uLen: { value: L[kind] }, uK: { value: STRENGTH[kind] } },
      transparent: true, depthWrite: false, blending: AdditiveBlending, side: DoubleSide,
      vertexShader: /* glsl */`
        uniform float uLen;
        varying float vT; varying vec3 vN; varying vec3 vV; varying float vD;
        void main() {
          vT = -position.y / uLen;
          vec4 mv = modelViewMatrix * vec4(position, 1.0);
          vN = normalize(normalMatrix * normal); vV = normalize(-mv.xyz); vD = -mv.z;
          gl_Position = projectionMatrix * mv;
        }`,
      fragmentShader: /* glsl */`
        varying float vT; varying vec3 vN; varying vec3 vV; varying float vD;
        uniform vec3 uCol; uniform float uI, uK;
        ${FOG}
        void main() {
          float f = pow(abs(dot(vN, vV)), 1.8);
          float a = uI * uK * f * pow(1.0 - vT, 1.3) * smoothstep(0.0, .03, vT) * mix(.45, 1.0, fogK(vD));
          gl_FragColor = vec4(uCol, a);
        }`
    });
    const m = new Mesh(GEO[kind], mat);
    m.userData = { kind, i, side: i % 2 ? 1 : -1, ph: i * 1.7, col: i % 3, ...extra };
    parent.add(m);
    // 燈頭：燈本身的亮點，朝向觀眾時最亮（追蹤燈太遠不畫）
    if (kind !== "follow") {
      const lens = new Mesh(lensGeo, new ShaderMaterial({
        uniforms: { uCol: mat.uniforms.uCol, uI: { value: 0 } },
        transparent: true, depthWrite: false, blending: AdditiveBlending,
        vertexShader: /* glsl */`varying vec2 vUv; void main() { vUv = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }`,
        fragmentShader: /* glsl */`
          varying vec2 vUv; uniform vec3 uCol; uniform float uI;
          void main() {
            float r = length(vUv - .5) * 2.0;
            float core = smoothstep(.42, .28, r), halo = exp(-r * r * 7.0);
            gl_FragColor = vec4(mix(uCol, vec3(1.0), core * .65), (core * .8 + halo * .45) * uI);
          }`
      }));
      lens.scale.setScalar(LENS_SIZE[kind] * Math.sqrt(scale)); lens.renderOrder = 3;
      parent.add(lens); m.userData.lens = lens;
    }
    return m;
  };
  const beams = [
    ...Array.from({ length: counts.truss || 0 }, (_, i) => makeBeam("truss", i, { n: counts.truss })),
    ...Array.from({ length: counts.mh || 0 }, (_, i) => makeBeam("mh", i, { n: counts.mh })),
    ...Array.from({ length: counts.up || 0 }, (_, i) => makeBeam("up", i, { n: counts.up })),
    ...Array.from({ length: counts.follow || 0 }, (_, i) => makeBeam("follow", i, { n: counts.follow }))
  ];

  // 燈頭亮點貼在燈口前面一點（朝觀眾那邊）
  function placeLenses() {
    beams.forEach(b => { if (b.userData.lens) b.userData.lens.position.copy(b.position).add(new Vector3(0, b.userData.kind === "truss" ? -.3 : 0, .3)); });
  }

  // 顏色：追蹤燈暖白；交叉光束大多是白光（K-Arena、埼玉那種），夾幾支手燈色；其他照手燈色輪
  function setColors(c) {
    beams.forEach(b => {
      const { kind, i, col } = b.userData, u = b.material.uniforms.uCol.value;
      if (kind === "follow") u.copy(WARM);
      else if (kind === "mh" && i % 3 !== 1) u.copy(COOL);
      else u.set(c[col % c.length]);
    });
  }

  const dir = new Vector3(), q = new Quaternion(), DOWN = new Vector3(0, -1, 0), target = new Vector3();
  // 每一幀：s 是演出狀態（t、swing、hit、raise），floorY 是觀眾席地板高（燈架的燈打到這裡），
  // follow(b, s, out) 把追蹤燈要打的點寫進 out，fk 是火光程度
  function update(s, { floorY, follow, fk = 0 }) {
    beams.forEach(b => {
      const { kind, side, ph, i, n } = b.userData;
      if (kind === "truss") {
        // 燈架的燈打到觀眾席地上（不會穿過鏡頭）：pitch 是離垂直的角度，長度剛好到地板
        const yaw = side * (.15 + .25 * Math.sin(s.t * .31 + ph)) + Math.sin(s.swing * Math.PI * .5 + ph) * .06;
        const pitch = .35 + .35 * (.5 + .5 * Math.sin(s.t * .23 + ph * 1.3)) + s.raise * .2;
        dir.set(Math.sin(yaw) * Math.sin(pitch), -Math.cos(pitch), Math.cos(yaw) * Math.sin(pitch)).normalize();
        b.scale.set(1, Math.min(1.4, (b.position.y - floorY) / -dir.y / L.truss), 1);
        b.material.uniforms.uI.value = .55 + s.hit * .6 + s.raise * .5;
      } else if (kind === "mh") {
        // 上層平台的燈頭：單雙號往反方向倒，交叉成一排 X；兩兩一組慢慢開合，大合唱時整排往觀眾倒
        const x = (i - (n - 1) / 2) / ((n - 1) / 2), alt = i % 2 ? 1 : -1;
        const open = .5 + .5 * Math.sin(s.t * .45 + Math.floor(i / 2) * .7);
        const fan = alt * (.16 + .34 * open) + x * .12 + Math.sin(s.swing * Math.PI + i) * .04;
        const lean = .08 + .14 * (.5 + .5 * Math.sin(s.t * .3 + ph)) + s.raise * .45;
        dir.set(Math.sin(fan), Math.cos(fan) * Math.cos(lean), Math.sin(lean)).normalize();
        b.scale.set(1, 1, 1);
        b.material.uniforms.uI.value = .35 + s.hit * 1.0 + s.raise * .45 + fk * .3;
      } else if (kind === "up") {
        // 舞台前緣的射燈：往上打成扇形，跟著拍子左右擺；大合唱時往觀眾那邊倒
        const x = (i - (n - 1) / 2) / ((n - 1) / 2);            // -1（最左）到 1（最右）
        const fan = x * (.32 + .18 * Math.sin(s.t * .4)) + Math.sin(s.swing * Math.PI + i * .4) * .1;
        const lean = .12 + s.raise * .4 + .06 * Math.sin(s.t * .5 + ph);
        dir.set(Math.sin(fan), Math.cos(fan) * Math.cos(lean), Math.sin(lean)).normalize();
        b.scale.set(1, 1, 1);
        b.material.uniforms.uI.value = .45 + s.hit * .9 + s.raise * .4;
      } else {
        // 追蹤燈：從場館兩側高處打向舞台中間，慢慢游移
        follow(b, s, target);
        dir.subVectors(target, b.position);
        const len = dir.length(); dir.normalize();
        b.scale.set(1, len / L.follow, 1);
        b.material.uniforms.uI.value = .7 + s.raise * .3;
      }
      q.setFromUnitVectors(DOWN, dir); b.quaternion.copy(q);
      // 燈頭亮點：燈口越朝向觀眾越亮
      if (b.userData.lens) b.userData.lens.material.uniforms.uI.value = b.material.uniforms.uI.value * (.3 + .7 * Math.max(0, dir.z));
    });
  }

  return { beams, placeLenses, setColors, update };
}
