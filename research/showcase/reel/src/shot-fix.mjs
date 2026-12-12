import { launch, mobileCtx, BASE, HIDE } from "./lib.mjs"; import { startRec } from "./rec.mjs";
const b = await launch(); const c = await mobileCtx(b);
const which = process.argv[2] || "seat,home";
if (which.includes("seat")) {
  const p = await c.newPage(); p.on("pageerror", e => console.log("ERR", e.message));
  await p.goto(BASE + "venue/ariake-arena/?seat=D-16-48", { waitUntil: "load" }); await p.addStyleTag({ content: HIDE });
  await p.waitForTimeout(6000);
  await p.click("#vfTrBtn"); await p.waitForTimeout(400);   // 收起右上視角按鈕
  const r = await startRec(p, "seat2");
  await p.waitForTimeout(1200); r.mark("open");
  await p.click("#vfSeatBtn"); await p.waitForTimeout(700);
  await p.fill("#venueCode", ""); r.mark("type");
  await p.type("#venueCode", "地板 A2 3 20", { delay: 110 }); await p.waitForTimeout(400);
  r.mark("enter"); await p.press("#venueCode", "Enter");
  await p.waitForTimeout(120);
  await p.evaluate(() => { const b = document.getElementById("vfTlBtn"); if (b && b.getAttribute("aria-expanded") === "true") b.click(); }); // 收起座位圖
  await p.waitForTimeout(6000);
  await r.stop(); await p.close();
}
if (which.includes("home")) {
  const p = await c.newPage(); p.on("pageerror", e => console.log("ERR", e.message));
  await p.goto(BASE, { waitUntil: "load" }); await p.addStyleTag({ content: HIDE });
  await p.waitForTimeout(2000); await p.evaluate(() => scrollTo(0, 160)); await p.waitForTimeout(800);
  const r = await startRec(p, "home2"); await p.waitForTimeout(6000); await r.stop(); await p.close();
}
await b.close();
