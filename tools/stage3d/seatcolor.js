// 看台椅子的實際顏色：讀 venue.seatColors，只有查得到照片或文字來源的館才有（出處在 research/venue/<id>.json）。
// 俯瞰看的是樓層色塊，坐進座位、從入口走過去、Ado 視角才換成這份；沒有資料的館兩邊都用樓層色。
//   rules 由上往下第一條符合的算數：
//     prefix       區名開頭符合（例：林口 "Y" 黃、"O" 橙、"L" 藍）
//     a: [小, 大]  這一區的中心離本壘（+z）方位幾度，左右對稱取絕對值（0 正後方、180 舞台那端）；整區用同一條
//     colors       一個顏色，或好幾個不規則混在一起
//     patch: [排, 號]  混色時幾排 × 幾號算同一塊（不寫就是一張椅子一個顏色）
function hash(str) {
  let h = 2166136261;
  for (let i = 0; i < str.length; i++) h = Math.imul(h ^ str.charCodeAt(i), 16777619);
  h ^= h >>> 15; h = Math.imul(h, 2246822519); h ^= h >>> 13;
  return (h >>> 0) / 4294967296;
}

// 回傳 seat => 色碼；場館沒有資料就回傳 null；地板的折疊椅不算（回傳 null）
export function seatColorOf(venue, seats) {
  const spec = venue.seatColors;
  if (!spec || !spec.rules || !spec.rules.length) return null;
  const [cx, cz] = (venue.shell.plan && venue.shell.plan.center) || [0, 0];
  const sum = new Map(), ruleOf = new Map();
  for (const s of seats) {
    if (s.kind === "floor") continue;
    const t = sum.get(s.block);
    if (t) { t[0] += s.x; t[1] += s.z; t[2]++; } else sum.set(s.block, [s.x, s.z, 1]);
  }
  for (const [block, [x, z, n]] of sum) {
    const a = Math.abs(Math.atan2(x / n - cx, z / n - cz)) * 180 / Math.PI;
    ruleOf.set(block, spec.rules.find(r => (!r.prefix || block.startsWith(r.prefix)) && (!r.a || (a >= r.a[0] && a <= r.a[1]))));
  }
  return s => {
    if (s.kind === "floor") return null;
    const rule = ruleOf.get(s.block);
    if (!rule) return null;
    if (rule.colors.length === 1) return rule.colors[0];
    const [pr, pn] = rule.patch || [1, 1];
    return rule.colors[Math.floor(hash(`${s.block}|${Math.floor(s.row / pr)}|${Math.floor(s.num / pn)}`) * rule.colors.length)];
  };
}
