// 開戰前把羈絆、裝備、機緣的效果掛到每隻貓身上
import { CAT } from '../data/cats.js';
import { TRAITS, countTraits } from '../data/traits.js';
import { ITEMS, FULL } from '../data/items.js';
import { SKILLS } from './skills.js';
import { dist, wd, toField, CELLS } from './hex.js';
const tick = (u, e, f, n = 0) => u.on.tick.push({ e, f, n }), hp = u => u.hp / u.mhp;
const STAT = (u, s) => { for (const k in s) if (k === 'hp' || k === 'ar' || k === 'mr' || k === 'mn' || k in u.m) u.m[k] += s[k]; };
const ITEM = {
  AB: u => u.on.hit.push((b, u) => b.add(u, 'as', 6, 99, { id: 'AB', stack: 1 })),
  AC: u => u.on.hit.push((b, u, t) => b.dmg(u, t, t.mhp * 0.025, 't', { dot: 1 })),
  AD: u => u.on.low.push({ at: 0.5, f(b, u) { b.fx('hide', { u: u.i, t: 1.5 }); b.add(u, 'unt', 0, 1.5, { self: 1, id: 'hide' }); b.heal(u, u, u.mhp * 0.15, { raw: 1 }); } }),
  AE: u => u.on.low.push({ at: 0.4, f(b, u) { b.shield(u, u, u.mhp * 0.2, 5, { raw: 1 }); } }),
  AF: u => u.on.dealt.push((b, u, t, a, o) => { if (o.dot) return; const w = b.weakest(b.pals(u)); if (w && w.hp < w.mhp) b.heal(u, w, a * 0.2, { raw: 1, q: 1 }); }),
  AG: u => { u.m.mhit = (u.m.mhit || 0) + 5; }, AH: u => { u.sc = 1; }, FH: u => { u.sc = 1; },
  BB: u => { let n = 0; u.on.hit.push((b, u, t) => { if (++n % 3) return; const l = b.foes(u).sort((p, q) => wd(p.hex, t.hex) - wd(q.hex, t.hex)).slice(0, 4); b.fx('zap', { ids: l.map(x => x.i), from: u.i }); for (const x of l) b.dmg(u, x, 45 * u.ap, 'm', { dot: 1 }); }); },
  BC: u => u.on.cast.push((b, u) => b.add(u, 'as', 50, 5, { id: 'BC' })),
  BD: u => { let n = 0; const f = (b, u) => { if (n >= 25) return; n++; b.add(u, 'ad', 2, 99, { id: 'BD', stack: 1 }); b.add(u, 'ap', 2, 99, { id: 'BD', stack: 1 }); if (n === 25) b.add(u, 'arm', 25, 99, { id: 'BD' }); }; u.on.hit.push(f); u.on.struck.push(f); },
  BE: u => (u.on.also ||= []).push((b, u, t) => { const l = b.foes(u).filter(x => x !== t && dist(x.hex, u.hex) <= u.b.r + 1).sort((p, q) => wd(p.hex, t.hex) - wd(q.hex, t.hex)); if (l[0]) { if (u.b.r > 1) b.shoot(u, l[0], u.def.p || 'treat', x => b.strike(u, x, 0.55, { extra: 1 }), { sp: 9 }); else b.strike(u, l[0], 0.55, { extra: 1 }); } }),
  BF: u => u.on.hit.push((b, u) => b.add(u, 'ap', 5, 99, { id: 'BF', stack: 1 })), BG: u => u.on.hit.push((b, u, t) => b.add(t, 'sM', 30, 4)), BH: u => u.on.hit.push((b, u, t) => b.add(t, 'sA', 30, 4)),
  CD: u => tick(u, 1, (b, u) => { for (const x of b.around(u.hex, 1, 1 - u.team)) { b.dmg(u, x, x.mhp * 0.01, 't', { dot: 1 }); b.add(x, 'wound', 50, 1.5); } b.fx('warm', { u: u.i }); }),
  CE: u => tick(u, 1, (b, u) => b.heal(u, u, u.mhp * 0.02, { raw: 1, q: 1 })),
  CF: u => u.on.dealt.push((b, u, t, a, o) => { if (o.skill && t.alive) { b.dot(t, t.mhp * 0.0125, 8, 't', u, 'burn'); b.add(t, 'wound', 50, 8); } }),
  CG: u => tick(u, 5, (b, u) => { for (const x of b.pals(u)) if (dist(x.hex, u.hex) <= 1) b.heal(u, x, (x.mhp - x.hp) * 0.12, { raw: 1 }); b.fx('fountain', { u: u.i }); }, 2),
  CH: u => u.on.low.push({ at: 0.6, f(b, u) { u.m.hpP += 20; b.add(u, 'ad', 25, 99, { id: 'CH' }); b.fx('power', { u: u.i }); } }),
  DD: u => { let last = -9; u.m.adr = (u.m.adr || 0) + 8; u.on.struck.push((b, u) => { if (b.t - last < 1) return; last = b.t; b.fx('thorn', { u: u.i }); for (const x of b.around(u.hex, 1, 1 - u.team)) b.dmg(u, x, 40, 'm', { dot: 1 }); }); },
  DE: u => tick(u, 0.5, (b, u) => { const n = b.units.filter(x => x.alive && x.team !== u.team && x.tgt === u.i).length; b.drop(u, 'DE'); if (n) b.add(u, 'arm', 16 * n, 0.9, { id: 'DE' }); }, 0.4),
  DF: u => u.on.start.push((b, u) => b.shield(u, u, u.mhp * 0.25, 8, { raw: 1, end: (b, u) => b.add(u, 'ap', 20, 99, { id: 'DF' }) })),
  DG: u => tick(u, 0.5, (b, u) => { for (const x of b.around(u.hex, 2, 1 - u.team)) b.add(x, 'slow', 20, 0.8, { id: 'DG' }); }, 0.4),
  DH: u => { u.m.dr += 10; tick(u, 0.25, (b, u) => { if (hp(u) > 0.5) b.add(u, 'dr', 9, 0.4, { id: 'DH' }); }, 0.24); },
  EE: u => tick(u, 2, (b, u) => b.heal(u, u, u.mhp * 0.05, { raw: 1, q: 1 })),
  EF: u => { u.zap = 1; tick(u, 0.5, (b, u) => { for (const x of b.around(u.hex, 2, 1 - u.team)) b.add(x, 'sM', 30, 0.8, { id: 'EF' }); }, 0.4); },
  EG: u => { u.m.mreg += 3; }, EH: u => u.on.start.push((b, u) => b.add(u, 'cci', 0, 15, { id: 'EH' })), FG: u => tick(u, 5, (b, u) => b.add(u, 'ap', 25, 99, { id: 'FG', stack: 1 })), GG: u => { u.m.refund = (u.m.refund || 0) + 20; },
};
const TRAIT = {
  night(b, me, all, l, v) { for (const u of me) { u.m.amp += v.dmg[l]; u.on.kill.push((b, u) => { if (b.coins[u.team] < 8 && b.r() * 100 < v.g[l]) { b.coins[u.team]++; b.e({ k: 'coin', u: u.i }); } }); } },
  temple(b, me, all, l, v) { for (const u of me) u.on.low.push({ at: 0.4, save: 1, f(b, u) { b.add(u, 'inv', 0, v.t[l], { id: 'incense' }); b.heal(u, u, u.mhp * v.heal[l] / 100, { raw: 1 }); b.fx('incense', { u: u.i, t: v.t[l] }); } }); },
  harbor(b, me, all, l, v, team, side) { for (const u of me) u.m.hp += v.hp[l]; const want = [2, 3, 1, 4, 0, 5, 8, 9].map(h => toField(h, team)), h = want.find(x => b.occ[x] < 0); if (h === undefined) return; const f = b.add_(team, { id: 'fish' + (l + 1), star: 1, pow: 1 + 0.18 * Math.max(0, (side.stage || 2) - 2) }, h); if (f) f.on.start.push((b, f) => { b.fx('fishIn', { u: f.i }); for (const x of b.around(f.hex, 3, 1 - team)) if (x.def.h !== 'ambush') b.add(x, 'taunt', 0, 4.5, { src: f.i }); }); },
  mansion(b, me, all, l, v) { const best = l === 2 ? me : [[...me].sort((p, q) => q.def.c * q.star * 10 + q.items.length * 6 - p.def.c * p.star * 10 - p.items.length * 6)[0]]; for (const u of best) { u.m.hpP += v.hp[l]; u.m.amp += v.dmg[l]; u.crown = 1; } },
  village(b, me, all, l, v) { for (const u of me) { const n = Math.min(3, all.filter(x => x !== u && dist(x.hex, u.hex) === 1).length); u.m.ad += v.ad[l] * n; u.m.ap += v.ad[l] * n; u.m.ar += v.ar[l] * n; u.m.mr += v.ar[l] * n; if (n) u.on.start.push((b, u) => b.fx('salute', { u: u.i })); } },
  books(b, me, all, l, v) { for (const u of all) u.m.ap += v.ap[l]; for (const u of me) tick(u, 2, (b, u) => { if (u.lock <= 0) u.mana = Math.min(u.mmx, u.mana + v.mn[l]); }); },
  wild(b, me, all, l, v) { for (const u of me) u.on.low.push({ at: 0.6, f(b, u) { b.add(u, 'as', v.as[l], 99, { id: 'wild' }); b.add(u, 'vamp', v.vamp[l], 99, { id: 'wild' }); b.fx('wild', { u: u.i }); } }); },
  hiss(b, me, all, l, v) { for (const u of all) { const q = u.def.h === 'hiss' || me.includes(u) ? v.ar[l] : v.al[l]; u.m.ar += q; u.m.mr += q; } },
  glutton(b, me, all, l, v) { for (const u of me) { u.m.hpP += v.hp[l]; tick(u, 4, (b, u) => b.heal(u, u, u.mhp * v.heal[l] / 100, { raw: 1 })); } },
  zoom(b, me, all, l, v) { for (const u of me) tick(u, 6, (b, u) => { b.add(u, 'as', v.as[l], 3, { id: 'zoom' }); b.add(u, 'ms', 60, 3, { id: 'zoom' }); b.fx('zoomies', { u: u.i, t: 3 }); }, 4.6); },
  ambush(b, me, all, l, v) { for (const u of me) { u.m.cr += v.cr[l]; u.m.cd += v.cd[l]; } },
  watch(b, me, all, l, v) { for (const u of me) (u.on.amp ||= []).push((b, u, t) => 1 + v.dmg[l] / 100 * dist(u.hex, t.hex)); },
  yowl(b, me, all, l, v) { for (const u of me) { u.m.ap += v.ap[l]; u.on.dealt.push((b, u, t, a, o) => { if (o.skill) b.add(t, 'sM', v.sr[l], 4); }); } },
  knead(b, me, all, l, v) { for (const u of me) u.m.heal += v.pw[l]; for (const u of all) tick(u, 3, (b, u) => b.heal(u, u, u.mhp * v.heal[l] / 100, { raw: 1, q: 1 })); },
  swat(b, me, all, l, v) { for (const u of me) u.on.hit.push((b, u, t, o) => { if (o.extra || b.r() * 100 >= v.ch[l]) return; b.dmg(u, t, u.ad * v.dmg[l] / 100, 'p', { dot: 1 }); b.stun(t, v.st[l]); b.fx('swat', { u: t.i, from: u.i }); }); },
};
const AUGB = {
  hp15: (b, all, s) => all.forEach(u => { u.m.hp += 80 + 40 * Math.max(0, (s.stage || 2) - 2); }), adap: (b, all) => all.forEach(u => { u.m.ad += 10; u.m.ap += 10; }), as12: (b, all) => all.forEach(u => { u.m.as += 12; }), armor: (b, all) => all.forEach(u => { u.m.ar += 14; u.m.mr += 14; }),
  backrow: (b, all) => all.forEach(u => { if (u.row >= 2) u.m.amp += 20; }), front: (b, all) => all.forEach(u => { if (u.row <= 1) u.m.dr += 12; }), heal3: (b, all) => all.forEach(u => tick(u, 4, (b, u) => b.heal(u, u, u.mhp * 0.03, { raw: 1, q: 1 }))), mana15: (b, all) => all.forEach(u => { u.m.mn += 12; }),
  crit: (b, all) => all.forEach(u => { u.m.cr += 18; u.m.cd += 20; }), vamp: (b, all) => all.forEach(u => { u.m.vamp += 12; }), second: (b, all, s, team) => { b.th[team].second = true; }, small: (b, all) => all.forEach(u => { if (u.def.c <= 2) { u.m.hpP += 20; u.m.amp += 16; } }),
  bigstar: (b, all) => { const n = all.filter(u => u.star === 3).length; if (n) all.forEach(u => { u.m.amp += 10 * n; }); }, mix: (b, all) => { const n = new Set(all.map(u => u.def.o)).size; all.forEach(u => { u.m.hp += 30 * n; u.m.ad += 1.5 * n; u.m.ap += 1.5 * n; }); },
  three: (b, all) => b.after(6, () => { for (const u of all) if (u.alive) { b.add(u, 'as', 45, 6, { id: 'three' }); b.fx('zoomies', { u: u.i, t: 6 }); } }), box: (b, all) => all.forEach(u => u.on.start.push((b, u) => b.shield(u, u, u.mhp * 0.2, 8, { raw: 1 }))), thorn: (b, all) => all.forEach(u => u.on.struck.push((b, u, x) => b.dmg(u, x, 18, 'm', { dot: 1 }))),
  power: (b, all) => all.forEach(u => { u.m.hpP += 13; u.m.ad += 13; u.m.ap += 13; }), rain: (b, all, s, team) => { const f = () => { const l = b.units.filter(x => x.team !== team && b.ok(x)), me = b.units.find(x => x.team === team && x.alive); if (!l.length || !me) return; for (let i = 0; i < 3 && l.length; i++) { const x = l.splice(b.r() * l.length | 0, 1)[0]; b.lob(me, x.hex, 'can', () => { b.fx('canHit', { h: x.hex }); if (b.ok(x)) b.dmg(me, x, x.mhp * 0.08, 'm', { dot: 1 }); }, { dur: 0.5, drop: 1, sz: 1.5 }); } b.after(3, f); }; b.after(2, f); },
};
export function setup(b) {
  b.sides.forEach((s, team) => {
    const all = b.units.filter(u => u.team === team && !u.def.foe); for (const u of all) { const r = u.hex / 6 | 0; u.row = team === 0 ? r - 4 : 3 - r; }
    for (const u of all) { let its = u.items; if (its.includes('HH')) { const a = b.r.pick(FULL.filter(k => k !== 'HH')), c = b.r.pick(FULL.filter(k => k !== 'HH' && k !== a)); its = ['HH', a, c]; u.items = its; } for (const k of its) { if (k.startsWith('badge_')) { STAT(u, { hp: 150 }); continue; } STAT(u, ITEMS[k].s); ITEM[k]?.(u); } SKILLS[u.id]?.init?.(b, u); }
    const list = s.traits || countTraits(s.units, CAT, s.extra); b.sides[team].tr = list; for (const t of list) if (t.lv > 0) { const me = all.filter(u => u.def.o === t.k || u.def.h === t.k || u.items.includes('badge_' + t.k)); TRAIT[t.k](b, me, all, t.lv - 1, TRAITS[t.k].v, team, s); }
    for (const a of s.augs || []) AUGB[a]?.(b, all, s, team); if (s.buff) for (const u of b.units) if (u.team === team) STAT(u, s.buff);
  });
  // 埋伏貓：開戰就跳到對方後排
  for (const u of [...b.units]) if (u.def.h === 'ambush') u.on.start.push((b, u) => { const back = b.units.filter(x => x.team !== u.team && x.alive && !x.def.fish).sort((p, q) => (u.team === 0 ? p.hex / 6 | 0 : -(p.hex / 6 | 0)) - (u.team === 0 ? q.hex / 6 | 0 : -(q.hex / 6 | 0)) || Math.abs(p.hex % 6 - u.hex % 6) - Math.abs(q.hex % 6 - u.hex % 6)); const t = back[0]; if (!t) return; let h = -1, q = 99; for (let i = 0; i < CELLS; i++) if (b.occ[i] < 0) { const r = i / 6 | 0, d = wd(i, t.hex) + (u.team === 0 ? r : 7 - r) * 0.25; if (d < q) { q = d; h = i; } } if (h >= 0) { u.ambush = 1; b.leap(u, h, 0.6, () => { u.tgt = t.i; }, { h: 2 }); } });
}
