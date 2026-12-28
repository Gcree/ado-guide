#!/usr/bin/env node
// 將 16-bit 像素風 Ado 布偶依比例縮小至 32×32 精準像素格，輸出全套 15 種動作游標圖示：
//   - svg/      32×32 銳利像素 SVG（shape-rendering="crispEdges"，純 <rect> 無濾鏡，可直接用於 CSS cursor）
//   - png-32/   32×32 @1x PNG
//   - png-64/   64×64 @2x Retina 整數倍無模糊 PNG
//   - cur/      Windows .cur 游標檔（內嵌 32×32 PNG 與精準熱點座標）
//   - cursors.css   可直接引入網頁的 CSS 游標表
//   - preview.html  本機即時滑鼠移入測試頁
//   - manifest.json 各動作名稱、用途、熱點與檔案清單
//
// 用法：node tools/cursors/build.mjs

import fs from "node:fs";
import path from "node:path";
import zlib from "node:zlib";
import { fileURLToPath } from "node:url";

const __dir = path.dirname(fileURLToPath(import.meta.url));
const OUT = path.join(__dir, "out");
const W = 32;
const H = 32;

// ── 32×32 整數像素畫布 ──
function createCanvas(w = W, h = H) {
  const px = Array.from({ length: h }, () => Array(w).fill(null));
  const set = (x, y, c) => {
    const ix = Math.round(x), iy = Math.round(y);
    if (ix >= 0 && ix < w && iy >= 0 && iy < h) px[iy][ix] = c;
  };
  const rect = (x, y, rw, rh, c) => {
    for (let dy = 0; dy < rh; dy++) for (let dx = 0; dx < rw; dx++) set(x + dx, y + dy, c);
  };
  const clear = (x, y, rw = 1, rh = 1) => rect(x, y, rw, rh, null);
  const addHalo = (color = "#f8fafc", skipMask = null) => {
    const snap = px.map(r => r.slice());
    const dirs = [[-1, 0], [1, 0], [0, -1], [0, 1]];
    for (let y = 0; y < h; y++) {
      for (let x = 0; x < w; x++) {
        if (snap[y][x]) continue;
        if (skipMask && skipMask(x, y)) continue;
        for (const [dx, dy] of dirs) {
          const nx = x + dx, ny = y + dy;
          if (nx >= 0 && nx < w && ny >= 0 && ny < h && snap[ny][nx]) {
            px[y][x] = color;
            break;
          }
        }
      }
    }
  };
  return { w, h, px, set, rect, clear, addHalo };
}

// ── 色彩表（延續 shared/render.js 的 16-bit 像素 Ado 色票） ──
const C = {
  ink: "#161e31",
  hairD: "#1e3152",
  hair: "#2b446e",
  hairH: "#3f5f91",
  tealD: "#1d6f7a",
  teal: "#2fa3ad",
  tealH: "#56c4cc",
  skin: "#f7e6c9",
  skinD: "#e5cba8",
  blush: "#f2b6a8",
  eyeD: "#1a4563",
  eye: "#3ba5c7",
  eyeH: "#7ee0f5",
  mouthH: "#e06c7a",
  mouthS: "#b84458",
  mouthSL: "#f08392",
  coat: "#25314d",
  coatD: "#182135",
  shirt: "#f4f7fb",
  shirtD: "#d5deea",
  bowD: "#147da8",
  bow: "#22b2e0",
  bowH: "#70e2ff",
  leg: "#1e2a45",
  legH: "#2b3a5c",
  cyan: "#02b4f5",
  cyanL: "#7dd3fc",
  cyanXL: "#e0f2fe",
  gold: "#ffd84a",
  goldD: "#f59e0b",
  red: "#ff5a5f",
  redL: "#fecaca",
  orange: "#ff7b4a",
  pink: "#ff6fae",
  purple: "#a374ff",
  purpleL: "#c4b5fd",
  green: "#22c55e",
  greenL: "#4ee08a",
  slateD: "#334155",
  slate: "#64748b",
  slateL: "#cbd5e1",
  white: "#ffffff",
  dark: "#0b1120"
};

// ── 縮小版 16-bit 像素 Ado 核心骨架（約 19×23 px，基準點 ox, oy 為頭頂外框起點） ──
function drawAdo(g, ox, oy, opts = {}) {
  const {
    face = "cool",      // cool | happy | shout | sunglasses
    armL = "down",      // down | up | wave | grab | clap | hip | hold
    armR = "down",      // down | up | pen | clap | grab | hold
    legs = "stand",     // stand | jump | step | sneakers
    hat = null,         // null | cap | rose | phones
    penColor = C.cyan,
    lanyard = false,
    armband = false
  } = opts;

  // 1. 背後青綠色內層長髮（經典 Ado 剪影）
  g.rect(ox + 2, oy + 10, 15, 7, C.ink);
  g.rect(ox + 1, oy + 12, 17, 6, C.ink);
  g.rect(ox + 1, oy + 17, 4, 3, C.ink);
  g.rect(ox + 14, oy + 17, 4, 3, C.ink);
  g.rect(ox + 3, oy + 11, 13, 2, C.hairD);
  g.rect(ox + 2, oy + 13, 15, 4, C.teal);
  g.rect(ox + 3, oy + 13, 13, 1, C.tealD);
  g.rect(ox + 2, oy + 14, 2, 3, C.tealH);
  g.rect(ox + 15, oy + 14, 2, 3, C.tealH);
  g.rect(ox + 2, oy + 17, 2, 2, C.teal);
  g.rect(ox + 15, oy + 17, 2, 2, C.teal);
  g.set(ox + 2, oy + 19, C.tealH);
  g.set(ox + 16, oy + 19, C.tealH);

  // 2. 雙腿
  if (legs === "jump") {
    g.rect(ox + 5, oy + 19, 3, 2, C.ink);
    g.set(ox + 6, oy + 19, C.leg);
    g.rect(ox + 11, oy + 18, 3, 2, C.ink);
    g.set(ox + 12, oy + 18, C.leg);
  } else if (legs === "step") {
    g.rect(ox + 5, oy + 19, 3, 3, C.ink);
    g.rect(ox + 6, oy + 19, 1, 2, C.leg);
    g.rect(ox + 11, oy + 18, 3, 3, C.ink);
    g.rect(ox + 12, oy + 18, 1, 2, C.leg);
  } else {
    g.rect(ox + 6, oy + 19, 3, 4, C.ink);
    g.rect(ox + 7, oy + 19, 1, 3, C.leg);
    g.rect(ox + 10, oy + 19, 3, 4, C.ink);
    g.rect(ox + 11, oy + 19, 1, 3, C.leg);
    if (legs === "sneakers") {
      g.rect(ox + 6, oy + 21, 3, 1, C.shirt);
      g.set(ox + 7, oy + 21, C.cyan);
      g.rect(ox + 10, oy + 21, 3, 1, C.shirt);
      g.set(ox + 11, oy + 21, C.cyan);
    }
  }

  // 3. 身體：深藍西裝外套＋白襯衫＋招牌藍色領結
  g.rect(ox + 5, oy + 12, 9, 8, C.ink);
  g.rect(ox + 6, oy + 13, 2, 6, C.coat);
  g.rect(ox + 11, oy + 13, 2, 6, C.coat);
  g.set(ox + 6, oy + 13, C.coatD);
  g.set(ox + 12, oy + 13, C.coatD);
  g.rect(ox + 8, oy + 13, 3, 6, C.shirt);
  g.rect(ox + 8, oy + 18, 3, 1, C.shirtD);
  // 藍色蝴蝶結
  g.rect(ox + 8, oy + 13, 3, 2, C.bowD);
  g.rect(ox + 8, oy + 13, 3, 1, C.bow);
  g.set(ox + 9, oy + 14, C.bow);
  g.set(ox + 9, oy + 13, C.bowH);
  if (lanyard) {
    g.rect(ox + 8, oy + 15, 1, 2, C.purple);
    g.rect(ox + 10, oy + 15, 1, 2, C.purple);
    g.rect(ox + 8, oy + 17, 3, 2, C.ink);
    g.set(ox + 9, oy + 17, C.shirt);
  }

  // 4. 頭部與臉部
  g.rect(ox + 6, oy + 0, 7, 1, C.ink);
  g.rect(ox + 4, oy + 1, 11, 1, C.ink);
  g.rect(ox + 3, oy + 2, 13, 1, C.ink);
  g.rect(ox + 2, oy + 3, 15, 9, C.ink);
  g.rect(ox + 3, oy + 12, 13, 1, C.ink);
  g.rect(ox + 5, oy + 13, 9, 1, C.ink);
  // 臉部肌膚
  g.rect(ox + 4, oy + 5, 11, 7, C.skin);
  g.rect(ox + 5, oy + 11, 9, 1, C.skinD);
  // 招牌淚痣
  g.set(ox + 5, oy + 10, C.ink);

  // 表情
  if (face === "happy") {
    // ^ ^ 開心笑眼＋腮紅
    g.set(ox + 5, oy + 8, C.ink); g.set(ox + 6, oy + 7, C.ink); g.set(ox + 7, oy + 8, C.ink);
    g.set(ox + 11, oy + 8, C.ink); g.set(ox + 12, oy + 7, C.ink); g.set(ox + 13, oy + 8, C.ink);
    g.set(ox + 4, oy + 9, C.blush); g.set(ox + 14, oy + 9, C.blush);
    g.rect(ox + 8, oy + 10, 3, 1, C.ink);
    g.set(ox + 9, oy + 10, C.mouthH);
  } else if (face === "shout") {
    // 氣勢眉＋張口大唱
    g.rect(ox + 5, oy + 6, 2, 1, C.ink); g.set(ox + 7, oy + 7, C.ink);
    g.rect(ox + 12, oy + 6, 2, 1, C.ink); g.set(ox + 11, oy + 7, C.ink);
    g.rect(ox + 5, oy + 7, 2, 2, C.eye); g.set(ox + 6, oy + 7, C.eyeH);
    g.rect(ox + 12, oy + 7, 2, 2, C.eye); g.set(ox + 12, oy + 7, C.eyeH);
    g.rect(ox + 8, oy + 9, 3, 3, C.ink);
    g.set(ox + 9, oy + 10, C.mouthS);
    g.set(ox + 9, oy + 11, C.mouthSL);
  } else if (face === "sunglasses") {
    g.rect(ox + 4, oy + 7, 11, 1, C.dark);
    g.rect(ox + 4, oy + 8, 4, 2, C.dark);
    g.rect(ox + 11, oy + 8, 4, 2, C.dark);
    g.rect(ox + 8, oy + 8, 3, 1, C.dark);
    g.rect(ox + 5, oy + 8, 2, 1, C.cyan);
    g.set(ox + 6, oy + 9, C.cyanL);
    g.rect(ox + 12, oy + 8, 2, 1, C.cyan);
    g.set(ox + 13, oy + 9, C.cyanL);
    g.rect(ox + 8, oy + 11, 3, 1, C.ink);
  } else {
    // cool 經典酷眼
    g.rect(ox + 5, oy + 7, 3, 1, C.ink);
    g.rect(ox + 5, oy + 8, 3, 2, C.eye);
    g.rect(ox + 5, oy + 8, 3, 1, C.eyeD);
    g.set(ox + 6, oy + 9, C.eyeH);
    g.rect(ox + 11, oy + 7, 3, 1, C.ink);
    g.rect(ox + 11, oy + 8, 3, 2, C.eye);
    g.rect(ox + 11, oy + 8, 3, 1, C.eyeD);
    g.set(ox + 12, oy + 9, C.eyeH);
    g.set(ox + 8, oy + 11, C.ink); g.set(ox + 9, oy + 10, C.ink); g.set(ox + 10, oy + 11, C.ink);
  }

  // 頭髮前景（瀏海＋兩側鬢角）
  g.rect(ox + 6, oy + 1, 7, 1, C.hair);
  g.rect(ox + 4, oy + 2, 11, 3, C.hair);
  g.rect(ox + 3, oy + 3, 13, 2, C.hair);
  g.rect(ox + 6, oy + 2, 3, 1, C.hairH);
  g.rect(ox + 11, oy + 2, 2, 1, C.hairH);
  // 三撮瀏海
  g.rect(ox + 4, oy + 5, 3, 1, C.hair); g.set(ox + 5, oy + 6, C.hairD);
  g.rect(ox + 8, oy + 5, 3, 1, C.hair); g.set(ox + 9, oy + 6, C.hairD);
  g.rect(ox + 12, oy + 5, 3, 1, C.hair); g.set(ox + 13, oy + 6, C.hairD);
  // 兩側長鬢角
  g.rect(ox + 3, oy + 4, 1, 9, C.hair);
  g.rect(ox + 3, oy + 11, 1, 3, C.hairD);
  g.rect(ox + 15, oy + 4, 1, 9, C.hair);
  g.rect(ox + 15, oy + 11, 1, 3, C.hairD);

  // 5. 雙手（依動作擺位）
  // 左手
  if (armL === "grab") {
    // 向左外張的抓握手掌
    g.rect(ox - 1, oy + 10, 4, 5, C.ink);
    g.rect(ox + 2, oy + 12, 3, 4, C.ink);
    g.rect(ox + 2, oy + 13, 2, 2, C.coat);
    g.rect(ox + 0, oy + 11, 2, 3, C.skin);
    g.set(ox + 0, oy + 11, C.white);
    g.set(ox + 1, oy + 13, C.skinD);
  } else if (armL === "up" || armL === "wave") {
    g.rect(ox + 1, oy + 10, 4, 4, C.ink);
    g.rect(ox + 2, oy + 12, 3, 2, C.coat);
    g.rect(ox + 2, oy + 10, 2, 2, C.skin);
  } else if (armL === "clap") {
    g.rect(ox + 4, oy + 13, 5, 4, C.ink);
    g.rect(ox + 5, oy + 14, 2, 2, C.coat);
    g.rect(ox + 7, oy + 14, 2, 2, C.skin);
  } else if (armL === "hold") {
    g.rect(ox + 3, oy + 13, 4, 4, C.ink);
    g.rect(ox + 4, oy + 14, 2, 2, C.coat);
    g.rect(ox + 5, oy + 14, 2, 2, C.skin);
  } else {
    g.rect(ox + 3, oy + 13, 3, 4, C.ink);
    g.rect(ox + 4, oy + 14, 2, 2, C.coat);
    g.set(ox + 3, oy + 15, C.shirt);
    g.set(ox + 4, oy + 16, C.shirtD);
  }
  if (armband) {
    g.rect(ox + 3, oy + 14, 3, 1, C.red);
    g.set(ox + 4, oy + 14, C.redL);
  }

  // 右手
  if (armR === "grab") {
    // 向右外張的抓握手掌
    g.rect(ox + 16, oy + 10, 4, 5, C.ink);
    g.rect(ox + 14, oy + 12, 3, 4, C.ink);
    g.rect(ox + 15, oy + 13, 2, 2, C.coat);
    g.rect(ox + 17, oy + 11, 2, 3, C.skin);
    g.set(ox + 18, oy + 11, C.white);
    g.set(ox + 17, oy + 13, C.skinD);
  } else if (armR === "up") {
    g.rect(ox + 14, oy + 10, 4, 4, C.ink);
    g.rect(ox + 14, oy + 12, 3, 2, C.coat);
    g.rect(ox + 15, oy + 10, 2, 2, C.skin);
  } else if (armR === "clap") {
    g.rect(ox + 10, oy + 13, 5, 4, C.ink);
    g.rect(ox + 12, oy + 14, 2, 2, C.coat);
    g.rect(ox + 10, oy + 14, 2, 2, C.skin);
  } else if (armR === "hold") {
    g.rect(ox + 12, oy + 13, 4, 4, C.ink);
    g.rect(ox + 13, oy + 14, 2, 2, C.coat);
    g.rect(ox + 12, oy + 14, 2, 2, C.skin);
  } else if (armR === "pen") {
    // 舉起發光手燈（完整留白給白光暈）
    g.rect(ox + 16, oy + 4, 4, 9, C.ink);
    g.rect(ox + 17, oy + 5, 2, 6, penColor);
    g.set(ox + 17, oy + 5, C.white);
    g.set(ox + 18, oy + 6, "#fef08a");
    g.rect(ox + 17, oy + 11, 2, 2, C.slateL);
    g.rect(ox + 14, oy + 12, 4, 4, C.ink);
    g.rect(ox + 14, oy + 13, 2, 2, C.coat);
    g.rect(ox + 16, oy + 13, 2, 2, C.skin);
  } else {
    g.rect(ox + 13, oy + 13, 3, 4, C.ink);
    g.rect(ox + 13, oy + 14, 2, 2, C.coat);
    g.set(ox + 15, oy + 15, C.shirt);
    g.set(ox + 14, oy + 16, C.shirtD);
  }

  // 6. 頭飾（糾察帽／藍玫瑰／耳機）
  if (hat === "cap") {
    g.rect(ox + 4, oy - 1, 11, 3, C.ink);
    g.rect(ox + 5, oy + 0, 9, 2, C.legH);
    g.rect(ox + 2, oy + 2, 15, 2, C.ink);
    g.rect(ox + 3, oy + 2, 13, 1, C.red);
    g.rect(ox + 8, oy - 2, 3, 2, C.ink);
    g.set(ox + 9, oy - 1, C.red);
  } else if (hat === "rose") {
    g.rect(ox + 2, oy + 0, 5, 5, C.ink);
    g.set(ox + 1, oy + 2, C.greenL);
    g.set(ox + 7, oy + 1, C.green);
    g.rect(ox + 3, oy + 1, 3, 3, "#1d4ed8");
    g.rect(ox + 3, oy + 1, 2, 2, C.cyan);
    g.set(ox + 4, oy + 2, C.cyanXL);
  } else if (hat === "phones") {
    g.rect(ox + 4, oy - 1, 11, 1, C.dark);
    g.rect(ox + 2, oy + 0, 2, 2, C.dark);
    g.rect(ox + 15, oy + 0, 2, 2, C.dark);
    g.rect(ox + 1, oy + 5, 3, 5, C.dark);
    g.rect(ox + 15, oy + 5, 3, 5, C.dark);
    g.rect(ox + 2, oy + 6, 1, 3, C.cyan);
    g.rect(ox + 16, oy + 6, 1, 3, C.cyan);
  }
}

// ── 左上角精準像素游標箭頭（熱點 1,1） ──
function drawArrow(g, ax = 1, ay = 1, fill = C.cyan, accent = C.white) {
  const rows = [
    [0, 1],
    [0, 2],
    [0, 3],
    [0, 4],
    [0, 5],
    [0, 6],
    [0, 7],
    [0, 8],
    [0, 5],
    [0, 3],
    [0, 2]
  ];
  // 黑色外框
  for (let r = 0; r < rows.length; r++) {
    const [s, e] = rows[r];
    for (let c = s; c <= e; c++) g.set(ax + c, ay + r, C.ink);
  }
  // 內部填色
  for (let r = 1; r <= 7; r++) {
    for (let c = 1; c < rows[r][1]; c++) {
      g.set(ax + c, ay + r, c === 1 && r <= 5 ? accent : fill);
    }
  }
  g.set(ax + 1, ay + 8, fill);
  g.set(ax + 1, ay + 9, fill);
  // 小尾巴
  g.rect(ax + 4, ay + 8, 2, 2, C.ink);
  g.rect(ax + 5, ay + 9, 2, 2, C.ink);
  g.set(ax + 4, ay + 8, fill);
  g.set(ax + 5, ay + 9, fill);
}

// ── 定義 15 種動作游標 ──
const CURSORS = [
  {
    id: "default",
    css: "default",
    zh: "預設指標",
    en: "Default",
    desc: "經典酷臉 Ado ＋ 左上角藍白像素箭頭",
    hot: [1, 1],
    draw(g) {
      drawAdo(g, 11, 7, { face: "cool", armL: "down", armR: "down" });
      drawArrow(g, 1, 1, C.cyan, C.white);
      g.addHalo();
    }
  },
  {
    id: "pointer",
    css: "pointer",
    zh: "連結點選（舉手燈）",
    en: "Pointer (Penlight)",
    desc: "開心 Ado 左手斜舉發光青藍手燈，燈尖即點擊熱點",
    hot: [3, 2],
    draw(g) {
      drawAdo(g, 10, 7, { face: "happy", armL: "up", armR: "down" });
      // 斜向青藍手燈指向左上 (3,2)
      const blade = [[3, 2], [4, 3], [5, 4], [6, 5], [7, 6], [8, 7], [9, 8], [10, 9]];
      for (const [x, y] of blade) {
        g.rect(x - 1, y - 1, 3, 3, C.ink);
      }
      for (let i = 0; i < blade.length; i++) {
        const [x, y] = blade[i];
        g.set(x, y, i < 6 ? C.cyan : C.shirtD);
        if (i < 5) g.set(x + 1, y, C.cyanL);
      }
      g.set(3, 2, C.white);
      // 燈尖星光
      g.set(1, 4, C.gold); g.set(5, 1, C.gold);
      g.addHalo();
    }
  },
  {
    id: "text",
    css: "text",
    zh: "文字輸入（筆記本）",
    en: "Text (I-Beam)",
    desc: "左側高對比像素 I-Beam ＋ 抱著筆記本專注看的 Ado",
    hot: [4, 15],
    draw(g) {
      // 左側清晰 I-beam（中心 x=4, y=7..23）
      g.rect(1, 6, 7, 3, C.ink);
      g.rect(3, 8, 3, 14, C.ink);
      g.rect(1, 22, 7, 3, C.ink);
      g.rect(2, 7, 5, 1, C.cyan);
      g.rect(4, 8, 1, 14, C.white);
      g.rect(2, 23, 5, 1, C.cyan);
      // 右側抱筆記本的 Ado
      drawAdo(g, 11, 7, { face: "cool", armL: "hold", armR: "hold" });
      // 筆記本
      g.rect(16, 20, 9, 7, C.ink);
      g.rect(17, 21, 7, 5, "#0284c7");
      g.rect(18, 21, 5, 5, C.shirt);
      g.rect(19, 22, 3, 1, C.slate);
      g.rect(19, 24, 3, 1, C.slate);
      g.addHalo();
    }
  },
  {
    id: "grab",
    css: "grab",
    zh: "可拖曳（張手準備）",
    en: "Grab (Open)",
    desc: "雙手向外張開準備抓起卡片的開心 Ado",
    hot: [16, 16],
    draw(g) {
      drawAdo(g, 6, 6, { face: "happy", armL: "grab", armR: "grab", legs: "step" });
      // 雙手上方抓握動態小弧線
      g.rect(3, 12, 2, 1, C.ink); g.set(3, 13, C.cyan);
      g.rect(26, 12, 2, 1, C.ink); g.set(27, 13, C.cyan);
      g.addHalo();
    }
  },
  {
    id: "grabbing",
    css: "grabbing",
    zh: "拖曳中（緊抱唱片）",
    en: "Grabbing (Vinyl)",
    desc: "緊緊抱住黑膠唱片搬運中的 Ado",
    hot: [16, 16],
    draw(g) {
      drawAdo(g, 6, 6, { face: "cool", armL: "hold", armR: "hold", legs: "jump" });
      // 圓潤黑膠唱片（去四角呈圓形）
      g.rect(12, 17, 7, 9, C.dark);
      g.rect(11, 18, 9, 7, C.dark);
      g.rect(10, 19, 11, 5, C.dark);
      g.rect(12, 19, 7, 5, "#1e293b");
      g.rect(13, 18, 5, 7, "#1e293b");
      // 唱片亮光弧線與青藍圓標
      g.set(12, 19, C.slateL); g.set(13, 18, C.slate);
      g.rect(14, 20, 3, 3, C.cyan);
      g.set(15, 21, C.dark);
      // 緊握在唱片兩側的雙手
      g.rect(9, 20, 3, 3, C.ink); g.rect(10, 21, 2, 1, C.skin);
      g.rect(19, 20, 3, 3, C.ink); g.rect(19, 21, 2, 1, C.skin);
      g.addHalo();
    }
  },
  {
    id: "wait",
    css: "wait",
    zh: "載入忙碌（戴耳機）",
    en: "Wait (Headphones)",
    desc: "戴著發光耳機聽音樂等待中，頭頂浮動金藍音符",
    hot: [16, 16],
    draw(g) {
      drawAdo(g, 6, 7, { face: "happy", armL: "down", armR: "down", hat: "phones" });
      // 右上深框金音符（深淺底都高對比）
      g.rect(24, 2, 6, 4, C.ink); g.rect(24, 5, 3, 4, C.ink); g.rect(22, 7, 5, 4, C.ink);
      g.rect(25, 3, 4, 1, C.gold); g.rect(25, 4, 1, 4, C.gold);
      g.rect(23, 8, 3, 2, C.gold); g.set(23, 8, C.white);
      // 左上深框青音符 ♪（旗標朝右）
      g.rect(3, 3, 5, 3, C.ink); g.rect(3, 5, 3, 4, C.ink); g.rect(1, 7, 5, 4, C.ink);
      g.rect(4, 4, 3, 1, C.cyan); g.rect(4, 5, 1, 3, C.cyan);
      g.rect(2, 8, 3, 2, C.cyan); g.set(2, 8, C.cyanXL);
      g.addHalo();
    }
  },
  {
    id: "progress",
    css: "progress",
    zh: "背景處理（箭頭＋揮手燈）",
    en: "Progress (Arrow + Lightstick)",
    desc: "左上像素箭頭可正常點擊 ＋ 右側揮動金色手燈的 Ado",
    hot: [1, 1],
    draw(g) {
      drawAdo(g, 10, 7, { face: "happy", armL: "down", armR: "pen", penColor: C.gold });
      drawArrow(g, 1, 1, C.cyan, C.white);
      // 燈尖應援星點
      g.set(25, 9, C.ink); g.set(25, 10, C.cyan);
      g.set(29, 8, C.ink); g.set(29, 9, C.goldD);
      g.addHalo();
    }
  },
  {
    id: "help",
    css: "help",
    zh: "說明求助（問號）",
    en: "Help (?)",
    desc: "左上像素箭頭 ＋ 旁邊冒出金黃問號徽章的 Ado",
    hot: [1, 1],
    draw(g) {
      drawAdo(g, 10, 8, { face: "cool", armL: "down", armR: "up" });
      drawArrow(g, 1, 1, C.cyan, C.white);
      // 右上圓角深藍問號徽章
      g.rect(24, 1, 5, 9, C.ink);
      g.rect(23, 2, 7, 7, C.ink);
      g.rect(24, 2, 5, 7, C.hairD);
      g.rect(25, 2, 3, 1, C.gold);
      g.set(28, 3, C.gold);
      g.rect(26, 4, 2, 1, C.gold);
      g.set(26, 5, C.gold);
      g.set(26, 7, C.gold);
      g.addHalo();
    }
  },
  {
    id: "not-allowed",
    css: "not-allowed",
    zh: "禁止不可點（糾察 Ado）",
    en: "Not Allowed (Ban)",
    desc: "戴糾察帽＋紅袖章搖頭制止 ＋ 紅色圓形禁止標誌",
    hot: [16, 16],
    draw(g) {
      drawAdo(g, 4, 8, { face: "shout", armL: "up", armR: "down", hat: "cap", armband: true });
      // 右上圓形紅色禁止標誌 ⊘（去除四角成圓形）
      g.rect(22, 2, 5, 9, C.ink);
      g.rect(21, 3, 7, 7, C.ink);
      g.rect(20, 4, 9, 5, C.ink);
      // 紅環
      g.rect(22, 3, 5, 7, C.red);
      g.rect(21, 4, 7, 5, C.red);
      // 內部深色圓洞 + 斜槓
      g.rect(23, 4, 3, 5, C.dark);
      g.rect(22, 5, 5, 3, C.dark);
      for (let i = 0; i < 5; i++) g.set(22 + i, 4 + i, C.red);
      g.addHalo();
    }
  },
  {
    id: "zoom-in",
    css: "zoom-in",
    zh: "放大搜尋（放大鏡）",
    en: "Zoom In (Magnifier)",
    desc: "左上發光放大鏡（含 + 號）＋ 仔細觀察的 Ado",
    hot: [7, 7],
    draw(g) {
      drawAdo(g, 12, 8, { face: "cool", armL: "hold", armR: "down" });
      // 像素放大鏡（中心 7,7）
      g.rect(4, 2, 7, 11, C.ink);
      g.rect(2, 4, 11, 7, C.ink);
      g.rect(3, 3, 9, 9, C.ink);
      g.rect(4, 4, 7, 7, C.cyanL);
      g.rect(4, 4, 3, 2, C.cyanXL);
      // 內嵌 + 號
      g.rect(5, 7, 5, 1, C.ink);
      g.rect(7, 5, 1, 5, C.ink);
      // 握把
      g.rect(11, 11, 3, 3, C.ink);
      g.rect(13, 13, 3, 3, C.ink);
      g.set(12, 12, C.slateL);
      g.set(14, 14, C.slate);
      g.addHalo();
    }
  },
  {
    id: "move",
    css: "move",
    zh: "移動（跳躍四向箭頭）",
    en: "Move (Jump 4-Way)",
    desc: "興奮跳躍的 Ado ＋ 上下左右高對比四向像素箭頭",
    hot: [16, 16],
    draw(g) {
      drawAdo(g, 6, 6, { face: "happy", armL: "up", armR: "up", legs: "jump" });
      // 上箭頭（深框＋青填）
      g.rect(14, 1, 3, 1, C.ink); g.rect(13, 2, 5, 1, C.ink); g.rect(12, 3, 7, 2, C.ink);
      g.set(15, 2, C.cyanL); g.rect(14, 3, 3, 1, C.cyan);
      // 下箭頭
      g.rect(12, 27, 7, 2, C.ink); g.rect(13, 29, 5, 1, C.ink); g.rect(14, 30, 3, 1, C.ink);
      g.rect(14, 28, 3, 1, C.cyan); g.set(15, 29, C.cyanL);
      // 左箭頭
      g.rect(1, 15, 1, 3, C.ink); g.rect(2, 14, 1, 5, C.ink); g.rect(3, 13, 2, 7, C.ink);
      g.set(2, 16, C.cyanL); g.rect(3, 15, 1, 3, C.cyan);
      // 右箭頭
      g.rect(27, 13, 2, 7, C.ink); g.rect(29, 14, 1, 5, C.ink); g.rect(30, 15, 1, 3, C.ink);
      g.rect(28, 15, 1, 3, C.cyan); g.set(29, 16, C.cyanL);
      g.addHalo();
    }
  },
  {
    id: "crosshair",
    css: "crosshair",
    zh: "精準選取（墨鏡瞄準）",
    en: "Crosshair (Cool Shades)",
    desc: "左上清晰準星（熱點 7,7）＋ 戴酷炫墨鏡的 Ado",
    hot: [7, 7],
    draw(g) {
      drawAdo(g, 12, 8, { face: "sunglasses", armL: "down", armR: "down" });
      // 左上準星（中心 7,7）
      g.rect(6, 1, 3, 5, C.ink); g.rect(7, 2, 1, 3, C.cyan);
      g.rect(6, 9, 3, 5, C.ink); g.rect(7, 10, 1, 3, C.cyan);
      g.rect(1, 6, 5, 3, C.ink); g.rect(2, 7, 3, 1, C.cyan);
      g.rect(9, 6, 5, 3, C.ink); g.rect(10, 7, 3, 1, C.cyan);
      g.set(7, 7, C.red);
      g.addHalo();
    }
  },
  {
    id: "sing",
    css: "pointer",
    zh: "大合唱應援（麥克風）",
    en: "Cheer: Sing (Mic)",
    desc: "高舉舞台麥克風熱情大喊唱歌 ＋ 掛繩與漂浮音符",
    hot: [4, 4],
    draw(g) {
      drawAdo(g, 10, 7, { face: "shout", armL: "up", armR: "down", lanyard: true });
      // 麥克風握把斜向連接到左手 (11,17)
      const stem = [[6, 7], [7, 8], [8, 9], [9, 10], [10, 11], [11, 13], [11, 15]];
      for (const [x, y] of stem) g.rect(x - 1, y - 1, 3, 3, C.ink);
      for (let i = 0; i < 5; i++) g.set(stem[i][0], stem[i][1], i === 0 ? C.cyan : C.slate);
      g.set(10, 12, C.slate); g.set(11, 14, C.slate);
      // 麥克風圓頭（指向左上 4,4）
      g.rect(3, 2, 4, 6, C.ink);
      g.rect(2, 3, 6, 4, C.ink);
      g.rect(3, 3, 4, 4, C.slateL);
      g.set(4, 3, C.white); g.set(3, 4, C.white);
      g.set(6, 5, C.cyan); g.set(5, 6, C.slate);
      // 漂浮深框紫音符 ♪（旗標朝右）與右側青音符
      g.rect(3, 13, 5, 3, C.ink); g.rect(3, 15, 3, 4, C.ink); g.rect(1, 17, 5, 4, C.ink);
      g.rect(4, 14, 3, 1, C.purpleL); g.rect(4, 15, 1, 3, C.purpleL);
      g.rect(2, 18, 3, 2, C.purple); g.set(2, 18, C.white);
      g.rect(26, 2, 4, 4, C.ink); g.set(27, 3, C.cyan); g.set(28, 4, C.cyanL);
      g.addHalo();
    }
  },
  {
    id: "clap",
    css: "pointer",
    zh: "拍手應援（閃光拍點）",
    en: "Cheer: Clap",
    desc: "開心雙手拍掌 ＋ 高對比金色拍點星光綻放",
    hot: [16, 16],
    draw(g) {
      drawAdo(g, 6, 7, { face: "happy", armL: "clap", armR: "clap", legs: "step" });
      // 頭頂深框金色節拍光芒（深淺底都清晰）
      g.rect(14, 1, 3, 4, C.ink); g.rect(15, 2, 1, 2, C.gold);
      g.rect(10, 2, 3, 3, C.ink); g.set(11, 3, C.gold); g.set(10, 2, C.goldD);
      g.rect(18, 2, 3, 3, C.ink); g.set(19, 3, C.gold); g.set(20, 2, C.goldD);
      // 左右拍點星光
      g.rect(1, 17, 5, 3, C.ink); g.rect(2, 16, 3, 5, C.ink);
      g.rect(2, 18, 3, 1, C.gold); g.rect(3, 17, 1, 3, C.gold); g.set(3, 18, C.white);
      g.rect(25, 17, 5, 3, C.ink); g.rect(26, 16, 3, 5, C.ink);
      g.rect(26, 18, 3, 1, C.gold); g.rect(27, 17, 1, 3, C.gold); g.set(27, 18, C.white);
      g.addHalo();
    }
  },
  {
    id: "rose",
    css: "pointer",
    zh: "藍玫瑰彩蛋（Dress Code）",
    en: "Dress Code: Blue Rose",
    desc: "頭戴藍玫瑰髮飾、穿球鞋、左手舉起藍玫瑰指向左上",
    hot: [4, 4],
    draw(g) {
      drawAdo(g, 11, 7, { face: "happy", armL: "up", armR: "down", hat: "rose", legs: "sneakers" });
      // 綠莖斜向連接至左手 (12,17)
      const stem = [[7, 9], [8, 10], [9, 11], [10, 12], [11, 14], [12, 16]];
      for (const [x, y] of stem) g.rect(x - 1, y - 1, 3, 3, C.ink);
      for (const [x, y] of stem) g.set(x, y, C.green);
      // 莖上小綠葉
      g.rect(6, 11, 3, 2, C.ink); g.set(7, 12, C.greenL);
      g.rect(9, 10, 3, 2, C.ink); g.set(10, 11, C.greenL);
      // 層次藍玫瑰花苞（指向左上 4,4）
      g.rect(3, 2, 5, 7, C.ink);
      g.rect(2, 3, 7, 5, C.ink);
      g.rect(3, 3, 5, 5, "#1d4ed8");
      g.rect(3, 3, 4, 4, C.cyan);
      g.rect(4, 4, 2, 2, C.cyanL);
      g.set(4, 4, C.white);
      g.set(6, 6, "#1e3a8a");
      // 飄落藍色小花瓣（深框高對比）
      g.rect(1, 17, 4, 4, C.ink); g.rect(2, 18, 2, 2, C.cyan); g.set(2, 18, C.cyanXL);
      g.addHalo();
    }
  }
];

// ── 編碼工具：SVG、純 Node PNG（無外部依賴）、Windows .CUR（內嵌 PNG + 熱點） ──
function hexToRgba(hex) {
  const n = parseInt(hex.slice(1), 16);
  return [(n >> 16) & 255, (n >> 8) & 255, n & 255, 255];
}

function toSvg(g) {
  // 合併同行相鄰同色像素，讓 SVG 體積更精簡
  const rects = [];
  for (let y = 0; y < g.h; y++) {
    let x = 0;
    while (x < g.w) {
      const c = g.px[y][x];
      if (!c) { x++; continue; }
      let len = 1;
      while (x + len < g.w && g.px[y][x + len] === c) len++;
      rects.push(`<rect x="${x}" y="${y}" width="${len}" height="1" fill="${c}"/>`);
      x += len;
    }
  }
  return `<svg xmlns="http://www.w3.org/2000/svg" width="${g.w}" height="${g.h}" viewBox="0 0 ${g.w} ${g.h}" shape-rendering="crispEdges">${rects.join("")}</svg>\n`;
}

// CRC32 table for PNG chunks
const CRC_TABLE = new Uint32Array(256);
for (let i = 0; i < 256; i++) {
  let c = i;
  for (let k = 0; k < 8; k++) c = (c & 1) ? (0xedb88320 ^ (c >>> 1)) : (c >>> 1);
  CRC_TABLE[i] = c >>> 0;
}
function crc32(buf) {
  let c = 0xffffffff;
  for (let i = 0; i < buf.length; i++) c = CRC_TABLE[(c ^ buf[i]) & 0xff] ^ (c >>> 8);
  return (c ^ 0xffffffff) >>> 0;
}
function pngChunk(type, data) {
  const t = Buffer.from(type, "ascii");
  const len = Buffer.alloc(4);
  len.writeUInt32BE(data.length, 0);
  const crc = Buffer.alloc(4);
  crc.writeUInt32BE(crc32(Buffer.concat([t, data])), 0);
  return Buffer.concat([len, t, data, crc]);
}
function toPng(g, scale = 1) {
  const pw = g.w * scale, ph = g.h * scale;
  const raw = Buffer.alloc((pw * 4 + 1) * ph);
  for (let y = 0; y < ph; y++) {
    const rowOff = y * (pw * 4 + 1);
    raw[rowOff] = 0; // filter: None
    const sy = Math.floor(y / scale);
    for (let x = 0; x < pw; x++) {
      const col = g.px[sy][Math.floor(x / scale)];
      if (!col) continue;
      const [r, gr, b, a] = hexToRgba(col);
      const off = rowOff + 1 + x * 4;
      raw[off] = r; raw[off + 1] = gr; raw[off + 2] = b; raw[off + 3] = a;
    }
  }
  const ihdr = Buffer.alloc(13);
  ihdr.writeUInt32BE(pw, 0);
  ihdr.writeUInt32BE(ph, 4);
  ihdr[8] = 8; // bit depth
  ihdr[9] = 6; // RGBA
  const idat = zlib.deflateSync(raw, { level: 9 });
  return Buffer.concat([
    Buffer.from([137, 80, 78, 71, 13, 10, 26, 10]),
    pngChunk("IHDR", ihdr),
    pngChunk("IDAT", idat),
    pngChunk("IEND", Buffer.alloc(0))
  ]);
}

// Windows .CUR（ICONDIR type=2 + ICONDIRENTRY 內含熱點 X/Y + PNG 圖像資料）
function toCur(pngBuf, w, h, hotX, hotY) {
  const header = Buffer.alloc(6);
  header.writeUInt16LE(0, 0); // reserved
  header.writeUInt16LE(2, 2); // type 2 = CUR
  header.writeUInt16LE(1, 4); // image count = 1
  const entry = Buffer.alloc(16);
  entry[0] = w >= 256 ? 0 : w;
  entry[1] = h >= 256 ? 0 : h;
  entry[2] = 0; // palette colors
  entry[3] = 0; // reserved
  entry.writeUInt16LE(hotX, 4);
  entry.writeUInt16LE(hotY, 6);
  entry.writeUInt32LE(pngBuf.length, 8);
  entry.writeUInt32LE(22, 12); // image offset = 6 + 16
  return Buffer.concat([header, entry, pngBuf]);
}

// ── 輸出全部檔案 ──
for (const sub of ["svg", "png-32", "png-64", "cur"]) {
  fs.mkdirSync(path.join(OUT, sub), { recursive: true });
}

const manifest = [];
const cssLines = [
  "/* 16-bit 像素風 Ado 游標圖示集（32×32 精準像素，自動生成自 tools/cursors/build.mjs） */",
  ":root {"
];

for (const item of CURSORS) {
  const g = createCanvas(W, H);
  item.draw(g);
  const svg = toSvg(g);
  const png32 = toPng(g, 1);
  const png64 = toPng(g, 2);
  const cur = toCur(png32, W, H, item.hot[0], item.hot[1]);

  fs.writeFileSync(path.join(OUT, "svg", `${item.id}.svg`), svg);
  fs.writeFileSync(path.join(OUT, "png-32", `${item.id}.png`), png32);
  fs.writeFileSync(path.join(OUT, "png-64", `${item.id}.png`), png64);
  fs.writeFileSync(path.join(OUT, "cur", `${item.id}.cur`), cur);

  cssLines.push(`  --cursor-ado-${item.id}: url("svg/${item.id}.svg") ${item.hot[0]} ${item.hot[1]}, ${item.css};`);
  manifest.push({
    id: item.id,
    css: item.css,
    zh: item.zh,
    en: item.en,
    desc: item.desc,
    size: [W, H],
    hotspot: item.hot,
    files: {
      svg: `svg/${item.id}.svg`,
      png32: `png-32/${item.id}.png`,
      png64: `png-64/${item.id}.png`,
      cur: `cur/${item.id}.cur`
    }
  });
}

cssLines.push("}", "");
cssLines.push("/* 直接套用範例 */");
cssLines.push(".ado-cursors { cursor: var(--cursor-ado-default); }");
cssLines.push(".ado-cursors :is(a, button, [role='button'], summary, label) { cursor: var(--cursor-ado-pointer); }");
cssLines.push(".ado-cursors :is(input[type='text'], input[type='search'], textarea) { cursor: var(--cursor-ado-text); }");
cssLines.push(".ado-cursors [disabled] { cursor: var(--cursor-ado-not-allowed); }");
fs.writeFileSync(path.join(OUT, "cursors.css"), cssLines.join("\n") + "\n");
fs.writeFileSync(path.join(OUT, "manifest.json"), JSON.stringify(manifest, null, 2) + "\n");

// 互動式預覽與實測頁（可直接移上去試用每一顆游標，並附深／淺底 4× 放大與熱點標記）
const cardsHtml = manifest.map((m, i) => `
    <article class="card" style="cursor:url('svg/${m.id}.svg') ${m.hotspot[0]} ${m.hotspot[1]}, ${m.css}">
      <div class="stage-pair">
        <div class="box dark"><div class="spr"><img src="png-64/${m.id}.png" width="128" height="128" alt="${m.zh}"><span class="hot" style="left:${m.hotspot[0] * 4 + 2}px;top:${m.hotspot[1] * 4 + 2}px"></span></div></div>
        <div class="box light"><div class="spr"><img src="png-64/${m.id}.png" width="128" height="128" alt="${m.zh}"><span class="hot" style="left:${m.hotspot[0] * 4 + 2}px;top:${m.hotspot[1] * 4 + 2}px"></span></div></div>
      </div>
      <div class="meta">
        <div class="top"><b>${String(i + 1).padStart(2, "0")} ${m.zh}</b><code>${m.id}</code></div>
        <p>${m.desc}</p>
        <div class="foot"><span>hotspot (${m.hotspot[0]}, ${m.hotspot[1]})</span><span>32×32 · SVG / PNG / CUR</span></div>
      </div>
    </article>`).join("\n");

const previewHtml = `<!doctype html>
<html lang="zh-Hant-TW">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width,initial-scale=1">
<title>16-bit 像素 Ado 游標圖示集（15 種動作）</title>
<style>
  * { box-sizing: border-box; }
  body { margin: 0; padding: 28px 24px 44px; background: #070b14; color: #f1f5f9; font: 14px/1.5 system-ui, -apple-system, sans-serif; cursor: url('svg/default.svg') 1 1, default; }
  header { max-width: 1120px; margin: 0 auto 22px; display: flex; flex-wrap: wrap; align-items: center; justify-content: space-between; gap: 10px 20px; }
  h1 { margin: 0; font-size: 24px; letter-spacing: -.02em; }
  header p { margin: 4px 0 0; color: #94a3b8; font-size: 13px; }
  .toggle { background: #162036; color: #e2e8f0; border: 1px solid #293855; border-radius: 999px; padding: 7px 14px; font-size: 12.5px; cursor: url('svg/pointer.svg') 3 2, pointer; }
  .toggle:hover { border-color: #02b4f5; color: #fff; }
  .grid { max-width: 1120px; margin: 0 auto; display: grid; grid-template-columns: repeat(3, minmax(0, 1fr)); gap: 16px; }
  @media (max-width: 900px) { .grid { grid-template-columns: repeat(2, minmax(0, 1fr)); } }
  @media (max-width: 600px) { .grid { grid-template-columns: 1fr; } }
  .card { background: #101727; border: 1px solid #1e293b; border-radius: 16px; padding: 14px; display: flex; flex-direction: column; gap: 10px; transition: border-color .15s, transform .15s; }
  .card:hover { border-color: #02b4f5; transform: translateY(-2px); }
  .stage-pair { display: grid; grid-template-columns: 1fr 1fr; gap: 10px; }
  .box { padding: 12px 6px; border-radius: 12px; display: grid; place-items: center; overflow: hidden; }
  .box.dark { background: radial-gradient(circle at 50% 35%, #17233b, #090e1a); border: 1px solid #1e293b; }
  .box.light { background: #f1f5f9; border: 1px solid #cbd5e1; }
  .spr { position: relative; width: 128px; height: 128px; flex: none; }
  .spr img { width: 128px; height: 128px; image-rendering: pixelated; display: block; }
  .hot { position: absolute; width: 6px; height: 6px; margin: -3px 0 0 -3px; border-radius: 50%; background: #ff3b5c; box-shadow: 0 0 0 1.5px #fff; pointer-events: none; opacity: .9; }
  body.hide-hot .hot { display: none; }
  .meta { display: flex; flex-direction: column; gap: 4px; }
  .top { display: flex; align-items: baseline; justify-content: space-between; gap: 6px; }
  .top b { font-size: 14px; color: #f8fafc; }
  code { font-size: 11px; padding: 2px 7px; border-radius: 999px; background: rgba(2,180,245,.14); color: #7dd3fc; font-family: ui-monospace, monospace; }
  .meta p { margin: 0; font-size: 12px; color: #94a3b8; line-height: 1.45; }
  .foot { display: flex; justify-content: space-between; font-size: 11px; color: #64748b; margin-top: 2px; font-variant-numeric: tabular-nums; }
</style>
</head>
<body>
  <header>
    <div>
      <h1>16-bit 像素 Ado 游標圖示集（15 種動作）</h1>
      <p>滑鼠移到每張卡片上可直接試用游標・紅點為精準點擊熱點（32×32 SVG / PNG / @2x PNG / Windows CUR）</p>
    </div>
    <button class="toggle" onclick="document.body.classList.toggle('hide-hot')">切換熱點標記</button>
  </header>
  <main class="grid">${cardsHtml}</main>
</body>
</html>
`;
fs.writeFileSync(path.join(OUT, "preview.html"), previewHtml);

console.log(`已輸出 ${CURSORS.length} 種像素 Ado 游標至 ${OUT}`);
console.log("格式：svg/ (32x32), png-32/ (32x32), png-64/ (64x64 @2x), cur/ (Windows .cur), cursors.css, preview.html, manifest.json");
