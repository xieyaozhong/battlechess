/*! 巷貓戰棋 MIT. Uses three.js and meshoptimizer (MIT), see app/licenses.txt */
var Id=0,Th=1,Ld=2;var Fa=1,Dd=2,Ur=3,Zi=0,li=1,mn=2,nr=0,Or=1,Eh=2,Ah=3,Rh=4,Ml=5;var sr=100,kd=101,Nd=102,Fd=103,Ud=104,Od=200,Ua=201,zd=202,Bd=203,Ch=204,zr=205,Gd=206,Hd=207,Vd=208,Wd=209,qd=210,Xd=211,jd=212,Kd=213,Yd=214,qo=0,Xo=1,jo=2,Pr=3,Ko=4,Yo=5,Jo=6,Zo=7,Ph=0,Jd=1,Zd=2,$n=0,Ih=1,Lh=2,Dh=3,kh=4,Nh=5,Fh=6,Uh=7;var Oh=300,ms=301,Ps=302,Oa=303,za=304,Ir=1e3,Vn=1001,$o=1002,He=1003,Sl=1004;var zh=1005;var ui=1006,$d=1007;var Bi=1008;var $i=1009,Bh=1010,Gh=1011,Br=1012,wl=1013,Qi=1014,tn=1015,Dn=1016,Tl=1017,El=1018,rr=1020,Hh=35902,Vh=35899,Wh=1021,qh=1022,kn=1023,Xn=1026,Qn=1027,Al=1028,Rl=1029,Is=1030,Cl=1031;var Pl=1033,Ba=33776,Ga=33777,Ha=33778,Va=33779,Il=35840,Ll=35841,Dl=35842,kl=35843,Nl=36196,Fl=37492,Ul=37496,Ol=37488,zl=37489,Wa=37490,Bl=37491,Gl=37808,Hl=37809,Vl=37810,Wl=37811,ql=37812,Xl=37813,jl=37814,Kl=37815,Yl=37816,Jl=37817,Zl=37818,$l=37819,Ql=37820,tc=37821,ec=36492,ic=36494,nc=36495,sc=36283,rc=36284,qa=36285,ac=36286;var xa=2300,Qo=2301,Vo=2302,xh=2303,_h=2400,yh=2401,Mh=2402;var Qd=3200;var Xh=0,tu=1,Si="",Yi="srgb",us="srgb-linear",_a="linear",xe="srgb";var Wo=7680;var eu=519,iu=512,nu=513,su=514,Xa=515,ru=516,au=517,jh=518,Kh=519,ou=35044,oc=35048;var gn="300 es",un=2e3,ya=2001;function Y0(n){for(let t=n.length-1;t>=0;--t)if(n[t]>=65535)return!0;return!1}var J0={Int8Array,Uint8Array,Uint8ClampedArray,Int16Array,Uint16Array,Int32Array,Uint32Array,Float32Array,Float64Array};typeof Float16Array<"u"&&(J0.Float16Array=Float16Array);function Z0(n){return ArrayBuffer.isView(n)&&!(n instanceof DataView)}function Ma(n){return document.createElementNS("http://www.w3.org/1999/xhtml",n)}function lu(){let n=Ma("canvas");return n.style.display="block",n}var rd={},Lr=null;function Yh(...n){let t="THREE."+n.shift();Lr?Lr("log",t,...n):console.log(t,...n)}function cu(n){let t=n[0];if(typeof t=="string"&&t.startsWith("TSL:")){let e=n[1];e&&e.isStackTrace?n[0]+=" "+e.getLocation():n[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return n}function Vt(...n){n=cu(n);let t="THREE."+n.shift();if(Lr)Lr("warn",t,...n);else{let e=n[0];e&&e.isStackTrace?console.warn(e.getError(t)):console.warn(t,...n)}}function Gt(...n){n=cu(n);let t="THREE."+n.shift();if(Lr)Lr("error",t,...n);else{let e=n[0];e&&e.isStackTrace?console.error(e.getError(t)):console.error(t,...n)}}function Wn(...n){let t=n.join(" ");t in rd||(rd[t]=!0,Vt(...n))}function hu(n,t,e){return new Promise(function(i,s){function r(){switch(n.clientWaitSync(t,n.SYNC_FLUSH_COMMANDS_BIT,0)){case n.WAIT_FAILED:s();break;case n.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:i()}}setTimeout(r,e)})}var fu={[qo]:qo,[jo]:Jo,[Ko]:Ko,[Pr]:Yo,[Xo]:Xo,[Jo]:jo,[Zo]:Zo,[Yo]:Pr},jn=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let i=this._listeners;i[t]===void 0&&(i[t]=[]),i[t].indexOf(e)===-1&&i[t].push(e)}hasEventListener(t,e){let i=this._listeners;return i===void 0?!1:i[t]!==void 0&&i[t].indexOf(e)!==-1}removeEventListener(t,e){let i=this._listeners;if(i===void 0)return;let s=i[t];if(s!==void 0){let r=s.indexOf(e);r!==-1&&s.splice(r,1)}}dispatchEvent(t){let e=this._listeners;if(e===void 0)return;let i=e[t.type];if(i!==void 0){t.target=this;let s=i.slice(0);for(let r=0,a=s.length;r<a;r++)s[r].call(this,t);t.target=null}}},yi=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var Jc=Math.PI/180,tl=180/Math.PI;function ja(){let n=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(yi[n&255]+yi[n>>8&255]+yi[n>>16&255]+yi[n>>24&255]+"-"+yi[t&255]+yi[t>>8&255]+"-"+yi[t>>16&15|64]+yi[t>>24&255]+"-"+yi[e&63|128]+yi[e>>8&255]+"-"+yi[e>>16&255]+yi[e>>24&255]+yi[i&255]+yi[i>>8&255]+yi[i>>16&255]+yi[i>>24&255]).toLowerCase()}function fe(n,t,e){return Math.max(t,Math.min(e,n))}function $0(n,t){return(n%t+t)%t}function Zc(n,t,e){return(1-e)*n+e*t}function lc(n){return Math.pow(2,Math.floor(Math.log2(n)))}function Jh(n){switch(n.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function Q0(n,t){if(t.constructor===Float32Array||typeof Float16Array<"u"&&t.constructor===Float16Array)return n;let e=Jh(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(n/e,-1)}function tp(n,t){if(t.constructor===Float32Array||typeof Float16Array<"u"&&t.constructor===Float16Array)return n;let e=Jh(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(n*e)}var ef=class ef{constructor(t=0,e=0){this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("THREE.Vector2: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,i=this.y,s=t.elements;return this.x=s[0]*e+s[3]*i+s[6],this.y=s[1]*e+s[4]*i+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=fe(this.x,t.x,e.x),this.y=fe(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=fe(this.x,t,e),this.y=fe(this.y,t,e),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(fe(i,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let i=this.dot(t)/e;return Math.acos(fe(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,i=this.y-t.y;return e*e+i*i}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let i=Math.cos(e),s=Math.sin(e),r=this.x-t.x,a=this.y-t.y;return this.x=r*i-a*s+t.x,this.y=r*s+a*i+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}};ef.prototype.isVector2=!0;var ne=ef,oi=class{constructor(t=0,e=0,i=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=i,this._w=s}static slerpFlat(t,e,i,s,r,a,o){let l=i[s+0],c=i[s+1],h=i[s+2],f=i[s+3],d=r[a+0],u=r[a+1],p=r[a+2],v=r[a+3];if(f!==v||l!==d||c!==u||h!==p){let g=l*d+c*u+h*p+f*v;g<0&&(d=-d,u=-u,p=-p,v=-v,g=-g);let m=1-o;if(g<.9995){let x=Math.acos(g),A=Math.sin(x);m=Math.sin(m*x)/A,o=Math.sin(o*x)/A,l=l*m+d*o,c=c*m+u*o,h=h*m+p*o,f=f*m+v*o}else{l=l*m+d*o,c=c*m+u*o,h=h*m+p*o,f=f*m+v*o;let x=1/Math.sqrt(l*l+c*c+h*h+f*f);l*=x,c*=x,h*=x,f*=x}}t[e]=l,t[e+1]=c,t[e+2]=h,t[e+3]=f}static multiplyQuaternionsFlat(t,e,i,s,r,a){let o=i[s],l=i[s+1],c=i[s+2],h=i[s+3],f=r[a],d=r[a+1],u=r[a+2],p=r[a+3];return t[e]=o*p+h*f+l*u-c*d,t[e+1]=l*p+h*d+c*f-o*u,t[e+2]=c*p+h*u+o*d-l*f,t[e+3]=h*p-o*f-l*d-c*u,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,i,s){return this._x=t,this._y=e,this._z=i,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let i=t._x,s=t._y,r=t._z,a=t._order,o=Math.cos,l=Math.sin,c=o(i/2),h=o(s/2),f=o(r/2),d=l(i/2),u=l(s/2),p=l(r/2);switch(a){case"XYZ":this._x=d*h*f+c*u*p,this._y=c*u*f-d*h*p,this._z=c*h*p+d*u*f,this._w=c*h*f-d*u*p;break;case"YXZ":this._x=d*h*f+c*u*p,this._y=c*u*f-d*h*p,this._z=c*h*p-d*u*f,this._w=c*h*f+d*u*p;break;case"ZXY":this._x=d*h*f-c*u*p,this._y=c*u*f+d*h*p,this._z=c*h*p+d*u*f,this._w=c*h*f-d*u*p;break;case"ZYX":this._x=d*h*f-c*u*p,this._y=c*u*f+d*h*p,this._z=c*h*p-d*u*f,this._w=c*h*f+d*u*p;break;case"YZX":this._x=d*h*f+c*u*p,this._y=c*u*f+d*h*p,this._z=c*h*p-d*u*f,this._w=c*h*f-d*u*p;break;case"XZY":this._x=d*h*f-c*u*p,this._y=c*u*f-d*h*p,this._z=c*h*p+d*u*f,this._w=c*h*f+d*u*p;break;default:Vt("Quaternion: .setFromEuler() encountered an unknown order: "+a)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let i=e/2,s=Math.sin(i);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,i=e[0],s=e[4],r=e[8],a=e[1],o=e[5],l=e[9],c=e[2],h=e[6],f=e[10],d=i+o+f;if(d>0){let u=.5/Math.sqrt(d+1);this._w=.25/u,this._x=(h-l)*u,this._y=(r-c)*u,this._z=(a-s)*u}else if(i>o&&i>f){let u=2*Math.sqrt(1+i-o-f);this._w=(h-l)/u,this._x=.25*u,this._y=(s+a)/u,this._z=(r+c)/u}else if(o>f){let u=2*Math.sqrt(1+o-i-f);this._w=(r-c)/u,this._x=(s+a)/u,this._y=.25*u,this._z=(l+h)/u}else{let u=2*Math.sqrt(1+f-i-o);this._w=(a-s)/u,this._x=(r+c)/u,this._y=(l+h)/u,this._z=.25*u}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let i=t.dot(e)+1;return i<1e-8?(i=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=i):(this._x=0,this._y=-t.z,this._z=t.y,this._w=i)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=i),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(fe(this.dot(t),-1,1)))}rotateTowards(t,e){let i=this.angleTo(t);if(i===0)return this;let s=Math.min(1,e/i);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let i=t._x,s=t._y,r=t._z,a=t._w,o=e._x,l=e._y,c=e._z,h=e._w;return this._x=i*h+a*o+s*c-r*l,this._y=s*h+a*l+r*o-i*c,this._z=r*h+a*c+i*l-s*o,this._w=a*h-i*o-s*l-r*c,this._onChangeCallback(),this}slerp(t,e){let i=t._x,s=t._y,r=t._z,a=t._w,o=this.dot(t);o<0&&(i=-i,s=-s,r=-r,a=-a,o=-o);let l=1-e;if(o<.9995){let c=Math.acos(o),h=Math.sin(c);l=Math.sin(l*c)/h,e=Math.sin(e*c)/h,this._x=this._x*l+i*e,this._y=this._y*l+s*e,this._z=this._z*l+r*e,this._w=this._w*l+a*e,this._onChangeCallback()}else this._x=this._x*l+i*e,this._y=this._y*l+s*e,this._z=this._z*l+r*e,this._w=this._w*l+a*e,this.normalize();return this}slerpQuaternions(t,e,i){return this.copy(t).slerp(e,i)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),i=Math.random(),s=Math.sqrt(1-i),r=Math.sqrt(i);return this.set(s*Math.sin(t),s*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},nf=class nf{constructor(t=0,e=0,i=0){this.x=t,this.y=e,this.z=i}set(t,e,i){return i===void 0&&(i=this.z),this.x=t,this.y=e,this.z=i,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("THREE.Vector3: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(ad.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(ad.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,i=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[3]*i+r[6]*s,this.y=r[1]*e+r[4]*i+r[7]*s,this.z=r[2]*e+r[5]*i+r[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,i=this.y,s=this.z,r=t.elements,a=1/(r[3]*e+r[7]*i+r[11]*s+r[15]);return this.x=(r[0]*e+r[4]*i+r[8]*s+r[12])*a,this.y=(r[1]*e+r[5]*i+r[9]*s+r[13])*a,this.z=(r[2]*e+r[6]*i+r[10]*s+r[14])*a,this}applyQuaternion(t){let e=this.x,i=this.y,s=this.z,r=t.x,a=t.y,o=t.z,l=t.w,c=2*(a*s-o*i),h=2*(o*e-r*s),f=2*(r*i-a*e);return this.x=e+l*c+a*f-o*h,this.y=i+l*h+o*c-r*f,this.z=s+l*f+r*h-a*c,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,i=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[4]*i+r[8]*s,this.y=r[1]*e+r[5]*i+r[9]*s,this.z=r[2]*e+r[6]*i+r[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=fe(this.x,t.x,e.x),this.y=fe(this.y,t.y,e.y),this.z=fe(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=fe(this.x,t,e),this.y=fe(this.y,t,e),this.z=fe(this.z,t,e),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(fe(i,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this.z=t.z+(e.z-t.z)*i,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let i=t.x,s=t.y,r=t.z,a=e.x,o=e.y,l=e.z;return this.x=s*l-r*o,this.y=r*a-i*l,this.z=i*o-s*a,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let i=t.dot(this)/e;return this.copy(t).multiplyScalar(i)}projectOnPlane(t){return $c.copy(this).projectOnVector(t),this.sub($c)}reflect(t){return this.sub($c.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let i=this.dot(t)/e;return Math.acos(fe(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,i=this.y-t.y,s=this.z-t.z;return e*e+i*i+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,i){let s=Math.sin(e)*t;return this.x=s*Math.sin(i),this.y=Math.cos(e)*t,this.z=s*Math.cos(i),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,i){return this.x=t*Math.sin(e),this.y=i,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),i=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=i,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,i=Math.sqrt(1-e*e);return this.x=i*Math.cos(t),this.y=e,this.z=i*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}};nf.prototype.isVector3=!0;var U=nf,$c=new U,ad=new oi,sf=class sf{constructor(t,e,i,s,r,a,o,l,c){this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,i,s,r,a,o,l,c)}set(t,e,i,s,r,a,o,l,c){let h=this.elements;return h[0]=t,h[1]=s,h[2]=o,h[3]=e,h[4]=r,h[5]=l,h[6]=i,h[7]=a,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,i=t.elements;return e[0]=i[0],e[1]=i[1],e[2]=i[2],e[3]=i[3],e[4]=i[4],e[5]=i[5],e[6]=i[6],e[7]=i[7],e[8]=i[8],this}extractBasis(t,e,i){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let i=t.elements,s=e.elements,r=this.elements,a=i[0],o=i[3],l=i[6],c=i[1],h=i[4],f=i[7],d=i[2],u=i[5],p=i[8],v=s[0],g=s[3],m=s[6],x=s[1],A=s[4],M=s[7],E=s[2],T=s[5],b=s[8];return r[0]=a*v+o*x+l*E,r[3]=a*g+o*A+l*T,r[6]=a*m+o*M+l*b,r[1]=c*v+h*x+f*E,r[4]=c*g+h*A+f*T,r[7]=c*m+h*M+f*b,r[2]=d*v+u*x+p*E,r[5]=d*g+u*A+p*T,r[8]=d*m+u*M+p*b,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],i=t[1],s=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],h=t[8];return e*a*h-e*o*c-i*r*h+i*o*l+s*r*c-s*a*l}invert(){let t=this.elements,e=t[0],i=t[1],s=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],h=t[8],f=h*a-o*c,d=o*l-h*r,u=c*r-a*l,p=e*f+i*d+s*u;if(p===0)return this.set(0,0,0,0,0,0,0,0,0);let v=1/p;return t[0]=f*v,t[1]=(s*c-h*i)*v,t[2]=(o*i-s*a)*v,t[3]=d*v,t[4]=(h*e-s*l)*v,t[5]=(s*r-o*e)*v,t[6]=u*v,t[7]=(i*l-c*e)*v,t[8]=(a*e-i*r)*v,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,i,s,r,a,o){let l=Math.cos(r),c=Math.sin(r);return this.set(i*l,i*c,-i*(l*a+c*o)+a+t,-s*c,s*l,-s*(-c*a+l*o)+o+e,0,0,1),this}scale(t,e){return Wn("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(Qc.makeScale(t,e)),this}rotate(t){return Wn("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(Qc.makeRotation(-t)),this}translate(t,e){return Wn("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(Qc.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,-i,0,i,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,i=t.elements;for(let s=0;s<9;s++)if(e[s]!==i[s])return!1;return!0}fromArray(t,e=0){for(let i=0;i<9;i++)this.elements[i]=t[i+e];return this}toArray(t=[],e=0){let i=this.elements;return t[e]=i[0],t[e+1]=i[1],t[e+2]=i[2],t[e+3]=i[3],t[e+4]=i[4],t[e+5]=i[5],t[e+6]=i[6],t[e+7]=i[7],t[e+8]=i[8],t}clone(){return new this.constructor().fromArray(this.elements)}};sf.prototype.isMatrix3=!0;var Wt=sf,Qc=new Wt,od=new Wt().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),ld=new Wt().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function ep(){let n={enabled:!0,workingColorSpace:us,spaces:{},convert:function(s,r,a){return this.enabled===!1||r===a||!r||!a||(this.spaces[r].transfer===xe&&(s.r=ds(s.r),s.g=ds(s.g),s.b=ds(s.b)),this.spaces[r].primaries!==this.spaces[a].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===xe&&(s.r=Cr(s.r),s.g=Cr(s.g),s.b=Cr(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===Si?_a:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,a){return s.copy(this.spaces[a].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],i=[.3127,.329];return n.define({[us]:{primaries:t,whitePoint:i,transfer:_a,toXYZ:od,fromXYZ:ld,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:Yi},outputColorSpaceConfig:{drawingBufferColorSpace:Yi}},[Yi]:{primaries:t,whitePoint:i,transfer:xe,toXYZ:od,fromXYZ:ld,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:Yi}}}),n}var he=ep();function ds(n){return n<.04045?n*.0773993808:Math.pow(n*.9478672986+.0521327014,2.4)}function Cr(n){return n<.0031308?n*12.92:1.055*Math.pow(n,.41666)-.055}var mr,el=class{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let i;if(t instanceof HTMLCanvasElement)i=t;else{mr===void 0&&(mr=Ma("canvas")),mr.width=t.width,mr.height=t.height;let s=mr.getContext("2d");t instanceof ImageData?s.putImageData(t,0,0):s.drawImage(t,0,0,t.width,t.height),i=mr}return i.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=Ma("canvas");e.width=t.width,e.height=t.height;let i=e.getContext("2d");i.drawImage(t,0,0,t.width,t.height);let s=i.getImageData(0,0,t.width,t.height),r=s.data;for(let a=0;a<r.length;a++)r[a]=ds(r[a]/255)*255;return i.putImageData(s,0,0),e}else if(t.data){let e=t.data.slice(0);for(let i=0;i<e.length;i++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[i]=Math.floor(ds(e[i]/255)*255):e[i]=ds(e[i]);return{data:e,width:t.width,height:t.height}}else return Vt("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},ip=0,Dr=class{constructor(t=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:ip++}),this.uuid=ja(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){let e=this.data;return typeof HTMLVideoElement<"u"&&e instanceof HTMLVideoElement?t.set(e.videoWidth,e.videoHeight,0):typeof VideoFrame<"u"&&e instanceof VideoFrame?t.set(e.displayWidth,e.displayHeight,0):e!==null?t.set(e.width||0,e.height||0,e.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let i={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let a=0,o=s.length;a<o;a++)s[a].isDataTexture?r.push(th(s[a].image)):r.push(th(s[a]))}else r=th(s);i.url=r}return e||(t.images[this.uuid]=i),i}};function th(n){return typeof HTMLImageElement<"u"&&n instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&n instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&n instanceof ImageBitmap?el.getDataURL(n):n.data?{data:Array.from(n.data),width:n.width,height:n.height,type:n.data.constructor.name}:(Vt("Texture: Unable to serialize Texture."),{})}var np=0,eh=new U,Li=class n extends jn{constructor(t=n.DEFAULT_IMAGE,e=n.DEFAULT_MAPPING,i=Vn,s=Vn,r=ui,a=Bi,o=kn,l=$i,c=n.DEFAULT_ANISOTROPY,h=Si){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:np++}),this.uuid=ja(),this.name="",this.source=new Dr(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=i,this.wrapT=s,this.magFilter=r,this.minFilter=a,this.anisotropy=c,this.format=o,this.internalFormat=null,this.type=l,this.offset=new ne(0,0),this.repeat=new ne(1,1),this.center=new ne(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Wt,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(eh).x}get height(){return this.source.getSize(eh).y}get depth(){return this.source.getSize(eh).z}get image(){return this.source.data}set image(t){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.normalized=t.normalized,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.mipmapsAutoUpdate=t.mipmapsAutoUpdate,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isPMREMTexture=t.isPMREMTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(let e in t){let i=t[e];if(i===void 0){Vt(`Texture.setValues(): parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){Vt(`Texture.setValues(): property '${e}' does not exist.`);continue}s&&i&&s.isVector2&&i.isVector2||s&&i&&s.isVector3&&i.isVector3||s&&i&&s.isMatrix3&&i.isMatrix3?s.copy(i):this[e]=i}}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let i={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),e||(t.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==Oh)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case Ir:t.x=t.x-Math.floor(t.x);break;case Vn:t.x=t.x<0?0:1;break;case $o:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case Ir:t.y=t.y-Math.floor(t.y);break;case Vn:t.y=t.y<0?0:1;break;case $o:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};Li.DEFAULT_IMAGE=null;Li.DEFAULT_MAPPING=Oh;Li.DEFAULT_ANISOTROPY=1;var rf=class rf{constructor(t=0,e=0,i=0,s=1){this.x=t,this.y=e,this.z=i,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,i,s){return this.x=t,this.y=e,this.z=i,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("THREE.Vector4: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,i=this.y,s=this.z,r=this.w,a=t.elements;return this.x=a[0]*e+a[4]*i+a[8]*s+a[12]*r,this.y=a[1]*e+a[5]*i+a[9]*s+a[13]*r,this.z=a[2]*e+a[6]*i+a[10]*s+a[14]*r,this.w=a[3]*e+a[7]*i+a[11]*s+a[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){let e=fe(t.w,-1,1);this.w=2*Math.acos(e);let i=Math.sqrt(1-e*e);return i<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/i,this.y=t.y/i,this.z=t.z/i),this}setAxisAngleFromRotationMatrix(t){let e,i,s,r,l=t.elements,c=l[0],h=l[4],f=l[8],d=l[1],u=l[5],p=l[9],v=l[2],g=l[6],m=l[10];if(Math.abs(h-d)<.01&&Math.abs(f-v)<.01&&Math.abs(p-g)<.01){if(Math.abs(h+d)<.1&&Math.abs(f+v)<.1&&Math.abs(p+g)<.1&&Math.abs(c+u+m-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let A=(c+1)/2,M=(u+1)/2,E=(m+1)/2,T=(h+d)/4,b=(f+v)/4,w=(p+g)/4;return A>M&&A>E?A<.01?(i=0,s=.707106781,r=.707106781):(i=Math.sqrt(A),s=T/i,r=b/i):M>E?M<.01?(i=.707106781,s=0,r=.707106781):(s=Math.sqrt(M),i=T/s,r=w/s):E<.01?(i=.707106781,s=.707106781,r=0):(r=Math.sqrt(E),i=b/r,s=w/r),this.set(i,s,r,e),this}let x=Math.sqrt((g-p)*(g-p)+(f-v)*(f-v)+(d-h)*(d-h));return Math.abs(x)<.001&&(x=1),this.x=(g-p)/x,this.y=(f-v)/x,this.z=(d-h)/x,this.w=Math.acos((c+u+m-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=fe(this.x,t.x,e.x),this.y=fe(this.y,t.y,e.y),this.z=fe(this.z,t.z,e.z),this.w=fe(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=fe(this.x,t,e),this.y=fe(this.y,t,e),this.z=fe(this.z,t,e),this.w=fe(this.w,t,e),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(fe(i,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this.z=t.z+(e.z-t.z)*i,this.w=t.w+(e.w-t.w)*i,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}};rf.prototype.isVector4=!0;var de=rf,il=class extends jn{constructor(t=1,e=1,i={}){super(),i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:ui,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},i),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=i.depth,this.scissor=new de(0,0,t,e),this.scissorTest=!1,this.viewport=new de(0,0,t,e),this.textures=[];let s=i.count;for(let r=0;r<s;r++)this.textures[r]=new Li({width:t,height:e,depth:i.depth}),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this._setTextureOptions(i),this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveColorBuffer=i.resolveColorBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this.storeMultisampledColorBuffer=i.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=i.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=i.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=i.depthTexture,this.samples=i.samples,this.multiview=i.multiview,this.useArrayDepthTexture=i.useArrayDepthTexture}_setTextureOptions(t={}){let e={minFilter:ui,generateMipmaps:!1,flipY:!1,internalFormat:null};t.mapping!==void 0&&(e.mapping=t.mapping),t.wrapS!==void 0&&(e.wrapS=t.wrapS),t.wrapT!==void 0&&(e.wrapT=t.wrapT),t.wrapR!==void 0&&(e.wrapR=t.wrapR),t.magFilter!==void 0&&(e.magFilter=t.magFilter),t.minFilter!==void 0&&(e.minFilter=t.minFilter),t.format!==void 0&&(e.format=t.format),t.type!==void 0&&(e.type=t.type),t.anisotropy!==void 0&&(e.anisotropy=t.anisotropy),t.colorSpace!==void 0&&(e.colorSpace=t.colorSpace),t.flipY!==void 0&&(e.flipY=t.flipY),t.generateMipmaps!==void 0&&(e.generateMipmaps=t.generateMipmaps),t.mipmapsAutoUpdate!==void 0&&(e.mipmapsAutoUpdate=t.mipmapsAutoUpdate),t.internalFormat!==void 0&&(e.internalFormat=t.internalFormat);for(let i=0;i<this.textures.length;i++)this.textures[i].setValues(e)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),t!==null&&t.renderTarget===null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,i=1){if(this.width!==t||this.height!==e||this.depth!==i){this.width=t,this.height=e,this.depth=i;for(let r=0,a=this.textures.length;r<a;r++){let o=this.textures[r],l=o.images?o.images[0]:o.image;l.width=t,l.height=e,l.depth=i,o.isData3DTexture!==!0&&(o.isArrayTexture=l.depth>1)}let s=this._depthTexture;this.textures.length===0&&s!==null&&s.renderTarget===this&&(s.image.width=t,s.image.height=e,s.image.depth=i),this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,i=t.textures.length;e<i;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;let s=Object.assign({},t.textures[e].image);this.textures[e].source=new Dr(s)}if(this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveColorBuffer=t.resolveColorBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,this.storeMultisampledColorBuffer=t.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=t.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=t.storeMultisampledStencilBuffer,t.depthTexture!==null)if(t.depthTexture.renderTarget===t){let e=t.depthTexture.clone();e.renderTarget=null,this.depthTexture=e}else this.depthTexture=t.depthTexture;else this.depthTexture=null;return this.samples=t.samples,this.multiview=t.multiview,this.useArrayDepthTexture=t.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},Di=class extends il{constructor(t=1,e=1,i={}){super(t,e,i),this.isWebGLRenderTarget=!0}},Sa=class extends Li{constructor(t=null,e=1,i=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:i,depth:s},this.magFilter=He,this.minFilter=He,this.wrapR=Vn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}};var nl=class extends Li{constructor(t=null,e=1,i=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:i,depth:s},this.magFilter=He,this.minFilter=He,this.wrapR=Vn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}};var yl=class yl{constructor(t,e,i,s,r,a,o,l,c,h,f,d,u,p,v,g){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,i,s,r,a,o,l,c,h,f,d,u,p,v,g)}set(t,e,i,s,r,a,o,l,c,h,f,d,u,p,v,g){let m=this.elements;return m[0]=t,m[4]=e,m[8]=i,m[12]=s,m[1]=r,m[5]=a,m[9]=o,m[13]=l,m[2]=c,m[6]=h,m[10]=f,m[14]=d,m[3]=u,m[7]=p,m[11]=v,m[15]=g,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new yl().fromArray(this.elements)}copy(t){let e=this.elements,i=t.elements;return e[0]=i[0],e[1]=i[1],e[2]=i[2],e[3]=i[3],e[4]=i[4],e[5]=i[5],e[6]=i[6],e[7]=i[7],e[8]=i[8],e[9]=i[9],e[10]=i[10],e[11]=i[11],e[12]=i[12],e[13]=i[13],e[14]=i[14],e[15]=i[15],this}copyPosition(t){let e=this.elements,i=t.elements;return e[12]=i[12],e[13]=i[13],e[14]=i[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,i){return this.determinantAffine()===0?(t.set(1,0,0),e.set(0,1,0),i.set(0,0,1),this):(t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this)}makeBasis(t,e,i){return this.set(t.x,e.x,i.x,0,t.y,e.y,i.y,0,t.z,e.z,i.z,0,0,0,0,1),this}extractRotation(t){if(t.determinantAffine()===0)return this.identity();let e=this.elements,i=t.elements,s=1/gr.setFromMatrixColumn(t,0).length(),r=1/gr.setFromMatrixColumn(t,1).length(),a=1/gr.setFromMatrixColumn(t,2).length();return e[0]=i[0]*s,e[1]=i[1]*s,e[2]=i[2]*s,e[3]=0,e[4]=i[4]*r,e[5]=i[5]*r,e[6]=i[6]*r,e[7]=0,e[8]=i[8]*a,e[9]=i[9]*a,e[10]=i[10]*a,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,i=t.x,s=t.y,r=t.z,a=Math.cos(i),o=Math.sin(i),l=Math.cos(s),c=Math.sin(s),h=Math.cos(r),f=Math.sin(r);if(t.order==="XYZ"){let d=a*h,u=a*f,p=o*h,v=o*f;e[0]=l*h,e[4]=-l*f,e[8]=c,e[1]=u+p*c,e[5]=d-v*c,e[9]=-o*l,e[2]=v-d*c,e[6]=p+u*c,e[10]=a*l}else if(t.order==="YXZ"){let d=l*h,u=l*f,p=c*h,v=c*f;e[0]=d+v*o,e[4]=p*o-u,e[8]=a*c,e[1]=a*f,e[5]=a*h,e[9]=-o,e[2]=u*o-p,e[6]=v+d*o,e[10]=a*l}else if(t.order==="ZXY"){let d=l*h,u=l*f,p=c*h,v=c*f;e[0]=d-v*o,e[4]=-a*f,e[8]=p+u*o,e[1]=u+p*o,e[5]=a*h,e[9]=v-d*o,e[2]=-a*c,e[6]=o,e[10]=a*l}else if(t.order==="ZYX"){let d=a*h,u=a*f,p=o*h,v=o*f;e[0]=l*h,e[4]=p*c-u,e[8]=d*c+v,e[1]=l*f,e[5]=v*c+d,e[9]=u*c-p,e[2]=-c,e[6]=o*l,e[10]=a*l}else if(t.order==="YZX"){let d=a*l,u=a*c,p=o*l,v=o*c;e[0]=l*h,e[4]=v-d*f,e[8]=p*f+u,e[1]=f,e[5]=a*h,e[9]=-o*h,e[2]=-c*h,e[6]=u*f+p,e[10]=d-v*f}else if(t.order==="XZY"){let d=a*l,u=a*c,p=o*l,v=o*c;e[0]=l*h,e[4]=-f,e[8]=c*h,e[1]=d*f+v,e[5]=a*h,e[9]=u*f-p,e[2]=p*f-u,e[6]=o*h,e[10]=v*f+d}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(sp,t,rp)}lookAt(t,e,i){let s=this.elements;return ji.subVectors(t,e),ji.lengthSq()===0&&(ji.z=1),ji.normalize(),Ss.crossVectors(i,ji),Ss.lengthSq()===0&&(Math.abs(i.z)===1?ji.x+=1e-4:ji.z+=1e-4,ji.normalize(),Ss.crossVectors(i,ji)),Ss.normalize(),bo.crossVectors(ji,Ss),s[0]=Ss.x,s[4]=bo.x,s[8]=ji.x,s[1]=Ss.y,s[5]=bo.y,s[9]=ji.y,s[2]=Ss.z,s[6]=bo.z,s[10]=ji.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let i=t.elements,s=e.elements,r=this.elements,a=i[0],o=i[4],l=i[8],c=i[12],h=i[1],f=i[5],d=i[9],u=i[13],p=i[2],v=i[6],g=i[10],m=i[14],x=i[3],A=i[7],M=i[11],E=i[15],T=s[0],b=s[4],w=s[8],D=s[12],C=s[1],F=s[5],O=s[9],k=s[13],G=s[2],V=s[6],Q=s[10],q=s[14],et=s[3],j=s[7],it=s[11],yt=s[15];return r[0]=a*T+o*C+l*G+c*et,r[4]=a*b+o*F+l*V+c*j,r[8]=a*w+o*O+l*Q+c*it,r[12]=a*D+o*k+l*q+c*yt,r[1]=h*T+f*C+d*G+u*et,r[5]=h*b+f*F+d*V+u*j,r[9]=h*w+f*O+d*Q+u*it,r[13]=h*D+f*k+d*q+u*yt,r[2]=p*T+v*C+g*G+m*et,r[6]=p*b+v*F+g*V+m*j,r[10]=p*w+v*O+g*Q+m*it,r[14]=p*D+v*k+g*q+m*yt,r[3]=x*T+A*C+M*G+E*et,r[7]=x*b+A*F+M*V+E*j,r[11]=x*w+A*O+M*Q+E*it,r[15]=x*D+A*k+M*q+E*yt,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],i=t[4],s=t[8],r=t[12],a=t[1],o=t[5],l=t[9],c=t[13],h=t[2],f=t[6],d=t[10],u=t[14],p=t[3],v=t[7],g=t[11],m=t[15],x=l*u-c*d,A=o*u-c*f,M=o*d-l*f,E=a*u-c*h,T=a*d-l*h,b=a*f-o*h;return e*(v*x-g*A+m*M)-i*(p*x-g*E+m*T)+s*(p*A-v*E+m*b)-r*(p*M-v*T+g*b)}determinantAffine(){let t=this.elements,e=t[0],i=t[4],s=t[8],r=t[1],a=t[5],o=t[9],l=t[2],c=t[6],h=t[10];return e*(a*h-o*c)-i*(r*h-o*l)+s*(r*c-a*l)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,i){let s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=i),this}invert(){let t=this.elements,e=t[0],i=t[1],s=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],h=t[8],f=t[9],d=t[10],u=t[11],p=t[12],v=t[13],g=t[14],m=t[15],x=e*o-i*a,A=e*l-s*a,M=e*c-r*a,E=i*l-s*o,T=i*c-r*o,b=s*c-r*l,w=h*v-f*p,D=h*g-d*p,C=h*m-u*p,F=f*g-d*v,O=f*m-u*v,k=d*m-u*g,G=x*k-A*O+M*F+E*C-T*D+b*w;if(G===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let V=1/G;return t[0]=(o*k-l*O+c*F)*V,t[1]=(s*O-i*k-r*F)*V,t[2]=(v*b-g*T+m*E)*V,t[3]=(d*T-f*b-u*E)*V,t[4]=(l*C-a*k-c*D)*V,t[5]=(e*k-s*C+r*D)*V,t[6]=(g*M-p*b-m*A)*V,t[7]=(h*b-d*M+u*A)*V,t[8]=(a*O-o*C+c*w)*V,t[9]=(i*C-e*O-r*w)*V,t[10]=(p*T-v*M+m*x)*V,t[11]=(f*M-h*T-u*x)*V,t[12]=(o*D-a*F-l*w)*V,t[13]=(e*F-i*D+s*w)*V,t[14]=(v*A-p*E-g*x)*V,t[15]=(h*E-f*A+d*x)*V,this}scale(t){let e=this.elements,i=t.x,s=t.y,r=t.z;return e[0]*=i,e[4]*=s,e[8]*=r,e[1]*=i,e[5]*=s,e[9]*=r,e[2]*=i,e[6]*=s,e[10]*=r,e[3]*=i,e[7]*=s,e[11]*=r,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],i=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,i,s))}makeTranslation(t,e,i){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,i,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),i=Math.sin(t);return this.set(1,0,0,0,0,e,-i,0,0,i,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,0,i,0,0,1,0,0,-i,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,-i,0,0,i,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let i=Math.cos(e),s=Math.sin(e),r=1-i,a=t.x,o=t.y,l=t.z,c=r*a,h=r*o;return this.set(c*a+i,c*o-s*l,c*l+s*o,0,c*o+s*l,h*o+i,h*l-s*a,0,c*l-s*o,h*l+s*a,r*l*l+i,0,0,0,0,1),this}makeScale(t,e,i){return this.set(t,0,0,0,0,e,0,0,0,0,i,0,0,0,0,1),this}makeShear(t,e,i,s,r,a){return this.set(1,i,r,0,t,1,a,0,e,s,1,0,0,0,0,1),this}compose(t,e,i){let s=this.elements,r=e._x,a=e._y,o=e._z,l=e._w,c=r+r,h=a+a,f=o+o,d=r*c,u=r*h,p=r*f,v=a*h,g=a*f,m=o*f,x=l*c,A=l*h,M=l*f,E=i.x,T=i.y,b=i.z;return s[0]=(1-(v+m))*E,s[1]=(u+M)*E,s[2]=(p-A)*E,s[3]=0,s[4]=(u-M)*T,s[5]=(1-(d+m))*T,s[6]=(g+x)*T,s[7]=0,s[8]=(p+A)*b,s[9]=(g-x)*b,s[10]=(1-(d+v))*b,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,i){let s=this.elements;t.x=s[12],t.y=s[13],t.z=s[14];let r=this.determinantAffine();if(r===0)return i.set(1,1,1),e.identity(),this;let a=gr.set(s[0],s[1],s[2]).length(),o=gr.set(s[4],s[5],s[6]).length(),l=gr.set(s[8],s[9],s[10]).length();r<0&&(a=-a),An.copy(this);let c=1/a,h=1/o,f=1/l;return An.elements[0]*=c,An.elements[1]*=c,An.elements[2]*=c,An.elements[4]*=h,An.elements[5]*=h,An.elements[6]*=h,An.elements[8]*=f,An.elements[9]*=f,An.elements[10]*=f,e.setFromRotationMatrix(An),i.x=a,i.y=o,i.z=l,this}makePerspective(t,e,i,s,r,a,o=un,l=!1){let c=this.elements,h=2*r/(e-t),f=2*r/(i-s),d=(e+t)/(e-t),u=(i+s)/(i-s),p,v;if(l)p=r/(a-r),v=a*r/(a-r);else if(o===un)p=-(a+r)/(a-r),v=-2*a*r/(a-r);else if(o===ya)p=-a/(a-r),v=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return c[0]=h,c[4]=0,c[8]=d,c[12]=0,c[1]=0,c[5]=f,c[9]=u,c[13]=0,c[2]=0,c[6]=0,c[10]=p,c[14]=v,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(t,e,i,s,r,a,o=un,l=!1){let c=this.elements,h=2/(e-t),f=2/(i-s),d=-(e+t)/(e-t),u=-(i+s)/(i-s),p,v;if(l)p=1/(a-r),v=a/(a-r);else if(o===un)p=-2/(a-r),v=-(a+r)/(a-r);else if(o===ya)p=-1/(a-r),v=-r/(a-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return c[0]=h,c[4]=0,c[8]=0,c[12]=d,c[1]=0,c[5]=f,c[9]=0,c[13]=u,c[2]=0,c[6]=0,c[10]=p,c[14]=v,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(t){let e=this.elements,i=t.elements;for(let s=0;s<16;s++)if(e[s]!==i[s])return!1;return!0}fromArray(t,e=0){for(let i=0;i<16;i++)this.elements[i]=t[i+e];return this}toArray(t=[],e=0){let i=this.elements;return t[e]=i[0],t[e+1]=i[1],t[e+2]=i[2],t[e+3]=i[3],t[e+4]=i[4],t[e+5]=i[5],t[e+6]=i[6],t[e+7]=i[7],t[e+8]=i[8],t[e+9]=i[9],t[e+10]=i[10],t[e+11]=i[11],t[e+12]=i[12],t[e+13]=i[13],t[e+14]=i[14],t[e+15]=i[15],t}};yl.prototype.isMatrix4=!0;var Yt=yl,gr=new U,An=new Yt,sp=new U(0,0,0),rp=new U(1,1,1),Ss=new U,bo=new U,ji=new U,cd=new Yt,hd=new oi,pi=class n{constructor(t=0,e=0,i=0,s=n.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=i,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,i,s=this._order){return this._x=t,this._y=e,this._z=i,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,i=!0){let s=t.elements,r=s[0],a=s[4],o=s[8],l=s[1],c=s[5],h=s[9],f=s[2],d=s[6],u=s[10];switch(e){case"XYZ":this._y=Math.asin(fe(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-h,u),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(d,c),this._z=0);break;case"YXZ":this._x=Math.asin(-fe(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(o,u),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-f,r),this._z=0);break;case"ZXY":this._x=Math.asin(fe(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-f,u),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-fe(f,-1,1)),Math.abs(f)<.9999999?(this._x=Math.atan2(d,u),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-a,c));break;case"YZX":this._z=Math.asin(fe(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-f,r)):(this._x=0,this._y=Math.atan2(o,u));break;case"XZY":this._z=Math.asin(-fe(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(d,c),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-h,u),this._y=0);break;default:Vt("Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,i===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,i){return cd.makeRotationFromQuaternion(t),this.setFromRotationMatrix(cd,e,i)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return hd.setFromEuler(this),this.setFromQuaternion(hd,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};pi.DEFAULT_ORDER="XYZ";var wa=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},ap=0,fd=new U,br=new oi,os=new Yt,vo=new U,ua=new U,op=new U,lp=new oi,dd=new U(1,0,0),ud=new U(0,1,0),pd=new U(0,0,1),md={type:"added"},cp={type:"removed"},vr={type:"childadded",child:null},ih={type:"childremoved",child:null},nh=!0,sh=!0,Kn=class n extends jn{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:ap++}),this.uuid=ja(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=n.DEFAULT_UP.clone();let t=new U,e=new pi,i=new oi,s=new U(1,1,1);function r(){i.setFromEuler(e,!1)}function a(){e.setFromQuaternion(i,void 0,!1)}e._onChange(r),i._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new Yt},normalMatrix:{value:new Wt}}),this.matrix=new Yt,this.matrixWorld=new Yt,this.matrixAutoUpdate=nh,this.matrixWorldAutoUpdate=sh,this.matrixWorldNeedsUpdate=!1,this.layers=new wa,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return br.setFromAxisAngle(t,e),this.quaternion.multiply(br),this}rotateOnWorldAxis(t,e){return br.setFromAxisAngle(t,e),this.quaternion.premultiply(br),this}rotateX(t){return this.rotateOnAxis(dd,t)}rotateY(t){return this.rotateOnAxis(ud,t)}rotateZ(t){return this.rotateOnAxis(pd,t)}translateOnAxis(t,e){return fd.copy(t).applyQuaternion(this.quaternion),this.position.add(fd.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(dd,t)}translateY(t){return this.translateOnAxis(ud,t)}translateZ(t){return this.translateOnAxis(pd,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(os.copy(this.matrixWorld).invert())}lookAt(t,e,i){t.isVector3?vo.copy(t):vo.set(t,e,i);let s=this.parent;this.updateWorldMatrix(!0,!1),ua.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?os.lookAt(ua,vo,this.up):os.lookAt(vo,ua,this.up),this.quaternion.setFromRotationMatrix(os),s&&(os.extractRotation(s.matrixWorld),br.setFromRotationMatrix(os),this.quaternion.premultiply(br.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(Gt("Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(md),vr.child=t,this.dispatchEvent(vr),vr.child=null):Gt("Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(cp),ih.child=t,this.dispatchEvent(ih),ih.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),os.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),os.multiply(t.parent.matrixWorld)),t.applyMatrix4(os),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(md),vr.child=t,this.dispatchEvent(vr),vr.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let i=0,s=this.children.length;i<s;i++){let a=this.children[i].getObjectByProperty(t,e);if(a!==void 0)return a}}getObjectsByProperty(t,e,i=[]){this[t]===e&&i.push(this);let s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].getObjectsByProperty(t,e,i);return i}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(ua,t,op),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(ua,lp,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(t){t(this);let e=this.children;for(let i=0,s=e.length;i<s;i++)e[i].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let i=0,s=e.length;i<s;i++)e[i].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let t=this.pivot;if(t!==null){let e=t.x,i=t.y,s=t.z,r=this.matrix.elements;r[12]+=e-r[0]*e-r[4]*i-r[8]*s,r[13]+=i-r[1]*e-r[5]*i-r[9]*s,r[14]+=s-r[2]*e-r[6]*i-r[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let i=0,s=e.length;i<s;i++)e[i].updateMatrixWorld(t)}updateWorldMatrix(t,e,i=!1){let s=this.parent;if(t===!0&&s!==null&&s.updateWorldMatrix(!0,!1)===!0&&(i=!0),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||i)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,i=!0),e===!0){let r=this.children;for(let a=0,o=r.length;a<o;a++)r[a].updateWorldMatrix(!1,!0,i)}return i}toJSON(t){let e=t===void 0||typeof t=="string",i={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,s.name=this.name,s.castShadow=this.castShadow,s.receiveShadow=this.receiveShadow,s.visible=this.visible,s.frustumCulled=this.frustumCulled,s.renderOrder=this.renderOrder,s.static=this.static,s.matrixAutoUpdate=this.matrixAutoUpdate,s.matrixWorldAutoUpdate=this.matrixWorldAutoUpdate,Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isMesh&&(s.count=this.count),this.isInstancedMesh&&(s.type="InstancedMesh",s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON()),this.morphTexture!==null&&(s.morphTexture=this.morphTexture.toJSON(t))),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(o=>({...o})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(t),s.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(t)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(t.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let l=o.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){let f=l[c];r(t.shapes,f)}else r(t.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let l=0,c=this.material.length;l<c;l++)o.push(r(t.materials,this.material[l]));s.material=o}else s.material=r(t.materials,this.material);if(this.children.length>0){s.children=[];for(let o=0;o<this.children.length;o++)s.children.push(this.children[o].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let o=0;o<this.animations.length;o++){let l=this.animations[o];s.animations.push(r(t.animations,l))}}if(e){let o=a(t.geometries),l=a(t.materials),c=a(t.textures),h=a(t.images),f=a(t.shapes),d=a(t.skeletons),u=a(t.animations),p=a(t.nodes);o.length>0&&(i.geometries=o),l.length>0&&(i.materials=l),c.length>0&&(i.textures=c),h.length>0&&(i.images=h),f.length>0&&(i.shapes=f),d.length>0&&(i.skeletons=d),u.length>0&&(i.animations=u),p.length>0&&(i.nodes=p)}return i.object=s,i;function a(o){let l=[];for(let c in o){let h=o[c];delete h.metadata,l.push(h)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.pivot=t.pivot!==null?t.pivot.clone():null,this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.static=t.static,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let i=0;i<t.children.length;i++){let s=t.children[i];this.add(s.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}static get DEFAULT_MATRIX_AUTO_UPDATE(){return Wn('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),nh}static set DEFAULT_MATRIX_AUTO_UPDATE(t){Wn('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),nh=t}static get DEFAULT_MATRIX_WORLD_AUTO_UPDATE(){return Wn('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),sh}static set DEFAULT_MATRIX_WORLD_AUTO_UPDATE(t){Wn('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),sh=t}};Kn.DEFAULT_UP=new U(0,1,0);var qn=class extends Kn{constructor(){super(),this.isGroup=!0,this.type="Group"}},hp={type:"move"},kr=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new qn,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new qn,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new U,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new U),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new qn,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new U,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new U,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let i of t.hand.values())this._getHandJoint(e,i)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,i){let s=null,r=null,a=null,o=this._targetRay,l=this._grip,c=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(c&&t.hand){a=!0;for(let v of t.hand.values()){let g=e.getJointPose(v,i),m=this._getHandJoint(c,v);g!==null&&(m.matrix.fromArray(g.transform.matrix),m.matrix.decompose(m.position,m.quaternion,m.scale),m.matrixWorldNeedsUpdate=!0,m.jointRadius=g.radius),m.visible=g!==null}let h=c.joints["index-finger-tip"],f=c.joints["thumb-tip"],d=h.position.distanceTo(f.position),u=.02,p=.005;c.inputState.pinching&&d>u+p?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!c.inputState.pinching&&d<=u-p&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else l!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,i),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.quaternion,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1,l.eventsEnabled&&l.dispatchEvent({type:"gripUpdated",data:t,target:this})));o!==null&&(s=e.getPose(t.targetRaySpace,i),s===null&&r!==null&&(s=r),s!==null&&(o.matrix.fromArray(s.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.matrixWorldNeedsUpdate=!0,s.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(s.linearVelocity)):o.hasLinearVelocity=!1,s.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(s.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(hp)))}return o!==null&&(o.visible=s!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let i=new qn;i.matrixAutoUpdate=!1,i.visible=!1,t.joints[e.jointName]=i,t.add(i)}return t.joints[e.jointName]}},du={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Rn={h:0,s:0,l:0},js={h:0,s:0,l:0};function rh(n,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?n+(t-n)*6*e:e<1/2?t:e<2/3?n+(t-n)*6*(2/3-e):n}var qt=class{constructor(t,e,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,i)}set(t,e,i){if(e===void 0&&i===void 0){let s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,i);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=Yi){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,he.colorSpaceToWorking(this,e),this}setRGB(t,e,i,s=he.workingColorSpace){return this.r=t,this.g=e,this.b=i,he.colorSpaceToWorking(this,s),this}setHSL(t,e,i,s=he.workingColorSpace){if(t=$0(t,1),e=fe(e,0,1),i=fe(i,0,1),e===0)this.r=this.g=this.b=i;else{let r=i<=.5?i*(1+e):i+e-i*e,a=2*i-r;this.r=rh(a,r,t+1/3),this.g=rh(a,r,t),this.b=rh(a,r,t-1/3)}return he.colorSpaceToWorking(this,s),this}setStyle(t,e=Yi){function i(r){r!==void 0&&parseFloat(r)<1&&Vt("Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let r,a=s[1],o=s[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return i(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return i(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,e);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return i(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:Vt("Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){let r=s[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(a===6)return this.setHex(parseInt(r,16),e);Vt("Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=Yi){let i=du[t.toLowerCase()];return i!==void 0?this.setHex(i,e):Vt("Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=ds(t.r),this.g=ds(t.g),this.b=ds(t.b),this}copyLinearToSRGB(t){return this.r=Cr(t.r),this.g=Cr(t.g),this.b=Cr(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=Yi){return he.workingToColorSpace(Mi.copy(this),t),Math.round(fe(Mi.r*255,0,255))*65536+Math.round(fe(Mi.g*255,0,255))*256+Math.round(fe(Mi.b*255,0,255))}getHexString(t=Yi){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=he.workingColorSpace){he.workingToColorSpace(Mi.copy(this),e);let i=Mi.r,s=Mi.g,r=Mi.b,a=Math.max(i,s,r),o=Math.min(i,s,r),l,c,h=(o+a)/2;if(o===a)l=0,c=0;else{let f=a-o;switch(c=h<=.5?f/(a+o):f/(2-a-o),a){case i:l=(s-r)/f+(s<r?6:0);break;case s:l=(r-i)/f+2;break;case r:l=(i-s)/f+4;break}l/=6}return t.h=l,t.s=c,t.l=h,t}getRGB(t,e=he.workingColorSpace){return he.workingToColorSpace(Mi.copy(this),e),t.r=Mi.r,t.g=Mi.g,t.b=Mi.b,t}getStyle(t=Yi){he.workingToColorSpace(Mi.copy(this),t);let e=Mi.r,i=Mi.g,s=Mi.b;return t!==Yi?`color(${t} ${e.toFixed(3)} ${i.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(i*255)},${Math.round(s*255)})`}offsetHSL(t,e,i){return this.getHSL(Rn),this.setHSL(Rn.h+t,Rn.s+e,Rn.l+i)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,i){return this.r=t.r+(e.r-t.r)*i,this.g=t.g+(e.g-t.g)*i,this.b=t.b+(e.b-t.b)*i,this}lerpHSL(t,e){this.getHSL(Rn),t.getHSL(js),Rn.s===0&&(Rn.h=js.h),js.s===0&&(js.h=Rn.h);let i=Zc(Rn.h,js.h,e),s=Zc(Rn.s,js.s,e),r=Zc(Rn.l,js.l,e);return this.setHSL(i,s,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,i=this.g,s=this.b,r=t.elements;return this.r=r[0]*e+r[3]*i+r[6]*s,this.g=r[1]*e+r[4]*i+r[7]*s,this.b=r[2]*e+r[5]*i+r[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Mi=new qt;qt.NAMES=du;var $s=class extends Kn{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new pi,this.environmentIntensity=1,this.environmentRotation=new pi,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),this.background=t.background!==null?t.background.clone():null,this.environment=t.environment!==null?t.environment.clone():null,this.fog=t.fog!==null?t.fog.clone():null,this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),this.overrideMaterial=t.overrideMaterial!==null?t.overrideMaterial.clone():null,this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),e.object.backgroundBlurriness=this.backgroundBlurriness,e.object.backgroundIntensity=this.backgroundIntensity,e.object.backgroundRotation=this.backgroundRotation.toArray(),e.object.environmentIntensity=this.environmentIntensity,e.object.environmentRotation=this.environmentRotation.toArray(),e}},Cn=new U,ls=new U,ah=new U,cs=new U,xr=new U,_r=new U,gd=new U,oh=new U,lh=new U,ch=new U,hh=new de,fh=new de,dh=new de,Ta=class n{constructor(t=new U,e=new U,i=new U){this.a=t,this.b=e,this.c=i}static getNormal(t,e,i,s){s.subVectors(i,e),Cn.subVectors(t,e),s.cross(Cn);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(t,e,i,s,r){Cn.subVectors(s,e),ls.subVectors(i,e),ah.subVectors(t,e);let a=Cn.dot(Cn),o=Cn.dot(ls),l=Cn.dot(ah),c=ls.dot(ls),h=ls.dot(ah),f=a*c-o*o;if(f===0)return r.set(0,0,0),null;let d=1/f,u=(c*l-o*h)*d,p=(a*h-o*l)*d;return r.set(1-u-p,p,u)}static containsPoint(t,e,i,s){return this.getBarycoord(t,e,i,s,cs)===null?!1:cs.x>=0&&cs.y>=0&&cs.x+cs.y<=1}static getInterpolation(t,e,i,s,r,a,o,l){return this.getBarycoord(t,e,i,s,cs)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,cs.x),l.addScaledVector(a,cs.y),l.addScaledVector(o,cs.z),l)}static getInterpolatedAttribute(t,e,i,s,r,a){return hh.setScalar(0),fh.setScalar(0),dh.setScalar(0),hh.fromBufferAttribute(t,e),fh.fromBufferAttribute(t,i),dh.fromBufferAttribute(t,s),a.setScalar(0),a.addScaledVector(hh,r.x),a.addScaledVector(fh,r.y),a.addScaledVector(dh,r.z),a}static isFrontFacing(t,e,i,s){return Cn.subVectors(i,e),ls.subVectors(t,e),Cn.cross(ls).dot(s)<0}set(t,e,i){return this.a.copy(t),this.b.copy(e),this.c.copy(i),this}setFromPointsAndIndices(t,e,i,s){return this.a.copy(t[e]),this.b.copy(t[i]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,i,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,i),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return Cn.subVectors(this.c,this.b),ls.subVectors(this.a,this.b),Cn.cross(ls).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return n.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return n.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,i,s,r){return n.getInterpolation(t,this.a,this.b,this.c,e,i,s,r)}containsPoint(t){return n.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return n.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let i=this.a,s=this.b,r=this.c,a,o;xr.subVectors(s,i),_r.subVectors(r,i),oh.subVectors(t,i);let l=xr.dot(oh),c=_r.dot(oh);if(l<=0&&c<=0)return e.copy(i);lh.subVectors(t,s);let h=xr.dot(lh),f=_r.dot(lh);if(h>=0&&f<=h)return e.copy(s);let d=l*f-h*c;if(d<=0&&l>=0&&h<=0&&l-h>0)return a=l/(l-h),e.copy(i).addScaledVector(xr,a);ch.subVectors(t,r);let u=xr.dot(ch),p=_r.dot(ch);if(p>=0&&u<=p)return e.copy(r);let v=u*c-l*p;if(v<=0&&c>=0&&p<=0)return o=c/(c-p),e.copy(i).addScaledVector(_r,o);let g=h*p-u*f;if(g<=0&&f-h>=0&&u-p>=0)return gd.subVectors(r,s),o=(f-h)/(f-h+(u-p)),e.copy(s).addScaledVector(gd,o);let m=1/(g+v+d);return a=v*m,o=d*m,e.copy(i).addScaledVector(xr,a).addScaledVector(_r,o)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},Yn=class{constructor(t=new U(1/0,1/0,1/0),e=new U(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,i=t.length;e<i;e+=3)this.expandByPoint(Pn.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,i=t.count;e<i;e++)this.expandByPoint(Pn.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,i=t.length;e<i;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let i=Pn.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(i),this.max.copy(t).add(i),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let i=t.geometry;if(i!==void 0){let r=i.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0&&t.isBatchedMesh!==!0)for(let a=0,o=r.count;a<o;a++)t.isMesh===!0?t.getVertexPosition(a,Pn):Pn.fromBufferAttribute(r,a),Pn.applyMatrix4(t.matrixWorld),this.expandByPoint(Pn);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),xo.copy(t.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),xo.copy(i.boundingBox)),xo.applyMatrix4(t.matrixWorld),this.union(xo)}let s=t.children;for(let r=0,a=s.length;r<a;r++)this.expandByObject(s[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return t.isEmpty()?!1:(this.clampPoint(t.center,Pn),Pn.distanceToSquared(t.center)<=t.radius*t.radius)}intersectsPlane(t){let e,i;return t.normal.x>0?(e=t.normal.x*this.min.x,i=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,i=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,i+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,i+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,i+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,i+=t.normal.z*this.min.z),e<=-t.constant&&i>=-t.constant}intersectsTriangle(t){if(this.isEmpty()||(this.getCenter(pa),_o.subVectors(this.max,pa),yr.subVectors(t.a,pa),Mr.subVectors(t.b,pa),Sr.subVectors(t.c,pa),!uh(fp,yr,Mr,Sr,_o)))return!1;ws.subVectors(Mr,yr),Ts.subVectors(Sr,Mr),Ks.subVectors(yr,Sr);let e=[0,-ws.z,ws.y,0,-Ts.z,Ts.y,0,-Ks.z,Ks.y,ws.z,0,-ws.x,Ts.z,0,-Ts.x,Ks.z,0,-Ks.x,-ws.y,ws.x,0,-Ts.y,Ts.x,0,-Ks.y,Ks.x,0];return uh(e,yr,Mr,Sr,_o)?(yo.crossVectors(ws,Ts),e=[yo.x,yo.y,yo.z],uh(e,yr,Mr,Sr,_o)):!1}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,Pn).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(Pn).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(hs[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),hs[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),hs[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),hs[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),hs[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),hs[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),hs[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),hs[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(hs),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}},hs=[new U,new U,new U,new U,new U,new U,new U,new U],Pn=new U,xo=new Yn,yr=new U,Mr=new U,Sr=new U,ws=new U,Ts=new U,Ks=new U,pa=new U,_o=new U,yo=new U,Ys=new U,fp=[1,0,0,0,1,0,0,0,1];function uh(n,t,e,i,s){for(let r=0,a=n.length-3;r<=a;r+=3){Ys.fromArray(n,r);let o=s.x*Math.abs(Ys.x)+s.y*Math.abs(Ys.y)+s.z*Math.abs(Ys.z),l=t.dot(Ys),c=e.dot(Ys),h=i.dot(Ys);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>o)return!1}return!0}var Ze=new U,Mo=new ne,dp=0,Re=class extends jn{constructor(t,e,i=!1){if(super(),Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:dp++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=i,this.usage=ou,this.updateRanges=[],this.gpuType=tn,this.version=0,this._normalizationScale=t!==void 0?Jh(t):void 0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this._normalizationScale=t._normalizationScale,this}copyAt(t,e,i){t*=this.itemSize,i*=e.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[t+s]=e.array[i+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,i=this.count;e<i;e++)Mo.fromBufferAttribute(this,e),Mo.applyMatrix3(t),this.setXY(e,Mo.x,Mo.y);else if(this.itemSize===3)for(let e=0,i=this.count;e<i;e++)Ze.fromBufferAttribute(this,e),Ze.applyMatrix3(t),this.setXYZ(e,Ze.x,Ze.y,Ze.z);return this}applyMatrix4(t){for(let e=0,i=this.count;e<i;e++)Ze.fromBufferAttribute(this,e),Ze.applyMatrix4(t),this.setXYZ(e,Ze.x,Ze.y,Ze.z);return this}applyNormalMatrix(t){for(let e=0,i=this.count;e<i;e++)Ze.fromBufferAttribute(this,e),Ze.applyNormalMatrix(t),this.setXYZ(e,Ze.x,Ze.y,Ze.z);return this}transformDirection(t){for(let e=0,i=this.count;e<i;e++)Ze.fromBufferAttribute(this,e),Ze.transformDirection(t),this.setXYZ(e,Ze.x,Ze.y,Ze.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let i=this.array[t*this.itemSize+e];return this.normalized&&(i=this._denormalize(i)),i}setComponent(t,e,i){return this.normalized&&(i=this._normalize(i)),this.array[t*this.itemSize+e]=i,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=this._denormalize(e)),e}setX(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=this._denormalize(e)),e}setY(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=this._denormalize(e)),e}setZ(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=this._denormalize(e)),e}setW(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,i){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),i=this._normalize(i)),this.array[t+0]=e,this.array[t+1]=i,this}setXYZ(t,e,i,s){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),i=this._normalize(i),s=this._normalize(s)),this.array[t+0]=e,this.array[t+1]=i,this.array[t+2]=s,this}setXYZW(t,e,i,s,r){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),i=this._normalize(i),s=this._normalize(s),r=this._normalize(r)),this.array[t+0]=e,this.array[t+1]=i,this.array[t+2]=s,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return t.name=this.name,t.usage=this.usage,t.gpuType=this.gpuType,t}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(t){let e=this._normalizationScale;return e!==void 0?Math.max(t/e,-1):Q0(t,this.array)}_normalize(t){let e=this._normalizationScale;return e!==void 0?Math.round(t*e):tp(t,this.array)}};var Ea=class extends Re{constructor(t,e,i){super(new Uint16Array(t),e,i)}};var Aa=class extends Re{constructor(t,e,i){super(new Uint32Array(t),e,i)}};var Ii=class extends Re{constructor(t,e,i){super(new Float32Array(t),e,i)}},up=new Yn,ma=new U,ph=new U,pn=class{constructor(t=new U,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let i=this.center;e!==void 0?i.copy(e):up.setFromPoints(t).getCenter(i);let s=0;for(let r=0,a=t.length;r<a;r++)s=Math.max(s,i.distanceToSquared(t[r]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return this.radius>=0&&t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){if(this.isEmpty()||t.isEmpty())return!1;let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let i=this.center.distanceToSquared(t);return e.copy(t),i>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;ma.subVectors(t,this.center);let e=ma.lengthSq();if(e>this.radius*this.radius){let i=Math.sqrt(e),s=(i-this.radius)*.5;this.center.addScaledVector(ma,s/i),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(ph.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(ma.copy(t.center).add(ph)),this.expandByPoint(ma.copy(t.center).sub(ph))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}},pp=0,dn=new Yt,mh=new Kn,wr=new U,Ki=new Yn,ga=new Yn,Gn=new U,So=new U,wo=new U,zi=class n extends jn{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:pp++}),this.uuid=ja(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(Y0(t)?Aa:Ea)(t,1):this.index=t,this}setIndirect(t,e=0){return this.indirect=t,this.indirectOffset=e,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,i=0){this.groups.push({start:t,count:e,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let i=this.attributes.normal;if(i!==void 0){let r=new Wt().getNormalMatrix(t);i.applyNormalMatrix(r),i.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(t){return dn.makeRotationFromQuaternion(t),this.applyMatrix4(dn),this}rotateX(t){return dn.makeRotationX(t),this.applyMatrix4(dn),this}rotateY(t){return dn.makeRotationY(t),this.applyMatrix4(dn),this}rotateZ(t){return dn.makeRotationZ(t),this.applyMatrix4(dn),this}translate(t,e,i){return dn.makeTranslation(t,e,i),this.applyMatrix4(dn),this}scale(t,e,i){return dn.makeScale(t,e,i),this.applyMatrix4(dn),this}lookAt(t){return mh.lookAt(t),mh.updateMatrix(),this.applyMatrix4(mh.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(wr).negate(),this.translate(wr.x,wr.y,wr.z),this}setFromPoints(t){let e=this.getAttribute("position");if(e===void 0){let i=[];for(let s=0,r=t.length;s<r;s++){let a=t[s];i.push(a.x,a.y,a.z||0)}this.setAttribute("position",new Ii(i,3))}else{let i=Math.min(t.length,e.count);for(let s=0;s<i;s++){let r=t[s];e.setXYZ(s,r.x,r.y,r.z||0)}t.length>e.count&&Vt("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Yn);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){Gt("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new U(-1/0,-1/0,-1/0),new U(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let i=0,s=e.length;i<s;i++){let r=e[i];Ki.setFromBufferAttribute(r),this.morphTargetsRelative?(So.addVectors(this.boundingBox.min,Ki.min),wo.addVectors(this.boundingBox.max,Ki.max),this.boundingBox.expandByPoint(So),this.boundingBox.expandByPoint(wo)):(this.boundingBox.expandByPoint(Ki.min),this.boundingBox.expandByPoint(Ki.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&Gt('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new pn);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){Gt("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new U,1/0);return}if(t){let i=this.boundingSphere.center;if(Ki.setFromBufferAttribute(t),e)for(let r=0,a=e.length;r<a;r++){let o=e[r];ga.setFromBufferAttribute(o),this.morphTargetsRelative?(So.addVectors(Ki.min,ga.min),wo.addVectors(Ki.max,ga.max),Ki.expandByPoint(So),Ki.expandByPoint(wo)):(Ki.expandByPoint(ga.min),Ki.expandByPoint(ga.max))}Ki.getCenter(i);let s=0;for(let r=0,a=t.count;r<a;r++)Gn.fromBufferAttribute(t,r),s=Math.max(s,i.distanceToSquared(Gn));if(e)for(let r=0,a=e.length;r<a;r++){let o=e[r],l=this.morphTargetsRelative;for(let c=0,h=o.count;c<h;c++)Gn.fromBufferAttribute(o,c),l&&(wr.fromBufferAttribute(t,c),Gn.add(wr)),s=Math.max(s,i.distanceToSquared(Gn))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&Gt('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){Gt("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let i=e.position,s=e.normal,r=e.uv,a=this.getAttribute("tangent");(a===void 0||a.count!==i.count)&&(a=new Re(new Float32Array(4*i.count),4),this.setAttribute("tangent",a));let o=[],l=[],c=new Uint8Array(i.count);for(let D=0;D<i.count;D++)o[D]=new U,l[D]=new U;let h=new U,f=new U,d=new U,u=new ne,p=new ne,v=new ne,g=new U,m=new U;function x(D,C,F){c[D]=c[C]=c[F]=1,h.fromBufferAttribute(i,D),f.fromBufferAttribute(i,C),d.fromBufferAttribute(i,F),u.fromBufferAttribute(r,D),p.fromBufferAttribute(r,C),v.fromBufferAttribute(r,F),f.sub(h),d.sub(h),p.sub(u),v.sub(u);let O=1/(p.x*v.y-v.x*p.y);isFinite(O)&&(g.copy(f).multiplyScalar(v.y).addScaledVector(d,-p.y).multiplyScalar(O),m.copy(d).multiplyScalar(p.x).addScaledVector(f,-v.x).multiplyScalar(O),o[D].add(g),o[C].add(g),o[F].add(g),l[D].add(m),l[C].add(m),l[F].add(m))}let A=this.groups;A.length===0&&(A=[{start:0,count:t.count}]);for(let D=0,C=A.length;D<C;++D){let F=A[D],O=F.start,k=F.count;for(let G=O,V=Math.min(t.count,O+k);G<V;G+=3)x(t.getX(G+0),t.getX(G+1),t.getX(G+2))}let M=new U,E=new U,T=new U,b=new U;function w(D){T.fromBufferAttribute(s,D),b.copy(T);let C=o[D];M.copy(C),M.sub(T.multiplyScalar(T.dot(C))).normalize(),M.lengthSq()===0&&(Math.abs(b.x)<.9?M.set(1,0,0):M.set(0,1,0),M.crossVectors(b,M).normalize()),E.crossVectors(b,C);let O=E.dot(l[D])<0?-1:1;a.setXYZW(D,M.x,M.y,M.z,O)}for(let D=0,C=i.count;D<C;++D)c[D]&&w(D);this._transformed=!0}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let i=this.getAttribute("normal");if(i===void 0||i.count!==e.count)i=new Re(new Float32Array(e.count*3),3),this.setAttribute("normal",i);else for(let d=0,u=i.count;d<u;d++)i.setXYZ(d,0,0,0);let s=new U,r=new U,a=new U,o=new U,l=new U,c=new U,h=new U,f=new U;if(t)for(let d=0,u=t.count;d<u;d+=3){let p=t.getX(d+0),v=t.getX(d+1),g=t.getX(d+2);s.fromBufferAttribute(e,p),r.fromBufferAttribute(e,v),a.fromBufferAttribute(e,g),h.subVectors(a,r),f.subVectors(s,r),h.cross(f),o.fromBufferAttribute(i,p),l.fromBufferAttribute(i,v),c.fromBufferAttribute(i,g),o.add(h),l.add(h),c.add(h),i.setXYZ(p,o.x,o.y,o.z),i.setXYZ(v,l.x,l.y,l.z),i.setXYZ(g,c.x,c.y,c.z)}else for(let d=0,u=e.count;d<u;d+=3)s.fromBufferAttribute(e,d+0),r.fromBufferAttribute(e,d+1),a.fromBufferAttribute(e,d+2),h.subVectors(a,r),f.subVectors(s,r),h.cross(f),i.setXYZ(d+0,h.x,h.y,h.z),i.setXYZ(d+1,h.x,h.y,h.z),i.setXYZ(d+2,h.x,h.y,h.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,i=t.count;e<i;e++)Gn.fromBufferAttribute(t,e),Gn.normalize(),t.setXYZ(e,Gn.x,Gn.y,Gn.z)}toNonIndexed(){function t(o,l){let c=o.array,h=o.itemSize,f=o.normalized,d=new c.constructor(l.length*h),u=0,p=0;for(let v=0,g=l.length;v<g;v++){o.isInterleavedBufferAttribute?u=l[v]*o.data.stride+o.offset:u=l[v]*h;for(let m=0;m<h;m++)d[p++]=c[u++]}return new Re(d,h,f)}if(this.index===null)return Vt("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new n,i=this.index.array,s=this.attributes;for(let o in s){let l=s[o],c=t(l,i);e.setAttribute(o,c)}let r=this.morphAttributes;for(let o in r){let l=[],c=r[o];for(let h=0,f=c.length;h<f;h++){let d=c[h],u=t(d,i);l.push(u)}e.morphAttributes[o]=l}e.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let o=0,l=a.length;o<l;o++){let c=a[o];e.addGroup(c.start,c.count,c.materialIndex)}return e}toJSON(){let t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,t.name=this.name,Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(t[c]=l[c]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let i=this.attributes;for(let l in i){let c=i[l];t.data.attributes[l]=c.toJSON(t.data)}let s={},r=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],h=[];for(let f=0,d=c.length;f<d;f++){let u=c[f];h.push(u.toJSON(t.data))}h.length>0&&(s[l]=h,r=!0)}r&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(t.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(t.data.boundingSphere=o.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let i=t.index;i!==null&&this.setIndex(i.clone());let s=t.attributes;for(let c in s){let h=s[c];this.setAttribute(c,h.clone(e))}let r=t.morphAttributes;for(let c in r){let h=[],f=r[c];for(let d=0,u=f.length;d<u;d++)h.push(f[d].clone(e));this.morphAttributes[c]=h}this.morphTargetsRelative=t.morphTargetsRelative;let a=t.groups;for(let c=0,h=a.length;c<h;c++){let f=a[c];this.addGroup(f.start,f.count,f.materialIndex)}let o=t.boundingBox;o!==null&&(this.boundingBox=o.clone());let l=t.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this._transformed=t._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}};var gh=new U,mp=new U,gp=new Wt,In=class{constructor(t=new U(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,i,s){return this.normal.set(t,e,i),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,i){let s=gh.subVectors(i,e).cross(mp.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e,i=!0){let s=t.delta(gh),r=this.normal.dot(s);if(r===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let a=-(t.start.dot(this.normal)+this.constant)/r;return i===!0&&(a<0||a>1)?null:e.copy(t.start).addScaledVector(s,a)}intersectsLine(t){let e=this.distanceToPoint(t.start),i=this.distanceToPoint(t.end);return e<0&&i>0||i<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let i=e||gp.getNormalMatrix(t),s=this.coplanarPoint(gh).applyMatrix4(t),r=this.normal.applyMatrix3(i).normalize();return this.constant=-s.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(t){return this.normal.fromArray(t.normal),this.constant=t.constant,this}},bp=0,Qs=class extends jn{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:bp++}),this.uuid=ja(),this.name="",this.type="Material",this.blending=Or,this.side=Zi,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Ch,this.blendDst=zr,this.blendEquation=sr,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new qt(0,0,0),this.blendAlpha=0,this.depthFunc=Pr,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=eu,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Wo,this.stencilZFail=Wo,this.stencilZPass=Wo,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let i=t[e];if(i===void 0){Vt(`Material: parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){Vt(`Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(i):s&&s.isVector2&&i&&i.isVector2||s&&s.isEuler&&i&&i.isEuler||s&&s.isVector3&&i&&i.isVector3?s.copy(i):this[e]=i}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let i={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,i.blending=this.blending,i.side=this.side,i.shadowSide=this.shadowSide,i.vertexColors=this.vertexColors,i.opacity=this.opacity,i.transparent=this.transparent,i.blendSrc=this.blendSrc,i.blendDst=this.blendDst,i.blendEquation=this.blendEquation,i.blendSrcAlpha=this.blendSrcAlpha,i.blendDstAlpha=this.blendDstAlpha,i.blendEquationAlpha=this.blendEquationAlpha,i.blendColor=this.blendColor.getHex(),i.blendAlpha=this.blendAlpha,i.depthFunc=this.depthFunc,i.depthTest=this.depthTest,i.depthWrite=this.depthWrite,i.colorWrite=this.colorWrite,i.clipIntersection=this.clipIntersection,i.clipShadows=this.clipShadows,i.stencilWriteMask=this.stencilWriteMask,i.stencilFunc=this.stencilFunc,i.stencilRef=this.stencilRef,i.stencilFuncMask=this.stencilFuncMask,i.stencilFail=this.stencilFail,i.stencilZFail=this.stencilZFail,i.stencilZPass=this.stencilZPass,i.stencilWrite=this.stencilWrite,i.polygonOffset=this.polygonOffset,i.polygonOffsetFactor=this.polygonOffsetFactor,i.polygonOffsetUnits=this.polygonOffsetUnits,i.dithering=this.dithering,i.alphaTest=this.alphaTest,i.alphaHash=this.alphaHash,i.alphaToCoverage=this.alphaToCoverage,i.premultipliedAlpha=this.premultipliedAlpha,i.forceSinglePass=this.forceSinglePass,i.allowOverride=this.allowOverride,i.visible=this.visible,i.toneMapped=this.toneMapped,i.name=this.name,this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(i.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(i.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(t).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(i.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(i.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(i.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(i.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(i.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(t).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(t).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(t).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(t).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(t).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(i.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(i.rotation=this.rotation),this.depthPacking!==void 0&&(i.depthPacking=this.depthPacking),this.linewidth!==void 0&&(i.linewidth=this.linewidth),this.linecap!==void 0&&(i.linecap=this.linecap),this.linejoin!==void 0&&(i.linejoin=this.linejoin),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.wireframe!==void 0&&(i.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(i.flatShading=this.flatShading),this.fog!==void 0&&(i.fog=this.fog),Object.keys(this.userData).length>0&&(i.userData=this.userData);function s(r){let a=[];for(let o in r){let l=r[o];delete l.metadata,a.push(l)}return a}if(e){let r=s(t.textures),a=s(t.images);r.length>0&&(i.textures=r),a.length>0&&(i.images=a)}return i}fromJSON(t,e){if(t.uuid!==void 0&&(this.uuid=t.uuid),t.name!==void 0&&(this.name=t.name),t.color!==void 0&&this.color!==void 0&&this.color.setHex(t.color),t.roughness!==void 0&&(this.roughness=t.roughness),t.metalness!==void 0&&(this.metalness=t.metalness),t.sheen!==void 0&&(this.sheen=t.sheen),t.sheenColor!==void 0&&(this.sheenColor=new qt().setHex(t.sheenColor)),t.sheenRoughness!==void 0&&(this.sheenRoughness=t.sheenRoughness),t.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(t.emissive),t.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(t.specular),t.specularIntensity!==void 0&&(this.specularIntensity=t.specularIntensity),t.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(t.specularColor),t.shininess!==void 0&&(this.shininess=t.shininess),t.clearcoat!==void 0&&(this.clearcoat=t.clearcoat),t.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=t.clearcoatRoughness),t.diffuseRoughness!==void 0&&(this.diffuseRoughness=t.diffuseRoughness),t.dispersion!==void 0&&(this.dispersion=t.dispersion),t.retroreflectivity!==void 0&&(this.retroreflectivity=t.retroreflectivity),t.iridescence!==void 0&&(this.iridescence=t.iridescence),t.iridescenceIOR!==void 0&&(this.iridescenceIOR=t.iridescenceIOR),t.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessMinimum),t.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=t.iridescenceThicknessMaximum),t.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=t.iridescenceThicknessRange[1]),t.transmission!==void 0&&(this.transmission=t.transmission),t.thickness!==void 0&&(this.thickness=t.thickness),t.attenuationDistance!==void 0&&(this.attenuationDistance=t.attenuationDistance===null?1/0:t.attenuationDistance),t.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(t.attenuationColor),t.anisotropy!==void 0&&(this.anisotropy=t.anisotropy),t.anisotropyRotation!==void 0&&(this.anisotropyRotation=t.anisotropyRotation),t.fog!==void 0&&(this.fog=t.fog),t.flatShading!==void 0&&(this.flatShading=t.flatShading),t.blending!==void 0&&(this.blending=t.blending),t.combine!==void 0&&(this.combine=t.combine),t.side!==void 0&&(this.side=t.side),t.shadowSide!==void 0&&(this.shadowSide=t.shadowSide),t.opacity!==void 0&&(this.opacity=t.opacity),t.transparent!==void 0&&(this.transparent=t.transparent),t.alphaTest!==void 0&&(this.alphaTest=t.alphaTest),t.alphaHash!==void 0&&(this.alphaHash=t.alphaHash),t.depthFunc!==void 0&&(this.depthFunc=t.depthFunc),t.depthTest!==void 0&&(this.depthTest=t.depthTest),t.depthWrite!==void 0&&(this.depthWrite=t.depthWrite),t.colorWrite!==void 0&&(this.colorWrite=t.colorWrite),t.clippingPlanes!==void 0&&(this.clippingPlanes=t.clippingPlanes.map(i=>new In().fromJSON(i))),t.clipIntersection!==void 0&&(this.clipIntersection=t.clipIntersection),t.clipShadows!==void 0&&(this.clipShadows=t.clipShadows),t.depthPacking!==void 0&&(this.depthPacking=t.depthPacking),t.blendSrc!==void 0&&(this.blendSrc=t.blendSrc),t.blendDst!==void 0&&(this.blendDst=t.blendDst),t.blendEquation!==void 0&&(this.blendEquation=t.blendEquation),t.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=t.blendSrcAlpha),t.blendDstAlpha!==void 0&&(this.blendDstAlpha=t.blendDstAlpha),t.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=t.blendEquationAlpha),t.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(t.blendColor),t.blendAlpha!==void 0&&(this.blendAlpha=t.blendAlpha),t.stencilWriteMask!==void 0&&(this.stencilWriteMask=t.stencilWriteMask),t.stencilFunc!==void 0&&(this.stencilFunc=t.stencilFunc),t.stencilRef!==void 0&&(this.stencilRef=t.stencilRef),t.stencilFuncMask!==void 0&&(this.stencilFuncMask=t.stencilFuncMask),t.stencilFail!==void 0&&(this.stencilFail=t.stencilFail),t.stencilZFail!==void 0&&(this.stencilZFail=t.stencilZFail),t.stencilZPass!==void 0&&(this.stencilZPass=t.stencilZPass),t.stencilWrite!==void 0&&(this.stencilWrite=t.stencilWrite),t.wireframe!==void 0&&(this.wireframe=t.wireframe),t.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=t.wireframeLinewidth),t.wireframeLinecap!==void 0&&(this.wireframeLinecap=t.wireframeLinecap),t.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=t.wireframeLinejoin),t.rotation!==void 0&&(this.rotation=t.rotation),t.linewidth!==void 0&&(this.linewidth=t.linewidth),t.linecap!==void 0&&(this.linecap=t.linecap),t.linejoin!==void 0&&(this.linejoin=t.linejoin),t.dashSize!==void 0&&(this.dashSize=t.dashSize),t.gapSize!==void 0&&(this.gapSize=t.gapSize),t.scale!==void 0&&(this.scale=t.scale),t.polygonOffset!==void 0&&(this.polygonOffset=t.polygonOffset),t.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=t.polygonOffsetFactor),t.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=t.polygonOffsetUnits),t.dithering!==void 0&&(this.dithering=t.dithering),t.alphaToCoverage!==void 0&&(this.alphaToCoverage=t.alphaToCoverage),t.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=t.premultipliedAlpha),t.forceSinglePass!==void 0&&(this.forceSinglePass=t.forceSinglePass),t.allowOverride!==void 0&&(this.allowOverride=t.allowOverride),t.visible!==void 0&&(this.visible=t.visible),t.toneMapped!==void 0&&(this.toneMapped=t.toneMapped),t.userData!==void 0&&(this.userData=t.userData),t.vertexColors!==void 0&&(typeof t.vertexColors=="number"?this.vertexColors=t.vertexColors>0:this.vertexColors=t.vertexColors),t.size!==void 0&&(this.size=t.size),t.sizeAttenuation!==void 0&&(this.sizeAttenuation=t.sizeAttenuation),t.map!==void 0&&(this.map=e[t.map]||null),t.matcap!==void 0&&(this.matcap=e[t.matcap]||null),t.alphaMap!==void 0&&(this.alphaMap=e[t.alphaMap]||null),t.bumpMap!==void 0&&(this.bumpMap=e[t.bumpMap]||null),t.bumpScale!==void 0&&(this.bumpScale=t.bumpScale),t.normalMap!==void 0&&(this.normalMap=e[t.normalMap]||null),t.normalMapType!==void 0&&(this.normalMapType=t.normalMapType),t.normalScale!==void 0){let i=t.normalScale;Array.isArray(i)===!1&&(i=[i,i]),this.normalScale=new ne().fromArray(i)}return t.displacementMap!==void 0&&(this.displacementMap=e[t.displacementMap]||null),t.displacementScale!==void 0&&(this.displacementScale=t.displacementScale),t.displacementBias!==void 0&&(this.displacementBias=t.displacementBias),t.roughnessMap!==void 0&&(this.roughnessMap=e[t.roughnessMap]||null),t.metalnessMap!==void 0&&(this.metalnessMap=e[t.metalnessMap]||null),t.emissiveMap!==void 0&&(this.emissiveMap=e[t.emissiveMap]||null),t.emissiveIntensity!==void 0&&(this.emissiveIntensity=t.emissiveIntensity),t.specularMap!==void 0&&(this.specularMap=e[t.specularMap]||null),t.specularIntensityMap!==void 0&&(this.specularIntensityMap=e[t.specularIntensityMap]||null),t.specularColorMap!==void 0&&(this.specularColorMap=e[t.specularColorMap]||null),t.envMap!==void 0&&(this.envMap=e[t.envMap]||null),t.envMapRotation!==void 0&&this.envMapRotation.fromArray(t.envMapRotation),t.envMapIntensity!==void 0&&(this.envMapIntensity=t.envMapIntensity),t.reflectivity!==void 0&&(this.reflectivity=t.reflectivity),t.refractionRatio!==void 0&&(this.refractionRatio=t.refractionRatio),t.lightMap!==void 0&&(this.lightMap=e[t.lightMap]||null),t.lightMapIntensity!==void 0&&(this.lightMapIntensity=t.lightMapIntensity),t.aoMap!==void 0&&(this.aoMap=e[t.aoMap]||null),t.aoMapIntensity!==void 0&&(this.aoMapIntensity=t.aoMapIntensity),t.gradientMap!==void 0&&(this.gradientMap=e[t.gradientMap]||null),t.clearcoatMap!==void 0&&(this.clearcoatMap=e[t.clearcoatMap]||null),t.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=e[t.clearcoatRoughnessMap]||null),t.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=e[t.clearcoatNormalMap]||null),t.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new ne().fromArray(t.clearcoatNormalScale)),t.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=e[t.diffuseRoughnessMap]||null),t.iridescenceMap!==void 0&&(this.iridescenceMap=e[t.iridescenceMap]||null),t.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=e[t.iridescenceThicknessMap]||null),t.transmissionMap!==void 0&&(this.transmissionMap=e[t.transmissionMap]||null),t.thicknessMap!==void 0&&(this.thicknessMap=e[t.thicknessMap]||null),t.anisotropyMap!==void 0&&(this.anisotropyMap=e[t.anisotropyMap]||null),t.sheenColorMap!==void 0&&(this.sheenColorMap=e[t.sheenColorMap]||null),t.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=e[t.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,i=null;if(e!==null){let s=e.length;i=new Array(s);for(let r=0;r!==s;++r)i[r]=e[r].clone()}return this.clippingPlanes=i,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.allowOverride=t.allowOverride,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}};var fs=new U,bh=new U,To=new U,Eo=new U,sl=class{constructor(t=new U,e=new U(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,fs)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let i=e.dot(this.direction);return i<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=fs.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(fs.copy(this.origin).addScaledVector(this.direction,e),fs.distanceToSquared(t))}distanceSqToSegment(t,e,i,s){bh.copy(t).add(e).multiplyScalar(.5),To.copy(e).sub(t).normalize(),Eo.copy(this.origin).sub(bh);let r=t.distanceTo(e)*.5,a=-this.direction.dot(To),o=Eo.dot(this.direction),l=-Eo.dot(To),c=Eo.lengthSq(),h=Math.abs(1-a*a),f,d,u,p;if(h>0)if(f=a*l-o,d=a*o-l,p=r*h,f>=0)if(d>=-p)if(d<=p){let v=1/h;f*=v,d*=v,u=f*(f+a*d+2*o)+d*(a*f+d+2*l)+c}else d=r,f=Math.max(0,-(a*d+o)),u=-f*f+d*(d+2*l)+c;else d=-r,f=Math.max(0,-(a*d+o)),u=-f*f+d*(d+2*l)+c;else d<=-p?(f=Math.max(0,-(-a*r+o)),d=f>0?-r:Math.min(Math.max(-r,-l),r),u=-f*f+d*(d+2*l)+c):d<=p?(f=0,d=Math.min(Math.max(-r,-l),r),u=d*(d+2*l)+c):(f=Math.max(0,-(a*r+o)),d=f>0?r:Math.min(Math.max(-r,-l),r),u=-f*f+d*(d+2*l)+c);else d=a>0?-r:r,f=Math.max(0,-(a*d+o)),u=-f*f+d*(d+2*l)+c;return i&&i.copy(this.origin).addScaledVector(this.direction,f),s&&s.copy(bh).addScaledVector(To,d),u}intersectSphere(t,e){if(t.radius<0)return null;fs.subVectors(t.center,this.origin);let i=fs.dot(this.direction),s=fs.dot(fs)-i*i,r=t.radius*t.radius;if(s>r)return null;let a=Math.sqrt(r-s),o=i-a,l=i+a;return l<0?null:o<0?this.at(l,e):this.at(o,e)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let i=-(this.origin.dot(t.normal)+t.constant)/e;return i>=0?i:null}intersectPlane(t,e){let i=this.distanceToPlane(t);return i===null?null:this.at(i,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let i,s,r,a,o,l,c=1/this.direction.x,h=1/this.direction.y,f=1/this.direction.z,d=this.origin;return c>=0?(i=(t.min.x-d.x)*c,s=(t.max.x-d.x)*c):(i=(t.max.x-d.x)*c,s=(t.min.x-d.x)*c),h>=0?(r=(t.min.y-d.y)*h,a=(t.max.y-d.y)*h):(r=(t.max.y-d.y)*h,a=(t.min.y-d.y)*h),i>a||r>s||((r>i||isNaN(i))&&(i=r),(a<s||isNaN(s))&&(s=a),f>=0?(o=(t.min.z-d.z)*f,l=(t.max.z-d.z)*f):(o=(t.max.z-d.z)*f,l=(t.min.z-d.z)*f),i>l||o>s)||((o>i||i!==i)&&(i=o),(l<s||s!==s)&&(s=l),s<0)?null:this.at(i>=0?i:s,e)}intersectsBox(t){return this.intersectBox(t,fs)!==null}intersectTriangle(t,e,i,s,r){let a=this.origin,o=this.direction,l=o.x,c=o.y,h=o.z,f=t.x-a.x,d=t.y-a.y,u=t.z-a.z,p=e.x-a.x,v=e.y-a.y,g=e.z-a.z,m=i.x-a.x,x=i.y-a.y,A=i.z-a.z,M=Math.abs(l),E=Math.abs(c),T=Math.abs(h),b,w,D,C,F,O,k,G,V,Q,q,et;if(M>=E&&M>=T?(D=l,O=f,V=p,et=m,l>=0?(b=c,w=h,C=d,F=u,k=v,G=g,Q=x,q=A):(b=h,w=c,C=u,F=d,k=g,G=v,Q=A,q=x)):E>=T?(D=c,O=d,V=v,et=x,c>=0?(b=h,w=l,C=u,F=f,k=g,G=p,Q=A,q=m):(b=l,w=h,C=f,F=u,k=p,G=g,Q=m,q=A)):(D=h,O=u,V=g,et=A,h>=0?(b=l,w=c,C=f,F=d,k=p,G=v,Q=m,q=x):(b=c,w=l,C=d,F=f,k=v,G=p,Q=x,q=m)),D===0)return null;let j=b/D,it=w/D,yt=1/D,St=C-j*O,oe=F-it*O,$=k-j*V,vt=G-it*V,Tt=Q-j*et,Ut=q-it*et,xt=Tt*vt-Ut*$,Kt=St*Ut-oe*Tt,Ye=$*oe-vt*St;if(s){if(xt<0||Kt<0||Ye<0)return null}else if((xt<0||Kt<0||Ye<0)&&(xt>0||Kt>0||Ye>0))return null;let Ot=xt+Kt+Ye;if(Ot===0)return null;let Me=yt*(xt*O+Kt*V+Ye*et);return(Ot>0?Me<0:Me>0)?null:this.at(Me/Ot,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},rl=class extends Qs{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new qt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new pi,this.combine=Ph,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}},bd=new Yt,Js=new sl,Ao=new pn,vd=new U,Ro=new U,Co=new U,Po=new U,xd=new U,_d=new U,yd=new U,Io=new ne,Lo=new ne,Do=new ne,vh=new de,ko=new de,Md=new U,No=new U,qe=class extends Kn{constructor(t=new zi,e=new rl){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this.count=t.count,this}updateMorphTargets(){let e=this.geometry.morphAttributes,i=Object.keys(e);if(i.length>0){let s=e[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}getVertexPosition(t,e){return this.getVertexAttribute("position",t,e)}getVertexAttribute(t,e,i){let s=this.geometry,r=s.attributes[t],a=s.morphAttributes[t],o=s.morphTargetsRelative;i.fromBufferAttribute(r,e);let l=this.morphTargetInfluences;if(a&&l){ko.setScalar(0);for(let c=0,h=a.length;c<h;c++){let f=l[c];f!==0&&(vh.fromBufferAttribute(a[c],e),o?ko.addScaledVector(vh,f):ko.addScaledVector(vh.sub(i),f))}i.add(ko)}return i}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let i=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),Ao.copy(i.boundingSphere),Ao.applyMatrix4(r),Js.copy(t.ray).recast(t.near),!(Ao.containsPoint(Js.origin)===!1&&(Js.intersectSphere(Ao,vd)===null||Js.origin.distanceToSquared(vd)>(t.far-t.near)**2))&&(bd.copy(r).invert(),Js.copy(t.ray).applyMatrix4(bd),!(i.boundingBox!==null&&Js.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(t,e,Js)))}_computeIntersections(t,e,i){let s,r=this.geometry,a=this.material,o=r.index,l=r.attributes.position,c=r.attributes.uv,h=r.attributes.uv1,f=r.attributes.normal,d=r.groups,u=r.drawRange;if(o!==null)if(Array.isArray(a))for(let p=0,v=d.length;p<v;p++){let g=d[p],m=a[g.materialIndex],x=Math.max(g.start,u.start),A=Math.min(o.count,Math.min(g.start+g.count,u.start+u.count));for(let M=x,E=A;M<E;M+=3){let T=o.getX(M),b=o.getX(M+1),w=o.getX(M+2);s=Fo(this,m,t,i,c,h,f,T,b,w),s&&(s.faceIndex=Math.floor(M/3),s.face.materialIndex=g.materialIndex,e.push(s))}}else{let p=Math.max(0,u.start),v=Math.min(o.count,u.start+u.count);for(let g=p,m=v;g<m;g+=3){let x=o.getX(g),A=o.getX(g+1),M=o.getX(g+2);s=Fo(this,a,t,i,c,h,f,x,A,M),s&&(s.faceIndex=Math.floor(g/3),e.push(s))}}else if(l!==void 0)if(Array.isArray(a))for(let p=0,v=d.length;p<v;p++){let g=d[p],m=a[g.materialIndex],x=Math.max(g.start,u.start),A=Math.min(l.count,Math.min(g.start+g.count,u.start+u.count));for(let M=x,E=A;M<E;M+=3){let T=M,b=M+1,w=M+2;s=Fo(this,m,t,i,c,h,f,T,b,w),s&&(s.faceIndex=Math.floor(M/3),s.face.materialIndex=g.materialIndex,e.push(s))}}else{let p=Math.max(0,u.start),v=Math.min(l.count,u.start+u.count);for(let g=p,m=v;g<m;g+=3){let x=g,A=g+1,M=g+2;s=Fo(this,a,t,i,c,h,f,x,A,M),s&&(s.faceIndex=Math.floor(g/3),e.push(s))}}}};function vp(n,t,e,i,s,r,a,o){let l;if(t.side===li?l=i.intersectTriangle(a,r,s,!0,o):l=i.intersectTriangle(s,r,a,t.side===Zi,o),l===null)return null;No.copy(o),No.applyMatrix4(n.matrixWorld);let c=e.ray.origin.distanceTo(No);return c<e.near||c>e.far?null:{distance:c,point:No.clone(),object:n}}function Fo(n,t,e,i,s,r,a,o,l,c){n.getVertexAttribute("position",o,Ro),n.getVertexAttribute("position",l,Co),n.getVertexAttribute("position",c,Po);let h=vp(n,t,e,i,Ro,Co,Po,Md);if(h){let f=new U;Ta.getBarycoord(Md,Ro,Co,Po,f),s&&(n.getVertexAttribute("uv",o,Io),n.getVertexAttribute("uv",l,Lo),n.getVertexAttribute("uv",c,Do),h.uv=new ne().addScaledVector(Io,f.x).addScaledVector(Lo,f.y).addScaledVector(Do,f.z)),r&&(n.getVertexAttribute("uv1",o,Io),n.getVertexAttribute("uv1",l,Lo),n.getVertexAttribute("uv1",c,Do),h.uv1=new ne().addScaledVector(Io,f.x).addScaledVector(Lo,f.y).addScaledVector(Do,f.z)),a&&(n.getVertexAttribute("normal",o,xd),n.getVertexAttribute("normal",l,_d),n.getVertexAttribute("normal",c,yd),h.normal=new U().addScaledVector(xd,f.x).addScaledVector(_d,f.y).addScaledVector(yd,f.z),h.normal.dot(i.direction)>0&&h.normal.multiplyScalar(-1));let d={a:o,b:l,c,normal:new U,materialIndex:0};Ta.getNormal(Ro,Co,Po,d.normal),h.face=d,h.barycoord=f}return h}var Ra=class extends Li{constructor(t=null,e=1,i=1,s,r,a,o,l,c=He,h=He,f,d){super(null,a,o,l,c,h,s,r,f,d),this.isDataTexture=!0,this.image={data:t,width:e,height:i},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Jn=class extends Re{constructor(t,e,i,s=1){super(t,e,i),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){let t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}},Tr=new Yt,Sd=new Yt,Uo=[],wd=new Yn,xp=new Yt,ba=new qe,va=new pn,tr=class extends qe{constructor(t,e,i){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new Jn(new Float32Array(i*16),16),this.instanceColor=null,this.morphTexture=null,this.previousMorphTexture=null,this.count=i,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<i;s++)this.setMatrixAt(s,xp)}computeBoundingBox(){let t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new Yn),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let i=0;i<e;i++)this.getMatrixAt(i,Tr),wd.copy(t.boundingBox).applyMatrix4(Tr),this.boundingBox.union(wd)}computeBoundingSphere(){let t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new pn),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let i=0;i<e;i++)this.getMatrixAt(i,Tr),va.copy(t.boundingSphere).applyMatrix4(Tr),this.boundingSphere.union(va)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),this.morphTexture=t.morphTexture!==null?t.morphTexture.clone():null,this.instanceColor=t.instanceColor!==null?t.instanceColor.clone():null,this.count=t.count,this.boundingBox=t.boundingBox!==null?t.boundingBox.clone():null,this.boundingSphere=t.boundingSphere!==null?t.boundingSphere.clone():null,this}getColorAt(t,e){return this.instanceColor===null?e.setRGB(1,1,1):e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){return e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){let i=e.morphTargetInfluences,s=this.morphTexture.source.data.data,r=i.length+1,a=t*r+1;for(let o=0;o<i.length;o++)i[o]=s[a+o]}raycast(t,e){let i=this.matrixWorld,s=this.count;if(ba.geometry=this.geometry,ba.material=this.material,ba.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),va.copy(this.boundingSphere),va.applyMatrix4(i),t.ray.intersectsSphere(va)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,Tr),Sd.multiplyMatrices(i,Tr),ba.matrixWorld=Sd,ba.raycast(t,Uo);for(let a=0,o=Uo.length;a<o;a++){let l=Uo[a];l.instanceId=r,l.object=this,e.push(l)}Uo.length=0}}setColorAt(t,e){return this.instanceColor===null&&(this.instanceColor=new Jn(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3),this}setMatrixAt(t,e){return e.toArray(this.instanceMatrix.array,t*16),this}setMorphAt(t,e){let i=e.morphTargetInfluences,s=i.length+1;this.morphTexture===null&&(this.morphTexture=new Ra(new Float32Array(s*this.count),s,this.count,Al,tn));let r=this.morphTexture.source.data.data,a=0;for(let c=0;c<i.length;c++)a+=i[c];let o=this.geometry.morphTargetsRelative?1:1-a,l=s*t;return r[l]=o,r.set(i,l+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this.previousMorphTexture!==null&&(this.previousMorphTexture.dispose(),this.previousMorphTexture=null)}},Zs=new pn,_p=new ne(.5,.5),Oo=new U,er=class{constructor(t=new In,e=new In,i=new In,s=new In,r=new In,a=new In){this.planes=[t,e,i,s,r,a]}set(t,e,i,s,r,a){let o=this.planes;return o[0].copy(t),o[1].copy(e),o[2].copy(i),o[3].copy(s),o[4].copy(r),o[5].copy(a),this}copy(t){let e=this.planes;for(let i=0;i<6;i++)e[i].copy(t.planes[i]);return this}setFromProjectionMatrix(t,e=un,i=!1){let s=this.planes,r=t.elements,a=r[0],o=r[1],l=r[2],c=r[3],h=r[4],f=r[5],d=r[6],u=r[7],p=r[8],v=r[9],g=r[10],m=r[11],x=r[12],A=r[13],M=r[14],E=r[15];if(s[0].setComponents(c-a,u-h,m-p,E-x).normalize(),s[1].setComponents(c+a,u+h,m+p,E+x).normalize(),s[2].setComponents(c+o,u+f,m+v,E+A).normalize(),s[3].setComponents(c-o,u-f,m-v,E-A).normalize(),i)s[4].setComponents(l,d,g,M).normalize(),s[5].setComponents(c-l,u-d,m-g,E-M).normalize();else if(s[4].setComponents(c-l,u-d,m-g,E-M).normalize(),e===un)s[5].setComponents(c+l,u+d,m+g,E+M).normalize();else if(e===ya)s[5].setComponents(l,d,g,M).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),Zs.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),Zs.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(Zs)}intersectsSprite(t){Zs.center.set(0,0,0);let e=_p.distanceTo(t.center);return Zs.radius=.7071067811865476+e,Zs.applyMatrix4(t.matrixWorld),this.intersectsSphere(Zs)}intersectsSphere(t){let e=this.planes,i=t.center,s=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(i)<s)return!1;return!0}intersectsBox(t){let e=this.planes;for(let i=0;i<6;i++){let s=e[i];if(Oo.x=s.normal.x>0?t.max.x:t.min.x,Oo.y=s.normal.y>0?t.max.y:t.min.y,Oo.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(Oo)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let i=0;i<6;i++)if(e[i].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},Td=new Yt,al=class n{constructor(){this.coordinateSystem=un,this._frustums=[],this._count=0}setFromArrayCamera(t){let e=t.cameras,i=this._frustums;for(let s=0;s<e.length;s++){let r=e[s];Td.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),i[s]===void 0&&(i[s]=new er),i[s].setFromProjectionMatrix(Td,r.coordinateSystem,r.reversedDepth)}return this._count=e.length,this}getFrustum(t){return this._frustums[t]}intersectsObject(t){let e=this._frustums;for(let i=0;i<this._count;i++)if(e[i].intersectsObject(t))return!0;return!1}intersectsSprite(t){let e=this._frustums;for(let i=0;i<this._count;i++)if(e[i].intersectsSprite(t))return!0;return!1}intersectsSphere(t){let e=this._frustums;for(let i=0;i<this._count;i++)if(e[i].intersectsSphere(t))return!0;return!1}intersectsBox(t){let e=this._frustums;for(let i=0;i<this._count;i++)if(e[i].intersectsBox(t))return!0;return!1}containsPoint(t){let e=this._frustums;for(let i=0;i<this._count;i++)if(e[i].containsPoint(t))return!0;return!1}copy(t){this.coordinateSystem=t.coordinateSystem;let e=this._frustums,i=t._frustums;for(let s=0;s<t._count;s++)e[s]===void 0&&(e[s]=new er),e[s].copy(i[s]);return this._count=t._count,this}clone(){return new n().copy(this)}};var Ca=class extends Li{constructor(t=[],e=ms,i,s,r,a,o,l,c,h){super(t,e,i,s,r,a,o,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}},Zn=class extends Li{constructor(t,e,i,s,r,a,o,l,c){super(t,e,i,s,r,a,o,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}};var Ln=class extends Li{constructor(t,e,i=Qi,s,r,a,o=He,l=He,c,h=Xn,f=1){if(h!==Xn&&h!==Qn)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let d={width:t,height:e,depth:f};super(d,s,r,a,o,l,h,i,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new Dr(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return e.compareFunction=this.compareFunction,e}},Pa=class extends Ln{constructor(t,e=Qi,i=ms,s,r,a=He,o=He,l,c=Xn){let h={width:t,height:t,depth:1},f=[h,h,h,h,h,h];super(t,t,e,i,s,r,a,o,l,c),this.image=f,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(t){this.image=t}},Ia=class extends Li{constructor(t=null){super(),this.sourceTexture=t,this.isExternalTexture=!0}copy(t){return super.copy(t),this.sourceTexture=t.sourceTexture,this}},ps=class n extends zi{constructor(t=1,e=1,i=1,s=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:i,widthSegments:s,heightSegments:r,depthSegments:a};let o=this;s=Math.floor(s),r=Math.floor(r),a=Math.floor(a);let l=[],c=[],h=[],f=[],d=0,u=0;p("z","y","x",-1,-1,i,e,t,a,r,0),p("z","y","x",1,-1,i,e,-t,a,r,1),p("x","z","y",1,1,t,i,e,s,a,2),p("x","z","y",1,-1,t,i,-e,s,a,3),p("x","y","z",1,-1,t,e,i,s,r,4),p("x","y","z",-1,-1,t,e,-i,s,r,5),this.setIndex(l),this.setAttribute("position",new Ii(c,3)),this.setAttribute("normal",new Ii(h,3)),this.setAttribute("uv",new Ii(f,2));function p(v,g,m,x,A,M,E,T,b,w,D){let C=M/b,F=E/w,O=M/2,k=E/2,G=T/2,V=b+1,Q=w+1,q=0,et=0,j=new U;for(let it=0;it<Q;it++){let yt=it*F-k;for(let St=0;St<V;St++){let oe=St*C-O;j[v]=oe*x,j[g]=yt*A,j[m]=G,c.push(j.x,j.y,j.z),j[v]=0,j[g]=0,j[m]=T>0?1:-1,h.push(j.x,j.y,j.z),f.push(St/b),f.push(1-it/w),q+=1}}for(let it=0;it<w;it++)for(let yt=0;yt<b;yt++){let St=d+yt+V*it,oe=d+yt+V*(it+1),$=d+(yt+1)+V*(it+1),vt=d+(yt+1)+V*it;l.push(St,oe,vt),l.push(oe,$,vt),et+=6}o.addGroup(u,et,D),u+=et,d+=q}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}};var La=class n extends zi{constructor(t=1,e=1,i=1,s=32,r=1,a=!1,o=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:i,radialSegments:s,heightSegments:r,openEnded:a,thetaStart:o,thetaLength:l};let c=this;s=Math.floor(s),r=Math.floor(r);let h=[],f=[],d=[],u=[],p=0,v=[],g=i/2,m=0;x(),a===!1&&(t>0&&A(!0),e>0&&A(!1)),this.setIndex(h),this.setAttribute("position",new Ii(f,3)),this.setAttribute("normal",new Ii(d,3)),this.setAttribute("uv",new Ii(u,2));function x(){let M=new U,E=new U,T=0,b=(e-t)/i;for(let w=0;w<=r;w++){let D=[],C=w/r,F=C*(e-t)+t;for(let O=0;O<=s;O++){let k=O/s,G=k*l+o,V=Math.sin(G),Q=Math.cos(G);E.x=F*V,E.y=-C*i+g,E.z=F*Q,f.push(E.x,E.y,E.z),M.set(V,b,Q).normalize(),d.push(M.x,M.y,M.z),u.push(k,1-C),D.push(p++)}v.push(D)}for(let w=0;w<s;w++)for(let D=0;D<r;D++){let C=v[D][w],F=v[D+1][w],O=v[D+1][w+1],k=v[D][w+1];(t>0||D!==0)&&(h.push(C,F,k),T+=3),(e>0||D!==r-1)&&(h.push(F,O,k),T+=3)}c.addGroup(m,T,0),m+=T}function A(M){let E=p,T=new ne,b=new U,w=0,D=M===!0?t:e,C=M===!0?1:-1;for(let O=1;O<=s;O++)f.push(0,g*C,0),d.push(0,C,0),u.push(.5,.5),p++;let F=p;for(let O=0;O<=s;O++){let G=O/s*l+o,V=Math.cos(G),Q=Math.sin(G);b.x=D*Q,b.y=g*C,b.z=D*V,f.push(b.x,b.y,b.z),d.push(0,C,0),T.x=V*.5+.5,T.y=Q*.5*C+.5,u.push(T.x,T.y),p++}for(let O=0;O<s;O++){let k=E+O,G=F+O;M===!0?h.push(G,G+1,k):h.push(G+1,G,k),w+=3}c.addGroup(m,w,M===!0?1:2),m+=w}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}};var ir=class n extends zi{constructor(t=1,e=1,i=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:i,heightSegments:s};let r=t/2,a=e/2,o=Math.floor(i),l=Math.floor(s),c=o+1,h=l+1,f=t/o,d=e/l,u=[],p=[],v=[],g=[];for(let m=0;m<h;m++){let x=m*d-a;for(let A=0;A<c;A++){let M=A*f-r;p.push(M,-x,0),v.push(0,0,1),g.push(A/o),g.push(1-m/l)}}for(let m=0;m<l;m++)for(let x=0;x<o;x++){let A=x+c*m,M=x+c*(m+1),E=x+1+c*(m+1),T=x+1+c*m;u.push(A,M,T),u.push(M,E,T)}this.setIndex(u),this.setAttribute("position",new Ii(p,3)),this.setAttribute("normal",new Ii(v,3)),this.setAttribute("uv",new Ii(g,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.width,t.height,t.widthSegments,t.heightSegments)}};function ar(n){let t={};for(let e in n){t[e]={};for(let i in n[e]){let s=n[e][i];if(Ed(s))s.isRenderTargetTexture?(Vt("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][i]=null):t[e][i]=s.clone();else if(Array.isArray(s))if(Ed(s[0])){let r=[];for(let a=0,o=s.length;a<o;a++)r[a]=s[a].clone();t[e][i]=r}else t[e][i]=s.slice();else t[e][i]=s}}return t}function wi(n){let t={};for(let e=0;e<n.length;e++){let i=ar(n[e]);for(let s in i)t[s]=i[s]}return t}function Ed(n){return n&&(n.isColor||n.isMatrix3||n.isMatrix4||n.isVector2||n.isVector3||n.isVector4||n.isTexture||n.isQuaternion)}function yp(n){let t=[];for(let e=0;e<n.length;e++)t.push(n[e].clone());return t}function Zh(n){let t=n.getRenderTarget();return t===null?n.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:he.workingColorSpace}var uu={clone:ar,merge:wi},Mp=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Sp=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,ti=class extends Qs{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Mp,this.fragmentShader=Sp,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=ar(t.uniforms),this.uniformsGroups=yp(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.linewidth=t.linewidth,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this.defaultAttributeValues=Object.assign({},t.defaultAttributeValues),this.index0AttributeName=t.index0AttributeName,this.uniformsNeedUpdate=t.uniformsNeedUpdate,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let s in this.uniforms){let a=this.uniforms[s].value;a&&a.isTexture?e.uniforms[s]={type:"t",value:a.toJSON(t).uuid}:a&&a.isColor?e.uniforms[s]={type:"c",value:a.getHex()}:a&&a.isVector2?e.uniforms[s]={type:"v2",value:a.toArray()}:a&&a.isVector3?e.uniforms[s]={type:"v3",value:a.toArray()}:a&&a.isVector4?e.uniforms[s]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?e.uniforms[s]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?e.uniforms[s]={type:"m4",value:a.toArray()}:e.uniforms[s]={value:a}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let i={};for(let s in this.extensions)this.extensions[s]===!0&&(i[s]=!0);return Object.keys(i).length>0&&(e.extensions=i),e}fromJSON(t,e){if(super.fromJSON(t,e),t.uniforms!==void 0)for(let i in t.uniforms){let s=t.uniforms[i];switch(this.uniforms[i]={},s.type){case"t":this.uniforms[i].value=e[s.value]||null;break;case"c":this.uniforms[i].value=new qt().setHex(s.value);break;case"v2":this.uniforms[i].value=new ne().fromArray(s.value);break;case"v3":this.uniforms[i].value=new U().fromArray(s.value);break;case"v4":this.uniforms[i].value=new de().fromArray(s.value);break;case"m3":this.uniforms[i].value=new Wt().fromArray(s.value);break;case"m4":this.uniforms[i].value=new Yt().fromArray(s.value);break;default:this.uniforms[i].value=s.value}}if(t.defines!==void 0&&(this.defines=t.defines),t.vertexShader!==void 0&&(this.vertexShader=t.vertexShader),t.fragmentShader!==void 0&&(this.fragmentShader=t.fragmentShader),t.glslVersion!==void 0&&(this.glslVersion=t.glslVersion),t.extensions!==void 0)for(let i in t.extensions)this.extensions[i]=t.extensions[i];return t.lights!==void 0&&(this.lights=t.lights),t.clipping!==void 0&&(this.clipping=t.clipping),this}},ol=class extends ti{constructor(t){super(t),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}};var ll=class extends Qs{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Qd,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},cl=class extends Qs{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}};function Er(n,t){return!n||n.constructor===t?n:typeof t.BYTES_PER_ELEMENT=="number"?new t(n):Array.prototype.slice.call(n)}function zo(n){return n!==void 0&&n.inTangents!==void 0&&n.outTangents!==void 0}var As=class{constructor(t,e,i,s){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new e.constructor(i),this.sampleValues=e,this.valueSize=i,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,i=this._cachedIndex,s=e[i],r=e[i-1];i:{t:{let a;e:{n:if(!(t<s)){for(let o=i+2;;){if(s===void 0){if(t<r)break n;return i=e.length,this._cachedIndex=i,this.copySampleValue_(i-1)}if(i===o)break;if(r=s,s=e[++i],t<s)break t}a=e.length;break e}if(!(t>=r)){let o=e[1];t<o&&(i=2,r=o);for(let l=i-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===l)break;if(s=r,r=e[--i-1],t>=r)break t}a=i,i=0;break e}break i}for(;i<a;){let o=i+a>>>1;t<e[o]?a=o:i=o+1}if(s=e[i],r=e[i-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return i=e.length,this._cachedIndex=i,this.copySampleValue_(i-1)}this._cachedIndex=i,this.intervalChanged_(i,r,s)}return this.interpolate_(i,r,t,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,i=this.sampleValues,s=this.valueSize,r=t*s;for(let a=0;a!==s;++a)e[a]=i[r+a];return e}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},hl=class extends As{constructor(t,e,i,s){super(t,e,i,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:_h,endingEnd:_h}}intervalChanged_(t,e,i){let s=this.parameterPositions,r=t-2,a=t+1,o=s[r],l=s[a];if(o===void 0)switch(this.getSettings_().endingStart){case yh:r=t,o=2*e-i;break;case Mh:r=s.length-2,o=e+s[r]-s[r+1];break;default:r=t,o=i}if(l===void 0)switch(this.getSettings_().endingEnd){case yh:a=t,l=2*i-e;break;case Mh:a=1,l=i+s[1]-s[0];break;default:a=t-1,l=e}let c=(i-e)*.5,h=this.valueSize;this._weightPrev=c/(e-o),this._weightNext=c/(l-i),this._offsetPrev=r*h,this._offsetNext=a*h}interpolate_(t,e,i,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=t*o,c=l-o,h=this._offsetPrev,f=this._offsetNext,d=this._weightPrev,u=this._weightNext,p=(i-e)/(s-e),v=p*p,g=v*p,m=-d*g+2*d*v-d*p,x=(1+d)*g+(-1.5-2*d)*v+(-.5+d)*p+1,A=(-1-u)*g+(1.5+u)*v+.5*p,M=u*g-u*v;for(let E=0;E!==o;++E)r[E]=m*a[h+E]+x*a[c+E]+A*a[l+E]+M*a[f+E];return r}},fl=class extends As{constructor(t,e,i,s){super(t,e,i,s)}interpolate_(t,e,i,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=t*o,c=l-o,h=(i-e)/(s-e),f=1-h;for(let d=0;d!==o;++d)r[d]=a[c+d]*f+a[l+d]*h;return r}},dl=class extends As{constructor(t,e,i,s){super(t,e,i,s)}interpolate_(t){return this.copySampleValue_(t-1)}},ul=class extends As{interpolate_(t,e,i,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=t*o,c=l-o,h=this.inTangents,f=this.outTangents;if(!h||!f){let p=(i-e)/(s-e),v=1-p;for(let g=0;g!==o;++g)r[g]=a[c+g]*v+a[l+g]*p;return r}let d=o*2,u=t-1;for(let p=0;p!==o;++p){let v=a[c+p],g=a[l+p],m=u*d+p*2,x=f[m],A=f[m+1],M=t*d+p*2,E=h[M],T=h[M+1],b=Tp(i,e,x,E,s);r[p]=pu(b,v,A,T,g)}return r}};function pu(n,t,e,i,s){let r=1-n;return r*r*r*t+3*r*r*n*e+3*r*n*n*i+n*n*n*s}function wp(n,t,e,i,s){let r=1-n;return 3*r*r*(e-t)+6*r*n*(i-e)+3*n*n*(s-i)}function Tp(n,t,e,i,s){let r=(n-t)/(s-t);for(let a=0;a<8;a++){let o=pu(r,t,e,i,s)-n;if(Math.abs(o)<1e-10)break;let l=wp(r,t,e,i,s);if(Math.abs(l)<1e-10)break;r=Math.max(0,Math.min(1,r-o/l))}return r}var Ji=class{constructor(t,e,i,s){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=Er(e,this.TimeBufferType),this.values=Er(i,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,i;if(e.toJSON!==this.toJSON)i=e.toJSON(t);else{i={name:t.name,times:Er(t.times,Array),values:Er(t.values,Array)};let s=t.getInterpolation();s!==t.DefaultInterpolation&&(i.interpolation=s),zo(t.settings)&&(i.settings={inTangents:Er(t.settings.inTangents,Array),outTangents:Er(t.settings.outTangents,Array)})}return i.type=t.ValueTypeName,i}InterpolantFactoryMethodDiscrete(t){return new dl(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new fl(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new hl(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodBezier(t){let e=new ul(this.times,this.values,this.getValueSize(),t);return this.settings&&(e.inTangents=this.settings.inTangents,e.outTangents=this.settings.outTangents),e}setInterpolation(t){let e;switch(t){case xa:e=this.InterpolantFactoryMethodDiscrete;break;case Qo:e=this.InterpolantFactoryMethodLinear;break;case Vo:e=this.InterpolantFactoryMethodSmooth;break;case xh:e=this.InterpolantFactoryMethodBezier;break}if(e===void 0){let i="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(i);return Vt("KeyframeTrack:",i),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return xa;case this.InterpolantFactoryMethodLinear:return Qo;case this.InterpolantFactoryMethodSmooth:return Vo;case this.InterpolantFactoryMethodBezier:return xh}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let i=0,s=e.length;i!==s;++i)e[i]+=t;zo(this.settings)&&(Ad(this.settings.inTangents,t),Ad(this.settings.outTangents,t))}return this}scale(t){if(t!==1){let e=this.times;for(let i=0,s=e.length;i!==s;++i)e[i]*=t;zo(this.settings)&&(Rd(this.settings.inTangents,t),Rd(this.settings.outTangents,t))}return this}trim(t,e){let i=this.times,s=i.length,r=0,a=s-1;for(;r!==s&&i[r]<t;)++r;for(;a!==-1&&i[a]>e;)--a;if(++a,r!==0||a!==s){r>=a&&(a=Math.max(a,1),r=a-1);let o=this.getValueSize();this.times=i.slice(r,a),this.values=this.values.slice(r*o,a*o)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(Gt("KeyframeTrack: Invalid value size in track.",this),t=!1);let i=this.times,s=this.values,r=i.length;r===0&&(Gt("KeyframeTrack: Track is empty.",this),t=!1);let a=null;for(let o=0;o!==r;o++){let l=i[o];if(typeof l=="number"&&isNaN(l)){Gt("KeyframeTrack: Time is not a valid number.",this,o,l),t=!1;break}if(a!==null&&a>l){Gt("KeyframeTrack: Out of order keys.",this,o,l,a),t=!1;break}a=l}if(s!==void 0&&Z0(s))for(let o=0,l=s.length;o!==l;++o){let c=s[o];if(isNaN(c)){Gt("KeyframeTrack: Value is not a valid number.",this,o,c),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),i=this.getValueSize(),s=this.getInterpolation()===Vo,r=t.length-1,a=1;for(let o=1;o<r;++o){let l=!1,c=t[o],h=t[o+1];if(c!==h&&(o!==1||c!==t[0]))if(s)l=!0;else{let f=o*i,d=f-i,u=f+i;for(let p=0;p!==i;++p){let v=e[f+p];if(v!==e[d+p]||v!==e[u+p]){l=!0;break}}}if(l){if(o!==a){t[a]=t[o];let f=o*i,d=a*i;for(let u=0;u!==i;++u)e[d+u]=e[f+u]}++a}}if(r>0){t[a]=t[r];for(let o=r*i,l=a*i,c=0;c!==i;++c)e[l+c]=e[o+c];++a}return a!==t.length?(this.times=t.slice(0,a),this.values=e.slice(0,a*i)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),i=this.constructor,s=new i(this.name,t,e);return s.createInterpolant=this.createInterpolant,zo(this.settings)&&(s.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),s}};function Ad(n,t){for(let e=0,i=n.length;e!==i;e+=2)n[e]+=t}function Rd(n,t){for(let e=0,i=n.length;e!==i;e+=2)n[e]*=t}Ji.prototype.ValueTypeName="";Ji.prototype.TimeBufferType=Float32Array;Ji.prototype.ValueBufferType=Float32Array;Ji.prototype.DefaultInterpolation=Qo;var Rs=class extends Ji{constructor(t,e,i){super(t,e,i)}};Rs.prototype.ValueTypeName="bool";Rs.prototype.ValueBufferType=Array;Rs.prototype.DefaultInterpolation=xa;Rs.prototype.InterpolantFactoryMethodLinear=void 0;Rs.prototype.InterpolantFactoryMethodSmooth=void 0;var pl=class extends Ji{constructor(t,e,i,s){super(t,e,i,s)}};pl.prototype.ValueTypeName="color";var ml=class extends Ji{constructor(t,e,i,s){super(t,e,i,s)}};ml.prototype.ValueTypeName="number";var gl=class extends As{constructor(t,e,i,s){super(t,e,i,s)}interpolate_(t,e,i,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=(i-e)/(s-e),c=t*o;for(let h=c+o;c!==h;c+=4)oi.slerpFlat(r,0,a,c-o,a,c,l);return r}},Da=class extends Ji{constructor(t,e,i,s){super(t,e,i,s)}InterpolantFactoryMethodLinear(t){return new gl(this.times,this.values,this.getValueSize(),t)}};Da.prototype.ValueTypeName="quaternion";Da.prototype.InterpolantFactoryMethodSmooth=void 0;var Cs=class extends Ji{constructor(t,e,i){super(t,e,i)}};Cs.prototype.ValueTypeName="string";Cs.prototype.ValueBufferType=Array;Cs.prototype.DefaultInterpolation=xa;Cs.prototype.InterpolantFactoryMethodLinear=void 0;Cs.prototype.InterpolantFactoryMethodSmooth=void 0;var bl=class extends Ji{constructor(t,e,i,s){super(t,e,i,s)}};bl.prototype.ValueTypeName="vector";var vl=class{constructor(t,e,i){let s=this,r=!1,a=0,o=0,l,c=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=i,this._abortController=null,this.itemStart=function(h){o++,r===!1&&s.onStart!==void 0&&s.onStart(h,a,o),r=!0},this.itemEnd=function(h){a++,s.onProgress!==void 0&&s.onProgress(h,a,o),a===o&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(h){s.onError!==void 0&&s.onError(h)},this.resolveURL=function(h){return h=h.normalize("NFC"),l?l(h):h},this.setURLModifier=function(h){return l=h,this},this.addHandler=function(h,f){return c.push(h,f),this},this.removeHandler=function(h){let f=c.indexOf(h);return f!==-1&&c.splice(f,2),this},this.getHandler=function(h){for(let f=0,d=c.length;f<d;f+=2){let u=c[f],p=c[f+1];if(u.global&&(u.lastIndex=0),u.test(h))return p}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},mu=new vl,xl=class{constructor(t){this.manager=t!==void 0?t:mu,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(t,e){let i=this;return new Promise(function(s,r){i.load(t,s,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}setPriority(t){return this.priority=t,this}setCache(t){return this.cache=t,this}abort(){return this}};xl.DEFAULT_MATERIAL_NAME="__DEFAULT";var Bo=new U,Go=new oi,Hn=new U,ka=class extends Kn{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Yt,this.projectionMatrix=new Yt,this.projectionMatrixInverse=new Yt,this.coordinateSystem=un,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorld.decompose(Bo,Go,Hn),Hn.x===1&&Hn.y===1&&Hn.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Bo,Go,Hn.set(1,1,1)).invert()}updateWorldMatrix(t,e,i=!1){let s=super.updateWorldMatrix(t,e,i);return this.matrixWorld.decompose(Bo,Go,Hn),Hn.x===1&&Hn.y===1&&Hn.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Bo,Go,Hn.set(1,1,1)).invert(),s}clone(){return new this.constructor().copy(this)}},Es=new U,Cd=new ne,Pd=new ne,Pi=class extends ka{constructor(t=50,e=1,i=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=i,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=tl*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(Jc*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return tl*2*Math.atan(Math.tan(Jc*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,i){Es.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(Es.x,Es.y).multiplyScalar(-t/Es.z),Es.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(Es.x,Es.y).multiplyScalar(-t/Es.z)}getViewSize(t,e){return this.getViewBounds(t,Cd,Pd),e.subVectors(Pd,Cd)}setViewOffset(t,e,i,s,r,a){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(Jc*.5*this.fov)/this.zoom,i=2*e,s=this.aspect*i,r=-.5*s,a=this.view;if(this.view!==null&&this.view.enabled){let l=a.fullWidth,c=a.fullHeight;r+=a.offsetX*s/l,e-=a.offsetY*i/c,s*=a.width/l,i*=a.height/c}let o=this.filmOffset;o!==0&&(r+=t*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,e,e-i,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}};var Nr=class extends ka{constructor(t=-1,e=1,i=1,s=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=i,this.bottom=s,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,i,s,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=i-t,a=i+t,o=s+e,l=s-e;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,a=r+c*this.view.width,o-=h*this.view.offsetY,l=o-h*this.view.height}this.projectionMatrix.makeOrthographic(r,a,o,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}};var Na=class extends zi{constructor(){super(),this.isInstancedBufferGeometry=!0,this.type="InstancedBufferGeometry",this.instanceCount=1/0}copy(t){return super.copy(t),this.instanceCount=t.instanceCount,this}toJSON(){let t=super.toJSON();return t.instanceCount=this.instanceCount,t.isInstancedBufferGeometry=!0,t}};var Ar=-90,Rr=1,Fr=class extends Kn{constructor(t,e,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new Pi(Ar,Rr,t,e);s.layers=this.layers,this.add(s);let r=new Pi(Ar,Rr,t,e);r.layers=this.layers,this.add(r);let a=new Pi(Ar,Rr,t,e);a.layers=this.layers,this.add(a);let o=new Pi(Ar,Rr,t,e);o.layers=this.layers,this.add(o);let l=new Pi(Ar,Rr,t,e);l.layers=this.layers,this.add(l);let c=new Pi(Ar,Rr,t,e);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[i,s,r,a,o,l]=e;for(let c of e)this.remove(c);if(t===un)i.up.set(0,1,0),i.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(t===ya)i.up.set(0,-1,0),i.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let c of e)this.add(c),c.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:i,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[r,a,o,l,c,h]=this.children,f=t.getRenderTarget(),d=t.getActiveCubeFace(),u=t.getActiveMipmapLevel(),p=t.xr.enabled;t.xr.enabled=!1;let v=i.texture.mipmapsAutoUpdate;i.texture.mipmapsAutoUpdate=!1;let g=!1;t.isWebGLRenderer===!0?g=t.state.buffers.depth.getReversed():g=t.reversedDepthBuffer,t.setRenderTarget(i,0,s),g&&t.autoClear===!1&&t.clearDepth(),t.render(e,r),t.setRenderTarget(i,1,s),g&&t.autoClear===!1&&t.clearDepth(),t.render(e,a),t.setRenderTarget(i,2,s),g&&t.autoClear===!1&&t.clearDepth(),t.render(e,o),t.setRenderTarget(i,3,s),g&&t.autoClear===!1&&t.clearDepth(),t.render(e,l),t.setRenderTarget(i,4,s),g&&t.autoClear===!1&&t.clearDepth(),t.render(e,c),i.texture.mipmapsAutoUpdate=v,t.setRenderTarget(i,5,s),g&&t.autoClear===!1&&t.clearDepth(),t.render(e,h),t.setRenderTarget(f,d,u),t.xr.enabled=p,i.texture.needsPMREMUpdate=!0}},_l=class extends Pi{constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t,this.perCameraFrustumCulled=!1}};var $h="\\[\\]\\.:\\/",Ep=new RegExp("["+$h+"]","g"),Qh="[^"+$h+"]",Ap="[^"+$h.replace("\\.","")+"]",Rp=/((?:WC+[\/:])*)/.source.replace("WC",Qh),Cp=/(WCOD+)?/.source.replace("WCOD",Ap),Pp=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Qh),Ip=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Qh),Lp=new RegExp("^"+Rp+Cp+Pp+Ip+"$"),Dp=["material","materials","bones","map"],Ho=["__proto__","constructor","prototype"],Sh=class{constructor(t,e,i){let s=i||Le.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,s)}getValue(t,e){this.bind();let i=this._targetGroup.nCachedObjects_,s=this._bindings[i];s!==void 0&&s.getValue(t,e)}setValue(t,e){let i=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=i.length;s!==r;++s)i[s].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,i=t.length;e!==i;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,i=t.length;e!==i;++e)t[e].unbind()}},Le=class n{constructor(t,e,i){this.path=e,this.parsedPath=i||n.parseTrackName(e),this.node=n.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,i){return t&&t.isAnimationObjectGroup?new n.Composite(t,e,i):new n(t,e,i)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(Ep,"")}static parseTrackName(t){let e=Lp.exec(t);if(e===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+t);let i={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},s=i.nodeName&&i.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=i.nodeName.substring(s+1);Dp.indexOf(r)!==-1&&(i.nodeName=i.nodeName.substring(0,s),i.objectName=r)}if(i.propertyName===null||i.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+t);return i}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let i=t.skeleton.getBoneByName(e);if(i!==void 0)return i}if(t.children){let i=function(r){for(let a=0;a<r.length;a++){let o=r[a];if(o.name===e||o.uuid===e)return o;let l=i(o.children);if(l)return l}return null},s=i(t.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)t[e++]=i[s]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,i=e.objectName,s=e.propertyName,r=e.propertyIndex;if(t||(t=n.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){Vt("PropertyBinding: No target node found for track: "+this.path+".");return}if(Ho.includes(i)||Ho.includes(e.objectIndex)||Ho.includes(s)||Ho.includes(r)){Gt("PropertyBinding: Can not bind to unsafe property for track: "+this.path+".");return}if(i){let c=e.objectIndex;switch(i){case"materials":if(!t.material){Gt("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){Gt("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){Gt("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let h=0;h<t.length;h++)if(t[h].name===c){c=h;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){Gt("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){Gt("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[i]===void 0){Gt("PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[i]}if(c!==void 0){if(t[c]===void 0){Gt("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[c]}}let a=t[s];if(a===void 0){let c=e.nodeName;Gt("PropertyBinding: Trying to update property for track: "+c+"."+s+" but it wasn't found.",t);return}let o=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?o=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!t.geometry){Gt("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){Gt("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[r]!==void 0&&(r=t.morphTargetDictionary[r])}if(a[r]===void 0){Gt("PropertyBinding: Trying to update property index for track: "+this.path+" but it wasn't found.",t);return}l=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=r}else a.fromArray!==void 0&&a.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(l=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=s;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Le.Composite=Sh;Le.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Le.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Le.prototype.GetterByBindingType=[Le.prototype._getValue_direct,Le.prototype._getValue_array,Le.prototype._getValue_arrayElement,Le.prototype._getValue_toArray];Le.prototype.SetterByBindingTypeAndVersioning=[[Le.prototype._setValue_direct,Le.prototype._setValue_direct_setNeedsUpdate,Le.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Le.prototype._setValue_array,Le.prototype._setValue_array_setNeedsUpdate,Le.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Le.prototype._setValue_arrayElement,Le.prototype._setValue_arrayElement_setNeedsUpdate,Le.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Le.prototype._setValue_fromArray,Le.prototype._setValue_fromArray_setNeedsUpdate,Le.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var $x=new Float32Array(1);var af=class af{constructor(t,e,i,s){this.elements=[1,0,0,1],t!==void 0&&this.set(t,e,i,s)}identity(){return this.set(1,0,0,1),this}fromArray(t,e=0){for(let i=0;i<4;i++)this.elements[i]=t[i+e];return this}set(t,e,i,s){let r=this.elements;return r[0]=t,r[2]=e,r[1]=i,r[3]=s,this}};af.prototype.isMatrix2=!0;var wh=af;function tf(n,t,e,i){let s=kp(i);switch(e){case Wh:return n*t;case Al:return n*t/s.components*s.byteLength;case Rl:return n*t/s.components*s.byteLength;case Is:return n*t*2/s.components*s.byteLength;case Cl:return n*t*2/s.components*s.byteLength;case qh:return n*t*3/s.components*s.byteLength;case kn:return n*t*4/s.components*s.byteLength;case Pl:return n*t*4/s.components*s.byteLength;case Ba:case Ga:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*8;case Ha:case Va:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*16;case Ll:case kl:return Math.max(n,16)*Math.max(t,8)/4;case Il:case Dl:return Math.max(n,8)*Math.max(t,8)/2;case Nl:case Fl:case Ol:case zl:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*8;case Ul:case Wa:case Bl:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*16;case Gl:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*16;case Hl:return Math.floor((n+4)/5)*Math.floor((t+3)/4)*16;case Vl:return Math.floor((n+4)/5)*Math.floor((t+4)/5)*16;case Wl:return Math.floor((n+5)/6)*Math.floor((t+4)/5)*16;case ql:return Math.floor((n+5)/6)*Math.floor((t+5)/6)*16;case Xl:return Math.floor((n+7)/8)*Math.floor((t+4)/5)*16;case jl:return Math.floor((n+7)/8)*Math.floor((t+5)/6)*16;case Kl:return Math.floor((n+7)/8)*Math.floor((t+7)/8)*16;case Yl:return Math.floor((n+9)/10)*Math.floor((t+4)/5)*16;case Jl:return Math.floor((n+9)/10)*Math.floor((t+5)/6)*16;case Zl:return Math.floor((n+9)/10)*Math.floor((t+7)/8)*16;case $l:return Math.floor((n+9)/10)*Math.floor((t+9)/10)*16;case Ql:return Math.floor((n+11)/12)*Math.floor((t+9)/10)*16;case tc:return Math.floor((n+11)/12)*Math.floor((t+11)/12)*16;case ec:case ic:case nc:return Math.ceil(n/4)*Math.ceil(t/4)*16;case sc:case rc:return Math.ceil(n/4)*Math.ceil(t/4)*8;case qa:case ac:return Math.ceil(n/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function kp(n){switch(n){case $i:case Bh:return{byteLength:1,components:1};case Br:case Gh:case Dn:return{byteLength:2,components:1};case Tl:case El:return{byteLength:2,components:4};case Qi:case wl:case tn:return{byteLength:4,components:1};case Hh:case Vh:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${n}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"188"}}));typeof window<"u"&&(window.__THREE__?Vt("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="188");function Uu(){let n=null,t=!1,e=null,i=null;function s(r,a){i=n.requestAnimationFrame(s),e(r,a)}return{start:function(){t!==!0&&e!==null&&n!==null&&(i=n.requestAnimationFrame(s),t=!0)},stop:function(){n!==null&&n.cancelAnimationFrame(i),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){n=r}}}function Fp(n){let t=new WeakMap;function e(l,c){let h=l.array,f=l.usage,d=h.byteLength,u=n.createBuffer();n.bindBuffer(c,u),n.bufferData(c,h,f),l.onUploadCallback();let p;if(h instanceof Float32Array)p=n.FLOAT;else if(typeof Float16Array<"u"&&h instanceof Float16Array)p=n.HALF_FLOAT;else if(h instanceof Uint16Array)p=n.UNSIGNED_SHORT;else if(h instanceof Int16Array)p=n.SHORT;else if(h instanceof Uint32Array)p=n.UNSIGNED_INT;else if(h instanceof Int32Array)p=n.INT;else if(h instanceof Int8Array)p=n.BYTE;else if(h instanceof Uint8Array)p=n.UNSIGNED_BYTE;else if(h instanceof Uint8ClampedArray)p=n.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+h);return{buffer:u,type:p,bytesPerElement:h.BYTES_PER_ELEMENT,version:l.version,size:d}}function i(l,c,h){let f=c.array,d=c.updateRanges;if(n.bindBuffer(h,l),d.length===0)n.bufferSubData(h,0,f);else{d.sort(s);let u=0;for(let p=1;p<d.length;p++){let v=d[u],g=d[p];g.start<=v.start+v.count+1?v.count=Math.max(v.count,g.start+g.count-v.start):(++u,d[u]=g)}d.length=u+1;for(let p=0,v=d.length;p<v;p++){let g=d[p];n.bufferSubData(h,g.start*f.BYTES_PER_ELEMENT,f,g.start,g.count)}c.clearUpdateRanges()}c.onUploadCallback()}function s(l,c){return l.start-c.start}function r(l){return l.isInterleavedBufferAttribute&&(l=l.data),t.get(l)}function a(l){l.isInterleavedBufferAttribute&&(l=l.data);let c=t.get(l);c&&(n.deleteBuffer(c.buffer),t.delete(l))}function o(l,c){if(l.isInterleavedBufferAttribute&&(l=l.data),l.isGLBufferAttribute){let f=t.get(l);(!f||f.version<l.version)&&t.set(l,{buffer:l.buffer,type:l.type,bytesPerElement:l.elementSize,version:l.version});return}let h=t.get(l);if(h===void 0)t.set(l,e(l,c));else if(h.version<l.version){if(h.size!==l.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(h.buffer,l,c),h.version=l.version}}return{get:r,remove:a,update:o}}var Up=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Op=`#ifdef USE_ALPHAHASH
	const float ALPHA_HASH_SCALE = 0.05;
	float hash2D( vec2 value ) {
		return fract( 1.0e4 * sin( 17.0 * value.x + 0.1 * value.y ) * ( 0.1 + abs( sin( 13.0 * value.y + value.x ) ) ) );
	}
	float hash3D( vec3 value ) {
		return hash2D( vec2( hash2D( value.xy ), value.z ) );
	}
	float getAlphaHashThreshold( vec3 position ) {
		float maxDeriv = max(
			length( dFdx( position.xyz ) ),
			length( dFdy( position.xyz ) )
		);
		float pixScale = 1.0 / ( ALPHA_HASH_SCALE * maxDeriv );
		vec2 pixScales = vec2(
			exp2( floor( log2( pixScale ) ) ),
			exp2( ceil( log2( pixScale ) ) )
		);
		vec2 alpha = vec2(
			hash3D( floor( pixScales.x * position.xyz ) ),
			hash3D( floor( pixScales.y * position.xyz ) )
		);
		float lerpFactor = fract( log2( pixScale ) );
		float x = ( 1.0 - lerpFactor ) * alpha.x + lerpFactor * alpha.y;
		float a = min( lerpFactor, 1.0 - lerpFactor );
		vec3 cases = vec3(
			x * x / ( 2.0 * a * ( 1.0 - a ) ),
			( x - 0.5 * a ) / ( 1.0 - a ),
			1.0 - ( ( 1.0 - x ) * ( 1.0 - x ) / ( 2.0 * a * ( 1.0 - a ) ) )
		);
		float threshold = ( x < ( 1.0 - a ) )
			? ( ( x < a ) ? cases.x : cases.y )
			: cases.z;
		return clamp( threshold , 1.0e-6, 1.0 );
	}
#endif`,zp=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Bp=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Gp=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Hp=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Vp=`#ifdef USE_AOMAP
	float ambientOcclusion = ( texture2D( aoMap, vAoMapUv ).r - 1.0 ) * aoMapIntensity + 1.0;
	#if defined( STANDARD )
		reflectedLight.indirectDiffuse *= computeMultiBounceOcclusion( ambientOcclusion, material.diffuseContribution );
	#else
		reflectedLight.indirectDiffuse *= ambientOcclusion;
	#endif
	#if defined( USE_CLEARCOAT ) 
		clearcoatSpecularIndirect *= computeSpecularOcclusion( saturate( dot( geometryClearcoatNormal, geometryViewDir ) ), ambientOcclusion, material.clearcoatRoughness );
	#endif
	#if defined( USE_SHEEN ) 
		sheenSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( STANDARD )
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		float specularOcclusion = computeSpecularOcclusion( dotNV, ambientOcclusion, material.roughness );
		reflectedLight.indirectSpecular *= computeMultiBounceOcclusion( specularOcclusion, material.specularColorBlended );
	#endif
#endif`,Wp=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,qp=`#ifdef USE_BATCHING
	#if ! defined( GL_ANGLE_multi_draw )
	#define gl_DrawID _gl_DrawID
	uniform int _gl_DrawID;
	#endif
	uniform highp sampler2D batchingTexture;
	uniform highp usampler2D batchingIdTexture;
	mat4 getBatchingMatrix( const in float i ) {
		int size = textureSize( batchingTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( batchingTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( batchingTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( batchingTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( batchingTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
	float getIndirectIndex( const in int i ) {
		int size = textureSize( batchingIdTexture, 0 ).x;
		int x = i % size;
		int y = i / size;
		return float( texelFetch( batchingIdTexture, ivec2( x, y ), 0 ).r );
	}
#endif
#ifdef USE_BATCHING_COLOR
	uniform sampler2D batchingColorTexture;
	vec4 getBatchingColor( const in float i ) {
		int size = textureSize( batchingColorTexture, 0 ).x;
		int j = int( i );
		int x = j % size;
		int y = j / size;
		return texelFetch( batchingColorTexture, ivec2( x, y ), 0 );
	}
#endif`,Xp=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,jp=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Kp=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Yp=`float G_BlinnPhong_Implicit( ) {
	return 0.25;
}
float D_BlinnPhong( const in float shininess, const in float dotNH ) {
	return RECIPROCAL_PI * ( shininess * 0.5 + 1.0 ) * pow( dotNH, shininess );
}
vec3 BRDF_BlinnPhong( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in vec3 specularColor, const in float shininess ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( specularColor, 1.0, dotVH );
	float G = G_BlinnPhong_Implicit( );
	float D = D_BlinnPhong( shininess, dotNH );
	return F * ( G * D );
} // validated`,Jp=`#ifdef USE_IRIDESCENCE
	const mat3 XYZ_TO_REC709 = mat3(
		 3.2404542, -0.9692660,  0.0556434,
		-1.5371385,  1.8760108, -0.2040259,
		-0.4985314,  0.0415560,  1.0572252
	);
	vec3 Fresnel0ToIor( vec3 fresnel0 ) {
		vec3 sqrtF0 = sqrt( fresnel0 );
		return ( vec3( 1.0 ) + sqrtF0 ) / ( vec3( 1.0 ) - sqrtF0 );
	}
	vec3 IorToFresnel0( vec3 transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - vec3( incidentIor ) ) / ( transmittedIor + vec3( incidentIor ) ) );
	}
	float IorToFresnel0( float transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - incidentIor ) / ( transmittedIor + incidentIor ));
	}
	vec3 evalSensitivity( float OPD, vec3 shift ) {
		float phase = 2.0 * PI * OPD * 1.0e-9;
		vec3 val = vec3( 5.4856e-13, 4.4201e-13, 5.2481e-13 );
		vec3 pos = vec3( 1.6810e+06, 1.7953e+06, 2.2084e+06 );
		vec3 var = vec3( 4.3278e+09, 9.3046e+09, 6.6121e+09 );
		vec3 xyz = val * sqrt( 2.0 * PI * var ) * cos( pos * phase + shift ) * exp( - pow2( phase ) * var );
		xyz.x += 9.7470e-14 * sqrt( 2.0 * PI * 4.5282e+09 ) * cos( 2.2399e+06 * phase + shift[ 0 ] ) * exp( - 4.5282e+09 * pow2( phase ) );
		xyz /= 1.0685e-7;
		vec3 rgb = XYZ_TO_REC709 * xyz;
		return rgb;
	}
	vec3 evalIridescence( float outsideIOR, float eta2, float cosTheta1, float thinFilmThickness, vec3 baseF0 ) {
		vec3 I;
		float iridescenceIOR = mix( outsideIOR, eta2, smoothstep( 0.0, 0.03, thinFilmThickness ) );
		float sinTheta2Sq = pow2( outsideIOR / iridescenceIOR ) * ( 1.0 - pow2( cosTheta1 ) );
		float cosTheta2Sq = 1.0 - sinTheta2Sq;
		if ( cosTheta2Sq < 0.0 ) {
			return vec3( 1.0 );
		}
		float cosTheta2 = sqrt( cosTheta2Sq );
		float R0 = IorToFresnel0( iridescenceIOR, outsideIOR );
		float R12 = F_Schlick( R0, 1.0, cosTheta1 );
		float T121 = 1.0 - R12;
		float phi12 = 0.0;
		if ( iridescenceIOR < outsideIOR ) phi12 = PI;
		float phi21 = PI - phi12;
		vec3 baseIOR = Fresnel0ToIor( clamp( baseF0, 0.0, 0.9999 ) );		vec3 R1 = IorToFresnel0( baseIOR, iridescenceIOR );
		vec3 R23 = F_Schlick( R1, 1.0, cosTheta2 );
		vec3 phi23 = vec3( 0.0 );
		if ( baseIOR[ 0 ] < iridescenceIOR ) phi23[ 0 ] = PI;
		if ( baseIOR[ 1 ] < iridescenceIOR ) phi23[ 1 ] = PI;
		if ( baseIOR[ 2 ] < iridescenceIOR ) phi23[ 2 ] = PI;
		float OPD = 2.0 * iridescenceIOR * thinFilmThickness * cosTheta2;
		vec3 phi = vec3( phi21 ) + phi23;
		vec3 R123 = clamp( R12 * R23, 1e-5, 0.9999 );
		vec3 r123 = sqrt( R123 );
		vec3 Rs = pow2( T121 ) * R23 / ( vec3( 1.0 ) - R123 );
		vec3 C0 = R12 + Rs;
		I = C0;
		vec3 Cm = Rs - T121;
		for ( int m = 1; m <= 2; ++ m ) {
			Cm *= r123;
			vec3 Sm = 2.0 * evalSensitivity( float( m ) * OPD, float( m ) * phi );
			I += Cm * Sm;
		}
		return max( I, vec3( 0.0 ) );
	}
#endif`,Zp=`#ifdef USE_BUMPMAP
	uniform sampler2D bumpMap;
	uniform float bumpScale;
	vec2 dHdxy_fwd() {
		vec2 dSTdx = dFdx( vBumpMapUv );
		vec2 dSTdy = dFdy( vBumpMapUv );
		float Hll = bumpScale * texture2D( bumpMap, vBumpMapUv ).x;
		float dBx = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdx ).x - Hll;
		float dBy = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdy ).x - Hll;
		return vec2( dBx, dBy );
	}
	vec3 perturbNormalArb( vec3 surf_pos, vec3 surf_norm, vec2 dHdxy, float faceDirection ) {
		vec3 vSigmaX = normalize( dFdx( surf_pos.xyz ) );
		vec3 vSigmaY = normalize( dFdy( surf_pos.xyz ) );
		vec3 vN = surf_norm;
		vec3 R1 = cross( vSigmaY, vN );
		vec3 R2 = cross( vN, vSigmaX );
		float fDet = dot( vSigmaX, R1 ) * faceDirection;
		vec3 vGrad = sign( fDet ) * ( dHdxy.x * R1 + dHdxy.y * R2 );
		return normalize( abs( fDet ) * surf_norm - vGrad );
	}
#endif`,$p=`#if NUM_CLIPPING_PLANES > 0
	vec4 plane;
	#ifdef ALPHA_TO_COVERAGE
		float distanceToPlane, distanceGradient;
		float clipOpacity = 1.0;
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
			distanceGradient = fwidth( distanceToPlane ) / 2.0;
			clipOpacity *= smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			if ( clipOpacity == 0.0 ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			float unionClipOpacity = 1.0;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
				distanceGradient = fwidth( distanceToPlane ) / 2.0;
				unionClipOpacity *= 1.0 - smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			}
			#pragma unroll_loop_end
			clipOpacity *= 1.0 - unionClipOpacity;
		#endif
		diffuseColor.a *= clipOpacity;
		if ( diffuseColor.a == 0.0 ) discard;
	#else
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			if ( dot( vClipPosition, plane.xyz ) > plane.w ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			bool clipped = true;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				clipped = ( dot( vClipPosition, plane.xyz ) > plane.w ) && clipped;
			}
			#pragma unroll_loop_end
			if ( clipped ) discard;
		#endif
	#endif
#endif`,Qp=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,tm=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,em=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,im=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,nm=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,sm=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,rm=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	vColor = vec4( 1.0 );
#endif
#ifdef USE_COLOR_ALPHA
	vColor *= color;
#elif defined( USE_COLOR )
	vColor.rgb *= color;
#endif
#ifdef USE_INSTANCING_COLOR
	vColor.rgb *= instanceColor.rgb;
#endif
#ifdef USE_BATCHING_COLOR
	vColor *= getBatchingColor( getIndirectIndex( gl_DrawID ) );
#endif`,am=`#define PI 3.141592653589793
#define PI2 6.283185307179586
#define PI_HALF 1.5707963267948966
#define RECIPROCAL_PI 0.3183098861837907
#define RECIPROCAL_PI2 0.15915494309189535
#define EPSILON 1e-6
#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
#define whiteComplement( a ) ( 1.0 - saturate( a ) )
float pow2( const in float x ) { return x*x; }
vec3 pow2( const in vec3 x ) { return x*x; }
float pow3( const in float x ) { return x*x*x; }
float pow4( const in float x ) { float x2 = x*x; return x2*x2; }
float max3( const in vec3 v ) { return max( max( v.x, v.y ), v.z ); }
float average( const in vec3 v ) { return dot( v, vec3( 0.3333333 ) ); }
highp float rand( const in vec2 uv ) {
	const highp float a = 12.9898, b = 78.233, c = 43758.5453;
	highp float dt = dot( uv.xy, vec2( a,b ) ), sn = mod( dt, PI );
	return fract( sin( sn ) * c );
}
#ifdef HIGH_PRECISION
	float precisionSafeLength( vec3 v ) { return length( v ); }
#else
	float precisionSafeLength( vec3 v ) {
		float maxComponent = max3( abs( v ) );
		return length( v / maxComponent ) * maxComponent;
	}
#endif
struct IncidentLight {
	vec3 color;
	vec3 direction;
	bool visible;
};
struct ReflectedLight {
	vec3 directDiffuse;
	vec3 directSpecular;
	vec3 indirectDiffuse;
	vec3 indirectSpecular;
};
#ifdef USE_ALPHAHASH
	varying vec3 vPosition;
#endif
vec3 transformDirection( in vec3 dir, in mat4 matrix ) {
	return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );
}
#define inverseTransformDirection transformDirectionByInverseViewMatrix
vec3 transformNormalByInverseViewMatrix( in vec3 normal, in mat4 viewMatrix ) {
	return normalize( ( vec4( normal, 0.0 ) * viewMatrix ).xyz );
}
vec3 transformDirectionByInverseViewMatrix( in vec3 dir, in mat4 viewMatrix ) {
	return normalize( ( vec4( dir, 0.0 ) * viewMatrix ).xyz );
}
bool isPerspectiveMatrix( mat4 m ) {
	return m[ 2 ][ 3 ] == - 1.0;
}
vec2 equirectUv( in vec3 dir ) {
	float u = atan( dir.z, dir.x ) * RECIPROCAL_PI2 + 0.5;
	float v = asin( clamp( dir.y, - 1.0, 1.0 ) ) * RECIPROCAL_PI + 0.5;
	return vec2( u, v );
}
vec3 BRDF_Lambert( const in vec3 diffuseColor ) {
	return RECIPROCAL_PI * diffuseColor;
}
vec3 F_Schlick( const in vec3 f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
}
float F_Schlick( const in float f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
} // validated`,om=`vec3 transformedNormal = objectNormal;
#ifdef USE_TANGENT
	vec3 transformedTangent = objectTangent;
#endif
#ifdef USE_BATCHING
	mat3 bm = mat3( batchingMatrix );
	transformedNormal /= vec3( dot( bm[ 0 ], bm[ 0 ] ), dot( bm[ 1 ], bm[ 1 ] ), dot( bm[ 2 ], bm[ 2 ] ) );
	transformedNormal = bm * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = bm * transformedTangent;
	#endif
#endif
#ifdef USE_INSTANCING
	mat3 im = mat3( instanceMatrix );
	transformedNormal /= vec3( dot( im[ 0 ], im[ 0 ] ), dot( im[ 1 ], im[ 1 ] ), dot( im[ 2 ], im[ 2 ] ) );
	transformedNormal = im * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = im * transformedTangent;
	#endif
#endif
transformedNormal = normalMatrix * transformedNormal;
#ifdef FLIP_SIDED
	transformedNormal = - transformedNormal;
#endif
#ifdef USE_TANGENT
	transformedTangent = ( modelViewMatrix * vec4( transformedTangent, 0.0 ) ).xyz;
#endif`,lm=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,cm=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,hm=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,fm=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,dm="gl_FragColor = linearToOutputTexel( gl_FragColor );",um=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,pm=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vec3 cameraToFrag;
		if ( isOrthographic ) {
			cameraToFrag = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToFrag = normalize( vWorldPosition - cameraPosition );
		}
		vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vec3 reflectVec = reflect( cameraToFrag, worldNormal );
		#else
			vec3 reflectVec = refract( cameraToFrag, worldNormal, refractionRatio );
		#endif
	#else
		vec3 reflectVec = vReflect;
	#endif
	#ifdef ENVMAP_TYPE_CUBE
		vec4 envColor = textureCube( envMap, envMapRotation * reflectVec );
		#ifdef ENVMAP_BLENDING_MULTIPLY
			outgoingLight = mix( outgoingLight, outgoingLight * envColor.xyz, specularStrength * reflectivity );
		#elif defined( ENVMAP_BLENDING_MIX )
			outgoingLight = mix( outgoingLight, envColor.xyz, specularStrength * reflectivity );
		#elif defined( ENVMAP_BLENDING_ADD )
			outgoingLight += envColor.xyz * specularStrength * reflectivity;
		#endif
	#endif
#endif`,mm=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,gm=`#ifdef USE_ENVMAP
	uniform float reflectivity;
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		varying vec3 vWorldPosition;
		uniform float refractionRatio;
	#else
		varying vec3 vReflect;
	#endif
#endif`,bm=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,vm=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vWorldPosition = worldPosition.xyz;
	#else
		vec3 cameraToVertex;
		if ( isOrthographic ) {
			cameraToVertex = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToVertex = normalize( worldPosition.xyz - cameraPosition );
		}
		vec3 worldNormal = transformNormalByInverseViewMatrix( transformedNormal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vReflect = reflect( cameraToVertex, worldNormal );
		#else
			vReflect = refract( cameraToVertex, worldNormal, refractionRatio );
		#endif
	#endif
#endif`,xm=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,_m=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,ym=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Mm=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Sm=`#ifdef USE_GRADIENTMAP
	uniform sampler2D gradientMap;
#endif
vec3 getGradientIrradiance( vec3 normal, vec3 lightDirection ) {
	float dotNL = dot( normal, lightDirection );
	vec2 coord = vec2( dotNL * 0.5 + 0.5, 0.0 );
	#ifdef USE_GRADIENTMAP
		return vec3( textureLod( gradientMap, coord, 0.0 ).r );
	#else
		vec2 fw = fwidth( coord ) * 0.5;
		return mix( vec3( 0.7 ), vec3( 1.0 ), smoothstep( 0.7 - fw.x, 0.7 + fw.x, coord.x ) );
	#endif
}`,wm=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Tm=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Em=`varying vec3 vViewPosition;
struct LambertMaterial {
	vec3 diffuseColor;
	float specularStrength;
};
void RE_Direct_Lambert( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Lambert( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Lambert
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Am=`uniform bool receiveShadow;
uniform vec3 ambientLightColor;
vec3 getAmbientLightIrradiance( const in vec3 ambientLightColor ) {
	vec3 irradiance = ambientLightColor;
	return irradiance;
}
float getDistanceAttenuation( const in float lightDistance, const in float cutoffDistance, const in float decayExponent ) {
	float distanceFalloff = 1.0 / max( pow( lightDistance, decayExponent ), 0.01 );
	if ( cutoffDistance > 0.0 ) {
		distanceFalloff *= pow2( saturate( 1.0 - pow4( lightDistance / cutoffDistance ) ) );
	}
	return distanceFalloff;
}
float getSpotAttenuation( const in float coneCosine, const in float penumbraCosine, const in float angleCosine ) {
	return smoothstep( coneCosine, penumbraCosine, angleCosine );
}
#if NUM_SUN_LIGHTS > 0
	struct SunLight {
		vec3 direction;
		vec3 color;
	};
	uniform SunLight sunLights[ NUM_SUN_LIGHTS ];
	void getSunLightInfo( const in SunLight sunLight, out IncidentLight light ) {
		light.color = sunLight.color;
		light.direction = sunLight.direction;
		light.visible = true;
	}
#endif
#if NUM_DIR_LIGHTS > 0
	struct DirectionalLight {
		vec3 direction;
		vec3 color;
	};
	uniform DirectionalLight directionalLights[ NUM_DIR_LIGHTS ];
	void getDirectionalLightInfo( const in DirectionalLight directionalLight, out IncidentLight light ) {
		light.color = directionalLight.color;
		light.direction = directionalLight.direction;
		light.visible = true;
	}
#endif
#if NUM_POINT_LIGHTS > 0
	struct PointLight {
		vec3 position;
		vec3 color;
		float distance;
		float decay;
	};
	uniform PointLight pointLights[ NUM_POINT_LIGHTS ];
	void getPointLightInfo( const in PointLight pointLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = pointLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float lightDistance = length( lVector );
		light.color = pointLight.color;
		light.color *= getDistanceAttenuation( lightDistance, pointLight.distance, pointLight.decay );
		light.visible = ( light.color != vec3( 0.0 ) );
	}
#endif
#if NUM_SPOT_LIGHTS > 0
	struct SpotLight {
		vec3 position;
		vec3 direction;
		vec3 color;
		float distance;
		float decay;
		float coneCos;
		float penumbraCos;
	};
	uniform SpotLight spotLights[ NUM_SPOT_LIGHTS ];
	void getSpotLightInfo( const in SpotLight spotLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = spotLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float angleCos = dot( light.direction, spotLight.direction );
		float spotAttenuation = getSpotAttenuation( spotLight.coneCos, spotLight.penumbraCos, angleCos );
		if ( spotAttenuation > 0.0 ) {
			float lightDistance = length( lVector );
			light.color = spotLight.color * spotAttenuation;
			light.color *= getDistanceAttenuation( lightDistance, spotLight.distance, spotLight.decay );
			light.visible = ( light.color != vec3( 0.0 ) );
		} else {
			light.color = vec3( 0.0 );
			light.visible = false;
		}
	}
#endif
#if NUM_RECT_AREA_LIGHTS > 0
	struct RectAreaLight {
		vec3 color;
		vec3 position;
		vec3 halfWidth;
		vec3 halfHeight;
	};
	uniform sampler2D ltc_1;	uniform sampler2D ltc_2;
	uniform RectAreaLight rectAreaLights[ NUM_RECT_AREA_LIGHTS ];
#endif
#if NUM_HEMI_LIGHTS > 0
	struct HemisphereLight {
		vec3 direction;
		vec3 skyColor;
		vec3 groundColor;
	};
	uniform HemisphereLight hemisphereLights[ NUM_HEMI_LIGHTS ];
	vec3 getHemisphereLightIrradiance( const in HemisphereLight hemiLight, const in vec3 normal ) {
		float dotNL = dot( normal, hemiLight.direction );
		float hemiDiffuseWeight = 0.5 * dotNL + 0.5;
		vec3 irradiance = mix( hemiLight.groundColor, hemiLight.skyColor, hemiDiffuseWeight );
		return irradiance;
	}
	vec3 getHemisphereLightRadiance( const in HemisphereLight hemiLight, const in vec3 radianceVec, const in float roughness ) {
		float alpha = pow2( roughness );
		float t = 2.0 * alpha / ( 1.0 + alpha );
		float dotRL = dot( radianceVec, hemiLight.direction );
		float pixelHalfWidth = 0.5 * length( vec2( dFdx( dotRL ), dFdy( dotRL ) ) );
		float lobeWidth2 = pow2( t ) * ( 1.0 - pow2( dotRL ) );
		float upper = sqrt( pow2( dotRL + pixelHalfWidth ) + lobeWidth2 );
		float lower = sqrt( pow2( dotRL - pixelHalfWidth ) + lobeWidth2 );
		float hemiSpecularWeight = saturate( dotRL / max( upper + lower, 2e-4 ) + 0.5 );
		return mix( hemiLight.groundColor, hemiLight.skyColor, hemiSpecularWeight ) * RECIPROCAL_PI;
	}
#endif
vec3 getIndirectLightRadiance( const in vec3 lookupVec, const in vec3 lookupNormal, const in float roughness ) {
	vec3 radiance = getAmbientLightIrradiance( ambientLightColor ) * RECIPROCAL_PI;
	#if ( NUM_HEMI_LIGHTS > 0 )
		vec3 radianceVec = normalize( mix( lookupVec, lookupNormal, pow4( roughness ) ) );
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_HEMI_LIGHTS; i ++ ) {
			radiance += getHemisphereLightRadiance( hemisphereLights[ i ], radianceVec, roughness );
		}
		#pragma unroll_loop_end
	#endif
	return radiance;
}
#include <lightprobes_pars_fragment>`,Rm=`#ifdef USE_ANISOTROPY
	vec3 getAnisotropyBentNormal( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
		vec3 bentNormal = cross( bitangent, viewDir );
		bentNormal = normalize( cross( bentNormal, bitangent ) );
		return normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
	}
#endif
#ifdef USE_ENVMAP
	vec3 getIBLIrradiance( const in vec3 normal ) {
		#ifdef ENVMAP_TYPE_PMREM
			vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
			vec4 envMapColor = textureLod( envMap, envMapRotation * worldNormal, ENVMAP_MAX_LOD );
			return PI * envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	vec3 getIBLRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
		#ifdef ENVMAP_TYPE_PMREM
			vec3 reflectVec = reflect( - viewDir, normal );
			reflectVec = normalize( mix( reflectVec, normal, pow4( roughness ) ) );
			reflectVec = transformDirectionByInverseViewMatrix( reflectVec, viewMatrix );
			vec4 envMapColor = textureLod( envMap, envMapRotation * reflectVec, roughnessToMip( roughness ) );
			return envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	#ifdef USE_RETROREFLECTION
		vec3 getIBLRetroRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
			#ifdef ENVMAP_TYPE_PMREM
				vec3 retroVec = normalize( mix( viewDir, normal, pow4( roughness ) ) );
				retroVec = transformDirectionByInverseViewMatrix( retroVec, viewMatrix );
				vec4 envMapColor = textureLod( envMap, envMapRotation * retroVec, roughnessToMip( roughness ) );
				return envMapColor.rgb * envMapIntensity;
			#else
				return vec3( 0.0 );
			#endif
		}
	#endif
	#ifdef USE_ANISOTROPY
		vec3 getIBLAnisotropyRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
			#ifdef ENVMAP_TYPE_PMREM
				return getIBLRadiance( viewDir, getAnisotropyBentNormal( viewDir, normal, roughness, bitangent, anisotropy ), roughness );
			#else
				return vec3( 0.0 );
			#endif
		}
		#ifdef USE_RETROREFLECTION
			vec3 getIBLAnisotropyRetroRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
				#ifdef ENVMAP_TYPE_PMREM
					return getIBLRetroRadiance( viewDir, getAnisotropyBentNormal( viewDir, normal, roughness, bitangent, anisotropy ), roughness );
				#else
					return vec3( 0.0 );
				#endif
			}
		#endif
	#endif
#endif`,Cm=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Pm=`varying vec3 vViewPosition;
struct ToonMaterial {
	vec3 diffuseColor;
};
void RE_Direct_Toon( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 irradiance = getGradientIrradiance( geometryNormal, directLight.direction ) * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Toon( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Toon
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Im=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Lm=`varying vec3 vViewPosition;
struct BlinnPhongMaterial {
	vec3 diffuseColor;
	vec3 specularColor;
	float specularShininess;
	float specularStrength;
};
void RE_Direct_BlinnPhong( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
	reflectedLight.directSpecular += irradiance * BRDF_BlinnPhong( directLight.direction, geometryViewDir, geometryNormal, material.specularColor, material.specularShininess ) * material.specularStrength;
}
void RE_IndirectDiffuse_BlinnPhong( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_BlinnPhong
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Dm=`PhysicalMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.diffuseContribution = diffuseColor.rgb * ( 1.0 - metalnessFactor );
material.metalness = metalnessFactor;
vec3 dxy = max( abs( dFdx( nonPerturbedNormal ) ), abs( dFdy( nonPerturbedNormal ) ) );
float geometryRoughness = max( max( dxy.x, dxy.y ), dxy.z );
material.roughness = max( roughnessFactor, 0.045 );
material.roughness += geometryRoughness;
material.roughness = min( material.roughness, 1.0 );
#ifdef USE_DIFFUSE_ROUGHNESS
	float diffuseRoughnessFactor = diffuseRoughness;
	#ifdef USE_DIFFUSE_ROUGHNESSMAP
		diffuseRoughnessFactor *= texture2D( diffuseRoughnessMap, vDiffuseRoughnessMapUv ).r;
	#endif
	material.diffuseRoughness = saturate( diffuseRoughnessFactor );
#endif
#ifdef IOR
	material.ior = ior;
	#ifdef USE_SPECULAR
		float specularIntensityFactor = specularIntensity;
		vec3 specularColorFactor = specularColor;
		#ifdef USE_SPECULAR_COLORMAP
			specularColorFactor *= texture2D( specularColorMap, vSpecularColorMapUv ).rgb;
		#endif
		#ifdef USE_SPECULAR_INTENSITYMAP
			specularIntensityFactor *= texture2D( specularIntensityMap, vSpecularIntensityMapUv ).a;
		#endif
		material.specularF90 = mix( specularIntensityFactor, 1.0, metalnessFactor );
	#else
		float specularIntensityFactor = 1.0;
		vec3 specularColorFactor = vec3( 1.0 );
		material.specularF90 = 1.0;
	#endif
	material.specularColor = min( pow2( ( material.ior - 1.0 ) / ( material.ior + 1.0 ) ) * specularColorFactor, vec3( 1.0 ) ) * specularIntensityFactor;
	material.specularColorBlended = mix( material.specularColor, diffuseColor.rgb, metalnessFactor );
#else
	material.specularColor = vec3( 0.04 );
	material.specularColorBlended = mix( material.specularColor, diffuseColor.rgb, metalnessFactor );
	material.specularF90 = 1.0;
#endif
#ifdef USE_CLEARCOAT
	material.clearcoat = clearcoat;
	material.clearcoatRoughness = clearcoatRoughness;
	material.clearcoatF0 = vec3( 0.04 );
	material.clearcoatF90 = 1.0;
	#ifdef USE_CLEARCOATMAP
		material.clearcoat *= texture2D( clearcoatMap, vClearcoatMapUv ).x;
	#endif
	#ifdef USE_CLEARCOAT_ROUGHNESSMAP
		material.clearcoatRoughness *= texture2D( clearcoatRoughnessMap, vClearcoatRoughnessMapUv ).y;
	#endif
	material.clearcoat = saturate( material.clearcoat );	material.clearcoatRoughness = max( material.clearcoatRoughness, 0.045 );
	material.clearcoatRoughness += geometryRoughness;
	material.clearcoatRoughness = min( material.clearcoatRoughness, 1.0 );
#endif
#ifdef USE_DISPERSION
	material.dispersion = dispersion;
#endif
#ifdef USE_RETROREFLECTION
	material.retroreflectivity = retroreflectivity;
#endif
#ifdef USE_IRIDESCENCE
	material.iridescence = iridescence;
	material.iridescenceIOR = iridescenceIOR;
	#ifdef USE_IRIDESCENCEMAP
		material.iridescence *= texture2D( iridescenceMap, vIridescenceMapUv ).r;
	#endif
	#ifdef USE_IRIDESCENCE_THICKNESSMAP
		material.iridescenceThickness = (iridescenceThicknessMaximum - iridescenceThicknessMinimum) * texture2D( iridescenceThicknessMap, vIridescenceThicknessMapUv ).g + iridescenceThicknessMinimum;
	#else
		material.iridescenceThickness = iridescenceThicknessMaximum;
	#endif
#endif
#ifdef USE_SHEEN
	material.sheenColor = sheenColor;
	#ifdef USE_SHEEN_COLORMAP
		material.sheenColor *= texture2D( sheenColorMap, vSheenColorMapUv ).rgb;
	#endif
	material.sheenRoughness = clamp( sheenRoughness, 0.0001, 1.0 );
	#ifdef USE_SHEEN_ROUGHNESSMAP
		material.sheenRoughness *= texture2D( sheenRoughnessMap, vSheenRoughnessMapUv ).a;
	#endif
#endif
#ifdef USE_ANISOTROPY
	#ifdef USE_ANISOTROPYMAP
		mat2 anisotropyMat = mat2( anisotropyVector.x, anisotropyVector.y, - anisotropyVector.y, anisotropyVector.x );
		vec3 anisotropyPolar = texture2D( anisotropyMap, vAnisotropyMapUv ).rgb;
		vec2 anisotropyV = anisotropyMat * normalize( 2.0 * anisotropyPolar.rg - vec2( 1.0 ) ) * anisotropyPolar.b;
	#else
		vec2 anisotropyV = anisotropyVector;
	#endif
	material.anisotropy = length( anisotropyV );
	if( material.anisotropy == 0.0 ) {
		anisotropyV = vec2( 1.0, 0.0 );
	} else {
		anisotropyV /= material.anisotropy;
		material.anisotropy = saturate( material.anisotropy );
	}
	material.alphaT = mix( pow2( material.roughness ), 1.0, pow2( material.anisotropy ) );
	material.anisotropyT = tbn[ 0 ] * anisotropyV.x + tbn[ 1 ] * anisotropyV.y;
	material.anisotropyB = tbn[ 1 ] * anisotropyV.x - tbn[ 0 ] * anisotropyV.y;
#endif`,km=`uniform sampler2D dfgLUT;
struct PhysicalMaterial {
	vec3 diffuseColor;
	vec3 diffuseContribution;
	vec3 specularColor;
	vec3 specularColorBlended;
	float roughness;
	float metalness;
	float specularF90;
	float dispersion;
	vec2 dfg;
	vec3 multiScatteringCompensation;
	#ifdef USE_DIFFUSE_ROUGHNESS
		float diffuseRoughness;
	#endif
	#ifdef USE_RETROREFLECTION
		float retroreflectivity;
	#endif
	#ifdef USE_CLEARCOAT
		float clearcoat;
		float clearcoatRoughness;
		vec3 clearcoatF0;
		float clearcoatF90;
	#endif
	#ifdef USE_IRIDESCENCE
		float iridescence;
		float iridescenceIOR;
		float iridescenceThickness;
		vec3 iridescenceFresnel;
		vec3 iridescenceF0Dielectric;
		vec3 iridescenceF0Metallic;
	#endif
	#ifdef USE_SHEEN
		vec3 sheenColor;
		float sheenRoughness;
	#endif
	#ifdef IOR
		float ior;
	#endif
	#ifdef USE_TRANSMISSION
		float transmission;
		float transmissionAlpha;
		float thickness;
		float attenuationDistance;
		vec3 attenuationColor;
	#endif
	#ifdef USE_ANISOTROPY
		float anisotropy;
		float alphaT;
		vec3 anisotropyT;
		vec3 anisotropyB;
	#endif
};
vec3 clearcoatSpecularDirect = vec3( 0.0 );
vec3 clearcoatSpecularIndirect = vec3( 0.0 );
vec3 sheenSpecularDirect = vec3( 0.0 );
vec3 sheenSpecularIndirect = vec3(0.0 );
vec3 Schlick_to_F0( const in vec3 f, const in float f90, const in float dotVH ) {
    float x = clamp( 1.0 - dotVH, 0.0, 1.0 );
    float x2 = x * x;
    float x5 = clamp( x * x2 * x2, 0.0, 0.9999 );
    return ( f - vec3( f90 ) * x5 ) / ( 1.0 - x5 );
}
#ifdef USE_DIFFUSE_ROUGHNESS
	const float EON_EPSILON = 1e-7;
	float FON_DirectionalAlbedo( const in float mu, const in float roughness, const in float A ) {
		float muComp = 1.0 - mu;
		float gOverPi = muComp * ( 0.0571085289 + muComp * ( 0.491881867 + muComp * ( - 0.332181442 + muComp * 0.0714429953 ) ) );
		return A * ( 1.0 + roughness * gOverPi );
	}
	vec3 BRDF_EON( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in vec3 diffuseColor, const in float roughness ) {
		vec3 rho = saturate( diffuseColor );
		if ( roughness <= EON_EPSILON ) return BRDF_Lambert( rho );
		float dotNL = saturate( dot( normal, lightDir ) );
		float dotNV = saturate( dot( normal, viewDir ) );
		float s = dot( lightDir, viewDir ) - dotNL * dotNV;
		float sOverT = ( s > 0.0 ) ? s / max( max( dotNL, dotNV ), EON_EPSILON ) : s;
		float A = 1.0 / ( 1.0 + ( 0.5 - 2.0 / ( 3.0 * PI ) ) * roughness );
		vec3 singleScatter = rho * RECIPROCAL_PI * A * ( 1.0 + roughness * sOverT );
		float averageAlbedo = A * ( 1.0 + ( 2.0 / 3.0 - 28.0 / ( 15.0 * PI ) ) * roughness );
		float albedoV = FON_DirectionalAlbedo( dotNV, roughness, A );
		float albedoL = FON_DirectionalAlbedo( dotNL, roughness, A );
		vec3 rhoMultiScatter = rho * rho * averageAlbedo / max( vec3( EON_EPSILON ), vec3( 1.0 ) - rho * ( 1.0 - averageAlbedo ) );
		vec3 multiScatter = rhoMultiScatter * RECIPROCAL_PI
			* max( EON_EPSILON, 1.0 - albedoV )
			* max( EON_EPSILON, 1.0 - albedoL )
			/ max( EON_EPSILON, 1.0 - averageAlbedo );
		return singleScatter + multiScatter;
	}
	vec3 EON_DirectionalAlbedo( const in vec3 diffuseColor, const in float roughness, const in float dotNV ) {
		vec3 rho = saturate( diffuseColor );
		if ( roughness <= EON_EPSILON ) return rho;
		float A = 1.0 / ( 1.0 + ( 0.5 - 2.0 / ( 3.0 * PI ) ) * roughness );
		float directionalAlbedo = FON_DirectionalAlbedo( dotNV, roughness, A );
		float averageAlbedo = A * ( 1.0 + ( 2.0 / 3.0 - 28.0 / ( 15.0 * PI ) ) * roughness );
		vec3 rhoMultiScatter = rho * rho * averageAlbedo / max( vec3( EON_EPSILON ), vec3( 1.0 ) - rho * ( 1.0 - averageAlbedo ) );
		return rho * directionalAlbedo + rhoMultiScatter * ( 1.0 - directionalAlbedo );
	}
#endif
float V_GGX_SmithCorrelated( const in float alpha, const in float dotNL, const in float dotNV ) {
	float a2 = pow2( alpha );
	float gv = dotNL * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNV ) );
	float gl = dotNV * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNL ) );
	return 0.5 / max( gv + gl, EPSILON );
}
float D_GGX( const in float alpha, const in float dotNH ) {
	float a2 = pow2( alpha );
	float denom = pow2( dotNH ) * ( a2 - 1.0 ) + 1.0;
	return RECIPROCAL_PI * a2 / pow2( denom );
}
#ifdef USE_ANISOTROPY
	float V_GGX_SmithCorrelated_Anisotropic( const in float alphaT, const in float alphaB, const in float dotTV, const in float dotBV, const in float dotTL, const in float dotBL, const in float dotNV, const in float dotNL ) {
		float gv = dotNL * length( vec3( alphaT * dotTV, alphaB * dotBV, dotNV ) );
		float gl = dotNV * length( vec3( alphaT * dotTL, alphaB * dotBL, dotNL ) );
		return 0.5 / max( gv + gl, EPSILON );
	}
	float D_GGX_Anisotropic( const in float alphaT, const in float alphaB, const in float dotNH, const in float dotTH, const in float dotBH ) {
		float a2 = alphaT * alphaB;
		highp vec3 v = vec3( alphaB * dotTH, alphaT * dotBH, a2 * dotNH );
		highp float v2 = dot( v, v );
		float w2 = a2 / v2;
		return RECIPROCAL_PI * a2 * pow2 ( w2 );
	}
#endif
#ifdef USE_CLEARCOAT
	vec3 BRDF_GGX_Clearcoat( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material) {
		vec3 f0 = material.clearcoatF0;
		float f90 = material.clearcoatF90;
		float roughness = max( material.clearcoatRoughness, 0.045 );
		float alpha = pow2( roughness );
		vec3 halfDir = normalize( lightDir + viewDir );
		float dotNL = saturate( dot( normal, lightDir ) );
		float dotNV = saturate( dot( normal, viewDir ) );
		float dotNH = saturate( dot( normal, halfDir ) );
		float dotVH = saturate( dot( viewDir, halfDir ) );
		vec3 F = F_Schlick( f0, f90, dotVH );
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
		return F * ( V * D );
	}
#endif
vec3 BRDF_GGX( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material ) {
	vec3 f0 = material.specularColorBlended;
	float f90 = material.specularF90;
	float roughness = max( material.roughness, 0.045 );
	float alpha = pow2( roughness );
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( f0, f90, dotVH );
	#ifdef USE_IRIDESCENCE
		F = mix( F, material.iridescenceFresnel, material.iridescence );
	#endif
	#ifdef USE_ANISOTROPY
		float dotTL = dot( material.anisotropyT, lightDir );
		float dotTV = dot( material.anisotropyT, viewDir );
		float dotTH = dot( material.anisotropyT, halfDir );
		float dotBL = dot( material.anisotropyB, lightDir );
		float dotBV = dot( material.anisotropyB, viewDir );
		float dotBH = dot( material.anisotropyB, halfDir );
		float alphaT = max( material.alphaT, alpha );
		float V = V_GGX_SmithCorrelated_Anisotropic( alphaT, alpha, dotTV, dotBV, dotTL, dotBL, dotNV, dotNL );
		float D = D_GGX_Anisotropic( alphaT, alpha, dotNH, dotTH, dotBH );
	#else
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
	#endif
	return F * ( V * D );
}
vec2 LTC_Uv( const in vec3 N, const in vec3 V, const in float roughness ) {
	const float LUT_SIZE = 64.0;
	const float LUT_SCALE = ( LUT_SIZE - 1.0 ) / LUT_SIZE;
	const float LUT_BIAS = 0.5 / LUT_SIZE;
	float dotNV = saturate( dot( N, V ) );
	vec2 uv = vec2( roughness, sqrt( 1.0 - dotNV ) );
	uv = uv * LUT_SCALE + LUT_BIAS;
	return uv;
}
float LTC_ClippedSphereFormFactor( const in vec3 f ) {
	float l = length( f );
	return max( ( l * l + f.z ) / ( l + 1.0 ), 0.0 );
}
vec3 LTC_EdgeVectorFormFactor( const in vec3 v1, const in vec3 v2 ) {
	float x = dot( v1, v2 );
	float y = abs( x );
	float a = 0.8543985 + ( 0.4965155 + 0.0145206 * y ) * y;
	float b = 3.4175940 + ( 4.1616724 + y ) * y;
	float v = a / b;
	float theta_sintheta = ( x > 0.0 ) ? v : 0.5 * inversesqrt( max( 1.0 - x * x, 1e-7 ) ) - v;
	return cross( v1, v2 ) * theta_sintheta;
}
vec3 LTC_Evaluate( const in vec3 N, const in vec3 V, const in vec3 P, const in mat3 mInv, const in vec3 rectCoords[ 4 ] ) {
	vec3 v1 = rectCoords[ 1 ] - rectCoords[ 0 ];
	vec3 v2 = rectCoords[ 3 ] - rectCoords[ 0 ];
	vec3 lightNormal = cross( v1, v2 );
	if( dot( lightNormal, P - rectCoords[ 0 ] ) < 0.0 ) return vec3( 0.0 );
	vec3 T1, T2;
	T1 = normalize( V - N * dot( V, N ) );
	T2 = - cross( N, T1 );
	mat3 mat = mInv * transpose( mat3( T1, T2, N ) );
	vec3 coords[ 4 ];
	coords[ 0 ] = mat * ( rectCoords[ 0 ] - P );
	coords[ 1 ] = mat * ( rectCoords[ 1 ] - P );
	coords[ 2 ] = mat * ( rectCoords[ 2 ] - P );
	coords[ 3 ] = mat * ( rectCoords[ 3 ] - P );
	coords[ 0 ] = normalize( coords[ 0 ] );
	coords[ 1 ] = normalize( coords[ 1 ] );
	coords[ 2 ] = normalize( coords[ 2 ] );
	coords[ 3 ] = normalize( coords[ 3 ] );
	vec3 vectorFormFactor = vec3( 0.0 );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 0 ], coords[ 1 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 1 ], coords[ 2 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 2 ], coords[ 3 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 3 ], coords[ 0 ] );
	float result = LTC_ClippedSphereFormFactor( vectorFormFactor );
	return vec3( result );
}
#if defined( USE_SHEEN )
float D_Charlie( float roughness, float dotNH ) {
	float alpha = pow2( roughness );
	float invAlpha = 1.0 / alpha;
	float cos2h = dotNH * dotNH;
	float sin2h = max( 1.0 - cos2h, 0.0078125 );
	return ( 2.0 + invAlpha ) * pow( sin2h, invAlpha * 0.5 ) / ( 2.0 * PI );
}
float V_Neubelt( float dotNV, float dotNL ) {
	return saturate( 1.0 / ( 4.0 * ( dotNL + dotNV - dotNL * dotNV ) ) );
}
vec3 BRDF_Sheen( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, vec3 sheenColor, const in float sheenRoughness ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float D = D_Charlie( sheenRoughness, dotNH );
	float V = V_Neubelt( dotNV, dotNL );
	return sheenColor * ( D * V );
}
#endif
float IBLSheenBRDF( const in vec3 normal, const in vec3 viewDir, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	float r2 = roughness * roughness;
	float rInv = 1.0 / ( roughness + 0.1 );
	float a = -1.9362 + 1.0678 * roughness + 0.4573 * r2 - 0.8469 * rInv;
	float b = -0.6014 + 0.5538 * roughness - 0.4670 * r2 - 0.1255 * rInv;
	float DG = exp( a * dotNV + b );
	return saturate( DG );
}
vec3 EnvironmentBRDF( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	vec2 fab = textureLod( dfgLUT, vec2( roughness, dotNV ), 0.0 ).rg;
	return specularColor * fab.x + specularF90 * fab.y;
}
#ifdef USE_IRIDESCENCE
void computeMultiscatteringIridescence( const in vec2 fab, const in vec3 specularColor, const in float specularF90, const in float iridescence, const in vec3 iridescenceF0, inout vec3 singleScatter, inout vec3 multiScatter ) {
#else
void computeMultiscattering( const in vec2 fab, const in vec3 specularColor, const in float specularF90, inout vec3 singleScatter, inout vec3 multiScatter ) {
#endif
	#ifdef USE_IRIDESCENCE
		vec3 Fr = mix( specularColor, iridescenceF0, iridescence );
	#else
		vec3 Fr = specularColor;
	#endif
	vec3 FssEss = Fr * fab.x + specularF90 * fab.y;
	float Ess = fab.x + fab.y;
	float Ems = 1.0 - Ess;
	vec3 Favg = Fr + ( 1.0 - Fr ) * 0.047619;	vec3 Fms = FssEss * Favg / ( 1.0 - Ems * Favg );
	singleScatter += FssEss;
	multiScatter += Fms * Ems;
}
#if NUM_RECT_AREA_LIGHTS > 0
	void RE_Direct_RectArea_Physical( const in RectAreaLight rectAreaLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
		vec3 normal = geometryNormal;
		vec3 viewDir = geometryViewDir;
		vec3 position = geometryPosition;
		vec3 lightPos = rectAreaLight.position;
		vec3 halfWidth = rectAreaLight.halfWidth;
		vec3 halfHeight = rectAreaLight.halfHeight;
		vec3 lightColor = rectAreaLight.color;
		float roughness = material.roughness;
		vec3 rectCoords[ 4 ];
		rectCoords[ 0 ] = lightPos + halfWidth - halfHeight;		rectCoords[ 1 ] = lightPos - halfWidth - halfHeight;
		rectCoords[ 2 ] = lightPos - halfWidth + halfHeight;
		rectCoords[ 3 ] = lightPos + halfWidth + halfHeight;
		vec2 uv = LTC_Uv( normal, viewDir, roughness );
		vec4 t1 = textureLod( ltc_1, uv, 0.0 );
		vec4 t2 = textureLod( ltc_2, uv, 0.0 );
		mat3 mInv = mat3(
			vec3( t1.x, 0, t1.y ),
			vec3(    0, 1,    0 ),
			vec3( t1.z, 0, t1.w )
		);
		vec3 fresnel = ( material.specularColorBlended * t2.x + ( material.specularF90 - material.specularColorBlended ) * t2.y );
		reflectedLight.directSpecular += lightColor * fresnel * LTC_Evaluate( normal, viewDir, position, mInv, rectCoords );
		reflectedLight.directDiffuse += lightColor * material.diffuseContribution * LTC_Evaluate( normal, viewDir, position, mat3( 1.0 ), rectCoords );
		#ifdef USE_CLEARCOAT
			vec3 Ncc = geometryClearcoatNormal;
			vec2 uvClearcoat = LTC_Uv( Ncc, viewDir, material.clearcoatRoughness );
			vec4 t1Clearcoat = textureLod( ltc_1, uvClearcoat, 0.0 );
			vec4 t2Clearcoat = textureLod( ltc_2, uvClearcoat, 0.0 );
			mat3 mInvClearcoat = mat3(
				vec3( t1Clearcoat.x, 0, t1Clearcoat.y ),
				vec3(             0, 1,             0 ),
				vec3( t1Clearcoat.z, 0, t1Clearcoat.w )
			);
			vec3 fresnelClearcoat = material.clearcoatF0 * t2Clearcoat.x + ( material.clearcoatF90 - material.clearcoatF0 ) * t2Clearcoat.y;
			clearcoatSpecularDirect += lightColor * fresnelClearcoat * LTC_Evaluate( Ncc, viewDir, position, mInvClearcoat, rectCoords );
		#endif
	}
#endif
void RE_Direct_Physical( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	#ifdef USE_CLEARCOAT
		float dotNLcc = saturate( dot( geometryClearcoatNormal, directLight.direction ) );
		vec3 ccIrradiance = dotNLcc * directLight.color;
		clearcoatSpecularDirect += ccIrradiance * BRDF_GGX_Clearcoat( directLight.direction, geometryViewDir, geometryClearcoatNormal, material );
	#endif
	#ifdef USE_SHEEN
 
 		sheenSpecularDirect += irradiance * BRDF_Sheen( directLight.direction, geometryViewDir, geometryNormal, material.sheenColor, material.sheenRoughness );
 
 		float sheenAlbedoV = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
 		float sheenAlbedoL = IBLSheenBRDF( geometryNormal, directLight.direction, material.sheenRoughness );
 
 		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * max( sheenAlbedoV, sheenAlbedoL );
 
 		irradiance *= sheenEnergyComp;
 
 	#endif
	vec3 specularBRDF = BRDF_GGX( directLight.direction, geometryViewDir, geometryNormal, material );
	#ifdef USE_RETROREFLECTION
		vec3 retroViewDir = reflect( - geometryViewDir, geometryNormal );
		vec3 retroSpecularBRDF = BRDF_GGX( directLight.direction, retroViewDir, geometryNormal, material );
		specularBRDF = mix( specularBRDF, retroSpecularBRDF, saturate( material.retroreflectivity ) );
	#endif
	reflectedLight.directSpecular += irradiance * specularBRDF * material.multiScatteringCompensation;
	vec3 halfDir = normalize( directLight.direction + geometryViewDir );
	float dotVH = saturate( dot( geometryViewDir, halfDir ) );
	vec3 F = F_Schlick( material.specularColor, material.specularF90, dotVH );
	#ifdef USE_RETROREFLECTION
		vec3 retroHalfDir = normalize( directLight.direction + retroViewDir );
		float dotRetroVH = saturate( dot( retroViewDir, retroHalfDir ) );
		vec3 retroF = F_Schlick( material.specularColor, material.specularF90, dotRetroVH );
		F = mix( F, retroF, saturate( material.retroreflectivity ) );
	#endif
	#ifdef USE_DIFFUSE_ROUGHNESS
		vec3 diffuseBRDF = BRDF_EON( directLight.direction, geometryViewDir, geometryNormal, material.diffuseColor, material.diffuseRoughness ) * ( 1.0 - material.metalness );
	#else
		vec3 diffuseBRDF = BRDF_Lambert( material.diffuseContribution );
	#endif
	reflectedLight.directDiffuse += irradiance * diffuseBRDF * ( 1.0 - F );
}
void RE_IndirectDiffuse_Physical( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 singleScattering = vec3( 0.0 );
	vec3 multiScattering = vec3( 0.0 );
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( material.dfg, material.specularColor, material.specularF90, material.iridescence, material.iridescenceF0Dielectric, singleScattering, multiScattering );
	#else
		computeMultiscattering( material.dfg, material.specularColor, material.specularF90, singleScattering, multiScattering );
	#endif
	#ifdef USE_DIFFUSE_ROUGHNESS
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		vec3 diffuseAlbedo = EON_DirectionalAlbedo( material.diffuseColor, material.diffuseRoughness, dotNV ) * ( 1.0 - material.metalness );
		vec3 diffuse = irradiance * RECIPROCAL_PI * diffuseAlbedo * ( 1.0 - singleScattering - multiScattering );
	#else
		vec3 diffuse = irradiance * BRDF_Lambert( material.diffuseContribution ) * ( 1.0 - singleScattering - multiScattering );
	#endif
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		sheenSpecularIndirect += irradiance * material.sheenColor * sheenAlbedo * RECIPROCAL_PI;
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		diffuse *= sheenEnergyComp;
	#endif
	reflectedLight.indirectDiffuse += diffuse;
}
void RE_IndirectSpecular_Physical( const in vec3 radiance, const in vec3 clearcoatRadiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight) {
	#ifdef USE_CLEARCOAT
		clearcoatSpecularIndirect += clearcoatRadiance * EnvironmentBRDF( geometryClearcoatNormal, geometryViewDir, material.clearcoatF0, material.clearcoatF90, material.clearcoatRoughness );
	#endif
	vec3 singleScatteringDielectric = vec3( 0.0 );
	vec3 multiScatteringDielectric = vec3( 0.0 );
	vec3 singleScatteringMetallic = vec3( 0.0 );
	vec3 multiScatteringMetallic = vec3( 0.0 );
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( material.dfg, material.specularColor, material.specularF90, material.iridescence, material.iridescenceF0Dielectric, singleScatteringDielectric, multiScatteringDielectric );
		computeMultiscatteringIridescence( material.dfg, material.diffuseColor, material.specularF90, material.iridescence, material.iridescenceF0Metallic, singleScatteringMetallic, multiScatteringMetallic );
	#else
		computeMultiscattering( material.dfg, material.specularColor, material.specularF90, singleScatteringDielectric, multiScatteringDielectric );
		computeMultiscattering( material.dfg, material.diffuseColor, material.specularF90, singleScatteringMetallic, multiScatteringMetallic );
	#endif
	vec3 singleScattering = mix( singleScatteringDielectric, singleScatteringMetallic, material.metalness );
	vec3 multiScattering = mix( multiScatteringDielectric, multiScatteringMetallic, material.metalness );
	vec3 indirectSpecular = radiance * ( singleScattering + multiScattering );
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		indirectSpecular *= sheenEnergyComp;
	#endif
	reflectedLight.indirectSpecular += indirectSpecular;
}
#define RE_Direct				RE_Direct_Physical
#define RE_Direct_RectArea		RE_Direct_RectArea_Physical
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Physical
#define RE_IndirectSpecular		RE_IndirectSpecular_Physical
float computeSpecularOcclusion( const in float dotNV, const in float ambientOcclusion, const in float roughness ) {
	return saturate( pow( dotNV + ambientOcclusion, exp2( - 16.0 * roughness - 1.0 ) ) - 1.0 + ambientOcclusion );
}
vec3 computeMultiBounceOcclusion( const in float visibility, const in vec3 albedo ) {
	vec3 a = 2.0404 * albedo - 0.3324;
	vec3 b = - 4.7951 * albedo + 0.6417;
	vec3 c = 2.7552 * albedo + 0.6903;
	return max( vec3( visibility ), ( ( visibility * a + b ) * visibility + c ) * visibility );
}`,Nm=`
vec3 geometryPosition = - vViewPosition;
vec3 geometryNormal = normal;
vec3 geometryViewDir = ( isOrthographic ) ? vec3( 0, 0, 1 ) : normalize( vViewPosition );
vec3 geometryClearcoatNormal = vec3( 0.0 );
#ifdef USE_CLEARCOAT
	geometryClearcoatNormal = clearcoatNormal;
#endif
#ifdef USE_IRIDESCENCE
	float dotNVi = saturate( dot( normal, geometryViewDir ) );
	if ( material.iridescenceThickness == 0.0 ) {
		material.iridescence = 0.0;
	} else {
		material.iridescence = saturate( material.iridescence );
	}
	if ( material.iridescence > 0.0 ) {
		vec3 iridescenceFresnelDielectric = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.specularColor );
		vec3 iridescenceFresnelMetallic = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.diffuseColor );
		material.iridescenceFresnel = mix( iridescenceFresnelDielectric, iridescenceFresnelMetallic, material.metalness );
		material.iridescenceF0Dielectric = Schlick_to_F0( iridescenceFresnelDielectric, 1.0, dotNVi );
		material.iridescenceF0Metallic = Schlick_to_F0( iridescenceFresnelMetallic, 1.0, dotNVi );
	}
#endif
#ifdef STANDARD
	float dotNVms = saturate( dot( geometryNormal, geometryViewDir ) );
	material.dfg = textureLod( dfgLUT, vec2( material.roughness, dotNVms ), 0.0 ).rg;
	#if ( NUM_SUN_LIGHTS > 0 || NUM_DIR_LIGHTS > 0 || NUM_POINT_LIGHTS > 0 || NUM_SPOT_LIGHTS > 0 )
		float EssMs = material.dfg.x + material.dfg.y;
		material.multiScatteringCompensation = 1.0 + material.specularColorBlended * ( 1.0 / EssMs - 1.0 );
	#endif
#endif
IncidentLight directLight;
#if ( NUM_POINT_LIGHTS > 0 ) && defined( RE_Direct )
	PointLight pointLight;
	#if defined( USE_SHADOWMAP ) && NUM_POINT_LIGHT_SHADOWS > 0
	PointLightShadow pointLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHTS; i ++ ) {
		pointLight = pointLights[ i ];
		getPointLightInfo( pointLight, geometryPosition, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_POINT_LIGHT_SHADOWS ) && ( defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_BASIC ) )
		pointLightShadow = pointLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getPointShadow( pointShadowMap[ i ], pointLightShadow.shadowMapSize, pointLightShadow.shadowIntensity, pointLightShadow.shadowBias, pointLightShadow.shadowRadius, vPointShadowCoord[ i ], pointLightShadow.shadowCameraNear, pointLightShadow.shadowCameraFar ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_SPOT_LIGHTS > 0 ) && defined( RE_Direct )
	SpotLight spotLight;
	vec4 spotColor;
	vec3 spotLightCoord;
	bool inSpotLightMap;
	#if defined( USE_SHADOWMAP ) && NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHTS; i ++ ) {
		spotLight = spotLights[ i ];
		getSpotLightInfo( spotLight, geometryPosition, directLight );
		#if ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#define SPOT_LIGHT_MAP_INDEX UNROLLED_LOOP_INDEX
		#elif ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		#define SPOT_LIGHT_MAP_INDEX NUM_SPOT_LIGHT_MAPS
		#else
		#define SPOT_LIGHT_MAP_INDEX ( UNROLLED_LOOP_INDEX - NUM_SPOT_LIGHT_SHADOWS + NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#endif
		#if ( SPOT_LIGHT_MAP_INDEX < NUM_SPOT_LIGHT_MAPS )
			spotLightCoord = vSpotLightCoord[ i ].xyz / vSpotLightCoord[ i ].w;
			inSpotLightMap = all( lessThan( abs( spotLightCoord * 2. - 1. ), vec3( 1.0 ) ) );
			spotColor = texture2D( spotLightMap[ SPOT_LIGHT_MAP_INDEX ], spotLightCoord.xy );
			directLight.color = inSpotLightMap ? directLight.color * spotColor.rgb : directLight.color;
		#endif
		#undef SPOT_LIGHT_MAP_INDEX
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		spotLightShadow = spotLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( spotShadowMap[ i ], spotLightShadow.shadowMapSize, spotLightShadow.shadowIntensity, spotLightShadow.shadowBias, spotLightShadow.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_SUN_LIGHTS > 0 ) && defined( RE_Direct )
	SunLight sunLight;
	#if defined( USE_SHADOWMAP ) && NUM_SUN_LIGHT_SHADOWS > 0
	SunLightShadow sunLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SUN_LIGHTS; i ++ ) {
		sunLight = sunLights[ i ];
		getSunLightInfo( sunLight, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SUN_LIGHT_SHADOWS )
		sunLightShadow = sunLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getSunShadow( sunShadowMap[ i ], sunLightShadow, UNROLLED_LOOP_INDEX ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_DIR_LIGHTS > 0 ) && defined( RE_Direct )
	DirectionalLight directionalLight;
	#if defined( USE_SHADOWMAP ) && NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHTS; i ++ ) {
		directionalLight = directionalLights[ i ];
		getDirectionalLightInfo( directionalLight, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_DIR_LIGHT_SHADOWS )
		directionalLightShadow = directionalLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( directionalShadowMap[ i ], directionalLightShadow.shadowMapSize, directionalLightShadow.shadowIntensity, directionalLightShadow.shadowBias, directionalLightShadow.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_RECT_AREA_LIGHTS > 0 ) && defined( RE_Direct_RectArea )
	RectAreaLight rectAreaLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_RECT_AREA_LIGHTS; i ++ ) {
		rectAreaLight = rectAreaLights[ i ];
		RE_Direct_RectArea( rectAreaLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if defined( RE_IndirectDiffuse )
	vec3 irradiance = getAmbientLightIrradiance( ambientLightColor );
	#if ( NUM_HEMI_LIGHTS > 0 )
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_HEMI_LIGHTS; i ++ ) {
			irradiance += getHemisphereLightIrradiance( hemisphereLights[ i ], geometryNormal );
		}
		#pragma unroll_loop_end
	#endif
	#if NUM_LIGHT_PROBE_GRIDS > 0
		vec3 probeWorldPos = ( ( vec4( geometryPosition, 1.0 ) - viewMatrix[ 3 ] ) * viewMatrix ).xyz;
		vec3 probeWorldNormal = transformNormalByInverseViewMatrix( geometryNormal, viewMatrix );
		int probeGrid = - 1;
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_LIGHT_PROBE_GRIDS; i ++ ) {
			if ( isInsideLightProbeGrid( probeWorldPos, probeWorldNormal, probesMin[ i ], probesMax[ i ], probesResolution[ i ] ) ) probeGrid = UNROLLED_LOOP_INDEX;
		}
		#pragma unroll_loop_end
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_LIGHT_PROBE_GRIDS; i ++ ) {
			if ( probeGrid == UNROLLED_LOOP_INDEX ) irradiance += getLightProbeGridIrradiance( probesSH[ i ], probesMin[ i ], probesMax[ i ], probesResolution[ i ], probeWorldPos, probeWorldNormal ) * probesIntensity[ i ];
		}
		#pragma unroll_loop_end
	#endif
#endif
#if defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		vec3 radianceNormal = getAnisotropyBentNormal( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		vec3 radianceNormal = geometryNormal;
	#endif
	vec3 radiance = getIndirectLightRadiance( reflect( - geometryViewDir, radianceNormal ), radianceNormal, material.roughness );
	#ifdef USE_RETROREFLECTION
		radiance = mix( radiance, getIndirectLightRadiance( geometryViewDir, radianceNormal, material.roughness ), saturate( material.retroreflectivity ) );
	#endif
	vec3 clearcoatRadiance = vec3( 0.0 );
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIndirectLightRadiance( reflect( - geometryViewDir, geometryClearcoatNormal ), geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,Fm=`#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( ENVMAP_TYPE_PMREM )
		#if defined( STANDARD ) || defined( LAMBERT ) || defined( PHONG )
			irradiance += getIBLIrradiance( geometryNormal );
		#endif
	#endif
#endif
#if defined( USE_ENVMAP ) && defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		vec3 iblRadiance = getIBLAnisotropyRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		vec3 iblRadiance = getIBLRadiance( geometryViewDir, geometryNormal, material.roughness );
	#endif
	#ifdef USE_RETROREFLECTION
		#ifdef USE_ANISOTROPY
			vec3 retroIBLRadiance = getIBLAnisotropyRetroRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
		#else
			vec3 retroIBLRadiance = getIBLRetroRadiance( geometryViewDir, geometryNormal, material.roughness );
		#endif
		iblRadiance = mix( iblRadiance, retroIBLRadiance, saturate( material.retroreflectivity ) );
	#endif
	radiance += iblRadiance;
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIBLRadiance( geometryViewDir, geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,Um=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Om=`#if NUM_LIGHT_PROBE_GRIDS > 0
uniform highp sampler3D probesSH[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMin[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMax[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesResolution[ NUM_LIGHT_PROBE_GRIDS ];
uniform float probesIntensity[ NUM_LIGHT_PROBE_GRIDS ];
bool isInsideLightProbeGrid( vec3 worldPos, vec3 worldNormal, vec3 probesMin, vec3 probesMax, vec3 probesResolution ) {
	vec3 spacing = ( probesMax - probesMin ) / probesResolution;
	vec3 samplePos = worldPos + worldNormal * spacing * 0.5 * step( 1.5, probesResolution );
	vec3 margin = spacing * 0.01;
	return all( greaterThanEqual( samplePos, probesMin - margin ) ) && all( lessThanEqual( samplePos, probesMax + margin ) );
}
vec3 getLightProbeGridIrradiance( highp sampler3D probesSH, vec3 probesMin, vec3 probesMax, vec3 probesResolution, vec3 worldPos, vec3 worldNormal ) {
	vec3 res = probesResolution;
	vec3 gridRange = probesMax - probesMin;
	vec3 probeSpacing = gridRange / res;
	vec3 samplePos = worldPos + worldNormal * probeSpacing * 0.5;
	vec3 uvw = clamp( ( samplePos - probesMin ) / gridRange, 0.5 / res, 1.0 - 0.5 / res );
	float nz          = res.z;
	float paddedSlices = nz + 2.0;
	float atlasDepth  = 7.0 * paddedSlices;
	float uvZBase     = uvw.z * nz + 1.0;
	vec4 s0 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase                       ) / atlasDepth ), 0.0 );
	vec4 s1 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase +       paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s2 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 2.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s3 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 3.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s4 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 4.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s5 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 5.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s6 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 6.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec3 c0 = s0.xyz;
	vec3 c1 = vec3( s0.w, s1.xy );
	vec3 c2 = vec3( s1.zw, s2.x );
	vec3 c3 = s2.yzw;
	vec3 c4 = s3.xyz;
	vec3 c5 = vec3( s3.w, s4.xy );
	vec3 c6 = vec3( s4.zw, s5.x );
	vec3 c7 = s5.yzw;
	vec3 c8 = s6.xyz;
	float x = worldNormal.x, y = worldNormal.y, z = worldNormal.z;
	vec3 result = c0 * 0.886227;
	result += c1 * 2.0 * 0.511664 * y;
	result += c2 * 2.0 * 0.511664 * z;
	result += c3 * 2.0 * 0.511664 * x;
	result += c4 * 2.0 * 0.429043 * x * y;
	result += c5 * 2.0 * 0.429043 * y * z;
	result += c6 * ( 0.743125 * z * z - 0.247708 );
	result += c7 * 2.0 * 0.429043 * x * z;
	result += c8 * 0.429043 * ( x * x - y * y );
	return max( result, vec3( 0.0 ) );
}
#endif`,zm=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Bm=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Gm=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Hm=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Vm=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Wm=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,qm=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
	#if defined( USE_POINTS_UV )
		vec2 uv = vUv;
	#else
		vec2 uv = ( uvTransform * vec3( gl_PointCoord.x, 1.0 - gl_PointCoord.y, 1 ) ).xy;
	#endif
#endif
#ifdef USE_MAP
	diffuseColor *= texture2D( map, uv );
#endif
#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, uv ).g;
#endif`,Xm=`#if defined( USE_POINTS_UV )
	varying vec2 vUv;
#else
	#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
		uniform mat3 uvTransform;
	#endif
#endif
#ifdef USE_MAP
	uniform sampler2D map;
#endif
#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,jm=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Km=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Ym=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Jm=`#if defined( USE_MORPHCOLORS )
	#if defined( USE_COLOR_ALPHA )
		vColor *= morphTargetBaseInfluence;
	#elif defined( USE_COLOR )
		vColor.rgb *= morphTargetBaseInfluence;
	#endif
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor.rgb += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,Zm=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,$m=`#ifdef USE_MORPHTARGETS
	#ifndef USE_INSTANCING_MORPH
		uniform float morphTargetBaseInfluence;
		uniform float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	#endif
	uniform sampler2DArray morphTargetsTexture;
	uniform ivec2 morphTargetsTextureSize;
	vec4 getMorph( const in int vertexIndex, const in int morphTargetIndex, const in int offset ) {
		int texelIndex = vertexIndex * MORPHTARGETS_TEXTURE_STRIDE + offset;
		int y = texelIndex / morphTargetsTextureSize.x;
		int x = texelIndex - y * morphTargetsTextureSize.x;
		ivec3 morphUV = ivec3( x, y, morphTargetIndex );
		return texelFetch( morphTargetsTexture, morphUV, 0 );
	}
#endif`,Qm=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,tg=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
#ifdef FLAT_SHADED
	vec3 fdx = dFdx( vViewPosition );
	vec3 fdy = dFdy( vViewPosition );
	vec3 normal = normalize( cross( fdx, fdy ) );
#else
	vec3 normal = normalize( vNormal );
	#ifdef DOUBLE_SIDED
		normal *= faceDirection;
	#endif
#endif
#if defined( USE_NORMALMAP_TANGENTSPACE ) || defined( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY )
	#ifdef USE_TANGENT
		mat3 tbn = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn = getTangentFrame( - vViewPosition, normal,
		#if defined( USE_NORMALMAP )
			vNormalMapUv
		#elif defined( USE_CLEARCOAT_NORMALMAP )
			vClearcoatNormalMapUv
		#else
			vUv
		#endif
		);
	#endif
	#ifdef DOUBLE_SIDED
		tbn[0] *= faceDirection;
		tbn[1] *= faceDirection;
	#endif
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	#ifdef USE_TANGENT
		mat3 tbn2 = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn2 = getTangentFrame( - vViewPosition, normal, vClearcoatNormalMapUv );
	#endif
	#ifdef DOUBLE_SIDED
		tbn2[0] *= faceDirection;
		tbn2[1] *= faceDirection;
	#endif
#endif
vec3 nonPerturbedNormal = normal;`,eg=`#ifdef USE_NORMALMAP_OBJECTSPACE
	normal = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	#ifdef FLIP_SIDED
		normal = - normal;
	#endif
	#ifdef DOUBLE_SIDED
		normal = normal * faceDirection;
	#endif
	normal = normalize( normalMatrix * normal );
#elif defined( USE_NORMALMAP_TANGENTSPACE )
	vec3 mapN = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	#if defined( USE_PACKED_NORMALMAP )
		mapN = vec3( mapN.xy, sqrt( saturate( 1.0 - dot( mapN.xy, mapN.xy ) ) ) );
	#endif
	mapN.xy *= normalScale;
	normal = normalize( tbn * mapN );
#elif defined( USE_BUMPMAP )
	normal = perturbNormalArb( - vViewPosition, normal, dHdxy_fwd(), faceDirection );
#endif`,ig=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,ng=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,sg=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,rg=`#ifdef USE_NORMALMAP
	uniform sampler2D normalMap;
	uniform vec2 normalScale;
#endif
#ifdef USE_NORMALMAP_OBJECTSPACE
	uniform mat3 normalMatrix;
#endif
#if ! defined ( USE_TANGENT ) && ( defined ( USE_NORMALMAP_TANGENTSPACE ) || defined ( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY ) )
	mat3 getTangentFrame( vec3 eye_pos, vec3 surf_norm, vec2 uv ) {
		vec3 q0 = dFdx( eye_pos.xyz );
		vec3 q1 = dFdy( eye_pos.xyz );
		vec2 st0 = dFdx( uv.st );
		vec2 st1 = dFdy( uv.st );
		vec3 N = surf_norm;
		vec3 q1perp = cross( q1, N );
		vec3 q0perp = cross( N, q0 );
		vec3 T = q1perp * st0.x + q0perp * st1.x;
		vec3 B = q1perp * st0.y + q0perp * st1.y;
		float det = max( dot( T, T ), dot( B, B ) );
		float scale = ( det == 0.0 ) ? 0.0 : inversesqrt( det );
		return mat3( T * scale, B * scale, N );
	}
#endif`,ag=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,og=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,lg=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,cg=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,hg=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,fg=`vec3 packNormalToRGB( const in vec3 normal ) {
	return normalize( normal ) * 0.5 + 0.5;
}
vec3 unpackRGBToNormal( const in vec3 rgb ) {
	return 2.0 * rgb.xyz - 1.0;
}
const float PackUpscale = 256. / 255.;const float UnpackDownscale = 255. / 256.;const float ShiftRight8 = 1. / 256.;
const float Inv255 = 1. / 255.;
const vec4 PackFactors = vec4( 1.0, 256.0, 256.0 * 256.0, 256.0 * 256.0 * 256.0 );
const vec2 UnpackFactors2 = vec2( UnpackDownscale, 1.0 / PackFactors.g );
const vec3 UnpackFactors3 = vec3( UnpackDownscale / PackFactors.rg, 1.0 / PackFactors.b );
const vec4 UnpackFactors4 = vec4( UnpackDownscale / PackFactors.rgb, 1.0 / PackFactors.a );
vec4 packDepthToRGBA( const in float v ) {
	if( v <= 0.0 )
		return vec4( 0., 0., 0., 0. );
	if( v >= 1.0 )
		return vec4( 1., 1., 1., 1. );
	float vuf;
	float af = modf( v * PackFactors.a, vuf );
	float bf = modf( vuf * ShiftRight8, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec4( vuf * Inv255, gf * PackUpscale, bf * PackUpscale, af );
}
vec3 packDepthToRGB( const in float v ) {
	if( v <= 0.0 )
		return vec3( 0., 0., 0. );
	if( v >= 1.0 )
		return vec3( 1., 1., 1. );
	float vuf;
	float bf = modf( v * PackFactors.b, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec3( vuf * Inv255, gf * PackUpscale, bf );
}
vec2 packDepthToRG( const in float v ) {
	if( v <= 0.0 )
		return vec2( 0., 0. );
	if( v >= 1.0 )
		return vec2( 1., 1. );
	float vuf;
	float gf = modf( v * 256., vuf );
	return vec2( vuf * Inv255, gf );
}
float unpackRGBAToDepth( const in vec4 v ) {
	return dot( v, UnpackFactors4 );
}
float unpackRGBToDepth( const in vec3 v ) {
	return dot( v, UnpackFactors3 );
}
float unpackRGToDepth( const in vec2 v ) {
	return v.r * UnpackFactors2.r + v.g * UnpackFactors2.g;
}
vec4 pack2HalfToRGBA( const in vec2 v ) {
	vec4 r = vec4( v.x, fract( v.x * 255.0 ), v.y, fract( v.y * 255.0 ) );
	return vec4( r.x - r.y / 255.0, r.y, r.z - r.w / 255.0, r.w );
}
vec2 unpackRGBATo2Half( const in vec4 v ) {
	return vec2( v.x + ( v.y / 255.0 ), v.z + ( v.w / 255.0 ) );
}
float viewZToOrthographicDepth( const in float viewZ, const in float near, const in float far ) {
	return ( viewZ + near ) / ( near - far );
}
float orthographicDepthToViewZ( const in float depth, const in float near, const in float far ) {
	#ifdef USE_REVERSED_DEPTH_BUFFER
	
		return depth * ( far - near ) - far;
	#else
		return depth * ( near - far ) - near;
	#endif
}
float viewZToPerspectiveDepth( const in float viewZ, const in float near, const in float far ) {
	return ( ( near + viewZ ) * far ) / ( ( far - near ) * viewZ );
}
float perspectiveDepthToViewZ( const in float depth, const in float near, const in float far ) {
	
	#ifdef USE_REVERSED_DEPTH_BUFFER
		return ( near * far ) / ( ( near - far ) * depth - near );
	#else
		return ( near * far ) / ( ( far - near ) * depth - far );
	#endif
}`,dg=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,ug=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,pg=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,mg=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,gg=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,bg=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,vg=`#if NUM_SPOT_LIGHT_COORDS > 0
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#if NUM_SPOT_LIGHT_MAPS > 0
	uniform sampler2D spotLightMap[ NUM_SPOT_LIGHT_MAPS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
		#define SUN_LIGHT_CASCADES 2
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow sunShadowMap[ NUM_SUN_LIGHT_SHADOWS ];
		#else
			uniform sampler2D sunShadowMap[ NUM_SUN_LIGHT_SHADOWS ];
		#endif
		uniform mat4 sunShadowMatrix[ NUM_SUN_LIGHT_SHADOWS * SUN_LIGHT_CASCADES ];
		uniform vec4 sunShadowCascade[ NUM_SUN_LIGHT_SHADOWS * SUN_LIGHT_CASCADES ];
		varying vec4 vSunShadowWorldPosition;
		varying vec3 vSunShadowWorldNormal;
		struct SunLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SunLightShadow sunLightShadows[ NUM_SUN_LIGHT_SHADOWS ];
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		#else
			uniform sampler2D directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		#endif
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		#else
			uniform sampler2D spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		#endif
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform samplerCubeShadow pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		#elif defined( SHADOWMAP_TYPE_BASIC )
			uniform samplerCube pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		#endif
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
	#if defined( SHADOWMAP_TYPE_PCF )
		float interleavedGradientNoise( vec2 position ) {
			return fract( 52.9829189 * fract( dot( position, vec2( 0.06711056, 0.00583715 ) ) ) );
		}
		vec2 vogelDiskSample( int sampleIndex, int samplesCount, float phi ) {
			const float goldenAngle = 2.399963229728653;
			float r = sqrt( ( float( sampleIndex ) + 0.5 ) / float( samplesCount ) );
			float theta = float( sampleIndex ) * goldenAngle + phi;
			return vec2( cos( theta ), sin( theta ) ) * r;
		}
	#endif
	#if defined( SHADOWMAP_TYPE_PCF )
		float getShadow( sampler2DShadow shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
				vec2 radius = shadowRadius * texelSize;
				float phi = interleavedGradientNoise( gl_FragCoord.xy ) * PI2;
				shadow = (
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 0, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 1, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 2, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 3, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 4, 5, phi ) * radius, shadowCoord.z ) )
				) * 0.2;
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#elif defined( SHADOWMAP_TYPE_VSM )
		float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				vec2 distribution = textureLod( shadowMap, shadowCoord.xy, 0.0 ).rg;
				float mean = distribution.x;
				float variance = distribution.y * distribution.y;
				#ifdef USE_REVERSED_DEPTH_BUFFER
					float hard_shadow = step( mean, shadowCoord.z );
				#else
					float hard_shadow = step( shadowCoord.z, mean );
				#endif
				
				if ( hard_shadow == 1.0 ) {
					shadow = 1.0;
				} else {
					variance = max( variance, 0.0000001 );
					float d = shadowCoord.z - mean;
					float p_max = variance / ( variance + d * d );
					p_max = clamp( ( p_max - 0.3 ) / 0.65, 0.0, 1.0 );
					shadow = max( hard_shadow, p_max );
				}
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#else
		float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				float depth = textureLod( shadowMap, shadowCoord.xy, 0.0 ).r;
				#ifdef USE_REVERSED_DEPTH_BUFFER
					shadow = step( depth, shadowCoord.z );
				#else
					shadow = step( shadowCoord.z, depth );
				#endif
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#endif
	#if NUM_SUN_LIGHT_SHADOWS > 0
		float getSunShadow(
			#if defined( SHADOWMAP_TYPE_PCF )
				sampler2DShadow shadowMap,
			#else
				sampler2D shadowMap,
			#endif
			SunLightShadow sunLightShadow,
			int shadowIndex
		) {
			vec4 shadowWorldPosition = vec4( vSunShadowWorldPosition.xyz + vSunShadowWorldNormal * sunLightShadow.shadowNormalBias, 1.0 );
			float viewDepth = vSunShadowWorldPosition.w;
			int cascadeOffset = shadowIndex * SUN_LIGHT_CASCADES;
			float shadow = 1.0;
			for ( int i = SUN_LIGHT_CASCADES - 1; i >= 0; i -- ) {
				vec4 cascade = sunShadowCascade[ cascadeOffset + i ];
				if ( viewDepth >= cascade.x && viewDepth < cascade.y ) {
					float cascadeShadow = getShadow(
						shadowMap,
						sunLightShadow.shadowMapSize,
						sunLightShadow.shadowIntensity,
						sunLightShadow.shadowBias,
						sunLightShadow.shadowRadius,
						sunShadowMatrix[ cascadeOffset + i ] * shadowWorldPosition
					);
					shadow = mix( cascadeShadow, shadow, smoothstep( cascade.z, cascade.y, viewDepth ) );
				}
			}
			return shadow;
		}
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
	#if defined( SHADOWMAP_TYPE_PCF )
	float getPointShadow( samplerCubeShadow shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		vec3 bd3D = normalize( lightToPosition );
		vec3 absVec = abs( lightToPosition );
		float viewSpaceZ = max( max( absVec.x, absVec.y ), absVec.z );
		if ( viewSpaceZ - shadowCameraFar <= 0.0 && viewSpaceZ - shadowCameraNear >= 0.0 ) {
			float lightDistance = length( lightToPosition );
			float depthRange = shadowCameraFar - shadowCameraNear;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				float depthA = - shadowCameraNear / depthRange - shadowBias;
				float depthB = shadowCameraNear * shadowCameraFar / ( depthRange * lightDistance );
			#else
				float depthA = shadowCameraFar / depthRange + shadowBias;
				float depthB = - shadowCameraNear * shadowCameraFar / ( depthRange * lightDistance );
			#endif
			float texelSize = shadowRadius / shadowMapSize.x;
			vec3 absDir = abs( bd3D );
			vec3 tangent = absDir.x > absDir.z ? vec3( 0.0, 1.0, 0.0 ) : vec3( 1.0, 0.0, 0.0 );
			tangent = normalize( cross( bd3D, tangent ) );
			vec3 bitangent = cross( bd3D, tangent );
			float phi = interleavedGradientNoise( gl_FragCoord.xy ) * PI2;
			shadow = 0.0;
			for ( int i = 0; i < 5; i ++ ) {
				vec2 offset = vogelDiskSample( i, 5, phi );
				vec3 direction = bd3D + ( tangent * offset.x + bitangent * offset.y ) * texelSize;
				vec3 absDirection = abs( direction );
				float dp = depthA + depthB / max( max( absDirection.x, absDirection.y ), absDirection.z );
				shadow += texture( shadowMap, vec4( direction, dp ) );
			}
			shadow *= 0.2;
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	#elif defined( SHADOWMAP_TYPE_BASIC )
	float getPointShadow( samplerCube shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		vec3 absVec = abs( lightToPosition );
		float viewSpaceZ = max( max( absVec.x, absVec.y ), absVec.z );
		if ( viewSpaceZ - shadowCameraFar <= 0.0 && viewSpaceZ - shadowCameraNear >= 0.0 ) {
			float dp = ( shadowCameraFar * ( viewSpaceZ - shadowCameraNear ) ) / ( viewSpaceZ * ( shadowCameraFar - shadowCameraNear ) );
			dp += shadowBias;
			vec3 bd3D = normalize( lightToPosition );
			float depth = textureLod( shadowMap, bd3D, 0.0 ).r;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				depth = 1.0 - depth;
			#endif
			shadow = step( dp, depth );
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	#endif
	#endif
#endif`,xg=`#if NUM_SPOT_LIGHT_COORDS > 0
	uniform mat4 spotLightMatrix[ NUM_SPOT_LIGHT_COORDS ];
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
		varying vec4 vSunShadowWorldPosition;
		varying vec3 vSunShadowWorldNormal;
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform mat4 directionalShadowMatrix[ NUM_DIR_LIGHT_SHADOWS ];
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		uniform mat4 pointShadowMatrix[ NUM_POINT_LIGHT_SHADOWS ];
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
#endif`,_g=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
	#ifdef HAS_NORMAL
		vec3 shadowWorldNormal = transformNormalByInverseViewMatrix( transformedNormal, viewMatrix );
	#else
		vec3 shadowWorldNormal = vec3( 0.0 );
	#endif
	vec4 shadowWorldPosition;
#endif
#if defined( USE_SHADOWMAP )
	#if NUM_SUN_LIGHT_SHADOWS > 0
		vSunShadowWorldPosition = vec4( worldPosition.xyz, - mvPosition.z );
		vSunShadowWorldNormal = shadowWorldNormal;
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * directionalLightShadows[ i ].shadowNormalBias, 0 );
			vDirectionalShadowCoord[ i ] = directionalShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * pointLightShadows[ i ].shadowNormalBias, 0 );
			vPointShadowCoord[ i ] = pointShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
#endif
#if NUM_SPOT_LIGHT_COORDS > 0
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_COORDS; i ++ ) {
		shadowWorldPosition = worldPosition;
		#if ( defined( USE_SHADOWMAP ) && UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
			shadowWorldPosition.xyz += shadowWorldNormal * spotLightShadows[ i ].shadowNormalBias;
		#endif
		vSpotLightCoord[ i ] = spotLightMatrix[ i ] * shadowWorldPosition;
	}
	#pragma unroll_loop_end
#endif`,yg=`float getShadowMask() {
	float shadow = 1.0;
	#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
	SunLightShadow sunLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SUN_LIGHT_SHADOWS; i ++ ) {
		sunLight = sunLightShadows[ i ];
		shadow *= receiveShadow ? getSunShadow( sunShadowMap[ i ], sunLight, UNROLLED_LOOP_INDEX ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
		directionalLight = directionalLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( directionalShadowMap[ i ], directionalLight.shadowMapSize, directionalLight.shadowIntensity, directionalLight.shadowBias, directionalLight.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_SHADOWS; i ++ ) {
		spotLight = spotLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( spotShadowMap[ i ], spotLight.shadowMapSize, spotLight.shadowIntensity, spotLight.shadowBias, spotLight.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0 && ( defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_BASIC ) )
	PointLightShadow pointLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
		pointLight = pointLightShadows[ i ];
		shadow *= receiveShadow ? getPointShadow( pointShadowMap[ i ], pointLight.shadowMapSize, pointLight.shadowIntensity, pointLight.shadowBias, pointLight.shadowRadius, vPointShadowCoord[ i ], pointLight.shadowCameraNear, pointLight.shadowCameraFar ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#endif
	return shadow;
}`,Mg=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Sg=`#ifdef USE_SKINNING
	uniform mat4 bindMatrix;
	uniform mat4 bindMatrixInverse;
	uniform highp sampler2D boneTexture;
	mat4 getBoneMatrix( const in float i ) {
		int size = textureSize( boneTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( boneTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( boneTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( boneTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( boneTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
#endif`,wg=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Tg=`#ifdef USE_SKINNING
	mat4 skinMatrix = mat4( 0.0 );
	skinMatrix += skinWeight.x * boneMatX;
	skinMatrix += skinWeight.y * boneMatY;
	skinMatrix += skinWeight.z * boneMatZ;
	skinMatrix += skinWeight.w * boneMatW;
	skinMatrix = bindMatrixInverse * skinMatrix * bindMatrix;
	objectNormal = vec4( skinMatrix * vec4( objectNormal, 0.0 ) ).xyz;
	#ifdef USE_TANGENT
		objectTangent = vec4( skinMatrix * vec4( objectTangent, 0.0 ) ).xyz;
	#endif
#endif`,Eg=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Ag=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Rg=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Cg=`#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
uniform float toneMappingExposure;
vec3 LinearToneMapping( vec3 color ) {
	return saturate( toneMappingExposure * color );
}
vec3 ReinhardToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	return saturate( color / ( vec3( 1.0 ) + color ) );
}
vec3 CineonToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	color = max( vec3( 0.0 ), color - 0.004 );
	return pow( ( color * ( 6.2 * color + 0.5 ) ) / ( color * ( 6.2 * color + 1.7 ) + 0.06 ), vec3( 2.2 ) );
}
vec3 RRTAndODTFit( vec3 v ) {
	vec3 a = v * ( v + 0.0245786 ) - 0.000090537;
	vec3 b = v * ( 0.983729 * v + 0.4329510 ) + 0.238081;
	return a / b;
}
vec3 ACESFilmicToneMapping( vec3 color ) {
	const mat3 ACESInputMat = mat3(
		vec3( 0.59719, 0.07600, 0.02840 ),		vec3( 0.35458, 0.90834, 0.13383 ),
		vec3( 0.04823, 0.01566, 0.83777 )
	);
	const mat3 ACESOutputMat = mat3(
		vec3(  1.60475, -0.10208, -0.00327 ),		vec3( -0.53108,  1.10813, -0.07276 ),
		vec3( -0.07367, -0.00605,  1.07602 )
	);
	color *= toneMappingExposure / 0.6;
	color = ACESInputMat * color;
	color = RRTAndODTFit( color );
	color = ACESOutputMat * color;
	return saturate( color );
}
const mat3 LINEAR_REC2020_TO_LINEAR_SRGB = mat3(
	vec3( 1.6605, - 0.1246, - 0.0182 ),
	vec3( - 0.5876, 1.1329, - 0.1006 ),
	vec3( - 0.0728, - 0.0083, 1.1187 )
);
const mat3 LINEAR_SRGB_TO_LINEAR_REC2020 = mat3(
	vec3( 0.6274, 0.0691, 0.0164 ),
	vec3( 0.3293, 0.9195, 0.0880 ),
	vec3( 0.0433, 0.0113, 0.8956 )
);
vec3 agxDefaultContrastApprox( vec3 x ) {
	vec3 x2 = x * x;
	vec3 x4 = x2 * x2;
	return + 15.5 * x4 * x2
		- 40.14 * x4 * x
		+ 31.96 * x4
		- 6.868 * x2 * x
		+ 0.4298 * x2
		+ 0.1191 * x
		- 0.00232;
}
vec3 AgXToneMapping( vec3 color ) {
	const mat3 AgXInsetMatrix = mat3(
		vec3( 0.856627153315983, 0.137318972929847, 0.11189821299995 ),
		vec3( 0.0951212405381588, 0.761241990602591, 0.0767994186031903 ),
		vec3( 0.0482516061458583, 0.101439036467562, 0.811302368396859 )
	);
	const mat3 AgXOutsetMatrix = mat3(
		vec3( 1.1271005818144368, - 0.1413297634984383, - 0.14132976349843826 ),
		vec3( - 0.11060664309660323, 1.157823702216272, - 0.11060664309660294 ),
		vec3( - 0.016493938717834573, - 0.016493938717834257, 1.2519364065950405 )
	);
	const float AgxMinEv = - 12.47393;	const float AgxMaxEv = 4.026069;
	color *= toneMappingExposure;
	color = LINEAR_SRGB_TO_LINEAR_REC2020 * color;
	color = AgXInsetMatrix * color;
	color = max( color, 1e-10 );	color = log2( color );
	color = ( color - AgxMinEv ) / ( AgxMaxEv - AgxMinEv );
	color = clamp( color, 0.0, 1.0 );
	color = agxDefaultContrastApprox( color );
	color = AgXOutsetMatrix * color;
	color = pow( max( vec3( 0.0 ), color ), vec3( 2.2 ) );
	color = LINEAR_REC2020_TO_LINEAR_SRGB * color;
	color = clamp( color, 0.0, 1.0 );
	return color;
}
vec3 NeutralToneMapping( vec3 color ) {
	const float StartCompression = 0.8 - 0.04;
	const float Desaturation = 0.15;
	color *= toneMappingExposure;
	float x = min( color.r, min( color.g, color.b ) );
	float offset = x < 0.08 ? x - 6.25 * x * x : 0.04;
	color -= offset;
	float peak = max( color.r, max( color.g, color.b ) );
	if ( peak < StartCompression ) return color;
	float d = 1. - StartCompression;
	float newPeak = 1. - d * d / ( peak + d - StartCompression );
	color *= newPeak / peak;
	float g = 1. - 1. / ( Desaturation * ( peak - newPeak ) + 1. );
	return mix( color, vec3( newPeak ), g );
}
vec3 CustomToneMapping( vec3 color ) { return color; }`,Pg=`#ifdef USE_TRANSMISSION
	material.transmission = transmission;
	material.transmissionAlpha = 1.0;
	material.thickness = thickness;
	material.attenuationDistance = attenuationDistance;
	material.attenuationColor = attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		material.transmission *= texture2D( transmissionMap, vTransmissionMapUv ).r;
	#endif
	#ifdef USE_THICKNESSMAP
		material.thickness *= texture2D( thicknessMap, vThicknessMapUv ).g;
	#endif
	vec3 pos = vWorldPosition;
	vec3 v = normalize( cameraPosition - pos );
	vec3 n = transformNormalByInverseViewMatrix( normal, viewMatrix );
	vec4 transmitted = getIBLVolumeRefraction(
		n, v, material.roughness, material.diffuseContribution, material.specularColorBlended, material.specularF90,
		pos, modelMatrix, viewMatrix, projectionMatrix, material.dispersion, material.ior, material.thickness,
		material.attenuationColor, material.attenuationDistance );
	material.transmissionAlpha = mix( material.transmissionAlpha, transmitted.a, material.transmission );
	totalDiffuse = mix( totalDiffuse, transmitted.rgb, material.transmission );
#endif`,Ig=`#ifdef USE_TRANSMISSION
	uniform float transmission;
	uniform float thickness;
	uniform float attenuationDistance;
	uniform vec3 attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		uniform sampler2D transmissionMap;
	#endif
	#ifdef USE_THICKNESSMAP
		uniform sampler2D thicknessMap;
	#endif
	uniform vec2 transmissionSamplerSize;
	uniform sampler2D transmissionSamplerMap;
	uniform mat4 modelMatrix;
	uniform mat4 projectionMatrix;
	varying vec3 vWorldPosition;
	float w0( float a ) {
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - a + 3.0 ) - 3.0 ) + 1.0 );
	}
	float w1( float a ) {
		return ( 1.0 / 6.0 ) * ( a *  a * ( 3.0 * a - 6.0 ) + 4.0 );
	}
	float w2( float a ){
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - 3.0 * a + 3.0 ) + 3.0 ) + 1.0 );
	}
	float w3( float a ) {
		return ( 1.0 / 6.0 ) * ( a * a * a );
	}
	float g0( float a ) {
		return w0( a ) + w1( a );
	}
	float g1( float a ) {
		return w2( a ) + w3( a );
	}
	float h0( float a ) {
		return - 1.0 + w1( a ) / ( w0( a ) + w1( a ) );
	}
	float h1( float a ) {
		return 1.0 + w3( a ) / ( w2( a ) + w3( a ) );
	}
	vec4 bicubic( sampler2D tex, vec2 uv, vec4 texelSize, float lod ) {
		uv = uv * texelSize.zw + 0.5;
		vec2 iuv = floor( uv );
		vec2 fuv = fract( uv );
		float g0x = g0( fuv.x );
		float g1x = g1( fuv.x );
		float h0x = h0( fuv.x );
		float h1x = h1( fuv.x );
		float h0y = h0( fuv.y );
		float h1y = h1( fuv.y );
		vec2 p0 = ( vec2( iuv.x + h0x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p1 = ( vec2( iuv.x + h1x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p2 = ( vec2( iuv.x + h0x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		vec2 p3 = ( vec2( iuv.x + h1x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		return g0( fuv.y ) * ( g0x * textureLod( tex, p0, lod ) + g1x * textureLod( tex, p1, lod ) ) +
			g1( fuv.y ) * ( g0x * textureLod( tex, p2, lod ) + g1x * textureLod( tex, p3, lod ) );
	}
	vec4 textureBicubic( sampler2D sampler, vec2 uv, float lod ) {
		vec2 fLodSize = vec2( textureSize( sampler, int( lod ) ) );
		vec2 cLodSize = vec2( textureSize( sampler, int( lod + 1.0 ) ) );
		vec2 fLodSizeInv = 1.0 / fLodSize;
		vec2 cLodSizeInv = 1.0 / cLodSize;
		vec4 fSample = bicubic( sampler, uv, vec4( fLodSizeInv, fLodSize ), floor( lod ) );
		vec4 cSample = bicubic( sampler, uv, vec4( cLodSizeInv, cLodSize ), ceil( lod ) );
		return mix( fSample, cSample, fract( lod ) );
	}
	vec3 getVolumeTransmissionRay( const in vec3 n, const in vec3 v, const in float thickness, const in float ior, const in mat4 modelMatrix ) {
		vec3 refractionVector = refract( - v, normalize( n ), 1.0 / ior );
		vec3 modelScale;
		modelScale.x = length( vec3( modelMatrix[ 0 ].xyz ) );
		modelScale.y = length( vec3( modelMatrix[ 1 ].xyz ) );
		modelScale.z = length( vec3( modelMatrix[ 2 ].xyz ) );
		return normalize( refractionVector ) * thickness * modelScale;
	}
	float applyIorToRoughness( const in float roughness, const in float ior ) {
		return roughness * clamp( ior * 2.0 - 2.0, 0.0, 1.0 );
	}
	vec4 getTransmissionSample( const in vec2 fragCoord, const in float roughness, const in float ior ) {
		float lod = log2( transmissionSamplerSize.x ) * applyIorToRoughness( roughness, ior );
		return textureBicubic( transmissionSamplerMap, fragCoord.xy, lod );
	}
	vec3 volumeAttenuation( const in float transmissionDistance, const in vec3 attenuationColor, const in float attenuationDistance ) {
		if ( isinf( attenuationDistance ) ) {
			return vec3( 1.0 );
		} else {
			vec3 attenuationCoefficient = -log( attenuationColor ) / attenuationDistance;
			vec3 transmittance = exp( - attenuationCoefficient * transmissionDistance );			return transmittance;
		}
	}
	vec4 getIBLVolumeRefraction( const in vec3 n, const in vec3 v, const in float roughness, const in vec3 diffuseColor,
		const in vec3 specularColor, const in float specularF90, const in vec3 position, const in mat4 modelMatrix,
		const in mat4 viewMatrix, const in mat4 projMatrix, const in float dispersion, const in float ior, const in float thickness,
		const in vec3 attenuationColor, const in float attenuationDistance ) {
		vec4 transmittedLight;
		vec3 transmittance;
		#ifdef USE_DISPERSION
			float halfSpread = ( ior - 1.0 ) * 0.025 * dispersion;
			vec3 iors = vec3( ior - halfSpread, ior, ior + halfSpread );
			for ( int i = 0; i < 3; i ++ ) {
				vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, iors[ i ], modelMatrix );
				vec3 refractedRayExit = position + transmissionRay;
				vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
				vec2 refractionCoords = ndcPos.xy / ndcPos.w;
				refractionCoords += 1.0;
				refractionCoords /= 2.0;
				vec4 transmissionSample = getTransmissionSample( refractionCoords, roughness, iors[ i ] );
				transmittedLight[ i ] = transmissionSample[ i ];
				transmittedLight.a += transmissionSample.a;
				transmittance[ i ] = diffuseColor[ i ] * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance )[ i ];
			}
			transmittedLight.a /= 3.0;
		#else
			vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, ior, modelMatrix );
			vec3 refractedRayExit = position + transmissionRay;
			vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
			vec2 refractionCoords = ndcPos.xy / ndcPos.w;
			refractionCoords += 1.0;
			refractionCoords /= 2.0;
			transmittedLight = getTransmissionSample( refractionCoords, roughness, ior );
			transmittance = diffuseColor * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance );
		#endif
		vec3 attenuatedColor = transmittance * transmittedLight.rgb;
		vec3 F = EnvironmentBRDF( n, v, specularColor, specularF90, roughness );
		float transmittanceFactor = ( transmittance.r + transmittance.g + transmittance.b ) / 3.0;
		return vec4( ( 1.0 - F ) * attenuatedColor, 1.0 - ( 1.0 - transmittedLight.a ) * transmittanceFactor );
	}
#endif`,Lg=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	varying vec2 vDiffuseRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_SPECULARMAP
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,Dg=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	uniform mat3 mapTransform;
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	uniform mat3 alphaMapTransform;
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	uniform mat3 lightMapTransform;
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	uniform mat3 aoMapTransform;
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	uniform mat3 bumpMapTransform;
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	uniform mat3 normalMapTransform;
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_DISPLACEMENTMAP
	uniform mat3 displacementMapTransform;
	varying vec2 vDisplacementMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	uniform mat3 emissiveMapTransform;
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	uniform mat3 metalnessMapTransform;
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	uniform mat3 roughnessMapTransform;
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	uniform mat3 diffuseRoughnessMapTransform;
	varying vec2 vDiffuseRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	uniform mat3 anisotropyMapTransform;
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	uniform mat3 clearcoatMapTransform;
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform mat3 clearcoatNormalMapTransform;
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform mat3 clearcoatRoughnessMapTransform;
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	uniform mat3 sheenColorMapTransform;
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	uniform mat3 sheenRoughnessMapTransform;
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	uniform mat3 iridescenceMapTransform;
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform mat3 iridescenceThicknessMapTransform;
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SPECULARMAP
	uniform mat3 specularMapTransform;
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	uniform mat3 specularColorMapTransform;
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	uniform mat3 specularIntensityMapTransform;
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,kg=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	vUv = vec3( uv, 1 ).xy;
#endif
#ifdef USE_MAP
	vMapUv = ( mapTransform * vec3( MAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ALPHAMAP
	vAlphaMapUv = ( alphaMapTransform * vec3( ALPHAMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_LIGHTMAP
	vLightMapUv = ( lightMapTransform * vec3( LIGHTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_AOMAP
	vAoMapUv = ( aoMapTransform * vec3( AOMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_BUMPMAP
	vBumpMapUv = ( bumpMapTransform * vec3( BUMPMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_NORMALMAP
	vNormalMapUv = ( normalMapTransform * vec3( NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_DISPLACEMENTMAP
	vDisplacementMapUv = ( displacementMapTransform * vec3( DISPLACEMENTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_EMISSIVEMAP
	vEmissiveMapUv = ( emissiveMapTransform * vec3( EMISSIVEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_METALNESSMAP
	vMetalnessMapUv = ( metalnessMapTransform * vec3( METALNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ROUGHNESSMAP
	vRoughnessMapUv = ( roughnessMapTransform * vec3( ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	vDiffuseRoughnessMapUv = ( diffuseRoughnessMapTransform * vec3( DIFFUSE_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ANISOTROPYMAP
	vAnisotropyMapUv = ( anisotropyMapTransform * vec3( ANISOTROPYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOATMAP
	vClearcoatMapUv = ( clearcoatMapTransform * vec3( CLEARCOATMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	vClearcoatNormalMapUv = ( clearcoatNormalMapTransform * vec3( CLEARCOAT_NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	vClearcoatRoughnessMapUv = ( clearcoatRoughnessMapTransform * vec3( CLEARCOAT_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCEMAP
	vIridescenceMapUv = ( iridescenceMapTransform * vec3( IRIDESCENCEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	vIridescenceThicknessMapUv = ( iridescenceThicknessMapTransform * vec3( IRIDESCENCE_THICKNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_COLORMAP
	vSheenColorMapUv = ( sheenColorMapTransform * vec3( SHEEN_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	vSheenRoughnessMapUv = ( sheenRoughnessMapTransform * vec3( SHEEN_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULARMAP
	vSpecularMapUv = ( specularMapTransform * vec3( SPECULARMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_COLORMAP
	vSpecularColorMapUv = ( specularColorMapTransform * vec3( SPECULAR_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	vSpecularIntensityMapUv = ( specularIntensityMapTransform * vec3( SPECULAR_INTENSITYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_TRANSMISSIONMAP
	vTransmissionMapUv = ( transmissionMapTransform * vec3( TRANSMISSIONMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_THICKNESSMAP
	vThicknessMapUv = ( thicknessMapTransform * vec3( THICKNESSMAP_UV, 1 ) ).xy;
#endif`,Ng=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,Fg=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Ug=`uniform sampler2D t2D;
uniform float backgroundIntensity;
varying vec2 vUv;
void main() {
	vec4 texColor = texture2D( t2D, vUv );
	#ifdef DECODE_VIDEO_TEXTURE
		texColor = vec4( mix( pow( texColor.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), texColor.rgb * 0.0773993808, vec3( lessThanEqual( texColor.rgb, vec3( 0.04045 ) ) ) ), texColor.w );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Og=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,zg=`uniform float backgroundBlurriness;
uniform float backgroundIntensity;
uniform mat3 backgroundRotation;
varying vec3 vWorldDirection;
#include <envmap_common_pars_fragment>
#ifndef ENVMAP_TYPE_PMREM
vec3 cubeDirection( int axis, float side, vec2 uv ) {
	vec3 d = vec3( 2.0 * uv - 1.0, side );
	return axis == 0 ? d.zxy : axis == 1 ? d.yzx : d;
}
vec4 sampleBlurred( vec3 direction ) {
	vec3 a = abs( direction );
	int axis = a.x > a.z && a.x > a.y ? 0 : a.z > a.y ? 2 : 1;
	vec3 d = direction / max( max( a.x, a.y ), a.z );
	float side = d[ axis ];
	vec2 uv = 0.5 * ( axis == 0 ? d.yz : axis == 1 ? d.zx : d.xy ) + 0.5;
	float size = float( textureSize( envMap, 0 ).x );
	vec2 p = uv * size - 0.5;
	vec2 i = floor( p );
	vec2 f = p - i;
	vec2 s1 = ( 1.0 + f * ( 3.0 + f * ( 3.0 - 2.0 * f ) ) ) / 6.0;
	vec2 s0 = 1.0 - s1;
	vec2 q = 1.0 - f;
	vec2 t0 = ( i + 0.5 - q * q * q / ( 6.0 * s0 ) ) / size;
	vec2 t1 = ( i + 1.5 + f * f * f / ( 6.0 * s1 ) ) / size;
	return mix(
		mix( textureCube( envMap, cubeDirection( axis, side, t0 ) ), textureCube( envMap, cubeDirection( axis, side, vec2( t1.x, t0.y ) ) ), s1.x ),
		mix( textureCube( envMap, cubeDirection( axis, side, vec2( t0.x, t1.y ) ) ), textureCube( envMap, cubeDirection( axis, side, t1 ) ), s1.x ),
		s1.y
	);
}
#endif
void main() {
	#ifdef ENVMAP_TYPE_PMREM
		vec4 texColor = textureLod( envMap, backgroundRotation * vWorldDirection, roughnessToMip( backgroundBlurriness ) );
	#else
		vec3 direction = backgroundRotation * vWorldDirection;
		vec4 texColor;
		if ( backgroundBlurriness > 0.0 ) {
			texColor = sampleBlurred( direction );
		} else {
			texColor = textureCube( envMap, direction );
		}
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Bg=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Gg=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Hg=`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
varying vec2 vHighPrecisionZW;
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vHighPrecisionZW = gl_Position.zw;
}`,Vg=`#if DEPTH_PACKING == 3200
	uniform float opacity;
#endif
#include <common>
#include <packing>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
varying vec2 vHighPrecisionZW;
void main() {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#if DEPTH_PACKING == 3200
		diffuseColor.a = opacity;
	#endif
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <logdepthbuf_fragment>
	#ifdef USE_REVERSED_DEPTH_BUFFER
		float fragCoordZ = vHighPrecisionZW[ 0 ] / vHighPrecisionZW[ 1 ];
	#else
		float fragCoordZ = 0.5 * vHighPrecisionZW[ 0 ] / vHighPrecisionZW[ 1 ] + 0.5;
	#endif
	#if DEPTH_PACKING == 3200
		gl_FragColor = vec4( vec3( 1.0 - fragCoordZ ), opacity );
	#elif DEPTH_PACKING == 3201
		gl_FragColor = packDepthToRGBA( fragCoordZ );
	#elif DEPTH_PACKING == 3202
		gl_FragColor = vec4( packDepthToRGB( fragCoordZ ), 1.0 );
	#elif DEPTH_PACKING == 3203
		gl_FragColor = vec4( packDepthToRG( fragCoordZ ), 0.0, 1.0 );
	#endif
}`,Wg=`#define DISTANCE
varying vec3 vWorldPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <worldpos_vertex>
	#include <clipping_planes_vertex>
	vWorldPosition = worldPosition.xyz;
}`,qg=`#define DISTANCE
uniform vec3 referencePosition;
uniform float nearDistance;
uniform float farDistance;
varying vec3 vWorldPosition;
#include <common>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	float dist = length( vWorldPosition - referencePosition );
	dist = ( dist - nearDistance ) / ( farDistance - nearDistance );
	dist = saturate( dist );
	gl_FragColor = vec4( dist, 0.0, 0.0, 1.0 );
}`,Xg=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,jg=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Kg=`uniform float scale;
attribute float lineDistance;
varying float vLineDistance;
#include <common>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	vLineDistance = scale * lineDistance;
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,Yg=`uniform vec3 diffuse;
uniform float opacity;
uniform float dashSize;
uniform float totalSize;
varying float vLineDistance;
#include <common>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	if ( mod( vLineDistance, totalSize ) > dashSize ) {
		discard;
	}
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,Jg=`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#if defined ( USE_ENVMAP ) || defined ( USE_SKINNING )
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinbase_vertex>
		#include <skinnormal_vertex>
		#include <defaultnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <fog_vertex>
}`,Zg=`uniform vec3 diffuse;
uniform float opacity;
#ifndef FLAT_SHADED
	varying vec3 vNormal;
#endif
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		reflectedLight.indirectDiffuse += lightMapTexel.rgb * lightMapIntensity * RECIPROCAL_PI;
	#else
		reflectedLight.indirectDiffuse += vec3( 1.0 );
	#endif
	#include <aomap_fragment>
	reflectedLight.indirectDiffuse *= diffuseColor.rgb;
	vec3 outgoingLight = reflectedLight.indirectDiffuse;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,$g=`#define LAMBERT
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,Qg=`#define LAMBERT
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_lambert_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_lambert_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,t1=`#define MATCAP
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <displacementmap_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
	vViewPosition = - mvPosition.xyz;
}`,e1=`#define MATCAP
uniform vec3 diffuse;
uniform float opacity;
uniform sampler2D matcap;
varying vec3 vViewPosition;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	vec3 viewDir = normalize( vViewPosition );
	vec3 x = normalize( vec3( viewDir.z, 0.0, - viewDir.x ) );
	vec3 y = cross( viewDir, x );
	vec2 uv = vec2( dot( x, normal ), dot( y, normal ) ) * 0.495 + 0.5;
	#ifdef USE_MATCAP
		vec4 matcapColor = texture2D( matcap, uv );
	#else
		vec4 matcapColor = vec4( vec3( mix( 0.2, 0.8, uv.y ) ), 1.0 );
	#endif
	vec3 outgoingLight = diffuseColor.rgb * matcapColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,i1=`#define NORMAL
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	vViewPosition = - mvPosition.xyz;
#endif
}`,n1=`#define NORMAL
uniform float opacity;
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <uv_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( 0.0, 0.0, 0.0, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	gl_FragColor = vec4( normalize( normal ) * 0.5 + 0.5, diffuseColor.a );
	#ifdef OPAQUE
		gl_FragColor.a = 1.0;
	#endif
}`,s1=`#define PHONG
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,r1=`#define PHONG
uniform vec3 diffuse;
uniform vec3 emissive;
uniform vec3 specular;
uniform float shininess;
uniform float opacity;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_phong_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_phong_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + reflectedLight.directSpecular + reflectedLight.indirectSpecular + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,a1=`#define STANDARD
varying vec3 vViewPosition;
#ifdef USE_TRANSMISSION
	varying vec3 vWorldPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
#ifdef USE_TRANSMISSION
	vWorldPosition = worldPosition.xyz;
#endif
}`,o1=`#define STANDARD
#ifdef PHYSICAL
	#define IOR
	#define USE_SPECULAR
#endif
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float roughness;
uniform float metalness;
uniform float opacity;
#ifdef IOR
	uniform float ior;
#endif
#ifdef USE_SPECULAR
	uniform float specularIntensity;
	uniform vec3 specularColor;
	#ifdef USE_SPECULAR_COLORMAP
		uniform sampler2D specularColorMap;
	#endif
	#ifdef USE_SPECULAR_INTENSITYMAP
		uniform sampler2D specularIntensityMap;
	#endif
#endif
#ifdef USE_CLEARCOAT
	uniform float clearcoat;
	uniform float clearcoatRoughness;
#endif
#ifdef USE_DIFFUSE_ROUGHNESS
	uniform float diffuseRoughness;
	#ifdef USE_DIFFUSE_ROUGHNESSMAP
		uniform sampler2D diffuseRoughnessMap;
	#endif
#endif
#ifdef USE_DISPERSION
	uniform float dispersion;
#endif
#ifdef USE_RETROREFLECTION
	uniform float retroreflectivity;
#endif
#ifdef USE_IRIDESCENCE
	uniform float iridescence;
	uniform float iridescenceIOR;
	uniform float iridescenceThicknessMinimum;
	uniform float iridescenceThicknessMaximum;
#endif
#ifdef USE_SHEEN
	uniform vec3 sheenColor;
	uniform float sheenRoughness;
	#ifdef USE_SHEEN_COLORMAP
		uniform sampler2D sheenColorMap;
	#endif
	#ifdef USE_SHEEN_ROUGHNESSMAP
		uniform sampler2D sheenRoughnessMap;
	#endif
#endif
#ifdef USE_ANISOTROPY
	uniform vec2 anisotropyVector;
	#ifdef USE_ANISOTROPYMAP
		uniform sampler2D anisotropyMap;
	#endif
#endif
varying vec3 vViewPosition;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <iridescence_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_physical_pars_fragment>
#include <transmission_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <clearcoat_pars_fragment>
#include <iridescence_pars_fragment>
#include <roughnessmap_pars_fragment>
#include <metalnessmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <roughnessmap_fragment>
	#include <metalnessmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <clearcoat_normal_fragment_begin>
	#include <clearcoat_normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_physical_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 totalDiffuse = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse;
	vec3 totalSpecular = reflectedLight.directSpecular + reflectedLight.indirectSpecular;
	#include <transmission_fragment>
	vec3 outgoingLight = totalDiffuse + totalSpecular + totalEmissiveRadiance;
	#ifdef USE_SHEEN
 
		outgoingLight = outgoingLight + sheenSpecularDirect + sheenSpecularIndirect;
 
 	#endif
	#ifdef USE_CLEARCOAT
		float dotNVcc = saturate( dot( geometryClearcoatNormal, geometryViewDir ) );
		vec3 Fcc = F_Schlick( material.clearcoatF0, material.clearcoatF90, dotNVcc );
		outgoingLight = outgoingLight * ( 1.0 - material.clearcoat * Fcc ) + ( clearcoatSpecularDirect + clearcoatSpecularIndirect ) * material.clearcoat;
	#endif
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,l1=`#define TOON
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,c1=`#define TOON
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <gradientmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_toon_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_toon_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,h1=`uniform float size;
uniform float scale;
#include <common>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
#ifdef USE_POINTS_UV
	varying vec2 vUv;
	uniform mat3 uvTransform;
#endif
void main() {
	#ifdef USE_POINTS_UV
		vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	#endif
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	gl_PointSize = size;
	#ifdef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) gl_PointSize *= ( scale / - mvPosition.z );
	#endif
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <fog_vertex>
}`,f1=`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <color_pars_fragment>
#include <map_particle_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_particle_fragment>
	#include <color_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,d1=`#include <common>
#include <batching_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <shadowmap_pars_vertex>
void main() {
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,u1=`uniform vec3 color;
uniform float opacity;
#include <common>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <logdepthbuf_pars_fragment>
#include <shadowmap_pars_fragment>
#include <shadowmask_pars_fragment>
void main() {
	#include <logdepthbuf_fragment>
	gl_FragColor = vec4( color, opacity * ( 1.0 - getShadowMask() ) );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,p1=`uniform float rotation;
uniform vec2 center;
#include <common>
#include <uv_pars_vertex>
#include <fog_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	vec4 mvPosition = modelViewMatrix[ 3 ];
	vec2 scale = vec2( length( modelMatrix[ 0 ].xyz ), length( modelMatrix[ 1 ].xyz ) );
	#ifndef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) scale *= - mvPosition.z;
	#endif
	vec2 alignedPosition = ( position.xy - ( center - vec2( 0.5 ) ) ) * scale;
	vec2 rotatedPosition;
	rotatedPosition.x = cos( rotation ) * alignedPosition.x - sin( rotation ) * alignedPosition.y;
	rotatedPosition.y = sin( rotation ) * alignedPosition.x + cos( rotation ) * alignedPosition.y;
	mvPosition.xy += rotatedPosition;
	gl_Position = projectionMatrix * mvPosition;
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,m1=`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
}`,se={alphahash_fragment:Up,alphahash_pars_fragment:Op,alphamap_fragment:zp,alphamap_pars_fragment:Bp,alphatest_fragment:Gp,alphatest_pars_fragment:Hp,aomap_fragment:Vp,aomap_pars_fragment:Wp,batching_pars_vertex:qp,batching_vertex:Xp,begin_vertex:jp,beginnormal_vertex:Kp,bsdfs:Yp,iridescence_fragment:Jp,bumpmap_pars_fragment:Zp,clipping_planes_fragment:$p,clipping_planes_pars_fragment:Qp,clipping_planes_pars_vertex:tm,clipping_planes_vertex:em,color_fragment:im,color_pars_fragment:nm,color_pars_vertex:sm,color_vertex:rm,common:am,defaultnormal_vertex:om,displacementmap_pars_vertex:lm,displacementmap_vertex:cm,emissivemap_fragment:hm,emissivemap_pars_fragment:fm,colorspace_fragment:dm,colorspace_pars_fragment:um,envmap_fragment:pm,envmap_common_pars_fragment:mm,envmap_pars_fragment:gm,envmap_pars_vertex:bm,envmap_physical_pars_fragment:Rm,envmap_vertex:vm,fog_vertex:xm,fog_pars_vertex:_m,fog_fragment:ym,fog_pars_fragment:Mm,gradientmap_pars_fragment:Sm,lightmap_pars_fragment:wm,lights_lambert_fragment:Tm,lights_lambert_pars_fragment:Em,lights_pars_begin:Am,lights_toon_fragment:Cm,lights_toon_pars_fragment:Pm,lights_phong_fragment:Im,lights_phong_pars_fragment:Lm,lights_physical_fragment:Dm,lights_physical_pars_fragment:km,lights_fragment_begin:Nm,lights_fragment_maps:Fm,lights_fragment_end:Um,lightprobes_pars_fragment:Om,logdepthbuf_fragment:zm,logdepthbuf_pars_fragment:Bm,logdepthbuf_pars_vertex:Gm,logdepthbuf_vertex:Hm,map_fragment:Vm,map_pars_fragment:Wm,map_particle_fragment:qm,map_particle_pars_fragment:Xm,metalnessmap_fragment:jm,metalnessmap_pars_fragment:Km,morphinstance_vertex:Ym,morphcolor_vertex:Jm,morphnormal_vertex:Zm,morphtarget_pars_vertex:$m,morphtarget_vertex:Qm,normal_fragment_begin:tg,normal_fragment_maps:eg,normal_pars_fragment:ig,normal_pars_vertex:ng,normal_vertex:sg,normalmap_pars_fragment:rg,clearcoat_normal_fragment_begin:ag,clearcoat_normal_fragment_maps:og,clearcoat_pars_fragment:lg,iridescence_pars_fragment:cg,opaque_fragment:hg,packing:fg,premultiplied_alpha_fragment:dg,project_vertex:ug,dithering_fragment:pg,dithering_pars_fragment:mg,roughnessmap_fragment:gg,roughnessmap_pars_fragment:bg,shadowmap_pars_fragment:vg,shadowmap_pars_vertex:xg,shadowmap_vertex:_g,shadowmask_pars_fragment:yg,skinbase_vertex:Mg,skinning_pars_vertex:Sg,skinning_vertex:wg,skinnormal_vertex:Tg,specularmap_fragment:Eg,specularmap_pars_fragment:Ag,tonemapping_fragment:Rg,tonemapping_pars_fragment:Cg,transmission_fragment:Pg,transmission_pars_fragment:Ig,uv_pars_fragment:Lg,uv_pars_vertex:Dg,uv_vertex:kg,worldpos_vertex:Ng,background_vert:Fg,background_frag:Ug,backgroundCube_vert:Og,backgroundCube_frag:zg,cube_vert:Bg,cube_frag:Gg,depth_vert:Hg,depth_frag:Vg,distance_vert:Wg,distance_frag:qg,equirect_vert:Xg,equirect_frag:jg,linedashed_vert:Kg,linedashed_frag:Yg,meshbasic_vert:Jg,meshbasic_frag:Zg,meshlambert_vert:$g,meshlambert_frag:Qg,meshmatcap_vert:t1,meshmatcap_frag:e1,meshnormal_vert:i1,meshnormal_frag:n1,meshphong_vert:s1,meshphong_frag:r1,meshphysical_vert:a1,meshphysical_frag:o1,meshtoon_vert:l1,meshtoon_frag:c1,points_vert:h1,points_frag:f1,shadow_vert:d1,shadow_frag:u1,sprite_vert:p1,sprite_frag:m1},Ja=class extends Di{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let i={width:t,height:t,depth:1},s=[i,i,i,i,i,i];this.texture=new Ca(s),this._setTextureOptions(e),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let i={uniforms:{tEquirect:{value:null}},vertexShader:`

				varying vec3 vWorldDirection;

				vec3 transformDirection( in vec3 dir, in mat4 matrix ) {

					return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );

				}

				void main() {

					vWorldDirection = transformDirection( position, modelMatrix );

					#include <begin_vertex>
					#include <project_vertex>

				}
			`,fragmentShader:`

				uniform sampler2D tEquirect;

				varying vec3 vWorldDirection;

				#include <common>

				void main() {

					vec3 direction = normalize( vWorldDirection );

					vec2 sampleUV = equirectUv( direction );

					gl_FragColor = texture2D( tEquirect, sampleUV );

				}
			`},s=new ps(5,5,5),r=new ti({name:"CubemapFromEquirect",uniforms:ar(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:li,blending:nr});r.uniforms.tEquirect.value=e;let a=new qe(s,r),o=e.minFilter;return e.minFilter===Bi&&(e.minFilter=ui),new Fr(1,10,this).update(t,a),e.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(t,e=!0,i=!0,s=!0){let r=t.getRenderTarget();for(let a=0;a<6;a++)t.setRenderTarget(this,a),t.clear(e,i,s);t.setRenderTarget(r)}},fc=class{constructor(t,e){this._renderer=t,this._name=e,this._cubeCamera=new Fr(1,10,null),this._boxMesh=new qe(new ps(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null}fromTexture(t,e){let i;return t.mapping===ms||t.mapping===Ps?(this._cubemapMaterial===null&&(this._cubemapMaterial=bu(this._name)),i=this._cubemapMaterial,i.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=gu(this._name)),i=this._equirectMaterial),i.uniforms.envMap.value=t,this.render(e,0,i),e}render(t,e,i){let s=this._boxMesh,r=this._cubeCamera;s.material=i,r.renderTarget=t,r.activeMipmapLevel=e;let a=t.width>>e;t.viewport.set(0,0,a,a),r.update(this._renderer,s),t.viewport.set(0,0,t.width,t.height)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=bu(this._name),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=gu(this._name),this._compileMaterial(this._equirectMaterial))}dispose(){this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._boxMesh.geometry.dispose()}_compileMaterial(t){this._boxMesh.material=t,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}};function dc(n,t,e){return new Ja(n,{minFilter:Bi,generateMipmaps:t,type:Dn,colorSpace:us,depthBuffer:e})}function Hr(n,t,e){return new ti({name:n,uniforms:t,vertexShader:se.cube_vert,fragmentShader:e,side:li,blending:nr,depthTest:!1,depthWrite:!1})}function gu(n){return Hr(n+"EquirectangularToCubemap",{envMap:{value:null}},`

		varying vec3 vWorldDirection;

		uniform sampler2D envMap;

		#include <common>

		void main() {

			// Average four subpixel samples to preserve small, bright features.
			vec3 direction = normalize( vWorldDirection );
			vec3 dx = dFdx( direction ) * 0.25;
			vec3 dy = dFdy( direction ) * 0.25;

			vec3 color = textureLod( envMap, equirectUv( normalize( direction - dx - dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction + dx - dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction - dx + dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction + dx + dy ) ), 0.0 ).rgb;
			gl_FragColor = vec4( color * 0.25, 1.0 );

		}
	`)}function bu(n){return Hr(n+"CubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureLod( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ), 0.0 ).rgb, 1.0 );

		}
	`)}var g1=256,vu=256,b1=512,cf=class{constructor(t){this._cubeMapGenerator=new fc(t,"BackgroundBlur"),this._sourceTarget=null,this._blurMaterial=null}fromTexture(t,e,i=null){let s=e*9-1,r=(s<0?Math.max(s+1,0):Math.pow(2,s))/64,a=Math.min(Math.max(lc(6/r),16),g1),o=Math.min(2*a,vu),l=2/o,c=2/a,h=Math.max(Math.sqrt(Math.max(r*r-c*c/3-l*l/6,0)),.25*c);i!==null&&i.width!==a&&(i.dispose(),i=null),i===null&&(i=dc(a,!1,!1),i.texture.minFilter=ui);let f=this._getSourceTarget(t);this._blurMaterial===null&&(this._blurMaterial=v1());let d=this._blurMaterial.uniforms;return d.envMap.value=f.texture,d.falloff.value=-.5/(h*h),d.level.value=Math.log2(f.width/o),d.sourceSize.value=o,d.radius.value=a>16?Math.ceil(4*h/l):0,this._cubeMapGenerator.render(i,0,this._blurMaterial),i}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._cubeMapGenerator.dispose()}_getSourceTarget(t){let e=t.image,s=t.mapping===ms||t.mapping===Ps?e[0].width||e[0].image.width:e.width/8,r=Math.min(Math.max(lc(s),vu),b1);return this._sourceTarget!==null&&this._sourceTarget.width!==r&&(this._sourceTarget.dispose(),this._sourceTarget=null),this._sourceTarget===null&&(this._sourceTarget=dc(r,!0,!1)),this._cubeMapGenerator.fromTexture(t,this._sourceTarget),this._sourceTarget}};function v1(){return Hr("BackgroundBlur",{envMap:{value:null},falloff:{value:0},level:{value:0},sourceSize:{value:0},radius:{value:0}},`

		#include <common>

		uniform samplerCube envMap;
		uniform float falloff;
		uniform float level;
		uniform int sourceSize;
		uniform int radius;

		varying vec3 vWorldDirection;

		// The texels of a cube map get smaller towards the edges of a face.
		// Taps read a coarser level there, so that they do not skip texels.
		vec3 sampleSource( vec3 tap ) {

			vec3 a = abs( tap );

			float m = max( a.x, max( a.y, a.z ) );

			return textureLod( envMap, tap, m < 1.0 ? level - 2.0 * log2( m ) : level ).rgb;

		}

		void main() {

			vec3 direction = normalize( vWorldDirection );
			float spacing = 2.0 / float( sourceSize );
			vec3 color = vec3( 0.0 );
			float weightSum = 0.0;

			if ( radius > 0 ) {

				vec3 up = abs( direction.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
				vec3 tangent = normalize( cross( up, direction ) );
				vec3 bitangent = cross( direction, tangent );

				// Weight tangent-plane taps by angular Gaussian and solid angle.
				// Uniform bounds prevent loop unrolling.
				int radius2 = radius * radius;

				for ( int i = - radius; i <= radius; i ++ ) {

					int jMax = int( sqrt( float( radius2 - i * i ) + 0.5 ) );
					float ox = float( i ) * spacing;
					vec3 row = direction + ox * tangent;

					for ( int j = 0; j <= jMax; j ++ ) {

						float oy = float( j ) * spacing;
						float r2 = ox * ox + oy * oy;
						float theta = atan( sqrt( r2 ) );
						float invR = inversesqrt( 1.0 + r2 );
						float weight = exp( falloff * theta * theta ) * invR * invR * invR;
						vec3 dy = oy * bitangent;

						color += weight * sampleSource( row + dy );
						weightSum += weight;

						// Mirrored taps share Gaussian and solid angle weights.
						if ( j > 0 ) {

							color += weight * sampleSource( row - dy );
							weightSum += weight;

						}

					}

				}

			} else {

				// Wide blurs pair every texel of the source with its antipode.
				for ( int axis = 0; axis < 3; axis ++ ) {

					for ( int y = 0; y < sourceSize; y ++ ) {

						for ( int x = 0; x < sourceSize; x ++ ) {

							vec2 st = ( vec2( float( x ), float( y ) ) + 0.5 ) * spacing - 1.0;

							vec3 d = axis == 0 ? vec3( 1.0, st ) : axis == 1 ? vec3( st.x, 1.0, st.y ) : vec3( st, 1.0 );
							float r2 = dot( d, d );
							float solidAngle = inversesqrt( r2 * r2 * r2 );
							float theta = acos( clamp( dot( direction, d * inversesqrt( r2 ) ), - 1.0, 1.0 ) );
							float weight = exp( falloff * theta * theta ) * solidAngle;

							color += weight * textureLod( envMap, d, level ).rgb;
							weightSum += weight;

							theta = PI - theta;
							weight = exp( falloff * theta * theta ) * solidAngle;

							color += weight * textureLod( envMap, - d, level ).rgb;
							weightSum += weight;

						}

					}

				}

			}

			gl_FragColor = vec4( color / weightSum, 1.0 );

		}
	`)}var bt={common:{diffuse:{value:new qt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Wt},alphaMap:{value:null},alphaMapTransform:{value:new Wt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Wt}},envmap:{envMap:{value:null},envMapRotation:{value:new Wt},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Wt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Wt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Wt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Wt},normalScale:{value:new ne(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Wt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Wt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Wt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Wt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new qt(16777215)}},lights:{ambientLightColor:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]},probesIntensity:{value:[]}},points:{diffuse:{value:new qt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Wt},alphaTest:{value:0},uvTransform:{value:new Wt}},sprite:{diffuse:{value:new qt(16777215)},opacity:{value:1},center:{value:new ne(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Wt},alphaMap:{value:null},alphaMapTransform:{value:new Wt},alphaTest:{value:0}}},es={basic:{uniforms:wi([bt.common,bt.specularmap,bt.envmap,bt.aomap,bt.lightmap,bt.fog]),vertexShader:se.meshbasic_vert,fragmentShader:se.meshbasic_frag},lambert:{uniforms:wi([bt.common,bt.specularmap,bt.envmap,bt.aomap,bt.lightmap,bt.emissivemap,bt.bumpmap,bt.normalmap,bt.displacementmap,bt.fog,bt.lights,{emissive:{value:new qt(0)},envMapIntensity:{value:1}}]),vertexShader:se.meshlambert_vert,fragmentShader:se.meshlambert_frag},phong:{uniforms:wi([bt.common,bt.specularmap,bt.envmap,bt.aomap,bt.lightmap,bt.emissivemap,bt.bumpmap,bt.normalmap,bt.displacementmap,bt.fog,bt.lights,{emissive:{value:new qt(0)},specular:{value:new qt(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:se.meshphong_vert,fragmentShader:se.meshphong_frag},standard:{uniforms:wi([bt.common,bt.envmap,bt.aomap,bt.lightmap,bt.emissivemap,bt.bumpmap,bt.normalmap,bt.displacementmap,bt.roughnessmap,bt.metalnessmap,bt.fog,bt.lights,{emissive:{value:new qt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:se.meshphysical_vert,fragmentShader:se.meshphysical_frag},toon:{uniforms:wi([bt.common,bt.aomap,bt.lightmap,bt.emissivemap,bt.bumpmap,bt.normalmap,bt.displacementmap,bt.gradientmap,bt.fog,bt.lights,{emissive:{value:new qt(0)}}]),vertexShader:se.meshtoon_vert,fragmentShader:se.meshtoon_frag},matcap:{uniforms:wi([bt.common,bt.bumpmap,bt.normalmap,bt.displacementmap,bt.fog,{matcap:{value:null}}]),vertexShader:se.meshmatcap_vert,fragmentShader:se.meshmatcap_frag},points:{uniforms:wi([bt.points,bt.fog]),vertexShader:se.points_vert,fragmentShader:se.points_frag},dashed:{uniforms:wi([bt.common,bt.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:se.linedashed_vert,fragmentShader:se.linedashed_frag},depth:{uniforms:wi([bt.common,bt.displacementmap]),vertexShader:se.depth_vert,fragmentShader:se.depth_frag},normal:{uniforms:wi([bt.common,bt.bumpmap,bt.normalmap,bt.displacementmap,{opacity:{value:1}}]),vertexShader:se.meshnormal_vert,fragmentShader:se.meshnormal_frag},sprite:{uniforms:wi([bt.sprite,bt.fog]),vertexShader:se.sprite_vert,fragmentShader:se.sprite_frag},background:{uniforms:{uvTransform:{value:new Wt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:se.background_vert,fragmentShader:se.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Wt}},vertexShader:se.backgroundCube_vert,fragmentShader:se.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:se.cube_vert,fragmentShader:se.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:se.equirect_vert,fragmentShader:se.equirect_frag},distance:{uniforms:wi([bt.common,bt.displacementmap,{referencePosition:{value:new U},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:se.distance_vert,fragmentShader:se.distance_frag},shadow:{uniforms:wi([bt.lights,bt.fog,{color:{value:new qt(0)},opacity:{value:1}}]),vertexShader:se.shadow_vert,fragmentShader:se.shadow_frag}};es.physical={uniforms:wi([es.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Wt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Wt},clearcoatNormalScale:{value:new ne(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Wt},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new Wt},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Wt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Wt},sheen:{value:0},sheenColor:{value:new qt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Wt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Wt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Wt},transmissionSamplerSize:{value:new ne},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Wt},attenuationDistance:{value:0},attenuationColor:{value:new qt(0)},specularColor:{value:new qt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Wt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Wt},anisotropyVector:{value:new ne},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Wt}}]),vertexShader:se.meshphysical_vert,fragmentShader:se.meshphysical_frag};var cc={r:0,b:0,g:0},x1=new Yt,Ou=new Wt;Ou.set(-1,0,0,0,1,0,0,0,1);function _1(n,t,e,i,s,r){let a=new qt(0),o=s===!0?0:1,l,c,h=null,f=0,d=null,u=new WeakMap,p=null;function v(E){let T=E.isScene===!0?E.background:null;if(T&&T.isTexture){let b=T.mapping;(b===ms||b===Ps||b===Oa||b===za)&&E.backgroundBlurriness>0&&T.isPMREMTexture===!1?T=g(E):T=t.get(T)}return T}function g(E){let T=E.background,b=u.get(E);b===void 0&&(b={texture:null,version:0,blurriness:0,renderTarget:null,onTextureDispose:function(){b.texture.removeEventListener("dispose",b.onTextureDispose),b.texture=null,b.renderTarget.dispose(),b.renderTarget=null}},u.set(E,b));let w=E.backgroundBlurriness;if(b.texture!==T||b.version!==T.pmremVersion||b.blurriness!==w){let D=T.image;if(!(D&&(T.isCubeTexture===!0?D.length===6&&D.includes(void 0)===!1:D.height>0)))return null;p===null&&(p=new cf(n)),b.renderTarget=p.fromTexture(T,w,b.renderTarget),b.texture!==T&&(b.texture!==null&&b.texture.removeEventListener("dispose",b.onTextureDispose),T.addEventListener("dispose",b.onTextureDispose),b.texture=T),b.version=T.pmremVersion,b.blurriness=w}return b.renderTarget.texture}function m(E){let T=!1,b=v(E);b===null?A(a,o):b&&b.isColor&&(A(b,1),T=!0);let w=n.xr.getEnvironmentBlendMode();w==="additive"?e.buffers.color.setClear(0,0,0,1,r):w==="alpha-blend"&&e.buffers.color.setClear(0,0,0,0,r),(n.autoClear||T)&&(e.buffers.depth.setTest(!0),e.buffers.depth.setMask(!0),e.buffers.color.setMask(!0),n.clear(n.autoClearColor,n.autoClearDepth,n.autoClearStencil))}function x(E,T){let b=v(T);b&&b.isCubeTexture?(c===void 0&&(c=new qe(new ps(1,1,1),new ti({name:"BackgroundCubeMaterial",uniforms:ar(es.backgroundCube.uniforms),vertexShader:es.backgroundCube.vertexShader,fragmentShader:es.backgroundCube.fragmentShader,side:li,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(w,D,C){this.matrixWorld.copyPosition(C.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),i.update(c)),c.material.uniforms.envMap.value=b,c.material.uniforms.backgroundBlurriness.value=T.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=T.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(x1.makeRotationFromEuler(T.backgroundRotation)).transpose(),b.isRenderTargetTexture===!1&&c.material.uniforms.backgroundRotation.value.premultiply(Ou),c.material.toneMapped=he.getTransfer(b.colorSpace)!==xe,(h!==b||f!==b.version||d!==n.toneMapping)&&(c.material.needsUpdate=!0,h=b,f=b.version,d=n.toneMapping),c.layers.enableAll(),E.unshift(c,c.geometry,c.material,0,0,null)):b&&b.isTexture&&(l===void 0&&(l=new qe(new ir(2,2),new ti({name:"BackgroundMaterial",uniforms:ar(es.background.uniforms),vertexShader:es.background.vertexShader,fragmentShader:es.background.fragmentShader,side:Zi,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),i.update(l)),l.material.uniforms.t2D.value=b,l.material.uniforms.backgroundIntensity.value=T.backgroundIntensity,l.material.toneMapped=he.getTransfer(b.colorSpace)!==xe,b.matrixAutoUpdate===!0&&b.updateMatrix(),l.material.uniforms.uvTransform.value.copy(b.matrix),(h!==b||f!==b.version||d!==n.toneMapping)&&(l.material.needsUpdate=!0,h=b,f=b.version,d=n.toneMapping),l.layers.enableAll(),E.unshift(l,l.geometry,l.material,0,0,null))}function A(E,T){E.getRGB(cc,Zh(n)),e.buffers.color.setClear(cc.r,cc.g,cc.b,T,r)}function M(){c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),u=new WeakMap,p!==null&&(p.dispose(),p=null)}return{getClearColor:function(){return a},setClearColor:function(E,T=1){a.set(E),o=T,A(a,o)},getClearAlpha:function(){return o},setClearAlpha:function(E){o=E,A(a,o)},render:m,addToRenderList:x,dispose:M}}function y1(n,t){let e=n.getParameter(n.MAX_VERTEX_ATTRIBS),i={},s=d(null),r=s,a=!1;function o(F,O,k,G,V){let Q=!1,q=f(F,G,k,O);r!==q&&(r=q,c(r.object)),Q=u(F,G,k,V),Q&&p(F,G,k,V),V!==null&&t.update(V,n.ELEMENT_ARRAY_BUFFER),(Q||a)&&(a=!1,M(F,O,k,G),V!==null&&n.bindBuffer(n.ELEMENT_ARRAY_BUFFER,t.get(V).buffer))}function l(){return n.createVertexArray()}function c(F){return n.bindVertexArray(F)}function h(F){return n.deleteVertexArray(F)}function f(F,O,k,G){let V=G.wireframe===!0,Q=i[O.id];Q===void 0&&(Q={},i[O.id]=Q);let q=F.isInstancedMesh===!0?F.id:0,et=Q[q];et===void 0&&(et={},Q[q]=et);let j=et[k.id];j===void 0&&(j={},et[k.id]=j);let it=j[V];return it===void 0&&(it=d(l()),j[V]=it),it}function d(F){let O=[],k=[],G=[];for(let V=0;V<e;V++)O[V]=0,k[V]=0,G[V]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:O,enabledAttributes:k,attributeDivisors:G,object:F,attributes:{},index:null}}function u(F,O,k,G){let V=r.attributes,Q=O.attributes,q=0,et=k.getAttributes();for(let j in et)if(et[j].location>=0){let yt=V[j],St=Q[j];if(St===void 0&&(j==="instanceMatrix"&&F.instanceMatrix&&(St=F.instanceMatrix),j==="instanceColor"&&F.instanceColor&&(St=F.instanceColor)),yt===void 0||yt.attribute!==St||St&&yt.data!==St.data)return!0;q++}return r.attributesNum!==q||r.index!==G}function p(F,O,k,G){let V={},Q=O.attributes,q=0,et=k.getAttributes();for(let j in et)if(et[j].location>=0){let yt=Q[j];yt===void 0&&(j==="instanceMatrix"&&F.instanceMatrix&&(yt=F.instanceMatrix),j==="instanceColor"&&F.instanceColor&&(yt=F.instanceColor));let St={};St.attribute=yt,yt&&yt.data&&(St.data=yt.data),V[j]=St,q++}r.attributes=V,r.attributesNum=q,r.index=G}function v(){let F=r.newAttributes;for(let O=0,k=F.length;O<k;O++)F[O]=0}function g(F){m(F,0)}function m(F,O){let k=r.newAttributes,G=r.enabledAttributes,V=r.attributeDivisors;k[F]=1,G[F]===0&&(n.enableVertexAttribArray(F),G[F]=1),V[F]!==O&&(n.vertexAttribDivisor(F,O),V[F]=O)}function x(){let F=r.newAttributes,O=r.enabledAttributes;for(let k=0,G=O.length;k<G;k++)O[k]!==F[k]&&(n.disableVertexAttribArray(k),O[k]=0)}function A(F,O,k,G,V,Q,q){q===!0?n.vertexAttribIPointer(F,O,k,V,Q):n.vertexAttribPointer(F,O,k,G,V,Q)}function M(F,O,k,G){v();let V=G.attributes,Q=k.getAttributes(),q=O.defaultAttributeValues;for(let et in Q){let j=Q[et];if(j.location>=0){let it=V[et];if(it===void 0&&(et==="instanceMatrix"&&F.instanceMatrix&&(it=F.instanceMatrix),et==="instanceColor"&&F.instanceColor&&(it=F.instanceColor)),it!==void 0){let yt=it.normalized,St=it.itemSize,oe=t.get(it);if(oe===void 0)continue;let $=oe.buffer,vt=oe.type,Tt=oe.bytesPerElement,Ut=vt===n.INT||vt===n.UNSIGNED_INT||it.gpuType===wl;if(it.isInterleavedBufferAttribute){let xt=it.data,Kt=xt.isInterleavedBuffer===!0?xt.stride:xt.itemSize,Ye=it.offset;if(xt.isInstancedInterleavedBuffer||xt.isInstancedBufferAttribute){for(let Ot=0;Ot<j.locationSize;Ot++)m(j.location+Ot,xt.meshPerAttribute);F.isInstancedMesh!==!0&&G._maxInstanceCount===void 0&&(G._maxInstanceCount=xt.meshPerAttribute*xt.count)}else for(let Ot=0;Ot<j.locationSize;Ot++)g(j.location+Ot);n.bindBuffer(n.ARRAY_BUFFER,$);for(let Ot=0;Ot<j.locationSize;Ot++)A(j.location+Ot,St/j.locationSize,vt,yt,Kt*Tt,(Ye+St/j.locationSize*Ot)*Tt,Ut)}else{if(it.isInstancedBufferAttribute){for(let xt=0;xt<j.locationSize;xt++)m(j.location+xt,it.meshPerAttribute);F.isInstancedMesh!==!0&&G._maxInstanceCount===void 0&&(G._maxInstanceCount=it.meshPerAttribute*it.count)}else for(let xt=0;xt<j.locationSize;xt++)g(j.location+xt);n.bindBuffer(n.ARRAY_BUFFER,$);for(let xt=0;xt<j.locationSize;xt++)A(j.location+xt,St/j.locationSize,vt,yt,St*Tt,St/j.locationSize*xt*Tt,Ut)}}else if(q!==void 0){let yt=q[et];if(yt!==void 0)switch(yt.length){case 2:n.vertexAttrib2fv(j.location,yt);break;case 3:n.vertexAttrib3fv(j.location,yt);break;case 4:n.vertexAttrib4fv(j.location,yt);break;default:n.vertexAttrib1fv(j.location,yt)}}}}x()}function E(){D();for(let F in i){let O=i[F];for(let k in O){let G=O[k];for(let V in G){let Q=G[V];for(let q in Q)h(Q[q].object),delete Q[q];delete G[V]}}delete i[F]}}function T(F){if(i[F.id]===void 0)return;let O=i[F.id];for(let k in O){let G=O[k];for(let V in G){let Q=G[V];for(let q in Q)h(Q[q].object),delete Q[q];delete G[V]}}delete i[F.id]}function b(F){for(let O in i){let k=i[O];for(let G in k){let V=k[G];if(V[F.id]===void 0)continue;let Q=V[F.id];for(let q in Q)h(Q[q].object),delete Q[q];delete V[F.id]}}}function w(F){for(let O in i){let k=i[O],G=F.isInstancedMesh===!0?F.id:0,V=k[G];if(V!==void 0){for(let Q in V){let q=V[Q];for(let et in q)h(q[et].object),delete q[et];delete V[Q]}delete k[G],Object.keys(k).length===0&&delete i[O]}}}function D(){C(),a=!0,r!==s&&(r=s,c(r.object))}function C(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:o,reset:D,resetDefaultState:C,dispose:E,releaseStatesOfGeometry:T,releaseStatesOfObject:w,releaseStatesOfProgram:b,initAttributes:v,enableAttribute:g,disableUnusedAttributes:x}}function M1(n,t,e){let i;function s(l){i=l}function r(l,c){n.drawArrays(i,l,c),e.update(c,i,1)}function a(l,c,h){h!==0&&(n.drawArraysInstanced(i,l,c,h),e.update(c,i,h))}function o(l,c,h){if(h===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,l,0,c,0,h);let d=0;for(let u=0;u<h;u++)d+=c[u];e.update(d,i,1)}this.setMode=s,this.render=r,this.renderInstances=a,this.renderMultiDraw=o}function S1(n,t,e,i){let s;function r(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){let b=t.get("EXT_texture_filter_anisotropic");s=n.getParameter(b.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function a(b){return!(b!==kn&&i.convert(b)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(b){let w=b===Dn&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(b!==$i&&b!==tn&&!w&&i.convert(b)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_TYPE))}function l(b){if(b==="highp"){if(n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.HIGH_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.HIGH_FLOAT).precision>0)return"highp";b="mediump"}return b==="mediump"&&n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.MEDIUM_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=e.precision!==void 0?e.precision:"highp",h=l(c);h!==c&&(Vt("WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);let f=e.reversedDepthBuffer===!0&&t.has("EXT_clip_control"),d=e.logarithmicDepthBuffer===!0&&f===!1;e.reversedDepthBuffer===!0&&f===!1&&Vt("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),e.logarithmicDepthBuffer===!0&&f===!0&&Vt("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let u=n.getParameter(n.MAX_TEXTURE_IMAGE_UNITS),p=n.getParameter(n.MAX_VERTEX_TEXTURE_IMAGE_UNITS),v=n.getParameter(n.MAX_TEXTURE_SIZE),g=n.getParameter(n.MAX_CUBE_MAP_TEXTURE_SIZE),m=n.getParameter(n.MAX_VERTEX_ATTRIBS),x=n.getParameter(n.MAX_VERTEX_UNIFORM_VECTORS),A=n.getParameter(n.MAX_VARYING_VECTORS),M=n.getParameter(n.MAX_FRAGMENT_UNIFORM_VECTORS),E=n.getParameter(n.MAX_SAMPLES),T=n.getParameter(n.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:a,textureTypeReadable:o,precision:c,logarithmicDepthBuffer:d,reversedDepthBuffer:f,maxTextures:u,maxVertexTextures:p,maxTextureSize:v,maxCubemapSize:g,maxAttributes:m,maxVertexUniforms:x,maxVaryings:A,maxFragmentUniforms:M,maxSamples:E,samples:T}}function w1(n){let t=this,e=null,i=0,s=!1,r=!1,a=new In,o=new Wt,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(f,d){let u=f.length!==0||d||i!==0||s;return s=d,i=f.length,u},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(f,d){e=h(f,d,0)},this.setState=function(f,d,u){let p=f.clippingPlanes,v=f.clipIntersection,g=f.clipShadows,m=n.get(f);if(!s||p===null||p.length===0||r&&!g)r?h(null):c();else{let x=r?0:i,A=x*4,M=m.clippingState||null;l.value=M,M=h(p,d,A,u);for(let E=0;E!==A;++E)M[E]=e[E];m.clippingState=M,this.numIntersection=v?this.numPlanes:0,this.numPlanes+=x}};function c(){l.value!==e&&(l.value=e,l.needsUpdate=i>0),t.numPlanes=i,t.numIntersection=0}function h(f,d,u,p){let v=f!==null?f.length:0,g=null;if(v!==0){if(g=l.value,p!==!0||g===null){let m=u+v*4,x=d.matrixWorldInverse;o.getNormalMatrix(x),(g===null||g.length<m)&&(g=new Float32Array(m));for(let A=0,M=u;A!==v;++A,M+=4)a.copy(f[A]).applyMatrix4(x,o),a.normal.toArray(g,M),g[M+3]=a.constant}l.value=g,l.needsUpdate=!0}return t.numPlanes=v,t.numIntersection=0,g}}var xu=256,T1=3,E1=20,zu=256,Bu=16,A1=3,R1=new U,C1=new qt,uc=class n{constructor(t){this._renderer=t,this._cubeSize=0,this._sourceTarget=null,this._cubeMapGenerator=new fc(t,"PMREM"),this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(t,e=0,i=.1,s=100,r={}){let{size:a=256,position:o=R1}=r,l=this._renderer;this._setSize(a);let c=this._allocateTarget(),h=this._getSourceTarget(!0);e>0&&(h.texture.mipmapsAutoUpdate=!1);let f=l.autoClear,d=l.autoClearColor,u=l.autoClearDepth,p=l.autoClearStencil,v=t.background;l.autoClear=!0,l.autoClearColor=!0,l.autoClearDepth=!0,l.autoClearStencil=!0,v===null&&(t.background=l.getClearColor(C1));let g=new Fr(i,s,h);return g.position.copy(o),g.update(l,t),l.autoClear=f,l.autoClearColor=d,l.autoClearDepth=u,l.autoClearStencil=p,t.background=v,e>0&&(h.texture.mipmapsAutoUpdate=!0,this._blur(c,e)),this._applyPMREM(c),c}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubeMapGenerator.compileCubemapShader()}compileEquirectangularShader(){this._cubeMapGenerator.compileEquirectangularShader()}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._cubeMapGenerator.dispose()}static lodToRoughness(t,e){return e>0?1-Math.sqrt(1-t/e):0}_setSize(t){this._cubeSize=Math.max(xu,lc(t))}_fromTexture(t,e){t.mapping===ms||t.mapping===Ps?this._setSize(t.image.length===0?xu:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4);let i=e||this._allocateTarget();return this._cubeMapGenerator.fromTexture(t,this._getSourceTarget()),this._applyPMREM(i),i}_allocateTarget(){let t=this._cubeSize,e=dc(t,!1,!1),i=Math.log2(t)-T1;for(let s=0;s<=i;s++)e.texture.mipmaps.push({width:t>>s,height:t>>s});return e.texture.name="PMREM",e.texture.isPMREMTexture=!0,e}_getSourceTarget(t=!1){let e=this._cubeSize,i=this._sourceTarget;return(i===null||i.width!==e||t&&i.depthBuffer===!1)&&(i!==null&&i.dispose(),this._sourceTarget=dc(e,!0,t)),this._sourceTarget}_applyPMREM(t){this._ggxMaterial===null&&(this._ggxMaterial=P1(),this._integrationMaterial=I1());let e=this._cubeSize,i=t.texture.mipmaps.length-1,s=this._ggxMaterial.uniforms;s.envMap.value=this._sourceTarget.texture;let r=this._integrationMaterial.uniforms;r.envMap.value=this._sourceTarget.texture,r.sourceLod.value=Math.log2(e/Bu);for(let a=0;a<=i;a++){let o=n.lodToRoughness(a,i);if(a>i-A1)r.roughness.value=o,this._cubeMapGenerator.render(t,a,this._integrationMaterial);else{let l=o>0?Math.log2(e)+.5*Math.log2(6/(zu*Math.pow(o,4)))+.5:0;s.roughness.value=o,s.lodBias.value=l,this._cubeMapGenerator.render(t,a,this._ggxMaterial)}}}_blur(t,e){this._blurMaterial===null&&(this._blurMaterial=L1());let i=this._blurMaterial,s=i.uniforms,r=this._sourceTarget;s.sigma.value=Math.min(e,Math.PI)/Math.SQRT2,s.envMap.value=r.texture,this._cubeMapGenerator.render(t,0,i),s.envMap.value=t.texture,this._cubeMapGenerator.render(r,0,i)}};function P1(){return Hr("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${zu}u

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float roughness;
		uniform float lodBias;

		#include <common>

		// Van der Corput radical inverse
		float radicalInverse_VdC( uint bits ) {

			bits = ( bits << 16u ) | ( bits >> 16u );
			bits = ( ( bits & 0x55555555u ) << 1u ) | ( ( bits & 0xAAAAAAAAu ) >> 1u );
			bits = ( ( bits & 0x33333333u ) << 2u ) | ( ( bits & 0xCCCCCCCCu ) >> 2u );
			bits = ( ( bits & 0x0F0F0F0Fu ) << 4u ) | ( ( bits & 0xF0F0F0F0u ) >> 4u );
			bits = ( ( bits & 0x00FF00FFu ) << 8u ) | ( ( bits & 0xFF00FF00u ) >> 8u );
			return float( bits ) * 2.3283064365386963e-10; // / 0x100000000

		}

		// Hammersley sequence
		vec2 hammersley( uint i, uint N ) {

			return vec2( float( i ) / float( N ), radicalInverse_VdC( i ) );

		}

		void main() {

			vec3 N = normalize( vWorldDirection );

			// For very low roughness, just sample the environment directly
			if ( roughness < 0.001 ) {

				gl_FragColor = vec4( textureLod( envMap, N, 0.0 ).rgb, 1.0 );
				return;

			}

			float alpha = roughness * roughness;
			float alpha2 = alpha * alpha;

			// Tangent space basis for VNDF sampling
			vec3 up = abs( N.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
			vec3 tangent = normalize( cross( up, N ) );
			vec3 bitangent = cross( N, tangent );

			vec3 prefilteredColor = vec3( 0.0 );
			float totalWeight = 0.0;

			for ( uint i = 0u; i < GGX_SAMPLES; i ++ ) {

				vec2 Xi = hammersley( i, GGX_SAMPLES );

				// With V = N, sample the reflected direction directly.
				float invQ = 1.0 / ( 1.0 - Xi.x + alpha2 * Xi.x );
				float NdotL = ( 1.0 - Xi.x - alpha2 * Xi.x ) * invQ;

				if ( NdotL > 0.0 ) {

					float phi = 2.0 * PI * Xi.y;
					float sinTheta = 2.0 * alpha * sqrt( Xi.x * ( 1.0 - Xi.x ) ) * invQ;
					vec3 L = N * NdotL + ( tangent * cos( phi ) + bitangent * sin( phi ) ) * sinTheta;

					// Match the source mip to the sample's solid angle. The terms
					// independent of the sample are precomputed in lodBias.
					float d = alpha2 * invQ;
					float lod = max( log2( d ) + lodBias, 0.0 );

					// Weight by NdotL for the split-sum approximation
					prefilteredColor += textureLod( envMap, L, lod ).rgb * NdotL;
					totalWeight += NdotL;

				}

			}

			gl_FragColor = vec4( prefilteredColor / totalWeight, 1.0 );

		}
	`)}function I1(){return Hr("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:Bu}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float roughness;
		uniform float sourceLod;
		uniform int sourceSize;

		void main() {

			vec3 N = normalize( vWorldDirection );

			float alpha = roughness * roughness;
			float alpha2 = alpha * alpha;

			float texelSize = 2.0 / float( sourceSize );

			vec3 prefilteredColor = vec3( 0.0 );
			float totalWeight = 0.0;

			// Pair opposite texels: only the one in N's hemisphere contributes.
			for ( int face = 0; face < 3; face ++ ) {

				for ( int y = 0; y < sourceSize; y ++ ) {

					for ( int x = 0; x < sourceSize; x ++ ) {

						vec2 uv = ( vec2( x, y ) + 0.5 ) * texelSize - 1.0;
						vec3 texelDirection = face == 0 ? vec3( 1.0, uv ) : ( face == 1 ? vec3( uv.x, 1.0, uv.y ) : vec3( uv, 1.0 ) );

						float invDistance = inversesqrt( 1.0 + dot( uv, uv ) );
						float NdotL = dot( N, texelDirection );
						texelDirection *= NdotL < 0.0 ? - 1.0 : 1.0;
						NdotL = abs( NdotL ) * invDistance;

						// With V = N, NdotH squared is ( 1 + NdotL ) / 2. Common factors
						// in the GGX distribution and texel solid angle cancel when normalized.
						float d = 1.0 + alpha2 + ( alpha2 - 1.0 ) * NdotL;
						float weight = NdotL * invDistance * invDistance * invDistance / ( d * d );

						prefilteredColor += textureLod( envMap, texelDirection, sourceLod ).rgb * weight;
						totalWeight += weight;

					}

				}

			}

			gl_FragColor = vec4( prefilteredColor / totalWeight, 1.0 );

		}
	`)}function L1(){return Hr("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${E1}
		#define GOLDEN_ANGLE 2.39996322973

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float sigma;

		#include <common>

		void main() {

			vec3 outputDirection = normalize( vWorldDirection );

			vec3 up = abs( outputDirection.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
			vec3 tangent = normalize( cross( up, outputDirection ) );
			vec3 bitangent = cross( outputDirection, tangent );

			// Truncate the kernel at three standard deviations or at the antipode.
			float thetaMax = min( 3.0 * sigma, PI );
			float truncation = 1.0 - exp( - 0.5 * thetaMax * thetaMax / ( sigma * sigma ) );

			vec3 accumColor = vec3( 0.0 );
			float accumWeight = 0.0;

			for ( int i = 0; i < SAMPLES; i ++ ) {

				// Stratified inverse-CDF sampling of the Gaussian, placed on a golden-angle spiral.
				float stratum = ( float( i ) + 0.5 ) / float( SAMPLES );
				float theta = sigma * sqrt( - 2.0 * log( 1.0 - stratum * truncation ) );
				float phi = float( i ) * GOLDEN_ANGLE;

				vec3 offset = cos( phi ) * tangent + sin( phi ) * bitangent;
				vec3 sampleDirection = cos( theta ) * outputDirection + sin( theta ) * offset;

				// Correct the planar sample density to solid angle.
				float weight = sin( theta ) / theta;

				accumColor += weight * textureLod( envMap, sampleDirection, 0.0 ).rgb;
				accumWeight += weight;

			}

			gl_FragColor = vec4( accumColor / accumWeight, 1.0 );

		}
	`)}function D1(n){let t=new WeakMap,e=new WeakMap,i=null;function s(d,u=!1){return d==null?null:u?a(d):r(d)}function r(d){if(d&&d.isTexture){let u=d.mapping;if(u===Oa||u===za)if(t.has(d)){let p=t.get(d).texture;return o(p,d.mapping)}else{let p=d.image;if(p&&p.height>0){let v=new Ja(p.height);return v.fromEquirectangularTexture(n,d),t.set(d,v),d.addEventListener("dispose",c),o(v.texture,d.mapping)}else return null}}return d}function a(d){if(d&&d.isTexture&&d.isPMREMTexture!==!0){let u=d.mapping,p=u===Oa||u===za,v=u===ms||u===Ps;if(p||v){let g=e.get(d),m=g!==void 0?g.texture.pmremVersion:0;if(d.isRenderTargetTexture&&d.pmremVersion!==m)return i===null&&(i=new uc(n)),g=p?i.fromEquirectangular(d,g):i.fromCubemap(d,g),g.texture.pmremVersion=d.pmremVersion,e.set(d,g),g.texture;if(g!==void 0)return g.texture;{let x=d.image;return p&&x&&x.height>0||v&&x&&l(x)?(i===null&&(i=new uc(n)),g=p?i.fromEquirectangular(d):i.fromCubemap(d),g.texture.pmremVersion=d.pmremVersion,e.set(d,g),d.addEventListener("dispose",h),g.texture):null}}}return d}function o(d,u){return u===Oa?d.mapping=ms:u===za&&(d.mapping=Ps),d}function l(d){let u=0,p=6;for(let v=0;v<p;v++)d[v]!==void 0&&u++;return u===p}function c(d){let u=d.target;u.removeEventListener("dispose",c);let p=t.get(u);p!==void 0&&(t.delete(u),p.dispose())}function h(d){let u=d.target;u.removeEventListener("dispose",h);let p=e.get(u);p!==void 0&&(e.delete(u),p.dispose())}function f(){t=new WeakMap,e=new WeakMap,i!==null&&(i.dispose(),i=null)}return{get:s,dispose:f}}function k1(n){let t={};function e(i){if(t[i]!==void 0)return t[i];let s=n.getExtension(i);return t[i]=s,s}return{has:function(i){return e(i)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(i){let s=e(i);return s===null&&Wn("WebGLRenderer: "+i+" extension not supported."),s}}}function N1(n,t,e,i){let s={},r=new WeakMap,a=new FinalizationRegistry(p=>delete s[p]);function o(p){l(p.target)}function l(p){p.index!==null&&t.remove(p.index);for(let g in p.attributes)t.remove(p.attributes[g]);p.removeEventListener("dispose",o),delete s[p.id],a.unregister(p);let v=r.get(p);v&&(t.remove(v),r.delete(p)),i.releaseStatesOfGeometry(p),p.isInstancedBufferGeometry===!0&&delete p._maxInstanceCount,e.memory.geometries--}function c(p,v){return s[v.id]!==void 0||(v.addEventListener("dispose",o),s[v.id]=new WeakRef(v),a.register(v,v.id,v),e.memory.geometries++),v}function h(p){let v=p.attributes;for(let g in v)t.update(v[g],n.ARRAY_BUFFER)}function f(p){let v=p.index,g=p.attributes.position,m=0;if(g===void 0)return;let x=v!==null?v.count:g.count-1,A=g.count>=65535?Aa:Ea,M=new A(Math.ceil(x/3)*6,1),E=M.array;if(v!==null){let b=v.array;m=v.version;for(let w=0,D=0;w<x;w+=3){let C=b[w+0],F=b[w+1],O=b[w+2];E[D++]=C,E[D++]=F,E[D++]=F,E[D++]=O,E[D++]=O,E[D++]=C}}else{m=g.version;for(let b=0,w=0;b<x;b+=3){let D=b+0,C=b+1,F=b+2;E[w++]=D,E[w++]=C,E[w++]=C,E[w++]=F,E[w++]=F,E[w++]=D}}M.version=m;let T=r.get(p);T&&t.remove(T),r.set(p,M)}function d(p){let v=r.get(p);if(v){let g=p.index;g!==null&&v.version<g.version&&f(p)}else f(p);return r.get(p)}function u(){for(let p in s){let v=s[p].deref();v!==void 0&&l(v)}}return{get:c,update:h,getWireframeAttribute:d,dispose:u}}function F1(n,t,e){let i;function s(f){i=f}let r,a;function o(f){r=f.type,a=f.bytesPerElement}function l(f,d){n.drawElements(i,d,r,f*a),e.update(d,i,1)}function c(f,d,u){u!==0&&(n.drawElementsInstanced(i,d,r,f*a,u),e.update(d,i,u))}function h(f,d,u){if(u===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,d,0,r,f,0,u);let v=0;for(let g=0;g<u;g++)v+=d[g];e.update(v,i,1)}this.setMode=s,this.setIndex=o,this.render=l,this.renderInstances=c,this.renderMultiDraw=h}function U1(n){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function i(r,a,o){switch(e.calls++,a){case n.TRIANGLES:e.triangles+=o*(r/3);break;case n.LINES:e.lines+=o*(r/2);break;case n.LINE_STRIP:e.lines+=o*(r-1);break;case n.LINE_LOOP:e.lines+=o*r;break;case n.POINTS:e.points+=o*r;break;default:Gt("WebGLInfo: Unknown draw mode:",a);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:i}}function O1(n,t,e){let i=new WeakMap,s=new de;function r(a,o,l){let c=a.morphTargetInfluences,h=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,f=h!==void 0?h.length:0,d=i.get(o);if(d===void 0||d.count!==f){let D=function(){b.dispose(),i.delete(o),o.removeEventListener("dispose",D)};d!==void 0&&d.texture.dispose();let u=o.morphAttributes.position!==void 0,p=o.morphAttributes.normal!==void 0,v=o.morphAttributes.color!==void 0,g=o.morphAttributes.position||[],m=o.morphAttributes.normal||[],x=o.morphAttributes.color||[],A=0;u===!0&&(A=1),p===!0&&(A=2),v===!0&&(A=3);let M=o.attributes.position.count*A,E=1;M>t.maxTextureSize&&(E=Math.ceil(M/t.maxTextureSize),M=t.maxTextureSize);let T=new Float32Array(M*E*4*f),b=new Sa(T,M,E,f);b.type=tn,b.needsUpdate=!0;let w=A*4;for(let C=0;C<f;C++){let F=g[C],O=m[C],k=x[C],G=M*E*4*C;for(let V=0;V<F.count;V++){let Q=V*w;u===!0&&(s.fromBufferAttribute(F,V),T[G+Q+0]=s.x,T[G+Q+1]=s.y,T[G+Q+2]=s.z,T[G+Q+3]=0),p===!0&&(s.fromBufferAttribute(O,V),T[G+Q+4]=s.x,T[G+Q+5]=s.y,T[G+Q+6]=s.z,T[G+Q+7]=0),v===!0&&(s.fromBufferAttribute(k,V),T[G+Q+8]=s.x,T[G+Q+9]=s.y,T[G+Q+10]=s.z,T[G+Q+11]=k.itemSize===4?s.w:1)}}d={count:f,texture:b,size:new ne(M,E)},i.set(o,d),o.addEventListener("dispose",D)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)l.getUniforms().setValue(n,"morphTexture",a.morphTexture,e);else{let u=0;for(let v=0;v<c.length;v++)u+=c[v];let p=o.morphTargetsRelative?1:1-u;l.getUniforms().setValue(n,"morphTargetBaseInfluence",p),l.getUniforms().setValue(n,"morphTargetInfluences",c)}l.getUniforms().setValue(n,"morphTargetsTexture",d.texture,e),l.getUniforms().setValue(n,"morphTargetsTextureSize",d.size)}return{update:r}}function z1(n,t,e,i,s){let r=new WeakMap;function a(c){let h=s.render.frame,f=c.geometry,d=t.get(c,f);if(r.get(d)!==h&&(t.update(d),r.set(d,h)),c.isInstancedMesh&&(c.hasEventListener("dispose",l)===!1&&c.addEventListener("dispose",l),r.get(c)!==h&&(e.update(c.instanceMatrix,n.ARRAY_BUFFER),c.instanceColor!==null&&e.update(c.instanceColor,n.ARRAY_BUFFER),r.set(c,h))),c.isSkinnedMesh){let u=c.skeleton;r.get(u)!==h&&(u.update(),r.set(u,h))}return d}function o(){r=new WeakMap}function l(c){let h=c.target;h.removeEventListener("dispose",l),i.releaseStatesOfObject(h),e.remove(h.instanceMatrix),h.instanceColor!==null&&e.remove(h.instanceColor)}return{update:a,dispose:o}}var B1={[Ih]:"LINEAR_TONE_MAPPING",[Lh]:"REINHARD_TONE_MAPPING",[Dh]:"CINEON_TONE_MAPPING",[kh]:"ACES_FILMIC_TONE_MAPPING",[Fh]:"AGX_TONE_MAPPING",[Uh]:"NEUTRAL_TONE_MAPPING",[Nh]:"CUSTOM_TONE_MAPPING"};function G1(n,t,e,i,s,r){let a=new Di(t,e,{type:n,depthBuffer:s,stencilBuffer:r,samples:i?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),o=null,l=null,c=null,h=new zi;h.setAttribute("position",new Ii([-1,3,0,-1,-1,0,3,-1,0],3)),h.setAttribute("uv",new Ii([0,2,0,0,2,0],2));let f=new ol({uniforms:{tDiffuse:{value:null}},vertexShader:`
			precision highp float;

			uniform mat4 modelViewMatrix;
			uniform mat4 projectionMatrix;

			attribute vec3 position;
			attribute vec2 uv;

			varying vec2 vUv;

			void main() {
				vUv = uv;
				gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
			}`,fragmentShader:`
			precision highp float;

			uniform sampler2D tDiffuse;

			varying vec2 vUv;

			#include <tonemapping_pars_fragment>
			#include <colorspace_pars_fragment>

			void main() {
				gl_FragColor = texture2D( tDiffuse, vUv );

				#ifdef LINEAR_TONE_MAPPING
					gl_FragColor.rgb = LinearToneMapping( gl_FragColor.rgb );
				#elif defined( REINHARD_TONE_MAPPING )
					gl_FragColor.rgb = ReinhardToneMapping( gl_FragColor.rgb );
				#elif defined( CINEON_TONE_MAPPING )
					gl_FragColor.rgb = CineonToneMapping( gl_FragColor.rgb );
				#elif defined( ACES_FILMIC_TONE_MAPPING )
					gl_FragColor.rgb = ACESFilmicToneMapping( gl_FragColor.rgb );
				#elif defined( AGX_TONE_MAPPING )
					gl_FragColor.rgb = AgXToneMapping( gl_FragColor.rgb );
				#elif defined( NEUTRAL_TONE_MAPPING )
					gl_FragColor.rgb = NeutralToneMapping( gl_FragColor.rgb );
				#elif defined( CUSTOM_TONE_MAPPING )
					gl_FragColor.rgb = CustomToneMapping( gl_FragColor.rgb );
				#endif

				#ifdef SRGB_TRANSFER
					gl_FragColor = sRGBTransferOETF( gl_FragColor );
				#endif
			}`,depthTest:!1,depthWrite:!1}),d=new qe(h,f),u=new Nr(-1,1,1,-1,0,1),p=null,v=null,g=!1,m,x=null,A=[],M=!1,E=performance.now();this.setSize=function(T,b){a.setSize(T,b),o!==null&&o.setSize(T,b),l!==null&&l.setSize(T,b);for(let w=0;w<A.length;w++){let D=A[w];D.setSize&&D.setSize(T,b)}},this.setEffects=function(T){A=T,M=A.length>0&&A[0].isRenderPass===!0;let b=a.width,w=a.height;A.length>0&&o===null&&(o=new Di(b,w,{type:Dn,depthBuffer:!1,stencilBuffer:!1}),l=new Di(b,w,{type:Dn,depthBuffer:!1,stencilBuffer:!1}));let D=s===!0&&A.some(C=>C.needsDepthTexture===!0);D!==(a.depthTexture!==null)&&(D===!0&&c===null&&(c=new Ln(b,w),r===!0&&(c.format=Qn,c.type=rr)),a.dispose(),a.depthTexture=D?c:null,a.resolveDepthBuffer=D,a.storeMultisampledDepthBuffer=D);for(let C=0;C<A.length;C++){let F=A[C];F.setSize&&F.setSize(b,w),D&&F.needsDepthTexture===!0&&F.setDepthTexture&&F.setDepthTexture(c)}},this.begin=function(T,b){if(g||T.toneMapping===$n&&A.length===0)return!1;if(x=b,b!==null){let w=b.width,D=b.height;(a.width!==w||a.height!==D)&&this.setSize(w,D)}return M===!1&&T.setRenderTarget(a),m=T.toneMapping,T.toneMapping=$n,!0},this.hasRenderPass=function(){return M},this.end=function(T){T.toneMapping=m,g=!0;let b=performance.now(),w=(b-E)/1e3;E=b;let D=a,C=o;for(let F=0;F<A.length;F++){let O=A[F];O.enabled!==!1&&(O.render(T,C,D,w),O.needsSwap!==!1&&(D=C,C=C===o?l:o))}if(p!==T.outputColorSpace||v!==T.toneMapping){p=T.outputColorSpace,v=T.toneMapping,f.defines={},he.getTransfer(p)===xe&&(f.defines.SRGB_TRANSFER="");let F=B1[v];F&&(f.defines[F]=""),f.needsUpdate=!0}f.uniforms.tDiffuse.value=D.texture,T.setRenderTarget(x),T.render(d,u),x=null,g=!1},this.isCompositing=function(){return g},this.dispose=function(){a.dispose(),o!==null&&o.dispose(),l!==null&&l.dispose(),c!==null&&c.dispose(),h.dispose(),f.dispose()}}var Gu=new Li,Hu=new Ln(1,1),Vu=new Pa(1),Wu=new Sa,qu=new nl,Xu=new Ca,_u=[],yu=[],Mu=new Float32Array(16),Su=new Float32Array(9),wu=new Float32Array(4);function Vr(n,t,e){let i=n[0];if(i<=0||i>0)return n;let s=t*e,r=_u[s];if(r===void 0&&(r=new Float32Array(s),_u[s]=r),t!==0){i.toArray(r,0);for(let a=1,o=0;a!==t;++a)o+=e,n[a].toArray(r,o)}return r}function ei(n,t){if(n.length!==t.length)return!1;for(let e=0,i=n.length;e<i;e++)if(n[e]!==t[e])return!1;return!0}function ii(n,t){for(let e=0,i=t.length;e<i;e++)n[e]=t[e]}function mc(n,t){let e=yu[t];e===void 0&&(e=new Int32Array(t),yu[t]=e);for(let i=0;i!==t;++i)e[i]=n.allocateTextureUnit();return e}function H1(n,t){let e=this.cache;e[0]!==t&&(n.uniform1f(this.addr,t),e[0]=t)}function V1(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(ei(e,t))return;n.uniform2fv(this.addr,t),ii(e,t)}}function W1(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(n.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(ei(e,t))return;n.uniform3fv(this.addr,t),ii(e,t)}}function q1(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(ei(e,t))return;n.uniform4fv(this.addr,t),ii(e,t)}}function X1(n,t){let e=this.cache,i=t.elements;if(i===void 0){if(ei(e,t))return;n.uniformMatrix2fv(this.addr,!1,t),ii(e,t)}else{if(ei(e,i))return;wu.set(i),n.uniformMatrix2fv(this.addr,!1,wu),ii(e,i)}}function j1(n,t){let e=this.cache,i=t.elements;if(i===void 0){if(ei(e,t))return;n.uniformMatrix3fv(this.addr,!1,t),ii(e,t)}else{if(ei(e,i))return;Su.set(i),n.uniformMatrix3fv(this.addr,!1,Su),ii(e,i)}}function K1(n,t){let e=this.cache,i=t.elements;if(i===void 0){if(ei(e,t))return;n.uniformMatrix4fv(this.addr,!1,t),ii(e,t)}else{if(ei(e,i))return;Mu.set(i),n.uniformMatrix4fv(this.addr,!1,Mu),ii(e,i)}}function Y1(n,t){let e=this.cache;t=Number(t),e[0]!==t&&(n.uniform1i(this.addr,t),e[0]=t)}function J1(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(ei(e,t))return;n.uniform2iv(this.addr,t),ii(e,t)}}function Z1(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(ei(e,t))return;n.uniform3iv(this.addr,t),ii(e,t)}}function $1(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(ei(e,t))return;n.uniform4iv(this.addr,t),ii(e,t)}}function Q1(n,t){let e=this.cache;e[0]!==t&&(n.uniform1ui(this.addr,t),e[0]=t)}function tb(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(ei(e,t))return;n.uniform2uiv(this.addr,t),ii(e,t)}}function eb(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(ei(e,t))return;n.uniform3uiv(this.addr,t),ii(e,t)}}function ib(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(ei(e,t))return;n.uniform4uiv(this.addr,t),ii(e,t)}}function gc(n){return n.version===0&&(n.compareFunction=Kh,n.needsUpdate=!0),n}function nb(n,t,e){let i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s);let r;this.type===n.SAMPLER_2D_SHADOW?r=gc(Hu):r=Gu,e.setTexture2D(t||r,s)}function sb(n,t,e){let i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),e.setTexture3D(t||qu,s)}function rb(n,t,e){let i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s);let r;this.type===n.SAMPLER_CUBE_SHADOW?r=gc(Vu):r=Xu,e.setTextureCube(t||r,s)}function ab(n,t,e){let i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),e.setTexture2DArray(t||Wu,s)}function ob(n){switch(n){case 5126:return H1;case 35664:return V1;case 35665:return W1;case 35666:return q1;case 35674:return X1;case 35675:return j1;case 35676:return K1;case 5124:case 35670:return Y1;case 35667:case 35671:return J1;case 35668:case 35672:return Z1;case 35669:case 35673:return $1;case 5125:return Q1;case 36294:return tb;case 36295:return eb;case 36296:return ib;case 35678:case 36198:case 36298:case 36306:case 35682:return nb;case 35679:case 36299:case 36307:return sb;case 35680:case 36300:case 36308:case 36293:return rb;case 36289:case 36303:case 36311:case 36292:return ab}}function lb(n,t){n.uniform1fv(this.addr,t)}function cb(n,t){let e=Vr(t,this.size,2);n.uniform2fv(this.addr,e)}function hb(n,t){let e=Vr(t,this.size,3);n.uniform3fv(this.addr,e)}function fb(n,t){let e=Vr(t,this.size,4);n.uniform4fv(this.addr,e)}function db(n,t){let e=Vr(t,this.size,4);n.uniformMatrix2fv(this.addr,!1,e)}function ub(n,t){let e=Vr(t,this.size,9);n.uniformMatrix3fv(this.addr,!1,e)}function pb(n,t){let e=Vr(t,this.size,16);n.uniformMatrix4fv(this.addr,!1,e)}function mb(n,t){n.uniform1iv(this.addr,t)}function gb(n,t){n.uniform2iv(this.addr,t)}function bb(n,t){n.uniform3iv(this.addr,t)}function vb(n,t){n.uniform4iv(this.addr,t)}function xb(n,t){n.uniform1uiv(this.addr,t)}function _b(n,t){n.uniform2uiv(this.addr,t)}function yb(n,t){n.uniform3uiv(this.addr,t)}function Mb(n,t){n.uniform4uiv(this.addr,t)}function Sb(n,t,e){let i=this.cache,s=t.length,r=mc(e,s);ei(i,r)||(n.uniform1iv(this.addr,r),ii(i,r));let a;this.type===n.SAMPLER_2D_SHADOW?a=gc(Hu):a=Gu;for(let o=0;o!==s;++o)e.setTexture2D(t[o]||a,r[o])}function wb(n,t,e){let i=this.cache,s=t.length,r=mc(e,s);ei(i,r)||(n.uniform1iv(this.addr,r),ii(i,r));for(let a=0;a!==s;++a)e.setTexture3D(t[a]||qu,r[a])}function Tb(n,t,e){let i=this.cache,s=t.length,r=mc(e,s);ei(i,r)||(n.uniform1iv(this.addr,r),ii(i,r));let a;this.type===n.SAMPLER_CUBE_SHADOW?a=gc(Vu):a=Xu;for(let o=0;o!==s;++o)e.setTextureCube(t[o]||a,r[o])}function Eb(n,t,e){let i=this.cache,s=t.length,r=mc(e,s);ei(i,r)||(n.uniform1iv(this.addr,r),ii(i,r));for(let a=0;a!==s;++a)e.setTexture2DArray(t[a]||Wu,r[a])}function Ab(n){switch(n){case 5126:return lb;case 35664:return cb;case 35665:return hb;case 35666:return fb;case 35674:return db;case 35675:return ub;case 35676:return pb;case 5124:case 35670:return mb;case 35667:case 35671:return gb;case 35668:case 35672:return bb;case 35669:case 35673:return vb;case 5125:return xb;case 36294:return _b;case 36295:return yb;case 36296:return Mb;case 35678:case 36198:case 36298:case 36306:case 35682:return Sb;case 35679:case 36299:case 36307:return wb;case 35680:case 36300:case 36308:case 36293:return Tb;case 36289:case 36303:case 36311:case 36292:return Eb}}var hf=class{constructor(t,e,i){this.id=t,this.addr=i,this.cache=[],this.type=e.type,this.setValue=ob(e.type)}},ff=class{constructor(t,e,i){this.id=t,this.addr=i,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=Ab(e.type)}},df=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,i){let s=this.seq;for(let r=0,a=s.length;r!==a;++r){let o=s[r];o.setValue(t,e[o.id],i)}}},of=/(\w+)(\])?(\[|\.)?/g;function Tu(n,t){n.seq.push(t),n.map[t.id]=t}function Rb(n,t,e){let i=n.name,s=i.length;for(of.lastIndex=0;;){let r=of.exec(i),a=of.lastIndex,o=r[1],l=r[2]==="]",c=r[3];if(l&&(o=o|0),c===void 0||c==="["&&a+2===s){Tu(e,c===void 0?new hf(o,n,t):new ff(o,n,t));break}else{let f=e.map[o];f===void 0&&(f=new df(o),Tu(e,f)),e=f}}}var Gr=class{constructor(t,e){this.seq=[],this.map={};let i=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let a=0;a<i;++a){let o=t.getActiveUniform(e,a),l=t.getUniformLocation(e,o.name);Rb(o,l,this)}let s=[],r=[];for(let a of this.seq)a.type===t.SAMPLER_2D_SHADOW||a.type===t.SAMPLER_CUBE_SHADOW||a.type===t.SAMPLER_2D_ARRAY_SHADOW?s.push(a):r.push(a);s.length>0&&(this.seq=s.concat(r))}setValue(t,e,i,s){let r=this.map[e];r!==void 0&&r.setValue(t,i,s)}setOptional(t,e,i){let s=e[i];s!==void 0&&this.setValue(t,i,s)}static upload(t,e,i,s){for(let r=0,a=e.length;r!==a;++r){let o=e[r],l=i[o.id];l.needsUpdate!==!1&&o.setValue(t,l.value,s)}}static seqWithValue(t,e){let i=[];for(let s=0,r=t.length;s!==r;++s){let a=t[s];a.id in e&&i.push(a)}return i}};function Eu(n,t,e){let i=n.createShader(t);return n.shaderSource(i,e),n.compileShader(i),i}var Cb=37297,Pb=0;function Ib(n,t){let e=n.split(`
`),i=[],s=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let a=s;a<r;a++){let o=a+1;i.push(`${o===t?">":" "} ${o}: ${e[a]}`)}return i.join(`
`)}var Au=new Wt;function Lb(n){he._getMatrix(Au,he.workingColorSpace,n);let t=`mat3( ${Au.elements.map(e=>e.toFixed(4))} )`;switch(he.getTransfer(n)){case _a:return[t,"LinearTransferOETF"];case xe:return[t,"sRGBTransferOETF"];default:return Vt("WebGLProgram: Unsupported color space: ",n),[t,"LinearTransferOETF"]}}function Ru(n,t,e){let i=n.getShaderParameter(t,n.COMPILE_STATUS),r=(n.getShaderInfoLog(t)||"").trim();if(i&&r==="")return"";let a=/ERROR: 0:(\d+)/.exec(r);if(a){let o=parseInt(a[1]);return e.toUpperCase()+`

`+r+`

`+Ib(n.getShaderSource(t),o)}else return r}function Db(n,t){let e=Lb(t);return[`vec4 ${n}( vec4 value ) {`,`	return ${e[1]}( vec4( ${e[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var kb={[Ih]:"Linear",[Lh]:"Reinhard",[Dh]:"Cineon",[kh]:"ACESFilmic",[Fh]:"AgX",[Uh]:"Neutral",[Nh]:"Custom"};function Nb(n,t){let e=kb[t];return e===void 0?(Vt("WebGLProgram: Unsupported toneMapping:",t),"vec3 "+n+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+n+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}var hc=new U;function Fb(){he.getLuminanceCoefficients(hc);let n=hc.x.toFixed(4),t=hc.y.toFixed(4),e=hc.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${n}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function Ub(n){return[n.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",n.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Ya).join(`
`)}function Ob(n){let t=[];for(let e in n){let i=n[e];i!==!1&&t.push("#define "+e+" "+i)}return t.join(`
`)}function zb(n,t){let e={},i=n.getProgramParameter(t,n.ACTIVE_ATTRIBUTES);for(let s=0;s<i;s++){let r=n.getActiveAttrib(t,s),a=r.name,o=1;r.type===n.FLOAT_MAT2&&(o=2),r.type===n.FLOAT_MAT3&&(o=3),r.type===n.FLOAT_MAT4&&(o=4),e[a]={type:r.type,location:n.getAttribLocation(t,a),locationSize:o}}return e}function Ya(n){return n!==""}function Cu(n,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return n.replace(/NUM_SUN_LIGHTS/g,t.numSunLights).replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,t.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,t.numLightProbeGrids)}function Pu(n,t){return n.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var Bb=/^[ \t]*#include +<([\w\d./]+)>/gm;function uf(n){return n.replace(Bb,Gb)}function Gb(n,t){let e=se[t];if(e===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+t+">");return uf(e)}var Hb=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Iu(n){return n.replace(Hb,Vb)}function Vb(n,t,e,i){let s="";for(let r=parseInt(t);r<parseInt(e);r++)s+=i.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function Lu(n){let t=`precision ${n.precision} float;
	precision ${n.precision} int;
	precision ${n.precision} sampler2D;
	precision ${n.precision} samplerCube;
	precision ${n.precision} sampler3D;
	precision ${n.precision} sampler2DArray;
	precision ${n.precision} sampler2DShadow;
	precision ${n.precision} samplerCubeShadow;
	precision ${n.precision} sampler2DArrayShadow;
	precision ${n.precision} isampler2D;
	precision ${n.precision} isampler3D;
	precision ${n.precision} isamplerCube;
	precision ${n.precision} isampler2DArray;
	precision ${n.precision} usampler2D;
	precision ${n.precision} usampler3D;
	precision ${n.precision} usamplerCube;
	precision ${n.precision} usampler2DArray;
	`;return n.precision==="highp"?t+=`
#define HIGH_PRECISION`:n.precision==="mediump"?t+=`
#define MEDIUM_PRECISION`:n.precision==="lowp"&&(t+=`
#define LOW_PRECISION`),t}var Wb={[Fa]:"SHADOWMAP_TYPE_PCF",[Ur]:"SHADOWMAP_TYPE_VSM"};function qb(n){return Wb[n.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var Xb={[Ps]:"ENVMAP_MODE_REFRACTION"};function jb(n){return n.envMap===!1?"ENVMAP_MODE_REFLECTION":Xb[n.envMapMode]||"ENVMAP_MODE_REFLECTION"}var Kb={[Ph]:"ENVMAP_BLENDING_MULTIPLY",[Jd]:"ENVMAP_BLENDING_MIX",[Zd]:"ENVMAP_BLENDING_ADD"};function Yb(n){return n.envMap===!1?"ENVMAP_BLENDING_NONE":Kb[n.combine]||"ENVMAP_BLENDING_NONE"}function Jb(n,t,e,i){let s=n.getContext(),r=e.defines,a=e.vertexShader,o=e.fragmentShader,l=qb(e),c=e.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",h=jb(e),f=Yb(e),d=Ub(e),u=Ob(r),p=s.createProgram(),v,g,m=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(v=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,u].filter(Ya).join(`
`),v.length>0&&(v+=`
`),g=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,u].filter(Ya).join(`
`),g.length>0&&(g+=`
`)):(v=[Lu(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,u,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+e.diffuseRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexNormals?"#define HAS_NORMAL":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Ya).join(`
`),g=[Lu(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,u,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+c:"",e.envMap?"#define "+h:"",e.envMap?"#define "+f:"",e.envMapPMREM?"#define ENVMAP_MAX_LOD "+e.envMapMaxLod+".0":"",e.envMapPMREM?"#define ENVMAP_SIZE "+e.envMapSize+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.retroreflection?"#define USE_RETROREFLECTION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor?"#define USE_COLOR":"",e.vertexAlphas||e.batchingColor?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==$n?"#define TONE_MAPPING":"",e.toneMapping!==$n?se.tonemapping_pars_fragment:"",e.toneMapping!==$n?Nb("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",se.colorspace_pars_fragment,Db("linearToOutputTexel",e.outputColorSpace),Fb(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(Ya).join(`
`)),a=uf(a),a=Cu(a,e),a=Pu(a,e),o=uf(o),o=Cu(o,e),o=Pu(o,e),a=Iu(a),o=Iu(o),e.isRawShaderMaterial!==!0&&(m=`#version 300 es
`,v=[d,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+v,g=["#define varying in",e.glslVersion===gn?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===gn?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+g);let x=m+v+a,A=m+g+o,M=Eu(s,s.VERTEX_SHADER,x),E=Eu(s,s.FRAGMENT_SHADER,A);s.attachShader(p,M),s.attachShader(p,E),e.index0AttributeName!==void 0?s.bindAttribLocation(p,0,e.index0AttributeName):e.hasPositionAttribute===!0&&s.bindAttribLocation(p,0,"position"),s.linkProgram(p);function T(C){if(n.debug.checkShaderErrors){let F=s.getProgramInfoLog(p)||"",O=s.getShaderInfoLog(M)||"",k=s.getShaderInfoLog(E)||"",G=F.trim(),V=O.trim(),Q=k.trim(),q=!0,et=!0;if(s.getProgramParameter(p,s.LINK_STATUS)===!1)if(q=!1,typeof n.debug.onShaderError=="function")n.debug.onShaderError(s,p,M,E);else{let j=Ru(s,M,"vertex"),it=Ru(s,E,"fragment");Gt("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(p,s.VALIDATE_STATUS)+`

Material Name: `+C.name+`
Material Type: `+C.type+`

Program Info Log: `+G+`
`+j+`
`+it)}else G!==""?Vt("WebGLProgram: Program Info Log:",G):(V===""||Q==="")&&(et=!1);et&&(C.diagnostics={runnable:q,programLog:G,vertexShader:{log:V,prefix:v},fragmentShader:{log:Q,prefix:g}})}s.deleteShader(M),s.deleteShader(E),b=new Gr(s,p),w=zb(s,p)}let b;this.getUniforms=function(){return b===void 0&&T(this),b};let w;this.getAttributes=function(){return w===void 0&&T(this),w};let D=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return D===!1&&(D=s.getProgramParameter(p,Cb)),D},this.destroy=function(){i.releaseStatesOfProgram(this),s.deleteProgram(p),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=Pb++,this.cacheKey=t,this.usedTimes=1,this.program=p,this.vertexShader=M,this.fragmentShader=E,this}var Zb=0,pf=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t,e,i){let s=this._getShaderCacheForMaterial(t);return s.has(e)===!1&&(s.add(e),e.usedTimes++),s.has(i)===!1&&(s.add(i),i.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let i of e)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(t),this}getVertexShaderStage(t){return this._getShaderStage(t.vertexShader)}getFragmentShaderStage(t){return this._getShaderStage(t.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,i=e.get(t);return i===void 0&&(i=new Set,e.set(t,i)),i}_getShaderStage(t){let e=this.shaderCache,i=e.get(t);return i===void 0&&(i=new mf(t),e.set(t,i)),i}},mf=class{constructor(t){this.id=Zb++,this.code=t,this.usedTimes=0}};function $b(n){return n===Is||n===Wa||n===qa}function Qb(n,t,e,i,s,r){let a=new wa,o=new pf,l=new Set,c=[],h=new Map,f=i.logarithmicDepthBuffer,d={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function u(b){return l.add(b),b===0?"uv":`uv${b}`}function p(b,w,D,C,F,O){let k=C.fog,G=F.geometry,V=b.isMeshStandardMaterial||b.isMeshLambertMaterial||b.isMeshPhongMaterial?C.environment:null,Q=b.isMeshStandardMaterial||b.isMeshLambertMaterial&&!b.envMap||b.isMeshPhongMaterial&&!b.envMap,q=t.get(b.envMap||V,Q),et=d[b.type],j=i.precision;b.precision!==null&&(j=i.getMaxPrecision(b.precision),j!==b.precision&&Vt("WebGLProgram.getParameters:",b.precision,"not supported, using",j,"instead."));let it=G.morphAttributes.position||G.morphAttributes.normal||G.morphAttributes.color,yt=it!==void 0?it.length:0,St=0;G.morphAttributes.position!==void 0&&(St=1),G.morphAttributes.normal!==void 0&&(St=2),G.morphAttributes.color!==void 0&&(St=3);let oe,$,vt,Tt;if(et){let gt=es[et];oe=gt.vertexShader,$=gt.fragmentShader}else{oe=b.vertexShader,$=b.fragmentShader;let gt=o.getVertexShaderStage(b),ie=o.getFragmentShaderStage(b);o.update(b,gt,ie),vt=gt.id,Tt=ie.id}let Ut=n.getRenderTarget(),xt=n.state.buffers.depth.getReversed(),Kt=F.isInstancedMesh===!0,Ye=F.isBatchedMesh===!0,Ot=!!b.map,Me=!!b.matcap,De=!!q,le=De&&q.isPMREMTexture===!0,fi=!!b.aoMap,Ve=!!b.lightMap,ln=!!b.bumpMap&&b.wireframe===!1,ke=!!b.normalMap,wn=!!b.displacementMap,di=!!b.emissiveMap,Xi=!!b.metalnessMap,cn=!!b.roughnessMap,hn=b.anisotropy>0,N=b.clearcoat>0,fn=b.diffuseRoughness>0,Ne=b.dispersion>0,Fe=b.retroreflectivity>0,ct=b.iridescence>0,$e=b.sheen>0,zt=b.transmission>0,Xt=hn&&!!b.anisotropyMap,R=N&&!!b.clearcoatMap,_=N&&!!b.clearcoatNormalMap,z=N&&!!b.clearcoatRoughnessMap,nt=fn&&!!b.diffuseRoughnessMap,tt=ct&&!!b.iridescenceMap,ot=ct&&!!b.iridescenceThicknessMap,ht=$e&&!!b.sheenColorMap,J=$e&&!!b.sheenRoughnessMap,Z=!!b.specularMap,lt=!!b.specularColorMap,wt=!!b.specularIntensityMap,P=zt&&!!b.transmissionMap,K=zt&&!!b.thicknessMap,st=!!b.gradientMap,at=!!b.alphaMap,ut=b.alphaTest>0,mt=!!b.alphaHash,Bt=!!b.extensions,rt=$n;b.toneMapped&&(Ut===null||Ut.isXRRenderTarget===!0)&&(rt=n.toneMapping);let te=le?q.isCompressedCubeTexture?q.image[0].mipmaps:q.mipmaps:null,It={shaderID:et,shaderType:b.type,shaderName:b.name,vertexShader:oe,fragmentShader:$,defines:b.defines,customVertexShaderID:vt,customFragmentShaderID:Tt,isRawShaderMaterial:b.isRawShaderMaterial===!0,glslVersion:b.glslVersion,precision:j,batching:Ye,batchingColor:Ye&&F._colorsTexture!==null,instancing:Kt,instancingColor:Kt&&F.instanceColor!==null,instancingMorph:Kt&&F.morphTexture!==null,outputColorSpace:Ut===null?n.outputColorSpace:Ut.isXRRenderTarget===!0?Ut.texture.colorSpace:he.workingColorSpace,alphaToCoverage:!!b.alphaToCoverage,map:Ot,matcap:Me,envMap:De,envMapMode:De&&q.mapping,envMapPMREM:le,envMapMaxLod:le?te.length-1:null,envMapSize:le?te[0].width:null,aoMap:fi,lightMap:Ve,bumpMap:ln,normalMap:ke,displacementMap:wn,emissiveMap:di,normalMapObjectSpace:ke&&b.normalMapType===tu,normalMapTangentSpace:ke&&b.normalMapType===Xh,packedNormalMap:ke&&b.normalMapType===Xh&&$b(b.normalMap.format),metalnessMap:Xi,roughnessMap:cn,anisotropy:hn,anisotropyMap:Xt,clearcoat:N,clearcoatMap:R,clearcoatNormalMap:_,clearcoatRoughnessMap:z,diffuseRoughness:fn,diffuseRoughnessMap:nt,dispersion:Ne,retroreflection:Fe,iridescence:ct,iridescenceMap:tt,iridescenceThicknessMap:ot,sheen:$e,sheenColorMap:ht,sheenRoughnessMap:J,specularMap:Z,specularColorMap:lt,specularIntensityMap:wt,transmission:zt,transmissionMap:P,thicknessMap:K,gradientMap:st,opaque:b.transparent===!1&&b.blending===Or&&b.alphaToCoverage===!1,alphaMap:at,alphaTest:ut,alphaHash:mt,combine:b.combine,mapUv:Ot&&u(b.map.channel),aoMapUv:fi&&u(b.aoMap.channel),lightMapUv:Ve&&u(b.lightMap.channel),bumpMapUv:ln&&u(b.bumpMap.channel),normalMapUv:ke&&u(b.normalMap.channel),displacementMapUv:wn&&u(b.displacementMap.channel),emissiveMapUv:di&&u(b.emissiveMap.channel),metalnessMapUv:Xi&&u(b.metalnessMap.channel),roughnessMapUv:cn&&u(b.roughnessMap.channel),anisotropyMapUv:Xt&&u(b.anisotropyMap.channel),clearcoatMapUv:R&&u(b.clearcoatMap.channel),clearcoatNormalMapUv:_&&u(b.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:z&&u(b.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:nt&&u(b.diffuseRoughnessMap.channel),iridescenceMapUv:tt&&u(b.iridescenceMap.channel),iridescenceThicknessMapUv:ot&&u(b.iridescenceThicknessMap.channel),sheenColorMapUv:ht&&u(b.sheenColorMap.channel),sheenRoughnessMapUv:J&&u(b.sheenRoughnessMap.channel),specularMapUv:Z&&u(b.specularMap.channel),specularColorMapUv:lt&&u(b.specularColorMap.channel),specularIntensityMapUv:wt&&u(b.specularIntensityMap.channel),transmissionMapUv:P&&u(b.transmissionMap.channel),thicknessMapUv:K&&u(b.thicknessMap.channel),alphaMapUv:at&&u(b.alphaMap.channel),vertexTangents:!!G.attributes.tangent&&(ke||hn),vertexNormals:!!G.attributes.normal,vertexColors:b.vertexColors,vertexAlphas:b.vertexColors===!0&&!!G.attributes.color&&G.attributes.color.itemSize===4,pointsUvs:F.isPoints===!0&&!!G.attributes.uv&&(Ot||at),fog:!!k,useFog:b.fog===!0,fogExp2:!!k&&k.isFogExp2,flatShading:b.wireframe===!1&&(b.flatShading===!0||G.attributes.normal===void 0&&ke===!1&&(b.isMeshLambertMaterial||b.isMeshPhongMaterial||b.isMeshStandardMaterial||b.isMeshPhysicalMaterial)),sizeAttenuation:b.sizeAttenuation===!0,logarithmicDepthBuffer:f,reversedDepthBuffer:xt,skinning:F.isSkinnedMesh===!0,hasPositionAttribute:G.attributes.position!==void 0,morphTargets:G.morphAttributes.position!==void 0,morphNormals:G.morphAttributes.normal!==void 0,morphColors:G.morphAttributes.color!==void 0,morphTargetsCount:yt,morphTextureStride:St,numSunLights:w.sun.length,numDirLights:w.directional.length,numPointLights:w.point.length,numSpotLights:w.spot.length,numSpotLightMaps:w.spotLightMap.length,numRectAreaLights:w.rectArea.length,numHemiLights:w.hemi.length,numSunLightShadows:w.sunShadowMap.length,numDirLightShadows:w.directionalShadowMap.length,numPointLightShadows:w.pointShadowMap.length,numSpotLightShadows:w.spotShadowMap.length,numSpotLightShadowsWithMaps:w.numSpotLightShadowsWithMaps,numLightProbeGrids:O.filter(gt=>gt.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:b.dithering,shadowMapEnabled:n.shadowMap.enabled&&D.length>0,shadowMapType:n.shadowMap.type,toneMapping:rt,decodeVideoTexture:Ot&&b.map.isVideoTexture===!0&&he.getTransfer(b.map.colorSpace)===xe,decodeVideoTextureEmissive:di&&b.emissiveMap.isVideoTexture===!0&&he.getTransfer(b.emissiveMap.colorSpace)===xe,premultipliedAlpha:b.premultipliedAlpha,doubleSided:b.side===mn,flipSided:b.side===li,useDepthPacking:b.depthPacking>=0,depthPacking:b.depthPacking||0,index0AttributeName:b.index0AttributeName,extensionClipCullDistance:Bt&&b.extensions.clipCullDistance===!0&&e.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Bt&&b.extensions.multiDraw===!0||Ye)&&e.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:e.has("KHR_parallel_shader_compile"),customProgramCacheKey:b.customProgramCacheKey()};return It.vertexUv1s=l.has(1),It.vertexUv2s=l.has(2),It.vertexUv3s=l.has(3),l.clear(),It}function v(b){let w=[];if(b.shaderID?w.push(b.shaderID):(w.push(b.customVertexShaderID),w.push(b.customFragmentShaderID)),b.defines!==void 0)for(let D in b.defines)w.push(D),w.push(b.defines[D]);return b.isRawShaderMaterial===!1&&(g(w,b),m(w,b)),w.push(b.customProgramCacheKey),w.join()}function g(b,w){b.push(w.precision),b.push(w.outputColorSpace),b.push(w.envMapMode),b.push(w.envMapPMREM),b.push(w.envMapMaxLod),b.push(w.envMapSize),b.push(w.mapUv),b.push(w.alphaMapUv),b.push(w.lightMapUv),b.push(w.aoMapUv),b.push(w.bumpMapUv),b.push(w.normalMapUv),b.push(w.displacementMapUv),b.push(w.emissiveMapUv),b.push(w.metalnessMapUv),b.push(w.roughnessMapUv),b.push(w.anisotropyMapUv),b.push(w.clearcoatMapUv),b.push(w.clearcoatNormalMapUv),b.push(w.clearcoatRoughnessMapUv),b.push(w.diffuseRoughnessMapUv),b.push(w.iridescenceMapUv),b.push(w.iridescenceThicknessMapUv),b.push(w.sheenColorMapUv),b.push(w.sheenRoughnessMapUv),b.push(w.specularMapUv),b.push(w.specularColorMapUv),b.push(w.specularIntensityMapUv),b.push(w.transmissionMapUv),b.push(w.thicknessMapUv),b.push(w.combine),b.push(w.fogExp2),b.push(w.sizeAttenuation),b.push(w.morphTargetsCount),b.push(w.numSunLights),b.push(w.numDirLights),b.push(w.numPointLights),b.push(w.numSpotLights),b.push(w.numSpotLightMaps),b.push(w.numHemiLights),b.push(w.numRectAreaLights),b.push(w.numSunLightShadows),b.push(w.numDirLightShadows),b.push(w.numPointLightShadows),b.push(w.numSpotLightShadows),b.push(w.numSpotLightShadowsWithMaps),b.push(w.numLightProbeGrids),b.push(w.shadowMapType),b.push(w.toneMapping),b.push(w.numClippingPlanes),b.push(w.numClipIntersection),b.push(w.depthPacking)}function m(b,w){a.disableAll(),w.instancing&&a.enable(0),w.instancingColor&&a.enable(1),w.instancingMorph&&a.enable(2),w.matcap&&a.enable(3),w.envMap&&a.enable(4),w.normalMapObjectSpace&&a.enable(5),w.normalMapTangentSpace&&a.enable(6),w.clearcoat&&a.enable(7),w.iridescence&&a.enable(8),w.alphaTest&&a.enable(9),w.vertexColors&&a.enable(10),w.vertexAlphas&&a.enable(11),w.vertexUv1s&&a.enable(12),w.vertexUv2s&&a.enable(13),w.vertexUv3s&&a.enable(14),w.vertexTangents&&a.enable(15),w.anisotropy&&a.enable(16),w.alphaHash&&a.enable(17),w.batching&&a.enable(18),w.dispersion&&a.enable(19),w.retroreflection&&a.enable(24),w.diffuseRoughness&&a.enable(25),w.batchingColor&&a.enable(20),w.gradientMap&&a.enable(21),w.packedNormalMap&&a.enable(22),w.vertexNormals&&a.enable(23),b.push(a.mask),a.disableAll(),w.fog&&a.enable(0),w.useFog&&a.enable(1),w.flatShading&&a.enable(2),w.logarithmicDepthBuffer&&a.enable(3),w.reversedDepthBuffer&&a.enable(4),w.skinning&&a.enable(5),w.morphTargets&&a.enable(6),w.morphNormals&&a.enable(7),w.morphColors&&a.enable(8),w.premultipliedAlpha&&a.enable(9),w.shadowMapEnabled&&a.enable(10),w.doubleSided&&a.enable(11),w.flipSided&&a.enable(12),w.useDepthPacking&&a.enable(13),w.dithering&&a.enable(14),w.transmission&&a.enable(15),w.sheen&&a.enable(16),w.opaque&&a.enable(17),w.pointsUvs&&a.enable(18),w.decodeVideoTexture&&a.enable(19),w.decodeVideoTextureEmissive&&a.enable(20),w.alphaToCoverage&&a.enable(21),w.numLightProbeGrids>0&&a.enable(22),w.hasPositionAttribute&&a.enable(23),b.push(a.mask)}function x(b){let w=d[b.type],D;if(w){let C=es[w];D=uu.clone(C.uniforms)}else D=b.uniforms;return D}function A(b,w){let D=h.get(w);return D!==void 0?++D.usedTimes:(D=new Jb(n,w,b,s),c.push(D),h.set(w,D)),D}function M(b){if(--b.usedTimes===0){let w=c.indexOf(b);c[w]=c[c.length-1],c.pop(),h.delete(b.cacheKey),b.destroy()}}function E(b){o.remove(b)}function T(){o.dispose()}return{getParameters:p,getProgramCacheKey:v,getUniforms:x,acquireProgram:A,releaseProgram:M,releaseShaderCache:E,programs:c,dispose:T}}function tv(){let n=new WeakMap;function t(a){return n.has(a)}function e(a){let o=n.get(a);return o===void 0&&(o={},n.set(a,o)),o}function i(a){n.delete(a)}function s(a,o,l){n.get(a)[o]=l}function r(){n=new WeakMap}return{has:t,get:e,remove:i,update:s,dispose:r}}function ev(n,t){return n.groupOrder!==t.groupOrder?n.groupOrder-t.groupOrder:n.renderOrder!==t.renderOrder?n.renderOrder-t.renderOrder:n.material.id!==t.material.id?n.material.id-t.material.id:n.materialVariant!==t.materialVariant?n.materialVariant-t.materialVariant:n.z!==t.z?n.z-t.z:n.id-t.id}function Du(n,t){return n.groupOrder!==t.groupOrder?n.groupOrder-t.groupOrder:n.renderOrder!==t.renderOrder?n.renderOrder-t.renderOrder:n.z!==t.z?t.z-n.z:n.id-t.id}function ku(){let n=[],t=0,e=[],i=[],s=[];function r(){t=0,e.length=0,i.length=0,s.length=0}function a(d){let u=0;return d.isInstancedMesh&&(u+=2),d.isSkinnedMesh&&(u+=1),u}function o(d,u,p,v,g,m){let x=n[t];return x===void 0?(x={id:d.id,object:d,geometry:u,material:p,materialVariant:a(d),groupOrder:v,renderOrder:d.renderOrder,z:g,group:m},n[t]=x):(x.id=d.id,x.object=d,x.geometry=u,x.material=p,x.materialVariant=a(d),x.groupOrder=v,x.renderOrder=d.renderOrder,x.z=g,x.group=m),t++,x}function l(d,u,p,v,g,m,x){x.reversedDepth===!0&&(g=-g);let A=o(d,u,p,v,g,m);p.transmission>0?i.push(A):p.transparent===!0?s.push(A):e.push(A)}function c(d,u,p,v,g,m){let x=o(d,u,p,v,g,m);p.transmission>0?i.unshift(x):p.transparent===!0?s.unshift(x):e.unshift(x)}function h(d,u){e.length>1&&e.sort(d||ev),i.length>1&&i.sort(u||Du),s.length>1&&s.sort(u||Du)}function f(){for(let d=t,u=n.length;d<u;d++){let p=n[d];if(p.id===null)break;p.id=null,p.object=null,p.geometry=null,p.material=null,p.group=null}}return{opaque:e,transmissive:i,transparent:s,init:r,push:l,unshift:c,finish:f,sort:h}}function iv(){let n=new WeakMap;function t(i,s){let r=n.get(i),a;return r===void 0?(a=new ku,n.set(i,[a])):s>=r.length?(a=new ku,r.push(a)):a=r[s],a}function e(){n=new WeakMap}return{get:t,dispose:e}}function nv(){let n={};return{get:function(t){if(n[t.id]!==void 0)return n[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={direction:new U,color:new qt};break;case"SpotLight":e={position:new U,direction:new U,color:new qt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new U,color:new qt,distance:0,decay:0};break;case"HemisphereLight":e={direction:new U,skyColor:new qt,groundColor:new qt};break;case"RectAreaLight":e={color:new qt,position:new U,halfWidth:new U,halfHeight:new U};break}return n[t.id]=e,e}}}function sv(){let n={};return{get:function(t){if(n[t.id]!==void 0)return n[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ne};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ne};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ne,shadowCameraNear:1,shadowCameraFar:1e3};break}return n[t.id]=e,e}}}var rv=0;function av(n,t){return(t.castShadow?2:0)-(n.castShadow?2:0)+(t.map?1:0)-(n.map?1:0)}function ov(n){let t=new nv,e=sv(),i={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1},ambient:[0,0,0],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0},s=new U,r=new Yt,a=new Yt;function o(c){let h=0,f=0,d=0,u=0,p=0,v=0,g=0,m=0,x=0,A=0,M=0,E=0,T=0,b=0,w=0,D=0;c.sort(av);for(let F=0,O=c.length;F<O;F++){let k=c[F],G=k.color,V=k.intensity,Q=k.distance,q=null;if(k.shadow&&k.shadow.map&&(k.shadow.map.texture.format===Is?q=k.shadow.map.texture:q=k.shadow.map.depthTexture||k.shadow.map.texture),k.isAmbientLight)h+=G.r*V,f+=G.g*V,d+=G.b*V;else if(k.isSunLight){let et=t.get(k);if(et.color.copy(k.color).multiplyScalar(k.intensity),k.castShadow){let j=k.shadow,it=e.get(k);it.shadowIntensity=j.intensity,it.shadowBias=j.bias,it.shadowNormalBias=j.normalBias,it.shadowRadius=j.radius,it.shadowMapSize.copy(j.mapSize).multiply(j.getFrameExtents()),i.sunShadow[p]=it,i.sunShadowMap[p]=q;let yt=j.getViewportCount();for(let St=0;St<yt;St++)i.sunShadowMatrix[v+St]=j.getMatrix(St),i.sunShadowCascade[v+St]=j._cascadeData[St];v+=yt,p++}i.sun[u]=et,u++}else if(k.isDirectionalLight){let et=t.get(k);if(et.color.copy(k.color).multiplyScalar(k.intensity),k.castShadow){let j=k.shadow,it=e.get(k);it.shadowIntensity=j.intensity,it.shadowBias=j.bias,it.shadowNormalBias=j.normalBias,it.shadowRadius=j.radius,it.shadowMapSize=j.mapSize,i.directionalShadow[g]=it,i.directionalShadowMap[g]=q,i.directionalShadowMatrix[g]=k.shadow.matrix,E++}i.directional[g]=et,g++}else if(k.isSpotLight){let et=t.get(k);et.position.setFromMatrixPosition(k.matrixWorld),et.color.copy(G).multiplyScalar(V),et.distance=Q,et.coneCos=Math.cos(k.angle),et.penumbraCos=Math.cos(k.angle*(1-k.penumbra)),et.decay=k.decay,i.spot[x]=et;let j=k.shadow;if(k.map&&(i.spotLightMap[w]=k.map,w++,j.updateMatrices(k),k.castShadow&&D++),i.spotLightMatrix[x]=j.matrix,k.castShadow){let it=e.get(k);it.shadowIntensity=j.intensity,it.shadowBias=j.bias,it.shadowNormalBias=j.normalBias,it.shadowRadius=j.radius,it.shadowMapSize=j.mapSize,i.spotShadow[x]=it,i.spotShadowMap[x]=q,b++}x++}else if(k.isRectAreaLight){let et=t.get(k);et.color.copy(G).multiplyScalar(V),et.halfWidth.set(k.width*.5,0,0),et.halfHeight.set(0,k.height*.5,0),i.rectArea[A]=et,A++}else if(k.isPointLight){let et=t.get(k);if(et.color.copy(k.color).multiplyScalar(k.intensity),et.distance=k.distance,et.decay=k.decay,k.castShadow){let j=k.shadow,it=e.get(k);it.shadowIntensity=j.intensity,it.shadowBias=j.bias,it.shadowNormalBias=j.normalBias,it.shadowRadius=j.radius,it.shadowMapSize=j.mapSize,it.shadowCameraNear=j.camera.near,it.shadowCameraFar=j.camera.far,i.pointShadow[m]=it,i.pointShadowMap[m]=q,i.pointShadowMatrix[m]=k.shadow.matrix,T++}i.point[m]=et,m++}else if(k.isHemisphereLight){let et=t.get(k);et.skyColor.copy(k.color).multiplyScalar(V),et.groundColor.copy(k.groundColor).multiplyScalar(V),i.hemi[M]=et,M++}}A>0&&(n.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=bt.LTC_FLOAT_1,i.rectAreaLTC2=bt.LTC_FLOAT_2):(i.rectAreaLTC1=bt.LTC_HALF_1,i.rectAreaLTC2=bt.LTC_HALF_2)),i.ambient[0]=h,i.ambient[1]=f,i.ambient[2]=d;let C=i.hash;(C.sunLength!==u||C.directionalLength!==g||C.pointLength!==m||C.spotLength!==x||C.rectAreaLength!==A||C.hemiLength!==M||C.numSunShadows!==p||C.numDirectionalShadows!==E||C.numPointShadows!==T||C.numSpotShadows!==b||C.numSpotMaps!==w)&&(i.sun.length=u,i.directional.length=g,i.spot.length=x,i.rectArea.length=A,i.point.length=m,i.hemi.length=M,i.sunShadow.length=p,i.sunShadowMap.length=p,i.sunShadowMatrix.length=v,i.sunShadowCascade.length=v,i.directionalShadow.length=E,i.directionalShadowMap.length=E,i.directionalShadowMatrix.length=E,i.pointShadow.length=T,i.pointShadowMap.length=T,i.pointShadowMatrix.length=T,i.spotShadow.length=b,i.spotShadowMap.length=b,i.spotLightMatrix.length=b+w-D,i.spotLightMap.length=w,i.numSpotLightShadowsWithMaps=D,C.sunLength=u,C.directionalLength=g,C.pointLength=m,C.spotLength=x,C.rectAreaLength=A,C.hemiLength=M,C.numSunShadows=p,C.numDirectionalShadows=E,C.numPointShadows=T,C.numSpotShadows=b,C.numSpotMaps=w,i.version=rv++)}function l(c,h){let f=0,d=0,u=0,p=0,v=0,g=0,m=h.matrixWorldInverse;for(let x=0,A=c.length;x<A;x++){let M=c[x];if(M.isSunLight){let E=i.sun[f];E.direction.setFromMatrixPosition(M.matrixWorld),E.direction.transformDirection(m),f++}else if(M.isDirectionalLight){let E=i.directional[d];E.direction.setFromMatrixPosition(M.matrixWorld),s.setFromMatrixPosition(M.target.matrixWorld),E.direction.sub(s),E.direction.transformDirection(m),d++}else if(M.isSpotLight){let E=i.spot[p];E.position.setFromMatrixPosition(M.matrixWorld),E.position.applyMatrix4(m),E.direction.setFromMatrixPosition(M.matrixWorld),s.setFromMatrixPosition(M.target.matrixWorld),E.direction.sub(s),E.direction.transformDirection(m),p++}else if(M.isRectAreaLight){let E=i.rectArea[v];E.position.setFromMatrixPosition(M.matrixWorld),E.position.applyMatrix4(m),a.identity(),r.copy(M.matrixWorld),r.premultiply(m),a.extractRotation(r),E.halfWidth.set(M.width*.5,0,0),E.halfHeight.set(0,M.height*.5,0),E.halfWidth.applyMatrix4(a),E.halfHeight.applyMatrix4(a),v++}else if(M.isPointLight){let E=i.point[u];E.position.setFromMatrixPosition(M.matrixWorld),E.position.applyMatrix4(m),u++}else if(M.isHemisphereLight){let E=i.hemi[g];E.direction.setFromMatrixPosition(M.matrixWorld),E.direction.transformDirection(m),g++}}}return{setup:o,setupView:l,state:i}}function Nu(n){let t=new ov(n),e=[],i=[],s=[];function r(f){h.camera=f,e.length=0,i.length=0,s.length=0}function a(f){f.isLightProbeGrid?s.push(f):e.push(f)}function o(f){i.push(f)}function l(){t.setup(e),s.sort((f,d)=>f.priority-d.priority||f.id-d.id)}function c(f){t.setupView(e,f)}let h={lightsArray:e,shadowsArray:i,lightProbeGridArray:s,camera:null,lights:t,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:h,setupLights:l,setupLightsView:c,pushLight:a,pushShadow:o}}function lv(n){let t=new WeakMap;function e(s,r=0){let a=t.get(s),o;return a===void 0?(o=new Nu(n),t.set(s,[o])):r>=a.length?(o=new Nu(n),a.push(o)):o=a[r],o}function i(){t=new WeakMap}return{get:e,dispose:i}}var cv=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,hv=`uniform sampler2D shadow_pass;
uniform vec2 resolution;
uniform float radius;
void main() {
	const float samples = float( VSM_SAMPLES );
	float mean = 0.0;
	float squared_mean = 0.0;
	float uvStride = samples <= 1.0 ? 0.0 : 2.0 / ( samples - 1.0 );
	float uvStart = samples <= 1.0 ? 0.0 : - 1.0;
	for ( float i = 0.0; i < samples; i ++ ) {
		float uvOffset = uvStart + i * uvStride;
		#ifdef HORIZONTAL_PASS
			vec2 distribution = textureLod( shadow_pass, ( gl_FragCoord.xy + vec2( uvOffset, 0.0 ) * radius ) / resolution, 0.0 ).rg;
			mean += distribution.x;
			squared_mean += distribution.y * distribution.y + distribution.x * distribution.x;
		#else
			float depth = textureLod( shadow_pass, ( gl_FragCoord.xy + vec2( 0.0, uvOffset ) * radius ) / resolution, 0.0 ).r;
			mean += depth;
			squared_mean += depth * depth;
		#endif
	}
	mean = mean / samples;
	squared_mean = squared_mean / samples;
	float std_dev = sqrt( max( 0.0, squared_mean - mean * mean ) );
	gl_FragColor = vec4( mean, std_dev, 0.0, 1.0 );
}`,fv=[new U(1,0,0),new U(-1,0,0),new U(0,1,0),new U(0,-1,0),new U(0,0,1),new U(0,0,-1)],dv=[new U(0,-1,0),new U(0,-1,0),new U(0,0,1),new U(0,0,-1),new U(0,-1,0),new U(0,-1,0)],Fu=new Yt,Ka=new U,lf=new U;function uv(n,t,e){let i=new er,s=new ne,r=new ne,a=new de,o=new ll,l=new cl,c={},h=e.maxTextureSize,f={[Zi]:li,[li]:Zi,[mn]:mn},d=new ti({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new ne},radius:{value:4}},vertexShader:cv,fragmentShader:hv}),u=d.clone();u.defines.HORIZONTAL_PASS=1;let p=new zi;p.setAttribute("position",new Re(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let v=new qe(p,d),g=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Fa;let m=this.type;this.render=function(T,b,w){if(g.enabled===!1||g.autoUpdate===!1&&g.needsUpdate===!1||T.length===0)return;this.type===Dd&&(Vt("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=Fa);let D=n.getRenderTarget(),C=n.getActiveCubeFace(),F=n.getActiveMipmapLevel(),O=n.state;O.setBlending(nr),O.buffers.depth.getReversed()===!0?O.buffers.color.setClear(0,0,0,0):O.buffers.color.setClear(1,1,1,1),O.buffers.depth.setTest(!0),O.setScissorTest(!1);let k=m!==this.type;k&&b.traverse(function(G){G.material&&(Array.isArray(G.material)?G.material.forEach(V=>V.needsUpdate=!0):G.material.needsUpdate=!0)});for(let G=0,V=T.length;G<V;G++){let Q=T[G],q=Q.shadow;if(q===void 0){Vt("WebGLShadowMap:",Q,"has no shadow.");continue}if(q.autoUpdate===!1&&q.needsUpdate===!1)continue;s.copy(q.mapSize);let et=q.getFrameExtents();s.multiply(et),r.copy(q.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/et.x),s.x=r.x*et.x,q.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/et.y),s.y=r.y*et.y,q.mapSize.y=r.y));let j=n.state.buffers.depth.getReversed();if(q.camera._reversedDepth=j,q.map===null||k===!0){if(q.map!==null&&(q.map.depthTexture!==null&&(q.map.depthTexture.dispose(),q.map.depthTexture=null),q.map.dispose()),this.type===Ur){if(Q.isPointLight){Vt("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}q.map=new Di(s.x,s.y,{format:Is,type:Dn,minFilter:ui,magFilter:ui,generateMipmaps:!1}),q.map.texture.name=Q.name+".shadowMap",q.map.depthTexture=new Ln(s.x,s.y,tn),q.map.depthTexture.name=Q.name+".shadowMapDepth",q.map.depthTexture.format=Xn,q.map.depthTexture.compareFunction=null,q.map.depthTexture.minFilter=He,q.map.depthTexture.magFilter=He}else Q.isPointLight?(q.map=new Ja(s.x),q.map.depthTexture=new Pa(s.x,Qi)):(q.map=new Di(s.x,s.y),q.map.depthTexture=new Ln(s.x,s.y,Qi)),q.map.depthTexture.name=Q.name+".shadowMap",q.map.depthTexture.format=Xn,this.type===Fa?(q.map.depthTexture.compareFunction=j?jh:Xa,q.map.depthTexture.minFilter=ui,q.map.depthTexture.magFilter=ui):(q.map.depthTexture.compareFunction=null,q.map.depthTexture.minFilter=He,q.map.depthTexture.magFilter=He);q.camera.updateProjectionMatrix()}q.map.isWebGLCubeRenderTarget!==!0&&(q.map.width!==s.x||q.map.height!==s.y)&&q.map.setSize(s.x,s.y);let it=q.map.isWebGLCubeRenderTarget?6:q.getViewportCount();Q.isPointLight!==!0&&q.updateMatrices(Q,w);let yt=(q.camera.layers.mask&4294967294)!==0?q.camera.layers:w.layers;for(let St=0;St<it;St++){let oe=q.getCamera(St);if(Q.isPointLight){let $=q.camera,vt=q.matrix,Tt=Q.distance||$.far;Tt!==$.far&&($.far=Tt,$.updateProjectionMatrix()),Ka.setFromMatrixPosition(Q.matrixWorld),$.position.copy(Ka),lf.copy($.position),lf.add(fv[St]),$.up.copy(dv[St]),$.lookAt(lf),$.updateMatrixWorld(),vt.makeTranslation(-Ka.x,-Ka.y,-Ka.z),Fu.multiplyMatrices($.projectionMatrix,$.matrixWorldInverse),q._frustum.setFromProjectionMatrix(Fu,$.coordinateSystem,$.reversedDepth)}if(q.map.isWebGLCubeRenderTarget)n.setRenderTarget(q.map,St),n.clear();else{St===0&&(n.setRenderTarget(q.map),n.clear());let $=q.getViewport(St);a.set(r.x*$.x,r.y*$.y,r.x*$.z,r.y*$.w),O.viewport(a)}i=q.getFrustum(St),M(b,w,oe,Q,yt,this.type)}q.isPointLightShadow!==!0&&this.type===Ur&&x(q,w),q.needsUpdate=!1}m=this.type,g.needsUpdate=!1,n.setRenderTarget(D,C,F)};function x(T,b){let w=t.update(v);d.defines.VSM_SAMPLES!==T.blurSamples&&(d.defines.VSM_SAMPLES=T.blurSamples,u.defines.VSM_SAMPLES=T.blurSamples,d.needsUpdate=!0,u.needsUpdate=!0),T.mapPass===null?T.mapPass=new Di(s.x,s.y,{format:Is,type:Dn}):(T.mapPass.width!==T.map.width||T.mapPass.height!==T.map.height)&&T.mapPass.setSize(T.map.width,T.map.height),d.uniforms.shadow_pass.value=T.map.depthTexture,d.uniforms.resolution.value.set(T.map.width,T.map.height),d.uniforms.radius.value=T.radius,n.setRenderTarget(T.mapPass),n.clear(),n.renderBufferDirect(b,null,w,d,v,null),u.uniforms.shadow_pass.value=T.mapPass.texture,u.uniforms.resolution.value.set(T.map.width,T.map.height),u.uniforms.radius.value=T.radius,n.setRenderTarget(T.map),n.clear(),n.renderBufferDirect(b,null,w,u,v,null)}function A(T,b,w,D){let C=null,F=w.isPointLight===!0?T.customDistanceMaterial:T.customDepthMaterial;if(F!==void 0)C=F;else if(C=w.isPointLight===!0?l:o,n.localClippingEnabled&&b.clipShadows===!0&&Array.isArray(b.clippingPlanes)&&b.clippingPlanes.length!==0||b.displacementMap&&b.displacementScale!==0||b.alphaMap&&b.alphaTest>0||b.map&&b.alphaTest>0||b.alphaToCoverage===!0){let O=C.uuid,k=b.uuid,G=c[O];G===void 0&&(G={},c[O]=G);let V=G[k];V===void 0&&(V=C.clone(),G[k]=V,b.addEventListener("dispose",E)),C=V}if(C.visible=b.visible,C.wireframe=b.wireframe,D===Ur?C.side=b.shadowSide!==null?b.shadowSide:b.side:C.side=b.shadowSide!==null?b.shadowSide:f[b.side],C.alphaMap=b.alphaMap,C.alphaTest=b.alphaToCoverage===!0?.5:b.alphaTest,C.map=b.map,C.clipShadows=b.clipShadows,C.clippingPlanes=b.clippingPlanes,C.clipIntersection=b.clipIntersection,C.displacementMap=b.displacementMap,C.displacementScale=b.displacementScale,C.displacementBias=b.displacementBias,C.wireframeLinewidth=b.wireframeLinewidth,C.linewidth=b.linewidth,w.isPointLight===!0&&C.isMeshDistanceMaterial===!0){let O=n.properties.get(C);O.light=w}return C}function M(T,b,w,D,C,F){if(T.visible===!1)return;if(T.layers.test(C)&&(T.isMesh||T.isLine||T.isPoints)&&(T.castShadow||T.receiveShadow&&F===Ur)&&(!T.frustumCulled||T.intersectsFrustum(i))){T.modelViewMatrix.multiplyMatrices(w.matrixWorldInverse,T.matrixWorld);let G=t.update(T),V=T.material;if(Array.isArray(V)){let Q=G.groups;for(let q=0,et=Q.length;q<et;q++){let j=Q[q],it=V[j.materialIndex];if(it&&it.visible){let yt=A(T,it,D,F);T.onBeforeShadow(n,T,b,w,G,yt,j),n.renderBufferDirect(w,null,G,yt,T,j),T.onAfterShadow(n,T,b,w,G,yt,j)}}}else if(V.visible){let Q=A(T,V,D,F);T.onBeforeShadow(n,T,b,w,G,Q,null),n.renderBufferDirect(w,null,G,Q,T,null),T.onAfterShadow(n,T,b,w,G,Q,null)}}let k=T.children;for(let G=0,V=k.length;G<V;G++)M(k[G],b,w,D,C,F)}function E(T){T.target.removeEventListener("dispose",E);for(let w in c){let D=c[w],C=T.target.uuid;C in D&&(D[C].dispose(),delete D[C])}}}function pv(n,t){function e(){let P=!1,K=new de,st=null,at=new de(0,0,0,0);return{setMask:function(ut){st!==ut&&!P&&(n.colorMask(ut,ut,ut,ut),st=ut)},setLocked:function(ut){P=ut},setClear:function(ut,mt,Bt,rt,te){te===!0&&(ut*=rt,mt*=rt,Bt*=rt),K.set(ut,mt,Bt,rt),at.equals(K)===!1&&(n.clearColor(ut,mt,Bt,rt),at.copy(K))},reset:function(){P=!1,st=null,at.set(-1,0,0,0)}}}function i(){let P=!1,K=!1,st=null,at=null,ut=null;return{setReversed:function(mt){if(K!==mt){let Bt=t.get("EXT_clip_control");mt?Bt.clipControlEXT(Bt.LOWER_LEFT_EXT,Bt.ZERO_TO_ONE_EXT):Bt.clipControlEXT(Bt.LOWER_LEFT_EXT,Bt.NEGATIVE_ONE_TO_ONE_EXT),K=mt;let rt=ut;ut=null,this.setClear(rt)}},getReversed:function(){return K},setTest:function(mt){mt?xt(n.DEPTH_TEST):Kt(n.DEPTH_TEST)},setMask:function(mt){st!==mt&&!P&&(n.depthMask(mt),st=mt)},setFunc:function(mt){if(K&&(mt=fu[mt]),at!==mt){switch(mt){case qo:n.depthFunc(n.NEVER);break;case Xo:n.depthFunc(n.ALWAYS);break;case jo:n.depthFunc(n.LESS);break;case Pr:n.depthFunc(n.LEQUAL);break;case Ko:n.depthFunc(n.EQUAL);break;case Yo:n.depthFunc(n.GEQUAL);break;case Jo:n.depthFunc(n.GREATER);break;case Zo:n.depthFunc(n.NOTEQUAL);break;default:n.depthFunc(n.LEQUAL)}at=mt}},setLocked:function(mt){P=mt},setClear:function(mt){ut!==mt&&(ut=mt,K&&(mt=1-mt),n.clearDepth(mt))},reset:function(){P=!1,st=null,at=null,ut=null,K=!1}}}function s(){let P=!1,K=null,st=null,at=null,ut=null,mt=null,Bt=null,rt=null,te=null;return{setTest:function(It){P||(It?xt(n.STENCIL_TEST):Kt(n.STENCIL_TEST))},setMask:function(It){K!==It&&!P&&(n.stencilMask(It),K=It)},setFunc:function(It,gt,ie){(st!==It||at!==gt||ut!==ie)&&(n.stencilFunc(It,gt,ie),st=It,at=gt,ut=ie)},setOp:function(It,gt,ie){(mt!==It||Bt!==gt||rt!==ie)&&(n.stencilOp(It,gt,ie),mt=It,Bt=gt,rt=ie)},setLocked:function(It){P=It},setClear:function(It){te!==It&&(n.clearStencil(It),te=It)},reset:function(){P=!1,K=null,st=null,at=null,ut=null,mt=null,Bt=null,rt=null,te=null}}}let r=new e,a=new i,o=new s,l={},c=new WeakMap,h={},f={},d={},u=new WeakMap,p=[],v=null,g=!1,m=null,x=null,A=null,M=null,E=null,T=null,b=null,w=new qt(0,0,0),D=0,C=!1,F=null,O=null,k=null,G=null,V=null,Q=n.getParameter(n.MAX_COMBINED_TEXTURE_IMAGE_UNITS),q=!1,et=0,j=n.getParameter(n.VERSION);j.indexOf("WebGL")!==-1?(et=parseFloat(/^WebGL (\d)/.exec(j)[1]),q=et>=1):j.indexOf("OpenGL ES")!==-1&&(et=parseFloat(/^OpenGL ES (\d)/.exec(j)[1]),q=et>=2);let it=null,yt={},St=n.getParameter(n.SCISSOR_BOX),oe=n.getParameter(n.VIEWPORT),$=new de().fromArray(St),vt=new de().fromArray(oe);function Tt(P,K,st,at){let ut=new Uint8Array(4),mt=n.createTexture();n.bindTexture(P,mt),n.texParameteri(P,n.TEXTURE_MIN_FILTER,n.NEAREST),n.texParameteri(P,n.TEXTURE_MAG_FILTER,n.NEAREST);for(let Bt=0;Bt<st;Bt++)P===n.TEXTURE_3D||P===n.TEXTURE_2D_ARRAY?n.texImage3D(K,0,n.RGBA,1,1,at,0,n.RGBA,n.UNSIGNED_BYTE,ut):n.texImage2D(K+Bt,0,n.RGBA,1,1,0,n.RGBA,n.UNSIGNED_BYTE,ut);return mt}let Ut={};Ut[n.TEXTURE_2D]=Tt(n.TEXTURE_2D,n.TEXTURE_2D,1),Ut[n.TEXTURE_CUBE_MAP]=Tt(n.TEXTURE_CUBE_MAP,n.TEXTURE_CUBE_MAP_POSITIVE_X,6),Ut[n.TEXTURE_2D_ARRAY]=Tt(n.TEXTURE_2D_ARRAY,n.TEXTURE_2D_ARRAY,1,1),Ut[n.TEXTURE_3D]=Tt(n.TEXTURE_3D,n.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),o.setClear(0),xt(n.DEPTH_TEST),a.setFunc(Pr),ke(!1),wn(Th),xt(n.CULL_FACE),Ve(nr);function xt(P){h[P]!==!0&&(n.enable(P),h[P]=!0)}function Kt(P){h[P]!==!1&&(n.disable(P),h[P]=!1)}function Ye(P,K){return P===n.FRAMEBUFFER?d[n.DRAW_FRAMEBUFFER]===K&&d[n.READ_FRAMEBUFFER]===K?!1:(n.bindFramebuffer(n.FRAMEBUFFER,K),d[n.DRAW_FRAMEBUFFER]=K,d[n.READ_FRAMEBUFFER]=K,!0):d[P]===K?!1:(n.bindFramebuffer(P,K),d[P]=K,!0)}function Ot(P){return P===n.FRAMEBUFFER&&(P=n.DRAW_FRAMEBUFFER),d[P]||null}function Me(P,K){let st=p,at=!1;if(P){st=u.get(K),st===void 0&&(st=[],u.set(K,st));let ut=P.textures;if(st.length!==ut.length||st[0]!==n.COLOR_ATTACHMENT0){for(let mt=0,Bt=ut.length;mt<Bt;mt++)st[mt]=n.COLOR_ATTACHMENT0+mt;st.length=ut.length,at=!0}}else st[0]!==n.BACK&&(st[0]=n.BACK,at=!0);at&&n.drawBuffers(st)}function De(P){return v!==P?(n.useProgram(P),v=P,!0):!1}let le={[sr]:n.FUNC_ADD,[kd]:n.FUNC_SUBTRACT,[Nd]:n.FUNC_REVERSE_SUBTRACT};le[Fd]=n.MIN,le[Ud]=n.MAX;let fi={[Od]:n.ZERO,[Ua]:n.ONE,[zd]:n.SRC_COLOR,[Ch]:n.SRC_ALPHA,[qd]:n.SRC_ALPHA_SATURATE,[Vd]:n.DST_COLOR,[Gd]:n.DST_ALPHA,[Bd]:n.ONE_MINUS_SRC_COLOR,[zr]:n.ONE_MINUS_SRC_ALPHA,[Wd]:n.ONE_MINUS_DST_COLOR,[Hd]:n.ONE_MINUS_DST_ALPHA,[Xd]:n.CONSTANT_COLOR,[jd]:n.ONE_MINUS_CONSTANT_COLOR,[Kd]:n.CONSTANT_ALPHA,[Yd]:n.ONE_MINUS_CONSTANT_ALPHA};function Ve(P,K,st,at,ut,mt,Bt,rt,te,It){if(P===nr){g===!0&&(Kt(n.BLEND),g=!1);return}if(g===!1&&(xt(n.BLEND),g=!0),P!==Ml){if(P!==m||It!==C){if((x!==sr||E!==sr)&&(n.blendEquation(n.FUNC_ADD),x=sr,E=sr),It)switch(P){case Or:n.blendFuncSeparate(n.ONE,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case Eh:n.blendFunc(n.ONE,n.ONE);break;case Ah:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case Rh:n.blendFuncSeparate(n.DST_COLOR,n.ONE_MINUS_SRC_ALPHA,n.ZERO,n.ONE);break;default:Gt("WebGLState: Invalid blending: ",P);break}else switch(P){case Or:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case Eh:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE,n.ONE,n.ONE);break;case Ah:Gt("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Rh:Gt("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:Gt("WebGLState: Invalid blending: ",P);break}A=null,M=null,T=null,b=null,w.set(0,0,0),D=0,m=P,C=It}return}ut=ut||K,mt=mt||st,Bt=Bt||at,(K!==x||ut!==E)&&(n.blendEquationSeparate(le[K],le[ut]),x=K,E=ut),(st!==A||at!==M||mt!==T||Bt!==b)&&(n.blendFuncSeparate(fi[st],fi[at],fi[mt],fi[Bt]),A=st,M=at,T=mt,b=Bt),(rt.equals(w)===!1||te!==D)&&(n.blendColor(rt.r,rt.g,rt.b,te),w.copy(rt),D=te),m=P,C=!1}function ln(P,K){P.side===mn?Kt(n.CULL_FACE):xt(n.CULL_FACE);let st=P.side===li;K&&(st=!st),ke(st),P.blending===Or&&P.transparent===!1?Ve(nr):Ve(P.blending,P.blendEquation,P.blendSrc,P.blendDst,P.blendEquationAlpha,P.blendSrcAlpha,P.blendDstAlpha,P.blendColor,P.blendAlpha,P.premultipliedAlpha),a.setFunc(P.depthFunc),a.setTest(P.depthTest),a.setMask(P.depthWrite),r.setMask(P.colorWrite);let at=P.stencilWrite;o.setTest(at),at&&(o.setMask(P.stencilWriteMask),o.setFunc(P.stencilFunc,P.stencilRef,P.stencilFuncMask),o.setOp(P.stencilFail,P.stencilZFail,P.stencilZPass)),Xi(P.polygonOffset,P.polygonOffsetFactor,P.polygonOffsetUnits),P.alphaToCoverage===!0?xt(n.SAMPLE_ALPHA_TO_COVERAGE):Kt(n.SAMPLE_ALPHA_TO_COVERAGE)}function ke(P){F!==P&&(P?n.frontFace(n.CW):n.frontFace(n.CCW),F=P)}function wn(P){P!==Id?(xt(n.CULL_FACE),P!==O&&(P===Th?n.cullFace(n.BACK):P===Ld?n.cullFace(n.FRONT):n.cullFace(n.FRONT_AND_BACK))):Kt(n.CULL_FACE),O=P}function di(P){P!==k&&(q&&n.lineWidth(P),k=P)}function Xi(P,K,st){P?(xt(n.POLYGON_OFFSET_FILL),(G!==K||V!==st)&&(G=K,V=st,a.getReversed()&&(K=-K,st=-st),n.polygonOffset(K,st))):Kt(n.POLYGON_OFFSET_FILL)}function cn(P){P?xt(n.SCISSOR_TEST):Kt(n.SCISSOR_TEST)}function hn(P){P===void 0&&(P=n.TEXTURE0+Q-1),it!==P&&(n.activeTexture(P),it=P)}function N(P,K,st){st===void 0&&(it===null?st=n.TEXTURE0+Q-1:st=it);let at=yt[st];at===void 0&&(at={type:void 0,texture:void 0},yt[st]=at),(at.type!==P||at.texture!==K)&&(it!==st&&(n.activeTexture(st),it=st),n.bindTexture(P,K||Ut[P]),at.type=P,at.texture=K)}function fn(){let P=yt[it];P!==void 0&&P.type!==void 0&&(n.bindTexture(P.type,null),P.type=void 0,P.texture=void 0)}function Ne(){try{n.compressedTexImage2D(...arguments)}catch(P){Gt("WebGLState:",P)}}function Fe(){try{n.compressedTexImage3D(...arguments)}catch(P){Gt("WebGLState:",P)}}function ct(){try{n.texSubImage2D(...arguments)}catch(P){Gt("WebGLState:",P)}}function $e(){try{n.texSubImage3D(...arguments)}catch(P){Gt("WebGLState:",P)}}function zt(){try{n.compressedTexSubImage2D(...arguments)}catch(P){Gt("WebGLState:",P)}}function Xt(){try{n.compressedTexSubImage3D(...arguments)}catch(P){Gt("WebGLState:",P)}}function R(){try{n.texStorage2D(...arguments)}catch(P){Gt("WebGLState:",P)}}function _(){try{n.texStorage3D(...arguments)}catch(P){Gt("WebGLState:",P)}}function z(){try{n.texImage2D(...arguments)}catch(P){Gt("WebGLState:",P)}}function nt(){try{n.texImage3D(...arguments)}catch(P){Gt("WebGLState:",P)}}function tt(P){return f[P]!==void 0?f[P]:n.getParameter(P)}function ot(P,K){f[P]!==K&&(n.pixelStorei(P,K),f[P]=K)}function ht(P){$.equals(P)===!1&&(n.scissor(P.x,P.y,P.z,P.w),$.copy(P))}function J(P){vt.equals(P)===!1&&(n.viewport(P.x,P.y,P.z,P.w),vt.copy(P))}function Z(P,K){let st=c.get(K);st===void 0&&(st=new WeakMap,c.set(K,st));let at=st.get(P);at===void 0&&(at=n.getUniformBlockIndex(K,P.name),n.uniformBlockBinding(K,at,at),st.set(P,at))}function lt(P,K,st){let ut=c.get(K).get(P);l[ut]!==st&&(n.bindBufferBase(n.UNIFORM_BUFFER,ut,st),l[ut]=st)}function wt(){n.disable(n.BLEND),n.disable(n.CULL_FACE),n.disable(n.DEPTH_TEST),n.disable(n.POLYGON_OFFSET_FILL),n.disable(n.SCISSOR_TEST),n.disable(n.STENCIL_TEST),n.disable(n.SAMPLE_ALPHA_TO_COVERAGE),n.blendEquation(n.FUNC_ADD),n.blendFunc(n.ONE,n.ZERO),n.blendFuncSeparate(n.ONE,n.ZERO,n.ONE,n.ZERO),n.blendColor(0,0,0,0),n.colorMask(!0,!0,!0,!0),n.clearColor(0,0,0,0),n.depthMask(!0),n.depthFunc(n.LESS),a.setReversed(!1),n.clearDepth(1),n.stencilMask(4294967295),n.stencilFunc(n.ALWAYS,0,4294967295),n.stencilOp(n.KEEP,n.KEEP,n.KEEP),n.clearStencil(0),n.cullFace(n.BACK),n.frontFace(n.CCW),n.polygonOffset(0,0),n.activeTexture(n.TEXTURE0),n.bindFramebuffer(n.FRAMEBUFFER,null),n.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),n.bindFramebuffer(n.READ_FRAMEBUFFER,null),n.useProgram(null),n.lineWidth(1),n.scissor(0,0,n.canvas.width,n.canvas.height),n.viewport(0,0,n.canvas.width,n.canvas.height),n.pixelStorei(n.PACK_ALIGNMENT,4),n.pixelStorei(n.UNPACK_ALIGNMENT,4),n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,!1),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,n.BROWSER_DEFAULT_WEBGL),n.pixelStorei(n.PACK_ROW_LENGTH,0),n.pixelStorei(n.PACK_SKIP_PIXELS,0),n.pixelStorei(n.PACK_SKIP_ROWS,0),n.pixelStorei(n.UNPACK_ROW_LENGTH,0),n.pixelStorei(n.UNPACK_IMAGE_HEIGHT,0),n.pixelStorei(n.UNPACK_SKIP_PIXELS,0),n.pixelStorei(n.UNPACK_SKIP_ROWS,0),n.pixelStorei(n.UNPACK_SKIP_IMAGES,0),h={},f={},it=null,yt={},d={},l={},u=new WeakMap,p=[],v=null,g=!1,m=null,x=null,A=null,M=null,E=null,T=null,b=null,w=new qt(0,0,0),D=0,C=!1,F=null,O=null,k=null,G=null,V=null,$.set(0,0,n.canvas.width,n.canvas.height),vt.set(0,0,n.canvas.width,n.canvas.height),r.reset(),a.reset(),o.reset()}return{buffers:{color:r,depth:a,stencil:o},enable:xt,disable:Kt,bindFramebuffer:Ye,getBoundFramebuffer:Ot,drawBuffers:Me,useProgram:De,setBlending:Ve,setMaterial:ln,setFlipSided:ke,setCullFace:wn,setLineWidth:di,setPolygonOffset:Xi,setScissorTest:cn,activeTexture:hn,bindTexture:N,unbindTexture:fn,compressedTexImage2D:Ne,compressedTexImage3D:Fe,texImage2D:z,texImage3D:nt,pixelStorei:ot,getParameter:tt,updateUBOMapping:Z,uniformBlockBinding:lt,texStorage2D:R,texStorage3D:_,texSubImage2D:ct,texSubImage3D:$e,compressedTexSubImage2D:zt,compressedTexSubImage3D:Xt,scissor:ht,viewport:J,reset:wt}}function mv(n,t,e,i,s,r,a){let o=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new ne,h=new WeakMap,f=new Set,d,u=new WeakMap,p=new Set,v=new FinalizationRegistry(R=>p.delete(R)),g=!1;try{g=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function m(R,_){return g?new OffscreenCanvas(R,_):Ma("canvas")}function x(R,_,z){let nt=1,tt=Xt(R);if((tt.width>z||tt.height>z)&&(nt=z/Math.max(tt.width,tt.height)),nt<1)if(typeof HTMLImageElement<"u"&&R instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&R instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&R instanceof ImageBitmap||typeof VideoFrame<"u"&&R instanceof VideoFrame){let ot=Math.floor(nt*tt.width),ht=Math.floor(nt*tt.height);d===void 0&&(d=m(ot,ht));let J=_?m(ot,ht):d;return J.width=ot,J.height=ht,J.getContext("2d").drawImage(R,0,0,ot,ht),Vt("WebGLRenderer: Texture has been resized from ("+tt.width+"x"+tt.height+") to ("+ot+"x"+ht+")."),J}else return"data"in R&&Vt("WebGLRenderer: Image in DataTexture is too big ("+tt.width+"x"+tt.height+")."),R;return R}function A(R){return R.type===tn&&(t.has("OES_texture_float_linear")===!1||t.has("EXT_color_buffer_float")===!1)?!1:R.generateMipmaps}function M(R){n.generateMipmap(R)}function E(R){return R.isWebGLCubeRenderTarget?n.TEXTURE_CUBE_MAP:R.isWebGL3DRenderTarget?n.TEXTURE_3D:R.isWebGLArrayRenderTarget||R.isCompressedArrayTexture?n.TEXTURE_2D_ARRAY:n.TEXTURE_2D}function T(R,_,z,nt,tt,ot=!1){if(R!==null){if(n[R]!==void 0)return n[R];Vt("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+R+"'")}let ht;nt&&(ht=t.get("EXT_texture_norm16"),ht||Vt("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let J=_;if(_===n.RED&&(z===n.FLOAT&&(J=n.R32F),z===n.HALF_FLOAT&&(J=n.R16F),z===n.UNSIGNED_BYTE&&(J=n.R8),z===n.UNSIGNED_SHORT&&ht&&(J=ht.R16_EXT),z===n.SHORT&&ht&&(J=ht.R16_SNORM_EXT)),_===n.RED_INTEGER&&(z===n.UNSIGNED_BYTE&&(J=n.R8UI),z===n.UNSIGNED_SHORT&&(J=n.R16UI),z===n.UNSIGNED_INT&&(J=n.R32UI),z===n.BYTE&&(J=n.R8I),z===n.SHORT&&(J=n.R16I),z===n.INT&&(J=n.R32I)),_===n.RG&&(z===n.FLOAT&&(J=n.RG32F),z===n.HALF_FLOAT&&(J=n.RG16F),z===n.UNSIGNED_BYTE&&(J=n.RG8),z===n.UNSIGNED_SHORT&&ht&&(J=ht.RG16_EXT),z===n.SHORT&&ht&&(J=ht.RG16_SNORM_EXT)),_===n.RG_INTEGER&&(z===n.UNSIGNED_BYTE&&(J=n.RG8UI),z===n.UNSIGNED_SHORT&&(J=n.RG16UI),z===n.UNSIGNED_INT&&(J=n.RG32UI),z===n.BYTE&&(J=n.RG8I),z===n.SHORT&&(J=n.RG16I),z===n.INT&&(J=n.RG32I)),_===n.RGB_INTEGER&&(z===n.UNSIGNED_BYTE&&(J=n.RGB8UI),z===n.UNSIGNED_SHORT&&(J=n.RGB16UI),z===n.UNSIGNED_INT&&(J=n.RGB32UI),z===n.BYTE&&(J=n.RGB8I),z===n.SHORT&&(J=n.RGB16I),z===n.INT&&(J=n.RGB32I)),_===n.RGBA_INTEGER&&(z===n.UNSIGNED_BYTE&&(J=n.RGBA8UI),z===n.UNSIGNED_SHORT&&(J=n.RGBA16UI),z===n.UNSIGNED_INT&&(J=n.RGBA32UI),z===n.BYTE&&(J=n.RGBA8I),z===n.SHORT&&(J=n.RGBA16I),z===n.INT&&(J=n.RGBA32I)),_===n.RGB&&(z===n.UNSIGNED_SHORT&&ht&&(J=ht.RGB16_EXT),z===n.SHORT&&ht&&(J=ht.RGB16_SNORM_EXT),z===n.UNSIGNED_INT_5_9_9_9_REV&&(J=n.RGB9_E5),z===n.UNSIGNED_INT_10F_11F_11F_REV&&(J=n.R11F_G11F_B10F)),_===n.RGBA){let Z=ot?_a:he.getTransfer(tt);z===n.FLOAT&&(J=n.RGBA32F),z===n.HALF_FLOAT&&(J=n.RGBA16F),z===n.UNSIGNED_BYTE&&(J=Z===xe?n.SRGB8_ALPHA8:n.RGBA8),z===n.UNSIGNED_SHORT&&ht&&(J=ht.RGBA16_EXT),z===n.SHORT&&ht&&(J=ht.RGBA16_SNORM_EXT),z===n.UNSIGNED_SHORT_4_4_4_4&&(J=n.RGBA4),z===n.UNSIGNED_SHORT_5_5_5_1&&(J=n.RGB5_A1)}return(J===n.R16F||J===n.R32F||J===n.RG16F||J===n.RG32F||J===n.RGBA16F||J===n.RGBA32F)&&t.get("EXT_color_buffer_float"),J}function b(R,_){let z;return R?_===null||_===Qi||_===rr?z=n.DEPTH24_STENCIL8:_===tn?z=n.DEPTH32F_STENCIL8:_===Br&&(z=n.DEPTH24_STENCIL8,Vt("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):_===null||_===Qi||_===rr?z=n.DEPTH_COMPONENT24:_===tn?z=n.DEPTH_COMPONENT32F:_===Br&&(z=n.DEPTH_COMPONENT16),z}function w(R,_){return A(R)===!0||R.isFramebufferTexture&&R.minFilter!==He&&R.minFilter!==ui?Math.log2(Math.max(_.width,_.height))+1:R.mipmaps.length>0?R.mipmaps.length:R.isCompressedTexture&&Array.isArray(R.image)?_.mipmaps.length:1}function D(R){let _=new WeakRef(R);i.get(R).__ref=_,p.add(_),v.register(R,_,_)}function C(R){let _=i.get(R).__ref;_!==void 0&&(p.delete(_),v.unregister(_))}function F(R){k(R.target)}function O(R){G(R.target)}function k(R){R.removeEventListener("dispose",F),C(R),Q(R),R.isVideoTexture&&h.delete(R),R.isHTMLTexture&&f.delete(R)}function G(R){R.removeEventListener("dispose",O),C(R),et(R)}function V(){for(let R of p){let _=R.deref();_!==void 0&&(_.isRenderTarget===!0?G(_):k(_))}p.clear(),f.clear()}function Q(R){let _=i.get(R);if(_.__webglInit===void 0)return;let z=R.source,nt=u.get(z);if(nt){let tt=nt[_.__cacheKey];tt.usedTimes--,tt.usedTimes===0&&q(R),Object.keys(nt).length===0&&u.delete(z)}i.remove(R)}function q(R){let _=i.get(R);n.deleteTexture(_.__webglTexture);let z=R.source,nt=u.get(z);delete nt[_.__cacheKey],a.memory.textures--}function et(R){let _=i.get(R);_.__depthDisposeCallback&&_.__depthDisposeCallback();let z=R.depthTexture;if(z&&z.renderTarget===R&&k(z),R.isWebGLCubeRenderTarget)for(let tt=0;tt<6;tt++){if(Array.isArray(_.__webglFramebuffer[tt]))for(let ot=0;ot<_.__webglFramebuffer[tt].length;ot++)n.deleteFramebuffer(_.__webglFramebuffer[tt][ot]);else n.deleteFramebuffer(_.__webglFramebuffer[tt]);_.__webglDepthbuffer&&n.deleteRenderbuffer(_.__webglDepthbuffer[tt])}else{if(Array.isArray(_.__webglFramebuffer))for(let tt=0;tt<_.__webglFramebuffer.length;tt++)n.deleteFramebuffer(_.__webglFramebuffer[tt]);else n.deleteFramebuffer(_.__webglFramebuffer);if(_.__webglDepthbuffer&&n.deleteRenderbuffer(_.__webglDepthbuffer),_.__webglMultisampledFramebuffer&&n.deleteFramebuffer(_.__webglMultisampledFramebuffer),_.__webglColorRenderbuffer)for(let tt=0;tt<_.__webglColorRenderbuffer.length;tt++)_.__webglColorRenderbuffer[tt]&&n.deleteRenderbuffer(_.__webglColorRenderbuffer[tt]);_.__webglDepthRenderbuffer&&n.deleteRenderbuffer(_.__webglDepthRenderbuffer)}let nt=R.textures;for(let tt=0,ot=nt.length;tt<ot;tt++){let ht=i.get(nt[tt]);ht.__webglTexture&&(n.deleteTexture(ht.__webglTexture),a.memory.textures--),i.remove(nt[tt])}i.remove(R)}let j=0;function it(){j=0}function yt(){return j}function St(R){j=R}function oe(){let R=j;return R>=s.maxTextures&&Vt("WebGLTextures: Trying to use "+(R+1)+" texture units while this GPU supports only "+s.maxTextures),j+=1,R}function $(R){let _=[];return _.push(R.wrapS),_.push(R.wrapT),_.push(R.wrapR||0),_.push(R.magFilter),_.push(R.minFilter),_.push(R.anisotropy),_.push(R.internalFormat),_.push(R.format),_.push(R.type),_.push(R.generateMipmaps),_.push(R.mipmapsAutoUpdate),_.push(R.premultiplyAlpha),_.push(R.flipY),_.push(R.unpackAlignment),_.push(R.colorSpace),_.join()}function vt(R,_){let z=i.get(R);if(R.isVideoTexture&&$e(R),R.isRenderTargetTexture===!1&&R.isExternalTexture!==!0&&R.version>0&&z.__version!==R.version){let nt=R.image;if(nt===null)Vt("WebGLRenderer: Texture marked for update but no image data found.");else if(nt.complete===!1)Vt("WebGLRenderer: Texture marked for update but image is incomplete");else{Ve(z,R,_);return}}else R.isExternalTexture&&(z.__webglTexture=R.sourceTexture?R.sourceTexture:null);e.bindTexture(n.TEXTURE_2D,z.__webglTexture,n.TEXTURE0+_)}function Tt(R,_){let z=i.get(R);if(R.isRenderTargetTexture===!1&&R.version>0&&z.__version!==R.version){Ve(z,R,_);return}else R.isExternalTexture&&(z.__webglTexture=R.sourceTexture?R.sourceTexture:null);e.bindTexture(n.TEXTURE_2D_ARRAY,z.__webglTexture,n.TEXTURE0+_)}function Ut(R,_){let z=i.get(R);if(R.isRenderTargetTexture===!1&&R.version>0&&z.__version!==R.version){Ve(z,R,_);return}e.bindTexture(n.TEXTURE_3D,z.__webglTexture,n.TEXTURE0+_)}function xt(R,_){let z=i.get(R);if(R.version>0&&z.__version!==R.version){ln(z,R,_);return}e.bindTexture(n.TEXTURE_CUBE_MAP,z.__webglTexture,n.TEXTURE0+_)}let Kt={[Ir]:n.REPEAT,[Vn]:n.CLAMP_TO_EDGE,[$o]:n.MIRRORED_REPEAT},Ye={[He]:n.NEAREST,[Sl]:n.NEAREST_MIPMAP_NEAREST,[zh]:n.NEAREST_MIPMAP_LINEAR,[ui]:n.LINEAR,[$d]:n.LINEAR_MIPMAP_NEAREST,[Bi]:n.LINEAR_MIPMAP_LINEAR},Ot={[iu]:n.NEVER,[Kh]:n.ALWAYS,[nu]:n.LESS,[Xa]:n.LEQUAL,[su]:n.EQUAL,[jh]:n.GEQUAL,[ru]:n.GREATER,[au]:n.NOTEQUAL};function Me(R,_){let z=_.magFilter,nt=_.minFilter;if(_.type===tn&&_.format!==Xn&&_.format!==Qn&&t.has("OES_texture_float_linear")===!1&&((z!==He||nt!==He&&nt!==Sl)&&Wn("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device. Falling back to nearest filtering."),z=He,nt=nt!==He&&nt!==ui&&_.mipmaps.length>0?Sl:He),n.texParameteri(R,n.TEXTURE_WRAP_S,Kt[_.wrapS]),n.texParameteri(R,n.TEXTURE_WRAP_T,Kt[_.wrapT]),(R===n.TEXTURE_3D||R===n.TEXTURE_2D_ARRAY)&&n.texParameteri(R,n.TEXTURE_WRAP_R,Kt[_.wrapR]),n.texParameteri(R,n.TEXTURE_MAG_FILTER,Ye[z]),n.texParameteri(R,n.TEXTURE_MIN_FILTER,Ye[nt]),_.compareFunction&&(n.texParameteri(R,n.TEXTURE_COMPARE_MODE,n.COMPARE_REF_TO_TEXTURE),n.texParameteri(R,n.TEXTURE_COMPARE_FUNC,Ot[_.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(_.magFilter===He||_.minFilter!==zh&&_.minFilter!==Bi||_.type===tn&&t.has("OES_texture_float_linear")===!1)return;if(_.anisotropy>1||i.get(_).__currentAnisotropy){let tt=t.get("EXT_texture_filter_anisotropic");n.texParameterf(R,tt.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(_.anisotropy,s.getMaxAnisotropy())),i.get(_).__currentAnisotropy=_.anisotropy}}}function De(R,_){let z=!1;R.__webglInit===void 0&&(R.__webglInit=!0,_.addEventListener("dispose",F),D(_));let nt=_.source,tt=u.get(nt);tt===void 0&&(tt={},u.set(nt,tt));let ot=$(_);if(ot!==R.__cacheKey){tt[ot]===void 0&&(tt[ot]={texture:n.createTexture(),usedTimes:0},a.memory.textures++,z=!0),tt[ot].usedTimes++;let ht=tt[R.__cacheKey];ht!==void 0&&(tt[R.__cacheKey].usedTimes--,ht.usedTimes===0&&q(_)),R.__cacheKey=ot,R.__webglTexture=tt[ot].texture}return z}function le(R,_,z){return Math.floor(Math.floor(R/z)/_)}function fi(R,_,z,nt){let ot=R.updateRanges;if(ot.length===0)e.texSubImage2D(n.TEXTURE_2D,0,0,0,_.width,_.height,z,nt,_.data);else{ot.sort((wt,P)=>wt.start-P.start);let ht=0;for(let wt=1;wt<ot.length;wt++){let P=ot[ht],K=ot[wt],st=P.start+P.count,at=le(K.start,_.width,4),ut=le(P.start,_.width,4);K.start<=st+1&&at===ut&&le(K.start+K.count-1,_.width,4)===at?P.count=Math.max(P.count,K.start+K.count-P.start):(++ht,ot[ht]=K)}ot.length=ht+1;let J=e.getParameter(n.UNPACK_ROW_LENGTH),Z=e.getParameter(n.UNPACK_SKIP_PIXELS),lt=e.getParameter(n.UNPACK_SKIP_ROWS);e.pixelStorei(n.UNPACK_ROW_LENGTH,_.width);for(let wt=0,P=ot.length;wt<P;wt++){let K=ot[wt],st=Math.floor(K.start/4),at=Math.ceil(K.count/4),ut=st%_.width,mt=Math.floor(st/_.width),Bt=at,rt=1;e.pixelStorei(n.UNPACK_SKIP_PIXELS,ut),e.pixelStorei(n.UNPACK_SKIP_ROWS,mt),e.texSubImage2D(n.TEXTURE_2D,0,ut,mt,Bt,rt,z,nt,_.data)}R.clearUpdateRanges(),e.pixelStorei(n.UNPACK_ROW_LENGTH,J),e.pixelStorei(n.UNPACK_SKIP_PIXELS,Z),e.pixelStorei(n.UNPACK_SKIP_ROWS,lt)}}function Ve(R,_,z){let nt=n.TEXTURE_2D;(_.isDataArrayTexture||_.isCompressedArrayTexture)&&(nt=n.TEXTURE_2D_ARRAY),_.isData3DTexture&&(nt=n.TEXTURE_3D);let tt=De(R,_),ot=_.source;e.bindTexture(nt,R.__webglTexture,n.TEXTURE0+z);let ht=i.get(ot);if(ot.version!==ht.__version||tt===!0){if(e.activeTexture(n.TEXTURE0+z),(typeof ImageBitmap<"u"&&_.image instanceof ImageBitmap)===!1){let rt=he.getPrimaries(he.workingColorSpace),te=_.colorSpace===Si?null:he.getPrimaries(_.colorSpace),It=_.colorSpace===Si||rt===te?n.NONE:n.BROWSER_DEFAULT_WEBGL;e.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,_.flipY),e.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,_.premultiplyAlpha),e.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,It)}e.pixelStorei(n.UNPACK_ALIGNMENT,_.unpackAlignment);let Z=x(_.image,!1,s.maxTextureSize);Z=zt(_,Z);let lt=r.convert(_.format,_.colorSpace),wt=r.convert(_.type),P=T(_.internalFormat,lt,wt,_.normalized,_.colorSpace,_.isVideoTexture);Me(nt,_);let K,st=_.mipmaps,at=_.isVideoTexture!==!0,ut=ht.__version===void 0||tt===!0,mt=ot.dataReady,Bt=w(_,Z);if(_.isDepthTexture)P=b(_.format===Qn,_.type),ut&&(at?e.texStorage2D(n.TEXTURE_2D,1,P,Z.width,Z.height):e.texImage2D(n.TEXTURE_2D,0,P,Z.width,Z.height,0,lt,wt,null));else if(_.isDataTexture)if(st.length>0){at&&ut&&e.texStorage2D(n.TEXTURE_2D,Bt,P,st[0].width,st[0].height);for(let rt=0,te=st.length;rt<te;rt++)K=st[rt],at?mt&&e.texSubImage2D(n.TEXTURE_2D,rt,0,0,K.width,K.height,lt,wt,K.data):e.texImage2D(n.TEXTURE_2D,rt,P,K.width,K.height,0,lt,wt,K.data);_.generateMipmaps=!1}else at?(ut&&e.texStorage2D(n.TEXTURE_2D,Bt,P,Z.width,Z.height),mt&&fi(_,Z,lt,wt)):e.texImage2D(n.TEXTURE_2D,0,P,Z.width,Z.height,0,lt,wt,Z.data);else if(_.isCompressedTexture)if(_.isCompressedArrayTexture){at&&ut&&e.texStorage3D(n.TEXTURE_2D_ARRAY,Bt,P,st[0].width,st[0].height,Z.depth);for(let rt=0,te=st.length;rt<te;rt++)if(K=st[rt],_.format!==kn)if(lt!==null)if(at){if(mt)if(_.layerUpdates.size>0){let It=tf(K.width,K.height,_.format,_.type);for(let gt of _.layerUpdates){let ie=K.data.subarray(gt*It/K.data.BYTES_PER_ELEMENT,(gt+1)*It/K.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,rt,0,0,gt,K.width,K.height,1,lt,ie)}}else e.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,rt,0,0,0,K.width,K.height,Z.depth,lt,K.data)}else e.compressedTexImage3D(n.TEXTURE_2D_ARRAY,rt,P,K.width,K.height,Z.depth,0,K.data,0,0);else Vt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else at?mt&&e.texSubImage3D(n.TEXTURE_2D_ARRAY,rt,0,0,0,K.width,K.height,Z.depth,lt,wt,K.data):e.texImage3D(n.TEXTURE_2D_ARRAY,rt,P,K.width,K.height,Z.depth,0,lt,wt,K.data);_.layerUpdates.size>0&&_.clearLayerUpdates()}else{at&&ut&&e.texStorage2D(n.TEXTURE_2D,Bt,P,st[0].width,st[0].height);for(let rt=0,te=st.length;rt<te;rt++)K=st[rt],_.format!==kn?lt!==null?at?mt&&e.compressedTexSubImage2D(n.TEXTURE_2D,rt,0,0,K.width,K.height,lt,K.data):e.compressedTexImage2D(n.TEXTURE_2D,rt,P,K.width,K.height,0,K.data):Vt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):at?mt&&e.texSubImage2D(n.TEXTURE_2D,rt,0,0,K.width,K.height,lt,wt,K.data):e.texImage2D(n.TEXTURE_2D,rt,P,K.width,K.height,0,lt,wt,K.data)}else if(_.isDataArrayTexture)if(at){if(ut&&e.texStorage3D(n.TEXTURE_2D_ARRAY,Bt,P,Z.width,Z.height,Z.depth),mt)if(_.layerUpdates.size>0){let rt=tf(Z.width,Z.height,_.format,_.type);for(let te of _.layerUpdates){let It=Z.data.subarray(te*rt/Z.data.BYTES_PER_ELEMENT,(te+1)*rt/Z.data.BYTES_PER_ELEMENT);e.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,te,Z.width,Z.height,1,lt,wt,It)}_.clearLayerUpdates()}else e.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,0,Z.width,Z.height,Z.depth,lt,wt,Z.data)}else e.texImage3D(n.TEXTURE_2D_ARRAY,0,P,Z.width,Z.height,Z.depth,0,lt,wt,Z.data);else if(_.isData3DTexture)at?(ut&&e.texStorage3D(n.TEXTURE_3D,Bt,P,Z.width,Z.height,Z.depth),mt&&e.texSubImage3D(n.TEXTURE_3D,0,0,0,0,Z.width,Z.height,Z.depth,lt,wt,Z.data)):e.texImage3D(n.TEXTURE_3D,0,P,Z.width,Z.height,Z.depth,0,lt,wt,Z.data);else if(_.isFramebufferTexture){if(ut)if(at)e.texStorage2D(n.TEXTURE_2D,Bt,P,Z.width,Z.height);else{let rt=Z.width,te=Z.height;for(let It=0;It<Bt;It++)e.texImage2D(n.TEXTURE_2D,It,P,rt,te,0,lt,wt,null),rt>>=1,te>>=1}}else if(_.isHTMLTexture){if(typeof n.texElementSubImage2D=="function"){let rt=n.canvas;if(rt.getAttribute("content")!=="drawable"&&rt.setAttribute("content","drawable"),Z.hasAttribute("drawable")||Z.setAttribute("drawable",""),Z.parentNode!==rt){rt.appendChild(Z),f.add(_),rt.onpaint=ie=>{let Je=ie.changedElements;for(let Tn of f)Je.includes(Tn.image)&&(Tn.needsUpdate=!0)},rt.requestPaint();return}let te;try{te=rt.getElementImageDefaultSize(Z)}catch(ie){if(ie.name!=="InvalidStateError")throw ie;rt.requestPaint();return}let It=Math.ceil(te.width),gt=Math.ceil(te.height);if(It===0||gt===0)return;(ut||R.__width!==It||R.__height!==gt)&&(e.texImage2D(n.TEXTURE_2D,0,n.RGBA8,It,gt,0,n.RGBA,n.UNSIGNED_BYTE,null),R.__width=It,R.__height=gt),n.texElementSubImage2D(n.TEXTURE_2D,0,0,0,Z,{width:It,height:gt}),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_MIN_FILTER,n.LINEAR),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_WRAP_S,n.CLAMP_TO_EDGE),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_WRAP_T,n.CLAMP_TO_EDGE)}}else if(st.length>0){if(at&&ut){let rt=Xt(st[0]);e.texStorage2D(n.TEXTURE_2D,Bt,P,rt.width,rt.height)}for(let rt=0,te=st.length;rt<te;rt++)K=st[rt],at?mt&&e.texSubImage2D(n.TEXTURE_2D,rt,0,0,lt,wt,K):e.texImage2D(n.TEXTURE_2D,rt,P,lt,wt,K);_.generateMipmaps=!1}else if(at){if(ut){let rt=Xt(Z);e.texStorage2D(n.TEXTURE_2D,Bt,P,rt.width,rt.height)}mt&&e.texSubImage2D(n.TEXTURE_2D,0,0,0,lt,wt,Z)}else e.texImage2D(n.TEXTURE_2D,0,P,lt,wt,Z);A(_)&&_.mipmapsAutoUpdate===!0&&M(nt),ht.__version=ot.version,_.onUpdate&&_.onUpdate(_)}R.__version=_.version}function ln(R,_,z){if(_.image.length!==6)return;let nt=De(R,_),tt=_.source;e.bindTexture(n.TEXTURE_CUBE_MAP,R.__webglTexture,n.TEXTURE0+z);let ot=i.get(tt);if(tt.version!==ot.__version||nt===!0){e.activeTexture(n.TEXTURE0+z);let ht=he.getPrimaries(he.workingColorSpace),J=_.colorSpace===Si?null:he.getPrimaries(_.colorSpace),Z=_.colorSpace===Si||ht===J?n.NONE:n.BROWSER_DEFAULT_WEBGL;e.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,_.flipY),e.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,_.premultiplyAlpha),e.pixelStorei(n.UNPACK_ALIGNMENT,_.unpackAlignment),e.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,Z);let lt=_.isCompressedTexture||_.image[0].isCompressedTexture,wt=_.image[0]&&_.image[0].isDataTexture,P=[];for(let gt=0;gt<6;gt++)!lt&&!wt?P[gt]=x(_.image[gt],!0,s.maxCubemapSize):P[gt]=wt?_.image[gt].image:_.image[gt],P[gt]=zt(_,P[gt]);let K=P[0],st=r.convert(_.format,_.colorSpace),at=r.convert(_.type),ut=T(_.internalFormat,st,at,_.normalized,_.colorSpace),mt=_.isVideoTexture!==!0,Bt=ot.__version===void 0||nt===!0,rt=tt.dataReady,te=w(_,K);Me(n.TEXTURE_CUBE_MAP,_);let It;if(_.isDepthTexture){if(ut=b(_.format===Qn,_.type),Bt)if(mt)e.texStorage2D(n.TEXTURE_CUBE_MAP,1,ut,K.width,K.height);else for(let gt=0;gt<6;gt++)e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+gt,0,ut,K.width,K.height,0,st,at,null)}else if(lt){mt&&Bt&&e.texStorage2D(n.TEXTURE_CUBE_MAP,te,ut,K.width,K.height);for(let gt=0;gt<6;gt++){It=P[gt].mipmaps;for(let ie=0;ie<It.length;ie++){let Je=It[ie];_.format!==kn?st!==null?mt?rt&&e.compressedTexSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+gt,ie,0,0,Je.width,Je.height,st,Je.data):e.compressedTexImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+gt,ie,ut,Je.width,Je.height,0,Je.data):Vt("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):mt?rt&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+gt,ie,0,0,Je.width,Je.height,st,at,Je.data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+gt,ie,ut,Je.width,Je.height,0,st,at,Je.data)}}}else{if(It=_.mipmaps,mt&&Bt){It.length>0&&te++;let gt=Xt(P[0]);e.texStorage2D(n.TEXTURE_CUBE_MAP,te,ut,gt.width,gt.height)}for(let gt=0;gt<6;gt++)if(wt){mt?rt&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+gt,0,0,0,P[gt].width,P[gt].height,st,at,P[gt].data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+gt,0,ut,P[gt].width,P[gt].height,0,st,at,P[gt].data);for(let ie=0;ie<It.length;ie++){let Tn=It[ie].image[gt].image;mt?rt&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+gt,ie+1,0,0,Tn.width,Tn.height,st,at,Tn.data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+gt,ie+1,ut,Tn.width,Tn.height,0,st,at,Tn.data)}}else{mt?rt&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+gt,0,0,0,st,at,P[gt]):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+gt,0,ut,st,at,P[gt]);for(let ie=0;ie<It.length;ie++){let Je=It[ie];mt?rt&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+gt,ie+1,0,0,st,at,Je.image[gt]):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+gt,ie+1,ut,st,at,Je.image[gt])}}}A(_)&&_.mipmapsAutoUpdate===!0&&M(n.TEXTURE_CUBE_MAP),ot.__version=tt.version,_.onUpdate&&_.onUpdate(_)}R.__version=_.version}function ke(R,_,z,nt,tt,ot){let ht=r.convert(z.format,z.colorSpace),J=r.convert(z.type),Z=T(z.internalFormat,ht,J,z.normalized,z.colorSpace),lt=i.get(_),wt=i.get(z);if(wt.__renderTarget=_,!lt.__hasExternalTextures){let P=Math.max(1,_.width>>ot),K=Math.max(1,_.height>>ot);tt===n.TEXTURE_3D||tt===n.TEXTURE_2D_ARRAY?e.texImage3D(tt,ot,Z,P,K,_.depth,0,ht,J,null):e.texImage2D(tt,ot,Z,P,K,0,ht,J,null)}e.bindFramebuffer(n.FRAMEBUFFER,R),ct(_)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,nt,tt,wt.__webglTexture,0,Fe(_)):(tt===n.TEXTURE_2D||tt>=n.TEXTURE_CUBE_MAP_POSITIVE_X&&tt<=n.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&n.framebufferTexture2D(n.FRAMEBUFFER,nt,tt,wt.__webglTexture,ot),e.bindFramebuffer(n.FRAMEBUFFER,null)}function wn(R,_,z){if(n.bindRenderbuffer(n.RENDERBUFFER,R),_.depthBuffer){let nt=_.depthTexture,tt=nt&&nt.isDepthTexture?nt.type:null,ot=b(_.stencilBuffer,tt),ht=_.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;ct(_)?o.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,Fe(_),ot,_.width,_.height):z?n.renderbufferStorageMultisample(n.RENDERBUFFER,Fe(_),ot,_.width,_.height):n.renderbufferStorage(n.RENDERBUFFER,ot,_.width,_.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,ht,n.RENDERBUFFER,R)}else{let nt=_.textures;for(let tt=0;tt<nt.length;tt++){let ot=nt[tt],ht=r.convert(ot.format,ot.colorSpace),J=r.convert(ot.type),Z=T(ot.internalFormat,ht,J,ot.normalized,ot.colorSpace);ct(_)?o.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,Fe(_),Z,_.width,_.height):z?n.renderbufferStorageMultisample(n.RENDERBUFFER,Fe(_),Z,_.width,_.height):n.renderbufferStorage(n.RENDERBUFFER,Z,_.width,_.height)}}n.bindRenderbuffer(n.RENDERBUFFER,null)}function di(R,_,z){let nt=_.isWebGLCubeRenderTarget===!0;if(e.bindFramebuffer(n.FRAMEBUFFER,R),!(_.depthTexture&&_.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let tt=i.get(_.depthTexture);tt.__renderTarget=_;let ot=nt?_.depthTexture.image[0]:_.depthTexture.image;(!tt.__webglTexture||ot.width!==_.width||ot.height!==_.height)&&(ot.width=_.width,ot.height=_.height,_.depthTexture.needsUpdate=!0),nt?xt(_.depthTexture,0):vt(_.depthTexture,0);let ht=tt.__webglTexture,J=Fe(_),Z=nt?n.TEXTURE_CUBE_MAP_POSITIVE_X+z:n.TEXTURE_2D,lt=_.depthTexture.format===Qn?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;if(_.depthTexture.format===Xn)ct(_)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,lt,Z,ht,0,J):n.framebufferTexture2D(n.FRAMEBUFFER,lt,Z,ht,0);else if(_.depthTexture.format===Qn)ct(_)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,lt,Z,ht,0,J):n.framebufferTexture2D(n.FRAMEBUFFER,lt,Z,ht,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function Xi(R){let _=i.get(R),z=R.isWebGLCubeRenderTarget===!0;if(_.__boundDepthTexture!==R.depthTexture){let nt=R.depthTexture;if(_.__depthDisposeCallback&&_.__depthDisposeCallback(),nt){let tt=()=>{delete _.__boundDepthTexture,delete _.__depthDisposeCallback,nt.removeEventListener("dispose",tt)};nt.addEventListener("dispose",tt),_.__depthDisposeCallback=tt}_.__boundDepthTexture=nt}if(R.depthTexture&&!_.__autoAllocateDepthBuffer)if(z)for(let nt=0;nt<6;nt++)di(_.__webglFramebuffer[nt],R,nt);else R.texture.mipmaps.length>0?di(_.__webglFramebuffer[0],R,0):di(_.__webglFramebuffer,R,0);else if(z){_.__webglDepthbuffer=[];for(let nt=0;nt<6;nt++)if(e.bindFramebuffer(n.FRAMEBUFFER,_.__webglFramebuffer[nt]),_.__webglDepthbuffer[nt]===void 0)_.__webglDepthbuffer[nt]=n.createRenderbuffer(),wn(_.__webglDepthbuffer[nt],R,!1);else{let tt=R.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,ot=_.__webglDepthbuffer[nt];n.bindRenderbuffer(n.RENDERBUFFER,ot),n.framebufferRenderbuffer(n.FRAMEBUFFER,tt,n.RENDERBUFFER,ot)}}else if(R.texture.mipmaps.length>0?e.bindFramebuffer(n.FRAMEBUFFER,_.__webglFramebuffer[0]):e.bindFramebuffer(n.FRAMEBUFFER,_.__webglFramebuffer),_.__webglDepthbuffer===void 0)_.__webglDepthbuffer=n.createRenderbuffer(),wn(_.__webglDepthbuffer,R,!1);else{let tt=R.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,ot=_.__webglDepthbuffer;n.bindRenderbuffer(n.RENDERBUFFER,ot),n.framebufferRenderbuffer(n.FRAMEBUFFER,tt,n.RENDERBUFFER,ot)}e.bindFramebuffer(n.FRAMEBUFFER,null)}function cn(R,_,z){let nt=i.get(R);_!==void 0&&ke(nt.__webglFramebuffer,R,R.texture,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,0),z!==void 0&&Xi(R)}function hn(R){let _=R.texture,z=i.get(R),nt=i.get(_);R.addEventListener("dispose",O),D(R);let tt=R.textures,ot=R.isWebGLCubeRenderTarget===!0,ht=tt.length>1;if(ht||(nt.__webglTexture===void 0&&(nt.__webglTexture=n.createTexture()),nt.__version=_.version,a.memory.textures++),ot){z.__webglFramebuffer=[];for(let J=0;J<6;J++)if(_.mipmaps.length>0){z.__webglFramebuffer[J]=[];for(let Z=0;Z<_.mipmaps.length;Z++)z.__webglFramebuffer[J][Z]=n.createFramebuffer()}else z.__webglFramebuffer[J]=n.createFramebuffer()}else{if(_.mipmaps.length>0){z.__webglFramebuffer=[];for(let J=0;J<_.mipmaps.length;J++)z.__webglFramebuffer[J]=n.createFramebuffer()}else z.__webglFramebuffer=n.createFramebuffer();if(ht)for(let J=0,Z=tt.length;J<Z;J++){let lt=i.get(tt[J]);lt.__webglTexture===void 0&&(lt.__webglTexture=n.createTexture(),a.memory.textures++)}if(R.samples>0&&ct(R)===!1){z.__webglMultisampledFramebuffer=n.createFramebuffer(),z.__webglColorRenderbuffer=[],e.bindFramebuffer(n.FRAMEBUFFER,z.__webglMultisampledFramebuffer);for(let J=0;J<tt.length;J++){let Z=tt[J];z.__webglColorRenderbuffer[J]=n.createRenderbuffer(),n.bindRenderbuffer(n.RENDERBUFFER,z.__webglColorRenderbuffer[J]);let lt=r.convert(Z.format,Z.colorSpace),wt=r.convert(Z.type),P=T(Z.internalFormat,lt,wt,Z.normalized,Z.colorSpace,R.isXRRenderTarget===!0),K=Fe(R);n.renderbufferStorageMultisample(n.RENDERBUFFER,K,P,R.width,R.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+J,n.RENDERBUFFER,z.__webglColorRenderbuffer[J])}n.bindRenderbuffer(n.RENDERBUFFER,null),R.depthBuffer&&(z.__webglDepthRenderbuffer=n.createRenderbuffer(),wn(z.__webglDepthRenderbuffer,R,!0)),e.bindFramebuffer(n.FRAMEBUFFER,null)}}if(ot){e.bindTexture(n.TEXTURE_CUBE_MAP,nt.__webglTexture),Me(n.TEXTURE_CUBE_MAP,_);for(let J=0;J<6;J++)if(_.mipmaps.length>0)for(let Z=0;Z<_.mipmaps.length;Z++)ke(z.__webglFramebuffer[J][Z],R,_,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+J,Z);else ke(z.__webglFramebuffer[J],R,_,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+J,0);A(_)?M(n.TEXTURE_CUBE_MAP):_.mipmaps.length>0&&n.texParameteri(n.TEXTURE_CUBE_MAP,n.TEXTURE_MAX_LEVEL,_.mipmaps.length-1),e.unbindTexture()}else if(ht){for(let J=0,Z=tt.length;J<Z;J++){let lt=tt[J],wt=i.get(lt),P=n.TEXTURE_2D;(R.isWebGL3DRenderTarget||R.isWebGLArrayRenderTarget)&&(P=R.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),e.bindTexture(P,wt.__webglTexture),Me(P,lt),ke(z.__webglFramebuffer,R,lt,n.COLOR_ATTACHMENT0+J,P,0),A(lt)&&M(P)}e.unbindTexture()}else{let J=n.TEXTURE_2D;if((R.isWebGL3DRenderTarget||R.isWebGLArrayRenderTarget)&&(J=R.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),e.bindTexture(J,nt.__webglTexture),Me(J,_),_.mipmaps.length>0)for(let Z=0;Z<_.mipmaps.length;Z++)ke(z.__webglFramebuffer[Z],R,_,n.COLOR_ATTACHMENT0,J,Z);else ke(z.__webglFramebuffer,R,_,n.COLOR_ATTACHMENT0,J,0);A(_)?M(J):_.mipmaps.length>0&&n.texParameteri(J,n.TEXTURE_MAX_LEVEL,_.mipmaps.length-1),e.unbindTexture()}R.depthBuffer&&Xi(R)}function N(R){let _=R.textures;for(let z=0,nt=_.length;z<nt;z++){let tt=_[z];if(A(tt)&&tt.mipmapsAutoUpdate===!0){let ot=E(R),ht=i.get(tt).__webglTexture;e.bindTexture(ot,ht),M(ot),e.unbindTexture()}}}let fn=[];function Ne(R){if(R.samples>0){if(ct(R)===!1){let _=R.textures,z=R.width,nt=R.height,tt=n.COLOR_BUFFER_BIT,ot=R.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,ht=i.get(R),J=_.length>1;if(J)for(let lt=0;lt<_.length;lt++)e.bindFramebuffer(n.FRAMEBUFFER,ht.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+lt,n.RENDERBUFFER,null),e.bindFramebuffer(n.FRAMEBUFFER,ht.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+lt,n.TEXTURE_2D,null,0);e.bindFramebuffer(n.READ_FRAMEBUFFER,ht.__webglMultisampledFramebuffer),R.texture.mipmaps.length>0?e.bindFramebuffer(n.DRAW_FRAMEBUFFER,ht.__webglFramebuffer[0]):e.bindFramebuffer(n.DRAW_FRAMEBUFFER,ht.__webglFramebuffer);for(let lt=0;lt<_.length;lt++){if(R.resolveDepthBuffer&&(R.depthBuffer&&(tt|=n.DEPTH_BUFFER_BIT),R.stencilBuffer&&R.resolveStencilBuffer&&(tt|=n.STENCIL_BUFFER_BIT)),J){n.framebufferRenderbuffer(n.READ_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.RENDERBUFFER,ht.__webglColorRenderbuffer[lt]);let wt=i.get(_[lt]).__webglTexture;n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,wt,0)}n.blitFramebuffer(0,0,z,nt,0,0,z,nt,tt,n.NEAREST),l===!0&&(fn.length=0,fn.push(n.COLOR_ATTACHMENT0+lt),R.depthBuffer&&R.storeMultisampledDepthBuffer===!1&&fn.push(ot),n.invalidateFramebuffer(n.READ_FRAMEBUFFER,fn))}if(e.bindFramebuffer(n.READ_FRAMEBUFFER,null),e.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),J)for(let lt=0;lt<_.length;lt++){e.bindFramebuffer(n.FRAMEBUFFER,ht.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+lt,n.RENDERBUFFER,ht.__webglColorRenderbuffer[lt]);let wt=i.get(_[lt]).__webglTexture;e.bindFramebuffer(n.FRAMEBUFFER,ht.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+lt,n.TEXTURE_2D,wt,0)}e.bindFramebuffer(n.DRAW_FRAMEBUFFER,ht.__webglMultisampledFramebuffer)}else if(R.depthBuffer&&R.storeMultisampledDepthBuffer===!1&&l){let _=R.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,[_])}}}function Fe(R){return Math.min(s.maxSamples,R.samples)}function ct(R){let _=i.get(R);return R.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&_.__useRenderToTexture!==!1}function $e(R){let _=a.render.frame;h.get(R)!==_&&(h.set(R,_),R.update())}function zt(R,_){let z=R.colorSpace,nt=R.format,tt=R.type;return R.isCompressedTexture===!0||R.isVideoTexture===!0||z!==us&&z!==Si&&(he.getTransfer(z)===xe?(nt!==kn||tt!==$i)&&Vt("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):Gt("WebGLTextures: Unsupported texture color space:",z)),_}function Xt(R){return typeof HTMLImageElement<"u"&&R instanceof HTMLImageElement?(c.width=R.naturalWidth||R.width,c.height=R.naturalHeight||R.height):typeof VideoFrame<"u"&&R instanceof VideoFrame?(c.width=R.displayWidth,c.height=R.displayHeight):(c.width=R.width,c.height=R.height),c}this.allocateTextureUnit=oe,this.resetTextureUnits=it,this.getTextureUnits=yt,this.setTextureUnits=St,this.setTexture2D=vt,this.setTexture2DArray=Tt,this.setTexture3D=Ut,this.setTextureCube=xt,this.rebindTextures=cn,this.setupRenderTarget=hn,this.updateRenderTargetMipmap=N,this.updateMultisampleRenderTarget=Ne,this.setupDepthRenderbuffer=Xi,this.setupFrameBufferTexture=ke,this.useMultisampledRTT=ct,this.dispose=V}function gv(n,t){function e(i,s=Si){let r,a=he.getTransfer(s);if(i===$i)return n.UNSIGNED_BYTE;if(i===Tl)return n.UNSIGNED_SHORT_4_4_4_4;if(i===El)return n.UNSIGNED_SHORT_5_5_5_1;if(i===Hh)return n.UNSIGNED_INT_5_9_9_9_REV;if(i===Vh)return n.UNSIGNED_INT_10F_11F_11F_REV;if(i===Bh)return n.BYTE;if(i===Gh)return n.SHORT;if(i===Br)return n.UNSIGNED_SHORT;if(i===wl)return n.INT;if(i===Qi)return n.UNSIGNED_INT;if(i===tn)return n.FLOAT;if(i===Dn)return n.HALF_FLOAT;if(i===Wh)return n.ALPHA;if(i===qh)return n.RGB;if(i===kn)return n.RGBA;if(i===Xn)return n.DEPTH_COMPONENT;if(i===Qn)return n.DEPTH_STENCIL;if(i===Al)return n.RED;if(i===Rl)return n.RED_INTEGER;if(i===Is)return n.RG;if(i===Cl)return n.RG_INTEGER;if(i===Pl)return n.RGBA_INTEGER;if(i===Ba||i===Ga||i===Ha||i===Va)if(a===xe)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(i===Ba)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===Ga)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===Ha)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===Va)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(i===Ba)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===Ga)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===Ha)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===Va)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===Il||i===Ll||i===Dl||i===kl)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(i===Il)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===Ll)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===Dl)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===kl)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===Nl||i===Fl||i===Ul||i===Ol||i===zl||i===Wa||i===Bl)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(i===Nl||i===Fl)return a===xe?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(i===Ul)return a===xe?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(i===Ol)return r.COMPRESSED_R11_EAC;if(i===zl)return r.COMPRESSED_SIGNED_R11_EAC;if(i===Wa)return r.COMPRESSED_RG11_EAC;if(i===Bl)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(i===Gl||i===Hl||i===Vl||i===Wl||i===ql||i===Xl||i===jl||i===Kl||i===Yl||i===Jl||i===Zl||i===$l||i===Ql||i===tc)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(i===Gl)return a===xe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===Hl)return a===xe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===Vl)return a===xe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===Wl)return a===xe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===ql)return a===xe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===Xl)return a===xe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===jl)return a===xe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===Kl)return a===xe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===Yl)return a===xe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===Jl)return a===xe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===Zl)return a===xe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===$l)return a===xe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===Ql)return a===xe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===tc)return a===xe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===ec||i===ic||i===nc)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(i===ec)return a===xe?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===ic)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===nc)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===sc||i===rc||i===qa||i===ac)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(i===sc)return r.COMPRESSED_RED_RGTC1_EXT;if(i===rc)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===qa)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===ac)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===rr?n.UNSIGNED_INT_24_8:n[i]!==void 0?n[i]:null}return{convert:e}}var bv=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,vv=`
uniform sampler2DArray depthColor;
uniform float depthWidth;
uniform float depthHeight;

void main() {

	vec2 coord = vec2( gl_FragCoord.x / depthWidth, gl_FragCoord.y / depthHeight );

	if ( coord.x >= 1.0 ) {

		gl_FragDepth = texture( depthColor, vec3( coord.x - 1.0, coord.y, 1 ) ).r;

	} else {

		gl_FragDepth = texture( depthColor, vec3( coord.x, coord.y, 0 ) ).r;

	}

}`,gf=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e){if(this.texture===null){let i=new Ia(t.texture);(t.depthNear!==e.depthNear||t.depthFar!==e.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=i}}getMesh(t){if(this.texture!==null&&this.mesh===null){let e=t.cameras[0].viewport,i=new ti({vertexShader:bv,fragmentShader:vv,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new qe(new ir(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},bf=class extends jn{constructor(t,e){super();let i=this,s=null,r=1,a=null,o="local-floor",l=1,c=null,h=null,f=null,d=null,u=null,p=null,v=typeof XRWebGLBinding<"u",g=new gf,m={},x=e.getContextAttributes(),A=null,M=null,E=[],T=[],b=new ne,w=null,D=null,C=new Pi;C.viewport=new de;let F=new Pi;F.viewport=new de;let O=[C,F],k=new _l,G=null,V=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function($){let vt=E[$];return vt===void 0&&(vt=new kr,E[$]=vt),vt.getTargetRaySpace()},this.getControllerGrip=function($){let vt=E[$];return vt===void 0&&(vt=new kr,E[$]=vt),vt.getGripSpace()},this.getHand=function($){let vt=E[$];return vt===void 0&&(vt=new kr,E[$]=vt),vt.getHandSpace()};function Q($){let vt=T.indexOf($.inputSource);if(vt===-1)return;let Tt=E[vt];Tt!==void 0&&(Tt.update($.inputSource,$.frame,c||a),Tt.dispatchEvent({type:$.type,data:$.inputSource}))}function q(){s.removeEventListener("select",Q),s.removeEventListener("selectstart",Q),s.removeEventListener("selectend",Q),s.removeEventListener("squeeze",Q),s.removeEventListener("squeezestart",Q),s.removeEventListener("squeezeend",Q),s.removeEventListener("end",q),s.removeEventListener("inputsourceschange",et);for(let $=0;$<E.length;$++){let vt=T[$];vt!==null&&(T[$]=null,E[$].disconnect(vt))}G=null,V=null,g.reset();for(let $ in m)delete m[$];if(t.setRenderTarget(A),u=null,d=null,f=null,s=null,M=null,oe.stop(),i.isPresenting=!1,t.setPixelRatio(w),t.setSize(b.width,b.height,!1),D!==null){let $=D.camera;$.fov=D.fov,$.zoom=D.zoom,$.updateProjectionMatrix(),D=null}i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function($){r=$,i.isPresenting===!0&&Vt("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function($){o=$,i.isPresenting===!0&&Vt("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function($){c=$},this.getBaseLayer=function(){return d!==null?d:u},this.getBinding=function(){return f===null&&v&&(f=new XRWebGLBinding(s,e)),f},this.getFrame=function(){return p},this.getSession=function(){return s},this.setSession=async function($){if(s=$,s!==null){if(A=t.getRenderTarget(),s.addEventListener("select",Q),s.addEventListener("selectstart",Q),s.addEventListener("selectend",Q),s.addEventListener("squeeze",Q),s.addEventListener("squeezestart",Q),s.addEventListener("squeezeend",Q),s.addEventListener("end",q),s.addEventListener("inputsourceschange",et),x.xrCompatible!==!0&&await e.makeXRCompatible(),w=t.getPixelRatio(),t.getSize(b),v&&"createProjectionLayer"in XRWebGLBinding.prototype){let Tt=null,Ut=null,xt=null;x.depth&&(xt=x.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,Tt=x.stencil?Qn:Xn,Ut=x.stencil?rr:Qi);let Kt={colorFormat:e.RGBA8,depthFormat:xt,scaleFactor:r};f=this.getBinding(),d=f.createProjectionLayer(Kt),s.updateRenderState({layers:[d]}),t.setPixelRatio(1),t.setSize(d.textureWidth,d.textureHeight,!1),M=new Di(d.textureWidth,d.textureHeight,{format:kn,type:$i,depthTexture:new Ln(d.textureWidth,d.textureHeight,Ut,void 0,void 0,void 0,void 0,void 0,void 0,Tt),stencilBuffer:x.stencil,colorSpace:t.outputColorSpace,samples:x.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1,storeMultisampledDepthBuffer:d.ignoreDepthValues===!1,storeMultisampledStencilBuffer:d.ignoreDepthValues===!1})}else{let Tt={antialias:x.antialias,alpha:!0,depth:x.depth,stencil:x.stencil,framebufferScaleFactor:r};u=new XRWebGLLayer(s,e,Tt),s.updateRenderState({baseLayer:u}),t.setPixelRatio(1),t.setSize(u.framebufferWidth,u.framebufferHeight,!1),M=new Di(u.framebufferWidth,u.framebufferHeight,{format:kn,type:$i,colorSpace:t.outputColorSpace,stencilBuffer:x.stencil,resolveDepthBuffer:u.ignoreDepthValues===!1,resolveStencilBuffer:u.ignoreDepthValues===!1,storeMultisampledDepthBuffer:u.ignoreDepthValues===!1,storeMultisampledStencilBuffer:u.ignoreDepthValues===!1})}M.isXRRenderTarget=!0,this.setFoveation(l),c=null,a=await s.requestReferenceSpace(o),oe.setContext(s),oe.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return g.getDepthTexture()};function et($){for(let vt=0;vt<$.removed.length;vt++){let Tt=$.removed[vt],Ut=T.indexOf(Tt);Ut>=0&&(T[Ut]=null,E[Ut].disconnect(Tt))}for(let vt=0;vt<$.added.length;vt++){let Tt=$.added[vt],Ut=T.indexOf(Tt);if(Ut===-1){for(let Kt=0;Kt<E.length;Kt++)if(Kt>=T.length){T.push(Tt),Ut=Kt;break}else if(T[Kt]===null){T[Kt]=Tt,Ut=Kt;break}if(Ut===-1)break}let xt=E[Ut];xt&&xt.connect(Tt)}}function j($,vt){vt===null?$.matrixWorld.copy($.matrix):$.matrixWorld.multiplyMatrices(vt.matrixWorld,$.matrix),$.matrixWorldInverse.copy($.matrixWorld).invert()}this.updateCamera=function($){if(s===null)return;let vt=$.near,Tt=$.far;g.texture!==null&&(g.depthNear>0&&(vt=g.depthNear),g.depthFar>0&&(Tt=g.depthFar)),k.near=F.near=C.near=vt,k.far=F.far=C.far=Tt,(G!==k.near||V!==k.far)&&(s.updateRenderState({depthNear:k.near,depthFar:k.far}),G=k.near,V=k.far),k.layers.mask=$.layers.mask|6,C.layers.mask=k.layers.mask&-5,F.layers.mask=k.layers.mask&-3;let Ut=$.parent,xt=k.cameras;j(k,Ut);for(let Kt=0;Kt<xt.length;Kt++)j(xt[Kt],Ut);k.projectionMatrix.copy(C.projectionMatrix),k.projectionMatrixInverse.copy(C.projectionMatrixInverse),D===null&&$.isPerspectiveCamera&&(D={camera:$,fov:$.fov,zoom:$.zoom}),it($,k,Ut)};function it($,vt,Tt){Tt===null?$.matrix.copy(vt.matrixWorld):($.matrix.copy(Tt.matrixWorld),$.matrix.invert(),$.matrix.multiply(vt.matrixWorld)),$.matrix.decompose($.position,$.quaternion,$.scale),$.updateMatrixWorld(!0),$.projectionMatrix.copy(vt.projectionMatrix),$.projectionMatrixInverse.copy(vt.projectionMatrixInverse),$.isPerspectiveCamera&&($.fov=tl*2*Math.atan(1/$.projectionMatrix.elements[5]),$.zoom=1)}this.getCamera=function(){return k},this.getFoveation=function(){if(!(d===null&&u===null))return l},this.setFoveation=function($){l=$,d!==null&&(d.fixedFoveation=$),u!==null&&u.fixedFoveation!==void 0&&(u.fixedFoveation=$)},this.hasDepthSensing=function(){return g.texture!==null},this.getDepthSensingMesh=function(){return g.getMesh(k)},this.getCameraTexture=function($){return m[$]};let yt=null;function St($,vt){if(h=vt.getViewerPose(c||a),p=vt,h!==null){let Tt=h.views;u!==null&&(t.setRenderTargetFramebuffer(M,u.framebuffer),t.setRenderTarget(M));let Ut=!1;Tt.length!==k.cameras.length&&(k.cameras.length=0,Ut=!0);for(let Ot=0;Ot<Tt.length;Ot++){let Me=Tt[Ot],De=null;if(u!==null)De=u.getViewport(Me);else{let fi=f.getViewSubImage(d,Me);De=fi.viewport,Ot===0&&(t.setRenderTargetTextures(M,fi.colorTexture,fi.depthStencilTexture),t.setRenderTarget(M))}let le=O[Ot];le===void 0&&(le=new Pi,le.layers.enable(Ot),le.viewport=new de,O[Ot]=le),le.matrix.fromArray(Me.transform.matrix),le.matrix.decompose(le.position,le.quaternion,le.scale),le.projectionMatrix.fromArray(Me.projectionMatrix),le.projectionMatrixInverse.copy(le.projectionMatrix).invert(),le.viewport.set(De.x,De.y,De.width,De.height),Ot===0&&(k.matrix.copy(le.matrix),k.matrix.decompose(k.position,k.quaternion,k.scale)),Ut===!0&&k.cameras.push(le)}let xt=s.enabledFeatures;if(xt&&xt.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&v){f=i.getBinding();let Ot=f.getDepthInformation(Tt[0]);Ot&&Ot.isValid&&Ot.texture&&g.init(Ot,s.renderState)}if(xt&&xt.includes("camera-access")&&v){t.state.unbindTexture(),f=i.getBinding();for(let Ot=0;Ot<Tt.length;Ot++){let Me=Tt[Ot].camera;if(Me){let De=m[Me];De||(De=new Ia,m[Me]=De);let le=f.getCameraImage(Me);De.sourceTexture=le}}}}for(let Tt=0;Tt<E.length;Tt++){let Ut=T[Tt],xt=E[Tt];Ut!==null&&xt!==void 0&&xt.update(Ut,vt,c||a)}yt&&yt($,vt),vt.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:vt}),p=null}let oe=new Uu;oe.setAnimationLoop(St),this.setAnimationLoop=function($){yt=$},this.dispose=function(){}}},xv=new Yt,ju=new Wt;ju.set(-1,0,0,0,1,0,0,0,1);function _v(n,t){function e(g,m){g.matrixAutoUpdate===!0&&g.updateMatrix(),m.value.copy(g.matrix)}function i(g,m){m.color.getRGB(g.fogColor.value,Zh(n)),m.isFog?(g.fogNear.value=m.near,g.fogFar.value=m.far):m.isFogExp2&&(g.fogDensity.value=m.density)}function s(g,m,x,A,M){m.isNodeMaterial?m.uniformsNeedUpdate=!1:m.isMeshBasicMaterial?r(g,m):m.isMeshLambertMaterial?(r(g,m),m.envMap&&(g.envMapIntensity.value=m.envMapIntensity)):m.isMeshToonMaterial?(r(g,m),f(g,m)):m.isMeshPhongMaterial?(r(g,m),h(g,m),m.envMap&&(g.envMapIntensity.value=m.envMapIntensity)):m.isMeshStandardMaterial?(r(g,m),d(g,m),m.isMeshPhysicalMaterial&&u(g,m,M)):m.isMeshMatcapMaterial?(r(g,m),p(g,m)):m.isMeshDepthMaterial?r(g,m):m.isMeshDistanceMaterial?(r(g,m),v(g,m)):m.isMeshNormalMaterial?r(g,m):m.isLineBasicMaterial?(a(g,m),m.isLineDashedMaterial&&o(g,m)):m.isPointsMaterial?l(g,m,x,A):m.isSpriteMaterial?c(g,m):m.isShadowMaterial?(g.color.value.copy(m.color),g.opacity.value=m.opacity):m.isShaderMaterial&&(m.uniformsNeedUpdate=!1)}function r(g,m){g.opacity.value=m.opacity,m.color&&g.diffuse.value.copy(m.color),m.emissive&&g.emissive.value.copy(m.emissive).multiplyScalar(m.emissiveIntensity),m.map&&(g.map.value=m.map,e(m.map,g.mapTransform)),m.alphaMap&&(g.alphaMap.value=m.alphaMap,e(m.alphaMap,g.alphaMapTransform)),m.bumpMap&&(g.bumpMap.value=m.bumpMap,e(m.bumpMap,g.bumpMapTransform),g.bumpScale.value=m.bumpScale,m.side===li&&(g.bumpScale.value*=-1)),m.normalMap&&(g.normalMap.value=m.normalMap,e(m.normalMap,g.normalMapTransform),g.normalScale.value.copy(m.normalScale),m.side===li&&g.normalScale.value.negate()),m.displacementMap&&(g.displacementMap.value=m.displacementMap,e(m.displacementMap,g.displacementMapTransform),g.displacementScale.value=m.displacementScale,g.displacementBias.value=m.displacementBias),m.emissiveMap&&(g.emissiveMap.value=m.emissiveMap,e(m.emissiveMap,g.emissiveMapTransform)),m.specularMap&&(g.specularMap.value=m.specularMap,e(m.specularMap,g.specularMapTransform)),m.alphaTest>0&&(g.alphaTest.value=m.alphaTest);let x=t.get(m),A=x.envMap,M=x.envMapRotation;A&&(g.envMap.value=A,g.envMapRotation.value.setFromMatrix4(xv.makeRotationFromEuler(M)).transpose(),A.isCubeTexture&&A.isRenderTargetTexture===!1&&g.envMapRotation.value.premultiply(ju),g.reflectivity.value=m.reflectivity,g.ior.value=m.ior,g.refractionRatio.value=m.refractionRatio),m.lightMap&&(g.lightMap.value=m.lightMap,g.lightMapIntensity.value=m.lightMapIntensity,e(m.lightMap,g.lightMapTransform)),m.aoMap&&(g.aoMap.value=m.aoMap,g.aoMapIntensity.value=m.aoMapIntensity,e(m.aoMap,g.aoMapTransform))}function a(g,m){g.diffuse.value.copy(m.color),g.opacity.value=m.opacity,m.map&&(g.map.value=m.map,e(m.map,g.mapTransform))}function o(g,m){g.dashSize.value=m.dashSize,g.totalSize.value=m.dashSize+m.gapSize,g.scale.value=m.scale}function l(g,m,x,A){g.diffuse.value.copy(m.color),g.opacity.value=m.opacity,g.size.value=m.size*x,g.scale.value=A*.5,m.map&&(g.map.value=m.map,e(m.map,g.uvTransform)),m.alphaMap&&(g.alphaMap.value=m.alphaMap,e(m.alphaMap,g.alphaMapTransform)),m.alphaTest>0&&(g.alphaTest.value=m.alphaTest)}function c(g,m){g.diffuse.value.copy(m.color),g.opacity.value=m.opacity,g.rotation.value=m.rotation,m.map&&(g.map.value=m.map,e(m.map,g.mapTransform)),m.alphaMap&&(g.alphaMap.value=m.alphaMap,e(m.alphaMap,g.alphaMapTransform)),m.alphaTest>0&&(g.alphaTest.value=m.alphaTest)}function h(g,m){g.specular.value.copy(m.specular),g.shininess.value=Math.max(m.shininess,1e-4)}function f(g,m){m.gradientMap&&(g.gradientMap.value=m.gradientMap)}function d(g,m){g.metalness.value=m.metalness,m.metalnessMap&&(g.metalnessMap.value=m.metalnessMap,e(m.metalnessMap,g.metalnessMapTransform)),g.roughness.value=m.roughness,m.roughnessMap&&(g.roughnessMap.value=m.roughnessMap,e(m.roughnessMap,g.roughnessMapTransform)),m.envMap&&(g.envMapIntensity.value=m.envMapIntensity)}function u(g,m,x){g.ior.value=m.ior,m.diffuseRoughness>0&&(g.diffuseRoughness.value=m.diffuseRoughness,m.diffuseRoughnessMap&&(g.diffuseRoughnessMap.value=m.diffuseRoughnessMap,e(m.diffuseRoughnessMap,g.diffuseRoughnessMapTransform))),m.sheen>0&&(g.sheenColor.value.copy(m.sheenColor).multiplyScalar(m.sheen),g.sheenRoughness.value=m.sheenRoughness,m.sheenColorMap&&(g.sheenColorMap.value=m.sheenColorMap,e(m.sheenColorMap,g.sheenColorMapTransform)),m.sheenRoughnessMap&&(g.sheenRoughnessMap.value=m.sheenRoughnessMap,e(m.sheenRoughnessMap,g.sheenRoughnessMapTransform))),m.clearcoat>0&&(g.clearcoat.value=m.clearcoat,g.clearcoatRoughness.value=m.clearcoatRoughness,m.clearcoatMap&&(g.clearcoatMap.value=m.clearcoatMap,e(m.clearcoatMap,g.clearcoatMapTransform)),m.clearcoatRoughnessMap&&(g.clearcoatRoughnessMap.value=m.clearcoatRoughnessMap,e(m.clearcoatRoughnessMap,g.clearcoatRoughnessMapTransform)),m.clearcoatNormalMap&&(g.clearcoatNormalMap.value=m.clearcoatNormalMap,e(m.clearcoatNormalMap,g.clearcoatNormalMapTransform),g.clearcoatNormalScale.value.copy(m.clearcoatNormalScale),m.side===li&&g.clearcoatNormalScale.value.negate())),m.dispersion>0&&(g.dispersion.value=m.dispersion),m.retroreflectivity>0&&(g.retroreflectivity.value=m.retroreflectivity),m.iridescence>0&&(g.iridescence.value=m.iridescence,g.iridescenceIOR.value=m.iridescenceIOR,g.iridescenceThicknessMinimum.value=m.iridescenceThicknessMinimum,g.iridescenceThicknessMaximum.value=m.iridescenceThicknessMaximum,m.iridescenceMap&&(g.iridescenceMap.value=m.iridescenceMap,e(m.iridescenceMap,g.iridescenceMapTransform)),m.iridescenceThicknessMap&&(g.iridescenceThicknessMap.value=m.iridescenceThicknessMap,e(m.iridescenceThicknessMap,g.iridescenceThicknessMapTransform))),m.transmission>0&&(g.transmission.value=m.transmission,g.transmissionSamplerMap.value=x.texture,g.transmissionSamplerSize.value.set(x.width,x.height),m.transmissionMap&&(g.transmissionMap.value=m.transmissionMap,e(m.transmissionMap,g.transmissionMapTransform)),g.thickness.value=m.thickness,m.thicknessMap&&(g.thicknessMap.value=m.thicknessMap,e(m.thicknessMap,g.thicknessMapTransform)),g.attenuationDistance.value=m.attenuationDistance,g.attenuationColor.value.copy(m.attenuationColor)),m.anisotropy>0&&(g.anisotropyVector.value.set(m.anisotropy*Math.cos(m.anisotropyRotation),m.anisotropy*Math.sin(m.anisotropyRotation)),m.anisotropyMap&&(g.anisotropyMap.value=m.anisotropyMap,e(m.anisotropyMap,g.anisotropyMapTransform))),g.specularIntensity.value=m.specularIntensity,g.specularColor.value.copy(m.specularColor),m.specularColorMap&&(g.specularColorMap.value=m.specularColorMap,e(m.specularColorMap,g.specularColorMapTransform)),m.specularIntensityMap&&(g.specularIntensityMap.value=m.specularIntensityMap,e(m.specularIntensityMap,g.specularIntensityMapTransform))}function p(g,m){m.matcap&&(g.matcap.value=m.matcap)}function v(g,m){let x=t.get(m).light;g.referencePosition.value.setFromMatrixPosition(x.matrixWorld),g.nearDistance.value=x.shadow.camera.near,g.farDistance.value=x.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:s}}function yv(n,t,e,i){let s={},r={};function a(x,A){let M=A.program;i.uniformBlockBinding(x,M,s[x.id])}function o(x,A){let M=s[x.id];M===void 0&&(p(x),M=l(x),s[x.id]=M,x.addEventListener("dispose",g));let E=A.program;i.updateUBOMapping(x,E);let T=t.render.frame;r[x.id]!==T&&(c(x),r[x.id]=T)}function l(x){let A=n.createBuffer(),M=x.__size,E=x.usage;return n.bindBuffer(n.UNIFORM_BUFFER,A),n.bufferData(n.UNIFORM_BUFFER,M,E),n.bindBuffer(n.UNIFORM_BUFFER,null),A}function c(x){let A=s[x.id],M=x.uniforms,E=x.__cache;n.bindBuffer(n.UNIFORM_BUFFER,A);for(let T=0,b=M.length;T<b;T++){let w=M[T];if(Array.isArray(w))for(let D=0,C=w.length;D<C;D++)h(w[D],T,D,E);else h(w,T,0,E)}n.bindBuffer(n.UNIFORM_BUFFER,null)}function h(x,A,M,E){if(d(x,A,M,E)===!0){let T=x.__offset,b=x.value;if(Array.isArray(b)){let w=0;for(let D=0;D<b.length;D++){let C=b[D],F=v(C,!0);f(C,x.__data,w),w+=F.storage/Float32Array.BYTES_PER_ELEMENT}}else f(b,x.__data,0);n.bufferSubData(n.UNIFORM_BUFFER,T,x.__data)}}function f(x,A,M){typeof x=="number"||typeof x=="boolean"?A[M]=x:x.isMatrix3?(A[M]=x.elements[0],A[M+1]=x.elements[1],A[M+2]=x.elements[2],A[M+3]=0,A[M+4]=x.elements[3],A[M+5]=x.elements[4],A[M+6]=x.elements[5],A[M+7]=0,A[M+8]=x.elements[6],A[M+9]=x.elements[7],A[M+10]=x.elements[8],A[M+11]=0):ArrayBuffer.isView(x)?A.set(x.subarray(0,A.length-M),M):x.toArray(A,M)}function d(x,A,M,E){let T=x.value,b=A+"_"+M;if(Array.isArray(T)){E[b]===void 0&&(E[b]=[]);let w=E[b],D=!1;for(let C=0;C<T.length;C++)u(T[C],w,C)===!0&&(D=!0);return D}return u(T,E,b)}function u(x,A,M){if(A[M]===void 0)return typeof x=="number"||typeof x=="boolean"?A[M]=x:ArrayBuffer.isView(x)?A[M]=x.slice():A[M]=x.clone(),!0;{let E=A[M];if(typeof x=="number"||typeof x=="boolean"){if(E!==x)return A[M]=x,!0}else{if(ArrayBuffer.isView(x))return!0;if(E.equals(x)===!1)return E.copy(x),!0}}return!1}function p(x){let A=x.uniforms,M=0,E=16;for(let b=0,w=A.length;b<w;b++){let D=Array.isArray(A[b])?A[b]:[A[b]];for(let C=0,F=D.length;C<F;C++){let O=D[C],k=Array.isArray(O.value)?O.value:[O.value],G=Array.isArray(A[b])||Array.isArray(O.value),V=M;for(let q=0,et=k.length;q<et;q++){let j=k[q],it=v(j,G),yt=M%E,St=yt%it.boundary,oe=yt+St;M+=St,oe!==0&&E-oe<it.storage&&(M+=E-oe),q===0&&(V=M),M+=it.storage}let Q=O.type==="int"?Int32Array:O.type==="uint"?Uint32Array:Float32Array;O.__data=new Q((M-V)/Float32Array.BYTES_PER_ELEMENT),O.__offset=V}}let T=M%E;return T>0&&(M+=E-T),x.__size=M,x.__cache={},this}function v(x,A){let M={boundary:0,storage:0};return typeof x=="number"||typeof x=="boolean"?(M.boundary=4,M.storage=4):x.isVector2?(M.boundary=8,M.storage=8):x.isVector3||x.isColor?(M.boundary=16,M.storage=12):x.isVector4?(M.boundary=16,M.storage=16):x.isMatrix3?(M.boundary=16,M.storage=48):x.isMatrix4?(M.boundary=16,M.storage=64):x.isTexture?Vt("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(x)?(M.boundary=16,M.storage=x.byteLength):Vt("WebGLRenderer: Unsupported uniform value type.",x),A===!0&&(M.boundary=16,M.storage=Math.ceil(M.storage/16)*16),M}function g(x){let A=x.target;A.removeEventListener("dispose",g),n.deleteBuffer(s[A.id]),delete s[A.id],delete r[A.id]}function m(){for(let x in s)n.deleteBuffer(s[x]);s={},r={}}return{bind:a,update:o,dispose:m}}var Mv=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),ts=null;function Sv(){return ts===null&&(ts=new Ra(Mv,16,16,Is,Dn),ts.name="DFG_LUT",ts.minFilter=ui,ts.magFilter=ui,ts.wrapS=Vn,ts.wrapT=Vn,ts.generateMipmaps=!1,ts.needsUpdate=!0),ts}var pc=class{constructor(t={}){let{canvas:e=lu(),context:i=null,depth:s=!0,stencil:r=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:f=!1,reversedDepthBuffer:d=!1,outputBufferType:u=$i}=t;this.isWebGLRenderer=!0;let p;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");p=i.getContextAttributes().alpha}else p=a;let v=u,g=new Set([Pl,Cl,Rl]),m=new Set([$i,Qi,Br,rr,Tl,El]),x=new Uint32Array(4),A=new Int32Array(4),M={textures:[],min:[],max:[],resolution:[],intensity:[]},E=null,T=null,b=[],w=[],D=null;this.domElement=e,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=$n,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let C=this,F=!1,O=null,k=null,G=null,V=null;this._outputColorSpace=Yi;let Q=0,q=0,et=null,j=-1,it=null,yt=new de,St=new de,oe=null,$=new qt(0),vt=0,Tt=e.width,Ut=e.height,xt=1,Kt=null,Ye=null,Ot=new de(0,0,Tt,Ut),Me=new de(0,0,Tt,Ut),De=!1,le=new er,fi=new al,Ve=!1,ln=!1,ke=new Yt,wn=new U,di=new de,Xi={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},cn=!1;function hn(){return et===null?xt:1}let N=i;function fn(y,L){return e.getContext(y,L)}let Ne,Fe,ct,$e,zt,Xt,R,_,z,nt,tt,ot,ht,J,Z,lt,wt,P,K,st,at,ut,mt;try{let y={alpha:!0,depth:s,stencil:r,antialias:o,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:f};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${"188"}`),e.addEventListener("webglcontextlost",te,!1),e.addEventListener("webglcontextrestored",It,!1),e.addEventListener("webglcontextcreationerror",gt,!1),N===null){let L="webgl2";if(N=fn(L,y),N===null)throw fn(L)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}Bt()}catch(y){throw e.removeEventListener("webglcontextlost",te,!1),e.removeEventListener("webglcontextrestored",It,!1),e.removeEventListener("webglcontextcreationerror",gt,!1),Gt("WebGLRenderer: "+y.message),y}function Bt(){Ne=new k1(N),Ne.init(),at=new gv(N,Ne),Fe=new S1(N,Ne,t,at),ct=new pv(N,Ne),Fe.reversedDepthBuffer&&d&&ct.buffers.depth.setReversed(!0),k=N.createFramebuffer(),G=N.createFramebuffer(),V=N.createFramebuffer(),$e=new U1(N),zt=new tv,Xt=new mv(N,Ne,ct,zt,Fe,at,$e),R=new D1(C),_=new Fp(N),ut=new y1(N,_),z=new N1(N,_,$e,ut),nt=new z1(N,z,_,ut,$e),P=new O1(N,Fe,Xt),Z=new w1(zt),tt=new Qb(C,R,Ne,Fe,ut,Z),ot=new _v(C,zt),ht=new iv,J=new lv(Ne),wt=new _1(C,R,ct,nt,p,l),lt=new uv(C,nt,Fe),mt=new yv(N,$e,Fe,ct),K=new M1(N,Ne,$e),st=new F1(N,Ne,$e),$e.programs=tt.programs,C.capabilities=Fe,C.extensions=Ne,C.properties=zt,C.renderLists=ht,C.shadowMap=lt,C.state=ct,C.info=$e}v!==$i&&(D=new G1(v,e.width,e.height,o,s,r));let rt=new bf(C,N);this.xr=rt,this.getContext=function(){return N},this.getContextAttributes=function(){return N.getContextAttributes()},this.forceContextLoss=function(){let y=Ne.get("WEBGL_lose_context");y&&y.loseContext()},this.forceContextRestore=function(){let y=Ne.get("WEBGL_lose_context");y&&y.restoreContext()},this.getPixelRatio=function(){return xt},this.setPixelRatio=function(y){y===void 0||y===xt||(xt=y,this.setSize(Tt,Ut,!1))},this.getSize=function(y){return y.set(Tt,Ut)},this.setSize=function(y,L,W=!0){if(rt.isPresenting){Vt("WebGLRenderer: Can't change size while VR device is presenting.");return}Tt=y,Ut=L,e.width=Math.floor(y*xt),e.height=Math.floor(L*xt),W===!0&&(e.style.width=y+"px",e.style.height=L+"px"),D!==null&&D.setSize(e.width,e.height),this.setViewport(0,0,y,L)},this.getDrawingBufferSize=function(y){return y.set(Tt*xt,Ut*xt).floor()},this.setDrawingBufferSize=function(y,L,W){Tt=y,Ut=L,xt=W,e.width=Math.floor(y*W),e.height=Math.floor(L*W),D!==null&&D.setSize(e.width,e.height),this.setViewport(0,0,y,L)},this.setEffects=function(y){if(v===$i){Gt("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(y){for(let L=0;L<y.length;L++)if(y[L].isOutputPass===!0){Vt("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}D.setEffects(y||[])},this.getCurrentViewport=function(y){return y.copy(yt)},this.getViewport=function(y){return y.copy(Ot)},this.setViewport=function(y,L,W,B){y.isVector4?Ot.set(y.x,y.y,y.z,y.w):Ot.set(y,L,W,B),ct.viewport(yt.copy(Ot).multiplyScalar(hn()).round())},this.getScissor=function(y){return y.copy(Me)},this.setScissor=function(y,L,W,B){y.isVector4?Me.set(y.x,y.y,y.z,y.w):Me.set(y,L,W,B),ct.scissor(St.copy(Me).multiplyScalar(hn()).round())},this.getScissorTest=function(){return De},this.setScissorTest=function(y){ct.setScissorTest(De=y)},this.setOpaqueSort=function(y){Kt=y},this.setTransparentSort=function(y){Ye=y},this.getClearColor=function(y){return y.copy(wt.getClearColor())},this.setClearColor=function(){wt.setClearColor(...arguments)},this.getClearAlpha=function(){return wt.getClearAlpha()},this.setClearAlpha=function(){wt.setClearAlpha(...arguments)},this.clear=function(y=!0,L=!0,W=!0){let B=0;if(y){let H=!1;if(et!==null){let ft=et.texture.format;H=g.has(ft)}if(H){let ft=et.texture.type,Et=m.has(ft),dt=wt.getClearColor(),_t=wt.getClearAlpha(),kt=dt.r,Ht=dt.g,ce=dt.b;Et?(x[0]=kt,x[1]=Ht,x[2]=ce,x[3]=_t,N.clearBufferuiv(N.COLOR,0,x)):(A[0]=kt,A[1]=Ht,A[2]=ce,A[3]=_t,N.clearBufferiv(N.COLOR,0,A))}else B|=N.COLOR_BUFFER_BIT}L&&(B|=N.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),W&&(B|=N.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),B!==0&&N.clear(B)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(y){y.setRenderer(this),O=y},this.dispose=function(){e.removeEventListener("webglcontextlost",te,!1),e.removeEventListener("webglcontextrestored",It,!1),e.removeEventListener("webglcontextcreationerror",gt,!1),D!==null&&D.dispose(),wt.dispose(),ht.dispose(),J.dispose(),Xt.dispose(),zt.dispose(),R.dispose(),nt.dispose(),z.dispose(),ut.dispose(),mt.dispose(),tt.dispose(),rt.dispose(),rt.removeEventListener("sessionstart",Yf),rt.removeEventListener("sessionend",Jf),Ws.stop()};function te(y){y.preventDefault(),Yh("WebGLRenderer: Context Lost."),F=!0}function It(){Yh("WebGLRenderer: Context Restored."),F=!1;let y=$e.autoReset,L=lt.enabled,W=lt.autoUpdate,B=lt.needsUpdate,H=lt.type;Bt(),$e.autoReset=y,lt.enabled=L,lt.autoUpdate=W,lt.needsUpdate=B,lt.type=H}function gt(y){Gt("WebGLRenderer: A WebGL context could not be created. Reason: ",y.statusMessage)}function ie(y){let L=y.target;L.removeEventListener("dispose",ie),Je(L)}function Je(y){Tn(y),zt.remove(y)}function Tn(y){let L=zt.get(y).programs;L!==void 0&&(L.forEach(function(W){tt.releaseProgram(W)}),(y.isShaderMaterial||y.isNodeMaterial)&&tt.releaseShaderCache(y))}this.renderBufferDirect=function(y,L,W,B,H,ft){L===null&&(L=Xi);let Et=H.isMesh&&H.matrixWorld.determinantAffine()<0,dt=X0(y,L,W,B,H);ct.setMaterial(B,Et);let _t=W.index,kt=1;if(B.wireframe===!0){if(_t=z.getWireframeAttribute(W),_t===void 0)return;kt=2}let Ht=W.drawRange,ce=W.attributes.position,Ct=Ht.start*kt,re=(Ht.start+Ht.count)*kt;ft!==null&&(Ct=Math.max(Ct,ft.start*kt),re=Math.min(re,(ft.start+ft.count)*kt)),_t!==null?(Ct=Math.max(Ct,0),re=Math.min(re,_t.count)):ce!=null&&(Ct=Math.max(Ct,0),re=Math.min(re,ce.count));let We=re-Ct;if(We<0||We===1/0)return;ut.setup(H,B,dt,W,_t);let Ae,Ee=K;if(_t!==null&&(Ae=_.get(_t),Ee=st,Ee.setIndex(Ae)),H.isMesh)B.wireframe===!0?(ct.setLineWidth(B.wireframeLinewidth*hn()),Ee.setMode(N.LINES)):Ee.setMode(N.TRIANGLES);else if(H.isLine){let xi=B.linewidth;xi===void 0&&(xi=1),ct.setLineWidth(xi*hn()),H.isLineSegments?Ee.setMode(N.LINES):H.isLineLoop?Ee.setMode(N.LINE_LOOP):Ee.setMode(N.LINE_STRIP)}else H.isPoints?Ee.setMode(N.POINTS):H.isSprite&&Ee.setMode(N.TRIANGLES);if(H.isBatchedMesh)if(Ne.get("WEBGL_multi_draw"))Ee.renderMultiDraw(H._multiDrawStarts,H._multiDrawCounts,H._multiDrawCount);else{let xi=H._multiDrawStarts,At=H._multiDrawCounts,Ci=H._multiDrawCount,ge=_t?_.get(_t).bytesPerElement:1,qs=zt.get(B).currentProgram.getUniforms();for(let _i=0;_i<Ci;_i++)qs.setValue(N,"_gl_DrawID",_i),Ee.render(xi[_i]/ge,At[_i])}else if(H.isInstancedMesh)Ee.renderInstances(Ct,We,H.count);else if(W.isInstancedBufferGeometry){let xi=W._maxInstanceCount!==void 0?W._maxInstanceCount:1/0,At=Math.min(W.instanceCount,xi);Ee.renderInstances(Ct,We,At)}else Ee.render(Ct,We)};function Kf(y,L,W,B){O!==null&&y.isNodeMaterial&&O.setObject(B,y),Ve===!0&&Z.setState(y,W,!1),y.transparent===!0&&y.side===mn&&y.forceSinglePass===!1?(y.side=li,y.needsUpdate=!0,da(y,L,B),y.side=Zi,y.needsUpdate=!0,da(y,L,B),y.side=mn):da(y,L,B)}this.compile=function(y,L,W=null){W===null&&(W=y),O!==null&&O.renderStart(y,L,W),T=J.get(W),T.init(L),w.push(T),W.traverseVisible(function(H){H.isLight&&H.layers.test(L.layers)&&(T.pushLight(H),H.castShadow&&T.pushShadow(H))}),y!==W&&y.traverseVisible(function(H){H.isLight&&H.layers.test(L.layers)&&(T.pushLight(H),H.castShadow&&T.pushShadow(H))}),T.setupLights(),O!==null&&O.updateLights(T.state.lightsArray),ln=this.localClippingEnabled,Ve=Z.init(this.clippingPlanes,ln),Ve===!0&&Z.setGlobalState(this.clippingPlanes,L),O!==null&&lt.render(T.state.shadowsArray,W,L);let B=new Set;return y.traverse(function(H){if(!(H.isMesh||H.isPoints||H.isLine||H.isSprite))return;let ft=H.material;if(ft)if(Array.isArray(ft))for(let Et=0;Et<ft.length;Et++){let dt=ft[Et];Kf(dt,W,L,H),B.add(dt)}else Kf(ft,W,L,H),B.add(ft)}),T=w.pop(),O!==null&&O.renderEnd(),B},this.compileAsync=function(y,L,W=null){let B=this.compile(y,L,W);return new Promise(H=>{function ft(){if(B.forEach(function(Et){let _t=zt.get(Et).currentProgram;(_t===void 0||_t.isReady())&&B.delete(Et)}),B.size===0){H(y);return}setTimeout(ft,10)}Ne.get("KHR_parallel_shader_compile")!==null?ft():setTimeout(ft,10)})};let Kc=null;function W0(y){Kc&&Kc(y)}function Yf(){Ws.stop()}function Jf(){Ws.start()}let Ws=new Uu;Ws.setAnimationLoop(W0),typeof self<"u"&&Ws.setContext(self),this.setAnimationLoop=function(y){Kc=y,rt.setAnimationLoop(y),y===null?Ws.stop():Ws.start()},rt.addEventListener("sessionstart",Yf),rt.addEventListener("sessionend",Jf),this.render=function(y,L){if(L!==void 0&&L.isCamera!==!0){Gt("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(F===!0)return;O!==null&&O.renderStart(y,L);let W=rt.enabled===!0&&rt.isPresenting===!0,B=D!==null&&(et===null||W)&&D.begin(C,et);if(y.matrixWorldAutoUpdate===!0&&y.updateMatrixWorld(),L.parent===null&&L.matrixWorldAutoUpdate===!0&&L.updateMatrixWorld(),rt.enabled===!0&&rt.isPresenting===!0&&(D===null||D.isCompositing()===!1)&&(rt.cameraAutoUpdate===!0&&rt.updateCamera(L),L=rt.getCamera()),y.isScene===!0&&y.onBeforeRender(C,y,L,et),T=J.get(y,w.length),T.init(L),T.state.textureUnits=Xt.getTextureUnits(),w.push(T),ke.multiplyMatrices(L.projectionMatrix,L.matrixWorldInverse),L.isArrayCamera?fi.setFromArrayCamera(L):le.setFromProjectionMatrix(ke,un,L.reversedDepth),ln=this.localClippingEnabled,Ve=Z.init(this.clippingPlanes,ln),E=ht.get(y,b.length),E.init(),b.push(E),this.info.render.frame++,rt.enabled===!0&&rt.isPresenting===!0){let Et=C.xr.getDepthSensingMesh();Et!==null&&Yc(Et,L,-1/0,C.sortObjects)}Yc(y,L,0,C.sortObjects),E.finish(),O!==null&&O.updateLights(T.state.lightsArray),C.sortObjects===!0&&E.sort(Kt,Ye),cn=rt.enabled===!1||rt.isPresenting===!1||rt.hasDepthSensing()===!1,cn&&wt.addToRenderList(E,y),this.info.autoReset===!0&&this.info.reset(),Ve===!0&&Z.beginShadows();let H=T.state.shadowsArray;if(lt.render(H,y,L),Ve===!0&&Z.endShadows(),(B&&D.hasRenderPass())===!1){let Et=E.opaque,dt=E.transmissive;if(T.setupLights(),L.isArrayCamera){let _t=L.cameras;if(dt.length>0)for(let kt=0,Ht=_t.length;kt<Ht;kt++){let ce=_t[kt];$f(Et,dt,y,ce)}cn&&wt.render(y);for(let kt=0,Ht=_t.length;kt<Ht;kt++){let ce=_t[kt];Zf(E,y,ce,ce.viewport)}}else dt.length>0&&$f(Et,dt,y,L),cn&&wt.render(y),Zf(E,y,L)}et!==null&&q===0&&(Xt.updateMultisampleRenderTarget(et),Xt.updateRenderTargetMipmap(et)),B&&D.end(C),y.isScene===!0&&y.onAfterRender(C,y,L),ut.resetDefaultState(),j=-1,it=null,w.pop(),w.length>0?(T=w[w.length-1],Xt.setTextureUnits(T.state.textureUnits),Ve===!0&&Z.setGlobalState(C.clippingPlanes,T.state.camera)):T=null,b.pop(),b.length>0?E=b[b.length-1]:E=null,O!==null&&O.renderEnd()};function Yc(y,L,W,B){if(y.visible===!1)return;if(y.layers.test(L.layers)){if(y.isGroup)W=y.renderOrder;else if(y.isLOD)y.autoUpdate===!0&&y.update(L);else if(y.isLight)T.pushLight(y),y.castShadow&&T.pushShadow(y);else if(y.isSprite){let Et=L.isArrayCamera?fi:le;if(!y.frustumCulled||y.intersectsFrustum(Et)){B&&di.setFromMatrixPosition(y.matrixWorld).applyMatrix4(ke);let dt=nt.update(y),_t=y.material;_t.visible&&E.push(y,dt,_t,W,di.z,null,L)}}else if(y.isMesh||y.isLine||y.isPoints){let Et=L.isArrayCamera?fi:le;if(!y.frustumCulled||y.intersectsFrustum(Et)){let dt=nt.update(y),_t=y.material;if(B&&(y.boundingSphere!==void 0?(y.boundingSphere===null&&y.computeBoundingSphere(),di.copy(y.boundingSphere.center)):(dt.boundingSphere===null&&dt.computeBoundingSphere(),di.copy(dt.boundingSphere.center)),di.applyMatrix4(y.matrixWorld).applyMatrix4(ke)),Array.isArray(_t)){let kt=dt.groups;for(let Ht=0,ce=kt.length;Ht<ce;Ht++){let Ct=kt[Ht],re=_t[Ct.materialIndex];re&&re.visible&&E.push(y,dt,re,W,di.z,Ct,L)}}else _t.visible&&E.push(y,dt,_t,W,di.z,null,L)}}}let ft=y.children;for(let Et=0,dt=ft.length;Et<dt;Et++)Yc(ft[Et],L,W,B)}function Zf(y,L,W,B){let{opaque:H,transmissive:ft,transparent:Et}=y;T.setupLightsView(W),Ve===!0&&Z.setGlobalState(C.clippingPlanes,W),B&&ct.viewport(yt.copy(B)),H.length>0&&mo(H,L,W),ft.length>0&&mo(ft,L,W),Et.length>0&&mo(Et,L,W),ct.buffers.depth.setTest(!0),ct.buffers.depth.setMask(!0),ct.buffers.color.setMask(!0),ct.setPolygonOffset(!1)}function $f(y,L,W,B){if((W.isScene===!0?W.overrideMaterial:null)!==null)return;if(T.state.transmissionRenderTarget[B.id]===void 0){let Ct=Ne.has("EXT_color_buffer_half_float")||Ne.has("EXT_color_buffer_float");T.state.transmissionRenderTarget[B.id]=new Di(1,1,{generateMipmaps:!0,type:Ct?Dn:$i,minFilter:Bi,samples:Math.max(4,Fe.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:he.workingColorSpace})}let ft=T.state.transmissionRenderTarget[B.id],Et=B.viewport||yt;ft.setSize(Et.z*C.transmissionResolutionScale,Et.w*C.transmissionResolutionScale);let dt=C.getRenderTarget(),_t=C.getActiveCubeFace(),kt=C.getActiveMipmapLevel();C.setRenderTarget(ft),C.getClearColor($),vt=C.getClearAlpha(),vt<1&&C.setClearColor(16777215,.5),C.clear(),cn&&wt.render(W);let Ht=C.toneMapping;C.toneMapping=$n;let ce=B.viewport;if(B.viewport!==void 0&&(B.viewport=void 0),T.setupLightsView(B),Ve===!0&&Z.setGlobalState(C.clippingPlanes,B),mo(y,W,B),Xt.updateMultisampleRenderTarget(ft),Xt.updateRenderTargetMipmap(ft),Ne.has("WEBGL_multisampled_render_to_texture")===!1){let Ct=!1;for(let re=0,We=L.length;re<We;re++){let Ae=L[re],{object:Ee,geometry:xi,material:At,group:Ci}=Ae;if(At.side===mn&&Ee.layers.test(B.layers)){let ge=At.side;At.side=li,At.needsUpdate=!0,Qf(Ee,W,B,xi,At,Ci),At.side=ge,At.needsUpdate=!0,Ct=!0}}Ct===!0&&(Xt.updateMultisampleRenderTarget(ft),Xt.updateRenderTargetMipmap(ft))}C.setRenderTarget(dt,_t,kt),C.setClearColor($,vt),ce!==void 0&&(B.viewport=ce),C.toneMapping=Ht}function mo(y,L,W){let B=L.isScene===!0?L.overrideMaterial:null;for(let H=0,ft=y.length;H<ft;H++){let Et=y[H],{object:dt,geometry:_t,group:kt}=Et,Ht=Et.material;Ht.allowOverride===!0&&B!==null&&(Ht=B),dt.layers.test(W.layers)&&Qf(dt,L,W,_t,Ht,kt)}}function Qf(y,L,W,B,H,ft){O!==null&&H.isNodeMaterial&&O.setObject(y,H),y.onBeforeRender(C,L,W,B,H,ft),y.modelViewMatrix.multiplyMatrices(W.matrixWorldInverse,y.matrixWorld),y.normalMatrix.getNormalMatrix(y.modelViewMatrix),H.onBeforeRender(C,L,W,B,y,ft),H.transparent===!0&&H.side===mn&&H.forceSinglePass===!1?(H.side=li,H.needsUpdate=!0,C.renderBufferDirect(W,L,B,H,y,ft),H.side=Zi,H.needsUpdate=!0,C.renderBufferDirect(W,L,B,H,y,ft),H.side=mn):C.renderBufferDirect(W,L,B,H,y,ft),y.onAfterRender(C,L,W,B,H,ft)}function td(y){let L=0;for(let W of y)W.texture!==null&&L++;return L}function da(y,L,W){L.isScene!==!0&&(L=Xi);let B=zt.get(y),H=T.state.lights,ft=T.state.shadowsArray,Et=H.state.version,dt=tt.getParameters(y,H.state,ft,L,W,T.state.lightProbeGridArray),_t=tt.getProgramCacheKey(dt),kt=B.programs;B.environment=y.isMeshStandardMaterial||y.isMeshLambertMaterial||y.isMeshPhongMaterial?L.environment:null,B.fog=L.fog;let Ht=y.isMeshStandardMaterial||y.isMeshLambertMaterial&&!y.envMap||y.isMeshPhongMaterial&&!y.envMap;B.envMap=R.get(y.envMap||B.environment,Ht),B.envMapRotation=B.environment!==null&&y.envMap===null?L.environmentRotation:y.envMapRotation,kt===void 0&&(y.addEventListener("dispose",ie),kt=new Map,B.programs=kt,B.programVariants=new Map);let ce=kt.get(_t);if(ce!==void 0){if(B.currentProgram===ce&&B.lightsStateVersion===Et)return id(y,dt),ce}else dt.uniforms=tt.getUniforms(y),O!==null&&y.isNodeMaterial&&O.build(y,W,dt),y.onBeforeCompile(dt,C),ce=tt.acquireProgram(dt,_t),kt.set(_t,ce),B.uniforms=dt.uniforms;let Ct=B.uniforms;return(!y.isShaderMaterial&&!y.isRawShaderMaterial||y.clipping===!0)&&(Ct.clippingPlanes=Z.uniform),id(y,dt),B.needsLights=K0(y),B.lightsStateVersion=Et,B.needsLights&&(Ct.ambientLightColor.value=H.state.ambient,Ct.sunLights.value=H.state.sun,Ct.sunLightShadows.value=H.state.sunShadow,Ct.directionalLights.value=H.state.directional,Ct.directionalLightShadows.value=H.state.directionalShadow,Ct.spotLights.value=H.state.spot,Ct.spotLightShadows.value=H.state.spotShadow,Ct.rectAreaLights.value=H.state.rectArea,Ct.ltc_1.value=H.state.rectAreaLTC1,Ct.ltc_2.value=H.state.rectAreaLTC2,Ct.pointLights.value=H.state.point,Ct.pointLightShadows.value=H.state.pointShadow,Ct.hemisphereLights.value=H.state.hemi,Ct.sunShadowMatrix.value=H.state.sunShadowMatrix,Ct.sunShadowCascade.value=H.state.sunShadowCascade,Ct.directionalShadowMatrix.value=H.state.directionalShadowMatrix,Ct.spotLightMatrix.value=H.state.spotLightMatrix,Ct.spotLightMap.value=H.state.spotLightMap,Ct.pointShadowMatrix.value=H.state.pointShadowMatrix),B.numLightProbeGrids=td(T.state.lightProbeGridArray),B.currentProgram=ce,B.uniformsList=null,ce}function q0(y,L,W,B,H){let ft=zt.get(y),Et=ft.currentProgram.id+","+B+","+H,dt=ft.programVariants.get(Et);return dt===void 0?(dt=da(y,L,W),ft.programVariants.set(Et,dt)):(ft.currentProgram=dt,ft.uniformsList=null,ft.outputColorSpace=B,ft.toneMapping=H),dt}function ed(y){if(y.uniformsList===null){let L=y.currentProgram.getUniforms();y.uniformsList=Gr.seqWithValue(L.seq,y.uniforms)}return y.uniformsList}function id(y,L){let W=zt.get(y);W.outputColorSpace=L.outputColorSpace,W.batching=L.batching,W.batchingColor=L.batchingColor,W.instancing=L.instancing,W.instancingColor=L.instancingColor,W.instancingMorph=L.instancingMorph,W.skinning=L.skinning,W.morphTargets=L.morphTargets,W.morphNormals=L.morphNormals,W.morphColors=L.morphColors,W.morphTargetsCount=L.morphTargetsCount,W.numClippingPlanes=L.numClippingPlanes,W.numIntersection=L.numClipIntersection,W.vertexAlphas=L.vertexAlphas,W.vertexTangents=L.vertexTangents,W.toneMapping=L.toneMapping}function X0(y,L,W,B,H){L.isScene!==!0&&(L=Xi),Xt.resetTextureUnits();let ft=L.fog,Et=B.isMeshStandardMaterial||B.isMeshLambertMaterial||B.isMeshPhongMaterial?L.environment:null,dt=et===null?C.outputColorSpace:et.isXRRenderTarget===!0?et.texture.colorSpace:he.workingColorSpace,_t=B.isMeshStandardMaterial||B.isMeshLambertMaterial&&!B.envMap||B.isMeshPhongMaterial&&!B.envMap,kt=R.get(B.envMap||Et,_t),Ht=B.vertexColors===!0&&!!W.attributes.color&&W.attributes.color.itemSize===4,ce=!!W.attributes.tangent&&(!!B.normalMap||B.anisotropy>0),Ct=!!W.morphAttributes.position,re=!!W.morphAttributes.normal,We=!!W.morphAttributes.color,Ae=$n;B.toneMapped&&(et===null||et.isXRRenderTarget===!0)&&(Ae=C.toneMapping);let Ee=W.morphAttributes.position||W.morphAttributes.normal||W.morphAttributes.color,xi=Ee!==void 0?Ee.length:0,At=zt.get(B),Ci=T.state.lights;if(Ve===!0&&(ln===!0||y!==it)){let Ie=y===it&&B.id===j;Z.setState(B,y,Ie)}let ge=!1,qs=!1;B.version===At.__version?At.needsLights&&At.lightsStateVersion!==Ci.state.version||H.isBatchedMesh&&At.batching===!1||!H.isBatchedMesh&&At.batching===!0||H.isBatchedMesh&&At.batchingColor===!0&&H._colorsTexture===null||H.isBatchedMesh&&At.batchingColor===!1&&H._colorsTexture!==null||H.isInstancedMesh&&At.instancing===!1||!H.isInstancedMesh&&At.instancing===!0||H.isSkinnedMesh&&At.skinning===!1||!H.isSkinnedMesh&&At.skinning===!0||H.isInstancedMesh&&At.instancingColor===!0&&H.instanceColor===null||H.isInstancedMesh&&At.instancingColor===!1&&H.instanceColor!==null||H.isInstancedMesh&&At.instancingMorph===!0&&H.morphTexture===null||H.isInstancedMesh&&At.instancingMorph===!1&&H.morphTexture!==null||At.envMap!==kt||B.fog===!0&&At.fog!==ft||At.numClippingPlanes!==void 0&&(At.numClippingPlanes!==Z.numPlanes||At.numIntersection!==Z.numIntersection)||At.vertexAlphas!==Ht||At.vertexTangents!==ce||At.morphTargets!==Ct||At.morphNormals!==re||At.morphColors!==We||At.morphTargetsCount!==xi||At.numLightProbeGrids!==td(T.state.lightProbeGridArray)?ge=!0:(At.outputColorSpace!==dt||At.toneMapping!==Ae)&&(qs=!0):(ge=!0,At.__version=B.version);let _i=At.currentProgram;(ge===!0||qs===!0)&&(_i=qs===!0?q0(B,L,H,dt,Ae):da(B,L,H),O&&B.isNodeMaterial&&O.onUpdateProgram(B,_i,At));let go=!1,Ms=!1,Xs=!1,ue=_i.getUniforms(),ai=At.uniforms;if(ct.useProgram(_i.program)&&(go=!0,Ms=!0,Xs=!0),B.id!==j&&(j=B.id,Ms=!0),go||it!==y){ct.buffers.depth.getReversed()&&y.reversedDepth!==!0&&(y._reversedDepth=!0,y.updateProjectionMatrix()),ue.setValue(N,"projectionMatrix",y.projectionMatrix),ue.setValue(N,"viewMatrix",y.matrixWorldInverse);let Qe=ue.map.cameraPosition;Qe!==void 0&&Qe.setValue(N,wn.setFromMatrixPosition(y.matrixWorld)),Fe.logarithmicDepthBuffer&&ue.setValue(N,"logDepthBufFC",2/(Math.log(y.far+1)/Math.LN2)),(B.isMeshPhongMaterial||B.isMeshToonMaterial||B.isMeshLambertMaterial||B.isMeshBasicMaterial||B.isMeshStandardMaterial||B.isShaderMaterial)&&ue.setValue(N,"isOrthographic",y.isOrthographicCamera===!0),it!==y&&(it=y,Ms=!0,Xs=!0)}if(At.needsLights&&(Ci.state.sunShadowMap.length>0&&ue.setValue(N,"sunShadowMap",Ci.state.sunShadowMap,Xt),Ci.state.directionalShadowMap.length>0&&ue.setValue(N,"directionalShadowMap",Ci.state.directionalShadowMap,Xt),Ci.state.spotShadowMap.length>0&&ue.setValue(N,"spotShadowMap",Ci.state.spotShadowMap,Xt),Ci.state.pointShadowMap.length>0&&ue.setValue(N,"pointShadowMap",Ci.state.pointShadowMap,Xt)),H.isSkinnedMesh){ue.setOptional(N,H,"bindMatrix"),ue.setOptional(N,H,"bindMatrixInverse");let Ie=H.skeleton;Ie&&(Ie.boneTexture===null&&Ie.computeBoneTexture(),ue.setValue(N,"boneTexture",Ie.boneTexture,Xt))}H.isBatchedMesh&&(ue.setOptional(N,H,"batchingTexture"),ue.setValue(N,"batchingTexture",H._matricesTexture,Xt),ue.setOptional(N,H,"batchingIdTexture"),ue.setValue(N,"batchingIdTexture",H._indirectTexture,Xt),ue.setOptional(N,H,"batchingColorTexture"),H._colorsTexture!==null&&ue.setValue(N,"batchingColorTexture",H._colorsTexture,Xt));let En=W.morphAttributes;if((En.position!==void 0||En.normal!==void 0||En.color!==void 0)&&P.update(H,W,_i),(Ms||At.receiveShadow!==H.receiveShadow)&&(At.receiveShadow=H.receiveShadow,ue.setValue(N,"receiveShadow",H.receiveShadow)),(B.isMeshStandardMaterial||B.isMeshLambertMaterial||B.isMeshPhongMaterial)&&B.envMap===null&&L.environment!==null&&(ai.envMapIntensity.value=L.environmentIntensity),ai.dfgLUT!==void 0&&(ai.dfgLUT.value=Sv()),Ms){if(ue.setValue(N,"toneMappingExposure",C.toneMappingExposure),At.needsLights&&j0(ai,Xs),ft&&B.fog===!0&&ot.refreshFogUniforms(ai,ft),ot.refreshMaterialUniforms(ai,B,xt,Ut,T.state.transmissionRenderTarget[y.id]),At.needsLights&&At.numLightProbeGrids>0){let Ie=M,Qe=0;for(let Bn of T.state.lightProbeGridArray)Bn.texture!==null&&(Ie.textures[Qe]=Bn.texture,Ie.min[Qe]=Bn.boundingBox.min,Ie.max[Qe]=Bn.boundingBox.max,Ie.resolution[Qe]=Bn.resolution,Ie.intensity[Qe]=Bn.intensity,Qe++);for(let Bn in Ie)Ie[Bn].length=Qe;ai.probesSH.value=Ie.textures,ai.probesMin.value=Ie.min,ai.probesMax.value=Ie.max,ai.probesResolution.value=Ie.resolution,ai.probesIntensity.value=Ie.intensity}Gr.upload(N,ed(At),ai,Xt)}if(B.isShaderMaterial&&B.uniformsNeedUpdate===!0&&(Gr.upload(N,ed(At),ai,Xt),B.uniformsNeedUpdate=!1),B.isSpriteMaterial&&ue.setValue(N,"center",H.center),ue.setValue(N,"modelViewMatrix",H.modelViewMatrix),ue.setValue(N,"normalMatrix",H.normalMatrix),ue.setValue(N,"modelMatrix",H.matrixWorld),B.uniformsGroups!==void 0){let Ie=B.uniformsGroups;for(let Qe=0,Bn=Ie.length;Qe<Bn;Qe++){let sd=Ie[Qe];mt.update(sd,_i),mt.bind(sd,_i)}}return _i}function j0(y,L){y.ambientLightColor.needsUpdate=L,y.sunLights.needsUpdate=L,y.sunLightShadows.needsUpdate=L,y.directionalLights.needsUpdate=L,y.directionalLightShadows.needsUpdate=L,y.pointLights.needsUpdate=L,y.pointLightShadows.needsUpdate=L,y.spotLights.needsUpdate=L,y.spotLightShadows.needsUpdate=L,y.rectAreaLights.needsUpdate=L,y.hemisphereLights.needsUpdate=L}function K0(y){return y.isMeshLambertMaterial||y.isMeshToonMaterial||y.isMeshPhongMaterial||y.isMeshStandardMaterial||y.isShadowMaterial||y.isShaderMaterial&&y.lights===!0}this.getActiveCubeFace=function(){return Q},this.getActiveMipmapLevel=function(){return q},this.getRenderTarget=function(){return et},this.setRenderTargetTextures=function(y,L,W){let B=zt.get(y);B.__autoAllocateDepthBuffer=y.resolveDepthBuffer===!1,B.__autoAllocateDepthBuffer===!1&&(B.__useRenderToTexture=!1),zt.get(y.texture).__webglTexture=L,zt.get(y.depthTexture).__webglTexture=B.__autoAllocateDepthBuffer?void 0:W,B.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(y,L){let W=zt.get(y);W.__webglFramebuffer=L,W.__useDefaultFramebuffer=L===void 0},this.setRenderTarget=function(y,L=0,W=0){et=y,Q=L,q=W;let B=null,H=!1,ft=!1;if(y){let dt=zt.get(y);if(dt.__useDefaultFramebuffer!==void 0){ct.bindFramebuffer(N.FRAMEBUFFER,dt.__webglFramebuffer),yt.copy(y.viewport),St.copy(y.scissor),oe=y.scissorTest,ct.viewport(yt),ct.scissor(St),ct.setScissorTest(oe),j=-1;return}else if(dt.__webglFramebuffer===void 0)Xt.setupRenderTarget(y);else if(dt.__hasExternalTextures)Xt.rebindTextures(y,zt.get(y.texture).__webglTexture,zt.get(y.depthTexture).__webglTexture);else if(y.depthBuffer){let Ht=y.depthTexture;if(dt.__boundDepthTexture!==Ht){if(Ht!==null&&zt.has(Ht)&&(y.width!==Ht.image.width||y.height!==Ht.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");Xt.setupDepthRenderbuffer(y)}}let _t=y.texture;(_t.isData3DTexture||_t.isDataArrayTexture||_t.isCompressedArrayTexture)&&(ft=!0);let kt=zt.get(y).__webglFramebuffer;y.isWebGLCubeRenderTarget?(Array.isArray(kt[L])?B=kt[L][W]:B=kt[L],H=!0):y.samples>0&&Xt.useMultisampledRTT(y)===!1?B=zt.get(y).__webglMultisampledFramebuffer:Array.isArray(kt)?B=kt[W]:B=kt,yt.copy(y.viewport),St.copy(y.scissor),oe=y.scissorTest}else yt.copy(Ot).multiplyScalar(xt).round(),St.copy(Me).multiplyScalar(xt).round(),oe=De;if(W!==0&&(B=k),ct.bindFramebuffer(N.FRAMEBUFFER,B)&&ct.drawBuffers(y,B),ct.viewport(yt),ct.scissor(St),ct.setScissorTest(oe),H){let dt=zt.get(y.texture);N.framebufferTexture2D(N.FRAMEBUFFER,N.COLOR_ATTACHMENT0,N.TEXTURE_CUBE_MAP_POSITIVE_X+L,dt.__webglTexture,W)}else if(ft){let dt=L;for(let _t=0;_t<y.textures.length;_t++){let kt=zt.get(y.textures[_t]);N.framebufferTextureLayer(N.FRAMEBUFFER,N.COLOR_ATTACHMENT0+_t,kt.__webglTexture,W,dt)}}else if(y!==null&&W!==0){let dt=zt.get(y.texture);N.framebufferTexture2D(N.FRAMEBUFFER,N.COLOR_ATTACHMENT0,N.TEXTURE_2D,dt.__webglTexture,W)}j=-1};function nd(y){let L=zt.get(y);return(L.__readFormat!==y.format||L.__readType!==y.type)&&(L.__readFormat=y.format,L.__readType=y.type,L.__formatReadable=Fe.textureFormatReadable(y.format),L.__typeReadable=Fe.textureTypeReadable(y.type)),L}this.readRenderTargetPixels=function(y,L,W,B,H,ft,Et,dt=0){if(!(y&&y.isWebGLRenderTarget)){Gt("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let _t=zt.get(y).__webglFramebuffer;if(y.isWebGLCubeRenderTarget&&Et!==void 0&&(_t=_t[Et]),Array.isArray(_t)&&(_t=_t[0]),_t){let kt=ct.getBoundFramebuffer(N.READ_FRAMEBUFFER);ct.bindFramebuffer(N.READ_FRAMEBUFFER,_t);try{let Ht=y.textures[dt],ce=Ht.format,Ct=Ht.type;y.textures.length>1&&N.readBuffer(N.COLOR_ATTACHMENT0+dt);let re=nd(Ht);if(re.__formatReadable===!1){Gt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(re.__typeReadable===!1){Gt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}L>=0&&L<=y.width-B&&W>=0&&W<=y.height-H&&N.readPixels(L,W,B,H,at.convert(ce),at.convert(Ct),ft)}finally{ct.bindFramebuffer(N.READ_FRAMEBUFFER,kt)}}},this.readRenderTargetPixelsAsync=async function(y,L,W,B,H,ft,Et,dt=0){if(!(y&&y.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let _t=zt.get(y).__webglFramebuffer;if(y.isWebGLCubeRenderTarget&&Et!==void 0&&(_t=_t[Et]),Array.isArray(_t)&&(_t=_t[0]),_t)if(L>=0&&L<=y.width-B&&W>=0&&W<=y.height-H){let kt=ct.getBoundFramebuffer(N.READ_FRAMEBUFFER);ct.bindFramebuffer(N.READ_FRAMEBUFFER,_t);let Ht=y.textures[dt],ce=Ht.format,Ct=Ht.type;y.textures.length>1&&N.readBuffer(N.COLOR_ATTACHMENT0+dt);let re=nd(Ht);if(re.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(re.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let We=N.createBuffer();N.bindBuffer(N.PIXEL_PACK_BUFFER,We),N.bufferData(N.PIXEL_PACK_BUFFER,ft.byteLength,N.STREAM_READ),N.readPixels(L,W,B,H,at.convert(ce),at.convert(Ct),0),N.bindBuffer(N.PIXEL_PACK_BUFFER,null),ct.bindFramebuffer(N.READ_FRAMEBUFFER,kt);let Ae=N.fenceSync(N.SYNC_GPU_COMMANDS_COMPLETE,0);return N.flush(),await hu(N,Ae,4),N.bindBuffer(N.PIXEL_PACK_BUFFER,We),N.getBufferSubData(N.PIXEL_PACK_BUFFER,0,ft),N.bindBuffer(N.PIXEL_PACK_BUFFER,null),N.deleteBuffer(We),N.deleteSync(Ae),ft}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(y,L=null,W=0){let B=Math.pow(2,-W),H=Math.floor(y.image.width*B),ft=Math.floor(y.image.height*B),Et=L!==null?L.x:0,dt=L!==null?L.y:0;Xt.setTexture2D(y,0),ct.activeTexture(N.TEXTURE0),N.copyTexSubImage2D(N.TEXTURE_2D,W,0,0,Et,dt,H,ft),ct.unbindTexture()},this.copyTextureToTexture=function(y,L,W=null,B=null,H=0,ft=0){let Et,dt,_t,kt,Ht,ce,Ct,re,We,Ae=y.isCompressedTexture?y.mipmaps[ft]:y.image;if(W!==null)Et=W.max.x-W.min.x,dt=W.max.y-W.min.y,_t=W.isBox3?W.max.z-W.min.z:1,kt=W.min.x,Ht=W.min.y,ce=W.isBox3?W.min.z:0;else{let ue=Math.pow(2,-H);Et=Math.floor(y.width*ue),dt=Math.floor(y.height*ue),y.isDataArrayTexture?_t=Ae.depth:y.isData3DTexture?_t=Math.floor(Ae.depth*ue):_t=1,kt=0,Ht=0,ce=0}B!==null?(Ct=B.x,re=B.y,We=B.z):(Ct=0,re=0,We=0);let Ee=at.convert(L.format),xi=at.convert(L.type),At;L.isData3DTexture?(Xt.setTexture3D(L,0),At=N.TEXTURE_3D):L.isDataArrayTexture||L.isCompressedArrayTexture?(Xt.setTexture2DArray(L,0),At=N.TEXTURE_2D_ARRAY):(Xt.setTexture2D(L,0),At=N.TEXTURE_2D),ct.activeTexture(N.TEXTURE0),ct.pixelStorei(N.UNPACK_FLIP_Y_WEBGL,L.flipY),ct.pixelStorei(N.UNPACK_PREMULTIPLY_ALPHA_WEBGL,L.premultiplyAlpha),ct.pixelStorei(N.UNPACK_ALIGNMENT,L.unpackAlignment);let Ci=ct.getParameter(N.UNPACK_ROW_LENGTH),ge=ct.getParameter(N.UNPACK_IMAGE_HEIGHT),qs=ct.getParameter(N.UNPACK_SKIP_PIXELS),_i=ct.getParameter(N.UNPACK_SKIP_ROWS),go=ct.getParameter(N.UNPACK_SKIP_IMAGES);ct.pixelStorei(N.UNPACK_ROW_LENGTH,Ae.width),ct.pixelStorei(N.UNPACK_IMAGE_HEIGHT,Ae.height),ct.pixelStorei(N.UNPACK_SKIP_PIXELS,kt),ct.pixelStorei(N.UNPACK_SKIP_ROWS,Ht),ct.pixelStorei(N.UNPACK_SKIP_IMAGES,ce);let Ms=y.isDataArrayTexture||y.isData3DTexture,Xs=L.isDataArrayTexture||L.isData3DTexture;if(y.isDepthTexture){let ue=zt.get(y),ai=zt.get(L),En=zt.get(ue.__renderTarget),Ie=zt.get(ai.__renderTarget);ct.bindFramebuffer(N.READ_FRAMEBUFFER,En.__webglFramebuffer),ct.bindFramebuffer(N.DRAW_FRAMEBUFFER,Ie.__webglFramebuffer);for(let Qe=0;Qe<_t;Qe++)Ms&&(N.framebufferTextureLayer(N.READ_FRAMEBUFFER,N.COLOR_ATTACHMENT0,zt.get(y).__webglTexture,H,ce+Qe),N.framebufferTextureLayer(N.DRAW_FRAMEBUFFER,N.COLOR_ATTACHMENT0,zt.get(L).__webglTexture,ft,We+Qe)),N.blitFramebuffer(kt,Ht,kt+Et,Ht+dt,Ct,re,Ct+Et,re+dt,N.DEPTH_BUFFER_BIT,N.NEAREST);ct.bindFramebuffer(N.READ_FRAMEBUFFER,null),ct.bindFramebuffer(N.DRAW_FRAMEBUFFER,null)}else if(H!==0||y.isRenderTargetTexture||zt.has(y)){let ue=zt.get(y),ai=zt.get(L);ct.bindFramebuffer(N.READ_FRAMEBUFFER,G),ct.bindFramebuffer(N.DRAW_FRAMEBUFFER,V);for(let En=0;En<_t;En++)Ms?N.framebufferTextureLayer(N.READ_FRAMEBUFFER,N.COLOR_ATTACHMENT0,ue.__webglTexture,H,ce+En):N.framebufferTexture2D(N.READ_FRAMEBUFFER,N.COLOR_ATTACHMENT0,N.TEXTURE_2D,ue.__webglTexture,H),Xs?N.framebufferTextureLayer(N.DRAW_FRAMEBUFFER,N.COLOR_ATTACHMENT0,ai.__webglTexture,ft,We+En):N.framebufferTexture2D(N.DRAW_FRAMEBUFFER,N.COLOR_ATTACHMENT0,N.TEXTURE_2D,ai.__webglTexture,ft),H!==0?N.blitFramebuffer(kt,Ht,kt+Et,Ht+dt,Ct,re,Ct+Et,re+dt,N.COLOR_BUFFER_BIT,N.NEAREST):Xs?N.copyTexSubImage3D(At,ft,Ct,re,We+En,kt,Ht,Et,dt):N.copyTexSubImage2D(At,ft,Ct,re,kt,Ht,Et,dt);ct.bindFramebuffer(N.READ_FRAMEBUFFER,null),ct.bindFramebuffer(N.DRAW_FRAMEBUFFER,null)}else Xs?y.isDataTexture||y.isData3DTexture?N.texSubImage3D(At,ft,Ct,re,We,Et,dt,_t,Ee,xi,Ae.data):L.isCompressedArrayTexture?N.compressedTexSubImage3D(At,ft,Ct,re,We,Ae.width,Ae.height,_t,Ee,Ae.data):N.texSubImage3D(At,ft,Ct,re,We,Et,dt,_t,Ee,xi,Ae):y.isDataTexture?N.texSubImage2D(N.TEXTURE_2D,ft,Ct,re,Et,dt,Ee,xi,Ae.data):y.isCompressedTexture?N.compressedTexSubImage2D(N.TEXTURE_2D,ft,Ct,re,Ae.width,Ae.height,Ee,Ae.data):N.texSubImage2D(N.TEXTURE_2D,ft,Ct,re,Et,dt,Ee,xi,Ae);ct.pixelStorei(N.UNPACK_ROW_LENGTH,Ci),ct.pixelStorei(N.UNPACK_IMAGE_HEIGHT,ge),ct.pixelStorei(N.UNPACK_SKIP_PIXELS,qs),ct.pixelStorei(N.UNPACK_SKIP_ROWS,_i),ct.pixelStorei(N.UNPACK_SKIP_IMAGES,go),ft===0&&L.generateMipmaps===!0&&L.mipmapsAutoUpdate===!0&&N.generateMipmap(At),ct.unbindTexture()},this.initRenderTarget=function(y){zt.get(y).__webglFramebuffer===void 0&&Xt.setupRenderTarget(y)},this.initTexture=function(y){y.isCubeTexture?Xt.setTextureCube(y,0):y.isData3DTexture?Xt.setTexture3D(y,0):y.isDataArrayTexture||y.isCompressedArrayTexture?Xt.setTexture2DArray(y,0):Xt.setTexture2D(y,0),ct.unbindTexture()},this.resetState=function(){Q=0,q=0,et=null,ct.reset(),ut.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return un}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorSpace=he._getDrawingBufferColorSpace(t),e.unpackColorSpace=he._getUnpackColorSpace()}};var vf=Math.sqrt(3)/2,wv=n=>{let t=n/6|0;return[n%6+(t&1)*.5,t*vf]},Ku=n=>{let t=n/6|0,e=n%6,i=e-(t-(t&1)>>1);return[i,t,-i-t]},bc=(()=>{let n=new Uint8Array(2304);for(let t=0;t<48;t++)for(let e=0;e<48;e++){let i=Ku(t),s=Ku(e);n[t*48+e]=Math.max(Math.abs(i[0]-s[0]),Math.abs(i[1]-s[1]),Math.abs(i[2]-s[2]))}return n})(),_e=(n,t)=>bc[n*48+t],Ls=Array.from({length:48},(n,t)=>Array.from({length:48},(e,i)=>i).filter(e=>bc[t*48+e]===1)),Ue=Array.from({length:48},(n,t)=>wv(t)),be=(n,t)=>Math.hypot(Ue[n][0]-Ue[t][0],Ue[n][1]-Ue[t][1]),Nn=(n,t)=>{let e=n/6|0,i=n%6;return t===0?(4+e)*6+i:(3-e)*6+(5-i)};var Ce={uKeyDir:{value:new U(.45,.8,.4).normalize()},uKey:{value:new qt(.84,.78,.68)},uSky:{value:new qt(.4,.44,.52)},uGround:{value:new qt(.27,.23,.22)},uRim:{value:new qt(.6,.6,.7)},uShadow:{value:null},uShadowM:{value:new Yt},uShadowOn:{value:0},uTime:{value:0},uRes:{value:new ne(1,1)},uLamp:{value:0},uLampP:{value:[0,1,2,3].map(()=>new de(0,0,0,0))},uLampC:{value:new qt(1,.62,.3)},uExpo:{value:1}},Ds=`
precision highp float; precision highp sampler2DShadow;
uniform vec3 uKeyDir,uKey,uSky,uGround,uRim,uLampC; uniform vec4 uLampP[4]; uniform float uLamp,uShadowOn,uTime,uExpo; uniform sampler2DShadow uShadow; uniform mat4 uShadowM;
float shadowAt(vec3 w,vec3 n){ if(uShadowOn<.5)return 1.; vec4 s=uShadowM*vec4(w+n*.035,1.); vec3 p=s.xyz/s.w; if(p.x<0.||p.x>1.||p.y<0.||p.y>1.||p.z>1.)return 1.; p.z-=.0014; vec2 t=1.1/vec2(textureSize(uShadow,0)); float a=0.;
 a+=texture(uShadow,vec3(p.xy+t*vec2(-.6,-1.1),p.z)); a+=texture(uShadow,vec3(p.xy+t*vec2(1.1,-.6),p.z)); a+=texture(uShadow,vec3(p.xy+t*vec2(.6,1.1),p.z)); a+=texture(uShadow,vec3(p.xy+t*vec2(-1.1,.6),p.z)); a+=texture(uShadow,p); return a*.2; }
vec3 lit(vec3 al,vec3 N,vec3 W,vec3 V,float ao,float gloss,float emis,float fur){
 float d=dot(N,uKeyDir), sh=shadowAt(W,N);
 float soft=smoothstep(-.35,.75,d), hard=smoothstep(.02,.22,d); float l=mix(soft,hard,.45)*mix(1.,sh,smoothstep(-.1,.15,d)*.5+.5);
 vec3 amb=mix(uGround,uSky,N.y*.5+.5)*mix(.35,1.,ao);
 vec3 c=al*(amb+uKey*l*mix(.65,1.,ao));
 c+=al*al*uKey*.16*smoothstep(0.,.35,l)*smoothstep(1.,.45,l); // \u660E\u6697\u4EA4\u754C\u5E36\u4E00\u9EDE\u6696\u8272
 if(uLamp>.001) for(int i=0;i<4;i++){ vec3 L=uLampP[i].xyz-W; float q=dot(L,L); if(uLampP[i].w>0.){ float a=uLampP[i].w*uLamp/(1.+q*.55); c+=al*uLampC*a*smoothstep(-.3,.8,dot(N,normalize(L)))*mix(.5,1.,ao); } }
 float f=pow(1.-clamp(dot(N,V),0.,1.),3.); c+=uRim*f*(.25+.75*clamp(N.y*.6+.4,0.,1.))*mix(.25,.55,fur)*ao*(al*.6+.4);
 if(gloss>.01){ vec3 H=normalize(uKeyDir+V); float s=pow(max(dot(N,H),0.),mix(12.,90.,gloss)); c+=(uKey*s*gloss*1.1*sh+uSky*pow(f,.8)*gloss*.35); }
 return mix(c,al*1.35,emis); }
vec3 tone(vec3 c){ c*=uExpo; c=c/(1.+max(max(c.r,c.g),c.b)*.22)*1.16; return pow(clamp(c,0.,1.),vec3(1./2.2)); }
`;var ks="vec3 lin(vec3 c){return pow(c,vec3(2.2));}",vc=class{constructor(t=1024){let e=new Ln(t,t,Qi);e.compareFunction=Xa,e.minFilter=e.magFilter=ui,this.rt=new Di(t,t,{depthTexture:e,depthBuffer:!0,generateMipmaps:!1}),this.cam=new Nr(-6,6,6,-6,.1,40),this.scene=new $s,this.scene.matrixWorldAutoUpdate=!1,this.on=!0,Ce.uShadow.value=e,this.bias=new Yt().set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1)}aim(t,e){let i=this.cam;i.left=-e,i.right=e,i.top=e,i.bottom=-e,i.updateProjectionMatrix(),i.position.copy(Ce.uKeyDir.value).multiplyScalar(18).add(t),i.up.set(0,0,-1),i.lookAt(t),i.updateMatrixWorld(),Ce.uShadowM.value.multiplyMatrices(this.bias,i.projectionMatrix).multiply(i.matrixWorldInverse)}render(t,e){if(Ce.uShadowOn.value=this.on?1:0,!this.on)return;let i=t.getRenderTarget();t.setRenderTarget(this.rt),t.clear(!0,!0,!1),e(this.cam),t.setRenderTarget(i)}};var Tv=`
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
}`,Ev=`
uniform vec3 uHC; uniform vec4 uEP; uniform vec3 uIL,uIR,uLid; uniform vec4 uEye,uMo; uniform vec2 uLook;
float sg(vec2 p,vec2 a,vec2 b){vec2 q=p-a,d=b-a;return length(q-d*clamp(dot(q,d)/dot(d,d),0.,1.));}
// \u773C\u775B\uFF1Amode 0 \u4E00\u822C 1 \u958B\u5FC3^^ 2 \u7528\u529B>< 3 \u6688@@ 4 \u9589\u773C 5 \u5147 6 \u611B\u5FC3
void eye(inout vec3 c,inout float em,vec2 q,float s,vec3 iris,float open,float mode,vec2 look){
 float w=max(fwidth(q.x),fwidth(q.y))*.9+.004; vec3 dk=vec3(.055,.035,.045); float L=length(q);
 if(L>1.75) return;
 if(mode>.5&&mode<1.5){ float d=abs(length(q-vec2(0.,-.62))-1.)-.15; d=max(d,-.05-q.y); c=mix(c,dk,1.-smoothstep(-w,w,d)); return; }
 if(mode>1.5&&mode<2.5){ float d=min(sg(q,vec2(.72*s,.62),vec2(-.55*s,0.)),sg(q,vec2(.72*s,-.62),vec2(-.55*s,0.)))-.15; c=mix(c,dk,1.-smoothstep(-w,w,d)); return; }
 if(mode>2.5&&mode<3.5){ float a=atan(q.y,q.x*s)/6.2832+uTime*.9; float k=abs(fract(L*1.9-a)-.5)*1./1.9; float d=max(.17-k,L-1.05); c=mix(c,vec3(1.),(1.-smoothstep(-w,w,L-1.05))*.75); c=mix(c,dk,1.-smoothstep(-w,w,d)); return; }
 if(mode>3.5&&mode<4.5||open<.12){ float d=abs(length(q-vec2(0.,.62))-1.)-.13; d=max(d,q.y+.02); c=mix(c,dk,1.-smoothstep(-w,w,d)); return; }
 if(mode>5.5){ vec2 h=vec2(abs(q.x),q.y+.18)*1.02; float d=(h.x+h.y>1.)?sqrt(dot(h-vec2(.25,.75),h-vec2(.25,.75)))-.3536:sqrt(min(dot(h-vec2(0.,1.),h-vec2(0.,1.)),dot(h-.5*max(h.x+h.y,0.),h-.5*max(h.x+h.y,0.))))*sign(h.x-h.y); h=vec2(abs(q.x)*.78,q.y*.78+.62); d=(h.x+h.y>1.)?length(h-vec2(.25,.75))-.3536:sqrt(min(dot(h-vec2(0.,1.),h-vec2(0.,1.)),dot(h-.5*max(h.x+h.y,0.),h-.5*max(h.x+h.y,0.))))*sign(h.x-h.y); c=mix(c,vec3(.93,.16,.32),1.-smoothstep(-w,w,d)); float a=1.-smoothstep(-w,w,d); em=max(em,a*.5); c=mix(c,vec3(1.),(1.-smoothstep(-w,w,length(q-vec2(-.34,.34))-.16))*.9*a); return; }
 float lidT=mix(-1.1,1.12,open)-(mode>4.5?(.42-q.x*s*.62):0.); // \u4E0A\u773C\u76AE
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
 // \u5634\uFF1A\u03C9\u3001\u5F35\u5634\u3001\u7B11\u3001\u54AC\u7259
 vec2 m=p-vec2(0.,uMo.x); float w=fwidth(p.x)*.9+.0006, md=uMo.z; vec3 dk=vec3(.16,.07,.08);
 if(abs(m.x)<.13&&abs(m.y)<.12){
  if(md>.5&&md<1.5){ float k=uMo.y; float d=length((m-vec2(0.,-.028*k))/vec2(.036,.040*k))-1.; d*=.03; c=mix(c,vec3(.36,.07,.10),1.-smoothstep(-w,w,d)); float t=length((m-vec2(0.,-.05*k))/vec2(.026,.022*k))-1.; c=mix(c,vec3(.95,.5,.52),(1.-smoothstep(-w,w,t*.02))*(1.-smoothstep(-w,w,d))); }
  float R=md>1.5&&md<2.5?.040:.030; float y=abs(m.x); float d=abs(length(vec2(y-R,m.y+.004))-R)-.0052; d=max(d,m.y+.004); d=min(d,sg(m,vec2(0.,.020),vec2(0.,-.004))-.0048); if(md<.5||md>1.5||true) c=mix(c,dk,(1.-smoothstep(-w,w,d))*.85); } }
`,Yu=`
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
 o=vec4(tone(L),1.); }`,Ju=`precision highp float; in vec3 vN,vW,vR,vC; in vec4 vM; in float vA; out vec4 o; uniform vec4 uLine; uniform float uFade,uExpo; uniform vec3 uSky,uKey;
void main(){ if(uFade<1.) discard; vec3 c=pow(vC,vec3(2.2))*.16*(uSky+uKey*.6)+vec3(.012,.008,.012); c=mix(c,uLine.rgb,uLine.a); o=vec4(pow(c*uExpo,vec3(1./2.2)),1.); }`,Zu="precision highp float; out vec4 o; void main(){o=vec4(1.);}",Av=n=>new qt().setHex(parseInt(n.slice(1),16),us),$u=n=>{let t=Av(n);return new qt(t.r**2.2,t.g**2.2,t.b**2.2)},Rv=null;function Qu(){let n=(t,e,i)=>new ti({glslVersion:gn,defines:t,vertexShader:Tv,fragmentShader:e,side:i});return Rv||={main:n({},Ds+ks+Ev+Yu,Zi),line:n({OUTLINE:1},Ju,li),depth:n({},Zu,Zi),pmain:n({PROP:1},Ds+ks+Yu,Zi),pline:n({PROP:1,OUTLINE:1},Ju,li),pdepth:n({PROP:1},Zu,Zi)}}var t0=n=>({...Ce,uS:{value:n},uOut:{value:1.6},uTint:{value:new de(1,1,1,0)},uFlash:{value:new de(1,1,1,0)},uGold:{value:0},uFade:{value:1},uGhost:{value:0},uDeco:{value:1},uLine:{value:new de(0,0,0,0)}});function Wr(n){let t=t0(n.s),e=Qu(),i=s=>{let r=s.clone();return r.uniforms=t,r};return{u:t,main:i(e.pmain),line:i(e.pline),depth:i(e.pdepth)}}function e0(n,t){let e=n.face,i={...t0(n.s),uB:{value:t},uHC:{value:new U(...e.c)},uEP:{value:new de(...e.eye)},uIL:{value:$u(e.iris[0])},uIR:{value:$u(e.iris[1]||e.iris[0])},uLid:{value:new qt(0,0,0)},uEye:{value:new de(1,1,0,0)},uMo:{value:new de(e.mouth,1,0,e.blush??.5)},uLook:{value:new ne}},s=Qu(),r=a=>{let o=a.clone();return o.uniforms=i,o};return{u:i,main:r(s.main),line:r(s.line),depth:r(s.depth)}}function i0(n,t,e){let i=new DataView(n.buffer,n.byteOffset,n.byteLength),s=new Int16Array(t*4),r=new Int8Array(t*4),a=new Uint8Array(t*4),o=new Uint8Array(t*4),l=new Uint8Array(t*4);for(let h=0;h<t;h++){let f=h*20,d=h*4;for(let u=0;u<3;u++)s[d+u]=i.getInt16(f+u*2,!0),r[d+u]=i.getInt8(f+8+u);s[d+3]=32767,l[d]=n[f+6],l[d+1]=n[f+7],l[d+2]=i.getInt8(f+11)*2.008;for(let u=0;u<4;u++)a[d+u]=n[f+12+u],o[d+u]=n[f+16+u]}let c=new zi;return c.setAttribute("position",new Re(s,4,!0)),c.setAttribute("aN",new Re(r,4,!0)),c.setAttribute("aC",new Re(a,4,!0)),c.setAttribute("aM",new Re(o,4,!0)),c.setAttribute("aB",new Re(l,4,!0)),c.setIndex(new Re(t<65536?new Uint16Array(e):e,1)),c.boundingSphere=new pn(new U,99),c}var xc=(function(){var n="b9H79Tebbbe8Fv9Gbb9Gvuuuuueu9Giuuub9Geueu9Giuuueuixkbeeeddddillviebeoweuecj:Gdkr;Neqo9TW9T9VV95dbH9F9F939H79T9F9J9H229F9Jt9VV7bb8A9TW79O9V9Wt9F9KW9J9V9KW9wWVtW949c919M9MWVbeY9TW79O9V9Wt9F9KW9J9V9KW69U9KW949c919M9MWVbdE9TW79O9V9Wt9F9KW9J9V9KW69U9KW949tWG91W9U9JWbiL9TW79O9V9Wt9F9KW9J9V9KWS9P2tWV9p9JtblK9TW79O9V9Wt9F9KW9J9V9KWS9P2tWV9r919HtbvL9TW79O9V9Wt9F9KW9J9V9KWS9P2tWVT949WboY9TW79O9V9Wt9F9KW9J9V9KWS9P2tWVJ9V29VVbrl79IV9Rbwq;X8:kdbk:kYi5ud9:du8Jjjjjbcjq9Rgv8Kjjjjbc9:hodnalTmbcuhoaiRbbgrc;WeGc:Ge9hmbarcsGgwce0mbc9:hoalcufadcd4cbawEgDadfgrcKcaawEgqaraq0Egk6mbaicefhxcj;abad9Uc;WFbGcjdadca0EhmaialfgPar9Rgoadfhsavaoadz:jjjjbgzceVhHcbhOdndninaeaO9nmeaPax9RaD6mdamaeaO9RaOamfgoae6EgAcsfglc9WGhCaAcethXaxaDfhiaOaeaoaeao6E9RhQalcl4cifcd4hLazcjdfaAfhKcbhYabaOad2fg8AhEaHh3incbh5dnawTmbaxaYcd4fRbbh5kcbh8Eazcjdfhqinaih8Fdndndndna5a8Ecet4ciGgoc9:fPdebdkaPa8F9RaA6mrazcjdfa8EaA2fa8FaAz:jjjjb8Aa8FaAfhixdkazcjdfa8EaA2fcbaAz:kjjjb8Aa8FhixekaPa8F9RaL6mva8FaLfhidnaCTmbaPai9RcK6mbaocdtc:q:G:cjbfcj:G:cjbawEhaczhrcbhlinargoc9Wfghaqfhrdndndndndndnaaa8Fahco4fRbbalcoG4ciGcdtfydbPDbedvivvvlvkar9cb83bwar9cb83bbxlkarcbaiRbdai8Xbb9c:c:qj:bw9:9c:q;c1:I1e:d9c:b:c:e1z9:gg9cjjjjjz:dg8J9qE86bbaqaofgrcGfcbaicdfa8J9c8N1:NfghRbbag9cjjjjjw:dg8J9qE86bbarcVfcbaha8J9c8M1:NfghRbbag9cjjjjjl:dg8J9qE86bbarc7fcbaha8J9c8L1:NfghRbbag9cjjjjjd:dg8J9qE86bbarctfcbaha8J9c8K1:NfghRbbag9cjjjjje:dg8J9qE86bbarc91fcbaha8J9c8J1:NfghRbbag9cjjjj;ab:dg8J9qE86bbarc4fcbaha8J9cg1:NfghRbbag9cjjjja:dg8J9qE86bbarc93fcbaha8J9ch1:NfghRbbag9cjjjjz:dgg9qE86bbarc94fcbahag9ca1:NfghRbbai8Xbe9c:c:qj:bw9:9c:q;c1:I1e:d9c:b:c:e1z9:gg9cjjjjjz:dg8J9qE86bbarc95fcbaha8J9c8N1:NfgiRbbag9cjjjjjw:dg8J9qE86bbarc96fcbaia8J9c8M1:NfgiRbbag9cjjjjjl:dg8J9qE86bbarc97fcbaia8J9c8L1:NfgiRbbag9cjjjjjd:dg8J9qE86bbarc98fcbaia8J9c8K1:NfgiRbbag9cjjjjje:dg8J9qE86bbarc99fcbaia8J9c8J1:NfgiRbbag9cjjjj;ab:dg8J9qE86bbarc9:fcbaia8J9cg1:NfgiRbbag9cjjjja:dg8J9qE86bbarcufcbaia8J9ch1:NfgiRbbag9cjjjjz:dgg9qE86bbaiag9ca1:NfhixikaraiRblaiRbbghco4g8Ka8KciSg8KE86bbaqaofgrcGfaiclfa8Kfg8KRbbahcl4ciGg8La8LciSg8LE86bbarcVfa8Ka8Lfg8KRbbahcd4ciGg8La8LciSg8LE86bbarc7fa8Ka8Lfg8KRbbahciGghahciSghE86bbarctfa8Kahfg8KRbbaiRbeghco4g8La8LciSg8LE86bbarc91fa8Ka8Lfg8KRbbahcl4ciGg8La8LciSg8LE86bbarc4fa8Ka8Lfg8KRbbahcd4ciGg8La8LciSg8LE86bbarc93fa8Ka8Lfg8KRbbahciGghahciSghE86bbarc94fa8Kahfg8KRbbaiRbdghco4g8La8LciSg8LE86bbarc95fa8Ka8Lfg8KRbbahcl4ciGg8La8LciSg8LE86bbarc96fa8Ka8Lfg8KRbbahcd4ciGg8La8LciSg8LE86bbarc97fa8Ka8Lfg8KRbbahciGghahciSghE86bbarc98fa8KahfghRbbaiRbigico4g8Ka8KciSg8KE86bbarc99faha8KfghRbbaicl4ciGg8Ka8KciSg8KE86bbarc9:faha8KfghRbbaicd4ciGg8Ka8KciSg8KE86bbarcufaha8KfgrRbbaiciGgiaiciSgiE86bbaraifhixdkaraiRbwaiRbbghcl4g8Ka8KcsSg8KE86bbaqaofgrcGfaicwfa8Kfg8KRbbahcsGghahcsSghE86bbarcVfa8KahfghRbbaiRbeg8Kcl4g8La8LcsSg8LE86bbarc7faha8LfghRbba8KcsGg8Ka8KcsSg8KE86bbarctfaha8KfghRbbaiRbdg8Kcl4g8La8LcsSg8LE86bbarc91faha8LfghRbba8KcsGg8Ka8KcsSg8KE86bbarc4faha8KfghRbbaiRbig8Kcl4g8La8LcsSg8LE86bbarc93faha8LfghRbba8KcsGg8Ka8KcsSg8KE86bbarc94faha8KfghRbbaiRblg8Kcl4g8La8LcsSg8LE86bbarc95faha8LfghRbba8KcsGg8Ka8KcsSg8KE86bbarc96faha8KfghRbbaiRbvg8Kcl4g8La8LcsSg8LE86bbarc97faha8LfghRbba8KcsGg8Ka8KcsSg8KE86bbarc98faha8KfghRbbaiRbog8Kcl4g8La8LcsSg8LE86bbarc99faha8LfghRbba8KcsGg8Ka8KcsSg8KE86bbarc9:faha8KfghRbbaiRbrgicl4g8Ka8KcsSg8KE86bbarcufaha8KfgrRbbaicsGgiaicsSgiE86bbaraifhixekarai8Pbw83bwarai8Pbb83bbaiczfhikdnaoaC9pmbalcdfhlaoczfhraPai9RcL0mekkaoaC6moaimexokaCmva8FTmvkaqaAfhqa8Ecefg8Ecl9hmbkdndndndnawTmbasaYcd4fRbbgociGPlbedrbkaATmdazaYfh8Fazcjdfhhcbh8EaEhaina8FRbbhraahocbhlinaoahalfRbbgqce4cbaqceG9R7arfgr86bbaoadfhoaAalcefgl9hmbkaacefhaa8Fcefh8FahaAfhha8Ecefg8Ecl9hmbxikkaATmeazaYfhaazcjdfhhcbhoceh8EaKh8FinaEaofhlaa8Vbbhrcbhoinala8FaofRbbcwtahaofRbbgqVc;:FiGce4cbaqceG9R7arfgr87bbaladfhlaQaocefgofmbka8FaXfh8FcdhoaacdfhaahaXfhha8EceGhlcbh8EalmbxdkkaATmbaocl4h8EazaYfRbbhqcwhoa3hlinalRbbaotaqVhqalcefhlaocwfgoca9hmbkcbhhaEh8FaKhainazcjdfahfRbbhrcwhoaahlinalRbbaotarVhralaAfhlaocwfgoca9hmbkara8E94aq7hqcbhoa8Fhlinalaqao486bbalcefhlaocwfgoca9hmbka8Fadfh8FaacefhaahcefghaA9hmbkkaEclfhEa3clfh3aYclfgYad6mbkaza8AaAcufad2fadz:jjjjb8AaAaOfhOaihxaimbkc9:hoxdkcbc99aPax9RakSEhoxekc9:hokavcjqf8Kjjjjbaok:bsesu8Jjjjjbc;ae9Rgv8Kjjjjbc9:hodnalaeci9UgrcHf6mbcuhoaiRbbgwc;WeGc;Ge9hmbawcsGgwce0mbavc;abfcFecjez:kjjjb8Aav9cu83iUav9cu83i8Wav9cu83iyav9cu83iaav9cu83iKav9cu83izav9cu83iwav9cu83ibaialfc9WfhDaicefgiarfhqdndnaeci9pmbaqhexekcmcsawceSEhkcbhxcbhmaqhecbhlcbhoindndnaiRbbgrc;Ve0mbavc;abfaoarcu7gPcl4fcsGcitfgwydlhsawydbhzdndnarcsGgwak9pmbavalaPfcsGcdtfydbaxawEhraxawTgHfhxxekdnaeaD9nmbc9:hoxokdndnawcsSmbcehHamawcetfcWfhrxekaecefhrae8SbbgwcFeGhPdndnawcu9mmbarhexekaecvfheaPcFbGhPcrhwdninar8SbbgHcFbGawtaPVhPaHcu9kmearcefhrawcrfgwc8J9hmbxdkkarcefhekcehHaPce4cbaPceG9R7amfhrkarhmkavc;abfaocitfgwarBdbawasBdlavalcdtfarBdbavc;abfaocefcsGcitfgwazBdbawarBdlaocdfhoaHalfhldnadcd9hmbabar87elabas87edabaz87ebabcofhbxdkabarBdwabasBdlabazBdbabcxfhbxekdnarcpe0mbavalaDarcsGfRbbgwcl4gP9RcsGcdtfydbaxcefgsaPEhravalaw9RcsGcdtfydbasaPTgzfgsawcsGgPEhwaPThPdndnadcd9hmbabaw87elabar87edabax87ebcohHxekabawBdwabarBdlabaxBdbcxhHkavalcdtfaxBdbavc;abfaocitfgOarBdbaOaxBdlavalcefglcsGcdtfarBdbavc;abfaocefcsGcitfgOawBdbaOarBdlavalazfglcsGcdtfawBdbavc;abfaocdfcsGcitfgraxBdbarawBdlaocifhoabaHfhbalaPfhlasaPfhxxekdnaeaD9nmbc9:hoxlkaxcbaeRbbgwEgHarc;:eSgrfhsawcsGhOdndnawcl4gAmbascefhzxekashzavalaA9RcsGcdtfydbhskdndnaOmbazcefhxxekazhxavalaw9RcsGcdtfydbhzkdndnarTmbaecefhrxekaecdfhrae8SbegPcFeGhwdnaPcu9kmbaecofhHawcFbGhwcrhedninar8SbbgPcFbGaetawVhwaPcu9kmearcefhraecrfgec8J9hmbkaHhrxekarcefhrkawce4cbawceG9R7amfgmhHkdndnaAcsSmbarhwxekarcefhwar8SbbgecFeGhPdnaecu9kmbarcvfhsaPcFbGhPcrhedninaw8SbbgrcFbGaetaPVhParcu9kmeawcefhwaecrfgec8J9hmbkashwxekawcefhwkaPce4cbaPceG9R7amfgmhskdndnaOcsSmbawhexekawcefheaw8SbbgrcFeGhPdnarcu9kmbawcvfhzaPcFbGhPcrhrdninae8SbbgwcFbGartaPVhPawcu9kmeaecefhearcrfgrc8J9hmbkazhexekaecefhekaPce4cbaPceG9R7amfgmhzkdndnadcd9hmbabaz87elabas87edabaH87ebcohrxekabazBdwabasBdlabaHBdbcxhrkavc;abfaocitfgwasBdbawaHBdlavalcdtfaHBdbavc;abfaocefcsGcitfgwazBdbawasBdlavalcefglcsGcdtfasBdbavc;abfaocdfcsGcitfgwaHBdbawazBdlavalaATaAcsSVfglcsGcdtfazBdbalaOTaOcsSVfhlaocifhoabarfhbkaocsGhoalcsGhlaicefgiaq6mbkkcbc99aeaDSEhokavc;aef8Kjjjjbaok:clevu8Jjjjjbcz9Rhvdnalaecvf9pmbc9:skdnaiRbbc;:eGc;qeSmbcuskav9cb83iwaicefhoaialfc98fhrdnaeTmbdnadcdSmbcbhwindnaoar6mbc9:skaocefhlao8SbbgicFeGhddndnaicu9mmbalhoxekaocvfhoadcFbGhdcrhidninal8SbbgDcFbGaitadVhdaDcu9kmealcefhlaicrfgic8J9hmbxdkkalcefhokabawcdtfadc8Etc8F91adcd47avcwfadceGcdtVglydbfgiBdbalaiBdbawcefgwae9hmbxdkkcbhwindnaoar6mbc9:skaocefhlao8SbbgicFeGhddndnaicu9mmbalhoxekaocvfhoadcFbGhdcrhidninal8SbbgDcFbGaitadVhdaDcu9kmealcefhlaicrfgic8J9hmbxdkkalcefhokabawcetfadc8Etc8F91adcd47avcwfadceGcdtVglydbfgi87ebalaiBdbawcefgwae9hmbkkcbc99aoarSEk:Lvoeue99dud99eud99dndnadcl9hmbaeTmeindndnabcdfgd8Sbb:Yab8Sbbgi:Ygl:l:tabcefgv8Sbbgo:Ygr:l:tgwJbb;:9cawawNJbbbbawawJbbbb9GgDEgq:mgkaqaicb9iEalMgwawNakaqaocb9iEarMgqaqNMM:r:vglNJbbbZJbbb:;aDEMgr:lJbbb9p9DTmbar:Ohixekcjjjj94hikadai86bbdndnaqalNJbbbZJbbb:;aqJbbbb9GEMgq:lJbbb9p9DTmbaq:Ohdxekcjjjj94hdkavad86bbdndnawalNJbbbZJbbb:;awJbbbb9GEMgw:lJbbb9p9DTmbaw:Ohdxekcjjjj94hdkabad86bbabclfhbaecufgembxdkkaeTmbindndnabclfgd8Ueb:Yab8Uebgi:Ygl:l:tabcdfgv8Uebgo:Ygr:l:tgwJb;:FSawawNJbbbbawawJbbbb9GgDEgq:mgkaqaicb9iEalMgwawNakaqaocb9iEarMgqaqNMM:r:vglNJbbbZJbbb:;aDEMgr:lJbbb9p9DTmbar:Ohixekcjjjj94hikadai87ebdndnaqalNJbbbZJbbb:;aqJbbbb9GEMgq:lJbbb9p9DTmbaq:Ohdxekcjjjj94hdkavad87ebdndnawalNJbbbZJbbb:;awJbbbb9GEMgw:lJbbb9p9DTmbaw:Ohdxekcjjjj94hdkabad87ebabcwfhbaecufgembkkk:4ioiue99dud99dud99dnaeTmbcbhiabhlindndnal8Uebgv:YgoJ:ji:1Salcof8UebgrciVgw:Y:vgDNJbbbZJbbb:;avcu9kEMgq:lJbbb9p9DTmbaq:Ohkxekcjjjj94hkkalclf8Uebhvalcdf8UebhxalarcefciGcetfak87ebdndnax:YgqaDNJbbbZJbbb:;axcu9kEMgm:lJbbb9p9DTmbam:Ohxxekcjjjj94hxkabaiarciGgkfcd7cetfax87ebdndnav:YgmaDNJbbbZJbbb:;avcu9kEMgP:lJbbb9p9DTmbaP:Ohvxekcjjjj94hvkalarcufciGcetfav87ebdndnawaw2:ZgPaPMaoaoN:taqaqN:tamamN:tgoJbbbbaoJbbbb9GE:raDNJbbbZMgD:lJbbb9p9DTmbaD:Ohrxekcjjjj94hrkalakcetfar87ebalcwfhlaiclfhiaecufgembkkk9mbdnadcd4ae2gdTmbinababydbgecwtcw91:Yaece91cjjj98Gcjjj;8if::NUdbabclfhbadcufgdmbkkk:Tvirud99eudndnadcl9hmbaeTmeindndnabRbbgiabcefgl8Sbbgvabcdfgo8Sbbgrf9R:YJbbuJabcifgwRbbgdce4adVgDcd4aDVgDcl4aDVgD:Z:vgqNJbbbZMgk:lJbbb9p9DTmbak:Ohxxekcjjjj94hxkaoax86bbdndnaraif:YaqNJbbbZMgk:lJbbb9p9DTmbak:Ohoxekcjjjj94hokalao86bbdndnavaifar9R:YaqNJbbbZMgk:lJbbb9p9DTmbak:Ohixekcjjjj94hikabai86bbdndnaDadcetGadceGV:ZaqNJbbbZMgq:lJbbb9p9DTmbaq:Ohdxekcjjjj94hdkawad86bbabclfhbaecufgembxdkkaeTmbindndnab8Vebgiabcdfgl8Uebgvabclfgo8Uebgrf9R:YJbFu9habcofgw8Vebgdce4adVgDcd4aDVgDcl4aDVgDcw4aDVgD:Z:vgqNJbbbZMgk:lJbbb9p9DTmbak:Ohxxekcjjjj94hxkaoax87ebdndnaraif:YaqNJbbbZMgk:lJbbb9p9DTmbak:Ohoxekcjjjj94hokalao87ebdndnavaifar9R:YaqNJbbbZMgk:lJbbb9p9DTmbak:Ohixekcjjjj94hikabai87ebdndnaDadcetGadceGV:ZaqNJbbbZMgq:lJbbb9p9DTmbaq:Ohdxekcjjjj94hdkawad87ebabcwfhbaecufgembkkk9teiucbcbyd:K:G:cjbgeabcifc98GfgbBd:K:G:cjbdndnabZbcztgd9nmbcuhiabad9RcFFifcz4nbcuSmekaehikaik;LeeeudndnaeabVciGTmbabhixekdndnadcz9pmbabhixekabhiinaiaeydbBdbaiclfaeclfydbBdbaicwfaecwfydbBdbaicxfaecxfydbBdbaeczfheaiczfhiadc9Wfgdcs0mbkkadcl6mbinaiaeydbBdbaeclfheaiclfhiadc98fgdci0mbkkdnadTmbinaiaeRbb86bbaicefhiaecefheadcufgdmbkkabk;aeedudndnabciGTmbabhixekaecFeGc:b:c:ew2hldndnadcz9pmbabhixekabhiinaialBdbaicxfalBdbaicwfalBdbaiclfalBdbaiczfhiadc9Wfgdcs0mbkkadcl6mbinaialBdbaiclfhiadc98fgdci0mbkkdnadTmbinaiae86bbaicefhiadcufgdmbkkabkk83dbcj:Gdk8Kbbbbdbbblbbbwbbbbbbbebbbdbbblbbbwbbbbc:K:Gdkl8W:qbb",t="b9H79TebbbeKl9Gbb9Gvuuuuueu9Giuuub9Geueuixkbbebeeddddilve9Weeeviebeoweuecj:Gdkr;Neqo9TW9T9VV95dbH9F9F939H79T9F9J9H229F9Jt9VV7bb8A9TW79O9V9Wt9F9KW9J9V9KW9wWVtW949c919M9MWVbdY9TW79O9V9Wt9F9KW9J9V9KW69U9KW949c919M9MWVblE9TW79O9V9Wt9F9KW9J9V9KW69U9KW949tWG91W9U9JWbvL9TW79O9V9Wt9F9KW9J9V9KWS9P2tWV9p9JtboK9TW79O9V9Wt9F9KW9J9V9KWS9P2tWV9r919HtbrL9TW79O9V9Wt9F9KW9J9V9KWS9P2tWVT949WbwY9TW79O9V9Wt9F9KW9J9V9KWS9P2tWVJ9V29VVbDl79IV9Rbqq:I9Dklbzik94evu8Jjjjjbcz9Rhbcbheincbhdcbhiinabcwfadfaicjuaead4ceGglE86bbaialfhiadcefgdcw9hmbkaeai86b:q:W:cjbaecitab8Piw83i:q:G:cjbaecefgecjd9hmbkk:SBlEud97dur978Jjjjjbcj;kb9Rgv8Kjjjjbc9:hodnalTmbcuhoaiRbbgrc;WeGc:Ge9hmbarcsGgwce0mbc9:hoalcufadcd4cbawEgDadfgrcKcaawEgqaraq0Egk6mbaialfgxar9RhodnadTgmmbavaoad;8qbbkaicefhPcj;abad9Uc;WFbGcjdadca0EhsdndndnadTmbaoadfhzcbhHinaeaH9nmdaxaP9RaD6miabaHad2fgOavcjdfasaeaH9RaHasfae6EgAaAcsfgoc9WGgCSEhXaPaDfhQaocl4cifcd4hLavcj;cbfaCcetfhKavcj;cbfaCci2fhYavcj;cbfaCfh8AcbhEaoc;ab6h3incbh5dnawTmbaPaEcd4fRbbh5kcbh8Eavcj;cbfh8Findndndndna5a8Ecet4ciGgoc9:fPdebdkaxaQ9RaC6mwdnaCTmbavcj;cbfa8EaC2faQaC;8qbbkaQaAfhQxdkaCTmeavcj;cbfa8EaC2fcbaC;8kbxekaxaQ9RaL6moaoclVcbawEhraQaLfhocbhidna3mbaxao9Rc;Gb6mbcbhlina8FalfhidndndndndndnaQalco4fRbbgqciGarfPDbedibledibkaipxbbbbbbbbbbbbbbbbpklbxlkaiaopbblaopbbbgaclp:meaapmbzeHdOiAlCvXoQrLgacdp:meaapmbzeHdOiAlCvXoQrLpxiiiiiiiiiiiiiiiip9oghpxiiiiiiiiiiiiiiiip8Jgap5b9cjF;8;4;W;G;ab9:9cU1:Nggcitpbi:q:G:cjbagRb:q:W:cjbggpsaap5e9cjF;8;4;W;G;ab9:9cU1:Ng8Jcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPahaap9spklbagaoclffa8JRb:q:W:cjbfhoxikaiaopbbwaopbbbgaclp:meaapmbzeHdOiAlCvXoQrLpxssssssssssssssssp9oghpxssssssssssssssssp8Jgap5b9cjF;8;4;W;G;ab9:9cU1:Nggcitpbi:q:G:cjbagRb:q:W:cjbggpsaap5e9cjF;8;4;W;G;ab9:9cU1:Ng8Jcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPahaap9spklbagaocwffa8JRb:q:W:cjbfhoxdkaiaopbbbpklbaoczfhoxekaiaopbbdaoRbbggcitpbi:q:G:cjbagRb:q:W:cjbggpsaoRbeg8Jcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPpklbagaocdffa8JRb:q:W:cjbfhokdndndndndndnaqcd4ciGarfPDbedibledibkaiczfpxbbbbbbbbbbbbbbbbpklbxlkaiczfaopbblaopbbbgaclp:meaapmbzeHdOiAlCvXoQrLgacdp:meaapmbzeHdOiAlCvXoQrLpxiiiiiiiiiiiiiiiip9oghpxiiiiiiiiiiiiiiiip8Jgap5b9cjF;8;4;W;G;ab9:9cU1:Nggcitpbi:q:G:cjbagRb:q:W:cjbggpsaap5e9cjF;8;4;W;G;ab9:9cU1:Ng8Jcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPahaap9spklbagaoclffa8JRb:q:W:cjbfhoxikaiczfaopbbwaopbbbgaclp:meaapmbzeHdOiAlCvXoQrLpxssssssssssssssssp9oghpxssssssssssssssssp8Jgap5b9cjF;8;4;W;G;ab9:9cU1:Nggcitpbi:q:G:cjbagRb:q:W:cjbggpsaap5e9cjF;8;4;W;G;ab9:9cU1:Ng8Jcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPahaap9spklbagaocwffa8JRb:q:W:cjbfhoxdkaiczfaopbbbpklbaoczfhoxekaiczfaopbbdaoRbbggcitpbi:q:G:cjbagRb:q:W:cjbggpsaoRbeg8Jcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPpklbagaocdffa8JRb:q:W:cjbfhokdndndndndndnaqcl4ciGarfPDbedibledibkaicafpxbbbbbbbbbbbbbbbbpklbxlkaicafaopbblaopbbbgaclp:meaapmbzeHdOiAlCvXoQrLgacdp:meaapmbzeHdOiAlCvXoQrLpxiiiiiiiiiiiiiiiip9oghpxiiiiiiiiiiiiiiiip8Jgap5b9cjF;8;4;W;G;ab9:9cU1:Nggcitpbi:q:G:cjbagRb:q:W:cjbggpsaap5e9cjF;8;4;W;G;ab9:9cU1:Ng8Jcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPahaap9spklbagaoclffa8JRb:q:W:cjbfhoxikaicafaopbbwaopbbbgaclp:meaapmbzeHdOiAlCvXoQrLpxssssssssssssssssp9oghpxssssssssssssssssp8Jgap5b9cjF;8;4;W;G;ab9:9cU1:Nggcitpbi:q:G:cjbagRb:q:W:cjbggpsaap5e9cjF;8;4;W;G;ab9:9cU1:Ng8Jcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPahaap9spklbagaocwffa8JRb:q:W:cjbfhoxdkaicafaopbbbpklbaoczfhoxekaicafaopbbdaoRbbggcitpbi:q:G:cjbagRb:q:W:cjbggpsaoRbeg8Jcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPpklbagaocdffa8JRb:q:W:cjbfhokdndndndndndnaqco4arfPDbedibledibkaic8Wfpxbbbbbbbbbbbbbbbbpklbxlkaic8Wfaopbblaopbbbgaclp:meaapmbzeHdOiAlCvXoQrLgacdp:meaapmbzeHdOiAlCvXoQrLpxiiiiiiiiiiiiiiiip9oghpxiiiiiiiiiiiiiiiip8Jgap5b9cjF;8;4;W;G;ab9:9cU1:Ngicitpbi:q:G:cjbaiRb:q:W:cjbgipsaap5e9cjF;8;4;W;G;ab9:9cU1:Ngqcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPahaap9spklbaiaoclffaqRb:q:W:cjbfhoxikaic8Wfaopbbwaopbbbgaclp:meaapmbzeHdOiAlCvXoQrLpxssssssssssssssssp9oghpxssssssssssssssssp8Jgap5b9cjF;8;4;W;G;ab9:9cU1:Ngicitpbi:q:G:cjbaiRb:q:W:cjbgipsaap5e9cjF;8;4;W;G;ab9:9cU1:Ngqcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPahaap9spklbaiaocwffaqRb:q:W:cjbfhoxdkaic8Wfaopbbbpklbaoczfhoxekaic8WfaopbbdaoRbbgicitpbi:q:G:cjbaiRb:q:W:cjbgipsaoRbegqcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPpklbaiaocdffaqRb:q:W:cjbfhokalc;abfhialcjefaC0meaihlaxao9Rc;Fb0mbkkdnaiaC9pmbaici4hlinaxao9RcK6mwa8FaifhqdndndndndndnaQaico4fRbbalcoG4ciGarfPDbedibledibkaqpxbbbbbbbbbbbbbbbbpkbbxlkaqaopbblaopbbbgaclp:meaapmbzeHdOiAlCvXoQrLgacdp:meaapmbzeHdOiAlCvXoQrLpxiiiiiiiiiiiiiiiip9oghpxiiiiiiiiiiiiiiiip8Jgap5b9cjF;8;4;W;G;ab9:9cU1:Nggcitpbi:q:G:cjbagRb:q:W:cjbggpsaap5e9cjF;8;4;W;G;ab9:9cU1:Ng8Jcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPahaap9spkbbagaoclffa8JRb:q:W:cjbfhoxikaqaopbbwaopbbbgaclp:meaapmbzeHdOiAlCvXoQrLpxssssssssssssssssp9oghpxssssssssssssssssp8Jgap5b9cjF;8;4;W;G;ab9:9cU1:Nggcitpbi:q:G:cjbagRb:q:W:cjbggpsaap5e9cjF;8;4;W;G;ab9:9cU1:Ng8Jcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPahaap9spkbbagaocwffa8JRb:q:W:cjbfhoxdkaqaopbbbpkbbaoczfhoxekaqaopbbdaoRbbggcitpbi:q:G:cjbagRb:q:W:cjbggpsaoRbeg8Jcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPpkbbagaocdffa8JRb:q:W:cjbfhokalcdfhlaiczfgiaC6mbkkaohQaoTmoka8FaCfh8Fa8Ecefg8Ecl9hmbkdndndndnawTmbazaEcd4fRbbglciGPlbedwbkaCTmdaXaEfhlavaEfpbdbh8Kcbhoinalavcj;cbfaofpblbg8La8Aaofpblbg8MpmbzeHdOiAlCvXoQrLg8NaKaofpblbgyaYaofpblbg8PpmbzeHdOiAlCvXoQrLgIpmbezHdiOAlvCXorQLgacep9Taapxeeeeeeeeeeeeeeeeghp9op9Hp9rgaa8Kp9Ug8Kp9Abbbaladfgla8Kaaaapmlvorlvorlvorlvorp9Ug8Kp9Abbbaladfgla8KaaaapmwDqkwDqkwDqkwDqkp9Ug8Kp9Abbbaladfgla8KaaaapmxmPsxmPsxmPsxmPsp9Ug8Kp9Abbbaladfgla8Ka8NaIpmwDKYqk8AExm35Ps8E8Fgacep9Taaahp9op9Hp9rgap9Ug8Kp9Abbbaladfgla8Kaaaapmlvorlvorlvorlvorp9Ug8Kp9Abbbaladfgla8KaaaapmwDqkwDqkwDqkwDqkp9Ug8Kp9Abbbaladfgla8KaaaapmxmPsxmPsxmPsxmPsp9Ug8Kp9Abbbaladfgla8Ka8La8MpmwKDYq8AkEx3m5P8Es8Fg8Laya8PpmwKDYq8AkEx3m5P8Es8Fg8MpmbezHdiOAlvCXorQLgacep9Taaahp9op9Hp9rgap9Ug8Kp9Abbbaladfgla8Kaaaapmlvorlvorlvorlvorp9Ug8Kp9Abbbaladfgla8KaaaapmwDqkwDqkwDqkwDqkp9Ug8Kp9Abbbaladfgla8KaaaapmxmPsxmPsxmPsxmPsp9Ug8Kp9Abbbaladfgla8Ka8La8MpmwDKYqk8AExm35Ps8E8Fgacep9Taaahp9op9Hp9rgap9Ughp9Abbbaladfglahaaaapmlvorlvorlvorlvorp9Ughp9AbbbaladfglahaaaapmwDqkwDqkwDqkwDqkp9Ughp9AbbbaladfglahaaaapmxmPsxmPsxmPsxmPsp9Ug8Kp9AbbbaladfhlaoczfgoaC6mbxikkaCTmeaXaEfhlavaEfpbdbh8Kcbhoinalavcj;cbfaofpblbg8La8Aaofpblbg8MpmbzeHdOiAlCvXoQrLg8NaKaofpblbgyaYaofpblbg8PpmbzeHdOiAlCvXoQrLgIpmbezHdiOAlvCXorQLgacep:neaapxebebebebebebebebghp9op:bep9rgaa8Kp:oeg8Kp9Abbbaladfgla8Kaaaapmlvorlvorlvorlvorp:oeg8Kp9Abbbaladfgla8KaaaapmwDqkwDqkwDqkwDqkp:oeg8Kp9Abbbaladfgla8KaaaapmxmPsxmPsxmPsxmPsp:oeg8Kp9Abbbaladfgla8Ka8NaIpmwDKYqk8AExm35Ps8E8Fgacep:neaaahp9op:bep9rgap:oeg8Kp9Abbbaladfgla8Kaaaapmlvorlvorlvorlvorp:oeg8Kp9Abbbaladfgla8KaaaapmwDqkwDqkwDqkwDqkp:oeg8Kp9Abbbaladfgla8KaaaapmxmPsxmPsxmPsxmPsp:oeg8Kp9Abbbaladfgla8Ka8La8MpmwKDYq8AkEx3m5P8Es8Fg8Laya8PpmwKDYq8AkEx3m5P8Es8Fg8MpmbezHdiOAlvCXorQLgacep:neaaahp9op:bep9rgap:oeg8Kp9Abbbaladfgla8Kaaaapmlvorlvorlvorlvorp:oeg8Kp9Abbbaladfgla8KaaaapmwDqkwDqkwDqkwDqkp:oeg8Kp9Abbbaladfgla8KaaaapmxmPsxmPsxmPsxmPsp:oeg8Kp9Abbbaladfgla8Ka8La8MpmwDKYqk8AExm35Ps8E8Fgacep:neaaahp9op:bep9rgap:oeghp9Abbbaladfglahaaaapmlvorlvorlvorlvorp:oeghp9AbbbaladfglahaaaapmwDqkwDqkwDqkwDqkp:oeghp9AbbbaladfglahaaaapmxmPsxmPsxmPsxmPsp:oeg8Kp9AbbbaladfhlaoczfgoaC6mbxdkkaCTmbaXaEfhrcbhocbalcl4gl9Rc8FGhiavaEfpbdbhhinaravcj;cbfaofpblbg8Ka8Aaofpblbg8LpmbzeHdOiAlCvXoQrLg8MaKaofpblbg8NaYaofpblbgypmbzeHdOiAlCvXoQrLg8PpmbezHdiOAlvCXorQLgaaip:Reaaalp:Tep9qgaahp9rghp9Abbbaradfgrahaaaapmlvorlvorlvorlvorp9rghp9AbbbaradfgrahaaaapmwDqkwDqkwDqkwDqkp9rghp9AbbbaradfgrahaaaapmxmPsxmPsxmPsxmPsp9rghp9Abbbaradfgraha8Ma8PpmwDKYqk8AExm35Ps8E8Fgaaip:Reaaalp:Tep9qgap9rghp9Abbbaradfgrahaaaapmlvorlvorlvorlvorp9rghp9AbbbaradfgrahaaaapmwDqkwDqkwDqkwDqkp9rghp9AbbbaradfgrahaaaapmxmPsxmPsxmPsxmPsp9rghp9Abbbaradfgraha8Ka8LpmwKDYq8AkEx3m5P8Es8Fg8Ka8NaypmwKDYq8AkEx3m5P8Es8Fg8LpmbezHdiOAlvCXorQLgaaip:Reaaalp:Tep9qgap9rghp9Abbbaradfgrahaaaapmlvorlvorlvorlvorp9rghp9AbbbaradfgrahaaaapmwDqkwDqkwDqkwDqkp9rghp9AbbbaradfgrahaaaapmxmPsxmPsxmPsxmPsp9rghp9Abbbaradfgraha8Ka8LpmwDKYqk8AExm35Ps8E8Fgaaip:Reaaalp:Tep9qgap9rghp9Abbbaradfgrahaaaapmlvorlvorlvorlvorp9rghp9AbbbaradfgrahaaaapmwDqkwDqkwDqkwDqkp9rghp9AbbbaradfgrahaaaapmxmPsxmPsxmPsxmPsp9rghp9AbbbaradfhraoczfgoaC6mbkkaEclfgEad6mbkdnaXavcjdf9hmbaAad2goTmbaOavcjdfao;8qbbkdnammbavaXaAcufad2fad;8qbbkaAaHfhHc9:hoaQhPaQmbxlkkaeTmbaDalfhrcbhocuhlinaralaD9RglfaD6mdasaeao9Raoasfae6Eaofgoae6mbkaial9RhPkcbc99axaP9RakSEhoxekc9:hokavcj;kbf8Kjjjjbaokwbz:bjjjbkpPesu8Jjjjjbc;ae9Rgv8Kjjjjbc9:hodnalaeci9UgrcHf6mbcuhoaiRbbgwc;WeGc;Ge9hmbawcsGgwce0mbavc;abfcFecje;8kbav9cu83iUav9cu83i8Wav9cu83iyav9cu83iaav9cu83iKav9cu83izav9cu83iwav9cu83ibaialfc9WfhDaicefgiarfhqdndnaeci9pmbaqhexekcmcsawceSEhkcbhxcbhmaqhecbhlcbhoindndnaiRbbgrc;Ve0mbavc;abfaoarcu7gPcl4fcsGcitfgwydlhsawydbhzdndnarcsGgwak9pmbavalaPfcsGcdtfydbaxawEhraxawTgHfhxxekdnaeaD9nmbc9:hoxokdndnawcsSmbcehHamawcetfcWfhrxekaecefhrae8SbbgwcFeGhPdndnawcu9mmbarhexekaecvfheaPcFbGhPcrhwdninar8SbbgHcFbGawtaPVhPaHcu9kmearcefhrawcrfgwc8J9hmbxdkkarcefhekcehHaPce4cbaPceG9R7amfhrkarhmkavc;abfaocitfgwarBdbawasBdlavalcdtfarBdbavc;abfaocefcsGcitfgwazBdbawarBdlaocdfhoaHalfhldnadcd9hmbabar87elabas87edabaz87ebabcofhbxdkabarBdwabasBdlabazBdbabcxfhbxekdnarcpe0mbavalaDarcsGfRbbgwcl4gP9RcsGcdtfydbaxcefgsaPEhravalaw9RcsGcdtfydbasaPTgzfgsawcsGgPEhwaPThPdndnadcd9hmbabaw87elabar87edabax87ebcohHxekabawBdwabarBdlabaxBdbcxhHkavalcdtfaxBdbavc;abfaocitfgOarBdbaOaxBdlavalcefglcsGcdtfarBdbavc;abfaocefcsGcitfgOawBdbaOarBdlavalazfglcsGcdtfawBdbavc;abfaocdfcsGcitfgraxBdbarawBdlaocifhoabaHfhbalaPfhlasaPfhxxekdnaeaD9nmbc9:hoxlkaxcbaeRbbgwEgHarc;:eSgrfhsawcsGhOdndnawcl4gAmbascefhzxekashzavalaA9RcsGcdtfydbhskdndnaOmbazcefhxxekazhxavalaw9RcsGcdtfydbhzkdndnarTmbaecefhrxekaecdfhrae8SbegPcFeGhwdnaPcu9kmbaecofhHawcFbGhwcrhedninar8SbbgPcFbGaetawVhwaPcu9kmearcefhraecrfgec8J9hmbkaHhrxekarcefhrkawce4cbawceG9R7amfgmhHkdndnaAcsSmbarhwxekarcefhwar8SbbgecFeGhPdnaecu9kmbarcvfhsaPcFbGhPcrhedninaw8SbbgrcFbGaetaPVhParcu9kmeawcefhwaecrfgec8J9hmbkashwxekawcefhwkaPce4cbaPceG9R7amfgmhskdndnaOcsSmbawhexekawcefheaw8SbbgrcFeGhPdnarcu9kmbawcvfhzaPcFbGhPcrhrdninae8SbbgwcFbGartaPVhPawcu9kmeaecefhearcrfgrc8J9hmbkazhexekaecefhekaPce4cbaPceG9R7amfgmhzkdndnadcd9hmbabaz87elabas87edabaH87ebcohrxekabazBdwabasBdlabaHBdbcxhrkavc;abfaocitfgwasBdbawaHBdlavalcdtfaHBdbavc;abfaocefcsGcitfgwazBdbawasBdlavalcefglcsGcdtfasBdbavc;abfaocdfcsGcitfgwaHBdbawazBdlavalaATaAcsSVfglcsGcdtfazBdbalaOTaOcsSVfhlaocifhoabarfhbkaocsGhoalcsGhlaicefgiaq6mbkkcbc99aeaDSEhokavc;aef8Kjjjjbaok:clevu8Jjjjjbcz9Rhvdnalaecvf9pmbc9:skdnaiRbbc;:eGc;qeSmbcuskav9cb83iwaicefhoaialfc98fhrdnaeTmbdnadcdSmbcbhwindnaoar6mbc9:skaocefhlao8SbbgicFeGhddndnaicu9mmbalhoxekaocvfhoadcFbGhdcrhidninal8SbbgDcFbGaitadVhdaDcu9kmealcefhlaicrfgic8J9hmbxdkkalcefhokabawcdtfadc8Etc8F91adcd47avcwfadceGcdtVglydbfgiBdbalaiBdbawcefgwae9hmbxdkkcbhwindnaoar6mbc9:skaocefhlao8SbbgicFeGhddndnaicu9mmbalhoxekaocvfhoadcFbGhdcrhidninal8SbbgDcFbGaitadVhdaDcu9kmealcefhlaicrfgic8J9hmbxdkkalcefhokabawcetfadc8Etc8F91adcd47avcwfadceGcdtVglydbfgi87ebalaiBdbawcefgwae9hmbkkcbc99aoarSEk;Toio97eue97aec98Ghedndnadcl9hmbaeTmecbhdinababpbbbgicKp:RecKp:Sep;6eglaicwp:RecKp:Sep;6ealp;Geaiczp:RecKp:Sep;6egvp;Gep;Kep;Legopxbbbbbbbbbbbbbbbbp:2egralpxbbbjbbbjbbbjbbbjgwp9op9rp;Keglpxbb;:9cbb;:9cbb;:9cbb;:9calalp;Meaoaop;Meavaravawp9op9rp;Keglalp;Mep;Kep;Kep;Jep;Negvp;Mepxbbn0bbn0bbn0bbn0grp;KepxFbbbFbbbFbbbFbbbp9oaipxbbbFbbbFbbbFbbbFp9op9qalavp;Mearp;Kecwp:RepxbFbbbFbbbFbbbFbbp9op9qaoavp;Mearp;Keczp:RepxbbFbbbFbbbFbbbFbp9op9qpkbbabczfhbadclfgdae6mbxdkkaeTmbcbhdinabczfgDaDpbbbgipxbbbbbbFFbbbbbbFFgwp9oabpbbbgoaipmbediwDqkzHOAKY8AEgvczp:Reczp:Sep;6eglaoaipmlvorxmPsCXQL358E8FpxFubbFubbFubbFubbp9op;6eavczp:Sep;6egvp;Gealp;Gep;Kep;Legipxbbbbbbbbbbbbbbbbp:2egralpxbbbjbbbjbbbjbbbjgqp9op9rp;Keglpxb;:FSb;:FSb;:FSb;:FSalalp;Meaiaip;Meavaravaqp9op9rp;Keglalp;Mep;Kep;Kep;Jep;Negvp;Mepxbbn0bbn0bbn0bbn0grp;KepxFFbbFFbbFFbbFFbbp9oaiavp;Mearp;Keczp:Rep9qgialavp;Mearp;KepxFFbbFFbbFFbbFFbbp9oglpmwDKYqk8AExm35Ps8E8Fp9qpkbbabaoawp9oaialpmbezHdiOAlvCXorQLp9qpkbbabcafhbadclfgdae6mbkkk;2ileue97euo97dnaec98GgiTmbcbheinabcKfpx:ji:1S:ji:1S:ji:1S:ji:1SabpbbbglabczfgvpbbbgopmlvorxmPsCXQL358E8Fgrczp:Segwpxibbbibbbibbbibbbp9qp;6egDp;NegqaDaDp;MegDaDp;KealaopmbediwDqkzHOAKY8AEgDczp:Reczp:Sep;6eglalp;MeaDczp:Sep;6egoaop;Mearczp:Reczp:Sep;6egrarp;Mep;Kep;Kep;Lepxbbbbbbbbbbbbbbbbp:4ep;Jep;Mepxbbn0bbn0bbn0bbn0gDp;KepxFFbbFFbbFFbbFFbbgkp9oaqaop;MeaDp;Keczp:Rep9qgoaqalp;MeaDp;Keakp9oaqarp;MeaDp;Keczp:Rep9qgDpmwDKYqk8AExm35Ps8E8Fglp5eawclp:RegqpEi:T:j83ibavalp5baqpEd:T:j83ibabcwfaoaDpmbezHdiOAlvCXorQLgDp5eaqpEe:T:j83ibabaDp5baqpEb:T:j83ibabcafhbaeclfgeai6mbkkkuee97dnadcd4ae2c98GgeTmbcbhdinababpbbbgicwp:Recwp:Sep;6eaicep:SepxbbjFbbjFbbjFbbjFp9opxbbjZbbjZbbjZbbjZp:Uep;Mepkbbabczfhbadclfgdae6mbkkk:Sodw97euaec98Ghedndnadcl9hmbaeTmecbhdinabpxbbuJbbuJbbuJbbuJabpbbbgicKp:TeglaicYp:Tep9qgvcdp:Teavp9qgvclp:Teavp9qgop;6ep;Negvaicwp:RecKp:SegraipxFbbbFbbbFbbbFbbbgwp9ogDp:Uep;6ep;Mepxbbn0bbn0bbn0bbn0gqp;Kecwp:RepxbFbbbFbbbFbbbFbbp9oavaDarp:Xeaiczp:RecKp:Segip:Uep;6ep;Meaqp;Keawp9op9qavaDaraip:Uep:Xep;6ep;Meaqp;Keczp:RepxbbFbbbFbbbFbbbFbp9op9qavaoalcep:Rep9oalpxebbbebbbebbbebbbp9op9qp;6ep;Meaqp;KecKp:Rep9qpkbbabczfhbadclfgdae6mbxdkkaeTmbcbhdinabczfgkpxbFu9hbFu9hbFu9hbFu9habpbbbglakpbbbgrpmlvorxmPsCXQL358E8Fgvczp:TegqavcHp:Tep9qgicdp:Teaip9qgiclp:Teaip9qgicwp:Teaip9qgop;6ep;NegialarpmbediwDqkzHOAKY8AEgDpxFFbbFFbbFFbbFFbbglp9ograDczp:Segwp:Ueavczp:Reczp:SegDp:Xep;6ep;Mepxbbn0bbn0bbn0bbn0gvp;Kealp9oaiarawaDp:Uep:Xep;6ep;Meavp;Keczp:Rep9qgwaiaoaqcep:Rep9oaqpxebbbebbbebbbebbbp9op9qp;6ep;Meavp;Keczp:ReaiaDarp:Uep;6ep;Meavp;Kealp9op9qgipmwDKYqk8AExm35Ps8E8FpkbbabawaipmbezHdiOAlvCXorQLpkbbabcafhbadclfgdae6mbkkk9teiucbcbydj:G:cjbgeabcifc98GfgbBdj:G:cjbdndnabZbcztgd9nmbcuhiabad9RcFFifcz4nbcuSmekaehikaikkxebcj:Gdklz:zbb",e=new Uint8Array([0,97,115,109,1,0,0,0,1,4,1,96,0,0,3,3,2,0,0,5,3,1,0,1,12,1,0,10,22,2,12,0,65,0,65,0,65,0,252,10,0,0,11,7,0,65,0,253,15,26,11]),i=new Uint8Array([32,0,65,2,1,106,34,33,3,128,11,4,13,64,6,253,10,7,15,116,127,5,8,12,40,16,19,54,20,9,27,255,113,17,42,67,24,23,146,148,18,14,22,45,70,69,56,114,101,21,25,63,75,136,108,28,118,29,73,115]);if(typeof WebAssembly!="object")return{supported:!1};var s=WebAssembly.validate(e)?o(t):o(n),r,a=WebAssembly.instantiate(s,{}).then(function(m){r=m.instance,r.exports.__wasm_call_ctors()});function o(m){for(var x=new Uint8Array(m.length),A=0;A<m.length;++A){var M=m.charCodeAt(A);x[A]=M>96?M-97:M>64?M-39:M+4}for(var E=0,A=0;A<m.length;++A)x[E++]=x[A]<60?i[x[A]]:(x[A]-60)*64+x[++A];return x.buffer.slice(0,E)}function l(m,x,A,M,E,T,b){var w=m.exports.sbrk,D=M+3&-4,C=w(D*E),F=w(T.length),O=new Uint8Array(m.exports.memory.buffer);O.set(T,F);var k=x(C,M,E,F,T.length);if(k==0&&b&&b(C,D,E),A.set(O.subarray(C,C+M*E)),w(C-w(0)),k!=0)throw new Error("Malformed buffer data: "+k)}var c={NONE:"",OCTAHEDRAL:"meshopt_decodeFilterOct",QUATERNION:"meshopt_decodeFilterQuat",EXPONENTIAL:"meshopt_decodeFilterExp",COLOR:"meshopt_decodeFilterColor"},h={ATTRIBUTES:"meshopt_decodeVertexBuffer",TRIANGLES:"meshopt_decodeIndexBuffer",INDICES:"meshopt_decodeIndexSequence"},f=[],d=0;function u(m){var x={object:new Worker(m),pending:0,requests:{}};return x.object.onmessage=function(A){var M=A.data;x.pending-=M.count,x.requests[M.id][M.action](M.value),delete x.requests[M.id]},x}function p(m){for(var x="self.ready = WebAssembly.instantiate(new Uint8Array(["+new Uint8Array(s)+"]), {}).then(function(result) { result.instance.exports.__wasm_call_ctors(); return result.instance; });self.onmessage = "+g.name+";"+l.toString()+g.toString(),A=new Blob([x],{type:"text/javascript"}),M=URL.createObjectURL(A),E=f.length;E<m;++E)f[E]=u(M);for(var E=m;E<f.length;++E)f[E].object.postMessage({});f.length=m,URL.revokeObjectURL(M)}function v(m,x,A,M,E){for(var T=f[0],b=1;b<f.length;++b)f[b].pending<T.pending&&(T=f[b]);return new Promise(function(w,D){var C=new Uint8Array(A),F=++d;T.pending+=m,T.requests[F]={resolve:w,reject:D},T.object.postMessage({id:F,count:m,size:x,source:C,mode:M,filter:E},[C.buffer])})}function g(m){var x=m.data;self.ready.then(function(A){if(!x.id)return self.close();try{var M=new Uint8Array(x.count*x.size);l(A,A.exports[x.mode],M,x.count,x.size,x.source,A.exports[x.filter]),self.postMessage({id:x.id,count:x.count,action:"resolve",value:M},[M.buffer])}catch(E){self.postMessage({id:x.id,count:x.count,action:"reject",value:E})}})}return{ready:a,supported:!0,useWorkers:function(m){p(m)},decodeVertexBuffer:function(m,x,A,M,E){l(r,r.exports.meshopt_decodeVertexBuffer,m,x,A,M,r.exports[c[E]])},decodeIndexBuffer:function(m,x,A,M){l(r,r.exports.meshopt_decodeIndexBuffer,m,x,A,M)},decodeIndexSequence:function(m,x,A,M){l(r,r.exports.meshopt_decodeIndexSequence,m,x,A,M)},decodeGltfBuffer:function(m,x,A,M,E,T){l(r,r.exports[h[E]],m,x,A,M,r.exports[c[T]])},decodeGltfBufferAsync:function(m,x,A,M,E){return f.length>0?v(m,x,A,h[M],c[E]):a.then(function(){var T=new Uint8Array(m*x);return l(r,r.exports[h[M]],T,m,x,A,r.exports[c[E]]),T})}}})();var I={ho:0,hr:3,cr:6,eo:9,er:12,el:15,ea:18,t:21,ft:33,len:45,ro:46,rr:49,sq:52,N:53},Cv=n=>n*n*(3-2*n),X=(n,t)=>{if(n<=t[0][0])return t[0][1];for(let e=1;e<t.length;e++)if(n<=t[e][0]){let[i,s]=t[e-1],[r,a]=t[e];return s+(a-s)*Cv((n-i)/(r-i))}return t[t.length-1][1]},Lt=(n,t,e,i,s)=>{n[t]+=e,n[t+1]+=i,n[t+2]+=s};var Oe=Math.sin,qr=Math.cos,pe=Math.max,_c=Math.min,Pv=Math.PI,n0=(n,t)=>n+Math.random()*(t-n),Jt=(n,t,e,i,s)=>Lt(n,I.ft+(t>0?3:0),t*e,i,s),Ti=(n,t,e,i)=>{Jt(n,1,t,e,i),Jt(n,-1,t,e,i)},Za=(n,t,e,i,s)=>Lt(n,I.ft+6+(t>0?3:0),t*e,i,s),en=(n,t,e,i)=>{Za(n,1,t,e,i),Za(n,-1,t,e,i)},ze=(n,t,e,i)=>Lt(n,I.ho,t,e,i),is=(n,t,e,i)=>Lt(n,I.hr,t,e,i),ye=(n,t,e,i)=>Lt(n,I.cr,t,e,i),bs=(n,t,e,i)=>Lt(n,I.eo,t,e,i),ee=(n,t,e,i)=>Lt(n,I.er,t,e,i),me=(n,t,e,i)=>Lt(n,I.ro,t,e,i),ki=(n,t,e,i)=>Lt(n,I.rr,t,e,i),mi=(n,t)=>{n[I.sq]+=t},yc=(n,t)=>{n[I.len]+=t},gi=(n,t)=>{Lt(n,I.el,-t,0,-t),Lt(n,I.ea,-t,0,t)},ci=(n,t,e,i=.9)=>{for(let s=0;s<4;s++)Lt(n,I.t+s*3,t*i**s,e*i**s,0)},je=(n,t,e=1)=>{ze(n,0,.05*t,-.06*t),is(n,-44*t,0,0),ee(n,34*t*e,0,0),en(n,.02*t,0,.09*t)},Xr=(n,t,e)=>n>1?Oe((n-1)*t)*Math.exp(-(n-1)*e):0,Ni={jipai:{n:"\u5DE6\u53F3\u958B\u5F13",d:.66,e:[5,1],h:{m:"pow",c:"#ffd9a0",z:.72,s:["crumb","star4"],cs:["#e9a441","#ffd88a","#b05f1c"],n:6,g:6},f(n,t,e){let i=X(t,[[0,0],[.28,1],[1.4,1],[2,0]]),s=X(t,[[0,0],[.22,-.5],[.5,1],[.72,0]]),r=X(t,[[.42,0],[.7,-.6],[1,1],[1.3,.85],[1.7,0]]),a=pe(0,s),o=pe(0,r);je(n,.5*i),Jt(n,-e,-.03*i,.36*i,.1*i+.42*s),Jt(n,e,-.03*i,.36*i,.1*i+.5*r),ye(n,2*i,e*(26*s-32*r),0),ee(n,-6*i,-e*(14*s-16*r),e*(5*a-9*o)),me(n,0,.05*a,.1*a+.28*o)}},heilun:{n:"\u71B1\u6E6F\u91CD\u62F3",d:.86,e:[5,2],h:{m:"pow",c:"#fff3df",z:1,s:["smoke","drop"],cs:["#fff3df","#c98a4b"],n:7,g:1},o(n,t){n.v.burst("smoke",t.x,.9,t.z,4,{sp:1,up:[.8,1.6],z:[.2,.55],l:.5,c:"#fff3df",a:.8,d:2})},f(n,t,e){let i=X(t,[[0,0],[.6,1],[.84,1],[1,0]]),s=X(t,[[.82,0],[1,1],[1.45,.9],[1.9,0]]);ze(n,0,-.08*i+.02*s,-.08*i+.06*s),ye(n,6*i-2*s,e*(38*i-40*s),0),Jt(n,e,.12*i,.26*i+.36*s,-.24*i+.58*s),ee(n,-2*i,-e*(26*i-26*s),0),me(n,0,0,-.12*i+.36*s),yc(n,.1*s),mi(n,-.12*i+.06*s),ci(n,12*s-10*i,0),gi(n,16*i)}},zhennai:{n:"\u5438\u7BA1\u5674\u5C04",d:.7,e:[0,1],from:[.82,.42],fly:{arc:.18,sz:1.15},h:{m:"pow",c:"#f7ead6",z:.55,s:"dot",cs:["#3b2420","#d7ab80"],n:5,g:5,sz:[.16,.07]},f(n,t){let e=X(t,[[0,0],[.7,1],[.86,1],[1,0]]),i=X(t,[[.86,0],[1,1],[1.2,.7],[1.35,.85],[1.8,0]]);ze(n,0,.03*e,-.08*e+.05*i),is(n,-16*e+6*i,0,0),ye(n,-12*e+12*i,0,0),bs(n,0,.05*e-.02*i,-.05*e+.15*i),ee(n,-32*e+22*i,0,Oe(t*40)*3*e),mi(n,.13*e-.12*i),gi(n,12*i),me(n,0,0,-.05*i)}},mianhua:{n:"\u7529\u5C3E\u7051\u7CD6",d:.84,e:[1,3],from:[.55,.1],fly:{arc:.5,wob:.18,wf:2,sz:1.2},h:{m:"cloud",c:"#ffd8e6",z:.85,s:["cloud","star4"],cs:["#f9b3cf","#a9dcf3","#fdeaa8"],n:5,sz:[.3,.12]},f(n,t,e){let i=X(t,[[0,0],[.32,-30],[1,180],[1.35,210],[2,360]]),s=X(t,[[.25,0],[.65,1],[1,.25],[1.25,0],[1.6,.6],[2,0]]),r=X(t,[[0,0],[.7,-44],[1,24],[1.3,-12],[2,0]]);ki(n,0,e*i,0),me(n,0,.16*s,0),ci(n,r,0,.92),ze(n,0,.03*s,0),ee(n,-6*s,e*X(t,[[0,0],[.5,30],[1,10],[1.5,-20],[2,0]]),0),Ti(n,.03*s,.05*s,.03*s)}},digua:{n:"\u8DF3\u8D77\u9802\u7403",d:.74,e:[5,1],from:[1.25,.3],fly:{arc:.9,sz:1.1},h:{m:"pow",c:"#ffe0a8",z:.7,s:"crumb",cs:["#f0b060","#a06ad0"],n:6,g:6},f(n,t){let e=X(t,[[0,0],[.45,1],[.6,1],[.78,0]]),i=X(t,[[.58,0],[1,1],[1.5,0]]),s=X(t,[[.5,0],[.84,-1],[1,1],[1.3,.8],[1.8,0]]),r=X(t,[[1.45,0],[1.6,1],[2,0]]);ze(n,0,-.12*e,-.02*e),mi(n,-.16*e+.14*i-.18*r),me(n,0,.42*i,.1*i),ee(n,36*s,0,0),bs(n,0,.02*s,.08*pe(0,s)),Ti(n,.05*i,.18*i,-.12*i),en(n,.02*i,.05*i,-.16*i),gi(n,10*i)}},daju:{n:"\u5927\u809A\u885D\u649E",d:.95,e:[0,1],h:{m:"pow",c:"#ffe9c8",z:1.25,s:["paw","smoke"],cs:["#ffb13d","#efe3d2"],n:7,ring:1.9},f(n,t){let e=X(t,[[0,0],[.5,1],[1.35,1],[2,0]]),i=X(t,[[.45,0],[.78,-.5],[1,1],[1.35,.5],[1.9,0]]),s=Xr(t,16,2.6);je(n,1.05*e),Ti(n,.22*e,.42*e,.02*e),is(n,-14*pe(0,i),0,0),me(n,0,.05*e,.24*_c(0,i)+.5*pe(0,i)),mi(n,.05*e-.14*s),ye(n,-8*e-6*i,0,7*s),ee(n,8*i,0,9*s)}},pingan:{n:"\u5408\u638C\u62CB\u7B26",d:.9,e:[4,3],from:[.95,.35],fly:{arc:.35,wob:.1,wf:1.5},h:{m:"rosette",c:"#ffd24a",z:.95,add:.4,s:["star4","page"],cs:["#fff1b0","#e8483a"],n:4,sz:[.2,.1]},f(n,t){let e=X(t,[[0,0],[.35,1],[1.5,1],[2,0]]),i=X(t,[[.3,0],[.75,1],[1.4,1],[1.9,0]]),s=X(t,[[.82,0],[1,1],[1.5,.7],[1.9,0]]);je(n,.95*e),Ti(n,-.1*e*(1-s)+.14*s,.32*e+.28*i,.22*e+.18*s),ee(n,16*(e-i)-16*s,0,0),ze(n,0,.04*s,0)}},luogu:{n:"\u6A6B\u6572\u9285\u947C",d:.74,e:[1,1],from:[.8,.35],fly:{arc:.3,wob:.16,wf:2.5},h:{m:"ring",c:"#ffd24a",z:.95,s:["note","note2"],cs:["#ffd24a","#c8322a"],n:3,rr:0,sz:[.3,.16]},o(n,t,e,i){n.v.p("ring",t.x+e*.4,.75,t.z+i*.4,{z:[.3,1.1],l:.3,c:"#ffd24a",near:.4})},f(n,t,e){let i=X(t,[[0,0],[.3,1],[1.5,1],[2,0]]),s=X(t,[[0,0],[.65,1],[1,-.7],[1.25,-.2],[1.55,0]]),r=Xr(t,34,4);je(n,.85*i),Jt(n,-e,-.04*i,.4*i,.26*i),Jt(n,e,.34*s,.4*i,.1*i+.26*pe(0,-s)),ye(n,0,e*24*s,0),ee(n,6*r,-e*10*s,6*r),ki(n,0,0,4*r)}},qiantong:{n:"\u6416\u7C64\u9023\u523A",d:.8,e:[5,1],h:{m:"streak",c:"#f2dcae",z:1.25,s:"streak",cs:["#e9cf95","#c8322a"],n:5,sz:[.5,.3],sp:2},f(n,t){let e=X(t,[[0,0],[.1,1],[.55,1],[.7,0]])*Oe(t*42),i=X(t,[[0,0],[.3,.6],[.75,1],[1.5,1],[2,0]]),s=X(t,[[.7,0],[.84,-.5],[1,1],[1.14,.2],[1.3,1],[1.44,.2],[1.6,1],[1.9,0]]);je(n,.5*i),ki(n,0,12*e,7*e),Ti(n,-.09*i,.34*i,.12*i+.46*s),ee(n,-4*i,0,9*e),me(n,0,0,.08*i+.18*pe(0,s)),ye(n,4*s,0,0)}},xingshi:{n:"\u821E\u7345\u63A1\u9752",d:.8,e:[5,1],h:{m:"pow",c:"#ff6a4a",z:.85,s:"petal",cs:["#d9322a","#f5b93a","#36a852"],n:8,g:3},f(n,t,e){let i=X(t,[[0,0],[.22,-.3],[.68,1],[1,.25],[1.2,0]]),s=pe(0,i),r=X(t,[[0,0],[.22,-1],[.48,1],[.74,-1],[1,0]]),a=X(t,[[.6,0],[.85,-1],[1,1],[1.4,.5],[1.8,0]]),o=Xr(t,30,4);me(n,0,.36*s,.36*X(t,[[.4,0],[1,1],[1.45,.8],[2,0]])),ze(n,0,.35*_c(0,i),0),je(n,.75*X(t,[[.15,0],[.55,1],[1,.3],[1.35,0]])),Ti(n,.12*s,.3*s,.16*s),ee(n,26*a,e*30*r+22*o,e*20*r+12*o),bs(n,0,0,.09*pe(0,a)),ci(n,-14*s,0)}},menshen:{n:"\u96D9\u638C\u93AE\u9000",d:.95,e:[5,2],h:{m:"shield",c:"#ffd24a",z:1,add:.3,r:0,s:"star4",cs:["#ffd24a","#c8322a"],n:5,ring:1.6},f(n,t){let e=X(t,[[0,0],[.5,1],[1.6,1],[2,0]]),i=X(t,[[.5,0],[.8,-1],[1,1],[1.55,1],[1.9,0]]),s=pe(0,i);je(n,1.02*e),Ti(n,.06*e,.42*e,.14*e+.32*i),ye(n,-6*e+10*i,0,0),me(n,0,.02*e,.06*_c(0,i)+.26*s),en(n,.06*e,0,-.03*s),ee(n,-6*e,0,0),mi(n,.07*e-.05*s)}},hongxian:{n:"\u7529\u7DDA\u5957\u5708",d:.84,e:[1,3],from:[.95,.35],fly:{arc:.55,rope:"#ff3a4a"},h:{m:"swirl",c:"#ff3a4a",z:.85,s:"heart",cs:["#ff3a4a","#ffb0b8"],n:3,rr:0},f(n,t,e){let i=X(t,[[0,0],[.25,1],[1.6,1],[2,0]]),s=X(t,[[.1,0],[.3,1],[.85,1],[1,0]]),r=X(t,[[.8,0],[1,1],[1.5,.7],[1.9,0]]),a=t*17;je(n,.75*i),Jt(n,e,.06*i+.16*s*qr(a),.64*i-.2*r,.06*i+.16*s*Oe(a)+.36*r),Jt(n,-e,.02*i,.18*i,.08*i),ye(n,0,e*(12*s*qr(a)-22*r),e*6*s*Oe(a)),ee(n,-10*s,e*6*s*qr(a),-e*7*r),is(n,0,0,5*s*Oe(a)),ci(n,-6*i,22*s*Oe(a))}},touyu:{n:"\u4F4E\u8EAB\u5077\u8972",d:.78,e:[5,0],h:{m:"claws",c:"#cfe6f5",z:.8,s:["fish","drop"],cs:["#9fc4e0","#5fb0ff"],n:4,g:4,sz:[.3,.14]},f(n,t,e){let i=X(t,[[0,0],[.3,1],[1,.9],[1.3,0]]),s=X(t,[[.25,0],[.5,-.2],[1,1],[1.2,.6],[1.55,-.3],[2,0]]),r=X(t,[[.6,0],[.84,-.3],[1,1],[1.25,.6],[1.6,0]]),a=X(t,[[1.2,0],[1.42,1],[1.75,1],[2,0]]);ze(n,0,-.15*i,0),ye(n,8*i,0,0),me(n,0,0,.58*s),Jt(n,e,-.04*r,.16*pe(0,r)+.24*X(t,[[.95,0],[1.2,1],[1.6,0]]),.36*r),ee(n,-6*i,e*52*a,0),gi(n,22*i),ci(n,-8*i,30*Oe(t*12)*i)}},xiaojuan:{n:"\u982D\u9802\u5674\u58A8",d:.74,e:[4,0],from:[1,.45],fly:{arc:.3,sz:1.2},h:{m:"ink",c:"#3a2f6a",z:.8,s:["drop","dot"],cs:["#3a2f6a","#1a1630"],n:6,g:5},f(n,t){let e=X(t,[[0,0],[.4,1],[.6,0]]),i=X(t,[[.4,0],[.84,.75],[1,1],[1.5,.9],[1.9,0]]),s=X(t,[[.5,0],[.84,1],[1,0]]),r=Xr(t,26,4);ze(n,0,-.05*i,-.03*e),ee(n,-20*e+56*i,0,0),bs(n,0,.03*e-.07*i,.04*i),ye(n,12*i,0,0),mi(n,-.14*s+.16*r),me(n,0,0,-.14*X(t,[[1,0],[1.12,1],[1.6,0]])),Ti(n,.05*i,0,.07*i),gi(n,10*i)}},langhua:{n:"\u6D6A\u677F\u6ED1\u93DF",d:.84,e:[1,1],h:{m:"crest",c:"#a8e0f6",z:1.25,r:0,s:"drop",cs:["#c8eefb","#5fb8e8"],n:10,g:8,up:[.6,1.6]},o(n,t,e,i){for(let s=0;s<4;s++)n.v.p("puddle",t.x+e*s*.18,.11,t.z+i*s*.18,{flat:1,z:[.3,.9],l:.5,w:s*.03,c:"#7fcbe8",a:.6})},f(n,t,e){let i=X(t,[[0,0],[.32,1],[.52,0]]),s=X(t,[[.38,0],[1,1],[1.35,.9],[1.85,0]]);me(n,0,-.1*s,-.16*i+.5*s),ki(n,-58*s,e*26*s,-e*14*s),en(n,.08*s,.04*s,.42*s),Jt(n,e,.26*s,.32*s,-.08*s),Jt(n,-e,.22*s,.38*s,-.02*s),ee(n,46*s,-e*20*s,0),ze(n,0,-.09*i,0),ci(n,10*s,e*16*s)}},jiusheng:{n:"\u65CB\u8EAB\u62CB\u5708",d:.84,e:[0,1],from:[.7,.4],fly:{arc:.3,sz:1.15},h:{m:"ring",c:"#ff8a7a",z:1,s:"drop",cs:["#a8e0f6","#ffffff"],n:6,g:7,up:[.5,1.4]},o(n,t){n.v.ring(t.x,t.z,1.5,"#ffffff",{s:"scratchring",l:.35,from:.9,vr:-14,a:.7})},f(n,t,e){let i=X(t,[[0,0],[.28,-46],[1,360],[1.3,388],[1.7,360]]),s=X(t,[[0,0],[.3,.7],[1,1],[1.5,.6],[2,0]]),r=X(t,[[.72,0],[1,1],[1.5,.7],[1.9,0]]);ki(n,0,e*i,0),je(n,.8*s),Jt(n,e,.32*s-.26*r,.34*s,.04*s+.36*r),Jt(n,-e,.18*s,.24*s,.04*s),me(n,0,.07*Oe(_c(1,t)*Pv),.08*r)}},dengta:{n:"\u63A2\u7167\u71C8",d:.86,e:[0,0],from:[1.45,.25],fly:{arc:0,sz:1.2},h:{m:"rays",c:"#fff0b0",z:1.35,add:.8,s:"star4",cs:["#ffe27a","#ffffff"],n:4},o(n,t,e,i){let s=t.y+1.42*t.scale,r=t.x+e*.28,a=t.z+i*.28;n.v.p("glow",r,s,a,{z:[.5,1.7],l:.3,c:"#fff0b0",add:1,near:.4,fi:.01}),n.v.p("rays",r,s,a,{z:[.7,1.6],l:.3,c:"#ffe27a",add:1,near:.4,vr:2})},f(n,t,e){let i=X(t,[[0,0],[.3,1],[1.5,1],[2,0]]),s=X(t,[[0,0],[.28,42],[.7,-42],[1,0]]),r=X(t,[[.85,0],[1,1],[1.6,.6],[2,0]]);ze(n,0,.06*i,0),mi(n,.14*i),ee(n,-6*i+34*r,e*s,0),bs(n,0,.06*i,0),ye(n,-6*i+8*r,e*s*.3,0),Ti(n,-.03*i,0,-.05*i),ci(n,-18*i,0)}},chuanzhang:{n:"\u625B\u9328\u80A9\u649E",d:.95,e:[5,1],h:{m:"pow",c:"#c9d6e4",z:1.1,s:["star4","shard"],cs:["#9fb4c8","#ffe7a0"],n:8,g:3,ring:1.5},f(n,t,e){let i=X(t,[[0,0],[.5,1],[.72,1],[1,0]]),s=X(t,[[.6,0],[1,1],[1.35,.85],[1.9,0]]);ki(n,0,e*(-26*i+80*s),-e*14*s),me(n,0,.03*s,-.2*i+.54*s),ze(n,0,-.09*i-.02*s,0),ee(n,8*i-4*s,e*(20*i-56*s),0),mi(n,-.1*i+.05*s),en(n,.06*s,0,-.06*s),Ti(n,.06*s,0,.06*s),ci(n,-10*s,e*20*s),gi(n,14*i)}},shaoye:{n:"\u6162\u6162\u63A8\u4E0B\u53BB",d:.9,e:[4,3],h:{m:"shard",c:"#dff0f6",z:.6,s:"shard",cs:["#dff0f6","#ffffff","#c01a34"],n:8,g:8,up:[.5,1.5]},f(n,t,e){let i=X(t,[[0,0],[.3,1],[1.6,1],[2,0]]),s=X(t,[[0,0],[.8,.55],[.92,.5],[1,1.15],[1.3,1],[1.75,0]]),r=X(t,[[0,0],[.35,1],[1.6,1],[2,0]]);ze(n,0,-.07*i,-.05*i),is(n,-26*i,0,0),ye(n,14*i,-e*12*s,0),Jt(n,e,-.06*s,.28*s,.5*s),ee(n,2*i,e*50*r,-e*10*r),me(n,0,0,.26*s),ci(n,-6*i,e*18*Oe(t*4)*i)}},guanjia:{n:"\u97A0\u8EAC\u7A81\u523A",d:.74,e:[4,0],h:{m:"streak",c:"#ffffff",z:1.9,dir:1,s:"star4",cs:["#e8f0ff","#ffffff"],n:5},f(n,t,e){let i=X(t,[[0,0],[.34,1],[.6,.8],[.84,0]]),s=X(t,[[.6,0],[1,1],[1.3,1],[1.8,0]]);ye(n,24*i-6*s,0,0),ee(n,24*i-2*s,0,0),ze(n,0,-.05*i-.06*s,-.05*i+.12*s),Jt(n,e,-.08*i-.06*s,.22*i+.32*s,-.02*i+.64*s),Jt(n,-e,.05*s,0,-.12*s),en(n,.02*s,0,-.26*s),me(n,0,0,-.08*i+.34*s),yc(n,.13*s),ki(n,0,-e*12*s,0),ci(n,-16*i+4*s,0)}},gongjue:{n:"\u8CB4\u65CF\u5DF4\u638C",d:.92,e:[4,0],h:{m:"slash",c:"#f0c04a",z:1.2,s:"star4",cs:["#f0c04a","#ffffff"],n:5},f(n,t,e){let i=X(t,[[0,0],[.4,1],[1.7,1],[2,0]]),s=X(t,[[0,0],[.6,1],[.8,1],[1,-1],[1.15,-1.1],[1.42,.9],[1.6,.9],[1.9,0]]),r=X(t,[[0,0],[.5,1],[1.7,1],[2,0]]);je(n,.98*i,.6),Jt(n,e,.3*s,.5*r,.28*r+.08*(1-Math.abs(s))*r),Jt(n,-e,.03*i,.14*i,.02*i),ye(n,-4*i,e*26*s,0),ee(n,-6*i,-e*14*s,-e*6*i),me(n,0,0,.26*X(t,[[.6,0],[1,1],[1.6,1],[2,0]]))}},furen:{n:"\u56DE\u7738\u5674\u9999",d:.9,e:[4,3],from:[.85,.3],fly:{arc:.3,wob:.22,wf:1.6,sz:1.15},h:{m:"smoke",c:"#e6a8f0",z:1,s:["bubble","heart"],cs:["#e6a8f0","#f6c0e0"],n:5,sz:[.24,.16],rr:0},o(n,t,e,i){n.v.burst("smoke",t.x+e*.5,.85,t.z+i*.5,4,{sp:.8,z:[.14,.4],l:.45,c:"#e6a8f0",a:.6,d:2})},f(n,t,e){let i=X(t,[[0,0],[.35,1],[1.6,1],[2,0]]),s=X(t,[[.7,0],[.85,-.3],[1,1],[1.15,.2],[1.32,1],[1.5,.2],[1.7,0]]),r=X(t,[[0,0],[.4,1],[.8,1],[1,0]]);ki(n,0,e*44*i,0),je(n,.65*i),Jt(n,-e,.03*i,.46*i,.16*i+.18*s),ee(n,-8*i,-e*44*i+e*50*r,-e*11*i),ye(n,0,-e*12*i,0),ci(n,-14*i,e*28*Oe(t*6)*i),mi(n,-.07*pe(0,s))}},buou:{n:"\u98DB\u543B",d:.95,e:[4,3],from:[.9,.35],fly:{arc:.45,wob:.14,wf:1.4,sz:1.2},h:{m:"heart",c:"#ff6a90",z:.95,r:0,s:"heart",cs:["#ffb0c8","#ff8aa8"],n:5,rr:0,sz:[.26,.14]},f(n,t,e){let i=X(t,[[0,0],[.35,1],[1.7,1],[2,0]]),s=X(t,[[0,0],[.5,1],[.8,1],[1,0]]),r=X(t,[[.8,0],[1,.6],[1.35,1],[1.7,.8],[2,0]]);je(n,.9*i),Jt(n,e,-.1*s+.16*r,.48*i+.08*s,.14*i+.06*s+.28*r),Jt(n,-e,-.04*i,.22*i,.06*i),ee(n,12*s-10*r,e*12*s-e*10*r,e*14*s-e*16*r),ze(n,e*.03*r,.02*r,0),is(n,0,0,e*6*Oe(t*5)*i),gi(n,5*s)}},zhaocai:{n:"\u62DB\u8CA1\u624B",d:.84,e:[1,3],from:[1.15,.25],fly:{arc:1,sz:1.2},h:{m:"coin",c:"#ffcf3a",z:.65,r:0,s:["coin","star4"],cs:["#ffcf3a","#fff1b0"],n:6,g:7,up:[.6,1.5]},f(n,t,e){let i=X(t,[[0,0],[.25,1],[1.7,1],[2,0]]),s=X(t,[[.2,0],[.42,1],[.6,0],[.76,0],[1,1],[1.25,0],[1.45,.8],[1.7,0]]);ze(n,0,-.11*i,-.04*i),is(n,-44*i,0,0),ye(n,14*i,0,0),ee(n,14*i,0,e*9*i+e*7*s),Jt(n,e,.1*i,.74*i-.24*s,.02*i+.24*s),Jt(n,-e,0,.1*i,.05*i),en(n,.04*i,0,.11*i)}},cainiao:{n:"\u982D\u76D4\u885D\u92D2",d:.8,e:[2,2],h:{m:"ring",c:"#a8c46a",z:1,s:"star4",cs:["#ffd24a","#a8c46a"],n:7},f(n,t){let e=X(t,[[0,0],[.36,1],[.55,1],[.8,0]]),i=X(t,[[.48,0],[1,1],[1.15,.35],[1.6,.1],[2,0]]),s=X(t,[[.1,0],[.45,1],[1.2,1],[1.75,0]]),r=Xr(t,28,4.5),a=Oe(t*20)*X(t,[[.1,0],[.3,1],[.95,1],[1.1,0]]);ee(n,50*s+10*r,0,12*r),bs(n,0,-.07*s,.07*s),ze(n,0,-.06*s,0),me(n,0,0,-.2*e+.56*i),ye(n,6*s,0,0),gi(n,24*s),Za(n,1,0,.07*pe(0,a),.1*a),Za(n,-1,0,.07*pe(0,-a),-.1*a),mi(n,-.07*r)}},huofu:{n:"\u5927\u706B\u7FFB\u934B",d:.9,e:[1,1],h:{m:"flame",c:"#ff8a3a",z:1.15,r:0,add:.5,s:["flame","smoke"],cs:["#ffcf5a","#ff4a2a","#efe3d2"],n:7,rr:0,up:[.8,1.8]},f(n,t,e){let i=X(t,[[0,0],[.5,1],[.74,1],[1,0]]),s=X(t,[[.72,0],[1,.75],[1.2,1],[1.5,.9],[2,0]]);ze(n,0,-.12*i+.04*s,0),ye(n,16*i-10*s,e*(34*i-16*s),0),Jt(n,e,.06*i-.04*s,.06*i+.62*s,-.06*i+.34*s),Jt(n,-e,-.22*i-.04*s,.06*i+.58*s,.05*i+.34*s),je(n,.95*s),ee(n,16*i-24*s,e*20*i,0),me(n,0,.14*X(t,[[.8,0],[1.15,1],[1.6,0]]),.26*s)}},haobing:{n:"\u9F13\u6C23\u5439\u865F",d:.95,e:[4,1],from:[.85,.5],fly:{arc:.15,sz:1.2},h:{m:"bigring",c:"#ffb04a",z:1.05,s:"note2",cs:["#ffd24a","#ff8a3a"],n:3,rr:0,sz:[.32,.18]},o(n,t,e,i){for(let s=0;s<2;s++)n.v.p("ring",t.x+e*.55,.9,t.z+i*.55,{z:[.16,.95],l:.32,w:s*.09,c:"#ffd24a",near:.5})},f(n,t,e){let i=X(t,[[0,0],[.6,1],[.84,1],[1,0]]),s=X(t,[[.84,0],[1,1],[1.6,.9],[2,0]]),r=X(t,[[0,0],[.4,1],[1.7,1],[2,0]]),a=Oe(t*60)*.5*s;je(n,.8*r),Jt(n,e,-.08*r,.52*r,.24*r),Jt(n,-e,.16*r,.16*r,-.02*r),ee(n,-30*i+4*s+a*3,0,a*3),ye(n,-14*i+6*s,0,0),mi(n,.16*i-.04*s+.03*a),bs(n,0,0,.09*s),me(n,0,0,-.05*i+.06*s)}},chihou:{n:"\u8349\u53E2\u64B2\u64CA",d:.84,e:[5,2],h:{m:"claws",c:"#d8f0a8",z:.95,s:"leaf",cs:["#7fae4a","#b9cf74"],n:7,g:3,sz:[.3,.16]},o(n,t){n.v.burst("leaf",t.x,.2,t.z,4,{sp:1.6,up:[.5,1.2],z:[.26,.16],cs:["#7fae4a","#b9cf74"],g:4,l:.5})},f(n,t){let e=X(t,[[0,0],[.2,1],[.52,1],[.68,0]]),i=X(t,[[.52,0],[.78,1],[1,.25],[1.15,0]]),s=X(t,[[.52,0],[1,1],[1.3,.95],[1.7,.2],[2,0]]),r=X(t,[[.56,0],[.82,1],[1.3,.8],[1.7,0]]),a=Oe(t*40)*e;ze(n,0,-.14*e,-.05*e),is(n,16*e,11*a,0),ye(n,8*e,-8*a,0),ee(n,-12*e+4*r,0,0),me(n,0,.36*i,-.1*e+.56*s),Ti(n,.05*r,.24*r,.36*r),en(n,.02*r,.06*i,-.28*i),ki(n,-14*i,0,0),yc(n,.1*r),gi(n,16*e),ci(n,10*e-20*r,16*a)}},paozhang:{n:"\u67B6\u7832\u958B\u706B",d:.95,e:[4,2],from:[.75,.45],fly:{arc:1.1,sz:1.15},h:{m:"pow",c:"#ffcf5a",z:1.2,s:["smoke","flame"],cs:["#8a8078","#ff7a2e","#d9d3c8"],n:8,ring:1.3},o(n,t,e,i){n.v.p("pow",t.x+e*.6,.75,t.z+i*.6,{z:[.4,1],l:.13,c:"#ffcf5a",add:.6,near:.5,fi:.01}),n.v.burst("smoke",t.x+e*.5,.7,t.z+i*.5,6,{sp:1.5,z:[.2,.7],l:.6,c:"#d9d3c8",d:2.5})},f(n,t,e){let i=X(t,[[0,0],[.4,1],[.94,1],[1,.4],[1.2,0]]),s=X(t,[[.97,0],[1.1,1],[1.4,.3],[1.85,0]]);ze(n,0,-.1*i-.04*s,0),ye(n,4*i,0,0),ee(n,10*i-28*s,0,e*18*i),Ti(n,.12*i+.12*s,0,.09*i),en(n,.09*i+.09*s,0,-.07*i),me(n,0,.1*s,-.36*s),ki(n,-24*s,0,0),gi(n,28*s),mi(n,-.07*i+.04*s)}},lianzhang:{n:"\u7368\u773C\u62D4\u5200",d:.8,e:[5,0],h:{m:"slash",c:"#ffffff",z:1.8,s:"star4",cs:["#ffcf5a","#ffffff"],n:5},o(n,t,e,i){n.v.beam([t.x-e*.1,.55,t.z-i*.1],[t.x+e*1.5,.6,t.z+i*1.5],.055,"#ffe7a0",.2)},f(n,t,e){let i=X(t,[[0,0],[.45,1],[.84,1],[1,0]]),s=X(t,[[.84,0],[1,1],[1.5,1],[1.95,0]]);ki(n,0,e*(38*i-34*s),e*(-9*i+12*s)),ze(n,0,-.11*i-.03*s,-.04*i),Jt(n,e,-.24*i+.26*s,.16*i+.44*s,.04*i+.32*s),ee(n,2*i,-e*(34*i-30*s),0),me(n,0,0,-.14*i+.52*s),en(n,.05*(i+s),0,-.1*i-.16*s),ye(n,6*i,e*(18*i-34*s),0),yc(n,.09*s),ci(n,-18*s,0),gi(n,10*i)}},shutong:{n:"\u7FFB\u66F8\u5C04\u9801",d:.8,e:[0,0],from:[.75,.4],fly:{arc:.2,wob:.12,wf:3},h:{m:"pow",c:"#cfe0ff",z:.6,s:"page",cs:["#fbf6e8","#e8f0ff"],n:4,g:2,sz:[.24,.16]},f(n,t,e){let i=X(t,[[0,0],[.22,1],[1.6,1],[2,0]]),s=Oe(t*34)*X(t,[[.08,0],[.22,1],[.74,1],[.88,0]]),r=X(t,[[.74,0],[.88,-.5],[1,1],[1.5,.7],[1.9,0]]);je(n,.65*i),Jt(n,e,.02*i+.17*s-.1*pe(0,r),.38*i+.05*s+.06*r,.22*i+.26*r),Jt(n,-e,-.02*i,.3*i,.2*i),ee(n,20*i-20*pe(0,r),-e*9*s,0),ye(n,0,-e*18*r,0)}},moshui:{n:"\u6F51\u58A8\u63EE\u6BEB",d:.86,e:[0,3],from:[.85,.35],fly:{arc:.3,sz:1.25},h:{m:"ink",c:"#1d1b36",z:1,s:["feather","drop"],cs:["#ffffff","#33406e"],n:5,g:3},o(n,t,e,i){n.v.burst(["ink","drop"],t.x+e*.5,.85,t.z+i*.5,5,{sp:1.8,z:[.14,.24],l:.35,cs:["#1d1b36","#33406e"],g:4})},f(n,t,e){let i=X(t,[[0,0],[.18,1],[1.6,1],[2,0]]),s=X(t,[[.1,0],[.24,1],[.84,1],[1,0]]),r=X(t,[[.82,0],[1,1],[1.5,.8],[1.9,0]]),a=Oe(t*13)*s,o=qr(t*26)*s;je(n,.6*i),Jt(n,e,.3*a-.14*r,.42*i+.15*o,.26*i+.2*r),ye(n,0,e*(18*a-24*r),e*10*a),ee(n,2*i,e*12*a,e*12*a),is(n,0,0,-e*8*a),ci(n,-10*i,-e*26*a)}},keshui:{n:"\u7761\u8457\u64B2\u5012",d:1,e:[4,1],h:{m:"pow",c:"#bcd0f0",z:.95,s:["zed","star4"],cs:["#bcd0f0","#ffe14a"],n:5,rr:0,ring:1.3},f(n,t){let e=X(t,[[0,0],[.18,1],[.55,0]])*Oe(t*11),i=X(t,[[.4,0],[.8,.35],[1,1],[1.45,1],[1.88,0]]),s=Xr(t,22,4.5);ki(n,50*i-8*s,0,13*e),me(n,0,-.02*i+.06*pe(0,s),.32*i),ee(n,20*i+12*e,10*e,18*e),Ti(n,.05*i,.06*i,-.08*i),gi(n,16*i),mi(n,-.12*pe(0,s))}},zhentan:{n:"\u6307\u8A8D\u771F\u5147",d:.9,e:[5,1],h:{m:"bang",c:"#ff5a4a",z:.95,r:0,s:"star4",cs:["#ff5a4a","#ffd24a"],n:5},f(n,t,e){let i=X(t,[[0,0],[.45,1],[.74,1],[1,0]]),s=X(t,[[.72,0],[1,1],[1.6,1],[1.95,0]]);je(n,.4*i+.95*s),Jt(n,e,-.08*i-.02*s,.46*i+.52*s,.06*i+.6*s),Jt(n,-e,.14*s,.16*s,-.06*s),ye(n,0,e*(26*i-32*s),0),ee(n,10*i-8*s,e*(-18*i+24*s),e*(16*i-7*s)),me(n,-e*.1*i,0,-.06*i+.28*s)}},shiren:{n:"\u8E2E\u8173\u5C04\u7D19\u6A5F",d:.9,e:[1,3],from:[1,.3],fly:{arc:.5,wob:.3,wf:1.2,sz:1.15},h:{m:"pow",c:"#bcd8ff",z:.6,s:"feather",cs:["#ffffff","#bcd8ff"],n:4,sz:[.3,.2]},f(n,t,e){let i=X(t,[[0,0],[.5,1],[.8,1],[1,0]]),s=X(t,[[.8,0],[1,.7],[1.25,1],[1.6,.8],[2,0]]);je(n,.85*pe(i,s)),Jt(n,e,.06*i,.54*i+.56*s,-.16*i+.42*s),Jt(n,-e,.2*s,.28*i+.32*s,.22*i-.2*s),ye(n,-6*i+4*s,e*(26*i-30*s),0),ee(n,-6*i-8*s,-e*14*i,e*8*s),mi(n,.1*s),me(n,0,.04*s,.07*s),Za(n,e,0,.16*s,-.32*s),ci(n,-10*s,0)}},jiuming:{n:"\u6D6E\u7A7A\u65BD\u5492",d:.95,e:[5,1],from:[.95,.4],fly:{arc:.2,wob:.2,wf:2,sz:1.2},h:{m:"flame",c:"#a66be8",z:1,r:0,add:.5,s:"flame",cs:["#7fb0ff","#e0c8ff","#a66be8"],n:6,rr:0,up:[.5,1.5]},o(n,t){n.v.ring(t.x,t.z,1.5,"#a66be8",{s:"rosette",l:.45,vr:-3})},f(n,t){let e=X(t,[[0,0],[.5,1],[1.35,1],[2,0]]),i=t*9,s=X(t,[[.75,0],[.88,-.5],[1,1],[1.5,.8],[1.9,0]]),r=e*(1-pe(0,s));me(n,0,(.3+Oe(t*8)*.02)*e,0),je(n,.7*e),Jt(n,1,.08*e+.12*r*qr(i),.42*e+.14*r*Oe(i),.18*e+.3*s),Jt(n,-1,.08*e-.12*r*qr(i),.42*e-.14*r*Oe(i),.18*e+.3*s),en(n,0,-.03*e,-.08*e),ee(n,-4*e+10*s,0,0),ci(n,-20*e,16*Oe(t*7)*e),gi(n,8*e)}},caicha:{n:"\u6458\u8449\u98DB\u5200",d:.78,e:[1,0],from:[.8,.35],fly:{arc:.15,sz:1.15},h:{m:"leaf",c:"#9fd85a",z:.85,s:"leaf",cs:["#9fd85a","#d8f0a8"],n:5,sz:[.26,.14]},f(n,t,e){let i=X(t,[[0,0],[.18,1],[1.6,1],[2,0]]),s=X(t,[[.03,0],[.2,1],[.4,0]]),r=X(t,[[.3,0],[.48,1],[.66,0]]),a=X(t,[[.58,0],[.8,1],[1,0]]),o=X(t,[[.82,0],[1,1],[1.4,.7],[1.9,0]]);je(n,.55*i),Jt(n,e,.08*s-.28*a+.32*o,.3*i+.28*s,.16*i+.1*s+.14*o),Jt(n,-e,.08*r,.3*i+.28*r,.16*i+.1*r),ye(n,2*i,e*(-12*s+12*r-30*a+34*o),0),ee(n,4*i,e*(18*s-18*r),e*6*(s-r)),ze(n,0,.04*(s+r),0)}},xianggu:{n:"\u6296\u5098\u5674\u5B62\u5B50",d:.9,e:[4,3],from:[1.1,.2],fly:{arc:.7,wob:.2,wf:1.5,sz:1.3},h:{m:"cloud",c:"#c8d86a",z:.9,a:.8,s:"dot",cs:["#c8d86a","#e8e0a0","#9fb84a"],n:9,sz:[.14,.2]},o(n,t){n.v.burst("dot",t.x,t.y+1.1,t.z,9,{sp:1.6,up:[0,.8],z:[.12,.2],l:.6,cs:["#c8d86a","#e8e0a0"],d:2})},f(n,t){let e=X(t,[[0,0],[.5,1],[.8,1],[1,-.6],[1.2,.25],[1.5,-.1],[2,0]]),i=pe(0,e),s=pe(0,-e),r=X(t,[[.95,0],[1.05,1],[1.5,.7],[1.8,0]])*Oe(t*56);mi(n,-.36*i+.4*s),me(n,0,.24*s,0),ee(n,14*i-10*s,18*r,10*r),gi(n,10*i),Ti(n,.06*i,0,0),ye(n,0,6*r,0)}},zhusun:{n:"\u7834\u571F\u4E0A\u9802",d:.86,e:[5,2],h:{m:"up",c:"#b9cf74",z:1,r:0,s:"crumb",cs:["#7a5233","#a8b85a"],n:8,g:8,up:[.9,1.9]},o(n,t){n.v.burst("crumb",t.x,.1,t.z,6,{sp:1.8,up:[.8,1.6],z:[.13,.08],cs:["#7a5233","#a8b85a"],g:8,l:.5})},f(n,t){let e=X(t,[[0,0],[.46,1],[.74,1],[.92,0]]),i=X(t,[[.72,0],[1,1],[1.3,.8],[1.75,0]]);me(n,0,-.16*e+.28*i,.42*i),mi(n,-.34*e+.24*i),ki(n,38*i,0,0),ee(n,10*e+26*i,0,Oe(t*50)*6*e),Ti(n,-.03*i,.04*i,-.22*i),en(n,-.02*i,.06*i,-.22*i),gi(n,20*(e+i))}},asen:{n:"\u9E7F\u89D2\u6A6B\u6383",d:.95,e:[5,2],h:{m:"slash",c:"#d8b080",z:1.6,s:["leaf","feather"],cs:["#7fae4a","#e8dcc8","#a8683a"],n:7,g:2,sz:[.3,.18]},f(n,t,e){let i=X(t,[[0,0],[.4,1],[1.5,1],[2,0]]),s=X(t,[[0,0],[.6,1],[.8,1],[1.12,-1],[1.45,-.9],[2,0]]);ze(n,0,-.07*i,0),ee(n,38*i,e*62*s,e*18*s),bs(n,e*.06*s,-.08*i,.09*i),ye(n,10*i,e*30*s,0),is(n,0,e*14*s,0),me(n,e*.08*s,0,-.06*pe(0,s)+.36*X(t,[[.7,0],[1,1],[1.5,.8],[2,0]])),ki(n,0,e*14*s,0),ci(n,0,-e*24*s),gi(n,12*i)}},shihu:{n:"\u4EA4\u53C9\u72C2\u722A",d:.84,e:[5,1],h:{m:"claws",c:"#fff6e0",z:1.3,x:1,s:"star4",cs:["#ffb04a","#ffffff"],n:4},f(n,t,e){let i=X(t,[[0,0],[.22,1],[1.45,1],[2,0]]),s=X(t,[[.08,0],[.36,1],[.64,-1],[.84,0]]),r=X(t,[[.42,0],[.7,1],[1,-1],[1.25,0]]),a=X(t,[[1.1,0],[1.3,-1],[1.48,1],[1.8,0]]);je(n,.9*i*(1-.5*pe(0,a))),Jt(n,-e,.18*s,.42*i+.24*pe(0,s)-.16*pe(0,-s),.18*i+.34*pe(0,-s)),Jt(n,e,.18*r,.42*i+.24*pe(0,r)-.16*pe(0,-r),.18*i+.38*pe(0,-r)),ye(n,4*i,e*(-24*s+24*r),e*9*(s-r)),ee(n,-6*i+26*a,e*10*(s-r),0),bs(n,0,0,.11*pe(0,a)),me(n,0,0,.14*pe(0,-s)+.32*X(t,[[.75,0],[1,1],[1.5,1],[2,0]])),gi(n,28*i)}},yunbao:{n:"\u96F2\u6B65\u7FFB\u8E22",d:.86,e:[5,0],h:{m:"moon",c:"#ffffff",z:1.3,s:"cloud",cs:["#ffffff","#dcebf7"],n:6,sz:[.3,.5]},o(n,t){n.v.burst("cloud",t.x,.15,t.z,5,{sp:1.1,up:[.1,.5],z:[.25,.6],l:.5,c:"#ffffff",a:.85,d:2})},f(n,t){let e=X(t,[[0,0],[.22,1],[.42,0]]),i=X(t,[[.26,0],[1,-230],[1.45,-360],[2,-360]]),s=X(t,[[.26,0],[.8,1],[1.1,.8],[1.5,0]]),r=X(t,[[.6,0],[1,1],[1.3,.5],[1.6,0]]);ze(n,0,-.12*e,0),ki(n,i,0,0),me(n,0,.5*s,.4*X(t,[[.35,0],[1,1],[1.35,1],[1.95,0]])),en(n,.03*r,.08*r,-.24*r),Ti(n,0,.12*s,.05*s),mi(n,-.14*e),ci(n,-20*s,0)}}};function s0(n,t,e,i,s,r){let a=Ni[t]?.h,o=n.v;if(!a)return!1;let l=r?1.32:1,c=r?"#ffcf3a":a.c,h=a.dir?-Math.atan2(s*.75,i):a.r??n0(-.8,.8),f={z:[a.z*.45*l,a.z*l],l:.19,c,a:a.a??1,add:a.add||0,near:.5,r:h,fi:.01};return o.p(a.m,e[0]+n0(-.08,.08),e[1]+.55,e[2],f),a.x&&o.p(a.m,e[0],e[1]+.55,e[2],{...f,k:[-1,1],w:.05}),a.s&&o.burst(a.s,e[0],e[1]+.5,e[2],Math.round(a.n*l),{sp:a.sp||2.6,up:a.up||[.2,1.1],z:a.sz||[.22,.06],cs:a.cs,g:a.g||0,l:.42,d:2.5,near:.3,rr:a.rr,add:.1}),a.ring&&o.ring(e[0],e[2],a.ring*l,c,{l:.32,a:.7}),!0}var Rt=Math.sin,$a=Math.cos,jr=Math.PI/180,r0=Math.PI*2,Iv=(n,t=0,e=1)=>n<t?t:n>e?e:n,Y=(n,t,e,i,s)=>{n[t]=e,n[t+1]=i,n[t+2]=s},Sc={stand(n,t,e){let i=Rt(t*2.2+e.ph);Y(n,I.ho,0,i*.004,0),Y(n,I.cr,-i*1.2,0,0),Y(n,I.er,-8+Rt(t*.7+e.ph)*3,Rt(t*.43+e.ph*2)*8,Rt(t*.6+e.ph)*3),e.tailIdle(n,t,1)},sit(n,t,e){let i=Rt(t*1.9+e.ph);Y(n,I.ho,0,-.135+i*.003,-.05),Y(n,I.hr,-46,0,0),Y(n,I.cr,18-i*1.3,0,0),Y(n,I.eo,0,-.035,-.02),Y(n,I.er,5+i*1.2,Rt(t*.37+e.ph*3)*9,Rt(t*.5+e.ph)*5),Y(n,I.ft,-.028,0,-.045),Y(n,I.ft+3,.028,0,-.045),Y(n,I.ft+6,.05,0,.13),Y(n,I.ft+9,-.05,0,.13);let s=e.side;Y(n,I.t,-18,s*46,0),Y(n,I.t+3,42,s*30,0),Y(n,I.t+6,34,s*26+Rt(t*1.6+e.ph)*10,0),Y(n,I.t+9,-12,s*22+Rt(t*1.6+e.ph-.7)*20,0)},loaf(n,t,e){let i=Rt(t*1.5+e.ph);Y(n,I.ho,0,-.195+i*.004,0),Y(n,I.hr,0,0,0),Y(n,I.cr,2-i,0,0),Y(n,I.eo,0,-.045,-.015),Y(n,I.er,-6+i,Rt(t*.33+e.ph)*10,Rt(t*.41+e.ph)*4);for(let r=0;r<4;r++)Y(n,I.ft+r*3,(r&1?1:-1)*.03,.03,r<2?-.045:.03);let s=e.side;Y(n,I.t,62,s*40,0),Y(n,I.t+3,18,s*44,0),Y(n,I.t+6,6,s*42,0),Y(n,I.t+9,-6,s*36+Rt(t*1.3)*12,0)},sleep(n,t,e){Sc.loaf(n,t,e);let i=Rt(t*1.1+e.ph);n[I.ho+1]=-.2+i*.008,Y(n,I.eo,0,-.125+i*.004,0),Y(n,I.er,12,14*e.side,9*e.side),Y(n,I.el,0,0,-8),Y(n,I.ea,0,0,8)},walk(n,t,e){let i=e.wp*r0,s=e.stride;Y(n,I.ho,Rt(i)*.012,Math.abs(Rt(i*1))*.035*s,0),Y(n,I.hr,Rt(i*2)*2.5,Rt(i)*6*s,Rt(i)*4*s),Y(n,I.cr,-Rt(i*2)*2,-Rt(i)*11*s,-Rt(i)*5*s),Y(n,I.er,-6+Rt(i*2+1)*3,Rt(i)*5,0);for(let r=0;r<4;r++){let a=i+(r===0||r===3?0:Math.PI),o=$a(a);Y(n,I.ft+r*3,0,Math.max(0,Rt(a))*.1*s,o*.13*s)}Y(n,I.el,0,0,-6),Y(n,I.ea,0,0,6),Y(n,I.t,12+Rt(i*2)*6,Rt(i)*12,0),Y(n,I.t+3,-14,Rt(i-.8)*16,0),Y(n,I.t+6,-8,Rt(i-1.5)*18,0),Y(n,I.t+9,0,Rt(i-2.2)*20,0)},run(n,t,e){let i=e.wp*r0*.8,s=Rt(i),r=$a(i);Y(n,I.ho,0,.03+Math.max(0,s)*.1,0),Y(n,I.hr,-r*13,0,0),Y(n,I.cr,r*22,0,0),Y(n,I.er,-r*8-4,0,0),n[I.len]=r*.06;for(let a=0;a<4;a++){let o=a<2,l=i+(o?0:.5)+(a&1?.35:0);Y(n,I.ft+a*3,0,.03+Math.max(0,Rt(l))*.12,(o?$a(l):-$a(l))*.27)}Y(n,I.el,-22,0,-14),Y(n,I.ea,-22,0,14),Y(n,I.t,34+s*8,0,0),Y(n,I.t+3,8+s*10,0,0),Y(n,I.t+6,0,0,0),Y(n,I.t+9,-6,0,0)},lift(n,t,e){let i=Rt(t*3.1)*e.sway;Y(n,I.ho,0,.11,-.03),Y(n,I.hr,-70,0,i*6),Y(n,I.cr,2,0,-i*3),Y(n,I.eo,0,.05,.02),Y(n,I.er,62,i*5,i*4),n[I.len]=.17,Y(n,I.ft,.03,.3,.03+i*.01),Y(n,I.ft+3,-.03,.3,.03+i*.01),Y(n,I.ft+6,.05,-.16,.22+i*.03),Y(n,I.ft+9,-.05,-.16,.22+i*.03),Y(n,I.t,30,i*8,0),Y(n,I.t+3,52,i*12,0),Y(n,I.t+6,46,i*16,0),Y(n,I.t+9,30,i*20,0),Y(n,I.el,-10,0,-10),Y(n,I.ea,-10,0,10)},dizzy(n,t,e){Sc.sit(n,t,e),Y(n,I.er,10+Rt(t*5)*9,$a(t*5)*12,Rt(t*5+1)*12),n[I.hr+2]=Rt(t*5)*4,Y(n,I.el,0,0,-22),Y(n,I.ea,0,0,22)},knead(n,t,e){let i=t*6;Sc.sit(n,t,e),Y(n,I.ho,0,-.1,-.04),Y(n,I.hr,-30,0,0),Y(n,I.cr,14+Rt(i*2),0,Rt(i)*5),Y(n,I.er,6,0,Rt(i)*5),Y(n,I.ft,0,Math.max(0,Rt(i))*.085,.05),Y(n,I.ft+3,0,Math.max(0,-Rt(i))*.085,.05)},cheer(n,t,e){let i=t*7+e.ph,s=Math.abs(Rt(i));Y(n,I.ho,0,s*.16,0),Y(n,I.hr,-38,Rt(i*.5)*12,0),Y(n,I.cr,4,0,0),Y(n,I.er,24,0,Rt(i*.5)*8),Y(n,I.ft,.03,.26+s*.24+Rt(i)*.05,.14),Y(n,I.ft+3,-.03,.26+s*.24-Rt(i)*.05,.14),Y(n,I.ft+6,.02,s*.1,.08),Y(n,I.ft+9,-.02,s*.1,.08),e.tailIdle(n,t*2.5,1.3)},crouch(n,t,e){let i=Rt(t*16);Y(n,I.ho,0,-.1,-.04),Y(n,I.hr,12,i*5,0),Y(n,I.cr,8,-i*4,0),Y(n,I.eo,0,-.07,.02),Y(n,I.er,-8,0,0),Y(n,I.ft,0,0,.05),Y(n,I.ft+3,0,0,.05),Y(n,I.el,-14,0,-8),Y(n,I.ea,-14,0,8),Y(n,I.t,30,Rt(t*9)*10,0),Y(n,I.t+3,0,Rt(t*9-1)*18,0),Y(n,I.t+6,0,Rt(t*9-2)*26,0),Y(n,I.t+9,0,Rt(t*9-3)*34,0)},air(n,t,e){Y(n,I.ho,0,.02,0),Y(n,I.hr,-6,0,0),Y(n,I.cr,4,0,0),Y(n,I.er,-14,0,0),n[I.len]=.08,Y(n,I.ft,.03,.17,.3),Y(n,I.ft+3,-.03,.17,.3),Y(n,I.ft+6,.02,.15,-.28),Y(n,I.ft+9,-.02,.15,-.28),Y(n,I.t,30,0,0),Y(n,I.t+3,14,0,0),Y(n,I.t+6,8,0,0),Y(n,I.el,-25,0,-12),Y(n,I.ea,-25,0,12)},hiss(n,t,e){let i=Rt(t*30)*.5;Y(n,I.ho,0,.05,-.02),Y(n,I.hr,16,0,0),Y(n,I.cr,-6,0,i),Y(n,I.eo,0,-.07,.03),Y(n,I.er,-6+i,0,0),Y(n,I.ft,0,0,-.06),Y(n,I.ft+3,0,0,-.06),Y(n,I.ft+6,0,0,.05),Y(n,I.ft+9,0,0,.05),Y(n,I.el,-30,0,-30),Y(n,I.ea,-30,0,30),Y(n,I.t,-30,0,0),Y(n,I.t+3,-16,0,i*4),Y(n,I.t+6,-8,0,0),Y(n,I.t+9,0,0,0)}},Lv={swipe(n,t,e,i){let s=i?1:0,r=I.ft+s*3,a=s?1:-1,o=X(t,[[0,0],[.3,1],[.5,.15],[1,0]]),l=X(t,[[0,0],[.28,-.35],[.5,1],[.72,.7],[1,0]]);Lt(n,r,a*(.05*o-.02)+a*-.16*Math.max(0,l),.34*o+.1*Math.max(0,l),.34*l),Lt(n,I.ho,0,.01*o,.11*l),Lt(n,I.cr,-10*o+9*Math.max(0,l),-a*(14*o-24*Math.max(0,l)),0),Lt(n,I.er,5*o,a*8*o,-a*7*l)},bite(n,t){let e=X(t,[[0,0],[.3,-.4],[.5,1],[1,0]]);Lt(n,I.ho,0,-.02*e,.16*e),Lt(n,I.eo,0,-.02,.07*e),Lt(n,I.er,8*e,0,12*e),Lt(n,I.cr,8*e,0,0)},toss(n,t,e,i){let s=i?1:0,r=s?1:-1,a=X(t,[[0,0],[.34,1],[.5,.6],[1,0]]),o=X(t,[[0,0],[.34,-.6],[.5,1],[.75,.6],[1,0]]);Lt(n,I.hr,-16*a,0,0),Lt(n,I.ft+s*3,-r*.04,.4*a,.06+.26*o),Lt(n,I.cr,-4*a,-r*13*o,0),Lt(n,I.er,9*a,0,r*6*o),Lt(n,I.ho,0,0,.05*o)},cast(n,t,e){let i=X(t,[[0,0],[.28,1],[.72,1],[1,0]]),s=Rt(t*26)*.03*i;Lt(n,I.ho,0,.05*i,-.06*i),Lt(n,I.hr,-44*i,0,0),Lt(n,I.cr,-6*i,0,0),Lt(n,I.er,30*i,0,0),Lt(n,I.ft,.05*i,.52*i+s,.13*i),Lt(n,I.ft+3,-.05*i,.52*i-s,.13*i),Lt(n,I.ft+6,.02*i,0,.09*i),Lt(n,I.ft+9,-.02*i,0,.09*i)},yowl(n,t){let e=X(t,[[0,0],[.2,-.5],[.38,1],[.8,.9],[1,0]]),i=Rt(t*70)*e;Lt(n,I.eo,0,.02*e,.05*e),Lt(n,I.er,-16*e+i,0,i*1.5),Lt(n,I.cr,-7*e,0,0),Lt(n,I.ho,0,0,.04*e),Lt(n,I.el,-14*e,0,-16*e),Lt(n,I.ea,-14*e,0,16*e)},hit(n,t){let e=X(t,[[0,1],[.35,.8],[1,0]]);Lt(n,I.ho,0,-.03*e,-.07*e),Lt(n,I.er,-10*e,0,7*e),Lt(n,I.el,0,0,-18*e),Lt(n,I.ea,0,0,18*e)},stomp(n,t){let e=X(t,[[0,0],[.35,1],[.52,-.25],[1,0]]);Lt(n,I.ho,0,.1*Math.max(0,e)+.05*Math.min(0,e),0),Lt(n,I.hr,-34*Math.max(0,e),0,0),Lt(n,I.ft,0,.42*Math.max(0,e),.1*Math.max(0,e)),Lt(n,I.ft+3,0,.42*Math.max(0,e),.1*Math.max(0,e)),Lt(n,I.er,18*Math.max(0,e),0,0)},lick(n,t){let e=X(t,[[0,0],[.12,1],[.88,1],[1,0]]),i=Rt(t*34)*e;Lt(n,I.ft,-.07*e,.44*e+i*.02,.19*e),Lt(n,I.er,15*e+i*5,12*e,10*e),Lt(n,I.cr,0,6*e,0)},stretch(n,t){let e=X(t,[[0,0],[.25,1],[.7,1],[1,0]]);Lt(n,I.ho,0,.1*e,-.05*e),Lt(n,I.hr,32*e,0,0),Lt(n,I.cr,-2*e,0,0),Lt(n,I.ft,0,0,.2*e),Lt(n,I.ft+3,0,0,.2*e),Lt(n,I.er,-38*e,0,0)},spin(){}},Fi=new Yt,Kr=new Yt,Yr=new Yt,a0=new oi,Mc=new pi(0,0,0,"YXZ"),xf=new U,_f=new U,Dv=new U(0,-1,0),wc=class{constructor(t,e=0){this.pv=t.pivots,this.ph=e*2.399,this.side=e&1?1:-1,this.cur=new Float32Array(I.N),this.tgt=new Float32Array(I.N),this.sum=new Float32Array(I.N),this.bones=Array.from({length:15},()=>new Yt),this.loc=this.pv.map(()=>new Yt),this.pose="stand",this.rate=12,this.acts=[],this.wp=0,this.stride=1,this.sway=1,this.tailV=0,this.headYaw=0,this.headPitch=0,this.face={blink:1,next:1+e*.77%3,mode:0,mouth:0,open:1,hold:0}}tailIdle(t,e,i){let s=this.ph;Y(t,I.t,Rt(e*.9+s)*7*i,Rt(e*1.4+s)*14*i,0),Y(t,I.t+3,Rt(e*.9+s-.5)*8*i,Rt(e*1.4+s-.7)*15*i,0),Y(t,I.t+6,Rt(e*.9+s-1)*10*i,Rt(e*1.4+s-1.4)*17*i,0),Y(t,I.t+9,Rt(e*.9+s-1.5)*14*i,Rt(e*1.4+s-2.1)*20*i,0)}attack(t,e,i,s){if(!Ni[t]){this.play("swipe",e,s>0);return}this.acts=this.acts.filter(r=>!r.atk),this.acts.push({atk:Ni[t].f,t:0,dur:e,st:i,v:s}),this.acts.length>4&&this.acts.shift()}play(t,e=.4,i=0){this.acts.push({name:t,t:0,dur:e,v:i}),this.acts.length>3&&this.acts.shift()}snap(){this.update(0,0,null,!0)}update(t,e,i,s){let r=this.tgt,a=this.cur;r.fill(0),Sc[this.pose](r,t,this);let o=s?1:1-Math.exp(-e*this.rate);for(let g=0;g<I.N;g++)a[g]+=(r[g]-a[g])*o;let l=this.sum;l.set(a);for(let g=this.acts.length-1;g>=0;g--){let m=this.acts[g];m.t+=e/m.dur,m.t>=1?this.acts.splice(g,1):m.atk?m.atk(l,m.t<m.st?m.t/m.st:1+(m.t-m.st)/(1-m.st),m.v,m.t*m.dur,this):Lv[m.name](l,m.t,this,m.v)}if(i&&(l[I.ro]||l[I.ro+1]||l[I.ro+2]||l[I.rr]||l[I.rr+1]||l[I.rr+2]||l[I.sq])){let g=Math.max(.4,1+l[I.sq]),m=1/Math.sqrt(g);Mc.set(l[I.rr]*jr,l[I.rr+1]*jr,l[I.rr+2]*jr),Yr.makeTranslation(l[I.ro],l[I.ro+1]+.42,l[I.ro+2]),Fi.makeRotationFromEuler(Mc),Yr.multiply(Fi),Fi.makeTranslation(0,-.42,0),Yr.multiply(Fi),Kr.makeScale(m,g,m),Yr.multiply(Kr),Yr.premultiply(i),i=Yr}l[I.er]+=this.headPitch,l[I.er+1]+=this.headYaw;let c=this.pv,h=this.loc,f=(g,m,x,A,M=1)=>{let E=c[g],T=m<0?[0,0,0]:c[m];Mc.set(A[0]*jr,A[1]*jr,A[2]*jr),Fi.makeRotationFromEuler(Mc),M!==1&&(Kr.makeScale(1,1,M),Fi.multiply(Kr)),Fi.setPosition(E[0]-T[0]+x[0],E[1]-T[1]+x[1],E[2]-T[2]+x[2]),m<0?h[g].copy(Fi):h[g].multiplyMatrices(h[m],Fi)},d=g=>[l[g],l[g+1],l[g+2]],u=[0,0,0],p=l[I.len];f(0,-1,u,u),f(1,0,d(I.ho),d(I.hr)),f(2,1,[0,0,p],d(I.cr));let v=d(I.eo);v[2]+=p*.3,f(3,2,v,d(I.er)),f(4,3,u,d(I.el)),f(5,3,u,d(I.ea));for(let g=0;g<4;g++)f(10+g,g?9+g:1,u,d(I.t+g*3));f(14,2,u,u);for(let g=0;g<4;g++){let m=6+g,x=c[m],A=g<2?2:1,M=c[A];xf.set(x[0]-M[0],x[1]-M[1],x[2]-M[2]).applyMatrix4(h[A]),_f.set(x[0]+l[I.ft+g*3],.05+l[I.ft+g*3+1],x[2]+.012+l[I.ft+g*3+2]).sub(xf);let E=x[1]-.05,T=Iv(_f.length()/E,.34,1.75);a0.setFromUnitVectors(Dv,_f.normalize()),Fi.makeRotationFromQuaternion(a0),Kr.makeScale(1,T,1),Fi.multiply(Kr),Fi.setPosition(xf),h[m].copy(Fi)}for(let g=0;g<15;g++){let m=c[g];Fi.makeTranslation(-m[0],-m[1],-m[2]),this.bones[g].multiplyMatrices(h[g],Fi),i&&this.bones[g].premultiply(i)}}faceStep(t,e){let i=this.face;i.next-=t,i.next<0&&(i.bl=.16,i.next=1.6+((this.ph*7.13+i.next*91)%1+1)%1*3.4),i.bl=Math.max(0,(i.bl||0)-t);let s=i.bl>0?Math.abs(i.bl/.16-.5)*2:1;i.hold>0&&(i.hold-=t,i.hold<=0&&(i.tm=0,i.tmo=0)),e.uEye.value.set(Math.min(s,i.open),Math.min(s,i.open),i.hold>0&&i.tm!==void 0?i.tm:i.mode,0),e.uMo.value.z=i.hold>0&&i.tmo?i.tmo:i.mouth}emote(t,e,i){let s=this.face;s.tm=t,s.tmo=e,s.hold=i}};var Jr=new Map,kv="app/models/";function Nv(n){let t=new DataView(n),e=t.getUint32(0,!0),i=JSON.parse(new TextDecoder().decode(new Uint8Array(n,4,e))),s=4+e,r=new Uint8Array(n,s,i.vl);s+=i.vl;let a=new Uint8Array(n,s,i.il),o=new Uint8Array(i.n*20),l=new Uint8Array(i.t*4);if(xc.decodeVertexBuffer(o,i.n,20,r),xc.decodeIndexBuffer(l,i.t,4,a),i.geo=i0(o,i.n,new Uint32Array(l.buffer)),!i.prop){let c=new DataView(o.buffer),h=0;for(let f=0;f<i.n;f++){let d=o[f*20+6];d>=3&&d<=5&&(h=Math.max(h,c.getInt16(f*20+2,!0)))}i.tall=h/32767*i.s}return i}function bn(n){return Jr.has(n)||Jr.set(n,(async()=>{await xc.ready;for(let t=0;;t++)try{let e=await fetch(kv+n+".bin"+(globalThis.__V?"?v="+globalThis.__V:""));if(!e.ok)throw new Error(e.status+" "+n);let i=Nv(await e.arrayBuffer());return Jr.get(n).done=i,i}catch(e){if(t>2)throw Jr.delete(n),e;await new Promise(i=>setTimeout(i,500*(t+1)))}})()),Jr.get(n)}var o0=n=>Jr.get(n)?.done,Fv=1,Tc=class{constructor(t,e={}){this.meta=t,this.rig=new wc(t,e.seed??Fv++);let i=e0(t,this.rig.bones);this.u=i.u,this.mats=i,this.pos=new U,this.yaw=0,this.scale=t.size||1,this.sq=1,this.world=new Yt,this.visible=!0,this.lift=0,this.tilt=0,this.group=new qn,this.group.matrixAutoUpdate=!1;let s=(r,a)=>{let o=new qe(t.geo,r);return o.frustumCulled=!1,o.matrixAutoUpdate=!1,o.renderOrder=a,o};this.mesh=s(i.main,2),this.line=s(i.line,1),this.shadow=s(i.depth,0),this.group.add(this.mesh,this.line)}update(t,e,i){let s=this.scale,r=this.world,a=s*this.sq,o=s/Math.sqrt(this.sq);Ac.setFromEuler(Uv.set(this.tilt,this.yaw,this.roll||0,"YXZ")),r.compose(Ov.set(this.pos.x,this.pos.y+this.lift,this.pos.z),Ac,l0.set(o,a,o)),this.rig.update(t,e,r,i),this.rig.faceStep(e,this.u),this.group.visible=this.shadow.visible=this.visible}dispose(){this.mats.main.dispose(),this.mats.line.dispose(),this.mats.depth.dispose(),this.group.removeFromParent(),this.shadow.removeFromParent()}},Ec=class{constructor(t,e={}){this.meta=t;let i=Wr(t);this.u=i.u,this.mats=i,this.pos=new U,this.rot=new pi(0,0,0,"YXZ"),this.scale=e.scale||1,this.sq=1,this.visible=!0,this.group=new qn;let s=(r,a)=>{let o=new qe(t.geo,r);return o.frustumCulled=!1,o.matrixAutoUpdate=!1,o.renderOrder=a,o};this.mesh=s(i.main,2),this.group.matrixAutoUpdate=!1,this.group.add(this.mesh),e.line!==!1&&(this.line=s(i.line,1),this.group.add(this.line)),this.shadow=s(i.depth,0),this.parts=[this.mesh,this.line,this.shadow].filter(Boolean),this.update()}update(){let t=this.scale;Ac.setFromEuler(this.rot),yf.compose(this.pos,Ac,l0.set(t/Math.sqrt(this.sq),t*this.sq,t/Math.sqrt(this.sq)));for(let e of this.parts)e.matrix.copy(yf),e.matrixWorld.copy(yf);this.group.visible=this.shadow.visible=this.visible}dispose(){this.mats.main.dispose(),this.mats.line.dispose(),this.mats.depth.dispose(),this.group.removeFromParent(),this.shadow.removeFromParent()}},yf=new Yt,Ac=new oi,Uv=new pi,Ov=new U,l0=new U;var we=Math.PI*2,Zr=(n,t)=>{let e=document.createElement("canvas");return e.width=n,e.height=t,e},h0={me:["#f4efdf","#3f8f7a","#d9503f","#1f5f54","#f0b93a"],night:["#f6e2c0","#e2673a","#f0b93a","#8f2f22","#3f8f7a"],temple:["#f3dcb0","#c5332a","#e9a92e","#7a1c1a","#2f7f63"],harbor:["#e6f0f2","#2f78b5","#7fc0dc","#1b4170","#f0785a"],mansion:["#f5e8f0","#8f5ab4","#e39ac0","#4f2c6e","#f0c04a"],village:["#eeeacb","#7a9444","#d8b04a","#43552a","#c8452f"],books:["#e9ecf4","#3c62a6","#a9bce0","#20345f","#d98a4a"],wild:["#e8efd2","#4f9a5c","#b8cf6a","#225038","#e39a3a"],foe:["#d9d3cb","#8a8078","#b9aea2","#4a423c","#c8452f"]},Rc=Object.keys(h0),Ns=(n,t,e,i)=>{n.beginPath(),n.moveTo(0,-t),n.bezierCurveTo(i,-(t+(e-t)*.35),i*.8,-(t+(e-t)*.8),0,-e),n.bezierCurveTo(-i*.8,-(t+(e-t)*.8),-i,-(t+(e-t)*.35),0,-t),n.closePath()},c0=(n,t)=>{n.beginPath();for(let e=0;e<6;e++){let i=(e+.5)/6*we;n.lineTo(Math.cos(i)*t,Math.sin(i)*t)}n.closePath()},ni=(n,t,e=0,i=6)=>{for(let s=0;s<i;s++)n.save(),n.rotate(s/i*we+e),t(s),n.restore()},zv={me(n,[t,e,i,s,r]){ni(n,()=>{Ns(n,40,206,62),n.fillStyle=e,n.fill(),Ns(n,74,176,30),n.fillStyle=t,n.fill()}),ni(n,()=>{Ns(n,30,128,30),n.fillStyle=i,n.fill(),n.beginPath(),n.arc(0,-190,13,0,we),n.fillStyle=r,n.fill()},we/12)},night(n,[t,e,i,s,r]){ni(n,()=>{n.beginPath(),n.moveTo(-58,-92),n.quadraticCurveTo(-70,-150,0,-214),n.quadraticCurveTo(70,-150,58,-92),n.quadraticCurveTo(0,-52,-58,-92),n.fillStyle=e,n.fill(),n.beginPath(),n.moveTo(-26,-102),n.quadraticCurveTo(-34,-140,0,-176),n.quadraticCurveTo(34,-140,26,-102),n.fillStyle=i,n.fill()}),ni(n,()=>{n.beginPath(),n.arc(0,-172,16,0,we),n.fillStyle=r,n.fill()},we/12)},temple(n,[t,e,i,s,r]){ni(n,()=>{n.lineWidth=20,n.lineJoin="miter",n.strokeStyle=e,n.beginPath(),n.moveTo(-74,-196),n.lineTo(74,-196),n.lineTo(74,-124),n.lineTo(-34,-124),n.lineTo(-34,-160),n.lineTo(36,-160),n.stroke()}),ni(n,()=>{Ns(n,20,106,34),n.fillStyle=i,n.fill()},we/12)},harbor(n,[t,e,i,s,r]){ni(n,()=>{for(let[a,o]of[[78,e],[56,t],[38,i],[18,t]])n.beginPath(),n.arc(0,-206,a,0,Math.PI),n.fillStyle=o,n.fill()}),ni(n,()=>{for(let[a,o]of[[56,e],[36,t],[20,i]])n.beginPath(),n.arc(0,-118,a,0,Math.PI),n.fillStyle=o,n.fill()},we/12)},mansion(n,[t,e,i,s,r]){ni(n,()=>{Ns(n,50,210,44),n.fillStyle=e,n.fill(),n.beginPath(),n.arc(0,-132,15,0,we),n.fillStyle=r,n.fill(),n.strokeStyle=e,n.lineWidth=11,n.beginPath(),n.arc(46,-150,34,2.4,5.6),n.stroke(),n.beginPath(),n.arc(-46,-150,34,-2.4,.75,!1),n.stroke()}),ni(n,()=>{Ns(n,20,104,28),n.fillStyle=i,n.fill()},we/12)},village(n,[t,e,i,s,r]){ni(n,()=>{n.save(),n.translate(0,-146),ni(n,()=>{n.beginPath(),n.arc(0,-27,21,0,we),n.fillStyle=e,n.fill()},0,5),n.beginPath(),n.arc(0,0,13,0,we),n.fillStyle=i,n.fill(),n.restore()}),ni(n,()=>{n.strokeStyle=s,n.lineWidth=9,n.beginPath(),n.moveTo(0,-64),n.lineTo(0,-214),n.stroke()},we/12)},books(n,[t,e,i,s,r]){ni(n,()=>{n.fillStyle=e,n.beginPath(),n.moveTo(0,-84),n.lineTo(58,-150),n.lineTo(0,-212),n.lineTo(-58,-150),n.closePath(),n.fill(),n.fillStyle=t,n.beginPath(),n.moveTo(0,-116),n.lineTo(30,-150),n.lineTo(0,-182),n.lineTo(-30,-150),n.closePath(),n.fill(),n.fillStyle=r,n.fillRect(-7,-157,14,14)}),ni(n,()=>{n.fillStyle=i,n.beginPath(),n.moveTo(0,-36),n.lineTo(40,-98),n.lineTo(0,-150),n.lineTo(-40,-98),n.closePath(),n.fill()},we/12)},wild(n,[t,e,i,s,r]){ni(n,()=>{n.save(),Ns(n,34,216,54),n.fillStyle=e,n.fill(),n.strokeStyle=t,n.lineWidth=7,n.beginPath(),n.moveTo(0,-50),n.lineTo(0,-196);for(let a of[-90,-124,-158])n.moveTo(0,a),n.lineTo(26,a-24),n.moveTo(0,a),n.lineTo(-26,a-24);n.stroke(),n.restore()}),ni(n,()=>{n.beginPath(),n.arc(0,-150,17,0,we),n.fillStyle=r,n.fill(),Ns(n,30,112,20),n.fillStyle=i,n.fill()},we/12)},foe(n,[t,e,i,s,r]){ni(n,()=>{n.fillStyle=e,n.beginPath(),n.moveTo(-50,-196),n.lineTo(50,-196),n.lineTo(18,-96),n.lineTo(-18,-96),n.closePath(),n.fill()}),ni(n,()=>{n.fillStyle=i,n.beginPath(),n.arc(0,-150,20,0,we),n.fill()},we/12)}};function f0(){let n=Zr(1536,1536),t=n.getContext("2d");return Rc.forEach((e,i)=>{let s=h0[e];t.save(),t.translate(i%3*512+256,(i/3|0)*512+256),t.beginPath(),t.rect(-256,-256,512,512),t.clip(),t.fillStyle=s[0],t.fillRect(-256,-256,512,512),zv[e](t,s),t.beginPath(),t.arc(0,0,40,0,we),t.fillStyle=s[3],t.fill(),t.beginPath(),t.arc(0,0,24,0,we),t.fillStyle=s[4],t.fill(),t.lineWidth=13,t.strokeStyle=s[3],c0(t,250),t.stroke(),t.lineWidth=5,t.strokeStyle=s[2],c0(t,234),t.stroke();for(let r=0;r<260;r++){t.globalAlpha=Math.random()*.07,t.fillStyle=Math.random()<.5?"#3a2a1c":"#ffffff";let a=Math.random()*26+3;t.beginPath(),t.ellipse(Math.random()*512-256,Math.random()*512-256,a,a*.6,Math.random()*6,0,we),t.fill()}t.globalAlpha=1,t.restore()}),$r(n)}var $r=(n,t)=>{let e=new Zn(n);return e.colorSpace=Si,e.anisotropy=4,e.generateMipmaps=!0,e.minFilter=Bi,t&&(e.wrapS=e.wrapT=Ir),e};function d0(){let t=Zr(1024,1024),e=t.getContext("2d"),i=6,s=1024/i;e.fillStyle="#6a4434",e.fillRect(0,0,1024,1024);for(let r=0;r<i;r++)for(let a=0;a<i;a++){let o=11+Math.random()*7,l=44+Math.random()*9,c=r*s+4,h=a*s+4,f=s-8;e.fillStyle=`hsl(${o} 42% ${l}%)`,e.beginPath(),e.roundRect(c,h,f,f,7),e.fill();let d=e.createLinearGradient(c,h,c+f,h+f);d.addColorStop(0,"rgba(255,225,190,.14)"),d.addColorStop(1,"rgba(40,10,0,.14)"),e.fillStyle=d,e.fill()}for(let r=0;r<2600;r++){e.globalAlpha=Math.random()*.1,e.fillStyle=["#2c1810","#f5d9b8","#5f7a4a"][Math.random()*3|0];let a=Math.random()*9+1;e.beginPath(),e.ellipse(Math.random()*1024,Math.random()*1024,a,a*.7,0,0,we),e.fill()}return e.globalAlpha=1,$r(t,!0)}function u0(){let t=Zr(1024,1024),e=t.getContext("2d");e.fillStyle="#2c5a52",e.fillRect(0,0,1024,1024);let i=["#dfe6d8","#8fb8a8","#16352f","#c9a25a","#f4f1e6","#5f8f82","#b5573f"];for(let s=0;s<5200;s++){e.fillStyle=i[Math.random()*i.length|0],e.globalAlpha=.5+Math.random()*.5;let r=Math.random()*1024,a=Math.random()*1024,o=1.5+Math.random()**2*8,l=Math.random()*6;e.beginPath();for(let c=0;c<5;c++){let h=l+c/5*we,f=o*(.6+Math.random()*.5);e.lineTo(r+Math.cos(h)*f,a+Math.sin(h)*f*.8)}e.fill()}return e.globalAlpha=1,$r(t,!0)}function p0(){let e=Zr(2048,768),i=e.getContext("2d"),s=Zr(2048/2,768/2),r=s.getContext("2d");r.scale(.5,.5),r.fillStyle="#000",r.fillRect(0,0,2048,768),i.fillStyle="#8e4a36",i.fillRect(0,0,2048,768);for(let f=0,d=0;f<768;f+=26,d++)for(let u=-40+(d&1)*34;u<2048;u+=68)i.fillStyle=`hsl(${10+Math.random()*8} ${44+Math.random()*10}% ${38+Math.random()*11}%)`,i.fillRect(u+2,f+2,64,22);i.fillStyle="#9ccbb8",i.fillRect(0,518,2048,250),i.fillStyle="#7fb3a0",i.fillRect(0,510,2048,12);for(let f=0;f<2048;f+=64)i.fillStyle="rgba(30,80,70,.16)",i.fillRect(f,522,3,246);for(let f=0;f<420;f++)i.globalAlpha=Math.random()*.15,i.fillStyle=Math.random()<.6?"#eaf6ee":"#4f7a6c",i.beginPath(),i.ellipse(Math.random()*2048,768-Math.random()*240,Math.random()*26+3,Math.random()*12+2,0,0,we),i.fill();i.globalAlpha=1;let a=(f,d,u,p,v)=>{i.fillStyle="#e9e2cf",i.fillRect(f-20,d-20,u+40,p+40),i.fillStyle="#3a5f58",i.fillRect(f-8,d-8,u+16,p+16);let g=i.createLinearGradient(0,d,0,d+p);g.addColorStop(0,"#50685f"),g.addColorStop(1,"#8a8a62"),i.fillStyle=g,i.fillRect(f,d,u,p);let m=r.createLinearGradient(0,d,0,d+p);m.addColorStop(0,"#e0913a"),m.addColorStop(1,"#ffcf7a"),r.fillStyle=m,r.fillRect(f,d,u,p);for(let[x,A,M]of[[i,"#f1f4ec",7],[r,"#000000",8]]){x.strokeStyle=A,x.lineWidth=M,x.beginPath();for(let E=1;E<4;E++)x.moveTo(f+u*E/4,d),x.lineTo(f+u*E/4,d+p);x.moveTo(f,d+p*.5),x.lineTo(f+u,d+p*.5),x.stroke(),x.lineWidth=M*.8;for(let E=0;E<4;E++)for(let T=0;T<2;T++){let b=f+u*(E+.5)/4,w=d+p*(T+.5)/2,D=u/8-7;if(x.beginPath(),v)for(let C=0;C<5;C++){let F=C/5*we-1.57;x.moveTo(b,w),x.arc(b+Math.cos(F)*D*.55,w+Math.sin(F)*D*.55,D*.42,0,we)}else x.arc(b,w,D,0,we),x.moveTo(b-D,w),x.quadraticCurveTo(b,w-D*.9,b+D,w),x.quadraticCurveTo(b,w+D*.9,b-D,w);x.stroke()}}};a(250,210,330,300,1),a(1468,210,330,300,0),a(-120,210,250,300,0),a(1930,210,250,300,1);let o=794,l=460,c=130;i.fillStyle="#d9cfb6",i.fillRect(o-34,c-34,l+68,768-c+34),i.fillStyle="#5b1d18",i.fillRect(o-10,c-10,l+20,768);for(let f of[0,1]){let d=o+f*l/2+5,u=l/2-10,p=i.createLinearGradient(d,0,d+u,0);p.addColorStop(0,"#b3362a"),p.addColorStop(1,"#98291f"),i.fillStyle=p,i.fillRect(d,c,u,768),i.strokeStyle="#7a1f18",i.lineWidth=7,i.strokeRect(d+20,c+24,u-40,210),i.strokeRect(d+20,c+262,u-40,330),i.fillStyle="#e9b84a",i.beginPath(),i.arc(f?d+24:d+u-24,c+340,15,0,we),i.fill()}let h=(f,d,u,p,v,g)=>{i.fillStyle="#d8382c",i.fillRect(f,d,u,p),i.strokeStyle="#f0b93a",i.lineWidth=4,i.strokeRect(f+5,d+5,u-10,p-10),i.fillStyle="#241210",i.textAlign="center",i.textBaseline="middle";let m=g?u*.62:p*.66;i.font=`900 ${m}px "Chiron GoRound TC", "Noto Serif TC", serif`,[...v].forEach((x,A)=>g?i.fillText(x,f+u/2,d+p*(A+.5)/v.length):i.fillText(x,f+u*(A+.5)/v.length,d+p/2))};return h(o-78,150,58,470,"\u7F50\u7F50\u6EFF\u5009\u5E74\u5E74\u6709\u9B5A",1),h(o+l+20,150,58,470,"\u7D19\u7BB1\u6210\u5806\u65E5\u65E5\u597D\u7720",1),h(o+90,46,l-180,62,"\u55B5\u4E8B\u5982\u610F",0),i.fillStyle="#8a8f8a",i.fillRect(0,746,2048,22),[$r(e),$r(s)]}function m0(){let t=Zr(512,512),e=t.getContext("2d");e.fillStyle="#4a2218",e.fillRect(0,0,512,512);let i=8,s=512/i;for(let r=0;r<6;r++)for(let a=0;a<i;a++){let o=a*s,l=r*512/6,c=10+Math.random()*8,h=30+Math.random()*9,f=e.createLinearGradient(o,0,o+s,0);f.addColorStop(0,`hsl(${c} 52% ${h*.45}%)`),f.addColorStop(.35,`hsl(${c} 50% ${h*1.25}%)`),f.addColorStop(.7,`hsl(${c} 52% ${h}%)`),f.addColorStop(1,`hsl(${c} 52% ${h*.4}%)`),e.fillStyle=f,e.beginPath(),e.moveTo(o+3,l-8),e.lineTo(o+s-3,l-8),e.lineTo(o+s-3,l+512/6-12),e.quadraticCurveTo(o+s/2,l+512/6+14,o+3,l+512/6-12),e.fill(),e.strokeStyle="rgba(30,8,4,.55)",e.lineWidth=4,e.beginPath(),e.moveTo(o+3,l+512/6-12),e.quadraticCurveTo(o+s/2,l+512/6+14,o+s-3,l+512/6-12),e.stroke()}return $r(t,!0)}var Qa=1.18,Mf=4.98,wf=.35,ns=n=>[(Ue[n][0]-2.75)*Qa,(Ue[n][1]-3.5*vf)*Qa],Lc=n=>{if(n<24){let[t,e]=ns(Nn(n,0));return[t,.05,e]}return[(n-28)*.8,wf,Mf]},Be=(n,t,e)=>[n,t,e],Cc=[{d:[.5,.95,.42],k:Be(.92,.82,.66),s:Be(.4,.45,.52),g:Be(.28,.24,.2),r:Be(.55,.55,.55),l:0,e:1,b:"#8fb0a0"},{d:[.95,.62,.3],k:Be(1.05,.66,.36),s:Be(.36,.34,.5),g:Be(.3,.21,.2),r:Be(.95,.6,.4),l:.35,e:1,b:"#c98a66"},{d:[-.7,.85,.25],k:Be(.44,.42,.62),s:Be(.3,.33,.56),g:Be(.24,.2,.28),r:Be(.62,.55,.85),l:.8,e:1.06,b:"#3f4a72"},{d:[-.45,.95,.45],k:Be(.42,.52,.8),s:Be(.25,.31,.5),g:Be(.2,.18,.25),r:Be(.5,.65,1),l:1,e:1.1,b:"#1f2a4a"},{d:[.25,1,.5],k:Be(.52,.46,.8),s:Be(.28,.25,.48),g:Be(.22,.17,.27),r:Be(.8,.55,1),l:1,e:1.1,b:"#2c2350"},{d:[.85,.6,-.15],k:Be(1,.74,.62),s:Be(.42,.42,.56),g:Be(.3,.25,.28),r:Be(1,.75,.7),l:.45,e:1.04,b:"#d8a8a0"}],g0=["\u4E0B\u5348","\u9EC3\u660F","\u5165\u591C","\u6DF1\u591C","\u534A\u591C\u4E09\u9EDE","\u5929\u4EAE"],Bv="in vec4 aT; in vec4 aH; out vec3 vW,vN; out vec2 vU; out vec4 vT,vH; out float vTop; void main(){ vec4 w=instanceMatrix*vec4(position,1.); w.y+=aT.z; vW=w.xyz; vN=normal; vTop=step(.9,normal.y); vU=uv; vT=aT; vH=aH; gl_Position=projectionMatrix*viewMatrix*w; }",Gv=`in vec3 vW,vN; in vec2 vU; in vec4 vT,vH; in float vTop; out vec4 o; uniform sampler2D uTile; uniform float uDim;
void main(){ float ti=floor(vT.x+.5); vec2 cell=vec2(mod(ti,3.),floor(ti/3.+.01)); vec2 uv=(cell+clamp(vU,.004,.996))/3.; uv.y=1.-uv.y; vec3 c=vTop>.5?texture(uTile,uv).rgb:vec3(.55,.47,.38); c=lin(c)*vT.y*mix(1.,.74,uLamp); vec2 q=vU-.5; float e=max(abs(q.x)*1.1547,abs(q.x)*.57735+abs(q.y)); // \u516D\u89D2\u5F62\u5167\u7684\u8DDD\u96E2
 vec3 V=normalize(cameraPosition-vW); vec3 L=lit(c,normalize(vN),vW,V,mix(1.,.72,smoothstep(.40,.5,e)),vTop*.35,0.,0.);
 if(vTop>.5){ float ring=smoothstep(.34,.47,e); L=mix(L,vH.rgb*1.2,vH.a*mix(.34,.95,ring)*(.85+.15*sin(uTime*5.))); } float gy=dot(L,vec3(.3,.55,.15)); L=mix(vec3(gy),L,mix(.72,1.,uDim))*mix(.55,1.,uDim); o=vec4(tone(L),1.); }`,Sf="out vec3 vW,vN; out vec2 vU; void main(){ vec4 w=modelMatrix*vec4(position,1.); vW=w.xyz; vN=normalize(mat3(modelMatrix)*normal); vU=uv; gl_Position=projectionMatrix*viewMatrix*w; }",Hv=`in vec3 vW,vN; in vec2 vU; out vec4 o; uniform sampler2D uMap,uGlow; uniform vec4 uP; uniform float uDim; // x \u5149\u6FA4 y \u767C\u5149 z \u9060\u8655\u8B8A\u6697
void main(){ vec3 c=lin(texture(uMap,vU).rgb)*mix(1.,.46,uLamp); vec3 V=normalize(cameraPosition-vW); vec3 L=lit(c,normalize(vN),vW,V,1.,uP.x,0.,0.); if(uP.y>.5){ vec3 g=lin(texture(uGlow,vU).rgb); L=mix(L,g*1.9,uLamp*max(max(g.r,g.g),g.b)); } float d=length(vW.xz*vec2(.8,1.)); L*=mix(1.,mix(.3,1.,smoothstep(17.,6.5,d)),uP.z)*mix(.6,1.,uDim); o=vec4(tone(L),1.); }`,Pc={value:1},Qr=(n,t,e,i={})=>{let s=new ti({glslVersion:gn,vertexShader:Sf,fragmentShader:Ds+ks+Hv,uniforms:{...Ce,uDim:Pc,uMap:{value:e},uGlow:{value:i.glow||e},uP:{value:new de(i.gloss||0,i.glow?1:0,i.fade??.8,0)}}}),r=new ir(n,t);if(i.uv){let o=r.attributes.uv;for(let l=0;l<o.count;l++)o.setXY(l,i.uv[0]+o.getX(l)*i.uv[2],i.uv[1]+o.getY(l)*i.uv[3])}let a=new qe(r,s);return a.frustumCulled=!1,a},Ic=class{constructor(t,e={}){let i=this.r=new pc({canvas:t,antialias:e.aa!==!1,powerPreference:"high-performance",preserveDrawingBuffer:!!e.keep});i.outputColorSpace=us,i.autoClear=!1,i.info.autoReset=!1,this.maxDpr=e.dpr||2,this.dpr=1,this.scene=new $s,this.scene.matrixWorldAutoUpdate=!0,this.cam=new Pi(30,1,1,90),this.sh=new vc(e.shadow||1536),this.t=0,this.shake=0,this.pitch=47,this.reg=null,this.regT=null,this.sky=0,this.skyT=0,this.off=[0,0],this.dist=20,this.time={value:0},this.dim=1,this.dip=0,this.build()}build(){let t=new La(.5*Qa/Math.cos(Math.PI/6)*.968,.5*Qa/Math.cos(Math.PI/6)*.985,.09,6,1),e=t.attributes.position,i=t.attributes.uv,s=.5*Qa/Math.cos(Math.PI/6);for(let E=0;E<e.count;E++)i.setXY(E,e.getX(E)/(2*s)+.5,e.getZ(E)/(2*s)+.5);let r=this.tileN=57,a=this.tiles=new tr(t,new ti({glslVersion:gn,vertexShader:Bv,fragmentShader:Ds+ks+Gv,uniforms:{...Ce,uTile:{value:f0()},uDim:Pc}}),48);a.frustumCulled=!1;let o=new Yt;this.aT=new Jn(new Float32Array(192),4),this.aH=new Jn(new Float32Array(192),4),t.setAttribute("aT",this.aT),t.setAttribute("aH",this.aH);for(let E=0;E<48;E++){let[T,b]=ns(E);a.setMatrixAt(E,o.makeTranslation(T,.005,b)),this.aT.setXYZW(E,0,.94+E*7919%13/110,0,0)}this.scene.add(a),this.hl=new Map;let l=d0(),c=this.floor=Qr(44,44,l,{uv:[0,0,9,9],gloss:.06,fade:1});c.rotation.x=-Math.PI/2,c.position.y=-.07,this.scene.add(c);let h=Qr(8.9,8.35,u0(),{uv:[0,0,2.4,2.25],gloss:.5,fade:0});h.rotation.x=-Math.PI/2,h.position.set(0,-.035,0),this.scene.add(h);let f=new ti({glslVersion:gn,vertexShader:Sf,fragmentShader:Ds+ks+"in vec3 vW,vN; in vec2 vU; out vec4 o; void main(){ o=vec4(tone(lit(lin(vec3(.86,.66,.30)),normalize(vN),vW,normalize(cameraPosition-vW),1.,.8,.05,0.)),1.);}",uniforms:Ce});for(let[E,T,b,w]of[[0,-4.06,8.72,.05],[0,4.06,8.72,.05],[-4.33,0,.05,8.12],[4.33,0,.05,8.12]]){let D=new qe(new ps(b,.05,w),f);D.position.set(E,-.028,T),this.scene.add(D)}let[d,u]=p0(),p=3.7,v=p*2048/768,g=-6.35,m=Qr(v,p,d,{glow:u,fade:.25});m.position.set(0,p/2-.07,g),this.scene.add(m);let x=v*.37;for(let E of[1,-1])for(let T of[0,1]){let b=Qr(x,p,d,{glow:u,uv:E*(T?-1:1)>0?[.37,0,-.37,1]:[0,0,.37,1],fade:.9});b.position.set(E*(v/2+x*(T+.5)),p/2-.07,g),this.scene.add(b)}for(let E of[1,-1]){let T=Qr(15,1.5,d,{uv:[0,.02,.36,.26],fade:1});T.rotation.y=-E*Math.PI/2,T.position.set(E*12.2,.68,.4),this.scene.add(T)}let A=Qr(44,9,m0(),{uv:[0,0,26,5],fade:.5});A.rotation.x=-Math.PI/2+.62,A.position.set(0,p-.18+Math.sin(.62)*4.5,g+.55-Math.cos(.62)*4.5),this.scene.add(A);let M=new qe(new ps(44,.16,.12),new ti({glslVersion:gn,vertexShader:Sf,fragmentShader:Ds+ks+"in vec3 vW,vN; in vec2 vU; out vec4 o; void main(){ o=vec4(tone(lit(lin(vec3(.34,.16,.10)),normalize(vN),vW,normalize(cameraPosition-vW),.8,.2,0.,0.)),1.);}",uniforms:Ce}));M.position.set(0,p-.22,g+.52),this.scene.add(M),this.setSky(0,!0)}async dress(){let t=[["bench",0,Mf,0,.93],["lamp",-2.15,-6,0,1.25,2.72],["lamp",2.15,-6,.4,1.25,2.72],["potA",-3.45,-5.55,.3,1.25],["potB",3.45,-5.55,0,1.3],["potC",-1.95,-5.85,0,1.1],["potC",4.35,-5.7,1,1.25],["jar",-4.75,-5.35,0,1.15],["potB",-6.1,-5.5,2,1.35],["stool",5.25,-4.9,.3,1.25],["fan",5.3,-4.9,-.7,1.1,.58],["crate",5.95,3.6,.35,1.25],["crate",6,3.55,.1,1.2,.55],["stool",-5.6,3.7,.5,1.25],["stool",-6.6,2.6,0,1.25],["teapot",-6.7,-.6,.4,1.5],["stool",-5.75,-2,.1,1.2],["stool",-7.9,.7,.9,1.2],["scooter",7,-.7,-.5,1.7],["potA",5.6,-3,1,1.35],["potC",6.3,-2.9,0,1.3],["potA",-5.7,-4.3,2,1.1],["tree",-9.6,-3.9,0,1.9],["tree",9.9,-4.2,2,2],["water",8.6,3.9,0,1.25],["jar",-8.6,3.6,1,1.45],["potB",-7.6,4.2,0,1.4],["potA",7.3,4.7,0,1.4],["boxc",5.35,1.35,-.3,1.05],["box",-5.45,1.25,.5,1.05],["slipper",1.25,-5.6,.25,1.15],["slipper",.86,-5.65,.05,1.15]],e=[...new Set(t.map(M=>M[0]))],i=Object.fromEntries(await Promise.all(e.map(async M=>[M,await bn(M)]))),s=0,r=0;for(let M of t)s+=i[M[0]].n,r+=i[M[0]].t;let a=new Float32Array(s*3),o=new Float32Array(s*3),l=new Uint8Array(s*4),c=new Uint8Array(s*4),h=new Uint32Array(r),f=0,d=0,u=new Yt,p=new oi,v=new U,g=new Wt;for(let[M,E,T,b,w,D=0]of t){let C=i[M],F=C.geo,O=F.attributes.position.array,k=F.attributes.aN.array;u.compose(v.set(E,D-.06,T),p.setFromEuler(new pi(0,b,0)),new U(w,w,w)),g.setFromMatrix4(u);for(let V=0;V<C.n;V++)v.set(O[V*4]/32767*C.s,O[V*4+1]/32767*C.s,O[V*4+2]/32767*C.s).applyMatrix4(u).toArray(a,(f+V)*3),v.set(k[V*4],k[V*4+1],k[V*4+2]).applyMatrix3(g).normalize().toArray(o,(f+V)*3);l.set(F.attributes.aC.array,f*4),c.set(F.attributes.aM.array,f*4);let G=F.index.array;for(let V=0;V<G.length;V++)h[d+V]=G[V]+f;f+=C.n,d+=G.length}let m=new zi;m.setAttribute("position",new Re(a,3)),m.setAttribute("aN",new Re(o,3)),m.setAttribute("aC",new Re(l,4,!0)),m.setAttribute("aM",new Re(c,4,!0)),m.setIndex(new Re(h,1));let x=Wr({s:1});this.decoU=x.u,x.u.uDeco.value=.52;let A=(M,E)=>{let T=new qe(m,M);return T.frustumCulled=!1,T.renderOrder=E,T};this.scene.add(A(x.main,0),A(x.line,-1)),this.sh.scene.add(A(x.depth,0)),Ce.uLampP.value[0].set(-2.3,2.3,-4.9,2.4),Ce.uLampP.value[1].set(2.3,2.3,-4.9,2.4),Ce.uLampP.value[2].set(-5.2,2.2,1.6,1.7),Ce.uLampP.value[3].set(5.2,2.2,1.6,1.7)}clan(t,e){let i=Rc.indexOf(t),s=Rc.indexOf(e);for(let r=0;r<48;r++)this.aT.setX(r,r<48/2?s:i);this.aT.needsUpdate=!0}light(t,e,i){this.hl.set(t,[e,i])}lights(t){t&&this.hl.clear()}setSky(t,e){this.skyT=Math.max(0,Math.min(Cc.length-1,t)),e&&(this.sky=this.skyT)}applySky(){let t=Math.min(Cc.length-2,this.sky|0),e=this.sky-t,i=Cc[t],s=Cc[t+1],r=(l,c)=>l+(c-l)*e,a=(l,c,h)=>l.value.setRGB(r(c[0],h[0]),r(c[1],h[1]),r(c[2],h[2]));Ce.uKeyDir.value.set(r(i.d[0],s.d[0]),r(i.d[1],s.d[1]),r(i.d[2],s.d[2])).normalize(),a(Ce.uKey,i.k,s.k),a(Ce.uSky,i.s,s.s),a(Ce.uGround,i.g,s.g),a(Ce.uRim,i.r,s.r),Ce.uLamp.value=r(i.l,s.l),Ce.uExpo.value=r(i.e,s.e);let o=new qt(i.b).lerp(new qt(s.b),e);o.convertLinearToSRGB(),this.r.setClearColor(o,1),this.bg="#"+o.getHexString()}resize(t,e,i){this.w=t,this.h=e,this.dpr=Math.min(this.maxDpr,i||1),this.r.setPixelRatio(this.dpr),this.r.setSize(t,e,!1),this.cam.aspect=t/e,Ce.uRes.value.set(t*this.dpr,e*this.dpr),this.regT&&this.region(this.regT,!0)}region(t,e){this.regT={...t,p:t.p??47+Math.max(0,Math.min(10,(t.h/t.w-.82)*34))},(e||!this.reg)&&(this.reg={...this.regT},this.box=this.goal())}goal(){let t=this.focus;return t?[...t,t[3]]:[-3.9,3.9,-3.9,3.6,this.regT?.bench===!1?4.1:Mf+.45]}fit(){let{cam:t,w:e,h:i,reg:s}=this,[r,a,o,l,c]=this.box,h=(r+a)/2,f=[];for(let M of[r,a])f.push([M,0,o],[h+(M-h)*.86,1.45,o+.3],[M,0,l],[h+(M-h)*.915,.2,c]);let d=(s.p||this.pitch)*Math.PI/180,u=new U,p=(o+l)/2+.15,v=9,g=60,m;t.clearViewOffset();for(let M=0;M<16;M++){let E=(v+g)/2;t.position.set(h,Math.sin(d)*E,Math.cos(d)*E+p),t.lookAt(h,0,p),t.updateMatrixWorld(),t.updateProjectionMatrix(),m=[1e9,1e9,-1e9,-1e9];for(let T of f){u.set(...T).project(t);let b=(u.x*.5+.5)*e,w=(.5-u.y*.5)*i;m[0]=Math.min(m[0],b),m[1]=Math.min(m[1],w),m[2]=Math.max(m[2],b),m[3]=Math.max(m[3],w)}m[2]-m[0]>s.w||m[3]-m[1]>s.h?v=E:g=E}let x=(m[0]+m[2])/2-(s.x+s.w/2),A=(m[1]+m[3])/2-(s.y+s.h/2);t.setViewOffset(e,i,x+this.off[0],A+this.off[1],e,i),t.updateProjectionMatrix(),t.updateMatrixWorld(),this.hexPx=this.toScreen(h+.59,0,p)[0]-this.toScreen(h-.59,0,p)[0]}ray(t,e,i=0){let s=new U(t/this.w*2-1,1-e/this.h*2,.5).unproject(this.cam).sub(this.cam.position).normalize(),r=(i-this.cam.position.y)/s.y;return[this.cam.position.x+s.x*r,this.cam.position.z+s.z*r]}toScreen(t,e,i){let s=new U(t,e,i).project(this.cam);return[(s.x*.5+.5)*this.w,(.5-s.y*.5)*this.h]}mood(t){this.dip=Math.max(0,this.dip-t*1.7);let e=Math.max(0,this.dim-Math.min(1,this.dip*1.6)*.55);Pc.value+=(e-Pc.value)*Math.min(1,t*9)}frame(t){if(this.t+=t,Ce.uTime.value=this.t,Math.abs(this.skyT-this.sky)>.001?(this.sky+=(this.skyT-this.sky)*Math.min(1,t*.9),this.applySky()):this.bg||this.applySky(),this.mood(t),this.regT)for(let s of["x","y","w","h","p"])this.reg[s]+=(this.regT[s]-this.reg[s])*Math.min(1,t*7);if(this.reg){let s=this.goal();this.box||=s;for(let r=0;r<5;r++){let a=s[r]-this.box[r],o=r&1||r===4?a>0:a<0;this.box[r]+=a*(1-Math.exp(-t*(this.focus?o?3.2:1.5:5)))}}if(this.shake>0){this.shake=Math.max(0,this.shake-t*2.6);let s=this.shake*this.shake*9;this.off[0]=Math.sin(this.t*71)*s,this.off[1]=Math.cos(this.t*83)*s}else this.off[0]=this.off[1]=0;this.reg&&this.fit();let e=this.aH.array,i=!1;for(let s=0;s<48;s++){let r=this.hl.get(s),a=r?r[1]:0,o=s*4;r&&(e[o]=r[0][0],e[o+1]=r[0][1],e[o+2]=r[0][2]),Math.abs(e[o+3]-a)>.004&&(e[o+3]+=(a-e[o+3])*Math.min(1,t*14),i=!0)}(i||this.hl.size)&&(this.aH.needsUpdate=!0),this.r.info.reset(),this.sh.aim(Vv.set(0,0,.3),7.6),this.sh.render(this.r,s=>this.r.render(this.sh.scene,s)),this.r.clear(),this.r.render(this.scene,this.cam)}},Vv=new U;var Se=Math.PI*2,or=(n,t)=>n+Math.random()*(t-n),x0=(n,t)=>{let e=document.createElement("canvas");return e.width=n,e.height=t,e},Tf=n=>{let t=typeof n=="string"?parseInt(n.slice(1),16):n;return[(t>>16&255)/255,(t>>8&255)/255,(t&255)/255]},_0=["dot","ring","star4","streak","paw","heart","note","zed","fish","leaf","petal","smoke","cloud","drop","slash","bubble","feather","coin","page","flame","bolt","ink","shard","pow","bigring","rosette","crack","puddle","cone","crest","bang","what","crumb","glow","claws","hexa","up","shield","plus","swirl","sweat","anger","rays","note2","moon","tri","scratchring","stripe","wing"],Wv=Object.fromEntries(_0.map((n,t)=>[n,t]));function qv(){let n=x0(1024,896),t=n.getContext("2d");t.lineCap="round",t.lineJoin="round";let e=(l,c="#fff")=>{t.beginPath(),l.forEach((h,f)=>f?t.lineTo(...h):t.moveTo(...h)),t.closePath(),t.fillStyle=c,t.fill()},i=(l,c,h,f="#fff")=>{t.beginPath(),t.arc(l,c,h,0,Se),t.fillStyle=f,t.fill()},s=(l,c,h,f)=>{let d=t.createRadialGradient(0,0,l,0,0,c);return d.addColorStop(0,h),d.addColorStop(1,f),d},r=(l,c,h,f=-Se/4)=>Array.from({length:l*2},(d,u)=>{let p=f+u*Math.PI/l,v=u&1?h:c;return[Math.cos(p)*v,Math.sin(p)*v]}),a={dot(){i(0,0,60,s(8,60,"rgba(255,255,255,1)","rgba(255,255,255,0)"))},ring(){t.lineWidth=9,t.strokeStyle="#fff",t.beginPath(),t.arc(0,0,50,0,Se),t.stroke()},star4(){t.beginPath();for(let l=0;l<4;l++){let c=l*Se/4;t.lineTo(Math.cos(c)*58,Math.sin(c)*58),t.quadraticCurveTo(0,0,Math.cos(c+Se/4)*58,Math.sin(c+Se/4)*58)}t.fillStyle="#fff",t.fill()},streak(){let l=t.createLinearGradient(-60,0,60,0);l.addColorStop(0,"rgba(255,255,255,0)"),l.addColorStop(.75,"#fff"),l.addColorStop(1,"rgba(255,255,255,0)"),t.beginPath(),t.ellipse(0,0,60,9,0,0,Se),t.fillStyle=l,t.fill()},paw(){t.beginPath(),t.ellipse(0,20,32,26,0,0,Se),t.fillStyle="#fff",t.fill();for(let[l,c,h]of[[-38,-8,13],[-15,-30,14],[15,-30,14],[38,-8,13]])i(l,c,h)},heart(){t.beginPath(),t.moveTo(0,46),t.bezierCurveTo(-70,0,-50,-52,-22,-46),t.bezierCurveTo(-6,-44,0,-28,0,-22),t.bezierCurveTo(0,-28,6,-44,22,-46),t.bezierCurveTo(50,-52,70,0,0,46),t.fillStyle="#fff",t.fill(),t.fillStyle="rgba(0,0,0,.0)"},note(){t.lineWidth=9,t.strokeStyle="#fff",t.beginPath(),t.moveTo(8,34),t.lineTo(8,-44),t.quadraticCurveTo(36,-36,34,-6),t.stroke(),t.save(),t.translate(-10,36),t.rotate(-.35),t.beginPath(),t.ellipse(0,0,20,14,0,0,Se),t.fillStyle="#fff",t.fill(),t.restore()},zed(){t.lineWidth=15,t.strokeStyle="#fff",t.beginPath(),t.moveTo(-30,-34),t.lineTo(30,-34),t.lineTo(-30,34),t.lineTo(30,34),t.stroke()},fish(){t.beginPath(),t.ellipse(-8,0,40,20,0,0,Se),t.fillStyle="#fff",t.fill(),e([[24,0],[56,-22],[50,0],[56,22]]),i(-28,-4,5,"rgba(0,0,0,.75)")},leaf(){t.beginPath(),t.moveTo(-52,0),t.quadraticCurveTo(-10,-42,54,0),t.quadraticCurveTo(-10,42,-52,0),t.fillStyle="#fff",t.fill(),t.strokeStyle="rgba(0,0,0,.3)",t.lineWidth=4,t.beginPath(),t.moveTo(-48,0),t.lineTo(44,0),t.stroke()},petal(){t.beginPath(),t.moveTo(-40,8),t.bezierCurveTo(-20,-44,40,-40,46,-2),t.bezierCurveTo(36,30,-14,40,-40,8),t.fillStyle="#fff",t.fill()},smoke(){for(let[l,c,h]of[[-20,12,30],[20,14,28],[0,-14,34],[-4,12,32]])i(l,c,h,s(0,90,"#ffffff","#e4e4ec"))},cloud(){for(let[l,c,h]of[[-30,10,24],[30,12,22],[-8,-10,30],[16,-6,26],[0,14,26]])i(l,c,h)},drop(){t.beginPath(),t.moveTo(0,-48),t.quadraticCurveTo(40,6,26,28),t.arc(0,20,28,.35,Math.PI-.35),t.quadraticCurveTo(-40,6,0,-48),t.fillStyle="#fff",t.fill()},slash(){t.beginPath(),t.arc(0,30,74,-2.5,-.64),t.arc(0,52,70,-.9,-2.24,!0),t.closePath(),t.fillStyle="#fff",t.fill()},bubble(){t.lineWidth=5,t.strokeStyle="rgba(255,255,255,.95)",t.beginPath(),t.arc(0,0,46,0,Se),t.stroke(),i(0,0,46,"rgba(255,255,255,.22)"),i(-17,-18,9)},feather(){t.beginPath(),t.moveTo(-54,20),t.quadraticCurveTo(-10,-46,54,-28),t.quadraticCurveTo(20,26,-54,20),t.fillStyle="#fff",t.fill()},coin(){t.beginPath(),t.ellipse(0,0,32,48,0,0,Se),t.fillStyle="#fff",t.fill(),t.strokeStyle="rgba(120,70,0,.7)",t.lineWidth=5;for(let l of[-20,0,20])t.beginPath(),t.moveTo(-14,l),t.lineTo(14,l),t.stroke()},page(){e([[-34,-46],[34,-46],[34,46],[-34,46]]),t.strokeStyle="rgba(60,70,110,.55)",t.lineWidth=5;for(let l of[-26,-8,10,28])t.beginPath(),t.moveTo(-22,l),t.lineTo(22,l),t.stroke()},flame(){t.beginPath(),t.moveTo(0,-56),t.bezierCurveTo(10,-24,42,-10,34,24),t.bezierCurveTo(28,52,-28,52,-34,24),t.bezierCurveTo(-38,2,-16,-8,-14,-28),t.bezierCurveTo(-6,-22,-2,-38,0,-56),t.fillStyle="#fff",t.fill()},bolt(){e([[8,-58],[-30,8],[-4,8],[-12,58],[32,-12],[4,-12]])},ink(){i(0,0,34);for(let l=0;l<9;l++){let c=l/9*Se+.3,h=38+l*37%17;i(Math.cos(c)*h,Math.sin(c)*h,6+l*13%8),t.lineWidth=8,t.strokeStyle="#fff",t.beginPath(),t.moveTo(0,0),t.lineTo(Math.cos(c)*h,Math.sin(c)*h),t.stroke()}},shard(){e([[-10,-44],[26,-6],[4,44],[-28,10]])},pow(){e(r(9,60,34))},bigring(){i(0,0,62,(()=>{let l=t.createRadialGradient(0,0,34,0,0,62);return l.addColorStop(0,"rgba(255,255,255,0)"),l.addColorStop(.72,"rgba(255,255,255,.9)"),l.addColorStop(.9,"rgba(255,255,255,1)"),l.addColorStop(1,"rgba(255,255,255,0)"),l})())},rosette(){t.strokeStyle="#fff",t.lineWidth=4,t.beginPath(),t.arc(0,0,59,0,Se),t.stroke(),t.lineWidth=2.5,t.beginPath(),t.arc(0,0,51,0,Se),t.stroke();for(let l=0;l<6;l++)t.save(),t.rotate(l*Se/6),t.beginPath(),t.moveTo(0,-8),t.bezierCurveTo(16,-20,14,-40,0,-50),t.bezierCurveTo(-14,-40,-16,-20,0,-8),t.fillStyle="rgba(255,255,255,.85)",t.fill(),t.restore()},crack(){t.strokeStyle="#fff";for(let l=0;l<7;l++){let c=l*Se/7,h=0,f=0;t.lineWidth=7,t.beginPath(),t.moveTo(0,0);for(let d=1;d<4;d++){let u=c+((l*31+d*17)%10-5)*.07;h+=Math.cos(u)*18,f+=Math.sin(u)*18,t.lineTo(h,f)}t.stroke()}},puddle(){t.beginPath();for(let l=0;l<=24;l++){let c=l/24*Se,h=50+Math.sin(c*5)*7+Math.sin(c*3+1)*5;t.lineTo(Math.cos(c)*h,Math.sin(c)*h)}t.fillStyle="#fff",t.fill()},cone(){let l=t.createRadialGradient(0,60,0,0,60,118);l.addColorStop(0,"#fff"),l.addColorStop(1,"rgba(255,255,255,0)"),t.beginPath(),t.moveTo(0,60),t.arc(0,60,118,-Se/4-.55,-Se/4+.55),t.closePath(),t.fillStyle=l,t.fill()},crest(){t.beginPath(),t.moveTo(-60,40),t.quadraticCurveTo(-46,-40,20,-44),t.quadraticCurveTo(54,-40,50,-8),t.quadraticCurveTo(34,-24,20,-8),t.quadraticCurveTo(6,16,60,40),t.closePath(),t.fillStyle="#fff",t.fill()},bang(){e([[-13,-54],[13,-54],[8,16],[-8,16]]),i(0,40,12)},what(){t.lineWidth=17,t.strokeStyle="#fff",t.beginPath(),t.arc(0,-22,24,-2.9,.7),t.quadraticCurveTo(2,4,0,16),t.stroke(),i(0,44,10)},crumb(){e(r(5,34,24))},glow(){i(0,0,64,s(0,64,"rgba(255,255,255,.95)","rgba(255,255,255,0)"))},claws(){for(let l of[-30,0,30])t.beginPath(),t.moveTo(l+16,-54),t.quadraticCurveTo(l+10,6,l-18,54),t.quadraticCurveTo(l-4,0,l+16,-54),t.lineWidth=7,t.strokeStyle="#fff",t.stroke(),t.fillStyle="#fff",t.fill()},hexa(){e(Array.from({length:6},(l,c)=>[Math.cos((c+.5)*Se/6)*54,Math.sin((c+.5)*Se/6)*54]))},up(){e([[0,-48],[38,-4],[16,-4],[16,44],[-16,44],[-16,-4],[-38,-4]])},shield(){t.beginPath(),t.moveTo(0,-50),t.quadraticCurveTo(24,-36,42,-36),t.quadraticCurveTo(44,24,0,52),t.quadraticCurveTo(-44,24,-42,-36),t.quadraticCurveTo(-24,-36,0,-50),t.fillStyle="#fff",t.fill()},plus(){t.beginPath(),t.roundRect(-15,-44,30,88,10),t.roundRect(-44,-15,88,30,10),t.fillStyle="#fff",t.fill()},swirl(){t.lineWidth=9,t.strokeStyle="#fff",t.beginPath();for(let l=0;l<60;l++){let c=l*.24,h=l*.85;t.lineTo(Math.cos(c)*h,Math.sin(c)*h)}t.stroke()},sweat(){this.drop()},anger(){t.lineWidth=12,t.strokeStyle="#fff";for(let l=0;l<4;l++)t.save(),t.rotate(l*Se/4),t.beginPath(),t.moveTo(10,-46),t.quadraticCurveTo(12,-12,46,-10),t.stroke(),t.restore()},rays(){for(let l=0;l<12;l++){t.save(),t.rotate(l*Se/12);let c=t.createLinearGradient(0,0,0,-62);c.addColorStop(0,"#fff"),c.addColorStop(1,"rgba(255,255,255,0)"),e([[-3,0],[3,0],[l&1?9:5,-62],[l&1?-9:-5,-62]],c),t.restore()}},note2(){t.lineWidth=9,t.strokeStyle="#fff",t.beginPath(),t.moveTo(-22,32),t.lineTo(-22,-40),t.lineTo(32,-48),t.lineTo(32,24),t.stroke();for(let[l,c]of[[-34,34],[20,26]])t.beginPath(),t.ellipse(l,c,16,12,-.35,0,Se),t.fillStyle="#fff",t.fill()},moon(){t.beginPath(),t.arc(0,0,50,.7,Se-.7),t.arc(20,0,37,Se-1.05,1.05,!0),t.closePath(),t.fillStyle="#fff",t.fill()},tri(){e([[0,44],[-42,-30],[42,-30]])},scratchring(){t.strokeStyle="#fff";for(let l=0;l<3;l++)t.lineWidth=8-l*2,t.beginPath(),t.arc(0,0,54-l*13,l*1.3,l*1.3+4.2),t.stroke()},stripe(){let l=t.createLinearGradient(0,-60,0,60);l.addColorStop(0,"rgba(255,255,255,0)"),l.addColorStop(.5,"#fff"),l.addColorStop(1,"rgba(255,255,255,0)"),t.fillStyle=l,t.fillRect(-64,-60,128,120)},wing(){let l=()=>{t.beginPath(),t.moveTo(-58,8),t.bezierCurveTo(-40,-44,20,-66,52,-50),t.bezierCurveTo(66,-34,40,2,6,10),t.closePath()},c=()=>{t.beginPath(),t.moveTo(-58,8),t.bezierCurveTo(-20,2,30,8,34,32),t.bezierCurveTo(32,62,-6,62,-22,46),t.bezierCurveTo(-36,34,-46,20,-58,8),t.closePath()};for(let h of[c,l])h(),t.fillStyle="#fff",t.fill(),t.lineWidth=9,t.strokeStyle="rgba(40,26,20,.92)",t.stroke();i(34,-34,7,"rgba(40,26,20,.8)"),i(12,36,6,"rgba(40,26,20,.7)"),t.lineWidth=3,t.strokeStyle="rgba(40,26,20,.35)";for(let[h,f]of[[20,-38],[30,-14]])t.beginPath(),t.moveTo(-52,6),t.lineTo(h,f),t.stroke()}};_0.forEach((l,c)=>{t.save(),t.translate(c%8*128+64,(c/8|0)*128+64),t.beginPath(),t.rect(-64,-64,128,128),t.clip(),a[l](),t.restore()});let o=new Zn(n);return o.colorSpace=Si,o.premultiplyAlpha=!1,o.generateMipmaps=!0,o.minFilter=Bi,o}var y0=["\u6688","\u88DD\u7BB1","\u9583\u904E","\u514D\u75AB","\u5927\u5409","\u4E2D\u5409","\u5C0F\u5409","\u6C89\u9ED8","\u770B\u4E0D\u898B","\u7761\u8457","\u8FF7\u4F4F","\u518D\u4F86","+1","\u63A8\u5012","\u7206\u64CA","\u5077\u8D70"];function Xv(){let n=x0(1024,512),t=n.getContext("2d");t.textAlign="center",t.textBaseline="middle",t.lineJoin="round";let e=(s,r,a,o,l)=>{t.font=`900 ${o}px "Maru", "Chiron GoRound TC", "PingFang TC", "Microsoft JhengHei", sans-serif`,t.strokeStyle="#00ff00",t.lineWidth=l,t.strokeText(s,r,a),t.fillStyle="#ff0000",t.fillText(s,r,a)};[..."0123456789+-"].forEach((s,r)=>e(s,r*80+40,66,92,20)),y0.forEach((s,r)=>e(s,r%4*256+128,176+(r/4|0)*96,s.length>2?60:72,17));let i=new Zn(n);return i.colorSpace=Si,i.generateMipmaps=!0,i.minFilter=Bi,i}var jv=()=>{let n=new Na;return n.setAttribute("position",new Re(new Float32Array([-1,-1,0,1,-1,0,1,1,0,-1,1,0]),3)),n.setIndex([0,1,2,0,2,3]),n.boundingSphere=new pn(new U,99),n},Fs=class{constructor(t,e,i,s,r,a={}){let o=this.g=jv();this.a={};for(let[l,c]of Object.entries(e)){let h=new Jn(new Float32Array(t*c),c);h.setUsage(oc),o.setAttribute(l,h),this.a[l]=h}this.cap=t,this.n=0,this.mesh=new qe(o,new ti({glslVersion:gn,vertexShader:i,fragmentShader:`precision highp float;
`+s,uniforms:{...Ce,...r},transparent:!0,side:mn,depthWrite:!1,depthTest:a.depth!==!1,blending:Ml,blendSrc:Ua,blendDst:zr,blendSrcAlpha:Ua,blendDstAlpha:zr})),this.mesh.frustumCulled=!1,this.mesh.renderOrder=a.order||10}begin(){this.n=0}end(){this.g.instanceCount=this.n;for(let t in this.a){let e=this.a[t];e.clearUpdateRanges(),e.addUpdateRange(0,this.n*e.itemSize),e.needsUpdate=!0}this.mesh.visible=this.n>0}},b0=`in vec4 aP,aQ,aK; in vec4 aCol; out vec2 vU; out vec4 vC; out float vAdd; void main(){ // aP xyz \u5927\u5C0F\uFF1BaQ \u89D2\u5EA6 \u5716 \u5E73\u8CBC \u52A0\u4EAE\uFF1BaK \u62C9\u9577x \u62C9\u9577y
 float c=cos(aQ.x),s=sin(aQ.x); vec2 q=position.xy*aK.xy; q=vec2(q.x*c-q.y*s,q.x*s+q.y*c)*aP.w; vec3 w=aP.xyz; vec4 mv; if(aQ.z>.5){ w+=vec3(q.x,0.,-q.y); mv=viewMatrix*vec4(w,1.); } else { mv=viewMatrix*vec4(w,1.); mv.xy+=q; mv.z+=aK.z; } gl_Position=projectionMatrix*mv; float i=floor(aQ.y+.5); vU=(vec2(mod(i,8.),floor(i/8.+.01))+vec2(position.x,-position.y)*.49+.5)/vec2(8.,7.); vC=aCol; vAdd=aQ.w; }`,v0="in vec2 vU; in vec4 vC; in float vAdd; out vec4 o; uniform sampler2D uMap; void main(){ vec4 t=texture(uMap,vec2(vU.x,1.-vU.y)); float a=t.a*vC.a; if(a<.004) discard; o=vec4(t.rgb*vC.rgb*a,a*(1.-vAdd)); }",Kv="in vec4 aA,aB,aCol; out vec2 vU; out vec4 vC; void main(){ vec4 p=viewMatrix*vec4(aA.xyz,1.), q=viewMatrix*vec4(aB.xyz,1.); vec2 d=normalize(q.xy-p.xy+1e-5), n=vec2(-d.y,d.x); float t=position.x*.5+.5; vec4 m=mix(p,q,t); m.xy+=n*position.y*aA.w; m.z+=.05; gl_Position=projectionMatrix*m; vU=vec2(t,position.y); vC=vec4(aCol.rgb,aCol.a); vU.x=t*aB.w; }",Yv="in vec2 vU; in vec4 vC; out vec4 o; void main(){ float y=abs(vU.y); float a=smoothstep(1.,.35,y)*vC.a; vec3 c=mix(vC.rgb,vec3(1.),smoothstep(.45,.0,y)*.85); o=vec4(c*a,a*.35); }",Jv="in vec4 aP,aR,aCol; out vec2 vU; out vec4 vC; void main(){ vec4 c=projectionMatrix*viewMatrix*vec4(aP.xyz,1.); c.xy+=(position.xy*aR.zw*.5*vec2(1.,1.)+vec2(aP.w,0.))*2./uRes*c.w; c.z=0.; gl_Position=c; vU=vec2(aR.x,aR.y); vec2 q=position.xy*.5+.5; float wd=aCol.a>=2.?.25:80./1024., ht=aCol.a>=2.?96./512.:128./512.; vU=vec2(aR.x+q.x*wd,aR.y+(1.-q.y)*ht); vC=vec4(aCol.rgb,fract(aCol.a*.5)*2.); }",Zv="in vec2 vU; in vec4 vC; out vec4 o; uniform sampler2D uMap; void main(){ vec4 t=texture(uMap,vec2(vU.x,1.-vU.y)); float a=max(t.r,t.g)*min(1.,t.a*1.2)*vC.a; if(a<.01) discard; vec3 c=mix(vec3(.10,.05,.07),vC.rgb,smoothstep(.35,.75,t.r)); o=vec4(c*a,a); }",$v="in vec4 aP,aS,aM; out vec2 vU; out vec4 vS,vM; void main(){ vec4 c=projectionMatrix*viewMatrix*vec4(aP.xyz,1.); float k=aP.w; c.xy+=position.xy*vec2(30.,13.)*k*2./uRes*c.w; c.z=0.; gl_Position=c; vU=position.xy*vec2(30.,13.); vS=aS; vM=aM; }",Qv=`in vec2 vU; in vec4 vS,vM; out vec4 o; // vS \u8840 \u76FE \u9B54\u529B \u661F\uFF1BvM \u968A\u4F0D \u523B\u5EA6 \u900F\u660E \u53D7\u50B7\u6B98\u5F71
float rb(vec2 p,vec2 b,float r){ vec2 q=abs(p)-b+r; return length(max(q,0.))+min(max(q.x,q.y),0.)-r; }
float st(vec2 p,float r){ const vec2 k1=vec2(.809016994,-.587785252),k2=vec2(-.809016994,-.587785252); p.x=abs(p.x); p-=2.*max(dot(k1,p),0.)*k1; p-=2.*max(dot(k2,p),0.)*k2; p.x=abs(p.x); p.y-=r; vec2 ba=.52*vec2(-k1.y,k1.x)-vec2(0.,1.); float h=clamp(dot(p,ba)/dot(ba,ba),0.,r); return length(p-ba*h)*sign(p.y*ba.x-p.x*ba.y); }
void main(){ vec2 p=vU-vec2(0.,-3.); float w=.9; float d=rb(p,vec2(28.,6.2),4.); float a=(1.-smoothstep(-w,w,d))*vM.w; vec3 c=vec3(.10,.09,.11); vec2 q=p-vec2(0.,1.5); float h=rb(q,vec2(26.4,2.7),1.8); float x=(q.x+26.4)/52.8; float tot=max(1.,vS.x+vS.y); vec3 hc=vM.x<.5?vec3(.36,.80,.38):vM.x<1.5?vec3(.93,.33,.25):vec3(.95,.72,.25); hc*=q.y>0.?1.12:.88; vec3 bar=vec3(.24,.21,.24); if(x<vM.w/tot) bar=vec3(.98,.92,.80); if(x<vS.x/tot) bar=hc; else if(x<(vS.x+vS.y)/tot) bar=vec3(.90,.94,.98); float tk=vM.y/tot; float f=fract(x/tk); if(x<(vS.x+vS.y)/tot&&x>tk*.5&&min(f,1.-f)*tk*52.8<.55) bar*=.62; c=mix(c,bar,1.-smoothstep(-w*.6,w*.6,h));
 vec2 m=p-vec2(0.,-3.6); float mh=rb(m,vec2(26.4,1.25),1.); float mx=(m.x+26.4)/52.8; c=mix(c,mx<vS.z?vec3(.35,.67,.98):vec3(.17,.17,.24),1.-smoothstep(-w*.5,w*.5,mh));
 float n=floor(vS.w+.5); for(float i=0.;i<n;i++){ vec2 sp=vU-vec2((i-(n-1.)*.5)*10.,8.); float s=st(sp,5.4); vec3 sc=n>2.5?vec3(1.,.82,.25):n>1.5?vec3(.86,.91,.97):vec3(.86,.60,.38); float o1=1.-smoothstep(-w,w,s-1.6); c=mix(c,vec3(.12,.08,.08),o1*(1.-a)); c=mix(c,sc,1.-smoothstep(-w*.7,w*.7,s)); a=max(a,o1); }
 a*=vM.z; if(a<.01) discard; o=vec4(c*a,a); }`,tx="in vec4 aP,aR; out vec2 vU; out float vA; void main(){ vec4 c=projectionMatrix*viewMatrix*vec4(aP.xyz,1.); c.xy+=(position.xy*aR.z+vec2(aP.w,aR.w))*2./uRes*c.w; c.z=0.; gl_Position=c; vec2 q=position.xy*.48+.5; vU=(vec2(mod(aR.x,8.),floor(aR.x/8.+.01))+vec2(q.x,1.-q.y))/vec2(8.,uRows); vA=aR.y; }",ex="in vec2 vU; in float vA; out vec4 o; uniform sampler2D uMap; void main(){ vec4 t=texture(uMap,vec2(vU.x,1.-vU.y)); float a=t.a*vA; if(a<.01) discard; o=vec4(t.rgb*a,a); }",Ef=`uniform vec2 uRes;
`,Dc=class{constructor(t){this.w=t,this.ps=[],this.bs=[],this.ts=[],this.pools={},this.proj=[],this.time=0;let e=t.scene;this.pb=new Fs(1400,{aP:4,aQ:4,aK:4,aCol:4},b0,v0,{uMap:{value:qv()}},{order:12}),this.fb=new Fs(160,{aP:4,aQ:4,aK:4,aCol:4},b0,v0,{uMap:this.pb.mesh.material.uniforms.uMap},{order:1}),this.bb=new Fs(90,{aA:4,aB:4,aCol:4},Kv,Yv,{},{order:13,depth:!1}),this.tb=new Fs(260,{aP:4,aR:4,aCol:4},Ef+Jv,Zv,{uMap:{value:Xv()}},{depth:!1,order:30}),this.hb=new Fs(64,{aP:4,aS:4,aM:4},Ef+$v,Qv,{},{depth:!1,order:20}),this.rows={value:6},this.ib=new Fs(120,{aP:4,aR:4},Ef+`uniform float uRows;
`+tx,ex,{uMap:{value:null},uRows:this.rows},{depth:!1,order:21});for(let i of[this.fb,this.pb,this.bb,this.hb,this.ib,this.tb])e.add(i.mesh)}icons(t,e){this.ib.mesh.material.uniforms.uMap.value=t,this.rows.value=e}p(t,e,i,s,r={}){if(this.ps.length>1350)return;let a=r.c?Array.isArray(r.c)?r.c:Tf(r.c):[1,1,1],o=Array.isArray(r.z)?r.z:[r.z||.2,r.z||.2],l={s:Wv[t],x:e,y:i,z:s,vx:r.v?.[0]||0,vy:r.v?.[1]||0,vz:r.v?.[2]||0,g:r.g||0,d:r.d||0,l:r.l||.6,t:-(r.w||0),a0:o[0],a1:o[1],c:a,a:r.a??1,add:r.add||0,flat:r.flat?1:0,r:r.r||0,vr:r.vr||0,kx:r.k?.[0]||1,ky:r.k?.[1]||1,fi:r.fi??.08,fo:r.fo??.35,fol:r.fol,y0:r.y0,near:r.near||0,ease:r.ease};return this.ps.push(l),l}burst(t,e,i,s,r,a={}){let o=a.sp??2;for(let l=0;l<r;l++){let c=or(0,Se),h=or(a.up?.[0]??.2,a.up?.[1]??1.1),f=o*or(.55,1.15),d=a.cs;this.p(Array.isArray(t)?t[l%t.length]:t,e+Math.cos(c)*(a.r0||0),i,s+Math.sin(c)*(a.r0||0),{...a,c:d?d[l%d.length]:a.c,v:[Math.cos(c)*f,h*f,Math.sin(c)*f],r:a.rr===void 0?or(0,Se):a.rr,vr:or(-1,1)*(a.vr??5),l:(a.l||.6)*or(.7,1.2)})}}ring(t,e,i,s,r={}){return this.p(r.s||"bigring",t,r.y??.12,e,{flat:1,z:[i*(r.from??.2),i],l:r.l||.45,c:s,a:r.a??.9,add:r.add??.5,fo:.7,ease:1,...r})}beam(t,e,i,s,r=.3,a={}){let o={a:t,b:e,w:i,c:Array.isArray(s)?s:Tf(s),l:r,t:0,f:a.f,al:a.a??1,keep:a.keep};return this.bs.push(o),o}text(t,e,i,s,r,a={}){this.ts.length>70&&this.ts.shift(),this.ts.push({x:t,y:e,z:i,s:String(s),w:y0.indexOf(s),c:Array.isArray(r)?r:Tf(r),t:0,l:a.l||.8,k:a.k||1,vx:a.vx??or(-14,14),up:a.up??46,pop:a.pop??1})}async pool(t,e){if(this.pools[t])return this.pools[t];let i=this.pools[t]={n:0},s=await e(t),r=Wr(s),a=(o,l)=>{let c=new tr(s.geo,o,48);return c.frustumCulled=!1,c.count=0,c.instanceMatrix.setUsage(oc),c.renderOrder=l,c};return i.a=a(r.main,2),i.b=a(r.line,1),i.s=a(r.depth,0),i.u=r.u,this.w.scene.add(i.a,i.b),this.w.sh.scene.add(i.s),i.ok=!0,i}put(t,e){let i=this.pools[t];!i?.ok||i.n>=48||(i.a.setMatrixAt(i.n,e),i.b.setMatrixAt(i.n,e),i.s.setMatrixAt(i.n,e),i.n++)}begin(){for(let t of[this.pb,this.fb,this.bb,this.tb,this.hb,this.ib])t.begin();for(let t in this.pools)this.pools[t].n=0}bar(t,e,i,s,r,a,o,l,c,h,f,d){let u=this.hb,p=u.n;p>=u.cap||(u.n++,u.a.aP.setXYZW(p,t,e,i,s),u.a.aS.setXYZW(p,r,a,o,l),u.a.aM.setXYZW(p,c,h,f,d))}icon(t,e,i,s,r,a,o,l=1){let c=this.ib,h=c.n;h>=c.cap||a<0||(c.n++,c.a.aP.setXYZW(h,t,e,i,s),c.a.aR.setXYZW(h,a,l,o,r))}end(t,e){this.time+=t;let i=0;for(let r of this.ps){if(r.t+=t,r.t>=r.l||(this.ps[i++]=r,r.t<0))continue;let a=r.t/r.l;if(r.vy-=r.g*t,r.d){let p=Math.exp(-r.d*t);r.vx*=p,r.vy*=p,r.vz*=p}r.x+=r.vx*t,r.y+=r.vy*t,r.z+=r.vz*t,r.y0!==void 0&&r.y<r.y0&&(r.y=r.y0,r.vy*=-.35,r.vx*=.6,r.vz*=.6),r.r+=r.vr*t;let o=r.x,l=r.y,c=r.z;if(r.fol){let p=r.fol();if(!p){r.t=99;continue}o+=p[0],l+=p[1],c+=p[2]}let h=r.ease?1-(1-a)**3:a,f=r.a*Math.min(1,a/Math.max(.001,r.fi))*Math.min(1,(1-a)/Math.max(.001,r.fo)),d=r.flat?this.fb:this.pb;if(d.n>=d.cap)continue;let u=d.n++;d.a.aP.setXYZW(u,o,l,c,(r.a0+(r.a1-r.a0)*h)*.5),d.a.aQ.setXYZW(u,r.r,r.s,r.flat,r.add),d.a.aK.setXYZW(u,r.kx,r.ky,r.near,0),d.a.aCol.setXYZW(u,r.c[0],r.c[1],r.c[2],f)}this.ps.length=i,i=0;for(let r of this.bs){if(r.t+=t,r.t>=r.l&&!r.keep||r.dead||(this.bs[i++]=r,r.f&&r.f(r)===!1))continue;let a=r.keep?.3:r.t/r.l,o=this.bb;if(o.n>=o.cap)continue;let l=o.n++;o.a.aA.setXYZW(l,...r.a,r.w*(1-a*a*.6)),o.a.aB.setXYZW(l,...r.b,1),o.a.aCol.setXYZW(l,...r.c,r.al*Math.min(1,(1-a)*2.2))}this.bs.length=i,i=0;let s=this.tb;for(let r of this.ts){if(r.t+=t,r.t>=r.l)continue;this.ts[i++]=r;let a=r.t/r.l,o=r.k*e*(r.pop?1+Math.max(0,.16-r.t)*4.5:1),l=Math.min(1,(1-a)*3),h=r.up*e*(1-(1-a)**2)/(this.h||800)*9;if(r.w>=0){if(s.n<s.cap){let u=s.n++;s.a.aP.setXYZW(u,r.x,r.y+h,r.z,r.vx*e*a),s.a.aR.setXYZW(u,r.w%4*.25,.25+(r.w/4|0)*96/512,58*o,22*o),s.a.aCol.setXYZW(u,...r.c,2+Math.min(.999,l)*1)}continue}let f=r.s,d=8.2*o;for(let u=0;u<f.length&&s.n<s.cap;u++){let p="0123456789+-".indexOf(f[u]);if(p<0)continue;let v=s.n++;s.a.aP.setXYZW(v,r.x,r.y+h,r.z,(u-(f.length-1)/2)*d+r.vx*e*a),s.a.aR.setXYZW(v,p*80/1024,0,14.5*o,23*o),s.a.aCol.setXYZW(v,...r.c,Math.min(.999,l)*1)}}this.ts.length=i;for(let r of[this.pb,this.fb,this.bb,this.tb,this.hb,this.ib])r.end();for(let r in this.pools){let a=this.pools[r];if(a.ok)for(let o of[a.a,a.b,a.s])o.count=a.n,o.visible=a.n>0,a.n&&(o.instanceMatrix.needsUpdate=!0)}}clear(){this.ps.length=this.bs.length=this.ts.length=this.proj.length=0}};function to(n){let t=n>>>0||1,e=()=>{t=t+1831565813|0;let i=Math.imul(t^t>>>15,1|t);return i=i+Math.imul(i^i>>>7,61|i)^i,((i^i>>>14)>>>0)/4294967296};return e.int=i=>e()*i|0,e.pick=i=>i[e()*i.length|0],e.shuffle=i=>{for(let s=i.length-1;s>0;s--){let r=e()*(s+1)|0;[i[s],i[r]]=[i[r],i[s]]}return i},e.state=()=>t,e.set=i=>{t=i|0},e}var Zt=(n,t,e,i,s,r,a,o,l,c,h,f,d,u,p,v,g)=>({id:n,n:t,c:e,o:i,h:s,hp:r,ad:a,as:o,arm:l,mr:c,r:h,m:f,skill:d,d:u,v:p,bio:v,p:g}),nn=[Zt("jipai","\u96DE\u6392",1,"night","zoom",620,56,.75,25,25,1,[0,50],"\u9165\u8106\u9023\u6293","4 \u79D2\u5167\u653B\u901F\u63D0\u9AD8 {as}%\uFF0C\u6BCF\u6B21\u653B\u64CA\u591A\u9020\u6210 {dmg} \u9B54\u6CD5\u50B7\u5BB3\u3002",{as:[50,70,100],dmg:[32,48,78]},"\u6BD4\u81C9\u9084\u5927\uFF0C\u8D70\u8DEF\u6703\u6389\u5C51\u3002"),Zt("heilun","\u9ED1\u8F2A",1,"night","hiss",680,48,.58,40,30,1,[40,90],"\u71B1\u6E6F\u8B77\u9AD4","\u7372\u5F97 {sh} \u8B77\u76FE\uFF0C\u6301\u7E8C 4 \u79D2\uFF1B\u8B77\u76FE\u6D88\u5931\u6642\u71B1\u6E6F\u6FFA\u51FA\uFF0C\u5C0D\u76F8\u9130\u6575\u4EBA\u9020\u6210 {dmg} \u9B54\u6CD5\u50B7\u5BB3\u3002",{sh:[260,360,520],dmg:[90,135,210]},"\u6E6F\u5E95\u71AC\u4E86\u4E00\u6574\u665A\uFF0C\u813E\u6C23\u4E5F\u662F\u3002"),Zt("zhennai","\u73CD\u5976",2,"night","watch",520,52,.72,20,20,4,[0,65],"\u73CD\u73E0\u9023\u767C","\u671D\u76EE\u6A19\u9023\u5C04 {n} \u9846\u73CD\u73E0\uFF0C\u6BCF\u9846\u9020\u6210 {dmg} \u7269\u7406\u50B7\u5BB3\u4E26\u7A0D\u5FAE\u6E1B\u901F\u3002",{n:[6,6,7],dmg:[48,74,118]},"\u5FAE\u7CD6\u5C11\u51B0\uFF0C\u73CD\u73E0\u8981\u6EFF\u3002","pearl"),Zt("mianhua","\u68C9\u82B1\u7CD6",2,"night","knead",560,42,.62,25,25,3,[20,80],"\u96F2\u6735\u7CD6\u8863","\u70BA\u751F\u547D\u6700\u4F4E\u7684 {n} \u540D\u968A\u53CB\u88F9\u4E0A {sh} \u8B77\u76FE\uFF0C\u6301\u7E8C 5 \u79D2\u3002",{n:[2,2,3],sh:[225,330,510]},"\u592A\u967D\u592A\u5927\u6703\u7E2E\u6C34\u3002","puff"),Zt("digua","\u5730\u74DC\u7403",3,"night","swat",760,60,.68,30,30,2,[20,70],"\u5F48\u8DF3\u5730\u74DC\u7403","\u62CD\u51FA\u4E00\u9846\u5730\u74DC\u7403\uFF0C\u5728\u6575\u4EBA\u4E4B\u9593\u5F48\u8DF3 {n} \u6B21\uFF0C\u6BCF\u6B21\u9020\u6210 {dmg} \u9B54\u6CD5\u50B7\u5BB3\u4E26\u64CA\u6688 0.25 \u79D2\u3002",{n:[5,6,8],dmg:[82,122,200]},"\u5916\u9165\u5167Q\uFF0C\u4E2D\u9593\u662F\u7A7A\u7684\uFF0C\u8DDF\u4ED6\u8166\u888B\u4E00\u6A23\u3002","ball"),Zt("daju","\u5927\u6A58",5,"night","glutton",1150,75,.62,55,55,1,[60,130],"\u5927\u6A58\u70BA\u91CD","\u8DF3\u5411\u6575\u4EBA\u6700\u5BC6\u96C6\u7684\u5730\u65B9\u91CD\u91CD\u5750\u4E0B\uFF0C\u5C0D 2 \u683C\u5167\u6575\u4EBA\u9020\u6210 {dmg}\uFF0B\u81EA\u8EAB\u6700\u5927\u751F\u547D {hp}% \u7684\u9B54\u6CD5\u50B7\u5BB3\uFF0C\u4E26\u64CA\u6688 {st} \u79D2\u3002",{dmg:[160,265,1400],hp:[10,12,30],st:[1.5,2,4]},"\u4ED6\u6C92\u6709\u80D6\uFF0C\u53EA\u662F\u6BDB\u6BD4\u8F03\u84EC\u3002"),Zt("pingan","\u5E73\u5B89",1,"temple","knead",520,42,.62,20,25,3,[20,70],"\u5E73\u5B89\u7B26","\u6CBB\u7642\u751F\u547D\u6700\u4F4E\u7684\u968A\u53CB {heal}\uFF0C\u89E3\u9664\u4ED6\u8EAB\u4E0A\u7684\u8CA0\u9762\u6548\u679C\uFF0C\u4E26\u6E1B\u5C11\u53D7\u5230\u7684\u50B7\u5BB3 20%\uFF0C\u6301\u7E8C 2.5 \u79D2\u3002",{heal:[220,310,460]},"\u4E00\u85CD\u4E00\u9EC3\u7684\u773C\u775B\uFF0C\u770B\u5F97\u898B\u4F60\u4ECA\u5929\u7684\u904B\u6C23\u3002","charm"),Zt("luogu","\u947C\u9F13",1,"temple","yowl",570,42,.68,20,20,2,[0,55],"\u958B\u9053\u947C","\u6572\u97FF\u5927\u947C\uFF0C\u5C0D 2 \u683C\u5167\u6575\u4EBA\u9020\u6210 {dmg} \u9B54\u6CD5\u50B7\u5BB3\uFF0C\u653B\u901F\u964D\u4F4E 25%\uFF0C\u6301\u7E8C 3 \u79D2\u3002",{dmg:[140,210,340]},"\u51CC\u6668\u56DB\u9EDE\u6E96\u6642\u7DF4\u7FD2\u3002","note"),Zt("qiantong","\u7C64\u7B52",2,"temple","swat",660,56,.7,30,30,1,[0,55],"\u4ECA\u65E5\u904B\u52E2","\u62BD\u4E00\u652F\u7C64\uFF1A\u5927\u5409\u9020\u6210 {big} \u50B7\u5BB3\u4E26\u6FFA\u5C04\uFF1B\u4E2D\u5409\u9020\u6210 {mid} \u50B7\u5BB3\u4E26\u64CA\u6688 1.5 \u79D2\uFF1B\u5C0F\u5409\u9020\u6210 {sm} \u50B7\u5BB3\u4E26\u56DE\u5FA9\u7B49\u91CF\u751F\u547D\u3002",{big:[330,480,760],mid:[230,340,540],sm:[200,300,480]},"\u62BD\u5230\u51F6\u7684\u7C64\u90FD\u88AB\u4ED6\u5403\u6389\u4E86\u3002"),Zt("xingshi","\u9192\u7345",3,"temple","zoom",800,62,.78,35,35,1,[0,60],"\u8DF3\u6A01\u63A1\u9752","\u9023\u7E8C\u8E8D\u904E {n} \u540D\u6575\u4EBA\uFF0C\u6BCF\u6B21\u9020\u6210 {dmg} \u7269\u7406\u50B7\u5BB3\uFF0C\u843D\u5730\u5F8C\u7372\u5F97 {sh} \u8B77\u76FE\u3002",{n:[3,3,5],dmg:[115,172,285],sh:[150,225,370]},"\u9752\u83DC\u662F\u62FF\u4F86\u63A1\u7684\uFF0C\u4E0D\u662F\u62FF\u4F86\u5403\u7684\u3002"),Zt("menshen","\u9580\u795E",4,"temple","hiss",1120,68,.6,60,60,1,[50,110],"\u93AE\u5B85","\u7ACB\u8D77\u5927\u9580\uFF0C\u5632\u8AF7 2 \u683C\u5167\u6575\u4EBA {t} \u79D2\uFF1B\u9019\u6BB5\u6642\u9593\u53D7\u5230\u7684\u50B7\u5BB3\u964D\u4F4E {dr}%\uFF0C\u4E26\u628A\u64CB\u4E0B\u7684\u50B7\u5BB3\u53CD\u5F48\u4E00\u90E8\u5206\u3002",{t:[2.5,3,5],dr:[52,58,80]},"\u904E\u5E74\u624D\u63DB\u65B0\u8863\u670D\u3002"),Zt("hongxian","\u7D05\u7DDA",5,"temple","watch",820,62,.75,30,30,4,[30,100],"\u5343\u91CC\u59FB\u7DE3","\u7528\u7D05\u7DDA\u7D81\u4F4F {n} \u540D\u6575\u4EBA {t} \u79D2\uFF0C\u5148\u9020\u6210 {dmg} \u9B54\u6CD5\u50B7\u5BB3\uFF1B\u4E4B\u5F8C\u5176\u4E2D\u4E00\u500B\u53D7\u50B7\uFF0C\u5176\u4ED6\u4EBA\u4E5F\u53D7\u5230 {sp}% \u7684\u50B7\u5BB3\u3002",{n:[3,4,8],t:[6,6,8],dmg:[150,232,850],sp:[35,45,100]},"\u5979\u727D\u7684\u7DDA\uFF0C\u5F9E\u4F86\u6C92\u6709\u4EBA\u89E3\u958B\u904E\u3002","thread"),Zt("touyu","\u5077\u9B5A\u4ED4",1,"harbor","ambush",500,50,.72,20,20,1,[0,50],"\u9806\u624B\u727D\u9B5A","\u6293\u5411\u76EE\u6A19\u9020\u6210 {dmg} \u7269\u7406\u50B7\u5BB3\uFF0C\u5077\u8D70 {mn} \u9B54\u529B\uFF0C\u7136\u5F8C\u9583\u958B 1 \u79D2\u3002",{dmg:[135,205,330],mn:[15,20,30]},"\u9B5A\u8CA9\u90FD\u8A8D\u5F97\u4ED6\uFF0C\u4F46\u6C92\u6293\u5230\u904E\u3002"),Zt("xiaojuan","\u5C0F\u5377",1,"harbor","watch",480,48,.7,15,20,4,[0,60],"\u5674\u58A8","\u671D\u524D\u65B9\u5674\u58A8\uFF0C\u5C0D\u6247\u5F62\u5167\u6575\u4EBA\u9020\u6210 {dmg} \u9B54\u6CD5\u50B7\u5BB3\uFF0C\u4E26\u8B93\u4ED6\u5011\u770B\u4E0D\u898B\uFF08\u666E\u653B\u843D\u7A7A\uFF09{t} \u79D2\u3002",{dmg:[130,195,310],t:[1.5,2,3]},"\u982D\u4E0A\u90A3\u96BB\u662F\u6D3B\u7684\uFF0C\u4E0D\u8981\u4E82\u6478\u3002","inkdrop"),Zt("langhua","\u6D6A\u82B1",2,"harbor","zoom",660,56,.75,30,30,1,[0,60],"\u885D\u6D6A","\u8E29\u8457\u6D6A\u885D\u904E\u76EE\u6A19\uFF0C\u5C0D\u8DEF\u5F91\u4E0A\u6575\u4EBA\u9020\u6210 {dmg} \u7269\u7406\u50B7\u5BB3\u4E26\u63A8\u958B\uFF0C\u4E4B\u5F8C 3 \u79D2\u653B\u901F\u63D0\u9AD8 {as}%\u3002",{dmg:[150,225,360],as:[40,55,80]},"\u4E0D\u6015\u6C34\u7684\u8C93\uFF0C\u4E00\u767E\u96BB\u88E1\u6709\u4E00\u96BB\u3002"),Zt("jiusheng","\u6551\u751F\u5708",3,"harbor","knead",680,45,.65,30,30,3,[30,80],"\u62CB\u6551\u751F\u5708","\u628A\u6551\u751F\u5708\u62CB\u7D66\u751F\u547D\u6700\u4F4E\u7684\u968A\u53CB\uFF1A\u62C9\u56DE\u81EA\u5DF1\u8EAB\u908A\uFF0C\u7D66 {sh} \u8B77\u76FE\uFF0C\u4E26\u5728 4 \u79D2\u5167\u6CBB\u7642 {heal}\u3002",{sh:[340,490,780],heal:[260,380,610]},"\u4ECA\u5E74\u590F\u5929\u5DF2\u7D93\u6551\u4E86\u4E09\u96BB\u84BC\u8805\u3002","buoy"),Zt("dengta","\u71C8\u5854",3,"harbor","yowl",600,42,.68,25,25,4,[0,65],"\u9577\u591C\u5149\u675F","\u5C04\u51FA\u4E00\u9053\u5149\uFF0C\u5C0D\u6574\u689D\u76F4\u7DDA\u4E0A\u7684\u6575\u4EBA\u9020\u6210 {dmg} \u9B54\u6CD5\u50B7\u5BB3\uFF0C\u4E26\u964D\u4F4E\u9B54\u6297 30%\uFF0C\u6301\u7E8C 5 \u79D2\u3002",{dmg:[370,555,900]},"\u665A\u4E0A\u7761\u89BA\u8981\u6234\u773C\u7F69\u7684\u662F\u4ED6\u5BA4\u53CB\u3002","spark"),Zt("chuanzhang","\u8239\u9577",4,"harbor","glutton",1060,70,.62,50,45,1,[40,100],"\u62CB\u9328","\u628A\u9328\u7529\u5411 5 \u683C\u5167\u6700\u9060\u7684\u6575\u4EBA\uFF0C\u62C9\u5230\u9762\u524D\u9020\u6210 {dmg} \u9B54\u6CD5\u50B7\u5BB3\u4E26\u64CA\u6688 {st} \u79D2\uFF0C\u9644\u8FD1\u968A\u53CB\u6703\u4E00\u8D77\u6253\u4ED6\u3002",{dmg:[270,405,1200],st:[1.5,2,4]},"\u9000\u4F11\u4E09\u6B21\u4E86\uFF0C\u6BCF\u6B21\u90FD\u8AAA\u662F\u6700\u5F8C\u4E00\u8D9F\u3002"),Zt("shaoye","\u5C11\u723A",1,"mansion","swat",640,54,.7,25,25,1,[0,55],"\u63A8\u4E0B\u53BB","\u628A\u7D05\u9152\u676F\u63A8\u5411\u76EE\u6A19\uFF0C\u9020\u6210 {dmg} \u9B54\u6CD5\u50B7\u5BB3\uFF0C\u73BB\u7483\u788E\u7247\u8B93\u8B77\u7532\u964D\u4F4E {sr}%\uFF0C\u6301\u7E8C 4 \u79D2\u3002",{dmg:[205,308,490],sr:[30,30,45]},"\u770B\u8457\u4F60\u7684\u773C\u775B\uFF0C\u6162\u6162\u5730\uFF0C\u628A\u5B83\u63A8\u4E0B\u53BB\u3002"),Zt("guanjia","\u7BA1\u5BB6",2,"mansion","ambush",590,58,.78,25,25,1,[0,50],"\u9910\u5200\u670D\u52D9","\u5C04\u51FA 3 \u628A\u9910\u5200\uFF0C\u6BCF\u628A\u9020\u6210 {dmg} \u7269\u7406\u50B7\u5BB3\uFF1B\u82E5\u76EE\u6A19\u5012\u4E0B\uFF0C\u7ACB\u523B\u518D\u670D\u52D9\u4E0B\u4E00\u4F4D\u3002",{dmg:[88,132,215]},"\u300C\u60A8\u7684\u665A\u9910\uFF0C\u4EE5\u53CA\u60A8\u7684\u6575\u4EBA\u3002\u300D"),Zt("gongjue","\u516C\u7235",2,"mansion","hiss",750,50,.58,45,40,1,[40,90],"\u8CB4\u65CF\u79AE\u5100","3 \u79D2\u5167\u53D7\u5230\u7684\u50B7\u5BB3\u964D\u4F4E {dr}%\uFF0C\u4E26\u56DE\u5FA9 {heal} \u751F\u547D\u3002",{dr:[45,50,60],heal:[220,320,500]},"\u6BDB\u8981\u68B3\u4E00\u767E\u4E0B\uFF0C\u5C11\u4E00\u4E0B\u90FD\u4E0D\u884C\u3002"),Zt("furen","\u592B\u4EBA",3,"mansion","yowl",600,42,.68,25,30,3,[20,85],"\u9999\u6C34","\u5728\u6575\u4EBA\u6700\u5BC6\u96C6\u8655\u5674\u9999\u6C34\uFF0C4 \u79D2\u5167\u6BCF\u79D2\u5C0D 1 \u683C\u5167\u6575\u4EBA\u9020\u6210 {dmg} \u9B54\u6CD5\u50B7\u5BB3\uFF0C\u4E26\u8B93\u4ED6\u5011\u653B\u901F\u964D\u4F4E 30%\u3002",{dmg:[95,142,235]},"\u5979\u9032\u9580\u4E4B\u524D\uFF0C\u5473\u9053\u5148\u9032\u9580\u3002","perfume"),Zt("buou","\u5E03\u5076",4,"mansion","knead",820,50,.65,35,40,3,[30,90],"\u878D\u5316\u4F60\u5FC3","\u7671\u8EDF\u5728\u5730\uFF0C\u8FF7\u4F4F 2 \u683C\u5167\u6575\u4EBA {t} \u79D2\uFF0C\u4E26\u6CBB\u7642\u5168\u968A {heal}\u3002",{t:[1.2,1.6,3.5],heal:[165,250,800]},"\u62B1\u8D77\u4F86\u6703\u6574\u96BB\u5782\u4E0B\u53BB\uFF0C\u50CF\u4E00\u689D\u6BDB\u5DFE\u3002","heart"),Zt("zhaocai","\u62DB\u8CA1",5,"mansion","swat",1e3,72,.7,45,45,2,[20,90],"\u62DB\u8CA1\u9032\u5BF6","\u62DB\u624B\u964D\u4E0B\u91D1\u5E63\u96E8\uFF0C{n} \u679A\u91D1\u5E63\u96A8\u6A5F\u7838\u5411\u6575\u4EBA\uFF0C\u6BCF\u679A\u9020\u6210 {dmg} \u9B54\u6CD5\u50B7\u5BB3\uFF1B\u6BCF\u6B21\u65BD\u653E\u6709 {g}% \u6A5F\u7387\u591A\u7D66\u4F60 1 \u689D\u5C0F\u9B5A\u4E7E\u3002",{n:[18,22,40],dmg:[80,120,350],g:[35,50,100]},"\u5DE6\u624B\u62DB\u5BA2\uFF0C\u53F3\u624B\u62DB\u8CA1\uFF0C\u5C3E\u5DF4\u62DB\u4F60\u904E\u4F86\u3002","coin"),Zt("cainiao","\u83DC\u9CE5",1,"village","hiss",650,48,.6,35,35,1,[30,80],"\u934B\u84CB\u9632\u79A6","\u7372\u5F97 {sh} \u8B77\u76FE 4 \u79D2\uFF0C\u76F8\u9130\u968A\u53CB\u4E5F\u7372\u5F97\u4E00\u534A\u3002",{sh:[240,340,520]},"\u982D\u76D4\u662F\u8DDF\u5EDA\u623F\u501F\u7684\u3002"),Zt("huofu","\u4F19\u4F15",1,"village","glutton",660,50,.6,30,25,1,[20,80],"\u5927\u934B\u83DC","\u958B\u98EF\uFF01\u6CBB\u7642\u81EA\u5DF1 {heal}\uFF0C\u76F8\u9130\u968A\u53CB\u6CBB\u7642 40%\u3002",{heal:[260,370,560]},"\u716E\u4EC0\u9EBC\u90FD\u662F\u4E00\u5927\u934B\uFF0C\u4E0D\u5403\u5B8C\u4E0D\u51C6\u8D70\u3002"),Zt("haobing","\u865F\u5175",2,"village","knead",560,44,.65,25,25,3,[20,75],"\u885D\u92D2\u865F","\u5439\u97FF\u865F\u89D2\uFF0C2 \u683C\u5167\u968A\u53CB\u653B\u901F\u63D0\u9AD8 {as}%\uFF0C\u6301\u7E8C 4 \u79D2\uFF0C\u4E26\u56DE\u5FA9 {heal} \u751F\u547D\u3002",{as:[30,40,60],heal:[80,120,200]},"\u8D77\u5E8A\u865F\u4E00\u97FF\uFF0C\u6574\u689D\u5DF7\u5B50\u90FD\u8D77\u5E8A\u3002","horn"),Zt("chihou","\u65A5\u5019",3,"village","ambush",680,64,.8,30,30,1,[20,70],"\u9707\u64BC\u5F48","\u8DF3\u5230\u6700\u9060\u7684\u6575\u4EBA\u8EAB\u908A\u4E1F\u51FA\u9707\u64BC\u5F48\uFF0C\u5C0D 1 \u683C\u5167\u6575\u4EBA\u9020\u6210 {dmg} \u9B54\u6CD5\u50B7\u5BB3\u4E26\u64CA\u6688 {st} \u79D2\u3002",{dmg:[170,255,420],st:[1,1.3,2]},"\u4F60\u4EE5\u70BA\u90A3\u662F\u4E00\u68F5\u8349\u3002"),Zt("paozhang","\u7832\u9577",3,"village","watch",600,62,.68,25,25,4,[0,85],"\u8FEB\u64CA\u7832","\u5411\u6575\u4EBA\u6700\u5BC6\u96C6\u8655\u9023\u6253 {n} \u767C\uFF0C\u6BCF\u767C\u5C0D 1 \u683C\u5167\u6575\u4EBA\u9020\u6210 {dmg} \u7269\u7406\u50B7\u5BB3\u3002",{n:[3,3,5],dmg:[145,218,370]},"\u8033\u6735\u4E0D\u592A\u597D\uFF0C\u4F60\u8981\u5927\u8072\u4E00\u9EDE\u3002","bomb"),Zt("lianzhang","\u8001\u9023\u9577",4,"village","zoom",950,76,.82,45,40,1,[0,70],"\u6700\u5F8C\u4E00\u5F79","\u514D\u75AB\u63A7\u5236\uFF0C{t} \u79D2\u5167\u539F\u5730\u6A6B\u6383 {n} \u6B21\uFF0C\u6BCF\u6B21\u5C0D 1 \u683C\u5167\u6575\u4EBA\u9020\u6210 {dmg} \u7269\u7406\u50B7\u5BB3\uFF0C\u4E26\u56DE\u5FA9\u9020\u6210\u50B7\u5BB3\u7684 30%\u3002",{t:[1.6,1.6,2],n:[6,6,10],dmg:[60,91,270]},"\u90A3\u96BB\u773C\u775B\u7684\u6545\u4E8B\uFF0C\u4ED6\u6709\u4E03\u7A2E\u7248\u672C\u3002"),Zt("shutong","\u66F8\u50EE",1,"books","yowl",480,38,.68,15,20,4,[0,50],"\u66F8\u9801\u98DB\u821E","\u5C04\u51FA 3 \u5F35\u66F8\u9801\uFF0C\u6BCF\u5F35\u9020\u6210 {dmg} \u9B54\u6CD5\u50B7\u5BB3\u3002",{dmg:[84,126,205]},"\u628A\u501F\u66F8\u8B49\u54AC\u721B\u4E86\uFF0C\u6240\u4EE5\u4F4F\u4E0B\u4F86\u3002","page"),Zt("moshui","\u58A8\u6C34",2,"books","swat",600,50,.7,25,25,2,[10,65],"\u6253\u7FFB\u58A8\u6C34","\u628A\u58A8\u6C34\u74F6\u63A8\u5230\u76EE\u6A19\u8173\u4E0B\uFF0C\u5C0D 1 \u683C\u5167\u6575\u4EBA\u9020\u6210 {dmg} \u9B54\u6CD5\u50B7\u5BB3\u4E26\u6C89\u9ED8 {t} \u79D2\u3002",{dmg:[155,232,370],t:[2,2.5,3.5]},"\u539F\u672C\u662F\u767D\u8C93\u3002","quill"),Zt("keshui","\u778C\u7761",2,"books","glutton",780,50,.55,35,35,1,[40,100],"\u6253\u500B\u76F9","\u7761 2.5 \u79D2\uFF0C\u53D7\u5230\u7684\u50B7\u5BB3\u964D\u4F4E 35%\uFF0C\u6BCF\u79D2\u56DE\u5FA9 {heal}% \u6700\u5927\u751F\u547D\uFF1B\u9192\u4F86\u4F38\u61F6\u8170\uFF0C\u5C0D\u76F8\u9130\u6575\u4EBA\u9020\u6210 {dmg} \u9B54\u6CD5\u50B7\u5BB3\u4E26\u64CA\u6688 0.8 \u79D2\u3002",{heal:[9,10,14],dmg:[150,225,360]},"\u4E00\u5929\u7761\u5341\u516B\u5C0F\u6642\uFF0C\u5269\u4E0B\u516D\u5C0F\u6642\u5728\u627E\u5730\u65B9\u7761\u3002"),Zt("zhentan","\u5075\u63A2",3,"books","ambush",660,66,.8,30,30,1,[0,55],"\u627E\u5230\u7834\u7DBB","\u6A19\u8A18\u76EE\u6A19 5 \u79D2\uFF0C\u8B93\u4ED6\u53D7\u5230\u7684\u50B7\u5BB3\u63D0\u9AD8 {vu}%\uFF0C\u518D\u88DC\u4E0A\u4E00\u8A18\u5FC5\u5B9A\u7206\u64CA\u7684 {dmg} \u7269\u7406\u50B7\u5BB3\u3002",{vu:[20,22,30],dmg:[230,345,560]},"\u7F50\u7F50\u4E0D\u898B\u4E86\uFF0C\u5147\u624B\u5C31\u5728\u9019\u9593\u5C4B\u5B50\u88E1\u3002"),Zt("shiren","\u8A69\u4EBA",4,"books","watch",680,64,.78,25,30,4,[0,80],"\u7D19\u98DB\u6A5F\u9577\u8A69","\u653E\u51FA {n} \u67B6\u7D19\u98DB\u6A5F\uFF0C\u96A8\u6A5F\u98DB\u5411\u6575\u4EBA\uFF0C\u6BCF\u67B6\u9020\u6210 {dmg} \u9B54\u6CD5\u50B7\u5BB3\u3002",{n:[9,10,24],dmg:[98,147,320]},"\u5BEB\u4E86\u4E09\u767E\u9996\uFF0C\u90FD\u5728\u8B1B\u540C\u4E00\u689D\u9B5A\u3002","plane"),Zt("jiuming","\u4E5D\u547D",5,"books","yowl",880,48,.72,30,35,4,[30,90],"\u4E5D\u547D\u9B42\u706B","\u53EC\u51FA 9 \u5718\u9B42\u706B\u8FFD\u64CA\u6575\u4EBA\uFF0C\u6BCF\u5718\u9020\u6210 {dmg} \u9B54\u6CD5\u50B7\u5BB3\u3002\u88AB\u6253\u5012\u6642\uFF0C\u6703\u7528\u6389\u4E00\u689D\u547D\uFF0C\u4EE5 {rv}% \u751F\u547D\u7AD9\u8D77\u4F86\uFF08\u6BCF\u5834\u4E00\u6B21\uFF09\u3002",{dmg:[130,195,700],rv:[40,50,100]},"\u9084\u5269\u5E7E\u689D\u547D\uFF0C\u5979\u81EA\u5DF1\u4E5F\u5FD8\u4E86\u3002","soul"),Zt("caicha","\u63A1\u8336",1,"wild","watch",480,48,.72,15,20,4,[0,55],"\u4E00\u5FC3\u4E8C\u8449","\u5411 3 \u540D\u4E0D\u540C\u7684\u6575\u4EBA\u5404\u5C04\u51FA\u4E00\u7247\u8336\u8449\uFF0C\u9020\u6210 {dmg} \u7269\u7406\u50B7\u5BB3\uFF0C\u4E26\u56DE\u5FA9\u81EA\u5DF1 {heal} \u751F\u547D\u3002",{dmg:[105,158,250],heal:[90,130,200]},"\u53EA\u63A1\u65E9\u4E0A\u516D\u9EDE\u524D\u7684\u90A3\u4E00\u7247\u3002","tealeaf"),Zt("xianggu","\u9999\u83C7",2,"wild","yowl",560,40,.65,25,25,3,[0,65],"\u5B62\u5B50\u96F2","\u5728\u76EE\u6A19\u8EAB\u4E0A\u653E\u51FA\u5B62\u5B50\uFF0C5 \u79D2\u5167\u5C0D 1 \u683C\u5167\u6575\u4EBA\u5171\u9020\u6210 {dmg} \u9B54\u6CD5\u50B7\u5BB3\uFF0C\u4E26\u8B93\u4ED6\u5011\u53D7\u5230\u7684\u6CBB\u7642\u6E1B\u534A\u3002",{dmg:[310,465,750]},"\u4E0B\u904E\u96E8\u4E4B\u5F8C\u6703\u8B8A\u591A\u96BB\u3002","spore"),Zt("zhusun","\u7AF9\u7B4D",3,"wild","hiss",880,56,.58,50,45,1,[50,100],"\u96E8\u5F8C\u6625\u7B4D","\u7AF9\u7B4D\u5F9E\u5730\u9762\u5192\u51FA\uFF0C\u5C0D 1 \u683C\u5167\u6575\u4EBA\u9020\u6210 {dmg} \u9B54\u6CD5\u50B7\u5BB3\u4E26\u64CA\u98DB {st} \u79D2\uFF0C\u81EA\u5DF1\u96D9\u9632\u63D0\u9AD8 {ar}\uFF0C\u6301\u7E8C 4 \u79D2\u3002",{dmg:[155,232,380],st:[1.2,1.4,2],ar:[30,45,80]},"\u525D\u5230\u6700\u5F8C\uFF0C\u88E1\u9762\u9084\u662F\u8C93\u3002"),Zt("asen","\u963F\u68EE",3,"wild","glutton",900,62,.65,40,40,1,[20,80],"\u8001\u6A39\u5DE8\u638C","\u5DE8\u638C\u6A6B\u62CD\uFF0C\u5C0D\u524D\u65B9\u6247\u5F62\u6575\u4EBA\u9020\u6210 {dmg}\uFF0B\u81EA\u8EAB\u6700\u5927\u751F\u547D {hp}% \u7684\u7269\u7406\u50B7\u5BB3\uFF0C\u56DE\u5FA9\u9020\u6210\u50B7\u5BB3\u7684 50%\u3002",{dmg:[105,158,260],hp:[6,7,10]},"\u982D\u4E0A\u7684\u9CE5\u5DE2\u6709\u4EBA\u4F4F\uFF0C\u8D70\u8DEF\u8981\u8F15\u3002"),Zt("shihu","\u77F3\u864E",4,"wild","ambush",780,82,.85,35,35,1,[0,60],"\u6708\u4E0B\u64B2\u64CA","\u64B2\u5411\u751F\u547D\u6700\u4F4E\u7684\u6575\u4EBA\uFF0C\u9020\u6210 {dmg} \u7269\u7406\u50B7\u5BB3\u4E26\u8B93\u4ED6\u6D41\u8840\uFF1B\u82E5\u56E0\u6B64\u6253\u5012\u5C0D\u65B9\uFF0C\u7ACB\u523B\u518D\u64B2\u4E00\u6B21\u3002",{dmg:[260,390,1100]},"\u904E\u99AC\u8DEF\u8ACB\u6162\u884C\uFF0C\u9019\u88E1\u662F\u4ED6\u5BB6\u3002"),Zt("yunbao","\u96F2\u8C79",5,"wild","zoom",950,82,.9,40,40,1,[0,80],"\u96F2\u7AEF","\u5316\u70BA\u96F2\u9727\uFF0C\u7121\u6CD5\u88AB\u9078\u4E2D\uFF1B{t} \u79D2\u5167\u7A81\u8972 3 \u683C\u5167\u6575\u4EBA {n} \u6B21\uFF0C\u6BCF\u6B21\u9020\u6210 {dmg} \u7269\u7406\u50B7\u5BB3\u4E26\u8996\u70BA\u666E\u653B\u3002",{t:[1.8,1.8,2.5],n:[9,10,25],dmg:[106,159,380]},"\u5927\u5BB6\u8AAA\u7260\u5DF2\u7D93\u4E0D\u5728\u4E86\u3002\u7260\u53EA\u662F\u4E0D\u60F3\u88AB\u627E\u5230\u3002")],Ft=Object.fromEntries(nn.map(n=>[n.id,n])),eo=[1,2,3,4,5].map(n=>nn.filter(t=>t.c===n)),Fn=(n,t,e,i,s,r,a,o,l,c={})=>({id:n,n:t,c:1,hp:e,ad:i,as:s,arm:r,mr:a,r:o,m:l,foe:1,v:{},...c}),ix=Object.fromEntries([Fn("laser","\u7D05\u5149\u9EDE",260,28,.7,0,0,1,[0,999],{dodge:.25,d:"\u600E\u9EBC\u6293\u90FD\u6293\u4E0D\u5230\u3002"}),Fn("roach","\u5C0F\u5F37",420,42,.8,10,10,1,[0,999],{ms:1.6,d:"\u6703\u98DB\u7684\u90A3\u7A2E\u3002"}),Fn("cuke","\u5C0F\u9EC3\u74DC",900,50,.6,20,20,1,[0,60],{d:"\u5B89\u5B89\u975C\u975C\u653E\u5728\u4F60\u80CC\u5F8C\u3002"}),Fn("robo","\u6383\u5730\u6A5F\u5668\u4EBA",1300,62,.65,45,20,1,[20,70],{d:"\u5361\u4F4F\u4E86\u4E5F\u6703\u7E7C\u7E8C\u8F49\u3002"}),Fn("vac","\u5438\u5875\u5668",3400,110,.6,45,45,1,[30,90],{big:1.5,d:"\u4E00\u63D2\u96FB\uFF0C\u5168\u5BB6\u7684\u8C93\u90FD\u4E0D\u898B\u4E86\u3002"}),Fn("dryer","\u5439\u98A8\u6A5F",1900,70,.7,30,50,3,[0,70],{p:"hot",d:"\u71B1\u98A8\u6A21\u5F0F\u3002"}),Fn("carrier","\u5916\u51FA\u7C60",5200,130,.55,60,60,1,[40,100],{big:1.5,d:"\u770B\u5230\u5B83\uFF0C\u5C31\u77E5\u9053\u8981\u53BB\u6253\u91DD\u4E86\u3002"}),Fn("tub","\u6D17\u6FA1\u65E5",9e3,170,.6,70,70,2,[40,100],{big:1.6,p:"bubble",d:"\u6240\u6709\u8C93\u7684\u60E1\u5922\u3002"}),Fn("fish1","\u5433\u90ED\u9B5A",450,0,.5,20,20,1,[0,999],{fish:1,d:"\u958B\u6230\u6642\u5438\u5F15\u9644\u8FD1\u6575\u4EBA\u7684\u6CE8\u610F\u3002"}),Fn("fish2","\u5927\u9BAA\u9B5A",1600,0,.5,40,40,1,[0,999],{fish:1,big:1.15,d:"\u958B\u6230\u6642\u5438\u5F15\u9644\u8FD1\u6575\u4EBA\u7684\u6CE8\u610F\u3002"}),Fn("fish3","\u65D7\u9B5A\u738B",3200,160,.7,70,70,1,[0,999],{fish:1,big:1.3,d:"\u958B\u6230\u6642\u5438\u5F15\u9644\u8FD1\u6575\u4EBA\uFF0C\u9084\u6703\u7528\u528D\u5634\u523A\u4EBA\u3002"})].map(n=>[n.id,n])),Us=n=>Ft[n]||ix[n];var bi=n=>1-n.team,nx=(n,t,e)=>{let i=n.foes(t).filter(s=>s!==e);return i.length?i:n.ok(e)?[e]:[]},M0=(n,t,e)=>n.ok(e)?e:n.nearest(t),S0=(n,t,e,i)=>{let[s,r]=Ue[t.hex],[a,o]=Ue[e.hex],l=Math.hypot(a-s,o-r)||1,c=t.hex,h=-1;for(let f=0;f<48;f++){if(n.occ[f]>=0&&f!==t.hex)continue;let d=Ue[f][0]-s,u=Ue[f][1]-r,p=(d*(a-s)+u*(o-r))/l;Math.abs(d*(o-r)-u*(a-s))/l<.75&&p<=l+i&&p>h&&(h=p,c=f)}return c},ta={jipai:{init:(n,t)=>t.on.hit.push((e,i,s)=>{i.crisp&&e.has(i,"crisp")&&(e.hurt(i,s,i.crisp,"m",{skill:0}),e.fx("crumb",{u:s.i}))}),f(n,t,e,i){t.crisp=i.dmg,n.add(t,"as",i.as,4,{id:"crisp"}),n.fx("fry",{u:t.i})}},heilun:{self:1,f(n,t,e,i){n.fx("soupUp",{u:t.i}),n.shield(t,t,i.sh,4,{end:()=>{if(t.alive){n.fx("soup",{u:t.i});for(let s of n.around(t.hex,1,bi(t)))n.hurt(t,s,i.dmg)}}})}},zhennai:{f(n,t,e,i){t.busy=i.n*.09+.1;for(let s=0;s<i.n;s++)n.after(s*.09,()=>{let r=M0(n,t,e);r&&t.alive&&n.shoot(t,r,"pearl",a=>{n.hurt(t,a,i.dmg,"p"),n.add(a,"slow",15,1.5),n.fx("pearl",{u:a.i})},{sp:11,arc:.1,sz:1.5})})}},mianhua:{self:1,f(n,t,e,i){for(let s of n.pals(t).sort((r,a)=>r.hp/r.mhp-a.hp/a.mhp).slice(0,i.n))n.shield(t,s,i.sh,5),n.fx("candy",{u:s.i})}},digua:{f(n,t,e,i){let s=i.n,r=(a,o)=>n.shoot(a,o,"ball",l=>{if(n.hurt(t,l,i.dmg),n.stun(l,.25),n.fx("bounce",{u:l.i}),--s>0){let c=nx(n,t,l).sort((h,f)=>be(h.hex,l.hex)-be(f.hex,l.hex));c.length&&r(l,c[0])}},{dur:.3,arc:1,sz:1.5,sure:1});r(t,e)}},daju:{f(n,t,e,i){let s=n.cluster(t,2,4)||e;n.fx("shadow",{h:s.hex,r:2,t:.75}),n.leap(t,s.hex,.75,()=>{n.fx("slam",{u:t.i,r:2});for(let r of n.around(t.hex,2,bi(t)))n.hurt(t,r,i.dmg+t.mhp*i.hp/100/t.ap),n.stun(r,i.st)},{h:3.2})}},pingan:{self:1,f(n,t,e,i){let s=n.weakest(n.pals(t));s&&(n.cleanse(s),n.heal(t,s,i.heal),n.add(s,"dr",20,2.5,{id:"bless"}),n.fx("bless",{u:s.i,from:t.i}))}},luogu:{f(n,t,e,i){n.fx("gong",{u:t.i,r:2});for(let s of n.around(t.hex,2,bi(t)))n.hurt(t,s,i.dmg),n.add(s,"slow",25,3)}},qiantong:{f(n,t,e,i){let s=n.r();if(s<.34){n.fx("omen",{u:t.i,lv:2}),n.hurt(t,e,i.big,"p");for(let r of n.around(e.hex,1,e.team))r!==e&&n.hurt(t,r,i.big*.4,"p");n.fx("omenHit",{u:e.i,lv:2})}else if(s<.67)n.fx("omen",{u:t.i,lv:1}),n.hurt(t,e,i.mid,"p"),n.stun(e,1.5),n.fx("omenHit",{u:e.i,lv:1});else{n.fx("omen",{u:t.i,lv:0});let r=n.hurt(t,e,i.sm,"p");n.heal(t,t,r,{raw:1}),n.fx("omenHit",{u:e.i,lv:0})}}},xingshi:{f(n,t,e,i){let s=new Set,r=i.n,a=l=>{if(!l||!t.alive)return o();s.add(l.i),n.leap(t,l.hex,.3,()=>{if(n.ok(l)&&(n.hurt(t,l,i.dmg,"p"),n.fx("lion",{u:l.i})),--r>0){let c=n.foes(t).filter(h=>!s.has(h.i));a(n.nearest(t,c.length?c:n.foes(t)))}else o()},{h:1.3})},o=()=>{t.alive&&(n.shield(t,t,i.sh,4),n.fx("firework",{u:t.i}))};a(e)}},menshen:{self:1,init:(n,t)=>t.on.struck.push((e,i,s)=>{e.has(i,"gate")&&(e.dmg(i,s,s.ad*.5,"m",{dot:1}),e.fx("reflect",{u:s.i}))}),f(n,t,e,i){n.fx("gate",{u:t.i,t:i.t}),n.add(t,"dr",i.dr,i.t,{id:"gate"});for(let s of n.around(t.hex,2,bi(t)))n.add(s,"taunt",0,i.t,{src:t.i})}},hongxian:{f(n,t,e,i){let s=n.foes(t).sort((a,o)=>be(a.hex,e.hex)-be(o.hex,e.hex)).slice(0,i.n);for(let a of s)n.hurt(t,a,i.dmg);let r=s.filter(a=>a.alive).map(a=>a.i);if(r.length>1){let a={ids:r,p:i.sp/100};(n.links||=[]).push(a),n.fx("thread",{from:t.i,ids:r.slice(),t:i.t}),n.after(i.t,()=>{n.links=n.links.filter(o=>o!==a)})}}},touyu:{f(n,t,e,i){n.hurt(t,e,i.dmg,"p"),e.mana=Math.max(0,e.mana-i.mn),t.mana=Math.min(t.mmx-5,t.mana+i.mn*.6),n.fx("steal",{u:e.i,from:t.i}),n.add(t,"unt",0,.9,{self:1}),n.fx("vanish",{u:t.i});let s=Ls[t.hex].filter(r=>n.occ[r]<0).sort((r,a)=>be(a,e.hex)-be(r,e.hex));s.length&&n.leap(t,s[0],.35,null,{h:.6})}},xiaojuan:{f(n,t,e,i){n.fx("ink",{u:t.i,to:e.i});for(let s of n.cone(t,e,4.3,.8))n.after(.15,()=>{n.hurt(t,s,i.dmg),n.add(s,"blind",0,i.t)})}},langhua:{f(n,t,e,i){let s=S0(n,t,e,2.4),r=n.line(t,e,.8,be(t.hex,s)+.6),a=t.hex;n.fx("wave",{u:t.i,from:a,to:s}),n.leap(t,s,.42,()=>n.add(t,"as",i.as,3,{id:"surf"}),{h:.25});for(let o of r)n.after(.1+be(a,o.hex)*.07,()=>{n.hurt(t,o,i.dmg,"p"),o.alive&&n.push(o,a,1)})}},jiusheng:{self:1,f(n,t,e,i){let s=n.pals(t).filter(o=>o!==t),r=n.weakest(s.length?s:[t]);if(!r)return;let a=()=>{if(r.alive){r!==t&&_e(t.hex,r.hex)>2&&r.b.r>1&&n.pull(r,t.hex,.35),n.shield(t,r,i.sh,4),n.fx("buoy",{u:r.i});for(let o=1;o<=4;o++)n.after(o,()=>n.heal(t,r,i.heal/4))}};r===t?a():n.lob(t,r.hex,"buoy",a,{dur:.4,arc:1,sz:1.2})}},dengta:{f(n,t,e,i){n.fx("beam",{u:t.i,to:e.i});for(let s of n.line(t,e,.7))n.hurt(t,s,i.dmg),n.add(s,"sM",30,5)}},chuanzhang:{f(n,t,e,i){let s=n.far(t,5)||e;n.shoot(t,s,"anchor",r=>{if(n.hurt(t,r,i.dmg),!!r.alive){_e(t.hex,r.hex)>1&&n.pull(r,t.hex,.35),n.stun(r,i.st),n.fx("anchor",{u:r.i,from:t.i}),t.tgt=r.i;for(let a of n.pals(t))_e(a.hex,r.hex)<=Math.max(2,a.b.r)&&(a.tgt=r.i)}},{sp:9,arc:.15,sz:1.4,sure:1})}},shaoye:{f(n,t,e,i){n.lob(t,e.hex,"wine",()=>{n.fx("glass",{h:e.hex}),n.ok(e)&&(n.hurt(t,e,i.dmg),n.add(e,"sA",i.sr,4))},{dur:.35,arc:.7,sz:1.3})}},guanjia:{f(n,t,e,i){let s=(r,a)=>{for(let o=0;o<3;o++)n.after(o*.09,()=>{t.alive&&n.ok(r)&&n.shoot(t,r,"knife",l=>{if(n.hurt(t,l,i.dmg,"p"),n.fx("knife",{u:l.i}),o===2&&!l.alive&&a<3){let c=n.nearest(t);c&&t.alive&&s(c,a+1)}},{sp:12,arc:.05,miss:()=>{if(o===2&&a<3){let l=n.nearest(t);l&&t.alive&&s(l,a+1)}}})})};s(e,0)}},gongjue:{self:1,f(n,t,e,i){n.fx("noble",{u:t.i}),n.add(t,"dr",i.dr,3,{id:"noble"}),n.heal(t,t,i.heal)}},furen:{f(n,t,e,i){let s=n.cluster(t,1,5)||e,r=s.hex;n.fx("perfume",{h:r,t:4,r:1});for(let a=0;a<4;a++)n.after(.2+a,()=>{for(let o of n.around(r,1,bi(t)))n.hurt(t,o,i.dmg),n.add(o,"slow",30,1.2)})}},buou:{f(n,t,e,i){t.busy=.9,n.fx("flop",{u:t.i,r:2});for(let s of n.around(t.hex,2,bi(t)))n.stun(s,i.t,{k:"charm"});for(let s of n.pals(t))n.heal(t,s,i.heal),n.fx("heartHeal",{u:s.i})}},zhaocai:{f(n,t,e,i){t.busy=.8,n.fx("wave2",{u:t.i});for(let s=0;s<i.n;s++)n.after(.1+s*1.6/i.n,()=>{let r=n.foes(t);if(!r.length)return;let a=n.r.pick(r);n.lob(t,a.hex,"coin",()=>{n.ok(a)&&n.hurt(t,a,i.dmg),n.fx("coinHit",{h:a.hex})},{dur:.4,drop:1})});n.r()*100<i.g&&(n.coins[t.team]++,n.e({k:"coin",u:t.i}))}},cainiao:{self:1,f(n,t,e,i){n.fx("pot",{u:t.i}),n.shield(t,t,i.sh,4);for(let s of n.pals(t))s!==t&&_e(s.hex,t.hex)===1&&n.shield(t,s,i.sh/2,4)}},huofu:{self:1,f(n,t,e,i){n.fx("stew",{u:t.i}),n.heal(t,t,i.heal);for(let s of n.pals(t))s!==t&&_e(s.hex,t.hex)===1&&(n.heal(t,s,i.heal*.4),n.fx("steam",{u:s.i}))}},haobing:{self:1,f(n,t,e,i){n.fx("bugle",{u:t.i});for(let s of n.pals(t))_e(s.hex,t.hex)<=2&&(n.add(s,"as",i.as,4,{id:"bugle"}),n.heal(t,s,i.heal),n.fx("cheerUp",{u:s.i}))}},chihou:{f(n,t,e,i){let s=n.far(t)||e;n.leap(t,s.hex,.4,()=>{n.fx("flash",{u:t.i});for(let r of n.around(s.alive?s.hex:t.hex,1,bi(t)))n.hurt(t,r,i.dmg),n.stun(r,i.st);t.tgt=s.i},{h:1.6})}},paozhang:{f(n,t,e,i){t.busy=i.n*.3;for(let s=0;s<i.n;s++)n.after(s*.3,()=>{if(!t.alive)return;let r=n.cluster(t,1)||e,a=r.hex;n.fx("muzzle",{u:t.i}),n.lob(t,a,"bomb",()=>{n.fx("boom",{h:a});for(let o of n.around(a,1,bi(t)))n.hurt(t,o,i.dmg,"p")},{dur:.6,arc:2.4,sz:1.2})})}},lianzhang:{f(n,t,e,i){t.busy=i.t,n.add(t,"cci",0,i.t,{id:"rage"}),n.fx("spin",{u:t.i,t:i.t});for(let s=0;s<i.n;s++)n.after((s+.5)*i.t/i.n,()=>{if(!t.alive)return;let r=0;for(let a of n.around(t.hex,1,bi(t)))r+=n.hurt(t,a,i.dmg,"p");n.fx("whirl",{u:t.i}),r&&n.heal(t,t,r*.3,{raw:1})})}},shutong:{f(n,t,e,i){for(let s=0;s<3;s++)n.after(s*.12,()=>{let r=M0(n,t,e);r&&t.alive&&n.shoot(t,r,"page",a=>{n.hurt(t,a,i.dmg),n.fx("page",{u:a.i})},{sp:8,arc:.4,sz:1.4})})}},moshui:{f(n,t,e,i){let s=e.hex;n.lob(t,s,"inkpot",()=>{n.fx("inkSplash",{h:s,r:1});for(let r of n.around(s,1,bi(t)))n.hurt(t,r,i.dmg),n.add(r,"sil",0,i.t)},{dur:.42,arc:.9,sz:1.2})}},keshui:{self:1,f(n,t,e,i){t.selfSleep=!0,t.busy=2.5,t.hold=!0,n.add(t,"dr",35,2.5,{id:"nap"}),n.add(t,"sleep",0,2.5,{self:1}),n.fx("nap",{u:t.i,t:2.5});for(let s=1;s<=5;s++)n.after(s*.5,()=>n.heal(t,t,t.mhp*i.heal/200));n.after(2.5,()=>{if(t.selfSleep=!1,t.hold=!1,!!t.alive){n.fx("stretch",{u:t.i});for(let s of n.around(t.hex,1,bi(t)))n.hurt(t,s,i.dmg),n.stun(s,.8)}})}},zhentan:{f(n,t,e,i){n.fx("mark",{u:e.i,t:5}),n.add(e,"vuln",i.vu,5,{id:"mark"}),n.after(.22,()=>{n.ok(e)&&t.alive&&(n.hurt(t,e,i.dmg,"p",{crit:!0}),n.fx("clue",{u:e.i}))})}},shiren:{f(n,t,e,i){t.busy=.9;for(let s=0;s<i.n;s++)n.after(s*.8/i.n,()=>{let r=n.foes(t);!r.length||!t.alive||n.shoot(t,n.r.pick(r),"plane",a=>{n.hurt(t,a,i.dmg),n.fx("plane",{u:a.i})},{dur:.55,arc:1.1,sz:1.3})})}},jiuming:{init:(n,t)=>{t.lives=1,t.liveP=t.def.v.rv[t.star-1]},f(n,t,e,i){t.busy=.8,n.fx("souls",{u:t.i});for(let s=0;s<9;s++)n.after(.1+s*.09,()=>{let r=n.foes(t);!r.length||!t.alive||n.shoot(t,n.r.pick(r),"soul",a=>{n.hurt(t,a,i.dmg),n.fx("soulHit",{u:a.i})},{dur:.6,arc:1.2,sz:1.6})})}},caicha:{f(n,t,e,i){let s=n.foes(t).sort((r,a)=>be(r.hex,t.hex)-be(a.hex,t.hex)).slice(0,3);for(let r of s)n.shoot(t,r,"tealeaf",a=>{n.hurt(t,a,i.dmg,"p"),n.fx("leaf",{u:a.i})},{sp:9,arc:.3,sz:1.5});n.heal(t,t,i.heal)}},xianggu:{f(n,t,e,i){let s=e.hex;n.fx("spore",{h:s,t:5,r:1});for(let r of n.around(s,1,bi(t))){n.dot(r,i.dmg*t.ap/5,5,"m",t,"spore"),n.add(r,"wound",50,5);for(let a of t.on.dealt)a(n,t,r,0,{skill:1})}}},zhusun:{f(n,t,e,i){n.fx("bamboo",{u:t.i,r:1}),n.add(t,"arm",i.ar,4,{id:"husk"});for(let s of n.around(t.hex,1,bi(t)))n.hurt(t,s,i.dmg),n.stun(s,i.st),n.fx("up",{u:s.i,t:i.st})}},asen:{f(n,t,e,i){n.fx("claw",{u:t.i,to:e.i});let s=0;for(let r of n.cone(t,e,2.1,.35))s+=n.hurt(t,r,i.dmg+t.mhp*i.hp/100/t.adk,"p");n.heal(t,t,s*.5,{raw:1})}},shihu:{f(n,t,e,i){let s=0,r=()=>{let a=n.weakest(n.foes(t));!a||!t.alive||n.leap(t,a.hex,.32,()=>{n.ok(a)&&(n.hurt(t,a,i.dmg,"p"),n.fx("moon",{u:a.i}),t.tgt=a.i,a.alive?n.dot(a,i.dmg*.1*t.adk,4,"p",t,"bleed"):s++<4&&r())},{h:1.2})};r()}},yunbao:{f(n,t,e,i){t.busy=i.t,n.add(t,"unt",0,i.t,{self:1,id:"cloud"}),n.add(t,"cci",0,i.t,{id:"cloud2"}),n.fx("cloud",{u:t.i,t:i.t});let s=e;for(let r=0;r<i.n;r++)n.after(.12+r*(i.t-.2)/i.n,()=>{let a=n.around(t.hex,3,bi(t)),o=a.length?n.r.pick(a):n.nearest(t);if(!(!o||!t.alive)){s=o,n.hurt(t,o,i.dmg,"p",{atk:1,skill:0,crit:n.r()*100<t.cr});for(let l of t.on.hit)l(n,t,o,{});n.fx("cloudHit",{u:o.i})}});n.after(i.t,()=>{t.alive&&(t.mana=0,s.alive&&n.leap(t,s.hex,.2,null,{h:.5}))})}},cuke:{f(n,t){n.fx("scare",{u:t.i});for(let e of n.around(t.hex,1,bi(t)))n.push(e,t.hex,2,.45),n.stun(e,1)}},robo:{f(n,t,e){let i=S0(n,t,e,3),s=n.line(t,e,.85,be(t.hex,i)+.5);n.fx("sweep",{u:t.i,from:t.hex,to:i}),n.leap(t,i,.6,null,{h:0});for(let r of s)n.hurt(t,r,130*t.b.ad/62),n.push(r,t.hex,1)}},vac:{f(n,t){n.fx("suck",{u:t.i,t:1.2}),t.busy=1.2;for(let e of n.foes(t))_e(e.hex,t.hex)<=4&&n.pull(e,t.hex,.6);n.after(.8,()=>{if(t.alive)for(let e of n.around(t.hex,2,bi(t)))n.hurt(t,e,1.6*t.b.ad)})}},dryer:{f(n,t,e){n.fx("hotwind",{u:t.i,to:e.i});for(let i of n.cone(t,e,4,.75))n.hurt(t,i,1.5*t.b.ad),n.dot(i,.4*t.b.ad,4,"m",t,"hot"),n.push(i,t.hex,1)}},carrier:{f(n,t,e){n.fx("catch",{u:t.i,to:e.i}),n.add(e,"unt",0,2.5,{self:1,id:"caged"}),n.add(e,"stun",0,2.6,{self:1,id:"caged2"}),n.after(2.5,()=>{e.alive&&(n.fx("release",{u:e.i}),n.hurt(t,e,2.2*t.b.ad))})}},tub:{f(n,t){n.fx("bath",{u:t.i,r:3});for(let e of n.around(t.hex,3,bi(t)))n.hurt(t,e,1.5*t.b.ad),n.add(e,"slow",35,4),n.stun(e,.8)}}};var $t={night:{n:"\u591C\u5E02",kind:"o",col:"#e8633a",d:"\u591C\u5E02\u8C93\u9020\u6210\u7684\u50B7\u5BB3\u63D0\u9AD8 {dmg}%\u3002\u6BCF\u6253\u5012\u4E00\u500B\u6575\u4EBA\uFF0C\u6709 {g}% \u6A5F\u7387\u6389\u51FA 1 \u689D\u5C0F\u9B5A\u4E7E\u3002",v:{dmg:[30,54,110],g:[25,45,70]}},temple:{n:"\u5EDF\u53E3",kind:"o",col:"#c8322a",d:"\u5EDF\u53E3\u8C93\u7B2C\u4E00\u6B21\u751F\u547D\u4F4E\u65BC 40% \u6642\uFF0C\u9999\u706B\u8B77\u8EAB\uFF1A{t} \u79D2\u5167\u4E0D\u53D7\u50B7\u5BB3\uFF0C\u4E26\u56DE\u5FA9 {heal}% \u6700\u5927\u751F\u547D\u3002",v:{t:[1.1,1.6,2.6],heal:[18,40,75]}},harbor:{n:"\u6F01\u6E2F",kind:"o",col:"#2c7fc0",d:"\u958B\u6230\u6642\u5728\u524D\u6392\u653E\u4E00\u689D{fish}\uFF0C\u5438\u5F15\u9644\u8FD1\u6575\u4EBA\u5148\u653B\u64CA\u7260\u3002\u6F01\u6E2F\u8C93\u751F\u547D\u63D0\u9AD8 {hp}\u3002",v:{fish:["\u5433\u90ED\u9B5A","\u5927\u9BAA\u9B5A","\u65D7\u9B5A\u738B"],hp:[30,120,280]}},mansion:{n:"\u8C6A\u5B85",kind:"o",col:"#9a5fc0",d:"\u6700\u8CB4\u6C23\u7684\u8C6A\u5B85\u8C93\u6234\u4E0A\u7687\u51A0\uFF1A\u751F\u547D\u63D0\u9AD8 {hp}%\uFF0C\u9020\u6210\u7684\u50B7\u5BB3\u63D0\u9AD8 {dmg}%\u3002\uFF086\uFF09\u5168\u90E8\u8C6A\u5B85\u8C93\u90FD\u6234\u3002",v:{hp:[24,75,50],dmg:[22,70,50]}},village:{n:"\u7737\u6751",kind:"o",col:"#6f8a3c",d:"\u5B88\u671B\u76F8\u52A9\uFF1A\u7737\u6751\u8C93\u958B\u6230\u6642\uFF0C\u8EAB\u908A\u6BCF\u6709\u4E00\u540D\u76F8\u9130\u968A\u53CB\uFF0C\u653B\u64CA\u8207\u6CD5\u5F37\u63D0\u9AD8 {ad}%\uFF0C\u96D9\u9632\u63D0\u9AD8 {ar}\uFF08\u6700\u591A\u7B97 3 \u540D\uFF09\u3002",v:{ad:[11,19,29],ar:[11,18,30]}},books:{n:"\u66F8\u5E97",kind:"o",col:"#3f6fb0",d:"\u5168\u968A\u6CD5\u5F37\u63D0\u9AD8 {ap}%\u3002\u66F8\u5E97\u8C93\u6BCF 2 \u79D2\u591A\u56DE {mn} \u9B54\u529B\u3002",v:{ap:[16,30,55],mn:[5,9,14]}},wild:{n:"\u6DF1\u5C71",kind:"o",col:"#3f8f5a",d:"\u6DF1\u5C71\u8C93\u751F\u547D\u4F4E\u65BC 60% \u6642\u91CE\u6027\u89BA\u9192\uFF1A\u653B\u901F\u63D0\u9AD8 {as}%\uFF0C\u9020\u6210\u50B7\u5BB3\u6642\u56DE\u5FA9\u5176\u4E2D {vamp}%\u3002",v:{as:[48,85,160],vamp:[20,34,55]}},hiss:{n:"\u54C8\u6C23",kind:"h",col:"#7a8794",d:"\u5F13\u80CC\u54C8\u6C23\uFF1A\u54C8\u6C23\u8C93\u96D9\u9632\u63D0\u9AD8 {ar}\uFF0C\u5176\u4ED6\u968A\u53CB\u63D0\u9AD8 {al}\u3002",v:{ar:[26,75,140],al:[5,14,28]}},glutton:{n:"\u5403\u8CA8",kind:"h",col:"#d98a2e",d:"\u5403\u8CA8\u8C93\u6700\u5927\u751F\u547D\u63D0\u9AD8 {hp}%\uFF0C\u958B\u6230\u5F8C\u6BCF 4 \u79D2\u56DE\u5FA9 {heal}% \u6700\u5927\u751F\u547D\u3002",v:{hp:[14,30,60],heal:[1.5,3,5]}},zoom:{n:"\u66B4\u885D",kind:"h",col:"#e0b020",d:"\u6BCF 6 \u79D2\u66B4\u885D\u4E00\u6B21\uFF1A\u66B4\u885D\u8C93 3 \u79D2\u5167\u653B\u901F\u63D0\u9AD8 {as}%\uFF0C\u8DD1\u5F97\u66F4\u5FEB\u3002",v:{as:[95,165,260]}},ambush:{n:"\u57CB\u4F0F",kind:"h",col:"#4a4560",d:"\u958B\u6230\u6642\u8DF3\u5230\u6575\u4EBA\u5F8C\u6392\u3002\u57CB\u4F0F\u8C93\u7206\u64CA\u7387\u63D0\u9AD8 {cr}%\uFF0C\u7206\u64CA\u50B7\u5BB3\u63D0\u9AD8 {cd}%\u3002",v:{cr:[25,50,75],cd:[22,55,110]}},watch:{n:"\u9060\u671B",kind:"h",col:"#3a9ab0",d:"\u9060\u671B\u8C93\u548C\u76EE\u6A19\u6BCF\u9694\u4E00\u683C\uFF0C\u9020\u6210\u7684\u50B7\u5BB3\u63D0\u9AD8 {dmg}%\u3002",v:{dmg:[7,14,28]}},yowl:{n:"\u788E\u5FF5",kind:"h",col:"#b04a90",d:"\u788E\u5FF5\u8C93\u6CD5\u5F37\u63D0\u9AD8 {ap}%\u3002\u788E\u5FF5\u8C93\u7684\u6280\u80FD\u6703\u8B93\u6575\u4EBA\u9B54\u6297\u964D\u4F4E {sr}%\uFF0C\u6301\u7E8C 4 \u79D2\u3002",v:{ap:[42,80,145],sr:[25,40,60]}},knead:{n:"\u8E0F\u8E0F",kind:"h",col:"#e88aa0",d:"\u5168\u968A\u6BCF 3 \u79D2\u56DE\u5FA9 {heal}% \u6700\u5927\u751F\u547D\u3002\u8E0F\u8E0F\u8C93\u7684\u6CBB\u7642\u8207\u8B77\u76FE\u63D0\u9AD8 {pw}%\u3002",v:{heal:[1.8,4.8,8],pw:[20,55,100]}},swat:{n:"\u624B\u7662",kind:"h",col:"#c05a30",d:"\u624B\u7662\u8C93\u653B\u64CA\u6642\u6709 {ch}% \u6A5F\u7387\u628A\u76EE\u6A19\u63A8\u5012\uFF1A\u591A\u9020\u6210 {dmg}% \u653B\u64CA\u529B\u7684\u50B7\u5BB3\uFF0C\u4E26\u64CA\u6688 {st} \u79D2\u3002",v:{ch:[32,42,60],dmg:[70,130,200],st:[.6,.8,1.1]}}},kc=[2,4,6],ea=Object.keys($t).filter(n=>$t[n].kind==="o"),w0=Object.keys($t).filter(n=>$t[n].kind==="h");function ia(n,t,e={}){let i=new Set,s={};for(let a of n){let o=t[a.id];!o||!o.o||i.has(a.id)||(i.add(a.id),s[o.o]=(s[o.o]||0)+1,s[o.h]=(s[o.h]||0)+1)}let r={};for(let a of n)for(let o of a.items||[])if(o.startsWith("badge_")){let l=o.slice(6),c=t[a.id];c&&c.o!==l&&c.h!==l&&(r[l]=(r[l]||new Set).add(a.id))}for(let a in r)s[a]=(s[a]||0)+r[a].size;for(let a in e)e[a]&&(s[a]=(s[a]||0)+e[a]);return Object.entries(s).map(([a,o])=>({k:a,n:o,lv:kc.filter(l=>o>=l).length})).sort((a,o)=>o.lv-a.lv||o.n-a.n||(a.k<o.k?-1:1))}var Un=["A","B","C","D","E","F","G","H"],jt=(n,t,e)=>({n,s:t,d:e}),lr={A:jt("\u8C93\u6293\u677F",{ad:10},"\u78E8\u722A\u5B50\u7528\u3002"),B:jt("\u9017\u8C93\u68D2",{as:12},"\u624B\u773C\u5354\u8ABF\u8A13\u7DF4\u3002"),C:jt("\u8C93\u7F50\u982D",{hp:150},"\u6253\u958B\u5C31\u6703\u8DD1\u904E\u4F86\u3002"),D:jt("\u76AE\u9805\u5708",{ar:20},"\u6709\u9EDE\u7DCA\uFF0C\u4F46\u5F88\u5E25\u3002"),E:jt("\u5C0F\u6BDB\u6BEF",{mr:20},"\u8E0F\u4E00\u8E0F\u518D\u7761\u3002"),F:jt("\u8C93\u8584\u8377",{ap:12},"\u805E\u4E86\u6703\u7FFB\u809A\u3002"),G:jt("\u5C0F\u9234\u943A",{mn:15},"\u8D70\u8DEF\u6703\u97FF\u3002"),H:jt("\u5E78\u904B\u9B5A\u9AA8",{cr:18},"\u6368\u4E0D\u5F97\u4E1F\u3002"),AA:jt("\u78E8\u5229\u7684\u722A\u5B50",{ad:50},"\u7D14\u7CB9\u7684\u653B\u64CA\u529B\u3002"),AB:jt("\u96F7\u5C04\u7B46",{ad:15,as:20},"\u6BCF\u6B21\u666E\u653B\u8B93\u81EA\u5DF1\u653B\u901F\u63D0\u9AD8 6%\uFF0C\u53EF\u4EE5\u4E00\u76F4\u758A\u5230\u6230\u9B25\u7D50\u675F\u3002"),AC:jt("\u5927\u8089\u7403",{ad:15,hp:250},"\u666E\u653B\u984D\u5916\u9020\u6210\u76EE\u6A19\u6700\u5927\u751F\u547D 2.5% \u7684\u771F\u5BE6\u50B7\u5BB3\u3002"),AD:jt("\u7D19\u7BB1\u507D\u88DD",{ad:20,ar:25},"\u751F\u547D\u4F4E\u65BC 50% \u6642\u8EB2\u9032\u7D19\u7BB1\uFF1A1.5 \u79D2\u5167\u7121\u6CD5\u88AB\u9078\u4E2D\uFF0C\u4E26\u56DE\u5FA9 15% \u751F\u547D\u3002\u6BCF\u5834\u4E00\u6B21\u3002"),AE:jt("\u5976\u8C93\u8E0F\u6BEF",{ad:20,mr:25,vamp:15},"\u9020\u6210\u50B7\u5BB3\u6642\u56DE\u8840\uFF1B\u751F\u547D\u4F4E\u65BC 40% \u6642\u7372\u5F97\u6700\u5927\u751F\u547D 20% \u7684\u8B77\u76FE\u3002"),AF:jt("\u8C93\u8349\u624B\u5957",{ad:20,ap:20,vamp:12},"\u9020\u6210\u50B7\u5BB3\u7684 20% \u6703\u6CBB\u7642\u751F\u547D\u6700\u4F4E\u7684\u968A\u53CB\u3002"),AG:jt("\u81EA\u52D5\u9935\u98DF\u5668",{ad:20,mn:15},"\u6BCF\u6B21\u666E\u653B\u591A\u56DE 5 \u9B54\u529B\u3002"),AH:jt("\u751F\u9B5A\u7247\u5200",{ad:30,cr:35,cd:20},"\u6280\u80FD\u4E5F\u53EF\u4EE5\u7206\u64CA\u3002"),BB:jt("\u96FB\u52D5\u9017\u8C93\u68D2",{as:40},"\u6BCF\u7B2C 3 \u6B21\u666E\u653B\u653E\u96FB\uFF0C\u5C0D 4 \u540D\u6575\u4EBA\u9020\u6210 45 \u9B54\u6CD5\u50B7\u5BB3\u3002"),BC:jt("\u8DD1\u6B65\u6EFE\u8F2A",{as:15,hp:250},"\u65BD\u653E\u6280\u80FD\u5F8C 5 \u79D2\u5167\u653B\u901F\u63D0\u9AD8 50%\u3002"),BD:jt("\u9632\u8214\u8863",{as:15,ar:25},"\u6BCF\u6B21\u653B\u64CA\u6216\u6328\u6253\uFF0C\u653B\u64CA\u8207\u6CD5\u5F37\u63D0\u9AD8 2%\uFF0C\u6700\u591A 25 \u5C64\uFF1B\u758A\u6EFF\u6642\u96D9\u9632\u63D0\u9AD8 25\u3002"),BE:jt("\u96D9\u982D\u9017\u8C93\u68D2",{as:20,mr:20},"\u666E\u653B\u6703\u540C\u6642\u6253\u53E6\u4E00\u540D\u6575\u4EBA\uFF0C\u9020\u6210 55% \u50B7\u5BB3\u3002"),BF:jt("\u72C2\u6B61\u8C93\u8349\u7403",{as:20,ap:15},"\u6BCF\u6B21\u666E\u653B\u8B93\u6CD5\u5F37\u63D0\u9AD8 5%\uFF0C\u53EF\u4EE5\u4E00\u76F4\u758A\u3002"),BG:jt("\u53EE\u5679\u6BDB\u7403",{as:20,mn:15,ap:10},"\u666E\u653B\u8B93\u76EE\u6A19\u9B54\u6297\u964D\u4F4E 30%\uFF0C\u6301\u7E8C 4 \u79D2\u3002"),BH:jt("\u958B\u7F50\u5668",{as:25,cr:20,ad:15},"\u666E\u653B\u8B93\u76EE\u6A19\u8B77\u7532\u964D\u4F4E 30%\uFF0C\u6301\u7E8C 4 \u79D2\u3002"),CC:jt("\u5BB6\u5EAD\u865F\u7F50\u7F50",{hp:750},"\u5927\u4EFD\u91CF\u3002"),CD:jt("\u6696\u6696\u5305",{hp:250,ar:20},"\u6BCF\u79D2\u8B93\u76F8\u9130\u6575\u4EBA\u640D\u5931 1% \u6700\u5927\u751F\u547D\uFF0C\u4E26\u8B93\u6CBB\u7642\u6E1B\u534A\u3002"),CE:jt("\u967D\u5149\u8C93\u7AA9",{hp:200,mr:25},"\u6BCF\u79D2\u56DE\u5FA9 2% \u6700\u5927\u751F\u547D\u3002"),CF:jt("\u8FA3\u5473\u7F50\u982D",{hp:200,ap:25},"\u6280\u80FD\u547D\u4E2D\u6703\u707C\u71D2\uFF1A8 \u79D2\u5167\u640D\u5931 10% \u6700\u5927\u751F\u547D\uFF0C\u6CBB\u7642\u6E1B\u534A\u3002"),CG:jt("\u6D41\u52D5\u98F2\u6C34\u6A5F",{hp:200,mn:15},"\u6BCF 5 \u79D2\u66FF\u81EA\u5DF1\u548C\u76F8\u9130\u968A\u53CB\u56DE\u5FA9 12% \u5DF2\u640D\u5931\u751F\u547D\u3002"),CH:jt("\u6700\u5F8C\u4E00\u53E3",{hp:200,cr:20,ad:15},"\u751F\u547D\u4F4E\u65BC 60% \u6642\uFF0C\u6700\u5927\u751F\u547D\u63D0\u9AD8 20%\uFF0C\u653B\u64CA\u63D0\u9AD8 25%\u3002\u6BCF\u5834\u4E00\u6B21\u3002"),DD:jt("\u4ED9\u4EBA\u638C\u76C6\u683D",{ar:65},"\u88AB\u666E\u653B\u6642\u523A\u50B7\u76F8\u9130\u6575\u4EBA\uFF0C\u9020\u6210 40 \u9B54\u6CD5\u50B7\u5BB3\uFF08\u6BCF\u79D2\u6700\u591A\u4E00\u6B21\uFF09\uFF0C\u4E26\u8B93\u53D7\u5230\u7684\u666E\u653B\u50B7\u5BB3\u964D\u4F4E 8%\u3002"),DE:jt("\u77F3\u7345\u5B50",{ar:25,mr:25},"\u6BCF\u6709\u4E00\u540D\u6575\u4EBA\u76EF\u8457\u4F60\uFF0C\u96D9\u9632\u63D0\u9AD8 16\u3002"),DF:jt("\u6CE1\u6CE1\u6D74\u5E3D",{ar:20,ap:25},"\u958B\u6230\u6642\u7372\u5F97\u6700\u5927\u751F\u547D 25% \u7684\u8B77\u76FE\uFF0C\u6301\u7E8C 8 \u79D2\uFF1B\u8B77\u76FE\u6D88\u5931\u5F8C\u6CD5\u5F37\u63D0\u9AD8 20%\u3002"),DG:jt("\u5435\u6B7B\u4EBA\u9234\u943A",{ar:20,mn:20},"2 \u683C\u5167\u6575\u4EBA\u653B\u901F\u964D\u4F4E 20%\u3002"),DH:jt("\u93AE\u5B9A\u9805\u5708",{ar:25,cr:20,hp:150},"\u53D7\u5230\u7684\u50B7\u5BB3\u964D\u4F4E 10%\uFF1B\u751F\u547D\u9AD8\u65BC\u4E00\u534A\u6642\u964D\u4F4E 18%\u3002"),EE:jt("\u7F8A\u6BDB\u6C08",{mr:80},"\u6BCF 2 \u79D2\u56DE\u5FA9 5% \u6700\u5927\u751F\u547D\u3002"),EF:jt("\u975C\u96FB\u6BDB\u8863",{mr:25,ap:20},"2 \u683C\u5167\u6575\u4EBA\u9B54\u6297\u964D\u4F4E 30%\uFF0C\u4ED6\u5011\u65BD\u653E\u6280\u80FD\u6642\u6703\u88AB\u96FB\uFF0C\u53D7\u5230 140 \u9B54\u6CD5\u50B7\u5BB3\u3002"),EG:jt("\u5348\u7761\u6642\u5149",{mr:20,mn:20,ap:10},"\u6BCF\u79D2\u56DE\u5FA9 3 \u9B54\u529B\u3002"),EH:jt("\u9ECF\u6BDB\u6EFE\u7B52",{mr:20,as:35,cr:20},"\u958B\u6230\u5F8C 15 \u79D2\u5167\u514D\u75AB\u63A7\u5236\u3002"),FF:jt("\u8C93\u8584\u8377\u82B1\u5712",{ap:95},"\u7D14\u7CB9\u7684\u6CD5\u5F37\u3002"),FG:jt("\u9673\u5E74\u8C93\u8349\u8336",{ap:20,mn:20},"\u6230\u9B25\u4E2D\u6BCF 5 \u79D2\u6CD5\u5F37\u63D0\u9AD8 25%\u3002"),FH:jt("\u6C34\u6676\u9017\u8C93\u7403",{ap:45,cr:30,cd:25},"\u6280\u80FD\u4E5F\u53EF\u4EE5\u7206\u64CA\u3002"),GG:jt("\u958B\u7F50\u8072",{mn:30,ap:15},"\u65BD\u653E\u6280\u80FD\u5F8C\u7ACB\u523B\u56DE 20 \u9B54\u529B\u3002"),GH:jt("\u62DB\u8CA1\u8C93\u638C",{mn:15,cr:20,ad:15,ap:15,vamp:15},"\u653B\u64CA\u3001\u6CD5\u5F37\u3001\u5438\u8840\u5404\u4F86\u4E00\u9EDE\u3002"),HH:jt("\u795E\u79D8\u7D19\u7BB1",{cr:20},"\u6BCF\u5834\u6230\u9B25\u958B\u59CB\u6642\uFF0C\u96A8\u6A5F\u8B8A\u51FA 2 \u4EF6\u6210\u54C1\u88DD\u5099\u3002\u8981\u4F54\u6EFF 3 \u500B\u683C\u5B50\u3002")},sn=(n,t)=>n<t?n+t:t+n,Xe=n=>n.length===1,Os=Object.keys(lr).filter(n=>n.length===2),Nc={tank:["CC","DD","EE","CD","CE","DE","DH","DG","CG","AD"],ad:["AH","AA","AB","BH","AE","AG","CH","AC","BE","GH","BB","BD","EH"],ap:["FF","FH","GG","FG","CF","BF","BG","EG","GH","DF","EF","AF"],sup:["EG","GG","CG","FG","EF","DG","BG","FF"]};var sx={jipai:"ad",heilun:"tank",zhennai:"ad",mianhua:"sup",digua:"ap",daju:"tank",pingan:"sup",luogu:"ap",qiantong:"ad",xingshi:"ad",menshen:"tank",hongxian:"ap",touyu:"ad",xiaojuan:"ap",langhua:"ad",jiusheng:"sup",dengta:"ap",chuanzhang:"tank",shaoye:"ap",guanjia:"ad",gongjue:"tank",furen:"ap",buou:"sup",zhaocai:"ap",cainiao:"tank",huofu:"tank",haobing:"sup",chihou:"ad",paozhang:"ad",lianzhang:"ad",shutong:"ap",moshui:"ap",keshui:"tank",zhentan:"ad",shiren:"ap",jiuming:"ap",caicha:"ad",xianggu:"ap",zhusun:"tank",asen:"tank",shihu:"ad",yunbao:"ad"},cr=n=>sx[n]||"ad";var Gi=(n,t,e,i=0)=>n.on.tick.push({e:t,f:e,n:i}),rx=n=>n.hp/n.mhp,Af=(n,t)=>{for(let e in t)(e==="hp"||e==="ar"||e==="mr"||e==="mn"||e in n.m)&&(n.m[e]+=t[e])},ax={AB:n=>n.on.hit.push((t,e)=>t.add(e,"as",6,99,{id:"AB",stack:1})),AC:n=>n.on.hit.push((t,e,i)=>t.dmg(e,i,i.mhp*.025,"t",{dot:1})),AD:n=>n.on.low.push({at:.5,f(t,e){t.fx("hide",{u:e.i,t:1.5}),t.add(e,"unt",0,1.5,{self:1,id:"hide"}),t.heal(e,e,e.mhp*.15,{raw:1})}}),AE:n=>n.on.low.push({at:.4,f(t,e){t.shield(e,e,e.mhp*.2,5,{raw:1})}}),AF:n=>n.on.dealt.push((t,e,i,s,r)=>{if(r.dot)return;let a=t.weakest(t.pals(e));a&&a.hp<a.mhp&&t.heal(e,a,s*.2,{raw:1,q:1})}),AG:n=>{n.m.mhit=(n.m.mhit||0)+5},AH:n=>{n.sc=1},FH:n=>{n.sc=1},BB:n=>{let t=0;n.on.hit.push((e,i,s)=>{if(++t%3)return;let r=e.foes(i).sort((a,o)=>be(a.hex,s.hex)-be(o.hex,s.hex)).slice(0,4);e.fx("zap",{ids:r.map(a=>a.i),from:i.i});for(let a of r)e.dmg(i,a,45*i.ap,"m",{dot:1})})},BC:n=>n.on.cast.push((t,e)=>t.add(e,"as",50,5,{id:"BC"})),BD:n=>{let t=0,e=(i,s)=>{t>=25||(t++,i.add(s,"ad",2,99,{id:"BD",stack:1}),i.add(s,"ap",2,99,{id:"BD",stack:1}),t===25&&i.add(s,"arm",25,99,{id:"BD"}))};n.on.hit.push(e),n.on.struck.push(e)},BE:n=>(n.on.also||=[]).push((t,e,i)=>{let s=t.foes(e).filter(r=>r!==i&&_e(r.hex,e.hex)<=e.b.r+1).sort((r,a)=>be(r.hex,i.hex)-be(a.hex,i.hex));s[0]&&(e.b.r>1?t.shoot(e,s[0],e.def.p||"treat",r=>t.strike(e,r,.55,{extra:1}),{sp:9}):t.strike(e,s[0],.55,{extra:1}))}),BF:n=>n.on.hit.push((t,e)=>t.add(e,"ap",5,99,{id:"BF",stack:1})),BG:n=>n.on.hit.push((t,e,i)=>t.add(i,"sM",30,4)),BH:n=>n.on.hit.push((t,e,i)=>t.add(i,"sA",30,4)),CD:n=>Gi(n,1,(t,e)=>{for(let i of t.around(e.hex,1,1-e.team))t.dmg(e,i,i.mhp*.01,"t",{dot:1}),t.add(i,"wound",50,1.5);t.fx("warm",{u:e.i})}),CE:n=>Gi(n,1,(t,e)=>t.heal(e,e,e.mhp*.02,{raw:1,q:1})),CF:n=>n.on.dealt.push((t,e,i,s,r)=>{r.skill&&i.alive&&(t.dot(i,i.mhp*.0125,8,"t",e,"burn"),t.add(i,"wound",50,8))}),CG:n=>Gi(n,5,(t,e)=>{for(let i of t.pals(e))_e(i.hex,e.hex)<=1&&t.heal(e,i,(i.mhp-i.hp)*.12,{raw:1});t.fx("fountain",{u:e.i})},2),CH:n=>n.on.low.push({at:.6,f(t,e){e.m.hpP+=20,t.add(e,"ad",25,99,{id:"CH"}),t.fx("power",{u:e.i})}}),DD:n=>{let t=-9;n.m.adr=(n.m.adr||0)+8,n.on.struck.push((e,i)=>{if(!(e.t-t<1)){t=e.t,e.fx("thorn",{u:i.i});for(let s of e.around(i.hex,1,1-i.team))e.dmg(i,s,40,"m",{dot:1})}})},DE:n=>Gi(n,.5,(t,e)=>{let i=t.units.filter(s=>s.alive&&s.team!==e.team&&s.tgt===e.i).length;t.drop(e,"DE"),i&&t.add(e,"arm",16*i,.9,{id:"DE"})},.4),DF:n=>n.on.start.push((t,e)=>t.shield(e,e,e.mhp*.25,8,{raw:1,end:(i,s)=>i.add(s,"ap",20,99,{id:"DF"})})),DG:n=>Gi(n,.5,(t,e)=>{for(let i of t.around(e.hex,2,1-e.team))t.add(i,"slow",20,.8,{id:"DG"})},.4),DH:n=>{n.m.dr+=10,Gi(n,.25,(t,e)=>{rx(e)>.5&&t.add(e,"dr",9,.4,{id:"DH"})},.24)},EE:n=>Gi(n,2,(t,e)=>t.heal(e,e,e.mhp*.05,{raw:1,q:1})),EF:n=>{n.zap=1,Gi(n,.5,(t,e)=>{for(let i of t.around(e.hex,2,1-e.team))t.add(i,"sM",30,.8,{id:"EF"})},.4)},EG:n=>{n.m.mreg+=3},EH:n=>n.on.start.push((t,e)=>t.add(e,"cci",0,15,{id:"EH"})),FG:n=>Gi(n,5,(t,e)=>t.add(e,"ap",25,99,{id:"FG",stack:1})),GG:n=>{n.m.refund=(n.m.refund||0)+20}},ox={night(n,t,e,i,s){for(let r of t)r.m.amp+=s.dmg[i],r.on.kill.push((a,o)=>{a.coins[o.team]<8&&a.r()*100<s.g[i]&&(a.coins[o.team]++,a.e({k:"coin",u:o.i}))})},temple(n,t,e,i,s){for(let r of t)r.on.low.push({at:.4,save:1,f(a,o){a.add(o,"inv",0,s.t[i],{id:"incense"}),a.heal(o,o,o.mhp*s.heal[i]/100,{raw:1}),a.fx("incense",{u:o.i,t:s.t[i]})}})},harbor(n,t,e,i,s,r,a){for(let h of t)h.m.hp+=s.hp[i];let o=[2,3,1,4,0,5,8,9].map(h=>Nn(h,r)),l=o.find(h=>n.occ[h]<0);if(l===void 0)return;let c=n.add_(r,{id:"fish"+(i+1),star:1,pow:1+.18*Math.max(0,(a.stage||2)-2)},l);c&&c.on.start.push((h,f)=>{h.fx("fishIn",{u:f.i});for(let d of h.around(f.hex,3,1-r))d.def.h!=="ambush"&&h.add(d,"taunt",0,4.5,{src:f.i})})},mansion(n,t,e,i,s){let r=i===2?t:[[...t].sort((a,o)=>o.def.c*o.star*10+o.items.length*6-a.def.c*a.star*10-a.items.length*6)[0]];for(let a of r)a.m.hpP+=s.hp[i],a.m.amp+=s.dmg[i],a.crown=1},village(n,t,e,i,s){for(let r of t){let a=Math.min(3,e.filter(o=>o!==r&&_e(o.hex,r.hex)===1).length);r.m.ad+=s.ad[i]*a,r.m.ap+=s.ad[i]*a,r.m.ar+=s.ar[i]*a,r.m.mr+=s.ar[i]*a,a&&r.on.start.push((o,l)=>o.fx("salute",{u:l.i}))}},books(n,t,e,i,s){for(let r of e)r.m.ap+=s.ap[i];for(let r of t)Gi(r,2,(a,o)=>{o.lock<=0&&(o.mana=Math.min(o.mmx,o.mana+s.mn[i]))})},wild(n,t,e,i,s){for(let r of t)r.on.low.push({at:.6,f(a,o){a.add(o,"as",s.as[i],99,{id:"wild"}),a.add(o,"vamp",s.vamp[i],99,{id:"wild"}),a.fx("wild",{u:o.i})}})},hiss(n,t,e,i,s){for(let r of e){let a=r.def.h==="hiss"||t.includes(r)?s.ar[i]:s.al[i];r.m.ar+=a,r.m.mr+=a}},glutton(n,t,e,i,s){for(let r of t)r.m.hpP+=s.hp[i],Gi(r,4,(a,o)=>a.heal(o,o,o.mhp*s.heal[i]/100,{raw:1}))},zoom(n,t,e,i,s){for(let r of t)Gi(r,6,(a,o)=>{a.add(o,"as",s.as[i],3,{id:"zoom"}),a.add(o,"ms",60,3,{id:"zoom"}),a.fx("zoomies",{u:o.i,t:3})},4.6)},ambush(n,t,e,i,s){for(let r of t)r.m.cr+=s.cr[i],r.m.cd+=s.cd[i]},watch(n,t,e,i,s){for(let r of t)(r.on.amp||=[]).push((a,o,l)=>1+s.dmg[i]/100*_e(o.hex,l.hex))},yowl(n,t,e,i,s){for(let r of t)r.m.ap+=s.ap[i],r.on.dealt.push((a,o,l,c,h)=>{h.skill&&a.add(l,"sM",s.sr[i],4)})},knead(n,t,e,i,s){for(let r of t)r.m.heal+=s.pw[i];for(let r of e)Gi(r,3,(a,o)=>a.heal(o,o,o.mhp*s.heal[i]/100,{raw:1,q:1}))},swat(n,t,e,i,s){for(let r of t)r.on.hit.push((a,o,l,c)=>{c.extra||a.r()*100>=s.ch[i]||(a.dmg(o,l,o.ad*s.dmg[i]/100,"p",{dot:1}),a.stun(l,s.st[i]),a.fx("swat",{u:l.i,from:o.i}))})}},lx={hp15:(n,t,e)=>t.forEach(i=>{i.m.hp+=80+40*Math.max(0,(e.stage||2)-2)}),adap:(n,t)=>t.forEach(e=>{e.m.ad+=10,e.m.ap+=10}),as12:(n,t)=>t.forEach(e=>{e.m.as+=12}),armor:(n,t)=>t.forEach(e=>{e.m.ar+=14,e.m.mr+=14}),backrow:(n,t)=>t.forEach(e=>{e.row>=2&&(e.m.amp+=20)}),front:(n,t)=>t.forEach(e=>{e.row<=1&&(e.m.dr+=12)}),heal3:(n,t)=>t.forEach(e=>Gi(e,4,(i,s)=>i.heal(s,s,s.mhp*.03,{raw:1,q:1}))),mana15:(n,t)=>t.forEach(e=>{e.m.mn+=12}),crit:(n,t)=>t.forEach(e=>{e.m.cr+=18,e.m.cd+=20}),vamp:(n,t)=>t.forEach(e=>{e.m.vamp+=12}),second:(n,t,e,i)=>{n.th[i].second=!0},small:(n,t)=>t.forEach(e=>{e.def.c<=2&&(e.m.hpP+=20,e.m.amp+=16)}),bigstar:(n,t)=>{let e=t.filter(i=>i.star===3).length;e&&t.forEach(i=>{i.m.amp+=10*e})},mix:(n,t)=>{let e=new Set(t.map(i=>i.def.o)).size;t.forEach(i=>{i.m.hp+=30*e,i.m.ad+=1.5*e,i.m.ap+=1.5*e})},three:(n,t)=>n.after(6,()=>{for(let e of t)e.alive&&(n.add(e,"as",45,6,{id:"three"}),n.fx("zoomies",{u:e.i,t:6}))}),box:(n,t)=>t.forEach(e=>e.on.start.push((i,s)=>i.shield(s,s,s.mhp*.2,8,{raw:1}))),thorn:(n,t)=>t.forEach(e=>e.on.struck.push((i,s,r)=>i.dmg(s,r,18,"m",{dot:1}))),power:(n,t)=>t.forEach(e=>{e.m.hpP+=13,e.m.ad+=13,e.m.ap+=13}),rain:(n,t,e,i)=>{let s=()=>{let r=n.units.filter(o=>o.team!==i&&n.ok(o)),a=n.units.find(o=>o.team===i&&o.alive);if(!(!r.length||!a)){for(let o=0;o<3&&r.length;o++){let l=r.splice(n.r()*r.length|0,1)[0];n.lob(a,l.hex,"can",()=>{n.fx("canHit",{h:l.hex}),n.ok(l)&&n.dmg(a,l,l.mhp*.08,"m",{dot:1})},{dur:.5,drop:1,sz:1.5})}n.after(3,s)}};n.after(2,s)}};function T0(n){n.sides.forEach((t,e)=>{let i=n.units.filter(r=>r.team===e&&!r.def.foe);for(let r of i){let a=r.hex/6|0;r.row=e===0?a-4:3-a}for(let r of i){let a=r.items;if(a.includes("HH")){let o=n.r.pick(Os.filter(c=>c!=="HH")),l=n.r.pick(Os.filter(c=>c!=="HH"&&c!==o));a=["HH",o,l],r.items=a}for(let o of a){if(o.startsWith("badge_")){Af(r,{hp:150});continue}Af(r,lr[o].s),ax[o]?.(r)}ta[r.id]?.init?.(n,r)}let s=t.traits||ia(t.units,Ft,t.extra);n.sides[e].tr=s;for(let r of s)if(r.lv>0){let a=i.filter(o=>o.def.o===r.k||o.def.h===r.k||o.items.includes("badge_"+r.k));ox[r.k](n,a,i,r.lv-1,$t[r.k].v,e,t)}for(let r of t.augs||[])lx[r]?.(n,i,t,e);if(t.buff)for(let r of n.units)r.team===e&&Af(r,t.buff)});for(let t of[...n.units])t.def.h==="ambush"&&t.on.start.push((e,i)=>{let r=e.units.filter(l=>l.team!==i.team&&l.alive&&!l.def.fish).sort((l,c)=>(i.team===0?l.hex/6|0:-(l.hex/6|0))-(i.team===0?c.hex/6|0:-(c.hex/6|0))||Math.abs(l.hex%6-i.hex%6)-Math.abs(c.hex%6-i.hex%6))[0];if(!r)return;let a=-1,o=99;for(let l=0;l<48;l++)if(e.occ[l]<0){let c=l/6|0,h=be(l,r.hex)+(i.team===0?c:7-c)*.25;h<o&&(o=h,a=l)}a>=0&&(i.ambush=1,e.leap(i,a,.6,()=>{i.tgt=r.i},{h:2}))})}var Wi=1/30,cx=[1,1.7,3],hx=[1,1.55,2.5],Fc=24,fx=40,dx=1.15,Hi=Math.min,Vi=Math.max,Ke={stun:1,root:2,sil:4,blind:8,charm:16,sleep:32,inv:64,unt:128,cci:256},vn=Ke,Rf=Ke.stun|Ke.charm|Ke.sleep,vs=class{constructor({seed:t=1,sides:e,quiet:i=!1}){this.r=to(t),this.t=0,this.tick=0,this.quiet=i,this.ev=[],this.units=[],this.occ=new Int16Array(48).fill(-1),this.timers=[],this.win=null,this.sides=e,this.nid=0,this.th=[{},{}],this.coins=[0,0],this.q=new Int16Array(48),this.pv=new Int16Array(48),e.forEach((s,r)=>{for(let a of s.units)this.add_(r,a,a.field??Nn(a.hex,r))}),T0(this);for(let s of this.units)this.calc(s),s.hp=s.mhp,s.mana=Hi(s.mmx-1,s.def.m[0]+s.m.mn);for(let s of this.units)for(let r of s.on.start)r(this,s);this.flushStart()}add_(t,e,i){let s=Us(e.id),r=(e.star||1)-1,a=e.pow||1;if(this.occ[i]>=0&&(i=this.free(i)),i<0)return null;let o={i:this.units.length,uid:e.uid??-1-this.units.length,id:e.id,def:s,team:t,star:r+1,items:e.items||[],hex:i,home:i,hp:1,mhp:1,sh:0,shs:[],mana:0,mmx:s.m[1],alive:!0,tgt:-1,cd:.25+this.r()*.2,wind:0,atkT:-1,atkDur:0,moveT:0,moveD:0,from:i,castT:0,castF:null,busy:0,lock:0,flag:0,fx:[],face:t===0?-1:1,n:0,b:{hp:s.hp*cx[r]*a,ad:s.ad*hx[r]*a,as:s.as,ar:s.arm,mr:s.mr,r:s.r,ms:s.ms||1},m:{ad:0,as:0,ap:0,hp:0,hpP:0,ar:0,mr:0,cr:25,cd:40,vamp:0,amp:0,dr:0,mn:0,heal:0,dodge:(s.dodge||0)*100,mreg:0},on:{start:[],hit:[],struck:[],cast:[],kill:[],low:[],tick:[],dealt:[]},s:{p:0,m:0,t:0,tank:0,heal:0},ad:0,as:0,ap:0,ar:0,mr:0,lives:0,sc:0,big:s.big||1};return this.units.push(o),this.occ[i]=o.i,o}flushStart(){this.quiet&&(this.ev.length=0)}e(t){this.quiet||this.ev.push(t)}fx(t,e={}){this.quiet||this.ev.push({k:"fx",n:t,...e})}after(t,e){this.timers.push({t:this.t+t,f:e})}free(t,e=9){let i=-1,s=99;for(let r=0;r<48;r++)if(this.occ[r]<0){let a=be(r,t);a<s&&_e(r,t)<=e&&(s=a,i=r)}return i}calc(t){let e=t.m,i=t.b,s=e.ad,r=e.as,a=e.ap,o=i.ar+e.ar,l=i.mr+e.mr,c=e.amp,h=e.dr,f=e.vamp,d=0,u=0,p=0,v=0,g=0,m=i.ms,x=0;t.taunt=-1;for(let M of t.fx){let E=M.v;switch(M.k){case"ad":s+=E;break;case"as":r+=E;break;case"ap":a+=E;break;case"ar":o+=E;break;case"mr":l+=E;break;case"arm":o+=E,l+=E;break;case"amp":c+=E;break;case"dr":h=100-(100-h)*(1-E/100);break;case"vamp":f+=E;break;case"slow":d=Vi(d,E);break;case"sA":u=Vi(u,E);break;case"sM":p=Vi(p,E);break;case"vuln":v+=E;break;case"wound":g=Vi(g,E);break;case"ms":m*=1+E/100;break;case"taunt":t.taunt=M.src;break;default:x|=Ke[M.k]||0}}x&Ke.cci&&(x&=~(Rf|Ke.root|Ke.sil|Ke.blind)|(t.selfSleep?Ke.sleep:0),t.taunt=-1,d=0),t.ad=i.ad*(1+s/100),t.adk=1+s/100,t.as=Hi(4.5,Vi(.15,i.as*(1+r/100)*(1-d/100))),t.ap=1+a/100,t.ar=Vi(0,o*(1-u/100)),t.mr=Vi(0,l*(1-p/100)),t.amp=c,t.dr=Hi(90,h),t.vamp=f,t.vuln=v,t.wound=g,t.ms=m,t.flag=x,t.cr=e.cr,t.cdm=1+e.cd/100;let A=(i.hp+e.hp)*(1+e.hpP/100);if(A!==t.mhp){let M=t.hp/t.mhp;t.mhp=A,t.hp=A*M}}add(t,e,i,s,r={}){if(!t.alive)return;let a=e==="stun"||e==="charm"||e==="sleep"||e==="root"||e==="sil"||e==="blind"||e==="taunt";if(a&&!r.self&&t.flag&Ke.cci)return;let o=r.id||e;for(let c of t.fx)if(c.id===o&&c.k===e)return r.stack?(c.v=Hi(r.max??1e9,c.v+i),c.t=Vi(c.t,s)):(c.v=Vi(c.v,i),c.t=Vi(c.t,s)),c.src=r.src??c.src,this.calc(t),c;let l={k:e,v:i,t:s,id:o,src:r.src??-1,d:s};return t.fx.push(l),this.calc(t),a&&t.castF&&t.flag&(Rf|Ke.sil)&&!t.hold&&(t.castF=null,t.castT=0),l}has(t,e){for(let i of t.fx)if(i.id===e)return i;return null}drop(t,e){let i=t.fx.length;t.fx=t.fx.filter(s=>s.id!==e),t.fx.length!==i&&this.calc(t)}cleanse(t){t.fx=t.fx.filter(e=>!["stun","charm","sleep","root","sil","blind","slow","sA","sM","vuln","wound","dot","taunt"].includes(e.k)),this.calc(t)}stun(t,e,i={}){!t.alive||t.flag&Ke.cci||this.add(t,i.k||"stun",0,e,i)}dot(t,e,i,s,r,a){this.add(t,"dot",e,i,{id:a||"dot",src:r.i});let o=this.has(t,a||"dot");o&&(o.ty=s,o.n=o.n||0)}ok(t){return t.alive&&!(t.flag&Ke.unt)}foes(t){return this.units.filter(e=>e.team!==t.team&&this.ok(e))}pals(t){return this.units.filter(e=>e.team===t.team&&e.alive)}around(t,e,i){return this.units.filter(s=>s.team===i&&this.ok(s)&&_e(s.hex,t)<=e)}nearest(t,e=this.foes(t)){let i=null,s=1e9;for(let r of e){let a=_e(t.hex,r.hex)*10+be(t.hex,r.hex);a<s&&(s=a,i=r)}return i}far(t,e=99){let i=null,s=-1;for(let r of this.foes(t)){let a=_e(t.hex,r.hex);if(a>e)continue;let o=a*10+be(t.hex,r.hex);o>s&&(s=o,i=r)}return i}cluster(t,e,i=99){let s=null,r=-1;for(let a of this.foes(t)){if(_e(t.hex,a.hex)>i)continue;let o=this.around(a.hex,e,a.team).length*10-be(t.hex,a.hex);o>r&&(r=o,s=a)}return s}weakest(t){let e=null,i=9;for(let s of t){let r=s.hp/s.mhp;r<i&&(i=r,e=s)}return e}target(t){let e=this.units[t.tgt];return e&&this.ok(e)?e:this.nearest(t)}line(t,e,i=.62,s=99){let[r,a]=Ue[t.hex],[o,l]=Ue[e.hex],c=Math.hypot(o-r,l-a)||1,h=(o-r)/c,f=(l-a)/c;return this.foes(t).filter(d=>{let u=Ue[d.hex][0]-r,p=Ue[d.hex][1]-a,v=u*h+p*f;return v>-.1&&v<=s&&Math.abs(u*f-p*h)<=i})}cone(t,e,i,s){let[r,a]=Ue[t.hex],[o,l]=Ue[e.hex],c=Math.hypot(o-r,l-a)||1,h=(o-r)/c,f=(l-a)/c;return this.foes(t).filter(d=>{let u=Ue[d.hex][0]-r,p=Ue[d.hex][1]-a,v=Math.hypot(u,p)||1;return d===e||v<=i&&(u*h+p*f)/v>=s})}dmg(t,e,i,s,r={}){if(!e.alive||i<=0)return 0;if(e.flag&Ke.inv)return this.e({k:"dmg",u:e.i,a:0,im:1}),0;let a=r.crit;if(r.skill&&!a&&t.sc&&this.r()*100<t.cr&&(a=!0),a&&(i*=t.cdm),i*=1+t.amp/100,t.on.amp)for(let c of t.on.amp)i*=c(this,t,e,r);i*=1+e.vuln/100,s!=="t"&&(i*=dx);let o=i;s==="p"?i*=100/(100+e.ar):s==="m"&&(i*=100/(100+e.mr)),s!=="t"&&(i*=1-e.dr/100),r.atk&&e.m.adr&&(i*=1-e.m.adr/100),this.t>Fc&&(i*=1+(this.t-Fc)*.12);let l=i;if(e.sh>0){for(let c of e.shs){let h=Hi(c.v,l);if(c.v-=h,l-=h,l<=0)break}this.shSum(e)}e.hp-=l,t.s[s]+=i,e.s.tank+=o,this.e({k:"dmg",u:e.i,a:i,ty:s,crit:a,src:t.i,atk:r.atk,dot:r.dot}),!r.dot&&e.lock<=0&&!(e.flag&Ke.sleep)&&(e.mana=Hi(e.mmx,e.mana+Hi(38,o*.01+i*.035))),t.vamp>0&&!r.dot&&t.alive&&t!==e&&this.heal(t,t,i*t.vamp/100,{raw:1,q:1});for(let c of t.on.dealt)c(this,t,e,i,r);if(!r.link&&this.links){for(let c of this.links)if(c.ids.includes(e.i))for(let h of c.ids)h!==e.i&&this.dmg(t,this.units[h],i*c.p,"t",{link:1,dot:1})}return e.hp<=0?this.fall(e,t):this.low(e),i}low(t){for(let e of t.on.low)!e.done&&t.hp/t.mhp<e.at&&(e.done=!0,e.f(this,t))}fall(t,e){for(let s of t.on.low)if(!s.done&&s.save){s.done=!0,t.hp=1,s.f(this,t);return}let i=this.th[t.team];if(t.lives>0){t.lives--,this.rise(t,t.liveP);return}if(i.second&&!i.used&&!t.def.foe){i.used=!0,this.rise(t,50);return}if(t.hp=0,t.alive=!1,this.occ[t.hex]=-1,t.fx.length=0,t.flag=0,t.castF=null,this.e({k:"die",u:t.i,src:e.i}),e.team!==t.team)for(let s of e.on.kill)s(this,e,t);if(this.links)for(let s of this.links)s.ids=s.ids.filter(r=>r!==t.i)}rise(t,e){t.hp=t.mhp*e/100,t.fx=[],this.add(t,"inv",0,1,{id:"rise"}),this.fx("rise",{u:t.i})}heal(t,e,i,s={}){if(!e.alive||i<=0)return 0;s.raw||(i*=t.ap*(1+t.m.heal/100)),i*=1-e.wound/100,this.t>Fc&&(i*=Vi(.1,1-(this.t-Fc)*.08));let r=Hi(i,e.mhp-e.hp);return e.hp+=r,t.s.heal+=r,r>1&&this.e({k:"heal",u:e.i,a:r,q:s.q}),r}shield(t,e,i,s,r={}){if(!e.alive)return;r.raw||(i*=t.ap*(1+t.m.heal/100));let a={v:i,t:s,end:r.end};return e.shs.push(a),this.shSum(e),t.s.heal+=i,this.e({k:"shd",u:e.i,a:i}),a}shSum(t){let e=0;for(let i of t.shs)e+=i.v;if(t.shs.some(i=>i.v<=.5)){let i=t.shs.filter(s=>s.v<=.5);t.shs=t.shs.filter(s=>s.v>.5);for(let s of i)s.end?.(this,t)}t.sh=e}hurt(t,e,i,s="m",r={}){return this.dmg(t,e,i*(s==="m"?t.ap:t.adk),s,{skill:1,...r})}put(t,e){this.occ[t.hex]===t.i&&(this.occ[t.hex]=-1),t.hex=e,this.occ[e]=t.i,t.moveT=0}leap(t,e,i,s,r={}){let a=this.occ[e]<0||this.occ[e]===t.i?e:this.free(e);if(a<0){this.after(i,()=>s?.());return}let o=t.hex;this.put(t,a),t.busy=Vi(t.busy,i),t.atkT=-1,this.e({k:"jump",u:t.i,from:o,to:a,dur:i,h:r.h??1}),s&&this.after(i,()=>{t.alive&&s()})}push(t,e,i=1,s=.35){if(!t.alive||t.flag&Ke.cci)return;let r=t.hex;for(let a=0;a<i;a++){let o=-1,l=be(r,e);for(let c of Ls[r])this.occ[c]<0&&be(c,e)>l+.2&&(l=be(c,e),o=c);if(o<0)break;r=o}if(r!==t.hex){let a=t.hex;this.put(t,r),this.e({k:"jump",u:t.i,from:a,to:r,dur:s,h:.35,push:1})}this.stun(t,s,{id:"push"})}pull(t,e,i=.4){let s=this.free(e,2);if(s>=0&&be(s,e)<be(t.hex,e)){let r=t.hex;this.put(t,s),this.e({k:"jump",u:t.i,from:r,to:s,dur:i,h:.3,push:1})}this.stun(t,i,{id:"push"})}shoot(t,e,i,s,r={}){let a=Vi(.5,be(t.hex,e.hex)),o=r.dur??Vi(.12,a/(r.sp??7.5));this.e({k:"proj",p:i,from:t.i,to:e.i,dur:o,arc:r.arc??.25,sz:r.sz,hx:r.hx,ba:r.ba}),this.after(o,()=>{e.alive&&!(e.flag&Ke.unt&&!r.sure)?s(e):r.miss?.()})}lob(t,e,i,s,r={}){let a=r.dur??.55;this.e({k:"proj",p:i,from:t.i,hx:e,dur:a,arc:r.arc??1.4,sz:r.sz,drop:r.drop}),this.after(a,s)}strike(t,e,i=1,s={}){if(!e.alive)return;if(t.flag&Ke.blind||e.m.dodge>0&&this.r()*100<e.m.dodge){this.e({k:"miss",u:e.i});return}let r=this.r()*100<t.cr;!s.extra&&t.lock<=0&&(t.mana=Hi(t.mmx,t.mana+10+(t.m.mhit||0)));let a=this.dmg(t,e,t.ad*i,"p",{atk:1,crit:r});if(e.alive||a){for(let o of t.on.hit)o(this,t,e,{crit:r,extra:s.extra,mult:i});if(e.alive)for(let o of e.on.struck)o(this,e,t)}}step(){if(this.win!==null)return;if(this.t+=Wi,this.tick++,this.timers.length){let r=this.timers.filter(a=>a.t<=this.t);if(r.length){this.timers=this.timers.filter(a=>a.t>this.t),r.sort((a,o)=>a.t-o.t);for(let a of r)a.f()}}for(let r of this.ticks||[])r(this);let t=this.units.length,e=this.tick&1;for(let r=0;r<t;r++){let a=this.units[e?t-1-r:r];a.alive&&this.act(a)}let i=this.units.some(r=>r.alive&&r.team===0&&!r.def.fish),s=this.units.some(r=>r.alive&&r.team===1&&!r.def.fish);(!i||!s||this.t>=fx)&&(this.win=i&&!s?0:s&&!i?1:-1,this.e({k:"end",win:this.win}))}act(t){let e=!1;for(let a of t.fx){if(a.t-=Wi,a.k==="dot"&&(a.n+=Wi,a.n>=.5&&(a.n-=.5,this.dmg(this.units[a.src]||t,t,a.v*.5,a.ty,{dot:1}),!t.alive)))return;a.t<=0&&(e=!0)}if(e){let a=t.fx.filter(o=>o.t<=0&&o.end);t.fx=t.fx.filter(o=>o.t>0),this.calc(t);for(let o of a)o.end(this,t)}if(t.shs.length){let a=!1;for(let o of t.shs)o.t-=Wi,o.t<=0&&(o.v=0,a=!0);a&&this.shSum(t)}for(let a of t.on.tick)if(a.n+=Wi,a.n>=a.e&&(a.n-=a.e,a.f(this,t),!t.alive))return;if(t.m.mreg&&t.lock<=0&&(t.mana=Hi(t.mmx,t.mana+t.m.mreg*Wi)),t.lock>0&&(t.lock-=Wi),t.cd>0&&(t.cd-=Wi),t.moveT>0&&(t.moveT-=Wi,t.moveT>0))return;if(t.busy>0){if(t.busy-=Wi,t.castF&&t.busy<=t.castT){let a=t.castF;t.castF=null,a()}return}if(t.flag&Rf){t.atkT=-1;return}if(t.atkT>=0){t.atkT-=Wi,t.atkT<=0&&(t.atkT=-1,this.hitNow(t));return}if(t.mana>=t.mmx&&!(t.flag&Ke.sil)&&ta[t.id]){let a=this.target(t);if(a){this.cast(t,a);return}}let i=t.taunt>=0&&this.ok(this.units[t.taunt])?this.units[t.taunt]:null,s=!!i;if(!i&&(i=this.units[t.tgt],!i||!this.ok(i)||_e(t.hex,i.hex)>t.b.r)){let a=this.nearest(t);i=a&&_e(t.hex,a.hex)<=t.b.r?a:i&&this.ok(i)?i:a}if(!i)return;if(t.tgt=i.i,_e(t.hex,i.hex)<=t.b.r){if(t.cd<=0&&t.b.ad>0){let a=1/t.as;t.cd=a,t.atkDur=Hi(.55,a),t.atkT=Hi(.24,a*.38),t.n++,this.e({k:"atk",u:t.i,t:i.i,dur:t.atkDur,m:t.b.r<2})}return}if(t.flag&Ke.root||t.def.fish===1&&!t.b.ad)return;let r=this.path(t,s?i:null);if(r>=0){let a=.42/t.ms;this.e({k:"mv",u:t.i,from:t.hex,to:r,dur:a}),this.put(t,r),t.moveT=a,t.moveD=a}}hitNow(t){let e=this.units[t.tgt];if(!e||!this.ok(e)||_e(t.hex,e.hex)>t.b.r+1){t.cd=Hi(t.cd,.1);return}if(t.b.r>=2?this.shoot(t,e,t.def.p||"treat",i=>this.strike(t,i),{sp:9,ba:1}):this.strike(t,e),t.on.also)for(let i of t.on.also)i(this,t,e)}path(t,e){let{q:i,pv:s,occ:r}=this,a=e?[e]:this.foes(t);if(!a.length)return-1;s.fill(-2);let o=0,l=0;i[l++]=t.hex,s[t.hex]=-1;let c=-1,h=99;for(;o<l;){let d=i[o++];for(let p of a)if(bc[d*48+p.hex]<=t.b.r){let v=d;for(;s[v]!==t.hex&&s[v]>=0;)v=s[v];return v===t.hex?-1:v}let u=Ls[d];for(let p=0;p<u.length;p++){let v=u[p];s[v]===-2&&r[v]<0&&(s[v]=d,i[l++]=v)}}let f=e||this.nearest(t);for(let d of Ls[t.hex])if(r[d]<0){let u=be(d,f.hex);u<h&&(h=u,c=d)}return c>=0&&h<be(t.hex,f.hex)-.1?c:-1}cast(t,e){t.mana=0,t.lock=1,t.tgt=e.i,t.busy=.55,t.castT=.25,t.casts=(t.casts||0)+1,this.e({k:"cast",u:t.i,t:e.i,n:t.def.skill});let i=t.star-1,s={};for(let r in t.def.v)s[r]=t.def.v[r][i]??t.def.v[r];for(let r of this.foes(t))r.zap&&_e(r.hex,t.hex)<=2&&this.dmg(r,t,140,"m",{});t.alive&&(t.castF=()=>{let r=this.ok(e)?e:this.target(t);if(!(!r&&!ta[t.id].self)){ta[t.id].f(this,t,r||t,s),t.m.refund&&(t.mana=Hi(t.mmx-1,t.mana+t.m.refund));for(let a of t.on.cast)a(this,t)}})}run(){for(;this.win===null;)this.step();return this}stats(){return this.units.filter(t=>!t.def.fish).map(t=>({uid:t.uid,id:t.id,team:t.team,star:t.star,items:t.items,p:t.s.p,m:t.s.m,t:t.s.t,tank:t.s.tank,heal:t.s.heal,alive:t.alive}))}};var io=Math.PI*2,Mt=(n,t)=>n+Math.random()*(t-n),_n=n=>n[Math.random()*n.length|0],Ge=1.18,ss=(n,t,e,i={})=>{let s=n.v;s.p("pow",t[0],t[1]+.5,t[2],{z:[.35*(i.k||1),.95*(i.k||1)],l:.16,c:"#fff6d8",add:.3,r:Mt(0,6),near:.4,fi:.01}),s.burst(i.s||"star4",t[0],t[1]+.5,t[2],i.n||6,{sp:3.2,z:[.26,.04],l:.35,cs:[e,"#ffffff"],d:3,near:.3})},rn=(n,t,e,i=6,s="#efe6d8",r=1)=>n.v.burst("smoke",t,.12,e,i,{sp:1.5*r,up:[.1,.5],z:[.25*r,.6*r],l:.5,c:s,a:.8,d:3,vr:1}),Ai=(n,t,e,i,s,r={})=>{for(let a=0;a<i;a++)n.v.p(Array.isArray(e)?_n(e):e,t[0]+Mt(-.38,.38),t[1]+Mt(0,.5),t[2]+Mt(-.3,.3),{v:[Mt(-.2,.2),Mt(.7,1.5)*(r.sp||1),0],z:r.z||[.16,.26],l:Mt(.5,.95),c:_n(s),w:Mt(0,r.w??.25),add:r.add??.2,vr:r.vr??1,r:r.r??0})},xn=(n,t,e)=>[n,t,e],E0={rise(n,t){let e=n.at(t.u);n.v.ring(e[0],e[2],2.4,"#b58cff",{s:"rosette",l:.9,vr:2}),Ai(n,e,["flame","star4"],16,["#c9a8ff","#ffe78a","#ffffff"],{z:[.3,.05],sp:1.6,add:.7}),n.say(t.u,"\u518D\u4F86","#ffe78a"),n.snd("revive")},fry(n,t){let e=n.at(t.u);Ai(n,e,["star4","crumb"],12,["#ffb13d","#ff7a2e","#ffe08a"],{sp:1.4,add:.5}),n.v.ring(e[0],e[2],1.9,"#ffb13d"),n.snd("sizzle")},crumb(n,t){let e=n.at(t.u);n.v.burst("crumb",e[0],e[1]+.55,e[2],5,{sp:2.2,z:[.1,.06],cs:["#e9a441","#b05f1c","#ffd88a"],g:7,l:.5})},soupUp(n,t){let e=n.at(t.u);Ai(n,e,"smoke",7,["#fff3df"],{z:[.25,.6],add:0}),n.snd("shield")},soup(n,t){let e=n.at(t.u);n.v.p("puddle",e[0],.11,e[2],{flat:1,z:[.8,3.1],l:.9,c:"#b5763a",a:.75,ease:1}),n.v.burst("drop",e[0],.5,e[2],18,{sp:3.4,up:[.5,1.5],z:[.26,.1],cs:["#c98a4b","#e8c48d"],g:9,l:.6}),Ai(n,e,"smoke",6,["#fff3df"],{z:[.3,.8],add:0}),n.snd("splash")},pearl(n,t){let e=n.at(t.u);n.v.burst("dot",e[0],e[1]+.5,e[2],5,{sp:2,z:[.14,.05],cs:["#3b2420","#d7ab80"],g:5,l:.35}),n.v.p("pow",e[0],e[1]+.5,e[2],{z:[.2,.55],l:.12,c:"#f7ead6",near:.4}),n.snd("pop")},candy(n,t){let e=n.at(t.u);for(let i=0;i<9;i++){let s=i/9*io;n.v.p("cloud",e[0]+Math.cos(s)*.75,e[1]+.25+i%3*.28,e[2]+Math.sin(s)*.5,{z:[.1,.6],l:.9,c:_n(["#f9b3cf","#a9dcf3","#fdeaa8","#ffffff"]),a:.95,v:[-Math.cos(s)*.7,.2,-Math.sin(s)*.5],d:2})}n.v.ring(e[0],e[2],1.8,"#f9b3cf"),n.snd("soft")},bounce(n,t){let e=n.at(t.u);ss(n,e,"#f0872b",{n:5}),rn(n,e[0],e[2],3,"#fbe3b5",.7),n.snd("boing")},shadow(n,t){let e=n.hx(t.h);n.v.p("dot",e[0],.12,e[2],{flat:1,z:[1,t.r*2*Ge+1.6],l:t.t,c:"#1a0f12",a:.55,fo:.05}),n.v.ring(e[0],e[2],t.r*2*Ge+1.2,"#ff8a3a",{l:t.t,from:.9,a:.8}),n.snd("fall")},slam(n,t){let e=n.at(t.u),i=t.r*2*Ge+1.4;n.v.p("crack",e[0],.115,e[2],{flat:1,z:[i*.5,i*.85],l:1.6,c:"#4a2418",a:.8,ease:1,r:Mt(0,6)}),n.v.ring(e[0],e[2],i,"#ffb13d",{l:.6}),n.v.ring(e[0],e[2],i*.7,"#ffffff",{l:.4,add:1}),rn(n,e[0],e[2],18,"#ead9c0",2),n.v.burst("paw",e[0],.4,e[2],8,{sp:4,up:[.6,1.4],z:[.4,.2],c:"#ffb13d",g:7,l:.8}),n.shake(1),n.snd("slam")},bless(n,t){let e=n.at(t.u),i=n.at(t.from);n.v.beam(xn(i[0],.9,i[2]),xn(e[0],.9,e[2]),.09,"#ffd24a",.3),n.v.p("page",e[0],e[1]+1.5,e[2],{z:[.2,.62],l:.9,c:"#ffdf7a",v:[0,-.3,0],near:.5}),n.v.ring(e[0],e[2],1.9,"#ffd24a",{s:"rosette",l:.8,vr:1.5}),Ai(n,e,["star4","plus"],9,["#fff1b0","#9be08a"],{add:.5}),n.snd("bless")},gong(n,t){let e=n.at(t.u),i=t.r*2*Ge+1.3;for(let s=0;s<3;s++)n.v.ring(e[0],e[2],i,["#ffd24a","#ff8a3a","#fff1b0"][s],{w:s*.1,l:.55,s:s?"ring":"bigring"});n.v.burst(["note","note2"],e[0],.8,e[2],7,{sp:2.6,z:[.34,.2],cs:["#ffd24a","#c8322a"],l:.8,rr:0,vr:1,d:1}),n.shake(.35),n.snd("gong")},omen(n,t){let e=n.at(t.u);n.v.p("stripe",e[0],e[1]+1.55,e[2],{z:[.2,.75],k:[.16,1],l:.8,c:"#e9cf95",near:.5,v:[0,.35,0]}),n.say(t.u,["\u5C0F\u5409","\u4E2D\u5409","\u5927\u5409"][t.lv],["#9be08a","#8fd0ff","#ffcf3a"][t.lv],1.15),n.snd(t.lv===2?"lucky":"shakebox")},omenHit(n,t){let e=n.at(t.u),i=["#9be08a","#8fd0ff","#ffcf3a"][t.lv];ss(n,e,i,{n:8+t.lv*5,k:1+t.lv*.25}),n.v.ring(e[0],e[2],1.6+t.lv*.9,i),t.lv===2&&(n.shake(.5),n.v.burst("coin",e[0],.5,e[2],8,{sp:3.5,up:[.8,1.6],z:[.24,.2],c:"#ffcf3a",g:8}))},lion(n,t){let e=n.at(t.u);ss(n,e,"#ff4a3a",{n:7}),n.v.burst("petal",e[0],.5,e[2],8,{sp:2.6,z:[.22,.1],cs:["#d9322a","#f5b93a","#36a852"],g:4,l:.7}),rn(n,e[0],e[2],4),n.snd("drum")},firework(n,t){let e=n.at(t.u);for(let i of["#ff5a4a","#ffd24a","#5fd08a"])n.v.burst("star4",e[0],1.3,e[2],8,{sp:3.4,up:[-.6,1.2],z:[.26,.03],c:i,l:.6,add:.8,d:2,w:.05});n.v.ring(e[0],e[2],1.9,"#ffd24a"),n.snd("firework")},gate(n,t){let e=n.at(t.u);n.prop("gate",e[0],e[2]+(e[2]>0?-.45:.45),t.t,{s:1,drop:1.6,u:t.u}),n.v.ring(e[0],e[2],4*Ge+1.2,"#f3c34a",{s:"rosette",l:.9,vr:.8}),n.v.ring(e[0],e[2],4*Ge+1,"#c8322a",{l:.5}),n.shake(.5),n.snd("door")},reflect(n,t){let e=n.at(t.u);n.v.p("shield",e[0],e[1]+.6,e[2],{z:[.3,.7],l:.22,c:"#ffd24a",add:.5,near:.4})},thread(n,t){let e=t.ids.filter(s=>n.live(s)),i=n.at(t.from);for(let s of e){let r=n.at(s);n.v.beam(xn(i[0],1,i[2]),xn(r[0],.8,r[2]),.06,"#ff3a4a",.5),n.v.p("heart",r[0],r[1]+1.4,r[2],{z:[.15,.45],l:.7,c:"#ff3a4a",near:.5})}for(let s=0;s<e.length;s++){let r=e[s],a=e[(s+1)%e.length];if(e.length===2&&s)break;n.v.beam([0,0,0],[0,0,0],.085,"#ff3a4a",t.t,{keep:!1,a:.95,f:o=>{if(!n.live(r)||!n.live(a))return o.dead=1,!1;let l=n.at(r),c=n.at(a);return o.a=xn(l[0],l[1]+.95,l[2]),o.b=xn(c[0],c[1]+.95,c[2]),o.t=Math.min(o.t,o.l*.98),!0}})}n.snd("string")},steal(n,t){let e=n.at(t.u),i=n.at(t.from);n.v.p("claws",e[0],e[1]+.55,e[2],{z:[.5,1],l:.22,c:"#ffffff",near:.5,r:.3});for(let s=0;s<5;s++)n.v.p(s?"drop":"fish",e[0],e[1]+.6,e[2],{z:[s?.16:.5,.1],l:.45,c:s?"#5fb0ff":"#9fc4e0",v:[(i[0]-e[0])*2+Mt(-.6,.6),1.2,(i[2]-e[2])*2],g:3});n.say(t.u,"\u5077\u8D70","#8fd0ff"),n.snd("swipe")},vanish(n,t){let e=n.at(t.u);rn(n,e[0],e[2],7,"#cfd4da"),n.snd("poof")},ink(n,t){let e=n.at(t.u),i=n.at(t.to),s=Math.atan2(i[0]-e[0],i[2]-e[2]);for(let r=0;r<26;r++){let a=s+Mt(-.55,.55),o=Mt(4,8.5);n.v.p(_n(["ink","drop","dot"]),e[0],.75,e[2],{v:[Math.sin(a)*o,Mt(-.2,1),Math.cos(a)*o],z:[.18,Mt(.3,.6)],l:Mt(.35,.6),c:_n(["#2b2550","#3a2f6a","#1a1630"]),d:2.5,g:2,w:Mt(0,.12),r:Mt(0,6)})}for(let r=0;r<4;r++){let a=s+Mt(-.4,.4),o=Mt(1.4,4);n.v.p("ink",e[0]+Math.sin(a)*o,.12,e[2]+Math.cos(a)*o,{flat:1,z:[.2,Mt(.7,1.2)],l:1.6,c:"#2b2550",a:.7,w:.2,r:Mt(0,6),ease:1})}n.snd("squirt")},wave(n,t){let e=n.hx(t.from),i=n.hx(t.to),s=9;for(let r=0;r<s;r++){let a=r/(s-1),o=e[0]+(i[0]-e[0])*a,l=e[2]+(i[2]-e[2])*a;n.v.p("crest",o,.45,l,{z:[.5,1.35],l:.5,w:a*.32,c:r&1?"#5fb8e8":"#a8e0f6",k:[i[0]<e[0]?-1:1,1],near:.2}),n.v.burst("drop",o,.3,l,3,{sp:2,up:[.8,1.6],z:[.18,.06],c:"#c8eefb",g:8,w:a*.32,l:.5}),n.v.p("puddle",o,.11,l,{flat:1,z:[.5,1.5],l:.9,w:a*.32,c:"#7fcbe8",a:.55})}n.snd("wave")},buoy(n,t){let e=n.at(t.u);n.prop("buoy",e[0],e[2],.9,{s:1.5,y:.45,u:t.u,spin:4}),n.v.ring(e[0],e[2],2,"#ff8a7a"),Ai(n,e,["plus","bubble"],9,["#9be08a","#bfeaff"]),n.v.burst("drop",e[0],.4,e[2],8,{sp:2.4,up:[.6,1.5],z:[.16,.06],c:"#a8e0f6",g:8}),n.snd("buoy")},beam(n,t){let e=n.at(t.u),i=n.at(t.to),s=Math.hypot(i[0]-e[0],i[2]-e[2])||1,r=11/s,a=xn(e[0],1.5,e[2]),o=xn(e[0]+(i[0]-e[0])*r,.5,e[2]+(i[2]-e[2])*r);n.v.beam(a,o,.62,"#ffe27a",.55),n.v.beam(a,o,.26,"#ffffff",.6),n.v.p("glow",...a,{z:[.6,2.6],l:.6,c:"#fff0b0",add:1,near:.4}),n.v.p("rays",...a,{z:[1,2.6],l:.5,c:"#fff6d0",add:1,vr:1,near:.4});for(let l=0;l<14;l++){let c=Math.random();n.v.p("star4",a[0]+(o[0]-a[0])*c,.9,a[2]+(o[2]-a[2])*c,{z:[.3,.05],l:Mt(.3,.7),c:"#fff0b0",add:.8,v:[0,Mt(.3,1),0]})}n.snd("beam")},anchor(n,t){let e=n.at(t.u),i=n.at(t.from);ss(n,e,"#9fb4c8",{n:8,k:1.2}),n.v.beam(xn(i[0],.5,i[2]),xn(e[0],.5,e[2]),.07,"#6b7684",.45),rn(n,e[0],e[2],6),n.shake(.5),n.snd("clang")},fishIn(n,t){let e=n.at(t.u);n.v.p("puddle",e[0],.11,e[2],{flat:1,z:[.5,2.4],l:1.2,c:"#7fcbe8",a:.7,ease:1}),n.v.burst("drop",e[0],.3,e[2],14,{sp:3,up:[.9,1.8],z:[.22,.08],c:"#c8eefb",g:9});for(let i=0;i<3;i++)n.v.p("fish",e[0]+(i-1)*.5,1.5,e[2],{z:[.2,.42],l:.9,c:"#ffd24a",w:i*.1,v:[0,.4,0],near:.5});n.snd("splash")},glass(n,t){let e=n.hx(t.h);n.v.burst("shard",e[0],.45,e[2],14,{sp:3.4,up:[.5,1.5],z:[.2,.08],cs:["#dff0f6","#ffffff","#c01a34"],g:8,l:.6,add:.2}),n.v.p("puddle",e[0],.115,e[2],{flat:1,z:[.3,1.25],l:1.5,c:"#a3182e",a:.75,ease:1,r:Mt(0,6)}),n.snd("glass")},knife(n,t){let e=n.at(t.u);n.v.p("streak",e[0],e[1]+.55,e[2],{z:[1.1,1.7],l:.14,c:"#ffffff",r:Mt(-.8,.8),near:.5}),n.v.burst("star4",e[0],e[1]+.55,e[2],4,{sp:2.6,z:[.2,.04],c:"#e8f0ff",l:.25}),n.snd("knife")},noble(n,t){let e=n.at(t.u);n.v.ring(e[0],e[2],2,"#f0c04a",{s:"rosette",l:1,vr:1}),n.v.p("shield",e[0],e[1]+.8,e[2],{z:[.5,1.5],l:.7,c:"#c9a0e8",a:.6,near:.5}),Ai(n,e,["star4","plus"],8,["#f0c04a","#9be08a"]),n.snd("shield")},perfume(n,t){let e=n.hx(t.h),i=t.r*2*Ge+.9;n.v.p("puddle",e[0],.115,e[2],{flat:1,z:[i*.55,i],l:t.t,c:"#d98ae0",a:.42,fi:.04,fo:.15,vr:.2,ease:1});for(let s=0;s<40;s++)n.v.p(s%4?"smoke":"heart",e[0]+Mt(-1.4,1.4),Mt(.15,.7),e[2]+Mt(-1.3,1.3),{z:[.25,Mt(.5,.9)],l:Mt(.9,1.5),w:s<14?Mt(0,.15):Mt(.3,t.t-.8),c:_n(["#e6a8f0","#c98ae8","#f6c0e0"]),a:s%4?.42:.85,v:[Mt(-.2,.2),Mt(.2,.6),0]});n.snd("spray")},flop(n,t){let e=n.at(t.u),i=t.r*2*Ge+1.2;n.v.ring(e[0],e[2],i,"#ff9ac0",{l:.7}),n.v.ring(e[0],e[2],i*.8,"#ffd0e0",{w:.12,l:.6}),n.v.burst("heart",e[0],.5,e[2],18,{sp:3.2,up:[.3,1.1],z:[.34,.18],cs:["#ff6a90","#ffb0c8","#ff8aa8"],l:1,rr:0,vr:.5,d:1.5}),n.snd("charm")},heartHeal(n,t){Ai(n,n.at(t.u),["heart","plus"],6,["#ff9ac0","#9be08a"])},wave2(n,t){let e=n.at(t.u);n.v.p("rays",e[0],e[1]+.9,e[2],{z:[1.4,3.4],l:.9,c:"#ffd95a",add:1,vr:.8}),n.v.ring(e[0],e[2],2.2,"#ffd95a",{s:"rosette",l:.9}),n.snd("lucky")},coinHit(n,t){let e=n.hx(t.h);n.v.burst(["coin","star4"],e[0],.35,e[2],4,{sp:2.4,up:[.7,1.5],z:[.2,.1],c:"#ffd95a",g:8,l:.45}),n.snd("coin")},pot(n,t){let e=n.at(t.u);n.v.ring(e[0],e[2],2*Ge+1.2,"#a8c46a",{l:.5}),n.v.p("shield",e[0],e[1]+.85,e[2],{z:[.4,1.3],l:.55,c:"#c8dca0",a:.75,near:.5}),n.snd("clang")},stew(n,t){let e=n.at(t.u);Ai(n,e,"smoke",9,["#fff3df"],{z:[.3,.8],add:0}),Ai(n,e,"plus",7,["#9be08a"]),n.v.ring(e[0],e[2],2*Ge+1,"#ffb13d",{l:.5}),n.snd("bubble")},steam(n,t){Ai(n,n.at(t.u),["smoke","plus"],5,["#fff3df","#9be08a"],{add:0})},bugle(n,t){let e=n.at(t.u);for(let i=0;i<3;i++)n.v.ring(e[0],e[2],4*Ge+1,"#ffd24a",{w:i*.13,l:.5,s:"ring"});n.v.burst(["note","note2"],e[0],1,e[2],8,{sp:2.4,z:[.36,.2],cs:["#ffd24a","#ff8a3a"],l:.9,rr:0,vr:1,d:1}),n.snd("bugle")},cheerUp(n,t){Ai(n,n.at(t.u),"up",4,["#ffd24a"],{z:[.24,.2]})},flash(n,t){let e=n.at(t.u);n.v.p("glow",e[0],.7,e[2],{z:[1,5.2],l:.35,c:"#ffffff",add:1,near:.5,fi:.01}),n.v.p("rays",e[0],.7,e[2],{z:[2,4.5],l:.4,c:"#fff6c0",add:1,near:.5}),n.v.ring(e[0],e[2],2*Ge+1.5,"#ffffff",{l:.4,add:1}),rn(n,e[0],e[2],8,"#dfe4dc"),n.shake(.6),n.snd("flash")},muzzle(n,t){let e=n.at(t.u);n.v.burst("smoke",e[0],1,e[2],6,{sp:1.6,up:[.8,1.6],z:[.25,.7],l:.6,c:"#d9d3c8",d:2}),n.v.p("pow",e[0],1.1,e[2],{z:[.4,.9],l:.12,c:"#ffcf5a",add:.6,near:.4}),n.snd("thump")},boom(n,t){let e=n.hx(t.h),i=2*Ge+1.5;n.v.p("glow",e[0],.5,e[2],{z:[.8,3.2],l:.25,c:"#ffb04a",add:1,fi:.01}),n.v.burst("flame",e[0],.3,e[2],9,{sp:3,up:[.4,1.4],z:[.6,.1],cs:["#ff7a2e","#ffcf5a","#ff4a2a"],l:.45,rr:0,vr:1,add:.6}),rn(n,e[0],e[2],10,"#8a8078",1.7),n.v.ring(e[0],e[2],i,"#ffb04a",{l:.4}),n.v.p("dot",e[0],.112,e[2],{flat:1,z:[1,i*.9],l:2,c:"#1f1512",a:.5}),n.shake(.6),n.snd("boom")},spin(n,t){let e=n.at(t.u);n.v.ring(e[0],e[2],2*Ge+1.4,"#ffcf5a",{s:"scratchring",l:t.t,from:1,vr:-16,ease:0,fo:.15}),n.act(t.u,"spin",t.t),n.snd("whoosh")},whirl(n,t){let e=n.at(t.u),i=Mt(0,io);n.v.p("slash",e[0]+Math.cos(i)*.5,.55,e[2]+Math.sin(i)*.5,{z:[1.4,2.1],l:.2,c:"#fff0c8",r:Mt(0,6),near:.3}),n.v.burst("star4",e[0],.5,e[2],5,{sp:4.5,up:[0,.4],z:[.24,.05],c:"#ffcf5a",l:.3}),n.snd("slash")},salute(n,t){let e=n.at(t.u);n.v.p("shield",e[0],e[1]+1.25,e[2],{z:[.2,.5],l:.9,c:"#a8c46a",near:.5,w:.2})},page(n,t){let e=n.at(t.u);n.v.burst("page",e[0],e[1]+.5,e[2],4,{sp:1.8,z:[.24,.16],c:"#fbf6e8",g:2,l:.7,d:2}),n.v.p("pow",e[0],e[1]+.5,e[2],{z:[.2,.6],l:.12,c:"#cfe0ff",near:.4}),n.snd("paper")},inkSplash(n,t){let e=n.hx(t.h);n.v.p("ink",e[0],.115,e[2],{flat:1,z:[.8,2*Ge+1.8],l:2,c:"#1d1b36",a:.85,ease:1,r:Mt(0,6)}),n.v.burst(["drop","dot"],e[0],.4,e[2],18,{sp:3.6,up:[.6,1.6],z:[.28,.1],cs:["#1d1b36","#33406e"],g:9,l:.65}),n.snd("splash")},nap(n,t){for(let e=0;e<7;e++){let i=t.u;n.v.p("zed",0,0,0,{fol:()=>n.live(i)&&n.at(i),y:0,z:[.12,.42],l:1.3,w:e*t.t/7,c:"#bcd0f0",v:[.35,.65,0],near:.5}),n.v.ps[n.v.ps.length-1].y=1}n.snd("snore")},stretch(n,t){let e=n.at(t.u);n.v.ring(e[0],e[2],2*Ge+1.4,"#bcd0f0",{l:.5}),rn(n,e[0],e[2],8,"#dfe8fb"),n.act(t.u,"stretch",.9),n.snd("yawn")},mark(n,t){let e=t.u;for(let[i,s,r]of[["ring","#ff5a4a",1],["what","#ffffff",.5]])n.v.p(i,0,0,0,{fol:()=>n.live(e)&&n.at(e),z:[r*1.6,r],l:t.t,c:s,a:.95,near:.6,fi:.03,fo:.08,ease:1}).y=1.5;n.snd("clue")},clue(n,t){let e=n.at(t.u);ss(n,e,"#ff5a4a",{n:9,k:1.25}),n.snd("crit")},plane(n,t){let e=n.at(t.u);ss(n,e,"#bcd8ff",{n:4}),n.snd("paper")},souls(n,t){let e=n.at(t.u);for(let i=0;i<9;i++){let s=i/9*io;n.v.p("flame",e[0]+Math.cos(s)*.8,1,e[2]+Math.sin(s)*.8,{z:[.1,.5],l:.7,w:i*.05,c:_n(["#a66be8","#7fb0ff"]),add:.7,v:[0,.5,0]})}n.v.ring(e[0],e[2],2.2,"#a66be8",{s:"rosette",l:1,vr:-2}),n.snd("ghost")},soulHit(n,t){let e=n.at(t.u);n.v.burst("flame",e[0],e[1]+.4,e[2],6,{sp:1.6,up:[.5,1.6],z:[.4,.06],cs:["#a66be8","#7fb0ff","#e0c8ff"],l:.5,rr:0,vr:.5,add:.7}),n.snd("soul")},leaf(n,t){let e=n.at(t.u);ss(n,e,"#9fd85a",{n:5,s:"leaf"}),n.snd("leaf")},spore(n,t){let e=n.hx(t.h),i=t.r*2*Ge+1;n.v.p("puddle",e[0],.115,e[2],{flat:1,z:[i*.55,i],l:t.t,c:"#a8b84a",a:.45,fi:.03,fo:.15,vr:.2,ease:1});for(let s=0;s<48;s++)n.v.p(s%3?"dot":"smoke",e[0]+Mt(-1.4,1.4),Mt(.1,.5),e[2]+Mt(-1.3,1.3),{z:[.1,s%3?.2:.75],l:Mt(.9,1.6),w:s<18?Mt(0,.15):Mt(.3,t.t-1),c:_n(["#c8d86a","#9fb84a","#e8e0a0"]),a:s%3?.9:.35,v:[Mt(-.15,.15),Mt(.25,.7),0]});n.snd("spray")},bamboo(n,t){let e=n.at(t.u);for(let i=0;i<7;i++){let s=i/7*io+.3,r=e[0]+Math.cos(s)*Ge*.95,a=e[2]+Math.sin(s)*Ge*.95;n.prop("shoot",r,a,.95,{s:Mt(1.1,1.6),grow:1,w:i*.025}),n.v.burst("crumb",r,.1,a,3,{sp:1.8,up:[.8,1.6],z:[.12,.08],cs:["#7a5233","#a8b85a"],g:8})}n.v.ring(e[0],e[2],2*Ge+1.5,"#b9cf74",{l:.5}),n.shake(.5),n.snd("rumble")},up(n,t){n.toss(t.u,Math.min(.9,t.t))},claw(n,t){let e=n.at(t.u),i=n.at(t.to),s=(e[0]+i[0])/2,r=(e[2]+i[2])/2;n.v.p("claws",s,.9,r,{z:[1.4,3.1],l:.32,c:"#fff6e0",r:i[2]<e[2]?.4:2.7,near:.5,ease:1}),n.v.p("claws",s,.9,r,{z:[1.5,3.3],l:.4,c:"#8fc255",r:i[2]<e[2]?.4:2.7,near:.45,ease:1,a:.6}),n.v.burst("leaf",s,.5,r,10,{sp:3,z:[.26,.16],cs:["#7fae4a","#b9cf74","#a8683a"],g:4,l:.8}),rn(n,s,r,6),n.shake(.6),n.snd("claw")},moon(n,t){let e=n.at(t.u);n.v.p("moon",e[0],e[1]+.8,e[2],{z:[1,2.4],l:.35,c:"#ffe78a",add:.4,near:.5,r:Mt(-.6,.6),ease:1}),n.v.p("claws",e[0],e[1]+.55,e[2],{z:[.6,1.4],l:.25,c:"#ffffff",near:.6}),n.v.burst("drop",e[0],e[1]+.5,e[2],6,{sp:2.6,z:[.16,.05],c:"#e8483a",g:7,l:.4}),n.snd("claw")},cloud(n,t){let e=n.at(t.u);for(let i=0;i<26;i++)n.v.p("cloud",e[0]+Mt(-2.4,2.4),Mt(.2,1),e[2]+Mt(-2.2,2.2),{z:[.5,Mt(1,1.9)],l:Mt(.7,1.2),w:Mt(0,t.t-.6),c:_n(["#ffffff","#dcebf7","#c8dcf0"]),a:.72,v:[Mt(-.6,.6),.1,0]});n.v.ring(e[0],e[2],6*Ge+1,"#dcebf7",{l:.8}),n.snd("wind")},cloudHit(n,t){let e=n.at(t.u);n.v.p("slash",e[0],e[1]+.55,e[2],{z:[.9,1.7],l:.18,c:"#ffffff",r:Mt(0,6),near:.5}),n.v.p("claws",e[0],e[1]+.55,e[2],{z:[.5,1.1],l:.2,c:"#bfe0ff",near:.55,r:Mt(-1,1)}),n.v.p("cloud",e[0],e[1]+.4,e[2],{z:[.4,1],l:.35,c:"#ffffff",a:.7}),n.snd("slash")},scare(n,t){let e=n.at(t.u);n.v.p("bang",e[0],e[1]+1.5,e[2],{z:[.4,1],l:.6,c:"#ff5a4a",near:.5}),n.v.ring(e[0],e[2],2*Ge+1.3,"#7fd05a"),n.shake(.4),n.snd("scare")},sweep(n,t){let e=n.hx(t.from),i=n.hx(t.to);for(let s=0;s<10;s++){let r=s/9;rn(n,e[0]+(i[0]-e[0])*r,e[2]+(i[2]-e[2])*r,2,"#c9c3ba")}n.act(t.u,"spin",.6),n.snd("motor")},suck(n,t){let e=n.at(t.u);for(let i=0;i<44;i++){let s=Mt(0,io),r=Mt(2.4,5);n.v.p("streak",e[0]+Math.cos(s)*r,Mt(.2,1),e[2]+Math.sin(s)*r,{z:[.5,1],l:.5,w:Mt(0,t.t-.4),c:"#e8e4dc",a:.8,v:[-Math.cos(s)*r*1.8,0,-Math.sin(s)*r*1.8],r:Math.atan2(Math.sin(s)*.7,-Math.cos(s))})}n.v.ring(e[0],e[2],8,"#ff8a7a",{from:1,l:.9,s:"scratchring",vr:8}),n.shake(.5),n.snd("motor")},hotwind(n,t){let e=n.at(t.u),i=n.at(t.to),s=Math.atan2(i[0]-e[0],i[2]-e[2]);for(let r=0;r<30;r++){let a=s+Mt(-.6,.6),o=Mt(5,9);n.v.p(_n(["streak","flame","smoke"]),e[0],.7,e[2],{v:[Math.sin(a)*o,Mt(-.1,.5),Math.cos(a)*o],z:[.3,.8],l:Mt(.3,.6),c:_n(["#ff9a4a","#ffd08a","#ff6a3a"]),a:.7,d:1.5,w:Mt(0,.3),add:.4,r:Mt(0,6)})}n.snd("wind")},catch(n,t){let e=n.at(t.to);rn(n,e[0],e[2],8),n.say(t.to,"\u88DD\u7BB1","#ffcf3a"),n.snd("door")},release(n,t){let e=n.at(t.u);rn(n,e[0],e[2],8),ss(n,e,"#5d8fd8"),n.snd("poof")},bath(n,t){let e=n.at(t.u),i=t.r*2*Ge+1.4;n.v.ring(e[0],e[2],i,"#8fd3f0",{l:.8}),n.v.p("puddle",e[0],.112,e[2],{flat:1,z:[1,i],l:2,c:"#8fd3f0",a:.5,ease:1}),n.v.burst("bubble",e[0],.8,e[2],30,{sp:4,up:[.3,1.4],z:[.2,.55],c:"#ffffff",l:1.3,d:1.4,rr:0}),n.v.burst("drop",e[0],1,e[2],26,{sp:5,up:[.8,1.8],z:[.3,.1],c:"#a8e0f6",g:9,l:.9}),n.shake(.9),n.snd("wave")},hide(n,t){let e=n.at(t.u);n.prop("boxc",e[0],e[2],t.t,{s:1.25,drop:.8,u:t.u,flip:1}),rn(n,e[0],e[2],6),n.snd("box")},zap(n,t){let e=n.at(t.from);for(let i of t.ids){let s=n.at(i);n.v.beam(xn(e[0],.75,e[2]),xn(s[0],.65,s[2]),.11,"#ffe14a",.18),n.v.p("bolt",s[0],s[1]+1,s[2],{z:[.5,.75],l:.22,c:"#ffe14a",add:.4,near:.5}),e=s}n.snd("zap")},warm(n,t){let e=n.at(t.u);n.v.ring(e[0],e[2],2*Ge+1,"#ff8a3a",{l:.7,a:.4})},fountain(n,t){Ai(n,n.at(t.u),["drop","plus"],6,["#8fd3f0","#9be08a"])},power(n,t){let e=n.at(t.u);n.v.ring(e[0],e[2],1.9,"#ff5a3a"),Ai(n,e,"up",6,["#ff7a4a","#ffcf5a"],{sp:1.4}),n.snd("power")},thorn(n,t){let e=n.at(t.u);n.v.burst("streak",e[0],.5,e[2],8,{sp:4,up:[0,.4],z:[.3,.2],c:"#dff0c8",l:.25})},incense(n,t){let e=n.at(t.u),i=t.u;n.v.ring(e[0],e[2],2.1,"#ffcf5a",{s:"rosette",l:t.t+.3,vr:1,from:.8});for(let s=0;s<12;s++){let r=n.v.p("smoke",0,0,0,{fol:()=>n.live(i)&&n.at(i),z:[.14,.5],l:1,w:s*t.t/12,c:_n(["#ffe9b0","#ffffff"]),a:.6,v:[Mt(-.3,.3),.9,0]});r&&(r.y=.6)}n.snd("bless")},wild(n,t){let e=n.at(t.u);n.v.p("claws",e[0],e[1]+1.35,e[2],{z:[.3,.9],l:.5,c:"#7fe06a",near:.5}),Ai(n,e,"leaf",8,["#7fe06a","#b9f08a"],{sp:1.5,vr:5}),n.v.ring(e[0],e[2],1.8,"#7fe06a"),n.snd("growl")},zoomies(n,t){let e=n.at(t.u);n.v.ring(e[0],e[2],1.5,"#ffe14a",{l:.35}),Ai(n,e,"bolt",3,["#ffe14a"],{z:[.3,.2]}),n.zoom(t.u,t.t)},swat(n,t){let e=n.at(t.u);n.v.p("paw",e[0],e[1]+1.15,e[2],{z:[1.1,.7],l:.3,c:"#ffb08a",near:.6,ease:1}),ss(n,e,"#ffb08a",{n:5}),n.say(t.u,"\u63A8\u5012","#ffb08a"),n.toss(t.u,.4),n.snd("swat")},canHit(n,t){let e=n.hx(t.h);ss(n,[e[0],.1,e[2]],"#ffcf5a",{n:8}),n.v.ring(e[0],e[2],1.6,"#ffcf5a"),n.shake(.25),n.snd("can")}},A0={charm:["page","#ffdf7a",.34,4,"#ffd24a"],puff:["cloud","#f9b3cf",.42,2,"#ffd8e6"],note:["note","#ffd24a",.42,0,"#ffe8a0"],horn:["note2","#ff9a4a",.44,0,"#ffd24a"],quill:["feather","#ffffff",.5,9,"#33406e"],inkdrop:["drop","#3a2f6a",.34,6,"#3a2f6a"],spark:["star4","#ffe27a",.5,6,"#fff0b0"],perfume:["bubble","#e6a8f0",.36,2,"#e6a8f0"],heart:["heart","#ff7a9a",.38,0,"#ffb0c8"],soul:["flame","#a66be8",.44,0,"#8f8aff"],spore:["dot","#c8d86a",.34,0,"#c8d86a"],thread:["swirl","#ff3a4a",.4,12,"#ff6a78"],hot:["flame","#ff8a3a",.4,0,"#ffb04a"],bubble:["bubble","#ffffff",.45,1,"#a8e0f6"]},no={treat:[null,1],pearl:["#8a5a44",0],ball:["#ffb060",0],buoy:[null,3],anchor:["#9fb4c8",1],wine:[null,0],knife:["#e8f0ff",1],coin:[null,9],bomb:["#c9c3ba",1],page:["#dfe8ff",5],plane:["#cfe0ff",1],tealeaf:["#b9f08a",1],can:[null,7],inkpot:["#33406e",6],acorn:[null,5]};var Cf=Math.PI*2,Qt=(n,t)=>n+Math.random()*(t-n),Ui=(n,t,e)=>n+(t-n)*e,Te=(n,t=0,e=1)=>n<t?t:n>e?e:n,zs=n=>n[Math.random()*n.length|0],ux=(n,t,e)=>{let i=(t-n)%Cf;return i>Math.PI&&(i-=Cf),i<-Math.PI&&(i+=Cf),n+i*e},px=[0,.92,1.03,1.18],Bs=.05,mx=7,Uc={f:()=>-1},ro=class{constructor(t,e,i,s,r){this.A=t,this.key=e,this.id=i,this.star=s,this.team=r,this.def=Us(i),this.x=this.y=this.z=0,this.yaw=this.yawT=0,this.items=[],this.mo=null,this.seed=mx++,this.appear=0,this.alpha=1,this.sc=1,this.mode="plan",this.idle=Qt(2,9),this.foe=!!this.def.foe,this.spinT=0,this.tossT=0,this.flash=0,this.fc=[1,1,1],this.zoomT=0,this.hurtT=0,this.sqv=0,this.sq=1,this.barA=0,this.ghost=0,this.bob=Qt(0,6);let a=o0(i);a?this.make(a):bn(i).then(o=>{this.gone||(this.make(o),this.sq=.6)}).catch(()=>{})}make(t){let e=this.body=this.foe?new Ec(t):new Tc(t,{seed:this.seed});this.cat=!this.foe,this.size=this.foe?this.def.big||1:t.size||1,e.u.uOut.value=this.A.w.dpr*1.45,this.A.w.scene.add(e.group),this.A.w.sh.scene.add(e.shadow),this.cat&&(this.rig=e.rig,e.rig.face.open=t.face.open??1),this.top=t.top||(t.hi?t.hi[1]:1),this.tall=t.tall,this.update(0,0,!0)}push(t,e,i){this.kx=(this.kx||0)+t*i,this.kz=(this.kz||0)+e*i}get scale(){return(this.size||1)*(this.foe?1:px[this.star])*this.sc}set(t,e,i){this.x=t,this.y=e,this.z=i,this.mo=null}go(t,e,i,s=.35,r=.7,a="hop"){if(Math.hypot(t-this.x,i-this.z)<.02&&Math.abs(e-this.y)<.02){this.set(t,e,i);return}this.mo={x0:this.x,y0:this.y,z0:this.z,x:t,y:e,z:i,t:0,dur:s,h:r,kind:a}}pose(t,e){this.rig&&(this.rig.pose=t,this.rig.rate=e||12)}act(t,e,i){this.rig?.play(t,e,i)}hit(t,e){let i=Ni[this.id];!this.rig||!i||(this.side=this.side>0?-1:1,this.rig.attack(this.id,t,Te(e/t,.1,.9),this.side),this.emote(i.e[0],i.e[1],t*.75))}emote(t,e,i){this.rig?.emote(t,e,i)}punch(t){this.sqv+=t}kill(){this.gone=!0,this.body?.dispose()}update(t,e,i){let s=this.A;if(this.mo){let u=this.mo;u.t+=e/u.dur;let p=Te(u.t),v=u.kind==="walk"?p:p*p*(3-2*p);this.x=Ui(u.x0,u.x,v),this.z=Ui(u.z0,u.z,v),this.y=Ui(u.y0,u.y,v)+Math.sin(p*Math.PI)*u.h,p>=1&&(this.mo=null,u.h>.3&&(this.punch(-3.4),u.h>.5&&s.dust(this.x,this.z,3)),u.end?.())}if(!this.body)return;let r=this.body;this.yaw=i?this.yawT:ux(this.yaw,this.yawT,1-Math.exp(-e*11));for(let u=Math.min(e,.25);u>0;u-=.016){let p=Math.min(u,.016);this.sqv+=((1-this.sq)*190-this.sqv*15)*p,this.sq=Te(this.sq+this.sqv*p,.45,1.6)}this.appear<1&&(this.appear=Math.min(1,this.appear+e*4.5));let a=0,o=this.yaw,l=0;if(this.tossT>0){this.tossT-=e;let u=1-Te(this.tossT/this.tossD);a=Math.sin(u*Math.PI)*.9,l=-Math.sin(u*Math.PI)*.7}this.spinT>0&&(this.spinT-=e,o+=t*22),this.flash>0&&(this.flash=Math.max(0,this.flash-e*6.5)),this.hurtT>0&&(this.hurtT-=e);let c=r.u;c.uFlash.value.set(...this.fc,this.flash*.75);let h=this.scale*(.25+.75*this.appear);if(r.visible=this.alpha>.02,c.uFade.value=this.alpha>=.99?1:this.alpha,c.uGhost.value+=(this.ghost-c.uGhost.value)*Math.min(1,e*10),this.kx||this.kz){let u=Math.exp(-e*11);this.kx=Math.abs(this.kx)<.002?0:this.kx*u,this.kz=Math.abs(this.kz)<.002?0:this.kz*u}let f=this.kx||0,d=this.kz||0;if(this.cat)r.pos.set(this.x+f,this.y,this.z+d),r.yaw=o,r.tilt=l,r.lift=a,r.sq=this.sq,r.scale=h,r.update(t,e,i);else{let u=this.def.fish?1:0,p=this.mode==="fight"?1:.5;r.pos.set(this.x+f,this.y+a+(this.id==="laser"?.12+Math.sin(t*6+this.bob)*.06:Math.abs(Math.sin(t*(this.walk?9:2.6)+this.bob))*(this.walk?.12:.03)*p),this.z+d),r.rot.set(l+(this.lunge||0)*.35,o+(u?Math.sin(t*5+this.bob)*.12:0),u?Math.sin(t*4+this.bob)*.1:Math.sin(t*3+this.bob)*.02),r.sq=this.sq*(1+Math.sin(t*5+this.bob)*.02),r.scale=h,r.update(),this.lunge>0&&(this.lunge=Math.max(0,this.lunge-e*5),r.pos.x+=Math.sin(o)*this.lunge*.3,r.pos.z+=Math.cos(o)*this.lunge*.3,r.update())}if(this.cat&&c.uOut&&(c.uOut.value=s.w.dpr*(this.hot?2.6:1.45)),c.uLine){let u=this.hot?1:0;c.uLine.value.w+=(u-c.uLine.value.w)*Math.min(1,e*14),u&&c.uLine.value.set(1,.86,.35,c.uLine.value.w)}}},Oc=class{static slot=Lc;constructor(t,e,i,s,r){this.w=t,this.v=e,this.snd_=i,this.voice_=s,this.blow_=r,this.m=new Map,this.props=[],this.pr=[],this.t=0,this.speed=1,this.b=null,this.acc=0,this.dn=new Map,this.nums=!0,this.ptr=null,this.sel=null,this.held=null;for(let a of["box","boxc","gate","buoy","shoot","can","crown",...Object.keys(no)])e.pool(a,bn)}at(t){let e=this.bu?.[t];return e?[e.x,e.y,e.z]:[0,0,0]}live(t){return!!this.b?.units[t]?.alive}hx(t){let e=ns(t);return[e[0],0,e[1]]}shake(t){this.calm||(this.w.shake=Math.min(1.1,Math.max(this.w.shake,t*.8)))}snd(t,e){this.snd_?.(t,this.dm?{v:.45}:e)}say(t,e,i,s=1){let r=this.at(t);this.v.text(r[0],r[1]+1.35,r[2],e,i,{l:1,k:.95*s,vx:0,up:30})}vo(t,e="m",i={}){if(!t?.cat||t.gone)return 0;let s=this.voice_?.(t.id,e,{x:Te(t.x/7,-.5,.5),p:t.team===0,...i,v:(i.v??1)*(this.dm?.5:t.team===1&&this.b?.6:1)})||0;return s&&i.face!==0&&t.emote(i.face??1,1,Math.min(1.4,s)),s}poke(t){if(t.pokes=this.t-(t.pokeT??-9)<1.5?t.pokes+1:1,t.pokeT=this.t,t.nap=0,t.pokes>=5){t.pokes=0,this.vo(t,"hi",{face:5}),t.act("swipe",.5),this.v.p("anger",t.x+.28,t.y+1.1*t.scale,t.z,{z:[.2,.42],l:.9,c:"#ff5a4a",near:.5});return}this.vo(t,["m","tr","c","m"][t.pokes-1]),this.show(t)}show(t){if(!t?.cat||this.b&&!t.bench||t.mo)return;let e=Ni[t.id];t.pose("stand",18),t.shw=(e?.d||.7)+.35,t.hit((e?.d||.7)*1.25,.3);let[i,s]=[Math.sin(t.yaw),Math.cos(t.yaw)];setTimeout(()=>{t.gone||this.b||(e?.o?.(this,t,i,s),this.blow(t,e?.from?"l":"k"))},300)}pet(t){if(this.petting&&this.petting!==t&&this.petting.rig){let e=this.petting;e.rig.face.mode=0,e.pose(e.bench?"loaf":"sit",6)}this.petting=t,t&&(t.nap=t.kn=0,t.petT=0,t.pose("knead",7))}act(t,e,i){let s=this.bu?.[t];s&&(e==="spin"?s.spinT=i:s.act(e,i))}toss(t,e){let i=this.bu?.[t];i&&(i.tossT=i.tossD=Math.max(.35,e))}zoom(t,e){let i=this.bu?.[t];i&&(i.zoomT=e)}dust(t,e,i=4){this.v.burst("smoke",t,.1,e,i,{sp:1.1,up:[.1,.4],z:[.16,.38],l:.4,c:"#efe3d2",a:.7,d:3,vr:1})}prop(t,e,i,s,r={}){this.props.push({id:t,x:e,z:i,dur:s,t:-(r.w||0),s:r.s||1,y:r.y||0,drop:r.drop||0,grow:r.grow,spin:r.spin||0,u:r.u,r:r.r||0,flip:r.flip})}sync(t,e={}){let i=new Set;for(let s of t){i.add(s.key);let r=this.m.get(s.key),[a,o,l]=s.team===1?[...ns(Nn(s.pos,1)),Bs].map((h,f,d)=>[d[0],Bs,d[1]][f]):Lc(s.pos),c=s.team===0&&s.pos>=24;r&&r.id!==s.id&&(r.kill(),this.m.delete(s.key),r=null),r?r!==this.held&&(r.out?(r.out=!1,r.alpha=1,r.appear=0,r.set(a,o,l),r.punch(5),this.dust(a,l,4)):(!r.mo||r.mo.x!==a||r.mo.z!==l)&&r.go(a,o,l,e.back?.55:.3,e.back?1:.55)):(r=new ro(this,s.key,s.id,s.star,s.team),this.m.set(s.key,r),r.yaw=r.yawT=0,e.quiet?(r.set(a,o,l),r.appear=1):this.from&&c?(r.set(this.from[0],.1,this.from[1]),r.appear=.45,r.go(a,o,l,.46,1.25),r.leap=1,this.from=null,r.mo.end=()=>{r.leap=0,r.pose("loaf",7),r.punch(-5),this.dust(a,l,5),this.snd("drop")}):(r.set(a,o+2.4,l),r.go(a,o,l,.34,0,"hop"),r.mo.end=()=>{r.punch(-5),this.dust(a,l,5)})),r.star!==s.star&&(r.star=s.star),r.items=s.items||[],r.pos=s.pos,r.sc=c?.84:1,r.mode="plan",r.bench=c,r.spinT=r.tossT=r.zoomT=0,r.ghost=0,r.alpha=1,r.yawT=0,r.walk=!1,r!==this.held&&r.pose(r.leap?"air":c?"loaf":"sit",r.leap?22:9),r.rig&&(r.rig.face.mode=0,r.rig.face.mouth=0),r.body&&(r.body.u.uGold.value=0,r.body.u.uTint.value.w=0)}for(let[s,r]of this.m)if(!i.has(s)){if(r.fly)continue;!e.quiet&&!r.out&&(this.dust(r.x,r.z,6),this.v.burst("star4",r.x,r.y+.5,r.z,5,{sp:2,z:[.24,.04],c:"#fff0c0",l:.4})),r.kill(),this.m.delete(s)}}merge(t){let e=this.m.get("m"+t.keep);for(let i of t.from){let s=this.m.get("m"+i.uid);!s||!e||(s.fly=!0,s.pose("air"),s.go(e.x,e.y,e.z,.34,1.3),s.mo.end=()=>{s.fly=!1,s.kill(),this.m.delete(s.key)})}e&&setTimeout(()=>this.starUp(e,t.star),330)}starUp(t,e){if(t.gone)return;t.star=e,t.punch(9),t.act("cast",.8),t.emote(1,3,1);let i=e===3?"#ffcf3a":"#dfe9f5";if(this.v.ring(t.x,t.z,2.6,i,{s:"rosette",l:.9,vr:2,y:t.y+.08}),this.v.ring(t.x,t.z,2,i,{y:t.y+.08}),this.v.burst("paw",t.x,t.y+.6,t.z,e===3?16:9,{sp:3,up:[.6,1.7],z:[.36,.14],cs:[i,"#ffffff","#ffb0a0"],g:5,l:.9}),this.v.p("rays",t.x,t.y+.7,t.z,{z:[1,e===3?4:2.6],l:.7,c:i,add:1,vr:1}),e===3){this.shake(.6);for(let s=0;s<3;s++)setTimeout(()=>this.v.burst("star4",t.x+Qt(-1,1),t.y+1.6,t.z+Qt(-.5,.5),12,{sp:3,up:[-.5,1.2],z:[.3,.03],cs:["#ffcf3a","#ff7a5a","#8fe0b0"],add:.7,l:.7}),150*s)}this.snd(e===3?"star3":"star2"),setTimeout(()=>this.vo(t,"ok"),e===3?260:120)}traitUp(t,e){let i=0;for(let s of e){let r=this.m.get(s);!r||r.bench||setTimeout(()=>{r.gone||this.b||(this.v.ring(r.x,r.z,2.1,t,{s:"rosette",l:.8,vr:2,y:r.y+.08}),this.v.burst("star4",r.x,r.y+.5,r.z,7,{sp:2.2,up:[.5,1.4],z:[.26,.04],cs:[t,"#ffffff"],l:.6,add:.5}),this.hop(r,.38),r.emote(1,3,.8))},i++*70)}}hop(t,e=.35){t.mo||t===this.held||(t.mo={x0:t.x,y0:t.y,z0:t.z,x:t.x,y:t.y,z:t.z,t:0,dur:.3,h:e,kind:"hop"},t.punch(3))}critters(t){let e=this.w,i=this.v,s=e.sky>1.5&&e.sky<4.7,r=this.cr||={x:2,y:2.2,z:-2,vx:0,vy:0,vz:0,tx:0,ty:1.4,tz:0,n:0,t:0,a:0,c:zs(["#ffb13d","#8fd0ff","#ffffff","#ffe14a"]),ph:[0,1.7,3.9,5.2]},a=!this.b&&!this.dm;if(r.t+=t,r.a=Te(r.a+(a?t:-t*2)),a&&!s&&Math.random()<t*.4&&i.p("petal",Qt(-5,5),4.6,Qt(-4,5),{v:[Qt(-.1,.5),Qt(-.75,-.5),Qt(-.2,.3)],z:[.15,.15],l:7,c:zs(["#e0559a","#f08ab8","#c93f86"]),vr:Qt(-2,2),fi:.02,fo:.1}),a&&s&&(r.ck=(r.ck??4)-t)<0&&(r.ck=Qt(8,17),this.snd("cricket")),r.a<=0)return;if((r.n-=t)<0){r.n=Qt(1.6,3.8);let c=[...this.m.values()].filter(f=>f.cat&&!f.out),h=Math.random()<.7&&c.length?zs(c):null;r.tx=h?h.x+zs([-1,1])*Qt(.5,.85):Qt(-3.6,3.6),r.tz=h?h.z+Qt(-.1,.4):Qt(-3.6,4),r.ty=h?h.y+Qt(1.05,1.5)*h.scale:Qt(1,2)}let o=Math.min(1,t*1.6);r.vx+=((r.tx-r.x)*1.5-r.vx)*o,r.vy+=((r.ty-r.y)*1.8-r.vy)*o,r.vz+=((r.tz-r.z)*1.5-r.vz)*o,r.x+=r.vx*t,r.y=Te(r.y+(r.vy+Math.sin(r.t*5)*.35)*t,.45,2.3),r.z+=r.vz*t;let l={l:t*1.5+.001,fi:0,fo:.001,near:.3};if(s)r.ph.forEach((c,h)=>{let f=h?[r.x*.3+Math.sin(r.t*.31+c)*4.4,1.1+Math.sin(r.t*.8+c*2)*.5,Math.cos(r.t*.23+c*1.3)*4.4]:[r.x,r.y,r.z],d=(.45+.55*Math.max(0,Math.sin(r.t*2.3+c*2)))*r.a;i.p("glow",...f,{...l,z:[.5,.5],c:"#dfff8a",a:.5*d,add:1}),i.p("dot",...f,{...l,z:[.13,.13],c:"#fbffd8",a:d,add:.7})});else{let c=.22+Math.abs(Math.cos(r.t*11))*.78,h=Te(r.vx*-.35,-.5,.5);for(let f of[-1,1])i.p("wing",r.x+f*.15*c,r.y+f*h*.11,r.z,{...l,z:[.35,.35],k:[f*c,1],r:h,c:r.c,a:r.a});i.p("dot",r.x,r.y,r.z,{...l,z:[.18,.18],k:[.32,1],r:h,c:"#2c1f18",a:r.a,near:.32})}}pick(t,e,i=40){let s=null,r=i;for(let a of this.m.values()){if(!a.body||a.out||a.fly||a.alpha<.5)continue;let[o,l]=this.w.toScreen(a.x,a.y+.55*a.scale,a.z),c=Math.hypot(o-t,(l-e)*.85);c<r&&(r=c,s=a)}return s}grab(t,e,i){this.held=t,t.pose("lift",16),t.mo=null,t.hot=!0,t.emote(0,1,.5),this.drag(e,i)}drag(t,e){let i=this.held;if(!i)return;let[s,r]=this.w.ray(t,e,.9),a=.5;return i.rig&&(i.rig.sway=Te(1+Math.abs(s-i.x)*6,1,3.5)),i.x=Ui(i.x,s,a),i.z=Ui(i.z,r+.15,a),i.y=Ui(i.y,.62,.4),this.slotAt(t,e)}slotAt(t,e){let i=-1,s=.8,[r,a]=this.w.ray(t,e,.35),[o,l]=this.w.ray(t,e,wf+.35);for(let c=0;c<33;c++){let[h,,f]=Lc(c),d=c<24?Math.hypot(r-h,a-f):Math.hypot((o-h)*1.3,(l-f)*.8);d<s&&(s=d,i=c)}return i}release(){let t=this.held;return this.held=null,t&&(t.hot=!1),t}glow(t,e){let i=this.w;if(i.lights(!0),!this.held){if(this.range)for(let s of this.range)i.light(s,[1,.85,.35],.42);return}for(let s=0;s<24;s++)i.light(Nn(s,0),e?[.9,.35,.25]:[.45,.95,.7],.3);if(t>=0&&t<24){let s=Nn(t,0),r=this.held.def.r||1;if(!e)for(let a=0;a<24;a++)_e(a,s)<=r&&i.light(a,[1,.62,.25],.34);i.light(s,[1,.85,.3],1)}}select(t){if(this.sel&&this.sel!==t&&(this.sel.hot=!1),this.sel=t,this.range=null,t&&!t.gone&&(t.hot=!0,!t.bench&&t.def.r&&t.pos<24&&!this.b)){let e=Nn(t.pos,t.team);this.range=[];for(let i=0;i<48;i++)i!==e&&_e(i,e)<=t.def.r&&this.range.push(i)}this.glow(-1)}fight(t,e,i,s){if(this.b=t,this.w.dim=.35,this.acc=-.55,this.onEnd=s,this.ended=0,this.bu=[],this.select(null),t.units.forEach((r,a)=>{let o=r.team===0?"m"+r.uid:"f"+i.indexOf(r.uid),l=this.m.get(o);if(!l){l=new ro(this,"x"+a,r.id,r.star,r.team);let[c,h]=ns(r.hex);l.set(c,Bs,h),this.m.set("x"+a,l)}this.bu[a]=l,l.mode="fight",l.yawT=r.team===0?Math.PI:0,l.pose(this.b.units[a].def.h==="ambush"?"crouch":"stand",10),l.barA=0,l.shown=1}),!this.dm){let r=this.bu.filter(l=>l.cat),a=r.filter(l=>l.team===0),o=r.filter(l=>l.team===1);setTimeout(()=>{this.b===t&&a.length&&this.vo(zs(a),"gr",{v:.7,face:5})},250),setTimeout(()=>{this.b===t&&o.length&&this.vo(zs(o),"yo",{v:.8,face:5})},720)}for(let r of this.m.values())!this.bu.includes(r)&&!r.bench&&(r.stay=!0)}ev(t){let e=this,i=this.b,s=this.bu[t.u],r=i.units[t.u];switch(t.k){case"mv":{let[a,o]=ns(t.to);s.go(a,Bs,o,t.dur,0,"walk"),s.yawT=Math.atan2(a-s.x,o-s.z);break}case"jump":{let[a,o]=ns(t.to);s.go(a,Bs,o,t.dur,t.h,"hop"),t.push||(s.yawT=Math.atan2(a-s.x,o-s.z+1e-4),t.h>.8&&this.snd("jump"));break}case"atk":{let a=this.bu[t.t];if(s.yawT=Math.atan2(a.x-s.x,a.z-s.z),s.cat){let o=1/r.as;s.hit(Math.min(o*.97,Ni[s.id]?.d||.7),Math.min(.24,o*.38))}else s.lunge=1;break}case"dmg":{if(t.im){Math.random()<.4&&this.say(t.u,"\u514D\u75AB","#ffe9a0",.7);break}if(t.a<1)break;if(t.dot||(s.flash=Math.min(1,s.flash+.5),s.fc=t.ty==="m"?[.75,.85,1]:[1,.95,.88],s.hurtT<=0&&t.a>r.mhp*.05&&(s.act("hit",.22),s.emote(2,2,.25),s.hurtT=.35,s.punch(-1.6),t.a>r.mhp*.16&&this.vo(s,"ow",{f:1,gap:.55,face:0}))),t.atk){let l=t.crit?"#ffcf3a":"#ffffff",c=this.at(t.u),h=this.bu[t.src],[f,d]=this.dir(h,s),u=Ni[h?.id];s.push(f,d,(t.crit?.2:.11)/Math.max(1,s.scale)),s0(this,h?.id,c,f,d,t.crit)?(h.def.r<2&&u.o?.(this,h,f,d),this.blow(h,"k",t.crit)):(this.v.p(t.crit?"pow":"claws",c[0]+Qt(-.12,.12),c[1]+.55,c[2],{z:t.crit?[.5,1.1]:[.35,.72],l:.15,c:l,near:.5,r:Qt(-.8,.8),fi:.01}),this.snd(t.crit?"crit":"hit")),t.crit&&Math.random()<.3&&this.vo(this.bu[t.src],"hi",{f:1,gap:1.1,v:.8,face:5})}let a=t.u,o=this.dn.get(a)||{p:0,m:0,t:0,c:0,T:0};o[t.ty]+=t.a,t.crit&&(o.c=1),o.T||(o.T=this.t),this.dn.set(a,o);break}case"heal":{if(t.a>r.mhp*.04){let a=this.at(t.u);for(let o=0;o<(t.q?1:4);o++)this.v.p("plus",a[0]+Qt(-.35,.35),a[1]+Qt(.3,.9),a[2],{z:[.2,.12],l:.7,c:"#8fe07a",v:[0,.9,0],near:.4});!t.q&&t.a>40&&this.v.text(a[0],a[1]+1.1,a[2],"+"+Math.round(t.a),"#9bea85",{k:.72})}break}case"shd":{let a=this.at(t.u);this.v.p("hexa",a[0],a[1]+.55,a[2],{z:[.7,1.7],l:.4,c:"#dff0ff",a:.55,near:.3});break}case"miss":Math.random()<.6&&this.say(t.u,"\u9583\u904E","#dfe9f5",.7);break;case"coin":{let a=this.at(t.u);this.v.p("fish",a[0],a[1]+1,a[2],{z:[.3,.6],l:.9,c:"#ffcf3a",v:[0,1,0],near:.5}),this.say(t.u,"+1","#ffcf3a",.9),this.snd("fish"),this.onCoin?.(r.team);break}case"cast":{let a=this.bu[t.t];if(a&&a!==s&&(s.yawT=Math.atan2(a.x-s.x,a.z-s.z)),s.cat){let l=["yowl","watch"].includes(r.def.h);s.act(l?"yowl":"cast",.6),s.emote(l?4:5,1,.55)}else s.lunge=1;(r.def.c>=4&&!r.def.foe||r.star===3)&&(this.w.dip=.75);let o=this.at(t.u);this.v.p("glow",o[0],o[1]+.6,o[2],{z:[.6,1.9],l:.35,c:"#8fc8ff",add:1,a:.8});{let l=this.vo(s,"c",{f:1,face:0});l&&s.emote(["yowl","watch"].includes(r.def.h)?4:5,1,Te(l,.55,1.3))}break}case"proj":this.launch(t);break;case"die":this.boxed(t.u,t.src);break;case"fx":E0[t.n]?.(this,t);break;case"end":if(this.dm){this.dm.t=99;break}this.slowT=.65,this.fin=t.win;break}}dir(t,e){if(!t||!e)return[0,1];let i=e.x-t.x,s=e.z-t.z,r=Math.hypot(i,s)||1;return[i/r,s/r]}blow(t,e,i){this.blow_?.(t.id,e,{x:Te(t.x/7,-.5,.5),v:this.dm?.45:t.team===1?.7:1,crit:i})}launch(t){let e=this.bu[t.from],i=t.ba?Ni[e.id]:null,s=t.to!==void 0?this.bu[t.to]:null,r=t.hx!==void 0?ns(t.hx):null,a={p:t.p,t:0,dur:t.dur,arc:t.arc||0,sz:t.sz||1,end:()=>s?[s.x,s.y+.5,s.z]:[r[0],.15,r[1]],tr:0,r:Qt(0,6)};a.a=t.drop?[r[0]+Qt(-.5,.5),6,r[1]-1.2]:[e.x,e.y+.62*e.scale,e.z],t.drop&&(a.arc=0);let o=A0[t.p];if(o){let l=this.v.p(o[0],0,0,0,{z:o[2]*a.sz*(i?.fly?.sz||1),l:t.dur+.02,c:o[1],vr:o[3],fi:.02,fo:.02,near:.3,fol:()=>a.pos,add:o[0]==="flame"||o[0]==="star4"?.5:0});a.sp=o}if(i&&s){let[l,c]=this.dir(e,s),h=e.scale,f=i.fly||{};a.a=[e.x+l*i.from[1]*h,e.y+i.from[0]*h,e.z+c*i.from[1]*h],a.arc=f.arc??a.arc,a.wob=(f.wob||0)*(Math.random()<.5?-1:1),a.wf=f.wf||1,a.nx=-c,a.nz=l,o||(a.sz*=f.sz||1),i.o?.(this,e,l,c),f.rope&&this.v.beam([0,0,0],[0,0,0],.05,f.rope,t.dur+.16,{f:d=>(d.a=[e.x+l*.3,e.y+.8*h,e.z+c*.3],d.b=[...a.pos],!0)}),this.blow(e,"l")}else this.snd(o?"shoot2":"shoot");a.pos=[...a.a],this.pr.push(a)}boxed(t,e){let i=this.bu[t],s=this.b.units[t],r=i.scale;if(this.dn.delete(t),i.pose("dizzy",20),i.emote(3,2,3),i.ghost=0,this.vo(i,"ko",{f:1,p:1,gap:.25,face:0}),i.foe){this.dust(i.x,i.z,9),this.v.burst(["star4","smoke"],i.x,.5,i.z,12,{sp:3,z:[.3,.1],cs:["#fff0c0","#cfc8be"],l:.5}),i.out=!0,i.alpha=0,this.snd("poof");return}this.props.push({id:"boxc",x:i.x,z:i.z,t:0,dur:1.15,s:1.18*r,y:0,drop:3,r:Qt(-.3,.3),spin:0,flip:1,hit:()=>{i.alpha=0,i.out=!0,this.dust(i.x,i.z,8),this.snd("box"),this.say(t,"\u88DD\u7BB1",s.team===0?"#ff9a8a":"#ffe08a",.85),s.def.c>=4&&this.shake(.4)}}),i.punch(-4)}demo(t){if(this.dm&&this.endFight(),!t){this.dm=null;return}this.dm={id:t,t:0,gap:.25},bn("cuke").catch(()=>{}),/隊友|全隊/.test(Us(t).d)&&bn(t==="pingan"?"jipai":"pingan").catch(()=>{}),this.demoSet()}demoSet(){let t=this.dm.id,e=Us(t),i=Math.min(e.r,2),s=/隊友|全隊/.test(e.d),r=i>1&&!s?25:26,a=r+i,o=new Map([["m1",{id:t,team:0,h:r}],["f0",{id:"cuke",team:1,h:a}]]);Ls[a].filter(l=>Math.abs(l-a)>1&&_e(l,r)>i-.5).sort((l,c)=>_e(c,r)-_e(l,r)).slice(0,2).forEach((l,c)=>o.set("f"+(c+1),{id:"cuke",team:1,h:l})),s&&o.set("m2",{id:t==="pingan"?"jipai":"pingan",team:0,h:Ue[19][0]<Ue[r][0]-1?19:18}),this.dm.L=o;for(let[l,c]of[...this.m])o.get(l)?.id!==c.id&&(c.kill(),this.m.delete(l));for(let[l,c]of o){let h=this.m.get(l),[f,d]=ns(c.h);h?h.out?(h.out=!1,h.alpha=1,h.appear=0,h.set(f,Bs,d)):h.go(f,Bs,d,.45,.5):(h=new ro(this,l,c.id,c.team?1:2,c.team),this.m.set(l,h),h.set(f,Bs,d),h.appear=.2),h.items=[],h.sc=1,h.alpha=1,h.ghost=0,h.pos=99,h.bench=!1,h.walk=!1,h.spinT=h.tossT=h.zoomT=0,h.yawT=c.team?-1.35:1.35,h.pose("stand",9),h.body&&(h.body.u.uGold&&(h.body.u.uGold.value=0),h.body.u.uTint.value.w=0),h.rig&&(h.rig.face.mode=0)}}demoStep(t){let e=this.dm,i=this.b;if(e.t+=t,!i){if(e.t<e.gap||!this.m.get("m1")?.body||!this.m.get("f0")?.body)return;let r=(h,f)=>{let d=e.L.get(h);return d&&{uid:h[0]==="m"?+h.slice(1):100+ +h.slice(1),id:d.id,star:f,items:[],field:d.h}},a=[r("m1",2),r("m2",2)].filter(Boolean),o=[r("f0",1),r("f1",1),r("f2",1)].filter(Boolean),l=h=>({stage:3,augs:[],traits:[],units:h}),c=new vs({seed:Math.random()*1e6|0,sides:[l(a),l(o)]});for(let h of c.units)h.uid!==1&&(h.b.hp*=40,h.b.ad=0,h.b.r=9,c.calc(h),h.hp=h.mhp,h.mana=0,h.mmx=1e9);c.units[0].mana=0,this.fight(c,a,o.map(h=>h.uid),()=>{}),this.acc=0,this.w.dim=.75;for(let[h,f]of c.units.entries())this.bu[h].yawT=f.team?-1.35:1.35;e.n=e.casts=e.end=0,e.t=0;return}let s=i.units[0];for(let r of i.units)r.team?r.hp=r.mhp:r.uid===2&&(r.hp=Math.min(r.hp,r.mhp*.6));s.hp<s.mhp*.5&&(s.hp=s.mhp),(s.casts||0)>e.casts&&(e.casts=s.casts,e.end=e.t+3.6),(e.want||s.n>=3)&&!e.casts&&s.busy<=0&&s.atkT<0&&(s.mana=s.mmx,e.want=0),(e.end&&e.t>e.end||e.t>13)&&(this.endFight(),e.t=0,e.gap=.75,this.demoSet())}party(t){this.pt=t,this.pk=0;for(let e of this.m.values())e.rig&&e.team===0&&!e.out&&(e.nap=0,e.idle=9,e.yawT=0,e.pose("cheer",12),e.rig.face.mode=1)}fireworks(t){if(!(this.pt>0)||(this.pt-=t,this.pk-=t,this.pk>0))return;this.pk=Qt(.14,.32);let e=this.v,i=Qt(-3.3,3.3),s=Qt(1.6,3),r=Qt(-3.4,1.6),a=zs(["#ff5a4a","#ffd24a","#5fd08a","#6fb8ff","#ff8ac0"]);e.p("glow",i,s,r,{z:[.5,2.8],l:.3,c:a,add:1,near:.5,fi:.01}),e.burst("star4",i,s,r,18,{sp:4.2,up:[-.9,1],z:[.36,.04],cs:[a,"#fff6d0"],l:.95,add:.7,d:2.2,g:1.4,near:.5}),e.burst(["petal","paw"],i,s,r,7,{sp:2,up:[-.2,1.2],cs:[a,"#ffffff","#ffd24a"],g:2.2,l:1.9,d:1.4,z:[.24,.18],near:.5}),this.snd("firework")}finish(t){this.ended=.001,this.w.dim=.8;for(let[e,i]of this.bu.entries()){let s=this.b.units[e];s.alive&&(i.yawT=0,i.ghost=0,i.spinT=0,s.team===t?(i.pose("cheer",12),i.emote(1,3,9)):i.pose("sit"))}this.onWin?.(t)}frame(t,e){this.dm&&this.demoStep(t),this.t+=t;let i=this.v,s=this.w,r=this.b;i.h=s.h,i.begin(),this.slowT>0&&(this.slowT-=t,this.slowT<=0&&r&&this.finish(this.fin));let a=t*(this.slowT>0?.32:r?this.speed:1);if(r&&r.win===null){this.acc+=a;let c=0;for(;this.acc>=Wi&&r.win===null&&c++<12;){this.acc-=Wi,r.step();let h=r.ev;r.ev=[];for(let f of h)this.ev(f)}}else if(r&&this.ended){let c=r.ev;r.ev=[];for(let h of c)h.k;if(this.ended+=t,this.ended>1.7){let h=this.onEnd;this.onEnd=null,this.ended=0,h?.(r)}}let o=r?a:t;for(let c of this.m.values()){let h=r?this.bu.indexOf(c):-1;h>=0?this.mood(c,r.units[h],o):this.rest(c,t),c.update(this.t,o)}this.follow(r);let l=0;for(let c of this.pr){c.t+=a/c.dur;let h=Te(c.t),f=c.end(),d=c.wob?Math.sin(h*Math.PI*2*c.wf)*c.wob*(1-h)*1.4:0,u=Ui(c.a[0],f[0],h)+d*(c.nx||0),p=Ui(c.a[2],f[2],h)+d*(c.nz||0),v=Ui(c.a[1],f[1],h)+Math.sin(h*Math.PI)*c.arc,g=c.pos,m=u-g[0],x=v-g[1],A=p-g[2];if(c.pos=[u,v,p],c.t>=1)continue;this.pr[l++]=c;let M=no[c.p]||(c.sp?null:no.treat);if(M){let T=M[1];so.set(T===1?-Math.atan2(x,Math.hypot(m,A)):this.t*T*3+c.r,T===3?this.t*8:Math.atan2(m,A),T>1?this.t*T:0,"YXZ"),na.compose(If.set(u,v,p),Pf.setFromEuler(so),Lf.setScalar(c.sz*1.15)),i.put(no[c.p]?c.p:"treat",na)}let E=c.sp?c.sp[4]:M?.[0];c.tr+=a,E&&c.tr>.028&&(c.tr=0,i.p("dot",u,v,p,{z:[.2*c.sz,.03],l:.28,c:E,a:.75,add:c.sp?.5:.1}))}this.pr.length=l,l=0;for(let c of this.props){if(c.t+=a,c.t>=c.dur){c.flip&&this.dust(c.x,c.z,5);continue}if(this.props[l++]=c,c.t<0)continue;if(c.u!==void 0&&this.bu?.[c.u]){let v=this.bu[c.u];c.id!=="gate"&&(c.x=v.x,c.z=v.z),c.id==="gate"&&!this.live(c.u)&&(c.t=Math.max(c.t,c.dur-.15))}let h=c.t/c.dur,f=.2,d=c.y,u=c.s,p=1;if(c.drop){let v=Te(c.t/f);d+=(1-v*v)*c.drop,v>=1&&!c.done&&(c.done=1,c.hit?.()),v>=1&&(p=1-Math.exp(-(c.t-f)*9)*Math.cos((c.t-f)*26)*.28)}if(c.grow){let v=Te(c.t/.12),g=Te((c.dur-c.t)/.2);u*=Math.min(v*1.1,1)*g,p=1+(1-v)*.5}else h>.86&&(u*=Te((1-h)/.14));so.set(0,c.r+c.spin*c.t,0,"YXZ"),na.compose(If.set(c.x,d+.02,c.z),Pf.setFromEuler(so),Lf.set(u/Math.sqrt(p),u*p,u/Math.sqrt(p))),i.put(c.id,na)}if(this.props.length=l,this.nums)for(let[c,h]of this.dn){if(this.t-h.T<.13)continue;this.dn.delete(c);let f=this.bu?.[c];if(!f)continue;let d=0;for(let[u,p]of[["p","#ffc08a"],["m","#9ad0ff"],["t","#ffffff"]]){let v=Math.round(h[u]);if(v<4)continue;let g=Te(.72+v/900,.72,1.35);i.text(f.x,f.y+.95*f.scale,f.z,v,h.c&&u==="p"?"#ffdf4a":p,{k:g*(h.c?1.25:1),vx:(u==="m"?20:u==="t"?0:-20)+Qt(-8,8),up:40+d++*6})}}else this.dn.clear();this.fireworks(t),this.critters(t),this.bars(e),i.end(o,e)}follow(t){let e=this.w,i=this.dm?[3.5,2.5]:this.home?[5.2,2.8]:[4.9,4.2];if(!this.dm&&!this.home&&(!t||this.wide_)){e.focus=this.fq=null;return}let s=0,r=[9,-9,9,-9];for(let l of this.dm||this.home?this.m.values():this.bu){let c=t?this.bu.indexOf(l):-1;if(l.out||l.fly||c>=0&&!this.dm&&!t.units[c].alive&&this.ended)continue;let h=.8*Math.max(1,l.scale);s++,r[0]=Math.min(r[0],l.x-h),r[1]=Math.max(r[1],l.x+h),r[2]=Math.min(r[2],l.z-.75*h),r[3]=Math.max(r[3],l.z+.9*h)}if(!s)return;let a=this.fq||=[-3.9,3.9,-3.9,3.6];for(let l=0;l<4;l++){let c=l&1?1:-1,h=(r[l]-a[l])*c;h>0?a[l]=r[l]+.1*c:h<-.8&&(a[l]=r[l]+.25*c)}let o=[...a];for(let[l,c,h,f]of[[0,i[0],-4.1,4.1],[2,i[1],-4.1,4.3]]){let d=(o[l]+o[l+1])/2,u=Math.max(c,o[l+1]-o[l])/2;o[l]=d-u,o[l+1]=d+u,o[l]<h&&(o[l+1]+=h-o[l],o[l]=h),o[l+1]>f&&(o[l]=Math.max(h,o[l]-o[l+1]+f),o[l+1]=f)}e.focus=o}mood(t,e,i){if(!e.alive){t.barA=Math.max(0,t.barA-i*6);return}t.barA=Math.min(1,t.barA+i*3),t.hpv=t.hpv===void 0?1:t.hpv;let s=e.flag,r=this.v;if(t.ghost=s&vn.unt?.75:0,t.body){let l=t.body.u.uTint.value;s&vn.unt?l.set(.85,.92,1,0):s&vn.inv?l.set(1.2,1,.5,.6):s&vn.blind?l.set(.45,.4,.7,.55):e.fx.some(c=>c.k==="dot")?l.set(1.15,.8,.6,.4):e.fx.some(c=>c.k==="slow"&&c.v>=25)?l.set(.65,.85,1.15,.45):l.w=0}if(this.ended)return;t.walk=e.moveT>0,t.zoomT>0&&(t.zoomT-=i,Math.random()<i*16&&r.p("streak",t.x+Qt(-.3,.3),Qt(.2,.8),t.z+Qt(-.3,.3),{z:[.5,.8],l:.2,c:"#ffe14a",r:t.yaw+1.57,add:.4})),t.tk=(t.tk||0)+i;let a=t.tk>.42;if(a&&(t.tk=0),!t.rig){s&(vn.stun|vn.charm)&&a&&r.p("star4",t.x+Qt(-.3,.3),t.y+1.1*t.scale,t.z,{z:[.26,.1],l:.5,c:"#ffe14a"});return}let o=t.rig;if(o.stride=1,s&vn.sleep)t.pose("sleep",10),o.face.mode=4,a&&r.p("zed",t.x+.3,t.y+.9,t.z,{z:[.12,.34],l:1,c:"#cfe0ff",v:[.3,.6,0],near:.4});else if(s&vn.charm)t.pose("sit",10),o.face.mode=6,a&&r.p("heart",t.x+Qt(-.3,.3),t.y+1.1,t.z,{z:[.12,.3],l:.8,c:"#ff8ab0",v:[0,.6,0],near:.4});else if(s&vn.stun&&t.tossT<=0&&!t.mo){if(t.pose("dizzy",14),o.face.mode=3,a)for(let l=0;l<2;l++){let c=this.t*5+l*3.1;r.p("star4",t.x+Math.cos(c)*.34,t.y+1.15*t.scale,t.z+Math.sin(c)*.2,{z:[.24,.16],l:.45,c:"#ffe14a",near:.4,v:[-Math.sin(c)*1.2,0,Math.cos(c)*.7]})}}else o.face.mode=e.hp/e.mhp<.25?5:0,t.mo?.kind==="walk"?(t.pose(e.ms>1.3?"run":"walk",16),o.wp+=i*(e.ms>1.3?3.4:2.9)):t.mo?t.pose("air",22):e.busy>.3&&e.castF===null&&e.id==="keshui"?t.pose("sleep"):t.pose(e.def.h==="hiss"&&e.fx.some(l=>l.id==="gate")?"hiss":"stand",14),s&vn.sil&&a&&r.p("sweat",t.x+.3,t.y+1,t.z,{z:[.2,.2],l:.4,c:"#8f8ad0"}),e.taunt>=0&&a&&r.p("anger",t.x+.25,t.y+1.15,t.z,{z:[.24,.3],l:.4,c:"#ff5a4a",near:.4});e.sh>5&&a&&r.p("hexa",t.x,t.y+.55,t.z,{z:[1.25,1.35],l:.5,c:"#e6f2ff",a:.22,near:.2,fi:.4})}rest(t,e){if(!t.rig||this.b&&!t.bench)return;let i=t.rig;if(t===this.held){i.face.mode=0;return}if(t.shw>0){t.shw-=e,t.shw<=0&&t.pose(t.bench?"loaf":"sit",8);return}if(t===this.petting){i.face.mode=1,t.petT-=e,t.petT<0&&(t.petT=.34,this.v.p("heart",t.x+Qt(-.35,.35),t.y+1*t.scale,t.z,{z:[.1,.27],l:1,c:zs(["#ff8ab0","#ffb0c8","#ff6a90"]),v:[Qt(-.2,.2),.7,0],near:.4}));let h=Math.min(1,e*6);i.headYaw=Ui(i.headYaw,Math.sin(this.t*2.4)*16,h),i.headPitch=Ui(i.headPitch,-14,h);return}if(t.idle-=e,t.idle<0){t.idle=Qt(5,15);let h=Math.random();t.bench?h<.5?t.nap=Qt(4,9):h<.7&&t.emote(4,1,.9):h<.4?t.act("lick",2.2):h<.55?t.act("stretch",1.4):h<.75?(t.act("yowl",.8),t.emote(1,1,.8),(this.home||Math.random()<.5)&&this.vo(t,Math.random()<.6?"m":"tr",{v:.34,gap:8})):h<.9&&(t.pose("knead",8),t.kn=2.6)}t.kn>0&&(t.kn-=e,t.kn<=0&&t.pose("sit",9)),t.nap>0&&(t.nap-=e,t.pose("sleep",5),i.face.mode=4,Math.random()<e*.9&&this.v.p("zed",t.x+.2,t.y+.7,t.z,{z:[.1,.26],l:1.3,c:"#ffffff",v:[.2,.4,0],near:.4}),t.nap<=0&&(t.pose("loaf",6),i.face.mode=0));let s=0,r=t.bench?-14:-19,a=0,o=.1;if(this.ptr&&this.t-this.ptr.t<2.6&&!(t.nap>0)){let h=this.ptr.x-t.x,f=this.ptr.z-t.z,d=Math.hypot(h,f);s=Te(h*15,-38,38),r=Te(-19+(f>0?f*5:f*3),-32,6),a=Te(h*.6,-1,1),o=Te(-f*.35,-.9,.9)}else if(this.cr?.a>.5&&!(t.nap>0)&&Math.sin(this.t*.37+t.seed*2.1)>-.35){let h=this.cr,f=h.x-t.x,d=h.z-t.z,u=Math.hypot(f,d);s=Te(f*20,-44,44),r=Te(-16-(h.y-t.y-.8)*16+Math.min(0,d)*2,-40,4),a=Te(f*.7,-1,1),o=Te((h.y-t.y-.7)*.8,-.8,.9),u<.75&&!t.bench&&(t.swat=(t.swat??0)-e)<0&&(t.swat=Qt(5,11),t.act("swipe",.5,f>0?1:0),t.emote(0,1,.5),h.vy+=2.4,h.vx+=(f>0?1:-1)*2.2,h.n=.9,h.ty=2.5)}let l=Math.min(1,e*7);i.headYaw=Ui(i.headYaw,s,l),i.headPitch=Ui(i.headPitch,r,l);let c=t.body.u.uLook.value;c.x=Ui(c.x,a,l*1.6),c.y=Ui(c.y,o,l*1.6),t.star===3&&Math.random()<e*2.2&&this.v.p("star4",t.x+Qt(-.4,.4),t.y+Qt(.3,1.1),t.z+.2,{z:[.16,.02],l:.7,c:"#ffe08a",add:.6,v:[0,.3,0]})}look(t,e){let[i,s]=this.w.ray(t,e,.5);this.ptr={x:i,z:s,t:this.t}}bars(t){if(this.home||this.pt>0||this.dm)return;let e=this.v,i=t*Te((this.w.hexPx||55)/62,.58,this.b?1.02:1.25);for(let s of this.m.values()){if(!s.body||s.out||s.fly)continue;let r=this.b?this.bu.indexOf(s):-1,a=r>=0?this.b.units[r]:null,o=s.scale,l=s.y+(s.foe?(s.top||1)+.3:(s.tall||1.2)-(s.bench&&!this.b?.16:0)+.13)*o,c=a&&s.mode==="fight"&&s.barA>0;if(!(s.appear<.6)&&!(this.b&&!a&&!s.bench)){if(c){if(!(a.flag&vn.unt)){e.bar(s.x,l,s.z,i*(s.def.big>1.2?1.35:1),Te(a.hp/a.mhp),a.sh/a.mhp,a.def.foe&&a.mmx>900?0:Te(a.mana/a.mmx),s.foe?0:s.star,s.def.fish?2:s.team,300/a.mhp,1,s.barA);let h=s.items.length;s.items.forEach((f,d)=>e.icon(s.x,s.y+.02,s.z+.3,(d-(h-1)/2)*15*i,-2*i,Uc.f(f),7.4*i,s.barA)),a.crown&&(na.compose(If.set(s.x,l+.1+Math.sin(this.t*3)*.03,s.z),Pf.setFromEuler(so.set(0,this.t,0)),Lf.setScalar(1)),e.put("crown",na))}}else if(!s.foe&&!this.b){e.bar(s.x,l,s.z,i*1.02,1,0,0,s.star,s.team,1,1,0);let h=s.items.length;s.items.forEach((f,d)=>e.icon(s.x,s.y+.02,s.z+.35,(d-(h-1)/2)*17*i,-3*i,Uc.f(f),8.4*i,1))}}}}endFight(){this.pt=0,this.b=null,this.w.dim=1,this.bu=null,this.pr.length=0,this.props.length=0,this.dn.clear();for(let[t,e]of[...this.m])t[0]==="x"&&(e.kill(),this.m.delete(t));for(let t of this.m.values())t.hpv=void 0,t.stay=!1,t.rig&&(t.rig.acts.length=0,t.rig.face.hold=0)}},na=new Yt,Pf=new oi,so=new pi,If=new U,Lf=new U;var ve=(n,t=document)=>t.querySelector(n),S=(n,t={},...e)=>{let[i,...s]=n.split("."),r=document.createElement(i||"div");s.length&&(r.className=s.join(" "));for(let a in t){let o=t[a];if(!(o==null||o===!1))if(a.startsWith("on"))r.addEventListener(a.slice(2),o);else if(a==="html")r.innerHTML=o;else if(a==="style"&&typeof o=="object")for(let l in o)l.startsWith("--")?r.style.setProperty(l,o[l]):r.style[l]=o[l];else a==="class"?r.className+=(r.className?" ":"")+o:r.setAttribute(a,o===!0?"":o)}for(let a of e.flat(3))a!=null&&a!==!1&&r.append(a.nodeType?a:document.createTextNode(a));return r},Pe=(n,...t)=>(n.replaceChildren(...t.flat(3).filter(e=>e!=null&&e!==!1).map(e=>e.nodeType?e:document.createTextNode(e))),n),xs=(n,t,e)=>`<circle cx="${n}" cy="${t}" r="${e}"/>`,sa={night:'<path d="M9 2h6v2H9zM12 4.500c4.300 0 7.500 2.800 7.500 6.500s-3.200 6.500-7.500 6.500S4.500 14.700 4.500 11 7.700 4.500 12 4.500zM9 18h6v2H9zM11 20.500h2V23h-2z"/>',temple:'<path d="M12 1.500l2 2.800c3 .9 6 .9 9 0-.8 3-2.800 5-5 5.200V11H6V9.500C3.800 9.300 1.800 7.300 1 4.300c3 .9 6 .9 9 0zM5.500 12.500H8V20H5.500zM16 12.500h2.500V20H16zM10.800 12.500h2.400V20h-2.400zM3.500 20.500h17V23h-17z"/>',harbor:'<path d="M12 1.500a3.200 3.200 0 0 1 1.300 6.100V9H17v2.300h-3.700v8c2.400-.5 4.200-2.100 4.800-4.400l-1.900.7 3.100-4.500 2.900 4.600-1.800-.6C19.600 19.300 16.200 22.500 12 22.500S4.400 19.300 3.600 15.100l-1.800.6 2.900-4.600 3.100 4.500-1.900-.7c.6 2.300 2.400 3.900 4.800 4.400v-8H7V9h3.700V7.600A3.200 3.200 0 0 1 12 1.500zm0 2.100a1.100 1.100 0 1 0 0 2.200 1.100 1.100 0 0 0 0-2.200z"/>',mansion:'<path d="M1.500 6.500L7 10.500l5-7.500 5 7.500 5.500-4L20 17.500H4zM4 19h16v3H4z"/>',village:xs(12,6.2,4)+xs(17.8,10.4,4)+xs(15.6,17.2,4)+xs(8.4,17.2,4)+xs(6.2,10.4,4)+'<circle cx="12" cy="12.200" r="2.600" fill="var(--k,#000)" stroke="none"/>',books:'<path d="M12 5.500C9.800 3.700 5.700 3.200 1.500 3.700v15c4.200-.5 8.300 0 10.500 1.900 2.200-1.900 6.300-2.400 10.500-1.900v-15C18.300 3.200 14.200 3.700 12 5.500zm-1.200 11.800c-2-.9-4.300-1.300-6.800-1.200V6c2.800-.1 5.200.4 6.800 1.500zm2.400 0V7.500C14.800 6.400 17.200 5.900 20 6v10.100c-2.500-.1-4.800.3-6.800 1.200z"/>',wild:'<path d="M.5 21L8.500 5.500l4.300 7.700L15.500 9l8 12zM8.500 10.200l-2.300 4.500 2.300-1.200 2 1.400z"/>',hiss:'<path d="M3.500 2l4.500 3.500h8L20.500 2v10.500c0 5-3.700 8.300-8.500 10.300-4.800-2-8.500-5.300-8.500-10.300zM8.600 9.800a1.700 1.700 0 1 0 .01 0zM15.400 9.800a1.700 1.700 0 1 0 .01 0zM9 15.500l1.500 3 1.500-3 1.500 3 1.500-3z"/>',glutton:'<path d="M1.500 11h21c0 5-2.800 8.300-6 9.500V23h-9v-2.500C4.300 19.300 1.500 16 1.500 11zM7.500 2c1.800 2.300-1.200 4 .8 7H6c-1.800-2.800 1.200-4.700 1.500-7zM12.500 1c1.800 2.600-1.200 4.800.8 8H11c-1.800-3 1.200-5.300 1.500-8zM17.500 2c1.800 2.300-1.200 4 .8 7H16c-1.800-2.800 1.200-4.700 1.500-7z"/>',zoom:'<path d="M14.500.5L3.500 14h6.300L7.500 23.500 20.500 9.200h-7z"/>',ambush:'<path d="M4.500 3h15L23 8v13H1V8zM6 11.500v5h4.500v-5zM13.500 11.500v5H18v-5zM6.200 5l-1.500 2h14.600l-1.500-2z"/>',watch:'<path d="M12 4.500c5.200 0 9.200 3.800 11.300 7.500-2.100 3.700-6.100 7.500-11.300 7.500S2.800 15.700.7 12C2.800 8.300 6.800 4.500 12 4.500zm0 2.700a4.800 4.800 0 1 0 0 9.600 4.800 4.800 0 0 0 0-9.600zm0 2.500a2.300 2.300 0 1 1 0 4.600 2.300 2.300 0 0 1 0-4.600z"/>',yowl:'<path d="M2 8.500v7h4.500l6.500 5.500V3L6.500 8.500zM15.300 7.500c3.200 2 3.200 7 0 9l-1.200-1.900c1.700-1.200 1.700-4 0-5.200zM18.300 4c5.300 3.600 5.300 12.400 0 16l-1.400-2c3.700-2.700 3.700-9.300 0-12z"/>',knead:'<ellipse cx="12" cy="16.300" rx="6.200" ry="5.200"/>'+xs(4.3,10.8,2.7)+xs(9,6,2.9)+xs(15,6,2.9)+xs(19.7,10.8,2.7),swat:'<path d="M12.500 1.500l9.500 5.800-5 9.700L6.500 11zM14 5.300l-3.700 4.300 5.300 3 2.700-5.100zM3.500 13l4 1.600-1.800 3.200zM8 17.500l3.500 1.300L9 22.500zM2 20h3.500v2.500H2zM14.500 19.500h7.500V22h-7.500z"/>'},On=(n,t="")=>S("span.gl"+(t?"."+t:""),{html:`<svg viewBox="0 0 24 24" fill-rule="evenodd" aria-hidden="true">${sa[n]}</svg>`,style:{"--k":$t[n].col}}),gx={gear:'<path d="M10 1h4l.6 2.800 2 .9 2.400-1.600 2.800 2.800-1.600 2.400.9 2L24 11v3l-2.900.6-.9 2 1.600 2.400-2.800 2.800-2.400-1.600-2 .9L14 24h-4l-.6-2.900-2-.9L5 21.800 2.200 19l1.600-2.400-.9-2L0 14v-3l2.900-.7.9-2L2.200 5.900 5 3.100l2.400 1.600 2-.9zm2 7.500a4 4 0 1 0 0 8 4 4 0 0 0 0-8z"/>',lock:'<path d="M6 10V7a6 6 0 0 1 12 0v3h2v12H4V10zm3 0h6V7a3 3 0 0 0-6 0z"/>',unlock:'<path d="M6 10V6.500a5.500 5.500 0 0 1 10.800-1.300l-2.800.8A2.600 2.600 0 0 0 9 6.500V10h11v12H4V10z"/>',roll:'<path d="M12 3a9 9 0 0 1 8.400 5.800L23 8l-2.500 6.500-5.800-3.800 2.700-.9A6 6 0 0 0 6.600 9.500L4 8a9 9 0 0 1 8-5zM3.500 9.500l5.800 3.800-2.700.9a6 6 0 0 0 10.800.3L20 16a9 9 0 0 1-16.400-.8L1 16z"/>',up:'<path d="M12 2l9 10h-5.500v9h-7v-9H3z"/>',x:'<path d="M5 2.500l7 7 7-7L21.500 5l-7 7 7 7-2.500 2.500-7-7-7 7L2.500 19l7-7-7-7z"/>',chart:'<path d="M2 21h20v-2H2zM4 17h3.500V9H4zm6 0h3.500V3H10zm6 0h3.500v-6H16z"/>',home:'<path d="M12 2L1 12h3v10h6v-6h4v6h6V12h3z"/>',book:'<path d="M4 2h13a3 3 0 0 1 3 3v17H6a3 3 0 0 1-3-3V3zm2 15a1.500 1.500 0 0 0 0 3h12v-3z"/>',sound:'<path d="M2 8.500v7h4.500l6.500 5.500V3L6.500 8.500zM16 8a5 5 0 0 1 0 8z"/>',help:'<path d="M12 1a11 11 0 1 0 0 22 11 11 0 0 0 0-22zm-1.500 15h3v3h-3zm1.500-11a4 4 0 0 1 2.500 7.200c-.8.600-1 .9-1 1.800h-3c0-2 .6-3 1.900-4a1.100 1.100 0 1 0-1.800-.9H8A4 4 0 0 1 12 5z"/>',fast:'<path d="M2 4l9 8-9 8zM12 4l9 8-9 8z"/>',trophy:'<path d="M6 2h12v2h4c0 5-2 7.500-5 8-1 2-2.300 3-4 3.400V19h4v3H7v-3h4v-3.600C9.300 15 8 14 7 12c-3-.5-5-3-5-8h4zm0 4.500H4.300c.3 1.700.9 2.700 1.900 3.200C6.100 8.700 6 7.600 6 6.500zm12 0c0 1.100-.1 2.200-.2 3.200 1-.5 1.600-1.500 1.900-3.200z"/>',heart:'<path d="M12 21.500C4 15 1.500 11.500 1.500 8A5.500 5.500 0 0 1 12 5.800 5.500 5.500 0 0 1 22.500 8c0 3.500-2.500 7-10.500 13.500z"/>',eye:sa.watch.slice(0),box:sa.ambush,paw:sa.knead,back:'<path d="M11 3L2 12l9 9v-5.500c5 0 8 1.500 11 5-.5-7-4-11.500-11-12z"/>'},si=(n,t="")=>S("span.ic"+(t?"."+t:""),{html:`<svg viewBox="0 0 24 24" fill-rule="evenodd" aria-hidden="true">${gx[n]}</svg>`}),bx=Object.fromEntries(nn.map((n,t)=>[n.id,t])),Bc=[...Un,...Os,"gold","xp"],zc=Object.fromEntries(Bc.map((n,t)=>[n,t])),Ri=(n,t="")=>{let e=bx[n];return S("i.face"+(t?"."+t:""),{style:{backgroundPosition:`${e%7/6*100}% ${(e/7|0)/5*100}%`}})},ri=(n,t="")=>n.startsWith("badge_")?S("i.item.badge"+(t?"."+t:""),{style:{"--c":$t[n.slice(6)].col}},On(n.slice(6))):S("i.item"+(t?"."+t:""),{style:{backgroundPosition:`${zc[n]%8/7*100}% ${(zc[n]/8|0)/5*100}%`}}),an=(n,t="")=>S("span.fish"+(t?"."+t:""),{},ri("gold"),S("b",{},n)),vi=n=>n.startsWith("badge_")?$t[n.slice(6)].n+"\u5FBD\u7AE0":lr[n].n,R0={ad:["\u653B\u64CA","%"],as:["\u653B\u901F","%"],ap:["\u6CD5\u5F37","%"],hp:["\u751F\u547D",""],ar:["\u8B77\u7532",""],mr:["\u9B54\u6297",""],mn:["\u8D77\u59CB\u9B54\u529B",""],cr:["\u7206\u64CA\u7387","%"],cd:["\u7206\u64CA\u50B7\u5BB3","%"],vamp:["\u5438\u8840","%"]},ra=n=>n.startsWith("badge_")?"\u751F\u547D +150":Object.entries(lr[n].s).map(([t,e])=>`${R0[t][0]} +${e}${R0[t][1]}`).join("\u3001"),Gs=n=>n.startsWith("badge_")?`\u6234\u4E0A\u5B83\u7684\u8C93\u4E5F\u7B97${$t[n.slice(6)].n}\u7684\u4E00\u54E1\u3002`:lr[n].d,hr=(n,t,e)=>S("span",{html:n.replace(/\{(\w+)\}/g,(i,s)=>{let r=t[s];return Array.isArray(r)?r.every(a=>a===r[0])?`<b>${r[0]}</b>`:r.map((a,o)=>o===e?`<b>${a}</b>`:`<s>${a}</s>`).join("<u>/</u>"):r})}),aa=(n,t="")=>S("span.stars.s"+n+(t?"."+t:""),{},Array.from({length:n},()=>S("i")));var ae=(n,t,e,i,s={})=>({id:n,n:t,t:e,d:i,...s}),Gc=[ae("fish10","\u53E3\u888B\u6709\u9B5A",1,"\u7ACB\u523B\u7372\u5F97 12 \u689D\u5C0F\u9B5A\u4E7E\u3002",{gold:12}),ae("catnip","\u8C93\u8349\u81EA\u52A9\u9910",1,"\u7ACB\u523B\u7372\u5F97 10 \u7D93\u9A57\u3002",{xp:10}),ae("parts2","\u62C6\u7BB1\u6A02",1,"\u7372\u5F97 2 \u500B\u96A8\u6A5F\u6750\u6599\u3002",{parts:2}),ae("reroll5","\u518D\u770B\u4E00\u773C",1,"\u4E4B\u5F8C\u6BCF\u56DE\u5408\u7B2C\u4E00\u6B21\u63DB\u8CA8\u514D\u8CBB\u3002"),ae("hp15","\u5065\u5EB7\u6AA2\u67E5",1,"\u5168\u968A\u751F\u547D\u63D0\u9AD8 80\uFF0C\u6BCF\u904E\u4E00\u500B\u968E\u6BB5\u518D\u52A0 40\u3002"),ae("adap","\u4F38\u5C55\u64CD",1,"\u5168\u968A\u653B\u64CA\u8207\u6CD5\u5F37\u63D0\u9AD8 10%\u3002"),ae("as12","\u65E9\u5B89\u66B4\u8D70",1,"\u5168\u968A\u653B\u901F\u63D0\u9AD8 12%\u3002"),ae("armor","\u6BDB\u5F88\u539A",1,"\u5168\u968A\u96D9\u9632\u63D0\u9AD8 14\u3002"),ae("two2","\u8A8D\u990A\u4E00\u5C0D",1,"\u7372\u5F97 2 \u96BB 2\u2605 \u7684\u4E00\u5143\u8C93\u3002",{star2:2}),ae("interest","\u5B58\u9322\u7B52",1,"\u5229\u606F\u4E0A\u9650\u63D0\u9AD8\u5230 7\u3002"),ae("backrow","\u8EB2\u5F8C\u9762",1,"\u7AD9\u5728\u5F8C\u5169\u6392\u7684\u8C93\uFF0C\u50B7\u5BB3\u63D0\u9AD8 20%\u3002"),ae("front","\u7AD9\u524D\u9762",1,"\u7AD9\u5728\u524D\u5169\u6392\u7684\u8C93\uFF0C\u53D7\u5230\u7684\u50B7\u5BB3\u964D\u4F4E 12%\u3002"),ae("heal3","\u4E92\u76F8\u8214\u6BDB",1,"\u5168\u968A\u6BCF 4 \u79D2\u56DE\u5FA9 3% \u6700\u5927\u751F\u547D\u3002"),ae("mana15","\u7761\u98FD\u4E86",1,"\u5168\u968A\u8D77\u59CB\u9B54\u529B +12\u3002"),ae("home10","\u9130\u5C45\u5E6B\u5FD9",1,"\u56DE\u5FA9 15 \u5730\u76E4\u503C\uFF0C\u4E4B\u5F8C\u8F38\u7684\u6642\u5019\u5C11\u6263 2 \u9EDE\u3002",{home:15}),ae("fish25","\u9B5A\u5E02\u5834\u5927\u7279\u50F9",2,"\u7ACB\u523B\u7372\u5F97 24 \u689D\u5C0F\u9B5A\u4E7E\u3002",{gold:24}),ae("full1","\u958B\u7BB1\u898B\u5BF6",2,"\u5F9E 3 \u4EF6\u6210\u54C1\u88DD\u5099\u4E2D\u6311 1 \u4EF6\u3002",{pickFull:3}),ae("streak","\u9023\u52DD\u9023\u6557\u90FD\u597D",2,"\u9023\u52DD\u6216\u9023\u6557\u7684\u734E\u52F5\u52A0\u500D\u3002"),ae("rich","\u5BB6\u88E1\u6709\u7926",2,"\u5229\u606F\u4E0A\u9650\u63D0\u9AD8\u5230 10\uFF0C\u7ACB\u523B\u7372\u5F97 8 \u689D\u5C0F\u9B5A\u4E7E\u3002",{gold:8}),ae("lv","\u63D0\u65E9\u9577\u5927",2,"\u7ACB\u523B\u5347 1 \u7D1A\u3002",{level:1}),ae("crit","\u773C\u795E\u92B3\u5229",2,"\u5168\u968A\u7206\u64CA\u7387\u63D0\u9AD8 18%\uFF0C\u7206\u64CA\u50B7\u5BB3\u63D0\u9AD8 20%\u3002"),ae("vamp","\u5077\u5403\u4E00\u53E3",2,"\u5168\u968A\u9020\u6210\u50B7\u5BB3\u6642\u56DE\u5FA9\u5176\u4E2D 12%\u3002"),ae("second","\u9084\u6709\u4E00\u689D\u547D",2,"\u6BCF\u5834\u7B2C\u4E00\u96BB\u5012\u4E0B\u7684\u8C93\uFF0C\u4EE5 50% \u751F\u547D\u7AD9\u8D77\u4F86\u3002"),ae("small","\u5C0F\u8C93\u806F\u76DF",2,"\u4E00\u5143\u548C\u4E8C\u5143\u8C93\u751F\u547D\u63D0\u9AD8 20%\uFF0C\u50B7\u5BB3\u63D0\u9AD8 16%\u3002"),ae("bigstar","\u4E09\u82B1\u805A\u9802",2,"\u6BCF\u6709\u4E00\u96BB 3\u2605 \u8C93\uFF0C\u5168\u968A\u50B7\u5BB3\u63D0\u9AD8 10%\uFF1B\u7372\u5F97 1 \u96BB\u96A8\u6A5F 3 \u5143\u8C93\u3002",{give:[3,1]}),ae("mix","\u91CC\u6C11\u5927\u6703",2,"\u5834\u4E0A\u6BCF\u6709\u4E00\u7A2E\u5730\u76E4\uFF0C\u5168\u968A\u751F\u547D +30\u3001\u653B\u64CA\u8207\u6CD5\u5F37 +1.5%\u3002"),ae("three","\u534A\u591C\u4E09\u9EDE",2,"\u958B\u6230 6 \u79D2\u5F8C\u5168\u968A\u9032\u5165\u66B4\u885D\uFF1A\u653B\u901F\u63D0\u9AD8 45%\uFF0C\u6301\u7E8C 6 \u79D2\u3002"),ae("box","\u7D19\u7BB1\u5821\u58D8",2,"\u958B\u6230\u6642\u5168\u968A\u7372\u5F97\u6700\u5927\u751F\u547D 20% \u7684\u8B77\u76FE\uFF0C\u6301\u7E8C 8 \u79D2\u3002"),ae("thorn","\u4E0D\u8981\u6478\u809A\u5B50",2,"\u5168\u968A\u88AB\u666E\u653B\u6642\uFF0C\u53CD\u5F48 18 \u9B54\u6CD5\u50B7\u5BB3\u3002"),ae("parts4","\u88DD\u5099\u5927\u653E\u9001",2,"\u7372\u5F97 4 \u500B\u96A8\u6A5F\u6750\u6599\u3002",{parts:4}),ae("fish45","\u9B5A\u5F9E\u5929\u4E0A\u4F86",3,"\u7ACB\u523B\u7372\u5F97 45 \u689D\u5C0F\u9B5A\u4E7E\u3002",{gold:45}),ae("plus1","\u591A\u4E00\u500B\u4F4D\u5B50",3,"\u4E0A\u5834\u6578\u91CF +1\u3002"),ae("full2","\u88DD\u5099\u4EFB\u4F60\u6311",3,"\u9023\u7E8C\u5169\u6B21\uFF0C\u5F9E 4 \u4EF6\u6210\u54C1\u88DD\u5099\u4E2D\u6311 1 \u4EF6\u3002",{pickFull:4,twice:1}),ae("legend","\u8CB4\u5BA2\u81E8\u9580",3,"\u7372\u5F97 1 \u96BB\u96A8\u6A5F 5 \u5143\u8C93\u8207 10 \u689D\u5C0F\u9B5A\u4E7E\u3002",{give:[5,1],gold:10}),ae("power","\u8C93\u795E\u9644\u9AD4",3,"\u5168\u968A\u751F\u547D\u3001\u653B\u64CA\u3001\u6CD5\u5F37\u63D0\u9AD8 13%\u3002"),ae("rain","\u6D41\u661F\u96E8",3,"\u6230\u9B25\u4E2D\u6BCF 3 \u79D2\u6709\u7F50\u982D\u7838\u5411 3 \u540D\u6575\u4EBA\uFF0C\u9020\u6210\u4ED6\u5011 8% \u6700\u5927\u751F\u547D\u7684\u9B54\u6CD5\u50B7\u5BB3\u3002"),ae("gold2","\u9EC3\u91D1\u8089\u7403",3,"\u6BCF\u5834\u6230\u9B25\u5F8C\u591A\u5F97 4 \u689D\u5C0F\u9B5A\u4E7E\uFF0C\u8D0F\u7684\u8A71\u591A\u5F97 6 \u689D\u3002")],C0=(n,t)=>ae("b_"+n,t+"\u5FBD\u7AE0",2,`\u7372\u5F97\u4E00\u679A\u300C${t}\u300D\u5FBD\u7AE0\uFF1A\u6234\u4E0A\u5B83\u7684\u8C93\u6703\u7B97\u6210${t}\u7684\u4E00\u54E1\u3002\u518D\u9644 1 \u96BB${t}\u7684\u8C93\u3002`,{badge:n}),P0=Object.fromEntries(Gc.map(n=>[n.id,n])),Df=["","\u5C0F\u78BA\u5E78","\u5927\u78BA\u5E78","\u5929\u964D\u795E\u8E5F"];var vx=.9,kf=[null,[.1,1.06,2.4],[.33,1.27,2.8],[.74,1.76,3.7],[1.07,2.2,5.2],[1.68,3.5,7.5]],xx=[0,.57,1.85,4.5],_x=.48,Vc=Object.keys($t),fr=Object.fromEntries(Vc.map((n,t)=>[n,t])),zn=new Int8Array(Vc.length),yx=(n,t)=>vx+kf[Ft[n].c][t-1],rs=n=>{let t=yx(n.id,n.star);for(let e of n.items)t+=Xe(e)?.14:_x;return t};function Hc(n,t,e=0){let i=0,s=0;zn.fill(0);for(let r=0;r<n.length;r++){let a=n[r],o=Ft[a.id];i+=rs(a),cr(a.id)==="tank"&&s++;let l=!1;for(let c=0;c<r;c++)n[c].id===a.id&&(l=!0);l?i-=.25:(zn[fr[o.o]]++,zn[fr[o.h]]++);for(let c of a.items)if(c.length>6&&c.startsWith("badge_")){let h=c.slice(6);h!==o.o&&h!==o.h&&zn[fr[h]]++}}for(let r=0;r<zn.length;r++){let a=zn[r];if(!a)continue;let o=a>=6?3:a>>1;i+=xx[o],o<3&&(i+=.05*(a-o*2)),Vc[r]===t&&(i+=e*a)}return i+(s?Math.min(s,2)*.25:-.5)}function Nf(n,t,e,i=0){let s=[],r={};for(let l of[...n].sort((c,h)=>rs(h)-rs(c)))(r[l.id]=(r[l.id]||0)+1)<3&&s.push(l);let a=s.slice(0,t),o=Hc(a,e,i);if(s.length<=t)return a;for(let l=0;l<4;l++){let c=!1;for(let h=0;h<a.length;h++)for(let f of s){if(a.includes(f))continue;let d=a[h];a[h]=f;let u=Hc(a,e,i);u>o+.01?(o=u,c=!0):a[h]=d}if(l<2)for(let h of Vc){let f=s.filter(v=>!a.includes(v)&&(Ft[v.id].o===h||Ft[v.id].h===h)).slice(0,2);if(f.length<2)continue;let d=a.filter(v=>Ft[v.id].o!==h&&Ft[v.id].h!==h).sort((v,g)=>rs(v)-rs(g)).slice(0,2);if(d.length<2)continue;let u=a.filter(v=>!d.includes(v)).concat(f),p=Hc(u,e,i);p>o+.01&&(o=p,a.splice(0,a.length,...u),c=!0)}if(!c)break}return a}var Mx=(n,t,e)=>{let i=Ft[e].c,s=ao[t.lv][i-1];if(!s)return 0;let r=0;for(let a in n.pool)Ft[a].c===i&&(r+=n.pool[a]);return r?s/100*n.pool[e]/r:0};function k0(n,t,e,i,s){let r=Ft[e],a=n.copies(t,e,1),o=n.copies(t,e,2),l=n.cap(t),c=w=>Hc(w,t.clan,s.love);if(n.copies(t,e,3))return-5;let h=c(i),f=1;a>=2&&(f=o>=2?3:2);let d=t.units.filter(w=>w.id===e&&w.star<f),u={id:e,star:f,items:d.flatMap(w=>w.items).slice(0,3)},p=f>1?i.filter(w=>!d.includes(w)):i,v=0;if(p.length<l&&(v=Math.max(0,c([...p,u])-h)),p.length>=l||v<.3)for(let w=0;w<p.length;w++){let D=p.slice();D[w]=u,v=Math.max(v,c(D)-h)}let g=v,m=kf[r.c],x=i.some(w=>w.id===e)?1:m[1]>(i.length>=l?Math.min(...i.map(w=>kf[Ft[w.id].c][w.star-1]))+.15:0)?.8:.3,A=Mx(n,t,e),M=5*s.ahead,E=(1-A)**M,T=1-E,b=Math.max(0,T-M*A*(1-A)**(M-1));if(f===1&&(g+=x*(m[1]-m[0])*(a?T:b)*.8),f<3){let w=o*3+a+1;o&&(g+=(m[2]-m[1])*(w/9)**2*.7)}if(!a&&!o){zn.fill(0);for(let w of i)zn[fr[Ft[w.id].o]]++,zn[fr[Ft[w.id].h]]++;g+=.03*Math.min(4,zn[fr[r.o]])+.03*Math.min(4,zn[fr[r.h]])}return r.o===t.clan&&(g+=s.love*.5),g}var oa=[{str:.8,pay:.6,noise:2.5,save:[0,0,0,10,10,10,10],low:20,ease:1,slow:3,love:.8,ahead:2,fish:.05,roll:[0,1,3],rich:60},{str:.93,pay:.85,noise:1,save:[0,0,10,20,20,20,0],low:38,ease:.5,slow:1,love:.4,ahead:4,fish:.05,roll:[2,4,8],rich:54},{str:1,pay:1,noise:.08,save:[0,0,10,30,30,30,0],low:50,ease:.5,slow:-3,love:.08,ahead:9,fish:.04,roll:[4,10,20],rich:54}],Sx=[[0,2],[2,3],[3,4],[6,5],[9,6],[14,7],[19,8],[25,9]];function N0(n,t){let e=t.cfg||oa[n.level],i=n.r,[s]=n.name();for(;t.choose.length;)n.choose(t,Px(n,t));let r=t.hp<e.low,a=()=>r?0:e.save[Math.min(6,s)]*(t.lose>=2?e.ease:1),o=2;for(let[f,d]of Sx)n.round>=f+e.slow-(t.win>=3?1:0)&&(o=d);let l=()=>{for(let f=0;f<9;f++){let d=Nf(t.units,n.cap(t),t.clan,e.love),u=a(),p=-1,v=0;if(t.shop.forEach((g,m)=>{if(!g)return;let x=Ft[g].c,A=t.gold-x;if(A<0)return;let M=k0(n,t,g,d,e)+(i()-.5)*e.noise-x*e.fish*(A<u?2.5:1);n.slot(t)<0&&n.copies(t,g,1)<2&&(M-=.35),M>v&&(v=M,p=m)}),p<0||n.slot(t)<0&&n.copies(t,t.shop[p],1)<2&&!wx(n,t,d)||!n.buy(t,p))break}};for(l();t.lv<o&&t.lv<yn&&t.gold>=4&&(t.gold-4>=a()-12||dr[t.lv]-t.xp<=4)&&n.buyXp(t););if(t.lv<o+1)for(;t.gold>e.rich&&n.buyXp(t););l();let c=e.roll[r?2:s>=4?1:0];for(let f=0;f<c&&(t.free>0||t.gold-2>=a()+2)&&n.reroll(t);f++)l();let h=Nf(t.units,n.cap(t),t.clan,e.love);Tx(n,t,h),Ex(n,t,h,e),Rx(n,t,h,e)}function wx(n,t,e){let i=n.bench(t).filter(s=>!e.includes(s)).map(s=>({u:s,v:rs(s)+(n.copies(t,s.id,s.star)>1?.9:0)+(t.units.some(r=>r.id===s.id&&r.star>s.star)?.4:0)})).sort((s,r)=>s.v-r.v);return!i.length||i[0].v>2.9?!1:(n.sell(t,i[0].u.uid),!0)}function Tx(n,t,e){let i=r=>rs(r)+(n.copies(t,r.id,r.star)>1?1:0),s=t.units.filter(r=>!e.includes(r)).sort((r,a)=>i(a)-i(r));for(let r of s.slice(7))n.copies(t,r.id,r.star)<2&&n.sell(t,r.uid)}function Ex(n,t,e,i){let s=h=>rs(h)*(h.star===1&&Ft[h.id].c<3?.7:1),r=h=>e.filter(f=>h.includes(cr(f.id))).sort((f,d)=>s(d)-s(f)),a=r(["ad","ap"])[0],o=r(["tank"])[0],l=r(["ad","ap"])[1],c=[a,o,a,l,o,l].filter(Boolean);if(c.length){for(let h of t.items.filter(f=>f.startsWith("badge_"))){let f=e.filter(d=>n.canEquip(h,d)).sort((d,u)=>s(u)-s(d));f[0]&&n.equip(t,h,f[0])}for(let h of t.items.filter(f=>!Xe(f)&&!f.startsWith("badge_"))){let f=e.filter(d=>n.canEquip(h,d)).map(d=>({u:d,s:s(d)+(Nc[cr(d.id)].includes(h)?3-Nc[cr(d.id)].indexOf(h)*.15:0)})).sort((d,u)=>u.s-d.s);f[0]&&n.equip(t,h,f[0].u)}for(let h=0;h<12;h++){let f=t.items.filter(Xe);if(!f.length)break;let d=null;for(let p of new Set(c)){let v=Nc[cr(p.id)],g=p.items.find(Xe),m=p===a?1.5:p===o?1.2:.8;for(let x=0;x<f.length;x++)if(g){let A=sn(f[x],g);if(n.canEquip(f[x],p)){let M=(v.includes(A)?6-v.indexOf(A)*.3:.8)*m-(p.items.includes(A)?1:0);(!d||M>d.s)&&(d={s:M,u:p,k:[f[x]]})}}else if(p.items.length<3)for(let A=x+1;A<f.length;A++){let M=sn(f[x],f[A]);if(M==="HH")continue;let E=(v.includes(M)?6-v.indexOf(M)*.3:.5)*m-(p.items.includes(M)?1:0)+n.r()*i.noise;(!d||E>d.s)&&(d={s:E,u:p,k:[f[x],f[A]]})}}let u=n.round>7||t.hp<60||f.length>3;if(!d||d.s<(u?.4:3.2))break;for(let p of d.k)n.equip(t,p,d.u)}}}var I0=[2,3,1,4,0,5],L0=[8,9,7,10,6,11],Ax=[20,21,19,22,18,23],D0=[14,15,13,16,12,17];function Rx(n,t,e,i=oa[2]){for(let h of t.units)h.pos+=1e3;let s=new Set,r=h=>{let f=h.find(d=>!s.has(d));return f===void 0?r([...Array(24).keys()]):(s.add(f),f)},a=n.r()<.5,o=h=>a?h.map(f=>(f/6|0)*6+5-f%6):h,l=h=>{let f=cr(h.id),d=Ft[h.id];return f==="tank"?0:d.h==="ambush"?3:d.r===1?1:d.r<=2?2:4};for(let h of[...e].sort((f,d)=>l(f)-l(d)||rs(d)-rs(f))){let f=l(h);if(i.noise>1&&n.r()<.25){h.pos=r(n.r.shuffle([...Array(24).keys()]));continue}h.pos=r(f===0?I0:f===1?[...I0.slice(0,4),...L0]:f===2?L0:o(f===3?[0,5,6,11,12]:[...Ft[h.id].r>=4?Ax:D0,...D0]))}let c=on;for(let h of t.units)e.includes(h)||(h.pos=c++);for(let h of t.units.filter(f=>f.pos>=on+Ff))n.sell(t,h.uid)}var Cx={fish10:3,catnip:2.5,parts2:4,reroll5:2,hp15:3,adap:4,as12:3.5,armor:3,two2:3,interest:2.5,backrow:3,front:3,heal3:3,mana15:3,home10:2,fish25:4,full1:5,streak:2.5,rich:4,lv:3.5,crit:4,vamp:4,second:4,small:3,bigstar:3,mix:4,three:4,box:4.5,thorn:2.5,parts4:5,fish45:6,plus1:7,full2:7,legend:6,power:7,rain:6,gold2:5};function Px(n,t){let e=t.cfg||oa[n.level],i=t.choose[0],s=e.noise*1.5,r=0,a=-1e9,o=i.k==="pick"?Nf(t.units,n.cap(t),t.clan,e.love):null;return i.o.forEach((l,c)=>{let h=(n.r()-.5)*s;i.k==="aug"?h+=l.startsWith("b_")?4.2:Cx[l]||3:i.k==="pick"?h+=k0(n,t,l.id,o,e):h+=3,h>a&&(a=h,r=c)}),r}var on=24,Ff=9,yn=9,ao=[null,[100,0,0,0,0],[100,0,0,0,0],[72,28,0,0,0],[50,35,15,0,0],[38,34,24,4,0],[26,36,30,8,0],[18,28,36,16,2],[14,20,34,26,6],[9,14,28,32,17]],dr=[0,0,2,6,10,18,30,44,60,1e9],Ix=[0,24,20,16,11,9],oo={night:{n:"\u591C\u5E02\u5E6B",boss:"daju"},temple:{n:"\u5EDF\u53E3\u5E6B",boss:"menshen"},harbor:{n:"\u6F01\u6E2F\u5E6B",boss:"chuanzhang"},mansion:{n:"\u8C6A\u5B85\u5E6B",boss:"gongjue"},village:{n:"\u7737\u6751\u5E6B",boss:"lianzhang"},books:{n:"\u66F8\u5E97\u5E6B",boss:"jiuming"},wild:{n:"\u6DF1\u5C71\u5E6B",boss:"shihu"}},F0=[0,0,4,7,11,16,22,28,34],U0={"1-1":[[["laser",2]],[1,1,0]],"1-2":[[["roach",2],["laser",1]],[1,2,0]],"1-3":[[["cuke",2],["roach",1]],[1,2,0]],"2-5":[[["robo",3],["roach",2]],[2,3,0]],"3-5":[[["vac",1],["dryer",2]],[3,3,0]],"4-5":[[["carrier",1],["robo",2],["dryer",1]],[3,4,0]],"5-5":[[["tub",1],["dryer",2]],[2,5,1]],"6-5":[[["tub",1],["carrier",1],["vac",1]],[2,6,1]]},lo=n=>n<3?[1,n+1]:[2+Math.floor((n-3)/5),1+(n-3)%5],Uf=n=>{let[t,e]=lo(n),i=t+"-"+e;return U0[i]||(e===5&&t>6?U0["6-5"]:null)},Of=["2-1","3-1","4-1"],Lx=["2-3","3-3","4-3","5-3","6-3"],la=class{constructor(t={}){if(t.load){Object.assign(this,t.load),this.r=to(1),this.r.set(this.rs);return}this.v=1,this.seed=t.seed??Math.random()*1e9|0,this.r=to(this.seed),this.level=t.level??1,this.round=0,this.uid=1,this.over=!1,this.pool={};for(let i of nn)this.pool[i.id]=Ix[i.c];let e=this.r.shuffle([...ea]);this.players=Array.from({length:8},(i,s)=>({i:s,ai:!(s===0&&t.human!==!1),clan:s?e[s-1]:null,n:s?oo[e[s-1]].n:t.name||"\u4F60",hp:100,gold:4,lv:2,xp:0,win:0,lose:0,units:[],items:[],augs:[],shop:[],lock:!1,free:0,place:0,last:[],tot:0,wins:0,style:this.r(),choose:[]})),t.cfg&&(this.players[0].cfg=t.cfg),this.players[0].ai&&(this.players[0].clan=this.r.pick(ea),this.players[0].n="\u96FB\u8166"),this.stat={bought:{},dmg:0},this.begin()}save(){this.rs=this.r.state();let{r:t,fights:e,...i}=this;return JSON.parse(JSON.stringify(i))}get me(){return this.players[0]}name(){return lo(this.round)}alive(){return this.players.filter(t=>t.hp>0)}begin(){let[t,e]=this.name(),i=t+"-"+e;for(let s of this.alive()){if(this.round>0){let r=this.income(s);s.gold+=s.ai?Math.round(r.sum*(s.cfg||oa[this.level]).pay):r.sum,this.addXp(s,2)}s.free=s.augs.includes("reroll5")?1:0,s.lock||this.roll(s),s.lock=!1,s.choose=[],Of.includes(i)&&s.choose.push({k:"aug",o:this.augOpts(s,Of.indexOf(i)),re:1}),Lx.includes(i)&&s.choose.push({k:"pick",o:this.pickOpts(s,t)})}this.pair(),this.phase="plan";for(let s of this.alive())s.ai&&N0(this,s)}income(t){let e=t.augs.includes("rich")?10:t.augs.includes("interest")?7:5,i=this.round<3?4:5,s=Math.min(e,Math.floor(t.gold/10)),r=Math.max(t.win,t.lose),a=r>=5?3:r>=4?2:r>=2?1:0;return t.augs.includes("streak")&&(a*=2),{base:i,it:s,sk:a,sum:i+s+a}}draw(t){let e=ao[t],i=this.r()*100,s=0;for(;s<4&&i>=e[s];)i-=e[s],s++;for(let r=0;r<5;r++){let a=eo[(s+5-r)%5],o=0;for(let c of a)o+=this.pool[c.id];if(!o||!e[(s+5-r)%5])continue;let l=this.r()*o;for(let c of a)if(l-=this.pool[c.id],l<0)return c.id}return null}roll(t){for(let e of t.shop)e&&this.pool[e]++;t.shop=[];for(let e=0;e<5;e++){let i=this.draw(t.lv);i&&this.pool[i]--,t.shop.push(i)}}reroll(t){if(t.free>0)t.free--;else{if(t.gold<2)return!1;t.gold-=2}return this.roll(t),t.lock=!1,!0}buyXp(t){return t.gold<4||t.lv>=yn?!1:(t.gold-=4,this.addXp(t,4),!0)}addXp(t,e){if(!(t.lv>=yn)){for(t.xp+=e;t.lv<yn&&t.xp>=dr[t.lv];)t.xp-=dr[t.lv],t.lv++;t.lv>=yn&&(t.xp=0)}}cap(t){return t.lv+(t.augs.includes("plus1")?1:0)}board(t){return t.units.filter(e=>e.pos<on)}bench(t){return t.units.filter(e=>e.pos>=on)}at(t,e){return t.units.find(i=>i.pos===e)}slot(t){for(let e=on;e<on+Ff;e++)if(!this.at(t,e))return e;return-1}copies(t,e,i){return t.units.filter(s=>s.id===e&&s.star===i).length}price(t,e){return Ft[t].c*3**(e-1)}canBuy(t,e){let i=t.shop[e];return!!i&&t.gold>=Ft[i].c&&(this.slot(t)>=0||this.copies(t,i,1)>=2)}buy(t,e){if(!this.canBuy(t,e))return null;let i=t.shop[e];return t.shop[e]=null,t.gold-=Ft[i].c,t.ai||(this.stat.bought[i]=(this.stat.bought[i]||0)+1),this.give(t,i,1)}give(t,e,i=1,s=[]){let r=this.slot(t),a={uid:this.uid++,id:e,star:i,items:s,pos:r<0?99:r};t.units.push(a);let o=[],l=a;for(let c=i;c<3;c++){let h=t.units.filter(p=>p.id===e&&p.star===c);if(h.length<3)break;h.sort((p,v)=>(p.pos>=on)-(v.pos>=on)||v.items.length-p.items.length||p.uid-v.uid);let[f,...d]=h.slice(0,3);o.push({keep:f.uid,from:d.map(p=>({uid:p.uid,pos:p.pos})),star:c+1});let u=d.flatMap(p=>p.items);t.units=t.units.filter(p=>!d.includes(p)),f.star=c+1;for(let p of u)this.equip(t,p,f,!0)||t.items.push(p);l=f}if(a.pos===99&&t.units.includes(a)){let c=this.slot(t);if(c>=0)a.pos=c;else return t.units=t.units.filter(h=>h!==a),t.gold+=this.price(e,i),this.pool[e]+=3**(i-1),{u:null,merges:o,sold:!0}}return{u:l,merges:o}}sell(t,e){let i=t.units.find(r=>r.uid===e);if(!i)return 0;t.units=t.units.filter(r=>r!==i);let s=this.price(i.id,i.star)-(i.star>1&&Ft[i.id].c>1?1:0);t.gold+=s,this.pool[i.id]+=3**(i.star-1);for(let r of i.items)t.items.push(r);return s}move(t,e,i){let s=t.units.find(o=>o.uid===e);if(!s||s.pos===i)return!1;let r=this.at(t,i);if(i<on&&s.pos>=on&&!r&&this.board(t).length>=this.cap(t))return!1;let a=s.pos;return s.pos=i,r&&(r.pos=a),!0}canEquip(t,e){if(t==="HH")return e.items.length===0;if(e.items.includes("HH"))return!1;if(t.startsWith("badge_")){let i=t.slice(6),s=Ft[e.id];if(s.o===i||s.h===i||e.items.includes(t))return!1}if(Xe(t)){let i=e.items.findIndex(Xe);if(i>=0)return sn(t,e.items[i])!=="HH"||e.items.length===1}return e.items.length<3}equip(t,e,i,s){if(!this.canEquip(e,i))return null;if(!s){let r=t.items.indexOf(e);if(r<0)return null;t.items.splice(r,1)}if(Xe(e)){let r=i.items.findIndex(Xe);if(r>=0){let a=sn(e,i.items[r]);return i.items.splice(r,1,a),i.items.sort((o,l)=>Xe(o)-Xe(l)),a}}return i.items.push(e),i.items.sort((r,a)=>Xe(r)-Xe(a)),e}strip(t,e){let i=t.units.find(s=>s.uid===e);return!i||!i.items.length||t.gold<2?!1:(t.gold-=2,t.items.push(...i.items),i.items=[],!0)}part(){return this.r.pick(Un)}augOpts(t,e){let i=e===0?this.r()<.5?1:2:e===1?this.r()<.35?1:this.r()<.8?2:3:this.r()<.55?2:3,s=[],r=this.traits(t).filter(o=>$t[o.k]);if(i===2&&r.length&&this.r()<.6){let o=r[this.r.int(Math.min(3,r.length))].k;s.push("b_"+o)}let a=this.r.shuffle(Gc.filter(o=>o.t===i&&!t.augs.includes(o.id)).map(o=>o.id));for(;s.length<3&&a.length;)s.push(a.pop());return this.r.shuffle(s)}aug(t){return t.startsWith("b_")?C0(t.slice(2),$t[t.slice(2)].n):P0[t]}pickOpts(t,e){let i=Math.min(5,e),s=new Set;for(;s.size<3;)s.add(this.r.pick(eo[Math.max(0,Math.min(4,i-1-(this.r()<.35?1:0)))]).id);let r=this.r.shuffle([...Un]);return[...s].map((a,o)=>({id:a,item:r[o]}))}rechoose(t){let e=t.choose[0];if(!e||!e.re||e.k!=="aug")return!1;e.re--;let i=e.o,s=Of.indexOf(this.name().join("-")),r=this.aug(i[0]).t,a=this.r.shuffle(Gc.filter(o=>o.t===r&&!i.includes(o.id)&&!t.augs.includes(o.id)).map(o=>o.id));return e.o=a.slice(0,3),!0}choose(t,e){let i=t.choose.shift();if(!i)return null;let s={items:[],units:[],gold:0},r=c=>{t.items.push(c),s.items.push(c)},a=(c,h=1,f=[])=>{let d=this.give(t,c,h,f);this.pool[c]=Math.max(0,this.pool[c]-3**(h-1)),s.units.push({id:c,...d})};if(i.k==="pick"){let c=i.o[e];return a(c.id,1),r(c.item),{...s,k:"pick"}}if(i.k==="item")return r(i.o[e]),{...s,k:"item"};let o=i.o[e],l=this.aug(o);if(t.augs.push(o),l.gold&&(t.gold+=l.gold,s.gold=l.gold),l.xp&&this.addXp(t,l.xp),l.parts)for(let c=0;c<l.parts;c++)r(this.part());if(l.level&&t.lv<yn&&(t.lv++,t.xp=0),l.home&&(t.hp=Math.min(100,t.hp+l.home)),l.star2)for(let c of this.r.shuffle([...eo[0]]).slice(0,l.star2))a(c.id,2);if(l.give&&a(this.r.pick(eo[l.give[0]-1]).id,l.give[1]),l.badge){r("badge_"+l.badge);let c=nn.filter(h=>(h.o===l.badge||h.h===l.badge)&&h.c<=3);a(this.r.pick(c).id,1)}if(l.pickFull)for(let c=0;c<(l.twice?2:1);c++)t.choose.unshift({k:"item",o:this.r.shuffle([...Os]).slice(0,l.pickFull)});return l.id,{...s,k:"aug",id:o}}traits(t){return ia(this.board(t),Ft)}pair(){let t=Uf(this.round),e=this.alive();if(this.pairs=[],t){for(let r of e)this.pairs.push({a:r.i,b:-1});return}let i=null,s=1e9;for(let r=0;r<30;r++){let a=this.r.shuffle(e.map(c=>c.i)),o=[],l=0;for(;a.length>1;){let c=a.pop(),h=a.pop();o.push({a:c,b:h});let f=this.players[c].last,d=f.length;f[d-1]===h&&(l+=10),f[d-2]===h&&(l+=3),e.length>4&&f[d-3]===h&&(l+=1)}if(a.length){let c=a[0],h=e.filter(d=>d.i!==c),f=this.r.pick(h);o.push({a:c,b:f.i,ghost:!0}),this.players[c].wasGhost&&(l+=2)}if(l<s&&(s=l,i=o,!l))break}for(let r of i)r.b===0&&!r.ghost&&([r.a,r.b]=[r.b,r.a]);this.pairs=i;for(let r of i)this.players[r.a].last.push(r.b),this.players[r.a].wasGhost=!!r.ghost,r.ghost||(this.players[r.b].last.push(r.a),this.players[r.b].wasGhost=!1)}foeOf(t){let e=this.pairs.find(i=>i.a===t||!i.ghost&&i.b===t);return e?e.a===t?e.b:e.a:-1}side(t){let e=this.name()[0],i=t.ai?(t.cfg||oa[this.level]).str:1;return{stage:e,augs:t.augs,units:this.board(t).map(s=>({uid:s.uid,id:s.id,star:s.star,items:[...s.items],hex:s.pos,pow:i}))}}wildSide(){let[t]=this.name(),e=Uf(this.round)[0],i=t>6?1+(t-6)*.5:1,s=[],r={1:[8,9,7,10,14,15],3:[20,21,19,22]},a=new Set;for(let[o,l]of e)for(let c=0;c<l;c++){let h=["dryer","tub"].includes(o),f=["vac","carrier","tub"].includes(o),d=f?[14,15,13]:h?r[3]:r[1],u=d.find(p=>!a.has(p));a.add(u),s.push({uid:-1-s.length,id:o,star:1,hex:u,pow:i,items:[]})}return{stage:t,augs:[],units:s,traits:[]}}fight(t=!1){this.phase="battle",this.fights=[];for(let e of this.pairs){let i=this.players[e.a],s=this.r()*1e9|0,r=[this.side(i),e.b<0?this.wildSide():this.side(this.players[e.b])],a=!i.ai&&!t,o=new vs({seed:s,sides:r,quiet:!a}),l={a:e.a,foe:e.b,ghost:e.ghost,bt:o,mine:a};this.fights.push(l),a||o.run()}return this.fights.find(e=>e.mine)}settle(){let[t]=this.name(),e=Uf(this.round),i=this.fights.map(o=>this.score(o,o.bt,t,e));this.fights=[];for(let o of this.players)o.hp<=0&&!o.place&&(o.dead=!0);let s=this.players.filter(o=>o.dead&&!o.place).sort((o,l)=>o.hp-l.hp),r=this.players.filter(o=>!o.place).length;for(let o of s){o.place=r--;for(let l of o.units)this.pool[l.id]+=3**(l.star-1);for(let l of o.shop)l&&this.pool[l]++;o.shop=[],o.grave=o.units,o.units=[],o.hp=0}let a=this.alive();return a.length<2&&(a[0]&&(a[0].place=1),this.over=!0),this.me.place&&!this.me.ai&&(this.over=!0),i}next(){this.over&&this.alive().length<=1||(this.round++,this.begin())}};la.prototype.score=function(n,t,e,i){let s=this.players[n.a],r={a:n.a,b:n.foe,win:t.win,stats:t.stats(),coins:t.coins,t:t.t},a=(h,f)=>{h.gold+=t.coins[f],h.augs.includes("gold2")&&(h.gold+=t.win===f?6:4)};if(a(s,0),i){r.b=-1;let h={parts:[],gold:0,full:[]},[f,d,u]=i[1],p=t.win===0,v=p?f:Math.max(1,f-1);for(let g=0;g<v;g++)h.parts.push(this.part());for(let g=0;g<u;g++)h.full.push(this.r.pick(Os.filter(m=>m!=="HH")));if(h.gold=p?d:0,s.items.push(...h.parts,...h.full),s.gold+=h.gold,r.drop=h,!p){let g=Math.min(12,2+e);s.hp-=g,r.hurt=g}return r}let o=this.players[n.foe],l=(h,f)=>{let d=t.units.filter(p=>p.alive&&p.team!==f&&!p.def.fish),u=F0[Math.min(8,e)]+d.reduce((p,v)=>p+1+(v.star===3?1:0)+(v.def.c>=4?1:0),0);return t.win<0&&(u=Math.ceil(F0[Math.min(8,e)]/2)+2),h.augs.includes("home10")&&(u=Math.max(1,u-2)),h.hp-=u,h.win=0,h.lose++,u},c=h=>{h.win++,h.lose=0,h.gold+=1,h.wins++};return t.win===0?(c(s),n.ghost||(a(o,1),r.hurtB=l(o,1))):t.win===1?(r.hurt=l(s,0),n.ghost||(a(o,1),c(o))):(r.hurt=l(s,0),n.ghost||(r.hurtB=l(o,1))),r.ghost=!!n.ghost,r};var zf={"jipai.m":[250,390],"jipai.c":[710,490],"heilun.m":[1270,591],"heilun.c":[1931,878],"zhennai.m":[2879,870],"zhennai.c":[3819,752],"mianhua.m":[4642,526],"mianhua.c":[5238,739],"digua.m":[6047,880],"digua.c":[6997,570],"daju.m":[7637,1634],"daju.c":[9342,2006],"pingan.m":[11417,842],"pingan.c":[12330,790],"luogu.m":[13190,830],"luogu.c":[14090,680],"qiantong.m":[14840,690],"qiantong.c":[15600,910],"xingshi.m":[16580,700],"xingshi.c":[17350,1096],"menshen.m":[18516,1110],"menshen.c":[19696,1460],"hongxian.m":[21226,818],"hongxian.c":[22114,1085],"touyu.m":[23269,270],"touyu.c":[23609,316],"xiaojuan.m":[23995,460],"xiaojuan.c":[24525,428],"langhua.m":[25023,780],"langhua.c":[25873,817],"jiusheng.m":[26760,484],"jiusheng.c":[27314,400],"dengta.m":[27784,1390],"dengta.c":[29244,1120],"chuanzhang.m":[30434,920],"chuanzhang.c":[31425,1143],"shaoye.m":[32638,548],"shaoye.c":[33256,716],"guanjia.m":[34042,895],"guanjia.c":[35007,590],"gongjue.m":[35667,1118],"gongjue.c":[36854,1074],"furen.m":[37999,930],"furen.c":[38999,770],"buou.m":[39839,958],"buou.c":[40867,859],"zhaocai.m":[41796,670],"zhaocai.c":[42536,954],"cainiao.m":[43560,606],"cainiao.c":[44235,509],"huofu.m":[44815,622],"huofu.c":[45507,612],"haobing.m":[46188,514],"haobing.c":[46772,1060],"chihou.m":[47902,780],"chihou.c":[48752,750],"paozhang.m":[49572,823],"paozhang.c":[50466,1210],"lianzhang.m":[51746,1463],"lianzhang.c":[53279,1579],"shutong.m":[54928,530],"shutong.c":[55528,660],"moshui.m":[56258,740],"moshui.c":[57068,390],"keshui.m":[57528,696],"keshui.c":[58294,929],"zhentan.m":[59292,630],"zhentan.c":[59992,830],"shiren.m":[60892,625],"shiren.c":[61587,1792],"jiuming.m":[63449,870],"jiuming.c":[64389,872],"caicha.m":[65331,580],"caicha.c":[65981,548],"xianggu.m":[66599,640],"xianggu.c":[67309,790],"zhusun.m":[68169,642],"zhusun.c":[68882,940],"asen.m":[69892,1214],"asen.c":[71176,2122],"shihu.m":[73368,870],"shihu.c":[74308,790],"yunbao.m":[75168,950],"yunbao.c":[76188,710],hiss0:[76968,900],hiss1:[77938,770],hiss2:[78778,850],hiss3:[79698,900],hiss4:[80668,460],hiss5:[81198,520],growl0:[81788,1482],growl1:[83340,1280],growl2:[84690,1455],yowl0:[86214,1e3],yowl1:[87284,1130],yowl2:[88484,1040],yowl3:[89594,910],trill0:[90574,340],trill1:[90984,320],trill2:[91374,350],trill3:[91794,310],trill4:[92174,280],trill5:[92524,550],box0:[93144,600],box1:[93814,600],box2:[94484,600],cricket:[95154,4080],purr:[99304,4120]};var pt,_s,Vs,Hs,pr,fo,Wc,Mn={},Sn={s:.8,m:.5,v:.8},ca=0,ha=null,as=(n,t)=>n+Math.random()*(t-n),Oi=()=>pt.currentTime;function qc(){if(pt){pt.state!=="running"&&pt.resume().catch(()=>{});return}let n=globalThis.AudioContext||globalThis.webkitAudioContext;if(!n)return;pt=new n({latencyHint:"interactive"}),_s=pt.createDynamicsCompressor(),_s.threshold.value=-14,_s.ratio.value=5,_s.connect(pt.destination),Vs=pt.createGain(),Hs=pt.createGain(),Vs.connect(_s),Hs.connect(_s),fo=pt.createConvolver();let t=pt.sampleRate*1.5|0,e=pt.createBuffer(2,t,pt.sampleRate);for(let c=0;c<2;c++){let h=e.getChannelData(c);for(let f=0;f<t;f++)h[f]=(Math.random()*2-1)*(1-f/t)**3.2}fo.buffer=e;let i=pt.createGain();i.gain.value=.35,fo.connect(i),i.connect(Hs),pr=pt.createGain(),pr.connect(_s);let s=pt.createConvolver(),r=pt.sampleRate*.55|0,a=pt.createBuffer(2,r,pt.sampleRate),o=pt.createGain();for(let c=0;c<2;c++){let h=a.getChannelData(c),f=0;for(let d=0;d<r;d++)f+=(Math.random()*2-1-f)*.45,h[d]=f*(1-d/r)**2.6}s.buffer=a,o.gain.value=.22,pr.connect(s),s.connect(o),o.connect(_s),Wc=pt.createBuffer(1,pt.sampleRate,pt.sampleRate);let l=Wc.getChannelData(0);for(let c=0;c<l.length;c++)l[c]=Math.random()*2-1;Hf(),pt.resume().catch(()=>{}),po.start()}function Hf(n){n&&Object.assign(Sn,n),pt&&(Vs.gain.setTargetAtTime(Sn.s*.75,Oi(),.03),pr.gain.setTargetAtTime(Sn.v*Nx,Oi(),.03),Hs.gain.setTargetAtTime(Sn.m*.9,Oi(),.1))}var O0=n=>{pt&&(n?pt.suspend().catch(()=>{}):pt.resume().catch(()=>{}))};function Pt(n,t,e={}){let i=Oi()+(e.w||0),s=pt.createOscillator(),r=pt.createGain();if(s.type=e.y||"sine",s.frequency.setValueAtTime(n,i),e.to&&s.frequency.exponentialRampToValueAtTime(Math.max(20,e.to),i+(e.gt||t)),e.vib){let a=pt.createOscillator(),o=pt.createGain();a.frequency.value=e.vib[0],o.gain.value=e.vib[1],a.connect(o),o.connect(s.frequency),a.start(i),a.stop(i+t+.05)}r.gain.setValueAtTime(1e-4,i),r.gain.linearRampToValueAtTime(e.v??.3,i+(e.a??.004)),r.gain.exponentialRampToValueAtTime(8e-4,i+t),s.connect(r),r.connect(e.to_||ha||Vs),s.start(i),s.stop(i+t+.03),ca++,s.onended=()=>{ca--,r.disconnect()}}function Nt(n,t,e={}){let i=Oi()+(e.w||0),s=pt.createBufferSource(),r=pt.createBiquadFilter(),a=pt.createGain();s.buffer=Wc,s.loop=!0,r.type=e.y||"bandpass",r.Q.value=e.q??1,r.frequency.setValueAtTime(n,i),e.to&&r.frequency.exponentialRampToValueAtTime(e.to,i+t),a.gain.setValueAtTime(1e-4,i),a.gain.linearRampToValueAtTime(e.v??.3,i+(e.a??.003)),a.gain.exponentialRampToValueAtTime(8e-4,i+t),s.connect(r),r.connect(a),a.connect(e.to_||ha||Vs),s.start(i,Math.random()*.8),s.stop(i+t+.03),ca++,s.onended=()=>{ca--,a.disconnect()}}function kx(n=1,t=.42,e=.3,i=0){if(!pt||pt.state!=="running")return;let s=Oi(),r=430*n,a=pt.createOscillator(),o=pt.createOscillator(),l=pt.createGain();a.type="sawtooth",o.type="triangle";let c=i>0?1.5:1.28;for(let h of[a,o])h.frequency.setValueAtTime(r*.92,s),h.frequency.linearRampToValueAtTime(r*c,s+t*.32),h.frequency.linearRampToValueAtTime(r*(i<0?.62:.84),s+t);l.gain.setValueAtTime(1e-4,s),l.gain.linearRampToValueAtTime(e,s+t*.16),l.gain.setValueAtTime(e,s+t*.55),l.gain.exponentialRampToValueAtTime(8e-4,s+t);for(let[h,f,d,u,p]of[[330,920,430,7,1],[2250,1500,900,9,.75],[3100,2700,2400,8,.25]]){let v=pt.createBiquadFilter(),g=pt.createGain();v.type="bandpass",v.Q.value=u,v.frequency.setValueAtTime(h,s),v.frequency.linearRampToValueAtTime(f,s+t*.45),v.frequency.linearRampToValueAtTime(d,s+t),g.gain.value=p*2.2,a.connect(v),o.connect(v),v.connect(g),g.connect(l)}l.connect(pr),a.start(s),o.start(s),a.stop(s+t+.02),o.stop(s+t+.02),a.onended=()=>l.disconnect()}var Nx=.62,fa=null,Vf=0,Fx=null,co=null,ho=[];function z0(n){return Fx||=(async()=>{for(let t=0;t<4;t++)try{let e=await fetch(n);if(!e.ok)throw new Error(e.status);let i=await e.arrayBuffer(),s=globalThis.OfflineAudioContext||globalThis.webkitOfflineAudioContext,r=new s(1,4410,44100),a=await new Promise((h,f)=>{r.decodeAudioData(i,h,f)?.catch?.(f)}),o=a.getChannelData(0),l=a.sampleRate*.25|0,c=0;for(;c<l&&Math.abs(o[c])<.3;)c++;return Vf=c<l?c/a.sampleRate-50/1e3:0,fa=a,!0}catch{await new Promise(e=>setTimeout(e,1500*(t+1)))}return!1})()}function qi(n,t={}){let e=zf[n];if(!fa||!e)return 0;let i=Oi()+(t.w||0),s=t.r||1,r=Math.min(e[1]/1e3,t.cut||99),a=r/(t.to?(s+t.to)/2:s),o=t.v??1,l=pt.createBufferSource(),c=pt.createGain();l.buffer=fa,l.playbackRate.setValueAtTime(s,i),t.to&&l.playbackRate.linearRampToValueAtTime(t.to,i+a),c.gain.setValueAtTime(o,i),(t.cut||t.fade)&&(c.gain.setValueAtTime(o,i+a*.5),c.gain.linearRampToValueAtTime(1e-4,i+a*.98)),l.connect(c);let h=c;return t.x&&pt.createStereoPanner&&(h=pt.createStereoPanner(),h.pan.value=Math.max(-.6,Math.min(.6,t.x)),c.connect(h)),h.connect(t.bus||pr),l.start(i,Vf+e[0]/1e3,r),l.onended=()=>h.disconnect(),a}var Ux=new Set("jipai mianhua xiaojuan shaoye cainiao shutong caicha xianggu touyu".split(" ")),Ox=new Set("heilun daju menshen chuanzhang gongjue paozhang lianzhang keshui asen shihu yunbao".split(" ")),B0=n=>{let t=7;for(let e of n)t=(t*31+e.charCodeAt(0))%9973;return t},Gf=n=>Ux.has(n)?1.2:Ox.has(n)?.82:.93+B0(n)%15/100;function ys(n,t="m",e={}){if(!pt||pt.state!=="running"||Sn.v<.01)return 0;let i=Oi(),s=e.p?1:0;for(let d=ho.length-1;d>=0;d--)ho[d]<i&&ho.splice(d,1);if(e.f){if(ho.length>=(s?4:2)||i-(Mn.vo??-9)<(s?.14:.3))return 0}else if(i-(Mn.vt??-9)<.06)return 0;if(e.gap){if(i-(Mn["g"+t]??-9)<e.gap)return 0;Mn["g"+t]=i}if(Mn[e.f?"vo":"vt"]=i,!fa)return["m","c","ok","tr"].includes(t)&&kx(Gf(n)*(t==="tr"?1.25:1),t==="tr"?.2:.38,.17*(e.v??1),t==="ok"?1:0),.38;let r=B0(n),a=Gf(n),o=as(.965,1.04)*(e.r||1),l=e.v??1,c=e.x||0,h=e.w||0,f=0;return t==="m"?f=qi(n+".m",{r:o,v:l,x:c,w:h,fade:e.fade}):t==="c"?f=qi(n+".c",{r:o,v:l,x:c,w:h}):t==="tr"?f=qi("trill"+r%6,{r:a*o,v:l*.9,x:c,w:h}):t==="hi"?f=qi("hiss"+r%6,{r:Math.sqrt(a)*o,v:l*.85,x:c,w:h}):t==="gr"?f=qi("growl"+r%3,{r:a*o,v:l,x:c,w:h,fade:1}):t==="yo"?f=qi("yowl"+r%4,{r:Math.sqrt(a)*o,v:l,x:c,w:h}):t==="ow"?f=qi(n+".m",{r:1.24*o,cut:.2,v:l*.7,x:c,w:h}):t==="ko"?f=qi(n+".m",{r:.96*o,to:.7,v:l*.85,x:c,w:h,fade:1}):t==="ok"&&(qi("trill"+r%6,{r:a*o,v:l*.7,x:c,w:h}),f=.2+qi(n+".m",{r:1.06*o,v:l,x:c,w:h+.2})),ho.push(i+h+f),h+f}function uo(n,t="m",e={}){n.slice(0,e.n||4).forEach((i,s)=>setTimeout(()=>{Mn.vt=-9,ys(i,t,{v:.8-s*.1,x:(s&1?1:-1)*.15*s,...e})},(e.w||0)*1e3+s*170+Math.random()*90))}function Wf(n,t=.9){if(!n){if(co){let{s:a,g:o}=co,l=Oi();co=null,o.gain.cancelScheduledValues(l),o.gain.setTargetAtTime(0,l,.16),a.stop(l+1)}return}if(co||!fa||!pt||pt.state!=="running")return;let e=zf.purr,i=pt.createBufferSource(),s=pt.createGain(),r=Oi();i.buffer=fa,i.loop=!0,i.loopStart=Vf+e[0]/1e3,i.loopEnd=i.loopStart+e[1]/1e3,i.playbackRate.value=.8+Gf(n)*.24,s.gain.setValueAtTime(0,r),s.gain.linearRampToValueAtTime(t,r+.3),i.connect(s),s.connect(pr),i.start(r,i.loopStart+Math.random()*1.5),i.onended=()=>s.disconnect(),co={s:i,g:s}}function zx(n=.3){pt?.state==="running"&&Sn.s>.01&&qi("cricket",{v:n*Sn.s,x:as(-.5,.5),r:as(.95,1.06),bus:_s})}var hi=(n,t,e,i)=>n.forEach((s,r)=>Pt(s,e,{...i,w:r*t+(i?.w||0)})),Bf={cricket(){zx(.26)},tap(){Pt(900,.05,{v:.12,to:1300})},back(){Pt(700,.06,{v:.1,to:480})},no(){Pt(220,.12,{v:.16,y:"square",to:170})},buy(){Nt(900,.09,{v:.35,q:.8}),Pt(180,.1,{v:.3,to:90}),hi([1046,1568],.05,.14,{v:.14,y:"triangle",w:.03})},sell(){hi([1318,988,784],.06,.15,{v:.15,y:"triangle"}),Nt(3e3,.1,{v:.1})},roll(){for(let n=0;n<5;n++)Nt(700+n*120,.07,{v:.25,w:n*.035,q:1})},levelup(){hi([523,659,784,1046],.07,.3,{v:.16,y:"triangle"}),Nt(5e3,.4,{v:.05,y:"highpass"})},equip(){Pt(520,.08,{v:.2,y:"triangle"}),Pt(1040,.16,{v:.16,w:.06,y:"triangle"}),Nt(4e3,.06,{v:.14})},combine(){hi([659,880,1318],.06,.25,{v:.17,y:"triangle"}),Nt(6e3,.3,{v:.08,y:"highpass"})},pick(){Pt(420,.09,{v:.16,to:760})},drop(){Pt(300,.08,{v:.24,to:130}),Nt(500,.05,{v:.2})},battle(){Pt(70,.7,{v:.6,to:42}),Nt(300,.5,{v:.35,to:120});for(let n=0;n<6;n++)Pt(150,.12,{v:.35,to:80,w:.22+n*.085}),Nt(1800,.04,{v:.14,w:.22+n*.085});Pt(660,.9,{v:.12,w:.74,vib:[6,9],y:"triangle"}),Pt(990,.9,{v:.08,w:.74,y:"triangle"})},win(){hi([523,659,784,1046,1318],.09,.4,{v:.17,y:"triangle"}),hi([262,392],.18,.5,{v:.2})},lose(){hi([440,392,330,247],.14,.4,{v:.16,y:"triangle"})},champ(){for(let n=0;n<3;n++)hi([523,659,784,1046,1318,1568],.08,.5,{v:.14,y:"triangle",w:n*.5});for(let n=0;n<8;n++)Nt(as(2e3,6e3),.3,{v:.12,w:n*.18})},hit(){Nt(1500,.05,{v:.16,to:700}),Pt(210,.05,{v:.14,to:120})},crit(){Nt(2400,.09,{v:.26,to:800}),Pt(320,.1,{v:.24,to:90,y:"square"})},shoot(){Pt(620,.07,{v:.07,to:320})},shoot2(){Pt(880,.1,{v:.06,to:1400})},jump(){Pt(260,.14,{v:.1,to:620})},swipe(){Nt(2600,.1,{v:.2,to:900})},slash(){Nt(3800,.08,{v:.2,to:1200,q:2})},claw(){for(let n=0;n<3;n++)Nt(3200-n*500,.09,{v:.24,w:n*.025,to:900,q:2});Pt(120,.16,{v:.35,to:55})},box(){Pt(150,.13,{v:.55,to:58}),Nt(420,.13,{v:.5,q:.7,to:160}),Nt(1600,.05,{v:.16,w:.05}),qi("box"+(Math.random()*3|0),{v:.8,bus:Vs})},poof(){Nt(900,.18,{v:.2,to:300,q:.6})},pop(){Pt(700,.05,{v:.12,to:1100})},boing(){Pt(190,.18,{v:.2,to:420,vib:[28,40]})},fall(){Pt(1200,.55,{v:.1,to:260})},slam(){Pt(95,.5,{v:.9,to:32}),Nt(240,.4,{v:.7,to:70,q:.5}),Nt(1400,.12,{v:.25})},boom(){Pt(110,.38,{v:.6,to:36}),Nt(500,.35,{v:.5,to:90,q:.5})},thump(){Pt(150,.14,{v:.4,to:60}),Nt(700,.06,{v:.2})},rumble(){Pt(62,.6,{v:.5,to:45,vib:[18,8]}),Nt(200,.5,{v:.4,to:420})},splash(){Nt(900,.32,{v:.34,to:2400,q:.6}),Nt(400,.2,{v:.2,to:200})},squirt(){Nt(1800,.25,{v:.28,to:600,q:1.5}),Pt(300,.16,{v:.1,to:130})},wave(){Nt(500,.7,{v:.36,to:1800,q:.5,a:.15})},bubble(){for(let n=0;n<5;n++)Pt(as(300,700),.07,{v:.1,to:as(700,1200),w:n*.06})},sizzle(){Nt(5200,.4,{v:.14,y:"highpass"})},spray(){Nt(5200,.35,{v:.16,a:.04})},buoy(){Pt(330,.12,{v:.2,to:500}),Nt(900,.16,{v:.16,w:.04})},gong(){for(let[n,t]of[[196,.34],[293,.18],[466,.12],[689,.09],[1040,.05]])Pt(n,1.5,{v:t,to:n*.985,vib:[5,n*.006]});Nt(2600,.1,{v:.14})},clang(){for(let n of[620,933,1480,2210])Pt(n,.3,{v:.09,y:"triangle"});Nt(3e3,.05,{v:.2})},door(){Pt(85,.35,{v:.6,to:48}),Nt(300,.25,{v:.45,to:120});for(let n of[520,790])Pt(n,.5,{v:.07,w:.03,y:"triangle"})},glass(){for(let n=0;n<7;n++)Pt(as(2200,5200),as(.08,.22),{v:.08,w:as(0,.08),y:"triangle"});Nt(6e3,.14,{v:.2,y:"highpass"})},knife(){Pt(3100,.1,{v:.1,to:2500,y:"triangle"}),Nt(5200,.05,{v:.15})},can(){Pt(900,.12,{v:.16,to:620,y:"square"}),Nt(2400,.07,{v:.2})},coin(){Pt(1760,.1,{v:.07,y:"triangle"}),Pt(2637,.16,{v:.06,w:.03,y:"triangle"})},fish(){hi([988,1318],.07,.22,{v:.16,y:"triangle"})},shield(){Pt(440,.25,{v:.12,to:660,y:"triangle"}),Pt(660,.3,{v:.08,w:.05,y:"triangle"})},bless(){hi([784,988,1175,1568],.06,.4,{v:.09})},soft(){hi([880,1108,1318],.05,.25,{v:.09})},charm(){hi([659,880,1108,1318],.08,.35,{v:.1,vib:[7,12]})},lucky(){hi([784,1046,1318,1568,2093],.06,.3,{v:.11,y:"triangle"})},shakebox(){for(let n=0;n<5;n++)Nt(2400,.03,{v:.22,w:n*.05,q:3})},string(){hi([523,622,784,932],.05,.5,{v:.1,y:"sawtooth"})},drum(){Pt(180,.2,{v:.5,to:75}),Nt(900,.05,{v:.2})},firework(){Pt(500,.25,{v:.1,to:1600}),Nt(3e3,.4,{v:.2,w:.2,to:900})},bugle(){[392,523,659,523,784].forEach((n,t)=>Pt(n,.16,{v:.12,y:"sawtooth",w:t*.1}))},beam(){Pt(1400,.5,{v:.1,to:700,y:"sawtooth"}),Pt(2100,.5,{v:.07,to:1050}),Nt(4200,.4,{v:.1})},flash(){Nt(3e3,.35,{v:.5,to:500,q:.4}),Pt(2600,.7,{v:.06})},whoosh(){Nt(700,.35,{v:.28,to:2200,q:1,a:.1})},zap(){Pt(1800,.09,{v:.12,to:300,y:"sawtooth"}),Nt(5e3,.07,{v:.16})},power(){Pt(200,.35,{v:.2,to:620,y:"sawtooth"})},paper(){Nt(4200,.07,{v:.13,q:.8})},leaf(){Nt(3200,.09,{v:.14,to:5200})},wind(){Nt(600,.9,{v:.26,to:1500,q:1.2,a:.2})},ghost(){Pt(520,.8,{v:.1,to:780,vib:[5,24]}),Pt(780,.8,{v:.06,to:390,vib:[6,20]})},soul(){Pt(900,.2,{v:.07,to:450})},snore(){qi("purr",{cut:1.5,r:.78,v:1})||Nt(180,.7,{v:.3,to:320,q:4,a:.25})},yawn(){qi("keshui.m",{r:.8,to:.7,v:.9,fade:1})},growl(){Pt(110,.5,{v:.2,y:"sawtooth",vib:[26,16]}),Nt(500,.4,{v:.12})},clue(){hi([1318,1760],.08,.2,{v:.12,y:"triangle"})},swat(){Nt(1800,.06,{v:.3,to:500}),Pt(240,.1,{v:.25,to:100})},scare(){Pt(300,.2,{v:.25,to:1100,y:"square"})},motor(){Pt(95,.8,{v:.2,to:150,y:"sawtooth"}),Nt(900,.8,{v:.16,q:.6,a:.1})},revive(){hi([392,523,659,784,1046],.07,.5,{v:.12,vib:[5,8]})},star2(){hi([659,784,988,1318],.07,.35,{v:.15,y:"triangle"}),Nt(6e3,.4,{v:.07,y:"highpass"})},star3(){hi([523,659,784,1046,1318,1568,2093],.075,.7,{v:.15,y:"triangle"}),Pt(130,.9,{v:.35,to:65}),Nt(6e3,.9,{v:.1,y:"highpass"})},tick(){Pt(1200,.03,{v:.1})}},Bx={hit:45,shoot:50,shoot2:50,coin:40,crit:60,pearl:40,slash:50,paper:45,soul:45};function Dt(n,t){if(!pt||pt.state!=="running"||Sn.s<.01)return;let e=performance.now();if(!(e-(Mn[n]||-999)<(Bx[n]??70)||ca>46)&&(Mn[n]=e,!!Bf[n]))if(t?.v){let i=ha=pt.createGain();i.gain.value=t.v,i.connect(Vs),Bf[n](),ha=null,setTimeout(()=>i.disconnect(),3e3)}else Bf[n]()}var Gx={jipai:{k:"n 4200 1800 .05 .26|n 2600 900 .05 .18 .03|s 200 90 .06 .2"},heilun:{k:"s 130 55 .17 .4|n 700 200 .09 .26|h 5200 0 .14 .05 .04"},zhennai:{l:"s 520 1100 .05 .15|n 1800 700 .05 .09",k:"s 340 180 .06 .18|n 900 300 .05 .14"},mianhua:{l:"n 1200 3200 .12 .15",k:"s 420 260 .1 .16|n 2200 700 .1 .12"},digua:{l:"s 240 480 .08 .2|n 900 300 .04 .13",k:"s 300 120 .08 .24|n 1500 500 .04 .14"},daju:{k:"s 95 42 .24 .55|n 320 110 .16 .36"},pingan:{l:"t 1175 0 .22 .08|t 1568 0 .26 .06 .04",k:"t 880 0 .16 .1|n 3200 1400 .05 .12"},luogu:{l:"s 392 388 .5 .13|s 784 776 .35 .06|n 2600 0 .03 .13",k:"s 587 580 .3 .1|n 1600 600 .04 .12"},qiantong:{k:"n 3400 0 .02 .2|n 3000 0 .02 .18 .05|n 3600 0 .02 .18 .1|t 900 500 .04 .14"},xingshi:{k:"s 180 75 .16 .38|n 900 400 .05 .18|t 2400 0 .1 .04 .02"},menshen:{k:"s 120 62 .2 .4|t 520 0 .25 .05|t 790 0 .22 .04|n 500 200 .08 .22"},hongxian:{l:"n 1500 4200 .13 .13",k:"w 622 0 .22 .05|w 932 0 .2 .035 .02|n 2600 1200 .03 .12"},touyu:{k:"n 3000 1000 .06 .24|s 620 1300 .07 .1 .03"},xiaojuan:{l:"n 1600 500 .12 .2|s 260 120 .08 .11",k:"n 900 2200 .08 .22|s 200 90 .06 .15"},langhua:{k:"n 700 2600 .22 .3|s 160 70 .1 .22"},jiusheng:{l:"n 600 1500 .14 .13",k:"s 330 520 .1 .22|n 900 400 .08 .13"},dengta:{l:"t 1760 1320 .16 .08|t 2637 0 .12 .05",k:"t 1320 0 .14 .09|h 6000 0 .05 .08"},chuanzhang:{k:"t 620 0 .22 .09|t 933 0 .2 .07|t 1480 0 .16 .05|s 110 50 .18 .4|n 1800 600 .05 .18"},shaoye:{k:"t 2600 0 .12 .07|t 3400 0 .1 .06 .02|t 4300 0 .08 .05 .04|h 6200 0 .08 .11|s 260 160 .05 .13"},guanjia:{k:"t 3100 2500 .09 .09|h 5200 0 .05 .15|s 420 200 .04 .14"},gongjue:{k:"n 2000 700 .05 .34|n 2400 900 .05 .26 .11|s 320 160 .05 .15"},furen:{l:"h 5200 0 .08 .15|h 5600 0 .08 .13 .1",k:"t 1480 0 .14 .07|h 6400 0 .08 .07"},buou:{l:"s 900 1500 .09 .12|n 2600 0 .02 .1",k:"t 1046 0 .14 .09|t 1318 0 .16 .08 .05"},zhaocai:{l:"t 2093 0 .09 .08|t 2637 0 .14 .07 .04",k:"t 1760 0 .1 .09|t 2637 0 .18 .07 .03|n 4200 0 .02 .1"},cainiao:{k:"t 780 0 .16 .11|t 1240 0 .12 .08|n 2400 900 .05 .22|s 190 90 .08 .24"},huofu:{k:"h 4800 0 .22 .13|t 560 0 .2 .09|s 170 80 .1 .27"},haobing:{l:"w 523 0 .11 .07|w 784 0 .16 .07 .07",k:"w 392 0 .1 .06|n 1500 600 .05 .16"},chihou:{k:"n 3200 5200 .08 .18|n 1800 700 .06 .2|s 180 80 .08 .22"},paozhang:{l:"s 150 48 .2 .45|n 600 140 .16 .36",k:"s 120 40 .24 .4|n 480 100 .2 .36"},lianzhang:{k:"n 3800 1200 .09 .3|t 2200 1500 .12 .07|s 200 90 .07 .2"},shutong:{l:"n 4200 0 .03 .14|n 4600 0 .03 .12 .05|n 3900 0 .04 .13 .1",k:"n 3600 1600 .05 .2|s 260 140 .04 .11"},moshui:{l:"n 2400 900 .14 .14",k:"n 800 300 .1 .24|s 300 110 .07 .15"},keshui:{k:"s 140 60 .16 .38|s 520 330 .2 .06 .04|n 400 150 .1 .22"},zhentan:{k:"q 330 0 .08 .06|q 494 0 .14 .06 .06|n 1800 600 .05 .2"},shiren:{l:"n 900 2600 .16 .12",k:"n 3800 1800 .05 .16|t 1568 0 .12 .06"},jiuming:{l:"s 440 900 .18 .11|s 660 1320 .16 .06",k:"s 900 380 .16 .11|h 4200 0 .06 .07"},caicha:{l:"n 3400 5600 .05 .13",k:"n 3600 1600 .05 .22|t 988 0 .08 .06"},xianggu:{l:"s 180 420 .1 .2|h 5200 0 .14 .08",k:"n 5200 2600 .14 .16|s 240 150 .06 .11"},zhusun:{k:"s 90 220 .12 .36|n 300 900 .12 .28|t 700 0 .05 .11"},asen:{k:"s 105 52 .2 .44|n 1200 300 .12 .32|t 420 0 .08 .09"},shihu:{k:"n 3400 1100 .07 .28|n 3000 900 .07 .28 .05|s 230 80 .1 .27|w 92 70 .14 .06"},yunbao:{k:"n 1400 4200 .1 .22|n 3200 900 .06 .25 .06|s 260 110 .08 .18"}},Hx={s:"sine",t:"triangle",q:"square",w:"sawtooth"};function G0(n,t="k",e={}){if(!pt||pt.state!=="running"||Sn.s<.01||ca>40)return;let i=performance.now(),s=Gx[n];if(!s?.[t]||i-(Mn.blow||-99)<26||i-(Mn["b"+n]||-99)<60)return;Mn.blow=Mn["b"+n]=i,typeof s[t]=="string"&&(s[t]=s[t].split("|").map(c=>c.split(" ").map((h,f)=>f?+h:h)));let r=pt.createGain(),a=as(.95,1.06);r.gain.value=(e.v??1)*(e.crit?1.35:1);let o=r;e.x&&pt.createStereoPanner&&(o=pt.createStereoPanner(),o.pan.value=e.x,r.connect(o)),o.connect(Vs),ha=r;let l=0;for(let[c,h,f,d,u,p=0]of s[t])l=Math.max(l,p+d),c==="n"||c==="h"?Nt(h*a,d,{v:u,w:p,to:f?f*a:0,y:c==="h"?"highpass":"bandpass",q:1.1}):Pt(h*a,d,{v:u,w:p,to:f?f*a:0,y:Hx[c]});e.crit&&(Pt(340*a,.1,{v:.16,to:90,y:"square"}),Nt(2600,.08,{v:.18,to:900})),ha=null,setTimeout(()=>o.disconnect(),(l+.4)*1e3)}var Vx=[0,2,4,7,9],ur=(n,t=261.63)=>t*2**((Vx[(n%5+5)%5]+12*Math.floor(n/5))/12),Wx=[5,,7,6,5,,3,,4,,5,3,2,,,,3,,5,4,3,,2,,1,,2,3,0,,,,],qx=[5,,7,8,9,,8,7,8,,7,5,6,,,,7,,5,4,5,,3,,2,,3,2,0,,,,],Xx=[8,,,7,5,,7,,9,,,8,7,,,,8,,7,5,4,,5,,3,,4,5,2,,,,],jx=[3,,4,5,7,,5,,8,,7,,5,,4,,3,,5,,2,,3,2,0,,,,,,,,],Kx=[Wx,qx,Xx,jx],Yx=[[0,3,2,3],[0,4,3,0],[3,2,4,3],[2,4,3,0]],po={on:!1,mode:"plan",lv:0,step:0,t:0,night:0,start(){this.on||!pt||(this.on=!0,this.t=Oi()+.15,this.step=0,this.timer=setInterval(()=>this.tick(),60))},set(n){this.mode=n},tick(){if(!pt||pt.state!=="running"||Sn.m<.01){pt&&(this.t=Math.max(this.t,Oi()+.1));return}for(this.t<Oi()-.5&&(this.t=Oi()+.1);this.t<Oi()+.18;){this.note(this.step,this.t);let n=this.mode==="fight"?116:92;this.t+=60/n/2,this.step++}this.lv+=((this.mode==="fight"?1:0)-this.lv)*.06},pluck(n,t,e,i=.9,s){let r=pt.createOscillator(),a=pt.createOscillator(),o=pt.createGain(),l=pt.createBiquadFilter();r.type="triangle",a.type="sawtooth",r.frequency.value=n,a.frequency.value=n*2.003;let c=pt.createGain();c.gain.value=.16,l.type="lowpass",l.frequency.setValueAtTime(n*7,t),l.frequency.exponentialRampToValueAtTime(n*1.6,t+i*.5),o.gain.setValueAtTime(1e-4,t),o.gain.linearRampToValueAtTime(e,t+.006),o.gain.exponentialRampToValueAtTime(8e-4,t+i),r.connect(l),a.connect(c),c.connect(l),l.connect(o),o.connect(Hs),o.connect(fo),r.start(t),a.start(t),r.stop(t+i),a.stop(t+i),r.onended=()=>o.disconnect()},flute(n,t,e,i){let s=pt.createOscillator(),r=pt.createOscillator(),a=pt.createGain(),o=pt.createGain();s.type="sine",s.frequency.setValueAtTime(n*.985,t),s.frequency.linearRampToValueAtTime(n,t+.05),r.frequency.value=5.2,a.gain.value=n*.008,r.connect(a),a.connect(s.frequency),o.gain.setValueAtTime(1e-4,t),o.gain.linearRampToValueAtTime(e,t+.06),o.gain.setValueAtTime(e,t+i*.7),o.gain.linearRampToValueAtTime(1e-4,t+i),s.connect(o),o.connect(Hs),o.connect(fo),s.start(t),r.start(t),s.stop(t+i+.02),r.stop(t+i+.02),s.onended=()=>o.disconnect()},drum(n,t,e,i,s){let r=pt.createOscillator(),a=pt.createGain();r.frequency.setValueAtTime(t,n),r.frequency.exponentialRampToValueAtTime(e,n+i),a.gain.setValueAtTime(s,n),a.gain.exponentialRampToValueAtTime(8e-4,n+i),r.connect(a),a.connect(Hs),r.start(n),r.stop(n+i+.02),r.onended=()=>a.disconnect()},hat(n,t,e,i){let s=pt.createBufferSource(),r=pt.createBiquadFilter(),a=pt.createGain();s.buffer=Wc,r.type="highpass",r.frequency.value=t,a.gain.setValueAtTime(i,n),a.gain.exponentialRampToValueAtTime(8e-4,n+e),s.connect(r),r.connect(a),a.connect(Hs),s.start(n,Math.random()*.8),s.stop(n+e+.02),s.onended=()=>a.disconnect()},note(n,t){let e=n/32|0,i=n%32,s=Kx[e%4],r=Yx[e%4],a=this.lv,o=e%16>11?293.66:261.63,l=s[i],c=r[i/8|0],h=e%8===7&&this.mode!=="fight";l!==void 0&&!h&&(this.pluck(ur(l,o),t,.2,1.1),e%4>=2&&this.flute(ur(l,o)*2,t,.035+a*.02,.42),a>.5&&Math.random()<.5&&this.pluck(ur(l,o)*2,t+.01,.06,.4)),i%8===0&&this.pluck(ur(c,o/4),t,.3,1.6),i%4===2&&this.pluck(ur(c+2,o/2),t,.075,.7),i%8===6&&this.pluck(ur(c+4,o/2),t,.06,.6),i%8===4&&this.drum(t,1150,980,.05,.05+a*.04),i%16===14&&this.drum(t,860,760,.05,.05),a>.15&&(i%4===0&&this.drum(t,130,46,.2,.42*a),i%8===4&&(this.hat(t,1600,.12,.16*a),this.drum(t,220,130,.12,.2*a)),this.hat(t,7e3,.04,(i&1?.035:.06)*a),i%16>12&&this.drum(t,300-i%16*8,110,.1,.16*a),i%4===2&&this.pluck(ur(c,o/4),t,.2*a,.3))}};var Xc=["","#b98549","#5f9a4c","#3f7fc0","#9a5fc0","#e8a520"];var jc=class{constructor(t){this.app=t,this.A=t.arena,this.w=t.world,this.view=0,this.speed=t.cfg.speed||1,this.build(),this.input()}get me(){return this.m.players[0]}build(){let t=(i,s="tap")=>r=>{Dt(s),i(r)},e=this.el=S("div#x",{id:"hud"});this.top=S("header",{id:"top"},S("div.bar",{},this.eRound=S("button.round",{onclick:t(()=>this.roundInfo()),"aria-label":"\u56DE\u5408\u8CC7\u8A0A"}),this.eHome=S("div.hp"),S("button.sq",{onclick:t(()=>this.app.settings()),"aria-label":"\u8A2D\u5B9A"},si("gear"))),this.ePl=S("div",{id:"players"})),this.eTr=S("div",{id:"traits"}),this.eIt=S("div",{id:"items"}),this.eGo=S("button.btn.red",{id:"go",onclick:()=>this.go()},S("b",{},"\u958B\u6230"),S("small")),this.eXp=S("button.btn.green.xp",{onclick:()=>this.buyXp(),"aria-label":"\u8CB7\u7D93\u9A57"}),this.eRoll=S("button.btn.blue.roll",{onclick:()=>this.reroll(),"aria-label":"\u63DB\u4E00\u6279\u8C93"}),this.eGold=S("div.gold"),this.eLock=S("button.sq.lock",{onclick:()=>{this.me.lock=!this.me.lock,Dt("tap"),this.shop(),this.save()},"aria-label":"\u9396\u4F4F\u5546\u5E97"}),this.eCards=S("div.cards"),this.eSell=S("div.sell",{},S("b",{},"\u9001\u990A"),S("span")),this.eShop=S("section",{id:"shop"},S("div.grille"),S("div.acts",{},this.eXp,this.eGold,this.eLock,this.eRoll),this.eCards,this.eSell),this.eSp=S("button.btn.blue",{onclick:()=>this.setSpeed(),"aria-label":"\u901F\u5EA6"}),this.eBar=S("div",{id:"fightbar"},this.eSp,this.eFoe=S("div.vs"),S("button.btn.blue",{onclick:t(()=>this.chart(!0)),"aria-label":"\u50B7\u5BB3\u7D71\u8A08"},si("chart")),S("button.btn.blue",{onclick:t(()=>this.skip()),"aria-label":"\u76F4\u63A5\u770B\u7D50\u679C"},si("fast"))),this.eScout=S("div",{id:"scout"}),this.ePanel=S("aside",{id:"panel"}),this.eChart=S("aside",{id:"chart"}),e.append(this.top,this.eTr,this.eIt,this.eGo,this.eShop,this.eBar,this.eScout,this.eChart,this.ePanel),ve("#app").append(e),e.hidden=!0}layout(){let t=innerWidth,e=innerHeight,i=t/e>1.05,s=this.el.hidden,r=this.state==="fight",a=document.body.classList,o=M=>M.getBoundingClientRect();if(a.toggle("wide",i),a.toggle("tiny",!i&&e<620),s){if(this.app.demo)return;let M=ve("#title .sub"),E=ve("#title .menu"),T=e*.3,b=e*.655;!i&&M&&E&&(T=o(M).bottom+12,b=o(E).top-10,b-T<110&&(T=e*.3,b=e*.655)),this.w.region(i?{x:t*.34,y:e*.16,w:t*.62,h:e*.68,bench:!1}:{x:6,y:T,w:t-12,h:b-T,bench:!1});return}let l=this.eShop.offsetHeight;this.el.style.setProperty("--sh",l+"px");let c=this.ePanel.classList.contains("on"),h=c?this.ePanel.offsetHeight+8:0,f=r&&this.chartOn?this.eChart.offsetHeight+8:0,d=this.view?this.eScout.offsetHeight+16:0,u=ve("#coach.on"),p=3,v=t-6,g,m;if(i){let M=e<520?130:200;p=M,v=c?Math.max(200,o(this.ePanel).left-M-14):t-M*2,g=e<520?44:58,m=r?e-76:d?e-d:e-l-4}else g=r?92+(parseFloat(getComputedStyle(this.top).paddingTop)||6)+12:o(this.top).bottom+30,m=r?e-Math.max(76+f,h):d?e-Math.max(d,h):Math.min(o(this.eGo).top,e-l-40)+4;let x=r&&ve("#modal.res > *");if(x){let M=o(x);i?(v-=M.right+8-p,p=M.right+8):g=M.bottom+26}u&&(g=Math.max(g,o(u).bottom+(i?24:34)));let A=Math.max(90,m-g);this.w.region({x:p,y:g,w:v,h:A,bench:!r})}guide(t){let e=this.m,i=this.me,s=o=>o?.getBoundingClientRect(),r=o=>o&&[o.left+o.width/2,o.top+o.height/2],a=o=>{let[l,c,h]=this.A.constructor.slot(o);return this.w.toScreen(l,c+.35,h)};if(this.state!=="plan"||this.view)return null;if(t==="#shop"){let o=s(ve(".card:not(.sold):not(.poor)",this.eCards));return o&&{r:o,a:r(o)}}if(t==="bench"){let o=e.bench(i)[0],l=o&&Ft[o.id].r>1,c=(l?[14,15,13,16,20,21]:[2,3,1,4,8,9]).find(h=>!e.at(i,h));return o&&{a:a(o.pos),b:a(c??2)}}if(t==="#go"){let o=s(this.eGo);return{r:o,a:r(o)}}if(t==="#items"){let o=s(ve(".it",this.eIt)),l=e.board(i)[0];return o&&{r:o,a:r(o),b:l&&a(l.pos)}}return{r:s(ve(t))}}start(t,e){this.m=e?new la({load:e}):new la({level:t}),this.el.hidden=!1,this.over=!1,this.view=0,this.tl=this.g0=this.h0=null,this.app.cfg.tut||=0,this.plan(!0)}quit(){document.body.classList.remove("scouting","fight"),this.el.hidden=!0,this.state="off",this.close(),this.A.endFight(),po.set("plan")}save(){try{localStorage.setItem("xmzq_save",JSON.stringify(this.m.save()))}catch{}}foe(){let t=this.m.foeOf(0);return t<0?null:this.m.players[t]}sky(){let[t,e]=this.m.name();return Math.min(5,t<=1?0:t-2+(e-1)/5+.3)}plan(t){this.state="plan",this.busy=!1,document.body.classList.remove("fight"),this.A.endFight(),this.view=0,document.body.classList.remove("scouting"),this.eScout.className="",this.eChart.className="",po.set("plan");let[e,i]=this.m.name(),s=this.foe();this.w.setSky(this.sky(),t),this.w.clan("me",s?s.clan:"foe"),this.sync(t?{quiet:!0}:{back:!0}),this.render(),this.layout(),this.save(),this.app.load(this.m.players.flatMap(r=>r.units.map(a=>a.id))),this.me.choose.length?setTimeout(()=>this.choose(),t?200:450):this.tut();for(let r of this.me.units)this.app.seen(r.id,r.star)}list(t=this.me){let e=t.units.map(i=>({key:(t===this.me?"m":"s"+t.i+"_")+i.uid,id:i.id,star:i.star,items:i.items,pos:i.pos,team:0}));if(t===this.me){let i=this.foe(),s=i?this.m.side(i):this.m.wildSide();this.foeSide=s,s.units.forEach((r,a)=>e.push({key:"f"+a,id:r.id,star:r.star,items:r.items,pos:r.hex,team:1}))}return e}sync(t){let e=this.m.players[this.view];this.A.sync(this.list(e),t)}async go(){if(this.state!=="plan"||this.busy)return;if(this.view&&this.scout(0),this.me.choose.length){this.choose();return}let t=this.me,e=this.m.board(t).length,i=this.m.cap(t);if(!e){this.toast("\u5148\u628A\u8C93\u62D6\u5230\u68CB\u76E4\u4E0A"),Dt("no");return}if(e<i&&this.m.bench(t).length&&!this.warned){this.warned=this.m.round,this.toast(`\u5834\u4E0A\u9084\u80FD\u518D\u653E ${i-e} \u96BB\u3002\u518D\u6309\u4E00\u6B21\u5C31\u958B\u6253`),Dt("no");return}this.warned=0,this.busy=!0,this.close(),this.app.coach(),this.save(),Dt("battle"),this.state="fight",document.body.classList.add("fight"),this.layout(),this.A.select(null);let s=this.m.fight();this.f=s,this.banner("\u958B\u6230",this.foe()?.n||"\u5929\u6575\u4F86\u4E86"),po.set("fight"),this.A.speed=this.speed,this.setSpeed(this.speed),this.vs(),this.A.fight(s.bt,s.bt.units.filter(r=>r.team===0),this.foeSide.units.map(r=>r.uid),r=>this.done(r)),this.coins=0,this.A.onCoin=r=>{r===0&&this.coins++},this.A.onWin=r=>{Dt(r===0?"win":"lose");let a=this.A.b,o=a?a.units.filter(c=>c.team===0&&!c.def.foe):[],l=o.filter(c=>c.alive).sort((c,h)=>h.star*9+h.def.c-c.star*9-c.def.c).map(c=>c.id);r===0?uo(l,"m",{w:.3,n:3}):o.length&&uo([o[0].id],"ko",{w:.45})},this.chartOn&&this.chart(!1,!0)}skip(){let t=this.A.b;if(!(!t||t.win!==null)){t.quiet=!0,t.run(),t.quiet=!1,this.A.pr.length=0;for(let[e,i]of this.A.bu.entries())t.units[e].alive||(i.out=!0,i.alpha=0);this.A.finish(t.win)}}setSpeed(t){this.speed=typeof t=="number"?t:this.speed>=3?1:this.speed+1,this.app.cfg.speed=this.speed,this.app.saveCfg(),this.A.speed=this.speed,Pe(this.eSp,S("b",{},this.speed+"\xD7")),typeof t!="number"&&Dt("tap")}vs(){let t=this.foe();Pe(this.eFoe,S("span",{},"\u4F60"),S("b.n0"),S("i",{},"\u5C0D"),S("b.n1"),S("span",{},t?t.n:"\u5929\u6575"))}done(t){let e=this.me.hp,i=this.m.settle(),s=i.find(d=>d.a===0||d.b===0&&!d.ghost),r=this.me;this.res=s;let a=s.win===0;this.render();let o=S("div.result"+(a?".win":".lose"),{onclick:()=>this.after()}),l=t.units.filter(d=>d.team===1&&!d.alive&&!d.def.fish).length,c=t.units.filter(d=>d.team===0&&!d.alive&&!d.def.fish).length;o.append(S("h2",{},a?"\u5B88\u4F4F\u5730\u76E4":s.win<0?"\u6253\u6210\u5E73\u624B":"\u5730\u76E4\u88AB\u6436\u4E86")),o.append(S("p",{},s.b===-1||s.drop?a?"\u8D95\u8DD1\u4E86\u5929\u6575":"\u5929\u6575\u592A\u5147\u4E86":`\u88DD\u7BB1 ${l}\uFF0C\u88AB\u88DD ${c}`)),e!==r.hp&&o.append(S("p.hurt",{},si("home"),`\u5730\u76E4 ${e} \u2192 ${Math.max(0,r.hp)}`));let h=[];this.coins&&h.push(["\u64BF\u5230\u7684\u9B5A",this.coins]),s.drop?.gold&&h.push(["\u6230\u5229\u54C1",s.drop.gold]),h.length&&o.append(S("p",{},h.map(([d,u])=>S("span.g",{},d,an("+"+u))))),s.drop&&o.append(S("div.loot",{},[...s.drop.parts,...s.drop.full].map((d,u)=>S("span",{style:{animationDelay:u*.12+"s"}},ri(d),vi(d)))));let f=s.stats.filter(d=>d.team===0).sort((d,u)=>u.p+u.m+u.t-d.p-d.m-d.t)[0];f&&f.p+f.m>50&&o.append(S("p.mvp",{},Ri(f.id),S("span",{},`\u51FA\u529B\u6700\u591A\uFF1A${Ft[f.id].n}\u3000${Math.round(f.p+f.m+f.t)}`))),o.append(S("small",{},"\u9EDE\u4E00\u4E0B\u7E7C\u7E8C")),this.modal(o,"res"),this.layout(),this.stats=s.stats,this.chartOn&&this.chart(),clearTimeout(this.tm),this.tm=setTimeout(()=>this.after(),s.drop?4200:3e3)}after(){if(clearTimeout(this.tm),!(this.state!=="fight"||!this.res)){if(this.res=null,this.close(),this.m.over){this.finish();return}this.m.next(),this.plan()}}async finish(){let t=this.m,e=this.me;if(this.state="over",localStorage.removeItem("xmzq_save"),t.alive().length>1)for(let i=0;i<40&&t.alive().length>1;i++)t.round++,t.begin(),t.fight(!0),t.settle();this.app.record(e.place,t),Dt(e.place===1?"champ":e.place<=4?"win":"lose"),!(e.place===1&&(this.A.party(5),uo(this.m.board(e).map(i=>i.id),"ok",{w:.5,n:6}),uo(this.m.board(e).map(i=>i.id).reverse(),"c",{w:2.1,n:5}),this.banner("\u6574\u689D\u5DF7\u5B50","\u90FD\u662F\u4F60\u7684",3.6),await new Promise(i=>setTimeout(i,3500)),this.state!=="over"||this.m!==t))&&(document.body.classList.remove("fight"),this.app.result(t))}buy(t){let e=this.me,i=e.shop[t];if(this.state!=="plan"||!i||this.view){this.view&&this.scout(0);return}if(e.gold<Ft[i].c){Dt("no"),this.shake(this.eGold);return}if(!this.m.canBuy(e,t)){Dt("no"),this.toast("\u677F\u51F3\u6EFF\u4E86\uFF0C\u5148\u9001\u990A\u6216\u4E0A\u5834");return}let s=this.m.buy(e,t);Dt("buy"),s?.merges.length||ys(i,"m",{w:.1,v:.9});let r=this.eCards.children[t]?.getBoundingClientRect();this.A.from=r&&!s?.merges.length?this.w.ray(r.left+r.width/2,Math.min(r.top+30,innerHeight-20),.1):null,this.gain(s,i),this.app.load([i]),this.tut("buy")}gain(t,e){if(t?.merges.length){let i=t.merges[t.merges.length-1];for(let s of t.merges)this.A.merge(s);this.app.seen(e,i.star),setTimeout(()=>{this.sync(),this.render()},420),this.render()}else this.sync(),this.render();this.save()}buyXp(){let t=this.me;if(this.state!=="plan")return;if(t.lv>=yn){this.toast("\u5DF2\u7D93\u6EFF\u7D1A");return}let e=t.lv;if(!this.m.buyXp(t)){Dt("no"),this.shake(this.eGold);return}t.lv>e?(Dt("levelup"),this.toast(`\u5347\u5230 ${t.lv} \u7D1A\uFF0C\u53EF\u4EE5\u653E ${this.m.cap(t)} \u96BB`)):Dt("tap"),this.render(),this.save()}reroll(){let t=this.me;if(this.state==="plan"){if(!this.m.reroll(t)){Dt("no"),this.shake(this.eGold);return}Dt("roll"),this.eCards.classList.remove("in"),this.eCards.offsetWidth,this.render(),this.save()}}sell(t){let e=this.me.units.find(s=>s.uid===t);if(!e)return;let i=this.m.sell(this.me,t);Dt("sell"),ys(e.id,"m",{w:.12,v:.55,r:.96,fade:1}),this.toast(`${Ft[e.id].n}\u627E\u5230\u65B0\u5BB6\uFF0C\u62FF\u5230 ${i} \u689D\u5C0F\u9B5A\u4E7E`),this.close(),this.sync(),this.render(),this.save()}equip(t,e){let i=this.me.units.find(r=>"m"+r.uid===e.key);if(!i)return!1;let s=this.m.equip(this.me,t,i);return s?(Dt(s!==t?"combine":"equip"),s!==t&&this.toast(`\u5408\u6210\u300C${vi(s)}\u300D`),e.punch(4),this.A.vo(e,"tr",{w:.15}),e.emote?.(1,3,.9),this.A.v.ring(e.x,e.z,1.6,"#ffe08a",{y:e.y+.1}),this.sync(),this.render(),this.save(),!0):(Dt("no"),this.toast(t==="HH"?"\u795E\u79D8\u7D19\u7BB1\u8981\u7D66\u6C92\u5E36\u6771\u897F\u7684\u8C93":t.startsWith("badge_")?"\u4ED6\u672C\u4F86\u5C31\u662F\u9019\u4E00\u5E6B\u7684":"\u4ED6\u8EAB\u4E0A\u653E\u4E0D\u4E0B\u4E86"),!1)}render(){this.m&&(this.head(),this.players(),this.traits(),this.items(),this.shop(),this.goBtn())}head(){let t=this.m,[e,i]=t.name(),s=this.me;Pe(this.eRound,S("b",{},`${e}-${i}`),S("span",{},g0[Math.min(5,Math.round(this.sky()))]),S("i.pips",{},Array.from({length:e===1?3:5},(o,l)=>S("u"+(l+1===i?".now":l+1<i?".past":"")+(e===1||l===4?".wild":"")))));let r=Math.max(s.win,s.lose),a=this.h0&&this.h0>s.hp?".dn":"";this.h0=s.hp,Pe(this.eHome,si("home"),S("b"+a,{},Math.max(0,s.hp)),r>=2?S("span.stk"+(s.win?".w":".l"),{},s.win?`${r} \u9023\u52DD`:`${r} \u9023\u6557`):null)}players(){let t=this.m.foeOf(0),e=[...this.m.players].sort((i,s)=>(s.hp>0)-(i.hp>0)||s.hp-i.hp||i.place-s.place);Pe(this.ePl,...e.map(i=>S("button.pog"+(i.i===0?".me":"")+(i.hp<=0?".out":"")+(i.i===t&&i.i?".foe":"")+(i.i===this.view&&i.i?".on":""),{onclick:()=>{Dt("tap"),this.scout(i.i===this.view?0:i.i)},"aria-label":`${i.n}\uFF0C\u5730\u76E4 ${Math.max(0,i.hp)}`,style:{"--c":i.i?$t[i.clan].col:"#3f8f7a","--h":Math.max(0,i.hp)+"%"}},S("span.disc",{},Ri(i.i?oo[i.clan].boss:this.app.cfg.face||"pingan")),S("b",{},i.hp>0?i.hp:"\u642C\u5BB6"))))}traits(){let t=this.m.players[this.view],e=this.m.traits(t),i=this.tl,s=i&&!this.view&&this.state==="plan"?e.filter(r=>r.lv>(i[r.k]||0)):[];if(this.view||(this.tl=Object.fromEntries(e.map(r=>[r.k,r.lv]))),Pe(this.eTr,...e.slice(0,12).map(r=>{let a=this.chip(r,t);return s.includes(r)&&a.classList.add("pop"),a})),s.length){Dt("bless");for(let r of s)this.A.traitUp($t[r.k].col,this.m.board(t).filter(a=>Ft[a.id].o===r.k||Ft[a.id].h===r.k||a.items.includes("badge_"+r.k)).map(a=>"m"+a.uid))}this.eTr.classList.toggle("many",e.length>4)}chip(t,e){let i=kc[t.lv],s=$t[t.k];return S("button.chip.l"+t.lv,{style:{"--c":s.col},onclick:()=>{Dt("tap"),this.traitInfo(t.k,e)},"aria-label":`${s.n} ${t.n} \u96BB`},On(t.k),S("b",{},t.n),S("small",{},i?"/"+i:""),S("em",{},s.n))}items(){let t=this.me;Pe(this.eIt,...t.items.map((e,i)=>{let s=S("button.it"+(Xe(e)?"":".full"),{"aria-label":vi(e)},ri(e));return s.addEventListener("pointerdown",r=>this.itemDown(r,e)),s})),this.eIt.classList.toggle("many",t.items.length>6)}goBtn(){let t=this.me,e=this.m.board(t).length,i=this.m.cap(t);this.eGo.lastChild.textContent=`\u4E0A\u5834 ${e}/${i}`,this.eGo.classList.toggle("ready",e>=i)}shop(){let t=this.me,e=this.m;Pe(this.eXp,S("span.lvl",{},S("b",{},`${t.lv} \u7D1A`),S("small",{},t.lv<yn?`${t.xp}/${dr[t.lv]}`:"\u6EFF\u7D1A")),S("span.xpb",{},S("i",{style:{width:(t.lv<yn?t.xp/dr[t.lv]*100:100)+"%"}})),t.lv<yn?S("span.cost",{},an(4)):null);let i=e.income(t),s=this.g0!==null&&this.g0!==void 0&&this.g0!==t.gold?t.gold>this.g0?".up":".dn":"";this.g0=t.gold,Pe(this.eGold,ri("gold"),S("b"+s,{},t.gold),S("small",{},`\u4E0B\u56DE\u5408 +${i.sum}`)),Pe(this.eRoll,si("roll"),S("span.cost",{},"\u63DB\u8C93",t.free>0?S("b",{},"\u514D\u8CBB"):an(2))),Pe(this.eLock,si(t.lock?"lock":"unlock")),this.eLock.classList.toggle("on",t.lock),Pe(this.eCards,...t.shop.map((r,a)=>{if(!r)return S("div.card.sold",{},S("span.hole"),S("span.front",{},si("paw"),S("b",{},"\u9818\u8D70\u4E86")));let o=Ft[r],l=e.copies(t,r,1),c=e.copies(t,r,2),h=l===2,f=t.units.some(u=>u.id===r),d=Object.fromEntries(e.traits(t).map(u=>[u.k,u]));return S("button.card.c"+o.c+(t.gold<o.c?".poor":"")+(h?".up":l||c?".own":""),{style:{"--i":a,"--t":Xc[o.c]},onclick:()=>this.buy(a),"aria-label":`${o.n}\uFF0C${o.c} \u689D\u5C0F\u9B5A\u4E7E\uFF0C${$t[o.o].n}\u3001${$t[o.h].n}`,oncontextmenu:u=>{u.preventDefault(),this.catInfo(r,1)}},S("span.hole"),Ri(r),S("span.front",{},S("b",{},o.n),S("span.tr",{},[o.o,o.h].map(u=>S("i.t"+(d[u]?".has":""),{style:{"--c":$t[u].col}},On(u),$t[u].n))),an(o.c,"pr")),h?S("span.tag",{},c===2?"\u8B8A 3 \u661F":"\u8B8A 2 \u661F"):l?S("span.tag.sm",{},l+"/3"):f?S("span.tag.sm",{},"\u6709"):null)})),this.eCards.classList.add("in")}shake(t){t.classList.remove("shk"),t.offsetWidth,t.classList.add("shk")}toast(t){this.app.toast(t)}banner(t,e,i=1.5){let s=S("div.banner",{style:{animationDuration:i+"s"}},S("b",{},t),S("span",{},e));this.el.append(s),setTimeout(()=>s.remove(),i*1e3)}scout(t){if(this.state!=="plan")return;let e=this.m.players[t];t&&e.hp<=0||(this.view=t,this.close(),document.body.classList.toggle("scouting",!!t),this.w.clan(t?e.clan:"me",t?"foe":this.foe()?.clan||"foe"),this.sync({quiet:!0}),this.players(),this.traits(),this.eScout.className=t?"on":"",t&&Pe(this.eScout,S("span",{},S("b",{},e.n),`\u3000${e.lv} \u7D1A\u3000`,an(e.gold),e.augs.length?S("small",{},"\u6A5F\u7DE3\uFF1A"+e.augs.map(i=>this.m.aug(i).n).join("\u3001")):null),S("button.btn.green",{onclick:()=>{Dt("back"),this.scout(0)}},"\u56DE\u81EA\u5DF1\u5BB6")),this.layout())}close(){let t=this.ePanel.classList.contains("on");this.ePanel.className="",this.A.select(null),this.sel=null,this.app.unmodal(),t&&!this.el.hidden&&this.layout()}panel(t,e=""){Pe(this.ePanel,S("button.sq.x",{onclick:()=>{Dt("back"),this.close()},"aria-label":"\u95DC\u9589"},si("x")),...[t].flat()),this.ePanel.className="on "+e,this.ePanel.scrollTop=0,this.layout()}live(t){if(this.A.b&&this.A.bu){let c=this.A.bu.indexOf(t);if(c>=0)return this.A.b.units[c]}let e=t.team===0,i=this.m.players[this.view],s=e?this.m.side(i):this.foeSide,r=e?+t.key.replace(/^(m|s\d+_)/,""):null,a=e?i.units.find(c=>c.uid===r):null;if(!e)return new vs({seed:1,sides:[{units:[]},structuredClone(s)],quiet:!0}).units[+t.key.slice(1)];if(!a)return null;let o=structuredClone(s);return a.pos>=24&&(o.units.push({uid:a.uid,id:a.id,star:a.star,items:[...a.items],hex:23,field:47}),o.traits=ia(s.units,Ft)),new vs({seed:1,sides:[o,{units:[]}],quiet:!0}).units.find(c=>c.uid===r)}unitInfo(t){let e=this.live(t),i=Us(t.id);if(!e)return;this.sel=t,this.A.select(t);let s=t.key[0]==="m"&&this.state==="plan",r=s?this.me.units.find(h=>"m"+h.uid===t.key):null,a=e.items.length?e.items:t.items;i.foe||this.A.poke(t);let o=[["\u751F\u547D",Math.round(e.mhp)],["\u653B\u64CA",Math.round(e.ad)],["\u653B\u901F",e.as.toFixed(2)],["\u5C04\u7A0B",i.r],["\u8B77\u7532",Math.round(e.ar)],["\u9B54\u6297",Math.round(e.mr)],["\u6CD5\u5F37",Math.round(e.ap*100)+"%"],["\u7206\u64CA",Math.round(e.cr)+"%"]],l=s&&r,c=l&&r.items.length?S("button.strip",{onclick:()=>{this.m.strip(this.me,r.uid)?(Dt("equip"),this.close(),this.sync(),this.render(),this.save()):(Dt("no"),this.shake(this.eGold))}},"\u62FF\u4E0B",an(2)):null;this.panel([S("div.ph",{},i.foe?S("span.fi",{},"\u5929\u6575"):Ri(t.id,"big"),S("div",{},S("h3",{},i.n,i.foe?null:aa(t.star),i.foe?null:an(i.c)),i.foe?S("p",{},i.d):S("div.trs",{},[i.o,i.h].map(h=>S("button.t",{style:{"--c":$t[h].col},onclick:()=>this.traitInfo(h,this.m.players[t.team?this.m.foeOf(0):this.view])},On(h),$t[h].n)))),l?S("button.btn.red.mini",{onclick:()=>this.sell(r.uid)},"\u9001\u990A",an("+"+(this.m.price(r.id,r.star)-(r.star>1&&i.c>1?1:0)))):null),S("div.stats.s8",{},o.map(([h,f])=>S("span",{},h,S("b",{},f)))),i.foe?null:S("div.skill",{},S("b",{},i.skill,S("small",{},`\u9B54\u529B ${e.mmx}`)),S("p",{},hr(i.d,i.v,t.star-1)),S("p.atk",{},S("b",{},"\u666E\u653B"),Ni[t.id]?.n)),a.length?S("div.eq",{},a.map(h=>S("button",{onclick:()=>this.itemInfo(h)},ri(h),S("span",{},S("b",{},vi(h)),S("small",{},Xe(h)?ra(h):Gs(h))))),c):null],"unit")}catInfo(t,e=1){let i=Ft[t];ys(t),this.panel([S("div.ph",{},Ri(t,"big"),S("div",{},S("h3",{},i.n),S("div.trs",{},[i.o,i.h].map(s=>S("button.t",{style:{"--c":$t[s].col},onclick:()=>this.traitInfo(s)},On(s),$t[s].n)),an(i.c)))),S("div.skill",{},S("b",{},i.skill,S("small",{},`\u9B54\u529B ${i.m[1]}`)),S("p",{},hr(i.d,i.v,e-1)),S("p.atk",{},S("b",{},"\u666E\u653B"),Ni[t].n))],"unit")}traitInfo(t,e=this.m.players[this.view]){let i=$t[t],s=(e?this.m.traits(e):[]).find(o=>o.k===t),r=new Set((e?this.m.board(e):[]).map(o=>o.id)),a=new Set((e?e.units:[]).map(o=>o.id));this.A.select(null),this.panel([S("div.ph",{},S("span.tb",{style:{"--c":i.col}},On(t)),S("div",{},S("h3",{},i.n,S("small",{},i.kind==="o"?"\u5730\u76E4":"\u7FD2\u6027")),S("p",{},s?`\u5834\u4E0A ${s.n} \u96BB`:"\u5834\u4E0A\u6C92\u6709"))),S("p.td",{},hr(i.d,i.v,s?s.lv-1:-1)),S("div.tiers",{},kc.map((o,l)=>S("span"+(s&&s.lv===l+1?".on":""),{},o+" \u96BB"))),S("div.mem",{},Object.values(Ft).filter(o=>o.o===t||o.h===t).sort((o,l)=>o.c-l.c).map(o=>S("button.c"+o.c+(r.has(o.id)?".on":a.has(o.id)?".bn":""),{style:{"--t":Xc[o.c]},onclick:()=>this.catInfo(o.id)},Ri(o.id),S("small",{},o.n))))],"trait")}itemInfo(t){let e=Xe(t)?Un.map(s=>[s,sn(t,s)]):null,i=new Set(this.me.items);this.panel([S("div.ph",{},ri(t,"big"),S("div",{},S("h3",{},vi(t)),S("p",{},ra(t),Xe(t)?S("small",{},"\u3000"+Gs(t)):null))),Xe(t)?null:S("p.td",{},Gs(t)),e?S("div.rec",{},e.map(([s,r])=>S("button"+(i.has(s)&&(s!==t||this.me.items.filter(a=>a===t).length>1)?".on":""),{onclick:()=>this.itemInfo(r)},ri(s),S("i",{},"\uFF1D"),ri(r),S("span",{},S("b",{},vi(r)),S("small",{},Gs(r)))))):t.length===2&&!t.startsWith("b")?S("p.from",{},ri(t[0]),vi(t[0]),S("i",{},"\uFF0B"),ri(t[1]),vi(t[1])):null],"itemp")}roundInfo(){let t=this.m,[e,i]=t.name(),s=this.me,r=t.income(s),a=ao[s.lv];this.panel([S("h3",{},`\u7B2C ${e} \u968E\u6BB5\uFF0C\u7B2C ${i} \u56DE\u5408`),S("p.td",{},this.foe()?`\u9019\u56DE\u5408\u7684\u5C0D\u624B\u662F${this.foe().n}\u3002`:"\u9019\u56DE\u5408\u5C0D\u4ED8\u5929\u6575\uFF0C\u6253\u8D0F\u6703\u6389\u88DD\u5099\u6750\u6599\u3002"),S("div.stats",{},S("span",{},"\u4E0B\u56DE\u5408\u6536\u5165",S("b",{},r.sum)),S("span",{},"\u57FA\u672C",S("b",{},r.base)),S("span",{},"\u5229\u606F",S("b",{},r.it)),S("span",{},"\u9023\u52DD\u9023\u6557",S("b",{},r.sk))),S("p.td",{},`${s.lv} \u7D1A\u63DB\u8CA8\u6642\uFF0C\u4E00\u5230\u4E94\u5143\u8C93\u7684\u6A5F\u7387\uFF1A`),S("div.odds",{},a.map((o,l)=>S("span",{style:{"--t":Xc[l+1]}},S("b",{},o+"%"),S("small",{},`${l+1} \u5143`)))),s.augs.length?S("div.eq",{},s.augs.map(o=>{let l=t.aug(o);return S("button",{},S("span.tier.t"+l.t,{},Df[l.t]),S("span",{},S("b",{},l.n),S("small",{},l.d)))})):null],"rnd")}choose(){let t=this.me,e=t.choose[0];if(!e)return;this.close();let i=s=>{Dt("equip");let r=this.m.choose(t,s);this.app.unmodal();for(let a of r.units)this.app.load([a.id]),this.gain(a,a.id);if(this.sync(),this.render(),this.save(),r.k==="aug"){let a=this.m.aug(r.id);this.toast(`\u6A5F\u7DE3\uFF1A${a.n}`),Dt("bless")}t.choose.length?setTimeout(()=>this.choose(),350):this.tut()};e.k==="aug"?this.modal(S("div.choose",{},S("h2",{},"\u6A5F\u7DE3"),S("p",{},"\u6233\u4E00\u683C\uFF0C\u6548\u679C\u6574\u5C40\u6709\u6548"),S("div.opts",{},e.o.map((s,r)=>{let a=this.m.aug(s);return S("button.aug.t"+a.t,{onclick:()=>i(r),style:{"--i":r}},S("span.hole",{},a.badge?On(a.badge):si(a.gold?"heart":a.parts||a.pickFull?"box":a.t===3?"trophy":"paw")),S("b",{},a.n),S("small",{},a.d),S("em",{},Df[a.t]))})),S("div.row",{},e.re?S("button.btn.blue",{onclick:()=>{this.m.rechoose(t),Dt("roll"),this.save(),this.choose()}},si("roll"),"\u63DB\u4E00\u6279\uFF08\u4E00\u6B21\uFF09"):null,S("button.btn.green",{onclick:()=>this.peek()},"\u5148\u770B\u76E4\u9762"))),"pick"):e.k==="pick"?this.modal(S("div.choose",{},S("h2",{},"\u5DF7\u53E3\u7684\u7D19\u7BB1"),S("p",{},"\u6709\u4EBA\u7559\u4E86\u4E09\u500B\u7BB1\u5B50\uFF0C\u9078\u4E00\u500B\u5E36\u8D70"),S("div.opts",{},e.o.map((s,r)=>S("button.aug.boxp",{onclick:()=>i(r),style:{"--i":r,"--t":Xc[Ft[s.id].c]}},S("span.pic",{},Ri(s.id,"big"),ri(s.item)),S("b",{},Ft[s.id].n),S("small",{},`${$t[Ft[s.id].o].n}\u30FB${$t[Ft[s.id].h].n}`),S("em",{},vi(s.item))))),S("div.row",{},S("button.btn.green",{onclick:()=>this.peek()},"\u5148\u770B\u76E4\u9762"))),"pick"):this.modal(S("div.choose",{},S("h2",{},"\u6311\u4E00\u4EF6\u88DD\u5099"),S("div.opts",{},e.o.map((s,r)=>S("button.aug.itp",{onclick:()=>i(r),style:{"--i":r}},ri(s,"big"),S("b",{},vi(s)),S("small",{},ra(s)),S("small",{},Gs(s))))),S("div.row",{},S("button.btn.green",{onclick:()=>this.peek()},"\u5148\u770B\u76E4\u9762"))),"pick")}peek(){this.app.unmodal(),this.eGo.classList.add("wait"),this.eGo.firstChild.textContent="\u56DE\u53BB\u9078";let t=()=>{this.eGo.classList.remove("wait"),this.eGo.firstChild.textContent="\u958B\u6230"};this.unpeek=t}modal(t,e){this.unpeek?.(),this.unpeek=null,this.app.modal(t,e)}chart(t,e){if(t&&(this.chartOn=!this.chartOn),this.eChart.className=this.chartOn?"on":"",(t||e)&&setTimeout(()=>this.layout()),!this.chartOn)return;this.ck||="d";let i=this.A.b?this.A.b.units.filter(o=>o.team===0&&!o.def.fish).map(o=>({id:o.id,star:o.star,p:o.s.p,m:o.s.m,t:o.s.t,tank:o.s.tank,heal:o.s.heal,alive:o.alive})):(this.stats||[]).filter(o=>o.team===0),s=o=>this.ck==="d"?o.p+o.m+o.t:this.ck==="k"?o.tank:o.heal,r=i.sort((o,l)=>s(l)-s(o)).slice(0,9),a=Math.max(1,...r.map(s));Pe(this.eChart,S("div.tabs",{},[["d","\u50B7\u5BB3"],["k","\u627F\u53D7"],["h","\u6CBB\u7642"]].map(([o,l])=>S("button"+(o===this.ck?".on":""),{onclick:()=>{this.ck=o,Dt("tap"),this.chart()}},l))),S("div.crs",{},r.map(o=>S("div.cr"+(o.alive===!1?".out":""),{},Ri(o.id),S("span",{},(this.ck==="d"?[["p",o.p],["m",o.m],["w",o.t]]:[[this.ck,s(o)]]).map(([l,c])=>S("i."+l,{style:{"--n":c/a*100+"%"}}))),S("b",{},Math.round(s(o)))))))}tick(t){if(this.state==="fight"&&this.A.b&&t-(this.lt||0)>.25){this.lt=t;let e=this.A.b,i=s=>e.units.filter(r=>r.team===s&&r.alive&&!r.def.fish).length;ve(".n0",this.eFoe).textContent=i(0),ve(".n1",this.eFoe).textContent=i(1),this.chartOn&&this.chart(),this.sel&&!this.sel.out&&this.ePanel.classList.contains("unit")}}input(){let t=this.w.r.domElement,e=null,i=()=>{clearTimeout(e?.hold),this.A.petting&&(this.A.pet(null),Wf())},s=()=>{i(),e=null,this.dragging=!1,this.eShop.classList.remove("selling"),this.A.glow(-1)},r=52;t.addEventListener("pointerdown",o=>{if(this.app.wake(),!["plan","fight","off"].includes(this.state)||e)return;this.A.look(o.clientX,o.clientY);let l=this.A.pick(o.clientX,o.clientY,innerWidth<600?38:52);e={id:o.pointerId,x:o.clientX,y:o.clientY,a:l,t:performance.now(),own:l&&l.key[0]==="m"&&this.state==="plan"&&!this.view};try{t.setPointerCapture(o.pointerId)}catch{}l&&(l.punch(2),l.cat&&(!this.A.b||l.bench)&&(e.hold=setTimeout(()=>{!e||e.on||(e.pet=!0,this.A.pet(l),Wf(l.id))},380)))}),t.addEventListener("pointermove",o=>{if(!e){if(o.pointerType==="mouse"&&this.state==="plan"){this.A.look(o.clientX,o.clientY);let c=this.A.pick(o.clientX,o.clientY,46);c!==this.hv&&(this.hv&&this.hv!==this.A.sel&&(this.hv.hot=!1),this.hv=c,c&&(c.hot=!0),t.style.cursor=c?"pointer":"")}return}if(o.pointerId!==e.id)return;let l=Math.hypot(o.clientX-e.x,o.clientY-e.y)>9;if(!e.on&&l&&e.own){i(),e.on=this.dragging=!0,e.up=o.pointerType==="mouse"?0:1,e.T=performance.now(),this.close(),this.A.grab(e.a,o.clientX,o.clientY),Dt("pick"),this.A.vo(e.a,"tr",{v:.8,face:0});let c=this.unitOf(e.a);Pe(this.eSell.lastChild,an("+"+(this.m.price(c.id,c.star)-(c.star>1&&Ft[c.id].c>1?1:0)))),this.eShop.classList.add("selling")}if(e.on){e.oy=e.up*r*Math.min(1,(performance.now()-e.T)/160);let c=this.A.drag(o.clientX,o.clientY-e.oy),h=o.clientY>this.eShop.getBoundingClientRect().top+6;this.eShop.classList.toggle("hot",h);let f=this.unitOf(e.a),d=f.pos>=on&&this.m.board(this.me).length>=this.m.cap(this.me)&&!this.m.at(this.me,c);this.A.glow(h?-1:c,d)}});let a=o=>{if(!e||o.pointerId!==e.id)return;let l=e;if(l.on){let c=this.A.release(),h=this.unitOf(c),f=o.type!=="pointercancel"&&o.clientY>this.eShop.getBoundingClientRect().top+6,d=this.A.slotAt(o.clientX,o.clientY-(l.oy||0));if(this.eShop.classList.remove("hot"),s(),f){this.sell(h.uid);return}o.type!=="pointercancel"&&d>=0&&d!==h.pos?this.m.move(this.me,h.uid,d)?(Dt("drop"),this.tut("place")):(Dt("no"),this.toast(`\u5834\u4E0A\u6EFF\u4E86\uFF08${this.m.cap(this.me)} \u96BB\uFF09\uFF0C\u5347\u7D1A\u53EF\u4EE5\u591A\u653E\u4E00\u96BB`)):Dt("drop"),this.sync(),this.render(),this.save()}else{if(s(),l.pet)return;if(this.state==="off"){l.a&&!l.a.gone&&(this.A.poke(l.a),this.A.hop(l.a));return}l.a&&!l.a.gone?this.unitInfo(l.a):this.close()}};t.addEventListener("pointerup",a),t.addEventListener("pointercancel",a),addEventListener("keydown",o=>{if(o.repeat||this.el.hidden||this.app.hasModal()){o.key==="Escape"&&this.close();return}let l=o.key.toLowerCase();l==="d"?this.reroll():l==="f"?this.buyXp():l===" "&&this.state==="plan"?(o.preventDefault(),this.go()):l>="1"&&l<="5"?this.buy(+l-1):l==="escape"?this.close():l==="e"&&this.hv&&this.hv.key[0]==="m"&&this.state==="plan"&&this.sell(this.unitOf(this.hv).uid)})}unitOf(t){return this.me.units.find(e=>"m"+e.uid===t.key)}itemDown(t,e){t.preventDefault(),this.app.wake(),this.view&&this.scout(0);let i=S("div.ghost",{},ri(e)),s=S("div.gtip"),r=!1,a=null,o=t.clientX,l=t.clientY,c=f=>{if(f.pointerId!==t.pointerId)return;if(!r&&Math.hypot(f.clientX-o,f.clientY-l)>8){if(this.state!=="plan")return;r=this.dragging=!0,this.close(),document.body.append(i,s),Dt("pick")}if(!r)return;let d=f.clientY-(f.pointerType==="mouse"?0:34);i.style.transform=`translate(${f.clientX}px,${d}px)`;let u=this.A.pick(f.clientX,d,48),p=u&&u.key[0]==="m"?u:null;if(p!==a)if(a&&(a.hot=!1),a=p,a){a.hot=!0;let v=this.unitOf(a),g=Xe(e)?v.items.find(Xe):null,m=this.m.canEquip(e,v);s.textContent=m?g?`\u5408\u6210 ${vi(sn(e,g))}`:`\u7D66 ${Ft[v.id].n}`:"\u653E\u4E0D\u4E0B"}else s.textContent="";s.style.transform=`translate(${f.clientX}px,${d-44}px) translate(-50%,0)`},h=f=>{f.pointerId===t.pointerId&&(removeEventListener("pointermove",c),removeEventListener("pointerup",h),removeEventListener("pointercancel",h),this.dragging=!1,i.remove(),s.remove(),a&&(a.hot=!1),r?a&&f.type!=="pointercancel"&&this.equip(e,a)&&this.tut("equip"):(Dt("tap"),this.itemInfo(e)))};addEventListener("pointermove",c),addEventListener("pointerup",h),addEventListener("pointercancel",h)}tut(t){let e=this.app.cfg;if(e.tutDone||this.state!=="plan")return;let i=this.m,s=this.me,r=i.round,a=(c,h,f,d)=>{this.tk!==c&&(this.tk=c,this.app.coach(h,f,d))},o=s.units.length,l=i.board(s).length;r===0?o<2&&s.gold>=1&&s.shop.some(Boolean)?a("a","\u7D19\u7BB1\u88E1\u6709\u8C93\u3002\u9EDE\u4E00\u4E0B\uFF0C\u7528\u5C0F\u9B5A\u4E7E\u5E36\u56DE\u5BB6\u3002","#shop"):l<Math.min(i.cap(s),o)?a("b",`\u628A\u9577\u677F\u51F3\u4E0A\u7684\u8C93\u62D6\u5230\u68CB\u76E4\u4E0B\u534A\u908A\uFF0C\u6700\u591A\u653E ${i.cap(s)} \u96BB\u3002`,"bench"):l&&a("c","\u5766\u514B\u7AD9\u524D\u9762\uFF0C\u9060\u7A0B\u8EB2\u5F8C\u9762\u3002\u64FA\u597D\u5C31\u958B\u6230\uFF0C\u8C93\u6703\u81EA\u5DF1\u6253\u3002","#go"):r===1?s.items.length&&t!=="equip"?a("d","\u6253\u8D0F\u6389\u4E86\u88DD\u5099\u6750\u6599\u3002\u62D6\u5230\u8C93\u8EAB\u4E0A\uFF0C\u5169\u500B\u6750\u6599\u6703\u5408\u6210\u3002","#items"):a("e","\u540C\u6A23\u7684\u8C93\u6E4A\u4E09\u96BB\uFF0C\u6703\u5408\u6210\u66F4\u5F37\u7684\xA02\xA0\u661F\u3002",".cards",!0):r===2?a("f","\u9019\u6392\u662F\u7F88\u7D46\uFF1A\u540C\u985E\u7684\u8C93\u653E 2\u30014\u30016 \u96BB\u6709\u52A0\u6210\u3002\u9EDE\u958B\u770B\u6709\u54EA\u4E9B\u8C93\u3002","#traits",!0):r===3?a("g","\u6309\u9019\u88E1\u5347\u7D1A\uFF0C\u5834\u4E0A\u53EF\u4EE5\u591A\u653E\u4E00\u96BB\u8C93\u3002",".xp",!0):r===4?a("i","\u5B58\u6EFF 10 \u689D\u5C0F\u9B5A\u4E7E\uFF0C\u6BCF\u56DE\u5408\u591A 1 \u689D\u5229\u606F\uFF0C\u6700\u591A 5 \u689D\u3002",".gold",!0):r===5?(a("h","\u9EDE\u982D\u50CF\u770B\u5225\u4EBA\u7684\u76E4\u9762\uFF0C\u7D05\u5708\u662F\u9019\u56DE\u5408\u7684\u5C0D\u624B\u3002\u5730\u76E4\u6B78\u96F6\u5C31\u5F97\u642C\u5BB6\u3002","#players",!0),e.tutDone=1,this.app.saveCfg()):this.app.coach()}};var qf=[["\u5E7C\u8C93","\u5C0D\u624B\u5E38\u5E38\u767C\u5446\uFF0C\u529B\u6C23\u4E5F\u5C0F"],["\u8857\u8C93","\u5C0D\u624B\u6703\u5B58\u9322\u3001\u6703\u6E4A\u7F88\u7D46"],["\u8C93\u738B","\u5C0D\u624B\u6BCF\u4E00\u6B65\u90FD\u7B97\u904E"]],Zx=n=>n[Math.random()*n.length|0],H0=(n,t)=>{try{return{...t,...JSON.parse(localStorage.getItem(n)||"{}")}}catch{return{...t}}},Xf=(n,t)=>{try{localStorage.setItem(n,JSON.stringify(t))}catch{}},jf=class{constructor(){this.cfg=H0("xmzq_cfg",{s:.8,m:.5,v:.8,q:1,num:1,shk:1,cam:1,lv:0,speed:1,face:"pingan"}),this.rec=H0("xmzq_rec",{games:0,win:0,top4:0,hist:[],seen:{}}),Object.assign(Sn,{s:this.cfg.s,m:this.cfg.m,v:this.cfg.v}),this.fps=16,this.scale=1,this.slow=this.ok=this.was=0,this.prev=1,this.capped=!1}async boot(){let t=ve("#load i"),e=l=>{t.style.width=l*100+"%"};e(.08),await Promise.all([["Maru","b","800 900"],["Maru","r","100 700"]].map(async([l,c,h])=>{try{let f=new FontFace(l,`url(app/fonts/${c}.woff2?v=${globalThis.__V})`,{weight:h});await f.load(),document.fonts.add(f)}catch{}})),e(.25);try{this.world=new Ic(ve("#gl"),{dpr:this.dprMax(),shadow:this.cfg.q===2?2048:1280})}catch(l){throw ve("#load").innerHTML="<p>\u9019\u53F0\u88DD\u7F6E\u958B\u4E0D\u4E86 3D \u756B\u9762\u3002\u8ACB\u66F4\u65B0\u700F\u89BD\u5668\uFF0C\u6216\u63DB\u4E00\u53F0\u8A66\u8A66\u3002</p>",l}let i=this.world;i.resize(innerWidth,innerHeight,devicePixelRatio),this.vfx=new Dc(i),this.arena=new Oc(i,this.vfx,(l,c)=>Dt(l,c),ys,G0),this.quality(),this.icons(),this.game=new jc(this),e(.35);let s=this.cast=this.titleCast(),r=0;await Promise.all([i.dress(),...s.map(l=>bn(l.id).then(()=>e(.35+.6*++r/s.length)))]),this.title(!0),e(1),ve("#load").classList.add("off"),setTimeout(()=>ve("#load").remove(),700);let a=performance.now(),o=l=>{requestAnimationFrame(o);let c=(l-a)/1e3,h=Math.min(.05,c);a=l,!document.hidden&&(this.pace(c),this.arena.frame(h,i.dpr),i.frame(h),this.game.tick(l/1e3),this.coachMove(l/1e3),this.demo&&this.stageMove())};requestAnimationFrame(o),z0("app/snd/cats.mp3?v="+globalThis.__V),addEventListener("resize",()=>this.resize()),visualViewport?.addEventListener("resize",()=>this.resize()),document.addEventListener("visibilitychange",()=>O0(document.hidden)),addEventListener("pointerdown",()=>this.wake(),!0),document.addEventListener("gesturestart",l=>l.preventDefault()),i.r.domElement.addEventListener("webglcontextlost",l=>{l.preventDefault(),location.reload()}),setTimeout(()=>this.rest(),1500)}rest(){let t=nn.map(s=>s.id),e=0,i=()=>{if(e>=t.length){for(let s of["laser","roach","cuke","robo","dryer","vac","carrier","tub","fish1","fish2","fish3"])bn(s).catch(()=>{});return}bn(t[e++]).catch(()=>{}).finally(()=>setTimeout(i,30))};i(),i(),i()}load(t){for(let e of t)bn(e).catch(()=>{})}wake(){qc()}dprMax(){return[1.25,1.8,2.6][this.cfg.q]}quality(){let t=this.world;t.maxDpr=this.dprMax()*this.scale,t.sh.on=this.cfg.q>0,t.resize(innerWidth,innerHeight,devicePixelRatio),this.arena.nums=!!this.cfg.num,this.arena.calm=!this.cfg.shk,this.arena.wide_=!this.cfg.cam;for(let e of this.arena.m.values())e.body&&(e.body.u.uOut.value=t.dpr*1.45)}pace(t){if(this.fps+=(Math.min(t*1e3,200)-this.fps)*.04,!this.capped){if(this.fps<=30){this.slow=0,++this.ok>150&&(this.was=0);return}this.ok=0,!(this.scale<.6||++this.slow<90)&&(this.slow=0,this.was&&this.fps>this.was*.88?(this.scale=this.prev,this.capped=!0):(this.was=this.fps,this.prev=this.scale,this.scale*=.8),this.quality(),this.game.layout())}}resize(){this.world.resize(innerWidth,innerHeight,devicePixelRatio),this.game.layout()}saveCfg(){Xf("xmzq_cfg",this.cfg)}seen(t,e){(this.rec.seen[t]||0)<e&&(this.rec.seen[t]=e,Xf("xmzq_rec",this.rec))}async icons(){let t=new Image;t.src="app/img/items.webp?v="+globalThis.__V,await t.decode().catch(()=>{});let e=112,i=document.createElement("canvas");i.width=e*8,i.height=e*8;let s=i.getContext("2d");t.width&&s.drawImage(t,0,0);let r=Object.keys($t);await Promise.all(r.map(async(o,l)=>{let c=`<svg xmlns="http://www.w3.org/2000/svg" viewBox="-4 -4 32 32" width="112" height="112" fill-rule="evenodd"><circle cx="12" cy="12" r="15" fill="${$t[o].col}" stroke="#fff" stroke-width="1.5"/><g fill="#fff" transform="translate(3.600 3.600) scale(.7)">${sa[o].replace("var(--k,#000)",$t[o].col)}</g></svg>`,h=new Image;h.src="data:image/svg+xml,"+encodeURIComponent(c),await h.decode().catch(()=>{});let f=Bc.length+l;s.drawImage(h,f%8*e,(f/8|0)*e,e,e)}));let a=new Zn(i);a.colorSpace=Si,a.generateMipmaps=!0,a.minFilter=Bi,this.vfx.icons(a,8),Uc.f=o=>o.startsWith("badge_")?Bc.length+r.indexOf(o.slice(6)):zc[o]??-1}titleCast(){let t=nn.map(s=>s.id).sort(()=>Math.random()-.5),e=["daju","xingshi","zhennai","yunbao","jiuming","pingan","shihu","menshen","mianhua","chuanzhang"].sort(()=>Math.random()-.5);return(innerWidth/innerHeight>1.05?[2,7,9,10,14,16,19,22]:[1,2,3,7,8,9,14,15]).map((s,r)=>({key:"t"+r,id:[...new Set([...e.slice(0,5),...t])][r],star:1,pos:s,team:0}))}title(t){this.game.quit(),document.body.classList.add("home"),this.unmodal(),this.coach(),this.world.clan("me",this.floor=Zx(ea)),this.world.setSky(.55,t),t||(this.cast=this.titleCast()),this.arena.home=!0,this.arena.sync(this.cast,{quiet:t});let e=localStorage.getItem("xmzq_save"),i=null;try{i=e&&JSON.parse(e)}catch{}i&&(i.v!==1||i.over)&&(i=null);let s=(c,h="tap")=>()=>{qc(),Dt(h),c()},r=S("div.seg",{role:"radiogroup","aria-label":"\u5C0D\u624B\u5F37\u5EA6"}),a=S("p.note"),o=()=>{Pe(r,...qf.map(([c],h)=>S("button"+(h===this.cfg.lv?".on":""),{role:"radio","aria-checked":h===this.cfg.lv?"true":"false",onclick:s(()=>{this.cfg.lv=h,this.saveCfg(),o()})},c))),a.textContent=qf[this.cfg.lv][1]};o();let l=S("div",{id:"title"},S("div.logo",{"aria-label":"\u5DF7\u8C93\u6230\u68CB"},["\u5DF7","\u8C93","\u6230","\u68CB"].map((c,h)=>S("span",{style:{"--i":h}},S("b",{},c)))),S("p.sub",{},"\u8CB7\u8C93\u3001\u64FA\u9663\uFF0C\u628A\u6574\u689D\u5DF7\u5B50\u6536\u9032\u7D19\u7BB1"),S("div.menu",{},i?S("button.btn.red.big",{onclick:s(()=>this.begin(i),"battle")},"\u7E7C\u7E8C",S("small",{},`\u7B2C ${lo(i.round).join("-")} \u56DE\u5408\uFF0C\u5730\u76E4 ${i.players[0].hp}`)):null,S("button.btn.big"+(i?".green":".red"),{onclick:s(()=>{i?this.ask("\u958B\u65B0\u7684\u4E00\u5C40\uFF1F","\u76EE\u524D\u9019\u5C40\u6703\u653E\u68C4\u3002","\u958B\u65B0\u5C40",()=>this.begin()):this.begin()},"battle")},i?"\u65B0\u7684\u4E00\u5C40":"\u958B\u59CB\u4E00\u5C40"),r,a,S("div.row",{},S("button.btn.blue",{onclick:s(()=>this.codex())},si("book"),"\u5716\u9451"),S("button.btn.blue",{onclick:s(()=>this.help())},si("help"),"\u73A9\u6CD5"),S("button.btn.blue",{onclick:s(()=>this.records())},si("trophy"),"\u6230\u7E3E"),S("button.btn.blue",{onclick:s(()=>this.settings()),"aria-label":"\u8A2D\u5B9A"},si("gear")))));ve("#title")?.remove(),ve("#app").append(l),this.game.layout()}begin(t){ve("#title")?.remove(),document.body.classList.remove("home"),this.unmodal(),this.arena.home=!1,this.arena.sync([],{quiet:!1}),this.game.start(this.cfg.lv,t)}hasModal(){return!!ve("#modal").firstChild}modal(t,e=""){this.unstage();let i=ve("#modal");i.className="on "+e,Pe(i,t)}unmodal(){this.unstage();let t=ve("#modal");t.className="",Pe(t)}sheet(t,e,i=""){let s=()=>{Dt("back"),this.unmodal()};this.modal(S("div.sheet"+(i?"."+i:""),{},S("header",{},S("h2",{},t),S("button.sq.x",{onclick:s,"aria-label":"\u95DC\u9589"},si("x"))),S("div.body",{},e)),"full")}ask(t,e,i,s){this.modal(S("div.ask",{},S("h2",{},t),S("p",{},e),S("div.row",{},S("button.btn.green",{onclick:()=>{Dt("back"),this.unmodal()}},"\u5148\u4E0D\u8981"),S("button.btn.red",{onclick:()=>{Dt("tap"),this.unmodal(),s()}},i))),"ask")}toast(t){let e=ve("#toast"),i=S("div",{},t);Pe(e,i),clearTimeout(this.tt),this.tt=setTimeout(()=>i.remove(),2300)}coach(t,e,i){let s=ve("#coach");if(this.cs=null,ve("#ring").className=ve("#hand").className="",document.body.classList.toggle("tipped",!!t),!t){s.className="",Pe(s),this.game&&(this.game.tk=null,this.game.layout());return}Pe(s,Ri(this.cfg.face),S("p",{},t),S("button",{onclick:()=>{Dt("tap"),this.coach(),this.game.tk=i?"x":this.game.tk},"aria-label":"\u6536\u8D77\u63D0\u793A"},i?"\u77E5\u9053\u4E86":si("x"))),s.className="on"+(e==="#players"?" low":""),this.cs=e,this.game.layout()}coachMove(t){if(!this.cs)return;let e=ve("#coach"),i=ve("#ring"),s=ve("#hand"),r=this.hasModal()||ve("#panel.on")||this.game.dragging;e.style.visibility=this.hasModal()?"hidden":"";let a=r?null:this.game.guide(this.cs);if(i.className=a?.r?"on":"",s.className=a?.a?"on":"",!!a){if(a.r){let l=a.r;i.style.width=l.width+10+"px",i.style.height=l.height+10+"px",i.style.transform=`translate(${l.left-5}px,${l.top-5}px)`}if(a.a){let o=a.b?1.9:1.2,l=t%o/o,c=(p,v)=>{let g=Math.max(0,Math.min(1,(l-p)/(v-p)));return g*g*(3-2*g)},h=a.a[0],f=a.a[1],d=1,u=1;if(a.b){let p=c(.26,.7);h+=(a.b[0]-h)*p,f+=(a.b[1]-f)*p,d=1-.16*(c(.14,.24)-c(.7,.8)),u=c(0,.12)-c(.86,1)}else{let p=c(.1,.4)-c(.55,.9);f+=14*(1-p),d=1-.1*p}s.style.opacity=u,s.style.transform=`translate(${h}px,${f}px) scale(${d})`}}}stage(t,e){let i=Ft[t].o;this.demo={id:t,hero:e},document.body.classList.add("staging"),this.arena.home=!1,this.arena.sync([],{quiet:!0}),this.arena.demo(t),this.world.clan(i,i),this.stageMove(!0)}unstage(){this.demo&&(this.demo=null,document.body.classList.remove("staging"),this.arena.demo(null),this.arena.home=!0,this.world.clan("me",this.floor),this.arena.sync(this.cast,{quiet:!0}),this.game.layout())}stageMove(t){let e=this.demo,i=e.hero.getBoundingClientRect(),s=[i.left,i.top,i.width,i.height].map(Math.round).join();s!==e.k&&(e.k=s,this.world.region({x:i.left+6,y:i.top+14,w:i.width-12,h:i.height-22,bench:!1,p:33},!0)),!e.on&&this.arena.b&&(e.on=!0,e.hero.classList.add("on"))}codex(t=0){let e=["\u8C93\u54AA","\u7F88\u7D46","\u88DD\u5099"],i=S("div"),s=S("div.tabs",{},e.map((a,o)=>S("button"+(o===t?".on":""),{onclick:()=>{Dt("tap"),this.codex(o)}},a))),r=["","#b98549","#5f9a4c","#3f7fc0","#9a5fc0","#e8a520"];if(t===0){let a=Object.keys(this.rec.seen).length;i.append(S("p.lead",{},`\u990A\u904E ${a}/${nn.length} \u96BB\u3002\u9EDE\u4E00\u96BB\uFF0C\u770B\u4ED6\u793A\u7BC4\u666E\u653B\u548C\u7D55\u62DB\u3002`),S("div.cats",{},nn.slice().sort((o,l)=>o.c-l.c).map(o=>S("button"+(this.rec.seen[o.id]?"":".new"),{style:{"--t":r[o.c]},onclick:()=>this.cat(o.id)},Ri(o.id),S("b",{},o.n),this.rec.seen[o.id]?aa(this.rec.seen[o.id]):S("small",{},"\u9084\u6C92\u990A\u904E")))))}if(t===1)for(let[a,o]of[["\u5730\u76E4",ea],["\u7FD2\u6027",w0]])i.append(S("h3",{},a),...o.map(l=>S("section.tr",{style:{"--c":$t[l].col}},S("span.tb",{},On(l)),S("div",{},S("b",{},$t[l].n),S("p",{},hr($t[l].d,$t[l].v,-1)),S("div.mem",{},nn.filter(c=>c.o===l||c.h===l).map(c=>S("button",{style:{"--t":r[c.c]},onclick:()=>this.cat(c.id)},Ri(c.id),S("small",{},c.n))))))));if(t===2){let a=S("div.iinfo",{},S("p",{},"\u9EDE\u4E00\u683C\u770B\u6548\u679C\u3002\u76F4\u6392\u548C\u6A6B\u6392\u662F\u5169\u500B\u6750\u6599\uFF0C\u4EA4\u53C9\u8655\u662F\u5408\u6210\u7684\u6210\u54C1\u3002")),o=l=>{Dt("tap"),Pe(a,ri(l,"big"),S("div",{},S("b",{},vi(l)),S("small",{},ra(l)),S("p",{},Gs(l))))};i.append(a,S("div.tbl",{},S("span"),Un.map(l=>S("button.hd",{onclick:()=>o(l),"aria-label":vi(l)},ri(l))),Un.flatMap(l=>[S("button.hd",{onclick:()=>o(l),"aria-label":vi(l)},ri(l)),...Un.map(c=>S("button",{onclick:()=>o(sn(l,c)),"aria-label":vi(sn(l,c))},ri(sn(l,c))))])))}this.sheet("\u5716\u9451",[s,i],"codex")}cat(t){let e=Ft[t],i=S("img",{src:`app/img/full/${t}.webp?v=${globalThis.__V}`,alt:e.n,width:240,height:240}),s=S("div.hero.live",{},i,S("button.btn.red.mini",{onclick:()=>{Dt("tap"),this.arena.dm&&(this.arena.dm.want=1)}},"\u653E\u7D55\u62DB"));ys(t);let r=[["\u751F\u547D",e.hp],["\u653B\u64CA",e.ad],["\u653B\u901F",e.as],["\u5C04\u7A0B",e.r],["\u8B77\u7532",e.arm],["\u9B54\u6297",e.mr]];this.sheet(e.n,[s,S("p.bio",{},e.bio),S("div.trs",{},[e.o,e.h].map(a=>S("span.t",{style:{"--c":$t[a].col}},On(a),$t[a].n)),an(e.c)),S("div.stats",{},r.map(([a,o])=>S("span",{},a,S("b",{},o)))),S("div.skill",{},S("b",{},e.skill,S("small",{},`\u9B54\u529B ${e.m[1]}`)),S("p",{},hr(e.d,e.v,-1)),S("p.atk",{},S("b",{},"\u666E\u653B"),Ni[t].n)),S("div.row",{},S("button.btn.blue",{onclick:()=>{this.cfg.face=t,this.saveCfg(),this.toast(`${e.n}\u73FE\u5728\u662F\u4F60\u7684\u982D\u50CF`),Dt("equip"),this.game.m&&!this.game.el.hidden&&this.game.players()}},"\u7576\u6211\u7684\u982D\u50CF"),S("button.btn.green",{onclick:()=>{Dt("back"),this.codex(0)}},"\u56DE\u5716\u9451"))],"one"),this.stage(t,s)}help(){let t=(e,i)=>S("section.hp",{},S("b",{},e),S("p",{},i));this.sheet("\u73A9\u6CD5",[t("\u76EE\u6A19","\u4F60\u548C 7 \u500B\u8C93\u5E6B\u6436\u540C\u4E00\u689D\u5DF7\u5B50\u3002\u6BCF\u500B\u8C93\u5E6B\u6709 100 \u9EDE\u5730\u76E4\uFF0C\u6253\u8F38\u6703\u6263\uFF0C\u6B78\u96F6\u5C31\u642C\u5BB6\u3002\u6490\u5230\u6700\u5F8C\u7684\u5C31\u662F\u5DF7\u5B50\u8001\u5927\u3002"),t("\u8CB7\u8C93","\u6BCF\u56DE\u5408\u7D19\u7BB1\u88E1\u6703\u4F86 5 \u96BB\u8C93\uFF0C\u7528\u5C0F\u9B5A\u4E7E\u5E36\u56DE\u5BB6\u3002\u540C\u6A23\u7684\u8C93\u6E4A 3 \u96BB\u6703\u5408\u6210 2 \u661F\uFF0C3 \u96BB 2 \u661F\u518D\u5408\u6210 3 \u661F\u3002"),t("\u64FA\u9663","\u5E7E\u7D1A\u5C31\u80FD\u653E\u5E7E\u96BB\u4E0A\u5834\u3002\u5766\u514B\u653E\u524D\u6392\uFF0C\u9060\u7A0B\u548C\u88DC\u8840\u653E\u5F8C\u6392\u3002\u5C0D\u624B\u7684\u9663\u578B\u5728\u4E0A\u534A\u908A\u770B\u5F97\u5230\uFF0C\u53EF\u4EE5\u91DD\u5C0D\u4ED6\u3002"),t("\u7F88\u7D46","\u6BCF\u96BB\u8C93\u6709\u300C\u5730\u76E4\u300D\u548C\u300C\u7FD2\u6027\u300D\u3002\u5834\u4E0A\u6E4A\u5230 2\u30014\u30016 \u96BB\u4E0D\u540C\u7684\u8C93\u5C31\u6703\u555F\u52D5\u52A0\u6210\u3002"),t("\u5C0F\u9B5A\u4E7E","\u6BCF\u56DE\u5408\u56FA\u5B9A 5 \u689D\uFF0C\u5B58\u6B3E\u6BCF 10 \u689D\u591A 1 \u689D\u5229\u606F\uFF0C\u6700\u591A 5 \u689D\u3002\u9023\u52DD\u6216\u9023\u6557\u90FD\u6709\u734E\u52F5\u3002"),t("\u88DD\u5099","\u6253\u5929\u6575\u6703\u6389\u6750\u6599\u3002\u62D6\u5230\u8C93\u8EAB\u4E0A\uFF0C\u5169\u500B\u6750\u6599\u81EA\u52D5\u5408\u6210\u3002\u6BCF\u96BB\u8C93\u6700\u591A\u5E36 3 \u4EF6\u3002"),t("\u6478\u8C93","\u9EDE\u4E00\u4E0B\u8C93\uFF0C\u4ED6\u6703\u793A\u7BC4\u666E\u653B\u3002\u6309\u4F4F\u4E0D\u653E\uFF0C\u4ED6\u6703\u547C\u5695\u3002\u4E00\u76F4\u6233\u4ED6\uFF0C\u4ED6\u6703\u751F\u6C23\u3002"),t("\u7D19\u7BB1","\u8C93\u4E0D\u6703\u53D7\u50B7\u3002\u88AB\u6253\u5012\u7684\u8C93\u6703\u88AB\u7D19\u7BB1\u6536\u8D70\uFF0C\u4E0B\u4E00\u56DE\u5408\u5C31\u56DE\u4F86\u4E86\u3002"),t("\u9375\u76E4","D \u63DB\u8C93\uFF0CF \u5347\u7D1A\uFF0C1 \u5230 5 \u8CB7\u8C93\uFF0CE \u9001\u990A\uFF0C\u7A7A\u767D\u9375\u958B\u6230\u3002")],"helps")}records(){let t=this.rec,e=t.games||1;this.sheet("\u6230\u7E3E",[S("div.stats.big",{},[["\u73A9\u904E",t.games],["\u7B2C\u4E00\u540D",t.win],["\u524D\u56DB\u540D",t.top4],["\u524D\u56DB\u7387",t.games?Math.round(t.top4/e*100)+"%":"\u9084\u6C92\u6709"]].map(([i,s])=>S("span",{},i,S("b",{},s)))),t.hist.length?S("div.hist",{},t.hist.map(i=>S("div.hr.p"+i.p,{},S("b",{},`\u7B2C ${i.p} \u540D`),S("span",{},i.u.map(s=>S("i.u",{},Ri(s[0]),aa(s[1])))),S("small",{},`${qf[i.l]?.[0]||""}\u3000${i.r}`)))):S("p.lead",{},"\u9084\u6C92\u6709\u7D00\u9304\u3002\u6253\u5B8C\u4E00\u5C40\uFF0C\u9019\u88E1\u6703\u7559\u4E0B\u4F60\u7684\u9663\u5BB9\u3002")],"recs")}settings(){let t=this.cfg,e=!this.game.el.hidden&&this.game.state!=="over",i=(r,a)=>S("label.sl",{},S("span",{},r),S("input",{type:"range",min:0,max:100,value:t[a]*100,oninput:o=>{t[a]=o.target.value/100,qc(),Hf({[a]:t[a]}),this.saveCfg()},onchange:()=>a==="s"?Dt("box"):a==="v"&&ys(t.face||"pingan")})),s=(r,a,o)=>{let l=S("div.seg"),c=()=>Pe(l,...o.map((h,f)=>S("button"+(f===+t[a]?".on":""),{onclick:()=>{t[a]=f,this.saveCfg(),this.scale=1,this.was=this.slow=0,this.capped=!1,this.quality(),this.game.layout(),Dt("tap"),c()}},h)));return c(),S("div.sl",{},S("span",{},r),l)};this.sheet("\u8A2D\u5B9A",[i("\u8C93\u53EB","v"),i("\u97F3\u6548","s"),i("\u97F3\u6A02","m"),s("\u756B\u8CEA","q",["\u7701\u96FB","\u6A19\u6E96","\u7CBE\u7DFB"]),s("\u6230\u9B25\u93E1\u982D","cam",["\u5168\u666F","\u9760\u8FD1"]),s("\u50B7\u5BB3\u6578\u5B57","num",["\u95DC","\u958B"]),s("\u756B\u9762\u9707\u52D5","shk",["\u95DC","\u958B"]),e?S("div.row",{},S("button.btn.green",{onclick:()=>{Dt("tap"),this.game.state==="plan"&&this.game.save(),this.title()}},"\u5B58\u6A94\u56DE\u4E3B\u9078\u55AE"),S("button.btn.red",{onclick:()=>this.ask("\u653E\u68C4\u9019\u4E00\u5C40\uFF1F","\u9032\u5EA6\u6703\u6D88\u5931\u3002","\u653E\u68C4",()=>{localStorage.removeItem("xmzq_save"),this.title()})},"\u653E\u68C4\u9019\u5C40")):S("button.btn.green",{onclick:()=>{t.tutDone=0,this.saveCfg(),this.toast("\u4E0B\u4E00\u5C40\u6703\u91CD\u65B0\u6559\u5B78"),Dt("tap")}},"\u518D\u770B\u4E00\u6B21\u65B0\u624B\u6559\u5B78"),S("button.lnk",{onclick:()=>{Dt("tap"),this.credits()}},"\u8C93\u53EB\u8072\u662F\u8AB0\u9304\u7684"),S("p.ver",{},`\u7248\u672C ${globalThis.__V}`)],"sets")}async credits(){let t=S("div.cr8",{},S("p.lead",{},"\u904A\u6232\u88E1\u7684\u8C93\u53EB\u90FD\u662F\u771F\u8C93\u9304\u97F3\uFF0C\u7531\u9019\u4E9B\u4EBA\u516C\u958B\u5206\u4EAB\u3002\u6211\u5011\u526A\u77ED\u3001\u53BB\u96DC\u97F3\uFF0C\u4E5F\u8ABF\u4E86\u97F3\u91CF\u548C\u97F3\u9AD8\u3002"));this.sheet("\u8C93\u53EB\u8072\u662F\u8AB0\u9304\u7684",[t]);try{let e=await(await fetch("app/snd/credits.json?v="+globalThis.__V)).json();for(let i of e)t.append(S("a",{href:i.u,target:"_blank",rel:"noopener"},S("b",{},i.by),S("span",{},i.t),S("small",{},i.lic)))}catch{t.append(S("p",{},"\u540D\u55AE\u8B80\u4E0D\u5230\uFF0C\u9023\u4E0A\u7DB2\u8DEF\u518D\u6253\u958B\u4E00\u6B21\u3002"))}}record(t,e){let i=this.rec,s=e.players[0],r=(s.units.length?s.units:s.grave||[]).filter(a=>a.pos<24).sort((a,o)=>o.star-a.star||Ft[o.id].c-Ft[a.id].c).map(a=>[a.id,a.star]);i.games++,t===1&&i.win++,t<=4&&i.top4++,i.hist.unshift({p:t,u:r,l:e.level,r:lo(e.round).join("-")}),i.hist.length=Math.min(i.hist.length,20),Xf("xmzq_rec",i)}result(t){let e=t.players[0],i=["","\u6574\u689D\u5DF7\u5B50\u90FD\u662F\u4F60\u7684","\u53EA\u5DEE\u4E00\u6B65","\u7AD9\u7A69\u4E86\u81EA\u5DF1\u7684\u5730\u76E4","\u9084\u6709\u4E00\u584A\u5C4B\u7C37","\u9694\u58C1\u5DF7\u5B50\u4E5F\u4E0D\u932F","\u5148\u627E\u500B\u7D19\u7BB1\u8EB2\u96E8","\u4E0B\u6B21\u591A\u5B58\u9EDE\u9B5A","\u4ECA\u5929\u51FA\u9580\u5FD8\u4E86\u770B\u9EC3\u66C6"][e.place],s=[...t.players].sort((r,a)=>r.place-a.place);this.game.close(),this.modal(S("div.over.p"+e.place,{},S("h2",{},`\u7B2C ${e.place} \u540D`),S("p",{},i),S("div.rank",{},s.map(r=>S("div.rk"+(r.i?"":".me"),{},S("b",{},r.place),S("span.disc",{style:{"--c":r.i?$t[r.clan].col:"#3f8f7a"}},Ri(r.i?oo[r.clan].boss:this.cfg.face)),S("em",{},r.i?r.n:"\u4F60"),S("span.us",{},(r.units.length?r.units:r.grave||[]).filter(a=>a.pos<24).sort((a,o)=>o.star-a.star||Ft[o.id].c-Ft[a.id].c).slice(0,10).map(a=>S("i.u",{},Ri(a.id),aa(a.star))))))),S("div.row",{},S("button.btn.green",{onclick:()=>{Dt("tap"),this.title()}},"\u56DE\u4E3B\u9078\u55AE"),S("button.btn.red",{onclick:()=>{Dt("battle"),this.unmodal(),this.game.start(this.cfg.lv)}},"\u518D\u4F86\u4E00\u5C40"))),"fin")}},V0=globalThis.__app=new jf;V0.__cat=n=>Ft[n];V0.boot();"serviceWorker"in navigator&&location.protocol==="https:"&&navigator.serviceWorker.register("sw.js").then(()=>navigator.serviceWorker.ready).then(n=>{navigator.connection?.saveData||setTimeout(()=>n.active?.postMessage("all"),5e3)}).catch(()=>{});
