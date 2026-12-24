// 屋頂高度 y = roofY(venue, x, z)：跟 shared/venue.js 的 roofY 逐位相同（改一邊要改兩邊）。
// 獨立成一支，assets/venue3d.js 才不用把整支 shared/venue.js 打包進去。
//   open／flat：固定高度；cap：球面圓頂（中央 y0、半徑 edgeR 處降到 edgeY）；其他（paraboloid）：y0 + k·d²
export function roofY(venue, x, z) {
  const r = venue.shell.roof;
  if (r.open || r.profile === "flat") return r.y0;
  const c = (venue.shell.plan && venue.shell.plan.center) || [0, 0];
  const dx = x - c[0], dz = z - c[1], d2 = dx * dx + dz * dz;
  if (r.profile === "cap") {
    const h = r.y0 - r.edgeY;
    if (h > 0 && r.edgeR > 0) {
      const R = (r.edgeR * r.edgeR + h * h) / (2 * h);
      return r.y0 - R + Math.sqrt(Math.max(0, R * R - Math.min(d2, R * R)));
    }
  }
  return r.y0 + (r.k || 0) * d2;
}
