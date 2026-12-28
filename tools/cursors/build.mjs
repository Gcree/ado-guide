#!/usr/bin/env node
// 16-bit 像素風 Ado 藍玫瑰 × Hibana 應援道具游標圖示集（全套 15 種動作，32×32 精準像素格）
// 輸出至 tools/cursors/out/：
//   - svg/          32×32 銳利像素 SVG（shape-rendering="crispEdges"，純 <rect> 無濾鏡）
//   - png-32/       32×32 @1x PNG
//   - png-64/       64×64 @2x Retina 整數倍無模糊 PNG
//   - cur/          Windows .cur 原生游標檔（內嵌 32×32 PNG + 精準熱點座標）
//   - cursors.css   可直接套用於網頁的 CSS 變數與游標樣式表
//   - preview.html  本機即時滑鼠移入測試頁（含 1:1 實際尺寸＋深／淺底 4× 放大＋熱點開關）
//   - manifest.json 全套 15 種動作清單、說明與熱點
//
// 用法：node tools/cursors/build.mjs

import fs from "node:fs";
import path from "node:path";
import zlib from "node:zlib";
import { fileURLToPath } from "node:url";

const __dir = path.dirname(fileURLToPath(import.meta.url));
const ROOT = path.resolve(__dir, "..", "..");
const OUT = path.join(__dir, "out");
const ASSETS_CUR = path.join(ROOT, "assets", "cursors");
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
  const line = (x0, y0, x1, y1, c, r = 0) => {
    const steps = Math.max(Math.abs(x1 - x0), Math.abs(y1 - y0), 1) * 2;
    for (let i = 0; i <= steps; i++) {
      const x = Math.round(x0 + ((x1 - x0) * i) / steps);
      const y = Math.round(y0 + ((y1 - y0) * i) / steps);
      if (r <= 0) set(x, y, c);
      else rect(x - r, y - r, r * 2 + 1, r * 2 + 1, c);
    }
  };
  const disc = (cx, cy, rad, c) => {
    const r2 = rad * rad;
    for (let y = Math.floor(cy - rad); y <= Math.ceil(cy + rad); y++) {
      for (let x = Math.floor(cx - rad); x <= Math.ceil(cx + rad); x++) {
        if ((x - cx) ** 2 + (y - cy) ** 2 <= r2) set(x, y, c);
      }
    }
  };
  const ring = (cx, cy, rIn, rOut, c) => {
    for (let y = Math.floor(cy - rOut); y <= Math.ceil(cy + rOut); y++) {
      for (let x = Math.floor(cx - rOut); x <= Math.ceil(cx + rOut); x++) {
        const d2 = (x - cx) ** 2 + (y - cy) ** 2;
        if (d2 <= rOut * rOut && d2 >= rIn * rIn) set(x, y, c);
      }
    }
  };
  const poly = (pts, c) => {
    let minY = h, maxY = 0;
    for (const [, y] of pts) {
      if (y < minY) minY = Math.floor(y);
      if (y > maxY) maxY = Math.ceil(y);
    }
    minY = Math.max(0, minY);
    maxY = Math.min(h - 1, maxY);
    for (let y = minY; y <= maxY; y++) {
      const sy = y + 0.5;
      const xs = [];
      for (let i = 0, j = pts.length - 1; i < pts.length; j = i++) {
        const [xi, yi] = pts[i], [xj, yj] = pts[j];
        if ((yi > sy) !== (yj > sy)) {
          xs.push(xi + ((sy - yi) * (xj - xi)) / (yj - yi));
        }
      }
      xs.sort((a, b) => a - b);
      for (let k = 0; k + 1 < xs.length; k += 2) {
        const x0 = Math.max(0, Math.floor(xs[k]));
        const x1 = Math.min(w - 1, Math.floor(xs[k + 1]));
        for (let x = x0; x <= x1; x++) set(x, y, c);
      }
    }
  };
  const addOutline = (color = "#0f172a") => {
    const snap = px.map(r => r.slice());
    const dirs = [[-1, 0], [1, 0], [0, -1], [0, 1]];
    for (let y = 0; y < h; y++) {
      for (let x = 0; x < w; x++) {
        if (snap[y][x]) continue;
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
  return { w, h, px, set, rect, line, disc, ring, poly, addOutline };
}

// ── 色票（統一 Ado 藍玫瑰＋Hibana 銀黑水晶＋應援青金） ──
const P = {
  ink: "#0f172a",
  black: "#111827",
  charcoal: "#1e293b",
  navy: "#172554",
  royal: "#1d4ed8",
  blue: "#2563eb",
  cyan: "#02b4f5",
  cyanL: "#7dd3fc",
  cyanXL: "#e0f2fe",
  ice: "#bae6fd",
  tealD: "#0f766e",
  teal: "#14b8a6",
  tealL: "#5eead4",
  goldD: "#d97706",
  gold: "#fbbf24",
  goldL: "#fef08a",
  redD: "#be123c",
  red: "#f43f5e",
  redL: "#fda4af",
  slateD: "#1e293b",
  slate: "#475569",
  slateM: "#94a3b8",
  slateL: "#cbd5e1",
  silver: "#e2e8f0",
  white: "#ffffff",
  halo: "#f8fafc"
};

// ── 共用元件 1：左上角精巧指標三角形（熱點 2,2，保留完整深框與外白光暈不裁切） ──
function drawCornerTri(g, ox = 2, oy = 2, size = 4) {
  // 實心斜角指標三角（左上尖端 (ox,oy) 最銳利）
  for (let r = 0; r < size; r++) {
    for (let c = 0; c < size - r; c++) {
      const col = (r === 0 && c === 0) ? P.white
        : (r + c <= 1) ? P.cyanXL
        : (r + c === 2) ? P.cyanL
        : P.cyan;
      g.set(ox + c, oy + r, col);
    }
  }
  // 三角形斜邊加深色分隔線，確保與後方道具層次分明
  for (let i = 0; i <= size; i++) {
    g.set(ox + i, oy + (size - i), P.ink);
  }
}

// ── 共用元件 2：標準立體 16-bit 藍玫瑰（含波浪花瓣外緣、螺旋花心與綠葉） ──
function drawBlueRose(g, cx, cy, scale = 1, withStem = true) {
  if (withStem) {
    const sx = cx + Math.round(4 * scale), sy = cy + Math.round(4 * scale);
    const ex = cx + Math.round(11 * scale), ey = cy + Math.round(11 * scale);
    g.line(sx, sy, ex, ey, P.tealD, scale >= 1 ? 1 : 0);
    g.line(sx, sy, ex, ey, P.teal, 0);
    if (scale >= 0.85) {
      // 雙片翡翠青玫瑰葉
      g.rect(cx + Math.round(7 * scale), cy + Math.round(5 * scale), 4, 2, P.tealL);
      g.rect(cx + Math.round(8 * scale), cy + Math.round(7 * scale), 3, 1, P.teal);
      g.rect(cx + Math.round(4 * scale), cy + Math.round(8 * scale), 2, 4, P.teal);
      g.rect(cx + Math.round(6 * scale), cy + Math.round(9 * scale), 1, 3, P.tealD);
    } else {
      g.rect(cx + 5, cy + 4, 3, 2, P.tealL);
      g.rect(cx + 3, cy + 6, 2, 3, P.teal);
    }
  }
  // 多瓣立體花冠（五角波浪外瓣，避免單純圓形像棒棒糖）
  const rOut = 6.6 * scale;
  g.disc(cx, cy, rOut, P.navy);
  const o = Math.round(5 * scale);
  const p = Math.max(3, Math.round(4 * scale));
  // 外層五瓣突出花瓣
  g.rect(cx - o - 1, cy - o - 1, p, p, P.royal); g.set(cx - o - 1, cy - o - 1, P.cyanL);
  g.rect(cx + 2, cy - o - 2, p, Math.max(3, p - 1), P.royal); g.set(cx + 2 + p - 1, cy - o - 1, P.blue);
  g.rect(cx + o - 1, cy, p, p, P.navy); g.rect(cx + o, cy + 1, Math.max(2, p - 2), Math.max(2, p - 2), P.royal);
  g.rect(cx - o - 2, cy, p, p, P.royal); g.set(cx - o - 1, cy + p - 1, P.blue);
  g.rect(cx - 2, cy + o - 1, p + 1, Math.max(3, p - 1), P.navy);
  g.rect(cx - 1, cy + o, Math.max(2, p - 1), Math.max(2, p - 2), P.royal);
  // 中層亮藍花瓣
  g.disc(cx, cy - 0.5, 4.6 * scale, P.blue);
  g.disc(cx, cy - 0.5, 3.4 * scale, P.cyan);
  // 經典螺旋玫瑰花心紋路
  const s = scale >= 0.9 ? 1 : 0.78;
  const spiral = [
    [-2, -2], [-1, -3], [1, -3], [2, -2],
    [3, 0], [2, 2], [0, 3], [-2, 3],
    [-3, 1], [-3, -1]
  ];
  for (const [dx, dy] of spiral) g.set(cx + Math.round(dx * s), cy + Math.round(dy * s), P.navy);
  // 內瓣與亮晶高光
  g.rect(cx - 1, cy - 1, 2, 2, P.cyanL);
  g.set(cx - 1, cy - 1, P.white);
  g.set(cx, cy, P.cyanXL);
  g.set(cx - Math.round(4 * s), cy - Math.round(4 * s), P.cyanL);
  g.set(cx + Math.round(3 * s), cy - Math.round(4 * s), P.cyanL);
}

// ── 共用元件 3：官方 Hibana「大進化！割とデカいかも？！キラキラペンライト」 ──
// 實物特徵：上方為鑽石切面梯形透明水晶罩（內含閃亮亮粉與立體玫瑰）＋標誌波浪銀白花托領口＋霧黑細長握把＋藍色薔薇電源鍵＋黑色手腕掛繩
function drawHibanaPenlight(g) {
  // 1. 霧黑細長圓筒握把（從花托 14,14 延伸至尾端 27,27）
  g.line(15, 15, 27, 27, P.black, 2);
  g.line(16, 16, 26, 26, P.charcoal, 1);
  // 握把微立體高光（左上方受光）
  g.line(17, 15, 26, 24, P.slate, 0);
  // 招牌藍色薔薇電源鍵（握把偏上方正面）
  g.rect(18, 18, 2, 2, P.royal);
  g.set(18, 18, P.cyan);
  g.set(19, 19, P.cyanL);
  // 尾端側邊黑色手腕掛繩（實物掛在握把下段右側）
  g.line(23, 26, 20, 29, P.charcoal, 0);
  g.line(20, 29, 18, 28, P.slate, 0);
  g.line(18, 28, 20, 26, P.charcoal, 0);
  g.set(22, 26, P.slateM); // 掛繩金屬小環

  // 2. 標誌性波浪斜切銀白花托領口（連接水晶罩與黑握把，兩側略外擴）
  g.line(10, 17, 17, 10, P.slateL, 1);
  g.line(11, 17, 17, 11, P.white, 0);
  g.line(12, 17, 17, 12, P.silver, 0);
  // 花托中央向下微凹 V 型波浪弧（實物靈魂特徵！）
  g.set(14, 15, P.black);
  g.set(15, 14, P.black);
  g.set(15, 15, P.charcoal);

  // 3. 鑽石切面梯形透明水晶罩（斜 45° 朝左上延伸，頂端有梯形斜角削頂）
  // 多邊形座標：頂端平削(3,6)-(6,3) → 寬肩(10,2) & (2,10) → 收窄至花托(16,10) & (10,16)
  const prism = [
    [3, 6], [6, 3], [11, 2], [16, 9],
    [15, 11], [11, 15], [9, 16], [2, 11]
  ];
  g.poly(prism, P.ice);
  // 左上受光面（冰白透明折射）
  const topFacet = [[3, 6], [6, 3], [11, 2], [9, 7], [7, 9], [2, 11]];
  g.poly(topFacet, P.cyanXL);
  // 右下背光切面（微藍水晶折射）
  const botFacet = [[11, 15], [15, 11], [16, 9], [11, 8], [8, 11], [9, 16]];
  g.poly(botFacet, P.cyanL);
  // 水晶稜線切面線條（展現鑽石立體感）
  g.line(6, 3, 12, 9, P.white, 0);
  g.line(3, 6, 9, 12, P.white, 0);
  g.line(11, 2, 10, 7, P.cyan, 0);
  g.line(2, 11, 7, 10, P.cyan, 0);

  // 4. 水晶罩內部的立體藍玫瑰（花苞＋斜莖＋兩片葉）
  g.line(10, 10, 13, 13, P.royal, 0); // 花莖
  g.set(10, 12, P.teal);              // 左葉
  g.set(12, 10, P.teal);              // 右葉
  // 玫瑰花苞（位於水晶罩中心偏上 7..10, 7..10）
  g.rect(7, 7, 4, 4, P.royal);
  g.rect(7, 7, 3, 3, P.cyan);
  g.set(8, 8, P.white);
  g.set(9, 7, P.navy);
  g.set(7, 9, P.navy);
  g.set(9, 9, P.blue);

  // 5. キラキラ閃亮亮粉＋左上燈尖星芒（熱點 3,3）
  g.set(5, 4, P.white);
  g.set(11, 5, P.white);
  g.set(5, 11, P.white);
  g.set(13, 8, P.cyanXL);
  g.set(3, 3, P.goldL);
  g.set(3, 2, P.gold);
  g.set(2, 3, P.gold);
}

// ── 定義全套 15 種 16-bit 像素道具游標 ──
const CURSORS = [
  {
    id: "default",
    css: "default",
    zh: "預設指標（藍玫瑰＋左上三角）",
    en: "Default (Blue Rose + Pointer Triangle)",
    desc: "左上角精巧青白指標小三角（熱點 2,2）＋ 純盛開 16-bit 藍玫瑰花冠（無葉莖）",
    hot: [2, 2],
    draw(g) {
      drawBlueRose(g, 16, 16, 1.08, false);
      drawCornerTri(g, 2, 2, 4);
      g.addOutline(P.ink);
      g.addOutline(P.halo);
    }
  },
  {
    id: "pointer",
    css: "pointer",
    zh: "連結點選（Hibana 官方手燈）",
    en: "Pointer (Hibana Penlight)",
    desc: "依 Hibana キラキラ手燈實物繪製：鑽石切面水晶罩＋內嵌藍玫瑰＋銀白波浪領口＋霧黑握把與掛繩",
    hot: [3, 3],
    draw(g) {
      drawHibanaPenlight(g);
      g.addOutline(P.ink);
      g.addOutline(P.halo);
    }
  },
  {
    id: "text",
    css: "text",
    zh: "文字輸入（藍玫瑰花莖 I-Beam）",
    en: "Text (Rose Stem I-Beam)",
    desc: "高對比青藍像素 I-Beam，頂端點綴迷你藍玫瑰花苞與中央對齊線",
    hot: [16, 16],
    draw(g) {
      g.rect(11, 5, 10, 2, P.cyan);
      g.rect(11, 25, 10, 2, P.cyan);
      g.rect(15, 7, 2, 18, P.cyanL);
      g.rect(16, 7, 1, 18, P.cyan);
      // 頂端迷你藍玫瑰花苞
      g.rect(14, 3, 4, 3, P.royal);
      g.rect(15, 3, 2, 2, P.cyanL);
      g.set(15, 3, P.white);
      // 中央橫槓方便對齊文字行
      g.rect(13, 16, 6, 1, P.cyanXL);
      g.addOutline(P.ink);
      g.addOutline(P.halo);
    }
  },
  {
    id: "grab",
    css: "grab",
    zh: "可拖曳（手套張開）",
    en: "Grab (Open Glove)",
    desc: "張開五指的經典像素白手套＋Ado 招牌藍領結袖口",
    hot: [16, 14],
    draw(g) {
      // 五根手指（中指略高）
      g.rect(8, 12, 3, 7, P.silver); g.rect(9, 12, 1, 6, P.white);   // 拇指
      g.rect(11, 6, 3, 10, P.white); g.set(13, 7, P.slateL);         // 食指
      g.rect(15, 4, 3, 12, P.white); g.set(17, 5, P.slateL);         // 中指
      g.rect(19, 6, 3, 10, P.white); g.set(21, 7, P.slateL);         // 無名指
      g.rect(23, 9, 2, 8, P.silver); g.set(23, 9, P.white);          // 小指
      // 手指縫線
      g.rect(14, 8, 1, 7, P.ink);
      g.rect(18, 7, 1, 8, P.ink);
      g.rect(22, 9, 1, 6, P.ink);
      // 手掌
      g.rect(10, 14, 14, 8, P.white);
      g.rect(11, 20, 12, 2, P.silver);
      // 深藍西裝袖口＋招牌藍寶石領結點綴
      g.rect(11, 22, 12, 5, P.charcoal);
      g.rect(12, 23, 10, 3, P.navy);
      g.rect(15, 23, 4, 3, P.cyan);
      g.set(16, 24, P.cyanXL); g.set(17, 24, P.white);
      g.addOutline(P.ink);
      g.addOutline(P.halo);
    }
  },
  {
    id: "grabbing",
    css: "grabbing",
    zh: "拖曳中（Ado 黑膠唱片）",
    en: "Grabbing (Vinyl Record)",
    desc: "反光音紋黑膠唱片 Vinyl ＋ 中央 Ado 青藍圓標",
    hot: [16, 16],
    draw(g) {
      g.disc(16, 16, 11.2, P.slateD);
      g.ring(16, 16, 8.2, 9.2, "#293548");
      g.ring(16, 16, 6.2, 7.1, "#293548");
      // 唱片斜向反光弧
      g.set(10, 10, P.slateM); g.set(11, 9, P.slateM); g.set(12, 8, P.slateL);
      g.set(22, 22, P.slate); g.set(21, 23, P.slate);
      // 中央青藍圓標
      g.disc(16, 16, 4.6, P.royal);
      g.disc(16, 16, 3.6, P.cyan);
      g.set(14, 14, P.cyanXL); g.set(15, 13, P.cyanL);
      g.rect(15, 15, 2, 2, P.ink);
      g.addOutline(P.ink);
      g.addOutline(P.halo);
    }
  },
  {
    id: "wait",
    css: "wait",
    zh: "載入忙碌（Ado Box 鳥籠）",
    en: "Wait (Ado Box Birdcage)",
    desc: "演唱會經典黑色鐵籠 Ado Box ＋ 籠內發光金青音符",
    hot: [16, 16],
    draw(g) {
      // 頂端吊環
      g.rect(15, 2, 2, 2, P.slateM);
      // 拱頂與籠身底色
      g.rect(11, 5, 10, 2, P.navy);
      g.rect(9, 7, 14, 3, P.navy);
      g.rect(8, 10, 16, 16, P.slateD);
      g.rect(10, 11, 12, 13, "#0c4a6e");
      // 籠內發光雙音符 ♫
      g.rect(14, 11, 6, 2, P.gold);
      g.rect(14, 13, 1, 7, P.gold);
      g.rect(19, 13, 1, 6, P.cyanL);
      g.rect(12, 19, 3, 2, P.goldL);
      g.rect(17, 18, 3, 2, P.cyanL);
      // 鐵籠柵欄
      g.rect(8, 10, 1, 16, P.ink);
      g.rect(23, 10, 1, 16, P.ink);
      g.rect(11, 6, 1, 20, P.ink);
      g.rect(20, 6, 1, 20, P.ink);
      g.rect(9, 14, 14, 1, P.ink);
      g.rect(11, 5, 10, 1, P.ink);
      // 底座
      g.rect(7, 26, 18, 2, P.ink);
      g.rect(8, 26, 16, 1, P.slate);
      g.addOutline(P.ink);
      g.addOutline(P.halo);
    }
  },
  {
    id: "progress",
    css: "progress",
    zh: "背景處理（三角指標＋音符）",
    en: "Progress (Pointer + Music Notes)",
    desc: "左上角指標三角形可正常點擊 ＋ 右下發光雙音符與星芒",
    hot: [2, 2],
    draw(g) {
      // 右下雙八分音符 ♫（青金雙色）
      g.rect(14, 11, 12, 3, P.gold);
      g.rect(14, 12, 12, 1, P.goldL);
      g.rect(14, 14, 2, 10, P.gold);
      g.rect(24, 14, 2, 9, P.cyan);
      g.rect(10, 22, 6, 4, P.gold); g.rect(11, 23, 2, 1, P.white);
      g.rect(20, 20, 6, 4, P.cyan); g.rect(21, 21, 2, 1, P.cyanXL);
      // 右上星芒
      g.set(27, 7, P.goldL); g.set(27, 6, P.gold); g.set(27, 8, P.gold);
      g.set(26, 7, P.gold); g.set(28, 7, P.gold);
      drawCornerTri(g, 2, 2, 5);
      g.addOutline(P.ink);
      g.addOutline(P.halo);
    }
  },
  {
    id: "help",
    css: "help",
    zh: "說明求助（三角＋藍蝴蝶結 ?）",
    en: "Help (Blue Bow + ?)",
    desc: "左上角指標三角形 ＋ Ado 招牌藍蝴蝶結與金黃問號",
    hot: [2, 2],
    draw(g) {
      // 中央偏右金黃問號 ?
      g.rect(14, 6, 8, 2, P.gold); g.rect(15, 6, 6, 1, P.goldL);
      g.rect(13, 8, 2, 2, P.gold);
      g.rect(21, 8, 2, 4, P.gold);
      g.rect(17, 11, 5, 2, P.gold);
      g.rect(17, 13, 2, 3, P.gold);
      g.rect(17, 17, 2, 2, P.goldL);
      // 下方 Ado 招牌藍蝴蝶結
      g.rect(10, 21, 5, 5, P.royal); g.rect(11, 22, 3, 3, P.cyan); g.set(11, 22, P.cyanXL);
      g.rect(21, 21, 5, 5, P.royal); g.rect(22, 22, 3, 3, P.cyan); g.set(24, 22, P.cyanL);
      g.rect(15, 22, 6, 3, P.blue); g.rect(16, 22, 4, 2, P.cyanL); g.set(17, 22, P.white);
      // 蝴蝶結垂帶
      g.rect(14, 25, 2, 3, P.royal); g.set(14, 27, P.cyan);
      g.rect(20, 25, 2, 3, P.royal); g.set(21, 27, P.cyan);
      drawCornerTri(g, 2, 2, 5);
      g.addOutline(P.ink);
      g.addOutline(P.halo);
    }
  },
  {
    id: "not-allowed",
    css: "not-allowed",
    zh: "禁止不可點（荊棘禁止環）",
    en: "Not Allowed (Thorn Ban Ring)",
    desc: "高對比深紅禁止環 ⊘ ＋ 四向突刺玫瑰荊棘",
    hot: [16, 16],
    draw(g) {
      g.ring(16, 16, 7.2, 10.5, P.red);
      g.ring(16, 16, 9.2, 10.5, P.redD);
      g.set(11, 8, P.redL); g.set(12, 7, P.redL); g.set(13, 7, P.redL);
      g.line(9, 9, 23, 23, P.red, 1);
      g.line(10, 9, 23, 22, P.redL, 0);
      // 四向玫瑰荊棘刺
      g.rect(15, 4, 2, 2, P.ink); g.set(16, 3, P.tealD);
      g.rect(15, 26, 2, 2, P.ink); g.set(16, 28, P.tealD);
      g.rect(4, 15, 2, 2, P.ink); g.set(3, 16, P.tealD);
      g.rect(26, 15, 2, 2, P.ink); g.set(28, 16, P.tealD);
      g.addOutline(P.ink);
      g.addOutline(P.halo);
    }
  },
  {
    id: "zoom-in",
    css: "zoom-in",
    zh: "放大搜尋（藍晶放大鏡）",
    en: "Zoom In (Crystal Magnifier)",
    desc: "藍光晶鏡放大鏡（含 + 號，熱點位於鏡心 12,12）＋ 霧黑手燈握把",
    hot: [12, 12],
    draw(g) {
      // 斜向霧黑握把（右下）
      g.line(18, 18, 26, 26, P.black, 2);
      g.line(19, 19, 25, 25, P.slate, 0);
      // 銀色鏡框＋透明青藍鏡面（圓心 12,12）
      g.disc(12, 12, 8.6, P.slateL);
      g.disc(12, 12, 7.2, P.royal);
      g.disc(12, 12, 6.2, P.cyanL);
      g.disc(10, 10, 3.2, P.cyanXL);
      g.rect(8, 8, 2, 2, P.white);
      // 中央深藍加號 +
      g.rect(9, 12, 7, 1, P.ink);
      g.rect(12, 9, 1, 7, P.ink);
      g.addOutline(P.ink);
      g.addOutline(P.halo);
    }
  },
  {
    id: "move",
    css: "move",
    zh: "移動（藍玫瑰四向羅盤）",
    en: "Move (Blue Rose 4-Way)",
    desc: "中央藍玫瑰花心 ＋ 上下左右四向高對比箭頭",
    hot: [16, 16],
    draw(g) {
      // 十字軸線
      g.rect(15, 6, 3, 21, P.royal);
      g.rect(6, 15, 21, 3, P.royal);
      g.rect(16, 6, 1, 21, P.cyan);
      g.rect(6, 16, 21, 1, P.cyan);
      // 上箭頭
      g.set(16, 3, P.white); g.rect(15, 4, 3, 1, P.cyanXL); g.rect(14, 5, 5, 1, P.cyanL); g.rect(13, 6, 7, 2, P.cyan);
      // 下箭頭
      g.rect(13, 25, 7, 2, P.cyan); g.rect(14, 27, 5, 1, P.cyanL); g.rect(15, 28, 3, 1, P.cyanXL); g.set(16, 29, P.white);
      // 左箭頭
      g.set(3, 16, P.white); g.rect(4, 15, 1, 3, P.cyanXL); g.rect(5, 14, 1, 5, P.cyanL); g.rect(6, 13, 2, 7, P.cyan);
      // 右箭頭
      g.rect(25, 13, 2, 7, P.cyan); g.rect(27, 14, 1, 5, P.cyanL); g.rect(28, 15, 1, 3, P.cyanXL); g.set(29, 16, P.white);
      // 中央迷你藍玫瑰菱芯
      g.disc(16, 16, 4.2, P.navy);
      g.disc(16, 16, 3.0, P.blue);
      g.rect(15, 15, 3, 3, P.cyan);
      g.set(15, 15, P.white); g.set(17, 17, P.navy);
      g.addOutline(P.ink);
      g.addOutline(P.halo);
    }
  },
  {
    id: "crosshair",
    css: "crosshair",
    zh: "精準選取（舞台追光準星）",
    en: "Crosshair (Stage Spotlight)",
    desc: "演唱會舞台追光燈準星（熱點中心 16,16 紅光精準點）",
    hot: [16, 16],
    draw(g) {
      // 外環細圓（四角斷開成狙擊／追光感）
      g.ring(16, 16, 7.6, 8.8, P.cyanL);
      g.rect(14, 6, 5, 4, null);
      g.rect(14, 23, 5, 4, null);
      g.rect(6, 14, 4, 5, null);
      g.rect(23, 14, 4, 5, null);
      // 四向準星刻度
      g.rect(15, 3, 3, 8, P.royal); g.rect(16, 3, 1, 8, P.cyanXL);
      g.rect(15, 22, 3, 8, P.royal); g.rect(16, 22, 1, 8, P.cyanXL);
      g.rect(3, 15, 8, 3, P.royal); g.rect(3, 16, 8, 1, P.cyanXL);
      g.rect(22, 15, 8, 3, P.royal); g.rect(22, 16, 8, 1, P.cyanXL);
      // 中心精準熱點（16,16）
      g.rect(15, 15, 3, 3, P.red);
      g.set(16, 16, P.white);
      g.addOutline(P.ink);
      g.addOutline(P.halo);
    }
  },
  {
    id: "sing",
    css: "pointer",
    zh: "應援大合唱（復古舞台麥克風）",
    en: "Cheer: Sing (Stage Mic)",
    desc: "斜 45° 金屬網頭舞台麥克風 ＋ 青藍發光音波",
    hot: [5, 5],
    draw(g) {
      // 霧黑握把
      g.line(15, 15, 25, 25, P.slateD, 2);
      g.line(16, 16, 24, 24, P.slate, 0);
      // 青藍燈環
      g.line(13, 17, 17, 13, P.cyan, 0);
      // 金屬網頭
      g.disc(10, 10, 5.6, P.slateM);
      g.disc(9, 9, 4.2, P.slateL);
      g.rect(7, 7, 2, 2, P.white);
      g.line(6, 14, 14, 6, P.ink, 0);
      g.set(11, 12, P.slate); g.set(12, 11, P.slate);
      // 右上青藍音波弧
      g.set(21, 6, P.cyan); g.set(22, 6, P.cyan); g.set(23, 7, P.cyan); g.set(24, 8, P.cyan); g.set(24, 9, P.cyan);
      g.set(24, 3, P.cyanL); g.set(25, 4, P.cyanL); g.set(26, 5, P.cyanL); g.set(27, 6, P.cyanL);
      g.addOutline(P.ink);
      g.addOutline(P.halo);
    }
  },
  {
    id: "clap",
    css: "pointer",
    zh: "應援拍手（雙 Hibana 手燈敲擊）",
    en: "Cheer: Clap (Crossed Hibana Penlights)",
    desc: "兩支迷你 Hibana 鑽石手燈交叉應援 ＋ 頂端金色拍點星光",
    hot: [16, 12],
    draw(g) {
      // 左上→右下手燈（修長鑽石棱柱＋銀領口＋霧黑握把）
      g.line(13, 17, 24, 28, P.black, 1);
      g.line(14, 17, 23, 26, P.slate, 0);
      g.line(10, 17, 15, 12, P.white, 0);
      g.poly([[3, 11], [6, 7], [11, 7], [14, 12], [10, 16], [5, 14]], P.cyanL);
      g.poly([[3, 11], [6, 7], [10, 9], [7, 13]], P.cyanXL);
      g.rect(7, 9, 3, 3, P.royal); g.set(8, 10, P.cyan); g.set(7, 9, P.white);
      // 右上→左下手燈（交疊於前方）
      g.line(19, 17, 8, 28, P.black, 1);
      g.line(18, 17, 9, 26, P.slate, 0);
      g.line(17, 12, 22, 17, P.white, 0);
      g.poly([[29, 11], [26, 7], [21, 7], [18, 12], [22, 16], [27, 14]], P.ice);
      g.poly([[29, 11], [26, 7], [22, 9], [25, 13]], P.white);
      g.rect(22, 9, 3, 3, P.royal); g.set(23, 10, P.cyan); g.set(24, 9, P.white);
      // 正上方綻放金色十字拍點星芒
      g.rect(15, 2, 2, 7, P.gold); g.rect(13, 4, 6, 2, P.gold);
      g.rect(15, 4, 2, 2, P.white);
      g.set(16, 2, P.goldL); g.set(13, 4, P.goldL); g.set(18, 4, P.goldL);
      g.addOutline(P.ink);
      g.addOutline(P.halo);
    }
  },
  {
    id: "rose",
    css: "pointer",
    zh: "藍玫瑰彩蛋（盛開大藍玫瑰）",
    en: "Dress Code: Blooming Blue Rose",
    desc: "滿版盛開 Ado 藍玫瑰（五瓣波浪花冠＋螺旋花心＋翡翠雙葉）",
    hot: [5, 5],
    draw(g) {
      drawBlueRose(g, 11, 11, 1.05, true);
      // 左上與右下微光亮點
      g.set(4, 3, P.goldL);
      g.addOutline(P.ink);
      g.addOutline(P.halo);
    }
  }
];

// ── 編碼工具：SVG、純 Node PNG（無外部依賴）、Windows .CUR（內嵌 PNG + 熱點） ──
function hexToRgba(hex) {
  const n = parseInt(hex.slice(1), 16);
  return [(n >> 16) & 255, (n >> 8) & 255, n & 255, 255];
}

function toSvg(g) {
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
    raw[rowOff] = 0;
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
  ihdr[8] = 8;
  ihdr[9] = 6;
  const idat = zlib.deflateSync(raw, { level: 9 });
  return Buffer.concat([
    Buffer.from([137, 80, 78, 71, 13, 10, 26, 10]),
    pngChunk("IHDR", ihdr),
    pngChunk("IDAT", idat),
    pngChunk("IEND", Buffer.alloc(0))
  ]);
}

function toCur(pngBuf, w, h, hotX, hotY) {
  const header = Buffer.alloc(6);
  header.writeUInt16LE(0, 0);
  header.writeUInt16LE(2, 2);
  header.writeUInt16LE(1, 4);
  const entry = Buffer.alloc(16);
  entry[0] = w >= 256 ? 0 : w;
  entry[1] = h >= 256 ? 0 : h;
  entry[2] = 0;
  entry[3] = 0;
  entry.writeUInt16LE(hotX, 4);
  entry.writeUInt16LE(hotY, 6);
  entry.writeUInt32LE(pngBuf.length, 8);
  entry.writeUInt32LE(22, 12);
  return Buffer.concat([header, entry, pngBuf]);
}

// ── 輸出全部檔案（同步 SVG 至 assets/cursors/ 供網站直接使用） ──
for (const sub of ["svg", "png-32", "png-64", "cur"]) {
  fs.mkdirSync(path.join(OUT, sub), { recursive: true });
}
fs.mkdirSync(ASSETS_CUR, { recursive: true });

const manifest = [];
const cssLines = [
  "/* 16-bit 像素風 Ado 藍玫瑰 × Hibana 應援道具游標圖示集（32×32，自動生成自 tools/cursors/build.mjs） */",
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
  fs.writeFileSync(path.join(ASSETS_CUR, `${item.id}.svg`), svg);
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

// 互動式預覽與實測頁（同時呈現 1:1 實際尺寸 ＋ 深／淺底 3× 放大 ＋ 熱點開關）
const cardsHtml = manifest.map((m, i) => `
    <article class="card" style="cursor:url('svg/${m.id}.svg') ${m.hotspot[0]} ${m.hotspot[1]}, ${m.css}">
      <div class="stage-row">
        <div class="box dark actual"><small>1:1</small><img class="s1" src="png-32/${m.id}.png" width="32" height="32" alt="${m.zh}"></div>
        <div class="box dark"><div class="spr"><img src="png-64/${m.id}.png" width="96" height="96" alt="${m.zh}"><span class="hot" style="left:${m.hotspot[0] * 3 + 1.5}px;top:${m.hotspot[1] * 3 + 1.5}px"></span></div></div>
        <div class="box light"><div class="spr"><img src="png-64/${m.id}.png" width="96" height="96" alt="${m.zh}"><span class="hot" style="left:${m.hotspot[0] * 3 + 1.5}px;top:${m.hotspot[1] * 3 + 1.5}px"></span></div></div>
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
<title>16-bit 像素風 Ado 藍玫瑰 × Hibana 應援道具游標集（15 種動作）</title>
<style>
  * { box-sizing: border-box; }
  body { margin: 0; padding: 28px 24px 44px; background: #070b14; color: #f1f5f9; font: 14px/1.5 system-ui, -apple-system, sans-serif; cursor: url('svg/default.svg') 2 2, default; }
  header { max-width: 1180px; margin: 0 auto 22px; display: flex; flex-wrap: wrap; align-items: center; justify-content: space-between; gap: 10px 20px; }
  h1 { margin: 0; font-size: 23px; letter-spacing: -.02em; }
  header p { margin: 4px 0 0; color: #94a3b8; font-size: 13px; }
  .toggle { background: #162036; color: #e2e8f0; border: 1px solid #293855; border-radius: 999px; padding: 7px 14px; font-size: 12.5px; cursor: url('svg/pointer.svg') 3 3, pointer; }
  .toggle:hover { border-color: #02b4f5; color: #fff; }
  .grid { max-width: 1180px; margin: 0 auto; display: grid; grid-template-columns: repeat(3, minmax(0, 1fr)); gap: 15px; }
  @media (max-width: 960px) { .grid { grid-template-columns: repeat(2, minmax(0, 1fr)); } }
  @media (max-width: 620px) { .grid { grid-template-columns: 1fr; } }
  .card { background: #101727; border: 1px solid #1e293b; border-radius: 16px; padding: 13px; display: flex; flex-direction: column; gap: 10px; transition: border-color .15s, transform .15s; }
  .card:hover { border-color: #02b4f5; transform: translateY(-2px); }
  .stage-row { display: grid; grid-template-columns: 54px 1fr 1fr; gap: 8px; }
  .box { padding: 10px 4px; border-radius: 11px; display: flex; flex-direction: column; align-items: center; justify-content: center; gap: 4px; overflow: hidden; }
  .box small { font-size: 10px; color: #94a3b8; }
  .box.dark { background: radial-gradient(circle at 50% 35%, #17233b, #090e1a); border: 1px solid #1e293b; }
  .box.light { background: #f1f5f9; border: 1px solid #cbd5e1; }
  .s1 { width: 32px; height: 32px; image-rendering: pixelated; display: block; }
  .spr { position: relative; width: 96px; height: 96px; flex: none; }
  .spr img { width: 96px; height: 96px; image-rendering: pixelated; display: block; }
  .hot { position: absolute; width: 6px; height: 6px; margin: -3px 0 0 -3px; border-radius: 50%; background: #ff3b5c; box-shadow: 0 0 0 1.5px #fff; pointer-events: none; opacity: .9; }
  body.hide-hot .hot { display: none; }
  .meta { display: flex; flex-direction: column; gap: 4px; }
  .top { display: flex; align-items: baseline; justify-content: space-between; gap: 6px; }
  .top b { font-size: 13.5px; color: #f8fafc; }
  code { font-size: 11px; padding: 2px 7px; border-radius: 999px; background: rgba(2,180,245,.14); color: #7dd3fc; font-family: ui-monospace, monospace; }
  .meta p { margin: 0; font-size: 11.8px; color: #94a3b8; line-height: 1.45; }
  .foot { display: flex; justify-content: space-between; font-size: 10.8px; color: #64748b; margin-top: 2px; font-variant-numeric: tabular-nums; }
  .ado-petal-layer { position: fixed; inset: 0; pointer-events: none; z-index: 9999; overflow: hidden; }
  .ado-petal { position: fixed; top: 0; left: 0; pointer-events: none; image-rendering: pixelated; will-change: transform, opacity; }
</style>
</head>
<body>
  <header>
    <div>
      <h1>16-bit 像素風 Ado 藍玫瑰 × Hibana 應援道具游標集（15 種動作）</h1>
      <p>滑鼠移到每張卡片上可直接試用游標・點擊空白背景會從藍玫瑰飄出像素花瓣・紅點為精準點擊熱點</p>
    </div>
    <button class="toggle" onclick="document.body.classList.toggle('hide-hot')">切換熱點標記</button>
  </header>
  <main class="grid">${cardsHtml}</main>
  <script>
    (function () {
      if (matchMedia("(prefers-reduced-motion: reduce)").matches) return;
      const PETALS = [
        '<svg xmlns="http://www.w3.org/2000/svg" width="14" height="12" viewBox="0 0 7 6" shape-rendering="crispEdges"><rect x="2" y="0" width="3" height="1" fill="#0f172a"/><rect x="1" y="1" width="1" height="1" fill="#0f172a"/><rect x="2" y="1" width="2" height="1" fill="#7dd3fc"/><rect x="4" y="1" width="1" height="1" fill="#02b4f5"/><rect x="5" y="1" width="1" height="1" fill="#0f172a"/><rect x="0" y="2" width="1" height="2" fill="#0f172a"/><rect x="1" y="2" width="1" height="1" fill="#e0f2fe"/><rect x="2" y="2" width="2" height="1" fill="#02b4f5"/><rect x="4" y="2" width="2" height="1" fill="#2563eb"/><rect x="6" y="2" width="1" height="2" fill="#0f172a"/><rect x="1" y="3" width="2" height="1" fill="#02b4f5"/><rect x="3" y="3" width="2" height="1" fill="#1d4ed8"/><rect x="5" y="3" width="1" height="1" fill="#172554"/><rect x="1" y="4" width="1" height="1" fill="#0f172a"/><rect x="2" y="4" width="3" height="1" fill="#1d4ed8"/><rect x="5" y="4" width="1" height="1" fill="#0f172a"/><rect x="2" y="5" width="3" height="1" fill="#0f172a"/></svg>',
        '<svg xmlns="http://www.w3.org/2000/svg" width="12" height="14" viewBox="0 0 6 7" shape-rendering="crispEdges"><rect x="2" y="0" width="2" height="1" fill="#0f172a"/><rect x="1" y="1" width="1" height="1" fill="#0f172a"/><rect x="2" y="1" width="2" height="1" fill="#e0f2fe"/><rect x="4" y="1" width="1" height="1" fill="#0f172a"/><rect x="0" y="2" width="1" height="3" fill="#0f172a"/><rect x="1" y="2" width="2" height="1" fill="#7dd3fc"/><rect x="3" y="2" width="1" height="1" fill="#02b4f5"/><rect x="4" y="2" width="1" height="1" fill="#2563eb"/><rect x="5" y="2" width="1" height="3" fill="#0f172a"/><rect x="1" y="3" width="2" height="1" fill="#02b4f5"/><rect x="3" y="3" width="2" height="1" fill="#1d4ed8"/><rect x="1" y="4" width="1" height="1" fill="#2563eb"/><rect x="2" y="4" width="2" height="1" fill="#1d4ed8"/><rect x="4" y="4" width="1" height="1" fill="#172554"/><rect x="1" y="5" width="1" height="1" fill="#0f172a"/><rect x="2" y="5" width="2" height="1" fill="#172554"/><rect x="4" y="5" width="1" height="1" fill="#0f172a"/><rect x="2" y="6" width="2" height="1" fill="#0f172a"/></svg>',
        '<svg xmlns="http://www.w3.org/2000/svg" width="10" height="10" viewBox="0 0 5 5" shape-rendering="crispEdges"><rect x="2" y="0" width="1" height="1" fill="#0f172a"/><rect x="1" y="1" width="1" height="1" fill="#0f172a"/><rect x="2" y="1" width="1" height="1" fill="#e0f2fe"/><rect x="3" y="1" width="1" height="1" fill="#0f172a"/><rect x="0" y="2" width="1" height="1" fill="#0f172a"/><rect x="1" y="2" width="1" height="1" fill="#7dd3fc"/><rect x="2" y="2" width="1" height="1" fill="#02b4f5"/><rect x="3" y="2" width="1" height="1" fill="#1d4ed8"/><rect x="4" y="2" width="1" height="1" fill="#0f172a"/><rect x="1" y="3" width="1" height="1" fill="#0f172a"/><rect x="2" y="3" width="1" height="1" fill="#2563eb"/><rect x="3" y="3" width="1" height="1" fill="#0f172a"/><rect x="2" y="4" width="1" height="1" fill="#0f172a"/></svg>'
      ];
      const layer = document.createElement("div");
      layer.className = "ado-petal-layer";
      layer.setAttribute("aria-hidden", "true");
      document.body.appendChild(layer);
      let down = null;
      addEventListener("pointerdown", e => { down = e.button === 0 && e.pointerType !== "touch" ? [e.clientX, e.clientY] : null; }, { passive: true });
      addEventListener("click", e => {
        if (!down || e.detail < 1) return;
        const dx0 = e.clientX - down[0], dy0 = e.clientY - down[1];
        down = null;
        if (dx0 * dx0 + dy0 * dy0 > 64) return;
        if (e.target.closest("button, a, .card")) return;
        const cx = e.clientX + 14, cy = e.clientY + 14;
        const count = 7 + Math.floor(Math.random() * 3);
        for (let i = 0; i < count; i++) {
          if (layer.childElementCount > 48) layer.firstElementChild.remove();
          const el = document.createElement("span");
          el.className = "ado-petal";
          el.innerHTML = PETALS[i % PETALS.length];
          const ang = (Math.PI * 2 * i) / count + (Math.random() - 0.5) * 0.7;
          const dist = 16 + Math.random() * 34;
          const sx = cx + (Math.random() - 0.5) * 8;
          const sy = cy + (Math.random() - 0.5) * 8;
          const vx = Math.cos(ang) * dist;
          const vy = Math.sin(ang) * dist * 0.65 - (10 + Math.random() * 20);
          const sway = (Math.random() < 0.5 ? -1 : 1) * (14 + Math.random() * 22);
          const fall = 42 + Math.random() * 48;
          const r0 = (Math.random() - 0.5) * 40;
          const r1 = r0 + (Math.random() < 0.5 ? -1 : 1) * (60 + Math.random() * 90);
          const r2 = r1 + (Math.random() < 0.5 ? -1 : 1) * (50 + Math.random() * 80);
          const sc = 0.85 + Math.random() * 0.4;
          el.style.left = sx + "px";
          el.style.top = sy + "px";
          layer.appendChild(el);
          const anim = el.animate([
            { transform: \`translate(-50%,-50%) translate(0,0) rotate(\${r0}deg) scale(\${sc * 0.55})\`, opacity: 0 },
            { transform: \`translate(-50%,-50%) translate(\${vx * 0.75}px,\${vy}px) rotate(\${(r0 + r1) * 0.5}deg) scale(\${sc})\`, opacity: 1, offset: 0.18 },
            { transform: \`translate(-50%,-50%) translate(\${vx + sway}px,\${vy + fall * 0.42}px) rotate(\${r1}deg) scale(\${sc},\${sc * 0.62})\`, opacity: 0.95, offset: 0.55 },
            { transform: \`translate(-50%,-50%) translate(\${vx - sway * 0.45}px,\${vy + fall}px) rotate(\${r2}deg) scale(\${sc * 0.82})\`, opacity: 0 }
          ], { duration: 860 + Math.random() * 420, delay: i * 18, easing: "cubic-bezier(.22,.61,.36,1)", fill: "forwards" });
          anim.onfinish = () => el.remove();
        }
      });
    })();
  </script>
</body>
</html>
`;
fs.writeFileSync(path.join(OUT, "preview.html"), previewHtml);

console.log(`已輸出 ${CURSORS.length} 種 16-bit 像素 Ado 道具游標至 ${OUT}`);
