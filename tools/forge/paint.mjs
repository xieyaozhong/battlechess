// 道具共用的零件與畫法：木紋、紙箱、布、陶、鱗片、印刷字，還有眼睛、眉毛、肉球
import fs from 'node:fs'; import zlib from 'node:zlib';
import { ell, sph, cap, box, cyl, cone, tor, poly, tube, worm, spl, hex, lerp3, mix, ss, noise, fbm, cell, clamp } from './sdf.mjs';
export const C = hex, TAU = Math.PI * 2, H = Math.hypot;
export const p = (q, col, o = {}) => ({ ...q, col: typeof col === 'string' ? C(col) : col, bone: 0, ...o });
export const ring = (n, f) => Array.from({ length: n }, (_, i) => f(i / n * TAU, i));
export const unit = v => { const l = H(...v) || 1; return v.map(q => q / l); };
export const M = { cloth: [0, 0], rubber: [0.12, 0], wood: [0.18, 0], satin: [0.38, 0], plastic: [0.5, 0], lacq: [0.65, 0], metal: [0.85, 0], gold: [0.9, 0.06], glass: [0.92, 0.08], glow: [0.2, 1] };
// 起伏：h(x,y,z) 是高低，amp 越大越明顯。col 可以順便改顏色
export const relief = (h, amp = 1, col, e = 0.004) => (q, g, c) => { const a = h(q[0], q[1], q[2]), x = (h(q[0] + e, q[1], q[2]) - a) / e, y = (h(q[0], q[1] + e, q[2]) - a) / e, z = (h(q[0], q[1], q[2] + e) - a) / e, d = x * g[0] + y * g[1] + z * g[2]; return [col ? col(c, a, q, g) : c, [-(x - g[0] * d) * amp, -(y - g[1] * d) * amp, -(z - g[2] * d) * amp]]; };
export const dark = (c, k) => [c[0] * k, c[1] * k, c[2] * k];
// 木紋：ax 是木頭長的方向
export const wood = (a, b, ax = 'x', f = 1, sd = 0) => { const A = C(a), B = C(b); return (x, y, z) => { const [u, v, w] = ax === 'x' ? [x, y, z] : ax === 'y' ? [y, x, z] : [z, x, y], n = (fbm(u * 1.3 * f + sd, v * 5 * f, w * 5 * f) - 0.5) * 0.16, t = ((H(v + 0.31 + sd * 0.07, w * 0.9 + 0.17) + n) * 15 * f) % 1, r = ss(0, 0.65, t) * (1 - ss(0.82, 1, t)), fb = noise(u * 7 * f + sd, v * 95 * f, w * 95 * f); return lerp3(A, B, clamp(r * 0.62 + (fb - 0.45) * 0.5)); }; };
// 瓦楞紙：表面很淡的橫紋，偶爾一點纖維
export const kraft = (a = '#cf9f66', b = '#bd8a50') => { const A = C(a), B = C(b); return (x, y, z) => { const c = lerp3(A, B, clamp((fbm(x * 9, y * 9, z * 9) - 0.35) * 1.3)), k = 1 + 0.035 * Math.sin(y * 300) + (noise(x * 60, y * 150, z * 60) > 0.86 ? -0.09 : 0); return c.map(v => clamp(v * k)); }; };
export const flute = (a, b, ax) => { const A = C(a), B = C(b); return v => lerp3(A, B, ss(-0.3, 0.3, Math.sin(v * 250))); }; // 紙箱切邊看得到的波浪
export const speck = (base, dot, f = 40, r = 0.22) => { const A = C(base), B = C(dot); return (x, y, z) => { const c = cell(x * f, y * f, z * f); return lerp3(B, A, ss(r - 0.05, r + 0.05, c[0])); }; };
// 釉：下緣厚、上緣薄，流下來的痕跡
export const glaze = (a, b, y0, y1, drip = 0.04) => { const A = C(a), B = C(b); return (x, y, z) => { const an = Math.atan2(z, x), d = (fbm(an * 2.3 + 5, 1.7, 0) - 0.5) * drip * 2 + Math.max(0, Math.sin(an * 9 + fbm(an, 0, 0) * 6)) ** 4 * drip; return lerp3(A, B, ss(y0 - 0.006, y0 + 0.006, y + d) * (0.85 + 0.15 * ss(y0, y1, y))); }; };
// 印刷字：u、v 從 0 到 1（v 往上）
const G = JSON.parse(fs.readFileSync(new URL('./glyph.json', import.meta.url), 'utf8')), gc = {};
const glyph = ch => gc[ch] ||= (() => { const b = zlib.inflateSync(Buffer.from(G[ch], 'base64')), o = new Uint8Array(4096); for (let i = 0; i < 2048; i++) { o[i * 2] = (b[i] >> 4) * 17; o[i * 2 + 1] = (b[i] & 15) * 17; } return o; })();
export const txt = (ch, u, v) => { if (u < 0 || v < 0 || u > 1 || v > 1) return 0; const g = glyph(ch), x = clamp(u * 64 - 0.5, 0, 62.99), y = clamp((1 - v) * 64 - 0.5, 0, 62.99), i = x | 0, j = y | 0, a = x - i, b = y - j, q = (m, n) => g[n * 64 + m] / 255; return mix(mix(q(i, j), q(i + 1, j), a), mix(q(i, j + 1), q(i + 1, j + 1), a), b); };
// 平面上的肉球印：回傳 0~1
export const pawAt = (u, v) => { let d = H(u / 0.46, (v + 0.16) / 0.38) - 1; for (const [x, y, r] of [[-0.46, 0.28, 0.155], [-0.17, 0.56, 0.165], [0.17, 0.56, 0.165], [0.46, 0.28, 0.155]]) d = Math.min(d, (H(u - x, (v - y) * 0.85) - r) / 0.3); return ss(0.03, -0.03, d); };
export const paw = (c, s, col, rot = [0, 0, 0], o = {}) => { const g = [p(ell(c, [0.5 * s, 0.42 * s, 0.16 * s], rot), col, { k: 0.004, ...o })]; for (const [x, y] of [[-0.55, 0.45], [-0.2, 0.75], [0.2, 0.75], [0.55, 0.45]]) g.push(p(sph([c[0] + x * s, c[1] + y * s * Math.cos(rot[0] * Math.PI / 180), c[2] + y * s * Math.sin(rot[0] * Math.PI / 180)], 0.19 * s), col, { k: 0.004, ...o })); return g; };
// 眼睛：一顆球，瞳孔和亮點直接畫上去。dir 是看的方向
export const eye = (c, r, dir = [0, -0.1, 1], o = {}) => { const d = unit(dir), hl = unit([dir[0] - 0.42, dir[1] + 0.52, dir[2]]), h2 = unit([dir[0] + 0.3, dir[1] - 0.38, dir[2]]), ir = C(o.iris || '#17131c'), W = C(o.white || '#ffffff'); return p(sph(c, r), (x, y, z) => { const v = [(x - c[0]) / r, (y - c[1]) / r, (z - c[2]) / r], dt = q => v[0] * q[0] + v[1] * q[1] + v[2] * q[2], a = dt(d); if (dt(hl) > 0.968 || dt(h2) > 0.990) return [1, 1, 1]; let q = lerp3(W, C('#c4cad8'), ss(0.35, -0.3, a)); q = lerp3(q, ir, ss(0.800, 0.812, a)); return lerp3(q, C('#0d0a10'), ss(o.iris ? 0.90 : 0.80, o.iris ? 0.91 : 0.812, a)); }, { m: [0.85, 0], big: 1 }); };
export const eyes = (x, y, z, r, o = {}) => [1, -1].flatMap(s => [[eye([s * x, y, z], r, [-s * (o.in ?? 0.16), o.dy ?? 0.36, 1], o)], ...(o.brow ? [[p(cap([s * (x + r * 0.95), y + r * (o.by ?? 1.50), z + r * 0.30], [s * (x - r * 0.72), y + r * (o.by2 ?? 1.02), z + r * 0.50], r * 0.27, r * 0.20), o.brow, { m: [0.2, 0] })]] : [])]); // 遊戲的鏡頭從上面往下看，所以眼睛往上瞪、眉毛往後放
export const leafPts = (l, w) => [[0, 0], [w * 0.55, l * 0.15], [w * 0.95, l * 0.38], [w * 0.90, l * 0.60], [w * 0.5, l * 0.84], [0, l], [-w * 0.5, l * 0.84], [-w * 0.90, l * 0.60], [-w * 0.95, l * 0.38], [-w * 0.55, l * 0.15]];
export const starPts = (r1, r2, n = 5, a0 = 90) => Array.from({ length: n * 2 }, (_, i) => { const a = (a0 + i * 180 / n) * Math.PI / 180, r = i & 1 ? r2 : r1; return [Math.cos(a) * r, Math.sin(a) * r]; });
export const two = (a, b, t) => lerp3(C(a), C(b), t);
export { ss, clamp, mix, lerp3, noise, fbm, cell };
// 長葉子：沿著往外彎的中線長出去。yaw 朝哪邊（弧度）、tilt 一開始離垂直幾度、bend 到葉尖再彎幾度；uv() 回傳 [離根部多遠, 左右, 正反]
export const blade = (c, yaw, tilt, bend, L, W, T, o = {}) => {
  const n = 9, P = [[0, 0]], D = Math.PI / 180, sy = Math.sin(yaw), cy = Math.cos(yaw), wd = o.w || (t => Math.pow(1 - t, 0.72) * (0.86 + 0.34 * t)); for (let i = 0; i < n; i++) { const a = (tilt + bend * Math.pow((i + 0.5) / n, o.pw ?? 1.4)) * D, q = P[i]; P.push([q[0] + Math.sin(a) * L / n, q[1] + Math.cos(a) * L / n]); }
  const at = (x, y, z) => { x -= c[0]; y -= c[1]; z -= c[2]; const r = x * sy + z * cy, s = x * cy - z * sy; let b = 1e9, t = 0, e = 0, ov = 0; for (let i = 0; i < n; i++) { const [ax, ay] = P[i], bx = P[i + 1][0] - ax, by = P[i + 1][1] - ay, px = r - ax, py = y - ay, l2 = bx * bx + by * by, u0 = (px * bx + py * by) / l2, u = clamp(u0), dx = px - bx * u, dy = py - by * u, d = dx * dx + dy * dy; if (d < b) { b = d; t = (i + u) / n; e = (bx * py - by * px) / Math.sqrt(l2); ov = i === n - 1 && u0 > 1 ? (u0 - 1) * Math.sqrt(l2) : i === 0 && u0 < 0 ? -u0 * Math.sqrt(l2) : 0; } } return [t, s, e, ov]; };
  const mid = P[n >> 1], R = Math.max(...P.map(q => H(q[0] - mid[0], q[1] - mid[1]))) + W + T, ctr = [c[0] + mid[0] * sy, c[1] + mid[1], c[2] + mid[0] * cy];
  return { f: (x, y, z) => { const [t, s, e, ov] = at(x, y, z), w = W * wd(t) + (o.spine ? o.spine * Math.pow(Math.max(0, Math.sin(t * (o.sn || 60))), 3) * (1 - t) : 0), k = Math.min(1.4, Math.abs(s) / Math.max(w, 1e-3)), th = T * (1 - 0.75 * t) * (1 - 0.7 * Math.min(1, k * k)), ee = e - (o.ch ?? 0.35) * s * s / W, a = Math.abs(s) - w, b = Math.abs(ee) - th; return (H(Math.max(a, 0), Math.max(b, 0), ov) + Math.min(Math.max(a, b), 0)) * 0.72; }, b: [...ctr, R], uv: (x, y, z) => { const [t, s, e] = at(x, y, z); return [t, s / Math.max(1e-3, W * wd(t)), e]; } };
};
export const leafB = (c, yaw, tilt, bend, L, W, T, col, o = {}) => { const b = blade(c, yaw, tilt, bend, L, W, T, o); return p(b, (x, y, z) => col(...b.uv(x, y, z), x, y, z), { k: o.k ?? 0.006, m: o.m || [0.35, 0] }); };
// 青海波：一圈一圈的浪
export const waves = (u, v) => { for (let j = Math.floor(v * 2) - 1; j <= Math.floor(v * 2) + 1; j++) { const o = (j & 1) * 0.5, cx = Math.round(u - o) + o, d = H(u - cx, v - j / 2); if (d < 0.5 && v >= j / 2 - 0.001) return d * 2; } return 1; };
// 一叢葉子或花瓣：每一格是一片，中間亮、邊緣暗
export const tuft = (f, cols, seed = 0) => { const P = cols.map(C); return (x, y, z) => { const c = cell(x * f + seed, y * f, z * f), e = ss(0.0, 0.34, c[1] - c[0]), a = P[Math.floor(c[2] * 0.999 * P.length)]; return lerp3(dark(a, 0.66), lerp3(a, [1, 1, 1], 0.20 * ss(0.3, 0.05, c[0])), e); }; };
export const tuftH = (f, seed = 0) => (x, y, z) => { const c = cell(x * f + seed, y * f, z * f); return ss(0.0, 0.5, c[1] - c[0]); };
