// 產生所有模型：node tools/forge/build.mjs [id...]；--hi 拍照用的細模型、--icons 裝備圖示；OUT=資料夾 換輸出位置、DUMP=1 另存貼圖
import { Worker, isMainThread, parentPort, workerData } from 'node:worker_threads';
import fs from 'node:fs'; import path from 'node:path'; import crypto from 'node:crypto'; import os from 'node:os'; import { fileURLToPath } from 'node:url';
const here = path.dirname(fileURLToPath(import.meta.url)), root = path.join(here, '../..'), out = process.env.OUT || path.join(root, 'app/models');
async function one(id, hi) {
  const { CAST } = await import('./cast.mjs'), { PROPS } = await import('./props.mjs'), { BEASTS } = await import('./beasts.mjs'), { body } = await import('./cat.mjs'), { hex } = await import('./sdf.mjs'), { surface, reduce, spread, pack } = await import('./mesh.mjs'), { unwrap, bake, webp } = await import('./bake.mjs'), t0 = Date.now();
  let m, meta, S, size, im; const d = CAST[id] || BEASTS[id]?.() || PROPS[id]; if (!d) throw new Error('沒有這個模型：' + id);
  if (CAST[id]) {
    const b = body(d.body), wear = d.wear ? d.wear(b) : [], r3 = v => +v.toFixed(4), H = b.H; size = hi ? 1024 : d.tex || 512;
    S = surface({ groups: [b.skin, b.nose, ...wear].filter(g => g && g.length) }, { h: d.h || 0.0105 }); const low = reduce(S, { tris: hi ? 16000 : Math.round(4300 + 1500 * Math.min(1, (d.body.fluff || 0) + (d.body.curl ? 0.4 : 0))), err: 0.1 }), w = unwrap(low, size, { pad: hi ? 3 : 2, grow: v => low.bi[v * 2] >= 3 && low.bi[v * 2] <= 5, big: 1.28 }); m = spread(low, w); im = bake(S, m, size, { fur: d.fur ?? 1, hd: H.c, swatch: d.whisker || [0.97, 0.96, 0.94] }); im.w = w; whiskers(m, H, d.whisker === 0 ? 0 : 1, size);
    const ey = H.c[1] - 0.038 * H.y + (d.eyeY || 0), e = d.eye || [1, 1], f = d.face || {}, rgb = (c, a) => [...hex(c), a];
    // face：ex 眼皮[下垂,斜度,下眼皮,瞳孔寬]、em 眼型[杏眼,上揚,眼線粗,睫毛]、br 眉毛[高,角度,長,粗]、rg 眼圈、ms 嘴型
    meta = { size: d.size || 1, pivots: b.pivots.map(p => p.map(r3)), face: { c: H.c.map(r3), eye: [0.142 * H.x * (d.eyeX || 1), ey - H.c[1], 0.078 * e[0], 0.090 * e[1]].map(r3), iris: d.iris, mouth: r3(H.mouth), blush: d.blush ?? 0.55, open: d.open ?? 1, ex: f.ex, em: f.em, br: f.br, bc: f.bc && rgb(f.bc, 1), rg: f.rg && rgb(f.rg, f.rga ?? 1), ms: f.ms }, top: r3(H.c[1] + H.r[1]) };
  } else if (BEASTS[id]) { // 天敵：毛、羽毛、鱗片都有，骨頭 3 是頭
    const r3 = v => +v.toFixed(4), q = process.env.FAST ? 1.5 : 1; size = hi ? 1024 : (d.tex || 512) / (q > 1 ? 2 : 1); S = surface({ groups: d.groups }, { h: (d.h || 0.0105) * q }); const low = reduce(S, { tris: hi ? 16000 : d.tris || 4600, err: 0.1 }), w = unwrap(low, size, { pad: hi ? 3 : 2, grow: v => low.bi[v * 2] === 3 || low.bi[v * 2] === 14, big: d.big || 1.28, sw: d.whiskers ? 4 : 0 }); m = spread(low, w); im = bake(S, m, size, { fur: d.fur ?? 1, hd: d.face.c, swatch: d.whiskers && d.swatch }); im.w = w; if (d.whiskers) whiskers(m, d.whiskers, 1, size);
    meta = { id, rig: d.rig, size: d.size || 1, pivots: d.pivots.map(p => p.map(r3)), face: d.face, top: r3(d.face.c[1] + d.face.eye[3] * 2) };
  } else {
    size = hi ? 512 : d.tex || 192; S = surface({ groups: d.groups() }, { h: d.h || 0.010 }); const low = reduce(S, { tris: hi ? 9000 : d.tris || 1500, err: d.err || 0.015, aoScale: d.ao ?? 1, reg: !d.hard }), at = v => S.probe(low.pos[v * 3], low.pos[v * 3 + 1], low.pos[v * 3 + 2]).big, w = unwrap(low, size, { pad: 2, sw: 0, grow: at, big: 1.6, floor: d.floor }); m = spread(low, w); im = bake(S, m, size, { fur: 0 }); im.w = w; if (d.line === 0) m.wh = 0; meta = { prop: 1, lo: m.lo.map(v => +v.toFixed(3)), hi: m.hi.map(v => +v.toFixed(3)) };
  }
  const p = pack(m), A = await webp(im.col, size, hi ? 92 : d.q || 74), D = await webp(im.dat, size, hi ? 92 : d.q2 || 80, hi || d.icon || size < 200 ? size : size / 2); meta = { ...meta, n: p.n, t: p.t, s: p.s, vl: p.vb.length, il: p.ib.length, tx: [size, A.length, D.length] };
  const head = Buffer.from(JSON.stringify(meta)), h2 = Buffer.concat([head, Buffer.alloc((4 - (head.length % 4)) % 4, 32)]), n = Buffer.alloc(4); n.writeUInt32LE(h2.length); fs.writeFileSync(path.join(out, (hi ? 'hi_' : '') + id + '.bin'), Buffer.concat([n, h2, Buffer.from(p.vb), Buffer.from(p.ib), A, D]));
  if (process.env.DUMP) { const sharp = (await import('sharp')).default; await sharp(im.col, { raw: { width: size, height: size, channels: 3 } }).png().toFile(path.join(out, id + '_c.png')); await sharp(im.dat, { raw: { width: size, height: size, channels: 3 } }).png().toFile(path.join(out, id + '_n.png')); }
  return `${id.padEnd(10)} ${String(m.raw).padStart(6)} → ${String(p.t / 3).padStart(5)} 面 ${String(p.n).padStart(5)} 點 ${im.w.charts} 塊 用 ${(im.use * 100).toFixed(0)}% 密度 ${im.w.den.toFixed(0)}｜網格 ${((p.vb.length + p.ib.length) / 1024).toFixed(0)}KB 顏色 ${(A.length / 1024).toFixed(0)}KB 起伏 ${(D.length / 1024).toFixed(0)}KB ${((Date.now() - t0) / 1000).toFixed(1)}s`;
}
// 鬍鬚太細，直接加三角形（頂點的描邊寬度設 0）
function whiskers(m, H, on, size) {
  if (!on) return; const P = [], N = [], I = []; let b = m.n;
  for (const s of [1, -1]) for (const [dy, ang, l] of [[0.012, 10, 0.17], [-0.010, -2, 0.185], [-0.032, -15, 0.16]]) {
    const a = ang * Math.PI / 180, x0 = s * 0.092 * Math.min(1, H.x), y0 = H.c[1] + H.mouth + 0.006 + dy, z0 = H.c[2] + H.r[2] - 0.022 + H.mz, dx = s * Math.cos(a) * 0.93, dy2 = Math.sin(a), dz = -0.32;
    const r = 0.0042, q = [[0, 1], [0.87, -0.5], [-0.87, -0.5]];
    for (let k = 0; k < 2; k++) { const u = k * 0.55, rr = r * (1 - k * 0.35); for (const [e, f] of q) { P.push(x0 + dx * l * u, y0 + dy2 * l * u + f * rr, z0 + dz * l * u + e * rr); N.push(0, f, e); } }
    P.push(x0 + dx * l, y0 + dy2 * l - 0.014, z0 + dz * l); N.push(0, 1, 0);
    for (let j = 0; j < 3; j++) { const n = (j + 1) % 3; I.push(b + j, b + n, b + 3 + j, b + n, b + 3 + n, b + 3 + j, b + 3 + j, b + 3 + n, b + 6); } b += 7;
  }
  const k = P.length / 3, cat = (A, B2, T) => { const r = new T(A.length + B2.length); r.set(A); r.set(B2, A.length); return r; }, rep = a => Array.from({ length: k }, () => a).flat();
  m.pos = cat(m.pos, P, Float32Array); m.nor = cat(m.nor, N, Float32Array); m.uv = cat(m.uv, rep([0.5, (size - 1.5) / size]), Float32Array); m.aux = cat(m.aux, rep([1, 0, 0]), Float32Array);
  m.bi = cat(m.bi, Array(k * 2).fill(3), Uint8Array); m.bw = cat(m.bw, rep([1, 0]), Float32Array); m.idx = cat(m.idx, I, Uint32Array); m.wh = m.n; m.n += k;
}
if (!isMainThread) { (async () => { parentPort.on('message', async ([id, hi]) => { try { parentPort.postMessage([id, await one(id, hi)]); } catch (e) { parentPort.postMessage([id, '失敗 ' + id + ' ' + e.stack]); } }); parentPort.postMessage(null); })(); }
else {
  fs.mkdirSync(out, { recursive: true }); const { CAST } = await import('./cast.mjs'), { PROPS } = await import('./props.mjs'), { BEASTS } = await import('./beasts.mjs');
  const args = process.argv.slice(2), hi = args.includes('--hi'), ids = args.filter(a => !a.startsWith('--')), icons = args.includes('--icons'), all = ids.length ? ids : icons ? Object.keys(PROPS).filter(k => k.startsWith('icon_')) : [...Object.keys(CAST), ...Object.keys(BEASTS), ...(hi ? [] : Object.keys(PROPS).filter(k => !k.startsWith('icon_')))];
  let i = 0; const N = Math.min(os.cpus().length, all.length); await Promise.all(Array.from({ length: N }, () => new Promise(done => { const w = new Worker(fileURLToPath(import.meta.url)); w.on('message', r => { if (r) console.log(r[1]); if (i < all.length) w.postMessage([all[i++], hi]); else { w.terminate(); done(); } }); w.on('error', e => { console.error(e); done(); }); })));
}
