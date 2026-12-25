// 把用到的 three.js 打包、壓縮進網站直接載入的檔案（不需要建置工具）：
//   venue3d.js → assets/venue3d.js（3D 場館頁 venue/<id>/）
// 用法：cd tools/stage3d && npm install && npm run build
import { build } from "esbuild";
import { fileURLToPath } from "node:url";
import path from "node:path";

const here = path.dirname(fileURLToPath(import.meta.url));
await build({
  entryPoints: [path.join(here, "venue3d.js")],
  outfile: path.join(here, "../../assets/venue3d.js"),
  bundle: true,
  minify: true,
  format: "esm",
  target: "es2020",
  legalComments: "eof",
  logLevel: "info"
});
