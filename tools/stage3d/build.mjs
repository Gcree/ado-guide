// 把用到的 three.js 打包、壓縮進網站直接載入的檔案（不需要建置工具）：
//   venue.js   → assets/stage3d.js（歌曲頁的沉浸模式）
//   venue3d.js → assets/venue3d.js（3D 場館頁 venue/<id>/）
// 用法：cd tools/stage3d && npm install && npm run build
import { build } from "esbuild";
import { fileURLToPath } from "node:url";
import path from "node:path";

const here = path.dirname(fileURLToPath(import.meta.url));
for (const [entry, out] of [["venue.js", "stage3d.js"], ["venue3d.js", "venue3d.js"]]) await build({
  entryPoints: [path.join(here, entry)],
  outfile: path.join(here, "../../assets", out),
  bundle: true,
  minify: true,
  format: "esm",
  target: "es2020",
  legalComments: "eof",
  logLevel: "info"
});
