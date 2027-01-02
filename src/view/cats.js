// 讀模型檔、做出一隻一隻的貓
import * as THREE from 'three';
import { MeshoptDecoder } from 'meshoptimizer/decoder';
import { catMaterials, propMaterials, geometry, texture } from './catmat.js';
import { Rig } from './rig.js';
import { RIG } from './beast.js';
const cache = new Map(); let base = 'app/models/';
export const setBase = b => { base = b; };
const pic = async b => { const q = new Blob([b], { type: 'image/webp' }); try { return await createImageBitmap(q, { premultiplyAlpha: 'none', colorSpaceConversion: 'none' }); } catch { const i = new Image(); i.src = URL.createObjectURL(q); await i.decode(); URL.revokeObjectURL(i.src); return i; } };
export async function decode(ab) { // [u32 標頭長度][JSON][頂點][索引][顏色圖][起伏圖]
  const dv = new DataView(ab), hl = dv.getUint32(0, true), meta = JSON.parse(new TextDecoder().decode(new Uint8Array(ab, 4, hl))); let o = 4 + hl;
  const vb = new Uint8Array(ab, o, meta.vl); o += meta.vl; const ib = new Uint8Array(ab, o, meta.il); o += meta.il; const [, l1, l2] = meta.tx, im = [pic(new Uint8Array(ab, o, l1)), pic(new Uint8Array(ab, o + l1, l2))], v = new Uint8Array(meta.n * 20), ix = new Uint8Array(meta.t * 4);
  MeshoptDecoder.decodeVertexBuffer(v, meta.n, 20, vb); MeshoptDecoder.decodeIndexBuffer(ix, meta.t, 4, ib); meta.s *= 32767 / 4095; meta.geo = geometry(v, meta.n, new Uint32Array(ix.buffer)); if (!meta.prop) { const q = new DataView(v.buffer); let t = 0; for (let i = 0; i < meta.n; i++) { const b = v[i * 20 + 6]; if (b >= 3 && b <= 5) t = Math.max(t, q.getInt16(i * 20 + 2, true)); } meta.tall = t / 32767 * meta.s; } meta.imgs = await Promise.all(im); meta.maps = meta.imgs.map(texture); return meta; // tall：連耳朵帽子的高度
}
export function loadModel(id) {
  if (!cache.has(id)) cache.set(id, (async () => { await MeshoptDecoder.ready; for (let k = 0; ; k++) { try { const r = await fetch(base + id + '.bin' + (globalThis.__V ? '?v=' + globalThis.__V : '')); if (!r.ok) throw new Error(r.status + ' ' + id); const m = await decode(await r.arrayBuffer()); cache.get(id).done = m; return m; } catch (e) { if (k > 2) { cache.delete(id); throw e; } await new Promise(s => setTimeout(s, 500 * (k + 1))); } } })());
  return cache.get(id);
}
export const ready = id => cache.get(id)?.done;
let seed = 1;
export class Cat {
  constructor(meta, o = {}) {
    this.meta = meta; this.rig = new (RIG[meta.rig] || Rig)(meta, o.seed ?? seed++); const m = catMaterials(meta, this.rig.bones); this.u = m.u; this.mats = m; this.pos = new THREE.Vector3(); this.yaw = 0; this.scale = meta.size || 1; this.sq = 1; this.world = new THREE.Matrix4(); this.visible = true; this.lift = 0; this.tilt = 0;
    this.group = new THREE.Group(); this.group.matrixAutoUpdate = false; const mk = (mat, ro) => { const q = new THREE.Mesh(meta.geo, mat); q.frustumCulled = false; q.matrixAutoUpdate = false; q.renderOrder = ro; return q; };
    this.mesh = mk(m.main, 2); this.line = mk(m.line, 1); this.shadow = mk(m.depth, 0); this.group.add(this.mesh, this.line);
  }
  update(t, dt, snap) {
    const s = this.scale, w = this.world, sy = s * this.sq, sx = s / Math.sqrt(this.sq); _q.setFromEuler(_e.set(this.tilt, this.yaw, this.roll || 0, 'YXZ')); w.compose(_p.set(this.pos.x, this.pos.y + this.lift, this.pos.z), _q, _s.set(sx, sy, sx));
    this.rig.update(t, dt, w, snap); this.rig.faceStep(dt, this.u); this.group.visible = this.shadow.visible = this.visible;
  }
  dispose() { this.mats.main.dispose(); this.mats.line.dispose(); this.mats.depth.dispose(); this.group.removeFromParent(); this.shadow.removeFromParent(); }
}
// 沒有骨架的東西：投射物、擺設、天敵
export class Prop {
  constructor(meta, o = {}) {
    this.meta = meta; const m = propMaterials(meta); this.u = m.u; this.mats = m; this.pos = new THREE.Vector3(); this.rot = new THREE.Euler(0, 0, 0, 'YXZ'); this.scale = o.scale || 1; this.sq = 1; this.visible = true; this.group = new THREE.Group();
    const mk = (mat, ro) => { const q = new THREE.Mesh(meta.geo, mat); q.frustumCulled = false; q.matrixAutoUpdate = false; q.renderOrder = ro; return q; }; this.mesh = mk(m.main, 2); this.group.matrixAutoUpdate = false; this.group.add(this.mesh); if (o.line !== false) { this.line = mk(m.line, 1); this.group.add(this.line); } this.shadow = mk(m.depth, 0); this.parts = [this.mesh, this.line, this.shadow].filter(Boolean); this.update();
  }
  update() { const s = this.scale; _q.setFromEuler(this.rot); _m.compose(this.pos, _q, _s.set(s / Math.sqrt(this.sq), s * this.sq, s / Math.sqrt(this.sq))); for (const p of this.parts) { p.matrix.copy(_m); p.matrixWorld.copy(_m); } this.group.visible = this.shadow.visible = this.visible; }
  dispose() { this.mats.main.dispose(); this.mats.line.dispose(); this.mats.depth.dispose(); this.group.removeFromParent(); this.shadow.removeFromParent(); }
}
const _m = new THREE.Matrix4(), _q = new THREE.Quaternion(), _e = new THREE.Euler(), _p = new THREE.Vector3(), _s = new THREE.Vector3();
