// 貓的骨架與動作。全部用程式算：姿勢是「目標值」，每幀平滑靠過去，攻擊／施放等短動作再疊上去。
// 腳用落點反推（可伸縮的腿），所以坐下、走路、踏踏都踩得到地。
import * as THREE from 'three';
import { ATK } from './attack.js';
import { F, kf, A } from './keys.js';
const S = Math.sin, K = Math.cos, D = Math.PI / 180, TAU = Math.PI * 2;
export const clamp = (v, a = 0, b = 1) => v < a ? a : v > b ? b : v;
const V = (a, i, x, y, z) => { a[i] = x; a[i + 1] = y; a[i + 2] = z; };

// 打架時站著的樣子：在一般站姿上加一點點，背影也分得出是哪一類
const STANCE = {
  hiss(a, t, r, b) { A(a, F.ho, 0, 0.02, 0); A(a, F.hr, -9, 0, 0); A(a, F.cr, 15, 0, 0); A(a, F.eo, 0, -0.03, 0.02); A(a, F.er, -6, 0, 0); A(a, F.ft, 0.04, 0, 0); A(a, F.ft + 3, -0.04, 0, 0); A(a, F.ft + 6, 0.035, 0, 0); A(a, F.ft + 9, -0.035, 0, 0); A(a, F.el, -8, 0, -16); A(a, F.ea, -8, 0, 16); A(a, F.t, 24, 0, 0); },
  glutton(a, t, r, b) { const w = S(t * 2.6 + r.ph); A(a, F.ho, w * 0.016, -0.02 * r.lk, 0); A(a, F.hr, 0, 0, w * 3.5); A(a, F.cr, 0, 0, -w * 2); A(a, F.ft, 0.03, 0, 0); A(a, F.ft + 3, -0.03, 0, 0); A(a, F.ft + 6, 0.03, 0, 0); A(a, F.ft + 9, -0.03, 0, 0); },
  zoom(a, t, r) { const w = Math.abs(S(t * 6 + r.ph)); A(a, F.ho, 0, 0.022 * w, 0); A(a, F.hr, 9, 0, 0); A(a, F.cr, -3, 0, 0); A(a, F.er, -8, 0, 0); A(a, F.ft, 0.01, 0.04 * w, 0.05); A(a, F.ft + 3, -0.01, 0.04 * (1 - w), 0.05); A(a, F.t, 10, 0, 0); },
  ambush(a, t, r) { A(a, F.ho, 0, -0.075 * r.lk, 0); A(a, F.hr, 3, 0, 0); A(a, F.eo, 0, -0.05, 0.03); A(a, F.er, -4, 0, 0); A(a, F.ft, 0, 0, 0.05); A(a, F.el, -10, 0, -8); A(a, F.ea, -10, 0, 8); A(a, F.t, 24, 0, 0); },
  watch(a, t, r) { A(a, F.ho, 0, 0.015, 0); A(a, F.hr, -10, 0, 0); A(a, F.cr, 2, 0, 0); A(a, F.eo, 0, 0.035, 0); A(a, F.er, 6, 0, 0); A(a, F.el, 6, 0, 5); A(a, F.ea, 6, 0, -5); },
  yowl(a, t, r) { const w = S(t * 3.1 + r.ph); A(a, F.hr, -5, 0, 0); A(a, F.er, -7 + w * 2, 0, w * 4); A(a, F.t, 16, 0, 0); A(a, F.t + 6, 12, 0, 0); A(a, F.t + 9, 30, 0, 0); },
  knead(a, t, r) { const w = t * 4 + r.ph; A(a, F.ft, 0, Math.max(0, S(w)) * 0.06, 0.01); A(a, F.ft + 3, 0, Math.max(0, -S(w)) * 0.06, 0.01); A(a, F.cr, 2, 0, S(w) * 3); A(a, F.er, 2, 0, S(w) * 3); },
  swat(a, t, r) { const s = r.side, w = S(t * 3.4 + r.ph); A(a, F.ft + (s > 0 ? 0 : 3), s * 0.02, 0.10 + 0.03 * w, 0.08); A(a, F.cr, 0, 0, s * 4); A(a, F.er, 0, 0, -s * 5); },
};
export const POSE = {
  stand(a, t, r) { const b = S(t * 2.2 + r.ph); V(a, F.ho, 0, b * 0.004, 0); V(a, F.cr, -b * 1.2, 0, 0); V(a, F.er, -8 + S(t * 0.7 + r.ph) * 3, S(t * 0.43 + r.ph * 2) * 8, S(t * 0.6 + r.ph) * 3); r.tailIdle(a, t, 1); STANCE[r.h]?.(a, t, r, b); },
  sit(a, t, r) {
    const b = S(t * 1.9 + r.ph); V(a, F.ho, 0, -0.135 * r.lk + b * 0.003, -0.05); V(a, F.hr, -46, 0, 0); V(a, F.cr, 18 - b * 1.3, 0, 0); V(a, F.eo, 0, -0.035, -0.02); V(a, F.er, 5 + b * 1.2, S(t * 0.37 + r.ph * 3) * 9, S(t * 0.5 + r.ph) * 5);
    V(a, F.ft, -0.028, 0, -0.045); V(a, F.ft + 3, 0.028, 0, -0.045); V(a, F.ft + 6, 0.05, 0, 0.13); V(a, F.ft + 9, -0.05, 0, 0.13);
    const s = r.side; V(a, F.t, -18, s * 46, 0); V(a, F.t + 3, 42, s * 30, 0); V(a, F.t + 6, 34, s * 26 + S(t * 1.6 + r.ph) * 10, 0); V(a, F.t + 9, -12, s * 22 + S(t * 1.6 + r.ph - 0.7) * 20, 0);
  },
  loaf(a, t, r) { // 母雞蹲
    const b = S(t * 1.5 + r.ph); V(a, F.ho, 0, -0.195 * r.lk + b * 0.004, 0); V(a, F.hr, 0, 0, 0); V(a, F.cr, 2 - b, 0, 0); V(a, F.eo, 0, -0.045, -0.015); V(a, F.er, -6 + b, S(t * 0.33 + r.ph) * 10, S(t * 0.41 + r.ph) * 4);
    for (let i = 0; i < 4; i++) V(a, F.ft + i * 3, (i & 1 ? 1 : -1) * 0.03, 0.03, i < 2 ? -0.045 : 0.03); const s = r.side; V(a, F.t, 62, s * 40, 0); V(a, F.t + 3, 18, s * 44, 0); V(a, F.t + 6, 6, s * 42, 0); V(a, F.t + 9, -6, s * 36 + S(t * 1.3) * 12, 0);
  },
  sleep(a, t, r) { POSE.loaf(a, t, r); const b = S(t * 1.1 + r.ph); a[F.ho + 1] = -0.2 * r.lk + b * 0.008; V(a, F.eo, 0, -0.125 + b * 0.004, 0.0); V(a, F.er, 12, 14 * r.side, 9 * r.side); V(a, F.el, 0, 0, -8); V(a, F.ea, 0, 0, 8); },
  walk(a, t, r) { // 小跑
    const w = r.wp * TAU, am = r.stride; V(a, F.ho, S(w) * 0.012, Math.abs(S(w * 1)) * 0.035 * am, 0); V(a, F.hr, S(w * 2) * 2.5, S(w) * 6 * am, S(w) * 4 * am); V(a, F.cr, -S(w * 2) * 2, -S(w) * 11 * am, -S(w) * 5 * am); V(a, F.er, -6 + S(w * 2 + 1) * 3, S(w) * 5, 0);
    for (let i = 0; i < 4; i++) { const p = w + (i === 0 || i === 3 ? 0 : Math.PI), q = K(p); V(a, F.ft + i * 3, 0, Math.max(0, S(p)) * 0.10 * am, q * 0.13 * am); }
    V(a, F.el, 0, 0, -6); V(a, F.ea, 0, 0, 6); V(a, F.t, 12 + S(w * 2) * 6, S(w) * 12, 0); V(a, F.t + 3, -14, S(w - 0.8) * 16, 0); V(a, F.t + 6, -8, S(w - 1.5) * 18, 0); V(a, F.t + 9, 0, S(w - 2.2) * 20, 0);
  },
  run(a, t, r) { // 暴衝：前後腳一起蹬
    const w = r.wp * TAU * 0.8, e = S(w), u = K(w); V(a, F.ho, 0, 0.03 + Math.max(0, e) * 0.10, 0); V(a, F.hr, -u * 13, 0, 0); V(a, F.cr, u * 22, 0, 0); V(a, F.er, -u * 8 - 4, 0, 0); a[F.len] = u * 0.06;
    for (let i = 0; i < 4; i++) { const f = i < 2, p = w + (f ? 0 : 0.5) + (i & 1 ? 0.35 : 0); V(a, F.ft + i * 3, 0, 0.03 + Math.max(0, S(p)) * 0.12, (f ? K(p) : -K(p)) * 0.27); }
    V(a, F.el, -22, 0, -14); V(a, F.ea, -22, 0, 14); V(a, F.t, 34 + e * 8, 0, 0); V(a, F.t + 3, 8 + e * 10, 0, 0); V(a, F.t + 6, 0, 0, 0); V(a, F.t + 9, -6, 0, 0);
  },
  lift(a, t, r) { // 被拎起來：貓是液體
    const w = S(t * 3.1) * r.sway; V(a, F.ho, 0, 0.11, -0.03); V(a, F.hr, -70, 0, w * 6); V(a, F.cr, 2, 0, -w * 3); V(a, F.eo, 0, 0.05, 0.02); V(a, F.er, 62, w * 5, w * 4); a[F.len] = 0.17;
    V(a, F.ft, 0.03, 0.30, 0.03 + w * 0.01); V(a, F.ft + 3, -0.03, 0.30, 0.03 + w * 0.01); V(a, F.ft + 6, 0.05, -0.16, 0.22 + w * 0.03); V(a, F.ft + 9, -0.05, -0.16, 0.22 + w * 0.03);
    V(a, F.t, 30, w * 8, 0); V(a, F.t + 3, 52, w * 12, 0); V(a, F.t + 6, 46, w * 16, 0); V(a, F.t + 9, 30, w * 20, 0); V(a, F.el, -10, 0, -10); V(a, F.ea, -10, 0, 10);
  },
  dizzy(a, t, r) { POSE.sit(a, t, r); V(a, F.er, 10 + S(t * 5) * 9, K(t * 5) * 12, S(t * 5 + 1) * 12); a[F.hr + 2] = S(t * 5) * 4; V(a, F.el, 0, 0, -22); V(a, F.ea, 0, 0, 22); },
  knead(a, t, r) { const w = t * 6; POSE.sit(a, t, r); V(a, F.ho, 0, -0.10 * r.lk, -0.04); V(a, F.hr, -30, 0, 0); V(a, F.cr, 14 + S(w * 2), 0, S(w) * 5); V(a, F.er, 6, 0, S(w) * 5); V(a, F.ft, 0, Math.max(0, S(w)) * 0.085, 0.05); V(a, F.ft + 3, 0, Math.max(0, -S(w)) * 0.085, 0.05); },
  cheer(a, t, r) { const w = t * 7 + r.ph, j = Math.abs(S(w)); V(a, F.ho, 0, j * 0.16, 0); V(a, F.hr, -38, S(w * 0.5) * 12, 0); V(a, F.cr, 4, 0, 0); V(a, F.er, 24, 0, S(w * 0.5) * 8); V(a, F.ft, 0.03, 0.26 + j * 0.24 + S(w) * 0.05, 0.14); V(a, F.ft + 3, -0.03, 0.26 + j * 0.24 - S(w) * 0.05, 0.14); V(a, F.ft + 6, 0.02, j * 0.1, 0.08); V(a, F.ft + 9, -0.02, j * 0.1, 0.08); r.tailIdle(a, t * 2.5, 1.3); },
  crouch(a, t, r) { const w = S(t * 16); V(a, F.ho, 0, -0.10 * r.lk, -0.04); V(a, F.hr, 12, w * 5, 0); V(a, F.cr, 8, -w * 4, 0); V(a, F.eo, 0, -0.07, 0.02); V(a, F.er, -8, 0, 0); V(a, F.ft, 0, 0, 0.05); V(a, F.ft + 3, 0, 0, 0.05); V(a, F.el, -14, 0, -8); V(a, F.ea, -14, 0, 8); V(a, F.t, 30, S(t * 9) * 10, 0); V(a, F.t + 3, 0, S(t * 9 - 1) * 18, 0); V(a, F.t + 6, 0, S(t * 9 - 2) * 26, 0); V(a, F.t + 9, 0, S(t * 9 - 3) * 34, 0); },
  air(a, t, r) { V(a, F.ho, 0, 0.02, 0); V(a, F.hr, -6, 0, 0); V(a, F.cr, 4, 0, 0); V(a, F.er, -14, 0, 0); a[F.len] = 0.08; V(a, F.ft, 0.03, 0.17, 0.30); V(a, F.ft + 3, -0.03, 0.17, 0.30); V(a, F.ft + 6, 0.02, 0.15, -0.28); V(a, F.ft + 9, -0.02, 0.15, -0.28); V(a, F.t, 30, 0, 0); V(a, F.t + 3, 14, 0, 0); V(a, F.t + 6, 8, 0, 0); V(a, F.el, -25, 0, -12); V(a, F.ea, -25, 0, 12); },
  hiss(a, t, r) { const w = S(t * 30) * 0.5; V(a, F.ho, 0, 0.05, -0.02); V(a, F.hr, 16, 0, 0); V(a, F.cr, -6, 0, w); V(a, F.eo, 0, -0.07, 0.03); V(a, F.er, -6 + w, 0, 0); V(a, F.ft, 0, 0, -0.06); V(a, F.ft + 3, 0, 0, -0.06); V(a, F.ft + 6, 0, 0, 0.05); V(a, F.ft + 9, 0, 0, 0.05); V(a, F.el, -30, 0, -30); V(a, F.ea, -30, 0, 30); V(a, F.t, -30, 0, 0); V(a, F.t + 3, -16, 0, w * 4); V(a, F.t + 6, -8, 0, 0); V(a, F.t + 9, 0, 0, 0); },
  // ── 八種習性的站姿：不用看字，遠遠看輪廓就知道是哪一類棋子。k 是腿長，短腿貓跟著縮 ──
  guard(a, t, r) { // 哈氣（坦克）：弓背、四腳撐開、尾巴炸起來，像一堵牆
    const b = S(t * 2.3 + r.ph), w = S(t * 0.8 + r.ph * 2); V(a, F.ho, 0, 0.045 + b * 0.005, -0.02); V(a, F.hr, -17, 0, w * 1.5); V(a, F.cr, 27 - b * 1.6, 0, -w * 1.5); V(a, F.eo, 0, -0.055, 0.045); V(a, F.er, -22 + b * 1.2, w * 7, 0);
    V(a, F.ft, 0.055, 0, 0.0); V(a, F.ft + 3, -0.055, 0, 0.0); V(a, F.ft + 6, 0.05, 0, -0.02); V(a, F.ft + 9, -0.05, 0, -0.02); V(a, F.el, -10, 0, -24); V(a, F.ea, -10, 0, 24); V(a, F.t, 30, w * 5, 0); V(a, F.t + 3, 4, b * 4, 0); V(a, F.t + 6, -14, b * 5, 0); V(a, F.t + 9, -10, b * 7, 0);
  },
  slouch(a, t, r) { // 吃貨（肉盾）：一屁股坐下，肚子攤出來，腳底朝前
    const b = S(t * 1.5 + r.ph), k = r.lk; V(a, F.ho, 0, -0.165 * k + b * 0.004, 0.10); V(a, F.hr, -76, 0, 0); V(a, F.cr, 22 - b * 2, 0, b * 1); V(a, F.eo, 0, -0.045, 0.01); V(a, F.er, 34 + b * 1.5, S(t * 0.31 + r.ph) * 8, S(t * 0.43 + r.ph) * 4);
    V(a, F.ft, 0.055, 0.235 * k, 0.02 + b * 0.006); V(a, F.ft + 3, -0.055, 0.235 * k, 0.02 + b * 0.006); V(a, F.ft + 6, 0.075, 0.035, 0.40); V(a, F.ft + 9, -0.075, 0.035, 0.40); const s = r.side; V(a, F.t, 58, s * 40, 0); V(a, F.t + 3, 24, s * 34, 0); V(a, F.t + 6, 8, s * 30, 0); V(a, F.t + 9, 0, s * 26 + S(t * 1.4) * 14, 0);
  },
  ready(a, t, r) { // 暴衝（突擊）：前低後高、屁股左右扭，下一秒就要衝出去
    const w = S(t * 9 + r.ph), q = 0.5 + 0.5 * S(t * 0.9 + r.ph), k = r.lk; V(a, F.ho, w * 0.014 * q, 0.055 * k, -0.07); V(a, F.hr, 34, w * 3 * q, w * 6 * q); V(a, F.cr, -4, 0, -w * 4 * q); V(a, F.eo, 0, 0.01, 0.02); V(a, F.er, -37, S(t * 0.6 + r.ph) * 7, w * 2 * q);
    V(a, F.ft, 0.035, 0, 0.17); V(a, F.ft + 3, -0.035, 0, 0.12); V(a, F.ft + 6, 0.02, 0, -0.03); V(a, F.ft + 9, -0.02, 0, -0.03); V(a, F.el, 6, 0, 4); V(a, F.ea, 6, 0, -4); V(a, F.t, 16, w * 7 * q, 0); V(a, F.t + 3, 2, w * 9 * q, 0); V(a, F.t + 6, -6, S(t * 9 + r.ph - 1) * 12 * q, 0); V(a, F.t + 9, -10, S(t * 9 + r.ph - 2) * 16 * q, 0);
  },
  lurk(a, t, r) { // 埋伏（刺客）：肚子貼地，頭壓低，尾巴慢慢掃
    const b = S(t * 1.7 + r.ph), w = S(t * 1.2 + r.ph * 2), k = r.lk; V(a, F.ho, 0, -0.15 * k + b * 0.003, -0.02); V(a, F.hr, 4, w * 3, 0); V(a, F.cr, 5, -w * 3, 0); V(a, F.eo, 0, -0.085, 0.045); V(a, F.er, -14 + b, w * 12, 0);
    V(a, F.ft, 0.012, 0, 0.085); V(a, F.ft + 3, -0.012, 0, 0.03); V(a, F.ft + 6, 0.045, 0, 0.05); V(a, F.ft + 9, -0.045, 0, 0.0); V(a, F.el, -12, 0, -12); V(a, F.ea, -12, 0, 12); V(a, F.t, 40, S(t * 1.9 + r.ph) * 14, 0); V(a, F.t + 3, 10, S(t * 1.9 + r.ph - 0.8) * 22, 0); V(a, F.t + 6, 4, S(t * 1.9 + r.ph - 1.6) * 28, 0); V(a, F.t + 9, 0, S(t * 1.9 + r.ph - 2.4) * 34, 0);
  },
  scout(a, t, r) { // 遠望（射手）：像狐獴一樣站起來，兩手垂在胸前往遠處看
    const b = S(t * 1.9 + r.ph), q = S(t * 0.55 + r.ph * 3), k = r.lk; V(a, F.ho, 0, 0.0 + b * 0.004, 0.06); V(a, F.hr, -74, 0, 0); V(a, F.cr, -4 - b, q * 5, 0); V(a, F.eo, 0, 0.0, 0.0); V(a, F.er, 58, q * 26, 0);
    V(a, F.ft, -0.03, 0.44, 0.0); V(a, F.ft + 3, 0.03, 0.44, 0.0); V(a, F.ft + 6, 0.02, 0, 0.13); V(a, F.ft + 9, -0.02, 0, 0.13); V(a, F.el, 4, 0, 3); V(a, F.ea, 4, 0, -3); const s = r.side; V(a, F.t, 66, s * 24, 0); V(a, F.t + 3, 26, s * 30, 0); V(a, F.t + 6, 6, s * 28, 0); V(a, F.t + 9, 0, s * 22 + b * 12, 0);
  },
  chant(a, t, r) { // 碎念（法師）：坐著仰頭念念有詞，尾巴捲成問號
    const b = S(t * 1.9 + r.ph), w = S(t * 3.1 + r.ph), k = r.lk; V(a, F.ho, 0, -0.135 * k + b * 0.003, -0.03); V(a, F.hr, -52, 0, w * 1.5); V(a, F.cr, 16 - b, 0, -w * 1.5); V(a, F.eo, 0, 0.0, -0.01); V(a, F.er, -2 + w * 2.5, S(t * 0.7 + r.ph) * 12, w * 4);
    V(a, F.ft, -0.02, 0, -0.045); V(a, F.ft + 3, 0.02, 0, -0.045); V(a, F.ft + 6, 0.05, 0, 0.13); V(a, F.ft + 9, -0.05, 0, 0.13); V(a, F.el, -4, 0, -7); V(a, F.ea, -4, 0, 7); const s = r.side; V(a, F.t, 32, s * 22, 0); V(a, F.t + 3, 8, s * 10 + w * 5, 0); V(a, F.t + 6, 20, w * 9, 0); V(a, F.t + 9, 26, w * 14, 0);
  },
  press(a, t, r) { // 踏踏（補師）：瞇著眼一左一右踩奶
    const w = t * 4.6 + r.ph, l = Math.max(0, S(w)), q = Math.max(0, -S(w)), k = r.lk; V(a, F.ho, 0, -0.14 * k + Math.abs(S(w)) * 0.006, -0.02); V(a, F.hr, -22, 0, 0); V(a, F.cr, 12 + S(w * 2) * 1.5, 0, S(w) * 6); V(a, F.eo, 0, -0.03, 0.0); V(a, F.er, -2, 0, S(w) * 6 + S(t * 0.4 + r.ph) * 3);
    V(a, F.ft, -0.01, l * 0.10, 0.075 + l * 0.03); V(a, F.ft + 3, 0.01, q * 0.10, 0.075 + q * 0.03); V(a, F.ft + 6, 0.045, 0, 0.09); V(a, F.ft + 9, -0.045, 0, 0.09); const s = r.side; V(a, F.t, 30, s * 40, 0); V(a, F.t + 3, 26, s * 34, 0); V(a, F.t + 6, 12, s * 30 + S(w * 0.5) * 8, 0); V(a, F.t + 9, 0, s * 24 + S(w * 0.5) * 14, 0);
  },
  beckon(a, t, r) { // 手癢（控場）：坐著舉起一隻手，隨時要拍下去
    const b = S(t * 1.9 + r.ph), c = (t * 0.42 + r.ph) % 1, w = c < 0.42 ? S(c / 0.42 * TAU * 2) * (1 - c / 0.42) : 0, s = r.side, k = r.lk; V(a, F.ho, 0, -0.135 * k + b * 0.003, -0.04); V(a, F.hr, -50, 0, -s * 3); V(a, F.cr, 18 - b * 1.2, 0, s * 4); V(a, F.eo, 0, -0.02, -0.02); V(a, F.er, 7 + b, s * 5, -s * 8);
    const u = F.ft + (s > 0 ? 0 : 3), v = F.ft + (s > 0 ? 3 : 0); V(a, u, s * 0.085, 0.63 * k + w * 0.06, 0.17 + Math.abs(w) * 0.03); V(a, v, s * 0.02, 0, -0.115); V(a, F.ft + 6, 0.05, 0, 0.13); V(a, F.ft + 9, -0.05, 0, 0.13); V(a, F.t, 20, -s * 40, 0); V(a, F.t + 3, 34, -s * 30, 0); V(a, F.t + 6, 26, -s * 24 + b * 8, 0); V(a, F.t + 9, -8, -s * 20 + b * 16, 0);
  },
};
export const HOME = { hiss: 'guard', glutton: 'slouch', zoom: 'ready', ambush: 'lurk', watch: 'scout', yowl: 'chant', knead: 'press', swat: 'beckon' }; // 習性 → 擺陣時的姿勢
// 短動作：疊加在姿勢上，t 為 0~1
export const ACT = {
  swipe(a, t, r, v) { const s = v ? 1 : 0, i = F.ft + s * 3, sx = s ? 1 : -1, up = kf(t, [[0, 0], [0.3, 1], [0.5, 0.15], [1, 0]]), fw = kf(t, [[0, 0], [0.28, -0.35], [0.5, 1], [0.72, 0.7], [1, 0]]); A(a, i, sx * (0.05 * up - 0.02) + sx * -0.16 * Math.max(0, fw), 0.34 * up + 0.10 * Math.max(0, fw), 0.34 * fw); A(a, F.ho, 0, 0.01 * up, 0.11 * fw); A(a, F.cr, -10 * up + 9 * Math.max(0, fw), -sx * (14 * up - 24 * Math.max(0, fw)), 0); A(a, F.er, 5 * up, sx * 8 * up, -sx * 7 * fw); },
  bite(a, t) { const f = kf(t, [[0, 0], [0.3, -0.4], [0.5, 1], [1, 0]]); A(a, F.ho, 0, -0.02 * f, 0.16 * f); A(a, F.eo, 0, -0.02, 0.07 * f); A(a, F.er, 8 * f, 0, 12 * f); A(a, F.cr, 8 * f, 0, 0); },
  toss(a, t, r, v) { const s = v ? 1 : 0, sx = s ? 1 : -1, u = kf(t, [[0, 0], [0.34, 1], [0.5, 0.6], [1, 0]]), f = kf(t, [[0, 0], [0.34, -0.6], [0.5, 1], [0.75, 0.6], [1, 0]]); A(a, F.hr, -16 * u, 0, 0); A(a, F.ft + s * 3, -sx * 0.04, 0.40 * u, 0.06 + 0.26 * f); A(a, F.cr, -4 * u, -sx * 13 * f, 0); A(a, F.er, 9 * u, 0, sx * 6 * f); A(a, F.ho, 0, 0, 0.05 * f); },
  cast(a, t, r) { const u = kf(t, [[0, 0], [0.28, 1], [0.72, 1], [1, 0]]), w = S(t * 26) * 0.03 * u; A(a, F.ho, 0, 0.05 * u, -0.06 * u); A(a, F.hr, -44 * u, 0, 0); A(a, F.cr, -6 * u, 0, 0); A(a, F.er, 30 * u, 0, 0); A(a, F.ft, 0.05 * u, 0.52 * u + w, 0.13 * u); A(a, F.ft + 3, -0.05 * u, 0.52 * u - w, 0.13 * u); A(a, F.ft + 6, 0.02 * u, 0, 0.09 * u); A(a, F.ft + 9, -0.02 * u, 0, 0.09 * u); },
  yowl(a, t) { const u = kf(t, [[0, 0], [0.2, -0.5], [0.38, 1], [0.8, 0.9], [1, 0]]), w = S(t * 70) * u; A(a, F.eo, 0, 0.02 * u, 0.05 * u); A(a, F.er, -16 * u + w, 0, w * 1.5); A(a, F.cr, -7 * u, 0, 0); A(a, F.ho, 0, 0, 0.04 * u); A(a, F.el, -14 * u, 0, -16 * u); A(a, F.ea, -14 * u, 0, 16 * u); },
  hit(a, t) { const u = kf(t, [[0, 1], [0.35, 0.8], [1, 0]]); A(a, F.ho, 0, -0.03 * u, -0.07 * u); A(a, F.er, -10 * u, 0, 7 * u); A(a, F.el, 0, 0, -18 * u); A(a, F.ea, 0, 0, 18 * u); },
  stomp(a, t) { const u = kf(t, [[0, 0], [0.35, 1], [0.52, -0.25], [1, 0]]); A(a, F.ho, 0, 0.10 * Math.max(0, u) + 0.05 * Math.min(0, u), 0); A(a, F.hr, -34 * Math.max(0, u), 0, 0); A(a, F.ft, 0, 0.42 * Math.max(0, u), 0.10 * Math.max(0, u)); A(a, F.ft + 3, 0, 0.42 * Math.max(0, u), 0.10 * Math.max(0, u)); A(a, F.er, 18 * Math.max(0, u), 0, 0); },
  lick(a, t) { const u = kf(t, [[0, 0], [0.12, 1], [0.88, 1], [1, 0]]), w = S(t * 34) * u; A(a, F.ft, -0.07 * u, 0.44 * u + w * 0.02, 0.19 * u); A(a, F.er, 15 * u + w * 5, 12 * u, 10 * u); A(a, F.cr, 0, 6 * u, 0); },
  stretch(a, t) { const u = kf(t, [[0, 0], [0.25, 1], [0.7, 1], [1, 0]]); A(a, F.ho, 0, 0.10 * u, -0.05 * u); A(a, F.hr, 32 * u, 0, 0); A(a, F.cr, -2 * u, 0, 0); A(a, F.ft, 0, 0, 0.20 * u); A(a, F.ft + 3, 0, 0, 0.20 * u); A(a, F.er, -38 * u, 0, 0); },
  spin() { },
  // 習性的招牌小動作
  puff(a, t) { const u = kf(t, [[0, 0], [0.15, 1], [0.7, 1], [1, 0]]), w = S(t * 90) * u; A(a, F.ho, w * 0.006, 0.05 * u, 0); A(a, F.hr, -7 * u, 0, 0); A(a, F.cr, 10 * u, 0, w); A(a, F.el, -10 * u, 0, -14 * u); A(a, F.ea, -10 * u, 0, 14 * u); A(a, F.t, 12 * u, 0, w * 3); },
  pat(a, t) { const u = kf(t, [[0, 0], [0.12, 1], [0.88, 1], [1, 0]]), w = S(t * 30); A(a, F.ft, 0.01, 0.05 * Math.max(0, w) * u, 0.05 * Math.max(0, w) * u); A(a, F.ft + 3, -0.01, 0.05 * Math.max(0, -w) * u, 0.05 * Math.max(0, -w) * u); A(a, F.cr, -5 * u, 0, w * 3 * u); A(a, F.er, -6 * u, 0, w * 4 * u); },
  peek(a, t) { const u = kf(t, [[0, 0], [0.1, 1], [0.9, 1], [1, 0]]), w = kf(t, [[0, 0], [0.25, 1], [0.42, 1], [0.62, -1], [0.8, -1], [1, 0]]); A(a, F.ho, w * 0.05, -0.02 * u, 0); A(a, F.cr, 0, w * 10, 0); A(a, F.er, -4 * u, w * 34, 0); A(a, F.eo, 0, 0.03 * u, 0.03 * u); },
  scan(a, t, r) { const u = kf(t, [[0, 0], [0.12, 1], [0.88, 1], [1, 0]]), w = kf(t, [[0, 0], [0.25, 1], [0.45, 1], [0.65, -1], [0.85, -1], [1, 0]]), i = F.ft + (r.side > 0 ? 0 : 3); A(a, i, r.side * 0.13 * u, 0.44 * u, 0.12 * u); A(a, F.ho, 0, 0.03 * u, 0); A(a, F.er, -6 * u, w * 30, 0); A(a, F.cr, 0, w * 8, 0); }, // 手舉到眉毛上，左右張望
  bat(a, t, r) { const s = r.side, i = F.ft + (s > 0 ? 0 : 3), u = kf(t, [[0, 0], [0.1, 1], [0.85, 1], [1, 0]]), w = S(t * 22) * u; A(a, i, -s * 0.03 * w, -0.14 * Math.max(0, w), 0.10 * Math.max(0, w)); A(a, F.cr, 4 * Math.max(0, w), -s * 8 * w, 0); A(a, F.er, 0, s * 6 * w, -s * 4 * u); },
};
const m1 = new THREE.Matrix4(), m2 = new THREE.Matrix4(), m3 = new THREE.Matrix4(), q1 = new THREE.Quaternion(), e1 = new THREE.Euler(0, 0, 0, 'YXZ'), v1 = new THREE.Vector3(), v2 = new THREE.Vector3(), DOWN = new THREE.Vector3(0, -1, 0), O3 = [0, 0, 0];

export class Rig {
  constructor(meta, seed = 0) {
    this.pv = meta.pivots; this.lk = clamp((meta.pivots[1][1] - 0.05) / 0.29, 0.5, 1.25); this.ph = seed * 2.399; this.side = seed & 1 ? 1 : -1; this.cur = new Float32Array(F.N); this.tgt = new Float32Array(F.N); this.sum = new Float32Array(F.N);
    this.bones = Array.from({ length: 15 }, () => new THREE.Matrix4()); this.loc = this.pv.map(() => new THREE.Matrix4()); this.pose = 'stand'; this.rate = 12; this.acts = []; this.wp = 0; this.stride = 1; this.sway = 1; this.tailV = 0; this.headYaw = 0; this.headPitch = 0;
    this.h = null; this.face = { blink: 1, next: 1 + (seed * 0.77) % 3, mode: 0, mouth: 0, open: 1, hold: 0 };
  }
  tailIdle(a, t, k) { const p = this.ph; V(a, F.t, S(t * 0.9 + p) * 7 * k, S(t * 1.4 + p) * 14 * k, 0); V(a, F.t + 3, S(t * 0.9 + p - 0.5) * 8 * k, S(t * 1.4 + p - 0.7) * 15 * k, 0); V(a, F.t + 6, S(t * 0.9 + p - 1) * 10 * k, S(t * 1.4 + p - 1.4) * 17 * k, 0); V(a, F.t + 9, S(t * 0.9 + p - 1.5) * 14 * k, S(t * 1.4 + p - 2.1) * 20 * k, 0); }
  // 普攻：st 是出手那一刻佔整段的比例；動作函式拿到的 u，0→1 是準備，1→2 是打中後收招
  attack(id, dur, st, side) { if (!ATK[id]) { this.play('swipe', dur, side > 0); return; } this.acts = this.acts.filter(c => !c.atk); this.acts.push({ atk: ATK[id].f, t: 0, dur, st, v: side }); if (this.acts.length > 4) this.acts.shift(); }
  play(name, dur = 0.4, v = 0) { this.acts.push({ name, t: 0, dur, v }); if (this.acts.length > 3) this.acts.shift(); }
  snap() { this.update(0, 0, null, true); }
  // 這一刻想擺成什麼樣子、短動作怎麼疊、骨頭怎麼接：天敵（beast.js）會換成自己的
  posed(a, t) { POSE[this.pose](a, t, this); }
  acted(c, a) { ACT[c.name](a, c.t, this, c.v); }
  // world：貓的世界矩陣
  update(t, dt, world, snap) {
    const T = this.tgt, C = this.cur; T.fill(0); this.posed(T, t); const k = snap ? 1 : 1 - Math.exp(-dt * this.rate); for (let i = 0; i < F.N; i++) C[i] += (T[i] - C[i]) * k;
    const a = this.sum; a.set(C); for (let i = this.acts.length - 1; i >= 0; i--) { const c = this.acts[i]; c.t += dt / c.dur; if (c.t >= 1) this.acts.splice(i, 1); else if (c.atk) c.atk(a, c.t < c.st ? c.t / c.st : 1 + (c.t - c.st) / (1 - c.st), c.v, c.t * c.dur, this); else this.acted(c, a); }
    // 整隻貓的位移、翻轉、壓扁：以身體中心為支點
    if (world && (a[F.ro] || a[F.ro + 1] || a[F.ro + 2] || a[F.rr] || a[F.rr + 1] || a[F.rr + 2] || a[F.sq])) { const q = Math.max(0.4, 1 + a[F.sq]), w = 1 / Math.sqrt(q); e1.set(a[F.rr] * D, a[F.rr + 1] * D, a[F.rr + 2] * D); m3.makeTranslation(a[F.ro], a[F.ro + 1] + 0.42, a[F.ro + 2]); m1.makeRotationFromEuler(e1); m3.multiply(m1); m1.makeTranslation(0, -0.42, 0); m3.multiply(m1); m2.makeScale(w, q, w); m3.multiply(m2); m3.premultiply(world); world = m3; }
    a[F.er] += this.headPitch; a[F.er + 1] += this.headYaw; this.joints(a);
    const pv = this.pv, L = this.loc; for (let i = 0; i < 15; i++) { const p = pv[i]; m1.makeTranslation(-p[0], -p[1], -p[2]); this.bones[i].multiplyMatrices(L[i], m1); if (world) this.bones[i].premultiply(world); }
  }
  // 一根骨頭：接在 par 上，位移 o、旋轉 r（度）、前後拉長 sl
  bone(i, par, o, r, sl = 1) { const pv = this.pv, L = this.loc, p = pv[i], q = par < 0 ? O3 : pv[par]; e1.set(r[0] * D, r[1] * D, r[2] * D); m1.makeRotationFromEuler(e1); if (sl !== 1) { m2.makeScale(1, 1, sl); m1.multiply(m2); } m1.setPosition(p[0] - q[0] + o[0], p[1] - q[1] + o[1], p[2] - q[2] + o[2]); if (par < 0) L[i].copy(m1); else L[i].multiplyMatrices(L[par], m1); }
  joints(a) {
    const pv = this.pv, L = this.loc, g = i => [a[i], a[i + 1], a[i + 2]], Z = O3, len = a[F.len];
    this.bone(0, -1, Z, Z); this.bone(1, 0, g(F.ho), g(F.hr)); this.bone(2, 1, [0, 0, len], g(F.cr)); const eo = g(F.eo); eo[2] += len * 0.3; this.bone(3, 2, eo, g(F.er)); this.bone(4, 3, Z, g(F.el)); this.bone(5, 3, Z, g(F.ea));
    for (let i = 0; i < 4; i++) this.bone(10 + i, i ? 9 + i : 1, Z, g(F.t + i * 3)); if (this.jaw) this.bone(14, 3, Z, [a[F.jw], 0, 0]); else this.bone(14, 2, Z, Z);
    for (let i = 0; i < 4; i++) { // 腿：肩膀跟著身體，腳掌去找落點
      const b = 6 + i, p = pv[b], par = i < 2 ? 2 : 1, q = pv[par]; v1.set(p[0] - q[0], p[1] - q[1], p[2] - q[2]).applyMatrix4(L[par]);
      v2.set(p[0] + a[F.ft + i * 3], 0.05 + a[F.ft + i * 3 + 1], p[2] + 0.012 + a[F.ft + i * 3 + 2]).sub(v1); const l0 = p[1] - 0.05, l = clamp(v2.length() / l0, 0.34, 1.75); q1.setFromUnitVectors(DOWN, v2.normalize()); m1.makeRotationFromQuaternion(q1); m2.makeScale(1, l, 1); m1.multiply(m2); m1.setPosition(v1); L[b].copy(m1);
    }
  }
  // 表情：眨眼、張嘴、心情
  faceStep(dt, u) {
    const f = this.face; f.next -= dt; if (f.next < 0) { f.bl = 0.16; f.next = 1.6 + ((this.ph * 7.13 + f.next * 91) % 1 + 1) % 1 * 3.4; } f.bl = Math.max(0, (f.bl || 0) - dt); const b = f.bl > 0 ? Math.abs(f.bl / 0.16 - 0.5) * 2 : 1;
    if (f.hold > 0) { f.hold -= dt; if (f.hold <= 0) { f.tm = 0; f.tmo = 0; } }
    u.uEye.value.set(Math.min(b, f.open), Math.min(b, f.open), f.hold > 0 && f.tm !== undefined ? f.tm : f.mode, 0); u.uMo.value.z = f.hold > 0 && f.tmo ? f.tmo : f.mouth;
  }
  emote(mode, mouth, s) { const f = this.face; f.tm = mode; f.tmo = mouth; f.hold = s; }
}
