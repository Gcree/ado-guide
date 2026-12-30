// 場館頁所有 LED 的畫面：側螢幕、外側大螢幕、燈柱、主螢幕兩旁的 LED 板、第二層平台正面、平台上的方塊（主螢幕放影片，不歸這裡）
//
// 管理方式：
//   每塊 LED 用 add(mesh, 角色, 尺寸) 登記，全部用同一個 shader（ledMaterial），差別只在幾個數值（角色、大小、在群組裡的位置）
//   放什麼由導播決定（shared/director.js）：分鏡表排好每一格側螢幕左右兩面、其他各角色的畫面（director 的 LOOK 表）
//   同一個 group 的幾塊（主螢幕兩旁的 LED 板）共用一個畫面，各自取自己那一塊
// 五種畫面：flow 平常的手燈色流動、crowd 從舞台拍觀眾（即時）、chart 應援譜面、lyric 歌詞動態排版（直的螢幕直書）、vj 抽象光影（五種）
// 轉場：cut、glitch（方塊錯位＋色差）、flash（閃白）、wipe（斜切）、fade；外側的 LED 照離中間多遠晚一點才換，像一波傳出去
//
// 順的關鍵：
//   - 分鏡表載歌時排好，每一幀只二分搜尋
//   - 字只在換句、換提示時重畫（畫布貼圖），逐字動畫、譜面、光影都在 shader 裡算
//   - 觀眾鏡頭另外畫一張小畫面（render target）：只有某塊螢幕正在放、而且你看得到時才畫；
//     螢幕在你畫面上越小、解析度越低（160–640 px 高），最近幾幀越慢、一秒畫越少次（30 → 8 次），手機上限更低
import {
  ShaderMaterial, WebGLRenderTarget, PerspectiveCamera, Vector3, Vector4, CanvasTexture, DataTexture, SRGBColorSpace,
  Sprite, SpriteMaterial, AdditiveBlending, Frustum, Matrix4, LinearFilter
} from "three";
import DIR from "../../shared/director.js";

const MODE = { flow: 0, crowd: 1, chart: 2, lyric: 3, vj: 4 };
const MODE_NAME = ["flow", "crowd", "chart", "lyric", "vj"];
const TR = { cut: 0, glitch: 1, flash: 2, wipe: 3, fade: 4 };
const TR_MS = [0, 280, 420, 480, 700];
const KIND = { call: 0, clap: 1, offbeat: 2, jump: 3, wave: 4, gesture: 5 };
const NOTE_MAX = 16;
const FONT = `"Hiragino Sans", "Noto Sans JP", "PingFang TC", "Noto Sans TC", system-ui, sans-serif`;
const easeIO = k => k < 0.5 ? 2 * k * k : 1 - Math.pow(-2 * k + 2, 2) / 2;
const hash = i => { let h = Math.imul((i | 0) ^ 0x9e3779b9, 0x85ebca6b); h ^= h >>> 13; h = Math.imul(h, 0xc2b2ae35); return ((h ^ (h >>> 16)) >>> 0) / 4294967296; };

// stage：{ front 舞台前緣 z, top 舞台面高度, truss 燈架高度, back 觀眾最後面 z, width 場館寬 }
export function createLedWall({ renderer, scene, U, reduce = false, mobile = false, seats = [], stage }) {
  const surfaces = [];
  // 1×1 透明佔位貼圖：開演前不先建 5 張大畫布（歌詞、提示、YOU、譜面圖示），真的用到時再建立並換上
  const blankTex = new DataTexture(new Uint8Array(4), 1, 1);
  blankTex.needsUpdate = true;
  // ── 所有 LED 共用的數值（同一個物件掛到每個材質上，改一次全部跟著變）──
  const S = {
    uLvl: { value: 0.22 }, uReduce: { value: reduce ? 1 : 0 },
    uCrowd: { value: blankTex }, uCrowdAsp: { value: 0.56 }, uYou: { value: new Vector4(0.5, 0.5, 0, 0) }, uYouTex: { value: blankTex }, uYouAsp: { value: 3.2 },
    uPopTex: { value: blankTex }, uPop: { value: 0 }, uPopDim: { value: 1 },
    uNotes: { value: Array.from({ length: NOTE_MAX }, () => new Vector4(99, 0, 0, 0)) }, uNoteN: { value: 0 },
    uSpan: { value: 2.5 }, uBeatX: { value: -1 }, uBeatP: { value: 0.5 }, uIcons: { value: blankTex }
  };
  const typoV = lyricTypo(0.6, true, blankTex), typoH = lyricTypo(5, false, blankTex);
  const popTex = popTexture(tex => { S.uPopTex.value = tex; });
  const youTag = youTexture(tex => { S.uYouTex.value = tex; });
  let iconsBuilt = false, youDirty = false;
  function ensureIcons() {
    if (iconsBuilt) return;
    iconsBuilt = true;
    S.uIcons.value = iconAtlas();
  }

  // ── 登記一塊 LED ──
  // role：side／wall／strip／panel／riser／box；o：{ w, h, x, y（中心的世界座標）, group 共用畫面的群組, side "L"|"R" }
  function add(mesh, role, o) {
    const asp = o.w / o.h, typo = asp < 1 ? typoV : typoH;
    const mat = new ShaderMaterial({
      uniforms: {
        ...U, ...S,
        uLyTex: typo.u.tex, uLyG: typo.u.g, uLyN: typo.u.n, uLyS: typo.u.s, uLyT: typo.u.t,
        uFrame: { value: new Vector4(0, 0, 1, 1) }, uGAsp: { value: asp }, uAsp: { value: asp }, uMirror: { value: 0 },
        uModeA: { value: 0 }, uModeB: { value: 0 }, uVjA: { value: 0 }, uVjB: { value: 0 }, uTr: { value: 1 }, uTrType: { value: 0 },
        uScreen: { value: role === "side" || role === "wall" ? 1 : 0 }, uDots: { value: role === "side" ? 0 : 1 }, uSeed: { value: surfaces.length * 1.7 }
      },
      vertexShader: VERT, fragmentShader: FRAG
    });
    mesh.material = mat;
    mesh.layers.set(2);                         // 觀眾鏡頭不拍 LED（不然自己拍自己）；圖層約定見下面的 ccam
    const sf = { mesh, mat, role, typo, side: o.side || (o.x > 0.5 ? "R" : "L"), w: o.w, h: o.h, x: o.x, y: o.y, group: o.group || null, cur: { m: "flow" }, from: { m: "flow" }, trAt: -1e9, trDur: 0, delay: 0 };
    surfaces.push(sf);
    return mat;
  }
  // 群組裡每塊在共用畫面的位置；外側的晚一點換畫面
  function finalize() {
    const groups = new Map();
    for (const sf of surfaces) if (sf.group) { if (!groups.has(sf.group)) groups.set(sf.group, []); groups.get(sf.group).push(sf); }
    for (const list of groups.values()) {
      const x0 = Math.min(...list.map(s => s.x - s.w / 2)), x1 = Math.max(...list.map(s => s.x + s.w / 2));
      const y0 = Math.min(...list.map(s => s.y - s.h / 2)), y1 = Math.max(...list.map(s => s.y + s.h / 2));
      for (const s of list) {
        s.mat.uniforms.uFrame.value.set((s.x - s.w / 2 - x0) / (x1 - x0), (s.y - s.h / 2 - y0) / (y1 - y0), s.w / (x1 - x0), s.h / (y1 - y0));
        s.mat.uniforms.uGAsp.value = (x1 - x0) / (y1 - y0);
      }
    }
    for (const s of surfaces) {
      s.mat.uniforms.uMirror.value = !s.group && s.x > 0.5 ? 1 : 0;
      s.delay = s.role === "side" ? 0 : Math.min(260, Math.abs(s.x) * 5);
    }
    const side = surfaces.find(s => s.role === "side");
    S.uCrowdAsp.value = ccam.aspect = side ? side.w / side.h : 0.6;
    ccam.updateProjectionMatrix();
  }

  // ── 歌：分鏡表、譜面音符 ──
  let board = null, notes = [], sh = null, cues = {}, youTitle = "", youSeat = "";
  function setSong(info) {
    if (!info || !info.lines) { board = null; notes = []; sh = null; segKey = null; return; }
    sh = { lines: info.lines, beat: info.beat || null, climax: info.climax != null ? +info.climax : null, ballad: !!info.ballad };
    board = DIR.plan(sh, { dur: info.dur });
    notes = DIR.notes(sh, board.dur);
    const g = sh.beat ? 60 / sh.beat[0] : 0;
    S.uSpan.value = g ? Math.min(3.2, Math.max(1.6, 4 * g)) : 2.5;
    segKey = null;
  }
  function setInfo(o) {
    o = o || {};
    if (o.cues) cues = o.cues;
    if (o.youTitle != null) { youTitle = o.youTitle; youDirty = true; }
    if (o.you != null) { youSeat = o.you; youDirty = true; }
    S.uYouAsp.value = youTag.asp;
    popKey = "";
  }

  // ── 這一句：歌詞（只於該方向有螢幕處於 lyric 模式時才重畫上傳）、中間的大字提示 ──
  let lyKey = "", lyT0 = 0, lyDur = 4, lyText = "", lyPayload = null, dirtyV = false, dirtyH = false;
  let popKey = "", popOn = false, popNow = "", popAt = -1e9;
  function syncLyricCanvases() {
    if (!lyPayload || (!dirtyV && !dirtyH)) return;
    let needV = false, needH = false;
    for (let i = 0; i < surfaces.length; i++) {
      const sf = surfaces[i];
      if (sf.cur.m === "lyric" || (sf.trDur && sf.from.m === "lyric")) {
        if (sf.typo === typoV) needV = true;
        else needH = true;
      }
    }
    if (dirtyV && needV) { typoV.draw(lyPayload.text, lyPayload.sub, lyPayload.style); dirtyV = false; }
    if (dirtyH && needH) { typoH.draw(lyPayload.text, lyPayload.sub, lyPayload.style); dirtyH = false; }
  }
  function setLine(o) {
    if (o && o.line) {
      const k = (o.idx != null ? o.idx : "") + "|" + o.line + "|" + (o.sub || "");
      if (k !== lyKey) {
        // 歌詞檔的讀音標在括號裡（乗(の)り込(こ)め），LED 上只放漢字
        lyKey = k; lyText = o.line.replace(/[(（][ぁ-ゖァ-ヺー・]+[)）]/g, "");
        const l = sh && o.idx != null && sh.lines[o.idx];
        lyT0 = l ? l.t : 0;
        lyDur = l ? Math.max(0.8, DIR.lineEnd(sh, o.idx, board ? board.dur : 1e9) - l.t) : 4;
        const calm = sh && (sh.ballad || DIR.kindOf(l) === "listen");
        const style = reduce ? 3 : calm ? 3 : Math.floor(hash((o.idx || 0) * 13 + 5) * 3);
        lyPayload = { text: lyText, sub: o.sub || "", style };
        dirtyV = true; dirtyH = true;
        syncLyricCanvases();
      }
    }
    popOn = !!(o && o.pop);
    if (popOn) showPop(o.pop, o.popLabel || "", 1);
  }
  function showPop(big, small, dim) {
    const k = big + "|" + small + "|" + dim;
    if (k === popKey) return;
    popKey = k; popNow = big;
    popTex.draw(big, small);
    S.uPopDim.value = dim;
    if (dim >= 1) popAt = performance.now();
  }

  // ── 觀眾與舞台多機位轉播（IMAG render target）──
  const ccam = new PerspectiveCamera(60, 0.6, 0.5, 900);
  // 全站圖層約定（three.js layers）：
  //   0 場館主結構、舞台、觀眾、特效：主鏡頭和觀眾鏡頭（ccam）都拍
  //   1 座位比較的光柱：只有主鏡頭 A 看得到
  //   2 LED 螢幕、光暈、自己手上的手燈：ccam 不拍（不然自己拍自己）
  //   3 你的座位標記 youMark：只有 ccam 看得到
  //   4 只給主鏡頭的座椅、屋頂／天花桁架、細欄杆／樓梯／扶手：ccam 不拍，省轉播畫面的繪製量
  // 所以 ccam 只開 0 和 3，不要開 4
  ccam.layers.set(0); ccam.layers.enable(3);
  let rt = null, rtH = 0, rtWant = 0, rtWantAt = 0, lastRender = -1e9, renders = 0, hz = 0, frameEMA = 16.7;
  let camShot = "", camT0 = 0, camLen = 8, camSeed = 0, wantCrowd = false, chartMode = false;
  const camPos = new Vector3(), camLook = new Vector3(), tmp = new Vector3(), seatPos = new Vector3(), lookFrom = new Vector3();
  const cageAt = stage && stage.cage ? new Vector3(stage.cage.x, stage.cage.y, stage.cage.z) : new Vector3(0, 5, (stage ? stage.front : -20) - 8);
  let seat = null;
  // 你的座位：只有觀眾鏡頭看得到的一團光（你自己的位置是空的；真的拍觀眾鏡頭才建貼圖）
  let youMark = null;
  function ensureYouMark() {
    if (youMark) return youMark;
    youMark = new Sprite(new SpriteMaterial({ map: glowTexture(), color: "#ffd27a", transparent: true, depthWrite: false, blending: AdditiveBlending }));
    youMark.layers.set(3); youMark.visible = !!seat; youMark.scale.set(2.2, 2.2, 1);
    if (seat) youMark.position.copy(seatPos);
    scene.add(youMark);
    return youMark;
  }
  function setSeat(s) {
    seat = s || null;
    if (s) seatPos.set(s.x, s.y + 1.25, s.z);
    if (youMark) {
      youMark.visible = !!s;
      if (s) youMark.position.copy(seatPos);
    }
  }
  // 推近時對準的區：整首固定挑幾個座位（hash），每次推近輪流
  const people = seats.length ? Array.from({ length: 6 }, (_, i) => seats[Math.floor(hash(i * 97 + 11) * seats.length)]) : [];
  function shotPose(type, u, len) {
    const st = stage, mid = (st.front + st.back) / 2, depth = st.back - st.front, W = st.width;
    const ease = k => easeIO(Math.min(1, Math.max(0, k)));
    let fov = 60;
    if (type === "cageLow") {
      // Ado 招牌低角度仰拍籠子背光剪影＋後方燈柱穿透（IMAG 主力鏡頭）
      const sx = camSeed > 0.5 ? 1 : -1, k = ease(u / Math.max(3.5, len));
      // 圓柱底座（東京巨蛋、大巨蛋）很寬：鏡頭要高過底座頂面，不然整個畫面都是底座、拍不到 Ado
      camPos.set(cageAt.x + sx * (3.2 - k * 1.4), cageAt.y + (stage.drum ? 0.5 : -0.6) + k * 0.4, cageAt.z + 6.5 - k * 1.2);
      camLook.set(cageAt.x, cageAt.y + 1.65, cageAt.z);
      fov = 40 - 6 * k;
    } else if (type === "cageOrbit") {
      // 繞籠子側面慢推環拍，背光剪影置中、後方光束與觀眾燈海帶出景深
      const dir = camSeed > 0.5 ? 1 : -1, a = dir * (0.42 + u * 0.09);
      const R = 7.4;
      camPos.set(cageAt.x + Math.sin(a) * R, cageAt.y + 1.4 + Math.sin(u * 0.25) * 0.35, cageAt.z + Math.cos(a) * R);
      camLook.set(cageAt.x, cageAt.y + 1.55, cageAt.z);
      fov = 38;
    } else if (type === "bandLow") {
      // 舞台下層樂團剪影特寫＋微仰角掃過舞台燈光
      const sx = camSeed > 0.5 ? 1 : -1, k = ease(u / Math.max(4, len));
      camPos.set(sx * (8.5 - k * 5.0), st.top + 1.35, st.front - 0.6);
      camLook.set(-sx * 3.5, st.top + 1.9, cageAt.z + 2.5);
      fov = 44;
    } else if (type === "crane") {
      const k = ease(u / 3.5);
      camPos.set(Math.sin(u * 0.12) * 4, st.top + 3 + (st.truss + 6 - st.top - 3) * k, st.front - 1 - 4 * k);
      camLook.set(0, 0, st.front + depth * (0.35 + 0.15 * k));
      fov = 72 - 8 * k;
    } else if (type === "low") {
      const sx = camSeed > 0.5 ? 1 : -1;
      camPos.set(sx * (5 + u * 0.4), 1.25, st.front + 1.2);
      camLook.set(-sx * (2 + u * 0.6), 2.4, st.front + Math.min(28, depth * 0.4));
      fov = 74;
    } else if (type === "push" && people.length) {
      const p = people[Math.floor(camSeed * people.length)], k = ease(u / Math.max(4, len));
      camPos.set(p.x * 0.15, st.top + 2.6 + k * 0.5, st.front + 0.5 + 3 * k);
      camLook.set(p.x, p.y + 1.2, p.z);
      fov = 46 - 18 * k;
    } else {     // pan（"you" 的起點也是這個）
      const a = Math.sin(camSeed * 6.28 + u * 0.16);
      camPos.set(0, st.top + 2.4, st.front + 0.6);
      camLook.set(a * W * 0.32, 2.5 + depth * 0.04, mid);
      fov = 58;
    }
    if (type === "you" && seat) {
      // 先橫搖 1 秒，再轉過去對準你的座位、推近到大約 7 公尺高的範圍
      shotPose("pan", u, len);
      lookFrom.copy(camLook);
      const k1 = ease((u - 0.6) / 1.1), k2 = ease((u - 1.2) / 1.8), d = camPos.distanceTo(seatPos);
      camLook.lerpVectors(lookFrom, seatPos, k1);
      fov = 58 + ((2 * Math.atan(3.5 / d)) * 180 / Math.PI - 58) * k2;
      youK = k2;
      return fov;
    }
    return fov;
  }
  let youK = 0;
  function poseCam(now, t, hit) {
    const u = Math.max(0, t - camT0);
    youK = 0;
    const fov = shotPose(camShot, reduce ? 4 : u, camLen);   // 減少動態：鏡頭不動，直接停在推近後的位置
    if (!reduce) {      // 手持感：一點點晃，重拍時震一下
      camPos.x += Math.sin(now * 0.0011) * 0.05; camPos.y += Math.sin(now * 0.0017) * 0.04 + hit * 0.04;
      camLook.x += Math.sin(now * 0.0007) * 0.15;
    }
    ccam.position.copy(camPos);
    ccam.fov = fov;
    ccam.updateProjectionMatrix();
    ccam.lookAt(camLook);
    // 找到你：座位投影到觀眾畫面上的位置，框起來
    if (camShot === "you" && seat && youK > 0.05) {
      if (youDirty || !youTag.ready()) { youDirty = false; youTag.draw(youTitle, youSeat); }
      tmp.copy(seatPos).project(ccam);
      const ok = tmp.z < 1 && Math.abs(tmp.x) < 1.2 && Math.abs(tmp.y) < 1.2;
      S.uYou.value.set((tmp.x + 1) / 2, (tmp.y + 1) / 2, youK, ok ? 1 : 0);
    } else S.uYou.value.w = 0;
  }

  // ── 每一幀：現在在分鏡表哪一格、轉場、提示、譜面 ──
  // 真實演唱會模式（chartMode = false，預設）：不顯示音遊譜面，改為多機位舞台特寫 IMAG（籠子仰拍／環拍／樂團）＋高反差現代 LED 視覺
  const IMAG_SHOTS = ["cageLow", "cageOrbit", "bandLow"];
  let segKey = null, seg = null, segIdx = -1;
  function resolveLook(sf, sg) {
    let want = sf.role === "side" ? (sf.side === "R" ? sg.R : sg.L) : (sg.looks && sg.looks[sf.role]) || { m: "flow" };
    if (!chartMode && want.m === "chart") {
      if (sf.role === "side") want = sf.side === "L" ? { m: "crowd" } : { m: "vj", vj: 0 };
      else if (sf.role === "wall") want = { m: "vj", vj: 2 };
      else if (sf.role === "riser") want = { m: "vj", vj: 0 };
      else want = { m: "flow" };
    }
    return want;
  }
  function resolveCam(sg) {
    if (!sg) return "";
    if (!chartMode && sg.type === "chart") return IMAG_SHOTS[Math.floor(hash(Math.round(sg.t0 * 10) + 17) * IMAG_SHOTS.length)];
    // 一般段落的 crowd 鏡頭：非「找到你」與高潮空拍時，有一半機率切舞台籠子／樂團特寫，更像真實演唱會導播
    if (!chartMode && sg.cam && sg.cam !== "you" && sg.cam !== "crane") {
      const h = hash(Math.round(sg.t0 * 10) + 29);
      if (h < 0.55) return IMAG_SHOTS[Math.floor((h / 0.55) * IMAG_SHOTS.length)];
    }
    return sg.cam || "";
  }
  function apply(sg, now, t) {
    seg = sg;
    const nextCam = resolveCam(sg);
    if (nextCam && (camShot !== nextCam || camT0 !== sg.t0)) { camShot = nextCam; camT0 = sg.t0; camLen = sg.t1 - sg.t0; camSeed = hash(Math.round(sg.t0 * 10) + 3); }
    if (!nextCam) camShot = "";
    let type = TR[sg.tr] || 0;
    if (reduce && type) type = TR.fade;
    for (const sf of surfaces) {
      const want = resolveLook(sf, sg);
      if (want.m === sf.cur.m && (want.vj || 0) === (sf.cur.vj || 0)) continue;
      // 還在轉場就從現在的畫面接著換
      sf.from = sf.cur; sf.cur = want;
      const u = sf.mat.uniforms;
      u.uModeA.value = MODE[sf.from.m]; u.uVjA.value = sf.from.vj || 0;
      u.uModeB.value = MODE[want.m]; u.uVjB.value = want.vj || 0;
      u.uTrType.value = type;
      sf.trAt = now; sf.trDur = TR_MS[type];
      u.uTr.value = sf.trDur ? 0 : 1;
    }
  }
  function setChartMode(on) {
    chartMode = !!on;
    if (chartMode) ensureIcons();
    segKey = null; // 下一幀立刻重套分鏡畫面
  }
  function update(now, dt, s, show) {
    const t = s && s.t != null ? s.t : now / 1000;
    let sg, key;
    if (!show) { sg = DIR.standby(); key = "standby"; segIdx = -1; }
    else if (board && s) { segIdx = DIR.at(board, t); sg = board.segs[segIdx]; key = "b" + segIdx; }
    else { sg = DIR.idle(now / 1000); key = "i" + sg.key; segIdx = -1; }
    if (key !== segKey) { segKey = key; apply(sg, now, t); }
    for (const sf of surfaces) {
      if (!sf.trDur) continue;
      const k = (now - sf.trAt - sf.delay) / sf.trDur;
      sf.mat.uniforms.uTr.value = Math.min(1, Math.max(0, k));
      if (k >= 1) sf.trDur = 0;
    }
    wantCrowd = surfaces.some(sf => sf.cur.m === "crowd" || (sf.trDur && sf.from.m === "crowd"));
    if (wantCrowd) { ensureYouMark(); poseCam(now, board && s ? t : now / 1000, (s && s.hit) || 0); }
    else S.uYou.value.w = 0;
    // 譜面：接下來 uSpan 秒內的音符
    const bt = sh && sh.beat;
    S.uBeatX.value = bt ? (t - bt[1]) / (60 / bt[0]) : -1;
    S.uBeatP.value = bt ? 60 / bt[0] : 0.5;
    let n = 0, next = null;
    if (notes.length && board && s) {
      let lo = 0, hi = notes.length;
      while (lo < hi) { const m = (lo + hi) >> 1; if (notes[m].t + notes[m].len < t - 0.35) lo = m + 1; else hi = m; }
      for (let i = lo; i < notes.length && n < NOTE_MAX; i++) {
        const nt = notes[i];
        if (nt.t > t + S.uSpan.value * 1.05) break;
        S.uNotes.value[n++].set(nt.t - t, KIND[nt.kind] || 0, nt.len, nt.first ? 1 : 0);
        if (!next && nt.t > t) next = nt;
      }
    }
    S.uNoteN.value = n;
    // 中間的大字：這句的提示；還沒到就預告下一個（暗一點）
    if (!popOn && next && cues[next.kind]) showPop(next.kind === "call" && next.label ? next.label : cues[next.kind], "NEXT", 0.55);
    const target = popOn ? 1 : next ? 0.85 : 0;
    S.uPop.value += (target - S.uPop.value) * Math.min(1, dt * (target > S.uPop.value ? 12 : 5));
    if (!reduce && popOn) S.uPop.value = Math.max(S.uPop.value, 1 + 0.25 * Math.max(0, 1 - (now - popAt) / 300));
    // 歌詞：這句過了多久，並補畫剛切入 lyric 模式的方向
    syncLyricCanvases();
    typoV.u.t.value.x = typoH.u.t.value.x = board && s ? t - lyT0 : 99;
    typoV.u.t.value.y = typoH.u.t.value.y = lyDur;
  }

  // ── 畫觀眾鏡頭（畫面迴圈在畫主畫面之前呼叫）──
  const frustum = new Frustum(), pm = new Matrix4(), wp = new Vector3();
  const BUCKETS = mobile ? [160, 240, 360] : [160, 240, 360, 480, 640];
  function render(camera, vpH, frameMs, now) {
    frameEMA += ((frameMs || 16.7) - frameEMA) * 0.08;
    if (!wantCrowd) return;
    pm.multiplyMatrices(camera.projectionMatrix, camera.matrixWorldInverse);
    frustum.setFromProjectionMatrix(pm);
    let px = 0;
    for (const sf of surfaces) {
      if (sf.cur.m !== "crowd" && !(sf.trDur && sf.from.m === "crowd")) continue;
      sf.mesh.getWorldPosition(wp);
      if (!sf.mesh.geometry.boundingSphere) sf.mesh.geometry.computeBoundingSphere();
      const r = sf.mesh.geometry.boundingSphere.radius * Math.max(sf.mesh.scale.x, sf.mesh.scale.y);
      if (!frustum.intersectsSphere({ center: wp, radius: r })) continue;
      const d = Math.max(1, camera.position.distanceTo(wp));
      px = Math.max(px, sf.h / (2 * d * Math.tan((camera.fov * Math.PI) / 360)) * vpH);
    }
    if (px < 24) return;                                          // 看不到（或小到看不出來）就不畫
    // 解析度：螢幕在畫面上多高就畫多高（分幾檔），換檔要穩定 1 秒才換
    const want = BUCKETS.find(b => b >= px * 1.1) || BUCKETS[BUCKETS.length - 1];
    if (want !== rtWant) { rtWant = want; rtWantAt = now; }
    if (!rt || (want !== rtH && now - rtWantAt > 1000)) {
      rtH = want;
      const w = Math.round(rtH * S.uCrowdAsp.value);
      if (!rt) { rt = new WebGLRenderTarget(w, rtH, { minFilter: LinearFilter, magFilter: LinearFilter, depthBuffer: true }); S.uCrowd.value = rt.texture; }
      else rt.setSize(w, rtH);
    }
    // 一秒畫幾次：照最近幾幀多慢
    hz = frameEMA < 18 ? (mobile ? 20 : 30) : frameEMA < 24 ? (mobile ? 15 : 24) : frameEMA < 33 ? 12 : 8;
    if (px < 140) hz = Math.min(hz, 15);
    if (now - lastRender < 1000 / hz - 2) return;
    lastRender = now;
    const prev = renderer.getRenderTarget();
    renderer.setRenderTarget(rt);
    renderer.render(scene, ccam);
    renderer.setRenderTarget(prev);
    renders++;
  }

  // 現在在哪一格分鏡，給燈光師（shared/lighting.js）用；next 是下一格（沒選歌、還沒開演時沒有）
  const segNow = { type: "standby", tr: "fade", key: "standby", t0: 0, next: null };
  function currentSeg() {
    if (seg) { segNow.type = seg.type; segNow.tr = seg.tr; segNow.t0 = seg.t0; segNow.key = segIdx >= 0 ? segKey : seg.key; }
    segNow.next = (board && segIdx >= 0 && board.segs[segIdx + 1]) || null;
    return segNow;
  }
  function setLevel(v) { S.uLvl.value = v; }
  const level = () => S.uLvl.value;
  function state() {
    const bySide = r => surfaces.filter(s => s.role === r);
    const roles = {};
    for (const sf of surfaces) if (sf.role !== "side" && !(sf.role in roles)) roles[sf.role] = sf.cur.m + (sf.cur.m === "vj" ? sf.cur.vj : "");
    return {
      seg: segIdx, type: seg ? seg.type : "", cam: camShot, chartMode,
      side: bySide("side").map(s => s.cur.m + (s.cur.m === "vj" ? s.cur.vj : "")),
      roles, count: surfaces.length, tr: surfaces.map(s => +s.mat.uniforms.uTr.value.toFixed(2)),
      you: S.uYou.value.w > 0 ? +S.uYou.value.z.toFixed(2) : 0,
      crowd: { renders, hz, res: rt ? [rt.width, rt.height] : null },
      notes: S.uNoteN.value, pop: popNow, popLvl: +S.uPop.value.toFixed(2), lyric: lyText, segs: board ? board.segs.length : 0,
      board: board ? board.segs.map(x => [+x.t0.toFixed(2), x.type, x.cam]) : null
    };
  }
  function dispose() {
    if (rt) { rt.dispose(); rt = null; }
    typoV.dispose();
    typoH.dispose();
    popTex.dispose();
    youTag.dispose();
    if (iconsBuilt && S.uIcons.value && S.uIcons.value !== blankTex) {
      S.uIcons.value.dispose();
      S.uIcons.value = blankTex;
    }
    blankTex.dispose();
    if (youMark) {
      if (youMark.material.map) youMark.material.map.dispose();
      youMark.material.dispose();
      scene.remove(youMark);
      youMark = null;
    }
    for (const sf of surfaces) sf.mat.dispose();
  }
  return { add, finalize, setSong, setInfo, setLine, setSeat, setLevel, level, setChartMode, currentSeg, update, render, state, dispose, MODE_NAME };
}

// ── 畫布貼圖 ──
function canvas(w, h) {
  const c = document.createElement("canvas");
  c.width = w; c.height = h;
  return [c, c.getContext("2d")];
}

// 歌詞排版：字排在一格一格的方格裡（日文本來就是方塊字），shader 照方格算每個字的動畫
//   直書（直的螢幕）：一欄一欄由右往左，每欄從上往下；橫書（平台正面那種很寬的）：一行或兩行置中
//   u.g = (格子大小, 欄距／行距, 第一格的 y（直書）或第一行的 y, 幾欄／幾行)、u.n 每欄／每行幾個字、u.s = (寬, 高, 1 直書)
//   u.t = (這句過了幾秒, 這句多長, 動畫樣式, 總字數)；樣式 0 長大、1 落下、2 故障閃爍、3 淡入（安靜的歌、減少動態）
const ROTATE = new Set(Array.from("ー－—―〜～…‥（）()「」『』【】[]〈〉<>-~=＝"));
const SMALL = new Set(Array.from("、。，．,."));
function lyricTypo(aspect, vertical, blankTex) {
  const W = vertical ? 600 : 1600, H = Math.round(W / aspect);
  let c = null, g = null, tex = null;
  const u = {
    tex: { value: blankTex }, g: { value: new Vector4(1, 1, 0, 0) }, n: { value: new Vector4(0, 0, 0, 0) },
    s: { value: new Vector3(W, H, vertical ? 1 : 0) }, t: { value: new Vector4(99, 4, 0, 0) }
  };
  function ensure() {
    if (tex) return;
    [c, g] = canvas(W, H);
    tex = new CanvasTexture(c);
    tex.anisotropy = 4;
    u.tex.value = tex;
  }
  function groups(text) {
    const tokens = text.trim().split(/\s+/).filter(Boolean);
    const chars = Array.from(tokens.join(""));
    const N = chars.length;
    if (vertical) {
      if (tokens.length >= 2 && tokens.length <= 4 && Math.max(...tokens.map(x => Array.from(x).length)) <= 11) return tokens.map(x => Array.from(x));
      const cols = N <= 7 ? 1 : N <= 16 ? 2 : N <= 27 ? 3 : 4, per = Math.ceil(N / cols), out = [];
      for (let i = 0; i < N; i += per) out.push(chars.slice(i, i + per));
      return out;
    }
    if (N <= 12 || tokens.length < 2 && N <= 16) return [chars];
    // 兩行：在最靠近中間的空白切（沒有空白就切一半）
    let best = Math.ceil(N / 2), acc = 0, bd = 1e9;
    for (let i = 0; i < tokens.length - 1; i++) { acc += Array.from(tokens[i]).length; if (Math.abs(acc - N / 2) < bd) { bd = Math.abs(acc - N / 2); best = acc; } }
    if (bd > N * 0.25) best = Math.ceil(N / 2);
    return [chars.slice(0, best), chars.slice(best)];
  }
  function draw(text, tr, style) {
    ensure();
    g.clearRect(0, 0, W, H);
    const gr = groups(text).slice(0, 4), N = gr.reduce((a, x) => a + x.length, 0), maxN = Math.max(1, ...gr.map(x => x.length));
    let cell, pitch, y0;
    if (vertical) {
      cell = Math.min(H * 0.8 / maxN, W * 0.9 / (gr.length * 1.16), W * 0.42);
      pitch = cell * 1.16; y0 = H * 0.06;
    } else {
      cell = Math.min(H * 0.66 / gr.length / 1.1, W * 0.94 / maxN);
      pitch = cell * 1.1; y0 = Math.max(H * 0.04, (H * 0.8 - gr.length * pitch) / 2 + (pitch - cell) / 2);
    }
    g.textAlign = "center"; g.textBaseline = "middle";
    g.font = `800 ${Math.round(cell * 0.86)}px ${FONT}`;
    g.fillStyle = "#fff";
    gr.forEach((col, ci) => col.forEach((ch, j) => {
      let cx, cy;
      if (vertical) { cx = W / 2 + (gr.length - 1) / 2 * pitch - ci * pitch; cy = y0 + (j + 0.5) * cell; }
      else { cx = (W - col.length * cell) / 2 + (j + 0.5) * cell; cy = y0 + ci * pitch + cell / 2; }
      g.save(); g.translate(cx, cy);
      if (vertical && ROTATE.has(ch)) g.rotate(Math.PI / 2);
      if (vertical && SMALL.has(ch)) g.translate(cell * 0.3, -cell * 0.3);
      g.fillText(ch, 0, cell * 0.04);
      g.restore();
    }));
    if (tr) {
      let size = Math.round(vertical ? W * 0.06 : H * 0.11);
      for (;;) { g.font = `700 ${size}px ${FONT}`; if (g.measureText(tr).width <= W * 0.92 || size <= 14) break; size -= 2; }
      g.fillStyle = "rgba(226,232,240,.92)";
      g.fillText(tr, W / 2, vertical ? H * 0.93 : H * 0.91, W * 0.94);
    }
    u.g.value.set(cell, pitch, y0, gr.length);
    u.n.value.set(gr[0] ? gr[0].length : 0, gr[1] ? gr[1].length : 0, gr[2] ? gr[2].length : 0, gr[3] ? gr[3].length : 0);
    u.t.value.z = style; u.t.value.w = N;
    tex.needsUpdate = true;
  }
  function dispose() { if (tex) { tex.dispose(); tex = null; } }
  return { u, draw, dispose };
}

// 中間的大字（喊聲內容、「拍手」）：一張橫的貼圖，各塊 LED 照自己的比例縮放放進去（不變形）；首次呼叫 draw 才建畫布
function popTexture(onTex) {
  const W = 1024, H = 256;
  let c = null, g = null, tex = null;
  function draw(big, small) {
    if (!tex) { [c, g] = canvas(W, H); tex = new CanvasTexture(c); if (onTex) onTex(tex); }
    g.clearRect(0, 0, W, H);
    g.textAlign = "center"; g.textBaseline = "middle";
    let size = 150;
    for (;;) { g.font = `900 ${size}px ${FONT}`; if (g.measureText(big).width <= W * 0.94 || size <= 40) break; size -= 6; }
    g.lineJoin = "round";
    g.shadowColor = "rgba(0,0,0,.9)"; g.shadowBlur = 18;
    g.lineWidth = size * 0.09; g.strokeStyle = "rgba(2,3,8,.8)";
    g.strokeText(big, W / 2, H * 0.62);
    g.fillStyle = "#fff"; g.fillText(big, W / 2, H * 0.62);
    if (small) { g.font = `800 46px ${FONT}`; g.fillStyle = "#ffe08a"; g.fillText(small, W / 2, H * 0.15); }
    g.shadowBlur = 0;
    tex.needsUpdate = true;
  }
  function dispose() { if (tex) { tex.dispose(); tex = null; } }
  return { tex, draw, dispose };
}

// 「你在這裡」的標籤：觀眾鏡頭找到你時框旁邊那塊（首次切到「找到你」鏡頭才建畫布）
function youTexture(onTex) {
  const W = 640, H = 200;
  let c = null, g = null, tex = null;
  function draw(title, seat) {
    if (!tex) { [c, g] = canvas(W, H); tex = new CanvasTexture(c); tex.colorSpace = SRGBColorSpace; if (onTex) onTex(tex); }
    g.clearRect(0, 0, W, H);
    g.fillStyle = "rgba(255,196,64,.95)";
    const r = 40;
    g.beginPath(); g.moveTo(r, 8); g.arcTo(W - 8, 8, W - 8, H - 8, r); g.arcTo(W - 8, H - 8, 8, H - 8, r); g.arcTo(8, H - 8, 8, 8, r); g.arcTo(8, 8, W - 8, 8, r); g.fill();
    g.fillStyle = "#1a1200"; g.textAlign = "center"; g.textBaseline = "middle";
    g.font = `900 78px ${FONT}`; g.fillText(title || "YOU", W / 2, seat ? H * 0.38 : H / 2, W * 0.9);
    if (seat) { g.font = `700 44px ${FONT}`; g.fillText(seat, W / 2, H * 0.74, W * 0.9); }
    tex.needsUpdate = true;
  }
  function dispose() { if (tex) { tex.dispose(); tex = null; } }
  return { draw, ready: () => !!tex, asp: W / H, dispose };
}

// 譜面音符的圖示：喊聲、拍手、反拍、跳、揮手燈、做動作（一排六格）
function iconAtlas() {
  const S = 128;
  const [c, g] = canvas(S * 6, S);
  g.textAlign = "center"; g.textBaseline = "middle";
  const emoji = (ch, i, size = 78) => { g.font = `${size}px "Apple Color Emoji", "Segoe UI Emoji", "Noto Color Emoji", sans-serif`; g.fillText(ch, i * S + S / 2, S / 2 + 4); };
  emoji("📣", 0); emoji("👏", 1); emoji("👏", 2, 64);
  g.font = `900 30px ${FONT}`; g.fillStyle = "#fff"; g.fillText("2·4", 2 * S + S / 2, S * 0.86);
  // 跳：兩個往上的箭頭
  g.strokeStyle = "#fff"; g.lineWidth = 13; g.lineCap = "round"; g.lineJoin = "round";
  for (const dy of [12, -18]) { g.beginPath(); g.moveTo(3 * S + 32, S / 2 + dy + 14); g.lineTo(3 * S + 64, S / 2 + dy - 14); g.lineTo(3 * S + 96, S / 2 + dy + 14); g.stroke(); }
  // 揮手燈：斜的一支光棒＋弧線
  g.save(); g.translate(4 * S + S / 2, S / 2 + 6); g.rotate(-0.5);
  g.fillStyle = "#fff"; g.fillRect(-9, -44, 18, 62); g.fillStyle = "#9aa3b2"; g.fillRect(-11, 18, 22, 26);
  g.restore();
  g.lineWidth = 7; g.beginPath(); g.arc(4 * S + S / 2, S * 0.95, 52, Math.PI * 1.2, Math.PI * 1.8); g.stroke();
  emoji("🙌", 5);
  const tex = new CanvasTexture(c);
  tex.colorSpace = SRGBColorSpace;
  return tex;
}

function glowTexture() {
  const [c, g] = canvas(128, 128);
  const gr = g.createRadialGradient(64, 64, 0, 64, 64, 64);
  gr.addColorStop(0, "rgba(255,255,255,1)"); gr.addColorStop(0.18, "rgba(255,220,140,.95)"); gr.addColorStop(0.5, "rgba(255,170,60,.35)"); gr.addColorStop(1, "rgba(255,140,40,0)");
  g.fillStyle = gr; g.fillRect(0, 0, 128, 128);
  const t = new CanvasTexture(c);
  t.colorSpace = SRGBColorSpace;
  return t;
}

// ── 所有 LED 共用的 shader（實體 1.0m×0.5m 箱體接縫＋微校色差＋距離自適應 SMD 像素點陣＋HDR 線性色域＋同步舞台燈光師）──
const VERT = /* glsl */`
  varying vec2 vUv; varying vec3 vW; varying vec3 vN; varying vec3 vV; varying float vD;
  void main() {
    vUv = uv;
    vec4 wp = modelMatrix * vec4(position, 1.0);
    vW = wp.xyz;
    vN = normalize(mat3(modelMatrix) * normal);
    vV = normalize(cameraPosition - wp.xyz);
    vec4 mv = viewMatrix * wp;
    vD = -mv.z;
    gl_Position = projectionMatrix * mv;
  }`;

const FRAG = /* glsl */`
  varying vec2 vUv; varying vec3 vW; varying vec3 vN; varying vec3 vV; varying float vD;
  uniform vec3 uPal[8], uC1, uC2, uC3, uStageCol;
  uniform float uNCol, uColIdx, uTime, uSwing, uHit, uRaise, uFireK, uWarmHeat, uStrobeK, uBlackout, uHdr;
  uniform vec2 uCen;
  uniform vec4 uFrame; uniform float uGAsp, uAsp, uMirror, uModeA, uModeB, uVjA, uVjB, uTr, uTrType, uScreen, uDots, uSeed;
  uniform float uLvl, uReduce, uHouse;
  uniform sampler2D uCrowd; uniform float uCrowdAsp; uniform vec4 uYou; uniform sampler2D uYouTex; uniform float uYouAsp;
  uniform sampler2D uPopTex; uniform float uPop, uPopDim;
  uniform vec4 uNotes[${NOTE_MAX}]; uniform float uNoteN, uSpan, uBeatX, uBeatP; uniform sampler2D uIcons;
  uniform sampler2D uLyTex; uniform vec4 uLyG, uLyN, uLyT; uniform vec3 uLyS;

  float h11(float n) { return fract(sin(n * 127.1) * 43758.5453); }
  float h21(vec2 p) { return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453); }
  float noise(vec2 p) {
    vec2 i = floor(p), f = fract(p); f = f * f * (3.0 - 2.0 * f);
    return mix(mix(h21(i), h21(i + vec2(1, 0)), f.x), mix(h21(i + vec2(0, 1)), h21(i + vec2(1, 1)), f.x), f.y);
  }
  vec3 palAt(float i) {
    int k = int(mod(floor(i + .5), max(uNCol, 1.0)));
    vec3 c = uPal[0];
    for (int j = 1; j < 8; j++) if (j == k) c = uPal[j];
    return c;
  }
  // 舞台色與手燈色融合：單曲腳本或翻色時讓全場 LED 牆與光束、雷射完全統一色系
  vec3 stagePrimary() {
    float sLen = dot(uStageCol, uStageCol);
    return sLen > 0.01 ? mix(uC1, uStageCol, 0.72) : uC1;
  }
  float inside(vec2 q) { return step(0.0, q.x) * step(q.x, 1.0) * step(0.0, q.y) * step(q.y, 1.0); }
  // 貼圖照比例放進這塊（contain）、填滿（cover）；unCover 是反過來
  vec2 fitIn(vec2 uv, float a, float ta) { vec2 p = uv - .5; if (a > ta) p.x *= a / ta; else p.y *= ta / a; return p + .5; }
  float sq(float x) { return x * x; }
  vec2 fitCover(vec2 uv, float a, float ta) { vec2 p = uv - .5; if (a > ta) p.y *= ta / a; else p.x *= a / ta; return p + .5; }
  vec2 unCover(vec2 q, float a, float ta) { vec2 p = q - .5; if (a > ta) p.y /= ta / a; else p.x /= a / ta; return p + .5; }

  // 平常的 LED 畫面：深邃黑曜石舞台基底＋建築感斜向流動光幕＋呼吸地平線＋控台刻度線（世界座標，相鄰板子連成一整面）
  vec3 flow() {
    vec2 p = vW.xy - uCen;
    float t = uReduce > 0.5 ? 0.0 : uTime;
    vec3 pri = stagePrimary();
    vec3 acc = mix(uC2, vec3(0.88, 0.96, 1.0), 0.45);
    float n1 = noise(p * 0.13 + vec2(t * 0.16, -t * 0.09));
    float n2 = noise(p * 0.28 + vec2(n1 * 1.1 - t * 0.12, n1 * 0.9 + t * 0.15));
    float silk = smoothstep(0.3, 0.86, n1 * 0.52 + n2 * 0.48);
    float contour = smoothstep(0.56, 0.62, n2) * smoothstep(0.71, 0.63, n2);
    float horizon = exp(-sq(p.y * 0.13 + sin(p.x * 0.11 - t * 0.52) * 0.65) * 4.2);
    float h2 = horizon * horizon;
    // 極細建築格線（世界座標 2m 間隔）增加巨型舞台工程感
    vec2 gLine = abs(fract(p * 0.5) - 0.5);
    float grid = smoothstep(0.492, 0.475, max(gLine.x, gLine.y));
    vec3 c = vec3(0.005, 0.009, 0.018) + pri * (silk * 0.18 + horizon * 0.34 + (1.0 - grid) * 0.045);
    c += acc * (contour * 0.42 + h2 * h2 * (0.35 + uHit * 0.55 + uRaise * 0.35));
    c = mix(c, vec3(1.0, 0.38, 0.1), uFireK * 0.65);
    return c * (0.68 + uHit * 0.42 + uRaise * 0.32 + uFireK * 0.48);
  }

  // 現代日系大型 Arena／巨蛋演唱會 LED 視覺（同步 uStageCol、uSwing 拍點與 grandMA3 對稱美學）：
  //   0 建築感對稱頻閃光柱（Kinetic Monoliths）  1 水墨冷煙＋雙層電光等高線（Smoked Ink Topography）
  //   2 透視線框隧道＋掃描光刃（Lattice Corridor） 3 高潮蝕日放射光爆＋節拍衝擊波（Eclipse Nova）
  //   4 對稱立體聲波頻譜＋峰值白點（Spectrum Telemetry）
  vec3 vj(float k, vec2 g) {
    vec2 p = (g - .5) * vec2(uGAsp, 1.0);
    float t = uReduce > .5 ? 0.0 : uTime, hit = uReduce > .5 ? 0.0 : uHit;
    float sw = uReduce > .5 ? 0.0 : uSwing;
    vec3 pri = stagePrimary();
    vec3 c1 = mix(palAt(uColIdx), pri, 0.68);
    vec3 c2 = mix(palAt(uColIdx + 1.0), vec3(0.92, 0.97, 1.0), 0.48);
    vec3 bg = vec3(0.004, 0.007, 0.016), c = bg;
    float r = length(p) + 1e-3, a = atan(p.y, p.x + 1e-6);
    if (k < .5) {
      // 0: Kinetic Strobe Monoliths — grandMA3 Wings=2 中心對稱頻閃建築光柱＋白熱頂緣
      float cols = max(6.0, floor(8.0 * uGAsp + 4.0));
      float cx = floor(g.x * cols), fx = fract(g.x * cols);
      float bar = smoothstep(0.09, 0.2, fx) * smoothstep(0.91, 0.8, fx);
      float distC = abs((cx + 0.5) / cols - 0.5) * 2.0;
      float ph = fract(sw * 0.5 - distC * 1.15);
      float wingWave = ph < 0.36 ? sin((ph / 0.36) * 3.14159265) : 0.0;
      float hCol = 0.28 + 0.62 * (0.4 + 0.6 * wingWave + 0.22 * sin(cx * 1.7 + t * 2.4));
      float yDist = abs(g.y - 0.5) * 2.0;
      float body = smoothstep(hCol, hCol - 0.14, yDist);
      float cap = exp(-sq((yDist - hCol) * 36.0));
      float strobe = step(0.68, h11(cx * 4.3 + floor(sw * 2.0))) * hit;
      float scan = 0.82 + 0.18 * step(0.4, fract(g.y * 36.0 - t * 2.5));
      c += c1 * bar * body * scan * (0.28 + wingWave * 0.82);
      c += c2 * bar * (cap * 1.15 + strobe * 1.25 * smoothstep(1.0, 0.2, yDist));
      c += c1 * exp(-abs(g.y - 0.5) * 22.0) * (0.28 + hit * 0.65);
    } else if (k < 1.5) {
      // 1: Smoked Ink & Electric Contours — Ado 風格黑曜石水墨＋雙層銳利電光等高線
      vec2 q = p * 1.75;
      float w1 = noise(q + vec2(t * 0.15, -t * 0.11));
      float w2 = noise(q * 1.9 + vec2(w1 * 1.85 - t * 0.14, w1 * 1.35 + t * 0.09));
      float w3 = noise(q * 3.4 - vec2(w2 * 1.2 + t * 0.18, -t * 0.12));
      float ink = smoothstep(0.28, 0.82, w2 * 0.72 + w3 * 0.28);
      float ring1 = smoothstep(0.51, 0.555, w2) * smoothstep(0.61, 0.56, w2);
      float ring2 = smoothstep(0.68, 0.71, w2) * smoothstep(0.75, 0.715, w2);
      float vig = 1.0 - smoothstep(0.22, 1.25, r) * 0.55;
      c += c1 * ink * 0.36 * vig + c1 * ring1 * (0.95 + hit * 0.85) + c2 * ring2 * (1.2 + hit * 1.15);
    } else if (k < 2.5) {
      // 2: Perspective Lattice Corridor — 透視線框幾何隧道（呼應 That Band 鐵塔幾何視覺）＋交叉掃描光刃
      vec2 zUv = p / max(0.14, r);
      float depth = fract(0.65 / max(0.08, r) - sw * 0.28 - t * 0.35);
      float boxR = max(abs(p.x / max(uGAsp * 0.5, 0.35)), abs(p.y * 2.0));
      float frames = exp(-sq((fract(log(max(0.05, boxR)) * 1.9 - sw * 0.35 - t * 0.3) - 0.5) * 18.0));
      float spokes = exp(-sq(sin(a * 6.0 + sin(t * 0.4) * 0.4) * 14.0)) * smoothstep(0.06, 0.28, r);
      c += c1 * (frames * 0.65 + spokes * 0.42) * smoothstep(0.05, 0.35, r) * (0.7 + hit * 0.65);
      c += c2 * frames * depth * 0.55 * smoothstep(0.12, 0.55, r);
      for (int i = 0; i < 4; i++) {
        float fi = float(i);
        float ang = sin(t * (0.42 + fi * 0.11) + fi * 1.7 + uSeed) * 0.72;
        vec2 o = vec2((fi / 3.0 - 0.5) * uGAsp * 0.76, -0.56);
        vec2 d = vec2(sin(ang), cos(ang)), rel = p - o;
        float along = dot(rel, d), dist = abs(rel.x * d.y - rel.y * d.x);
        float beam = exp(-dist * dist * 680.0) * step(0.0, along) * (1.0 - smoothstep(0.45, 1.65, along));
        c += mix(c1, c2, step(1.5, fi)) * beam * (1.15 + hit * 0.95);
      }
      c += c1 * exp(-abs(g.y - 0.16) * 20.0) * (0.28 + hit * 0.52);
    } else if (k < 3.5) {
      // 3: Climax Eclipse Nova — 暗黑日蝕核心＋雙層反向旋轉放射光束＋節拍擴散衝擊波環
      float rc1 = 0.5 + 0.5 * cos(a * 14.0 - t * 2.1), rc1_2 = rc1 * rc1, rc1_4 = rc1_2 * rc1_2;
      float rays1 = rc1_4 * rc1_4 * rc1_2 * exp(-r * 0.88);
      float rc2 = 0.5 + 0.5 * cos(a * 7.0 + t * 1.3), rc2_2 = rc2 * rc2, rc2_4 = rc2_2 * rc2_2, rc2_8 = rc2_4 * rc2_4;
      float rays2 = rc2_8 * rc2_8 * exp(-r * 0.58);
      float ringPh = fract(sw * 0.5);
      float shock = exp(-sq((r - ringPh * 1.15) * 26.0)) * (1.0 - ringPh);
      float eclipse = smoothstep(0.075, 0.11, r);
      float corona = exp(-sq((r - 0.11) * 22.0));
      c += (c1 * rays1 * (0.95 + hit * 1.15) + c2 * rays2 * 0.9) * eclipse;
      c += c2 * (corona * (1.1 + hit * 1.25) + shock * 1.25);
      c += vec3(1.0, 0.44, 0.14) * uFireK * (0.38 + rays1 * 0.9 + corona * 0.8);
    } else {
      // 4: Symmetrical Audio Spectrum & Telemetry — 高反差對稱多段頻譜＋白熱峰值鎖定點＋控台刻度
      float bands = max(12.0, floor(16.0 * uGAsp + 6.0));
      float bi = floor(g.x * bands), bf = fract(g.x * bands);
      float bMask = smoothstep(0.12, 0.24, bf) * smoothstep(0.88, 0.76, bf);
      float sym = abs((bi + 0.5) / bands - 0.5) * 2.0;
      float envS = 0.5 + 0.5 * sin(sym * 9.0 - sw * 1.5 - t * 2.2);
      float env = 0.16 + 0.62 * envS * envS * (1.0 - sym * 0.45);
      env += 0.24 * h11(bi * 2.7 + floor(sw * 2.0)) * (0.45 + 0.55 * hit);
      env = clamp(env * (0.72 + hit * 0.45 + uRaise * 0.25), 0.08, 0.92);
      float ySym = abs(g.y - 0.5) * 2.0;
      float segs = smoothstep(0.14, 0.34, fract(ySym * 14.0));
      float fill = step(ySym, env) * segs;
      float peak = exp(-sq((ySym - min(0.95, env + 0.055)) * 42.0));
      c += mix(c1, c2, ySym) * bMask * fill * (0.85 + hit * 0.65);
      c += c2 * bMask * peak * 1.35;
      // 上下極細刻度線（導播時間碼視覺感）
      float tick = step(0.82, fract(g.x * 24.0)) * (step(0.955, g.y) + step(g.y, 0.045));
      c += c2 * tick * 0.38;
    }
    return c;
  }

  // 舞台／觀眾即時轉播鏡頭（IMAG）：電影級高反差調色＋變形鏡頭橫向高光絲＋微細轉播取景框與 LIVE 指示點
  vec3 crowd(vec2 uv) {
    vec2 q = fitCover(uv, uAsp, uCrowdAsp);
    vec3 raw = texture2D(uCrowd, q).rgb;
    // 橫向變形鏡頭高光拉絲（Anamorphic streak）
    vec3 sL = texture2D(uCrowd, q - vec2(0.014, 0.0)).rgb;
    vec3 sR = texture2D(uCrowd, q + vec2(0.014, 0.0)).rgb;
    float hi = smoothstep(0.45, 1.0, max(raw.r, max(raw.g, raw.b)));
    vec3 pri = stagePrimary();
    vec3 streak = max(vec3(0.0), (sL + sR) * 0.5 - 0.34) * mix(pri, vec3(0.6, 0.88, 1.0), 0.5) * 0.72;
    // 電影 S-curve 高反差＋暗部壓深同步當前舞台色調＋亮部清透白熱
    vec3 c = raw * 1.32;
    c = smoothstep(vec3(0.022), vec3(0.95), c);
    vec3 gradeTint = mix(pri * 0.08 + vec3(0.008, 0.015, 0.032), vec3(0.96, 0.98, 1.0), c);
    c = mix(c, gradeTint, 0.34) + streak + pri * hi * 0.16;
    // 細緻鏡頭暗角＋極微有機膠片顆粒
    float vig = 1.0 - smoothstep(0.32, 0.86, length((uv - 0.5) * vec2(1.0, 1.12)));
    c *= 0.58 + 0.42 * vig;
    float grain = (h21(floor(uv * 320.0) + floor(uTime * (uReduce > 0.5 ? 0.0 : 18.0))) - 0.5) * 0.028;
    c += grain;
    // 巨蛋實況轉播（IMAG）極細取景四角線與左上角微小紅點 LIVE 指示燈
    vec2 bDist = min(uv, 1.0 - uv) * vec2(uAsp, 1.0);
    float inM = step(0.026, min(bDist.x, bDist.y));
    float cornerBox = (1.0 - step(0.031, min(bDist.x, bDist.y))) * step(max(bDist.x, bDist.y), 0.095) * inM;
    c = mix(c, vec3(0.9, 0.95, 1.0), cornerBox * 0.32);
    vec2 recP = (uv - vec2(0.065, 0.945)) * vec2(uAsp, 1.0);
    float recBlink = uReduce > 0.5 ? 0.85 : (0.55 + 0.45 * sin(uTime * 4.5));
    float recDot = smoothstep(0.013, 0.008, length(recP)) * recBlink;
    c = mix(c, vec3(1.0, 0.16, 0.18), recDot * 0.85);
    if (uYou.w > .5) {
      vec2 f = unCover(uYou.xy, uAsp, uCrowdAsp);
      float k = uYou.z, h0 = .075 + .12 * (1.0 - k);
      vec2 half_ = vec2(h0 / uAsp, h0), d = abs(uv - f) / half_;
      float inBox = step(max(d.x, d.y), 1.0);
      c *= mix(1.0, .45, (1.0 - inBox) * k);
      float edge = step(.86, max(d.x, d.y)) * inBox * step(.55, min(d.x, d.y));
      vec3 amber = vec3(1.0, .78, .25);
      c = mix(c, amber * (uReduce > 0.5 ? 1.15 : (1.1 + .4 * sin(uTime * 8.0))), edge * smoothstep(.2, .6, k));
      // 標籤：框的正上方（太上面就放下面）
      float th = .065, tw = th * uYouAsp / uAsp;
      vec2 tc = vec2(clamp(f.x, tw * .5 + .02, 1.0 - tw * .5 - .02), f.y + h0 + th * .75);
      if (tc.y > 1.0 - th * .6) tc.y = f.y - h0 - th * .75;
      vec2 tu = (uv - tc) / vec2(tw, th) + .5;
      vec4 tg = texture2D(uYouTex, tu) * inside(tu);
      c = mix(c, tg.rgb, tg.a * smoothstep(.5, .9, k));
    }
    return max(vec3(0.0), c);
  }

  // 應援譜面：直的螢幕音符往下掉、橫的往左跑；三軌（拍手類／喊聲、動作／跳、揮手燈），判定線碰到時閃
  vec3 chart(vec2 uv) {
    bool vert = uAsp < 1.0;
    vec2 P = vec2(uv.x * uAsp, uv.y);
    float Al = vert ? 1.0 : uAsp, Bl = vert ? uAsp : 1.0;
    float A = vert ? P.y : P.x, B = vert ? P.x : P.y;
    float Aj = Al * (vert ? .34 : .12), As = Al * (vert ? .8 : .98);
    vec3 c1 = palAt(uColIdx), c2 = palAt(uColIdx + 1.0);
    vec3 col = vec3(.01, .012, .03) + c1 * .05;
    float lb = fract(B / Bl * 3.0);
    float lane = smoothstep(.0, .02, lb) * smoothstep(1.0, .98, lb);
    col += c1 * .035 * lane * step(Aj - .02, A) * step(A, As);
    col += c1 * .25 * (1.0 - lane) * step(A, As);
    // 拍線：小節線亮一點
    if (uBeatX > -.5) {
      float kb = ceil(uBeatX);
      for (int i = 0; i < 12; i++) {
        float kk = kb + float(i), Ak = Aj + (kk - uBeatX) * uBeatP / uSpan * (As - Aj);
        if (Ak > As) break;
        float bar = mod(kk, 4.0) < .5 ? 1.0 : .35;
        col += c2 * bar * .25 * exp(-sq((A - Ak) * 180.0));
      }
    }
    float R = min(Bl / 3.0 * .34, (As - Aj) * .1), hitK = 0.0;
    for (int i = 0; i < ${NOTE_MAX}; i++) {
      if (float(i) >= uNoteN) break;
      vec4 nt = uNotes[i];
      float kind = nt.y, ln = kind > .5 && kind < 2.5 ? 0.0 : kind > 2.5 && kind < 4.5 ? 2.0 : 1.0;
      float Bc = Bl * (ln + .5) / 3.0, An = Aj + nt.x / uSpan * (As - Aj);
      vec2 cc = vert ? vec2(Bc, An) : vec2(An, Bc);
      vec3 nc = kind < .5 ? vec3(1.0, .8, .3) : kind > 2.5 && kind < 3.5 ? vec3(1.0, .45, .55) : mix(c1, vec3(1.0), .25);
      if (nt.x < 0.0) {
        hitK = max(hitK, exp(nt.x * 10.0) * step(-.3, nt.x));
        float rr = R * (1.0 + -nt.x * 7.0), dd = abs(length(P - (vert ? vec2(Bc, Aj) : vec2(Aj, Bc))) - rr);
        col += nc * exp(-dd * dd * 9000.0) * max(0.0, 1.0 + nt.x * 3.3) * 1.5;
      }
      // 長按（喊聲、動作）：拖一條尾巴
      if (nt.z > 0.05) {
        float a0 = max(An, Aj), a1 = Aj + (nt.x + nt.z) / uSpan * (As - Aj);
        float on = step(a0, A) * step(A, min(a1, As)) * step(abs(B - Bc), R * .32);
        col = mix(col, nc * .55, on * .8);
      }
      if (nt.x < -.06 || An > As + R) continue;
      float d = length(P - cc), fade = smoothstep(As + R, As - R * .5, An);
      float disc = smoothstep(R, R * .9, d), ring = smoothstep(R * .14, .0, abs(d - R * .93));
      vec2 iu = (P - cc) / (R * 1.5) + .5;
      vec4 ic = texture2D(uIcons, vec2((kind + clamp(iu.x, 0.0, 1.0)) / 6.0, clamp(iu.y, 0.0, 1.0))) * inside(iu);
      vec3 nb = mix(vec3(.02, .025, .05), nc * .35, .7) * (kind > 1.5 && kind < 2.5 ? .4 : 1.0);
      col = mix(col, nb, disc * fade);
      col = mix(col, ic.rgb, ic.a * disc * fade);
      col += nc * ring * fade * 1.3 + nc * exp(-sq(d / R - 1.0) * 6.0) * .25 * fade;
    }
    // 判定線
    float jl = exp(-sq((A - Aj) * 120.0));
    col += mix(c1, vec3(1.0), .35 + hitK * .5) * jl * (.8 + hitK * 2.0);
    col += c1 * hitK * .25 * exp(-abs(A - Aj) * 12.0);
    // 直的螢幕：最上面一條放提示大字
    if (vert) {
      vec2 band0 = vec2(0.02, As + .015), band1 = vec2(.98, .99);
      vec2 bu = (uv - band0) / (band1 - band0);
      float bAsp = (band1.x - band0.x) * uAsp / (band1.y - band0.y);
      vec2 pu = fitIn(bu, bAsp, 4.0);
      vec4 p = texture2D(uPopTex, pu) * inside(pu) * inside(bu);
      col = mix(col, p.rgb * uPopDim, p.a * min(uPop, 1.0));
      col += c1 * p.a * max(0.0, uPop - 1.0) * 2.0;
    }
    return col;
  }

  // 歌詞動態排版：同步舞台主色、換句斜切光刃掃過、深邃墨色背景＋霓虹字緣發光
  vec3 lyric(vec2 uv) {
    vec3 pri = stagePrimary();
    vec3 c1 = mix(palAt(uColIdx), pri, 0.65), c2 = mix(palAt(uColIdx + 1.0), vec3(0.92, 0.97, 1.0), 0.45);
    float vig = 1.0 - smoothstep(0.25, 0.92, length(uv - 0.5));
    vec3 bg = vec3(.007, .009, .018) + mix(c1, c2, uv.y) * (.14 * (1.0 - uv.y) + .06 * vig);
    // 換句瞬間一道斜切電光掃過背景
    float el0 = uLyT.x;
    if (el0 < 0.65 && uReduce < 0.5) {
      float slash = exp(-sq((uv.x * 0.8 + uv.y * 0.5 - el0 * 2.1 + 0.2) * 18.0)) * (1.0 - el0 / 0.65);
      bg += c2 * slash * 0.55;
    }
    bg *= .88 + uHit * .28;
    vec2 q = fitIn(uv, uAsp, uLyS.x / uLyS.y);
    if (inside(q) < .5) return bg;
    vec2 px = vec2(q.x * uLyS.x, (1.0 - q.y) * uLyS.y);
    float cell = uLyG.x, pitch = uLyG.y, ngr = uLyG.w, grp, idx, gN = 0.0, pre = 0.0;
    vec2 o;
    bool ok;
    if (uLyS.z > .5) {
      float right = uLyS.x * .5 + (ngr - 1.0) * .5 * pitch;
      grp = floor((right - px.x) / pitch + .5);
      float cx = right - grp * pitch;
      idx = floor((px.y - uLyG.z) / cell);
      o = vec2(cx - cell * .5, uLyG.z + idx * cell);
      ok = abs(px.x - cx) < cell * .5;
    } else {
      grp = floor((px.y - uLyG.z + (pitch - cell) * .5) / pitch);
      o.y = uLyG.z + grp * pitch;
      ok = px.y >= o.y && px.y < o.y + cell;
    }
    if (grp > -.5 && grp < 3.5) {
      gN = grp < .5 ? uLyN.x : grp < 1.5 ? uLyN.y : grp < 2.5 ? uLyN.z : uLyN.w;
      pre = grp < .5 ? 0.0 : grp < 1.5 ? uLyN.x : grp < 2.5 ? uLyN.x + uLyN.y : uLyN.x + uLyN.y + uLyN.z;
    }
    if (uLyS.z < .5) { float x0 = (uLyS.x - gN * cell) * .5; idx = floor((px.x - x0) / cell); o.x = x0 + idx * cell; }
    float echo = texture2D(uLyTex, (q - .5) * .42 + vec2(.5, .62)).a;
    bg += c1 * echo * .09;
    ok = ok && grp > -.5 && grp < ngr - .5 && idx > -.5 && idx < gN - .5;
    if (!ok) { vec4 tr = texture2D(uLyTex, q); return mix(bg, tr.rgb, tr.a * clamp(uLyT.x * 2.0, 0.0, 1.0)); }
    float k = pre + idx, N = max(uLyT.w, 1.0), el = uLyT.x, du = max(uLyT.y, .6), style = uLyT.z;
    vec2 L = (px - o) / cell - .5;
    float stag = min(.09, du * .55 / N), r = clamp((el - k * stag) / .32, 0.0, 1.0);
    float fill = clamp(el / (du * .92) * N - k, 0.0, 1.0);
    float e = clamp((el - du + .25) / .35, 0.0, 1.0) * step(el, 98.0);
    float a = r, s = 1.0;
    float ir = max(0.0, 1.0 - r), ir3 = ir * ir * ir;
    if (uReduce > .5 || style > 2.5) { a = r; }
    else if (style < .5) { s = r < 1.0 ? mix(.15, 1.0, 1.0 - ir3) * (1.0 + .12 * sin(r * 3.1416)) : 1.0; }
    else if (style < 1.5) { L.y += ir3; a = step(.01, r); }
    else { L.x += (h21(vec2(k, floor(uTime * 24.0))) - .5) * .45 * (1.0 - r); a = step(h21(vec2(k * 3.1, floor(uTime * 30.0))), r * 1.4); }
    if (uReduce < .5) { L += vec2(h11(k) - .5, h11(k + 7.0) - .9) * e * .9; s *= 1.0 - e * .4; }
    a *= 1.0 - e;
    L /= s * (1.0 + uHit * .05 * (1.0 - uReduce));
    if (abs(L.x) > .5 || abs(L.y) > .5) return bg;
    vec2 tp = (o + (L + .5) * cell) / uLyS.xy;
    tp.y = 1.0 - tp.y;
    float gA = texture2D(uLyTex, tp).a, glow = texture2D(uLyTex, tp, 3.5).a;
    vec3 txt = mix(vec3(.66, .7, .78), vec3(1.08), fill);
    vec3 col = bg + mix(c1, c2, .35) * glow * a * (.42 + 1.05 * fill);
    return mix(col, txt, gA * a);
  }

  vec3 content(float m, float k, vec2 uv, vec2 g) {
    vec3 c;
    if (m < .5) c = flow();
    else if (m < 1.5) c = crowd(uv);
    else if (m < 2.5) c = chart(uv);
    else if (m < 3.5) c = lyric(uv);
    else c = vj(k, g);
    return c * (uScreen > .5 ? uLvl : .84);
  }

  void main() {
    vec2 g = uFrame.xy + vUv * uFrame.zw;
    if (uMirror > .5) g.x = 1.0 - g.x;
    vec3 c = content(uModeB, uVjB, vUv, g);
    if (uTr < 1.0) {
      float t = uTr;
      if (uTrType < 1.5) {
        // 故障：方塊錯位、橫向掃描條裂開與 RGB 色差
        vec2 blk = floor(vUv * vec2(10.0, 16.0));
        float rnd = h21(blk + floor(uTime * 30.0)), w = 1.0 - abs(t * 2.0 - 1.0);
        vec2 off = vec2((rnd - .5) * .22 * w, 0.0);
        vec3 a = content(uModeA, uVjA, vUv + off, g + off), b = content(uModeB, uVjB, vUv - off, g - off);
        c = h21(blk) < t ? b : a;
        c.r = mix(c.r, content(uModeB, uVjB, vUv + vec2(.014 * w, 0.0), g).r, w * .65);
        c.b = mix(c.b, content(uModeA, uVjA, vUv - vec2(.012 * w, 0.0), g).b, w * .5);
      } else if (uTrType < 2.5) {
        vec3 a = content(uModeA, uVjA, vUv, g);
        c = mix(a, c, step(.45, t)) + vec3(1.15) * (1.0 - abs(t * 2.2 - 1.0)) * 1.35 * (uScreen > .5 ? uLvl : .65);
      } else if (uTrType < 3.5) {
        float e = vUv.x * .7 + vUv.y * .3, x = t * 1.25 - .1;
        vec3 a = content(uModeA, uVjA, vUv, g);
        c = e < x ? c : a;
        c += mix(stagePrimary(), vec3(1.0), 0.45) * exp(-sq((e - x) * 64.0)) * 1.45 * (uScreen > .5 ? uLvl : .68);
      } else c = mix(content(uModeA, uVjA, vUv, g), c, t);
    }

    // 同步硬黑場與 JDC1 冷白頻閃／暖盲閃邊緣暈染
    float borderEdge = min(min(vUv.x, 1.0 - vUv.x), min(vUv.y, 1.0 - vUv.y));
    if (uBlackout > 0.5 && uHouse < 0.5) {
      float rimLine = (1.0 - smoothstep(0.008, 0.025, borderEdge)) * 0.22;
      c = c * 0.05 + stagePrimary() * rimLine;
    } else if (uHouse < 0.5) {
      c += vec3(0.95, 0.98, 1.05) * uStrobeK * (0.28 + 0.35 * (1.0 - smoothstep(0.0, 0.12, borderEdge)));
      c += vec3(1.0, 0.68, 0.28) * uWarmHeat * 0.08 * (1.0 - smoothstep(0.0, 0.35, borderEdge));
    }

    // 實體巡演 LED 模組箱體（1.0m × 0.5m ROE Cabinet）：極細拼接黑縫＋每箱 ±2.5% 微校色差
    vec2 cabIdx = floor(vec2(vW.x, vW.y * 2.0));
    vec2 cabUV = abs(fract(vec2(vW.x, vW.y * 2.0)) - 0.5);
    float seam = smoothstep(0.496, 0.472, max(cabUV.x, cabUV.y));
    float binJitter = 0.975 + 0.05 * h21(cabIdx + vec2(3.1, 7.3));
    vec3 binTint = mix(vec3(0.985, 0.995, 1.015), vec3(1.015, 0.995, 0.985), h21(cabIdx + vec2(11.7, 2.3)));
    c *= binJitter * binTint * (0.78 + 0.22 * seam);

    // 距離自適應 SMD LED 燈珠＋抗反光水平百葉遮光條（近看清楚、遠看平滑不閃摩爾紋）
    float nearPx = smoothstep(52.0, 14.0, vD);
    if (uDots > .5) {
      float led = smoothstep(.48, .22, length(fract(vW.xy / .12) - .5));
      c *= mix(0.86, .34 + .66 * led, 0.45 + 0.55 * nearPx);
    } else if (nearPx > 0.02) {
      float louver = 0.88 + 0.12 * smoothstep(0.18, 0.52, fract(vW.y * 22.0));
      float pitch = 0.91 + 0.09 * smoothstep(0.46, 0.24, length(fract(vW.xy * 18.0) - 0.5));
      c *= mix(1.0, louver * pitch, nearPx * 0.72);
    }

    // 斜角觀看的 LED 百葉壓暗（真實百葉在極斜視角會稍微吃掉亮度）
    float ndv = clamp(abs(dot(normalize(vN), normalize(vV))), 1e-4, 0.9999);
    float viewK = 0.68 + 0.32 * pow(ndv, 0.48);
    c *= viewK;

    // 場燈亮時的霧面碳黑 LED 百葉環境反光（帶頂燈方向性柔和光澤，避免待機螢幕像平灰方塊）
    if (uHouse > 0.01) {
      float carbonSpec = pow(1.0 - ndv, 2.2) * 0.65 + (0.35 + 0.65 * vUv.y) * 0.35;
      c += vec3(0.036, 0.044, 0.058) * uHouse * (0.55 + 0.45 * seam) * (0.45 + 0.75 * carbonSpec);
    }

    // 螢幕最外緣 1.2% 壓暗嵌入暗黑鋁框內凹槽（bezel shadow reveal）
    c *= smoothstep(0.0, .014, borderEdge);

    // 統一線性色域轉換（HDR 與 SDR 皆經 colorspace_fragment 輸出 sRGB，確保待機／並排／無 Bloom 裝置與 HDR 模式同樣深黑銳利）
    c = pow(max(c, vec3(1e-5)), vec3(2.15)) * (uHdr > 0.5 ? (1.18 + uStrobeK * 0.35) : 1.0);
    gl_FragColor = vec4(c, 1.0);
    #include <colorspace_fragment>
  }`;
