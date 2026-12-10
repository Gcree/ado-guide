import test from "node:test";
import assert from "node:assert/strict";
import path from "node:path";
import { createRequire } from "node:module";
import { fileURLToPath } from "node:url";

const require = createRequire(import.meta.url);
const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const V = require(path.join(root, "shared/venue.js"));
const ARIAKE = require(path.join(root, "venues/ariake-arena.js"));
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
