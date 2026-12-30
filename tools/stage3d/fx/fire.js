// 火柱：副歌高潮時噴，6 支火柱合併為單一 InstancedMesh 並採 Y 軸柱狀公告板（側面看台一樣飽滿不變紙片）
import {
  InstancedMesh, InstancedBufferAttribute, PlaneGeometry, ShaderMaterial,
  AdditiveBlending, DoubleSide, Matrix4, Vector3, Quaternion
} from "three";

const noRay = () => {};

// specs：[{ x, y, z, sx, sy }, ...] 或數字 n；每支由 aSeed 錯開一點點噴
export function createFlames(U, specs) {
  const list = typeof specs === "number"
    ? Array.from({ length: specs }, () => ({ x: 0, y: 0, z: 0, sx: 1, sy: 1 }))
    : specs;
  const n = list.length;
  const geo = new PlaneGeometry(1, 1);
  geo.translate(0, 0.5, 0);
  const seeds = new Float32Array(n);
  for (let i = 0; i < n; i++) seeds[i] = i;
  geo.setAttribute("aSeed", new InstancedBufferAttribute(seeds, 1));

  const mat = new ShaderMaterial({
    uniforms: { ...U },
    transparent: true, depthWrite: false, blending: AdditiveBlending, side: DoubleSide,
    vertexShader: /* glsl */`
      attribute float aSeed;
      varying vec2 vUv;
      varying float vS;
      void main() {
        vUv = uv;
        vS = aSeed;
        vec3 base = (modelMatrix * instanceMatrix * vec4(0.0, 0.0, 0.0, 1.0)).xyz;
        float sx = length(instanceMatrix[0].xyz);
        float sy = length(instanceMatrix[1].xyz);
        vec3 toCam = cameraPosition - base;
        vec2 h = normalize(vec2(toCam.z, -toCam.x) + vec2(1e-5, 0.0));
        vec3 right = vec3(h.x, 0.0, h.y);
        vec3 worldPos = base + right * (position.x * sx) + vec3(0.0, position.y * sy, 0.0);
        gl_Position = projectionMatrix * viewMatrix * vec4(worldPos, 1.0);
      }`,
    fragmentShader: /* glsl */`
      varying vec2 vUv;
      varying float vS;
      uniform float uFireT, uTime, uHdr, uReduce;
      void main() {
        float life = uFireT - mod(vS, 3.0) * .07;               // 每支錯開一點點噴
        if (life < 0.0 || life > 2.2) discard;
        float h = smoothstep(0.0, .15, life) * (1.0 - smoothstep(1.0, 1.9, life));
        float y = vUv.y / max(h, .01);
        if (y > 1.0) discard;
        float t = uReduce > 0.5 ? 0.0 : uTime;
        float n = sin(y * 11.0 - t * 18.0 + vS * 3.0) * .06 + sin(y * 27.0 - t * 29.0 + vS) * .03;
        float x = abs(vUv.x - .5 + n * y);
        float w = mix(.3, .03, pow(max(y, 1e-4), .8));
        float a = smoothstep(w, w * .25, x) * pow(max(1.0 - y, 1e-4), .5) * smoothstep(1.9, 1.2, life + y * .3);
        vec3 c = mix(vec3(1.0, .93, .72), vec3(1.0, .42, .08), smoothstep(.05, .55, y));
        c = mix(c, vec3(.75, .12, .02), smoothstep(.6, 1.0, y));
        float hdr = mix(1.0, 2.75, uHdr);
        gl_FragColor = vec4(c * hdr, a * .92);
        #include <colorspace_fragment>
      }`
  });

  const mesh = new InstancedMesh(geo, mat, Math.max(1, n));
  mesh.count = n;
  const m = new Matrix4(), p = new Vector3(), q = new Quaternion(), sc = new Vector3();
  for (let i = 0; i < n; i++) {
    const it = list[i];
    m.compose(p.set(it.x, it.y, it.z), q, sc.set(it.sx, it.sy, 1));
    mesh.setMatrixAt(i, m);
  }
  mesh.instanceMatrix.needsUpdate = true;
  mesh.renderOrder = 3;
  mesh.frustumCulled = false;
  mesh.raycast = noRay;
  return mesh;
}

// 噴火後經過 life 秒，火光照亮場館的程度 0–1；寫進 U.uFireT、U.uFireK，回傳火柱該不該顯示
export function applyFire(U, life) {
  const fk = life >= 0 && life < 2.4 ? Math.min(1, life * 6) * (1 - Math.min(1, Math.max(0, (life - 1) / 1.3))) : 0;
  U.uFireT.value = life; U.uFireK.value = fk;
  return life >= 0 && life < 2.4;
}
