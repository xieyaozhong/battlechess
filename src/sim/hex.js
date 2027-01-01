// 六角格棋盤：6 欄 × 8 列，奇數列往右錯半格。上半邊（0~3 列）是對手，下半邊（4~7 列）是自己
export const COLS = 6, ROWS = 8, CELLS = COLS * ROWS, SQ = Math.sqrt(3) / 2;
export const posOf = i => { const r = i / COLS | 0; return [i % COLS + (r & 1) * 0.5, r * SQ]; };
const cube = i => { const r = i / COLS | 0, c = i % COLS, x = c - ((r - (r & 1)) >> 1); return [x, r, -x - r]; };
export const DIST = (() => { const d = new Uint8Array(CELLS * CELLS); for (let a = 0; a < CELLS; a++) for (let b = 0; b < CELLS; b++) { const p = cube(a), q = cube(b); d[a * CELLS + b] = Math.max(Math.abs(p[0] - q[0]), Math.abs(p[1] - q[1]), Math.abs(p[2] - q[2])); } return d; })();
export const dist = (a, b) => DIST[a * CELLS + b];
export const NB = Array.from({ length: CELLS }, (_, a) => Array.from({ length: CELLS }, (_, b) => b).filter(b => DIST[a * CELLS + b] === 1));
export const WP = Array.from({ length: CELLS }, (_, i) => posOf(i));
// 長度：不用 Math.hypot，因為各家瀏覽器算出來的最後一位可能不同，連線時兩邊的戰鬥就會分岔
export const len = (x, y) => Math.sqrt(x * x + y * y);
export const wd = (a, b) => len(WP[a][0] - WP[b][0], WP[a][1] - WP[b][1]);
// 自己棋盤的格子（0~23，第 0 列是最前排）→ 戰場格子
export const toField = (h, team) => { const r = h / COLS | 0, c = h % COLS; return team === 0 ? (4 + r) * COLS + c : (3 - r) * COLS + (COLS - 1 - c); };
export const toHome = f => { const r = f / COLS | 0; return r < 4 ? -1 : (r - 4) * COLS + f % COLS; };
