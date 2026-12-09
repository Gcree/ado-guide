// 紙張輪播的 WebGL 畫圖部分（歌曲練習頁主視覺用）：每張卡是一張切成格子的方形紙，
// 揉皺程度 c（0 攤平～1 揉成紙團）由呼叫的人每一格傳進來。紙往後包成一顆歪歪的球（圖在外面，轉過去會看到白色背面），
// 邊緣再扭一下，疊幾道三角波摺痕，用畫素的位置差算出每個小面的法向量打光，看起來像揉過的紙。
// 只負責畫：輪播位置、自動播放、點擊都在 app.js。不支援 WebGL（或沒有 OES_standard_derivatives）時回 null，讓 app.js 改用平面卡片。
(function () {
  "use strict";
  const GRID = 64, FOLDS = 6;

  const VS = `
attribute vec2 aUv;
uniform mat4 uProj, uView, uModel;
uniform float uC, uAsp;
uniform vec4 uF[${FOLDS}];
uniform vec4 uLobe;
varying vec2 vUv;
varying vec3 vPos, vN;
vec3 shape(vec2 uv) {
  vec2 p = (uv - .5) * vec2(uAsp, 1.);
  float c = uC;
  // 摺痕：幾道不同方向、不同間距的三角波，高度跟揉皺程度成正比
  float h = 0.;
  for (int i = 0; i < ${FOLDS}; i++) {
    float d = dot(p, uF[i].xy) / uF[i].z + uF[i].w;
    h += (abs(fract(d) - .5) - .25) * uF[i].z;
  }
  h *= c * .3;
  // 往後包成球：離中心越遠包得越多；包的力道隨角度變（uLobe.yz），越外圈扭得越多（uLobe.w），形狀才會歪歪的
  float r = length(p);
  if (r < 1e-5) return vec3(0., 0., h);
  float ang = atan(p.y, p.x) + c * uLobe.w * r;
  vec2 dir = vec2(cos(ang), sin(ang));
  float k = c * uLobe.x * (1. + .2 * sin(3. * ang + uLobe.y) + .12 * sin(5. * ang + uLobe.z));
  float a = k * r;
  vec3 s, n;
  if (abs(k) < 1e-4) { s = vec3(dir * r, 0.); n = vec3(0., 0., 1.); }
  else {
    s = vec3(dir * sin(a) / k, -(1. - cos(a)) / k);
    n = vec3(dir * sin(a), cos(a));
  }
  return s + n * h;
}
void main() {
  vUv = aUv;
  // 平滑的法向量：往兩個方向各挪一點算切線（跟畫素算出來的小面法向量混著用，三角形格子才不會一格一格看得到）
  vec3 p0 = shape(aUv);
  float e = 1. / ${GRID}.;
  vec3 n = cross(shape(aUv + vec2(e, 0.)) - p0, shape(aUv + vec2(0., e)) - p0);
  mat4 mv = uView * uModel;
  vN = normalize(mat3(mv[0].xyz, mv[1].xyz, mv[2].xyz) * n);
  vec4 v = mv * vec4(p0, 1.);
  vPos = v.xyz;
  gl_Position = uProj * v;
}`;

  const FS = `
#extension GL_OES_standard_derivatives : enable
#ifdef GL_FRAGMENT_PRECISION_HIGH
precision highp float;
#else
precision mediump float;
#endif
uniform sampler2D uTex, uBackTex;
uniform float uHas, uHasBack, uAsp, uRad, uAlpha, uC, uCrop;
uniform vec3 uBack, uTint;
varying vec2 vUv;
varying vec3 vPos, vN;
float grain(vec2 p) { return fract(sin(dot(p, vec2(12.9898, 78.233))) * 43758.5453); }
void main() {
  // 圓角：在攤平的紙上量，捲起來圓角也跟著走；邊緣用 fwidth 做反鋸齒
  vec2 hs = vec2(uAsp, 1.) * .5;
  vec2 q = abs((vUv - .5) * vec2(uAsp, 1.)) - (hs - uRad);
  float dist = length(max(q, 0.)) - uRad;
  float aa = max(fwidth(dist), 1e-4);
  float cov = clamp(.5 - dist / aa, 0., 1.);
  if (cov <= 0.) discard;
  vec3 Nf = normalize(cross(dFdx(vPos), dFdy(vPos)));
  vec3 Ns = normalize(vN);
  if (dot(Ns, Nf) < 0.) Ns = -Ns;
  vec3 N = normalize(mix(Ns, Nf, .35));
  bool front = gl_FrontFacing;
  vec3 col;
  if (front) {
    vec2 tuv = vec2(.5 + (vUv.x - .5) * uCrop, vUv.y);
    col = mix(uTint, texture2D(uTex, tuv).rgb, uHas);
  } else {
    // 背面：印著這首歌的應援小抄（左右相反，從背面看才是正的）；還沒畫好之前是白紙
    col = uBack * (.965 + .035 * grain(floor(vUv * 220.)));
    col = mix(col, texture2D(uBackTex, vec2(1. - vUv.x, vUv.y)).rgb, uHasBack);
  }
  // 打光：正對鏡頭的平面剛好是 1（中間那張顏色不變），斜的面變暗、朝光的面亮一點
  vec3 L = normalize(vec3(-.45, .62, .9));
  if (dot(N, vec3(0., 0., 1.)) < 0.) N = -N;
  float lam = max(dot(N, L), 0.);
  float sh = (.42 + .58 * lam) / (.42 + .58 * L.z);
  float spec = pow(max(dot(reflect(-L, N), vec3(0., 0., 1.)), 0.), 24.) * .18 * uC;
  col = col * mix(1., sh, clamp(uC * 1.4 + .15, 0., 1.)) + spec;
  float a = cov * uAlpha;
  gl_FragColor = vec4(col * a, a);
}`;

  // 地上的影子：一張朝鏡頭的方片，畫一圈模糊的橢圓
  const SVS = `
attribute vec2 aUv;
uniform mat4 uProj, uView;
uniform vec3 uAt;
uniform vec2 uSize;
varying vec2 vQ;
void main() {
  vQ = aUv * 2. - 1.;
  vec4 v = uView * vec4(uAt + vec3(vQ * uSize, 0.), 1.);
  gl_Position = uProj * v;
}`;
  const SFS = `
precision mediump float;
uniform float uA;
varying vec2 vQ;
void main() {
  float d = dot(vQ, vQ);
  float a = uA * exp(-d * 3.2) * (1. - smoothstep(.7, 1., d));
  gl_FragColor = vec4(0., 0., 0., a);
}`;

  function compile(gl, type, src) {
    const s = gl.createShader(type);
    gl.shaderSource(s, src);
    gl.compileShader(s);
    if (!gl.getShaderParameter(s, gl.COMPILE_STATUS)) throw new Error(gl.getShaderInfoLog(s) || "shader");
    return s;
  }
  function program(gl, vs, fs) {
    const p = gl.createProgram();
    gl.attachShader(p, compile(gl, gl.VERTEX_SHADER, vs));
    gl.attachShader(p, compile(gl, gl.FRAGMENT_SHADER, fs));
    gl.linkProgram(p);
    if (!gl.getProgramParameter(p, gl.LINK_STATUS)) throw new Error(gl.getProgramInfoLog(p) || "link");
    const u = {}, n = gl.getProgramParameter(p, gl.ACTIVE_UNIFORMS);
    for (let i = 0; i < n; i++) {
      const name = gl.getActiveUniform(p, i).name.replace(/\[0\]$/, "");
      u[name] = gl.getUniformLocation(p, name.endsWith("uF") ? "uF[0]" : name);
    }
    return { p, u, a: gl.getAttribLocation(p, "aUv") };
  }

  // 4×4 矩陣（直行優先，跟 WebGL 一樣）
  const mul = (a, b) => {
    const o = new Float32Array(16);
    for (let c = 0; c < 4; c++) for (let r = 0; r < 4; r++) {
      o[c * 4 + r] = a[r] * b[c * 4] + a[4 + r] * b[c * 4 + 1] + a[8 + r] * b[c * 4 + 2] + a[12 + r] * b[c * 4 + 3];
    }
    return o;
  };
  const rotX = t => { const c = Math.cos(t), s = Math.sin(t); return new Float32Array([1, 0, 0, 0, 0, c, s, 0, 0, -s, c, 0, 0, 0, 0, 1]); };
  const rotY = t => { const c = Math.cos(t), s = Math.sin(t); return new Float32Array([c, 0, -s, 0, 0, 1, 0, 0, s, 0, c, 0, 0, 0, 0, 1]); };
  const rotZ = t => { const c = Math.cos(t), s = Math.sin(t); return new Float32Array([c, s, 0, 0, -s, c, 0, 0, 0, 0, 1, 0, 0, 0, 0, 1]); };
  const trans = (x, y, z, k) => new Float32Array([k, 0, 0, 0, 0, k, 0, 0, 0, 0, k, 0, x, y, z, 1]);
  function persp(fovY, asp, near, far, ox, oy) {
    const f = 1 / Math.tan(fovY / 2), nf = 1 / (near - far);
    // ox／oy：把消失點移到舞台上卡片的中心（以裁切空間 -1～1 計）
    return new Float32Array([f / asp, 0, 0, 0, 0, f, 0, 0, -ox, -oy, (far + near) * nf, -1, 0, 0, 2 * far * near * nf, 0]);
  }

  // 每張卡固定的亂數：摺痕方向、間距，捲的形狀，翻滾角度
  function rng(seed) {
    let s = seed >>> 0 || 1;
    return () => { s ^= s << 13; s ^= s >>> 17; s ^= s << 5; return ((s >>> 0) % 100000) / 100000; };
  }
  function cardShape(seed) {
    const r = rng(seed * 2654435761);
    const folds = new Float32Array(FOLDS * 4);
    for (let i = 0; i < FOLDS; i++) {
      const t = r() * Math.PI;
      folds.set([Math.cos(t), Math.sin(t), .16 + r() * .34, r()], i * 4);
    }
    return { folds, lobe: [2.9 + r() * .7, r() * 6.283, r() * 6.283, (r() * 2 - 1) * 1.6], spin: [r() * 2 - 1, r() * 2 - 1, r() * 2 - 1], phase: r() * 6.283 };
  }

  window.ADO_PAPER = function (canvas) {
    let gl = null;
    try {
      gl = canvas.getContext("webgl", { antialias: true, alpha: true, premultipliedAlpha: true, depth: true, powerPreference: "low-power" });
    } catch (e) { gl = null; }
    if (!gl || !gl.getExtension("OES_standard_derivatives")) return null;
    let card, shadow;
    try {
      card = program(gl, VS, FS);
      shadow = program(gl, SVS, SFS);
    } catch (e) { window.ADO_PAPER_ERR = String(e && e.message || e); return null; } // 留著錯誤訊息方便除錯
    const aniso = gl.getExtension("EXT_texture_filter_anisotropic");

    // 紙的格子：GRID×GRID 個方塊，逆時針是正面
    const uv = [], idx = [];
    for (let j = 0; j <= GRID; j++) for (let i = 0; i <= GRID; i++) uv.push(i / GRID, j / GRID);
    for (let j = 0; j < GRID; j++) for (let i = 0; i < GRID; i++) {
      const a = j * (GRID + 1) + i, b = a + 1, c = a + GRID + 1, d = c + 1;
      idx.push(a, b, c, b, d, c);
    }
    const uvBuf = gl.createBuffer();
    gl.bindBuffer(gl.ARRAY_BUFFER, uvBuf);
    gl.bufferData(gl.ARRAY_BUFFER, new Float32Array(uv), gl.STATIC_DRAW);
    const idxBuf = gl.createBuffer();
    gl.bindBuffer(gl.ELEMENT_ARRAY_BUFFER, idxBuf);
    gl.bufferData(gl.ELEMENT_ARRAY_BUFFER, new Uint16Array(idx), gl.STATIC_DRAW);
    const quadBuf = gl.createBuffer();
    gl.bindBuffer(gl.ARRAY_BUFFER, quadBuf);
    gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([0, 0, 1, 0, 0, 1, 1, 1]), gl.STATIC_DRAW);

    // 還沒載好的圖先綁一張 1×1 的白圖，瀏覽器才不會一直警告「這格沒有材質」
    const blank = gl.createTexture();
    gl.bindTexture(gl.TEXTURE_2D, blank);
    gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, 1, 1, 0, gl.RGBA, gl.UNSIGNED_BYTE, new Uint8Array([255, 255, 255, 255]));
    const cards = [];
    let W = 1, H = 1, dpr = 1, side = 300, cx = .5, cy = .5, lost = false;
    canvas.addEventListener("webglcontextlost", e => { e.preventDefault(); lost = true; });

    // 縮圖貼成方形材質：從 16:9 中間裁一個正方形，畫到 2 的次方大小的畫布上，才能做 mipmap（縮小的紙團才不會閃）
    function texFrom(tex, cv) {
      const t = tex || gl.createTexture();
      gl.bindTexture(gl.TEXTURE_2D, t);
      gl.pixelStorei(gl.UNPACK_FLIP_Y_WEBGL, true);
      try { gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, cv); } catch (e) { return null; }
      gl.generateMipmap(gl.TEXTURE_2D);
      gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR_MIPMAP_LINEAR);
      gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MAG_FILTER, gl.LINEAR);
      gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE);
      gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE);
      if (aniso) gl.texParameterf(gl.TEXTURE_2D, aniso.TEXTURE_MAX_ANISOTROPY_EXT, Math.min(8, gl.getParameter(aniso.MAX_TEXTURE_MAX_ANISOTROPY_EXT)));
      return t;
    }
    function upload(c, img) {
      const iw = img.naturalWidth, ih = img.naturalHeight;
      if (!iw || !ih) return;
      const sz = Math.min(iw, ih) >= 600 ? 1024 : 512, cv = document.createElement("canvas");
      cv.width = cv.height = sz;
      const x = cv.getContext("2d"), side0 = Math.min(iw, ih);
      x.drawImage(img, (iw - side0) / 2, (ih - side0) / 2, side0, side0, 0, 0, sz, sz);
      const t = texFrom(c.tex, cv);
      if (!t) return;
      c.tex = t;
      c.has = 1;
      c.onload && c.onload();
    }
    function load(c, src, then) {
      const img = new Image();
      img.crossOrigin = "anonymous";
      img.decoding = "async";
      img.onload = () => then(img);
      img.src = src;
    }

    const api = {
      gl,
      // list：[{ lo, hi, tint, seed }]，lo 先載（小圖快），hi 等 api.hi(i) 才載（YouTube 沒有高解析時回 120×90 的灰圖，就不換）
      setCards(list, onload) {
        cards.length = 0;
        list.forEach((s, i) => {
          const c = { ...cardShape(s.seed || i + 1), tex: null, has: 0, hiAsked: false, hiSrc: s.hi, tint: s.tint || [.9, .9, .9], onload };
          cards.push(c);
          if (s.lo) load(c, s.lo, img => { if (!c.hiDone) upload(c, img); });
        });
      },
      // 背面的小抄：app.js 畫好一張方形畫布傳進來
      setBack(i, cv) {
        const c = cards[i];
        if (!c || !cv) return;
        const t = texFrom(c.backTex, cv);
        if (t) { c.backTex = t; c.hasBack = 1; }
      },
      hi(i) {
        const c = cards[i];
        if (!c || c.hiAsked || !c.hiSrc) return;
        c.hiAsked = true;
        load(c, c.hiSrc, img => { if (img.naturalWidth >= 200) { c.hiDone = true; upload(c, img); } });
      },
      // 畫布大小、卡片邊長（CSS 像素）、卡片中心在畫布上的位置（0～1）
      resize(w, h, cardPx, centerX, centerY) {
        dpr = Math.min(window.devicePixelRatio || 1, 2, Math.sqrt(3.4e6 / Math.max(1, w * h)));
        W = Math.max(1, Math.round(w * dpr)); H = Math.max(1, Math.round(h * dpr));
        if (canvas.width !== W) canvas.width = W;
        if (canvas.height !== H) canvas.height = H;
        side = cardPx; cx = centerX; cy = centerY;
      },
      // items：[{ i, x, y, z, c, rx, ry, rz, k, alpha }]（x/y/z 以卡片邊長為單位）
      draw(items, opts) {
        if (lost) return;
        const o = opts || {};
        gl.viewport(0, 0, W, H);
        gl.clearColor(0, 0, 0, 0);
        gl.clearDepth(1);
        gl.clear(gl.COLOR_BUFFER_BIT | gl.DEPTH_BUFFER_BIT);
        // 相機：讓 z=0 平面上 1 單位剛好是 side 個 CSS 像素
        const fov = 24 * Math.PI / 180, hWorld = H / dpr / side, dist = hWorld / 2 / Math.tan(fov / 2);
        const proj = persp(fov, W / H, .1, dist * 4, (cx - .5) * 2, (.5 - cy) * 2);
        const view = trans(0, 0, -dist, 1);

        gl.enable(gl.BLEND);
        gl.blendFunc(gl.ONE, gl.ONE_MINUS_SRC_ALPHA);
        // 影子先畫，不寫深度
        gl.disable(gl.DEPTH_TEST);
        gl.depthMask(false);
        gl.useProgram(shadow.p);
        gl.bindBuffer(gl.ARRAY_BUFFER, quadBuf);
        gl.enableVertexAttribArray(shadow.a);
        gl.vertexAttribPointer(shadow.a, 2, gl.FLOAT, false, 0, 0);
        gl.uniformMatrix4fv(shadow.u.uProj, false, proj);
        gl.uniformMatrix4fv(shadow.u.uView, false, view);
        items.forEach(it => {
          const w = it.k * (.62 - .14 * Math.min(1, it.c));
          gl.uniform3f(shadow.u.uAt, it.x + .05, it.y - it.k * (.5 - .14 * Math.min(1, it.c)) - .04, it.z - .2);
          gl.uniform2f(shadow.u.uSize, w, w * .2);
          gl.uniform1f(shadow.u.uA, (o.shadow == null ? .35 : o.shadow) * it.alpha);
          gl.drawArrays(gl.TRIANGLE_STRIP, 0, 4);
        });
        gl.disableVertexAttribArray(shadow.a);

        gl.enable(gl.DEPTH_TEST);
        gl.depthMask(true);
        gl.useProgram(card.p);
        gl.bindBuffer(gl.ARRAY_BUFFER, uvBuf);
        gl.bindBuffer(gl.ELEMENT_ARRAY_BUFFER, idxBuf);
        gl.enableVertexAttribArray(card.a);
        gl.vertexAttribPointer(card.a, 2, gl.FLOAT, false, 0, 0);
        gl.uniformMatrix4fv(card.u.uProj, false, proj);
        gl.uniformMatrix4fv(card.u.uView, false, view);
        gl.uniform1f(card.u.uAsp, 1);
        gl.uniform1f(card.u.uRad, .05);
        gl.uniform1f(card.u.uCrop, 1);
        const back = o.back || [.95, .94, .92];
        gl.uniform3f(card.u.uBack, back[0], back[1], back[2]);
        gl.uniform1i(card.u.uTex, 0);
        gl.uniform1i(card.u.uBackTex, 1);
        // 由遠到近畫，半透明的邊才疊得對
        [...items].sort((a, b) => a.z - b.z).forEach(it => {
          const c = cards[it.i];
          if (!c) return;
          let m = trans(it.x, it.y, it.z, it.k);
          m = mul(m, rotZ(it.rz));
          m = mul(m, rotY(it.ry));
          m = mul(m, rotX(it.rx));
          gl.uniformMatrix4fv(card.u.uModel, false, m);
          gl.uniform1f(card.u.uC, it.c);
          gl.uniform4fv(card.u.uF, c.folds);
          gl.uniform4f(card.u.uLobe, c.lobe[0], c.lobe[1], c.lobe[2], c.lobe[3]);
          gl.uniform1f(card.u.uAlpha, it.alpha);
          gl.uniform1f(card.u.uHas, c.has);
          gl.uniform3f(card.u.uTint, c.tint[0], c.tint[1], c.tint[2]);
          gl.uniform1f(card.u.uHasBack, c.hasBack || 0);
          gl.activeTexture(gl.TEXTURE1);
          gl.bindTexture(gl.TEXTURE_2D, c.backTex || blank);
          gl.activeTexture(gl.TEXTURE0);
          gl.bindTexture(gl.TEXTURE_2D, c.tex || blank);
          gl.drawElements(gl.TRIANGLES, idx.length, gl.UNSIGNED_SHORT, 0);
        });
        gl.disableVertexAttribArray(card.a);
      },
      // 每張卡固定的翻滾方向、漂浮相位，給 app.js 算角度用
      shapeOf: i => cards[i],
      // 畫布上哪一點落在哪張卡附近：回傳卡片中心的 CSS 像素位置（app.js 判斷點擊用）
      project(x, y, z) {
        const fov = 24 * Math.PI / 180, hWorld = H / dpr / side, dist = hWorld / 2 / Math.tan(fov / 2);
        const sc = dist / (dist - z);
        return { x: (cx * W / dpr) + x * side * sc, y: (cy * H / dpr) - y * side * sc, s: side * sc };
      },
      destroy() {
        cards.forEach(c => { if (c.tex) gl.deleteTexture(c.tex); if (c.backTex) gl.deleteTexture(c.backTex); });
        const ext = gl.getExtension("WEBGL_lose_context");
        if (ext) ext.loseContext();
      }
    };
    return api;
  };
})();
