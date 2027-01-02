// 距離場 → 網格：取樣、精簡、骨架權重、壓縮。顏色和細節在 bake.mjs 畫成貼圖
import { MeshoptSimplifier, MeshoptEncoder } from 'meshoptimizer';
import { smin, smax, clamp } from './sdf.mjs';
await MeshoptSimplifier.ready; await MeshoptEncoder.ready;

const groupD = (g, x, y, z) => { let d = 1e9; for (const p of g) { const b = p.b, k = p.k || 0, u = x - b[0], v = y - b[1], w = z - b[2], far = Math.sqrt(u * u + v * v + w * w) - b[3]; if (p.sub ? far > k && -far < d - k : far > d + k) continue; const q = p.f(x, y, z); d = p.sub ? smax(d, -q, k) : smin(d, q, k); } return d; }; // 離太遠、影響不到的形狀直接跳過
export function field(groups) {
  const gs = groups.map(g => { const ps = g.filter(Boolean); let x = 0, y = 0, z = 0, n = 0; for (const p of ps) if (!p.sub) { x += p.b[0]; y += p.b[1]; z += p.b[2]; n++; } x /= n; y /= n; z /= n; let R = 0; for (const p of ps) if (!p.sub) R = Math.max(R, Math.hypot(p.b[0] - x, p.b[1] - y, p.b[2] - z) + p.b[3] + (p.k || 0) * 0.3); return { ps, b: [x, y, z, R] }; });
  const f = (x, y, z) => { let d = 1e9; for (const g of gs) { const lb = Math.hypot(x - g.b[0], y - g.b[1], z - g.b[2]) - g.b[3]; if (lb > d) continue; const q = groupD(g.ps, x, y, z); if (q < d) d = q; } return d; };
  return { gs, f };
}

// 距離場 → 表面：細格子取樣、Surface Nets、貼回真正的表面
export function surface(model, { h = 0.0115, nEps = 0.006 } = {}) {
  const { gs, f } = field(model.groups);
  const lo = [1e9, 1e9, 1e9], hi = [-1e9, -1e9, -1e9];
  for (const g of gs) for (const p of g.ps) if (!p.sub) for (let i = 0; i < 3; i++) { lo[i] = Math.min(lo[i], p.b[i] - p.b[3]); hi[i] = Math.max(hi[i], p.b[i] + p.b[3]); }
  const B = 8, n = [0, 1, 2].map(i => Math.ceil((hi[i] - lo[i] + h * 4) / h / B) * B + 1), [nx, ny, nz] = n, o = lo.map(v => v - h * 2);
  const G = new Float32Array(nx * ny * nz), ix = (i, j, k) => i + nx * (j + ny * k), R = h * B * 0.87;
  for (let K = 0; K < nz - 1; K += B) for (let J = 0; J < ny - 1; J += B) for (let I = 0; I < nx - 1; I += B) {
    const cx = o[0] + (I + B / 2) * h, cy = o[1] + (J + B / 2) * h, cz = o[2] + (K + B / 2) * h, dc = f(cx, cy, cz);
    const far = Math.abs(dc) > R * 1.9 + 0.02;
    for (let k = K; k < K + B; k++) for (let j = J; j < J + B; j++) for (let i = I; i < I + B; i++) G[ix(i, j, k)] = far ? dc : f(o[0] + i * h, o[1] + j * h, o[2] + k * h);
  }
  for (let k = 0; k < nz; k++) for (let j = 0; j < ny; j++) G[ix(nx - 1, j, k)] = 1;
  for (let k = 0; k < nz; k++) for (let i = 0; i < nx; i++) G[ix(i, ny - 1, k)] = 1;
  for (let j = 0; j < ny; j++) for (let i = 0; i < nx; i++) G[ix(i, j, nz - 1)] = 1;
  const vid = new Int32Array(nx * ny * nz).fill(-1), P = [], Q = [];
  const E = [[0, 1], [2, 3], [4, 5], [6, 7], [0, 2], [1, 3], [4, 6], [5, 7], [0, 4], [1, 5], [2, 6], [3, 7]], g8 = new Float32Array(8);
  for (let k = 0; k < nz - 1; k++) for (let j = 0; j < ny - 1; j++) for (let i = 0; i < nx - 1; i++) {
    let m = 0; for (let c = 0; c < 8; c++) { const v = G[ix(i + (c & 1), j + (c >> 1 & 1), k + (c >> 2))]; g8[c] = v; if (v < 0) m |= 1 << c; }
    if (m === 0 || m === 255) continue;
    let sx = 0, sy = 0, sz = 0, ct = 0;
    for (const [a, b] of E) { const A = g8[a], C = g8[b]; if (A < 0 === C < 0) continue; const t = A / (A - C); sx += (a & 1) + ((b & 1) - (a & 1)) * t; sy += (a >> 1 & 1) + ((b >> 1 & 1) - (a >> 1 & 1)) * t; sz += (a >> 2) + ((b >> 2) - (a >> 2)) * t; ct++; }
    vid[ix(i, j, k)] = P.length / 3; P.push(o[0] + (i + sx / ct) * h, o[1] + (j + sy / ct) * h, o[2] + (k + sz / ct) * h);
  }
  const quad = (a, b, c, d, fl) => { if (a < 0 || b < 0 || c < 0 || d < 0) return; if (fl) Q.push(a, c, b, a, d, c); else Q.push(a, b, c, a, c, d); };
  for (let k = 1; k < nz - 1; k++) for (let j = 1; j < ny - 1; j++) for (let i = 1; i < nx - 1; i++) {
    const v = G[ix(i, j, k)] < 0;
    if (v !== G[ix(i + 1, j, k)] < 0) quad(vid[ix(i, j - 1, k - 1)], vid[ix(i, j, k - 1)], vid[ix(i, j, k)], vid[ix(i, j - 1, k)], !v);
    if (v !== G[ix(i, j + 1, k)] < 0) quad(vid[ix(i - 1, j, k - 1)], vid[ix(i - 1, j, k)], vid[ix(i, j, k)], vid[ix(i, j, k - 1)], !v);
    if (v !== G[ix(i, j, k + 1)] < 0) quad(vid[ix(i - 1, j - 1, k)], vid[ix(i, j - 1, k)], vid[ix(i, j, k)], vid[ix(i - 1, j, k)], !v);
  }
  const N = P.length / 3, pos = new Float32Array(P), nor = new Float32Array(N * 3);
  const grad = (x, y, z, e) => { const a = f(x + e, y - e, z - e), b = f(x - e, y - e, z + e), c = f(x - e, y + e, z - e), d = f(x + e, y + e, z + e); let gx = a - b - c + d, gy = -a - b + c + d, gz = -a + b - c + d; const l = Math.hypot(gx, gy, gz) || 1; return [gx / l, gy / l, gz / l]; };
  for (let i = 0; i < N; i++) {
    let x = pos[i * 3], y = pos[i * 3 + 1], z = pos[i * 3 + 2];
    for (let s = 0; s < 2; s++) { const d = f(x, y, z), g = grad(x, y, z, 0.003), l = clamp(d, -h, h); x -= g[0] * l; y -= g[1] * l; z -= g[2] * l; }
    pos[i * 3] = x; pos[i * 3 + 1] = y; pos[i * 3 + 2] = z; nor.set(grad(x, y, z, nEps), i * 3);
  }
  // 這一點屬於哪個零件：最近的群組，群組裡最近的形狀；挖掉的地方（耳朵裡、嘴裡）用挖的那個形狀的顏色
  const group = (x, y, z) => { let best = null, bd = 1e9; for (const q of gs) { const lb = Math.hypot(x - q.b[0], y - q.b[1], z - q.b[2]) - q.b[3]; if (lb > bd) continue; const d = groupD(q.ps, x, y, z); if (d < bd) { bd = d; best = q; } } return best; };
  const probe = (x, y, z) => { const g = group(x, y, z); let dm = 1e9, pr = null, sb = null; for (const p of g.ps) { if (p.sub) { if (p.col && Math.abs(p.f(x, y, z)) < (p.skinD ?? 0.0065)) sb = p; continue; } const u = x - p.b[0], v = y - p.b[1], w = z - p.b[2]; if (Math.sqrt(u * u + v * v + w * w) - p.b[3] > dm) continue; const d = p.f(x, y, z); if (d < dm) { dm = d; pr = p; } } return sb ? { ...pr, ...sb, m: sb.m || [0, 0], skin: 0, sub: 1 } : pr; };
  const bones = (x, y, z) => { const g = group(x, y, z), w = {}; let dm = 1e9; const ds = g.ps.map(p => p.sub ? 1e9 : p.f(x, y, z)); let near = 0; ds.forEach((d, j) => { if (d < dm) { dm = d; near = j; } }); const own = g.ps[near], lim = own.lo ? clamp((y - own.lo[0]) / (own.lo[1] - own.lo[0])) : 1; g.ps.forEach((p, j) => { if (p.sub || p.nb) return; const e = Math.exp(-(ds[j] - dm) / (p.sk || 0.035)) * ((p.bone | 0) === (own.bone | 0) ? 1 : lim); w[p.bone | 0] = (w[p.bone | 0] || 0) + e; }); /* lo：這麼低的地方只跟自己的骨頭走，腳掌才不會被別隻腳拉彎 */ const top = Object.entries(w).sort((a, b) => b[1] - a[1]).slice(0, 2), tot = top.reduce((a, b) => a + b[1], 0) || 1; return [+(top[0]?.[0] ?? 0), (top[0]?.[1] ?? 1) / tot, +(top[1]?.[0] ?? top[0]?.[0] ?? 0), (top[1]?.[1] ?? 0) / tot]; };
  const occ = (x, y, z, g, L) => { let ao = 0; for (const [q, k] of L) ao += Math.max(0, q - f(x + g[0] * q, y + g[1] * q, z + g[2] * q)) * k / q * 0.42; return ao; };
  return { f, gs, pos, nor, idx: new Uint32Array(Q), n: N, lo, hi, probe, bones, occ };
}

// 精簡：只看形狀（花紋交給貼圖），再算每個頂點的骨頭、大片陰影、發光。法線只留 6 位元，烘焙時會照這個精度補回來
export function reduce(S, { tris = 4600, err = 0.02, aoScale = 1, reg = true } = {}) {
  const { pos, nor, idx, n, probe } = S, at = new Float32Array(n * 5); for (let i = 0; i < n; i++) { const p = probe(pos[i * 3], pos[i * 3 + 1], pos[i * 3 + 2]); at.set([nor[i * 3], nor[i * 3 + 1], nor[i * 3 + 2], p.skin ? 1 : 0, p.m?.[1] ?? 0], i * 5); }
  let I = idx; if (I.length / 3 > tris) [I] = MeshoptSimplifier.simplifyWithAttributes(I, pos, 3, at, 5, [0.30, 0.30, 0.30, 0.25, 0.5], null, tris * 3, err, reg ? ['RegularizeLight', 'Prune'] : ['Prune']); else I = I.slice();
  const [remap, u] = MeshoptSimplifier.compactMesh(I), o = { n: u, pos: new Float32Array(u * 3), nor: new Float32Array(u * 3), aux: new Float32Array(u * 3), bi: new Uint8Array(u * 2), bw: new Float32Array(u * 2), idx: I, raw: idx.length / 3, lo: S.lo, hi: S.hi };
  for (let i = 0; i < remap.length; i++) { const r = remap[i]; if (r === 0xffffffff) continue; const p = [pos[i * 3], pos[i * 3 + 1], pos[i * 3 + 2]], g = [nor[i * 3], nor[i * 3 + 1], nor[i * 3 + 2]], b = S.bones(...p); o.pos.set(p, r * 3); o.nor.set(g.map(v => Math.round(v * 31) / 31), r * 3); o.bi[r * 2] = b[0]; o.bw[r * 2] = b[1]; o.bi[r * 2 + 1] = b[2]; o.bw[r * 2 + 1] = b[3]; o.aux.set([clamp(1 - S.occ(...p, g, [[0.06, 0.6], [0.13, 0.5], [0.24, 0.3]]) * aoScale, 0.15, 1), at[i * 5 + 4], at[i * 5 + 3]], r * 3); }
  return o;
}
// 照著展開後的編號重排（接縫上的點會變兩個）
export function spread(m, w) { const n = w.n, o = { ...m, n, uv: w.uv, idx: w.idx, pos: new Float32Array(n * 3), nor: new Float32Array(n * 3), aux: new Float32Array(n * 3), bi: new Uint8Array(n * 2), bw: new Float32Array(n * 2) }; w.ref.forEach((r, i) => { for (let c = 0; c < 3; c++) { o.pos[i * 3 + c] = m.pos[r * 3 + c]; o.nor[i * 3 + c] = m.nor[r * 3 + c]; o.aux[i * 3 + c] = m.aux[r * 3 + c]; } for (let c = 0; c < 2; c++) { o.bi[i * 2 + c] = m.bi[r * 2 + c]; o.bw[i * 2 + c] = m.bw[r * 2 + c]; } }); return o; }

// 每個頂點 20 位元組：位置 3×i16（13 位元）、骨頭 2、法線 3×i8、權重、貼圖座標 2×u16（0~4095）、陰影、發光、皮毛、描邊。精度剛好就好，檔案才壓得小
export function pack(m, meta = {}) {
  const S = 20, n = m.n, buf = new ArrayBuffer(n * S), dv = new DataView(buf); let sc = 0; for (const v of m.pos) sc = Math.max(sc, Math.abs(v)); sc = Math.ceil(sc * 100) / 100;
  for (let i = 0; i < n; i++) {
    const a = i * S; for (let c = 0; c < 3; c++) { dv.setInt16(a + c * 2, Math.round(m.pos[i * 3 + c] / sc * 4095), true); dv.setInt8(a + 8 + c, Math.round(m.nor[i * 3 + c] * 31)); dv.setUint8(a + 16 + c, Math.round(clamp(m.aux[i * 3 + c]) * 31)); }
    dv.setUint8(a + 6, m.bi[i * 2]); dv.setUint8(a + 7, m.bi[i * 2 + 1]); dv.setInt8(a + 11, Math.round(clamp(m.bw[i * 2]) * 31)); for (let c = 0; c < 2; c++) dv.setUint16(a + 12 + c * 2, Math.round(clamp(m.uv[i * 2 + c]) * 4095), true); dv.setUint8(a + 19, m.wh !== undefined && i >= m.wh ? 0 : 1);
  }
  const ind = new Uint32Array(m.idx), [remap] = MeshoptEncoder.reorderMesh(ind, true, true);
  const src = new Uint8Array(buf), dst = new Uint8Array(buf.byteLength); for (let i = 0; i < n; i++) dst.set(src.subarray(i * S, i * S + S), remap[i] * S);
  const vb = MeshoptEncoder.encodeVertexBufferLevel(dst, n, S, 3, 1), ib = MeshoptEncoder.encodeIndexBuffer(new Uint8Array(ind.buffer), ind.length, 4);
  return { vb, ib, n, t: ind.length, s: sc, ...meta };
}
