import test from "node:test";
import assert from "node:assert/strict";
import path from "node:path";
import { createRequire } from "node:module";
import { fileURLToPath } from "node:url";

const require = createRequire(import.meta.url);
const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const V = require(path.join(root, "shared/venue.js"));
const ARIAKE = require(path.join(root, "venues/ariake-arena.js"));
const PROD = require(path.join(root, "productions/utattemita-2027.js"));
const seats = V.buildSeats(ARIAKE);

test("有明：各區座位數等於官方數字", () => {
  const c = V.countSeats(seats);
  assert.deepEqual(c.fixed, ARIAKE.official.fixed);
  assert.deepEqual(c.retractable, ARIAKE.official.retractable);
  assert.equal(seats.filter(s => s.kind === "fixed").length, 11232);
  assert.equal(seats.filter(s => s.kind === "retractable").length, 2928);
});

test("有明：資料檢查沒有錯誤", () => {
  assert.deepEqual(V.validate(ARIAKE), []);
});

test("parseSeat 接受幾種寫法", () => {
  assert.deepEqual(V.parseSeat("D-20-70"), { block: "D", row: 20, num: 70 });
  assert.deepEqual(V.parseSeat("d 20 70"), { block: "D", row: 20, num: 70 });
  assert.deepEqual(V.parseSeat("H3-191"), { block: "H", row: 3, num: 191 });
  assert.equal(V.parseSeat("D20"), null);
  assert.equal(V.parseSeat(""), null);
});

test("編號方向：B、F 從舞台那端開始，D、H 從正面那端開始", () => {
  const b1 = V.findSeat(seats, "B", 20, 1), b140 = V.findSeat(seats, "B", 20, 140);
  assert.ok(b1.z < b140.z, "B 區 1 號比較靠舞台（-z）");
  const d1 = V.findSeat(seats, "D", 20, 1), d140 = V.findSeat(seats, "D", 20, 140);
  assert.ok(d1.z > d140.z, "D 區 1 號比較靠正面（+z）");
  assert.ok(b1.x < 0 && d1.x > 0, "B 在西（-x）、D 在東（+x）");
  const f = V.findSeat(seats, "F", 10, 100), h = V.findSeat(seats, "H", 10, 100);
  assert.deepEqual([h.x, h.y, h.z], [-f.x, f.y, -f.z], "H 是 F 轉 180 度");
});

test("座位面向場內：從座位看場館中心大致在正前方", () => {
  for (const id of ["A", "B", "C", "D", "E", "G", "F", "H"]) {
    const own = seats.filter(s => s.block === id);
    const mid = own[Math.floor(own.length / 2)];
    const v = V.view(mid, [0, 1.5, 0]);
    assert.ok(Math.abs(v.yaw) < 60, `${id} 區中間的座位看中心偏了 ${v.yaw}°`);
    assert.ok(v.pitch <= 0, `${id} 區應該往下看`);
  }
});

test("view：距離與角度", () => {
  const seat = { x: 0, y: 0, z: 10, yaw: Math.PI }; // 面向 -z
  const v = V.view(seat, [0, 1.15, 0]);
  assert.equal(v.dist, 10);
  assert.equal(v.yaw, 0);
  assert.equal(v.pitch, 0);
  assert.equal(V.view(seat, [10, 1.15, 0]).yaw, 45, "面向舞台（-z）時 +x 在右手邊，往右是正的");
  assert.equal(V.view(seat, [-10, 1.15, 0]).yaw, -45);
});

test("可動席可以只展開幾排", () => {
  const s = V.buildSeats(ARIAKE, { retract: { A: 0, C: 6 } });
  const c = V.countSeats(s);
  assert.equal(c.retractable.A || 0, 0);
  assert.equal(c.retractable.C, 6 * 42);
  assert.equal(c.retractable.B, 960);
  assert.deepEqual(c.fixed, ARIAKE.official.fixed);
});

test("迷你座位圖：每區一個可點的群組", () => {
  const svg = V.mapSvg(ARIAKE);
  for (const id of ["A", "B", "C", "D", "E", "F", "G", "H"]) assert.match(svg, new RegExp(`data-block="${id}"`));
  assert.ok(svg.indexOf('data-block="A"') > svg.indexOf('data-block="E"'), "2F 畫在 3F 上面");
  const only2F = V.mapSvg(ARIAKE, { levels: ["2F"] });
  assert.doesNotMatch(only2F, /data-block="E"/);
});

test("舞台製作：地板座位、舞台、目標", () => {
  const floor = V.buildFloorSeats(ARIAKE, PROD);
  assert.equal(floor.length, 4 * 13 * (24 + 30 + 24), "地板約 4,000 席（官方 end stage 範例）");
  const a1 = V.findSeat(floor, "A1", 1, 1), d3 = V.findSeat(floor, "D3", 13, 24);
  assert.ok(a1.x < 0 && a1.z < 0, "A1 在舞台那端、面向舞台的左邊");
  assert.ok(d3.x > 0 && d3.z > a1.z, "D3 在後面右邊");
  const stageFront = -ARIAKE.floor.d / 2 + PROD.stage.setback + PROD.stage.d;
  for (const s of floor) {
    assert.ok(s.z > stageFront + 2, `${V.seatCode(s)} 離舞台前緣不到 2m`);
    assert.ok(Math.abs(s.x) < ARIAKE.floor.w / 2 - 1 && Math.abs(s.z) < ARIAKE.floor.d / 2 - 1, `${V.seatCode(s)} 超出地板`);
  }
  const all = V.allSeats(ARIAKE, PROD);
  assert.equal(all.filter(s => s.kind === "retractable").length, 0, "end stage 範例：可動席全收");
  const t = V.targets(ARIAKE, PROD);
  assert.ok(t.cage[2] < stageFront && t.cage[2] > -ARIAKE.floor.d / 2, "籠子在舞台上");
  assert.ok(V.view(V.findSeat(floor, "A2", 1, 15), t.cage, 1.55).dist < 12, "最前排中間離籠子很近");
});

test("找座位：地板代號、票種、入口、整排座號", () => {
  assert.deepEqual(V.parseAny("a2-5-12"), { block: "A2", row: 5, num: 12 });
  assert.deepEqual(V.parseAny("D 20 70"), { block: "D", row: 20, num: 70 });
  assert.deepEqual(V.parseAny("A15-8"), { block: "A", row: 15, num: 8 });
  assert.equal(V.parseAny("hello"), null);
  const all = V.allSeats(ARIAKE, PROD);
  const ids = s => V.ticketsFor(PROD, s).map(t => t.id);
  assert.deepEqual(ids(V.findSeat(all, "A2", 1, 1)), ["VIP"]);
  assert.deepEqual(ids(V.findSeat(all, "D", 20, 70)), ["S"]);
  assert.deepEqual(ids(V.findSeat(all, "G", 10, 61)), ["A"]);
  assert.equal(V.gatesFor(ARIAKE, V.findSeat(all, "D", 20, 70)).ids.length, 1);
  assert.deepEqual(V.gatesFor(ARIAKE, V.findSeat(all, "H", 10, 100)).ids, ["31–33"]);
  assert.deepEqual(V.gatesFor(ARIAKE, V.findSeat(all, "B1", 1, 1)).ids, ["5", "6"]);
  assert.deepEqual(V.rowRanges(all, "B", 15), [[15, 30], [47, 58], [83, 94], [111, 126]]);
  assert.equal(V.seatCode(V.findSeat(all, "C1", 2, 3)), "C1-2-3");
});

test("肉眼模式：Ado 在你眼中多大、太小就建議看大螢幕", () => {
  const near = V.nakedEye(8.6), far = V.nakedEye(69);
  assert.ok(near.deg > 10 && near.deg < 11);
  assert.equal(near.screenFirst, false);
  assert.ok(far.deg > 1.2 && far.deg < 1.4);
  assert.equal(far.screenFirst, true);
  assert.equal(V.nakedEye(500).fingers, 0.5, "再遠也至少顯示半根手指");
});

test("觀眾身高與遮擋：同一個座位同一個人、第一排不被擋、最差情況不會比較少、坐著擋得少", () => {
  const all = V.allSeats(ARIAKE, PROD), lay = V.layout(ARIAKE, PROD), behind = new Set(lay.behind);
  const s0 = V.findSeat(all, "D", 20, 70);
  assert.equal(V.crowdHeight(s0), V.crowdHeight({ ...s0 }), "身高照座位代號算，每次一樣");
  const hs = all.map(V.crowdHeight), mean = hs.reduce((a, b) => a + b) / hs.length;
  assert.ok(mean > 1.62 && mean < 1.68, `平均身高 ${mean.toFixed(3)}`);
  const t = V.targets(ARIAKE, PROD), base = [t.cage[0], t.cage[1] - 1.3, t.cage[2]];
  const opts = { heightOf: V.crowdHeight, skip: s => behind.has(s.block) };
  const worst = { ...opts, heightOf: s => Math.max(V.crowdHeight(s), 1.8) };
  const occ = (code, eye, o) => { const [b, r, n] = code.split("-"); return V.occlusion(all, V.findSeat(all, b, +r, +n), eye, base, o); };
  assert.equal(occ("A2-1-15", 1.55, opts), 0, "最前排沒人擋");
  for (const code of ["A2-5-15", "B2-7-15", "D-20-70"]) {
    const st = occ(code, 1.55, opts), w = occ(code, 1.55, worst), sit = occ(code, 1.15, { ...opts, stand: false });
    assert.ok(st >= 0 && st <= 100);
    assert.ok(w >= st, `${code} 最差 ${w}% 不應該比一般 ${st}% 少`);
    assert.ok(sit <= st, `${code} 大家坐著 ${sit}% 不應該比站著 ${st}% 多`);
  }
  assert.ok(occ("A2-5-15", 1.55, opts) > 20, "地板第 5 排站著會被擋一些");
  assert.equal(occ("C-13-70", 1.55, opts), 0, "看台高處看得到");
});

test("從入口走到座位：路線從入口或通道出發、停在座位上、不出牆、沿走道不走太遠", () => {
  const all = V.allSeats(ARIAKE, PROD), W = ARIAKE.shell.walls;
  const d = V.walkPath(ARIAKE, all, all.find(s => V.seatCode(s) === "D-20-70"));
  assert.equal(d[0].leg, "gate");
  assert.equal(d[0].gate, V.gatesFor(ARIAKE, all.find(s => V.seatCode(s) === "D-20-70")).ids[0], "從資訊卡寫的那個入口出發");
  assert.equal(d[0].at[1], ARIAKE.levels["2F"].y);
  assert.equal(V.walkPath(ARIAKE, all, all.find(s => V.seatCode(s) === "A2-5-15"))[0].at[1], 0, "地板從地面走");
  for (let i = 0; i < all.length; i += 29) {
    const s = all[i], w = V.walkPath(ARIAKE, all, s), last = w[w.length - 1];
    assert.deepEqual(last.at, [s.x, s.y, s.z], V.seatCode(s));
    for (const p of w) assert.ok(Math.abs(p.at[0]) < W.x && Math.abs(p.at[2]) < W.z, `${V.seatCode(s)} ${p.leg} 在牆裡`);
    const a = w[w.length - 2].at;
    assert.ok(Math.hypot(a[0] - s.x, a[2] - s.z) < 14, `${V.seatCode(s)} 從走道到座位不超過 14m`);
  }
});

test("座位心得：同一區、排的範圍涵蓋你那排、你的語言和近的排在前面", () => {
  const seat = { block: "D", row: 20, num: 70 };
  const notes = [
    { block: "D", rows: [1, 5], lang: "zh", text: "前面" },
    { block: "D", lang: "ja", text: "整區・日文" },
    { block: "D", rows: [18, 22], lang: "zh", text: "附近" },
    { block: "D", lang: "zh", text: "整區" },
    { block: "H", lang: "zh", text: "別區" }
  ];
  assert.deepEqual(V.notesFor(notes, seat, "zh").map(n => n.text), ["附近", "整區", "整區・日文"]);
  assert.deepEqual(V.notesFor(notes, seat, "ja").map(n => n.text), ["整區・日文", "附近", "整區"]);
  assert.deepEqual(V.notesFor([], seat, "zh"), []);
});

test("Asue アリーナ大阪：總數對上官方、資料檢查通過、同一個製作搬過去、票種照這個場館的層", () => {
  const OSAKA = require(path.join(root, "venues/asue-arena-osaka.js"));
  assert.deepEqual(V.validate(OSAKA), []);
  const c = V.countSeats(V.buildSeats(OSAKA)), sum = o => Object.values(o).reduce((a, b) => a + b, 0);
  assert.equal(sum(c.fixed), 5932);
  assert.equal(sum(c.retractable), 1390);
  const all = V.allSeats(OSAKA, PROD), find = code => all.find(s => V.seatCode(s) === code);
  assert.ok(!all.some(s => s.kind === "retractable"), "可動席暫停使用（官網 2026-03-19 公告），全部收起來");
  assert.equal(find("J-18-20").level, "2F");
  assert.equal(find("J-5-20").level, "1F");
  const tix = s => V.ticketsFor(PROD, s, OSAKA.id).map(t => t.id);
  assert.deepEqual(tix(find("J-18-20")), ["A"]);
  assert.deepEqual(tix(find("E-5-18")), ["S"]);
  assert.deepEqual(tix(find("A2-3-10")), ["VIP"]);
  assert.deepEqual(tix(find("B2-3-10")), ["S"]);
  assert.deepEqual(V.ticketsFor(PROD, all.find(s => s.block === "D" && s.kind === "fixed")).map(t => t.id), ["S"], "沒給場館就用製作的預設（有明）");
  // 籠子在舞台上、座位都在籠子前面
  const tg = V.targets(OSAKA, PROD);
  assert.ok(all.filter(s => s.kind === "floor").every(s => s.z > tg.cage[2] + 5));
  assert.deepEqual(V.walkPath(OSAKA, all, find("J-18-20")).slice(-1)[0].at, [find("J-18-20").x, find("J-18-20").y, find("J-18-20").z]);
});

test("blockSeat：每一區挑中間那一席", () => {
  const all = V.allSeats(ARIAKE, PROD);
  const d = V.blockSeat(all, "D");
  assert.equal(d.block, "D");
  const rows = all.filter(s => s.block === "D").map(s => s.row);
  assert.ok(d.row > Math.min(...rows) && d.row < Math.max(...rows));
  assert.equal(V.blockSeat(all, "沒有這區"), null);
});

test("ポートメッセなごや（平地場館）：可動階段席總數對上官方、用 D＋C＋B 三廳、製作自己擺ブリージア、地板 A–H × 1–11、從隔間牆前面進場", () => {
  const NGY = require(path.join(root, "venues/port-messe-nagoya.js"));
  assert.deepEqual(V.validate(NGY), []);
  const c = V.countSeats(V.buildSeats(NGY)), sum = o => Object.values(o || {}).reduce((a, b) => a + b, 0);
  assert.equal(sum(c.fixed), 0);
  assert.equal(sum(c.retractable), 5848);
  const ar = V.area(NGY, PROD);
  assert.deepEqual(ar, { z0: -105, z1: 35, wall: 35 });
  assert.deepEqual(V.area(ARIAKE, PROD), { z0: -38, z1: 38, wall: null }, "沒有隔間牆的場館用整個地板");
  const all = V.allSeats(NGY, PROD), find = code => all.find(s => V.seatCode(s) === code);
  assert.ok(all.every(s => s.z < ar.wall), "所有座位都在隔間牆前面");
  const stands = all.filter(s => s.kind !== "floor");
  assert.deepEqual([...new Set(stands.map(s => s.block))].sort(), ["BE1", "BE2", "BE3", "BN1", "BW1", "BW2", "BW3"], "官方平面圖的擺法（G–T）不用，換成製作的");
  assert.ok(stands.length <= 5848, "ブリージア不超過場館的可動階段席");
  assert.equal(new Set(all.map(V.seatCode)).size, all.length, "座號不重複（地板 E1 跟ブリージア BE1 分開）");
  assert.deepEqual(V.parseAny("be1 12 20"), { block: "BE1", row: 12, num: 20 });
  assert.deepEqual(V.parseAny("A10-5-12"), { block: "A10", row: 5, num: 12 });
  assert.ok(find("A11-5-5") && find("H11-10-9"), "地板 A–H × 1–11");
  const tix = s => V.ticketsFor(PROD, s, NGY.id).map(t => t.id);
  assert.deepEqual(tix(find("A5-1-5")), ["VIP"]);
  assert.deepEqual(tix(find("C5-1-5")), ["S"]);
  assert.deepEqual(tix(find("E5-1-5")), ["S"]);
  assert.deepEqual(tix(find("G5-1-5")), ["A"]);
  assert.deepEqual(tix(find("BW2-8-20")), ["A"]);
  const fl = find("H5-10-5"), path0 = V.walkPath(NGY, all, fl, { back: ar.wall });
  assert.ok(path0[0].at[2] < ar.wall, `進場點在牆前面：${path0[0].at}`);
  assert.deepEqual(path0.slice(-1)[0].at, [fl.x, fl.y, fl.z]);
});
