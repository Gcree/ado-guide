#!/usr/bin/env node
// 驗證 assets/stage3d.js 與 assets/venue3d.js 是否與 tools/stage3d/ 原始碼同步
// 用法：node scripts/check-stage3d.mjs（需先安裝 tools/stage3d 的相依：npm ci --prefix tools/stage3d）
import fs from "node:fs";
import os from "node:os";
import path from "node:path";
import { fileURLToPath, pathToFileURL } from "node:url";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const stageDir = path.join(root, "tools/stage3d");
const esbuildEntry = path.join(stageDir, "node_modules/esbuild/lib/main.js");
const threePkg = path.join(stageDir, "node_modules/three/package.json");

if (!fs.existsSync(esbuildEntry) || !fs.existsSync(threePkg)) {
  console.error("缺少 tools/stage3d/node_modules，請先執行：npm ci --prefix tools/stage3d");
  process.exit(1);
}

const { build } = await import(pathToFileURL(esbuildEntry).href);
const tmpDir = fs.mkdtempSync(path.join(os.tmpdir(), "ado-stage3d-check-"));
const drifted = [];

try {
  for (const [entry, out] of [["venue.js", "stage3d.js"], ["venue3d.js", "venue3d.js"]]) {
    const tmpOut = path.join(tmpDir, out);
    await build({
      entryPoints: [path.join(stageDir, entry)],
      outfile: tmpOut,
      bundle: true,
      minify: true,
      format: "esm",
      target: "es2020",
      legalComments: "eof",
      logLevel: "silent"
    });
    const built = fs.readFileSync(tmpOut);
    const committedPath = path.join(root, "assets", out);
    const committed = fs.existsSync(committedPath) ? fs.readFileSync(committedPath) : null;
    if (!committed || !built.equals(committed)) drifted.push(`assets/${out}`);
  }
} finally {
  fs.rmSync(tmpDir, { recursive: true, force: true });
}

if (drifted.length) {
  console.error(`3D 打包檔與 tools/stage3d/ 原始碼不同步：${drifted.join("、")}\n請執行 npm run stage3d:build 並將更新後的檔案一起 commit。`);
  process.exit(1);
}
console.log("3D 打包檔檢查通過：assets/stage3d.js、assets/venue3d.js 皆為最新。");
