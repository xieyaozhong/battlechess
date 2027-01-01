// 羈絆：地盤 7 種、習性 8 種，都是 2／4／6 隻啟動。效果數字在 v，怎麼作用寫在 sim/effects.js。
export const TRAITS = {
  night: { n: '夜市', kind: 'o', col: '#e8633a', d: '夜市貓造成的傷害提高 {dmg}%。每打倒一個敵人，有 {g}% 機率掉出 1 條小魚乾。', v: { dmg: [30, 54, 110], g: [25, 45, 70] } },
  temple: { n: '廟口', kind: 'o', col: '#c8322a', d: '廟口貓第一次生命低於 40% 時，香火護身：{t} 秒內不受傷害，並回復 {heal}% 最大生命。', v: { t: [1.1, 1.6, 2.6], heal: [18, 40, 75] } },
  harbor: { n: '漁港', kind: 'o', col: '#2c7fc0', d: '開戰時在前排放一條{fish}，吸引附近敵人先攻擊牠。漁港貓生命提高 {hp}。', v: { fish: ['吳郭魚', '大鮪魚', '旗魚王'], hp: [30, 120, 280] } },
  mansion: { n: '豪宅', kind: 'o', col: '#9a5fc0', d: '最貴氣的豪宅貓戴上皇冠：生命提高 {hp}%，造成的傷害提高 {dmg}%。（6）全部豪宅貓都戴。', v: { hp: [24, 75, 50], dmg: [22, 70, 50] } },
  village: { n: '眷村', kind: 'o', col: '#6f8a3c', d: '守望相助：眷村貓開戰時，身邊每有一名相鄰隊友，攻擊與法強提高 {ad}%，雙防提高 {ar}（最多算 3 名）。', v: { ad: [11, 19, 29], ar: [11, 18, 30] } },
  books: { n: '書店', kind: 'o', col: '#3f6fb0', d: '全隊法強提高 {ap}%。書店貓每 2 秒多回 {mn} 魔力。', v: { ap: [16, 30, 55], mn: [5, 9, 14] } },
  wild: { n: '深山', kind: 'o', col: '#3f8f5a', d: '深山貓生命低於 60% 時野性覺醒：攻速提高 {as}%，造成傷害時回復其中 {vamp}%。', v: { as: [48, 85, 160], vamp: [20, 34, 55] } },
  hiss: { n: '哈氣', kind: 'h', col: '#7a8794', d: '弓背哈氣：哈氣貓雙防提高 {ar}，其他隊友提高 {al}。', v: { ar: [26, 75, 140], al: [5, 14, 28] } },
  glutton: { n: '吃貨', kind: 'h', col: '#d98a2e', d: '吃貨貓最大生命提高 {hp}%，開戰後每 4 秒回復 {heal}% 最大生命。', v: { hp: [14, 30, 60], heal: [1.5, 3, 5] } },
  zoom: { n: '暴衝', kind: 'h', col: '#e0b020', d: '每 6 秒暴衝一次：暴衝貓 3 秒內攻速提高 {as}%，跑得更快。', v: { as: [95, 165, 260] } },
  ambush: { n: '埋伏', kind: 'h', col: '#4a4560', d: '開戰時跳到敵人後排。埋伏貓爆擊率提高 {cr}%，爆擊傷害提高 {cd}%。', v: { cr: [25, 50, 75], cd: [22, 55, 110] } },
  watch: { n: '遠望', kind: 'h', col: '#3a9ab0', d: '遠望貓和目標每隔一格，造成的傷害提高 {dmg}%。', v: { dmg: [7, 14, 28] } },
  yowl: { n: '碎念', kind: 'h', col: '#b04a90', d: '碎念貓法強提高 {ap}%。碎念貓的技能會讓敵人魔抗降低 {sr}%，持續 4 秒。', v: { ap: [42, 80, 145], sr: [25, 40, 60] } },
  knead: { n: '踏踏', kind: 'h', col: '#e88aa0', d: '全隊每 3 秒回復 {heal}% 最大生命。踏踏貓的治療與護盾提高 {pw}%。', v: { heal: [1.8, 4.8, 8], pw: [20, 55, 100] } },
  swat: { n: '手癢', kind: 'h', col: '#c05a30', d: '手癢貓攻擊時有 {ch}% 機率把目標推倒：多造成 {dmg}% 攻擊力的傷害，並擊暈 {st} 秒。', v: { ch: [32, 42, 60], dmg: [70, 130, 200], st: [0.6, 0.8, 1.1] } },
};
export const TIERS = [2, 4, 6];
export const ORIGINS = Object.keys(TRAITS).filter(k => TRAITS[k].kind === 'o'), HABITS = Object.keys(TRAITS).filter(k => TRAITS[k].kind === 'h');
// 算出場上啟動的羈絆。units：[{id, items}]；extra：機緣給的額外人數
export function countTraits(units, CAT, extra = {}) {
  const seen = new Set(), n = {}; for (const u of units) { const c = CAT[u.id]; if (!c || !c.o) continue; if (!seen.has(u.id)) { seen.add(u.id); n[c.o] = (n[c.o] || 0) + 1; n[c.h] = (n[c.h] || 0) + 1; } }
  const badge = {}; for (const u of units) for (const it of u.items || []) if (it.startsWith('badge_')) { const t = it.slice(6), c = CAT[u.id]; if (c && c.o !== t && c.h !== t) badge[t] = (badge[t] || new Set()).add(u.id); } for (const t in badge) n[t] = (n[t] || 0) + badge[t].size;
  for (const k in extra) if (extra[k]) n[k] = (n[k] || 0) + extra[k];
  return Object.entries(n).map(([k, c]) => ({ k, n: c, lv: TIERS.filter(t => c >= t).length })).sort((a, b) => b.lv - a.lv || b.n - a.n || (a.k < b.k ? -1 : 1));
}
