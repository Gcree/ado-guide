import { launch, mobileCtx, BASE, HIDE } from "./lib.mjs"; import { startRec } from "./rec.mjs";
const b = await launch(); const c = await mobileCtx(b);
{
  const p = await c.newPage(); p.on("pageerror", e => console.log("ERR", e.message));
  await p.goto(BASE + "venue/ariake-arena/?seat=D-16-48", { waitUntil: "load" }); await p.addStyleTag({ content: HIDE });
  await p.waitForTimeout(6000);
  const r = await startRec(p, "seat");
  await p.waitForTimeout(1200); r.mark("open");
  await p.click("#vfSeatBtn"); await p.waitForTimeout(700);
  await p.fill("#venueCode", ""); r.mark("type");
  await p.type("#venueCode", "地板 A2 3 20", { delay: 110 }); await p.waitForTimeout(400);
  r.mark("enter"); await p.press("#venueCode", "Enter");
  await p.waitForTimeout(6500);
  await r.stop(); await p.close();
}
{
  const p = await c.newPage(); p.on("pageerror", e => console.log("ERR", e.message));
  await p.goto(BASE + "song/usseewa/#usseewa@4", { waitUntil: "load" }); await p.addStyleTag({ content: HIDE });
  await p.waitForTimeout(2000);
  const r = await startRec(p, "usseewa"); await p.waitForTimeout(9000); await r.stop(); await p.close();
}
await b.close();
