// 貓的材質：頂點顏色＋骨架，臉（眼睛、嘴巴、腮紅）直接在著色器裡畫，放多大都清楚，也能隨時換表情
import * as THREE from 'three';
import { G, LIGHT, LIN } from './shade.js';

const VERT = /* glsl */`
#ifndef PROP
uniform mat4 uB[15];
#endif
uniform float uS; uniform vec2 uRes; uniform float uOut;
in vec4 aN,aC,aM,aB; out vec3 vN,vW,vR,vC; out vec4 vM; out float vA;
void main(){ vec3 p=position.xyz*uS;
#ifdef PROP
 mat4 m=modelMatrix;
 #ifdef USE_INSTANCING
 m=m*instanceMatrix;
 #endif
#else
 float w=aB.z; mat4 m=uB[int(aB.x*255.+.5)]*w+uB[int(aB.y*255.+.5)]*(1.-w);
#endif

 vec4 W=m*vec4(p,1.); vec3 n=normalize(mat3(m)*aN.xyz); vN=n; vW=W.xyz; vR=p; vC=aC.rgb; vA=aC.a; vM=aM;
 vec4 mv=viewMatrix*W;
#ifdef OUTLINE
 mv.z-=.03; gl_Position=projectionMatrix*mv; vec3 e=mat3(viewMatrix)*n; gl_Position.xy+=normalize(e.xy+1e-4)*uOut*aM.w*gl_Position.w*2./uRes;
#else
 gl_Position=projectionMatrix*mv;
#endif
}`;
const FACE = /* glsl */`
uniform vec3 uHC; uniform vec4 uEP; uniform vec3 uIL,uIR,uLid; uniform vec4 uEye,uMo; uniform vec2 uLook;
float sg(vec2 p,vec2 a,vec2 b){vec2 q=p-a,d=b-a;return length(q-d*clamp(dot(q,d)/dot(d,d),0.,1.));}
// 眼睛：mode 0 一般 1 開心^^ 2 用力>< 3 暈@@ 4 閉眼 5 兇 6 愛心
void eye(inout vec3 c,inout float em,vec2 q,float s,vec3 iris,float open,float mode,vec2 look){
 float w=max(fwidth(q.x),fwidth(q.y))*.9+.004; vec3 dk=vec3(.055,.035,.045); float L=length(q);
 if(L>1.75) return;
 if(mode>.5&&mode<1.5){ float d=abs(length(q-vec2(0.,-.62))-1.)-.15; d=max(d,-.05-q.y); c=mix(c,dk,1.-smoothstep(-w,w,d)); return; }
 if(mode>1.5&&mode<2.5){ float d=min(sg(q,vec2(.72*s,.62),vec2(-.55*s,0.)),sg(q,vec2(.72*s,-.62),vec2(-.55*s,0.)))-.15; c=mix(c,dk,1.-smoothstep(-w,w,d)); return; }
 if(mode>2.5&&mode<3.5){ float a=atan(q.y,q.x*s)/6.2832+uTime*.9; float k=abs(fract(L*1.9-a)-.5)*1./1.9; float d=max(.17-k,L-1.05); c=mix(c,vec3(1.),(1.-smoothstep(-w,w,L-1.05))*.75); c=mix(c,dk,1.-smoothstep(-w,w,d)); return; }
 if(mode>3.5&&mode<4.5||open<.12){ float d=abs(length(q-vec2(0.,.62))-1.)-.13; d=max(d,q.y+.02); c=mix(c,dk,1.-smoothstep(-w,w,d)); return; }
 if(mode>5.5){ vec2 h=vec2(abs(q.x),q.y+.18)*1.02; float d=(h.x+h.y>1.)?sqrt(dot(h-vec2(.25,.75),h-vec2(.25,.75)))-.3536:sqrt(min(dot(h-vec2(0.,1.),h-vec2(0.,1.)),dot(h-.5*max(h.x+h.y,0.),h-.5*max(h.x+h.y,0.))))*sign(h.x-h.y); h=vec2(abs(q.x)*.78,q.y*.78+.62); d=(h.x+h.y>1.)?length(h-vec2(.25,.75))-.3536:sqrt(min(dot(h-vec2(0.,1.),h-vec2(0.,1.)),dot(h-.5*max(h.x+h.y,0.),h-.5*max(h.x+h.y,0.))))*sign(h.x-h.y); c=mix(c,vec3(.93,.16,.32),1.-smoothstep(-w,w,d)); float a=1.-smoothstep(-w,w,d); em=max(em,a*.5); c=mix(c,vec3(1.),(1.-smoothstep(-w,w,length(q-vec2(-.34,.34))-.16))*.9*a); return; }
 float lidT=mix(-1.1,1.12,open)-(mode>4.5?(.42-q.x*s*.62):0.); // 上眼皮
 float e=L-1.; float o=max(e-.17,q.y-lidT-.17); c=mix(c,dk,1.-smoothstep(-w,w,o)); float in1=max(e,q.y-lidT); float a=1.-smoothstep(-w,w,in1);
 vec3 ic=mix(iris*1.22+.07,iris*.42,smoothstep(-.75,.95,q.y)); ic=mix(ic,iris*.35,smoothstep(.72,1.,L)*.8);
 vec2 p=q-look*vec2(.28,.22); float pu=length(p/vec2(.47,.74))-1.; ic=mix(ic,vec3(.03,.02,.035),1.-smoothstep(-w*1.6,w*1.6,pu));
 ic+=iris*.55*(1.-smoothstep(.15,.5,length((q-vec2(0.,-.62))/vec2(1.3,.75))));
 ic*=mix(1.,.62,smoothstep(.2,.0,lidT-q.y));
 float hl=1.-smoothstep(.27-w,.27+w,length((q-vec2(-.34,.42))/vec2(1.,1.1))); hl=max(hl,(1.-smoothstep(.13-w,.13+w,length(q-vec2(.36,-.38))))*.85); hl*=step(q.y,lidT);
 ic=mix(ic,vec3(1.),hl); c=mix(c,ic,a); em=max(em,a*mix(.32,.9,hl)); }
void face(inout vec3 c,inout float em,inout float gl,vec3 r){ vec2 p=r.xy-uHC.xy; if(r.z<uHC.z+.06) return;
 float s=sign(p.x+1e-5); vec2 q=(p-vec2(s*uEP.x,uEP.y))/uEP.zw;
 float bl=uMo.w*(1.-smoothstep(.35,1.,length((p-vec2(s*(uEP.x+.062),uEP.y-.108))/vec2(.056,.034)))); c=mix(c,vec3(.93,.36,.36),bl*.55);
 eye(c,em,q,s,s>0.?uIL:uIR,s>0.?uEye.x:uEye.y,uEye.z,uLook);
 // 嘴：ω、張嘴、笑、咬牙
 vec2 m=p-vec2(0.,uMo.x); float w=fwidth(p.x)*.9+.0006, md=uMo.z; vec3 dk=vec3(.16,.07,.08);
 if(abs(m.x)<.13&&abs(m.y)<.12){
  if(md>.5&&md<1.5){ float k=uMo.y; float d=length((m-vec2(0.,-.028*k))/vec2(.036,.040*k))-1.; d*=.03; c=mix(c,vec3(.36,.07,.10),1.-smoothstep(-w,w,d)); float t=length((m-vec2(0.,-.05*k))/vec2(.026,.022*k))-1.; c=mix(c,vec3(.95,.5,.52),(1.-smoothstep(-w,w,t*.02))*(1.-smoothstep(-w,w,d))); }
  float R=md>1.5&&md<2.5?.040:.030; float y=abs(m.x); float d=abs(length(vec2(y-R,m.y+.004))-R)-.0052; d=max(d,m.y+.004); d=min(d,sg(m,vec2(0.,.020),vec2(0.,-.004))-.0048); if(md<.5||md>1.5||true) c=mix(c,dk,(1.-smoothstep(-w,w,d))*.85); } }
`;
const FRAG = /* glsl */`
in vec3 vN,vW,vR,vC; in vec4 vM; in float vA; out vec4 o; uniform vec4 uTint; uniform vec4 uFlash; uniform float uGold,uFade,uGhost,uDeco;
void main(){ vec3 N=normalize(vN), V=normalize(cameraPosition-vW); vec3 c=lin(vC); float em=vM.y, gl=vM.x, fur=vM.z;
 if(uFade<1.){ float h=fract(sin(dot(floor(gl_FragCoord.xy),vec2(12.9898,78.233)))*43758.5453); if(h>uFade) discard; }
 
#ifndef PROP
 if(fur>.6) face(c,em,gl,vR);
#else
 em*=mix(.55,1.,uLamp); c*=mix(1.,uDeco,uLamp);
#endif

 if(uGold>0.){ float g=dot(c,vec3(.3,.55,.15)); vec3 q=mix(vec3(.55,.28,.05),vec3(1.,.78,.25),smoothstep(0.,.6,g)); c=mix(c,q,uGold*(1.-em)); gl=max(gl,uGold*.75*(1.-em)); }
 c=mix(c,c*uTint.rgb*1.5,uTint.a);
 vec3 L=lit(c,N,vW,V,vA,gl,em,fur); L=mix(L,uFlash.rgb*1.3,uFlash.a);
 if(uGhost>0.){ float f=pow(1.-clamp(dot(N,V),0.,1.),1.6); L=mix(L,uTint.rgb*(f*1.6+.35),uGhost); }
 o=vec4(tone(L),1.); }`;
const OFRAG = /* glsl */`precision highp float; in vec3 vN,vW,vR,vC; in vec4 vM; in float vA; out vec4 o; uniform vec4 uLine; uniform float uFade,uExpo; uniform vec3 uSky,uKey;
void main(){ if(uFade<1.) discard; vec3 c=pow(vC,vec3(2.2))*.16*(uSky+uKey*.6)+vec3(.012,.008,.012); c=mix(c,uLine.rgb,uLine.a); o=vec4(pow(c*uExpo,vec3(1./2.2)),1.); }`;
const DFRAG = `precision highp float; out vec4 o; void main(){o=vec4(1.);}`;

const col = h => new THREE.Color().setHex(parseInt(h.slice(1), 16), THREE.LinearSRGBColorSpace);
const lin = h => { const c = col(h); return new THREE.Color(c.r ** 2.2, c.g ** 2.2, c.b ** 2.2); };
let proto = null;
function protos() {
  const mk = (def, frag, side) => new THREE.ShaderMaterial({ glslVersion: THREE.GLSL3, defines: def, vertexShader: VERT, fragmentShader: frag, side });
  return proto ||= { main: mk({}, LIGHT + LIN + FACE + FRAG, THREE.FrontSide), line: mk({ OUTLINE: 1 }, OFRAG, THREE.BackSide), depth: mk({}, DFRAG, THREE.FrontSide), pmain: mk({ PROP: 1 }, LIGHT + LIN + FRAG, THREE.FrontSide), pline: mk({ PROP: 1, OUTLINE: 1 }, OFRAG, THREE.BackSide), pdepth: mk({ PROP: 1 }, DFRAG, THREE.FrontSide) };
}
const common = s => ({ ...G, uS: { value: s }, uOut: { value: 1.6 }, uTint: { value: new THREE.Vector4(1, 1, 1, 0) }, uFlash: { value: new THREE.Vector4(1, 1, 1, 0) }, uGold: { value: 0 }, uFade: { value: 1 }, uGhost: { value: 0 }, uDeco: { value: 1 }, uLine: { value: new THREE.Vector4(0, 0, 0, 0) } });
export function propMaterials(meta) { const u = common(meta.s), p = protos(), mk = m => { const q = m.clone(); q.uniforms = u; return q; }; return { u, main: mk(p.pmain), line: mk(p.pline), depth: mk(p.pdepth) }; }
// 一隻貓一組 uniform；著色器程式所有貓共用
export function catMaterials(meta, bones) {
  const f = meta.face, u = {
    ...common(meta.s), uB: { value: bones }, uHC: { value: new THREE.Vector3(...f.c) }, uEP: { value: new THREE.Vector4(...f.eye) },
    uIL: { value: lin(f.iris[0]) }, uIR: { value: lin(f.iris[1] || f.iris[0]) }, uLid: { value: new THREE.Color(0, 0, 0) }, uEye: { value: new THREE.Vector4(1, 1, 0, 0) }, uMo: { value: new THREE.Vector4(f.mouth, 1, 0, f.blush ?? 0.5) }, uLook: { value: new THREE.Vector2() },
  };
  const p = protos(), mk = m => { const q = m.clone(); q.uniforms = u; return q; };
  return { u, main: mk(p.main), line: mk(p.line), depth: mk(p.depth) };
}
export function geometry(buf, n, idx) { // 20 位元組一個頂點 → 拆成 three 看得懂的屬性
  const dv = new DataView(buf.buffer, buf.byteOffset, buf.byteLength), P = new Int16Array(n * 4), N = new Int8Array(n * 4), C = new Uint8Array(n * 4), M = new Uint8Array(n * 4), Bn = new Uint8Array(n * 4);
  for (let i = 0; i < n; i++) { const a = i * 20, q = i * 4; for (let c = 0; c < 3; c++) { P[q + c] = dv.getInt16(a + c * 2, true); N[q + c] = dv.getInt8(a + 8 + c); } P[q + 3] = 32767; Bn[q] = buf[a + 6]; Bn[q + 1] = buf[a + 7]; Bn[q + 2] = dv.getInt8(a + 11) * 2.008; for (let c = 0; c < 4; c++) { C[q + c] = buf[a + 12 + c]; M[q + c] = buf[a + 16 + c]; } }
  const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.BufferAttribute(P, 4, true)); g.setAttribute('aN', new THREE.BufferAttribute(N, 4, true)); g.setAttribute('aC', new THREE.BufferAttribute(C, 4, true)); g.setAttribute('aM', new THREE.BufferAttribute(M, 4, true)); g.setAttribute('aB', new THREE.BufferAttribute(Bn, 4, true));
  g.setIndex(new THREE.BufferAttribute(n < 65536 ? new Uint16Array(idx) : idx, 1)); g.boundingSphere = new THREE.Sphere(new THREE.Vector3(), 99); return g;
}
