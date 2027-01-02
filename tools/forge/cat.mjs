// 貓的身體、毛色與服裝零件。座標：面向 +Z、上 +Y、+X 是貓的左手邊。站姿是基準姿勢。
import { rotInv, ell, sph, cap, box, cyl, cone, tor, disc, poly, tube, shell, cut, both, puff, noise, fbm, cell, hex, lerp3, mix, ss, clamp, smin, smax } from './sdf.mjs';
export const BONE = { root: 0, hips: 1, chest: 2, head: 3, earL: 4, earR: 5, fl: 6, fr: 7, bl: 8, br: 9, t1: 10, t2: 11, t3: 12, t4: 13, acc: 14 };
const B = BONE, C = hex;
const shade = (c, k) => c.map(v => clamp(v * k));
export const P = (p, col, bone, o = {}) => ({ ...p, col: typeof col === 'string' ? C(col) : col, bone, ...o });

// ---------- 毛色 ----------
// 每個花色都是 (x,y,z,n,part,t) → 顏色；x 左右、y 高低、z 前後，t 是尾巴 0~1
const grain = (x, y, z) => (noise(x * 34, y * 20, z * 34) - 0.5) * 0.05 + (fbm(x * 9, y * 9, z * 9) - 0.5) * 0.07;
const fin = (c, x, y, z, n, part) => { const k = 1 + grain(x, y, z) + (n[1] > 0 ? n[1] * 0.02 : n[1] * 0.05); return [clamp(c[0] * k), clamp(c[1] * k), clamp(c[2] * k)]; };
// 淺色的地方：肚子、腿內側、下巴
const pale = (h, x, y, z, n, part) => part === 'body' ? ss(0.33, 0.23, y) : part === 'leg' || part === 'paw' ? ss(0.15, -0.55, n[0] * Math.sign(x)) * 0.9 : part === 'head' ? ss(0.0, -0.13, y - h.c[1]) * ss(-0.06, 0.08, z - h.c[2]) * 0.9 : 0;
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
  tabby: (base, stripe, o = {}) => h => (x, y, z, n, part, t) => lerp3(lerp3(C(base), C(o.belly || base), pale(h, x, y, z, n, part)), C(stripe), stripeAmt(h, x, y, z, n, part, t, o)),
  spotted: (base, spot, o = {}) => h => (x, y, z, n, part, t) => {
    const b = lerp3(C(base), C(o.belly || base), pale(h, x, y, z, n, part)), k = o.k ?? 15; let s = 0;
    if (part === 'head') { const u = y - h.c[1], ax = Math.abs(x); if (o.band && z > h.c[2] - 0.1 && u > 0.04) { const q = Math.abs(ax - 0.052 - (u - 0.05) * 0.10); if (q < 0.024) return lerp3(C(o.band), b, ss(0.014, 0.024, q)); s = ss(0.16, 0.13, ax) * ss(0.05, 0.08, u) * 0.85 * (ax > 0.07 || ax < 0.03 ? 1 : 0.4); } if (ax > 0.17) s = Math.max(s, ss(0.3, 0.55, Math.sin(u * 60 + 1)) * ss(0.17, 0.2, ax) * ss(0.1, 0.02, u)); if (z < h.c[2] - 0.05) { const c = cell(x * k, y * k, z * k); s = Math.max(s, ss(0.40, 0.30, c[0])); } return lerp3(b, C(spot), s); }
    if (part === 'tail') return lerp3(b, C(spot), ss(0.1, 0.4, Math.sin(t * 24)));
    if (part === 'ear') return lerp3(b, C(spot), 0.7);
    const c = cell(x * k, y * k, z * k * 0.72); s = ss(0.42, 0.32, c[0]) * ss(0.16, 0.24, y); return lerp3(b, C(spot), s);
  },
  clouded: (base, edge, o = {}) => h => (x, y, z, n, part, t) => {
    const b = lerp3(C(base), C(o.belly || base), pale(h, x, y, z, n, part));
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
  // 大理石虎斑（美國短毛）：側腹一個靶心、肩上一圈漩渦、背上三條線
  classic: (base, stripe, o = {}) => h => (x, y, z, n, part, t) => {
    const ax = Math.abs(x), wb = (fbm(x * 6 + 2, y * 6, z * 6) - 0.5) * 0.07, b = lerp3(C(base), C(o.belly || base), pale(h, x, y, z, n, part)), ring = (q, r, w) => ss(w + 0.007, w - 0.007, Math.abs(q - r)); let s = 0;
    if (part === 'tail') s = ss(-0.1, 0.15, Math.sin(t * 19 + 0.8)) * ss(0.02, 0.1, t) + ss(0.86, 0.9, t); else if (part === 'leg' || part === 'paw') s = y > 0.1 ? ss(0.1, 0.35, Math.sin(y * 62 + 0.5)) : 0; else if (part === 'ear') s = 0.55;
    else if (part === 'head') { const u = y - h.c[1]; if (u > 0.05 && z > h.c[2] - 0.02) s = ss(0.25, 0.5, Math.cos(x * 46)) * ss(0.05, 0.10, u) * ss(0.22, 0.16, ax); if (z <= h.c[2] + 0.04) s = Math.max(s, ring(ax, 0.10, 0.028) * ss(0.0, 0.08, u), ss(0.022, 0.012, ax) * ss(0.02, 0.1, u)); if (ax > 0.16) { const q = Math.hypot((u + 0.06) * 1.2, (z - h.c[2] - 0.02)) + wb; s = Math.max(s, ring(q, 0.10, 0.021) * ss(0.16, 0.2, ax), ring(q, 0.17, 0.015) * ss(0.16, 0.2, ax) * 0.9); } }
    else { const q1 = Math.hypot(z + 0.15, (y - 0.375) * 1.2) + wb, q2 = Math.hypot(z - 0.13, (y - 0.40) * 1.15) + wb, fl = ss(0.055, 0.10, ax); s = Math.max(ss(0.055, 0.042, q1), ring(q1, 0.115, 0.022), ring(q2, 0.085, 0.022)) * fl; s = Math.max(s, ss(0.45, 0.5, y) * Math.max(ss(0.022, 0.012, ax), ring(ax, 0.062, 0.014))); }
    return lerp3(b, C(stripe), clamp(s) * 0.96);
  },
  // 單根毛就有深淺（阿比西尼亞、新加坡）：身上沒條紋，只有背脊、耳尖、尾尖深
  ticked: (base, tip, o = {}) => h => (x, y, z, n, part, t) => {
    const ax = Math.abs(x), u = y - h.c[1], g = noise(x * 70, y * 70, z * 70), fleck = ss(0.60, 0.78, g) * 0.34 * (o.fleck ?? 1); let b = lerp3(C(base), C(o.belly || base), pale(h, x, y, z, n, part)), s = fleck;
    if (part === 'tail') s = Math.max(fleck, ss(0.62, 0.86, t), 0.35 * ss(0.5, 0.1, Math.abs(x) * 20)); else if (part === 'ear') s = Math.max(0.25, ss(0.20, 0.30, u) * 0.95); else if (part === 'body') s = Math.max(fleck * ss(0.25, 0.36, y), ss(0.05, 0.012, ax) * ss(0.46, 0.53, y) * 0.75); else if (part === 'leg' || part === 'paw') s = fleck * 0.5; else if (part === 'head') { s = fleck * ss(-0.02, 0.06, u); if (z > h.c[2] && u > 0.055) s = Math.max(s, ss(0.3, 0.55, Math.cos(x * 52)) * ss(0.055, 0.09, u) * ss(0.15, 0.10, ax) * 0.7); }
    return lerp3(b, C(tip), clamp(s));
  },
  // 玫瑰斑（孟加拉）：深色圈、圈裡比底色再暖一點
  rosette: (base, dark, o = {}) => h => (x, y, z, n, part, t) => {
    const ax = Math.abs(x), u = y - h.c[1]; let b = lerp3(C(base), C(o.belly || base), pale(h, x, y, z, n, part)), s = 0;
    if (part === 'tail') s = Math.max(ss(0.05, 0.3, Math.sin(t * 25)) * ss(0.05, 0.12, t), ss(0.84, 0.9, t)); else if (part === 'ear') s = n[2] < -0.1 && u > 0.2 && u < 0.3 ? 0 : 0.85; else if (part === 'leg' || part === 'paw') { const c = cell(x * 17, y * 14, z * 17); s = ss(0.42, 0.33, c[0]) * ss(0.07, 0.12, y); }
    else if (part === 'head') { if (z > h.c[2] - 0.04 && u > 0.05) s = ss(0.2, 0.5, Math.cos(x * 54)) * ss(0.05, 0.09, u) * ss(0.20, 0.14, ax); else if (z <= h.c[2] - 0.04) { const c = cell(x * 14, y * 14, z * 14); s = ss(0.42, 0.34, c[0]); } if (ax > 0.16) s = Math.max(s, ss(0.35, 0.6, Math.sin(u * 46 + ax * 20 + 1)) * ss(0.16, 0.2, ax) * ss(0.06, 0.0, u)); }
    else { const k = 8.6, c = cell(x * k + 2, y * k * 1.05, z * k * 0.72), br = noise(x * 21, y * 21, z * 21); if (c[0] < 0.20) b = lerp3(b, C(o.inner || dark), ss(0.20, 0.12, c[0]) * 0.75 * ss(0.22, 0.28, y)); s = ss(0.16, 0.22, c[0]) * ss(0.43, 0.36, c[0]) * ss(0.22, 0.36, br) * ss(0.20, 0.26, y); if (y > 0.5) s = Math.max(s, ss(0.03, 0.018, ax)); }
    return lerp3(b, C(dark), clamp(s));
  },
  // 老虎紋（玩具虎）：從背上往下、從肚子往上，粗細會分岔
  tiger: (base, stripe, o = {}) => h => (x, y, z, n, part, t) => {
    const ax = Math.abs(x), u = y - h.c[1], wb = (fbm(x * 5 + 9, y * 5, z * 5) - 0.5) * 3.4, fr = part === 'body' ? ss(0.45, 0.8, n[2]) * ss(0.12, 0.2, z) : 0; let b = lerp3(C(base), C(o.belly || base), Math.max(fr, pale(h, x, y, z, n, part))), s = 0;
    if (part === 'tail') s = Math.max(ss(0.0, 0.25, Math.sin(t * 27)) * ss(0.04, 0.1, t), ss(0.88, 0.92, t)); else if (part === 'ear') s = n[2] < -0.1 && u > 0.2 && u < 0.3 ? 0 : 0.8; else if (part === 'leg' || part === 'paw') s = y > 0.09 ? ss(0.3, 0.5, Math.sin(y * 66 + ax * 12 + wb * 0.3)) : 0;
    else if (part === 'head') { if (z > h.c[2] && u > 0.045) { const a = Math.atan2(x, u + 0.16), q = Math.hypot(x, u + 0.16); s = Math.max(ss(0.018, 0.010, ax) * ss(0.07, 0.10, u), ss(0.35, 0.6, Math.sin(q * 88 + 1.5)) * ss(0.04, 0.12, ax) * ss(0.05, 0.09, u)); } if (z <= h.c[2] + 0.02) s = Math.max(s, ss(0.3, 0.5, Math.cos(x * 50)) * ss(0.02, 0.1, u)); if (ax > 0.17) s = Math.max(s, ss(0.25, 0.5, Math.sin(u * 50 + ax * 12 + 0.8)) * ss(0.17, 0.2, ax) * ss(0.10, 0.04, u)); }
    else { const v = z * 37 + wb, th = mix(0.05, 0.75, ss(0.0, 0.5, Math.abs(ss(0.24, 0.52, y) - 0.5) < 0.16 ? 0.35 : 0)); s = ss(th - 0.14, th + 0.14, Math.sin(v + y * 7)) * ss(0.20, 0.27, y); s = Math.max(s, ss(0.022, 0.012, ax) * ss(0.48, 0.52, y)) * (1 - fr); }
    return lerp3(b, C(stripe), clamp(s));
  },
  // 梵紋：全白，只有頭頂兩塊和整條尾巴有顏色
  van: (base, patch, o = {}) => h => (x, y, z, n, part, t) => {
    const ax = Math.abs(x), u = y - h.c[1], wb = (fbm(x * 8 + 1, y * 8, z * 8) - 0.5) * 0.08; let s = 0; if (part === 'tail') s = ss(0.02, 0.06, t) * (0.82 + 0.18 * ss(-0.1, 0.3, Math.sin(t * 24))); else if (part === 'ear') s = ss(0.14, 0.17, u); else if (part === 'head') s = ss(0.055, 0.075, u + wb * 0.5) * ss(0.018, 0.03, ax + wb * 0.3); else if (part === 'body') { const q = Math.hypot((x - 0.04) * 1.0, (z + 0.20) * 0.9); s = ss(0.055, 0.045, q + wb * 0.3) * ss(0.45, 0.48, y); }
    return lerp3(C(base), C(patch), s);
  },
  // 狼貓：黑毛裡夾白毛，眼睛、鼻子、耳朵一圈幾乎沒毛，像戴面具
  roan: (dark, light, o = {}) => h => (x, y, z, n, part, t) => {
    const u = y - h.c[1], ax = Math.abs(x), g = noise(x * 34, y * 10, z * 34) * 0.65 + noise(x * 62, y * 18, z * 62) * 0.35; let c = lerp3(C(dark), C(light), ss(0.42, 0.80, g) * 0.62); if (part === 'ear') c = C(o.skin); else if (part === 'paw') c = lerp3(c, C(o.skin), 0.7); else if (part === 'tail') c = lerp3(C(dark), C(light), ss(0.55, 0.75, g) * 0.4);
    else if (part === 'head' && z > h.c[2] + 0.02) { const q = Math.hypot((ax - 0.13) / 0.125, (u + 0.035) / 0.115), m = Math.hypot(x / 0.085, (u + 0.115) / 0.07); c = lerp3(c, C(o.skin), Math.max(ss(1.12, 0.95, q), ss(1.15, 0.95, m))); } return c;
  },
  // 兔猻：灰黃底、毛尖發白，額頭小黑點，眼角往下兩道黑線，尾巴有環
  manul: (base, dark, o = {}) => h => (x, y, z, n, part, t) => {
    const u = y - h.c[1], ax = Math.abs(x), g = noise(x * 38, y * 16, z * 38); let b = lerp3(C(base), C(o.frost || '#ffffff'), ss(0.45, 0.8, g) * 0.5), s = 0; b = lerp3(b, C(o.belly || base), part === 'head' ? 0 : pale(h, x, y, z, n, part));
    if (part === 'tail') s = Math.max(ss(0.35, 0.55, Math.sin(t * 27)) * ss(0.15, 0.25, t), ss(0.86, 0.9, t)); else if (part === 'leg' || part === 'paw') s = y > 0.12 ? ss(0.75, 0.9, Math.sin(y * 52)) * 0.7 : 0; else if (part === 'ear') s = 0.15; else if (part === 'body') s = ss(0.72, 0.9, Math.sin(z * 34 + y * 5)) * ss(0.38, 0.5, y) * ss(0.02, -0.05, z) * 0.75;
    else { if (z > h.c[2] && u > 0.055) { const c = cell(x * 21, u * 21, 3.3); s = ss(0.30, 0.20, c[0]) * ss(0.20, 0.15, ax); } if (ax > 0.17) { const v = u + 0.055 + (ax - 0.17) * 0.5; s = Math.max(s, ss(0.013, 0.007, Math.abs(v)) * ss(0.17, 0.19, ax), ss(0.012, 0.006, Math.abs(v + 0.05)) * ss(0.18, 0.2, ax)); } if (z > h.c[2] + 0.05 && u < -0.07) b = lerp3(b, C('#ffffff'), ss(-0.07, -0.10, u) * ss(0.16, 0.12, ax)); } return lerp3(b, C(dark), clamp(s) * 0.92);
  },
  // 無毛：皮膚，皺褶的溝比較深
  skin: (base, fold, o = {}) => h => (x, y, z, n, part, t) => {
    const u = y - h.c[1]; let s = (fbm(x * 7, y * 7, z * 7) - 0.45) * 0.5; if (part === 'tail') s += t * 0.3; if (part === 'head' && u > 0.06 && z > h.c[2] - 0.1) s = Math.max(s, ss(0.55, 0.95, Math.sin(u * 74 + Math.cos(x * 14) * 2.0)) * ss(0.19, 0.12, Math.abs(x)) * ss(0.06, 0.09, u)); if (part === 'body') s = Math.max(s, ss(0.6, 0.95, Math.sin((y * 1.0 + z * 0.35) * 76 + Math.sin(x * 16))) * 0.6 * ss(0.36, 0.46, y) * ss(-0.02, 0.1, z)); if (part === 'leg') s = Math.max(s, ss(0.7, 0.95, Math.sin(y * 88)) * 0.5); return lerp3(C(base), C(fold), clamp(s));
  },
};
// 手腳戴白手套、尾尖、耳背白點這種小塊
export const gloves = (coat, col, hf = 0.13, hb = hf) => h => { const f = coat(h), w = C(col); return (x, y, z, n, part, t) => part === 'paw' || part === 'leg' ? lerp3(f(x, y, z, n, part, t), w, ss((z > -0.05 ? hf : hb) + 0.008, (z > -0.05 ? hf : hb) - 0.008, y + (fbm(x * 12, y * 12, z * 12) - 0.5) * 0.03)) : f(x, y, z, n, part, t); };
export const ocelli = (coat, dark, light = '#fbf6ea') => h => { const f = coat(h), d = C(dark), w = C(light); return (x, y, z, n, part, t) => { if (part !== 'ear' || n[2] > -0.05) return f(x, y, z, n, part, t); const u = y - h.c[1] - 0.165 * h.r[1] / 0.262; return lerp3(d, w, ss(0.042, 0.032, Math.abs(u - 0.085))); }; }; // 石虎、雲豹、老虎耳朵背面的白斑
// 疊白色區塊
export const withWhite = (coat, o, col = '#fbf7f0') => h => { const f = coat(h), w = C(col); return (x, y, z, n, part, t) => lerp3(f(x, y, z, n, part, t), w, whiteAmt(o, h, x, y, z, n, part, t)); };

// ---------- 身體 ----------
// 一撮毛：根粗尾尖，往 d 長出去，再被重力往下拉
export const lock = (c, d, l, r, g = 0.3) => { const a = [c[0] + d[0] * l * 0.5, c[1] + d[1] * l * 0.5, c[2] + d[2] * l * 0.5], e = [a[0] + d[0] * l * 0.5 * (1 - g * 0.5), a[1] + d[1] * l * 0.5 * (1 - g * 0.5) - l * 0.5 * g, a[2] + d[2] * l * 0.5 * (1 - g * 0.5)], A = cap(c, a, r, r * 0.74), E = cap(a, e, r * 0.74, 0.005); return { f: (x, y, z) => smin(A.f(x, y, z), E.f(x, y, z), 0.02), b: [a[0], a[1], a[2], l * 0.55 + r] }; };
const nrm = v => { const l = Math.hypot(...v) || 1; return v.map(q => q / l); }, sub = (a, b) => [a[0] - b[0], a[1] - b[1], a[2] - b[2]];
// 捲毛：表面鼓起一球一球（綿羊），或一圈一圈（拉邦）
const curly = (p, a, f, sd = 0) => ({ f: (x, y, z) => { const d = p.f(x, y, z); if (d > a * 3 + 0.03) return d - a; const c = cell(x * f + sd, y * f, z * f); return d - a * (1 - clamp(c[0] / 0.62) ** 2); }, b: [p.b[0], p.b[1], p.b[2], p.b[3] + a] });
// 皺褶：頸子、肩膀、腳踝一圈一圈的溝
const wrinkly = (p, a, f) => ({ f: (x, y, z) => { const d = p.f(x, y, z); if (d > 0.05) return d; return d + a * ss(0.45, 0.95, Math.sin((y + z * 0.35) * f + Math.sin(x * 16))); }, b: p.b });
export function body(p = {}) {
  const fat = p.fat ?? 1, len = p.len ?? 1, leg = p.leg ?? 1, fl = p.fluff ?? 0, lr = (p.legR ?? 1) * 0.073, cw = p.chest ?? 1, hw = p.hip ?? 1, ww = p.waist ?? 1, mt = p.mitt ?? 1;
  const ly = (leg - 1) * 0.2; // 腿長改變時整個身體上下移
  const hc = [0, 0.715 + ly + (p.headY ?? 0), 0.285 * len + (p.headZ ?? 0)], hr = (p.headR ?? [0.315, 0.262, 0.268]), hx = hr[0] / 0.315, hy = hr[1] / 0.262;
  const flat = p.flat ?? 0, wd = p.wedge ?? 0, mz = { w: 1, h: 1, l: 0, y: 0, ...(p.muz || {}) }; // 扁臉、尖臉、嘴巴大小
  const h = { c: hc, r: hr };
  const coat = p.coat(h), cu = p.curl, wk = p.wrinkle, sk = (part, t) => (x, y, z, n) => { let c = fin(coat(x, y - ly * (part === 'head' || part === 'ear' ? 0 : 1), z, n, part, typeof t === 'function' ? t(x, y, z) : t), x, y, z, n, part); if (cu && part !== 'paw' && part !== 'ear') { const q = cell(x * cu.f, y * cu.f, z * cu.f), k = mix(1.03, 0.86, clamp(q[0] / 0.62) ** 3); c = c.map(v => clamp(v * k)); } if (p.wave && part !== 'paw' && part !== 'ear') { const q = Math.sin((y * 1.0 + z * 0.55) * p.wave + Math.sin(x * 17 + z * 9) * 1.3), k = 1 + 0.05 * q - 0.10 * ss(-0.55, -0.95, q); c = c.map(v => clamp(v * k + (p.waveLight || 0) * ss(0.2, 0.9, q))); } return c; };
  const cz = 0.10 * len, bz = -0.18 * len, g = []; const e0 = p.ear || {};
  const fur = (q, part, big) => cu && part !== 'paw' && part !== 'ear' ? curly(q, cu.a * (big ?? 1), cu.f) : wk && (part === 'body' || part === 'leg') ? wrinkly(q, 0.007, 76) : q;
  const add = (q, part, bone, o = {}) => g.push({ ...fur(q, part, o.cu), col: o.col || sk(part, o.t), part, bare: p.bare || part === 'ear' && e0.bare, bone, k: o.k ?? 0.07, skin: 1, m: p.m, ...o });
  const CR = [0.18 * fat * cw, 0.185 * (0.6 + 0.4 * fat * cw), 0.19 * (0.7 + 0.3 * cw)], HR = [0.198 * fat * hw, 0.19 * (0.6 + 0.4 * fat * hw), 0.205 * (0.6 + 0.4 * hw)], WR = [0.185 * fat * ww, 0.175 * (0.55 + 0.45 * fat * ww), 0.22 * len];
  add(ell([0, 0.375 + ly, cz], CR), 'body', B.chest, { sk: 0.08, k: 0 });
  add(ell([0, 0.36 + ly, bz], HR), 'body', B.hips, { sk: 0.08, k: 0.14 });
  add(ell([0, 0.355 + ly - 0.02 * (fat - 1) + (p.tuck ?? 0), (cz + bz) / 2], WR), 'body', B.hips, { nb: true, k: 0.12 });
  if (p.belly) add(ell([0, 0.30 + ly, (cz + bz) / 2 + 0.01], [0.20 * fat * p.belly, 0.15 * (0.5 + 0.5 * fat) * p.belly, 0.20 * len]), 'body', B.hips, { k: 0.10, sk: 0.08 }); // 肚腩
  add(cap([0, 0.43 + ly, cz + 0.03], [0, hc[1] - 0.10 * hy, hc[2] - 0.05], 0.135 * (p.neckR ?? 1), 0.13 * (p.neckR ?? 1) * Math.min(1, hx)), 'body', B.chest, { k: 0.1, sk: 0.05 });
  // 腳
  const FX = 0.112 * (0.45 + 0.55 * fat * cw), BX = 0.125 * (0.4 + 0.6 * fat * hw), PX = Math.max(FX, lr * 1.12 * mt + 0.024 + (p.thumb ? 0.045 : 0)) - FX; // PX：手掌大的貓，兩掌要分開，不然會黏在一起
  for (const s of [1, -1]) {
    const sx = FX * s, fx = (FX + PX) * s, fz = cz + 0.055, bxx = BX * s, bz2 = bz - 0.01, pr = lr * (0.5 + 0.5 * Math.max(1, mt));
    const fb = s > 0 ? B.fl : B.fr, bb = s > 0 ? B.bl : B.br;
    add(cap([sx, 0.30 + ly, fz - 0.01], [fx, 0.075, fz + 0.005], lr * 1.06, lr * 0.9 * (0.6 + 0.4 * mt)), 'leg', fb, { k: 0.06, sk: 0.03, cu: 0.5 });
    add(ell([fx, 0.052 * (0.5 + 0.5 * mt), fz + 0.03], [lr * 1.12 * mt, 0.052 * (0.4 + 0.6 * mt), lr * 1.38 * (0.35 + 0.65 * mt)]), 'paw', fb, { k: 0.03, sk: 0.03 });
    add(ell([bxx * 1.02, 0.27 + ly, bz2 + 0.01], [0.085 * (0.6 + 0.4 * hw), 0.125 * (0.7 + 0.3 * leg), 0.125 * (0.6 + 0.4 * hw)]), 'leg', bb, { k: 0.06, sk: 0.03 });
    add(cap([bxx, 0.20 + ly * 0.6, bz2 - 0.03], [bxx, 0.07, bz2 - 0.01], lr * 1.0, lr * 0.9), 'leg', bb, { k: 0.05, sk: 0.03, cu: 0.5 });
    add(ell([bxx, 0.052, bz2 + 0.03], [lr * 1.14, 0.052, lr * 1.5]), 'paw', bb, { k: 0.03, sk: 0.03 });
    if (p.thumb) add(ell([fx - s * lr * 1.10 * mt, 0.045, fz + 0.050], [lr * 0.60, 0.042, lr * 0.78], [0, s * 24, 0]), 'paw', fb, { k: 0.02, sk: 0.03 }); // 多一根拇指
    const toe = (x, z, w, hh, bn) => g.push({ ...cap([x, 0.018, z], [x, hh, z - 0.012], 0.006), sub: 1, k: 0.012, bone: bn });
    if (p.toes !== 0) for (const q of [-0.4, 0.4]) toe(fx + q * lr * mt, fz + 0.03 + lr * 1.45 * (0.35 + 0.65 * mt), 0, 0.07 * (0.5 + 0.5 * mt), fb);
    // 肉球：手舉起來才看得到
    const bean = (x, z, R, bn, kz = 1) => { const c = C(p.beans), o = { col: c, bone: bn, k: 0.006, sk: 0.03, m: [0.25, 0] }; g.push({ ...ell([x, 0.008, z - 0.026 * R], [0.038 * R, 0.016, 0.029 * R]), ...o }); for (const [a, b] of [[-0.043, 0.014], [-0.016, 0.032], [0.016, 0.032], [0.043, 0.014]]) g.push({ ...ell([x + a * R, 0.012, z + b * R * kz], [0.0150 * R, 0.013, 0.017 * R]), ...o }); };
    if (p.beans) { bean(fx, fz + 0.03, lr / 0.073 * (0.25 + 0.75 * mt), fb); if (p.beans2) bean(bxx, bz2 + 0.03, lr / 0.073, bb); }
  }
  // 尾巴
  const T = { r: 0.05, l: 1, fluff: fl * 0.9, kind: 'up', ...(p.tail || {}) }, tr = T.r, tl = T.l, tf = T.fluff, kind = T.kind, stub = kind === 'bob' || kind === 'pom' || kind === 'none';
  const base = [0, 0.43 + ly, bz - 0.165 * (0.6 + 0.4 * hw)], path = { up: [[0, 0.07, -0.13], [0, 0.17, -0.07], [0, 0.17, 0.02], [0, 0.13, 0.07]], low: [[0, 0.01, -0.15], [0, -0.01, -0.15], [0, 0.07, -0.12], [0, 0.11, -0.05]], hook: [[0, 0.09, -0.12], [0, 0.17, -0.03], [0, 0.11, 0.07], [0, 0.0, 0.08]], whip: [[0, 0.06, -0.14], [0, 0.18, -0.08], [0, 0.19, 0.01], [0, 0.13, 0.10]], bob: [[0, 0.04, -0.05], [0, 0.03, -0.03], [0, 0.01, -0.01], [0, 0.01, -0.01]], pom: [[0, 0.035, -0.04], [0, 0.03, -0.03], [0, 0.012, -0.012], [0, 0.01, -0.01]], none: [[0, 0.01, -0.012], [0, 0.005, -0.006], [0, 0.004, -0.004], [0, 0.003, -0.003]] }[kind];
  const tn = [base]; for (const d of path) { const q = tn[tn.length - 1]; tn.push([q[0] + d[0] * tl, q[1] + d[1] * tl, q[2] + d[2] * tl]); }
  const tt = (x, y, z) => { let b = 1e9, v = 0; for (let i = 0; i < 4; i++) { const a = tn[i], c = tn[i + 1], ex = c[0] - a[0], ey = c[1] - a[1], ez = c[2] - a[2], u = clamp(((x - a[0]) * ex + (y - a[1]) * ey + (z - a[2]) * ez) / (ex * ex + ey * ey + ez * ez + 1e-9)), d = Math.hypot(x - a[0] - ex * u, y - a[1] - ey * u, z - a[2] - ez * u); if (d < b) { b = d; v = (i + u) / 4; } } return v; };
  const trad = i => kind === 'whip' ? tr * [1, 0.86, 0.72, 0.58, 0.40][i] : tr * (1 + tf * [0.25, 1.15, 1.7, 1.5, 0.35][i]) * (kind === 'bob' ? 1.3 : 1);
  for (let i = 0; i < 4; i++) add(cap(tn[i], tn[i + 1], trad(i), trad(i + 1)), 'tail', B.t1 + i, { k: 0.045, sk: 0.03, t: tt });
  if (kind === 'pom') { const e = tn[3], R = (T.pom ?? 1) * 0.078; add(sph(e, R), 'tail', B.t1 + 2, { k: 0.02, t: tt }); for (let i = 0; i < 22; i++) { const a = i * 2.399, u = 1 - (i + 0.5) / 11, q = Math.sqrt(1 - u * u), d = [Math.cos(a) * q, u, Math.sin(a) * q], k = (T.pom ?? 1); if (d[2] > 0.75) continue; add(ell([e[0] + d[0] * R * 0.86, e[1] + d[1] * R * 0.86, e[2] + d[2] * R * 0.86], [0.030 * k, 0.030 * k, 0.030 * k]), 'tail', B.t1 + 2, { k: 0.016, t: tt }); } } // 兔子球
  if (tf > 0.3 && !stub) for (const [j, u] of [[0, 0.30], [1, 0.52], [2, 0.74], [3, 0.92]]) { // 尾巴的長毛一層一層往尾尖披
    const i = Math.min(3, u * 4 | 0), f = u * 4 - i, c = [0, 1, 2].map(q => mix(tn[i][q], tn[i + 1][q], f)), d = nrm(sub(tn[i + 1], tn[i])), up = nrm([0, d[2], -d[1]]), R = mix(trad(i), trad(i + 1), f) * (j === 3 ? 0.5 : 0.74), n = j === 3 ? 3 : 5; if (j === 3) add(lock(tn[4], d, 0.13 + 0.05 * tf, 0.040, 0.05), 'tail', B.t4, { k: 0.04, sk: 0.03, t: tt });
    for (let q = 0; q < n; q++) { const a = (q + (j & 1) * 0.5) / n * Math.PI * 2, e = [Math.cos(a), up[1] * Math.sin(a), up[2] * Math.sin(a)], sp = j === 3 ? 0.06 : 0.32, dd = nrm([e[0] * sp + d[0], e[1] * sp + d[1], e[2] * sp + d[2]]); add(lock([c[0] + e[0] * R, c[1] + e[1] * R, c[2] + e[2] * R], dd, (0.11 + 0.07 * tf) * (1 + 0.3 * (noise(q * 5.1, j * 3.3, 1) - 0.5)), 0.050 * (0.55 + 0.45 * tf), 0.10), 'tail', B.t1 + i, { k: 0.030, sk: 0.03, t: tt }); }
  }
  // 頭
  const ck = p.cheek ?? 1, noseY = -0.075 * hy + 0.042 * flat + mz.y * 0.8, noseZ = hr[2] + 0.012 - 0.042 * flat + mz.l, mzY = -0.118 * hy + 0.012 * flat + mz.y;
  let skull = ell(hc, hr); if (flat) { const z0 = hc[2] + hr[2] * (1 - 0.15 * flat), f0 = skull.f; skull = { f: (x, y, z) => smax(f0(x, y, z), z - z0 - 0.10 * Math.max(0, y - hc[1] - 0.02), 0.10), b: skull.b }; } // 扁臉：正面削平
  add(skull, 'head', B.head, { k: 0.05, sk: 0.03 });
  if (wd) { add(cap([0, hc[1] - 0.03 * hy, hc[2] + 0.08], [0, hc[1] + mzY + 0.012, hc[2] + hr[2] - 0.02 + mz.l], 0.155 * hx, 0.066), 'head', B.head, { k: 0.06 * wd + 0.02, sk: 0.03 }); add(ell([0, hc[1] - 0.085 * hy, hc[2] + 0.04], [0.20 * hx, 0.13 * hy, 0.17]), 'head', B.head, { k: 0.06, sk: 0.03 }); } // 尖臉：從耳根一路收到嘴
  for (const s of [1, -1]) {
    if (ck > 0.3) add(ell([s * 0.165 * hx * (0.9 + 0.1 * ck), hc[1] - 0.085 * hy, hc[2] + 0.07 - 0.02 * flat], [0.135 * ck, 0.12 * ck, 0.14 * (0.6 + 0.4 * ck)]), 'head', B.head, { k: 0.1, sk: 0.03 });
    add(ell([s * 0.045 * mz.w, hc[1] + mzY, hc[2] + hr[2] - 0.022 - 0.030 * flat + mz.l], [0.062 * mz.w, 0.048 * mz.h, 0.052 + Math.max(0, mz.l) * 0.5]), 'head', B.head, { k: 0.05, sk: 0.03, cu: 0 });
  }
  add(ell([0, hc[1] + mzY - 0.037, hc[2] + hr[2] - 0.055 - 0.022 * flat + mz.l * 0.8], [0.06 * mz.w, 0.045, 0.06]), 'head', B.head, { k: 0.05, sk: 0.03, cu: 0 });
  if (p.browR) for (const s of [1, -1]) add(ell([s * 0.13 * hx, hc[1] + 0.055 * hy, hc[2] + hr[2] - 0.075], [0.085, 0.032, 0.045], [0, 0, s * 14]), 'head', B.head, { k: 0.04, cu: 0 }); // 眉骨
  // 耳朵：先在平面上捏好，再往後彎（美國捲耳）、往裡凹
  const e = { h: 0.20, w: 0.112, lean: 19, out: 20, x: 0.172, fwd: 6, dy: 0, dz: 0, bend: 0, cup: 0, ...(p.ear || {}) }, earC = C(e.inner || '#eea79f');
  const warp = (q, c, ro, off) => { const m = rotInv(...ro); return { f: (x, y, z) => { x -= c[0]; y -= c[1]; z -= c[2]; const a = m[0] * x + m[3] * y + m[6] * z, b = m[1] * x + m[4] * y + m[7] * z, d = m[2] * x + m[5] * y + m[8] * z; return q.f(a, b, d - off + e.bend * Math.max(0, b) ** 2 - e.cup * a * a) * (e.bend ? 0.7 : 1); }, b: [c[0], c[1], c[2], e.h * 1.15 + e.w] }; };
  for (const s of [1, -1]) {
    const bn = s > 0 ? B.earL : B.earR, ex = s * e.x * hx, ey = hc[1] + (0.165 + e.dy) * hy, ez = hc[2] - 0.015 + e.dz, ro = [e.fwd, s * e.out, -s * e.lean];
    const tri = e.round ? [[-e.w, 0], [e.w, 0], [e.w * 0.86, e.h * 0.55], [e.w * 0.35, e.h * 0.9], [-e.w * 0.35, e.h * 0.9], [-e.w * 0.86, e.h * 0.55]] : e.bat ? [[-e.w, 0], [e.w, 0], [e.w * 0.98, e.h * 0.4], [e.w * 0.52, e.h * 0.82], [0.02, e.h], [-0.02, e.h], [-e.w * 0.52, e.h * 0.82], [-e.w * 0.98, e.h * 0.4]] : [[-e.w, 0], [e.w, 0], [e.w * 0.62, e.h * 0.5], [0.012, e.h], [-0.012, e.h], [-e.w * 0.62, e.h * 0.5]];
    if (e.fold) { // 摺耳：三角形往前蓋下來，貼著頭
      const fy = hc[1] + 0.185 * hy, fx = s * 0.165 * hx; add(ell([fx, fy + 0.012, hc[2] + 0.02], [0.092, 0.050, 0.075], [20, s * 16, -s * 30]), 'ear', bn, { k: 0.03, sk: 0.02 }); add(poly([[-0.088, 0.02], [0.088, 0.02], [0.05, -0.055], [0.012, -0.098], [-0.012, -0.098], [-0.05, -0.055]], [fx * 1.02, fy + 0.035, hc[2] + 0.085], 0.006, 0.017, [-38, s * 20, -s * 24]), 'ear', bn, { k: 0.02, sk: 0.02 }); continue; }
    add(warp(poly(tri, [0, 0, 0], 0.006, 0.03), [ex, ey, ez], ro, 0), 'ear', bn, { k: 0.05, sk: 0.02 });
    const inn = tri.map(([a, b]) => [a * 0.60, b * 0.74 + 0.05]); g.push({ ...warp(poly(inn, [0, 0, 0], 0.016, 0.008), [ex, ey, ez], ro, 0.040), sub: 1, k: 0.014, col: earC, bone: bn });
    const cR = rotInv(...ro), lp = (a, b, d) => [ex + cR[0] * a + cR[1] * b + cR[2] * d, ey + cR[3] * a + cR[4] * b + cR[5] * d, ez + cR[6] * a + cR[7] * b + cR[8] * d];
    if (e.tuft) { const t0 = lp(0, e.h * 0.96, 0), t1 = lp(s * 0.012, e.h * 1.42 + 0.02, -0.01); add(cap(t0, t1, 0.019, 0.004), 'ear', bn, { k: 0.02, sk: 0.02, ...(e.tuft === 1 ? {} : { col: C(e.tuft) }) }); }
    if (e.hair) for (const [a, b, l] of [[-s * e.w * 0.45, 0.02, 0.10], [-s * e.w * 0.15, 0.015, 0.12], [s * e.w * 0.2, 0.01, 0.09]]) g.push({ ...lock(lp(a, b, 0.03), nrm(sub(lp(a + s * 0.03, b + 0.1, 0.06), lp(a, b, 0.03))), l, 0.018, 0), col: C(e.hair), bone: bn, k: 0.008, skin: 1, sk: 0.02 }); // 耳朵裡的長毛
  }
  // 長毛：臉頰、脖子一圈、胸口、後腿，一撮一撮分開才像毛
  if (fl > 0) {
    const jit = i => (noise(i * 7.3, 2.1, 4.7) - 0.5) * 2, nk = p.ruff ?? 1, L = (c, d, l, r, bn, part, q = 0.3) => add(lock(c, nrm(d), l, r, q), part, bn, { k: 0.018, sk: 0.035 });
    const nY = 0.49 + ly + (p.headY ?? 0) * 0.5;
    if (nk > 0) { const F = (c, d, l, r) => add(lock(c, nrm(d), l, r, 0.5), 'body', B.chest, { k: 0.042, sk: 0.035 }); for (let i = -2; i <= 2; i++) { const a = i * 0.62, q = Math.cos(a), w = Math.sin(a); F([w * 0.155 * (0.7 + 0.3 * fat), nY - 0.02 * q, cz + 0.05 + q * 0.11], [w * 0.55, -0.8, q * 0.34], (0.13 + 0.015 * jit(i)) * fl * nk, 0.070 * (0.5 + 0.5 * fl)); } for (let i = -1; i <= 1; i++) { const a = i * 0.50, q = Math.cos(a), w = Math.sin(a); F([w * 0.17, nY - 0.10 - 0.012 * Math.abs(i), cz + 0.07 + q * 0.10], [w * 0.34, -0.95, q * 0.20], (0.20 - 0.05 * Math.abs(i)) * fl * nk, 0.066 * (0.5 + 0.5 * fl)); } if (p.sideRuff !== 0) for (const s of [1, -1]) L([s * 0.16 * fat, nY - 0.02, cz - 0.05], [s * 0.7, -0.5, -0.45], 0.13 * fl * nk, 0.058, B.chest, 'body', 0.35); }
    const cf = p.cheekFur ?? 1; if (cf > 0) for (const s of [1, -1]) for (const [dx, dy, dz, vx, vy, l] of [[0.255, -0.03, 0.015, 0.95, -0.22, 0.105], [0.245, -0.10, 0.03, 0.82, -0.52, 0.12], [0.185, -0.155, 0.055, 0.5, -0.85, 0.10]]) L([s * dx * hx, hc[1] + dy * hy, hc[2] + dz], [s * vx, vy, 0.05], l * fl * cf, 0.050, B.head, 'head', 0.1);
    for (const s of [1, -1]) { const bn = s > 0 ? B.bl : B.br; for (const [y, z, l] of [[0.33, -0.10, 0.12], [0.25, -0.115, 0.13], [0.18, -0.10, 0.09]]) L([s * (BX + 0.055), y + ly, bz + z + 0.03], [s * 0.45, -0.6, -0.7], l * fl, 0.052, bn, 'leg', 0.3); L([s * (FX + 0.05), 0.29 + ly, cz - 0.01], [s * 0.5, -0.8, -0.5], 0.085 * fl, 0.045, s > 0 ? B.fl : B.fr, 'leg', 0.3); }
  }
  const nose = P(ell([0, hc[1] + noseY, hc[2] + noseZ], [0.026 * (p.noseW ?? 1), 0.017, 0.018]), p.nose || '#e88c8c', B.head, { m: [0.5, 0] });
  const H = { c: hc, r: hr, x: hx, y: hy, mouth: mzY, mz: mz.l - 0.030 * flat, my: mzY + 0.118 }, pivots = [[0, 0, 0], [0, 0.34 + ly, bz], [0, 0.39 + ly, cz - 0.05], [0, hc[1] - 0.15 * hy, hc[2] - 0.07], [e.x * hx, hc[1] + (0.17 + e.dy) * hy, hc[2] + e.dz], [-e.x * hx, hc[1] + (0.17 + e.dy) * hy, hc[2] + e.dz], [FX, 0.33 + ly, cz + 0.045], [-FX, 0.33 + ly, cz + 0.045], [BX, 0.30 + ly, bz - 0.01], [-BX, 0.30 + ly, bz - 0.01], tn[0], tn[1], tn[2], tn[3], [0, 0.48 + ly, cz + 0.2]];
  return { skin: g, nose: [nose], H, pivots, ly, cz, bz, fat, len, fluff: fl, CR, HR, WR, TX: BX * 1.02 + 0.085 * (0.6 + 0.4 * hw) - 0.012, nk: 0.135 * (p.neckR ?? 1), nr: ((p.neckR ?? 1) - 1) * ((p.neckR ?? 1) < 1 ? 0.2 : 0.12), top: Math.max(0.36 + HR[1], 0.375 + CR[1]) + ly, tors: [[[0, 0.375 + ly, cz], CR], [[0, 0.36 + ly, bz], HR], [[0, 0.355 + ly - 0.02 * (fat - 1) + (p.tuck ?? 0), (cz + bz) / 2], WR], ...(p.belly ? [[[0, 0.30 + ly, (cz + bz) / 2 + 0.01], [0.20 * fat * p.belly, 0.15 * (0.5 + 0.5 * fat) * p.belly, 0.20 * len]]] : [])] };
}
