// 連線對局用的規則：打包一個玩家、檢查別人送來的資料、時間到替人收尾、卡池重算
import { CATS, CAT } from '../data/cats.js';
import { TRAITS } from '../data/traits.js';
import { ITEMS } from '../data/items.js';
import { AUG } from '../data/augs.js';
import { BENCH, SLOTS, MAXLV, POOL } from './match.js';
import { aiPick, fillUp } from './ai.js';

const OWN = ['hp', 'gold', 'lv', 'xp', 'units', 'items', 'augs', 'shop', 'lock', 'free', 'choose']; // 玩家自己說了算的欄位
export const pack = p => JSON.parse(JSON.stringify(Object.fromEntries(OWN.map(k => [k, p[k]]))));

const int = (v, a, b) => Number.isInteger(v) && v >= a && v <= b;
const isCat = id => typeof id === 'string' && Object.hasOwn(CAT, id);
const isItem = k => typeof k === 'string' && (Object.hasOwn(ITEMS, k) || k.startsWith('badge_') && Object.hasOwn(TRAITS, k.slice(6)));
const isAug = a => typeof a === 'string' && (Object.hasOwn(AUG, a) || a.startsWith('b_') && Object.hasOwn(TRAITS, a.slice(2)));
const isChoice = c => c && (c.k === 'aug' ? c.o.every(isAug) : c.k === 'item' ? c.o.every(isItem) : c.k === 'pick' && c.o.every(q => isCat(q?.id) && isItem(q.item))) && c.o.length > 0 && c.o.length < 7;

// 別人送來的資料合不合規矩：格式、範圍、上場數量
export function valid(m, p, q) {
  try {
    if (!int(q.hp, 1, 100) || !int(q.gold, 0, 999) || !int(q.lv, 1, MAXLV) || !int(q.xp, 0, 99) || !int(q.free, 0, 99)) return false;
    if (!q.items.every(isItem) || q.items.length > 99 || !q.augs.every(isAug) || q.augs.length > 9) return false;
    if (q.shop.length > 5 || !q.shop.every(s => s === null || isCat(s)) || q.choose.length > 4 || !q.choose.every(isChoice)) return false;
    const at = new Set(), ids = new Set(); let on = 0;
    for (const u of q.units) { if (!isCat(u.id) || !int(u.star, 1, 3) || !int(u.pos, 0, BENCH + SLOTS - 1) || !Number.isInteger(u.uid) || u.items.length > 3 || !u.items.every(isItem) || at.has(u.pos) || ids.has(u.uid)) return false; at.add(u.pos); ids.add(u.uid); if (u.pos < BENCH) on++; }
    return on <= m.cap(q);
  } catch { return false; }
}
// 收下一個玩家的最新狀況；不合規矩就維持原樣
export function adopt(m, i, q) {
  const p = m.players[i]; if (!p || p.hp <= 0 || !valid(m, p, q)) return false;
  Object.assign(p, pack(q)); for (const u of p.units) { for (const k in u) if (!['uid', 'id', 'star', 'items', 'pos'].includes(k)) delete u[k]; if (u.uid >= m.uid) m.uid = u.uid + 1; } p.lock = !!p.lock; return true;
}
// 卡池＝總數扣掉大家手上和商店裡的。各人在自己手機上換貨，回合結束時由主持的人重算
export function recount(m) {
  for (const c of CATS) m.pool[c.id] = POOL[c.c];
  for (const p of m.alive()) { for (const u of p.units) m.pool[u.id] -= 3 ** (u.star - 1); for (const id of p.shop) if (id) m.pool[id]--; }
  for (const id in m.pool) if (m.pool[id] < 0) m.pool[id] = 0;
}
// 時間到還沒弄完：替他選好三選一，把板凳上的貓補到場上。回傳做了什麼
export function tidyUp(m, p) { const got = []; while (p.choose.length) got.push(m.choose(p, aiPick(m, p))); return { got, n: fillUp(m, p) }; }
