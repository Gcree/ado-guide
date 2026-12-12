import { launch, mobileCtx, BASE, HIDE } from "./lib.mjs"; import { startRec } from "./rec.mjs";
const b = await launch(); const c = await mobileCtx(b); const p = await c.newPage();
p.on("pageerror", e => console.log("ERR", e.message));
await p.goto(BASE + "song/show/#show@46", { waitUntil: "load" });
await p.addStyleTag({ content: HIDE });
await p.waitForTimeout(2500);
const r = await startRec(p, "song-show");
await p.waitForTimeout(16000);
await r.stop(); await b.close();
