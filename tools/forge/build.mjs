// 產生所有模型：node tools/forge/build.mjs [id...]；內容沒變的會跳過
import { Worker, isMainThread, parentPort, workerData } from 'node:worker_threads';
import fs from 'node:fs'; import path from 'node:path'; import crypto from 'node:crypto'; import os from 'node:os'; import { fileURLToPath } from 'node:url';
const here = path.dirname(fileURLToPath(import.meta.url)), root = path.join(here, '../..'), out = process.env.OUT || path.join(root, 'app/models');
async function one(id, hi) {
  const { CAST } = await import('./cast.mjs'); const { PROPS } = await import('./props.mjs').catch(() => ({ PROPS: {} })); const { body } = await import('./cat.mjs'); const { hex } = await import('./sdf.mjs'); const { build, pack } = await import('./mesh.mjs'); const t0 = Date.now();
  const write = (p, meta) => { const head = Buffer.from(JSON.stringify(meta)), pad = (4 - (head.length % 4)) % 4, h2 = Buffer.concat([head, Buffer.alloc(pad, 32)]), n = Buffer.alloc(4); n.writeUInt32LE(h2.length); fs.writeFileSync(path.join(out, (hi ? 'hi_' : '') + id + '.bin'), Buffer.concat([n, h2, Buffer.from(p.vb), Buffer.from(p.ib)])); };
  let m, meta;
  if (CAST[id]) {
    const d = CAST[id], b = body(d.body), wear = d.wear ? d.wear(b) : [], r3 = v => +v.toFixed(4);
    m = build({ groups: [b.skin, b.nose, ...wear].filter(g => g && g.length) }, { h: hi ? 0.0095 : 0.0115, tris: hi ? 26000 : Math.round((d.tris || 8800) * 0.78), err: hi ? 0.002 : 0.02 });
    whiskers(m, b.H, d.whisker); const H = b.H, ey = H.c[1] - 0.038 * H.y + (d.eyeY || 0), e = d.eye || [1, 1], f = d.face || {}, rgb = (c, a) => [...hex(c), a];
    // face：ex 眼皮[下垂,斜度,下眼皮,瞳孔寬]、em 眼型[杏眼,上揚,眼線粗,睫毛]、br 眉毛[高,角度,長,粗]、rg 眼圈、ms 嘴型
    meta = { size: d.size || 1, pivots: b.pivots.map(p => p.map(r3)), face: { c: H.c.map(r3), eye: [0.142 * H.x * (d.eyeX || 1), ey - H.c[1], 0.078 * e[0], 0.090 * e[1]].map(r3), iris: d.iris, mouth: r3(H.mouth), blush: d.blush ?? 0.55, open: d.open ?? 1, ex: f.ex, em: f.em, br: f.br, bc: f.bc && rgb(f.bc, 1), rg: f.rg && rgb(f.rg, f.rga ?? 1), ms: f.ms }, top: r3(H.c[1] + H.r[1]) };
  } else { const d = PROPS[id]; if (!d) throw new Error('沒有這個模型：' + id); m = build({ groups: d.groups() }, { h: d.h || 0.012, tris: d.tris || 1500, err: d.err || 0.02, aoScale: d.ao ?? 1 }); meta = { prop: 1, lo: m.lo.map(v => +v.toFixed(3)), hi: m.hi.map(v => +v.toFixed(3)) }; }
  const p = pack(m); write(p, { ...meta, n: p.n, t: p.t, s: p.s, vl: p.vb.length, il: p.ib.length }); return `${id.padEnd(10)} ${String(m.raw).padStart(6)} → ${String(p.t / 3).padStart(5)} 面 ${String(p.n).padStart(5)} 點 ${((p.vb.length + p.ib.length) / 1024).toFixed(0)}KB ${Date.now() - t0}ms`;
}
// 鬍鬚太細，直接加三角形（頂點的描邊寬度設 0）
function whiskers(m, H, o) {
  if (o === 0) return; const col = o || [0.97, 0.96, 0.94], P = [], N = [], I = []; let b = m.n;
  for (const s of [1, -1]) for (const [dy, ang, l] of [[0.012, 10, 0.17], [-0.010, -2, 0.185], [-0.032, -15, 0.16]]) {
    const a = ang * Math.PI / 180, x0 = s * 0.092 * Math.min(1, H.x), y0 = H.c[1] + H.mouth + 0.006 + dy, z0 = H.c[2] + H.r[2] - 0.022 + H.mz, dx = s * Math.cos(a) * 0.93, dy2 = Math.sin(a), dz = -0.32;
    const r = 0.0042, q = [[0, 1], [0.87, -0.5], [-0.87, -0.5]];
    for (let k = 0; k < 2; k++) { const u = k * 0.55, rr = r * (1 - k * 0.35); for (const [e, f] of q) { P.push(x0 + dx * l * u, y0 + dy2 * l * u + f * rr, z0 + dz * l * u + e * rr); N.push(0, f, e); } }
    P.push(x0 + dx * l, y0 + dy2 * l - 0.014, z0 + dz * l); N.push(0, 1, 0);
    for (let j = 0; j < 3; j++) { const n = (j + 1) % 3; I.push(b + j, b + n, b + 3 + j, b + n, b + 3 + n, b + 3 + j, b + 3 + j, b + 3 + n, b + 6); } b += 7;
  }
  const k = P.length / 3, cat = (A, B2, T) => { const r = new T(A.length + B2.length); r.set(A); r.set(B2, A.length); return r; };
  m.pos = cat(m.pos, P, Float32Array); m.nor = cat(m.nor, N, Float32Array); m.col = cat(m.col, Array.from({ length: k }, () => col).flat(), Float32Array); m.aux = cat(m.aux, Array.from({ length: k }, () => [1, 0, 0.25, 0]).flat(), Float32Array);
  m.bi = cat(m.bi, Array(k * 2).fill(3), Uint8Array); m.bw = cat(m.bw, Array.from({ length: k }, () => [1, 0]).flat(), Float32Array); m.idx = cat(m.idx, I, Uint32Array); m.wh = m.n; m.n += k;
}
if (!isMainThread) { (async () => { parentPort.on('message', async ([id, hi]) => { try { parentPort.postMessage([id, await one(id, hi)]); } catch (e) { parentPort.postMessage([id, '失敗 ' + id + ' ' + e.stack]); } }); parentPort.postMessage(null); })(); }
else {
  fs.mkdirSync(out, { recursive: true }); const { CAST } = await import('./cast.mjs'); const { PROPS } = await import('./props.mjs').catch(() => ({ PROPS: {} }));
  const args = process.argv.slice(2), hi = args.includes('--hi'), ids = args.filter(a => !a.startsWith('--')), icons = args.includes('--icons'), all = ids.length ? ids : icons ? Object.keys(PROPS).filter(k => k.startsWith('icon_')) : [...Object.keys(CAST), ...(hi ? [] : Object.keys(PROPS).filter(k => !k.startsWith('icon_')))];
  let i = 0; const N = Math.min(os.cpus().length, all.length); await Promise.all(Array.from({ length: N }, () => new Promise(done => { const w = new Worker(fileURLToPath(import.meta.url)); w.on('message', r => { if (r) console.log(r[1]); if (i < all.length) w.postMessage([all[i++], hi]); else { w.terminate(); done(); } }); w.on('error', e => { console.error(e); done(); }); })));
}
