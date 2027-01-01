// 房間：誰在、誰主持、下到第幾回合。純邏輯，不碰畫面；時間從外面拿，測試時可以快轉。
//
// 做法：房裡有一個人主持（lead）。每回合他把整局狀況廣播出去，大家在自己手機上買貓擺陣，
// 改了什麼就送給全房（別人看得到你在動）；全部準備好或時間到，主持的人公布開打前的盤面，
// 每支手機用同一組亂數各自演出戰鬥，結果一定相同。主持的人斷線，下一個人拿著同一份狀況接手。
import { Match, AUG_AT, PICK_AT, wildOf } from '../game/match.js';
import { adopt, recount, tidyUp } from '../game/online.js';
import { CAT } from '../data/cats.js';
import { randId } from './channel.js';

export const SEATS = 8, OPT = { fill: 1, lv: 1, time: 45, spd: 2, pub: 0 }; // 補電腦、電腦強度、擺陣秒數（0 不限時）、戰鬥速度、公開
export const EMOTES = 8;
const BEAT = 3800, QUIET = 13000, LOST = 11000, TURN = 2500, AWAY = 150000, LATE = 60000; // 報平安、多久沒聲音算斷線、主持人斷線多久換人、依序接手、斷多久由電腦代打、大廳裡斷多久移出名單
export const cleanName = s => [...String(s ?? '').normalize('NFC').replace(/[\p{C}\p{Z}\s]+/gu, ' ').trim()].slice(0, 8).join('').trim();
const PLAY = p => p === 'plan' || p === 'fight', cleanFace = f => typeof f === 'string' && Object.hasOwn(CAT, f) ? f : 'pingan', clone = o => JSON.parse(JSON.stringify(o));
const cleanOpt = o => ({ fill: o?.fill ? 1 : 0, lv: [0, 1, 2].includes(o?.lv) ? o.lv : 1, time: [0, 30, 45, 75].includes(o?.time) ? o.time : 45, spd: [1, 2, 3].includes(o?.spd) ? o.spd : 2, pub: o?.pub ? 1 : 0 });
const cleanList = l => (Array.isArray(l) ? l : []).slice(0, SEATS).filter(a => typeof a?.id === 'string').map(a => ({ id: a.id, n: cleanName(a.n) || '路過的貓', face: cleanFace(a.face), on: a.on ? 1 : 0, seat: Number.isInteger(a.seat) ? a.seat : -1, away: a.away ? 1 : 0, left: a.left ? 1 : 0, b: a.b ? 1 : 0 }));

export class Room {
  // ch 頻道、id 我的代號、ver 規則版本（不同就不能一起玩）、on(事件, 內容) 通知畫面
  constructor({ ch, id, n, face, ver = '', now = Date.now, on = () => { } }) {
    Object.assign(this, { ch, id, ver, now, on_: on }); this.me = { n: cleanName(n) || '路過的貓', face: cleanFace(face) }; this.list = []; this.opt = { ...OPT }; this.term = this.rev = 0; this.host = ''; this.ph = 'idle'; this.gid = ''; this.rd = -1; this.st = this.H = this.mine = this.past = null; this.dead = this.t0 = this.cap = this.nx = this.c = 0; this.got = {}; this.fin = new Set(); this.need = []; this.ban = new Set(); this.busy = 0; this.snap = null; this.his = {}; this.want = '';
    const t = now(); this.hostAt = this.t1 = this.tk = t; this.sent = this.hold = this.asked = this.behind = 0; ch.onmsg = m => this.rx(m); ch.ondup = () => this.quit('dup');
  }
  get lead() { return this.host === this.id; }
  get seat() { return this.seatOf(this.id); }
  seatOf(id) { return this.playing ? this.st.players.findIndex(p => p.id === id) : this.who(id)?.seat ?? -1; } // 對局中以盤面上的名字為準
  get playing() { return PLAY(this.ph); }
  who(id) { return this.list.find(a => a.id === id); }
  at(seat) { return seat < 0 ? undefined : this.list.find(a => a.seat === seat); }
  left() { return this.ph === 'plan' && this.dead ? Math.max(0, this.dead - this.now()) : null; } // 擺陣還剩幾毫秒
  tx(k, o) { if (this.ph === 'off') return; this.sent = this.now(); this.ch.send({ k, ...o }); }
  quit(why) { if (this.ph === 'off') return; this.ph = 'off'; this.on_('no', why); }

  // ── 進出房間 ──
  create() { this.term = 1; this.host = this.id; this.ph = 'lobby'; this.list = [{ id: this.id, ...this.me, on: 1, seat: -1, at: this.now() }]; this.tell(); }
  // snap 是重新整理前存下來的進度：先問有沒有人在主持，沒人回答就自己接著主持
  join(snap) { this.ph = 'join'; this.t1 = this.now(); this.snap = snap || null; this.hello(); }
  hello() { this.tx('hi', { v: this.ver, ...this.me }); }
  rename(n, face) { this.me = { n: cleanName(n) || this.me.n, face: cleanFace(face) }; const a = this.who(this.id); if (a) Object.assign(a, this.me); if (this.lead) this.tell(); else if (this.ph !== 'join') this.hello(); }
  set(o) { if (this.lead) { this.opt = cleanOpt({ ...this.opt, ...o }); this.tell(); } }
  kick(id) { if (!this.lead || id === this.id || this.playing) return; this.ban.add(id); this.tx('no', { to: id, why: 'kick' }); this.list = this.list.filter(a => a.id !== id); this.tell(); }
  leave() { this.tx('bye'); this.ph = 'off'; }
  emote(e) { this.tx('emo', { e }); this.on_('emo', this.who(this.id), e); }
  setBusy(b) { b = b ? 1 : 0; if (b === this.busy) return; this.busy = b; const a = this.who(this.id); if (a) a.b = b; if (this.lead) this.tell(); else this.beat(); } // 還在看結算
  dump() { if (!this.playing && this.snap) return this.snap; return clone({ lead: this.lead, term: this.term, list: this.list, opt: this.opt, ph: this.ph, gid: this.gid, rd: this.rd, st: this.ph === 'plan' && this.H ? this.H.save() : this.st, left: this.left(), el: this.now() - this.t0, mine: this.mine, t: this.now() }); }
  resume(s) { // 沒人主持了，用存下來的進度自己主持
    const t = this.now(); this.term = s.term + 1; this.rev = 0; this.host = this.id; this.list = cleanList(s.list).map(a => ({ ...a, at: t })); this.opt = cleanOpt(s.opt); this.ph = 'lobby'; let a = this.who(this.id); if (!a) { a = { id: this.id, seat: -1, at: t }; this.list.push(a); } Object.assign(a, this.me, { on: 1, away: 0, left: 0 }); if (!this.revive(s)) { for (const x of this.list) x.seat = -1; this.tell(); return; } this.rebuild(); this.tell(); this.show();
  }
  revive(s) { // 從存檔裡把打到一半的那一局拿回來
    this.snap = null; if (!PLAY(s?.ph) || !s.st) return false; const t = this.now(), gap = t - s.t; this.ph = s.ph; this.gid = s.gid; this.rd = s.rd; this.st = s.st; this.dead = s.left === null ? 0 : t + Math.max(8000, s.left - gap); this.t0 = t - (s.el + gap); this.fin = new Set(); this.mine = null; const i = this.seat; this.got = i >= 0 && s.mine?.g === this.gid && s.mine.d === this.rd ? { [i]: { ...s.mine, s: '' } } : {}; return true;
  }

  // ── 主持 ──
  tell(beat) { if (!beat) this.rev++; this.tx('room', { t: this.term, r: this.rev, l: this.list.map(({ at, bye, ...a }) => a), o: this.opt, p: this.ph, g: this.gid, d: this.rd, w: this.want || undefined }); if (!beat) this.on_('room'); }
  start() {
    if (!this.lead || this.ph !== 'lobby') return false; const l = this.list.filter(a => a.on), size = this.opt.fill ? SEATS : l.length; if (size < 2) return false;
    for (const a of this.list) { a.seat = l.indexOf(a); a.away = a.left = 0; } this.want = ''; this.gid = randId(6); this.past = null; this.H = new Match({ humans: l.map(({ id, n, face }) => ({ id, n, face })), size, level: this.opt.lv }); this.plan(); return true;
  }
  plan() { const H = this.H, k = H.name().join('-'), t = this.now(); this.ph = 'plan'; this.rd = H.round; this.got = {}; this.mine = null; this.t1 = t; this.nx = 0; this.dead = this.opt.time ? t + 1000 * (this.opt.time + (H.round ? 0 : 20) + (AUG_AT.includes(k) || PICK_AT.includes(k) ? 15 : 0)) : 0; this.st = H.save(); this.tell(); this.sendPlan(); this.on_('plan', {}); }
  sendPlan(to) { this.tx('plan', { t: this.term, g: this.gid, d: this.rd, left: this.dead ? Math.max(1, this.dead - this.now()) : 0, st: this.H.save(), ok: Object.keys(this.got).filter(s => this.got[s].ok).map(Number), to }); }
  sendFight(to) { this.tx('fight', { t: this.term, g: this.gid, d: this.rd, el: this.now() - this.t0, st: this.st, to }); }
  open() { const H = this.H; for (const p of H.alive()) if (!p.clan && !p.ai) tidyUp(H, p); recount(H); this.ph = 'fight'; this.t0 = this.now(); this.st = H.save(); this.fin = new Set(); this.tell(); this.sendFight(); this.calc(); this.on_('fight'); }
  // 先把這回合全部算完：知道最慢的一場要演多久，也準備好下一回合。真人都出局了就一路算到底
  calc() {
    const H = this.H, man = p => p.hp > 0 && !p.clan && !p.ai; this.need = H.players.filter(man).map(p => p.i); this.wild = !!wildOf(H.round); this.nx = 0; H.fight(-1); let mt = 0; for (const f of H.fights) if (this.need.includes(f.a) || !f.ghost && this.need.includes(f.foe)) mt = Math.max(mt, f.bt.t);
    H.settle(); for (let k = 0; k < 60 && H.alive().length > 1 && !H.players.some(man); k++) { H.round++; H.begin(); H.fight(-1); H.settle(); } this.cap = this.t0 + mt / this.opt.spd * 1300 + 8000;
  }
  next() { const H = this.H; if (!H.over) { H.next(); this.plan(); return; } const st = H.save(); this.past = { g: this.gid, st }; this.tx('over', { t: this.term, g: this.gid, st }); this.reset(); this.tell(); this.on_('over', st); }
  reset() { this.want = ''; this.ph = 'lobby'; this.H = this.st = this.mine = null; this.got = {}; this.rd = -1; for (const a of this.list) { a.seat = -1; a.away = a.left = 0; } }
  // 時候到了沒：全部準備好或時間到就開打；全部看完就下一回合
  due(t = this.now()) {
    if (!this.lead || !this.H || t < this.hold || t - this.ch.echo > 4800) return; const here = s => { const a = this.at(s); return a && a.on && !a.away; };
    if (this.ph === 'plan') { const l = this.H.players.filter(p => p.hp > 0 && !p.clan && !p.ai && here(p.i)).map(p => this.got[p.i] || {}); if (l.length && l.every(g => g.ok) || (this.dead ? t > this.dead + (l.every(g => g.fin) ? 0 : 2600) : !l.length && t - this.t1 > 15000)) this.open(); }
    else if (this.ph === 'fight') { const l = this.need.filter(here); if (l.length && l.every(s => this.fin.has(s))) this.nx ||= t + (this.wild ? 3200 : 2400); if (this.nx && t >= this.nx || t > this.cap) this.next(); }
  }
  catchUp(to) { if (this.ph === 'plan') this.sendPlan(to); else if (this.ph === 'fight') this.sendFight(to); }
  // 有人離開：對局中由電腦接手，不然就直接移出名單
  part(a) { const p = a.seat >= 0 && this.H?.players[a.seat]; if (p && p.hp > 0) { a.on = 0; a.away = a.left = 1; p.ai = true; } else this.list = this.list.filter(x => x !== a); this.tell(); }
  // 主持的人不見了：名單上最前面、還在線的人接手
  take() { const old = this.who(this.host); this.term++; this.rev = 0; this.host = this.id; const a = this.who(this.id); if (a) { a.on = 1; a.at = this.now(); } const cut = !this.playing && PLAY(this.his.p); let now = 0; if (cut) { if (this.snap?.gid === this.his.g) now = this.revive(this.snap); if (!now) { this.want = this.his.g; this.wantT = this.now(); } } if (this.playing) this.rebuild(); if (old) { old.on = 0; if (old.bye) this.part(old); } this.tell(); if (this.playing) this.catchUp(); this.on_('lead', { me: 1, old }); if (now) this.show(); }
  rebuild() { const t = this.now(); this.H = new Match({ load: clone(this.st) }); for (const a of this.list) if (a.away && a.seat >= 0) this.H.players[a.seat].ai = true; if (this.ph === 'plan') { for (const s in this.got) if (this.got[s].p) adopt(this.H, +s, this.got[s].p); if (this.dead) this.dead = Math.max(this.dead, t + 6000); this.t1 = t; } else { this.calc(); this.cap = Math.max(this.cap, t + 5000); } }
  show() { if (this.ph === 'plan') this.on_('plan', {}); else if (this.ph === 'fight') this.on_('fight'); }

  // ── 我這一家 ──
  push(p, ok, fin) { if (this.ph !== 'plan' || this.seat < 0) return; this.mine = { g: this.gid, d: this.rd, c: ++this.c, p, ok: ok ? 1 : 0, fin: fin ? 1 : 0 }; this.tx('me', this.mine); this.put(this.seat, { ...this.mine, s: this.ch.s }); this.due(); }
  done() { if (this.ph !== 'fight' || this.seat < 0 || this.fin.has(this.seat)) return; this.fin.add(this.seat); this.tx('done', { g: this.gid, d: this.rd }); this.on_('fin'); this.due(); }
  put(s, m) { const g = this.got[s]; if (g && g.s === m.s && m.c <= g.c) return; if (this.lead && !adopt(this.H, s, m.p)) return; this.got[s] = { s: m.s, c: m.c, p: m.p, ok: m.ok, fin: m.fin }; this.on_('peer', s); }
  beat() { this.tx('hb', { g: this.gid, d: this.rd, p: this.ph, b: this.busy, ...(this.mine ? { c: this.mine.c } : null), ...(this.ph === 'fight' && this.fin.has(this.seat) ? { z: 1 } : null) }); }

  // ── 收訊 ──
  rx(m) {
    if (this.ph === 'off' || this.ph === 'idle') return; const t = this.now(), a = this.who(m.f); this.pulse(t); if (a) { a.at = t; if (this.lead && m.k !== 'bye' && m.k !== 'hi' && (!a.on || a.away && !a.left)) { a.on = 1; if (a.away) { a.away = 0; if (this.H && a.seat >= 0) this.H.players[a.seat].ai = false; } this.tell(); } }
    if (!m.to || m.to === this.id) this['r_' + m.k]?.(m, a, t); if (this.lead) this.due();
  }
  // 聽誰的：任期大的；同一任期有兩個人主持時，代號小的
  boss(m, t) { if (!(m.t >= this.term) || m.t === this.term && this.host && m.f !== this.host && m.f > this.host) { if (this.lead && m.k === 'room' && t - this.sent > 800) this.tell(1); return false; } const sw = this.host && this.host !== m.f, old = this.who(this.host); if (this.lead) this.H = null; if (sw || m.t !== this.term) this.rev = 0; this.term = m.t; this.host = m.f; this.hostAt = t; if (sw) this.on_('lead', { old, by: m.f }); return true; }
  r_hi(m, a, t) {
    if (!this.lead) return; const no = why => this.tx('no', { to: m.f, why }); if (m.v !== this.ver) return no('ver'); if (this.ban.has(m.f)) return no('kick');
    if (a) { a.n = cleanName(m.n) || a.n; a.face = cleanFace(m.face); a.on = 1; a.away = a.left = 0; if (this.H && a.seat >= 0) this.H.players[a.seat].ai = false; } else { if (this.list.length >= SEATS) return no('full'); a = { id: m.f, n: cleanName(m.n) || '路過的貓', face: cleanFace(m.face), on: 1, seat: -1, at: t }; this.list.push(a); } this.tell(); this.catchUp(m.f);
  }
  r_room(m, _, t) {
    if (!this.boss(m, t) || m.r < this.rev) return; this.rev = m.r; const at = new Map(this.list.map(a => [a.id, a.at])), l = cleanList(m.l); if (!l.some(a => a.id === this.id)) { this.peek = l; if (this.ph !== 'join') { this.ph = 'join'; this.t1 = t; } if (t - this.sent > 1200) this.hello(); this.on_('room'); return; }
    this.list = l.map(a => ({ ...a, at: a.on ? t : at.get(a.id) ?? t })); this.opt = cleanOpt(m.o); this.his = { g: m.g, d: m.d, p: m.p }; if (this.ph === 'join') { this.ph = 'lobby'; this.on_('in'); }
    // 進度和主持的人不一樣：落後就要一份，超前就給他一份
    if (m.w) { const s = this.playing && this.gid === m.w ? this.dump() : this.snap?.gid === m.w ? this.snap : null; if (s?.st && t - this.asked > 1500) { this.asked = t; this.tx('have', { g: m.w, d: s.rd, p: s.ph, st: s.st, left: s.left || 0, el: s.el + t - s.t }); } this.on_('room'); return; }
    const P = p => p === 'fight' ? 1 : 0, mine = this.playing, his = PLAY(m.p); let gap = 0; if (!his) this.snap = null; if (!mine && !his) { } else if (mine && his && m.g === this.gid) gap = Math.sign((m.d - this.rd) * 2 + P(m.p) - P(this.ph)); else gap = 1;
    if (!gap) this.behind = 0; else if (!this.behind) this.behind = t; else if (t - this.behind > 1200 && t - this.asked > 2500) { this.asked = t; if (gap > 0) this.tx('sync', { g: this.gid, d: this.rd, p: this.ph }); else this.tx('have', { g: this.gid, d: this.rd, p: this.ph, st: this.st, left: this.left() || 0, el: t - this.t0 }); } this.on_('room');
  }
  r_sync(m) { if (!this.lead) return; if (this.playing) this.catchUp(m.f); else this.tx('over', { t: this.term, g: m.g, st: this.past?.g === m.g ? this.past.st : null, to: m.f }); }
  r_have(m, a, t) { if (!this.lead || !m.st || (this.playing ? m.g !== this.gid || (m.d - this.rd) * 2 + (m.p === 'fight' ? 1 : 0) - (this.ph === 'fight' ? 1 : 0) <= 0 : !this.want || m.g !== this.want)) return; this.want = ''; this.gid = m.g; this.rd = m.d; this.ph = m.p === 'fight' ? 'fight' : 'plan'; this.st = m.st; this.got = {}; this.mine = null; this.fin = new Set(); this.dead = this.opt.time ? t + Math.max(8000, +m.left || 0) : 0; this.t0 = t - (+m.el || 0); this.rebuild(); this.catchUp(); this.tell(); this.show(); }
  r_plan(m, _, t) {
    if (!this.boss(m, t) || this.ph === 'join' && !m.to) return; const old = this.gid === m.g && this.playing; if (old && (m.d < this.rd || m.d === this.rd && this.ph === 'fight')) return; const same = old && m.d === this.rd; this.gid = m.g; this.rd = m.d; this.ph = 'plan'; this.st = m.st; this.dead = m.left ? t + m.left : 0; this.behind = 0; this.snap = null; if (!same) { this.got = {}; this.mine = null; this.fin = new Set(); }
    const me = this.seat; for (const s of m.ok || []) if (s !== me) this.got[s] = { ...this.got[s], ok: 1 }; this.on_('plan', { same }); if (same && this.mine) this.tx('me', this.mine);
  }
  r_fight(m, _, t) { if (!this.boss(m, t) || this.ph === 'join' && !m.to) return; if (this.gid === m.g && this.playing && (m.d < this.rd || m.d === this.rd && this.ph === 'fight')) return; this.gid = m.g; this.rd = m.d; this.ph = 'fight'; this.st = m.st; this.t0 = t - (+m.el || 0); this.behind = 0; this.fin = new Set(); this.snap = null; this.on_('fight'); }
  r_over(m, _, t) { if (!this.boss(m, t) || !this.playing || m.g !== this.gid) return; this.reset(); this.on_('over', m.st); }
  r_me(m) { if (m.g !== this.gid || m.d !== this.rd || this.ph !== 'plan' || !m.p) return; const s = this.seatOf(m.f); if (s >= 0) this.put(s, m); }
  r_done(m) { if (m.g !== this.gid || m.d !== this.rd || this.ph !== 'fight') return; const s = this.seatOf(m.f); if (s < 0 || this.fin.has(s)) return; this.fin.add(s); this.on_('fin'); }
  r_hb(m, a) { if (!a) return; if (this.lead && !!a.b !== !!m.b) { a.b = m.b ? 1 : 0; this.tell(); } if (!this.playing || m.g !== this.gid || m.d !== this.rd || m.p !== this.ph) return; if (m.z) this.r_done(m); else if (this.lead && this.ph === 'plan' && m.c && m.c !== this.got[this.seatOf(m.f)]?.c) this.tx('ask', { to: m.f }); }
  r_ask() { if (this.mine && this.ph === 'plan') this.tx('me', this.mine); }
  r_emo(m, a) { if (a && Number.isInteger(m.e) && m.e >= 0 && m.e < EMOTES) this.on_('emo', a, m.e); }
  r_bye(m, a, t) { if (!a) return; if (this.lead) this.part(a); else if (m.f === this.host) { a.on = 0; a.bye = 1; this.hostAt = t - LOST; } }
  r_no(m) { if (m.to === this.id && (this.ph === 'join' || m.f === this.host)) this.quit(m.why); }

  // ── 每隔不到半秒叫一次 ──
  tick() {
    if (this.ph === 'off' || this.ph === 'idle') return; const t = this.now(); this.pulse(t);
    if (this.ph === 'join') { if (this.snap && this.ch.up && t - this.t1 > (this.snap.lead ? 3000 : 14000)) { this.resume(this.snap); return; } if (t - this.sent > (t - this.t1 < 8000 ? 1300 : 2600)) this.hello(); return; }
    if (this.lead) {
      let ch = 0; for (const a of [...this.list]) { if (a.id === this.id) { a.at = t; continue; } const q = t - a.at; if (a.on && q > QUIET) { a.on = 0; ch = 1; } if (!a.on && q > (this.playing && a.seat >= 0 ? AWAY : LATE) && !a.away) { ch = 1; const p = a.seat >= 0 && this.H?.players[a.seat]; if (p && p.hp > 0) { a.away = 1; p.ai = true; } else this.list = this.list.filter(x => x !== a); } }
      if (this.want && t - this.wantT > 20000) { this.want = ''; for (const a of this.list) a.seat = -1; ch = 1; } if (ch) this.tell(); else if (t - this.sent > BEAT) this.tell(1); this.due(t); return;
    }
    if (t - this.sent > BEAT) this.beat(); const i = this.list.filter(a => a.on && a.id !== this.host).findIndex(a => a.id === this.id); if (i >= 0 && t > this.hold && t - this.hostAt > LOST + i * TURN && this.ch.ok(t)) this.take();
  }
  pulse(t) { if (t - this.tk > 6000) this.wake(t); this.tk = t; } // 隔太久沒動靜，表示手機剛從背景回來
  // 先聽聽看有沒有人接手了，別急著動作
  wake(t = this.now()) { this.hold = t + 3000; this.hostAt = Math.max(this.hostAt, t - LOST + 6000); for (const a of this.list) a.at = Math.max(a.at, t - QUIET + 6000); this.tk = t; this.ch.relay?.kick?.(); if (this.ph === 'off') return; if (this.lead) this.tell(1); else this.hello(); }
}
