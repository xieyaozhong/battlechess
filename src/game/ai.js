// 電腦貓幫怎麼下棋：挑陣容、存錢、升級、換貨、配裝備、擺位置。難度 0 幼貓、1 街貓、2 貓王，差別都寫在 LV
import { CAT } from '../data/cats.js';
import { TRAITS, TIERS } from '../data/traits.js';
import { FIT, roleOf, isPart, recipe } from '../data/items.js';
import { BENCH, SLOTS, MAXLV, XP, ODDS, POOL } from './match.js';
// 一隻貓、一級羈絆、一件裝備各值多少：拿八萬場隨機對打回歸出來的。單位是勝算，差 1 大約是 73 比 27
const BODY = 0.9, V = [null, [0.1, 1.06, 2.4], [0.33, 1.27, 2.8], [0.74, 1.76, 3.7], [1.07, 2.2, 5.2], [1.68, 3.5, 7.5]], TV = [0, 0.57, 1.85, 4.5], IV = 0.48;
const TK = Object.keys(TRAITS), TI = Object.fromEntries(TK.map((k, i) => [k, i])), cnt = new Int8Array(TK.length);
const val = (id, star) => BODY + V[CAT[id].c][star - 1];
export const unitPow = u => { let s = val(u.id, u.star); for (const k of u.items) s += isPart(k) ? 0.14 : IV; return s; };
// love：偏愛自家地盤的貓多少
export function teamScore(units, clan, love = 0) {
  let s = 0, tank = 0; cnt.fill(0); for (let i = 0; i < units.length; i++) { const u = units[i], c = CAT[u.id]; s += unitPow(u); if (roleOf(u.id) === 'tank') tank++; let dup = false; for (let j = 0; j < i; j++) if (units[j].id === u.id) dup = true; if (dup) s -= 0.25; else { cnt[TI[c.o]]++; cnt[TI[c.h]]++; } for (const k of u.items) if (k.length > 6 && k.startsWith('badge_')) { const t = k.slice(6); if (t !== c.o && t !== c.h) cnt[TI[t]]++; } }
  for (let i = 0; i < cnt.length; i++) { const n = cnt[i]; if (!n) continue; const lv = n >= 6 ? 3 : n >> 1; s += TV[lv]; if (lv < 3) s += 0.05 * (n - lv * 2); if (TK[i] === clan) s += love * n; } return s + (tank ? Math.min(tank, 2) * 0.25 : -0.5);
}
// 從手上的貓挑出最好的 n 隻
export function bestTeam(units, n, clan, love = 0) {
  const pool = [], seen = {}; for (const u of [...units].sort((a, b) => unitPow(b) - unitPow(a))) { if ((seen[u.id] = (seen[u.id] || 0) + 1) < 3) pool.push(u); } const team = pool.slice(0, n); let cur = teamScore(team, clan, love); if (pool.length <= n) return team;
  for (let pass = 0; pass < 4; pass++) { let ch = false; for (let i = 0; i < team.length; i++) for (const u of pool) { if (team.includes(u)) continue; const o = team[i]; team[i] = u; const s = teamScore(team, clan, love); if (s > cur + 0.01) { cur = s; ch = true; } else team[i] = o; }
    // 一次換兩隻，湊得出羈絆
    if (pass < 2) for (const t of TK) { const add = pool.filter(u => !team.includes(u) && (CAT[u.id].o === t || CAT[u.id].h === t)).slice(0, 2); if (add.length < 2) continue; const out = team.filter(u => CAT[u.id].o !== t && CAT[u.id].h !== t).sort((a, b) => unitPow(a) - unitPow(b)).slice(0, 2); if (out.length < 2) continue; const q = team.filter(u => !out.includes(u)).concat(add), s = teamScore(q, clan, love); if (s > cur + 0.01) { cur = s; team.splice(0, team.length, ...q); ch = true; } } if (!ch) break; }
  return team;
}
// 一格商店出現這隻貓的機率
const chance = (m, p, id) => { const c = CAT[id].c, o = ODDS[p.lv][c - 1]; if (!o) return 0; let n = 0; for (const k in m.pool) if (CAT[k].c === c) n += m.pool[k]; return n ? o / 100 * m.pool[id] / n : 0; };
// 多這隻貓，現在能強多少、以後可能強多少
function want(m, p, id, team, L) {
  const c = CAT[id], n1 = m.copies(p, id, 1), n2 = m.copies(p, id, 2), cap = m.cap(p), T = q => teamScore(q, p.clan, L.love); if (m.copies(p, id, 3)) return -5; const base = T(team); let star = 1; if (n1 >= 2) star = n2 >= 2 ? 3 : 2; const old = p.units.filter(u => u.id === id && u.star < star), nu = { id, star, items: old.flatMap(u => u.items).slice(0, 3) }, rest = star > 1 ? team.filter(u => !old.includes(u)) : team; let now = 0;
  if (rest.length < cap) now = Math.max(0, T([...rest, nu]) - base); if (rest.length >= cap || now < 0.3) for (let i = 0; i < rest.length; i++) { const q = rest.slice(); q[i] = nu; now = Math.max(now, T(q) - base); } let s = now;
  const S = V[c.c], use = team.some(u => u.id === id) ? 1 : S[1] > (team.length >= cap ? Math.min(...team.map(u => V[CAT[u.id].c][u.star - 1])) + 0.15 : 0) ? 0.8 : 0.3; const o = chance(m, p, id), slots = 5 * L.ahead, p0 = (1 - o) ** slots, p1 = 1 - p0, p2 = Math.max(0, p1 - slots * o * (1 - o) ** (slots - 1));
  if (star === 1) s += use * (S[1] - S[0]) * (n1 ? p1 : p2) * 0.8; if (star < 3) { const q = n2 * 3 + n1 + 1; if (n2) s += (S[2] - S[1]) * (q / 9) ** 2 * 0.7; } if (!n1 && !n2) { cnt.fill(0); for (const u of team) { cnt[TI[CAT[u.id].o]]++; cnt[TI[CAT[u.id].h]]++; } s += 0.03 * Math.min(4, cnt[TI[c.o]]) + 0.03 * Math.min(4, cnt[TI[c.h]]); } if (c.o === p.clan) s += L.love * 0.5; return s;
}
// str 貓的血量和攻擊打幾折、pay 每回合收入打幾折、save 每個階段想存多少、low 地盤多低就全花掉、ease 連輸時少存一點、slow 升級慢幾回合、noise 看走眼的程度、love 偏愛自家貓、ahead 替未來幾次商店打算、fish 一條小魚乾值多少、roll 一回合最多換幾次
export const LV = [
  { str: 0.8, pay: 0.6, noise: 2.5, save: [0, 0, 0, 10, 10, 10, 10], low: 20, ease: 1, slow: 3, love: 0.8, ahead: 2, fish: 0.05, roll: [0, 1, 3], rich: 60 },
  { str: 0.93, pay: 0.85, noise: 1, save: [0, 0, 10, 20, 20, 20, 0], low: 38, ease: 0.5, slow: 1, love: 0.4, ahead: 4, fish: 0.05, roll: [2, 4, 8], rich: 54 },
  { str: 1, pay: 1, noise: 0.08, save: [0, 0, 10, 30, 30, 30, 0], low: 50, ease: 0.5, slow: -3, love: 0.08, ahead: 9, fish: 0.04, roll: [4, 10, 20], rich: 54 },
];
const GOAL = [[0, 2], [2, 3], [3, 4], [6, 5], [9, 6], [14, 7], [19, 8], [25, 9]]; // 第幾回合該到幾級
export function aiPlan(m, p) {
  const L = p.cfg || LV[m.level], r = m.r, [st] = m.name(); while (p.choose.length) m.choose(p, aiPick(m, p));
  const low = p.hp < L.low, keep = () => low ? 0 : L.save[Math.min(6, st)] * (p.lose >= 2 ? L.ease : 1); let goal = 2; for (const [q, l] of GOAL) if (m.round >= q + L.slow - (p.win >= 3 ? 1 : 0)) goal = l;
  const shopping = () => { for (let k = 0; k < 9; k++) { const team = bestTeam(p.units, m.cap(p), p.clan, L.love), K = keep(); let bi = -1, bs = 0; p.shop.forEach((id, i) => { if (!id) return; const c = CAT[id].c, left = p.gold - c; if (left < 0) return; let s = want(m, p, id, team, L) + (r() - 0.5) * L.noise - c * L.fish * (left < K ? 2.5 : 1); if (m.slot(p) < 0 && m.copies(p, id, 1) < 2) s -= 0.35; if (s > bs) { bs = s; bi = i; } }); if (bi < 0) break; if (m.slot(p) < 0 && m.copies(p, p.shop[bi], 1) < 2 && !dump(m, p, team)) break; if (!m.buy(p, bi)) break; } };
  shopping(); while (p.lv < goal && p.lv < MAXLV && p.gold >= 4 && (p.gold - 4 >= keep() - 12 || XP[p.lv] - p.xp <= 4)) if (!m.buyXp(p)) break; if (p.lv < goal + 1) while (p.gold > L.rich && m.buyXp(p)); shopping();
  const most = L.roll[low ? 2 : st >= 4 ? 1 : 0]; for (let k = 0; k < most && (p.free > 0 || p.gold - 2 >= keep() + 2); k++) { if (!m.reroll(p)) break; shopping(); }
  const team = bestTeam(p.units, m.cap(p), p.clan, L.love); tidy(m, p, team); gear(m, p, team, L); place(m, p, team, L);
}
// 板凳滿了：送走最沒用的一隻
function dump(m, p, team) { const l = m.bench(p).filter(u => !team.includes(u)).map(u => ({ u, v: unitPow(u) + (m.copies(p, u.id, u.star) > 1 ? 0.9 : 0) + (p.units.some(x => x.id === u.id && x.star > u.star) ? 0.4 : 0) })).sort((a, b) => a.v - b.v); if (!l.length || l[0].v > 2.9) return false; m.sell(p, l[0].u.uid); return true; }
function tidy(m, p, team) { const v = u => unitPow(u) + (m.copies(p, u.id, u.star) > 1 ? 1 : 0), rest = p.units.filter(u => !team.includes(u)).sort((a, b) => v(b) - v(a)); for (const u of rest.slice(7)) if (m.copies(p, u.id, u.star) < 2) m.sell(p, u.uid); }
function gear(m, p, team, L) {
  const V1 = u => unitPow(u) * (u.star === 1 && CAT[u.id].c < 3 ? 0.7 : 1), by = role => team.filter(u => role.includes(roleOf(u.id))).sort((a, b) => V1(b) - V1(a)); const carry = by(['ad', 'ap'])[0], tank = by(['tank'])[0], sec = by(['ad', 'ap'])[1]; const order = [carry, tank, carry, sec, tank, sec].filter(Boolean); if (!order.length) return;
  for (const k of p.items.filter(k => k.startsWith('badge_'))) { const c = team.filter(u => m.canEquip(k, u)).sort((a, b) => V1(b) - V1(a)); if (c[0]) m.equip(p, k, c[0]); } for (const k of p.items.filter(k => !isPart(k) && !k.startsWith('badge_'))) { const c = team.filter(u => m.canEquip(k, u)).map(u => ({ u, s: V1(u) + (FIT[roleOf(u.id)].includes(k) ? 3 - FIT[roleOf(u.id)].indexOf(k) * 0.15 : 0) })).sort((a, b) => b.s - a.s); if (c[0]) m.equip(p, k, c[0].u); }
  for (let g = 0; g < 12; g++) { const ps = p.items.filter(isPart); if (!ps.length) break; let best = null; for (const u of new Set(order)) { const fit = FIT[roleOf(u.id)], had = u.items.find(isPart), w = u === carry ? 1.5 : u === tank ? 1.2 : 0.8; for (let i = 0; i < ps.length; i++) { if (had) { const f = recipe(ps[i], had); if (m.canEquip(ps[i], u)) { const s = (fit.includes(f) ? 6 - fit.indexOf(f) * 0.3 : 0.8) * w - (u.items.includes(f) ? 1 : 0); if (!best || s > best.s) best = { s, u, k: [ps[i]] }; } } else if (u.items.length < 3) for (let j = i + 1; j < ps.length; j++) { const f = recipe(ps[i], ps[j]); if (f === 'HH') continue; const s = (fit.includes(f) ? 6 - fit.indexOf(f) * 0.3 : 0.5) * w - (u.items.includes(f) ? 1 : 0) + m.r() * L.noise; if (!best || s > best.s) best = { s, u, k: [ps[i], ps[j]] }; } } } const late = m.round > 7 || p.hp < 60 || ps.length > 3; if (!best || best.s < (late ? 0.4 : 3.2)) break; for (const k of best.k) m.equip(p, k, best.u); }
}
// 坦克在前、遠程在後、埋伏在邊；前排先站中間
const FRONT = [2, 3, 1, 4, 0, 5], MID = [8, 9, 7, 10, 6, 11], BACK = [20, 21, 19, 22, 18, 23], BACK2 = [14, 15, 13, 16, 12, 17];
export function place(m, p, team, L = LV[2]) {
  for (const u of p.units) u.pos += 1000; const used = new Set(), take = list => { const h = list.find(x => !used.has(x)); if (h === undefined) return take([...Array(24).keys()]); used.add(h); return h; }; const side = m.r() < 0.5; const fl = l => side ? l.map(h => (h / 6 | 0) * 6 + 5 - h % 6) : l;
  const rank = u => { const r = roleOf(u.id), d = CAT[u.id]; return r === 'tank' ? 0 : d.h === 'ambush' ? 3 : d.r === 1 ? 1 : d.r <= 2 ? 2 : 4; }; for (const u of [...team].sort((a, b) => rank(a) - rank(b) || unitPow(b) - unitPow(a))) { const k = rank(u); if (L.noise > 1 && m.r() < 0.25) { u.pos = take(m.r.shuffle([...Array(24).keys()])); continue; } u.pos = take(k === 0 ? FRONT : k === 1 ? [...FRONT.slice(0, 4), ...MID] : k === 2 ? MID : k === 3 ? fl([0, 5, 6, 11, 12]) : fl([...(CAT[u.id].r >= 4 ? BACK : BACK2), ...BACK2])); }
  let b = BENCH; for (const u of p.units) if (!team.includes(u)) u.pos = b++; for (const u of p.units.filter(u => u.pos >= BENCH + SLOTS)) m.sell(p, u.uid);
}
// 替真人收尾：場上有空位就把板凳上最強的貓補上去，已經在場上的不動
export function fillUp(m, p) {
  let n = 0; for (; m.board(p).length < m.cap(p); n++) { const on = m.board(p), l = m.bench(p).map(u => ({ u, s: unitPow(u) - (on.some(x => x.id === u.id) ? 1.2 : 0) })).sort((a, b) => b.s - a.s); if (!l.length) break; const { u } = l[0], r = CAT[u.id].r, h = [...(roleOf(u.id) === 'tank' ? FRONT : r >= 4 ? [...BACK, ...BACK2] : r > 1 ? [...BACK2, ...BACK] : [...FRONT, ...MID]), ...Array(BENCH).keys()].find(h => !m.at(p, h)); if (h === undefined || !m.move(p, u.uid, h)) break; }
  return n;
}
const PREF = { fish10: 3, catnip: 2.5, parts2: 4, reroll5: 2, hp15: 3, adap: 4, as12: 3.5, armor: 3, two2: 3, interest: 2.5, backrow: 3, front: 3, heal3: 3, mana15: 3, home10: 2, fish25: 4, full1: 5, streak: 2.5, rich: 4, lv: 3.5, crit: 4, vamp: 4, second: 4, small: 3, bigstar: 3, mix: 4, three: 4, box: 4.5, thorn: 2.5, parts4: 5, fish45: 6, plus1: 7, full2: 7, legend: 6, power: 7, rain: 6, gold2: 5 };
export function aiPick(m, p) { const L = p.cfg || LV[m.level], c = p.choose[0], n = L.noise * 1.5; let bi = 0, bs = -1e9; const team = c.k === 'pick' ? bestTeam(p.units, m.cap(p), p.clan, L.love) : null; c.o.forEach((o, i) => { let s = (m.r() - 0.5) * n; if (c.k === 'aug') s += o.startsWith('b_') ? 4.2 : PREF[o] || 3; else if (c.k === 'pick') s += want(m, p, o.id, team, L); else s += 3; if (s > bs) { bs = s; bi = i; } }); return bi; }
