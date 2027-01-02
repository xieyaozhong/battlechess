// 一整局：8 個貓幫、商店、經濟、升星、配對、扣地盤值。純資料，可存檔，畫面與模擬共用。
// 單機是 0 號玩家對 7 個電腦；連線時前面幾個位子是真人（net = 1，見 net/room.js）。
import { rng } from '../sim/rng.js';
import { Battle } from '../sim/battle.js';
import { CATS, CAT, BY_COST } from '../data/cats.js';
import { TRAITS, ORIGINS, countTraits } from '../data/traits.js';
import { ITEMS, PARTS, FULL, recipe, isPart } from '../data/items.js';
import { AUGS, AUG, badgeAug } from '../data/augs.js';
import { aiPlan, LV } from './ai.js';

export const BENCH = 24, SLOTS = 9, MAXLV = 9; // 位置 0~23 是棋盤，24~32 是板凳
export const ODDS = [null, [100, 0, 0, 0, 0], [100, 0, 0, 0, 0], [72, 28, 0, 0, 0], [50, 35, 15, 0, 0], [38, 34, 24, 4, 0], [26, 36, 30, 8, 0], [18, 28, 36, 16, 2], [14, 20, 34, 26, 6], [9, 14, 28, 32, 17]];
export const XP = [0, 0, 2, 6, 10, 18, 30, 44, 60, 1e9], POOL = [0, 24, 20, 16, 11, 9];
export const CLANS = { night: { n: '夜市幫', boss: 'daju' }, temple: { n: '廟口幫', boss: 'menshen' }, harbor: { n: '漁港幫', boss: 'chuanzhang' }, mansion: { n: '豪宅幫', boss: 'gongjue' }, village: { n: '眷村幫', boss: 'lianzhang' }, books: { n: '書店幫', boss: 'jiuming' }, wild: { n: '深山幫', boss: 'shihu' } };
const LOSE = [0, 0, 4, 7, 11, 16, 22, 28, 34];
// 野外回合：[動物, 數量] 與掉落 [材料數, 小魚乾, 成品數]
const WILDS = { '1-1': [[['sparrow', 2]], [1, 1, 0]], '1-2': [[['mouse', 2], ['sparrow', 1]], [1, 2, 0]], '1-3': [[['goose', 2], ['mouse', 1]], [1, 2, 0]], '2-5': [[['dog', 3], ['mouse', 2]], [2, 3, 0]], '3-5': [[['cobra', 1], ['monkey', 2]], [3, 3, 0]], '4-5': [[['eagle', 1], ['dog', 2], ['monkey', 1]], [3, 4, 0]], '5-5': [[['bear', 1], ['monkey', 2]], [2, 5, 1]], '6-5': [[['bear', 1], ['eagle', 1], ['cobra', 1]], [2, 6, 1]] };
export const roundName = r => r < 3 ? [1, r + 1] : [2 + Math.floor((r - 3) / 5), 1 + (r - 3) % 5];
export const wildOf = r => { const [s, n] = roundName(r), k = s + '-' + n; return WILDS[k] || (n === 5 && s > 6 ? WILDS['6-5'] : null); };
export const AUG_AT = ['2-1', '3-1', '4-1'], PICK_AT = ['2-3', '3-3', '4-3', '5-3', '6-3'];

export class Match {
  constructor(o = {}) { if (o.load) { Object.assign(this, o.load); this.r = rng(1); this.r.set(this.rs); return; } this.v = 1; this.seed = o.seed ?? (Math.random() * 1e9 | 0); this.r = rng(this.seed); this.level = o.level ?? 1; this.round = 0; this.uid = 1; this.over = false; this.pool = {}; for (const c of CATS) this.pool[c.id] = POOL[c.c]; const cl = this.r.shuffle([...ORIGINS]), hs = o.humans, H = hs ? hs.length : 1, N = hs ? Math.max(H, o.size || 8) : 8; if (hs) this.net = 1;
    // th 是真人自家的花色（地板、頭像外框），挑沒有電腦在用的貓幫；八個人時剩一個人用綠色
    this.players = Array.from({ length: N }, (_, i) => ({ i, ai: i >= H || !hs && o.human === false, clan: i >= H ? cl[i - H] : null, ...(hs && i < H ? { id: hs[i].id, face: hs[i].face, th: cl[N - H + i] || null } : null), n: i >= H ? CLANS[cl[i - H]].n : hs ? hs[i].n : o.name || '你', hp: 100, gold: 4, lv: 2, xp: 0, win: 0, lose: 0, units: [], items: [], augs: [], shop: [], lock: false, free: 0, place: 0, last: [], tot: 0, wins: 0, style: this.r(), choose: [] })); if (o.cfg) this.players[0].cfg = o.cfg; if (!hs && this.players[0].ai) { this.players[0].clan = this.r.pick(ORIGINS); this.players[0].n = '電腦'; } this.stat = { bought: {}, dmg: 0 }; this.begin(); }
  save() { this.rs = this.r.state(); const { r, fights, ...o } = this; return JSON.parse(JSON.stringify(o)); }
  get me() { return this.players[0]; }
  name() { return roundName(this.round); }
  alive() { return this.players.filter(p => p.hp > 0); }
  // ── 回合開始 ──
  begin() {
    const [st, n] = this.name(), k = st + '-' + n; for (const p of this.alive()) {
      if (this.round > 0) { const b = this.income(p); p.gold += p.clan ? Math.round(b.sum * (p.cfg || LV[this.level]).pay) : b.sum; this.addXp(p, 2); } p.free = p.augs.includes('reroll5') ? 1 : 0; if (!p.lock) this.roll(p); p.lock = false; p.choose = [];
      if (AUG_AT.includes(k)) p.choose.push({ k: 'aug', o: this.augOpts(p, AUG_AT.indexOf(k)), re: 1 }); if (PICK_AT.includes(k)) p.choose.push({ k: 'pick', o: this.pickOpts(p, st) });
    }
    this.pair(); this.phase = 'plan'; for (const p of this.alive()) if (p.ai) aiPlan(this, p);
  }
  income(p) { const cap = p.augs.includes('rich') ? 10 : p.augs.includes('interest') ? 7 : 5, base = this.round < 3 ? 4 : 5, it = Math.min(cap, Math.floor(p.gold / 10)), s = Math.max(p.win, p.lose); let sk = s >= 5 ? 3 : s >= 4 ? 2 : s >= 2 ? 1 : 0; if (p.augs.includes('streak')) sk *= 2; return { base, it, sk, sum: base + it + sk }; }
  // ── 商店 ──
  draw(lv) { const o = ODDS[lv]; let x = this.r() * 100, c = 0; while (c < 4 && x >= o[c]) { x -= o[c]; c++; } for (let k = 0; k < 5; k++) { const list = BY_COST[(c + 5 - k) % 5]; let n = 0; for (const q of list) n += this.pool[q.id]; if (!n || !o[(c + 5 - k) % 5]) continue; let y = this.r() * n; for (const q of list) { y -= this.pool[q.id]; if (y < 0) return q.id; } } return null; }
  roll(p) { for (const id of p.shop) if (id) this.pool[id]++; p.shop = []; for (let i = 0; i < 5; i++) { const id = this.draw(p.lv); if (id) this.pool[id]--; p.shop.push(id); } }
  reroll(p) { if (p.free > 0) p.free--; else { if (p.gold < 2) return false; p.gold -= 2; } this.roll(p); p.lock = false; return true; }
  buyXp(p) { if (p.gold < 4 || p.lv >= MAXLV) return false; p.gold -= 4; this.addXp(p, 4); return true; }
  addXp(p, n) { if (p.lv >= MAXLV) return; p.xp += n; while (p.lv < MAXLV && p.xp >= XP[p.lv]) { p.xp -= XP[p.lv]; p.lv++; } if (p.lv >= MAXLV) p.xp = 0; }
  cap(p) { return p.lv + (p.augs.includes('plus1') ? 1 : 0); }
  board(p) { return p.units.filter(u => u.pos < BENCH); }
  bench(p) { return p.units.filter(u => u.pos >= BENCH); }
  at(p, pos) { return p.units.find(u => u.pos === pos); }
  slot(p) { for (let i = BENCH; i < BENCH + SLOTS; i++) if (!this.at(p, i)) return i; return -1; }
  copies(p, id, star) { return p.units.filter(u => u.id === id && u.star === star).length; }
  price(id, star) { return CAT[id].c * 3 ** (star - 1); }
  canBuy(p, i) { const id = p.shop[i]; return !!id && p.gold >= CAT[id].c && (this.slot(p) >= 0 || this.copies(p, id, 1) >= 2); }
  buy(p, i) { if (!this.canBuy(p, i)) return null; const id = p.shop[i]; p.shop[i] = null; p.gold -= CAT[id].c; if (!p.ai) this.stat.bought[id] = (this.stat.bought[id] || 0) + 1; return this.give(p, id, 1); }
  // 得到一隻貓；滿三隻自動合成。回傳 {u, merges}
  give(p, id, star = 1, items = []) {
    let pos = this.slot(p); const u = { uid: this.uid++, id, star, items, pos: pos < 0 ? 99 : pos }; p.units.push(u); const merges = []; let cur = u;
    for (let s = star; s < 3; s++) { const g = p.units.filter(x => x.id === id && x.star === s); if (g.length < 3) break; g.sort((a, b) => (a.pos >= BENCH) - (b.pos >= BENCH) || b.items.length - a.items.length || a.uid - b.uid); const [keep, ...rest] = g.slice(0, 3); merges.push({ keep: keep.uid, from: rest.map(x => ({ uid: x.uid, pos: x.pos })), star: s + 1 }); const extra = rest.flatMap(x => x.items); p.units = p.units.filter(x => !rest.includes(x)); keep.star = s + 1; for (const k of extra) if (!this.equip(p, k, keep, true)) p.items.push(k); cur = keep; }
    if (u.pos === 99 && p.units.includes(u)) { const q = this.slot(p); if (q >= 0) u.pos = q; else { p.units = p.units.filter(x => x !== u); p.gold += this.price(id, star); this.pool[id] += 3 ** (star - 1); return { u: null, merges, sold: true }; } } return { u: cur, merges };
  }
  sell(p, uid) { const u = p.units.find(x => x.uid === uid); if (!u) return 0; p.units = p.units.filter(x => x !== u); const g = this.price(u.id, u.star) - (u.star > 1 && CAT[u.id].c > 1 ? 1 : 0); p.gold += g; this.pool[u.id] += 3 ** (u.star - 1); for (const k of u.items) p.items.push(k); return g; }
  // 移動；目標有貓就互換。回傳是否成功
  move(p, uid, pos) { const u = p.units.find(x => x.uid === uid); if (!u || u.pos === pos) return false; const o = this.at(p, pos); if (pos < BENCH && u.pos >= BENCH && !o && this.board(p).length >= this.cap(p)) return false; const q = u.pos; u.pos = pos; if (o) o.pos = q; return true; }
  // ── 裝備 ──
  canEquip(k, u) { if (k === 'HH') return u.items.length === 0; if (u.items.includes('HH')) return false; if (k.startsWith('badge_')) { const t = k.slice(6), c = CAT[u.id]; if (c.o === t || c.h === t || u.items.includes(k)) return false; } if (isPart(k)) { const i = u.items.findIndex(isPart); if (i >= 0) { const full = recipe(k, u.items[i]); return full !== 'HH' || u.items.length === 1; } } return u.items.length < 3; }
  equip(p, k, u, loose) { if (!this.canEquip(k, u)) return null; if (!loose) { const i = p.items.indexOf(k); if (i < 0) return null; p.items.splice(i, 1); } if (isPart(k)) { const i = u.items.findIndex(isPart); if (i >= 0) { const full = recipe(k, u.items[i]); u.items.splice(i, 1, full); u.items.sort((a, b) => isPart(a) - isPart(b)); return full; } } u.items.push(k); u.items.sort((a, b) => isPart(a) - isPart(b)); return k; }
  strip(p, uid) { const u = p.units.find(x => x.uid === uid); if (!u || !u.items.length || p.gold < 2) return false; p.gold -= 2; p.items.push(...u.items); u.items = []; return true; }
  part() { return this.r.pick(PARTS); }
  // ── 機緣與紙箱 ──
  augOpts(p, n) { const t = n === 0 ? (this.r() < 0.5 ? 1 : 2) : n === 1 ? (this.r() < 0.35 ? 1 : this.r() < 0.8 ? 2 : 3) : this.r() < 0.55 ? 2 : 3, out = []; const tr = this.traits(p).filter(x => TRAITS[x.k]); if (t === 2 && tr.length && this.r() < 0.6) { const k = tr[this.r.int(Math.min(3, tr.length))].k; out.push('b_' + k); } const list = this.r.shuffle(AUGS.filter(a => a.t === t && !p.augs.includes(a.id)).map(a => a.id)); while (out.length < 3 && list.length) out.push(list.pop()); return this.r.shuffle(out); }
  aug(id) { return id.startsWith('b_') ? badgeAug(id.slice(2), TRAITS[id.slice(2)].n) : AUG[id]; }
  pickOpts(p, st) { const cost = Math.min(5, st), ids = new Set(); while (ids.size < 3) ids.add(this.r.pick(BY_COST[Math.max(0, Math.min(4, cost - 1 - (this.r() < 0.35 ? 1 : 0)))]).id); const ps = this.r.shuffle([...PARTS]); return [...ids].map((id, i) => ({ id, item: ps[i] })); }
  rechoose(p) { const c = p.choose[0]; if (!c || !c.re || c.k !== 'aug') return false; c.re--; const old = c.o, n = AUG_AT.indexOf(this.name().join('-')), t = this.aug(old[0]).t; const list = this.r.shuffle(AUGS.filter(a => a.t === t && !old.includes(a.id) && !p.augs.includes(a.id)).map(a => a.id)); c.o = list.slice(0, 3); return true; }
  choose(p, i) { // 回傳發生了什麼，給畫面顯示
    const c = p.choose.shift(); if (!c) return null; const out = { items: [], units: [], gold: 0 }; const item = k => { p.items.push(k); out.items.push(k); }, unit = (id, s = 1, it = []) => { const g = this.give(p, id, s, it); this.pool[id] = Math.max(0, this.pool[id] - 3 ** (s - 1)); out.units.push({ id, ...g }); };
    if (c.k === 'pick') { const q = c.o[i]; unit(q.id, 1); item(q.item); return { ...out, k: 'pick' }; } if (c.k === 'item') { item(c.o[i]); return { ...out, k: 'item' }; }
    const id = c.o[i], a = this.aug(id); p.augs.push(id); if (a.gold) { p.gold += a.gold; out.gold = a.gold; } if (a.xp) this.addXp(p, a.xp); if (a.parts) for (let k = 0; k < a.parts; k++) item(this.part()); if (a.level && p.lv < MAXLV) { p.lv++; p.xp = 0; } if (a.home) p.hp = Math.min(100, p.hp + a.home);
    if (a.star2) for (const q of this.r.shuffle([...BY_COST[0]]).slice(0, a.star2)) unit(q.id, 2); if (a.give) unit(this.r.pick(BY_COST[a.give[0] - 1]).id, a.give[1]); if (a.badge) { item('badge_' + a.badge); const l = CATS.filter(q => (q.o === a.badge || q.h === a.badge) && q.c <= 3); unit(this.r.pick(l).id, 1); }
    if (a.pickFull) for (let k = 0; k < (a.twice ? 2 : 1); k++) p.choose.unshift({ k: 'item', o: this.r.shuffle([...FULL]).slice(0, a.pickFull) }); if (a.id === 'bigstar') void 0; return { ...out, k: 'aug', id };
  }
  traits(p) { return countTraits(this.board(p), CAT); }
  // ── 配對與開打 ──
  pair() {
    const w = wildOf(this.round), al = this.alive(); this.pairs = []; if (w) { for (const p of al) this.pairs.push({ a: p.i, b: -1 }); return; } let best = null, bs = 1e9; for (let k = 0; k < 30; k++) { const l = this.r.shuffle(al.map(p => p.i)), ps = []; let s = 0; while (l.length > 1) { const a = l.pop(), b = l.pop(); ps.push({ a, b }); const la = this.players[a].last, n = la.length; if (la[n - 1] === b) s += 10; if (la[n - 2] === b) s += 3; if (al.length > 4 && la[n - 3] === b) s += 1; } if (l.length) { const a = l[0], o = al.filter(p => p.i !== a); const g = this.r.pick(o); ps.push({ a, b: g.i, ghost: true }); if (this.players[a].wasGhost) s += 2; } if (s < bs) { bs = s; best = ps; if (!s) break; } }
    if (!this.net) for (const q of best) if (q.b === 0 && !q.ghost) [q.a, q.b] = [q.b, q.a]; this.pairs = best; for (const q of best) { this.players[q.a].last.push(q.b); this.players[q.a].wasGhost = !!q.ghost; if (!q.ghost) { this.players[q.b].last.push(q.a); this.players[q.b].wasGhost = false; } }
  }
  foeOf(i) { const q = this.pairs.find(x => x.a === i || (!x.ghost && x.b === i)); return q ? (q.a === i ? q.b : q.a) : -1; }
  side(p) { const st = this.name()[0], pow = p.clan ? (p.cfg || LV[this.level]).str : 1; return { stage: st, augs: p.augs, units: this.board(p).map(u => ({ uid: u.uid, id: u.id, star: u.star, items: [...u.items], hex: u.pos, pow })) }; }
  wildSide() { const [st] = this.name(), w = wildOf(this.round)[0], k = st > 6 ? 1 + (st - 6) * 0.5 : 1, units = [], spot = { 1: [8, 9, 7, 10, 14, 15], 3: [21, 18, 22, 19] }; const used = new Set(); for (const [id, n] of w) for (let i = 0; i < n; i++) { const far = ['monkey', 'bear'].includes(id), big = ['cobra', 'eagle', 'bear'].includes(id), list = big ? [14, 15, 13] : far ? spot[3] : spot[1], h = list.find(x => !used.has(x)); used.add(h); units.push({ uid: -1 - units.length, id, star: 1, hex: h, pow: k, items: [] }); } return { stage: st, augs: [], units, traits: [] }; }
  // 開打：w 是要看誰家的戰鬥，那一場交給畫面逐步跑，其他的立刻算完；-1 是全部算完。flip 表示要看的人在另一側
  fight(w = this.net || this.players[0].ai ? -1 : 0) {
    if (w === true) w = -1; this.phase = 'battle'; this.fights = []; for (const q of this.pairs) { const a = this.players[q.a], seed = this.r() * 1e9 | 0, sides = [this.side(a), q.b < 0 ? this.wildSide() : this.side(this.players[q.b])], flip = w >= 0 && q.b === w && !q.ghost, mine = w >= 0 && (q.a === w || flip), b = new Battle({ seed, sides, quiet: !mine }); const f = { a: q.a, foe: q.b, ghost: q.ghost, bt: b, mine, flip }; this.fights.push(f); if (!mine) b.run(); } return this.fights.find(f => f.mine);
  }
  // 結算
  settle() {
    const [st] = this.name(), w = wildOf(this.round), res = this.fights.map(f => this.score(f, f.bt, st, w)); this.fights = []; for (const p of this.players) if (p.hp <= 0 && !p.place) p.dead = true; const dead = this.players.filter(p => p.dead && !p.place).sort((x, y) => x.hp - y.hp); let left = this.players.filter(p => !p.place).length; for (const p of dead) { p.place = left--; for (const u of p.units) this.pool[u.id] += 3 ** (u.star - 1); for (const id of p.shop) if (id) this.pool[id]++; p.shop = []; p.grave = p.units; p.units = []; p.hp = 0; }
    const al = this.alive(); if (al.length < 2) { if (al[0]) al[0].place = 1; this.over = true; } if (!this.net && this.me.place && !this.me.ai) this.over = true; return res;
  }
  next() { if (this.over && this.alive().length <= 1) return; this.round++; this.begin(); }
}
Match.prototype.score = function (f, B, st, w) {
  const a = this.players[f.a], out = { a: f.a, b: f.foe, win: B.win, stats: B.stats(), coins: B.coins, t: B.t }; const gain = (p, team) => { p.gold += B.coins[team]; if (p.augs.includes('gold2')) p.gold += B.win === team ? 6 : 4; };
  gain(a, 0); if (w) { out.b = -1; const drop = { parts: [], gold: 0, full: [] }, [np, g, nf] = w[1], ok = B.win === 0, q = ok ? np : Math.max(1, np - 1); for (let i = 0; i < q; i++) drop.parts.push(this.part()); for (let i = 0; i < nf; i++) drop.full.push(this.r.pick(FULL.filter(k => k !== 'HH'))); drop.gold = ok ? g : 0; a.items.push(...drop.parts, ...drop.full); a.gold += drop.gold; out.drop = drop; if (!ok) { const d = Math.min(12, 2 + st); a.hp -= d; out.hurt = d; } return out; }
  const o = this.players[f.foe]; const lose = (p, team) => { const left = B.units.filter(u => u.alive && u.team !== team && !u.def.fish); let d = LOSE[Math.min(8, st)] + left.reduce((s, u) => s + 1 + (u.star === 3 ? 1 : 0) + (u.def.c >= 4 ? 1 : 0), 0); if (B.win < 0) d = Math.ceil(LOSE[Math.min(8, st)] / 2) + 2; if (p.augs.includes('home10')) d = Math.max(1, d - 2); p.hp -= d; p.win = 0; p.lose++; return d; }, won = p => { p.win++; p.lose = 0; p.gold += 1; p.wins++; };
  if (B.win === 0) { won(a); if (!f.ghost) { gain(o, 1); out.hurtB = lose(o, 1); } } else if (B.win === 1) { out.hurt = lose(a, 0); if (!f.ghost) { gain(o, 1); won(o); } } else { out.hurt = lose(a, 0); if (!f.ghost) out.hurtB = lose(o, 1); } out.ghost = !!f.ghost; return out;
};
