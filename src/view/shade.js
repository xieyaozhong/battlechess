// 全場共用的光線與陰影：貓、道具、花磚都用同一套算法，看起來才像在同一個天井裡
import * as THREE from 'three';

export const G = { // 所有材質共用的 uniform（改一次，全部跟著變）
  uKeyDir: { value: new THREE.Vector3(0.45, 0.8, 0.4).normalize() }, uKey: { value: new THREE.Color(0.84, 0.78, 0.68) },
  uSky: { value: new THREE.Color(0.40, 0.44, 0.52) }, uGround: { value: new THREE.Color(0.27, 0.23, 0.22) }, uRim: { value: new THREE.Color(0.6, 0.6, 0.7) },
  uShadow: { value: null }, uShadowM: { value: new THREE.Matrix4() }, uShadowOn: { value: 0 }, uTime: { value: 0 }, uRes: { value: new THREE.Vector2(1, 1) },
  uLamp: { value: 0 }, uLampP: { value: [0, 1, 2, 3].map(() => new THREE.Vector4(0, 0, 0, 0)) }, uLampC: { value: new THREE.Color(1, 0.62, 0.3) }, uExpo: { value: 1 },
};

export const LIGHT = /* glsl */`
precision highp float; precision highp sampler2DShadow;
uniform vec3 uKeyDir,uKey,uSky,uGround,uRim,uLampC; uniform vec4 uLampP[4]; uniform float uLamp,uShadowOn,uTime,uExpo; uniform sampler2DShadow uShadow; uniform mat4 uShadowM;
float shadowAt(vec3 w,vec3 n){ if(uShadowOn<.5)return 1.; vec4 s=uShadowM*vec4(w+n*.035,1.); vec3 p=s.xyz/s.w; if(p.x<0.||p.x>1.||p.y<0.||p.y>1.||p.z>1.)return 1.; p.z-=.0014; vec2 t=1.1/vec2(textureSize(uShadow,0)); float a=0.;
 a+=texture(uShadow,vec3(p.xy+t*vec2(-.6,-1.1),p.z)); a+=texture(uShadow,vec3(p.xy+t*vec2(1.1,-.6),p.z)); a+=texture(uShadow,vec3(p.xy+t*vec2(.6,1.1),p.z)); a+=texture(uShadow,vec3(p.xy+t*vec2(-1.1,.6),p.z)); a+=texture(uShadow,p); return a*.2; }
vec3 lit(vec3 al,vec3 N,vec3 W,vec3 V,float ao,float gloss,float emis,float fur){
 float d=dot(N,uKeyDir), sh=shadowAt(W,N);
 float soft=smoothstep(-.35,.75,d), hard=smoothstep(.02,.22,d); float l=mix(soft,hard,.45)*mix(1.,sh,smoothstep(-.1,.15,d)*.5+.5);
 vec3 amb=mix(uGround,uSky,N.y*.5+.5)*mix(.35,1.,ao);
 vec3 c=al*(amb+uKey*l*mix(.65,1.,ao));
 c+=al*al*uKey*.16*smoothstep(0.,.35,l)*smoothstep(1.,.45,l); // 明暗交界帶一點暖色
 if(uLamp>.001) for(int i=0;i<4;i++){ vec3 L=uLampP[i].xyz-W; float q=dot(L,L); if(uLampP[i].w>0.){ float a=uLampP[i].w*uLamp/(1.+q*.55); c+=al*uLampC*a*smoothstep(-.3,.8,dot(N,normalize(L)))*mix(.5,1.,ao); } }
 float f=pow(1.-clamp(dot(N,V),0.,1.),3.); c+=uRim*f*(.25+.75*clamp(N.y*.6+.4,0.,1.))*mix(.25,.55,fur)*ao*(al*.6+.4);
 if(gloss>.01){ vec3 H=normalize(uKeyDir+V); float s=pow(max(dot(N,H),0.),mix(12.,90.,gloss)); c+=(uKey*s*gloss*1.1*sh+uSky*pow(f,.8)*gloss*.35); }
 return mix(c,al*1.35,emis); }
vec3 tone(vec3 c){ c*=uExpo; c=c/(1.+max(max(c.r,c.g),c.b)*.22)*1.16; return pow(clamp(c,0.,1.),vec3(1./2.2)); }
`;
export const toLin = c => c; // 顏色在著色器裡轉線性
export const LIN = /* glsl */`vec3 lin(vec3 c){return pow(c,vec3(2.2));}`;

// 陰影圖：自己畫一張深度圖，只放會投影的東西
export class Shadow {
  constructor(size = 1024) {
    const d = new THREE.DepthTexture(size, size, THREE.UnsignedIntType); d.compareFunction = THREE.LessEqualCompare; d.minFilter = d.magFilter = THREE.LinearFilter;
    this.rt = new THREE.WebGLRenderTarget(size, size, { depthTexture: d, depthBuffer: true, generateMipmaps: false }); this.cam = new THREE.OrthographicCamera(-6, 6, 6, -6, 0.1, 40); this.scene = new THREE.Scene(); this.scene.matrixWorldAutoUpdate = false; this.on = true;
    G.uShadow.value = d; this.bias = new THREE.Matrix4().set(0.5, 0, 0, 0.5, 0, 0.5, 0, 0.5, 0, 0, 0.5, 0.5, 0, 0, 0, 1);
  }
  aim(center, half) { const c = this.cam; c.left = -half; c.right = half; c.top = half; c.bottom = -half; c.updateProjectionMatrix(); c.position.copy(G.uKeyDir.value).multiplyScalar(18).add(center); c.up.set(0, 0, -1); c.lookAt(center); c.updateMatrixWorld(); G.uShadowM.value.multiplyMatrices(this.bias, c.projectionMatrix).multiply(c.matrixWorldInverse); }
  render(r, draw) { G.uShadowOn.value = this.on ? 1 : 0; if (!this.on) return; const old = r.getRenderTarget(); r.setRenderTarget(this.rt); r.clear(true, true, false); draw(this.cam); r.setRenderTarget(old); }
}
