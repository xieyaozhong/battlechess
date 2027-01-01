// 貓的材質：貼圖（顏色、毛流與縫線的起伏）＋骨架，臉（眼睛、嘴巴、腮紅）直接在著色器裡畫，放多大都清楚，也能隨時換表情
import * as THREE from 'three';
import { G, LIGHT, LIN } from './shade.js';

export const UV = 65535 / 4095; // 貼圖座標只用 12 位元，這裡放大回 0~1
const VERT = /* glsl */`
#ifndef PROP
uniform mat4 uB[15];
#endif
uniform float uS; uniform vec2 uRes; uniform float uOut;
in vec4 aN,aM,aB; in vec2 aU; out vec3 vN,vW,vR; out vec4 vM; out vec2 vU;
void main(){ vec3 p=position.xyz*uS;
#ifdef PROP
 mat4 m=modelMatrix;
 #ifdef USE_INSTANCING
 m=m*instanceMatrix;
 #endif
#else
 float w=aB.z; mat4 m=uB[int(aB.x*255.+.5)]*w+uB[int(aB.y*255.+.5)]*(1.-w);
#endif

 vec4 W=m*vec4(p,1.); vec3 n=normalize(mat3(m)*aN.xyz); vN=n; vW=W.xyz; vR=p; vU=aU*${UV.toFixed(7)}; vM=vec4(aM.xyz*8.2258065,aM.w*255.); // vM：陰影、發光、皮毛、描邊
 vec4 mv=viewMatrix*W;
#ifdef OUTLINE
 vec2 q=normalize((mat3(viewMatrix)*n).xy+1e-4)*uOut*vM.w*2./uRes; mv.z+=mix(.004-min(0.,q.y)*-mv.z/projectionMatrix[1][1]*1.25,-.03,smoothstep(.03,.24,p.y)); // 靠近地面、往下描的線往前挪一點點，才不會被地板切斷
 gl_Position=projectionMatrix*mv; gl_Position.xy+=q*gl_Position.w;
#else
 gl_Position=projectionMatrix*mv;
#endif
}`;
const FACE = /* glsl */`
uniform vec3 uHC; uniform vec4 uEP; uniform vec3 uIL,uIR; uniform vec4 uEye,uMo; uniform vec2 uLook;
uniform vec4 uEs,uEm,uBr,uBc,uRg,uMs; // 眼皮[下垂,斜度,下眼皮,瞳孔寬] 眼型[杏眼,上揚,眼線粗,睫毛] 眉毛[高,角度,長,粗] 眉色 眼圈 嘴型[樣式,鬍鬚點,瞳孔光圈,深色貓]
float sg(vec2 p,vec2 a,vec2 b){vec2 q=p-a,d=b-a;return length(q-d*clamp(dot(q,d)/dot(d,d),0.,1.));}
float tp(vec2 p,vec2 a,vec2 b,float r0,float r1){vec2 q=p-a,d=b-a;float t=clamp(dot(q,d)/dot(d,d),0.,1.);return length(q-d*t)-mix(r0,r1,t);}
// 眼睛：mode 0 一般 1 開心^^ 2 用力>< 3 暈@@ 4 閉眼 5 兇 6 愛心
void eye(inout vec3 c,inout float em,vec2 q,float w,float s,vec3 iris,float open,float mode,vec2 look){
 vec3 dk=vec3(.055,.035,.045); float L=length(q);
 if(L>2.2) return; if(uRg.a>0.) c=mix(c,lin(uRg.rgb),uRg.a*(1.-smoothstep(1.26,1.5,L)));
 if(mode>.5&&mode<1.5){ float d=abs(length(q-vec2(0.,-.62))-1.)-.15; d=max(d,-.05-q.y); c=mix(c,dk,1.-smoothstep(-w,w,d)); return; }
 if(mode>1.5&&mode<2.5){ float d=min(sg(q,vec2(.72*s,.62),vec2(-.55*s,0.)),sg(q,vec2(.72*s,-.62),vec2(-.55*s,0.)))-.15; c=mix(c,dk,1.-smoothstep(-w,w,d)); return; }
 if(mode>2.5&&mode<3.5){ float a=atan(q.y,q.x*s)/6.2832+uTime*.9; float k=abs(fract(L*1.9-a)-.5)*1./1.9; float d=max(.17-k,L-1.05); c=mix(c,vec3(1.),(1.-smoothstep(-w,w,L-1.05))*.75); c=mix(c,dk,1.-smoothstep(-w,w,d)); return; }
 if(mode>3.5&&mode<4.5||open<.12){ float d=abs(length(q-vec2(0.,.62))-1.)-.13; d=max(d,q.y+.02); c=mix(c,dk,1.-smoothstep(-w,w,d)); return; }
 if(mode>5.5){ vec2 h=vec2(abs(q.x)*.78,q.y*.78+.62); float d=(h.x+h.y>1.)?length(h-vec2(.25,.75))-.3536:sqrt(min(dot(h-vec2(0.,1.),h-vec2(0.,1.)),dot(h-.5*max(h.x+h.y,0.),h-.5*max(h.x+h.y,0.))))*sign(h.x-h.y); float a=1.-smoothstep(-w,w,d); c=mix(c,vec3(.93,.16,.32),a); em=max(em,a*.5); c=mix(c,vec3(1.),(1.-smoothstep(-w,w,length(q-vec2(-.34,.34))-.16))*.9*a); return; }
 vec2 a2=vec2(q.x*s,q.y); float cs=cos(uEm.y),sn=sin(uEm.y); a2=vec2(a2.x*cs+a2.y*sn,a2.y*cs-a2.x*sn); // 往外為正、外眼角往上轉
 float sl=clamp(uEs.y+(mode>4.5?1.:0.),-1.,1.15), lidT=mix(-1.1,1.12,open)-uEs.x-abs(sl)*.42+sl*a2.x*.62, lidB=-1.25+uEs.z+.16*a2.x*a2.x, th=uEm.z; // 上下眼皮
 float al=uEm.x, e=L-1.; if(al>.01){ float R=sqrt(1.+al*al); e=max(length(a2+vec2(0.,al))-R,length(a2-vec2(0.,al))-R); }
 float o=max(e-th,max(a2.y-lidT-th,lidB-a2.y-th*.7)); if(uEm.w>.5&&uEm.w<1.5) o=min(o,tp(a2,vec2(.78,min(.3,lidT)),vec2(1.5,min(.3,lidT)+.42),.15,.01));
 if(uEm.w>1.5) for(int i=0;i<3;i++){ float g=.28+.40*float(i); vec2 k=vec2(cos(g),sin(g)),b0=k*1.06; b0.y=min(b0.y,lidT+.08); o=min(o,tp(a2,b0,b0+k*vec2(.42,.36),.10,.015)); }
 c=mix(c,dk,1.-smoothstep(-w,w,o)); float in1=max(e,max(a2.y-lidT,lidB-a2.y)); float a=1.-smoothstep(-w,w,in1);
 vec3 ic=mix(iris*1.22+.07,iris*.42,smoothstep(-.75,.95,q.y)); ic=mix(ic,iris*.35,smoothstep(.72,1.,L)*.8);
 vec2 p=q-look*vec2(.28,.22); float pu=length(p/vec2(uEs.w,mix(.84,.74,smoothstep(.2,.45,uEs.w))))-1.; if(uMs.z>0.) ic+=(iris*1.5+.18)*uMs.z*(1.-smoothstep(.06,.24,abs(pu-.30)));
 ic=mix(ic,vec3(.03,.02,.035),1.-smoothstep(-w*1.6,w*1.6,pu));
 ic+=iris*.55*(1.-smoothstep(.15,.5,length((q-vec2(0.,-.62))/vec2(1.3,.75))));
 ic*=mix(1.,.62,smoothstep(.2,.0,lidT-a2.y));
 float hl=1.-smoothstep(.27-w,.27+w,length((q-vec2(-.34,min(.42,lidT-.34)))/vec2(1.,1.1))); hl=max(hl,(1.-smoothstep(.13-w,.13+w,length(q-vec2(.36,-.38))))*.85); hl*=step(a2.y,lidT);
 ic=mix(ic,vec3(1.),hl); c=mix(c,ic,a); em=max(em,a*mix(.32,.9,hl)); }
void face(inout vec3 c,inout float em,inout float gl,vec3 r){ vec2 p=r.xy-uHC.xy; if(r.z<uHC.z+.06) return;
 float s=sign(p.x+1e-5); vec2 q=(p-vec2(s*uEP.x,uEP.y))/uEP.zw; vec3 dk=mix(vec3(.16,.07,.08),vec3(.50,.30,.28),uMs.w);
 float bl=uMo.w*(1.-smoothstep(.35,1.,length((p-vec2(s*(uEP.x+.062),uEP.y-.108))/vec2(.056,.034)))); c=mix(c,vec3(.93,.36,.36),bl*.55);
 vec2 fq=fwidth(p)/uEP.zw; eye(c,em,q,max(fq.x,fq.y)*.9+.004,s,s>0.?uIL:uIR,s>0.?uEye.x:uEye.y,uEye.z,uLook);
 if(uBc.a>0.&&uEye.z<5.5){ vec2 b=vec2(p.x*s-uEP.x,p.y-uEP.y-uEP.w*1.2-uBr.x),v=vec2(cos(uBr.y),sin(uBr.y))*uBr.z; float w=fwidth(p.x)*.9+.0006,d=tp(b,-v,v,uBr.w*1.15,uBr.w*.5); c=mix(c,lin(uBc.rgb),(1.-smoothstep(-w,w,d))*uBc.a); }
 // 嘴：0 ω 1 不爽 2 虎牙 3 壞笑 4 吐舌；md 1 張嘴 2 笑 3 抿嘴笑
 vec2 m=p-vec2(0.,uMo.x); float w=fwidth(p.x)*.9+.0006, md=uMo.z, st=uMs.x;
 if(abs(m.x)<.13&&abs(m.y)<.12){
  if(uMs.y>0.){ vec2 k=vec2(abs(m.x),m.y); float d=min(min(length(k-vec2(.050,-.001)),length(k-vec2(.068,-.012))),length(k-vec2(.066,.010)))-.0042; c=mix(c,dk,(1.-smoothstep(-w,w,d))*uMs.y); }
  if(md>.5&&md<1.5){ float k=uMo.y; float d=length((m-vec2(0.,-.028*k))/vec2(.036,.040*k))-1.; d*=.03; c=mix(c,vec3(.36,.07,.10),1.-smoothstep(-w,w,d)); float t=length((m-vec2(0.,-.05*k))/vec2(.026,.022*k))-1.; c=mix(c,vec3(.95,.5,.52),(1.-smoothstep(-w,w,t*.02))*(1.-smoothstep(-w,w,d))); if(st>1.5&&st<2.5){ float f=max(abs(abs(m.x)-.019)-.007*clamp((m.y+.030)/.020,0.,1.),m.y+.008); c=mix(c,vec3(1.),1.-smoothstep(-w,w,f)); } }
  bool plain=md<.5; float y=abs(m.x),d;
  if(plain&&st>.5&&st<1.5){ d=abs(length(m-vec2(0.,-.050))-.044)-.0056; d=max(d,-.030-m.y); d=min(d,sg(m,vec2(0.,.020),vec2(0.,-.006))-.0048); }
  else if(plain&&st>2.5&&st<3.5){ d=abs(length(m-vec2(.006,.034))-.046)-.0056; d=max(d,m.y+.004-m.x*.45); d=max(d,-.030-m.x); d=min(d,sg(m,vec2(0.,.020),vec2(0.,-.010))-.0048); d=min(d,sg(m,vec2(.046,.006),vec2(.054,.016))-.0045); }
  else { float R=md>1.5&&md<2.5?.040:.030; d=abs(length(vec2(y-R,m.y+.004))-R)-.0052; d=max(d,m.y+.004); d=min(d,sg(m,vec2(0.,.020),vec2(0.,-.004))-.0048);
   if(plain&&st>3.5){ float t=length((m-vec2(0.,-.036))/vec2(.0205,.027))-1.; t=max(t*.022,m.y+.016); c=mix(c,dk,1.-smoothstep(-w,w,t-.0045)); c=mix(c,vec3(.95,.45,.50),1.-smoothstep(-w,w,t)); c=mix(c,vec3(.72,.24,.32),(1.-smoothstep(-w,w,sg(m,vec2(0.,-.022),vec2(0.,-.044))-.002))*.7); }
   if(plain&&st>1.5&&st<2.5){ float h=clamp((m.y+.060)/.030,0.,1.), f=max(abs(y-.036)-.0085*h,max(m.y+.027,-.060-m.y)); c=mix(c,dk,1.-smoothstep(-w,w,f-.0042)); c=mix(c,vec3(1.),1.-smoothstep(-w,w,f)); } }
  c=mix(c,dk,(1.-smoothstep(-w,w,d))*.88); } }
`;
const FRAG = /* glsl */`
in vec3 vN,vW,vR; in vec4 vM; in vec2 vU; out vec4 o; uniform sampler2D uTx,uTn; uniform vec4 uTint; uniform vec4 uFlash; uniform float uGold,uFade,uGhost,uDeco;
// 起伏圖：不存切線，用相鄰像素算出貼圖的方向（和 tools/forge/bake.mjs 同一套算法）
vec3 bump(vec3 N,vec2 q){ q=q*2.-1.; vec3 a=dFdx(vW),b=dFdy(vW); vec2 s=dFdx(vU),t=dFdy(vU); vec3 bp=cross(b,N),ap=cross(N,a),T=bp*s.x+ap*t.x,B=bp*s.y+ap*t.y; float m=max(dot(T,T),dot(B,B)); return m>0.?normalize((T*q.x+B*q.y)*inversesqrt(m)+N*sqrt(max(.04,1.-dot(q,q)))):N; }
void main(){ vec3 N=normalize(vN), V=normalize(cameraPosition-vW), tn=texture(uTn,vU).rgb; vec3 c=lin(texture(uTx,vU).rgb); float em=vM.y, gl=tn.b, fur=vM.z; N=bump(N,tn.rg);
 if(uFade<1.){ float h=fract(sin(dot(floor(gl_FragCoord.xy),vec2(12.9898,78.233)))*43758.5453); if(h>uFade) discard; }
 
#ifndef PROP
 if(fur>.6) face(c,em,gl,vR);
#else
 em*=mix(.55,1.,uLamp); c*=mix(1.,uDeco,uLamp);
#endif

 if(uGold>0.){ float g=dot(c,vec3(.3,.55,.15)); vec3 q=mix(vec3(.55,.28,.05),vec3(1.,.78,.25),smoothstep(0.,.6,g)); c=mix(c,q,uGold*(1.-em)); gl=max(gl,uGold*.75*(1.-em)); }
 c=mix(c,c*uTint.rgb*1.5,uTint.a);
 vec3 L=lit(c,N,vW,V,vM.x,gl,em,fur); L=mix(L,uFlash.rgb*1.3,uFlash.a);
 if(uGhost>0.){ float f=pow(1.-clamp(dot(N,V),0.,1.),1.6); L=mix(L,uTint.rgb*(f*1.6+.35),uGhost); }
 o=vec4(tone(L),1.); }`;
const OFRAG = /* glsl */`precision highp float; in vec2 vU; out vec4 o; uniform sampler2D uTx; uniform vec4 uLine; uniform float uFade,uExpo; uniform vec3 uSky,uKey;
void main(){ if(uFade<1.) discard; vec3 c=pow(texture(uTx,vU).rgb,vec3(2.2))*.16*(uSky+uKey*.6)+vec3(.012,.008,.012); c=mix(c,uLine.rgb,uLine.a); o=vec4(pow(c*uExpo,vec3(1./2.2)),1.); }`;
const DFRAG = `precision highp float; out vec4 o; void main(){o=vec4(1.);}`;

const col = h => new THREE.Color().setHex(parseInt(h.slice(1), 16), THREE.LinearSRGBColorSpace);
const lin = h => { const c = col(h); return new THREE.Color(c.r ** 2.2, c.g ** 2.2, c.b ** 2.2); };
const v4 = (v, d) => ({ value: new THREE.Vector4(...(v || d)) });
let proto = null;
function protos() {
  const mk = (def, frag, side) => new THREE.ShaderMaterial({ glslVersion: THREE.GLSL3, defines: def, vertexShader: VERT, fragmentShader: frag, side });
  return proto ||= { main: mk({}, LIGHT + LIN + FACE + FRAG, THREE.FrontSide), line: mk({ OUTLINE: 1 }, OFRAG, THREE.BackSide), depth: mk({}, DFRAG, THREE.FrontSide), pmain: mk({ PROP: 1 }, LIGHT + LIN + FRAG, THREE.FrontSide), pline: mk({ PROP: 1, OUTLINE: 1 }, OFRAG, THREE.BackSide), pdepth: mk({ PROP: 1 }, DFRAG, THREE.FrontSide) };
}
const common = (s, maps) => ({ ...G, uTx: { value: maps?.[0] || null }, uTn: { value: maps?.[1] || null }, uS: { value: s }, uOut: { value: 1.6 }, uTint: { value: new THREE.Vector4(1, 1, 1, 0) }, uFlash: { value: new THREE.Vector4(1, 1, 1, 0) }, uGold: { value: 0 }, uFade: { value: 1 }, uGhost: { value: 0 }, uDeco: { value: 1 }, uLine: { value: new THREE.Vector4(0, 0, 0, 0) } });
export function propMaterials(meta) { const u = common(meta.s, meta.maps), p = protos(), mk = m => { const q = m.clone(); q.uniforms = u; return q; }; return { u, main: mk(p.pmain), line: mk(p.pline), depth: mk(p.pdepth) }; }
// 一隻貓一組 uniform；著色器程式所有貓共用
export function catMaterials(meta, bones) {
  const f = meta.face, u = {
    ...common(meta.s, meta.maps), uB: { value: bones }, uHC: { value: new THREE.Vector3(...f.c) }, uEP: { value: new THREE.Vector4(...f.eye) },
    uIL: { value: lin(f.iris[0]) }, uIR: { value: lin(f.iris[1] || f.iris[0]) }, uEye: { value: new THREE.Vector4(1, 1, 0, 0) }, uMo: { value: new THREE.Vector4(f.mouth, 1, 0, f.blush ?? 0.5) }, uLook: { value: new THREE.Vector2() },
    uEs: v4(f.ex, [0, 0, 0, 0.47]), uEm: v4(f.em, [0, 0, 0.17, 0]), uBr: v4(f.br, [0, 0, 0, 0]), uBc: v4(f.bc, [0, 0, 0, 0]), uRg: v4(f.rg, [0, 0, 0, 0]), uMs: v4(f.ms && [0, 1, 2, 3].map(i => f.ms[i] || 0), [0, 0, 0, 0]),
  };
  const p = protos(), mk = m => { const q = m.clone(); q.uniforms = u; return q; };
  return { u, main: mk(p.main), line: mk(p.line), depth: mk(p.depth) };
}
export function geometry(buf, n, idx) { // 20 位元組一個頂點 → 拆成 three 看得懂的屬性
  const dv = new DataView(buf.buffer, buf.byteOffset, buf.byteLength), P = new Int16Array(n * 4), N = new Int8Array(n * 4), U = new Uint16Array(n * 2), M = new Uint8Array(n * 4), Bn = new Uint8Array(n * 4);
  for (let i = 0; i < n; i++) { const a = i * 20, q = i * 4; for (let c = 0; c < 3; c++) { P[q + c] = dv.getInt16(a + c * 2, true); N[q + c] = dv.getInt8(a + 8 + c); } P[q + 3] = 32767; Bn[q] = buf[a + 6]; Bn[q + 1] = buf[a + 7]; Bn[q + 2] = Math.round(dv.getInt8(a + 11) * 255 / 31); U[i * 2] = dv.getUint16(a + 12, true); U[i * 2 + 1] = dv.getUint16(a + 14, true); for (let c = 0; c < 4; c++) M[q + c] = buf[a + 16 + c]; }
  const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.BufferAttribute(P, 4, true)); g.setAttribute('aN', new THREE.BufferAttribute(N, 4, true)); g.setAttribute('aU', new THREE.BufferAttribute(U, 2, true)); g.setAttribute('aM', new THREE.BufferAttribute(M, 4, true)); g.setAttribute('aB', new THREE.BufferAttribute(Bn, 4, true));
  g.setIndex(new THREE.BufferAttribute(n < 65536 ? new Uint16Array(idx) : idx, 1)); g.boundingSphere = new THREE.Sphere(new THREE.Vector3(), 99); return g;
}
export function texture(img) { const t = new THREE.Texture(img); t.onUpdate = () => { t.onUpdate = null; if (img.close) img.close(); else if (img.getContext) img.width = img.height = 1; }; t.flipY = false; // 上傳到顯示卡之後就把原圖丟掉，省記憶體
  t.colorSpace = THREE.NoColorSpace; t.generateMipmaps = true; t.minFilter = THREE.LinearMipmapLinearFilter; t.magFilter = THREE.LinearFilter; t.anisotropy = 4; t.needsUpdate = true; return t; }
