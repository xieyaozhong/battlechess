// 天敵怎麼動。老鼠、土狗、獼猴、黑熊借用貓的骨架（腳會自己找地板），只是站姿不同；
// 麻雀、大白鵝、老鷹共用一套鳥的骨架，眼鏡蛇自己一套。欄位照舊用 keys.js 的 F，只是意思換掉：
// 鳥：hr 身體、cr 脖子下段、t 脖子上段、er 頭、el／ea 左右翅膀、t+6／t+9 翅膀外半截、t+3 尾巴、ft…兩隻腳和腳掌
// 蛇：hr 最外圈、t+9 上面那圈、cr→t→t+3 脖子三節（最後一節帶著頸盾）、er 頭、t+6 尾尖、ft 舌頭
import { Matrix4 } from 'three';
import { Rig, POSE, ACT, clamp } from './rig.js';
import { F, kf, A } from './keys.js';
import { WILD } from './attack.js';
const S = Math.sin, K = Math.cos, TAU = Math.PI * 2, { max, min, abs, floor } = Math;
const ONE = new Matrix4(), V = (a, i, x, y, z) => { a[i] = x; a[i + 1] = y; a[i + 2] = z; };
const chance = (k, n) => { const q = S(k * 12.9898 + n * 78.233) * 43758.5453; return (q - floor(q)) * 2 - 1; }; // 固定的亂數：同一段時間拿到同一個值
// 小動物看東西是一頓一頓的：每隔一會兒換一個方向
const glance = (t, r, f) => { const k = floor(t * f + r.ph); return [chance(k, 1 + r.ph), chance(k, 2 + r.ph), chance(k, 3 + r.ph)]; };
const beat = (t, r, f, w) => { const q = (t * f + r.ph) % 1; return q < w ? S(q / w * Math.PI) : 0; }; // 偶爾來一下
// 翅膀。open 0~1 張開、up 往上抬幾度、roll 平放（1）還是立起來（0）；tip 外半截慢半拍
const wings = (a, open, up, roll = 1, tip = 0) => { A(a, F.el, up * open, -86 * open, 68 * open * roll); A(a, F.ea, up * open, 86 * open, -68 * open * roll); A(a, F.t + 6, tip * open, 0, 0); A(a, F.t + 9, tip * open, 0, 0); };

// ── 四隻腳的 ──
const LAND = {
  mouse: {
    stand(a, t, r) { // 用後腳站著，兩隻手捧在胸前，鼻子一直動
      const b = S(t * 3.4 + r.ph), g = glance(t, r, 0.9), n = S(t * 23); V(a, F.ho, 0, 0.005 + b * 0.004, 0.0); V(a, F.hr, -50, g[1] * 5, 0); V(a, F.cr, 4 - b * 2, 0, 0); V(a, F.er, 40 + g[0] * 6 + n * 0.9, g[1] * 22, g[2] * 7);
      V(a, F.ft, -0.045, 0.225 + b * 0.008, 0.055); V(a, F.ft + 3, 0.045, 0.225 - b * 0.008, 0.055); V(a, F.ft + 6, 0.02, 0, 0.03); V(a, F.ft + 9, -0.02, 0, 0.03); V(a, F.el, -6 + beat(t, r, 0.45, 0.10) * -26, 0, 0); V(a, F.ea, -6 + beat(t, r, 0.37, 0.10) * -26, 0, 0);
      const w = S(t * 1.7 + r.ph); V(a, F.t, 48, w * 10, 0); V(a, F.t + 3, 6, w * 16, 0); V(a, F.t + 6, -6, S(t * 1.7 + r.ph - 0.9) * 20, 0); V(a, F.t + 9, -10, S(t * 1.7 + r.ph - 1.6) * 24, 0); },
    run(a, t, r) { const w = r.wp * TAU * 1.5; V(a, F.ho, S(w) * 0.012, -0.02 + abs(S(w)) * 0.02, 0); V(a, F.hr, 3, S(w) * 9, S(w) * 4); V(a, F.cr, -4, -S(w) * 14, 0); V(a, F.er, -2, S(w) * 7, 0); for (let i = 0; i < 4; i++) { const p = w + (i === 0 || i === 3 ? 0 : Math.PI); V(a, F.ft + i * 3, 0, max(0, S(p)) * 0.06, K(p) * 0.11); } V(a, F.el, -34, 0, 0); V(a, F.ea, -34, 0, 0); V(a, F.t, 22, -S(w) * 16, 0); V(a, F.t + 3, 4, S(w - 1) * 22, 0); V(a, F.t + 6, 0, S(w - 2) * 26, 0); V(a, F.t + 9, 0, S(w - 3) * 28, 0); },
  },
  dog: {
    stand(a, t, r) { // 壓低前半身盯著你，尾巴翹高高，嘴巴喘氣
      const b = S(t * 5.2 + r.ph), g = glance(t, r, 0.35), w = S(t * 8 + r.ph); V(a, F.ho, 0, b * 0.005, -0.01); V(a, F.hr, 2, 0, w * 1.2); V(a, F.cr, 3 - b * 1.4, 0, -w * 1.2); V(a, F.eo, 0, -0.015, 0.02); V(a, F.er, -3 + b * 1.5, g[1] * 14, g[2] * 7);
      V(a, F.ft, 0.018, 0, 0.02); V(a, F.ft + 3, -0.018, 0, 0.02); V(a, F.ft + 6, 0.012, 0, -0.02); V(a, F.ft + 9, -0.012, 0, -0.02); V(a, F.el, beat(t, r, 0.3, 0.09) * -18, 0, 0); V(a, F.ea, beat(t, r, 0.24, 0.09) * -18, 0, 0); a[F.jw] = 7 + b * 5; V(a, F.t, 6, w * 16, 0); V(a, F.t + 3, 2, w * 14, 0); V(a, F.t + 6, 0, w * 10, 0); },
    walk(a, t, r) { POSE.walk(a, t, r); a[F.er] += 4; a[F.jw] = 12; V(a, F.t, -4, S(r.wp * TAU) * 10, 0); V(a, F.t + 3, 0, S(r.wp * TAU) * 10, 0); V(a, F.t + 6, 0, 0, 0); V(a, F.t + 9, 0, 0, 0); },
    air(a, t, r) { POSE.run(a, t, { ...r, wp: t * 3.4, ph: r.ph }); a[F.jw] = 26; a[F.er] -= 4; V(a, F.t, 30, 0, 0); V(a, F.t + 3, 24, 0, 0); V(a, F.t + 6, 16, 0, 0); },
    sit(a, t, r) { POSE.sit(a, t, r); a[F.ho + 1] *= 0.9; V(a, F.t, -40, S(t * 7) * 24, 0); V(a, F.t + 3, 0, 0, 0); V(a, F.t + 6, 0, 0, 0); V(a, F.t + 9, 0, 0, 0); a[F.jw] = 8 + S(t * 5) * 5; },
  },
  monkey: {
    stand(a, t, r) { // 半蹲站著，一手抓頭一手晃，屁股坐不住
      const b = S(t * 3.1 + r.ph), g = glance(t, r, 0.55), c = (t * 0.28 + r.ph) % 1, q = c < 0.4 ? S(c / 0.4 * Math.PI) : 0, w = S(t * 19) * q, s = r.side; V(a, F.ho, b * 0.010, 0.030 + abs(b) * 0.012, 0.0); V(a, F.hr, -58, 0, b * 3); V(a, F.cr, 10, 0, -b * 3); V(a, F.er, 42 - q * 6, g[1] * 20, g[2] * 9 + s * q * 10);
      const u = F.ft + (s > 0 ? 0 : 3), v = F.ft + (s > 0 ? 3 : 0); V(a, u, s * (0.10 + 0.02 * q), 0.33 + 0.50 * q + w * 0.03, 0.10 - 0.04 * q); V(a, v, -s * 0.10, 0.27 + b * 0.02, 0.12); V(a, F.ft + 6, 0.045, 0, 0.015); V(a, F.ft + 9, -0.045, 0, 0.015); a[F.jw] = 3 + beat(t, r, 0.33, 0.16) * 16;
      V(a, F.t, 54, S(t * 1.9) * 16, 0); V(a, F.t + 3, 6, S(t * 1.9 - 0.7) * 14, 0); V(a, F.t + 6, -4, S(t * 1.9 - 1.4) * 16, 0); V(a, F.t + 9, 0, S(t * 1.9 - 2) * 18, 0); },
    cheer(a, t, r) { const w = t * 9 + r.ph, j = abs(S(w)); LAND.monkey.stand(a, t, r); V(a, F.ro, 0, j * 0.22, 0); V(a, F.ft, 0.12, 0.72 + S(w) * 0.06, 0.02); V(a, F.ft + 3, -0.12, 0.72 - S(w) * 0.06, 0.02); V(a, F.er, 34, 0, S(w * 0.5) * 14); a[F.jw] = 22; },
  },
  bear: {
    stand(a, t, r) { // 站起來：胸前的 V 露出來，兩隻手抬著
      const b = S(t * 1.5 + r.ph), w = S(t * 0.9 + r.ph * 2), g = glance(t, r, 0.28); V(a, F.ho, w * 0.016, 0.050 + b * 0.007, 0.02); V(a, F.hr, -64 - b, w * 4, w * 2); V(a, F.cr, -4 - b * 1.6, 0, -w * 2); V(a, F.eo, 0, -0.01, 0.05); V(a, F.er, 56 + b, g[1] * 14, w * 3); a[F.jw] = 5 + b * 3;
      V(a, F.ft, 0.055, 0.50 + b * 0.014, 0.10); V(a, F.ft + 3, -0.055, 0.50 - b * 0.014, 0.10); V(a, F.ft + 6, 0.030, 0, 0.035); V(a, F.ft + 9, -0.030, 0, 0.035); V(a, F.el, beat(t, r, 0.2, 0.06) * -22, 0, 0); V(a, F.ea, beat(t, r, 0.17, 0.06) * -22, 0, 0); },
    walk(a, t, r) { const w = r.wp * TAU * 0.8; r.stride = 1.25; POSE.walk(a, t, { ...r, wp: r.wp * 0.8 }); a[F.hr + 2] = S(w) * 7; a[F.cr + 2] = -S(w) * 8; a[F.er] = -2; a[F.jw] = 6; for (let i = 0; i < 4; i++) V(a, F.t + i * 3, 0, 0, 0); },
    sit(a, t, r) { POSE.slouch(a, t, r); V(a, F.er, 62, S(t * 0.4) * 10, 0); for (let i = 0; i < 4; i++) V(a, F.t + i * 3, 0, 0, 0); },
  },
};
// 絕招：sec 是開始後的秒數，招式在第 0.3 秒發動
const CAST = {
  dog: [0.62, (a, s, r) => { const c = kf(s, [[0, 0], [0.16, 1], [0.27, 1], [0.34, 0]]), q = kf(s, [[0.26, 0], [0.34, 1], [0.62, 0]]); A(a, F.ho, 0, -0.07 * c, -0.10 * c + 0.06 * q); A(a, F.hr, -10 * c, 0, 0); A(a, F.cr, 14 * c - 8 * q, 0, 0); A(a, F.er, -10 * c - 10 * q, 0, S(s * 70) * 3 * c); a[F.jw] += 26 * q + 6 * c; A(a, F.el, -26 * c, 0, 0); A(a, F.ea, -26 * c, 0, 0); }],
  monkey: [0.85, (a, s, r) => { const u = kf(s, [[0, 0], [0.20, 1], [0.27, 1], [0.34, 0]]), q = kf(s, [[0.27, 0], [0.34, 1], [0.60, 0.8], [0.85, 0]]); A(a, F.hr, -12 * u + 20 * q, 0, 0); A(a, F.cr, -12 * u + 14 * q, 0, 0); for (const i of [0, 1]) A(a, F.ft + i * 3, (i ? 1 : -1) * 0.10 * u, 0.52 * u - 0.02 * q, -0.06 * u + 0.42 * q); A(a, F.er, 8 * u - 24 * q, 0, 0); a[F.jw] += 26 * max(u, q); A(a, F.ro, 0, 0.16 * u, 0.06 * q); }],
  bear: [1.25, (a, s, r) => { const u = kf(s, [[0, 0], [0.20, 1], [0.24, 1], [0.32, 0]]), q = kf(s, [[0.24, 0], [0.31, 1], [0.85, 1], [1.25, 0]]), w = S(s * 60) * q; A(a, F.ho, 0, 0.08 * u - 0.03 * q, 0); A(a, F.hr, -8 * u + 56 * q, 0, 0); A(a, F.cr, -8 * u + 2 * q, 0, 0); for (const i of [0, 1]) A(a, F.ft + i * 3, (i ? -1 : 1) * (0.10 * u - 0.03 * q), 0.42 * u - 0.50 * q, -0.08 * u + 0.05 * q); for (const i of [2, 3]) A(a, F.ft + i * 3, 0, 0, -0.12 * q); A(a, F.er, 10 * u - 82 * q + w, w * 1.4, 0); A(a, F.eo, 0, 0.04 * q, 0.02 * q); a[F.jw] += 20 * u + 36 * q; a[F.sq] += -0.12 * kf(s, [[0.28, 0], [0.33, 1], [0.5, 0]]); }],
  goose: [1.05, (a, s, r) => { const c = kf(s, [[0, 0], [0.18, 1], [0.26, 1], [0.34, 0]]), q = kf(s, [[0.24, 0], [0.34, 1], [0.80, 1], [1.05, 0]]), f = S(s * 30) * q; A(a, F.cr, -22 * c + 2 * q, 0, 0); A(a, F.t, -16 * c - 4 * q, 0, 0); A(a, F.er, 30 * c - 14 * q, 0, S(s * 52) * 5 * q); A(a, F.hr, 6 * c - 16 * q, 0, 0); a[F.jw] += 36 * q; wings(a, 0.25 * c + q, 14 + f * 26, 0.25, f * 20); A(a, F.t + 3, 26 * q, 0, 0); A(a, F.ro, 0, 0.07 * q, 0); }],
  eagle: [0.95, (a, s, r) => { const c = kf(s, [[0, 0], [0.18, 1], [0.24, 1], [0.32, 0]]), q = kf(s, [[0.22, 0], [0.31, 1], [0.40, 1], [0.95, 0]]), l = kf(s, [[0.30, 0], [0.55, 1], [0.95, 0]]); A(a, F.ro, 0, 0.30 * c - 0.26 * q + 0.55 * l, -0.20 * c + 0.95 * q); A(a, F.hr, -16 * c - 34 * q, 0, 0); A(a, F.er, 8 * c + 26 * q, 0, 0); A(a, F.el, 0, -14 * q, 56 * c + 16 * q); A(a, F.ea, 0, 14 * q, -56 * c - 16 * q); A(a, F.ft, -66 * q, 0, 0); A(a, F.ft + 3, -66 * q, 0, 0); a[F.jw] += 26 * max(c, q); }],
  cobra: [1.55, (a, s, r) => { const c = kf(s, [[0, 0], [0.22, 1], [0.34, 1], [0.55, 0.4], [1.0, 0.4], [1.3, 0]]), q = kf(s, [[0.30, 0], [0.45, 1], [1.05, 1], [1.45, 0]]), e = kf(s, [[0.28, 0], [1.25, 1]]); A(a, F.ho, 0, 0.05 * c, 0); A(a, F.cr, -12 * c, 0, 0); A(a, F.t, -10 * c, 0, 0); A(a, F.er, 16 * c - 6 * q, 0, 0); a[F.jw] += 38 * max(c * 0.6, q); A(a, F.hr, 0, 720 * e, 0); A(a, F.cr, 0, -720 * e, S(s * 14) * 9 * q); a[F.sq] += 0.10 * c - 0.05 * q; }],
};
const act = (r, c, a) => { const q = c.name === 'cast' && CAST[r.kind]; if (q) { q[1](a, c.t * q[0], r); return; } if (c.name === 'hit') ACT.hit(a, c.t); if (c.name === 'call') { const u = kf(c.t, [[0, 0], [0.2, 1], [0.75, 1], [1, 0]]); CALL[r.kind]?.(a, u, c.t, r); } }; // 貓的其他小動作天敵用不到
// 叫一聲
const CALL = {
  mouse(a, u, t) { A(a, F.er, -10 * u, 0, S(t * 40) * 3 * u); a[F.jw] += 22 * u; }, dog(a, u, t) { const w = max(0, S(t * 16)); A(a, F.er, -10 * w * u, 0, 0); A(a, F.ho, 0, 0.02 * w * u, 0.03 * w * u); a[F.jw] += 28 * w * u; }, monkey(a, u, t) { A(a, F.er, -8 * u, 0, S(t * 26) * 7 * u); A(a, F.ro, 0, abs(S(t * 13)) * 0.10 * u, 0); a[F.jw] += 24 * u; }, bear(a, u, t) { A(a, F.er, -14 * u + S(t * 60) * 1.5 * u, 0, 0); A(a, F.cr, -5 * u, 0, 0); a[F.jw] += 30 * u; },
  sparrow(a, u, t) { A(a, F.er, -14 * u, 0, 0); a[F.jw] += 26 * max(0, S(t * 28)) * u; wings(a, 0.3 * u, S(t * 46) * 30, 0.5); }, goose(a, u, t) { A(a, F.cr, -6 * u, 0, 0); A(a, F.er, -14 * u, 0, S(t * 20) * 4 * u); a[F.jw] += 30 * max(0, S(t * 13)) * u; wings(a, 0.35 * u, 10, 0.2); }, eagle(a, u, t) { A(a, F.er, -18 * u, 0, 0); a[F.jw] += 30 * u; }, cobra(a, u, t) { A(a, F.cr, -5 * u, 0, 0); A(a, F.er, 6 * u, 0, 0); a[F.jw] += 26 * u; },
};

export class Beast extends Rig {
  constructor(meta, seed) { super(meta, seed); this.kind = meta.id; this.jaw = 0.001; }
  get book() { return LAND[this.kind]; }
  posed(a, t) { (this.book[this.pose] || POSE[this.pose] || this.book.stand)(a, t, this); }
  acted(c, a) { act(this, c, a); }
  attack(id, dur, st, side) { this.acts = this.acts.filter(c => !c.atk); this.acts.push({ atk: WILD[id].f, t: 0, dur, st, v: side }); if (this.acts.length > 4) this.acts.shift(); }
  cast() { this.play('cast', CAST[this.kind]?.[0] || 0.6); }
  crest(tall, z) { const p = this.pose; this.pose = 'stand'; this.update(0.3, 0, ONE, true); this.pose = p; const e = this.bones[3].elements; return e[5] * tall + e[9] * z + e[13]; } // 站起來時頭頂多高：血條放這裡
  faceStep(dt, u) { super.faceStep(dt, u); u.uMo.value.z = 0; }
}

// ── 鳥 ──
const BIRD = {
  sparrow: {
    stand(a, t, r) { const g = glance(t, r, 1.5), b = S(t * 3 + r.ph), h = beat(t, r, 0.55, 0.16), w = beat(t, r, 0.31, 0.12); V(a, F.ro, 0, h * 0.10, 0); V(a, F.hr, -3 + b * 1.5 - h * 8, g[1] * 7, 0); V(a, F.er, -6 + g[0] * 9, g[1] * 34, g[2] * 17); V(a, F.t + 3, 4 + h * 20 + b * 3, 0, 0); wings(a, 0.16 * w + 0.10 * h, S(t * 52) * 50, 0.4); },
    walk(a, t, r) { const q = S(t * 42 + r.ph); V(a, F.ro, 0, 0.26 + S(t * 9) * 0.03, 0); V(a, F.hr, 16, 0, 0); V(a, F.er, -14, 0, 0); V(a, F.ft, 46, 0, 0); V(a, F.ft + 3, 46, 0, 0); V(a, F.t + 3, -6, 0, 0); wings(a, 0.92, 12 + q * 44, 1); },
    sit(a, t, r) { const b = S(t * 2 + r.ph); V(a, F.ho, 0, -0.085 + b * 0.004, 0); V(a, F.er, 4 + b * 2, S(t * 0.5) * 14, 0); },
    sleep(a, t, r) { const b = S(t * 1.3 + r.ph); V(a, F.ho, 0, -0.09 + b * 0.006, 0); V(a, F.er, 22, 26, 12); },
  },
  goose: {
    stand(a, t, r) { const b = S(t * 1.6 + r.ph), g = glance(t, r, 0.5), h = beat(t, r, 0.17, 0.16); V(a, F.ho, 0, b * 0.004, 0); V(a, F.hr, -2 + b, 0, S(t * 0.9 + r.ph) * 1.5); V(a, F.cr, -5 + b * 4 + h * 16, g[1] * 6, 0); V(a, F.t, 5 + S(t * 1.6 + r.ph - 0.8) * 6 + h * 10, g[1] * 8, 0); V(a, F.er, -2 - b * 6 - h * 26, g[1] * 18, g[2] * 7); a[F.jw] = h * 22; V(a, F.t + 3, 4, S(t * 11) * 14 * beat(t, r, 0.4, 0.2), 0); wings(a, 0.06 + h * 0.12, 6, 0.2); },
    walk(a, t, r) { // 伸長脖子、半張翅膀衝過來
      const w = r.wp * TAU; V(a, F.ho, S(w) * 0.022, abs(S(w)) * 0.018, 0); V(a, F.hr, 4, 0, S(w) * 9); V(a, F.cr, 22, 0, -S(w) * 5); V(a, F.t, 14, 0, 0); V(a, F.er, -34, 0, -S(w) * 4); a[F.jw] = 16; V(a, F.ft, S(w) * 34, 0, 0); V(a, F.ft + 3, -S(w) * 34, 0, 0); V(a, F.t + 3, 8, S(w) * 10, 0); wings(a, 0.38, 14 + S(w * 2) * 10, 0.3); },
    sit(a, t, r) { const b = S(t * 1.4 + r.ph); V(a, F.ho, 0, -0.155 + b * 0.004, 0); V(a, F.cr, -14, 0, 0); V(a, F.t, 26, 0, 0); V(a, F.er, -6, S(t * 0.4) * 16, 0); },
    sleep(a, t, r) { const b = S(t * 1.1 + r.ph); V(a, F.ho, 0, -0.16 + b * 0.006, 0); V(a, F.cr, -30, 26, 0); V(a, F.t, 46, 30, 0); V(a, F.er, 20, 30, 10); },
  },
  eagle: {
    stand(a, t, r, f = 7.2, lean = 0) { const p = t * f + r.ph, q = S(p), g = glance(t, r, 0.4); V(a, F.ro, 0, 0.34 - q * 0.045, 0); V(a, F.hr, -6 + lean + K(p) * 2, 0, 0); V(a, F.er, 2 - lean * 0.9 - K(p) * 2, g[1] * 14, g[2] * 5); const u = 10 + q * 30, o = 2 + S(p - 1.0) * 30; V(a, F.el, 0, 6, u); V(a, F.ea, 0, -6, -u); V(a, F.t + 6, 0, 0, o); V(a, F.t + 9, 0, 0, -o); V(a, F.ft, 14 + K(p) * 6, 0, 0); V(a, F.ft + 3, 14 + K(p) * 6, 0, 0); V(a, F.t + 3, 8 - q * 6, 0, 0); },
    walk(a, t, r) { BIRD.eagle.stand(a, t, r, 11, 20); }, air(a, t, r) { BIRD.eagle.stand(a, t, r, 13, 8); },
    sit(a, t, r) { const b = S(t * 1.7 + r.ph); V(a, F.hr, 4 + b, 0, 0); V(a, F.er, -6, S(t * 0.5) * 18, 0); V(a, F.el, 0, 62, -34); V(a, F.ea, 0, -62, 34); V(a, F.t + 6, 0, 46, -10); V(a, F.t + 9, 0, -46, 10); V(a, F.t + 3, -18, 0, 0); },
    dizzy(a, t, r) { BIRD.eagle.stand(a, t, r, 15, 0); a[F.ro + 1] = 0.10 + abs(S(t * 7)) * 0.05; V(a, F.hr, S(t * 5) * 9, 0, K(t * 5) * 9); },
  },
};
const FLY = { // 三種鳥都會的
  walk: 'walk', run: 'walk', air(a, t, r) { r.book.walk(a, t, r); a[F.ro + 1] *= 0.3; }, // 跳躍的高度由棋盤給，這裡只拍翅膀
  dizzy(a, t, r) { r.book.sit(a, t, r); V(a, F.er, 8 + S(t * 5) * 14, K(t * 5) * 20, S(t * 5 + 1) * 16); wings(a, 0.3, -16, 0.5); }, cheer(a, t, r) { r.book.stand(a, t, r); a[F.ro + 1] += abs(S(t * 7 + r.ph)) * 0.18; wings(a, r.kind === 'eagle' ? 0 : 0.8, 12 + S(t * 24) * 30, 0.7); a[F.jw] = 16 + S(t * 14) * 12; },
};
const LINK = { // 鳥：[骨頭, 接在誰身上, 旋轉欄位, 位移欄位]，前面的先算
  bird: [[0, -1], [1, 0, F.hr, F.ho], [2, 1, F.cr], [12, 2, F.t], [3, 12, F.er, F.eo], [4, 1, F.el], [5, 1, F.ea], [10, 4, F.t + 6], [11, 5, F.t + 9], [13, 1, F.t + 3], [6, 0, F.ft], [7, 0, F.ft + 3], [8, 6, F.ft + 6], [9, 7, F.ft + 9]],
  snake: [[0, -1], [1, 0, F.hr, F.ho], [10, 1, F.t + 6], [11, 1, F.t + 9], [2, 11, F.cr], [12, 2, F.t], [13, 12, F.t + 3], [3, 13, F.er, F.eo], [4, 3, -1, F.ft], [5, 0], [6, 0], [7, 0], [8, 0], [9, 0]],
};
class Chain extends Beast { joints(a) { const g = i => [a[i], a[i + 1], a[i + 2]], Z = [0, 0, 0]; for (const [i, p, r, o] of this.link) this.bone(i, p, o ? g(o) : Z, r > 0 ? g(r) : Z); this.bone(14, 3, Z, [a[F.jw], 0, 0]); } }
export class Bird extends Chain {
  get book() { return BIRD[this.kind]; } get link() { return this.li ||= this.kind === 'eagle' ? LINK.bird.map(q => q[0] === 6 || q[0] === 7 ? [q[0], 1, q[2]] : q) : LINK.bird; } // 老鷹的腳吊在身體下面，其他鳥踩在地上
  posed(a, t) { const B = this.book, p = this.pose; let f = B[p] || FLY[p]; if (typeof f === 'string') f = B[f]; (f || B.stand)(a, t, this); }
}

// ── 眼鏡蛇 ──
const SNAKE = {
  stand(a, t, r, k = 1) { const w = t * 1.7 + r.ph, c = (t * 0.55 + r.ph) % 1, l = c < 0.26 ? S(c / 0.26 * Math.PI) : 0; V(a, F.t + 9, 0, S(w * 0.5) * 7, 0); V(a, F.cr, S(w) * 4, 0, S(w * 0.8) * 7 * k); V(a, F.t, S(w - 0.8) * 5, S(w * 0.8 - 0.6) * 5, S(w * 0.8 - 0.7) * 7 * k); V(a, F.t + 3, S(w - 1.5) * 5, S(w * 0.8 - 1) * 6, -S(w * 0.8 - 0.4) * 5 * k); V(a, F.er, -S(w - 1.1) * 7, S(w * 0.55) * 9, -S(w * 0.8 - 0.5) * 8 * k); V(a, F.t + 6, 10 + S(t * 3.4) * 12, S(t * 2.1) * 8, 0); V(a, F.ft, 0, S(t * 46) * 0.006 * l, -0.235 + 0.235 * l); a[F.jw] = 5 * l; },
  walk(a, t, r) { const w = r.wp * TAU; SNAKE.stand(a, t, r, 0.4); V(a, F.ro, S(w) * 0.055, 0, 0); V(a, F.hr, 0, S(w) * 13, 0); V(a, F.t + 9, 0, S(w - 0.9) * 26, 0); a[F.cr] += 12; a[F.t] += 6; a[F.er] -= 16; a[F.er + 1] = -S(w) * 12; },
  air(a, t, r) { SNAKE.stand(a, t, r, 0.3); a[F.cr] -= 8; a[F.jw] = 20; },
  sit(a, t, r) { const b = S(t * 1.3 + r.ph); V(a, F.cr, 30, 0, 0); V(a, F.t, 34, 0, 0); V(a, F.t + 3, 26, 0, 0); V(a, F.er, -62 + b * 2, S(t * 0.5) * 12, 0); V(a, F.ft, 0, 0, -0.235); },
  dizzy(a, t, r) { const w = t * 5; V(a, F.cr, S(w) * 9, 0, K(w) * 9); V(a, F.t, S(w - 0.7) * 11, 0, K(w - 0.7) * 11); V(a, F.t + 3, S(w - 1.4) * 11, 0, K(w - 1.4) * 11); V(a, F.er, S(w - 2) * 12, 0, K(w - 2) * 12); V(a, F.ft, 0.02, 0, 0); a[F.jw] = 12; },
  cheer(a, t, r) { SNAKE.stand(a, t * 2.4, r, 1.6); a[F.ho + 1] = abs(S(t * 6)) * 0.05; },
};
SNAKE.run = SNAKE.walk; SNAKE.sleep = SNAKE.sit;
export class Snake extends Chain { get book() { return SNAKE; } get link() { return LINK.snake; } posed(a, t) { (SNAKE[this.pose] || SNAKE.stand)(a, t, this); } }
export const RIG = { beast: Beast, bird: Bird, snake: Snake };
