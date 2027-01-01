/*! 巷貓戰棋 MIT. Uses three.js and meshoptimizer (MIT), see app/licenses.txt */
var ru=0,Qc=1,au=2;var ha=1,ou=2,mr=3,Ni=0,$e=1,Dn=2,Ds=0,gr=1,th=2,eh=3,ih=4,Jo=5;var Ns=100,lu=101,cu=102,hu=103,fu=104,uu=200,fa=201,du=202,pu=203,nh=204,br=205,mu=206,gu=207,bu=208,vu=209,xu=210,_u=211,yu=212,Mu=213,Su=214,xo=0,_o=1,yo=2,lr=3,Mo=4,So=5,wo=6,To=7,sh=0,wu=1,Tu=2,Nn=0,rh=1,ah=2,oh=3,lh=4,ch=5,hh=6,fh=7;var uh=300,Jn=301,cs=302,ua=303,da=304,cr=1e3,wn=1001,Eo=1002,Le=1003,Zo=1004;var dh=1005;var ni=1006,Eu=1007;var wi=1008;var Fi=1009,ph=1010,mh=1011,vr=1012,$o=1013,ki=1014,Ui=1015,un=1016,Qo=1017,tl=1018,Fs=1020,gh=35902,bh=35899,vh=1021,xh=1022,dn=1023,An=1026,Fn=1027,el=1028,il=1029,hs=1030,nl=1031;var sl=1033,pa=33776,ma=33777,ga=33778,ba=33779,rl=35840,al=35841,ol=35842,ll=35843,cl=36196,hl=37492,fl=37496,ul=37488,dl=37489,va=37490,pl=37491,ml=37808,gl=37809,bl=37810,vl=37811,xl=37812,_l=37813,yl=37814,Ml=37815,Sl=37816,wl=37817,Tl=37818,El=37819,Al=37820,Rl=37821,Cl=36492,Pl=36494,Il=36495,Ll=36283,Dl=36284,xa=36285,Nl=36286;var jr=2300,Ao=2301,bo=2302,jc=2303,Kc=2400,Yc=2401,Jc=2402;var Au=3200;var _h=0,Ru=1,fi="",Li="srgb",Kn="srgb-linear",Kr="linear",ue="srgb";var vo=7680;var Cu=519,Pu=512,Iu=513,Lu=514,_a=515,Du=516,Nu=517,yh=518,Mh=519,Fu=35044,Fl=35048;var Zi="300 es",Yi=2e3,Yr=2001;function Mp(n){for(let t=n.length-1;t>=0;--t)if(n[t]>=65535)return!0;return!1}var Sp={Int8Array,Uint8Array,Uint8ClampedArray,Int16Array,Uint16Array,Int32Array,Uint32Array,Float32Array,Float64Array};typeof Float16Array<"u"&&(Sp.Float16Array=Float16Array);function wp(n){return ArrayBuffer.isView(n)&&!(n instanceof DataView)}function Jr(n){return document.createElementNS("http://www.w3.org/1999/xhtml",n)}function ku(){let n=Jr("canvas");return n.style.display="block",n}var Df={},hr=null;function Sh(...n){let t="THREE."+n.shift();hr?hr("log",t,...n):console.log(t,...n)}function Uu(n){let t=n[0];if(typeof t=="string"&&t.startsWith("TSL:")){let e=n[1];e&&e.isStackTrace?n[0]+=" "+e.getLocation():n[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return n}function Gt(...n){n=Uu(n);let t="THREE."+n.shift();if(hr)hr("warn",t,...n);else{let e=n[0];e&&e.isStackTrace?console.warn(e.getError(t)):console.warn(t,...n)}}function zt(...n){n=Uu(n);let t="THREE."+n.shift();if(hr)hr("error",t,...n);else{let e=n[0];e&&e.isStackTrace?console.error(e.getError(t)):console.error(t,...n)}}function Tn(...n){let t=n.join(" ");t in Df||(Df[t]=!0,Gt(...n))}function Ou(n,t,e){return new Promise(function(i,s){function r(){switch(n.clientWaitSync(t,n.SYNC_FLUSH_COMMANDS_BIT,0)){case n.WAIT_FAILED:s();break;case n.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:i()}}setTimeout(r,e)})}var zu={[xo]:xo,[yo]:wo,[Mo]:Mo,[lr]:So,[_o]:_o,[wo]:yo,[To]:To,[So]:lr},Rn=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let i=this._listeners;i[t]===void 0&&(i[t]=[]),i[t].indexOf(e)===-1&&i[t].push(e)}hasEventListener(t,e){let i=this._listeners;return i===void 0?!1:i[t]!==void 0&&i[t].indexOf(e)!==-1}removeEventListener(t,e){let i=this._listeners;if(i===void 0)return;let s=i[t];if(s!==void 0){let r=s.indexOf(e);r!==-1&&s.splice(r,1)}}dispatchEvent(t){let e=this._listeners;if(e===void 0)return;let i=e[t.type];if(i!==void 0){t.target=this;let s=i.slice(0);for(let r=0,a=s.length;r<a;r++)s[r].call(this,t);t.target=null}}},ci=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var wc=Math.PI/180,Ro=180/Math.PI;function ya(){let n=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(ci[n&255]+ci[n>>8&255]+ci[n>>16&255]+ci[n>>24&255]+"-"+ci[t&255]+ci[t>>8&255]+"-"+ci[t>>16&15|64]+ci[t>>24&255]+"-"+ci[e&63|128]+ci[e>>8&255]+"-"+ci[e>>16&255]+ci[e>>24&255]+ci[i&255]+ci[i>>8&255]+ci[i>>16&255]+ci[i>>24&255]).toLowerCase()}function oe(n,t,e){return Math.max(t,Math.min(e,n))}function Tp(n,t){return(n%t+t)%t}function Tc(n,t,e){return(1-e)*n+e*t}function kl(n){return Math.pow(2,Math.floor(Math.log2(n)))}function wh(n){switch(n.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function Ep(n,t){if(t.constructor===Float32Array||typeof Float16Array<"u"&&t.constructor===Float16Array)return n;let e=wh(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(n/e,-1)}function Ap(n,t){if(t.constructor===Float32Array||typeof Float16Array<"u"&&t.constructor===Float16Array)return n;let e=wh(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(n*e)}var Ch=class Ch{constructor(t=0,e=0){this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("THREE.Vector2: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,i=this.y,s=t.elements;return this.x=s[0]*e+s[3]*i+s[6],this.y=s[1]*e+s[4]*i+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=oe(this.x,t.x,e.x),this.y=oe(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=oe(this.x,t,e),this.y=oe(this.y,t,e),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(oe(i,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let i=this.dot(t)/e;return Math.acos(oe(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,i=this.y-t.y;return e*e+i*i}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let i=Math.cos(e),s=Math.sin(e),r=this.x-t.x,a=this.y-t.y;return this.x=r*i-a*s+t.x,this.y=r*s+a*i+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}};Ch.prototype.isVector2=!0;var Qt=Ch,Ze=class{constructor(t=0,e=0,i=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=i,this._w=s}static slerpFlat(t,e,i,s,r,a,o){let l=i[s+0],c=i[s+1],h=i[s+2],f=i[s+3],u=r[a+0],d=r[a+1],m=r[a+2],v=r[a+3];if(f!==v||l!==u||c!==d||h!==m){let p=l*u+c*d+h*m+f*v;p<0&&(u=-u,d=-d,m=-m,v=-v,p=-p);let g=1-o;if(p<.9995){let x=Math.acos(p),A=Math.sin(x);g=Math.sin(g*x)/A,o=Math.sin(o*x)/A,l=l*g+u*o,c=c*g+d*o,h=h*g+m*o,f=f*g+v*o}else{l=l*g+u*o,c=c*g+d*o,h=h*g+m*o,f=f*g+v*o;let x=1/Math.sqrt(l*l+c*c+h*h+f*f);l*=x,c*=x,h*=x,f*=x}}t[e]=l,t[e+1]=c,t[e+2]=h,t[e+3]=f}static multiplyQuaternionsFlat(t,e,i,s,r,a){let o=i[s],l=i[s+1],c=i[s+2],h=i[s+3],f=r[a],u=r[a+1],d=r[a+2],m=r[a+3];return t[e]=o*m+h*f+l*d-c*u,t[e+1]=l*m+h*u+c*f-o*d,t[e+2]=c*m+h*d+o*u-l*f,t[e+3]=h*m-o*f-l*u-c*d,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,i,s){return this._x=t,this._y=e,this._z=i,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let i=t._x,s=t._y,r=t._z,a=t._order,o=Math.cos,l=Math.sin,c=o(i/2),h=o(s/2),f=o(r/2),u=l(i/2),d=l(s/2),m=l(r/2);switch(a){case"XYZ":this._x=u*h*f+c*d*m,this._y=c*d*f-u*h*m,this._z=c*h*m+u*d*f,this._w=c*h*f-u*d*m;break;case"YXZ":this._x=u*h*f+c*d*m,this._y=c*d*f-u*h*m,this._z=c*h*m-u*d*f,this._w=c*h*f+u*d*m;break;case"ZXY":this._x=u*h*f-c*d*m,this._y=c*d*f+u*h*m,this._z=c*h*m+u*d*f,this._w=c*h*f-u*d*m;break;case"ZYX":this._x=u*h*f-c*d*m,this._y=c*d*f+u*h*m,this._z=c*h*m-u*d*f,this._w=c*h*f+u*d*m;break;case"YZX":this._x=u*h*f+c*d*m,this._y=c*d*f+u*h*m,this._z=c*h*m-u*d*f,this._w=c*h*f-u*d*m;break;case"XZY":this._x=u*h*f-c*d*m,this._y=c*d*f-u*h*m,this._z=c*h*m+u*d*f,this._w=c*h*f+u*d*m;break;default:Gt("Quaternion: .setFromEuler() encountered an unknown order: "+a)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let i=e/2,s=Math.sin(i);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,i=e[0],s=e[4],r=e[8],a=e[1],o=e[5],l=e[9],c=e[2],h=e[6],f=e[10],u=i+o+f;if(u>0){let d=.5/Math.sqrt(u+1);this._w=.25/d,this._x=(h-l)*d,this._y=(r-c)*d,this._z=(a-s)*d}else if(i>o&&i>f){let d=2*Math.sqrt(1+i-o-f);this._w=(h-l)/d,this._x=.25*d,this._y=(s+a)/d,this._z=(r+c)/d}else if(o>f){let d=2*Math.sqrt(1+o-i-f);this._w=(r-c)/d,this._x=(s+a)/d,this._y=.25*d,this._z=(l+h)/d}else{let d=2*Math.sqrt(1+f-i-o);this._w=(a-s)/d,this._x=(r+c)/d,this._y=(l+h)/d,this._z=.25*d}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let i=t.dot(e)+1;return i<1e-8?(i=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=i):(this._x=0,this._y=-t.z,this._z=t.y,this._w=i)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=i),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(oe(this.dot(t),-1,1)))}rotateTowards(t,e){let i=this.angleTo(t);if(i===0)return this;let s=Math.min(1,e/i);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let i=t._x,s=t._y,r=t._z,a=t._w,o=e._x,l=e._y,c=e._z,h=e._w;return this._x=i*h+a*o+s*c-r*l,this._y=s*h+a*l+r*o-i*c,this._z=r*h+a*c+i*l-s*o,this._w=a*h-i*o-s*l-r*c,this._onChangeCallback(),this}slerp(t,e){let i=t._x,s=t._y,r=t._z,a=t._w,o=this.dot(t);o<0&&(i=-i,s=-s,r=-r,a=-a,o=-o);let l=1-e;if(o<.9995){let c=Math.acos(o),h=Math.sin(c);l=Math.sin(l*c)/h,e=Math.sin(e*c)/h,this._x=this._x*l+i*e,this._y=this._y*l+s*e,this._z=this._z*l+r*e,this._w=this._w*l+a*e,this._onChangeCallback()}else this._x=this._x*l+i*e,this._y=this._y*l+s*e,this._z=this._z*l+r*e,this._w=this._w*l+a*e,this.normalize();return this}slerpQuaternions(t,e,i){return this.copy(t).slerp(e,i)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),i=Math.random(),s=Math.sqrt(1-i),r=Math.sqrt(i);return this.set(s*Math.sin(t),s*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},Ph=class Ph{constructor(t=0,e=0,i=0){this.x=t,this.y=e,this.z=i}set(t,e,i){return i===void 0&&(i=this.z),this.x=t,this.y=e,this.z=i,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("THREE.Vector3: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(Nf.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(Nf.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,i=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[3]*i+r[6]*s,this.y=r[1]*e+r[4]*i+r[7]*s,this.z=r[2]*e+r[5]*i+r[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,i=this.y,s=this.z,r=t.elements,a=1/(r[3]*e+r[7]*i+r[11]*s+r[15]);return this.x=(r[0]*e+r[4]*i+r[8]*s+r[12])*a,this.y=(r[1]*e+r[5]*i+r[9]*s+r[13])*a,this.z=(r[2]*e+r[6]*i+r[10]*s+r[14])*a,this}applyQuaternion(t){let e=this.x,i=this.y,s=this.z,r=t.x,a=t.y,o=t.z,l=t.w,c=2*(a*s-o*i),h=2*(o*e-r*s),f=2*(r*i-a*e);return this.x=e+l*c+a*f-o*h,this.y=i+l*h+o*c-r*f,this.z=s+l*f+r*h-a*c,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,i=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[4]*i+r[8]*s,this.y=r[1]*e+r[5]*i+r[9]*s,this.z=r[2]*e+r[6]*i+r[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=oe(this.x,t.x,e.x),this.y=oe(this.y,t.y,e.y),this.z=oe(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=oe(this.x,t,e),this.y=oe(this.y,t,e),this.z=oe(this.z,t,e),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(oe(i,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this.z=t.z+(e.z-t.z)*i,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let i=t.x,s=t.y,r=t.z,a=e.x,o=e.y,l=e.z;return this.x=s*l-r*o,this.y=r*a-i*l,this.z=i*o-s*a,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let i=t.dot(this)/e;return this.copy(t).multiplyScalar(i)}projectOnPlane(t){return Ec.copy(this).projectOnVector(t),this.sub(Ec)}reflect(t){return this.sub(Ec.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let i=this.dot(t)/e;return Math.acos(oe(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,i=this.y-t.y,s=this.z-t.z;return e*e+i*i+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,i){let s=Math.sin(e)*t;return this.x=s*Math.sin(i),this.y=Math.cos(e)*t,this.z=s*Math.cos(i),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,i){return this.x=t*Math.sin(e),this.y=i,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),i=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=i,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,i=Math.sqrt(1-e*e);return this.x=i*Math.cos(t),this.y=e,this.z=i*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}};Ph.prototype.isVector3=!0;var U=Ph,Ec=new U,Nf=new Ze,Ih=class Ih{constructor(t,e,i,s,r,a,o,l,c){this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,i,s,r,a,o,l,c)}set(t,e,i,s,r,a,o,l,c){let h=this.elements;return h[0]=t,h[1]=s,h[2]=o,h[3]=e,h[4]=r,h[5]=l,h[6]=i,h[7]=a,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,i=t.elements;return e[0]=i[0],e[1]=i[1],e[2]=i[2],e[3]=i[3],e[4]=i[4],e[5]=i[5],e[6]=i[6],e[7]=i[7],e[8]=i[8],this}extractBasis(t,e,i){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let i=t.elements,s=e.elements,r=this.elements,a=i[0],o=i[3],l=i[6],c=i[1],h=i[4],f=i[7],u=i[2],d=i[5],m=i[8],v=s[0],p=s[3],g=s[6],x=s[1],A=s[4],S=s[7],E=s[2],T=s[5],b=s[8];return r[0]=a*v+o*x+l*E,r[3]=a*p+o*A+l*T,r[6]=a*g+o*S+l*b,r[1]=c*v+h*x+f*E,r[4]=c*p+h*A+f*T,r[7]=c*g+h*S+f*b,r[2]=u*v+d*x+m*E,r[5]=u*p+d*A+m*T,r[8]=u*g+d*S+m*b,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],i=t[1],s=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],h=t[8];return e*a*h-e*o*c-i*r*h+i*o*l+s*r*c-s*a*l}invert(){let t=this.elements,e=t[0],i=t[1],s=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],h=t[8],f=h*a-o*c,u=o*l-h*r,d=c*r-a*l,m=e*f+i*u+s*d;if(m===0)return this.set(0,0,0,0,0,0,0,0,0);let v=1/m;return t[0]=f*v,t[1]=(s*c-h*i)*v,t[2]=(o*i-s*a)*v,t[3]=u*v,t[4]=(h*e-s*l)*v,t[5]=(s*r-o*e)*v,t[6]=d*v,t[7]=(i*l-c*e)*v,t[8]=(a*e-i*r)*v,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,i,s,r,a,o){let l=Math.cos(r),c=Math.sin(r);return this.set(i*l,i*c,-i*(l*a+c*o)+a+t,-s*c,s*l,-s*(-c*a+l*o)+o+e,0,0,1),this}scale(t,e){return Tn("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(Ac.makeScale(t,e)),this}rotate(t){return Tn("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(Ac.makeRotation(-t)),this}translate(t,e){return Tn("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(Ac.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,-i,0,i,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,i=t.elements;for(let s=0;s<9;s++)if(e[s]!==i[s])return!1;return!0}fromArray(t,e=0){for(let i=0;i<9;i++)this.elements[i]=t[i+e];return this}toArray(t=[],e=0){let i=this.elements;return t[e]=i[0],t[e+1]=i[1],t[e+2]=i[2],t[e+3]=i[3],t[e+4]=i[4],t[e+5]=i[5],t[e+6]=i[6],t[e+7]=i[7],t[e+8]=i[8],t}clone(){return new this.constructor().fromArray(this.elements)}};Ih.prototype.isMatrix3=!0;var Ht=Ih,Ac=new Ht,Ff=new Ht().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),kf=new Ht().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function Rp(){let n={enabled:!0,workingColorSpace:Kn,spaces:{},convert:function(s,r,a){return this.enabled===!1||r===a||!r||!a||(this.spaces[r].transfer===ue&&(s.r=jn(s.r),s.g=jn(s.g),s.b=jn(s.b)),this.spaces[r].primaries!==this.spaces[a].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===ue&&(s.r=or(s.r),s.g=or(s.g),s.b=or(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===fi?Kr:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,a){return s.copy(this.spaces[a].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],i=[.3127,.329];return n.define({[Kn]:{primaries:t,whitePoint:i,transfer:Kr,toXYZ:Ff,fromXYZ:kf,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:Li},outputColorSpaceConfig:{drawingBufferColorSpace:Li}},[Li]:{primaries:t,whitePoint:i,transfer:ue,toXYZ:Ff,fromXYZ:kf,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:Li}}}),n}var ae=Rp();function jn(n){return n<.04045?n*.0773993808:Math.pow(n*.9478672986+.0521327014,2.4)}function or(n){return n<.0031308?n*12.92:1.055*Math.pow(n,.41666)-.055}var js,Co=class{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let i;if(t instanceof HTMLCanvasElement)i=t;else{js===void 0&&(js=Jr("canvas")),js.width=t.width,js.height=t.height;let s=js.getContext("2d");t instanceof ImageData?s.putImageData(t,0,0):s.drawImage(t,0,0,t.width,t.height),i=js}return i.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=Jr("canvas");e.width=t.width,e.height=t.height;let i=e.getContext("2d");i.drawImage(t,0,0,t.width,t.height);let s=i.getImageData(0,0,t.width,t.height),r=s.data;for(let a=0;a<r.length;a++)r[a]=jn(r[a]/255)*255;return i.putImageData(s,0,0),e}else if(t.data){let e=t.data.slice(0);for(let i=0;i<e.length;i++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[i]=Math.floor(jn(e[i]/255)*255):e[i]=jn(e[i]);return{data:e,width:t.width,height:t.height}}else return Gt("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},Cp=0,fr=class{constructor(t=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:Cp++}),this.uuid=ya(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){let e=this.data;return typeof HTMLVideoElement<"u"&&e instanceof HTMLVideoElement?t.set(e.videoWidth,e.videoHeight,0):typeof VideoFrame<"u"&&e instanceof VideoFrame?t.set(e.displayWidth,e.displayHeight,0):e!==null?t.set(e.width||0,e.height||0,e.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let i={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let a=0,o=s.length;a<o;a++)s[a].isDataTexture?r.push(Rc(s[a].image)):r.push(Rc(s[a]))}else r=Rc(s);i.url=r}return e||(t.images[this.uuid]=i),i}};function Rc(n){return typeof HTMLImageElement<"u"&&n instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&n instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&n instanceof ImageBitmap?Co.getDataURL(n):n.data?{data:Array.from(n.data),width:n.width,height:n.height,type:n.data.constructor.name}:(Gt("Texture: Unable to serialize Texture."),{})}var Pp=0,Cc=new U,xi=class n extends Rn{constructor(t=n.DEFAULT_IMAGE,e=n.DEFAULT_MAPPING,i=wn,s=wn,r=ni,a=wi,o=dn,l=Fi,c=n.DEFAULT_ANISOTROPY,h=fi){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Pp++}),this.uuid=ya(),this.name="",this.source=new fr(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=i,this.wrapT=s,this.magFilter=r,this.minFilter=a,this.anisotropy=c,this.format=o,this.internalFormat=null,this.type=l,this.offset=new Qt(0,0),this.repeat=new Qt(1,1),this.center=new Qt(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Ht,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(Cc).x}get height(){return this.source.getSize(Cc).y}get depth(){return this.source.getSize(Cc).z}get image(){return this.source.data}set image(t){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.normalized=t.normalized,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.mipmapsAutoUpdate=t.mipmapsAutoUpdate,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isPMREMTexture=t.isPMREMTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(let e in t){let i=t[e];if(i===void 0){Gt(`Texture.setValues(): parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){Gt(`Texture.setValues(): property '${e}' does not exist.`);continue}s&&i&&s.isVector2&&i.isVector2||s&&i&&s.isVector3&&i.isVector3||s&&i&&s.isMatrix3&&i.isMatrix3?s.copy(i):this[e]=i}}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let i={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),e||(t.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==uh)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case cr:t.x=t.x-Math.floor(t.x);break;case wn:t.x=t.x<0?0:1;break;case Eo:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case cr:t.y=t.y-Math.floor(t.y);break;case wn:t.y=t.y<0?0:1;break;case Eo:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};xi.DEFAULT_IMAGE=null;xi.DEFAULT_MAPPING=uh;xi.DEFAULT_ANISOTROPY=1;var Lh=class Lh{constructor(t=0,e=0,i=0,s=1){this.x=t,this.y=e,this.z=i,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,i,s){return this.x=t,this.y=e,this.z=i,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("THREE.Vector4: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,i=this.y,s=this.z,r=this.w,a=t.elements;return this.x=a[0]*e+a[4]*i+a[8]*s+a[12]*r,this.y=a[1]*e+a[5]*i+a[9]*s+a[13]*r,this.z=a[2]*e+a[6]*i+a[10]*s+a[14]*r,this.w=a[3]*e+a[7]*i+a[11]*s+a[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){let e=oe(t.w,-1,1);this.w=2*Math.acos(e);let i=Math.sqrt(1-e*e);return i<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/i,this.y=t.y/i,this.z=t.z/i),this}setAxisAngleFromRotationMatrix(t){let e,i,s,r,l=t.elements,c=l[0],h=l[4],f=l[8],u=l[1],d=l[5],m=l[9],v=l[2],p=l[6],g=l[10];if(Math.abs(h-u)<.01&&Math.abs(f-v)<.01&&Math.abs(m-p)<.01){if(Math.abs(h+u)<.1&&Math.abs(f+v)<.1&&Math.abs(m+p)<.1&&Math.abs(c+d+g-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let A=(c+1)/2,S=(d+1)/2,E=(g+1)/2,T=(h+u)/4,b=(f+v)/4,w=(m+p)/4;return A>S&&A>E?A<.01?(i=0,s=.707106781,r=.707106781):(i=Math.sqrt(A),s=T/i,r=b/i):S>E?S<.01?(i=.707106781,s=0,r=.707106781):(s=Math.sqrt(S),i=T/s,r=w/s):E<.01?(i=.707106781,s=.707106781,r=0):(r=Math.sqrt(E),i=b/r,s=w/r),this.set(i,s,r,e),this}let x=Math.sqrt((p-m)*(p-m)+(f-v)*(f-v)+(u-h)*(u-h));return Math.abs(x)<.001&&(x=1),this.x=(p-m)/x,this.y=(f-v)/x,this.z=(u-h)/x,this.w=Math.acos((c+d+g-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=oe(this.x,t.x,e.x),this.y=oe(this.y,t.y,e.y),this.z=oe(this.z,t.z,e.z),this.w=oe(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=oe(this.x,t,e),this.y=oe(this.y,t,e),this.z=oe(this.z,t,e),this.w=oe(this.w,t,e),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(oe(i,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this.z=t.z+(e.z-t.z)*i,this.w=t.w+(e.w-t.w)*i,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}};Lh.prototype.isVector4=!0;var le=Lh,Po=class extends Rn{constructor(t=1,e=1,i={}){super(),i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:ni,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},i),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=i.depth,this.scissor=new le(0,0,t,e),this.scissorTest=!1,this.viewport=new le(0,0,t,e),this.textures=[];let s=i.count;for(let r=0;r<s;r++)this.textures[r]=new xi({width:t,height:e,depth:i.depth}),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this._setTextureOptions(i),this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveColorBuffer=i.resolveColorBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this.storeMultisampledColorBuffer=i.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=i.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=i.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=i.depthTexture,this.samples=i.samples,this.multiview=i.multiview,this.useArrayDepthTexture=i.useArrayDepthTexture}_setTextureOptions(t={}){let e={minFilter:ni,generateMipmaps:!1,flipY:!1,internalFormat:null};t.mapping!==void 0&&(e.mapping=t.mapping),t.wrapS!==void 0&&(e.wrapS=t.wrapS),t.wrapT!==void 0&&(e.wrapT=t.wrapT),t.wrapR!==void 0&&(e.wrapR=t.wrapR),t.magFilter!==void 0&&(e.magFilter=t.magFilter),t.minFilter!==void 0&&(e.minFilter=t.minFilter),t.format!==void 0&&(e.format=t.format),t.type!==void 0&&(e.type=t.type),t.anisotropy!==void 0&&(e.anisotropy=t.anisotropy),t.colorSpace!==void 0&&(e.colorSpace=t.colorSpace),t.flipY!==void 0&&(e.flipY=t.flipY),t.generateMipmaps!==void 0&&(e.generateMipmaps=t.generateMipmaps),t.mipmapsAutoUpdate!==void 0&&(e.mipmapsAutoUpdate=t.mipmapsAutoUpdate),t.internalFormat!==void 0&&(e.internalFormat=t.internalFormat);for(let i=0;i<this.textures.length;i++)this.textures[i].setValues(e)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),t!==null&&t.renderTarget===null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,i=1){if(this.width!==t||this.height!==e||this.depth!==i){this.width=t,this.height=e,this.depth=i;for(let r=0,a=this.textures.length;r<a;r++){let o=this.textures[r],l=o.images?o.images[0]:o.image;l.width=t,l.height=e,l.depth=i,o.isData3DTexture!==!0&&(o.isArrayTexture=l.depth>1)}let s=this._depthTexture;this.textures.length===0&&s!==null&&s.renderTarget===this&&(s.image.width=t,s.image.height=e,s.image.depth=i),this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,i=t.textures.length;e<i;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;let s=Object.assign({},t.textures[e].image);this.textures[e].source=new fr(s)}if(this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveColorBuffer=t.resolveColorBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,this.storeMultisampledColorBuffer=t.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=t.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=t.storeMultisampledStencilBuffer,t.depthTexture!==null)if(t.depthTexture.renderTarget===t){let e=t.depthTexture.clone();e.renderTarget=null,this.depthTexture=e}else this.depthTexture=t.depthTexture;else this.depthTexture=null;return this.samples=t.samples,this.multiview=t.multiview,this.useArrayDepthTexture=t.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},_i=class extends Po{constructor(t=1,e=1,i={}){super(t,e,i),this.isWebGLRenderTarget=!0}},Zr=class extends xi{constructor(t=null,e=1,i=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:i,depth:s},this.magFilter=Le,this.minFilter=Le,this.wrapR=wn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}};var Io=class extends xi{constructor(t=null,e=1,i=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:i,depth:s},this.magFilter=Le,this.minFilter=Le,this.wrapR=wn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}};var Yo=class Yo{constructor(t,e,i,s,r,a,o,l,c,h,f,u,d,m,v,p){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,i,s,r,a,o,l,c,h,f,u,d,m,v,p)}set(t,e,i,s,r,a,o,l,c,h,f,u,d,m,v,p){let g=this.elements;return g[0]=t,g[4]=e,g[8]=i,g[12]=s,g[1]=r,g[5]=a,g[9]=o,g[13]=l,g[2]=c,g[6]=h,g[10]=f,g[14]=u,g[3]=d,g[7]=m,g[11]=v,g[15]=p,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new Yo().fromArray(this.elements)}copy(t){let e=this.elements,i=t.elements;return e[0]=i[0],e[1]=i[1],e[2]=i[2],e[3]=i[3],e[4]=i[4],e[5]=i[5],e[6]=i[6],e[7]=i[7],e[8]=i[8],e[9]=i[9],e[10]=i[10],e[11]=i[11],e[12]=i[12],e[13]=i[13],e[14]=i[14],e[15]=i[15],this}copyPosition(t){let e=this.elements,i=t.elements;return e[12]=i[12],e[13]=i[13],e[14]=i[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,i){return this.determinantAffine()===0?(t.set(1,0,0),e.set(0,1,0),i.set(0,0,1),this):(t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this)}makeBasis(t,e,i){return this.set(t.x,e.x,i.x,0,t.y,e.y,i.y,0,t.z,e.z,i.z,0,0,0,0,1),this}extractRotation(t){if(t.determinantAffine()===0)return this.identity();let e=this.elements,i=t.elements,s=1/Ks.setFromMatrixColumn(t,0).length(),r=1/Ks.setFromMatrixColumn(t,1).length(),a=1/Ks.setFromMatrixColumn(t,2).length();return e[0]=i[0]*s,e[1]=i[1]*s,e[2]=i[2]*s,e[3]=0,e[4]=i[4]*r,e[5]=i[5]*r,e[6]=i[6]*r,e[7]=0,e[8]=i[8]*a,e[9]=i[9]*a,e[10]=i[10]*a,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,i=t.x,s=t.y,r=t.z,a=Math.cos(i),o=Math.sin(i),l=Math.cos(s),c=Math.sin(s),h=Math.cos(r),f=Math.sin(r);if(t.order==="XYZ"){let u=a*h,d=a*f,m=o*h,v=o*f;e[0]=l*h,e[4]=-l*f,e[8]=c,e[1]=d+m*c,e[5]=u-v*c,e[9]=-o*l,e[2]=v-u*c,e[6]=m+d*c,e[10]=a*l}else if(t.order==="YXZ"){let u=l*h,d=l*f,m=c*h,v=c*f;e[0]=u+v*o,e[4]=m*o-d,e[8]=a*c,e[1]=a*f,e[5]=a*h,e[9]=-o,e[2]=d*o-m,e[6]=v+u*o,e[10]=a*l}else if(t.order==="ZXY"){let u=l*h,d=l*f,m=c*h,v=c*f;e[0]=u-v*o,e[4]=-a*f,e[8]=m+d*o,e[1]=d+m*o,e[5]=a*h,e[9]=v-u*o,e[2]=-a*c,e[6]=o,e[10]=a*l}else if(t.order==="ZYX"){let u=a*h,d=a*f,m=o*h,v=o*f;e[0]=l*h,e[4]=m*c-d,e[8]=u*c+v,e[1]=l*f,e[5]=v*c+u,e[9]=d*c-m,e[2]=-c,e[6]=o*l,e[10]=a*l}else if(t.order==="YZX"){let u=a*l,d=a*c,m=o*l,v=o*c;e[0]=l*h,e[4]=v-u*f,e[8]=m*f+d,e[1]=f,e[5]=a*h,e[9]=-o*h,e[2]=-c*h,e[6]=d*f+m,e[10]=u-v*f}else if(t.order==="XZY"){let u=a*l,d=a*c,m=o*l,v=o*c;e[0]=l*h,e[4]=-f,e[8]=c*h,e[1]=u*f+v,e[5]=a*h,e[9]=d*f-m,e[2]=m*f-d,e[6]=o*h,e[10]=v*f+u}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(Ip,t,Lp)}lookAt(t,e,i){let s=this.elements;return Pi.subVectors(t,e),Pi.lengthSq()===0&&(Pi.z=1),Pi.normalize(),is.crossVectors(i,Pi),is.lengthSq()===0&&(Math.abs(i.z)===1?Pi.x+=1e-4:Pi.z+=1e-4,Pi.normalize(),is.crossVectors(i,Pi)),is.normalize(),Wa.crossVectors(Pi,is),s[0]=is.x,s[4]=Wa.x,s[8]=Pi.x,s[1]=is.y,s[5]=Wa.y,s[9]=Pi.y,s[2]=is.z,s[6]=Wa.z,s[10]=Pi.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let i=t.elements,s=e.elements,r=this.elements,a=i[0],o=i[4],l=i[8],c=i[12],h=i[1],f=i[5],u=i[9],d=i[13],m=i[2],v=i[6],p=i[10],g=i[14],x=i[3],A=i[7],S=i[11],E=i[15],T=s[0],b=s[4],w=s[8],L=s[12],C=s[1],k=s[5],O=s[9],D=s[13],G=s[2],V=s[6],$=s[10],q=s[14],tt=s[3],X=s[7],et=s[11],xt=s[15];return r[0]=a*T+o*C+l*G+c*tt,r[4]=a*b+o*k+l*V+c*X,r[8]=a*w+o*O+l*$+c*et,r[12]=a*L+o*D+l*q+c*xt,r[1]=h*T+f*C+u*G+d*tt,r[5]=h*b+f*k+u*V+d*X,r[9]=h*w+f*O+u*$+d*et,r[13]=h*L+f*D+u*q+d*xt,r[2]=m*T+v*C+p*G+g*tt,r[6]=m*b+v*k+p*V+g*X,r[10]=m*w+v*O+p*$+g*et,r[14]=m*L+v*D+p*q+g*xt,r[3]=x*T+A*C+S*G+E*tt,r[7]=x*b+A*k+S*V+E*X,r[11]=x*w+A*O+S*$+E*et,r[15]=x*L+A*D+S*q+E*xt,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],i=t[4],s=t[8],r=t[12],a=t[1],o=t[5],l=t[9],c=t[13],h=t[2],f=t[6],u=t[10],d=t[14],m=t[3],v=t[7],p=t[11],g=t[15],x=l*d-c*u,A=o*d-c*f,S=o*u-l*f,E=a*d-c*h,T=a*u-l*h,b=a*f-o*h;return e*(v*x-p*A+g*S)-i*(m*x-p*E+g*T)+s*(m*A-v*E+g*b)-r*(m*S-v*T+p*b)}determinantAffine(){let t=this.elements,e=t[0],i=t[4],s=t[8],r=t[1],a=t[5],o=t[9],l=t[2],c=t[6],h=t[10];return e*(a*h-o*c)-i*(r*h-o*l)+s*(r*c-a*l)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,i){let s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=i),this}invert(){let t=this.elements,e=t[0],i=t[1],s=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],h=t[8],f=t[9],u=t[10],d=t[11],m=t[12],v=t[13],p=t[14],g=t[15],x=e*o-i*a,A=e*l-s*a,S=e*c-r*a,E=i*l-s*o,T=i*c-r*o,b=s*c-r*l,w=h*v-f*m,L=h*p-u*m,C=h*g-d*m,k=f*p-u*v,O=f*g-d*v,D=u*g-d*p,G=x*D-A*O+S*k+E*C-T*L+b*w;if(G===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let V=1/G;return t[0]=(o*D-l*O+c*k)*V,t[1]=(s*O-i*D-r*k)*V,t[2]=(v*b-p*T+g*E)*V,t[3]=(u*T-f*b-d*E)*V,t[4]=(l*C-a*D-c*L)*V,t[5]=(e*D-s*C+r*L)*V,t[6]=(p*S-m*b-g*A)*V,t[7]=(h*b-u*S+d*A)*V,t[8]=(a*O-o*C+c*w)*V,t[9]=(i*C-e*O-r*w)*V,t[10]=(m*T-v*S+g*x)*V,t[11]=(f*S-h*T-d*x)*V,t[12]=(o*L-a*k-l*w)*V,t[13]=(e*k-i*L+s*w)*V,t[14]=(v*A-m*E-p*x)*V,t[15]=(h*E-f*A+u*x)*V,this}scale(t){let e=this.elements,i=t.x,s=t.y,r=t.z;return e[0]*=i,e[4]*=s,e[8]*=r,e[1]*=i,e[5]*=s,e[9]*=r,e[2]*=i,e[6]*=s,e[10]*=r,e[3]*=i,e[7]*=s,e[11]*=r,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],i=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,i,s))}makeTranslation(t,e,i){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,i,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),i=Math.sin(t);return this.set(1,0,0,0,0,e,-i,0,0,i,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,0,i,0,0,1,0,0,-i,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,-i,0,0,i,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let i=Math.cos(e),s=Math.sin(e),r=1-i,a=t.x,o=t.y,l=t.z,c=r*a,h=r*o;return this.set(c*a+i,c*o-s*l,c*l+s*o,0,c*o+s*l,h*o+i,h*l-s*a,0,c*l-s*o,h*l+s*a,r*l*l+i,0,0,0,0,1),this}makeScale(t,e,i){return this.set(t,0,0,0,0,e,0,0,0,0,i,0,0,0,0,1),this}makeShear(t,e,i,s,r,a){return this.set(1,i,r,0,t,1,a,0,e,s,1,0,0,0,0,1),this}compose(t,e,i){let s=this.elements,r=e._x,a=e._y,o=e._z,l=e._w,c=r+r,h=a+a,f=o+o,u=r*c,d=r*h,m=r*f,v=a*h,p=a*f,g=o*f,x=l*c,A=l*h,S=l*f,E=i.x,T=i.y,b=i.z;return s[0]=(1-(v+g))*E,s[1]=(d+S)*E,s[2]=(m-A)*E,s[3]=0,s[4]=(d-S)*T,s[5]=(1-(u+g))*T,s[6]=(p+x)*T,s[7]=0,s[8]=(m+A)*b,s[9]=(p-x)*b,s[10]=(1-(u+v))*b,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,i){let s=this.elements;t.x=s[12],t.y=s[13],t.z=s[14];let r=this.determinantAffine();if(r===0)return i.set(1,1,1),e.identity(),this;let a=Ks.set(s[0],s[1],s[2]).length(),o=Ks.set(s[4],s[5],s[6]).length(),l=Ks.set(s[8],s[9],s[10]).length();r<0&&(a=-a),an.copy(this);let c=1/a,h=1/o,f=1/l;return an.elements[0]*=c,an.elements[1]*=c,an.elements[2]*=c,an.elements[4]*=h,an.elements[5]*=h,an.elements[6]*=h,an.elements[8]*=f,an.elements[9]*=f,an.elements[10]*=f,e.setFromRotationMatrix(an),i.x=a,i.y=o,i.z=l,this}makePerspective(t,e,i,s,r,a,o=Yi,l=!1){let c=this.elements,h=2*r/(e-t),f=2*r/(i-s),u=(e+t)/(e-t),d=(i+s)/(i-s),m,v;if(l)m=r/(a-r),v=a*r/(a-r);else if(o===Yi)m=-(a+r)/(a-r),v=-2*a*r/(a-r);else if(o===Yr)m=-a/(a-r),v=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return c[0]=h,c[4]=0,c[8]=u,c[12]=0,c[1]=0,c[5]=f,c[9]=d,c[13]=0,c[2]=0,c[6]=0,c[10]=m,c[14]=v,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(t,e,i,s,r,a,o=Yi,l=!1){let c=this.elements,h=2/(e-t),f=2/(i-s),u=-(e+t)/(e-t),d=-(i+s)/(i-s),m,v;if(l)m=1/(a-r),v=a/(a-r);else if(o===Yi)m=-2/(a-r),v=-(a+r)/(a-r);else if(o===Yr)m=-1/(a-r),v=-r/(a-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return c[0]=h,c[4]=0,c[8]=0,c[12]=u,c[1]=0,c[5]=f,c[9]=0,c[13]=d,c[2]=0,c[6]=0,c[10]=m,c[14]=v,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(t){let e=this.elements,i=t.elements;for(let s=0;s<16;s++)if(e[s]!==i[s])return!1;return!0}fromArray(t,e=0){for(let i=0;i<16;i++)this.elements[i]=t[i+e];return this}toArray(t=[],e=0){let i=this.elements;return t[e]=i[0],t[e+1]=i[1],t[e+2]=i[2],t[e+3]=i[3],t[e+4]=i[4],t[e+5]=i[5],t[e+6]=i[6],t[e+7]=i[7],t[e+8]=i[8],t[e+9]=i[9],t[e+10]=i[10],t[e+11]=i[11],t[e+12]=i[12],t[e+13]=i[13],t[e+14]=i[14],t[e+15]=i[15],t}};Yo.prototype.isMatrix4=!0;var Jt=Yo,Ks=new U,an=new Jt,Ip=new U(0,0,0),Lp=new U(1,1,1),is=new U,Wa=new U,Pi=new U,Uf=new Jt,Of=new Ze,si=class n{constructor(t=0,e=0,i=0,s=n.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=i,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,i,s=this._order){return this._x=t,this._y=e,this._z=i,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,i=!0){let s=t.elements,r=s[0],a=s[4],o=s[8],l=s[1],c=s[5],h=s[9],f=s[2],u=s[6],d=s[10];switch(e){case"XYZ":this._y=Math.asin(oe(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-h,d),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(u,c),this._z=0);break;case"YXZ":this._x=Math.asin(-oe(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(o,d),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-f,r),this._z=0);break;case"ZXY":this._x=Math.asin(oe(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(-f,d),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-oe(f,-1,1)),Math.abs(f)<.9999999?(this._x=Math.atan2(u,d),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-a,c));break;case"YZX":this._z=Math.asin(oe(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-f,r)):(this._x=0,this._y=Math.atan2(o,d));break;case"XZY":this._z=Math.asin(-oe(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(u,c),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-h,d),this._y=0);break;default:Gt("Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,i===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,i){return Uf.makeRotationFromQuaternion(t),this.setFromRotationMatrix(Uf,e,i)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return Of.setFromEuler(this),this.setFromQuaternion(Of,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};si.DEFAULT_ORDER="XYZ";var $r=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},Dp=0,zf=new U,Ys=new Ze,Hn=new Jt,qa=new U,Gr=new U,Np=new U,Fp=new Ze,Bf=new U(1,0,0),Gf=new U(0,1,0),Hf=new U(0,0,1),Vf={type:"added"},kp={type:"removed"},Js={type:"childadded",child:null},Pc={type:"childremoved",child:null},Ic=!0,Lc=!0,Cn=class n extends Rn{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Dp++}),this.uuid=ya(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=n.DEFAULT_UP.clone();let t=new U,e=new si,i=new Ze,s=new U(1,1,1);function r(){i.setFromEuler(e,!1)}function a(){e.setFromQuaternion(i,void 0,!1)}e._onChange(r),i._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new Jt},normalMatrix:{value:new Ht}}),this.matrix=new Jt,this.matrixWorld=new Jt,this.matrixAutoUpdate=Ic,this.matrixWorldAutoUpdate=Lc,this.matrixWorldNeedsUpdate=!1,this.layers=new $r,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return Ys.setFromAxisAngle(t,e),this.quaternion.multiply(Ys),this}rotateOnWorldAxis(t,e){return Ys.setFromAxisAngle(t,e),this.quaternion.premultiply(Ys),this}rotateX(t){return this.rotateOnAxis(Bf,t)}rotateY(t){return this.rotateOnAxis(Gf,t)}rotateZ(t){return this.rotateOnAxis(Hf,t)}translateOnAxis(t,e){return zf.copy(t).applyQuaternion(this.quaternion),this.position.add(zf.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(Bf,t)}translateY(t){return this.translateOnAxis(Gf,t)}translateZ(t){return this.translateOnAxis(Hf,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(Hn.copy(this.matrixWorld).invert())}lookAt(t,e,i){t.isVector3?qa.copy(t):qa.set(t,e,i);let s=this.parent;this.updateWorldMatrix(!0,!1),Gr.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Hn.lookAt(Gr,qa,this.up):Hn.lookAt(qa,Gr,this.up),this.quaternion.setFromRotationMatrix(Hn),s&&(Hn.extractRotation(s.matrixWorld),Ys.setFromRotationMatrix(Hn),this.quaternion.premultiply(Ys.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(zt("Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(Vf),Js.child=t,this.dispatchEvent(Js),Js.child=null):zt("Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(kp),Pc.child=t,this.dispatchEvent(Pc),Pc.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),Hn.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),Hn.multiply(t.parent.matrixWorld)),t.applyMatrix4(Hn),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(Vf),Js.child=t,this.dispatchEvent(Js),Js.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let i=0,s=this.children.length;i<s;i++){let a=this.children[i].getObjectByProperty(t,e);if(a!==void 0)return a}}getObjectsByProperty(t,e,i=[]){this[t]===e&&i.push(this);let s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].getObjectsByProperty(t,e,i);return i}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Gr,t,Np),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Gr,Fp,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(t){t(this);let e=this.children;for(let i=0,s=e.length;i<s;i++)e[i].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let i=0,s=e.length;i<s;i++)e[i].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let t=this.pivot;if(t!==null){let e=t.x,i=t.y,s=t.z,r=this.matrix.elements;r[12]+=e-r[0]*e-r[4]*i-r[8]*s,r[13]+=i-r[1]*e-r[5]*i-r[9]*s,r[14]+=s-r[2]*e-r[6]*i-r[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let i=0,s=e.length;i<s;i++)e[i].updateMatrixWorld(t)}updateWorldMatrix(t,e,i=!1){let s=this.parent;if(t===!0&&s!==null&&s.updateWorldMatrix(!0,!1)===!0&&(i=!0),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||i)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,i=!0),e===!0){let r=this.children;for(let a=0,o=r.length;a<o;a++)r[a].updateWorldMatrix(!1,!0,i)}return i}toJSON(t){let e=t===void 0||typeof t=="string",i={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,s.name=this.name,s.castShadow=this.castShadow,s.receiveShadow=this.receiveShadow,s.visible=this.visible,s.frustumCulled=this.frustumCulled,s.renderOrder=this.renderOrder,s.static=this.static,s.matrixAutoUpdate=this.matrixAutoUpdate,s.matrixWorldAutoUpdate=this.matrixWorldAutoUpdate,Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isMesh&&(s.count=this.count),this.isInstancedMesh&&(s.type="InstancedMesh",s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON()),this.morphTexture!==null&&(s.morphTexture=this.morphTexture.toJSON(t))),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(o=>({...o})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(t),s.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(t)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(t.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let l=o.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){let f=l[c];r(t.shapes,f)}else r(t.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let l=0,c=this.material.length;l<c;l++)o.push(r(t.materials,this.material[l]));s.material=o}else s.material=r(t.materials,this.material);if(this.children.length>0){s.children=[];for(let o=0;o<this.children.length;o++)s.children.push(this.children[o].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let o=0;o<this.animations.length;o++){let l=this.animations[o];s.animations.push(r(t.animations,l))}}if(e){let o=a(t.geometries),l=a(t.materials),c=a(t.textures),h=a(t.images),f=a(t.shapes),u=a(t.skeletons),d=a(t.animations),m=a(t.nodes);o.length>0&&(i.geometries=o),l.length>0&&(i.materials=l),c.length>0&&(i.textures=c),h.length>0&&(i.images=h),f.length>0&&(i.shapes=f),u.length>0&&(i.skeletons=u),d.length>0&&(i.animations=d),m.length>0&&(i.nodes=m)}return i.object=s,i;function a(o){let l=[];for(let c in o){let h=o[c];delete h.metadata,l.push(h)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.pivot=t.pivot!==null?t.pivot.clone():null,this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.static=t.static,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let i=0;i<t.children.length;i++){let s=t.children[i];this.add(s.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}static get DEFAULT_MATRIX_AUTO_UPDATE(){return Tn('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),Ic}static set DEFAULT_MATRIX_AUTO_UPDATE(t){Tn('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),Ic=t}static get DEFAULT_MATRIX_WORLD_AUTO_UPDATE(){return Tn('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),Lc}static set DEFAULT_MATRIX_WORLD_AUTO_UPDATE(t){Tn('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),Lc=t}};Cn.DEFAULT_UP=new U(0,1,0);var En=class extends Cn{constructor(){super(),this.isGroup=!0,this.type="Group"}},Up={type:"move"},ur=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new En,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new En,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new U,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new U),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new En,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new U,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new U,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let i of t.hand.values())this._getHandJoint(e,i)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,i){let s=null,r=null,a=null,o=this._targetRay,l=this._grip,c=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(c&&t.hand){a=!0;for(let v of t.hand.values()){let p=e.getJointPose(v,i),g=this._getHandJoint(c,v);p!==null&&(g.matrix.fromArray(p.transform.matrix),g.matrix.decompose(g.position,g.quaternion,g.scale),g.matrixWorldNeedsUpdate=!0,g.jointRadius=p.radius),g.visible=p!==null}let h=c.joints["index-finger-tip"],f=c.joints["thumb-tip"],u=h.position.distanceTo(f.position),d=.02,m=.005;c.inputState.pinching&&u>d+m?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!c.inputState.pinching&&u<=d-m&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else l!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,i),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.quaternion,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1,l.eventsEnabled&&l.dispatchEvent({type:"gripUpdated",data:t,target:this})));o!==null&&(s=e.getPose(t.targetRaySpace,i),s===null&&r!==null&&(s=r),s!==null&&(o.matrix.fromArray(s.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.matrixWorldNeedsUpdate=!0,s.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(s.linearVelocity)):o.hasLinearVelocity=!1,s.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(s.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(Up)))}return o!==null&&(o.visible=s!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let i=new En;i.matrixAutoUpdate=!1,i.visible=!1,t.joints[e.jointName]=i,t.add(i)}return t.joints[e.jointName]}},Bu={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},on={h:0,s:0,l:0},Ss={h:0,s:0,l:0};function Dc(n,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?n+(t-n)*6*e:e<1/2?t:e<2/3?n+(t-n)*6*(2/3-e):n}var Vt=class{constructor(t,e,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,i)}set(t,e,i){if(e===void 0&&i===void 0){let s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,i);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=Li){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,ae.colorSpaceToWorking(this,e),this}setRGB(t,e,i,s=ae.workingColorSpace){return this.r=t,this.g=e,this.b=i,ae.colorSpaceToWorking(this,s),this}setHSL(t,e,i,s=ae.workingColorSpace){if(t=Tp(t,1),e=oe(e,0,1),i=oe(i,0,1),e===0)this.r=this.g=this.b=i;else{let r=i<=.5?i*(1+e):i+e-i*e,a=2*i-r;this.r=Dc(a,r,t+1/3),this.g=Dc(a,r,t),this.b=Dc(a,r,t-1/3)}return ae.colorSpaceToWorking(this,s),this}setStyle(t,e=Li){function i(r){r!==void 0&&parseFloat(r)<1&&Gt("Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let r,a=s[1],o=s[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return i(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return i(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,e);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return i(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:Gt("Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){let r=s[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(a===6)return this.setHex(parseInt(r,16),e);Gt("Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=Li){let i=Bu[t.toLowerCase()];return i!==void 0?this.setHex(i,e):Gt("Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=jn(t.r),this.g=jn(t.g),this.b=jn(t.b),this}copyLinearToSRGB(t){return this.r=or(t.r),this.g=or(t.g),this.b=or(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=Li){return ae.workingToColorSpace(hi.copy(this),t),Math.round(oe(hi.r*255,0,255))*65536+Math.round(oe(hi.g*255,0,255))*256+Math.round(oe(hi.b*255,0,255))}getHexString(t=Li){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=ae.workingColorSpace){ae.workingToColorSpace(hi.copy(this),e);let i=hi.r,s=hi.g,r=hi.b,a=Math.max(i,s,r),o=Math.min(i,s,r),l,c,h=(o+a)/2;if(o===a)l=0,c=0;else{let f=a-o;switch(c=h<=.5?f/(a+o):f/(2-a-o),a){case i:l=(s-r)/f+(s<r?6:0);break;case s:l=(r-i)/f+2;break;case r:l=(i-s)/f+4;break}l/=6}return t.h=l,t.s=c,t.l=h,t}getRGB(t,e=ae.workingColorSpace){return ae.workingToColorSpace(hi.copy(this),e),t.r=hi.r,t.g=hi.g,t.b=hi.b,t}getStyle(t=Li){ae.workingToColorSpace(hi.copy(this),t);let e=hi.r,i=hi.g,s=hi.b;return t!==Li?`color(${t} ${e.toFixed(3)} ${i.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(i*255)},${Math.round(s*255)})`}offsetHSL(t,e,i){return this.getHSL(on),this.setHSL(on.h+t,on.s+e,on.l+i)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,i){return this.r=t.r+(e.r-t.r)*i,this.g=t.g+(e.g-t.g)*i,this.b=t.b+(e.b-t.b)*i,this}lerpHSL(t,e){this.getHSL(on),t.getHSL(Ss),on.s===0&&(on.h=Ss.h),Ss.s===0&&(Ss.h=on.h);let i=Tc(on.h,Ss.h,e),s=Tc(on.s,Ss.s,e),r=Tc(on.l,Ss.l,e);return this.setHSL(i,s,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,i=this.g,s=this.b,r=t.elements;return this.r=r[0]*e+r[3]*i+r[6]*s,this.g=r[1]*e+r[4]*i+r[7]*s,this.b=r[2]*e+r[5]*i+r[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},hi=new Vt;Vt.NAMES=Bu;var Rs=class extends Cn{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new si,this.environmentIntensity=1,this.environmentRotation=new si,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),this.background=t.background!==null?t.background.clone():null,this.environment=t.environment!==null?t.environment.clone():null,this.fog=t.fog!==null?t.fog.clone():null,this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),this.overrideMaterial=t.overrideMaterial!==null?t.overrideMaterial.clone():null,this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),e.object.backgroundBlurriness=this.backgroundBlurriness,e.object.backgroundIntensity=this.backgroundIntensity,e.object.backgroundRotation=this.backgroundRotation.toArray(),e.object.environmentIntensity=this.environmentIntensity,e.object.environmentRotation=this.environmentRotation.toArray(),e}},ln=new U,Vn=new U,Nc=new U,Wn=new U,Zs=new U,$s=new U,Wf=new U,Fc=new U,kc=new U,Uc=new U,Oc=new le,zc=new le,Bc=new le,Qr=class n{constructor(t=new U,e=new U,i=new U){this.a=t,this.b=e,this.c=i}static getNormal(t,e,i,s){s.subVectors(i,e),ln.subVectors(t,e),s.cross(ln);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(t,e,i,s,r){ln.subVectors(s,e),Vn.subVectors(i,e),Nc.subVectors(t,e);let a=ln.dot(ln),o=ln.dot(Vn),l=ln.dot(Nc),c=Vn.dot(Vn),h=Vn.dot(Nc),f=a*c-o*o;if(f===0)return r.set(0,0,0),null;let u=1/f,d=(c*l-o*h)*u,m=(a*h-o*l)*u;return r.set(1-d-m,m,d)}static containsPoint(t,e,i,s){return this.getBarycoord(t,e,i,s,Wn)===null?!1:Wn.x>=0&&Wn.y>=0&&Wn.x+Wn.y<=1}static getInterpolation(t,e,i,s,r,a,o,l){return this.getBarycoord(t,e,i,s,Wn)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,Wn.x),l.addScaledVector(a,Wn.y),l.addScaledVector(o,Wn.z),l)}static getInterpolatedAttribute(t,e,i,s,r,a){return Oc.setScalar(0),zc.setScalar(0),Bc.setScalar(0),Oc.fromBufferAttribute(t,e),zc.fromBufferAttribute(t,i),Bc.fromBufferAttribute(t,s),a.setScalar(0),a.addScaledVector(Oc,r.x),a.addScaledVector(zc,r.y),a.addScaledVector(Bc,r.z),a}static isFrontFacing(t,e,i,s){return ln.subVectors(i,e),Vn.subVectors(t,e),ln.cross(Vn).dot(s)<0}set(t,e,i){return this.a.copy(t),this.b.copy(e),this.c.copy(i),this}setFromPointsAndIndices(t,e,i,s){return this.a.copy(t[e]),this.b.copy(t[i]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,i,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,i),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return ln.subVectors(this.c,this.b),Vn.subVectors(this.a,this.b),ln.cross(Vn).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return n.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return n.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,i,s,r){return n.getInterpolation(t,this.a,this.b,this.c,e,i,s,r)}containsPoint(t){return n.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return n.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let i=this.a,s=this.b,r=this.c,a,o;Zs.subVectors(s,i),$s.subVectors(r,i),Fc.subVectors(t,i);let l=Zs.dot(Fc),c=$s.dot(Fc);if(l<=0&&c<=0)return e.copy(i);kc.subVectors(t,s);let h=Zs.dot(kc),f=$s.dot(kc);if(h>=0&&f<=h)return e.copy(s);let u=l*f-h*c;if(u<=0&&l>=0&&h<=0&&l-h>0)return a=l/(l-h),e.copy(i).addScaledVector(Zs,a);Uc.subVectors(t,r);let d=Zs.dot(Uc),m=$s.dot(Uc);if(m>=0&&d<=m)return e.copy(r);let v=d*c-l*m;if(v<=0&&c>=0&&m<=0)return o=c/(c-m),e.copy(i).addScaledVector($s,o);let p=h*m-d*f;if(p<=0&&f-h>=0&&d-m>=0)return Wf.subVectors(r,s),o=(f-h)/(f-h+(d-m)),e.copy(s).addScaledVector(Wf,o);let g=1/(p+v+u);return a=v*g,o=u*g,e.copy(i).addScaledVector(Zs,a).addScaledVector($s,o)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},Pn=class{constructor(t=new U(1/0,1/0,1/0),e=new U(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,i=t.length;e<i;e+=3)this.expandByPoint(cn.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,i=t.count;e<i;e++)this.expandByPoint(cn.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,i=t.length;e<i;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let i=cn.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(i),this.max.copy(t).add(i),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let i=t.geometry;if(i!==void 0){let r=i.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0&&t.isBatchedMesh!==!0)for(let a=0,o=r.count;a<o;a++)t.isMesh===!0?t.getVertexPosition(a,cn):cn.fromBufferAttribute(r,a),cn.applyMatrix4(t.matrixWorld),this.expandByPoint(cn);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),Xa.copy(t.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),Xa.copy(i.boundingBox)),Xa.applyMatrix4(t.matrixWorld),this.union(Xa)}let s=t.children;for(let r=0,a=s.length;r<a;r++)this.expandByObject(s[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return t.isEmpty()?!1:(this.clampPoint(t.center,cn),cn.distanceToSquared(t.center)<=t.radius*t.radius)}intersectsPlane(t){let e,i;return t.normal.x>0?(e=t.normal.x*this.min.x,i=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,i=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,i+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,i+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,i+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,i+=t.normal.z*this.min.z),e<=-t.constant&&i>=-t.constant}intersectsTriangle(t){if(this.isEmpty()||(this.getCenter(Hr),ja.subVectors(this.max,Hr),Qs.subVectors(t.a,Hr),tr.subVectors(t.b,Hr),er.subVectors(t.c,Hr),!Gc(Op,Qs,tr,er,ja)))return!1;ns.subVectors(tr,Qs),ss.subVectors(er,tr),ws.subVectors(Qs,er);let e=[0,-ns.z,ns.y,0,-ss.z,ss.y,0,-ws.z,ws.y,ns.z,0,-ns.x,ss.z,0,-ss.x,ws.z,0,-ws.x,-ns.y,ns.x,0,-ss.y,ss.x,0,-ws.y,ws.x,0];return Gc(e,Qs,tr,er,ja)?(Ka.crossVectors(ns,ss),e=[Ka.x,Ka.y,Ka.z],Gc(e,Qs,tr,er,ja)):!1}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,cn).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(cn).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(qn[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),qn[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),qn[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),qn[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),qn[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),qn[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),qn[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),qn[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(qn),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}},qn=[new U,new U,new U,new U,new U,new U,new U,new U],cn=new U,Xa=new Pn,Qs=new U,tr=new U,er=new U,ns=new U,ss=new U,ws=new U,Hr=new U,ja=new U,Ka=new U,Ts=new U,Op=[1,0,0,0,1,0,0,0,1];function Gc(n,t,e,i,s){for(let r=0,a=n.length-3;r<=a;r+=3){Ts.fromArray(n,r);let o=s.x*Math.abs(Ts.x)+s.y*Math.abs(Ts.y)+s.z*Math.abs(Ts.z),l=t.dot(Ts),c=e.dot(Ts),h=i.dot(Ts);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>o)return!1}return!0}var Ge=new U,Ya=new Qt,zp=0,_e=class extends Rn{constructor(t,e,i=!1){if(super(),Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:zp++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=i,this.usage=Fu,this.updateRanges=[],this.gpuType=Ui,this.version=0,this._normalizationScale=t!==void 0?wh(t):void 0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this._normalizationScale=t._normalizationScale,this}copyAt(t,e,i){t*=this.itemSize,i*=e.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[t+s]=e.array[i+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,i=this.count;e<i;e++)Ya.fromBufferAttribute(this,e),Ya.applyMatrix3(t),this.setXY(e,Ya.x,Ya.y);else if(this.itemSize===3)for(let e=0,i=this.count;e<i;e++)Ge.fromBufferAttribute(this,e),Ge.applyMatrix3(t),this.setXYZ(e,Ge.x,Ge.y,Ge.z);return this}applyMatrix4(t){for(let e=0,i=this.count;e<i;e++)Ge.fromBufferAttribute(this,e),Ge.applyMatrix4(t),this.setXYZ(e,Ge.x,Ge.y,Ge.z);return this}applyNormalMatrix(t){for(let e=0,i=this.count;e<i;e++)Ge.fromBufferAttribute(this,e),Ge.applyNormalMatrix(t),this.setXYZ(e,Ge.x,Ge.y,Ge.z);return this}transformDirection(t){for(let e=0,i=this.count;e<i;e++)Ge.fromBufferAttribute(this,e),Ge.transformDirection(t),this.setXYZ(e,Ge.x,Ge.y,Ge.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let i=this.array[t*this.itemSize+e];return this.normalized&&(i=this._denormalize(i)),i}setComponent(t,e,i){return this.normalized&&(i=this._normalize(i)),this.array[t*this.itemSize+e]=i,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=this._denormalize(e)),e}setX(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=this._denormalize(e)),e}setY(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=this._denormalize(e)),e}setZ(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=this._denormalize(e)),e}setW(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,i){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),i=this._normalize(i)),this.array[t+0]=e,this.array[t+1]=i,this}setXYZ(t,e,i,s){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),i=this._normalize(i),s=this._normalize(s)),this.array[t+0]=e,this.array[t+1]=i,this.array[t+2]=s,this}setXYZW(t,e,i,s,r){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),i=this._normalize(i),s=this._normalize(s),r=this._normalize(r)),this.array[t+0]=e,this.array[t+1]=i,this.array[t+2]=s,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return t.name=this.name,t.usage=this.usage,t.gpuType=this.gpuType,t}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(t){let e=this._normalizationScale;return e!==void 0?Math.max(t/e,-1):Ep(t,this.array)}_normalize(t){let e=this._normalizationScale;return e!==void 0?Math.round(t*e):Ap(t,this.array)}};var ta=class extends _e{constructor(t,e,i){super(new Uint16Array(t),e,i)}};var ea=class extends _e{constructor(t,e,i){super(new Uint32Array(t),e,i)}};var vi=class extends _e{constructor(t,e,i){super(new Float32Array(t),e,i)}},Bp=new Pn,Vr=new U,Hc=new U,Ji=class{constructor(t=new U,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let i=this.center;e!==void 0?i.copy(e):Bp.setFromPoints(t).getCenter(i);let s=0;for(let r=0,a=t.length;r<a;r++)s=Math.max(s,i.distanceToSquared(t[r]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return this.radius>=0&&t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){if(this.isEmpty()||t.isEmpty())return!1;let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let i=this.center.distanceToSquared(t);return e.copy(t),i>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;Vr.subVectors(t,this.center);let e=Vr.lengthSq();if(e>this.radius*this.radius){let i=Math.sqrt(e),s=(i-this.radius)*.5;this.center.addScaledVector(Vr,s/i),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(Hc.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(Vr.copy(t.center).add(Hc)),this.expandByPoint(Vr.copy(t.center).sub(Hc))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}},Gp=0,Ki=new Jt,Vc=new Cn,ir=new U,Ii=new Pn,Wr=new Pn,Mn=new U,Ja=new U,Za=new U,Si=class n extends Rn{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Gp++}),this.uuid=ya(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(Mp(t)?ea:ta)(t,1):this.index=t,this}setIndirect(t,e=0){return this.indirect=t,this.indirectOffset=e,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,i=0){this.groups.push({start:t,count:e,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let i=this.attributes.normal;if(i!==void 0){let r=new Ht().getNormalMatrix(t);i.applyNormalMatrix(r),i.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(t){return Ki.makeRotationFromQuaternion(t),this.applyMatrix4(Ki),this}rotateX(t){return Ki.makeRotationX(t),this.applyMatrix4(Ki),this}rotateY(t){return Ki.makeRotationY(t),this.applyMatrix4(Ki),this}rotateZ(t){return Ki.makeRotationZ(t),this.applyMatrix4(Ki),this}translate(t,e,i){return Ki.makeTranslation(t,e,i),this.applyMatrix4(Ki),this}scale(t,e,i){return Ki.makeScale(t,e,i),this.applyMatrix4(Ki),this}lookAt(t){return Vc.lookAt(t),Vc.updateMatrix(),this.applyMatrix4(Vc.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(ir).negate(),this.translate(ir.x,ir.y,ir.z),this}setFromPoints(t){let e=this.getAttribute("position");if(e===void 0){let i=[];for(let s=0,r=t.length;s<r;s++){let a=t[s];i.push(a.x,a.y,a.z||0)}this.setAttribute("position",new vi(i,3))}else{let i=Math.min(t.length,e.count);for(let s=0;s<i;s++){let r=t[s];e.setXYZ(s,r.x,r.y,r.z||0)}t.length>e.count&&Gt("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Pn);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){zt("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new U(-1/0,-1/0,-1/0),new U(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let i=0,s=e.length;i<s;i++){let r=e[i];Ii.setFromBufferAttribute(r),this.morphTargetsRelative?(Ja.addVectors(this.boundingBox.min,Ii.min),Za.addVectors(this.boundingBox.max,Ii.max),this.boundingBox.expandByPoint(Ja),this.boundingBox.expandByPoint(Za)):(this.boundingBox.expandByPoint(Ii.min),this.boundingBox.expandByPoint(Ii.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&zt('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Ji);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){zt("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new U,1/0);return}if(t){let i=this.boundingSphere.center;if(Ii.setFromBufferAttribute(t),e)for(let r=0,a=e.length;r<a;r++){let o=e[r];Wr.setFromBufferAttribute(o),this.morphTargetsRelative?(Ja.addVectors(Ii.min,Wr.min),Za.addVectors(Ii.max,Wr.max),Ii.expandByPoint(Ja),Ii.expandByPoint(Za)):(Ii.expandByPoint(Wr.min),Ii.expandByPoint(Wr.max))}Ii.getCenter(i);let s=0;for(let r=0,a=t.count;r<a;r++)Mn.fromBufferAttribute(t,r),s=Math.max(s,i.distanceToSquared(Mn));if(e)for(let r=0,a=e.length;r<a;r++){let o=e[r],l=this.morphTargetsRelative;for(let c=0,h=o.count;c<h;c++)Mn.fromBufferAttribute(o,c),l&&(ir.fromBufferAttribute(t,c),Mn.add(ir)),s=Math.max(s,i.distanceToSquared(Mn))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&zt('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){zt("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let i=e.position,s=e.normal,r=e.uv,a=this.getAttribute("tangent");(a===void 0||a.count!==i.count)&&(a=new _e(new Float32Array(4*i.count),4),this.setAttribute("tangent",a));let o=[],l=[],c=new Uint8Array(i.count);for(let L=0;L<i.count;L++)o[L]=new U,l[L]=new U;let h=new U,f=new U,u=new U,d=new Qt,m=new Qt,v=new Qt,p=new U,g=new U;function x(L,C,k){c[L]=c[C]=c[k]=1,h.fromBufferAttribute(i,L),f.fromBufferAttribute(i,C),u.fromBufferAttribute(i,k),d.fromBufferAttribute(r,L),m.fromBufferAttribute(r,C),v.fromBufferAttribute(r,k),f.sub(h),u.sub(h),m.sub(d),v.sub(d);let O=1/(m.x*v.y-v.x*m.y);isFinite(O)&&(p.copy(f).multiplyScalar(v.y).addScaledVector(u,-m.y).multiplyScalar(O),g.copy(u).multiplyScalar(m.x).addScaledVector(f,-v.x).multiplyScalar(O),o[L].add(p),o[C].add(p),o[k].add(p),l[L].add(g),l[C].add(g),l[k].add(g))}let A=this.groups;A.length===0&&(A=[{start:0,count:t.count}]);for(let L=0,C=A.length;L<C;++L){let k=A[L],O=k.start,D=k.count;for(let G=O,V=Math.min(t.count,O+D);G<V;G+=3)x(t.getX(G+0),t.getX(G+1),t.getX(G+2))}let S=new U,E=new U,T=new U,b=new U;function w(L){T.fromBufferAttribute(s,L),b.copy(T);let C=o[L];S.copy(C),S.sub(T.multiplyScalar(T.dot(C))).normalize(),S.lengthSq()===0&&(Math.abs(b.x)<.9?S.set(1,0,0):S.set(0,1,0),S.crossVectors(b,S).normalize()),E.crossVectors(b,C);let O=E.dot(l[L])<0?-1:1;a.setXYZW(L,S.x,S.y,S.z,O)}for(let L=0,C=i.count;L<C;++L)c[L]&&w(L);this._transformed=!0}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let i=this.getAttribute("normal");if(i===void 0||i.count!==e.count)i=new _e(new Float32Array(e.count*3),3),this.setAttribute("normal",i);else for(let u=0,d=i.count;u<d;u++)i.setXYZ(u,0,0,0);let s=new U,r=new U,a=new U,o=new U,l=new U,c=new U,h=new U,f=new U;if(t)for(let u=0,d=t.count;u<d;u+=3){let m=t.getX(u+0),v=t.getX(u+1),p=t.getX(u+2);s.fromBufferAttribute(e,m),r.fromBufferAttribute(e,v),a.fromBufferAttribute(e,p),h.subVectors(a,r),f.subVectors(s,r),h.cross(f),o.fromBufferAttribute(i,m),l.fromBufferAttribute(i,v),c.fromBufferAttribute(i,p),o.add(h),l.add(h),c.add(h),i.setXYZ(m,o.x,o.y,o.z),i.setXYZ(v,l.x,l.y,l.z),i.setXYZ(p,c.x,c.y,c.z)}else for(let u=0,d=e.count;u<d;u+=3)s.fromBufferAttribute(e,u+0),r.fromBufferAttribute(e,u+1),a.fromBufferAttribute(e,u+2),h.subVectors(a,r),f.subVectors(s,r),h.cross(f),i.setXYZ(u+0,h.x,h.y,h.z),i.setXYZ(u+1,h.x,h.y,h.z),i.setXYZ(u+2,h.x,h.y,h.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,i=t.count;e<i;e++)Mn.fromBufferAttribute(t,e),Mn.normalize(),t.setXYZ(e,Mn.x,Mn.y,Mn.z)}toNonIndexed(){function t(o,l){let c=o.array,h=o.itemSize,f=o.normalized,u=new c.constructor(l.length*h),d=0,m=0;for(let v=0,p=l.length;v<p;v++){o.isInterleavedBufferAttribute?d=l[v]*o.data.stride+o.offset:d=l[v]*h;for(let g=0;g<h;g++)u[m++]=c[d++]}return new _e(u,h,f)}if(this.index===null)return Gt("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new n,i=this.index.array,s=this.attributes;for(let o in s){let l=s[o],c=t(l,i);e.setAttribute(o,c)}let r=this.morphAttributes;for(let o in r){let l=[],c=r[o];for(let h=0,f=c.length;h<f;h++){let u=c[h],d=t(u,i);l.push(d)}e.morphAttributes[o]=l}e.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let o=0,l=a.length;o<l;o++){let c=a[o];e.addGroup(c.start,c.count,c.materialIndex)}return e}toJSON(){let t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,t.name=this.name,Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(t[c]=l[c]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let i=this.attributes;for(let l in i){let c=i[l];t.data.attributes[l]=c.toJSON(t.data)}let s={},r=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],h=[];for(let f=0,u=c.length;f<u;f++){let d=c[f];h.push(d.toJSON(t.data))}h.length>0&&(s[l]=h,r=!0)}r&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(t.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(t.data.boundingSphere=o.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let i=t.index;i!==null&&this.setIndex(i.clone());let s=t.attributes;for(let c in s){let h=s[c];this.setAttribute(c,h.clone(e))}let r=t.morphAttributes;for(let c in r){let h=[],f=r[c];for(let u=0,d=f.length;u<d;u++)h.push(f[u].clone(e));this.morphAttributes[c]=h}this.morphTargetsRelative=t.morphTargetsRelative;let a=t.groups;for(let c=0,h=a.length;c<h;c++){let f=a[c];this.addGroup(f.start,f.count,f.materialIndex)}let o=t.boundingBox;o!==null&&(this.boundingBox=o.clone());let l=t.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this._transformed=t._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}};var Wc=new U,Hp=new U,Vp=new Ht,hn=class{constructor(t=new U(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,i,s){return this.normal.set(t,e,i),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,i){let s=Wc.subVectors(i,e).cross(Hp.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e,i=!0){let s=t.delta(Wc),r=this.normal.dot(s);if(r===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let a=-(t.start.dot(this.normal)+this.constant)/r;return i===!0&&(a<0||a>1)?null:e.copy(t.start).addScaledVector(s,a)}intersectsLine(t){let e=this.distanceToPoint(t.start),i=this.distanceToPoint(t.end);return e<0&&i>0||i<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let i=e||Vp.getNormalMatrix(t),s=this.coplanarPoint(Wc).applyMatrix4(t),r=this.normal.applyMatrix3(i).normalize();return this.constant=-s.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(t){return this.normal.fromArray(t.normal),this.constant=t.constant,this}},Wp=0,Cs=class extends Rn{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Wp++}),this.uuid=ya(),this.name="",this.type="Material",this.blending=gr,this.side=Ni,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=nh,this.blendDst=br,this.blendEquation=Ns,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Vt(0,0,0),this.blendAlpha=0,this.depthFunc=lr,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Cu,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=vo,this.stencilZFail=vo,this.stencilZPass=vo,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let i=t[e];if(i===void 0){Gt(`Material: parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){Gt(`Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(i):s&&s.isVector2&&i&&i.isVector2||s&&s.isEuler&&i&&i.isEuler||s&&s.isVector3&&i&&i.isVector3?s.copy(i):this[e]=i}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let i={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,i.blending=this.blending,i.side=this.side,i.shadowSide=this.shadowSide,i.vertexColors=this.vertexColors,i.opacity=this.opacity,i.transparent=this.transparent,i.blendSrc=this.blendSrc,i.blendDst=this.blendDst,i.blendEquation=this.blendEquation,i.blendSrcAlpha=this.blendSrcAlpha,i.blendDstAlpha=this.blendDstAlpha,i.blendEquationAlpha=this.blendEquationAlpha,i.blendColor=this.blendColor.getHex(),i.blendAlpha=this.blendAlpha,i.depthFunc=this.depthFunc,i.depthTest=this.depthTest,i.depthWrite=this.depthWrite,i.colorWrite=this.colorWrite,i.clipIntersection=this.clipIntersection,i.clipShadows=this.clipShadows,i.stencilWriteMask=this.stencilWriteMask,i.stencilFunc=this.stencilFunc,i.stencilRef=this.stencilRef,i.stencilFuncMask=this.stencilFuncMask,i.stencilFail=this.stencilFail,i.stencilZFail=this.stencilZFail,i.stencilZPass=this.stencilZPass,i.stencilWrite=this.stencilWrite,i.polygonOffset=this.polygonOffset,i.polygonOffsetFactor=this.polygonOffsetFactor,i.polygonOffsetUnits=this.polygonOffsetUnits,i.dithering=this.dithering,i.alphaTest=this.alphaTest,i.alphaHash=this.alphaHash,i.alphaToCoverage=this.alphaToCoverage,i.premultipliedAlpha=this.premultipliedAlpha,i.forceSinglePass=this.forceSinglePass,i.allowOverride=this.allowOverride,i.visible=this.visible,i.toneMapped=this.toneMapped,i.name=this.name,this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(i.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(i.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(t).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(i.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(i.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(i.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(i.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(i.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(t).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(t).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(t).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(t).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(t).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(i.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(i.rotation=this.rotation),this.depthPacking!==void 0&&(i.depthPacking=this.depthPacking),this.linewidth!==void 0&&(i.linewidth=this.linewidth),this.linecap!==void 0&&(i.linecap=this.linecap),this.linejoin!==void 0&&(i.linejoin=this.linejoin),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.wireframe!==void 0&&(i.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(i.flatShading=this.flatShading),this.fog!==void 0&&(i.fog=this.fog),Object.keys(this.userData).length>0&&(i.userData=this.userData);function s(r){let a=[];for(let o in r){let l=r[o];delete l.metadata,a.push(l)}return a}if(e){let r=s(t.textures),a=s(t.images);r.length>0&&(i.textures=r),a.length>0&&(i.images=a)}return i}fromJSON(t,e){if(t.uuid!==void 0&&(this.uuid=t.uuid),t.name!==void 0&&(this.name=t.name),t.color!==void 0&&this.color!==void 0&&this.color.setHex(t.color),t.roughness!==void 0&&(this.roughness=t.roughness),t.metalness!==void 0&&(this.metalness=t.metalness),t.sheen!==void 0&&(this.sheen=t.sheen),t.sheenColor!==void 0&&(this.sheenColor=new Vt().setHex(t.sheenColor)),t.sheenRoughness!==void 0&&(this.sheenRoughness=t.sheenRoughness),t.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(t.emissive),t.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(t.specular),t.specularIntensity!==void 0&&(this.specularIntensity=t.specularIntensity),t.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(t.specularColor),t.shininess!==void 0&&(this.shininess=t.shininess),t.clearcoat!==void 0&&(this.clearcoat=t.clearcoat),t.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=t.clearcoatRoughness),t.diffuseRoughness!==void 0&&(this.diffuseRoughness=t.diffuseRoughness),t.dispersion!==void 0&&(this.dispersion=t.dispersion),t.retroreflectivity!==void 0&&(this.retroreflectivity=t.retroreflectivity),t.iridescence!==void 0&&(this.iridescence=t.iridescence),t.iridescenceIOR!==void 0&&(this.iridescenceIOR=t.iridescenceIOR),t.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessMinimum),t.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=t.iridescenceThicknessMaximum),t.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=t.iridescenceThicknessRange[1]),t.transmission!==void 0&&(this.transmission=t.transmission),t.thickness!==void 0&&(this.thickness=t.thickness),t.attenuationDistance!==void 0&&(this.attenuationDistance=t.attenuationDistance===null?1/0:t.attenuationDistance),t.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(t.attenuationColor),t.anisotropy!==void 0&&(this.anisotropy=t.anisotropy),t.anisotropyRotation!==void 0&&(this.anisotropyRotation=t.anisotropyRotation),t.fog!==void 0&&(this.fog=t.fog),t.flatShading!==void 0&&(this.flatShading=t.flatShading),t.blending!==void 0&&(this.blending=t.blending),t.combine!==void 0&&(this.combine=t.combine),t.side!==void 0&&(this.side=t.side),t.shadowSide!==void 0&&(this.shadowSide=t.shadowSide),t.opacity!==void 0&&(this.opacity=t.opacity),t.transparent!==void 0&&(this.transparent=t.transparent),t.alphaTest!==void 0&&(this.alphaTest=t.alphaTest),t.alphaHash!==void 0&&(this.alphaHash=t.alphaHash),t.depthFunc!==void 0&&(this.depthFunc=t.depthFunc),t.depthTest!==void 0&&(this.depthTest=t.depthTest),t.depthWrite!==void 0&&(this.depthWrite=t.depthWrite),t.colorWrite!==void 0&&(this.colorWrite=t.colorWrite),t.clippingPlanes!==void 0&&(this.clippingPlanes=t.clippingPlanes.map(i=>new hn().fromJSON(i))),t.clipIntersection!==void 0&&(this.clipIntersection=t.clipIntersection),t.clipShadows!==void 0&&(this.clipShadows=t.clipShadows),t.depthPacking!==void 0&&(this.depthPacking=t.depthPacking),t.blendSrc!==void 0&&(this.blendSrc=t.blendSrc),t.blendDst!==void 0&&(this.blendDst=t.blendDst),t.blendEquation!==void 0&&(this.blendEquation=t.blendEquation),t.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=t.blendSrcAlpha),t.blendDstAlpha!==void 0&&(this.blendDstAlpha=t.blendDstAlpha),t.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=t.blendEquationAlpha),t.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(t.blendColor),t.blendAlpha!==void 0&&(this.blendAlpha=t.blendAlpha),t.stencilWriteMask!==void 0&&(this.stencilWriteMask=t.stencilWriteMask),t.stencilFunc!==void 0&&(this.stencilFunc=t.stencilFunc),t.stencilRef!==void 0&&(this.stencilRef=t.stencilRef),t.stencilFuncMask!==void 0&&(this.stencilFuncMask=t.stencilFuncMask),t.stencilFail!==void 0&&(this.stencilFail=t.stencilFail),t.stencilZFail!==void 0&&(this.stencilZFail=t.stencilZFail),t.stencilZPass!==void 0&&(this.stencilZPass=t.stencilZPass),t.stencilWrite!==void 0&&(this.stencilWrite=t.stencilWrite),t.wireframe!==void 0&&(this.wireframe=t.wireframe),t.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=t.wireframeLinewidth),t.wireframeLinecap!==void 0&&(this.wireframeLinecap=t.wireframeLinecap),t.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=t.wireframeLinejoin),t.rotation!==void 0&&(this.rotation=t.rotation),t.linewidth!==void 0&&(this.linewidth=t.linewidth),t.linecap!==void 0&&(this.linecap=t.linecap),t.linejoin!==void 0&&(this.linejoin=t.linejoin),t.dashSize!==void 0&&(this.dashSize=t.dashSize),t.gapSize!==void 0&&(this.gapSize=t.gapSize),t.scale!==void 0&&(this.scale=t.scale),t.polygonOffset!==void 0&&(this.polygonOffset=t.polygonOffset),t.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=t.polygonOffsetFactor),t.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=t.polygonOffsetUnits),t.dithering!==void 0&&(this.dithering=t.dithering),t.alphaToCoverage!==void 0&&(this.alphaToCoverage=t.alphaToCoverage),t.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=t.premultipliedAlpha),t.forceSinglePass!==void 0&&(this.forceSinglePass=t.forceSinglePass),t.allowOverride!==void 0&&(this.allowOverride=t.allowOverride),t.visible!==void 0&&(this.visible=t.visible),t.toneMapped!==void 0&&(this.toneMapped=t.toneMapped),t.userData!==void 0&&(this.userData=t.userData),t.vertexColors!==void 0&&(typeof t.vertexColors=="number"?this.vertexColors=t.vertexColors>0:this.vertexColors=t.vertexColors),t.size!==void 0&&(this.size=t.size),t.sizeAttenuation!==void 0&&(this.sizeAttenuation=t.sizeAttenuation),t.map!==void 0&&(this.map=e[t.map]||null),t.matcap!==void 0&&(this.matcap=e[t.matcap]||null),t.alphaMap!==void 0&&(this.alphaMap=e[t.alphaMap]||null),t.bumpMap!==void 0&&(this.bumpMap=e[t.bumpMap]||null),t.bumpScale!==void 0&&(this.bumpScale=t.bumpScale),t.normalMap!==void 0&&(this.normalMap=e[t.normalMap]||null),t.normalMapType!==void 0&&(this.normalMapType=t.normalMapType),t.normalScale!==void 0){let i=t.normalScale;Array.isArray(i)===!1&&(i=[i,i]),this.normalScale=new Qt().fromArray(i)}return t.displacementMap!==void 0&&(this.displacementMap=e[t.displacementMap]||null),t.displacementScale!==void 0&&(this.displacementScale=t.displacementScale),t.displacementBias!==void 0&&(this.displacementBias=t.displacementBias),t.roughnessMap!==void 0&&(this.roughnessMap=e[t.roughnessMap]||null),t.metalnessMap!==void 0&&(this.metalnessMap=e[t.metalnessMap]||null),t.emissiveMap!==void 0&&(this.emissiveMap=e[t.emissiveMap]||null),t.emissiveIntensity!==void 0&&(this.emissiveIntensity=t.emissiveIntensity),t.specularMap!==void 0&&(this.specularMap=e[t.specularMap]||null),t.specularIntensityMap!==void 0&&(this.specularIntensityMap=e[t.specularIntensityMap]||null),t.specularColorMap!==void 0&&(this.specularColorMap=e[t.specularColorMap]||null),t.envMap!==void 0&&(this.envMap=e[t.envMap]||null),t.envMapRotation!==void 0&&this.envMapRotation.fromArray(t.envMapRotation),t.envMapIntensity!==void 0&&(this.envMapIntensity=t.envMapIntensity),t.reflectivity!==void 0&&(this.reflectivity=t.reflectivity),t.refractionRatio!==void 0&&(this.refractionRatio=t.refractionRatio),t.lightMap!==void 0&&(this.lightMap=e[t.lightMap]||null),t.lightMapIntensity!==void 0&&(this.lightMapIntensity=t.lightMapIntensity),t.aoMap!==void 0&&(this.aoMap=e[t.aoMap]||null),t.aoMapIntensity!==void 0&&(this.aoMapIntensity=t.aoMapIntensity),t.gradientMap!==void 0&&(this.gradientMap=e[t.gradientMap]||null),t.clearcoatMap!==void 0&&(this.clearcoatMap=e[t.clearcoatMap]||null),t.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=e[t.clearcoatRoughnessMap]||null),t.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=e[t.clearcoatNormalMap]||null),t.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new Qt().fromArray(t.clearcoatNormalScale)),t.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=e[t.diffuseRoughnessMap]||null),t.iridescenceMap!==void 0&&(this.iridescenceMap=e[t.iridescenceMap]||null),t.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=e[t.iridescenceThicknessMap]||null),t.transmissionMap!==void 0&&(this.transmissionMap=e[t.transmissionMap]||null),t.thicknessMap!==void 0&&(this.thicknessMap=e[t.thicknessMap]||null),t.anisotropyMap!==void 0&&(this.anisotropyMap=e[t.anisotropyMap]||null),t.sheenColorMap!==void 0&&(this.sheenColorMap=e[t.sheenColorMap]||null),t.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=e[t.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,i=null;if(e!==null){let s=e.length;i=new Array(s);for(let r=0;r!==s;++r)i[r]=e[r].clone()}return this.clippingPlanes=i,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.allowOverride=t.allowOverride,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}};var Xn=new U,qc=new U,$a=new U,Qa=new U,Lo=class{constructor(t=new U,e=new U(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,Xn)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let i=e.dot(this.direction);return i<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=Xn.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(Xn.copy(this.origin).addScaledVector(this.direction,e),Xn.distanceToSquared(t))}distanceSqToSegment(t,e,i,s){qc.copy(t).add(e).multiplyScalar(.5),$a.copy(e).sub(t).normalize(),Qa.copy(this.origin).sub(qc);let r=t.distanceTo(e)*.5,a=-this.direction.dot($a),o=Qa.dot(this.direction),l=-Qa.dot($a),c=Qa.lengthSq(),h=Math.abs(1-a*a),f,u,d,m;if(h>0)if(f=a*l-o,u=a*o-l,m=r*h,f>=0)if(u>=-m)if(u<=m){let v=1/h;f*=v,u*=v,d=f*(f+a*u+2*o)+u*(a*f+u+2*l)+c}else u=r,f=Math.max(0,-(a*u+o)),d=-f*f+u*(u+2*l)+c;else u=-r,f=Math.max(0,-(a*u+o)),d=-f*f+u*(u+2*l)+c;else u<=-m?(f=Math.max(0,-(-a*r+o)),u=f>0?-r:Math.min(Math.max(-r,-l),r),d=-f*f+u*(u+2*l)+c):u<=m?(f=0,u=Math.min(Math.max(-r,-l),r),d=u*(u+2*l)+c):(f=Math.max(0,-(a*r+o)),u=f>0?r:Math.min(Math.max(-r,-l),r),d=-f*f+u*(u+2*l)+c);else u=a>0?-r:r,f=Math.max(0,-(a*u+o)),d=-f*f+u*(u+2*l)+c;return i&&i.copy(this.origin).addScaledVector(this.direction,f),s&&s.copy(qc).addScaledVector($a,u),d}intersectSphere(t,e){if(t.radius<0)return null;Xn.subVectors(t.center,this.origin);let i=Xn.dot(this.direction),s=Xn.dot(Xn)-i*i,r=t.radius*t.radius;if(s>r)return null;let a=Math.sqrt(r-s),o=i-a,l=i+a;return l<0?null:o<0?this.at(l,e):this.at(o,e)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let i=-(this.origin.dot(t.normal)+t.constant)/e;return i>=0?i:null}intersectPlane(t,e){let i=this.distanceToPlane(t);return i===null?null:this.at(i,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let i,s,r,a,o,l,c=1/this.direction.x,h=1/this.direction.y,f=1/this.direction.z,u=this.origin;return c>=0?(i=(t.min.x-u.x)*c,s=(t.max.x-u.x)*c):(i=(t.max.x-u.x)*c,s=(t.min.x-u.x)*c),h>=0?(r=(t.min.y-u.y)*h,a=(t.max.y-u.y)*h):(r=(t.max.y-u.y)*h,a=(t.min.y-u.y)*h),i>a||r>s||((r>i||isNaN(i))&&(i=r),(a<s||isNaN(s))&&(s=a),f>=0?(o=(t.min.z-u.z)*f,l=(t.max.z-u.z)*f):(o=(t.max.z-u.z)*f,l=(t.min.z-u.z)*f),i>l||o>s)||((o>i||i!==i)&&(i=o),(l<s||s!==s)&&(s=l),s<0)?null:this.at(i>=0?i:s,e)}intersectsBox(t){return this.intersectBox(t,Xn)!==null}intersectTriangle(t,e,i,s,r){let a=this.origin,o=this.direction,l=o.x,c=o.y,h=o.z,f=t.x-a.x,u=t.y-a.y,d=t.z-a.z,m=e.x-a.x,v=e.y-a.y,p=e.z-a.z,g=i.x-a.x,x=i.y-a.y,A=i.z-a.z,S=Math.abs(l),E=Math.abs(c),T=Math.abs(h),b,w,L,C,k,O,D,G,V,$,q,tt;if(S>=E&&S>=T?(L=l,O=f,V=m,tt=g,l>=0?(b=c,w=h,C=u,k=d,D=v,G=p,$=x,q=A):(b=h,w=c,C=d,k=u,D=p,G=v,$=A,q=x)):E>=T?(L=c,O=u,V=v,tt=x,c>=0?(b=h,w=l,C=d,k=f,D=p,G=m,$=A,q=g):(b=l,w=h,C=f,k=d,D=m,G=p,$=g,q=A)):(L=h,O=d,V=p,tt=A,h>=0?(b=l,w=c,C=f,k=u,D=m,G=v,$=g,q=x):(b=c,w=l,C=u,k=f,D=v,G=m,$=x,q=g)),L===0)return null;let X=b/L,et=w/L,xt=1/L,Mt=C-X*O,ne=k-et*O,Z=D-X*V,gt=G-et*V,wt=$-X*tt,Nt=q-et*tt,bt=wt*gt-Nt*Z,jt=Mt*Nt-ne*wt,ze=Z*ne-gt*Mt;if(s){if(bt<0||jt<0||ze<0)return null}else if((bt<0||jt<0||ze<0)&&(bt>0||jt>0||ze>0))return null;let kt=bt+jt+ze;if(kt===0)return null;let de=xt*(bt*O+jt*V+ze*tt);return(kt>0?de<0:de>0)?null:this.at(de/kt,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Do=class extends Cs{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Vt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new si,this.combine=sh,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}},qf=new Jt,Es=new Lo,to=new Ji,Xf=new U,eo=new U,io=new U,no=new U,jf=new U,Kf=new U,Yf=new U,so=new Qt,ro=new Qt,ao=new Qt,Xc=new le,oo=new le,Jf=new U,lo=new U,Fe=class extends Cn{constructor(t=new Si,e=new Do){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this.count=t.count,this}updateMorphTargets(){let e=this.geometry.morphAttributes,i=Object.keys(e);if(i.length>0){let s=e[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}getVertexPosition(t,e){return this.getVertexAttribute("position",t,e)}getVertexAttribute(t,e,i){let s=this.geometry,r=s.attributes[t],a=s.morphAttributes[t],o=s.morphTargetsRelative;i.fromBufferAttribute(r,e);let l=this.morphTargetInfluences;if(a&&l){oo.setScalar(0);for(let c=0,h=a.length;c<h;c++){let f=l[c];f!==0&&(Xc.fromBufferAttribute(a[c],e),o?oo.addScaledVector(Xc,f):oo.addScaledVector(Xc.sub(i),f))}i.add(oo)}return i}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let i=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),to.copy(i.boundingSphere),to.applyMatrix4(r),Es.copy(t.ray).recast(t.near),!(to.containsPoint(Es.origin)===!1&&(Es.intersectSphere(to,Xf)===null||Es.origin.distanceToSquared(Xf)>(t.far-t.near)**2))&&(qf.copy(r).invert(),Es.copy(t.ray).applyMatrix4(qf),!(i.boundingBox!==null&&Es.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(t,e,Es)))}_computeIntersections(t,e,i){let s,r=this.geometry,a=this.material,o=r.index,l=r.attributes.position,c=r.attributes.uv,h=r.attributes.uv1,f=r.attributes.normal,u=r.groups,d=r.drawRange;if(o!==null)if(Array.isArray(a))for(let m=0,v=u.length;m<v;m++){let p=u[m],g=a[p.materialIndex],x=Math.max(p.start,d.start),A=Math.min(o.count,Math.min(p.start+p.count,d.start+d.count));for(let S=x,E=A;S<E;S+=3){let T=o.getX(S),b=o.getX(S+1),w=o.getX(S+2);s=co(this,g,t,i,c,h,f,T,b,w),s&&(s.faceIndex=Math.floor(S/3),s.face.materialIndex=p.materialIndex,e.push(s))}}else{let m=Math.max(0,d.start),v=Math.min(o.count,d.start+d.count);for(let p=m,g=v;p<g;p+=3){let x=o.getX(p),A=o.getX(p+1),S=o.getX(p+2);s=co(this,a,t,i,c,h,f,x,A,S),s&&(s.faceIndex=Math.floor(p/3),e.push(s))}}else if(l!==void 0)if(Array.isArray(a))for(let m=0,v=u.length;m<v;m++){let p=u[m],g=a[p.materialIndex],x=Math.max(p.start,d.start),A=Math.min(l.count,Math.min(p.start+p.count,d.start+d.count));for(let S=x,E=A;S<E;S+=3){let T=S,b=S+1,w=S+2;s=co(this,g,t,i,c,h,f,T,b,w),s&&(s.faceIndex=Math.floor(S/3),s.face.materialIndex=p.materialIndex,e.push(s))}}else{let m=Math.max(0,d.start),v=Math.min(l.count,d.start+d.count);for(let p=m,g=v;p<g;p+=3){let x=p,A=p+1,S=p+2;s=co(this,a,t,i,c,h,f,x,A,S),s&&(s.faceIndex=Math.floor(p/3),e.push(s))}}}};function qp(n,t,e,i,s,r,a,o){let l;if(t.side===$e?l=i.intersectTriangle(a,r,s,!0,o):l=i.intersectTriangle(s,r,a,t.side===Ni,o),l===null)return null;lo.copy(o),lo.applyMatrix4(n.matrixWorld);let c=e.ray.origin.distanceTo(lo);return c<e.near||c>e.far?null:{distance:c,point:lo.clone(),object:n}}function co(n,t,e,i,s,r,a,o,l,c){n.getVertexAttribute("position",o,eo),n.getVertexAttribute("position",l,io),n.getVertexAttribute("position",c,no);let h=qp(n,t,e,i,eo,io,no,Jf);if(h){let f=new U;Qr.getBarycoord(Jf,eo,io,no,f),s&&(n.getVertexAttribute("uv",o,so),n.getVertexAttribute("uv",l,ro),n.getVertexAttribute("uv",c,ao),h.uv=new Qt().addScaledVector(so,f.x).addScaledVector(ro,f.y).addScaledVector(ao,f.z)),r&&(n.getVertexAttribute("uv1",o,so),n.getVertexAttribute("uv1",l,ro),n.getVertexAttribute("uv1",c,ao),h.uv1=new Qt().addScaledVector(so,f.x).addScaledVector(ro,f.y).addScaledVector(ao,f.z)),a&&(n.getVertexAttribute("normal",o,jf),n.getVertexAttribute("normal",l,Kf),n.getVertexAttribute("normal",c,Yf),h.normal=new U().addScaledVector(jf,f.x).addScaledVector(Kf,f.y).addScaledVector(Yf,f.z),h.normal.dot(i.direction)>0&&h.normal.multiplyScalar(-1));let u={a:o,b:l,c,normal:new U,materialIndex:0};Qr.getNormal(eo,io,no,u.normal),h.face=u,h.barycoord=f}return h}var ia=class extends xi{constructor(t=null,e=1,i=1,s,r,a,o,l,c=Le,h=Le,f,u){super(null,a,o,l,c,h,s,r,f,u),this.isDataTexture=!0,this.image={data:t,width:e,height:i},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var In=class extends _e{constructor(t,e,i,s=1){super(t,e,i),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){let t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}},nr=new Jt,Zf=new Jt,ho=[],$f=new Pn,Xp=new Jt,qr=new Fe,Xr=new Ji,Ps=class extends Fe{constructor(t,e,i){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new In(new Float32Array(i*16),16),this.instanceColor=null,this.morphTexture=null,this.previousMorphTexture=null,this.count=i,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<i;s++)this.setMatrixAt(s,Xp)}computeBoundingBox(){let t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new Pn),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let i=0;i<e;i++)this.getMatrixAt(i,nr),$f.copy(t.boundingBox).applyMatrix4(nr),this.boundingBox.union($f)}computeBoundingSphere(){let t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new Ji),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let i=0;i<e;i++)this.getMatrixAt(i,nr),Xr.copy(t.boundingSphere).applyMatrix4(nr),this.boundingSphere.union(Xr)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),this.morphTexture=t.morphTexture!==null?t.morphTexture.clone():null,this.instanceColor=t.instanceColor!==null?t.instanceColor.clone():null,this.count=t.count,this.boundingBox=t.boundingBox!==null?t.boundingBox.clone():null,this.boundingSphere=t.boundingSphere!==null?t.boundingSphere.clone():null,this}getColorAt(t,e){return this.instanceColor===null?e.setRGB(1,1,1):e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){return e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){let i=e.morphTargetInfluences,s=this.morphTexture.source.data.data,r=i.length+1,a=t*r+1;for(let o=0;o<i.length;o++)i[o]=s[a+o]}raycast(t,e){let i=this.matrixWorld,s=this.count;if(qr.geometry=this.geometry,qr.material=this.material,qr.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Xr.copy(this.boundingSphere),Xr.applyMatrix4(i),t.ray.intersectsSphere(Xr)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,nr),Zf.multiplyMatrices(i,nr),qr.matrixWorld=Zf,qr.raycast(t,ho);for(let a=0,o=ho.length;a<o;a++){let l=ho[a];l.instanceId=r,l.object=this,e.push(l)}ho.length=0}}setColorAt(t,e){return this.instanceColor===null&&(this.instanceColor=new In(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3),this}setMatrixAt(t,e){return e.toArray(this.instanceMatrix.array,t*16),this}setMorphAt(t,e){let i=e.morphTargetInfluences,s=i.length+1;this.morphTexture===null&&(this.morphTexture=new ia(new Float32Array(s*this.count),s,this.count,el,Ui));let r=this.morphTexture.source.data.data,a=0;for(let c=0;c<i.length;c++)a+=i[c];let o=this.geometry.morphTargetsRelative?1:1-a,l=s*t;return r[l]=o,r.set(i,l+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this.previousMorphTexture!==null&&(this.previousMorphTexture.dispose(),this.previousMorphTexture=null)}},As=new Ji,jp=new Qt(.5,.5),fo=new U,Is=class{constructor(t=new hn,e=new hn,i=new hn,s=new hn,r=new hn,a=new hn){this.planes=[t,e,i,s,r,a]}set(t,e,i,s,r,a){let o=this.planes;return o[0].copy(t),o[1].copy(e),o[2].copy(i),o[3].copy(s),o[4].copy(r),o[5].copy(a),this}copy(t){let e=this.planes;for(let i=0;i<6;i++)e[i].copy(t.planes[i]);return this}setFromProjectionMatrix(t,e=Yi,i=!1){let s=this.planes,r=t.elements,a=r[0],o=r[1],l=r[2],c=r[3],h=r[4],f=r[5],u=r[6],d=r[7],m=r[8],v=r[9],p=r[10],g=r[11],x=r[12],A=r[13],S=r[14],E=r[15];if(s[0].setComponents(c-a,d-h,g-m,E-x).normalize(),s[1].setComponents(c+a,d+h,g+m,E+x).normalize(),s[2].setComponents(c+o,d+f,g+v,E+A).normalize(),s[3].setComponents(c-o,d-f,g-v,E-A).normalize(),i)s[4].setComponents(l,u,p,S).normalize(),s[5].setComponents(c-l,d-u,g-p,E-S).normalize();else if(s[4].setComponents(c-l,d-u,g-p,E-S).normalize(),e===Yi)s[5].setComponents(c+l,d+u,g+p,E+S).normalize();else if(e===Yr)s[5].setComponents(l,u,p,S).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),As.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),As.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(As)}intersectsSprite(t){As.center.set(0,0,0);let e=jp.distanceTo(t.center);return As.radius=.7071067811865476+e,As.applyMatrix4(t.matrixWorld),this.intersectsSphere(As)}intersectsSphere(t){let e=this.planes,i=t.center,s=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(i)<s)return!1;return!0}intersectsBox(t){let e=this.planes;for(let i=0;i<6;i++){let s=e[i];if(fo.x=s.normal.x>0?t.max.x:t.min.x,fo.y=s.normal.y>0?t.max.y:t.min.y,fo.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(fo)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let i=0;i<6;i++)if(e[i].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},Qf=new Jt,No=class n{constructor(){this.coordinateSystem=Yi,this._frustums=[],this._count=0}setFromArrayCamera(t){let e=t.cameras,i=this._frustums;for(let s=0;s<e.length;s++){let r=e[s];Qf.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),i[s]===void 0&&(i[s]=new Is),i[s].setFromProjectionMatrix(Qf,r.coordinateSystem,r.reversedDepth)}return this._count=e.length,this}getFrustum(t){return this._frustums[t]}intersectsObject(t){let e=this._frustums;for(let i=0;i<this._count;i++)if(e[i].intersectsObject(t))return!0;return!1}intersectsSprite(t){let e=this._frustums;for(let i=0;i<this._count;i++)if(e[i].intersectsSprite(t))return!0;return!1}intersectsSphere(t){let e=this._frustums;for(let i=0;i<this._count;i++)if(e[i].intersectsSphere(t))return!0;return!1}intersectsBox(t){let e=this._frustums;for(let i=0;i<this._count;i++)if(e[i].intersectsBox(t))return!0;return!1}containsPoint(t){let e=this._frustums;for(let i=0;i<this._count;i++)if(e[i].containsPoint(t))return!0;return!1}copy(t){this.coordinateSystem=t.coordinateSystem;let e=this._frustums,i=t._frustums;for(let s=0;s<t._count;s++)e[s]===void 0&&(e[s]=new Is),e[s].copy(i[s]);return this._count=t._count,this}clone(){return new n().copy(this)}};var na=class extends xi{constructor(t=[],e=Jn,i,s,r,a,o,l,c,h){super(t,e,i,s,r,a,o,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}},Ln=class extends xi{constructor(t,e,i,s,r,a,o,l,c){super(t,e,i,s,r,a,o,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}};var fn=class extends xi{constructor(t,e,i=ki,s,r,a,o=Le,l=Le,c,h=An,f=1){if(h!==An&&h!==Fn)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let u={width:t,height:e,depth:f};super(u,s,r,a,o,l,h,i,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new fr(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return e.compareFunction=this.compareFunction,e}},sa=class extends fn{constructor(t,e=ki,i=Jn,s,r,a=Le,o=Le,l,c=An){let h={width:t,height:t,depth:1},f=[h,h,h,h,h,h];super(t,t,e,i,s,r,a,o,l,c),this.image=f,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(t){this.image=t}},ra=class extends xi{constructor(t=null){super(),this.sourceTexture=t,this.isExternalTexture=!0}copy(t){return super.copy(t),this.sourceTexture=t.sourceTexture,this}},Yn=class n extends Si{constructor(t=1,e=1,i=1,s=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:i,widthSegments:s,heightSegments:r,depthSegments:a};let o=this;s=Math.floor(s),r=Math.floor(r),a=Math.floor(a);let l=[],c=[],h=[],f=[],u=0,d=0;m("z","y","x",-1,-1,i,e,t,a,r,0),m("z","y","x",1,-1,i,e,-t,a,r,1),m("x","z","y",1,1,t,i,e,s,a,2),m("x","z","y",1,-1,t,i,-e,s,a,3),m("x","y","z",1,-1,t,e,i,s,r,4),m("x","y","z",-1,-1,t,e,-i,s,r,5),this.setIndex(l),this.setAttribute("position",new vi(c,3)),this.setAttribute("normal",new vi(h,3)),this.setAttribute("uv",new vi(f,2));function m(v,p,g,x,A,S,E,T,b,w,L){let C=S/b,k=E/w,O=S/2,D=E/2,G=T/2,V=b+1,$=w+1,q=0,tt=0,X=new U;for(let et=0;et<$;et++){let xt=et*k-D;for(let Mt=0;Mt<V;Mt++){let ne=Mt*C-O;X[v]=ne*x,X[p]=xt*A,X[g]=G,c.push(X.x,X.y,X.z),X[v]=0,X[p]=0,X[g]=T>0?1:-1,h.push(X.x,X.y,X.z),f.push(Mt/b),f.push(1-et/w),q+=1}}for(let et=0;et<w;et++)for(let xt=0;xt<b;xt++){let Mt=u+xt+V*et,ne=u+xt+V*(et+1),Z=u+(xt+1)+V*(et+1),gt=u+(xt+1)+V*et;l.push(Mt,ne,gt),l.push(ne,Z,gt),tt+=6}o.addGroup(d,tt,L),d+=tt,u+=q}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}};var aa=class n extends Si{constructor(t=1,e=1,i=1,s=32,r=1,a=!1,o=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:i,radialSegments:s,heightSegments:r,openEnded:a,thetaStart:o,thetaLength:l};let c=this;s=Math.floor(s),r=Math.floor(r);let h=[],f=[],u=[],d=[],m=0,v=[],p=i/2,g=0;x(),a===!1&&(t>0&&A(!0),e>0&&A(!1)),this.setIndex(h),this.setAttribute("position",new vi(f,3)),this.setAttribute("normal",new vi(u,3)),this.setAttribute("uv",new vi(d,2));function x(){let S=new U,E=new U,T=0,b=(e-t)/i;for(let w=0;w<=r;w++){let L=[],C=w/r,k=C*(e-t)+t;for(let O=0;O<=s;O++){let D=O/s,G=D*l+o,V=Math.sin(G),$=Math.cos(G);E.x=k*V,E.y=-C*i+p,E.z=k*$,f.push(E.x,E.y,E.z),S.set(V,b,$).normalize(),u.push(S.x,S.y,S.z),d.push(D,1-C),L.push(m++)}v.push(L)}for(let w=0;w<s;w++)for(let L=0;L<r;L++){let C=v[L][w],k=v[L+1][w],O=v[L+1][w+1],D=v[L][w+1];(t>0||L!==0)&&(h.push(C,k,D),T+=3),(e>0||L!==r-1)&&(h.push(k,O,D),T+=3)}c.addGroup(g,T,0),g+=T}function A(S){let E=m,T=new Qt,b=new U,w=0,L=S===!0?t:e,C=S===!0?1:-1;for(let O=1;O<=s;O++)f.push(0,p*C,0),u.push(0,C,0),d.push(.5,.5),m++;let k=m;for(let O=0;O<=s;O++){let G=O/s*l+o,V=Math.cos(G),$=Math.sin(G);b.x=L*$,b.y=p*C,b.z=L*V,f.push(b.x,b.y,b.z),u.push(0,C,0),T.x=V*.5+.5,T.y=$*.5*C+.5,d.push(T.x,T.y),m++}for(let O=0;O<s;O++){let D=E+O,G=k+O;S===!0?h.push(G,G+1,D):h.push(G+1,G,D),w+=3}c.addGroup(g,w,S===!0?1:2),g+=w}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}};var Ls=class n extends Si{constructor(t=1,e=1,i=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:i,heightSegments:s};let r=t/2,a=e/2,o=Math.floor(i),l=Math.floor(s),c=o+1,h=l+1,f=t/o,u=e/l,d=[],m=[],v=[],p=[];for(let g=0;g<h;g++){let x=g*u-a;for(let A=0;A<c;A++){let S=A*f-r;m.push(S,-x,0),v.push(0,0,1),p.push(A/o),p.push(1-g/l)}}for(let g=0;g<l;g++)for(let x=0;x<o;x++){let A=x+c*g,S=x+c*(g+1),E=x+1+c*(g+1),T=x+1+c*g;d.push(A,S,T),d.push(S,E,T)}this.setIndex(d),this.setAttribute("position",new vi(m,3)),this.setAttribute("normal",new vi(v,3)),this.setAttribute("uv",new vi(p,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.width,t.height,t.widthSegments,t.heightSegments)}};function ks(n){let t={};for(let e in n){t[e]={};for(let i in n[e]){let s=n[e][i];if(tu(s))s.isRenderTargetTexture?(Gt("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][i]=null):t[e][i]=s.clone();else if(Array.isArray(s))if(tu(s[0])){let r=[];for(let a=0,o=s.length;a<o;a++)r[a]=s[a].clone();t[e][i]=r}else t[e][i]=s.slice();else t[e][i]=s}}return t}function ui(n){let t={};for(let e=0;e<n.length;e++){let i=ks(n[e]);for(let s in i)t[s]=i[s]}return t}function tu(n){return n&&(n.isColor||n.isMatrix3||n.isMatrix4||n.isVector2||n.isVector3||n.isVector4||n.isTexture||n.isQuaternion)}function Kp(n){let t=[];for(let e=0;e<n.length;e++)t.push(n[e].clone());return t}function Th(n){let t=n.getRenderTarget();return t===null?n.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:ae.workingColorSpace}var Gu={clone:ks,merge:ui},Yp=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Jp=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,We=class extends Cs{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Yp,this.fragmentShader=Jp,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=ks(t.uniforms),this.uniformsGroups=Kp(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.linewidth=t.linewidth,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this.defaultAttributeValues=Object.assign({},t.defaultAttributeValues),this.index0AttributeName=t.index0AttributeName,this.uniformsNeedUpdate=t.uniformsNeedUpdate,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let s in this.uniforms){let a=this.uniforms[s].value;a&&a.isTexture?e.uniforms[s]={type:"t",value:a.toJSON(t).uuid}:a&&a.isColor?e.uniforms[s]={type:"c",value:a.getHex()}:a&&a.isVector2?e.uniforms[s]={type:"v2",value:a.toArray()}:a&&a.isVector3?e.uniforms[s]={type:"v3",value:a.toArray()}:a&&a.isVector4?e.uniforms[s]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?e.uniforms[s]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?e.uniforms[s]={type:"m4",value:a.toArray()}:e.uniforms[s]={value:a}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let i={};for(let s in this.extensions)this.extensions[s]===!0&&(i[s]=!0);return Object.keys(i).length>0&&(e.extensions=i),e}fromJSON(t,e){if(super.fromJSON(t,e),t.uniforms!==void 0)for(let i in t.uniforms){let s=t.uniforms[i];switch(this.uniforms[i]={},s.type){case"t":this.uniforms[i].value=e[s.value]||null;break;case"c":this.uniforms[i].value=new Vt().setHex(s.value);break;case"v2":this.uniforms[i].value=new Qt().fromArray(s.value);break;case"v3":this.uniforms[i].value=new U().fromArray(s.value);break;case"v4":this.uniforms[i].value=new le().fromArray(s.value);break;case"m3":this.uniforms[i].value=new Ht().fromArray(s.value);break;case"m4":this.uniforms[i].value=new Jt().fromArray(s.value);break;default:this.uniforms[i].value=s.value}}if(t.defines!==void 0&&(this.defines=t.defines),t.vertexShader!==void 0&&(this.vertexShader=t.vertexShader),t.fragmentShader!==void 0&&(this.fragmentShader=t.fragmentShader),t.glslVersion!==void 0&&(this.glslVersion=t.glslVersion),t.extensions!==void 0)for(let i in t.extensions)this.extensions[i]=t.extensions[i];return t.lights!==void 0&&(this.lights=t.lights),t.clipping!==void 0&&(this.clipping=t.clipping),this}},Fo=class extends We{constructor(t){super(t),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}};var ko=class extends Cs{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Au,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},Uo=class extends Cs{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}};function sr(n,t){return!n||n.constructor===t?n:typeof t.BYTES_PER_ELEMENT=="number"?new t(n):Array.prototype.slice.call(n)}function uo(n){return n!==void 0&&n.inTangents!==void 0&&n.outTangents!==void 0}var as=class{constructor(t,e,i,s){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new e.constructor(i),this.sampleValues=e,this.valueSize=i,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,i=this._cachedIndex,s=e[i],r=e[i-1];i:{t:{let a;e:{n:if(!(t<s)){for(let o=i+2;;){if(s===void 0){if(t<r)break n;return i=e.length,this._cachedIndex=i,this.copySampleValue_(i-1)}if(i===o)break;if(r=s,s=e[++i],t<s)break t}a=e.length;break e}if(!(t>=r)){let o=e[1];t<o&&(i=2,r=o);for(let l=i-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===l)break;if(s=r,r=e[--i-1],t>=r)break t}a=i,i=0;break e}break i}for(;i<a;){let o=i+a>>>1;t<e[o]?a=o:i=o+1}if(s=e[i],r=e[i-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return i=e.length,this._cachedIndex=i,this.copySampleValue_(i-1)}this._cachedIndex=i,this.intervalChanged_(i,r,s)}return this.interpolate_(i,r,t,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,i=this.sampleValues,s=this.valueSize,r=t*s;for(let a=0;a!==s;++a)e[a]=i[r+a];return e}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},Oo=class extends as{constructor(t,e,i,s){super(t,e,i,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Kc,endingEnd:Kc}}intervalChanged_(t,e,i){let s=this.parameterPositions,r=t-2,a=t+1,o=s[r],l=s[a];if(o===void 0)switch(this.getSettings_().endingStart){case Yc:r=t,o=2*e-i;break;case Jc:r=s.length-2,o=e+s[r]-s[r+1];break;default:r=t,o=i}if(l===void 0)switch(this.getSettings_().endingEnd){case Yc:a=t,l=2*i-e;break;case Jc:a=1,l=i+s[1]-s[0];break;default:a=t-1,l=e}let c=(i-e)*.5,h=this.valueSize;this._weightPrev=c/(e-o),this._weightNext=c/(l-i),this._offsetPrev=r*h,this._offsetNext=a*h}interpolate_(t,e,i,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=t*o,c=l-o,h=this._offsetPrev,f=this._offsetNext,u=this._weightPrev,d=this._weightNext,m=(i-e)/(s-e),v=m*m,p=v*m,g=-u*p+2*u*v-u*m,x=(1+u)*p+(-1.5-2*u)*v+(-.5+u)*m+1,A=(-1-d)*p+(1.5+d)*v+.5*m,S=d*p-d*v;for(let E=0;E!==o;++E)r[E]=g*a[h+E]+x*a[c+E]+A*a[l+E]+S*a[f+E];return r}},zo=class extends as{constructor(t,e,i,s){super(t,e,i,s)}interpolate_(t,e,i,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=t*o,c=l-o,h=(i-e)/(s-e),f=1-h;for(let u=0;u!==o;++u)r[u]=a[c+u]*f+a[l+u]*h;return r}},Bo=class extends as{constructor(t,e,i,s){super(t,e,i,s)}interpolate_(t){return this.copySampleValue_(t-1)}},Go=class extends as{interpolate_(t,e,i,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=t*o,c=l-o,h=this.inTangents,f=this.outTangents;if(!h||!f){let m=(i-e)/(s-e),v=1-m;for(let p=0;p!==o;++p)r[p]=a[c+p]*v+a[l+p]*m;return r}let u=o*2,d=t-1;for(let m=0;m!==o;++m){let v=a[c+m],p=a[l+m],g=d*u+m*2,x=f[g],A=f[g+1],S=t*u+m*2,E=h[S],T=h[S+1],b=$p(i,e,x,E,s);r[m]=Hu(b,v,A,T,p)}return r}};function Hu(n,t,e,i,s){let r=1-n;return r*r*r*t+3*r*r*n*e+3*r*n*n*i+n*n*n*s}function Zp(n,t,e,i,s){let r=1-n;return 3*r*r*(e-t)+6*r*n*(i-e)+3*n*n*(s-i)}function $p(n,t,e,i,s){let r=(n-t)/(s-t);for(let a=0;a<8;a++){let o=Hu(r,t,e,i,s)-n;if(Math.abs(o)<1e-10)break;let l=Zp(r,t,e,i,s);if(Math.abs(l)<1e-10)break;r=Math.max(0,Math.min(1,r-o/l))}return r}var Di=class{constructor(t,e,i,s){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=sr(e,this.TimeBufferType),this.values=sr(i,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,i;if(e.toJSON!==this.toJSON)i=e.toJSON(t);else{i={name:t.name,times:sr(t.times,Array),values:sr(t.values,Array)};let s=t.getInterpolation();s!==t.DefaultInterpolation&&(i.interpolation=s),uo(t.settings)&&(i.settings={inTangents:sr(t.settings.inTangents,Array),outTangents:sr(t.settings.outTangents,Array)})}return i.type=t.ValueTypeName,i}InterpolantFactoryMethodDiscrete(t){return new Bo(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new zo(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new Oo(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodBezier(t){let e=new Go(this.times,this.values,this.getValueSize(),t);return this.settings&&(e.inTangents=this.settings.inTangents,e.outTangents=this.settings.outTangents),e}setInterpolation(t){let e;switch(t){case jr:e=this.InterpolantFactoryMethodDiscrete;break;case Ao:e=this.InterpolantFactoryMethodLinear;break;case bo:e=this.InterpolantFactoryMethodSmooth;break;case jc:e=this.InterpolantFactoryMethodBezier;break}if(e===void 0){let i="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(i);return Gt("KeyframeTrack:",i),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return jr;case this.InterpolantFactoryMethodLinear:return Ao;case this.InterpolantFactoryMethodSmooth:return bo;case this.InterpolantFactoryMethodBezier:return jc}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let i=0,s=e.length;i!==s;++i)e[i]+=t;uo(this.settings)&&(eu(this.settings.inTangents,t),eu(this.settings.outTangents,t))}return this}scale(t){if(t!==1){let e=this.times;for(let i=0,s=e.length;i!==s;++i)e[i]*=t;uo(this.settings)&&(iu(this.settings.inTangents,t),iu(this.settings.outTangents,t))}return this}trim(t,e){let i=this.times,s=i.length,r=0,a=s-1;for(;r!==s&&i[r]<t;)++r;for(;a!==-1&&i[a]>e;)--a;if(++a,r!==0||a!==s){r>=a&&(a=Math.max(a,1),r=a-1);let o=this.getValueSize();this.times=i.slice(r,a),this.values=this.values.slice(r*o,a*o)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(zt("KeyframeTrack: Invalid value size in track.",this),t=!1);let i=this.times,s=this.values,r=i.length;r===0&&(zt("KeyframeTrack: Track is empty.",this),t=!1);let a=null;for(let o=0;o!==r;o++){let l=i[o];if(typeof l=="number"&&isNaN(l)){zt("KeyframeTrack: Time is not a valid number.",this,o,l),t=!1;break}if(a!==null&&a>l){zt("KeyframeTrack: Out of order keys.",this,o,l,a),t=!1;break}a=l}if(s!==void 0&&wp(s))for(let o=0,l=s.length;o!==l;++o){let c=s[o];if(isNaN(c)){zt("KeyframeTrack: Value is not a valid number.",this,o,c),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),i=this.getValueSize(),s=this.getInterpolation()===bo,r=t.length-1,a=1;for(let o=1;o<r;++o){let l=!1,c=t[o],h=t[o+1];if(c!==h&&(o!==1||c!==t[0]))if(s)l=!0;else{let f=o*i,u=f-i,d=f+i;for(let m=0;m!==i;++m){let v=e[f+m];if(v!==e[u+m]||v!==e[d+m]){l=!0;break}}}if(l){if(o!==a){t[a]=t[o];let f=o*i,u=a*i;for(let d=0;d!==i;++d)e[u+d]=e[f+d]}++a}}if(r>0){t[a]=t[r];for(let o=r*i,l=a*i,c=0;c!==i;++c)e[l+c]=e[o+c];++a}return a!==t.length?(this.times=t.slice(0,a),this.values=e.slice(0,a*i)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),i=this.constructor,s=new i(this.name,t,e);return s.createInterpolant=this.createInterpolant,uo(this.settings)&&(s.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),s}};function eu(n,t){for(let e=0,i=n.length;e!==i;e+=2)n[e]+=t}function iu(n,t){for(let e=0,i=n.length;e!==i;e+=2)n[e]*=t}Di.prototype.ValueTypeName="";Di.prototype.TimeBufferType=Float32Array;Di.prototype.ValueBufferType=Float32Array;Di.prototype.DefaultInterpolation=Ao;var os=class extends Di{constructor(t,e,i){super(t,e,i)}};os.prototype.ValueTypeName="bool";os.prototype.ValueBufferType=Array;os.prototype.DefaultInterpolation=jr;os.prototype.InterpolantFactoryMethodLinear=void 0;os.prototype.InterpolantFactoryMethodSmooth=void 0;var Ho=class extends Di{constructor(t,e,i,s){super(t,e,i,s)}};Ho.prototype.ValueTypeName="color";var Vo=class extends Di{constructor(t,e,i,s){super(t,e,i,s)}};Vo.prototype.ValueTypeName="number";var Wo=class extends as{constructor(t,e,i,s){super(t,e,i,s)}interpolate_(t,e,i,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=(i-e)/(s-e),c=t*o;for(let h=c+o;c!==h;c+=4)Ze.slerpFlat(r,0,a,c-o,a,c,l);return r}},oa=class extends Di{constructor(t,e,i,s){super(t,e,i,s)}InterpolantFactoryMethodLinear(t){return new Wo(this.times,this.values,this.getValueSize(),t)}};oa.prototype.ValueTypeName="quaternion";oa.prototype.InterpolantFactoryMethodSmooth=void 0;var ls=class extends Di{constructor(t,e,i){super(t,e,i)}};ls.prototype.ValueTypeName="string";ls.prototype.ValueBufferType=Array;ls.prototype.DefaultInterpolation=jr;ls.prototype.InterpolantFactoryMethodLinear=void 0;ls.prototype.InterpolantFactoryMethodSmooth=void 0;var qo=class extends Di{constructor(t,e,i,s){super(t,e,i,s)}};qo.prototype.ValueTypeName="vector";var Xo=class{constructor(t,e,i){let s=this,r=!1,a=0,o=0,l,c=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=i,this._abortController=null,this.itemStart=function(h){o++,r===!1&&s.onStart!==void 0&&s.onStart(h,a,o),r=!0},this.itemEnd=function(h){a++,s.onProgress!==void 0&&s.onProgress(h,a,o),a===o&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(h){s.onError!==void 0&&s.onError(h)},this.resolveURL=function(h){return h=h.normalize("NFC"),l?l(h):h},this.setURLModifier=function(h){return l=h,this},this.addHandler=function(h,f){return c.push(h,f),this},this.removeHandler=function(h){let f=c.indexOf(h);return f!==-1&&c.splice(f,2),this},this.getHandler=function(h){for(let f=0,u=c.length;f<u;f+=2){let d=c[f],m=c[f+1];if(d.global&&(d.lastIndex=0),d.test(h))return m}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},Vu=new Xo,jo=class{constructor(t){this.manager=t!==void 0?t:Vu,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(t,e){let i=this;return new Promise(function(s,r){i.load(t,s,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}setPriority(t){return this.priority=t,this}setCache(t){return this.cache=t,this}abort(){return this}};jo.DEFAULT_MATERIAL_NAME="__DEFAULT";var po=new U,mo=new Ze,Sn=new U,la=class extends Cn{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Jt,this.projectionMatrix=new Jt,this.projectionMatrixInverse=new Jt,this.coordinateSystem=Yi,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorld.decompose(po,mo,Sn),Sn.x===1&&Sn.y===1&&Sn.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(po,mo,Sn.set(1,1,1)).invert()}updateWorldMatrix(t,e,i=!1){let s=super.updateWorldMatrix(t,e,i);return this.matrixWorld.decompose(po,mo,Sn),Sn.x===1&&Sn.y===1&&Sn.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(po,mo,Sn.set(1,1,1)).invert(),s}clone(){return new this.constructor().copy(this)}},rs=new U,nu=new Qt,su=new Qt,bi=class extends la{constructor(t=50,e=1,i=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=i,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=Ro*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(wc*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return Ro*2*Math.atan(Math.tan(wc*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,i){rs.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(rs.x,rs.y).multiplyScalar(-t/rs.z),rs.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(rs.x,rs.y).multiplyScalar(-t/rs.z)}getViewSize(t,e){return this.getViewBounds(t,nu,su),e.subVectors(su,nu)}setViewOffset(t,e,i,s,r,a){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(wc*.5*this.fov)/this.zoom,i=2*e,s=this.aspect*i,r=-.5*s,a=this.view;if(this.view!==null&&this.view.enabled){let l=a.fullWidth,c=a.fullHeight;r+=a.offsetX*s/l,e-=a.offsetY*i/c,s*=a.width/l,i*=a.height/c}let o=this.filmOffset;o!==0&&(r+=t*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,e,e-i,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}};var dr=class extends la{constructor(t=-1,e=1,i=1,s=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=i,this.bottom=s,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,i,s,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=i-t,a=i+t,o=s+e,l=s-e;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,a=r+c*this.view.width,o-=h*this.view.offsetY,l=o-h*this.view.height}this.projectionMatrix.makeOrthographic(r,a,o,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}};var ca=class extends Si{constructor(){super(),this.isInstancedBufferGeometry=!0,this.type="InstancedBufferGeometry",this.instanceCount=1/0}copy(t){return super.copy(t),this.instanceCount=t.instanceCount,this}toJSON(){let t=super.toJSON();return t.instanceCount=this.instanceCount,t.isInstancedBufferGeometry=!0,t}};var rr=-90,ar=1,pr=class extends Cn{constructor(t,e,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new bi(rr,ar,t,e);s.layers=this.layers,this.add(s);let r=new bi(rr,ar,t,e);r.layers=this.layers,this.add(r);let a=new bi(rr,ar,t,e);a.layers=this.layers,this.add(a);let o=new bi(rr,ar,t,e);o.layers=this.layers,this.add(o);let l=new bi(rr,ar,t,e);l.layers=this.layers,this.add(l);let c=new bi(rr,ar,t,e);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[i,s,r,a,o,l]=e;for(let c of e)this.remove(c);if(t===Yi)i.up.set(0,1,0),i.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(t===Yr)i.up.set(0,-1,0),i.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let c of e)this.add(c),c.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:i,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[r,a,o,l,c,h]=this.children,f=t.getRenderTarget(),u=t.getActiveCubeFace(),d=t.getActiveMipmapLevel(),m=t.xr.enabled;t.xr.enabled=!1;let v=i.texture.mipmapsAutoUpdate;i.texture.mipmapsAutoUpdate=!1;let p=!1;t.isWebGLRenderer===!0?p=t.state.buffers.depth.getReversed():p=t.reversedDepthBuffer,t.setRenderTarget(i,0,s),p&&t.autoClear===!1&&t.clearDepth(),t.render(e,r),t.setRenderTarget(i,1,s),p&&t.autoClear===!1&&t.clearDepth(),t.render(e,a),t.setRenderTarget(i,2,s),p&&t.autoClear===!1&&t.clearDepth(),t.render(e,o),t.setRenderTarget(i,3,s),p&&t.autoClear===!1&&t.clearDepth(),t.render(e,l),t.setRenderTarget(i,4,s),p&&t.autoClear===!1&&t.clearDepth(),t.render(e,c),i.texture.mipmapsAutoUpdate=v,t.setRenderTarget(i,5,s),p&&t.autoClear===!1&&t.clearDepth(),t.render(e,h),t.setRenderTarget(f,u,d),t.xr.enabled=m,i.texture.needsPMREMUpdate=!0}},Ko=class extends bi{constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t,this.perCameraFrustumCulled=!1}};var Eh="\\[\\]\\.:\\/",Qp=new RegExp("["+Eh+"]","g"),Ah="[^"+Eh+"]",t0="[^"+Eh.replace("\\.","")+"]",e0=/((?:WC+[\/:])*)/.source.replace("WC",Ah),i0=/(WCOD+)?/.source.replace("WCOD",t0),n0=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Ah),s0=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Ah),r0=new RegExp("^"+e0+i0+n0+s0+"$"),a0=["material","materials","bones","map"],go=["__proto__","constructor","prototype"],Zc=class{constructor(t,e,i){let s=i||Te.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,s)}getValue(t,e){this.bind();let i=this._targetGroup.nCachedObjects_,s=this._bindings[i];s!==void 0&&s.getValue(t,e)}setValue(t,e){let i=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=i.length;s!==r;++s)i[s].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,i=t.length;e!==i;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,i=t.length;e!==i;++e)t[e].unbind()}},Te=class n{constructor(t,e,i){this.path=e,this.parsedPath=i||n.parseTrackName(e),this.node=n.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,i){return t&&t.isAnimationObjectGroup?new n.Composite(t,e,i):new n(t,e,i)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(Qp,"")}static parseTrackName(t){let e=r0.exec(t);if(e===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+t);let i={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},s=i.nodeName&&i.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=i.nodeName.substring(s+1);a0.indexOf(r)!==-1&&(i.nodeName=i.nodeName.substring(0,s),i.objectName=r)}if(i.propertyName===null||i.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+t);return i}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let i=t.skeleton.getBoneByName(e);if(i!==void 0)return i}if(t.children){let i=function(r){for(let a=0;a<r.length;a++){let o=r[a];if(o.name===e||o.uuid===e)return o;let l=i(o.children);if(l)return l}return null},s=i(t.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)t[e++]=i[s]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,i=e.objectName,s=e.propertyName,r=e.propertyIndex;if(t||(t=n.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){Gt("PropertyBinding: No target node found for track: "+this.path+".");return}if(go.includes(i)||go.includes(e.objectIndex)||go.includes(s)||go.includes(r)){zt("PropertyBinding: Can not bind to unsafe property for track: "+this.path+".");return}if(i){let c=e.objectIndex;switch(i){case"materials":if(!t.material){zt("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){zt("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){zt("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let h=0;h<t.length;h++)if(t[h].name===c){c=h;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){zt("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){zt("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[i]===void 0){zt("PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[i]}if(c!==void 0){if(t[c]===void 0){zt("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[c]}}let a=t[s];if(a===void 0){let c=e.nodeName;zt("PropertyBinding: Trying to update property for track: "+c+"."+s+" but it wasn't found.",t);return}let o=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?o=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!t.geometry){zt("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){zt("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[r]!==void 0&&(r=t.morphTargetDictionary[r])}if(a[r]===void 0){zt("PropertyBinding: Trying to update property index for track: "+this.path+" but it wasn't found.",t);return}l=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=r}else a.fromArray!==void 0&&a.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(l=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=s;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Te.Composite=Zc;Te.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Te.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Te.prototype.GetterByBindingType=[Te.prototype._getValue_direct,Te.prototype._getValue_array,Te.prototype._getValue_arrayElement,Te.prototype._getValue_toArray];Te.prototype.SetterByBindingTypeAndVersioning=[[Te.prototype._setValue_direct,Te.prototype._setValue_direct_setNeedsUpdate,Te.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Te.prototype._setValue_array,Te.prototype._setValue_array_setNeedsUpdate,Te.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Te.prototype._setValue_arrayElement,Te.prototype._setValue_arrayElement_setNeedsUpdate,Te.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Te.prototype._setValue_fromArray,Te.prototype._setValue_fromArray_setNeedsUpdate,Te.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var y1=new Float32Array(1);var Dh=class Dh{constructor(t,e,i,s){this.elements=[1,0,0,1],t!==void 0&&this.set(t,e,i,s)}identity(){return this.set(1,0,0,1),this}fromArray(t,e=0){for(let i=0;i<4;i++)this.elements[i]=t[i+e];return this}set(t,e,i,s){let r=this.elements;return r[0]=t,r[2]=e,r[1]=i,r[3]=s,this}};Dh.prototype.isMatrix2=!0;var $c=Dh;function Rh(n,t,e,i){let s=o0(i);switch(e){case vh:return n*t;case el:return n*t/s.components*s.byteLength;case il:return n*t/s.components*s.byteLength;case hs:return n*t*2/s.components*s.byteLength;case nl:return n*t*2/s.components*s.byteLength;case xh:return n*t*3/s.components*s.byteLength;case dn:return n*t*4/s.components*s.byteLength;case sl:return n*t*4/s.components*s.byteLength;case pa:case ma:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*8;case ga:case ba:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*16;case al:case ll:return Math.max(n,16)*Math.max(t,8)/4;case rl:case ol:return Math.max(n,8)*Math.max(t,8)/2;case cl:case hl:case ul:case dl:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*8;case fl:case va:case pl:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*16;case ml:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*16;case gl:return Math.floor((n+4)/5)*Math.floor((t+3)/4)*16;case bl:return Math.floor((n+4)/5)*Math.floor((t+4)/5)*16;case vl:return Math.floor((n+5)/6)*Math.floor((t+4)/5)*16;case xl:return Math.floor((n+5)/6)*Math.floor((t+5)/6)*16;case _l:return Math.floor((n+7)/8)*Math.floor((t+4)/5)*16;case yl:return Math.floor((n+7)/8)*Math.floor((t+5)/6)*16;case Ml:return Math.floor((n+7)/8)*Math.floor((t+7)/8)*16;case Sl:return Math.floor((n+9)/10)*Math.floor((t+4)/5)*16;case wl:return Math.floor((n+9)/10)*Math.floor((t+5)/6)*16;case Tl:return Math.floor((n+9)/10)*Math.floor((t+7)/8)*16;case El:return Math.floor((n+9)/10)*Math.floor((t+9)/10)*16;case Al:return Math.floor((n+11)/12)*Math.floor((t+9)/10)*16;case Rl:return Math.floor((n+11)/12)*Math.floor((t+11)/12)*16;case Cl:case Pl:case Il:return Math.ceil(n/4)*Math.ceil(t/4)*16;case Ll:case Dl:return Math.ceil(n/4)*Math.ceil(t/4)*8;case xa:case Nl:return Math.ceil(n/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function o0(n){switch(n){case Fi:case ph:return{byteLength:1,components:1};case vr:case mh:case un:return{byteLength:2,components:1};case Qo:case tl:return{byteLength:2,components:4};case ki:case $o:case Ui:return{byteLength:4,components:1};case gh:case bh:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${n}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"188"}}));typeof window<"u"&&(window.__THREE__?Gt("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="188");function fd(){let n=null,t=!1,e=null,i=null;function s(r,a){i=n.requestAnimationFrame(s),e(r,a)}return{start:function(){t!==!0&&e!==null&&n!==null&&(i=n.requestAnimationFrame(s),t=!0)},stop:function(){n!==null&&n.cancelAnimationFrame(i),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){n=r}}}function c0(n){let t=new WeakMap;function e(l,c){let h=l.array,f=l.usage,u=h.byteLength,d=n.createBuffer();n.bindBuffer(c,d),n.bufferData(c,h,f),l.onUploadCallback();let m;if(h instanceof Float32Array)m=n.FLOAT;else if(typeof Float16Array<"u"&&h instanceof Float16Array)m=n.HALF_FLOAT;else if(h instanceof Uint16Array)m=n.UNSIGNED_SHORT;else if(h instanceof Int16Array)m=n.SHORT;else if(h instanceof Uint32Array)m=n.UNSIGNED_INT;else if(h instanceof Int32Array)m=n.INT;else if(h instanceof Int8Array)m=n.BYTE;else if(h instanceof Uint8Array)m=n.UNSIGNED_BYTE;else if(h instanceof Uint8ClampedArray)m=n.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+h);return{buffer:d,type:m,bytesPerElement:h.BYTES_PER_ELEMENT,version:l.version,size:u}}function i(l,c,h){let f=c.array,u=c.updateRanges;if(n.bindBuffer(h,l),u.length===0)n.bufferSubData(h,0,f);else{u.sort(s);let d=0;for(let m=1;m<u.length;m++){let v=u[d],p=u[m];p.start<=v.start+v.count+1?v.count=Math.max(v.count,p.start+p.count-v.start):(++d,u[d]=p)}u.length=d+1;for(let m=0,v=u.length;m<v;m++){let p=u[m];n.bufferSubData(h,p.start*f.BYTES_PER_ELEMENT,f,p.start,p.count)}c.clearUpdateRanges()}c.onUploadCallback()}function s(l,c){return l.start-c.start}function r(l){return l.isInterleavedBufferAttribute&&(l=l.data),t.get(l)}function a(l){l.isInterleavedBufferAttribute&&(l=l.data);let c=t.get(l);c&&(n.deleteBuffer(c.buffer),t.delete(l))}function o(l,c){if(l.isInterleavedBufferAttribute&&(l=l.data),l.isGLBufferAttribute){let f=t.get(l);(!f||f.version<l.version)&&t.set(l,{buffer:l.buffer,type:l.type,bytesPerElement:l.elementSize,version:l.version});return}let h=t.get(l);if(h===void 0)t.set(l,e(l,c));else if(h.version<l.version){if(h.size!==l.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(h.buffer,l,c),h.version=l.version}}return{get:r,remove:a,update:o}}var h0=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,f0=`#ifdef USE_ALPHAHASH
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
#endif`,u0=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,d0=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,p0=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,m0=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,g0=`#ifdef USE_AOMAP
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
#endif`,b0=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,v0=`#ifdef USE_BATCHING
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
#endif`,x0=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,_0=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,y0=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,M0=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,S0=`#ifdef USE_IRIDESCENCE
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
#endif`,w0=`#ifdef USE_BUMPMAP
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
#endif`,T0=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,E0=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,A0=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,R0=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,C0=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,P0=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,I0=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,L0=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,D0=`#define PI 3.141592653589793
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
} // validated`,N0=`vec3 transformedNormal = objectNormal;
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
#endif`,F0=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,k0=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,U0=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,O0=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,z0="gl_FragColor = linearToOutputTexel( gl_FragColor );",B0=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,G0=`#ifdef USE_ENVMAP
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
#endif`,H0=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,V0=`#ifdef USE_ENVMAP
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
#endif`,W0=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,q0=`#ifdef USE_ENVMAP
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
#endif`,X0=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,j0=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,K0=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Y0=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,J0=`#ifdef USE_GRADIENTMAP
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
}`,Z0=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,$0=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Q0=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,tm=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,em=`#ifdef USE_ANISOTROPY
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
#endif`,im=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,nm=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,sm=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,rm=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,am=`PhysicalMaterial material;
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
#endif`,om=`uniform sampler2D dfgLUT;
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
}`,lm=`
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
#endif`,cm=`#if defined( RE_IndirectDiffuse )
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
#endif`,hm=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,fm=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,um=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,dm=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,pm=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,mm=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,gm=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,bm=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,vm=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,xm=`#if defined( USE_POINTS_UV )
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
#endif`,_m=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,ym=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Mm=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Sm=`#if defined( USE_MORPHCOLORS )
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
#endif`,wm=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Tm=`#ifdef USE_MORPHTARGETS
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
#endif`,Em=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Am=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,Rm=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,Cm=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Pm=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Im=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,Lm=`#ifdef USE_NORMALMAP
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
#endif`,Dm=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Nm=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Fm=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,km=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Um=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Om=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,zm=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Bm=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Gm=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Hm=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Vm=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Wm=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,qm=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Xm=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,jm=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,Km=`float getShadowMask() {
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
}`,Ym=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Jm=`#ifdef USE_SKINNING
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
#endif`,Zm=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,$m=`#ifdef USE_SKINNING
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
#endif`,Qm=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,tg=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,eg=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,ig=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,ng=`#ifdef USE_TRANSMISSION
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
#endif`,sg=`#ifdef USE_TRANSMISSION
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
#endif`,rg=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,ag=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,og=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,lg=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,cg=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,hg=`uniform sampler2D t2D;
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
}`,fg=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,ug=`uniform float backgroundBlurriness;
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
}`,dg=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,pg=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,mg=`#include <common>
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
}`,gg=`#if DEPTH_PACKING == 3200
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
}`,bg=`#define DISTANCE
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
}`,vg=`#define DISTANCE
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
}`,xg=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,_g=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,yg=`uniform float scale;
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
}`,Mg=`uniform vec3 diffuse;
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
}`,Sg=`#include <common>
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
}`,wg=`uniform vec3 diffuse;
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
}`,Tg=`#define LAMBERT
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
}`,Eg=`#define LAMBERT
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
}`,Ag=`#define MATCAP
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
}`,Rg=`#define MATCAP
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
}`,Cg=`#define NORMAL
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
}`,Pg=`#define NORMAL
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
}`,Ig=`#define PHONG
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
}`,Lg=`#define PHONG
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
}`,Dg=`#define STANDARD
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
}`,Ng=`#define STANDARD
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
}`,Fg=`#define TOON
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
}`,kg=`#define TOON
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
}`,Ug=`uniform float size;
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
}`,Og=`uniform vec3 diffuse;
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
}`,zg=`#include <common>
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
}`,Bg=`uniform vec3 color;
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
}`,Gg=`uniform float rotation;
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
}`,Hg=`uniform vec3 diffuse;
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
}`,te={alphahash_fragment:h0,alphahash_pars_fragment:f0,alphamap_fragment:u0,alphamap_pars_fragment:d0,alphatest_fragment:p0,alphatest_pars_fragment:m0,aomap_fragment:g0,aomap_pars_fragment:b0,batching_pars_vertex:v0,batching_vertex:x0,begin_vertex:_0,beginnormal_vertex:y0,bsdfs:M0,iridescence_fragment:S0,bumpmap_pars_fragment:w0,clipping_planes_fragment:T0,clipping_planes_pars_fragment:E0,clipping_planes_pars_vertex:A0,clipping_planes_vertex:R0,color_fragment:C0,color_pars_fragment:P0,color_pars_vertex:I0,color_vertex:L0,common:D0,defaultnormal_vertex:N0,displacementmap_pars_vertex:F0,displacementmap_vertex:k0,emissivemap_fragment:U0,emissivemap_pars_fragment:O0,colorspace_fragment:z0,colorspace_pars_fragment:B0,envmap_fragment:G0,envmap_common_pars_fragment:H0,envmap_pars_fragment:V0,envmap_pars_vertex:W0,envmap_physical_pars_fragment:em,envmap_vertex:q0,fog_vertex:X0,fog_pars_vertex:j0,fog_fragment:K0,fog_pars_fragment:Y0,gradientmap_pars_fragment:J0,lightmap_pars_fragment:Z0,lights_lambert_fragment:$0,lights_lambert_pars_fragment:Q0,lights_pars_begin:tm,lights_toon_fragment:im,lights_toon_pars_fragment:nm,lights_phong_fragment:sm,lights_phong_pars_fragment:rm,lights_physical_fragment:am,lights_physical_pars_fragment:om,lights_fragment_begin:lm,lights_fragment_maps:cm,lights_fragment_end:hm,lightprobes_pars_fragment:fm,logdepthbuf_fragment:um,logdepthbuf_pars_fragment:dm,logdepthbuf_pars_vertex:pm,logdepthbuf_vertex:mm,map_fragment:gm,map_pars_fragment:bm,map_particle_fragment:vm,map_particle_pars_fragment:xm,metalnessmap_fragment:_m,metalnessmap_pars_fragment:ym,morphinstance_vertex:Mm,morphcolor_vertex:Sm,morphnormal_vertex:wm,morphtarget_pars_vertex:Tm,morphtarget_vertex:Em,normal_fragment_begin:Am,normal_fragment_maps:Rm,normal_pars_fragment:Cm,normal_pars_vertex:Pm,normal_vertex:Im,normalmap_pars_fragment:Lm,clearcoat_normal_fragment_begin:Dm,clearcoat_normal_fragment_maps:Nm,clearcoat_pars_fragment:Fm,iridescence_pars_fragment:km,opaque_fragment:Um,packing:Om,premultiplied_alpha_fragment:zm,project_vertex:Bm,dithering_fragment:Gm,dithering_pars_fragment:Hm,roughnessmap_fragment:Vm,roughnessmap_pars_fragment:Wm,shadowmap_pars_fragment:qm,shadowmap_pars_vertex:Xm,shadowmap_vertex:jm,shadowmask_pars_fragment:Km,skinbase_vertex:Ym,skinning_pars_vertex:Jm,skinning_vertex:Zm,skinnormal_vertex:$m,specularmap_fragment:Qm,specularmap_pars_fragment:tg,tonemapping_fragment:eg,tonemapping_pars_fragment:ig,transmission_fragment:ng,transmission_pars_fragment:sg,uv_pars_fragment:rg,uv_pars_vertex:ag,uv_vertex:og,worldpos_vertex:lg,background_vert:cg,background_frag:hg,backgroundCube_vert:fg,backgroundCube_frag:ug,cube_vert:dg,cube_frag:pg,depth_vert:mg,depth_frag:gg,distance_vert:bg,distance_frag:vg,equirect_vert:xg,equirect_frag:_g,linedashed_vert:yg,linedashed_frag:Mg,meshbasic_vert:Sg,meshbasic_frag:wg,meshlambert_vert:Tg,meshlambert_frag:Eg,meshmatcap_vert:Ag,meshmatcap_frag:Rg,meshnormal_vert:Cg,meshnormal_frag:Pg,meshphong_vert:Ig,meshphong_frag:Lg,meshphysical_vert:Dg,meshphysical_frag:Ng,meshtoon_vert:Fg,meshtoon_frag:kg,points_vert:Ug,points_frag:Og,shadow_vert:zg,shadow_frag:Bg,sprite_vert:Gg,sprite_frag:Hg},wa=class extends _i{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let i={width:t,height:t,depth:1},s=[i,i,i,i,i,i];this.texture=new na(s),this._setTextureOptions(e),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let i={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new Yn(5,5,5),r=new We({name:"CubemapFromEquirect",uniforms:ks(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:$e,blending:Ds});r.uniforms.tEquirect.value=e;let a=new Fe(s,r),o=e.minFilter;return e.minFilter===wi&&(e.minFilter=ni),new pr(1,10,this).update(t,a),e.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(t,e=!0,i=!0,s=!0){let r=t.getRenderTarget();for(let a=0;a<6;a++)t.setRenderTarget(this,a),t.clear(e,i,s);t.setRenderTarget(r)}},zl=class{constructor(t,e){this._renderer=t,this._name=e,this._cubeCamera=new pr(1,10,null),this._boxMesh=new Fe(new Yn(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null}fromTexture(t,e){let i;return t.mapping===Jn||t.mapping===cs?(this._cubemapMaterial===null&&(this._cubemapMaterial=qu(this._name)),i=this._cubemapMaterial,i.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=Wu(this._name)),i=this._equirectMaterial),i.uniforms.envMap.value=t,this.render(e,0,i),e}render(t,e,i){let s=this._boxMesh,r=this._cubeCamera;s.material=i,r.renderTarget=t,r.activeMipmapLevel=e;let a=t.width>>e;t.viewport.set(0,0,a,a),r.update(this._renderer,s),t.viewport.set(0,0,t.width,t.height)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=qu(this._name),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Wu(this._name),this._compileMaterial(this._equirectMaterial))}dispose(){this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._boxMesh.geometry.dispose()}_compileMaterial(t){this._boxMesh.material=t,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}};function Bl(n,t,e){return new wa(n,{minFilter:wi,generateMipmaps:t,type:un,colorSpace:Kn,depthBuffer:e})}function _r(n,t,e){return new We({name:n,uniforms:t,vertexShader:te.cube_vert,fragmentShader:e,side:$e,blending:Ds,depthTest:!1,depthWrite:!1})}function Wu(n){return _r(n+"EquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function qu(n){return _r(n+"CubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureLod( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ), 0.0 ).rgb, 1.0 );

		}
	`)}var Vg=256,Xu=256,Wg=512,kh=class{constructor(t){this._cubeMapGenerator=new zl(t,"BackgroundBlur"),this._sourceTarget=null,this._blurMaterial=null}fromTexture(t,e,i=null){let s=e*9-1,r=(s<0?Math.max(s+1,0):Math.pow(2,s))/64,a=Math.min(Math.max(kl(6/r),16),Vg),o=Math.min(2*a,Xu),l=2/o,c=2/a,h=Math.max(Math.sqrt(Math.max(r*r-c*c/3-l*l/6,0)),.25*c);i!==null&&i.width!==a&&(i.dispose(),i=null),i===null&&(i=Bl(a,!1,!1),i.texture.minFilter=ni);let f=this._getSourceTarget(t);this._blurMaterial===null&&(this._blurMaterial=qg());let u=this._blurMaterial.uniforms;return u.envMap.value=f.texture,u.falloff.value=-.5/(h*h),u.level.value=Math.log2(f.width/o),u.sourceSize.value=o,u.radius.value=a>16?Math.ceil(4*h/l):0,this._cubeMapGenerator.render(i,0,this._blurMaterial),i}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._cubeMapGenerator.dispose()}_getSourceTarget(t){let e=t.image,s=t.mapping===Jn||t.mapping===cs?e[0].width||e[0].image.width:e.width/8,r=Math.min(Math.max(kl(s),Xu),Wg);return this._sourceTarget!==null&&this._sourceTarget.width!==r&&(this._sourceTarget.dispose(),this._sourceTarget=null),this._sourceTarget===null&&(this._sourceTarget=Bl(r,!0,!1)),this._cubeMapGenerator.fromTexture(t,this._sourceTarget),this._sourceTarget}};function qg(){return _r("BackgroundBlur",{envMap:{value:null},falloff:{value:0},level:{value:0},sourceSize:{value:0},radius:{value:0}},`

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
	`)}var mt={common:{diffuse:{value:new Vt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Ht},alphaMap:{value:null},alphaMapTransform:{value:new Ht},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Ht}},envmap:{envMap:{value:null},envMapRotation:{value:new Ht},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Ht}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Ht}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Ht},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Ht},normalScale:{value:new Qt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Ht},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Ht}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Ht}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Ht}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Vt(16777215)}},lights:{ambientLightColor:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]},probesIntensity:{value:[]}},points:{diffuse:{value:new Vt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Ht},alphaTest:{value:0},uvTransform:{value:new Ht}},sprite:{diffuse:{value:new Vt(16777215)},opacity:{value:1},center:{value:new Qt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Ht},alphaMap:{value:null},alphaMapTransform:{value:new Ht},alphaTest:{value:0}}},Un={basic:{uniforms:ui([mt.common,mt.specularmap,mt.envmap,mt.aomap,mt.lightmap,mt.fog]),vertexShader:te.meshbasic_vert,fragmentShader:te.meshbasic_frag},lambert:{uniforms:ui([mt.common,mt.specularmap,mt.envmap,mt.aomap,mt.lightmap,mt.emissivemap,mt.bumpmap,mt.normalmap,mt.displacementmap,mt.fog,mt.lights,{emissive:{value:new Vt(0)},envMapIntensity:{value:1}}]),vertexShader:te.meshlambert_vert,fragmentShader:te.meshlambert_frag},phong:{uniforms:ui([mt.common,mt.specularmap,mt.envmap,mt.aomap,mt.lightmap,mt.emissivemap,mt.bumpmap,mt.normalmap,mt.displacementmap,mt.fog,mt.lights,{emissive:{value:new Vt(0)},specular:{value:new Vt(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:te.meshphong_vert,fragmentShader:te.meshphong_frag},standard:{uniforms:ui([mt.common,mt.envmap,mt.aomap,mt.lightmap,mt.emissivemap,mt.bumpmap,mt.normalmap,mt.displacementmap,mt.roughnessmap,mt.metalnessmap,mt.fog,mt.lights,{emissive:{value:new Vt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:te.meshphysical_vert,fragmentShader:te.meshphysical_frag},toon:{uniforms:ui([mt.common,mt.aomap,mt.lightmap,mt.emissivemap,mt.bumpmap,mt.normalmap,mt.displacementmap,mt.gradientmap,mt.fog,mt.lights,{emissive:{value:new Vt(0)}}]),vertexShader:te.meshtoon_vert,fragmentShader:te.meshtoon_frag},matcap:{uniforms:ui([mt.common,mt.bumpmap,mt.normalmap,mt.displacementmap,mt.fog,{matcap:{value:null}}]),vertexShader:te.meshmatcap_vert,fragmentShader:te.meshmatcap_frag},points:{uniforms:ui([mt.points,mt.fog]),vertexShader:te.points_vert,fragmentShader:te.points_frag},dashed:{uniforms:ui([mt.common,mt.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:te.linedashed_vert,fragmentShader:te.linedashed_frag},depth:{uniforms:ui([mt.common,mt.displacementmap]),vertexShader:te.depth_vert,fragmentShader:te.depth_frag},normal:{uniforms:ui([mt.common,mt.bumpmap,mt.normalmap,mt.displacementmap,{opacity:{value:1}}]),vertexShader:te.meshnormal_vert,fragmentShader:te.meshnormal_frag},sprite:{uniforms:ui([mt.sprite,mt.fog]),vertexShader:te.sprite_vert,fragmentShader:te.sprite_frag},background:{uniforms:{uvTransform:{value:new Ht},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:te.background_vert,fragmentShader:te.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Ht}},vertexShader:te.backgroundCube_vert,fragmentShader:te.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:te.cube_vert,fragmentShader:te.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:te.equirect_vert,fragmentShader:te.equirect_frag},distance:{uniforms:ui([mt.common,mt.displacementmap,{referencePosition:{value:new U},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:te.distance_vert,fragmentShader:te.distance_frag},shadow:{uniforms:ui([mt.lights,mt.fog,{color:{value:new Vt(0)},opacity:{value:1}}]),vertexShader:te.shadow_vert,fragmentShader:te.shadow_frag}};Un.physical={uniforms:ui([Un.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Ht},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Ht},clearcoatNormalScale:{value:new Qt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Ht},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new Ht},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Ht},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Ht},sheen:{value:0},sheenColor:{value:new Vt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Ht},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Ht},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Ht},transmissionSamplerSize:{value:new Qt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Ht},attenuationDistance:{value:0},attenuationColor:{value:new Vt(0)},specularColor:{value:new Vt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Ht},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Ht},anisotropyVector:{value:new Qt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Ht}}]),vertexShader:te.meshphysical_vert,fragmentShader:te.meshphysical_frag};var Ul={r:0,b:0,g:0},Xg=new Jt,ud=new Ht;ud.set(-1,0,0,0,1,0,0,0,1);function jg(n,t,e,i,s,r){let a=new Vt(0),o=s===!0?0:1,l,c,h=null,f=0,u=null,d=new WeakMap,m=null;function v(E){let T=E.isScene===!0?E.background:null;if(T&&T.isTexture){let b=T.mapping;(b===Jn||b===cs||b===ua||b===da)&&E.backgroundBlurriness>0&&T.isPMREMTexture===!1?T=p(E):T=t.get(T)}return T}function p(E){let T=E.background,b=d.get(E);b===void 0&&(b={texture:null,version:0,blurriness:0,renderTarget:null,onTextureDispose:function(){b.texture.removeEventListener("dispose",b.onTextureDispose),b.texture=null,b.renderTarget.dispose(),b.renderTarget=null}},d.set(E,b));let w=E.backgroundBlurriness;if(b.texture!==T||b.version!==T.pmremVersion||b.blurriness!==w){let L=T.image;if(!(L&&(T.isCubeTexture===!0?L.length===6&&L.includes(void 0)===!1:L.height>0)))return null;m===null&&(m=new kh(n)),b.renderTarget=m.fromTexture(T,w,b.renderTarget),b.texture!==T&&(b.texture!==null&&b.texture.removeEventListener("dispose",b.onTextureDispose),T.addEventListener("dispose",b.onTextureDispose),b.texture=T),b.version=T.pmremVersion,b.blurriness=w}return b.renderTarget.texture}function g(E){let T=!1,b=v(E);b===null?A(a,o):b&&b.isColor&&(A(b,1),T=!0);let w=n.xr.getEnvironmentBlendMode();w==="additive"?e.buffers.color.setClear(0,0,0,1,r):w==="alpha-blend"&&e.buffers.color.setClear(0,0,0,0,r),(n.autoClear||T)&&(e.buffers.depth.setTest(!0),e.buffers.depth.setMask(!0),e.buffers.color.setMask(!0),n.clear(n.autoClearColor,n.autoClearDepth,n.autoClearStencil))}function x(E,T){let b=v(T);b&&b.isCubeTexture?(c===void 0&&(c=new Fe(new Yn(1,1,1),new We({name:"BackgroundCubeMaterial",uniforms:ks(Un.backgroundCube.uniforms),vertexShader:Un.backgroundCube.vertexShader,fragmentShader:Un.backgroundCube.fragmentShader,side:$e,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(w,L,C){this.matrixWorld.copyPosition(C.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),i.update(c)),c.material.uniforms.envMap.value=b,c.material.uniforms.backgroundBlurriness.value=T.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=T.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(Xg.makeRotationFromEuler(T.backgroundRotation)).transpose(),b.isRenderTargetTexture===!1&&c.material.uniforms.backgroundRotation.value.premultiply(ud),c.material.toneMapped=ae.getTransfer(b.colorSpace)!==ue,(h!==b||f!==b.version||u!==n.toneMapping)&&(c.material.needsUpdate=!0,h=b,f=b.version,u=n.toneMapping),c.layers.enableAll(),E.unshift(c,c.geometry,c.material,0,0,null)):b&&b.isTexture&&(l===void 0&&(l=new Fe(new Ls(2,2),new We({name:"BackgroundMaterial",uniforms:ks(Un.background.uniforms),vertexShader:Un.background.vertexShader,fragmentShader:Un.background.fragmentShader,side:Ni,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),i.update(l)),l.material.uniforms.t2D.value=b,l.material.uniforms.backgroundIntensity.value=T.backgroundIntensity,l.material.toneMapped=ae.getTransfer(b.colorSpace)!==ue,b.matrixAutoUpdate===!0&&b.updateMatrix(),l.material.uniforms.uvTransform.value.copy(b.matrix),(h!==b||f!==b.version||u!==n.toneMapping)&&(l.material.needsUpdate=!0,h=b,f=b.version,u=n.toneMapping),l.layers.enableAll(),E.unshift(l,l.geometry,l.material,0,0,null))}function A(E,T){E.getRGB(Ul,Th(n)),e.buffers.color.setClear(Ul.r,Ul.g,Ul.b,T,r)}function S(){c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),d=new WeakMap,m!==null&&(m.dispose(),m=null)}return{getClearColor:function(){return a},setClearColor:function(E,T=1){a.set(E),o=T,A(a,o)},getClearAlpha:function(){return o},setClearAlpha:function(E){o=E,A(a,o)},render:g,addToRenderList:x,dispose:S}}function Kg(n,t){let e=n.getParameter(n.MAX_VERTEX_ATTRIBS),i={},s=u(null),r=s,a=!1;function o(k,O,D,G,V){let $=!1,q=f(k,G,D,O);r!==q&&(r=q,c(r.object)),$=d(k,G,D,V),$&&m(k,G,D,V),V!==null&&t.update(V,n.ELEMENT_ARRAY_BUFFER),($||a)&&(a=!1,S(k,O,D,G),V!==null&&n.bindBuffer(n.ELEMENT_ARRAY_BUFFER,t.get(V).buffer))}function l(){return n.createVertexArray()}function c(k){return n.bindVertexArray(k)}function h(k){return n.deleteVertexArray(k)}function f(k,O,D,G){let V=G.wireframe===!0,$=i[O.id];$===void 0&&($={},i[O.id]=$);let q=k.isInstancedMesh===!0?k.id:0,tt=$[q];tt===void 0&&(tt={},$[q]=tt);let X=tt[D.id];X===void 0&&(X={},tt[D.id]=X);let et=X[V];return et===void 0&&(et=u(l()),X[V]=et),et}function u(k){let O=[],D=[],G=[];for(let V=0;V<e;V++)O[V]=0,D[V]=0,G[V]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:O,enabledAttributes:D,attributeDivisors:G,object:k,attributes:{},index:null}}function d(k,O,D,G){let V=r.attributes,$=O.attributes,q=0,tt=D.getAttributes();for(let X in tt)if(tt[X].location>=0){let xt=V[X],Mt=$[X];if(Mt===void 0&&(X==="instanceMatrix"&&k.instanceMatrix&&(Mt=k.instanceMatrix),X==="instanceColor"&&k.instanceColor&&(Mt=k.instanceColor)),xt===void 0||xt.attribute!==Mt||Mt&&xt.data!==Mt.data)return!0;q++}return r.attributesNum!==q||r.index!==G}function m(k,O,D,G){let V={},$=O.attributes,q=0,tt=D.getAttributes();for(let X in tt)if(tt[X].location>=0){let xt=$[X];xt===void 0&&(X==="instanceMatrix"&&k.instanceMatrix&&(xt=k.instanceMatrix),X==="instanceColor"&&k.instanceColor&&(xt=k.instanceColor));let Mt={};Mt.attribute=xt,xt&&xt.data&&(Mt.data=xt.data),V[X]=Mt,q++}r.attributes=V,r.attributesNum=q,r.index=G}function v(){let k=r.newAttributes;for(let O=0,D=k.length;O<D;O++)k[O]=0}function p(k){g(k,0)}function g(k,O){let D=r.newAttributes,G=r.enabledAttributes,V=r.attributeDivisors;D[k]=1,G[k]===0&&(n.enableVertexAttribArray(k),G[k]=1),V[k]!==O&&(n.vertexAttribDivisor(k,O),V[k]=O)}function x(){let k=r.newAttributes,O=r.enabledAttributes;for(let D=0,G=O.length;D<G;D++)O[D]!==k[D]&&(n.disableVertexAttribArray(D),O[D]=0)}function A(k,O,D,G,V,$,q){q===!0?n.vertexAttribIPointer(k,O,D,V,$):n.vertexAttribPointer(k,O,D,G,V,$)}function S(k,O,D,G){v();let V=G.attributes,$=D.getAttributes(),q=O.defaultAttributeValues;for(let tt in $){let X=$[tt];if(X.location>=0){let et=V[tt];if(et===void 0&&(tt==="instanceMatrix"&&k.instanceMatrix&&(et=k.instanceMatrix),tt==="instanceColor"&&k.instanceColor&&(et=k.instanceColor)),et!==void 0){let xt=et.normalized,Mt=et.itemSize,ne=t.get(et);if(ne===void 0)continue;let Z=ne.buffer,gt=ne.type,wt=ne.bytesPerElement,Nt=gt===n.INT||gt===n.UNSIGNED_INT||et.gpuType===$o;if(et.isInterleavedBufferAttribute){let bt=et.data,jt=bt.isInterleavedBuffer===!0?bt.stride:bt.itemSize,ze=et.offset;if(bt.isInstancedInterleavedBuffer||bt.isInstancedBufferAttribute){for(let kt=0;kt<X.locationSize;kt++)g(X.location+kt,bt.meshPerAttribute);k.isInstancedMesh!==!0&&G._maxInstanceCount===void 0&&(G._maxInstanceCount=bt.meshPerAttribute*bt.count)}else for(let kt=0;kt<X.locationSize;kt++)p(X.location+kt);n.bindBuffer(n.ARRAY_BUFFER,Z);for(let kt=0;kt<X.locationSize;kt++)A(X.location+kt,Mt/X.locationSize,gt,xt,jt*wt,(ze+Mt/X.locationSize*kt)*wt,Nt)}else{if(et.isInstancedBufferAttribute){for(let bt=0;bt<X.locationSize;bt++)g(X.location+bt,et.meshPerAttribute);k.isInstancedMesh!==!0&&G._maxInstanceCount===void 0&&(G._maxInstanceCount=et.meshPerAttribute*et.count)}else for(let bt=0;bt<X.locationSize;bt++)p(X.location+bt);n.bindBuffer(n.ARRAY_BUFFER,Z);for(let bt=0;bt<X.locationSize;bt++)A(X.location+bt,Mt/X.locationSize,gt,xt,Mt*wt,Mt/X.locationSize*bt*wt,Nt)}}else if(q!==void 0){let xt=q[tt];if(xt!==void 0)switch(xt.length){case 2:n.vertexAttrib2fv(X.location,xt);break;case 3:n.vertexAttrib3fv(X.location,xt);break;case 4:n.vertexAttrib4fv(X.location,xt);break;default:n.vertexAttrib1fv(X.location,xt)}}}}x()}function E(){L();for(let k in i){let O=i[k];for(let D in O){let G=O[D];for(let V in G){let $=G[V];for(let q in $)h($[q].object),delete $[q];delete G[V]}}delete i[k]}}function T(k){if(i[k.id]===void 0)return;let O=i[k.id];for(let D in O){let G=O[D];for(let V in G){let $=G[V];for(let q in $)h($[q].object),delete $[q];delete G[V]}}delete i[k.id]}function b(k){for(let O in i){let D=i[O];for(let G in D){let V=D[G];if(V[k.id]===void 0)continue;let $=V[k.id];for(let q in $)h($[q].object),delete $[q];delete V[k.id]}}}function w(k){for(let O in i){let D=i[O],G=k.isInstancedMesh===!0?k.id:0,V=D[G];if(V!==void 0){for(let $ in V){let q=V[$];for(let tt in q)h(q[tt].object),delete q[tt];delete V[$]}delete D[G],Object.keys(D).length===0&&delete i[O]}}}function L(){C(),a=!0,r!==s&&(r=s,c(r.object))}function C(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:o,reset:L,resetDefaultState:C,dispose:E,releaseStatesOfGeometry:T,releaseStatesOfObject:w,releaseStatesOfProgram:b,initAttributes:v,enableAttribute:p,disableUnusedAttributes:x}}function Yg(n,t,e){let i;function s(l){i=l}function r(l,c){n.drawArrays(i,l,c),e.update(c,i,1)}function a(l,c,h){h!==0&&(n.drawArraysInstanced(i,l,c,h),e.update(c,i,h))}function o(l,c,h){if(h===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,l,0,c,0,h);let u=0;for(let d=0;d<h;d++)u+=c[d];e.update(u,i,1)}this.setMode=s,this.render=r,this.renderInstances=a,this.renderMultiDraw=o}function Jg(n,t,e,i){let s;function r(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){let b=t.get("EXT_texture_filter_anisotropic");s=n.getParameter(b.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function a(b){return!(b!==dn&&i.convert(b)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(b){let w=b===un&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(b!==Fi&&b!==Ui&&!w&&i.convert(b)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_TYPE))}function l(b){if(b==="highp"){if(n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.HIGH_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.HIGH_FLOAT).precision>0)return"highp";b="mediump"}return b==="mediump"&&n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.MEDIUM_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=e.precision!==void 0?e.precision:"highp",h=l(c);h!==c&&(Gt("WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);let f=e.reversedDepthBuffer===!0&&t.has("EXT_clip_control"),u=e.logarithmicDepthBuffer===!0&&f===!1;e.reversedDepthBuffer===!0&&f===!1&&Gt("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),e.logarithmicDepthBuffer===!0&&f===!0&&Gt("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let d=n.getParameter(n.MAX_TEXTURE_IMAGE_UNITS),m=n.getParameter(n.MAX_VERTEX_TEXTURE_IMAGE_UNITS),v=n.getParameter(n.MAX_TEXTURE_SIZE),p=n.getParameter(n.MAX_CUBE_MAP_TEXTURE_SIZE),g=n.getParameter(n.MAX_VERTEX_ATTRIBS),x=n.getParameter(n.MAX_VERTEX_UNIFORM_VECTORS),A=n.getParameter(n.MAX_VARYING_VECTORS),S=n.getParameter(n.MAX_FRAGMENT_UNIFORM_VECTORS),E=n.getParameter(n.MAX_SAMPLES),T=n.getParameter(n.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:a,textureTypeReadable:o,precision:c,logarithmicDepthBuffer:u,reversedDepthBuffer:f,maxTextures:d,maxVertexTextures:m,maxTextureSize:v,maxCubemapSize:p,maxAttributes:g,maxVertexUniforms:x,maxVaryings:A,maxFragmentUniforms:S,maxSamples:E,samples:T}}function Zg(n){let t=this,e=null,i=0,s=!1,r=!1,a=new hn,o=new Ht,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(f,u){let d=f.length!==0||u||i!==0||s;return s=u,i=f.length,d},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(f,u){e=h(f,u,0)},this.setState=function(f,u,d){let m=f.clippingPlanes,v=f.clipIntersection,p=f.clipShadows,g=n.get(f);if(!s||m===null||m.length===0||r&&!p)r?h(null):c();else{let x=r?0:i,A=x*4,S=g.clippingState||null;l.value=S,S=h(m,u,A,d);for(let E=0;E!==A;++E)S[E]=e[E];g.clippingState=S,this.numIntersection=v?this.numPlanes:0,this.numPlanes+=x}};function c(){l.value!==e&&(l.value=e,l.needsUpdate=i>0),t.numPlanes=i,t.numIntersection=0}function h(f,u,d,m){let v=f!==null?f.length:0,p=null;if(v!==0){if(p=l.value,m!==!0||p===null){let g=d+v*4,x=u.matrixWorldInverse;o.getNormalMatrix(x),(p===null||p.length<g)&&(p=new Float32Array(g));for(let A=0,S=d;A!==v;++A,S+=4)a.copy(f[A]).applyMatrix4(x,o),a.normal.toArray(p,S),p[S+3]=a.constant}l.value=p,l.needsUpdate=!0}return t.numPlanes=v,t.numIntersection=0,p}}var ju=256,$g=3,Qg=20,dd=256,pd=16,tb=3,eb=new U,ib=new Vt,Gl=class n{constructor(t){this._renderer=t,this._cubeSize=0,this._sourceTarget=null,this._cubeMapGenerator=new zl(t,"PMREM"),this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(t,e=0,i=.1,s=100,r={}){let{size:a=256,position:o=eb}=r,l=this._renderer;this._setSize(a);let c=this._allocateTarget(),h=this._getSourceTarget(!0);e>0&&(h.texture.mipmapsAutoUpdate=!1);let f=l.autoClear,u=l.autoClearColor,d=l.autoClearDepth,m=l.autoClearStencil,v=t.background;l.autoClear=!0,l.autoClearColor=!0,l.autoClearDepth=!0,l.autoClearStencil=!0,v===null&&(t.background=l.getClearColor(ib));let p=new pr(i,s,h);return p.position.copy(o),p.update(l,t),l.autoClear=f,l.autoClearColor=u,l.autoClearDepth=d,l.autoClearStencil=m,t.background=v,e>0&&(h.texture.mipmapsAutoUpdate=!0,this._blur(c,e)),this._applyPMREM(c),c}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubeMapGenerator.compileCubemapShader()}compileEquirectangularShader(){this._cubeMapGenerator.compileEquirectangularShader()}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._cubeMapGenerator.dispose()}static lodToRoughness(t,e){return e>0?1-Math.sqrt(1-t/e):0}_setSize(t){this._cubeSize=Math.max(ju,kl(t))}_fromTexture(t,e){t.mapping===Jn||t.mapping===cs?this._setSize(t.image.length===0?ju:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4);let i=e||this._allocateTarget();return this._cubeMapGenerator.fromTexture(t,this._getSourceTarget()),this._applyPMREM(i),i}_allocateTarget(){let t=this._cubeSize,e=Bl(t,!1,!1),i=Math.log2(t)-$g;for(let s=0;s<=i;s++)e.texture.mipmaps.push({width:t>>s,height:t>>s});return e.texture.name="PMREM",e.texture.isPMREMTexture=!0,e}_getSourceTarget(t=!1){let e=this._cubeSize,i=this._sourceTarget;return(i===null||i.width!==e||t&&i.depthBuffer===!1)&&(i!==null&&i.dispose(),this._sourceTarget=Bl(e,!0,t)),this._sourceTarget}_applyPMREM(t){this._ggxMaterial===null&&(this._ggxMaterial=nb(),this._integrationMaterial=sb());let e=this._cubeSize,i=t.texture.mipmaps.length-1,s=this._ggxMaterial.uniforms;s.envMap.value=this._sourceTarget.texture;let r=this._integrationMaterial.uniforms;r.envMap.value=this._sourceTarget.texture,r.sourceLod.value=Math.log2(e/pd);for(let a=0;a<=i;a++){let o=n.lodToRoughness(a,i);if(a>i-tb)r.roughness.value=o,this._cubeMapGenerator.render(t,a,this._integrationMaterial);else{let l=o>0?Math.log2(e)+.5*Math.log2(6/(dd*Math.pow(o,4)))+.5:0;s.roughness.value=o,s.lodBias.value=l,this._cubeMapGenerator.render(t,a,this._ggxMaterial)}}}_blur(t,e){this._blurMaterial===null&&(this._blurMaterial=rb());let i=this._blurMaterial,s=i.uniforms,r=this._sourceTarget;s.sigma.value=Math.min(e,Math.PI)/Math.SQRT2,s.envMap.value=r.texture,this._cubeMapGenerator.render(t,0,i),s.envMap.value=t.texture,this._cubeMapGenerator.render(r,0,i)}};function nb(){return _r("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${dd}u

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
	`)}function sb(){return _r("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:pd}},`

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
	`)}function rb(){return _r("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${Qg}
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
	`)}function ab(n){let t=new WeakMap,e=new WeakMap,i=null;function s(u,d=!1){return u==null?null:d?a(u):r(u)}function r(u){if(u&&u.isTexture){let d=u.mapping;if(d===ua||d===da)if(t.has(u)){let m=t.get(u).texture;return o(m,u.mapping)}else{let m=u.image;if(m&&m.height>0){let v=new wa(m.height);return v.fromEquirectangularTexture(n,u),t.set(u,v),u.addEventListener("dispose",c),o(v.texture,u.mapping)}else return null}}return u}function a(u){if(u&&u.isTexture&&u.isPMREMTexture!==!0){let d=u.mapping,m=d===ua||d===da,v=d===Jn||d===cs;if(m||v){let p=e.get(u),g=p!==void 0?p.texture.pmremVersion:0;if(u.isRenderTargetTexture&&u.pmremVersion!==g)return i===null&&(i=new Gl(n)),p=m?i.fromEquirectangular(u,p):i.fromCubemap(u,p),p.texture.pmremVersion=u.pmremVersion,e.set(u,p),p.texture;if(p!==void 0)return p.texture;{let x=u.image;return m&&x&&x.height>0||v&&x&&l(x)?(i===null&&(i=new Gl(n)),p=m?i.fromEquirectangular(u):i.fromCubemap(u),p.texture.pmremVersion=u.pmremVersion,e.set(u,p),u.addEventListener("dispose",h),p.texture):null}}}return u}function o(u,d){return d===ua?u.mapping=Jn:d===da&&(u.mapping=cs),u}function l(u){let d=0,m=6;for(let v=0;v<m;v++)u[v]!==void 0&&d++;return d===m}function c(u){let d=u.target;d.removeEventListener("dispose",c);let m=t.get(d);m!==void 0&&(t.delete(d),m.dispose())}function h(u){let d=u.target;d.removeEventListener("dispose",h);let m=e.get(d);m!==void 0&&(e.delete(d),m.dispose())}function f(){t=new WeakMap,e=new WeakMap,i!==null&&(i.dispose(),i=null)}return{get:s,dispose:f}}function ob(n){let t={};function e(i){if(t[i]!==void 0)return t[i];let s=n.getExtension(i);return t[i]=s,s}return{has:function(i){return e(i)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(i){let s=e(i);return s===null&&Tn("WebGLRenderer: "+i+" extension not supported."),s}}}function lb(n,t,e,i){let s={},r=new WeakMap,a=new FinalizationRegistry(m=>delete s[m]);function o(m){l(m.target)}function l(m){m.index!==null&&t.remove(m.index);for(let p in m.attributes)t.remove(m.attributes[p]);m.removeEventListener("dispose",o),delete s[m.id],a.unregister(m);let v=r.get(m);v&&(t.remove(v),r.delete(m)),i.releaseStatesOfGeometry(m),m.isInstancedBufferGeometry===!0&&delete m._maxInstanceCount,e.memory.geometries--}function c(m,v){return s[v.id]!==void 0||(v.addEventListener("dispose",o),s[v.id]=new WeakRef(v),a.register(v,v.id,v),e.memory.geometries++),v}function h(m){let v=m.attributes;for(let p in v)t.update(v[p],n.ARRAY_BUFFER)}function f(m){let v=m.index,p=m.attributes.position,g=0;if(p===void 0)return;let x=v!==null?v.count:p.count-1,A=p.count>=65535?ea:ta,S=new A(Math.ceil(x/3)*6,1),E=S.array;if(v!==null){let b=v.array;g=v.version;for(let w=0,L=0;w<x;w+=3){let C=b[w+0],k=b[w+1],O=b[w+2];E[L++]=C,E[L++]=k,E[L++]=k,E[L++]=O,E[L++]=O,E[L++]=C}}else{g=p.version;for(let b=0,w=0;b<x;b+=3){let L=b+0,C=b+1,k=b+2;E[w++]=L,E[w++]=C,E[w++]=C,E[w++]=k,E[w++]=k,E[w++]=L}}S.version=g;let T=r.get(m);T&&t.remove(T),r.set(m,S)}function u(m){let v=r.get(m);if(v){let p=m.index;p!==null&&v.version<p.version&&f(m)}else f(m);return r.get(m)}function d(){for(let m in s){let v=s[m].deref();v!==void 0&&l(v)}}return{get:c,update:h,getWireframeAttribute:u,dispose:d}}function cb(n,t,e){let i;function s(f){i=f}let r,a;function o(f){r=f.type,a=f.bytesPerElement}function l(f,u){n.drawElements(i,u,r,f*a),e.update(u,i,1)}function c(f,u,d){d!==0&&(n.drawElementsInstanced(i,u,r,f*a,d),e.update(u,i,d))}function h(f,u,d){if(d===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,u,0,r,f,0,d);let v=0;for(let p=0;p<d;p++)v+=u[p];e.update(v,i,1)}this.setMode=s,this.setIndex=o,this.render=l,this.renderInstances=c,this.renderMultiDraw=h}function hb(n){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function i(r,a,o){switch(e.calls++,a){case n.TRIANGLES:e.triangles+=o*(r/3);break;case n.LINES:e.lines+=o*(r/2);break;case n.LINE_STRIP:e.lines+=o*(r-1);break;case n.LINE_LOOP:e.lines+=o*r;break;case n.POINTS:e.points+=o*r;break;default:zt("WebGLInfo: Unknown draw mode:",a);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:i}}function fb(n,t,e){let i=new WeakMap,s=new le;function r(a,o,l){let c=a.morphTargetInfluences,h=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,f=h!==void 0?h.length:0,u=i.get(o);if(u===void 0||u.count!==f){let L=function(){b.dispose(),i.delete(o),o.removeEventListener("dispose",L)};u!==void 0&&u.texture.dispose();let d=o.morphAttributes.position!==void 0,m=o.morphAttributes.normal!==void 0,v=o.morphAttributes.color!==void 0,p=o.morphAttributes.position||[],g=o.morphAttributes.normal||[],x=o.morphAttributes.color||[],A=0;d===!0&&(A=1),m===!0&&(A=2),v===!0&&(A=3);let S=o.attributes.position.count*A,E=1;S>t.maxTextureSize&&(E=Math.ceil(S/t.maxTextureSize),S=t.maxTextureSize);let T=new Float32Array(S*E*4*f),b=new Zr(T,S,E,f);b.type=Ui,b.needsUpdate=!0;let w=A*4;for(let C=0;C<f;C++){let k=p[C],O=g[C],D=x[C],G=S*E*4*C;for(let V=0;V<k.count;V++){let $=V*w;d===!0&&(s.fromBufferAttribute(k,V),T[G+$+0]=s.x,T[G+$+1]=s.y,T[G+$+2]=s.z,T[G+$+3]=0),m===!0&&(s.fromBufferAttribute(O,V),T[G+$+4]=s.x,T[G+$+5]=s.y,T[G+$+6]=s.z,T[G+$+7]=0),v===!0&&(s.fromBufferAttribute(D,V),T[G+$+8]=s.x,T[G+$+9]=s.y,T[G+$+10]=s.z,T[G+$+11]=D.itemSize===4?s.w:1)}}u={count:f,texture:b,size:new Qt(S,E)},i.set(o,u),o.addEventListener("dispose",L)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)l.getUniforms().setValue(n,"morphTexture",a.morphTexture,e);else{let d=0;for(let v=0;v<c.length;v++)d+=c[v];let m=o.morphTargetsRelative?1:1-d;l.getUniforms().setValue(n,"morphTargetBaseInfluence",m),l.getUniforms().setValue(n,"morphTargetInfluences",c)}l.getUniforms().setValue(n,"morphTargetsTexture",u.texture,e),l.getUniforms().setValue(n,"morphTargetsTextureSize",u.size)}return{update:r}}function ub(n,t,e,i,s){let r=new WeakMap;function a(c){let h=s.render.frame,f=c.geometry,u=t.get(c,f);if(r.get(u)!==h&&(t.update(u),r.set(u,h)),c.isInstancedMesh&&(c.hasEventListener("dispose",l)===!1&&c.addEventListener("dispose",l),r.get(c)!==h&&(e.update(c.instanceMatrix,n.ARRAY_BUFFER),c.instanceColor!==null&&e.update(c.instanceColor,n.ARRAY_BUFFER),r.set(c,h))),c.isSkinnedMesh){let d=c.skeleton;r.get(d)!==h&&(d.update(),r.set(d,h))}return u}function o(){r=new WeakMap}function l(c){let h=c.target;h.removeEventListener("dispose",l),i.releaseStatesOfObject(h),e.remove(h.instanceMatrix),h.instanceColor!==null&&e.remove(h.instanceColor)}return{update:a,dispose:o}}var db={[rh]:"LINEAR_TONE_MAPPING",[ah]:"REINHARD_TONE_MAPPING",[oh]:"CINEON_TONE_MAPPING",[lh]:"ACES_FILMIC_TONE_MAPPING",[hh]:"AGX_TONE_MAPPING",[fh]:"NEUTRAL_TONE_MAPPING",[ch]:"CUSTOM_TONE_MAPPING"};function pb(n,t,e,i,s,r){let a=new _i(t,e,{type:n,depthBuffer:s,stencilBuffer:r,samples:i?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),o=null,l=null,c=null,h=new Si;h.setAttribute("position",new vi([-1,3,0,-1,-1,0,3,-1,0],3)),h.setAttribute("uv",new vi([0,2,0,0,2,0],2));let f=new Fo({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),u=new Fe(h,f),d=new dr(-1,1,1,-1,0,1),m=null,v=null,p=!1,g,x=null,A=[],S=!1,E=performance.now();this.setSize=function(T,b){a.setSize(T,b),o!==null&&o.setSize(T,b),l!==null&&l.setSize(T,b);for(let w=0;w<A.length;w++){let L=A[w];L.setSize&&L.setSize(T,b)}},this.setEffects=function(T){A=T,S=A.length>0&&A[0].isRenderPass===!0;let b=a.width,w=a.height;A.length>0&&o===null&&(o=new _i(b,w,{type:un,depthBuffer:!1,stencilBuffer:!1}),l=new _i(b,w,{type:un,depthBuffer:!1,stencilBuffer:!1}));let L=s===!0&&A.some(C=>C.needsDepthTexture===!0);L!==(a.depthTexture!==null)&&(L===!0&&c===null&&(c=new fn(b,w),r===!0&&(c.format=Fn,c.type=Fs)),a.dispose(),a.depthTexture=L?c:null,a.resolveDepthBuffer=L,a.storeMultisampledDepthBuffer=L);for(let C=0;C<A.length;C++){let k=A[C];k.setSize&&k.setSize(b,w),L&&k.needsDepthTexture===!0&&k.setDepthTexture&&k.setDepthTexture(c)}},this.begin=function(T,b){if(p||T.toneMapping===Nn&&A.length===0)return!1;if(x=b,b!==null){let w=b.width,L=b.height;(a.width!==w||a.height!==L)&&this.setSize(w,L)}return S===!1&&T.setRenderTarget(a),g=T.toneMapping,T.toneMapping=Nn,!0},this.hasRenderPass=function(){return S},this.end=function(T){T.toneMapping=g,p=!0;let b=performance.now(),w=(b-E)/1e3;E=b;let L=a,C=o;for(let k=0;k<A.length;k++){let O=A[k];O.enabled!==!1&&(O.render(T,C,L,w),O.needsSwap!==!1&&(L=C,C=C===o?l:o))}if(m!==T.outputColorSpace||v!==T.toneMapping){m=T.outputColorSpace,v=T.toneMapping,f.defines={},ae.getTransfer(m)===ue&&(f.defines.SRGB_TRANSFER="");let k=db[v];k&&(f.defines[k]=""),f.needsUpdate=!0}f.uniforms.tDiffuse.value=L.texture,T.setRenderTarget(x),T.render(u,d),x=null,p=!1},this.isCompositing=function(){return p},this.dispose=function(){a.dispose(),o!==null&&o.dispose(),l!==null&&l.dispose(),c!==null&&c.dispose(),h.dispose(),f.dispose()}}var md=new xi,gd=new fn(1,1),bd=new sa(1),vd=new Zr,xd=new Io,_d=new na,Ku=[],Yu=[],Ju=new Float32Array(16),Zu=new Float32Array(9),$u=new Float32Array(4);function yr(n,t,e){let i=n[0];if(i<=0||i>0)return n;let s=t*e,r=Ku[s];if(r===void 0&&(r=new Float32Array(s),Ku[s]=r),t!==0){i.toArray(r,0);for(let a=1,o=0;a!==t;++a)o+=e,n[a].toArray(r,o)}return r}function qe(n,t){if(n.length!==t.length)return!1;for(let e=0,i=n.length;e<i;e++)if(n[e]!==t[e])return!1;return!0}function Xe(n,t){for(let e=0,i=t.length;e<i;e++)n[e]=t[e]}function Vl(n,t){let e=Yu[t];e===void 0&&(e=new Int32Array(t),Yu[t]=e);for(let i=0;i!==t;++i)e[i]=n.allocateTextureUnit();return e}function mb(n,t){let e=this.cache;e[0]!==t&&(n.uniform1f(this.addr,t),e[0]=t)}function gb(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(qe(e,t))return;n.uniform2fv(this.addr,t),Xe(e,t)}}function bb(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(n.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(qe(e,t))return;n.uniform3fv(this.addr,t),Xe(e,t)}}function vb(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(qe(e,t))return;n.uniform4fv(this.addr,t),Xe(e,t)}}function xb(n,t){let e=this.cache,i=t.elements;if(i===void 0){if(qe(e,t))return;n.uniformMatrix2fv(this.addr,!1,t),Xe(e,t)}else{if(qe(e,i))return;$u.set(i),n.uniformMatrix2fv(this.addr,!1,$u),Xe(e,i)}}function _b(n,t){let e=this.cache,i=t.elements;if(i===void 0){if(qe(e,t))return;n.uniformMatrix3fv(this.addr,!1,t),Xe(e,t)}else{if(qe(e,i))return;Zu.set(i),n.uniformMatrix3fv(this.addr,!1,Zu),Xe(e,i)}}function yb(n,t){let e=this.cache,i=t.elements;if(i===void 0){if(qe(e,t))return;n.uniformMatrix4fv(this.addr,!1,t),Xe(e,t)}else{if(qe(e,i))return;Ju.set(i),n.uniformMatrix4fv(this.addr,!1,Ju),Xe(e,i)}}function Mb(n,t){let e=this.cache;t=Number(t),e[0]!==t&&(n.uniform1i(this.addr,t),e[0]=t)}function Sb(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(qe(e,t))return;n.uniform2iv(this.addr,t),Xe(e,t)}}function wb(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(qe(e,t))return;n.uniform3iv(this.addr,t),Xe(e,t)}}function Tb(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(qe(e,t))return;n.uniform4iv(this.addr,t),Xe(e,t)}}function Eb(n,t){let e=this.cache;e[0]!==t&&(n.uniform1ui(this.addr,t),e[0]=t)}function Ab(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(qe(e,t))return;n.uniform2uiv(this.addr,t),Xe(e,t)}}function Rb(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(qe(e,t))return;n.uniform3uiv(this.addr,t),Xe(e,t)}}function Cb(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(qe(e,t))return;n.uniform4uiv(this.addr,t),Xe(e,t)}}function Wl(n){return n.version===0&&(n.compareFunction=Mh,n.needsUpdate=!0),n}function Pb(n,t,e){let i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s);let r;this.type===n.SAMPLER_2D_SHADOW?r=Wl(gd):r=md,e.setTexture2D(t||r,s)}function Ib(n,t,e){let i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),e.setTexture3D(t||xd,s)}function Lb(n,t,e){let i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s);let r;this.type===n.SAMPLER_CUBE_SHADOW?r=Wl(bd):r=_d,e.setTextureCube(t||r,s)}function Db(n,t,e){let i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),e.setTexture2DArray(t||vd,s)}function Nb(n){switch(n){case 5126:return mb;case 35664:return gb;case 35665:return bb;case 35666:return vb;case 35674:return xb;case 35675:return _b;case 35676:return yb;case 5124:case 35670:return Mb;case 35667:case 35671:return Sb;case 35668:case 35672:return wb;case 35669:case 35673:return Tb;case 5125:return Eb;case 36294:return Ab;case 36295:return Rb;case 36296:return Cb;case 35678:case 36198:case 36298:case 36306:case 35682:return Pb;case 35679:case 36299:case 36307:return Ib;case 35680:case 36300:case 36308:case 36293:return Lb;case 36289:case 36303:case 36311:case 36292:return Db}}function Fb(n,t){n.uniform1fv(this.addr,t)}function kb(n,t){let e=yr(t,this.size,2);n.uniform2fv(this.addr,e)}function Ub(n,t){let e=yr(t,this.size,3);n.uniform3fv(this.addr,e)}function Ob(n,t){let e=yr(t,this.size,4);n.uniform4fv(this.addr,e)}function zb(n,t){let e=yr(t,this.size,4);n.uniformMatrix2fv(this.addr,!1,e)}function Bb(n,t){let e=yr(t,this.size,9);n.uniformMatrix3fv(this.addr,!1,e)}function Gb(n,t){let e=yr(t,this.size,16);n.uniformMatrix4fv(this.addr,!1,e)}function Hb(n,t){n.uniform1iv(this.addr,t)}function Vb(n,t){n.uniform2iv(this.addr,t)}function Wb(n,t){n.uniform3iv(this.addr,t)}function qb(n,t){n.uniform4iv(this.addr,t)}function Xb(n,t){n.uniform1uiv(this.addr,t)}function jb(n,t){n.uniform2uiv(this.addr,t)}function Kb(n,t){n.uniform3uiv(this.addr,t)}function Yb(n,t){n.uniform4uiv(this.addr,t)}function Jb(n,t,e){let i=this.cache,s=t.length,r=Vl(e,s);qe(i,r)||(n.uniform1iv(this.addr,r),Xe(i,r));let a;this.type===n.SAMPLER_2D_SHADOW?a=Wl(gd):a=md;for(let o=0;o!==s;++o)e.setTexture2D(t[o]||a,r[o])}function Zb(n,t,e){let i=this.cache,s=t.length,r=Vl(e,s);qe(i,r)||(n.uniform1iv(this.addr,r),Xe(i,r));for(let a=0;a!==s;++a)e.setTexture3D(t[a]||xd,r[a])}function $b(n,t,e){let i=this.cache,s=t.length,r=Vl(e,s);qe(i,r)||(n.uniform1iv(this.addr,r),Xe(i,r));let a;this.type===n.SAMPLER_CUBE_SHADOW?a=Wl(bd):a=_d;for(let o=0;o!==s;++o)e.setTextureCube(t[o]||a,r[o])}function Qb(n,t,e){let i=this.cache,s=t.length,r=Vl(e,s);qe(i,r)||(n.uniform1iv(this.addr,r),Xe(i,r));for(let a=0;a!==s;++a)e.setTexture2DArray(t[a]||vd,r[a])}function tv(n){switch(n){case 5126:return Fb;case 35664:return kb;case 35665:return Ub;case 35666:return Ob;case 35674:return zb;case 35675:return Bb;case 35676:return Gb;case 5124:case 35670:return Hb;case 35667:case 35671:return Vb;case 35668:case 35672:return Wb;case 35669:case 35673:return qb;case 5125:return Xb;case 36294:return jb;case 36295:return Kb;case 36296:return Yb;case 35678:case 36198:case 36298:case 36306:case 35682:return Jb;case 35679:case 36299:case 36307:return Zb;case 35680:case 36300:case 36308:case 36293:return $b;case 36289:case 36303:case 36311:case 36292:return Qb}}var Uh=class{constructor(t,e,i){this.id=t,this.addr=i,this.cache=[],this.type=e.type,this.setValue=Nb(e.type)}},Oh=class{constructor(t,e,i){this.id=t,this.addr=i,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=tv(e.type)}},zh=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,i){let s=this.seq;for(let r=0,a=s.length;r!==a;++r){let o=s[r];o.setValue(t,e[o.id],i)}}},Nh=/(\w+)(\])?(\[|\.)?/g;function Qu(n,t){n.seq.push(t),n.map[t.id]=t}function ev(n,t,e){let i=n.name,s=i.length;for(Nh.lastIndex=0;;){let r=Nh.exec(i),a=Nh.lastIndex,o=r[1],l=r[2]==="]",c=r[3];if(l&&(o=o|0),c===void 0||c==="["&&a+2===s){Qu(e,c===void 0?new Uh(o,n,t):new Oh(o,n,t));break}else{let f=e.map[o];f===void 0&&(f=new zh(o),Qu(e,f)),e=f}}}var xr=class{constructor(t,e){this.seq=[],this.map={};let i=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let a=0;a<i;++a){let o=t.getActiveUniform(e,a),l=t.getUniformLocation(e,o.name);ev(o,l,this)}let s=[],r=[];for(let a of this.seq)a.type===t.SAMPLER_2D_SHADOW||a.type===t.SAMPLER_CUBE_SHADOW||a.type===t.SAMPLER_2D_ARRAY_SHADOW?s.push(a):r.push(a);s.length>0&&(this.seq=s.concat(r))}setValue(t,e,i,s){let r=this.map[e];r!==void 0&&r.setValue(t,i,s)}setOptional(t,e,i){let s=e[i];s!==void 0&&this.setValue(t,i,s)}static upload(t,e,i,s){for(let r=0,a=e.length;r!==a;++r){let o=e[r],l=i[o.id];l.needsUpdate!==!1&&o.setValue(t,l.value,s)}}static seqWithValue(t,e){let i=[];for(let s=0,r=t.length;s!==r;++s){let a=t[s];a.id in e&&i.push(a)}return i}};function td(n,t,e){let i=n.createShader(t);return n.shaderSource(i,e),n.compileShader(i),i}var iv=37297,nv=0;function sv(n,t){let e=n.split(`
`),i=[],s=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let a=s;a<r;a++){let o=a+1;i.push(`${o===t?">":" "} ${o}: ${e[a]}`)}return i.join(`
`)}var ed=new Ht;function rv(n){ae._getMatrix(ed,ae.workingColorSpace,n);let t=`mat3( ${ed.elements.map(e=>e.toFixed(4))} )`;switch(ae.getTransfer(n)){case Kr:return[t,"LinearTransferOETF"];case ue:return[t,"sRGBTransferOETF"];default:return Gt("WebGLProgram: Unsupported color space: ",n),[t,"LinearTransferOETF"]}}function id(n,t,e){let i=n.getShaderParameter(t,n.COMPILE_STATUS),r=(n.getShaderInfoLog(t)||"").trim();if(i&&r==="")return"";let a=/ERROR: 0:(\d+)/.exec(r);if(a){let o=parseInt(a[1]);return e.toUpperCase()+`

`+r+`

`+sv(n.getShaderSource(t),o)}else return r}function av(n,t){let e=rv(t);return[`vec4 ${n}( vec4 value ) {`,`	return ${e[1]}( vec4( ${e[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var ov={[rh]:"Linear",[ah]:"Reinhard",[oh]:"Cineon",[lh]:"ACESFilmic",[hh]:"AgX",[fh]:"Neutral",[ch]:"Custom"};function lv(n,t){let e=ov[t];return e===void 0?(Gt("WebGLProgram: Unsupported toneMapping:",t),"vec3 "+n+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+n+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}var Ol=new U;function cv(){ae.getLuminanceCoefficients(Ol);let n=Ol.x.toFixed(4),t=Ol.y.toFixed(4),e=Ol.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${n}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function hv(n){return[n.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",n.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Sa).join(`
`)}function fv(n){let t=[];for(let e in n){let i=n[e];i!==!1&&t.push("#define "+e+" "+i)}return t.join(`
`)}function uv(n,t){let e={},i=n.getProgramParameter(t,n.ACTIVE_ATTRIBUTES);for(let s=0;s<i;s++){let r=n.getActiveAttrib(t,s),a=r.name,o=1;r.type===n.FLOAT_MAT2&&(o=2),r.type===n.FLOAT_MAT3&&(o=3),r.type===n.FLOAT_MAT4&&(o=4),e[a]={type:r.type,location:n.getAttribLocation(t,a),locationSize:o}}return e}function Sa(n){return n!==""}function nd(n,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return n.replace(/NUM_SUN_LIGHTS/g,t.numSunLights).replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,t.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,t.numLightProbeGrids)}function sd(n,t){return n.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var dv=/^[ \t]*#include +<([\w\d./]+)>/gm;function Bh(n){return n.replace(dv,pv)}function pv(n,t){let e=te[t];if(e===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+t+">");return Bh(e)}var mv=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function rd(n){return n.replace(mv,gv)}function gv(n,t,e,i){let s="";for(let r=parseInt(t);r<parseInt(e);r++)s+=i.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function ad(n){let t=`precision ${n.precision} float;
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
#define LOW_PRECISION`),t}var bv={[ha]:"SHADOWMAP_TYPE_PCF",[mr]:"SHADOWMAP_TYPE_VSM"};function vv(n){return bv[n.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var xv={[cs]:"ENVMAP_MODE_REFRACTION"};function _v(n){return n.envMap===!1?"ENVMAP_MODE_REFLECTION":xv[n.envMapMode]||"ENVMAP_MODE_REFLECTION"}var yv={[sh]:"ENVMAP_BLENDING_MULTIPLY",[wu]:"ENVMAP_BLENDING_MIX",[Tu]:"ENVMAP_BLENDING_ADD"};function Mv(n){return n.envMap===!1?"ENVMAP_BLENDING_NONE":yv[n.combine]||"ENVMAP_BLENDING_NONE"}function Sv(n,t,e,i){let s=n.getContext(),r=e.defines,a=e.vertexShader,o=e.fragmentShader,l=vv(e),c=e.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",h=_v(e),f=Mv(e),u=hv(e),d=fv(r),m=s.createProgram(),v,p,g=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(v=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,d].filter(Sa).join(`
`),v.length>0&&(v+=`
`),p=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,d].filter(Sa).join(`
`),p.length>0&&(p+=`
`)):(v=[ad(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,d,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+e.diffuseRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexNormals?"#define HAS_NORMAL":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Sa).join(`
`),p=[ad(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,d,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+c:"",e.envMap?"#define "+h:"",e.envMap?"#define "+f:"",e.envMapPMREM?"#define ENVMAP_MAX_LOD "+e.envMapMaxLod+".0":"",e.envMapPMREM?"#define ENVMAP_SIZE "+e.envMapSize+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.retroreflection?"#define USE_RETROREFLECTION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor?"#define USE_COLOR":"",e.vertexAlphas||e.batchingColor?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==Nn?"#define TONE_MAPPING":"",e.toneMapping!==Nn?te.tonemapping_pars_fragment:"",e.toneMapping!==Nn?lv("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",te.colorspace_pars_fragment,av("linearToOutputTexel",e.outputColorSpace),cv(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(Sa).join(`
`)),a=Bh(a),a=nd(a,e),a=sd(a,e),o=Bh(o),o=nd(o,e),o=sd(o,e),a=rd(a),o=rd(o),e.isRawShaderMaterial!==!0&&(g=`#version 300 es
`,v=[u,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+v,p=["#define varying in",e.glslVersion===Zi?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===Zi?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+p);let x=g+v+a,A=g+p+o,S=td(s,s.VERTEX_SHADER,x),E=td(s,s.FRAGMENT_SHADER,A);s.attachShader(m,S),s.attachShader(m,E),e.index0AttributeName!==void 0?s.bindAttribLocation(m,0,e.index0AttributeName):e.hasPositionAttribute===!0&&s.bindAttribLocation(m,0,"position"),s.linkProgram(m);function T(C){if(n.debug.checkShaderErrors){let k=s.getProgramInfoLog(m)||"",O=s.getShaderInfoLog(S)||"",D=s.getShaderInfoLog(E)||"",G=k.trim(),V=O.trim(),$=D.trim(),q=!0,tt=!0;if(s.getProgramParameter(m,s.LINK_STATUS)===!1)if(q=!1,typeof n.debug.onShaderError=="function")n.debug.onShaderError(s,m,S,E);else{let X=id(s,S,"vertex"),et=id(s,E,"fragment");zt("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(m,s.VALIDATE_STATUS)+`

Material Name: `+C.name+`
Material Type: `+C.type+`

Program Info Log: `+G+`
`+X+`
`+et)}else G!==""?Gt("WebGLProgram: Program Info Log:",G):(V===""||$==="")&&(tt=!1);tt&&(C.diagnostics={runnable:q,programLog:G,vertexShader:{log:V,prefix:v},fragmentShader:{log:$,prefix:p}})}s.deleteShader(S),s.deleteShader(E),b=new xr(s,m),w=uv(s,m)}let b;this.getUniforms=function(){return b===void 0&&T(this),b};let w;this.getAttributes=function(){return w===void 0&&T(this),w};let L=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return L===!1&&(L=s.getProgramParameter(m,iv)),L},this.destroy=function(){i.releaseStatesOfProgram(this),s.deleteProgram(m),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=nv++,this.cacheKey=t,this.usedTimes=1,this.program=m,this.vertexShader=S,this.fragmentShader=E,this}var wv=0,Gh=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t,e,i){let s=this._getShaderCacheForMaterial(t);return s.has(e)===!1&&(s.add(e),e.usedTimes++),s.has(i)===!1&&(s.add(i),i.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let i of e)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(t),this}getVertexShaderStage(t){return this._getShaderStage(t.vertexShader)}getFragmentShaderStage(t){return this._getShaderStage(t.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,i=e.get(t);return i===void 0&&(i=new Set,e.set(t,i)),i}_getShaderStage(t){let e=this.shaderCache,i=e.get(t);return i===void 0&&(i=new Hh(t),e.set(t,i)),i}},Hh=class{constructor(t){this.id=wv++,this.code=t,this.usedTimes=0}};function Tv(n){return n===hs||n===va||n===xa}function Ev(n,t,e,i,s,r){let a=new $r,o=new Gh,l=new Set,c=[],h=new Map,f=i.logarithmicDepthBuffer,u={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function d(b){return l.add(b),b===0?"uv":`uv${b}`}function m(b,w,L,C,k,O){let D=C.fog,G=k.geometry,V=b.isMeshStandardMaterial||b.isMeshLambertMaterial||b.isMeshPhongMaterial?C.environment:null,$=b.isMeshStandardMaterial||b.isMeshLambertMaterial&&!b.envMap||b.isMeshPhongMaterial&&!b.envMap,q=t.get(b.envMap||V,$),tt=u[b.type],X=i.precision;b.precision!==null&&(X=i.getMaxPrecision(b.precision),X!==b.precision&&Gt("WebGLProgram.getParameters:",b.precision,"not supported, using",X,"instead."));let et=G.morphAttributes.position||G.morphAttributes.normal||G.morphAttributes.color,xt=et!==void 0?et.length:0,Mt=0;G.morphAttributes.position!==void 0&&(Mt=1),G.morphAttributes.normal!==void 0&&(Mt=2),G.morphAttributes.color!==void 0&&(Mt=3);let ne,Z,gt,wt;if(tt){let pt=Un[tt];ne=pt.vertexShader,Z=pt.fragmentShader}else{ne=b.vertexShader,Z=b.fragmentShader;let pt=o.getVertexShaderStage(b),$t=o.getFragmentShaderStage(b);o.update(b,pt,$t),gt=pt.id,wt=$t.id}let Nt=n.getRenderTarget(),bt=n.state.buffers.depth.getReversed(),jt=k.isInstancedMesh===!0,ze=k.isBatchedMesh===!0,kt=!!b.map,de=!!b.matcap,Ee=!!q,se=Ee&&q.isPMREMTexture===!0,ei=!!b.aoMap,De=!!b.lightMap,Wi=!!b.bumpMap&&b.wireframe===!1,Ae=!!b.normalMap,nn=!!b.displacementMap,ii=!!b.emissiveMap,Ci=!!b.metalnessMap,qi=!!b.roughnessMap,Xi=b.anisotropy>0,F=b.clearcoat>0,ji=b.diffuseRoughness>0,Re=b.dispersion>0,Ce=b.retroreflectivity>0,lt=b.iridescence>0,He=b.sheen>0,Ut=b.transmission>0,Wt=Xi&&!!b.anisotropyMap,R=F&&!!b.clearcoatMap,_=F&&!!b.clearcoatNormalMap,z=F&&!!b.clearcoatRoughnessMap,it=ji&&!!b.diffuseRoughnessMap,Q=lt&&!!b.iridescenceMap,at=lt&&!!b.iridescenceThicknessMap,ct=He&&!!b.sheenColorMap,Y=He&&!!b.sheenRoughnessMap,J=!!b.specularMap,ot=!!b.specularColorMap,St=!!b.specularIntensityMap,P=Ut&&!!b.transmissionMap,j=Ut&&!!b.thicknessMap,nt=!!b.gradientMap,rt=!!b.alphaMap,ut=b.alphaTest>0,dt=!!b.alphaHash,Ot=!!b.extensions,st=Nn;b.toneMapped&&(Nt===null||Nt.isXRRenderTarget===!0)&&(st=n.toneMapping);let Yt=se?q.isCompressedCubeTexture?q.image[0].mipmaps:q.mipmaps:null,Ct={shaderID:tt,shaderType:b.type,shaderName:b.name,vertexShader:ne,fragmentShader:Z,defines:b.defines,customVertexShaderID:gt,customFragmentShaderID:wt,isRawShaderMaterial:b.isRawShaderMaterial===!0,glslVersion:b.glslVersion,precision:X,batching:ze,batchingColor:ze&&k._colorsTexture!==null,instancing:jt,instancingColor:jt&&k.instanceColor!==null,instancingMorph:jt&&k.morphTexture!==null,outputColorSpace:Nt===null?n.outputColorSpace:Nt.isXRRenderTarget===!0?Nt.texture.colorSpace:ae.workingColorSpace,alphaToCoverage:!!b.alphaToCoverage,map:kt,matcap:de,envMap:Ee,envMapMode:Ee&&q.mapping,envMapPMREM:se,envMapMaxLod:se?Yt.length-1:null,envMapSize:se?Yt[0].width:null,aoMap:ei,lightMap:De,bumpMap:Wi,normalMap:Ae,displacementMap:nn,emissiveMap:ii,normalMapObjectSpace:Ae&&b.normalMapType===Ru,normalMapTangentSpace:Ae&&b.normalMapType===_h,packedNormalMap:Ae&&b.normalMapType===_h&&Tv(b.normalMap.format),metalnessMap:Ci,roughnessMap:qi,anisotropy:Xi,anisotropyMap:Wt,clearcoat:F,clearcoatMap:R,clearcoatNormalMap:_,clearcoatRoughnessMap:z,diffuseRoughness:ji,diffuseRoughnessMap:it,dispersion:Re,retroreflection:Ce,iridescence:lt,iridescenceMap:Q,iridescenceThicknessMap:at,sheen:He,sheenColorMap:ct,sheenRoughnessMap:Y,specularMap:J,specularColorMap:ot,specularIntensityMap:St,transmission:Ut,transmissionMap:P,thicknessMap:j,gradientMap:nt,opaque:b.transparent===!1&&b.blending===gr&&b.alphaToCoverage===!1,alphaMap:rt,alphaTest:ut,alphaHash:dt,combine:b.combine,mapUv:kt&&d(b.map.channel),aoMapUv:ei&&d(b.aoMap.channel),lightMapUv:De&&d(b.lightMap.channel),bumpMapUv:Wi&&d(b.bumpMap.channel),normalMapUv:Ae&&d(b.normalMap.channel),displacementMapUv:nn&&d(b.displacementMap.channel),emissiveMapUv:ii&&d(b.emissiveMap.channel),metalnessMapUv:Ci&&d(b.metalnessMap.channel),roughnessMapUv:qi&&d(b.roughnessMap.channel),anisotropyMapUv:Wt&&d(b.anisotropyMap.channel),clearcoatMapUv:R&&d(b.clearcoatMap.channel),clearcoatNormalMapUv:_&&d(b.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:z&&d(b.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:it&&d(b.diffuseRoughnessMap.channel),iridescenceMapUv:Q&&d(b.iridescenceMap.channel),iridescenceThicknessMapUv:at&&d(b.iridescenceThicknessMap.channel),sheenColorMapUv:ct&&d(b.sheenColorMap.channel),sheenRoughnessMapUv:Y&&d(b.sheenRoughnessMap.channel),specularMapUv:J&&d(b.specularMap.channel),specularColorMapUv:ot&&d(b.specularColorMap.channel),specularIntensityMapUv:St&&d(b.specularIntensityMap.channel),transmissionMapUv:P&&d(b.transmissionMap.channel),thicknessMapUv:j&&d(b.thicknessMap.channel),alphaMapUv:rt&&d(b.alphaMap.channel),vertexTangents:!!G.attributes.tangent&&(Ae||Xi),vertexNormals:!!G.attributes.normal,vertexColors:b.vertexColors,vertexAlphas:b.vertexColors===!0&&!!G.attributes.color&&G.attributes.color.itemSize===4,pointsUvs:k.isPoints===!0&&!!G.attributes.uv&&(kt||rt),fog:!!D,useFog:b.fog===!0,fogExp2:!!D&&D.isFogExp2,flatShading:b.wireframe===!1&&(b.flatShading===!0||G.attributes.normal===void 0&&Ae===!1&&(b.isMeshLambertMaterial||b.isMeshPhongMaterial||b.isMeshStandardMaterial||b.isMeshPhysicalMaterial)),sizeAttenuation:b.sizeAttenuation===!0,logarithmicDepthBuffer:f,reversedDepthBuffer:bt,skinning:k.isSkinnedMesh===!0,hasPositionAttribute:G.attributes.position!==void 0,morphTargets:G.morphAttributes.position!==void 0,morphNormals:G.morphAttributes.normal!==void 0,morphColors:G.morphAttributes.color!==void 0,morphTargetsCount:xt,morphTextureStride:Mt,numSunLights:w.sun.length,numDirLights:w.directional.length,numPointLights:w.point.length,numSpotLights:w.spot.length,numSpotLightMaps:w.spotLightMap.length,numRectAreaLights:w.rectArea.length,numHemiLights:w.hemi.length,numSunLightShadows:w.sunShadowMap.length,numDirLightShadows:w.directionalShadowMap.length,numPointLightShadows:w.pointShadowMap.length,numSpotLightShadows:w.spotShadowMap.length,numSpotLightShadowsWithMaps:w.numSpotLightShadowsWithMaps,numLightProbeGrids:O.filter(pt=>pt.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:b.dithering,shadowMapEnabled:n.shadowMap.enabled&&L.length>0,shadowMapType:n.shadowMap.type,toneMapping:st,decodeVideoTexture:kt&&b.map.isVideoTexture===!0&&ae.getTransfer(b.map.colorSpace)===ue,decodeVideoTextureEmissive:ii&&b.emissiveMap.isVideoTexture===!0&&ae.getTransfer(b.emissiveMap.colorSpace)===ue,premultipliedAlpha:b.premultipliedAlpha,doubleSided:b.side===Dn,flipSided:b.side===$e,useDepthPacking:b.depthPacking>=0,depthPacking:b.depthPacking||0,index0AttributeName:b.index0AttributeName,extensionClipCullDistance:Ot&&b.extensions.clipCullDistance===!0&&e.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Ot&&b.extensions.multiDraw===!0||ze)&&e.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:e.has("KHR_parallel_shader_compile"),customProgramCacheKey:b.customProgramCacheKey()};return Ct.vertexUv1s=l.has(1),Ct.vertexUv2s=l.has(2),Ct.vertexUv3s=l.has(3),l.clear(),Ct}function v(b){let w=[];if(b.shaderID?w.push(b.shaderID):(w.push(b.customVertexShaderID),w.push(b.customFragmentShaderID)),b.defines!==void 0)for(let L in b.defines)w.push(L),w.push(b.defines[L]);return b.isRawShaderMaterial===!1&&(p(w,b),g(w,b)),w.push(b.customProgramCacheKey),w.join()}function p(b,w){b.push(w.precision),b.push(w.outputColorSpace),b.push(w.envMapMode),b.push(w.envMapPMREM),b.push(w.envMapMaxLod),b.push(w.envMapSize),b.push(w.mapUv),b.push(w.alphaMapUv),b.push(w.lightMapUv),b.push(w.aoMapUv),b.push(w.bumpMapUv),b.push(w.normalMapUv),b.push(w.displacementMapUv),b.push(w.emissiveMapUv),b.push(w.metalnessMapUv),b.push(w.roughnessMapUv),b.push(w.anisotropyMapUv),b.push(w.clearcoatMapUv),b.push(w.clearcoatNormalMapUv),b.push(w.clearcoatRoughnessMapUv),b.push(w.diffuseRoughnessMapUv),b.push(w.iridescenceMapUv),b.push(w.iridescenceThicknessMapUv),b.push(w.sheenColorMapUv),b.push(w.sheenRoughnessMapUv),b.push(w.specularMapUv),b.push(w.specularColorMapUv),b.push(w.specularIntensityMapUv),b.push(w.transmissionMapUv),b.push(w.thicknessMapUv),b.push(w.combine),b.push(w.fogExp2),b.push(w.sizeAttenuation),b.push(w.morphTargetsCount),b.push(w.numSunLights),b.push(w.numDirLights),b.push(w.numPointLights),b.push(w.numSpotLights),b.push(w.numSpotLightMaps),b.push(w.numHemiLights),b.push(w.numRectAreaLights),b.push(w.numSunLightShadows),b.push(w.numDirLightShadows),b.push(w.numPointLightShadows),b.push(w.numSpotLightShadows),b.push(w.numSpotLightShadowsWithMaps),b.push(w.numLightProbeGrids),b.push(w.shadowMapType),b.push(w.toneMapping),b.push(w.numClippingPlanes),b.push(w.numClipIntersection),b.push(w.depthPacking)}function g(b,w){a.disableAll(),w.instancing&&a.enable(0),w.instancingColor&&a.enable(1),w.instancingMorph&&a.enable(2),w.matcap&&a.enable(3),w.envMap&&a.enable(4),w.normalMapObjectSpace&&a.enable(5),w.normalMapTangentSpace&&a.enable(6),w.clearcoat&&a.enable(7),w.iridescence&&a.enable(8),w.alphaTest&&a.enable(9),w.vertexColors&&a.enable(10),w.vertexAlphas&&a.enable(11),w.vertexUv1s&&a.enable(12),w.vertexUv2s&&a.enable(13),w.vertexUv3s&&a.enable(14),w.vertexTangents&&a.enable(15),w.anisotropy&&a.enable(16),w.alphaHash&&a.enable(17),w.batching&&a.enable(18),w.dispersion&&a.enable(19),w.retroreflection&&a.enable(24),w.diffuseRoughness&&a.enable(25),w.batchingColor&&a.enable(20),w.gradientMap&&a.enable(21),w.packedNormalMap&&a.enable(22),w.vertexNormals&&a.enable(23),b.push(a.mask),a.disableAll(),w.fog&&a.enable(0),w.useFog&&a.enable(1),w.flatShading&&a.enable(2),w.logarithmicDepthBuffer&&a.enable(3),w.reversedDepthBuffer&&a.enable(4),w.skinning&&a.enable(5),w.morphTargets&&a.enable(6),w.morphNormals&&a.enable(7),w.morphColors&&a.enable(8),w.premultipliedAlpha&&a.enable(9),w.shadowMapEnabled&&a.enable(10),w.doubleSided&&a.enable(11),w.flipSided&&a.enable(12),w.useDepthPacking&&a.enable(13),w.dithering&&a.enable(14),w.transmission&&a.enable(15),w.sheen&&a.enable(16),w.opaque&&a.enable(17),w.pointsUvs&&a.enable(18),w.decodeVideoTexture&&a.enable(19),w.decodeVideoTextureEmissive&&a.enable(20),w.alphaToCoverage&&a.enable(21),w.numLightProbeGrids>0&&a.enable(22),w.hasPositionAttribute&&a.enable(23),b.push(a.mask)}function x(b){let w=u[b.type],L;if(w){let C=Un[w];L=Gu.clone(C.uniforms)}else L=b.uniforms;return L}function A(b,w){let L=h.get(w);return L!==void 0?++L.usedTimes:(L=new Sv(n,w,b,s),c.push(L),h.set(w,L)),L}function S(b){if(--b.usedTimes===0){let w=c.indexOf(b);c[w]=c[c.length-1],c.pop(),h.delete(b.cacheKey),b.destroy()}}function E(b){o.remove(b)}function T(){o.dispose()}return{getParameters:m,getProgramCacheKey:v,getUniforms:x,acquireProgram:A,releaseProgram:S,releaseShaderCache:E,programs:c,dispose:T}}function Av(){let n=new WeakMap;function t(a){return n.has(a)}function e(a){let o=n.get(a);return o===void 0&&(o={},n.set(a,o)),o}function i(a){n.delete(a)}function s(a,o,l){n.get(a)[o]=l}function r(){n=new WeakMap}return{has:t,get:e,remove:i,update:s,dispose:r}}function Rv(n,t){return n.groupOrder!==t.groupOrder?n.groupOrder-t.groupOrder:n.renderOrder!==t.renderOrder?n.renderOrder-t.renderOrder:n.material.id!==t.material.id?n.material.id-t.material.id:n.materialVariant!==t.materialVariant?n.materialVariant-t.materialVariant:n.z!==t.z?n.z-t.z:n.id-t.id}function od(n,t){return n.groupOrder!==t.groupOrder?n.groupOrder-t.groupOrder:n.renderOrder!==t.renderOrder?n.renderOrder-t.renderOrder:n.z!==t.z?t.z-n.z:n.id-t.id}function ld(){let n=[],t=0,e=[],i=[],s=[];function r(){t=0,e.length=0,i.length=0,s.length=0}function a(u){let d=0;return u.isInstancedMesh&&(d+=2),u.isSkinnedMesh&&(d+=1),d}function o(u,d,m,v,p,g){let x=n[t];return x===void 0?(x={id:u.id,object:u,geometry:d,material:m,materialVariant:a(u),groupOrder:v,renderOrder:u.renderOrder,z:p,group:g},n[t]=x):(x.id=u.id,x.object=u,x.geometry=d,x.material=m,x.materialVariant=a(u),x.groupOrder=v,x.renderOrder=u.renderOrder,x.z=p,x.group=g),t++,x}function l(u,d,m,v,p,g,x){x.reversedDepth===!0&&(p=-p);let A=o(u,d,m,v,p,g);m.transmission>0?i.push(A):m.transparent===!0?s.push(A):e.push(A)}function c(u,d,m,v,p,g){let x=o(u,d,m,v,p,g);m.transmission>0?i.unshift(x):m.transparent===!0?s.unshift(x):e.unshift(x)}function h(u,d){e.length>1&&e.sort(u||Rv),i.length>1&&i.sort(d||od),s.length>1&&s.sort(d||od)}function f(){for(let u=t,d=n.length;u<d;u++){let m=n[u];if(m.id===null)break;m.id=null,m.object=null,m.geometry=null,m.material=null,m.group=null}}return{opaque:e,transmissive:i,transparent:s,init:r,push:l,unshift:c,finish:f,sort:h}}function Cv(){let n=new WeakMap;function t(i,s){let r=n.get(i),a;return r===void 0?(a=new ld,n.set(i,[a])):s>=r.length?(a=new ld,r.push(a)):a=r[s],a}function e(){n=new WeakMap}return{get:t,dispose:e}}function Pv(){let n={};return{get:function(t){if(n[t.id]!==void 0)return n[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={direction:new U,color:new Vt};break;case"SpotLight":e={position:new U,direction:new U,color:new Vt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new U,color:new Vt,distance:0,decay:0};break;case"HemisphereLight":e={direction:new U,skyColor:new Vt,groundColor:new Vt};break;case"RectAreaLight":e={color:new Vt,position:new U,halfWidth:new U,halfHeight:new U};break}return n[t.id]=e,e}}}function Iv(){let n={};return{get:function(t){if(n[t.id]!==void 0)return n[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Qt};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Qt};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Qt,shadowCameraNear:1,shadowCameraFar:1e3};break}return n[t.id]=e,e}}}var Lv=0;function Dv(n,t){return(t.castShadow?2:0)-(n.castShadow?2:0)+(t.map?1:0)-(n.map?1:0)}function Nv(n){let t=new Pv,e=Iv(),i={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1},ambient:[0,0,0],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0},s=new U,r=new Jt,a=new Jt;function o(c){let h=0,f=0,u=0,d=0,m=0,v=0,p=0,g=0,x=0,A=0,S=0,E=0,T=0,b=0,w=0,L=0;c.sort(Dv);for(let k=0,O=c.length;k<O;k++){let D=c[k],G=D.color,V=D.intensity,$=D.distance,q=null;if(D.shadow&&D.shadow.map&&(D.shadow.map.texture.format===hs?q=D.shadow.map.texture:q=D.shadow.map.depthTexture||D.shadow.map.texture),D.isAmbientLight)h+=G.r*V,f+=G.g*V,u+=G.b*V;else if(D.isSunLight){let tt=t.get(D);if(tt.color.copy(D.color).multiplyScalar(D.intensity),D.castShadow){let X=D.shadow,et=e.get(D);et.shadowIntensity=X.intensity,et.shadowBias=X.bias,et.shadowNormalBias=X.normalBias,et.shadowRadius=X.radius,et.shadowMapSize.copy(X.mapSize).multiply(X.getFrameExtents()),i.sunShadow[m]=et,i.sunShadowMap[m]=q;let xt=X.getViewportCount();for(let Mt=0;Mt<xt;Mt++)i.sunShadowMatrix[v+Mt]=X.getMatrix(Mt),i.sunShadowCascade[v+Mt]=X._cascadeData[Mt];v+=xt,m++}i.sun[d]=tt,d++}else if(D.isDirectionalLight){let tt=t.get(D);if(tt.color.copy(D.color).multiplyScalar(D.intensity),D.castShadow){let X=D.shadow,et=e.get(D);et.shadowIntensity=X.intensity,et.shadowBias=X.bias,et.shadowNormalBias=X.normalBias,et.shadowRadius=X.radius,et.shadowMapSize=X.mapSize,i.directionalShadow[p]=et,i.directionalShadowMap[p]=q,i.directionalShadowMatrix[p]=D.shadow.matrix,E++}i.directional[p]=tt,p++}else if(D.isSpotLight){let tt=t.get(D);tt.position.setFromMatrixPosition(D.matrixWorld),tt.color.copy(G).multiplyScalar(V),tt.distance=$,tt.coneCos=Math.cos(D.angle),tt.penumbraCos=Math.cos(D.angle*(1-D.penumbra)),tt.decay=D.decay,i.spot[x]=tt;let X=D.shadow;if(D.map&&(i.spotLightMap[w]=D.map,w++,X.updateMatrices(D),D.castShadow&&L++),i.spotLightMatrix[x]=X.matrix,D.castShadow){let et=e.get(D);et.shadowIntensity=X.intensity,et.shadowBias=X.bias,et.shadowNormalBias=X.normalBias,et.shadowRadius=X.radius,et.shadowMapSize=X.mapSize,i.spotShadow[x]=et,i.spotShadowMap[x]=q,b++}x++}else if(D.isRectAreaLight){let tt=t.get(D);tt.color.copy(G).multiplyScalar(V),tt.halfWidth.set(D.width*.5,0,0),tt.halfHeight.set(0,D.height*.5,0),i.rectArea[A]=tt,A++}else if(D.isPointLight){let tt=t.get(D);if(tt.color.copy(D.color).multiplyScalar(D.intensity),tt.distance=D.distance,tt.decay=D.decay,D.castShadow){let X=D.shadow,et=e.get(D);et.shadowIntensity=X.intensity,et.shadowBias=X.bias,et.shadowNormalBias=X.normalBias,et.shadowRadius=X.radius,et.shadowMapSize=X.mapSize,et.shadowCameraNear=X.camera.near,et.shadowCameraFar=X.camera.far,i.pointShadow[g]=et,i.pointShadowMap[g]=q,i.pointShadowMatrix[g]=D.shadow.matrix,T++}i.point[g]=tt,g++}else if(D.isHemisphereLight){let tt=t.get(D);tt.skyColor.copy(D.color).multiplyScalar(V),tt.groundColor.copy(D.groundColor).multiplyScalar(V),i.hemi[S]=tt,S++}}A>0&&(n.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=mt.LTC_FLOAT_1,i.rectAreaLTC2=mt.LTC_FLOAT_2):(i.rectAreaLTC1=mt.LTC_HALF_1,i.rectAreaLTC2=mt.LTC_HALF_2)),i.ambient[0]=h,i.ambient[1]=f,i.ambient[2]=u;let C=i.hash;(C.sunLength!==d||C.directionalLength!==p||C.pointLength!==g||C.spotLength!==x||C.rectAreaLength!==A||C.hemiLength!==S||C.numSunShadows!==m||C.numDirectionalShadows!==E||C.numPointShadows!==T||C.numSpotShadows!==b||C.numSpotMaps!==w)&&(i.sun.length=d,i.directional.length=p,i.spot.length=x,i.rectArea.length=A,i.point.length=g,i.hemi.length=S,i.sunShadow.length=m,i.sunShadowMap.length=m,i.sunShadowMatrix.length=v,i.sunShadowCascade.length=v,i.directionalShadow.length=E,i.directionalShadowMap.length=E,i.directionalShadowMatrix.length=E,i.pointShadow.length=T,i.pointShadowMap.length=T,i.pointShadowMatrix.length=T,i.spotShadow.length=b,i.spotShadowMap.length=b,i.spotLightMatrix.length=b+w-L,i.spotLightMap.length=w,i.numSpotLightShadowsWithMaps=L,C.sunLength=d,C.directionalLength=p,C.pointLength=g,C.spotLength=x,C.rectAreaLength=A,C.hemiLength=S,C.numSunShadows=m,C.numDirectionalShadows=E,C.numPointShadows=T,C.numSpotShadows=b,C.numSpotMaps=w,i.version=Lv++)}function l(c,h){let f=0,u=0,d=0,m=0,v=0,p=0,g=h.matrixWorldInverse;for(let x=0,A=c.length;x<A;x++){let S=c[x];if(S.isSunLight){let E=i.sun[f];E.direction.setFromMatrixPosition(S.matrixWorld),E.direction.transformDirection(g),f++}else if(S.isDirectionalLight){let E=i.directional[u];E.direction.setFromMatrixPosition(S.matrixWorld),s.setFromMatrixPosition(S.target.matrixWorld),E.direction.sub(s),E.direction.transformDirection(g),u++}else if(S.isSpotLight){let E=i.spot[m];E.position.setFromMatrixPosition(S.matrixWorld),E.position.applyMatrix4(g),E.direction.setFromMatrixPosition(S.matrixWorld),s.setFromMatrixPosition(S.target.matrixWorld),E.direction.sub(s),E.direction.transformDirection(g),m++}else if(S.isRectAreaLight){let E=i.rectArea[v];E.position.setFromMatrixPosition(S.matrixWorld),E.position.applyMatrix4(g),a.identity(),r.copy(S.matrixWorld),r.premultiply(g),a.extractRotation(r),E.halfWidth.set(S.width*.5,0,0),E.halfHeight.set(0,S.height*.5,0),E.halfWidth.applyMatrix4(a),E.halfHeight.applyMatrix4(a),v++}else if(S.isPointLight){let E=i.point[d];E.position.setFromMatrixPosition(S.matrixWorld),E.position.applyMatrix4(g),d++}else if(S.isHemisphereLight){let E=i.hemi[p];E.direction.setFromMatrixPosition(S.matrixWorld),E.direction.transformDirection(g),p++}}}return{setup:o,setupView:l,state:i}}function cd(n){let t=new Nv(n),e=[],i=[],s=[];function r(f){h.camera=f,e.length=0,i.length=0,s.length=0}function a(f){f.isLightProbeGrid?s.push(f):e.push(f)}function o(f){i.push(f)}function l(){t.setup(e),s.sort((f,u)=>f.priority-u.priority||f.id-u.id)}function c(f){t.setupView(e,f)}let h={lightsArray:e,shadowsArray:i,lightProbeGridArray:s,camera:null,lights:t,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:h,setupLights:l,setupLightsView:c,pushLight:a,pushShadow:o}}function Fv(n){let t=new WeakMap;function e(s,r=0){let a=t.get(s),o;return a===void 0?(o=new cd(n),t.set(s,[o])):r>=a.length?(o=new cd(n),a.push(o)):o=a[r],o}function i(){t=new WeakMap}return{get:e,dispose:i}}var kv=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,Uv=`uniform sampler2D shadow_pass;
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
}`,Ov=[new U(1,0,0),new U(-1,0,0),new U(0,1,0),new U(0,-1,0),new U(0,0,1),new U(0,0,-1)],zv=[new U(0,-1,0),new U(0,-1,0),new U(0,0,1),new U(0,0,-1),new U(0,-1,0),new U(0,-1,0)],hd=new Jt,Ma=new U,Fh=new U;function Bv(n,t,e){let i=new Is,s=new Qt,r=new Qt,a=new le,o=new ko,l=new Uo,c={},h=e.maxTextureSize,f={[Ni]:$e,[$e]:Ni,[Dn]:Dn},u=new We({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Qt},radius:{value:4}},vertexShader:kv,fragmentShader:Uv}),d=u.clone();d.defines.HORIZONTAL_PASS=1;let m=new Si;m.setAttribute("position",new _e(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let v=new Fe(m,u),p=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=ha;let g=this.type;this.render=function(T,b,w){if(p.enabled===!1||p.autoUpdate===!1&&p.needsUpdate===!1||T.length===0)return;this.type===ou&&(Gt("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=ha);let L=n.getRenderTarget(),C=n.getActiveCubeFace(),k=n.getActiveMipmapLevel(),O=n.state;O.setBlending(Ds),O.buffers.depth.getReversed()===!0?O.buffers.color.setClear(0,0,0,0):O.buffers.color.setClear(1,1,1,1),O.buffers.depth.setTest(!0),O.setScissorTest(!1);let D=g!==this.type;D&&b.traverse(function(G){G.material&&(Array.isArray(G.material)?G.material.forEach(V=>V.needsUpdate=!0):G.material.needsUpdate=!0)});for(let G=0,V=T.length;G<V;G++){let $=T[G],q=$.shadow;if(q===void 0){Gt("WebGLShadowMap:",$,"has no shadow.");continue}if(q.autoUpdate===!1&&q.needsUpdate===!1)continue;s.copy(q.mapSize);let tt=q.getFrameExtents();s.multiply(tt),r.copy(q.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/tt.x),s.x=r.x*tt.x,q.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/tt.y),s.y=r.y*tt.y,q.mapSize.y=r.y));let X=n.state.buffers.depth.getReversed();if(q.camera._reversedDepth=X,q.map===null||D===!0){if(q.map!==null&&(q.map.depthTexture!==null&&(q.map.depthTexture.dispose(),q.map.depthTexture=null),q.map.dispose()),this.type===mr){if($.isPointLight){Gt("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}q.map=new _i(s.x,s.y,{format:hs,type:un,minFilter:ni,magFilter:ni,generateMipmaps:!1}),q.map.texture.name=$.name+".shadowMap",q.map.depthTexture=new fn(s.x,s.y,Ui),q.map.depthTexture.name=$.name+".shadowMapDepth",q.map.depthTexture.format=An,q.map.depthTexture.compareFunction=null,q.map.depthTexture.minFilter=Le,q.map.depthTexture.magFilter=Le}else $.isPointLight?(q.map=new wa(s.x),q.map.depthTexture=new sa(s.x,ki)):(q.map=new _i(s.x,s.y),q.map.depthTexture=new fn(s.x,s.y,ki)),q.map.depthTexture.name=$.name+".shadowMap",q.map.depthTexture.format=An,this.type===ha?(q.map.depthTexture.compareFunction=X?yh:_a,q.map.depthTexture.minFilter=ni,q.map.depthTexture.magFilter=ni):(q.map.depthTexture.compareFunction=null,q.map.depthTexture.minFilter=Le,q.map.depthTexture.magFilter=Le);q.camera.updateProjectionMatrix()}q.map.isWebGLCubeRenderTarget!==!0&&(q.map.width!==s.x||q.map.height!==s.y)&&q.map.setSize(s.x,s.y);let et=q.map.isWebGLCubeRenderTarget?6:q.getViewportCount();$.isPointLight!==!0&&q.updateMatrices($,w);let xt=(q.camera.layers.mask&4294967294)!==0?q.camera.layers:w.layers;for(let Mt=0;Mt<et;Mt++){let ne=q.getCamera(Mt);if($.isPointLight){let Z=q.camera,gt=q.matrix,wt=$.distance||Z.far;wt!==Z.far&&(Z.far=wt,Z.updateProjectionMatrix()),Ma.setFromMatrixPosition($.matrixWorld),Z.position.copy(Ma),Fh.copy(Z.position),Fh.add(Ov[Mt]),Z.up.copy(zv[Mt]),Z.lookAt(Fh),Z.updateMatrixWorld(),gt.makeTranslation(-Ma.x,-Ma.y,-Ma.z),hd.multiplyMatrices(Z.projectionMatrix,Z.matrixWorldInverse),q._frustum.setFromProjectionMatrix(hd,Z.coordinateSystem,Z.reversedDepth)}if(q.map.isWebGLCubeRenderTarget)n.setRenderTarget(q.map,Mt),n.clear();else{Mt===0&&(n.setRenderTarget(q.map),n.clear());let Z=q.getViewport(Mt);a.set(r.x*Z.x,r.y*Z.y,r.x*Z.z,r.y*Z.w),O.viewport(a)}i=q.getFrustum(Mt),S(b,w,ne,$,xt,this.type)}q.isPointLightShadow!==!0&&this.type===mr&&x(q,w),q.needsUpdate=!1}g=this.type,p.needsUpdate=!1,n.setRenderTarget(L,C,k)};function x(T,b){let w=t.update(v);u.defines.VSM_SAMPLES!==T.blurSamples&&(u.defines.VSM_SAMPLES=T.blurSamples,d.defines.VSM_SAMPLES=T.blurSamples,u.needsUpdate=!0,d.needsUpdate=!0),T.mapPass===null?T.mapPass=new _i(s.x,s.y,{format:hs,type:un}):(T.mapPass.width!==T.map.width||T.mapPass.height!==T.map.height)&&T.mapPass.setSize(T.map.width,T.map.height),u.uniforms.shadow_pass.value=T.map.depthTexture,u.uniforms.resolution.value.set(T.map.width,T.map.height),u.uniforms.radius.value=T.radius,n.setRenderTarget(T.mapPass),n.clear(),n.renderBufferDirect(b,null,w,u,v,null),d.uniforms.shadow_pass.value=T.mapPass.texture,d.uniforms.resolution.value.set(T.map.width,T.map.height),d.uniforms.radius.value=T.radius,n.setRenderTarget(T.map),n.clear(),n.renderBufferDirect(b,null,w,d,v,null)}function A(T,b,w,L){let C=null,k=w.isPointLight===!0?T.customDistanceMaterial:T.customDepthMaterial;if(k!==void 0)C=k;else if(C=w.isPointLight===!0?l:o,n.localClippingEnabled&&b.clipShadows===!0&&Array.isArray(b.clippingPlanes)&&b.clippingPlanes.length!==0||b.displacementMap&&b.displacementScale!==0||b.alphaMap&&b.alphaTest>0||b.map&&b.alphaTest>0||b.alphaToCoverage===!0){let O=C.uuid,D=b.uuid,G=c[O];G===void 0&&(G={},c[O]=G);let V=G[D];V===void 0&&(V=C.clone(),G[D]=V,b.addEventListener("dispose",E)),C=V}if(C.visible=b.visible,C.wireframe=b.wireframe,L===mr?C.side=b.shadowSide!==null?b.shadowSide:b.side:C.side=b.shadowSide!==null?b.shadowSide:f[b.side],C.alphaMap=b.alphaMap,C.alphaTest=b.alphaToCoverage===!0?.5:b.alphaTest,C.map=b.map,C.clipShadows=b.clipShadows,C.clippingPlanes=b.clippingPlanes,C.clipIntersection=b.clipIntersection,C.displacementMap=b.displacementMap,C.displacementScale=b.displacementScale,C.displacementBias=b.displacementBias,C.wireframeLinewidth=b.wireframeLinewidth,C.linewidth=b.linewidth,w.isPointLight===!0&&C.isMeshDistanceMaterial===!0){let O=n.properties.get(C);O.light=w}return C}function S(T,b,w,L,C,k){if(T.visible===!1)return;if(T.layers.test(C)&&(T.isMesh||T.isLine||T.isPoints)&&(T.castShadow||T.receiveShadow&&k===mr)&&(!T.frustumCulled||T.intersectsFrustum(i))){T.modelViewMatrix.multiplyMatrices(w.matrixWorldInverse,T.matrixWorld);let G=t.update(T),V=T.material;if(Array.isArray(V)){let $=G.groups;for(let q=0,tt=$.length;q<tt;q++){let X=$[q],et=V[X.materialIndex];if(et&&et.visible){let xt=A(T,et,L,k);T.onBeforeShadow(n,T,b,w,G,xt,X),n.renderBufferDirect(w,null,G,xt,T,X),T.onAfterShadow(n,T,b,w,G,xt,X)}}}else if(V.visible){let $=A(T,V,L,k);T.onBeforeShadow(n,T,b,w,G,$,null),n.renderBufferDirect(w,null,G,$,T,null),T.onAfterShadow(n,T,b,w,G,$,null)}}let D=T.children;for(let G=0,V=D.length;G<V;G++)S(D[G],b,w,L,C,k)}function E(T){T.target.removeEventListener("dispose",E);for(let w in c){let L=c[w],C=T.target.uuid;C in L&&(L[C].dispose(),delete L[C])}}}function Gv(n,t){function e(){let P=!1,j=new le,nt=null,rt=new le(0,0,0,0);return{setMask:function(ut){nt!==ut&&!P&&(n.colorMask(ut,ut,ut,ut),nt=ut)},setLocked:function(ut){P=ut},setClear:function(ut,dt,Ot,st,Yt){Yt===!0&&(ut*=st,dt*=st,Ot*=st),j.set(ut,dt,Ot,st),rt.equals(j)===!1&&(n.clearColor(ut,dt,Ot,st),rt.copy(j))},reset:function(){P=!1,nt=null,rt.set(-1,0,0,0)}}}function i(){let P=!1,j=!1,nt=null,rt=null,ut=null;return{setReversed:function(dt){if(j!==dt){let Ot=t.get("EXT_clip_control");dt?Ot.clipControlEXT(Ot.LOWER_LEFT_EXT,Ot.ZERO_TO_ONE_EXT):Ot.clipControlEXT(Ot.LOWER_LEFT_EXT,Ot.NEGATIVE_ONE_TO_ONE_EXT),j=dt;let st=ut;ut=null,this.setClear(st)}},getReversed:function(){return j},setTest:function(dt){dt?bt(n.DEPTH_TEST):jt(n.DEPTH_TEST)},setMask:function(dt){nt!==dt&&!P&&(n.depthMask(dt),nt=dt)},setFunc:function(dt){if(j&&(dt=zu[dt]),rt!==dt){switch(dt){case xo:n.depthFunc(n.NEVER);break;case _o:n.depthFunc(n.ALWAYS);break;case yo:n.depthFunc(n.LESS);break;case lr:n.depthFunc(n.LEQUAL);break;case Mo:n.depthFunc(n.EQUAL);break;case So:n.depthFunc(n.GEQUAL);break;case wo:n.depthFunc(n.GREATER);break;case To:n.depthFunc(n.NOTEQUAL);break;default:n.depthFunc(n.LEQUAL)}rt=dt}},setLocked:function(dt){P=dt},setClear:function(dt){ut!==dt&&(ut=dt,j&&(dt=1-dt),n.clearDepth(dt))},reset:function(){P=!1,nt=null,rt=null,ut=null,j=!1}}}function s(){let P=!1,j=null,nt=null,rt=null,ut=null,dt=null,Ot=null,st=null,Yt=null;return{setTest:function(Ct){P||(Ct?bt(n.STENCIL_TEST):jt(n.STENCIL_TEST))},setMask:function(Ct){j!==Ct&&!P&&(n.stencilMask(Ct),j=Ct)},setFunc:function(Ct,pt,$t){(nt!==Ct||rt!==pt||ut!==$t)&&(n.stencilFunc(Ct,pt,$t),nt=Ct,rt=pt,ut=$t)},setOp:function(Ct,pt,$t){(dt!==Ct||Ot!==pt||st!==$t)&&(n.stencilOp(Ct,pt,$t),dt=Ct,Ot=pt,st=$t)},setLocked:function(Ct){P=Ct},setClear:function(Ct){Yt!==Ct&&(n.clearStencil(Ct),Yt=Ct)},reset:function(){P=!1,j=null,nt=null,rt=null,ut=null,dt=null,Ot=null,st=null,Yt=null}}}let r=new e,a=new i,o=new s,l={},c=new WeakMap,h={},f={},u={},d=new WeakMap,m=[],v=null,p=!1,g=null,x=null,A=null,S=null,E=null,T=null,b=null,w=new Vt(0,0,0),L=0,C=!1,k=null,O=null,D=null,G=null,V=null,$=n.getParameter(n.MAX_COMBINED_TEXTURE_IMAGE_UNITS),q=!1,tt=0,X=n.getParameter(n.VERSION);X.indexOf("WebGL")!==-1?(tt=parseFloat(/^WebGL (\d)/.exec(X)[1]),q=tt>=1):X.indexOf("OpenGL ES")!==-1&&(tt=parseFloat(/^OpenGL ES (\d)/.exec(X)[1]),q=tt>=2);let et=null,xt={},Mt=n.getParameter(n.SCISSOR_BOX),ne=n.getParameter(n.VIEWPORT),Z=new le().fromArray(Mt),gt=new le().fromArray(ne);function wt(P,j,nt,rt){let ut=new Uint8Array(4),dt=n.createTexture();n.bindTexture(P,dt),n.texParameteri(P,n.TEXTURE_MIN_FILTER,n.NEAREST),n.texParameteri(P,n.TEXTURE_MAG_FILTER,n.NEAREST);for(let Ot=0;Ot<nt;Ot++)P===n.TEXTURE_3D||P===n.TEXTURE_2D_ARRAY?n.texImage3D(j,0,n.RGBA,1,1,rt,0,n.RGBA,n.UNSIGNED_BYTE,ut):n.texImage2D(j+Ot,0,n.RGBA,1,1,0,n.RGBA,n.UNSIGNED_BYTE,ut);return dt}let Nt={};Nt[n.TEXTURE_2D]=wt(n.TEXTURE_2D,n.TEXTURE_2D,1),Nt[n.TEXTURE_CUBE_MAP]=wt(n.TEXTURE_CUBE_MAP,n.TEXTURE_CUBE_MAP_POSITIVE_X,6),Nt[n.TEXTURE_2D_ARRAY]=wt(n.TEXTURE_2D_ARRAY,n.TEXTURE_2D_ARRAY,1,1),Nt[n.TEXTURE_3D]=wt(n.TEXTURE_3D,n.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),o.setClear(0),bt(n.DEPTH_TEST),a.setFunc(lr),Ae(!1),nn(Qc),bt(n.CULL_FACE),De(Ds);function bt(P){h[P]!==!0&&(n.enable(P),h[P]=!0)}function jt(P){h[P]!==!1&&(n.disable(P),h[P]=!1)}function ze(P,j){return P===n.FRAMEBUFFER?u[n.DRAW_FRAMEBUFFER]===j&&u[n.READ_FRAMEBUFFER]===j?!1:(n.bindFramebuffer(n.FRAMEBUFFER,j),u[n.DRAW_FRAMEBUFFER]=j,u[n.READ_FRAMEBUFFER]=j,!0):u[P]===j?!1:(n.bindFramebuffer(P,j),u[P]=j,!0)}function kt(P){return P===n.FRAMEBUFFER&&(P=n.DRAW_FRAMEBUFFER),u[P]||null}function de(P,j){let nt=m,rt=!1;if(P){nt=d.get(j),nt===void 0&&(nt=[],d.set(j,nt));let ut=P.textures;if(nt.length!==ut.length||nt[0]!==n.COLOR_ATTACHMENT0){for(let dt=0,Ot=ut.length;dt<Ot;dt++)nt[dt]=n.COLOR_ATTACHMENT0+dt;nt.length=ut.length,rt=!0}}else nt[0]!==n.BACK&&(nt[0]=n.BACK,rt=!0);rt&&n.drawBuffers(nt)}function Ee(P){return v!==P?(n.useProgram(P),v=P,!0):!1}let se={[Ns]:n.FUNC_ADD,[lu]:n.FUNC_SUBTRACT,[cu]:n.FUNC_REVERSE_SUBTRACT};se[hu]=n.MIN,se[fu]=n.MAX;let ei={[uu]:n.ZERO,[fa]:n.ONE,[du]:n.SRC_COLOR,[nh]:n.SRC_ALPHA,[xu]:n.SRC_ALPHA_SATURATE,[bu]:n.DST_COLOR,[mu]:n.DST_ALPHA,[pu]:n.ONE_MINUS_SRC_COLOR,[br]:n.ONE_MINUS_SRC_ALPHA,[vu]:n.ONE_MINUS_DST_COLOR,[gu]:n.ONE_MINUS_DST_ALPHA,[_u]:n.CONSTANT_COLOR,[yu]:n.ONE_MINUS_CONSTANT_COLOR,[Mu]:n.CONSTANT_ALPHA,[Su]:n.ONE_MINUS_CONSTANT_ALPHA};function De(P,j,nt,rt,ut,dt,Ot,st,Yt,Ct){if(P===Ds){p===!0&&(jt(n.BLEND),p=!1);return}if(p===!1&&(bt(n.BLEND),p=!0),P!==Jo){if(P!==g||Ct!==C){if((x!==Ns||E!==Ns)&&(n.blendEquation(n.FUNC_ADD),x=Ns,E=Ns),Ct)switch(P){case gr:n.blendFuncSeparate(n.ONE,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case th:n.blendFunc(n.ONE,n.ONE);break;case eh:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case ih:n.blendFuncSeparate(n.DST_COLOR,n.ONE_MINUS_SRC_ALPHA,n.ZERO,n.ONE);break;default:zt("WebGLState: Invalid blending: ",P);break}else switch(P){case gr:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case th:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE,n.ONE,n.ONE);break;case eh:zt("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case ih:zt("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:zt("WebGLState: Invalid blending: ",P);break}A=null,S=null,T=null,b=null,w.set(0,0,0),L=0,g=P,C=Ct}return}ut=ut||j,dt=dt||nt,Ot=Ot||rt,(j!==x||ut!==E)&&(n.blendEquationSeparate(se[j],se[ut]),x=j,E=ut),(nt!==A||rt!==S||dt!==T||Ot!==b)&&(n.blendFuncSeparate(ei[nt],ei[rt],ei[dt],ei[Ot]),A=nt,S=rt,T=dt,b=Ot),(st.equals(w)===!1||Yt!==L)&&(n.blendColor(st.r,st.g,st.b,Yt),w.copy(st),L=Yt),g=P,C=!1}function Wi(P,j){P.side===Dn?jt(n.CULL_FACE):bt(n.CULL_FACE);let nt=P.side===$e;j&&(nt=!nt),Ae(nt),P.blending===gr&&P.transparent===!1?De(Ds):De(P.blending,P.blendEquation,P.blendSrc,P.blendDst,P.blendEquationAlpha,P.blendSrcAlpha,P.blendDstAlpha,P.blendColor,P.blendAlpha,P.premultipliedAlpha),a.setFunc(P.depthFunc),a.setTest(P.depthTest),a.setMask(P.depthWrite),r.setMask(P.colorWrite);let rt=P.stencilWrite;o.setTest(rt),rt&&(o.setMask(P.stencilWriteMask),o.setFunc(P.stencilFunc,P.stencilRef,P.stencilFuncMask),o.setOp(P.stencilFail,P.stencilZFail,P.stencilZPass)),Ci(P.polygonOffset,P.polygonOffsetFactor,P.polygonOffsetUnits),P.alphaToCoverage===!0?bt(n.SAMPLE_ALPHA_TO_COVERAGE):jt(n.SAMPLE_ALPHA_TO_COVERAGE)}function Ae(P){k!==P&&(P?n.frontFace(n.CW):n.frontFace(n.CCW),k=P)}function nn(P){P!==ru?(bt(n.CULL_FACE),P!==O&&(P===Qc?n.cullFace(n.BACK):P===au?n.cullFace(n.FRONT):n.cullFace(n.FRONT_AND_BACK))):jt(n.CULL_FACE),O=P}function ii(P){P!==D&&(q&&n.lineWidth(P),D=P)}function Ci(P,j,nt){P?(bt(n.POLYGON_OFFSET_FILL),(G!==j||V!==nt)&&(G=j,V=nt,a.getReversed()&&(j=-j,nt=-nt),n.polygonOffset(j,nt))):jt(n.POLYGON_OFFSET_FILL)}function qi(P){P?bt(n.SCISSOR_TEST):jt(n.SCISSOR_TEST)}function Xi(P){P===void 0&&(P=n.TEXTURE0+$-1),et!==P&&(n.activeTexture(P),et=P)}function F(P,j,nt){nt===void 0&&(et===null?nt=n.TEXTURE0+$-1:nt=et);let rt=xt[nt];rt===void 0&&(rt={type:void 0,texture:void 0},xt[nt]=rt),(rt.type!==P||rt.texture!==j)&&(et!==nt&&(n.activeTexture(nt),et=nt),n.bindTexture(P,j||Nt[P]),rt.type=P,rt.texture=j)}function ji(){let P=xt[et];P!==void 0&&P.type!==void 0&&(n.bindTexture(P.type,null),P.type=void 0,P.texture=void 0)}function Re(){try{n.compressedTexImage2D(...arguments)}catch(P){zt("WebGLState:",P)}}function Ce(){try{n.compressedTexImage3D(...arguments)}catch(P){zt("WebGLState:",P)}}function lt(){try{n.texSubImage2D(...arguments)}catch(P){zt("WebGLState:",P)}}function He(){try{n.texSubImage3D(...arguments)}catch(P){zt("WebGLState:",P)}}function Ut(){try{n.compressedTexSubImage2D(...arguments)}catch(P){zt("WebGLState:",P)}}function Wt(){try{n.compressedTexSubImage3D(...arguments)}catch(P){zt("WebGLState:",P)}}function R(){try{n.texStorage2D(...arguments)}catch(P){zt("WebGLState:",P)}}function _(){try{n.texStorage3D(...arguments)}catch(P){zt("WebGLState:",P)}}function z(){try{n.texImage2D(...arguments)}catch(P){zt("WebGLState:",P)}}function it(){try{n.texImage3D(...arguments)}catch(P){zt("WebGLState:",P)}}function Q(P){return f[P]!==void 0?f[P]:n.getParameter(P)}function at(P,j){f[P]!==j&&(n.pixelStorei(P,j),f[P]=j)}function ct(P){Z.equals(P)===!1&&(n.scissor(P.x,P.y,P.z,P.w),Z.copy(P))}function Y(P){gt.equals(P)===!1&&(n.viewport(P.x,P.y,P.z,P.w),gt.copy(P))}function J(P,j){let nt=c.get(j);nt===void 0&&(nt=new WeakMap,c.set(j,nt));let rt=nt.get(P);rt===void 0&&(rt=n.getUniformBlockIndex(j,P.name),n.uniformBlockBinding(j,rt,rt),nt.set(P,rt))}function ot(P,j,nt){let ut=c.get(j).get(P);l[ut]!==nt&&(n.bindBufferBase(n.UNIFORM_BUFFER,ut,nt),l[ut]=nt)}function St(){n.disable(n.BLEND),n.disable(n.CULL_FACE),n.disable(n.DEPTH_TEST),n.disable(n.POLYGON_OFFSET_FILL),n.disable(n.SCISSOR_TEST),n.disable(n.STENCIL_TEST),n.disable(n.SAMPLE_ALPHA_TO_COVERAGE),n.blendEquation(n.FUNC_ADD),n.blendFunc(n.ONE,n.ZERO),n.blendFuncSeparate(n.ONE,n.ZERO,n.ONE,n.ZERO),n.blendColor(0,0,0,0),n.colorMask(!0,!0,!0,!0),n.clearColor(0,0,0,0),n.depthMask(!0),n.depthFunc(n.LESS),a.setReversed(!1),n.clearDepth(1),n.stencilMask(4294967295),n.stencilFunc(n.ALWAYS,0,4294967295),n.stencilOp(n.KEEP,n.KEEP,n.KEEP),n.clearStencil(0),n.cullFace(n.BACK),n.frontFace(n.CCW),n.polygonOffset(0,0),n.activeTexture(n.TEXTURE0),n.bindFramebuffer(n.FRAMEBUFFER,null),n.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),n.bindFramebuffer(n.READ_FRAMEBUFFER,null),n.useProgram(null),n.lineWidth(1),n.scissor(0,0,n.canvas.width,n.canvas.height),n.viewport(0,0,n.canvas.width,n.canvas.height),n.pixelStorei(n.PACK_ALIGNMENT,4),n.pixelStorei(n.UNPACK_ALIGNMENT,4),n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,!1),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,n.BROWSER_DEFAULT_WEBGL),n.pixelStorei(n.PACK_ROW_LENGTH,0),n.pixelStorei(n.PACK_SKIP_PIXELS,0),n.pixelStorei(n.PACK_SKIP_ROWS,0),n.pixelStorei(n.UNPACK_ROW_LENGTH,0),n.pixelStorei(n.UNPACK_IMAGE_HEIGHT,0),n.pixelStorei(n.UNPACK_SKIP_PIXELS,0),n.pixelStorei(n.UNPACK_SKIP_ROWS,0),n.pixelStorei(n.UNPACK_SKIP_IMAGES,0),h={},f={},et=null,xt={},u={},l={},d=new WeakMap,m=[],v=null,p=!1,g=null,x=null,A=null,S=null,E=null,T=null,b=null,w=new Vt(0,0,0),L=0,C=!1,k=null,O=null,D=null,G=null,V=null,Z.set(0,0,n.canvas.width,n.canvas.height),gt.set(0,0,n.canvas.width,n.canvas.height),r.reset(),a.reset(),o.reset()}return{buffers:{color:r,depth:a,stencil:o},enable:bt,disable:jt,bindFramebuffer:ze,getBoundFramebuffer:kt,drawBuffers:de,useProgram:Ee,setBlending:De,setMaterial:Wi,setFlipSided:Ae,setCullFace:nn,setLineWidth:ii,setPolygonOffset:Ci,setScissorTest:qi,activeTexture:Xi,bindTexture:F,unbindTexture:ji,compressedTexImage2D:Re,compressedTexImage3D:Ce,texImage2D:z,texImage3D:it,pixelStorei:at,getParameter:Q,updateUBOMapping:J,uniformBlockBinding:ot,texStorage2D:R,texStorage3D:_,texSubImage2D:lt,texSubImage3D:He,compressedTexSubImage2D:Ut,compressedTexSubImage3D:Wt,scissor:ct,viewport:Y,reset:St}}function Hv(n,t,e,i,s,r,a){let o=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new Qt,h=new WeakMap,f=new Set,u,d=new WeakMap,m=new Set,v=new FinalizationRegistry(R=>m.delete(R)),p=!1;try{p=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(R,_){return p?new OffscreenCanvas(R,_):Jr("canvas")}function x(R,_,z){let it=1,Q=Wt(R);if((Q.width>z||Q.height>z)&&(it=z/Math.max(Q.width,Q.height)),it<1)if(typeof HTMLImageElement<"u"&&R instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&R instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&R instanceof ImageBitmap||typeof VideoFrame<"u"&&R instanceof VideoFrame){let at=Math.floor(it*Q.width),ct=Math.floor(it*Q.height);u===void 0&&(u=g(at,ct));let Y=_?g(at,ct):u;return Y.width=at,Y.height=ct,Y.getContext("2d").drawImage(R,0,0,at,ct),Gt("WebGLRenderer: Texture has been resized from ("+Q.width+"x"+Q.height+") to ("+at+"x"+ct+")."),Y}else return"data"in R&&Gt("WebGLRenderer: Image in DataTexture is too big ("+Q.width+"x"+Q.height+")."),R;return R}function A(R){return R.type===Ui&&(t.has("OES_texture_float_linear")===!1||t.has("EXT_color_buffer_float")===!1)?!1:R.generateMipmaps}function S(R){n.generateMipmap(R)}function E(R){return R.isWebGLCubeRenderTarget?n.TEXTURE_CUBE_MAP:R.isWebGL3DRenderTarget?n.TEXTURE_3D:R.isWebGLArrayRenderTarget||R.isCompressedArrayTexture?n.TEXTURE_2D_ARRAY:n.TEXTURE_2D}function T(R,_,z,it,Q,at=!1){if(R!==null){if(n[R]!==void 0)return n[R];Gt("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+R+"'")}let ct;it&&(ct=t.get("EXT_texture_norm16"),ct||Gt("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let Y=_;if(_===n.RED&&(z===n.FLOAT&&(Y=n.R32F),z===n.HALF_FLOAT&&(Y=n.R16F),z===n.UNSIGNED_BYTE&&(Y=n.R8),z===n.UNSIGNED_SHORT&&ct&&(Y=ct.R16_EXT),z===n.SHORT&&ct&&(Y=ct.R16_SNORM_EXT)),_===n.RED_INTEGER&&(z===n.UNSIGNED_BYTE&&(Y=n.R8UI),z===n.UNSIGNED_SHORT&&(Y=n.R16UI),z===n.UNSIGNED_INT&&(Y=n.R32UI),z===n.BYTE&&(Y=n.R8I),z===n.SHORT&&(Y=n.R16I),z===n.INT&&(Y=n.R32I)),_===n.RG&&(z===n.FLOAT&&(Y=n.RG32F),z===n.HALF_FLOAT&&(Y=n.RG16F),z===n.UNSIGNED_BYTE&&(Y=n.RG8),z===n.UNSIGNED_SHORT&&ct&&(Y=ct.RG16_EXT),z===n.SHORT&&ct&&(Y=ct.RG16_SNORM_EXT)),_===n.RG_INTEGER&&(z===n.UNSIGNED_BYTE&&(Y=n.RG8UI),z===n.UNSIGNED_SHORT&&(Y=n.RG16UI),z===n.UNSIGNED_INT&&(Y=n.RG32UI),z===n.BYTE&&(Y=n.RG8I),z===n.SHORT&&(Y=n.RG16I),z===n.INT&&(Y=n.RG32I)),_===n.RGB_INTEGER&&(z===n.UNSIGNED_BYTE&&(Y=n.RGB8UI),z===n.UNSIGNED_SHORT&&(Y=n.RGB16UI),z===n.UNSIGNED_INT&&(Y=n.RGB32UI),z===n.BYTE&&(Y=n.RGB8I),z===n.SHORT&&(Y=n.RGB16I),z===n.INT&&(Y=n.RGB32I)),_===n.RGBA_INTEGER&&(z===n.UNSIGNED_BYTE&&(Y=n.RGBA8UI),z===n.UNSIGNED_SHORT&&(Y=n.RGBA16UI),z===n.UNSIGNED_INT&&(Y=n.RGBA32UI),z===n.BYTE&&(Y=n.RGBA8I),z===n.SHORT&&(Y=n.RGBA16I),z===n.INT&&(Y=n.RGBA32I)),_===n.RGB&&(z===n.UNSIGNED_SHORT&&ct&&(Y=ct.RGB16_EXT),z===n.SHORT&&ct&&(Y=ct.RGB16_SNORM_EXT),z===n.UNSIGNED_INT_5_9_9_9_REV&&(Y=n.RGB9_E5),z===n.UNSIGNED_INT_10F_11F_11F_REV&&(Y=n.R11F_G11F_B10F)),_===n.RGBA){let J=at?Kr:ae.getTransfer(Q);z===n.FLOAT&&(Y=n.RGBA32F),z===n.HALF_FLOAT&&(Y=n.RGBA16F),z===n.UNSIGNED_BYTE&&(Y=J===ue?n.SRGB8_ALPHA8:n.RGBA8),z===n.UNSIGNED_SHORT&&ct&&(Y=ct.RGBA16_EXT),z===n.SHORT&&ct&&(Y=ct.RGBA16_SNORM_EXT),z===n.UNSIGNED_SHORT_4_4_4_4&&(Y=n.RGBA4),z===n.UNSIGNED_SHORT_5_5_5_1&&(Y=n.RGB5_A1)}return(Y===n.R16F||Y===n.R32F||Y===n.RG16F||Y===n.RG32F||Y===n.RGBA16F||Y===n.RGBA32F)&&t.get("EXT_color_buffer_float"),Y}function b(R,_){let z;return R?_===null||_===ki||_===Fs?z=n.DEPTH24_STENCIL8:_===Ui?z=n.DEPTH32F_STENCIL8:_===vr&&(z=n.DEPTH24_STENCIL8,Gt("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):_===null||_===ki||_===Fs?z=n.DEPTH_COMPONENT24:_===Ui?z=n.DEPTH_COMPONENT32F:_===vr&&(z=n.DEPTH_COMPONENT16),z}function w(R,_){return A(R)===!0||R.isFramebufferTexture&&R.minFilter!==Le&&R.minFilter!==ni?Math.log2(Math.max(_.width,_.height))+1:R.mipmaps.length>0?R.mipmaps.length:R.isCompressedTexture&&Array.isArray(R.image)?_.mipmaps.length:1}function L(R){let _=new WeakRef(R);i.get(R).__ref=_,m.add(_),v.register(R,_,_)}function C(R){let _=i.get(R).__ref;_!==void 0&&(m.delete(_),v.unregister(_))}function k(R){D(R.target)}function O(R){G(R.target)}function D(R){R.removeEventListener("dispose",k),C(R),$(R),R.isVideoTexture&&h.delete(R),R.isHTMLTexture&&f.delete(R)}function G(R){R.removeEventListener("dispose",O),C(R),tt(R)}function V(){for(let R of m){let _=R.deref();_!==void 0&&(_.isRenderTarget===!0?G(_):D(_))}m.clear(),f.clear()}function $(R){let _=i.get(R);if(_.__webglInit===void 0)return;let z=R.source,it=d.get(z);if(it){let Q=it[_.__cacheKey];Q.usedTimes--,Q.usedTimes===0&&q(R),Object.keys(it).length===0&&d.delete(z)}i.remove(R)}function q(R){let _=i.get(R);n.deleteTexture(_.__webglTexture);let z=R.source,it=d.get(z);delete it[_.__cacheKey],a.memory.textures--}function tt(R){let _=i.get(R);_.__depthDisposeCallback&&_.__depthDisposeCallback();let z=R.depthTexture;if(z&&z.renderTarget===R&&D(z),R.isWebGLCubeRenderTarget)for(let Q=0;Q<6;Q++){if(Array.isArray(_.__webglFramebuffer[Q]))for(let at=0;at<_.__webglFramebuffer[Q].length;at++)n.deleteFramebuffer(_.__webglFramebuffer[Q][at]);else n.deleteFramebuffer(_.__webglFramebuffer[Q]);_.__webglDepthbuffer&&n.deleteRenderbuffer(_.__webglDepthbuffer[Q])}else{if(Array.isArray(_.__webglFramebuffer))for(let Q=0;Q<_.__webglFramebuffer.length;Q++)n.deleteFramebuffer(_.__webglFramebuffer[Q]);else n.deleteFramebuffer(_.__webglFramebuffer);if(_.__webglDepthbuffer&&n.deleteRenderbuffer(_.__webglDepthbuffer),_.__webglMultisampledFramebuffer&&n.deleteFramebuffer(_.__webglMultisampledFramebuffer),_.__webglColorRenderbuffer)for(let Q=0;Q<_.__webglColorRenderbuffer.length;Q++)_.__webglColorRenderbuffer[Q]&&n.deleteRenderbuffer(_.__webglColorRenderbuffer[Q]);_.__webglDepthRenderbuffer&&n.deleteRenderbuffer(_.__webglDepthRenderbuffer)}let it=R.textures;for(let Q=0,at=it.length;Q<at;Q++){let ct=i.get(it[Q]);ct.__webglTexture&&(n.deleteTexture(ct.__webglTexture),a.memory.textures--),i.remove(it[Q])}i.remove(R)}let X=0;function et(){X=0}function xt(){return X}function Mt(R){X=R}function ne(){let R=X;return R>=s.maxTextures&&Gt("WebGLTextures: Trying to use "+(R+1)+" texture units while this GPU supports only "+s.maxTextures),X+=1,R}function Z(R){let _=[];return _.push(R.wrapS),_.push(R.wrapT),_.push(R.wrapR||0),_.push(R.magFilter),_.push(R.minFilter),_.push(R.anisotropy),_.push(R.internalFormat),_.push(R.format),_.push(R.type),_.push(R.generateMipmaps),_.push(R.mipmapsAutoUpdate),_.push(R.premultiplyAlpha),_.push(R.flipY),_.push(R.unpackAlignment),_.push(R.colorSpace),_.join()}function gt(R,_){let z=i.get(R);if(R.isVideoTexture&&He(R),R.isRenderTargetTexture===!1&&R.isExternalTexture!==!0&&R.version>0&&z.__version!==R.version){let it=R.image;if(it===null)Gt("WebGLRenderer: Texture marked for update but no image data found.");else if(it.complete===!1)Gt("WebGLRenderer: Texture marked for update but image is incomplete");else{De(z,R,_);return}}else R.isExternalTexture&&(z.__webglTexture=R.sourceTexture?R.sourceTexture:null);e.bindTexture(n.TEXTURE_2D,z.__webglTexture,n.TEXTURE0+_)}function wt(R,_){let z=i.get(R);if(R.isRenderTargetTexture===!1&&R.version>0&&z.__version!==R.version){De(z,R,_);return}else R.isExternalTexture&&(z.__webglTexture=R.sourceTexture?R.sourceTexture:null);e.bindTexture(n.TEXTURE_2D_ARRAY,z.__webglTexture,n.TEXTURE0+_)}function Nt(R,_){let z=i.get(R);if(R.isRenderTargetTexture===!1&&R.version>0&&z.__version!==R.version){De(z,R,_);return}e.bindTexture(n.TEXTURE_3D,z.__webglTexture,n.TEXTURE0+_)}function bt(R,_){let z=i.get(R);if(R.version>0&&z.__version!==R.version){Wi(z,R,_);return}e.bindTexture(n.TEXTURE_CUBE_MAP,z.__webglTexture,n.TEXTURE0+_)}let jt={[cr]:n.REPEAT,[wn]:n.CLAMP_TO_EDGE,[Eo]:n.MIRRORED_REPEAT},ze={[Le]:n.NEAREST,[Zo]:n.NEAREST_MIPMAP_NEAREST,[dh]:n.NEAREST_MIPMAP_LINEAR,[ni]:n.LINEAR,[Eu]:n.LINEAR_MIPMAP_NEAREST,[wi]:n.LINEAR_MIPMAP_LINEAR},kt={[Pu]:n.NEVER,[Mh]:n.ALWAYS,[Iu]:n.LESS,[_a]:n.LEQUAL,[Lu]:n.EQUAL,[yh]:n.GEQUAL,[Du]:n.GREATER,[Nu]:n.NOTEQUAL};function de(R,_){let z=_.magFilter,it=_.minFilter;if(_.type===Ui&&_.format!==An&&_.format!==Fn&&t.has("OES_texture_float_linear")===!1&&((z!==Le||it!==Le&&it!==Zo)&&Tn("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device. Falling back to nearest filtering."),z=Le,it=it!==Le&&it!==ni&&_.mipmaps.length>0?Zo:Le),n.texParameteri(R,n.TEXTURE_WRAP_S,jt[_.wrapS]),n.texParameteri(R,n.TEXTURE_WRAP_T,jt[_.wrapT]),(R===n.TEXTURE_3D||R===n.TEXTURE_2D_ARRAY)&&n.texParameteri(R,n.TEXTURE_WRAP_R,jt[_.wrapR]),n.texParameteri(R,n.TEXTURE_MAG_FILTER,ze[z]),n.texParameteri(R,n.TEXTURE_MIN_FILTER,ze[it]),_.compareFunction&&(n.texParameteri(R,n.TEXTURE_COMPARE_MODE,n.COMPARE_REF_TO_TEXTURE),n.texParameteri(R,n.TEXTURE_COMPARE_FUNC,kt[_.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(_.magFilter===Le||_.minFilter!==dh&&_.minFilter!==wi||_.type===Ui&&t.has("OES_texture_float_linear")===!1)return;if(_.anisotropy>1||i.get(_).__currentAnisotropy){let Q=t.get("EXT_texture_filter_anisotropic");n.texParameterf(R,Q.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(_.anisotropy,s.getMaxAnisotropy())),i.get(_).__currentAnisotropy=_.anisotropy}}}function Ee(R,_){let z=!1;R.__webglInit===void 0&&(R.__webglInit=!0,_.addEventListener("dispose",k),L(_));let it=_.source,Q=d.get(it);Q===void 0&&(Q={},d.set(it,Q));let at=Z(_);if(at!==R.__cacheKey){Q[at]===void 0&&(Q[at]={texture:n.createTexture(),usedTimes:0},a.memory.textures++,z=!0),Q[at].usedTimes++;let ct=Q[R.__cacheKey];ct!==void 0&&(Q[R.__cacheKey].usedTimes--,ct.usedTimes===0&&q(_)),R.__cacheKey=at,R.__webglTexture=Q[at].texture}return z}function se(R,_,z){return Math.floor(Math.floor(R/z)/_)}function ei(R,_,z,it){let at=R.updateRanges;if(at.length===0)e.texSubImage2D(n.TEXTURE_2D,0,0,0,_.width,_.height,z,it,_.data);else{at.sort((St,P)=>St.start-P.start);let ct=0;for(let St=1;St<at.length;St++){let P=at[ct],j=at[St],nt=P.start+P.count,rt=se(j.start,_.width,4),ut=se(P.start,_.width,4);j.start<=nt+1&&rt===ut&&se(j.start+j.count-1,_.width,4)===rt?P.count=Math.max(P.count,j.start+j.count-P.start):(++ct,at[ct]=j)}at.length=ct+1;let Y=e.getParameter(n.UNPACK_ROW_LENGTH),J=e.getParameter(n.UNPACK_SKIP_PIXELS),ot=e.getParameter(n.UNPACK_SKIP_ROWS);e.pixelStorei(n.UNPACK_ROW_LENGTH,_.width);for(let St=0,P=at.length;St<P;St++){let j=at[St],nt=Math.floor(j.start/4),rt=Math.ceil(j.count/4),ut=nt%_.width,dt=Math.floor(nt/_.width),Ot=rt,st=1;e.pixelStorei(n.UNPACK_SKIP_PIXELS,ut),e.pixelStorei(n.UNPACK_SKIP_ROWS,dt),e.texSubImage2D(n.TEXTURE_2D,0,ut,dt,Ot,st,z,it,_.data)}R.clearUpdateRanges(),e.pixelStorei(n.UNPACK_ROW_LENGTH,Y),e.pixelStorei(n.UNPACK_SKIP_PIXELS,J),e.pixelStorei(n.UNPACK_SKIP_ROWS,ot)}}function De(R,_,z){let it=n.TEXTURE_2D;(_.isDataArrayTexture||_.isCompressedArrayTexture)&&(it=n.TEXTURE_2D_ARRAY),_.isData3DTexture&&(it=n.TEXTURE_3D);let Q=Ee(R,_),at=_.source;e.bindTexture(it,R.__webglTexture,n.TEXTURE0+z);let ct=i.get(at);if(at.version!==ct.__version||Q===!0){if(e.activeTexture(n.TEXTURE0+z),(typeof ImageBitmap<"u"&&_.image instanceof ImageBitmap)===!1){let st=ae.getPrimaries(ae.workingColorSpace),Yt=_.colorSpace===fi?null:ae.getPrimaries(_.colorSpace),Ct=_.colorSpace===fi||st===Yt?n.NONE:n.BROWSER_DEFAULT_WEBGL;e.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,_.flipY),e.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,_.premultiplyAlpha),e.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,Ct)}e.pixelStorei(n.UNPACK_ALIGNMENT,_.unpackAlignment);let J=x(_.image,!1,s.maxTextureSize);J=Ut(_,J);let ot=r.convert(_.format,_.colorSpace),St=r.convert(_.type),P=T(_.internalFormat,ot,St,_.normalized,_.colorSpace,_.isVideoTexture);de(it,_);let j,nt=_.mipmaps,rt=_.isVideoTexture!==!0,ut=ct.__version===void 0||Q===!0,dt=at.dataReady,Ot=w(_,J);if(_.isDepthTexture)P=b(_.format===Fn,_.type),ut&&(rt?e.texStorage2D(n.TEXTURE_2D,1,P,J.width,J.height):e.texImage2D(n.TEXTURE_2D,0,P,J.width,J.height,0,ot,St,null));else if(_.isDataTexture)if(nt.length>0){rt&&ut&&e.texStorage2D(n.TEXTURE_2D,Ot,P,nt[0].width,nt[0].height);for(let st=0,Yt=nt.length;st<Yt;st++)j=nt[st],rt?dt&&e.texSubImage2D(n.TEXTURE_2D,st,0,0,j.width,j.height,ot,St,j.data):e.texImage2D(n.TEXTURE_2D,st,P,j.width,j.height,0,ot,St,j.data);_.generateMipmaps=!1}else rt?(ut&&e.texStorage2D(n.TEXTURE_2D,Ot,P,J.width,J.height),dt&&ei(_,J,ot,St)):e.texImage2D(n.TEXTURE_2D,0,P,J.width,J.height,0,ot,St,J.data);else if(_.isCompressedTexture)if(_.isCompressedArrayTexture){rt&&ut&&e.texStorage3D(n.TEXTURE_2D_ARRAY,Ot,P,nt[0].width,nt[0].height,J.depth);for(let st=0,Yt=nt.length;st<Yt;st++)if(j=nt[st],_.format!==dn)if(ot!==null)if(rt){if(dt)if(_.layerUpdates.size>0){let Ct=Rh(j.width,j.height,_.format,_.type);for(let pt of _.layerUpdates){let $t=j.data.subarray(pt*Ct/j.data.BYTES_PER_ELEMENT,(pt+1)*Ct/j.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,st,0,0,pt,j.width,j.height,1,ot,$t)}}else e.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,st,0,0,0,j.width,j.height,J.depth,ot,j.data)}else e.compressedTexImage3D(n.TEXTURE_2D_ARRAY,st,P,j.width,j.height,J.depth,0,j.data,0,0);else Gt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else rt?dt&&e.texSubImage3D(n.TEXTURE_2D_ARRAY,st,0,0,0,j.width,j.height,J.depth,ot,St,j.data):e.texImage3D(n.TEXTURE_2D_ARRAY,st,P,j.width,j.height,J.depth,0,ot,St,j.data);_.layerUpdates.size>0&&_.clearLayerUpdates()}else{rt&&ut&&e.texStorage2D(n.TEXTURE_2D,Ot,P,nt[0].width,nt[0].height);for(let st=0,Yt=nt.length;st<Yt;st++)j=nt[st],_.format!==dn?ot!==null?rt?dt&&e.compressedTexSubImage2D(n.TEXTURE_2D,st,0,0,j.width,j.height,ot,j.data):e.compressedTexImage2D(n.TEXTURE_2D,st,P,j.width,j.height,0,j.data):Gt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):rt?dt&&e.texSubImage2D(n.TEXTURE_2D,st,0,0,j.width,j.height,ot,St,j.data):e.texImage2D(n.TEXTURE_2D,st,P,j.width,j.height,0,ot,St,j.data)}else if(_.isDataArrayTexture)if(rt){if(ut&&e.texStorage3D(n.TEXTURE_2D_ARRAY,Ot,P,J.width,J.height,J.depth),dt)if(_.layerUpdates.size>0){let st=Rh(J.width,J.height,_.format,_.type);for(let Yt of _.layerUpdates){let Ct=J.data.subarray(Yt*st/J.data.BYTES_PER_ELEMENT,(Yt+1)*st/J.data.BYTES_PER_ELEMENT);e.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,Yt,J.width,J.height,1,ot,St,Ct)}_.clearLayerUpdates()}else e.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,0,J.width,J.height,J.depth,ot,St,J.data)}else e.texImage3D(n.TEXTURE_2D_ARRAY,0,P,J.width,J.height,J.depth,0,ot,St,J.data);else if(_.isData3DTexture)rt?(ut&&e.texStorage3D(n.TEXTURE_3D,Ot,P,J.width,J.height,J.depth),dt&&e.texSubImage3D(n.TEXTURE_3D,0,0,0,0,J.width,J.height,J.depth,ot,St,J.data)):e.texImage3D(n.TEXTURE_3D,0,P,J.width,J.height,J.depth,0,ot,St,J.data);else if(_.isFramebufferTexture){if(ut)if(rt)e.texStorage2D(n.TEXTURE_2D,Ot,P,J.width,J.height);else{let st=J.width,Yt=J.height;for(let Ct=0;Ct<Ot;Ct++)e.texImage2D(n.TEXTURE_2D,Ct,P,st,Yt,0,ot,St,null),st>>=1,Yt>>=1}}else if(_.isHTMLTexture){if(typeof n.texElementSubImage2D=="function"){let st=n.canvas;if(st.getAttribute("content")!=="drawable"&&st.setAttribute("content","drawable"),J.hasAttribute("drawable")||J.setAttribute("drawable",""),J.parentNode!==st){st.appendChild(J),f.add(_),st.onpaint=$t=>{let Be=$t.changedElements;for(let sn of f)Be.includes(sn.image)&&(sn.needsUpdate=!0)},st.requestPaint();return}let Yt;try{Yt=st.getElementImageDefaultSize(J)}catch($t){if($t.name!=="InvalidStateError")throw $t;st.requestPaint();return}let Ct=Math.ceil(Yt.width),pt=Math.ceil(Yt.height);if(Ct===0||pt===0)return;(ut||R.__width!==Ct||R.__height!==pt)&&(e.texImage2D(n.TEXTURE_2D,0,n.RGBA8,Ct,pt,0,n.RGBA,n.UNSIGNED_BYTE,null),R.__width=Ct,R.__height=pt),n.texElementSubImage2D(n.TEXTURE_2D,0,0,0,J,{width:Ct,height:pt}),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_MIN_FILTER,n.LINEAR),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_WRAP_S,n.CLAMP_TO_EDGE),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_WRAP_T,n.CLAMP_TO_EDGE)}}else if(nt.length>0){if(rt&&ut){let st=Wt(nt[0]);e.texStorage2D(n.TEXTURE_2D,Ot,P,st.width,st.height)}for(let st=0,Yt=nt.length;st<Yt;st++)j=nt[st],rt?dt&&e.texSubImage2D(n.TEXTURE_2D,st,0,0,ot,St,j):e.texImage2D(n.TEXTURE_2D,st,P,ot,St,j);_.generateMipmaps=!1}else if(rt){if(ut){let st=Wt(J);e.texStorage2D(n.TEXTURE_2D,Ot,P,st.width,st.height)}dt&&e.texSubImage2D(n.TEXTURE_2D,0,0,0,ot,St,J)}else e.texImage2D(n.TEXTURE_2D,0,P,ot,St,J);A(_)&&_.mipmapsAutoUpdate===!0&&S(it),ct.__version=at.version,_.onUpdate&&_.onUpdate(_)}R.__version=_.version}function Wi(R,_,z){if(_.image.length!==6)return;let it=Ee(R,_),Q=_.source;e.bindTexture(n.TEXTURE_CUBE_MAP,R.__webglTexture,n.TEXTURE0+z);let at=i.get(Q);if(Q.version!==at.__version||it===!0){e.activeTexture(n.TEXTURE0+z);let ct=ae.getPrimaries(ae.workingColorSpace),Y=_.colorSpace===fi?null:ae.getPrimaries(_.colorSpace),J=_.colorSpace===fi||ct===Y?n.NONE:n.BROWSER_DEFAULT_WEBGL;e.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,_.flipY),e.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,_.premultiplyAlpha),e.pixelStorei(n.UNPACK_ALIGNMENT,_.unpackAlignment),e.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,J);let ot=_.isCompressedTexture||_.image[0].isCompressedTexture,St=_.image[0]&&_.image[0].isDataTexture,P=[];for(let pt=0;pt<6;pt++)!ot&&!St?P[pt]=x(_.image[pt],!0,s.maxCubemapSize):P[pt]=St?_.image[pt].image:_.image[pt],P[pt]=Ut(_,P[pt]);let j=P[0],nt=r.convert(_.format,_.colorSpace),rt=r.convert(_.type),ut=T(_.internalFormat,nt,rt,_.normalized,_.colorSpace),dt=_.isVideoTexture!==!0,Ot=at.__version===void 0||it===!0,st=Q.dataReady,Yt=w(_,j);de(n.TEXTURE_CUBE_MAP,_);let Ct;if(_.isDepthTexture){if(ut=b(_.format===Fn,_.type),Ot)if(dt)e.texStorage2D(n.TEXTURE_CUBE_MAP,1,ut,j.width,j.height);else for(let pt=0;pt<6;pt++)e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+pt,0,ut,j.width,j.height,0,nt,rt,null)}else if(ot){dt&&Ot&&e.texStorage2D(n.TEXTURE_CUBE_MAP,Yt,ut,j.width,j.height);for(let pt=0;pt<6;pt++){Ct=P[pt].mipmaps;for(let $t=0;$t<Ct.length;$t++){let Be=Ct[$t];_.format!==dn?nt!==null?dt?st&&e.compressedTexSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+pt,$t,0,0,Be.width,Be.height,nt,Be.data):e.compressedTexImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+pt,$t,ut,Be.width,Be.height,0,Be.data):Gt("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):dt?st&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+pt,$t,0,0,Be.width,Be.height,nt,rt,Be.data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+pt,$t,ut,Be.width,Be.height,0,nt,rt,Be.data)}}}else{if(Ct=_.mipmaps,dt&&Ot){Ct.length>0&&Yt++;let pt=Wt(P[0]);e.texStorage2D(n.TEXTURE_CUBE_MAP,Yt,ut,pt.width,pt.height)}for(let pt=0;pt<6;pt++)if(St){dt?st&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+pt,0,0,0,P[pt].width,P[pt].height,nt,rt,P[pt].data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+pt,0,ut,P[pt].width,P[pt].height,0,nt,rt,P[pt].data);for(let $t=0;$t<Ct.length;$t++){let sn=Ct[$t].image[pt].image;dt?st&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+pt,$t+1,0,0,sn.width,sn.height,nt,rt,sn.data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+pt,$t+1,ut,sn.width,sn.height,0,nt,rt,sn.data)}}else{dt?st&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+pt,0,0,0,nt,rt,P[pt]):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+pt,0,ut,nt,rt,P[pt]);for(let $t=0;$t<Ct.length;$t++){let Be=Ct[$t];dt?st&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+pt,$t+1,0,0,nt,rt,Be.image[pt]):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+pt,$t+1,ut,nt,rt,Be.image[pt])}}}A(_)&&_.mipmapsAutoUpdate===!0&&S(n.TEXTURE_CUBE_MAP),at.__version=Q.version,_.onUpdate&&_.onUpdate(_)}R.__version=_.version}function Ae(R,_,z,it,Q,at){let ct=r.convert(z.format,z.colorSpace),Y=r.convert(z.type),J=T(z.internalFormat,ct,Y,z.normalized,z.colorSpace),ot=i.get(_),St=i.get(z);if(St.__renderTarget=_,!ot.__hasExternalTextures){let P=Math.max(1,_.width>>at),j=Math.max(1,_.height>>at);Q===n.TEXTURE_3D||Q===n.TEXTURE_2D_ARRAY?e.texImage3D(Q,at,J,P,j,_.depth,0,ct,Y,null):e.texImage2D(Q,at,J,P,j,0,ct,Y,null)}e.bindFramebuffer(n.FRAMEBUFFER,R),lt(_)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,it,Q,St.__webglTexture,0,Ce(_)):(Q===n.TEXTURE_2D||Q>=n.TEXTURE_CUBE_MAP_POSITIVE_X&&Q<=n.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&n.framebufferTexture2D(n.FRAMEBUFFER,it,Q,St.__webglTexture,at),e.bindFramebuffer(n.FRAMEBUFFER,null)}function nn(R,_,z){if(n.bindRenderbuffer(n.RENDERBUFFER,R),_.depthBuffer){let it=_.depthTexture,Q=it&&it.isDepthTexture?it.type:null,at=b(_.stencilBuffer,Q),ct=_.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;lt(_)?o.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,Ce(_),at,_.width,_.height):z?n.renderbufferStorageMultisample(n.RENDERBUFFER,Ce(_),at,_.width,_.height):n.renderbufferStorage(n.RENDERBUFFER,at,_.width,_.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,ct,n.RENDERBUFFER,R)}else{let it=_.textures;for(let Q=0;Q<it.length;Q++){let at=it[Q],ct=r.convert(at.format,at.colorSpace),Y=r.convert(at.type),J=T(at.internalFormat,ct,Y,at.normalized,at.colorSpace);lt(_)?o.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,Ce(_),J,_.width,_.height):z?n.renderbufferStorageMultisample(n.RENDERBUFFER,Ce(_),J,_.width,_.height):n.renderbufferStorage(n.RENDERBUFFER,J,_.width,_.height)}}n.bindRenderbuffer(n.RENDERBUFFER,null)}function ii(R,_,z){let it=_.isWebGLCubeRenderTarget===!0;if(e.bindFramebuffer(n.FRAMEBUFFER,R),!(_.depthTexture&&_.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let Q=i.get(_.depthTexture);Q.__renderTarget=_;let at=it?_.depthTexture.image[0]:_.depthTexture.image;(!Q.__webglTexture||at.width!==_.width||at.height!==_.height)&&(at.width=_.width,at.height=_.height,_.depthTexture.needsUpdate=!0),it?bt(_.depthTexture,0):gt(_.depthTexture,0);let ct=Q.__webglTexture,Y=Ce(_),J=it?n.TEXTURE_CUBE_MAP_POSITIVE_X+z:n.TEXTURE_2D,ot=_.depthTexture.format===Fn?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;if(_.depthTexture.format===An)lt(_)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,ot,J,ct,0,Y):n.framebufferTexture2D(n.FRAMEBUFFER,ot,J,ct,0);else if(_.depthTexture.format===Fn)lt(_)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,ot,J,ct,0,Y):n.framebufferTexture2D(n.FRAMEBUFFER,ot,J,ct,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function Ci(R){let _=i.get(R),z=R.isWebGLCubeRenderTarget===!0;if(_.__boundDepthTexture!==R.depthTexture){let it=R.depthTexture;if(_.__depthDisposeCallback&&_.__depthDisposeCallback(),it){let Q=()=>{delete _.__boundDepthTexture,delete _.__depthDisposeCallback,it.removeEventListener("dispose",Q)};it.addEventListener("dispose",Q),_.__depthDisposeCallback=Q}_.__boundDepthTexture=it}if(R.depthTexture&&!_.__autoAllocateDepthBuffer)if(z)for(let it=0;it<6;it++)ii(_.__webglFramebuffer[it],R,it);else R.texture.mipmaps.length>0?ii(_.__webglFramebuffer[0],R,0):ii(_.__webglFramebuffer,R,0);else if(z){_.__webglDepthbuffer=[];for(let it=0;it<6;it++)if(e.bindFramebuffer(n.FRAMEBUFFER,_.__webglFramebuffer[it]),_.__webglDepthbuffer[it]===void 0)_.__webglDepthbuffer[it]=n.createRenderbuffer(),nn(_.__webglDepthbuffer[it],R,!1);else{let Q=R.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,at=_.__webglDepthbuffer[it];n.bindRenderbuffer(n.RENDERBUFFER,at),n.framebufferRenderbuffer(n.FRAMEBUFFER,Q,n.RENDERBUFFER,at)}}else if(R.texture.mipmaps.length>0?e.bindFramebuffer(n.FRAMEBUFFER,_.__webglFramebuffer[0]):e.bindFramebuffer(n.FRAMEBUFFER,_.__webglFramebuffer),_.__webglDepthbuffer===void 0)_.__webglDepthbuffer=n.createRenderbuffer(),nn(_.__webglDepthbuffer,R,!1);else{let Q=R.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,at=_.__webglDepthbuffer;n.bindRenderbuffer(n.RENDERBUFFER,at),n.framebufferRenderbuffer(n.FRAMEBUFFER,Q,n.RENDERBUFFER,at)}e.bindFramebuffer(n.FRAMEBUFFER,null)}function qi(R,_,z){let it=i.get(R);_!==void 0&&Ae(it.__webglFramebuffer,R,R.texture,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,0),z!==void 0&&Ci(R)}function Xi(R){let _=R.texture,z=i.get(R),it=i.get(_);R.addEventListener("dispose",O),L(R);let Q=R.textures,at=R.isWebGLCubeRenderTarget===!0,ct=Q.length>1;if(ct||(it.__webglTexture===void 0&&(it.__webglTexture=n.createTexture()),it.__version=_.version,a.memory.textures++),at){z.__webglFramebuffer=[];for(let Y=0;Y<6;Y++)if(_.mipmaps.length>0){z.__webglFramebuffer[Y]=[];for(let J=0;J<_.mipmaps.length;J++)z.__webglFramebuffer[Y][J]=n.createFramebuffer()}else z.__webglFramebuffer[Y]=n.createFramebuffer()}else{if(_.mipmaps.length>0){z.__webglFramebuffer=[];for(let Y=0;Y<_.mipmaps.length;Y++)z.__webglFramebuffer[Y]=n.createFramebuffer()}else z.__webglFramebuffer=n.createFramebuffer();if(ct)for(let Y=0,J=Q.length;Y<J;Y++){let ot=i.get(Q[Y]);ot.__webglTexture===void 0&&(ot.__webglTexture=n.createTexture(),a.memory.textures++)}if(R.samples>0&&lt(R)===!1){z.__webglMultisampledFramebuffer=n.createFramebuffer(),z.__webglColorRenderbuffer=[],e.bindFramebuffer(n.FRAMEBUFFER,z.__webglMultisampledFramebuffer);for(let Y=0;Y<Q.length;Y++){let J=Q[Y];z.__webglColorRenderbuffer[Y]=n.createRenderbuffer(),n.bindRenderbuffer(n.RENDERBUFFER,z.__webglColorRenderbuffer[Y]);let ot=r.convert(J.format,J.colorSpace),St=r.convert(J.type),P=T(J.internalFormat,ot,St,J.normalized,J.colorSpace,R.isXRRenderTarget===!0),j=Ce(R);n.renderbufferStorageMultisample(n.RENDERBUFFER,j,P,R.width,R.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+Y,n.RENDERBUFFER,z.__webglColorRenderbuffer[Y])}n.bindRenderbuffer(n.RENDERBUFFER,null),R.depthBuffer&&(z.__webglDepthRenderbuffer=n.createRenderbuffer(),nn(z.__webglDepthRenderbuffer,R,!0)),e.bindFramebuffer(n.FRAMEBUFFER,null)}}if(at){e.bindTexture(n.TEXTURE_CUBE_MAP,it.__webglTexture),de(n.TEXTURE_CUBE_MAP,_);for(let Y=0;Y<6;Y++)if(_.mipmaps.length>0)for(let J=0;J<_.mipmaps.length;J++)Ae(z.__webglFramebuffer[Y][J],R,_,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+Y,J);else Ae(z.__webglFramebuffer[Y],R,_,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+Y,0);A(_)?S(n.TEXTURE_CUBE_MAP):_.mipmaps.length>0&&n.texParameteri(n.TEXTURE_CUBE_MAP,n.TEXTURE_MAX_LEVEL,_.mipmaps.length-1),e.unbindTexture()}else if(ct){for(let Y=0,J=Q.length;Y<J;Y++){let ot=Q[Y],St=i.get(ot),P=n.TEXTURE_2D;(R.isWebGL3DRenderTarget||R.isWebGLArrayRenderTarget)&&(P=R.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),e.bindTexture(P,St.__webglTexture),de(P,ot),Ae(z.__webglFramebuffer,R,ot,n.COLOR_ATTACHMENT0+Y,P,0),A(ot)&&S(P)}e.unbindTexture()}else{let Y=n.TEXTURE_2D;if((R.isWebGL3DRenderTarget||R.isWebGLArrayRenderTarget)&&(Y=R.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),e.bindTexture(Y,it.__webglTexture),de(Y,_),_.mipmaps.length>0)for(let J=0;J<_.mipmaps.length;J++)Ae(z.__webglFramebuffer[J],R,_,n.COLOR_ATTACHMENT0,Y,J);else Ae(z.__webglFramebuffer,R,_,n.COLOR_ATTACHMENT0,Y,0);A(_)?S(Y):_.mipmaps.length>0&&n.texParameteri(Y,n.TEXTURE_MAX_LEVEL,_.mipmaps.length-1),e.unbindTexture()}R.depthBuffer&&Ci(R)}function F(R){let _=R.textures;for(let z=0,it=_.length;z<it;z++){let Q=_[z];if(A(Q)&&Q.mipmapsAutoUpdate===!0){let at=E(R),ct=i.get(Q).__webglTexture;e.bindTexture(at,ct),S(at),e.unbindTexture()}}}let ji=[];function Re(R){if(R.samples>0){if(lt(R)===!1){let _=R.textures,z=R.width,it=R.height,Q=n.COLOR_BUFFER_BIT,at=R.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,ct=i.get(R),Y=_.length>1;if(Y)for(let ot=0;ot<_.length;ot++)e.bindFramebuffer(n.FRAMEBUFFER,ct.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+ot,n.RENDERBUFFER,null),e.bindFramebuffer(n.FRAMEBUFFER,ct.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+ot,n.TEXTURE_2D,null,0);e.bindFramebuffer(n.READ_FRAMEBUFFER,ct.__webglMultisampledFramebuffer),R.texture.mipmaps.length>0?e.bindFramebuffer(n.DRAW_FRAMEBUFFER,ct.__webglFramebuffer[0]):e.bindFramebuffer(n.DRAW_FRAMEBUFFER,ct.__webglFramebuffer);for(let ot=0;ot<_.length;ot++){if(R.resolveDepthBuffer&&(R.depthBuffer&&(Q|=n.DEPTH_BUFFER_BIT),R.stencilBuffer&&R.resolveStencilBuffer&&(Q|=n.STENCIL_BUFFER_BIT)),Y){n.framebufferRenderbuffer(n.READ_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.RENDERBUFFER,ct.__webglColorRenderbuffer[ot]);let St=i.get(_[ot]).__webglTexture;n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,St,0)}n.blitFramebuffer(0,0,z,it,0,0,z,it,Q,n.NEAREST),l===!0&&(ji.length=0,ji.push(n.COLOR_ATTACHMENT0+ot),R.depthBuffer&&R.storeMultisampledDepthBuffer===!1&&ji.push(at),n.invalidateFramebuffer(n.READ_FRAMEBUFFER,ji))}if(e.bindFramebuffer(n.READ_FRAMEBUFFER,null),e.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),Y)for(let ot=0;ot<_.length;ot++){e.bindFramebuffer(n.FRAMEBUFFER,ct.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+ot,n.RENDERBUFFER,ct.__webglColorRenderbuffer[ot]);let St=i.get(_[ot]).__webglTexture;e.bindFramebuffer(n.FRAMEBUFFER,ct.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+ot,n.TEXTURE_2D,St,0)}e.bindFramebuffer(n.DRAW_FRAMEBUFFER,ct.__webglMultisampledFramebuffer)}else if(R.depthBuffer&&R.storeMultisampledDepthBuffer===!1&&l){let _=R.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,[_])}}}function Ce(R){return Math.min(s.maxSamples,R.samples)}function lt(R){let _=i.get(R);return R.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&_.__useRenderToTexture!==!1}function He(R){let _=a.render.frame;h.get(R)!==_&&(h.set(R,_),R.update())}function Ut(R,_){let z=R.colorSpace,it=R.format,Q=R.type;return R.isCompressedTexture===!0||R.isVideoTexture===!0||z!==Kn&&z!==fi&&(ae.getTransfer(z)===ue?(it!==dn||Q!==Fi)&&Gt("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):zt("WebGLTextures: Unsupported texture color space:",z)),_}function Wt(R){return typeof HTMLImageElement<"u"&&R instanceof HTMLImageElement?(c.width=R.naturalWidth||R.width,c.height=R.naturalHeight||R.height):typeof VideoFrame<"u"&&R instanceof VideoFrame?(c.width=R.displayWidth,c.height=R.displayHeight):(c.width=R.width,c.height=R.height),c}this.allocateTextureUnit=ne,this.resetTextureUnits=et,this.getTextureUnits=xt,this.setTextureUnits=Mt,this.setTexture2D=gt,this.setTexture2DArray=wt,this.setTexture3D=Nt,this.setTextureCube=bt,this.rebindTextures=qi,this.setupRenderTarget=Xi,this.updateRenderTargetMipmap=F,this.updateMultisampleRenderTarget=Re,this.setupDepthRenderbuffer=Ci,this.setupFrameBufferTexture=Ae,this.useMultisampledRTT=lt,this.dispose=V}function Vv(n,t){function e(i,s=fi){let r,a=ae.getTransfer(s);if(i===Fi)return n.UNSIGNED_BYTE;if(i===Qo)return n.UNSIGNED_SHORT_4_4_4_4;if(i===tl)return n.UNSIGNED_SHORT_5_5_5_1;if(i===gh)return n.UNSIGNED_INT_5_9_9_9_REV;if(i===bh)return n.UNSIGNED_INT_10F_11F_11F_REV;if(i===ph)return n.BYTE;if(i===mh)return n.SHORT;if(i===vr)return n.UNSIGNED_SHORT;if(i===$o)return n.INT;if(i===ki)return n.UNSIGNED_INT;if(i===Ui)return n.FLOAT;if(i===un)return n.HALF_FLOAT;if(i===vh)return n.ALPHA;if(i===xh)return n.RGB;if(i===dn)return n.RGBA;if(i===An)return n.DEPTH_COMPONENT;if(i===Fn)return n.DEPTH_STENCIL;if(i===el)return n.RED;if(i===il)return n.RED_INTEGER;if(i===hs)return n.RG;if(i===nl)return n.RG_INTEGER;if(i===sl)return n.RGBA_INTEGER;if(i===pa||i===ma||i===ga||i===ba)if(a===ue)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(i===pa)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===ma)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===ga)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===ba)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(i===pa)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===ma)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===ga)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===ba)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===rl||i===al||i===ol||i===ll)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(i===rl)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===al)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===ol)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===ll)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===cl||i===hl||i===fl||i===ul||i===dl||i===va||i===pl)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(i===cl||i===hl)return a===ue?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(i===fl)return a===ue?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(i===ul)return r.COMPRESSED_R11_EAC;if(i===dl)return r.COMPRESSED_SIGNED_R11_EAC;if(i===va)return r.COMPRESSED_RG11_EAC;if(i===pl)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(i===ml||i===gl||i===bl||i===vl||i===xl||i===_l||i===yl||i===Ml||i===Sl||i===wl||i===Tl||i===El||i===Al||i===Rl)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(i===ml)return a===ue?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===gl)return a===ue?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===bl)return a===ue?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===vl)return a===ue?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===xl)return a===ue?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===_l)return a===ue?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===yl)return a===ue?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===Ml)return a===ue?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===Sl)return a===ue?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===wl)return a===ue?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===Tl)return a===ue?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===El)return a===ue?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===Al)return a===ue?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===Rl)return a===ue?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===Cl||i===Pl||i===Il)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(i===Cl)return a===ue?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===Pl)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===Il)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===Ll||i===Dl||i===xa||i===Nl)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(i===Ll)return r.COMPRESSED_RED_RGTC1_EXT;if(i===Dl)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===xa)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===Nl)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===Fs?n.UNSIGNED_INT_24_8:n[i]!==void 0?n[i]:null}return{convert:e}}var Wv=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,qv=`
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

}`,Vh=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e){if(this.texture===null){let i=new ra(t.texture);(t.depthNear!==e.depthNear||t.depthFar!==e.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=i}}getMesh(t){if(this.texture!==null&&this.mesh===null){let e=t.cameras[0].viewport,i=new We({vertexShader:Wv,fragmentShader:qv,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new Fe(new Ls(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Wh=class extends Rn{constructor(t,e){super();let i=this,s=null,r=1,a=null,o="local-floor",l=1,c=null,h=null,f=null,u=null,d=null,m=null,v=typeof XRWebGLBinding<"u",p=new Vh,g={},x=e.getContextAttributes(),A=null,S=null,E=[],T=[],b=new Qt,w=null,L=null,C=new bi;C.viewport=new le;let k=new bi;k.viewport=new le;let O=[C,k],D=new Ko,G=null,V=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(Z){let gt=E[Z];return gt===void 0&&(gt=new ur,E[Z]=gt),gt.getTargetRaySpace()},this.getControllerGrip=function(Z){let gt=E[Z];return gt===void 0&&(gt=new ur,E[Z]=gt),gt.getGripSpace()},this.getHand=function(Z){let gt=E[Z];return gt===void 0&&(gt=new ur,E[Z]=gt),gt.getHandSpace()};function $(Z){let gt=T.indexOf(Z.inputSource);if(gt===-1)return;let wt=E[gt];wt!==void 0&&(wt.update(Z.inputSource,Z.frame,c||a),wt.dispatchEvent({type:Z.type,data:Z.inputSource}))}function q(){s.removeEventListener("select",$),s.removeEventListener("selectstart",$),s.removeEventListener("selectend",$),s.removeEventListener("squeeze",$),s.removeEventListener("squeezestart",$),s.removeEventListener("squeezeend",$),s.removeEventListener("end",q),s.removeEventListener("inputsourceschange",tt);for(let Z=0;Z<E.length;Z++){let gt=T[Z];gt!==null&&(T[Z]=null,E[Z].disconnect(gt))}G=null,V=null,p.reset();for(let Z in g)delete g[Z];if(t.setRenderTarget(A),d=null,u=null,f=null,s=null,S=null,ne.stop(),i.isPresenting=!1,t.setPixelRatio(w),t.setSize(b.width,b.height,!1),L!==null){let Z=L.camera;Z.fov=L.fov,Z.zoom=L.zoom,Z.updateProjectionMatrix(),L=null}i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(Z){r=Z,i.isPresenting===!0&&Gt("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(Z){o=Z,i.isPresenting===!0&&Gt("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(Z){c=Z},this.getBaseLayer=function(){return u!==null?u:d},this.getBinding=function(){return f===null&&v&&(f=new XRWebGLBinding(s,e)),f},this.getFrame=function(){return m},this.getSession=function(){return s},this.setSession=async function(Z){if(s=Z,s!==null){if(A=t.getRenderTarget(),s.addEventListener("select",$),s.addEventListener("selectstart",$),s.addEventListener("selectend",$),s.addEventListener("squeeze",$),s.addEventListener("squeezestart",$),s.addEventListener("squeezeend",$),s.addEventListener("end",q),s.addEventListener("inputsourceschange",tt),x.xrCompatible!==!0&&await e.makeXRCompatible(),w=t.getPixelRatio(),t.getSize(b),v&&"createProjectionLayer"in XRWebGLBinding.prototype){let wt=null,Nt=null,bt=null;x.depth&&(bt=x.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,wt=x.stencil?Fn:An,Nt=x.stencil?Fs:ki);let jt={colorFormat:e.RGBA8,depthFormat:bt,scaleFactor:r};f=this.getBinding(),u=f.createProjectionLayer(jt),s.updateRenderState({layers:[u]}),t.setPixelRatio(1),t.setSize(u.textureWidth,u.textureHeight,!1),S=new _i(u.textureWidth,u.textureHeight,{format:dn,type:Fi,depthTexture:new fn(u.textureWidth,u.textureHeight,Nt,void 0,void 0,void 0,void 0,void 0,void 0,wt),stencilBuffer:x.stencil,colorSpace:t.outputColorSpace,samples:x.antialias?4:0,resolveDepthBuffer:u.ignoreDepthValues===!1,resolveStencilBuffer:u.ignoreDepthValues===!1,storeMultisampledDepthBuffer:u.ignoreDepthValues===!1,storeMultisampledStencilBuffer:u.ignoreDepthValues===!1})}else{let wt={antialias:x.antialias,alpha:!0,depth:x.depth,stencil:x.stencil,framebufferScaleFactor:r};d=new XRWebGLLayer(s,e,wt),s.updateRenderState({baseLayer:d}),t.setPixelRatio(1),t.setSize(d.framebufferWidth,d.framebufferHeight,!1),S=new _i(d.framebufferWidth,d.framebufferHeight,{format:dn,type:Fi,colorSpace:t.outputColorSpace,stencilBuffer:x.stencil,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1,storeMultisampledDepthBuffer:d.ignoreDepthValues===!1,storeMultisampledStencilBuffer:d.ignoreDepthValues===!1})}S.isXRRenderTarget=!0,this.setFoveation(l),c=null,a=await s.requestReferenceSpace(o),ne.setContext(s),ne.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return p.getDepthTexture()};function tt(Z){for(let gt=0;gt<Z.removed.length;gt++){let wt=Z.removed[gt],Nt=T.indexOf(wt);Nt>=0&&(T[Nt]=null,E[Nt].disconnect(wt))}for(let gt=0;gt<Z.added.length;gt++){let wt=Z.added[gt],Nt=T.indexOf(wt);if(Nt===-1){for(let jt=0;jt<E.length;jt++)if(jt>=T.length){T.push(wt),Nt=jt;break}else if(T[jt]===null){T[jt]=wt,Nt=jt;break}if(Nt===-1)break}let bt=E[Nt];bt&&bt.connect(wt)}}function X(Z,gt){gt===null?Z.matrixWorld.copy(Z.matrix):Z.matrixWorld.multiplyMatrices(gt.matrixWorld,Z.matrix),Z.matrixWorldInverse.copy(Z.matrixWorld).invert()}this.updateCamera=function(Z){if(s===null)return;let gt=Z.near,wt=Z.far;p.texture!==null&&(p.depthNear>0&&(gt=p.depthNear),p.depthFar>0&&(wt=p.depthFar)),D.near=k.near=C.near=gt,D.far=k.far=C.far=wt,(G!==D.near||V!==D.far)&&(s.updateRenderState({depthNear:D.near,depthFar:D.far}),G=D.near,V=D.far),D.layers.mask=Z.layers.mask|6,C.layers.mask=D.layers.mask&-5,k.layers.mask=D.layers.mask&-3;let Nt=Z.parent,bt=D.cameras;X(D,Nt);for(let jt=0;jt<bt.length;jt++)X(bt[jt],Nt);D.projectionMatrix.copy(C.projectionMatrix),D.projectionMatrixInverse.copy(C.projectionMatrixInverse),L===null&&Z.isPerspectiveCamera&&(L={camera:Z,fov:Z.fov,zoom:Z.zoom}),et(Z,D,Nt)};function et(Z,gt,wt){wt===null?Z.matrix.copy(gt.matrixWorld):(Z.matrix.copy(wt.matrixWorld),Z.matrix.invert(),Z.matrix.multiply(gt.matrixWorld)),Z.matrix.decompose(Z.position,Z.quaternion,Z.scale),Z.updateMatrixWorld(!0),Z.projectionMatrix.copy(gt.projectionMatrix),Z.projectionMatrixInverse.copy(gt.projectionMatrixInverse),Z.isPerspectiveCamera&&(Z.fov=Ro*2*Math.atan(1/Z.projectionMatrix.elements[5]),Z.zoom=1)}this.getCamera=function(){return D},this.getFoveation=function(){if(!(u===null&&d===null))return l},this.setFoveation=function(Z){l=Z,u!==null&&(u.fixedFoveation=Z),d!==null&&d.fixedFoveation!==void 0&&(d.fixedFoveation=Z)},this.hasDepthSensing=function(){return p.texture!==null},this.getDepthSensingMesh=function(){return p.getMesh(D)},this.getCameraTexture=function(Z){return g[Z]};let xt=null;function Mt(Z,gt){if(h=gt.getViewerPose(c||a),m=gt,h!==null){let wt=h.views;d!==null&&(t.setRenderTargetFramebuffer(S,d.framebuffer),t.setRenderTarget(S));let Nt=!1;wt.length!==D.cameras.length&&(D.cameras.length=0,Nt=!0);for(let kt=0;kt<wt.length;kt++){let de=wt[kt],Ee=null;if(d!==null)Ee=d.getViewport(de);else{let ei=f.getViewSubImage(u,de);Ee=ei.viewport,kt===0&&(t.setRenderTargetTextures(S,ei.colorTexture,ei.depthStencilTexture),t.setRenderTarget(S))}let se=O[kt];se===void 0&&(se=new bi,se.layers.enable(kt),se.viewport=new le,O[kt]=se),se.matrix.fromArray(de.transform.matrix),se.matrix.decompose(se.position,se.quaternion,se.scale),se.projectionMatrix.fromArray(de.projectionMatrix),se.projectionMatrixInverse.copy(se.projectionMatrix).invert(),se.viewport.set(Ee.x,Ee.y,Ee.width,Ee.height),kt===0&&(D.matrix.copy(se.matrix),D.matrix.decompose(D.position,D.quaternion,D.scale)),Nt===!0&&D.cameras.push(se)}let bt=s.enabledFeatures;if(bt&&bt.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&v){f=i.getBinding();let kt=f.getDepthInformation(wt[0]);kt&&kt.isValid&&kt.texture&&p.init(kt,s.renderState)}if(bt&&bt.includes("camera-access")&&v){t.state.unbindTexture(),f=i.getBinding();for(let kt=0;kt<wt.length;kt++){let de=wt[kt].camera;if(de){let Ee=g[de];Ee||(Ee=new ra,g[de]=Ee);let se=f.getCameraImage(de);Ee.sourceTexture=se}}}}for(let wt=0;wt<E.length;wt++){let Nt=T[wt],bt=E[wt];Nt!==null&&bt!==void 0&&bt.update(Nt,gt,c||a)}xt&&xt(Z,gt),gt.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:gt}),m=null}let ne=new fd;ne.setAnimationLoop(Mt),this.setAnimationLoop=function(Z){xt=Z},this.dispose=function(){}}},Xv=new Jt,yd=new Ht;yd.set(-1,0,0,0,1,0,0,0,1);function jv(n,t){function e(p,g){p.matrixAutoUpdate===!0&&p.updateMatrix(),g.value.copy(p.matrix)}function i(p,g){g.color.getRGB(p.fogColor.value,Th(n)),g.isFog?(p.fogNear.value=g.near,p.fogFar.value=g.far):g.isFogExp2&&(p.fogDensity.value=g.density)}function s(p,g,x,A,S){g.isNodeMaterial?g.uniformsNeedUpdate=!1:g.isMeshBasicMaterial?r(p,g):g.isMeshLambertMaterial?(r(p,g),g.envMap&&(p.envMapIntensity.value=g.envMapIntensity)):g.isMeshToonMaterial?(r(p,g),f(p,g)):g.isMeshPhongMaterial?(r(p,g),h(p,g),g.envMap&&(p.envMapIntensity.value=g.envMapIntensity)):g.isMeshStandardMaterial?(r(p,g),u(p,g),g.isMeshPhysicalMaterial&&d(p,g,S)):g.isMeshMatcapMaterial?(r(p,g),m(p,g)):g.isMeshDepthMaterial?r(p,g):g.isMeshDistanceMaterial?(r(p,g),v(p,g)):g.isMeshNormalMaterial?r(p,g):g.isLineBasicMaterial?(a(p,g),g.isLineDashedMaterial&&o(p,g)):g.isPointsMaterial?l(p,g,x,A):g.isSpriteMaterial?c(p,g):g.isShadowMaterial?(p.color.value.copy(g.color),p.opacity.value=g.opacity):g.isShaderMaterial&&(g.uniformsNeedUpdate=!1)}function r(p,g){p.opacity.value=g.opacity,g.color&&p.diffuse.value.copy(g.color),g.emissive&&p.emissive.value.copy(g.emissive).multiplyScalar(g.emissiveIntensity),g.map&&(p.map.value=g.map,e(g.map,p.mapTransform)),g.alphaMap&&(p.alphaMap.value=g.alphaMap,e(g.alphaMap,p.alphaMapTransform)),g.bumpMap&&(p.bumpMap.value=g.bumpMap,e(g.bumpMap,p.bumpMapTransform),p.bumpScale.value=g.bumpScale,g.side===$e&&(p.bumpScale.value*=-1)),g.normalMap&&(p.normalMap.value=g.normalMap,e(g.normalMap,p.normalMapTransform),p.normalScale.value.copy(g.normalScale),g.side===$e&&p.normalScale.value.negate()),g.displacementMap&&(p.displacementMap.value=g.displacementMap,e(g.displacementMap,p.displacementMapTransform),p.displacementScale.value=g.displacementScale,p.displacementBias.value=g.displacementBias),g.emissiveMap&&(p.emissiveMap.value=g.emissiveMap,e(g.emissiveMap,p.emissiveMapTransform)),g.specularMap&&(p.specularMap.value=g.specularMap,e(g.specularMap,p.specularMapTransform)),g.alphaTest>0&&(p.alphaTest.value=g.alphaTest);let x=t.get(g),A=x.envMap,S=x.envMapRotation;A&&(p.envMap.value=A,p.envMapRotation.value.setFromMatrix4(Xv.makeRotationFromEuler(S)).transpose(),A.isCubeTexture&&A.isRenderTargetTexture===!1&&p.envMapRotation.value.premultiply(yd),p.reflectivity.value=g.reflectivity,p.ior.value=g.ior,p.refractionRatio.value=g.refractionRatio),g.lightMap&&(p.lightMap.value=g.lightMap,p.lightMapIntensity.value=g.lightMapIntensity,e(g.lightMap,p.lightMapTransform)),g.aoMap&&(p.aoMap.value=g.aoMap,p.aoMapIntensity.value=g.aoMapIntensity,e(g.aoMap,p.aoMapTransform))}function a(p,g){p.diffuse.value.copy(g.color),p.opacity.value=g.opacity,g.map&&(p.map.value=g.map,e(g.map,p.mapTransform))}function o(p,g){p.dashSize.value=g.dashSize,p.totalSize.value=g.dashSize+g.gapSize,p.scale.value=g.scale}function l(p,g,x,A){p.diffuse.value.copy(g.color),p.opacity.value=g.opacity,p.size.value=g.size*x,p.scale.value=A*.5,g.map&&(p.map.value=g.map,e(g.map,p.uvTransform)),g.alphaMap&&(p.alphaMap.value=g.alphaMap,e(g.alphaMap,p.alphaMapTransform)),g.alphaTest>0&&(p.alphaTest.value=g.alphaTest)}function c(p,g){p.diffuse.value.copy(g.color),p.opacity.value=g.opacity,p.rotation.value=g.rotation,g.map&&(p.map.value=g.map,e(g.map,p.mapTransform)),g.alphaMap&&(p.alphaMap.value=g.alphaMap,e(g.alphaMap,p.alphaMapTransform)),g.alphaTest>0&&(p.alphaTest.value=g.alphaTest)}function h(p,g){p.specular.value.copy(g.specular),p.shininess.value=Math.max(g.shininess,1e-4)}function f(p,g){g.gradientMap&&(p.gradientMap.value=g.gradientMap)}function u(p,g){p.metalness.value=g.metalness,g.metalnessMap&&(p.metalnessMap.value=g.metalnessMap,e(g.metalnessMap,p.metalnessMapTransform)),p.roughness.value=g.roughness,g.roughnessMap&&(p.roughnessMap.value=g.roughnessMap,e(g.roughnessMap,p.roughnessMapTransform)),g.envMap&&(p.envMapIntensity.value=g.envMapIntensity)}function d(p,g,x){p.ior.value=g.ior,g.diffuseRoughness>0&&(p.diffuseRoughness.value=g.diffuseRoughness,g.diffuseRoughnessMap&&(p.diffuseRoughnessMap.value=g.diffuseRoughnessMap,e(g.diffuseRoughnessMap,p.diffuseRoughnessMapTransform))),g.sheen>0&&(p.sheenColor.value.copy(g.sheenColor).multiplyScalar(g.sheen),p.sheenRoughness.value=g.sheenRoughness,g.sheenColorMap&&(p.sheenColorMap.value=g.sheenColorMap,e(g.sheenColorMap,p.sheenColorMapTransform)),g.sheenRoughnessMap&&(p.sheenRoughnessMap.value=g.sheenRoughnessMap,e(g.sheenRoughnessMap,p.sheenRoughnessMapTransform))),g.clearcoat>0&&(p.clearcoat.value=g.clearcoat,p.clearcoatRoughness.value=g.clearcoatRoughness,g.clearcoatMap&&(p.clearcoatMap.value=g.clearcoatMap,e(g.clearcoatMap,p.clearcoatMapTransform)),g.clearcoatRoughnessMap&&(p.clearcoatRoughnessMap.value=g.clearcoatRoughnessMap,e(g.clearcoatRoughnessMap,p.clearcoatRoughnessMapTransform)),g.clearcoatNormalMap&&(p.clearcoatNormalMap.value=g.clearcoatNormalMap,e(g.clearcoatNormalMap,p.clearcoatNormalMapTransform),p.clearcoatNormalScale.value.copy(g.clearcoatNormalScale),g.side===$e&&p.clearcoatNormalScale.value.negate())),g.dispersion>0&&(p.dispersion.value=g.dispersion),g.retroreflectivity>0&&(p.retroreflectivity.value=g.retroreflectivity),g.iridescence>0&&(p.iridescence.value=g.iridescence,p.iridescenceIOR.value=g.iridescenceIOR,p.iridescenceThicknessMinimum.value=g.iridescenceThicknessMinimum,p.iridescenceThicknessMaximum.value=g.iridescenceThicknessMaximum,g.iridescenceMap&&(p.iridescenceMap.value=g.iridescenceMap,e(g.iridescenceMap,p.iridescenceMapTransform)),g.iridescenceThicknessMap&&(p.iridescenceThicknessMap.value=g.iridescenceThicknessMap,e(g.iridescenceThicknessMap,p.iridescenceThicknessMapTransform))),g.transmission>0&&(p.transmission.value=g.transmission,p.transmissionSamplerMap.value=x.texture,p.transmissionSamplerSize.value.set(x.width,x.height),g.transmissionMap&&(p.transmissionMap.value=g.transmissionMap,e(g.transmissionMap,p.transmissionMapTransform)),p.thickness.value=g.thickness,g.thicknessMap&&(p.thicknessMap.value=g.thicknessMap,e(g.thicknessMap,p.thicknessMapTransform)),p.attenuationDistance.value=g.attenuationDistance,p.attenuationColor.value.copy(g.attenuationColor)),g.anisotropy>0&&(p.anisotropyVector.value.set(g.anisotropy*Math.cos(g.anisotropyRotation),g.anisotropy*Math.sin(g.anisotropyRotation)),g.anisotropyMap&&(p.anisotropyMap.value=g.anisotropyMap,e(g.anisotropyMap,p.anisotropyMapTransform))),p.specularIntensity.value=g.specularIntensity,p.specularColor.value.copy(g.specularColor),g.specularColorMap&&(p.specularColorMap.value=g.specularColorMap,e(g.specularColorMap,p.specularColorMapTransform)),g.specularIntensityMap&&(p.specularIntensityMap.value=g.specularIntensityMap,e(g.specularIntensityMap,p.specularIntensityMapTransform))}function m(p,g){g.matcap&&(p.matcap.value=g.matcap)}function v(p,g){let x=t.get(g).light;p.referencePosition.value.setFromMatrixPosition(x.matrixWorld),p.nearDistance.value=x.shadow.camera.near,p.farDistance.value=x.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:s}}function Kv(n,t,e,i){let s={},r={};function a(x,A){let S=A.program;i.uniformBlockBinding(x,S,s[x.id])}function o(x,A){let S=s[x.id];S===void 0&&(m(x),S=l(x),s[x.id]=S,x.addEventListener("dispose",p));let E=A.program;i.updateUBOMapping(x,E);let T=t.render.frame;r[x.id]!==T&&(c(x),r[x.id]=T)}function l(x){let A=n.createBuffer(),S=x.__size,E=x.usage;return n.bindBuffer(n.UNIFORM_BUFFER,A),n.bufferData(n.UNIFORM_BUFFER,S,E),n.bindBuffer(n.UNIFORM_BUFFER,null),A}function c(x){let A=s[x.id],S=x.uniforms,E=x.__cache;n.bindBuffer(n.UNIFORM_BUFFER,A);for(let T=0,b=S.length;T<b;T++){let w=S[T];if(Array.isArray(w))for(let L=0,C=w.length;L<C;L++)h(w[L],T,L,E);else h(w,T,0,E)}n.bindBuffer(n.UNIFORM_BUFFER,null)}function h(x,A,S,E){if(u(x,A,S,E)===!0){let T=x.__offset,b=x.value;if(Array.isArray(b)){let w=0;for(let L=0;L<b.length;L++){let C=b[L],k=v(C,!0);f(C,x.__data,w),w+=k.storage/Float32Array.BYTES_PER_ELEMENT}}else f(b,x.__data,0);n.bufferSubData(n.UNIFORM_BUFFER,T,x.__data)}}function f(x,A,S){typeof x=="number"||typeof x=="boolean"?A[S]=x:x.isMatrix3?(A[S]=x.elements[0],A[S+1]=x.elements[1],A[S+2]=x.elements[2],A[S+3]=0,A[S+4]=x.elements[3],A[S+5]=x.elements[4],A[S+6]=x.elements[5],A[S+7]=0,A[S+8]=x.elements[6],A[S+9]=x.elements[7],A[S+10]=x.elements[8],A[S+11]=0):ArrayBuffer.isView(x)?A.set(x.subarray(0,A.length-S),S):x.toArray(A,S)}function u(x,A,S,E){let T=x.value,b=A+"_"+S;if(Array.isArray(T)){E[b]===void 0&&(E[b]=[]);let w=E[b],L=!1;for(let C=0;C<T.length;C++)d(T[C],w,C)===!0&&(L=!0);return L}return d(T,E,b)}function d(x,A,S){if(A[S]===void 0)return typeof x=="number"||typeof x=="boolean"?A[S]=x:ArrayBuffer.isView(x)?A[S]=x.slice():A[S]=x.clone(),!0;{let E=A[S];if(typeof x=="number"||typeof x=="boolean"){if(E!==x)return A[S]=x,!0}else{if(ArrayBuffer.isView(x))return!0;if(E.equals(x)===!1)return E.copy(x),!0}}return!1}function m(x){let A=x.uniforms,S=0,E=16;for(let b=0,w=A.length;b<w;b++){let L=Array.isArray(A[b])?A[b]:[A[b]];for(let C=0,k=L.length;C<k;C++){let O=L[C],D=Array.isArray(O.value)?O.value:[O.value],G=Array.isArray(A[b])||Array.isArray(O.value),V=S;for(let q=0,tt=D.length;q<tt;q++){let X=D[q],et=v(X,G),xt=S%E,Mt=xt%et.boundary,ne=xt+Mt;S+=Mt,ne!==0&&E-ne<et.storage&&(S+=E-ne),q===0&&(V=S),S+=et.storage}let $=O.type==="int"?Int32Array:O.type==="uint"?Uint32Array:Float32Array;O.__data=new $((S-V)/Float32Array.BYTES_PER_ELEMENT),O.__offset=V}}let T=S%E;return T>0&&(S+=E-T),x.__size=S,x.__cache={},this}function v(x,A){let S={boundary:0,storage:0};return typeof x=="number"||typeof x=="boolean"?(S.boundary=4,S.storage=4):x.isVector2?(S.boundary=8,S.storage=8):x.isVector3||x.isColor?(S.boundary=16,S.storage=12):x.isVector4?(S.boundary=16,S.storage=16):x.isMatrix3?(S.boundary=16,S.storage=48):x.isMatrix4?(S.boundary=16,S.storage=64):x.isTexture?Gt("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(x)?(S.boundary=16,S.storage=x.byteLength):Gt("WebGLRenderer: Unsupported uniform value type.",x),A===!0&&(S.boundary=16,S.storage=Math.ceil(S.storage/16)*16),S}function p(x){let A=x.target;A.removeEventListener("dispose",p),n.deleteBuffer(s[A.id]),delete s[A.id],delete r[A.id]}function g(){for(let x in s)n.deleteBuffer(s[x]);s={},r={}}return{bind:a,update:o,dispose:g}}var Yv=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),kn=null;function Jv(){return kn===null&&(kn=new ia(Yv,16,16,hs,un),kn.name="DFG_LUT",kn.minFilter=ni,kn.magFilter=ni,kn.wrapS=wn,kn.wrapT=wn,kn.generateMipmaps=!1,kn.needsUpdate=!0),kn}var Hl=class{constructor(t={}){let{canvas:e=ku(),context:i=null,depth:s=!0,stencil:r=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:f=!1,reversedDepthBuffer:u=!1,outputBufferType:d=Fi}=t;this.isWebGLRenderer=!0;let m;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");m=i.getContextAttributes().alpha}else m=a;let v=d,p=new Set([sl,nl,il]),g=new Set([Fi,ki,vr,Fs,Qo,tl]),x=new Uint32Array(4),A=new Int32Array(4),S={textures:[],min:[],max:[],resolution:[],intensity:[]},E=null,T=null,b=[],w=[],L=null;this.domElement=e,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Nn,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let C=this,k=!1,O=null,D=null,G=null,V=null;this._outputColorSpace=Li;let $=0,q=0,tt=null,X=-1,et=null,xt=new le,Mt=new le,ne=null,Z=new Vt(0),gt=0,wt=e.width,Nt=e.height,bt=1,jt=null,ze=null,kt=new le(0,0,wt,Nt),de=new le(0,0,wt,Nt),Ee=!1,se=new Is,ei=new No,De=!1,Wi=!1,Ae=new Jt,nn=new U,ii=new le,Ci={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},qi=!1;function Xi(){return tt===null?bt:1}let F=i;function ji(y,I){return e.getContext(y,I)}let Re,Ce,lt,He,Ut,Wt,R,_,z,it,Q,at,ct,Y,J,ot,St,P,j,nt,rt,ut,dt;try{let y={alpha:!0,depth:s,stencil:r,antialias:o,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:f};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${"188"}`),e.addEventListener("webglcontextlost",Yt,!1),e.addEventListener("webglcontextrestored",Ct,!1),e.addEventListener("webglcontextcreationerror",pt,!1),F===null){let I="webgl2";if(F=ji(I,y),F===null)throw ji(I)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}Ot()}catch(y){throw e.removeEventListener("webglcontextlost",Yt,!1),e.removeEventListener("webglcontextrestored",Ct,!1),e.removeEventListener("webglcontextcreationerror",pt,!1),zt("WebGLRenderer: "+y.message),y}function Ot(){Re=new ob(F),Re.init(),rt=new Vv(F,Re),Ce=new Jg(F,Re,t,rt),lt=new Gv(F,Re),Ce.reversedDepthBuffer&&u&&lt.buffers.depth.setReversed(!0),D=F.createFramebuffer(),G=F.createFramebuffer(),V=F.createFramebuffer(),He=new hb(F),Ut=new Av,Wt=new Hv(F,Re,lt,Ut,Ce,rt,He),R=new ab(C),_=new c0(F),ut=new Kg(F,_),z=new lb(F,_,He,ut),it=new ub(F,z,_,ut,He),P=new fb(F,Ce,Wt),J=new Zg(Ut),Q=new Ev(C,R,Re,Ce,ut,J),at=new jv(C,Ut),ct=new Cv,Y=new Fv(Re),St=new jg(C,R,lt,it,m,l),ot=new Bv(C,it,Ce),dt=new Kv(F,He,Ce,lt),j=new Yg(F,Re,He),nt=new cb(F,Re,He),He.programs=Q.programs,C.capabilities=Ce,C.extensions=Re,C.properties=Ut,C.renderLists=ct,C.shadowMap=ot,C.state=lt,C.info=He}v!==Fi&&(L=new pb(v,e.width,e.height,o,s,r));let st=new Wh(C,F);this.xr=st,this.getContext=function(){return F},this.getContextAttributes=function(){return F.getContextAttributes()},this.forceContextLoss=function(){let y=Re.get("WEBGL_lose_context");y&&y.loseContext()},this.forceContextRestore=function(){let y=Re.get("WEBGL_lose_context");y&&y.restoreContext()},this.getPixelRatio=function(){return bt},this.setPixelRatio=function(y){y===void 0||y===bt||(bt=y,this.setSize(wt,Nt,!1))},this.getSize=function(y){return y.set(wt,Nt)},this.setSize=function(y,I,W=!0){if(st.isPresenting){Gt("WebGLRenderer: Can't change size while VR device is presenting.");return}wt=y,Nt=I,e.width=Math.floor(y*bt),e.height=Math.floor(I*bt),W===!0&&(e.style.width=y+"px",e.style.height=I+"px"),L!==null&&L.setSize(e.width,e.height),this.setViewport(0,0,y,I)},this.getDrawingBufferSize=function(y){return y.set(wt*bt,Nt*bt).floor()},this.setDrawingBufferSize=function(y,I,W){wt=y,Nt=I,bt=W,e.width=Math.floor(y*W),e.height=Math.floor(I*W),L!==null&&L.setSize(e.width,e.height),this.setViewport(0,0,y,I)},this.setEffects=function(y){if(v===Fi){zt("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(y){for(let I=0;I<y.length;I++)if(y[I].isOutputPass===!0){Gt("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}L.setEffects(y||[])},this.getCurrentViewport=function(y){return y.copy(xt)},this.getViewport=function(y){return y.copy(kt)},this.setViewport=function(y,I,W,B){y.isVector4?kt.set(y.x,y.y,y.z,y.w):kt.set(y,I,W,B),lt.viewport(xt.copy(kt).multiplyScalar(Xi()).round())},this.getScissor=function(y){return y.copy(de)},this.setScissor=function(y,I,W,B){y.isVector4?de.set(y.x,y.y,y.z,y.w):de.set(y,I,W,B),lt.scissor(Mt.copy(de).multiplyScalar(Xi()).round())},this.getScissorTest=function(){return Ee},this.setScissorTest=function(y){lt.setScissorTest(Ee=y)},this.setOpaqueSort=function(y){jt=y},this.setTransparentSort=function(y){ze=y},this.getClearColor=function(y){return y.copy(St.getClearColor())},this.setClearColor=function(){St.setClearColor(...arguments)},this.getClearAlpha=function(){return St.getClearAlpha()},this.setClearAlpha=function(){St.setClearAlpha(...arguments)},this.clear=function(y=!0,I=!0,W=!0){let B=0;if(y){let H=!1;if(tt!==null){let ht=tt.texture.format;H=p.has(ht)}if(H){let ht=tt.texture.type,Tt=g.has(ht),ft=St.getClearColor(),vt=St.getClearAlpha(),It=ft.r,Bt=ft.g,re=ft.b;Tt?(x[0]=It,x[1]=Bt,x[2]=re,x[3]=vt,F.clearBufferuiv(F.COLOR,0,x)):(A[0]=It,A[1]=Bt,A[2]=re,A[3]=vt,F.clearBufferiv(F.COLOR,0,A))}else B|=F.COLOR_BUFFER_BIT}I&&(B|=F.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),W&&(B|=F.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),B!==0&&F.clear(B)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(y){y.setRenderer(this),O=y},this.dispose=function(){e.removeEventListener("webglcontextlost",Yt,!1),e.removeEventListener("webglcontextrestored",Ct,!1),e.removeEventListener("webglcontextcreationerror",pt,!1),L!==null&&L.dispose(),St.dispose(),ct.dispose(),Y.dispose(),Wt.dispose(),Ut.dispose(),R.dispose(),it.dispose(),z.dispose(),ut.dispose(),dt.dispose(),Q.dispose(),st.dispose(),st.removeEventListener("sessionstart",Sf),st.removeEventListener("sessionend",wf),_s.stop()};function Yt(y){y.preventDefault(),Sh("WebGLRenderer: Context Lost."),k=!0}function Ct(){Sh("WebGLRenderer: Context Restored."),k=!1;let y=He.autoReset,I=ot.enabled,W=ot.autoUpdate,B=ot.needsUpdate,H=ot.type;Ot(),He.autoReset=y,ot.enabled=I,ot.autoUpdate=W,ot.needsUpdate=B,ot.type=H}function pt(y){zt("WebGLRenderer: A WebGL context could not be created. Reason: ",y.statusMessage)}function $t(y){let I=y.target;I.removeEventListener("dispose",$t),Be(I)}function Be(y){sn(y),Ut.remove(y)}function sn(y){let I=Ut.get(y).programs;I!==void 0&&(I.forEach(function(W){Q.releaseProgram(W)}),(y.isShaderMaterial||y.isNodeMaterial)&&Q.releaseShaderCache(y))}this.renderBufferDirect=function(y,I,W,B,H,ht){I===null&&(I=Ci);let Tt=H.isMesh&&H.matrixWorld.determinantAffine()<0,ft=xp(y,I,W,B,H);lt.setMaterial(B,Tt);let vt=W.index,It=1;if(B.wireframe===!0){if(vt=z.getWireframeAttribute(W),vt===void 0)return;It=2}let Bt=W.drawRange,re=W.attributes.position,Rt=Bt.start*It,ee=(Bt.start+Bt.count)*It;ht!==null&&(Rt=Math.max(Rt,ht.start*It),ee=Math.min(ee,(ht.start+ht.count)*It)),vt!==null?(Rt=Math.max(Rt,0),ee=Math.min(ee,vt.count)):re!=null&&(Rt=Math.max(Rt,0),ee=Math.min(ee,re.count));let Ne=ee-Rt;if(Ne<0||Ne===1/0)return;ut.setup(H,B,ft,W,vt);let xe,be=j;if(vt!==null&&(xe=_.get(vt),be=nt,be.setIndex(xe)),H.isMesh)B.wireframe===!0?(lt.setLineWidth(B.wireframeLinewidth*Xi()),be.setMode(F.LINES)):be.setMode(F.TRIANGLES);else if(H.isLine){let oi=B.linewidth;oi===void 0&&(oi=1),lt.setLineWidth(oi*Xi()),H.isLineSegments?be.setMode(F.LINES):H.isLineLoop?be.setMode(F.LINE_LOOP):be.setMode(F.LINE_STRIP)}else H.isPoints?be.setMode(F.POINTS):H.isSprite&&be.setMode(F.TRIANGLES);if(H.isBatchedMesh)if(Re.get("WEBGL_multi_draw"))be.renderMultiDraw(H._multiDrawStarts,H._multiDrawCounts,H._multiDrawCount);else{let oi=H._multiDrawStarts,Et=H._multiDrawCounts,gi=H._multiDrawCount,he=vt?_.get(vt).bytesPerElement:1,ys=Ut.get(B).currentProgram.getUniforms();for(let li=0;li<gi;li++)ys.setValue(F,"_gl_DrawID",li),be.render(oi[li]/he,Et[li])}else if(H.isInstancedMesh)be.renderInstances(Rt,Ne,H.count);else if(W.isInstancedBufferGeometry){let oi=W._maxInstanceCount!==void 0?W._maxInstanceCount:1/0,Et=Math.min(W.instanceCount,oi);be.renderInstances(Rt,Ne,Et)}else be.render(Rt,Ne)};function Mf(y,I,W,B){O!==null&&y.isNodeMaterial&&O.setObject(B,y),De===!0&&J.setState(y,W,!1),y.transparent===!0&&y.side===Dn&&y.forceSinglePass===!1?(y.side=$e,y.needsUpdate=!0,Br(y,I,B),y.side=Ni,y.needsUpdate=!0,Br(y,I,B),y.side=Dn):Br(y,I,B)}this.compile=function(y,I,W=null){W===null&&(W=y),O!==null&&O.renderStart(y,I,W),T=Y.get(W),T.init(I),w.push(T),W.traverseVisible(function(H){H.isLight&&H.layers.test(I.layers)&&(T.pushLight(H),H.castShadow&&T.pushShadow(H))}),y!==W&&y.traverseVisible(function(H){H.isLight&&H.layers.test(I.layers)&&(T.pushLight(H),H.castShadow&&T.pushShadow(H))}),T.setupLights(),O!==null&&O.updateLights(T.state.lightsArray),Wi=this.localClippingEnabled,De=J.init(this.clippingPlanes,Wi),De===!0&&J.setGlobalState(this.clippingPlanes,I),O!==null&&ot.render(T.state.shadowsArray,W,I);let B=new Set;return y.traverse(function(H){if(!(H.isMesh||H.isPoints||H.isLine||H.isSprite))return;let ht=H.material;if(ht)if(Array.isArray(ht))for(let Tt=0;Tt<ht.length;Tt++){let ft=ht[Tt];Mf(ft,W,I,H),B.add(ft)}else Mf(ht,W,I,H),B.add(ht)}),T=w.pop(),O!==null&&O.renderEnd(),B},this.compileAsync=function(y,I,W=null){let B=this.compile(y,I,W);return new Promise(H=>{function ht(){if(B.forEach(function(Tt){let vt=Ut.get(Tt).currentProgram;(vt===void 0||vt.isReady())&&B.delete(Tt)}),B.size===0){H(y);return}setTimeout(ht,10)}Re.get("KHR_parallel_shader_compile")!==null?ht():setTimeout(ht,10)})};let Mc=null;function bp(y){Mc&&Mc(y)}function Sf(){_s.stop()}function wf(){_s.start()}let _s=new fd;_s.setAnimationLoop(bp),typeof self<"u"&&_s.setContext(self),this.setAnimationLoop=function(y){Mc=y,st.setAnimationLoop(y),y===null?_s.stop():_s.start()},st.addEventListener("sessionstart",Sf),st.addEventListener("sessionend",wf),this.render=function(y,I){if(I!==void 0&&I.isCamera!==!0){zt("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(k===!0)return;O!==null&&O.renderStart(y,I);let W=st.enabled===!0&&st.isPresenting===!0,B=L!==null&&(tt===null||W)&&L.begin(C,tt);if(y.matrixWorldAutoUpdate===!0&&y.updateMatrixWorld(),I.parent===null&&I.matrixWorldAutoUpdate===!0&&I.updateMatrixWorld(),st.enabled===!0&&st.isPresenting===!0&&(L===null||L.isCompositing()===!1)&&(st.cameraAutoUpdate===!0&&st.updateCamera(I),I=st.getCamera()),y.isScene===!0&&y.onBeforeRender(C,y,I,tt),T=Y.get(y,w.length),T.init(I),T.state.textureUnits=Wt.getTextureUnits(),w.push(T),Ae.multiplyMatrices(I.projectionMatrix,I.matrixWorldInverse),I.isArrayCamera?ei.setFromArrayCamera(I):se.setFromProjectionMatrix(Ae,Yi,I.reversedDepth),Wi=this.localClippingEnabled,De=J.init(this.clippingPlanes,Wi),E=ct.get(y,b.length),E.init(),b.push(E),this.info.render.frame++,st.enabled===!0&&st.isPresenting===!0){let Tt=C.xr.getDepthSensingMesh();Tt!==null&&Sc(Tt,I,-1/0,C.sortObjects)}Sc(y,I,0,C.sortObjects),E.finish(),O!==null&&O.updateLights(T.state.lightsArray),C.sortObjects===!0&&E.sort(jt,ze),qi=st.enabled===!1||st.isPresenting===!1||st.hasDepthSensing()===!1,qi&&St.addToRenderList(E,y),this.info.autoReset===!0&&this.info.reset(),De===!0&&J.beginShadows();let H=T.state.shadowsArray;if(ot.render(H,y,I),De===!0&&J.endShadows(),(B&&L.hasRenderPass())===!1){let Tt=E.opaque,ft=E.transmissive;if(T.setupLights(),I.isArrayCamera){let vt=I.cameras;if(ft.length>0)for(let It=0,Bt=vt.length;It<Bt;It++){let re=vt[It];Ef(Tt,ft,y,re)}qi&&St.render(y);for(let It=0,Bt=vt.length;It<Bt;It++){let re=vt[It];Tf(E,y,re,re.viewport)}}else ft.length>0&&Ef(Tt,ft,y,I),qi&&St.render(y),Tf(E,y,I)}tt!==null&&q===0&&(Wt.updateMultisampleRenderTarget(tt),Wt.updateRenderTargetMipmap(tt)),B&&L.end(C),y.isScene===!0&&y.onAfterRender(C,y,I),ut.resetDefaultState(),X=-1,et=null,w.pop(),w.length>0?(T=w[w.length-1],Wt.setTextureUnits(T.state.textureUnits),De===!0&&J.setGlobalState(C.clippingPlanes,T.state.camera)):T=null,b.pop(),b.length>0?E=b[b.length-1]:E=null,O!==null&&O.renderEnd()};function Sc(y,I,W,B){if(y.visible===!1)return;if(y.layers.test(I.layers)){if(y.isGroup)W=y.renderOrder;else if(y.isLOD)y.autoUpdate===!0&&y.update(I);else if(y.isLight)T.pushLight(y),y.castShadow&&T.pushShadow(y);else if(y.isSprite){let Tt=I.isArrayCamera?ei:se;if(!y.frustumCulled||y.intersectsFrustum(Tt)){B&&ii.setFromMatrixPosition(y.matrixWorld).applyMatrix4(Ae);let ft=it.update(y),vt=y.material;vt.visible&&E.push(y,ft,vt,W,ii.z,null,I)}}else if(y.isMesh||y.isLine||y.isPoints){let Tt=I.isArrayCamera?ei:se;if(!y.frustumCulled||y.intersectsFrustum(Tt)){let ft=it.update(y),vt=y.material;if(B&&(y.boundingSphere!==void 0?(y.boundingSphere===null&&y.computeBoundingSphere(),ii.copy(y.boundingSphere.center)):(ft.boundingSphere===null&&ft.computeBoundingSphere(),ii.copy(ft.boundingSphere.center)),ii.applyMatrix4(y.matrixWorld).applyMatrix4(Ae)),Array.isArray(vt)){let It=ft.groups;for(let Bt=0,re=It.length;Bt<re;Bt++){let Rt=It[Bt],ee=vt[Rt.materialIndex];ee&&ee.visible&&E.push(y,ft,ee,W,ii.z,Rt,I)}}else vt.visible&&E.push(y,ft,vt,W,ii.z,null,I)}}}let ht=y.children;for(let Tt=0,ft=ht.length;Tt<ft;Tt++)Sc(ht[Tt],I,W,B)}function Tf(y,I,W,B){let{opaque:H,transmissive:ht,transparent:Tt}=y;T.setupLightsView(W),De===!0&&J.setGlobalState(C.clippingPlanes,W),B&&lt.viewport(xt.copy(B)),H.length>0&&Ha(H,I,W),ht.length>0&&Ha(ht,I,W),Tt.length>0&&Ha(Tt,I,W),lt.buffers.depth.setTest(!0),lt.buffers.depth.setMask(!0),lt.buffers.color.setMask(!0),lt.setPolygonOffset(!1)}function Ef(y,I,W,B){if((W.isScene===!0?W.overrideMaterial:null)!==null)return;if(T.state.transmissionRenderTarget[B.id]===void 0){let Rt=Re.has("EXT_color_buffer_half_float")||Re.has("EXT_color_buffer_float");T.state.transmissionRenderTarget[B.id]=new _i(1,1,{generateMipmaps:!0,type:Rt?un:Fi,minFilter:wi,samples:Math.max(4,Ce.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:ae.workingColorSpace})}let ht=T.state.transmissionRenderTarget[B.id],Tt=B.viewport||xt;ht.setSize(Tt.z*C.transmissionResolutionScale,Tt.w*C.transmissionResolutionScale);let ft=C.getRenderTarget(),vt=C.getActiveCubeFace(),It=C.getActiveMipmapLevel();C.setRenderTarget(ht),C.getClearColor(Z),gt=C.getClearAlpha(),gt<1&&C.setClearColor(16777215,.5),C.clear(),qi&&St.render(W);let Bt=C.toneMapping;C.toneMapping=Nn;let re=B.viewport;if(B.viewport!==void 0&&(B.viewport=void 0),T.setupLightsView(B),De===!0&&J.setGlobalState(C.clippingPlanes,B),Ha(y,W,B),Wt.updateMultisampleRenderTarget(ht),Wt.updateRenderTargetMipmap(ht),Re.has("WEBGL_multisampled_render_to_texture")===!1){let Rt=!1;for(let ee=0,Ne=I.length;ee<Ne;ee++){let xe=I[ee],{object:be,geometry:oi,material:Et,group:gi}=xe;if(Et.side===Dn&&be.layers.test(B.layers)){let he=Et.side;Et.side=$e,Et.needsUpdate=!0,Af(be,W,B,oi,Et,gi),Et.side=he,Et.needsUpdate=!0,Rt=!0}}Rt===!0&&(Wt.updateMultisampleRenderTarget(ht),Wt.updateRenderTargetMipmap(ht))}C.setRenderTarget(ft,vt,It),C.setClearColor(Z,gt),re!==void 0&&(B.viewport=re),C.toneMapping=Bt}function Ha(y,I,W){let B=I.isScene===!0?I.overrideMaterial:null;for(let H=0,ht=y.length;H<ht;H++){let Tt=y[H],{object:ft,geometry:vt,group:It}=Tt,Bt=Tt.material;Bt.allowOverride===!0&&B!==null&&(Bt=B),ft.layers.test(W.layers)&&Af(ft,I,W,vt,Bt,It)}}function Af(y,I,W,B,H,ht){O!==null&&H.isNodeMaterial&&O.setObject(y,H),y.onBeforeRender(C,I,W,B,H,ht),y.modelViewMatrix.multiplyMatrices(W.matrixWorldInverse,y.matrixWorld),y.normalMatrix.getNormalMatrix(y.modelViewMatrix),H.onBeforeRender(C,I,W,B,y,ht),H.transparent===!0&&H.side===Dn&&H.forceSinglePass===!1?(H.side=$e,H.needsUpdate=!0,C.renderBufferDirect(W,I,B,H,y,ht),H.side=Ni,H.needsUpdate=!0,C.renderBufferDirect(W,I,B,H,y,ht),H.side=Dn):C.renderBufferDirect(W,I,B,H,y,ht),y.onAfterRender(C,I,W,B,H,ht)}function Rf(y){let I=0;for(let W of y)W.texture!==null&&I++;return I}function Br(y,I,W){I.isScene!==!0&&(I=Ci);let B=Ut.get(y),H=T.state.lights,ht=T.state.shadowsArray,Tt=H.state.version,ft=Q.getParameters(y,H.state,ht,I,W,T.state.lightProbeGridArray),vt=Q.getProgramCacheKey(ft),It=B.programs;B.environment=y.isMeshStandardMaterial||y.isMeshLambertMaterial||y.isMeshPhongMaterial?I.environment:null,B.fog=I.fog;let Bt=y.isMeshStandardMaterial||y.isMeshLambertMaterial&&!y.envMap||y.isMeshPhongMaterial&&!y.envMap;B.envMap=R.get(y.envMap||B.environment,Bt),B.envMapRotation=B.environment!==null&&y.envMap===null?I.environmentRotation:y.envMapRotation,It===void 0&&(y.addEventListener("dispose",$t),It=new Map,B.programs=It,B.programVariants=new Map);let re=It.get(vt);if(re!==void 0){if(B.currentProgram===re&&B.lightsStateVersion===Tt)return Pf(y,ft),re}else ft.uniforms=Q.getUniforms(y),O!==null&&y.isNodeMaterial&&O.build(y,W,ft),y.onBeforeCompile(ft,C),re=Q.acquireProgram(ft,vt),It.set(vt,re),B.uniforms=ft.uniforms;let Rt=B.uniforms;return(!y.isShaderMaterial&&!y.isRawShaderMaterial||y.clipping===!0)&&(Rt.clippingPlanes=J.uniform),Pf(y,ft),B.needsLights=yp(y),B.lightsStateVersion=Tt,B.needsLights&&(Rt.ambientLightColor.value=H.state.ambient,Rt.sunLights.value=H.state.sun,Rt.sunLightShadows.value=H.state.sunShadow,Rt.directionalLights.value=H.state.directional,Rt.directionalLightShadows.value=H.state.directionalShadow,Rt.spotLights.value=H.state.spot,Rt.spotLightShadows.value=H.state.spotShadow,Rt.rectAreaLights.value=H.state.rectArea,Rt.ltc_1.value=H.state.rectAreaLTC1,Rt.ltc_2.value=H.state.rectAreaLTC2,Rt.pointLights.value=H.state.point,Rt.pointLightShadows.value=H.state.pointShadow,Rt.hemisphereLights.value=H.state.hemi,Rt.sunShadowMatrix.value=H.state.sunShadowMatrix,Rt.sunShadowCascade.value=H.state.sunShadowCascade,Rt.directionalShadowMatrix.value=H.state.directionalShadowMatrix,Rt.spotLightMatrix.value=H.state.spotLightMatrix,Rt.spotLightMap.value=H.state.spotLightMap,Rt.pointShadowMatrix.value=H.state.pointShadowMatrix),B.numLightProbeGrids=Rf(T.state.lightProbeGridArray),B.currentProgram=re,B.uniformsList=null,re}function vp(y,I,W,B,H){let ht=Ut.get(y),Tt=ht.currentProgram.id+","+B+","+H,ft=ht.programVariants.get(Tt);return ft===void 0?(ft=Br(y,I,W),ht.programVariants.set(Tt,ft)):(ht.currentProgram=ft,ht.uniformsList=null,ht.outputColorSpace=B,ht.toneMapping=H),ft}function Cf(y){if(y.uniformsList===null){let I=y.currentProgram.getUniforms();y.uniformsList=xr.seqWithValue(I.seq,y.uniforms)}return y.uniformsList}function Pf(y,I){let W=Ut.get(y);W.outputColorSpace=I.outputColorSpace,W.batching=I.batching,W.batchingColor=I.batchingColor,W.instancing=I.instancing,W.instancingColor=I.instancingColor,W.instancingMorph=I.instancingMorph,W.skinning=I.skinning,W.morphTargets=I.morphTargets,W.morphNormals=I.morphNormals,W.morphColors=I.morphColors,W.morphTargetsCount=I.morphTargetsCount,W.numClippingPlanes=I.numClippingPlanes,W.numIntersection=I.numClipIntersection,W.vertexAlphas=I.vertexAlphas,W.vertexTangents=I.vertexTangents,W.toneMapping=I.toneMapping}function xp(y,I,W,B,H){I.isScene!==!0&&(I=Ci),Wt.resetTextureUnits();let ht=I.fog,Tt=B.isMeshStandardMaterial||B.isMeshLambertMaterial||B.isMeshPhongMaterial?I.environment:null,ft=tt===null?C.outputColorSpace:tt.isXRRenderTarget===!0?tt.texture.colorSpace:ae.workingColorSpace,vt=B.isMeshStandardMaterial||B.isMeshLambertMaterial&&!B.envMap||B.isMeshPhongMaterial&&!B.envMap,It=R.get(B.envMap||Tt,vt),Bt=B.vertexColors===!0&&!!W.attributes.color&&W.attributes.color.itemSize===4,re=!!W.attributes.tangent&&(!!B.normalMap||B.anisotropy>0),Rt=!!W.morphAttributes.position,ee=!!W.morphAttributes.normal,Ne=!!W.morphAttributes.color,xe=Nn;B.toneMapped&&(tt===null||tt.isXRRenderTarget===!0)&&(xe=C.toneMapping);let be=W.morphAttributes.position||W.morphAttributes.normal||W.morphAttributes.color,oi=be!==void 0?be.length:0,Et=Ut.get(B),gi=T.state.lights;if(De===!0&&(Wi===!0||y!==et)){let we=y===et&&B.id===X;J.setState(B,y,we)}let he=!1,ys=!1;B.version===Et.__version?Et.needsLights&&Et.lightsStateVersion!==gi.state.version||H.isBatchedMesh&&Et.batching===!1||!H.isBatchedMesh&&Et.batching===!0||H.isBatchedMesh&&Et.batchingColor===!0&&H._colorsTexture===null||H.isBatchedMesh&&Et.batchingColor===!1&&H._colorsTexture!==null||H.isInstancedMesh&&Et.instancing===!1||!H.isInstancedMesh&&Et.instancing===!0||H.isSkinnedMesh&&Et.skinning===!1||!H.isSkinnedMesh&&Et.skinning===!0||H.isInstancedMesh&&Et.instancingColor===!0&&H.instanceColor===null||H.isInstancedMesh&&Et.instancingColor===!1&&H.instanceColor!==null||H.isInstancedMesh&&Et.instancingMorph===!0&&H.morphTexture===null||H.isInstancedMesh&&Et.instancingMorph===!1&&H.morphTexture!==null||Et.envMap!==It||B.fog===!0&&Et.fog!==ht||Et.numClippingPlanes!==void 0&&(Et.numClippingPlanes!==J.numPlanes||Et.numIntersection!==J.numIntersection)||Et.vertexAlphas!==Bt||Et.vertexTangents!==re||Et.morphTargets!==Rt||Et.morphNormals!==ee||Et.morphColors!==Ne||Et.morphTargetsCount!==oi||Et.numLightProbeGrids!==Rf(T.state.lightProbeGridArray)?he=!0:(Et.outputColorSpace!==ft||Et.toneMapping!==xe)&&(ys=!0):(he=!0,Et.__version=B.version);let li=Et.currentProgram;(he===!0||ys===!0)&&(li=ys===!0?vp(B,I,H,ft,xe):Br(B,I,H),O&&B.isNodeMaterial&&O.onUpdateProgram(B,li,Et));let Va=!1,es=!1,Ms=!1,ce=li.getUniforms(),Je=Et.uniforms;if(lt.useProgram(li.program)&&(Va=!0,es=!0,Ms=!0),B.id!==X&&(X=B.id,es=!0),Va||et!==y){lt.buffers.depth.getReversed()&&y.reversedDepth!==!0&&(y._reversedDepth=!0,y.updateProjectionMatrix()),ce.setValue(F,"projectionMatrix",y.projectionMatrix),ce.setValue(F,"viewMatrix",y.matrixWorldInverse);let Ve=ce.map.cameraPosition;Ve!==void 0&&Ve.setValue(F,nn.setFromMatrixPosition(y.matrixWorld)),Ce.logarithmicDepthBuffer&&ce.setValue(F,"logDepthBufFC",2/(Math.log(y.far+1)/Math.LN2)),(B.isMeshPhongMaterial||B.isMeshToonMaterial||B.isMeshLambertMaterial||B.isMeshBasicMaterial||B.isMeshStandardMaterial||B.isShaderMaterial)&&ce.setValue(F,"isOrthographic",y.isOrthographicCamera===!0),et!==y&&(et=y,es=!0,Ms=!0)}if(Et.needsLights&&(gi.state.sunShadowMap.length>0&&ce.setValue(F,"sunShadowMap",gi.state.sunShadowMap,Wt),gi.state.directionalShadowMap.length>0&&ce.setValue(F,"directionalShadowMap",gi.state.directionalShadowMap,Wt),gi.state.spotShadowMap.length>0&&ce.setValue(F,"spotShadowMap",gi.state.spotShadowMap,Wt),gi.state.pointShadowMap.length>0&&ce.setValue(F,"pointShadowMap",gi.state.pointShadowMap,Wt)),H.isSkinnedMesh){ce.setOptional(F,H,"bindMatrix"),ce.setOptional(F,H,"bindMatrixInverse");let we=H.skeleton;we&&(we.boneTexture===null&&we.computeBoneTexture(),ce.setValue(F,"boneTexture",we.boneTexture,Wt))}H.isBatchedMesh&&(ce.setOptional(F,H,"batchingTexture"),ce.setValue(F,"batchingTexture",H._matricesTexture,Wt),ce.setOptional(F,H,"batchingIdTexture"),ce.setValue(F,"batchingIdTexture",H._indirectTexture,Wt),ce.setOptional(F,H,"batchingColorTexture"),H._colorsTexture!==null&&ce.setValue(F,"batchingColorTexture",H._colorsTexture,Wt));let rn=W.morphAttributes;if((rn.position!==void 0||rn.normal!==void 0||rn.color!==void 0)&&P.update(H,W,li),(es||Et.receiveShadow!==H.receiveShadow)&&(Et.receiveShadow=H.receiveShadow,ce.setValue(F,"receiveShadow",H.receiveShadow)),(B.isMeshStandardMaterial||B.isMeshLambertMaterial||B.isMeshPhongMaterial)&&B.envMap===null&&I.environment!==null&&(Je.envMapIntensity.value=I.environmentIntensity),Je.dfgLUT!==void 0&&(Je.dfgLUT.value=Jv()),es){if(ce.setValue(F,"toneMappingExposure",C.toneMappingExposure),Et.needsLights&&_p(Je,Ms),ht&&B.fog===!0&&at.refreshFogUniforms(Je,ht),at.refreshMaterialUniforms(Je,B,bt,Nt,T.state.transmissionRenderTarget[y.id]),Et.needsLights&&Et.numLightProbeGrids>0){let we=S,Ve=0;for(let yn of T.state.lightProbeGridArray)yn.texture!==null&&(we.textures[Ve]=yn.texture,we.min[Ve]=yn.boundingBox.min,we.max[Ve]=yn.boundingBox.max,we.resolution[Ve]=yn.resolution,we.intensity[Ve]=yn.intensity,Ve++);for(let yn in we)we[yn].length=Ve;Je.probesSH.value=we.textures,Je.probesMin.value=we.min,Je.probesMax.value=we.max,Je.probesResolution.value=we.resolution,Je.probesIntensity.value=we.intensity}xr.upload(F,Cf(Et),Je,Wt)}if(B.isShaderMaterial&&B.uniformsNeedUpdate===!0&&(xr.upload(F,Cf(Et),Je,Wt),B.uniformsNeedUpdate=!1),B.isSpriteMaterial&&ce.setValue(F,"center",H.center),ce.setValue(F,"modelViewMatrix",H.modelViewMatrix),ce.setValue(F,"normalMatrix",H.normalMatrix),ce.setValue(F,"modelMatrix",H.matrixWorld),B.uniformsGroups!==void 0){let we=B.uniformsGroups;for(let Ve=0,yn=we.length;Ve<yn;Ve++){let Lf=we[Ve];dt.update(Lf,li),dt.bind(Lf,li)}}return li}function _p(y,I){y.ambientLightColor.needsUpdate=I,y.sunLights.needsUpdate=I,y.sunLightShadows.needsUpdate=I,y.directionalLights.needsUpdate=I,y.directionalLightShadows.needsUpdate=I,y.pointLights.needsUpdate=I,y.pointLightShadows.needsUpdate=I,y.spotLights.needsUpdate=I,y.spotLightShadows.needsUpdate=I,y.rectAreaLights.needsUpdate=I,y.hemisphereLights.needsUpdate=I}function yp(y){return y.isMeshLambertMaterial||y.isMeshToonMaterial||y.isMeshPhongMaterial||y.isMeshStandardMaterial||y.isShadowMaterial||y.isShaderMaterial&&y.lights===!0}this.getActiveCubeFace=function(){return $},this.getActiveMipmapLevel=function(){return q},this.getRenderTarget=function(){return tt},this.setRenderTargetTextures=function(y,I,W){let B=Ut.get(y);B.__autoAllocateDepthBuffer=y.resolveDepthBuffer===!1,B.__autoAllocateDepthBuffer===!1&&(B.__useRenderToTexture=!1),Ut.get(y.texture).__webglTexture=I,Ut.get(y.depthTexture).__webglTexture=B.__autoAllocateDepthBuffer?void 0:W,B.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(y,I){let W=Ut.get(y);W.__webglFramebuffer=I,W.__useDefaultFramebuffer=I===void 0},this.setRenderTarget=function(y,I=0,W=0){tt=y,$=I,q=W;let B=null,H=!1,ht=!1;if(y){let ft=Ut.get(y);if(ft.__useDefaultFramebuffer!==void 0){lt.bindFramebuffer(F.FRAMEBUFFER,ft.__webglFramebuffer),xt.copy(y.viewport),Mt.copy(y.scissor),ne=y.scissorTest,lt.viewport(xt),lt.scissor(Mt),lt.setScissorTest(ne),X=-1;return}else if(ft.__webglFramebuffer===void 0)Wt.setupRenderTarget(y);else if(ft.__hasExternalTextures)Wt.rebindTextures(y,Ut.get(y.texture).__webglTexture,Ut.get(y.depthTexture).__webglTexture);else if(y.depthBuffer){let Bt=y.depthTexture;if(ft.__boundDepthTexture!==Bt){if(Bt!==null&&Ut.has(Bt)&&(y.width!==Bt.image.width||y.height!==Bt.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");Wt.setupDepthRenderbuffer(y)}}let vt=y.texture;(vt.isData3DTexture||vt.isDataArrayTexture||vt.isCompressedArrayTexture)&&(ht=!0);let It=Ut.get(y).__webglFramebuffer;y.isWebGLCubeRenderTarget?(Array.isArray(It[I])?B=It[I][W]:B=It[I],H=!0):y.samples>0&&Wt.useMultisampledRTT(y)===!1?B=Ut.get(y).__webglMultisampledFramebuffer:Array.isArray(It)?B=It[W]:B=It,xt.copy(y.viewport),Mt.copy(y.scissor),ne=y.scissorTest}else xt.copy(kt).multiplyScalar(bt).round(),Mt.copy(de).multiplyScalar(bt).round(),ne=Ee;if(W!==0&&(B=D),lt.bindFramebuffer(F.FRAMEBUFFER,B)&&lt.drawBuffers(y,B),lt.viewport(xt),lt.scissor(Mt),lt.setScissorTest(ne),H){let ft=Ut.get(y.texture);F.framebufferTexture2D(F.FRAMEBUFFER,F.COLOR_ATTACHMENT0,F.TEXTURE_CUBE_MAP_POSITIVE_X+I,ft.__webglTexture,W)}else if(ht){let ft=I;for(let vt=0;vt<y.textures.length;vt++){let It=Ut.get(y.textures[vt]);F.framebufferTextureLayer(F.FRAMEBUFFER,F.COLOR_ATTACHMENT0+vt,It.__webglTexture,W,ft)}}else if(y!==null&&W!==0){let ft=Ut.get(y.texture);F.framebufferTexture2D(F.FRAMEBUFFER,F.COLOR_ATTACHMENT0,F.TEXTURE_2D,ft.__webglTexture,W)}X=-1};function If(y){let I=Ut.get(y);return(I.__readFormat!==y.format||I.__readType!==y.type)&&(I.__readFormat=y.format,I.__readType=y.type,I.__formatReadable=Ce.textureFormatReadable(y.format),I.__typeReadable=Ce.textureTypeReadable(y.type)),I}this.readRenderTargetPixels=function(y,I,W,B,H,ht,Tt,ft=0){if(!(y&&y.isWebGLRenderTarget)){zt("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let vt=Ut.get(y).__webglFramebuffer;if(y.isWebGLCubeRenderTarget&&Tt!==void 0&&(vt=vt[Tt]),Array.isArray(vt)&&(vt=vt[0]),vt){let It=lt.getBoundFramebuffer(F.READ_FRAMEBUFFER);lt.bindFramebuffer(F.READ_FRAMEBUFFER,vt);try{let Bt=y.textures[ft],re=Bt.format,Rt=Bt.type;y.textures.length>1&&F.readBuffer(F.COLOR_ATTACHMENT0+ft);let ee=If(Bt);if(ee.__formatReadable===!1){zt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(ee.__typeReadable===!1){zt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}I>=0&&I<=y.width-B&&W>=0&&W<=y.height-H&&F.readPixels(I,W,B,H,rt.convert(re),rt.convert(Rt),ht)}finally{lt.bindFramebuffer(F.READ_FRAMEBUFFER,It)}}},this.readRenderTargetPixelsAsync=async function(y,I,W,B,H,ht,Tt,ft=0){if(!(y&&y.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let vt=Ut.get(y).__webglFramebuffer;if(y.isWebGLCubeRenderTarget&&Tt!==void 0&&(vt=vt[Tt]),Array.isArray(vt)&&(vt=vt[0]),vt)if(I>=0&&I<=y.width-B&&W>=0&&W<=y.height-H){let It=lt.getBoundFramebuffer(F.READ_FRAMEBUFFER);lt.bindFramebuffer(F.READ_FRAMEBUFFER,vt);let Bt=y.textures[ft],re=Bt.format,Rt=Bt.type;y.textures.length>1&&F.readBuffer(F.COLOR_ATTACHMENT0+ft);let ee=If(Bt);if(ee.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(ee.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let Ne=F.createBuffer();F.bindBuffer(F.PIXEL_PACK_BUFFER,Ne),F.bufferData(F.PIXEL_PACK_BUFFER,ht.byteLength,F.STREAM_READ),F.readPixels(I,W,B,H,rt.convert(re),rt.convert(Rt),0),F.bindBuffer(F.PIXEL_PACK_BUFFER,null),lt.bindFramebuffer(F.READ_FRAMEBUFFER,It);let xe=F.fenceSync(F.SYNC_GPU_COMMANDS_COMPLETE,0);return F.flush(),await Ou(F,xe,4),F.bindBuffer(F.PIXEL_PACK_BUFFER,Ne),F.getBufferSubData(F.PIXEL_PACK_BUFFER,0,ht),F.bindBuffer(F.PIXEL_PACK_BUFFER,null),F.deleteBuffer(Ne),F.deleteSync(xe),ht}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(y,I=null,W=0){let B=Math.pow(2,-W),H=Math.floor(y.image.width*B),ht=Math.floor(y.image.height*B),Tt=I!==null?I.x:0,ft=I!==null?I.y:0;Wt.setTexture2D(y,0),lt.activeTexture(F.TEXTURE0),F.copyTexSubImage2D(F.TEXTURE_2D,W,0,0,Tt,ft,H,ht),lt.unbindTexture()},this.copyTextureToTexture=function(y,I,W=null,B=null,H=0,ht=0){let Tt,ft,vt,It,Bt,re,Rt,ee,Ne,xe=y.isCompressedTexture?y.mipmaps[ht]:y.image;if(W!==null)Tt=W.max.x-W.min.x,ft=W.max.y-W.min.y,vt=W.isBox3?W.max.z-W.min.z:1,It=W.min.x,Bt=W.min.y,re=W.isBox3?W.min.z:0;else{let ce=Math.pow(2,-H);Tt=Math.floor(y.width*ce),ft=Math.floor(y.height*ce),y.isDataArrayTexture?vt=xe.depth:y.isData3DTexture?vt=Math.floor(xe.depth*ce):vt=1,It=0,Bt=0,re=0}B!==null?(Rt=B.x,ee=B.y,Ne=B.z):(Rt=0,ee=0,Ne=0);let be=rt.convert(I.format),oi=rt.convert(I.type),Et;I.isData3DTexture?(Wt.setTexture3D(I,0),Et=F.TEXTURE_3D):I.isDataArrayTexture||I.isCompressedArrayTexture?(Wt.setTexture2DArray(I,0),Et=F.TEXTURE_2D_ARRAY):(Wt.setTexture2D(I,0),Et=F.TEXTURE_2D),lt.activeTexture(F.TEXTURE0),lt.pixelStorei(F.UNPACK_FLIP_Y_WEBGL,I.flipY),lt.pixelStorei(F.UNPACK_PREMULTIPLY_ALPHA_WEBGL,I.premultiplyAlpha),lt.pixelStorei(F.UNPACK_ALIGNMENT,I.unpackAlignment);let gi=lt.getParameter(F.UNPACK_ROW_LENGTH),he=lt.getParameter(F.UNPACK_IMAGE_HEIGHT),ys=lt.getParameter(F.UNPACK_SKIP_PIXELS),li=lt.getParameter(F.UNPACK_SKIP_ROWS),Va=lt.getParameter(F.UNPACK_SKIP_IMAGES);lt.pixelStorei(F.UNPACK_ROW_LENGTH,xe.width),lt.pixelStorei(F.UNPACK_IMAGE_HEIGHT,xe.height),lt.pixelStorei(F.UNPACK_SKIP_PIXELS,It),lt.pixelStorei(F.UNPACK_SKIP_ROWS,Bt),lt.pixelStorei(F.UNPACK_SKIP_IMAGES,re);let es=y.isDataArrayTexture||y.isData3DTexture,Ms=I.isDataArrayTexture||I.isData3DTexture;if(y.isDepthTexture){let ce=Ut.get(y),Je=Ut.get(I),rn=Ut.get(ce.__renderTarget),we=Ut.get(Je.__renderTarget);lt.bindFramebuffer(F.READ_FRAMEBUFFER,rn.__webglFramebuffer),lt.bindFramebuffer(F.DRAW_FRAMEBUFFER,we.__webglFramebuffer);for(let Ve=0;Ve<vt;Ve++)es&&(F.framebufferTextureLayer(F.READ_FRAMEBUFFER,F.COLOR_ATTACHMENT0,Ut.get(y).__webglTexture,H,re+Ve),F.framebufferTextureLayer(F.DRAW_FRAMEBUFFER,F.COLOR_ATTACHMENT0,Ut.get(I).__webglTexture,ht,Ne+Ve)),F.blitFramebuffer(It,Bt,It+Tt,Bt+ft,Rt,ee,Rt+Tt,ee+ft,F.DEPTH_BUFFER_BIT,F.NEAREST);lt.bindFramebuffer(F.READ_FRAMEBUFFER,null),lt.bindFramebuffer(F.DRAW_FRAMEBUFFER,null)}else if(H!==0||y.isRenderTargetTexture||Ut.has(y)){let ce=Ut.get(y),Je=Ut.get(I);lt.bindFramebuffer(F.READ_FRAMEBUFFER,G),lt.bindFramebuffer(F.DRAW_FRAMEBUFFER,V);for(let rn=0;rn<vt;rn++)es?F.framebufferTextureLayer(F.READ_FRAMEBUFFER,F.COLOR_ATTACHMENT0,ce.__webglTexture,H,re+rn):F.framebufferTexture2D(F.READ_FRAMEBUFFER,F.COLOR_ATTACHMENT0,F.TEXTURE_2D,ce.__webglTexture,H),Ms?F.framebufferTextureLayer(F.DRAW_FRAMEBUFFER,F.COLOR_ATTACHMENT0,Je.__webglTexture,ht,Ne+rn):F.framebufferTexture2D(F.DRAW_FRAMEBUFFER,F.COLOR_ATTACHMENT0,F.TEXTURE_2D,Je.__webglTexture,ht),H!==0?F.blitFramebuffer(It,Bt,It+Tt,Bt+ft,Rt,ee,Rt+Tt,ee+ft,F.COLOR_BUFFER_BIT,F.NEAREST):Ms?F.copyTexSubImage3D(Et,ht,Rt,ee,Ne+rn,It,Bt,Tt,ft):F.copyTexSubImage2D(Et,ht,Rt,ee,It,Bt,Tt,ft);lt.bindFramebuffer(F.READ_FRAMEBUFFER,null),lt.bindFramebuffer(F.DRAW_FRAMEBUFFER,null)}else Ms?y.isDataTexture||y.isData3DTexture?F.texSubImage3D(Et,ht,Rt,ee,Ne,Tt,ft,vt,be,oi,xe.data):I.isCompressedArrayTexture?F.compressedTexSubImage3D(Et,ht,Rt,ee,Ne,xe.width,xe.height,vt,be,xe.data):F.texSubImage3D(Et,ht,Rt,ee,Ne,Tt,ft,vt,be,oi,xe):y.isDataTexture?F.texSubImage2D(F.TEXTURE_2D,ht,Rt,ee,Tt,ft,be,oi,xe.data):y.isCompressedTexture?F.compressedTexSubImage2D(F.TEXTURE_2D,ht,Rt,ee,xe.width,xe.height,be,xe.data):F.texSubImage2D(F.TEXTURE_2D,ht,Rt,ee,Tt,ft,be,oi,xe);lt.pixelStorei(F.UNPACK_ROW_LENGTH,gi),lt.pixelStorei(F.UNPACK_IMAGE_HEIGHT,he),lt.pixelStorei(F.UNPACK_SKIP_PIXELS,ys),lt.pixelStorei(F.UNPACK_SKIP_ROWS,li),lt.pixelStorei(F.UNPACK_SKIP_IMAGES,Va),ht===0&&I.generateMipmaps===!0&&I.mipmapsAutoUpdate===!0&&F.generateMipmap(Et),lt.unbindTexture()},this.initRenderTarget=function(y){Ut.get(y).__webglFramebuffer===void 0&&Wt.setupRenderTarget(y)},this.initTexture=function(y){y.isCubeTexture?Wt.setTextureCube(y,0):y.isData3DTexture?Wt.setTexture3D(y,0):y.isDataArrayTexture||y.isCompressedArrayTexture?Wt.setTexture2DArray(y,0):Wt.setTexture2D(y,0),lt.unbindTexture()},this.resetState=function(){$=0,q=0,tt=null,lt.reset(),ut.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Yi}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorSpace=ae._getDrawingBufferColorSpace(t),e.unpackColorSpace=ae._getUnpackColorSpace()}};var qh=Math.sqrt(3)/2,Zv=n=>{let t=n/6|0;return[n%6+(t&1)*.5,t*qh]},Md=n=>{let t=n/6|0,e=n%6,i=e-(t-(t&1)>>1);return[i,t,-i-t]},ql=(()=>{let n=new Uint8Array(2304);for(let t=0;t<48;t++)for(let e=0;e<48;e++){let i=Md(t),s=Md(e);n[t*48+e]=Math.max(Math.abs(i[0]-s[0]),Math.abs(i[1]-s[1]),Math.abs(i[2]-s[2]))}return n})(),ye=(n,t)=>ql[n*48+t],Mr=Array.from({length:48},(n,t)=>Array.from({length:48},(e,i)=>i).filter(e=>ql[t*48+e]===1)),Ue=Array.from({length:48},(n,t)=>Zv(t)),fe=(n,t)=>Math.hypot(Ue[n][0]-Ue[t][0],Ue[n][1]-Ue[t][1]),pn=(n,t)=>{let e=n/6|0,i=n%6;return t===0?(4+e)*6+i:(3-e)*6+(5-i)};var Me={uKeyDir:{value:new U(.45,.8,.4).normalize()},uKey:{value:new Vt(.84,.78,.68)},uSky:{value:new Vt(.4,.44,.52)},uGround:{value:new Vt(.27,.23,.22)},uRim:{value:new Vt(.6,.6,.7)},uShadow:{value:null},uShadowM:{value:new Jt},uShadowOn:{value:0},uTime:{value:0},uRes:{value:new Qt(1,1)},uLamp:{value:0},uLampP:{value:[0,1,2,3].map(()=>new le(0,0,0,0))},uLampC:{value:new Vt(1,.62,.3)},uExpo:{value:1}},fs=`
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
`;var us="vec3 lin(vec3 c){return pow(c,vec3(2.2));}",Xl=class{constructor(t=1024){let e=new fn(t,t,ki);e.compareFunction=_a,e.minFilter=e.magFilter=ni,this.rt=new _i(t,t,{depthTexture:e,depthBuffer:!0,generateMipmaps:!1}),this.cam=new dr(-6,6,6,-6,.1,40),this.scene=new Rs,this.scene.matrixWorldAutoUpdate=!1,this.on=!0,Me.uShadow.value=e,this.bias=new Jt().set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1)}aim(t,e){let i=this.cam;i.left=-e,i.right=e,i.top=e,i.bottom=-e,i.updateProjectionMatrix(),i.position.copy(Me.uKeyDir.value).multiplyScalar(18).add(t),i.up.set(0,0,-1),i.lookAt(t),i.updateMatrixWorld(),Me.uShadowM.value.multiplyMatrices(this.bias,i.projectionMatrix).multiply(i.matrixWorldInverse)}render(t,e){if(Me.uShadowOn.value=this.on?1:0,!this.on)return;let i=t.getRenderTarget();t.setRenderTarget(this.rt),t.clear(!0,!0,!1),e(this.cam),t.setRenderTarget(i)}};var $v=`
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
}`,Qv=`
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
`,Sd=`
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
 o=vec4(tone(L),1.); }`,wd=`precision highp float; in vec3 vN,vW,vR,vC; in vec4 vM; in float vA; out vec4 o; uniform vec4 uLine; uniform float uFade,uExpo; uniform vec3 uSky,uKey;
void main(){ if(uFade<1.) discard; vec3 c=pow(vC,vec3(2.2))*.16*(uSky+uKey*.6)+vec3(.012,.008,.012); c=mix(c,uLine.rgb,uLine.a); o=vec4(pow(c*uExpo,vec3(1./2.2)),1.); }`,Td="precision highp float; out vec4 o; void main(){o=vec4(1.);}",tx=n=>new Vt().setHex(parseInt(n.slice(1),16),Kn),Ed=n=>{let t=tx(n);return new Vt(t.r**2.2,t.g**2.2,t.b**2.2)},ex=null;function Ad(){let n=(t,e,i)=>new We({glslVersion:Zi,defines:t,vertexShader:$v,fragmentShader:e,side:i});return ex||={main:n({},fs+us+Qv+Sd,Ni),line:n({OUTLINE:1},wd,$e),depth:n({},Td,Ni),pmain:n({PROP:1},fs+us+Sd,Ni),pline:n({PROP:1,OUTLINE:1},wd,$e),pdepth:n({PROP:1},Td,Ni)}}var Rd=n=>({...Me,uS:{value:n},uOut:{value:1.6},uTint:{value:new le(1,1,1,0)},uFlash:{value:new le(1,1,1,0)},uGold:{value:0},uFade:{value:1},uGhost:{value:0},uDeco:{value:1},uLine:{value:new le(0,0,0,0)}});function Sr(n){let t=Rd(n.s),e=Ad(),i=s=>{let r=s.clone();return r.uniforms=t,r};return{u:t,main:i(e.pmain),line:i(e.pline),depth:i(e.pdepth)}}function Cd(n,t){let e=n.face,i={...Rd(n.s),uB:{value:t},uHC:{value:new U(...e.c)},uEP:{value:new le(...e.eye)},uIL:{value:Ed(e.iris[0])},uIR:{value:Ed(e.iris[1]||e.iris[0])},uLid:{value:new Vt(0,0,0)},uEye:{value:new le(1,1,0,0)},uMo:{value:new le(e.mouth,1,0,e.blush??.5)},uLook:{value:new Qt}},s=Ad(),r=a=>{let o=a.clone();return o.uniforms=i,o};return{u:i,main:r(s.main),line:r(s.line),depth:r(s.depth)}}function Pd(n,t,e){let i=new DataView(n.buffer,n.byteOffset,n.byteLength),s=new Int16Array(t*4),r=new Int8Array(t*4),a=new Uint8Array(t*4),o=new Uint8Array(t*4),l=new Uint8Array(t*4);for(let h=0;h<t;h++){let f=h*20,u=h*4;for(let d=0;d<3;d++)s[u+d]=i.getInt16(f+d*2,!0),r[u+d]=i.getInt8(f+8+d);s[u+3]=32767,l[u]=n[f+6],l[u+1]=n[f+7],l[u+2]=i.getInt8(f+11)*2.008;for(let d=0;d<4;d++)a[u+d]=n[f+12+d],o[u+d]=n[f+16+d]}let c=new Si;return c.setAttribute("position",new _e(s,4,!0)),c.setAttribute("aN",new _e(r,4,!0)),c.setAttribute("aC",new _e(a,4,!0)),c.setAttribute("aM",new _e(o,4,!0)),c.setAttribute("aB",new _e(l,4,!0)),c.setIndex(new _e(t<65536?new Uint16Array(e):e,1)),c.boundingSphere=new Ji(new U,99),c}var jl=(function(){var n="b9H79Tebbbe8Fv9Gbb9Gvuuuuueu9Giuuub9Geueu9Giuuueuixkbeeeddddillviebeoweuecj:Gdkr;Neqo9TW9T9VV95dbH9F9F939H79T9F9J9H229F9Jt9VV7bb8A9TW79O9V9Wt9F9KW9J9V9KW9wWVtW949c919M9MWVbeY9TW79O9V9Wt9F9KW9J9V9KW69U9KW949c919M9MWVbdE9TW79O9V9Wt9F9KW9J9V9KW69U9KW949tWG91W9U9JWbiL9TW79O9V9Wt9F9KW9J9V9KWS9P2tWV9p9JtblK9TW79O9V9Wt9F9KW9J9V9KWS9P2tWV9r919HtbvL9TW79O9V9Wt9F9KW9J9V9KWS9P2tWVT949WboY9TW79O9V9Wt9F9KW9J9V9KWS9P2tWVJ9V29VVbrl79IV9Rbwq;X8:kdbk:kYi5ud9:du8Jjjjjbcjq9Rgv8Kjjjjbc9:hodnalTmbcuhoaiRbbgrc;WeGc:Ge9hmbarcsGgwce0mbc9:hoalcufadcd4cbawEgDadfgrcKcaawEgqaraq0Egk6mbaicefhxcj;abad9Uc;WFbGcjdadca0EhmaialfgPar9Rgoadfhsavaoadz:jjjjbgzceVhHcbhOdndninaeaO9nmeaPax9RaD6mdamaeaO9RaOamfgoae6EgAcsfglc9WGhCaAcethXaxaDfhiaOaeaoaeao6E9RhQalcl4cifcd4hLazcjdfaAfhKcbhYabaOad2fg8AhEaHh3incbh5dnawTmbaxaYcd4fRbbh5kcbh8Eazcjdfhqinaih8Fdndndndna5a8Ecet4ciGgoc9:fPdebdkaPa8F9RaA6mrazcjdfa8EaA2fa8FaAz:jjjjb8Aa8FaAfhixdkazcjdfa8EaA2fcbaAz:kjjjb8Aa8FhixekaPa8F9RaL6mva8FaLfhidnaCTmbaPai9RcK6mbaocdtc:q:G:cjbfcj:G:cjbawEhaczhrcbhlinargoc9Wfghaqfhrdndndndndndnaaa8Fahco4fRbbalcoG4ciGcdtfydbPDbedvivvvlvkar9cb83bwar9cb83bbxlkarcbaiRbdai8Xbb9c:c:qj:bw9:9c:q;c1:I1e:d9c:b:c:e1z9:gg9cjjjjjz:dg8J9qE86bbaqaofgrcGfcbaicdfa8J9c8N1:NfghRbbag9cjjjjjw:dg8J9qE86bbarcVfcbaha8J9c8M1:NfghRbbag9cjjjjjl:dg8J9qE86bbarc7fcbaha8J9c8L1:NfghRbbag9cjjjjjd:dg8J9qE86bbarctfcbaha8J9c8K1:NfghRbbag9cjjjjje:dg8J9qE86bbarc91fcbaha8J9c8J1:NfghRbbag9cjjjj;ab:dg8J9qE86bbarc4fcbaha8J9cg1:NfghRbbag9cjjjja:dg8J9qE86bbarc93fcbaha8J9ch1:NfghRbbag9cjjjjz:dgg9qE86bbarc94fcbahag9ca1:NfghRbbai8Xbe9c:c:qj:bw9:9c:q;c1:I1e:d9c:b:c:e1z9:gg9cjjjjjz:dg8J9qE86bbarc95fcbaha8J9c8N1:NfgiRbbag9cjjjjjw:dg8J9qE86bbarc96fcbaia8J9c8M1:NfgiRbbag9cjjjjjl:dg8J9qE86bbarc97fcbaia8J9c8L1:NfgiRbbag9cjjjjjd:dg8J9qE86bbarc98fcbaia8J9c8K1:NfgiRbbag9cjjjjje:dg8J9qE86bbarc99fcbaia8J9c8J1:NfgiRbbag9cjjjj;ab:dg8J9qE86bbarc9:fcbaia8J9cg1:NfgiRbbag9cjjjja:dg8J9qE86bbarcufcbaia8J9ch1:NfgiRbbag9cjjjjz:dgg9qE86bbaiag9ca1:NfhixikaraiRblaiRbbghco4g8Ka8KciSg8KE86bbaqaofgrcGfaiclfa8Kfg8KRbbahcl4ciGg8La8LciSg8LE86bbarcVfa8Ka8Lfg8KRbbahcd4ciGg8La8LciSg8LE86bbarc7fa8Ka8Lfg8KRbbahciGghahciSghE86bbarctfa8Kahfg8KRbbaiRbeghco4g8La8LciSg8LE86bbarc91fa8Ka8Lfg8KRbbahcl4ciGg8La8LciSg8LE86bbarc4fa8Ka8Lfg8KRbbahcd4ciGg8La8LciSg8LE86bbarc93fa8Ka8Lfg8KRbbahciGghahciSghE86bbarc94fa8Kahfg8KRbbaiRbdghco4g8La8LciSg8LE86bbarc95fa8Ka8Lfg8KRbbahcl4ciGg8La8LciSg8LE86bbarc96fa8Ka8Lfg8KRbbahcd4ciGg8La8LciSg8LE86bbarc97fa8Ka8Lfg8KRbbahciGghahciSghE86bbarc98fa8KahfghRbbaiRbigico4g8Ka8KciSg8KE86bbarc99faha8KfghRbbaicl4ciGg8Ka8KciSg8KE86bbarc9:faha8KfghRbbaicd4ciGg8Ka8KciSg8KE86bbarcufaha8KfgrRbbaiciGgiaiciSgiE86bbaraifhixdkaraiRbwaiRbbghcl4g8Ka8KcsSg8KE86bbaqaofgrcGfaicwfa8Kfg8KRbbahcsGghahcsSghE86bbarcVfa8KahfghRbbaiRbeg8Kcl4g8La8LcsSg8LE86bbarc7faha8LfghRbba8KcsGg8Ka8KcsSg8KE86bbarctfaha8KfghRbbaiRbdg8Kcl4g8La8LcsSg8LE86bbarc91faha8LfghRbba8KcsGg8Ka8KcsSg8KE86bbarc4faha8KfghRbbaiRbig8Kcl4g8La8LcsSg8LE86bbarc93faha8LfghRbba8KcsGg8Ka8KcsSg8KE86bbarc94faha8KfghRbbaiRblg8Kcl4g8La8LcsSg8LE86bbarc95faha8LfghRbba8KcsGg8Ka8KcsSg8KE86bbarc96faha8KfghRbbaiRbvg8Kcl4g8La8LcsSg8LE86bbarc97faha8LfghRbba8KcsGg8Ka8KcsSg8KE86bbarc98faha8KfghRbbaiRbog8Kcl4g8La8LcsSg8LE86bbarc99faha8LfghRbba8KcsGg8Ka8KcsSg8KE86bbarc9:faha8KfghRbbaiRbrgicl4g8Ka8KcsSg8KE86bbarcufaha8KfgrRbbaicsGgiaicsSgiE86bbaraifhixekarai8Pbw83bwarai8Pbb83bbaiczfhikdnaoaC9pmbalcdfhlaoczfhraPai9RcL0mekkaoaC6moaimexokaCmva8FTmvkaqaAfhqa8Ecefg8Ecl9hmbkdndndndnawTmbasaYcd4fRbbgociGPlbedrbkaATmdazaYfh8Fazcjdfhhcbh8EaEhaina8FRbbhraahocbhlinaoahalfRbbgqce4cbaqceG9R7arfgr86bbaoadfhoaAalcefgl9hmbkaacefhaa8Fcefh8FahaAfhha8Ecefg8Ecl9hmbxikkaATmeazaYfhaazcjdfhhcbhoceh8EaKh8FinaEaofhlaa8Vbbhrcbhoinala8FaofRbbcwtahaofRbbgqVc;:FiGce4cbaqceG9R7arfgr87bbaladfhlaQaocefgofmbka8FaXfh8FcdhoaacdfhaahaXfhha8EceGhlcbh8EalmbxdkkaATmbaocl4h8EazaYfRbbhqcwhoa3hlinalRbbaotaqVhqalcefhlaocwfgoca9hmbkcbhhaEh8FaKhainazcjdfahfRbbhrcwhoaahlinalRbbaotarVhralaAfhlaocwfgoca9hmbkara8E94aq7hqcbhoa8Fhlinalaqao486bbalcefhlaocwfgoca9hmbka8Fadfh8FaacefhaahcefghaA9hmbkkaEclfhEa3clfh3aYclfgYad6mbkaza8AaAcufad2fadz:jjjjb8AaAaOfhOaihxaimbkc9:hoxdkcbc99aPax9RakSEhoxekc9:hokavcjqf8Kjjjjbaok:bsesu8Jjjjjbc;ae9Rgv8Kjjjjbc9:hodnalaeci9UgrcHf6mbcuhoaiRbbgwc;WeGc;Ge9hmbawcsGgwce0mbavc;abfcFecjez:kjjjb8Aav9cu83iUav9cu83i8Wav9cu83iyav9cu83iaav9cu83iKav9cu83izav9cu83iwav9cu83ibaialfc9WfhDaicefgiarfhqdndnaeci9pmbaqhexekcmcsawceSEhkcbhxcbhmaqhecbhlcbhoindndnaiRbbgrc;Ve0mbavc;abfaoarcu7gPcl4fcsGcitfgwydlhsawydbhzdndnarcsGgwak9pmbavalaPfcsGcdtfydbaxawEhraxawTgHfhxxekdnaeaD9nmbc9:hoxokdndnawcsSmbcehHamawcetfcWfhrxekaecefhrae8SbbgwcFeGhPdndnawcu9mmbarhexekaecvfheaPcFbGhPcrhwdninar8SbbgHcFbGawtaPVhPaHcu9kmearcefhrawcrfgwc8J9hmbxdkkarcefhekcehHaPce4cbaPceG9R7amfhrkarhmkavc;abfaocitfgwarBdbawasBdlavalcdtfarBdbavc;abfaocefcsGcitfgwazBdbawarBdlaocdfhoaHalfhldnadcd9hmbabar87elabas87edabaz87ebabcofhbxdkabarBdwabasBdlabazBdbabcxfhbxekdnarcpe0mbavalaDarcsGfRbbgwcl4gP9RcsGcdtfydbaxcefgsaPEhravalaw9RcsGcdtfydbasaPTgzfgsawcsGgPEhwaPThPdndnadcd9hmbabaw87elabar87edabax87ebcohHxekabawBdwabarBdlabaxBdbcxhHkavalcdtfaxBdbavc;abfaocitfgOarBdbaOaxBdlavalcefglcsGcdtfarBdbavc;abfaocefcsGcitfgOawBdbaOarBdlavalazfglcsGcdtfawBdbavc;abfaocdfcsGcitfgraxBdbarawBdlaocifhoabaHfhbalaPfhlasaPfhxxekdnaeaD9nmbc9:hoxlkaxcbaeRbbgwEgHarc;:eSgrfhsawcsGhOdndnawcl4gAmbascefhzxekashzavalaA9RcsGcdtfydbhskdndnaOmbazcefhxxekazhxavalaw9RcsGcdtfydbhzkdndnarTmbaecefhrxekaecdfhrae8SbegPcFeGhwdnaPcu9kmbaecofhHawcFbGhwcrhedninar8SbbgPcFbGaetawVhwaPcu9kmearcefhraecrfgec8J9hmbkaHhrxekarcefhrkawce4cbawceG9R7amfgmhHkdndnaAcsSmbarhwxekarcefhwar8SbbgecFeGhPdnaecu9kmbarcvfhsaPcFbGhPcrhedninaw8SbbgrcFbGaetaPVhParcu9kmeawcefhwaecrfgec8J9hmbkashwxekawcefhwkaPce4cbaPceG9R7amfgmhskdndnaOcsSmbawhexekawcefheaw8SbbgrcFeGhPdnarcu9kmbawcvfhzaPcFbGhPcrhrdninae8SbbgwcFbGartaPVhPawcu9kmeaecefhearcrfgrc8J9hmbkazhexekaecefhekaPce4cbaPceG9R7amfgmhzkdndnadcd9hmbabaz87elabas87edabaH87ebcohrxekabazBdwabasBdlabaHBdbcxhrkavc;abfaocitfgwasBdbawaHBdlavalcdtfaHBdbavc;abfaocefcsGcitfgwazBdbawasBdlavalcefglcsGcdtfasBdbavc;abfaocdfcsGcitfgwaHBdbawazBdlavalaATaAcsSVfglcsGcdtfazBdbalaOTaOcsSVfhlaocifhoabarfhbkaocsGhoalcsGhlaicefgiaq6mbkkcbc99aeaDSEhokavc;aef8Kjjjjbaok:clevu8Jjjjjbcz9Rhvdnalaecvf9pmbc9:skdnaiRbbc;:eGc;qeSmbcuskav9cb83iwaicefhoaialfc98fhrdnaeTmbdnadcdSmbcbhwindnaoar6mbc9:skaocefhlao8SbbgicFeGhddndnaicu9mmbalhoxekaocvfhoadcFbGhdcrhidninal8SbbgDcFbGaitadVhdaDcu9kmealcefhlaicrfgic8J9hmbxdkkalcefhokabawcdtfadc8Etc8F91adcd47avcwfadceGcdtVglydbfgiBdbalaiBdbawcefgwae9hmbxdkkcbhwindnaoar6mbc9:skaocefhlao8SbbgicFeGhddndnaicu9mmbalhoxekaocvfhoadcFbGhdcrhidninal8SbbgDcFbGaitadVhdaDcu9kmealcefhlaicrfgic8J9hmbxdkkalcefhokabawcetfadc8Etc8F91adcd47avcwfadceGcdtVglydbfgi87ebalaiBdbawcefgwae9hmbkkcbc99aoarSEk:Lvoeue99dud99eud99dndnadcl9hmbaeTmeindndnabcdfgd8Sbb:Yab8Sbbgi:Ygl:l:tabcefgv8Sbbgo:Ygr:l:tgwJbb;:9cawawNJbbbbawawJbbbb9GgDEgq:mgkaqaicb9iEalMgwawNakaqaocb9iEarMgqaqNMM:r:vglNJbbbZJbbb:;aDEMgr:lJbbb9p9DTmbar:Ohixekcjjjj94hikadai86bbdndnaqalNJbbbZJbbb:;aqJbbbb9GEMgq:lJbbb9p9DTmbaq:Ohdxekcjjjj94hdkavad86bbdndnawalNJbbbZJbbb:;awJbbbb9GEMgw:lJbbb9p9DTmbaw:Ohdxekcjjjj94hdkabad86bbabclfhbaecufgembxdkkaeTmbindndnabclfgd8Ueb:Yab8Uebgi:Ygl:l:tabcdfgv8Uebgo:Ygr:l:tgwJb;:FSawawNJbbbbawawJbbbb9GgDEgq:mgkaqaicb9iEalMgwawNakaqaocb9iEarMgqaqNMM:r:vglNJbbbZJbbb:;aDEMgr:lJbbb9p9DTmbar:Ohixekcjjjj94hikadai87ebdndnaqalNJbbbZJbbb:;aqJbbbb9GEMgq:lJbbb9p9DTmbaq:Ohdxekcjjjj94hdkavad87ebdndnawalNJbbbZJbbb:;awJbbbb9GEMgw:lJbbb9p9DTmbaw:Ohdxekcjjjj94hdkabad87ebabcwfhbaecufgembkkk:4ioiue99dud99dud99dnaeTmbcbhiabhlindndnal8Uebgv:YgoJ:ji:1Salcof8UebgrciVgw:Y:vgDNJbbbZJbbb:;avcu9kEMgq:lJbbb9p9DTmbaq:Ohkxekcjjjj94hkkalclf8Uebhvalcdf8UebhxalarcefciGcetfak87ebdndnax:YgqaDNJbbbZJbbb:;axcu9kEMgm:lJbbb9p9DTmbam:Ohxxekcjjjj94hxkabaiarciGgkfcd7cetfax87ebdndnav:YgmaDNJbbbZJbbb:;avcu9kEMgP:lJbbb9p9DTmbaP:Ohvxekcjjjj94hvkalarcufciGcetfav87ebdndnawaw2:ZgPaPMaoaoN:taqaqN:tamamN:tgoJbbbbaoJbbbb9GE:raDNJbbbZMgD:lJbbb9p9DTmbaD:Ohrxekcjjjj94hrkalakcetfar87ebalcwfhlaiclfhiaecufgembkkk9mbdnadcd4ae2gdTmbinababydbgecwtcw91:Yaece91cjjj98Gcjjj;8if::NUdbabclfhbadcufgdmbkkk:Tvirud99eudndnadcl9hmbaeTmeindndnabRbbgiabcefgl8Sbbgvabcdfgo8Sbbgrf9R:YJbbuJabcifgwRbbgdce4adVgDcd4aDVgDcl4aDVgD:Z:vgqNJbbbZMgk:lJbbb9p9DTmbak:Ohxxekcjjjj94hxkaoax86bbdndnaraif:YaqNJbbbZMgk:lJbbb9p9DTmbak:Ohoxekcjjjj94hokalao86bbdndnavaifar9R:YaqNJbbbZMgk:lJbbb9p9DTmbak:Ohixekcjjjj94hikabai86bbdndnaDadcetGadceGV:ZaqNJbbbZMgq:lJbbb9p9DTmbaq:Ohdxekcjjjj94hdkawad86bbabclfhbaecufgembxdkkaeTmbindndnab8Vebgiabcdfgl8Uebgvabclfgo8Uebgrf9R:YJbFu9habcofgw8Vebgdce4adVgDcd4aDVgDcl4aDVgDcw4aDVgD:Z:vgqNJbbbZMgk:lJbbb9p9DTmbak:Ohxxekcjjjj94hxkaoax87ebdndnaraif:YaqNJbbbZMgk:lJbbb9p9DTmbak:Ohoxekcjjjj94hokalao87ebdndnavaifar9R:YaqNJbbbZMgk:lJbbb9p9DTmbak:Ohixekcjjjj94hikabai87ebdndnaDadcetGadceGV:ZaqNJbbbZMgq:lJbbb9p9DTmbaq:Ohdxekcjjjj94hdkawad87ebabcwfhbaecufgembkkk9teiucbcbyd:K:G:cjbgeabcifc98GfgbBd:K:G:cjbdndnabZbcztgd9nmbcuhiabad9RcFFifcz4nbcuSmekaehikaik;LeeeudndnaeabVciGTmbabhixekdndnadcz9pmbabhixekabhiinaiaeydbBdbaiclfaeclfydbBdbaicwfaecwfydbBdbaicxfaecxfydbBdbaeczfheaiczfhiadc9Wfgdcs0mbkkadcl6mbinaiaeydbBdbaeclfheaiclfhiadc98fgdci0mbkkdnadTmbinaiaeRbb86bbaicefhiaecefheadcufgdmbkkabk;aeedudndnabciGTmbabhixekaecFeGc:b:c:ew2hldndnadcz9pmbabhixekabhiinaialBdbaicxfalBdbaicwfalBdbaiclfalBdbaiczfhiadc9Wfgdcs0mbkkadcl6mbinaialBdbaiclfhiadc98fgdci0mbkkdnadTmbinaiae86bbaicefhiadcufgdmbkkabkk83dbcj:Gdk8Kbbbbdbbblbbbwbbbbbbbebbbdbbblbbbwbbbbc:K:Gdkl8W:qbb",t="b9H79TebbbeKl9Gbb9Gvuuuuueu9Giuuub9Geueuixkbbebeeddddilve9Weeeviebeoweuecj:Gdkr;Neqo9TW9T9VV95dbH9F9F939H79T9F9J9H229F9Jt9VV7bb8A9TW79O9V9Wt9F9KW9J9V9KW9wWVtW949c919M9MWVbdY9TW79O9V9Wt9F9KW9J9V9KW69U9KW949c919M9MWVblE9TW79O9V9Wt9F9KW9J9V9KW69U9KW949tWG91W9U9JWbvL9TW79O9V9Wt9F9KW9J9V9KWS9P2tWV9p9JtboK9TW79O9V9Wt9F9KW9J9V9KWS9P2tWV9r919HtbrL9TW79O9V9Wt9F9KW9J9V9KWS9P2tWVT949WbwY9TW79O9V9Wt9F9KW9J9V9KWS9P2tWVJ9V29VVbDl79IV9Rbqq:I9Dklbzik94evu8Jjjjjbcz9Rhbcbheincbhdcbhiinabcwfadfaicjuaead4ceGglE86bbaialfhiadcefgdcw9hmbkaeai86b:q:W:cjbaecitab8Piw83i:q:G:cjbaecefgecjd9hmbkk:SBlEud97dur978Jjjjjbcj;kb9Rgv8Kjjjjbc9:hodnalTmbcuhoaiRbbgrc;WeGc:Ge9hmbarcsGgwce0mbc9:hoalcufadcd4cbawEgDadfgrcKcaawEgqaraq0Egk6mbaialfgxar9RhodnadTgmmbavaoad;8qbbkaicefhPcj;abad9Uc;WFbGcjdadca0EhsdndndnadTmbaoadfhzcbhHinaeaH9nmdaxaP9RaD6miabaHad2fgOavcjdfasaeaH9RaHasfae6EgAaAcsfgoc9WGgCSEhXaPaDfhQaocl4cifcd4hLavcj;cbfaCcetfhKavcj;cbfaCci2fhYavcj;cbfaCfh8AcbhEaoc;ab6h3incbh5dnawTmbaPaEcd4fRbbh5kcbh8Eavcj;cbfh8Findndndndna5a8Ecet4ciGgoc9:fPdebdkaxaQ9RaC6mwdnaCTmbavcj;cbfa8EaC2faQaC;8qbbkaQaAfhQxdkaCTmeavcj;cbfa8EaC2fcbaC;8kbxekaxaQ9RaL6moaoclVcbawEhraQaLfhocbhidna3mbaxao9Rc;Gb6mbcbhlina8FalfhidndndndndndnaQalco4fRbbgqciGarfPDbedibledibkaipxbbbbbbbbbbbbbbbbpklbxlkaiaopbblaopbbbgaclp:meaapmbzeHdOiAlCvXoQrLgacdp:meaapmbzeHdOiAlCvXoQrLpxiiiiiiiiiiiiiiiip9oghpxiiiiiiiiiiiiiiiip8Jgap5b9cjF;8;4;W;G;ab9:9cU1:Nggcitpbi:q:G:cjbagRb:q:W:cjbggpsaap5e9cjF;8;4;W;G;ab9:9cU1:Ng8Jcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPahaap9spklbagaoclffa8JRb:q:W:cjbfhoxikaiaopbbwaopbbbgaclp:meaapmbzeHdOiAlCvXoQrLpxssssssssssssssssp9oghpxssssssssssssssssp8Jgap5b9cjF;8;4;W;G;ab9:9cU1:Nggcitpbi:q:G:cjbagRb:q:W:cjbggpsaap5e9cjF;8;4;W;G;ab9:9cU1:Ng8Jcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPahaap9spklbagaocwffa8JRb:q:W:cjbfhoxdkaiaopbbbpklbaoczfhoxekaiaopbbdaoRbbggcitpbi:q:G:cjbagRb:q:W:cjbggpsaoRbeg8Jcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPpklbagaocdffa8JRb:q:W:cjbfhokdndndndndndnaqcd4ciGarfPDbedibledibkaiczfpxbbbbbbbbbbbbbbbbpklbxlkaiczfaopbblaopbbbgaclp:meaapmbzeHdOiAlCvXoQrLgacdp:meaapmbzeHdOiAlCvXoQrLpxiiiiiiiiiiiiiiiip9oghpxiiiiiiiiiiiiiiiip8Jgap5b9cjF;8;4;W;G;ab9:9cU1:Nggcitpbi:q:G:cjbagRb:q:W:cjbggpsaap5e9cjF;8;4;W;G;ab9:9cU1:Ng8Jcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPahaap9spklbagaoclffa8JRb:q:W:cjbfhoxikaiczfaopbbwaopbbbgaclp:meaapmbzeHdOiAlCvXoQrLpxssssssssssssssssp9oghpxssssssssssssssssp8Jgap5b9cjF;8;4;W;G;ab9:9cU1:Nggcitpbi:q:G:cjbagRb:q:W:cjbggpsaap5e9cjF;8;4;W;G;ab9:9cU1:Ng8Jcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPahaap9spklbagaocwffa8JRb:q:W:cjbfhoxdkaiczfaopbbbpklbaoczfhoxekaiczfaopbbdaoRbbggcitpbi:q:G:cjbagRb:q:W:cjbggpsaoRbeg8Jcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPpklbagaocdffa8JRb:q:W:cjbfhokdndndndndndnaqcl4ciGarfPDbedibledibkaicafpxbbbbbbbbbbbbbbbbpklbxlkaicafaopbblaopbbbgaclp:meaapmbzeHdOiAlCvXoQrLgacdp:meaapmbzeHdOiAlCvXoQrLpxiiiiiiiiiiiiiiiip9oghpxiiiiiiiiiiiiiiiip8Jgap5b9cjF;8;4;W;G;ab9:9cU1:Nggcitpbi:q:G:cjbagRb:q:W:cjbggpsaap5e9cjF;8;4;W;G;ab9:9cU1:Ng8Jcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPahaap9spklbagaoclffa8JRb:q:W:cjbfhoxikaicafaopbbwaopbbbgaclp:meaapmbzeHdOiAlCvXoQrLpxssssssssssssssssp9oghpxssssssssssssssssp8Jgap5b9cjF;8;4;W;G;ab9:9cU1:Nggcitpbi:q:G:cjbagRb:q:W:cjbggpsaap5e9cjF;8;4;W;G;ab9:9cU1:Ng8Jcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPahaap9spklbagaocwffa8JRb:q:W:cjbfhoxdkaicafaopbbbpklbaoczfhoxekaicafaopbbdaoRbbggcitpbi:q:G:cjbagRb:q:W:cjbggpsaoRbeg8Jcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPpklbagaocdffa8JRb:q:W:cjbfhokdndndndndndnaqco4arfPDbedibledibkaic8Wfpxbbbbbbbbbbbbbbbbpklbxlkaic8Wfaopbblaopbbbgaclp:meaapmbzeHdOiAlCvXoQrLgacdp:meaapmbzeHdOiAlCvXoQrLpxiiiiiiiiiiiiiiiip9oghpxiiiiiiiiiiiiiiiip8Jgap5b9cjF;8;4;W;G;ab9:9cU1:Ngicitpbi:q:G:cjbaiRb:q:W:cjbgipsaap5e9cjF;8;4;W;G;ab9:9cU1:Ngqcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPahaap9spklbaiaoclffaqRb:q:W:cjbfhoxikaic8Wfaopbbwaopbbbgaclp:meaapmbzeHdOiAlCvXoQrLpxssssssssssssssssp9oghpxssssssssssssssssp8Jgap5b9cjF;8;4;W;G;ab9:9cU1:Ngicitpbi:q:G:cjbaiRb:q:W:cjbgipsaap5e9cjF;8;4;W;G;ab9:9cU1:Ngqcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPahaap9spklbaiaocwffaqRb:q:W:cjbfhoxdkaic8Wfaopbbbpklbaoczfhoxekaic8WfaopbbdaoRbbgicitpbi:q:G:cjbaiRb:q:W:cjbgipsaoRbegqcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPpklbaiaocdffaqRb:q:W:cjbfhokalc;abfhialcjefaC0meaihlaxao9Rc;Fb0mbkkdnaiaC9pmbaici4hlinaxao9RcK6mwa8FaifhqdndndndndndnaQaico4fRbbalcoG4ciGarfPDbedibledibkaqpxbbbbbbbbbbbbbbbbpkbbxlkaqaopbblaopbbbgaclp:meaapmbzeHdOiAlCvXoQrLgacdp:meaapmbzeHdOiAlCvXoQrLpxiiiiiiiiiiiiiiiip9oghpxiiiiiiiiiiiiiiiip8Jgap5b9cjF;8;4;W;G;ab9:9cU1:Nggcitpbi:q:G:cjbagRb:q:W:cjbggpsaap5e9cjF;8;4;W;G;ab9:9cU1:Ng8Jcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPahaap9spkbbagaoclffa8JRb:q:W:cjbfhoxikaqaopbbwaopbbbgaclp:meaapmbzeHdOiAlCvXoQrLpxssssssssssssssssp9oghpxssssssssssssssssp8Jgap5b9cjF;8;4;W;G;ab9:9cU1:Nggcitpbi:q:G:cjbagRb:q:W:cjbggpsaap5e9cjF;8;4;W;G;ab9:9cU1:Ng8Jcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPahaap9spkbbagaocwffa8JRb:q:W:cjbfhoxdkaqaopbbbpkbbaoczfhoxekaqaopbbdaoRbbggcitpbi:q:G:cjbagRb:q:W:cjbggpsaoRbeg8Jcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPpkbbagaocdffa8JRb:q:W:cjbfhokalcdfhlaiczfgiaC6mbkkaohQaoTmoka8FaCfh8Fa8Ecefg8Ecl9hmbkdndndndnawTmbazaEcd4fRbbglciGPlbedwbkaCTmdaXaEfhlavaEfpbdbh8Kcbhoinalavcj;cbfaofpblbg8La8Aaofpblbg8MpmbzeHdOiAlCvXoQrLg8NaKaofpblbgyaYaofpblbg8PpmbzeHdOiAlCvXoQrLgIpmbezHdiOAlvCXorQLgacep9Taapxeeeeeeeeeeeeeeeeghp9op9Hp9rgaa8Kp9Ug8Kp9Abbbaladfgla8Kaaaapmlvorlvorlvorlvorp9Ug8Kp9Abbbaladfgla8KaaaapmwDqkwDqkwDqkwDqkp9Ug8Kp9Abbbaladfgla8KaaaapmxmPsxmPsxmPsxmPsp9Ug8Kp9Abbbaladfgla8Ka8NaIpmwDKYqk8AExm35Ps8E8Fgacep9Taaahp9op9Hp9rgap9Ug8Kp9Abbbaladfgla8Kaaaapmlvorlvorlvorlvorp9Ug8Kp9Abbbaladfgla8KaaaapmwDqkwDqkwDqkwDqkp9Ug8Kp9Abbbaladfgla8KaaaapmxmPsxmPsxmPsxmPsp9Ug8Kp9Abbbaladfgla8Ka8La8MpmwKDYq8AkEx3m5P8Es8Fg8Laya8PpmwKDYq8AkEx3m5P8Es8Fg8MpmbezHdiOAlvCXorQLgacep9Taaahp9op9Hp9rgap9Ug8Kp9Abbbaladfgla8Kaaaapmlvorlvorlvorlvorp9Ug8Kp9Abbbaladfgla8KaaaapmwDqkwDqkwDqkwDqkp9Ug8Kp9Abbbaladfgla8KaaaapmxmPsxmPsxmPsxmPsp9Ug8Kp9Abbbaladfgla8Ka8La8MpmwDKYqk8AExm35Ps8E8Fgacep9Taaahp9op9Hp9rgap9Ughp9Abbbaladfglahaaaapmlvorlvorlvorlvorp9Ughp9AbbbaladfglahaaaapmwDqkwDqkwDqkwDqkp9Ughp9AbbbaladfglahaaaapmxmPsxmPsxmPsxmPsp9Ug8Kp9AbbbaladfhlaoczfgoaC6mbxikkaCTmeaXaEfhlavaEfpbdbh8Kcbhoinalavcj;cbfaofpblbg8La8Aaofpblbg8MpmbzeHdOiAlCvXoQrLg8NaKaofpblbgyaYaofpblbg8PpmbzeHdOiAlCvXoQrLgIpmbezHdiOAlvCXorQLgacep:neaapxebebebebebebebebghp9op:bep9rgaa8Kp:oeg8Kp9Abbbaladfgla8Kaaaapmlvorlvorlvorlvorp:oeg8Kp9Abbbaladfgla8KaaaapmwDqkwDqkwDqkwDqkp:oeg8Kp9Abbbaladfgla8KaaaapmxmPsxmPsxmPsxmPsp:oeg8Kp9Abbbaladfgla8Ka8NaIpmwDKYqk8AExm35Ps8E8Fgacep:neaaahp9op:bep9rgap:oeg8Kp9Abbbaladfgla8Kaaaapmlvorlvorlvorlvorp:oeg8Kp9Abbbaladfgla8KaaaapmwDqkwDqkwDqkwDqkp:oeg8Kp9Abbbaladfgla8KaaaapmxmPsxmPsxmPsxmPsp:oeg8Kp9Abbbaladfgla8Ka8La8MpmwKDYq8AkEx3m5P8Es8Fg8Laya8PpmwKDYq8AkEx3m5P8Es8Fg8MpmbezHdiOAlvCXorQLgacep:neaaahp9op:bep9rgap:oeg8Kp9Abbbaladfgla8Kaaaapmlvorlvorlvorlvorp:oeg8Kp9Abbbaladfgla8KaaaapmwDqkwDqkwDqkwDqkp:oeg8Kp9Abbbaladfgla8KaaaapmxmPsxmPsxmPsxmPsp:oeg8Kp9Abbbaladfgla8Ka8La8MpmwDKYqk8AExm35Ps8E8Fgacep:neaaahp9op:bep9rgap:oeghp9Abbbaladfglahaaaapmlvorlvorlvorlvorp:oeghp9AbbbaladfglahaaaapmwDqkwDqkwDqkwDqkp:oeghp9AbbbaladfglahaaaapmxmPsxmPsxmPsxmPsp:oeg8Kp9AbbbaladfhlaoczfgoaC6mbxdkkaCTmbaXaEfhrcbhocbalcl4gl9Rc8FGhiavaEfpbdbhhinaravcj;cbfaofpblbg8Ka8Aaofpblbg8LpmbzeHdOiAlCvXoQrLg8MaKaofpblbg8NaYaofpblbgypmbzeHdOiAlCvXoQrLg8PpmbezHdiOAlvCXorQLgaaip:Reaaalp:Tep9qgaahp9rghp9Abbbaradfgrahaaaapmlvorlvorlvorlvorp9rghp9AbbbaradfgrahaaaapmwDqkwDqkwDqkwDqkp9rghp9AbbbaradfgrahaaaapmxmPsxmPsxmPsxmPsp9rghp9Abbbaradfgraha8Ma8PpmwDKYqk8AExm35Ps8E8Fgaaip:Reaaalp:Tep9qgap9rghp9Abbbaradfgrahaaaapmlvorlvorlvorlvorp9rghp9AbbbaradfgrahaaaapmwDqkwDqkwDqkwDqkp9rghp9AbbbaradfgrahaaaapmxmPsxmPsxmPsxmPsp9rghp9Abbbaradfgraha8Ka8LpmwKDYq8AkEx3m5P8Es8Fg8Ka8NaypmwKDYq8AkEx3m5P8Es8Fg8LpmbezHdiOAlvCXorQLgaaip:Reaaalp:Tep9qgap9rghp9Abbbaradfgrahaaaapmlvorlvorlvorlvorp9rghp9AbbbaradfgrahaaaapmwDqkwDqkwDqkwDqkp9rghp9AbbbaradfgrahaaaapmxmPsxmPsxmPsxmPsp9rghp9Abbbaradfgraha8Ka8LpmwDKYqk8AExm35Ps8E8Fgaaip:Reaaalp:Tep9qgap9rghp9Abbbaradfgrahaaaapmlvorlvorlvorlvorp9rghp9AbbbaradfgrahaaaapmwDqkwDqkwDqkwDqkp9rghp9AbbbaradfgrahaaaapmxmPsxmPsxmPsxmPsp9rghp9AbbbaradfhraoczfgoaC6mbkkaEclfgEad6mbkdnaXavcjdf9hmbaAad2goTmbaOavcjdfao;8qbbkdnammbavaXaAcufad2fad;8qbbkaAaHfhHc9:hoaQhPaQmbxlkkaeTmbaDalfhrcbhocuhlinaralaD9RglfaD6mdasaeao9Raoasfae6Eaofgoae6mbkaial9RhPkcbc99axaP9RakSEhoxekc9:hokavcj;kbf8Kjjjjbaokwbz:bjjjbkpPesu8Jjjjjbc;ae9Rgv8Kjjjjbc9:hodnalaeci9UgrcHf6mbcuhoaiRbbgwc;WeGc;Ge9hmbawcsGgwce0mbavc;abfcFecje;8kbav9cu83iUav9cu83i8Wav9cu83iyav9cu83iaav9cu83iKav9cu83izav9cu83iwav9cu83ibaialfc9WfhDaicefgiarfhqdndnaeci9pmbaqhexekcmcsawceSEhkcbhxcbhmaqhecbhlcbhoindndnaiRbbgrc;Ve0mbavc;abfaoarcu7gPcl4fcsGcitfgwydlhsawydbhzdndnarcsGgwak9pmbavalaPfcsGcdtfydbaxawEhraxawTgHfhxxekdnaeaD9nmbc9:hoxokdndnawcsSmbcehHamawcetfcWfhrxekaecefhrae8SbbgwcFeGhPdndnawcu9mmbarhexekaecvfheaPcFbGhPcrhwdninar8SbbgHcFbGawtaPVhPaHcu9kmearcefhrawcrfgwc8J9hmbxdkkarcefhekcehHaPce4cbaPceG9R7amfhrkarhmkavc;abfaocitfgwarBdbawasBdlavalcdtfarBdbavc;abfaocefcsGcitfgwazBdbawarBdlaocdfhoaHalfhldnadcd9hmbabar87elabas87edabaz87ebabcofhbxdkabarBdwabasBdlabazBdbabcxfhbxekdnarcpe0mbavalaDarcsGfRbbgwcl4gP9RcsGcdtfydbaxcefgsaPEhravalaw9RcsGcdtfydbasaPTgzfgsawcsGgPEhwaPThPdndnadcd9hmbabaw87elabar87edabax87ebcohHxekabawBdwabarBdlabaxBdbcxhHkavalcdtfaxBdbavc;abfaocitfgOarBdbaOaxBdlavalcefglcsGcdtfarBdbavc;abfaocefcsGcitfgOawBdbaOarBdlavalazfglcsGcdtfawBdbavc;abfaocdfcsGcitfgraxBdbarawBdlaocifhoabaHfhbalaPfhlasaPfhxxekdnaeaD9nmbc9:hoxlkaxcbaeRbbgwEgHarc;:eSgrfhsawcsGhOdndnawcl4gAmbascefhzxekashzavalaA9RcsGcdtfydbhskdndnaOmbazcefhxxekazhxavalaw9RcsGcdtfydbhzkdndnarTmbaecefhrxekaecdfhrae8SbegPcFeGhwdnaPcu9kmbaecofhHawcFbGhwcrhedninar8SbbgPcFbGaetawVhwaPcu9kmearcefhraecrfgec8J9hmbkaHhrxekarcefhrkawce4cbawceG9R7amfgmhHkdndnaAcsSmbarhwxekarcefhwar8SbbgecFeGhPdnaecu9kmbarcvfhsaPcFbGhPcrhedninaw8SbbgrcFbGaetaPVhParcu9kmeawcefhwaecrfgec8J9hmbkashwxekawcefhwkaPce4cbaPceG9R7amfgmhskdndnaOcsSmbawhexekawcefheaw8SbbgrcFeGhPdnarcu9kmbawcvfhzaPcFbGhPcrhrdninae8SbbgwcFbGartaPVhPawcu9kmeaecefhearcrfgrc8J9hmbkazhexekaecefhekaPce4cbaPceG9R7amfgmhzkdndnadcd9hmbabaz87elabas87edabaH87ebcohrxekabazBdwabasBdlabaHBdbcxhrkavc;abfaocitfgwasBdbawaHBdlavalcdtfaHBdbavc;abfaocefcsGcitfgwazBdbawasBdlavalcefglcsGcdtfasBdbavc;abfaocdfcsGcitfgwaHBdbawazBdlavalaATaAcsSVfglcsGcdtfazBdbalaOTaOcsSVfhlaocifhoabarfhbkaocsGhoalcsGhlaicefgiaq6mbkkcbc99aeaDSEhokavc;aef8Kjjjjbaok:clevu8Jjjjjbcz9Rhvdnalaecvf9pmbc9:skdnaiRbbc;:eGc;qeSmbcuskav9cb83iwaicefhoaialfc98fhrdnaeTmbdnadcdSmbcbhwindnaoar6mbc9:skaocefhlao8SbbgicFeGhddndnaicu9mmbalhoxekaocvfhoadcFbGhdcrhidninal8SbbgDcFbGaitadVhdaDcu9kmealcefhlaicrfgic8J9hmbxdkkalcefhokabawcdtfadc8Etc8F91adcd47avcwfadceGcdtVglydbfgiBdbalaiBdbawcefgwae9hmbxdkkcbhwindnaoar6mbc9:skaocefhlao8SbbgicFeGhddndnaicu9mmbalhoxekaocvfhoadcFbGhdcrhidninal8SbbgDcFbGaitadVhdaDcu9kmealcefhlaicrfgic8J9hmbxdkkalcefhokabawcetfadc8Etc8F91adcd47avcwfadceGcdtVglydbfgi87ebalaiBdbawcefgwae9hmbkkcbc99aoarSEk;Toio97eue97aec98Ghedndnadcl9hmbaeTmecbhdinababpbbbgicKp:RecKp:Sep;6eglaicwp:RecKp:Sep;6ealp;Geaiczp:RecKp:Sep;6egvp;Gep;Kep;Legopxbbbbbbbbbbbbbbbbp:2egralpxbbbjbbbjbbbjbbbjgwp9op9rp;Keglpxbb;:9cbb;:9cbb;:9cbb;:9calalp;Meaoaop;Meavaravawp9op9rp;Keglalp;Mep;Kep;Kep;Jep;Negvp;Mepxbbn0bbn0bbn0bbn0grp;KepxFbbbFbbbFbbbFbbbp9oaipxbbbFbbbFbbbFbbbFp9op9qalavp;Mearp;Kecwp:RepxbFbbbFbbbFbbbFbbp9op9qaoavp;Mearp;Keczp:RepxbbFbbbFbbbFbbbFbp9op9qpkbbabczfhbadclfgdae6mbxdkkaeTmbcbhdinabczfgDaDpbbbgipxbbbbbbFFbbbbbbFFgwp9oabpbbbgoaipmbediwDqkzHOAKY8AEgvczp:Reczp:Sep;6eglaoaipmlvorxmPsCXQL358E8FpxFubbFubbFubbFubbp9op;6eavczp:Sep;6egvp;Gealp;Gep;Kep;Legipxbbbbbbbbbbbbbbbbp:2egralpxbbbjbbbjbbbjbbbjgqp9op9rp;Keglpxb;:FSb;:FSb;:FSb;:FSalalp;Meaiaip;Meavaravaqp9op9rp;Keglalp;Mep;Kep;Kep;Jep;Negvp;Mepxbbn0bbn0bbn0bbn0grp;KepxFFbbFFbbFFbbFFbbp9oaiavp;Mearp;Keczp:Rep9qgialavp;Mearp;KepxFFbbFFbbFFbbFFbbp9oglpmwDKYqk8AExm35Ps8E8Fp9qpkbbabaoawp9oaialpmbezHdiOAlvCXorQLp9qpkbbabcafhbadclfgdae6mbkkk;2ileue97euo97dnaec98GgiTmbcbheinabcKfpx:ji:1S:ji:1S:ji:1S:ji:1SabpbbbglabczfgvpbbbgopmlvorxmPsCXQL358E8Fgrczp:Segwpxibbbibbbibbbibbbp9qp;6egDp;NegqaDaDp;MegDaDp;KealaopmbediwDqkzHOAKY8AEgDczp:Reczp:Sep;6eglalp;MeaDczp:Sep;6egoaop;Mearczp:Reczp:Sep;6egrarp;Mep;Kep;Kep;Lepxbbbbbbbbbbbbbbbbp:4ep;Jep;Mepxbbn0bbn0bbn0bbn0gDp;KepxFFbbFFbbFFbbFFbbgkp9oaqaop;MeaDp;Keczp:Rep9qgoaqalp;MeaDp;Keakp9oaqarp;MeaDp;Keczp:Rep9qgDpmwDKYqk8AExm35Ps8E8Fglp5eawclp:RegqpEi:T:j83ibavalp5baqpEd:T:j83ibabcwfaoaDpmbezHdiOAlvCXorQLgDp5eaqpEe:T:j83ibabaDp5baqpEb:T:j83ibabcafhbaeclfgeai6mbkkkuee97dnadcd4ae2c98GgeTmbcbhdinababpbbbgicwp:Recwp:Sep;6eaicep:SepxbbjFbbjFbbjFbbjFp9opxbbjZbbjZbbjZbbjZp:Uep;Mepkbbabczfhbadclfgdae6mbkkk:Sodw97euaec98Ghedndnadcl9hmbaeTmecbhdinabpxbbuJbbuJbbuJbbuJabpbbbgicKp:TeglaicYp:Tep9qgvcdp:Teavp9qgvclp:Teavp9qgop;6ep;Negvaicwp:RecKp:SegraipxFbbbFbbbFbbbFbbbgwp9ogDp:Uep;6ep;Mepxbbn0bbn0bbn0bbn0gqp;Kecwp:RepxbFbbbFbbbFbbbFbbp9oavaDarp:Xeaiczp:RecKp:Segip:Uep;6ep;Meaqp;Keawp9op9qavaDaraip:Uep:Xep;6ep;Meaqp;Keczp:RepxbbFbbbFbbbFbbbFbp9op9qavaoalcep:Rep9oalpxebbbebbbebbbebbbp9op9qp;6ep;Meaqp;KecKp:Rep9qpkbbabczfhbadclfgdae6mbxdkkaeTmbcbhdinabczfgkpxbFu9hbFu9hbFu9hbFu9habpbbbglakpbbbgrpmlvorxmPsCXQL358E8Fgvczp:TegqavcHp:Tep9qgicdp:Teaip9qgiclp:Teaip9qgicwp:Teaip9qgop;6ep;NegialarpmbediwDqkzHOAKY8AEgDpxFFbbFFbbFFbbFFbbglp9ograDczp:Segwp:Ueavczp:Reczp:SegDp:Xep;6ep;Mepxbbn0bbn0bbn0bbn0gvp;Kealp9oaiarawaDp:Uep:Xep;6ep;Meavp;Keczp:Rep9qgwaiaoaqcep:Rep9oaqpxebbbebbbebbbebbbp9op9qp;6ep;Meavp;Keczp:ReaiaDarp:Uep;6ep;Meavp;Kealp9op9qgipmwDKYqk8AExm35Ps8E8FpkbbabawaipmbezHdiOAlvCXorQLpkbbabcafhbadclfgdae6mbkkk9teiucbcbydj:G:cjbgeabcifc98GfgbBdj:G:cjbdndnabZbcztgd9nmbcuhiabad9RcFFifcz4nbcuSmekaehikaikkxebcj:Gdklz:zbb",e=new Uint8Array([0,97,115,109,1,0,0,0,1,4,1,96,0,0,3,3,2,0,0,5,3,1,0,1,12,1,0,10,22,2,12,0,65,0,65,0,65,0,252,10,0,0,11,7,0,65,0,253,15,26,11]),i=new Uint8Array([32,0,65,2,1,106,34,33,3,128,11,4,13,64,6,253,10,7,15,116,127,5,8,12,40,16,19,54,20,9,27,255,113,17,42,67,24,23,146,148,18,14,22,45,70,69,56,114,101,21,25,63,75,136,108,28,118,29,73,115]);if(typeof WebAssembly!="object")return{supported:!1};var s=WebAssembly.validate(e)?o(t):o(n),r,a=WebAssembly.instantiate(s,{}).then(function(g){r=g.instance,r.exports.__wasm_call_ctors()});function o(g){for(var x=new Uint8Array(g.length),A=0;A<g.length;++A){var S=g.charCodeAt(A);x[A]=S>96?S-97:S>64?S-39:S+4}for(var E=0,A=0;A<g.length;++A)x[E++]=x[A]<60?i[x[A]]:(x[A]-60)*64+x[++A];return x.buffer.slice(0,E)}function l(g,x,A,S,E,T,b){var w=g.exports.sbrk,L=S+3&-4,C=w(L*E),k=w(T.length),O=new Uint8Array(g.exports.memory.buffer);O.set(T,k);var D=x(C,S,E,k,T.length);if(D==0&&b&&b(C,L,E),A.set(O.subarray(C,C+S*E)),w(C-w(0)),D!=0)throw new Error("Malformed buffer data: "+D)}var c={NONE:"",OCTAHEDRAL:"meshopt_decodeFilterOct",QUATERNION:"meshopt_decodeFilterQuat",EXPONENTIAL:"meshopt_decodeFilterExp",COLOR:"meshopt_decodeFilterColor"},h={ATTRIBUTES:"meshopt_decodeVertexBuffer",TRIANGLES:"meshopt_decodeIndexBuffer",INDICES:"meshopt_decodeIndexSequence"},f=[],u=0;function d(g){var x={object:new Worker(g),pending:0,requests:{}};return x.object.onmessage=function(A){var S=A.data;x.pending-=S.count,x.requests[S.id][S.action](S.value),delete x.requests[S.id]},x}function m(g){for(var x="self.ready = WebAssembly.instantiate(new Uint8Array(["+new Uint8Array(s)+"]), {}).then(function(result) { result.instance.exports.__wasm_call_ctors(); return result.instance; });self.onmessage = "+p.name+";"+l.toString()+p.toString(),A=new Blob([x],{type:"text/javascript"}),S=URL.createObjectURL(A),E=f.length;E<g;++E)f[E]=d(S);for(var E=g;E<f.length;++E)f[E].object.postMessage({});f.length=g,URL.revokeObjectURL(S)}function v(g,x,A,S,E){for(var T=f[0],b=1;b<f.length;++b)f[b].pending<T.pending&&(T=f[b]);return new Promise(function(w,L){var C=new Uint8Array(A),k=++u;T.pending+=g,T.requests[k]={resolve:w,reject:L},T.object.postMessage({id:k,count:g,size:x,source:C,mode:S,filter:E},[C.buffer])})}function p(g){var x=g.data;self.ready.then(function(A){if(!x.id)return self.close();try{var S=new Uint8Array(x.count*x.size);l(A,A.exports[x.mode],S,x.count,x.size,x.source,A.exports[x.filter]),self.postMessage({id:x.id,count:x.count,action:"resolve",value:S},[S.buffer])}catch(E){self.postMessage({id:x.id,count:x.count,action:"reject",value:E})}})}return{ready:a,supported:!0,useWorkers:function(g){m(g)},decodeVertexBuffer:function(g,x,A,S,E){l(r,r.exports.meshopt_decodeVertexBuffer,g,x,A,S,r.exports[c[E]])},decodeIndexBuffer:function(g,x,A,S){l(r,r.exports.meshopt_decodeIndexBuffer,g,x,A,S)},decodeIndexSequence:function(g,x,A,S){l(r,r.exports.meshopt_decodeIndexSequence,g,x,A,S)},decodeGltfBuffer:function(g,x,A,S,E,T){l(r,r.exports[h[E]],g,x,A,S,r.exports[c[T]])},decodeGltfBufferAsync:function(g,x,A,S,E){return f.length>0?v(g,x,A,h[S],c[E]):a.then(function(){var T=new Uint8Array(g*x);return l(r,r.exports[h[S]],T,g,x,A,r.exports[c[E]]),T})}}})();var At=Math.sin,Ta=Math.cos,Xh=Math.PI/180,Id=Math.PI*2,ix=(n,t=0,e=1)=>n<t?t:n>e?e:n,nx=n=>n*n*(3-2*n);var mn=(n,t)=>{if(n<=t[0][0])return t[0][1];for(let e=1;e<t.length;e++)if(n<=t[e][0]){let[i,s]=t[e-1],[r,a]=t[e];return s+(a-s)*nx((n-i)/(r-i))}return t[t.length-1][1]},N={ho:0,hr:3,cr:6,eo:9,er:12,el:15,ea:18,t:21,ft:33,len:45,N:46},K=(n,t,e,i,s)=>{n[t]=e,n[t+1]=i,n[t+2]=s},qt=(n,t,e,i,s)=>{n[t]+=e,n[t+1]+=i,n[t+2]+=s},Yl={stand(n,t,e){let i=At(t*2.2+e.ph);K(n,N.ho,0,i*.004,0),K(n,N.cr,-i*1.2,0,0),K(n,N.er,-8+At(t*.7+e.ph)*3,At(t*.43+e.ph*2)*8,At(t*.6+e.ph)*3),e.tailIdle(n,t,1)},sit(n,t,e){let i=At(t*1.9+e.ph);K(n,N.ho,0,-.135+i*.003,-.05),K(n,N.hr,-46,0,0),K(n,N.cr,18-i*1.3,0,0),K(n,N.eo,0,-.035,-.02),K(n,N.er,5+i*1.2,At(t*.37+e.ph*3)*9,At(t*.5+e.ph)*5),K(n,N.ft,-.028,0,-.045),K(n,N.ft+3,.028,0,-.045),K(n,N.ft+6,.05,0,.13),K(n,N.ft+9,-.05,0,.13);let s=e.side;K(n,N.t,-18,s*46,0),K(n,N.t+3,42,s*30,0),K(n,N.t+6,34,s*26+At(t*1.6+e.ph)*10,0),K(n,N.t+9,-12,s*22+At(t*1.6+e.ph-.7)*20,0)},loaf(n,t,e){let i=At(t*1.5+e.ph);K(n,N.ho,0,-.195+i*.004,0),K(n,N.hr,0,0,0),K(n,N.cr,2-i,0,0),K(n,N.eo,0,-.045,-.015),K(n,N.er,-6+i,At(t*.33+e.ph)*10,At(t*.41+e.ph)*4);for(let r=0;r<4;r++)K(n,N.ft+r*3,(r&1?1:-1)*.03,.03,r<2?-.045:.03);let s=e.side;K(n,N.t,62,s*40,0),K(n,N.t+3,18,s*44,0),K(n,N.t+6,6,s*42,0),K(n,N.t+9,-6,s*36+At(t*1.3)*12,0)},sleep(n,t,e){Yl.loaf(n,t,e);let i=At(t*1.1+e.ph);n[N.ho+1]=-.2+i*.008,K(n,N.eo,0,-.125+i*.004,0),K(n,N.er,12,14*e.side,9*e.side),K(n,N.el,0,0,-8),K(n,N.ea,0,0,8)},walk(n,t,e){let i=e.wp*Id,s=e.stride;K(n,N.ho,At(i)*.012,Math.abs(At(i*1))*.035*s,0),K(n,N.hr,At(i*2)*2.5,At(i)*6*s,At(i)*4*s),K(n,N.cr,-At(i*2)*2,-At(i)*11*s,-At(i)*5*s),K(n,N.er,-6+At(i*2+1)*3,At(i)*5,0);for(let r=0;r<4;r++){let a=i+(r===0||r===3?0:Math.PI),o=Ta(a);K(n,N.ft+r*3,0,Math.max(0,At(a))*.1*s,o*.13*s)}K(n,N.el,0,0,-6),K(n,N.ea,0,0,6),K(n,N.t,12+At(i*2)*6,At(i)*12,0),K(n,N.t+3,-14,At(i-.8)*16,0),K(n,N.t+6,-8,At(i-1.5)*18,0),K(n,N.t+9,0,At(i-2.2)*20,0)},run(n,t,e){let i=e.wp*Id*.8,s=At(i),r=Ta(i);K(n,N.ho,0,.03+Math.max(0,s)*.1,0),K(n,N.hr,-r*13,0,0),K(n,N.cr,r*22,0,0),K(n,N.er,-r*8-4,0,0),n[N.len]=r*.06;for(let a=0;a<4;a++){let o=a<2,l=i+(o?0:.5)+(a&1?.35:0);K(n,N.ft+a*3,0,.03+Math.max(0,At(l))*.12,(o?Ta(l):-Ta(l))*.27)}K(n,N.el,-22,0,-14),K(n,N.ea,-22,0,14),K(n,N.t,34+s*8,0,0),K(n,N.t+3,8+s*10,0,0),K(n,N.t+6,0,0,0),K(n,N.t+9,-6,0,0)},lift(n,t,e){let i=At(t*3.1)*e.sway;K(n,N.ho,0,.11,-.03),K(n,N.hr,-70,0,i*6),K(n,N.cr,2,0,-i*3),K(n,N.eo,0,.05,.02),K(n,N.er,62,i*5,i*4),n[N.len]=.17,K(n,N.ft,.03,.3,.03+i*.01),K(n,N.ft+3,-.03,.3,.03+i*.01),K(n,N.ft+6,.05,-.16,.22+i*.03),K(n,N.ft+9,-.05,-.16,.22+i*.03),K(n,N.t,30,i*8,0),K(n,N.t+3,52,i*12,0),K(n,N.t+6,46,i*16,0),K(n,N.t+9,30,i*20,0),K(n,N.el,-10,0,-10),K(n,N.ea,-10,0,10)},dizzy(n,t,e){Yl.sit(n,t,e),K(n,N.er,10+At(t*5)*9,Ta(t*5)*12,At(t*5+1)*12),n[N.hr+2]=At(t*5)*4,K(n,N.el,0,0,-22),K(n,N.ea,0,0,22)},knead(n,t,e){let i=t*6;Yl.sit(n,t,e),K(n,N.ho,0,-.1,-.04),K(n,N.hr,-30,0,0),K(n,N.cr,14+At(i*2),0,At(i)*5),K(n,N.er,6,0,At(i)*5),K(n,N.ft,0,Math.max(0,At(i))*.085,.05),K(n,N.ft+3,0,Math.max(0,-At(i))*.085,.05)},cheer(n,t,e){let i=t*7+e.ph,s=Math.abs(At(i));K(n,N.ho,0,s*.16,0),K(n,N.hr,-38,At(i*.5)*12,0),K(n,N.cr,4,0,0),K(n,N.er,24,0,At(i*.5)*8),K(n,N.ft,.03,.26+s*.24+At(i)*.05,.14),K(n,N.ft+3,-.03,.26+s*.24-At(i)*.05,.14),K(n,N.ft+6,.02,s*.1,.08),K(n,N.ft+9,-.02,s*.1,.08),e.tailIdle(n,t*2.5,1.3)},crouch(n,t,e){let i=At(t*16);K(n,N.ho,0,-.1,-.04),K(n,N.hr,12,i*5,0),K(n,N.cr,8,-i*4,0),K(n,N.eo,0,-.07,.02),K(n,N.er,-8,0,0),K(n,N.ft,0,0,.05),K(n,N.ft+3,0,0,.05),K(n,N.el,-14,0,-8),K(n,N.ea,-14,0,8),K(n,N.t,30,At(t*9)*10,0),K(n,N.t+3,0,At(t*9-1)*18,0),K(n,N.t+6,0,At(t*9-2)*26,0),K(n,N.t+9,0,At(t*9-3)*34,0)},air(n,t,e){K(n,N.ho,0,.02,0),K(n,N.hr,-6,0,0),K(n,N.cr,4,0,0),K(n,N.er,-14,0,0),n[N.len]=.08,K(n,N.ft,.03,.17,.3),K(n,N.ft+3,-.03,.17,.3),K(n,N.ft+6,.02,.15,-.28),K(n,N.ft+9,-.02,.15,-.28),K(n,N.t,30,0,0),K(n,N.t+3,14,0,0),K(n,N.t+6,8,0,0),K(n,N.el,-25,0,-12),K(n,N.ea,-25,0,12)},hiss(n,t,e){let i=At(t*30)*.5;K(n,N.ho,0,.05,-.02),K(n,N.hr,16,0,0),K(n,N.cr,-6,0,i),K(n,N.eo,0,-.07,.03),K(n,N.er,-6+i,0,0),K(n,N.ft,0,0,-.06),K(n,N.ft+3,0,0,-.06),K(n,N.ft+6,0,0,.05),K(n,N.ft+9,0,0,.05),K(n,N.el,-30,0,-30),K(n,N.ea,-30,0,30),K(n,N.t,-30,0,0),K(n,N.t+3,-16,0,i*4),K(n,N.t+6,-8,0,0),K(n,N.t+9,0,0,0)}},sx={swipe(n,t,e,i){let s=i?1:0,r=N.ft+s*3,a=s?1:-1,o=mn(t,[[0,0],[.3,1],[.5,.15],[1,0]]),l=mn(t,[[0,0],[.28,-.35],[.5,1],[.72,.7],[1,0]]);qt(n,r,a*(.05*o-.02)+a*-.16*Math.max(0,l),.34*o+.1*Math.max(0,l),.34*l),qt(n,N.ho,0,.01*o,.11*l),qt(n,N.cr,-10*o+9*Math.max(0,l),-a*(14*o-24*Math.max(0,l)),0),qt(n,N.er,5*o,a*8*o,-a*7*l)},bite(n,t){let e=mn(t,[[0,0],[.3,-.4],[.5,1],[1,0]]);qt(n,N.ho,0,-.02*e,.16*e),qt(n,N.eo,0,-.02,.07*e),qt(n,N.er,8*e,0,12*e),qt(n,N.cr,8*e,0,0)},toss(n,t,e,i){let s=i?1:0,r=s?1:-1,a=mn(t,[[0,0],[.34,1],[.5,.6],[1,0]]),o=mn(t,[[0,0],[.34,-.6],[.5,1],[.75,.6],[1,0]]);qt(n,N.hr,-16*a,0,0),qt(n,N.ft+s*3,-r*.04,.4*a,.06+.26*o),qt(n,N.cr,-4*a,-r*13*o,0),qt(n,N.er,9*a,0,r*6*o),qt(n,N.ho,0,0,.05*o)},cast(n,t,e){let i=mn(t,[[0,0],[.28,1],[.72,1],[1,0]]),s=At(t*26)*.03*i;qt(n,N.ho,0,.05*i,-.06*i),qt(n,N.hr,-44*i,0,0),qt(n,N.cr,-6*i,0,0),qt(n,N.er,30*i,0,0),qt(n,N.ft,.05*i,.52*i+s,.13*i),qt(n,N.ft+3,-.05*i,.52*i-s,.13*i),qt(n,N.ft+6,.02*i,0,.09*i),qt(n,N.ft+9,-.02*i,0,.09*i)},yowl(n,t){let e=mn(t,[[0,0],[.2,-.5],[.38,1],[.8,.9],[1,0]]),i=At(t*70)*e;qt(n,N.eo,0,.02*e,.05*e),qt(n,N.er,-16*e+i,0,i*1.5),qt(n,N.cr,-7*e,0,0),qt(n,N.ho,0,0,.04*e),qt(n,N.el,-14*e,0,-16*e),qt(n,N.ea,-14*e,0,16*e)},hit(n,t){let e=mn(t,[[0,1],[.35,.8],[1,0]]);qt(n,N.ho,0,-.03*e,-.07*e),qt(n,N.er,-10*e,0,7*e),qt(n,N.el,0,0,-18*e),qt(n,N.ea,0,0,18*e)},stomp(n,t){let e=mn(t,[[0,0],[.35,1],[.52,-.25],[1,0]]);qt(n,N.ho,0,.1*Math.max(0,e)+.05*Math.min(0,e),0),qt(n,N.hr,-34*Math.max(0,e),0,0),qt(n,N.ft,0,.42*Math.max(0,e),.1*Math.max(0,e)),qt(n,N.ft+3,0,.42*Math.max(0,e),.1*Math.max(0,e)),qt(n,N.er,18*Math.max(0,e),0,0)},lick(n,t){let e=mn(t,[[0,0],[.12,1],[.88,1],[1,0]]),i=At(t*34)*e;qt(n,N.ft,-.07*e,.44*e+i*.02,.19*e),qt(n,N.er,15*e+i*5,12*e,10*e),qt(n,N.cr,0,6*e,0)},stretch(n,t){let e=mn(t,[[0,0],[.25,1],[.7,1],[1,0]]);qt(n,N.ho,0,.1*e,-.05*e),qt(n,N.hr,32*e,0,0),qt(n,N.cr,-2*e,0,0),qt(n,N.ft,0,0,.2*e),qt(n,N.ft+3,0,0,.2*e),qt(n,N.er,-38*e,0,0)},spin(){}},gn=new Jt,Kl=new Jt,Ld=new Ze,Dd=new si(0,0,0,"YXZ"),jh=new U,Kh=new U,rx=new U(0,-1,0),Jl=class{constructor(t,e=0){this.pv=t.pivots,this.ph=e*2.399,this.side=e&1?1:-1,this.cur=new Float32Array(N.N),this.tgt=new Float32Array(N.N),this.sum=new Float32Array(N.N),this.bones=Array.from({length:15},()=>new Jt),this.loc=this.pv.map(()=>new Jt),this.pose="stand",this.rate=12,this.acts=[],this.wp=0,this.stride=1,this.sway=1,this.tailV=0,this.headYaw=0,this.headPitch=0,this.face={blink:1,next:1+e*.77%3,mode:0,mouth:0,open:1,hold:0}}tailIdle(t,e,i){let s=this.ph;K(t,N.t,At(e*.9+s)*7*i,At(e*1.4+s)*14*i,0),K(t,N.t+3,At(e*.9+s-.5)*8*i,At(e*1.4+s-.7)*15*i,0),K(t,N.t+6,At(e*.9+s-1)*10*i,At(e*1.4+s-1.4)*17*i,0),K(t,N.t+9,At(e*.9+s-1.5)*14*i,At(e*1.4+s-2.1)*20*i,0)}play(t,e=.4,i=0){this.acts.push({name:t,t:0,dur:e,v:i}),this.acts.length>3&&this.acts.shift()}snap(){this.update(0,0,null,!0)}update(t,e,i,s){let r=this.tgt,a=this.cur;r.fill(0),Yl[this.pose](r,t,this);let o=s?1:1-Math.exp(-e*this.rate);for(let p=0;p<N.N;p++)a[p]+=(r[p]-a[p])*o;let l=this.sum;l.set(a);for(let p=this.acts.length-1;p>=0;p--){let g=this.acts[p];g.t+=e/g.dur,g.t>=1?this.acts.splice(p,1):sx[g.name](l,g.t,this,g.v)}l[N.er]+=this.headPitch,l[N.er+1]+=this.headYaw;let c=this.pv,h=this.loc,f=(p,g,x,A,S=1)=>{let E=c[p],T=g<0?[0,0,0]:c[g];Dd.set(A[0]*Xh,A[1]*Xh,A[2]*Xh),gn.makeRotationFromEuler(Dd),S!==1&&(Kl.makeScale(1,1,S),gn.multiply(Kl)),gn.setPosition(E[0]-T[0]+x[0],E[1]-T[1]+x[1],E[2]-T[2]+x[2]),g<0?h[p].copy(gn):h[p].multiplyMatrices(h[g],gn)},u=p=>[l[p],l[p+1],l[p+2]],d=[0,0,0],m=l[N.len];f(0,-1,d,d),f(1,0,u(N.ho),u(N.hr)),f(2,1,[0,0,m],u(N.cr));let v=u(N.eo);v[2]+=m*.3,f(3,2,v,u(N.er)),f(4,3,d,u(N.el)),f(5,3,d,u(N.ea));for(let p=0;p<4;p++)f(10+p,p?9+p:1,d,u(N.t+p*3));f(14,2,d,d);for(let p=0;p<4;p++){let g=6+p,x=c[g],A=p<2?2:1,S=c[A];jh.set(x[0]-S[0],x[1]-S[1],x[2]-S[2]).applyMatrix4(h[A]),Kh.set(x[0]+l[N.ft+p*3],.05+l[N.ft+p*3+1],x[2]+.012+l[N.ft+p*3+2]).sub(jh);let E=x[1]-.05,T=ix(Kh.length()/E,.34,1.75);Ld.setFromUnitVectors(rx,Kh.normalize()),gn.makeRotationFromQuaternion(Ld),Kl.makeScale(1,T,1),gn.multiply(Kl),gn.setPosition(jh),h[g].copy(gn)}for(let p=0;p<15;p++){let g=c[p];gn.makeTranslation(-g[0],-g[1],-g[2]),this.bones[p].multiplyMatrices(h[p],gn),i&&this.bones[p].premultiply(i)}}faceStep(t,e){let i=this.face;i.next-=t,i.next<0&&(i.bl=.16,i.next=1.6+((this.ph*7.13+i.next*91)%1+1)%1*3.4),i.bl=Math.max(0,(i.bl||0)-t);let s=i.bl>0?Math.abs(i.bl/.16-.5)*2:1;i.hold>0&&(i.hold-=t,i.hold<=0&&(i.tm=0,i.tmo=0)),e.uEye.value.set(Math.min(s,i.open),Math.min(s,i.open),i.hold>0&&i.tm!==void 0?i.tm:i.mode,0),e.uMo.value.z=i.hold>0&&i.tmo?i.tmo:i.mouth}emote(t,e,i){let s=this.face;s.tm=t,s.tmo=e,s.hold=i}};var wr=new Map,ax="app/models/";function ox(n){let t=new DataView(n),e=t.getUint32(0,!0),i=JSON.parse(new TextDecoder().decode(new Uint8Array(n,4,e))),s=4+e,r=new Uint8Array(n,s,i.vl);s+=i.vl;let a=new Uint8Array(n,s,i.il),o=new Uint8Array(i.n*20),l=new Uint8Array(i.t*4);if(jl.decodeVertexBuffer(o,i.n,20,r),jl.decodeIndexBuffer(l,i.t,4,a),i.geo=Pd(o,i.n,new Uint32Array(l.buffer)),!i.prop){let c=new DataView(o.buffer),h=0;for(let f=0;f<i.n;f++){let u=o[f*20+6];u>=3&&u<=5&&(h=Math.max(h,c.getInt16(f*20+2,!0)))}i.tall=h/32767*i.s}return i}function On(n){return wr.has(n)||wr.set(n,(async()=>{await jl.ready;for(let t=0;;t++)try{let e=await fetch(ax+n+".bin"+(globalThis.__V?"?v="+globalThis.__V:""));if(!e.ok)throw new Error(e.status+" "+n);let i=ox(await e.arrayBuffer());return wr.get(n).done=i,i}catch(e){if(t>2)throw wr.delete(n),e;await new Promise(i=>setTimeout(i,500*(t+1)))}})()),wr.get(n)}var Nd=n=>wr.get(n)?.done,lx=1,Zl=class{constructor(t,e={}){this.meta=t,this.rig=new Jl(t,e.seed??lx++);let i=Cd(t,this.rig.bones);this.u=i.u,this.mats=i,this.pos=new U,this.yaw=0,this.scale=t.size||1,this.sq=1,this.world=new Jt,this.visible=!0,this.lift=0,this.tilt=0,this.group=new En,this.group.matrixAutoUpdate=!1;let s=(r,a)=>{let o=new Fe(t.geo,r);return o.frustumCulled=!1,o.matrixAutoUpdate=!1,o.renderOrder=a,o};this.mesh=s(i.main,2),this.line=s(i.line,1),this.shadow=s(i.depth,0),this.group.add(this.mesh,this.line)}update(t,e,i){let s=this.scale,r=this.world,a=s*this.sq,o=s/Math.sqrt(this.sq);Ql.setFromEuler(cx.set(this.tilt,this.yaw,this.roll||0,"YXZ")),r.compose(hx.set(this.pos.x,this.pos.y+this.lift,this.pos.z),Ql,Fd.set(o,a,o)),this.rig.update(t,e,r,i),this.rig.faceStep(e,this.u),this.group.visible=this.shadow.visible=this.visible}dispose(){this.mats.main.dispose(),this.mats.line.dispose(),this.mats.depth.dispose(),this.group.removeFromParent(),this.shadow.removeFromParent()}},$l=class{constructor(t,e={}){this.meta=t;let i=Sr(t);this.u=i.u,this.mats=i,this.pos=new U,this.rot=new si(0,0,0,"YXZ"),this.scale=e.scale||1,this.sq=1,this.visible=!0,this.group=new En;let s=(r,a)=>{let o=new Fe(t.geo,r);return o.frustumCulled=!1,o.matrixAutoUpdate=!1,o.renderOrder=a,o};this.mesh=s(i.main,2),this.group.matrixAutoUpdate=!1,this.group.add(this.mesh),e.line!==!1&&(this.line=s(i.line,1),this.group.add(this.line)),this.shadow=s(i.depth,0),this.parts=[this.mesh,this.line,this.shadow].filter(Boolean),this.update()}update(){let t=this.scale;Ql.setFromEuler(this.rot),Yh.compose(this.pos,Ql,Fd.set(t/Math.sqrt(this.sq),t*this.sq,t/Math.sqrt(this.sq)));for(let e of this.parts)e.matrix.copy(Yh),e.matrixWorld.copy(Yh);this.group.visible=this.shadow.visible=this.visible}dispose(){this.mats.main.dispose(),this.mats.line.dispose(),this.mats.depth.dispose(),this.group.removeFromParent(),this.shadow.removeFromParent()}},Yh=new Jt,Ql=new Ze,cx=new si,hx=new U,Fd=new U;var me=Math.PI*2,Tr=(n,t)=>{let e=document.createElement("canvas");return e.width=n,e.height=t,e},Ud={me:["#f4efdf","#3f8f7a","#d9503f","#1f5f54","#f0b93a"],night:["#f6e2c0","#e2673a","#f0b93a","#8f2f22","#3f8f7a"],temple:["#f3dcb0","#c5332a","#e9a92e","#7a1c1a","#2f7f63"],harbor:["#e6f0f2","#2f78b5","#7fc0dc","#1b4170","#f0785a"],mansion:["#f5e8f0","#8f5ab4","#e39ac0","#4f2c6e","#f0c04a"],village:["#eeeacb","#7a9444","#d8b04a","#43552a","#c8452f"],books:["#e9ecf4","#3c62a6","#a9bce0","#20345f","#d98a4a"],wild:["#e8efd2","#4f9a5c","#b8cf6a","#225038","#e39a3a"],foe:["#d9d3cb","#8a8078","#b9aea2","#4a423c","#c8452f"]},tc=Object.keys(Ud),ds=(n,t,e,i)=>{n.beginPath(),n.moveTo(0,-t),n.bezierCurveTo(i,-(t+(e-t)*.35),i*.8,-(t+(e-t)*.8),0,-e),n.bezierCurveTo(-i*.8,-(t+(e-t)*.8),-i,-(t+(e-t)*.35),0,-t),n.closePath()},kd=(n,t)=>{n.beginPath();for(let e=0;e<6;e++){let i=(e+.5)/6*me;n.lineTo(Math.cos(i)*t,Math.sin(i)*t)}n.closePath()},je=(n,t,e=0,i=6)=>{for(let s=0;s<i;s++)n.save(),n.rotate(s/i*me+e),t(s),n.restore()},fx={me(n,[t,e,i,s,r]){je(n,()=>{ds(n,40,206,62),n.fillStyle=e,n.fill(),ds(n,74,176,30),n.fillStyle=t,n.fill()}),je(n,()=>{ds(n,30,128,30),n.fillStyle=i,n.fill(),n.beginPath(),n.arc(0,-190,13,0,me),n.fillStyle=r,n.fill()},me/12)},night(n,[t,e,i,s,r]){je(n,()=>{n.beginPath(),n.moveTo(-58,-92),n.quadraticCurveTo(-70,-150,0,-214),n.quadraticCurveTo(70,-150,58,-92),n.quadraticCurveTo(0,-52,-58,-92),n.fillStyle=e,n.fill(),n.beginPath(),n.moveTo(-26,-102),n.quadraticCurveTo(-34,-140,0,-176),n.quadraticCurveTo(34,-140,26,-102),n.fillStyle=i,n.fill()}),je(n,()=>{n.beginPath(),n.arc(0,-172,16,0,me),n.fillStyle=r,n.fill()},me/12)},temple(n,[t,e,i,s,r]){je(n,()=>{n.lineWidth=20,n.lineJoin="miter",n.strokeStyle=e,n.beginPath(),n.moveTo(-74,-196),n.lineTo(74,-196),n.lineTo(74,-124),n.lineTo(-34,-124),n.lineTo(-34,-160),n.lineTo(36,-160),n.stroke()}),je(n,()=>{ds(n,20,106,34),n.fillStyle=i,n.fill()},me/12)},harbor(n,[t,e,i,s,r]){je(n,()=>{for(let[a,o]of[[78,e],[56,t],[38,i],[18,t]])n.beginPath(),n.arc(0,-206,a,0,Math.PI),n.fillStyle=o,n.fill()}),je(n,()=>{for(let[a,o]of[[56,e],[36,t],[20,i]])n.beginPath(),n.arc(0,-118,a,0,Math.PI),n.fillStyle=o,n.fill()},me/12)},mansion(n,[t,e,i,s,r]){je(n,()=>{ds(n,50,210,44),n.fillStyle=e,n.fill(),n.beginPath(),n.arc(0,-132,15,0,me),n.fillStyle=r,n.fill(),n.strokeStyle=e,n.lineWidth=11,n.beginPath(),n.arc(46,-150,34,2.4,5.6),n.stroke(),n.beginPath(),n.arc(-46,-150,34,-2.4,.75,!1),n.stroke()}),je(n,()=>{ds(n,20,104,28),n.fillStyle=i,n.fill()},me/12)},village(n,[t,e,i,s,r]){je(n,()=>{n.save(),n.translate(0,-146),je(n,()=>{n.beginPath(),n.arc(0,-27,21,0,me),n.fillStyle=e,n.fill()},0,5),n.beginPath(),n.arc(0,0,13,0,me),n.fillStyle=i,n.fill(),n.restore()}),je(n,()=>{n.strokeStyle=s,n.lineWidth=9,n.beginPath(),n.moveTo(0,-64),n.lineTo(0,-214),n.stroke()},me/12)},books(n,[t,e,i,s,r]){je(n,()=>{n.fillStyle=e,n.beginPath(),n.moveTo(0,-84),n.lineTo(58,-150),n.lineTo(0,-212),n.lineTo(-58,-150),n.closePath(),n.fill(),n.fillStyle=t,n.beginPath(),n.moveTo(0,-116),n.lineTo(30,-150),n.lineTo(0,-182),n.lineTo(-30,-150),n.closePath(),n.fill(),n.fillStyle=r,n.fillRect(-7,-157,14,14)}),je(n,()=>{n.fillStyle=i,n.beginPath(),n.moveTo(0,-36),n.lineTo(40,-98),n.lineTo(0,-150),n.lineTo(-40,-98),n.closePath(),n.fill()},me/12)},wild(n,[t,e,i,s,r]){je(n,()=>{n.save(),ds(n,34,216,54),n.fillStyle=e,n.fill(),n.strokeStyle=t,n.lineWidth=7,n.beginPath(),n.moveTo(0,-50),n.lineTo(0,-196);for(let a of[-90,-124,-158])n.moveTo(0,a),n.lineTo(26,a-24),n.moveTo(0,a),n.lineTo(-26,a-24);n.stroke(),n.restore()}),je(n,()=>{n.beginPath(),n.arc(0,-150,17,0,me),n.fillStyle=r,n.fill(),ds(n,30,112,20),n.fillStyle=i,n.fill()},me/12)},foe(n,[t,e,i,s,r]){je(n,()=>{n.fillStyle=e,n.beginPath(),n.moveTo(-50,-196),n.lineTo(50,-196),n.lineTo(18,-96),n.lineTo(-18,-96),n.closePath(),n.fill()}),je(n,()=>{n.fillStyle=i,n.beginPath(),n.arc(0,-150,20,0,me),n.fill()},me/12)}};function Od(){let n=Tr(1536,1536),t=n.getContext("2d");return tc.forEach((e,i)=>{let s=Ud[e];t.save(),t.translate(i%3*512+256,(i/3|0)*512+256),t.beginPath(),t.rect(-256,-256,512,512),t.clip(),t.fillStyle=s[0],t.fillRect(-256,-256,512,512),fx[e](t,s),t.beginPath(),t.arc(0,0,40,0,me),t.fillStyle=s[3],t.fill(),t.beginPath(),t.arc(0,0,24,0,me),t.fillStyle=s[4],t.fill(),t.lineWidth=13,t.strokeStyle=s[3],kd(t,250),t.stroke(),t.lineWidth=5,t.strokeStyle=s[2],kd(t,234),t.stroke();for(let r=0;r<260;r++){t.globalAlpha=Math.random()*.07,t.fillStyle=Math.random()<.5?"#3a2a1c":"#ffffff";let a=Math.random()*26+3;t.beginPath(),t.ellipse(Math.random()*512-256,Math.random()*512-256,a,a*.6,Math.random()*6,0,me),t.fill()}t.globalAlpha=1,t.restore()}),Er(n)}var Er=(n,t)=>{let e=new Ln(n);return e.colorSpace=fi,e.anisotropy=4,e.generateMipmaps=!0,e.minFilter=wi,t&&(e.wrapS=e.wrapT=cr),e};function zd(){let t=Tr(1024,1024),e=t.getContext("2d"),i=6,s=1024/i;e.fillStyle="#6a4434",e.fillRect(0,0,1024,1024);for(let r=0;r<i;r++)for(let a=0;a<i;a++){let o=11+Math.random()*7,l=44+Math.random()*9,c=r*s+4,h=a*s+4,f=s-8;e.fillStyle=`hsl(${o} 42% ${l}%)`,e.beginPath(),e.roundRect(c,h,f,f,7),e.fill();let u=e.createLinearGradient(c,h,c+f,h+f);u.addColorStop(0,"rgba(255,225,190,.14)"),u.addColorStop(1,"rgba(40,10,0,.14)"),e.fillStyle=u,e.fill()}for(let r=0;r<2600;r++){e.globalAlpha=Math.random()*.1,e.fillStyle=["#2c1810","#f5d9b8","#5f7a4a"][Math.random()*3|0];let a=Math.random()*9+1;e.beginPath(),e.ellipse(Math.random()*1024,Math.random()*1024,a,a*.7,0,0,me),e.fill()}return e.globalAlpha=1,Er(t,!0)}function Bd(){let t=Tr(1024,1024),e=t.getContext("2d");e.fillStyle="#2c5a52",e.fillRect(0,0,1024,1024);let i=["#dfe6d8","#8fb8a8","#16352f","#c9a25a","#f4f1e6","#5f8f82","#b5573f"];for(let s=0;s<5200;s++){e.fillStyle=i[Math.random()*i.length|0],e.globalAlpha=.5+Math.random()*.5;let r=Math.random()*1024,a=Math.random()*1024,o=1.5+Math.random()**2*8,l=Math.random()*6;e.beginPath();for(let c=0;c<5;c++){let h=l+c/5*me,f=o*(.6+Math.random()*.5);e.lineTo(r+Math.cos(h)*f,a+Math.sin(h)*f*.8)}e.fill()}return e.globalAlpha=1,Er(t,!0)}function Gd(){let e=Tr(2048,768),i=e.getContext("2d"),s=Tr(2048/2,768/2),r=s.getContext("2d");r.scale(.5,.5),r.fillStyle="#000",r.fillRect(0,0,2048,768),i.fillStyle="#8e4a36",i.fillRect(0,0,2048,768);for(let f=0,u=0;f<768;f+=26,u++)for(let d=-40+(u&1)*34;d<2048;d+=68)i.fillStyle=`hsl(${10+Math.random()*8} ${44+Math.random()*10}% ${38+Math.random()*11}%)`,i.fillRect(d+2,f+2,64,22);i.fillStyle="#9ccbb8",i.fillRect(0,518,2048,250),i.fillStyle="#7fb3a0",i.fillRect(0,510,2048,12);for(let f=0;f<2048;f+=64)i.fillStyle="rgba(30,80,70,.16)",i.fillRect(f,522,3,246);for(let f=0;f<420;f++)i.globalAlpha=Math.random()*.15,i.fillStyle=Math.random()<.6?"#eaf6ee":"#4f7a6c",i.beginPath(),i.ellipse(Math.random()*2048,768-Math.random()*240,Math.random()*26+3,Math.random()*12+2,0,0,me),i.fill();i.globalAlpha=1;let a=(f,u,d,m,v)=>{i.fillStyle="#e9e2cf",i.fillRect(f-20,u-20,d+40,m+40),i.fillStyle="#3a5f58",i.fillRect(f-8,u-8,d+16,m+16);let p=i.createLinearGradient(0,u,0,u+m);p.addColorStop(0,"#50685f"),p.addColorStop(1,"#8a8a62"),i.fillStyle=p,i.fillRect(f,u,d,m);let g=r.createLinearGradient(0,u,0,u+m);g.addColorStop(0,"#e0913a"),g.addColorStop(1,"#ffcf7a"),r.fillStyle=g,r.fillRect(f,u,d,m);for(let[x,A,S]of[[i,"#f1f4ec",7],[r,"#000000",8]]){x.strokeStyle=A,x.lineWidth=S,x.beginPath();for(let E=1;E<4;E++)x.moveTo(f+d*E/4,u),x.lineTo(f+d*E/4,u+m);x.moveTo(f,u+m*.5),x.lineTo(f+d,u+m*.5),x.stroke(),x.lineWidth=S*.8;for(let E=0;E<4;E++)for(let T=0;T<2;T++){let b=f+d*(E+.5)/4,w=u+m*(T+.5)/2,L=d/8-7;if(x.beginPath(),v)for(let C=0;C<5;C++){let k=C/5*me-1.57;x.moveTo(b,w),x.arc(b+Math.cos(k)*L*.55,w+Math.sin(k)*L*.55,L*.42,0,me)}else x.arc(b,w,L,0,me),x.moveTo(b-L,w),x.quadraticCurveTo(b,w-L*.9,b+L,w),x.quadraticCurveTo(b,w+L*.9,b-L,w);x.stroke()}}};a(250,210,330,300,1),a(1468,210,330,300,0),a(-120,210,250,300,0),a(1930,210,250,300,1);let o=794,l=460,c=130;i.fillStyle="#d9cfb6",i.fillRect(o-34,c-34,l+68,768-c+34),i.fillStyle="#5b1d18",i.fillRect(o-10,c-10,l+20,768);for(let f of[0,1]){let u=o+f*l/2+5,d=l/2-10,m=i.createLinearGradient(u,0,u+d,0);m.addColorStop(0,"#b3362a"),m.addColorStop(1,"#98291f"),i.fillStyle=m,i.fillRect(u,c,d,768),i.strokeStyle="#7a1f18",i.lineWidth=7,i.strokeRect(u+20,c+24,d-40,210),i.strokeRect(u+20,c+262,d-40,330),i.fillStyle="#e9b84a",i.beginPath(),i.arc(f?u+24:u+d-24,c+340,15,0,me),i.fill()}let h=(f,u,d,m,v,p)=>{i.fillStyle="#d8382c",i.fillRect(f,u,d,m),i.strokeStyle="#f0b93a",i.lineWidth=4,i.strokeRect(f+5,u+5,d-10,m-10),i.fillStyle="#241210",i.textAlign="center",i.textBaseline="middle";let g=p?d*.62:m*.66;i.font=`900 ${g}px "Chiron GoRound TC", "Noto Serif TC", serif`,[...v].forEach((x,A)=>p?i.fillText(x,f+d/2,u+m*(A+.5)/v.length):i.fillText(x,f+d*(A+.5)/v.length,u+m/2))};return h(o-78,150,58,470,"\u7F50\u7F50\u6EFF\u5009\u5E74\u5E74\u6709\u9B5A",1),h(o+l+20,150,58,470,"\u7D19\u7BB1\u6210\u5806\u65E5\u65E5\u597D\u7720",1),h(o+90,46,l-180,62,"\u55B5\u4E8B\u5982\u610F",0),i.fillStyle="#8a8f8a",i.fillRect(0,746,2048,22),[Er(e),Er(s)]}function Hd(){let t=Tr(512,512),e=t.getContext("2d");e.fillStyle="#4a2218",e.fillRect(0,0,512,512);let i=8,s=512/i;for(let r=0;r<6;r++)for(let a=0;a<i;a++){let o=a*s,l=r*512/6,c=10+Math.random()*8,h=30+Math.random()*9,f=e.createLinearGradient(o,0,o+s,0);f.addColorStop(0,`hsl(${c} 52% ${h*.45}%)`),f.addColorStop(.35,`hsl(${c} 50% ${h*1.25}%)`),f.addColorStop(.7,`hsl(${c} 52% ${h}%)`),f.addColorStop(1,`hsl(${c} 52% ${h*.4}%)`),e.fillStyle=f,e.beginPath(),e.moveTo(o+3,l-8),e.lineTo(o+s-3,l-8),e.lineTo(o+s-3,l+512/6-12),e.quadraticCurveTo(o+s/2,l+512/6+14,o+3,l+512/6-12),e.fill(),e.strokeStyle="rgba(30,8,4,.55)",e.lineWidth=4,e.beginPath(),e.moveTo(o+3,l+512/6-12),e.quadraticCurveTo(o+s/2,l+512/6+14,o+s-3,l+512/6-12),e.stroke()}return Er(t,!0)}var Ea=1.18,Jh=4.98,$h=.35,$n=n=>[(Ue[n][0]-2.75)*Ea,(Ue[n][1]-3.5*qh)*Ea],sc=n=>{if(n<24){let[t,e]=$n(pn(n,0));return[t,.05,e]}return[(n-28)*.8,$h,Jh]},Pe=(n,t,e)=>[n,t,e],ec=[{d:[.5,.95,.42],k:Pe(.92,.82,.66),s:Pe(.4,.45,.52),g:Pe(.28,.24,.2),r:Pe(.55,.55,.55),l:0,e:1,b:"#8fb0a0"},{d:[.95,.62,.3],k:Pe(1.05,.66,.36),s:Pe(.36,.34,.5),g:Pe(.3,.21,.2),r:Pe(.95,.6,.4),l:.35,e:1,b:"#c98a66"},{d:[-.7,.85,.25],k:Pe(.44,.42,.62),s:Pe(.3,.33,.56),g:Pe(.24,.2,.28),r:Pe(.62,.55,.85),l:.8,e:1.06,b:"#3f4a72"},{d:[-.45,.95,.45],k:Pe(.42,.52,.8),s:Pe(.25,.31,.5),g:Pe(.2,.18,.25),r:Pe(.5,.65,1),l:1,e:1.1,b:"#1f2a4a"},{d:[.25,1,.5],k:Pe(.52,.46,.8),s:Pe(.28,.25,.48),g:Pe(.22,.17,.27),r:Pe(.8,.55,1),l:1,e:1.1,b:"#2c2350"},{d:[.85,.6,-.15],k:Pe(1,.74,.62),s:Pe(.42,.42,.56),g:Pe(.3,.25,.28),r:Pe(1,.75,.7),l:.45,e:1.04,b:"#d8a8a0"}],Vd=["\u4E0B\u5348","\u9EC3\u660F","\u5165\u591C","\u6DF1\u591C","\u534A\u591C\u4E09\u9EDE","\u5929\u4EAE"],ux="in vec4 aT; in vec4 aH; out vec3 vW,vN; out vec2 vU; out vec4 vT,vH; out float vTop; void main(){ vec4 w=instanceMatrix*vec4(position,1.); w.y+=aT.z; vW=w.xyz; vN=normal; vTop=step(.9,normal.y); vU=uv; vT=aT; vH=aH; gl_Position=projectionMatrix*viewMatrix*w; }",dx=`in vec3 vW,vN; in vec2 vU; in vec4 vT,vH; in float vTop; out vec4 o; uniform sampler2D uTile; uniform float uDim;
void main(){ float ti=floor(vT.x+.5); vec2 cell=vec2(mod(ti,3.),floor(ti/3.+.01)); vec2 uv=(cell+clamp(vU,.004,.996))/3.; uv.y=1.-uv.y; vec3 c=vTop>.5?texture(uTile,uv).rgb:vec3(.55,.47,.38); c=lin(c)*vT.y*mix(1.,.74,uLamp); vec2 q=vU-.5; float e=max(abs(q.x)*1.1547,abs(q.x)*.57735+abs(q.y)); // \u516D\u89D2\u5F62\u5167\u7684\u8DDD\u96E2
 vec3 V=normalize(cameraPosition-vW); vec3 L=lit(c,normalize(vN),vW,V,mix(1.,.72,smoothstep(.40,.5,e)),vTop*.35,0.,0.);
 if(vTop>.5){ float ring=smoothstep(.34,.47,e); L=mix(L,vH.rgb*1.2,vH.a*mix(.34,.95,ring)*(.85+.15*sin(uTime*5.))); } float gy=dot(L,vec3(.3,.55,.15)); L=mix(vec3(gy),L,mix(.72,1.,uDim))*mix(.55,1.,uDim); o=vec4(tone(L),1.); }`,Zh="out vec3 vW,vN; out vec2 vU; void main(){ vec4 w=modelMatrix*vec4(position,1.); vW=w.xyz; vN=normalize(mat3(modelMatrix)*normal); vU=uv; gl_Position=projectionMatrix*viewMatrix*w; }",px=`in vec3 vW,vN; in vec2 vU; out vec4 o; uniform sampler2D uMap,uGlow; uniform vec4 uP; uniform float uDim; // x \u5149\u6FA4 y \u767C\u5149 z \u9060\u8655\u8B8A\u6697
void main(){ vec3 c=lin(texture(uMap,vU).rgb)*mix(1.,.46,uLamp); vec3 V=normalize(cameraPosition-vW); vec3 L=lit(c,normalize(vN),vW,V,1.,uP.x,0.,0.); if(uP.y>.5){ vec3 g=lin(texture(uGlow,vU).rgb); L=mix(L,g*1.9,uLamp*max(max(g.r,g.g),g.b)); } float d=length(vW.xz*vec2(.8,1.)); L*=mix(1.,mix(.3,1.,smoothstep(17.,6.5,d)),uP.z)*mix(.6,1.,uDim); o=vec4(tone(L),1.); }`,ic={value:1},Ar=(n,t,e,i={})=>{let s=new We({glslVersion:Zi,vertexShader:Zh,fragmentShader:fs+us+px,uniforms:{...Me,uDim:ic,uMap:{value:e},uGlow:{value:i.glow||e},uP:{value:new le(i.gloss||0,i.glow?1:0,i.fade??.8,0)}}}),r=new Ls(n,t);if(i.uv){let o=r.attributes.uv;for(let l=0;l<o.count;l++)o.setXY(l,i.uv[0]+o.getX(l)*i.uv[2],i.uv[1]+o.getY(l)*i.uv[3])}let a=new Fe(r,s);return a.frustumCulled=!1,a},nc=class{constructor(t,e={}){let i=this.r=new Hl({canvas:t,antialias:e.aa!==!1,powerPreference:"high-performance",preserveDrawingBuffer:!!e.keep});i.outputColorSpace=Kn,i.autoClear=!1,i.info.autoReset=!1,this.maxDpr=e.dpr||2,this.dpr=1,this.scene=new Rs,this.scene.matrixWorldAutoUpdate=!0,this.cam=new bi(30,1,1,90),this.sh=new Xl(e.shadow||1536),this.t=0,this.shake=0,this.pitch=47,this.reg=null,this.regT=null,this.sky=0,this.skyT=0,this.off=[0,0],this.dist=20,this.time={value:0},this.dim=1,this.dip=0,this.build()}build(){let t=new aa(.5*Ea/Math.cos(Math.PI/6)*.968,.5*Ea/Math.cos(Math.PI/6)*.985,.09,6,1),e=t.attributes.position,i=t.attributes.uv,s=.5*Ea/Math.cos(Math.PI/6);for(let E=0;E<e.count;E++)i.setXY(E,e.getX(E)/(2*s)+.5,e.getZ(E)/(2*s)+.5);let r=this.tileN=57,a=this.tiles=new Ps(t,new We({glslVersion:Zi,vertexShader:ux,fragmentShader:fs+us+dx,uniforms:{...Me,uTile:{value:Od()},uDim:ic}}),48);a.frustumCulled=!1;let o=new Jt;this.aT=new In(new Float32Array(192),4),this.aH=new In(new Float32Array(192),4),t.setAttribute("aT",this.aT),t.setAttribute("aH",this.aH);for(let E=0;E<48;E++){let[T,b]=$n(E);a.setMatrixAt(E,o.makeTranslation(T,.005,b)),this.aT.setXYZW(E,0,.94+E*7919%13/110,0,0)}this.scene.add(a),this.hl=new Map;let l=zd(),c=this.floor=Ar(44,44,l,{uv:[0,0,9,9],gloss:.06,fade:1});c.rotation.x=-Math.PI/2,c.position.y=-.07,this.scene.add(c);let h=Ar(8.9,8.35,Bd(),{uv:[0,0,2.4,2.25],gloss:.5,fade:0});h.rotation.x=-Math.PI/2,h.position.set(0,-.035,0),this.scene.add(h);let f=new We({glslVersion:Zi,vertexShader:Zh,fragmentShader:fs+us+"in vec3 vW,vN; in vec2 vU; out vec4 o; void main(){ o=vec4(tone(lit(lin(vec3(.86,.66,.30)),normalize(vN),vW,normalize(cameraPosition-vW),1.,.8,.05,0.)),1.);}",uniforms:Me});for(let[E,T,b,w]of[[0,-4.06,8.72,.05],[0,4.06,8.72,.05],[-4.33,0,.05,8.12],[4.33,0,.05,8.12]]){let L=new Fe(new Yn(b,.05,w),f);L.position.set(E,-.028,T),this.scene.add(L)}let[u,d]=Gd(),m=3.7,v=m*2048/768,p=-6.35,g=Ar(v,m,u,{glow:d,fade:.25});g.position.set(0,m/2-.07,p),this.scene.add(g);let x=v*.37;for(let E of[1,-1])for(let T of[0,1]){let b=Ar(x,m,u,{glow:d,uv:E*(T?-1:1)>0?[.37,0,-.37,1]:[0,0,.37,1],fade:.9});b.position.set(E*(v/2+x*(T+.5)),m/2-.07,p),this.scene.add(b)}for(let E of[1,-1]){let T=Ar(15,1.5,u,{uv:[0,.02,.36,.26],fade:1});T.rotation.y=-E*Math.PI/2,T.position.set(E*12.2,.68,.4),this.scene.add(T)}let A=Ar(44,9,Hd(),{uv:[0,0,26,5],fade:.5});A.rotation.x=-Math.PI/2+.62,A.position.set(0,m-.18+Math.sin(.62)*4.5,p+.55-Math.cos(.62)*4.5),this.scene.add(A);let S=new Fe(new Yn(44,.16,.12),new We({glslVersion:Zi,vertexShader:Zh,fragmentShader:fs+us+"in vec3 vW,vN; in vec2 vU; out vec4 o; void main(){ o=vec4(tone(lit(lin(vec3(.34,.16,.10)),normalize(vN),vW,normalize(cameraPosition-vW),.8,.2,0.,0.)),1.);}",uniforms:Me}));S.position.set(0,m-.22,p+.52),this.scene.add(S),this.setSky(0,!0)}async dress(){let t=[["bench",0,Jh,0,.93],["lamp",-2.15,-6,0,1.25,2.72],["lamp",2.15,-6,.4,1.25,2.72],["potA",-3.45,-5.55,.3,1.25],["potB",3.45,-5.55,0,1.3],["potC",-1.95,-5.85,0,1.1],["potC",4.35,-5.7,1,1.25],["jar",-4.75,-5.35,0,1.15],["potB",-6.1,-5.5,2,1.35],["stool",5.25,-4.9,.3,1.25],["fan",5.3,-4.9,-.7,1.1,.58],["crate",5.95,3.6,.35,1.25],["crate",6,3.55,.1,1.2,.55],["stool",-5.6,3.7,.5,1.25],["stool",-6.6,2.6,0,1.25],["teapot",-6.7,-.6,.4,1.5],["stool",-5.75,-2,.1,1.2],["stool",-7.9,.7,.9,1.2],["scooter",7,-.7,-.5,1.7],["potA",5.6,-3,1,1.35],["potC",6.3,-2.9,0,1.3],["potA",-5.7,-4.3,2,1.1],["tree",-9.6,-3.9,0,1.9],["tree",9.9,-4.2,2,2],["water",8.6,3.9,0,1.25],["jar",-8.6,3.6,1,1.45],["potB",-7.6,4.2,0,1.4],["potA",7.3,4.7,0,1.4],["boxc",5.35,1.35,-.3,1.05],["box",-5.45,1.25,.5,1.05],["slipper",1.25,-5.6,.25,1.15],["slipper",.86,-5.65,.05,1.15]],e=[...new Set(t.map(S=>S[0]))],i=Object.fromEntries(await Promise.all(e.map(async S=>[S,await On(S)]))),s=0,r=0;for(let S of t)s+=i[S[0]].n,r+=i[S[0]].t;let a=new Float32Array(s*3),o=new Float32Array(s*3),l=new Uint8Array(s*4),c=new Uint8Array(s*4),h=new Uint32Array(r),f=0,u=0,d=new Jt,m=new Ze,v=new U,p=new Ht;for(let[S,E,T,b,w,L=0]of t){let C=i[S],k=C.geo,O=k.attributes.position.array,D=k.attributes.aN.array;d.compose(v.set(E,L-.06,T),m.setFromEuler(new si(0,b,0)),new U(w,w,w)),p.setFromMatrix4(d);for(let V=0;V<C.n;V++)v.set(O[V*4]/32767*C.s,O[V*4+1]/32767*C.s,O[V*4+2]/32767*C.s).applyMatrix4(d).toArray(a,(f+V)*3),v.set(D[V*4],D[V*4+1],D[V*4+2]).applyMatrix3(p).normalize().toArray(o,(f+V)*3);l.set(k.attributes.aC.array,f*4),c.set(k.attributes.aM.array,f*4);let G=k.index.array;for(let V=0;V<G.length;V++)h[u+V]=G[V]+f;f+=C.n,u+=G.length}let g=new Si;g.setAttribute("position",new _e(a,3)),g.setAttribute("aN",new _e(o,3)),g.setAttribute("aC",new _e(l,4,!0)),g.setAttribute("aM",new _e(c,4,!0)),g.setIndex(new _e(h,1));let x=Sr({s:1});this.decoU=x.u,x.u.uDeco.value=.52;let A=(S,E)=>{let T=new Fe(g,S);return T.frustumCulled=!1,T.renderOrder=E,T};this.scene.add(A(x.main,0),A(x.line,-1)),this.sh.scene.add(A(x.depth,0)),Me.uLampP.value[0].set(-2.3,2.3,-4.9,2.4),Me.uLampP.value[1].set(2.3,2.3,-4.9,2.4),Me.uLampP.value[2].set(-5.2,2.2,1.6,1.7),Me.uLampP.value[3].set(5.2,2.2,1.6,1.7)}clan(t,e){let i=tc.indexOf(t),s=tc.indexOf(e);for(let r=0;r<48;r++)this.aT.setX(r,r<48/2?s:i);this.aT.needsUpdate=!0}light(t,e,i){this.hl.set(t,[e,i])}lights(t){t&&this.hl.clear()}setSky(t,e){this.skyT=Math.max(0,Math.min(ec.length-1,t)),e&&(this.sky=this.skyT)}applySky(){let t=Math.min(ec.length-2,this.sky|0),e=this.sky-t,i=ec[t],s=ec[t+1],r=(l,c)=>l+(c-l)*e,a=(l,c,h)=>l.value.setRGB(r(c[0],h[0]),r(c[1],h[1]),r(c[2],h[2]));Me.uKeyDir.value.set(r(i.d[0],s.d[0]),r(i.d[1],s.d[1]),r(i.d[2],s.d[2])).normalize(),a(Me.uKey,i.k,s.k),a(Me.uSky,i.s,s.s),a(Me.uGround,i.g,s.g),a(Me.uRim,i.r,s.r),Me.uLamp.value=r(i.l,s.l),Me.uExpo.value=r(i.e,s.e);let o=new Vt(i.b).lerp(new Vt(s.b),e);o.convertLinearToSRGB(),this.r.setClearColor(o,1),this.bg="#"+o.getHexString()}resize(t,e,i){this.w=t,this.h=e,this.dpr=Math.min(this.maxDpr,i||1),this.r.setPixelRatio(this.dpr),this.r.setSize(t,e,!1),this.cam.aspect=t/e,Me.uRes.value.set(t*this.dpr,e*this.dpr),this.regT&&this.region(this.regT,!0)}region(t,e){this.regT={...t,p:47+Math.max(0,Math.min(10,(t.h/t.w-.82)*34))},(e||!this.reg)&&(this.reg={...this.regT})}fit(){let{cam:t,w:e,h:i,reg:s}=this,r=[],a=s.bench===!1?4.1:Jh+.45,o=3.9;for(let v of[-1,1])r.push([v*o,0,-3.9],[v*o*.86,1.45,-3.6],[v*o,0,3.6],[v*3.74,.2,a]);let l=(s.p||this.pitch)*Math.PI/180,c=new U,h=9,f=60,u;t.clearViewOffset();for(let v=0;v<16;v++){let p=(h+f)/2;t.position.set(0,Math.sin(l)*p,Math.cos(l)*p),t.lookAt(0,0,0),t.updateMatrixWorld(),t.updateProjectionMatrix(),u=[1e9,1e9,-1e9,-1e9];for(let g of r){c.set(...g).project(t);let x=(c.x*.5+.5)*e,A=(.5-c.y*.5)*i;u[0]=Math.min(u[0],x),u[1]=Math.min(u[1],A),u[2]=Math.max(u[2],x),u[3]=Math.max(u[3],A)}u[2]-u[0]>s.w||u[3]-u[1]>s.h?h=p:f=p}let d=(u[0]+u[2])/2-(s.x+s.w/2),m=(u[1]+u[3])/2-(s.y+s.h/2);t.setViewOffset(e,i,d+this.off[0],m+this.off[1],e,i),t.updateProjectionMatrix(),t.updateMatrixWorld(),this.hexPx=this.toScreen(.59,0,0)[0]-this.toScreen(-.59,0,0)[0]}ray(t,e,i=0){let s=new U(t/this.w*2-1,1-e/this.h*2,.5).unproject(this.cam).sub(this.cam.position).normalize(),r=(i-this.cam.position.y)/s.y;return[this.cam.position.x+s.x*r,this.cam.position.z+s.z*r]}toScreen(t,e,i){let s=new U(t,e,i).project(this.cam);return[(s.x*.5+.5)*this.w,(.5-s.y*.5)*this.h]}mood(t){this.dip=Math.max(0,this.dip-t*1.7);let e=Math.max(0,this.dim-Math.min(1,this.dip*1.6)*.55);ic.value+=(e-ic.value)*Math.min(1,t*9)}frame(t){if(this.t+=t,Me.uTime.value=this.t,Math.abs(this.skyT-this.sky)>.001?(this.sky+=(this.skyT-this.sky)*Math.min(1,t*.9),this.applySky()):this.bg||this.applySky(),this.mood(t),this.regT)for(let s of["x","y","w","h","p"])this.reg[s]+=(this.regT[s]-this.reg[s])*Math.min(1,t*7);if(this.reg&&(this.reg.bench=this.regT.bench),this.shake>0){this.shake=Math.max(0,this.shake-t*2.6);let s=this.shake*this.shake*9;this.off[0]=Math.sin(this.t*71)*s,this.off[1]=Math.cos(this.t*83)*s}else this.off[0]=this.off[1]=0;this.reg&&this.fit();let e=this.aH.array,i=!1;for(let s=0;s<48;s++){let r=this.hl.get(s),a=r?r[1]:0,o=s*4;r&&(e[o]=r[0][0],e[o+1]=r[0][1],e[o+2]=r[0][2]),Math.abs(e[o+3]-a)>.004&&(e[o+3]+=(a-e[o+3])*Math.min(1,t*14),i=!0)}(i||this.hl.size)&&(this.aH.needsUpdate=!0),this.r.info.reset(),this.sh.aim(mx.set(0,0,.3),7.6),this.sh.render(this.r,s=>this.r.render(this.sh.scene,s)),this.r.clear(),this.r.render(this.scene,this.cam)}},mx=new U;var pe=Math.PI*2,Us=(n,t)=>n+Math.random()*(t-n),Xd=(n,t)=>{let e=document.createElement("canvas");return e.width=n,e.height=t,e},Qh=n=>{let t=typeof n=="string"?parseInt(n.slice(1),16):n;return[(t>>16&255)/255,(t>>8&255)/255,(t&255)/255]},jd=["dot","ring","star4","streak","paw","heart","note","zed","fish","leaf","petal","smoke","cloud","drop","slash","bubble","feather","coin","page","flame","bolt","ink","shard","pow","bigring","rosette","crack","puddle","cone","crest","bang","what","crumb","glow","claws","hexa","up","shield","plus","swirl","sweat","anger","rays","note2","moon","tri","scratchring","stripe"],gx=Object.fromEntries(jd.map((n,t)=>[n,t]));function bx(){let n=Xd(1024,768),t=n.getContext("2d");t.lineCap="round",t.lineJoin="round";let e=(l,c="#fff")=>{t.beginPath(),l.forEach((h,f)=>f?t.lineTo(...h):t.moveTo(...h)),t.closePath(),t.fillStyle=c,t.fill()},i=(l,c,h,f="#fff")=>{t.beginPath(),t.arc(l,c,h,0,pe),t.fillStyle=f,t.fill()},s=(l,c,h,f)=>{let u=t.createRadialGradient(0,0,l,0,0,c);return u.addColorStop(0,h),u.addColorStop(1,f),u},r=(l,c,h,f=-pe/4)=>Array.from({length:l*2},(u,d)=>{let m=f+d*Math.PI/l,v=d&1?h:c;return[Math.cos(m)*v,Math.sin(m)*v]}),a={dot(){i(0,0,60,s(8,60,"rgba(255,255,255,1)","rgba(255,255,255,0)"))},ring(){t.lineWidth=9,t.strokeStyle="#fff",t.beginPath(),t.arc(0,0,50,0,pe),t.stroke()},star4(){t.beginPath();for(let l=0;l<4;l++){let c=l*pe/4;t.lineTo(Math.cos(c)*58,Math.sin(c)*58),t.quadraticCurveTo(0,0,Math.cos(c+pe/4)*58,Math.sin(c+pe/4)*58)}t.fillStyle="#fff",t.fill()},streak(){let l=t.createLinearGradient(-60,0,60,0);l.addColorStop(0,"rgba(255,255,255,0)"),l.addColorStop(.75,"#fff"),l.addColorStop(1,"rgba(255,255,255,0)"),t.beginPath(),t.ellipse(0,0,60,9,0,0,pe),t.fillStyle=l,t.fill()},paw(){t.beginPath(),t.ellipse(0,20,32,26,0,0,pe),t.fillStyle="#fff",t.fill();for(let[l,c,h]of[[-38,-8,13],[-15,-30,14],[15,-30,14],[38,-8,13]])i(l,c,h)},heart(){t.beginPath(),t.moveTo(0,46),t.bezierCurveTo(-70,0,-50,-52,-22,-46),t.bezierCurveTo(-6,-44,0,-28,0,-22),t.bezierCurveTo(0,-28,6,-44,22,-46),t.bezierCurveTo(50,-52,70,0,0,46),t.fillStyle="#fff",t.fill(),t.fillStyle="rgba(0,0,0,.0)"},note(){t.lineWidth=9,t.strokeStyle="#fff",t.beginPath(),t.moveTo(8,34),t.lineTo(8,-44),t.quadraticCurveTo(36,-36,34,-6),t.stroke(),t.save(),t.translate(-10,36),t.rotate(-.35),t.beginPath(),t.ellipse(0,0,20,14,0,0,pe),t.fillStyle="#fff",t.fill(),t.restore()},zed(){t.lineWidth=15,t.strokeStyle="#fff",t.beginPath(),t.moveTo(-30,-34),t.lineTo(30,-34),t.lineTo(-30,34),t.lineTo(30,34),t.stroke()},fish(){t.beginPath(),t.ellipse(-8,0,40,20,0,0,pe),t.fillStyle="#fff",t.fill(),e([[24,0],[56,-22],[50,0],[56,22]]),i(-28,-4,5,"rgba(0,0,0,.75)")},leaf(){t.beginPath(),t.moveTo(-52,0),t.quadraticCurveTo(-10,-42,54,0),t.quadraticCurveTo(-10,42,-52,0),t.fillStyle="#fff",t.fill(),t.strokeStyle="rgba(0,0,0,.3)",t.lineWidth=4,t.beginPath(),t.moveTo(-48,0),t.lineTo(44,0),t.stroke()},petal(){t.beginPath(),t.moveTo(-40,8),t.bezierCurveTo(-20,-44,40,-40,46,-2),t.bezierCurveTo(36,30,-14,40,-40,8),t.fillStyle="#fff",t.fill()},smoke(){for(let[l,c,h]of[[-20,12,30],[20,14,28],[0,-14,34],[-4,12,32]])i(l,c,h,s(0,90,"#ffffff","#e4e4ec"))},cloud(){for(let[l,c,h]of[[-30,10,24],[30,12,22],[-8,-10,30],[16,-6,26],[0,14,26]])i(l,c,h)},drop(){t.beginPath(),t.moveTo(0,-48),t.quadraticCurveTo(40,6,26,28),t.arc(0,20,28,.35,Math.PI-.35),t.quadraticCurveTo(-40,6,0,-48),t.fillStyle="#fff",t.fill()},slash(){t.beginPath(),t.arc(0,30,74,-2.5,-.64),t.arc(0,52,70,-.9,-2.24,!0),t.closePath(),t.fillStyle="#fff",t.fill()},bubble(){t.lineWidth=5,t.strokeStyle="rgba(255,255,255,.95)",t.beginPath(),t.arc(0,0,46,0,pe),t.stroke(),i(0,0,46,"rgba(255,255,255,.22)"),i(-17,-18,9)},feather(){t.beginPath(),t.moveTo(-54,20),t.quadraticCurveTo(-10,-46,54,-28),t.quadraticCurveTo(20,26,-54,20),t.fillStyle="#fff",t.fill()},coin(){t.beginPath(),t.ellipse(0,0,32,48,0,0,pe),t.fillStyle="#fff",t.fill(),t.strokeStyle="rgba(120,70,0,.7)",t.lineWidth=5;for(let l of[-20,0,20])t.beginPath(),t.moveTo(-14,l),t.lineTo(14,l),t.stroke()},page(){e([[-34,-46],[34,-46],[34,46],[-34,46]]),t.strokeStyle="rgba(60,70,110,.55)",t.lineWidth=5;for(let l of[-26,-8,10,28])t.beginPath(),t.moveTo(-22,l),t.lineTo(22,l),t.stroke()},flame(){t.beginPath(),t.moveTo(0,-56),t.bezierCurveTo(10,-24,42,-10,34,24),t.bezierCurveTo(28,52,-28,52,-34,24),t.bezierCurveTo(-38,2,-16,-8,-14,-28),t.bezierCurveTo(-6,-22,-2,-38,0,-56),t.fillStyle="#fff",t.fill()},bolt(){e([[8,-58],[-30,8],[-4,8],[-12,58],[32,-12],[4,-12]])},ink(){i(0,0,34);for(let l=0;l<9;l++){let c=l/9*pe+.3,h=38+l*37%17;i(Math.cos(c)*h,Math.sin(c)*h,6+l*13%8),t.lineWidth=8,t.strokeStyle="#fff",t.beginPath(),t.moveTo(0,0),t.lineTo(Math.cos(c)*h,Math.sin(c)*h),t.stroke()}},shard(){e([[-10,-44],[26,-6],[4,44],[-28,10]])},pow(){e(r(9,60,34))},bigring(){i(0,0,62,(()=>{let l=t.createRadialGradient(0,0,34,0,0,62);return l.addColorStop(0,"rgba(255,255,255,0)"),l.addColorStop(.72,"rgba(255,255,255,.9)"),l.addColorStop(.9,"rgba(255,255,255,1)"),l.addColorStop(1,"rgba(255,255,255,0)"),l})())},rosette(){t.strokeStyle="#fff",t.lineWidth=4,t.beginPath(),t.arc(0,0,59,0,pe),t.stroke(),t.lineWidth=2.5,t.beginPath(),t.arc(0,0,51,0,pe),t.stroke();for(let l=0;l<6;l++)t.save(),t.rotate(l*pe/6),t.beginPath(),t.moveTo(0,-8),t.bezierCurveTo(16,-20,14,-40,0,-50),t.bezierCurveTo(-14,-40,-16,-20,0,-8),t.fillStyle="rgba(255,255,255,.85)",t.fill(),t.restore()},crack(){t.strokeStyle="#fff";for(let l=0;l<7;l++){let c=l*pe/7,h=0,f=0;t.lineWidth=7,t.beginPath(),t.moveTo(0,0);for(let u=1;u<4;u++){let d=c+((l*31+u*17)%10-5)*.07;h+=Math.cos(d)*18,f+=Math.sin(d)*18,t.lineTo(h,f)}t.stroke()}},puddle(){t.beginPath();for(let l=0;l<=24;l++){let c=l/24*pe,h=50+Math.sin(c*5)*7+Math.sin(c*3+1)*5;t.lineTo(Math.cos(c)*h,Math.sin(c)*h)}t.fillStyle="#fff",t.fill()},cone(){let l=t.createRadialGradient(0,60,0,0,60,118);l.addColorStop(0,"#fff"),l.addColorStop(1,"rgba(255,255,255,0)"),t.beginPath(),t.moveTo(0,60),t.arc(0,60,118,-pe/4-.55,-pe/4+.55),t.closePath(),t.fillStyle=l,t.fill()},crest(){t.beginPath(),t.moveTo(-60,40),t.quadraticCurveTo(-46,-40,20,-44),t.quadraticCurveTo(54,-40,50,-8),t.quadraticCurveTo(34,-24,20,-8),t.quadraticCurveTo(6,16,60,40),t.closePath(),t.fillStyle="#fff",t.fill()},bang(){e([[-13,-54],[13,-54],[8,16],[-8,16]]),i(0,40,12)},what(){t.lineWidth=17,t.strokeStyle="#fff",t.beginPath(),t.arc(0,-22,24,-2.9,.7),t.quadraticCurveTo(2,4,0,16),t.stroke(),i(0,44,10)},crumb(){e(r(5,34,24))},glow(){i(0,0,64,s(0,64,"rgba(255,255,255,.95)","rgba(255,255,255,0)"))},claws(){for(let l of[-30,0,30])t.beginPath(),t.moveTo(l+16,-54),t.quadraticCurveTo(l+10,6,l-18,54),t.quadraticCurveTo(l-4,0,l+16,-54),t.lineWidth=7,t.strokeStyle="#fff",t.stroke(),t.fillStyle="#fff",t.fill()},hexa(){e(Array.from({length:6},(l,c)=>[Math.cos((c+.5)*pe/6)*54,Math.sin((c+.5)*pe/6)*54]))},up(){e([[0,-48],[38,-4],[16,-4],[16,44],[-16,44],[-16,-4],[-38,-4]])},shield(){t.beginPath(),t.moveTo(0,-50),t.quadraticCurveTo(24,-36,42,-36),t.quadraticCurveTo(44,24,0,52),t.quadraticCurveTo(-44,24,-42,-36),t.quadraticCurveTo(-24,-36,0,-50),t.fillStyle="#fff",t.fill()},plus(){t.beginPath(),t.roundRect(-15,-44,30,88,10),t.roundRect(-44,-15,88,30,10),t.fillStyle="#fff",t.fill()},swirl(){t.lineWidth=9,t.strokeStyle="#fff",t.beginPath();for(let l=0;l<60;l++){let c=l*.24,h=l*.85;t.lineTo(Math.cos(c)*h,Math.sin(c)*h)}t.stroke()},sweat(){this.drop()},anger(){t.lineWidth=12,t.strokeStyle="#fff";for(let l=0;l<4;l++)t.save(),t.rotate(l*pe/4),t.beginPath(),t.moveTo(10,-46),t.quadraticCurveTo(12,-12,46,-10),t.stroke(),t.restore()},rays(){for(let l=0;l<12;l++){t.save(),t.rotate(l*pe/12);let c=t.createLinearGradient(0,0,0,-62);c.addColorStop(0,"#fff"),c.addColorStop(1,"rgba(255,255,255,0)"),e([[-3,0],[3,0],[l&1?9:5,-62],[l&1?-9:-5,-62]],c),t.restore()}},note2(){t.lineWidth=9,t.strokeStyle="#fff",t.beginPath(),t.moveTo(-22,32),t.lineTo(-22,-40),t.lineTo(32,-48),t.lineTo(32,24),t.stroke();for(let[l,c]of[[-34,34],[20,26]])t.beginPath(),t.ellipse(l,c,16,12,-.35,0,pe),t.fillStyle="#fff",t.fill()},moon(){t.beginPath(),t.arc(0,0,50,.7,pe-.7),t.arc(20,0,37,pe-1.05,1.05,!0),t.closePath(),t.fillStyle="#fff",t.fill()},tri(){e([[0,44],[-42,-30],[42,-30]])},scratchring(){t.strokeStyle="#fff";for(let l=0;l<3;l++)t.lineWidth=8-l*2,t.beginPath(),t.arc(0,0,54-l*13,l*1.3,l*1.3+4.2),t.stroke()},stripe(){let l=t.createLinearGradient(0,-60,0,60);l.addColorStop(0,"rgba(255,255,255,0)"),l.addColorStop(.5,"#fff"),l.addColorStop(1,"rgba(255,255,255,0)"),t.fillStyle=l,t.fillRect(-64,-60,128,120)}};jd.forEach((l,c)=>{t.save(),t.translate(c%8*128+64,(c/8|0)*128+64),t.beginPath(),t.rect(-64,-64,128,128),t.clip(),a[l](),t.restore()});let o=new Ln(n);return o.colorSpace=fi,o.premultiplyAlpha=!1,o.generateMipmaps=!0,o.minFilter=wi,o}var Kd=["\u6688","\u88DD\u7BB1","\u9583\u904E","\u514D\u75AB","\u5927\u5409","\u4E2D\u5409","\u5C0F\u5409","\u6C89\u9ED8","\u770B\u4E0D\u898B","\u7761\u8457","\u8FF7\u4F4F","\u518D\u4F86","+1","\u63A8\u5012","\u7206\u64CA","\u5077\u8D70"];function vx(){let n=Xd(1024,512),t=n.getContext("2d");t.textAlign="center",t.textBaseline="middle",t.lineJoin="round";let e=(s,r,a,o,l)=>{t.font=`900 ${o}px "Maru", "Chiron GoRound TC", "PingFang TC", "Microsoft JhengHei", sans-serif`,t.strokeStyle="#00ff00",t.lineWidth=l,t.strokeText(s,r,a),t.fillStyle="#ff0000",t.fillText(s,r,a)};[..."0123456789+-"].forEach((s,r)=>e(s,r*80+40,66,92,20)),Kd.forEach((s,r)=>e(s,r%4*256+128,176+(r/4|0)*96,s.length>2?60:72,17));let i=new Ln(n);return i.colorSpace=fi,i.generateMipmaps=!0,i.minFilter=wi,i}var xx=()=>{let n=new ca;return n.setAttribute("position",new _e(new Float32Array([-1,-1,0,1,-1,0,1,1,0,-1,1,0]),3)),n.setIndex([0,1,2,0,2,3]),n.boundingSphere=new Ji(new U,99),n},ps=class{constructor(t,e,i,s,r,a={}){let o=this.g=xx();this.a={};for(let[l,c]of Object.entries(e)){let h=new In(new Float32Array(t*c),c);h.setUsage(Fl),o.setAttribute(l,h),this.a[l]=h}this.cap=t,this.n=0,this.mesh=new Fe(o,new We({glslVersion:Zi,vertexShader:i,fragmentShader:`precision highp float;
`+s,uniforms:{...Me,...r},transparent:!0,depthWrite:!1,depthTest:a.depth!==!1,blending:Jo,blendSrc:fa,blendDst:br,blendSrcAlpha:fa,blendDstAlpha:br})),this.mesh.frustumCulled=!1,this.mesh.renderOrder=a.order||10}begin(){this.n=0}end(){this.g.instanceCount=this.n;for(let t in this.a){let e=this.a[t];e.clearUpdateRanges(),e.addUpdateRange(0,this.n*e.itemSize),e.needsUpdate=!0}this.mesh.visible=this.n>0}},Wd=`in vec4 aP,aQ,aK; in vec4 aCol; out vec2 vU; out vec4 vC; out float vAdd; void main(){ // aP xyz \u5927\u5C0F\uFF1BaQ \u89D2\u5EA6 \u5716 \u5E73\u8CBC \u52A0\u4EAE\uFF1BaK \u62C9\u9577x \u62C9\u9577y
 float c=cos(aQ.x),s=sin(aQ.x); vec2 q=position.xy*aK.xy; q=vec2(q.x*c-q.y*s,q.x*s+q.y*c)*aP.w; vec3 w=aP.xyz; vec4 mv; if(aQ.z>.5){ w+=vec3(q.x,0.,-q.y); mv=viewMatrix*vec4(w,1.); } else { mv=viewMatrix*vec4(w,1.); mv.xy+=q; mv.z+=aK.z; } gl_Position=projectionMatrix*mv; float i=floor(aQ.y+.5); vU=(vec2(mod(i,8.),floor(i/8.+.01))+vec2(position.x,-position.y)*.49+.5)/vec2(8.,6.); vC=aCol; vAdd=aQ.w; }`,qd="in vec2 vU; in vec4 vC; in float vAdd; out vec4 o; uniform sampler2D uMap; void main(){ vec4 t=texture(uMap,vec2(vU.x,1.-vU.y)); float a=t.a*vC.a; if(a<.004) discard; o=vec4(t.rgb*vC.rgb*a,a*(1.-vAdd)); }",_x="in vec4 aA,aB,aCol; out vec2 vU; out vec4 vC; void main(){ vec4 p=viewMatrix*vec4(aA.xyz,1.), q=viewMatrix*vec4(aB.xyz,1.); vec2 d=normalize(q.xy-p.xy+1e-5), n=vec2(-d.y,d.x); float t=position.x*.5+.5; vec4 m=mix(p,q,t); m.xy+=n*position.y*aA.w; m.z+=.05; gl_Position=projectionMatrix*m; vU=vec2(t,position.y); vC=vec4(aCol.rgb,aCol.a); vU.x=t*aB.w; }",yx="in vec2 vU; in vec4 vC; out vec4 o; void main(){ float y=abs(vU.y); float a=smoothstep(1.,.35,y)*vC.a; vec3 c=mix(vC.rgb,vec3(1.),smoothstep(.45,.0,y)*.85); o=vec4(c*a,a*.35); }",Mx="in vec4 aP,aR,aCol; out vec2 vU; out vec4 vC; void main(){ vec4 c=projectionMatrix*viewMatrix*vec4(aP.xyz,1.); c.xy+=(position.xy*aR.zw*.5*vec2(1.,1.)+vec2(aP.w,0.))*2./uRes*c.w; c.z=0.; gl_Position=c; vU=vec2(aR.x,aR.y); vec2 q=position.xy*.5+.5; float wd=aCol.a>=2.?.25:80./1024., ht=aCol.a>=2.?96./512.:128./512.; vU=vec2(aR.x+q.x*wd,aR.y+(1.-q.y)*ht); vC=vec4(aCol.rgb,fract(aCol.a*.5)*2.); }",Sx="in vec2 vU; in vec4 vC; out vec4 o; uniform sampler2D uMap; void main(){ vec4 t=texture(uMap,vec2(vU.x,1.-vU.y)); float a=max(t.r,t.g)*min(1.,t.a*1.2)*vC.a; if(a<.01) discard; vec3 c=mix(vec3(.10,.05,.07),vC.rgb,smoothstep(.35,.75,t.r)); o=vec4(c*a,a); }",wx="in vec4 aP,aS,aM; out vec2 vU; out vec4 vS,vM; void main(){ vec4 c=projectionMatrix*viewMatrix*vec4(aP.xyz,1.); float k=aP.w; c.xy+=position.xy*vec2(30.,13.)*k*2./uRes*c.w; c.z=0.; gl_Position=c; vU=position.xy*vec2(30.,13.); vS=aS; vM=aM; }",Tx=`in vec2 vU; in vec4 vS,vM; out vec4 o; // vS \u8840 \u76FE \u9B54\u529B \u661F\uFF1BvM \u968A\u4F0D \u523B\u5EA6 \u900F\u660E \u53D7\u50B7\u6B98\u5F71
float rb(vec2 p,vec2 b,float r){ vec2 q=abs(p)-b+r; return length(max(q,0.))+min(max(q.x,q.y),0.)-r; }
float st(vec2 p,float r){ const vec2 k1=vec2(.809016994,-.587785252),k2=vec2(-.809016994,-.587785252); p.x=abs(p.x); p-=2.*max(dot(k1,p),0.)*k1; p-=2.*max(dot(k2,p),0.)*k2; p.x=abs(p.x); p.y-=r; vec2 ba=.52*vec2(-k1.y,k1.x)-vec2(0.,1.); float h=clamp(dot(p,ba)/dot(ba,ba),0.,r); return length(p-ba*h)*sign(p.y*ba.x-p.x*ba.y); }
void main(){ vec2 p=vU-vec2(0.,-3.); float w=.9; float d=rb(p,vec2(28.,6.2),4.); float a=(1.-smoothstep(-w,w,d))*vM.w; vec3 c=vec3(.10,.09,.11); vec2 q=p-vec2(0.,1.5); float h=rb(q,vec2(26.4,2.7),1.8); float x=(q.x+26.4)/52.8; float tot=max(1.,vS.x+vS.y); vec3 hc=vM.x<.5?vec3(.36,.80,.38):vM.x<1.5?vec3(.93,.33,.25):vec3(.95,.72,.25); hc*=q.y>0.?1.12:.88; vec3 bar=vec3(.24,.21,.24); if(x<vM.w/tot) bar=vec3(.98,.92,.80); if(x<vS.x/tot) bar=hc; else if(x<(vS.x+vS.y)/tot) bar=vec3(.90,.94,.98); float tk=vM.y/tot; float f=fract(x/tk); if(x<(vS.x+vS.y)/tot&&x>tk*.5&&min(f,1.-f)*tk*52.8<.55) bar*=.62; c=mix(c,bar,1.-smoothstep(-w*.6,w*.6,h));
 vec2 m=p-vec2(0.,-3.6); float mh=rb(m,vec2(26.4,1.25),1.); float mx=(m.x+26.4)/52.8; c=mix(c,mx<vS.z?vec3(.35,.67,.98):vec3(.17,.17,.24),1.-smoothstep(-w*.5,w*.5,mh));
 float n=floor(vS.w+.5); for(float i=0.;i<n;i++){ vec2 sp=vU-vec2((i-(n-1.)*.5)*10.,8.); float s=st(sp,5.4); vec3 sc=n>2.5?vec3(1.,.82,.25):n>1.5?vec3(.86,.91,.97):vec3(.86,.60,.38); float o1=1.-smoothstep(-w,w,s-1.6); c=mix(c,vec3(.12,.08,.08),o1*(1.-a)); c=mix(c,sc,1.-smoothstep(-w*.7,w*.7,s)); a=max(a,o1); }
 a*=vM.z; if(a<.01) discard; o=vec4(c*a,a); }`,Ex="in vec4 aP,aR; out vec2 vU; out float vA; void main(){ vec4 c=projectionMatrix*viewMatrix*vec4(aP.xyz,1.); c.xy+=(position.xy*aR.z+vec2(aP.w,aR.w))*2./uRes*c.w; c.z=0.; gl_Position=c; vec2 q=position.xy*.48+.5; vU=(vec2(mod(aR.x,8.),floor(aR.x/8.+.01))+vec2(q.x,1.-q.y))/vec2(8.,uRows); vA=aR.y; }",Ax="in vec2 vU; in float vA; out vec4 o; uniform sampler2D uMap; void main(){ vec4 t=texture(uMap,vec2(vU.x,1.-vU.y)); float a=t.a*vA; if(a<.01) discard; o=vec4(t.rgb*a,a); }",tf=`uniform vec2 uRes;
`,rc=class{constructor(t){this.w=t,this.ps=[],this.bs=[],this.ts=[],this.pools={},this.proj=[],this.time=0;let e=t.scene;this.pb=new ps(1400,{aP:4,aQ:4,aK:4,aCol:4},Wd,qd,{uMap:{value:bx()}},{order:12}),this.fb=new ps(160,{aP:4,aQ:4,aK:4,aCol:4},Wd,qd,{uMap:this.pb.mesh.material.uniforms.uMap},{order:1}),this.bb=new ps(90,{aA:4,aB:4,aCol:4},_x,yx,{},{order:13,depth:!1}),this.tb=new ps(260,{aP:4,aR:4,aCol:4},tf+Mx,Sx,{uMap:{value:vx()}},{depth:!1,order:30}),this.hb=new ps(64,{aP:4,aS:4,aM:4},tf+wx,Tx,{},{depth:!1,order:20}),this.rows={value:6},this.ib=new ps(120,{aP:4,aR:4},tf+`uniform float uRows;
`+Ex,Ax,{uMap:{value:null},uRows:this.rows},{depth:!1,order:21});for(let i of[this.fb,this.pb,this.bb,this.hb,this.ib,this.tb])e.add(i.mesh)}icons(t,e){this.ib.mesh.material.uniforms.uMap.value=t,this.rows.value=e}p(t,e,i,s,r={}){if(this.ps.length>1350)return;let a=r.c?Array.isArray(r.c)?r.c:Qh(r.c):[1,1,1],o=Array.isArray(r.z)?r.z:[r.z||.2,r.z||.2],l={s:gx[t],x:e,y:i,z:s,vx:r.v?.[0]||0,vy:r.v?.[1]||0,vz:r.v?.[2]||0,g:r.g||0,d:r.d||0,l:r.l||.6,t:-(r.w||0),a0:o[0],a1:o[1],c:a,a:r.a??1,add:r.add||0,flat:r.flat?1:0,r:r.r||0,vr:r.vr||0,kx:r.k?.[0]||1,ky:r.k?.[1]||1,fi:r.fi??.08,fo:r.fo??.35,fol:r.fol,y0:r.y0,near:r.near||0,ease:r.ease};return this.ps.push(l),l}burst(t,e,i,s,r,a={}){let o=a.sp??2;for(let l=0;l<r;l++){let c=Us(0,pe),h=Us(a.up?.[0]??.2,a.up?.[1]??1.1),f=o*Us(.55,1.15),u=a.cs;this.p(Array.isArray(t)?t[l%t.length]:t,e+Math.cos(c)*(a.r0||0),i,s+Math.sin(c)*(a.r0||0),{...a,c:u?u[l%u.length]:a.c,v:[Math.cos(c)*f,h*f,Math.sin(c)*f],r:a.rr===void 0?Us(0,pe):a.rr,vr:Us(-1,1)*(a.vr??5),l:(a.l||.6)*Us(.7,1.2)})}}ring(t,e,i,s,r={}){return this.p(r.s||"bigring",t,r.y??.12,e,{flat:1,z:[i*(r.from??.2),i],l:r.l||.45,c:s,a:r.a??.9,add:r.add??.5,fo:.7,ease:1,...r})}beam(t,e,i,s,r=.3,a={}){let o={a:t,b:e,w:i,c:Array.isArray(s)?s:Qh(s),l:r,t:0,f:a.f,al:a.a??1,keep:a.keep};return this.bs.push(o),o}text(t,e,i,s,r,a={}){this.ts.length>70&&this.ts.shift(),this.ts.push({x:t,y:e,z:i,s:String(s),w:Kd.indexOf(s),c:Array.isArray(r)?r:Qh(r),t:0,l:a.l||.8,k:a.k||1,vx:a.vx??Us(-14,14),up:a.up??46,pop:a.pop??1})}async pool(t,e){if(this.pools[t])return this.pools[t];let i=this.pools[t]={n:0},s=await e(t),r=Sr(s),a=(o,l)=>{let c=new Ps(s.geo,o,48);return c.frustumCulled=!1,c.count=0,c.instanceMatrix.setUsage(Fl),c.renderOrder=l,c};return i.a=a(r.main,2),i.b=a(r.line,1),i.s=a(r.depth,0),i.u=r.u,this.w.scene.add(i.a,i.b),this.w.sh.scene.add(i.s),i.ok=!0,i}put(t,e){let i=this.pools[t];!i?.ok||i.n>=48||(i.a.setMatrixAt(i.n,e),i.b.setMatrixAt(i.n,e),i.s.setMatrixAt(i.n,e),i.n++)}begin(){for(let t of[this.pb,this.fb,this.bb,this.tb,this.hb,this.ib])t.begin();for(let t in this.pools)this.pools[t].n=0}bar(t,e,i,s,r,a,o,l,c,h,f,u){let d=this.hb,m=d.n;m>=d.cap||(d.n++,d.a.aP.setXYZW(m,t,e,i,s),d.a.aS.setXYZW(m,r,a,o,l),d.a.aM.setXYZW(m,c,h,f,u))}icon(t,e,i,s,r,a,o,l=1){let c=this.ib,h=c.n;h>=c.cap||a<0||(c.n++,c.a.aP.setXYZW(h,t,e,i,s),c.a.aR.setXYZW(h,a,l,o,r))}end(t,e){this.time+=t;let i=0;for(let r of this.ps){if(r.t+=t,r.t>=r.l||(this.ps[i++]=r,r.t<0))continue;let a=r.t/r.l;if(r.vy-=r.g*t,r.d){let m=Math.exp(-r.d*t);r.vx*=m,r.vy*=m,r.vz*=m}r.x+=r.vx*t,r.y+=r.vy*t,r.z+=r.vz*t,r.y0!==void 0&&r.y<r.y0&&(r.y=r.y0,r.vy*=-.35,r.vx*=.6,r.vz*=.6),r.r+=r.vr*t;let o=r.x,l=r.y,c=r.z;if(r.fol){let m=r.fol();if(!m){r.t=99;continue}o+=m[0],l+=m[1],c+=m[2]}let h=r.ease?1-(1-a)**3:a,f=r.a*Math.min(1,a/Math.max(.001,r.fi))*Math.min(1,(1-a)/Math.max(.001,r.fo)),u=r.flat?this.fb:this.pb;if(u.n>=u.cap)continue;let d=u.n++;u.a.aP.setXYZW(d,o,l,c,(r.a0+(r.a1-r.a0)*h)*.5),u.a.aQ.setXYZW(d,r.r,r.s,r.flat,r.add),u.a.aK.setXYZW(d,r.kx,r.ky,r.near,0),u.a.aCol.setXYZW(d,r.c[0],r.c[1],r.c[2],f)}this.ps.length=i,i=0;for(let r of this.bs){if(r.t+=t,r.t>=r.l&&!r.keep||r.dead||(this.bs[i++]=r,r.f&&r.f(r)===!1))continue;let a=r.keep?.3:r.t/r.l,o=this.bb;if(o.n>=o.cap)continue;let l=o.n++;o.a.aA.setXYZW(l,...r.a,r.w*(1-a*a*.6)),o.a.aB.setXYZW(l,...r.b,1),o.a.aCol.setXYZW(l,...r.c,r.al*Math.min(1,(1-a)*2.2))}this.bs.length=i,i=0;let s=this.tb;for(let r of this.ts){if(r.t+=t,r.t>=r.l)continue;this.ts[i++]=r;let a=r.t/r.l,o=r.k*e*(r.pop?1+Math.max(0,.16-r.t)*4.5:1),l=Math.min(1,(1-a)*3),h=r.up*e*(1-(1-a)**2)/(this.h||800)*9;if(r.w>=0){if(s.n<s.cap){let d=s.n++;s.a.aP.setXYZW(d,r.x,r.y+h,r.z,r.vx*e*a),s.a.aR.setXYZW(d,r.w%4*.25,.25+(r.w/4|0)*96/512,58*o,22*o),s.a.aCol.setXYZW(d,...r.c,2+Math.min(.999,l)*1)}continue}let f=r.s,u=8.2*o;for(let d=0;d<f.length&&s.n<s.cap;d++){let m="0123456789+-".indexOf(f[d]);if(m<0)continue;let v=s.n++;s.a.aP.setXYZW(v,r.x,r.y+h,r.z,(d-(f.length-1)/2)*u+r.vx*e*a),s.a.aR.setXYZW(v,m*80/1024,0,14.5*o,23*o),s.a.aCol.setXYZW(v,...r.c,Math.min(.999,l)*1)}}this.ts.length=i;for(let r of[this.pb,this.fb,this.bb,this.tb,this.hb,this.ib])r.end();for(let r in this.pools){let a=this.pools[r];if(a.ok)for(let o of[a.a,a.b,a.s])o.count=a.n,o.visible=a.n>0,a.n&&(o.instanceMatrix.needsUpdate=!0)}}clear(){this.ps.length=this.bs.length=this.ts.length=this.proj.length=0}};function Aa(n){let t=n>>>0||1,e=()=>{t=t+1831565813|0;let i=Math.imul(t^t>>>15,1|t);return i=i+Math.imul(i^i>>>7,61|i)^i,((i^i>>>14)>>>0)/4294967296};return e.int=i=>e()*i|0,e.pick=i=>i[e()*i.length|0],e.shuffle=i=>{for(let s=i.length-1;s>0;s--){let r=e()*(s+1)|0;[i[s],i[r]]=[i[r],i[s]]}return i},e.state=()=>t,e.set=i=>{t=i|0},e}var Kt=(n,t,e,i,s,r,a,o,l,c,h,f,u,d,m,v,p)=>({id:n,n:t,c:e,o:i,h:s,hp:r,ad:a,as:o,arm:l,mr:c,r:h,m:f,skill:u,d,v:m,bio:v,p}),Oi=[Kt("jipai","\u96DE\u6392",1,"night","zoom",620,56,.75,25,25,1,[0,50],"\u9165\u8106\u9023\u6293","4 \u79D2\u5167\u653B\u901F\u63D0\u9AD8 {as}%\uFF0C\u6BCF\u6B21\u653B\u64CA\u591A\u9020\u6210 {dmg} \u9B54\u6CD5\u50B7\u5BB3\u3002",{as:[50,70,100],dmg:[32,48,78]},"\u6BD4\u81C9\u9084\u5927\uFF0C\u8D70\u8DEF\u6703\u6389\u5C51\u3002"),Kt("heilun","\u9ED1\u8F2A",1,"night","hiss",680,48,.58,40,30,1,[40,90],"\u71B1\u6E6F\u8B77\u9AD4","\u7372\u5F97 {sh} \u8B77\u76FE\uFF0C\u6301\u7E8C 4 \u79D2\uFF1B\u8B77\u76FE\u6D88\u5931\u6642\u71B1\u6E6F\u6FFA\u51FA\uFF0C\u5C0D\u76F8\u9130\u6575\u4EBA\u9020\u6210 {dmg} \u9B54\u6CD5\u50B7\u5BB3\u3002",{sh:[260,360,520],dmg:[90,135,210]},"\u6E6F\u5E95\u71AC\u4E86\u4E00\u6574\u665A\uFF0C\u813E\u6C23\u4E5F\u662F\u3002"),Kt("zhennai","\u73CD\u5976",2,"night","watch",520,52,.72,20,20,4,[0,65],"\u73CD\u73E0\u9023\u767C","\u671D\u76EE\u6A19\u9023\u5C04 {n} \u9846\u73CD\u73E0\uFF0C\u6BCF\u9846\u9020\u6210 {dmg} \u7269\u7406\u50B7\u5BB3\u4E26\u7A0D\u5FAE\u6E1B\u901F\u3002",{n:[6,6,7],dmg:[48,74,118]},"\u5FAE\u7CD6\u5C11\u51B0\uFF0C\u73CD\u73E0\u8981\u6EFF\u3002","pearl"),Kt("mianhua","\u68C9\u82B1\u7CD6",2,"night","knead",560,42,.62,25,25,3,[20,80],"\u96F2\u6735\u7CD6\u8863","\u70BA\u751F\u547D\u6700\u4F4E\u7684 {n} \u540D\u968A\u53CB\u88F9\u4E0A {sh} \u8B77\u76FE\uFF0C\u6301\u7E8C 5 \u79D2\u3002",{n:[2,2,3],sh:[225,330,510]},"\u592A\u967D\u592A\u5927\u6703\u7E2E\u6C34\u3002","puff"),Kt("digua","\u5730\u74DC\u7403",3,"night","swat",760,60,.68,30,30,2,[20,70],"\u5F48\u8DF3\u5730\u74DC\u7403","\u62CD\u51FA\u4E00\u9846\u5730\u74DC\u7403\uFF0C\u5728\u6575\u4EBA\u4E4B\u9593\u5F48\u8DF3 {n} \u6B21\uFF0C\u6BCF\u6B21\u9020\u6210 {dmg} \u9B54\u6CD5\u50B7\u5BB3\u4E26\u64CA\u6688 0.25 \u79D2\u3002",{n:[5,6,8],dmg:[82,122,200]},"\u5916\u9165\u5167Q\uFF0C\u4E2D\u9593\u662F\u7A7A\u7684\uFF0C\u8DDF\u4ED6\u8166\u888B\u4E00\u6A23\u3002","ball"),Kt("daju","\u5927\u6A58",5,"night","glutton",1150,75,.62,55,55,1,[60,130],"\u5927\u6A58\u70BA\u91CD","\u8DF3\u5411\u6575\u4EBA\u6700\u5BC6\u96C6\u7684\u5730\u65B9\u91CD\u91CD\u5750\u4E0B\uFF0C\u5C0D 2 \u683C\u5167\u6575\u4EBA\u9020\u6210 {dmg}\uFF0B\u81EA\u8EAB\u6700\u5927\u751F\u547D {hp}% \u7684\u9B54\u6CD5\u50B7\u5BB3\uFF0C\u4E26\u64CA\u6688 {st} \u79D2\u3002",{dmg:[160,265,1400],hp:[10,12,30],st:[1.5,2,4]},"\u4ED6\u6C92\u6709\u80D6\uFF0C\u53EA\u662F\u6BDB\u6BD4\u8F03\u84EC\u3002"),Kt("pingan","\u5E73\u5B89",1,"temple","knead",520,42,.62,20,25,3,[20,70],"\u5E73\u5B89\u7B26","\u6CBB\u7642\u751F\u547D\u6700\u4F4E\u7684\u968A\u53CB {heal}\uFF0C\u89E3\u9664\u4ED6\u8EAB\u4E0A\u7684\u8CA0\u9762\u6548\u679C\uFF0C\u4E26\u6E1B\u5C11\u53D7\u5230\u7684\u50B7\u5BB3 20%\uFF0C\u6301\u7E8C 2.5 \u79D2\u3002",{heal:[220,310,460]},"\u4E00\u85CD\u4E00\u9EC3\u7684\u773C\u775B\uFF0C\u770B\u5F97\u898B\u4F60\u4ECA\u5929\u7684\u904B\u6C23\u3002","charm"),Kt("luogu","\u947C\u9F13",1,"temple","yowl",570,42,.68,20,20,2,[0,55],"\u958B\u9053\u947C","\u6572\u97FF\u5927\u947C\uFF0C\u5C0D 2 \u683C\u5167\u6575\u4EBA\u9020\u6210 {dmg} \u9B54\u6CD5\u50B7\u5BB3\uFF0C\u653B\u901F\u964D\u4F4E 25%\uFF0C\u6301\u7E8C 3 \u79D2\u3002",{dmg:[140,210,340]},"\u51CC\u6668\u56DB\u9EDE\u6E96\u6642\u7DF4\u7FD2\u3002","note"),Kt("qiantong","\u7C64\u7B52",2,"temple","swat",660,56,.7,30,30,1,[0,55],"\u4ECA\u65E5\u904B\u52E2","\u62BD\u4E00\u652F\u7C64\uFF1A\u5927\u5409\u9020\u6210 {big} \u50B7\u5BB3\u4E26\u6FFA\u5C04\uFF1B\u4E2D\u5409\u9020\u6210 {mid} \u50B7\u5BB3\u4E26\u64CA\u6688 1.5 \u79D2\uFF1B\u5C0F\u5409\u9020\u6210 {sm} \u50B7\u5BB3\u4E26\u56DE\u5FA9\u7B49\u91CF\u751F\u547D\u3002",{big:[330,480,760],mid:[230,340,540],sm:[200,300,480]},"\u62BD\u5230\u51F6\u7684\u7C64\u90FD\u88AB\u4ED6\u5403\u6389\u4E86\u3002"),Kt("xingshi","\u9192\u7345",3,"temple","zoom",800,62,.78,35,35,1,[0,60],"\u8DF3\u6A01\u63A1\u9752","\u9023\u7E8C\u8E8D\u904E {n} \u540D\u6575\u4EBA\uFF0C\u6BCF\u6B21\u9020\u6210 {dmg} \u7269\u7406\u50B7\u5BB3\uFF0C\u843D\u5730\u5F8C\u7372\u5F97 {sh} \u8B77\u76FE\u3002",{n:[3,3,5],dmg:[115,172,285],sh:[150,225,370]},"\u9752\u83DC\u662F\u62FF\u4F86\u63A1\u7684\uFF0C\u4E0D\u662F\u62FF\u4F86\u5403\u7684\u3002"),Kt("menshen","\u9580\u795E",4,"temple","hiss",1120,68,.6,60,60,1,[50,110],"\u93AE\u5B85","\u7ACB\u8D77\u5927\u9580\uFF0C\u5632\u8AF7 2 \u683C\u5167\u6575\u4EBA {t} \u79D2\uFF1B\u9019\u6BB5\u6642\u9593\u53D7\u5230\u7684\u50B7\u5BB3\u964D\u4F4E {dr}%\uFF0C\u4E26\u628A\u64CB\u4E0B\u7684\u50B7\u5BB3\u53CD\u5F48\u4E00\u90E8\u5206\u3002",{t:[2.5,3,5],dr:[52,58,80]},"\u904E\u5E74\u624D\u63DB\u65B0\u8863\u670D\u3002"),Kt("hongxian","\u7D05\u7DDA",5,"temple","watch",820,62,.75,30,30,4,[30,100],"\u5343\u91CC\u59FB\u7DE3","\u7528\u7D05\u7DDA\u7D81\u4F4F {n} \u540D\u6575\u4EBA {t} \u79D2\uFF0C\u5148\u9020\u6210 {dmg} \u9B54\u6CD5\u50B7\u5BB3\uFF1B\u4E4B\u5F8C\u5176\u4E2D\u4E00\u500B\u53D7\u50B7\uFF0C\u5176\u4ED6\u4EBA\u4E5F\u53D7\u5230 {sp}% \u7684\u50B7\u5BB3\u3002",{n:[3,4,8],t:[6,6,8],dmg:[150,232,850],sp:[35,45,100]},"\u5979\u727D\u7684\u7DDA\uFF0C\u5F9E\u4F86\u6C92\u6709\u4EBA\u89E3\u958B\u904E\u3002","thread"),Kt("touyu","\u5077\u9B5A\u4ED4",1,"harbor","ambush",500,50,.72,20,20,1,[0,50],"\u9806\u624B\u727D\u9B5A","\u6293\u5411\u76EE\u6A19\u9020\u6210 {dmg} \u7269\u7406\u50B7\u5BB3\uFF0C\u5077\u8D70 {mn} \u9B54\u529B\uFF0C\u7136\u5F8C\u9583\u958B 1 \u79D2\u3002",{dmg:[135,205,330],mn:[15,20,30]},"\u9B5A\u8CA9\u90FD\u8A8D\u5F97\u4ED6\uFF0C\u4F46\u6C92\u6293\u5230\u904E\u3002"),Kt("xiaojuan","\u5C0F\u5377",1,"harbor","watch",480,48,.7,15,20,4,[0,60],"\u5674\u58A8","\u671D\u524D\u65B9\u5674\u58A8\uFF0C\u5C0D\u6247\u5F62\u5167\u6575\u4EBA\u9020\u6210 {dmg} \u9B54\u6CD5\u50B7\u5BB3\uFF0C\u4E26\u8B93\u4ED6\u5011\u770B\u4E0D\u898B\uFF08\u666E\u653B\u843D\u7A7A\uFF09{t} \u79D2\u3002",{dmg:[130,195,310],t:[1.5,2,3]},"\u982D\u4E0A\u90A3\u96BB\u662F\u6D3B\u7684\uFF0C\u4E0D\u8981\u4E82\u6478\u3002","inkdrop"),Kt("langhua","\u6D6A\u82B1",2,"harbor","zoom",660,56,.75,30,30,1,[0,60],"\u885D\u6D6A","\u8E29\u8457\u6D6A\u885D\u904E\u76EE\u6A19\uFF0C\u5C0D\u8DEF\u5F91\u4E0A\u6575\u4EBA\u9020\u6210 {dmg} \u7269\u7406\u50B7\u5BB3\u4E26\u63A8\u958B\uFF0C\u4E4B\u5F8C 3 \u79D2\u653B\u901F\u63D0\u9AD8 {as}%\u3002",{dmg:[150,225,360],as:[40,55,80]},"\u4E0D\u6015\u6C34\u7684\u8C93\uFF0C\u4E00\u767E\u96BB\u88E1\u6709\u4E00\u96BB\u3002"),Kt("jiusheng","\u6551\u751F\u5708",3,"harbor","knead",680,45,.65,30,30,3,[30,80],"\u62CB\u6551\u751F\u5708","\u628A\u6551\u751F\u5708\u62CB\u7D66\u751F\u547D\u6700\u4F4E\u7684\u968A\u53CB\uFF1A\u62C9\u56DE\u81EA\u5DF1\u8EAB\u908A\uFF0C\u7D66 {sh} \u8B77\u76FE\uFF0C\u4E26\u5728 4 \u79D2\u5167\u6CBB\u7642 {heal}\u3002",{sh:[340,490,780],heal:[260,380,610]},"\u4ECA\u5E74\u590F\u5929\u5DF2\u7D93\u6551\u4E86\u4E09\u96BB\u84BC\u8805\u3002","buoy"),Kt("dengta","\u71C8\u5854",3,"harbor","yowl",600,42,.68,25,25,4,[0,65],"\u9577\u591C\u5149\u675F","\u5C04\u51FA\u4E00\u9053\u5149\uFF0C\u5C0D\u6574\u689D\u76F4\u7DDA\u4E0A\u7684\u6575\u4EBA\u9020\u6210 {dmg} \u9B54\u6CD5\u50B7\u5BB3\uFF0C\u4E26\u964D\u4F4E\u9B54\u6297 30%\uFF0C\u6301\u7E8C 5 \u79D2\u3002",{dmg:[370,555,900]},"\u665A\u4E0A\u7761\u89BA\u8981\u6234\u773C\u7F69\u7684\u662F\u4ED6\u5BA4\u53CB\u3002","spark"),Kt("chuanzhang","\u8239\u9577",4,"harbor","glutton",1060,70,.62,50,45,1,[40,100],"\u62CB\u9328","\u628A\u9328\u7529\u5411 5 \u683C\u5167\u6700\u9060\u7684\u6575\u4EBA\uFF0C\u62C9\u5230\u9762\u524D\u9020\u6210 {dmg} \u9B54\u6CD5\u50B7\u5BB3\u4E26\u64CA\u6688 {st} \u79D2\uFF0C\u9644\u8FD1\u968A\u53CB\u6703\u4E00\u8D77\u6253\u4ED6\u3002",{dmg:[270,405,1200],st:[1.5,2,4]},"\u9000\u4F11\u4E09\u6B21\u4E86\uFF0C\u6BCF\u6B21\u90FD\u8AAA\u662F\u6700\u5F8C\u4E00\u8D9F\u3002"),Kt("shaoye","\u5C11\u723A",1,"mansion","swat",640,54,.7,25,25,1,[0,55],"\u63A8\u4E0B\u53BB","\u628A\u7D05\u9152\u676F\u63A8\u5411\u76EE\u6A19\uFF0C\u9020\u6210 {dmg} \u9B54\u6CD5\u50B7\u5BB3\uFF0C\u73BB\u7483\u788E\u7247\u8B93\u8B77\u7532\u964D\u4F4E {sr}%\uFF0C\u6301\u7E8C 4 \u79D2\u3002",{dmg:[205,308,490],sr:[30,30,45]},"\u770B\u8457\u4F60\u7684\u773C\u775B\uFF0C\u6162\u6162\u5730\uFF0C\u628A\u5B83\u63A8\u4E0B\u53BB\u3002"),Kt("guanjia","\u7BA1\u5BB6",2,"mansion","ambush",590,58,.78,25,25,1,[0,50],"\u9910\u5200\u670D\u52D9","\u5C04\u51FA 3 \u628A\u9910\u5200\uFF0C\u6BCF\u628A\u9020\u6210 {dmg} \u7269\u7406\u50B7\u5BB3\uFF1B\u82E5\u76EE\u6A19\u5012\u4E0B\uFF0C\u7ACB\u523B\u518D\u670D\u52D9\u4E0B\u4E00\u4F4D\u3002",{dmg:[88,132,215]},"\u300C\u60A8\u7684\u665A\u9910\uFF0C\u4EE5\u53CA\u60A8\u7684\u6575\u4EBA\u3002\u300D"),Kt("gongjue","\u516C\u7235",2,"mansion","hiss",750,50,.58,45,40,1,[40,90],"\u8CB4\u65CF\u79AE\u5100","3 \u79D2\u5167\u53D7\u5230\u7684\u50B7\u5BB3\u964D\u4F4E {dr}%\uFF0C\u4E26\u56DE\u5FA9 {heal} \u751F\u547D\u3002",{dr:[45,50,60],heal:[220,320,500]},"\u6BDB\u8981\u68B3\u4E00\u767E\u4E0B\uFF0C\u5C11\u4E00\u4E0B\u90FD\u4E0D\u884C\u3002"),Kt("furen","\u592B\u4EBA",3,"mansion","yowl",600,42,.68,25,30,3,[20,85],"\u9999\u6C34","\u5728\u6575\u4EBA\u6700\u5BC6\u96C6\u8655\u5674\u9999\u6C34\uFF0C4 \u79D2\u5167\u6BCF\u79D2\u5C0D 1 \u683C\u5167\u6575\u4EBA\u9020\u6210 {dmg} \u9B54\u6CD5\u50B7\u5BB3\uFF0C\u4E26\u8B93\u4ED6\u5011\u653B\u901F\u964D\u4F4E 30%\u3002",{dmg:[95,142,235]},"\u5979\u9032\u9580\u4E4B\u524D\uFF0C\u5473\u9053\u5148\u9032\u9580\u3002","perfume"),Kt("buou","\u5E03\u5076",4,"mansion","knead",820,50,.65,35,40,3,[30,90],"\u878D\u5316\u4F60\u5FC3","\u7671\u8EDF\u5728\u5730\uFF0C\u8FF7\u4F4F 2 \u683C\u5167\u6575\u4EBA {t} \u79D2\uFF0C\u4E26\u6CBB\u7642\u5168\u968A {heal}\u3002",{t:[1.2,1.6,3.5],heal:[165,250,800]},"\u62B1\u8D77\u4F86\u6703\u6574\u96BB\u5782\u4E0B\u53BB\uFF0C\u50CF\u4E00\u689D\u6BDB\u5DFE\u3002","heart"),Kt("zhaocai","\u62DB\u8CA1",5,"mansion","swat",1e3,72,.7,45,45,2,[20,90],"\u62DB\u8CA1\u9032\u5BF6","\u62DB\u624B\u964D\u4E0B\u91D1\u5E63\u96E8\uFF0C{n} \u679A\u91D1\u5E63\u96A8\u6A5F\u7838\u5411\u6575\u4EBA\uFF0C\u6BCF\u679A\u9020\u6210 {dmg} \u9B54\u6CD5\u50B7\u5BB3\uFF1B\u6BCF\u6B21\u65BD\u653E\u6709 {g}% \u6A5F\u7387\u591A\u7D66\u4F60 1 \u689D\u5C0F\u9B5A\u4E7E\u3002",{n:[18,22,40],dmg:[80,120,350],g:[35,50,100]},"\u5DE6\u624B\u62DB\u5BA2\uFF0C\u53F3\u624B\u62DB\u8CA1\uFF0C\u5C3E\u5DF4\u62DB\u4F60\u904E\u4F86\u3002","coin"),Kt("cainiao","\u83DC\u9CE5",1,"village","hiss",650,48,.6,35,35,1,[30,80],"\u934B\u84CB\u9632\u79A6","\u7372\u5F97 {sh} \u8B77\u76FE 4 \u79D2\uFF0C\u76F8\u9130\u968A\u53CB\u4E5F\u7372\u5F97\u4E00\u534A\u3002",{sh:[240,340,520]},"\u982D\u76D4\u662F\u8DDF\u5EDA\u623F\u501F\u7684\u3002"),Kt("huofu","\u4F19\u4F15",1,"village","glutton",660,50,.6,30,25,1,[20,80],"\u5927\u934B\u83DC","\u958B\u98EF\uFF01\u6CBB\u7642\u81EA\u5DF1 {heal}\uFF0C\u76F8\u9130\u968A\u53CB\u6CBB\u7642 40%\u3002",{heal:[260,370,560]},"\u716E\u4EC0\u9EBC\u90FD\u662F\u4E00\u5927\u934B\uFF0C\u4E0D\u5403\u5B8C\u4E0D\u51C6\u8D70\u3002"),Kt("haobing","\u865F\u5175",2,"village","knead",560,44,.65,25,25,3,[20,75],"\u885D\u92D2\u865F","\u5439\u97FF\u865F\u89D2\uFF0C2 \u683C\u5167\u968A\u53CB\u653B\u901F\u63D0\u9AD8 {as}%\uFF0C\u6301\u7E8C 4 \u79D2\uFF0C\u4E26\u56DE\u5FA9 {heal} \u751F\u547D\u3002",{as:[30,40,60],heal:[80,120,200]},"\u8D77\u5E8A\u865F\u4E00\u97FF\uFF0C\u6574\u689D\u5DF7\u5B50\u90FD\u8D77\u5E8A\u3002","note"),Kt("chihou","\u65A5\u5019",3,"village","ambush",680,64,.8,30,30,1,[20,70],"\u9707\u64BC\u5F48","\u8DF3\u5230\u6700\u9060\u7684\u6575\u4EBA\u8EAB\u908A\u4E1F\u51FA\u9707\u64BC\u5F48\uFF0C\u5C0D 1 \u683C\u5167\u6575\u4EBA\u9020\u6210 {dmg} \u9B54\u6CD5\u50B7\u5BB3\u4E26\u64CA\u6688 {st} \u79D2\u3002",{dmg:[170,255,420],st:[1,1.3,2]},"\u4F60\u4EE5\u70BA\u90A3\u662F\u4E00\u68F5\u8349\u3002"),Kt("paozhang","\u7832\u9577",3,"village","watch",600,62,.68,25,25,4,[0,85],"\u8FEB\u64CA\u7832","\u5411\u6575\u4EBA\u6700\u5BC6\u96C6\u8655\u9023\u6253 {n} \u767C\uFF0C\u6BCF\u767C\u5C0D 1 \u683C\u5167\u6575\u4EBA\u9020\u6210 {dmg} \u7269\u7406\u50B7\u5BB3\u3002",{n:[3,3,5],dmg:[145,218,370]},"\u8033\u6735\u4E0D\u592A\u597D\uFF0C\u4F60\u8981\u5927\u8072\u4E00\u9EDE\u3002","bomb"),Kt("lianzhang","\u8001\u9023\u9577",4,"village","zoom",950,76,.82,45,40,1,[0,70],"\u6700\u5F8C\u4E00\u5F79","\u514D\u75AB\u63A7\u5236\uFF0C{t} \u79D2\u5167\u539F\u5730\u6A6B\u6383 {n} \u6B21\uFF0C\u6BCF\u6B21\u5C0D 1 \u683C\u5167\u6575\u4EBA\u9020\u6210 {dmg} \u7269\u7406\u50B7\u5BB3\uFF0C\u4E26\u56DE\u5FA9\u9020\u6210\u50B7\u5BB3\u7684 30%\u3002",{t:[1.6,1.6,2],n:[6,6,10],dmg:[60,91,270]},"\u90A3\u96BB\u773C\u775B\u7684\u6545\u4E8B\uFF0C\u4ED6\u6709\u4E03\u7A2E\u7248\u672C\u3002"),Kt("shutong","\u66F8\u50EE",1,"books","yowl",480,38,.68,15,20,4,[0,50],"\u66F8\u9801\u98DB\u821E","\u5C04\u51FA 3 \u5F35\u66F8\u9801\uFF0C\u6BCF\u5F35\u9020\u6210 {dmg} \u9B54\u6CD5\u50B7\u5BB3\u3002",{dmg:[84,126,205]},"\u628A\u501F\u66F8\u8B49\u54AC\u721B\u4E86\uFF0C\u6240\u4EE5\u4F4F\u4E0B\u4F86\u3002","page"),Kt("moshui","\u58A8\u6C34",2,"books","swat",600,50,.7,25,25,2,[10,65],"\u6253\u7FFB\u58A8\u6C34","\u628A\u58A8\u6C34\u74F6\u63A8\u5230\u76EE\u6A19\u8173\u4E0B\uFF0C\u5C0D 1 \u683C\u5167\u6575\u4EBA\u9020\u6210 {dmg} \u9B54\u6CD5\u50B7\u5BB3\u4E26\u6C89\u9ED8 {t} \u79D2\u3002",{dmg:[155,232,370],t:[2,2.5,3.5]},"\u539F\u672C\u662F\u767D\u8C93\u3002","inkdrop"),Kt("keshui","\u778C\u7761",2,"books","glutton",780,50,.55,35,35,1,[40,100],"\u6253\u500B\u76F9","\u7761 2.5 \u79D2\uFF0C\u53D7\u5230\u7684\u50B7\u5BB3\u964D\u4F4E 35%\uFF0C\u6BCF\u79D2\u56DE\u5FA9 {heal}% \u6700\u5927\u751F\u547D\uFF1B\u9192\u4F86\u4F38\u61F6\u8170\uFF0C\u5C0D\u76F8\u9130\u6575\u4EBA\u9020\u6210 {dmg} \u9B54\u6CD5\u50B7\u5BB3\u4E26\u64CA\u6688 0.8 \u79D2\u3002",{heal:[9,10,14],dmg:[150,225,360]},"\u4E00\u5929\u7761\u5341\u516B\u5C0F\u6642\uFF0C\u5269\u4E0B\u516D\u5C0F\u6642\u5728\u627E\u5730\u65B9\u7761\u3002"),Kt("zhentan","\u5075\u63A2",3,"books","ambush",660,66,.8,30,30,1,[0,55],"\u627E\u5230\u7834\u7DBB","\u6A19\u8A18\u76EE\u6A19 5 \u79D2\uFF0C\u8B93\u4ED6\u53D7\u5230\u7684\u50B7\u5BB3\u63D0\u9AD8 {vu}%\uFF0C\u518D\u88DC\u4E0A\u4E00\u8A18\u5FC5\u5B9A\u7206\u64CA\u7684 {dmg} \u7269\u7406\u50B7\u5BB3\u3002",{vu:[20,22,30],dmg:[230,345,560]},"\u7F50\u7F50\u4E0D\u898B\u4E86\uFF0C\u5147\u624B\u5C31\u5728\u9019\u9593\u5C4B\u5B50\u88E1\u3002"),Kt("shiren","\u8A69\u4EBA",4,"books","watch",680,64,.78,25,30,4,[0,80],"\u7D19\u98DB\u6A5F\u9577\u8A69","\u653E\u51FA {n} \u67B6\u7D19\u98DB\u6A5F\uFF0C\u96A8\u6A5F\u98DB\u5411\u6575\u4EBA\uFF0C\u6BCF\u67B6\u9020\u6210 {dmg} \u9B54\u6CD5\u50B7\u5BB3\u3002",{n:[9,10,24],dmg:[98,147,320]},"\u5BEB\u4E86\u4E09\u767E\u9996\uFF0C\u90FD\u5728\u8B1B\u540C\u4E00\u689D\u9B5A\u3002","plane"),Kt("jiuming","\u4E5D\u547D",5,"books","yowl",880,48,.72,30,35,4,[30,90],"\u4E5D\u547D\u9B42\u706B","\u53EC\u51FA 9 \u5718\u9B42\u706B\u8FFD\u64CA\u6575\u4EBA\uFF0C\u6BCF\u5718\u9020\u6210 {dmg} \u9B54\u6CD5\u50B7\u5BB3\u3002\u88AB\u6253\u5012\u6642\uFF0C\u6703\u7528\u6389\u4E00\u689D\u547D\uFF0C\u4EE5 {rv}% \u751F\u547D\u7AD9\u8D77\u4F86\uFF08\u6BCF\u5834\u4E00\u6B21\uFF09\u3002",{dmg:[130,195,700],rv:[40,50,100]},"\u9084\u5269\u5E7E\u689D\u547D\uFF0C\u5979\u81EA\u5DF1\u4E5F\u5FD8\u4E86\u3002","soul"),Kt("caicha","\u63A1\u8336",1,"wild","watch",480,48,.72,15,20,4,[0,55],"\u4E00\u5FC3\u4E8C\u8449","\u5411 3 \u540D\u4E0D\u540C\u7684\u6575\u4EBA\u5404\u5C04\u51FA\u4E00\u7247\u8336\u8449\uFF0C\u9020\u6210 {dmg} \u7269\u7406\u50B7\u5BB3\uFF0C\u4E26\u56DE\u5FA9\u81EA\u5DF1 {heal} \u751F\u547D\u3002",{dmg:[105,158,250],heal:[90,130,200]},"\u53EA\u63A1\u65E9\u4E0A\u516D\u9EDE\u524D\u7684\u90A3\u4E00\u7247\u3002","tealeaf"),Kt("xianggu","\u9999\u83C7",2,"wild","yowl",560,40,.65,25,25,3,[0,65],"\u5B62\u5B50\u96F2","\u5728\u76EE\u6A19\u8EAB\u4E0A\u653E\u51FA\u5B62\u5B50\uFF0C5 \u79D2\u5167\u5C0D 1 \u683C\u5167\u6575\u4EBA\u5171\u9020\u6210 {dmg} \u9B54\u6CD5\u50B7\u5BB3\uFF0C\u4E26\u8B93\u4ED6\u5011\u53D7\u5230\u7684\u6CBB\u7642\u6E1B\u534A\u3002",{dmg:[310,465,750]},"\u4E0B\u904E\u96E8\u4E4B\u5F8C\u6703\u8B8A\u591A\u96BB\u3002","spore"),Kt("zhusun","\u7AF9\u7B4D",3,"wild","hiss",880,56,.58,50,45,1,[50,100],"\u96E8\u5F8C\u6625\u7B4D","\u7AF9\u7B4D\u5F9E\u5730\u9762\u5192\u51FA\uFF0C\u5C0D 1 \u683C\u5167\u6575\u4EBA\u9020\u6210 {dmg} \u9B54\u6CD5\u50B7\u5BB3\u4E26\u64CA\u98DB {st} \u79D2\uFF0C\u81EA\u5DF1\u96D9\u9632\u63D0\u9AD8 {ar}\uFF0C\u6301\u7E8C 4 \u79D2\u3002",{dmg:[155,232,380],st:[1.2,1.4,2],ar:[30,45,80]},"\u525D\u5230\u6700\u5F8C\uFF0C\u88E1\u9762\u9084\u662F\u8C93\u3002"),Kt("asen","\u963F\u68EE",3,"wild","glutton",900,62,.65,40,40,1,[20,80],"\u8001\u6A39\u5DE8\u638C","\u5DE8\u638C\u6A6B\u62CD\uFF0C\u5C0D\u524D\u65B9\u6247\u5F62\u6575\u4EBA\u9020\u6210 {dmg}\uFF0B\u81EA\u8EAB\u6700\u5927\u751F\u547D {hp}% \u7684\u7269\u7406\u50B7\u5BB3\uFF0C\u56DE\u5FA9\u9020\u6210\u50B7\u5BB3\u7684 50%\u3002",{dmg:[105,158,260],hp:[6,7,10]},"\u982D\u4E0A\u7684\u9CE5\u5DE2\u6709\u4EBA\u4F4F\uFF0C\u8D70\u8DEF\u8981\u8F15\u3002"),Kt("shihu","\u77F3\u864E",4,"wild","ambush",780,82,.85,35,35,1,[0,60],"\u6708\u4E0B\u64B2\u64CA","\u64B2\u5411\u751F\u547D\u6700\u4F4E\u7684\u6575\u4EBA\uFF0C\u9020\u6210 {dmg} \u7269\u7406\u50B7\u5BB3\u4E26\u8B93\u4ED6\u6D41\u8840\uFF1B\u82E5\u56E0\u6B64\u6253\u5012\u5C0D\u65B9\uFF0C\u7ACB\u523B\u518D\u64B2\u4E00\u6B21\u3002",{dmg:[260,390,1100]},"\u904E\u99AC\u8DEF\u8ACB\u6162\u884C\uFF0C\u9019\u88E1\u662F\u4ED6\u5BB6\u3002"),Kt("yunbao","\u96F2\u8C79",5,"wild","zoom",950,82,.9,40,40,1,[0,80],"\u96F2\u7AEF","\u5316\u70BA\u96F2\u9727\uFF0C\u7121\u6CD5\u88AB\u9078\u4E2D\uFF1B{t} \u79D2\u5167\u7A81\u8972 3 \u683C\u5167\u6575\u4EBA {n} \u6B21\uFF0C\u6BCF\u6B21\u9020\u6210 {dmg} \u7269\u7406\u50B7\u5BB3\u4E26\u8996\u70BA\u666E\u653B\u3002",{t:[1.8,1.8,2.5],n:[9,10,25],dmg:[106,159,380]},"\u5927\u5BB6\u8AAA\u7260\u5DF2\u7D93\u4E0D\u5728\u4E86\u3002\u7260\u53EA\u662F\u4E0D\u60F3\u88AB\u627E\u5230\u3002")],Ft=Object.fromEntries(Oi.map(n=>[n.id,n])),Ra=[1,2,3,4,5].map(n=>Oi.filter(t=>t.c===n)),bn=(n,t,e,i,s,r,a,o,l,c={})=>({id:n,n:t,c:1,hp:e,ad:i,as:s,arm:r,mr:a,r:o,m:l,foe:1,v:{},...c}),Rx=Object.fromEntries([bn("laser","\u7D05\u5149\u9EDE",260,28,.7,0,0,1,[0,999],{dodge:.25,d:"\u600E\u9EBC\u6293\u90FD\u6293\u4E0D\u5230\u3002"}),bn("roach","\u5C0F\u5F37",420,42,.8,10,10,1,[0,999],{ms:1.6,d:"\u6703\u98DB\u7684\u90A3\u7A2E\u3002"}),bn("cuke","\u5C0F\u9EC3\u74DC",900,50,.6,20,20,1,[0,60],{d:"\u5B89\u5B89\u975C\u975C\u653E\u5728\u4F60\u80CC\u5F8C\u3002"}),bn("robo","\u6383\u5730\u6A5F\u5668\u4EBA",1300,62,.65,45,20,1,[20,70],{d:"\u5361\u4F4F\u4E86\u4E5F\u6703\u7E7C\u7E8C\u8F49\u3002"}),bn("vac","\u5438\u5875\u5668",3400,110,.6,45,45,1,[30,90],{big:1.5,d:"\u4E00\u63D2\u96FB\uFF0C\u5168\u5BB6\u7684\u8C93\u90FD\u4E0D\u898B\u4E86\u3002"}),bn("dryer","\u5439\u98A8\u6A5F",1900,70,.7,30,50,3,[0,70],{p:"hot",d:"\u71B1\u98A8\u6A21\u5F0F\u3002"}),bn("carrier","\u5916\u51FA\u7C60",5200,130,.55,60,60,1,[40,100],{big:1.5,d:"\u770B\u5230\u5B83\uFF0C\u5C31\u77E5\u9053\u8981\u53BB\u6253\u91DD\u4E86\u3002"}),bn("tub","\u6D17\u6FA1\u65E5",9e3,170,.6,70,70,2,[40,100],{big:1.6,p:"bubble",d:"\u6240\u6709\u8C93\u7684\u60E1\u5922\u3002"}),bn("fish1","\u5433\u90ED\u9B5A",450,0,.5,20,20,1,[0,999],{fish:1,d:"\u958B\u6230\u6642\u5438\u5F15\u9644\u8FD1\u6575\u4EBA\u7684\u6CE8\u610F\u3002"}),bn("fish2","\u5927\u9BAA\u9B5A",1600,0,.5,40,40,1,[0,999],{fish:1,big:1.15,d:"\u958B\u6230\u6642\u5438\u5F15\u9644\u8FD1\u6575\u4EBA\u7684\u6CE8\u610F\u3002"}),bn("fish3","\u65D7\u9B5A\u738B",3200,160,.7,70,70,1,[0,999],{fish:1,big:1.3,d:"\u958B\u6230\u6642\u5438\u5F15\u9644\u8FD1\u6575\u4EBA\uFF0C\u9084\u6703\u7528\u528D\u5634\u523A\u4EBA\u3002"})].map(n=>[n.id,n])),Rr=n=>Ft[n]||Rx[n];var ri=n=>1-n.team,Cx=(n,t,e)=>{let i=n.foes(t).filter(s=>s!==e);return i.length?i:n.ok(e)?[e]:[]},Yd=(n,t,e)=>n.ok(e)?e:n.nearest(t),Jd=(n,t,e,i)=>{let[s,r]=Ue[t.hex],[a,o]=Ue[e.hex],l=Math.hypot(a-s,o-r)||1,c=t.hex,h=-1;for(let f=0;f<48;f++){if(n.occ[f]>=0&&f!==t.hex)continue;let u=Ue[f][0]-s,d=Ue[f][1]-r,m=(u*(a-s)+d*(o-r))/l;Math.abs(u*(o-r)-d*(a-s))/l<.75&&m<=l+i&&m>h&&(h=m,c=f)}return c},Cr={jipai:{init:(n,t)=>t.on.hit.push((e,i,s)=>{i.crisp&&e.has(i,"crisp")&&(e.hurt(i,s,i.crisp,"m",{skill:0}),e.fx("crumb",{u:s.i}))}),f(n,t,e,i){t.crisp=i.dmg,n.add(t,"as",i.as,4,{id:"crisp"}),n.fx("fry",{u:t.i})}},heilun:{self:1,f(n,t,e,i){n.fx("soupUp",{u:t.i}),n.shield(t,t,i.sh,4,{end:()=>{if(t.alive){n.fx("soup",{u:t.i});for(let s of n.around(t.hex,1,ri(t)))n.hurt(t,s,i.dmg)}}})}},zhennai:{f(n,t,e,i){t.busy=i.n*.09+.1;for(let s=0;s<i.n;s++)n.after(s*.09,()=>{let r=Yd(n,t,e);r&&t.alive&&n.shoot(t,r,"pearl",a=>{n.hurt(t,a,i.dmg,"p"),n.add(a,"slow",15,1.5),n.fx("pearl",{u:a.i})},{sp:11,arc:.1,sz:1.5})})}},mianhua:{self:1,f(n,t,e,i){for(let s of n.pals(t).sort((r,a)=>r.hp/r.mhp-a.hp/a.mhp).slice(0,i.n))n.shield(t,s,i.sh,5),n.fx("candy",{u:s.i})}},digua:{f(n,t,e,i){let s=i.n,r=(a,o)=>n.shoot(a,o,"ball",l=>{if(n.hurt(t,l,i.dmg),n.stun(l,.25),n.fx("bounce",{u:l.i}),--s>0){let c=Cx(n,t,l).sort((h,f)=>fe(h.hex,l.hex)-fe(f.hex,l.hex));c.length&&r(l,c[0])}},{dur:.3,arc:1,sz:1.5,sure:1});r(t,e)}},daju:{f(n,t,e,i){let s=n.cluster(t,2,4)||e;n.fx("shadow",{h:s.hex,r:2,t:.75}),n.leap(t,s.hex,.75,()=>{n.fx("slam",{u:t.i,r:2});for(let r of n.around(t.hex,2,ri(t)))n.hurt(t,r,i.dmg+t.mhp*i.hp/100/t.ap),n.stun(r,i.st)},{h:3.2})}},pingan:{self:1,f(n,t,e,i){let s=n.weakest(n.pals(t));s&&(n.cleanse(s),n.heal(t,s,i.heal),n.add(s,"dr",20,2.5,{id:"bless"}),n.fx("bless",{u:s.i,from:t.i}))}},luogu:{f(n,t,e,i){n.fx("gong",{u:t.i,r:2});for(let s of n.around(t.hex,2,ri(t)))n.hurt(t,s,i.dmg),n.add(s,"slow",25,3)}},qiantong:{f(n,t,e,i){let s=n.r();if(s<.34){n.fx("omen",{u:t.i,lv:2}),n.hurt(t,e,i.big,"p");for(let r of n.around(e.hex,1,e.team))r!==e&&n.hurt(t,r,i.big*.4,"p");n.fx("omenHit",{u:e.i,lv:2})}else if(s<.67)n.fx("omen",{u:t.i,lv:1}),n.hurt(t,e,i.mid,"p"),n.stun(e,1.5),n.fx("omenHit",{u:e.i,lv:1});else{n.fx("omen",{u:t.i,lv:0});let r=n.hurt(t,e,i.sm,"p");n.heal(t,t,r,{raw:1}),n.fx("omenHit",{u:e.i,lv:0})}}},xingshi:{f(n,t,e,i){let s=new Set,r=i.n,a=l=>{if(!l||!t.alive)return o();s.add(l.i),n.leap(t,l.hex,.3,()=>{if(n.ok(l)&&(n.hurt(t,l,i.dmg,"p"),n.fx("lion",{u:l.i})),--r>0){let c=n.foes(t).filter(h=>!s.has(h.i));a(n.nearest(t,c.length?c:n.foes(t)))}else o()},{h:1.3})},o=()=>{t.alive&&(n.shield(t,t,i.sh,4),n.fx("firework",{u:t.i}))};a(e)}},menshen:{self:1,init:(n,t)=>t.on.struck.push((e,i,s)=>{e.has(i,"gate")&&(e.dmg(i,s,s.ad*.5,"m",{dot:1}),e.fx("reflect",{u:s.i}))}),f(n,t,e,i){n.fx("gate",{u:t.i,t:i.t}),n.add(t,"dr",i.dr,i.t,{id:"gate"});for(let s of n.around(t.hex,2,ri(t)))n.add(s,"taunt",0,i.t,{src:t.i})}},hongxian:{f(n,t,e,i){let s=n.foes(t).sort((a,o)=>fe(a.hex,e.hex)-fe(o.hex,e.hex)).slice(0,i.n);for(let a of s)n.hurt(t,a,i.dmg);let r=s.filter(a=>a.alive).map(a=>a.i);if(r.length>1){let a={ids:r,p:i.sp/100};(n.links||=[]).push(a),n.fx("thread",{from:t.i,ids:r.slice(),t:i.t}),n.after(i.t,()=>{n.links=n.links.filter(o=>o!==a)})}}},touyu:{f(n,t,e,i){n.hurt(t,e,i.dmg,"p"),e.mana=Math.max(0,e.mana-i.mn),t.mana=Math.min(t.mmx-5,t.mana+i.mn*.6),n.fx("steal",{u:e.i,from:t.i}),n.add(t,"unt",0,.9,{self:1}),n.fx("vanish",{u:t.i});let s=Mr[t.hex].filter(r=>n.occ[r]<0).sort((r,a)=>fe(a,e.hex)-fe(r,e.hex));s.length&&n.leap(t,s[0],.35,null,{h:.6})}},xiaojuan:{f(n,t,e,i){n.fx("ink",{u:t.i,to:e.i});for(let s of n.cone(t,e,4.3,.8))n.after(.15,()=>{n.hurt(t,s,i.dmg),n.add(s,"blind",0,i.t)})}},langhua:{f(n,t,e,i){let s=Jd(n,t,e,2.4),r=n.line(t,e,.8,fe(t.hex,s)+.6),a=t.hex;n.fx("wave",{u:t.i,from:a,to:s}),n.leap(t,s,.42,()=>n.add(t,"as",i.as,3,{id:"surf"}),{h:.25});for(let o of r)n.after(.1+fe(a,o.hex)*.07,()=>{n.hurt(t,o,i.dmg,"p"),o.alive&&n.push(o,a,1)})}},jiusheng:{self:1,f(n,t,e,i){let s=n.pals(t).filter(o=>o!==t),r=n.weakest(s.length?s:[t]);if(!r)return;let a=()=>{if(r.alive){r!==t&&ye(t.hex,r.hex)>2&&r.b.r>1&&n.pull(r,t.hex,.35),n.shield(t,r,i.sh,4),n.fx("buoy",{u:r.i});for(let o=1;o<=4;o++)n.after(o,()=>n.heal(t,r,i.heal/4))}};r===t?a():n.lob(t,r.hex,"buoy",a,{dur:.4,arc:1,sz:1.2})}},dengta:{f(n,t,e,i){n.fx("beam",{u:t.i,to:e.i});for(let s of n.line(t,e,.7))n.hurt(t,s,i.dmg),n.add(s,"sM",30,5)}},chuanzhang:{f(n,t,e,i){let s=n.far(t,5)||e;n.shoot(t,s,"anchor",r=>{if(n.hurt(t,r,i.dmg),!!r.alive){ye(t.hex,r.hex)>1&&n.pull(r,t.hex,.35),n.stun(r,i.st),n.fx("anchor",{u:r.i,from:t.i}),t.tgt=r.i;for(let a of n.pals(t))ye(a.hex,r.hex)<=Math.max(2,a.b.r)&&(a.tgt=r.i)}},{sp:9,arc:.15,sz:1.4,sure:1})}},shaoye:{f(n,t,e,i){n.lob(t,e.hex,"wine",()=>{n.fx("glass",{h:e.hex}),n.ok(e)&&(n.hurt(t,e,i.dmg),n.add(e,"sA",i.sr,4))},{dur:.35,arc:.7,sz:1.3})}},guanjia:{f(n,t,e,i){let s=(r,a)=>{for(let o=0;o<3;o++)n.after(o*.09,()=>{t.alive&&n.ok(r)&&n.shoot(t,r,"knife",l=>{if(n.hurt(t,l,i.dmg,"p"),n.fx("knife",{u:l.i}),o===2&&!l.alive&&a<3){let c=n.nearest(t);c&&t.alive&&s(c,a+1)}},{sp:12,arc:.05,miss:()=>{if(o===2&&a<3){let l=n.nearest(t);l&&t.alive&&s(l,a+1)}}})})};s(e,0)}},gongjue:{self:1,f(n,t,e,i){n.fx("noble",{u:t.i}),n.add(t,"dr",i.dr,3,{id:"noble"}),n.heal(t,t,i.heal)}},furen:{f(n,t,e,i){let s=n.cluster(t,1,5)||e,r=s.hex;n.fx("perfume",{h:r,t:4,r:1});for(let a=0;a<4;a++)n.after(.2+a,()=>{for(let o of n.around(r,1,ri(t)))n.hurt(t,o,i.dmg),n.add(o,"slow",30,1.2)})}},buou:{f(n,t,e,i){t.busy=.9,n.fx("flop",{u:t.i,r:2});for(let s of n.around(t.hex,2,ri(t)))n.stun(s,i.t,{k:"charm"});for(let s of n.pals(t))n.heal(t,s,i.heal),n.fx("heartHeal",{u:s.i})}},zhaocai:{f(n,t,e,i){t.busy=.8,n.fx("wave2",{u:t.i});for(let s=0;s<i.n;s++)n.after(.1+s*1.6/i.n,()=>{let r=n.foes(t);if(!r.length)return;let a=n.r.pick(r);n.lob(t,a.hex,"coin",()=>{n.ok(a)&&n.hurt(t,a,i.dmg),n.fx("coinHit",{h:a.hex})},{dur:.4,drop:1})});n.r()*100<i.g&&(n.coins[t.team]++,n.e({k:"coin",u:t.i}))}},cainiao:{self:1,f(n,t,e,i){n.fx("pot",{u:t.i}),n.shield(t,t,i.sh,4);for(let s of n.pals(t))s!==t&&ye(s.hex,t.hex)===1&&n.shield(t,s,i.sh/2,4)}},huofu:{self:1,f(n,t,e,i){n.fx("stew",{u:t.i}),n.heal(t,t,i.heal);for(let s of n.pals(t))s!==t&&ye(s.hex,t.hex)===1&&(n.heal(t,s,i.heal*.4),n.fx("steam",{u:s.i}))}},haobing:{self:1,f(n,t,e,i){n.fx("bugle",{u:t.i});for(let s of n.pals(t))ye(s.hex,t.hex)<=2&&(n.add(s,"as",i.as,4,{id:"bugle"}),n.heal(t,s,i.heal),n.fx("cheerUp",{u:s.i}))}},chihou:{f(n,t,e,i){let s=n.far(t)||e;n.leap(t,s.hex,.4,()=>{n.fx("flash",{u:t.i});for(let r of n.around(s.alive?s.hex:t.hex,1,ri(t)))n.hurt(t,r,i.dmg),n.stun(r,i.st);t.tgt=s.i},{h:1.6})}},paozhang:{f(n,t,e,i){t.busy=i.n*.3;for(let s=0;s<i.n;s++)n.after(s*.3,()=>{if(!t.alive)return;let r=n.cluster(t,1)||e,a=r.hex;n.fx("muzzle",{u:t.i}),n.lob(t,a,"bomb",()=>{n.fx("boom",{h:a});for(let o of n.around(a,1,ri(t)))n.hurt(t,o,i.dmg,"p")},{dur:.6,arc:2.4,sz:1.2})})}},lianzhang:{f(n,t,e,i){t.busy=i.t,n.add(t,"cci",0,i.t,{id:"rage"}),n.fx("spin",{u:t.i,t:i.t});for(let s=0;s<i.n;s++)n.after((s+.5)*i.t/i.n,()=>{if(!t.alive)return;let r=0;for(let a of n.around(t.hex,1,ri(t)))r+=n.hurt(t,a,i.dmg,"p");n.fx("whirl",{u:t.i}),r&&n.heal(t,t,r*.3,{raw:1})})}},shutong:{f(n,t,e,i){for(let s=0;s<3;s++)n.after(s*.12,()=>{let r=Yd(n,t,e);r&&t.alive&&n.shoot(t,r,"page",a=>{n.hurt(t,a,i.dmg),n.fx("page",{u:a.i})},{sp:8,arc:.4,sz:1.4})})}},moshui:{f(n,t,e,i){let s=e.hex;n.lob(t,s,"inkpot",()=>{n.fx("inkSplash",{h:s,r:1});for(let r of n.around(s,1,ri(t)))n.hurt(t,r,i.dmg),n.add(r,"sil",0,i.t)},{dur:.42,arc:.9,sz:1.2})}},keshui:{self:1,f(n,t,e,i){t.selfSleep=!0,t.busy=2.5,t.hold=!0,n.add(t,"dr",35,2.5,{id:"nap"}),n.add(t,"sleep",0,2.5,{self:1}),n.fx("nap",{u:t.i,t:2.5});for(let s=1;s<=5;s++)n.after(s*.5,()=>n.heal(t,t,t.mhp*i.heal/200));n.after(2.5,()=>{if(t.selfSleep=!1,t.hold=!1,!!t.alive){n.fx("stretch",{u:t.i});for(let s of n.around(t.hex,1,ri(t)))n.hurt(t,s,i.dmg),n.stun(s,.8)}})}},zhentan:{f(n,t,e,i){n.fx("mark",{u:e.i,t:5}),n.add(e,"vuln",i.vu,5,{id:"mark"}),n.after(.22,()=>{n.ok(e)&&t.alive&&(n.hurt(t,e,i.dmg,"p",{crit:!0}),n.fx("clue",{u:e.i}))})}},shiren:{f(n,t,e,i){t.busy=.9;for(let s=0;s<i.n;s++)n.after(s*.8/i.n,()=>{let r=n.foes(t);!r.length||!t.alive||n.shoot(t,n.r.pick(r),"plane",a=>{n.hurt(t,a,i.dmg),n.fx("plane",{u:a.i})},{dur:.55,arc:1.1,sz:1.3})})}},jiuming:{init:(n,t)=>{t.lives=1,t.liveP=t.def.v.rv[t.star-1]},f(n,t,e,i){t.busy=.8,n.fx("souls",{u:t.i});for(let s=0;s<9;s++)n.after(.1+s*.09,()=>{let r=n.foes(t);!r.length||!t.alive||n.shoot(t,n.r.pick(r),"soul",a=>{n.hurt(t,a,i.dmg),n.fx("soulHit",{u:a.i})},{dur:.6,arc:1.2,sz:1.6})})}},caicha:{f(n,t,e,i){let s=n.foes(t).sort((r,a)=>fe(r.hex,t.hex)-fe(a.hex,t.hex)).slice(0,3);for(let r of s)n.shoot(t,r,"tealeaf",a=>{n.hurt(t,a,i.dmg,"p"),n.fx("leaf",{u:a.i})},{sp:9,arc:.3,sz:1.5});n.heal(t,t,i.heal)}},xianggu:{f(n,t,e,i){let s=e.hex;n.fx("spore",{h:s,t:5,r:1});for(let r of n.around(s,1,ri(t))){n.dot(r,i.dmg*t.ap/5,5,"m",t,"spore"),n.add(r,"wound",50,5);for(let a of t.on.dealt)a(n,t,r,0,{skill:1})}}},zhusun:{f(n,t,e,i){n.fx("bamboo",{u:t.i,r:1}),n.add(t,"arm",i.ar,4,{id:"husk"});for(let s of n.around(t.hex,1,ri(t)))n.hurt(t,s,i.dmg),n.stun(s,i.st),n.fx("up",{u:s.i,t:i.st})}},asen:{f(n,t,e,i){n.fx("claw",{u:t.i,to:e.i});let s=0;for(let r of n.cone(t,e,2.1,.35))s+=n.hurt(t,r,i.dmg+t.mhp*i.hp/100/t.adk,"p");n.heal(t,t,s*.5,{raw:1})}},shihu:{f(n,t,e,i){let s=0,r=()=>{let a=n.weakest(n.foes(t));!a||!t.alive||n.leap(t,a.hex,.32,()=>{n.ok(a)&&(n.hurt(t,a,i.dmg,"p"),n.fx("moon",{u:a.i}),t.tgt=a.i,a.alive?n.dot(a,i.dmg*.1*t.adk,4,"p",t,"bleed"):s++<4&&r())},{h:1.2})};r()}},yunbao:{f(n,t,e,i){t.busy=i.t,n.add(t,"unt",0,i.t,{self:1,id:"cloud"}),n.add(t,"cci",0,i.t,{id:"cloud2"}),n.fx("cloud",{u:t.i,t:i.t});let s=e;for(let r=0;r<i.n;r++)n.after(.12+r*(i.t-.2)/i.n,()=>{let a=n.around(t.hex,3,ri(t)),o=a.length?n.r.pick(a):n.nearest(t);if(!(!o||!t.alive)){s=o,n.hurt(t,o,i.dmg,"p",{atk:1,skill:0,crit:n.r()*100<t.cr});for(let l of t.on.hit)l(n,t,o,{});n.fx("cloudHit",{u:o.i})}});n.after(i.t,()=>{t.alive&&(t.mana=0,s.alive&&n.leap(t,s.hex,.2,null,{h:.5}))})}},cuke:{f(n,t){n.fx("scare",{u:t.i});for(let e of n.around(t.hex,1,ri(t)))n.push(e,t.hex,2,.45),n.stun(e,1)}},robo:{f(n,t,e){let i=Jd(n,t,e,3),s=n.line(t,e,.85,fe(t.hex,i)+.5);n.fx("sweep",{u:t.i,from:t.hex,to:i}),n.leap(t,i,.6,null,{h:0});for(let r of s)n.hurt(t,r,130*t.b.ad/62),n.push(r,t.hex,1)}},vac:{f(n,t){n.fx("suck",{u:t.i,t:1.2}),t.busy=1.2;for(let e of n.foes(t))ye(e.hex,t.hex)<=4&&n.pull(e,t.hex,.6);n.after(.8,()=>{if(t.alive)for(let e of n.around(t.hex,2,ri(t)))n.hurt(t,e,1.6*t.b.ad)})}},dryer:{f(n,t,e){n.fx("hotwind",{u:t.i,to:e.i});for(let i of n.cone(t,e,4,.75))n.hurt(t,i,1.5*t.b.ad),n.dot(i,.4*t.b.ad,4,"m",t,"hot"),n.push(i,t.hex,1)}},carrier:{f(n,t,e){n.fx("catch",{u:t.i,to:e.i}),n.add(e,"unt",0,2.5,{self:1,id:"caged"}),n.add(e,"stun",0,2.6,{self:1,id:"caged2"}),n.after(2.5,()=>{e.alive&&(n.fx("release",{u:e.i}),n.hurt(t,e,2.2*t.b.ad))})}},tub:{f(n,t){n.fx("bath",{u:t.i,r:3});for(let e of n.around(t.hex,3,ri(t)))n.hurt(t,e,1.5*t.b.ad),n.add(e,"slow",35,4),n.stun(e,.8)}}};var Zt={night:{n:"\u591C\u5E02",kind:"o",col:"#e8633a",d:"\u591C\u5E02\u8C93\u9020\u6210\u7684\u50B7\u5BB3\u63D0\u9AD8 {dmg}%\u3002\u6BCF\u6253\u5012\u4E00\u500B\u6575\u4EBA\uFF0C\u6709 {g}% \u6A5F\u7387\u6389\u51FA 1 \u689D\u5C0F\u9B5A\u4E7E\u3002",v:{dmg:[30,54,110],g:[25,45,70]}},temple:{n:"\u5EDF\u53E3",kind:"o",col:"#c8322a",d:"\u5EDF\u53E3\u8C93\u7B2C\u4E00\u6B21\u751F\u547D\u4F4E\u65BC 40% \u6642\uFF0C\u9999\u706B\u8B77\u8EAB\uFF1A{t} \u79D2\u5167\u4E0D\u53D7\u50B7\u5BB3\uFF0C\u4E26\u56DE\u5FA9 {heal}% \u6700\u5927\u751F\u547D\u3002",v:{t:[1.1,1.6,2.6],heal:[18,40,75]}},harbor:{n:"\u6F01\u6E2F",kind:"o",col:"#2c7fc0",d:"\u958B\u6230\u6642\u5728\u524D\u6392\u653E\u4E00\u689D{fish}\uFF0C\u5438\u5F15\u9644\u8FD1\u6575\u4EBA\u5148\u653B\u64CA\u7260\u3002\u6F01\u6E2F\u8C93\u751F\u547D\u63D0\u9AD8 {hp}\u3002",v:{fish:["\u5433\u90ED\u9B5A","\u5927\u9BAA\u9B5A","\u65D7\u9B5A\u738B"],hp:[30,120,280]}},mansion:{n:"\u8C6A\u5B85",kind:"o",col:"#9a5fc0",d:"\u6700\u8CB4\u6C23\u7684\u8C6A\u5B85\u8C93\u6234\u4E0A\u7687\u51A0\uFF1A\u751F\u547D\u63D0\u9AD8 {hp}%\uFF0C\u9020\u6210\u7684\u50B7\u5BB3\u63D0\u9AD8 {dmg}%\u3002\uFF086\uFF09\u5168\u90E8\u8C6A\u5B85\u8C93\u90FD\u6234\u3002",v:{hp:[24,75,50],dmg:[22,70,50]}},village:{n:"\u7737\u6751",kind:"o",col:"#6f8a3c",d:"\u5B88\u671B\u76F8\u52A9\uFF1A\u7737\u6751\u8C93\u958B\u6230\u6642\uFF0C\u8EAB\u908A\u6BCF\u6709\u4E00\u540D\u76F8\u9130\u968A\u53CB\uFF0C\u653B\u64CA\u8207\u6CD5\u5F37\u63D0\u9AD8 {ad}%\uFF0C\u96D9\u9632\u63D0\u9AD8 {ar}\uFF08\u6700\u591A\u7B97 3 \u540D\uFF09\u3002",v:{ad:[11,19,29],ar:[11,18,30]}},books:{n:"\u66F8\u5E97",kind:"o",col:"#3f6fb0",d:"\u5168\u968A\u6CD5\u5F37\u63D0\u9AD8 {ap}%\u3002\u66F8\u5E97\u8C93\u6BCF 2 \u79D2\u591A\u56DE {mn} \u9B54\u529B\u3002",v:{ap:[16,30,55],mn:[5,9,14]}},wild:{n:"\u6DF1\u5C71",kind:"o",col:"#3f8f5a",d:"\u6DF1\u5C71\u8C93\u751F\u547D\u4F4E\u65BC 60% \u6642\u91CE\u6027\u89BA\u9192\uFF1A\u653B\u901F\u63D0\u9AD8 {as}%\uFF0C\u9020\u6210\u50B7\u5BB3\u6642\u56DE\u5FA9\u5176\u4E2D {vamp}%\u3002",v:{as:[48,85,160],vamp:[20,34,55]}},hiss:{n:"\u54C8\u6C23",kind:"h",col:"#7a8794",d:"\u5F13\u80CC\u54C8\u6C23\uFF1A\u54C8\u6C23\u8C93\u96D9\u9632\u63D0\u9AD8 {ar}\uFF0C\u5176\u4ED6\u968A\u53CB\u63D0\u9AD8 {al}\u3002",v:{ar:[26,75,140],al:[5,14,28]}},glutton:{n:"\u5403\u8CA8",kind:"h",col:"#d98a2e",d:"\u5403\u8CA8\u8C93\u6700\u5927\u751F\u547D\u63D0\u9AD8 {hp}%\uFF0C\u958B\u6230\u5F8C\u6BCF 4 \u79D2\u56DE\u5FA9 {heal}% \u6700\u5927\u751F\u547D\u3002",v:{hp:[14,30,60],heal:[1.5,3,5]}},zoom:{n:"\u66B4\u885D",kind:"h",col:"#e0b020",d:"\u6BCF 6 \u79D2\u66B4\u885D\u4E00\u6B21\uFF1A\u66B4\u885D\u8C93 3 \u79D2\u5167\u653B\u901F\u63D0\u9AD8 {as}%\uFF0C\u8DD1\u5F97\u66F4\u5FEB\u3002",v:{as:[95,165,260]}},ambush:{n:"\u57CB\u4F0F",kind:"h",col:"#4a4560",d:"\u958B\u6230\u6642\u8DF3\u5230\u6575\u4EBA\u5F8C\u6392\u3002\u57CB\u4F0F\u8C93\u7206\u64CA\u7387\u63D0\u9AD8 {cr}%\uFF0C\u7206\u64CA\u50B7\u5BB3\u63D0\u9AD8 {cd}%\u3002",v:{cr:[25,50,75],cd:[22,55,110]}},watch:{n:"\u9060\u671B",kind:"h",col:"#3a9ab0",d:"\u9060\u671B\u8C93\u548C\u76EE\u6A19\u6BCF\u9694\u4E00\u683C\uFF0C\u9020\u6210\u7684\u50B7\u5BB3\u63D0\u9AD8 {dmg}%\u3002",v:{dmg:[7,14,28]}},yowl:{n:"\u788E\u5FF5",kind:"h",col:"#b04a90",d:"\u788E\u5FF5\u8C93\u6CD5\u5F37\u63D0\u9AD8 {ap}%\u3002\u788E\u5FF5\u8C93\u7684\u6280\u80FD\u6703\u8B93\u6575\u4EBA\u9B54\u6297\u964D\u4F4E {sr}%\uFF0C\u6301\u7E8C 4 \u79D2\u3002",v:{ap:[42,80,145],sr:[25,40,60]}},knead:{n:"\u8E0F\u8E0F",kind:"h",col:"#e88aa0",d:"\u5168\u968A\u6BCF 3 \u79D2\u56DE\u5FA9 {heal}% \u6700\u5927\u751F\u547D\u3002\u8E0F\u8E0F\u8C93\u7684\u6CBB\u7642\u8207\u8B77\u76FE\u63D0\u9AD8 {pw}%\u3002",v:{heal:[1.8,4.8,8],pw:[20,55,100]}},swat:{n:"\u624B\u7662",kind:"h",col:"#c05a30",d:"\u624B\u7662\u8C93\u653B\u64CA\u6642\u6709 {ch}% \u6A5F\u7387\u628A\u76EE\u6A19\u63A8\u5012\uFF1A\u591A\u9020\u6210 {dmg}% \u653B\u64CA\u529B\u7684\u50B7\u5BB3\uFF0C\u4E26\u64CA\u6688 {st} \u79D2\u3002",v:{ch:[32,42,60],dmg:[70,130,200],st:[.6,.8,1.1]}}},ac=[2,4,6],Pr=Object.keys(Zt).filter(n=>Zt[n].kind==="o"),Zd=Object.keys(Zt).filter(n=>Zt[n].kind==="h");function Ir(n,t,e={}){let i=new Set,s={};for(let a of n){let o=t[a.id];!o||!o.o||i.has(a.id)||(i.add(a.id),s[o.o]=(s[o.o]||0)+1,s[o.h]=(s[o.h]||0)+1)}let r={};for(let a of n)for(let o of a.items||[])if(o.startsWith("badge_")){let l=o.slice(6),c=t[a.id];c&&c.o!==l&&c.h!==l&&(r[l]=(r[l]||new Set).add(a.id))}for(let a in r)s[a]=(s[a]||0)+r[a].size;for(let a in e)e[a]&&(s[a]=(s[a]||0)+e[a]);return Object.entries(s).map(([a,o])=>({k:a,n:o,lv:ac.filter(l=>o>=l).length})).sort((a,o)=>o.lv-a.lv||o.n-a.n||(a.k<o.k?-1:1))}var vn=["A","B","C","D","E","F","G","H"],Xt=(n,t,e)=>({n,s:t,d:e}),Os={A:Xt("\u8C93\u6293\u677F",{ad:10},"\u78E8\u722A\u5B50\u7528\u3002"),B:Xt("\u9017\u8C93\u68D2",{as:12},"\u624B\u773C\u5354\u8ABF\u8A13\u7DF4\u3002"),C:Xt("\u8C93\u7F50\u982D",{hp:150},"\u6253\u958B\u5C31\u6703\u8DD1\u904E\u4F86\u3002"),D:Xt("\u76AE\u9805\u5708",{ar:20},"\u6709\u9EDE\u7DCA\uFF0C\u4F46\u5F88\u5E25\u3002"),E:Xt("\u5C0F\u6BDB\u6BEF",{mr:20},"\u8E0F\u4E00\u8E0F\u518D\u7761\u3002"),F:Xt("\u8C93\u8584\u8377",{ap:12},"\u805E\u4E86\u6703\u7FFB\u809A\u3002"),G:Xt("\u5C0F\u9234\u943A",{mn:15},"\u8D70\u8DEF\u6703\u97FF\u3002"),H:Xt("\u5E78\u904B\u9B5A\u9AA8",{cr:18},"\u6368\u4E0D\u5F97\u4E1F\u3002"),AA:Xt("\u78E8\u5229\u7684\u722A\u5B50",{ad:50},"\u7D14\u7CB9\u7684\u653B\u64CA\u529B\u3002"),AB:Xt("\u96F7\u5C04\u7B46",{ad:15,as:20},"\u6BCF\u6B21\u666E\u653B\u8B93\u81EA\u5DF1\u653B\u901F\u63D0\u9AD8 6%\uFF0C\u53EF\u4EE5\u4E00\u76F4\u758A\u5230\u6230\u9B25\u7D50\u675F\u3002"),AC:Xt("\u5927\u8089\u7403",{ad:15,hp:250},"\u666E\u653B\u984D\u5916\u9020\u6210\u76EE\u6A19\u6700\u5927\u751F\u547D 2.5% \u7684\u771F\u5BE6\u50B7\u5BB3\u3002"),AD:Xt("\u7D19\u7BB1\u507D\u88DD",{ad:20,ar:25},"\u751F\u547D\u4F4E\u65BC 50% \u6642\u8EB2\u9032\u7D19\u7BB1\uFF1A1.5 \u79D2\u5167\u7121\u6CD5\u88AB\u9078\u4E2D\uFF0C\u4E26\u56DE\u5FA9 15% \u751F\u547D\u3002\u6BCF\u5834\u4E00\u6B21\u3002"),AE:Xt("\u5976\u8C93\u8E0F\u6BEF",{ad:20,mr:25,vamp:15},"\u9020\u6210\u50B7\u5BB3\u6642\u56DE\u8840\uFF1B\u751F\u547D\u4F4E\u65BC 40% \u6642\u7372\u5F97\u6700\u5927\u751F\u547D 20% \u7684\u8B77\u76FE\u3002"),AF:Xt("\u8C93\u8349\u624B\u5957",{ad:20,ap:20,vamp:12},"\u9020\u6210\u50B7\u5BB3\u7684 20% \u6703\u6CBB\u7642\u751F\u547D\u6700\u4F4E\u7684\u968A\u53CB\u3002"),AG:Xt("\u81EA\u52D5\u9935\u98DF\u5668",{ad:20,mn:15},"\u6BCF\u6B21\u666E\u653B\u591A\u56DE 5 \u9B54\u529B\u3002"),AH:Xt("\u751F\u9B5A\u7247\u5200",{ad:30,cr:35,cd:20},"\u6280\u80FD\u4E5F\u53EF\u4EE5\u7206\u64CA\u3002"),BB:Xt("\u96FB\u52D5\u9017\u8C93\u68D2",{as:40},"\u6BCF\u7B2C 3 \u6B21\u666E\u653B\u653E\u96FB\uFF0C\u5C0D 4 \u540D\u6575\u4EBA\u9020\u6210 45 \u9B54\u6CD5\u50B7\u5BB3\u3002"),BC:Xt("\u8DD1\u6B65\u6EFE\u8F2A",{as:15,hp:250},"\u65BD\u653E\u6280\u80FD\u5F8C 5 \u79D2\u5167\u653B\u901F\u63D0\u9AD8 50%\u3002"),BD:Xt("\u9632\u8214\u8863",{as:15,ar:25},"\u6BCF\u6B21\u653B\u64CA\u6216\u6328\u6253\uFF0C\u653B\u64CA\u8207\u6CD5\u5F37\u63D0\u9AD8 2%\uFF0C\u6700\u591A 25 \u5C64\uFF1B\u758A\u6EFF\u6642\u96D9\u9632\u63D0\u9AD8 25\u3002"),BE:Xt("\u96D9\u982D\u9017\u8C93\u68D2",{as:20,mr:20},"\u666E\u653B\u6703\u540C\u6642\u6253\u53E6\u4E00\u540D\u6575\u4EBA\uFF0C\u9020\u6210 55% \u50B7\u5BB3\u3002"),BF:Xt("\u72C2\u6B61\u8C93\u8349\u7403",{as:20,ap:15},"\u6BCF\u6B21\u666E\u653B\u8B93\u6CD5\u5F37\u63D0\u9AD8 5%\uFF0C\u53EF\u4EE5\u4E00\u76F4\u758A\u3002"),BG:Xt("\u53EE\u5679\u6BDB\u7403",{as:20,mn:15,ap:10},"\u666E\u653B\u8B93\u76EE\u6A19\u9B54\u6297\u964D\u4F4E 30%\uFF0C\u6301\u7E8C 4 \u79D2\u3002"),BH:Xt("\u958B\u7F50\u5668",{as:25,cr:20,ad:15},"\u666E\u653B\u8B93\u76EE\u6A19\u8B77\u7532\u964D\u4F4E 30%\uFF0C\u6301\u7E8C 4 \u79D2\u3002"),CC:Xt("\u5BB6\u5EAD\u865F\u7F50\u7F50",{hp:750},"\u5927\u4EFD\u91CF\u3002"),CD:Xt("\u6696\u6696\u5305",{hp:250,ar:20},"\u6BCF\u79D2\u8B93\u76F8\u9130\u6575\u4EBA\u640D\u5931 1% \u6700\u5927\u751F\u547D\uFF0C\u4E26\u8B93\u6CBB\u7642\u6E1B\u534A\u3002"),CE:Xt("\u967D\u5149\u8C93\u7AA9",{hp:200,mr:25},"\u6BCF\u79D2\u56DE\u5FA9 2% \u6700\u5927\u751F\u547D\u3002"),CF:Xt("\u8FA3\u5473\u7F50\u982D",{hp:200,ap:25},"\u6280\u80FD\u547D\u4E2D\u6703\u707C\u71D2\uFF1A8 \u79D2\u5167\u640D\u5931 10% \u6700\u5927\u751F\u547D\uFF0C\u6CBB\u7642\u6E1B\u534A\u3002"),CG:Xt("\u6D41\u52D5\u98F2\u6C34\u6A5F",{hp:200,mn:15},"\u6BCF 5 \u79D2\u66FF\u81EA\u5DF1\u548C\u76F8\u9130\u968A\u53CB\u56DE\u5FA9 12% \u5DF2\u640D\u5931\u751F\u547D\u3002"),CH:Xt("\u6700\u5F8C\u4E00\u53E3",{hp:200,cr:20,ad:15},"\u751F\u547D\u4F4E\u65BC 60% \u6642\uFF0C\u6700\u5927\u751F\u547D\u63D0\u9AD8 20%\uFF0C\u653B\u64CA\u63D0\u9AD8 25%\u3002\u6BCF\u5834\u4E00\u6B21\u3002"),DD:Xt("\u4ED9\u4EBA\u638C\u76C6\u683D",{ar:65},"\u88AB\u666E\u653B\u6642\u523A\u50B7\u76F8\u9130\u6575\u4EBA\uFF0C\u9020\u6210 40 \u9B54\u6CD5\u50B7\u5BB3\uFF08\u6BCF\u79D2\u6700\u591A\u4E00\u6B21\uFF09\uFF0C\u4E26\u8B93\u53D7\u5230\u7684\u666E\u653B\u50B7\u5BB3\u964D\u4F4E 8%\u3002"),DE:Xt("\u77F3\u7345\u5B50",{ar:25,mr:25},"\u6BCF\u6709\u4E00\u540D\u6575\u4EBA\u76EF\u8457\u4F60\uFF0C\u96D9\u9632\u63D0\u9AD8 16\u3002"),DF:Xt("\u6CE1\u6CE1\u6D74\u5E3D",{ar:20,ap:25},"\u958B\u6230\u6642\u7372\u5F97\u6700\u5927\u751F\u547D 25% \u7684\u8B77\u76FE\uFF0C\u6301\u7E8C 8 \u79D2\uFF1B\u8B77\u76FE\u6D88\u5931\u5F8C\u6CD5\u5F37\u63D0\u9AD8 20%\u3002"),DG:Xt("\u5435\u6B7B\u4EBA\u9234\u943A",{ar:20,mn:20},"2 \u683C\u5167\u6575\u4EBA\u653B\u901F\u964D\u4F4E 20%\u3002"),DH:Xt("\u93AE\u5B9A\u9805\u5708",{ar:25,cr:20,hp:150},"\u53D7\u5230\u7684\u50B7\u5BB3\u964D\u4F4E 10%\uFF1B\u751F\u547D\u9AD8\u65BC\u4E00\u534A\u6642\u964D\u4F4E 18%\u3002"),EE:Xt("\u7F8A\u6BDB\u6C08",{mr:80},"\u6BCF 2 \u79D2\u56DE\u5FA9 5% \u6700\u5927\u751F\u547D\u3002"),EF:Xt("\u975C\u96FB\u6BDB\u8863",{mr:25,ap:20},"2 \u683C\u5167\u6575\u4EBA\u9B54\u6297\u964D\u4F4E 30%\uFF0C\u4ED6\u5011\u65BD\u653E\u6280\u80FD\u6642\u6703\u88AB\u96FB\uFF0C\u53D7\u5230 140 \u9B54\u6CD5\u50B7\u5BB3\u3002"),EG:Xt("\u5348\u7761\u6642\u5149",{mr:20,mn:20,ap:10},"\u6BCF\u79D2\u56DE\u5FA9 3 \u9B54\u529B\u3002"),EH:Xt("\u9ECF\u6BDB\u6EFE\u7B52",{mr:20,as:35,cr:20},"\u958B\u6230\u5F8C 15 \u79D2\u5167\u514D\u75AB\u63A7\u5236\u3002"),FF:Xt("\u8C93\u8584\u8377\u82B1\u5712",{ap:95},"\u7D14\u7CB9\u7684\u6CD5\u5F37\u3002"),FG:Xt("\u9673\u5E74\u8C93\u8349\u8336",{ap:20,mn:20},"\u6230\u9B25\u4E2D\u6BCF 5 \u79D2\u6CD5\u5F37\u63D0\u9AD8 25%\u3002"),FH:Xt("\u6C34\u6676\u9017\u8C93\u7403",{ap:45,cr:30,cd:25},"\u6280\u80FD\u4E5F\u53EF\u4EE5\u7206\u64CA\u3002"),GG:Xt("\u958B\u7F50\u8072",{mn:30,ap:15},"\u65BD\u653E\u6280\u80FD\u5F8C\u7ACB\u523B\u56DE 20 \u9B54\u529B\u3002"),GH:Xt("\u62DB\u8CA1\u8C93\u638C",{mn:15,cr:20,ad:15,ap:15,vamp:15},"\u653B\u64CA\u3001\u6CD5\u5F37\u3001\u5438\u8840\u5404\u4F86\u4E00\u9EDE\u3002"),HH:Xt("\u795E\u79D8\u7D19\u7BB1",{cr:20},"\u6BCF\u5834\u6230\u9B25\u958B\u59CB\u6642\uFF0C\u96A8\u6A5F\u8B8A\u51FA 2 \u4EF6\u6210\u54C1\u88DD\u5099\u3002\u8981\u4F54\u6EFF 3 \u500B\u683C\u5B50\u3002")},zi=(n,t)=>n<t?n+t:t+n,ke=n=>n.length===1,ms=Object.keys(Os).filter(n=>n.length===2),oc={tank:["CC","DD","EE","CD","CE","DE","DH","DG","CG","AD"],ad:["AH","AA","AB","BH","AE","AG","CH","AC","BE","GH","BB","BD","EH"],ap:["FF","FH","GG","FG","CF","BF","BG","EG","GH","DF","EF","AF"],sup:["EG","GG","CG","FG","EF","DG","BG","FF"]};var Px={jipai:"ad",heilun:"tank",zhennai:"ad",mianhua:"sup",digua:"ap",daju:"tank",pingan:"sup",luogu:"ap",qiantong:"ad",xingshi:"ad",menshen:"tank",hongxian:"ap",touyu:"ad",xiaojuan:"ap",langhua:"ad",jiusheng:"sup",dengta:"ap",chuanzhang:"tank",shaoye:"ap",guanjia:"ad",gongjue:"tank",furen:"ap",buou:"sup",zhaocai:"ap",cainiao:"tank",huofu:"tank",haobing:"sup",chihou:"ad",paozhang:"ad",lianzhang:"ad",shutong:"ap",moshui:"ap",keshui:"tank",zhentan:"ad",shiren:"ap",jiuming:"ap",caicha:"ad",xianggu:"ap",zhusun:"tank",asen:"tank",shihu:"ad",yunbao:"ad"},zs=n=>Px[n]||"ad";var Ti=(n,t,e,i=0)=>n.on.tick.push({e:t,f:e,n:i}),Ix=n=>n.hp/n.mhp,ef=(n,t)=>{for(let e in t)(e==="hp"||e==="ar"||e==="mr"||e==="mn"||e in n.m)&&(n.m[e]+=t[e])},Lx={AB:n=>n.on.hit.push((t,e)=>t.add(e,"as",6,99,{id:"AB",stack:1})),AC:n=>n.on.hit.push((t,e,i)=>t.dmg(e,i,i.mhp*.025,"t",{dot:1})),AD:n=>n.on.low.push({at:.5,f(t,e){t.fx("hide",{u:e.i,t:1.5}),t.add(e,"unt",0,1.5,{self:1,id:"hide"}),t.heal(e,e,e.mhp*.15,{raw:1})}}),AE:n=>n.on.low.push({at:.4,f(t,e){t.shield(e,e,e.mhp*.2,5,{raw:1})}}),AF:n=>n.on.dealt.push((t,e,i,s,r)=>{if(r.dot)return;let a=t.weakest(t.pals(e));a&&a.hp<a.mhp&&t.heal(e,a,s*.2,{raw:1,q:1})}),AG:n=>{n.m.mhit=(n.m.mhit||0)+5},AH:n=>{n.sc=1},FH:n=>{n.sc=1},BB:n=>{let t=0;n.on.hit.push((e,i,s)=>{if(++t%3)return;let r=e.foes(i).sort((a,o)=>fe(a.hex,s.hex)-fe(o.hex,s.hex)).slice(0,4);e.fx("zap",{ids:r.map(a=>a.i),from:i.i});for(let a of r)e.dmg(i,a,45*i.ap,"m",{dot:1})})},BC:n=>n.on.cast.push((t,e)=>t.add(e,"as",50,5,{id:"BC"})),BD:n=>{let t=0,e=(i,s)=>{t>=25||(t++,i.add(s,"ad",2,99,{id:"BD",stack:1}),i.add(s,"ap",2,99,{id:"BD",stack:1}),t===25&&i.add(s,"arm",25,99,{id:"BD"}))};n.on.hit.push(e),n.on.struck.push(e)},BE:n=>(n.on.also||=[]).push((t,e,i)=>{let s=t.foes(e).filter(r=>r!==i&&ye(r.hex,e.hex)<=e.b.r+1).sort((r,a)=>fe(r.hex,i.hex)-fe(a.hex,i.hex));s[0]&&(e.b.r>1?t.shoot(e,s[0],e.def.p||"treat",r=>t.strike(e,r,.55,{extra:1}),{sp:9}):t.strike(e,s[0],.55,{extra:1}))}),BF:n=>n.on.hit.push((t,e)=>t.add(e,"ap",5,99,{id:"BF",stack:1})),BG:n=>n.on.hit.push((t,e,i)=>t.add(i,"sM",30,4)),BH:n=>n.on.hit.push((t,e,i)=>t.add(i,"sA",30,4)),CD:n=>Ti(n,1,(t,e)=>{for(let i of t.around(e.hex,1,1-e.team))t.dmg(e,i,i.mhp*.01,"t",{dot:1}),t.add(i,"wound",50,1.5);t.fx("warm",{u:e.i})}),CE:n=>Ti(n,1,(t,e)=>t.heal(e,e,e.mhp*.02,{raw:1,q:1})),CF:n=>n.on.dealt.push((t,e,i,s,r)=>{r.skill&&i.alive&&(t.dot(i,i.mhp*.0125,8,"t",e,"burn"),t.add(i,"wound",50,8))}),CG:n=>Ti(n,5,(t,e)=>{for(let i of t.pals(e))ye(i.hex,e.hex)<=1&&t.heal(e,i,(i.mhp-i.hp)*.12,{raw:1});t.fx("fountain",{u:e.i})},2),CH:n=>n.on.low.push({at:.6,f(t,e){e.m.hpP+=20,t.add(e,"ad",25,99,{id:"CH"}),t.fx("power",{u:e.i})}}),DD:n=>{let t=-9;n.m.adr=(n.m.adr||0)+8,n.on.struck.push((e,i)=>{if(!(e.t-t<1)){t=e.t,e.fx("thorn",{u:i.i});for(let s of e.around(i.hex,1,1-i.team))e.dmg(i,s,40,"m",{dot:1})}})},DE:n=>Ti(n,.5,(t,e)=>{let i=t.units.filter(s=>s.alive&&s.team!==e.team&&s.tgt===e.i).length;t.drop(e,"DE"),i&&t.add(e,"arm",16*i,.9,{id:"DE"})},.4),DF:n=>n.on.start.push((t,e)=>t.shield(e,e,e.mhp*.25,8,{raw:1,end:(i,s)=>i.add(s,"ap",20,99,{id:"DF"})})),DG:n=>Ti(n,.5,(t,e)=>{for(let i of t.around(e.hex,2,1-e.team))t.add(i,"slow",20,.8,{id:"DG"})},.4),DH:n=>{n.m.dr+=10,Ti(n,.25,(t,e)=>{Ix(e)>.5&&t.add(e,"dr",9,.4,{id:"DH"})},.24)},EE:n=>Ti(n,2,(t,e)=>t.heal(e,e,e.mhp*.05,{raw:1,q:1})),EF:n=>{n.zap=1,Ti(n,.5,(t,e)=>{for(let i of t.around(e.hex,2,1-e.team))t.add(i,"sM",30,.8,{id:"EF"})},.4)},EG:n=>{n.m.mreg+=3},EH:n=>n.on.start.push((t,e)=>t.add(e,"cci",0,15,{id:"EH"})),FG:n=>Ti(n,5,(t,e)=>t.add(e,"ap",25,99,{id:"FG",stack:1})),GG:n=>{n.m.refund=(n.m.refund||0)+20}},Dx={night(n,t,e,i,s){for(let r of t)r.m.amp+=s.dmg[i],r.on.kill.push((a,o)=>{a.coins[o.team]<8&&a.r()*100<s.g[i]&&(a.coins[o.team]++,a.e({k:"coin",u:o.i}))})},temple(n,t,e,i,s){for(let r of t)r.on.low.push({at:.4,save:1,f(a,o){a.add(o,"inv",0,s.t[i],{id:"incense"}),a.heal(o,o,o.mhp*s.heal[i]/100,{raw:1}),a.fx("incense",{u:o.i,t:s.t[i]})}})},harbor(n,t,e,i,s,r,a){for(let h of t)h.m.hp+=s.hp[i];let o=[2,3,1,4,0,5,8,9].map(h=>pn(h,r)),l=o.find(h=>n.occ[h]<0);if(l===void 0)return;let c=n.add_(r,{id:"fish"+(i+1),star:1,pow:1+.18*Math.max(0,(a.stage||2)-2)},l);c&&c.on.start.push((h,f)=>{h.fx("fishIn",{u:f.i});for(let u of h.around(f.hex,3,1-r))u.def.h!=="ambush"&&h.add(u,"taunt",0,4.5,{src:f.i})})},mansion(n,t,e,i,s){let r=i===2?t:[[...t].sort((a,o)=>o.def.c*o.star*10+o.items.length*6-a.def.c*a.star*10-a.items.length*6)[0]];for(let a of r)a.m.hpP+=s.hp[i],a.m.amp+=s.dmg[i],a.crown=1},village(n,t,e,i,s){for(let r of t){let a=Math.min(3,e.filter(o=>o!==r&&ye(o.hex,r.hex)===1).length);r.m.ad+=s.ad[i]*a,r.m.ap+=s.ad[i]*a,r.m.ar+=s.ar[i]*a,r.m.mr+=s.ar[i]*a,a&&r.on.start.push((o,l)=>o.fx("salute",{u:l.i}))}},books(n,t,e,i,s){for(let r of e)r.m.ap+=s.ap[i];for(let r of t)Ti(r,2,(a,o)=>{o.lock<=0&&(o.mana=Math.min(o.mmx,o.mana+s.mn[i]))})},wild(n,t,e,i,s){for(let r of t)r.on.low.push({at:.6,f(a,o){a.add(o,"as",s.as[i],99,{id:"wild"}),a.add(o,"vamp",s.vamp[i],99,{id:"wild"}),a.fx("wild",{u:o.i})}})},hiss(n,t,e,i,s){for(let r of e){let a=r.def.h==="hiss"||t.includes(r)?s.ar[i]:s.al[i];r.m.ar+=a,r.m.mr+=a}},glutton(n,t,e,i,s){for(let r of t)r.m.hpP+=s.hp[i],Ti(r,4,(a,o)=>a.heal(o,o,o.mhp*s.heal[i]/100,{raw:1}))},zoom(n,t,e,i,s){for(let r of t)Ti(r,6,(a,o)=>{a.add(o,"as",s.as[i],3,{id:"zoom"}),a.add(o,"ms",60,3,{id:"zoom"}),a.fx("zoomies",{u:o.i,t:3})},4.6)},ambush(n,t,e,i,s){for(let r of t)r.m.cr+=s.cr[i],r.m.cd+=s.cd[i]},watch(n,t,e,i,s){for(let r of t)(r.on.amp||=[]).push((a,o,l)=>1+s.dmg[i]/100*ye(o.hex,l.hex))},yowl(n,t,e,i,s){for(let r of t)r.m.ap+=s.ap[i],r.on.dealt.push((a,o,l,c,h)=>{h.skill&&a.add(l,"sM",s.sr[i],4)})},knead(n,t,e,i,s){for(let r of t)r.m.heal+=s.pw[i];for(let r of e)Ti(r,3,(a,o)=>a.heal(o,o,o.mhp*s.heal[i]/100,{raw:1,q:1}))},swat(n,t,e,i,s){for(let r of t)r.on.hit.push((a,o,l,c)=>{c.extra||a.r()*100>=s.ch[i]||(a.dmg(o,l,o.ad*s.dmg[i]/100,"p",{dot:1}),a.stun(l,s.st[i]),a.fx("swat",{u:l.i,from:o.i}))})}},Nx={hp15:(n,t,e)=>t.forEach(i=>{i.m.hp+=80+40*Math.max(0,(e.stage||2)-2)}),adap:(n,t)=>t.forEach(e=>{e.m.ad+=10,e.m.ap+=10}),as12:(n,t)=>t.forEach(e=>{e.m.as+=12}),armor:(n,t)=>t.forEach(e=>{e.m.ar+=14,e.m.mr+=14}),backrow:(n,t)=>t.forEach(e=>{e.row>=2&&(e.m.amp+=20)}),front:(n,t)=>t.forEach(e=>{e.row<=1&&(e.m.dr+=12)}),heal3:(n,t)=>t.forEach(e=>Ti(e,4,(i,s)=>i.heal(s,s,s.mhp*.03,{raw:1,q:1}))),mana15:(n,t)=>t.forEach(e=>{e.m.mn+=12}),crit:(n,t)=>t.forEach(e=>{e.m.cr+=18,e.m.cd+=20}),vamp:(n,t)=>t.forEach(e=>{e.m.vamp+=12}),second:(n,t,e,i)=>{n.th[i].second=!0},small:(n,t)=>t.forEach(e=>{e.def.c<=2&&(e.m.hpP+=20,e.m.amp+=16)}),bigstar:(n,t)=>{let e=t.filter(i=>i.star===3).length;e&&t.forEach(i=>{i.m.amp+=10*e})},mix:(n,t)=>{let e=new Set(t.map(i=>i.def.o)).size;t.forEach(i=>{i.m.hp+=30*e,i.m.ad+=1.5*e,i.m.ap+=1.5*e})},three:(n,t)=>n.after(6,()=>{for(let e of t)e.alive&&(n.add(e,"as",45,6,{id:"three"}),n.fx("zoomies",{u:e.i,t:6}))}),box:(n,t)=>t.forEach(e=>e.on.start.push((i,s)=>i.shield(s,s,s.mhp*.2,8,{raw:1}))),thorn:(n,t)=>t.forEach(e=>e.on.struck.push((i,s,r)=>i.dmg(s,r,18,"m",{dot:1}))),power:(n,t)=>t.forEach(e=>{e.m.hpP+=13,e.m.ad+=13,e.m.ap+=13}),rain:(n,t,e,i)=>{let s=()=>{let r=n.units.filter(o=>o.team!==i&&n.ok(o)),a=n.units.find(o=>o.team===i&&o.alive);if(!(!r.length||!a)){for(let o=0;o<3&&r.length;o++){let l=r.splice(n.r()*r.length|0,1)[0];n.lob(a,l.hex,"can",()=>{n.fx("canHit",{h:l.hex}),n.ok(l)&&n.dmg(a,l,l.mhp*.08,"m",{dot:1})},{dur:.5,drop:1,sz:1.5})}n.after(3,s)}};n.after(2,s)}};function $d(n){n.sides.forEach((t,e)=>{let i=n.units.filter(r=>r.team===e&&!r.def.foe);for(let r of i){let a=r.hex/6|0;r.row=e===0?a-4:3-a}for(let r of i){let a=r.items;if(a.includes("HH")){let o=n.r.pick(ms.filter(c=>c!=="HH")),l=n.r.pick(ms.filter(c=>c!=="HH"&&c!==o));a=["HH",o,l],r.items=a}for(let o of a){if(o.startsWith("badge_")){ef(r,{hp:150});continue}ef(r,Os[o].s),Lx[o]?.(r)}Cr[r.id]?.init?.(n,r)}let s=t.traits||Ir(t.units,Ft,t.extra);n.sides[e].tr=s;for(let r of s)if(r.lv>0){let a=i.filter(o=>o.def.o===r.k||o.def.h===r.k||o.items.includes("badge_"+r.k));Dx[r.k](n,a,i,r.lv-1,Zt[r.k].v,e,t)}for(let r of t.augs||[])Nx[r]?.(n,i,t,e);if(t.buff)for(let r of n.units)r.team===e&&ef(r,t.buff)});for(let t of[...n.units])t.def.h==="ambush"&&t.on.start.push((e,i)=>{let r=e.units.filter(l=>l.team!==i.team&&l.alive&&!l.def.fish).sort((l,c)=>(i.team===0?l.hex/6|0:-(l.hex/6|0))-(i.team===0?c.hex/6|0:-(c.hex/6|0))||Math.abs(l.hex%6-i.hex%6)-Math.abs(c.hex%6-i.hex%6))[0];if(!r)return;let a=-1,o=99;for(let l=0;l<48;l++)if(e.occ[l]<0){let c=l/6|0,h=fe(l,r.hex)+(i.team===0?c:7-c)*.25;h<o&&(o=h,a=l)}a>=0&&(i.ambush=1,e.leap(i,a,.6,()=>{i.tgt=r.i},{h:2}))})}var Ri=1/30,Fx=[1,1.7,3],kx=[1,1.55,2.5],lc=24,Ux=40,Ox=1.15,Ei=Math.min,Ai=Math.max,Oe={stun:1,root:2,sil:4,blind:8,charm:16,sleep:32,inv:64,unt:128,cci:256},$i=Oe,nf=Oe.stun|Oe.charm|Oe.sleep,Bs=class{constructor({seed:t=1,sides:e,quiet:i=!1}){this.r=Aa(t),this.t=0,this.tick=0,this.quiet=i,this.ev=[],this.units=[],this.occ=new Int16Array(48).fill(-1),this.timers=[],this.win=null,this.sides=e,this.nid=0,this.th=[{},{}],this.coins=[0,0],this.q=new Int16Array(48),this.pv=new Int16Array(48),e.forEach((s,r)=>{for(let a of s.units)this.add_(r,a,a.field??pn(a.hex,r))}),$d(this);for(let s of this.units)this.calc(s),s.hp=s.mhp,s.mana=Ei(s.mmx-1,s.def.m[0]+s.m.mn);for(let s of this.units)for(let r of s.on.start)r(this,s);this.flushStart()}add_(t,e,i){let s=Rr(e.id),r=(e.star||1)-1,a=e.pow||1;if(this.occ[i]>=0&&(i=this.free(i)),i<0)return null;let o={i:this.units.length,uid:e.uid??-1-this.units.length,id:e.id,def:s,team:t,star:r+1,items:e.items||[],hex:i,home:i,hp:1,mhp:1,sh:0,shs:[],mana:0,mmx:s.m[1],alive:!0,tgt:-1,cd:.25+this.r()*.2,wind:0,atkT:-1,atkDur:0,moveT:0,moveD:0,from:i,castT:0,castF:null,busy:0,lock:0,flag:0,fx:[],face:t===0?-1:1,n:0,b:{hp:s.hp*Fx[r]*a,ad:s.ad*kx[r]*a,as:s.as,ar:s.arm,mr:s.mr,r:s.r,ms:s.ms||1},m:{ad:0,as:0,ap:0,hp:0,hpP:0,ar:0,mr:0,cr:25,cd:40,vamp:0,amp:0,dr:0,mn:0,heal:0,dodge:(s.dodge||0)*100,mreg:0},on:{start:[],hit:[],struck:[],cast:[],kill:[],low:[],tick:[],dealt:[]},s:{p:0,m:0,t:0,tank:0,heal:0},ad:0,as:0,ap:0,ar:0,mr:0,lives:0,sc:0,big:s.big||1};return this.units.push(o),this.occ[i]=o.i,o}flushStart(){this.quiet&&(this.ev.length=0)}e(t){this.quiet||this.ev.push(t)}fx(t,e={}){this.quiet||this.ev.push({k:"fx",n:t,...e})}after(t,e){this.timers.push({t:this.t+t,f:e})}free(t,e=9){let i=-1,s=99;for(let r=0;r<48;r++)if(this.occ[r]<0){let a=fe(r,t);a<s&&ye(r,t)<=e&&(s=a,i=r)}return i}calc(t){let e=t.m,i=t.b,s=e.ad,r=e.as,a=e.ap,o=i.ar+e.ar,l=i.mr+e.mr,c=e.amp,h=e.dr,f=e.vamp,u=0,d=0,m=0,v=0,p=0,g=i.ms,x=0;t.taunt=-1;for(let S of t.fx){let E=S.v;switch(S.k){case"ad":s+=E;break;case"as":r+=E;break;case"ap":a+=E;break;case"ar":o+=E;break;case"mr":l+=E;break;case"arm":o+=E,l+=E;break;case"amp":c+=E;break;case"dr":h=100-(100-h)*(1-E/100);break;case"vamp":f+=E;break;case"slow":u=Ai(u,E);break;case"sA":d=Ai(d,E);break;case"sM":m=Ai(m,E);break;case"vuln":v+=E;break;case"wound":p=Ai(p,E);break;case"ms":g*=1+E/100;break;case"taunt":t.taunt=S.src;break;default:x|=Oe[S.k]||0}}x&Oe.cci&&(x&=~(nf|Oe.root|Oe.sil|Oe.blind)|(t.selfSleep?Oe.sleep:0),t.taunt=-1,u=0),t.ad=i.ad*(1+s/100),t.adk=1+s/100,t.as=Ei(4.5,Ai(.15,i.as*(1+r/100)*(1-u/100))),t.ap=1+a/100,t.ar=Ai(0,o*(1-d/100)),t.mr=Ai(0,l*(1-m/100)),t.amp=c,t.dr=Ei(90,h),t.vamp=f,t.vuln=v,t.wound=p,t.ms=g,t.flag=x,t.cr=e.cr,t.cdm=1+e.cd/100;let A=(i.hp+e.hp)*(1+e.hpP/100);if(A!==t.mhp){let S=t.hp/t.mhp;t.mhp=A,t.hp=A*S}}add(t,e,i,s,r={}){if(!t.alive)return;let a=e==="stun"||e==="charm"||e==="sleep"||e==="root"||e==="sil"||e==="blind"||e==="taunt";if(a&&!r.self&&t.flag&Oe.cci)return;let o=r.id||e;for(let c of t.fx)if(c.id===o&&c.k===e)return r.stack?(c.v=Ei(r.max??1e9,c.v+i),c.t=Ai(c.t,s)):(c.v=Ai(c.v,i),c.t=Ai(c.t,s)),c.src=r.src??c.src,this.calc(t),c;let l={k:e,v:i,t:s,id:o,src:r.src??-1,d:s};return t.fx.push(l),this.calc(t),a&&t.castF&&t.flag&(nf|Oe.sil)&&!t.hold&&(t.castF=null,t.castT=0),l}has(t,e){for(let i of t.fx)if(i.id===e)return i;return null}drop(t,e){let i=t.fx.length;t.fx=t.fx.filter(s=>s.id!==e),t.fx.length!==i&&this.calc(t)}cleanse(t){t.fx=t.fx.filter(e=>!["stun","charm","sleep","root","sil","blind","slow","sA","sM","vuln","wound","dot","taunt"].includes(e.k)),this.calc(t)}stun(t,e,i={}){!t.alive||t.flag&Oe.cci||this.add(t,i.k||"stun",0,e,i)}dot(t,e,i,s,r,a){this.add(t,"dot",e,i,{id:a||"dot",src:r.i});let o=this.has(t,a||"dot");o&&(o.ty=s,o.n=o.n||0)}ok(t){return t.alive&&!(t.flag&Oe.unt)}foes(t){return this.units.filter(e=>e.team!==t.team&&this.ok(e))}pals(t){return this.units.filter(e=>e.team===t.team&&e.alive)}around(t,e,i){return this.units.filter(s=>s.team===i&&this.ok(s)&&ye(s.hex,t)<=e)}nearest(t,e=this.foes(t)){let i=null,s=1e9;for(let r of e){let a=ye(t.hex,r.hex)*10+fe(t.hex,r.hex);a<s&&(s=a,i=r)}return i}far(t,e=99){let i=null,s=-1;for(let r of this.foes(t)){let a=ye(t.hex,r.hex);if(a>e)continue;let o=a*10+fe(t.hex,r.hex);o>s&&(s=o,i=r)}return i}cluster(t,e,i=99){let s=null,r=-1;for(let a of this.foes(t)){if(ye(t.hex,a.hex)>i)continue;let o=this.around(a.hex,e,a.team).length*10-fe(t.hex,a.hex);o>r&&(r=o,s=a)}return s}weakest(t){let e=null,i=9;for(let s of t){let r=s.hp/s.mhp;r<i&&(i=r,e=s)}return e}target(t){let e=this.units[t.tgt];return e&&this.ok(e)?e:this.nearest(t)}line(t,e,i=.62,s=99){let[r,a]=Ue[t.hex],[o,l]=Ue[e.hex],c=Math.hypot(o-r,l-a)||1,h=(o-r)/c,f=(l-a)/c;return this.foes(t).filter(u=>{let d=Ue[u.hex][0]-r,m=Ue[u.hex][1]-a,v=d*h+m*f;return v>-.1&&v<=s&&Math.abs(d*f-m*h)<=i})}cone(t,e,i,s){let[r,a]=Ue[t.hex],[o,l]=Ue[e.hex],c=Math.hypot(o-r,l-a)||1,h=(o-r)/c,f=(l-a)/c;return this.foes(t).filter(u=>{let d=Ue[u.hex][0]-r,m=Ue[u.hex][1]-a,v=Math.hypot(d,m)||1;return u===e||v<=i&&(d*h+m*f)/v>=s})}dmg(t,e,i,s,r={}){if(!e.alive||i<=0)return 0;if(e.flag&Oe.inv)return this.e({k:"dmg",u:e.i,a:0,im:1}),0;let a=r.crit;if(r.skill&&!a&&t.sc&&this.r()*100<t.cr&&(a=!0),a&&(i*=t.cdm),i*=1+t.amp/100,t.on.amp)for(let c of t.on.amp)i*=c(this,t,e,r);i*=1+e.vuln/100,s!=="t"&&(i*=Ox);let o=i;s==="p"?i*=100/(100+e.ar):s==="m"&&(i*=100/(100+e.mr)),s!=="t"&&(i*=1-e.dr/100),r.atk&&e.m.adr&&(i*=1-e.m.adr/100),this.t>lc&&(i*=1+(this.t-lc)*.12);let l=i;if(e.sh>0){for(let c of e.shs){let h=Ei(c.v,l);if(c.v-=h,l-=h,l<=0)break}this.shSum(e)}e.hp-=l,t.s[s]+=i,e.s.tank+=o,this.e({k:"dmg",u:e.i,a:i,ty:s,crit:a,src:t.i,atk:r.atk,dot:r.dot}),!r.dot&&e.lock<=0&&!(e.flag&Oe.sleep)&&(e.mana=Ei(e.mmx,e.mana+Ei(38,o*.01+i*.035))),t.vamp>0&&!r.dot&&t.alive&&t!==e&&this.heal(t,t,i*t.vamp/100,{raw:1,q:1});for(let c of t.on.dealt)c(this,t,e,i,r);if(!r.link&&this.links){for(let c of this.links)if(c.ids.includes(e.i))for(let h of c.ids)h!==e.i&&this.dmg(t,this.units[h],i*c.p,"t",{link:1,dot:1})}return e.hp<=0?this.fall(e,t):this.low(e),i}low(t){for(let e of t.on.low)!e.done&&t.hp/t.mhp<e.at&&(e.done=!0,e.f(this,t))}fall(t,e){for(let s of t.on.low)if(!s.done&&s.save){s.done=!0,t.hp=1,s.f(this,t);return}let i=this.th[t.team];if(t.lives>0){t.lives--,this.rise(t,t.liveP);return}if(i.second&&!i.used&&!t.def.foe){i.used=!0,this.rise(t,50);return}if(t.hp=0,t.alive=!1,this.occ[t.hex]=-1,t.fx.length=0,t.flag=0,t.castF=null,this.e({k:"die",u:t.i,src:e.i}),e.team!==t.team)for(let s of e.on.kill)s(this,e,t);if(this.links)for(let s of this.links)s.ids=s.ids.filter(r=>r!==t.i)}rise(t,e){t.hp=t.mhp*e/100,t.fx=[],this.add(t,"inv",0,1,{id:"rise"}),this.fx("rise",{u:t.i})}heal(t,e,i,s={}){if(!e.alive||i<=0)return 0;s.raw||(i*=t.ap*(1+t.m.heal/100)),i*=1-e.wound/100,this.t>lc&&(i*=Ai(.1,1-(this.t-lc)*.08));let r=Ei(i,e.mhp-e.hp);return e.hp+=r,t.s.heal+=r,r>1&&this.e({k:"heal",u:e.i,a:r,q:s.q}),r}shield(t,e,i,s,r={}){if(!e.alive)return;r.raw||(i*=t.ap*(1+t.m.heal/100));let a={v:i,t:s,end:r.end};return e.shs.push(a),this.shSum(e),t.s.heal+=i,this.e({k:"shd",u:e.i,a:i}),a}shSum(t){let e=0;for(let i of t.shs)e+=i.v;if(t.shs.some(i=>i.v<=.5)){let i=t.shs.filter(s=>s.v<=.5);t.shs=t.shs.filter(s=>s.v>.5);for(let s of i)s.end?.(this,t)}t.sh=e}hurt(t,e,i,s="m",r={}){return this.dmg(t,e,i*(s==="m"?t.ap:t.adk),s,{skill:1,...r})}put(t,e){this.occ[t.hex]===t.i&&(this.occ[t.hex]=-1),t.hex=e,this.occ[e]=t.i,t.moveT=0}leap(t,e,i,s,r={}){let a=this.occ[e]<0||this.occ[e]===t.i?e:this.free(e);if(a<0){this.after(i,()=>s?.());return}let o=t.hex;this.put(t,a),t.busy=Ai(t.busy,i),t.atkT=-1,this.e({k:"jump",u:t.i,from:o,to:a,dur:i,h:r.h??1}),s&&this.after(i,()=>{t.alive&&s()})}push(t,e,i=1,s=.35){if(!t.alive||t.flag&Oe.cci)return;let r=t.hex;for(let a=0;a<i;a++){let o=-1,l=fe(r,e);for(let c of Mr[r])this.occ[c]<0&&fe(c,e)>l+.2&&(l=fe(c,e),o=c);if(o<0)break;r=o}if(r!==t.hex){let a=t.hex;this.put(t,r),this.e({k:"jump",u:t.i,from:a,to:r,dur:s,h:.35,push:1})}this.stun(t,s,{id:"push"})}pull(t,e,i=.4){let s=this.free(e,2);if(s>=0&&fe(s,e)<fe(t.hex,e)){let r=t.hex;this.put(t,s),this.e({k:"jump",u:t.i,from:r,to:s,dur:i,h:.3,push:1})}this.stun(t,i,{id:"push"})}shoot(t,e,i,s,r={}){let a=Ai(.5,fe(t.hex,e.hex)),o=r.dur??Ai(.12,a/(r.sp??7.5));this.e({k:"proj",p:i,from:t.i,to:e.i,dur:o,arc:r.arc??.25,sz:r.sz,hx:r.hx}),this.after(o,()=>{e.alive&&!(e.flag&Oe.unt&&!r.sure)?s(e):r.miss?.()})}lob(t,e,i,s,r={}){let a=r.dur??.55;this.e({k:"proj",p:i,from:t.i,hx:e,dur:a,arc:r.arc??1.4,sz:r.sz,drop:r.drop}),this.after(a,s)}strike(t,e,i=1,s={}){if(!e.alive)return;if(t.flag&Oe.blind||e.m.dodge>0&&this.r()*100<e.m.dodge){this.e({k:"miss",u:e.i});return}let r=this.r()*100<t.cr;!s.extra&&t.lock<=0&&(t.mana=Ei(t.mmx,t.mana+10+(t.m.mhit||0)));let a=this.dmg(t,e,t.ad*i,"p",{atk:1,crit:r});if(e.alive||a){for(let o of t.on.hit)o(this,t,e,{crit:r,extra:s.extra,mult:i});if(e.alive)for(let o of e.on.struck)o(this,e,t)}}step(){if(this.win!==null)return;if(this.t+=Ri,this.tick++,this.timers.length){let r=this.timers.filter(a=>a.t<=this.t);if(r.length){this.timers=this.timers.filter(a=>a.t>this.t),r.sort((a,o)=>a.t-o.t);for(let a of r)a.f()}}for(let r of this.ticks||[])r(this);let t=this.units.length,e=this.tick&1;for(let r=0;r<t;r++){let a=this.units[e?t-1-r:r];a.alive&&this.act(a)}let i=this.units.some(r=>r.alive&&r.team===0&&!r.def.fish),s=this.units.some(r=>r.alive&&r.team===1&&!r.def.fish);(!i||!s||this.t>=Ux)&&(this.win=i&&!s?0:s&&!i?1:-1,this.e({k:"end",win:this.win}))}act(t){let e=!1;for(let a of t.fx){if(a.t-=Ri,a.k==="dot"&&(a.n+=Ri,a.n>=.5&&(a.n-=.5,this.dmg(this.units[a.src]||t,t,a.v*.5,a.ty,{dot:1}),!t.alive)))return;a.t<=0&&(e=!0)}if(e){let a=t.fx.filter(o=>o.t<=0&&o.end);t.fx=t.fx.filter(o=>o.t>0),this.calc(t);for(let o of a)o.end(this,t)}if(t.shs.length){let a=!1;for(let o of t.shs)o.t-=Ri,o.t<=0&&(o.v=0,a=!0);a&&this.shSum(t)}for(let a of t.on.tick)if(a.n+=Ri,a.n>=a.e&&(a.n-=a.e,a.f(this,t),!t.alive))return;if(t.m.mreg&&t.lock<=0&&(t.mana=Ei(t.mmx,t.mana+t.m.mreg*Ri)),t.lock>0&&(t.lock-=Ri),t.cd>0&&(t.cd-=Ri),t.moveT>0&&(t.moveT-=Ri,t.moveT>0))return;if(t.busy>0){if(t.busy-=Ri,t.castF&&t.busy<=t.castT){let a=t.castF;t.castF=null,a()}return}if(t.flag&nf){t.atkT=-1;return}if(t.atkT>=0){t.atkT-=Ri,t.atkT<=0&&(t.atkT=-1,this.hitNow(t));return}if(t.mana>=t.mmx&&!(t.flag&Oe.sil)&&Cr[t.id]){let a=this.target(t);if(a){this.cast(t,a);return}}let i=t.taunt>=0&&this.ok(this.units[t.taunt])?this.units[t.taunt]:null,s=!!i;if(!i&&(i=this.units[t.tgt],!i||!this.ok(i)||ye(t.hex,i.hex)>t.b.r)){let a=this.nearest(t);i=a&&ye(t.hex,a.hex)<=t.b.r?a:i&&this.ok(i)?i:a}if(!i)return;if(t.tgt=i.i,ye(t.hex,i.hex)<=t.b.r){if(t.cd<=0&&t.b.ad>0){let a=1/t.as;t.cd=a,t.atkDur=Ei(.55,a),t.atkT=Ei(.24,a*.38),t.n++,this.e({k:"atk",u:t.i,t:i.i,dur:t.atkDur,m:t.b.r<2})}return}if(t.flag&Oe.root||t.def.fish===1&&!t.b.ad)return;let r=this.path(t,s?i:null);if(r>=0){let a=.42/t.ms;this.e({k:"mv",u:t.i,from:t.hex,to:r,dur:a}),this.put(t,r),t.moveT=a,t.moveD=a}}hitNow(t){let e=this.units[t.tgt];if(!e||!this.ok(e)||ye(t.hex,e.hex)>t.b.r+1){t.cd=Ei(t.cd,.1);return}if(t.b.r>=2?this.shoot(t,e,t.def.p||"treat",i=>this.strike(t,i),{sp:9}):this.strike(t,e),t.on.also)for(let i of t.on.also)i(this,t,e)}path(t,e){let{q:i,pv:s,occ:r}=this,a=e?[e]:this.foes(t);if(!a.length)return-1;s.fill(-2);let o=0,l=0;i[l++]=t.hex,s[t.hex]=-1;let c=-1,h=99;for(;o<l;){let u=i[o++];for(let m of a)if(ql[u*48+m.hex]<=t.b.r){let v=u;for(;s[v]!==t.hex&&s[v]>=0;)v=s[v];return v===t.hex?-1:v}let d=Mr[u];for(let m=0;m<d.length;m++){let v=d[m];s[v]===-2&&r[v]<0&&(s[v]=u,i[l++]=v)}}let f=e||this.nearest(t);for(let u of Mr[t.hex])if(r[u]<0){let d=fe(u,f.hex);d<h&&(h=d,c=u)}return c>=0&&h<fe(t.hex,f.hex)-.1?c:-1}cast(t,e){t.mana=0,t.lock=1,t.tgt=e.i,t.busy=.55,t.castT=.25,t.casts=(t.casts||0)+1,this.e({k:"cast",u:t.i,t:e.i,n:t.def.skill});let i=t.star-1,s={};for(let r in t.def.v)s[r]=t.def.v[r][i]??t.def.v[r];for(let r of this.foes(t))r.zap&&ye(r.hex,t.hex)<=2&&this.dmg(r,t,140,"m",{});t.alive&&(t.castF=()=>{let r=this.ok(e)?e:this.target(t);if(!(!r&&!Cr[t.id].self)){Cr[t.id].f(this,t,r||t,s),t.m.refund&&(t.mana=Ei(t.mmx-1,t.mana+t.m.refund));for(let a of t.on.cast)a(this,t)}})}run(){for(;this.win===null;)this.step();return this}stats(){return this.units.filter(t=>!t.def.fish).map(t=>({uid:t.uid,id:t.id,team:t.team,star:t.star,items:t.items,p:t.s.p,m:t.s.m,t:t.s.t,tank:t.s.tank,heal:t.s.heal,alive:t.alive}))}};var Ca=Math.PI*2,yt=(n,t)=>n+Math.random()*(t-n),tn=n=>n[Math.random()*n.length|0],Ie=1.18,zn=(n,t,e,i={})=>{let s=n.v;s.p("pow",t[0],t[1]+.5,t[2],{z:[.35*(i.k||1),.95*(i.k||1)],l:.16,c:"#fff6d8",add:.3,r:yt(0,6),near:.4,fi:.01}),s.burst(i.s||"star4",t[0],t[1]+.5,t[2],i.n||6,{sp:3.2,z:[.26,.04],l:.35,cs:[e,"#ffffff"],d:3,near:.3})},Bi=(n,t,e,i=6,s="#efe6d8",r=1)=>n.v.burst("smoke",t,.12,e,i,{sp:1.5*r,up:[.1,.5],z:[.25*r,.6*r],l:.5,c:s,a:.8,d:3,vr:1}),pi=(n,t,e,i,s,r={})=>{for(let a=0;a<i;a++)n.v.p(Array.isArray(e)?tn(e):e,t[0]+yt(-.38,.38),t[1]+yt(0,.5),t[2]+yt(-.3,.3),{v:[yt(-.2,.2),yt(.7,1.5)*(r.sp||1),0],z:r.z||[.16,.26],l:yt(.5,.95),c:tn(s),w:yt(0,r.w??.25),add:r.add??.2,vr:r.vr??1,r:r.r??0})},Qi=(n,t,e)=>[n,t,e],Qd={rise(n,t){let e=n.at(t.u);n.v.ring(e[0],e[2],2.4,"#b58cff",{s:"rosette",l:.9,vr:2}),pi(n,e,["flame","star4"],16,["#c9a8ff","#ffe78a","#ffffff"],{z:[.3,.05],sp:1.6,add:.7}),n.say(t.u,"\u518D\u4F86","#ffe78a"),n.snd("revive")},fry(n,t){let e=n.at(t.u);pi(n,e,["star4","crumb"],12,["#ffb13d","#ff7a2e","#ffe08a"],{sp:1.4,add:.5}),n.v.ring(e[0],e[2],1.9,"#ffb13d"),n.snd("sizzle")},crumb(n,t){let e=n.at(t.u);n.v.burst("crumb",e[0],e[1]+.55,e[2],5,{sp:2.2,z:[.1,.06],cs:["#e9a441","#b05f1c","#ffd88a"],g:7,l:.5})},soupUp(n,t){let e=n.at(t.u);pi(n,e,"smoke",7,["#fff3df"],{z:[.25,.6],add:0}),n.snd("shield")},soup(n,t){let e=n.at(t.u);n.v.p("puddle",e[0],.11,e[2],{flat:1,z:[.8,3.1],l:.9,c:"#b5763a",a:.75,ease:1}),n.v.burst("drop",e[0],.5,e[2],18,{sp:3.4,up:[.5,1.5],z:[.26,.1],cs:["#c98a4b","#e8c48d"],g:9,l:.6}),pi(n,e,"smoke",6,["#fff3df"],{z:[.3,.8],add:0}),n.snd("splash")},pearl(n,t){let e=n.at(t.u);n.v.burst("dot",e[0],e[1]+.5,e[2],5,{sp:2,z:[.14,.05],cs:["#3b2420","#d7ab80"],g:5,l:.35}),n.v.p("pow",e[0],e[1]+.5,e[2],{z:[.2,.55],l:.12,c:"#f7ead6",near:.4}),n.snd("pop")},candy(n,t){let e=n.at(t.u);for(let i=0;i<9;i++){let s=i/9*Ca;n.v.p("cloud",e[0]+Math.cos(s)*.75,e[1]+.25+i%3*.28,e[2]+Math.sin(s)*.5,{z:[.1,.6],l:.9,c:tn(["#f9b3cf","#a9dcf3","#fdeaa8","#ffffff"]),a:.95,v:[-Math.cos(s)*.7,.2,-Math.sin(s)*.5],d:2})}n.v.ring(e[0],e[2],1.8,"#f9b3cf"),n.snd("soft")},bounce(n,t){let e=n.at(t.u);zn(n,e,"#f0872b",{n:5}),Bi(n,e[0],e[2],3,"#fbe3b5",.7),n.snd("boing")},shadow(n,t){let e=n.hx(t.h);n.v.p("dot",e[0],.12,e[2],{flat:1,z:[1,t.r*2*Ie+1.6],l:t.t,c:"#1a0f12",a:.55,fo:.05}),n.v.ring(e[0],e[2],t.r*2*Ie+1.2,"#ff8a3a",{l:t.t,from:.9,a:.8}),n.snd("fall")},slam(n,t){let e=n.at(t.u),i=t.r*2*Ie+1.4;n.v.p("crack",e[0],.115,e[2],{flat:1,z:[i*.5,i*.85],l:1.6,c:"#4a2418",a:.8,ease:1,r:yt(0,6)}),n.v.ring(e[0],e[2],i,"#ffb13d",{l:.6}),n.v.ring(e[0],e[2],i*.7,"#ffffff",{l:.4,add:1}),Bi(n,e[0],e[2],18,"#ead9c0",2),n.v.burst("paw",e[0],.4,e[2],8,{sp:4,up:[.6,1.4],z:[.4,.2],c:"#ffb13d",g:7,l:.8}),n.shake(1),n.snd("slam")},bless(n,t){let e=n.at(t.u),i=n.at(t.from);n.v.beam(Qi(i[0],.9,i[2]),Qi(e[0],.9,e[2]),.09,"#ffd24a",.3),n.v.p("page",e[0],e[1]+1.5,e[2],{z:[.2,.62],l:.9,c:"#ffdf7a",v:[0,-.3,0],near:.5}),n.v.ring(e[0],e[2],1.9,"#ffd24a",{s:"rosette",l:.8,vr:1.5}),pi(n,e,["star4","plus"],9,["#fff1b0","#9be08a"],{add:.5}),n.snd("bless")},gong(n,t){let e=n.at(t.u),i=t.r*2*Ie+1.3;for(let s=0;s<3;s++)n.v.ring(e[0],e[2],i,["#ffd24a","#ff8a3a","#fff1b0"][s],{w:s*.1,l:.55,s:s?"ring":"bigring"});n.v.burst(["note","note2"],e[0],.8,e[2],7,{sp:2.6,z:[.34,.2],cs:["#ffd24a","#c8322a"],l:.8,rr:0,vr:1,d:1}),n.shake(.35),n.snd("gong")},omen(n,t){let e=n.at(t.u);n.v.p("stripe",e[0],e[1]+1.55,e[2],{z:[.2,.75],k:[.16,1],l:.8,c:"#e9cf95",near:.5,v:[0,.35,0]}),n.say(t.u,["\u5C0F\u5409","\u4E2D\u5409","\u5927\u5409"][t.lv],["#9be08a","#8fd0ff","#ffcf3a"][t.lv],1.15),n.snd(t.lv===2?"lucky":"shakebox")},omenHit(n,t){let e=n.at(t.u),i=["#9be08a","#8fd0ff","#ffcf3a"][t.lv];zn(n,e,i,{n:8+t.lv*5,k:1+t.lv*.25}),n.v.ring(e[0],e[2],1.6+t.lv*.9,i),t.lv===2&&(n.shake(.5),n.v.burst("coin",e[0],.5,e[2],8,{sp:3.5,up:[.8,1.6],z:[.24,.2],c:"#ffcf3a",g:8}))},lion(n,t){let e=n.at(t.u);zn(n,e,"#ff4a3a",{n:7}),n.v.burst("petal",e[0],.5,e[2],8,{sp:2.6,z:[.22,.1],cs:["#d9322a","#f5b93a","#36a852"],g:4,l:.7}),Bi(n,e[0],e[2],4),n.snd("drum")},firework(n,t){let e=n.at(t.u);for(let i of["#ff5a4a","#ffd24a","#5fd08a"])n.v.burst("star4",e[0],1.3,e[2],8,{sp:3.4,up:[-.6,1.2],z:[.26,.03],c:i,l:.6,add:.8,d:2,w:.05});n.v.ring(e[0],e[2],1.9,"#ffd24a"),n.snd("firework")},gate(n,t){let e=n.at(t.u);n.prop("gate",e[0],e[2]+(e[2]>0?-.45:.45),t.t,{s:1,drop:1.6,u:t.u}),n.v.ring(e[0],e[2],4*Ie+1.2,"#f3c34a",{s:"rosette",l:.9,vr:.8}),n.v.ring(e[0],e[2],4*Ie+1,"#c8322a",{l:.5}),n.shake(.5),n.snd("door")},reflect(n,t){let e=n.at(t.u);n.v.p("shield",e[0],e[1]+.6,e[2],{z:[.3,.7],l:.22,c:"#ffd24a",add:.5,near:.4})},thread(n,t){let e=t.ids.filter(s=>n.live(s)),i=n.at(t.from);for(let s of e){let r=n.at(s);n.v.beam(Qi(i[0],1,i[2]),Qi(r[0],.8,r[2]),.06,"#ff3a4a",.5),n.v.p("heart",r[0],r[1]+1.4,r[2],{z:[.15,.45],l:.7,c:"#ff3a4a",near:.5})}for(let s=0;s<e.length;s++){let r=e[s],a=e[(s+1)%e.length];if(e.length===2&&s)break;n.v.beam([0,0,0],[0,0,0],.085,"#ff3a4a",t.t,{keep:!1,a:.95,f:o=>{if(!n.live(r)||!n.live(a))return o.dead=1,!1;let l=n.at(r),c=n.at(a);return o.a=Qi(l[0],l[1]+.95,l[2]),o.b=Qi(c[0],c[1]+.95,c[2]),o.t=Math.min(o.t,o.l*.98),!0}})}n.snd("string")},steal(n,t){let e=n.at(t.u),i=n.at(t.from);n.v.p("claws",e[0],e[1]+.55,e[2],{z:[.5,1],l:.22,c:"#ffffff",near:.5,r:.3});for(let s=0;s<5;s++)n.v.p(s?"drop":"fish",e[0],e[1]+.6,e[2],{z:[s?.16:.5,.1],l:.45,c:s?"#5fb0ff":"#9fc4e0",v:[(i[0]-e[0])*2+yt(-.6,.6),1.2,(i[2]-e[2])*2],g:3});n.say(t.u,"\u5077\u8D70","#8fd0ff"),n.snd("swipe")},vanish(n,t){let e=n.at(t.u);Bi(n,e[0],e[2],7,"#cfd4da"),n.snd("poof")},ink(n,t){let e=n.at(t.u),i=n.at(t.to),s=Math.atan2(i[0]-e[0],i[2]-e[2]);for(let r=0;r<26;r++){let a=s+yt(-.55,.55),o=yt(4,8.5);n.v.p(tn(["ink","drop","dot"]),e[0],.75,e[2],{v:[Math.sin(a)*o,yt(-.2,1),Math.cos(a)*o],z:[.18,yt(.3,.6)],l:yt(.35,.6),c:tn(["#2b2550","#3a2f6a","#1a1630"]),d:2.5,g:2,w:yt(0,.12),r:yt(0,6)})}for(let r=0;r<4;r++){let a=s+yt(-.4,.4),o=yt(1.4,4);n.v.p("ink",e[0]+Math.sin(a)*o,.12,e[2]+Math.cos(a)*o,{flat:1,z:[.2,yt(.7,1.2)],l:1.6,c:"#2b2550",a:.7,w:.2,r:yt(0,6),ease:1})}n.snd("squirt")},wave(n,t){let e=n.hx(t.from),i=n.hx(t.to),s=9;for(let r=0;r<s;r++){let a=r/(s-1),o=e[0]+(i[0]-e[0])*a,l=e[2]+(i[2]-e[2])*a;n.v.p("crest",o,.45,l,{z:[.5,1.35],l:.5,w:a*.32,c:r&1?"#5fb8e8":"#a8e0f6",k:[i[0]<e[0]?-1:1,1],near:.2}),n.v.burst("drop",o,.3,l,3,{sp:2,up:[.8,1.6],z:[.18,.06],c:"#c8eefb",g:8,w:a*.32,l:.5}),n.v.p("puddle",o,.11,l,{flat:1,z:[.5,1.5],l:.9,w:a*.32,c:"#7fcbe8",a:.55})}n.snd("wave")},buoy(n,t){let e=n.at(t.u);n.prop("buoy",e[0],e[2],.9,{s:1.5,y:.45,u:t.u,spin:4}),n.v.ring(e[0],e[2],2,"#ff8a7a"),pi(n,e,["plus","bubble"],9,["#9be08a","#bfeaff"]),n.v.burst("drop",e[0],.4,e[2],8,{sp:2.4,up:[.6,1.5],z:[.16,.06],c:"#a8e0f6",g:8}),n.snd("buoy")},beam(n,t){let e=n.at(t.u),i=n.at(t.to),s=Math.hypot(i[0]-e[0],i[2]-e[2])||1,r=11/s,a=Qi(e[0],1.5,e[2]),o=Qi(e[0]+(i[0]-e[0])*r,.5,e[2]+(i[2]-e[2])*r);n.v.beam(a,o,.62,"#ffe27a",.55),n.v.beam(a,o,.26,"#ffffff",.6),n.v.p("glow",...a,{z:[.6,2.6],l:.6,c:"#fff0b0",add:1,near:.4}),n.v.p("rays",...a,{z:[1,2.6],l:.5,c:"#fff6d0",add:1,vr:1,near:.4});for(let l=0;l<14;l++){let c=Math.random();n.v.p("star4",a[0]+(o[0]-a[0])*c,.9,a[2]+(o[2]-a[2])*c,{z:[.3,.05],l:yt(.3,.7),c:"#fff0b0",add:.8,v:[0,yt(.3,1),0]})}n.snd("beam")},anchor(n,t){let e=n.at(t.u),i=n.at(t.from);zn(n,e,"#9fb4c8",{n:8,k:1.2}),n.v.beam(Qi(i[0],.5,i[2]),Qi(e[0],.5,e[2]),.07,"#6b7684",.45),Bi(n,e[0],e[2],6),n.shake(.5),n.snd("clang")},fishIn(n,t){let e=n.at(t.u);n.v.p("puddle",e[0],.11,e[2],{flat:1,z:[.5,2.4],l:1.2,c:"#7fcbe8",a:.7,ease:1}),n.v.burst("drop",e[0],.3,e[2],14,{sp:3,up:[.9,1.8],z:[.22,.08],c:"#c8eefb",g:9});for(let i=0;i<3;i++)n.v.p("fish",e[0]+(i-1)*.5,1.5,e[2],{z:[.2,.42],l:.9,c:"#ffd24a",w:i*.1,v:[0,.4,0],near:.5});n.snd("splash")},glass(n,t){let e=n.hx(t.h);n.v.burst("shard",e[0],.45,e[2],14,{sp:3.4,up:[.5,1.5],z:[.2,.08],cs:["#dff0f6","#ffffff","#c01a34"],g:8,l:.6,add:.2}),n.v.p("puddle",e[0],.115,e[2],{flat:1,z:[.3,1.25],l:1.5,c:"#a3182e",a:.75,ease:1,r:yt(0,6)}),n.snd("glass")},knife(n,t){let e=n.at(t.u);n.v.p("streak",e[0],e[1]+.55,e[2],{z:[1.1,1.7],l:.14,c:"#ffffff",r:yt(-.8,.8),near:.5}),n.v.burst("star4",e[0],e[1]+.55,e[2],4,{sp:2.6,z:[.2,.04],c:"#e8f0ff",l:.25}),n.snd("knife")},noble(n,t){let e=n.at(t.u);n.v.ring(e[0],e[2],2,"#f0c04a",{s:"rosette",l:1,vr:1}),n.v.p("shield",e[0],e[1]+.8,e[2],{z:[.5,1.5],l:.7,c:"#c9a0e8",a:.6,near:.5}),pi(n,e,["star4","plus"],8,["#f0c04a","#9be08a"]),n.snd("shield")},perfume(n,t){let e=n.hx(t.h),i=t.r*2*Ie+.9;n.v.p("puddle",e[0],.115,e[2],{flat:1,z:[i*.55,i],l:t.t,c:"#d98ae0",a:.42,fi:.04,fo:.15,vr:.2,ease:1});for(let s=0;s<40;s++)n.v.p(s%4?"smoke":"heart",e[0]+yt(-1.4,1.4),yt(.15,.7),e[2]+yt(-1.3,1.3),{z:[.25,yt(.5,.9)],l:yt(.9,1.5),w:s<14?yt(0,.15):yt(.3,t.t-.8),c:tn(["#e6a8f0","#c98ae8","#f6c0e0"]),a:s%4?.42:.85,v:[yt(-.2,.2),yt(.2,.6),0]});n.snd("spray")},flop(n,t){let e=n.at(t.u),i=t.r*2*Ie+1.2;n.v.ring(e[0],e[2],i,"#ff9ac0",{l:.7}),n.v.ring(e[0],e[2],i*.8,"#ffd0e0",{w:.12,l:.6}),n.v.burst("heart",e[0],.5,e[2],18,{sp:3.2,up:[.3,1.1],z:[.34,.18],cs:["#ff6a90","#ffb0c8","#ff8aa8"],l:1,rr:0,vr:.5,d:1.5}),n.snd("charm")},heartHeal(n,t){pi(n,n.at(t.u),["heart","plus"],6,["#ff9ac0","#9be08a"])},wave2(n,t){let e=n.at(t.u);n.v.p("rays",e[0],e[1]+.9,e[2],{z:[1.4,3.4],l:.9,c:"#ffd95a",add:1,vr:.8}),n.v.ring(e[0],e[2],2.2,"#ffd95a",{s:"rosette",l:.9}),n.snd("lucky")},coinHit(n,t){let e=n.hx(t.h);n.v.burst(["coin","star4"],e[0],.35,e[2],4,{sp:2.4,up:[.7,1.5],z:[.2,.1],c:"#ffd95a",g:8,l:.45}),n.snd("coin")},pot(n,t){let e=n.at(t.u);n.v.ring(e[0],e[2],2*Ie+1.2,"#a8c46a",{l:.5}),n.v.p("shield",e[0],e[1]+.85,e[2],{z:[.4,1.3],l:.55,c:"#c8dca0",a:.75,near:.5}),n.snd("clang")},stew(n,t){let e=n.at(t.u);pi(n,e,"smoke",9,["#fff3df"],{z:[.3,.8],add:0}),pi(n,e,"plus",7,["#9be08a"]),n.v.ring(e[0],e[2],2*Ie+1,"#ffb13d",{l:.5}),n.snd("bubble")},steam(n,t){pi(n,n.at(t.u),["smoke","plus"],5,["#fff3df","#9be08a"],{add:0})},bugle(n,t){let e=n.at(t.u);for(let i=0;i<3;i++)n.v.ring(e[0],e[2],4*Ie+1,"#ffd24a",{w:i*.13,l:.5,s:"ring"});n.v.burst(["note","note2"],e[0],1,e[2],8,{sp:2.4,z:[.36,.2],cs:["#ffd24a","#ff8a3a"],l:.9,rr:0,vr:1,d:1}),n.snd("bugle")},cheerUp(n,t){pi(n,n.at(t.u),"up",4,["#ffd24a"],{z:[.24,.2]})},flash(n,t){let e=n.at(t.u);n.v.p("glow",e[0],.7,e[2],{z:[1,5.2],l:.35,c:"#ffffff",add:1,near:.5,fi:.01}),n.v.p("rays",e[0],.7,e[2],{z:[2,4.5],l:.4,c:"#fff6c0",add:1,near:.5}),n.v.ring(e[0],e[2],2*Ie+1.5,"#ffffff",{l:.4,add:1}),Bi(n,e[0],e[2],8,"#dfe4dc"),n.shake(.6),n.snd("flash")},muzzle(n,t){let e=n.at(t.u);n.v.burst("smoke",e[0],1,e[2],6,{sp:1.6,up:[.8,1.6],z:[.25,.7],l:.6,c:"#d9d3c8",d:2}),n.v.p("pow",e[0],1.1,e[2],{z:[.4,.9],l:.12,c:"#ffcf5a",add:.6,near:.4}),n.snd("thump")},boom(n,t){let e=n.hx(t.h),i=2*Ie+1.5;n.v.p("glow",e[0],.5,e[2],{z:[.8,3.2],l:.25,c:"#ffb04a",add:1,fi:.01}),n.v.burst("flame",e[0],.3,e[2],9,{sp:3,up:[.4,1.4],z:[.6,.1],cs:["#ff7a2e","#ffcf5a","#ff4a2a"],l:.45,rr:0,vr:1,add:.6}),Bi(n,e[0],e[2],10,"#8a8078",1.7),n.v.ring(e[0],e[2],i,"#ffb04a",{l:.4}),n.v.p("dot",e[0],.112,e[2],{flat:1,z:[1,i*.9],l:2,c:"#1f1512",a:.5}),n.shake(.6),n.snd("boom")},spin(n,t){let e=n.at(t.u);n.v.ring(e[0],e[2],2*Ie+1.4,"#ffcf5a",{s:"scratchring",l:t.t,from:1,vr:-16,ease:0,fo:.15}),n.act(t.u,"spin",t.t),n.snd("whoosh")},whirl(n,t){let e=n.at(t.u),i=yt(0,Ca);n.v.p("slash",e[0]+Math.cos(i)*.5,.55,e[2]+Math.sin(i)*.5,{z:[1.4,2.1],l:.2,c:"#fff0c8",r:yt(0,6),near:.3}),n.v.burst("star4",e[0],.5,e[2],5,{sp:4.5,up:[0,.4],z:[.24,.05],c:"#ffcf5a",l:.3}),n.snd("slash")},salute(n,t){let e=n.at(t.u);n.v.p("shield",e[0],e[1]+1.25,e[2],{z:[.2,.5],l:.9,c:"#a8c46a",near:.5,w:.2})},page(n,t){let e=n.at(t.u);n.v.burst("page",e[0],e[1]+.5,e[2],4,{sp:1.8,z:[.24,.16],c:"#fbf6e8",g:2,l:.7,d:2}),n.v.p("pow",e[0],e[1]+.5,e[2],{z:[.2,.6],l:.12,c:"#cfe0ff",near:.4}),n.snd("paper")},inkSplash(n,t){let e=n.hx(t.h);n.v.p("ink",e[0],.115,e[2],{flat:1,z:[.8,2*Ie+1.8],l:2,c:"#1d1b36",a:.85,ease:1,r:yt(0,6)}),n.v.burst(["drop","dot"],e[0],.4,e[2],18,{sp:3.6,up:[.6,1.6],z:[.28,.1],cs:["#1d1b36","#33406e"],g:9,l:.65}),n.snd("splash")},nap(n,t){for(let e=0;e<7;e++){let i=t.u;n.v.p("zed",0,0,0,{fol:()=>n.live(i)&&n.at(i),y:0,z:[.12,.42],l:1.3,w:e*t.t/7,c:"#bcd0f0",v:[.35,.65,0],near:.5}),n.v.ps[n.v.ps.length-1].y=1}n.snd("snore")},stretch(n,t){let e=n.at(t.u);n.v.ring(e[0],e[2],2*Ie+1.4,"#bcd0f0",{l:.5}),Bi(n,e[0],e[2],8,"#dfe8fb"),n.act(t.u,"stretch",.9),n.snd("yawn")},mark(n,t){let e=t.u;for(let[i,s,r]of[["ring","#ff5a4a",1],["what","#ffffff",.5]])n.v.p(i,0,0,0,{fol:()=>n.live(e)&&n.at(e),z:[r*1.6,r],l:t.t,c:s,a:.95,near:.6,fi:.03,fo:.08,ease:1}).y=1.5;n.snd("clue")},clue(n,t){let e=n.at(t.u);zn(n,e,"#ff5a4a",{n:9,k:1.25}),n.snd("crit")},plane(n,t){let e=n.at(t.u);zn(n,e,"#bcd8ff",{n:4}),n.snd("paper")},souls(n,t){let e=n.at(t.u);for(let i=0;i<9;i++){let s=i/9*Ca;n.v.p("flame",e[0]+Math.cos(s)*.8,1,e[2]+Math.sin(s)*.8,{z:[.1,.5],l:.7,w:i*.05,c:tn(["#a66be8","#7fb0ff"]),add:.7,v:[0,.5,0]})}n.v.ring(e[0],e[2],2.2,"#a66be8",{s:"rosette",l:1,vr:-2}),n.snd("ghost")},soulHit(n,t){let e=n.at(t.u);n.v.burst("flame",e[0],e[1]+.4,e[2],6,{sp:1.6,up:[.5,1.6],z:[.4,.06],cs:["#a66be8","#7fb0ff","#e0c8ff"],l:.5,rr:0,vr:.5,add:.7}),n.snd("soul")},leaf(n,t){let e=n.at(t.u);zn(n,e,"#9fd85a",{n:5,s:"leaf"}),n.snd("leaf")},spore(n,t){let e=n.hx(t.h),i=t.r*2*Ie+1;n.v.p("puddle",e[0],.115,e[2],{flat:1,z:[i*.55,i],l:t.t,c:"#a8b84a",a:.45,fi:.03,fo:.15,vr:.2,ease:1});for(let s=0;s<48;s++)n.v.p(s%3?"dot":"smoke",e[0]+yt(-1.4,1.4),yt(.1,.5),e[2]+yt(-1.3,1.3),{z:[.1,s%3?.2:.75],l:yt(.9,1.6),w:s<18?yt(0,.15):yt(.3,t.t-1),c:tn(["#c8d86a","#9fb84a","#e8e0a0"]),a:s%3?.9:.35,v:[yt(-.15,.15),yt(.25,.7),0]});n.snd("spray")},bamboo(n,t){let e=n.at(t.u);for(let i=0;i<7;i++){let s=i/7*Ca+.3,r=e[0]+Math.cos(s)*Ie*.95,a=e[2]+Math.sin(s)*Ie*.95;n.prop("shoot",r,a,.95,{s:yt(1.1,1.6),grow:1,w:i*.025}),n.v.burst("crumb",r,.1,a,3,{sp:1.8,up:[.8,1.6],z:[.12,.08],cs:["#7a5233","#a8b85a"],g:8})}n.v.ring(e[0],e[2],2*Ie+1.5,"#b9cf74",{l:.5}),n.shake(.5),n.snd("rumble")},up(n,t){n.toss(t.u,Math.min(.9,t.t))},claw(n,t){let e=n.at(t.u),i=n.at(t.to),s=(e[0]+i[0])/2,r=(e[2]+i[2])/2;n.v.p("claws",s,.9,r,{z:[1.4,3.1],l:.32,c:"#fff6e0",r:i[2]<e[2]?.4:2.7,near:.5,ease:1}),n.v.p("claws",s,.9,r,{z:[1.5,3.3],l:.4,c:"#8fc255",r:i[2]<e[2]?.4:2.7,near:.45,ease:1,a:.6}),n.v.burst("leaf",s,.5,r,10,{sp:3,z:[.26,.16],cs:["#7fae4a","#b9cf74","#a8683a"],g:4,l:.8}),Bi(n,s,r,6),n.shake(.6),n.snd("claw")},moon(n,t){let e=n.at(t.u);n.v.p("moon",e[0],e[1]+.8,e[2],{z:[1,2.4],l:.35,c:"#ffe78a",add:.4,near:.5,r:yt(-.6,.6),ease:1}),n.v.p("claws",e[0],e[1]+.55,e[2],{z:[.6,1.4],l:.25,c:"#ffffff",near:.6}),n.v.burst("drop",e[0],e[1]+.5,e[2],6,{sp:2.6,z:[.16,.05],c:"#e8483a",g:7,l:.4}),n.snd("claw")},cloud(n,t){let e=n.at(t.u);for(let i=0;i<26;i++)n.v.p("cloud",e[0]+yt(-2.4,2.4),yt(.2,1),e[2]+yt(-2.2,2.2),{z:[.5,yt(1,1.9)],l:yt(.7,1.2),w:yt(0,t.t-.6),c:tn(["#ffffff","#dcebf7","#c8dcf0"]),a:.72,v:[yt(-.6,.6),.1,0]});n.v.ring(e[0],e[2],6*Ie+1,"#dcebf7",{l:.8}),n.snd("wind")},cloudHit(n,t){let e=n.at(t.u);n.v.p("slash",e[0],e[1]+.55,e[2],{z:[.9,1.7],l:.18,c:"#ffffff",r:yt(0,6),near:.5}),n.v.p("claws",e[0],e[1]+.55,e[2],{z:[.5,1.1],l:.2,c:"#bfe0ff",near:.55,r:yt(-1,1)}),n.v.p("cloud",e[0],e[1]+.4,e[2],{z:[.4,1],l:.35,c:"#ffffff",a:.7}),n.snd("slash")},scare(n,t){let e=n.at(t.u);n.v.p("bang",e[0],e[1]+1.5,e[2],{z:[.4,1],l:.6,c:"#ff5a4a",near:.5}),n.v.ring(e[0],e[2],2*Ie+1.3,"#7fd05a"),n.shake(.4),n.snd("scare")},sweep(n,t){let e=n.hx(t.from),i=n.hx(t.to);for(let s=0;s<10;s++){let r=s/9;Bi(n,e[0]+(i[0]-e[0])*r,e[2]+(i[2]-e[2])*r,2,"#c9c3ba")}n.act(t.u,"spin",.6),n.snd("motor")},suck(n,t){let e=n.at(t.u);for(let i=0;i<44;i++){let s=yt(0,Ca),r=yt(2.4,5);n.v.p("streak",e[0]+Math.cos(s)*r,yt(.2,1),e[2]+Math.sin(s)*r,{z:[.5,1],l:.5,w:yt(0,t.t-.4),c:"#e8e4dc",a:.8,v:[-Math.cos(s)*r*1.8,0,-Math.sin(s)*r*1.8],r:Math.atan2(Math.sin(s)*.7,-Math.cos(s))})}n.v.ring(e[0],e[2],8,"#ff8a7a",{from:1,l:.9,s:"scratchring",vr:8}),n.shake(.5),n.snd("motor")},hotwind(n,t){let e=n.at(t.u),i=n.at(t.to),s=Math.atan2(i[0]-e[0],i[2]-e[2]);for(let r=0;r<30;r++){let a=s+yt(-.6,.6),o=yt(5,9);n.v.p(tn(["streak","flame","smoke"]),e[0],.7,e[2],{v:[Math.sin(a)*o,yt(-.1,.5),Math.cos(a)*o],z:[.3,.8],l:yt(.3,.6),c:tn(["#ff9a4a","#ffd08a","#ff6a3a"]),a:.7,d:1.5,w:yt(0,.3),add:.4,r:yt(0,6)})}n.snd("wind")},catch(n,t){let e=n.at(t.to);Bi(n,e[0],e[2],8),n.say(t.to,"\u88DD\u7BB1","#ffcf3a"),n.snd("door")},release(n,t){let e=n.at(t.u);Bi(n,e[0],e[2],8),zn(n,e,"#5d8fd8"),n.snd("poof")},bath(n,t){let e=n.at(t.u),i=t.r*2*Ie+1.4;n.v.ring(e[0],e[2],i,"#8fd3f0",{l:.8}),n.v.p("puddle",e[0],.112,e[2],{flat:1,z:[1,i],l:2,c:"#8fd3f0",a:.5,ease:1}),n.v.burst("bubble",e[0],.8,e[2],30,{sp:4,up:[.3,1.4],z:[.2,.55],c:"#ffffff",l:1.3,d:1.4,rr:0}),n.v.burst("drop",e[0],1,e[2],26,{sp:5,up:[.8,1.8],z:[.3,.1],c:"#a8e0f6",g:9,l:.9}),n.shake(.9),n.snd("wave")},hide(n,t){let e=n.at(t.u);n.prop("boxc",e[0],e[2],t.t,{s:1.25,drop:.8,u:t.u,flip:1}),Bi(n,e[0],e[2],6),n.snd("box")},zap(n,t){let e=n.at(t.from);for(let i of t.ids){let s=n.at(i);n.v.beam(Qi(e[0],.75,e[2]),Qi(s[0],.65,s[2]),.11,"#ffe14a",.18),n.v.p("bolt",s[0],s[1]+1,s[2],{z:[.5,.75],l:.22,c:"#ffe14a",add:.4,near:.5}),e=s}n.snd("zap")},warm(n,t){let e=n.at(t.u);n.v.ring(e[0],e[2],2*Ie+1,"#ff8a3a",{l:.7,a:.4})},fountain(n,t){pi(n,n.at(t.u),["drop","plus"],6,["#8fd3f0","#9be08a"])},power(n,t){let e=n.at(t.u);n.v.ring(e[0],e[2],1.9,"#ff5a3a"),pi(n,e,"up",6,["#ff7a4a","#ffcf5a"],{sp:1.4}),n.snd("power")},thorn(n,t){let e=n.at(t.u);n.v.burst("streak",e[0],.5,e[2],8,{sp:4,up:[0,.4],z:[.3,.2],c:"#dff0c8",l:.25})},incense(n,t){let e=n.at(t.u),i=t.u;n.v.ring(e[0],e[2],2.1,"#ffcf5a",{s:"rosette",l:t.t+.3,vr:1,from:.8});for(let s=0;s<12;s++){let r=n.v.p("smoke",0,0,0,{fol:()=>n.live(i)&&n.at(i),z:[.14,.5],l:1,w:s*t.t/12,c:tn(["#ffe9b0","#ffffff"]),a:.6,v:[yt(-.3,.3),.9,0]});r&&(r.y=.6)}n.snd("bless")},wild(n,t){let e=n.at(t.u);n.v.p("claws",e[0],e[1]+1.35,e[2],{z:[.3,.9],l:.5,c:"#7fe06a",near:.5}),pi(n,e,"leaf",8,["#7fe06a","#b9f08a"],{sp:1.5,vr:5}),n.v.ring(e[0],e[2],1.8,"#7fe06a"),n.snd("growl")},zoomies(n,t){let e=n.at(t.u);n.v.ring(e[0],e[2],1.5,"#ffe14a",{l:.35}),pi(n,e,"bolt",3,["#ffe14a"],{z:[.3,.2]}),n.zoom(t.u,t.t)},swat(n,t){let e=n.at(t.u);n.v.p("paw",e[0],e[1]+1.15,e[2],{z:[1.1,.7],l:.3,c:"#ffb08a",near:.6,ease:1}),zn(n,e,"#ffb08a",{n:5}),n.say(t.u,"\u63A8\u5012","#ffb08a"),n.toss(t.u,.4),n.snd("swat")},canHit(n,t){let e=n.hx(t.h);zn(n,[e[0],.1,e[2]],"#ffcf5a",{n:8}),n.v.ring(e[0],e[2],1.6,"#ffcf5a"),n.shake(.25),n.snd("can")}},tp={charm:["page","#ffdf7a",.34,4,"#ffd24a"],puff:["cloud","#f9b3cf",.42,2,"#ffd8e6"],note:["note","#ffd24a",.42,0,"#ffe8a0"],inkdrop:["drop","#3a2f6a",.34,6,"#3a2f6a"],spark:["star4","#ffe27a",.5,6,"#fff0b0"],perfume:["bubble","#e6a8f0",.36,2,"#e6a8f0"],heart:["heart","#ff7a9a",.38,0,"#ffb0c8"],soul:["flame","#a66be8",.44,0,"#8f8aff"],spore:["dot","#c8d86a",.34,0,"#c8d86a"],thread:["swirl","#ff3a4a",.4,12,"#ff6a78"],hot:["flame","#ff8a3a",.4,0,"#ffb04a"],bubble:["bubble","#ffffff",.45,1,"#a8e0f6"]},Pa={treat:[null,1],pearl:["#8a5a44",0],ball:["#ffb060",0],buoy:[null,3],anchor:["#9fb4c8",1],wine:[null,0],knife:["#e8f0ff",1],coin:[null,9],bomb:["#c9c3ba",1],page:["#dfe8ff",5],plane:["#cfe0ff",1],tealeaf:["#b9f08a",1],can:[null,7],inkpot:["#33406e",6],acorn:[null,5]};var sf=Math.PI*2,ve=(n,t)=>n+Math.random()*(t-n),yi=(n,t,e)=>n+(t-n)*e,Ke=(n,t=0,e=1)=>n<t?t:n>e?e:n,cc=n=>n[Math.random()*n.length|0],zx=(n,t,e)=>{let i=(t-n)%sf;return i>Math.PI&&(i-=sf),i<-Math.PI&&(i+=sf),n+i*e},Bx=[0,.92,1.03,1.18],Ia=.05,Gx=7,hc={f:()=>-1},fc=class{constructor(t,e,i,s,r){this.A=t,this.key=e,this.id=i,this.star=s,this.team=r,this.def=Rr(i),this.x=this.y=this.z=0,this.yaw=this.yawT=0,this.items=[],this.mo=null,this.seed=Gx++,this.appear=0,this.alpha=1,this.sc=1,this.mode="plan",this.idle=ve(2,9),this.foe=!!this.def.foe,this.spinT=0,this.tossT=0,this.flash=0,this.fc=[1,1,1],this.zoomT=0,this.hurtT=0,this.sqv=0,this.sq=1,this.barA=0,this.ghost=0,this.bob=ve(0,6);let a=Nd(i);a?this.make(a):On(i).then(o=>{this.gone||(this.make(o),this.sq=.6)}).catch(()=>{})}make(t){let e=this.body=this.foe?new $l(t):new Zl(t,{seed:this.seed});this.cat=!this.foe,this.size=this.foe?this.def.big||1:t.size||1,e.u.uOut.value=this.A.w.dpr*1.45,this.A.w.scene.add(e.group),this.A.w.sh.scene.add(e.shadow),this.cat&&(this.rig=e.rig,e.rig.face.open=t.face.open??1),this.top=t.top||(t.hi?t.hi[1]:1),this.tall=t.tall,this.update(0,0,!0)}get scale(){return(this.size||1)*(this.foe?1:Bx[this.star])*this.sc}set(t,e,i){this.x=t,this.y=e,this.z=i,this.mo=null}go(t,e,i,s=.35,r=.7,a="hop"){if(Math.hypot(t-this.x,i-this.z)<.02&&Math.abs(e-this.y)<.02){this.set(t,e,i);return}this.mo={x0:this.x,y0:this.y,z0:this.z,x:t,y:e,z:i,t:0,dur:s,h:r,kind:a}}pose(t,e){this.rig&&(this.rig.pose=t,this.rig.rate=e||12)}act(t,e,i){this.rig?.play(t,e,i)}emote(t,e,i){this.rig?.emote(t,e,i)}punch(t){this.sqv+=t}kill(){this.gone=!0,this.body?.dispose()}update(t,e,i){let s=this.A;if(this.mo){let f=this.mo;f.t+=e/f.dur;let u=Ke(f.t),d=f.kind==="walk"?u:u*u*(3-2*u);this.x=yi(f.x0,f.x,d),this.z=yi(f.z0,f.z,d),this.y=yi(f.y0,f.y,d)+Math.sin(u*Math.PI)*f.h,u>=1&&(this.mo=null,f.h>.3&&(this.punch(-3.4),f.h>.5&&s.dust(this.x,this.z,3)),f.end?.())}if(!this.body)return;let r=this.body;this.yaw=i?this.yawT:zx(this.yaw,this.yawT,1-Math.exp(-e*11));for(let f=Math.min(e,.25);f>0;f-=.016){let u=Math.min(f,.016);this.sqv+=((1-this.sq)*190-this.sqv*15)*u,this.sq=Ke(this.sq+this.sqv*u,.45,1.6)}this.appear<1&&(this.appear=Math.min(1,this.appear+e*4.5));let a=0,o=this.yaw,l=0;if(this.tossT>0){this.tossT-=e;let f=1-Ke(this.tossT/this.tossD);a=Math.sin(f*Math.PI)*.9,l=-Math.sin(f*Math.PI)*.7}this.spinT>0&&(this.spinT-=e,o+=t*22),this.flash>0&&(this.flash=Math.max(0,this.flash-e*6.5)),this.hurtT>0&&(this.hurtT-=e);let c=r.u;c.uFlash.value.set(...this.fc,this.flash*.75);let h=this.scale*(.25+.75*this.appear);if(r.visible=this.alpha>.02,c.uFade.value=this.alpha>=.99?1:this.alpha,c.uGhost.value+=(this.ghost-c.uGhost.value)*Math.min(1,e*10),this.cat)r.pos.set(this.x,this.y,this.z),r.yaw=o,r.tilt=l,r.lift=a,r.sq=this.sq,r.scale=h,r.update(t,e,i);else{let f=this.def.fish?1:0,u=this.mode==="fight"?1:.5;r.pos.set(this.x,this.y+a+(this.id==="laser"?.12+Math.sin(t*6+this.bob)*.06:Math.abs(Math.sin(t*(this.walk?9:2.6)+this.bob))*(this.walk?.12:.03)*u),this.z),r.rot.set(l+(this.lunge||0)*.35,o+(f?Math.sin(t*5+this.bob)*.12:0),f?Math.sin(t*4+this.bob)*.1:Math.sin(t*3+this.bob)*.02),r.sq=this.sq*(1+Math.sin(t*5+this.bob)*.02),r.scale=h,r.update(),this.lunge>0&&(this.lunge=Math.max(0,this.lunge-e*5),r.pos.x+=Math.sin(o)*this.lunge*.3,r.pos.z+=Math.cos(o)*this.lunge*.3,r.update())}if(this.cat&&c.uOut&&(c.uOut.value=s.w.dpr*(this.hot?2.6:1.45)),c.uLine){let f=this.hot?1:0;c.uLine.value.w+=(f-c.uLine.value.w)*Math.min(1,e*14),f&&c.uLine.value.set(1,.86,.35,c.uLine.value.w)}}},uc=class{static slot=sc;constructor(t,e,i,s){this.w=t,this.v=e,this.snd_=i,this.voice_=s,this.m=new Map,this.props=[],this.pr=[],this.t=0,this.speed=1,this.b=null,this.acc=0,this.dn=new Map,this.nums=!0,this.ptr=null,this.sel=null,this.held=null;for(let r of["box","boxc","gate","buoy","shoot","can","crown",...Object.keys(Pa)])e.pool(r,On)}at(t){let e=this.bu?.[t];return e?[e.x,e.y,e.z]:[0,0,0]}live(t){return!!this.b?.units[t]?.alive}hx(t){let e=$n(t);return[e[0],0,e[1]]}shake(t){this.calm||(this.w.shake=Math.min(1.1,Math.max(this.w.shake,t*.8)))}snd(t,e){this.snd_?.(t,e)}say(t,e,i,s=1){let r=this.at(t);this.v.text(r[0],r[1]+1.35,r[2],e,i,{l:1,k:.95*s,vx:0,up:30})}vo(t,e="m",i={}){if(!t?.cat||t.gone)return 0;let s=this.voice_?.(t.id,e,{x:Ke(t.x/7,-.5,.5),p:t.team===0,...i,v:(i.v??1)*(t.team===1&&this.b?.6:1)})||0;return s&&i.face!==0&&t.emote(i.face??1,1,Math.min(1.4,s)),s}poke(t){if(t.pokes=this.t-(t.pokeT??-9)<1.5?t.pokes+1:1,t.pokeT=this.t,t.nap=0,t.pokes>=5){t.pokes=0,this.vo(t,"hi",{face:5}),t.act("swipe",.5),this.v.p("anger",t.x+.28,t.y+1.1*t.scale,t.z,{z:[.2,.42],l:.9,c:"#ff5a4a",near:.5});return}this.vo(t,["m","tr","c","m"][t.pokes-1])}pet(t){if(this.petting&&this.petting!==t&&this.petting.rig){let e=this.petting;e.rig.face.mode=0,e.pose(e.bench?"loaf":"sit",6)}this.petting=t,t&&(t.nap=t.kn=0,t.petT=0,t.pose("knead",7))}act(t,e,i){let s=this.bu?.[t];s&&(e==="spin"?s.spinT=i:s.act(e,i))}toss(t,e){let i=this.bu?.[t];i&&(i.tossT=i.tossD=Math.max(.35,e))}zoom(t,e){let i=this.bu?.[t];i&&(i.zoomT=e)}dust(t,e,i=4){this.v.burst("smoke",t,.1,e,i,{sp:1.1,up:[.1,.4],z:[.16,.38],l:.4,c:"#efe3d2",a:.7,d:3,vr:1})}prop(t,e,i,s,r={}){this.props.push({id:t,x:e,z:i,dur:s,t:-(r.w||0),s:r.s||1,y:r.y||0,drop:r.drop||0,grow:r.grow,spin:r.spin||0,u:r.u,r:r.r||0,flip:r.flip})}sync(t,e={}){let i=new Set;for(let s of t){i.add(s.key);let r=this.m.get(s.key),[a,o,l]=s.team===1?[...$n(pn(s.pos,1)),Ia].map((h,f,u)=>[u[0],Ia,u[1]][f]):sc(s.pos),c=s.team===0&&s.pos>=24;r&&r.id!==s.id&&(r.kill(),this.m.delete(s.key),r=null),r?r!==this.held&&(r.out?(r.out=!1,r.alpha=1,r.appear=0,r.set(a,o,l),r.punch(5),this.dust(a,l,4)):(!r.mo||r.mo.x!==a||r.mo.z!==l)&&r.go(a,o,l,e.back?.55:.3,e.back?1:.55)):(r=new fc(this,s.key,s.id,s.star,s.team),this.m.set(s.key,r),r.yaw=r.yawT=0,e.quiet?(r.set(a,o,l),r.appear=1):(r.set(a,o+2.4,l),r.go(a,o,l,.34,0,"hop"),r.mo.end=()=>{r.punch(-5),this.dust(a,l,5)})),r.star!==s.star&&(r.star=s.star),r.items=s.items||[],r.pos=s.pos,r.sc=c?.84:1,r.mode="plan",r.bench=c,r.spinT=r.tossT=r.zoomT=0,r.ghost=0,r.alpha=1,r.yawT=0,r.walk=!1,r!==this.held&&r.pose(c?"loaf":"sit",9),r.rig&&(r.rig.face.mode=0,r.rig.face.mouth=0),r.body&&(r.body.u.uGold.value=0,r.body.u.uTint.value.w=0)}for(let[s,r]of this.m)if(!i.has(s)){if(r.fly)continue;!e.quiet&&!r.out&&(this.dust(r.x,r.z,6),this.v.burst("star4",r.x,r.y+.5,r.z,5,{sp:2,z:[.24,.04],c:"#fff0c0",l:.4})),r.kill(),this.m.delete(s)}}merge(t){let e=this.m.get("m"+t.keep);for(let i of t.from){let s=this.m.get("m"+i.uid);!s||!e||(s.fly=!0,s.pose("air"),s.go(e.x,e.y,e.z,.34,1.3),s.mo.end=()=>{s.fly=!1,s.kill(),this.m.delete(s.key)})}e&&setTimeout(()=>this.starUp(e,t.star),330)}starUp(t,e){if(t.gone)return;t.star=e,t.punch(9),t.act("cast",.8),t.emote(1,3,1);let i=e===3?"#ffcf3a":"#dfe9f5";if(this.v.ring(t.x,t.z,2.6,i,{s:"rosette",l:.9,vr:2,y:t.y+.08}),this.v.ring(t.x,t.z,2,i,{y:t.y+.08}),this.v.burst("paw",t.x,t.y+.6,t.z,e===3?16:9,{sp:3,up:[.6,1.7],z:[.36,.14],cs:[i,"#ffffff","#ffb0a0"],g:5,l:.9}),this.v.p("rays",t.x,t.y+.7,t.z,{z:[1,e===3?4:2.6],l:.7,c:i,add:1,vr:1}),e===3){this.shake(.6);for(let s=0;s<3;s++)setTimeout(()=>this.v.burst("star4",t.x+ve(-1,1),t.y+1.6,t.z+ve(-.5,.5),12,{sp:3,up:[-.5,1.2],z:[.3,.03],cs:["#ffcf3a","#ff7a5a","#8fe0b0"],add:.7,l:.7}),150*s)}this.snd(e===3?"star3":"star2"),setTimeout(()=>this.vo(t,"ok"),e===3?260:120)}pick(t,e,i=40){let s=null,r=i;for(let a of this.m.values()){if(!a.body||a.out||a.fly||a.alpha<.5)continue;let[o,l]=this.w.toScreen(a.x,a.y+.55*a.scale,a.z),c=Math.hypot(o-t,(l-e)*.85);c<r&&(r=c,s=a)}return s}grab(t,e,i){this.held=t,t.pose("lift",16),t.mo=null,t.hot=!0,t.emote(0,1,.5),this.drag(e,i)}drag(t,e){let i=this.held;if(!i)return;let[s,r]=this.w.ray(t,e,.9),a=.5;return i.rig&&(i.rig.sway=Ke(1+Math.abs(s-i.x)*6,1,3.5)),i.x=yi(i.x,s,a),i.z=yi(i.z,r+.15,a),i.y=yi(i.y,.62,.4),this.slotAt(t,e)}slotAt(t,e){let i=-1,s=.8,[r,a]=this.w.ray(t,e,.35),[o,l]=this.w.ray(t,e,$h+.35);for(let c=0;c<33;c++){let[h,,f]=sc(c),u=c<24?Math.hypot(r-h,a-f):Math.hypot((o-h)*1.3,(l-f)*.8);u<s&&(s=u,i=c)}return i}release(){let t=this.held;return this.held=null,t&&(t.hot=!1),t}glow(t,e){let i=this.w;if(i.lights(!0),!this.held){if(this.range)for(let s of this.range)i.light(s,[1,.85,.35],.42);return}for(let s=0;s<24;s++)i.light(pn(s,0),e?[.9,.35,.25]:[.45,.95,.7],.3);t>=0&&t<24&&i.light(pn(t,0),[1,.85,.3],1)}select(t){if(this.sel&&this.sel!==t&&(this.sel.hot=!1),this.sel=t,this.range=null,t&&!t.gone&&(t.hot=!0,!t.bench&&t.def.r&&t.pos<24&&!this.b)){let e=pn(t.pos,t.team);this.range=[];for(let i=0;i<48;i++)i!==e&&ye(i,e)<=t.def.r&&this.range.push(i)}this.glow(-1)}fight(t,e,i,s){this.b=t,this.w.dim=.35,this.acc=-.55,this.onEnd=s,this.ended=0,this.bu=[],this.select(null),t.units.forEach((r,a)=>{let o=r.team===0?"m"+r.uid:"f"+i.indexOf(r.uid),l=this.m.get(o);if(!l){l=new fc(this,"x"+a,r.id,r.star,r.team);let[c,h]=$n(r.hex);l.set(c,Ia,h),this.m.set("x"+a,l)}this.bu[a]=l,l.mode="fight",l.yawT=r.team===0?Math.PI:0,l.pose(this.b.units[a].def.h==="ambush"?"crouch":"stand",10),l.barA=0,l.shown=1});{let r=this.bu.filter(l=>l.cat),a=r.filter(l=>l.team===0),o=r.filter(l=>l.team===1);setTimeout(()=>{this.b===t&&a.length&&this.vo(cc(a),"gr",{v:.7,face:5})},250),setTimeout(()=>{this.b===t&&o.length&&this.vo(cc(o),"yo",{v:.8,face:5})},720)}for(let r of this.m.values())!this.bu.includes(r)&&!r.bench&&(r.stay=!0)}ev(t){let e=this,i=this.b,s=this.bu[t.u],r=i.units[t.u];switch(t.k){case"mv":{let[a,o]=$n(t.to);s.go(a,Ia,o,t.dur,0,"walk"),s.yawT=Math.atan2(a-s.x,o-s.z);break}case"jump":{let[a,o]=$n(t.to);s.go(a,Ia,o,t.dur,t.h,"hop"),t.push||(s.yawT=Math.atan2(a-s.x,o-s.z+1e-4),t.h>.8&&this.snd("jump"));break}case"atk":{let a=this.bu[t.t];s.yawT=Math.atan2(a.x-s.x,a.z-s.z),s.side=!s.side,s.cat?t.m?s.act(Math.random()<.14?"bite":"swipe",t.dur,s.side):s.act("toss",t.dur,s.side):s.lunge=1;break}case"dmg":{if(t.im){Math.random()<.4&&this.say(t.u,"\u514D\u75AB","#ffe9a0",.7);break}if(t.a<1)break;if(t.dot||(s.flash=Math.min(1,s.flash+.5),s.fc=t.ty==="m"?[.75,.85,1]:[1,.95,.88],s.hurtT<=0&&t.a>r.mhp*.05&&(s.act("hit",.22),s.emote(2,2,.25),s.hurtT=.35,s.punch(-1.6),t.a>r.mhp*.16&&this.vo(s,"ow",{f:1,gap:.55,face:0}))),t.atk){let l=t.crit?"#ffcf3a":"#ffffff",c=this.at(t.u);this.v.p(t.crit?"pow":"claws",c[0]+ve(-.12,.12),c[1]+.55,c[2],{z:t.crit?[.5,1.1]:[.35,.72],l:.15,c:l,near:.5,r:ve(-.8,.8),fi:.01}),this.snd(t.crit?"crit":"hit"),t.crit&&Math.random()<.3&&this.vo(this.bu[t.src],"hi",{f:1,gap:1.1,v:.8,face:5})}let a=t.u,o=this.dn.get(a)||{p:0,m:0,t:0,c:0,T:0};o[t.ty]+=t.a,t.crit&&(o.c=1),o.T||(o.T=this.t),this.dn.set(a,o);break}case"heal":{if(t.a>r.mhp*.04){let a=this.at(t.u);for(let o=0;o<(t.q?1:4);o++)this.v.p("plus",a[0]+ve(-.35,.35),a[1]+ve(.3,.9),a[2],{z:[.2,.12],l:.7,c:"#8fe07a",v:[0,.9,0],near:.4});!t.q&&t.a>40&&this.v.text(a[0],a[1]+1.1,a[2],"+"+Math.round(t.a),"#9bea85",{k:.72})}break}case"shd":{let a=this.at(t.u);this.v.p("hexa",a[0],a[1]+.55,a[2],{z:[.7,1.7],l:.4,c:"#dff0ff",a:.55,near:.3});break}case"miss":Math.random()<.6&&this.say(t.u,"\u9583\u904E","#dfe9f5",.7);break;case"coin":{let a=this.at(t.u);this.v.p("fish",a[0],a[1]+1,a[2],{z:[.3,.6],l:.9,c:"#ffcf3a",v:[0,1,0],near:.5}),this.say(t.u,"+1","#ffcf3a",.9),this.snd("fish"),this.onCoin?.(r.team);break}case"cast":{let a=this.bu[t.t];if(a&&a!==s&&(s.yawT=Math.atan2(a.x-s.x,a.z-s.z)),s.cat){let l=["yowl","watch"].includes(r.def.h);s.act(l?"yowl":"cast",.6),s.emote(l?4:5,1,.55)}else s.lunge=1;(r.def.c>=4&&!r.def.foe||r.star===3)&&(this.w.dip=.75);let o=this.at(t.u);this.v.p("glow",o[0],o[1]+.6,o[2],{z:[.6,1.9],l:.35,c:"#8fc8ff",add:1,a:.8});{let l=this.vo(s,"c",{f:1,face:0});l&&s.emote(["yowl","watch"].includes(r.def.h)?4:5,1,Ke(l,.55,1.3))}break}case"proj":this.launch(t);break;case"die":this.boxed(t.u,t.src);break;case"fx":Qd[t.n]?.(this,t);break;case"end":this.finish(t.win);break}}launch(t){let e=this.bu[t.from],i=t.to!==void 0?this.bu[t.to]:null,s=t.hx!==void 0?$n(t.hx):null,r={p:t.p,t:0,dur:t.dur,arc:t.arc||0,sz:t.sz||1,end:()=>i?[i.x,i.y+.5,i.z]:[s[0],.15,s[1]],tr:0,r:ve(0,6)};r.a=t.drop?[s[0]+ve(-.5,.5),6,s[1]-1.2]:[e.x,e.y+.62*e.scale,e.z],t.drop&&(r.arc=0);let a=tp[t.p];if(a){let o=this.v.p(a[0],0,0,0,{z:a[2]*r.sz,l:t.dur+.02,c:a[1],vr:a[3],fi:.02,fo:.02,near:.3,fol:()=>r.pos,add:a[0]==="flame"||a[0]==="star4"?.5:0});r.sp=a}r.pos=[...r.a],this.pr.push(r),this.snd(a?"shoot2":"shoot")}boxed(t,e){let i=this.bu[t],s=this.b.units[t],r=i.scale;if(this.dn.delete(t),i.pose("dizzy",20),i.emote(3,2,3),i.ghost=0,this.vo(i,"ko",{f:1,p:1,gap:.25,face:0}),i.foe){this.dust(i.x,i.z,9),this.v.burst(["star4","smoke"],i.x,.5,i.z,12,{sp:3,z:[.3,.1],cs:["#fff0c0","#cfc8be"],l:.5}),i.out=!0,i.alpha=0,this.snd("poof");return}this.props.push({id:"boxc",x:i.x,z:i.z,t:0,dur:1.15,s:1.18*r,y:0,drop:3,r:ve(-.3,.3),spin:0,flip:1,hit:()=>{i.alpha=0,i.out=!0,this.dust(i.x,i.z,8),this.snd("box"),this.say(t,"\u88DD\u7BB1",s.team===0?"#ff9a8a":"#ffe08a",.85),s.def.c>=4&&this.shake(.4)}}),i.punch(-4)}party(t){this.pt=t,this.pk=0;for(let e of this.m.values())e.rig&&e.team===0&&!e.out&&(e.nap=0,e.idle=9,e.yawT=0,e.pose("cheer",12),e.rig.face.mode=1)}fireworks(t){if(!(this.pt>0)||(this.pt-=t,this.pk-=t,this.pk>0))return;this.pk=ve(.14,.32);let e=this.v,i=ve(-3.3,3.3),s=ve(1.6,3),r=ve(-3.4,1.6),a=cc(["#ff5a4a","#ffd24a","#5fd08a","#6fb8ff","#ff8ac0"]);e.p("glow",i,s,r,{z:[.5,2.8],l:.3,c:a,add:1,near:.5,fi:.01}),e.burst("star4",i,s,r,18,{sp:4.2,up:[-.9,1],z:[.36,.04],cs:[a,"#fff6d0"],l:.95,add:.7,d:2.2,g:1.4,near:.5}),e.burst(["petal","paw"],i,s,r,7,{sp:2,up:[-.2,1.2],cs:[a,"#ffffff","#ffd24a"],g:2.2,l:1.9,d:1.4,z:[.24,.18],near:.5}),this.snd("firework")}finish(t){this.ended=.001,this.w.dim=.8;for(let[e,i]of this.bu.entries()){let s=this.b.units[e];s.alive&&(i.yawT=0,i.ghost=0,i.spinT=0,s.team===t?(i.pose("cheer",12),i.emote(1,3,9)):i.pose("sit"))}this.onWin?.(t)}frame(t,e){this.t+=t;let i=this.v,s=this.w,r=this.b;i.h=s.h,i.begin();let a=t*(r?this.speed:1);if(r&&r.win===null){this.acc+=a;let c=0;for(;this.acc>=Ri&&r.win===null&&c++<12;){this.acc-=Ri,r.step();let h=r.ev;r.ev=[];for(let f of h)this.ev(f)}}else if(r&&this.ended){let c=r.ev;r.ev=[];for(let h of c)h.k;if(this.ended+=t,this.ended>1.7){let h=this.onEnd;this.onEnd=null,this.ended=0,h?.(r)}}let o=r?a:t;for(let c of this.m.values()){let h=r?this.bu.indexOf(c):-1;h>=0?this.mood(c,r.units[h],o):this.rest(c,t),c.update(this.t,o)}let l=0;for(let c of this.pr){c.t+=a/c.dur;let h=Ke(c.t),f=c.end(),u=yi(c.a[0],f[0],h),d=yi(c.a[2],f[2],h),m=yi(c.a[1],f[1],h)+Math.sin(h*Math.PI)*c.arc,v=c.pos,p=u-v[0],g=m-v[1],x=d-v[2];if(c.pos=[u,m,d],c.t>=1)continue;this.pr[l++]=c;let A=Pa[c.p]||(c.sp?null:Pa.treat);if(A){let E=A[1];La.set(E===1?-Math.atan2(g,Math.hypot(p,x)):this.t*E*3+c.r,E===3?this.t*8:Math.atan2(p,x),E>1?this.t*E:0,"YXZ"),Lr.compose(af.set(u,m,d),rf.setFromEuler(La),of.setScalar(c.sz*1.15)),i.put(Pa[c.p]?c.p:"treat",Lr)}let S=c.sp?c.sp[4]:A?.[0];c.tr+=a,S&&c.tr>.028&&(c.tr=0,i.p("dot",u,m,d,{z:[.2*c.sz,.03],l:.28,c:S,a:.75,add:c.sp?.5:.1}))}this.pr.length=l,l=0;for(let c of this.props){if(c.t+=a,c.t>=c.dur){c.flip&&this.dust(c.x,c.z,5);continue}if(this.props[l++]=c,c.t<0)continue;if(c.u!==void 0&&this.bu?.[c.u]){let v=this.bu[c.u];c.id!=="gate"&&(c.x=v.x,c.z=v.z),c.id==="gate"&&!this.live(c.u)&&(c.t=Math.max(c.t,c.dur-.15))}let h=c.t/c.dur,f=.2,u=c.y,d=c.s,m=1;if(c.drop){let v=Ke(c.t/f);u+=(1-v*v)*c.drop,v>=1&&!c.done&&(c.done=1,c.hit?.()),v>=1&&(m=1-Math.exp(-(c.t-f)*9)*Math.cos((c.t-f)*26)*.28)}if(c.grow){let v=Ke(c.t/.12),p=Ke((c.dur-c.t)/.2);d*=Math.min(v*1.1,1)*p,m=1+(1-v)*.5}else h>.86&&(d*=Ke((1-h)/.14));La.set(0,c.r+c.spin*c.t,0,"YXZ"),Lr.compose(af.set(c.x,u+.02,c.z),rf.setFromEuler(La),of.set(d/Math.sqrt(m),d*m,d/Math.sqrt(m))),i.put(c.id,Lr)}if(this.props.length=l,this.nums)for(let[c,h]of this.dn){if(this.t-h.T<.13)continue;this.dn.delete(c);let f=this.bu?.[c];if(!f)continue;let u=0;for(let[d,m]of[["p","#ffc08a"],["m","#9ad0ff"],["t","#ffffff"]]){let v=Math.round(h[d]);if(v<4)continue;let p=Ke(.72+v/900,.72,1.35);i.text(f.x,f.y+.95*f.scale,f.z,v,h.c&&d==="p"?"#ffdf4a":m,{k:p*(h.c?1.25:1),vx:(d==="m"?20:d==="t"?0:-20)+ve(-8,8),up:40+u++*6})}}else this.dn.clear();this.fireworks(t),this.bars(e),i.end(o,e)}mood(t,e,i){if(!e.alive){t.barA=Math.max(0,t.barA-i*6);return}t.barA=Math.min(1,t.barA+i*3),t.hpv=t.hpv===void 0?1:t.hpv;let s=e.flag,r=this.v;if(t.ghost=s&$i.unt?.75:0,t.body){let l=t.body.u.uTint.value;s&$i.unt?l.set(.85,.92,1,0):s&$i.inv?l.set(1.2,1,.5,.6):s&$i.blind?l.set(.45,.4,.7,.55):e.fx.some(c=>c.k==="dot")?l.set(1.15,.8,.6,.4):e.fx.some(c=>c.k==="slow"&&c.v>=25)?l.set(.65,.85,1.15,.45):l.w=0}if(this.ended)return;t.walk=e.moveT>0,t.zoomT>0&&(t.zoomT-=i,Math.random()<i*16&&r.p("streak",t.x+ve(-.3,.3),ve(.2,.8),t.z+ve(-.3,.3),{z:[.5,.8],l:.2,c:"#ffe14a",r:t.yaw+1.57,add:.4})),t.tk=(t.tk||0)+i;let a=t.tk>.42;if(a&&(t.tk=0),!t.rig){s&($i.stun|$i.charm)&&a&&r.p("star4",t.x+ve(-.3,.3),t.y+1.1*t.scale,t.z,{z:[.26,.1],l:.5,c:"#ffe14a"});return}let o=t.rig;if(o.stride=1,s&$i.sleep)t.pose("sleep",10),o.face.mode=4,a&&r.p("zed",t.x+.3,t.y+.9,t.z,{z:[.12,.34],l:1,c:"#cfe0ff",v:[.3,.6,0],near:.4});else if(s&$i.charm)t.pose("sit",10),o.face.mode=6,a&&r.p("heart",t.x+ve(-.3,.3),t.y+1.1,t.z,{z:[.12,.3],l:.8,c:"#ff8ab0",v:[0,.6,0],near:.4});else if(s&$i.stun&&t.tossT<=0&&!t.mo){if(t.pose("dizzy",14),o.face.mode=3,a)for(let l=0;l<2;l++){let c=this.t*5+l*3.1;r.p("star4",t.x+Math.cos(c)*.34,t.y+1.15*t.scale,t.z+Math.sin(c)*.2,{z:[.24,.16],l:.45,c:"#ffe14a",near:.4,v:[-Math.sin(c)*1.2,0,Math.cos(c)*.7]})}}else o.face.mode=e.hp/e.mhp<.25?5:0,t.mo?.kind==="walk"?(t.pose(e.ms>1.3?"run":"walk",16),o.wp+=i*(e.ms>1.3?3.4:2.9)):t.mo?t.pose("air",22):e.busy>.3&&e.castF===null&&e.id==="keshui"?t.pose("sleep"):t.pose(e.def.h==="hiss"&&e.fx.some(l=>l.id==="gate")?"hiss":"stand",14),s&$i.sil&&a&&r.p("sweat",t.x+.3,t.y+1,t.z,{z:[.2,.2],l:.4,c:"#8f8ad0"}),e.taunt>=0&&a&&r.p("anger",t.x+.25,t.y+1.15,t.z,{z:[.24,.3],l:.4,c:"#ff5a4a",near:.4});e.sh>5&&a&&r.p("hexa",t.x,t.y+.55,t.z,{z:[1.25,1.35],l:.5,c:"#e6f2ff",a:.22,near:.2,fi:.4})}rest(t,e){if(!t.rig||this.b&&!t.bench)return;let i=t.rig;if(t===this.held){i.face.mode=0;return}if(t===this.petting){i.face.mode=1,t.petT-=e,t.petT<0&&(t.petT=.34,this.v.p("heart",t.x+ve(-.35,.35),t.y+1*t.scale,t.z,{z:[.1,.27],l:1,c:cc(["#ff8ab0","#ffb0c8","#ff6a90"]),v:[ve(-.2,.2),.7,0],near:.4}));let h=Math.min(1,e*6);i.headYaw=yi(i.headYaw,Math.sin(this.t*2.4)*16,h),i.headPitch=yi(i.headPitch,-14,h);return}if(t.idle-=e,t.idle<0){t.idle=ve(5,15);let h=Math.random();t.bench?h<.5?t.nap=ve(4,9):h<.7&&t.emote(4,1,.9):h<.4?t.act("lick",2.2):h<.55?t.act("stretch",1.4):h<.75?(t.act("yowl",.8),t.emote(1,1,.8),(this.home||Math.random()<.5)&&this.vo(t,Math.random()<.6?"m":"tr",{v:.34,gap:8})):h<.9&&(t.pose("knead",8),t.kn=2.6)}t.kn>0&&(t.kn-=e,t.kn<=0&&t.pose("sit",9)),t.nap>0&&(t.nap-=e,t.pose("sleep",5),i.face.mode=4,Math.random()<e*.9&&this.v.p("zed",t.x+.2,t.y+.7,t.z,{z:[.1,.26],l:1.3,c:"#ffffff",v:[.2,.4,0],near:.4}),t.nap<=0&&(t.pose("loaf",6),i.face.mode=0));let s=0,r=t.bench?-14:-19,a=0,o=.1;if(this.ptr&&this.t-this.ptr.t<2.6&&!(t.nap>0)){let h=this.ptr.x-t.x,f=this.ptr.z-t.z,u=Math.hypot(h,f);s=Ke(h*15,-38,38),r=Ke(-19+(f>0?f*5:f*3),-32,6),a=Ke(h*.6,-1,1),o=Ke(-f*.35,-.9,.9)}let l=Math.min(1,e*7);i.headYaw=yi(i.headYaw,s,l),i.headPitch=yi(i.headPitch,r,l);let c=t.body.u.uLook.value;c.x=yi(c.x,a,l*1.6),c.y=yi(c.y,o,l*1.6),t.star===3&&Math.random()<e*2.2&&this.v.p("star4",t.x+ve(-.4,.4),t.y+ve(.3,1.1),t.z+.2,{z:[.16,.02],l:.7,c:"#ffe08a",add:.6,v:[0,.3,0]})}look(t,e){let[i,s]=this.w.ray(t,e,.5);this.ptr={x:i,z:s,t:this.t}}bars(t){if(this.home||this.pt>0)return;let e=this.v,i=t*Ke((this.w.hexPx||55)/62,.58,1.25);for(let s of this.m.values()){if(!s.body||s.out||s.fly)continue;let r=this.b?this.bu.indexOf(s):-1,a=r>=0?this.b.units[r]:null,o=s.scale,l=s.y+(s.foe?(s.top||1)+.3:(s.tall||1.2)-(s.bench&&!this.b?.16:0)+.13)*o,c=a&&s.mode==="fight"&&s.barA>0;if(!(s.appear<.6)&&!(this.b&&!a&&!s.bench)){if(c){if(!(a.flag&$i.unt)){e.bar(s.x,l,s.z,i*(s.def.big>1.2?1.35:1),Ke(a.hp/a.mhp),a.sh/a.mhp,a.def.foe&&a.mmx>900?0:Ke(a.mana/a.mmx),s.foe?0:s.star,s.def.fish?2:s.team,300/a.mhp,1,s.barA);let h=s.items.length;s.items.forEach((f,u)=>e.icon(s.x,s.y+.02,s.z+.3,(u-(h-1)/2)*15*i,-2*i,hc.f(f),7.4*i,s.barA)),a.crown&&(Lr.compose(af.set(s.x,l+.1+Math.sin(this.t*3)*.03,s.z),rf.setFromEuler(La.set(0,this.t,0)),of.setScalar(1)),e.put("crown",Lr))}}else if(!s.foe&&!this.b){e.bar(s.x,l,s.z,i*1.02,1,0,0,s.star,s.team,1,1,0);let h=s.items.length;s.items.forEach((f,u)=>e.icon(s.x,s.y+.02,s.z+.35,(u-(h-1)/2)*17*i,-3*i,hc.f(f),8.4*i,1))}}}}endFight(){this.pt=0,this.b=null,this.w.dim=1,this.bu=null,this.pr.length=0,this.props.length=0,this.dn.clear();for(let[t,e]of[...this.m])t[0]==="x"&&(e.kill(),this.m.delete(t));for(let t of this.m.values())t.hpv=void 0,t.stay=!1,t.rig&&(t.rig.acts.length=0,t.rig.face.hold=0)}},Lr=new Jt,rf=new Ze,La=new si,af=new U,of=new U;var ge=(n,t=document)=>t.querySelector(n),M=(n,t={},...e)=>{let[i,...s]=n.split("."),r=document.createElement(i||"div");s.length&&(r.className=s.join(" "));for(let a in t){let o=t[a];if(!(o==null||o===!1))if(a.startsWith("on"))r.addEventListener(a.slice(2),o);else if(a==="html")r.innerHTML=o;else if(a==="style"&&typeof o=="object")for(let l in o)l.startsWith("--")?r.style.setProperty(l,o[l]):r.style[l]=o[l];else a==="class"?r.className+=(r.className?" ":"")+o:r.setAttribute(a,o===!0?"":o)}for(let a of e.flat(3))a!=null&&a!==!1&&r.append(a.nodeType?a:document.createTextNode(a));return r},Se=(n,...t)=>(n.replaceChildren(...t.flat(3).filter(e=>e!=null&&e!==!1).map(e=>e.nodeType?e:document.createTextNode(e))),n),Qn=(n,t,e)=>`<circle cx="${n}" cy="${t}" r="${e}"/>`,Dr={night:'<path d="M9 2h6v2H9zM12 4.500c4.300 0 7.500 2.800 7.500 6.500s-3.200 6.500-7.500 6.500S4.500 14.700 4.500 11 7.700 4.500 12 4.500zM9 18h6v2H9zM11 20.500h2V23h-2z"/>',temple:'<path d="M12 1.500l2 2.800c3 .9 6 .9 9 0-.8 3-2.800 5-5 5.200V11H6V9.500C3.800 9.300 1.800 7.300 1 4.300c3 .9 6 .9 9 0zM5.500 12.500H8V20H5.500zM16 12.500h2.500V20H16zM10.800 12.500h2.400V20h-2.400zM3.500 20.500h17V23h-17z"/>',harbor:'<path d="M12 1.500a3.200 3.200 0 0 1 1.300 6.100V9H17v2.300h-3.700v8c2.400-.5 4.200-2.100 4.800-4.400l-1.900.7 3.100-4.500 2.900 4.600-1.800-.6C19.600 19.300 16.200 22.500 12 22.500S4.400 19.300 3.600 15.100l-1.800.6 2.900-4.600 3.100 4.500-1.900-.7c.6 2.300 2.400 3.900 4.800 4.400v-8H7V9h3.700V7.600A3.200 3.200 0 0 1 12 1.500zm0 2.100a1.100 1.100 0 1 0 0 2.200 1.100 1.100 0 0 0 0-2.200z"/>',mansion:'<path d="M1.500 6.500L7 10.500l5-7.500 5 7.500 5.500-4L20 17.500H4zM4 19h16v3H4z"/>',village:Qn(12,6.2,4)+Qn(17.8,10.4,4)+Qn(15.6,17.2,4)+Qn(8.4,17.2,4)+Qn(6.2,10.4,4)+'<circle cx="12" cy="12.200" r="2.600" fill="var(--k,#000)" stroke="none"/>',books:'<path d="M12 5.500C9.800 3.700 5.700 3.200 1.500 3.700v15c4.200-.5 8.300 0 10.500 1.900 2.200-1.900 6.300-2.400 10.500-1.900v-15C18.300 3.200 14.200 3.700 12 5.500zm-1.200 11.800c-2-.9-4.300-1.300-6.800-1.200V6c2.800-.1 5.200.4 6.800 1.500zm2.400 0V7.500C14.800 6.400 17.200 5.900 20 6v10.100c-2.500-.1-4.800.3-6.800 1.200z"/>',wild:'<path d="M.5 21L8.500 5.500l4.300 7.700L15.500 9l8 12zM8.500 10.200l-2.300 4.500 2.300-1.200 2 1.400z"/>',hiss:'<path d="M3.500 2l4.500 3.500h8L20.500 2v10.500c0 5-3.700 8.300-8.500 10.300-4.800-2-8.500-5.300-8.500-10.300zM8.600 9.800a1.700 1.700 0 1 0 .01 0zM15.400 9.800a1.700 1.700 0 1 0 .01 0zM9 15.500l1.500 3 1.500-3 1.500 3 1.500-3z"/>',glutton:'<path d="M1.500 11h21c0 5-2.800 8.300-6 9.500V23h-9v-2.500C4.300 19.300 1.500 16 1.500 11zM7.500 2c1.800 2.300-1.200 4 .8 7H6c-1.800-2.800 1.200-4.700 1.500-7zM12.500 1c1.800 2.600-1.200 4.800.8 8H11c-1.800-3 1.200-5.300 1.500-8zM17.500 2c1.800 2.300-1.200 4 .8 7H16c-1.800-2.800 1.200-4.700 1.500-7z"/>',zoom:'<path d="M14.500.5L3.500 14h6.300L7.500 23.500 20.500 9.200h-7z"/>',ambush:'<path d="M4.500 3h15L23 8v13H1V8zM6 11.500v5h4.500v-5zM13.500 11.500v5H18v-5zM6.200 5l-1.500 2h14.600l-1.500-2z"/>',watch:'<path d="M12 4.500c5.200 0 9.200 3.800 11.300 7.500-2.100 3.700-6.100 7.500-11.300 7.500S2.800 15.700.7 12C2.800 8.300 6.800 4.500 12 4.500zm0 2.700a4.800 4.800 0 1 0 0 9.600 4.800 4.800 0 0 0 0-9.600zm0 2.500a2.300 2.300 0 1 1 0 4.600 2.300 2.300 0 0 1 0-4.600z"/>',yowl:'<path d="M2 8.500v7h4.500l6.500 5.500V3L6.500 8.500zM15.300 7.500c3.200 2 3.200 7 0 9l-1.200-1.900c1.700-1.200 1.700-4 0-5.200zM18.300 4c5.300 3.600 5.300 12.400 0 16l-1.400-2c3.700-2.700 3.700-9.300 0-12z"/>',knead:'<ellipse cx="12" cy="16.300" rx="6.200" ry="5.200"/>'+Qn(4.3,10.8,2.7)+Qn(9,6,2.9)+Qn(15,6,2.9)+Qn(19.7,10.8,2.7),swat:'<path d="M12.500 1.500l9.500 5.800-5 9.700L6.500 11zM14 5.300l-3.700 4.300 5.300 3 2.700-5.100zM3.500 13l4 1.600-1.800 3.200zM8 17.500l3.500 1.300L9 22.500zM2 20h3.500v2.500H2zM14.500 19.500h7.500V22h-7.500z"/>'},xn=(n,t="")=>M("span.gl"+(t?"."+t:""),{html:`<svg viewBox="0 0 24 24" fill-rule="evenodd" aria-hidden="true">${Dr[n]}</svg>`,style:{"--k":Zt[n].col}}),Hx={gear:'<path d="M10 1h4l.6 2.800 2 .9 2.400-1.600 2.800 2.800-1.600 2.400.9 2L24 11v3l-2.900.6-.9 2 1.600 2.400-2.800 2.800-2.400-1.600-2 .9L14 24h-4l-.6-2.900-2-.9L5 21.800 2.200 19l1.600-2.400-.9-2L0 14v-3l2.900-.7.9-2L2.200 5.900 5 3.100l2.400 1.600 2-.9zm2 7.500a4 4 0 1 0 0 8 4 4 0 0 0 0-8z"/>',lock:'<path d="M6 10V7a6 6 0 0 1 12 0v3h2v12H4V10zm3 0h6V7a3 3 0 0 0-6 0z"/>',unlock:'<path d="M6 10V6.500a5.500 5.500 0 0 1 10.800-1.300l-2.800.8A2.600 2.600 0 0 0 9 6.500V10h11v12H4V10z"/>',roll:'<path d="M12 3a9 9 0 0 1 8.400 5.800L23 8l-2.500 6.500-5.800-3.800 2.700-.9A6 6 0 0 0 6.600 9.500L4 8a9 9 0 0 1 8-5zM3.500 9.500l5.800 3.800-2.700.9a6 6 0 0 0 10.800.3L20 16a9 9 0 0 1-16.400-.8L1 16z"/>',up:'<path d="M12 2l9 10h-5.500v9h-7v-9H3z"/>',x:'<path d="M5 2.500l7 7 7-7L21.500 5l-7 7 7 7-2.500 2.500-7-7-7 7L2.500 19l7-7-7-7z"/>',chart:'<path d="M2 21h20v-2H2zM4 17h3.500V9H4zm6 0h3.500V3H10zm6 0h3.500v-6H16z"/>',home:'<path d="M12 2L1 12h3v10h6v-6h4v6h6V12h3z"/>',book:'<path d="M4 2h13a3 3 0 0 1 3 3v17H6a3 3 0 0 1-3-3V3zm2 15a1.500 1.500 0 0 0 0 3h12v-3z"/>',sound:'<path d="M2 8.500v7h4.500l6.500 5.500V3L6.500 8.500zM16 8a5 5 0 0 1 0 8z"/>',help:'<path d="M12 1a11 11 0 1 0 0 22 11 11 0 0 0 0-22zm-1.500 15h3v3h-3zm1.500-11a4 4 0 0 1 2.500 7.200c-.8.600-1 .9-1 1.800h-3c0-2 .6-3 1.900-4a1.100 1.100 0 1 0-1.800-.9H8A4 4 0 0 1 12 5z"/>',fast:'<path d="M2 4l9 8-9 8zM12 4l9 8-9 8z"/>',trophy:'<path d="M6 2h12v2h4c0 5-2 7.500-5 8-1 2-2.300 3-4 3.400V19h4v3H7v-3h4v-3.600C9.300 15 8 14 7 12c-3-.5-5-3-5-8h4zm0 4.500H4.300c.3 1.700.9 2.700 1.900 3.200C6.100 8.700 6 7.600 6 6.500zm12 0c0 1.100-.1 2.200-.2 3.200 1-.5 1.600-1.500 1.900-3.200z"/>',heart:'<path d="M12 21.500C4 15 1.500 11.500 1.500 8A5.500 5.500 0 0 1 12 5.800 5.500 5.500 0 0 1 22.500 8c0 3.500-2.500 7-10.500 13.500z"/>',eye:Dr.watch.slice(0),box:Dr.ambush,paw:Dr.knead,back:'<path d="M11 3L2 12l9 9v-5.500c5 0 8 1.500 11 5-.5-7-4-11.500-11-12z"/>'},Qe=(n,t="")=>M("span.ic"+(t?"."+t:""),{html:`<svg viewBox="0 0 24 24" fill-rule="evenodd" aria-hidden="true">${Hx[n]}</svg>`}),Vx=Object.fromEntries(Oi.map((n,t)=>[n.id,t])),pc=[...vn,...ms,"gold","xp"],dc=Object.fromEntries(pc.map((n,t)=>[n,t])),mi=(n,t="")=>{let e=Vx[n];return M("i.face"+(t?"."+t:""),{style:{backgroundPosition:`${e%7/6*100}% ${(e/7|0)/5*100}%`}})},Ye=(n,t="")=>n.startsWith("badge_")?M("i.item.badge"+(t?"."+t:""),{style:{"--c":Zt[n.slice(6)].col}},xn(n.slice(6))):M("i.item"+(t?"."+t:""),{style:{backgroundPosition:`${dc[n]%8/7*100}% ${(dc[n]/8|0)/5*100}%`}}),Gi=(n,t="")=>M("span.fish"+(t?"."+t:""),{},Ye("gold"),M("b",{},n)),ai=n=>n.startsWith("badge_")?Zt[n.slice(6)].n+"\u5FBD\u7AE0":Os[n].n,ep={ad:["\u653B\u64CA","%"],as:["\u653B\u901F","%"],ap:["\u6CD5\u5F37","%"],hp:["\u751F\u547D",""],ar:["\u8B77\u7532",""],mr:["\u9B54\u6297",""],mn:["\u8D77\u59CB\u9B54\u529B",""],cr:["\u7206\u64CA\u7387","%"],cd:["\u7206\u64CA\u50B7\u5BB3","%"],vamp:["\u5438\u8840","%"]},Nr=n=>n.startsWith("badge_")?"\u751F\u547D +150":Object.entries(Os[n].s).map(([t,e])=>`${ep[t][0]} +${e}${ep[t][1]}`).join("\u3001"),gs=n=>n.startsWith("badge_")?`\u6234\u4E0A\u5B83\u7684\u8C93\u4E5F\u7B97${Zt[n.slice(6)].n}\u7684\u4E00\u54E1\u3002`:Os[n].d,Gs=(n,t,e)=>M("span",{html:n.replace(/\{(\w+)\}/g,(i,s)=>{let r=t[s];return Array.isArray(r)?r.every(a=>a===r[0])?`<b>${r[0]}</b>`:r.map((a,o)=>o===e?`<b>${a}</b>`:`<s>${a}</s>`).join("<u>/</u>"):r})}),Fr=(n,t="")=>M("span.stars.s"+n+(t?"."+t:""),{},Array.from({length:n},()=>M("i")));var ie=(n,t,e,i,s={})=>({id:n,n:t,t:e,d:i,...s}),mc=[ie("fish10","\u53E3\u888B\u6709\u9B5A",1,"\u7ACB\u523B\u7372\u5F97 12 \u689D\u5C0F\u9B5A\u4E7E\u3002",{gold:12}),ie("catnip","\u8C93\u8349\u81EA\u52A9\u9910",1,"\u7ACB\u523B\u7372\u5F97 10 \u7D93\u9A57\u3002",{xp:10}),ie("parts2","\u62C6\u7BB1\u6A02",1,"\u7372\u5F97 2 \u500B\u96A8\u6A5F\u6750\u6599\u3002",{parts:2}),ie("reroll5","\u518D\u770B\u4E00\u773C",1,"\u4E4B\u5F8C\u6BCF\u56DE\u5408\u7B2C\u4E00\u6B21\u63DB\u8CA8\u514D\u8CBB\u3002"),ie("hp15","\u5065\u5EB7\u6AA2\u67E5",1,"\u5168\u968A\u751F\u547D\u63D0\u9AD8 80\uFF0C\u6BCF\u904E\u4E00\u500B\u968E\u6BB5\u518D\u52A0 40\u3002"),ie("adap","\u4F38\u5C55\u64CD",1,"\u5168\u968A\u653B\u64CA\u8207\u6CD5\u5F37\u63D0\u9AD8 10%\u3002"),ie("as12","\u65E9\u5B89\u66B4\u8D70",1,"\u5168\u968A\u653B\u901F\u63D0\u9AD8 12%\u3002"),ie("armor","\u6BDB\u5F88\u539A",1,"\u5168\u968A\u96D9\u9632\u63D0\u9AD8 14\u3002"),ie("two2","\u8A8D\u990A\u4E00\u5C0D",1,"\u7372\u5F97 2 \u96BB 2\u2605 \u7684\u4E00\u5143\u8C93\u3002",{star2:2}),ie("interest","\u5B58\u9322\u7B52",1,"\u5229\u606F\u4E0A\u9650\u63D0\u9AD8\u5230 7\u3002"),ie("backrow","\u8EB2\u5F8C\u9762",1,"\u7AD9\u5728\u5F8C\u5169\u6392\u7684\u8C93\uFF0C\u50B7\u5BB3\u63D0\u9AD8 20%\u3002"),ie("front","\u7AD9\u524D\u9762",1,"\u7AD9\u5728\u524D\u5169\u6392\u7684\u8C93\uFF0C\u53D7\u5230\u7684\u50B7\u5BB3\u964D\u4F4E 12%\u3002"),ie("heal3","\u4E92\u76F8\u8214\u6BDB",1,"\u5168\u968A\u6BCF 4 \u79D2\u56DE\u5FA9 3% \u6700\u5927\u751F\u547D\u3002"),ie("mana15","\u7761\u98FD\u4E86",1,"\u5168\u968A\u8D77\u59CB\u9B54\u529B +12\u3002"),ie("home10","\u9130\u5C45\u5E6B\u5FD9",1,"\u56DE\u5FA9 15 \u5730\u76E4\u503C\uFF0C\u4E4B\u5F8C\u8F38\u7684\u6642\u5019\u5C11\u6263 2 \u9EDE\u3002",{home:15}),ie("fish25","\u9B5A\u5E02\u5834\u5927\u7279\u50F9",2,"\u7ACB\u523B\u7372\u5F97 24 \u689D\u5C0F\u9B5A\u4E7E\u3002",{gold:24}),ie("full1","\u958B\u7BB1\u898B\u5BF6",2,"\u5F9E 3 \u4EF6\u6210\u54C1\u88DD\u5099\u4E2D\u6311 1 \u4EF6\u3002",{pickFull:3}),ie("streak","\u9023\u52DD\u9023\u6557\u90FD\u597D",2,"\u9023\u52DD\u6216\u9023\u6557\u7684\u734E\u52F5\u52A0\u500D\u3002"),ie("rich","\u5BB6\u88E1\u6709\u7926",2,"\u5229\u606F\u4E0A\u9650\u63D0\u9AD8\u5230 10\uFF0C\u7ACB\u523B\u7372\u5F97 8 \u689D\u5C0F\u9B5A\u4E7E\u3002",{gold:8}),ie("lv","\u63D0\u65E9\u9577\u5927",2,"\u7ACB\u523B\u5347 1 \u7D1A\u3002",{level:1}),ie("crit","\u773C\u795E\u92B3\u5229",2,"\u5168\u968A\u7206\u64CA\u7387\u63D0\u9AD8 18%\uFF0C\u7206\u64CA\u50B7\u5BB3\u63D0\u9AD8 20%\u3002"),ie("vamp","\u5077\u5403\u4E00\u53E3",2,"\u5168\u968A\u9020\u6210\u50B7\u5BB3\u6642\u56DE\u5FA9\u5176\u4E2D 12%\u3002"),ie("second","\u9084\u6709\u4E00\u689D\u547D",2,"\u6BCF\u5834\u7B2C\u4E00\u96BB\u5012\u4E0B\u7684\u8C93\uFF0C\u4EE5 50% \u751F\u547D\u7AD9\u8D77\u4F86\u3002"),ie("small","\u5C0F\u8C93\u806F\u76DF",2,"\u4E00\u5143\u548C\u4E8C\u5143\u8C93\u751F\u547D\u63D0\u9AD8 20%\uFF0C\u50B7\u5BB3\u63D0\u9AD8 16%\u3002"),ie("bigstar","\u4E09\u82B1\u805A\u9802",2,"\u6BCF\u6709\u4E00\u96BB 3\u2605 \u8C93\uFF0C\u5168\u968A\u50B7\u5BB3\u63D0\u9AD8 10%\uFF1B\u7372\u5F97 1 \u96BB\u96A8\u6A5F 3 \u5143\u8C93\u3002",{give:[3,1]}),ie("mix","\u91CC\u6C11\u5927\u6703",2,"\u5834\u4E0A\u6BCF\u6709\u4E00\u7A2E\u5730\u76E4\uFF0C\u5168\u968A\u751F\u547D +30\u3001\u653B\u64CA\u8207\u6CD5\u5F37 +1.5%\u3002"),ie("three","\u534A\u591C\u4E09\u9EDE",2,"\u958B\u6230 6 \u79D2\u5F8C\u5168\u968A\u9032\u5165\u66B4\u885D\uFF1A\u653B\u901F\u63D0\u9AD8 45%\uFF0C\u6301\u7E8C 6 \u79D2\u3002"),ie("box","\u7D19\u7BB1\u5821\u58D8",2,"\u958B\u6230\u6642\u5168\u968A\u7372\u5F97\u6700\u5927\u751F\u547D 20% \u7684\u8B77\u76FE\uFF0C\u6301\u7E8C 8 \u79D2\u3002"),ie("thorn","\u4E0D\u8981\u6478\u809A\u5B50",2,"\u5168\u968A\u88AB\u666E\u653B\u6642\uFF0C\u53CD\u5F48 18 \u9B54\u6CD5\u50B7\u5BB3\u3002"),ie("parts4","\u88DD\u5099\u5927\u653E\u9001",2,"\u7372\u5F97 4 \u500B\u96A8\u6A5F\u6750\u6599\u3002",{parts:4}),ie("fish45","\u9B5A\u5F9E\u5929\u4E0A\u4F86",3,"\u7ACB\u523B\u7372\u5F97 45 \u689D\u5C0F\u9B5A\u4E7E\u3002",{gold:45}),ie("plus1","\u591A\u4E00\u500B\u4F4D\u5B50",3,"\u4E0A\u5834\u6578\u91CF +1\u3002"),ie("full2","\u88DD\u5099\u4EFB\u4F60\u6311",3,"\u9023\u7E8C\u5169\u6B21\uFF0C\u5F9E 4 \u4EF6\u6210\u54C1\u88DD\u5099\u4E2D\u6311 1 \u4EF6\u3002",{pickFull:4,twice:1}),ie("legend","\u8CB4\u5BA2\u81E8\u9580",3,"\u7372\u5F97 1 \u96BB\u96A8\u6A5F 5 \u5143\u8C93\u8207 10 \u689D\u5C0F\u9B5A\u4E7E\u3002",{give:[5,1],gold:10}),ie("power","\u8C93\u795E\u9644\u9AD4",3,"\u5168\u968A\u751F\u547D\u3001\u653B\u64CA\u3001\u6CD5\u5F37\u63D0\u9AD8 13%\u3002"),ie("rain","\u6D41\u661F\u96E8",3,"\u6230\u9B25\u4E2D\u6BCF 3 \u79D2\u6709\u7F50\u982D\u7838\u5411 3 \u540D\u6575\u4EBA\uFF0C\u9020\u6210\u4ED6\u5011 8% \u6700\u5927\u751F\u547D\u7684\u9B54\u6CD5\u50B7\u5BB3\u3002"),ie("gold2","\u9EC3\u91D1\u8089\u7403",3,"\u6BCF\u5834\u6230\u9B25\u5F8C\u591A\u5F97 4 \u689D\u5C0F\u9B5A\u4E7E\uFF0C\u8D0F\u7684\u8A71\u591A\u5F97 6 \u689D\u3002")],ip=(n,t)=>ie("b_"+n,t+"\u5FBD\u7AE0",2,`\u7372\u5F97\u4E00\u679A\u300C${t}\u300D\u5FBD\u7AE0\uFF1A\u6234\u4E0A\u5B83\u7684\u8C93\u6703\u7B97\u6210${t}\u7684\u4E00\u54E1\u3002\u518D\u9644 1 \u96BB${t}\u7684\u8C93\u3002`,{badge:n}),np=Object.fromEntries(mc.map(n=>[n.id,n])),lf=["","\u5C0F\u78BA\u5E78","\u5927\u78BA\u5E78","\u5929\u964D\u795E\u8E5F"];var Wx=.9,cf=[null,[.1,1.06,2.4],[.33,1.27,2.8],[.74,1.76,3.7],[1.07,2.2,5.2],[1.68,3.5,7.5]],qx=[0,.57,1.85,4.5],Xx=.48,bc=Object.keys(Zt),Hs=Object.fromEntries(bc.map((n,t)=>[n,t])),_n=new Int8Array(bc.length),jx=(n,t)=>Wx+cf[Ft[n].c][t-1],Bn=n=>{let t=jx(n.id,n.star);for(let e of n.items)t+=ke(e)?.14:Xx;return t};function gc(n,t,e=0){let i=0,s=0;_n.fill(0);for(let r=0;r<n.length;r++){let a=n[r],o=Ft[a.id];i+=Bn(a),zs(a.id)==="tank"&&s++;let l=!1;for(let c=0;c<r;c++)n[c].id===a.id&&(l=!0);l?i-=.25:(_n[Hs[o.o]]++,_n[Hs[o.h]]++);for(let c of a.items)if(c.length>6&&c.startsWith("badge_")){let h=c.slice(6);h!==o.o&&h!==o.h&&_n[Hs[h]]++}}for(let r=0;r<_n.length;r++){let a=_n[r];if(!a)continue;let o=a>=6?3:a>>1;i+=qx[o],o<3&&(i+=.05*(a-o*2)),bc[r]===t&&(i+=e*a)}return i+(s?Math.min(s,2)*.25:-.5)}function hf(n,t,e,i=0){let s=[],r={};for(let l of[...n].sort((c,h)=>Bn(h)-Bn(c)))(r[l.id]=(r[l.id]||0)+1)<3&&s.push(l);let a=s.slice(0,t),o=gc(a,e,i);if(s.length<=t)return a;for(let l=0;l<4;l++){let c=!1;for(let h=0;h<a.length;h++)for(let f of s){if(a.includes(f))continue;let u=a[h];a[h]=f;let d=gc(a,e,i);d>o+.01?(o=d,c=!0):a[h]=u}if(l<2)for(let h of bc){let f=s.filter(v=>!a.includes(v)&&(Ft[v.id].o===h||Ft[v.id].h===h)).slice(0,2);if(f.length<2)continue;let u=a.filter(v=>Ft[v.id].o!==h&&Ft[v.id].h!==h).sort((v,p)=>Bn(v)-Bn(p)).slice(0,2);if(u.length<2)continue;let d=a.filter(v=>!u.includes(v)).concat(f),m=gc(d,e,i);m>o+.01&&(o=m,a.splice(0,a.length,...d),c=!0)}if(!c)break}return a}var Kx=(n,t,e)=>{let i=Ft[e].c,s=Da[t.lv][i-1];if(!s)return 0;let r=0;for(let a in n.pool)Ft[a].c===i&&(r+=n.pool[a]);return r?s/100*n.pool[e]/r:0};function op(n,t,e,i,s){let r=Ft[e],a=n.copies(t,e,1),o=n.copies(t,e,2),l=n.cap(t),c=w=>gc(w,t.clan,s.love);if(n.copies(t,e,3))return-5;let h=c(i),f=1;a>=2&&(f=o>=2?3:2);let u=t.units.filter(w=>w.id===e&&w.star<f),d={id:e,star:f,items:u.flatMap(w=>w.items).slice(0,3)},m=f>1?i.filter(w=>!u.includes(w)):i,v=0;if(m.length<l&&(v=Math.max(0,c([...m,d])-h)),m.length>=l||v<.3)for(let w=0;w<m.length;w++){let L=m.slice();L[w]=d,v=Math.max(v,c(L)-h)}let p=v,g=cf[r.c],x=i.some(w=>w.id===e)?1:g[1]>(i.length>=l?Math.min(...i.map(w=>cf[Ft[w.id].c][w.star-1]))+.15:0)?.8:.3,A=Kx(n,t,e),S=5*s.ahead,E=(1-A)**S,T=1-E,b=Math.max(0,T-S*A*(1-A)**(S-1));if(f===1&&(p+=x*(g[1]-g[0])*(a?T:b)*.8),f<3){let w=o*3+a+1;o&&(p+=(g[2]-g[1])*(w/9)**2*.7)}if(!a&&!o){_n.fill(0);for(let w of i)_n[Hs[Ft[w.id].o]]++,_n[Hs[Ft[w.id].h]]++;p+=.03*Math.min(4,_n[Hs[r.o]])+.03*Math.min(4,_n[Hs[r.h]])}return r.o===t.clan&&(p+=s.love*.5),p}var kr=[{str:.8,pay:.6,noise:2.5,save:[0,0,0,10,10,10,10],low:20,ease:1,slow:3,love:.8,ahead:2,fish:.05,roll:[0,1,3],rich:60},{str:.93,pay:.85,noise:1,save:[0,0,10,20,20,20,0],low:38,ease:.5,slow:1,love:.4,ahead:4,fish:.05,roll:[2,4,8],rich:54},{str:1,pay:1,noise:.08,save:[0,0,10,30,30,30,0],low:50,ease:.5,slow:-3,love:.08,ahead:9,fish:.04,roll:[4,10,20],rich:54}],Yx=[[0,2],[2,3],[3,4],[6,5],[9,6],[14,7],[19,8],[25,9]];function lp(n,t){let e=t.cfg||kr[n.level],i=n.r,[s]=n.name();for(;t.choose.length;)n.choose(t,i1(n,t));let r=t.hp<e.low,a=()=>r?0:e.save[Math.min(6,s)]*(t.lose>=2?e.ease:1),o=2;for(let[f,u]of Yx)n.round>=f+e.slow-(t.win>=3?1:0)&&(o=u);let l=()=>{for(let f=0;f<9;f++){let u=hf(t.units,n.cap(t),t.clan,e.love),d=a(),m=-1,v=0;if(t.shop.forEach((p,g)=>{if(!p)return;let x=Ft[p].c,A=t.gold-x;if(A<0)return;let S=op(n,t,p,u,e)+(i()-.5)*e.noise-x*e.fish*(A<d?2.5:1);n.slot(t)<0&&n.copies(t,p,1)<2&&(S-=.35),S>v&&(v=S,m=g)}),m<0||n.slot(t)<0&&n.copies(t,t.shop[m],1)<2&&!Jx(n,t,u)||!n.buy(t,m))break}};for(l();t.lv<o&&t.lv<en&&t.gold>=4&&(t.gold-4>=a()-12||Vs[t.lv]-t.xp<=4)&&n.buyXp(t););if(t.lv<o+1)for(;t.gold>e.rich&&n.buyXp(t););l();let c=e.roll[r?2:s>=4?1:0];for(let f=0;f<c&&(t.free>0||t.gold-2>=a()+2)&&n.reroll(t);f++)l();let h=hf(t.units,n.cap(t),t.clan,e.love);Zx(n,t,h),$x(n,t,h,e),t1(n,t,h,e)}function Jx(n,t,e){let i=n.bench(t).filter(s=>!e.includes(s)).map(s=>({u:s,v:Bn(s)+(n.copies(t,s.id,s.star)>1?.9:0)+(t.units.some(r=>r.id===s.id&&r.star>s.star)?.4:0)})).sort((s,r)=>s.v-r.v);return!i.length||i[0].v>2.9?!1:(n.sell(t,i[0].u.uid),!0)}function Zx(n,t,e){let i=r=>Bn(r)+(n.copies(t,r.id,r.star)>1?1:0),s=t.units.filter(r=>!e.includes(r)).sort((r,a)=>i(a)-i(r));for(let r of s.slice(7))n.copies(t,r.id,r.star)<2&&n.sell(t,r.uid)}function $x(n,t,e,i){let s=h=>Bn(h)*(h.star===1&&Ft[h.id].c<3?.7:1),r=h=>e.filter(f=>h.includes(zs(f.id))).sort((f,u)=>s(u)-s(f)),a=r(["ad","ap"])[0],o=r(["tank"])[0],l=r(["ad","ap"])[1],c=[a,o,a,l,o,l].filter(Boolean);if(c.length){for(let h of t.items.filter(f=>f.startsWith("badge_"))){let f=e.filter(u=>n.canEquip(h,u)).sort((u,d)=>s(d)-s(u));f[0]&&n.equip(t,h,f[0])}for(let h of t.items.filter(f=>!ke(f)&&!f.startsWith("badge_"))){let f=e.filter(u=>n.canEquip(h,u)).map(u=>({u,s:s(u)+(oc[zs(u.id)].includes(h)?3-oc[zs(u.id)].indexOf(h)*.15:0)})).sort((u,d)=>d.s-u.s);f[0]&&n.equip(t,h,f[0].u)}for(let h=0;h<12;h++){let f=t.items.filter(ke);if(!f.length)break;let u=null;for(let m of new Set(c)){let v=oc[zs(m.id)],p=m.items.find(ke),g=m===a?1.5:m===o?1.2:.8;for(let x=0;x<f.length;x++)if(p){let A=zi(f[x],p);if(n.canEquip(f[x],m)){let S=(v.includes(A)?6-v.indexOf(A)*.3:.8)*g-(m.items.includes(A)?1:0);(!u||S>u.s)&&(u={s:S,u:m,k:[f[x]]})}}else if(m.items.length<3)for(let A=x+1;A<f.length;A++){let S=zi(f[x],f[A]);if(S==="HH")continue;let E=(v.includes(S)?6-v.indexOf(S)*.3:.5)*g-(m.items.includes(S)?1:0)+n.r()*i.noise;(!u||E>u.s)&&(u={s:E,u:m,k:[f[x],f[A]]})}}let d=n.round>7||t.hp<60||f.length>3;if(!u||u.s<(d?.4:3.2))break;for(let m of u.k)n.equip(t,m,u.u)}}}var sp=[2,3,1,4,0,5],rp=[8,9,7,10,6,11],Qx=[20,21,19,22,18,23],ap=[14,15,13,16,12,17];function t1(n,t,e,i=kr[2]){for(let h of t.units)h.pos+=1e3;let s=new Set,r=h=>{let f=h.find(u=>!s.has(u));return f===void 0?r([...Array(24).keys()]):(s.add(f),f)},a=n.r()<.5,o=h=>a?h.map(f=>(f/6|0)*6+5-f%6):h,l=h=>{let f=zs(h.id),u=Ft[h.id];return f==="tank"?0:u.h==="ambush"?3:u.r===1?1:u.r<=2?2:4};for(let h of[...e].sort((f,u)=>l(f)-l(u)||Bn(u)-Bn(f))){let f=l(h);if(i.noise>1&&n.r()<.25){h.pos=r(n.r.shuffle([...Array(24).keys()]));continue}h.pos=r(f===0?sp:f===1?[...sp.slice(0,4),...rp]:f===2?rp:o(f===3?[0,5,6,11,12]:[...Ft[h.id].r>=4?Qx:ap,...ap]))}let c=Hi;for(let h of t.units)e.includes(h)||(h.pos=c++);for(let h of t.units.filter(f=>f.pos>=Hi+ff))n.sell(t,h.uid)}var e1={fish10:3,catnip:2.5,parts2:4,reroll5:2,hp15:3,adap:4,as12:3.5,armor:3,two2:3,interest:2.5,backrow:3,front:3,heal3:3,mana15:3,home10:2,fish25:4,full1:5,streak:2.5,rich:4,lv:3.5,crit:4,vamp:4,second:4,small:3,bigstar:3,mix:4,three:4,box:4.5,thorn:2.5,parts4:5,fish45:6,plus1:7,full2:7,legend:6,power:7,rain:6,gold2:5};function i1(n,t){let e=t.cfg||kr[n.level],i=t.choose[0],s=e.noise*1.5,r=0,a=-1e9,o=i.k==="pick"?hf(t.units,n.cap(t),t.clan,e.love):null;return i.o.forEach((l,c)=>{let h=(n.r()-.5)*s;i.k==="aug"?h+=l.startsWith("b_")?4.2:e1[l]||3:i.k==="pick"?h+=op(n,t,l.id,o,e):h+=3,h>a&&(a=h,r=c)}),r}var Hi=24,ff=9,en=9,Da=[null,[100,0,0,0,0],[100,0,0,0,0],[72,28,0,0,0],[50,35,15,0,0],[38,34,24,4,0],[26,36,30,8,0],[18,28,36,16,2],[14,20,34,26,6],[9,14,28,32,17]],Vs=[0,0,2,6,10,18,30,44,60,1e9],n1=[0,24,20,16,11,9],Na={night:{n:"\u591C\u5E02\u5E6B",boss:"daju"},temple:{n:"\u5EDF\u53E3\u5E6B",boss:"menshen"},harbor:{n:"\u6F01\u6E2F\u5E6B",boss:"chuanzhang"},mansion:{n:"\u8C6A\u5B85\u5E6B",boss:"gongjue"},village:{n:"\u7737\u6751\u5E6B",boss:"lianzhang"},books:{n:"\u66F8\u5E97\u5E6B",boss:"jiuming"},wild:{n:"\u6DF1\u5C71\u5E6B",boss:"shihu"}},cp=[0,0,4,7,11,16,22,28,34],hp={"1-1":[[["laser",2]],[1,1,0]],"1-2":[[["roach",2],["laser",1]],[1,2,0]],"1-3":[[["cuke",2],["roach",1]],[1,2,0]],"2-5":[[["robo",3],["roach",2]],[2,3,0]],"3-5":[[["vac",1],["dryer",2]],[3,3,0]],"4-5":[[["carrier",1],["robo",2],["dryer",1]],[3,4,0]],"5-5":[[["tub",1],["dryer",2]],[2,5,1]],"6-5":[[["tub",1],["carrier",1],["vac",1]],[2,6,1]]},Fa=n=>n<3?[1,n+1]:[2+Math.floor((n-3)/5),1+(n-3)%5],uf=n=>{let[t,e]=Fa(n),i=t+"-"+e;return hp[i]||(e===5&&t>6?hp["6-5"]:null)},df=["2-1","3-1","4-1"],s1=["2-3","3-3","4-3","5-3","6-3"],Ur=class{constructor(t={}){if(t.load){Object.assign(this,t.load),this.r=Aa(1),this.r.set(this.rs);return}this.v=1,this.seed=t.seed??Math.random()*1e9|0,this.r=Aa(this.seed),this.level=t.level??1,this.round=0,this.uid=1,this.over=!1,this.pool={};for(let i of Oi)this.pool[i.id]=n1[i.c];let e=this.r.shuffle([...Pr]);this.players=Array.from({length:8},(i,s)=>({i:s,ai:!(s===0&&t.human!==!1),clan:s?e[s-1]:null,n:s?Na[e[s-1]].n:t.name||"\u4F60",hp:100,gold:4,lv:2,xp:0,win:0,lose:0,units:[],items:[],augs:[],shop:[],lock:!1,free:0,place:0,last:[],tot:0,wins:0,style:this.r(),choose:[]})),t.cfg&&(this.players[0].cfg=t.cfg),this.players[0].ai&&(this.players[0].clan=this.r.pick(Pr),this.players[0].n="\u96FB\u8166"),this.stat={bought:{},dmg:0},this.begin()}save(){this.rs=this.r.state();let{r:t,fights:e,...i}=this;return JSON.parse(JSON.stringify(i))}get me(){return this.players[0]}name(){return Fa(this.round)}alive(){return this.players.filter(t=>t.hp>0)}begin(){let[t,e]=this.name(),i=t+"-"+e;for(let s of this.alive()){if(this.round>0){let r=this.income(s);s.gold+=s.ai?Math.round(r.sum*(s.cfg||kr[this.level]).pay):r.sum,this.addXp(s,2)}s.free=s.augs.includes("reroll5")?1:0,s.lock||this.roll(s),s.lock=!1,s.choose=[],df.includes(i)&&s.choose.push({k:"aug",o:this.augOpts(s,df.indexOf(i)),re:1}),s1.includes(i)&&s.choose.push({k:"pick",o:this.pickOpts(s,t)})}this.pair(),this.phase="plan";for(let s of this.alive())s.ai&&lp(this,s)}income(t){let e=t.augs.includes("rich")?10:t.augs.includes("interest")?7:5,i=this.round<3?4:5,s=Math.min(e,Math.floor(t.gold/10)),r=Math.max(t.win,t.lose),a=r>=5?3:r>=4?2:r>=2?1:0;return t.augs.includes("streak")&&(a*=2),{base:i,it:s,sk:a,sum:i+s+a}}draw(t){let e=Da[t],i=this.r()*100,s=0;for(;s<4&&i>=e[s];)i-=e[s],s++;for(let r=0;r<5;r++){let a=Ra[(s+5-r)%5],o=0;for(let c of a)o+=this.pool[c.id];if(!o||!e[(s+5-r)%5])continue;let l=this.r()*o;for(let c of a)if(l-=this.pool[c.id],l<0)return c.id}return null}roll(t){for(let e of t.shop)e&&this.pool[e]++;t.shop=[];for(let e=0;e<5;e++){let i=this.draw(t.lv);i&&this.pool[i]--,t.shop.push(i)}}reroll(t){if(t.free>0)t.free--;else{if(t.gold<2)return!1;t.gold-=2}return this.roll(t),t.lock=!1,!0}buyXp(t){return t.gold<4||t.lv>=en?!1:(t.gold-=4,this.addXp(t,4),!0)}addXp(t,e){if(!(t.lv>=en)){for(t.xp+=e;t.lv<en&&t.xp>=Vs[t.lv];)t.xp-=Vs[t.lv],t.lv++;t.lv>=en&&(t.xp=0)}}cap(t){return t.lv+(t.augs.includes("plus1")?1:0)}board(t){return t.units.filter(e=>e.pos<Hi)}bench(t){return t.units.filter(e=>e.pos>=Hi)}at(t,e){return t.units.find(i=>i.pos===e)}slot(t){for(let e=Hi;e<Hi+ff;e++)if(!this.at(t,e))return e;return-1}copies(t,e,i){return t.units.filter(s=>s.id===e&&s.star===i).length}price(t,e){return Ft[t].c*3**(e-1)}canBuy(t,e){let i=t.shop[e];return!!i&&t.gold>=Ft[i].c&&(this.slot(t)>=0||this.copies(t,i,1)>=2)}buy(t,e){if(!this.canBuy(t,e))return null;let i=t.shop[e];return t.shop[e]=null,t.gold-=Ft[i].c,t.ai||(this.stat.bought[i]=(this.stat.bought[i]||0)+1),this.give(t,i,1)}give(t,e,i=1,s=[]){let r=this.slot(t),a={uid:this.uid++,id:e,star:i,items:s,pos:r<0?99:r};t.units.push(a);let o=[],l=a;for(let c=i;c<3;c++){let h=t.units.filter(m=>m.id===e&&m.star===c);if(h.length<3)break;h.sort((m,v)=>(m.pos>=Hi)-(v.pos>=Hi)||v.items.length-m.items.length||m.uid-v.uid);let[f,...u]=h.slice(0,3);o.push({keep:f.uid,from:u.map(m=>({uid:m.uid,pos:m.pos})),star:c+1});let d=u.flatMap(m=>m.items);t.units=t.units.filter(m=>!u.includes(m)),f.star=c+1;for(let m of d)this.equip(t,m,f,!0)||t.items.push(m);l=f}if(a.pos===99&&t.units.includes(a)){let c=this.slot(t);if(c>=0)a.pos=c;else return t.units=t.units.filter(h=>h!==a),t.gold+=this.price(e,i),this.pool[e]+=3**(i-1),{u:null,merges:o,sold:!0}}return{u:l,merges:o}}sell(t,e){let i=t.units.find(r=>r.uid===e);if(!i)return 0;t.units=t.units.filter(r=>r!==i);let s=this.price(i.id,i.star)-(i.star>1&&Ft[i.id].c>1?1:0);t.gold+=s,this.pool[i.id]+=3**(i.star-1);for(let r of i.items)t.items.push(r);return s}move(t,e,i){let s=t.units.find(o=>o.uid===e);if(!s||s.pos===i)return!1;let r=this.at(t,i);if(i<Hi&&s.pos>=Hi&&!r&&this.board(t).length>=this.cap(t))return!1;let a=s.pos;return s.pos=i,r&&(r.pos=a),!0}canEquip(t,e){if(t==="HH")return e.items.length===0;if(e.items.includes("HH"))return!1;if(t.startsWith("badge_")){let i=t.slice(6),s=Ft[e.id];if(s.o===i||s.h===i||e.items.includes(t))return!1}if(ke(t)){let i=e.items.findIndex(ke);if(i>=0)return zi(t,e.items[i])!=="HH"||e.items.length===1}return e.items.length<3}equip(t,e,i,s){if(!this.canEquip(e,i))return null;if(!s){let r=t.items.indexOf(e);if(r<0)return null;t.items.splice(r,1)}if(ke(e)){let r=i.items.findIndex(ke);if(r>=0){let a=zi(e,i.items[r]);return i.items.splice(r,1,a),i.items.sort((o,l)=>ke(o)-ke(l)),a}}return i.items.push(e),i.items.sort((r,a)=>ke(r)-ke(a)),e}strip(t,e){let i=t.units.find(s=>s.uid===e);return!i||!i.items.length||t.gold<2?!1:(t.gold-=2,t.items.push(...i.items),i.items=[],!0)}part(){return this.r.pick(vn)}augOpts(t,e){let i=e===0?this.r()<.5?1:2:e===1?this.r()<.35?1:this.r()<.8?2:3:this.r()<.55?2:3,s=[],r=this.traits(t).filter(o=>Zt[o.k]);if(i===2&&r.length&&this.r()<.6){let o=r[this.r.int(Math.min(3,r.length))].k;s.push("b_"+o)}let a=this.r.shuffle(mc.filter(o=>o.t===i&&!t.augs.includes(o.id)).map(o=>o.id));for(;s.length<3&&a.length;)s.push(a.pop());return this.r.shuffle(s)}aug(t){return t.startsWith("b_")?ip(t.slice(2),Zt[t.slice(2)].n):np[t]}pickOpts(t,e){let i=Math.min(5,e),s=new Set;for(;s.size<3;)s.add(this.r.pick(Ra[Math.max(0,Math.min(4,i-1-(this.r()<.35?1:0)))]).id);let r=this.r.shuffle([...vn]);return[...s].map((a,o)=>({id:a,item:r[o]}))}rechoose(t){let e=t.choose[0];if(!e||!e.re||e.k!=="aug")return!1;e.re--;let i=e.o,s=df.indexOf(this.name().join("-")),r=this.aug(i[0]).t,a=this.r.shuffle(mc.filter(o=>o.t===r&&!i.includes(o.id)&&!t.augs.includes(o.id)).map(o=>o.id));return e.o=a.slice(0,3),!0}choose(t,e){let i=t.choose.shift();if(!i)return null;let s={items:[],units:[],gold:0},r=c=>{t.items.push(c),s.items.push(c)},a=(c,h=1,f=[])=>{let u=this.give(t,c,h,f);this.pool[c]=Math.max(0,this.pool[c]-3**(h-1)),s.units.push({id:c,...u})};if(i.k==="pick"){let c=i.o[e];return a(c.id,1),r(c.item),{...s,k:"pick"}}if(i.k==="item")return r(i.o[e]),{...s,k:"item"};let o=i.o[e],l=this.aug(o);if(t.augs.push(o),l.gold&&(t.gold+=l.gold,s.gold=l.gold),l.xp&&this.addXp(t,l.xp),l.parts)for(let c=0;c<l.parts;c++)r(this.part());if(l.level&&t.lv<en&&(t.lv++,t.xp=0),l.home&&(t.hp=Math.min(100,t.hp+l.home)),l.star2)for(let c of this.r.shuffle([...Ra[0]]).slice(0,l.star2))a(c.id,2);if(l.give&&a(this.r.pick(Ra[l.give[0]-1]).id,l.give[1]),l.badge){r("badge_"+l.badge);let c=Oi.filter(h=>(h.o===l.badge||h.h===l.badge)&&h.c<=3);a(this.r.pick(c).id,1)}if(l.pickFull)for(let c=0;c<(l.twice?2:1);c++)t.choose.unshift({k:"item",o:this.r.shuffle([...ms]).slice(0,l.pickFull)});return l.id,{...s,k:"aug",id:o}}traits(t){return Ir(this.board(t),Ft)}pair(){let t=uf(this.round),e=this.alive();if(this.pairs=[],t){for(let r of e)this.pairs.push({a:r.i,b:-1});return}let i=null,s=1e9;for(let r=0;r<30;r++){let a=this.r.shuffle(e.map(c=>c.i)),o=[],l=0;for(;a.length>1;){let c=a.pop(),h=a.pop();o.push({a:c,b:h});let f=this.players[c].last,u=f.length;f[u-1]===h&&(l+=10),f[u-2]===h&&(l+=3),e.length>4&&f[u-3]===h&&(l+=1)}if(a.length){let c=a[0],h=e.filter(u=>u.i!==c),f=this.r.pick(h);o.push({a:c,b:f.i,ghost:!0}),this.players[c].wasGhost&&(l+=2)}if(l<s&&(s=l,i=o,!l))break}for(let r of i)r.b===0&&!r.ghost&&([r.a,r.b]=[r.b,r.a]);this.pairs=i;for(let r of i)this.players[r.a].last.push(r.b),this.players[r.a].wasGhost=!!r.ghost,r.ghost||(this.players[r.b].last.push(r.a),this.players[r.b].wasGhost=!1)}foeOf(t){let e=this.pairs.find(i=>i.a===t||!i.ghost&&i.b===t);return e?e.a===t?e.b:e.a:-1}side(t){let e=this.name()[0],i=t.ai?(t.cfg||kr[this.level]).str:1;return{stage:e,augs:t.augs,units:this.board(t).map(s=>({uid:s.uid,id:s.id,star:s.star,items:[...s.items],hex:s.pos,pow:i}))}}wildSide(){let[t]=this.name(),e=uf(this.round)[0],i=t>6?1+(t-6)*.5:1,s=[],r={1:[8,9,7,10,14,15],3:[20,21,19,22]},a=new Set;for(let[o,l]of e)for(let c=0;c<l;c++){let h=["dryer","tub"].includes(o),f=["vac","carrier","tub"].includes(o),u=f?[14,15,13]:h?r[3]:r[1],d=u.find(m=>!a.has(m));a.add(d),s.push({uid:-1-s.length,id:o,star:1,hex:d,pow:i,items:[]})}return{stage:t,augs:[],units:s,traits:[]}}fight(t=!1){this.phase="battle",this.fights=[];for(let e of this.pairs){let i=this.players[e.a],s=this.r()*1e9|0,r=[this.side(i),e.b<0?this.wildSide():this.side(this.players[e.b])],a=!i.ai&&!t,o=new Bs({seed:s,sides:r,quiet:!a}),l={a:e.a,foe:e.b,ghost:e.ghost,bt:o,mine:a};this.fights.push(l),a||o.run()}return this.fights.find(e=>e.mine)}settle(){let[t]=this.name(),e=uf(this.round),i=this.fights.map(o=>this.score(o,o.bt,t,e));this.fights=[];for(let o of this.players)o.hp<=0&&!o.place&&(o.dead=!0);let s=this.players.filter(o=>o.dead&&!o.place).sort((o,l)=>o.hp-l.hp),r=this.players.filter(o=>!o.place).length;for(let o of s){o.place=r--;for(let l of o.units)this.pool[l.id]+=3**(l.star-1);for(let l of o.shop)l&&this.pool[l]++;o.shop=[],o.grave=o.units,o.units=[],o.hp=0}let a=this.alive();return a.length<2&&(a[0]&&(a[0].place=1),this.over=!0),this.me.place&&!this.me.ai&&(this.over=!0),i}next(){this.over&&this.alive().length<=1||(this.round++,this.begin())}};Ur.prototype.score=function(n,t,e,i){let s=this.players[n.a],r={a:n.a,b:n.foe,win:t.win,stats:t.stats(),coins:t.coins,t:t.t},a=(h,f)=>{h.gold+=t.coins[f],h.augs.includes("gold2")&&(h.gold+=t.win===f?6:4)};if(a(s,0),i){r.b=-1;let h={parts:[],gold:0,full:[]},[f,u,d]=i[1],m=t.win===0,v=m?f:Math.max(1,f-1);for(let p=0;p<v;p++)h.parts.push(this.part());for(let p=0;p<d;p++)h.full.push(this.r.pick(ms.filter(g=>g!=="HH")));if(h.gold=m?u:0,s.items.push(...h.parts,...h.full),s.gold+=h.gold,r.drop=h,!m){let p=Math.min(12,2+e);s.hp-=p,r.hurt=p}return r}let o=this.players[n.foe],l=(h,f)=>{let u=t.units.filter(m=>m.alive&&m.team!==f&&!m.def.fish),d=cp[Math.min(8,e)]+u.reduce((m,v)=>m+1+(v.star===3?1:0)+(v.def.c>=4?1:0),0);return t.win<0&&(d=Math.ceil(cp[Math.min(8,e)]/2)+2),h.augs.includes("home10")&&(d=Math.max(1,d-2)),h.hp-=d,h.win=0,h.lose++,d},c=h=>{h.win++,h.lose=0,h.gold+=1,h.wins++};return t.win===0?(c(s),n.ghost||(a(o,1),r.hurtB=l(o,1))):t.win===1?(r.hurt=l(s,0),n.ghost||(a(o,1),c(o))):(r.hurt=l(s,0),n.ghost||(r.hurtB=l(o,1))),r.ghost=!!n.ghost,r};var pf={"jipai.m":[250,390],"jipai.c":[710,490],"heilun.m":[1270,591],"heilun.c":[1931,878],"zhennai.m":[2879,870],"zhennai.c":[3819,752],"mianhua.m":[4642,526],"mianhua.c":[5238,739],"digua.m":[6047,880],"digua.c":[6997,570],"daju.m":[7637,1634],"daju.c":[9342,2006],"pingan.m":[11417,842],"pingan.c":[12330,790],"luogu.m":[13190,830],"luogu.c":[14090,680],"qiantong.m":[14840,690],"qiantong.c":[15600,910],"xingshi.m":[16580,700],"xingshi.c":[17350,1096],"menshen.m":[18516,1110],"menshen.c":[19696,1460],"hongxian.m":[21226,818],"hongxian.c":[22114,1085],"touyu.m":[23269,270],"touyu.c":[23609,316],"xiaojuan.m":[23995,460],"xiaojuan.c":[24525,428],"langhua.m":[25023,780],"langhua.c":[25873,817],"jiusheng.m":[26760,484],"jiusheng.c":[27314,400],"dengta.m":[27784,1390],"dengta.c":[29244,1120],"chuanzhang.m":[30434,920],"chuanzhang.c":[31425,1143],"shaoye.m":[32638,548],"shaoye.c":[33256,716],"guanjia.m":[34042,895],"guanjia.c":[35007,590],"gongjue.m":[35667,1118],"gongjue.c":[36854,1074],"furen.m":[37999,930],"furen.c":[38999,770],"buou.m":[39839,958],"buou.c":[40867,859],"zhaocai.m":[41796,670],"zhaocai.c":[42536,954],"cainiao.m":[43560,606],"cainiao.c":[44235,509],"huofu.m":[44815,622],"huofu.c":[45507,612],"haobing.m":[46188,514],"haobing.c":[46772,1060],"chihou.m":[47902,780],"chihou.c":[48752,750],"paozhang.m":[49572,823],"paozhang.c":[50466,1210],"lianzhang.m":[51746,1463],"lianzhang.c":[53279,1579],"shutong.m":[54928,530],"shutong.c":[55528,660],"moshui.m":[56258,740],"moshui.c":[57068,390],"keshui.m":[57528,696],"keshui.c":[58294,929],"zhentan.m":[59292,630],"zhentan.c":[59992,830],"shiren.m":[60892,625],"shiren.c":[61587,1792],"jiuming.m":[63449,870],"jiuming.c":[64389,872],"caicha.m":[65331,580],"caicha.c":[65981,548],"xianggu.m":[66599,640],"xianggu.c":[67309,790],"zhusun.m":[68169,642],"zhusun.c":[68882,940],"asen.m":[69892,1214],"asen.c":[71176,2122],"shihu.m":[73368,870],"shihu.c":[74308,790],"yunbao.m":[75168,950],"yunbao.c":[76188,710],hiss0:[76968,900],hiss1:[77938,770],hiss2:[78778,850],hiss3:[79698,900],hiss4:[80668,460],hiss5:[81198,520],growl0:[81788,1482],growl1:[83340,1280],growl2:[84690,1455],yowl0:[86214,1e3],yowl1:[87284,1130],yowl2:[88484,1040],yowl3:[89594,910],trill0:[90574,340],trill1:[90984,320],trill2:[91374,350],trill3:[91794,310],trill4:[92174,280],trill5:[92524,550],box0:[93144,600],box1:[93814,600],box2:[94484,600],cricket:[95154,4080],purr:[99304,4120]};var _t,bs,Or,xs,Xs,Oa,vc,vs={},ts={s:.8,m:.5,v:.8},za=0,qs=(n,t)=>n+Math.random()*(t-n),Mi=()=>_t.currentTime;function xc(){if(_t){_t.state!=="running"&&_t.resume().catch(()=>{});return}let n=globalThis.AudioContext||globalThis.webkitAudioContext;if(!n)return;_t=new n({latencyHint:"interactive"}),bs=_t.createDynamicsCompressor(),bs.threshold.value=-14,bs.ratio.value=5,bs.connect(_t.destination),Or=_t.createGain(),xs=_t.createGain(),Or.connect(bs),xs.connect(bs),Oa=_t.createConvolver();let t=_t.sampleRate*1.5|0,e=_t.createBuffer(2,t,_t.sampleRate);for(let c=0;c<2;c++){let h=e.getChannelData(c);for(let f=0;f<t;f++)h[f]=(Math.random()*2-1)*(1-f/t)**3.2}Oa.buffer=e;let i=_t.createGain();i.gain.value=.35,Oa.connect(i),i.connect(xs),Xs=_t.createGain(),Xs.connect(bs);let s=_t.createConvolver(),r=_t.sampleRate*.55|0,a=_t.createBuffer(2,r,_t.sampleRate),o=_t.createGain();for(let c=0;c<2;c++){let h=a.getChannelData(c),f=0;for(let u=0;u<r;u++)f+=(Math.random()*2-1-f)*.45,h[u]=f*(1-u/r)**2.6}s.buffer=a,o.gain.value=.22,Xs.connect(s),s.connect(o),o.connect(bs),vc=_t.createBuffer(1,_t.sampleRate,_t.sampleRate);let l=vc.getChannelData(0);for(let c=0;c<l.length;c++)l[c]=Math.random()*2-1;gf(),_t.resume().catch(()=>{}),Ga.start()}function gf(n){n&&Object.assign(ts,n),_t&&(Or.gain.setTargetAtTime(ts.s*.75,Mi(),.03),Xs.gain.setTargetAtTime(ts.v*o1,Mi(),.03),xs.gain.setTargetAtTime(ts.m*.9,Mi(),.1))}var fp=n=>{_t&&(n?_t.suspend().catch(()=>{}):_t.resume().catch(()=>{}))};function Pt(n,t,e={}){let i=Mi()+(e.w||0),s=_t.createOscillator(),r=_t.createGain();if(s.type=e.y||"sine",s.frequency.setValueAtTime(n,i),e.to&&s.frequency.exponentialRampToValueAtTime(Math.max(20,e.to),i+(e.gt||t)),e.vib){let a=_t.createOscillator(),o=_t.createGain();a.frequency.value=e.vib[0],o.gain.value=e.vib[1],a.connect(o),o.connect(s.frequency),a.start(i),a.stop(i+t+.05)}r.gain.setValueAtTime(1e-4,i),r.gain.linearRampToValueAtTime(e.v??.3,i+(e.a??.004)),r.gain.exponentialRampToValueAtTime(8e-4,i+t),s.connect(r),r.connect(e.to_||Or),s.start(i),s.stop(i+t+.03),za++,s.onended=()=>{za--,r.disconnect()}}function Dt(n,t,e={}){let i=Mi()+(e.w||0),s=_t.createBufferSource(),r=_t.createBiquadFilter(),a=_t.createGain();s.buffer=vc,s.loop=!0,r.type=e.y||"bandpass",r.Q.value=e.q??1,r.frequency.setValueAtTime(n,i),e.to&&r.frequency.exponentialRampToValueAtTime(e.to,i+t),a.gain.setValueAtTime(1e-4,i),a.gain.linearRampToValueAtTime(e.v??.3,i+(e.a??.003)),a.gain.exponentialRampToValueAtTime(8e-4,i+t),s.connect(r),r.connect(a),a.connect(e.to_||Or),s.start(i,Math.random()*.8),s.stop(i+t+.03),za++,s.onended=()=>{za--,a.disconnect()}}function a1(n=1,t=.42,e=.3,i=0){if(!_t||_t.state!=="running")return;let s=Mi(),r=430*n,a=_t.createOscillator(),o=_t.createOscillator(),l=_t.createGain();a.type="sawtooth",o.type="triangle";let c=i>0?1.5:1.28;for(let h of[a,o])h.frequency.setValueAtTime(r*.92,s),h.frequency.linearRampToValueAtTime(r*c,s+t*.32),h.frequency.linearRampToValueAtTime(r*(i<0?.62:.84),s+t);l.gain.setValueAtTime(1e-4,s),l.gain.linearRampToValueAtTime(e,s+t*.16),l.gain.setValueAtTime(e,s+t*.55),l.gain.exponentialRampToValueAtTime(8e-4,s+t);for(let[h,f,u,d,m]of[[330,920,430,7,1],[2250,1500,900,9,.75],[3100,2700,2400,8,.25]]){let v=_t.createBiquadFilter(),p=_t.createGain();v.type="bandpass",v.Q.value=d,v.frequency.setValueAtTime(h,s),v.frequency.linearRampToValueAtTime(f,s+t*.45),v.frequency.linearRampToValueAtTime(u,s+t),p.gain.value=m*2.2,a.connect(v),o.connect(v),v.connect(p),p.connect(l)}l.connect(Xs),a.start(s),o.start(s),a.stop(s+t+.02),o.stop(s+t+.02),a.onended=()=>l.disconnect()}var o1=.62,zr=null,bf=0,l1=null,ka=null,Ua=[];function up(n){return l1||=(async()=>{for(let t=0;t<4;t++)try{let e=await fetch(n);if(!e.ok)throw new Error(e.status);let i=await e.arrayBuffer(),s=globalThis.OfflineAudioContext||globalThis.webkitOfflineAudioContext,r=new s(1,4410,44100),a=await new Promise((h,f)=>{r.decodeAudioData(i,h,f)?.catch?.(f)}),o=a.getChannelData(0),l=a.sampleRate*.25|0,c=0;for(;c<l&&Math.abs(o[c])<.3;)c++;return bf=c<l?c/a.sampleRate-50/1e3:0,zr=a,!0}catch{await new Promise(e=>setTimeout(e,1500*(t+1)))}return!1})()}function Vi(n,t={}){let e=pf[n];if(!zr||!e)return 0;let i=Mi()+(t.w||0),s=t.r||1,r=Math.min(e[1]/1e3,t.cut||99),a=r/(t.to?(s+t.to)/2:s),o=t.v??1,l=_t.createBufferSource(),c=_t.createGain();l.buffer=zr,l.playbackRate.setValueAtTime(s,i),t.to&&l.playbackRate.linearRampToValueAtTime(t.to,i+a),c.gain.setValueAtTime(o,i),(t.cut||t.fade)&&(c.gain.setValueAtTime(o,i+a*.5),c.gain.linearRampToValueAtTime(1e-4,i+a*.98)),l.connect(c);let h=c;return t.x&&_t.createStereoPanner&&(h=_t.createStereoPanner(),h.pan.value=Math.max(-.6,Math.min(.6,t.x)),c.connect(h)),h.connect(t.bus||Xs),l.start(i,bf+e[0]/1e3,r),l.onended=()=>h.disconnect(),a}var c1=new Set("jipai mianhua xiaojuan shaoye cainiao shutong caicha xianggu touyu".split(" ")),h1=new Set("heilun daju menshen chuanzhang gongjue paozhang lianzhang keshui asen shihu yunbao".split(" ")),dp=n=>{let t=7;for(let e of n)t=(t*31+e.charCodeAt(0))%9973;return t},mf=n=>c1.has(n)?1.2:h1.has(n)?.82:.93+dp(n)%15/100;function Gn(n,t="m",e={}){if(!_t||_t.state!=="running"||ts.v<.01)return 0;let i=Mi(),s=e.p?1:0;for(let u=Ua.length-1;u>=0;u--)Ua[u]<i&&Ua.splice(u,1);if(e.f){if(Ua.length>=(s?4:2)||i-(vs.vo??-9)<(s?.14:.3))return 0}else if(i-(vs.vt??-9)<.06)return 0;if(e.gap){if(i-(vs["g"+t]??-9)<e.gap)return 0;vs["g"+t]=i}if(vs[e.f?"vo":"vt"]=i,!zr)return["m","c","ok","tr"].includes(t)&&a1(mf(n)*(t==="tr"?1.25:1),t==="tr"?.2:.38,.17*(e.v??1),t==="ok"?1:0),.38;let r=dp(n),a=mf(n),o=qs(.965,1.04)*(e.r||1),l=e.v??1,c=e.x||0,h=e.w||0,f=0;return t==="m"?f=Vi(n+".m",{r:o,v:l,x:c,w:h,fade:e.fade}):t==="c"?f=Vi(n+".c",{r:o,v:l,x:c,w:h}):t==="tr"?f=Vi("trill"+r%6,{r:a*o,v:l*.9,x:c,w:h}):t==="hi"?f=Vi("hiss"+r%6,{r:Math.sqrt(a)*o,v:l*.85,x:c,w:h}):t==="gr"?f=Vi("growl"+r%3,{r:a*o,v:l,x:c,w:h,fade:1}):t==="yo"?f=Vi("yowl"+r%4,{r:Math.sqrt(a)*o,v:l,x:c,w:h}):t==="ow"?f=Vi(n+".m",{r:1.24*o,cut:.2,v:l*.7,x:c,w:h}):t==="ko"?f=Vi(n+".m",{r:.96*o,to:.7,v:l*.85,x:c,w:h,fade:1}):t==="ok"&&(Vi("trill"+r%6,{r:a*o,v:l*.7,x:c,w:h}),f=.2+Vi(n+".m",{r:1.06*o,v:l,x:c,w:h+.2})),Ua.push(i+h+f),h+f}function Ba(n,t="m",e={}){n.slice(0,e.n||4).forEach((i,s)=>setTimeout(()=>{vs.vt=-9,Gn(i,t,{v:.8-s*.1,x:(s&1?1:-1)*.15*s,...e})},(e.w||0)*1e3+s*170+Math.random()*90))}function vf(n,t=.9){if(!n){if(ka){let{s:a,g:o}=ka,l=Mi();ka=null,o.gain.cancelScheduledValues(l),o.gain.setTargetAtTime(0,l,.16),a.stop(l+1)}return}if(ka||!zr||!_t||_t.state!=="running")return;let e=pf.purr,i=_t.createBufferSource(),s=_t.createGain(),r=Mi();i.buffer=zr,i.loop=!0,i.loopStart=bf+e[0]/1e3,i.loopEnd=i.loopStart+e[1]/1e3,i.playbackRate.value=.8+mf(n)*.24,s.gain.setValueAtTime(0,r),s.gain.linearRampToValueAtTime(t,r+.3),i.connect(s),s.connect(Xs),i.start(r,i.loopStart+Math.random()*1.5),i.onended=()=>s.disconnect(),ka={s:i,g:s}}var ti=(n,t,e,i)=>n.forEach((s,r)=>Pt(s,e,{...i,w:r*t+(i?.w||0)})),f1={tap(){Pt(900,.05,{v:.12,to:1300})},back(){Pt(700,.06,{v:.1,to:480})},no(){Pt(220,.12,{v:.16,y:"square",to:170})},buy(){Dt(900,.09,{v:.35,q:.8}),Pt(180,.1,{v:.3,to:90}),ti([1046,1568],.05,.14,{v:.14,y:"triangle",w:.03})},sell(){ti([1318,988,784],.06,.15,{v:.15,y:"triangle"}),Dt(3e3,.1,{v:.1})},roll(){for(let n=0;n<5;n++)Dt(700+n*120,.07,{v:.25,w:n*.035,q:1})},levelup(){ti([523,659,784,1046],.07,.3,{v:.16,y:"triangle"}),Dt(5e3,.4,{v:.05,y:"highpass"})},equip(){Pt(520,.08,{v:.2,y:"triangle"}),Pt(1040,.16,{v:.16,w:.06,y:"triangle"}),Dt(4e3,.06,{v:.14})},combine(){ti([659,880,1318],.06,.25,{v:.17,y:"triangle"}),Dt(6e3,.3,{v:.08,y:"highpass"})},pick(){Pt(420,.09,{v:.16,to:760})},drop(){Pt(300,.08,{v:.24,to:130}),Dt(500,.05,{v:.2})},battle(){Pt(70,.7,{v:.6,to:42}),Dt(300,.5,{v:.35,to:120});for(let n=0;n<6;n++)Pt(150,.12,{v:.35,to:80,w:.22+n*.085}),Dt(1800,.04,{v:.14,w:.22+n*.085});Pt(660,.9,{v:.12,w:.74,vib:[6,9],y:"triangle"}),Pt(990,.9,{v:.08,w:.74,y:"triangle"})},win(){ti([523,659,784,1046,1318],.09,.4,{v:.17,y:"triangle"}),ti([262,392],.18,.5,{v:.2})},lose(){ti([440,392,330,247],.14,.4,{v:.16,y:"triangle"})},champ(){for(let n=0;n<3;n++)ti([523,659,784,1046,1318,1568],.08,.5,{v:.14,y:"triangle",w:n*.5});for(let n=0;n<8;n++)Dt(qs(2e3,6e3),.3,{v:.12,w:n*.18})},hit(){Dt(1500,.05,{v:.16,to:700}),Pt(210,.05,{v:.14,to:120})},crit(){Dt(2400,.09,{v:.26,to:800}),Pt(320,.1,{v:.24,to:90,y:"square"})},shoot(){Pt(620,.07,{v:.07,to:320})},shoot2(){Pt(880,.1,{v:.06,to:1400})},jump(){Pt(260,.14,{v:.1,to:620})},swipe(){Dt(2600,.1,{v:.2,to:900})},slash(){Dt(3800,.08,{v:.2,to:1200,q:2})},claw(){for(let n=0;n<3;n++)Dt(3200-n*500,.09,{v:.24,w:n*.025,to:900,q:2});Pt(120,.16,{v:.35,to:55})},box(){Pt(150,.13,{v:.55,to:58}),Dt(420,.13,{v:.5,q:.7,to:160}),Dt(1600,.05,{v:.16,w:.05}),Vi("box"+(Math.random()*3|0),{v:.8,bus:Or})},poof(){Dt(900,.18,{v:.2,to:300,q:.6})},pop(){Pt(700,.05,{v:.12,to:1100})},boing(){Pt(190,.18,{v:.2,to:420,vib:[28,40]})},fall(){Pt(1200,.55,{v:.1,to:260})},slam(){Pt(95,.5,{v:.9,to:32}),Dt(240,.4,{v:.7,to:70,q:.5}),Dt(1400,.12,{v:.25})},boom(){Pt(110,.38,{v:.6,to:36}),Dt(500,.35,{v:.5,to:90,q:.5})},thump(){Pt(150,.14,{v:.4,to:60}),Dt(700,.06,{v:.2})},rumble(){Pt(62,.6,{v:.5,to:45,vib:[18,8]}),Dt(200,.5,{v:.4,to:420})},splash(){Dt(900,.32,{v:.34,to:2400,q:.6}),Dt(400,.2,{v:.2,to:200})},squirt(){Dt(1800,.25,{v:.28,to:600,q:1.5}),Pt(300,.16,{v:.1,to:130})},wave(){Dt(500,.7,{v:.36,to:1800,q:.5,a:.15})},bubble(){for(let n=0;n<5;n++)Pt(qs(300,700),.07,{v:.1,to:qs(700,1200),w:n*.06})},sizzle(){Dt(5200,.4,{v:.14,y:"highpass"})},spray(){Dt(5200,.35,{v:.16,a:.04})},buoy(){Pt(330,.12,{v:.2,to:500}),Dt(900,.16,{v:.16,w:.04})},gong(){for(let[n,t]of[[196,.34],[293,.18],[466,.12],[689,.09],[1040,.05]])Pt(n,1.5,{v:t,to:n*.985,vib:[5,n*.006]});Dt(2600,.1,{v:.14})},clang(){for(let n of[620,933,1480,2210])Pt(n,.3,{v:.09,y:"triangle"});Dt(3e3,.05,{v:.2})},door(){Pt(85,.35,{v:.6,to:48}),Dt(300,.25,{v:.45,to:120});for(let n of[520,790])Pt(n,.5,{v:.07,w:.03,y:"triangle"})},glass(){for(let n=0;n<7;n++)Pt(qs(2200,5200),qs(.08,.22),{v:.08,w:qs(0,.08),y:"triangle"});Dt(6e3,.14,{v:.2,y:"highpass"})},knife(){Pt(3100,.1,{v:.1,to:2500,y:"triangle"}),Dt(5200,.05,{v:.15})},can(){Pt(900,.12,{v:.16,to:620,y:"square"}),Dt(2400,.07,{v:.2})},coin(){Pt(1760,.1,{v:.07,y:"triangle"}),Pt(2637,.16,{v:.06,w:.03,y:"triangle"})},fish(){ti([988,1318],.07,.22,{v:.16,y:"triangle"})},shield(){Pt(440,.25,{v:.12,to:660,y:"triangle"}),Pt(660,.3,{v:.08,w:.05,y:"triangle"})},bless(){ti([784,988,1175,1568],.06,.4,{v:.09})},soft(){ti([880,1108,1318],.05,.25,{v:.09})},charm(){ti([659,880,1108,1318],.08,.35,{v:.1,vib:[7,12]})},lucky(){ti([784,1046,1318,1568,2093],.06,.3,{v:.11,y:"triangle"})},shakebox(){for(let n=0;n<5;n++)Dt(2400,.03,{v:.22,w:n*.05,q:3})},string(){ti([523,622,784,932],.05,.5,{v:.1,y:"sawtooth"})},drum(){Pt(180,.2,{v:.5,to:75}),Dt(900,.05,{v:.2})},firework(){Pt(500,.25,{v:.1,to:1600}),Dt(3e3,.4,{v:.2,w:.2,to:900})},bugle(){[392,523,659,523,784].forEach((n,t)=>Pt(n,.16,{v:.12,y:"sawtooth",w:t*.1}))},beam(){Pt(1400,.5,{v:.1,to:700,y:"sawtooth"}),Pt(2100,.5,{v:.07,to:1050}),Dt(4200,.4,{v:.1})},flash(){Dt(3e3,.35,{v:.5,to:500,q:.4}),Pt(2600,.7,{v:.06})},whoosh(){Dt(700,.35,{v:.28,to:2200,q:1,a:.1})},zap(){Pt(1800,.09,{v:.12,to:300,y:"sawtooth"}),Dt(5e3,.07,{v:.16})},power(){Pt(200,.35,{v:.2,to:620,y:"sawtooth"})},paper(){Dt(4200,.07,{v:.13,q:.8})},leaf(){Dt(3200,.09,{v:.14,to:5200})},wind(){Dt(600,.9,{v:.26,to:1500,q:1.2,a:.2})},ghost(){Pt(520,.8,{v:.1,to:780,vib:[5,24]}),Pt(780,.8,{v:.06,to:390,vib:[6,20]})},soul(){Pt(900,.2,{v:.07,to:450})},snore(){Vi("purr",{cut:1.5,r:.78,v:1})||Dt(180,.7,{v:.3,to:320,q:4,a:.25})},yawn(){Vi("keshui.m",{r:.8,to:.7,v:.9,fade:1})},growl(){Pt(110,.5,{v:.2,y:"sawtooth",vib:[26,16]}),Dt(500,.4,{v:.12})},clue(){ti([1318,1760],.08,.2,{v:.12,y:"triangle"})},swat(){Dt(1800,.06,{v:.3,to:500}),Pt(240,.1,{v:.25,to:100})},scare(){Pt(300,.2,{v:.25,to:1100,y:"square"})},motor(){Pt(95,.8,{v:.2,to:150,y:"sawtooth"}),Dt(900,.8,{v:.16,q:.6,a:.1})},revive(){ti([392,523,659,784,1046],.07,.5,{v:.12,vib:[5,8]})},star2(){ti([659,784,988,1318],.07,.35,{v:.15,y:"triangle"}),Dt(6e3,.4,{v:.07,y:"highpass"})},star3(){ti([523,659,784,1046,1318,1568,2093],.075,.7,{v:.15,y:"triangle"}),Pt(130,.9,{v:.35,to:65}),Dt(6e3,.9,{v:.1,y:"highpass"})},tick(){Pt(1200,.03,{v:.1})}},u1={hit:45,shoot:50,shoot2:50,coin:40,crit:60,pearl:40,slash:50,paper:45,soul:45};function Lt(n,t){if(!_t||_t.state!=="running"||ts.s<.01)return;let e=performance.now();e-(vs[n]||-999)<(u1[n]??70)||za>46||(vs[n]=e,f1[n]?.())}var d1=[0,2,4,7,9],Ws=(n,t=261.63)=>t*2**((d1[(n%5+5)%5]+12*Math.floor(n/5))/12),p1=[5,,7,6,5,,3,,4,,5,3,2,,,,3,,5,4,3,,2,,1,,2,3,0,,,,],m1=[5,,7,8,9,,8,7,8,,7,5,6,,,,7,,5,4,5,,3,,2,,3,2,0,,,,],g1=[8,,,7,5,,7,,9,,,8,7,,,,8,,7,5,4,,5,,3,,4,5,2,,,,],b1=[3,,4,5,7,,5,,8,,7,,5,,4,,3,,5,,2,,3,2,0,,,,,,,,],v1=[p1,m1,g1,b1],x1=[[0,3,2,3],[0,4,3,0],[3,2,4,3],[2,4,3,0]],Ga={on:!1,mode:"plan",lv:0,step:0,t:0,night:0,start(){this.on||!_t||(this.on=!0,this.t=Mi()+.15,this.step=0,this.timer=setInterval(()=>this.tick(),60))},set(n){this.mode=n},tick(){if(!_t||_t.state!=="running"||ts.m<.01){_t&&(this.t=Math.max(this.t,Mi()+.1));return}for(this.t<Mi()-.5&&(this.t=Mi()+.1);this.t<Mi()+.18;){this.note(this.step,this.t);let n=this.mode==="fight"?116:92;this.t+=60/n/2,this.step++}this.lv+=((this.mode==="fight"?1:0)-this.lv)*.06},pluck(n,t,e,i=.9,s){let r=_t.createOscillator(),a=_t.createOscillator(),o=_t.createGain(),l=_t.createBiquadFilter();r.type="triangle",a.type="sawtooth",r.frequency.value=n,a.frequency.value=n*2.003;let c=_t.createGain();c.gain.value=.16,l.type="lowpass",l.frequency.setValueAtTime(n*7,t),l.frequency.exponentialRampToValueAtTime(n*1.6,t+i*.5),o.gain.setValueAtTime(1e-4,t),o.gain.linearRampToValueAtTime(e,t+.006),o.gain.exponentialRampToValueAtTime(8e-4,t+i),r.connect(l),a.connect(c),c.connect(l),l.connect(o),o.connect(xs),o.connect(Oa),r.start(t),a.start(t),r.stop(t+i),a.stop(t+i),r.onended=()=>o.disconnect()},flute(n,t,e,i){let s=_t.createOscillator(),r=_t.createOscillator(),a=_t.createGain(),o=_t.createGain();s.type="sine",s.frequency.setValueAtTime(n*.985,t),s.frequency.linearRampToValueAtTime(n,t+.05),r.frequency.value=5.2,a.gain.value=n*.008,r.connect(a),a.connect(s.frequency),o.gain.setValueAtTime(1e-4,t),o.gain.linearRampToValueAtTime(e,t+.06),o.gain.setValueAtTime(e,t+i*.7),o.gain.linearRampToValueAtTime(1e-4,t+i),s.connect(o),o.connect(xs),o.connect(Oa),s.start(t),r.start(t),s.stop(t+i+.02),r.stop(t+i+.02),s.onended=()=>o.disconnect()},drum(n,t,e,i,s){let r=_t.createOscillator(),a=_t.createGain();r.frequency.setValueAtTime(t,n),r.frequency.exponentialRampToValueAtTime(e,n+i),a.gain.setValueAtTime(s,n),a.gain.exponentialRampToValueAtTime(8e-4,n+i),r.connect(a),a.connect(xs),r.start(n),r.stop(n+i+.02),r.onended=()=>a.disconnect()},hat(n,t,e,i){let s=_t.createBufferSource(),r=_t.createBiquadFilter(),a=_t.createGain();s.buffer=vc,r.type="highpass",r.frequency.value=t,a.gain.setValueAtTime(i,n),a.gain.exponentialRampToValueAtTime(8e-4,n+e),s.connect(r),r.connect(a),a.connect(xs),s.start(n,Math.random()*.8),s.stop(n+e+.02),s.onended=()=>a.disconnect()},note(n,t){let e=n/32|0,i=n%32,s=v1[e%4],r=x1[e%4],a=this.lv,o=e%16>11?293.66:261.63,l=s[i],c=r[i/8|0],h=e%8===7&&this.mode!=="fight";l!==void 0&&!h&&(this.pluck(Ws(l,o),t,.2,1.1),e%4>=2&&this.flute(Ws(l,o)*2,t,.035+a*.02,.42),a>.5&&Math.random()<.5&&this.pluck(Ws(l,o)*2,t+.01,.06,.4)),i%8===0&&this.pluck(Ws(c,o/4),t,.3,1.6),i%4===2&&this.pluck(Ws(c+2,o/2),t,.075,.7),i%8===6&&this.pluck(Ws(c+4,o/2),t,.06,.6),i%8===4&&this.drum(t,1150,980,.05,.05+a*.04),i%16===14&&this.drum(t,860,760,.05,.05),a>.15&&(i%4===0&&this.drum(t,130,46,.2,.42*a),i%8===4&&(this.hat(t,1600,.12,.16*a),this.drum(t,220,130,.12,.2*a)),this.hat(t,7e3,.04,(i&1?.035:.06)*a),i%16>12&&this.drum(t,300-i%16*8,110,.1,.16*a),i%4===2&&this.pluck(Ws(c,o/4),t,.2*a,.3))}};var _c=["","#b98549","#5f9a4c","#3f7fc0","#9a5fc0","#e8a520"];var yc=class{constructor(t){this.app=t,this.A=t.arena,this.w=t.world,this.view=0,this.speed=t.cfg.speed||1,this.build(),this.input()}get me(){return this.m.players[0]}build(){let t=(i,s="tap")=>r=>{Lt(s),i(r)},e=this.el=M("div#x",{id:"hud"});this.top=M("header",{id:"top"},M("div.bar",{},this.eRound=M("button.round",{onclick:t(()=>this.roundInfo()),"aria-label":"\u56DE\u5408\u8CC7\u8A0A"}),this.eHome=M("div.hp"),M("button.sq",{onclick:t(()=>this.app.settings()),"aria-label":"\u8A2D\u5B9A"},Qe("gear"))),this.ePl=M("div",{id:"players"})),this.eTr=M("div",{id:"traits"}),this.eIt=M("div",{id:"items"}),this.eGo=M("button.btn.red",{id:"go",onclick:()=>this.go()},M("b",{},"\u958B\u6230"),M("small")),this.eXp=M("button.btn.green.xp",{onclick:()=>this.buyXp(),"aria-label":"\u8CB7\u7D93\u9A57"}),this.eRoll=M("button.btn.blue.roll",{onclick:()=>this.reroll(),"aria-label":"\u63DB\u4E00\u6279\u8C93"}),this.eGold=M("div.gold"),this.eLock=M("button.sq.lock",{onclick:()=>{this.me.lock=!this.me.lock,Lt("tap"),this.shop(),this.save()},"aria-label":"\u9396\u4F4F\u5546\u5E97"}),this.eCards=M("div.cards"),this.eSell=M("div.sell",{},M("b",{},"\u9001\u990A"),M("span")),this.eShop=M("section",{id:"shop"},M("div.grille"),M("div.acts",{},this.eXp,this.eGold,this.eLock,this.eRoll),this.eCards,this.eSell),this.eSp=M("button.btn.blue",{onclick:()=>this.setSpeed(),"aria-label":"\u901F\u5EA6"}),this.eBar=M("div",{id:"fightbar"},this.eSp,this.eFoe=M("div.vs"),M("button.btn.blue",{onclick:t(()=>this.chart(!0)),"aria-label":"\u50B7\u5BB3\u7D71\u8A08"},Qe("chart")),M("button.btn.blue",{onclick:t(()=>this.skip()),"aria-label":"\u76F4\u63A5\u770B\u7D50\u679C"},Qe("fast"))),this.eScout=M("div",{id:"scout"}),this.ePanel=M("aside",{id:"panel"}),this.eChart=M("aside",{id:"chart"}),e.append(this.top,this.eTr,this.eIt,this.eGo,this.eShop,this.eBar,this.eScout,this.eChart,this.ePanel),ge("#app").append(e),e.hidden=!0}layout(){let t=innerWidth,e=innerHeight,i=t/e>1.05,s=this.el.hidden,r=this.state==="fight",a=document.body.classList,o=A=>A.getBoundingClientRect();if(a.toggle("wide",i),a.toggle("tiny",!i&&e<620),s){this.w.region(i?{x:t*.3,y:e*.1,w:t*.68,h:e*.84,bench:!0}:{x:3,y:e*.3,w:t-6,h:e*.4,bench:!0});return}let l=this.eShop.offsetHeight;this.el.style.setProperty("--sh",l+"px");let c=this.ePanel.classList.contains("on"),h=c?this.ePanel.offsetHeight+8:0,f=r&&this.chartOn?this.eChart.offsetHeight+8:0,u=this.view?this.eScout.offsetHeight+16:0,d=ge("#coach.on"),m=3,v=t-6,p,g;if(i){let A=e<520?130:200;m=A,v=c?Math.max(200,o(this.ePanel).left-A-14):t-A*2,p=e<520?44:58,g=r?e-76:u?e-u:e-l-4}else p=o(this.top).bottom+30,g=r?e-Math.max(76+f,h):u?e-Math.max(u,h):Math.min(o(this.eGo).top,e-l-40)+4;d&&(p=Math.max(p,o(d).bottom+(i?24:34)));let x=Math.max(90,g-p);this.w.region({x:m,y:p,w:v,h:x,bench:!r||!i&&x>v*.8})}guide(t){let e=this.m,i=this.me,s=o=>o?.getBoundingClientRect(),r=o=>o&&[o.left+o.width/2,o.top+o.height/2],a=o=>{let[l,c,h]=this.A.constructor.slot(o);return this.w.toScreen(l,c+.35,h)};if(this.state!=="plan"||this.view)return null;if(t==="#shop"){let o=s(ge(".card:not(.sold):not(.poor)",this.eCards));return o&&{r:o,a:r(o)}}if(t==="bench"){let o=e.bench(i)[0],l=o&&Ft[o.id].r>1,c=(l?[14,15,13,16,20,21]:[2,3,1,4,8,9]).find(h=>!e.at(i,h));return o&&{a:a(o.pos),b:a(c??2)}}if(t==="#go"){let o=s(this.eGo);return{r:o,a:r(o)}}if(t==="#items"){let o=s(ge(".it",this.eIt)),l=e.board(i)[0];return o&&{r:o,a:r(o),b:l&&a(l.pos)}}return{r:s(ge(t))}}start(t,e){this.m=e?new Ur({load:e}):new Ur({level:t}),this.el.hidden=!1,this.over=!1,this.view=0,this.app.cfg.tut||=0,this.plan(!0)}quit(){document.body.classList.remove("scouting","fight"),this.el.hidden=!0,this.state="off",this.close(),this.A.endFight(),Ga.set("plan")}save(){try{localStorage.setItem("xmzq_save",JSON.stringify(this.m.save()))}catch{}}foe(){let t=this.m.foeOf(0);return t<0?null:this.m.players[t]}sky(){let[t,e]=this.m.name();return Math.min(5,t<=1?0:t-2+(e-1)/5+.3)}plan(t){this.state="plan",this.busy=!1,document.body.classList.remove("fight"),this.A.endFight(),this.view=0,document.body.classList.remove("scouting"),this.eScout.className="",this.eChart.className="",Ga.set("plan");let[e,i]=this.m.name(),s=this.foe();this.w.setSky(this.sky(),t),this.w.clan("me",s?s.clan:"foe"),this.sync(t?{quiet:!0}:{back:!0}),this.render(),this.layout(),this.save(),this.app.load(this.m.players.flatMap(r=>r.units.map(a=>a.id))),this.me.choose.length?setTimeout(()=>this.choose(),t?200:450):this.tut();for(let r of this.me.units)this.app.seen(r.id,r.star)}list(t=this.me){let e=t.units.map(i=>({key:(t===this.me?"m":"s"+t.i+"_")+i.uid,id:i.id,star:i.star,items:i.items,pos:i.pos,team:0}));if(t===this.me){let i=this.foe(),s=i?this.m.side(i):this.m.wildSide();this.foeSide=s,s.units.forEach((r,a)=>e.push({key:"f"+a,id:r.id,star:r.star,items:r.items,pos:r.hex,team:1}))}return e}sync(t){let e=this.m.players[this.view];this.A.sync(this.list(e),t)}async go(){if(this.state!=="plan"||this.busy)return;if(this.view&&this.scout(0),this.me.choose.length){this.choose();return}let t=this.me,e=this.m.board(t).length,i=this.m.cap(t);if(!e){this.toast("\u5148\u628A\u8C93\u62D6\u5230\u68CB\u76E4\u4E0A"),Lt("no");return}if(e<i&&this.m.bench(t).length&&!this.warned){this.warned=this.m.round,this.toast(`\u5834\u4E0A\u9084\u80FD\u518D\u653E ${i-e} \u96BB\u3002\u518D\u6309\u4E00\u6B21\u5C31\u958B\u6253`),Lt("no");return}this.warned=0,this.busy=!0,this.close(),this.app.coach(),this.save(),Lt("battle"),this.state="fight",document.body.classList.add("fight"),this.layout(),this.A.select(null);let s=this.m.fight();this.f=s,this.banner("\u958B\u6230",this.foe()?.n||"\u5929\u6575\u4F86\u4E86"),Ga.set("fight"),this.A.speed=this.speed,this.setSpeed(this.speed),this.vs(),this.A.fight(s.bt,s.bt.units.filter(r=>r.team===0),this.foeSide.units.map(r=>r.uid),r=>this.done(r)),this.coins=0,this.A.onCoin=r=>{r===0&&this.coins++},this.A.onWin=r=>{Lt(r===0?"win":"lose");let a=this.A.b,o=a?a.units.filter(c=>c.team===0&&!c.def.foe):[],l=o.filter(c=>c.alive).sort((c,h)=>h.star*9+h.def.c-c.star*9-c.def.c).map(c=>c.id);r===0?Ba(l,"m",{w:.3,n:3}):o.length&&Ba([o[0].id],"ko",{w:.45})},this.chartOn&&this.chart(!1,!0)}skip(){let t=this.A.b;if(!(!t||t.win!==null)){t.quiet=!0,t.run(),t.quiet=!1,this.A.pr.length=0;for(let[e,i]of this.A.bu.entries())t.units[e].alive||(i.out=!0,i.alpha=0);this.A.finish(t.win)}}setSpeed(t){this.speed=typeof t=="number"?t:this.speed>=3?1:this.speed+1,this.app.cfg.speed=this.speed,this.app.saveCfg(),this.A.speed=this.speed,Se(this.eSp,M("b",{},this.speed+"\xD7")),typeof t!="number"&&Lt("tap")}vs(){let t=this.foe();Se(this.eFoe,M("span",{},"\u4F60"),M("b.n0"),M("i",{},"\u5C0D"),M("b.n1"),M("span",{},t?t.n:"\u5929\u6575"))}done(t){let e=this.me.hp,i=this.m.settle(),s=i.find(u=>u.a===0||u.b===0&&!u.ghost),r=this.me;this.res=s;let a=s.win===0;this.render();let o=M("div.result"+(a?".win":".lose"),{onclick:()=>this.after()}),l=t.units.filter(u=>u.team===1&&!u.alive&&!u.def.fish).length,c=t.units.filter(u=>u.team===0&&!u.alive&&!u.def.fish).length;o.append(M("h2",{},a?"\u5B88\u4F4F\u5730\u76E4":s.win<0?"\u6253\u6210\u5E73\u624B":"\u5730\u76E4\u88AB\u6436\u4E86")),o.append(M("p",{},s.b===-1||s.drop?a?"\u8D95\u8DD1\u4E86\u5929\u6575":"\u5929\u6575\u592A\u5147\u4E86":`\u88DD\u7BB1 ${l}\uFF0C\u88AB\u88DD ${c}`)),e!==r.hp&&o.append(M("p.hurt",{},Qe("home"),`\u5730\u76E4 ${e} \u2192 ${Math.max(0,r.hp)}`));let h=[];this.coins&&h.push(["\u64BF\u5230\u7684\u9B5A",this.coins]),s.drop?.gold&&h.push(["\u6230\u5229\u54C1",s.drop.gold]),h.length&&o.append(M("p",{},h.map(([u,d])=>M("span.g",{},u,Gi("+"+d))))),s.drop&&o.append(M("div.loot",{},[...s.drop.parts,...s.drop.full].map((u,d)=>M("span",{style:{animationDelay:d*.12+"s"}},Ye(u),ai(u)))));let f=s.stats.filter(u=>u.team===0).sort((u,d)=>d.p+d.m+d.t-u.p-u.m-u.t)[0];f&&f.p+f.m>50&&o.append(M("p.mvp",{},mi(f.id),M("span",{},`\u51FA\u529B\u6700\u591A\uFF1A${Ft[f.id].n}\u3000${Math.round(f.p+f.m+f.t)}`))),o.append(M("small",{},"\u9EDE\u4E00\u4E0B\u7E7C\u7E8C")),this.modal(o,"res"),this.stats=s.stats,this.chartOn&&this.chart(),clearTimeout(this.tm),this.tm=setTimeout(()=>this.after(),s.drop?4200:3e3)}after(){if(clearTimeout(this.tm),!(this.state!=="fight"||!this.res)){if(this.res=null,this.close(),this.m.over){this.finish();return}this.m.next(),this.plan()}}async finish(){let t=this.m,e=this.me;if(this.state="over",localStorage.removeItem("xmzq_save"),t.alive().length>1)for(let i=0;i<40&&t.alive().length>1;i++)t.round++,t.begin(),t.fight(!0),t.settle();this.app.record(e.place,t),Lt(e.place===1?"champ":e.place<=4?"win":"lose"),!(e.place===1&&(this.A.party(5),Ba(this.m.board(e).map(i=>i.id),"ok",{w:.5,n:6}),Ba(this.m.board(e).map(i=>i.id).reverse(),"c",{w:2.1,n:5}),this.banner("\u6574\u689D\u5DF7\u5B50","\u90FD\u662F\u4F60\u7684",3.6),await new Promise(i=>setTimeout(i,3500)),this.state!=="over"||this.m!==t))&&(document.body.classList.remove("fight"),this.app.result(t))}buy(t){let e=this.me,i=e.shop[t];if(this.state!=="plan"||!i||this.view){this.view&&this.scout(0);return}if(e.gold<Ft[i].c){Lt("no"),this.shake(this.eGold);return}if(!this.m.canBuy(e,t)){Lt("no"),this.toast("\u677F\u51F3\u6EFF\u4E86\uFF0C\u5148\u9001\u990A\u6216\u4E0A\u5834");return}let s=this.m.buy(e,t);Lt("buy"),s?.merges.length||Gn(i,"m",{w:.1,v:.9}),this.gain(s,i),this.app.load([i]),this.tut("buy")}gain(t,e){if(t?.merges.length){let i=t.merges[t.merges.length-1];for(let s of t.merges)this.A.merge(s);this.app.seen(e,i.star),setTimeout(()=>{this.sync(),this.render()},420),this.render()}else this.sync(),this.render();this.save()}buyXp(){let t=this.me;if(this.state!=="plan")return;if(t.lv>=en){this.toast("\u5DF2\u7D93\u6EFF\u7D1A");return}let e=t.lv;if(!this.m.buyXp(t)){Lt("no"),this.shake(this.eGold);return}t.lv>e?(Lt("levelup"),this.toast(`\u5347\u5230 ${t.lv} \u7D1A\uFF0C\u53EF\u4EE5\u653E ${this.m.cap(t)} \u96BB`)):Lt("tap"),this.render(),this.save()}reroll(){let t=this.me;if(this.state==="plan"){if(!this.m.reroll(t)){Lt("no"),this.shake(this.eGold);return}Lt("roll"),this.eCards.classList.remove("in"),this.eCards.offsetWidth,this.render(),this.save()}}sell(t){let e=this.me.units.find(s=>s.uid===t);if(!e)return;let i=this.m.sell(this.me,t);Lt("sell"),Gn(e.id,"m",{w:.12,v:.55,r:.96,fade:1}),this.toast(`${Ft[e.id].n}\u627E\u5230\u65B0\u5BB6\uFF0C\u62FF\u5230 ${i} \u689D\u5C0F\u9B5A\u4E7E`),this.close(),this.sync(),this.render(),this.save()}equip(t,e){let i=this.me.units.find(r=>"m"+r.uid===e.key);if(!i)return!1;let s=this.m.equip(this.me,t,i);return s?(Lt(s!==t?"combine":"equip"),s!==t&&this.toast(`\u5408\u6210\u300C${ai(s)}\u300D`),e.punch(4),this.A.vo(e,"tr",{w:.15}),e.emote?.(1,3,.9),this.A.v.ring(e.x,e.z,1.6,"#ffe08a",{y:e.y+.1}),this.sync(),this.render(),this.save(),!0):(Lt("no"),this.toast(t==="HH"?"\u795E\u79D8\u7D19\u7BB1\u8981\u7D66\u6C92\u5E36\u6771\u897F\u7684\u8C93":t.startsWith("badge_")?"\u4ED6\u672C\u4F86\u5C31\u662F\u9019\u4E00\u5E6B\u7684":"\u4ED6\u8EAB\u4E0A\u653E\u4E0D\u4E0B\u4E86"),!1)}render(){this.m&&(this.head(),this.players(),this.traits(),this.items(),this.shop(),this.goBtn())}head(){let t=this.m,[e,i]=t.name(),s=this.me;Se(this.eRound,M("b",{},`${e}-${i}`),M("span",{},Vd[Math.min(5,Math.round(this.sky()))]),M("i.pips",{},Array.from({length:e===1?3:5},(a,o)=>M("u"+(o+1===i?".now":o+1<i?".past":"")+(e===1||o===4?".wild":"")))));let r=Math.max(s.win,s.lose);Se(this.eHome,Qe("home"),M("b",{},Math.max(0,s.hp)),r>=2?M("span.stk"+(s.win?".w":".l"),{},s.win?`${r} \u9023\u52DD`:`${r} \u9023\u6557`):null)}players(){let t=this.m.foeOf(0),e=[...this.m.players].sort((i,s)=>(s.hp>0)-(i.hp>0)||s.hp-i.hp||i.place-s.place);Se(this.ePl,...e.map(i=>M("button.pog"+(i.i===0?".me":"")+(i.hp<=0?".out":"")+(i.i===t&&i.i?".foe":"")+(i.i===this.view&&i.i?".on":""),{onclick:()=>{Lt("tap"),this.scout(i.i===this.view?0:i.i)},"aria-label":`${i.n}\uFF0C\u5730\u76E4 ${Math.max(0,i.hp)}`,style:{"--c":i.i?Zt[i.clan].col:"#3f8f7a","--h":Math.max(0,i.hp)+"%"}},M("span.disc",{},mi(i.i?Na[i.clan].boss:this.app.cfg.face||"pingan")),M("b",{},i.hp>0?i.hp:"\u642C\u5BB6"))))}traits(){let t=this.m.players[this.view],e=this.m.traits(t);Se(this.eTr,...e.slice(0,12).map(i=>this.chip(i,t))),this.eTr.classList.toggle("many",e.length>4)}chip(t,e){let i=ac[t.lv],s=Zt[t.k];return M("button.chip.l"+t.lv,{style:{"--c":s.col},onclick:()=>{Lt("tap"),this.traitInfo(t.k,e)},"aria-label":`${s.n} ${t.n} \u96BB`},xn(t.k),M("b",{},t.n),M("small",{},i?"/"+i:""),M("em",{},s.n))}items(){let t=this.me;Se(this.eIt,...t.items.map((e,i)=>{let s=M("button.it"+(ke(e)?"":".full"),{"aria-label":ai(e)},Ye(e));return s.addEventListener("pointerdown",r=>this.itemDown(r,e)),s})),this.eIt.classList.toggle("many",t.items.length>6)}goBtn(){let t=this.me,e=this.m.board(t).length,i=this.m.cap(t);this.eGo.lastChild.textContent=`\u4E0A\u5834 ${e}/${i}`,this.eGo.classList.toggle("ready",e>=i)}shop(){let t=this.me,e=this.m;Se(this.eXp,M("span.lvl",{},M("b",{},`${t.lv} \u7D1A`),M("small",{},t.lv<en?`${t.xp}/${Vs[t.lv]}`:"\u6EFF\u7D1A")),M("span.xpb",{},M("i",{style:{width:(t.lv<en?t.xp/Vs[t.lv]*100:100)+"%"}})),t.lv<en?M("span.cost",{},Gi(4)):null);let i=e.income(t);Se(this.eGold,Ye("gold"),M("b",{},t.gold),M("small",{},`\u4E0B\u56DE\u5408 +${i.sum}`)),Se(this.eRoll,Qe("roll"),M("span.cost",{},"\u63DB\u8C93",t.free>0?M("b",{},"\u514D\u8CBB"):Gi(2))),Se(this.eLock,Qe(t.lock?"lock":"unlock")),this.eLock.classList.toggle("on",t.lock),Se(this.eCards,...t.shop.map((s,r)=>{if(!s)return M("div.card.sold",{},M("span",{},"\u9818\u8D70\u4E86"));let a=Ft[s],o=e.copies(t,s,1),l=e.copies(t,s,2),c=o===2,h=t.units.some(u=>u.id===s),f=Object.fromEntries(e.traits(t).map(u=>[u.k,u]));return M("button.card.c"+a.c+(t.gold<a.c?".poor":"")+(c?".up":o||l?".own":""),{style:{"--i":r,"--t":_c[a.c]},onclick:()=>this.buy(r),"aria-label":`${a.n}\uFF0C${a.c} \u689D\u5C0F\u9B5A\u4E7E\uFF0C${Zt[a.o].n}\u3001${Zt[a.h].n}`,oncontextmenu:u=>{u.preventDefault(),this.catInfo(s,1)}},M("span.hole"),mi(s),M("span.front",{},M("b",{},a.n),M("span.tr",{},[a.o,a.h].map(u=>M("i.t"+(f[u]?".has":""),{style:{"--c":Zt[u].col}},xn(u),Zt[u].n))),Gi(a.c,"pr")),c?M("span.tag",{},l===2?"\u8B8A 3 \u661F":"\u8B8A 2 \u661F"):o?M("span.tag.sm",{},o+"/3"):h?M("span.tag.sm",{},"\u6709"):null)})),this.eCards.classList.add("in")}shake(t){t.classList.remove("shk"),t.offsetWidth,t.classList.add("shk")}toast(t){this.app.toast(t)}banner(t,e,i=1.5){let s=M("div.banner",{style:{animationDuration:i+"s"}},M("b",{},t),M("span",{},e));this.el.append(s),setTimeout(()=>s.remove(),i*1e3)}scout(t){if(this.state!=="plan")return;let e=this.m.players[t];t&&e.hp<=0||(this.view=t,this.close(),document.body.classList.toggle("scouting",!!t),this.w.clan(t?e.clan:"me",t?"foe":this.foe()?.clan||"foe"),this.sync({quiet:!0}),this.players(),this.traits(),this.eScout.className=t?"on":"",t&&Se(this.eScout,M("span",{},M("b",{},e.n),`\u3000${e.lv} \u7D1A\u3000`,Gi(e.gold),e.augs.length?M("small",{},"\u6A5F\u7DE3\uFF1A"+e.augs.map(i=>this.m.aug(i).n).join("\u3001")):null),M("button.btn.green",{onclick:()=>{Lt("back"),this.scout(0)}},"\u56DE\u81EA\u5DF1\u5BB6")),this.layout())}close(){let t=this.ePanel.classList.contains("on");this.ePanel.className="",this.A.select(null),this.sel=null,this.app.unmodal(),t&&!this.el.hidden&&this.layout()}panel(t,e=""){Se(this.ePanel,M("button.sq.x",{onclick:()=>{Lt("back"),this.close()},"aria-label":"\u95DC\u9589"},Qe("x")),...[t].flat()),this.ePanel.className="on "+e,this.ePanel.scrollTop=0,this.layout()}live(t){if(this.A.b&&this.A.bu){let c=this.A.bu.indexOf(t);if(c>=0)return this.A.b.units[c]}let e=t.team===0,i=this.m.players[this.view],s=e?this.m.side(i):this.foeSide,r=e?+t.key.replace(/^(m|s\d+_)/,""):null,a=e?i.units.find(c=>c.uid===r):null;if(!e)return new Bs({seed:1,sides:[{units:[]},structuredClone(s)],quiet:!0}).units[+t.key.slice(1)];if(!a)return null;let o=structuredClone(s);return a.pos>=24&&(o.units.push({uid:a.uid,id:a.id,star:a.star,items:[...a.items],hex:23,field:47}),o.traits=Ir(s.units,Ft)),new Bs({seed:1,sides:[o,{units:[]}],quiet:!0}).units.find(c=>c.uid===r)}unitInfo(t){let e=this.live(t),i=Rr(t.id);if(!e)return;this.sel=t,this.A.select(t);let s=t.key[0]==="m"&&this.state==="plan",r=s?this.me.units.find(h=>"m"+h.uid===t.key):null,a=e.items.length?e.items:t.items;i.foe||this.A.poke(t);let o=[["\u751F\u547D",Math.round(e.mhp)],["\u653B\u64CA",Math.round(e.ad)],["\u653B\u901F",e.as.toFixed(2)],["\u5C04\u7A0B",i.r],["\u8B77\u7532",Math.round(e.ar)],["\u9B54\u6297",Math.round(e.mr)],["\u6CD5\u5F37",Math.round(e.ap*100)+"%"],["\u7206\u64CA",Math.round(e.cr)+"%"]],l=s&&r,c=l&&r.items.length?M("button.strip",{onclick:()=>{this.m.strip(this.me,r.uid)?(Lt("equip"),this.close(),this.sync(),this.render(),this.save()):(Lt("no"),this.shake(this.eGold))}},"\u62FF\u4E0B",Gi(2)):null;this.panel([M("div.ph",{},i.foe?M("span.fi",{},"\u5929\u6575"):mi(t.id,"big"),M("div",{},M("h3",{},i.n,i.foe?null:Fr(t.star),i.foe?null:Gi(i.c)),i.foe?M("p",{},i.d):M("div.trs",{},[i.o,i.h].map(h=>M("button.t",{style:{"--c":Zt[h].col},onclick:()=>this.traitInfo(h,this.m.players[t.team?this.m.foeOf(0):this.view])},xn(h),Zt[h].n)))),l?M("button.btn.red.mini",{onclick:()=>this.sell(r.uid)},"\u9001\u990A",Gi("+"+(this.m.price(r.id,r.star)-(r.star>1&&i.c>1?1:0)))):null),M("div.stats.s8",{},o.map(([h,f])=>M("span",{},h,M("b",{},f)))),i.foe?null:M("div.skill",{},M("b",{},i.skill,M("small",{},`\u9B54\u529B ${e.mmx}`)),M("p",{},Gs(i.d,i.v,t.star-1))),a.length?M("div.eq",{},a.map(h=>M("button",{onclick:()=>this.itemInfo(h)},Ye(h),M("span",{},M("b",{},ai(h)),M("small",{},ke(h)?Nr(h):gs(h))))),c):null],"unit")}catInfo(t,e=1){let i=Ft[t];Gn(t),this.panel([M("div.ph",{},mi(t,"big"),M("div",{},M("h3",{},i.n),M("div.trs",{},[i.o,i.h].map(s=>M("button.t",{style:{"--c":Zt[s].col},onclick:()=>this.traitInfo(s)},xn(s),Zt[s].n)),Gi(i.c)))),M("div.skill",{},M("b",{},i.skill,M("small",{},`\u9B54\u529B ${i.m[1]}`)),M("p",{},Gs(i.d,i.v,e-1)))],"unit")}traitInfo(t,e=this.m.players[this.view]){let i=Zt[t],s=(e?this.m.traits(e):[]).find(o=>o.k===t),r=new Set((e?this.m.board(e):[]).map(o=>o.id)),a=new Set((e?e.units:[]).map(o=>o.id));this.A.select(null),this.panel([M("div.ph",{},M("span.tb",{style:{"--c":i.col}},xn(t)),M("div",{},M("h3",{},i.n,M("small",{},i.kind==="o"?"\u5730\u76E4":"\u7FD2\u6027")),M("p",{},s?`\u5834\u4E0A ${s.n} \u96BB`:"\u5834\u4E0A\u6C92\u6709"))),M("p.td",{},Gs(i.d,i.v,s?s.lv-1:-1)),M("div.tiers",{},ac.map((o,l)=>M("span"+(s&&s.lv===l+1?".on":""),{},o+" \u96BB"))),M("div.mem",{},Object.values(Ft).filter(o=>o.o===t||o.h===t).sort((o,l)=>o.c-l.c).map(o=>M("button.c"+o.c+(r.has(o.id)?".on":a.has(o.id)?".bn":""),{style:{"--t":_c[o.c]},onclick:()=>this.catInfo(o.id)},mi(o.id),M("small",{},o.n))))],"trait")}itemInfo(t){let e=ke(t)?vn.map(s=>[s,zi(t,s)]):null,i=new Set(this.me.items);this.panel([M("div.ph",{},Ye(t,"big"),M("div",{},M("h3",{},ai(t)),M("p",{},Nr(t),ke(t)?M("small",{},"\u3000"+gs(t)):null))),ke(t)?null:M("p.td",{},gs(t)),e?M("div.rec",{},e.map(([s,r])=>M("button"+(i.has(s)&&(s!==t||this.me.items.filter(a=>a===t).length>1)?".on":""),{onclick:()=>this.itemInfo(r)},Ye(s),M("i",{},"\uFF1D"),Ye(r),M("span",{},M("b",{},ai(r)),M("small",{},gs(r)))))):t.length===2&&!t.startsWith("b")?M("p.from",{},Ye(t[0]),ai(t[0]),M("i",{},"\uFF0B"),Ye(t[1]),ai(t[1])):null],"itemp")}roundInfo(){let t=this.m,[e,i]=t.name(),s=this.me,r=t.income(s),a=Da[s.lv];this.panel([M("h3",{},`\u7B2C ${e} \u968E\u6BB5\uFF0C\u7B2C ${i} \u56DE\u5408`),M("p.td",{},this.foe()?`\u9019\u56DE\u5408\u7684\u5C0D\u624B\u662F${this.foe().n}\u3002`:"\u9019\u56DE\u5408\u5C0D\u4ED8\u5929\u6575\uFF0C\u6253\u8D0F\u6703\u6389\u88DD\u5099\u6750\u6599\u3002"),M("div.stats",{},M("span",{},"\u4E0B\u56DE\u5408\u6536\u5165",M("b",{},r.sum)),M("span",{},"\u57FA\u672C",M("b",{},r.base)),M("span",{},"\u5229\u606F",M("b",{},r.it)),M("span",{},"\u9023\u52DD\u9023\u6557",M("b",{},r.sk))),M("p.td",{},`${s.lv} \u7D1A\u63DB\u8CA8\u6642\uFF0C\u4E00\u5230\u4E94\u5143\u8C93\u7684\u6A5F\u7387\uFF1A`),M("div.odds",{},a.map((o,l)=>M("span",{style:{"--t":_c[l+1]}},M("b",{},o+"%"),M("small",{},`${l+1} \u5143`)))),s.augs.length?M("div.eq",{},s.augs.map(o=>{let l=t.aug(o);return M("button",{},M("span.tier.t"+l.t,{},lf[l.t]),M("span",{},M("b",{},l.n),M("small",{},l.d)))})):null],"rnd")}choose(){let t=this.me,e=t.choose[0];if(!e)return;this.close();let i=s=>{Lt("equip");let r=this.m.choose(t,s);this.app.unmodal();for(let a of r.units)this.app.load([a.id]),this.gain(a,a.id);if(this.sync(),this.render(),this.save(),r.k==="aug"){let a=this.m.aug(r.id);this.toast(`\u6A5F\u7DE3\uFF1A${a.n}`),Lt("bless")}t.choose.length?setTimeout(()=>this.choose(),350):this.tut()};e.k==="aug"?this.modal(M("div.choose",{},M("h2",{},"\u6A5F\u7DE3"),M("p",{},"\u6233\u4E00\u683C\uFF0C\u6548\u679C\u6574\u5C40\u6709\u6548"),M("div.opts",{},e.o.map((s,r)=>{let a=this.m.aug(s);return M("button.aug.t"+a.t,{onclick:()=>i(r),style:{"--i":r}},M("span.hole",{},a.badge?xn(a.badge):Qe(a.gold?"heart":a.parts||a.pickFull?"box":a.t===3?"trophy":"paw")),M("b",{},a.n),M("small",{},a.d),M("em",{},lf[a.t]))})),M("div.row",{},e.re?M("button.btn.blue",{onclick:()=>{this.m.rechoose(t),Lt("roll"),this.save(),this.choose()}},Qe("roll"),"\u63DB\u4E00\u6279\uFF08\u4E00\u6B21\uFF09"):null,M("button.btn.green",{onclick:()=>this.peek()},"\u5148\u770B\u76E4\u9762"))),"pick"):e.k==="pick"?this.modal(M("div.choose",{},M("h2",{},"\u5DF7\u53E3\u7684\u7D19\u7BB1"),M("p",{},"\u6709\u4EBA\u7559\u4E86\u4E09\u500B\u7BB1\u5B50\uFF0C\u9078\u4E00\u500B\u5E36\u8D70"),M("div.opts",{},e.o.map((s,r)=>M("button.aug.boxp",{onclick:()=>i(r),style:{"--i":r,"--t":_c[Ft[s.id].c]}},M("span.pic",{},mi(s.id,"big"),Ye(s.item)),M("b",{},Ft[s.id].n),M("small",{},`${Zt[Ft[s.id].o].n}\u30FB${Zt[Ft[s.id].h].n}`),M("em",{},ai(s.item))))),M("div.row",{},M("button.btn.green",{onclick:()=>this.peek()},"\u5148\u770B\u76E4\u9762"))),"pick"):this.modal(M("div.choose",{},M("h2",{},"\u6311\u4E00\u4EF6\u88DD\u5099"),M("div.opts",{},e.o.map((s,r)=>M("button.aug.itp",{onclick:()=>i(r),style:{"--i":r}},Ye(s,"big"),M("b",{},ai(s)),M("small",{},Nr(s)),M("small",{},gs(s))))),M("div.row",{},M("button.btn.green",{onclick:()=>this.peek()},"\u5148\u770B\u76E4\u9762"))),"pick")}peek(){this.app.unmodal(),this.eGo.classList.add("wait"),this.eGo.firstChild.textContent="\u56DE\u53BB\u9078";let t=()=>{this.eGo.classList.remove("wait"),this.eGo.firstChild.textContent="\u958B\u6230"};this.unpeek=t}modal(t,e){this.unpeek?.(),this.unpeek=null,this.app.modal(t,e)}chart(t,e){if(t&&(this.chartOn=!this.chartOn),this.eChart.className=this.chartOn?"on":"",(t||e)&&setTimeout(()=>this.layout()),!this.chartOn)return;this.ck||="d";let i=this.A.b?this.A.b.units.filter(o=>o.team===0&&!o.def.fish).map(o=>({id:o.id,star:o.star,p:o.s.p,m:o.s.m,t:o.s.t,tank:o.s.tank,heal:o.s.heal,alive:o.alive})):(this.stats||[]).filter(o=>o.team===0),s=o=>this.ck==="d"?o.p+o.m+o.t:this.ck==="k"?o.tank:o.heal,r=i.sort((o,l)=>s(l)-s(o)).slice(0,9),a=Math.max(1,...r.map(s));Se(this.eChart,M("div.tabs",{},[["d","\u50B7\u5BB3"],["k","\u627F\u53D7"],["h","\u6CBB\u7642"]].map(([o,l])=>M("button"+(o===this.ck?".on":""),{onclick:()=>{this.ck=o,Lt("tap"),this.chart()}},l))),M("div.crs",{},r.map(o=>M("div.cr"+(o.alive===!1?".out":""),{},mi(o.id),M("span",{},(this.ck==="d"?[["p",o.p],["m",o.m],["w",o.t]]:[[this.ck,s(o)]]).map(([l,c])=>M("i."+l,{style:{"--n":c/a*100+"%"}}))),M("b",{},Math.round(s(o)))))))}tick(t){if(this.state==="fight"&&this.A.b&&t-(this.lt||0)>.25){this.lt=t;let e=this.A.b,i=s=>e.units.filter(r=>r.team===s&&r.alive&&!r.def.fish).length;ge(".n0",this.eFoe).textContent=i(0),ge(".n1",this.eFoe).textContent=i(1),this.chartOn&&this.chart(),this.sel&&!this.sel.out&&this.ePanel.classList.contains("unit")}}input(){let t=this.w.r.domElement,e=null,i=()=>{clearTimeout(e?.hold),this.A.petting&&(this.A.pet(null),vf())},s=()=>{i(),e=null,this.dragging=!1,this.eShop.classList.remove("selling"),this.A.glow(-1)},r=52;t.addEventListener("pointerdown",o=>{if(this.app.wake(),!["plan","fight","off"].includes(this.state)||e)return;this.A.look(o.clientX,o.clientY);let l=this.A.pick(o.clientX,o.clientY,innerWidth<600?38:52);e={id:o.pointerId,x:o.clientX,y:o.clientY,a:l,t:performance.now(),own:l&&l.key[0]==="m"&&this.state==="plan"&&!this.view};try{t.setPointerCapture(o.pointerId)}catch{}l&&(l.punch(2),l.cat&&(!this.A.b||l.bench)&&(e.hold=setTimeout(()=>{!e||e.on||(e.pet=!0,this.A.pet(l),vf(l.id))},380)))}),t.addEventListener("pointermove",o=>{if(!e){if(o.pointerType==="mouse"&&this.state==="plan"){this.A.look(o.clientX,o.clientY);let c=this.A.pick(o.clientX,o.clientY,46);c!==this.hv&&(this.hv&&this.hv!==this.A.sel&&(this.hv.hot=!1),this.hv=c,c&&(c.hot=!0),t.style.cursor=c?"pointer":"")}return}if(o.pointerId!==e.id)return;let l=Math.hypot(o.clientX-e.x,o.clientY-e.y)>9;if(!e.on&&l&&e.own){i(),e.on=this.dragging=!0,e.up=o.pointerType==="mouse"?0:1,e.T=performance.now(),this.close(),this.A.grab(e.a,o.clientX,o.clientY),Lt("pick"),this.A.vo(e.a,"tr",{v:.8,face:0});let c=this.unitOf(e.a);Se(this.eSell.lastChild,Gi("+"+(this.m.price(c.id,c.star)-(c.star>1&&Ft[c.id].c>1?1:0)))),this.eShop.classList.add("selling")}if(e.on){e.oy=e.up*r*Math.min(1,(performance.now()-e.T)/160);let c=this.A.drag(o.clientX,o.clientY-e.oy),h=o.clientY>this.eShop.getBoundingClientRect().top+6;this.eShop.classList.toggle("hot",h);let f=this.unitOf(e.a),u=f.pos>=Hi&&this.m.board(this.me).length>=this.m.cap(this.me)&&!this.m.at(this.me,c);this.A.glow(h?-1:c,u)}});let a=o=>{if(!e||o.pointerId!==e.id)return;let l=e;if(l.on){let c=this.A.release(),h=this.unitOf(c),f=o.type!=="pointercancel"&&o.clientY>this.eShop.getBoundingClientRect().top+6,u=this.A.slotAt(o.clientX,o.clientY-(l.oy||0));if(this.eShop.classList.remove("hot"),s(),f){this.sell(h.uid);return}o.type!=="pointercancel"&&u>=0&&u!==h.pos?this.m.move(this.me,h.uid,u)?(Lt("drop"),this.tut("place")):(Lt("no"),this.toast(`\u5834\u4E0A\u6EFF\u4E86\uFF08${this.m.cap(this.me)} \u96BB\uFF09\uFF0C\u5347\u7D1A\u53EF\u4EE5\u591A\u653E\u4E00\u96BB`)):Lt("drop"),this.sync(),this.render(),this.save()}else{if(s(),l.pet)return;if(this.state==="off"){l.a&&!l.a.gone&&(this.A.poke(l.a),l.a.go(l.a.x,l.a.y,l.a.z+1e-6,.3,.35));return}l.a&&!l.a.gone?this.unitInfo(l.a):this.close()}};t.addEventListener("pointerup",a),t.addEventListener("pointercancel",a),addEventListener("keydown",o=>{if(o.repeat||this.el.hidden||this.app.hasModal()){o.key==="Escape"&&this.close();return}let l=o.key.toLowerCase();l==="d"?this.reroll():l==="f"?this.buyXp():l===" "&&this.state==="plan"?(o.preventDefault(),this.go()):l>="1"&&l<="5"?this.buy(+l-1):l==="escape"?this.close():l==="e"&&this.hv&&this.hv.key[0]==="m"&&this.state==="plan"&&this.sell(this.unitOf(this.hv).uid)})}unitOf(t){return this.me.units.find(e=>"m"+e.uid===t.key)}itemDown(t,e){t.preventDefault(),this.app.wake(),this.view&&this.scout(0);let i=M("div.ghost",{},Ye(e)),s=M("div.gtip"),r=!1,a=null,o=t.clientX,l=t.clientY,c=f=>{if(f.pointerId!==t.pointerId)return;if(!r&&Math.hypot(f.clientX-o,f.clientY-l)>8){if(this.state!=="plan")return;r=this.dragging=!0,this.close(),document.body.append(i,s),Lt("pick")}if(!r)return;let u=f.clientY-(f.pointerType==="mouse"?0:34);i.style.transform=`translate(${f.clientX}px,${u}px)`;let d=this.A.pick(f.clientX,u,48),m=d&&d.key[0]==="m"?d:null;if(m!==a)if(a&&(a.hot=!1),a=m,a){a.hot=!0;let v=this.unitOf(a),p=ke(e)?v.items.find(ke):null,g=this.m.canEquip(e,v);s.textContent=g?p?`\u5408\u6210 ${ai(zi(e,p))}`:`\u7D66 ${Ft[v.id].n}`:"\u653E\u4E0D\u4E0B"}else s.textContent="";s.style.transform=`translate(${f.clientX}px,${u-44}px) translate(-50%,0)`},h=f=>{f.pointerId===t.pointerId&&(removeEventListener("pointermove",c),removeEventListener("pointerup",h),removeEventListener("pointercancel",h),this.dragging=!1,i.remove(),s.remove(),a&&(a.hot=!1),r?a&&f.type!=="pointercancel"&&this.equip(e,a)&&this.tut("equip"):(Lt("tap"),this.itemInfo(e)))};addEventListener("pointermove",c),addEventListener("pointerup",h),addEventListener("pointercancel",h)}tut(t){let e=this.app.cfg;if(e.tutDone||this.state!=="plan")return;let i=this.m,s=this.me,r=i.round,a=(c,h,f,u)=>{this.tk!==c&&(this.tk=c,this.app.coach(h,f,u))},o=s.units.length,l=i.board(s).length;r===0?o<2&&s.gold>=1&&s.shop.some(Boolean)?a("a","\u7D19\u7BB1\u88E1\u6709\u8C93\u3002\u9EDE\u4E00\u4E0B\uFF0C\u7528\u5C0F\u9B5A\u4E7E\u5E36\u56DE\u5BB6\u3002","#shop"):l<Math.min(i.cap(s),o)?a("b",`\u628A\u9577\u677F\u51F3\u4E0A\u7684\u8C93\u62D6\u5230\u68CB\u76E4\u4E0B\u534A\u908A\uFF0C\u6700\u591A\u653E ${i.cap(s)} \u96BB\u3002`,"bench"):l&&a("c","\u5766\u514B\u7AD9\u524D\u9762\uFF0C\u9060\u7A0B\u8EB2\u5F8C\u9762\u3002\u64FA\u597D\u5C31\u958B\u6230\uFF0C\u8C93\u6703\u81EA\u5DF1\u6253\u3002","#go"):r===1?s.items.length&&t!=="equip"?a("d","\u6253\u8D0F\u6389\u4E86\u88DD\u5099\u6750\u6599\u3002\u62D6\u5230\u8C93\u8EAB\u4E0A\uFF0C\u5169\u500B\u6750\u6599\u6703\u5408\u6210\u3002","#items"):a("e","\u540C\u6A23\u7684\u8C93\u6E4A\u4E09\u96BB\uFF0C\u6703\u5408\u6210\u66F4\u5F37\u7684 2 \u661F\u3002",".cards",!0):r===2?a("f","\u9019\u6392\u662F\u7F88\u7D46\uFF1A\u540C\u985E\u7684\u8C93\u653E 2\u30014\u30016 \u96BB\u6709\u52A0\u6210\u3002\u9EDE\u958B\u770B\u6709\u54EA\u4E9B\u8C93\u3002","#traits",!0):r===3?a("g","\u6309\u9019\u88E1\u5347\u7D1A\uFF0C\u5834\u4E0A\u53EF\u4EE5\u591A\u653E\u4E00\u96BB\u8C93\u3002",".xp",!0):r===4?a("i","\u5B58\u6EFF 10 \u689D\u5C0F\u9B5A\u4E7E\uFF0C\u6BCF\u56DE\u5408\u591A 1 \u689D\u5229\u606F\uFF0C\u6700\u591A 5 \u689D\u3002",".gold",!0):r===5?(a("h","\u9EDE\u982D\u50CF\u770B\u5225\u4EBA\u7684\u76E4\u9762\uFF0C\u7D05\u5708\u662F\u9019\u56DE\u5408\u7684\u5C0D\u624B\u3002\u5730\u76E4\u6B78\u96F6\u5C31\u5F97\u642C\u5BB6\u3002","#players",!0),e.tutDone=1,this.app.saveCfg()):this.app.coach()}};var xf=[["\u5E7C\u8C93","\u5C0D\u624B\u5E38\u5E38\u767C\u5446\uFF0C\u529B\u6C23\u4E5F\u5C0F"],["\u8857\u8C93","\u5C0D\u624B\u6703\u5B58\u9322\u3001\u6703\u6E4A\u7F88\u7D46"],["\u8C93\u738B","\u5C0D\u624B\u6BCF\u4E00\u6B65\u90FD\u7B97\u904E"]],pp=n=>n[Math.random()*n.length|0],mp=(n,t)=>{try{return{...t,...JSON.parse(localStorage.getItem(n)||"{}")}}catch{return{...t}}},_f=(n,t)=>{try{localStorage.setItem(n,JSON.stringify(t))}catch{}},yf=class{constructor(){this.cfg=mp("xmzq_cfg",{s:.8,m:.5,v:.8,q:1,num:1,shk:1,lv:0,speed:1,face:"pingan"}),this.rec=mp("xmzq_rec",{games:0,win:0,top4:0,hist:[],seen:{}}),Object.assign(ts,{s:this.cfg.s,m:this.cfg.m,v:this.cfg.v}),this.fps=16,this.scale=1,this.slow=this.ok=this.was=0,this.prev=1,this.capped=!1}async boot(){let t=ge("#load i"),e=l=>{t.style.width=l*100+"%"};e(.08),await Promise.all([["Maru","b","800 900"],["Maru","r","100 700"]].map(async([l,c,h])=>{try{let f=new FontFace(l,`url(app/fonts/${c}.woff2?v=${globalThis.__V})`,{weight:h});await f.load(),document.fonts.add(f)}catch{}})),e(.25);try{this.world=new nc(ge("#gl"),{dpr:this.dprMax(),shadow:this.cfg.q===2?2048:1280})}catch(l){throw ge("#load").innerHTML="<p>\u9019\u53F0\u88DD\u7F6E\u958B\u4E0D\u4E86 3D \u756B\u9762\u3002\u8ACB\u66F4\u65B0\u700F\u89BD\u5668\uFF0C\u6216\u63DB\u4E00\u53F0\u8A66\u8A66\u3002</p>",l}let i=this.world;i.resize(innerWidth,innerHeight,devicePixelRatio),this.vfx=new rc(i),this.arena=new uc(i,this.vfx,(l,c)=>Lt(l,c),Gn),this.quality(),this.icons(),this.game=new yc(this),e(.35);let s=this.cast=this.titleCast(),r=0;await Promise.all([i.dress(),...s.map(l=>On(l.id).then(()=>e(.35+.6*++r/s.length)))]),this.title(!0),e(1),ge("#load").classList.add("off"),setTimeout(()=>ge("#load").remove(),700);let a=performance.now(),o=l=>{requestAnimationFrame(o);let c=(l-a)/1e3,h=Math.min(.05,c);a=l,!document.hidden&&(this.pace(c),this.arena.frame(h,i.dpr),i.frame(h),this.game.tick(l/1e3),this.coachMove(l/1e3))};requestAnimationFrame(o),up("app/snd/cats.mp3?v="+globalThis.__V),addEventListener("resize",()=>this.resize()),visualViewport?.addEventListener("resize",()=>this.resize()),document.addEventListener("visibilitychange",()=>fp(document.hidden)),addEventListener("pointerdown",()=>this.wake(),!0),document.addEventListener("gesturestart",l=>l.preventDefault()),i.r.domElement.addEventListener("webglcontextlost",l=>{l.preventDefault(),location.reload()}),setTimeout(()=>this.rest(),1500)}rest(){let t=Oi.map(s=>s.id),e=0,i=()=>{if(e>=t.length){for(let s of["laser","roach","cuke","robo","dryer","vac","carrier","tub","fish1","fish2","fish3"])On(s).catch(()=>{});return}On(t[e++]).catch(()=>{}).finally(()=>setTimeout(i,30))};i(),i(),i()}load(t){for(let e of t)On(e).catch(()=>{})}wake(){xc()}dprMax(){return[1.25,1.8,2.6][this.cfg.q]}quality(){let t=this.world;t.maxDpr=this.dprMax()*this.scale,t.sh.on=this.cfg.q>0,t.resize(innerWidth,innerHeight,devicePixelRatio),this.arena.nums=!!this.cfg.num,this.arena.calm=!this.cfg.shk;for(let e of this.arena.m.values())e.body&&(e.body.u.uOut.value=t.dpr*1.45)}pace(t){if(this.fps+=(Math.min(t*1e3,200)-this.fps)*.04,!this.capped){if(this.fps<=30){this.slow=0,++this.ok>150&&(this.was=0);return}this.ok=0,!(this.scale<.6||++this.slow<90)&&(this.slow=0,this.was&&this.fps>this.was*.88?(this.scale=this.prev,this.capped=!0):(this.was=this.fps,this.prev=this.scale,this.scale*=.8),this.quality(),this.game.layout())}}resize(){this.world.resize(innerWidth,innerHeight,devicePixelRatio),this.game.layout()}saveCfg(){_f("xmzq_cfg",this.cfg)}seen(t,e){(this.rec.seen[t]||0)<e&&(this.rec.seen[t]=e,_f("xmzq_rec",this.rec))}async icons(){let t=new Image;t.src="app/img/items.webp?v="+globalThis.__V,await t.decode().catch(()=>{});let e=112,i=document.createElement("canvas");i.width=e*8,i.height=e*8;let s=i.getContext("2d");t.width&&s.drawImage(t,0,0);let r=Object.keys(Zt);await Promise.all(r.map(async(o,l)=>{let c=`<svg xmlns="http://www.w3.org/2000/svg" viewBox="-4 -4 32 32" width="112" height="112" fill-rule="evenodd"><circle cx="12" cy="12" r="15" fill="${Zt[o].col}" stroke="#fff" stroke-width="1.5"/><g fill="#fff" transform="translate(3.600 3.600) scale(.7)">${Dr[o].replace("var(--k,#000)",Zt[o].col)}</g></svg>`,h=new Image;h.src="data:image/svg+xml,"+encodeURIComponent(c),await h.decode().catch(()=>{});let f=pc.length+l;s.drawImage(h,f%8*e,(f/8|0)*e,e,e)}));let a=new Ln(i);a.colorSpace=fi,a.generateMipmaps=!0,a.minFilter=wi,this.vfx.icons(a,8),hc.f=o=>o.startsWith("badge_")?pc.length+r.indexOf(o.slice(6)):dc[o]??-1}titleCast(){let t=Oi.map(s=>s.id).sort(()=>Math.random()-.5),e=["daju","xingshi","zhennai","yunbao","jiuming","pingan","shihu","menshen","mianhua","chuanzhang"].sort(()=>Math.random()-.5);return(innerWidth/innerHeight>1.05?[2,7,9,10,14,16,19,22]:[1,3,4,7,9,12,14,16]).map((s,r)=>({key:"t"+r,id:[...new Set([...e.slice(0,5),...t])][r],star:1,pos:s,team:0}))}title(t){this.game.quit(),document.body.classList.add("home"),this.unmodal(),this.coach(),this.world.clan("me",pp(Pr)),this.world.setSky(.55,t),t||(this.cast=this.titleCast()),this.arena.home=!0,this.arena.sync(this.cast,{quiet:t});let e=localStorage.getItem("xmzq_save"),i=null;try{i=e&&JSON.parse(e)}catch{}i&&(i.v!==1||i.over)&&(i=null);let s=(c,h="tap")=>()=>{xc(),Lt(h),c()},r=M("div.seg",{role:"radiogroup","aria-label":"\u5C0D\u624B\u5F37\u5EA6"}),a=M("p.note"),o=()=>{Se(r,...xf.map(([c],h)=>M("button"+(h===this.cfg.lv?".on":""),{role:"radio","aria-checked":h===this.cfg.lv?"true":"false",onclick:s(()=>{this.cfg.lv=h,this.saveCfg(),o()})},c))),a.textContent=xf[this.cfg.lv][1]};o();let l=M("div",{id:"title"},M("div.logo",{"aria-label":"\u5DF7\u8C93\u6230\u68CB"},["\u5DF7","\u8C93","\u6230","\u68CB"].map((c,h)=>M("span",{style:{"--i":h}},M("b",{},c)))),M("p.sub",{},"\u8CB7\u8C93\u3001\u64FA\u9663\uFF0C\u628A\u6574\u689D\u5DF7\u5B50\u6536\u9032\u7D19\u7BB1"),M("div.menu",{},i?M("button.btn.red.big",{onclick:s(()=>this.begin(i),"battle")},"\u7E7C\u7E8C",M("small",{},`\u7B2C ${Fa(i.round).join("-")} \u56DE\u5408\uFF0C\u5730\u76E4 ${i.players[0].hp}`)):null,M("button.btn.big"+(i?".green":".red"),{onclick:s(()=>{i?this.ask("\u958B\u65B0\u7684\u4E00\u5C40\uFF1F","\u76EE\u524D\u9019\u5C40\u6703\u653E\u68C4\u3002","\u958B\u65B0\u5C40",()=>this.begin()):this.begin()},"battle")},i?"\u65B0\u7684\u4E00\u5C40":"\u958B\u59CB\u4E00\u5C40"),r,a,M("div.row",{},M("button.btn.blue",{onclick:s(()=>this.codex())},Qe("book"),"\u5716\u9451"),M("button.btn.blue",{onclick:s(()=>this.help())},Qe("help"),"\u73A9\u6CD5"),M("button.btn.blue",{onclick:s(()=>this.records())},Qe("trophy"),"\u6230\u7E3E"),M("button.btn.blue",{onclick:s(()=>this.settings()),"aria-label":"\u8A2D\u5B9A"},Qe("gear")))));ge("#title")?.remove(),ge("#app").append(l),this.game.layout()}begin(t){ge("#title")?.remove(),document.body.classList.remove("home"),this.unmodal(),this.arena.home=!1,this.arena.sync([],{quiet:!1}),this.game.start(this.cfg.lv,t)}hasModal(){return!!ge("#modal").firstChild}modal(t,e=""){let i=ge("#modal");i.className="on "+e,Se(i,t)}unmodal(){let t=ge("#modal");t.className="",Se(t)}sheet(t,e,i=""){let s=()=>{Lt("back"),this.unmodal()};this.modal(M("div.sheet"+(i?"."+i:""),{},M("header",{},M("h2",{},t),M("button.sq.x",{onclick:s,"aria-label":"\u95DC\u9589"},Qe("x"))),M("div.body",{},e)),"full")}ask(t,e,i,s){this.modal(M("div.ask",{},M("h2",{},t),M("p",{},e),M("div.row",{},M("button.btn.green",{onclick:()=>{Lt("back"),this.unmodal()}},"\u5148\u4E0D\u8981"),M("button.btn.red",{onclick:()=>{Lt("tap"),this.unmodal(),s()}},i))),"ask")}toast(t){let e=ge("#toast"),i=M("div",{},t);Se(e,i),clearTimeout(this.tt),this.tt=setTimeout(()=>i.remove(),2300)}coach(t,e,i){let s=ge("#coach");if(this.cs=null,ge("#ring").className=ge("#hand").className="",document.body.classList.toggle("tipped",!!t),!t){s.className="",Se(s),this.game&&(this.game.tk=null,this.game.layout());return}Se(s,mi(this.cfg.face),M("p",{},t),M("button",{onclick:()=>{Lt("tap"),this.coach(),this.game.tk=i?"x":this.game.tk},"aria-label":"\u6536\u8D77\u63D0\u793A"},i?"\u77E5\u9053\u4E86":Qe("x"))),s.className="on"+(e==="#players"?" low":""),this.cs=e,this.game.layout()}coachMove(t){if(!this.cs)return;let e=ge("#coach"),i=ge("#ring"),s=ge("#hand"),r=this.hasModal()||ge("#panel.on")||this.game.dragging;e.style.visibility=this.hasModal()?"hidden":"";let a=r?null:this.game.guide(this.cs);if(i.className=a?.r?"on":"",s.className=a?.a?"on":"",!!a){if(a.r){let l=a.r;i.style.width=l.width+10+"px",i.style.height=l.height+10+"px",i.style.transform=`translate(${l.left-5}px,${l.top-5}px)`}if(a.a){let o=a.b?1.9:1.2,l=t%o/o,c=(m,v)=>{let p=Math.max(0,Math.min(1,(l-m)/(v-m)));return p*p*(3-2*p)},h=a.a[0],f=a.a[1],u=1,d=1;if(a.b){let m=c(.26,.7);h+=(a.b[0]-h)*m,f+=(a.b[1]-f)*m,u=1-.16*(c(.14,.24)-c(.7,.8)),d=c(0,.12)-c(.86,1)}else{let m=c(.1,.4)-c(.55,.9);f+=14*(1-m),u=1-.1*m}s.style.opacity=d,s.style.transform=`translate(${h}px,${f}px) scale(${u})`}}}codex(t=0){let e=["\u8C93\u54AA","\u7F88\u7D46","\u88DD\u5099"],i=M("div"),s=M("div.tabs",{},e.map((a,o)=>M("button"+(o===t?".on":""),{onclick:()=>{Lt("tap"),this.codex(o)}},a))),r=["","#b98549","#5f9a4c","#3f7fc0","#9a5fc0","#e8a520"];if(t===0){let a=Object.keys(this.rec.seen).length;i.append(M("p.lead",{},`\u990A\u904E ${a}/${Oi.length} \u96BB\u3002\u9EDE\u4E00\u96BB\u770B\u6280\u80FD\u3002`),M("div.cats",{},Oi.slice().sort((o,l)=>o.c-l.c).map(o=>M("button"+(this.rec.seen[o.id]?"":".new"),{style:{"--t":r[o.c]},onclick:()=>this.cat(o.id)},mi(o.id),M("b",{},o.n),this.rec.seen[o.id]?Fr(this.rec.seen[o.id]):M("small",{},"\u9084\u6C92\u990A\u904E")))))}if(t===1)for(let[a,o]of[["\u5730\u76E4",Pr],["\u7FD2\u6027",Zd]])i.append(M("h3",{},a),...o.map(l=>M("section.tr",{style:{"--c":Zt[l].col}},M("span.tb",{},xn(l)),M("div",{},M("b",{},Zt[l].n),M("p",{},Gs(Zt[l].d,Zt[l].v,-1)),M("div.mem",{},Oi.filter(c=>c.o===l||c.h===l).map(c=>M("button",{style:{"--t":r[c.c]},onclick:()=>this.cat(c.id)},mi(c.id),M("small",{},c.n))))))));if(t===2){let a=M("div.iinfo",{},M("p",{},"\u9EDE\u4E00\u683C\u770B\u6548\u679C\u3002\u76F4\u6392\u548C\u6A6B\u6392\u662F\u5169\u500B\u6750\u6599\uFF0C\u4EA4\u53C9\u8655\u662F\u5408\u6210\u7684\u6210\u54C1\u3002")),o=l=>{Lt("tap"),Se(a,Ye(l,"big"),M("div",{},M("b",{},ai(l)),M("small",{},Nr(l)),M("p",{},gs(l))))};i.append(a,M("div.tbl",{},M("span"),vn.map(l=>M("button.hd",{onclick:()=>o(l),"aria-label":ai(l)},Ye(l))),vn.flatMap(l=>[M("button.hd",{onclick:()=>o(l),"aria-label":ai(l)},Ye(l)),...vn.map(c=>M("button",{onclick:()=>o(zi(l,c)),"aria-label":ai(zi(l,c))},Ye(zi(l,c))))])))}this.sheet("\u5716\u9451",[s,i],"codex")}cat(t){let e=Ft[t],i=M("img",{src:`app/img/full/${t}.webp?v=${globalThis.__V}`,alt:e.n,width:240,height:240,onclick:()=>{Gn(t,pp(["m","c","tr"])),i.classList.remove("hop"),i.offsetWidth,i.classList.add("hop")}});Gn(t);let s=[["\u751F\u547D",e.hp],["\u653B\u64CA",e.ad],["\u653B\u901F",e.as],["\u5C04\u7A0B",e.r],["\u8B77\u7532",e.arm],["\u9B54\u6297",e.mr]];this.sheet(e.n,[M("div.hero",{},i),M("p.bio",{},e.bio),M("div.trs",{},[e.o,e.h].map(r=>M("span.t",{style:{"--c":Zt[r].col}},xn(r),Zt[r].n)),Gi(e.c)),M("div.stats",{},s.map(([r,a])=>M("span",{},r,M("b",{},a)))),M("div.skill",{},M("b",{},e.skill,M("small",{},`\u9B54\u529B ${e.m[1]}`)),M("p",{},Gs(e.d,e.v,-1))),M("div.row",{},M("button.btn.blue",{onclick:()=>{this.cfg.face=t,this.saveCfg(),this.toast(`${e.n}\u73FE\u5728\u662F\u4F60\u7684\u982D\u50CF`),Lt("equip"),this.game.m&&!this.game.el.hidden&&this.game.players()}},"\u7576\u6211\u7684\u982D\u50CF"),M("button.btn.green",{onclick:()=>{Lt("back"),this.codex(0)}},"\u56DE\u5716\u9451"))],"one")}help(){let t=(e,i)=>M("section.hp",{},M("b",{},e),M("p",{},i));this.sheet("\u73A9\u6CD5",[t("\u76EE\u6A19","\u4F60\u548C 7 \u500B\u8C93\u5E6B\u6436\u540C\u4E00\u689D\u5DF7\u5B50\u3002\u6BCF\u500B\u8C93\u5E6B\u6709 100 \u9EDE\u5730\u76E4\uFF0C\u6253\u8F38\u6703\u6263\uFF0C\u6B78\u96F6\u5C31\u642C\u5BB6\u3002\u6490\u5230\u6700\u5F8C\u7684\u5C31\u662F\u5DF7\u5B50\u8001\u5927\u3002"),t("\u8CB7\u8C93","\u6BCF\u56DE\u5408\u7D19\u7BB1\u88E1\u6703\u4F86 5 \u96BB\u8C93\uFF0C\u7528\u5C0F\u9B5A\u4E7E\u5E36\u56DE\u5BB6\u3002\u540C\u6A23\u7684\u8C93\u6E4A 3 \u96BB\u6703\u5408\u6210 2 \u661F\uFF0C3 \u96BB 2 \u661F\u518D\u5408\u6210 3 \u661F\u3002"),t("\u64FA\u9663","\u5E7E\u7D1A\u5C31\u80FD\u653E\u5E7E\u96BB\u4E0A\u5834\u3002\u5766\u514B\u653E\u524D\u6392\uFF0C\u9060\u7A0B\u548C\u88DC\u8840\u653E\u5F8C\u6392\u3002\u5C0D\u624B\u7684\u9663\u578B\u5728\u4E0A\u534A\u908A\u770B\u5F97\u5230\uFF0C\u53EF\u4EE5\u91DD\u5C0D\u4ED6\u3002"),t("\u7F88\u7D46","\u6BCF\u96BB\u8C93\u6709\u300C\u5730\u76E4\u300D\u548C\u300C\u7FD2\u6027\u300D\u3002\u5834\u4E0A\u6E4A\u5230 2\u30014\u30016 \u96BB\u4E0D\u540C\u7684\u8C93\u5C31\u6703\u555F\u52D5\u52A0\u6210\u3002"),t("\u5C0F\u9B5A\u4E7E","\u6BCF\u56DE\u5408\u56FA\u5B9A 5 \u689D\uFF0C\u5B58\u6B3E\u6BCF 10 \u689D\u591A 1 \u689D\u5229\u606F\uFF0C\u6700\u591A 5 \u689D\u3002\u9023\u52DD\u6216\u9023\u6557\u90FD\u6709\u734E\u52F5\u3002"),t("\u88DD\u5099","\u6253\u5929\u6575\u6703\u6389\u6750\u6599\u3002\u62D6\u5230\u8C93\u8EAB\u4E0A\uFF0C\u5169\u500B\u6750\u6599\u81EA\u52D5\u5408\u6210\u3002\u6BCF\u96BB\u8C93\u6700\u591A\u5E36 3 \u4EF6\u3002"),t("\u6478\u8C93","\u6309\u4F4F\u8C93\u4E0D\u653E\uFF0C\u4ED6\u6703\u547C\u5695\u3002\u4E00\u76F4\u6233\u4ED6\uFF0C\u4ED6\u6703\u751F\u6C23\u3002"),t("\u7D19\u7BB1","\u8C93\u4E0D\u6703\u53D7\u50B7\u3002\u88AB\u6253\u5012\u7684\u8C93\u6703\u88AB\u7D19\u7BB1\u6536\u8D70\uFF0C\u4E0B\u4E00\u56DE\u5408\u5C31\u56DE\u4F86\u4E86\u3002"),t("\u9375\u76E4","D \u63DB\u8C93\uFF0CF \u5347\u7D1A\uFF0C1 \u5230 5 \u8CB7\u8C93\uFF0CE \u9001\u990A\uFF0C\u7A7A\u767D\u9375\u958B\u6230\u3002")],"helps")}records(){let t=this.rec,e=t.games||1;this.sheet("\u6230\u7E3E",[M("div.stats.big",{},[["\u73A9\u904E",t.games],["\u7B2C\u4E00\u540D",t.win],["\u524D\u56DB\u540D",t.top4],["\u524D\u56DB\u7387",t.games?Math.round(t.top4/e*100)+"%":"\u9084\u6C92\u6709"]].map(([i,s])=>M("span",{},i,M("b",{},s)))),t.hist.length?M("div.hist",{},t.hist.map(i=>M("div.hr.p"+i.p,{},M("b",{},`\u7B2C ${i.p} \u540D`),M("span",{},i.u.map(s=>M("i.u",{},mi(s[0]),Fr(s[1])))),M("small",{},`${xf[i.l]?.[0]||""}\u3000${i.r}`)))):M("p.lead",{},"\u9084\u6C92\u6709\u7D00\u9304\u3002\u6253\u5B8C\u4E00\u5C40\uFF0C\u9019\u88E1\u6703\u7559\u4E0B\u4F60\u7684\u9663\u5BB9\u3002")],"recs")}settings(){let t=this.cfg,e=!this.game.el.hidden&&this.game.state!=="over",i=(r,a)=>M("label.sl",{},M("span",{},r),M("input",{type:"range",min:0,max:100,value:t[a]*100,oninput:o=>{t[a]=o.target.value/100,xc(),gf({[a]:t[a]}),this.saveCfg()},onchange:()=>a==="s"?Lt("box"):a==="v"&&Gn(t.face||"pingan")})),s=(r,a,o)=>{let l=M("div.seg"),c=()=>Se(l,...o.map((h,f)=>M("button"+(f===+t[a]?".on":""),{onclick:()=>{t[a]=f,this.saveCfg(),this.scale=1,this.was=this.slow=0,this.capped=!1,this.quality(),this.game.layout(),Lt("tap"),c()}},h)));return c(),M("div.sl",{},M("span",{},r),l)};this.sheet("\u8A2D\u5B9A",[i("\u8C93\u53EB","v"),i("\u97F3\u6548","s"),i("\u97F3\u6A02","m"),s("\u756B\u8CEA","q",["\u7701\u96FB","\u6A19\u6E96","\u7CBE\u7DFB"]),s("\u50B7\u5BB3\u6578\u5B57","num",["\u95DC","\u958B"]),s("\u756B\u9762\u9707\u52D5","shk",["\u95DC","\u958B"]),e?M("div.row",{},M("button.btn.green",{onclick:()=>{Lt("tap"),this.game.state==="plan"&&this.game.save(),this.title()}},"\u5B58\u6A94\u56DE\u4E3B\u9078\u55AE"),M("button.btn.red",{onclick:()=>this.ask("\u653E\u68C4\u9019\u4E00\u5C40\uFF1F","\u9032\u5EA6\u6703\u6D88\u5931\u3002","\u653E\u68C4",()=>{localStorage.removeItem("xmzq_save"),this.title()})},"\u653E\u68C4\u9019\u5C40")):M("button.btn.green",{onclick:()=>{t.tutDone=0,this.saveCfg(),this.toast("\u4E0B\u4E00\u5C40\u6703\u91CD\u65B0\u6559\u5B78"),Lt("tap")}},"\u518D\u770B\u4E00\u6B21\u65B0\u624B\u6559\u5B78"),M("button.lnk",{onclick:()=>{Lt("tap"),this.credits()}},"\u8C93\u53EB\u8072\u662F\u8AB0\u9304\u7684"),M("p.ver",{},`\u7248\u672C ${globalThis.__V}`)],"sets")}async credits(){let t=M("div.cr8",{},M("p.lead",{},"\u904A\u6232\u88E1\u7684\u8C93\u53EB\u90FD\u662F\u771F\u8C93\u9304\u97F3\uFF0C\u7531\u9019\u4E9B\u4EBA\u516C\u958B\u5206\u4EAB\u3002\u6211\u5011\u526A\u77ED\u3001\u53BB\u96DC\u97F3\uFF0C\u4E5F\u8ABF\u4E86\u97F3\u91CF\u548C\u97F3\u9AD8\u3002"));this.sheet("\u8C93\u53EB\u8072\u662F\u8AB0\u9304\u7684",[t]);try{let e=await(await fetch("app/snd/credits.json?v="+globalThis.__V)).json();for(let i of e)t.append(M("a",{href:i.u,target:"_blank",rel:"noopener"},M("b",{},i.by),M("span",{},i.t),M("small",{},i.lic)))}catch{t.append(M("p",{},"\u540D\u55AE\u8B80\u4E0D\u5230\uFF0C\u9023\u4E0A\u7DB2\u8DEF\u518D\u6253\u958B\u4E00\u6B21\u3002"))}}record(t,e){let i=this.rec,s=e.players[0],r=(s.units.length?s.units:s.grave||[]).filter(a=>a.pos<24).sort((a,o)=>o.star-a.star||Ft[o.id].c-Ft[a.id].c).map(a=>[a.id,a.star]);i.games++,t===1&&i.win++,t<=4&&i.top4++,i.hist.unshift({p:t,u:r,l:e.level,r:Fa(e.round).join("-")}),i.hist.length=Math.min(i.hist.length,20),_f("xmzq_rec",i)}result(t){let e=t.players[0],i=["","\u6574\u689D\u5DF7\u5B50\u90FD\u662F\u4F60\u7684","\u53EA\u5DEE\u4E00\u6B65","\u7AD9\u7A69\u4E86\u81EA\u5DF1\u7684\u5730\u76E4","\u9084\u6709\u4E00\u584A\u5C4B\u7C37","\u9694\u58C1\u5DF7\u5B50\u4E5F\u4E0D\u932F","\u5148\u627E\u500B\u7D19\u7BB1\u8EB2\u96E8","\u4E0B\u6B21\u591A\u5B58\u9EDE\u9B5A","\u4ECA\u5929\u51FA\u9580\u5FD8\u4E86\u770B\u9EC3\u66C6"][e.place],s=[...t.players].sort((r,a)=>r.place-a.place);this.game.close(),this.modal(M("div.over.p"+e.place,{},M("h2",{},`\u7B2C ${e.place} \u540D`),M("p",{},i),M("div.rank",{},s.map(r=>M("div.rk"+(r.i?"":".me"),{},M("b",{},r.place),M("span.disc",{style:{"--c":r.i?Zt[r.clan].col:"#3f8f7a"}},mi(r.i?Na[r.clan].boss:this.cfg.face)),M("em",{},r.i?r.n:"\u4F60"),M("span.us",{},(r.units.length?r.units:r.grave||[]).filter(a=>a.pos<24).sort((a,o)=>o.star-a.star||Ft[o.id].c-Ft[a.id].c).slice(0,10).map(a=>M("i.u",{},mi(a.id),Fr(a.star))))))),M("div.row",{},M("button.btn.green",{onclick:()=>{Lt("tap"),this.title()}},"\u56DE\u4E3B\u9078\u55AE"),M("button.btn.red",{onclick:()=>{Lt("battle"),this.unmodal(),this.game.start(this.cfg.lv)}},"\u518D\u4F86\u4E00\u5C40"))),"fin")}},gp=globalThis.__app=new yf;gp.__cat=n=>Ft[n];gp.boot();"serviceWorker"in navigator&&location.protocol==="https:"&&navigator.serviceWorker.register("sw.js").then(()=>navigator.serviceWorker.ready).then(n=>{navigator.connection?.saveData||setTimeout(()=>n.active?.postMessage("all"),5e3)}).catch(()=>{});
