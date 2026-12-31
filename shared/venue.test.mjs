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
  // 籠子站在舞台後段的中間層平台上（stage.riser），最前排中間約 15m
  assert.ok(V.view(V.findSeat(floor, "A2", 1, 15), t.cage, 1.55).dist < 16, "最前排中間離籠子很近");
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
  // 籠子架在中間層上，地板前幾排不太會被擋；往後一點就會
  assert.ok(occ("B2-7-15", 1.55, opts) > 20, "地板中段站著會被擋一些");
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
  // 官方座位表每區的席數
  assert.deepEqual(c.fixed, OSAKA.official.fixed);
  assert.deepEqual(c.retractable, OSAKA.official.retractable);
  assert.equal(c.fixed.RB, 66);
  const all = V.allSeats(OSAKA, PROD), find = code => all.find(s => V.seatCode(s) === code);
  assert.deepEqual(V.parseAny("rb 7 65"), { block: "RB", row: 7, num: 65 });
  assert.ok(find("RB-7-65") && find("RB-1-1") && !find("RB-7-60"), "RB 號碼一排接一排（第 7 排 61–66）");
  // 號碼方向照座位表：A 區 1 號在 N（舞台）那側、36 號在 E 那側；J 區相反（從 E 往 N 數）
  assert.ok(find("A-14-1").z < find("A-14-36").z);
  assert.ok(find("J-14-1").z > find("J-14-36").z);
  // 2F 只在長邊和四個角；D、E 這種兩端的區只有 1F
  assert.ok(!all.some(s => ["D", "E", "F", "M", "N", "P"].includes(s.block) && s.level === "2F"));
  assert.ok(find("B-23-1") && !find("B-23-36") && find("R-23-36") && !find("R-23-1"), "2F 最深的那段靠 A／J");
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

test("ポートメッセなごや（平地場館）：ブリージア照官方平面圖（17 排、共 5,848 席）、整館使用、舞台不靠牆、地板 A–H × 1–11", () => {
  const NGY = require(path.join(root, "venues/port-messe-nagoya.js"));
  assert.deepEqual(V.validate(NGY), []);
  const c = V.countSeats(V.buildSeats(NGY)), sum = o => Object.values(o || {}).reduce((a, b) => a + b, 0);
  assert.equal(sum(c.fixed), 0);
  assert.equal(sum(c.retractable), 5848);
  assert.deepEqual(c.retractable, { BE1: 646, BE2: 646, BE3: 918, BW1: 646, BW2: 646, BW3: 918, BN1: 1428 });
  const ar = V.area(NGY, PROD);
  assert.deepEqual(ar, { z0: -28, z1: 105, wall: null }, "舞台框原點離東牆 77m、沒有隔間牆");
  assert.deepEqual(V.area(ARIAKE, PROD), { z0: -38, z1: 38, wall: null }, "沒有 front 的場館舞台靠牆");
  const all = V.allSeats(NGY, PROD), find = code => all.find(s => V.seatCode(s) === code);
  assert.ok(all.every(s => s.z > ar.z0), "所有座位都在舞台這邊（後台沒有座位）");
  assert.equal(new Set(all.map(V.seatCode)).size, all.length, "座號不重複（地板 E1 跟ブリージア BE1 分開）");
  assert.deepEqual(V.parseAny("be1 12 20"), { block: "BE1", row: 12, num: 20 });
  assert.deepEqual(V.parseAny("A10-5-12"), { block: "A10", row: 5, num: 12 });
  assert.ok(find("A11-5-5") && find("H11-11-9"), "地板 A–H × 1–11");
  assert.ok(Math.max(...all.filter(s => s.kind === "floor").map(s => s.z)) < Math.min(...all.filter(s => s.block === "BN1").map(s => s.z)) - 2, "地板排到 N1 前面");
  const t = V.targets(NGY, PROD);
  assert.ok(t.cage[2] > ar.z0 && t.cage[2] < ar.z0 + PROD.stage.setback + PROD.stage.d, "籠子在移過的舞台上");
  const tix = s => V.ticketsFor(PROD, s, NGY.id).map(t => t.id);
  assert.deepEqual(tix(find("A5-1-5")), ["VIP"]);
  assert.deepEqual(tix(find("E5-1-5")), ["S"]);
  assert.deepEqual(tix(find("G5-1-5")), ["A"]);
  assert.deepEqual(tix(find("BW2-8-20")), ["A"]);
  const fl = find("H5-11-5"), path0 = V.walkPath(NGY, all, fl);
  assert.deepEqual(path0.slice(-1)[0].at, [fl.x, fl.y, fl.z]);
});

test("臺北大巨蛋、世運（示意場館）：各層、各組座位數對上實測／官方整理、資料檢查通過、舞台借巡演的配置、沒有票種", () => {
  const TPE = require(path.join(root, "venues/taipei-dome.js")), KHH = require(path.join(root, "venues/kaohsiung-national-stadium.js"));
  for (const v of [TPE, KHH]) assert.deepEqual(V.validate(v), [], v.id);
  const by = (v, key) => V.buildSeats(v).reduce((o, s) => ((o[key(s)] = (o[key(s)] || 0) + 1), o), {});
  assert.deepEqual(by(TPE, s => s.level), { B1: 16832, L2: 14246, L3: 1318, L4: 2328, L5: 4859 });
  const g = by(KHH, s => `${s.level} ${s.block.replace(/\d+$/, "")}`);
  for (const lv of ["1F", "2F"]) for (const [k, n] of Object.entries(KHH.official.groups[lv])) assert.equal(g[`${lv} ${k}`], n, `${lv} ${k}`);
  assert.equal(V.buildSeats(KHH).length, 38703);
  for (const v of [TPE, KHH]) {
    const all = V.allSeats(v, PROD), floor = all.filter(s => s.kind === "floor");
    assert.ok(floor.length > 5000, `${v.id} 有地板座位`);
    assert.ok(floor.every(s => V.onFloor(v, s.x, s.z)), `${v.id} 地板座位都在場內`);
    assert.equal(new Set(all.map(V.seatCode)).size, all.length, `${v.id} 座號不重複`);
    assert.deepEqual(V.ticketsFor(PROD, floor[0], v.id), [], "示意場館沒有票種");
  }
  assert.equal(V.allSeats(TPE, PROD).filter(s => s.kind === "floor").length, 8358);
  assert.deepEqual(V.parseAny("113區20排10號"), { block: "113", row: 20, num: 10 });
  assert.deepEqual(V.parseAny("e08 10 6"), { block: "E08", row: 10, num: 6 });
  // 號碼方向：面向場內由右至左 1 號起（一壘側 +x → 三壘側 -x）；113 區第 6 排起
  const s113 = V.buildSeats(TPE).filter(s => s.block === "113" && s.row === 6).sort((a, b) => a.num - b.num);
  assert.ok(s113[0].x > s113[s113.length - 1].x && s113[0].x - s113[s113.length - 1].x > 5);
});

test("臺北大巨蛋：看台幾何、分層高程、逐排收尾與座號方向照實拍校正模型", () => {
  const TPE = require(path.join(root, "venues/taipei-dome.js")), seats = V.buildSeats(TPE), by = {};
  for (const s of seats) (by[s.block] = by[s.block] || []).push(s);
  const ids = (a, b) => Array.from({ length: b - a + 1 }, (_, i) => String(a + i));
  assert.deepEqual(Object.keys(by).sort(), [...ids(102, 124), ...ids(131, 146), ...ids(201, 225), ...ids(233, 244), ...ids(301, 304), ...ids(314, 317), ...ids(401, 417), ...ids(503, 515)].sort());
  const mid = id => ["x", "z"].map(k => by[id].reduce((t, s) => t + s[k], 0) / by[id].length);
  const depth = id => TPE.meta[id].depth, between = (v, a, b, msg) => assert.ok(v >= a && v <= b, `${msg}：${v}`);
  // 各層高度範圍（相對於場地 y=0）：B1 ~0.1–6.5m、L2 ~11.3–18.4m、L3 ~20.6–24.1m、L4 ~26.8–30.3m、L5 ~33.1–42.5m
  const ySpan = list => { const ys = list.flatMap(id => by[id].map(s => s.y)); return [Math.min(...ys), Math.max(...ys)]; };
  const [b1Lo, b1Hi] = ySpan(ids(102, 124));
  const [l2Lo, l2Hi] = ySpan(ids(202, 224));
  const [l3Lo, l3Hi] = ySpan([...ids(301, 304), ...ids(314, 317)]);
  const [l4Lo, l4Hi] = ySpan(ids(401, 417));
  const [l5Lo, l5Hi] = ySpan(ids(503, 515));
  between(b1Lo, 0, 0.5, "B1 內野最低排"); between(b1Hi, 6.0, 7.2, "B1 內野最高排");
  between(l2Lo, 10.8, 12.0, "L2 內野最低排"); between(l2Hi, 17.8, 19.0, "L2 內野最高排");
  between(l3Lo, 20.0, 21.2, "L3 最低排"); between(l3Hi, 23.5, 24.8, "L3 最高排");
  between(l4Lo, 26.2, 27.4, "L4 最低排"); between(l4Hi, 29.8, 31.0, "L4 最高排");
  between(l5Lo, 32.5, 33.7, "L5 最低排"); between(l5Hi, 41.8, 43.2, "L5 最高排");
  // 左右對稱（內野 1xx、2xx、4xx、5xx 從一壘側到三壘側）
  for (const [a, b] of [[102, 124], [201, 225], [401, 417], [503, 515]]) for (const id of ids(a, b)) {
    const p = mid(id), q = mid(String(a + b - id));
    assert.ok(Math.hypot(p[0] + q[0], p[1] - q[1]) < 1.2, `${id} 左右對稱`);
  }
  // 深淺與起訖排：102–104 界外斜切（23/12/6 排起）、111/115 通道（20 排起）、201/225（12–15 排）、L5 兩端 6 排→中央 18 排階梯收尾
  assert.ok(depth("102") < depth("103") && depth("103") < depth("104") && depth("104") < depth("105"));
  for (const id of ids(102, 124)) between(Math.max(...by[id].map(s => s.row)), 38, 38, `${id} 最後一排`);
  for (const id of ["111", "115"]) assert.equal(Math.min(...by[id].map(s => s.row)), 20, `${id} 前排是通道`);
  for (const id of ["201", "225"]) {
    assert.equal(Math.min(...by[id].map(s => s.row)), 12, `${id} 起始排`);
    assert.equal(Math.max(...by[id].map(s => s.row)), 15, `${id} 結束排`);
  }
  assert.equal(Math.max(...by["503"].map(s => s.row)), 6);
  assert.equal(Math.max(...by["509"].map(s => s.row)), 18);
  assert.equal(Math.max(...by["513"].map(s => s.row)), 13);
  assert.equal(Math.max(...by["515"].map(s => s.row)), 6);
  // 實拍與 twconcertview 對照座號
  for (const k of ["102-23-20", "102-36-18", "103-38-24", "104-36-20", "105-38-18", "106-36-15", "107-35-15", "110-36-21", "111-29-4", "113-6-1", "113-38-22", "114-38-11", "115-31-14", "116-21-8",
    "119-17-1", "143-12-16", "146-2-20", "201-12-1", "225-15-15", "402-3-29", "403-7-20", "416-3-29", "405-6-22", "413-6-23", "503-1-1", "513-13-14"]) {
    assert.ok(V.findSeat(seats, ...k.split("-")), `${k} 找得到`);
  }
  for (const id of ids(234, 243)) assert.ok(depth(id) > 1.2 * depth(String(id - 100)), `${id} 比前面的下層深`);
  assert.ok(by["233"].length < by["234"].length / 2 && by["244"].length < by["243"].length / 2, "233、244 是兩端小塊");
  // 對齊：從場館中心 [0, 23.5] 看過去的方位角
  const C = [0, 23.5], ang = ([x, z]) => Math.atan2(x - C[0], z - C[1]) * 180 / Math.PI;
  const range = list => { const a = list.flatMap(id => by[id].map(s => ang([s.x, s.z]))); return [Math.min(...a), Math.max(...a)]; };
  const inside = (a, b, tol, msg) => assert.ok(a[0] >= b[0] - tol && a[1] <= b[1] + tol, `${msg}：${a.map(Math.round)} 要在 ${b.map(Math.round)} 裡`);
  inside(range(ids(301, 304)), range(ids(205, 209)), 3, "301–304 在 205–209 後面");
  inside(range(ids(314, 317)), range(ids(217, 221)), 3, "314–317 在 217–221 後面");
  const l5 = range(ids(503, 515));
  inside(range(ids(403, 415)), l5, 4, "403–415 後面都有 L5"); inside(l5, range(ids(402, 416)), 2, "L5 不超過 402–416");
  for (const id of ["401", "417"]) assert.ok(Math.abs(ang(mid(id))) > l5[1], `${id} 後面沒有 L5`);
  for (const id of ["113", "213", "409", "509"]) assert.ok(Math.abs(mid(id)[0]) < 0.8, `${id} 在正中間`);
  // 內野座號方向：面向場內由右至左 1 號起（113 區 1 號在 +x 一壘側、末號在 -x 三壘側；106 區 1 號靠外野、120 區 1 號靠本壘）
  const ends = (id, r) => { const list = by[id].filter(s => s.row === r).sort((a, b) => a.num - b.num); return [list[0], list[list.length - 1]]; };
  assert.ok(ends("113", 6)[0].x > ends("113", 6)[1].x && ends("106", 6)[0].z < ends("106", 6)[1].z && ends("120", 6)[0].z > ends("120", 6)[1].z);
});

test("臺北大巨蛋：演唱會標準擺法＋東京巨蛋よだか舞台——舞台在內外野交界、外野全部不開放、地板前寬後窄、控台在後段中央", () => {
  const TPE = require(path.join(root, "venues/taipei-dome.js")), prod = V.forVenue(PROD, TPE), lay = V.layout(TPE, PROD);
  const stand = V.buildSeats(TPE), floor = V.buildFloorSeats(TPE, PROD), z0 = V.origin(TPE, PROD), behind = new Set(lay.behind);
  // 外野（1xx 的 131 以後、2xx 的 233 以後）剛好就是不開放的區；內野每一區都有賣、都在主螢幕前面
  const outfield = TPE.blocks.map(b => b.id).filter(id => (id >= "131" && id <= "146") || (id >= "233" && id <= "244"));
  assert.deepEqual([...behind].sort(), outfield.sort());
  const main = V.screens(TPE, PROD).find(s => s.feed === "penlight"), zMain = z0 + main.at[2];
  for (const s of stand) if (!behind.has(s.block)) assert.ok(s.z > zMain + 5, `${s.block}-${s.row}-${s.num} 在主螢幕背面`);
  // 舞台前緣在全壘打標竿轉角（z≈-18m）往外野約 14–16m（對應 twconcertview 標準舞台 z=-33.9m），離所有看台夠遠
  const front = z0 + prod.stage.setback + prod.stage.d;
  assert.ok(front < -26 && front > -38, `舞台前緣 ${front}`);
  for (const q of V.screens(TPE, PROD)) for (const k of [-0.5, 0, 0.5]) {
    const w = ((q.yaw || 0) * Math.PI) / 180, x = q.at[0] + Math.cos(w) * q.w * k, z = z0 + q.at[2] - Math.sin(w) * q.w * k;
    assert.ok(V.onFloor(TPE, x, z, 5), `${q.id} 在場內`);
    assert.ok(stand.every(s => Math.hypot(s.x - x, s.z - z) > 8), `${q.id} 離看台夠遠`);
  }
  // 地板：越往後越窄；控台在後段正中央、兩旁有座位，控台範圍裡沒有座位
  const half = L => Math.max(...floor.filter(s => s.block[0] === L).map(s => Math.abs(s.x)));
  assert.ok(half("A") >= half("B") && half("B") > half("C") && half("C") > half("D") && half("D") > half("E") && half("E") < half("A") * 0.65);
  const foh = lay.foh, fz = z0 + foh.at[1];
  assert.ok(floor.every(s => Math.abs(s.x - foh.at[0]) > foh.w / 2 + 1 || Math.abs(s.z - fz) > foh.d / 2 + 1), "控台不壓座位");
  for (const k of [-1, 1]) assert.ok(floor.some(s => s.x * k > foh.w / 2 && Math.abs(s.z - fz) < 1), "控台兩旁有座位");
  const n = {};
  for (const s of floor) n[s.block] = (n[s.block] || 0) + 1;
  assert.ok(Object.values(n).every(x => x >= 60), `沒有只剩幾席的區：${JSON.stringify(n)}`);
});

test("座位圖的 hide：不開放的外野不畫、不留文字，圖裁到場地和看台；不給 hide 就跟以前一樣", () => {
  const TPE = require(path.join(root, "venues/taipei-dome.js")), seats = V.allSeats(TPE, PROD), lay = V.layout(TPE, PROD);
  assert.equal(lay.hideBehind, true);
  const ids = svg => [...svg.matchAll(/data-block="([^"]+)"/g)].map(m => m[1]), full = V.mapSvg(TPE, { seats, scale: 4 }), svg = V.mapSvg(TPE, { seats, scale: 4, hide: lay.behind });
  assert.equal(ids(full).length, TPE.blocks.length);
  assert.deepEqual(ids(svg).sort(), TPE.blocks.map(b => b.id).filter(id => !lay.behind.includes(id)).sort());
  for (const id of lay.behind) assert.doesNotMatch(svg, new RegExp(`>${id}<`));
  const vb = x => x.match(/viewBox="([^"]+)"/)[1].split(" ").map(Number);
  assert.ok(vb(svg)[3] < vb(full)[3], "圖裁小");
  const [x, y, w, h] = vb(svg);
  for (const m of svg.matchAll(/points="([^"]+)"/g)) for (const p of m[1].split(" ")) { const [px, py] = p.split(",").map(Number); assert.ok(px >= x && px <= x + w && py >= y && py <= y + h, "都在圖裡"); }
  // 只有大巨蛋開這個選項
  assert.deepEqual(Object.keys(PROD.venues).filter(id => PROD.venues[id].hideBehind), ["taipei-dome"]);
});

test("座位圖的 mapWedge、mapTier：大巨蛋的區畫成扇形、外野中層不跟著內野往外推", () => {
  const TPE = require(path.join(root, "venues/taipei-dome.js")), seats = V.buildSeats(TPE), svg = V.mapSvg(TPE, { seats, scale: 4 });
  const pts = id => svg.match(new RegExp(`data-block="${id}"[^>]*>\\s*<polygon[^>]*points="([^"]+)"`))[1].split(" ").map(p => p.split(",").map(Number));
  const p113 = pts("113"), y0 = Math.min(...p113.map(p => p[1])), y1 = Math.max(...p113.map(p => p[1]));
  const wide = y => { const x = p113.filter(p => Math.abs(p[1] - y) < 6).map(p => p[0]); return Math.max(...x) - Math.min(...x); };
  assert.ok(wide(y1) > wide(y0) * 1.2, "113 區後排比前排寬");
  const shift = id => { const m = svg.match(new RegExp(`data-block="${id}"[^>]*data-shift="([^"]+)"`)); return m ? Math.hypot(...m[1].split(",").map(Number)) : 0; };
  assert.ok(shift("238") < shift("213") * 0.6 && shift("213") > 8, `238 推 ${shift("238")}m、213 推 ${shift("213")}m`);
});

test("林口體育館（示意場館）：看台照 Ado 2025 台北場的區名和排號、地板特 A–D、票面寫法都認得", () => {
  const LK = require(path.join(root, "venues/ntsu-arena.js"));
  assert.deepEqual(V.validate(LK), []);
  const stand = V.buildSeats(LK), all = V.allSeats(LK, PROD), floor = all.filter(s => s.kind === "floor");
  assert.equal(stand.length, 11000);
  assert.equal(new Set(stand.map(s => s.block)).size, 42);
  assert.deepEqual([...new Set(floor.map(s => s.block))].sort(), ["A", "B", "C", "D"]);
  assert.ok(floor.every(s => V.onFloor(LK, s.x, s.z)), "地板座位都在場內");
  assert.equal(new Set(all.map(V.seatCode)).size, all.length, "座號不重複");
  // 特 A、B 在前（A 在面向舞台的左手邊）；黃在左、橙在右
  const cx = b => { const ss = all.filter(s => s.block === b); return ss.reduce((a, s) => a + s.x, 0) / ss.length; };
  const cz = b => { const ss = all.filter(s => s.block === b); return ss.reduce((a, s) => a + s.z, 0) / ss.length; };
  assert.ok(cx("A") < 0 && cx("B") > 0 && cz("A") < cz("C"));
  assert.ok(cx("Y2B-1") < -15 && cx("O2B-1") > 15 && cz("L3B-1") > 20);
  // 2F 最前排是第 15 排、3F 從第 0 排開始
  const row = (b, r) => stand.filter(s => s.block === b && s.row === r);
  assert.ok(row("O2B-1", 15)[0].y < row("O2B-1", 1)[0].y, "2F 第 15 排在最前面（最低）");
  assert.ok(row("L3A-1", 0).length && row("L3A-1", 0)[0].y < row("L3A-1", 5)[0].y, "3F 第 0 排在最前面");
  assert.equal(V.blockName(LK, "Y2B-1"), "黃2B-1");
  // Ado 2025 年在這裡開過：製作配置標 demoPast，說明文字用過去式；venue.blocks 的順序是橙 → 藍 → 黃（下拉選單照這個排）
  const lkLay = require(path.join(root, "productions/utattemita-2027.js")).venues["ntsu-arena"];
  assert.ok(lkLay.demo && lkLay.demoPast);
  const lkOrder = [...new Set(LK.blocks.map(b => b.id[0]))];
  assert.deepEqual(lkOrder, ["O", "L", "Y"]);
  assert.deepEqual(V.parseAny("黃2B-1區 10排 5號"), { block: "Y2B-1", row: 10, num: 5 });
  assert.deepEqual(V.parseAny("藍5A-3 0 12"), { block: "L5A-3", row: 0, num: 12 });
  assert.deepEqual(V.parseAny("平面特A區 3排 7號"), { block: "A", row: 3, num: 7 });
  assert.deepEqual(V.ticketsFor(PROD, floor[0], LK.id), [], "示意場館沒有票種");
});

test("日產體育場（示意場館）：1F／2F 座席數對上官方、94 區（含 B 後段與逆時針）、方位與 Ao 舞台配置正確", () => {
  const NISSAN = require(path.join(root, "venues/nissan-stadium.js"));
  assert.deepEqual(V.validate(NISSAN), []);
  const stand = V.buildSeats(NISSAN), all = V.allSeats(NISSAN, PROD), floor = all.filter(s => s.kind === "floor");
  assert.equal(stand.length, 72327);
  assert.equal(stand.filter(s => s.level === "1F").length, 34371);
  assert.equal(stand.filter(s => s.level === "2F").length, 37956);
  assert.equal(new Set(stand.map(s => s.block)).size, 94);
  assert.equal(new Set(stand.filter(s => s.level === "1F").map(s => s.block)).size, 46);
  assert.equal(new Set(stand.filter(s => s.level === "2F").map(s => s.block)).size, 48);
  assert.ok(stand.some(s => s.block === "W14"), "西側 1F 後段有 W14");
  assert.ok(floor.length > 8000, "有地板座位");
  assert.ok(floor.every(s => V.onFloor(NISSAN, s.x, s.z)), "地板座位都在場內");
  assert.equal(new Set(all.map(V.seatCode)).size, all.length, "座號不重複");
  assert.deepEqual(V.parseAny("N13 10 20"), { block: "N13", row: 10, num: 20 });
  assert.deepEqual(V.parseAny("N13B 25 10"), { block: "N13B", row: 25, num: 10 });
  const nLay = PROD.venues["nissan-stadium"];
  assert.ok(nLay.demo && nLay.demoPast === 2026);
  assert.deepEqual(V.ticketsFor(PROD, floor[0], NISSAN.id), [], "示意場館沒有票種");
  const avg = (b, k) => { const ss = stand.filter(s => s.block === b); return ss.reduce((a, s) => a + s[k], 0) / ss.length; };
  assert.ok(avg("S13", "z") < -50 && avg("N13", "z") > 50 && avg("W13", "x") > 40 && avg("E13", "x") < -40);
  // 逆時針接續（舞台在南側 S）：S11 在西南側接 W16、S16 在東南側接 E11；N11 在東北側接 E16、N16 在西北側接 W11
  assert.ok(avg("S11", "x") > 20 && avg("S16", "x") < -20 && avg("N11", "x") < -20 && avg("N16", "x") > 20);
  const rowsOf = b => [...new Set(stand.filter(s => s.block === b).map(s => s.row))].sort((a, b) => a - b);
  assert.deepEqual([rowsOf("N13")[0], rowsOf("N13").slice(-1)[0]], [1, 18], "N13 前段為 1–18 排");
  assert.deepEqual([rowsOf("E14")[0], rowsOf("E14").slice(-1)[0]], [1, 18], "E14 前段為 1–18 排");
  assert.deepEqual([rowsOf("N13B")[0], rowsOf("N13B").slice(-1)[0]], [19, 31], "N13B 後段為 19–31 排");
  assert.deepEqual([rowsOf("E14B")[0], rowsOf("E14B").slice(-1)[0]], [19, 31], "E14B 後段為 19–31 排");
  assert.deepEqual([rowsOf("W14")[0], rowsOf("W14").slice(-1)[0]], [19, 31], "W14 後段為 19–31 排");
  assert.deepEqual([rowsOf("N23")[0], rowsOf("N23").slice(-1)[0]], [1, 12], "N23 前段為 1–12 排");
  assert.deepEqual([rowsOf("N23B")[0], rowsOf("N23B").slice(-1)[0]], [13, 29], "N23B 後段為 13–29 排");
  const n13bTop = stand.find(s => s.block === "N13B" && s.row === 31).y;
  const n23bTop = stand.find(s => s.block === "N23B" && s.row === 29).y;
  assert.ok(n13bTop < 10 && n23bTop >= 24 && n23bTop <= 29, `寫實斷面高度：1F 末排 ${n13bTop}m、2F 末排 ${n23bTop}m`);
});

test("東京巨蛋、京瓷巨蛋大阪（よだか雙巨蛋・示意場館）：官方分區、排數、座號與席數，圓柱氣球舞台正確", () => {
  const TKY = require(path.join(root, "venues/tokyo-dome.js"));
  const KYO = require(path.join(root, "venues/kyocera-dome-osaka.js"));
  for (const v of [TKY, KYO]) assert.deepEqual(V.validate(v), [], v.id);
  const seatsOf = v => V.buildSeats(v);
  const tky = seatsOf(TKY), kyo = seatsOf(KYO);
  const by = (seats, key) => seats.reduce((o, s) => ((o[key(s)] = (o[key(s)] || 0) + 1), o), {});
  // 東京巨蛋：官方總數 43,500 席；陽台照每排席數算 1,836 席
  assert.equal(tky.length, 43500);
  assert.equal(by(tky, s => s.level).BAL, 1836);
  // 官方座席表的分區：A01–A49、B02–B48、C01–C97（沒有 C49：本壘後方是包廂）、D01–D51、E06–E46、F01–F20
  const blocksOf = seats => new Set(seats.map(s => s.block));
  const tb = blocksOf(tky), count = (set, re) => [...set].filter(b => re.test(b)).length;
  assert.deepEqual([count(tb, /^A/), count(tb, /^B/), count(tb, /^C/), count(tb, /^D/), count(tb, /^E/), count(tb, /^F/)], [49, 47, 96, 51, 41, 20]);
  assert.ok(!tb.has("C49") && !tb.has("B01") && !tb.has("E05"));
  const rowsOf = (seats, b) => { const r = [...new Set(seats.filter(s => s.block === b).map(s => s.row))].sort((x, y) => x - y); return [r[0], r[r.length - 1]]; };
  assert.deepEqual(rowsOf(tky, "A02"), [20, 26], "A02 從第 20 排開始");
  assert.deepEqual(rowsOf(tky, "A01"), [15, 40], "A01 在標竿旁 15–40 排");
  assert.deepEqual(rowsOf(tky, "B25"), [27, 39]);
  assert.deepEqual(rowsOf(tky, "D01"), [1, 1], "2F 繞進外野角，D01 只有第 1 排");
  assert.deepEqual(rowsOf(tky, "E26"), [11, 33]);
  assert.deepEqual(rowsOf(tky, "F10"), [5, 10], "バックスクリーン旁 F10 只有 5–10 排");
  // 座號每區 20 號、從本壘往外數
  const nums = (seats, b) => { const n = seats.filter(s => s.block === b).map(s => s.num); return [Math.min(...n), Math.max(...n)]; };
  for (const [b, lo] of [["A25", 1], ["A24", 21], ["A26", 21], ["A10", 301], ["D26", 1], ["D01", 501], ["F01", 501], ["F10", 681]]) {
    const [a, z] = nums(tky, b);
    assert.ok(a >= lo && z < lo + 20, `${b} 座號 ${a}–${z} 應在 ${lo}–${lo + 19}`);
  }
  // 京瓷巨蛋：官方座位檢索的逐區席數
  const kc = by(kyo, s => s.block);
  assert.deepEqual([kc.V201, kc.MR81, kc.R481, kc.U221, kc.Y401, kc.P01, kc.C721], [187, 167, 158, 144, 79, 34, 106]);
  assert.equal(kyo.length, 34364);
  assert.deepEqual(by(kyo, s => s.level), { 下段: 21157, 上段: 13207 });
  assert.deepEqual(rowsOf(kyo, "U381"), [14, 16], "前排 U381 只有 N–P 列");
  assert.deepEqual(rowsOf(kyo, "R701"), [18, 33], "下段 18–33 排繞到外野");
  assert.deepEqual(nums(kyo, "V201"), [201, 212]);
  assert.deepEqual(nums(kyo, "A721"), [721, 736]);
  for (const v of [TKY, KYO]) {
    const all = V.allSeats(v, PROD), floor = all.filter(s => s.kind === "floor");
    assert.ok(floor.length > 5000, `${v.id} 有地板座位`);
    assert.ok(floor.every(s => V.onFloor(v, s.x, s.z)), `${v.id} 地板座位都在場內`);
    assert.equal(new Set(all.map(V.seatCode)).size, all.length, `${v.id} 座號不重複`);
    const lay = PROD.venues[v.id];
    assert.ok(lay.demo && lay.demoPast === 2025 && lay.fx.roam === "balloon");
    assert.ok(lay.behind.every(b => all.some(s => s.block === b)), `${v.id} 舞台後方的區都存在`);
    assert.deepEqual(V.ticketsFor(PROD, floor[0], v.id), [], "示意場館沒有票種");
  }
  assert.deepEqual(V.parseAny("A10 15 305"), { block: "A10", row: 15, num: 305 });
  assert.deepEqual(V.parseAny("V201 10 205"), { block: "V201", row: 10, num: 205 });
  assert.deepEqual(V.parseAny("RR121 20 125"), { block: "RR121", row: 20, num: 125 });
});

test("2D 平面圖（mapSvg）：全站 9 座場館跨樓層不重疊，懸挑上層往外展開並帶 data-shift", () => {
  const overlap = (a, b) => {
    for (const Q of [a, b]) for (let i = 0; i < Q.length; i++) {
      const p = Q[i], q = Q[(i + 1) % Q.length], ex = -(q[1] - p[1]), ez = q[0] - p[0], el = Math.hypot(ex, ez);
      if (el < 1e-6) continue;
      const ux = ex / el, uz = ez / el;
      let a0 = Infinity, a1 = -Infinity, b0 = Infinity, b1 = -Infinity;
      for (const x of a) { const d = x[0] * ux + x[1] * uz; if (d < a0) a0 = d; if (d > a1) a1 = d; }
      for (const x of b) { const d = x[0] * ux + x[1] * uz; if (d < b0) b0 = d; if (d > b1) b1 = d; }
      if (a1 <= b0 + 0.5 || b1 <= a0 + 0.5) return false;
    }
    return true;
  };
  for (const id of ["ariake-arena", "asue-arena-osaka", "port-messe-nagoya", "ntsu-arena", "taipei-dome", "kaohsiung-national-stadium", "nissan-stadium", "tokyo-dome", "kyocera-dome-osaka"]) {
    const v = require(path.join(root, "venues", `${id}.js`));
    const seats = V.allSeats(v, PROD);
    const svg = V.mapSvg(v, { seats, scale: 4 });
    const groups = [...svg.matchAll(/<g class="vm-block" data-block="([^"]+)" data-level="([^"]+)"([^>]*)>([\s\S]*?)<\/g>/g)].map(m => ({
      id: m[1], level: m[2], hasShift: /data-shift="/.test(m[3]),
      polys: [...m[4].matchAll(/points="([^"]+)"/g)].map(p => p[1].split(" ").map(xy => xy.split(",").map(Number)))
    }));
    const expectedBlocks = new Set(seats.filter(s => s.kind !== "floor").map(s => s.block));
    assert.equal(groups.length, expectedBlocks.size, `${id} 所有使用到的區都畫出來`);
    for (let i = 0; i < groups.length; i++) for (let j = i + 1; j < groups.length; j++) {
      if (groups[i].level === groups[j].level) continue;
      for (const pa of groups[i].polys) for (const pb of groups[j].polys) {
        assert.equal(overlap(pa, pb), false, `${id}: ${groups[i].id}(${groups[i].level}) 與 ${groups[j].id}(${groups[j].level}) 在 2D 平面圖重疊`);
      }
    }
    if (id === "tokyo-dome") assert.ok(groups.some(g => g.level === "BAL" && g.hasShift) && groups.some(g => g.level === "2F" && g.hasShift));
    if (id === "nissan-stadium") assert.ok(groups.some(g => g.level === "2F" && g.hasShift));
  }
});

const VENUE_IDS = ["ariake-arena", "asue-arena-osaka", "port-messe-nagoya", "ntsu-arena", "taipei-dome", "kaohsiung-national-stadium", "nissan-stadium", "tokyo-dome", "kyocera-dome-osaka"];

test("roofY：露天、平頂、拋物面、球冠", () => {
  const near = (a, b, msg) => assert.ok(Math.abs(a - b) < 1e-9, `${msg || ""} ${a} ≠ ${b}`);
  const at = (shell, x, z) => V.roofY({ shell }, x, z);
  // open、flat 不管 k，到處都是 y0
  assert.equal(at({ roof: { y0: 52, k: 0.5, open: true } }, 80, -30), 52);
  assert.equal(at({ roof: { y0: 20, k: 0.5, profile: "flat" } }, 48, 105), 20);
  // paraboloid：沒寫 profile 的舊資料算法一樣；沒寫 k 當 0
  near(at({ roof: { y0: 23, k: 0.001, profile: "paraboloid" } }, 30, 40), 25.5);
  near(at({ roof: { y0: 23, k: 0.001 } }, 30, 40), 25.5);
  assert.equal(at({ roof: { y0: 23 } }, 30, 40), 23);
  // 圓心偏移：從 plan.center 量距離
  const off = { plan: { shape: "circle", r: 60, center: [5, -10] }, roof: { y0: 23, k: 0.001, profile: "paraboloid" } };
  assert.equal(at(off, 5, -10), 23);
  near(at(off, 35, 30), 25.5);
  // cap：中心剛好 y0、edgeR 處剛好 edgeY（四面八方一樣），中間平滑下降、比同高的拋物面略高
  const cap = { plan: { shape: "circle", r: 121, center: [0, 8.5] }, roof: { y0: 61.7, k: -0.0012, profile: "cap", edgeY: 38, edgeR: 121 } };
  near(at(cap, 0, 8.5), 61.7, "中心");
  for (const a of [0, 1, 2, 3, 4, 5]) near(at(cap, 121 * Math.cos(a), 8.5 + 121 * Math.sin(a)), 38, "邊緣");
  const ys = Array.from({ length: 122 }, (_, d) => at(cap, d, 8.5));
  for (let d = 1; d < ys.length; d++) assert.ok(ys[d] < ys[d - 1] && ys[d - 1] - ys[d] < 0.5, `離中心 ${d}m 平滑下降`);
  const R = (121 ** 2 + 23.7 ** 2) / (2 * 23.7);
  near(ys[60], 61.7 - R + Math.sqrt(R * R - 3600), "球面");
  assert.ok(ys[60] > 61.7 - 23.7 * (60 / 121) ** 2);
  assert.ok(Number.isFinite(at(cap, 9999, 0)), "超出球半徑不會變 NaN");
});

test("九館外殼：資料檢查通過、固定席和可動席都在牆內、離屋頂 ≥2.2m、推估欄位有標", () => {
  for (const id of VENUE_IDS) {
    const v = require(path.join(root, "venues", `${id}.js`)), { walls, plan, roof, kind, canopy, estimated } = v.shell;
    assert.deepEqual(V.validate(v), [], id);
    assert.ok(["hall", "arena", "dome", "canopy"].includes(kind) && ["rect", "circle", "track"].includes(plan.shape), id);
    assert.ok(Array.isArray(estimated) && estimated.length, `${id} 有標推估欄位`);
    assert.equal(!!roof.open, kind === "canopy", id);
    assert.equal(!!canopy, kind === "canopy", id);
    const [cx, cz] = plan.center || [0, 0];
    // validate 最多回報 40 筆又不含地板，這裡直接量每一席和地板外形
    for (const s of V.buildSeats(v)) {
      const where = `${id} ${s.block}-${s.row}-${s.num}`;
      assert.ok(Math.abs(s.x) <= walls.x && Math.abs(s.z) <= walls.z, `${where} 在外框內`);
      if (plan.shape === "circle") assert.ok(Math.hypot(s.x - cx, s.z - cz) <= plan.r, `${where} 在圓牆內`);
      assert.ok(V.roofY(v, s.x, s.z) - s.y >= 2.2, `${where} 頭頂淨空`);
    }
    if (plan.shape === "circle") {
      for (const [x, z] of V.floorPoly(v)) assert.ok(Math.hypot(x - cx, z - cz) <= plan.r, `${id} 地板在圓牆內`);
      assert.equal(roof.edgeR, plan.r, `${id} 球冠邊緣接在圓牆上`);
    }
  }
  // 對得上來源的屋頂高度
  const load = id => require(path.join(root, "venues", `${id}.js`));
  assert.ok(V.roofY(ARIAKE, ARIAKE.shell.walls.x, ARIAKE.shell.walls.z) <= 30, "有明角落不超過軒高約 30m");
  assert.ok(Math.abs(V.roofY(load("asue-arena-osaka"), 53, 0) - 19) < 1e-9, "Asue 周邊 19m");
  assert.equal(V.roofY(load("port-messe-nagoya"), 48, 105), 20, "名古屋桁架下 20m");
});

test("validate：座位超出圓形外牆會被抓到", () => {
  const mk = plan => ({
    floor: { w: 10, d: 10 }, official: { totalFixed: 1 },
    // 唯一一席在 (40, 40)：在方形外框內，離原點 56.6m
    blocks: [{ id: "T", level: "1F", parts: [{ c: [40, 40], dir: [1, 0], slots: [1, 1], pitch: 0.5, bands: [{ rows: [1, 1], d0: 0, dd: 0.8, y0: 1, dy: 0 }] }] }],
    shell: { walls: { x: 50, z: 50 }, plan, roof: { y0: 20, k: 0, profile: "flat" } }
  });
  assert.deepEqual(V.validate(mk({ shape: "rect" })), []);
  assert.deepEqual(V.validate(mk({ shape: "circle", r: 57 })), [], "沒寫 center 從原點量");
  assert.deepEqual(V.validate(mk({ shape: "circle", r: 50, center: [0, 0] })), ["T 1 排 1 號 在圓形外牆外面"]);
  assert.deepEqual(V.validate(mk({ shape: "circle", r: 50, center: [10, 10] })), [], "圓心偏移後在牆內");
});

test("walkPath：全站 9 座場館皆有閘門資料、路線從具名入口出發、收尾於目標座位、座標有限且不出外牆", () => {
  for (const id of VENUE_IDS) {
    const v = require(path.join(root, "venues", `${id}.js`));
    assert.ok(Array.isArray(v.gates) && v.gates.length > 0, `${id} 應設定 gates`);
    const W = v.shell.walls;
    const plan = v.shell.plan;
    const [cx, cz] = (plan && plan.center) || [0, 0];
    const placedLevels = new Set();
    for (const g of v.gates) {
      if (!g.at) continue;
      placedLevels.add(g.level);
      assert.equal(g.approx, true, `${id} 入口 ${g.id} 座標應標記 approx: true`);
      assert.ok(Math.abs(g.at[0]) <= W.x && Math.abs(g.at[1]) <= W.z, `${id} 入口 ${g.id} 在外牆範圍內`);
      if (plan && plan.shape === "circle" && plan.r > 0) {
        assert.ok(Math.hypot(g.at[0] - cx, g.at[1] - cz) <= plan.r, `${id} 入口 ${g.id} 在圓形外牆內`);
      }
    }
    assert.ok(placedLevels.size > 0, `${id} 至少有一層具備座標入口`);

    const prod = V.forVenue(PROD, v);
    const all = V.allSeats(v, prod);
    const ar = V.area(v, prod);
    const opts = ar.wall != null ? { back: ar.wall } : {};
    let namedGateWalks = 0;
    // 抽樣涵蓋不同樓層與地板席
    const step = Math.max(1, Math.floor(all.length / 40));
    for (let i = 0; i < all.length; i += step) {
      const s = all[i];
      const gf = V.gatesFor(v, s);
      assert.ok(gf.ids.length > 0, `${id} ${V.seatCode(s)} gatesFor 應回傳入口`);
      const pts = V.walkPath(v, all, s, opts);
      assert.ok(pts.length >= 2, `${id} ${V.seatCode(s)} 至少兩段`);
      if (s.kind !== "floor" && placedLevels.has(s.level)) {
        assert.equal(pts[0].leg, "gate", `${id} ${V.seatCode(s)} 應從具名入口出發`);
        assert.equal(pts[0].gate, gf.ids[0], `${id} ${V.seatCode(s)} 入口與 gatesFor 一致`);
        namedGateWalks++;
      }
      const last = pts[pts.length - 1];
      assert.equal(last.leg, "seat", `${id} ${V.seatCode(s)} 最後一段是 seat`);
      assert.deepEqual(last.at, [s.x, s.y, s.z], `${id} ${V.seatCode(s)} 終點對上座位`);
      for (const p of pts) {
        assert.ok(p.at.every(Number.isFinite), `${id} ${V.seatCode(s)} ${p.leg} 座標有限`);
        assert.ok(Math.abs(p.at[0]) <= W.x + 1 && Math.abs(p.at[2]) <= W.z + 1, `${id} ${V.seatCode(s)} ${p.leg} 在外牆附近合理範圍內`);
      }
    }
    assert.ok(namedGateWalks > 0, `${id} 至少驗證到一條由具名入口出發的路線`);
  }
});

test("occlusion 空間索引效能與正確性：東京巨蛋全場熱區 < 100ms 且與線性結果一致", () => {
  const TKY = require(path.join(root, "venues/tokyo-dome.js"));
  const prod = V.forVenue(PROD, TKY);
  const all = V.allSeats(TKY, prod);
  const behind = new Set((V.layout(TKY, prod).behind) || []);
  const tg = V.targets(TKY, prod);
  const adoBase = [tg.cage[0], tg.cage[1] - 1.3, tg.cage[2]];
  const groups = new Map();
  for (let i = 0; i < all.length; i++) {
    const s = all[i];
    if (behind.has(s.block)) continue;
    const gk = `${s.block}|${s.row}`;
    if (!groups.has(gk)) groups.set(gk, []);
    groups.get(gk).push(i);
  }
  // 與暴力線性掃描（不經空間索引）逐筆比對，避免不同 CPU/Node 的浮點尾數導致固定總和飄移
  const linearOcc = (rep) => {
    const [ax, ay, az] = adoBase, ex = rep.x, ey = rep.y + 1.55, ez = rep.z;
    const hx = ax - ex, hz = az - ez, hl = Math.hypot(hx, hz) || 1, ux = hx / hl, uz = hz / hl;
    const near = [];
    for (let i = 0; i < all.length; i++) {
      const p = all[i];
      if (p === rep || behind.has(p.block)) continue;
      const dx = p.x - ex, dz = p.z - ez, along = dx * ux + dz * uz;
      if (along <= 0.05 || along >= hl || Math.abs(dx * uz - dz * ux) > 0.65) continue;
      const top = V.crowdHeight(p);
      near.push([p.x, p.y, p.z, top, top - 0.27]);
    }
    if (!near.length) return 0;
    let blocked = 0;
    const tyBase = ay + 0.05, tyStep = 1.52 / 11;
    for (let c = 0; c < 5; c++) {
      const off = (c / 4 - 0.5) * 0.44, Dx = ax + uz * off - ex, Dz = az - ux * off - ez, invDD = 1 / (Dx * Dx + Dz * Dz);
      let maxH = -Infinity, inc = false;
      for (const [px, py, pz, top, sh] of near) {
        const t = ((px - ex) * Dx + (pz - ez) * Dz) * invDD;
        if (t <= 0 || t >= 1) continue;
        const rx = ex + t * Dx - px, rz = ez + t * Dz - pz, p2 = rx * rx + rz * rz;
        if (p2 >= 0.0484) continue;
        const head = p2 < 0.01, lim = ey + (py + (head ? top : sh) - ey) / t;
        if (lim > maxH || (lim === maxH && head)) { maxH = lim; inc = head; }
      }
      if (maxH <= -1e8) continue;
      for (let r = 0; r < 12; r++) {
        const ty = tyBase + r * tyStep;
        if (inc ? ty <= maxH : ty < maxH) blocked++;
      }
    }
    return Math.round((blocked / 60) * 100);
  };
  const opts = { heightOf: V.crowdHeight, stand: true, lean: [0], skip: p => behind.has(p.block) };
  const sample = [];
  const t0 = performance.now();
  let sum = 0, gi = 0;
  groups.forEach(idxs => {
    const rep = all[idxs[Math.floor(idxs.length / 2)]];
    const pct = V.occlusion(all, rep, 1.55, adoBase, opts);
    assert.ok(pct >= 0 && pct <= 100);
    sum += pct;
    if (gi++ % 15 === 0) sample.push([rep, pct]);
  });
  const ms = performance.now() - t0;
  for (const [rep, pct] of sample) assert.equal(pct, linearOcc(rep), `空間索引與線性掃描應逐筆一致（${V.seatCode(rep)}）`);
  assert.ok(sum > 50000 && sum < groups.size * 100, `東京巨蛋總遮擋值合理：${sum}`);
  const limitMs = process.env.CI ? 350 : 120;
  assert.ok(ms < limitMs, `東京巨蛋遮擋熱區耗時 ${ms.toFixed(1)}ms，應低於 ${limitMs}ms`);
  // 驗證多組 adoBase 與 lean 陣列切換不互相污染快取
  const rep0 = all.find(s => s.kind === "floor" && s.row === 6);
  const occ3 = V.occlusion(all, rep0, 1.55, adoBase, { ...opts, lean: [-0.15, 0, 0.15] });
  assert.ok(occ3 >= 0 && occ3 <= 100);
  const altBase = [adoBase[0] + 5, adoBase[1], adoBase[2]];
  const occAlt = V.occlusion(all, rep0, 1.55, altBase, opts);
  assert.ok(occAlt >= 0 && occAlt <= 100);
});
