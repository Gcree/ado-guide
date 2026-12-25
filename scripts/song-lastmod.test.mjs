import assert from "node:assert/strict";
import { execFileSync } from "node:child_process";
import fs from "node:fs";
import os from "node:os";
import path from "node:path";
import test from "node:test";
import { fileURLToPath } from "node:url";

import { songLastmod } from "./song-lastmod.mjs";
import {
  WIDTH,
  HEIGHT,
  FRAME_BYTES,
  clamp01,
  rgbToHex,
  analyzeFrame,
  smoothFrames,
  parseArgs,
  buildFfmpegArgs,
  writeJsonAtomic,
  findInPath,
  resolveBin
} from "./extract-video-colors.mjs";
import { ROOT as APPLE_ROOT, norm as appleNorm, secOf as appleSecOf } from "./apple-previews.mjs";

function makeTempDir(prefix) {
  return fs.mkdtempSync(path.join(os.tmpdir(), prefix));
}

function gitRun(cwd, args, envExtra = {}) {
  return execFileSync("git", args, {
    cwd,
    encoding: "utf8",
    env: {
      ...process.env,
      GIT_AUTHOR_NAME: "Test Bot",
      GIT_AUTHOR_EMAIL: "test@example.com",
      GIT_COMMITTER_NAME: "Test Bot",
      GIT_COMMITTER_EMAIL: "test@example.com",
      ...envExtra
    },
    stdio: ["ignore", "pipe", "pipe"]
  });
}

function commitAll(cwd, msg, isoDate) {
  gitRun(cwd, ["add", "."]);
  gitRun(cwd, ["commit", "-m", msg], {
    GIT_AUTHOR_DATE: isoDate,
    GIT_COMMITTER_DATE: isoDate
  });
}

function makeFixtureRepo() {
  const dir = makeTempDir("ado-lastmod-");
  gitRun(dir, ["init", "-q"]);
  fs.mkdirSync(path.join(dir, "node_modules"), { recursive: true });

  fs.writeFileSync(
    path.join(dir, "songs.js"),
    [
      "const SONGS = [",
      '  { id: "alpha", ja: "Alpha" },',
      '  { id: "beta", ja: "Beta" },',
      '  { id: "gamma", ja: "Gamma" }',
      "];"
    ].join("\n") + "\n"
  );
  fs.writeFileSync(
    path.join(dir, "song-lyrics.js"),
    [
      "const LYRICS = [",
      "  {",
      '    "id": "alpha",',
      '    "lyrics": [{ "t": 1, "ja": "a1" }]',
      "  },",
      "  {",
      '    "id": "beta",',
      '    "lyrics": [{ "t": 2, "ja": "b1" }]',
      "  }",
      "];"
    ].join("\n") + "\n"
  );
  fs.writeFileSync(
    path.join(dir, "song-lyrics-live.js"),
    [
      "const LYRICS_LIVE = [",
      "  {",
      '    "id": "alpha-live",',
      '    "lyrics": [{ "t": 1, "ja": "a-live" }]',
      "  }",
      "];"
    ].join("\n") + "\n"
  );
  // 2025-05-01T00:30:00+0900 is 2025-04-30T15:30:00Z; localDate must preserve +0900 -> 2025-05-01
  commitAll(dir, "initial", "2025-05-01T00:30:00+0900");
  return dir;
}

test("songLastmod: parses git blame porcelain across songs, mv lyrics, live lyrics, and timezone", () => {
  const dir = makeFixtureRepo();
  try {
    // Update beta in song-lyrics.js on a later date
    const lyPath = path.join(dir, "song-lyrics.js");
    fs.writeFileSync(lyPath, fs.readFileSync(lyPath, "utf8").replace('"b1"', '"b2"'));
    commitAll(dir, "update beta lyrics", "2025-06-15T12:00:00+0800");

    // Update alpha-live in song-lyrics-live.js on an even later date (should map to "alpha")
    const livePath = path.join(dir, "song-lyrics-live.js");
    fs.writeFileSync(livePath, fs.readFileSync(livePath, "utf8").replace('"a-live"', '"a-live-v2"'));
    commitAll(dir, "update alpha live lyrics", "2025-07-20T23:45:00+0900");

    const res = songLastmod(dir, ["alpha", "beta", "gamma", "missing"]);
    assert.deepEqual(res, {
      alpha: "2025-07-20",
      beta: "2025-06-15",
      gamma: "2025-05-01",
      missing: null
    });
  } finally {
    fs.rmSync(dir, { recursive: true, force: true });
  }
});

test("songLastmod: cache hit, invalidation on ids/content/commit, and corrupt cache recovery", () => {
  const dir = makeFixtureRepo();
  try {
    const cacheFile = path.join(dir, "node_modules/.cache/ado-guide/song-lastmod.json");
    assert.equal(fs.existsSync(cacheFile), false);

    const first = songLastmod(dir, ["alpha", "beta"]);
    assert.deepEqual(first, { alpha: "2025-05-01", beta: "2025-05-01" });
    assert.equal(fs.existsSync(cacheFile), true, "clean repo should write cache file");

    // Verify cache hit by mutating cached result while preserving key
    const cached = JSON.parse(fs.readFileSync(cacheFile, "utf8"));
    cached.result = { alpha: "2099-01-01", beta: "2099-01-01" };
    fs.writeFileSync(cacheFile, JSON.stringify(cached));
    assert.deepEqual(
      songLastmod(dir, ["alpha", "beta"]),
      { alpha: "2099-01-01", beta: "2099-01-01" },
      "matching cache key should return cached result without re-running git blame"
    );

    // Changing requested ids invalidates cache
    const changedIds = songLastmod(dir, ["alpha", "beta", "gamma"]);
    assert.deepEqual(changedIds, {
      alpha: "2025-05-01",
      beta: "2025-05-01",
      gamma: "2025-05-01"
    });

    // Corrupt cache recovers cleanly
    fs.writeFileSync(cacheFile, "{not-valid-json");
    const recovered = songLastmod(dir, ["alpha", "beta"]);
    assert.deepEqual(recovered, { alpha: "2025-05-01", beta: "2025-05-01" });

    // New commit invalidates cache
    const songsPath = path.join(dir, "songs.js");
    fs.writeFileSync(songsPath, fs.readFileSync(songsPath, "utf8").replace('"Gamma"', '"Gamma Updated"'));
    commitAll(dir, "update gamma", "2025-09-09T10:00:00+0800");
    assert.deepEqual(songLastmod(dir, ["alpha", "gamma"]), {
      alpha: "2025-05-01",
      gamma: "2025-09-09"
    });
  } finally {
    fs.rmSync(dir, { recursive: true, force: true });
  }
});

test("songLastmod: uncommitted changes resolve modified song to today and skip caching", () => {
  const dir = makeFixtureRepo();
  try {
    const cacheFile = path.join(dir, "node_modules/.cache/ado-guide/song-lastmod.json");
    const songsPath = path.join(dir, "songs.js");
    fs.writeFileSync(songsPath, fs.readFileSync(songsPath, "utf8").replace('"Beta"', '"Beta WIP"'));

    const today = new Date().toISOString().slice(0, 10);
    const res = songLastmod(dir, ["alpha", "beta"]);
    assert.deepEqual(res, { alpha: "2025-05-01", beta: today });
    assert.equal(fs.existsSync(cacheFile), false, "uncommitted changes must not persist cache");
  } finally {
    fs.rmSync(dir, { recursive: true, force: true });
  }
});

test("songLastmod: returns null for non-git directory and shallow repository", () => {
  const plainDir = makeTempDir("ado-nogit-");
  const srcDir = makeFixtureRepo();
  const shallowDir = makeTempDir("ado-shallow-");
  try {
    assert.equal(songLastmod(plainDir, ["alpha"]), null);

    // Add a second commit so --depth 1 is truly shallow
    const songsPath = path.join(srcDir, "songs.js");
    fs.writeFileSync(songsPath, fs.readFileSync(songsPath, "utf8").replace('"Alpha"', '"Alpha 2"'));
    commitAll(srcDir, "second", "2025-06-01T10:00:00+0800");

    fs.rmSync(shallowDir, { recursive: true, force: true });
    gitRun(os.tmpdir(), ["clone", "--depth", "1", `file://${srcDir}`, shallowDir]);
    assert.equal(songLastmod(shallowDir, ["alpha"]), null);
  } finally {
    fs.rmSync(plainDir, { recursive: true, force: true });
    fs.rmSync(srcDir, { recursive: true, force: true });
    fs.rmSync(shallowDir, { recursive: true, force: true });
  }
});

function makeSolidFrame(r, g, b) {
  const buf = Buffer.alloc(FRAME_BYTES);
  for (let i = 0; i < WIDTH * HEIGHT; i++) {
    buf[i * 3] = r;
    buf[i * 3 + 1] = g;
    buf[i * 3 + 2] = b;
  }
  return buf;
}

test("extract-video-colors: clamp01, rgbToHex, analyzeFrame, and smoothFrames", () => {
  assert.equal(clamp01(-0.5), 0);
  assert.equal(clamp01(0.42), 0.42);
  assert.equal(clamp01(1.8), 1);
  assert.equal(rgbToHex(1, 0, 0.5), "#ff0080");
  assert.equal(rgbToHex(-1, 2, 0), "#00ff00");

  // Solid bright blue frame -> primary and accent match
  const blueBuf = makeSolidFrame(0, 128, 255);
  const blue = analyzeFrame(blueBuf, 0);
  assert.equal(rgbToHex(blue.pr, blue.pg, blue.pb), "#0080ff");
  assert.equal(rgbToHex(blue.ar, blue.ag, blue.ab), "#0080ff");
  assert.ok(blue.luma > 0.4 && blue.luma < 0.5);

  // Two-tone frame (mostly blue, 25% bright red) -> accent separates toward red
  const splitBuf = makeSolidFrame(0, 64, 255);
  for (let i = 0; i < Math.floor((WIDTH * HEIGHT) / 4); i++) {
    splitBuf[i * 3] = 255;
    splitBuf[i * 3 + 1] = 20;
    splitBuf[i * 3 + 2] = 20;
  }
  const split = analyzeFrame(splitBuf, 0);
  assert.ok(split.pb > split.pr, "primary should stay dominated by blue");
  assert.ok(split.ar > split.ab, "accent should pick out contrasting red");

  // Near-black frame (luma < 0.04) compresses RGB down smoothly and respects frameOffset
  const darkBuf = makeSolidFrame(5, 0, 0);
  const twoFrames = Buffer.concat([blueBuf, darkBuf]);
  const dark = analyzeFrame(twoFrames, FRAME_BYTES);
  assert.ok(dark.luma < 0.04);
  assert.ok(dark.pr < 5 / 255, "near-black frame should apply darkScale");

  // smoothFrames: smooths gradual changes with [0.2, 0.6, 0.2], does NOT smooth across |Δluma| > 0.32 cuts
  const fGrad = [
    { pr: 0.2, pg: 0.2, pb: 0.2, ar: 0.2, ag: 0.2, ab: 0.2, luma: 0.2 },
    { pr: 0.4, pg: 0.4, pb: 0.4, ar: 0.4, ag: 0.4, ab: 0.4, luma: 0.4 },
    { pr: 0.9, pg: 0.9, pb: 0.9, ar: 0.9, ag: 0.9, ab: 0.9, luma: 0.9 } // cut: |0.9 - 0.4| = 0.5 > 0.32
  ];
  const smoothed = smoothFrames(fGrad);
  assert.equal(smoothed.length, 3);
  // Frame 0 blends with frame 1: (0.6*0.2 + 0.2*0.4) / 0.8 = 0.25
  assert.equal(smoothed[0][2], 0.25);
  // Frame 1 blends only with frame 0 (NOT frame 2 across hard cut): (0.6*0.4 + 0.2*0.2) / 0.8 = 0.35
  assert.equal(smoothed[1][2], 0.35);
  // Frame 2 stays isolated from frame 1 across cut: 0.9
  assert.equal(smoothed[2][2], 0.9);
  assert.equal(smoothed[2][0], "#e6e6e6");
});

test("extract-video-colors: parseArgs, buildFfmpegArgs, writeJsonAtomic, and PATH resolution", () => {
  assert.deepEqual(parseArgs([]).top, 20);
  const parsed = parseArgs(["--songs", "show,hibana", "--live", "--concurrency=2", "--skip-existing"]);
  assert.deepEqual(parsed.songs, ["show", "hibana"]);
  assert.equal(parsed.live, true);
  assert.equal(parsed.concurrency, 2);
  assert.equal(parsed.skipExisting, true);
  assert.equal(parsed.top, null);

  const ffArgs = buildFfmpegArgs("in.mp4", { start: 10, end: 35 }, "fps=2,scale=16:9");
  assert.deepEqual(ffArgs, [
    "-loglevel", "error",
    "-ss", "10",
    "-i", "in.mp4",
    "-t", "25",
    "-vf", "fps=2,scale=16:9",
    "-f", "rawvideo",
    "-pix_fmt", "rgb24",
    "pipe:1"
  ]);

  const tmpDir = makeTempDir("ado-atomic-");
  try {
    const outFile = path.join(tmpDir, "sample.json");
    writeJsonAtomic(outFile, { ok: true, n: 42 });
    assert.deepEqual(JSON.parse(fs.readFileSync(outFile, "utf8")), { ok: true, n: 42 });
    assert.deepEqual(fs.readdirSync(tmpDir), ["sample.json"], "atomic write should leave no .tmp files");

    // PATH lookup finds executable in synthetic PATH and prefers it when preferPath=true
    const binName = "fake-ffmpeg-test";
    const binPath = path.join(tmpDir, binName);
    fs.writeFileSync(binPath, "#!/bin/sh\nexit 0\n");
    fs.chmodSync(binPath, 0o755);
    assert.equal(findInPath(binName, tmpDir), binPath);
    assert.equal(resolveBin(["/nonexistent/bin"], "nonexistent-tool-xyz"), "nonexistent-tool-xyz");
  } finally {
    fs.rmSync(tmpDir, { recursive: true, force: true });
  }
});

test("apple-previews: fileURLToPath resolves repo root (including non-ASCII paths) and normalizes titles", () => {
  const expectedRoot = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
  assert.equal(APPLE_ROOT, expectedRoot);
  assert.equal(fs.existsSync(path.join(APPLE_ROOT, "songs.js")), true);
  assert.equal(appleNorm("うっせぇわ (feat. Test)"), "うっせぇわ");
  assert.equal(appleNorm("Take Me to the Beach - from Album"), "takemetothebeach");
  assert.equal(appleSecOf("3:26"), 206);
  assert.equal(appleSecOf("1:02:03"), 3723);
  assert.equal(appleSecOf(""), 0);
});
