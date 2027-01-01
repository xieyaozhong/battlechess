// 自動戰鬥：每秒 30 步、結果可重現、不碰畫面。畫面只讀 units 的狀態和 ev 事件。
import { rng } from './rng.js';
import { CELLS, DIST, NB, WP, dist, wd, toField } from './hex.js';
import { def } from '../data/cats.js';
import { SKILLS } from './skills.js';
import { setup } from './effects.js';
export const DT = 1 / 30, HPM = [1, 1.7, 3], ADM = [1, 1.55, 2.5], OVER = 24, LIMIT = 40, PACE = 1.15;
const min = Math.min, max = Math.max;
const STATUS = { stun: 1, root: 2, sil: 4, blind: 8, charm: 16, sleep: 32, inv: 64, unt: 128, cci: 256 }; export const ST = STATUS;
const HARD = STATUS.stun | STATUS.charm | STATUS.sleep;

export class Battle {
  constructor({ seed = 1, sides, quiet = false }) {
    this.r = rng(seed); this.t = 0; this.tick = 0; this.quiet = quiet; this.ev = []; this.units = []; this.occ = new Int16Array(CELLS).fill(-1); this.timers = []; this.win = null; this.sides = sides; this.nid = 0; this.th = [{}, {}]; this.coins = [0, 0]; this.q = new Int16Array(CELLS); this.pv = new Int16Array(CELLS);
    sides.forEach((s, team) => { for (const u of s.units) this.add_(team, u, u.field ?? toField(u.hex, team)); });
    setup(this); for (const u of this.units) { this.calc(u); u.hp = u.mhp; u.mana = min(u.mmx - 1, u.def.m[0] + u.m.mn); }
    for (const u of this.units) for (const f of u.on.start) f(this, u); this.flushStart();
  }
  add_(team, s, hex) {
    const d = def(s.id), k = (s.star || 1) - 1, lv = s.pow || 1; if (this.occ[hex] >= 0) hex = this.free(hex); if (hex < 0) return null;
    const u = { i: this.units.length, uid: s.uid ?? -1 - this.units.length, id: s.id, def: d, team, star: k + 1, items: s.items || [], hex, home: hex, hp: 1, mhp: 1, sh: 0, shs: [], mana: 0, mmx: d.m[1], alive: true, tgt: -1, cd: 0.25 + this.r() * 0.2, wind: 0, atkT: -1, atkDur: 0, moveT: 0, moveD: 0, from: hex, castT: 0, castF: null, busy: 0, lock: 0, flag: 0, fx: [], face: team === 0 ? -1 : 1, n: 0,
      b: { hp: d.hp * HPM[k] * lv, ad: d.ad * ADM[k] * lv, as: d.as, ar: d.arm, mr: d.mr, r: d.r, ms: d.ms || 1 }, m: { ad: 0, as: 0, ap: 0, hp: 0, hpP: 0, ar: 0, mr: 0, cr: 25, cd: 40, vamp: 0, amp: 0, dr: 0, mn: 0, heal: 0, dodge: (d.dodge || 0) * 100, mreg: 0 },
      on: { start: [], hit: [], struck: [], cast: [], kill: [], low: [], tick: [], dealt: [] }, s: { p: 0, m: 0, t: 0, tank: 0, heal: 0 }, ad: 0, as: 0, ap: 0, ar: 0, mr: 0, lives: 0, sc: 0, big: d.big || 1 };
    this.units.push(u); this.occ[hex] = u.i; return u;
  }
  flushStart() { if (this.quiet) this.ev.length = 0; }
  e(o) { if (!this.quiet) this.ev.push(o); }
  fx(n, o = {}) { if (!this.quiet) this.ev.push({ k: 'fx', n, ...o }); }
  after(t, f) { this.timers.push({ t: this.t + t, f }); }
  free(h, r = 9) { let b = -1, bd = 99; for (let i = 0; i < CELLS; i++) if (this.occ[i] < 0) { const d = wd(i, h); if (d < bd && dist(i, h) <= r) { bd = d; b = i; } } return b; }
  // ── 數值 ──
  calc(u) {
    const m = u.m, b = u.b; let ad = m.ad, as = m.as, ap = m.ap, ar = b.ar + m.ar, mr = b.mr + m.mr, amp = m.amp, dr = m.dr, vamp = m.vamp, slow = 0, sA = 0, sM = 0, vuln = 0, wound = 0, ms = b.ms, flag = 0; u.taunt = -1;
    for (const f of u.fx) { const v = f.v; switch (f.k) { case 'ad': ad += v; break; case 'as': as += v; break; case 'ap': ap += v; break; case 'ar': ar += v; break; case 'mr': mr += v; break; case 'arm': ar += v; mr += v; break; case 'amp': amp += v; break; case 'dr': dr = 100 - (100 - dr) * (1 - v / 100); break; case 'vamp': vamp += v; break; case 'slow': slow = max(slow, v); break; case 'sA': sA = max(sA, v); break; case 'sM': sM = max(sM, v); break; case 'vuln': vuln += v; break; case 'wound': wound = max(wound, v); break; case 'ms': ms *= 1 + v / 100; break; case 'taunt': u.taunt = f.src; break; default: flag |= STATUS[f.k] || 0; } }
    if (flag & STATUS.cci) { flag &= ~(HARD | STATUS.root | STATUS.sil | STATUS.blind) | (u.selfSleep ? STATUS.sleep : 0); u.taunt = -1; slow = 0; }
    u.ad = b.ad * (1 + ad / 100); u.adk = 1 + ad / 100; u.as = min(4.5, max(0.15, b.as * (1 + as / 100) * (1 - slow / 100))); u.ap = 1 + ap / 100; u.ar = max(0, ar * (1 - sA / 100)); u.mr = max(0, mr * (1 - sM / 100)); u.amp = amp; u.dr = min(90, dr); u.vamp = vamp; u.vuln = vuln; u.wound = wound; u.ms = ms; u.flag = flag; u.cr = m.cr; u.cdm = 1 + m.cd / 100;
    const mh = (b.hp + m.hp) * (1 + m.hpP / 100); if (mh !== u.mhp) { const k = u.hp / u.mhp; u.mhp = mh; u.hp = mh * k; }
  }
  // 加一個限時效果；同名的會刷新而不是重疊
  add(u, k, v, t, o = {}) {
    if (!u.alive) return; const cc = k === 'stun' || k === 'charm' || k === 'sleep' || k === 'root' || k === 'sil' || k === 'blind' || k === 'taunt';
    if (cc && !o.self && (u.flag & STATUS.cci)) return; const id = o.id || k; for (const f of u.fx) if (f.id === id && f.k === k) { if (o.stack) { f.v = min(o.max ?? 1e9, f.v + v); f.t = max(f.t, t); } else { f.v = max(f.v, v); f.t = max(f.t, t); } f.src = o.src ?? f.src; this.calc(u); return f; }
    const f = { k, v, t, id, src: o.src ?? -1, d: t }; u.fx.push(f); this.calc(u); if (cc && u.castF && (u.flag & (HARD | STATUS.sil)) && !u.hold) { u.castF = null; u.castT = 0; } return f;
  }
  has(u, id) { for (const f of u.fx) if (f.id === id) return f; return null; }
  drop(u, id) { const n = u.fx.length; u.fx = u.fx.filter(f => f.id !== id); if (u.fx.length !== n) this.calc(u); }
  cleanse(u) { u.fx = u.fx.filter(f => !['stun', 'charm', 'sleep', 'root', 'sil', 'blind', 'slow', 'sA', 'sM', 'vuln', 'wound', 'dot', 'taunt'].includes(f.k)); this.calc(u); }
  stun(u, t, o = {}) { if (!u.alive || u.flag & STATUS.cci) return; this.add(u, o.k || 'stun', 0, t, o); }
  dot(u, dps, t, ty, src, id) { this.add(u, 'dot', dps, t, { id: id || 'dot', src: src.i }); const f = this.has(u, id || 'dot'); if (f) { f.ty = ty; f.n = f.n || 0; } }
  // ── 找人 ──
  ok(u) { return u.alive && !(u.flag & STATUS.unt); }
  foes(u) { return this.units.filter(x => x.team !== u.team && this.ok(x)); }
  pals(u) { return this.units.filter(x => x.team === u.team && x.alive); }
  around(hex, r, team) { return this.units.filter(x => x.team === team && this.ok(x) && dist(x.hex, hex) <= r); }
  nearest(u, list = this.foes(u)) { let b = null, bd = 1e9; for (const x of list) { const d = dist(u.hex, x.hex) * 10 + wd(u.hex, x.hex); if (d < bd) { bd = d; b = x; } } return b; }
  far(u, r = 99) { let b = null, bd = -1; for (const x of this.foes(u)) { const d = dist(u.hex, x.hex); if (d > r) continue; const q = d * 10 + wd(u.hex, x.hex); if (q > bd) { bd = q; b = x; } } return b; }
  cluster(u, r, reach = 99) { let b = null, bd = -1; for (const x of this.foes(u)) { if (dist(u.hex, x.hex) > reach) continue; const q = this.around(x.hex, r, x.team).length * 10 - wd(u.hex, x.hex); if (q > bd) { bd = q; b = x; } } return b; }
  weakest(list) { let b = null, bd = 9; for (const x of list) { const q = x.hp / x.mhp; if (q < bd) { bd = q; b = x; } } return b; }
  target(u) { const t = this.units[u.tgt]; return t && this.ok(t) ? t : this.nearest(u); }
  // 從 u 往 t 的方向，寬 w 的直線上有誰
  line(u, t, w = 0.62, len = 99) { const [ax, ay] = WP[u.hex], [bx, by] = WP[t.hex], l = Math.hypot(bx - ax, by - ay) || 1, dx = (bx - ax) / l, dy = (by - ay) / l; return this.foes(u).filter(x => { const px = WP[x.hex][0] - ax, py = WP[x.hex][1] - ay, a = px * dx + py * dy; return a > -0.1 && a <= len && Math.abs(px * dy - py * dx) <= w; }); }
  cone(u, t, len, cosA) { const [ax, ay] = WP[u.hex], [bx, by] = WP[t.hex], l = Math.hypot(bx - ax, by - ay) || 1, dx = (bx - ax) / l, dy = (by - ay) / l; return this.foes(u).filter(x => { const px = WP[x.hex][0] - ax, py = WP[x.hex][1] - ay, q = Math.hypot(px, py) || 1; return x === t || q <= len && (px * dx + py * dy) / q >= cosA; }); }
  // ── 傷害與治療 ──
  // ty：p 物理、m 魔法、t 真實。o：atk 普攻、skill 技能、crit、dot、link
  dmg(src, t, a, ty, o = {}) {
    if (!t.alive || a <= 0) return 0; if (t.flag & STATUS.inv) { this.e({ k: 'dmg', u: t.i, a: 0, im: 1 }); return 0; }
    let crit = o.crit; if (o.skill && !crit && src.sc && this.r() * 100 < src.cr) crit = true; if (crit) a *= src.cdm;
    a *= 1 + src.amp / 100; if (src.on.amp) for (const f of src.on.amp) a *= f(this, src, t, o); a *= 1 + t.vuln / 100; if (ty !== 't') a *= PACE; const raw = a; if (ty === 'p') a *= 100 / (100 + t.ar); else if (ty === 'm') a *= 100 / (100 + t.mr); if (ty !== 't') a *= 1 - t.dr / 100; if (o.atk && t.m.adr) a *= 1 - t.m.adr / 100; if (this.t > OVER) a *= 1 + (this.t - OVER) * 0.12;
    let left = a; if (t.sh > 0) { for (const s of t.shs) { const q = min(s.v, left); s.v -= q; left -= q; if (left <= 0) break; } this.shSum(t); }
    t.hp -= left; src.s[ty] += a; t.s.tank += raw; this.e({ k: 'dmg', u: t.i, a, ty, crit, src: src.i, atk: o.atk, dot: o.dot });
    if (!o.dot && t.lock <= 0 && !(t.flag & STATUS.sleep)) t.mana = min(t.mmx, t.mana + min(38, raw * 0.01 + a * 0.035));
    if (src.vamp > 0 && !o.dot && src.alive && src !== t) this.heal(src, src, a * src.vamp / 100, { raw: 1, q: 1 }); for (const f of src.on.dealt) f(this, src, t, a, o);
    if (!o.link && this.links) for (const L of this.links) if (L.ids.includes(t.i)) for (const i of L.ids) if (i !== t.i) this.dmg(src, this.units[i], a * L.p, 't', { link: 1, dot: 1 });
    if (t.hp <= 0) this.fall(t, src); else this.low(t); return a;
  }
  low(t) { for (const q of t.on.low) if (!q.done && t.hp / t.mhp < q.at) { q.done = true; q.f(this, t); } }
  fall(t, src) {
    for (const q of t.on.low) if (!q.done && q.save) { q.done = true; t.hp = 1; q.f(this, t); return; }
    const side = this.th[t.team]; if (t.lives > 0) { t.lives--; this.rise(t, t.liveP); return; } if (side.second && !side.used && !t.def.foe) { side.used = true; this.rise(t, 50); return; }
    t.hp = 0; t.alive = false; this.occ[t.hex] = -1; t.fx.length = 0; t.flag = 0; t.castF = null; this.e({ k: 'die', u: t.i, src: src.i }); if (src.team !== t.team) for (const f of src.on.kill) f(this, src, t); if (this.links) for (const L of this.links) L.ids = L.ids.filter(i => i !== t.i);
  }
  rise(t, p) { t.hp = t.mhp * p / 100; t.fx = []; this.add(t, 'inv', 0, 1, { id: 'rise' }); this.fx('rise', { u: t.i }); }
  heal(src, t, a, o = {}) { if (!t.alive || a <= 0) return 0; if (!o.raw) a *= src.ap * (1 + src.m.heal / 100); a *= 1 - t.wound / 100; if (this.t > OVER) a *= max(0.1, 1 - (this.t - OVER) * 0.08); const q = min(a, t.mhp - t.hp); t.hp += q; src.s.heal += q; if (q > 1) this.e({ k: 'heal', u: t.i, a: q, q: o.q }); return q; }
  shield(src, t, a, d, o = {}) { if (!t.alive) return; if (!o.raw) a *= src.ap * (1 + src.m.heal / 100); const s = { v: a, t: d, end: o.end }; t.shs.push(s); this.shSum(t); src.s.heal += a; this.e({ k: 'shd', u: t.i, a }); return s; }
  shSum(t) { let v = 0; for (const s of t.shs) v += s.v; if (t.shs.some(s => s.v <= 0.5)) { const gone = t.shs.filter(s => s.v <= 0.5); t.shs = t.shs.filter(s => s.v > 0.5); for (const g of gone) g.end?.(this, t); } t.sh = v; }
  // 技能傷害：魔法吃法強，物理吃攻擊加成
  hurt(src, t, a, ty = 'm', o = {}) { return this.dmg(src, t, a * (ty === 'm' ? src.ap : src.adk), ty, { skill: 1, ...o }); }
  // ── 位移 ──
  put(u, hex) { if (this.occ[u.hex] === u.i) this.occ[u.hex] = -1; u.hex = hex; this.occ[hex] = u.i; u.moveT = 0; }
  leap(u, hex, dur, f, o = {}) { const h = this.occ[hex] < 0 || this.occ[hex] === u.i ? hex : this.free(hex); if (h < 0) { this.after(dur, () => f?.()); return; } const from = u.hex; this.put(u, h); u.busy = max(u.busy, dur); u.atkT = -1; this.e({ k: 'jump', u: u.i, from, to: h, dur, h: o.h ?? 1 }); if (f) this.after(dur, () => { if (u.alive) f(); }); }
  push(u, from, n = 1, t = 0.35) { if (!u.alive || u.flag & STATUS.cci) return; let h = u.hex; for (let i = 0; i < n; i++) { let b = -1, bd = wd(h, from); for (const q of NB[h]) if (this.occ[q] < 0 && wd(q, from) > bd + 0.2) { bd = wd(q, from); b = q; } if (b < 0) break; h = b; } if (h !== u.hex) { const f = u.hex; this.put(u, h); this.e({ k: 'jump', u: u.i, from: f, to: h, dur: t, h: 0.35, push: 1 }); } this.stun(u, t, { id: 'push' }); }
  pull(u, to, t = 0.4) { const h = this.free(to, 2); if (h >= 0 && wd(h, to) < wd(u.hex, to)) { const f = u.hex; this.put(u, h); this.e({ k: 'jump', u: u.i, from: f, to: h, dur: t, h: 0.3, push: 1 }); } this.stun(u, t, { id: 'push' }); }
  // 投射物：飛到了才生效；目標先倒下就落空
  shoot(u, t, p, hit, o = {}) { const d = max(0.5, wd(u.hex, t.hex)), dur = o.dur ?? max(0.12, d / (o.sp ?? 7.5)); this.e({ k: 'proj', p, from: u.i, to: t.i, dur, arc: o.arc ?? 0.25, sz: o.sz, hx: o.hx, ba: o.ba }); this.after(dur, () => { if (t.alive && !(t.flag & STATUS.unt && !o.sure)) hit(t); else o.miss?.(); }); }
  lob(u, hex, p, hit, o = {}) { const dur = o.dur ?? 0.55; this.e({ k: 'proj', p, from: u.i, hx: hex, dur, arc: o.arc ?? 1.4, sz: o.sz, drop: o.drop }); this.after(dur, hit); }
  // ── 普攻 ──
  strike(u, t, mult = 1, o = {}) {
    if (!t.alive) return; if (u.flag & STATUS.blind || t.m.dodge > 0 && this.r() * 100 < t.m.dodge) { this.e({ k: 'miss', u: t.i }); return; }
    const crit = this.r() * 100 < u.cr; if (!o.extra && u.lock <= 0) u.mana = min(u.mmx, u.mana + 10 + (u.m.mhit || 0)); const a = this.dmg(u, t, u.ad * mult, 'p', { atk: 1, crit });
    if (t.alive || a) { for (const f of u.on.hit) f(this, u, t, { crit, extra: o.extra, mult }); if (t.alive) for (const f of t.on.struck) f(this, t, u); }
  }
  // ── 每一步 ──
  step() {
    if (this.win !== null) return; this.t += DT; this.tick++; if (this.timers.length) { const due = this.timers.filter(x => x.t <= this.t); if (due.length) { this.timers = this.timers.filter(x => x.t > this.t); due.sort((a, b) => a.t - b.t); for (const d of due) d.f(); } }
    for (const f of this.ticks || []) f(this); const n = this.units.length, rev = this.tick & 1; for (let k = 0; k < n; k++) { const u = this.units[rev ? n - 1 - k : k]; if (u.alive) this.act(u); }
    const a = this.units.some(u => u.alive && u.team === 0 && !u.def.fish), b = this.units.some(u => u.alive && u.team === 1 && !u.def.fish); if (!a || !b || this.t >= LIMIT) { this.win = a && !b ? 0 : b && !a ? 1 : -1; this.e({ k: 'end', win: this.win }); }
  }
  act(u) {
    let dirty = false; for (const f of u.fx) { f.t -= DT; if (f.k === 'dot') { f.n += DT; if (f.n >= 0.5) { f.n -= 0.5; this.dmg(this.units[f.src] || u, u, f.v * 0.5, f.ty, { dot: 1 }); if (!u.alive) return; } } if (f.t <= 0) dirty = true; }
    if (dirty) { const ends = u.fx.filter(f => f.t <= 0 && f.end); u.fx = u.fx.filter(f => f.t > 0); this.calc(u); for (const f of ends) f.end(this, u); }
    if (u.shs.length) { let q = false; for (const s of u.shs) { s.t -= DT; if (s.t <= 0) { s.v = 0; q = true; } } if (q) this.shSum(u); }
    for (const k of u.on.tick) { k.n += DT; if (k.n >= k.e) { k.n -= k.e; k.f(this, u); if (!u.alive) return; } } if (u.m.mreg && u.lock <= 0) u.mana = min(u.mmx, u.mana + u.m.mreg * DT);
    if (u.lock > 0) u.lock -= DT; if (u.cd > 0) u.cd -= DT; if (u.moveT > 0) { u.moveT -= DT; if (u.moveT > 0) return; }
    if (u.busy > 0) { u.busy -= DT; if (u.castF && u.busy <= u.castT) { const f = u.castF; u.castF = null; f(); } return; } if (u.flag & HARD) { u.atkT = -1; return; }
    if (u.atkT >= 0) { u.atkT -= DT; if (u.atkT <= 0) { u.atkT = -1; this.hitNow(u); } return; }
    if (u.mana >= u.mmx && !(u.flag & STATUS.sil) && SKILLS[u.id]) { const t = this.target(u); if (t) { this.cast(u, t); return; } }
    // 找目標：被嘲諷的先打嘲諷者；射程內有原本的目標就繼續打
    let t = u.taunt >= 0 && this.ok(this.units[u.taunt]) ? this.units[u.taunt] : null; const forced = !!t; if (!t) { t = this.units[u.tgt]; if (!t || !this.ok(t) || dist(u.hex, t.hex) > u.b.r) { const q = this.nearest(u); t = q && dist(u.hex, q.hex) <= u.b.r ? q : t && this.ok(t) ? t : q; } } if (!t) return; u.tgt = t.i;
    if (dist(u.hex, t.hex) <= u.b.r) { if (u.cd <= 0 && u.b.ad > 0) { const iv = 1 / u.as; u.cd = iv; u.atkDur = min(0.55, iv); u.atkT = min(0.24, iv * 0.38); u.n++; this.e({ k: 'atk', u: u.i, t: t.i, dur: u.atkDur, m: u.b.r < 2 }); } return; }
    if (u.flag & STATUS.root || u.def.fish === 1 && !u.b.ad) return; const h = this.path(u, forced ? t : null); if (h >= 0) { const dur = 0.42 / u.ms; this.e({ k: 'mv', u: u.i, from: u.hex, to: h, dur }); this.put(u, h); u.moveT = dur; u.moveD = dur; }
  }
  hitNow(u) { const t = this.units[u.tgt]; if (!t || !this.ok(t) || dist(u.hex, t.hex) > u.b.r + 1) { u.cd = min(u.cd, 0.1); return; } if (u.b.r >= 2) this.shoot(u, t, u.def.p || 'treat', x => this.strike(u, x), { sp: 9, ba: 1 }); else this.strike(u, t); if (u.on.also) for (const f of u.on.also) f(this, u, t); }
  path(u, only) { // 往外擴散找最近的、打得到人的空格
    const { q, pv, occ } = this, fs = only ? [only] : this.foes(u); if (!fs.length) return -1; pv.fill(-2); let a = 0, b = 0; q[b++] = u.hex; pv[u.hex] = -1; let best = -1, bd = 99;
    while (a < b) { const h = q[a++]; for (const x of fs) if (DIST[h * CELLS + x.hex] <= u.b.r) { let c = h; while (pv[c] !== u.hex && pv[c] >= 0) c = pv[c]; return c === u.hex ? -1 : c; } const nb = NB[h]; for (let k = 0; k < nb.length; k++) { const c = nb[k]; if (pv[c] === -2 && occ[c] < 0) { pv[c] = h; q[b++] = c; } } }
    const t = only || this.nearest(u); for (const c of NB[u.hex]) if (occ[c] < 0) { const d = wd(c, t.hex); if (d < bd) { bd = d; best = c; } } return best >= 0 && bd < wd(u.hex, t.hex) - 0.1 ? best : -1;
  }
  cast(u, t) {
    u.mana = 0; u.lock = 1; u.tgt = t.i; u.busy = 0.55; u.castT = 0.25; u.casts = (u.casts || 0) + 1; this.e({ k: 'cast', u: u.i, t: t.i, n: u.def.skill }); const k = u.star - 1, v = {}; for (const q in u.def.v) v[q] = u.def.v[q][k] ?? u.def.v[q];
    for (const x of this.foes(u)) if (x.zap && dist(x.hex, u.hex) <= 2) this.dmg(x, u, 140, 'm', {}); if (!u.alive) return;
    u.castF = () => { const q = this.ok(t) ? t : this.target(u); if (!q && !SKILLS[u.id].self) return; SKILLS[u.id].f(this, u, q || u, v); if (u.m.refund) { u.mana = min(u.mmx - 1, u.mana + u.m.refund); } for (const f of u.on.cast) f(this, u); };
  }
  run() { while (this.win === null) this.step(); return this; }
  // 戰後給畫面看的統計
  stats() { return this.units.filter(u => !u.def.fish).map(u => ({ uid: u.uid, id: u.id, team: u.team, star: u.star, items: u.items, p: u.s.p, m: u.s.m, t: u.s.t, tank: u.s.tank, heal: u.s.heal, alive: u.alive })); }
}
