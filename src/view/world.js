// 舞台：相機、天色、花磚棋盤、老宅天井
import * as THREE from 'three';
import { WP, SQ, CELLS, toField } from '../sim/hex.js';
import { G, LIGHT, LIN, Shadow } from './shade.js';
import { propMaterials, texture, UV } from './catmat.js';
import { loadModel } from './cats.js';
import { tileAtlas, floorTex, terrazzo, facade, roofTex, KEYS } from './tiles.js';
export const S = 1.18, BENCH_Z = 4.98, BENCH_Y = 0.35;
// 把幾張正方形的圖塞進一大張：大的先放，每次找最低的空位。回傳每張的位置和總寬高
export function jigsaw(list, W = 1536, G = 32) { const top = new Array(W / G).fill(0), at = {}; for (const [id, s] of [...list].sort((a, b) => b[1] - a[1])) { const n = Math.ceil(s / G); let bx = 0, by = 1e9; for (let x = 0; x + n <= top.length; x++) { const y = Math.max(...top.slice(x, x + n)); if (y < by) { by = y; bx = x; } } for (let x = bx; x < bx + n; x++) top[x] = by + n; at[id] = [bx * G, by * G]; } return [at, W, Math.max(...top) * G]; }
export const hexXZ = i => [(WP[i][0] - 2.75) * S, (WP[i][1] - 3.5 * SQ) * S];
export const slotXYZ = pos => { if (pos < 24) { const [x, z] = hexXZ(toField(pos, 0)); return [x, 0.05, z]; } return [(pos - 28) * 0.80, BENCH_Y, BENCH_Z]; };
const C = (r, g, b) => [r, g, b];
// 一局從下午打到天亮：主光方向／顏色、天光、地光、邊光、燈籠、曝光、背景色
const SKY = [
  { d: [0.50, 0.95, 0.42], k: C(0.92, 0.82, 0.66), s: C(0.40, 0.45, 0.52), g: C(0.28, 0.24, 0.20), r: C(0.55, 0.55, 0.55), l: 0.0, e: 1.0, b: '#8fb0a0' }, // 下午
  { d: [0.95, 0.62, 0.30], k: C(1.05, 0.66, 0.36), s: C(0.36, 0.34, 0.50), g: C(0.30, 0.21, 0.20), r: C(0.95, 0.60, 0.40), l: 0.35, e: 1.0, b: '#c98a66' }, // 黃昏
  { d: [-0.70, 0.85, 0.25], k: C(0.44, 0.42, 0.62), s: C(0.30, 0.33, 0.56), g: C(0.24, 0.20, 0.28), r: C(0.62, 0.55, 0.85), l: 0.8, e: 1.06, b: '#3f4a72' }, // 入夜
  { d: [-0.45, 0.95, 0.45], k: C(0.42, 0.52, 0.80), s: C(0.25, 0.31, 0.50), g: C(0.20, 0.18, 0.25), r: C(0.50, 0.65, 1.0), l: 1.0, e: 1.1, b: '#1f2a4a' }, // 深夜
  { d: [0.25, 1.0, 0.50], k: C(0.52, 0.46, 0.80), s: C(0.28, 0.25, 0.48), g: C(0.22, 0.17, 0.27), r: C(0.80, 0.55, 1.0), l: 1.0, e: 1.1, b: '#2c2350' }, // 半夜三點
  { d: [0.85, 0.60, -0.15], k: C(1.0, 0.74, 0.62), s: C(0.42, 0.42, 0.56), g: C(0.30, 0.25, 0.28), r: C(1.0, 0.75, 0.70), l: 0.45, e: 1.04, b: '#d8a8a0' }, // 天亮
];
export const SKYNAME = ['下午', '黃昏', '入夜', '深夜', '半夜三點', '天亮'];
const TILE_V = /* glsl */`in vec4 aT; in vec4 aH; out vec3 vW,vN; out vec2 vU; out vec4 vT,vH; out float vTop; void main(){ vec4 w=instanceMatrix*vec4(position,1.); w.y+=aT.z; vW=w.xyz; vN=normal; vTop=step(.9,normal.y); vU=uv; vT=aT; vH=aH; gl_Position=projectionMatrix*viewMatrix*w; }`;
const TILE_F = /* glsl */`in vec3 vW,vN; in vec2 vU; in vec4 vT,vH; in float vTop; out vec4 o; uniform sampler2D uTile; uniform float uDim;
void main(){ float ti=floor(vT.x+.5); vec2 cell=vec2(mod(ti,3.),floor(ti/3.+.01)); vec2 uv=(cell+clamp(vU,.004,.996))/3.; uv.y=1.-uv.y; vec3 c=vTop>.5?texture(uTile,uv).rgb:vec3(.55,.47,.38); c=lin(c)*vT.y*mix(1.,.74,uLamp); vec2 q=vU-.5; float e=max(abs(q.x)*1.1547,abs(q.x)*.57735+abs(q.y)); // 六角形內的距離
 vec3 V=normalize(cameraPosition-vW); vec3 L=lit(c,normalize(vN),vW,V,mix(1.,.72,smoothstep(.40,.5,e)),vTop*.35,0.,0.);
 if(vTop>.5){ float ring=smoothstep(.34,.47,e); L=mix(L,vH.rgb*1.2,vH.a*mix(.34,.95,ring)*(.85+.15*sin(uTime*5.))); } float gy=dot(L,vec3(.3,.55,.15)); L=mix(vec3(gy),L,mix(.72,1.,uDim))*mix(.55,1.,uDim); o=vec4(tone(L),1.); }`;
const PL_V = `out vec3 vW,vN; out vec2 vU; void main(){ vec4 w=modelMatrix*vec4(position,1.); vW=w.xyz; vN=normalize(mat3(modelMatrix)*normal); vU=uv; gl_Position=projectionMatrix*viewMatrix*w; }`;
const PL_F = /* glsl */`in vec3 vW,vN; in vec2 vU; out vec4 o; uniform sampler2D uMap,uGlow; uniform vec4 uP; uniform float uDim; // x 光澤 y 發光 z 遠處變暗
void main(){ vec3 c=lin(texture(uMap,vU).rgb)*mix(1.,.46,uLamp); vec3 V=normalize(cameraPosition-vW); vec3 L=lit(c,normalize(vN),vW,V,1.,uP.x,0.,0.); if(uP.y>.5){ vec3 g=lin(texture(uGlow,vU).rgb); L=mix(L,g*1.9,uLamp*max(max(g.r,g.g),g.b)); } float d=length(vW.xz*vec2(.8,1.)); L*=mix(1.,mix(.3,1.,smoothstep(17.,6.5,d)),uP.z)*mix(.6,1.,uDim); o=vec4(tone(L),1.); }`;
const DIM = { value: 1 };
const plane = (w, h, map, o = {}) => { const m = new THREE.ShaderMaterial({ glslVersion: THREE.GLSL3, vertexShader: PL_V, fragmentShader: LIGHT + LIN + PL_F, uniforms: { ...G, uDim: DIM, uMap: { value: map }, uGlow: { value: o.glow || map }, uP: { value: new THREE.Vector4(o.gloss || 0, o.glow ? 1 : 0, o.fade ?? 0.8, 0) } } }); const g = new THREE.PlaneGeometry(w, h); if (o.uv) { const u = g.attributes.uv; for (let i = 0; i < u.count; i++) u.setXY(i, o.uv[0] + u.getX(i) * o.uv[2], o.uv[1] + u.getY(i) * o.uv[3]); } const q = new THREE.Mesh(g, m); q.frustumCulled = false; return q; };

export class World {
  constructor(canvas, o = {}) {
    const r = this.r = new THREE.WebGLRenderer({ canvas, antialias: o.aa !== false, powerPreference: 'high-performance', preserveDrawingBuffer: !!o.keep }); r.outputColorSpace = THREE.LinearSRGBColorSpace; r.autoClear = false; r.info.autoReset = false; this.maxDpr = o.dpr || 2; this.dpr = 1;
    this.scene = new THREE.Scene(); this.scene.matrixWorldAutoUpdate = true; this.cam = new THREE.PerspectiveCamera(30, 1, 1, 90); this.sh = new Shadow(o.shadow || 1536); this.t = 0; this.shake = 0; this.pitch = 47; this.reg = null; this.regT = null; this.sky = 0; this.skyT = 0; this.off = [0, 0]; this.dist = 20; this.time = { value: 0 }; this.dim = 1; this.dip = 0; this.build();
  }
  build() {
    const g = new THREE.CylinderGeometry(0.5 * S / Math.cos(Math.PI / 6) * 0.968, 0.5 * S / Math.cos(Math.PI / 6) * 0.985, 0.09, 6, 1); // 尖角朝上的六角磚
    const p = g.attributes.position, u = g.attributes.uv, R = 0.5 * S / Math.cos(Math.PI / 6); for (let i = 0; i < p.count; i++) u.setXY(i, p.getX(i) / (2 * R) + 0.5, p.getZ(i) / (2 * R) + 0.5);
    const n = this.tileN = CELLS + 9, im = this.tiles = new THREE.InstancedMesh(g, new THREE.ShaderMaterial({ glslVersion: THREE.GLSL3, vertexShader: TILE_V, fragmentShader: LIGHT + LIN + TILE_F, uniforms: { ...G, uTile: { value: tileAtlas() }, uDim: DIM } }), CELLS); im.frustumCulled = false; const m = new THREE.Matrix4(); this.aT = new THREE.InstancedBufferAttribute(new Float32Array(CELLS * 4), 4); this.aH = new THREE.InstancedBufferAttribute(new Float32Array(CELLS * 4), 4); g.setAttribute('aT', this.aT); g.setAttribute('aH', this.aH); for (let i = 0; i < CELLS; i++) { const [x, z] = hexXZ(i); im.setMatrixAt(i, m.makeTranslation(x, 0.005, z)); this.aT.setXYZW(i, 0, 0.94 + ((i * 7919) % 13) / 110, 0, 0); } this.scene.add(im); this.hl = new Map();
    const ft = floorTex(); const fl = this.floor = plane(44, 44, ft, { uv: [0, 0, 9, 9], gloss: 0.06, fade: 1 }); fl.rotation.x = -Math.PI / 2; fl.position.y = -0.07; this.scene.add(fl); const sl = plane(8.9, 8.35, terrazzo(), { uv: [0, 0, 2.4, 2.25], gloss: 0.5, fade: 0 }); sl.rotation.x = -Math.PI / 2; sl.position.set(0, -0.035, 0); this.scene.add(sl);
    const brass = new THREE.ShaderMaterial({ glslVersion: THREE.GLSL3, vertexShader: PL_V, fragmentShader: LIGHT + LIN + `in vec3 vW,vN; in vec2 vU; out vec4 o; void main(){ o=vec4(tone(lit(lin(vec3(.86,.66,.30)),normalize(vN),vW,normalize(cameraPosition-vW),1.,.8,.05,0.)),1.);}`, uniforms: G }); for (const [x, z, w, d] of [[0, -4.06, 8.72, 0.05], [0, 4.06, 8.72, 0.05], [-4.33, 0, 0.05, 8.12], [4.33, 0, 0.05, 8.12]]) { const q = new THREE.Mesh(new THREE.BoxGeometry(w, 0.05, d), brass); q.position.set(x, -0.028, z); this.scene.add(q); }
    const [fc, fg] = facade(), H = 3.7, Wd = H * 2048 / 768, wz = -6.35; const main = plane(Wd, H, fc, { glow: fg, fade: 0.25 }); main.position.set(0, H / 2 - 0.07, wz); this.scene.add(main); const sw = Wd * 0.37; for (const s of [1, -1]) for (const k of [0, 1]) { const q = plane(sw, H, fc, { glow: fg, uv: s * (k ? -1 : 1) > 0 ? [0.37, 0, -0.37, 1] : [0, 0, 0.37, 1], fade: 0.9 }); q.position.set(s * (Wd / 2 + sw * (k + 0.5)), H / 2 - 0.07, wz); this.scene.add(q); }
    for (const s of [1, -1]) { const q = plane(15, 1.5, fc, { uv: [0.0, 0.02, 0.36, 0.26], fade: 1 }); q.rotation.y = -s * Math.PI / 2; q.position.set(s * 12.2, 0.68, 0.4); this.scene.add(q); }
    const rf = plane(44, 9, roofTex(), { uv: [0, 0, 26, 5], fade: 0.5 }); rf.rotation.x = -Math.PI / 2 + 0.62; rf.position.set(0, H - 0.18 + Math.sin(0.62) * 4.5, wz + 0.55 - Math.cos(0.62) * 4.5); this.scene.add(rf); const ev = new THREE.Mesh(new THREE.BoxGeometry(44, 0.16, 0.12), new THREE.ShaderMaterial({ glslVersion: THREE.GLSL3, vertexShader: PL_V, fragmentShader: LIGHT + LIN + `in vec3 vW,vN; in vec2 vU; out vec4 o; void main(){ o=vec4(tone(lit(lin(vec3(.34,.16,.10)),normalize(vN),vW,normalize(cameraPosition-vW),.8,.2,0.,0.)),1.);}`, uniforms: G })); ev.position.set(0, H - 0.22, wz + 0.52); this.scene.add(ev);
    this.setSky(0, true);
  }
  // 擺設：網格合成一個、貼圖拼成一大張，整個天井只畫一次
  async dress() {
    const L = [['bench', -2.4, BENCH_Z, 0, 1], ['bench', 0, BENCH_Z, Math.PI, 1], ['bench', 2.4, BENCH_Z, 0, 1], ['lamp', -2.15, -6.0, 0, 1.25, 2.72], ['lamp', 2.15, -6.0, 0.4, 1.25, 2.72], ['potA', -3.45, -5.55, 0.3, 1.25], ['potB', 3.45, -5.55, 0, 1.3], ['potC', -1.95, -5.85, 0, 1.1], ['potC', 4.35, -5.7, 1, 1.25], ['jar', -4.75, -5.35, 0, 1.15], ['potB', -6.1, -5.5, 2, 1.35], ['stool', 5.25, -4.9, 0.3, 1.25], ['fan', 5.3, -4.9, -0.7, 1.1, 0.58], ['crate', 5.95, 3.6, 0.35, 1.25], ['crate', 6.0, 3.55, 0.1, 1.2, 0.55], ['stool', -5.6, 3.7, 0.5, 1.25], ['stool', -6.6, 2.6, 0, 1.25], ['teapot', -6.7, -0.6, 0.4, 1.5], ['stool', -5.75, -2.0, 0.1, 1.2], ['stool', -7.9, 0.7, 0.9, 1.2], ['scooter', 7.0, -0.7, -0.5, 1.7], ['potA', 5.6, -3.0, 1, 1.35], ['potC', 6.3, -2.9, 0, 1.3], ['potA', -5.7, -4.3, 2, 1.1], ['tree', -9.6, -3.9, 0, 1.9], ['tree', 9.9, -4.2, 2, 2.0], ['water', 8.6, 3.9, 0, 1.25], ['jar', -8.6, 3.6, 1, 1.45], ['potB', -7.6, 4.2, 0, 1.4], ['potA', 7.3, 4.7, 0, 1.4], ['boxc', 5.35, 1.35, -0.3, 1.05], ['box', -5.45, 1.25, 0.5, 1.05], ['slipper', 1.25, -5.6, 0.25, 1.15], ['slipper', 0.86, -5.65, 0.05, 1.15]];
    const ids = [...new Set(L.map(l => l[0]))], M = Object.fromEntries(await Promise.all(ids.map(async i => [i, await loadModel(i)]))); let nv = 0, ni = 0; for (const l of L) { nv += M[l[0]].n; ni += M[l[0]].t; }
    const [spot, tw, th] = jigsaw(ids.map(id => [id, M[id].tx[0]])), sheet = (k, f) => { const c = document.createElement('canvas'); c.width = tw * f; c.height = th * f; const x = c.getContext('2d'); x.imageSmoothingQuality = 'high'; for (const id of ids) { const [a, b] = spot[id], w = M[id].tx[0]; x.drawImage(M[id].imgs[k], a * f, b * f, w * f, w * f); } return texture(c); }, maps = [sheet(0, 1), sheet(1, 0.5)];
    const P = new Float32Array(nv * 3), N = new Float32Array(nv * 3), U = new Float32Array(nv * 2), Mt = new Uint8Array(nv * 4), I = new Uint32Array(ni); let v = 0, i = 0; const m = new THREE.Matrix4(), q = new THREE.Quaternion(), a = new THREE.Vector3(), nm = new THREE.Matrix3();
    for (const [id, x, z, ry, sc, y = 0] of L) { const o = M[id], g = o.geo, p = g.attributes.position.array, n = g.attributes.aN.array, uv = g.attributes.aU.array, [tx, ty] = spot[id], w = o.tx[0]; m.compose(a.set(x, y - 0.06, z), q.setFromEuler(new THREE.Euler(0, ry, 0)), new THREE.Vector3(sc, sc, sc)); nm.setFromMatrix4(m); for (let k = 0; k < o.n; k++) { a.set(p[k * 4] / 32767 * o.s, p[k * 4 + 1] / 32767 * o.s, p[k * 4 + 2] / 32767 * o.s).applyMatrix4(m).toArray(P, (v + k) * 3); a.set(n[k * 4], n[k * 4 + 1], n[k * 4 + 2]).applyMatrix3(nm).normalize().toArray(N, (v + k) * 3); U[(v + k) * 2] = (tx + uv[k * 2] / 4095 * w) / tw / UV; U[(v + k) * 2 + 1] = (ty + uv[k * 2 + 1] / 4095 * w) / th / UV; } Mt.set(g.attributes.aM.array, v * 4); const ix = g.index.array; for (let k = 0; k < ix.length; k++) I[i + k] = ix[k] + v; v += o.n; i += ix.length; }
    const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.BufferAttribute(P, 3)); g.setAttribute('aN', new THREE.BufferAttribute(N, 3)); g.setAttribute('aU', new THREE.BufferAttribute(U, 2)); g.setAttribute('aM', new THREE.BufferAttribute(Mt, 4, true)); g.setIndex(new THREE.BufferAttribute(I, 1)); const mat = propMaterials({ s: 1, maps }); this.decoU = mat.u; mat.u.uDeco.value = 0.52; const mk = (mt, ro) => { const q = new THREE.Mesh(g, mt); q.frustumCulled = false; q.renderOrder = ro; return q; }; this.scene.add(mk(mat.main, 0), mk(mat.line, -1)); this.sh.scene.add(mk(mat.depth, 0));
    G.uLampP.value[0].set(-2.3, 2.3, -4.9, 2.4); G.uLampP.value[1].set(2.3, 2.3, -4.9, 2.4); G.uLampP.value[2].set(-5.2, 2.2, 1.6, 1.7); G.uLampP.value[3].set(5.2, 2.2, 1.6, 1.7);
  }
  // 花色：自己的地盤與對手的地盤
  clan(mine, foe) { const a = KEYS.indexOf(mine), b = KEYS.indexOf(foe); for (let i = 0; i < CELLS; i++) this.aT.setX(i, i < CELLS / 2 ? b : a); this.aT.needsUpdate = true; }
  light(i, col, a) { this.hl.set(i, [col, a]); } lights(clear) { if (clear) this.hl.clear(); }
  setSky(v, now) { this.skyT = Math.max(0, Math.min(SKY.length - 1, v)); if (now) this.sky = this.skyT; }
  applySky() {
    const i = Math.min(SKY.length - 2, this.sky | 0), t = this.sky - i, a = SKY[i], b = SKY[i + 1], k = (x, y) => x + (y - x) * t, v = (o, x, y) => o.value.setRGB(k(x[0], y[0]), k(x[1], y[1]), k(x[2], y[2])); G.uKeyDir.value.set(k(a.d[0], b.d[0]), k(a.d[1], b.d[1]), k(a.d[2], b.d[2])).normalize(); v(G.uKey, a.k, b.k); v(G.uSky, a.s, b.s); v(G.uGround, a.g, b.g); v(G.uRim, a.r, b.r); G.uLamp.value = k(a.l, b.l); G.uExpo.value = k(a.e, b.e); const c = new THREE.Color(a.b).lerp(new THREE.Color(b.b), t); c.convertLinearToSRGB(); this.r.setClearColor(c, 1); this.bg = '#' + c.getHexString();
  }
  // 讓棋盤剛好放進畫面上沒被介面擋住的區域
  resize(w, h, dpr) { this.w = w; this.h = h; this.dpr = Math.min(this.maxDpr, dpr || 1); this.r.setPixelRatio(this.dpr); this.r.setSize(w, h, false); this.cam.aspect = w / h; G.uRes.value.set(w * this.dpr, h * this.dpr); if (this.regT) this.region(this.regT, true); }
  region(g, now) { this.regT = { ...g, p: g.p ?? 47 + Math.max(0, Math.min(10, (g.h / g.w - 0.82) * 34)) }; if (now || !this.reg) { this.reg = { ...this.regT }; this.box = this.goal(); } }
  // 鏡頭要框住的範圍 [左, 右, 後, 前, 長板凳]：平常是整個棋盤，開打時跟著貓
  goal() { const f = this.focus; return f ? [...f, f[3]] : [-3.9, 3.9, -3.9, 3.6, this.regT?.bench === false ? 4.1 : BENCH_Z + 0.45]; } // 直的空間夠，鏡頭就站高一點，前後排的貓比較不會互相擋住
  fit() {
    const { cam, w, h, reg: R } = this, [x0, x1, z0, z1, zb] = this.box, cx = (x0 + x1) / 2, pts = []; for (const x of [x0, x1]) pts.push([x, 0, z0], [cx + (x - cx) * 0.86, 1.45, z0 + 0.3], [x, 0, z1], [cx + (x - cx) * 0.915, 0.2, zb]);
    const f = (R.p || this.pitch) * Math.PI / 180, v = new THREE.Vector3(), zc = (z0 + z1) / 2 + 0.15; let lo = 9, hi = 60, bb; cam.clearViewOffset(); for (let k = 0; k < 16; k++) { const d = (lo + hi) / 2; cam.position.set(cx, Math.sin(f) * d, Math.cos(f) * d + zc); cam.lookAt(cx, 0, zc); cam.updateMatrixWorld(); cam.updateProjectionMatrix(); bb = [1e9, 1e9, -1e9, -1e9]; for (const p of pts) { v.set(...p).project(cam); const X = (v.x * 0.5 + 0.5) * w, Y = (0.5 - v.y * 0.5) * h; bb[0] = Math.min(bb[0], X); bb[1] = Math.min(bb[1], Y); bb[2] = Math.max(bb[2], X); bb[3] = Math.max(bb[3], Y); } if (bb[2] - bb[0] > R.w || bb[3] - bb[1] > R.h) lo = d; else hi = d; }
    const dx = (bb[0] + bb[2]) / 2 - (R.x + R.w / 2), dy = (bb[1] + bb[3]) / 2 - (R.y + R.h / 2); cam.setViewOffset(w, h, dx + this.off[0], dy + this.off[1], w, h); cam.updateProjectionMatrix(); cam.updateMatrixWorld(); this.hexPx = this.toScreen(cx + 0.59, 0, zc)[0] - this.toScreen(cx - 0.59, 0, zc)[0];
  }
  ray(x, y, y0 = 0) { const v = new THREE.Vector3(x / this.w * 2 - 1, 1 - y / this.h * 2, 0.5).unproject(this.cam).sub(this.cam.position).normalize(), t = (y0 - this.cam.position.y) / v.y; return [this.cam.position.x + v.x * t, this.cam.position.z + v.z * t]; }
  toScreen(x, y, z) { const v = new THREE.Vector3(x, y, z).project(this.cam); return [(v.x * 0.5 + 0.5) * this.w, (0.5 - v.y * 0.5) * this.h]; }
  // 開打時地板轉暗、大招再暗一下，讓貓和特效跳出來
  mood(dt) { this.dip = Math.max(0, this.dip - dt * 1.7); const d = Math.max(0, this.dim - Math.min(1, this.dip * 1.6) * 0.55); DIM.value += (d - DIM.value) * Math.min(1, dt * 9); }
  frame(dt) {
    this.t += dt; G.uTime.value = this.t; if (Math.abs(this.skyT - this.sky) > 1e-3) { this.sky += (this.skyT - this.sky) * Math.min(1, dt * 0.9); this.applySky(); } else if (!this.bg) this.applySky();
    this.mood(dt); if (this.regT) for (const k of ['x', 'y', 'w', 'h', 'p']) this.reg[k] += (this.regT[k] - this.reg[k]) * Math.min(1, dt * 7); if (this.reg) { const B = this.goal(); this.box ||= B; for (let i = 0; i < 5; i++) { const d = B[i] - this.box[i], out = i & 1 || i === 4 ? d > 0 : d < 0; this.box[i] += d * (1 - Math.exp(-dt * (this.focus ? (out ? 3.2 : 1.5) : 5))); } } if (this.shake > 0) { this.shake = Math.max(0, this.shake - dt * 2.6); const a = this.shake * this.shake * 9; this.off[0] = Math.sin(this.t * 71) * a; this.off[1] = Math.cos(this.t * 83) * a; } else this.off[0] = this.off[1] = 0; if (this.reg) this.fit();
    const A = this.aH.array; let ch = false; for (let i = 0; i < CELLS; i++) { const h = this.hl.get(i), a = h ? h[1] : 0, j = i * 4; if (h) { A[j] = h[0][0]; A[j + 1] = h[0][1]; A[j + 2] = h[0][2]; } if (Math.abs(A[j + 3] - a) > 0.004) { A[j + 3] += (a - A[j + 3]) * Math.min(1, dt * 14); ch = true; } } if (ch || this.hl.size) this.aH.needsUpdate = true;
    this.r.info.reset(); this.sh.aim(_c.set(0, 0, 0.3), 7.6); this.sh.render(this.r, c => this.r.render(this.sh.scene, c)); this.r.clear(); this.r.render(this.scene, this.cam);
  }
}
const _c = new THREE.Vector3();
