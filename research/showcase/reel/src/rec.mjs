// CDP screencast recorder → JPEG frames + timestamps → CFR 60fps mp4
import fs from "node:fs"; import path from "node:path"; import { execFileSync } from "node:child_process";
export async function startRec(page, name) {
  const dir = path.resolve("frames", name); fs.rmSync(dir, { recursive: true, force: true }); fs.mkdirSync(dir, { recursive: true });
  const cdp = await page.context().newCDPSession(page);
  const frames = []; let n = 0;
  cdp.on("Page.screencastFrame", async f => {
    const file = path.join(dir, String(n++).padStart(5, "0") + ".jpg");
    fs.writeFileSync(file, Buffer.from(f.data, "base64"));
    frames.push({ file, ts: f.metadata.timestamp });
    cdp.send("Page.screencastFrameAck", { sessionId: f.sessionId }).catch(() => {});
  });
  await cdp.send("Page.startScreencast", { format: "jpeg", quality: 92, maxWidth: 1080, maxHeight: 1920, everyNthFrame: 1 });
  const t0 = Date.now() / 1000;
  const marks = [];
  return {
    mark(label) { marks.push({ label, t: Date.now() / 1000 - t0 }); },
    async stop() {
      await cdp.send("Page.stopScreencast"); await new Promise(r => setTimeout(r, 300));
      const list = []; const first = frames[0].ts;
      for (let i = 0; i < frames.length; i++) {
        const d = i + 1 < frames.length ? frames[i + 1].ts - frames[i].ts : 1 / 60;
        list.push(`file '${frames[i].file}'`, `duration ${d.toFixed(5)}`);
      }
      list.push(`file '${frames[frames.length - 1].file}'`);
      fs.writeFileSync(path.join(dir, "list.txt"), list.join("\n"));
      const out = path.resolve("clips", name + ".mp4"); fs.mkdirSync("clips", { recursive: true });
      execFileSync("ffmpeg", ["-y", "-loglevel", "error", "-f", "concat", "-safe", "0", "-i", path.join(dir, "list.txt"), "-vf", "scale=1080:1920:flags=lanczos,fps=60,format=yuv420p", "-c:v", "libx264", "-crf", "14", "-preset", "medium", out]);
      const span = frames[frames.length - 1].ts - first;
      fs.writeFileSync(path.resolve("clips", name + ".json"), JSON.stringify({ frames: frames.length, span, fps: frames.length / span, firstTs: first, t0, marks }, null, 1));
      console.log(`✓ ${name}: ${frames.length} frames / ${span.toFixed(2)}s = ${(frames.length / span).toFixed(1)} fps`);
    }
  };
}
