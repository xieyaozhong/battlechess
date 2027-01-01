// 裝備：8 種材料，兩兩合成 36 種成品。數值加成在 s，特殊效果寫在 sim/effects.js。
// s：ad 攻擊%、as 攻速%、ap 法強%、hp 生命、ar 護甲、mr 魔抗、mn 起始魔力、cr 爆擊%、cd 爆擊傷害%、vamp 吸血%、amp 傷害%、dr 減傷%
export const PARTS = ['A', 'B', 'C', 'D', 'E', 'F', 'G', 'H'];
const it = (n, s, d) => ({ n, s, d });
export const ITEMS = {
  A: it('貓抓板', { ad: 10 }, '磨爪子用。'), B: it('逗貓棒', { as: 12 }, '手眼協調訓練。'), C: it('貓罐頭', { hp: 150 }, '打開就會跑過來。'), D: it('皮項圈', { ar: 20 }, '有點緊，但很帥。'),
  E: it('小毛毯', { mr: 20 }, '踏一踏再睡。'), F: it('貓薄荷', { ap: 12 }, '聞了會翻肚。'), G: it('小鈴鐺', { mn: 15 }, '走路會響。'), H: it('幸運魚骨', { cr: 18 }, '捨不得丟。'),
  AA: it('磨利的爪子', { ad: 50 }, '純粹的攻擊力。'), AB: it('雷射筆', { ad: 15, as: 20 }, '每次普攻讓自己攻速提高 6%，可以一直疊到戰鬥結束。'), AC: it('大肉球', { ad: 15, hp: 250 }, '普攻額外造成目標最大生命 2.5% 的真實傷害。'), AD: it('紙箱偽裝', { ad: 20, ar: 25 }, '生命低於 50% 時躲進紙箱：1.5 秒內無法被選中，並回復 15% 生命。每場一次。'),
  AE: it('奶貓踏毯', { ad: 20, mr: 25, vamp: 15 }, '造成傷害時回血；生命低於 40% 時獲得最大生命 20% 的護盾。'), AF: it('貓草手套', { ad: 20, ap: 20, vamp: 12 }, '造成傷害的 20% 會治療生命最低的隊友。'), AG: it('自動餵食器', { ad: 20, mn: 15 }, '每次普攻多回 5 魔力。'), AH: it('生魚片刀', { ad: 30, cr: 35, cd: 20 }, '技能也可以爆擊。'),
  BB: it('電動逗貓棒', { as: 40 }, '每第 3 次普攻放電，對 4 名敵人造成 45 魔法傷害。'), BC: it('跑步滾輪', { as: 15, hp: 250 }, '施放技能後 5 秒內攻速提高 50%。'), BD: it('防舔衣', { as: 15, ar: 25 }, '每次攻擊或挨打，攻擊與法強提高 2%，最多 25 層；疊滿時雙防提高 25。'), BE: it('雙頭逗貓棒', { as: 20, mr: 20 }, '普攻會同時打另一名敵人，造成 55% 傷害。'),
  BF: it('狂歡貓草球', { as: 20, ap: 15 }, '每次普攻讓法強提高 5%，可以一直疊。'), BG: it('叮噹毛球', { as: 20, mn: 15, ap: 10 }, '普攻讓目標魔抗降低 30%，持續 4 秒。'), BH: it('開罐器', { as: 25, cr: 20, ad: 15 }, '普攻讓目標護甲降低 30%，持續 4 秒。'),
  CC: it('家庭號罐罐', { hp: 750 }, '大份量。'), CD: it('暖暖包', { hp: 250, ar: 20 }, '每秒讓相鄰敵人損失 1% 最大生命，並讓治療減半。'), CE: it('陽光貓窩', { hp: 200, mr: 25 }, '每秒回復 2% 最大生命。'), CF: it('辣味罐頭', { hp: 200, ap: 25 }, '技能命中會灼燒：8 秒內損失 10% 最大生命，治療減半。'),
  CG: it('流動飲水機', { hp: 200, mn: 15 }, '每 5 秒替自己和相鄰隊友回復 12% 已損失生命。'), CH: it('最後一口', { hp: 200, cr: 20, ad: 15 }, '生命低於 60% 時，最大生命提高 20%，攻擊提高 25%。每場一次。'),
  DD: it('仙人掌盆栽', { ar: 65 }, '被普攻時刺傷相鄰敵人，造成 40 魔法傷害（每秒最多一次），並讓受到的普攻傷害降低 8%。'), DE: it('石獅子', { ar: 25, mr: 25 }, '每有一名敵人盯著你，雙防提高 16。'), DF: it('泡泡浴帽', { ar: 20, ap: 25 }, '開戰時獲得最大生命 25% 的護盾，持續 8 秒；護盾消失後法強提高 20%。'), DG: it('吵死人鈴鐺', { ar: 20, mn: 20 }, '2 格內敵人攻速降低 20%。'), DH: it('鎮定項圈', { ar: 25, cr: 20, hp: 150 }, '受到的傷害降低 10%；生命高於一半時降低 18%。'),
  EE: it('羊毛氈', { mr: 80 }, '每 2 秒回復 5% 最大生命。'), EF: it('靜電毛衣', { mr: 25, ap: 20 }, '2 格內敵人魔抗降低 30%，他們施放技能時會被電，受到 140 魔法傷害。'), EG: it('午睡時光', { mr: 20, mn: 20, ap: 10 }, '每秒回復 3 魔力。'), EH: it('黏毛滾筒', { mr: 20, as: 35, cr: 20 }, '開戰後 15 秒內免疫控制。'),
  FF: it('貓薄荷花園', { ap: 95 }, '純粹的法強。'), FG: it('陳年貓草茶', { ap: 20, mn: 20 }, '戰鬥中每 5 秒法強提高 25%。'), FH: it('水晶逗貓球', { ap: 45, cr: 30, cd: 25 }, '技能也可以爆擊。'),
  GG: it('開罐聲', { mn: 30, ap: 15 }, '施放技能後立刻回 20 魔力。'), GH: it('招財貓掌', { mn: 15, cr: 20, ad: 15, ap: 15, vamp: 15 }, '攻擊、法強、吸血各來一點。'), HH: it('神秘紙箱', { cr: 20 }, '每場戰鬥開始時，隨機變出 2 件成品裝備。要佔滿 3 個格子。'),
};
export const recipe = (a, b) => a < b ? a + b : b + a;
export const isPart = k => k.length === 1;
export const FULL = Object.keys(ITEMS).filter(k => k.length === 2);
// 裝備適合誰：給電腦玩家和「推薦」標示用
export const FIT = { tank: ['CC', 'DD', 'EE', 'CD', 'CE', 'DE', 'DH', 'DG', 'CG', 'AD'], ad: ['AH', 'AA', 'AB', 'BH', 'AE', 'AG', 'CH', 'AC', 'BE', 'GH', 'BB', 'BD', 'EH'], ap: ['FF', 'FH', 'GG', 'FG', 'CF', 'BF', 'BG', 'EG', 'GH', 'DF', 'EF', 'AF'], sup: ['EG', 'GG', 'CG', 'FG', 'EF', 'DG', 'BG', 'FF'] };
export const FIT_PART = { tank: ['C', 'D', 'E'], ad: ['A', 'B', 'H'], ap: ['F', 'G', 'H'], sup: ['G', 'F', 'E'] };
// 每隻貓適合哪一類
const ROLE = { jipai: 'ad', heilun: 'tank', zhennai: 'ad', mianhua: 'sup', digua: 'ap', daju: 'tank', pingan: 'sup', luogu: 'ap', qiantong: 'ad', xingshi: 'ad', menshen: 'tank', hongxian: 'ap', touyu: 'ad', xiaojuan: 'ap', langhua: 'ad', jiusheng: 'sup', dengta: 'ap', chuanzhang: 'tank', shaoye: 'ap', guanjia: 'ad', gongjue: 'tank', furen: 'ap', buou: 'sup', zhaocai: 'ap', cainiao: 'tank', huofu: 'tank', haobing: 'sup', chihou: 'ad', paozhang: 'ad', lianzhang: 'ad', shutong: 'ap', moshui: 'ap', keshui: 'tank', zhentan: 'ad', shiren: 'ap', jiuming: 'ap', caicha: 'ad', xianggu: 'ap', zhusun: 'tank', asen: 'tank', shihu: 'ad', yunbao: 'ad' };
export const roleOf = id => ROLE[id] || 'ad';
