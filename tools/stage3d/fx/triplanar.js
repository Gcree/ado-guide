// 世界座標混凝土：直接在 MeshStandardMaterial 裡用世界座標算出模板縫與細顆粒，不取樣貼圖、不吃 UV
//   牆再寬（把 1×1×1 方塊拉成 35m）紋理都維持 1:1 公尺比例；InstancedMesh 與一般 Mesh 共用，mat.map 有沒有都可以
//   會接管 mat.onBeforeCompile 與 customProgramCacheKey；同一材質重複呼叫以最後一次的參數為準
const VERT_PARS = /* glsl */`
varying vec3 vTriW;
varying vec3 vTriN;
`;

// 接在 <project_vertex> 後面：transformed 已套完變形；transformedNormal 已處理 instance 的非等比縮放，從視角空間轉回世界空間即可
const VERT_MAIN = /* glsl */`
vec4 triW = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
  triW = batchingMatrix * triW;
#endif
#ifdef USE_INSTANCING
  triW = instanceMatrix * triW;
#endif
vTriW = ( modelMatrix * triW ).xyz;
vTriN = inverseTransformDirection( transformedNormal, viewMatrix );
`;

const FRAG_PARS = /* glsl */`
varying vec3 vTriW;
varying vec3 vTriN;
// 平滑 value noise（0–1）：四個角的雜湊一次用 vec4 算完，不用 sin，各家顯卡結果一致
float triNoise( vec2 p ) {
  vec2 i = floor( p ), f = p - i;
  f = f * f * ( 3.0 - 2.0 * f );
  vec4 a = fract( ( i.x + vec4( 0.0, 1.0, 0.0, 1.0 ) ) * 0.1031 );
  vec4 b = fract( ( i.y + vec4( 0.0, 0.0, 1.0, 1.0 ) ) * 0.1031 );
  vec4 d = a * ( b + 33.33 ) + b * ( a + 33.33 ) + a * ( a + 33.33 );
  vec4 h = fract( ( a + b + 2.0 * d ) * ( a + d ) );
  vec2 m = mix( h.xz, h.yw, f.x );
  return mix( m.x, m.y, f.y );
}
// 每隔 gap 公尺一條半寬 hw 的細縫；fw 是一個像素幾公尺，縫比像素細時按比例變淡，遠看不閃
float triSeam( float x, float gap, float hw, float fw ) {
  float d = abs( fract( x / gap + 0.5 ) - 0.5 ) * gap;
  return ( 1.0 - smoothstep( hw, hw + fw, d ) ) * min( 1.0, 2.0 * hw / fw );
}
`;

const fragMain = (scale, seamY, strength) => /* glsl */`
{
  vec3 triA = abs( vTriN );
  // 水平軸刻意偏一點：45 度的平牆才不會因為兩軸一樣大而逐像素跳軸
  bool triFloor = triA.y > max( triA.x, triA.z );
  vec2 triUv = triFloor ? vTriW.xz : ( triA.x * 1.037 > triA.z ? vTriW.zy : vTriW.xy );
  vec2 triFw = max( fwidth( triUv ), vec2( 1e-4 ) );
  float triPx = max( triFw.x, triFw.y );
  vec2 triP = triUv * ${scale};
  // 大片色差＋中等水痕＋細顆粒；細的兩層小於一個像素前先淡出
  float triD = ( triNoise( triP ) - 0.5 ) * 0.9
    + ( triNoise( triP * 7.3 + 17.0 ) - 0.5 ) * 0.6 * ( 1.0 - smoothstep( 0.35, 0.9, triPx * ${scale} * 7.3 ) )
    + ( triNoise( triP * 61.0 + 5.0 ) - 0.5 ) * 0.5 * ( 1.0 - smoothstep( 0.35, 0.9, triPx * ${scale} * 61.0 ) );
  // 模板縫只畫在牆面：水平縫清楚、垂直接縫淡
  if ( ! triFloor ) triD -= triSeam( triUv.y, ${seamY}, 0.012, triFw.y ) * 1.5 + triSeam( triUv.x, 4.8, 0.008, triFw.x ) * 0.7;
  diffuseColor.rgb *= max( 0.0, 1.0 + triD * ${strength} );
}
`;

// scale：大片色差的頻率（1/公尺）、seamY：水平模板縫間距（公尺）、strength：明暗變化幅度
export function applyWorldConcrete(mat, { scale = 0.35, seamY = 2.4, strength = 0.14 } = {}) {
  const k = [scale, seamY, strength].map(v => v.toFixed(4));
  mat.onBeforeCompile = shader => {
    shader.vertexShader = shader.vertexShader
      .replace("#include <common>", `#include <common>${VERT_PARS}`)
      .replace("#include <project_vertex>", `#include <project_vertex>${VERT_MAIN}`);
    shader.fragmentShader = shader.fragmentShader
      .replace("#include <common>", `#include <common>${FRAG_PARS}`)
      .replace("#include <color_fragment>", `#include <color_fragment>${fragMain(...k)}`);
  };
  // 參數直接寫進著色器，所以也要進快取鍵：同參數共用同一支程式，不同參數各編一支
  mat.customProgramCacheKey = () => `world-concrete-${k.join("-")}`;
  mat.needsUpdate = true;
  return mat;
}
