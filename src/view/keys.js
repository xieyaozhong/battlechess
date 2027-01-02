// 動作共用：欄位編號、關鍵影格、疊加
// 欄位：hips 位移3 旋轉3｜chest 旋轉3｜head 位移3 旋轉3｜earL3 earR3｜tail 4×3｜腳 4×3｜身體拉長｜整隻位移3 旋轉3 壓扁｜下巴張開（只有天敵有）
export const F = { ho: 0, hr: 3, cr: 6, eo: 9, er: 12, el: 15, ea: 18, t: 21, ft: 33, len: 45, ro: 46, rr: 49, sq: 52, jw: 53, N: 54 };
const ease = t => t * t * (3 - 2 * t);
export const kf = (t, ks) => { // 關鍵影格 [[t,v],...]
  if (t <= ks[0][0]) return ks[0][1]; for (let i = 1; i < ks.length; i++) if (t <= ks[i][0]) { const [a, x] = ks[i - 1], [b, y] = ks[i]; return x + (y - x) * ease((t - a) / (b - a)); } return ks[ks.length - 1][1];
};
export const A = (a, i, x, y, z) => { a[i] += x; a[i + 1] += y; a[i + 2] += z; };
