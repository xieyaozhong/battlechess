// 道具總表：天敵與大魚、招式丟出去的東西、天井擺設、裝備圖示。icon_ 開頭的只用來拍照，不會放進遊戲檔案
import { FOES } from './foes.mjs'; import { THINGS } from './things.mjs'; import { YARD } from './yard.mjs'; import { ICONS } from './icons.mjs';
export const PROPS = { ...FOES, ...THINGS, ...YARD };
for (const [k, f] of Object.entries(ICONS)) PROPS['icon_' + k] = { groups: f, icon: 1, h: 0.0085, tris: 7000, err: 0.003, tex: 448, q: 92, q2: 92 };
