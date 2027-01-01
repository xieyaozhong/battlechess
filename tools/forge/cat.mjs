// 貓的身體、毛色與服裝零件。座標：面向 +Z、上 +Y、+X 是貓的左手邊。站姿是基準姿勢。
import { rotInv, ell, sph, cap, box, cyl, cone, tor, disc, poly, tube, shell, cut, both, puff, noise, fbm, cell, hex, lerp3, mix, ss, clamp, plane } from './sdf.mjs';
export const BONE = { root: 0, hips: 1, chest: 2, head: 3, earL: 4, earR: 5, fl: 6, fr: 7, bl: 8, br: 9, t1: 10, t2: 11, t3: 12, t4: 13, acc: 14 };
const B = BONE, C = hex;
const shade = (c, k) => c.map(v => clamp(v * k));
export const P = (p, col, bone, o = {}) => ({ ...p, col: typeof col === 'string' ? C(col) : col, bone, ...o });

// ---------- 毛色 ----------
// 每個花色都是 (x,y,z,n,part,t) → 顏色；x 左右、y 高低、z 前後，t 是尾巴 0~1
const grain = (x, y, z) => (noise(x * 34, y * 20, z * 34) - 0.5) * 0.05 + (fbm(x * 9, y * 9, z * 9) - 0.5) * 0.07;
const fin = (c, x, y, z, n, part) => { const k = 1 + grain(x, y, z) + (n[1] > 0 ? n[1] * 0.02 : n[1] * 0.05); return [clamp(c[0] * k), clamp(c[1] * k), clamp(c[2] * k)]; };
// 白色區域：o = { muzzle, chest, belly, paws, blaze, tip, face }
const whiteAmt = (o, h, x, y, z, n, part, t) => {
  let w = 0; const ax = Math.abs(x), wob = (fbm(x * 7 + 3, y * 7, z * 7) - 0.5) * 0.09;
  if (o.paws && (part === 'leg' || part === 'paw')) w = Math.max(w, ss(o.paws + 0.012, o.paws - 0.012, y + wob * 0.5));
  if (o.muzzle && part === 'head') { const q = Math.hypot(ax / (0.13 * o.muzzle), (y - h.c[1] + 0.115) / (0.085 * o.muzzle)) + wob; if (z > h.c[2] + 0.1) w = Math.max(w, ss(1.08, 0.94, q)); w = Math.max(w, ss(h.c[1] - 0.15, h.c[1] - 0.175, y + wob * 0.4) * ss(-0.05, 0.05, z - h.c[2])); }
  if (o.blaze && part === 'head') { const wd = o.blaze * mix(0.25, 1, clamp((h.c[1] + 0.2 - y) / 0.3)); if (z > h.c[2] && y < h.c[1] + 0.17) w = Math.max(w, ss(wd + 0.012, wd - 0.012, ax + wob * 0.35)); }
  if (o.chest && part !== 'tail' && part !== 'head') { const q = Math.hypot(x / (0.15 * o.chest), (y - 0.40) / 0.22) + wob; if (n[2] > 0.15 && z > 0.05) w = Math.max(w, ss(1.05, 0.93, q)); }
  if (o.belly && part === 'body') w = Math.max(w, ss(0.30 + 0.05 * o.belly, 0.275 + 0.05 * o.belly, y + wob * 0.5));
  if (o.tip && part === 'tail') w = Math.max(w, ss(1 - o.tip - 0.02, 1 - o.tip + 0.02, t));
  return w;
};
const stripeAmt = (h, x, y, z, n, part, t, o) => {
  const f = o.f ?? 1, th = o.th ?? 0.25, wob = (fbm(x * 5, y * 5 + 7, z * 5) - 0.5) * 2.2, ax = Math.abs(x); let s = 0;
  const line = (v, e = 0.16) => ss(th - e, th + e, Math.sin(v));
  if (part === 'tail') return line(t * 21 * f + wob * 0.4, 0.2) * ss(0.04, 0.14, t);
  if (part === 'leg' || part === 'paw') return y > 0.10 ? line(y * 78 * f + wob * 0.6) * 0.9 : 0;
  if (part === 'ear') return 0.55 * ss(0.0, 0.1, y - h.c[1] - 0.25);
  if (part === 'head') {
    const u = y - h.c[1];
    // 額頭的 M 字與頭頂縱紋、臉頰橫紋
    if (u > 0.055 && z > h.c[2] - 0.02) s = Math.max(s, ss(th, th + 0.22, Math.cos(x * 50 * f)) * ss(0.055, 0.10, u) * ss(0.23, 0.17, ax));
    if (z <= h.c[2] + 0.06) s = Math.max(s, line(x * 46 * f + Math.PI / 2, 0.2) * ss(0.02, 0.1, u));
    if (ax > 0.165) s = Math.max(s, line(u * 62 * f + ax * 16 + 0.6 + wob * 0.25) * ss(0.165, 0.2, ax) * ss(0.10, 0.03, u));
    return s;
  }
  const spine = ss(0.05, 0.015, ax) * ss(0.44, 0.5, y); // 背脊線
  return Math.max(spine, line(z * 40 * f + ax * 9 + y * 5 + wob) * ss(0.20, 0.34, y));
};
export const COATS = {
  solid: (base, o = {}) => h => (x, y, z, n, part, t) => lerp3(C(base), C(o.belly || base), part === 'tail' ? 0 : ss(0.34, 0.22, y) * (o.belly ? 1 : 0)),
  tabby: (base, stripe, o = {}) => h => (x, y, z, n, part, t) => lerp3(lerp3(C(base), C(o.belly || base), part === 'body' || part === 'leg' ? ss(0.33, 0.24, y) : part === 'head' ? ss(0.02, -0.14, y - h.c[1]) * 0.8 : 0), C(stripe), stripeAmt(h, x, y, z, n, part, t, o)),
  spotted: (base, spot, o = {}) => h => (x, y, z, n, part, t) => {
    const b = lerp3(C(base), C(o.belly || base), part === 'body' || part === 'leg' ? ss(0.33, 0.22, y) : 0), k = o.k ?? 15; let s = 0;
    if (part === 'head') { const u = y - h.c[1], ax = Math.abs(x); if (o.band && z > h.c[2] - 0.1 && u > 0.04) { const q = Math.abs(ax - 0.052 - (u - 0.05) * 0.10); if (q < 0.024) return lerp3(C(o.band), b, ss(0.014, 0.024, q)); s = ss(0.16, 0.13, ax) * ss(0.05, 0.08, u) * 0.85 * (ax > 0.07 || ax < 0.03 ? 1 : 0.4); } if (ax > 0.17) s = Math.max(s, ss(0.3, 0.55, Math.sin(u * 60 + 1)) * ss(0.17, 0.2, ax) * ss(0.1, 0.02, u)); if (z < h.c[2] - 0.05) { const c = cell(x * k, y * k, z * k); s = Math.max(s, ss(0.40, 0.30, c[0])); } return lerp3(b, C(spot), s); }
    if (part === 'tail') return lerp3(b, C(spot), ss(0.1, 0.4, Math.sin(t * 24)));
    if (part === 'ear') return lerp3(b, C(spot), 0.7);
    const c = cell(x * k, y * k, z * k * 0.72); s = ss(0.42, 0.32, c[0]) * ss(0.16, 0.24, y); return lerp3(b, C(spot), s);
  },
  clouded: (base, edge, o = {}) => h => (x, y, z, n, part, t) => {
    const b = lerp3(C(base), C(o.belly || base), part === 'body' || part === 'leg' ? ss(0.33, 0.22, y) : 0);
    if (part === 'tail') return lerp3(b, C(edge), ss(0.15, 0.45, Math.sin(t * 27)));
    if (part === 'head') { const u = y - h.c[1], ax = Math.abs(x); let s = 0; if (u > 0.05) { const c = cell(x * 20, y * 20, z * 20); s = ss(0.38, 0.28, c[0]); } if (ax > 0.15) s = Math.max(s, ss(0.3, 0.5, Math.sin(u * 52 + ax * 20)) * ss(0.15, 0.2, ax) * ss(0.08, 0.0, u)); return lerp3(b, C(edge), s * 0.95); }
    if (part === 'ear') return lerp3(b, C(edge), 0.75);
    if (part === 'leg' || part === 'paw') { const c = cell(x * 17, y * 17, z * 17); return lerp3(b, C(edge), ss(0.36, 0.27, c[0]) * ss(0.08, 0.14, y)); }
    const k = 6.6, wx = (fbm(x * 8, y * 8, z * 8) - 0.5) * 0.08, c = cell((x + wx) * k, (y + wx) * k, (z + wx) * k * 0.8), e = c[1] - c[0]; // 雲朵狀大斑：邊緣深、裡面灰褐
    const inside = ss(0.10, 0.20, e), rim = ss(0.42, 0.26, e) * inside; return lerp3(lerp3(b, C(o.inner || base), inside), C(edge), rim * ss(0.14, 0.24, y));
  },
  patches: (cols, o = {}) => h => (x, y, z, n, part, t) => { // 三花、玳瑁、乳牛：大塊色斑
    const k = o.k ?? 3.6, s = o.seed ?? 0, a = fbm(x * k + s, y * k + 11 + s, z * k, 2), b = fbm(x * k + 31, y * k + s, z * k + 5 + s, 2), e = o.soft ?? 0.012; let c = C(cols[0]);
    if (cols[1]) c = lerp3(c, C(cols[1]), ss(o.a ?? 0.53, (o.a ?? 0.53) + e, a)); if (cols[2]) c = lerp3(c, C(cols[2]), ss(o.b ?? 0.56, (o.b ?? 0.56) + e, b)); return c;
  },
  pointed: (base, point, o = {}) => h => (x, y, z, n, part, t) => { // 重點色：臉、耳、腳、尾巴深
    let s = 0; if (part === 'tail') s = ss(-0.1, 0.35, t); else if (part === 'ear') s = 1; else if (part === 'leg' || part === 'paw') s = ss(0.24, 0.07, y); else if (part === 'head') s = ss(1.25, 0.55, Math.hypot(x / 0.19, (y - h.c[1] + 0.045) / 0.17)) * ss(0.0, 0.14, z - h.c[2]) * (o.mask ?? 1);
    return lerp3(lerp3(C(base), C(o.belly || base), ss(0.3, 0.2, y)), C(point), s * 0.96);
  },
  tipped: (base, tip, o = {}) => h => (x, y, z, n, part, t) => lerp3(C(base), C(tip), clamp((part === 'tail' ? 0.45 + t * 0.4 : ss(0.30, 0.56, y) * 0.65) * (0.7 + 0.6 * noise(x * 30, y * 7, z * 30)) * (o.k ?? 1))),
};
// 疊白色區塊
export const withWhite = (coat, o, col = '#fbf7f0') => h => { const f = coat(h), w = C(col); return (x, y, z, n, part, t) => lerp3(f(x, y, z, n, part, t), w, whiteAmt(o, h, x, y, z, n, part, t)); };

// ---------- 身體 ----------
export function body(p = {}) {
  const fat = p.fat ?? 1, len = p.len ?? 1, leg = p.leg ?? 1, fl = p.fluff ?? 0, lr = (p.legR ?? 1) * 0.073;
  const ly = (leg - 1) * 0.2; // 腿長改變時整個身體上下移
  const hc = [0, 0.715 + ly + (p.headY ?? 0), 0.285 * len + (p.headZ ?? 0)], hr = (p.headR ?? [0.315, 0.262, 0.268]);
  const h = { c: hc, r: hr };
  const coat = p.coat(h), sk = (part, t) => (x, y, z, n) => fin(coat(x, y - ly * (part === 'head' || part === 'ear' ? 0 : 1), z, n, part, typeof t === 'function' ? t(x, y, z) : t), x, y, z, n, part);
  const cz = 0.10 * len, bz = -0.18 * len, g = [];
  const add = (q, part, bone, o = {}) => g.push({ ...q, col: o.col || sk(part, o.t), bone, k: o.k ?? 0.07, skin: 1, m: p.m, ...o });
  add(ell([0, 0.375 + ly, cz], [0.18 * fat, 0.185 * (0.6 + 0.4 * fat), 0.19]), 'body', B.chest, { sk: 0.08, k: 0 });
  add(ell([0, 0.36 + ly, bz], [0.198 * fat, 0.19 * (0.6 + 0.4 * fat), 0.205]), 'body', B.hips, { sk: 0.08, k: 0.14 });
  add(ell([0, 0.355 + ly - 0.02 * (fat - 1), (cz + bz) / 2], [0.185 * fat, 0.175 * (0.55 + 0.45 * fat), 0.22 * len]), 'body', B.hips, { nb: true, k: 0.12 });
  add(cap([0, 0.43 + ly, cz + 0.03], [0, hc[1] - 0.10, hc[2] - 0.05], 0.135, 0.13), 'body', B.chest, { k: 0.1, sk: 0.05 });
  // 腳
  for (const s of [1, -1]) {
    const fx = 0.112 * (0.45 + 0.55 * fat) * s, fz = cz + 0.055, bxx = 0.125 * (0.4 + 0.6 * fat) * s, bz2 = bz - 0.01;
    const fb = s > 0 ? B.fl : B.fr, bb = s > 0 ? B.bl : B.br;
    add(cap([fx, 0.30 + ly, fz - 0.01], [fx, 0.075, fz + 0.005], lr * 1.06, lr * 0.9), 'leg', fb, { k: 0.06, sk: 0.03 });
    add(ell([fx, 0.052, fz + 0.03], [lr * 1.12, 0.052, lr * 1.38]), 'paw', fb, { k: 0.03, sk: 0.03 });
    add(ell([bxx * 1.02, 0.27 + ly, bz2 + 0.01], [0.085, 0.125 * (0.7 + 0.3 * leg), 0.125]), 'leg', bb, { k: 0.06, sk: 0.03 });
    add(cap([bxx, 0.20 + ly * 0.6, bz2 - 0.03], [bxx, 0.07, bz2 - 0.01], lr * 1.0, lr * 0.9), 'leg', bb, { k: 0.05, sk: 0.03 });
    add(ell([bxx, 0.052, bz2 + 0.03], [lr * 1.14, 0.052, lr * 1.5]), 'paw', bb, { k: 0.03, sk: 0.03 });
    if (p.toes !== 0) for (const zz of [-0.4, 0.4]) { g.push({ ...cap([fx + zz * lr, 0.018, fz + 0.03 + lr * 1.45], [fx + zz * lr, 0.07, fz + 0.03 + lr * 1.28], 0.006), sub: 1, k: 0.012 }); }
  }
  // 尾巴
  const tr = (p.tail?.r ?? 0.05), tl = p.tail?.l ?? 1, tf = p.tail?.fluff ?? fl * 0.9, kind = p.tail?.kind || 'up';
  const base = [0, 0.43 + ly, bz - 0.165], path = { up: [[0, 0.07, -0.13], [0, 0.17, -0.07], [0, 0.17, 0.02], [0, 0.13, 0.07]], low: [[0, 0.01, -0.15], [0, -0.01, -0.15], [0, 0.07, -0.12], [0, 0.11, -0.05]], hook: [[0, 0.09, -0.12], [0, 0.17, -0.03], [0, 0.11, 0.07], [0, 0.0, 0.08]], bob: [[0, 0.04, -0.05], [0, 0.03, -0.03], [0, 0.01, -0.01], [0, 0.01, -0.01]] }[kind];
  const tn = [base]; for (const d of path) { const q = tn[tn.length - 1]; tn.push([q[0] + d[0] * tl, q[1] + d[1] * tl, q[2] + d[2] * tl]); }
  const tt = (x, y, z) => { let b = 1e9, v = 0; for (let i = 0; i < 4; i++) { const a = tn[i], c = tn[i + 1], ex = c[0] - a[0], ey = c[1] - a[1], ez = c[2] - a[2], u = clamp(((x - a[0]) * ex + (y - a[1]) * ey + (z - a[2]) * ez) / (ex * ex + ey * ey + ez * ez + 1e-9)), d = Math.hypot(x - a[0] - ex * u, y - a[1] - ey * u, z - a[2] - ez * u); if (d < b) { b = d; v = (i + u) / 4; } } return v; };
  const trad = i => tr * (1 + tf * [0.25, 1.3, 1.9, 1.6, 0.35][i]) * (kind === 'bob' ? 1.3 : 1);
  for (let i = 0; i < 4; i++) { let q = cap(tn[i], tn[i + 1], trad(i), trad(i + 1)); if (tf > 0.3) q = puff(q, 0.018 * tf, 16, 5); add(q, 'tail', B.t1 + i, { k: 0.045, sk: 0.03, t: tt }); }
  // 頭
  const hx = hr[0] / 0.315, hy = hr[1] / 0.262;
  add(ell(hc, hr), 'head', B.head, { k: 0.05, sk: 0.03 });
  const ck = (p.cheek ?? 1);
  for (const s of [1, -1]) {
    add(ell([s * 0.165 * hx, hc[1] - 0.085 * hy, hc[2] + 0.07], [0.135 * ck, 0.12 * ck, 0.14]), 'head', B.head, { k: 0.1, sk: 0.03 });
    add(ell([s * 0.045, hc[1] - 0.118, hc[2] + hr[2] - 0.022], [0.062, 0.048, 0.052]), 'head', B.head, { k: 0.05, sk: 0.03 });
  }
  add(ell([0, hc[1] - 0.155, hc[2] + hr[2] - 0.055], [0.06, 0.045, 0.06]), 'head', B.head, { k: 0.05, sk: 0.03 });
  // 耳朵
  const e = { h: 0.20, w: 0.112, lean: 19, out: 20, x: 0.172, fwd: 6, ...(p.ear || {}) }, earC = C(e.inner || '#eea79f');
  for (const s of [1, -1]) {
    const bn = s > 0 ? B.earL : B.earR, ex = s * e.x * hx, ey = hc[1] + 0.165 * hy, ez = hc[2] - 0.015, ro = [e.fwd, s * e.out, -s * e.lean];
    const tri = e.round ? [[-e.w, 0], [e.w, 0], [e.w * 0.86, e.h * 0.55], [e.w * 0.35, e.h * 0.9], [-e.w * 0.35, e.h * 0.9], [-e.w * 0.86, e.h * 0.55]] : [[-e.w, 0], [e.w, 0], [e.w * 0.62, e.h * 0.5], [0.012, e.h], [-0.012, e.h], [-e.w * 0.62, e.h * 0.5]];
    if (e.fold) { add(ell([ex * 0.98, ey + 0.045, ez + 0.05], [0.088, 0.042, 0.075], [28, s * 24, -s * 26]), 'ear', bn, { k: 0.04, sk: 0.02 }); continue; }
    add(poly(tri, [ex, ey, ez], 0.006, 0.03, ro), 'ear', bn, { k: 0.05, sk: 0.02 });
    const inn = tri.map(([a, b]) => [a * 0.60, b * 0.74 + 0.05]), cR = rotInv(...ro), dz = 0.040, off = [cR[2] * dz, cR[5] * dz, cR[8] * dz];
    g.push({ ...poly(inn, [ex + off[0], ey + off[1], ez + off[2]], 0.016, 0.008, ro), sub: 1, k: 0.014, col: earC });
    if (e.tuft) add(cap([ex + s * e.h * 0.36, ey + e.h * 0.98, ez], [ex + s * e.h * 0.44, ey + e.h * 1.38, ez - 0.01], 0.016, 0.004), 'ear', bn, { k: 0.02, sk: 0.02 });
  }
  // 長毛：胸前、臉頰、後腿的毛束，長短不一才像毛
  if (fl > 0) {
    const tuft = (c, d, l, r, bone, part) => { const m = [c[0] + d[0] * l * 0.55, c[1] + d[1] * l * 0.55, c[2] + d[2] * l * 0.55], e = [m[0] + d[0] * l * 0.25, m[1] + d[1] * l * 0.62, m[2] + d[2] * l * 0.2]; add(cap(c, m, r, r * 0.66), part, bone, { k: 0.05, sk: 0.03 }); add(cap(m, e, r * 0.66, 0.01), part, bone, { k: 0.02, sk: 0.03 }); };
    const jit = i => (noise(i * 7.3, 2.1, 4.7) - 0.5) * 2;
    for (let i = -2; i <= 2; i++) { const a = i * 0.62, q = Math.cos(a); tuft([Math.sin(a) * 0.15, 0.47 + ly - 0.05 * q, cz + 0.045 + q * 0.125], [Math.sin(a) * 0.55, -0.8, q * 0.42], (0.17 + 0.03 * jit(i)) * fl, 0.082 * (0.5 + 0.5 * fl), B.chest, 'body'); }
    for (let i = -1; i <= 1; i++) tuft([i * 0.075, 0.35 + ly, cz + 0.145], [i * 0.25, -0.9, 0.35], (0.12 + 0.02 * jit(i + 9)) * fl, 0.07 * (0.5 + 0.5 * fl), B.chest, 'body');
    for (const s of [1, -1]) { tuft([s * 0.235 * hx, hc[1] - 0.05, hc[2] + 0.0], [s * 0.85, -0.45, -0.2], 0.13 * fl, 0.085, B.head, 'head'); tuft([s * 0.215 * hx, hc[1] - 0.125, hc[2] + 0.03], [s * 0.7, -0.7, -0.05], 0.13 * fl, 0.08, B.head, 'head'); tuft([s * 0.13 * hx, hc[1] - 0.17, hc[2] + 0.06], [s * 0.35, -0.9, 0.05], 0.09 * fl, 0.07, B.head, 'head'); tuft([s * 0.16 * fat, 0.26 + ly, bz - 0.08], [s * 0.4, -0.75, -0.5], 0.12 * fl, 0.075, s > 0 ? B.bl : B.br, 'leg'); }
  }
  const nose = P(ell([0, hc[1] - 0.075, hc[2] + hr[2] + 0.012], [0.026, 0.017, 0.018]), p.nose || '#e88c8c', B.head, { m: [0.5, 0] });
  const H = { c: hc, r: hr, x: hx, y: hy }, pivots = [[0, 0, 0], [0, 0.34 + ly, bz], [0, 0.39 + ly, cz - 0.05], [0, hc[1] - 0.15, hc[2] - 0.07], [e.x * hx, hc[1] + 0.17 * hy, hc[2]], [-e.x * hx, hc[1] + 0.17 * hy, hc[2]], [0.112 * (0.45 + 0.55 * fat), 0.33 + ly, cz + 0.045], [-0.112 * (0.45 + 0.55 * fat), 0.33 + ly, cz + 0.045], [0.125 * (0.4 + 0.6 * fat), 0.30 + ly, bz - 0.01], [-0.125 * (0.4 + 0.6 * fat), 0.30 + ly, bz - 0.01], tn[0], tn[1], tn[2], tn[3], [0, 0.48 + ly, cz + 0.2]];
  return { skin: g, nose: [nose], H, pivots, ly, cz, bz, fat, len, fluff: fl };
}
