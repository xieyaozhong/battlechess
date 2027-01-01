// 距離場工具：用數學形狀捏出貓咪和道具。
// prim = { f(x,y,z)->距離, b:[cx,cy,cz,r] 外接球, k 融合半徑, bone, col, m:[光澤,發光], sub }
const H = Math.hypot, mn = Math.min, mx = Math.max, ab = Math.abs, sq = Math.sqrt;
export const clamp = (v, a = 0, b = 1) => v < a ? a : v > b ? b : v;
export const mix = (a, b, t) => a + (b - a) * t;
export const ss = (a, b, v) => { const t = clamp((v - a) / (b - a)); return t * t * (3 - 2 * t); };
const D = Math.PI / 180;

// 旋轉（度，YXZ 順序）→ 回傳把世界點轉進區域座標的矩陣
export function rotInv(rx = 0, ry = 0, rz = 0) {
  const cx = Math.cos(rx * D), sx = Math.sin(rx * D), cy = Math.cos(ry * D), sy = Math.sin(ry * D), cz = Math.cos(rz * D), sz = Math.sin(rz * D);
  // R = Ry * Rx * Rz，反矩陣 = 轉置
  const m = [cy * cz + sy * sx * sz, -cy * sz + sy * sx * cz, sy * cx, cx * sz, cx * cz, -sx, -sy * cz + cy * sx * sz, sy * sz + cy * sx * cz, cy * cx];
  return m;
}
const wrap = (f, c, rot, R) => {
  const [cx, cy, cz] = c;
  if (!rot) return { f: (x, y, z) => f(x - cx, y - cy, z - cz), b: [cx, cy, cz, R] };
  const m = rotInv(...rot);
  return {
    f: (x, y, z) => { x -= cx; y -= cy; z -= cz; return f(m[0] * x + m[3] * y + m[6] * z, m[1] * x + m[4] * y + m[7] * z, m[2] * x + m[5] * y + m[8] * z); },
    b: [cx, cy, cz, R],
  };
};
export const ell = (c, r, rot) => {
  const [a, b, d] = r, m = mn(a, b, d);
  return wrap((x, y, z) => { const k0 = H(x / a, y / b, z / d); if (k0 < 1e-4) return -m; const k1 = H(x / (a * a), y / (b * b), z / (d * d)); return k0 * (k0 - 1) / k1; }, c, rot, mx(a, b, d));
};
export const sph = (c, r) => wrap((x, y, z) => H(x, y, z) - r, c, null, r);
// 兩端粗細不同的膠囊
export const cap = (a, b, r1, r2 = r1) => {
  const bax = b[0] - a[0], bay = b[1] - a[1], baz = b[2] - a[2], l2 = bax * bax + bay * bay + baz * baz, rr = r1 - r2, a2 = l2 - rr * rr, il2 = 1 / l2;
  const f = (x, y, z) => {
    const px = x - a[0], py = y - a[1], pz = z - a[2], yy = px * bax + py * bay + pz * baz, zz = yy - l2;
    const qx = px * l2 - bax * yy, qy = py * l2 - bay * yy, qz = pz * l2 - baz * yy, x2 = qx * qx + qy * qy + qz * qz, y2 = yy * yy * l2, z2 = zz * zz * l2;
    const k = Math.sign(rr) * rr * rr * x2;
    if (Math.sign(zz) * a2 * z2 > k) return sq(x2 + z2) * il2 - r2;
    if (Math.sign(yy) * a2 * y2 < k) return sq(x2 + y2) * il2 - r1;
    return (sq(x2 * a2 * il2) + yy * rr) * il2 - r1;
  };
  return { f, b: [(a[0] + b[0]) / 2, (a[1] + b[1]) / 2, (a[2] + b[2]) / 2, sq(l2) / 2 + mx(r1, r2)] };
};
export const box = (c, h, rd = 0.02, rot) => wrap((x, y, z) => {
  const qx = ab(x) - h[0] + rd, qy = ab(y) - h[1] + rd, qz = ab(z) - h[2] + rd;
  return H(mx(qx, 0), mx(qy, 0), mx(qz, 0)) + mn(mx(qx, qy, qz), 0) - rd;
}, c, rot, H(...h));
export const cyl = (c, r, h, rd = 0.015, rot) => wrap((x, y, z) => {
  const dx = H(x, z) - r + rd, dy = ab(y) - h + rd;
  return mn(mx(dx, dy), 0) + H(mx(dx, 0), mx(dy, 0)) - rd;
}, c, rot, H(r, h));
// 圓台：下半徑 r1、上半徑 r2、半高 h
export const cone = (c, r1, r2, h, rd = 0.015, rot) => {
  r1 -= rd; r2 = mx(r2 - rd, 0.0001); h -= rd;
  const k2x = r2 - r1, k2y = 2 * h, kk = k2x * k2x + k2y * k2y;
  return wrap((x, y, z) => {
    const qx = H(x, z), cax = qx - mn(qx, y < 0 ? r1 : r2), cay = ab(y) - h, t = clamp(((r2 - qx) * k2x + (h - y) * k2y) / kk);
    const cbx = qx - r2 + k2x * t, cby = y - h + k2y * t, s = cbx < 0 && cay < 0 ? -1 : 1;
    return s * sq(mn(cax * cax + cay * cay, cbx * cbx + cby * cby)) - rd;
  }, c, rot, H(mx(r1, r2) + rd, h + rd));
};
export const tor = (c, R, r, rot, flat = 1) => wrap((x, y, z) => H(H(x, z) - R, y / flat) * (flat < 1 ? flat : 1) - r * (flat < 1 ? flat : 1), c, rot, R + r);
// 扁環（帽緣、裙擺）：可帶高低起伏
export const disc = (c, r, th, rot, bend = 0, wave = 0, n = 6) => wrap((x, y, z) => {
  const q = H(x, z), a = wave ? Math.sin(Math.atan2(z, x) * n) * wave * q / r : 0, yy = y - bend * (q / r) * (q / r) - a;
  const dx = q - r + th, dy = ab(yy);
  return (H(mx(dx, 0), dy) - th) * 0.8;
}, c, rot, r + ab(bend) + wave + th);
// 平面多邊形擠出（旗子、葉子、蝴蝶結）；點在區域 XY 平面
export const poly = (pts, c, th, rd = 0.006, rot) => {
  const n = pts.length; let R = 0; for (const p of pts) R = mx(R, H(p[0], p[1]));
  return wrap((x, y, z) => {
    let d = 1e9, s = 1;
    for (let i = 0, j = n - 1; i < n; j = i++) {
      const ex = pts[j][0] - pts[i][0], ey = pts[j][1] - pts[i][1], wx = x - pts[i][0], wy = y - pts[i][1], t = clamp((wx * ex + wy * ey) / (ex * ex + ey * ey));
      const bx = wx - ex * t, by = wy - ey * t; d = mn(d, bx * bx + by * by);
      const c1 = y >= pts[i][1], c2 = y < pts[j][1], c3 = ex * wy > ey * wx; if ((c1 && c2 && c3) || (!c1 && !c2 && !c3)) s = -s;
    }
    const dx = s * sq(d), dy = ab(z) - th;
    return mn(mx(dx, dy), 0) + H(mx(dx, 0), mx(dy, 0)) - rd;
  }, c, rot, H(R, th) + rd);
};
// 一串點連成管子
export const tube = (pts, r, r2 = r) => {
  const cs = []; for (let i = 0; i < pts.length - 1; i++) cs.push(cap(pts[i], pts[i + 1], mix(r, r2, i / (pts.length - 1)), mix(r, r2, (i + 1) / (pts.length - 1))));
  let x = 0, y = 0, z = 0; for (const p of pts) { x += p[0]; y += p[1]; z += p[2]; } x /= pts.length; y /= pts.length; z /= pts.length;
  let R = 0; for (const p of pts) R = mx(R, H(p[0] - x, p[1] - y, p[2] - z));
  return { f: (a, b, c) => { let d = 1e9; for (const q of cs) d = mn(d, q.f(a, b, c)); return d; }, b: [x, y, z, R + mx(r, r2)] };
};
// 旋轉成形：畫一半的輪廓 [半徑, 高度]，繞著 Y 軸轉一圈（瓶子、盆子、茶壺、齒輪感的桶子）
export const lathe = (pts, c = [0, 0, 0], rd = 0, rot) => {
  let R = 0; for (const p of pts) R = mx(R, H(p[0], p[1])); if (pts[0][0] === 0 && pts[pts.length - 1][0] === 0) pts = [...pts, [-R, pts[pts.length - 1][1]], [-R, pts[0][1]]]; const n = pts.length; // 貼著軸心的兩端往另一邊延伸，中間才是實心
  return wrap((x, yy, z) => { const r = H(x, z); let d = 1e9, s = 1; for (let i = 0, j = n - 1; i < n; j = i++) { const ex = pts[j][0] - pts[i][0], ey = pts[j][1] - pts[i][1], wx = r - pts[i][0], wy = yy - pts[i][1], t = clamp((wx * ex + wy * ey) / (ex * ex + ey * ey)), bx = wx - ex * t, by = wy - ey * t; d = mn(d, bx * bx + by * by); const c1 = yy >= pts[i][1], c2 = yy < pts[j][1], c3 = ex * wy > ey * wx; if ((c1 && c2 && c3) || (!c1 && !c2 && !c3)) s = -s; } return s * sq(d) - rd; }, c, rot, R + rd);
};
// 平滑曲線：經過每個點，中間補 k 段
export const spl = (P, k = 4) => { const o = []; for (let i = 0; i < P.length - 1; i++) { const a = P[mx(0, i - 1)], b = P[i], c = P[i + 1], d = P[mn(P.length - 1, i + 2)]; for (let j = 0; j < k; j++) { const t = j / k, u = t * t, v = u * t; o.push(b.map((_, q) => 0.5 * (2 * b[q] + (c[q] - a[q]) * t + (2 * a[q] - 5 * b[q] + 4 * c[q] - d[q]) * u + (3 * b[q] - a[q] - 3 * c[q] + d[q]) * v))); } } o.push(P[P.length - 1]); return o; };
// 粗細會變的管子：rs 跟著點走
export const worm = (pts, rs) => { const cs = []; for (let i = 0; i < pts.length - 1; i++) cs.push(cap(pts[i], pts[i + 1], rs[i], rs[i + 1])); let x = 0, y = 0, z = 0; for (const p of pts) { x += p[0]; y += p[1]; z += p[2]; } x /= pts.length; y /= pts.length; z /= pts.length; let R = 0; for (const p of pts) R = mx(R, H(p[0] - x, p[1] - y, p[2] - z)); return { f: (a, b, c) => { let d = 1e9; for (const q of cs) { const lb = H(a - q.b[0], b - q.b[1], c - q.b[2]) - q.b[3]; if (lb < d) d = mn(d, q.f(a, b, c)); } return d; }, b: [x, y, z, R + mx(...rs)] }; };
// 表面起伏：h(x,y,z) 往外凸多少
export const bumpy = (p, h, a = 0.01) => ({ f: (x, y, z) => { const d = p.f(x, y, z); return d > 0.05 + a ? d - a : d - h(x, y, z); }, b: [p.b[0], p.b[1], p.b[2], p.b[3] + a] });
// 空殼：把形狀挖成薄殼（帽子、碗、箱子）
export const shell = (p, t) => ({ f: (x, y, z) => ab(p.f(x, y, z) + t) - t, b: p.b });
export const cut = (p, q, k = 0) => ({ f: (x, y, z) => { const a = p.f(x, y, z), b = -q.f(x, y, z); return k ? smax(a, b, k) : mx(a, b); }, b: p.b });
export const both = (p, q) => ({ f: (x, y, z) => mx(p.f(x, y, z), q.f(x, y, z)), b: p.b });
export const plane = (n, h) => ({ f: (x, y, z) => x * n[0] + y * n[1] + z * n[2] - h, b: [0, 0, 0, 99] });
export const puff = (p, amp, fr, seed = 0) => ({ f: (x, y, z) => p.f(x, y, z) - amp * (noise(x * fr + seed, y * fr, z * fr) - 0.5) * 2, b: [p.b[0], p.b[1], p.b[2], p.b[3] + amp] });
export const smin = (a, b, k) => { if (k <= 0) return mn(a, b); const h = mx(k - ab(a - b), 0) / k; return mn(a, b) - h * h * k * 0.25; };
export const smax = (a, b, k) => { if (k <= 0) return mx(a, b); const h = mx(k - ab(a - b), 0) / k; return mx(a, b) + h * h * k * 0.25; };

// 雜訊
const hsh = (x, y, z) => { let h = Math.imul(x, 374761393) ^ Math.imul(y, 668265263) ^ Math.imul(z, 2147483647 ^ 1274126177); h = Math.imul(h ^ (h >>> 13), 1274126177); return ((h ^ (h >>> 16)) >>> 0) / 4294967296; };
export const noise = (x, y, z) => {
  const X = Math.floor(x), Y = Math.floor(y), Z = Math.floor(z); let u = x - X, v = y - Y, w = z - Z;
  u = u * u * (3 - 2 * u); v = v * v * (3 - 2 * v); w = w * w * (3 - 2 * w);
  return mix(mix(mix(hsh(X, Y, Z), hsh(X + 1, Y, Z), u), mix(hsh(X, Y + 1, Z), hsh(X + 1, Y + 1, Z), u), v), mix(mix(hsh(X, Y, Z + 1), hsh(X + 1, Y, Z + 1), u), mix(hsh(X, Y + 1, Z + 1), hsh(X + 1, Y + 1, Z + 1), u), v), w);
};
export const fbm = (x, y, z, o = 3) => { let a = 0.5, s = 0, t = 0; for (let i = 0; i < o; i++) { s += a * noise(x, y, z); t += a; x *= 2.03; y *= 2.03; z *= 2.03; a *= 0.5; } return s / t; };
// Worley：斑點花紋（回傳最近點距離與編號）
export const cell = (x, y, z) => {
  const X = Math.floor(x), Y = Math.floor(y), Z = Math.floor(z); let d1 = 9, d2 = 9, id = 0;
  for (let i = -1; i < 2; i++) for (let j = -1; j < 2; j++) for (let k = -1; k < 2; k++) {
    const a = X + i, b = Y + j, c = Z + k, q = H(a + 0.15 + 0.7 * hsh(a, b, c) - x, b + 0.15 + 0.7 * hsh(a + 57, b, c) - y, c + 0.15 + 0.7 * hsh(a, b + 91, c) - z);
    if (q < d1) { d2 = d1; d1 = q; id = hsh(a, b, c + 33); } else if (q < d2) d2 = q;
  }
  return [d1, d2, id];
};
export const hex = s => { const n = parseInt(s.slice(1), 16); return [(n >> 16 & 255) / 255, (n >> 8 & 255) / 255, (n & 255) / 255]; };
export const lerp3 = (a, b, t) => [mix(a[0], b[0], t), mix(a[1], b[1], t), mix(a[2], b[2], t)];
