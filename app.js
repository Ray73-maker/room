var pm=Object.defineProperty;var mn=(i,e)=>{for(var t in e)pm(i,t,{get:e[t],enumerable:!0})};var Vd=0,yh=1,Hd=2;var Es=1,Wd=2,vr=3,xi=0,jt=1,an=2,ln=0,yr=1,go=2,_h=3,Mh=4,cl=5;var Jn=100,Xd=101,qd=102,Yd=103,Zd=104,Rs=200,Kd=201,jd=202,Jd=203,Sh=204,bh=205,xo=206,Qd=207,vo=208,$d=209,ef=210,tf=211,nf=212,sf=213,rf=214,Pa=0,Ia=1,La=2,ir=3,Da=4,Na=5,Ua=6,Oa=7,hl=0,of=1,af=2,vi=0,yo=1,_o=2,Mo=3,Cs=4,So=5,bo=6,wo=7,lh="attached",lf="detached",wh=300,Ps=301,_r=302,ul=303,dl=304,An=1e3,Yn=1001,za=1002,Lt=1003,cf=1004;var To=1005;var Nt=1006,fl=1007;var oi=1008;var cn=1009,Th=1010,Ah=1011,Mr=1012,pl=1013,ai=1014,hn=1015,Mt=1016,ml=1017,gl=1018,Gi=1020,Eh=35902,Rh=35899,Ch=1021,Ph=1022,un=1023,Oi=1026,li=1027,rs=1028,xl=1029,os=1030,vl=1031;var yl=1033,Ao=33776,Eo=33777,Ro=33778,Co=33779,_l=35840,Ml=35841,Sl=35842,bl=35843,wl=36196,Tl=37492,Al=37496,El=37488,Rl=37489,Po=37490,Cl=37491,Pl=37808,Il=37809,Ll=37810,Dl=37811,Nl=37812,Ul=37813,Ol=37814,zl=37815,Fl=37816,Bl=37817,kl=37818,Gl=37819,Vl=37820,Hl=37821,Wl=36492,Xl=36494,ql=36495,Yl=36283,Zl=36284,Io=36285,Kl=36286;var Zr=2300,Fa=2301,Ra=2302,ch=2303,hh=2400,uh=2401,dh=2402;var hf=3200;var Sr=0,uf=1,ci="",Gt="srgb",Kr="srgb-linear",jr="linear",wt="srgb";var Ca=7680;var df=519,ff=512,pf=513,mf=514,Ih=515,gf=516,xf=517,Lh=518,Dh=519,vf=35044;var Nh="300 es",Zn=2e3,sr=2001;function mm(i){for(let e=i.length-1;e>=0;--e)if(i[e]>=65535)return!0;return!1}function gm(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}function Jr(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function yf(){let i=Jr("canvas");return i.style.display="block",i}var od={},rr=null;function Uh(...i){let e="THREE."+i.shift();rr?rr("log",e,...i):console.log(e,...i)}function _f(i){let e=i[0];if(typeof e=="string"&&e.startsWith("TSL:")){let t=i[1];t&&t.isStackTrace?i[0]+=" "+t.getLocation():i[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return i}function nt(...i){i=_f(i);let e="THREE."+i.shift();if(rr)rr("warn",e,...i);else{let t=i[0];t&&t.isStackTrace?console.warn(t.getError(e)):console.warn(e,...i)}}function at(...i){i=_f(i);let e="THREE."+i.shift();if(rr)rr("error",e,...i);else{let t=i[0];t&&t.isStackTrace?console.error(t.getError(e)):console.error(e,...i)}}function Hr(...i){let e=i.join(" ");e in od||(od[e]=!0,nt(...i))}function Mf(i,e,t){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(e,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,t);break;default:n()}}setTimeout(r,t)})}var Sf={[Pa]:Pa,[La]:Ua,[Da]:Da,[ir]:Na,[Ia]:Ia,[Ua]:La,[Oa]:Oa,[Na]:ir},pi=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){let n=this._listeners;return n===void 0?!1:n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){let n=this._listeners;if(n===void 0)return;let s=n[e];if(s!==void 0){let r=s.indexOf(t);r!==-1&&s.splice(r,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let n=t[e.type];if(n!==void 0){e.target=this;let s=n.slice(0);for(let r=0,o=s.length;r<o;r++)s[r].call(this,e);e.target=null}}},yn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],ad=1234567,Wr=Math.PI/180,ys=180/Math.PI;function Is(){let i=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(yn[i&255]+yn[i>>8&255]+yn[i>>16&255]+yn[i>>24&255]+"-"+yn[e&255]+yn[e>>8&255]+"-"+yn[e>>16&15|64]+yn[e>>24&255]+"-"+yn[t&63|128]+yn[t>>8&255]+"-"+yn[t>>16&255]+yn[t>>24&255]+yn[n&255]+yn[n>>8&255]+yn[n>>16&255]+yn[n>>24&255]).toLowerCase()}function ft(i,e,t){return Math.max(e,Math.min(t,i))}function Oh(i,e){return(i%e+e)%e}function xm(i,e,t,n,s){return n+(i-e)*(s-n)/(t-e)}function vm(i,e,t){return i!==e?(t-i)/(e-i):0}function Xr(i,e,t){return(1-t)*i+t*e}function ym(i,e,t,n){return Xr(i,e,1-Math.exp(-t*n))}function _m(i,e=1){return e-Math.abs(Oh(i,e*2)-e)}function Mm(i,e,t){return i<=e?0:i>=t?1:(i=(i-e)/(t-e),i*i*(3-2*i))}function Sm(i,e,t){return i<=e?0:i>=t?1:(i=(i-e)/(t-e),i*i*i*(i*(i*6-15)+10))}function bm(i,e){return i+Math.floor(Math.random()*(e-i+1))}function wm(i,e){return i+Math.random()*(e-i)}function Tm(i){return i*(.5-Math.random())}function Am(i){i!==void 0&&(ad=i);let e=ad+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function Em(i){return i*Wr}function Rm(i){return i*ys}function Cm(i){return i>0&&Number.isInteger(i)&&2**Math.round(Math.log2(i))===i}function Pm(i){return Math.pow(2,Math.ceil(Math.log(i)/Math.LN2))}function zh(i){return Math.pow(2,Math.floor(Math.log(i)/Math.LN2))}function Im(i,e,t,n,s){let r=Math.cos,o=Math.sin,a=r(t/2),l=o(t/2),c=r((e+n)/2),u=o((e+n)/2),h=r((e-n)/2),f=o((e-n)/2),d=r((n-e)/2),p=o((n-e)/2);switch(s){case"XYX":i.set(a*u,l*h,l*f,a*c);break;case"YZY":i.set(l*f,a*u,l*h,a*c);break;case"ZXZ":i.set(l*h,l*f,a*u,a*c);break;case"XZX":i.set(a*u,l*p,l*d,a*c);break;case"YXY":i.set(l*d,a*u,l*p,a*c);break;case"ZYZ":i.set(l*p,l*d,a*u,a*c);break;default:nt("MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function Fh(i){switch(i.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function bf(i,e){if(e.constructor===Float32Array)return i;let t=Fh(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(i/t,-1)}function wf(i,e){if(e.constructor===Float32Array)return i;let t=Fh(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(i*t)}var kn={DEG2RAD:Wr,RAD2DEG:ys,generateUUID:Is,clamp:ft,euclideanModulo:Oh,mapLinear:xm,inverseLerp:vm,lerp:Xr,damp:ym,pingpong:_m,smoothstep:Mm,smootherstep:Sm,randInt:bm,randFloat:wm,randFloatSpread:Tm,seededRandom:Am,degToRad:Em,radToDeg:Rm,isPowerOfTwo:Cm,ceilPowerOfTwo:Pm,floorPowerOfTwo:zh,setQuaternionFromProperEuler:Im,normalize:wf,denormalize:bf},Wh=class Wh{constructor(e=0,t=0){this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("THREE.Vector2: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,n=this.y,s=e.elements;return this.x=s[0]*t+s[3]*n+s[6],this.y=s[1]*t+s[4]*n+s[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=ft(this.x,e.x,t.x),this.y=ft(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=ft(this.x,e,t),this.y=ft(this.y,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(ft(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(ft(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let n=Math.cos(t),s=Math.sin(t),r=this.x-e.x,o=this.y-e.y;return this.x=r*n-o*s+e.x,this.y=r*s+o*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}};Wh.prototype.isVector2=!0;var Fe=Wh,xt=class{constructor(e=0,t=0,n=0,s=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=s}static slerpFlat(e,t,n,s,r,o,a){let l=n[s+0],c=n[s+1],u=n[s+2],h=n[s+3],f=r[o+0],d=r[o+1],p=r[o+2],v=r[o+3];if(h!==v||l!==f||c!==d||u!==p){let m=l*f+c*d+u*p+h*v;m<0&&(f=-f,d=-d,p=-p,v=-v,m=-m);let x=1-a;if(m<.9995){let y=Math.acos(m),M=Math.sin(y);x=Math.sin(x*y)/M,a=Math.sin(a*y)/M,l=l*x+f*a,c=c*x+d*a,u=u*x+p*a,h=h*x+v*a}else{l=l*x+f*a,c=c*x+d*a,u=u*x+p*a,h=h*x+v*a;let y=1/Math.sqrt(l*l+c*c+u*u+h*h);l*=y,c*=y,u*=y,h*=y}}e[t]=l,e[t+1]=c,e[t+2]=u,e[t+3]=h}static multiplyQuaternionsFlat(e,t,n,s,r,o){let a=n[s],l=n[s+1],c=n[s+2],u=n[s+3],h=r[o],f=r[o+1],d=r[o+2],p=r[o+3];return e[t]=a*p+u*h+l*d-c*f,e[t+1]=l*p+u*f+c*h-a*d,e[t+2]=c*p+u*d+a*f-l*h,e[t+3]=u*p-a*h-l*f-c*d,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,s){return this._x=e,this._y=t,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let n=e._x,s=e._y,r=e._z,o=e._order,a=Math.cos,l=Math.sin,c=a(n/2),u=a(s/2),h=a(r/2),f=l(n/2),d=l(s/2),p=l(r/2);switch(o){case"XYZ":this._x=f*u*h+c*d*p,this._y=c*d*h-f*u*p,this._z=c*u*p+f*d*h,this._w=c*u*h-f*d*p;break;case"YXZ":this._x=f*u*h+c*d*p,this._y=c*d*h-f*u*p,this._z=c*u*p-f*d*h,this._w=c*u*h+f*d*p;break;case"ZXY":this._x=f*u*h-c*d*p,this._y=c*d*h+f*u*p,this._z=c*u*p+f*d*h,this._w=c*u*h-f*d*p;break;case"ZYX":this._x=f*u*h-c*d*p,this._y=c*d*h+f*u*p,this._z=c*u*p-f*d*h,this._w=c*u*h+f*d*p;break;case"YZX":this._x=f*u*h+c*d*p,this._y=c*d*h+f*u*p,this._z=c*u*p-f*d*h,this._w=c*u*h-f*d*p;break;case"XZY":this._x=f*u*h-c*d*p,this._y=c*d*h-f*u*p,this._z=c*u*p+f*d*h,this._w=c*u*h+f*d*p;break;default:nt("Quaternion: .setFromEuler() encountered an unknown order: "+o)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let n=t/2,s=Math.sin(n);return this._x=e.x*s,this._y=e.y*s,this._z=e.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,n=t[0],s=t[4],r=t[8],o=t[1],a=t[5],l=t[9],c=t[2],u=t[6],h=t[10],f=n+a+h;if(f>0){let d=.5/Math.sqrt(f+1);this._w=.25/d,this._x=(u-l)*d,this._y=(r-c)*d,this._z=(o-s)*d}else if(n>a&&n>h){let d=2*Math.sqrt(1+n-a-h);this._w=(u-l)/d,this._x=.25*d,this._y=(s+o)/d,this._z=(r+c)/d}else if(a>h){let d=2*Math.sqrt(1+a-n-h);this._w=(r-c)/d,this._x=(s+o)/d,this._y=.25*d,this._z=(l+u)/d}else{let d=2*Math.sqrt(1+h-n-a);this._w=(o-s)/d,this._x=(r+c)/d,this._y=(l+u)/d,this._z=.25*d}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<1e-8?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(ft(this.dot(e),-1,1)))}rotateTowards(e,t){let n=this.angleTo(e);if(n===0)return this;let s=Math.min(1,t/n);return this.slerp(e,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let n=e._x,s=e._y,r=e._z,o=e._w,a=t._x,l=t._y,c=t._z,u=t._w;return this._x=n*u+o*a+s*c-r*l,this._y=s*u+o*l+r*a-n*c,this._z=r*u+o*c+n*l-s*a,this._w=o*u-n*a-s*l-r*c,this._onChangeCallback(),this}slerp(e,t){let n=e._x,s=e._y,r=e._z,o=e._w,a=this.dot(e);a<0&&(n=-n,s=-s,r=-r,o=-o,a=-a);let l=1-t;if(a<.9995){let c=Math.acos(a),u=Math.sin(c);l=Math.sin(l*c)/u,t=Math.sin(t*c)/u,this._x=this._x*l+n*t,this._y=this._y*l+s*t,this._z=this._z*l+r*t,this._w=this._w*l+o*t,this._onChangeCallback()}else this._x=this._x*l+n*t,this._y=this._y*l+s*t,this._z=this._z*l+r*t,this._w=this._w*l+o*t,this.normalize();return this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(e),s*Math.cos(e),r*Math.sin(t),r*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},Xh=class Xh{constructor(e=0,t=0,n=0){this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("THREE.Vector3: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(ld.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(ld.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6]*s,this.y=r[1]*t+r[4]*n+r[7]*s,this.z=r[2]*t+r[5]*n+r[8]*s,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,n=this.y,s=this.z,r=e.elements,o=1/(r[3]*t+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*t+r[4]*n+r[8]*s+r[12])*o,this.y=(r[1]*t+r[5]*n+r[9]*s+r[13])*o,this.z=(r[2]*t+r[6]*n+r[10]*s+r[14])*o,this}applyQuaternion(e){let t=this.x,n=this.y,s=this.z,r=e.x,o=e.y,a=e.z,l=e.w,c=2*(o*s-a*n),u=2*(a*t-r*s),h=2*(r*n-o*t);return this.x=t+l*c+o*h-a*u,this.y=n+l*u+a*c-r*h,this.z=s+l*h+r*u-o*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[4]*n+r[8]*s,this.y=r[1]*t+r[5]*n+r[9]*s,this.z=r[2]*t+r[6]*n+r[10]*s,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=ft(this.x,e.x,t.x),this.y=ft(this.y,e.y,t.y),this.z=ft(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=ft(this.x,e,t),this.y=ft(this.y,e,t),this.z=ft(this.z,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(ft(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let n=e.x,s=e.y,r=e.z,o=t.x,a=t.y,l=t.z;return this.x=s*l-r*a,this.y=r*o-n*l,this.z=n*a-s*o,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return zc.copy(this).projectOnVector(e),this.sub(zc)}reflect(e){return this.sub(zc.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(ft(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y,s=this.z-e.z;return t*t+n*n+s*s}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){let s=Math.sin(t)*e;return this.x=s*Math.sin(n),this.y=Math.cos(t)*e,this.z=s*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),s=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=s,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}};Xh.prototype.isVector3=!0;var D=Xh,zc=new D,ld=new xt,qh=class qh{constructor(e,t,n,s,r,o,a,l,c){this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,o,a,l,c)}set(e,t,n,s,r,o,a,l,c){let u=this.elements;return u[0]=e,u[1]=s,u[2]=a,u[3]=t,u[4]=r,u[5]=l,u[6]=n,u[7]=o,u[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,s=t.elements,r=this.elements,o=n[0],a=n[3],l=n[6],c=n[1],u=n[4],h=n[7],f=n[2],d=n[5],p=n[8],v=s[0],m=s[3],x=s[6],y=s[1],M=s[4],S=s[7],b=s[2],w=s[5],g=s[8];return r[0]=o*v+a*y+l*b,r[3]=o*m+a*M+l*w,r[6]=o*x+a*S+l*g,r[1]=c*v+u*y+h*b,r[4]=c*m+u*M+h*w,r[7]=c*x+u*S+h*g,r[2]=f*v+d*y+p*b,r[5]=f*m+d*M+p*w,r[8]=f*x+d*S+p*g,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],o=e[4],a=e[5],l=e[6],c=e[7],u=e[8];return t*o*u-t*a*c-n*r*u+n*a*l+s*r*c-s*o*l}invert(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],o=e[4],a=e[5],l=e[6],c=e[7],u=e[8],h=u*o-a*c,f=a*l-u*r,d=c*r-o*l,p=t*h+n*f+s*d;if(p===0)return this.set(0,0,0,0,0,0,0,0,0);let v=1/p;return e[0]=h*v,e[1]=(s*c-u*n)*v,e[2]=(a*n-s*o)*v,e[3]=f*v,e[4]=(u*t-s*l)*v,e[5]=(s*r-a*t)*v,e[6]=d*v,e[7]=(n*l-c*t)*v,e[8]=(o*t-n*r)*v,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,s,r,o,a){let l=Math.cos(r),c=Math.sin(r);return this.set(n*l,n*c,-n*(l*o+c*a)+o+e,-s*c,s*l,-s*(-c*o+l*a)+a+t,0,0,1),this}scale(e,t){return Hr("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(Fc.makeScale(e,t)),this}rotate(e){return Hr("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(Fc.makeRotation(-e)),this}translate(e,t){return Hr("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(Fc.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,n=e.elements;for(let s=0;s<9;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}};qh.prototype.isMatrix3=!0;var lt=qh,Fc=new lt,cd=new lt().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),hd=new lt().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function Lm(){let i={enabled:!0,workingColorSpace:Kr,spaces:{},convert:function(s,r,o){return this.enabled===!1||r===o||!r||!o||(this.spaces[r].transfer===wt&&(s.r=Ui(s.r),s.g=Ui(s.g),s.b=Ui(s.b)),this.spaces[r].primaries!==this.spaces[o].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===wt&&(s.r=nr(s.r),s.g=nr(s.g),s.b=nr(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===ci?jr:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,o){return s.copy(this.spaces[o].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[Kr]:{primaries:e,whitePoint:n,transfer:jr,toXYZ:cd,fromXYZ:hd,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:Gt},outputColorSpaceConfig:{drawingBufferColorSpace:Gt}},[Gt]:{primaries:e,whitePoint:n,transfer:wt,toXYZ:cd,fromXYZ:hd,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:Gt}}}),i}var mt=Lm();function Ui(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function nr(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var Vs,Ba=class{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let n;if(e instanceof HTMLCanvasElement)n=e;else{Vs===void 0&&(Vs=Jr("canvas")),Vs.width=e.width,Vs.height=e.height;let s=Vs.getContext("2d");e instanceof ImageData?s.putImageData(e,0,0):s.drawImage(e,0,0,e.width,e.height),n=Vs}return n.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=Jr("canvas");t.width=e.width,t.height=e.height;let n=t.getContext("2d");n.drawImage(e,0,0,e.width,e.height);let s=n.getImageData(0,0,e.width,e.height),r=s.data;for(let o=0;o<r.length;o++)r[o]=Ui(r[o]/255)*255;return n.putImageData(s,0,0),t}else if(e.data){let t=e.data.slice(0);for(let n=0;n<t.length;n++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[n]=Math.floor(Ui(t[n]/255)*255):t[n]=Ui(t[n]);return{data:t,width:e.width,height:e.height}}else return nt("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},Dm=0,or=class{constructor(e=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:Dm++}),this.uuid=Is(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):typeof VideoFrame<"u"&&t instanceof VideoFrame?e.set(t.displayWidth,t.displayHeight,0):t!==null?e.set(t.width||0,t.height||0,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let o=0,a=s.length;o<a;o++)s[o].isDataTexture?r.push(Bc(s[o].image)):r.push(Bc(s[o]))}else r=Bc(s);n.url=r}return t||(e.images[this.uuid]=n),n}};function Bc(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?Ba.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(nt("Texture: Unable to serialize Texture."),{})}var Nm=0,kc=new D,on=class i extends pi{constructor(e=i.DEFAULT_IMAGE,t=i.DEFAULT_MAPPING,n=Yn,s=Yn,r=Nt,o=oi,a=un,l=cn,c=i.DEFAULT_ANISOTROPY,u=ci){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Nm++}),this.uuid=Is(),this.name="",this.source=new or(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=o,this.anisotropy=c,this.format=a,this.internalFormat=null,this.type=l,this.offset=new Fe(0,0),this.repeat=new Fe(1,1),this.center=new Fe(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new lt,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=u,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(kc).x}get height(){return this.source.getSize(kc).y}get depth(){return this.source.getSize(kc).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.mipmapsAutoUpdate=e.mipmapsAutoUpdate,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isPMREMTexture=e.isPMREMTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let n=e[t];if(n===void 0){nt(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){nt(`Texture.setValues(): property '${t}' does not exist.`);continue}s&&n&&s.isVector2&&n.isVector2||s&&n&&s.isVector3&&n.isVector3||s&&n&&s.isMatrix3&&n.isMatrix3?s.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==wh)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case An:e.x=e.x-Math.floor(e.x);break;case Yn:e.x=e.x<0?0:1;break;case za:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case An:e.y=e.y-Math.floor(e.y);break;case Yn:e.y=e.y<0?0:1;break;case za:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};on.DEFAULT_IMAGE=null;on.DEFAULT_MAPPING=wh;on.DEFAULT_ANISOTROPY=1;var Yh=class Yh{constructor(e=0,t=0,n=0,s=1){this.x=e,this.y=t,this.z=n,this.w=s}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,s){return this.x=e,this.y=t,this.z=n,this.w=s,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("THREE.Vector4: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,n=this.y,s=this.z,r=this.w,o=e.elements;return this.x=o[0]*t+o[4]*n+o[8]*s+o[12]*r,this.y=o[1]*t+o[5]*n+o[9]*s+o[13]*r,this.z=o[2]*t+o[6]*n+o[10]*s+o[14]*r,this.w=o[3]*t+o[7]*n+o[11]*s+o[15]*r,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);let t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,n,s,r,l=e.elements,c=l[0],u=l[4],h=l[8],f=l[1],d=l[5],p=l[9],v=l[2],m=l[6],x=l[10];if(Math.abs(u-f)<.01&&Math.abs(h-v)<.01&&Math.abs(p-m)<.01){if(Math.abs(u+f)<.1&&Math.abs(h+v)<.1&&Math.abs(p+m)<.1&&Math.abs(c+d+x-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let M=(c+1)/2,S=(d+1)/2,b=(x+1)/2,w=(u+f)/4,g=(h+v)/4,_=(p+m)/4;return M>S&&M>b?M<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(M),s=w/n,r=g/n):S>b?S<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(S),n=w/s,r=_/s):b<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(b),n=g/r,s=_/r),this.set(n,s,r,t),this}let y=Math.sqrt((m-p)*(m-p)+(h-v)*(h-v)+(f-u)*(f-u));return Math.abs(y)<.001&&(y=1),this.x=(m-p)/y,this.y=(h-v)/y,this.z=(f-u)/y,this.w=Math.acos((c+d+x-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=ft(this.x,e.x,t.x),this.y=ft(this.y,e.y,t.y),this.z=ft(this.z,e.z,t.z),this.w=ft(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=ft(this.x,e,t),this.y=ft(this.y,e,t),this.z=ft(this.z,e,t),this.w=ft(this.w,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(ft(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}};Yh.prototype.isVector4=!0;var gt=Yh,ka=class extends pi{constructor(e=1,t=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Nt,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=n.depth,this.scissor=new gt(0,0,e,t),this.scissorTest=!1,this.viewport=new gt(0,0,e,t),this.textures=[];let s=n.count;for(let r=0;r<s;r++)this.textures[r]=new on({width:e,height:t,depth:n.depth}),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(e={}){let t={minFilter:Nt,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.mipmapsAutoUpdate!==void 0&&(t.mipmapsAutoUpdate=e.mipmapsAutoUpdate),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),e!==null&&e.renderTarget===null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=e,this.textures[s].image.height=t,this.textures[s].image.depth=n,this.textures[s].isData3DTexture!==!0&&(this.textures[s].isArrayTexture=this.textures[s].image.depth>1);this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,n=e.textures.length;t<n;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let s=Object.assign({},e.textures[t].image);this.textures[t].source=new or(s)}if(this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveColorBuffer=e.resolveColorBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,this.storeMultisampledColorBuffer=e.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=e.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=e.storeMultisampledStencilBuffer,e.depthTexture!==null)if(e.depthTexture.renderTarget===e){let t=e.depthTexture.clone();t.renderTarget=null,this.depthTexture=t}else this.depthTexture=e.depthTexture;else this.depthTexture=null;return this.samples=e.samples,this.multiview=e.multiview,this.useArrayDepthTexture=e.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},Tt=class extends ka{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}},Qr=class extends on{constructor(e=null,t=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=Lt,this.minFilter=Lt,this.wrapR=Yn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}};var zi=class extends on{constructor(e=null,t=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=Lt,this.minFilter=Lt,this.wrapR=Yn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}},$r=class extends Tt{constructor(e=1,t=1,n=1,s={}){super(e,t,s),this.isWebGL3DRenderTarget=!0,this.depth=n,this.texture=new zi(null,e,t,n),this._setTextureOptions(s),this.texture.isRenderTargetTexture=!0}},ll=class ll{constructor(e,t,n,s,r,o,a,l,c,u,h,f,d,p,v,m){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,o,a,l,c,u,h,f,d,p,v,m)}set(e,t,n,s,r,o,a,l,c,u,h,f,d,p,v,m){let x=this.elements;return x[0]=e,x[4]=t,x[8]=n,x[12]=s,x[1]=r,x[5]=o,x[9]=a,x[13]=l,x[2]=c,x[6]=u,x[10]=h,x[14]=f,x[3]=d,x[7]=p,x[11]=v,x[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new ll().fromArray(this.elements)}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){let t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return this.determinantAffine()===0?(e.set(1,0,0),t.set(0,1,0),n.set(0,0,1),this):(e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){if(e.determinantAffine()===0)return this.identity();let t=this.elements,n=e.elements,s=1/Hs.setFromMatrixColumn(e,0).length(),r=1/Hs.setFromMatrixColumn(e,1).length(),o=1/Hs.setFromMatrixColumn(e,2).length();return t[0]=n[0]*s,t[1]=n[1]*s,t[2]=n[2]*s,t[3]=0,t[4]=n[4]*r,t[5]=n[5]*r,t[6]=n[6]*r,t[7]=0,t[8]=n[8]*o,t[9]=n[9]*o,t[10]=n[10]*o,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,n=e.x,s=e.y,r=e.z,o=Math.cos(n),a=Math.sin(n),l=Math.cos(s),c=Math.sin(s),u=Math.cos(r),h=Math.sin(r);if(e.order==="XYZ"){let f=o*u,d=o*h,p=a*u,v=a*h;t[0]=l*u,t[4]=-l*h,t[8]=c,t[1]=d+p*c,t[5]=f-v*c,t[9]=-a*l,t[2]=v-f*c,t[6]=p+d*c,t[10]=o*l}else if(e.order==="YXZ"){let f=l*u,d=l*h,p=c*u,v=c*h;t[0]=f+v*a,t[4]=p*a-d,t[8]=o*c,t[1]=o*h,t[5]=o*u,t[9]=-a,t[2]=d*a-p,t[6]=v+f*a,t[10]=o*l}else if(e.order==="ZXY"){let f=l*u,d=l*h,p=c*u,v=c*h;t[0]=f-v*a,t[4]=-o*h,t[8]=p+d*a,t[1]=d+p*a,t[5]=o*u,t[9]=v-f*a,t[2]=-o*c,t[6]=a,t[10]=o*l}else if(e.order==="ZYX"){let f=o*u,d=o*h,p=a*u,v=a*h;t[0]=l*u,t[4]=p*c-d,t[8]=f*c+v,t[1]=l*h,t[5]=v*c+f,t[9]=d*c-p,t[2]=-c,t[6]=a*l,t[10]=o*l}else if(e.order==="YZX"){let f=o*l,d=o*c,p=a*l,v=a*c;t[0]=l*u,t[4]=v-f*h,t[8]=p*h+d,t[1]=h,t[5]=o*u,t[9]=-a*u,t[2]=-c*u,t[6]=d*h+p,t[10]=f-v*h}else if(e.order==="XZY"){let f=o*l,d=o*c,p=a*l,v=a*c;t[0]=l*u,t[4]=-h,t[8]=c*u,t[1]=f*h+v,t[5]=o*u,t[9]=d*h-p,t[2]=p*h-d,t[6]=a*u,t[10]=v*h+f}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(Um,e,Om)}lookAt(e,t,n){let s=this.elements;return Nn.subVectors(e,t),Nn.lengthSq()===0&&(Nn.z=1),Nn.normalize(),Zi.crossVectors(n,Nn),Zi.lengthSq()===0&&(Math.abs(n.z)===1?Nn.x+=1e-4:Nn.z+=1e-4,Nn.normalize(),Zi.crossVectors(n,Nn)),Zi.normalize(),oa.crossVectors(Nn,Zi),s[0]=Zi.x,s[4]=oa.x,s[8]=Nn.x,s[1]=Zi.y,s[5]=oa.y,s[9]=Nn.y,s[2]=Zi.z,s[6]=oa.z,s[10]=Nn.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,s=t.elements,r=this.elements,o=n[0],a=n[4],l=n[8],c=n[12],u=n[1],h=n[5],f=n[9],d=n[13],p=n[2],v=n[6],m=n[10],x=n[14],y=n[3],M=n[7],S=n[11],b=n[15],w=s[0],g=s[4],_=s[8],P=s[12],T=s[1],E=s[5],C=s[9],U=s[13],N=s[2],F=s[6],G=s[10],O=s[14],K=s[3],I=s[7],B=s[11],j=s[15];return r[0]=o*w+a*T+l*N+c*K,r[4]=o*g+a*E+l*F+c*I,r[8]=o*_+a*C+l*G+c*B,r[12]=o*P+a*U+l*O+c*j,r[1]=u*w+h*T+f*N+d*K,r[5]=u*g+h*E+f*F+d*I,r[9]=u*_+h*C+f*G+d*B,r[13]=u*P+h*U+f*O+d*j,r[2]=p*w+v*T+m*N+x*K,r[6]=p*g+v*E+m*F+x*I,r[10]=p*_+v*C+m*G+x*B,r[14]=p*P+v*U+m*O+x*j,r[3]=y*w+M*T+S*N+b*K,r[7]=y*g+M*E+S*F+b*I,r[11]=y*_+M*C+S*G+b*B,r[15]=y*P+M*U+S*O+b*j,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[4],s=e[8],r=e[12],o=e[1],a=e[5],l=e[9],c=e[13],u=e[2],h=e[6],f=e[10],d=e[14],p=e[3],v=e[7],m=e[11],x=e[15],y=l*d-c*f,M=a*d-c*h,S=a*f-l*h,b=o*d-c*u,w=o*f-l*u,g=o*h-a*u;return t*(v*y-m*M+x*S)-n*(p*y-m*b+x*w)+s*(p*M-v*b+x*g)-r*(p*S-v*w+m*g)}determinantAffine(){let e=this.elements,t=e[0],n=e[4],s=e[8],r=e[1],o=e[5],a=e[9],l=e[2],c=e[6],u=e[10];return t*(o*u-a*c)-n*(r*u-a*l)+s*(r*c-o*l)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){let s=this.elements;return e.isVector3?(s[12]=e.x,s[13]=e.y,s[14]=e.z):(s[12]=e,s[13]=t,s[14]=n),this}invert(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],o=e[4],a=e[5],l=e[6],c=e[7],u=e[8],h=e[9],f=e[10],d=e[11],p=e[12],v=e[13],m=e[14],x=e[15],y=t*a-n*o,M=t*l-s*o,S=t*c-r*o,b=n*l-s*a,w=n*c-r*a,g=s*c-r*l,_=u*v-h*p,P=u*m-f*p,T=u*x-d*p,E=h*m-f*v,C=h*x-d*v,U=f*x-d*m,N=y*U-M*C+S*E+b*T-w*P+g*_;if(N===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let F=1/N;return e[0]=(a*U-l*C+c*E)*F,e[1]=(s*C-n*U-r*E)*F,e[2]=(v*g-m*w+x*b)*F,e[3]=(f*w-h*g-d*b)*F,e[4]=(l*T-o*U-c*P)*F,e[5]=(t*U-s*T+r*P)*F,e[6]=(m*S-p*g-x*M)*F,e[7]=(u*g-f*S+d*M)*F,e[8]=(o*C-a*T+c*_)*F,e[9]=(n*T-t*C-r*_)*F,e[10]=(p*w-v*S+x*y)*F,e[11]=(h*S-u*w-d*y)*F,e[12]=(a*P-o*E-l*_)*F,e[13]=(t*E-n*P+s*_)*F,e[14]=(v*M-p*b-m*y)*F,e[15]=(u*b-h*M+f*y)*F,this}scale(e){let t=this.elements,n=e.x,s=e.y,r=e.z;return t[0]*=n,t[4]*=s,t[8]*=r,t[1]*=n,t[5]*=s,t[9]*=r,t[2]*=n,t[6]*=s,t[10]*=r,t[3]*=n,t[7]*=s,t[11]*=r,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],s=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,s))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let n=Math.cos(t),s=Math.sin(t),r=1-n,o=e.x,a=e.y,l=e.z,c=r*o,u=r*a;return this.set(c*o+n,c*a-s*l,c*l+s*a,0,c*a+s*l,u*a+n,u*l-s*o,0,c*l-s*a,u*l+s*o,r*l*l+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,s,r,o){return this.set(1,n,r,0,e,1,o,0,t,s,1,0,0,0,0,1),this}compose(e,t,n){let s=this.elements,r=t._x,o=t._y,a=t._z,l=t._w,c=r+r,u=o+o,h=a+a,f=r*c,d=r*u,p=r*h,v=o*u,m=o*h,x=a*h,y=l*c,M=l*u,S=l*h,b=n.x,w=n.y,g=n.z;return s[0]=(1-(v+x))*b,s[1]=(d+S)*b,s[2]=(p-M)*b,s[3]=0,s[4]=(d-S)*w,s[5]=(1-(f+x))*w,s[6]=(m+y)*w,s[7]=0,s[8]=(p+M)*g,s[9]=(m-y)*g,s[10]=(1-(f+v))*g,s[11]=0,s[12]=e.x,s[13]=e.y,s[14]=e.z,s[15]=1,this}decompose(e,t,n){let s=this.elements;e.x=s[12],e.y=s[13],e.z=s[14];let r=this.determinantAffine();if(r===0)return n.set(1,1,1),t.identity(),this;let o=Hs.set(s[0],s[1],s[2]).length(),a=Hs.set(s[4],s[5],s[6]).length(),l=Hs.set(s[8],s[9],s[10]).length();r<0&&(o=-o),ni.copy(this);let c=1/o,u=1/a,h=1/l;return ni.elements[0]*=c,ni.elements[1]*=c,ni.elements[2]*=c,ni.elements[4]*=u,ni.elements[5]*=u,ni.elements[6]*=u,ni.elements[8]*=h,ni.elements[9]*=h,ni.elements[10]*=h,t.setFromRotationMatrix(ni),n.x=o,n.y=a,n.z=l,this}makePerspective(e,t,n,s,r,o,a=Zn,l=!1){let c=this.elements,u=2*r/(t-e),h=2*r/(n-s),f=(t+e)/(t-e),d=(n+s)/(n-s),p,v;if(l)p=r/(o-r),v=o*r/(o-r);else if(a===Zn)p=-(o+r)/(o-r),v=-2*o*r/(o-r);else if(a===sr)p=-o/(o-r),v=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return c[0]=u,c[4]=0,c[8]=f,c[12]=0,c[1]=0,c[5]=h,c[9]=d,c[13]=0,c[2]=0,c[6]=0,c[10]=p,c[14]=v,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(e,t,n,s,r,o,a=Zn,l=!1){let c=this.elements,u=2/(t-e),h=2/(n-s),f=-(t+e)/(t-e),d=-(n+s)/(n-s),p,v;if(l)p=1/(o-r),v=o/(o-r);else if(a===Zn)p=-2/(o-r),v=-(o+r)/(o-r);else if(a===sr)p=-1/(o-r),v=-r/(o-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return c[0]=u,c[4]=0,c[8]=0,c[12]=f,c[1]=0,c[5]=h,c[9]=0,c[13]=d,c[2]=0,c[6]=0,c[10]=p,c[14]=v,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(e){let t=this.elements,n=e.elements;for(let s=0;s<16;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}};ll.prototype.isMatrix4=!0;var tt=ll,Hs=new D,ni=new tt,Um=new D(0,0,0),Om=new D(1,1,1),Zi=new D,oa=new D,Nn=new D,ud=new tt,dd=new xt,En=class i{constructor(e=0,t=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=n,this._order=s}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,s=this._order){return this._x=e,this._y=t,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){let s=e.elements,r=s[0],o=s[4],a=s[8],l=s[1],c=s[5],u=s[9],h=s[2],f=s[6],d=s[10];switch(t){case"XYZ":this._y=Math.asin(ft(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-u,d),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(f,c),this._z=0);break;case"YXZ":this._x=Math.asin(-ft(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(a,d),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-h,r),this._z=0);break;case"ZXY":this._x=Math.asin(ft(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(-h,d),this._z=Math.atan2(-o,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-ft(h,-1,1)),Math.abs(h)<.9999999?(this._x=Math.atan2(f,d),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-o,c));break;case"YZX":this._z=Math.asin(ft(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-u,c),this._y=Math.atan2(-h,r)):(this._x=0,this._y=Math.atan2(a,d));break;case"XZY":this._z=Math.asin(-ft(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(f,c),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-u,d),this._y=0);break;default:nt("Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return ud.makeRotationFromQuaternion(e),this.setFromRotationMatrix(ud,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return dd.setFromEuler(this),this.setFromQuaternion(dd,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};En.DEFAULT_ORDER="XYZ";var ar=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},zm=0,fd=new D,Ws=new xt,Ci=new tt,aa=new D,Or=new D,Fm=new D,Bm=new xt,pd=new D(1,0,0),md=new D(0,1,0),gd=new D(0,0,1),xd={type:"added"},km={type:"removed"},Xs={type:"childadded",child:null},Gc={type:"childremoved",child:null},Ht=class i extends pi{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:zm++}),this.uuid=Is(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let e=new D,t=new En,n=new xt,s=new D(1,1,1);function r(){n.setFromEuler(t,!1)}function o(){t.setFromQuaternion(n,void 0,!1)}t._onChange(r),n._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new tt},normalMatrix:{value:new lt}}),this.matrix=new tt,this.matrixWorld=new tt,this.matrixAutoUpdate=i.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=i.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new ar,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return Ws.setFromAxisAngle(e,t),this.quaternion.multiply(Ws),this}rotateOnWorldAxis(e,t){return Ws.setFromAxisAngle(e,t),this.quaternion.premultiply(Ws),this}rotateX(e){return this.rotateOnAxis(pd,e)}rotateY(e){return this.rotateOnAxis(md,e)}rotateZ(e){return this.rotateOnAxis(gd,e)}translateOnAxis(e,t){return fd.copy(e).applyQuaternion(this.quaternion),this.position.add(fd.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(pd,e)}translateY(e){return this.translateOnAxis(md,e)}translateZ(e){return this.translateOnAxis(gd,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(Ci.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?aa.copy(e):aa.set(e,t,n);let s=this.parent;this.updateWorldMatrix(!0,!1),Or.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Ci.lookAt(Or,aa,this.up):Ci.lookAt(aa,Or,this.up),this.quaternion.setFromRotationMatrix(Ci),s&&(Ci.extractRotation(s.matrixWorld),Ws.setFromRotationMatrix(Ci),this.quaternion.premultiply(Ws.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(at("Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(xd),Xs.child=e,this.dispatchEvent(Xs),Xs.child=null):at("Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(km),Gc.child=e,this.dispatchEvent(Gc),Gc.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),Ci.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),Ci.multiply(e.parent.matrixWorld)),e.applyMatrix4(Ci),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(xd),Xs.child=e,this.dispatchEvent(Xs),Xs.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,s=this.children.length;n<s;n++){let o=this.children[n].getObjectByProperty(e,t);if(o!==void 0)return o}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Or,e,Fm),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Or,Bm,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(e){e(this);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let e=this.pivot;if(e!==null){let t=e.x,n=e.y,s=e.z,r=this.matrix.elements;r[12]+=t-r[0]*t-r[4]*n-r[8]*s,r[13]+=n-r[1]*t-r[5]*n-r[9]*s,r[14]+=s-r[2]*t-r[6]*n-r[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t,n=!1){let s=this.parent;if(e===!0&&s!==null&&s.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),t===!0){let r=this.children;for(let o=0,a=r.length;o<a;o++)r[o].updateWorldMatrix(!1,!0,n)}}toJSON(e){let t=e===void 0||typeof e=="string",n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,s.name=this.name,s.castShadow=this.castShadow,s.receiveShadow=this.receiveShadow,s.visible=this.visible,s.frustumCulled=this.frustumCulled,s.renderOrder=this.renderOrder,s.static=this.static,s.matrixAutoUpdate=this.matrixAutoUpdate,Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(a=>({...a,boundingBox:a.boundingBox?a.boundingBox.toJSON():void 0,boundingSphere:a.boundingSphere?a.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(a=>({...a})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(e),s.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(a,l){return a[l.uuid]===void 0&&(a[l.uuid]=l.toJSON(e)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(e.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let l=a.shapes;if(Array.isArray(l))for(let c=0,u=l.length;c<u;c++){let h=l[c];r(e.shapes,h)}else r(e.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(e.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let l=0,c=this.material.length;l<c;l++)a.push(r(e.materials,this.material[l]));s.material=a}else s.material=r(e.materials,this.material);if(this.children.length>0){s.children=[];for(let a=0;a<this.children.length;a++)s.children.push(this.children[a].toJSON(e).object)}if(this.animations.length>0){s.animations=[];for(let a=0;a<this.animations.length;a++){let l=this.animations[a];s.animations.push(r(e.animations,l))}}if(t){let a=o(e.geometries),l=o(e.materials),c=o(e.textures),u=o(e.images),h=o(e.shapes),f=o(e.skeletons),d=o(e.animations),p=o(e.nodes);a.length>0&&(n.geometries=a),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),u.length>0&&(n.images=u),h.length>0&&(n.shapes=h),f.length>0&&(n.skeletons=f),d.length>0&&(n.animations=d),p.length>0&&(n.nodes=p)}return n.object=s,n;function o(a){let l=[];for(let c in a){let u=a[c];delete u.metadata,l.push(u)}return l}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot!==null?e.pivot.clone():null,this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let n=0;n<e.children.length;n++){let s=e.children[n];this.add(s.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}};Ht.DEFAULT_UP=new D(0,1,0);Ht.DEFAULT_MATRIX_AUTO_UPDATE=!0;Ht.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var $e=class extends Ht{constructor(){super(),this.isGroup=!0,this.type="Group"}},Gm={type:"move"},lr=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new $e,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new $e,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new D,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new D),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new $e,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new D,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new D,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let s=null,r=null,o=null,a=this._targetRay,l=this._grip,c=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(c&&e.hand){o=!0;for(let v of e.hand.values()){let m=t.getJointPose(v,n),x=this._getHandJoint(c,v);m!==null&&(x.matrix.fromArray(m.transform.matrix),x.matrix.decompose(x.position,x.quaternion,x.scale),x.matrixWorldNeedsUpdate=!0,x.jointRadius=m.radius),x.visible=m!==null}let u=c.joints["index-finger-tip"],h=c.joints["thumb-tip"],f=u.position.distanceTo(h.position),d=.02,p=.005;c.inputState.pinching&&f>d+p?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!c.inputState.pinching&&f<=d-p&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else l!==null&&e.gripSpace&&(r=t.getPose(e.gripSpace,n),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.quaternion,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1,l.eventsEnabled&&l.dispatchEvent({type:"gripUpdated",data:e,target:this})));a!==null&&(s=t.getPose(e.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(a.matrix.fromArray(s.transform.matrix),a.matrix.decompose(a.position,a.quaternion,a.scale),a.matrixWorldNeedsUpdate=!0,s.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(s.linearVelocity)):a.hasLinearVelocity=!1,s.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(s.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(Gm)))}return a!==null&&(a.visible=s!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=o!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let n=new $e;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}},Tf={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Ki={h:0,s:0,l:0},la={h:0,s:0,l:0};function Vc(i,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?i+(e-i)*6*t:t<1/2?e:t<2/3?i+(e-i)*6*(2/3-t):i}var Pe=class{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){let s=e;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=Gt){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,mt.colorSpaceToWorking(this,t),this}setRGB(e,t,n,s=mt.workingColorSpace){return this.r=e,this.g=t,this.b=n,mt.colorSpaceToWorking(this,s),this}setHSL(e,t,n,s=mt.workingColorSpace){if(e=Oh(e,1),t=ft(t,0,1),n=ft(n,0,1),t===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+t):n+t-n*t,o=2*n-r;this.r=Vc(o,r,e+1/3),this.g=Vc(o,r,e),this.b=Vc(o,r,e-1/3)}return mt.colorSpaceToWorking(this,s),this}setStyle(e,t=Gt){function n(r){r!==void 0&&parseFloat(r)<1&&nt("Color: Alpha component of "+e+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(e)){let r,o=s[1],a=s[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,t);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,t);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,t);break;default:nt("Color: Unknown color model "+e)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(e)){let r=s[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,t);if(o===6)return this.setHex(parseInt(r,16),t);nt("Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=Gt){let n=Tf[e.toLowerCase()];return n!==void 0?this.setHex(n,t):nt("Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=Ui(e.r),this.g=Ui(e.g),this.b=Ui(e.b),this}copyLinearToSRGB(e){return this.r=nr(e.r),this.g=nr(e.g),this.b=nr(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=Gt){return mt.workingToColorSpace(_n.copy(this),e),Math.round(ft(_n.r*255,0,255))*65536+Math.round(ft(_n.g*255,0,255))*256+Math.round(ft(_n.b*255,0,255))}getHexString(e=Gt){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=mt.workingColorSpace){mt.workingToColorSpace(_n.copy(this),t);let n=_n.r,s=_n.g,r=_n.b,o=Math.max(n,s,r),a=Math.min(n,s,r),l,c,u=(a+o)/2;if(a===o)l=0,c=0;else{let h=o-a;switch(c=u<=.5?h/(o+a):h/(2-o-a),o){case n:l=(s-r)/h+(s<r?6:0);break;case s:l=(r-n)/h+2;break;case r:l=(n-s)/h+4;break}l/=6}return e.h=l,e.s=c,e.l=u,e}getRGB(e,t=mt.workingColorSpace){return mt.workingToColorSpace(_n.copy(this),t),e.r=_n.r,e.g=_n.g,e.b=_n.b,e}getStyle(e=Gt){mt.workingToColorSpace(_n.copy(this),e);let t=_n.r,n=_n.g,s=_n.b;return e!==Gt?`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(e,t,n){return this.getHSL(Ki),this.setHSL(Ki.h+e,Ki.s+t,Ki.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(Ki),e.getHSL(la);let n=Xr(Ki.h,la.h,t),s=Xr(Ki.s,la.s,t),r=Xr(Ki.l,la.l,t);return this.setHSL(n,s,r),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,n=this.g,s=this.b,r=e.elements;return this.r=r[0]*t+r[3]*n+r[6]*s,this.g=r[1]*t+r[4]*n+r[7]*s,this.b=r[2]*t+r[5]*n+r[8]*s,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},_n=new Pe;Pe.NAMES=Tf;var Fi=class extends Ht{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new En,this.environmentIntensity=1,this.environmentRotation=new En,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),this.background=e.background!==null?e.background.clone():null,this.environment=e.environment!==null?e.environment.clone():null,this.fog=e.fog!==null?e.fog.clone():null,this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),this.overrideMaterial=e.overrideMaterial!==null?e.overrideMaterial.clone():null,this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),t.object.backgroundBlurriness=this.backgroundBlurriness,t.object.backgroundIntensity=this.backgroundIntensity,t.object.backgroundRotation=this.backgroundRotation.toArray(),t.object.environmentIntensity=this.environmentIntensity,t.object.environmentRotation=this.environmentRotation.toArray(),t}},ii=new D,Pi=new D,Hc=new D,Ii=new D,qs=new D,Ys=new D,vd=new D,Wc=new D,Xc=new D,qc=new D,Yc=new gt,Zc=new gt,Kc=new gt,$i=class i{constructor(e=new D,t=new D,n=new D){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,s){s.subVectors(n,t),ii.subVectors(e,t),s.cross(ii);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(e,t,n,s,r){ii.subVectors(s,t),Pi.subVectors(n,t),Hc.subVectors(e,t);let o=ii.dot(ii),a=ii.dot(Pi),l=ii.dot(Hc),c=Pi.dot(Pi),u=Pi.dot(Hc),h=o*c-a*a;if(h===0)return r.set(0,0,0),null;let f=1/h,d=(c*l-a*u)*f,p=(o*u-a*l)*f;return r.set(1-d-p,p,d)}static containsPoint(e,t,n,s){return this.getBarycoord(e,t,n,s,Ii)===null?!1:Ii.x>=0&&Ii.y>=0&&Ii.x+Ii.y<=1}static getInterpolation(e,t,n,s,r,o,a,l){return this.getBarycoord(e,t,n,s,Ii)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,Ii.x),l.addScaledVector(o,Ii.y),l.addScaledVector(a,Ii.z),l)}static getInterpolatedAttribute(e,t,n,s,r,o){return Yc.setScalar(0),Zc.setScalar(0),Kc.setScalar(0),Yc.fromBufferAttribute(e,t),Zc.fromBufferAttribute(e,n),Kc.fromBufferAttribute(e,s),o.setScalar(0),o.addScaledVector(Yc,r.x),o.addScaledVector(Zc,r.y),o.addScaledVector(Kc,r.z),o}static isFrontFacing(e,t,n,s){return ii.subVectors(n,t),Pi.subVectors(e,t),ii.cross(Pi).dot(s)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,s){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[s]),this}setFromAttributeAndIndices(e,t,n,s){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,s),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return ii.subVectors(this.c,this.b),Pi.subVectors(this.a,this.b),ii.cross(Pi).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return i.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return i.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,n,s,r){return i.getInterpolation(e,this.a,this.b,this.c,t,n,s,r)}containsPoint(e){return i.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return i.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let n=this.a,s=this.b,r=this.c,o,a;qs.subVectors(s,n),Ys.subVectors(r,n),Wc.subVectors(e,n);let l=qs.dot(Wc),c=Ys.dot(Wc);if(l<=0&&c<=0)return t.copy(n);Xc.subVectors(e,s);let u=qs.dot(Xc),h=Ys.dot(Xc);if(u>=0&&h<=u)return t.copy(s);let f=l*h-u*c;if(f<=0&&l>=0&&u<=0&&l-u>0)return o=l/(l-u),t.copy(n).addScaledVector(qs,o);qc.subVectors(e,r);let d=qs.dot(qc),p=Ys.dot(qc);if(p>=0&&d<=p)return t.copy(r);let v=d*c-l*p;if(v<=0&&c>=0&&p<=0)return a=c/(c-p),t.copy(n).addScaledVector(Ys,a);let m=u*p-d*h;if(m<=0&&h-u>=0&&d-p>=0)return vd.subVectors(r,s),a=(h-u)/(h-u+(d-p)),t.copy(s).addScaledVector(vd,a);let x=1/(m+v+f);return o=v*x,a=f*x,t.copy(n).addScaledVector(qs,o).addScaledVector(Ys,a)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},Mn=class{constructor(e=new D(1/0,1/0,1/0),t=new D(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(si.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(si.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=si.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let n=e.geometry;if(n!==void 0){let r=n.getAttribute("position");if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0&&e.isBatchedMesh!==!0)for(let o=0,a=r.count;o<a;o++)e.isMesh===!0?e.getVertexPosition(o,si):si.fromBufferAttribute(r,o),si.applyMatrix4(e.matrixWorld),this.expandByPoint(si);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),ca.copy(e.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),ca.copy(n.boundingBox)),ca.applyMatrix4(e.matrixWorld),this.union(ca)}let s=e.children;for(let r=0,o=s.length;r<o;r++)this.expandByObject(s[r],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,si),si.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(zr),ha.subVectors(this.max,zr),Zs.subVectors(e.a,zr),Ks.subVectors(e.b,zr),js.subVectors(e.c,zr),ji.subVectors(Ks,Zs),Ji.subVectors(js,Ks),ms.subVectors(Zs,js);let t=[0,-ji.z,ji.y,0,-Ji.z,Ji.y,0,-ms.z,ms.y,ji.z,0,-ji.x,Ji.z,0,-Ji.x,ms.z,0,-ms.x,-ji.y,ji.x,0,-Ji.y,Ji.x,0,-ms.y,ms.x,0];return!jc(t,Zs,Ks,js,ha)||(t=[1,0,0,0,1,0,0,0,1],!jc(t,Zs,Ks,js,ha))?!1:(ua.crossVectors(ji,Ji),t=[ua.x,ua.y,ua.z],jc(t,Zs,Ks,js,ha))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,si).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(si).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(Li[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),Li[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),Li[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),Li[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),Li[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),Li[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),Li[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),Li[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(Li),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},Li=[new D,new D,new D,new D,new D,new D,new D,new D],si=new D,ca=new Mn,Zs=new D,Ks=new D,js=new D,ji=new D,Ji=new D,ms=new D,zr=new D,ha=new D,ua=new D,gs=new D;function jc(i,e,t,n,s){for(let r=0,o=i.length-3;r<=o;r+=3){gs.fromArray(i,r);let a=s.x*Math.abs(gs.x)+s.y*Math.abs(gs.y)+s.z*Math.abs(gs.z),l=e.dot(gs),c=t.dot(gs),u=n.dot(gs);if(Math.max(-Math.max(l,c,u),Math.min(l,c,u))>a)return!1}return!0}var Ni=Vm();function Vm(){let i=new ArrayBuffer(4),e=new Float32Array(i),t=new Uint32Array(i),n=new Uint32Array(512),s=new Uint32Array(512);for(let l=0;l<256;++l){let c=l-127;c<-27?(n[l]=0,n[l|256]=32768,s[l]=24,s[l|256]=24):c<-14?(n[l]=1024>>-c-14,n[l|256]=1024>>-c-14|32768,s[l]=-c-1,s[l|256]=-c-1):c<=15?(n[l]=c+15<<10,n[l|256]=c+15<<10|32768,s[l]=13,s[l|256]=13):c<128?(n[l]=31744,n[l|256]=64512,s[l]=24,s[l|256]=24):(n[l]=31744,n[l|256]=64512,s[l]=13,s[l|256]=13)}let r=new Uint32Array(2048),o=new Uint32Array(64),a=new Uint32Array(64);for(let l=1;l<1024;++l){let c=l<<13,u=0;for(;(c&8388608)===0;)c<<=1,u-=8388608;c&=-8388609,u+=947912704,r[l]=c|u}for(let l=1024;l<2048;++l)r[l]=939524096+(l-1024<<13);for(let l=1;l<31;++l)o[l]=l<<23;o[31]=1199570944,o[32]=2147483648;for(let l=33;l<63;++l)o[l]=2147483648+(l-32<<23);o[63]=3347054592;for(let l=1;l<64;++l)l!==32&&(a[l]=1024);return{floatView:e,uint32View:t,baseTable:n,shiftTable:s,mantissaTable:r,exponentTable:o,offsetTable:a}}function Hm(i){Math.abs(i)>65504&&nt("DataUtils.toHalfFloat(): Value out of range."),i=ft(i,-65504,65504),Ni.floatView[0]=i;let e=Ni.uint32View[0],t=e>>23&511;return Ni.baseTable[t]+((e&8388607)>>Ni.shiftTable[t])}function Wm(i){let e=i>>10;return Ni.uint32View[0]=Ni.mantissaTable[Ni.offsetTable[e]+(i&1023)]+Ni.exponentTable[e],Ni.floatView[0]}var _s=class{static toHalfFloat(e){return Hm(e)}static fromHalfFloat(e){return Wm(e)}},Yt=new D,da=new Fe,Xm=0,Vt=class extends pi{constructor(e,t,n=!1){if(super(),Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:Xm++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=n,this.usage=vf,this.updateRanges=[],this.gpuType=hn,this.version=0,this._normalizationScale=e!==void 0?Fh(e):void 0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this._normalizationScale=e._normalizationScale,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[e+s]=t.array[n+s];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)da.fromBufferAttribute(this,t),da.applyMatrix3(e),this.setXY(t,da.x,da.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)Yt.fromBufferAttribute(this,t),Yt.applyMatrix3(e),this.setXYZ(t,Yt.x,Yt.y,Yt.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)Yt.fromBufferAttribute(this,t),Yt.applyMatrix4(e),this.setXYZ(t,Yt.x,Yt.y,Yt.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)Yt.fromBufferAttribute(this,t),Yt.applyNormalMatrix(e),this.setXYZ(t,Yt.x,Yt.y,Yt.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)Yt.fromBufferAttribute(this,t),Yt.transformDirection(e),this.setXYZ(t,Yt.x,Yt.y,Yt.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=this._denormalize(n)),n}setComponent(e,t,n){return this.normalized&&(n=this._normalize(n)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=this._denormalize(t)),t}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=this._denormalize(t)),t}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=this._denormalize(t)),t}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=this._denormalize(t)),t}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,s){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),s=this._normalize(s)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this}setXYZW(e,t,n,s,r){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),s=this._normalize(s),r=this._normalize(r)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this.array[e+3]=r,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return e.name=this.name,e.usage=this.usage,e.gpuType=this.gpuType,e}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(e){let t=this._normalizationScale;return t!==void 0?Math.max(e/t,-1):bf(e,this.array)}_normalize(e){let t=this._normalizationScale;return t!==void 0?Math.round(e*t):wf(e,this.array)}};var Bi=class extends Vt{constructor(e,t,n){super(new Uint16Array(e),t,n)}};var Ms=class extends Vt{constructor(e,t,n){super(new Uint32Array(e),t,n)}};var ot=class extends Vt{constructor(e,t,n){super(new Float32Array(e),t,n)}},qm=new Mn,Fr=new D,Jc=new D,Kn=class{constructor(e=new D,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let n=this.center;t!==void 0?n.copy(t):qm.setFromPoints(e).getCenter(n);let s=0;for(let r=0,o=e.length;r<o;r++)s=Math.max(s,n.distanceToSquared(e[r]));return this.radius=Math.sqrt(s),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;Fr.subVectors(e,this.center);let t=Fr.lengthSq();if(t>this.radius*this.radius){let n=Math.sqrt(t),s=(n-this.radius)*.5;this.center.addScaledVector(Fr,s/n),this.radius+=s}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(Jc.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(Fr.copy(e.center).add(Jc)),this.expandByPoint(Fr.copy(e.center).sub(Jc))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},Ym=0,qn=new tt,Qc=new Ht,Js=new D,Un=new Mn,Br=new Mn,rn=new D,Rt=class i extends pi{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Ym++}),this.uuid=Is(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(mm(e)?Ms:Bi)(e,1):this.index=e,this}setIndirect(e,t=0){return this.indirect=e,this.indirectOffset=t,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new lt().getNormalMatrix(e);n.applyNormalMatrix(r),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(e),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(e){return qn.makeRotationFromQuaternion(e),this.applyMatrix4(qn),this}rotateX(e){return qn.makeRotationX(e),this.applyMatrix4(qn),this}rotateY(e){return qn.makeRotationY(e),this.applyMatrix4(qn),this}rotateZ(e){return qn.makeRotationZ(e),this.applyMatrix4(qn),this}translate(e,t,n){return qn.makeTranslation(e,t,n),this.applyMatrix4(qn),this}scale(e,t,n){return qn.makeScale(e,t,n),this.applyMatrix4(qn),this}lookAt(e){return Qc.lookAt(e),Qc.updateMatrix(),this.applyMatrix4(Qc.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Js).negate(),this.translate(Js.x,Js.y,Js.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let n=[];for(let s=0,r=e.length;s<r;s++){let o=e[s];n.push(o.x,o.y,o.z||0)}this.setAttribute("position",new ot(n,3))}else{let n=Math.min(e.length,t.count);for(let s=0;s<n;s++){let r=e[s];t.setXYZ(s,r.x,r.y,r.z||0)}e.length>t.count&&nt("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Mn);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){at("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new D(-1/0,-1/0,-1/0),new D(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let n=0,s=t.length;n<s;n++){let r=t[n];Un.setFromBufferAttribute(r),this.morphTargetsRelative?(rn.addVectors(this.boundingBox.min,Un.min),this.boundingBox.expandByPoint(rn),rn.addVectors(this.boundingBox.max,Un.max),this.boundingBox.expandByPoint(rn)):(this.boundingBox.expandByPoint(Un.min),this.boundingBox.expandByPoint(Un.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&at('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Kn);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){at("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new D,1/0);return}if(e){let n=this.boundingSphere.center;if(Un.setFromBufferAttribute(e),t)for(let r=0,o=t.length;r<o;r++){let a=t[r];Br.setFromBufferAttribute(a),this.morphTargetsRelative?(rn.addVectors(Un.min,Br.min),Un.expandByPoint(rn),rn.addVectors(Un.max,Br.max),Un.expandByPoint(rn)):(Un.expandByPoint(Br.min),Un.expandByPoint(Br.max))}Un.getCenter(n);let s=0;for(let r=0,o=e.count;r<o;r++)rn.fromBufferAttribute(e,r),s=Math.max(s,n.distanceToSquared(rn));if(t)for(let r=0,o=t.length;r<o;r++){let a=t[r],l=this.morphTargetsRelative;for(let c=0,u=a.count;c<u;c++)rn.fromBufferAttribute(a,c),l&&(Js.fromBufferAttribute(e,c),rn.add(Js)),s=Math.max(s,n.distanceToSquared(rn))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&at('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){at("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=t.position,s=t.normal,r=t.uv,o=this.getAttribute("tangent");(o===void 0||o.count!==n.count)&&(o=new Vt(new Float32Array(4*n.count),4),this.setAttribute("tangent",o));let a=[],l=[],c=new Uint8Array(n.count);for(let P=0;P<n.count;P++)a[P]=new D,l[P]=new D;let u=new D,h=new D,f=new D,d=new Fe,p=new Fe,v=new Fe,m=new D,x=new D;function y(P,T,E){c[P]=c[T]=c[E]=1,u.fromBufferAttribute(n,P),h.fromBufferAttribute(n,T),f.fromBufferAttribute(n,E),d.fromBufferAttribute(r,P),p.fromBufferAttribute(r,T),v.fromBufferAttribute(r,E),h.sub(u),f.sub(u),p.sub(d),v.sub(d);let C=1/(p.x*v.y-v.x*p.y);isFinite(C)&&(m.copy(h).multiplyScalar(v.y).addScaledVector(f,-p.y).multiplyScalar(C),x.copy(f).multiplyScalar(p.x).addScaledVector(h,-v.x).multiplyScalar(C),a[P].add(m),a[T].add(m),a[E].add(m),l[P].add(x),l[T].add(x),l[E].add(x))}let M=this.groups;M.length===0&&(M=[{start:0,count:e.count}]);for(let P=0,T=M.length;P<T;++P){let E=M[P],C=E.start,U=E.count;for(let N=C,F=C+U;N<F;N+=3)y(e.getX(N+0),e.getX(N+1),e.getX(N+2))}let S=new D,b=new D,w=new D,g=new D;function _(P){w.fromBufferAttribute(s,P),g.copy(w);let T=a[P];S.copy(T),S.sub(w.multiplyScalar(w.dot(T))).normalize(),b.crossVectors(g,T);let C=b.dot(l[P])<0?-1:1;o.setXYZW(P,S.x,S.y,S.z,C)}for(let P=0,T=n.count;P<T;++P)c[P]&&_(P);this._transformed=!0}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let n=this.getAttribute("normal");if(n===void 0||n.count!==t.count)n=new Vt(new Float32Array(t.count*3),3),this.setAttribute("normal",n);else for(let f=0,d=n.count;f<d;f++)n.setXYZ(f,0,0,0);let s=new D,r=new D,o=new D,a=new D,l=new D,c=new D,u=new D,h=new D;if(e)for(let f=0,d=e.count;f<d;f+=3){let p=e.getX(f+0),v=e.getX(f+1),m=e.getX(f+2);s.fromBufferAttribute(t,p),r.fromBufferAttribute(t,v),o.fromBufferAttribute(t,m),u.subVectors(o,r),h.subVectors(s,r),u.cross(h),a.fromBufferAttribute(n,p),l.fromBufferAttribute(n,v),c.fromBufferAttribute(n,m),a.add(u),l.add(u),c.add(u),n.setXYZ(p,a.x,a.y,a.z),n.setXYZ(v,l.x,l.y,l.z),n.setXYZ(m,c.x,c.y,c.z)}else for(let f=0,d=t.count;f<d;f+=3)s.fromBufferAttribute(t,f+0),r.fromBufferAttribute(t,f+1),o.fromBufferAttribute(t,f+2),u.subVectors(o,r),h.subVectors(s,r),u.cross(h),n.setXYZ(f+0,u.x,u.y,u.z),n.setXYZ(f+1,u.x,u.y,u.z),n.setXYZ(f+2,u.x,u.y,u.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)rn.fromBufferAttribute(e,t),rn.normalize(),e.setXYZ(t,rn.x,rn.y,rn.z)}toNonIndexed(){function e(a,l){let c=a.array,u=a.itemSize,h=a.normalized,f=new c.constructor(l.length*u),d=0,p=0;for(let v=0,m=l.length;v<m;v++){a.isInterleavedBufferAttribute?d=l[v]*a.data.stride+a.offset:d=l[v]*u;for(let x=0;x<u;x++)f[p++]=c[d++]}return new Vt(f,u,h)}if(this.index===null)return nt("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new i,n=this.index.array,s=this.attributes;for(let a in s){let l=s[a],c=e(l,n);t.setAttribute(a,c)}let r=this.morphAttributes;for(let a in r){let l=[],c=r[a];for(let u=0,h=c.length;u<h;u++){let f=c[u],d=e(f,n);l.push(d)}t.morphAttributes[a]=l}t.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let a=0,l=o.length;a<l;a++){let c=o[a];t.addGroup(c.start,c.count,c.materialIndex)}return t}toJSON(){let e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,e.name=this.name,Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(e[c]=l[c]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let n=this.attributes;for(let l in n){let c=n[l];e.data.attributes[l]=c.toJSON(e.data)}let s={},r=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],u=[];for(let h=0,f=c.length;h<f;h++){let d=c[h];u.push(d.toJSON(e.data))}u.length>0&&(s[l]=u,r=!0)}r&&(e.data.morphAttributes=s,e.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(e.data.groups=JSON.parse(JSON.stringify(o)));let a=this.boundingSphere;return a!==null&&(e.data.boundingSphere=a.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let n=e.index;n!==null&&this.setIndex(n.clone());let s=e.attributes;for(let c in s){let u=s[c];this.setAttribute(c,u.clone(t))}let r=e.morphAttributes;for(let c in r){let u=[],h=r[c];for(let f=0,d=h.length;f<d;f++)u.push(h[f].clone(t));this.morphAttributes[c]=u}this.morphTargetsRelative=e.morphTargetsRelative;let o=e.groups;for(let c=0,u=o.length;c<u;c++){let h=o[c];this.addGroup(h.start,h.count,h.materialIndex)}let a=e.boundingBox;a!==null&&(this.boundingBox=a.clone());let l=e.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this._transformed=e._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}};var $c=new D,Zm=new D,Km=new lt,On=class{constructor(e=new D(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,s){return this.normal.set(e,t,n),this.constant=s,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){let s=$c.subVectors(n,t).cross(Zm.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(s,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t,n=!0){let s=e.delta($c),r=this.normal.dot(s);if(r===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let o=-(e.start.dot(this.normal)+this.constant)/r;return n===!0&&(o<0||o>1)?null:t.copy(e.start).addScaledVector(s,o)}intersectsLine(e){let t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let n=t||Km.getNormalMatrix(e),s=this.coplanarPoint($c).applyMatrix4(e),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(e){return this.normal.fromArray(e.normal),this.constant=e.constant,this}},jm=0,mi=class extends pi{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:jm++}),this.uuid=Is(),this.name="",this.type="Material",this.blending=yr,this.side=xi,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Sh,this.blendDst=bh,this.blendEquation=Jn,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Pe(0,0,0),this.blendAlpha=0,this.depthFunc=ir,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=df,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Ca,this.stencilZFail=Ca,this.stencilZPass=Ca,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let n=e[t];if(n===void 0){nt(`Material: parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){nt(`Material: '${t}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector2&&n&&n.isVector2||s&&s.isEuler&&n&&n.isEuler||s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(e).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){let o=[];for(let a in r){let l=r[a];delete l.metadata,o.push(l)}return o}if(t){let r=s(e.textures),o=s(e.images);r.length>0&&(n.textures=r),o.length>0&&(n.images=o)}return n}fromJSON(e,t){if(e.uuid!==void 0&&(this.uuid=e.uuid),e.name!==void 0&&(this.name=e.name),e.color!==void 0&&this.color!==void 0&&this.color.setHex(e.color),e.roughness!==void 0&&(this.roughness=e.roughness),e.metalness!==void 0&&(this.metalness=e.metalness),e.sheen!==void 0&&(this.sheen=e.sheen),e.sheenColor!==void 0&&(this.sheenColor=new Pe().setHex(e.sheenColor)),e.sheenRoughness!==void 0&&(this.sheenRoughness=e.sheenRoughness),e.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(e.emissive),e.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(e.specular),e.specularIntensity!==void 0&&(this.specularIntensity=e.specularIntensity),e.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(e.specularColor),e.shininess!==void 0&&(this.shininess=e.shininess),e.clearcoat!==void 0&&(this.clearcoat=e.clearcoat),e.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=e.clearcoatRoughness),e.diffuseRoughness!==void 0&&(this.diffuseRoughness=e.diffuseRoughness),e.dispersion!==void 0&&(this.dispersion=e.dispersion),e.retroreflectivity!==void 0&&(this.retroreflectivity=e.retroreflectivity),e.iridescence!==void 0&&(this.iridescence=e.iridescence),e.iridescenceIOR!==void 0&&(this.iridescenceIOR=e.iridescenceIOR),e.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum),e.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum),e.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=e.iridescenceThicknessRange[1]),e.transmission!==void 0&&(this.transmission=e.transmission),e.thickness!==void 0&&(this.thickness=e.thickness),e.attenuationDistance!==void 0&&(this.attenuationDistance=e.attenuationDistance),e.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(e.attenuationColor),e.anisotropy!==void 0&&(this.anisotropy=e.anisotropy),e.anisotropyRotation!==void 0&&(this.anisotropyRotation=e.anisotropyRotation),e.fog!==void 0&&(this.fog=e.fog),e.flatShading!==void 0&&(this.flatShading=e.flatShading),e.blending!==void 0&&(this.blending=e.blending),e.combine!==void 0&&(this.combine=e.combine),e.side!==void 0&&(this.side=e.side),e.shadowSide!==void 0&&(this.shadowSide=e.shadowSide),e.opacity!==void 0&&(this.opacity=e.opacity),e.transparent!==void 0&&(this.transparent=e.transparent),e.alphaTest!==void 0&&(this.alphaTest=e.alphaTest),e.alphaHash!==void 0&&(this.alphaHash=e.alphaHash),e.depthFunc!==void 0&&(this.depthFunc=e.depthFunc),e.depthTest!==void 0&&(this.depthTest=e.depthTest),e.depthWrite!==void 0&&(this.depthWrite=e.depthWrite),e.colorWrite!==void 0&&(this.colorWrite=e.colorWrite),e.clippingPlanes!==void 0&&(this.clippingPlanes=e.clippingPlanes.map(n=>new On().fromJSON(n))),e.clipIntersection!==void 0&&(this.clipIntersection=e.clipIntersection),e.clipShadows!==void 0&&(this.clipShadows=e.clipShadows),e.depthPacking!==void 0&&(this.depthPacking=e.depthPacking),e.blendSrc!==void 0&&(this.blendSrc=e.blendSrc),e.blendDst!==void 0&&(this.blendDst=e.blendDst),e.blendEquation!==void 0&&(this.blendEquation=e.blendEquation),e.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=e.blendSrcAlpha),e.blendDstAlpha!==void 0&&(this.blendDstAlpha=e.blendDstAlpha),e.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=e.blendEquationAlpha),e.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(e.blendColor),e.blendAlpha!==void 0&&(this.blendAlpha=e.blendAlpha),e.stencilWriteMask!==void 0&&(this.stencilWriteMask=e.stencilWriteMask),e.stencilFunc!==void 0&&(this.stencilFunc=e.stencilFunc),e.stencilRef!==void 0&&(this.stencilRef=e.stencilRef),e.stencilFuncMask!==void 0&&(this.stencilFuncMask=e.stencilFuncMask),e.stencilFail!==void 0&&(this.stencilFail=e.stencilFail),e.stencilZFail!==void 0&&(this.stencilZFail=e.stencilZFail),e.stencilZPass!==void 0&&(this.stencilZPass=e.stencilZPass),e.stencilWrite!==void 0&&(this.stencilWrite=e.stencilWrite),e.wireframe!==void 0&&(this.wireframe=e.wireframe),e.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=e.wireframeLinewidth),e.wireframeLinecap!==void 0&&(this.wireframeLinecap=e.wireframeLinecap),e.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=e.wireframeLinejoin),e.rotation!==void 0&&(this.rotation=e.rotation),e.linewidth!==void 0&&(this.linewidth=e.linewidth),e.linecap!==void 0&&(this.linecap=e.linecap),e.linejoin!==void 0&&(this.linejoin=e.linejoin),e.dashSize!==void 0&&(this.dashSize=e.dashSize),e.gapSize!==void 0&&(this.gapSize=e.gapSize),e.scale!==void 0&&(this.scale=e.scale),e.polygonOffset!==void 0&&(this.polygonOffset=e.polygonOffset),e.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=e.polygonOffsetFactor),e.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=e.polygonOffsetUnits),e.dithering!==void 0&&(this.dithering=e.dithering),e.alphaToCoverage!==void 0&&(this.alphaToCoverage=e.alphaToCoverage),e.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=e.premultipliedAlpha),e.forceSinglePass!==void 0&&(this.forceSinglePass=e.forceSinglePass),e.allowOverride!==void 0&&(this.allowOverride=e.allowOverride),e.visible!==void 0&&(this.visible=e.visible),e.toneMapped!==void 0&&(this.toneMapped=e.toneMapped),e.userData!==void 0&&(this.userData=e.userData),e.vertexColors!==void 0&&(typeof e.vertexColors=="number"?this.vertexColors=e.vertexColors>0:this.vertexColors=e.vertexColors),e.size!==void 0&&(this.size=e.size),e.sizeAttenuation!==void 0&&(this.sizeAttenuation=e.sizeAttenuation),e.map!==void 0&&(this.map=t[e.map]||null),e.matcap!==void 0&&(this.matcap=t[e.matcap]||null),e.alphaMap!==void 0&&(this.alphaMap=t[e.alphaMap]||null),e.bumpMap!==void 0&&(this.bumpMap=t[e.bumpMap]||null),e.bumpScale!==void 0&&(this.bumpScale=e.bumpScale),e.normalMap!==void 0&&(this.normalMap=t[e.normalMap]||null),e.normalMapType!==void 0&&(this.normalMapType=e.normalMapType),e.normalScale!==void 0){let n=e.normalScale;Array.isArray(n)===!1&&(n=[n,n]),this.normalScale=new Fe().fromArray(n)}return e.displacementMap!==void 0&&(this.displacementMap=t[e.displacementMap]||null),e.displacementScale!==void 0&&(this.displacementScale=e.displacementScale),e.displacementBias!==void 0&&(this.displacementBias=e.displacementBias),e.roughnessMap!==void 0&&(this.roughnessMap=t[e.roughnessMap]||null),e.metalnessMap!==void 0&&(this.metalnessMap=t[e.metalnessMap]||null),e.emissiveMap!==void 0&&(this.emissiveMap=t[e.emissiveMap]||null),e.emissiveIntensity!==void 0&&(this.emissiveIntensity=e.emissiveIntensity),e.specularMap!==void 0&&(this.specularMap=t[e.specularMap]||null),e.specularIntensityMap!==void 0&&(this.specularIntensityMap=t[e.specularIntensityMap]||null),e.specularColorMap!==void 0&&(this.specularColorMap=t[e.specularColorMap]||null),e.envMap!==void 0&&(this.envMap=t[e.envMap]||null),e.envMapRotation!==void 0&&this.envMapRotation.fromArray(e.envMapRotation),e.envMapIntensity!==void 0&&(this.envMapIntensity=e.envMapIntensity),e.reflectivity!==void 0&&(this.reflectivity=e.reflectivity),e.refractionRatio!==void 0&&(this.refractionRatio=e.refractionRatio),e.lightMap!==void 0&&(this.lightMap=t[e.lightMap]||null),e.lightMapIntensity!==void 0&&(this.lightMapIntensity=e.lightMapIntensity),e.aoMap!==void 0&&(this.aoMap=t[e.aoMap]||null),e.aoMapIntensity!==void 0&&(this.aoMapIntensity=e.aoMapIntensity),e.gradientMap!==void 0&&(this.gradientMap=t[e.gradientMap]||null),e.clearcoatMap!==void 0&&(this.clearcoatMap=t[e.clearcoatMap]||null),e.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=t[e.clearcoatRoughnessMap]||null),e.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=t[e.clearcoatNormalMap]||null),e.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new Fe().fromArray(e.clearcoatNormalScale)),e.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=t[e.diffuseRoughnessMap]||null),e.iridescenceMap!==void 0&&(this.iridescenceMap=t[e.iridescenceMap]||null),e.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=t[e.iridescenceThicknessMap]||null),e.transmissionMap!==void 0&&(this.transmissionMap=t[e.transmissionMap]||null),e.thicknessMap!==void 0&&(this.thicknessMap=t[e.thicknessMap]||null),e.anisotropyMap!==void 0&&(this.anisotropyMap=t[e.anisotropyMap]||null),e.sheenColorMap!==void 0&&(this.sheenColorMap=t[e.sheenColorMap]||null),e.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=t[e.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,n=null;if(t!==null){let s=t.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=t[r].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}};var Di=new D,eh=new D,fa=new D,pa=new D,cr=class{constructor(e=new D,t=new D(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,Di)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=Di.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(Di.copy(this.origin).addScaledVector(this.direction,t),Di.distanceToSquared(e))}distanceSqToSegment(e,t,n,s){eh.copy(e).add(t).multiplyScalar(.5),fa.copy(t).sub(e).normalize(),pa.copy(this.origin).sub(eh);let r=e.distanceTo(t)*.5,o=-this.direction.dot(fa),a=pa.dot(this.direction),l=-pa.dot(fa),c=pa.lengthSq(),u=Math.abs(1-o*o),h,f,d,p;if(u>0)if(h=o*l-a,f=o*a-l,p=r*u,h>=0)if(f>=-p)if(f<=p){let v=1/u;h*=v,f*=v,d=h*(h+o*f+2*a)+f*(o*h+f+2*l)+c}else f=r,h=Math.max(0,-(o*f+a)),d=-h*h+f*(f+2*l)+c;else f=-r,h=Math.max(0,-(o*f+a)),d=-h*h+f*(f+2*l)+c;else f<=-p?(h=Math.max(0,-(-o*r+a)),f=h>0?-r:Math.min(Math.max(-r,-l),r),d=-h*h+f*(f+2*l)+c):f<=p?(h=0,f=Math.min(Math.max(-r,-l),r),d=f*(f+2*l)+c):(h=Math.max(0,-(o*r+a)),f=h>0?r:Math.min(Math.max(-r,-l),r),d=-h*h+f*(f+2*l)+c);else f=o>0?-r:r,h=Math.max(0,-(o*f+a)),d=-h*h+f*(f+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,h),s&&s.copy(eh).addScaledVector(fa,f),d}intersectSphere(e,t){if(e.radius<0)return null;Di.subVectors(e.center,this.origin);let n=Di.dot(this.direction),s=Di.dot(Di)-n*n,r=e.radius*e.radius;if(s>r)return null;let o=Math.sqrt(r-s),a=n-o,l=n+o;return l<0?null:a<0?this.at(l,t):this.at(a,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){let n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,s,r,o,a,l,c=1/this.direction.x,u=1/this.direction.y,h=1/this.direction.z,f=this.origin;return c>=0?(n=(e.min.x-f.x)*c,s=(e.max.x-f.x)*c):(n=(e.max.x-f.x)*c,s=(e.min.x-f.x)*c),u>=0?(r=(e.min.y-f.y)*u,o=(e.max.y-f.y)*u):(r=(e.max.y-f.y)*u,o=(e.min.y-f.y)*u),n>o||r>s||((r>n||isNaN(n))&&(n=r),(o<s||isNaN(s))&&(s=o),h>=0?(a=(e.min.z-f.z)*h,l=(e.max.z-f.z)*h):(a=(e.max.z-f.z)*h,l=(e.min.z-f.z)*h),n>l||a>s)||((a>n||n!==n)&&(n=a),(l<s||s!==s)&&(s=l),s<0)?null:this.at(n>=0?n:s,t)}intersectsBox(e){return this.intersectBox(e,Di)!==null}intersectTriangle(e,t,n,s,r){let o=this.origin,a=this.direction,l=a.x,c=a.y,u=a.z,h=e.x-o.x,f=e.y-o.y,d=e.z-o.z,p=t.x-o.x,v=t.y-o.y,m=t.z-o.z,x=n.x-o.x,y=n.y-o.y,M=n.z-o.z,S=Math.abs(l),b=Math.abs(c),w=Math.abs(u),g,_,P,T,E,C,U,N,F,G,O,K;if(S>=b&&S>=w?(P=l,C=h,F=p,K=x,l>=0?(g=c,_=u,T=f,E=d,U=v,N=m,G=y,O=M):(g=u,_=c,T=d,E=f,U=m,N=v,G=M,O=y)):b>=w?(P=c,C=f,F=v,K=y,c>=0?(g=u,_=l,T=d,E=h,U=m,N=p,G=M,O=x):(g=l,_=u,T=h,E=d,U=p,N=m,G=x,O=M)):(P=u,C=d,F=m,K=M,u>=0?(g=l,_=c,T=h,E=f,U=p,N=v,G=x,O=y):(g=c,_=l,T=f,E=h,U=v,N=p,G=y,O=x)),P===0)return null;let I=g/P,B=_/P,j=1/P,ie=T-I*C,$=E-B*C,Q=U-I*F,ue=N-B*F,k=G-I*K,H=O-B*K,W=k*ue-H*Q,ee=ie*H-$*k,Z=Q*$-ue*ie;if(s){if(W<0||ee<0||Z<0)return null}else if((W<0||ee<0||Z<0)&&(W>0||ee>0||Z>0))return null;let q=W+ee+Z;if(q===0)return null;let fe=j*(W*C+ee*F+Z*K);return(q>0?fe<0:fe>0)?null:this.at(fe/q,r)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Rn=class extends mi{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Pe(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new En,this.combine=hl,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},yd=new tt,xs=new cr,ma=new Kn,_d=new D,ga=new D,xa=new D,va=new D,th=new D,ya=new D,Md=new D,_a=new D,Ye=class extends Ht{constructor(e=new Rt,t=new Rn){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(e,t){let n=this.geometry,s=n.attributes.position,r=n.morphAttributes.position,o=n.morphTargetsRelative;t.fromBufferAttribute(s,e);let a=this.morphTargetInfluences;if(r&&a){ya.set(0,0,0);for(let l=0,c=r.length;l<c;l++){let u=a[l],h=r[l];u!==0&&(th.fromBufferAttribute(h,e),o?ya.addScaledVector(th,u):ya.addScaledVector(th.sub(t),u))}t.add(ya)}return t}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),ma.copy(n.boundingSphere),ma.applyMatrix4(r),xs.copy(e.ray).recast(e.near),!(ma.containsPoint(xs.origin)===!1&&(xs.intersectSphere(ma,_d)===null||xs.origin.distanceToSquared(_d)>(e.far-e.near)**2))&&(yd.copy(r).invert(),xs.copy(e.ray).applyMatrix4(yd),!(n.boundingBox!==null&&xs.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(e,t,xs)))}_computeIntersections(e,t,n){let s,r=this.geometry,o=this.material,a=r.index,l=r.attributes.position,c=r.attributes.uv,u=r.attributes.uv1,h=r.attributes.normal,f=r.groups,d=r.drawRange;if(a!==null)if(Array.isArray(o))for(let p=0,v=f.length;p<v;p++){let m=f[p],x=o[m.materialIndex],y=Math.max(m.start,d.start),M=Math.min(a.count,Math.min(m.start+m.count,d.start+d.count));for(let S=y,b=M;S<b;S+=3){let w=a.getX(S),g=a.getX(S+1),_=a.getX(S+2);s=Ma(this,x,e,n,c,u,h,w,g,_),s&&(s.faceIndex=Math.floor(S/3),s.face.materialIndex=m.materialIndex,t.push(s))}}else{let p=Math.max(0,d.start),v=Math.min(a.count,d.start+d.count);for(let m=p,x=v;m<x;m+=3){let y=a.getX(m),M=a.getX(m+1),S=a.getX(m+2);s=Ma(this,o,e,n,c,u,h,y,M,S),s&&(s.faceIndex=Math.floor(m/3),t.push(s))}}else if(l!==void 0)if(Array.isArray(o))for(let p=0,v=f.length;p<v;p++){let m=f[p],x=o[m.materialIndex],y=Math.max(m.start,d.start),M=Math.min(l.count,Math.min(m.start+m.count,d.start+d.count));for(let S=y,b=M;S<b;S+=3){let w=S,g=S+1,_=S+2;s=Ma(this,x,e,n,c,u,h,w,g,_),s&&(s.faceIndex=Math.floor(S/3),s.face.materialIndex=m.materialIndex,t.push(s))}}else{let p=Math.max(0,d.start),v=Math.min(l.count,d.start+d.count);for(let m=p,x=v;m<x;m+=3){let y=m,M=m+1,S=m+2;s=Ma(this,o,e,n,c,u,h,y,M,S),s&&(s.faceIndex=Math.floor(m/3),t.push(s))}}}};function Jm(i,e,t,n,s,r,o,a){let l;if(e.side===jt?l=n.intersectTriangle(o,r,s,!0,a):l=n.intersectTriangle(s,r,o,e.side===xi,a),l===null)return null;_a.copy(a),_a.applyMatrix4(i.matrixWorld);let c=t.ray.origin.distanceTo(_a);return c<t.near||c>t.far?null:{distance:c,point:_a.clone(),object:i}}function Ma(i,e,t,n,s,r,o,a,l,c){i.getVertexPosition(a,ga),i.getVertexPosition(l,xa),i.getVertexPosition(c,va);let u=Jm(i,e,t,n,ga,xa,va,Md);if(u){let h=new D;$i.getBarycoord(Md,ga,xa,va,h),s&&(u.uv=$i.getInterpolatedAttribute(s,a,l,c,h,new Fe)),r&&(u.uv1=$i.getInterpolatedAttribute(r,a,l,c,h,new Fe)),o&&(u.normal=$i.getInterpolatedAttribute(o,a,l,c,h,new D),u.normal.dot(n.direction)>0&&u.normal.multiplyScalar(-1));let f={a,b:l,c,normal:new D,materialIndex:0};$i.getNormal(ga,xa,va,f.normal),u.face=f,u.barycoord=h}return u}var kr=new gt,Sd=new gt,bd=new gt,Qm=new gt,wd=new tt,Sa=new D,nh=new Kn,Td=new tt,ih=new cr,hr=class extends Ye{constructor(e,t){super(e,t),this.isSkinnedMesh=!0,this.type="SkinnedMesh",this.bindMode=lh,this.bindMatrix=new tt,this.bindMatrixInverse=new tt,this.boundingBox=null,this.boundingSphere=null}computeBoundingBox(){let e=this.geometry;this.boundingBox===null&&(this.boundingBox=new Mn),this.boundingBox.makeEmpty();let t=e.getAttribute("position");for(let n=0;n<t.count;n++)this.getVertexPosition(n,Sa),this.boundingBox.expandByPoint(Sa)}computeBoundingSphere(){let e=this.geometry;this.boundingSphere===null&&(this.boundingSphere=new Kn),this.boundingSphere.makeEmpty();let t=e.getAttribute("position");for(let n=0;n<t.count;n++)this.getVertexPosition(n,Sa),this.boundingSphere.expandByPoint(Sa)}copy(e,t){return super.copy(e,t),this.bindMode=e.bindMode,this.bindMatrix.copy(e.bindMatrix),this.bindMatrixInverse.copy(e.bindMatrixInverse),this.skeleton=e.skeleton,this.boundingBox=e.boundingBox!==null?e.boundingBox.clone():null,this.boundingSphere=e.boundingSphere!==null?e.boundingSphere.clone():null,this}raycast(e,t){let n=this.material,s=this.matrixWorld;n!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),nh.copy(this.boundingSphere),nh.applyMatrix4(s),e.ray.intersectsSphere(nh)!==!1&&(Td.copy(s).invert(),ih.copy(e.ray).applyMatrix4(Td),!(this.boundingBox!==null&&ih.intersectsBox(this.boundingBox)===!1)&&this._computeIntersections(e,t,ih)))}getVertexPosition(e,t){return super.getVertexPosition(e,t),this.applyBoneTransform(e,t),t}bind(e,t){this.skeleton=e,t===void 0&&(this.updateMatrixWorld(!0),this.skeleton.calculateInverses(),t=this.matrixWorld),this.bindMatrix.copy(t),this.bindMatrixInverse.copy(t).invert()}pose(){this.skeleton.pose()}normalizeSkinWeights(){let e=new gt,t=this.geometry.attributes.skinWeight;for(let n=0,s=t.count;n<s;n++){e.fromBufferAttribute(t,n);let r=1/e.manhattanLength();r!==1/0?e.multiplyScalar(r):e.set(1,0,0,0),t.setXYZW(n,e.x,e.y,e.z,e.w)}}updateMatrixWorld(e){super.updateMatrixWorld(e),this.bindMode===lh?this.bindMatrixInverse.copy(this.matrixWorld).invert():this.bindMode===lf?this.bindMatrixInverse.copy(this.bindMatrix).invert():nt("SkinnedMesh: Unrecognized bindMode: "+this.bindMode)}applyBoneTransform(e,t){let n=this.skeleton,s=this.geometry;Sd.fromBufferAttribute(s.attributes.skinIndex,e),bd.fromBufferAttribute(s.attributes.skinWeight,e),t.isVector4?(kr.copy(t),t.set(0,0,0,0)):(kr.set(t.x,t.y,t.z,1),t.set(0,0,0)),kr.applyMatrix4(this.bindMatrix);for(let r=0;r<4;r++){let o=bd.getComponent(r);if(o!==0){let a=Sd.getComponent(r);wd.multiplyMatrices(n.bones[a].matrixWorld,n.boneInverses[a]),t.addScaledVector(Qm.copy(kr).applyMatrix4(wd),o)}}return t.isVector4&&(t.w=kr.w),t.applyMatrix4(this.bindMatrixInverse)}},ur=class extends Ht{constructor(){super(),this.isBone=!0,this.type="Bone"}},Dn=class extends on{constructor(e=null,t=1,n=1,s,r,o,a,l,c=Lt,u=Lt,h,f){super(null,o,a,l,c,u,s,r,h,f),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},Ad=new tt,$m=new tt,dr=class i{constructor(e=[],t=[]){this.uuid=Is(),this.bones=e.slice(0),this.boneInverses=t,this.boneMatrices=null,this.previousBoneMatrices=null,this.boneTexture=null,this.previousBoneTexture=null,this.init()}init(){let e=this.bones,t=this.boneInverses;if(this.boneMatrices=new Float32Array(e.length*16),t.length===0)this.calculateInverses();else if(e.length!==t.length){nt("Skeleton: Number of inverse bone matrices does not match amount of bones."),this.boneInverses=[];for(let n=0,s=this.bones.length;n<s;n++)this.boneInverses.push(new tt)}}calculateInverses(){this.boneInverses.length=0;for(let e=0,t=this.bones.length;e<t;e++){let n=new tt;this.bones[e]&&n.copy(this.bones[e].matrixWorld).invert(),this.boneInverses.push(n)}}pose(){for(let e=0,t=this.bones.length;e<t;e++){let n=this.bones[e];n&&n.matrixWorld.copy(this.boneInverses[e]).invert()}for(let e=0,t=this.bones.length;e<t;e++){let n=this.bones[e];n&&(n.parent&&n.parent.isBone?(n.matrix.copy(n.parent.matrixWorld).invert(),n.matrix.multiply(n.matrixWorld)):n.matrix.copy(n.matrixWorld),n.matrix.decompose(n.position,n.quaternion,n.scale))}}update(){let e=this.bones,t=this.boneInverses,n=this.boneMatrices,s=this.boneTexture;for(let r=0,o=e.length;r<o;r++){let a=e[r]?e[r].matrixWorld:$m;Ad.multiplyMatrices(a,t[r]),Ad.toArray(n,r*16)}s!==null&&(s.needsUpdate=!0)}clone(){return new i(this.bones,this.boneInverses)}computeBoneTexture(){let e=Math.sqrt(this.bones.length*4);e=Math.ceil(e/4)*4,e=Math.max(e,4);let t=new Float32Array(e*e*4);t.set(this.boneMatrices);let n=new Dn(t,e,e,un,hn);return n.needsUpdate=!0,this.boneMatrices=t,this.boneTexture=n,this}getBoneByName(e){for(let t=0,n=this.bones.length;t<n;t++){let s=this.bones[t];if(s.name===e)return s}}dispose(){this.boneTexture!==null&&(this.boneTexture.dispose(),this.boneTexture=null),this.previousBoneTexture!==null&&(this.previousBoneTexture.dispose(),this.previousBoneTexture=null)}fromJSON(e,t){this.uuid=e.uuid;for(let n=0,s=e.bones.length;n<s;n++){let r=e.bones[n],o=t[r];o===void 0&&(nt("Skeleton: No bone found with UUID:",r),o=new ur),this.bones.push(o),this.boneInverses.push(new tt().fromArray(e.boneInverses[n]))}return this.init(),this}toJSON(){let e={metadata:{version:4.7,type:"Skeleton",generator:"Skeleton.toJSON"},bones:[],boneInverses:[]};e.uuid=this.uuid;let t=this.bones,n=this.boneInverses;for(let s=0,r=t.length;s<r;s++){let o=t[s];e.bones.push(o.uuid);let a=n[s];e.boneInverses.push(a.toArray())}return e}},Ss=class extends Vt{constructor(e,t,n,s=1){super(e,t,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},Qs=new tt,Ed=new tt,ba=[],Rd=new Mn,eg=new tt,Gr=new Ye,Vr=new Kn,Cn=class extends Ye{constructor(e,t,n){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new Ss(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<n;s++)this.setMatrixAt(s,eg)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new Mn),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,Qs),Rd.copy(e.boundingBox).applyMatrix4(Qs),this.boundingBox.union(Rd)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new Kn),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,Qs),Vr.copy(e.boundingSphere).applyMatrix4(Qs),this.boundingSphere.union(Vr)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),this.morphTexture=e.morphTexture!==null?e.morphTexture.clone():null,this.instanceColor=e.instanceColor!==null?e.instanceColor.clone():null,this.count=e.count,this.boundingBox=e.boundingBox!==null?e.boundingBox.clone():null,this.boundingSphere=e.boundingSphere!==null?e.boundingSphere.clone():null,this}getColorAt(e,t){return this.instanceColor===null?t.setRGB(1,1,1):t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){return t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){let n=t.morphTargetInfluences,s=this.morphTexture.source.data.data,r=n.length+1,o=e*r+1;for(let a=0;a<n.length;a++)n[a]=s[o+a]}raycast(e,t){let n=this.matrixWorld,s=this.count;if(Gr.geometry=this.geometry,Gr.material=this.material,Gr.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Vr.copy(this.boundingSphere),Vr.applyMatrix4(n),e.ray.intersectsSphere(Vr)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,Qs),Ed.multiplyMatrices(n,Qs),Gr.matrixWorld=Ed,Gr.raycast(e,ba);for(let o=0,a=ba.length;o<a;o++){let l=ba[o];l.instanceId=r,l.object=this,t.push(l)}ba.length=0}}setColorAt(e,t){return this.instanceColor===null&&(this.instanceColor=new Ss(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3),this}setMatrixAt(e,t){return t.toArray(this.instanceMatrix.array,e*16),this}setMorphAt(e,t){let n=t.morphTargetInfluences,s=n.length+1;this.morphTexture===null&&(this.morphTexture=new Dn(new Float32Array(s*this.count),s,this.count,rs,hn));let r=this.morphTexture.source.data.data,o=0;for(let c=0;c<n.length;c++)o+=n[c];let a=this.geometry.morphTargetsRelative?1:1-o,l=s*e;return r[l]=a,r.set(n,l+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}},vs=new Kn,tg=new Fe(.5,.5),wa=new D,es=class{constructor(e=new On,t=new On,n=new On,s=new On,r=new On,o=new On){this.planes=[e,t,n,s,r,o]}set(e,t,n,s,r,o){let a=this.planes;return a[0].copy(e),a[1].copy(t),a[2].copy(n),a[3].copy(s),a[4].copy(r),a[5].copy(o),this}copy(e){let t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=Zn,n=!1){let s=this.planes,r=e.elements,o=r[0],a=r[1],l=r[2],c=r[3],u=r[4],h=r[5],f=r[6],d=r[7],p=r[8],v=r[9],m=r[10],x=r[11],y=r[12],M=r[13],S=r[14],b=r[15];if(s[0].setComponents(c-o,d-u,x-p,b-y).normalize(),s[1].setComponents(c+o,d+u,x+p,b+y).normalize(),s[2].setComponents(c+a,d+h,x+v,b+M).normalize(),s[3].setComponents(c-a,d-h,x-v,b-M).normalize(),n)s[4].setComponents(l,f,m,S).normalize(),s[5].setComponents(c-l,d-f,x-m,b-S).normalize();else if(s[4].setComponents(c-l,d-f,x-m,b-S).normalize(),t===Zn)s[5].setComponents(c+l,d+f,x+m,b+S).normalize();else if(t===sr)s[5].setComponents(l,f,m,S).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),vs.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),vs.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(vs)}intersectsSprite(e){vs.center.set(0,0,0);let t=tg.distanceTo(e.center);return vs.radius=.7071067811865476+t,vs.applyMatrix4(e.matrixWorld),this.intersectsSphere(vs)}intersectsSphere(e){let t=this.planes,n=e.center,s=-e.radius;for(let r=0;r<6;r++)if(t[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(e){let t=this.planes;for(let n=0;n<6;n++){let s=t[n];if(wa.x=s.normal.x>0?e.max.x:e.min.x,wa.y=s.normal.y>0?e.max.y:e.min.y,wa.z=s.normal.z>0?e.max.z:e.min.z,s.distanceToPoint(wa)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},Cd=new tt,Ga=class i{constructor(){this.coordinateSystem=Zn,this._frustums=[],this._count=0}setFromArrayCamera(e){let t=e.cameras,n=this._frustums;for(let s=0;s<t.length;s++){let r=t[s];Cd.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),n[s]===void 0&&(n[s]=new es),n[s].setFromProjectionMatrix(Cd,r.coordinateSystem,r.reversedDepth)}return this._count=t.length,this}getFrustum(e){return this._frustums[e]}intersectsObject(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsObject(e))return!0;return!1}intersectsSprite(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSprite(e))return!0;return!1}intersectsSphere(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSphere(e))return!0;return!1}intersectsBox(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsBox(e))return!0;return!1}containsPoint(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].containsPoint(e))return!0;return!1}copy(e){this.coordinateSystem=e.coordinateSystem;let t=this._frustums,n=e._frustums;for(let s=0;s<e._count;s++)t[s]===void 0&&(t[s]=new es),t[s].copy(n[s]);return this._count=e._count,this}clone(){return new i().copy(this)}};var eo=class extends on{constructor(e=[],t=Ps,n,s,r,o,a,l,c,u){super(e,t,n,s,r,o,a,l,c,u),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},Pn=class extends on{constructor(e,t,n,s,r,o,a,l,c){super(e,t,n,s,r,o,a,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}};var ri=class extends on{constructor(e,t,n=ai,s,r,o,a=Lt,l=Lt,c,u=Oi,h=1){if(u!==Oi&&u!==li)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let f={width:e,height:t,depth:h};super(f,s,r,o,a,l,u,n,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new or(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return t.compareFunction=this.compareFunction,t}},to=class extends ri{constructor(e,t=ai,n=Ps,s,r,o=Lt,a=Lt,l,c=Oi){let u={width:e,height:e,depth:1},h=[u,u,u,u,u,u];super(e,e,t,n,s,r,o,a,l,c),this.image=h,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}},no=class extends on{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}},_t=class i extends Rt{constructor(e=1,t=1,n=1,s=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:n,widthSegments:s,heightSegments:r,depthSegments:o};let a=this;s=Math.floor(s),r=Math.floor(r),o=Math.floor(o);let l=[],c=[],u=[],h=[],f=0,d=0;p("z","y","x",-1,-1,n,t,e,o,r,0),p("z","y","x",1,-1,n,t,-e,o,r,1),p("x","z","y",1,1,e,n,t,s,o,2),p("x","z","y",1,-1,e,n,-t,s,o,3),p("x","y","z",1,-1,e,t,n,s,r,4),p("x","y","z",-1,-1,e,t,-n,s,r,5),this.setIndex(l),this.setAttribute("position",new ot(c,3)),this.setAttribute("normal",new ot(u,3)),this.setAttribute("uv",new ot(h,2));function p(v,m,x,y,M,S,b,w,g,_,P){let T=S/g,E=b/_,C=S/2,U=b/2,N=w/2,F=g+1,G=_+1,O=0,K=0,I=new D;for(let B=0;B<G;B++){let j=B*E-U;for(let ie=0;ie<F;ie++){let $=ie*T-C;I[v]=$*y,I[m]=j*M,I[x]=N,c.push(I.x,I.y,I.z),I[v]=0,I[m]=0,I[x]=w>0?1:-1,u.push(I.x,I.y,I.z),h.push(ie/g),h.push(1-B/_),O+=1}}for(let B=0;B<_;B++)for(let j=0;j<g;j++){let ie=f+j+F*B,$=f+j+F*(B+1),Q=f+(j+1)+F*(B+1),ue=f+(j+1)+F*B;l.push(ie,$,ue),l.push($,Q,ue),K+=6}a.addGroup(d,K,P),d+=K,f+=O}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}};var zn=class i extends Rt{constructor(e=1,t=1,n=1,s=32,r=1,o=!1,a=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:n,radialSegments:s,heightSegments:r,openEnded:o,thetaStart:a,thetaLength:l};let c=this;s=Math.floor(s),r=Math.floor(r);let u=[],h=[],f=[],d=[],p=0,v=[],m=n/2,x=0;y(),o===!1&&(e>0&&M(!0),t>0&&M(!1)),this.setIndex(u),this.setAttribute("position",new ot(h,3)),this.setAttribute("normal",new ot(f,3)),this.setAttribute("uv",new ot(d,2));function y(){let S=new D,b=new D,w=0,g=(t-e)/n;for(let _=0;_<=r;_++){let P=[],T=_/r,E=T*(t-e)+e;for(let C=0;C<=s;C++){let U=C/s,N=U*l+a,F=Math.sin(N),G=Math.cos(N);b.x=E*F,b.y=-T*n+m,b.z=E*G,h.push(b.x,b.y,b.z),S.set(F,g,G).normalize(),f.push(S.x,S.y,S.z),d.push(U,1-T),P.push(p++)}v.push(P)}for(let _=0;_<s;_++)for(let P=0;P<r;P++){let T=v[P][_],E=v[P+1][_],C=v[P+1][_+1],U=v[P][_+1];(e>0||P!==0)&&(u.push(T,E,U),w+=3),(t>0||P!==r-1)&&(u.push(E,C,U),w+=3)}c.addGroup(x,w,0),x+=w}function M(S){let b=p,w=new Fe,g=new D,_=0,P=S===!0?e:t,T=S===!0?1:-1;for(let C=1;C<=s;C++)h.push(0,m*T,0),f.push(0,T,0),d.push(.5,.5),p++;let E=p;for(let C=0;C<=s;C++){let N=C/s*l+a,F=Math.cos(N),G=Math.sin(N);g.x=P*G,g.y=m*T,g.z=P*F,h.push(g.x,g.y,g.z),f.push(0,T,0),w.x=F*.5+.5,w.y=G*.5*T+.5,d.push(w.x,w.y),p++}for(let C=0;C<s;C++){let U=b+C,N=E+C;S===!0?u.push(N,N+1,U):u.push(N+1,N,U),_+=3}c.addGroup(x,_,S===!0?1:2),x+=_}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}};var io=class i extends Rt{constructor(e=[],t=[],n=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:e,indices:t,radius:n,detail:s};let r=[],o=[];a(s),c(n),u(),this.setAttribute("position",new ot(r,3)),this.setAttribute("normal",new ot(r.slice(),3)),this.setAttribute("uv",new ot(o,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function a(y){let M=new D,S=new D,b=new D;for(let w=0;w<t.length;w+=3)d(t[w+0],M),d(t[w+1],S),d(t[w+2],b),l(M,S,b,y)}function l(y,M,S,b){let w=b+1,g=[];for(let _=0;_<=w;_++){g[_]=[];let P=y.clone().lerp(S,_/w),T=M.clone().lerp(S,_/w),E=w-_;for(let C=0;C<=E;C++)C===0&&_===w?g[_][C]=P:g[_][C]=P.clone().lerp(T,C/E)}for(let _=0;_<w;_++)for(let P=0;P<2*(w-_)-1;P++){let T=Math.floor(P/2);P%2===0?(f(g[_][T+1]),f(g[_+1][T]),f(g[_][T])):(f(g[_][T+1]),f(g[_+1][T+1]),f(g[_+1][T]))}}function c(y){let M=new D;for(let S=0;S<r.length;S+=3)M.x=r[S+0],M.y=r[S+1],M.z=r[S+2],M.normalize().multiplyScalar(y),r[S+0]=M.x,r[S+1]=M.y,r[S+2]=M.z}function u(){let y=new D;for(let M=0;M<r.length;M+=3){y.x=r[M+0],y.y=r[M+1],y.z=r[M+2];let S=m(y)/2/Math.PI+.5,b=x(y)/Math.PI+.5;o.push(S,1-b)}p(),h()}function h(){for(let y=0;y<o.length;y+=6){let M=o[y+0],S=o[y+2],b=o[y+4],w=Math.max(M,S,b),g=Math.min(M,S,b);w>.9&&g<.1&&(M<.2&&(o[y+0]+=1),S<.2&&(o[y+2]+=1),b<.2&&(o[y+4]+=1))}}function f(y){r.push(y.x,y.y,y.z)}function d(y,M){let S=y*3;M.x=e[S+0],M.y=e[S+1],M.z=e[S+2]}function p(){let y=new D,M=new D,S=new D,b=new D,w=new Fe,g=new Fe,_=new Fe;for(let P=0,T=0;P<r.length;P+=9,T+=6){y.set(r[P+0],r[P+1],r[P+2]),M.set(r[P+3],r[P+4],r[P+5]),S.set(r[P+6],r[P+7],r[P+8]),w.set(o[T+0],o[T+1]),g.set(o[T+2],o[T+3]),_.set(o[T+4],o[T+5]),b.copy(y).add(M).add(S).divideScalar(3);let E=m(b);v(w,T+0,y,E),v(g,T+2,M,E),v(_,T+4,S,E)}}function v(y,M,S,b){b<0&&y.x===1&&(o[M]=y.x-1),S.x===0&&S.z===0&&(o[M]=b/2/Math.PI+.5)}function m(y){return Math.atan2(y.z,-y.x)}function x(y){return Math.atan2(-y.y,Math.sqrt(y.x*y.x+y.z*y.z))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.vertices,e.indices,e.radius,e.detail)}};var jn=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){nt("Curve: .getPoint() not implemented.")}getPointAt(e,t){let n=this.getUtoTmapping(e);return this.getPoint(n,t)}getPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return t}getSpacedPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPointAt(n/e));return t}getLength(){let e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let t=[],n,s=this.getPoint(0),r=0;t.push(0);for(let o=1;o<=e;o++)n=this.getPoint(o/e),r+=n.distanceTo(s),t.push(r),s=n;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t=null){let n=this.getLengths(),s=0,r=n.length,o;t?o=t:o=e*n[r-1];let a=0,l=r-1,c;for(;a<=l;)if(s=Math.floor(a+(l-a)/2),c=n[s]-o,c<0)a=s+1;else if(c>0)l=s-1;else{l=s;break}if(s=l,n[s]===o)return s/(r-1);let u=n[s],f=n[s+1]-u,d=(o-u)/f;return(s+d)/(r-1)}getTangent(e,t){let s=e-1e-4,r=e+1e-4;s<0&&(s=0),r>1&&(r=1);let o=this.getPoint(s),a=this.getPoint(r),l=t||(o.isVector2?new Fe:new D);return l.copy(a).sub(o).normalize(),l}getTangentAt(e,t){let n=this.getUtoTmapping(e);return this.getTangent(n,t)}computeFrenetFrames(e,t=!1){let n=new D,s=[],r=[],o=[],a=new D,l=new tt;for(let d=0;d<=e;d++){let p=d/e;s[d]=this.getTangentAt(p,new D)}r[0]=new D,o[0]=new D;let c=Number.MAX_VALUE,u=Math.abs(s[0].x),h=Math.abs(s[0].y),f=Math.abs(s[0].z);u<=c&&(c=u,n.set(1,0,0)),h<=c&&(c=h,n.set(0,1,0)),f<=c&&n.set(0,0,1),a.crossVectors(s[0],n).normalize(),r[0].crossVectors(s[0],a),o[0].crossVectors(s[0],r[0]);for(let d=1;d<=e;d++){if(r[d]=r[d-1].clone(),o[d]=o[d-1].clone(),a.crossVectors(s[d-1],s[d]),a.length()>Number.EPSILON){a.normalize();let p=Math.acos(ft(s[d-1].dot(s[d]),-1,1));r[d].applyMatrix4(l.makeRotationAxis(a,p))}o[d].crossVectors(s[d],r[d])}if(t===!0){let d=Math.acos(ft(r[0].dot(r[e]),-1,1));d/=e,s[0].dot(a.crossVectors(r[0],r[e]))>0&&(d=-d);for(let p=1;p<=e;p++)r[p].applyMatrix4(l.makeRotationAxis(s[p],d*p)),o[p].crossVectors(s[p],r[p])}return{tangents:s,normals:r,binormals:o}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}toJSON(){let e={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}},so=class extends jn{constructor(e=0,t=0,n=1,s=1,r=0,o=Math.PI*2,a=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=e,this.aY=t,this.xRadius=n,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=o,this.aClockwise=a,this.aRotation=l}getPoint(e,t=new Fe){let n=t,s=Math.PI*2,r=this.aEndAngle-this.aStartAngle,o=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(o?r=0:r=s),this.aClockwise===!0&&!o&&(r===s?r=-s:r=r-s);let a=this.aStartAngle+e*r,l=this.aX+this.xRadius*Math.cos(a),c=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){let u=Math.cos(this.aRotation),h=Math.sin(this.aRotation),f=l-this.aX,d=c-this.aY;l=f*u-d*h+this.aX,c=f*h+d*u+this.aY}return n.set(l,c)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){let e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}},Va=class extends so{constructor(e,t,n,s,r,o){super(e,t,n,n,s,r,o),this.isArcCurve=!0,this.type="ArcCurve"}};function Bh(){let i=0,e=0,t=0,n=0;function s(r,o,a,l){i=r,e=a,t=-3*r+3*o-2*a-l,n=2*r-2*o+a+l}return{initCatmullRom:function(r,o,a,l,c){s(o,a,c*(a-r),c*(l-o))},initNonuniformCatmullRom:function(r,o,a,l,c,u,h){let f=(o-r)/c-(a-r)/(c+u)+(a-o)/u,d=(a-o)/u-(l-o)/(u+h)+(l-a)/h;f*=u,d*=u,s(o,a,f,d)},calc:function(r){let o=r*r,a=o*r;return i+e*r+t*o+n*a}}}var Pd=new D,Id=new D,sh=new Bh,rh=new Bh,oh=new Bh,fr=class extends jn{constructor(e=[],t=!1,n="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=n,this.tension=s}getPoint(e,t=new D){let n=t,s=this.points,r=s.length,o=(r-(this.closed?0:1))*e,a=Math.floor(o),l=o-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/r)+1)*r:l===0&&a===r-1&&(a=r-2,l=1);let c,u;this.closed||a>0?c=s[(a-1)%r]:(Id.subVectors(s[0],s[1]).add(s[0]),c=Id);let h=s[a%r],f=s[(a+1)%r];if(this.closed||a+2<r?u=s[(a+2)%r]:(Pd.subVectors(s[r-1],s[r-2]).add(s[r-1]),u=Pd),this.curveType==="centripetal"||this.curveType==="chordal"){let d=this.curveType==="chordal"?.5:.25,p=Math.pow(c.distanceToSquared(h),d),v=Math.pow(h.distanceToSquared(f),d),m=Math.pow(f.distanceToSquared(u),d);v<1e-4&&(v=1),p<1e-4&&(p=v),m<1e-4&&(m=v),sh.initNonuniformCatmullRom(c.x,h.x,f.x,u.x,p,v,m),rh.initNonuniformCatmullRom(c.y,h.y,f.y,u.y,p,v,m),oh.initNonuniformCatmullRom(c.z,h.z,f.z,u.z,p,v,m)}else this.curveType==="catmullrom"&&(sh.initCatmullRom(c.x,h.x,f.x,u.x,this.tension),rh.initCatmullRom(c.y,h.y,f.y,u.y,this.tension),oh.initCatmullRom(c.z,h.z,f.z,u.z,this.tension));return n.set(sh.calc(l),rh.calc(l),oh.calc(l)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(s.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let s=this.points[t];e.points.push(s.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(new D().fromArray(s))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}};function Ld(i,e,t,n,s){let r=(n-e)*.5,o=(s-t)*.5,a=i*i,l=i*a;return(2*t-2*n+r+o)*l+(-3*t+3*n-2*r-o)*a+r*i+t}function ng(i,e){let t=1-i;return t*t*e}function ig(i,e){return 2*(1-i)*i*e}function sg(i,e){return i*i*e}function qr(i,e,t,n){return ng(i,e)+ig(i,t)+sg(i,n)}function rg(i,e){let t=1-i;return t*t*t*e}function og(i,e){let t=1-i;return 3*t*t*i*e}function ag(i,e){return 3*(1-i)*i*i*e}function lg(i,e){return i*i*i*e}function Yr(i,e,t,n,s){return rg(i,e)+og(i,t)+ag(i,n)+lg(i,s)}var Ha=class extends jn{constructor(e=new Fe,t=new Fe,n=new Fe,s=new Fe){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=e,this.v1=t,this.v2=n,this.v3=s}getPoint(e,t=new Fe){let n=t,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(Yr(e,s.x,r.x,o.x,a.x),Yr(e,s.y,r.y,o.y,a.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},Wa=class extends jn{constructor(e=new D,t=new D,n=new D,s=new D){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=e,this.v1=t,this.v2=n,this.v3=s}getPoint(e,t=new D){let n=t,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(Yr(e,s.x,r.x,o.x,a.x),Yr(e,s.y,r.y,o.y,a.y),Yr(e,s.z,r.z,o.z,a.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},Xa=class extends jn{constructor(e=new Fe,t=new Fe){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=e,this.v2=t}getPoint(e,t=new Fe){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new Fe){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},qa=class extends jn{constructor(e=new D,t=new D){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=e,this.v2=t}getPoint(e,t=new D){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new D){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Ya=class extends jn{constructor(e=new Fe,t=new Fe,n=new Fe){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new Fe){let n=t,s=this.v0,r=this.v1,o=this.v2;return n.set(qr(e,s.x,r.x,o.x),qr(e,s.y,r.y,o.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},ro=class extends jn{constructor(e=new D,t=new D,n=new D){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new D){let n=t,s=this.v0,r=this.v1,o=this.v2;return n.set(qr(e,s.x,r.x,o.x),qr(e,s.y,r.y,o.y),qr(e,s.z,r.z,o.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Za=class extends jn{constructor(e=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=e}getPoint(e,t=new Fe){let n=t,s=this.points,r=(s.length-1)*e,o=Math.floor(r),a=r-o,l=s[o===0?o:o-1],c=s[o],u=s[o>s.length-2?s.length-1:o+1],h=s[o>s.length-3?s.length-1:o+2];return n.set(Ld(a,l.x,c.x,u.x,h.x),Ld(a,l.y,c.y,u.y,h.y)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(s.clone())}return this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let s=this.points[t];e.points.push(s.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(new Fe().fromArray(s))}return this}},cg=Object.freeze({__proto__:null,ArcCurve:Va,CatmullRomCurve3:fr,CubicBezierCurve:Ha,CubicBezierCurve3:Wa,EllipseCurve:so,LineCurve:Xa,LineCurve3:qa,QuadraticBezierCurve:Ya,QuadraticBezierCurve3:ro,SplineCurve:Za});var pr=class i extends io{constructor(e=1,t=0){let n=(1+Math.sqrt(5))/2,s=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1],r=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(s,r,e,t),this.type="IcosahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new i(e.radius,e.detail)}};var oo=class i extends io{constructor(e=1,t=0){let n=[1,0,0,-1,0,0,0,1,0,0,-1,0,0,0,1,0,0,-1],s=[0,2,4,0,4,3,0,3,5,0,5,2,1,2,5,1,5,3,1,3,4,1,4,2];super(n,s,e,t),this.type="OctahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new i(e.radius,e.detail)}},Sn=class i extends Rt{constructor(e=1,t=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:n,heightSegments:s};let r=e/2,o=t/2,a=Math.floor(n),l=Math.floor(s),c=a+1,u=l+1,h=e/a,f=t/l,d=[],p=[],v=[],m=[];for(let x=0;x<u;x++){let y=x*f-o;for(let M=0;M<c;M++){let S=M*h-r;p.push(S,-y,0),v.push(0,0,1),m.push(M/a),m.push(1-x/l)}}for(let x=0;x<l;x++)for(let y=0;y<a;y++){let M=y+c*x,S=y+c*(x+1),b=y+1+c*(x+1),w=y+1+c*x;d.push(M,S,w),d.push(S,b,w)}this.setIndex(d),this.setAttribute("position",new ot(p,3)),this.setAttribute("normal",new ot(v,3)),this.setAttribute("uv",new ot(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.widthSegments,e.heightSegments)}};var bs=class i extends Rt{constructor(e=1,t=32,n=16,s=0,r=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:n,phiStart:s,phiLength:r,thetaStart:o,thetaLength:a},t=Math.max(3,Math.floor(t)),n=Math.max(2,Math.floor(n));let l=Math.min(o+a,Math.PI),c=0,u=[],h=new D,f=new D,d=[],p=[],v=[],m=[];for(let x=0;x<=n;x++){let y=[],M=x/n,S=o+M*a,b=e*Math.cos(S),w=Math.sqrt(e*e-b*b),g=0;x===0&&o===0?g=.5/t:x===n&&l===Math.PI&&(g=-.5/t);for(let _=0;_<=t;_++){let P=_/t,T=s+P*r;h.x=-w*Math.cos(T),h.y=b,h.z=w*Math.sin(T),p.push(h.x,h.y,h.z),f.copy(h).normalize(),v.push(f.x,f.y,f.z),m.push(P+g,1-M),y.push(c++)}u.push(y)}for(let x=0;x<n;x++)for(let y=0;y<t;y++){let M=u[x][y+1],S=u[x][y],b=u[x+1][y],w=u[x+1][y+1];(x!==0||o>0)&&d.push(M,S,w),(x!==n-1||l<Math.PI)&&d.push(S,b,w)}this.setIndex(d),this.setAttribute("position",new ot(p,3)),this.setAttribute("normal",new ot(v,3)),this.setAttribute("uv",new ot(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}};var ao=class i extends Rt{constructor(e=new ro(new D(-1,-1,0),new D(-1,1,0),new D(1,1,0)),t=64,n=1,s=8,r=!1){super(),this.type="TubeGeometry",this.parameters={path:e,tubularSegments:t,radius:n,radialSegments:s,closed:r};let o=e.computeFrenetFrames(t,r);this.tangents=o.tangents,this.normals=o.normals,this.binormals=o.binormals;let a=new D,l=new D,c=new Fe,u=new D,h=[],f=[],d=[],p=[];v(),this.setIndex(p),this.setAttribute("position",new ot(h,3)),this.setAttribute("normal",new ot(f,3)),this.setAttribute("uv",new ot(d,2));function v(){for(let M=0;M<t;M++)m(M);m(r===!1?t:0),y(),x()}function m(M){u=e.getPointAt(M/t,u);let S=o.normals[M],b=o.binormals[M];for(let w=0;w<=s;w++){let g=w/s*Math.PI*2,_=Math.sin(g),P=-Math.cos(g);l.x=P*S.x+_*b.x,l.y=P*S.y+_*b.y,l.z=P*S.z+_*b.z,l.normalize(),f.push(l.x,l.y,l.z),a.x=u.x+n*l.x,a.y=u.y+n*l.y,a.z=u.z+n*l.z,h.push(a.x,a.y,a.z)}}function x(){for(let M=1;M<=t;M++)for(let S=1;S<=s;S++){let b=(s+1)*(M-1)+(S-1),w=(s+1)*M+(S-1),g=(s+1)*M+S,_=(s+1)*(M-1)+S;p.push(b,w,_),p.push(w,g,_)}}function y(){for(let M=0;M<=t;M++)for(let S=0;S<=s;S++)c.x=M/t,c.y=S/s,d.push(c.x,c.y)}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON();return e.path=this.parameters.path.toJSON(),e}static fromJSON(e){return new i(new cg[e.path.type]().fromJSON(e.path),e.tubularSegments,e.radius,e.radialSegments,e.closed)}};function Ls(i){let e={};for(let t in i){e[t]={};for(let n in i[t]){let s=i[t][n];if(Dd(s))s.isRenderTargetTexture?(nt("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][n]=null):e[t][n]=s.clone();else if(Array.isArray(s))if(Dd(s[0])){let r=[];for(let o=0,a=s.length;o<a;o++)r[o]=s[o].clone();e[t][n]=r}else e[t][n]=s.slice();else e[t][n]=s}}return e}function bn(i){let e={};for(let t=0;t<i.length;t++){let n=Ls(i[t]);for(let s in n)e[s]=n[s]}return e}function Dd(i){return i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)}function hg(i){let e=[];for(let t=0;t<i.length;t++)e.push(i[t].clone());return e}function kh(i){let e=i.getRenderTarget();return e===null?i.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:mt.workingColorSpace}var Xt={clone:Ls,merge:bn},ug=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,dg=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,vt=class extends mi{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=ug,this.fragmentShader=dg,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=Ls(e.uniforms),this.uniformsGroups=hg(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let s in this.uniforms){let o=this.uniforms[s].value;o&&o.isTexture?t.uniforms[s]={type:"t",value:o.toJSON(e).uuid}:o&&o.isColor?t.uniforms[s]={type:"c",value:o.getHex()}:o&&o.isVector2?t.uniforms[s]={type:"v2",value:o.toArray()}:o&&o.isVector3?t.uniforms[s]={type:"v3",value:o.toArray()}:o&&o.isVector4?t.uniforms[s]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?t.uniforms[s]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?t.uniforms[s]={type:"m4",value:o.toArray()}:t.uniforms[s]={value:o}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let n={};for(let s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}fromJSON(e,t){if(super.fromJSON(e,t),e.uniforms!==void 0)for(let n in e.uniforms){let s=e.uniforms[n];switch(this.uniforms[n]={},s.type){case"t":this.uniforms[n].value=t[s.value]||null;break;case"c":this.uniforms[n].value=new Pe().setHex(s.value);break;case"v2":this.uniforms[n].value=new Fe().fromArray(s.value);break;case"v3":this.uniforms[n].value=new D().fromArray(s.value);break;case"v4":this.uniforms[n].value=new gt().fromArray(s.value);break;case"m3":this.uniforms[n].value=new lt().fromArray(s.value);break;case"m4":this.uniforms[n].value=new tt().fromArray(s.value);break;default:this.uniforms[n].value=s.value}}if(e.defines!==void 0&&(this.defines=e.defines),e.vertexShader!==void 0&&(this.vertexShader=e.vertexShader),e.fragmentShader!==void 0&&(this.fragmentShader=e.fragmentShader),e.glslVersion!==void 0&&(this.glslVersion=e.glslVersion),e.extensions!==void 0)for(let n in e.extensions)this.extensions[n]=e.extensions[n];return e.lights!==void 0&&(this.lights=e.lights),e.clipping!==void 0&&(this.clipping=e.clipping),this}},mr=class extends vt{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}},Fn=class extends mi{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new Pe(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Pe(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Sr,this.normalScale=new Fe(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new En,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}};var lo=class extends mi{constructor(e){super(),this.isMeshNormalMaterial=!0,this.type="MeshNormalMaterial",this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Sr,this.normalScale=new Fe(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.flatShading=!1,this.setValues(e)}copy(e){return super.copy(e),this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.flatShading=e.flatShading,this}},co=class extends mi{constructor(e){super(),this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new Pe(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Pe(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Sr,this.normalScale=new Fe(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new En,this.combine=hl,this.reflectivity=1,this.envMapIntensity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.envMapIntensity=e.envMapIntensity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},Ka=class extends mi{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=hf,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},ja=class extends mi{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function $s(i,e){return!i||i.constructor===e?i:typeof e.BYTES_PER_ELEMENT=="number"?new e(i):Array.prototype.slice.call(i)}function Ta(i){return i!==void 0&&i.inTangents!==void 0&&i.outTangents!==void 0}var ts=class{constructor(e,t,n,s){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new t.constructor(n),this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,n=this._cachedIndex,s=t[n],r=t[n-1];n:{e:{let o;t:{i:if(!(e<s)){for(let a=n+2;;){if(s===void 0){if(e<r)break i;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(r=s,s=t[++n],e<s)break e}o=t.length;break t}if(!(e>=r)){let a=t[1];e<a&&(n=2,r=a);for(let l=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===l)break;if(s=r,r=t[--n-1],e>=r)break e}o=n,n=0;break t}break n}for(;n<o;){let a=n+o>>>1;e<t[a]?o=a:n=a+1}if(s=t[n],r=t[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,e,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=e*s;for(let o=0;o!==s;++o)t[o]=n[r+o];return t}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},Ja=class extends ts{constructor(e,t,n,s){super(e,t,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:hh,endingEnd:hh}}intervalChanged_(e,t,n){let s=this.parameterPositions,r=e-2,o=e+1,a=s[r],l=s[o];if(a===void 0)switch(this.getSettings_().endingStart){case uh:r=e,a=2*t-n;break;case dh:r=s.length-2,a=t+s[r]-s[r+1];break;default:r=e,a=n}if(l===void 0)switch(this.getSettings_().endingEnd){case uh:o=e,l=2*n-t;break;case dh:o=1,l=n+s[1]-s[0];break;default:o=e-1,l=t}let c=(n-t)*.5,u=this.valueSize;this._weightPrev=c/(t-a),this._weightNext=c/(l-n),this._offsetPrev=r*u,this._offsetNext=o*u}interpolate_(e,t,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=e*a,c=l-a,u=this._offsetPrev,h=this._offsetNext,f=this._weightPrev,d=this._weightNext,p=(n-t)/(s-t),v=p*p,m=v*p,x=-f*m+2*f*v-f*p,y=(1+f)*m+(-1.5-2*f)*v+(-.5+f)*p+1,M=(-1-d)*m+(1.5+d)*v+.5*p,S=d*m-d*v;for(let b=0;b!==a;++b)r[b]=x*o[u+b]+y*o[c+b]+M*o[l+b]+S*o[h+b];return r}},Qa=class extends ts{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e,t,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=e*a,c=l-a,u=(n-t)/(s-t),h=1-u;for(let f=0;f!==a;++f)r[f]=o[c+f]*h+o[l+f]*u;return r}},$a=class extends ts{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e){return this.copySampleValue_(e-1)}},el=class extends ts{interpolate_(e,t,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=e*a,c=l-a,u=this.inTangents,h=this.outTangents;if(!u||!h){let p=(n-t)/(s-t),v=1-p;for(let m=0;m!==a;++m)r[m]=o[c+m]*v+o[l+m]*p;return r}let f=a*2,d=e-1;for(let p=0;p!==a;++p){let v=o[c+p],m=o[l+p],x=d*f+p*2,y=h[x],M=h[x+1],S=e*f+p*2,b=u[S],w=u[S+1],g=pg(n,t,y,b,s);r[p]=Af(g,v,M,w,m)}return r}};function Af(i,e,t,n,s){let r=1-i;return r*r*r*e+3*r*r*i*t+3*r*i*i*n+i*i*i*s}function fg(i,e,t,n,s){let r=1-i;return 3*r*r*(t-e)+6*r*i*(n-t)+3*i*i*(s-n)}function pg(i,e,t,n,s){let r=(i-e)/(s-e);for(let o=0;o<8;o++){let a=Af(r,e,t,n,s)-i;if(Math.abs(a)<1e-10)break;let l=fg(r,e,t,n,s);if(Math.abs(l)<1e-10)break;r=Math.max(0,Math.min(1,r-a/l))}return r}var Bn=class{constructor(e,t,n,s){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=$s(t,this.TimeBufferType),this.values=$s(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:$s(e.times,Array),values:$s(e.values,Array)};let s=e.getInterpolation();s!==e.DefaultInterpolation&&(n.interpolation=s),Ta(e.settings)&&(n.settings={inTangents:$s(e.settings.inTangents,Array),outTangents:$s(e.settings.outTangents,Array)})}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new $a(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new Qa(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new Ja(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodBezier(e){let t=new el(this.times,this.values,this.getValueSize(),e);return this.settings&&(t.inTangents=this.settings.inTangents,t.outTangents=this.settings.outTangents),t}setInterpolation(e){let t;switch(e){case Zr:t=this.InterpolantFactoryMethodDiscrete;break;case Fa:t=this.InterpolantFactoryMethodLinear;break;case Ra:t=this.InterpolantFactoryMethodSmooth;break;case ch:t=this.InterpolantFactoryMethodBezier;break}if(t===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return nt("KeyframeTrack:",n),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Zr;case this.InterpolantFactoryMethodLinear:return Fa;case this.InterpolantFactoryMethodSmooth:return Ra;case this.InterpolantFactoryMethodBezier:return ch}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let n=0,s=t.length;n!==s;++n)t[n]+=e;Ta(this.settings)&&(Nd(this.settings.inTangents,e),Nd(this.settings.outTangents,e))}return this}scale(e){if(e!==1){let t=this.times;for(let n=0,s=t.length;n!==s;++n)t[n]*=e;Ta(this.settings)&&(Ud(this.settings.inTangents,e),Ud(this.settings.outTangents,e))}return this}trim(e,t){let n=this.times,s=n.length,r=0,o=s-1;for(;r!==s&&n[r]<e;)++r;for(;o!==-1&&n[o]>t;)--o;if(++o,r!==0||o!==s){r>=o&&(o=Math.max(o,1),r=o-1);let a=this.getValueSize();this.times=n.slice(r,o),this.values=this.values.slice(r*a,o*a)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(at("KeyframeTrack: Invalid value size in track.",this),e=!1);let n=this.times,s=this.values,r=n.length;r===0&&(at("KeyframeTrack: Track is empty.",this),e=!1);let o=null;for(let a=0;a!==r;a++){let l=n[a];if(typeof l=="number"&&isNaN(l)){at("KeyframeTrack: Time is not a valid number.",this,a,l),e=!1;break}if(o!==null&&o>l){at("KeyframeTrack: Out of order keys.",this,a,l,o),e=!1;break}o=l}if(s!==void 0&&gm(s))for(let a=0,l=s.length;a!==l;++a){let c=s[a];if(isNaN(c)){at("KeyframeTrack: Value is not a valid number.",this,a,c),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===Ra,r=e.length-1,o=1;for(let a=1;a<r;++a){let l=!1,c=e[a],u=e[a+1];if(c!==u&&(a!==1||c!==e[0]))if(s)l=!0;else{let h=a*n,f=h-n,d=h+n;for(let p=0;p!==n;++p){let v=t[h+p];if(v!==t[f+p]||v!==t[d+p]){l=!0;break}}}if(l){if(a!==o){e[o]=e[a];let h=a*n,f=o*n;for(let d=0;d!==n;++d)t[f+d]=t[h+d]}++o}}if(r>0){e[o]=e[r];for(let a=r*n,l=o*n,c=0;c!==n;++c)t[l+c]=t[a+c];++o}return o!==e.length?(this.times=e.slice(0,o),this.values=t.slice(0,o*n)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),n=this.constructor,s=new n(this.name,e,t);return s.createInterpolant=this.createInterpolant,Ta(this.settings)&&(s.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),s}};function Nd(i,e){for(let t=0,n=i.length;t!==n;t+=2)i[t]+=e}function Ud(i,e){for(let t=0,n=i.length;t!==n;t+=2)i[t]*=e}Bn.prototype.ValueTypeName="";Bn.prototype.TimeBufferType=Float32Array;Bn.prototype.ValueBufferType=Float32Array;Bn.prototype.DefaultInterpolation=Fa;var ns=class extends Bn{constructor(e,t,n){super(e,t,n)}};ns.prototype.ValueTypeName="bool";ns.prototype.ValueBufferType=Array;ns.prototype.DefaultInterpolation=Zr;ns.prototype.InterpolantFactoryMethodLinear=void 0;ns.prototype.InterpolantFactoryMethodSmooth=void 0;var tl=class extends Bn{constructor(e,t,n,s){super(e,t,n,s)}};tl.prototype.ValueTypeName="color";var nl=class extends Bn{constructor(e,t,n,s){super(e,t,n,s)}};nl.prototype.ValueTypeName="number";var il=class extends ts{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e,t,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=(n-t)/(s-t),c=e*a;for(let u=c+a;c!==u;c+=4)xt.slerpFlat(r,0,o,c-a,o,c,l);return r}},ho=class extends Bn{constructor(e,t,n,s){super(e,t,n,s)}InterpolantFactoryMethodLinear(e){return new il(this.times,this.values,this.getValueSize(),e)}};ho.prototype.ValueTypeName="quaternion";ho.prototype.InterpolantFactoryMethodSmooth=void 0;var is=class extends Bn{constructor(e,t,n){super(e,t,n)}};is.prototype.ValueTypeName="string";is.prototype.ValueBufferType=Array;is.prototype.DefaultInterpolation=Zr;is.prototype.InterpolantFactoryMethodLinear=void 0;is.prototype.InterpolantFactoryMethodSmooth=void 0;var sl=class extends Bn{constructor(e,t,n,s){super(e,t,n,s)}};sl.prototype.ValueTypeName="vector";var rl=class{constructor(e,t,n){let s=this,r=!1,o=0,a=0,l,c=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=n,this._abortController=null,this.itemStart=function(u){a++,r===!1&&s.onStart!==void 0&&s.onStart(u,o,a),r=!0},this.itemEnd=function(u){o++,s.onProgress!==void 0&&s.onProgress(u,o,a),o===a&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(u){s.onError!==void 0&&s.onError(u)},this.resolveURL=function(u){return u=u.normalize("NFC"),l?l(u):u},this.setURLModifier=function(u){return l=u,this},this.addHandler=function(u,h){return c.push(u,h),this},this.removeHandler=function(u){let h=c.indexOf(u);return h!==-1&&c.splice(h,2),this},this.getHandler=function(u){for(let h=0,f=c.length;h<f;h+=2){let d=c[h],p=c[h+1];if(d.global&&(d.lastIndex=0),d.test(u))return p}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},Ef=new rl,ol=class{constructor(e){this.manager=e!==void 0?e:Ef,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(e,t){let n=this;return new Promise(function(s,r){n.load(e,s,t,r)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}setPriority(e){return this.priority=e,this}setCache(e){return this.cache=e,this}abort(){return this}};ol.DEFAULT_MATERIAL_NAME="__DEFAULT";var gi=class extends Ht{static registerNode(e){this.prototype._lightNode=e}constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new Pe(e),this.intensity=t}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,t}},uo=class extends gi{constructor(e,t,n){super(e,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Ht.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Pe(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}toJSON(e){let t=super.toJSON(e);return t.object.groundColor=this.groundColor.getHex(),t}},ah=new tt,Od=new D,zd=new D,gr=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.biasNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new Fe(512,512),this.mapType=cn,this.map=null,this.mapPass=null,this.matrix=new tt,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new es,this._frameExtents=new Fe(1,1),this._viewportCount=1,this._viewports=[new gt(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera;Od.setFromMatrixPosition(e.matrixWorld),t.position.copy(Od),zd.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(zd),t.updateMatrixWorld(),this._updateMatrix(t,this.matrix,this._frustum)}_updateMatrix(e,t,n,s){ah.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),n.setFromProjectionMatrix(ah,e.coordinateSystem,e.reversedDepth);let r=this._frameExtents,o=s?s.z/r.x:1,a=s?s.w/r.y:1,l=s?s.x/r.x:0,c=s?s.y/r.y:0;e.coordinateSystem===sr||e.reversedDepth?t.set(.5*o,0,0,.5*o+l,0,.5*a,0,.5*a+c,0,0,1,0,0,0,0,1):t.set(.5*o,0,0,.5*o+l,0,.5*a,0,.5*a+c,0,0,.5,.5,0,0,0,1),t.multiply(ah)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this.mapType=e.mapType,this.biasNode=e.biasNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return e.intensity=this.intensity,e.bias=this.bias,e.normalBias=this.normalBias,e.radius=this.radius,e.blurSamples=this.blurSamples,e.mapSize=this.mapSize.toArray(),e.mapType=this.mapType,e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}},Aa=new D,Ea=new xt,fi=new D,fo=class extends Ht{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new tt,this.projectionMatrix=new tt,this.projectionMatrixInverse=new tt,this.coordinateSystem=Zn,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose(Aa,Ea,fi),fi.x===1&&fi.y===1&&fi.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Aa,Ea,fi.set(1,1,1)).invert()}updateWorldMatrix(e,t,n=!1){super.updateWorldMatrix(e,t,n),this.matrixWorld.decompose(Aa,Ea,fi),fi.x===1&&fi.y===1&&fi.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Aa,Ea,fi.set(1,1,1)).invert()}clone(){return new this.constructor().copy(this)}},Qi=new D,Fd=new Fe,Bd=new Fe,Kt=class extends fo{constructor(e=50,t=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=ys*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(Wr*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return ys*2*Math.atan(Math.tan(Wr*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){Qi.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(Qi.x,Qi.y).multiplyScalar(-e/Qi.z),Qi.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(Qi.x,Qi.y).multiplyScalar(-e/Qi.z)}getViewSize(e,t){return this.getViewBounds(e,Fd,Bd),t.subVectors(Bd,Fd)}setViewOffset(e,t,n,s,r,o){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(Wr*.5*this.fov)/this.zoom,n=2*t,s=this.aspect*n,r=-.5*s,o=this.view;if(this.view!==null&&this.view.enabled){let l=o.fullWidth,c=o.fullHeight;r+=o.offsetX*s/l,t-=o.offsetY*n/c,s*=o.width/l,n*=o.height/c}let a=this.filmOffset;a!==0&&(r+=e*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,t,t-n,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},fh=class extends gr{constructor(){super(new Kt(50,1,.5,500)),this.isSpotLightShadow=!0,this.focus=1,this.aspect=1}updateMatrices(e){let t=this.camera,n=ys*2*e.angle*this.focus,s=this.mapSize.width/this.mapSize.height*this.aspect,r=e.distance||t.far;(n!==t.fov||s!==t.aspect||r!==t.far)&&(t.fov=n,t.aspect=s,t.far=r,t.updateProjectionMatrix()),super.updateMatrices(e)}copy(e){return super.copy(e),this.focus=e.focus,this.aspect=e.aspect,this}toJSON(){let e=super.toJSON();return e.focus=this.focus,e.aspect=this.aspect,e}},xr=class extends gi{constructor(e,t,n=0,s=Math.PI/3,r=0,o=2){super(e,t),this.isSpotLight=!0,this.type="SpotLight",this.position.copy(Ht.DEFAULT_UP),this.updateMatrix(),this.target=new Ht,this.distance=n,this.angle=s,this.penumbra=r,this.decay=o,this.map=null,this.shadow=new fh}get power(){return this.intensity*Math.PI}set power(e){this.intensity=e/Math.PI}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.angle=e.angle,this.penumbra=e.penumbra,this.decay=e.decay,this.target=e.target.clone(),this.map=e.map,this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.distance=this.distance,t.object.angle=this.angle,t.object.decay=this.decay,t.object.penumbra=this.penumbra,t.object.target=this.target.uuid,this.map&&this.map.isTexture&&(t.object.map=this.map.toJSON(e).uuid),t.object.shadow=this.shadow.toJSON(),t}},ph=class extends gr{constructor(){super(new Kt(90,1,.5,500)),this.isPointLightShadow=!0}},ws=class extends gi{constructor(e,t,n=0,s=2){super(e,t),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=s,this.shadow=new ph}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.distance=this.distance,t.object.decay=this.decay,t.object.shadow=this.shadow.toJSON(),t}},ki=class extends fo{constructor(e=-1,t=1,n=1,s=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=s,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,s,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=n-e,o=n+e,a=s+t,l=s-t;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,u=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,o=r+c*this.view.width,a-=u*this.view.offsetY,l=a-u*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},mh=class extends gr{constructor(){super(new ki(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},Ts=class extends gi{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Ht.DEFAULT_UP),this.updateMatrix(),this.target=new Ht,this.shadow=new mh}dispose(){super.dispose(),this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.shadow=this.shadow.toJSON(),t.object.target=this.target.uuid,t}},po=class extends gi{constructor(e,t){super(e,t),this.isAmbientLight=!0,this.type="AmbientLight"}};var er=-90,tr=1,ss=class extends Ht{constructor(e,t,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new Kt(er,tr,e,t);s.layers=this.layers,this.add(s);let r=new Kt(er,tr,e,t);r.layers=this.layers,this.add(r);let o=new Kt(er,tr,e,t);o.layers=this.layers,this.add(o);let a=new Kt(er,tr,e,t);a.layers=this.layers,this.add(a);let l=new Kt(er,tr,e,t);l.layers=this.layers,this.add(l);let c=new Kt(er,tr,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[n,s,r,o,a,l]=t;for(let c of t)this.remove(c);if(e===Zn)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(e===sr)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let c of t)this.add(c),c.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[r,o,a,l,c,u]=this.children,h=e.getRenderTarget(),f=e.getActiveCubeFace(),d=e.getActiveMipmapLevel(),p=e.xr.enabled;e.xr.enabled=!1;let v=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let m=!1;e.isWebGLRenderer===!0?m=e.state.buffers.depth.getReversed():m=e.reversedDepthBuffer,e.setRenderTarget(n,0,s),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,r),e.setRenderTarget(n,1,s),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,o),e.setRenderTarget(n,2,s),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,a),e.setRenderTarget(n,3,s),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,l),e.setRenderTarget(n,4,s),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,c),n.texture.mipmapsAutoUpdate=v,e.setRenderTarget(n,5,s),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,u),e.setRenderTarget(h,f,d),e.xr.enabled=p,n.texture.needsPMREMUpdate=!0}},al=class extends Kt{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e,this.perCameraFrustumCulled=!1}},mo=class{constructor(){this._previousTime=0,this._currentTime=0,this._startTime=performance.now(),this._delta=0,this._elapsed=0,this._timescale=1,this._document=null,this._pageVisibilityHandler=null}connect(e){this._document=e,e.hidden!==void 0&&(this._pageVisibilityHandler=mg.bind(this),e.addEventListener("visibilitychange",this._pageVisibilityHandler,!1))}disconnect(){this._pageVisibilityHandler!==null&&(this._document.removeEventListener("visibilitychange",this._pageVisibilityHandler),this._pageVisibilityHandler=null),this._document=null}getDelta(){return this._delta/1e3}getElapsed(){return this._elapsed/1e3}getTimescale(){return this._timescale}setTimescale(e){return this._timescale=e,this}reset(){return this._currentTime=performance.now()-this._startTime,this}dispose(){this.disconnect()}update(e){return this._pageVisibilityHandler!==null&&this._document.hidden===!0?this._delta=0:(this._previousTime=this._currentTime,this._currentTime=(e!==void 0?e:performance.now())-this._startTime,this._delta=(this._currentTime-this._previousTime)*this._timescale,this._elapsed+=this._delta),this}};function mg(){this._document.hidden===!1&&this.reset()}var Gh="\\[\\]\\.:\\/",gg=new RegExp("["+Gh+"]","g"),Vh="[^"+Gh+"]",xg="[^"+Gh.replace("\\.","")+"]",vg=/((?:WC+[\/:])*)/.source.replace("WC",Vh),yg=/(WCOD+)?/.source.replace("WCOD",xg),_g=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Vh),Mg=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Vh),Sg=new RegExp("^"+vg+yg+_g+Mg+"$"),bg=["material","materials","bones","map"],gh=class{constructor(e,t,n){let s=n||Ot.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,s)}getValue(e,t){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(e,t)}setValue(e,t){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}},Ot=class i{constructor(e,t,n){this.path=t,this.parsedPath=n||i.parseTrackName(t),this.node=i.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,n){return e&&e.isAnimationObjectGroup?new i.Composite(e,t,n):new i(e,t,n)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(gg,"")}static parseTrackName(e){let t=Sg.exec(e);if(t===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+e);let n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=n.nodeName.substring(s+1);bg.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+e);return n}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){let n=function(r){for(let o=0;o<r.length;o++){let a=r[o];if(a.name===t||a.uuid===t)return a;let l=n(a.children);if(l)return l}return null},s=n(e.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)e[t++]=n[s]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,n=t.objectName,s=t.propertyName,r=t.propertyIndex;if(e||(e=i.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){nt("PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let c=t.objectIndex;switch(n){case"materials":if(!e.material){at("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){at("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){at("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let u=0;u<e.length;u++)if(e[u].name===c){c=u;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){at("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){at("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[n]===void 0){at("PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[n]}if(c!==void 0){if(e[c]===void 0){at("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[c]}}let o=e[s];if(o===void 0){let c=t.nodeName;at("PropertyBinding: Trying to update property for track: "+c+"."+s+" but it wasn't found.",e);return}let a=this.Versioning.None;this.targetObject=e,e.isMaterial===!0?a=this.Versioning.NeedsUpdate:e.isObject3D===!0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!e.geometry){at("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){at("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[r]!==void 0&&(r=e.morphTargetDictionary[r])}l=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=r}else o.fromArray!==void 0&&o.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(l=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=s;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Ot.Composite=gh;Ot.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Ot.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Ot.prototype.GetterByBindingType=[Ot.prototype._getValue_direct,Ot.prototype._getValue_array,Ot.prototype._getValue_arrayElement,Ot.prototype._getValue_toArray];Ot.prototype.SetterByBindingTypeAndVersioning=[[Ot.prototype._setValue_direct,Ot.prototype._setValue_direct_setNeedsUpdate,Ot.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Ot.prototype._setValue_array,Ot.prototype._setValue_array_setNeedsUpdate,Ot.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Ot.prototype._setValue_arrayElement,Ot.prototype._setValue_arrayElement_setNeedsUpdate,Ot.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Ot.prototype._setValue_fromArray,Ot.prototype._setValue_fromArray_setNeedsUpdate,Ot.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var z3=new Float32Array(1);var kd=new tt,As=class{constructor(e,t,n=0,s=1/0){this.ray=new cr(e,t),this.near=n,this.far=s,this.camera=null,this.layers=new ar,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(e,t){this.ray.set(e,t)}setFromCamera(e,t){t.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(e.x,e.y,.5).unproject(t).sub(this.ray.origin).normalize(),this.camera=t):t.isOrthographicCamera?(this.ray.origin.set(e.x,e.y,t.projectionMatrix.elements[14]).unproject(t),this.ray.direction.set(0,0,-1).transformDirection(t.matrixWorld),this.camera=t):at("Raycaster: Unsupported camera type: "+t.type)}setFromXRController(e){return kd.identity().extractRotation(e.matrixWorld),this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(kd),this}intersectObject(e,t=!0,n=[]){return xh(e,this,n,t),n.sort(Gd),n}intersectObjects(e,t=!0,n=[]){for(let s=0,r=e.length;s<r;s++)xh(e[s],this,n,t);return n.sort(Gd),n}};function Gd(i,e){return i.distance-e.distance}function xh(i,e,t,n){let s=!0;if(i.layers.test(e.layers)&&i.raycast(e,t)===!1&&(s=!1),s===!0&&n===!0){let r=i.children;for(let o=0,a=r.length;o<a;o++)xh(r[o],e,t,!0)}}var Zh=class Zh{constructor(e,t,n,s){this.elements=[1,0,0,1],e!==void 0&&this.set(e,t,n,s)}identity(){return this.set(1,0,0,1),this}fromArray(e,t=0){for(let n=0;n<4;n++)this.elements[n]=e[n+t];return this}set(e,t,n,s){let r=this.elements;return r[0]=e,r[2]=t,r[1]=n,r[3]=s,this}};Zh.prototype.isMatrix2=!0;var vh=Zh;function Hh(i,e,t,n){let s=wg(n);switch(t){case Ch:return i*e;case rs:return i*e/s.components*s.byteLength;case xl:return i*e/s.components*s.byteLength;case os:return i*e*2/s.components*s.byteLength;case vl:return i*e*2/s.components*s.byteLength;case Ph:return i*e*3/s.components*s.byteLength;case un:return i*e*4/s.components*s.byteLength;case yl:return i*e*4/s.components*s.byteLength;case Ao:case Eo:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case Ro:case Co:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case Ml:case bl:return Math.max(i,16)*Math.max(e,8)/4;case _l:case Sl:return Math.max(i,8)*Math.max(e,8)/2;case wl:case Tl:case El:case Rl:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case Al:case Po:case Cl:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case Pl:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case Il:return Math.floor((i+4)/5)*Math.floor((e+3)/4)*16;case Ll:return Math.floor((i+4)/5)*Math.floor((e+4)/5)*16;case Dl:return Math.floor((i+5)/6)*Math.floor((e+4)/5)*16;case Nl:return Math.floor((i+5)/6)*Math.floor((e+5)/6)*16;case Ul:return Math.floor((i+7)/8)*Math.floor((e+4)/5)*16;case Ol:return Math.floor((i+7)/8)*Math.floor((e+5)/6)*16;case zl:return Math.floor((i+7)/8)*Math.floor((e+7)/8)*16;case Fl:return Math.floor((i+9)/10)*Math.floor((e+4)/5)*16;case Bl:return Math.floor((i+9)/10)*Math.floor((e+5)/6)*16;case kl:return Math.floor((i+9)/10)*Math.floor((e+7)/8)*16;case Gl:return Math.floor((i+9)/10)*Math.floor((e+9)/10)*16;case Vl:return Math.floor((i+11)/12)*Math.floor((e+9)/10)*16;case Hl:return Math.floor((i+11)/12)*Math.floor((e+11)/12)*16;case Wl:case Xl:case ql:return Math.ceil(i/4)*Math.ceil(e/4)*16;case Yl:case Zl:return Math.ceil(i/4)*Math.ceil(e/4)*8;case Io:case Kl:return Math.ceil(i/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function wg(i){switch(i){case cn:case Th:return{byteLength:1,components:1};case Mr:case Ah:case Mt:return{byteLength:2,components:1};case ml:case gl:return{byteLength:2,components:4};case ai:case pl:case hn:return{byteLength:4,components:1};case Eh:case Rh:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"187"}}));typeof window<"u"&&(window.__THREE__?nt("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="187");function Kf(){let i=null,e=!1,t=null,n=null;function s(r,o){n=i.requestAnimationFrame(s),t(r,o)}return{start:function(){e!==!0&&t!==null&&i!==null&&(n=i.requestAnimationFrame(s),e=!0)},stop:function(){i!==null&&i.cancelAnimationFrame(n),e=!1},setAnimationLoop:function(r){t=r},setContext:function(r){i=r}}}function Ag(i){let e=new WeakMap;function t(a,l){let c=a.array,u=a.usage,h=c.byteLength,f=i.createBuffer();i.bindBuffer(l,f),i.bufferData(l,c,u),a.onUploadCallback();let d;if(c instanceof Float32Array)d=i.FLOAT;else if(typeof Float16Array<"u"&&c instanceof Float16Array)d=i.HALF_FLOAT;else if(c instanceof Uint16Array)a.isFloat16BufferAttribute?d=i.HALF_FLOAT:d=i.UNSIGNED_SHORT;else if(c instanceof Int16Array)d=i.SHORT;else if(c instanceof Uint32Array)d=i.UNSIGNED_INT;else if(c instanceof Int32Array)d=i.INT;else if(c instanceof Int8Array)d=i.BYTE;else if(c instanceof Uint8Array)d=i.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)d=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:f,type:d,bytesPerElement:c.BYTES_PER_ELEMENT,version:a.version,size:h}}function n(a,l,c){let u=l.array,h=l.updateRanges;if(i.bindBuffer(c,a),h.length===0)i.bufferSubData(c,0,u);else{h.sort((d,p)=>d.start-p.start);let f=0;for(let d=1;d<h.length;d++){let p=h[f],v=h[d];v.start<=p.start+p.count+1?p.count=Math.max(p.count,v.start+v.count-p.start):(++f,h[f]=v)}h.length=f+1;for(let d=0,p=h.length;d<p;d++){let v=h[d];i.bufferSubData(c,v.start*u.BYTES_PER_ELEMENT,u,v.start,v.count)}l.clearUpdateRanges()}l.onUploadCallback()}function s(a){return a.isInterleavedBufferAttribute&&(a=a.data),e.get(a)}function r(a){a.isInterleavedBufferAttribute&&(a=a.data);let l=e.get(a);l&&(i.deleteBuffer(l.buffer),e.delete(a))}function o(a,l){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){let u=e.get(a);(!u||u.version<a.version)&&e.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}let c=e.get(a);if(c===void 0)e.set(a,t(a,l));else if(c.version<a.version){if(c.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(c.buffer,a,l),c.version=a.version}}return{get:s,remove:r,update:o}}var Eg=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Rg=`#ifdef USE_ALPHAHASH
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
#endif`,Cg=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Pg=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Ig=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Lg=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Dg=`#ifdef USE_AOMAP
	float ambientOcclusion = ( texture2D( aoMap, vAoMapUv ).r - 1.0 ) * aoMapIntensity + 1.0;
	reflectedLight.indirectDiffuse *= ambientOcclusion;
	#if defined( USE_CLEARCOAT ) 
		clearcoatSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( USE_SHEEN ) 
		sheenSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( USE_ENVMAP ) && defined( STANDARD )
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		reflectedLight.indirectSpecular *= computeSpecularOcclusion( dotNV, ambientOcclusion, material.roughness );
	#endif
#endif`,Ng=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Ug=`#ifdef USE_BATCHING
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
#endif`,Og=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,zg=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Fg=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Bg=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,kg=`#ifdef USE_IRIDESCENCE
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
#endif`,Gg=`#ifdef USE_BUMPMAP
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
#endif`,Vg=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Hg=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Wg=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Xg=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,qg=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,Yg=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,Zg=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,Kg=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,jg=`#define PI 3.141592653589793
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
} // validated`,Jg=`vec3 transformedNormal = objectNormal;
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
#endif`,Qg=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,$g=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,e1=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,t1=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,n1="gl_FragColor = linearToOutputTexel( gl_FragColor );",i1=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,s1=`#ifdef USE_ENVMAP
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
#endif`,r1=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,o1=`#ifdef USE_ENVMAP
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
#endif`,a1=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,l1=`#ifdef USE_ENVMAP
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
#endif`,c1=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,h1=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,u1=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,d1=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,f1=`#ifdef USE_GRADIENTMAP
	uniform sampler2D gradientMap;
#endif
vec3 getGradientIrradiance( vec3 normal, vec3 lightDirection ) {
	float dotNL = dot( normal, lightDirection );
	vec2 coord = vec2( dotNL * 0.5 + 0.5, 0.0 );
	#ifdef USE_GRADIENTMAP
		return vec3( texture2D( gradientMap, coord ).r );
	#else
		vec2 fw = fwidth( coord ) * 0.5;
		return mix( vec3( 0.7 ), vec3( 1.0 ), smoothstep( 0.7 - fw.x, 0.7 + fw.x, coord.x ) );
	#endif
}`,p1=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,m1=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,g1=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,x1=`uniform bool receiveShadow;
uniform vec3 ambientLightColor;
#if defined( USE_LIGHT_PROBES )
	uniform vec3 lightProbe[ 9 ];
#endif
vec3 shGetIrradianceAt( in vec3 normal, in vec3 shCoefficients[ 9 ] ) {
	float x = normal.x, y = normal.y, z = normal.z;
	vec3 result = shCoefficients[ 0 ] * 0.886227;
	result += shCoefficients[ 1 ] * 2.0 * 0.511664 * y;
	result += shCoefficients[ 2 ] * 2.0 * 0.511664 * z;
	result += shCoefficients[ 3 ] * 2.0 * 0.511664 * x;
	result += shCoefficients[ 4 ] * 2.0 * 0.429043 * x * y;
	result += shCoefficients[ 5 ] * 2.0 * 0.429043 * y * z;
	result += shCoefficients[ 6 ] * ( 0.743125 * z * z - 0.247708 );
	result += shCoefficients[ 7 ] * 2.0 * 0.429043 * x * z;
	result += shCoefficients[ 8 ] * 0.429043 * ( x * x - y * y );
	return result;
}
vec3 getLightProbeIrradiance( const in vec3 lightProbe[ 9 ], const in vec3 normal ) {
	vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
	vec3 irradiance = shGetIrradianceAt( worldNormal, lightProbe );
	return irradiance;
}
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
#endif
#include <lightprobes_pars_fragment>`,v1=`#ifdef USE_ENVMAP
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
				vec3 bentNormal = cross( bitangent, viewDir );
				bentNormal = normalize( cross( bentNormal, bitangent ) );
				bentNormal = normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
				return getIBLRadiance( viewDir, bentNormal, roughness );
			#else
				return vec3( 0.0 );
			#endif
		}
		#ifdef USE_RETROREFLECTION
			vec3 getIBLAnisotropyRetroRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
				#ifdef ENVMAP_TYPE_PMREM
					vec3 bentNormal = cross( bitangent, viewDir );
					bentNormal = normalize( cross( bentNormal, bitangent ) );
					bentNormal = normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
					return getIBLRetroRadiance( viewDir, bentNormal, roughness );
				#else
					return vec3( 0.0 );
				#endif
			}
		#endif
	#endif
#endif`,y1=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,_1=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,M1=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,S1=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,b1=`PhysicalMaterial material;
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
#endif`,w1=`uniform sampler2D dfgLUT;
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
	vec2 fab = texture2D( dfgLUT, vec2( roughness, dotNV ) ).rg;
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
		vec4 t1 = texture2D( ltc_1, uv );
		vec4 t2 = texture2D( ltc_2, uv );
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
			vec4 t1Clearcoat = texture2D( ltc_1, uvClearcoat );
			vec4 t2Clearcoat = texture2D( ltc_2, uvClearcoat );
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
void RE_IndirectSpecular_Physical( const in vec3 radiance, const in vec3 irradiance, const in vec3 clearcoatRadiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight) {
	#ifdef USE_CLEARCOAT
		clearcoatSpecularIndirect += clearcoatRadiance * EnvironmentBRDF( geometryClearcoatNormal, geometryViewDir, material.clearcoatF0, material.clearcoatF90, material.clearcoatRoughness );
	#endif
	#ifdef USE_SHEEN
		sheenSpecularIndirect += irradiance * material.sheenColor * IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness ) * RECIPROCAL_PI;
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
	vec3 totalScatteringDielectric = singleScatteringDielectric + multiScatteringDielectric;
	#ifdef USE_DIFFUSE_ROUGHNESS
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		vec3 diffuse = EON_DirectionalAlbedo( material.diffuseColor, material.diffuseRoughness, dotNV ) * ( 1.0 - material.metalness ) * ( 1.0 - totalScatteringDielectric );
	#else
		vec3 diffuse = material.diffuseContribution * ( 1.0 - totalScatteringDielectric );
	#endif
	vec3 cosineWeightedIrradiance = irradiance * RECIPROCAL_PI;
	vec3 indirectSpecular = radiance * singleScattering;
	indirectSpecular += multiScattering * cosineWeightedIrradiance;
	vec3 indirectDiffuse = diffuse * cosineWeightedIrradiance;
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		indirectSpecular *= sheenEnergyComp;
		indirectDiffuse *= sheenEnergyComp;
	#endif
	reflectedLight.indirectSpecular += indirectSpecular;
	reflectedLight.indirectDiffuse += indirectDiffuse;
}
#define RE_Direct				RE_Direct_Physical
#define RE_Direct_RectArea		RE_Direct_RectArea_Physical
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Physical
#define RE_IndirectSpecular		RE_IndirectSpecular_Physical
float computeSpecularOcclusion( const in float dotNV, const in float ambientOcclusion, const in float roughness ) {
	return saturate( pow( dotNV + ambientOcclusion, exp2( - 16.0 * roughness - 1.0 ) ) - 1.0 + ambientOcclusion );
}`,T1=`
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
	material.dfg = texture2D( dfgLUT, vec2( material.roughness, dotNVms ) ).rg;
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
	vec3 iblIrradiance = vec3( 0.0 );
	vec3 irradiance = getAmbientLightIrradiance( ambientLightColor );
	#if defined( USE_LIGHT_PROBES )
		irradiance += getLightProbeIrradiance( lightProbe, geometryNormal );
	#endif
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
			if ( probeGrid == UNROLLED_LOOP_INDEX ) irradiance += getLightProbeGridIrradiance( probesSH[ i ], probesMin[ i ], probesMax[ i ], probesResolution[ i ], probeWorldPos, probeWorldNormal );
		}
		#pragma unroll_loop_end
	#endif
#endif
#if defined( RE_IndirectSpecular )
	vec3 radiance = vec3( 0.0 );
	vec3 clearcoatRadiance = vec3( 0.0 );
#endif`,A1=`#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( ENVMAP_TYPE_PMREM )
		#if defined( STANDARD ) || defined( LAMBERT ) || defined( PHONG )
			iblIrradiance += getIBLIrradiance( geometryNormal );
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
#endif`,E1=`#if defined( RE_IndirectDiffuse )
	#if defined( LAMBERT ) || defined( PHONG )
		irradiance += iblIrradiance;
	#endif
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,R1=`#if NUM_LIGHT_PROBE_GRIDS > 0
uniform highp sampler3D probesSH[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMin[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMax[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesResolution[ NUM_LIGHT_PROBE_GRIDS ];
bool isInsideLightProbeGrid( vec3 worldPos, vec3 worldNormal, vec3 probesMin, vec3 probesMax, vec3 probesResolution ) {
	vec3 spacing = ( probesMax - probesMin ) / probesResolution;
	vec3 samplePos = worldPos + worldNormal * spacing * 0.5;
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
	vec4 s0 = texture( probesSH, vec3( uvw.xy, ( uvZBase                       ) / atlasDepth ) );
	vec4 s1 = texture( probesSH, vec3( uvw.xy, ( uvZBase +       paddedSlices   ) / atlasDepth ) );
	vec4 s2 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 2.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s3 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 3.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s4 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 4.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s5 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 5.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s6 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 6.0 * paddedSlices   ) / atlasDepth ) );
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
#endif`,C1=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,P1=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,I1=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,L1=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,D1=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,N1=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,U1=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,O1=`#if defined( USE_POINTS_UV )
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
#endif`,z1=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,F1=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,B1=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,k1=`#if defined( USE_MORPHCOLORS )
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
#endif`,G1=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,V1=`#ifdef USE_MORPHTARGETS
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
#endif`,H1=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,W1=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,X1=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,q1=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Y1=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Z1=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,K1=`#ifdef USE_NORMALMAP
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
#endif`,j1=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,J1=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Q1=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,$1=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,ex=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,tx=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,nx=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,ix=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,sx=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,rx=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,ox=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,ax=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,lx=`#if NUM_SPOT_LIGHT_COORDS > 0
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
				vec2 distribution = texture2D( shadowMap, shadowCoord.xy ).rg;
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
				float depth = texture2D( shadowMap, shadowCoord.xy ).r;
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
			float depth = textureCube( shadowMap, bd3D ).r;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				depth = 1.0 - depth;
			#endif
			shadow = step( dp, depth );
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	#endif
	#endif
#endif`,cx=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,hx=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,ux=`float getShadowMask() {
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
}`,dx=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,fx=`#ifdef USE_SKINNING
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
#endif`,px=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,mx=`#ifdef USE_SKINNING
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
#endif`,gx=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,xx=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,vx=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,yx=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,_x=`#ifdef USE_TRANSMISSION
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
#endif`,Mx=`#ifdef USE_TRANSMISSION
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
#endif`,Sx=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,bx=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,wx=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Tx=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,Ax=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Ex=`uniform sampler2D t2D;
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
}`,Rx=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Cx=`uniform float backgroundBlurriness;
uniform float backgroundIntensity;
uniform mat3 backgroundRotation;
varying vec3 vWorldDirection;
#include <envmap_common_pars_fragment>
void main() {
	#ifdef ENVMAP_TYPE_PMREM
		vec4 texColor = textureLod( envMap, backgroundRotation * vWorldDirection, roughnessToMip( backgroundBlurriness ) );
	#else
		vec4 texColor = textureCube( envMap, backgroundRotation * vWorldDirection );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Px=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Ix=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Lx=`#include <common>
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
}`,Dx=`#if DEPTH_PACKING == 3200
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
}`,Nx=`#define DISTANCE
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
}`,Ux=`#define DISTANCE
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
}`,Ox=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,zx=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Fx=`uniform float scale;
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
}`,Bx=`uniform vec3 diffuse;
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
}`,kx=`#include <common>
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
}`,Gx=`uniform vec3 diffuse;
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
}`,Vx=`#define LAMBERT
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
}`,Hx=`#define LAMBERT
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
}`,Wx=`#define MATCAP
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
}`,Xx=`#define MATCAP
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
}`,qx=`#define NORMAL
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
}`,Yx=`#define NORMAL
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
}`,Zx=`#define PHONG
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
}`,Kx=`#define PHONG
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
}`,jx=`#define STANDARD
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
}`,Jx=`#define STANDARD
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
}`,Qx=`#define TOON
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
}`,$x=`#define TOON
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
}`,ev=`uniform float size;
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
}`,tv=`uniform vec3 diffuse;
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
}`,nv=`#include <common>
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
}`,iv=`uniform vec3 color;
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
}`,sv=`uniform float rotation;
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
}`,rv=`uniform vec3 diffuse;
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
}`,ct={alphahash_fragment:Eg,alphahash_pars_fragment:Rg,alphamap_fragment:Cg,alphamap_pars_fragment:Pg,alphatest_fragment:Ig,alphatest_pars_fragment:Lg,aomap_fragment:Dg,aomap_pars_fragment:Ng,batching_pars_vertex:Ug,batching_vertex:Og,begin_vertex:zg,beginnormal_vertex:Fg,bsdfs:Bg,iridescence_fragment:kg,bumpmap_pars_fragment:Gg,clipping_planes_fragment:Vg,clipping_planes_pars_fragment:Hg,clipping_planes_pars_vertex:Wg,clipping_planes_vertex:Xg,color_fragment:qg,color_pars_fragment:Yg,color_pars_vertex:Zg,color_vertex:Kg,common:jg,defaultnormal_vertex:Jg,displacementmap_pars_vertex:Qg,displacementmap_vertex:$g,emissivemap_fragment:e1,emissivemap_pars_fragment:t1,colorspace_fragment:n1,colorspace_pars_fragment:i1,envmap_fragment:s1,envmap_common_pars_fragment:r1,envmap_pars_fragment:o1,envmap_pars_vertex:a1,envmap_physical_pars_fragment:v1,envmap_vertex:l1,fog_vertex:c1,fog_pars_vertex:h1,fog_fragment:u1,fog_pars_fragment:d1,gradientmap_pars_fragment:f1,lightmap_pars_fragment:p1,lights_lambert_fragment:m1,lights_lambert_pars_fragment:g1,lights_pars_begin:x1,lights_toon_fragment:y1,lights_toon_pars_fragment:_1,lights_phong_fragment:M1,lights_phong_pars_fragment:S1,lights_physical_fragment:b1,lights_physical_pars_fragment:w1,lights_fragment_begin:T1,lights_fragment_maps:A1,lights_fragment_end:E1,lightprobes_pars_fragment:R1,logdepthbuf_fragment:C1,logdepthbuf_pars_fragment:P1,logdepthbuf_pars_vertex:I1,logdepthbuf_vertex:L1,map_fragment:D1,map_pars_fragment:N1,map_particle_fragment:U1,map_particle_pars_fragment:O1,metalnessmap_fragment:z1,metalnessmap_pars_fragment:F1,morphinstance_vertex:B1,morphcolor_vertex:k1,morphnormal_vertex:G1,morphtarget_pars_vertex:V1,morphtarget_vertex:H1,normal_fragment_begin:W1,normal_fragment_maps:X1,normal_pars_fragment:q1,normal_pars_vertex:Y1,normal_vertex:Z1,normalmap_pars_fragment:K1,clearcoat_normal_fragment_begin:j1,clearcoat_normal_fragment_maps:J1,clearcoat_pars_fragment:Q1,iridescence_pars_fragment:$1,opaque_fragment:ex,packing:tx,premultiplied_alpha_fragment:nx,project_vertex:ix,dithering_fragment:sx,dithering_pars_fragment:rx,roughnessmap_fragment:ox,roughnessmap_pars_fragment:ax,shadowmap_pars_fragment:lx,shadowmap_pars_vertex:cx,shadowmap_vertex:hx,shadowmask_pars_fragment:ux,skinbase_vertex:dx,skinning_pars_vertex:fx,skinning_vertex:px,skinnormal_vertex:mx,specularmap_fragment:gx,specularmap_pars_fragment:xx,tonemapping_fragment:vx,tonemapping_pars_fragment:yx,transmission_fragment:_x,transmission_pars_fragment:Mx,uv_pars_fragment:Sx,uv_pars_vertex:bx,uv_vertex:wx,worldpos_vertex:Tx,background_vert:Ax,background_frag:Ex,backgroundCube_vert:Rx,backgroundCube_frag:Cx,cube_vert:Px,cube_frag:Ix,depth_vert:Lx,depth_frag:Dx,distance_vert:Nx,distance_frag:Ux,equirect_vert:Ox,equirect_frag:zx,linedashed_vert:Fx,linedashed_frag:Bx,meshbasic_vert:kx,meshbasic_frag:Gx,meshlambert_vert:Vx,meshlambert_frag:Hx,meshmatcap_vert:Wx,meshmatcap_frag:Xx,meshnormal_vert:qx,meshnormal_frag:Yx,meshphong_vert:Zx,meshphong_frag:Kx,meshphysical_vert:jx,meshphysical_frag:Jx,meshtoon_vert:Qx,meshtoon_frag:$x,points_vert:ev,points_frag:tv,shadow_vert:nv,shadow_frag:iv,sprite_vert:sv,sprite_frag:rv},qe={common:{diffuse:{value:new Pe(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new lt},alphaMap:{value:null},alphaMapTransform:{value:new lt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new lt}},envmap:{envMap:{value:null},envMapRotation:{value:new lt},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new lt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new lt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new lt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new lt},normalScale:{value:new Fe(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new lt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new lt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new lt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new lt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Pe(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]}},points:{diffuse:{value:new Pe(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new lt},alphaTest:{value:0},uvTransform:{value:new lt}},sprite:{diffuse:{value:new Pe(16777215)},opacity:{value:1},center:{value:new Fe(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new lt},alphaMap:{value:null},alphaMapTransform:{value:new lt},alphaTest:{value:0}}},_i={basic:{uniforms:bn([qe.common,qe.specularmap,qe.envmap,qe.aomap,qe.lightmap,qe.fog]),vertexShader:ct.meshbasic_vert,fragmentShader:ct.meshbasic_frag},lambert:{uniforms:bn([qe.common,qe.specularmap,qe.envmap,qe.aomap,qe.lightmap,qe.emissivemap,qe.bumpmap,qe.normalmap,qe.displacementmap,qe.fog,qe.lights,{emissive:{value:new Pe(0)},envMapIntensity:{value:1}}]),vertexShader:ct.meshlambert_vert,fragmentShader:ct.meshlambert_frag},phong:{uniforms:bn([qe.common,qe.specularmap,qe.envmap,qe.aomap,qe.lightmap,qe.emissivemap,qe.bumpmap,qe.normalmap,qe.displacementmap,qe.fog,qe.lights,{emissive:{value:new Pe(0)},specular:{value:new Pe(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:ct.meshphong_vert,fragmentShader:ct.meshphong_frag},standard:{uniforms:bn([qe.common,qe.envmap,qe.aomap,qe.lightmap,qe.emissivemap,qe.bumpmap,qe.normalmap,qe.displacementmap,qe.roughnessmap,qe.metalnessmap,qe.fog,qe.lights,{emissive:{value:new Pe(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:ct.meshphysical_vert,fragmentShader:ct.meshphysical_frag},toon:{uniforms:bn([qe.common,qe.aomap,qe.lightmap,qe.emissivemap,qe.bumpmap,qe.normalmap,qe.displacementmap,qe.gradientmap,qe.fog,qe.lights,{emissive:{value:new Pe(0)}}]),vertexShader:ct.meshtoon_vert,fragmentShader:ct.meshtoon_frag},matcap:{uniforms:bn([qe.common,qe.bumpmap,qe.normalmap,qe.displacementmap,qe.fog,{matcap:{value:null}}]),vertexShader:ct.meshmatcap_vert,fragmentShader:ct.meshmatcap_frag},points:{uniforms:bn([qe.points,qe.fog]),vertexShader:ct.points_vert,fragmentShader:ct.points_frag},dashed:{uniforms:bn([qe.common,qe.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:ct.linedashed_vert,fragmentShader:ct.linedashed_frag},depth:{uniforms:bn([qe.common,qe.displacementmap]),vertexShader:ct.depth_vert,fragmentShader:ct.depth_frag},normal:{uniforms:bn([qe.common,qe.bumpmap,qe.normalmap,qe.displacementmap,{opacity:{value:1}}]),vertexShader:ct.meshnormal_vert,fragmentShader:ct.meshnormal_frag},sprite:{uniforms:bn([qe.sprite,qe.fog]),vertexShader:ct.sprite_vert,fragmentShader:ct.sprite_frag},background:{uniforms:{uvTransform:{value:new lt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:ct.background_vert,fragmentShader:ct.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new lt}},vertexShader:ct.backgroundCube_vert,fragmentShader:ct.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:ct.cube_vert,fragmentShader:ct.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:ct.equirect_vert,fragmentShader:ct.equirect_frag},distance:{uniforms:bn([qe.common,qe.displacementmap,{referencePosition:{value:new D},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:ct.distance_vert,fragmentShader:ct.distance_frag},shadow:{uniforms:bn([qe.lights,qe.fog,{color:{value:new Pe(0)},opacity:{value:1}}]),vertexShader:ct.shadow_vert,fragmentShader:ct.shadow_frag}};_i.physical={uniforms:bn([_i.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new lt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new lt},clearcoatNormalScale:{value:new Fe(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new lt},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new lt},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new lt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new lt},sheen:{value:0},sheenColor:{value:new Pe(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new lt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new lt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new lt},transmissionSamplerSize:{value:new Fe},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new lt},attenuationDistance:{value:0},attenuationColor:{value:new Pe(0)},specularColor:{value:new Pe(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new lt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new lt},anisotropyVector:{value:new Fe},anisotropyMap:{value:null},anisotropyMapTransform:{value:new lt}}]),vertexShader:ct.meshphysical_vert,fragmentShader:ct.meshphysical_frag};var jl={r:0,b:0,g:0},ov=new tt,jf=new lt;jf.set(-1,0,0,0,1,0,0,0,1);function av(i,e,t,n,s,r){let o=new Pe(0),a=s===!0?0:1,l,c,u=null,h=0,f=null;function d(y){let M=y.isScene===!0?y.background:null;if(M&&M.isTexture){let S=y.backgroundBlurriness>0;M=e.get(M,S)}return M}function p(y){let M=!1,S=d(y);S===null?m(o,a):S&&S.isColor&&(m(S,1),M=!0);let b=i.xr.getEnvironmentBlendMode();b==="additive"?t.buffers.color.setClear(0,0,0,1,r):b==="alpha-blend"&&t.buffers.color.setClear(0,0,0,0,r),(i.autoClear||M)&&(t.buffers.depth.setTest(!0),t.buffers.depth.setMask(!0),t.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function v(y,M){let S=d(M);S&&S.isCubeTexture?(c===void 0&&(c=new Ye(new _t(1,1,1),new vt({name:"BackgroundCubeMaterial",uniforms:Ls(_i.backgroundCube.uniforms),vertexShader:_i.backgroundCube.vertexShader,fragmentShader:_i.backgroundCube.fragmentShader,side:jt,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(b,w,g){this.matrixWorld.copyPosition(g.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),n.update(c)),c.material.uniforms.envMap.value=S,c.material.uniforms.backgroundBlurriness.value=M.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=M.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(ov.makeRotationFromEuler(M.backgroundRotation)).transpose(),S.isRenderTargetTexture===!1&&c.material.uniforms.backgroundRotation.value.premultiply(jf),c.material.toneMapped=mt.getTransfer(S.colorSpace)!==wt,(u!==S||h!==S.version||f!==i.toneMapping)&&(c.material.needsUpdate=!0,u=S,h=S.version,f=i.toneMapping),c.layers.enableAll(),y.unshift(c,c.geometry,c.material,0,0,null)):S&&S.isTexture&&(l===void 0&&(l=new Ye(new Sn(2,2),new vt({name:"BackgroundMaterial",uniforms:Ls(_i.background.uniforms),vertexShader:_i.background.vertexShader,fragmentShader:_i.background.fragmentShader,side:xi,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),n.update(l)),l.material.uniforms.t2D.value=S,l.material.uniforms.backgroundIntensity.value=M.backgroundIntensity,l.material.toneMapped=mt.getTransfer(S.colorSpace)!==wt,S.matrixAutoUpdate===!0&&S.updateMatrix(),l.material.uniforms.uvTransform.value.copy(S.matrix),(u!==S||h!==S.version||f!==i.toneMapping)&&(l.material.needsUpdate=!0,u=S,h=S.version,f=i.toneMapping),l.layers.enableAll(),y.unshift(l,l.geometry,l.material,0,0,null))}function m(y,M){y.getRGB(jl,kh(i)),t.buffers.color.setClear(jl.r,jl.g,jl.b,M,r)}function x(){c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0)}return{getClearColor:function(){return o},setClearColor:function(y,M=1){o.set(y),a=M,m(o,a)},getClearAlpha:function(){return a},setClearAlpha:function(y){a=y,m(o,a)},render:p,addToRenderList:v,dispose:x}}function lv(i,e){let t=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=f(null),r=s,o=!1;function a(E,C,U,N,F){let G=!1,O=h(E,N,U,C);r!==O&&(r=O,c(r.object)),G=d(E,N,U,F),G&&p(E,N,U,F),F!==null&&e.update(F,i.ELEMENT_ARRAY_BUFFER),(G||o)&&(o=!1,S(E,C,U,N),F!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,e.get(F).buffer))}function l(){return i.createVertexArray()}function c(E){return i.bindVertexArray(E)}function u(E){return i.deleteVertexArray(E)}function h(E,C,U,N){let F=N.wireframe===!0,G=n[C.id];G===void 0&&(G={},n[C.id]=G);let O=E.isInstancedMesh===!0?E.id:0,K=G[O];K===void 0&&(K={},G[O]=K);let I=K[U.id];I===void 0&&(I={},K[U.id]=I);let B=I[F];return B===void 0&&(B=f(l()),I[F]=B),B}function f(E){let C=[],U=[],N=[];for(let F=0;F<t;F++)C[F]=0,U[F]=0,N[F]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:C,enabledAttributes:U,attributeDivisors:N,object:E,attributes:{},index:null}}function d(E,C,U,N){let F=r.attributes,G=C.attributes,O=0,K=U.getAttributes();for(let I in K)if(K[I].location>=0){let j=F[I],ie=G[I];if(ie===void 0&&(I==="instanceMatrix"&&E.instanceMatrix&&(ie=E.instanceMatrix),I==="instanceColor"&&E.instanceColor&&(ie=E.instanceColor)),j===void 0||j.attribute!==ie||ie&&j.data!==ie.data)return!0;O++}return r.attributesNum!==O||r.index!==N}function p(E,C,U,N){let F={},G=C.attributes,O=0,K=U.getAttributes();for(let I in K)if(K[I].location>=0){let j=G[I];j===void 0&&(I==="instanceMatrix"&&E.instanceMatrix&&(j=E.instanceMatrix),I==="instanceColor"&&E.instanceColor&&(j=E.instanceColor));let ie={};ie.attribute=j,j&&j.data&&(ie.data=j.data),F[I]=ie,O++}r.attributes=F,r.attributesNum=O,r.index=N}function v(){let E=r.newAttributes;for(let C=0,U=E.length;C<U;C++)E[C]=0}function m(E){x(E,0)}function x(E,C){let U=r.newAttributes,N=r.enabledAttributes,F=r.attributeDivisors;U[E]=1,N[E]===0&&(i.enableVertexAttribArray(E),N[E]=1),F[E]!==C&&(i.vertexAttribDivisor(E,C),F[E]=C)}function y(){let E=r.newAttributes,C=r.enabledAttributes;for(let U=0,N=C.length;U<N;U++)C[U]!==E[U]&&(i.disableVertexAttribArray(U),C[U]=0)}function M(E,C,U,N,F,G,O){O===!0?i.vertexAttribIPointer(E,C,U,F,G):i.vertexAttribPointer(E,C,U,N,F,G)}function S(E,C,U,N){v();let F=N.attributes,G=U.getAttributes(),O=C.defaultAttributeValues;for(let K in G){let I=G[K];if(I.location>=0){let B=F[K];if(B===void 0&&(K==="instanceMatrix"&&E.instanceMatrix&&(B=E.instanceMatrix),K==="instanceColor"&&E.instanceColor&&(B=E.instanceColor)),B!==void 0){let j=B.normalized,ie=B.itemSize,$=e.get(B);if($===void 0)continue;let Q=$.buffer,ue=$.type,k=$.bytesPerElement,H=ue===i.INT||ue===i.UNSIGNED_INT||B.gpuType===pl;if(B.isInterleavedBufferAttribute){let W=B.data,ee=W.isInterleavedBuffer===!0?W.stride:W.itemSize,Z=B.offset;if(W.isInstancedInterleavedBuffer||W.isInstancedBufferAttribute){for(let q=0;q<I.locationSize;q++)x(I.location+q,W.meshPerAttribute);E.isInstancedMesh!==!0&&N._maxInstanceCount===void 0&&(N._maxInstanceCount=W.meshPerAttribute*W.count)}else for(let q=0;q<I.locationSize;q++)m(I.location+q);i.bindBuffer(i.ARRAY_BUFFER,Q);for(let q=0;q<I.locationSize;q++)M(I.location+q,ie/I.locationSize,ue,j,ee*k,(Z+ie/I.locationSize*q)*k,H)}else{if(B.isInstancedBufferAttribute){for(let W=0;W<I.locationSize;W++)x(I.location+W,B.meshPerAttribute);E.isInstancedMesh!==!0&&N._maxInstanceCount===void 0&&(N._maxInstanceCount=B.meshPerAttribute*B.count)}else for(let W=0;W<I.locationSize;W++)m(I.location+W);i.bindBuffer(i.ARRAY_BUFFER,Q);for(let W=0;W<I.locationSize;W++)M(I.location+W,ie/I.locationSize,ue,j,ie*k,ie/I.locationSize*W*k,H)}}else if(O!==void 0){let j=O[K];if(j!==void 0)switch(j.length){case 2:i.vertexAttrib2fv(I.location,j);break;case 3:i.vertexAttrib3fv(I.location,j);break;case 4:i.vertexAttrib4fv(I.location,j);break;default:i.vertexAttrib1fv(I.location,j)}}}}y()}function b(){P();for(let E in n){let C=n[E];for(let U in C){let N=C[U];for(let F in N){let G=N[F];for(let O in G)u(G[O].object),delete G[O];delete N[F]}}delete n[E]}}function w(E){if(n[E.id]===void 0)return;let C=n[E.id];for(let U in C){let N=C[U];for(let F in N){let G=N[F];for(let O in G)u(G[O].object),delete G[O];delete N[F]}}delete n[E.id]}function g(E){for(let C in n){let U=n[C];for(let N in U){let F=U[N];if(F[E.id]===void 0)continue;let G=F[E.id];for(let O in G)u(G[O].object),delete G[O];delete F[E.id]}}}function _(E){for(let C in n){let U=n[C],N=E.isInstancedMesh===!0?E.id:0,F=U[N];if(F!==void 0){for(let G in F){let O=F[G];for(let K in O)u(O[K].object),delete O[K];delete F[G]}delete U[N],Object.keys(U).length===0&&delete n[C]}}}function P(){T(),o=!0,r!==s&&(r=s,c(r.object))}function T(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:a,reset:P,resetDefaultState:T,dispose:b,releaseStatesOfGeometry:w,releaseStatesOfObject:_,releaseStatesOfProgram:g,initAttributes:v,enableAttribute:m,disableUnusedAttributes:y}}function cv(i,e,t){let n;function s(l){n=l}function r(l,c){i.drawArrays(n,l,c),t.update(c,n,1)}function o(l,c,u){u!==0&&(i.drawArraysInstanced(n,l,c,u),t.update(c,n,u))}function a(l,c,u){if(u===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,l,0,c,0,u);let f=0;for(let d=0;d<u;d++)f+=c[d];t.update(f,n,1)}this.setMode=s,this.render=r,this.renderInstances=o,this.renderMultiDraw=a}function hv(i,e,t,n){let s;function r(){if(s!==void 0)return s;if(e.has("EXT_texture_filter_anisotropic")===!0){let g=e.get("EXT_texture_filter_anisotropic");s=i.getParameter(g.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function o(g){return!(g!==un&&n.convert(g)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(g){let _=g===Mt&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(g!==cn&&g!==hn&&!_&&n.convert(g)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE))}function l(g){if(g==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";g="mediump"}return g==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=t.precision!==void 0?t.precision:"highp",u=l(c);u!==c&&(nt("WebGLRenderer:",c,"not supported, using",u,"instead."),c=u);let h=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),f=t.logarithmicDepthBuffer===!0&&h===!1;t.reversedDepthBuffer===!0&&h===!1&&nt("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),t.logarithmicDepthBuffer===!0&&h===!0&&nt("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let d=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),p=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),v=i.getParameter(i.MAX_TEXTURE_SIZE),m=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),x=i.getParameter(i.MAX_VERTEX_ATTRIBS),y=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),M=i.getParameter(i.MAX_VARYING_VECTORS),S=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),b=i.getParameter(i.MAX_SAMPLES),w=i.getParameter(i.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:o,textureTypeReadable:a,precision:c,logarithmicDepthBuffer:f,reversedDepthBuffer:h,maxTextures:d,maxVertexTextures:p,maxTextureSize:v,maxCubemapSize:m,maxAttributes:x,maxVertexUniforms:y,maxVaryings:M,maxFragmentUniforms:S,maxSamples:b,samples:w}}function uv(i){let e=this,t=null,n=0,s=!1,r=!1,o=new On,a=new lt,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(h,f){let d=h.length!==0||f||n!==0||s;return s=f,n=h.length,d},this.beginShadows=function(){r=!0,u(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(h,f){t=u(h,f,0)},this.setState=function(h,f,d){let p=h.clippingPlanes,v=h.clipIntersection,m=h.clipShadows,x=i.get(h);if(!s||p===null||p.length===0||r&&!m)r?u(null):c();else{let y=r?0:n,M=y*4,S=x.clippingState||null;l.value=S,S=u(p,f,M,d);for(let b=0;b!==M;++b)S[b]=t[b];x.clippingState=S,this.numIntersection=v?this.numPlanes:0,this.numPlanes+=y}};function c(){l.value!==t&&(l.value=t,l.needsUpdate=n>0),e.numPlanes=n,e.numIntersection=0}function u(h,f,d,p){let v=h!==null?h.length:0,m=null;if(v!==0){if(m=l.value,p!==!0||m===null){let x=d+v*4,y=f.matrixWorldInverse;a.getNormalMatrix(y),(m===null||m.length<x)&&(m=new Float32Array(x));for(let M=0,S=d;M!==v;++M,S+=4)o.copy(h[M]).applyMatrix4(y,a),o.normal.toArray(m,S),m[S+3]=o.constant}l.value=m,l.needsUpdate=!0}return e.numPlanes=v,e.numIntersection=0,m}}var Ds=class extends Tt{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},s=[n,n,n,n,n,n];this.texture=new eo(s),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new _t(5,5,5),r=new vt({name:"CubemapFromEquirect",uniforms:Ls(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:jt,blending:ln});r.uniforms.tEquirect.value=t;let o=new Ye(s,r),a=t.minFilter;return t.minFilter===oi&&(t.minFilter=Nt),new ss(1,10,this).update(e,o),t.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(e,t=!0,n=!0,s=!0){let r=e.getRenderTarget();for(let o=0;o<6;o++)e.setRenderTarget(this,o),e.clear(t,n,s);e.setRenderTarget(r)}},Rf=256,dv=3,fv=20,Jf=256,Qf=16,pv=3,mv=new D,gv=new Pe,wr=class i{constructor(e){this._renderer=e,this._cubeSize=0,this._sourceTarget=null,this._cubeCamera=new ss(1,10,null),this._boxMesh=new Ye(new _t(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(e,t=0,n=.1,s=100,r={}){let{size:o=256,position:a=mv}=r,l=this._renderer;this._setSize(o);let c=this._allocateTarget(),u=this._getSourceTarget(!0);t>0&&(u.texture.mipmapsAutoUpdate=!1);let h=l.autoClear,f=l.autoClearColor,d=l.autoClearDepth,p=l.autoClearStencil,v=e.background;l.autoClear=!0,l.autoClearColor=!0,l.autoClearDepth=!0,l.autoClearStencil=!0,v===null&&(e.background=l.getClearColor(gv));let m=new ss(n,s,u);return m.position.copy(a),m.update(l,e),l.autoClear=h,l.autoClearColor=f,l.autoClearDepth=d,l.autoClearStencil=p,e.background=v,t>0&&(u.texture.mipmapsAutoUpdate=!0,this._blur(c,t)),this._applyPMREM(c),c}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=If(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Pf(),this._compileMaterial(this._equirectMaterial))}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._boxMesh.geometry.dispose()}static lodToRoughness(e,t){return t>0?1-Math.sqrt(1-e/t):0}_setSize(e){this._cubeSize=Math.max(Rf,zh(e))}_fromTexture(e,t){e.mapping===Ps||e.mapping===_r?this._setSize(e.image.length===0?Rf:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4);let n=t||this._allocateTarget();return this._textureToCubemap(e),this._applyPMREM(n),n}_allocateTarget(){let e=this._cubeSize,t=Cf(e,!1,!1),n=Math.log2(e)-dv;for(let s=0;s<=n;s++)t.texture.mipmaps.push({width:e>>s,height:e>>s});return t.texture.name="PMREM",t.texture.isPMREMTexture=!0,t}_getSourceTarget(e=!1){let t=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==t||e&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=Cf(t,!0,e)),this._sourceTarget}_compileMaterial(e){this._boxMesh.material=e,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}_renderCube(e,t,n){let s=this._boxMesh,r=this._cubeCamera;s.material=n,r.renderTarget=e,r.activeMipmapLevel=t;let o=e.width>>t;e.viewport.set(0,0,o,o),r.update(this._renderer,s),e.viewport.set(0,0,e.width,e.height)}_textureToCubemap(e){let t;e.mapping===Ps||e.mapping===_r?(this._cubemapMaterial===null&&(this._cubemapMaterial=If()),t=this._cubemapMaterial,t.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=Pf()),t=this._equirectMaterial),t.uniforms.envMap.value=e,this._renderCube(this._getSourceTarget(),0,t)}_applyPMREM(e){this._ggxMaterial===null&&(this._ggxMaterial=xv(),this._integrationMaterial=vv());let t=this._cubeSize,n=e.texture.mipmaps.length-1,s=this._ggxMaterial.uniforms;s.envMap.value=this._sourceTarget.texture;let r=this._integrationMaterial.uniforms;r.envMap.value=this._sourceTarget.texture,r.sourceLod.value=Math.log2(t/Qf);for(let o=0;o<=n;o++){let a=i.lodToRoughness(o,n);if(o>n-pv)r.roughness.value=a,this._renderCube(e,o,this._integrationMaterial);else{let l=a>0?Math.log2(t)+.5*Math.log2(6/(Jf*Math.pow(a,4)))+.5:0;s.roughness.value=a,s.lodBias.value=l,this._renderCube(e,o,this._ggxMaterial)}}}_blur(e,t){this._blurMaterial===null&&(this._blurMaterial=yv());let n=this._blurMaterial,s=n.uniforms,r=this._sourceTarget;s.sigma.value=Math.min(t,Math.PI)/Math.SQRT2,s.envMap.value=r.texture,this._renderCube(e,0,n),s.envMap.value=e.texture,this._renderCube(r,0,n)}};function Cf(i,e,t){return new Ds(i,{minFilter:oi,generateMipmaps:e,type:Mt,colorSpace:Kr,depthBuffer:t})}function No(i,e,t){return new vt({name:i,uniforms:e,vertexShader:ct.cube_vert,fragmentShader:t,side:jt,blending:ln,depthTest:!1,depthWrite:!1})}function xv(){return No("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${Jf}u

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
	`)}function vv(){return No("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:Qf}},`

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
	`)}function yv(){return No("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${fv}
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
	`)}function Pf(){return No("PMREMEquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function If(){return No("PMREMCubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureCube( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) ).rgb, 1.0 );

		}
	`)}function _v(i){let e=new WeakMap,t=new WeakMap,n=null;function s(f,d=!1){return f==null?null:d?o(f):r(f)}function r(f){if(f&&f.isTexture){let d=f.mapping;if(d===ul||d===dl)if(e.has(f)){let p=e.get(f).texture;return a(p,f.mapping)}else{let p=f.image;if(p&&p.height>0){let v=new Ds(p.height);return v.fromEquirectangularTexture(i,f),e.set(f,v),f.addEventListener("dispose",c),a(v.texture,f.mapping)}else return null}}return f}function o(f){if(f&&f.isTexture&&f.isPMREMTexture!==!0){let d=f.mapping,p=d===ul||d===dl,v=d===Ps||d===_r;if(p||v){let m=t.get(f),x=m!==void 0?m.texture.pmremVersion:0;if(f.isRenderTargetTexture&&f.pmremVersion!==x)return n===null&&(n=new wr(i)),m=p?n.fromEquirectangular(f,m):n.fromCubemap(f,m),m.texture.pmremVersion=f.pmremVersion,t.set(f,m),m.texture;if(m!==void 0)return m.texture;{let y=f.image;return p&&y&&y.height>0||v&&y&&l(y)?(n===null&&(n=new wr(i)),m=p?n.fromEquirectangular(f):n.fromCubemap(f),m.texture.pmremVersion=f.pmremVersion,t.set(f,m),f.addEventListener("dispose",u),m.texture):null}}}return f}function a(f,d){return d===ul?f.mapping=Ps:d===dl&&(f.mapping=_r),f}function l(f){let d=0,p=6;for(let v=0;v<p;v++)f[v]!==void 0&&d++;return d===p}function c(f){let d=f.target;d.removeEventListener("dispose",c);let p=e.get(d);p!==void 0&&(e.delete(d),p.dispose())}function u(f){let d=f.target;d.removeEventListener("dispose",u);let p=t.get(d);p!==void 0&&(t.delete(d),p.dispose())}function h(){e=new WeakMap,t=new WeakMap,n!==null&&(n.dispose(),n=null)}return{get:s,dispose:h}}function Mv(i){let e={};function t(n){if(e[n]!==void 0)return e[n];let s=i.getExtension(n);return e[n]=s,s}return{has:function(n){return t(n)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(n){let s=t(n);return s===null&&Hr("WebGLRenderer: "+n+" extension not supported."),s}}}function Sv(i,e,t,n){let s={},r=new WeakMap,o=new FinalizationRegistry(p=>delete s[p]);function a(p){l(p.target)}function l(p){p.index!==null&&e.remove(p.index);for(let m in p.attributes)e.remove(p.attributes[m]);p.removeEventListener("dispose",a),delete s[p.id],o.unregister(p);let v=r.get(p);v&&(e.remove(v),r.delete(p)),n.releaseStatesOfGeometry(p),p.isInstancedBufferGeometry===!0&&delete p._maxInstanceCount,t.memory.geometries--}function c(p,v){return s[v.id]!==void 0||(v.addEventListener("dispose",a),s[v.id]=new WeakRef(v),o.register(v,v.id,v),t.memory.geometries++),v}function u(p){let v=p.attributes;for(let m in v)e.update(v[m],i.ARRAY_BUFFER)}function h(p){let v=p.index,m=p.attributes.position,x=0;if(m===void 0)return;let y=v!==null?v.array.length:m.array.length/3-1,M=m.count>=65535?Ms:Bi,S=new M(Math.ceil(y/3)*6,1),b=S.array;if(v!==null){let g=v.array;x=v.version;for(let _=0,P=0;_<y;_+=3){let T=g[_+0],E=g[_+1],C=g[_+2];b[P++]=T,b[P++]=E,b[P++]=E,b[P++]=C,b[P++]=C,b[P++]=T}}else{x=m.version;for(let g=0,_=0;g<y;g+=3){let P=g+0,T=g+1,E=g+2;b[_++]=P,b[_++]=T,b[_++]=T,b[_++]=E,b[_++]=E,b[_++]=P}}S.version=x;let w=r.get(p);w&&e.remove(w),r.set(p,S)}function f(p){let v=r.get(p);if(v){let m=p.index;m!==null&&v.version<m.version&&h(p)}else h(p);return r.get(p)}function d(){for(let p in s){let v=s[p].deref();v!==void 0&&l(v)}}return{get:c,update:u,getWireframeAttribute:f,dispose:d}}function bv(i,e,t){let n;function s(h){n=h}let r,o;function a(h){r=h.type,o=h.bytesPerElement}function l(h,f){i.drawElements(n,f,r,h*o),t.update(f,n,1)}function c(h,f,d){d!==0&&(i.drawElementsInstanced(n,f,r,h*o,d),t.update(f,n,d))}function u(h,f,d){if(d===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,f,0,r,h,0,d);let v=0;for(let m=0;m<d;m++)v+=f[m];t.update(v,n,1)}this.setMode=s,this.setIndex=a,this.render=l,this.renderInstances=c,this.renderMultiDraw=u}function wv(i){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,o,a){switch(t.calls++,o){case i.TRIANGLES:t.triangles+=a*(r/3);break;case i.LINES:t.lines+=a*(r/2);break;case i.LINE_STRIP:t.lines+=a*(r-1);break;case i.LINE_LOOP:t.lines+=a*r;break;case i.POINTS:t.points+=a*r;break;default:at("WebGLInfo: Unknown draw mode:",o);break}}function s(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:s,update:n}}function Tv(i,e,t){let n=new WeakMap,s=new gt;function r(o,a,l){let c=o.morphTargetInfluences,u=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,h=u!==void 0?u.length:0,f=n.get(a);if(f===void 0||f.count!==h){let P=function(){g.dispose(),n.delete(a),a.removeEventListener("dispose",P)};f!==void 0&&f.texture.dispose();let d=a.morphAttributes.position!==void 0,p=a.morphAttributes.normal!==void 0,v=a.morphAttributes.color!==void 0,m=a.morphAttributes.position||[],x=a.morphAttributes.normal||[],y=a.morphAttributes.color||[],M=0;d===!0&&(M=1),p===!0&&(M=2),v===!0&&(M=3);let S=a.attributes.position.count*M,b=1;S>e.maxTextureSize&&(b=Math.ceil(S/e.maxTextureSize),S=e.maxTextureSize);let w=new Float32Array(S*b*4*h),g=new Qr(w,S,b,h);g.type=hn,g.needsUpdate=!0;let _=M*4;for(let T=0;T<h;T++){let E=m[T],C=x[T],U=y[T],N=S*b*4*T;for(let F=0;F<E.count;F++){let G=F*_;d===!0&&(s.fromBufferAttribute(E,F),w[N+G+0]=s.x,w[N+G+1]=s.y,w[N+G+2]=s.z,w[N+G+3]=0),p===!0&&(s.fromBufferAttribute(C,F),w[N+G+4]=s.x,w[N+G+5]=s.y,w[N+G+6]=s.z,w[N+G+7]=0),v===!0&&(s.fromBufferAttribute(U,F),w[N+G+8]=s.x,w[N+G+9]=s.y,w[N+G+10]=s.z,w[N+G+11]=U.itemSize===4?s.w:1)}}f={count:h,texture:g,size:new Fe(S,b)},n.set(a,f),a.addEventListener("dispose",P)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)l.getUniforms().setValue(i,"morphTexture",o.morphTexture,t);else{let d=0;for(let v=0;v<c.length;v++)d+=c[v];let p=a.morphTargetsRelative?1:1-d;l.getUniforms().setValue(i,"morphTargetBaseInfluence",p),l.getUniforms().setValue(i,"morphTargetInfluences",c)}l.getUniforms().setValue(i,"morphTargetsTexture",f.texture,t),l.getUniforms().setValue(i,"morphTargetsTextureSize",f.size)}return{update:r}}function Av(i,e,t,n,s){let r=new WeakMap;function o(c){let u=s.render.frame,h=c.geometry,f=e.get(c,h);if(r.get(f)!==u&&(e.update(f),r.set(f,u)),c.isInstancedMesh&&(c.hasEventListener("dispose",l)===!1&&c.addEventListener("dispose",l),r.get(c)!==u&&(t.update(c.instanceMatrix,i.ARRAY_BUFFER),c.instanceColor!==null&&t.update(c.instanceColor,i.ARRAY_BUFFER),r.set(c,u))),c.isSkinnedMesh){let d=c.skeleton;r.get(d)!==u&&(d.update(),r.set(d,u))}return f}function a(){r=new WeakMap}function l(c){let u=c.target;u.removeEventListener("dispose",l),n.releaseStatesOfObject(u),t.remove(u.instanceMatrix),u.instanceColor!==null&&t.remove(u.instanceColor)}return{update:o,dispose:a}}var Ev={[yo]:"LINEAR_TONE_MAPPING",[_o]:"REINHARD_TONE_MAPPING",[Mo]:"CINEON_TONE_MAPPING",[Cs]:"ACES_FILMIC_TONE_MAPPING",[bo]:"AGX_TONE_MAPPING",[wo]:"NEUTRAL_TONE_MAPPING",[So]:"CUSTOM_TONE_MAPPING"};function Rv(i,e,t,n,s,r){let o=new Tt(e,t,{type:i,depthBuffer:s,stencilBuffer:r,samples:n?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),a=null,l=null,c=null,u=new Rt;u.setAttribute("position",new ot([-1,3,0,-1,-1,0,3,-1,0],3)),u.setAttribute("uv",new ot([0,2,0,0,2,0],2));let h=new mr({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),f=new Ye(u,h),d=new ki(-1,1,1,-1,0,1),p=null,v=null,m=!1,x,y=null,M=[],S=!1;this.setSize=function(b,w){o.setSize(b,w),a!==null&&a.setSize(b,w),l!==null&&l.setSize(b,w);for(let g=0;g<M.length;g++){let _=M[g];_.setSize&&_.setSize(b,w)}},this.setEffects=function(b){M=b,S=M.length>0&&M[0].isRenderPass===!0;let w=o.width,g=o.height;M.length>0&&a===null&&(a=new Tt(w,g,{type:Mt,depthBuffer:!1,stencilBuffer:!1}),l=new Tt(w,g,{type:Mt,depthBuffer:!1,stencilBuffer:!1}));let _=s===!0&&M.some(P=>P.needsDepthTexture===!0);_!==(o.depthTexture!==null)&&(_===!0&&c===null&&(c=new ri(w,g),r===!0&&(c.format=li,c.type=Gi)),o.dispose(),o.depthTexture=_?c:null,o.resolveDepthBuffer=_,o.storeMultisampledDepthBuffer=_);for(let P=0;P<M.length;P++){let T=M[P];T.setSize&&T.setSize(w,g),_&&T.needsDepthTexture===!0&&T.setDepthTexture&&T.setDepthTexture(c)}},this.begin=function(b,w){if(m||b.toneMapping===vi&&M.length===0)return!1;if(y=w,w!==null){let g=w.width,_=w.height;(o.width!==g||o.height!==_)&&this.setSize(g,_)}return S===!1&&b.setRenderTarget(o),x=b.toneMapping,b.toneMapping=vi,!0},this.hasRenderPass=function(){return S},this.end=function(b,w){b.toneMapping=x,m=!0;let g=o,_=a;for(let P=0;P<M.length;P++){let T=M[P];T.enabled!==!1&&(T.render(b,_,g,w),T.needsSwap!==!1&&(g=_,_=_===a?l:a))}if(p!==b.outputColorSpace||v!==b.toneMapping){p=b.outputColorSpace,v=b.toneMapping,h.defines={},mt.getTransfer(p)===wt&&(h.defines.SRGB_TRANSFER="");let P=Ev[v];P&&(h.defines[P]=""),h.needsUpdate=!0}h.uniforms.tDiffuse.value=g.texture,b.setRenderTarget(y),b.render(f,d),y=null,m=!1},this.isCompositing=function(){return m},this.dispose=function(){o.dispose(),a!==null&&a.dispose(),l!==null&&l.dispose(),u.dispose(),h.dispose()}}var $f=new on,e0=new ri(1,1),t0=new to(1),n0=new Qr,i0=new zi,s0=new eo,Lf=[],Df=[],Nf=new Float32Array(16),Uf=new Float32Array(9),Of=new Float32Array(4);function Tr(i,e,t){let n=i[0];if(n<=0||n>0)return i;let s=e*t,r=Lf[s];if(r===void 0&&(r=new Float32Array(s),Lf[s]=r),e!==0){n.toArray(r,0);for(let o=1,a=0;o!==e;++o)a+=t,i[o].toArray(r,a)}return r}function Jt(i,e){if(i.length!==e.length)return!1;for(let t=0,n=i.length;t<n;t++)if(i[t]!==e[t])return!1;return!0}function Qt(i,e){for(let t=0,n=e.length;t<n;t++)i[t]=e[t]}function $l(i,e){let t=Df[e];t===void 0&&(t=new Int32Array(e),Df[e]=t);for(let n=0;n!==e;++n)t[n]=i.allocateTextureUnit();return t}function Cv(i,e){let t=this.cache;t[0]!==e&&(i.uniform1f(this.addr,e),t[0]=e)}function Pv(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Jt(t,e))return;i.uniform2fv(this.addr,e),Qt(t,e)}}function Iv(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(i.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(Jt(t,e))return;i.uniform3fv(this.addr,e),Qt(t,e)}}function Lv(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Jt(t,e))return;i.uniform4fv(this.addr,e),Qt(t,e)}}function Dv(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(Jt(t,e))return;i.uniformMatrix2fv(this.addr,!1,e),Qt(t,e)}else{if(Jt(t,n))return;Of.set(n),i.uniformMatrix2fv(this.addr,!1,Of),Qt(t,n)}}function Nv(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(Jt(t,e))return;i.uniformMatrix3fv(this.addr,!1,e),Qt(t,e)}else{if(Jt(t,n))return;Uf.set(n),i.uniformMatrix3fv(this.addr,!1,Uf),Qt(t,n)}}function Uv(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(Jt(t,e))return;i.uniformMatrix4fv(this.addr,!1,e),Qt(t,e)}else{if(Jt(t,n))return;Nf.set(n),i.uniformMatrix4fv(this.addr,!1,Nf),Qt(t,n)}}function Ov(i,e){let t=this.cache;t[0]!==e&&(i.uniform1i(this.addr,e),t[0]=e)}function zv(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Jt(t,e))return;i.uniform2iv(this.addr,e),Qt(t,e)}}function Fv(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Jt(t,e))return;i.uniform3iv(this.addr,e),Qt(t,e)}}function Bv(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Jt(t,e))return;i.uniform4iv(this.addr,e),Qt(t,e)}}function kv(i,e){let t=this.cache;t[0]!==e&&(i.uniform1ui(this.addr,e),t[0]=e)}function Gv(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Jt(t,e))return;i.uniform2uiv(this.addr,e),Qt(t,e)}}function Vv(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Jt(t,e))return;i.uniform3uiv(this.addr,e),Qt(t,e)}}function Hv(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Jt(t,e))return;i.uniform4uiv(this.addr,e),Qt(t,e)}}function ec(i){return i.version===0&&(i.compareFunction=Dh,i.needsUpdate=!0),i}function Wv(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?r=ec(e0):r=$f,t.setTexture2D(e||r,s)}function Xv(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture3D(e||i0,s)}function qv(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_CUBE_SHADOW?r=ec(t0):r=s0,t.setTextureCube(e||r,s)}function Yv(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture2DArray(e||n0,s)}function Zv(i){switch(i){case 5126:return Cv;case 35664:return Pv;case 35665:return Iv;case 35666:return Lv;case 35674:return Dv;case 35675:return Nv;case 35676:return Uv;case 5124:case 35670:return Ov;case 35667:case 35671:return zv;case 35668:case 35672:return Fv;case 35669:case 35673:return Bv;case 5125:return kv;case 36294:return Gv;case 36295:return Vv;case 36296:return Hv;case 35678:case 36198:case 36298:case 36306:case 35682:return Wv;case 35679:case 36299:case 36307:return Xv;case 35680:case 36300:case 36308:case 36293:return qv;case 36289:case 36303:case 36311:case 36292:return Yv}}function Kv(i,e){i.uniform1fv(this.addr,e)}function jv(i,e){let t=Tr(e,this.size,2);i.uniform2fv(this.addr,t)}function Jv(i,e){let t=Tr(e,this.size,3);i.uniform3fv(this.addr,t)}function Qv(i,e){let t=Tr(e,this.size,4);i.uniform4fv(this.addr,t)}function $v(i,e){let t=Tr(e,this.size,4);i.uniformMatrix2fv(this.addr,!1,t)}function e2(i,e){let t=Tr(e,this.size,9);i.uniformMatrix3fv(this.addr,!1,t)}function t2(i,e){let t=Tr(e,this.size,16);i.uniformMatrix4fv(this.addr,!1,t)}function n2(i,e){i.uniform1iv(this.addr,e)}function i2(i,e){i.uniform2iv(this.addr,e)}function s2(i,e){i.uniform3iv(this.addr,e)}function r2(i,e){i.uniform4iv(this.addr,e)}function o2(i,e){i.uniform1uiv(this.addr,e)}function a2(i,e){i.uniform2uiv(this.addr,e)}function l2(i,e){i.uniform3uiv(this.addr,e)}function c2(i,e){i.uniform4uiv(this.addr,e)}function h2(i,e,t){let n=this.cache,s=e.length,r=$l(t,s);Jt(n,r)||(i.uniform1iv(this.addr,r),Qt(n,r));let o;this.type===i.SAMPLER_2D_SHADOW?o=ec(e0):o=$f;for(let a=0;a!==s;++a)t.setTexture2D(e[a]||o,r[a])}function u2(i,e,t){let n=this.cache,s=e.length,r=$l(t,s);Jt(n,r)||(i.uniform1iv(this.addr,r),Qt(n,r));for(let o=0;o!==s;++o)t.setTexture3D(e[o]||i0,r[o])}function d2(i,e,t){let n=this.cache,s=e.length,r=$l(t,s);Jt(n,r)||(i.uniform1iv(this.addr,r),Qt(n,r));let o;this.type===i.SAMPLER_CUBE_SHADOW?o=ec(t0):o=s0;for(let a=0;a!==s;++a)t.setTextureCube(e[a]||o,r[a])}function f2(i,e,t){let n=this.cache,s=e.length,r=$l(t,s);Jt(n,r)||(i.uniform1iv(this.addr,r),Qt(n,r));for(let o=0;o!==s;++o)t.setTexture2DArray(e[o]||n0,r[o])}function p2(i){switch(i){case 5126:return Kv;case 35664:return jv;case 35665:return Jv;case 35666:return Qv;case 35674:return $v;case 35675:return e2;case 35676:return t2;case 5124:case 35670:return n2;case 35667:case 35671:return i2;case 35668:case 35672:return s2;case 35669:case 35673:return r2;case 5125:return o2;case 36294:return a2;case 36295:return l2;case 36296:return c2;case 35678:case 36198:case 36298:case 36306:case 35682:return h2;case 35679:case 36299:case 36307:return u2;case 35680:case 36300:case 36308:case 36293:return d2;case 36289:case 36303:case 36311:case 36292:return f2}}var Jh=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=Zv(t.type)}},Qh=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=p2(t.type)}},$h=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let s=this.seq;for(let r=0,o=s.length;r!==o;++r){let a=s[r];a.setValue(e,t[a.id],n)}}},Kh=/(\w+)(\])?(\[|\.)?/g;function zf(i,e){i.seq.push(e),i.map[e.id]=e}function m2(i,e,t){let n=i.name,s=n.length;for(Kh.lastIndex=0;;){let r=Kh.exec(n),o=Kh.lastIndex,a=r[1],l=r[2]==="]",c=r[3];if(l&&(a=a|0),c===void 0||c==="["&&o+2===s){zf(t,c===void 0?new Jh(a,i,e):new Qh(a,i,e));break}else{let h=t.map[a];h===void 0&&(h=new $h(a),zf(t,h)),t=h}}}var br=class{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let o=0;o<n;++o){let a=e.getActiveUniform(t,o),l=e.getUniformLocation(t,a.name);m2(a,l,this)}let s=[],r=[];for(let o of this.seq)o.type===e.SAMPLER_2D_SHADOW||o.type===e.SAMPLER_CUBE_SHADOW||o.type===e.SAMPLER_2D_ARRAY_SHADOW?s.push(o):r.push(o);s.length>0&&(this.seq=s.concat(r))}setValue(e,t,n,s){let r=this.map[t];r!==void 0&&r.setValue(e,n,s)}setOptional(e,t,n){let s=t[n];s!==void 0&&this.setValue(e,n,s)}static upload(e,t,n,s){for(let r=0,o=t.length;r!==o;++r){let a=t[r],l=n[a.id];l.needsUpdate!==!1&&a.setValue(e,l.value,s)}}static seqWithValue(e,t){let n=[];for(let s=0,r=e.length;s!==r;++s){let o=e[s];o.id in t&&n.push(o)}return n}};function Ff(i,e,t){let n=i.createShader(e);return i.shaderSource(n,t),i.compileShader(n),n}var g2=37297,x2=0;function v2(i,e){let t=i.split(`
`),n=[],s=Math.max(e-6,0),r=Math.min(e+6,t.length);for(let o=s;o<r;o++){let a=o+1;n.push(`${a===e?">":" "} ${a}: ${t[o]}`)}return n.join(`
`)}var Bf=new lt;function y2(i){mt._getMatrix(Bf,mt.workingColorSpace,i);let e=`mat3( ${Bf.elements.map(t=>t.toFixed(4))} )`;switch(mt.getTransfer(i)){case jr:return[e,"LinearTransferOETF"];case wt:return[e,"sRGBTransferOETF"];default:return nt("WebGLProgram: Unsupported color space: ",i),[e,"LinearTransferOETF"]}}function kf(i,e,t){let n=i.getShaderParameter(e,i.COMPILE_STATUS),r=(i.getShaderInfoLog(e)||"").trim();if(n&&r==="")return"";let o=/ERROR: 0:(\d+)/.exec(r);if(o){let a=parseInt(o[1]);return t.toUpperCase()+`

`+r+`

`+v2(i.getShaderSource(e),a)}else return r}function _2(i,e){let t=y2(e);return[`vec4 ${i}( vec4 value ) {`,`	return ${t[1]}( vec4( ${t[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var M2={[yo]:"Linear",[_o]:"Reinhard",[Mo]:"Cineon",[Cs]:"ACESFilmic",[bo]:"AgX",[wo]:"Neutral",[So]:"Custom"};function S2(i,e){let t=M2[e];return t===void 0?(nt("WebGLProgram: Unsupported toneMapping:",e),"vec3 "+i+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+i+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}var Jl=new D;function b2(){mt.getLuminanceCoefficients(Jl);let i=Jl.x.toFixed(4),e=Jl.y.toFixed(4),t=Jl.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function w2(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Do).join(`
`)}function T2(i){let e=[];for(let t in i){let n=i[t];n!==!1&&e.push("#define "+t+" "+n)}return e.join(`
`)}function A2(i,e){let t={},n=i.getProgramParameter(e,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){let r=i.getActiveAttrib(e,s),o=r.name,a=1;r.type===i.FLOAT_MAT2&&(a=2),r.type===i.FLOAT_MAT3&&(a=3),r.type===i.FLOAT_MAT4&&(a=4),t[o]={type:r.type,location:i.getAttribLocation(e,o),locationSize:a}}return t}function Do(i){return i!==""}function Gf(i,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return i.replace(/NUM_SUN_LIGHTS/g,e.numSunLights).replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,e.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,e.numLightProbeGrids)}function Vf(i,e){return i.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var E2=/^[ \t]*#include +<([\w\d./]+)>/gm;function eu(i){return i.replace(E2,R2)}function R2(i,e){let t=ct[e];if(t===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+e+">");return eu(t)}var C2=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Hf(i){return i.replace(C2,P2)}function P2(i,e,t,n){let s="";for(let r=parseInt(e);r<parseInt(t);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function Wf(i){let e=`precision ${i.precision} float;
	precision ${i.precision} int;
	precision ${i.precision} sampler2D;
	precision ${i.precision} samplerCube;
	precision ${i.precision} sampler3D;
	precision ${i.precision} sampler2DArray;
	precision ${i.precision} sampler2DShadow;
	precision ${i.precision} samplerCubeShadow;
	precision ${i.precision} sampler2DArrayShadow;
	precision ${i.precision} isampler2D;
	precision ${i.precision} isampler3D;
	precision ${i.precision} isamplerCube;
	precision ${i.precision} isampler2DArray;
	precision ${i.precision} usampler2D;
	precision ${i.precision} usampler3D;
	precision ${i.precision} usamplerCube;
	precision ${i.precision} usampler2DArray;
	`;return i.precision==="highp"?e+=`
#define HIGH_PRECISION`:i.precision==="mediump"?e+=`
#define MEDIUM_PRECISION`:i.precision==="lowp"&&(e+=`
#define LOW_PRECISION`),e}var I2={[Es]:"SHADOWMAP_TYPE_PCF",[vr]:"SHADOWMAP_TYPE_VSM"};function L2(i){return I2[i.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var D2={[_r]:"ENVMAP_MODE_REFRACTION"};function N2(i){return i.envMap===!1?"ENVMAP_MODE_REFLECTION":D2[i.envMapMode]||"ENVMAP_MODE_REFLECTION"}var U2={[hl]:"ENVMAP_BLENDING_MULTIPLY",[of]:"ENVMAP_BLENDING_MIX",[af]:"ENVMAP_BLENDING_ADD"};function O2(i){return i.envMap===!1?"ENVMAP_BLENDING_NONE":U2[i.combine]||"ENVMAP_BLENDING_NONE"}function z2(i,e,t,n){let s=i.getContext(),r=t.defines,o=t.vertexShader,a=t.fragmentShader,l=L2(t),c=t.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",u=N2(t),h=O2(t),f=w2(t),d=T2(r),p=s.createProgram(),v,m,x=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(v=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,d].filter(Do).join(`
`),v.length>0&&(v+=`
`),m=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,d].filter(Do).join(`
`),m.length>0&&(m+=`
`)):(v=[Wf(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,d,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+u:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+t.diffuseRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexNormals?"#define HAS_NORMAL":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Do).join(`
`),m=[Wf(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,d,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+c:"",t.envMap?"#define "+u:"",t.envMap?"#define "+h:"",t.envMapPMREM?"#define ENVMAP_MAX_LOD "+t.envMapMaxLod+".0":"",t.envMapPMREM?"#define ENVMAP_SIZE "+t.envMapSize+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.retroreflection?"#define USE_RETROREFLECTION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor?"#define USE_COLOR":"",t.vertexAlphas||t.batchingColor?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==vi?"#define TONE_MAPPING":"",t.toneMapping!==vi?ct.tonemapping_pars_fragment:"",t.toneMapping!==vi?S2("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",ct.colorspace_pars_fragment,_2("linearToOutputTexel",t.outputColorSpace),b2(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(Do).join(`
`)),o=eu(o),o=Gf(o,t),o=Vf(o,t),a=eu(a),a=Gf(a,t),a=Vf(a,t),o=Hf(o),a=Hf(a),t.isRawShaderMaterial!==!0&&(x=`#version 300 es
`,v=[f,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+v,m=["#define varying in",t.glslVersion===Nh?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===Nh?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+m);let y=x+v+o,M=x+m+a,S=Ff(s,s.VERTEX_SHADER,y),b=Ff(s,s.FRAGMENT_SHADER,M);s.attachShader(p,S),s.attachShader(p,b),t.index0AttributeName!==void 0?s.bindAttribLocation(p,0,t.index0AttributeName):t.hasPositionAttribute===!0&&s.bindAttribLocation(p,0,"position"),s.linkProgram(p);function w(T){if(i.debug.checkShaderErrors){let E=s.getProgramInfoLog(p)||"",C=s.getShaderInfoLog(S)||"",U=s.getShaderInfoLog(b)||"",N=E.trim(),F=C.trim(),G=U.trim(),O=!0,K=!0;if(s.getProgramParameter(p,s.LINK_STATUS)===!1)if(O=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,p,S,b);else{let I=kf(s,S,"vertex"),B=kf(s,b,"fragment");at("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(p,s.VALIDATE_STATUS)+`

Material Name: `+T.name+`
Material Type: `+T.type+`

Program Info Log: `+N+`
`+I+`
`+B)}else N!==""?nt("WebGLProgram: Program Info Log:",N):(F===""||G==="")&&(K=!1);K&&(T.diagnostics={runnable:O,programLog:N,vertexShader:{log:F,prefix:v},fragmentShader:{log:G,prefix:m}})}s.deleteShader(S),s.deleteShader(b),g=new br(s,p),_=A2(s,p)}let g;this.getUniforms=function(){return g===void 0&&w(this),g};let _;this.getAttributes=function(){return _===void 0&&w(this),_};let P=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return P===!1&&(P=s.getProgramParameter(p,g2)),P},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(p),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=x2++,this.cacheKey=e,this.usedTimes=1,this.program=p,this.vertexShader=S,this.fragmentShader=b,this}var F2=0,tu=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,t,n){let s=this._getShaderCacheForMaterial(e);return s.has(t)===!1&&(s.add(t),t.usedTimes++),s.has(n)===!1&&(s.add(n),n.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let n of t)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);return n===void 0&&(n=new nu(e),t.set(e,n)),n}},nu=class{constructor(e){this.id=F2++,this.code=e,this.usedTimes=0}};function B2(i){return i===os||i===Po||i===Io}function k2(i,e,t,n,s,r){let o=new ar,a=new tu,l=new Set,c=[],u=new Map,h=n.logarithmicDepthBuffer,f={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function d(g){return l.add(g),g===0?"uv":`uv${g}`}function p(g,_,P,T,E,C){let U=T.fog,N=E.geometry,F=g.isMeshStandardMaterial||g.isMeshLambertMaterial||g.isMeshPhongMaterial?T.environment:null,G=g.isMeshStandardMaterial||g.isMeshLambertMaterial&&!g.envMap||g.isMeshPhongMaterial&&!g.envMap,O=e.get(g.envMap||F,G),K=f[g.type],I=n.precision;g.precision!==null&&(I=n.getMaxPrecision(g.precision),I!==g.precision&&nt("WebGLProgram.getParameters:",g.precision,"not supported, using",I,"instead."));let B=N.morphAttributes.position||N.morphAttributes.normal||N.morphAttributes.color,j=B!==void 0?B.length:0,ie=0;N.morphAttributes.position!==void 0&&(ie=1),N.morphAttributes.normal!==void 0&&(ie=2),N.morphAttributes.color!==void 0&&(ie=3);let $,Q,ue,k;if(K){let He=_i[K];$=He.vertexShader,Q=He.fragmentShader}else{$=g.vertexShader,Q=g.fragmentShader;let He=a.getVertexShaderStage(g),ut=a.getFragmentShaderStage(g);a.update(g,He,ut),ue=He.id,k=ut.id}let H=i.getRenderTarget(),W=i.state.buffers.depth.getReversed(),ee=E.isInstancedMesh===!0,Z=E.isBatchedMesh===!0,q=!!g.map,fe=!!g.matcap,le=!!O,ce=le&&O.isPMREMTexture===!0,pe=!!g.aoMap,we=!!g.lightMap,_e=!!g.bumpMap&&g.wireframe===!1,be=!!g.normalMap,Xe=!!g.displacementMap,de=!!g.emissiveMap,Me=!!g.metalnessMap,Ue=!!g.roughnessMap,ke=g.anisotropy>0,Y=g.clearcoat>0,Qe=g.diffuseRoughness>0,ze=g.dispersion>0,xe=g.retroreflectivity>0,se=g.iridescence>0,De=g.sheen>0,Ee=g.transmission>0,Ne=ke&&!!g.anisotropyMap,L=Y&&!!g.clearcoatMap,A=Y&&!!g.clearcoatNormalMap,J=Y&&!!g.clearcoatRoughnessMap,ye=Qe&&!!g.diffuseRoughnessMap,he=se&&!!g.iridescenceMap,Se=se&&!!g.iridescenceThicknessMap,Re=De&&!!g.sheenColorMap,z=De&&!!g.sheenRoughnessMap,te=!!g.specularMap,ge=!!g.specularColorMap,X=!!g.specularIntensityMap,ve=Ee&&!!g.transmissionMap,me=Ee&&!!g.thicknessMap,Le=!!g.gradientMap,Ie=!!g.alphaMap,Be=g.alphaTest>0,Ze=!!g.alphaHash,st=!!g.extensions,Ce=vi;g.toneMapped&&(H===null||H.isXRRenderTarget===!0)&&(Ce=i.toneMapping);let et=ce?O.isCompressedCubeTexture?O.image[0].mipmaps:O.mipmaps:null,it={shaderID:K,shaderType:g.type,shaderName:g.name,vertexShader:$,fragmentShader:Q,defines:g.defines,customVertexShaderID:ue,customFragmentShaderID:k,isRawShaderMaterial:g.isRawShaderMaterial===!0,glslVersion:g.glslVersion,precision:I,batching:Z,batchingColor:Z&&E._colorsTexture!==null,instancing:ee,instancingColor:ee&&E.instanceColor!==null,instancingMorph:ee&&E.morphTexture!==null,outputColorSpace:H===null?i.outputColorSpace:H.isXRRenderTarget===!0?H.texture.colorSpace:mt.workingColorSpace,alphaToCoverage:!!g.alphaToCoverage,map:q,matcap:fe,envMap:le,envMapMode:le&&O.mapping,envMapPMREM:ce,envMapMaxLod:ce?et.length-1:null,envMapSize:ce?et[0].width:null,aoMap:pe,lightMap:we,bumpMap:_e,normalMap:be,displacementMap:Xe,emissiveMap:de,normalMapObjectSpace:be&&g.normalMapType===uf,normalMapTangentSpace:be&&g.normalMapType===Sr,packedNormalMap:be&&g.normalMapType===Sr&&B2(g.normalMap.format),metalnessMap:Me,roughnessMap:Ue,anisotropy:ke,anisotropyMap:Ne,clearcoat:Y,clearcoatMap:L,clearcoatNormalMap:A,clearcoatRoughnessMap:J,diffuseRoughness:Qe,diffuseRoughnessMap:ye,dispersion:ze,retroreflection:xe,iridescence:se,iridescenceMap:he,iridescenceThicknessMap:Se,sheen:De,sheenColorMap:Re,sheenRoughnessMap:z,specularMap:te,specularColorMap:ge,specularIntensityMap:X,transmission:Ee,transmissionMap:ve,thicknessMap:me,gradientMap:Le,opaque:g.transparent===!1&&g.blending===yr&&g.alphaToCoverage===!1,alphaMap:Ie,alphaTest:Be,alphaHash:Ze,combine:g.combine,mapUv:q&&d(g.map.channel),aoMapUv:pe&&d(g.aoMap.channel),lightMapUv:we&&d(g.lightMap.channel),bumpMapUv:_e&&d(g.bumpMap.channel),normalMapUv:be&&d(g.normalMap.channel),displacementMapUv:Xe&&d(g.displacementMap.channel),emissiveMapUv:de&&d(g.emissiveMap.channel),metalnessMapUv:Me&&d(g.metalnessMap.channel),roughnessMapUv:Ue&&d(g.roughnessMap.channel),anisotropyMapUv:Ne&&d(g.anisotropyMap.channel),clearcoatMapUv:L&&d(g.clearcoatMap.channel),clearcoatNormalMapUv:A&&d(g.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:J&&d(g.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:ye&&d(g.diffuseRoughnessMap.channel),iridescenceMapUv:he&&d(g.iridescenceMap.channel),iridescenceThicknessMapUv:Se&&d(g.iridescenceThicknessMap.channel),sheenColorMapUv:Re&&d(g.sheenColorMap.channel),sheenRoughnessMapUv:z&&d(g.sheenRoughnessMap.channel),specularMapUv:te&&d(g.specularMap.channel),specularColorMapUv:ge&&d(g.specularColorMap.channel),specularIntensityMapUv:X&&d(g.specularIntensityMap.channel),transmissionMapUv:ve&&d(g.transmissionMap.channel),thicknessMapUv:me&&d(g.thicknessMap.channel),alphaMapUv:Ie&&d(g.alphaMap.channel),vertexTangents:!!N.attributes.tangent&&(be||ke),vertexNormals:!!N.attributes.normal,vertexColors:g.vertexColors,vertexAlphas:g.vertexColors===!0&&!!N.attributes.color&&N.attributes.color.itemSize===4,pointsUvs:E.isPoints===!0&&!!N.attributes.uv&&(q||Ie),fog:!!U,useFog:g.fog===!0,fogExp2:!!U&&U.isFogExp2,flatShading:g.wireframe===!1&&(g.flatShading===!0||N.attributes.normal===void 0&&be===!1&&(g.isMeshLambertMaterial||g.isMeshPhongMaterial||g.isMeshStandardMaterial||g.isMeshPhysicalMaterial)),sizeAttenuation:g.sizeAttenuation===!0,logarithmicDepthBuffer:h,reversedDepthBuffer:W,skinning:E.isSkinnedMesh===!0,hasPositionAttribute:N.attributes.position!==void 0,morphTargets:N.morphAttributes.position!==void 0,morphNormals:N.morphAttributes.normal!==void 0,morphColors:N.morphAttributes.color!==void 0,morphTargetsCount:j,morphTextureStride:ie,numSunLights:_.sun.length,numDirLights:_.directional.length,numPointLights:_.point.length,numSpotLights:_.spot.length,numSpotLightMaps:_.spotLightMap.length,numRectAreaLights:_.rectArea.length,numHemiLights:_.hemi.length,numSunLightShadows:_.sunShadowMap.length,numDirLightShadows:_.directionalShadowMap.length,numPointLightShadows:_.pointShadowMap.length,numSpotLightShadows:_.spotShadowMap.length,numSpotLightShadowsWithMaps:_.numSpotLightShadowsWithMaps,numLightProbes:_.numLightProbes,numLightProbeGrids:C.filter(He=>He.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:g.dithering,shadowMapEnabled:i.shadowMap.enabled&&P.length>0,shadowMapType:i.shadowMap.type,toneMapping:Ce,decodeVideoTexture:q&&g.map.isVideoTexture===!0&&mt.getTransfer(g.map.colorSpace)===wt,decodeVideoTextureEmissive:de&&g.emissiveMap.isVideoTexture===!0&&mt.getTransfer(g.emissiveMap.colorSpace)===wt,premultipliedAlpha:g.premultipliedAlpha,doubleSided:g.side===an,flipSided:g.side===jt,useDepthPacking:g.depthPacking>=0,depthPacking:g.depthPacking||0,index0AttributeName:g.index0AttributeName,extensionClipCullDistance:st&&g.extensions.clipCullDistance===!0&&t.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(st&&g.extensions.multiDraw===!0||Z)&&t.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:t.has("KHR_parallel_shader_compile"),customProgramCacheKey:g.customProgramCacheKey()};return it.vertexUv1s=l.has(1),it.vertexUv2s=l.has(2),it.vertexUv3s=l.has(3),l.clear(),it}function v(g){let _=[];if(g.shaderID?_.push(g.shaderID):(_.push(g.customVertexShaderID),_.push(g.customFragmentShaderID)),g.defines!==void 0)for(let P in g.defines)_.push(P),_.push(g.defines[P]);return g.isRawShaderMaterial===!1&&(m(_,g),x(_,g),_.push(i.outputColorSpace)),_.push(g.customProgramCacheKey),_.join()}function m(g,_){g.push(_.precision),g.push(_.outputColorSpace),g.push(_.envMapMode),g.push(_.envMapPMREM),g.push(_.envMapMaxLod),g.push(_.envMapSize),g.push(_.mapUv),g.push(_.alphaMapUv),g.push(_.lightMapUv),g.push(_.aoMapUv),g.push(_.bumpMapUv),g.push(_.normalMapUv),g.push(_.displacementMapUv),g.push(_.emissiveMapUv),g.push(_.metalnessMapUv),g.push(_.roughnessMapUv),g.push(_.anisotropyMapUv),g.push(_.clearcoatMapUv),g.push(_.clearcoatNormalMapUv),g.push(_.clearcoatRoughnessMapUv),g.push(_.diffuseRoughnessMapUv),g.push(_.iridescenceMapUv),g.push(_.iridescenceThicknessMapUv),g.push(_.sheenColorMapUv),g.push(_.sheenRoughnessMapUv),g.push(_.specularMapUv),g.push(_.specularColorMapUv),g.push(_.specularIntensityMapUv),g.push(_.transmissionMapUv),g.push(_.thicknessMapUv),g.push(_.combine),g.push(_.fogExp2),g.push(_.sizeAttenuation),g.push(_.morphTargetsCount),g.push(_.numSunLights),g.push(_.numDirLights),g.push(_.numPointLights),g.push(_.numSpotLights),g.push(_.numSpotLightMaps),g.push(_.numHemiLights),g.push(_.numRectAreaLights),g.push(_.numSunLightShadows),g.push(_.numDirLightShadows),g.push(_.numPointLightShadows),g.push(_.numSpotLightShadows),g.push(_.numSpotLightShadowsWithMaps),g.push(_.numLightProbes),g.push(_.numLightProbeGrids),g.push(_.shadowMapType),g.push(_.toneMapping),g.push(_.numClippingPlanes),g.push(_.numClipIntersection),g.push(_.depthPacking)}function x(g,_){o.disableAll(),_.instancing&&o.enable(0),_.instancingColor&&o.enable(1),_.instancingMorph&&o.enable(2),_.matcap&&o.enable(3),_.envMap&&o.enable(4),_.normalMapObjectSpace&&o.enable(5),_.normalMapTangentSpace&&o.enable(6),_.clearcoat&&o.enable(7),_.iridescence&&o.enable(8),_.alphaTest&&o.enable(9),_.vertexColors&&o.enable(10),_.vertexAlphas&&o.enable(11),_.vertexUv1s&&o.enable(12),_.vertexUv2s&&o.enable(13),_.vertexUv3s&&o.enable(14),_.vertexTangents&&o.enable(15),_.anisotropy&&o.enable(16),_.alphaHash&&o.enable(17),_.batching&&o.enable(18),_.dispersion&&o.enable(19),_.retroreflection&&o.enable(24),_.diffuseRoughness&&o.enable(25),_.batchingColor&&o.enable(20),_.gradientMap&&o.enable(21),_.packedNormalMap&&o.enable(22),_.vertexNormals&&o.enable(23),g.push(o.mask),o.disableAll(),_.fog&&o.enable(0),_.useFog&&o.enable(1),_.flatShading&&o.enable(2),_.logarithmicDepthBuffer&&o.enable(3),_.reversedDepthBuffer&&o.enable(4),_.skinning&&o.enable(5),_.morphTargets&&o.enable(6),_.morphNormals&&o.enable(7),_.morphColors&&o.enable(8),_.premultipliedAlpha&&o.enable(9),_.shadowMapEnabled&&o.enable(10),_.doubleSided&&o.enable(11),_.flipSided&&o.enable(12),_.useDepthPacking&&o.enable(13),_.dithering&&o.enable(14),_.transmission&&o.enable(15),_.sheen&&o.enable(16),_.opaque&&o.enable(17),_.pointsUvs&&o.enable(18),_.decodeVideoTexture&&o.enable(19),_.decodeVideoTextureEmissive&&o.enable(20),_.alphaToCoverage&&o.enable(21),_.numLightProbeGrids>0&&o.enable(22),_.hasPositionAttribute&&o.enable(23),g.push(o.mask)}function y(g){let _=f[g.type],P;if(_){let T=_i[_];P=Xt.clone(T.uniforms)}else P=g.uniforms;return P}function M(g,_){let P=u.get(_);return P!==void 0?++P.usedTimes:(P=new z2(i,_,g,s),c.push(P),u.set(_,P)),P}function S(g){if(--g.usedTimes===0){let _=c.indexOf(g);c[_]=c[c.length-1],c.pop(),u.delete(g.cacheKey),g.destroy()}}function b(g){a.remove(g)}function w(){a.dispose()}return{getParameters:p,getProgramCacheKey:v,getUniforms:y,acquireProgram:M,releaseProgram:S,releaseShaderCache:b,programs:c,dispose:w}}function G2(){let i=new WeakMap;function e(o){return i.has(o)}function t(o){let a=i.get(o);return a===void 0&&(a={},i.set(o,a)),a}function n(o){i.delete(o)}function s(o,a,l){i.get(o)[a]=l}function r(){i=new WeakMap}return{has:e,get:t,remove:n,update:s,dispose:r}}function V2(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.material.id!==e.material.id?i.material.id-e.material.id:i.materialVariant!==e.materialVariant?i.materialVariant-e.materialVariant:i.z!==e.z?i.z-e.z:i.id-e.id}function Xf(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.z!==e.z?e.z-i.z:i.id-e.id}function qf(){let i=[],e=0,t=[],n=[],s=[];function r(){e=0,t.length=0,n.length=0,s.length=0}function o(f){let d=0;return f.isInstancedMesh&&(d+=2),f.isSkinnedMesh&&(d+=1),d}function a(f,d,p,v,m,x){let y=i[e];return y===void 0?(y={id:f.id,object:f,geometry:d,material:p,materialVariant:o(f),groupOrder:v,renderOrder:f.renderOrder,z:m,group:x},i[e]=y):(y.id=f.id,y.object=f,y.geometry=d,y.material=p,y.materialVariant=o(f),y.groupOrder=v,y.renderOrder=f.renderOrder,y.z=m,y.group=x),e++,y}function l(f,d,p,v,m,x,y){y.reversedDepth===!0&&(m=-m);let M=a(f,d,p,v,m,x);p.transmission>0?n.push(M):p.transparent===!0?s.push(M):t.push(M)}function c(f,d,p,v,m,x){let y=a(f,d,p,v,m,x);p.transmission>0?n.unshift(y):p.transparent===!0?s.unshift(y):t.unshift(y)}function u(f,d){t.length>1&&t.sort(f||V2),n.length>1&&n.sort(d||Xf),s.length>1&&s.sort(d||Xf)}function h(){for(let f=e,d=i.length;f<d;f++){let p=i[f];if(p.id===null)break;p.id=null,p.object=null,p.geometry=null,p.material=null,p.group=null}}return{opaque:t,transmissive:n,transparent:s,init:r,push:l,unshift:c,finish:h,sort:u}}function H2(){let i=new WeakMap;function e(n,s){let r=i.get(n),o;return r===void 0?(o=new qf,i.set(n,[o])):s>=r.length?(o=new qf,r.push(o)):o=r[s],o}function t(){i=new WeakMap}return{get:e,dispose:t}}function W2(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={direction:new D,color:new Pe};break;case"SpotLight":t={position:new D,direction:new D,color:new Pe,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new D,color:new Pe,distance:0,decay:0};break;case"HemisphereLight":t={direction:new D,skyColor:new Pe,groundColor:new Pe};break;case"RectAreaLight":t={color:new Pe,position:new D,halfWidth:new D,halfHeight:new D};break}return i[e.id]=t,t}}}function X2(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Fe};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Fe};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Fe,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[e.id]=t,t}}}var q2=0;function Y2(i,e){return(e.castShadow?2:0)-(i.castShadow?2:0)+(e.map?1:0)-(i.map?1:0)}function Z2(i){let e=new W2,t=X2(),n={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)n.probe.push(new D);let s=new D,r=new tt,o=new tt;function a(c){let u=0,h=0,f=0;for(let C=0;C<9;C++)n.probe[C].set(0,0,0);let d=0,p=0,v=0,m=0,x=0,y=0,M=0,S=0,b=0,w=0,g=0,_=0,P=0,T=0;c.sort(Y2);for(let C=0,U=c.length;C<U;C++){let N=c[C],F=N.color,G=N.intensity,O=N.distance,K=null;if(N.shadow&&N.shadow.map&&(N.shadow.map.texture.format===os?K=N.shadow.map.texture:K=N.shadow.map.depthTexture||N.shadow.map.texture),N.isAmbientLight)u+=F.r*G,h+=F.g*G,f+=F.b*G;else if(N.isLightProbe){for(let I=0;I<9;I++)n.probe[I].addScaledVector(N.sh.coefficients[I],G);T++}else if(N.isSunLight){let I=e.get(N);if(I.color.copy(N.color).multiplyScalar(N.intensity),N.castShadow){let B=N.shadow,j=t.get(N);j.shadowIntensity=B.intensity,j.shadowBias=B.bias,j.shadowNormalBias=B.normalBias,j.shadowRadius=B.radius,j.shadowMapSize.copy(B.mapSize).multiply(B.getFrameExtents()),n.sunShadow[p]=j,n.sunShadowMap[p]=K;let ie=B.getViewportCount();for(let $=0;$<ie;$++)n.sunShadowMatrix[v+$]=B.getMatrix($),n.sunShadowCascade[v+$]=B._cascadeData[$];v+=ie,p++}n.sun[d]=I,d++}else if(N.isDirectionalLight){let I=e.get(N);if(I.color.copy(N.color).multiplyScalar(N.intensity),N.castShadow){let B=N.shadow,j=t.get(N);j.shadowIntensity=B.intensity,j.shadowBias=B.bias,j.shadowNormalBias=B.normalBias,j.shadowRadius=B.radius,j.shadowMapSize=B.mapSize,n.directionalShadow[m]=j,n.directionalShadowMap[m]=K,n.directionalShadowMatrix[m]=N.shadow.matrix,b++}n.directional[m]=I,m++}else if(N.isSpotLight){let I=e.get(N);I.position.setFromMatrixPosition(N.matrixWorld),I.color.copy(F).multiplyScalar(G),I.distance=O,I.coneCos=Math.cos(N.angle),I.penumbraCos=Math.cos(N.angle*(1-N.penumbra)),I.decay=N.decay,n.spot[y]=I;let B=N.shadow;if(N.map&&(n.spotLightMap[_]=N.map,_++,B.updateMatrices(N),N.castShadow&&P++),n.spotLightMatrix[y]=B.matrix,N.castShadow){let j=t.get(N);j.shadowIntensity=B.intensity,j.shadowBias=B.bias,j.shadowNormalBias=B.normalBias,j.shadowRadius=B.radius,j.shadowMapSize=B.mapSize,n.spotShadow[y]=j,n.spotShadowMap[y]=K,g++}y++}else if(N.isRectAreaLight){let I=e.get(N);I.color.copy(F).multiplyScalar(G),I.halfWidth.set(N.width*.5,0,0),I.halfHeight.set(0,N.height*.5,0),n.rectArea[M]=I,M++}else if(N.isPointLight){let I=e.get(N);if(I.color.copy(N.color).multiplyScalar(N.intensity),I.distance=N.distance,I.decay=N.decay,N.castShadow){let B=N.shadow,j=t.get(N);j.shadowIntensity=B.intensity,j.shadowBias=B.bias,j.shadowNormalBias=B.normalBias,j.shadowRadius=B.radius,j.shadowMapSize=B.mapSize,j.shadowCameraNear=B.camera.near,j.shadowCameraFar=B.camera.far,n.pointShadow[x]=j,n.pointShadowMap[x]=K,n.pointShadowMatrix[x]=N.shadow.matrix,w++}n.point[x]=I,x++}else if(N.isHemisphereLight){let I=e.get(N);I.skyColor.copy(N.color).multiplyScalar(G),I.groundColor.copy(N.groundColor).multiplyScalar(G),n.hemi[S]=I,S++}}M>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=qe.LTC_FLOAT_1,n.rectAreaLTC2=qe.LTC_FLOAT_2):(n.rectAreaLTC1=qe.LTC_HALF_1,n.rectAreaLTC2=qe.LTC_HALF_2)),n.ambient[0]=u,n.ambient[1]=h,n.ambient[2]=f;let E=n.hash;(E.sunLength!==d||E.directionalLength!==m||E.pointLength!==x||E.spotLength!==y||E.rectAreaLength!==M||E.hemiLength!==S||E.numSunShadows!==p||E.numDirectionalShadows!==b||E.numPointShadows!==w||E.numSpotShadows!==g||E.numSpotMaps!==_||E.numLightProbes!==T)&&(n.sun.length=d,n.directional.length=m,n.spot.length=y,n.rectArea.length=M,n.point.length=x,n.hemi.length=S,n.sunShadow.length=p,n.sunShadowMap.length=p,n.sunShadowMatrix.length=v,n.sunShadowCascade.length=v,n.directionalShadow.length=b,n.directionalShadowMap.length=b,n.directionalShadowMatrix.length=b,n.pointShadow.length=w,n.pointShadowMap.length=w,n.pointShadowMatrix.length=w,n.spotShadow.length=g,n.spotShadowMap.length=g,n.spotLightMatrix.length=g+_-P,n.spotLightMap.length=_,n.numSpotLightShadowsWithMaps=P,n.numLightProbes=T,E.sunLength=d,E.directionalLength=m,E.pointLength=x,E.spotLength=y,E.rectAreaLength=M,E.hemiLength=S,E.numSunShadows=p,E.numDirectionalShadows=b,E.numPointShadows=w,E.numSpotShadows=g,E.numSpotMaps=_,E.numLightProbes=T,n.version=q2++)}function l(c,u){let h=0,f=0,d=0,p=0,v=0,m=0,x=u.matrixWorldInverse;for(let y=0,M=c.length;y<M;y++){let S=c[y];if(S.isSunLight){let b=n.sun[h];b.direction.setFromMatrixPosition(S.matrixWorld),b.direction.transformDirection(x),h++}else if(S.isDirectionalLight){let b=n.directional[f];b.direction.setFromMatrixPosition(S.matrixWorld),s.setFromMatrixPosition(S.target.matrixWorld),b.direction.sub(s),b.direction.transformDirection(x),f++}else if(S.isSpotLight){let b=n.spot[p];b.position.setFromMatrixPosition(S.matrixWorld),b.position.applyMatrix4(x),b.direction.setFromMatrixPosition(S.matrixWorld),s.setFromMatrixPosition(S.target.matrixWorld),b.direction.sub(s),b.direction.transformDirection(x),p++}else if(S.isRectAreaLight){let b=n.rectArea[v];b.position.setFromMatrixPosition(S.matrixWorld),b.position.applyMatrix4(x),o.identity(),r.copy(S.matrixWorld),r.premultiply(x),o.extractRotation(r),b.halfWidth.set(S.width*.5,0,0),b.halfHeight.set(0,S.height*.5,0),b.halfWidth.applyMatrix4(o),b.halfHeight.applyMatrix4(o),v++}else if(S.isPointLight){let b=n.point[d];b.position.setFromMatrixPosition(S.matrixWorld),b.position.applyMatrix4(x),d++}else if(S.isHemisphereLight){let b=n.hemi[m];b.direction.setFromMatrixPosition(S.matrixWorld),b.direction.transformDirection(x),m++}}}return{setup:a,setupView:l,state:n}}function Yf(i){let e=new Z2(i),t=[],n=[],s=[];function r(h){u.camera=h,t.length=0,n.length=0,s.length=0}function o(h){h.isLightProbeGrid?s.push(h):t.push(h)}function a(h){n.push(h)}function l(){e.setup(t),s.sort((h,f)=>h.priority-f.priority||h.id-f.id)}function c(h){e.setupView(t,h)}let u={lightsArray:t,shadowsArray:n,lightProbeGridArray:s,camera:null,lights:e,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:u,setupLights:l,setupLightsView:c,pushLight:o,pushShadow:a}}function K2(i){let e=new WeakMap;function t(s,r=0){let o=e.get(s),a;return o===void 0?(a=new Yf(i),e.set(s,[a])):r>=o.length?(a=new Yf(i),o.push(a)):a=o[r],a}function n(){e=new WeakMap}return{get:t,dispose:n}}var j2=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,J2=`uniform sampler2D shadow_pass;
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
			vec2 distribution = texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( uvOffset, 0.0 ) * radius ) / resolution ).rg;
			mean += distribution.x;
			squared_mean += distribution.y * distribution.y + distribution.x * distribution.x;
		#else
			float depth = texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( 0.0, uvOffset ) * radius ) / resolution ).r;
			mean += depth;
			squared_mean += depth * depth;
		#endif
	}
	mean = mean / samples;
	squared_mean = squared_mean / samples;
	float std_dev = sqrt( max( 0.0, squared_mean - mean * mean ) );
	gl_FragColor = vec4( mean, std_dev, 0.0, 1.0 );
}`,Q2=[new D(1,0,0),new D(-1,0,0),new D(0,1,0),new D(0,-1,0),new D(0,0,1),new D(0,0,-1)],$2=[new D(0,-1,0),new D(0,-1,0),new D(0,0,1),new D(0,0,-1),new D(0,-1,0),new D(0,-1,0)],Zf=new tt,Lo=new D,jh=new D;function ey(i,e,t){let n=new es,s=new Fe,r=new Fe,o=new gt,a=new Ka,l=new ja,c={},u=t.maxTextureSize,h={[xi]:jt,[jt]:xi,[an]:an},f=new vt({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Fe},radius:{value:4}},vertexShader:j2,fragmentShader:J2}),d=f.clone();d.defines.HORIZONTAL_PASS=1;let p=new Rt;p.setAttribute("position",new Vt(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let v=new Ye(p,f),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Es;let x=this.type;this.render=function(w,g,_){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||w.length===0)return;this.type===Wd&&(nt("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=Es);let P=i.getRenderTarget(),T=i.getActiveCubeFace(),E=i.getActiveMipmapLevel(),C=i.state;C.setBlending(ln),C.buffers.depth.getReversed()===!0?C.buffers.color.setClear(0,0,0,0):C.buffers.color.setClear(1,1,1,1),C.buffers.depth.setTest(!0),C.setScissorTest(!1);let U=x!==this.type;U&&g.traverse(function(N){N.material&&(Array.isArray(N.material)?N.material.forEach(F=>F.needsUpdate=!0):N.material.needsUpdate=!0)});for(let N=0,F=w.length;N<F;N++){let G=w[N],O=G.shadow;if(O===void 0){nt("WebGLShadowMap:",G,"has no shadow.");continue}if(O.autoUpdate===!1&&O.needsUpdate===!1)continue;s.copy(O.mapSize);let K=O.getFrameExtents();s.multiply(K),r.copy(O.mapSize),(s.x>u||s.y>u)&&(s.x>u&&(r.x=Math.floor(u/K.x),s.x=r.x*K.x,O.mapSize.x=r.x),s.y>u&&(r.y=Math.floor(u/K.y),s.y=r.y*K.y,O.mapSize.y=r.y));let I=i.state.buffers.depth.getReversed();if(O.camera._reversedDepth=I,O.map===null||U===!0){if(O.map!==null&&(O.map.depthTexture!==null&&(O.map.depthTexture.dispose(),O.map.depthTexture=null),O.map.dispose()),this.type===vr){if(G.isPointLight){nt("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}O.map=new Tt(s.x,s.y,{format:os,type:Mt,minFilter:Nt,magFilter:Nt,generateMipmaps:!1}),O.map.texture.name=G.name+".shadowMap",O.map.depthTexture=new ri(s.x,s.y,hn),O.map.depthTexture.name=G.name+".shadowMapDepth",O.map.depthTexture.format=Oi,O.map.depthTexture.compareFunction=null,O.map.depthTexture.minFilter=Lt,O.map.depthTexture.magFilter=Lt}else G.isPointLight?(O.map=new Ds(s.x),O.map.depthTexture=new to(s.x,ai)):(O.map=new Tt(s.x,s.y),O.map.depthTexture=new ri(s.x,s.y,ai)),O.map.depthTexture.name=G.name+".shadowMap",O.map.depthTexture.format=Oi,this.type===Es?(O.map.depthTexture.compareFunction=I?Lh:Ih,O.map.depthTexture.minFilter=Nt,O.map.depthTexture.magFilter=Nt):(O.map.depthTexture.compareFunction=null,O.map.depthTexture.minFilter=Lt,O.map.depthTexture.magFilter=Lt);O.camera.updateProjectionMatrix()}O.map.isWebGLCubeRenderTarget!==!0&&(O.map.width!==s.x||O.map.height!==s.y)&&O.map.setSize(s.x,s.y);let B=O.map.isWebGLCubeRenderTarget?6:O.getViewportCount();G.isPointLight!==!0&&O.updateMatrices(G,_);let j=(O.camera.layers.mask&4294967294)!==0?O.camera.layers:_.layers;for(let ie=0;ie<B;ie++){let $=O.getCamera(ie);if(G.isPointLight){let Q=O.camera,ue=O.matrix,k=G.distance||Q.far;k!==Q.far&&(Q.far=k,Q.updateProjectionMatrix()),Lo.setFromMatrixPosition(G.matrixWorld),Q.position.copy(Lo),jh.copy(Q.position),jh.add(Q2[ie]),Q.up.copy($2[ie]),Q.lookAt(jh),Q.updateMatrixWorld(),ue.makeTranslation(-Lo.x,-Lo.y,-Lo.z),Zf.multiplyMatrices(Q.projectionMatrix,Q.matrixWorldInverse),O._frustum.setFromProjectionMatrix(Zf,Q.coordinateSystem,Q.reversedDepth)}if(O.map.isWebGLCubeRenderTarget)i.setRenderTarget(O.map,ie),i.clear();else{ie===0&&(i.setRenderTarget(O.map),i.clear());let Q=O.getViewport(ie);o.set(r.x*Q.x,r.y*Q.y,r.x*Q.z,r.y*Q.w),C.viewport(o)}n=O.getFrustum(ie),S(g,_,$,G,j,this.type)}O.isPointLightShadow!==!0&&this.type===vr&&y(O,_),O.needsUpdate=!1}x=this.type,m.needsUpdate=!1,i.setRenderTarget(P,T,E)};function y(w,g){let _=e.update(v);f.defines.VSM_SAMPLES!==w.blurSamples&&(f.defines.VSM_SAMPLES=w.blurSamples,d.defines.VSM_SAMPLES=w.blurSamples,f.needsUpdate=!0,d.needsUpdate=!0),w.mapPass===null?w.mapPass=new Tt(s.x,s.y,{format:os,type:Mt}):(w.mapPass.width!==w.map.width||w.mapPass.height!==w.map.height)&&w.mapPass.setSize(w.map.width,w.map.height),f.uniforms.shadow_pass.value=w.map.depthTexture,f.uniforms.resolution.value.set(w.map.width,w.map.height),f.uniforms.radius.value=w.radius,i.setRenderTarget(w.mapPass),i.clear(),i.renderBufferDirect(g,null,_,f,v,null),d.uniforms.shadow_pass.value=w.mapPass.texture,d.uniforms.resolution.value.set(w.map.width,w.map.height),d.uniforms.radius.value=w.radius,i.setRenderTarget(w.map),i.clear(),i.renderBufferDirect(g,null,_,d,v,null)}function M(w,g,_,P){let T=null,E=_.isPointLight===!0?w.customDistanceMaterial:w.customDepthMaterial;if(E!==void 0)T=E;else if(T=_.isPointLight===!0?l:a,i.localClippingEnabled&&g.clipShadows===!0&&Array.isArray(g.clippingPlanes)&&g.clippingPlanes.length!==0||g.displacementMap&&g.displacementScale!==0||g.alphaMap&&g.alphaTest>0||g.map&&g.alphaTest>0||g.alphaToCoverage===!0){let C=T.uuid,U=g.uuid,N=c[C];N===void 0&&(N={},c[C]=N);let F=N[U];F===void 0&&(F=T.clone(),N[U]=F,g.addEventListener("dispose",b)),T=F}if(T.visible=g.visible,T.wireframe=g.wireframe,P===vr?T.side=g.shadowSide!==null?g.shadowSide:g.side:T.side=g.shadowSide!==null?g.shadowSide:h[g.side],T.alphaMap=g.alphaMap,T.alphaTest=g.alphaToCoverage===!0?.5:g.alphaTest,T.map=g.map,T.clipShadows=g.clipShadows,T.clippingPlanes=g.clippingPlanes,T.clipIntersection=g.clipIntersection,T.displacementMap=g.displacementMap,T.displacementScale=g.displacementScale,T.displacementBias=g.displacementBias,T.wireframeLinewidth=g.wireframeLinewidth,T.linewidth=g.linewidth,_.isPointLight===!0&&T.isMeshDistanceMaterial===!0){let C=i.properties.get(T);C.light=_}return T}function S(w,g,_,P,T,E){if(w.visible===!1)return;if(w.layers.test(T)&&(w.isMesh||w.isLine||w.isPoints)&&(w.castShadow||w.receiveShadow&&E===vr)&&(!w.frustumCulled||w.intersectsFrustum(n))){w.modelViewMatrix.multiplyMatrices(_.matrixWorldInverse,w.matrixWorld);let N=e.update(w),F=w.material;if(Array.isArray(F)){let G=N.groups;for(let O=0,K=G.length;O<K;O++){let I=G[O],B=F[I.materialIndex];if(B&&B.visible){let j=M(w,B,P,E);w.onBeforeShadow(i,w,g,_,N,j,I),i.renderBufferDirect(_,null,N,j,w,I),w.onAfterShadow(i,w,g,_,N,j,I)}}}else if(F.visible){let G=M(w,F,P,E);w.onBeforeShadow(i,w,g,_,N,G,null),i.renderBufferDirect(_,null,N,G,w,null),w.onAfterShadow(i,w,g,_,N,G,null)}}let U=w.children;for(let N=0,F=U.length;N<F;N++)S(U[N],g,_,P,T,E)}function b(w){w.target.removeEventListener("dispose",b);for(let _ in c){let P=c[_],T=w.target.uuid;T in P&&(P[T].dispose(),delete P[T])}}}function ty(i,e){function t(){let X=!1,ve=new gt,me=null,Le=new gt(0,0,0,0);return{setMask:function(Ie){me!==Ie&&!X&&(i.colorMask(Ie,Ie,Ie,Ie),me=Ie)},setLocked:function(Ie){X=Ie},setClear:function(Ie,Be,Ze,st,Ce){Ce===!0&&(Ie*=st,Be*=st,Ze*=st),ve.set(Ie,Be,Ze,st),Le.equals(ve)===!1&&(i.clearColor(Ie,Be,Ze,st),Le.copy(ve))},reset:function(){X=!1,me=null,Le.set(-1,0,0,0)}}}function n(){let X=!1,ve=!1,me=null,Le=null,Ie=null;return{setReversed:function(Be){if(ve!==Be){let Ze=e.get("EXT_clip_control");Be?Ze.clipControlEXT(Ze.LOWER_LEFT_EXT,Ze.ZERO_TO_ONE_EXT):Ze.clipControlEXT(Ze.LOWER_LEFT_EXT,Ze.NEGATIVE_ONE_TO_ONE_EXT),ve=Be;let st=Ie;Ie=null,this.setClear(st)}},getReversed:function(){return ve},setTest:function(Be){Be?W(i.DEPTH_TEST):ee(i.DEPTH_TEST)},setMask:function(Be){me!==Be&&!X&&(i.depthMask(Be),me=Be)},setFunc:function(Be){if(ve&&(Be=Sf[Be]),Le!==Be){switch(Be){case Pa:i.depthFunc(i.NEVER);break;case Ia:i.depthFunc(i.ALWAYS);break;case La:i.depthFunc(i.LESS);break;case ir:i.depthFunc(i.LEQUAL);break;case Da:i.depthFunc(i.EQUAL);break;case Na:i.depthFunc(i.GEQUAL);break;case Ua:i.depthFunc(i.GREATER);break;case Oa:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}Le=Be}},setLocked:function(Be){X=Be},setClear:function(Be){Ie!==Be&&(Ie=Be,ve&&(Be=1-Be),i.clearDepth(Be))},reset:function(){X=!1,me=null,Le=null,Ie=null,ve=!1}}}function s(){let X=!1,ve=null,me=null,Le=null,Ie=null,Be=null,Ze=null,st=null,Ce=null;return{setTest:function(et){X||(et?W(i.STENCIL_TEST):ee(i.STENCIL_TEST))},setMask:function(et){ve!==et&&!X&&(i.stencilMask(et),ve=et)},setFunc:function(et,it,He){(me!==et||Le!==it||Ie!==He)&&(i.stencilFunc(et,it,He),me=et,Le=it,Ie=He)},setOp:function(et,it,He){(Be!==et||Ze!==it||st!==He)&&(i.stencilOp(et,it,He),Be=et,Ze=it,st=He)},setLocked:function(et){X=et},setClear:function(et){Ce!==et&&(i.clearStencil(et),Ce=et)},reset:function(){X=!1,ve=null,me=null,Le=null,Ie=null,Be=null,Ze=null,st=null,Ce=null}}}let r=new t,o=new n,a=new s,l={},c=new WeakMap,u={},h={},f={},d=new WeakMap,p=[],v=null,m=!1,x=null,y=null,M=null,S=null,b=null,w=null,g=null,_=new Pe(0,0,0),P=0,T=!1,E=null,C=null,U=null,N=null,F=null,G=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),O=!1,K=0,I=i.getParameter(i.VERSION);I.indexOf("WebGL")!==-1?(K=parseFloat(/^WebGL (\d)/.exec(I)[1]),O=K>=1):I.indexOf("OpenGL ES")!==-1&&(K=parseFloat(/^OpenGL ES (\d)/.exec(I)[1]),O=K>=2);let B=null,j={},ie=i.getParameter(i.SCISSOR_BOX),$=i.getParameter(i.VIEWPORT),Q=new gt().fromArray(ie),ue=new gt().fromArray($);function k(X,ve,me,Le){let Ie=new Uint8Array(4),Be=i.createTexture();i.bindTexture(X,Be),i.texParameteri(X,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(X,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let Ze=0;Ze<me;Ze++)X===i.TEXTURE_3D||X===i.TEXTURE_2D_ARRAY?i.texImage3D(ve,0,i.RGBA,1,1,Le,0,i.RGBA,i.UNSIGNED_BYTE,Ie):i.texImage2D(ve+Ze,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,Ie);return Be}let H={};H[i.TEXTURE_2D]=k(i.TEXTURE_2D,i.TEXTURE_2D,1),H[i.TEXTURE_CUBE_MAP]=k(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),H[i.TEXTURE_2D_ARRAY]=k(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),H[i.TEXTURE_3D]=k(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),o.setClear(1),a.setClear(0),W(i.DEPTH_TEST),o.setFunc(ir),_e(!1),be(yh),W(i.CULL_FACE),pe(ln);function W(X){u[X]!==!0&&(i.enable(X),u[X]=!0)}function ee(X){u[X]!==!1&&(i.disable(X),u[X]=!1)}function Z(X,ve){return f[X]!==ve?(i.bindFramebuffer(X,ve),f[X]=ve,X===i.DRAW_FRAMEBUFFER&&(f[i.FRAMEBUFFER]=ve),X===i.FRAMEBUFFER&&(f[i.DRAW_FRAMEBUFFER]=ve),!0):!1}function q(X,ve){let me=p,Le=!1;if(X){me=d.get(ve),me===void 0&&(me=[],d.set(ve,me));let Ie=X.textures;if(me.length!==Ie.length||me[0]!==i.COLOR_ATTACHMENT0){for(let Be=0,Ze=Ie.length;Be<Ze;Be++)me[Be]=i.COLOR_ATTACHMENT0+Be;me.length=Ie.length,Le=!0}}else me[0]!==i.BACK&&(me[0]=i.BACK,Le=!0);Le&&i.drawBuffers(me)}function fe(X){return v!==X?(i.useProgram(X),v=X,!0):!1}let le={[Jn]:i.FUNC_ADD,[Xd]:i.FUNC_SUBTRACT,[qd]:i.FUNC_REVERSE_SUBTRACT};le[Yd]=i.MIN,le[Zd]=i.MAX;let ce={[Rs]:i.ZERO,[Kd]:i.ONE,[jd]:i.SRC_COLOR,[Sh]:i.SRC_ALPHA,[ef]:i.SRC_ALPHA_SATURATE,[vo]:i.DST_COLOR,[xo]:i.DST_ALPHA,[Jd]:i.ONE_MINUS_SRC_COLOR,[bh]:i.ONE_MINUS_SRC_ALPHA,[$d]:i.ONE_MINUS_DST_COLOR,[Qd]:i.ONE_MINUS_DST_ALPHA,[tf]:i.CONSTANT_COLOR,[nf]:i.ONE_MINUS_CONSTANT_COLOR,[sf]:i.CONSTANT_ALPHA,[rf]:i.ONE_MINUS_CONSTANT_ALPHA};function pe(X,ve,me,Le,Ie,Be,Ze,st,Ce,et){if(X===ln){m===!0&&(ee(i.BLEND),m=!1);return}if(m===!1&&(W(i.BLEND),m=!0),X!==cl){if(X!==x||et!==T){if((y!==Jn||b!==Jn)&&(i.blendEquation(i.FUNC_ADD),y=Jn,b=Jn),et)switch(X){case yr:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case go:i.blendFunc(i.ONE,i.ONE);break;case _h:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case Mh:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:at("WebGLState: Invalid blending: ",X);break}else switch(X){case yr:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case go:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case _h:at("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Mh:at("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:at("WebGLState: Invalid blending: ",X);break}M=null,S=null,w=null,g=null,_.set(0,0,0),P=0,x=X,T=et}return}Ie=Ie||ve,Be=Be||me,Ze=Ze||Le,(ve!==y||Ie!==b)&&(i.blendEquationSeparate(le[ve],le[Ie]),y=ve,b=Ie),(me!==M||Le!==S||Be!==w||Ze!==g)&&(i.blendFuncSeparate(ce[me],ce[Le],ce[Be],ce[Ze]),M=me,S=Le,w=Be,g=Ze),(st.equals(_)===!1||Ce!==P)&&(i.blendColor(st.r,st.g,st.b,Ce),_.copy(st),P=Ce),x=X,T=!1}function we(X,ve){X.side===an?ee(i.CULL_FACE):W(i.CULL_FACE);let me=X.side===jt;ve&&(me=!me),_e(me),X.blending===yr&&X.transparent===!1?pe(ln):pe(X.blending,X.blendEquation,X.blendSrc,X.blendDst,X.blendEquationAlpha,X.blendSrcAlpha,X.blendDstAlpha,X.blendColor,X.blendAlpha,X.premultipliedAlpha),o.setFunc(X.depthFunc),o.setTest(X.depthTest),o.setMask(X.depthWrite),r.setMask(X.colorWrite);let Le=X.stencilWrite;a.setTest(Le),Le&&(a.setMask(X.stencilWriteMask),a.setFunc(X.stencilFunc,X.stencilRef,X.stencilFuncMask),a.setOp(X.stencilFail,X.stencilZFail,X.stencilZPass)),de(X.polygonOffset,X.polygonOffsetFactor,X.polygonOffsetUnits),X.alphaToCoverage===!0?W(i.SAMPLE_ALPHA_TO_COVERAGE):ee(i.SAMPLE_ALPHA_TO_COVERAGE)}function _e(X){E!==X&&(X?i.frontFace(i.CW):i.frontFace(i.CCW),E=X)}function be(X){X!==Vd?(W(i.CULL_FACE),X!==C&&(X===yh?i.cullFace(i.BACK):X===Hd?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):ee(i.CULL_FACE),C=X}function Xe(X){X!==U&&(O&&i.lineWidth(X),U=X)}function de(X,ve,me){X?(W(i.POLYGON_OFFSET_FILL),(N!==ve||F!==me)&&(N=ve,F=me,o.getReversed()&&(ve=-ve,me=-me),i.polygonOffset(ve,me))):ee(i.POLYGON_OFFSET_FILL)}function Me(X){X?W(i.SCISSOR_TEST):ee(i.SCISSOR_TEST)}function Ue(X){X===void 0&&(X=i.TEXTURE0+G-1),B!==X&&(i.activeTexture(X),B=X)}function ke(X,ve,me){me===void 0&&(B===null?me=i.TEXTURE0+G-1:me=B);let Le=j[me];Le===void 0&&(Le={type:void 0,texture:void 0},j[me]=Le),(Le.type!==X||Le.texture!==ve)&&(B!==me&&(i.activeTexture(me),B=me),i.bindTexture(X,ve||H[X]),Le.type=X,Le.texture=ve)}function Y(){let X=j[B];X!==void 0&&X.type!==void 0&&(i.bindTexture(X.type,null),X.type=void 0,X.texture=void 0)}function Qe(){try{i.compressedTexImage2D(...arguments)}catch(X){at("WebGLState:",X)}}function ze(){try{i.compressedTexImage3D(...arguments)}catch(X){at("WebGLState:",X)}}function xe(){try{i.texSubImage2D(...arguments)}catch(X){at("WebGLState:",X)}}function se(){try{i.texSubImage3D(...arguments)}catch(X){at("WebGLState:",X)}}function De(){try{i.compressedTexSubImage2D(...arguments)}catch(X){at("WebGLState:",X)}}function Ee(){try{i.compressedTexSubImage3D(...arguments)}catch(X){at("WebGLState:",X)}}function Ne(){try{i.texStorage2D(...arguments)}catch(X){at("WebGLState:",X)}}function L(){try{i.texStorage3D(...arguments)}catch(X){at("WebGLState:",X)}}function A(){try{i.texImage2D(...arguments)}catch(X){at("WebGLState:",X)}}function J(){try{i.texImage3D(...arguments)}catch(X){at("WebGLState:",X)}}function ye(X){return h[X]!==void 0?h[X]:i.getParameter(X)}function he(X,ve){h[X]!==ve&&(i.pixelStorei(X,ve),h[X]=ve)}function Se(X){Q.equals(X)===!1&&(i.scissor(X.x,X.y,X.z,X.w),Q.copy(X))}function Re(X){ue.equals(X)===!1&&(i.viewport(X.x,X.y,X.z,X.w),ue.copy(X))}function z(X,ve){let me=c.get(ve);me===void 0&&(me=new WeakMap,c.set(ve,me));let Le=me.get(X);Le===void 0&&(Le=i.getUniformBlockIndex(ve,X.name),i.uniformBlockBinding(ve,Le,Le),me.set(X,Le))}function te(X,ve,me){let Ie=c.get(ve).get(X);l[Ie]!==me&&(i.bindBufferBase(i.UNIFORM_BUFFER,Ie,me),l[Ie]=me)}function ge(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),o.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),i.pixelStorei(i.PACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,!1),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,i.BROWSER_DEFAULT_WEBGL),i.pixelStorei(i.PACK_ROW_LENGTH,0),i.pixelStorei(i.PACK_SKIP_PIXELS,0),i.pixelStorei(i.PACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_ROW_LENGTH,0),i.pixelStorei(i.UNPACK_IMAGE_HEIGHT,0),i.pixelStorei(i.UNPACK_SKIP_PIXELS,0),i.pixelStorei(i.UNPACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_SKIP_IMAGES,0),u={},h={},B=null,j={},f={},l={},d=new WeakMap,p=[],v=null,m=!1,x=null,y=null,M=null,S=null,b=null,w=null,g=null,_=new Pe(0,0,0),P=0,T=!1,E=null,C=null,U=null,N=null,F=null,Q.set(0,0,i.canvas.width,i.canvas.height),ue.set(0,0,i.canvas.width,i.canvas.height),r.reset(),o.reset(),a.reset()}return{buffers:{color:r,depth:o,stencil:a},enable:W,disable:ee,bindFramebuffer:Z,drawBuffers:q,useProgram:fe,setBlending:pe,setMaterial:we,setFlipSided:_e,setCullFace:be,setLineWidth:Xe,setPolygonOffset:de,setScissorTest:Me,activeTexture:Ue,bindTexture:ke,unbindTexture:Y,compressedTexImage2D:Qe,compressedTexImage3D:ze,texImage2D:A,texImage3D:J,pixelStorei:he,getParameter:ye,updateUBOMapping:z,uniformBlockBinding:te,texStorage2D:Ne,texStorage3D:L,texSubImage2D:xe,texSubImage3D:se,compressedTexSubImage2D:De,compressedTexSubImage3D:Ee,scissor:Se,viewport:Re,reset:ge}}function ny(i,e,t,n,s,r,o){let a=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new Fe,u=new WeakMap,h=new Set,f,d=new WeakMap,p=new Set,v=new FinalizationRegistry(L=>p.delete(L)),m=!1;try{m=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function x(L,A){return m?new OffscreenCanvas(L,A):Jr("canvas")}function y(L,A,J){let ye=1,he=Ne(L);if((he.width>J||he.height>J)&&(ye=J/Math.max(he.width,he.height)),ye<1)if(typeof HTMLImageElement<"u"&&L instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&L instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&L instanceof ImageBitmap||typeof VideoFrame<"u"&&L instanceof VideoFrame){let Se=Math.floor(ye*he.width),Re=Math.floor(ye*he.height);f===void 0&&(f=x(Se,Re));let z=A?x(Se,Re):f;return z.width=Se,z.height=Re,z.getContext("2d").drawImage(L,0,0,Se,Re),nt("WebGLRenderer: Texture has been resized from ("+he.width+"x"+he.height+") to ("+Se+"x"+Re+")."),z}else return"data"in L&&nt("WebGLRenderer: Image in DataTexture is too big ("+he.width+"x"+he.height+")."),L;return L}function M(L){return L.generateMipmaps}function S(L){i.generateMipmap(L)}function b(L){return L.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:L.isWebGL3DRenderTarget?i.TEXTURE_3D:L.isWebGLArrayRenderTarget||L.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function w(L,A,J,ye,he,Se=!1){if(L!==null){if(i[L]!==void 0)return i[L];nt("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+L+"'")}let Re;ye&&(Re=e.get("EXT_texture_norm16"),Re||nt("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let z=A;if(A===i.RED&&(J===i.FLOAT&&(z=i.R32F),J===i.HALF_FLOAT&&(z=i.R16F),J===i.UNSIGNED_BYTE&&(z=i.R8),J===i.UNSIGNED_SHORT&&Re&&(z=Re.R16_EXT),J===i.SHORT&&Re&&(z=Re.R16_SNORM_EXT)),A===i.RED_INTEGER&&(J===i.UNSIGNED_BYTE&&(z=i.R8UI),J===i.UNSIGNED_SHORT&&(z=i.R16UI),J===i.UNSIGNED_INT&&(z=i.R32UI),J===i.BYTE&&(z=i.R8I),J===i.SHORT&&(z=i.R16I),J===i.INT&&(z=i.R32I)),A===i.RG&&(J===i.FLOAT&&(z=i.RG32F),J===i.HALF_FLOAT&&(z=i.RG16F),J===i.UNSIGNED_BYTE&&(z=i.RG8),J===i.UNSIGNED_SHORT&&Re&&(z=Re.RG16_EXT),J===i.SHORT&&Re&&(z=Re.RG16_SNORM_EXT)),A===i.RG_INTEGER&&(J===i.UNSIGNED_BYTE&&(z=i.RG8UI),J===i.UNSIGNED_SHORT&&(z=i.RG16UI),J===i.UNSIGNED_INT&&(z=i.RG32UI),J===i.BYTE&&(z=i.RG8I),J===i.SHORT&&(z=i.RG16I),J===i.INT&&(z=i.RG32I)),A===i.RGB_INTEGER&&(J===i.UNSIGNED_BYTE&&(z=i.RGB8UI),J===i.UNSIGNED_SHORT&&(z=i.RGB16UI),J===i.UNSIGNED_INT&&(z=i.RGB32UI),J===i.BYTE&&(z=i.RGB8I),J===i.SHORT&&(z=i.RGB16I),J===i.INT&&(z=i.RGB32I)),A===i.RGBA_INTEGER&&(J===i.UNSIGNED_BYTE&&(z=i.RGBA8UI),J===i.UNSIGNED_SHORT&&(z=i.RGBA16UI),J===i.UNSIGNED_INT&&(z=i.RGBA32UI),J===i.BYTE&&(z=i.RGBA8I),J===i.SHORT&&(z=i.RGBA16I),J===i.INT&&(z=i.RGBA32I)),A===i.RGB&&(J===i.UNSIGNED_SHORT&&Re&&(z=Re.RGB16_EXT),J===i.SHORT&&Re&&(z=Re.RGB16_SNORM_EXT),J===i.UNSIGNED_INT_5_9_9_9_REV&&(z=i.RGB9_E5),J===i.UNSIGNED_INT_10F_11F_11F_REV&&(z=i.R11F_G11F_B10F)),A===i.RGBA){let te=Se?jr:mt.getTransfer(he);J===i.FLOAT&&(z=i.RGBA32F),J===i.HALF_FLOAT&&(z=i.RGBA16F),J===i.UNSIGNED_BYTE&&(z=te===wt?i.SRGB8_ALPHA8:i.RGBA8),J===i.UNSIGNED_SHORT&&Re&&(z=Re.RGBA16_EXT),J===i.SHORT&&Re&&(z=Re.RGBA16_SNORM_EXT),J===i.UNSIGNED_SHORT_4_4_4_4&&(z=i.RGBA4),J===i.UNSIGNED_SHORT_5_5_5_1&&(z=i.RGB5_A1)}return(z===i.R16F||z===i.R32F||z===i.RG16F||z===i.RG32F||z===i.RGBA16F||z===i.RGBA32F)&&e.get("EXT_color_buffer_float"),z}function g(L,A){let J;return L?A===null||A===ai||A===Gi?J=i.DEPTH24_STENCIL8:A===hn?J=i.DEPTH32F_STENCIL8:A===Mr&&(J=i.DEPTH24_STENCIL8,nt("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):A===null||A===ai||A===Gi?J=i.DEPTH_COMPONENT24:A===hn?J=i.DEPTH_COMPONENT32F:A===Mr&&(J=i.DEPTH_COMPONENT16),J}function _(L,A){return M(L)===!0||L.isFramebufferTexture&&L.minFilter!==Lt&&L.minFilter!==Nt?Math.log2(Math.max(A.width,A.height))+1:L.mipmaps.length>0?L.mipmaps.length:L.isCompressedTexture&&Array.isArray(L.image)?A.mipmaps.length:1}function P(L){let A=new WeakRef(L);n.get(L).__ref=A,p.add(A),v.register(L,A,A)}function T(L){let A=n.get(L).__ref;A!==void 0&&(p.delete(A),v.unregister(A))}function E(L){U(L.target)}function C(L){N(L.target)}function U(L){L.removeEventListener("dispose",E),T(L),G(L),L.isVideoTexture&&u.delete(L),L.isHTMLTexture&&h.delete(L)}function N(L){L.removeEventListener("dispose",C),T(L),K(L)}function F(){for(let L of p){let A=L.deref();A!==void 0&&(A.isRenderTarget===!0?N(A):U(A))}p.clear(),h.clear()}function G(L){let A=n.get(L);if(A.__webglInit===void 0)return;let J=L.source,ye=d.get(J);if(ye){let he=ye[A.__cacheKey];he.usedTimes--,he.usedTimes===0&&O(L),Object.keys(ye).length===0&&d.delete(J)}n.remove(L)}function O(L){let A=n.get(L);i.deleteTexture(A.__webglTexture);let J=L.source,ye=d.get(J);delete ye[A.__cacheKey],o.memory.textures--}function K(L){let A=n.get(L);A.__depthDisposeCallback&&A.__depthDisposeCallback();let J=L.depthTexture;if(J&&J.renderTarget===L&&U(J),L.isWebGLCubeRenderTarget)for(let he=0;he<6;he++){if(Array.isArray(A.__webglFramebuffer[he]))for(let Se=0;Se<A.__webglFramebuffer[he].length;Se++)i.deleteFramebuffer(A.__webglFramebuffer[he][Se]);else i.deleteFramebuffer(A.__webglFramebuffer[he]);A.__webglDepthbuffer&&i.deleteRenderbuffer(A.__webglDepthbuffer[he])}else{if(Array.isArray(A.__webglFramebuffer))for(let he=0;he<A.__webglFramebuffer.length;he++)i.deleteFramebuffer(A.__webglFramebuffer[he]);else i.deleteFramebuffer(A.__webglFramebuffer);if(A.__webglDepthbuffer&&i.deleteRenderbuffer(A.__webglDepthbuffer),A.__webglMultisampledFramebuffer&&i.deleteFramebuffer(A.__webglMultisampledFramebuffer),A.__webglColorRenderbuffer)for(let he=0;he<A.__webglColorRenderbuffer.length;he++)A.__webglColorRenderbuffer[he]&&i.deleteRenderbuffer(A.__webglColorRenderbuffer[he]);A.__webglDepthRenderbuffer&&i.deleteRenderbuffer(A.__webglDepthRenderbuffer)}let ye=L.textures;for(let he=0,Se=ye.length;he<Se;he++){let Re=n.get(ye[he]);Re.__webglTexture&&(i.deleteTexture(Re.__webglTexture),o.memory.textures--),n.remove(ye[he])}n.remove(L)}let I=0;function B(){I=0}function j(){return I}function ie(L){I=L}function $(){let L=I;return L>=s.maxTextures&&nt("WebGLTextures: Trying to use "+(L+1)+" texture units while this GPU supports only "+s.maxTextures),I+=1,L}function Q(L){let A=[];return A.push(L.wrapS),A.push(L.wrapT),A.push(L.wrapR||0),A.push(L.magFilter),A.push(L.minFilter),A.push(L.anisotropy),A.push(L.internalFormat),A.push(L.format),A.push(L.type),A.push(L.generateMipmaps),A.push(L.mipmapsAutoUpdate),A.push(L.premultiplyAlpha),A.push(L.flipY),A.push(L.unpackAlignment),A.push(L.colorSpace),A.join()}function ue(L,A){let J=n.get(L);if(L.isVideoTexture&&De(L),L.isRenderTargetTexture===!1&&L.isExternalTexture!==!0&&L.version>0&&J.__version!==L.version){let ye=L.image;if(ye===null)nt("WebGLRenderer: Texture marked for update but no image data found.");else if(ye.complete===!1)nt("WebGLRenderer: Texture marked for update but image is incomplete");else{we(J,L,A);return}}else L.isExternalTexture&&(J.__webglTexture=L.sourceTexture?L.sourceTexture:null);t.bindTexture(i.TEXTURE_2D,J.__webglTexture,i.TEXTURE0+A)}function k(L,A){let J=n.get(L);if(L.isRenderTargetTexture===!1&&L.version>0&&J.__version!==L.version){we(J,L,A);return}else L.isExternalTexture&&(J.__webglTexture=L.sourceTexture?L.sourceTexture:null);t.bindTexture(i.TEXTURE_2D_ARRAY,J.__webglTexture,i.TEXTURE0+A)}function H(L,A){let J=n.get(L);if(L.isRenderTargetTexture===!1&&L.version>0&&J.__version!==L.version){we(J,L,A);return}t.bindTexture(i.TEXTURE_3D,J.__webglTexture,i.TEXTURE0+A)}function W(L,A){let J=n.get(L);if(L.version>0&&J.__version!==L.version){_e(J,L,A);return}t.bindTexture(i.TEXTURE_CUBE_MAP,J.__webglTexture,i.TEXTURE0+A)}let ee={[An]:i.REPEAT,[Yn]:i.CLAMP_TO_EDGE,[za]:i.MIRRORED_REPEAT},Z={[Lt]:i.NEAREST,[cf]:i.NEAREST_MIPMAP_NEAREST,[To]:i.NEAREST_MIPMAP_LINEAR,[Nt]:i.LINEAR,[fl]:i.LINEAR_MIPMAP_NEAREST,[oi]:i.LINEAR_MIPMAP_LINEAR},q={[ff]:i.NEVER,[Dh]:i.ALWAYS,[pf]:i.LESS,[Ih]:i.LEQUAL,[mf]:i.EQUAL,[Lh]:i.GEQUAL,[gf]:i.GREATER,[xf]:i.NOTEQUAL};function fe(L,A){if(A.type===hn&&e.has("OES_texture_float_linear")===!1&&(A.magFilter===Nt||A.magFilter===fl||A.magFilter===To||A.magFilter===oi||A.minFilter===Nt||A.minFilter===fl||A.minFilter===To||A.minFilter===oi)&&nt("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(L,i.TEXTURE_WRAP_S,ee[A.wrapS]),i.texParameteri(L,i.TEXTURE_WRAP_T,ee[A.wrapT]),(L===i.TEXTURE_3D||L===i.TEXTURE_2D_ARRAY)&&i.texParameteri(L,i.TEXTURE_WRAP_R,ee[A.wrapR]),i.texParameteri(L,i.TEXTURE_MAG_FILTER,Z[A.magFilter]),i.texParameteri(L,i.TEXTURE_MIN_FILTER,Z[A.minFilter]),A.compareFunction&&(i.texParameteri(L,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(L,i.TEXTURE_COMPARE_FUNC,q[A.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(A.magFilter===Lt||A.minFilter!==To&&A.minFilter!==oi||A.type===hn&&e.has("OES_texture_float_linear")===!1)return;if(A.anisotropy>1||n.get(A).__currentAnisotropy){let J=e.get("EXT_texture_filter_anisotropic");i.texParameterf(L,J.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(A.anisotropy,s.getMaxAnisotropy())),n.get(A).__currentAnisotropy=A.anisotropy}}}function le(L,A){let J=!1;L.__webglInit===void 0&&(L.__webglInit=!0,A.addEventListener("dispose",E),P(A));let ye=A.source,he=d.get(ye);he===void 0&&(he={},d.set(ye,he));let Se=Q(A);if(Se!==L.__cacheKey){he[Se]===void 0&&(he[Se]={texture:i.createTexture(),usedTimes:0},o.memory.textures++,J=!0),he[Se].usedTimes++;let Re=he[L.__cacheKey];Re!==void 0&&(he[L.__cacheKey].usedTimes--,Re.usedTimes===0&&O(A)),L.__cacheKey=Se,L.__webglTexture=he[Se].texture}return J}function ce(L,A,J){return Math.floor(Math.floor(L/J)/A)}function pe(L,A,J,ye){let Se=L.updateRanges;if(Se.length===0)t.texSubImage2D(i.TEXTURE_2D,0,0,0,A.width,A.height,J,ye,A.data);else{Se.sort((X,ve)=>X.start-ve.start);let Re=0;for(let X=1;X<Se.length;X++){let ve=Se[Re],me=Se[X],Le=ve.start+ve.count,Ie=ce(me.start,A.width,4),Be=ce(ve.start,A.width,4);me.start<=Le+1&&Ie===Be&&ce(me.start+me.count-1,A.width,4)===Ie?ve.count=Math.max(ve.count,me.start+me.count-ve.start):(++Re,Se[Re]=me)}Se.length=Re+1;let z=t.getParameter(i.UNPACK_ROW_LENGTH),te=t.getParameter(i.UNPACK_SKIP_PIXELS),ge=t.getParameter(i.UNPACK_SKIP_ROWS);t.pixelStorei(i.UNPACK_ROW_LENGTH,A.width);for(let X=0,ve=Se.length;X<ve;X++){let me=Se[X],Le=Math.floor(me.start/4),Ie=Math.ceil(me.count/4),Be=Le%A.width,Ze=Math.floor(Le/A.width),st=Ie,Ce=1;t.pixelStorei(i.UNPACK_SKIP_PIXELS,Be),t.pixelStorei(i.UNPACK_SKIP_ROWS,Ze),t.texSubImage2D(i.TEXTURE_2D,0,Be,Ze,st,Ce,J,ye,A.data)}L.clearUpdateRanges(),t.pixelStorei(i.UNPACK_ROW_LENGTH,z),t.pixelStorei(i.UNPACK_SKIP_PIXELS,te),t.pixelStorei(i.UNPACK_SKIP_ROWS,ge)}}function we(L,A,J){let ye=i.TEXTURE_2D;(A.isDataArrayTexture||A.isCompressedArrayTexture)&&(ye=i.TEXTURE_2D_ARRAY),A.isData3DTexture&&(ye=i.TEXTURE_3D);let he=le(L,A),Se=A.source;t.bindTexture(ye,L.__webglTexture,i.TEXTURE0+J);let Re=n.get(Se);if(Se.version!==Re.__version||he===!0){if(t.activeTexture(i.TEXTURE0+J),(typeof ImageBitmap<"u"&&A.image instanceof ImageBitmap)===!1){let Ce=mt.getPrimaries(mt.workingColorSpace),et=A.colorSpace===ci?null:mt.getPrimaries(A.colorSpace),it=A.colorSpace===ci||Ce===et?i.NONE:i.BROWSER_DEFAULT_WEBGL;t.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,A.flipY),t.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,A.premultiplyAlpha),t.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,it)}t.pixelStorei(i.UNPACK_ALIGNMENT,A.unpackAlignment);let te=y(A.image,!1,s.maxTextureSize);te=Ee(A,te);let ge=r.convert(A.format,A.colorSpace),X=r.convert(A.type),ve=w(A.internalFormat,ge,X,A.normalized,A.colorSpace,A.isVideoTexture);fe(ye,A);let me,Le=A.mipmaps,Ie=A.isVideoTexture!==!0,Be=Re.__version===void 0||he===!0,Ze=Se.dataReady,st=_(A,te);if(A.isDepthTexture)ve=g(A.format===li,A.type),Be&&(Ie?t.texStorage2D(i.TEXTURE_2D,1,ve,te.width,te.height):t.texImage2D(i.TEXTURE_2D,0,ve,te.width,te.height,0,ge,X,null));else if(A.isDataTexture)if(Le.length>0){Ie&&Be&&t.texStorage2D(i.TEXTURE_2D,st,ve,Le[0].width,Le[0].height);for(let Ce=0,et=Le.length;Ce<et;Ce++)me=Le[Ce],Ie?Ze&&t.texSubImage2D(i.TEXTURE_2D,Ce,0,0,me.width,me.height,ge,X,me.data):t.texImage2D(i.TEXTURE_2D,Ce,ve,me.width,me.height,0,ge,X,me.data);A.generateMipmaps=!1}else Ie?(Be&&t.texStorage2D(i.TEXTURE_2D,st,ve,te.width,te.height),Ze&&pe(A,te,ge,X)):t.texImage2D(i.TEXTURE_2D,0,ve,te.width,te.height,0,ge,X,te.data);else if(A.isCompressedTexture)if(A.isCompressedArrayTexture){Ie&&Be&&t.texStorage3D(i.TEXTURE_2D_ARRAY,st,ve,Le[0].width,Le[0].height,te.depth);for(let Ce=0,et=Le.length;Ce<et;Ce++)if(me=Le[Ce],A.format!==un)if(ge!==null)if(Ie){if(Ze)if(A.layerUpdates.size>0){let it=Hh(me.width,me.height,A.format,A.type);for(let He of A.layerUpdates){let ut=me.data.subarray(He*it/me.data.BYTES_PER_ELEMENT,(He+1)*it/me.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,Ce,0,0,He,me.width,me.height,1,ge,ut)}}else t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,Ce,0,0,0,me.width,me.height,te.depth,ge,me.data)}else t.compressedTexImage3D(i.TEXTURE_2D_ARRAY,Ce,ve,me.width,me.height,te.depth,0,me.data,0,0);else nt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else Ie?Ze&&t.texSubImage3D(i.TEXTURE_2D_ARRAY,Ce,0,0,0,me.width,me.height,te.depth,ge,X,me.data):t.texImage3D(i.TEXTURE_2D_ARRAY,Ce,ve,me.width,me.height,te.depth,0,ge,X,me.data);A.layerUpdates.size>0&&A.clearLayerUpdates()}else{Ie&&Be&&t.texStorage2D(i.TEXTURE_2D,st,ve,Le[0].width,Le[0].height);for(let Ce=0,et=Le.length;Ce<et;Ce++)me=Le[Ce],A.format!==un?ge!==null?Ie?Ze&&t.compressedTexSubImage2D(i.TEXTURE_2D,Ce,0,0,me.width,me.height,ge,me.data):t.compressedTexImage2D(i.TEXTURE_2D,Ce,ve,me.width,me.height,0,me.data):nt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):Ie?Ze&&t.texSubImage2D(i.TEXTURE_2D,Ce,0,0,me.width,me.height,ge,X,me.data):t.texImage2D(i.TEXTURE_2D,Ce,ve,me.width,me.height,0,ge,X,me.data)}else if(A.isDataArrayTexture)if(Ie){if(Be&&t.texStorage3D(i.TEXTURE_2D_ARRAY,st,ve,te.width,te.height,te.depth),Ze)if(A.layerUpdates.size>0){let Ce=Hh(te.width,te.height,A.format,A.type);for(let et of A.layerUpdates){let it=te.data.subarray(et*Ce/te.data.BYTES_PER_ELEMENT,(et+1)*Ce/te.data.BYTES_PER_ELEMENT);t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,et,te.width,te.height,1,ge,X,it)}A.clearLayerUpdates()}else t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,te.width,te.height,te.depth,ge,X,te.data)}else t.texImage3D(i.TEXTURE_2D_ARRAY,0,ve,te.width,te.height,te.depth,0,ge,X,te.data);else if(A.isData3DTexture)Ie?(Be&&t.texStorage3D(i.TEXTURE_3D,st,ve,te.width,te.height,te.depth),Ze&&t.texSubImage3D(i.TEXTURE_3D,0,0,0,0,te.width,te.height,te.depth,ge,X,te.data)):t.texImage3D(i.TEXTURE_3D,0,ve,te.width,te.height,te.depth,0,ge,X,te.data);else if(A.isFramebufferTexture){if(Be)if(Ie)t.texStorage2D(i.TEXTURE_2D,st,ve,te.width,te.height);else{let Ce=te.width,et=te.height;for(let it=0;it<st;it++)t.texImage2D(i.TEXTURE_2D,it,ve,Ce,et,0,ge,X,null),Ce>>=1,et>>=1}}else if(A.isHTMLTexture){if("texElementImage2D"in i){let Ce=i.canvas;if(Ce.hasAttribute("layoutsubtree")||Ce.setAttribute("layoutsubtree","true"),te.parentNode!==Ce){Ce.appendChild(te),h.add(A),Ce.onpaint=et=>{let it=et.changedElements;for(let He of h)it.includes(He.image)&&(He.needsUpdate=!0)},Ce.requestPaint();return}if(i.texElementImage2D.length===3)i.texElementImage2D(i.TEXTURE_2D,i.RGBA8,te);else{let it=i.RGBA,He=i.RGBA,ut=i.UNSIGNED_BYTE;i.texElementImage2D(i.TEXTURE_2D,0,it,He,ut,te)}i.texParameteri(i.TEXTURE_2D,i.TEXTURE_MIN_FILTER,i.LINEAR),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_S,i.CLAMP_TO_EDGE),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_T,i.CLAMP_TO_EDGE)}}else if(Le.length>0){if(Ie&&Be){let Ce=Ne(Le[0]);t.texStorage2D(i.TEXTURE_2D,st,ve,Ce.width,Ce.height)}for(let Ce=0,et=Le.length;Ce<et;Ce++)me=Le[Ce],Ie?Ze&&t.texSubImage2D(i.TEXTURE_2D,Ce,0,0,ge,X,me):t.texImage2D(i.TEXTURE_2D,Ce,ve,ge,X,me);A.generateMipmaps=!1}else if(Ie){if(Be){let Ce=Ne(te);t.texStorage2D(i.TEXTURE_2D,st,ve,Ce.width,Ce.height)}Ze&&t.texSubImage2D(i.TEXTURE_2D,0,0,0,ge,X,te)}else t.texImage2D(i.TEXTURE_2D,0,ve,ge,X,te);M(A)&&A.mipmapsAutoUpdate===!0&&S(ye),Re.__version=Se.version,A.onUpdate&&A.onUpdate(A)}L.__version=A.version}function _e(L,A,J){if(A.image.length!==6)return;let ye=le(L,A),he=A.source;t.bindTexture(i.TEXTURE_CUBE_MAP,L.__webglTexture,i.TEXTURE0+J);let Se=n.get(he);if(he.version!==Se.__version||ye===!0){t.activeTexture(i.TEXTURE0+J);let Re=mt.getPrimaries(mt.workingColorSpace),z=A.colorSpace===ci?null:mt.getPrimaries(A.colorSpace),te=A.colorSpace===ci||Re===z?i.NONE:i.BROWSER_DEFAULT_WEBGL;t.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,A.flipY),t.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,A.premultiplyAlpha),t.pixelStorei(i.UNPACK_ALIGNMENT,A.unpackAlignment),t.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,te);let ge=A.isCompressedTexture||A.image[0].isCompressedTexture,X=A.image[0]&&A.image[0].isDataTexture,ve=[];for(let He=0;He<6;He++)!ge&&!X?ve[He]=y(A.image[He],!0,s.maxCubemapSize):ve[He]=X?A.image[He].image:A.image[He],ve[He]=Ee(A,ve[He]);let me=ve[0],Le=r.convert(A.format,A.colorSpace),Ie=r.convert(A.type),Be=w(A.internalFormat,Le,Ie,A.normalized,A.colorSpace),Ze=A.isVideoTexture!==!0,st=Se.__version===void 0||ye===!0,Ce=he.dataReady,et=_(A,me);fe(i.TEXTURE_CUBE_MAP,A);let it;if(A.isDepthTexture){if(Be=g(A.format===li,A.type),st)if(Ze)t.texStorage2D(i.TEXTURE_CUBE_MAP,1,Be,me.width,me.height);else for(let He=0;He<6;He++)t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+He,0,Be,me.width,me.height,0,Le,Ie,null)}else if(ge){Ze&&st&&t.texStorage2D(i.TEXTURE_CUBE_MAP,et,Be,me.width,me.height);for(let He=0;He<6;He++){it=ve[He].mipmaps;for(let ut=0;ut<it.length;ut++){let Ut=it[ut];A.format!==un?Le!==null?Ze?Ce&&t.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+He,ut,0,0,Ut.width,Ut.height,Le,Ut.data):t.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+He,ut,Be,Ut.width,Ut.height,0,Ut.data):nt("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Ze?Ce&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+He,ut,0,0,Ut.width,Ut.height,Le,Ie,Ut.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+He,ut,Be,Ut.width,Ut.height,0,Le,Ie,Ut.data)}}}else{if(it=A.mipmaps,Ze&&st){it.length>0&&et++;let He=Ne(ve[0]);t.texStorage2D(i.TEXTURE_CUBE_MAP,et,Be,He.width,He.height)}for(let He=0;He<6;He++)if(X){Ze?Ce&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+He,0,0,0,ve[He].width,ve[He].height,Le,Ie,ve[He].data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+He,0,Be,ve[He].width,ve[He].height,0,Le,Ie,ve[He].data);for(let ut=0;ut<it.length;ut++){let Ln=it[ut].image[He].image;Ze?Ce&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+He,ut+1,0,0,Ln.width,Ln.height,Le,Ie,Ln.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+He,ut+1,Be,Ln.width,Ln.height,0,Le,Ie,Ln.data)}}else{Ze?Ce&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+He,0,0,0,Le,Ie,ve[He]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+He,0,Be,Le,Ie,ve[He]);for(let ut=0;ut<it.length;ut++){let Ut=it[ut];Ze?Ce&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+He,ut+1,0,0,Le,Ie,Ut.image[He]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+He,ut+1,Be,Le,Ie,Ut.image[He])}}}M(A)&&A.mipmapsAutoUpdate===!0&&S(i.TEXTURE_CUBE_MAP),Se.__version=he.version,A.onUpdate&&A.onUpdate(A)}L.__version=A.version}function be(L,A,J,ye,he,Se){let Re=r.convert(J.format,J.colorSpace),z=r.convert(J.type),te=w(J.internalFormat,Re,z,J.normalized,J.colorSpace),ge=n.get(A),X=n.get(J);if(X.__renderTarget=A,!ge.__hasExternalTextures){let ve=Math.max(1,A.width>>Se),me=Math.max(1,A.height>>Se);he===i.TEXTURE_3D||he===i.TEXTURE_2D_ARRAY?t.texImage3D(he,Se,te,ve,me,A.depth,0,Re,z,null):t.texImage2D(he,Se,te,ve,me,0,Re,z,null)}t.bindFramebuffer(i.FRAMEBUFFER,L),se(A)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,ye,he,X.__webglTexture,0,xe(A)):(he===i.TEXTURE_2D||he>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&he<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,ye,he,X.__webglTexture,Se),t.bindFramebuffer(i.FRAMEBUFFER,null)}function Xe(L,A,J){if(i.bindRenderbuffer(i.RENDERBUFFER,L),A.depthBuffer){let ye=A.depthTexture,he=ye&&ye.isDepthTexture?ye.type:null,Se=g(A.stencilBuffer,he),Re=A.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;se(A)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,xe(A),Se,A.width,A.height):J?i.renderbufferStorageMultisample(i.RENDERBUFFER,xe(A),Se,A.width,A.height):i.renderbufferStorage(i.RENDERBUFFER,Se,A.width,A.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,Re,i.RENDERBUFFER,L)}else{let ye=A.textures;for(let he=0;he<ye.length;he++){let Se=ye[he],Re=r.convert(Se.format,Se.colorSpace),z=r.convert(Se.type),te=w(Se.internalFormat,Re,z,Se.normalized,Se.colorSpace);se(A)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,xe(A),te,A.width,A.height):J?i.renderbufferStorageMultisample(i.RENDERBUFFER,xe(A),te,A.width,A.height):i.renderbufferStorage(i.RENDERBUFFER,te,A.width,A.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function de(L,A,J){let ye=A.isWebGLCubeRenderTarget===!0;if(t.bindFramebuffer(i.FRAMEBUFFER,L),!(A.depthTexture&&A.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let he=n.get(A.depthTexture);he.__renderTarget=A;let Se=ye?A.depthTexture.image[0]:A.depthTexture.image;(!he.__webglTexture||Se.width!==A.width||Se.height!==A.height)&&(Se.width=A.width,Se.height=A.height,A.depthTexture.needsUpdate=!0),ye?W(A.depthTexture,0):ue(A.depthTexture,0);let Re=he.__webglTexture,z=xe(A),te=ye?i.TEXTURE_CUBE_MAP_POSITIVE_X+J:i.TEXTURE_2D,ge=A.depthTexture.format===li?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;if(A.depthTexture.format===Oi)se(A)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,ge,te,Re,0,z):i.framebufferTexture2D(i.FRAMEBUFFER,ge,te,Re,0);else if(A.depthTexture.format===li)se(A)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,ge,te,Re,0,z):i.framebufferTexture2D(i.FRAMEBUFFER,ge,te,Re,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function Me(L){let A=n.get(L),J=L.isWebGLCubeRenderTarget===!0;if(A.__boundDepthTexture!==L.depthTexture){let ye=L.depthTexture;if(A.__depthDisposeCallback&&A.__depthDisposeCallback(),ye){let he=()=>{delete A.__boundDepthTexture,delete A.__depthDisposeCallback,ye.removeEventListener("dispose",he)};ye.addEventListener("dispose",he),A.__depthDisposeCallback=he}A.__boundDepthTexture=ye}if(L.depthTexture&&!A.__autoAllocateDepthBuffer)if(J)for(let ye=0;ye<6;ye++)de(A.__webglFramebuffer[ye],L,ye);else L.texture.mipmaps.length>0?de(A.__webglFramebuffer[0],L,0):de(A.__webglFramebuffer,L,0);else if(J){A.__webglDepthbuffer=[];for(let ye=0;ye<6;ye++)if(t.bindFramebuffer(i.FRAMEBUFFER,A.__webglFramebuffer[ye]),A.__webglDepthbuffer[ye]===void 0)A.__webglDepthbuffer[ye]=i.createRenderbuffer(),Xe(A.__webglDepthbuffer[ye],L,!1);else{let he=L.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Se=A.__webglDepthbuffer[ye];i.bindRenderbuffer(i.RENDERBUFFER,Se),i.framebufferRenderbuffer(i.FRAMEBUFFER,he,i.RENDERBUFFER,Se)}}else if(L.texture.mipmaps.length>0?t.bindFramebuffer(i.FRAMEBUFFER,A.__webglFramebuffer[0]):t.bindFramebuffer(i.FRAMEBUFFER,A.__webglFramebuffer),A.__webglDepthbuffer===void 0)A.__webglDepthbuffer=i.createRenderbuffer(),Xe(A.__webglDepthbuffer,L,!1);else{let he=L.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Se=A.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,Se),i.framebufferRenderbuffer(i.FRAMEBUFFER,he,i.RENDERBUFFER,Se)}t.bindFramebuffer(i.FRAMEBUFFER,null)}function Ue(L,A,J){let ye=n.get(L);A!==void 0&&be(ye.__webglFramebuffer,L,L.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),J!==void 0&&Me(L)}function ke(L){let A=L.texture,J=n.get(L),ye=n.get(A);L.addEventListener("dispose",C),P(L);let he=L.textures,Se=L.isWebGLCubeRenderTarget===!0,Re=he.length>1;if(Re||(ye.__webglTexture===void 0&&(ye.__webglTexture=i.createTexture()),ye.__version=A.version,o.memory.textures++),Se){J.__webglFramebuffer=[];for(let z=0;z<6;z++)if(A.mipmaps.length>0){J.__webglFramebuffer[z]=[];for(let te=0;te<A.mipmaps.length;te++)J.__webglFramebuffer[z][te]=i.createFramebuffer()}else J.__webglFramebuffer[z]=i.createFramebuffer()}else{if(A.mipmaps.length>0){J.__webglFramebuffer=[];for(let z=0;z<A.mipmaps.length;z++)J.__webglFramebuffer[z]=i.createFramebuffer()}else J.__webglFramebuffer=i.createFramebuffer();if(Re)for(let z=0,te=he.length;z<te;z++){let ge=n.get(he[z]);ge.__webglTexture===void 0&&(ge.__webglTexture=i.createTexture(),o.memory.textures++)}if(L.samples>0&&se(L)===!1){J.__webglMultisampledFramebuffer=i.createFramebuffer(),J.__webglColorRenderbuffer=[],t.bindFramebuffer(i.FRAMEBUFFER,J.__webglMultisampledFramebuffer);for(let z=0;z<he.length;z++){let te=he[z];J.__webglColorRenderbuffer[z]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,J.__webglColorRenderbuffer[z]);let ge=r.convert(te.format,te.colorSpace),X=r.convert(te.type),ve=w(te.internalFormat,ge,X,te.normalized,te.colorSpace,L.isXRRenderTarget===!0),me=xe(L);i.renderbufferStorageMultisample(i.RENDERBUFFER,me,ve,L.width,L.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+z,i.RENDERBUFFER,J.__webglColorRenderbuffer[z])}i.bindRenderbuffer(i.RENDERBUFFER,null),L.depthBuffer&&(J.__webglDepthRenderbuffer=i.createRenderbuffer(),Xe(J.__webglDepthRenderbuffer,L,!0)),t.bindFramebuffer(i.FRAMEBUFFER,null)}}if(Se){t.bindTexture(i.TEXTURE_CUBE_MAP,ye.__webglTexture),fe(i.TEXTURE_CUBE_MAP,A);for(let z=0;z<6;z++)if(A.mipmaps.length>0)for(let te=0;te<A.mipmaps.length;te++)be(J.__webglFramebuffer[z][te],L,A,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+z,te);else be(J.__webglFramebuffer[z],L,A,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+z,0);M(A)?S(i.TEXTURE_CUBE_MAP):A.mipmaps.length>0&&i.texParameteri(i.TEXTURE_CUBE_MAP,i.TEXTURE_MAX_LEVEL,A.mipmaps.length-1),t.unbindTexture()}else if(Re){for(let z=0,te=he.length;z<te;z++){let ge=he[z],X=n.get(ge),ve=i.TEXTURE_2D;(L.isWebGL3DRenderTarget||L.isWebGLArrayRenderTarget)&&(ve=L.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(ve,X.__webglTexture),fe(ve,ge),be(J.__webglFramebuffer,L,ge,i.COLOR_ATTACHMENT0+z,ve,0),M(ge)&&S(ve)}t.unbindTexture()}else{let z=i.TEXTURE_2D;if((L.isWebGL3DRenderTarget||L.isWebGLArrayRenderTarget)&&(z=L.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(z,ye.__webglTexture),fe(z,A),A.mipmaps.length>0)for(let te=0;te<A.mipmaps.length;te++)be(J.__webglFramebuffer[te],L,A,i.COLOR_ATTACHMENT0,z,te);else be(J.__webglFramebuffer,L,A,i.COLOR_ATTACHMENT0,z,0);M(A)?S(z):A.mipmaps.length>0&&i.texParameteri(z,i.TEXTURE_MAX_LEVEL,A.mipmaps.length-1),t.unbindTexture()}L.depthBuffer&&Me(L)}function Y(L){let A=L.textures;for(let J=0,ye=A.length;J<ye;J++){let he=A[J];if(M(he)&&he.mipmapsAutoUpdate===!0){let Se=b(L),Re=n.get(he).__webglTexture;t.bindTexture(Se,Re),S(Se),t.unbindTexture()}}}let Qe=[];function ze(L){if(L.samples>0){if(se(L)===!1){let A=L.textures,J=L.width,ye=L.height,he=i.COLOR_BUFFER_BIT,Se=L.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Re=n.get(L),z=A.length>1;if(z)for(let ge=0;ge<A.length;ge++)t.bindFramebuffer(i.FRAMEBUFFER,Re.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+ge,i.RENDERBUFFER,null),t.bindFramebuffer(i.FRAMEBUFFER,Re.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+ge,i.TEXTURE_2D,null,0);t.bindFramebuffer(i.READ_FRAMEBUFFER,Re.__webglMultisampledFramebuffer),L.texture.mipmaps.length>0?t.bindFramebuffer(i.DRAW_FRAMEBUFFER,Re.__webglFramebuffer[0]):t.bindFramebuffer(i.DRAW_FRAMEBUFFER,Re.__webglFramebuffer);for(let ge=0;ge<A.length;ge++){if(L.resolveDepthBuffer&&(L.depthBuffer&&(he|=i.DEPTH_BUFFER_BIT),L.stencilBuffer&&L.resolveStencilBuffer&&(he|=i.STENCIL_BUFFER_BIT)),z){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,Re.__webglColorRenderbuffer[ge]);let X=n.get(A[ge]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,X,0)}i.blitFramebuffer(0,0,J,ye,0,0,J,ye,he,i.NEAREST),l===!0&&(Qe.length=0,Qe.push(i.COLOR_ATTACHMENT0+ge),L.depthBuffer&&L.storeMultisampledDepthBuffer===!1&&Qe.push(Se),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,Qe))}if(t.bindFramebuffer(i.READ_FRAMEBUFFER,null),t.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),z)for(let ge=0;ge<A.length;ge++){t.bindFramebuffer(i.FRAMEBUFFER,Re.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+ge,i.RENDERBUFFER,Re.__webglColorRenderbuffer[ge]);let X=n.get(A[ge]).__webglTexture;t.bindFramebuffer(i.FRAMEBUFFER,Re.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+ge,i.TEXTURE_2D,X,0)}t.bindFramebuffer(i.DRAW_FRAMEBUFFER,Re.__webglMultisampledFramebuffer)}else if(L.depthBuffer&&L.storeMultisampledDepthBuffer===!1&&l){let A=L.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[A])}}}function xe(L){return Math.min(s.maxSamples,L.samples)}function se(L){let A=n.get(L);return L.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&A.__useRenderToTexture!==!1}function De(L){let A=o.render.frame;u.get(L)!==A&&(u.set(L,A),L.update())}function Ee(L,A){let J=L.colorSpace,ye=L.format,he=L.type;return L.isCompressedTexture===!0||L.isVideoTexture===!0||J!==Kr&&J!==ci&&(mt.getTransfer(J)===wt?(ye!==un||he!==cn)&&nt("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):at("WebGLTextures: Unsupported texture color space:",J)),A}function Ne(L){return typeof HTMLImageElement<"u"&&L instanceof HTMLImageElement?(c.width=L.naturalWidth||L.width,c.height=L.naturalHeight||L.height):typeof VideoFrame<"u"&&L instanceof VideoFrame?(c.width=L.displayWidth,c.height=L.displayHeight):(c.width=L.width,c.height=L.height),c}this.allocateTextureUnit=$,this.resetTextureUnits=B,this.getTextureUnits=j,this.setTextureUnits=ie,this.setTexture2D=ue,this.setTexture2DArray=k,this.setTexture3D=H,this.setTextureCube=W,this.rebindTextures=Ue,this.setupRenderTarget=ke,this.updateRenderTargetMipmap=Y,this.updateMultisampleRenderTarget=ze,this.setupDepthRenderbuffer=Me,this.setupFrameBufferTexture=be,this.useMultisampledRTT=se,this.dispose=F}function iy(i,e){function t(n,s=ci){let r,o=mt.getTransfer(s);if(n===cn)return i.UNSIGNED_BYTE;if(n===ml)return i.UNSIGNED_SHORT_4_4_4_4;if(n===gl)return i.UNSIGNED_SHORT_5_5_5_1;if(n===Eh)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===Rh)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===Th)return i.BYTE;if(n===Ah)return i.SHORT;if(n===Mr)return i.UNSIGNED_SHORT;if(n===pl)return i.INT;if(n===ai)return i.UNSIGNED_INT;if(n===hn)return i.FLOAT;if(n===Mt)return i.HALF_FLOAT;if(n===Ch)return i.ALPHA;if(n===Ph)return i.RGB;if(n===un)return i.RGBA;if(n===Oi)return i.DEPTH_COMPONENT;if(n===li)return i.DEPTH_STENCIL;if(n===rs)return i.RED;if(n===xl)return i.RED_INTEGER;if(n===os)return i.RG;if(n===vl)return i.RG_INTEGER;if(n===yl)return i.RGBA_INTEGER;if(n===Ao||n===Eo||n===Ro||n===Co)if(o===wt)if(r=e.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===Ao)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===Eo)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===Ro)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===Co)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=e.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===Ao)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===Eo)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===Ro)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===Co)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===_l||n===Ml||n===Sl||n===bl)if(r=e.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===_l)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===Ml)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===Sl)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===bl)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===wl||n===Tl||n===Al||n===El||n===Rl||n===Po||n===Cl)if(r=e.get("WEBGL_compressed_texture_etc"),r!==null){if(n===wl||n===Tl)return o===wt?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===Al)return o===wt?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(n===El)return r.COMPRESSED_R11_EAC;if(n===Rl)return r.COMPRESSED_SIGNED_R11_EAC;if(n===Po)return r.COMPRESSED_RG11_EAC;if(n===Cl)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(n===Pl||n===Il||n===Ll||n===Dl||n===Nl||n===Ul||n===Ol||n===zl||n===Fl||n===Bl||n===kl||n===Gl||n===Vl||n===Hl)if(r=e.get("WEBGL_compressed_texture_astc"),r!==null){if(n===Pl)return o===wt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===Il)return o===wt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===Ll)return o===wt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===Dl)return o===wt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===Nl)return o===wt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===Ul)return o===wt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===Ol)return o===wt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===zl)return o===wt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===Fl)return o===wt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===Bl)return o===wt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===kl)return o===wt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===Gl)return o===wt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===Vl)return o===wt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===Hl)return o===wt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===Wl||n===Xl||n===ql)if(r=e.get("EXT_texture_compression_bptc"),r!==null){if(n===Wl)return o===wt?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===Xl)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===ql)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===Yl||n===Zl||n===Io||n===Kl)if(r=e.get("EXT_texture_compression_rgtc"),r!==null){if(n===Yl)return r.COMPRESSED_RED_RGTC1_EXT;if(n===Zl)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===Io)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===Kl)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===Gi?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:t}}var sy=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,ry=`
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

}`,iu=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let n=new no(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=n}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,n=new vt({vertexShader:sy,fragmentShader:ry,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new Ye(new Sn(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},su=class extends pi{constructor(e,t){super();let n=this,s=null,r=1,o=null,a="local-floor",l=1,c=null,u=null,h=null,f=null,d=null,p=null,v=typeof XRWebGLBinding<"u",m=new iu,x={},y=t.getContextAttributes(),M=null,S=null,b=[],w=[],g=new Fe,_=null,P=null,T=new Kt;T.viewport=new gt;let E=new Kt;E.viewport=new gt;let C=[T,E],U=new al,N=null,F=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(Q){let ue=b[Q];return ue===void 0&&(ue=new lr,b[Q]=ue),ue.getTargetRaySpace()},this.getControllerGrip=function(Q){let ue=b[Q];return ue===void 0&&(ue=new lr,b[Q]=ue),ue.getGripSpace()},this.getHand=function(Q){let ue=b[Q];return ue===void 0&&(ue=new lr,b[Q]=ue),ue.getHandSpace()};function G(Q){let ue=w.indexOf(Q.inputSource);if(ue===-1)return;let k=b[ue];k!==void 0&&(k.update(Q.inputSource,Q.frame,c||o),k.dispatchEvent({type:Q.type,data:Q.inputSource}))}function O(){s.removeEventListener("select",G),s.removeEventListener("selectstart",G),s.removeEventListener("selectend",G),s.removeEventListener("squeeze",G),s.removeEventListener("squeezestart",G),s.removeEventListener("squeezeend",G),s.removeEventListener("end",O),s.removeEventListener("inputsourceschange",K);for(let Q=0;Q<b.length;Q++){let ue=w[Q];ue!==null&&(w[Q]=null,b[Q].disconnect(ue))}N=null,F=null,m.reset();for(let Q in x)delete x[Q];if(e.setRenderTarget(M),d=null,f=null,h=null,s=null,S=null,$.stop(),n.isPresenting=!1,e.setPixelRatio(_),e.setSize(g.width,g.height,!1),P!==null){let Q=P.camera;Q.fov=P.fov,Q.zoom=P.zoom,Q.updateProjectionMatrix(),P=null}n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(Q){r=Q,n.isPresenting===!0&&nt("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(Q){a=Q,n.isPresenting===!0&&nt("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||o},this.setReferenceSpace=function(Q){c=Q},this.getBaseLayer=function(){return f!==null?f:d},this.getBinding=function(){return h===null&&v&&(h=new XRWebGLBinding(s,t)),h},this.getFrame=function(){return p},this.getSession=function(){return s},this.setSession=async function(Q){if(s=Q,s!==null){if(M=e.getRenderTarget(),s.addEventListener("select",G),s.addEventListener("selectstart",G),s.addEventListener("selectend",G),s.addEventListener("squeeze",G),s.addEventListener("squeezestart",G),s.addEventListener("squeezeend",G),s.addEventListener("end",O),s.addEventListener("inputsourceschange",K),y.xrCompatible!==!0&&await t.makeXRCompatible(),_=e.getPixelRatio(),e.getSize(g),v&&"createProjectionLayer"in XRWebGLBinding.prototype){let k=null,H=null,W=null;y.depth&&(W=y.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,k=y.stencil?li:Oi,H=y.stencil?Gi:ai);let ee={colorFormat:t.RGBA8,depthFormat:W,scaleFactor:r};h=this.getBinding(),f=h.createProjectionLayer(ee),s.updateRenderState({layers:[f]}),e.setPixelRatio(1),e.setSize(f.textureWidth,f.textureHeight,!1),S=new Tt(f.textureWidth,f.textureHeight,{format:un,type:cn,depthTexture:new ri(f.textureWidth,f.textureHeight,H,void 0,void 0,void 0,void 0,void 0,void 0,k),stencilBuffer:y.stencil,colorSpace:e.outputColorSpace,samples:y.antialias?4:0,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1,storeMultisampledDepthBuffer:f.ignoreDepthValues===!1,storeMultisampledStencilBuffer:f.ignoreDepthValues===!1})}else{let k={antialias:y.antialias,alpha:!0,depth:y.depth,stencil:y.stencil,framebufferScaleFactor:r};d=new XRWebGLLayer(s,t,k),s.updateRenderState({baseLayer:d}),e.setPixelRatio(1),e.setSize(d.framebufferWidth,d.framebufferHeight,!1),S=new Tt(d.framebufferWidth,d.framebufferHeight,{format:un,type:cn,colorSpace:e.outputColorSpace,stencilBuffer:y.stencil,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1,storeMultisampledDepthBuffer:d.ignoreDepthValues===!1,storeMultisampledStencilBuffer:d.ignoreDepthValues===!1})}S.isXRRenderTarget=!0,this.setFoveation(l),c=null,o=await s.requestReferenceSpace(a),$.setContext(s),$.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return m.getDepthTexture()};function K(Q){for(let ue=0;ue<Q.removed.length;ue++){let k=Q.removed[ue],H=w.indexOf(k);H>=0&&(w[H]=null,b[H].disconnect(k))}for(let ue=0;ue<Q.added.length;ue++){let k=Q.added[ue],H=w.indexOf(k);if(H===-1){for(let ee=0;ee<b.length;ee++)if(ee>=w.length){w.push(k),H=ee;break}else if(w[ee]===null){w[ee]=k,H=ee;break}if(H===-1)break}let W=b[H];W&&W.connect(k)}}function I(Q,ue){ue===null?Q.matrixWorld.copy(Q.matrix):Q.matrixWorld.multiplyMatrices(ue.matrixWorld,Q.matrix),Q.matrixWorldInverse.copy(Q.matrixWorld).invert()}this.updateCamera=function(Q){if(s===null)return;let ue=Q.near,k=Q.far;m.texture!==null&&(m.depthNear>0&&(ue=m.depthNear),m.depthFar>0&&(k=m.depthFar)),U.near=E.near=T.near=ue,U.far=E.far=T.far=k,(N!==U.near||F!==U.far)&&(s.updateRenderState({depthNear:U.near,depthFar:U.far}),N=U.near,F=U.far),U.layers.mask=Q.layers.mask|6,T.layers.mask=U.layers.mask&-5,E.layers.mask=U.layers.mask&-3;let H=Q.parent,W=U.cameras;I(U,H);for(let ee=0;ee<W.length;ee++)I(W[ee],H);U.projectionMatrix.copy(T.projectionMatrix),U.projectionMatrixInverse.copy(T.projectionMatrixInverse),P===null&&Q.isPerspectiveCamera&&(P={camera:Q,fov:Q.fov,zoom:Q.zoom}),B(Q,U,H)};function B(Q,ue,k){k===null?Q.matrix.copy(ue.matrixWorld):(Q.matrix.copy(k.matrixWorld),Q.matrix.invert(),Q.matrix.multiply(ue.matrixWorld)),Q.matrix.decompose(Q.position,Q.quaternion,Q.scale),Q.updateMatrixWorld(!0),Q.projectionMatrix.copy(ue.projectionMatrix),Q.projectionMatrixInverse.copy(ue.projectionMatrixInverse),Q.isPerspectiveCamera&&(Q.fov=ys*2*Math.atan(1/Q.projectionMatrix.elements[5]),Q.zoom=1)}this.getCamera=function(){return U},this.getFoveation=function(){if(!(f===null&&d===null))return l},this.setFoveation=function(Q){l=Q,f!==null&&(f.fixedFoveation=Q),d!==null&&d.fixedFoveation!==void 0&&(d.fixedFoveation=Q)},this.hasDepthSensing=function(){return m.texture!==null},this.getDepthSensingMesh=function(){return m.getMesh(U)},this.getCameraTexture=function(Q){return x[Q]};let j=null;function ie(Q,ue){if(u=ue.getViewerPose(c||o),p=ue,u!==null){let k=u.views;d!==null&&(e.setRenderTargetFramebuffer(S,d.framebuffer),e.setRenderTarget(S));let H=!1;k.length!==U.cameras.length&&(U.cameras.length=0,H=!0);for(let q=0;q<k.length;q++){let fe=k[q],le=null;if(d!==null)le=d.getViewport(fe);else{let pe=h.getViewSubImage(f,fe);le=pe.viewport,q===0&&(e.setRenderTargetTextures(S,pe.colorTexture,pe.depthStencilTexture),e.setRenderTarget(S))}let ce=C[q];ce===void 0&&(ce=new Kt,ce.layers.enable(q),ce.viewport=new gt,C[q]=ce),ce.matrix.fromArray(fe.transform.matrix),ce.matrix.decompose(ce.position,ce.quaternion,ce.scale),ce.projectionMatrix.fromArray(fe.projectionMatrix),ce.projectionMatrixInverse.copy(ce.projectionMatrix).invert(),ce.viewport.set(le.x,le.y,le.width,le.height),q===0&&(U.matrix.copy(ce.matrix),U.matrix.decompose(U.position,U.quaternion,U.scale)),H===!0&&U.cameras.push(ce)}let W=s.enabledFeatures;if(W&&W.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&v){h=n.getBinding();let q=h.getDepthInformation(k[0]);q&&q.isValid&&q.texture&&m.init(q,s.renderState)}if(W&&W.includes("camera-access")&&v){e.state.unbindTexture(),h=n.getBinding();for(let q=0;q<k.length;q++){let fe=k[q].camera;if(fe){let le=x[fe];le||(le=new no,x[fe]=le);let ce=h.getCameraImage(fe);le.sourceTexture=ce}}}}for(let k=0;k<b.length;k++){let H=w[k],W=b[k];H!==null&&W!==void 0&&W.update(H,ue,c||o)}j&&j(Q,ue),ue.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:ue}),p=null}let $=new Kf;$.setAnimationLoop(ie),this.setAnimationLoop=function(Q){j=Q},this.dispose=function(){}}},oy=new tt,r0=new lt;r0.set(-1,0,0,0,1,0,0,0,1);function ay(i,e){function t(m,x){m.matrixAutoUpdate===!0&&m.updateMatrix(),x.value.copy(m.matrix)}function n(m,x){x.color.getRGB(m.fogColor.value,kh(i)),x.isFog?(m.fogNear.value=x.near,m.fogFar.value=x.far):x.isFogExp2&&(m.fogDensity.value=x.density)}function s(m,x,y,M,S){x.isNodeMaterial?x.uniformsNeedUpdate=!1:x.isMeshBasicMaterial?r(m,x):x.isMeshLambertMaterial?(r(m,x),x.envMap&&(m.envMapIntensity.value=x.envMapIntensity)):x.isMeshToonMaterial?(r(m,x),h(m,x)):x.isMeshPhongMaterial?(r(m,x),u(m,x),x.envMap&&(m.envMapIntensity.value=x.envMapIntensity)):x.isMeshStandardMaterial?(r(m,x),f(m,x),x.isMeshPhysicalMaterial&&d(m,x,S)):x.isMeshMatcapMaterial?(r(m,x),p(m,x)):x.isMeshDepthMaterial?r(m,x):x.isMeshDistanceMaterial?(r(m,x),v(m,x)):x.isMeshNormalMaterial?r(m,x):x.isLineBasicMaterial?(o(m,x),x.isLineDashedMaterial&&a(m,x)):x.isPointsMaterial?l(m,x,y,M):x.isSpriteMaterial?c(m,x):x.isShadowMaterial?(m.color.value.copy(x.color),m.opacity.value=x.opacity):x.isShaderMaterial&&(x.uniformsNeedUpdate=!1)}function r(m,x){m.opacity.value=x.opacity,x.color&&m.diffuse.value.copy(x.color),x.emissive&&m.emissive.value.copy(x.emissive).multiplyScalar(x.emissiveIntensity),x.map&&(m.map.value=x.map,t(x.map,m.mapTransform)),x.alphaMap&&(m.alphaMap.value=x.alphaMap,t(x.alphaMap,m.alphaMapTransform)),x.bumpMap&&(m.bumpMap.value=x.bumpMap,t(x.bumpMap,m.bumpMapTransform),m.bumpScale.value=x.bumpScale,x.side===jt&&(m.bumpScale.value*=-1)),x.normalMap&&(m.normalMap.value=x.normalMap,t(x.normalMap,m.normalMapTransform),m.normalScale.value.copy(x.normalScale),x.side===jt&&m.normalScale.value.negate()),x.displacementMap&&(m.displacementMap.value=x.displacementMap,t(x.displacementMap,m.displacementMapTransform),m.displacementScale.value=x.displacementScale,m.displacementBias.value=x.displacementBias),x.emissiveMap&&(m.emissiveMap.value=x.emissiveMap,t(x.emissiveMap,m.emissiveMapTransform)),x.specularMap&&(m.specularMap.value=x.specularMap,t(x.specularMap,m.specularMapTransform)),x.alphaTest>0&&(m.alphaTest.value=x.alphaTest);let y=e.get(x),M=y.envMap,S=y.envMapRotation;M&&(m.envMap.value=M,m.envMapRotation.value.setFromMatrix4(oy.makeRotationFromEuler(S)).transpose(),M.isCubeTexture&&M.isRenderTargetTexture===!1&&m.envMapRotation.value.premultiply(r0),m.reflectivity.value=x.reflectivity,m.ior.value=x.ior,m.refractionRatio.value=x.refractionRatio),x.lightMap&&(m.lightMap.value=x.lightMap,m.lightMapIntensity.value=x.lightMapIntensity,t(x.lightMap,m.lightMapTransform)),x.aoMap&&(m.aoMap.value=x.aoMap,m.aoMapIntensity.value=x.aoMapIntensity,t(x.aoMap,m.aoMapTransform))}function o(m,x){m.diffuse.value.copy(x.color),m.opacity.value=x.opacity,x.map&&(m.map.value=x.map,t(x.map,m.mapTransform))}function a(m,x){m.dashSize.value=x.dashSize,m.totalSize.value=x.dashSize+x.gapSize,m.scale.value=x.scale}function l(m,x,y,M){m.diffuse.value.copy(x.color),m.opacity.value=x.opacity,m.size.value=x.size*y,m.scale.value=M*.5,x.map&&(m.map.value=x.map,t(x.map,m.uvTransform)),x.alphaMap&&(m.alphaMap.value=x.alphaMap,t(x.alphaMap,m.alphaMapTransform)),x.alphaTest>0&&(m.alphaTest.value=x.alphaTest)}function c(m,x){m.diffuse.value.copy(x.color),m.opacity.value=x.opacity,m.rotation.value=x.rotation,x.map&&(m.map.value=x.map,t(x.map,m.mapTransform)),x.alphaMap&&(m.alphaMap.value=x.alphaMap,t(x.alphaMap,m.alphaMapTransform)),x.alphaTest>0&&(m.alphaTest.value=x.alphaTest)}function u(m,x){m.specular.value.copy(x.specular),m.shininess.value=Math.max(x.shininess,1e-4)}function h(m,x){x.gradientMap&&(m.gradientMap.value=x.gradientMap)}function f(m,x){m.metalness.value=x.metalness,x.metalnessMap&&(m.metalnessMap.value=x.metalnessMap,t(x.metalnessMap,m.metalnessMapTransform)),m.roughness.value=x.roughness,x.roughnessMap&&(m.roughnessMap.value=x.roughnessMap,t(x.roughnessMap,m.roughnessMapTransform)),x.envMap&&(m.envMapIntensity.value=x.envMapIntensity)}function d(m,x,y){m.ior.value=x.ior,x.diffuseRoughness>0&&(m.diffuseRoughness.value=x.diffuseRoughness,x.diffuseRoughnessMap&&(m.diffuseRoughnessMap.value=x.diffuseRoughnessMap,t(x.diffuseRoughnessMap,m.diffuseRoughnessMapTransform))),x.sheen>0&&(m.sheenColor.value.copy(x.sheenColor).multiplyScalar(x.sheen),m.sheenRoughness.value=x.sheenRoughness,x.sheenColorMap&&(m.sheenColorMap.value=x.sheenColorMap,t(x.sheenColorMap,m.sheenColorMapTransform)),x.sheenRoughnessMap&&(m.sheenRoughnessMap.value=x.sheenRoughnessMap,t(x.sheenRoughnessMap,m.sheenRoughnessMapTransform))),x.clearcoat>0&&(m.clearcoat.value=x.clearcoat,m.clearcoatRoughness.value=x.clearcoatRoughness,x.clearcoatMap&&(m.clearcoatMap.value=x.clearcoatMap,t(x.clearcoatMap,m.clearcoatMapTransform)),x.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=x.clearcoatRoughnessMap,t(x.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),x.clearcoatNormalMap&&(m.clearcoatNormalMap.value=x.clearcoatNormalMap,t(x.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(x.clearcoatNormalScale),x.side===jt&&m.clearcoatNormalScale.value.negate())),x.dispersion>0&&(m.dispersion.value=x.dispersion),x.retroreflectivity>0&&(m.retroreflectivity.value=x.retroreflectivity),x.iridescence>0&&(m.iridescence.value=x.iridescence,m.iridescenceIOR.value=x.iridescenceIOR,m.iridescenceThicknessMinimum.value=x.iridescenceThicknessMinimum,m.iridescenceThicknessMaximum.value=x.iridescenceThicknessMaximum,x.iridescenceMap&&(m.iridescenceMap.value=x.iridescenceMap,t(x.iridescenceMap,m.iridescenceMapTransform)),x.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=x.iridescenceThicknessMap,t(x.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),x.transmission>0&&(m.transmission.value=x.transmission,m.transmissionSamplerMap.value=y.texture,m.transmissionSamplerSize.value.set(y.width,y.height),x.transmissionMap&&(m.transmissionMap.value=x.transmissionMap,t(x.transmissionMap,m.transmissionMapTransform)),m.thickness.value=x.thickness,x.thicknessMap&&(m.thicknessMap.value=x.thicknessMap,t(x.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=x.attenuationDistance,m.attenuationColor.value.copy(x.attenuationColor)),x.anisotropy>0&&(m.anisotropyVector.value.set(x.anisotropy*Math.cos(x.anisotropyRotation),x.anisotropy*Math.sin(x.anisotropyRotation)),x.anisotropyMap&&(m.anisotropyMap.value=x.anisotropyMap,t(x.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=x.specularIntensity,m.specularColor.value.copy(x.specularColor),x.specularColorMap&&(m.specularColorMap.value=x.specularColorMap,t(x.specularColorMap,m.specularColorMapTransform)),x.specularIntensityMap&&(m.specularIntensityMap.value=x.specularIntensityMap,t(x.specularIntensityMap,m.specularIntensityMapTransform))}function p(m,x){x.matcap&&(m.matcap.value=x.matcap)}function v(m,x){let y=e.get(x).light;m.referencePosition.value.setFromMatrixPosition(y.matrixWorld),m.nearDistance.value=y.shadow.camera.near,m.farDistance.value=y.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function ly(i,e,t,n){let s={},r={};function o(y,M){let S=M.program;n.uniformBlockBinding(y,S,s[y.id])}function a(y,M){let S=s[y.id];S===void 0&&(p(y),S=l(y),s[y.id]=S,y.addEventListener("dispose",m));let b=M.program;n.updateUBOMapping(y,b);let w=e.render.frame;r[y.id]!==w&&(c(y),r[y.id]=w)}function l(y){let M=i.createBuffer(),S=y.__size,b=y.usage;return i.bindBuffer(i.UNIFORM_BUFFER,M),i.bufferData(i.UNIFORM_BUFFER,S,b),i.bindBuffer(i.UNIFORM_BUFFER,null),M}function c(y){let M=s[y.id],S=y.uniforms,b=y.__cache;i.bindBuffer(i.UNIFORM_BUFFER,M);for(let w=0,g=S.length;w<g;w++){let _=S[w];if(Array.isArray(_))for(let P=0,T=_.length;P<T;P++)u(_[P],w,P,b);else u(_,w,0,b)}i.bindBuffer(i.UNIFORM_BUFFER,null)}function u(y,M,S,b){if(f(y,M,S,b)===!0){let w=y.__offset,g=y.value;if(Array.isArray(g)){let _=0;for(let P=0;P<g.length;P++){let T=g[P],E=v(T,!0);h(T,y.__data,_),_+=E.storage/Float32Array.BYTES_PER_ELEMENT}}else h(g,y.__data,0);i.bufferSubData(i.UNIFORM_BUFFER,w,y.__data)}}function h(y,M,S){typeof y=="number"||typeof y=="boolean"?M[S]=y:y.isMatrix3?(M[S]=y.elements[0],M[S+1]=y.elements[1],M[S+2]=y.elements[2],M[S+3]=0,M[S+4]=y.elements[3],M[S+5]=y.elements[4],M[S+6]=y.elements[5],M[S+7]=0,M[S+8]=y.elements[6],M[S+9]=y.elements[7],M[S+10]=y.elements[8],M[S+11]=0):ArrayBuffer.isView(y)?M.set(y.subarray(0,M.length-S),S):y.toArray(M,S)}function f(y,M,S,b){let w=y.value,g=M+"_"+S;if(Array.isArray(w)){b[g]===void 0&&(b[g]=[]);let _=b[g],P=!1;for(let T=0;T<w.length;T++)d(w[T],_,T)===!0&&(P=!0);return P}return d(w,b,g)}function d(y,M,S){if(M[S]===void 0)return typeof y=="number"||typeof y=="boolean"?M[S]=y:ArrayBuffer.isView(y)?M[S]=y.slice():M[S]=y.clone(),!0;{let b=M[S];if(typeof y=="number"||typeof y=="boolean"){if(b!==y)return M[S]=y,!0}else{if(ArrayBuffer.isView(y))return!0;if(b.equals(y)===!1)return b.copy(y),!0}}return!1}function p(y){let M=y.uniforms,S=0,b=16;for(let g=0,_=M.length;g<_;g++){let P=Array.isArray(M[g])?M[g]:[M[g]];for(let T=0,E=P.length;T<E;T++){let C=P[T],U=Array.isArray(C.value)?C.value:[C.value],N=Array.isArray(M[g])||Array.isArray(C.value),F=S;for(let O=0,K=U.length;O<K;O++){let I=U[O],B=v(I,N),j=S%b,ie=j%B.boundary,$=j+ie;S+=ie,$!==0&&b-$<B.storage&&(S+=b-$),O===0&&(F=S),S+=B.storage}let G=C.type==="int"?Int32Array:C.type==="uint"?Uint32Array:Float32Array;C.__data=new G((S-F)/Float32Array.BYTES_PER_ELEMENT),C.__offset=F}}let w=S%b;return w>0&&(S+=b-w),y.__size=S,y.__cache={},this}function v(y,M){let S={boundary:0,storage:0};return typeof y=="number"||typeof y=="boolean"?(S.boundary=4,S.storage=4):y.isVector2?(S.boundary=8,S.storage=8):y.isVector3||y.isColor?(S.boundary=16,S.storage=12):y.isVector4?(S.boundary=16,S.storage=16):y.isMatrix3?(S.boundary=16,S.storage=48):y.isMatrix4?(S.boundary=16,S.storage=64):y.isTexture?nt("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(y)?(S.boundary=16,S.storage=y.byteLength):nt("WebGLRenderer: Unsupported uniform value type.",y),M===!0&&(S.boundary=16,S.storage=Math.ceil(S.storage/16)*16),S}function m(y){let M=y.target;M.removeEventListener("dispose",m),i.deleteBuffer(s[M.id]),delete s[M.id],delete r[M.id]}function x(){for(let y in s)i.deleteBuffer(s[y]);s={},r={}}return{bind:o,update:a,dispose:x}}var cy=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),yi=null;function hy(){return yi===null&&(yi=new Dn(cy,16,16,os,Mt),yi.name="DFG_LUT",yi.minFilter=Nt,yi.magFilter=Nt,yi.wrapS=Yn,yi.wrapT=Yn,yi.generateMipmaps=!1,yi.needsUpdate=!0),yi}var Ql=class{constructor(e={}){let{canvas:t=yf(),context:n=null,depth:s=!0,stencil:r=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:u="default",failIfMajorPerformanceCaveat:h=!1,reversedDepthBuffer:f=!1,outputBufferType:d=cn}=e;this.isWebGLRenderer=!0;let p;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");p=n.getContextAttributes().alpha}else p=o;let v=d,m=new Set([yl,vl,xl]),x=new Set([cn,ai,Mr,Gi,ml,gl]),y=new Uint32Array(4),M=new Int32Array(4),S={textures:[],min:[],max:[],resolution:[]},b=null,w=null,g=[],_=[],P=null;this.domElement=t,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=vi,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let T=this,E=!1,C=null,U=null,N=null,F=null;this._outputColorSpace=Gt;let G=0,O=0,K=null,I=-1,B=null,j=new gt,ie=new gt,$=null,Q=new Pe(0),ue=0,k=t.width,H=t.height,W=1,ee=null,Z=null,q=new gt(0,0,k,H),fe=new gt(0,0,k,H),le=!1,ce=new es,pe=new Ga,we=!1,_e=!1,be=new tt,Xe=new D,de=new gt,Me={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},Ue=!1;function ke(){return K===null?W:1}let Y=n;function Qe(R,V){return t.getContext(R,V)}let ze,xe,se,De,Ee,Ne,L,A,J,ye,he,Se,Re,z,te,ge,X,ve,me,Le,Ie,Be,Ze;try{let R={alpha:!0,depth:s,stencil:r,antialias:a,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:u,failIfMajorPerformanceCaveat:h};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${"187"}`),t.addEventListener("webglcontextlost",et,!1),t.addEventListener("webglcontextrestored",it,!1),t.addEventListener("webglcontextcreationerror",He,!1),Y===null){let V="webgl2";if(Y=Qe(V,R),Y===null)throw Qe(V)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}st()}catch(R){throw t.removeEventListener("webglcontextlost",et,!1),t.removeEventListener("webglcontextrestored",it,!1),t.removeEventListener("webglcontextcreationerror",He,!1),at("WebGLRenderer: "+R.message),R}function st(){ze=new Mv(Y),ze.init(),Ie=new iy(Y,ze),xe=new hv(Y,ze,e,Ie),se=new ty(Y,ze),xe.reversedDepthBuffer&&f&&se.buffers.depth.setReversed(!0),U=Y.createFramebuffer(),N=Y.createFramebuffer(),F=Y.createFramebuffer(),De=new wv(Y),Ee=new G2,Ne=new ny(Y,ze,se,Ee,xe,Ie,De),L=new _v(T),A=new Ag(Y),Be=new lv(Y,A),J=new Sv(Y,A,De,Be),ye=new Av(Y,J,A,Be,De),ve=new Tv(Y,xe,Ne),te=new uv(Ee),he=new k2(T,L,ze,xe,Be,te),Se=new ay(T,Ee),Re=new H2,z=new K2(ze),X=new av(T,L,se,ye,p,l),ge=new ey(T,ye,xe),Ze=new ly(Y,De,xe,se),me=new cv(Y,ze,De),Le=new bv(Y,ze,De),De.programs=he.programs,T.capabilities=xe,T.extensions=ze,T.properties=Ee,T.renderLists=Re,T.shadowMap=ge,T.state=se,T.info=De}v!==cn&&(P=new Rv(v,t.width,t.height,a,s,r));let Ce=new su(T,Y);this.xr=Ce,this.getContext=function(){return Y},this.getContextAttributes=function(){return Y.getContextAttributes()},this.forceContextLoss=function(){let R=ze.get("WEBGL_lose_context");R&&R.loseContext()},this.forceContextRestore=function(){let R=ze.get("WEBGL_lose_context");R&&R.restoreContext()},this.getPixelRatio=function(){return W},this.setPixelRatio=function(R){R!==void 0&&(W=R,this.setSize(k,H,!1))},this.getSize=function(R){return R.set(k,H)},this.setSize=function(R,V,re=!0){if(Ce.isPresenting){nt("WebGLRenderer: Can't change size while VR device is presenting.");return}k=R,H=V,t.width=Math.floor(R*W),t.height=Math.floor(V*W),re===!0&&(t.style.width=R+"px",t.style.height=V+"px"),P!==null&&P.setSize(t.width,t.height),this.setViewport(0,0,R,V)},this.getDrawingBufferSize=function(R){return R.set(k*W,H*W).floor()},this.setDrawingBufferSize=function(R,V,re){k=R,H=V,W=re,t.width=Math.floor(R*re),t.height=Math.floor(V*re),this.setViewport(0,0,R,V)},this.setEffects=function(R){if(v===cn){at("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(R){for(let V=0;V<R.length;V++)if(R[V].isOutputPass===!0){nt("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}P.setEffects(R||[])},this.getCurrentViewport=function(R){return R.copy(j)},this.getViewport=function(R){return R.copy(q)},this.setViewport=function(R,V,re,ne){R.isVector4?q.set(R.x,R.y,R.z,R.w):q.set(R,V,re,ne),se.viewport(j.copy(q).multiplyScalar(ke()).round())},this.getScissor=function(R){return R.copy(fe)},this.setScissor=function(R,V,re,ne){R.isVector4?fe.set(R.x,R.y,R.z,R.w):fe.set(R,V,re,ne),se.scissor(ie.copy(fe).multiplyScalar(ke()).round())},this.getScissorTest=function(){return le},this.setScissorTest=function(R){se.setScissorTest(le=R)},this.setOpaqueSort=function(R){ee=R},this.setTransparentSort=function(R){Z=R},this.getClearColor=function(R){return R.copy(X.getClearColor())},this.setClearColor=function(){X.setClearColor(...arguments)},this.getClearAlpha=function(){return X.getClearAlpha()},this.setClearAlpha=function(){X.setClearAlpha(...arguments)},this.clear=function(R=!0,V=!0,re=!0){let ne=0;if(R){let oe=!1;if(K!==null){let Ae=K.texture.format;oe=m.has(Ae)}if(oe){let Ae=K.texture.type,Ge=x.has(Ae),Oe=X.getClearColor(),Ve=X.getClearAlpha(),Je=Oe.r,rt=Oe.g,ht=Oe.b;Ge?(y[0]=Je,y[1]=rt,y[2]=ht,y[3]=Ve,Y.clearBufferuiv(Y.COLOR,0,y)):(M[0]=Je,M[1]=rt,M[2]=ht,M[3]=Ve,Y.clearBufferiv(Y.COLOR,0,M))}else ne|=Y.COLOR_BUFFER_BIT}V&&(ne|=Y.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),re&&(ne|=Y.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),ne!==0&&Y.clear(ne)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(R){R.setRenderer(this),C=R},this.dispose=function(){t.removeEventListener("webglcontextlost",et,!1),t.removeEventListener("webglcontextrestored",it,!1),t.removeEventListener("webglcontextcreationerror",He,!1),X.dispose(),Re.dispose(),z.dispose(),Ne.dispose(),Ee.dispose(),L.dispose(),ye.dispose(),J.dispose(),Be.dispose(),Ze.dispose(),he.dispose(),Ce.dispose(),Ce.removeEventListener("sessionstart",fn),Ce.removeEventListener("sessionend",Wi),di.stop()};function et(R){R.preventDefault(),Uh("WebGLRenderer: Context Lost."),E=!0}function it(){Uh("WebGLRenderer: Context Restored."),E=!1;let R=De.autoReset,V=ge.enabled,re=ge.autoUpdate,ne=ge.needsUpdate,oe=ge.type;st(),De.autoReset=R,ge.enabled=V,ge.autoUpdate=re,ge.needsUpdate=ne,ge.type=oe}function He(R){at("WebGLRenderer: A WebGL context could not be created. Reason: ",R.statusMessage)}function ut(R){let V=R.target;V.removeEventListener("dispose",ut),Ut(V)}function Ut(R){Ln(R),Ee.remove(R)}function Ln(R){let V=Ee.get(R).programs;V!==void 0&&(V.forEach(function(re){he.releaseProgram(re)}),R.isShaderMaterial&&he.releaseShaderCache(R))}this.renderBufferDirect=function(R,V,re,ne,oe,Ae){V===null&&(V=Me);let Ge=oe.isMesh&&oe.matrixWorld.determinantAffine()<0,Oe=Dt(R,V,re,ne,oe);se.setMaterial(ne,Ge);let Ve=re.index,Je=1;if(ne.wireframe===!0){if(Ve=J.getWireframeAttribute(re),Ve===void 0)return;Je=2}let rt=re.drawRange,ht=re.attributes.position,Ke=rt.start*Je,dt=(rt.start+rt.count)*Je;Ae!==null&&(Ke=Math.max(Ke,Ae.start*Je),dt=Math.min(dt,(Ae.start+Ae.count)*Je)),Ve!==null?(Ke=Math.max(Ke,0),dt=Math.min(dt,Ve.count)):ht!=null&&(Ke=Math.max(Ke,0),dt=Math.min(dt,ht.count));let Bt=dt-Ke;if(Bt<0||Bt===1/0)return;Be.setup(oe,ne,Oe,re,Ve);let Pt,Et=me;if(Ve!==null&&(Pt=A.get(Ve),Et=Le,Et.setIndex(Pt)),oe.isMesh)ne.wireframe===!0?(se.setLineWidth(ne.wireframeLinewidth*ke()),Et.setMode(Y.LINES)):Et.setMode(Y.TRIANGLES);else if(oe.isLine){let Zt=ne.linewidth;Zt===void 0&&(Zt=1),se.setLineWidth(Zt*ke()),oe.isLineSegments?Et.setMode(Y.LINES):oe.isLineLoop?Et.setMode(Y.LINE_LOOP):Et.setMode(Y.LINE_STRIP)}else oe.isPoints?Et.setMode(Y.POINTS):oe.isSprite&&Et.setMode(Y.TRIANGLES);if(oe.isBatchedMesh)if(ze.get("WEBGL_multi_draw"))Et.renderMultiDraw(oe._multiDrawStarts,oe._multiDrawCounts,oe._multiDrawCount);else{let Zt=oe._multiDrawStarts,je=oe._multiDrawCounts,nn=oe._multiDrawCount,yt=Ve?A.get(Ve).bytesPerElement:1,fs=Ee.get(ne).currentProgram.getUniforms();for(let vn=0;vn<nn;vn++)fs.setValue(Y,"_gl_DrawID",vn),Et.render(Zt[vn]/yt,je[vn])}else if(oe.isInstancedMesh)Et.renderInstances(Ke,Bt,oe.count);else if(re.isInstancedBufferGeometry){let Zt=re._maxInstanceCount!==void 0?re._maxInstanceCount:1/0,je=Math.min(re.instanceCount,Zt);Et.renderInstances(Ke,Bt,je)}else Et.render(Ke,Bt)};function ei(R,V,re,ne){C!==null&&R.isNodeMaterial&&C.setObject(ne,R),we===!0&&te.setState(R,re,!1),R.transparent===!0&&R.side===an&&R.forceSinglePass===!1?(R.side=jt,R.needsUpdate=!0,qi(R,V,ne),R.side=xi,R.needsUpdate=!0,qi(R,V,ne),R.side=an):qi(R,V,ne)}this.compile=function(R,V,re=null){re===null&&(re=R),C!==null&&C.renderStart(R,V,re),w=z.get(re),w.init(V),_.push(w),re.traverseVisible(function(oe){oe.isLight&&oe.layers.test(V.layers)&&(w.pushLight(oe),oe.castShadow&&w.pushShadow(oe))}),R!==re&&R.traverseVisible(function(oe){oe.isLight&&oe.layers.test(V.layers)&&(w.pushLight(oe),oe.castShadow&&w.pushShadow(oe))}),w.setupLights(),C!==null&&C.updateLights(w.state.lightsArray),_e=this.localClippingEnabled,we=te.init(this.clippingPlanes,_e),we===!0&&te.setGlobalState(this.clippingPlanes,V),C!==null&&ge.render(w.state.shadowsArray,re,V);let ne=new Set;return R.traverse(function(oe){if(!(oe.isMesh||oe.isPoints||oe.isLine||oe.isSprite))return;let Ae=oe.material;if(Ae)if(Array.isArray(Ae))for(let Ge=0;Ge<Ae.length;Ge++){let Oe=Ae[Ge];ei(Oe,re,V,oe),ne.add(Oe)}else ei(Ae,re,V,oe),ne.add(Ae)}),w=_.pop(),C!==null&&C.renderEnd(),ne},this.compileAsync=function(R,V,re=null){let ne=this.compile(R,V,re);return new Promise(oe=>{function Ae(){if(ne.forEach(function(Ge){let Ve=Ee.get(Ge).currentProgram;(Ve===void 0||Ve.isReady())&&ne.delete(Ge)}),ne.size===0){oe(R);return}setTimeout(Ae,10)}ze.get("KHR_parallel_shader_compile")!==null?Ae():setTimeout(Ae,10)})};let ui=null;function qt(R){ui&&ui(R)}function fn(){di.stop()}function Wi(){di.start()}let di=new Kf;di.setAnimationLoop(qt),typeof self<"u"&&di.setContext(self),this.setAnimationLoop=function(R){ui=R,Ce.setAnimationLoop(R),R===null?di.stop():di.start()},Ce.addEventListener("sessionstart",fn),Ce.addEventListener("sessionend",Wi),this.render=function(R,V){if(V!==void 0&&V.isCamera!==!0){at("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(E===!0)return;C!==null&&C.renderStart(R,V);let re=Ce.enabled===!0&&Ce.isPresenting===!0,ne=P!==null&&(K===null||re)&&P.begin(T,K);if(R.matrixWorldAutoUpdate===!0&&R.updateMatrixWorld(),V.parent===null&&V.matrixWorldAutoUpdate===!0&&V.updateMatrixWorld(),Ce.enabled===!0&&Ce.isPresenting===!0&&(P===null||P.isCompositing()===!1)&&(Ce.cameraAutoUpdate===!0&&Ce.updateCamera(V),V=Ce.getCamera()),R.isScene===!0&&R.onBeforeRender(T,R,V,K),w=z.get(R,_.length),w.init(V),w.state.textureUnits=Ne.getTextureUnits(),_.push(w),be.multiplyMatrices(V.projectionMatrix,V.matrixWorldInverse),V.isArrayCamera?pe.setFromArrayCamera(V):ce.setFromProjectionMatrix(be,Zn,V.reversedDepth),_e=this.localClippingEnabled,we=te.init(this.clippingPlanes,_e),b=Re.get(R,g.length),b.init(),g.push(b),this.info.render.frame++,Ce.enabled===!0&&Ce.isPresenting===!0){let Ge=T.xr.getDepthSensingMesh();Ge!==null&&Fs(Ge,V,-1/0,T.sortObjects)}Fs(R,V,0,T.sortObjects),b.finish(),C!==null&&C.updateLights(w.state.lightsArray),T.sortObjects===!0&&b.sort(ee,Z),Ue=Ce.enabled===!1||Ce.isPresenting===!1||Ce.hasDepthSensing()===!1,Ue&&X.addToRenderList(b,R),this.info.autoReset===!0&&this.info.reset(),we===!0&&te.beginShadows();let oe=w.state.shadowsArray;if(ge.render(oe,R,V),we===!0&&te.endShadows(),(ne&&P.hasRenderPass())===!1){let Ge=b.opaque,Oe=b.transmissive;if(w.setupLights(),V.isArrayCamera){let Ve=V.cameras;if(Oe.length>0)for(let Je=0,rt=Ve.length;Je<rt;Je++){let ht=Ve[Je];ia(Ge,Oe,R,ht)}Ue&&X.render(R);for(let Je=0,rt=Ve.length;Je<rt;Je++){let ht=Ve[Je];Nr(b,R,ht,ht.viewport)}}else Oe.length>0&&ia(Ge,Oe,R,V),Ue&&X.render(R),Nr(b,R,V)}K!==null&&O===0&&(Ne.updateMultisampleRenderTarget(K),Ne.updateRenderTargetMipmap(K)),ne&&P.end(T),R.isScene===!0&&R.onAfterRender(T,R,V),Be.resetDefaultState(),I=-1,B=null,_.pop(),_.length>0?(w=_[_.length-1],Ne.setTextureUnits(w.state.textureUnits),we===!0&&te.setGlobalState(T.clippingPlanes,w.state.camera)):w=null,g.pop(),g.length>0?b=g[g.length-1]:b=null,C!==null&&C.renderEnd()};function Fs(R,V,re,ne){if(R.visible===!1)return;if(R.layers.test(V.layers)){if(R.isGroup)re=R.renderOrder;else if(R.isLOD)R.autoUpdate===!0&&R.update(V);else if(R.isLight)w.pushLight(R),R.castShadow&&w.pushShadow(R);else if(R.isSprite){let Ge=V.isArrayCamera?pe:ce;if(!R.frustumCulled||R.intersectsFrustum(Ge)){ne&&de.setFromMatrixPosition(R.matrixWorld).applyMatrix4(be);let Oe=ye.update(R),Ve=R.material;Ve.visible&&b.push(R,Oe,Ve,re,de.z,null,V)}}else if(R.isMesh||R.isLine||R.isPoints){let Ge=V.isArrayCamera?pe:ce;if(!R.frustumCulled||R.intersectsFrustum(Ge)){let Oe=ye.update(R),Ve=R.material;if(ne&&(R.boundingSphere!==void 0?(R.boundingSphere===null&&R.computeBoundingSphere(),de.copy(R.boundingSphere.center)):(Oe.boundingSphere===null&&Oe.computeBoundingSphere(),de.copy(Oe.boundingSphere.center)),de.applyMatrix4(R.matrixWorld).applyMatrix4(be)),Array.isArray(Ve)){let Je=Oe.groups;for(let rt=0,ht=Je.length;rt<ht;rt++){let Ke=Je[rt],dt=Ve[Ke.materialIndex];dt&&dt.visible&&b.push(R,Oe,dt,re,de.z,Ke,V)}}else Ve.visible&&b.push(R,Oe,Ve,re,de.z,null,V)}}}let Ae=R.children;for(let Ge=0,Oe=Ae.length;Ge<Oe;Ge++)Fs(Ae[Ge],V,re,ne)}function Nr(R,V,re,ne){let{opaque:oe,transmissive:Ae,transparent:Ge}=R;w.setupLightsView(re),we===!0&&te.setGlobalState(T.clippingPlanes,re),ne&&se.viewport(j.copy(ne)),oe.length>0&&Xi(oe,V,re),Ae.length>0&&Xi(Ae,V,re),Ge.length>0&&Xi(Ge,V,re),se.buffers.depth.setTest(!0),se.buffers.depth.setMask(!0),se.buffers.color.setMask(!0),se.setPolygonOffset(!1)}function ia(R,V,re,ne){if((re.isScene===!0?re.overrideMaterial:null)!==null)return;if(w.state.transmissionRenderTarget[ne.id]===void 0){let Ke=ze.has("EXT_color_buffer_half_float")||ze.has("EXT_color_buffer_float");w.state.transmissionRenderTarget[ne.id]=new Tt(1,1,{generateMipmaps:!0,type:Ke?Mt:cn,minFilter:oi,samples:Math.max(4,xe.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:mt.workingColorSpace})}let Ae=w.state.transmissionRenderTarget[ne.id],Ge=ne.viewport||j;Ae.setSize(Ge.z*T.transmissionResolutionScale,Ge.w*T.transmissionResolutionScale);let Oe=T.getRenderTarget(),Ve=T.getActiveCubeFace(),Je=T.getActiveMipmapLevel();T.setRenderTarget(Ae),T.getClearColor(Q),ue=T.getClearAlpha(),ue<1&&T.setClearColor(16777215,.5),T.clear(),Ue&&X.render(re);let rt=T.toneMapping;T.toneMapping=vi;let ht=ne.viewport;if(ne.viewport!==void 0&&(ne.viewport=void 0),w.setupLightsView(ne),we===!0&&te.setGlobalState(T.clippingPlanes,ne),Xi(R,re,ne),Ne.updateMultisampleRenderTarget(Ae),Ne.updateRenderTargetMipmap(Ae),ze.has("WEBGL_multisampled_render_to_texture")===!1){let Ke=!1;for(let dt=0,Bt=V.length;dt<Bt;dt++){let Pt=V[dt],{object:Et,geometry:Zt,material:je,group:nn}=Pt;if(je.side===an&&Et.layers.test(ne.layers)){let yt=je.side;je.side=jt,je.needsUpdate=!0,ds(Et,re,ne,Zt,je,nn),je.side=yt,je.needsUpdate=!0,Ke=!0}}Ke===!0&&(Ne.updateMultisampleRenderTarget(Ae),Ne.updateRenderTargetMipmap(Ae))}T.setRenderTarget(Oe,Ve,Je),T.setClearColor(Q,ue),ht!==void 0&&(ne.viewport=ht),T.toneMapping=rt}function Xi(R,V,re){let ne=V.isScene===!0?V.overrideMaterial:null;for(let oe=0,Ae=R.length;oe<Ae;oe++){let Ge=R[oe],{object:Oe,geometry:Ve,group:Je}=Ge,rt=Ge.material;rt.allowOverride===!0&&ne!==null&&(rt=ne),Oe.layers.test(re.layers)&&ds(Oe,V,re,Ve,rt,Je)}}function ds(R,V,re,ne,oe,Ae){C!==null&&oe.isNodeMaterial&&C.setObject(R,oe),R.onBeforeRender(T,V,re,ne,oe,Ae),R.modelViewMatrix.multiplyMatrices(re.matrixWorldInverse,R.matrixWorld),R.normalMatrix.getNormalMatrix(R.modelViewMatrix),oe.onBeforeRender(T,V,re,ne,R,Ae),oe.transparent===!0&&oe.side===an&&oe.forceSinglePass===!1?(oe.side=jt,oe.needsUpdate=!0,T.renderBufferDirect(re,V,ne,oe,R,Ae),oe.side=xi,oe.needsUpdate=!0,T.renderBufferDirect(re,V,ne,oe,R,Ae),oe.side=an):T.renderBufferDirect(re,V,ne,oe,R,Ae),R.onAfterRender(T,V,re,ne,oe,Ae)}function Ur(R){let V=0;for(let re of R)re.texture!==null&&V++;return V}function qi(R,V,re){V.isScene!==!0&&(V=Me);let ne=Ee.get(R),oe=w.state.lights,Ae=w.state.shadowsArray,Ge=oe.state.version,Oe=he.getParameters(R,oe.state,Ae,V,re,w.state.lightProbeGridArray),Ve=he.getProgramCacheKey(Oe),Je=ne.programs;ne.environment=R.isMeshStandardMaterial||R.isMeshLambertMaterial||R.isMeshPhongMaterial?V.environment:null,ne.fog=V.fog;let rt=R.isMeshStandardMaterial||R.isMeshLambertMaterial&&!R.envMap||R.isMeshPhongMaterial&&!R.envMap;ne.envMap=L.get(R.envMap||ne.environment,rt),ne.envMapRotation=ne.environment!==null&&R.envMap===null?V.environmentRotation:R.envMapRotation,Je===void 0&&(R.addEventListener("dispose",ut),Je=new Map,ne.programs=Je,ne.programVariants=new Map);let ht=Je.get(Ve);if(ht!==void 0){if(ne.currentProgram===ht&&ne.lightsStateVersion===Ge)return Gs(R,Oe),ht}else Oe.uniforms=he.getUniforms(R),C!==null&&R.isNodeMaterial&&C.build(R,re,Oe),R.onBeforeCompile(Oe,T),ht=he.acquireProgram(Oe,Ve),Je.set(Ve,ht),ne.uniforms=Oe.uniforms;let Ke=ne.uniforms;return(!R.isShaderMaterial&&!R.isRawShaderMaterial||R.clipping===!0)&&(Ke.clippingPlanes=te.uniform),Gs(R,Oe),ne.needsLights=ae(R),ne.lightsStateVersion=Ge,ne.needsLights&&(Ke.ambientLightColor.value=oe.state.ambient,Ke.lightProbe.value=oe.state.probe,Ke.sunLights.value=oe.state.sun,Ke.sunLightShadows.value=oe.state.sunShadow,Ke.directionalLights.value=oe.state.directional,Ke.directionalLightShadows.value=oe.state.directionalShadow,Ke.spotLights.value=oe.state.spot,Ke.spotLightShadows.value=oe.state.spotShadow,Ke.rectAreaLights.value=oe.state.rectArea,Ke.ltc_1.value=oe.state.rectAreaLTC1,Ke.ltc_2.value=oe.state.rectAreaLTC2,Ke.pointLights.value=oe.state.point,Ke.pointLightShadows.value=oe.state.pointShadow,Ke.hemisphereLights.value=oe.state.hemi,Ke.sunShadowMatrix.value=oe.state.sunShadowMatrix,Ke.sunShadowCascade.value=oe.state.sunShadowCascade,Ke.directionalShadowMatrix.value=oe.state.directionalShadowMatrix,Ke.spotLightMatrix.value=oe.state.spotLightMatrix,Ke.spotLightMap.value=oe.state.spotLightMap,Ke.pointShadowMatrix.value=oe.state.pointShadowMatrix),ne.numLightProbeGrids=Ur(w.state.lightProbeGridArray),ne.currentProgram=ht,ne.uniformsList=null,ht}function Bs(R,V,re,ne,oe){let Ae=Ee.get(R),Ge=Ae.currentProgram.id+","+ne+","+oe,Oe=Ae.programVariants.get(Ge);return Oe===void 0?(Oe=qi(R,V,re),Ae.programVariants.set(Ge,Oe)):(Ae.currentProgram=Oe,Ae.uniformsList=null,Ae.outputColorSpace=ne,Ae.toneMapping=oe),Oe}function ks(R){if(R.uniformsList===null){let V=R.currentProgram.getUniforms();R.uniformsList=br.seqWithValue(V.seq,R.uniforms)}return R.uniformsList}function Gs(R,V){let re=Ee.get(R);re.outputColorSpace=V.outputColorSpace,re.batching=V.batching,re.batchingColor=V.batchingColor,re.instancing=V.instancing,re.instancingColor=V.instancingColor,re.instancingMorph=V.instancingMorph,re.skinning=V.skinning,re.morphTargets=V.morphTargets,re.morphNormals=V.morphNormals,re.morphColors=V.morphColors,re.morphTargetsCount=V.morphTargetsCount,re.numClippingPlanes=V.numClippingPlanes,re.numIntersection=V.numClipIntersection,re.vertexAlphas=V.vertexAlphas,re.vertexTangents=V.vertexTangents,re.toneMapping=V.toneMapping}function Dt(R,V,re,ne,oe){V.isScene!==!0&&(V=Me),Ne.resetTextureUnits();let Ae=V.fog,Ge=ne.isMeshStandardMaterial||ne.isMeshLambertMaterial||ne.isMeshPhongMaterial?V.environment:null,Oe=K===null?T.outputColorSpace:K.isXRRenderTarget===!0?K.texture.colorSpace:mt.workingColorSpace,Ve=ne.isMeshStandardMaterial||ne.isMeshLambertMaterial&&!ne.envMap||ne.isMeshPhongMaterial&&!ne.envMap,Je=L.get(ne.envMap||Ge,Ve),rt=ne.vertexColors===!0&&!!re.attributes.color&&re.attributes.color.itemSize===4,ht=!!re.attributes.tangent&&(!!ne.normalMap||ne.anisotropy>0),Ke=!!re.morphAttributes.position,dt=!!re.morphAttributes.normal,Bt=!!re.morphAttributes.color,Pt=vi;ne.toneMapped&&(K===null||K.isXRRenderTarget===!0)&&(Pt=T.toneMapping);let Et=re.morphAttributes.position||re.morphAttributes.normal||re.morphAttributes.color,Zt=Et!==void 0?Et.length:0,je=Ee.get(ne),nn=w.state.lights;if(we===!0&&(_e===!0||R!==B)){let kt=R===B&&ne.id===I;te.setState(ne,R,kt)}let yt=!1,fs=!1;ne.version===je.__version?je.needsLights&&je.lightsStateVersion!==nn.state.version||oe.isBatchedMesh&&je.batching===!1||!oe.isBatchedMesh&&je.batching===!0||oe.isBatchedMesh&&je.batchingColor===!0&&oe._colorsTexture===null||oe.isBatchedMesh&&je.batchingColor===!1&&oe._colorsTexture!==null||oe.isInstancedMesh&&je.instancing===!1||!oe.isInstancedMesh&&je.instancing===!0||oe.isSkinnedMesh&&je.skinning===!1||!oe.isSkinnedMesh&&je.skinning===!0||oe.isInstancedMesh&&je.instancingColor===!0&&oe.instanceColor===null||oe.isInstancedMesh&&je.instancingColor===!1&&oe.instanceColor!==null||oe.isInstancedMesh&&je.instancingMorph===!0&&oe.morphTexture===null||oe.isInstancedMesh&&je.instancingMorph===!1&&oe.morphTexture!==null||je.envMap!==Je||ne.fog===!0&&je.fog!==Ae||je.numClippingPlanes!==void 0&&(je.numClippingPlanes!==te.numPlanes||je.numIntersection!==te.numIntersection)||je.vertexAlphas!==rt||je.vertexTangents!==ht||je.morphTargets!==Ke||je.morphNormals!==dt||je.morphColors!==Bt||je.morphTargetsCount!==Zt||je.numLightProbeGrids!==Ur(w.state.lightProbeGridArray)?yt=!0:(je.outputColorSpace!==Oe||je.toneMapping!==Pt)&&(fs=!0):(yt=!0,je.__version=ne.version);let vn=je.currentProgram;(yt===!0||fs===!0)&&(vn=fs===!0?Bs(ne,V,oe,Oe,Pt):qi(ne,V,oe),C&&ne.isNodeMaterial&&C.onUpdateProgram(ne,vn,je));let ra=!1,Yi=!1,ps=!1,bt=vn.getUniforms(),pn=je.uniforms;if(se.useProgram(vn.program)&&(ra=!0,Yi=!0,ps=!0),ne.id!==I&&(I=ne.id,Yi=!0),ra||B!==R){se.buffers.depth.getReversed()&&R.reversedDepth!==!0&&(R._reversedDepth=!0,R.updateProjectionMatrix()),bt.setValue(Y,"projectionMatrix",R.projectionMatrix),bt.setValue(Y,"viewMatrix",R.matrixWorldInverse);let sn=bt.map.cameraPosition;sn!==void 0&&sn.setValue(Y,Xe.setFromMatrixPosition(R.matrixWorld)),xe.logarithmicDepthBuffer&&bt.setValue(Y,"logDepthBufFC",2/(Math.log(R.far+1)/Math.LN2)),(ne.isMeshPhongMaterial||ne.isMeshToonMaterial||ne.isMeshLambertMaterial||ne.isMeshBasicMaterial||ne.isMeshStandardMaterial||ne.isShaderMaterial)&&bt.setValue(Y,"isOrthographic",R.isOrthographicCamera===!0),B!==R&&(B=R,Yi=!0,ps=!0)}if(je.needsLights&&(nn.state.sunShadowMap.length>0&&bt.setValue(Y,"sunShadowMap",nn.state.sunShadowMap,Ne),nn.state.directionalShadowMap.length>0&&bt.setValue(Y,"directionalShadowMap",nn.state.directionalShadowMap,Ne),nn.state.spotShadowMap.length>0&&bt.setValue(Y,"spotShadowMap",nn.state.spotShadowMap,Ne),nn.state.pointShadowMap.length>0&&bt.setValue(Y,"pointShadowMap",nn.state.pointShadowMap,Ne)),oe.isSkinnedMesh){bt.setOptional(Y,oe,"bindMatrix"),bt.setOptional(Y,oe,"bindMatrixInverse");let kt=oe.skeleton;kt&&(kt.boneTexture===null&&kt.computeBoneTexture(),bt.setValue(Y,"boneTexture",kt.boneTexture,Ne))}oe.isBatchedMesh&&(bt.setOptional(Y,oe,"batchingTexture"),bt.setValue(Y,"batchingTexture",oe._matricesTexture,Ne),bt.setOptional(Y,oe,"batchingIdTexture"),bt.setValue(Y,"batchingIdTexture",oe._indirectTexture,Ne),bt.setOptional(Y,oe,"batchingColorTexture"),oe._colorsTexture!==null&&bt.setValue(Y,"batchingColorTexture",oe._colorsTexture,Ne));let ti=re.morphAttributes;if((ti.position!==void 0||ti.normal!==void 0||ti.color!==void 0)&&ve.update(oe,re,vn),(Yi||je.receiveShadow!==oe.receiveShadow)&&(je.receiveShadow=oe.receiveShadow,bt.setValue(Y,"receiveShadow",oe.receiveShadow)),(ne.isMeshStandardMaterial||ne.isMeshLambertMaterial||ne.isMeshPhongMaterial)&&ne.envMap===null&&V.environment!==null&&(pn.envMapIntensity.value=V.environmentIntensity),pn.dfgLUT!==void 0&&(pn.dfgLUT.value=hy()),Yi){if(bt.setValue(Y,"toneMappingExposure",T.toneMappingExposure),je.needsLights&&sa(pn,ps),Ae&&ne.fog===!0&&Se.refreshFogUniforms(pn,Ae),Se.refreshMaterialUniforms(pn,ne,W,H,w.state.transmissionRenderTarget[R.id]),je.needsLights&&je.numLightProbeGrids>0){let kt=S,sn=0;for(let Ri of w.state.lightProbeGridArray)Ri.texture!==null&&(kt.textures[sn]=Ri.texture,kt.min[sn]=Ri.boundingBox.min,kt.max[sn]=Ri.boundingBox.max,kt.resolution[sn]=Ri.resolution,sn++);for(let Ri in kt)kt[Ri].length=sn;pn.probesSH.value=kt.textures,pn.probesMin.value=kt.min,pn.probesMax.value=kt.max,pn.probesResolution.value=kt.resolution}br.upload(Y,ks(je),pn,Ne)}if(ne.isShaderMaterial&&ne.uniformsNeedUpdate===!0&&(br.upload(Y,ks(je),pn,Ne),ne.uniformsNeedUpdate=!1),ne.isSpriteMaterial&&bt.setValue(Y,"center",oe.center),bt.setValue(Y,"modelViewMatrix",oe.modelViewMatrix),bt.setValue(Y,"normalMatrix",oe.normalMatrix),bt.setValue(Y,"modelMatrix",oe.matrixWorld),ne.uniformsGroups!==void 0){let kt=ne.uniformsGroups;for(let sn=0,Ri=kt.length;sn<Ri;sn++){let rd=kt[sn];Ze.update(rd,vn),Ze.bind(rd,vn)}}return vn}function sa(R,V){R.ambientLightColor.needsUpdate=V,R.lightProbe.needsUpdate=V,R.sunLights.needsUpdate=V,R.sunLightShadows.needsUpdate=V,R.directionalLights.needsUpdate=V,R.directionalLightShadows.needsUpdate=V,R.pointLights.needsUpdate=V,R.pointLightShadows.needsUpdate=V,R.spotLights.needsUpdate=V,R.spotLightShadows.needsUpdate=V,R.rectAreaLights.needsUpdate=V,R.hemisphereLights.needsUpdate=V}function ae(R){return R.isMeshLambertMaterial||R.isMeshToonMaterial||R.isMeshPhongMaterial||R.isMeshStandardMaterial||R.isShadowMaterial||R.isShaderMaterial&&R.lights===!0}this.getActiveCubeFace=function(){return G},this.getActiveMipmapLevel=function(){return O},this.getRenderTarget=function(){return K},this.setRenderTargetTextures=function(R,V,re){let ne=Ee.get(R);ne.__autoAllocateDepthBuffer=R.resolveDepthBuffer===!1,ne.__autoAllocateDepthBuffer===!1&&(ne.__useRenderToTexture=!1),Ee.get(R.texture).__webglTexture=V,Ee.get(R.depthTexture).__webglTexture=ne.__autoAllocateDepthBuffer?void 0:re,ne.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(R,V){let re=Ee.get(R);re.__webglFramebuffer=V,re.__useDefaultFramebuffer=V===void 0},this.setRenderTarget=function(R,V=0,re=0){K=R,G=V,O=re;let ne=null,oe=!1,Ae=!1;if(R){let Oe=Ee.get(R);if(Oe.__useDefaultFramebuffer!==void 0){se.bindFramebuffer(Y.FRAMEBUFFER,Oe.__webglFramebuffer),j.copy(R.viewport),ie.copy(R.scissor),$=R.scissorTest,se.viewport(j),se.scissor(ie),se.setScissorTest($),I=-1;return}else if(Oe.__webglFramebuffer===void 0)Ne.setupRenderTarget(R);else if(Oe.__hasExternalTextures)Ne.rebindTextures(R,Ee.get(R.texture).__webglTexture,Ee.get(R.depthTexture).__webglTexture);else if(R.depthBuffer){let rt=R.depthTexture;if(Oe.__boundDepthTexture!==rt){if(rt!==null&&Ee.has(rt)&&(R.width!==rt.image.width||R.height!==rt.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");Ne.setupDepthRenderbuffer(R)}}let Ve=R.texture;(Ve.isData3DTexture||Ve.isDataArrayTexture||Ve.isCompressedArrayTexture)&&(Ae=!0);let Je=Ee.get(R).__webglFramebuffer;R.isWebGLCubeRenderTarget?(Array.isArray(Je[V])?ne=Je[V][re]:ne=Je[V],oe=!0):R.samples>0&&Ne.useMultisampledRTT(R)===!1?ne=Ee.get(R).__webglMultisampledFramebuffer:Array.isArray(Je)?ne=Je[re]:ne=Je,j.copy(R.viewport),ie.copy(R.scissor),$=R.scissorTest}else j.copy(q).multiplyScalar(W).floor(),ie.copy(fe).multiplyScalar(W).floor(),$=le;if(re!==0&&(ne=U),se.bindFramebuffer(Y.FRAMEBUFFER,ne)&&se.drawBuffers(R,ne),se.viewport(j),se.scissor(ie),se.setScissorTest($),oe){let Oe=Ee.get(R.texture);Y.framebufferTexture2D(Y.FRAMEBUFFER,Y.COLOR_ATTACHMENT0,Y.TEXTURE_CUBE_MAP_POSITIVE_X+V,Oe.__webglTexture,re)}else if(Ae){let Oe=V;for(let Ve=0;Ve<R.textures.length;Ve++){let Je=Ee.get(R.textures[Ve]);Y.framebufferTextureLayer(Y.FRAMEBUFFER,Y.COLOR_ATTACHMENT0+Ve,Je.__webglTexture,re,Oe)}}else if(R!==null&&re!==0){let Oe=Ee.get(R.texture);Y.framebufferTexture2D(Y.FRAMEBUFFER,Y.COLOR_ATTACHMENT0,Y.TEXTURE_2D,Oe.__webglTexture,re)}I=-1};function Te(R){let V=Ee.get(R);return(V.__readFormat!==R.format||V.__readType!==R.type)&&(V.__readFormat=R.format,V.__readType=R.type,V.__formatReadable=xe.textureFormatReadable(R.format),V.__typeReadable=xe.textureTypeReadable(R.type)),V}this.readRenderTargetPixels=function(R,V,re,ne,oe,Ae,Ge,Oe=0){if(!(R&&R.isWebGLRenderTarget)){at("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Ve=Ee.get(R).__webglFramebuffer;if(R.isWebGLCubeRenderTarget&&Ge!==void 0&&(Ve=Ve[Ge],Array.isArray(Ve)&&(Ve=Ve[0])),Ve){se.bindFramebuffer(Y.FRAMEBUFFER,Ve);try{let Je=R.textures[Oe],rt=Je.format,ht=Je.type;R.textures.length>1&&Y.readBuffer(Y.COLOR_ATTACHMENT0+Oe);let Ke=Te(Je);if(Ke.__formatReadable===!1){at("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(Ke.__typeReadable===!1){at("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}V>=0&&V<=R.width-ne&&re>=0&&re<=R.height-oe&&Y.readPixels(V,re,ne,oe,Ie.convert(rt),Ie.convert(ht),Ae)}finally{let Je=K!==null?Ee.get(K).__webglFramebuffer:null;se.bindFramebuffer(Y.FRAMEBUFFER,Je)}}},this.readRenderTargetPixelsAsync=async function(R,V,re,ne,oe,Ae,Ge,Oe=0){if(!(R&&R.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Ve=Ee.get(R).__webglFramebuffer;if(R.isWebGLCubeRenderTarget&&Ge!==void 0&&(Ve=Ve[Ge],Array.isArray(Ve)&&(Ve=Ve[0])),Ve)if(V>=0&&V<=R.width-ne&&re>=0&&re<=R.height-oe){se.bindFramebuffer(Y.FRAMEBUFFER,Ve);let Je=R.textures[Oe],rt=Je.format,ht=Je.type;R.textures.length>1&&Y.readBuffer(Y.COLOR_ATTACHMENT0+Oe);let Ke=Te(Je);if(Ke.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(Ke.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let dt=Y.createBuffer();Y.bindBuffer(Y.PIXEL_PACK_BUFFER,dt),Y.bufferData(Y.PIXEL_PACK_BUFFER,Ae.byteLength,Y.STREAM_READ),Y.readPixels(V,re,ne,oe,Ie.convert(rt),Ie.convert(ht),0),Y.bindBuffer(Y.PIXEL_PACK_BUFFER,null);let Bt=K!==null?Ee.get(K).__webglFramebuffer:null;se.bindFramebuffer(Y.FRAMEBUFFER,Bt);let Pt=Y.fenceSync(Y.SYNC_GPU_COMMANDS_COMPLETE,0);return Y.flush(),await Mf(Y,Pt,4),Y.bindBuffer(Y.PIXEL_PACK_BUFFER,dt),Y.getBufferSubData(Y.PIXEL_PACK_BUFFER,0,Ae),Y.bindBuffer(Y.PIXEL_PACK_BUFFER,null),Y.deleteBuffer(dt),Y.deleteSync(Pt),Ae}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(R,V=null,re=0){let ne=Math.pow(2,-re),oe=Math.floor(R.image.width*ne),Ae=Math.floor(R.image.height*ne),Ge=V!==null?V.x:0,Oe=V!==null?V.y:0;Ne.setTexture2D(R,0),Y.copyTexSubImage2D(Y.TEXTURE_2D,re,0,0,Ge,Oe,oe,Ae),se.unbindTexture()},this.copyTextureToTexture=function(R,V,re=null,ne=null,oe=0,Ae=0){let Ge,Oe,Ve,Je,rt,ht,Ke,dt,Bt,Pt=R.isCompressedTexture?R.mipmaps[Ae]:R.image;if(re!==null)Ge=re.max.x-re.min.x,Oe=re.max.y-re.min.y,Ve=re.isBox3?re.max.z-re.min.z:1,Je=re.min.x,rt=re.min.y,ht=re.isBox3?re.min.z:0;else{let bt=Math.pow(2,-oe);Ge=Math.floor(Pt.width*bt),Oe=Math.floor(Pt.height*bt),R.isDataArrayTexture?Ve=Pt.depth:R.isData3DTexture?Ve=Math.floor(Pt.depth*bt):Ve=1,Je=0,rt=0,ht=0}ne!==null?(Ke=ne.x,dt=ne.y,Bt=ne.z):(Ke=0,dt=0,Bt=0);let Et=Ie.convert(V.format),Zt=Ie.convert(V.type),je;V.isData3DTexture?(Ne.setTexture3D(V,0),je=Y.TEXTURE_3D):V.isDataArrayTexture||V.isCompressedArrayTexture?(Ne.setTexture2DArray(V,0),je=Y.TEXTURE_2D_ARRAY):(Ne.setTexture2D(V,0),je=Y.TEXTURE_2D),se.activeTexture(Y.TEXTURE0),se.pixelStorei(Y.UNPACK_FLIP_Y_WEBGL,V.flipY),se.pixelStorei(Y.UNPACK_PREMULTIPLY_ALPHA_WEBGL,V.premultiplyAlpha),se.pixelStorei(Y.UNPACK_ALIGNMENT,V.unpackAlignment);let nn=se.getParameter(Y.UNPACK_ROW_LENGTH),yt=se.getParameter(Y.UNPACK_IMAGE_HEIGHT),fs=se.getParameter(Y.UNPACK_SKIP_PIXELS),vn=se.getParameter(Y.UNPACK_SKIP_ROWS),ra=se.getParameter(Y.UNPACK_SKIP_IMAGES);se.pixelStorei(Y.UNPACK_ROW_LENGTH,Pt.width),se.pixelStorei(Y.UNPACK_IMAGE_HEIGHT,Pt.height),se.pixelStorei(Y.UNPACK_SKIP_PIXELS,Je),se.pixelStorei(Y.UNPACK_SKIP_ROWS,rt),se.pixelStorei(Y.UNPACK_SKIP_IMAGES,ht);let Yi=R.isDataArrayTexture||R.isData3DTexture,ps=V.isDataArrayTexture||V.isData3DTexture;if(R.isDepthTexture){let bt=Ee.get(R),pn=Ee.get(V),ti=Ee.get(bt.__renderTarget),kt=Ee.get(pn.__renderTarget);se.bindFramebuffer(Y.READ_FRAMEBUFFER,ti.__webglFramebuffer),se.bindFramebuffer(Y.DRAW_FRAMEBUFFER,kt.__webglFramebuffer);for(let sn=0;sn<Ve;sn++)Yi&&(Y.framebufferTextureLayer(Y.READ_FRAMEBUFFER,Y.COLOR_ATTACHMENT0,Ee.get(R).__webglTexture,oe,ht+sn),Y.framebufferTextureLayer(Y.DRAW_FRAMEBUFFER,Y.COLOR_ATTACHMENT0,Ee.get(V).__webglTexture,Ae,Bt+sn)),Y.blitFramebuffer(Je,rt,Je+Ge,rt+Oe,Ke,dt,Ke+Ge,dt+Oe,Y.DEPTH_BUFFER_BIT,Y.NEAREST);se.bindFramebuffer(Y.READ_FRAMEBUFFER,null),se.bindFramebuffer(Y.DRAW_FRAMEBUFFER,null)}else if(oe!==0||R.isRenderTargetTexture||Ee.has(R)){let bt=Ee.get(R),pn=Ee.get(V);se.bindFramebuffer(Y.READ_FRAMEBUFFER,N),se.bindFramebuffer(Y.DRAW_FRAMEBUFFER,F);for(let ti=0;ti<Ve;ti++)Yi?Y.framebufferTextureLayer(Y.READ_FRAMEBUFFER,Y.COLOR_ATTACHMENT0,bt.__webglTexture,oe,ht+ti):Y.framebufferTexture2D(Y.READ_FRAMEBUFFER,Y.COLOR_ATTACHMENT0,Y.TEXTURE_2D,bt.__webglTexture,oe),ps?Y.framebufferTextureLayer(Y.DRAW_FRAMEBUFFER,Y.COLOR_ATTACHMENT0,pn.__webglTexture,Ae,Bt+ti):Y.framebufferTexture2D(Y.DRAW_FRAMEBUFFER,Y.COLOR_ATTACHMENT0,Y.TEXTURE_2D,pn.__webglTexture,Ae),oe!==0?Y.blitFramebuffer(Je,rt,Je+Ge,rt+Oe,Ke,dt,Ke+Ge,dt+Oe,Y.COLOR_BUFFER_BIT,Y.NEAREST):ps?Y.copyTexSubImage3D(je,Ae,Ke,dt,Bt+ti,Je,rt,Ge,Oe):Y.copyTexSubImage2D(je,Ae,Ke,dt,Je,rt,Ge,Oe);se.bindFramebuffer(Y.READ_FRAMEBUFFER,null),se.bindFramebuffer(Y.DRAW_FRAMEBUFFER,null)}else ps?R.isDataTexture||R.isData3DTexture?Y.texSubImage3D(je,Ae,Ke,dt,Bt,Ge,Oe,Ve,Et,Zt,Pt.data):V.isCompressedArrayTexture?Y.compressedTexSubImage3D(je,Ae,Ke,dt,Bt,Ge,Oe,Ve,Et,Pt.data):Y.texSubImage3D(je,Ae,Ke,dt,Bt,Ge,Oe,Ve,Et,Zt,Pt):R.isDataTexture?Y.texSubImage2D(Y.TEXTURE_2D,Ae,Ke,dt,Ge,Oe,Et,Zt,Pt.data):R.isCompressedTexture?Y.compressedTexSubImage2D(Y.TEXTURE_2D,Ae,Ke,dt,Pt.width,Pt.height,Et,Pt.data):Y.texSubImage2D(Y.TEXTURE_2D,Ae,Ke,dt,Ge,Oe,Et,Zt,Pt);se.pixelStorei(Y.UNPACK_ROW_LENGTH,nn),se.pixelStorei(Y.UNPACK_IMAGE_HEIGHT,yt),se.pixelStorei(Y.UNPACK_SKIP_PIXELS,fs),se.pixelStorei(Y.UNPACK_SKIP_ROWS,vn),se.pixelStorei(Y.UNPACK_SKIP_IMAGES,ra),Ae===0&&V.generateMipmaps===!0&&V.mipmapsAutoUpdate===!0&&Y.generateMipmap(je),se.unbindTexture()},this.initRenderTarget=function(R){Ee.get(R).__webglFramebuffer===void 0&&Ne.setupRenderTarget(R)},this.initTexture=function(R){R.isCubeTexture?Ne.setTextureCube(R,0):R.isData3DTexture?Ne.setTexture3D(R,0):R.isDataArrayTexture||R.isCompressedArrayTexture?Ne.setTexture2DArray(R,0):Ne.setTexture2D(R,0),se.unbindTexture()},this.resetState=function(){G=0,O=0,K=null,se.reset(),Be.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Zn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=mt._getDrawingBufferColorSpace(e),t.unpackColorSpace=mt._getUnpackColorSpace()}};var $t=Math.PI/180,Uo=180/Math.PI,en=Object.freeze({lat:37.54,lon:127.01,tzHours:9}),Vw=Object.freeze({lat:37.46,lon:126.95});function uy(i){return i.getTime()/864e5+24405875e-1}function dy(i){if(i>85)return 0;let e=Math.tan(i*$t),t;return i>5?t=58.1/e-.07/(e*e*e)+86e-6/(e*e*e*e*e):i>-.575?t=1735+i*(-518.2+i*(103.4+i*(-12.79+i*.711))):t=-20.772/e,t/3600}function tc(i,e=en.lat,t=en.lon){let n=uy(i),s=(n-2451545)/36525,r=((280.46646+s*(36000.76983+s*3032e-7))%360+360)%360,o=357.52911+s*(35999.05029-1537e-7*s),a=.016708634-s*(42037e-9+1267e-10*s),l=Math.sin(o*$t)*(1.914602-s*(.004817+14e-6*s))+Math.sin(2*o*$t)*(.019993-101e-6*s)+Math.sin(3*o*$t)*289e-6,c=r+l,u=125.04-1934.136*s,h=c-.00569-.00478*Math.sin(u*$t),d=23+(26+(21.448-s*(46.815+s*(59e-5-s*.001813)))/60)/60+.00256*Math.cos(u*$t),p=Math.asin(Math.sin(d*$t)*Math.sin(h*$t)),v=Math.tan(d/2*$t)**2,m=4*Uo*(v*Math.sin(2*r*$t)-2*a*Math.sin(o*$t)+4*a*v*Math.sin(o*$t)*Math.cos(2*r*$t)-.5*v*v*Math.sin(4*r*$t)-1.25*a*a*Math.sin(2*o*$t)),y=((((n+.5)%1+1)%1*1440+m+4*t)%1440+1440)%1440,M=y/4<0?y/4+180:y/4-180,S=e*$t,b=Math.sin(S)*Math.sin(p)+Math.cos(S)*Math.cos(p)*Math.cos(M*$t),w=Math.acos(Math.min(1,Math.max(-1,b))),g=90-w*Uo,_=Math.cos(S)*Math.sin(w),P;if(Math.abs(_)<1e-9)P=180;else{let T=Math.acos(Math.min(1,Math.max(-1,(Math.sin(S)*Math.cos(w)-Math.sin(p))/_)));P=M>0?(T*Uo+180)%360:(540-T*Uo)%360}return{azimuth:P,elevation:g+dy(g),trueElevation:g,declination:p*Uo,eqTime:m}}function nc(i,e){let t=i*$t,n=e*$t;return[Math.sin(t)*Math.cos(n),Math.sin(n),-Math.cos(t)*Math.cos(n)]}function ru(i,e,t,n=0,s=0,r=0){return new Date(Date.UTC(i,e-1,t,n-en.tzHours,s,r))}function Mi(i){let e=new Date(i.getTime()+en.tzHours*36e5);return{year:e.getUTCFullYear(),month:e.getUTCMonth()+1,day:e.getUTCDate(),hour:e.getUTCHours(),minute:e.getUTCMinutes(),second:e.getUTCSeconds()}}var fy=/^(\d{1,2}):(\d{2})(?::(\d{2}))?$/,py=/^(\d{4})-(\d{1,2})-(\d{1,2})$/;function my(i,e,t){if(e<1||e>12||t<1||t>31)return!1;let n=Mi(ru(i,e,t,12));return n.year===i&&n.month===e&&n.day===t}function gy(i,e=null,t=new Date){if(i==null||i==="")return null;let n=e,s=String(i).trim(),r=s.split(/[T ]/);if(r.length===2)[n,s]=r;else if(r.length!==1)return null;let o=fy.exec(s);if(!o)return null;let a=Number(o[1]),l=Number(o[2]),c=o[3]?Number(o[3]):0;if(a>23||l>59||c>59)return null;let u,h,f;if(n){let d=py.exec(String(n).trim());if(!d||([u,h,f]=[Number(d[1]),Number(d[2]),Number(d[3])],!my(u,h,f)))return null}else({year:u,month:h,day:f}=Mi(t));return ru(u,h,f,a,l,c)}function ic(i,e){if(i==null)return null;let t=String(i).trim().toLowerCase();return e.includes(t)?t:null}function ou(i){if(i==null||i==="")return null;let e=Number(i);return Number.isFinite(e)?e:null}function xy(i=""){let e=new URLSearchParams;for(let t of String(i).replace(/^#/,"").split("--")){let n=t.indexOf("-");if(n<=0)continue;let s=t.slice(0,n).toLowerCase(),r=t.slice(n+1);s==="t"&&/^\d{3,4}$/.test(r)&&(r=`${r.slice(0,-2)}:${r.slice(-2)}`),s==="date"&&/^\d{8}$/.test(r)&&(r=`${r.slice(0,4)}-${r.slice(4,6)}-${r.slice(6)}`),e.set(s,r)}return e.toString()}function o0(i="",e=""){let t=new URLSearchParams(xy(e));for(let[n,s]of new URLSearchParams(i))t.set(n,s);return t.toString()}var vy=[["q",["low","mid","high"]],["lights",["on","off"]],["door",["open","closed"]],["blinds",["open","half","closed"]],["ao",["0","1"]],["gi",["0","1"]],["post",["0","1"]],["hud",["0","1"]]];function a0(i="",e=new Date){let t=new URLSearchParams(i),n=t.get("capture")==="1",s=t.get("t")??t.get("time"),r=gy(s,t.get("date"),e),o=ou(t.get("speed"));(o==null||o<0)&&(o=1),n&&(o=0);let a=ou(t.get("dpr"));a!=null&&(a=Math.min(3,Math.max(.25,a)));let l=[];s!=null&&r==null&&l.push(`t=${s} \uAC12\uC744 \uC77D\uC9C0 \uBABB\uD574\uC11C \uC9C0\uAE08 \uC2DC\uAC01\uC744 \uC368\uC694.`);for(let[h,f]of vy){let d=t.get(h);d!=null&&!f.includes(d)&&l.push(`${h}=${d} \uAC12\uC744 \uC77D\uC9C0 \uBABB\uD588\uC5B4\uC694(${f.join(", ")} \uAC00\uC6B4\uB370 \uD558\uB098).`)}t.get("speed")!=null&&ou(t.get("speed"))==null&&l.push(`speed=${t.get("speed")} \uAC12\uC744 \uC77D\uC9C0 \uBABB\uD588\uC5B4\uC694(0 \uC774\uC0C1\uC758 \uC22B\uC790).`);let c=t.get("clouds"),u=c!=null&&c.trim()!==""&&Number.isFinite(Number(c))&&Number(c)>=0&&Number(c)<=100?Number(c):null;return c!=null&&u==null&&l.push(`clouds=${c} \uAC12\uC744 \uC77D\uC9C0 \uBABB\uD588\uC5B4\uC694(0~100). \uC2E4\uC81C \uB0A0\uC528\uB97C \uC368\uC694.`),{time:r,speed:o,cam:t.get("cam")||null,capture:n,hud:n?!1:t.get("hud")!=="0",debug:t.get("debug")==="1",quality:ic(t.get("q"),["low","mid","high"]),dpr:a,lights:ic(t.get("lights"),["on","off"]),door:ic(t.get("door"),["open","closed"]),blinds:ic(t.get("blinds"),["open","half","closed"]),gi:t.get("gi")!=="0",post:t.get("post")!=="0",ao:t.get("ao")==="0"?!1:t.get("ao")==="1"?!0:null,clouds:u,warnings:l}}var Oo={};mn(Oo,{BLIND:()=>Ay,BOOKS:()=>Oy,BOOK_HOLD:()=>zy,BUILDING:()=>Gy,CAPTURE_SPOTS:()=>By,CAPTURE_TIMES:()=>ky,CEILING_H:()=>yy,CHARACTER:()=>Iy,DOORS:()=>Ey,DOOR_SPEC:()=>Cy,ENTRANCE_DOOR_SPEC:()=>Ry,FURNITURE:()=>Py,LIGHTS:()=>Dy,MIRROR:()=>Ly,OUTLETS:()=>Uy,OUTSIDE:()=>Vy,PLAYER:()=>Fy,ROOMS:()=>au,SWITCHES:()=>Ny,T_EXT:()=>My,T_PART:()=>_y,T_SLAB:()=>Sy,WALLS:()=>by,WINDOWS:()=>Ty,WINDOW_OPEN_SEC:()=>wy});var yy=2.4,_y=.14,My=.22,Sy=.2;var au={desk:{id:"desk",name:"\uCC45\uC0C1 \uBC29",x0:0,x1:3.9,z0:0,z1:3.8},bed:{id:"bed",name:"\uCE68\uB300 \uBC29",x0:-2.94,x1:-.14,z0:0,z1:4.8}},St=au.desk,It=au.bed,by=[{id:"north",note:"\uBD81\uCABD \uBCBD. \uB450 \uBC29\uC5D0 \uAC78\uCCD0 \uC788\uACE0 \uCC45\uC0C1 \uBC29 \uCABD\uC5D0 \uB098\uAC00\uB294 \uBB38\uC774 \uC788\uC5B4\uC694.",along:"x",x0:It.x0-.22,x1:St.x1+.22,z0:-.22,z1:0,faces:[{side:"z1",room:"desk",a0:St.x0,a1:St.x1},{side:"z1",room:"bed",a0:It.x0,a1:It.x1}],exterior:!0},{id:"desk-east",note:"\uCC45\uC0C1 \uBC29 \uB3D9\uCABD \uBCBD. \uCC45\uC0C1\uC774 \uBD99\uC5B4 \uC788\uC5B4\uC694.",along:"z",x0:St.x1,x1:St.x1+.22,z0:0,z1:St.z1+.22,faces:[{side:"x0",room:"desk",a0:St.z0,a1:St.z1}],exterior:!0},{id:"desk-south",note:"\uCC45\uC0C1 \uBC29 \uB0A8\uCABD \uBCBD. \uB0A8\uD5A5 \uCC3D\uC774 \uC788\uC5B4\uC694.",along:"x",x0:0,x1:St.x1,z0:St.z1,z1:St.z1+.22,faces:[{side:"z0",room:"desk",a0:St.x0,a1:St.x1}],exterior:!0},{id:"partition",note:"\uB450 \uBC29 \uC0AC\uC774 \uBCBD. \uB0A8\uCABD \uB05D\uC5D0 \uC0AC\uC774 \uBB38\uC774 \uC788\uC5B4\uC694.",along:"z",x0:-.14,x1:0,z0:0,z1:St.z1,faces:[{side:"x1",room:"desk",a0:St.z0,a1:St.z1},{side:"x0",room:"bed",a0:0,a1:St.z1}],exterior:!1},{id:"bed-east-outer",note:"\uCE68\uB300 \uBC29\uC774 \uB0A8\uCABD\uC73C\uB85C 1 m \uB354 \uB098\uC628 \uBD80\uBD84\uC758 \uB3D9\uCABD \uBCBD. \uC624\uD6C4\uC5D0 \uCC45\uC0C1 \uBC29 \uCC3D\uC5D0 \uADF8\uB298\uC744 \uB4DC\uB9AC\uC6CC\uC694.",along:"z",x0:-.14,x1:-.14+.22,z0:St.z1,z1:It.z1+.22,faces:[{side:"x0",room:"bed",a0:St.z1,a1:It.z1}],exterior:!0},{id:"bed-south",note:"\uCE68\uB300 \uBC29 \uB0A8\uCABD \uBCBD.",along:"x",x0:It.x0-.22,x1:-.14,z0:It.z1,z1:It.z1+.22,faces:[{side:"z0",room:"bed",a0:It.x0,a1:It.x1}],exterior:!0},{id:"bed-west",note:"\uCE68\uB300 \uBC29 \uC11C\uCABD \uBCBD. \uC11C\uD5A5 \uCC3D\uC774 \uC788\uC5B4\uC694.",along:"z",x0:It.x0-.22,x1:It.x0,z0:0,z1:It.z1,faces:[{side:"x1",room:"bed",a0:It.z0,a1:It.z1}],exterior:!0}],wy=.9,Ty=[{id:"south",name:"\uCC45\uC0C1 \uBC29 \uB0A8\uCABD \uCC3D",wall:"desk-south",room:"desk",a0:.35,a1:1.85,sill:1,head:2.2,facing:[0,0,1],blind:{type:"horizontal",raised:.5,tiltDeg:0}},{id:"west",name:"\uCE68\uB300 \uBC29 \uC11C\uCABD \uCC3D",wall:"bed-west",room:"bed",a0:.7,a1:2.2,sill:1,head:2.2,facing:[-1,0,0],blind:{type:"horizontal",raised:.5,tiltDeg:0}}],Ay={stops:[0,.5,1],seconds:1.8,closedTiltDeg:80},Ey=[{id:"exit",name:"\uD604\uAD00\uBB38",kind:"entrance",wall:"north",room:"desk",a0:.56,a1:1.46,head:2.1,hingeAt:"a0",swing:[0,0,1],openDeg:90,open:!1,locked:!1},{id:"between",name:"\uC0AC\uC774 \uBB38",kind:"room",wall:"partition",room:"bed",a0:2.86,a1:3.76,head:2.1,hingeAt:"a1",swing:[-1,0,0],openDeg:88,open:!0,locked:!1}],Ry={jamb:.045,leafThickness:.045,threshold:.02,handleHeight:1,lockHeight:1.12,peepholeHeight:1.5,latchHeight:1.35,hingeHeights:[.2,1,1.85],hingeRadius:.009},Cy={jamb:.04,leafThickness:.036,floorGap:.008,handleHeight:1,hingeHeights:[.2,1,1.85],hingeRadius:.007,casing:.05,casingThickness:.012},Py={desk:{name:"\uCC45\uC0C1",room:"desk",x0:St.x1-1.9,x1:St.x1,z0:St.z1-.86-.6,z1:St.z1-.86,h:.73},chair:{name:"\uBC14\uD034 \uB2EC\uB9B0 \uCC45\uC0C1 \uC758\uC790",room:"desk",x:St.x1-.68,z:St.z1-.47,yawDeg:12,radius:.3,seatH:.46,seatedEye:.78,standOff:.62,rollSpeed:.6},wardrobe:{name:"\uC637\uC7A5",room:"bed",x0:It.x1-.55,x1:It.x1,z0:1.55,z1:2.55,h:2.05},bookshelf:{name:"\uCC45\uC7A5",room:"bed",x0:It.x1-.55,x1:It.x1,z0:0,z1:1.55,h:1.9,books:[{row:3,col:1,ids:["hightop-physics","hightop-chemistry","hightop-biology","xistory-algebra","xistory-calculus1"]}]},laptop:{name:"\uB178\uD2B8\uBD81",room:"desk",x:St.x1-.8,z:St.z1-.86-.27,w:.31,d:.22,openDeg:108},bed:{name:"\uCE68\uB300",room:"bed",x0:It.x0,x1:It.x0+2,z0:0,z1:1,h:.5,head:"west",headAt:.32,lyingEye:.68,standOff:.35}},Iy={layer:3,headLayer:4,stride:{walk:1.3,run:2},self:{model:"mannequin",height:1.73,build:{shoulders:1,chest:1,waist:1,hips:1,limbs:1},skin:"#c3c4c6",ears:!0}},Ly={id:"mirror",name:"\uC804\uC2E0 \uAC70\uC6B8",room:"bed",wall:"bed-west",a0:3.06,a1:3.56,bottom:.35,top:1.85,facing:[1,0,0],frame:.02,depth:.025},Dy=[{id:"desk-ceiling",name:"\uCC45\uC0C1 \uBC29 \uCC9C\uC7A5 \uB4F1",kind:"ceiling",room:"desk",x:(St.x0+St.x1)/2,z:(St.z0+St.z1)/2,size:.5,colorTempK:5700,lumens:3600},{id:"bed-ceiling",name:"\uCE68\uB300 \uBC29 \uCC9C\uC7A5 \uB4F1",kind:"ceiling",room:"bed",x:(It.x0+It.x1)/2,z:(It.z0+It.z1)/2,size:.5,colorTempK:5700,lumens:3600},{id:"desk-lamp",name:"\uCC45\uC0C1 \uC2A4\uD0E0\uB4DC",kind:"lamp",room:"desk",x:St.x1-.22,z:St.z1-.86-.42,colorTempK:3e3,lumens:450}],Ny=[{id:"sw-desk",light:"desk-ceiling",room:"desk",x:1.66,y:1.2,z:0,face:[0,0,1]},{id:"sw-bed",light:"bed-ceiling",room:"bed",x:It.x1,y:1.2,z:2.705,face:[-1,0,0]}],Uy=[{id:"out-desk",room:"desk",x:St.x1,y:.3,z:3.35,face:[-1,0,0]},{id:"out-bed",room:"bed",x:It.x0+1.2,y:.3,z:It.z1,face:[0,0,-1]}],Oy={"hightop-physics":{series:"hightop",subject:"\uBB3C\uB9AC\uD559",w:.215,h:.278,d:.021,pages:240},"hightop-chemistry":{series:"hightop",subject:"\uD654\uD559",w:.215,h:.278,d:.021,pages:240},"hightop-biology":{series:"hightop",subject:"\uC0DD\uBA85\uACFC\uD559",w:.215,h:.278,d:.021,pages:240},"xistory-algebra":{series:"xistory",subject:"\uB300\uC218",grade:"\uACE02",w:.21,h:.285,d:.03,pages:320},"xistory-calculus1":{series:"xistory",subject:"\uBBF8\uC801\uBD84\u2160",grade:"\uACE02",w:.21,h:.285,d:.03,pages:320}},zy={closed:{x:.08,y:-.2,z:-.46,tilt:-.5},open:{x:0,y:-.11,z:-.56,tilt:-.42},write:{x:0,y:-.07,z:-.48,tilt:-.26},scale:.3,board:.0025,takeSec:.6,openSec:.45,turnSec:.45,poseSec:.3,placeSec:.55},Fy={eyeHeight:1.6,radius:.22,walkSpeed:1.15,runSpeed:2.2,crouchSpeed:.6,reach:.7,start:{x:1.01,z:.55,yawDeg:180,pitchDeg:-4}},By=[{id:"entry",name:"\uB098\uAC00\uB294 \uBB38 \uC55E\uC5D0\uC11C \uBCF8 \uCC45\uC0C1 \uBC29",pos:[.75,1.6,.3],look:[2.6,1,3.3],fov:68},{id:"window",name:"\uB0A8\uCABD \uCC3D \uC815\uBA74",pos:[1.25,1.6,1.25],look:[1.1,1.45,3.8],fov:62},{id:"view-south",name:"\uB0A8\uCABD \uCC3D\uBC16",pos:[1.1,1.6,3.3],look:[1.1,1.52,9],fov:62},{id:"view-west",name:"\uC11C\uCABD \uCC3D\uBC16",pos:[-2.4,1.6,1.45],look:[-9,1.52,1.45],fov:62},{id:"desk",name:"\uCC45\uC0C1 \uC55E",pos:[1.45,1.6,1.55],look:[3.3,.75,2.75],fov:62},{id:"door",name:"\uCC45\uC0C1 \uBC29\uC5D0\uC11C \uC0AC\uC774 \uBB38 \uB108\uBA38",pos:[2.3,1.6,2.5],look:[-1.6,1.1,3.35],fov:62},{id:"bed",name:"\uCE68\uB300 \uCABD",pos:[-1.8,1.6,4.4],look:[-2.1,.7,.6],fov:68},{id:"mirror-self",name:"\uAC70\uC6B8 \uC55E(\uAC70\uC6B8\uC5D0 \uBE44\uCE5C \uB098)",pos:[-1.45,1.6,3.31],look:[-2.94,1.2,3.31],fov:62},{id:"look-down",name:"\uCC45\uC0C1 \uBC29\uC5D0\uC11C \uB0B4\uB824\uB2E4\uBCF8 \uB0B4 \uBAB8",pos:[1.4,1.6,2.4],look:[1.4,0,1.75],fov:68},{id:"shore",name:"\uB0A8\uCABD \uCC3D\uC5D0\uC11C \uB0B4\uB824\uB2E4\uBCF8 \uAC15\uAC00",pos:[1.1,1.6,3.35],look:[1.1,-3.2,14],fov:62},{id:"exit",name:"\uD604\uAD00\uBB38",pos:[1.35,1.6,2.7],look:[.95,1.1,0],fov:62},{id:"mirror",name:"\uAC70\uC6B8 \uC55E",pos:[-1.05,1.6,3.45],look:[-2.94,1.15,3.31],fov:62},{id:"shelves",name:"\uC637\uC7A5\uACFC \uCC45\uC7A5",pos:[-2.55,1.6,3.3],look:[-.4,1,1.35],fov:68},{id:"stair-top",name:"\uD604\uAD00\uBB38 \uBC16 \uACC4\uB2E8\uC2E4",outside:!0,pos:[1.3,1.6,-.6],look:[.9,-.6,-4.2],fov:68},{id:"stair-ground",name:"1\uCE35 \uACC4\uB2E8\uC2E4\uACFC \uCD9C\uC785\uBB38",outside:!0,pos:[.45,-3.72,-.45],look:[2.6,-4.2,-1],fov:68},{id:"building-south",name:"\uAC15\uAC00\uC5D0\uC11C \uBCF8 \uAC74\uBB3C",outside:!0,pos:[10,-3.9,10.5],look:[.6,-2.2,2],fov:62},{id:"building-north",name:"\uBD81\uB3D9\uCABD\uC5D0\uC11C \uBCF8 \uACC4\uB2E8\uC2E4",outside:!0,pos:[9,-3.8,-9],look:[1.3,-2.4,-2.2],fov:62}],ky=[{id:"morning",name:"\uC544\uCE68",time:"2026-12-02T09:00"},{id:"noon",name:"\uD55C\uB0AE",time:"2026-12-02T12:20"},{id:"dusk",name:"\uD574 \uC9C8 \uB158",time:"2026-12-02T16:45"},{id:"night",name:"\uBC24",time:"2026-12-02T21:00"}],Gy={ground:-5.32,second:-2.66,slab:.25,roofTop:2.75,parapet:.45,clad:.03,groundInset:.6,louver:{w:.045,d:.09,gap:.115},core:{x0:0,x1:2.6,z1:-.22,wall:.2,midWall:.2,landing:1.3,rest:1.2,risers:8,tread:.28,rail:.9,exit:{z0:-1.32,z1:-.42,h:2.1}}},Vy={floorAboveGround:5.6,radius:45e3,rings:150,segments:360,flowSpeed:{han:.8,stream:.45},hazeDistance:22e3,waterLevel:2.5,waterRisePerKmEast:.5,hillAmplitude:45,riverInFront:{window:"south",gap:10},walkRadius:150,mountains:[["\uAD00\uC545\uC0B0",37.4445,126.964,632,2600],["\uC0BC\uC131\uC0B0",37.4385,126.93,481,1800],["\uAD00\uC545 \uB2A5\uC120",37.453,126.945,380,1500],["\uD638\uC554\uC0B0",37.443,126.92,393,900],["\uAD6D\uC0AC\uBD09",37.4945,126.9405,184,700],["\uC11C\uB2EC\uC0B0",37.502,126.9615,179,700],["\uB178\uB7C9\uC9C4 \uC5B8\uB355",37.511,126.945,80,600],["\uBD09\uCC9C \uC5B8\uB355",37.48,126.96,170,900],["\uC6B0\uBA74\uC0B0",37.471,127.007,293,1500],["\uCCAD\uACC4\uC0B0",37.422,127.056,618,2500],["\uB0A8\uC0B0",37.5512,126.9882,262,1e3],["\uC778\uC655\uC0B0",37.5847,126.9573,338,900],["\uBD81\uC545\uC0B0",37.594,126.975,342,900],["\uC548\uC0B0",37.5786,126.9437,296,900],["\uBD81\uD55C\uC0B0",37.6588,126.9779,836,3500],["\uB3C4\uBD09\uC0B0",37.6988,127.0151,740,2500],["\uC218\uB77D\uC0B0",37.6976,127.0817,638,2e3],["\uBD88\uC554\uC0B0",37.6644,127.0915,508,1500],["\uC6A9\uB9C8\uC0B0",37.5735,127.088,348,1200],["\uC544\uCC28\uC0B0",37.552,127.101,287,900],["\uACC4\uC591\uC0B0",37.5553,126.7075,395,1800],["\uC218\uB9AC\uC0B0",37.356,126.905,489,2200],["\uC18C\uB798\uC0B0",37.447,126.8,299,1200],["\uC131\uC8FC\uC0B0",37.47,126.78,217,1e3],["\uAD11\uAD50\uC0B0",37.346,127.023,582,3e3],["\uBAA8\uB77D\uC0B0",37.395,126.958,385,1e3],["\uB0A8\uD55C\uC0B0\uC131",37.479,127.185,497,2500],["\uAC80\uB2E8\uC0B0",37.515,127.238,657,2e3],["\uC608\uBD09\uC0B0",37.546,127.288,683,2200],["\uAC1C\uD654\uC0B0",37.58,126.807,128,600],["\uBD09\uC81C\uC0B0",37.548,126.845,104,600],["\uC9C0\uC591\uC0B0",37.495,126.835,125,600],["\uC640\uC6B0\uC0B0",37.5536,126.9282,100,500],["\uB178\uACE0\uC0B0",37.556,126.937,106,400],["\uB355\uC591\uC0B0",37.601,126.824,125,500],["\uC6D0\uC801\uC0B0",37.518,126.73,200,1500],["\uBB38\uD559\uC0B0",37.441,126.69,217,1e3],["\uAD6C\uB8E1\uC0B0",37.473,127.065,306,1300],["\uB300\uBAA8\uC0B0",37.476,127.08,293,1200],["\uBD09\uC0B0",37.615,126.905,209,900],["\uB9E4\uBD09\uC0B0",37.548,127.016,175,600],["\uC591\uB9D0\uC0B0",37.5318,126.914,35,260,!0],["\uC120\uC720\uBD09",37.543,126.899,45,220,!0],["\uBC24\uC12C \uBC14\uC704",37.538,126.9265,20,150,!0]],graniteMountains:["\uAD00\uC545\uC0B0","\uC0BC\uC131\uC0B0","\uAD00\uC545 \uB2A5\uC120","\uD638\uC554\uC0B0","\uBD81\uD55C\uC0B0","\uB3C4\uBD09\uC0B0","\uC218\uB77D\uC0B0","\uBD88\uC554\uC0B0","\uC778\uC655\uC0B0","\uBD81\uC545\uC0B0"],islands:[["\uC5EC\uC758\uB3C4",37.5262,126.9255,1900,650,30,5],["\uB178\uB4E4\uC12C",37.5175,126.9586,194,194,0,3],["\uBC24\uC12C \uB3D9\uCABD",37.5378,126.9315,213,213,0,3],["\uBC24\uC12C \uC11C\uCABD",37.5401,126.9256,196,196,0,3],["\uC120\uC720\uB3C4",37.5435,126.9,193,193,0,4],["\uD55C\uAC15 \uD558\uB958 \uBAA8\uB798\uC12C 1",37.5815,126.849,94,94,0,2.5],["\uD55C\uAC15 \uD558\uB958 \uBAA8\uB798\uC12C 2",37.6102,126.7892,181,181,0,2.5],["\uD55C\uAC15 \uD558\uB958 \uBAA8\uB798\uC12C 3",37.6269,126.7723,207,207,0,2.5],["\uBBF8\uC0AC\uB9AC \uC55E \uBAA8\uB798\uC12C 4",37.5507,127.2309,122,122,0,2.5],["\uBBF8\uC0AC\uB9AC \uC55E \uBAA8\uB798\uC12C 5",37.5583,127.2215,80,80,0,2.5],["\uBBF8\uC0AC\uB9AC \uC55E \uBAA8\uB798\uC12C 6",37.5625,127.2184,93,93,0,2.5],["\uBBF8\uC0AC\uB9AC \uC55E \uBAA8\uB798\uC12C 7",37.5644,127.2198,162,162,0,2.5],["\uBBF8\uC0AC\uB9AC \uC55E \uBAA8\uB798\uC12C 8",37.568,127.2161,93,93,0,2.5]],islandOutlines:{\uC5EC\uC758\uB3C4:[[37.53413,126.91036],[37.53473,126.91043],[37.53518,126.91067],[37.53546,126.91097],[37.53576,126.91157],[37.53586,126.91282],[37.53564,126.91496],[37.53512,126.91794],[37.5341,126.9223],[37.53275,126.92727],[37.53248,126.92789],[37.53218,126.92824],[37.53209,126.92898],[37.53196,126.92934],[37.53104,126.93057],[37.52958,126.93299],[37.52811,126.93501],[37.52573,126.93777],[37.52408,126.94003],[37.52174,126.94288],[37.52082,126.94387],[37.51997,126.94456],[37.51933,126.94473],[37.51866,126.9445],[37.51793,126.94358],[37.51738,126.94223],[37.51675,126.93904],[37.5156,126.93412],[37.51533,126.9322],[37.51538,126.92922],[37.51578,126.92624],[37.51636,126.92412],[37.51739,126.92158],[37.51845,126.91945],[37.51945,126.9179],[37.5201,126.91711],[37.52072,126.91661],[37.52304,126.91525],[37.52532,126.91339],[37.52777,126.91204],[37.53051,126.91103],[37.53171,126.9107]],\uB178\uB4E4\uC12C:[[37.5173,126.9616],[37.5167,126.9625],[37.5162,126.9624],[37.5161,126.9621],[37.5161,126.9605],[37.5166,126.9584],[37.5179,126.9553],[37.5182,126.9549],[37.5187,126.9549],[37.519,126.9551],[37.5192,126.9557],[37.5189,126.9574],[37.5182,126.9595]],"\uBC24\uC12C \uB3D9\uCABD":[[37.5357,126.934],[37.5362,126.932],[37.5366,126.9312],[37.5373,126.929],[37.5381,126.9284],[37.5382,126.9281],[37.5388,126.928],[37.5386,126.9289],[37.5389,126.9294],[37.5387,126.9295],[37.5383,126.9288],[37.5381,126.9293],[37.538,126.9299],[37.538,126.9301],[37.5388,126.9303],[37.539,126.9294],[37.5389,126.9283],[37.539,126.928],[37.5393,126.9282],[37.54,126.9291],[37.54,126.9294],[37.5392,126.9315],[37.5387,126.9324],[37.5385,126.9334],[37.5381,126.9335],[37.5372,126.9345],[37.5363,126.9348]],"\uBC24\uC12C \uC11C\uCABD":[[37.5406,126.9221],[37.5413,126.924],[37.5412,126.9259],[37.5414,126.927],[37.5408,126.9282],[37.54,126.9288],[37.5393,126.9279],[37.5385,126.9278],[37.5386,126.927],[37.5402,126.9217]],\uC120\uC720\uB3C4:[[37.5449,126.8959],[37.5453,126.8961],[37.5454,126.8966],[37.5446,126.8996],[37.5441,126.9007],[37.5442,126.9009],[37.544,126.9014],[37.5438,126.9013],[37.5435,126.9023],[37.5424,126.9034],[37.5417,126.9033],[37.5415,126.9026],[37.542,126.9009],[37.5442,126.8968]],"\uD55C\uAC15 \uD558\uB958 \uBAA8\uB798\uC12C 1":[[37.5806,126.8499],[37.5822,126.847],[37.5826,126.847],[37.5827,126.8473],[37.5823,126.8482],[37.5808,126.8509],[37.5806,126.8509],[37.5804,126.8507]],"\uD55C\uAC15 \uD558\uB958 \uBAA8\uB798\uC12C 2":[[37.6094,126.7878],[37.6111,126.7867],[37.6116,126.7868],[37.6118,126.7873],[37.6117,126.7882],[37.611,126.7903],[37.6105,126.7912],[37.61,126.7915],[37.6092,126.7915],[37.6088,126.7911],[37.6086,126.7903],[37.6089,126.7884]],"\uD55C\uAC15 \uD558\uB958 \uBAA8\uB798\uC12C 3":[[37.6282,126.7698],[37.6264,126.7772],[37.6262,126.7779],[37.6258,126.7781],[37.6254,126.777],[37.6255,126.7749],[37.6266,126.7707],[37.6275,126.7691],[37.6277,126.7668],[37.628,126.7662],[37.6282,126.766],[37.6285,126.7663],[37.6286,126.7672]],"\uBBF8\uC0AC\uB9AC \uC55E \uBAA8\uB798\uC12C 4":[[37.5508,127.2323],[37.5501,127.2327],[37.5504,127.2319],[37.5499,127.2319],[37.5499,127.2312],[37.5493,127.2312],[37.5492,127.2308],[37.5501,127.23],[37.5515,127.2296],[37.552,127.2296],[37.5517,127.2312]],"\uBBF8\uC0AC\uB9AC \uC55E \uBAA8\uB798\uC12C 5":[[37.5579,127.2211],[37.5598,127.2207],[37.5579,127.2223],[37.557,127.2221],[37.5571,127.2218]],"\uBBF8\uC0AC\uB9AC \uC55E \uBAA8\uB798\uC12C 6":[[37.5616,127.2187],[37.5624,127.2173],[37.5627,127.2174],[37.5634,127.217],[37.5634,127.2178],[37.5625,127.2195],[37.5622,127.2197],[37.5619,127.2197],[37.5617,127.2193],[37.5619,127.2189]],"\uBBF8\uC0AC\uB9AC \uC55E \uBAA8\uB798\uC12C 7":[[37.5649,127.2223],[37.5644,127.2223],[37.5638,127.2218],[37.5632,127.2219],[37.5636,127.2215],[37.5642,127.2215],[37.5643,127.2213],[37.5643,127.221],[37.5637,127.2213],[37.5637,127.221],[37.5654,127.2204],[37.5653,127.22],[37.563,127.2205],[37.5623,127.2209],[37.5619,127.2208],[37.5627,127.2201],[37.5643,127.2178],[37.565,127.2175],[37.5653,127.217],[37.5656,127.2173],[37.5654,127.2193],[37.5656,127.22],[37.5656,127.2213]],"\uBBF8\uC0AC\uB9AC \uC55E \uBAA8\uB798\uC12C 8":[[37.568,127.2176],[37.5677,127.2176],[37.5678,127.2172],[37.5673,127.2165],[37.5671,127.2156],[37.5683,127.2149],[37.5688,127.2149],[37.569,127.2152],[37.5687,127.2156],[37.5686,127.2163]]},pier:{at:[37.5322,126.92942],landward:4,length:22,width:2.2,deck:1.1,postEvery:3,postR:.11,boat:{length:8.5,beam:1.9,depth:.62,draft:.05},boatSide:1},roads:{width:4,paths:[["\uB458\uB808 \uAE38",!0,[[37.53386,126.91104],[37.53441,126.91103],[37.53484,126.91113],[37.53501,126.91123],[37.53513,126.91139],[37.53524,126.91161],[37.53531,126.91192],[37.53533,126.91279],[37.53507,126.91521],[37.53494,126.91607],[37.53455,126.91799],[37.53364,126.92188],[37.53262,126.92577],[37.53229,126.92679],[37.5322,126.92731],[37.53209,126.92749],[37.53176,126.92787],[37.53167,126.92811],[37.5317,126.92862],[37.53167,126.9288],[37.53062,126.93012],[37.53,126.93123],[37.52917,126.93256],[37.52759,126.93472],[37.52627,126.93629],[37.52534,126.93728],[37.52376,126.93948],[37.52152,126.94222],[37.52058,126.94327],[37.51974,126.94397],[37.51945,126.94413],[37.51921,126.94414],[37.51902,126.94405],[37.51868,126.94369],[37.5183,126.94309],[37.518,126.94239],[37.51788,126.94199],[37.51761,126.94078],[37.51728,126.93886],[37.51694,126.9376],[37.51664,126.93606],[37.51612,126.93396],[37.51591,126.93265],[37.51585,126.9319],[37.51587,126.93013],[37.51593,126.92916],[37.51607,126.92778],[37.51635,126.92617],[37.5166,126.92519],[37.51685,126.92438],[37.51738,126.92302],[37.51786,126.92191],[37.51871,126.92014],[37.51991,126.91825],[37.52044,126.91763],[37.52068,126.91739],[37.52096,126.91721],[37.52213,126.91662],[37.52339,126.91579],[37.52399,126.91532],[37.52506,126.91437],[37.52557,126.91398],[37.52705,126.91314],[37.52805,126.91263],[37.53083,126.91162],[37.53161,126.9114]]],["\uBD81\uC11C\uCABD \uAE38",!1,[[37.53501,126.91123],[37.53489,126.9115],[37.53404,126.91258],[37.53344,126.91358],[37.53323,126.91386],[37.5327,126.91475],[37.53167,126.91632],[37.53094,126.91764],[37.5305,126.91858],[37.53015,126.9192],[37.52923,126.92068],[37.52819,126.92309],[37.52742,126.9247]]],["\uC120\uCC29\uC7A5 \uC6D0 \uC774\uC74C \uAE38",!1,[[37.53126,126.9267],[37.53144,126.9268],[37.53145,126.92724],[37.53128,126.92736]]],["\uBD81\uCABD \uAE38",!1,[[37.53129,126.92666],[37.53063,126.92627],[37.52966,126.92584],[37.52854,126.92562],[37.52803,126.92568]]],["\uB3D9\uCABD \uAE38",!1,[[37.5267,126.92722],[37.52664,126.92763],[37.52642,126.92856],[37.52597,126.93016],[37.52539,126.93269],[37.5249,126.93444],[37.52462,126.93581],[37.52404,126.93802],[37.52392,126.93882],[37.52406,126.93909]]],["\uB0A8\uB3D9\uCABD \uAE38",!1,[[37.52608,126.92689],[37.52508,126.92825],[37.52482,126.92848],[37.52448,126.9289],[37.52368,126.92971],[37.52324,126.93023],[37.52261,126.93087],[37.52157,126.93171],[37.52091,126.93233],[37.52056,126.93278],[37.51957,126.93388],[37.51848,126.93485],[37.51674,126.93669]]],["\uB0A8\uC11C\uCABD \uAE38",!1,[[37.52598,126.92509],[37.52563,126.9248],[37.52542,126.92453],[37.52346,126.92156],[37.52242,126.92013],[37.52071,126.91808],[37.52044,126.91763]]]],circles:[["\uAC00\uC6B4\uB370 \uC6D0",37.52688,126.9259,117.4],["\uC120\uCC29\uC7A5 \uC6D0",37.53176,126.92699,57.7]]},rivers:[{name:"\uD55C\uAC15",han:!0,points:[[37.7917,126.5216,1370],[37.7907,126.5266,1370],[37.7894,126.5308,1370],[37.7816,126.5487,1370],[37.7795,126.5523,1370],[37.7722,126.5624,1370],[37.7681,126.5669,1370],[37.7641,126.5716,1950],[37.7626,126.5744,2020],[37.7618,126.5777,2020],[37.762,126.5812,1920],[37.7628,126.5857,1640],[37.7636,126.5889,1620],[37.7644,126.5945,1640],[37.7643,126.5968,1780],[37.7642,126.6016,2520],[37.7647,126.6038,2520],[37.7669,126.6077,2570],[37.7696,126.6109,2590],[37.7755,126.616,2630],[37.7808,126.6219,2530],[37.7818,126.6237,2500],[37.7825,126.6258,2470],[37.7829,126.6339,1940],[37.7836,126.6428,1860],[37.7831,126.6461,1810],[37.7817,126.6517,1710],[37.7804,126.6548,1670],[37.7789,126.6578,1670],[37.7758,126.662,1760],[37.7728,126.6649,1760],[37.7679,126.668,1760],[37.763,126.6733,1920],[37.7586,126.6755,1910],[37.752,126.6761,1650],[37.7449,126.6774,1550],[37.7386,126.678,1530],[37.7323,126.6793,1570],[37.7276,126.6793,1540],[37.723,126.6781,1520],[37.7122,126.6724,1180],[37.7037,126.6689,990],[37.7002,126.6681,960],[37.6948,126.6676,840],[37.6921,126.6669,840],[37.6885,126.6663,1280],[37.6859,126.6668,1370],[37.6834,126.668,1370],[37.6796,126.6709,1340],[37.6761,126.6744,1280],[37.668,126.685,1160],[37.6651,126.6908,1060],[37.6597,126.7039,1120],[37.656,126.7089,1460],[37.6513,126.7158,1380],[37.6426,126.7314,1060],[37.6388,126.7391,1030],[37.6337,126.7472,1100],[37.6275,126.7596,1100],[37.6257,126.7648,1090],[37.6233,126.7735,1060],[37.6221,126.7765,1130],[37.6128,126.7919,1240],[37.6113,126.7948,1230],[37.6095,126.7987,910],[37.6058,126.8037,800],[37.5966,126.8129,730],[37.5928,126.8179,850],[37.5865,126.8303,1030],[37.579,126.8458,960],[37.5744,126.8529,880],[37.5665,126.8667,900],[37.5618,126.8736,890],[37.5542,126.8877,950],[37.5403,126.9087,840],[37.5391,126.9141,860],[37.5387,126.9245,1140],[37.5361,126.9331,1150],[37.5345,126.9359,1150],[37.5281,126.9443,1170],[37.526,126.9463,1170],[37.522,126.9492,950],[37.5201,126.9515,780],[37.5166,126.9605,780],[37.5121,126.9704,910],[37.5109,126.9748,920],[37.5105,126.9794,920],[37.5107,126.9853,910],[37.5119,126.9897,870],[37.5187,127.0019,730],[37.524,127.0081,710],[37.529,127.0148,660],[37.5356,127.0207,800],[37.5371,127.0233,800],[37.5378,127.0264,770],[37.5378,127.0297,710],[37.5373,127.033,670],[37.5318,127.0522,650],[37.5307,127.0553,650],[37.5257,127.0648,800],[37.5241,127.0699,850],[37.523,127.0766,870],[37.5226,127.0812,880],[37.5229,127.0869,890],[37.5238,127.0902,890],[37.5264,127.095,950],[37.5302,127.0999,1e3],[37.5411,127.11,680],[37.5456,127.1133,680],[37.5567,127.118,730],[37.5592,127.1195,740],[37.5623,127.1221,740],[37.5661,127.127,700],[37.5692,127.1327,690],[37.5706,127.1369,700],[37.5712,127.1403,760],[37.5715,127.1472,770],[37.5725,127.1504,740],[37.5738,127.1535,650],[37.5803,127.1659,600],[37.5832,127.1742,570],[37.5856,127.1791,610],[37.5871,127.1822,840],[37.5878,127.1844,850],[37.5881,127.1867,850],[37.588,127.1914,840],[37.5871,127.1961,820],[37.5853,127.2002,750],[37.5829,127.2036,700],[37.5759,127.2109,700],[37.5725,127.2147,980],[37.5675,127.2196,1040],[37.5588,127.2268,1040],[37.5501,127.2329,750],[37.5479,127.2349,620],[37.546,127.2374,490],[37.544,127.2412,410],[37.5406,127.2504,330],[37.5324,127.2654,250],[37.5274,127.2774,340],[37.525,127.2821,430],[37.5237,127.2835,430],[37.5221,127.2846,430],[37.5137,127.2884,430],[37.5122,127.2896,430],[37.511,127.2911,430],[37.5103,127.2929,430],[37.51,127.2962,430],[37.5103,127.2995,430],[37.5113,127.3023,430],[37.5125,127.3037,430],[37.514,127.3048,430],[37.5236,127.3099,430]]},{name:"\uC0DB\uAC15",slope:.3,points:[[37.5359,126.9088,150],[37.5315,126.9094,150],[37.5288,126.9103,150],[37.5261,126.9115,150],[37.5235,126.9133,150],[37.5214,126.9148,150],[37.519,126.9167,150],[37.5172,126.9195,150],[37.5159,126.9225,150],[37.5148,126.9259,150],[37.5144,126.9293,150],[37.5144,126.9328,150],[37.5151,126.9365,150],[37.5158,126.9396,150],[37.5165,126.9429,150],[37.5207,126.9476,150]]},{name:"\uC548\uC591\uCC9C",slope:1.2,points:[[37.5588,126.8785,130],[37.5548,126.8768,130],[37.5533,126.877,130],[37.5517,126.8779,130],[37.5477,126.8809,125],[37.5438,126.8852,125],[37.5353,126.8897,125],[37.5337,126.8897,120],[37.5314,126.8888,120],[37.5298,126.8873,120],[37.5284,126.885,120],[37.5271,126.8815,120],[37.5262,126.8805,120],[37.5247,126.8798,120],[37.5179,126.8799,115],[37.5165,126.8796,115],[37.515,126.8789,115],[37.508,126.8732,115],[37.4993,126.87,110],[37.4968,126.8696,110],[37.4891,126.8712,110],[37.4827,126.8731,105],[37.4779,126.8755,105],[37.4733,126.8782,105],[37.4606,126.8892,100],[37.4576,126.8914,100],[37.4522,126.8941,95],[37.4392,126.9,95],[37.4375,126.9003,95],[37.4357,126.9002,95],[37.4344,126.8999,90],[37.4308,126.898,90],[37.4298,126.8977,90],[37.4285,126.8976,90],[37.4243,126.8984,90],[37.4232,126.8983,90],[37.4219,126.8978,90],[37.4196,126.8964,90],[37.4178,126.8951,90],[37.4148,126.8923,85],[37.4116,126.8906,85],[37.4107,126.8906,85],[37.4094,126.8919,85],[37.4077,126.8941,85],[37.404,126.8955,85],[37.4034,126.8968,85],[37.4034,126.8977,85],[37.405,126.9034,80],[37.4075,126.9069,80],[37.4097,126.9146,80],[37.4099,126.9157,80],[37.4098,126.9164,80],[37.4095,126.9173,80],[37.4055,126.9216,75],[37.4042,126.9238,75],[37.3995,126.9296,75],[37.3973,126.9316,75],[37.394,126.939,70],[37.3934,126.9398,70],[37.392,126.9409,70],[37.3912,126.9411,70],[37.3894,126.9413,70],[37.388,126.9408,70],[37.3859,126.9412,70],[37.384,126.9402,70],[37.3818,126.9392,70],[37.3812,126.939,70],[37.3804,126.9393,70],[37.3788,126.9418,65],[37.3778,126.944,65],[37.3766,126.9459,65],[37.3761,126.9464,65],[37.3753,126.9466,65],[37.3737,126.9455,65],[37.3733,126.9455,65],[37.3726,126.9457,65],[37.371,126.947,65],[37.3699,126.947,65],[37.3686,126.9491,65],[37.3662,126.9517,60],[37.3661,126.9521,60],[37.3661,126.955,60],[37.3657,126.9558,60],[37.365,126.9561,60],[37.363,126.9563,60],[37.3605,126.9562,60],[37.3587,126.957,60],[37.3575,126.9586,60],[37.356,126.9612,60],[37.3555,126.9624,60],[37.3553,126.9648,60],[37.3543,126.9661,55],[37.3533,126.9686,55],[37.353,126.9689,55],[37.3509,126.9705,55],[37.3487,126.9708,55],[37.3482,126.9723,55],[37.3466,126.974,55],[37.3459,126.9741,55],[37.3453,126.9745,55],[37.3422,126.9768,55],[37.3412,126.9779,55],[37.3404,126.9782,50],[37.3401,126.9797,50],[37.3395,126.9799,50],[37.3389,126.9809,50],[37.3377,126.981,50],[37.3372,126.9806,50],[37.3359,126.9808,50],[37.3349,126.9801,50],[37.3341,126.9801,50],[37.3335,126.9804,50]]},{name:"\uB3C4\uB9BC\uCC9C",slope:2,points:[[37.5165,126.8796,40],[37.516,126.881,40],[37.5121,126.8896,40],[37.5103,126.8914,40],[37.5088,126.8925,40],[37.5071,126.8935,40],[37.5064,126.8936,40],[37.5029,126.8932,35],[37.5018,126.8929,35],[37.4974,126.8936,35],[37.4885,126.8969,35],[37.4872,126.8981,35],[37.4856,126.9007,35],[37.4852,126.9021,35],[37.485,126.9058,35],[37.4865,126.911,35],[37.4882,126.9144,35],[37.4894,126.9162,35],[37.4897,126.9173,30],[37.4894,126.92,30],[37.4886,126.9216,30],[37.4861,126.9235,30],[37.4816,126.9289,30],[37.4783,126.9324,30],[37.4778,126.9336,30],[37.4772,126.9366,30],[37.4769,126.9371,30],[37.4758,126.937,30],[37.4748,126.9361,30],[37.4743,126.9354,30],[37.4738,126.9337,30],[37.4734,126.9334,30],[37.4725,126.9333,30],[37.4717,126.9338,30],[37.4711,126.9354,30],[37.4706,126.9394,30],[37.4708,126.9424,25],[37.4707,126.9432,25],[37.4703,126.944,25],[37.4678,126.9472,25],[37.4652,126.9482,25],[37.4642,126.9481,25],[37.4616,126.949,25],[37.4611,126.9488,25],[37.4595,126.9474,25],[37.4571,126.9477,25]]},{name:"\uD64D\uC81C\uCC9C",slope:2,points:[[37.5551,126.8853,50],[37.5577,126.8909,50],[37.5592,126.8931,50],[37.5614,126.8978,45],[37.5616,126.8987,45],[37.5627,126.901,45],[37.5667,126.9151,45],[37.5753,126.926,40],[37.5785,126.9323,40],[37.5798,126.9357,35],[37.5807,126.9372,35],[37.5812,126.9376,35],[37.5816,126.9377,35],[37.5843,126.936,35],[37.5859,126.9354,35],[37.5876,126.9358,35],[37.5886,126.9367,35],[37.5907,126.9401,35],[37.5914,126.9414,35],[37.5925,126.9447,35],[37.5933,126.9458,30],[37.5949,126.9472,30],[37.597,126.9464,30],[37.5982,126.947,30],[37.5985,126.9475,30],[37.5984,126.9486,30],[37.5978,126.95,30],[37.5974,126.9504,30],[37.5961,126.9508,30],[37.5958,126.9512,30],[37.5959,126.9521,30],[37.5968,126.9535,30],[37.596,126.9548,30],[37.5959,126.9556,30],[37.5965,126.9562,30],[37.5985,126.9562,30],[37.5989,126.9565,30],[37.6006,126.9583,25],[37.6008,126.9588,25],[37.6009,126.9595,25],[37.6008,126.9603,25],[37.6002,126.962,25],[37.6002,126.9626,25],[37.6006,126.9626,25],[37.6014,126.9617,25],[37.6021,126.9615,25],[37.6032,126.9619,25],[37.6039,126.963,25]]},{name:"\uC911\uB791\uCC9C",slope:1,points:[[37.5375,127.023,130],[37.5415,127.0252,130],[37.5427,127.0265,130],[37.5458,127.0319,125],[37.5509,127.0379,125],[37.5522,127.0406,125],[37.5527,127.043,125],[37.553,127.0456,125],[37.5531,127.0484,125],[37.5527,127.0507,125],[37.5499,127.0607,120],[37.5498,127.0617,120],[37.5502,127.0631,120],[37.5509,127.064,120],[37.5571,127.0693,120],[37.5603,127.0723,115],[37.5707,127.0781,115],[37.5729,127.0784,115],[37.5801,127.0776,110],[37.5815,127.0767,110],[37.5882,127.0712,110],[37.5924,127.0704,110],[37.5958,127.0693,110],[37.5973,127.0696,105],[37.6007,127.0722,105],[37.6023,127.0726,105],[37.608,127.0716,105],[37.6154,127.0715,105],[37.62,127.0711,100],[37.6229,127.0703,100],[37.6244,127.0697,100],[37.6284,127.0652,100],[37.6323,127.0637,100],[37.6351,127.0605,95],[37.6375,127.0589,95],[37.6396,127.0562,95],[37.6408,127.0552,95],[37.642,127.0549,95],[37.6453,127.0557,95],[37.6465,127.0558,95],[37.6502,127.0543,95],[37.6557,127.054,90],[37.6605,127.0515,90],[37.6639,127.0512,90],[37.6648,127.0509,90],[37.6668,127.0496,90],[37.6685,127.0489,90],[37.6736,127.0492,85],[37.6778,127.0506,85],[37.6842,127.0522,85],[37.6849,127.0521,85],[37.6879,127.0501,85],[37.6887,127.0499,85],[37.6911,127.0501,85],[37.6929,127.0491,80],[37.6979,127.0485,80],[37.7009,127.0487,80],[37.704,127.0514,80],[37.7053,127.052,80],[37.707,127.0517,80],[37.7106,127.0503,80],[37.7117,127.0502,75],[37.7145,127.0508,75],[37.717,127.05,75],[37.718,127.0491,75],[37.7201,127.0491,75],[37.7228,127.05,75],[37.7246,127.0515,75],[37.7267,127.0522,75],[37.7284,127.0524,75],[37.7299,127.0539,70],[37.7304,127.0541,70],[37.7348,127.054,70],[37.7372,127.0532,70],[37.7407,127.0541,70],[37.7435,127.0544,70],[37.7446,127.0539,70],[37.7492,127.0504,65],[37.7517,127.0474,65],[37.7525,127.0467,65],[37.7556,127.0454,65],[37.7573,127.0453,65],[37.7599,127.0444,65],[37.7626,127.0451,65],[37.7656,127.0467,65],[37.7703,127.0462,60],[37.7719,127.0458,60],[37.7729,127.0462,60],[37.7746,127.0478,60],[37.7756,127.0484,60],[37.781,127.0488,60],[37.7821,127.0483,60],[37.7826,127.0477,60],[37.7832,127.0476,60],[37.7844,127.0489,60],[37.7856,127.0496,60],[37.7863,127.0498,60],[37.7877,127.0495,55],[37.7882,127.0497,55],[37.7892,127.0505,55],[37.7907,127.0504,55],[37.7928,127.0494,55],[37.794,127.0493,55],[37.7954,127.0487,55],[37.798,127.0484,55],[37.7985,127.0473,55],[37.7991,127.0471,55],[37.8028,127.0465,55],[37.8038,127.0447,55],[37.8041,127.0428,50],[37.8045,127.0417,50],[37.8042,127.0403,50],[37.8044,127.0398,50],[37.8044,127.0374,50],[37.8046,127.0362,50],[37.805,127.0353,50],[37.8049,127.0339,50],[37.8055,127.0326,50],[37.8063,127.0319,50]]},{name:"\uCCAD\uACC4\uCC9C",slope:1.5,points:[[37.5527,127.0507,40],[37.5543,127.0518,40],[37.5565,127.0522,40],[37.5582,127.0519,40],[37.568,127.0471,35],[37.5694,127.0463,35],[37.5701,127.0457,35],[37.5711,127.0437,35],[37.5722,127.0406,35],[37.5724,127.037,35],[37.572,127.0355,35],[37.5715,127.0346,35],[37.5702,127.0326,35],[37.5697,127.0309,35],[37.5699,127.0296,35],[37.5718,127.0228,30],[37.5719,127.0219,30],[37.5716,127.0203,30],[37.5702,127.0175,30],[37.5697,127.0156,30],[37.5698,127.0093,30],[37.5696,127.0018,30],[37.5687,126.9968,30],[37.5681,126.9887,25],[37.5681,126.9867,25],[37.5688,126.9834,25],[37.5691,126.9786,25]]},{name:"\uD0C4\uCC9C",slope:1,points:[[37.5243,127.0674,120],[37.5195,127.0672,120],[37.5059,127.0693,115],[37.5048,127.0696,115],[37.5037,127.0702,115],[37.5031,127.0708,115],[37.5017,127.0733,115],[37.5016,127.077,115],[37.5009,127.0809,115],[37.4998,127.0851,110],[37.4991,127.0863,110],[37.4975,127.0903,110],[37.4978,127.0915,110],[37.4962,127.0965,110],[37.4952,127.0992,110],[37.4942,127.1007,110],[37.4932,127.1025,110],[37.4921,127.1054,110],[37.4914,127.1063,110],[37.4892,127.1079,105],[37.4878,127.1093,105],[37.4843,127.1121,105],[37.4826,127.1125,105],[37.4811,127.1134,105],[37.4808,127.1142,105],[37.4799,127.115,105],[37.479,127.1157,105],[37.478,127.116,105],[37.4767,127.1176,105],[37.4755,127.1186,105],[37.4739,127.1188,105],[37.4688,127.1226,100],[37.4678,127.123,100],[37.4664,127.1225,100],[37.4641,127.1203,100],[37.4596,127.118,100],[37.4579,127.1175,100],[37.4557,127.1174,100],[37.4545,127.1176,100],[37.4499,127.1175,95],[37.4471,127.1178,95],[37.4447,127.1176,95],[37.4426,127.1178,95],[37.4386,127.1194,95],[37.4335,127.1179,95],[37.4313,127.1179,95],[37.4285,127.1171,90],[37.4237,127.1177,90],[37.4212,127.1177,90],[37.417,127.1191,90],[37.4109,127.1232,90],[37.407,127.1247,85],[37.4001,127.1247,85],[37.3995,127.1249,85],[37.3941,127.1246,85],[37.3856,127.1169,80],[37.3824,127.1155,80],[37.3794,127.1116,80],[37.3774,127.1094,80],[37.3754,127.1089,80],[37.3716,127.1088,80],[37.3699,127.109,75],[37.3602,127.1087,75],[37.3587,127.1089,75],[37.3573,127.1108,75],[37.3563,127.1129,75],[37.3532,127.118,75],[37.3523,127.1204,70],[37.3514,127.1211,70],[37.3462,127.121,70],[37.3453,127.1206,70],[37.3431,127.1202,70],[37.3421,127.1193,70],[37.3416,127.1185,70],[37.341,127.1154,70],[37.3404,127.1141,70],[37.3393,127.1127,70],[37.338,127.1123,70],[37.3371,127.1123,70],[37.3321,127.1134,65],[37.3314,127.1132,65],[37.3281,127.1112,65],[37.3273,127.1111,65],[37.3264,127.1114,65],[37.3262,127.1112,65],[37.3253,127.1115,65],[37.3245,127.1112,65],[37.324,127.1105,65],[37.323,127.1098,65],[37.3212,127.1079,65],[37.3204,127.1059,65],[37.3198,127.1053,65],[37.3188,127.1048,65],[37.3153,127.1048,60],[37.312,127.1042,60],[37.3028,127.1042,60],[37.3014,127.1055,60],[37.2979,127.1073,60],[37.2959,127.1089,55],[37.2949,127.1112,55],[37.2944,127.1119,55],[37.2936,127.1123,55],[37.2922,127.1154,55],[37.2916,127.1229,55],[37.2911,127.1236,55],[37.2906,127.1267,55],[37.2916,127.1291,55],[37.2917,127.1305,55],[37.2899,127.1336,50],[37.2904,127.1365,50],[37.29,127.1376,50],[37.2901,127.1394,50],[37.2903,127.1402,50],[37.2902,127.1411,50],[37.2898,127.1424,50],[37.2905,127.1446,50]]},{name:"\uC591\uC7AC\uCC9C",slope:2,points:[[37.5017,127.0733,40],[37.5004,127.0732,40],[37.5,127.073,40],[37.4974,127.0738,40],[37.4955,127.0735,40],[37.4937,127.0719,40],[37.4916,127.0695,40],[37.4908,127.0683,40],[37.4903,127.0668,40],[37.4891,127.0599,40],[37.4888,127.0588,40],[37.4883,127.0577,40],[37.4806,127.0447,35],[37.475,127.0399,35],[37.4739,127.0376,35],[37.473,127.0339,35],[37.4719,127.0324,35],[37.4704,127.031,35],[37.4679,127.029,35],[37.4642,127.0302,35],[37.4584,127.0258,35],[37.456,127.0201,35],[37.4553,127.0159,30],[37.4556,127.0136,30],[37.4555,127.0123,30],[37.4551,127.0089,30],[37.4548,127.0079,30],[37.4533,127.0055,30],[37.4527,127.0037,30],[37.4522,127.0033,30],[37.4505,127.0037,30],[37.4498,127.0032,30],[37.449,127.0003,30],[37.4484,126.9993,30],[37.4466,126.998,30],[37.4454,126.9966,30]]},{name:"\uCC3D\uB989\uCC9C",slope:1.5,points:[[37.5891,126.8249,50],[37.5921,126.8307,50],[37.5954,126.8322,50],[37.5965,126.8333,50],[37.5971,126.8333,50],[37.5973,126.8338,50],[37.5973,126.8405,50],[37.597,126.8417,50],[37.597,126.8428,45],[37.5971,126.8444,45],[37.5975,126.845,45],[37.5976,126.8464,45],[37.5978,126.8469,45],[37.5982,126.8472,45],[37.5996,126.8477,45],[37.6021,126.8499,45],[37.6026,126.8513,45],[37.604,126.8532,45],[37.605,126.854,45],[37.6051,126.8544,45],[37.6064,126.8559,45],[37.6067,126.856,45],[37.608,126.8578,45],[37.6085,126.8582,45],[37.6093,126.8584,45],[37.6097,126.8589,45],[37.6099,126.8595,45],[37.6113,126.8615,45],[37.6119,126.8619,45],[37.6126,126.8629,45],[37.6135,126.8647,45],[37.6148,126.8663,45],[37.6157,126.869,45],[37.6177,126.8706,45],[37.6187,126.8725,45],[37.6193,126.8729,45],[37.6201,126.8727,40],[37.621,126.8734,40],[37.6226,126.8741,40],[37.6231,126.8739,40],[37.6245,126.8743,40],[37.6254,126.8749,40],[37.6295,126.8763,40],[37.6337,126.8748,40],[37.6412,126.8768,40],[37.644,126.8796,40],[37.6478,126.8855,40],[37.6484,126.8878,40],[37.6499,126.8913,35],[37.6503,126.893,35],[37.6505,126.8932,35],[37.6513,126.8955,35],[37.6515,126.8969,35],[37.6511,126.8991,35],[37.6502,126.9021,35],[37.6502,126.9025,35],[37.6491,126.9059,35],[37.6488,126.9075,35],[37.6481,126.9098,35],[37.6477,126.9108,35],[37.6451,126.9142,35],[37.6451,126.9153,35],[37.6457,126.9219,35],[37.6459,126.923,35],[37.647,126.9249,35],[37.6477,126.9258,35],[37.6493,126.9273,35],[37.6502,126.9286,35],[37.6505,126.9293,35],[37.6506,126.931,30],[37.6505,126.9333,30],[37.6509,126.9358,30],[37.6525,126.9372,30],[37.6559,126.9394,30],[37.6568,126.9403,30],[37.6578,126.9424,30],[37.6588,126.9462,30],[37.6589,126.9473,30]]},{name:"\uAD74\uD3EC\uCC9C",slope:.5,points:[[37.617,126.7855,50],[37.6099,126.786,50],[37.6092,126.7855,50],[37.608,126.7855,50],[37.6072,126.7852,50],[37.6055,126.7869,50],[37.6048,126.7879,50],[37.6013,126.784,50],[37.5998,126.7815,45],[37.5988,126.7795,45],[37.5981,126.7789,45],[37.5971,126.7787,45],[37.5962,126.7791,45],[37.5957,126.7796,45],[37.5942,126.7824,45],[37.5933,126.7826,45],[37.5893,126.7773,45],[37.5876,126.779,45],[37.5869,126.7801,45],[37.582,126.7782,45],[37.5798,126.7763,45],[37.5778,126.7758,45],[37.5747,126.7725,45],[37.5723,126.7708,40],[37.5708,126.7692,40],[37.5684,126.7686,40],[37.5677,126.7673,40],[37.5659,126.768,40],[37.5646,126.7681,40],[37.5546,126.7669,40],[37.5536,126.7666,40],[37.5515,126.7652,40],[37.5474,126.7635,40],[37.5439,126.7628,40],[37.5392,126.761,40],[37.5372,126.7605,35],[37.5288,126.76,35],[37.5194,126.7601,35],[37.5192,126.7604,35],[37.5188,126.7603,35],[37.5179,126.7594,35],[37.5172,126.7581,35],[37.5147,126.7491,35],[37.5146,126.7476,35],[37.5153,126.7444,35],[37.5152,126.7427,35],[37.5132,126.7393,30],[37.5121,126.7355,30],[37.5109,126.7343,30],[37.5104,126.7334,30],[37.5089,126.7268,30],[37.5088,126.7222,30],[37.5078,126.721,30]]}]};var lu=Object.freeze({cover:.25,low:.15,mid:.1,high:.15,code:1,windSpeed:3,windDir:290}),Hy=1800*1e3,Wy=300*1e3,Xy=60*1e3;function qy(i){return`https://api.open-meteo.com/v1/forecast?latitude=${i.lat.toFixed(2)}&longitude=${i.lon.toFixed(2)}&hourly=cloud_cover,cloud_cover_low,cloud_cover_mid,cloud_cover_high,weather_code,wind_speed_10m,wind_direction_10m&past_days=2&forecast_days=3&wind_speed_unit=ms&timezone=Asia%2FSeoul`}function l0(i,e){let t=i&&i.hourly;if(!t||!Array.isArray(t.time))return null;let n=-1,s=1/0;for(let l=0;l<t.time.length;l++){let c=Math.abs(Date.parse(`${t.time[l]}:00+09:00`)-e);c<s&&(s=c,n=l)}if(n<0||!(s<=5400*1e3))return null;let r=l=>{let c=t[l]?.[n];return Number.isFinite(c)?Math.max(0,Math.min(1,c/100)):null},o=(l,c)=>Number.isFinite(t[l]?.[n])?t[l][n]:c,a=r("cloud_cover");return a==null?null:{cover:a,low:r("cloud_cover_low")??a,mid:r("cloud_cover_mid")??0,high:r("cloud_cover_high")??0,code:o("weather_code",0),windSpeed:o("wind_speed_10m",3),windDir:o("wind_direction_10m",270)}}function Yy(i){let e=Math.max(0,Math.min(1,i/100));return{...lu,cover:e,low:e,mid:e*.6,high:e*.4,code:e>.85?3:e>.4?2:e>.1?1:0}}function c0({params:i,time:e,site:t,fetchFn:n=globalThis.fetch}){let s={...lu,source:"default",update:f},r={...lu},o=null,a=0,l=0,c=!0,u=i.clouds==null&&!i.capture&&typeof n=="function";i.clouds!=null&&(r=Yy(i.clouds),Object.assign(s,r,{source:"param"}));async function h(){a=Date.now()+Wy;try{let d=await n(qy(t),{cache:"no-store"});if(!d.ok)return;let p=await d.json();if(!l0(p,e.now().getTime()))return;o=p,a=Date.now()+Hy,l=0}catch{}}function f(d){if(u&&Date.now()>=a&&h(),o&&Date.now()>=l){l=Date.now()+Xy;let m=l0(o,e.now().getTime());m&&(r=m,s.source="live",s.code=m.code,c&&(Object.assign(s,m),c=!1))}let p=1-Math.exp(-Math.max(0,d)/20);for(let m of["cover","low","mid","high","windSpeed"])s[m]+=(r[m]-s[m])*p;let v=(r.windDir-s.windDir+540)%360-180;s.windDir=(s.windDir+v*p+360)%360}return s}function h0(i={}){let e=new Map(Object.entries(i)),t=new Map,n=[];function s(r,o){let a=t.get(r);if(a)for(let l of[...a])l(o,r);for(let l of[...n])r.startsWith(l.prefix)&&l.fn(o,r)}return{get(r){return e.get(r)},has(r){return e.has(r)},set(r,o){return e.has(r)&&Object.is(e.get(r),o)?!1:(e.set(r,o),s(r,o),!0)},on(r,o){if(r.endsWith("*")){let l={prefix:r.slice(0,-1),fn:o};return n.push(l),()=>{let c=n.indexOf(l);c>=0&&n.splice(c,1)}}let a=t.get(r);return a||t.set(r,a=new Set),a.add(o),()=>a.delete(o)},keys(r=""){return[...e.keys()].filter(o=>o.startsWith(r))}}}var Zy=3;function u0(i,e={},t=90){let n={};for(let o of i.DOORS){let a=!!o.open,l=i.WALLS.find(c=>c.id===o.wall);e.door&&l&&!l.exterior&&!o.locked&&(a=e.door==="open"),n[`door.${o.id}.open`]=a,n[`door.${o.id}.locked`]=!!o.locked,n[`door.${o.id}.t`]=a?1:0}let s=t<Zy,r=e.lights?e.lights==="on":s;for(let o of i.LIGHTS)n[`light.${o.id}.on`]=r;for(let o of i.WINDOWS){if(!o.blind)continue;let a={open:1,half:.5,closed:0}[e.blinds];n[`blind.${o.id}.raised`]=a??o.blind.raised,n[`blind.${o.id}.tiltDeg`]=o.blind.tiltDeg}return n}var Ky=3e4;function d0({start:i=null,speed:e=1,clock:t=()=>Date.now()}={}){let n=i==null&&e===1,s=i?i.getTime():t(),r=e,o=t(),a=new Set,l=()=>{let c=new Date(n?t():s);for(let u of[...a])u(c)};return{now(){return new Date(n?t():s)},set(c){s=c.getTime(),n=!1,l()},followReal(){n=!0,r=1,o=t(),l()},get speed(){return r},set speed(c){let u=Number.isFinite(c)?c:1;u!==r&&(n&&(s=t(),n=!1),r=u)},get isReal(){return n},update(c){if(n){let u=t();Math.abs(u-o)>Ky&&l(),o=u;return}r!==0&&c>0&&(s+=c*r*1e3)},onJump(c){return a.add(c),()=>a.delete(c)}}}var Ns=i=>String(i).padStart(2,"0");function f0(i,e=!1){let t=Mi(i),n=t.hour<12?"\uC624\uC804":"\uC624\uD6C4",s=t.hour%12===0?12:t.hour%12;return`${n} ${s}:${Ns(t.minute)}${e?":"+Ns(t.second):""}`}function p0(i,e=!1){let t=Mi(i),n=`${t.year}-${Ns(t.month)}-${Ns(t.day)}T${Ns(t.hour)}:${Ns(t.minute)}`;return e?`${n}:${Ns(t.second)}`:n}var jy={low:{pixelRatio:1,maxPixels:14e5,minPixelRatio:.75,antialias:!1,sunShadowSize:2048,lampShadowSize:512},mid:{pixelRatio:1.5,maxPixels:32e5,minPixelRatio:1,antialias:!0,sunShadowSize:4096,lampShadowSize:1024},high:{pixelRatio:2,maxPixels:6e6,minPixelRatio:1,antialias:!0,sunShadowSize:4096,lampShadowSize:1024}};function Jy(i,e=globalThis.navigator){return i.quality?i.quality:i.capture?"high":!!e&&(e.maxTouchPoints||0)>1?"mid":"high"}function m0(i,e){let t=Jy(e),n={tier:t,...jy[t]},s=new Ql({canvas:i,antialias:n.antialias&&e.post===!1,alpha:!1,stencil:!1,powerPreference:"high-performance",preserveDrawingBuffer:!!e.capture});s.outputColorSpace=Gt,s.toneMapping=Cs,s.toneMappingExposure=1,s.shadowMap.enabled=!0,s.shadowMap.type=Es,s.shadowMap.autoUpdate=!1,s.shadowMap.needsUpdate=!0;let r=s.getContext(),o=new Fe,a=1,l=1,c=0,u=0,h=!0,f=!1;function d(b,w){if(e.dpr!=null)return Math.min(e.dpr,3);if(e.capture)return 1;let g=globalThis.devicePixelRatio||1,_=Math.sqrt(n.maxPixels/Math.max(1,b*w)),P=Math.min(g,n.pixelRatio,2,_)*l;return Math.max(Math.min(n.minPixelRatio,g),P)}function p(b=!1){let w=Math.max(1,Math.floor(i.clientWidth||globalThis.innerWidth||1)),g=Math.max(1,Math.floor(i.clientHeight||globalThis.innerHeight||1)),_=d(w,g);return!b&&w===c&&g===u&&_===a?!1:(c=w,u=g,a=_,s.setPixelRatio(_),s.setSize(w,g,!1),!0)}let v=()=>{h=!0};globalThis.addEventListener?.("resize",v),globalThis.addEventListener?.("orientationchange",v);let m=typeof ResizeObserver<"u"?new ResizeObserver(v):null;m?.observe(i);let x=new Set;i.addEventListener("webglcontextlost",b=>{b.preventDefault(),f=!0}),i.addEventListener("webglcontextrestored",()=>{f=!1,h=!0,s.shadowMap.needsUpdate=!0;for(let b of x)b()});let y=0,M=0,S=0;return{renderer:s,quality:n,gl:r,get pixelRatio(){return a},get contextLost(){return f},get cssSize(){return{width:c,height:u}},render(b,w){if(f)return;h&&(h=!1,p());let g=c/u;w.isPerspectiveCamera&&Math.abs(w.aspect-g)>1e-6&&(w.aspect=g,w.updateProjectionMatrix()),s.render(b,w)},resize:p,requestShadowUpdate(){s.shadowMap.needsUpdate=!0},stats(){let b=s.info;return{calls:b.render.calls,triangles:b.render.triangles,geometries:b.memory.geometries,textures:b.memory.textures,programs:b.programs?b.programs.length:0}},adapt(b){if(e.capture||e.dpr!=null||e.quality||(M+=b,S++,M<1e3))return;let w=M/S;M=0,S=0,y=w>36?y+1e3:0,y>=3e3&&l>.5&&(y=0,l=Math.max(.5,l*.85),h=!0)},onContextRestored(b){return x.add(b),()=>x.delete(b)},getDrawingBufferSize(){return s.getDrawingBufferSize(o).clone()},dispose(){globalThis.removeEventListener?.("resize",v),globalThis.removeEventListener?.("orientationchange",v),m?.disconnect(),s.dispose()}}}var cu={wall:{color:15526886,roughness:.92,dithering:!0},ceiling:{color:15855852,roughness:.96,dithering:!0,shadowSide:an},floor:{color:13216384,roughness:.48,dithering:!0},baseboard:{color:14473940,roughness:.4},moulding:{color:15658473,roughness:.6},exterior:{color:12170152,roughness:.9,shadowSide:an},doorLeaf:{color:15790058,roughness:.5},doorFrame:{color:15658472,roughness:.5},metalHandle:{color:13224390,roughness:.38,metalness:1},chrome:{color:15132390,roughness:.08,metalness:1},windowFrame:{color:15921902,roughness:.38},glass:{color:263942,roughness:.03,metalness:0,transparent:!0,opacity:.08,depthWrite:!1,side:an,envMapIntensity:1},blindSlat:{color:15658730,roughness:.55,side:an},furnitureWhite:{color:15790059,roughness:.5},mirrorFrame:{color:11842221,roughness:.45},mattress:{color:15328990,roughness:.95},bedding:{color:14803942,roughness:.95},pillow:{color:15921645,roughness:.95},chairFabric:{color:3882563,roughness:.96},plasticDark:{color:2039843,roughness:.5},plasticWhite:{color:15592938,roughness:.42},lampBody:{color:15724524,roughness:.42},bookCover:{color:16777215,roughness:.78},laptopBody:{color:11119535,roughness:.38,metalness:.25},laptopScreen:{color:789776,roughness:.18},laptopKeys:{color:2829617,roughness:.6},ledDiffuser:{color:16053490,roughness:.6,emissive:16777215,emissiveIntensity:0},lampFrame:{color:14605526,roughness:.45},gasket:{color:5593180,roughness:.8},latch:{color:13224389,roughness:.32,metalness:.3},insectScreen:{color:2763822,roughness:.9,transparent:!0,opacity:.3,depthWrite:!1,side:an},switchPlate:{color:15987696,roughness:.38},switchLed:{color:3811868,roughness:.5,emissive:16751178,emissiveIntensity:0}},g0=Object.freeze(Object.keys(cu));function x0(){let i=new Map,e=new Set;function t(n){let s=cu[n];if(!s)throw new Error(`'${n}'\uC774\uB77C\uB294 \uC7AC\uC9C8\uC740 \uC5C6\uC5B4\uC694. \uC4F8 \uC218 \uC788\uB294 \uC774\uB984: ${g0.join(", ")}`);let r=new Fn(s);return r.name=n,r}return{get(n){let s=i.get(n);return s||(s=t(n),i.set(n,s)),s},clone(n){let s=this.get(n).clone();return s.name=`${n} (\uC0AC\uBCF8)`,e.add(s),s},has(n){return n in cu},names(){return g0},dispose(){for(let n of i.values())n.dispose();for(let n of e)n.dispose();i.clear(),e.clear()}}}var Qy=["\uC77C\uC694\uC77C","\uC6D4\uC694\uC77C","\uD654\uC694\uC77C","\uC218\uC694\uC77C","\uBAA9\uC694\uC77C","\uAE08\uC694\uC77C","\uD1A0\uC694\uC77C"];function v0(i){let e=Mi(i),t=Qy[new Date(Date.UTC(e.year,e.month-1,e.day)).getUTCDay()],n=e.hour<12?"\uC624\uC804":"\uC624\uD6C4",s=e.hour%12===0?12:e.hour%12;return`${e.month}\uC6D4 ${e.day}\uC77C ${t} ${n} ${s}:${String(e.minute).padStart(2,"0")}`}function y0({fromUrl:i,isReal:e,speed:t}){if(e)return null;let n=[];return i&&n.push("\uC8FC\uC18C\uB85C \uC815\uD55C \uC2DC\uAC01\uC774\uC5D0\uC694"),t===0?n.push("\uC2DC\uAC04\uC774 \uBA48\uCDB0 \uC788\uC5B4\uC694"):t!==1&&Number.isFinite(t)&&n.push(`\uC2DC\uAC04\uC774 ${Number(t.toFixed(2))}\uBC30\uB85C \uD758\uB7EC\uC694`),n.length===0&&n.push("\uC2E4\uC81C \uC2DC\uAC01\uACFC \uB2EC\uB77C\uC694"),n.join(" \xB7 ")}var _0="room-hud-style",$y=`
.room-hud {
  position: absolute;
  inset: 0;
  z-index: 5;
  overflow: hidden;
  pointer-events: none;
  -webkit-user-select: none;
  user-select: none;
  -webkit-touch-callout: none;
  font-family: -apple-system, BlinkMacSystemFont, 'Apple SD Gothic Neo', 'Pretendard', 'Noto Sans KR',
    'Malgun Gothic', system-ui, sans-serif;
  font-size: 15px;
  line-height: 1.45;
  color: rgba(255, 255, 255, 0.94);
  word-break: keep-all;
  --room-hud-bg: rgba(22, 22, 24, 0.56);
  --room-hud-left: max(14px, env(safe-area-inset-left, 0px));
  --room-hud-right: max(14px, env(safe-area-inset-right, 0px));
  --room-hud-top: max(12px, env(safe-area-inset-top, 0px));
  --room-hud-bottom: max(22px, env(safe-area-inset-bottom, 0px));
}
.room-hud[hidden] {
  display: none;
}
.room-hud-pill {
  background: var(--room-hud-bg);
  border-radius: 999px;
  box-shadow: 0 0 0 1px rgba(255, 255, 255, 0.07);
}

/* \uC2DC\uACC4: \uC67C\uCABD \uC704 \uAD6C\uC11D\uC5D0 \uC791\uAC8C */
.room-hud-clock {
  position: absolute;
  top: var(--room-hud-top);
  left: var(--room-hud-left);
  max-width: calc(100% - var(--room-hud-left) - var(--room-hud-right));
  display: flex;
  flex-direction: column;
  align-items: flex-start;
  gap: 4px;
  font-size: 13px;
  font-variant-numeric: tabular-nums;
}
.room-hud-clock-text {
  padding: 4px 11px;
  background: rgba(22, 22, 24, 0.42);
  color: rgba(255, 255, 255, 0.88);
}
.room-hud-clock-note {
  padding: 2px 11px;
  font-size: 11.5px;
  background: rgba(22, 22, 24, 0.32);
  color: rgba(255, 255, 255, 0.72);
}
.room-hud-clock-note:empty {
  display: none;
}

/* \uC870\uC900\uC810: \uB9C8\uC6B0\uC2A4\uB97C \uBD99\uC7A1\uACE0 \uC788\uC744 \uB54C\uB9CC */
.room-hud-crosshair {
  position: absolute;
  left: 50%;
  top: 50%;
  width: 5px;
  height: 5px;
  margin: -2.5px 0 0 -2.5px;
  border-radius: 50%;
  background: rgba(255, 255, 255, 0.9);
  box-shadow: 0 0 0 1.5px rgba(0, 0, 0, 0.4);
  opacity: 0;
  transition: opacity 0.15s ease;
}
.room-hud-crosshair.is-on {
  opacity: 1;
}

/* \uC4F8 \uC218 \uC788\uB294 \uBB3C\uAC74\uC758 \uC774\uB984\uD45C: \uC870\uC900\uC810 \uBC14\uB85C \uC544\uB798 */
.room-hud-prompt {
  position: absolute;
  left: 50%;
  top: calc(50% + 22px);
  transform: translateX(-50%);
  max-width: 80%;
  padding: 4px 12px;
  font-size: 14px;
  white-space: nowrap;
  opacity: 0;
  transition: opacity 0.12s ease;
}
.room-hud-prompt.is-on {
  opacity: 1;
}

/* \uC190\uC5D0 \uB4E0 \uBB3C\uAC74\uC758 \uBC84\uD2BC \uC904(\uCC45 \uD3B4\uAE30, \uD544\uAE30 \uB4F1) */
.room-hud-actions {
  display: flex;
  flex-wrap: wrap;
  justify-content: center;
  gap: 8px;
}
.room-hud-actions:empty {
  display: none;
}
.room-hud-action {
  pointer-events: auto;
  appearance: none;
  -webkit-appearance: none;
  border: 0;
  color: rgba(255, 255, 255, 0.95);
  font: inherit;
  font-size: 15px;
  min-height: 40px;
  padding: 8px 16px;
  display: inline-flex;
  align-items: center;
  gap: 7px;
  cursor: pointer;
  touch-action: manipulation;
  -webkit-user-select: none;
  user-select: none;
}
.room-hud-action.is-active {
  background: rgba(255, 255, 255, 0.9);
  color: #1b1d22;
}
.room-hud-action:disabled {
  opacity: 0.4;
  cursor: default;
}
.room-hud-action-dot {
  width: 11px;
  height: 11px;
  border-radius: 50%;
  box-shadow: 0 0 0 1.5px rgba(255, 255, 255, 0.85);
}

/* \uC544\uB798 \uAC00\uC6B4\uB370: \uC54C\uB9BC\uACFC \uCC98\uC74C \uC548\uB0B4 */
.room-hud-bottom {
  position: absolute;
  left: var(--room-hud-left);
  right: var(--room-hud-right);
  bottom: var(--room-hud-bottom);
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 10px;
  text-align: center;
}
.room-hud-toast,
.room-hud-hint {
  max-width: min(100%, 720px);
  padding: 8px 18px;
  border-radius: 20px;
  opacity: 0;
  transition: opacity 0.35s ease;
}
.room-hud-toast.is-on,
.room-hud-hint.is-on {
  opacity: 1;
}
.room-hud-toast {
  white-space: pre-line; /* \uC5EC\uB7EC \uC54C\uB9BC\uC744 \uC904\uC744 \uBC14\uAFD4 \uD55C \uBC88\uC5D0 \uBCF4\uC5EC\uC694 */
}
.room-hud-toast:empty {
  display: none;
}
.room-hud-hint {
  font-size: 14.5px;
  color: rgba(255, 255, 255, 0.9);
  transition-duration: 0.6s;
}
.room-hud-hint[hidden] {
  display: none;
}

/* \uAC77\uB294 \uC190\uC7A1\uC774(\uD130\uCE58) */
.room-hud-stick {
  position: absolute;
  left: 0;
  top: 0;
  width: 0;
  height: 0;
  opacity: 0;
  transition: opacity 0.14s ease;
  will-change: transform, opacity;
}
.room-hud-stick.is-on {
  opacity: 1;
}
.room-hud-stick-base,
.room-hud-stick-knob {
  position: absolute;
  left: 0;
  top: 0;
  border-radius: 50%;
  box-sizing: border-box;
}
.room-hud-stick-base {
  background: rgba(22, 22, 24, 0.2);
  border: 1.5px solid rgba(255, 255, 255, 0.5);
  box-shadow: 0 0 0 1px rgba(0, 0, 0, 0.22);
}
.room-hud-stick-knob {
  width: 46px;
  height: 46px;
  margin: -23px 0 0 -23px;
  background: rgba(255, 255, 255, 0.78);
  box-shadow: 0 1px 5px rgba(0, 0, 0, 0.4);
  will-change: transform;
}

/* \uD130\uCE58 \uD654\uBA74: \uC67C\uCABD \uC544\uB798 \uC774\uB3D9 \uB9C9\uB300\uC640 \uC624\uB978\uCABD \uC544\uB798 \uBC84\uD2BC\uC744 \uD53C\uD574\uC11C \uC548\uB0B4\uC640 \uC54C\uB9BC\uC744 \uB193\uC544\uC694. */
@media (pointer: coarse) {
  .room-hud-bottom {
    left: calc(var(--room-hud-left) + 190px);
    right: calc(var(--room-hud-right) + 100px);
  }
}

@media (max-width: 520px) {
  .room-hud {
    font-size: 14px;
  }
  .room-hud-hint {
    font-size: 13.5px;
  }
}
`;function M0(i=document){if(i.getElementById(_0))return;let e=i.createElement("style");e.id=_0,e.textContent=$y,i.head.appendChild(e)}var e_="\uC67C\uCABD \uC544\uB798 \uC774\uB3D9 \uB9C9\uB300\uB97C \uB04C\uBA74 \uAC78\uC5B4\uC694 \xB7 \uB2EC\uB9AC\uB824\uBA74 \uB2EC\uB9AC\uAE30 \uBC84\uD2BC\uC744 \uCF1C\uC694 \xB7 \uADF8 \uBC16\uC758 \uD654\uBA74\uC744 \uB04C\uBA74 \uB458\uB7EC\uBD10\uC694 \xB7 \uBB3C\uAC74\uC744 \uD1A1 \uB204\uB974\uBA74 \uC4F8 \uC218 \uC788\uC5B4\uC694",t_="\uD654\uBA74\uC744 \uB204\uB974\uBA74 \uC2DC\uC791\uD574\uC694 \xB7 W A S D\uB85C \uAC78\uC5B4\uC694 \xB7 Shift\uB97C \uB204\uB978 \uCC44 \uAC78\uC73C\uBA74 \uB2EC\uB824\uC694 \xB7 \uB9C8\uC6B0\uC2A4\uB85C \uB458\uB7EC\uBD10\uC694 \xB7 \uB204\uB974\uAC70\uB098 E \uD0A4\uB85C \uBB3C\uAC74\uC744 \uC368\uC694 \xB7 C \uC218\uADF8\uB9AC\uAE30 \xB7 \uC2A4\uD398\uC774\uC2A4 \uC810\uD504",n_=1500,i_=600,s_=350;function hu(i=window){let e=n=>typeof i.matchMedia=="function"&&i.matchMedia(n).matches;return e("(pointer: coarse)")?!0:(i.navigator?.maxTouchPoints??0)>0&&!e("(pointer: fine)")}function Gn(i,e,t,n="div"){let s=i.createElement(n);return s.className=e,t?.appendChild(s),s}function r_(){return{toast(){},setPrompt(){},setVisible(){},update(){},setCrosshair(){},setStick(){},noteInput(){},setActions(){}}}function S0(i){let e=i.params??{};if(e.capture===!0||e.hud===!1||typeof document>"u")return r_();let n=document;M0(n);let s=n.getElementById("ui")??n.body,r=Gn(n,"room-hud",s);s===n.body&&(r.style.position="fixed");let o=Gn(n,"room-hud-clock",r),a=Gn(n,"room-hud-clock-text room-hud-pill",o),l=Gn(n,"room-hud-clock-note room-hud-pill",o),c="";function u(){let C=i.time;if(!C)return;let U=C.now(),N=y0({fromUrl:e.time!=null,isReal:C.isReal!==!1,speed:C.speed??1})??"",F=`${Math.floor(U.getTime()/6e4)}|${N}`;F!==c&&(c=F,a.textContent=v0(U),l.textContent=N)}let h=Gn(n,"room-hud-crosshair",r),f=Gn(n,"room-hud-prompt room-hud-pill",r),d=null,p=Gn(n,"room-hud-bottom",r),v=Gn(n,"room-hud-actions",p),m="",x=new Map,y=Gn(n,"room-hud-toast room-hud-pill",p);y.setAttribute("role","status"),y.setAttribute("aria-live","polite");let M=0,S=0,b=Gn(n,"room-hud-hint room-hud-pill is-on",p);b.textContent=hu()?e_:t_;let w="shown",g=0,_=Gn(n,"room-hud-stick",r),P=Gn(n,"room-hud-stick-base",_),T=Gn(n,"room-hud-stick-knob",_),E=0;return u(),{toast(C,U=2200){if(clearTimeout(M),clearTimeout(S),C==null||C===""){y.classList.remove("is-on"),y.textContent="";return}y.textContent=String(C),y.offsetWidth,y.classList.add("is-on"),M=setTimeout(()=>{y.classList.remove("is-on"),S=setTimeout(()=>y.textContent="",s_+50)},Math.max(300,U))},setActions(C,U="default"){Array.isArray(C)&&C.length?x.set(U,C):x.delete(U);let N=[...x.values()].flat(),F=JSON.stringify(N.map(G=>[G.text,G.label,G.dot,!!G.active,!!G.disabled]));if(F===m){N.forEach((G,O)=>{v.children[O]&&(v.children[O]._press=G.onPress)});return}m=F,v.replaceChildren();for(let G of N){let O=n.createElement("button");if(O.type="button",O.className="room-hud-action room-hud-pill"+(G.active?" is-active":""),O.disabled=!!G.disabled,G.dot){let K=n.createElement("span");K.className="room-hud-action-dot",K.style.background=G.dot,O.appendChild(K)}O.appendChild(n.createTextNode(G.text)),O.setAttribute("aria-label",G.label??G.text),O._press=G.onPress,O.addEventListener("pointerdown",K=>{K.preventDefault(),K.stopPropagation(),O.disabled||O._press?.()}),v.appendChild(O)}},setPrompt(C){let U=C==null||C===""?null:String(C);U!==d&&(d=U,U!=null&&(f.textContent=U),f.classList.toggle("is-on",U!=null))},setVisible(C){r.hidden=!C},update(C){u()},setCrosshair(C){h.classList.toggle("is-on",!!C)},setStick(C){if(!C){_.classList.remove("is-on");return}if(C.radius!==E){E=C.radius;let N=`${C.radius*2}px`;P.style.width=N,P.style.height=N,P.style.margin=`${-C.radius}px 0 0 ${-C.radius}px`}let U=r.getBoundingClientRect();_.style.transform=`translate3d(${C.x-U.left}px, ${C.y-U.top}px, 0)`,T.style.transform=`translate3d(${C.dx}px, ${C.dy}px, 0)`,_.classList.add("is-on")},noteInput(){w==="shown"&&(w="leaving",g=setTimeout(()=>{b.classList.remove("is-on"),g=setTimeout(()=>{b.hidden=!0,w="gone"},i_+50)},n_))}}}function o_(i,e,t,n){let s=e<i.x0?i.x0:e>i.x1?i.x1:e,r=t<i.z0?i.z0:t>i.z1?i.z1:t,o=e-s,a=t-r,l=o*o+a*a;if(l>1e-18){let u=Math.sqrt(l);return n.x=o/u,n.z=a/u,u}let c=e-i.x0;return n.x=-1,n.z=0,i.x1-e<c&&(c=i.x1-e,n.x=1,n.z=0),t-i.z0<c&&(c=t-i.z0,n.x=0,n.z=-1),i.z1-t<c&&(c=i.z1-t,n.x=0,n.z=1),-c}function a_(i,e,t,n){let s=e-i.x,r=t-i.z,o=s*s+r*r;if(o>1e-18){let a=Math.sqrt(o);return n.x=s/a,n.z=r/a,a-i.r}return n.x=1,n.z=0,-i.r}function l_(i,e,t,n){let s=(e-i.x0)*i.ux+(t-i.z0)*i.uz;s=s<0?0:s>i.len?i.len:s;let r=e-(i.x0+i.ux*s),o=t-(i.z0+i.uz*s),a=r*r+o*o;if(a>1e-18){let l=Math.sqrt(a);return n.x=r/l,n.z=o/l,l-i.half}return n.x=-i.uz,n.z=i.ux,-i.half}var Er=(i,e,t,n,s)=>({id:i,type:"box",dist:o_,x0:e,x1:t,z0:n,z1:s}),b0=(i,e,t,n)=>({id:i,type:"circle",dist:a_,x:e,z:t,r:n});function c_(i,e,t,n,s,r){let o=Math.hypot(n-e,s-t),a=o>0?(n-e)/o:1,l=o>0?(s-t)/o:0;return{id:i,type:"segment",dist:l_,x0:e,z0:t,x1:n,z1:s,half:r/2,len:o,ux:a,uz:l}}var Ar=(...i)=>i.every(e=>Number.isFinite(e));function h_(i,e){let t=u_(i,e);return Number.isFinite(e.above)&&(t.above=e.above),t}function u_(i,e){if(e&&e.type==="segment"&&Ar(e.x0,e.z0,e.x1,e.z1))return c_(i,e.x0,e.z0,e.x1,e.z1,Number.isFinite(e.thickness)?Math.max(0,e.thickness):0);if(e&&e.type==="box"&&Ar(e.x0,e.x1,e.z0,e.z1))return Er(i,Math.min(e.x0,e.x1),Math.max(e.x0,e.x1),Math.min(e.z0,e.z1),Math.max(e.z0,e.z1));if(e&&e.type==="circle"&&Ar(e.x,e.z,e.radius))return b0(i,e.x,e.z,Math.max(0,e.radius));throw new TypeError(`collision.setDynamic('${i}'): \uBAA8\uC591\uC744 \uC54C \uC218 \uC5C6\uC5B4\uC694. { type: 'segment', x0, z0, x1, z1, thickness } \uAF34\uC774\uC5B4\uC57C \uD574\uC694.`)}function d_(i,e,t){let n=i.along==="x",s=n?i.x0:i.z0,r=n?i.x1:i.z1,o=e.map(u=>[u.a0+t,u.a1-t]).filter(([u,h])=>h>u).sort((u,h)=>u[0]-h[0]),a=[],l=s,c=(u,h)=>{if(h-u<=1e-9)return;let f=`wall:${i.id}:${a.length}`;a.push(n?Er(f,u,h,i.z0,i.z1):Er(f,i.x0,i.x1,u,h))};for(let[u,h]of o)c(l,Math.min(u,r)),l=Math.max(l,h);return c(l,r),a}function f_(i,e){let t=i.along==="x",n=new Set((i.faces??[]).map(h=>h.side)),[s,r]=t?["z0","z1"]:["x0","x1"];if(n.has(s)===n.has(r))return null;let o=n.has(s)?r:s,a=(i[s]+i[r])/2,l=o===s?i[s]:a,c=o===s?a:i[r],u=`guard:${e.id}`;return t?Er(u,e.a0,e.a1,l,c):Er(u,l,c,e.a0,e.a1)}function p_(i,e){let t=[],n=i.DOORS??[],s=i.DOOR_SPEC?.jamb??0;for(let r of i.WALLS??[]){let o=n.filter(a=>a.wall===r.id);if(t.push(...d_(r,o,s)),e.guardLocked&&r.exterior)for(let a of o){let l=a.locked?f_(r,a):null;l&&t.push(l)}}for(let[r,o]of Object.entries(i.FURNITURE??{})){let a=`furniture:${r}`,l=Ar(o.x0,o.x1,o.z0,o.z1)?Er(a,o.x0,o.x1,o.z0,o.z1):Ar(o.x,o.z,o.radius)?b0(a,o.x,o.z,o.radius):null;l&&(Number.isFinite(o.h)&&(l.top=o.h),t.push(l))}return t}function m_(i){let e=i.ROOMS??{},t=i.T_EXT??0,n=i.T_PART??0,s=[];return e.desk&&s.push({x0:-n,x1:e.desk.x1+t,z0:(e.desk.z0??0)-t,z1:e.desk.z1+t}),e.bed&&s.push({x0:e.bed.x0-t,x1:-n,z0:(e.bed.z0??0)-t,z1:e.bed.z1+t}),s}function w0(i,e={}){let t=p_(i,{guardLocked:e.guardLocked!==!1}),n=m_(i),s=(g,_)=>n.some(P=>g>=P.x0&&g<=P.x1&&_>=P.z0&&_<=P.z1),r={terrain:null,dry:null,surfaces:[],solids:[]},o=(g,_,P)=>_>=g.x0&&_<=g.x1&&P>=g.z0&&P<=g.z1,a=new Map,l=new Set,c=t,u=()=>{let g=l.size?t.filter(_=>!l.has(_.id)):t;c=a.size?[...g,...a.values()]:g},h={x:0,z:0},f={shape:null,depth:0,nx:0,nz:0},d={x:0,z:0},p=-1/0,v=(g,_)=>{let P=p;p=Number.isFinite(g)?g:-1/0;try{return _()}finally{p=P}};function m(g,_,P){f.shape=null,f.depth=0;for(let T=0;T<c.length;T++){if(c[T].top!==void 0&&c[T].top<=p||c[T].above!==void 0&&p<=c[T].above)continue;let E=P-c[T].dist(c[T],g,_,h);E>f.depth&&(f.shape=c[T],f.depth=E,f.nx=h.x,f.nz=h.z)}return f.depth}function x(g,_,P,T,E){let C=P,U=T;for(let N=0;N<12;N++){let F=E-g.dist(g,P,T,h),G=h.x,O=h.z,K=E-_.dist(_,P,T,h),I=h.x,B=h.z;if(Math.abs(F)<=1e-9&&Math.abs(K)<=1e-9)return d.x=P,d.z=T,!0;let j=G*B-O*I;if(Math.abs(j)<.05||(P+=(F*B-K*O)/j,T+=(K*G-F*I)/j,Math.hypot(P-C,T-U)>E))return!1}return!1}function y(g,_,P){for(let T=0;T<24&&!(m(g,_,P)<=1e-9);T++){let E=f.shape;if(g+=f.nx*f.depth,_+=f.nz*f.depth,m(g,_,P)<=1e-9)break;let C=f.shape;C!==E&&x(E,C,g,_,P)&&(g=d.x,_=d.z)}return d.x=g,d.z=_,m(g,_,P)<=1e-6}function M(g,_,P){return m(g,_,P)<=1e-6}function S(g,_,P=0){let T=-1/0;if(s(g,_))T=0;else{for(let E of r.surfaces){if(!o(E,g,_))continue;let C=typeof E.h=="function"?E.h(g,_):E.y;C<=P+1e-6&&C>T&&(T=C)}r.terrain&&!r.solids.some(E=>o(E,g,_))&&(!r.dry||r.dry(g,_))&&(T=Math.max(T,r.terrain(g,_)))}for(let E of c)E.top===void 0||E.top>P||E.top<=T||E.dist(E,g,_,h)<0&&(T=E.top);return T}function b(g,_,P){if(y(g,_,P))return{x:d.x,z:d.z};for(let T=1;T<=200;T++){let E=T*.02;for(let C=0;C<24;C++){let U=C/24*Math.PI*2+T*.37,N=g+Math.cos(U)*E,F=_+Math.sin(U)*E;if(M(N,F,P))return{x:N,z:F}}}return{x:d.x,z:d.z}}function w(g,_,P,T,E){let C=g,U=_;if(!M(C,U,E)){let B=b(C,U,E);C=B.x,U=B.z}let N=P-g,F=T-_,G=Math.hypot(N,F);if(!(G>0))return{x:C,z:U};let O=Math.ceil(G/Math.max(E*.25,.01));if(O>240)return b(P,T,E);let K=N/O,I=F/O;for(let B=0;B<O&&y(C+K,U+I,E);B++)C=d.x,U=d.z;return{x:C,z:U}}return{setDynamic(g,_){_==null?a.delete(g):a.set(g,h_(g,_)),u()},moveFurniture(g,_,P){let T=t.find(E=>E.id===g);T&&T.type==="circle"&&Ar(_,P)&&(T.x=_,T.z=P)},ignore(g,_){_?l.add(g):l.delete(g),u()},resolve:(g,_,P,T)=>v(T,()=>b(g,_,P)),isFree:(g,_,P,T)=>v(T,()=>M(g,_,P)),move:(g,_,P,T,E,C)=>v(C,()=>w(g,_,P,T,E)),groundAt:S,setOutside({terrain:g=null,dry:_=null,surfaces:P=[],solids:T=[]}={}){r={terrain:g,dry:_,surfaces:P,solids:T}},inside:s,canStand:(g,_)=>Number.isFinite(S(g,_,1/0)),debugShapes(){return c.map(({dist:g,..._})=>({..._}))}}}var g_=6;function T0(i){let e=i.layout?.PLAYER?.reach??.9,t=new Map,n=new As;n.layers.enable(1);let s=new Fe,r=[];function o(p){if(!p.visible||p.userData.noRaycast||p.isMesh&&p.layers.test(n.layers)&&p.raycast(n,r)===!1)return;let v=p.children;for(let m=0;m<v.length;m++)o(v[m])}function a(p){for(let v=p;v;v=v.parent){let m=t.get(v);if(m)return{entry:m,target:v}}return null}function l(p,v){if(t.size===0)return null;let{camera:m,scene:x}=i;if(m.updateMatrixWorld(),s.set(p,v),n.setFromCamera(s,m),n.near=0,n.far=g_,r.length=0,o(x),r.length===0)return null;let y=r[0];for(let w=1;w<r.length;w++)r[w].distance<y.distance&&(y=r[w]);let M=a(y.object);if(r.length=0,!M)return null;let S=m.matrixWorld.elements,b=Math.hypot(y.point.x-S[12],y.point.z-S[14]);return{...M,point:y.point,distance:b,reachable:b<=M.entry.reach}}function c(p,v){let m=i.canvas.getBoundingClientRect();return m.width>0&&m.height>0?{x:(p-m.left)/m.width*2-1,y:-((v-m.top)/m.height)*2+1,px:2/m.width,py:2/m.height}:null}function u(p,v,m=0){let x=c(p,v);if(!x)return null;let y=l(x.x,x.y);if(y?.reachable||!(m>0))return y;let M=y;for(let S of[.5,1])for(let b=0;b<8;b++){let w=b/8*Math.PI*2+S,g=l(x.x+Math.cos(w)*m*S*x.px,x.y+Math.sin(w)*m*S*x.py);if(g?.reachable)return g;M??(M=g)}return M}let h=()=>l(0,0);function f(p){if(!p||!p.reachable)return null;let{label:v}=p.entry,m=typeof v=="function"?v({point:p.point,distance:p.distance}):v;return m==null||m===""?null:String(m)}function d(p){if(!p)return!1;let{entry:v,target:m,point:x,distance:y}=p;return p.reachable?(v.onUse?.({id:v.id,object:m,point:x,distance:y}),!0):!1}return{add(p,{id:v,label:m=null,onUse:x,reach:y=e}={}){if(!p?.isObject3D)throw new TypeError("interact.add: \uCCAB \uBC88\uC9F8 \uAC12\uC740 three\uC758 \uBB3C\uCCB4(Object3D)\uC5EC\uC57C \uD574\uC694.");let M={id:v,label:m,onUse:x,reach:y>0?y:e};return t.set(p,M),()=>{t.get(p)===M&&t.delete(p)}},useAt(p,v,m=0){return d(u(p,v,m))},useCenter(){return d(h())},hoverAt(p,v){return f(u(p,v))},hoverCenter(){return f(h())},update(p){}}}var A0=.95,x_=.4,E0=9.8,R0=85*Math.PI/180,Si=64,v_=1.7,y_=.14,__=.003,uu=.0022,C0=12,M_=450,L0="room-pose",S_=.75,P0=1.25,b_=.7,w_=1.25,I0=64;function T_(){try{let i=JSON.parse(localStorage.getItem(L0)||"null");if(i&&[i.x,i.z,i.yaw,i.pitch].every(Number.isFinite))return{x:i.x,z:i.z,yaw:i.yaw,pitch:i.pitch}}catch{}return null}function A_(i,e){let t=Math.PI/180,n=2*Math.atan(Math.tan(i*t/2)*e)/t;return!(e>0)||n>=I0?i:2*Math.atan(Math.tan(I0*t/2)/e)/t}function D0(i){let e=i.layout.PLAYER,t=i.canvas,n=e.start,s={x:n.x,z:n.z,yaw:n.yawDeg*Math.PI/180,pitch:n.pitchDeg*Math.PI/180},r=i.params.cam||i.params.capture?null:T_();r&&i.collision?.isFree(r.x,r.z,e.radius)&&Object.assign(s,r);let o=0,a="",l={x:0,z:0},c=e.eyeHeight,u=!1,h=!1,f=i.camera.fov,d=i.camera.fov,p=0,v=0,m=0,x=()=>p<=m+1e-4&&v<=0,y=.06,M=.3,S=.25,b=.6,w=(z,te,ge,X)=>{let ve=i.collision.groundAt(z,te,ge);return Number.isFinite(ve)?ve:X},g=()=>p+(x()?y:M),_=new Set,P=!1,T=!1,E=null,C=null,U=new Map,N=new Set,F=0,G=null,O=null,K=null,I=null,B=typeof document<"u"&&hu()&&!i.params.capture,j=B&&i.params.hud!==!1,ie={x:0,y:0},$=null,Q=null,ue=new En(0,0,0,"YXZ"),k=new xt,H=new xt,W=new tt,ee=new D(0,1,0),Z=new D,q=new D,fe=new D;function le(z,te,ge){return q.crossVectors(ee,z),te===0?Z.copy(ee):Z.copy(q).multiplyScalar(te),q.crossVectors(Z,z),fe.copy(Z).negate(),ge.setFromRotationMatrix(W.makeBasis(q,z,fe))}function ce(z=0){let te=i.camera.position,ge=i.camera.quaternion;if($)if($.kind==="sit")te.set($.x,$.eyeY,$.z),ge.setFromEuler(ue.set(s.pitch,s.yaw,0,"YXZ"));else{let X=1-Math.abs($.body.dot(le($.head,0,H)));te.set($.x,$.eyeY+Math.min(1,X*3)*.07,$.z),ge.copy($.body).multiply(k.setFromEuler(ue.set($.headPitch,$.headYaw,0,"YXZ")))}else{let X=i.collision.inside?.(s.x,s.z)===!1?1/0:i.layout.CEILING_H-.12;te.set(s.x,Math.min(p+c,X),s.z),ge.setFromEuler(ue.set(s.pitch,s.yaw,0,"YXZ"))}if(Q){Q.t=Math.min(1,Q.t+z/S_);let X=Q.t*Q.t*(3-2*Q.t);te.lerpVectors(Q.pos,te,X),k.copy(ge),ge.copy(Q.quat).slerp(k,X),Q.t>=1&&(Q=null)}}ce();function pe(){Q={pos:i.camera.position.clone(),quat:i.camera.quaternion.clone(),t:0}}function we(){let z=$?$.kind==="sit"?[{text:"\uC77C\uC5B4\uB098\uAE30",onPress:Xe}]:[{text:"\u25C0 \uB3CC\uC544\uB215\uAE30",label:"\uC67C\uCABD\uC73C\uB85C \uB3CC\uC544\uB215\uAE30",onPress:()=>de(-1),disabled:$.side<0},{text:"\uB3CC\uC544\uB215\uAE30 \u25B6",label:"\uC624\uB978\uCABD\uC73C\uB85C \uB3CC\uC544\uB215\uAE30",onPress:()=>de(1),disabled:$.side>0},{text:"\uC77C\uC5B4\uB098\uAE30",onPress:Xe}]:null;i.hud.setActions?.(z,"rest"),I&&(I.textContent=$?$.kind==="sit"?"\uC549\uC74C":"\uB204\uC6C0":u?"\uC218\uADF8\uB824 \uAC77\uAE30":h?"\uB2EC\uB9AC\uAE30":"\uAC77\uAE30")}function _e(z){Ue()&&(pe(),_.clear(),C=null,l.x=l.z=0,u=!1,h=!1,$={...z,before:{x:s.x,z:s.z}},J(),we())}function be(z,te,ge){let X=Math.sin(s.yaw),ve=Math.cos(s.yaw),me=(-X*te+ve*ge)*$.roll,Le=(-ve*te-X*ge)*$.roll,Ie=1-Math.exp(-z*(te||ge?4:6));if(l.x+=(me-l.x)*Ie,l.z+=(Le-l.z)*Ie,Math.hypot(l.x,l.z)<.001)return;let Be=Math.max(e.radius,$.radius||0),Ze=Math.max(1,Math.ceil(Math.hypot(l.x,l.z)*z/.05)),st=$.x,Ce=$.z;for(let et=0;et<Ze;et++){let it=i.collision.resolve(st+l.x*z/Ze,Ce+l.z*z/Ze,Be);if(i.collision.inside&&!i.collision.inside(it.x,it.z))break;st=it.x,Ce=it.z}$.x=s.x=st,$.z=s.z=Ce,$.onMove?.(st,Ce)}function Xe(){if(!$)return;let z=$;z.onStand?.();let ge=(z.standAt?z.standAt(s.yaw):[]).find(X=>i.collision.isFree(X.x,X.z,e.radius))||z.before;pe(),s.x=ge.x,s.z=ge.z,z.kind==="lie"&&(s.yaw=Number.isFinite(z.standYaw)?z.standYaw:s.yaw,s.pitch=-.08),p=m=w(s.x,s.z,p+y,0),v=0,l.x=l.z=0,c=e.eyeHeight,$=null,_.clear(),C=null,we(),Ne()}function de(z){if($?.kind!=="lie")return;let te=Math.max(-1,Math.min(1,$.side+z));te!==$.side&&($.side=te,$.headYaw*=.3,$.headPitch=te===0?-.3:0,we())}let Me={enabled:!0,get crouching(){return u},get running(){return ze()},get airborne(){return!x()},get feet(){return p},update:se,get stickHome(){return j?{...ie}:null},getPose:()=>({...s}),get bodyState(){return{rest:$?$.kind:null,x:s.x,z:s.z,feet:p,yaw:s.yaw,pitch:s.pitch,crouch:Math.max(0,Math.min(1,(e.eyeHeight-c)/(e.eyeHeight-A0))),lieBody:$?.kind==="lie"?$.body:null,headYaw:$?.kind==="lie"?$.headYaw:0,headPitch:$?.kind==="lie"?$.headPitch:0}},get resting(){return $?$.kind:null},get lyingSide(){return $?.kind==="lie"?$.side:null},sit(z){_e({kind:"sit",...z})},lie(z){_e({kind:"lie",...z,side:0,headYaw:0,headPitch:-.3,body:le(z.head,0,new xt)})},standUp:Xe,roll:de,lookBy(z,te){Ue()&&Y(z,te,uu)},setPose(z){$&&($=null,Q=null,we()),Object.assign(s,z),l.x=l.z=0,p=m=w(s.x,s.z,Number.isFinite(z.feet)?z.feet+y:0,0),v=0,ce()},jump:Qe,setCrouch(z){$||(u=!!z,u&&(h=!1),J())},setRun(z){$||(h=!!z,h&&(u=!1),J())}},Ue=()=>Me.enabled&&!i.params.capture,ke=z=>{try{t.setPointerCapture(z)}catch{}};function Y(z,te,ge){if($?.kind==="lie"){$.headYaw=Math.max(-P0,Math.min(P0,$.headYaw-z*ge)),$.headPitch=Math.max(-w_,Math.min(b_,$.headPitch-te*ge));return}s.yaw-=z*ge,s.pitch=Math.max(-R0,Math.min(R0,s.pitch-te*ge))}function Qe(){if($){Xe();return}if(!(!Ue()||!x())){if(u){u=!1,J();return}v=Math.sqrt(2*E0*x_)}}function ze(){return u?!1:_.has("ShiftLeft")||_.has("ShiftRight")?!0:h}function xe(){let z=0,te=0;if((_.has("KeyW")||_.has("ArrowUp"))&&(z+=1),(_.has("KeyS")||_.has("ArrowDown"))&&(z-=1),(_.has("KeyD")||_.has("ArrowRight"))&&(te+=1),(_.has("KeyA")||_.has("ArrowLeft"))&&(te-=1),C){let X=C.dx/Si,ve=C.dy/Si;Math.hypot(X,ve)>y_&&(te+=X,z-=ve)}let ge=Math.hypot(z,te);return ge>1&&(z/=ge,te/=ge),{f:z,r:te}}function se(z){if(!Ue()){ce();return}if($){De(z);return}let{f:te,r:ge}=xe(),X=u?e.crouchSpeed:ze()?e.runSpeed:e.walkSpeed,ve=Math.sin(s.yaw),me=Math.cos(s.yaw),Le=(-ve*te+me*ge)*X,Ie=(-me*te-ve*ge)*X,Be=1-Math.exp(-z*(te||ge?9:12));l.x+=(Le-l.x)*Be,l.z+=(Ie-l.z)*Be;let Ze=Math.hypot(l.x,l.z)*z,st=Math.max(1,Math.ceil(Ze/.08)),Ce=x();for(let ut=0;ut<st;ut++){let Ut=s.x+l.x*z/st,Ln=s.z+l.z*z/st,ei=Ce?p+y:p+M,ui=fn=>i.collision.groundAt(fn.x,fn.z,ei)>=m-b,qt=i.collision.resolve(Ut,Ln,e.radius,ei);if(!ui(qt)){let fn=i.collision.resolve(Ut,s.z,e.radius,ei),Wi=i.collision.resolve(s.x,Ln,e.radius,ei);qt=ui(fn)?fn:ui(Wi)?Wi:null}if(!qt)break;if(s.x=qt.x,s.z=qt.z,Ce){let fn=i.collision.groundAt(s.x,s.z,ei);m=fn,fn>=p-S&&(p=fn)}}m=w(s.x,s.z,g(),m),p<m&&(p=m,v=0),(p>m||v>0)&&(v-=E0*z,p+=v*z,p<=m&&(p=m,v=0));let et=u?A0:e.eyeHeight;c+=(et-c)*(1-Math.exp(-z*9)),ce(z);let He=(i.params.capture?d:A_(d,i.camera.aspect))+(ze()&&Math.hypot(l.x,l.z)>e.walkSpeed*1.1?5:0);if(Math.abs(He-f)>.02&&(f+=(He-f)*(1-Math.exp(-z*6)),i.camera.fov=f,i.camera.updateProjectionMatrix()),Ee(z),o-=z,o<=0&&!i.params.capture){o=2;let ut=JSON.stringify({x:+s.x.toFixed(3),z:+s.z.toFixed(3),yaw:+s.yaw.toFixed(3),pitch:+s.pitch.toFixed(3)});if(ut!==a){a=ut;try{localStorage.setItem(L0,ut)}catch{}}}}function De(z){let{f:te,r:ge}=xe();if($.kind==="sit")$.onYaw?.(s.yaw,z),$.roll&&be(z,te,ge);else{if(C&&te>.6){Xe(),ce(z);return}le($.head,$.side,H),$.body.slerp(H,1-Math.exp(-z*5))}ce(z),Ee(z)}function Ee(z){if(F-=z,(P||j)&&F<=0){F=P?.12:.2;let te=i.interact.hoverCenter();i.hud.setPrompt(te),P||i.hud.setCrosshair(!!te)}}if(i.params.capture||typeof document>"u")return Me;function Ne(){if(!j){i.hud.setStick(null);return}i.hud.setStick({x:ie.x,y:ie.y,dx:C?C.dx:0,dy:C?C.dy:0,radius:Si}),K?.classList.toggle("is-moving",!!C),K?.classList.toggle("is-running",ze())}function L(z,te){let ge=z-ie.x,X=te-ie.y,ve=Math.hypot(ge,X);ve>Si&&(ge*=Si/ve,X*=Si/ve),C.dx=ge,C.dy=X,Ne()}function A(){let z=document.createElement("div");z.style.cssText="position:fixed;left:0;bottom:0;width:0;height:0;visibility:hidden;padding-left:env(safe-area-inset-left,0px);padding-bottom:env(safe-area-inset-bottom,0px)",document.body.appendChild(z);let te=getComputedStyle(z),ge=parseFloat(te.paddingLeft)||0,X=parseFloat(te.paddingBottom)||0;z.remove(),ie.x=ge+44+Si,ie.y=window.innerHeight-X-58-Si,I&&(I.style.left=`${ie.x}px`,I.style.top=`${ie.y+Si+10}px`),Ne()}if(j){let z=document.createElement("style");z.textContent=`
      .room-hud-stick.is-on { opacity: 0.6; }
      .room-hud-stick.is-on.is-moving { opacity: 1; }
      .room-hud-stick.is-running .room-hud-stick-knob { background: rgba(255, 205, 96, 0.95); }
      .room-move-label.is-running { background: rgba(255, 205, 96, 0.92); color: #17181b; }
      .room-move-label { position: fixed; transform: translateX(-50%); padding: 3px 9px; border-radius: 10px; background: rgba(20,22,26,0.42); color: #f4f3ef; font: 600 12px/1.2 -apple-system, 'Apple SD Gothic Neo', 'Noto Sans KR', sans-serif; pointer-events: none; white-space: nowrap; }
    `,document.head.appendChild(z),I=document.createElement("div"),I.className="room-move-label",I.textContent="\uAC77\uAE30",(document.getElementById("ui")??document.body).appendChild(I),K=document.querySelector(".room-hud-stick"),A(),window.addEventListener("resize",A),window.addEventListener("orientationchange",()=>setTimeout(A,250))}else B&&(A(),window.addEventListener("resize",A));function J(){G&&G.classList.toggle("is-on",u),O&&O.classList.toggle("is-on",h),I&&(I.textContent=u?"\uC218\uADF8\uB824 \uAC77\uAE30":h?"\uB2EC\uB9AC\uAE30":"\uAC77\uAE30",I.classList.toggle("is-running",h&&!u)),j&&Ne()}if(j){let z=document.createElement("style");z.textContent=`
      .room-actions { position: absolute; right: calc(18px + env(safe-area-inset-right, 0px)); bottom: calc(22px + env(safe-area-inset-bottom, 0px)); display: flex; flex-direction: column; gap: 12px; pointer-events: none; }
      .room-actions button { pointer-events: auto; touch-action: none; width: 68px; height: 68px; border-radius: 50%; white-space: nowrap; padding: 0; border: 1px solid rgba(255,255,255,0.35); background: rgba(20,22,26,0.42); color: #f4f3ef; font: 600 12.5px/1 -apple-system, 'Apple SD Gothic Neo', 'Noto Sans KR', sans-serif; -webkit-backdrop-filter: blur(8px); backdrop-filter: blur(8px); -webkit-user-select: none; user-select: none; }
      .room-actions button.is-on { background: rgba(244,243,239,0.86); color: #17181b; }
    `,document.head.appendChild(z);let te=document.createElement("div");te.className="room-actions";let ge=(X,ve,me)=>{let Le=document.createElement("button");return Le.type="button",Le.textContent=X,Le.setAttribute("aria-label",ve),Le.addEventListener("pointerdown",Ie=>{Ie.preventDefault(),Ie.stopPropagation(),i.hud.noteInput(),me()}),te.appendChild(Le),Le};ge("\uC810\uD504","\uB6F0\uC5B4\uC624\uB974\uAE30",Qe),G=ge("\uC218\uADF8\uB9AC\uAE30","\uC218\uADF8\uB9AC\uAE30",()=>Me.setCrouch(!u)),O=ge("\uB2EC\uB9AC\uAE30","\uB2EC\uB9AC\uAE30 \uCF1C\uACE0 \uB044\uAE30",()=>Me.setRun(!h)),(document.getElementById("ui")??document.body).appendChild(te)}let ye=new Set(["KeyW","KeyA","KeyS","KeyD","ArrowUp","ArrowDown","ArrowLeft","ArrowRight","ShiftLeft","ShiftRight"]);window.addEventListener("keydown",z=>{if(!(!Ue()||z.metaKey||z.ctrlKey||z.altKey)){if($?.kind==="lie"&&ye.has(z.code)){if(z.preventDefault(),z.repeat)return;z.code==="KeyA"||z.code==="ArrowLeft"?de(-1):z.code==="KeyD"||z.code==="ArrowRight"?de(1):(z.code==="KeyW"||z.code==="ArrowUp")&&Xe();return}if(ye.has(z.code)){_.add(z.code),i.hud.noteInput(),z.preventDefault();return}z.repeat||(z.code==="KeyC"?(Me.setCrouch(!u),z.preventDefault()):z.code==="Space"?(Qe(),z.preventDefault()):z.code==="KeyE"&&(i.interact.useCenter(),z.preventDefault()))}}),window.addEventListener("keyup",z=>_.delete(z.code));let he=()=>{_.clear(),C=null,U.clear(),E=null,Ne()};window.addEventListener("blur",he),document.addEventListener("visibilitychange",()=>{document.hidden&&he()}),document.addEventListener("pointerlockchange",()=>{P=document.pointerLockElement===t,i.hud.setCrosshair(P),P||i.hud.setPrompt(null)}),document.addEventListener("pointerlockerror",()=>{T=!0}),document.addEventListener("mousemove",z=>{P&&Ue()&&Y(z.movementX,z.movementY,uu)}),t.addEventListener("pointerdown",z=>{if(Ue()){if(i.hud.noteInput(),!(z.pointerType==="mouse"&&P)&&i.pen?.down(z)){z.preventDefault(),ke(z.pointerId),N.add(z.pointerId);return}if(z.pointerType==="mouse"){if(z.button!==0)return;if(P){i.interact.useCenter();return}E={id:z.pointerId,x:z.clientX,y:z.clientY,sx:z.clientX,sy:z.clientY,t:performance.now()},ke(z.pointerId);return}z.preventDefault(),ke(z.pointerId),B&&!C&&Math.hypot(z.clientX-ie.x,z.clientY-ie.y)<=Si*v_?(C={id:z.pointerId,dx:0,dy:0},L(z.clientX,z.clientY)):U.set(z.pointerId,{x:z.clientX,y:z.clientY,sx:z.clientX,sy:z.clientY,t:performance.now()})}}),t.addEventListener("pointermove",z=>{if(!Ue())return;if(N.has(z.pointerId)){i.pen.move(z);return}if(E&&z.pointerId===E.id){Y(z.clientX-E.x,z.clientY-E.y,uu*1.6),E.x=z.clientX,E.y=z.clientY;return}if(C&&z.pointerId===C.id){L(z.clientX,z.clientY);return}let te=U.get(z.pointerId);te&&(Y(z.clientX-te.x,z.clientY-te.y,__),te.x=z.clientX,te.y=z.clientY)});let Se=z=>{if(N.has(z.pointerId)){N.delete(z.pointerId),i.pen?.up(z);return}if(E&&z.pointerId===E.id){let ge=Math.hypot(z.clientX-E.sx,z.clientY-E.sy)<C0,X=performance.now()-E.t<450;if(E=null,z.type==="pointerup"&&ge&&X&&Ue()&&!i.interact.useAt(z.clientX,z.clientY)&&!T&&t.requestPointerLock)try{let me=t.requestPointerLock();me&&me.catch&&me.catch(()=>{T=!0})}catch{T=!0}return}if(C&&z.pointerId===C.id){C=null,Ne();return}let te=U.get(z.pointerId);if(te){U.delete(z.pointerId);let ge=Math.hypot(z.clientX-te.sx,z.clientY-te.sy)<C0;z.type==="pointerup"&&ge&&performance.now()-te.t<M_&&Ue()&&i.interact.useAt(z.clientX,z.clientY,14)}};t.addEventListener("pointerup",Se),t.addEventListener("pointercancel",Se),t.addEventListener("contextmenu",z=>z.preventDefault());for(let z of["gesturestart","gesturechange","gestureend"])document.addEventListener(z,te=>te.preventDefault());t.addEventListener("touchmove",z=>z.preventDefault(),{passive:!1});let Re=0;return document.addEventListener("touchend",z=>{let te=performance.now();te-Re<320&&z.preventDefault(),Re=te},{passive:!1}),Me}var du=68,E_=.04,R_=6e4,C_=["shadows","gi","env"];function N0({canvas:i,params:e}){let t=d0({start:e.time,speed:e.speed}),n=tc(t.now()),s=h0(u0(Oo,e,n.elevation)),r=m0(i,e),o=new Fi;o.name="\uBC29";let a=new Kt(du,4/3,E_,R_);a.rotation.order="YXZ",a.name="\uB208",o.add(a);let l=new Set,c=new Set,u={shadows:0,gi:0,env:0},h=new Map,f=0,d={params:e,layout:Oo,canvas:i,renderer:r.renderer,view:r,quality:r.quality,scene:o,camera:a,state:s,time:t,sun:{azimuth:n.azimuth,elevation:n.elevation,dir:new D(0,1,0),illuminance:0,color:new Pe(1,1,1),isUp:n.elevation>0},materials:x0(),weather:c0({params:e,time:t,site:en}),hud:null,collision:null,interact:null,player:null,versions:u,invalidate(p="all"){let v=p==="all"?C_:[p];for(let m of v)m in u&&u[m]++;for(let m of[...c])m(p)},onInvalidate(p){return c.add(p),()=>c.delete(p)},onUpdate(p){return l.add(p),()=>l.delete(p)},runUpdaters(p){for(let v of[...l])v(p,d)},busy(p="\uC900\uBE44"){let v=++f;return h.set(v,p),()=>h.delete(v)},get busyCount(){return h.size},get busyList(){return[...h.values()]}};return r.onContextRestored(()=>d.invalidate("all")),d.hud=S0(d),d.collision=w0(Oo),d.interact=T0(d),d.player=D0(d),d}var pu={};mn(pu,{create:()=>O_});var zo=new D;function Qn(i,e,t,n,s,r){let o=2*Math.PI*s/4,a=Math.max(r-2*s,0),l=Math.PI/4;zo.copy(e),zo[n]=0,zo.normalize();let c=.5*o/(o+a),u=1-zo.angleTo(i)/l;return Math.sign(zo[t])===1?u*c:a/(o+a)+c+c*(1-u)}var sc=class i extends _t{constructor(e=1,t=1,n=1,s=2,r=.1){let o=s*2+1;if(r=Math.min(e/2,t/2,n/2,r),super(1,1,1,o,o,o),this.type="RoundedBoxGeometry",this.parameters={width:e,height:t,depth:n,segments:s,radius:r},o===1)return;let a=this.toNonIndexed();this.index=null,this.attributes.position=a.attributes.position,this.attributes.normal=a.attributes.normal,this.attributes.uv=a.attributes.uv;let l=new D,c=new D,u=new D(e,t,n).divideScalar(2).subScalar(r),h=this.attributes.position.array,f=this.attributes.normal.array,d=this.attributes.uv.array,p=h.length/6,v=new D,m=.5/o;for(let x=0,y=0;x<h.length;x+=3,y+=2)switch(l.fromArray(h,x),c.copy(l),c.x-=Math.sign(c.x)*m,c.y-=Math.sign(c.y)*m,c.z-=Math.sign(c.z)*m,c.normalize(),h[x+0]=u.x*Math.sign(l.x)+c.x*r,h[x+1]=u.y*Math.sign(l.y)+c.y*r,h[x+2]=u.z*Math.sign(l.z)+c.z*r,f[x+0]=c.x,f[x+1]=c.y,f[x+2]=c.z,Math.floor(x/p)){case 0:v.set(1,0,0),d[y+0]=Qn(v,c,"z","y",r,n),d[y+1]=1-Qn(v,c,"y","z",r,t);break;case 1:v.set(-1,0,0),d[y+0]=1-Qn(v,c,"z","y",r,n),d[y+1]=1-Qn(v,c,"y","z",r,t);break;case 2:v.set(0,1,0),d[y+0]=1-Qn(v,c,"x","z",r,e),d[y+1]=Qn(v,c,"z","x",r,n);break;case 3:v.set(0,-1,0),d[y+0]=1-Qn(v,c,"x","z",r,e),d[y+1]=1-Qn(v,c,"z","x",r,n);break;case 4:v.set(0,0,1),d[y+0]=1-Qn(v,c,"x","y",r,e),d[y+1]=1-Qn(v,c,"y","x",r,t);break;case 5:v.set(0,0,-1),d[y+0]=Qn(v,c,"x","y",r,e),d[y+1]=1-Qn(v,c,"y","x",r,t);break}}static fromJSON(e){return new i(e.width,e.height,e.depth,e.segments,e.radius)}};function We(i,e,t,n,s,r,o,a,l={}){let c=t-e,u=s-n,h=o-r,f=l.r?Math.min(l.r,c/2.01,u/2.01,h/2.01):0,d=f>0?new sc(c,u,h,3,f):new _t(c,u,h),p=(e+t)/2,v=(n+s)/2,m=(r+o)/2,x=d.attributes.position,y=d.attributes.normal,M=d.attributes.uv;for(let b=0;b<x.count;b++){let w=Math.abs(y.getX(b)),g=Math.abs(y.getY(b)),_=Math.abs(y.getZ(b)),P=p+x.getX(b),T=v+x.getY(b),E=m+x.getZ(b);w>=g&&w>=_?M.setXY(b,E,T):g>=_?M.setXY(b,P,E):M.setXY(b,P,T)}let S=new Ye(d,a);return S.position.set(p,v,m),S.castShadow=l.cast!==!1,S.receiveShadow=l.recv!==!1,l.name&&(S.name=l.name),l.moving||(S.userData.static=!0),i.add(S),S}function gn(i,e,t,n,s,r,o,a,l={}){let c=new Ye(new zn(e,t,n,l.segments??24),s);return c.position.set(r,o,a),c.castShadow=l.cast!==!1,c.receiveShadow=l.recv!==!1,l.name&&(c.name=l.name),l.moving||(c.userData.static=!0),i.add(c),c}var rc=i=>Object.fromEntries(i.WALLS.map(e=>[e.id,e]));function oc(i,e){if(i.along==="x"){let s=e[2]>0?i.z0:i.z1,r=e[2]>0?1:-1;return(o,a,l,c,u,h)=>[o,a,l,c,Math.min(s+r*u,s+r*h),Math.max(s+r*u,s+r*h)]}let t=e[0]>0?i.x0:i.x1,n=e[0]>0?1:-1;return(s,r,o,a,l,c)=>[Math.min(t+n*l,t+n*c),Math.max(t+n*l,t+n*c),o,a,s,r]}function U0(i,e){return[...i.WINDOWS.filter(t=>t.wall===e).map(t=>({a0:t.a0,a1:t.a1,y0:t.sill,y1:t.head,kind:"window"})),...i.DOORS.filter(t=>t.wall===e).map(t=>({a0:t.a0,a1:t.a1,y0:0,y1:t.head,kind:"door"}))].sort((t,n)=>t.a0-n.a0)}var Vn=.06,At=.04,O0=.05,as=.004,Fo=.05,P_=1.45,ac=.0215,fu=.025,I_=.0022,lc=.002,cc=.022,L_=24,D_=.12,{clamp:z0,lerp:N_,smoothstep:F0}=kn;function U_(i){let e=new Sn(i,fu,1,6);e.rotateX(-Math.PI/2);let t=e.attributes.position;for(let n=0;n<t.count;n++){let s=t.getZ(n)/(fu/2);t.setY(n,I_*(1-s*s))}return e.computeVertexNormals(),e}function O_(i){let e=i.layout,t=rc(e),n=new $e;n.name="\uCC3D";let s=i.materials.get("windowFrame"),r=new Rn({visible:!1}),o=new Ht;o.rotation.order="YXZ";let a=[];for(let l of e.WINDOWS){let c=t[l.wall],u=oc(c,l.facing),h=(xe,se,De,Ee,Ne,L,A,J)=>We(n,...u(xe,se,De,Ee,Ne,L),A,{name:l.name,...J}),f=(l.a0+l.a1)/2;h(l.a0,l.a1,l.sill,l.sill+Vn,.06,.17,s),h(l.a0,l.a1,l.head-Vn,l.head,.06,.17,s),h(l.a0,l.a0+Vn,l.sill,l.head,.06,.17,s),h(l.a1-Vn,l.a1,l.sill,l.head,.06,.17,s);let d=l.sill+Vn,p=l.head-Vn,v=(xe,se,De,Ee,Ne=[])=>{let L=(...Re)=>{let z=m(...Re);return Ne.push(z),z};L(xe,se,d,d+At,De,Ee,s),L(xe,se,p-At,p,De,Ee,s),L(xe,xe+At,d+At,p-At,De,Ee,s),L(se-At,se,d+At,p-At,De,Ee,s);let A=(De+Ee)/2;L(xe+At,se-At,d+At,p-At,A-.002,A+.002,i.materials.get("glass"),{cast:!1,recv:!1}).userData.noAO=!0;let J=i.materials.get("gasket"),ye=A-.006,he=A-.002,Se={cast:!1};return L(xe+At,se-At,d+At,d+At+as,ye,he,J,Se),L(xe+At,se-At,p-At-as,p-At,ye,he,J,Se),L(xe+At,xe+At+as,d+At+as,p-At-as,ye,he,J,Se),L(se-At-as,se-At,d+At+as,p-At-as,ye,he,J,Se),Ne},m=(xe,se,De,Ee,Ne,L,A,J)=>h(xe,se,De,Ee,Ne,L,A,{moving:!0,...J}),x=f+O0/2,y=v(l.a0+Vn,x,.07,.105);v(f-O0/2,l.a1-Vn,.115,.15);let M=i.materials.get("latch"),S=Math.min(P_,(d+p)/2);y.push(m(x-At+.004,x-.004,S-.02,S+.02,.058,.07,M,{cast:!1,r:.003})),y.push(m(x-At-.012,x-At+.016,S-.007,S+.007,.05,.058,M,{cast:!1,r:.004}));let b=`window.${l.id}.open`,w=Math.min(x-(l.a0+Vn)-.03,l.a1-Vn-x),g=c.along==="x"?"x":"z",_=m(x-At-.045,x+.005,S-.12,S+.12,-.008,.05,r,{cast:!1,recv:!1});_.name=`${l.name} \uC5EC\uB2EB\uB294 \uC190\uC7A1\uC774`,_.userData.noAO=!0,y.push(_);let P=y.map(xe=>xe.position[g]),T=i.state.get(b)?1:0,E=()=>{let xe=F0(T,0,1);y.forEach((se,De)=>{se.position[g]=P[De]+w*xe})};E(),i.interact.add(_,{id:`window.${l.id}`,label:()=>i.state.get(b)?"\uCC3D \uB2EB\uAE30":"\uCC3D \uC5F4\uAE30",onUse:()=>i.state.set(b,!i.state.get(b))}),a.push(xe=>{let se=i.state.get(b)?1:0;if(T===se)return;let De=xe/e.WINDOW_OPEN_SEC;T=T<se?Math.min(se,T+De):Math.max(se,T-De),E(),T===se?i.invalidate("all"):i.invalidate("shadows")});let C=h(l.a0+Vn,x,d,p,.156,.158,i.materials.get("insectScreen"),{cast:!1,recv:!1,name:`${l.name} \uBC29\uCDA9\uB9DD`});C.userData.noAO=!0,h(l.a0+Vn,x,d,d+.015,.152,.162,s,{cast:!1}),h(l.a0+Vn,x,p-.015,p,.152,.162,s,{cast:!1}),h(x-.015,x,d+.015,p-.015,.152,.162,s,{cast:!1}),h(l.a0-.06,l.a1+.06,l.sill-.03,l.sill+.002,-.05,.06,s);let U=i.materials.get("moulding"),N={cast:!1};if(h(l.a0-Fo,l.a1+Fo,l.head,l.head+Fo,-.01,0,U,N).userData.noAO=!0,h(l.a0-Fo,l.a0,l.sill+.002,l.head,-.01,0,U,N).userData.noAO=!0,h(l.a1,l.a1+Fo,l.sill+.002,l.head,-.01,0,U,N).userData.noAO=!0,!l.blind)continue;let F=`blind.${l.id}.raised`,G=`blind.${l.id}.t`,O=l.head-l.sill,K=l.head-.045,I=.003/O,B=Math.floor((K-(l.sill+.003+cc+.004))/ac)+1,j=(l.head-.033-(cc+B*lc)-l.sill)/O,ie=xe=>z0(xe,I,j),$=xe=>l.sill+O*xe,Q=xe=>z0(Math.floor((K+ac-$(xe)-cc-.004-B*lc)/(ac-lc)),0,B);h(l.a0+.01,l.a1-.01,l.head-.03,l.head,.005,.04,s);let ue=h(l.a0+.012,l.a1-.012,0,1,.006,.035,s,{moving:!0}),k=c.along==="x",H=new Cn(U_(l.a1-l.a0-.024),i.materials.get("blindSlat"),B);H.name=`${l.name} \uBE14\uB77C\uC778\uB4DC`,H.castShadow=!0,H.receiveShadow=!0;let[W,ee,,,Z,q]=u(l.a0,l.a1,0,1,.008,.033),fe=(i.state.get(`blind.${l.id}.tiltDeg`)??l.blind.tiltDeg)+L_,le=k?l.facing[2]:-l.facing[0];n.add(H);let ce=i.materials.get("blindSlat"),pe=l.a1-l.a0-.024,we=[];for(let xe of[1/6,1/2,5/6]){let se=l.a0+.012+pe*xe;for(let De of[-1,1]){let Ee=h(se-.001,se+.001,0,1,.02,.022,ce,{cast:!1,moving:!0});we.push({mesh:Ee,u:se,side:De})}}let _e=(.008+.033)/2,be=l.a1-.03,Xe=l.a0+.03;h(be-.001,be+.001,l.sill+.3,l.head-.03,.001,.003,ce,{cast:!1}),h(be-.005,be+.005,l.sill+.27,l.sill+.3,-.003,.007,i.materials.get("plasticWhite"),{cast:!1,r:.004}),h(Xe-.003,Xe+.003,l.head-.03-.7,l.head-.03,.001,.007,i.materials.get("plasticWhite"),{cast:!1,r:.0025});let de=ie(i.state.get(F)??l.blind.raised),Me=()=>{let xe=Q(de),se=cc+(B-xe)*lc;ue.scale.y=se,ue.position.y=$(de)+se/2;let De=1-F0(de,I,D_);o.rotation.y=k?0:Math.PI/2,o.rotation.x=kn.degToRad(N_(fe,e.BLIND.closedTiltDeg,De))*le;for(let A=0;A<xe;A++)o.position.set((W+ee)/2,K-A*ac,(Z+q)/2),o.updateMatrix(),H.setMatrixAt(A,o.matrix);H.count=xe,H.visible=xe>0;let Ee=l.head-.03,Ne=ue.position.y+se/2,L=fu/2*Math.cos(o.rotation.x);for(let A of we){let[J,ye,,,he,Se]=u(A.u,A.u,0,1,_e+A.side*L,_e+A.side*L);A.mesh.visible=xe>0&&Ee>Ne,A.mesh.scale.y=Math.max(.001,Ee-Ne),A.mesh.position.set((J+ye)/2,(Ee+Ne)/2,(he+Se)/2)}H.instanceMatrix.needsUpdate=!0,H.boundingSphere=null,H.boundingBox=null};Me(),i.state.set(G,de);let Ue=e.BLIND.stops,ke=()=>{let xe=i.state.get(F)??l.blind.raised,se=0;for(let De=1;De<Ue.length;De++)Math.abs(Ue[De]-xe)<Math.abs(Ue[se]-xe)&&(se=De);return se},Y=xe=>{let se=ke();return se>=Ue.length-1?se-1:se<=0?se+1:xe&&xe.y<$(de)?se-1:se+1},Qe=h(l.a0,l.a1,l.sill,l.head,-.004,.045,r,{cast:!1,recv:!1,moving:!0});Qe.name=`${l.name} \uBE14\uB77C\uC778\uB4DC \uB204\uB974\uB294 \uC790\uB9AC`,Qe.userData.noAO=!0,i.interact.add(Qe,{id:`blind.${l.id}`,label:({point:xe}={})=>Y(xe)>ke()?"\uBE14\uB77C\uC778\uB4DC \uC62C\uB9AC\uAE30":"\uBE14\uB77C\uC778\uB4DC \uB0B4\uB9AC\uAE30",onUse:({point:xe}={})=>i.state.set(F,Ue[Y(xe)])});let ze=0;a.push(xe=>{let se=ie(i.state.get(F)??l.blind.raised);if(de===se)return;let De=xe/e.BLIND.seconds;de=de<se?Math.min(se,de+De):Math.max(se,de-De),Me(),i.state.set(G,de),de===se?i.invalidate("all"):ze++%3===0&&i.invalidate("shadows")})}return{object3d:n,update:l=>a.forEach(c=>c(l))}}var mu={};mn(mu,{create:()=>F_});var B0=.85,z_=i=>i*i*(3-2*i);function F_(i){let e=i.layout,t=rc(e),n=new $e;n.name="\uBB38";let s=[];for(let r of e.DOORS){let o=t[r.wall],a=r.kind==="entrance",l=a?e.ENTRANCE_DOOR_SPEC:e.DOOR_SPEC,c=l.jamb,u=l.leafThickness,h=o.along==="x"?o.z1-o.z0:o.x1-o.x0,f=oc(o,[-r.swing[0],0,-r.swing[2]]),d=i.materials.get("doorFrame"),p=i.materials.get("doorLeaf"),v=d;a&&(p=i.materials.clone("doorLeaf"),p.color.set(14473422),p.roughness=.42,v=i.materials.clone("doorFrame"),v.color.set(9409173),v.roughness=.45);let m=(k,H,W,ee,Z,q,fe,le)=>We(n,...f(k,H,W,ee,Z,q),fe,{name:`${r.name} \uD2C0`,...le});if(m(r.a0,r.a0+c,0,r.head,-.012,h+(a?0:.012),v),m(r.a1-c,r.a1,0,r.head,-.012,h+(a?0:.012),v),m(r.a0,r.a1,r.head-c,r.head,-.012,h+(a?0:.012),v),a&&m(r.a0,r.a1,0,l.threshold,-.012,h,v),l.casing){let k=o.faces??[],H=Math.max(...k.map(le=>le.a0)),W=Math.min(...k.map(le=>le.a1)),ee=Math.min(l.casing,r.a0-H-.005),Z=Math.min(l.casing,W-r.a1-.005),q=l.casingThickness,fe=r.head+l.casing;for(let[le,ce]of[[-q,0],[h,h+q]])ee>.01&&m(r.a0-ee,r.a0,0,fe,le,ce,d,{name:`${r.name} \uBB38\uC120`}),Z>.01&&m(r.a1,r.a1+Z,0,fe,le,ce,d,{name:`${r.name} \uBB38\uC120`}),m(r.a0-Math.max(ee,0),r.a1+Math.max(Z,0),r.head,fe,le,ce,d,{name:`${r.name} \uBB38\uC120`})}let x=r.hingeAt==="a0"?r.a0+c:r.a1-c,y=r.hingeAt==="a0"?1:-1,M=r.a1-r.a0-2*c,[S,b,,,w,g]=f(x,x,0,0,0,0),_=new $e;_.name=r.name,_.position.set((S+b)/2,0,(w+g)/2),n.add(_);for(let k of l.hingeHeights??[])gn(n,l.hingeRadius,l.hingeRadius,.1,i.materials.get("latch"),_.position.x,k,_.position.z,{cast:!1,segments:16,name:`${r.name} \uACBD\uCCA9`});let P=o.along==="x",T=r.swing[0],E=r.swing[2],C=Math.min(0,y*M),U=Math.max(0,y*M),N=P?We(_,C,U,a?.02:l.floorGap,r.head-c-.003,Math.min(0,-E*u),Math.max(0,-E*u),p,{moving:!0,name:`${r.name} \uBB38\uC9DD`}):We(_,Math.min(0,-T*u),Math.max(0,-T*u),l.floorGap??.02,r.head-c-.003,C,U,p,{moving:!0,name:`${r.name} \uBB38\uC9DD`}),F=i.materials.get("metalHandle"),G=i.materials.get("plasticDark"),O=(k,H,W,ee,Z,q,fe,le={})=>{let ce=Math.min(y*k,y*H),pe=Math.max(y*k,y*H);for(let we of a?[1]:[1,-1]){let _e=P?E:T,be=we>0?_e*Z:-_e*u-_e*Z,Xe=we>0?_e*q:-_e*u-_e*q;P?We(_,ce,pe,W,ee,Math.min(be,Xe),Math.max(be,Xe),fe,{moving:!0,cast:!1,...le}):We(_,Math.min(be,Xe),Math.max(be,Xe),W,ee,ce,pe,fe,{moving:!0,cast:!1,...le})}},K=l.handleHeight;if(O(M-.2,M-.06,K-.012,K+.008,.04,.058,F),O(M-.085,M-.06,K-.014,K+.01,0,.045,F),a){O(M-.135,M-.06,l.lockHeight-.08,l.lockHeight+.14,0,.042,G,{r:.01}),O(.04,.3,r.head-c-.1,r.head-c-.04,0,.06,F),O(.28,.6,r.head-c-.047,r.head-c-.032,.03,.045,F);let k=P?E:T;for(let[H,W,ee,Z]of[[.0175,0,.008,i.materials.get("latch")],[.0075,.008,.011,G]]){let q=new Ye(new zn(H,H,ee-W,24),Z),fe=k*(W+ee)/2,le=y*M/2;P?(q.position.set(le,l.peepholeHeight,fe),q.rotation.x=Math.PI/2):(q.position.set(fe,l.peepholeHeight,le),q.rotation.z=Math.PI/2),_.add(q)}O(M-.14,M-.05,l.latchHeight-.02,l.latchHeight+.02,0,.03,F),O(M-.122,M-.088,l.lockHeight-.065,l.lockHeight-.031,.042,.058,F),O(M-.146,M-.064,l.lockHeight+.028,l.lockHeight+.031,.042,.0435,F),O(M-.118,M-.092,l.lockHeight+.062,l.lockHeight+.074,.042,.046,F),O(M-.105,M-.04,K-.04,K+.036,0,.006,F),O(.01,M-.01,.02,.035,0,.004,G)}let I=Math.sign(P?-E*y:T*y),B=(r.openDeg??90)*Math.PI/180,j=i.state.get(`door.${r.id}.open`)?1:0,ie=0,$=!1,Q=0,ue=(k=!0)=>{let H=I*B*z_(j)+(ie>0?Math.sin(ie*40)*.012*ie:0);_.rotation.y=H;let W=Math.cos(_.rotation.y),ee=Math.sin(_.rotation.y),Z=P?y*M:0,q=P?0:y*M;if(!k){i.collision.setDynamic(r.id,null);return}i.collision.setDynamic(r.id,{type:"segment",x0:_.position.x,z0:_.position.z,x1:_.position.x+Z*W+q*ee,z1:_.position.z-Z*ee+q*W,thickness:u})};ue(),i.state.set(`door.${r.id}.t`,j),i.interact.add(_,{id:`door.${r.id}`,label:()=>i.state.get(`door.${r.id}.locked`)?"\uC7A0\uAE34 \uBB38":i.state.get(`door.${r.id}.open`)?"\uBB38 \uB2EB\uAE30":"\uBB38 \uC5F4\uAE30",onUse:()=>{if(i.state.get(`door.${r.id}.locked`)){ie=1,i.hud.toast("\uBB38\uC774 \uC7A0\uACA8 \uC788\uC5B4\uC694");return}i.state.set(`door.${r.id}.open`,!i.state.get(`door.${r.id}.open`))}}),s.push(k=>{let H=i.state.get(`door.${r.id}.open`)&&!i.state.get(`door.${r.id}.locked`)?1:0;if(!(j!==H||ie>0))return;j<H?j=Math.min(H,j+k/B0):j>H&&(j=Math.max(H,j-k/B0)),ie>0&&(ie=Math.max(0,ie-k/.4)),ue(j===H),i.state.set(`door.${r.id}.t`,j),j===H&&ie===0?(i.invalidate($?"all":"shadows"),$=!1):j!==H&&($=!0,Q++%3===0&&i.invalidate("shadows"))})}return{object3d:n,update:r=>s.forEach(o=>o(r))}}var gu={};mn(gu,{create:()=>V_});var B_=1.15,k_=.015,G_=.93;function V_(i){let e=i.layout,t=e.CEILING_H,n=new $e;n.name="\uB4F1\uACFC \uC2A4\uC704\uCE58";for(let s of e.LIGHTS.filter(r=>r.kind==="ceiling")){let r=s.size/2,o=i.materials.clone("ledDiffuser"),a=o.color.clone(),l=i.materials.get("lampFrame"),c=k_,u=t-.04;We(n,s.x-r,s.x+r,u,t-.001,s.z-r,s.z-r+c,l,{cast:!1}),We(n,s.x-r,s.x+r,u,t-.001,s.z+r-c,s.z+r,l,{cast:!1}),We(n,s.x-r,s.x-r+c,u,t-.001,s.z-r+c,s.z+r-c,l,{cast:!1}),We(n,s.x+r-c,s.x+r,u,t-.001,s.z-r+c,s.z+r-c,l,{cast:!1}),We(n,s.x-r+c,s.x+r-c,t-.032,t-.002,s.z-r+c,s.z+r-c,o,{cast:!1,name:s.name});let h=f=>{o.emissiveIntensity=f?B_:0,o.color.copy(a),f||o.color.multiplyScalar(G_)};h(i.state.get(`light.${s.id}.on`)),i.state.on(`light.${s.id}.on`,h)}for(let s of e.SWITCHES){let r=new $e;r.name="\uC2A4\uC704\uCE58",r.position.set(s.x,s.y,s.z),r.rotation.y=Math.atan2(s.face[0],s.face[2]),n.add(r),We(r,-.035,.035,-.06,.06,0,.008,i.materials.get("switchPlate"),{cast:!1,moving:!0,r:.003});let o=We(r,-.028,.028,-.037,.037,.006,.014,i.materials.get("plasticWhite"),{cast:!1,moving:!0,r:.002}),a=i.materials.clone("switchLed");We(r,-.004,.004,-.05,-.04,.008,.0095,a,{cast:!1,moving:!0});let l=`light.${s.light}.on`,c=u=>{o.rotation.x=u?-.14:.14,a.emissiveIntensity=u?0:.7};c(i.state.get(l)),i.state.on(l,c),i.interact.add(r,{id:s.id,label:()=>i.state.get(l)?"\uBD88 \uB044\uAE30":"\uBD88 \uCF1C\uAE30",onUse:()=>i.state.set(l,!i.state.get(l))})}for(let s of e.OUTLETS){let r=new $e;r.name="\uCF58\uC13C\uD2B8",r.position.set(s.x,s.y,s.z),r.rotation.y=Math.atan2(s.face[0],s.face[2]),n.add(r),We(r,-.035,.035,-.06,.06,0,.008,i.materials.get("switchPlate"),{cast:!1,moving:!0,r:.003});let o=(a,l,c,u,h=0,f=0)=>{let d=gn(r,a,a,l,u,h,f,c,{cast:!1,moving:!0,segments:24});d.rotation.x=Math.PI/2};for(let a of[-.026,.026]){o(.019,.002,.0085,i.materials.get("gasket"),0,a),o(.0165,.002,.0089,i.materials.get("plasticWhite"),0,a);for(let l of[-.0095,.0095])o(.0025,.0012,.0097,i.materials.get("plasticDark"),l,a)}}return{object3d:n}}var xu={};mn(xu,{create:()=>H_});function H_(i){let e=i.layout.FURNITURE.desk,t=i.materials.get("furnitureWhite"),n=new $e;return n.name=e.name,We(n,e.x0,e.x1,e.h-.028,e.h,e.z0,e.z1,t,{r:.004}),We(n,e.x0+.04,e.x0+.065,0,e.h-.028,e.z0+.04,e.z1-.04,t),We(n,e.x1-.065,e.x1-.04,0,e.h-.028,e.z0+.04,e.z1-.04,t),We(n,e.x0+.065,e.x1-.065,e.h-.33,e.h-.028,e.z0+.06,e.z0+.078,t),{object3d:n}}var vu={};mn(vu,{create:()=>W_});function W_(i){let e=i.layout.FURNITURE.chair,t=i.materials.clone("chairFabric");t.color.set(12896204);let n=i.materials.get("plasticDark"),s=new $e;s.name=e.name,s.position.set(e.x,0,e.z),s.rotation.y=e.yawDeg*Math.PI/180;let r={moving:!0};We(s,-.23,.23,e.seatH-.07,e.seatH,-.23,.23,t,{r:.03,...r});let o=new Ye(X_(),t);o.position.set(0,e.seatH+.13,.225),o.castShadow=o.receiveShadow=!0,s.add(o),We(s,-.02,.02,e.seatH-.02,e.seatH+.2,.2,.235,n,r),gn(s,.026,.026,e.seatH-.15,i.materials.get("chrome"),0,(e.seatH-.07+.08)/2+.01,0,r),gn(s,.05,.05,.05,n,0,.0825,0,r),We(s,-.1,.1,e.seatH-.11,e.seatH-.07,-.1,.1,n,r);let a=new bs(.03,12,8);for(let h=0;h<5;h++){let f=new $e;f.rotation.y=h*Math.PI*2/5,s.add(f),We(f,-.022,.022,.065,.1,0,.3,n,r);let d=new Ye(a,n);d.position.set(0,.035,.29),d.castShadow=!0,f.add(d)}let l="furniture:chair",c=0,u=h=>{c-=h,c<=0&&(c=.1,i.invalidate("shadows"))};return i.interact.add(s,{id:"chair",label:()=>i.player?.resting?null:"\uC758\uC790\uC5D0 \uC549\uAE30",onUse:()=>{i.player?.resting||(i.collision.ignore(l,!0),i.player.sit({x:s.position.x,z:s.position.z,eyeY:e.seatH+e.seatedEye,roll:e.rollSpeed,radius:e.radius,onMove(h,f){s.position.x=h,s.position.z=f,u(1/60)},onStand(){i.collision.moveFurniture(l,s.position.x,s.position.z),i.collision.ignore(l,!1)},onYaw(h,f){let d=h-s.rotation.y;d=Math.atan2(Math.sin(d),Math.cos(d)),!(Math.abs(d)<1e-4)&&(s.rotation.y+=d*(1-Math.exp(-f*10)),u(f))},standAt(h){let f=[];for(let d of[0,1,-1,2,-2,3,-3,4]){let p=h+d*Math.PI/4;f.push({x:s.position.x-Math.sin(p)*e.standOff,z:s.position.z-Math.cos(p)*e.standOff})}return f}}))}}),{object3d:s}}function X_(){let s=new _t(.42,.48,.03,20,16,1),r=s.attributes.position,o=s.attributes.uv;for(let a=0;a<r.count;a++){let l=r.getX(a),c=r.getY(a)+.48/2,u=r.getZ(a),h=c/.48;l*=.78+.22*Math.sqrt(h);let f=.42/2*(.78+.22*Math.sqrt(h)),d=Math.abs(l)-(f-.12);d>0&&(c=Math.min(c,.48-.12+Math.sqrt(Math.max(0,.12*.12-d*d)))),u-=.9*l*l+.018*Math.sin(Math.PI*Math.min(1,h*1.6)),r.setXYZ(a,l,c,u),o.setXY(a,l,c)}return s.computeVertexNormals(),s}var yu={};mn(yu,{create:()=>Z_});var q_=95,k0=.7,Y_=i=>i*i*(3-2*i);function Z_(i){let e=i.layout.FURNITURE.wardrobe,t=i.materials.get("furnitureWhite"),n=i.materials.get("metalHandle"),s=.018,r=.07,o=.02,a=e.x0+o,l=new $e;l.name=e.name;let c=new $e;c.name="\uC637\uC7A5 \uBAB8\uD1B5",l.add(c),We(c,a,e.x1,r,e.h,e.z0,e.z0+s,t),We(c,a,e.x1,r,e.h,e.z1-s,e.z1,t),We(c,a,e.x1,e.h-s,e.h,e.z0+s,e.z1-s,t),We(c,a,e.x1,r,r+s,e.z0+s,e.z1-s,t),We(c,e.x1-.008,e.x1,r+s,e.h-s,e.z0+s,e.z1-s,t),We(c,a+.03,e.x1,0,r,e.z0+.01,e.z1-.01,t),We(c,a+.01,e.x1-.008,1.74,1.74+s,e.z0+s,e.z1-s,t),gn(c,.012,.012,e.z1-e.z0-2*s,n,(a+e.x1)/2,1.64,(e.z0+e.z1)/2).rotation.x=Math.PI/2;let u=(e.z1-e.z0)/2-.0035,h=["north","south"].map(p=>{let v=p==="north"?1:-1,m=p==="north"?e.z0+.002:e.z1-.002,x=new $e;x.name=`\uC637\uC7A5 \uBB38 (${p==="north"?"\uBD81\uCABD":"\uB0A8\uCABD"})`,x.position.set(a,0,m),l.add(x);let y={moving:!0};We(x,-o,0,r+.01,e.h-.004,Math.min(0,v*u),Math.max(0,v*u),t,{...y,r:.003});let M=i.materials.get("latch");for(let E of[.25,1.85]){gn(x,.0175,.0175,.004,M,.002,E,v*.03,{...y,cast:!1,segments:16}).rotation.z=Math.PI/2;let C=p==="north"?e.z0+s:m-.032,U=p==="north"?m+.032:e.z1-s;We(c,a+.004,a+.045,E-.01,E+.01,C,U,M,{cast:!1})}let S=v*(u-.045),b=v*(u-.03);We(x,-o-.02,-o,.95,1.2,Math.min(S,b),Math.max(S,b),n,y);let w=`wardrobe.${p}.open`,g=`wardrobe.${p}`,_=i.state.get(w)?1:0,P=0,T=(E=!0)=>{let C=-v*(q_*Math.PI/180)*Y_(_);if(x.rotation.y=C,!E||_===0){i.collision.setDynamic(g,null);return}i.collision.setDynamic(g,{type:"segment",x0:a,z0:m,x1:a+v*u*Math.sin(C),z1:m+v*u*Math.cos(C),thickness:o})};return T(),i.interact.add(x,{id:g,label:()=>i.state.get(w)?"\uC637\uC7A5 \uB2EB\uAE30":"\uC637\uC7A5 \uC5F4\uAE30",onUse:()=>i.state.set(w,!i.state.get(w))}),E=>{let C=i.state.get(w)?1:0;if(_===C)return;_=_<C?Math.min(C,_+E/k0):Math.max(C,_-E/k0);let U=_===C;T(U),U?i.invalidate("all"):P++%3===0&&i.invalidate("shadows")}}),f=["wardrobe.north.open","wardrobe.south.open"],d=()=>f.some(p=>i.state.get(p));return i.interact.add(c,{id:"wardrobe.body",reach:i.layout.PLAYER.reach+(e.x1-e.x0),label:()=>d()?"\uC637\uC7A5 \uB2EB\uAE30":"\uC637\uC7A5 \uC5F4\uAE30",onUse:()=>{let p=!d();for(let v of f)i.state.set(v,p)}}),{object3d:l,update:p=>h.forEach(v=>v(p))}}var _u={};mn(_u,{create:()=>K_});function K_(i){let e=i.layout.FURNITURE.bookshelf,t=i.materials.get("furnitureWhite"),n=.018,s=(e.z0+e.z1)/2,r=new $e;r.name=e.name;for(let a of[e.z0,s-n/2,e.z1-n])We(r,e.x0,e.x1,0,e.h,a,a+n,t);We(r,e.x1-.008,e.x1,0,e.h,e.z0,e.z1,t),We(r,e.x0+.01,e.x0+.028,0,.06,e.z0+n,e.z1-n,t);let o=(e.h-.06-n)/5;for(let a=0;a<=5;a++){let l=.06+a*o;We(r,e.x0+.002,e.x1-.008,l,l+n,e.z0+n,s-n/2,t),We(r,e.x0+.002,e.x1-.008,l,l+n,s+n/2,e.z1-n,t)}return{object3d:r}}var Mu={};mn(Mu,{create:()=>j_});function j_(i){let e=i.layout.FURNITURE.bed,t=i.materials.get("furnitureWhite"),n=new $e;n.name=e.name;let s=e.head==="east",r=h=>s?e.x1-h:e.x0+h,o=(h,f)=>[Math.min(r(h),r(f)),Math.max(r(h),r(f))],a=e.x1-e.x0;We(n,...o(.04,a),.1,.27,e.z0+.005,e.z1,t,{r:.006}),We(n,...o(.04,a-.05),0,.1,e.z0+.05,e.z1-.05,t,{r:.004}),We(n,...o(0,.04),0,.92,e.z0+.005,e.z1,t,{r:.006}),We(n,...o(.05,a-.012),.27,.48,e.z0+.015,e.z1-.012,i.materials.get("mattress"),{r:.05}),We(n,...o(.62,a+.03),.33,.545,e.z0+.012,e.z1+.035,i.materials.get("bedding"),{r:.04}),We(n,...o(.56,.7),.33,.565,e.z0+.012,e.z1+.035,i.materials.get("bedding"),{r:.045});let[l,c]=o(.1,.5),u=new Ye(J_(c-l,.13,e.z1-e.z0-.32),i.materials.get("pillow"));return u.position.set((l+c)/2,.47,(e.z0+e.z1)/2),u.castShadow=u.receiveShadow=!0,u.userData.static=!0,n.add(u),i.interact.add(n,{id:"bed",label:()=>i.player?.resting?null:"\uCE68\uB300\uC5D0 \uB215\uAE30",onUse:()=>{if(i.player?.resting)return;let h=(e.z0+e.z1)/2,f=e.z1+e.standOff;i.player.lie({x:r(e.headAt),z:h,eyeY:e.lyingEye,head:new D(s?1:-1,0,0),standAt:()=>[r(.7),r(1.2),r(.3),r(1.7)].map(d=>({x:d,z:f})).concat([{x:s?e.x0-e.standOff:e.x1+e.standOff,z:h}]),standYaw:Math.PI})}}),{object3d:n}}function J_(i,e,t){let n=new _t(i,e,t,10,4,14),s=n.attributes.position,r=n.attributes.uv;for(let o=0;o<s.count;o++){let a=s.getX(o),l=s.getY(o),c=s.getZ(o),u=2*a/i,h=2*c/t,f=.35+.65*Math.sqrt(Math.max(0,1-u*u))*Math.sqrt(Math.max(0,1-h*h)),d=l/e*f*e+e*f/2;s.setXYZ(o,a*(1-.05*h*h),d,c*(1-.04*u*u)),r.setXY(o,a+c,d)}return n.computeVertexNormals(),n}var Su={};mn(Su,{create:()=>Q_});function Q_(i){let e=i.layout,t=e.LIGHTS.find(d=>d.id==="desk-lamp");if(!t)return null;let n=i.materials.get("lampBody"),s=i.materials.clone("ledDiffuser"),r=new $e;r.name=t.name,r.position.set(t.x,e.FURNITURE.desk.h,t.z);let o={moving:!0};gn(r,.075,.08,.016,n,0,.008,0,o),gn(r,.008,.008,.36,n,0,.19,0,o),gn(r,.007,.007,.22,n,-.09,.39,0,o).rotation.z=1.15;let a=gn(r,.03,.075,.1,n,-.2,.39,0,o);a.rotation.z=-.25,gn(a,.06,.06,.006,s,0,-.053,0,{...o,cast:!1});for(let[d,p]of[[0,.345],[-.19,.435]])gn(r,.012,.012,.02,n,d,p,0,o).rotation.x=Math.PI/2;let l=`light.${t.id}.on`,c=d=>{s.emissiveIntensity=d?2.2:0};c(i.state.get(l)),i.state.on(l,c),i.interact.add(r,{id:t.id,label:()=>i.state.get(l)?"\uC2A4\uD0E0\uB4DC \uB044\uAE30":"\uC2A4\uD0E0\uB4DC \uCF1C\uAE30",onUse:()=>i.state.set(l,!i.state.get(l))});let u=new $e;u.name=t.name,u.add(r);let h=e.FURNITURE.desk,f=e.OUTLETS.find(d=>d.room==="desk");if(f){let d=f.x+f.face[0]*.012,p=h.h+.003,v=f.y-.026,m=[[t.x+.05,p,t.z+.04],[d-.03,p,t.z+.12],[d,p,h.z1-.12],[d,p,h.z1-.01],[d,h.h-.05,h.z1+.03],[d,.2,h.z1+.04],[d,.004,h.z1+.09],[d,.004,f.z-.12],[d,v-.06,f.z-.01],[d,v-.012,f.z]].map(([y,M,S])=>new D(y,M,S)),x=new Ye(new ao(new fr(m,!1,"centripetal"),140,.002,6),i.materials.get("plasticWhite"));x.name="\uC2A4\uD0E0\uB4DC \uC804\uC120",x.userData.static=!0,u.add(x),We(u,Math.min(d,f.x)-.004,Math.max(d,f.x),v-.012,v+.012,f.z-.012,f.z+.012,i.materials.get("plasticWhite"),{cast:!1,r:.003})}return{object3d:u}}var bu={};mn(bu,{create:()=>$_});var Bo=class i extends Ye{constructor(e,t={}){super(e),this.isReflector=!0,this.type="Reflector",this.forceUpdate=!1,this._reflectionCameras=new WeakMap;let n=this,s=t.color!==void 0?new Pe(t.color):new Pe(8355711),r=t.textureWidth||512,o=t.textureHeight||512,a=t.clipBias||0,l=t.shader||i.ReflectorShader,c=t.multisample!==void 0?t.multisample:4,u=new On,h=new D,f=new D,d=new D,p=new tt,v=new D(0,0,-1),m=new gt,x=new D,y=new D,M=new gt,S=new tt,b=new Tt(r,o,{samples:c,type:Mt}),w=new vt({name:l.name!==void 0?l.name:"unspecified",uniforms:Xt.clone(l.uniforms),fragmentShader:l.fragmentShader,vertexShader:l.vertexShader});w.uniforms.tDiffuse.value=b.texture,w.uniforms.color.value=s,w.uniforms.textureMatrix.value=S,this.material=w,this.onBeforeRender=function(g,_,P){let T=this.getReflectionCamera(P);if(f.setFromMatrixPosition(n.matrixWorld),d.setFromMatrixPosition(P.matrixWorld),p.extractRotation(n.matrixWorld),h.set(0,0,1),h.applyMatrix4(p),x.subVectors(f,d),x.dot(h)>0===!0&&this.forceUpdate===!1)return;x.reflect(h).negate(),x.add(f),p.extractRotation(P.matrixWorld),v.set(0,0,-1),v.applyMatrix4(p),v.add(d),y.subVectors(f,v),y.reflect(h).negate(),y.add(f),T.position.copy(x),T.up.set(0,1,0),T.up.applyMatrix4(p),T.up.reflect(h),T.lookAt(y),T.far=P.far,T.updateMatrixWorld(),T.projectionMatrix.copy(P.projectionMatrix),T.projectionMatrix.elements[8]*=-1,T.projectionMatrix.elements[12]*=-1,S.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),S.multiply(T.projectionMatrix),S.multiply(T.matrixWorldInverse),S.multiply(n.matrixWorld),u.setFromNormalAndCoplanarPoint(h,f),u.applyMatrix4(T.matrixWorldInverse),m.set(u.normal.x,u.normal.y,u.normal.z,u.constant);let C=T.projectionMatrix;T.isOrthographicCamera?(M.x=(Math.sign(m.x)+C.elements[8])/C.elements[0],M.y=(Math.sign(m.y)+C.elements[9])/C.elements[5],M.z=-P.far,M.w=1):(M.x=(Math.sign(m.x)+C.elements[8])/C.elements[0],M.y=(Math.sign(m.y)+C.elements[9])/C.elements[5],M.z=-1,M.w=(1+C.elements[10])/C.elements[14]),m.multiplyScalar(2/m.dot(M)),C.elements[2]=m.x,C.elements[6]=m.y,T.isOrthographicCamera?(C.elements[10]=m.z-a,C.elements[14]=m.w-1):(C.elements[10]=m.z+1-a,C.elements[14]=m.w),n.visible=!1;let U=g.getRenderTarget(),N=g.xr.enabled,F=g.shadowMap.autoUpdate;g.xr.enabled=!1,g.shadowMap.autoUpdate=!1,g.setRenderTarget(b),g.state.buffers.depth.setMask(!0),g.autoClear===!1&&g.clear(),g.render(_,T),g.xr.enabled=N,g.shadowMap.autoUpdate=F,g.setRenderTarget(U);let G=P.viewport;G!==void 0&&g.state.viewport(G),n.visible=!0,this.forceUpdate=!1},this.getRenderTarget=function(){return b},this.dispose=function(){b.dispose(),n.material.dispose()},this.getReflectionCamera=function(g){let _=this._reflectionCameras.get(g);return _===void 0&&(_=g.clone(),this._reflectionCameras.set(g,_)),_}}};Bo.ReflectorShader={name:"ReflectorShader",uniforms:{color:{value:null},tDiffuse:{value:null},textureMatrix:{value:null}},vertexShader:`
		uniform mat4 textureMatrix;
		varying vec4 vUv;

		#include <common>
		#include <logdepthbuf_pars_vertex>

		void main() {

			vUv = textureMatrix * vec4( position, 1.0 );

			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

			#include <logdepthbuf_vertex>

		}`,fragmentShader:`
		uniform vec3 color;
		uniform sampler2D tDiffuse;
		varying vec4 vUv;

		#include <logdepthbuf_pars_fragment>

		float blendOverlay( float base, float blend ) {

			return( base < 0.5 ? ( 2.0 * base * blend ) : ( 1.0 - 2.0 * ( 1.0 - base ) * ( 1.0 - blend ) ) );

		}

		vec3 blendOverlay( vec3 base, vec3 blend ) {

			return vec3( blendOverlay( base.r, blend.r ), blendOverlay( base.g, blend.g ), blendOverlay( base.b, blend.b ) );

		}

		void main() {

			#include <logdepthbuf_fragment>

			vec4 base = texture2DProj( tDiffuse, vUv );
			gl_FragColor = vec4( blendOverlay( base.rgb, color ), 1.0 );

			#include <tonemapping_fragment>
			#include <colorspace_fragment>

		}`};function $_(i){let e=i.layout,t=e.MIRROR;if(!t)return null;let n=e.WALLS.find(g=>g.id===t.wall),s=e.ROOMS[t.room],r=new $e;r.name=t.name;let o=t.facing[0],a=o>0?n.x1:n.x0,l=Math.min(a,a+o*t.depth),c=Math.max(a,a+o*t.depth),u=i.materials.get("mirrorFrame"),h={r:.004,name:"\uAC70\uC6B8 \uD2C0"};We(r,l,c,t.bottom+.001,t.top-.001,t.a0+.001,t.a1-.001,u,{name:"\uAC70\uC6B8 \uD2C0"});let f=Math.min(a,a+o*(t.depth+.007)),d=Math.max(a,a+o*(t.depth+.007));We(r,f,d,t.bottom,t.bottom+t.frame,t.a0,t.a1,u,h),We(r,f,d,t.top-t.frame,t.top,t.a0,t.a1,u,h),We(r,f,d,t.bottom+t.frame,t.top-t.frame,t.a0,t.a0+t.frame,u,h),We(r,f,d,t.bottom+t.frame,t.top-t.frame,t.a1-t.frame,t.a1,u,h);let p=i.quality.tier,v=p==="high"?1:p==="mid"?.75:.5,m=t.a1-t.a0-2*t.frame,x=t.top-t.bottom-2*t.frame,y=new Bo(new Sn(m,x),{textureWidth:Math.round(720*v),textureHeight:Math.round(720*v*x/m),color:new Pe().setRGB(.45,.465,.46),clipBias:.002,multisample:0});y.name="\uAC70\uC6B8 \uC720\uB9AC",y.rotation.y=o*Math.PI/2,y.position.set(a+o*(t.depth+.001),(t.bottom+t.top)/2,(t.a0+t.a1)/2),y.userData.noAO=!0,y.userData.skipGI=!0,r.add(y);let M=y.getReflectionCamera(i.camera);M.layers.enable(e.CHARACTER.layer),M.layers.enable(e.CHARACTER.headLayer);let S=e.DOORS.filter(g=>!e.WALLS.find(_=>_.id===g.wall).exterior),b=()=>{let g=i.camera.position;return g.x>=s.x0-.2&&g.x<=s.x1+.2&&g.z>=s.z0-.2&&g.z<=s.z1+.2?!0:S.some(_=>(i.state.get(`door.${_.id}.t`)??1)>.02)},w=y.onBeforeRender;return y.onBeforeRender=function(g,_,P){i.metering||_.overrideMaterial||P!==i.camera||!b()||w.call(this,g,_,P)},{object3d:r}}var Nu={};mn(Nu,{create:()=>aM});function eM(i,e,t,n,s){let r=(i-n[0])/s[0],o=(e-n[1])/s[1],a=(t-n[2])/s[2],l=Math.sqrt(r*r+o*o+a*a),c=r/s[0],u=o/s[1],h=a/s[2],f=Math.sqrt(c*c+u*u+h*h);return f<1e-9?-Math.min(s[0],s[1],s[2]):l*(l-1)/f}function tM(i,e,t,n,s,r,o){let a=s[0]-n[0],l=s[1]-n[1],c=s[2]-n[2],u=a*a+l*l+c*c,h=r-o,f=u-h*h,d=1/u,p=i-n[0],v=e-n[1],m=t-n[2],x=p*a+v*l+m*c,y=x-u,M=p*u-a*x,S=v*u-l*x,b=m*u-c*x,w=M*M+S*S+b*b,g=x*x*u,_=y*y*u,P=Math.sign(h)*h*h*w;return Math.sign(y)*f*_>P?Math.sqrt(w+_)*d-o:Math.sign(x)*f*g<P?Math.sqrt(w+g)*d-r:(Math.sqrt(w*f*d)+x*h)*d-r}function G0(i,e,t){if(t<=1e-6)return Math.min(i,e);let n=Math.max(t-Math.abs(i-e),0)/t;return Math.min(i,e)-n*n*t*.25}var wu=(i,e,t)=>{let n=Math.min(1,Math.max(0,(t-i)/(e-i)));return n*n*(3-2*n)},V0=1;function Wt(i,e,t,n){let s=Math.max(e[0],e[1],e[2])*.1+n+.03;return{f:(r,o,a)=>eM(r,o,a,i,e),box:[i[0]-e[0]-s,i[1]-e[1]-s,i[2]-e[2]-s,i[0]+e[0]+s,i[1]+e[1]+s,i[2]+e[2]+s],k:n,bone:t}}function bi(i,e,t,n,s,r){let o=Math.max(t,n)+r+.03;return{f:(a,l,c)=>tM(a,l,c,i,e,t,n),box:[Math.min(i[0],e[0])-o,Math.min(i[1],e[1])-o,Math.min(i[2],e[2])-o,Math.max(i[0],e[0])+o,Math.max(i[1],e[1])+o,Math.max(i[2],e[2])+o],k:r,bone:s}}var H0=(i,e,t,n)=>e>i.box[0]&&t>i.box[1]&&n>i.box[2]&&e<i.box[3]&&t<i.box[4]&&n<i.box[5];function hc(i,e,t,n){let s=V0;for(let r of i)H0(r,e,t,n)&&(s=G0(s,r.f(e,t,n),r.k));return s}function Tu(i,e,t,n){let s=Math.ceil((t[0]-e[0])/n)+1,r=Math.ceil((t[1]-e[1])/n)+1,o=Math.ceil((t[2]-e[2])/n)+1,a=[s,r,o],l=new Float32Array(s*r*o);for(let M=0,S=0;M<o;M++)for(let b=0;b<r;b++)for(let w=0;w<s;w++,S++)l[S]=i(e[0]+w*n,e[1]+b*n,e[2]+M*n);let c=(M,S,b)=>l[M+s*(S+r*b)],u=s-1,h=r-1,f=new Int32Array(u*h*(o-1)).fill(-1),d=[],p=[[0,1],[2,3],[4,5],[6,7],[0,2],[1,3],[4,6],[5,7],[0,4],[1,5],[2,6],[3,7]],v=new Float32Array(8);for(let M=0;M<o-1;M++)for(let S=0;S<r-1;S++)for(let b=0;b<s-1;b++){let w=0;for(let E=0;E<8;E++)v[E]=c(b+(E&1),S+(E>>1&1),M+(E>>2&1)),v[E]<0&&w++;if(w===0||w===8)continue;let g=0,_=0,P=0,T=0;for(let[E,C]of p){let U=v[E],N=v[C];if(U<0==N<0)continue;let F=U/(U-N);g+=(E&1)+((C&1)-(E&1))*F,_+=(E>>1&1)+((C>>1&1)-(E>>1&1))*F,P+=(E>>2&1)+((C>>2&1)-(E>>2&1))*F,T++}f[b+u*(S+h*M)]=d.length/3,d.push(e[0]+(b+g/T)*n,e[1]+(S+_/T)*n,e[2]+(M+P/T)*n)}let m=[],x=M=>f[M[0]+u*(M[1]+h*M[2])],y=[0,0,0];for(let M=0;M<3;M++){let S=(M+1)%3,b=(M+2)%3;for(let w=0;w<o;w++)for(let g=0;g<r;g++)for(let _=0;_<s;_++){if(y[0]=_,y[1]=g,y[2]=w,y[M]>=a[M]-1||y[S]<1||y[b]<1||y[S]>a[S]-2||y[b]>a[b]-2)continue;let P=c(_,g,w),T=[_,g,w];T[M]++;let E=c(T[0],T[1],T[2]);if(P<0==E<0)continue;let C=[...y];C[S]--,C[b]--;let U=[...y];U[b]--;let N=[...y];N[S]--;let F=x(C),G=x(U),O=x(y),K=x(N);F<0||G<0||O<0||K<0||(P<0?m.push(F,G,O,F,O,K):m.push(F,O,G,F,K,O))}}return{pos:d,tris:m}}function Au(i,e,t){let n=new Float32Array(e.length),s=[[1,-1,-1],[-1,-1,1],[-1,1,-1],[1,1,1]];for(let r=0;r<e.length;r+=3){let o=0,a=0,l=0;for(let[u,h,f]of s){let d=i(e[r]+u*t,e[r+1]+h*t,e[r+2]+f*t);o+=u*d,a+=h*d,l+=f*d}let c=Math.hypot(o,a,l)||1;n[r]=o/c,n[r+1]=a/c,n[r+2]=l/c}return n}function W0({look:i,k:e,at:t,index:n,parent:s}){let r=i.build,o=r.limbs,a=(I,B,j)=>[I*e,B*e,j*e],l=I=>{let B=t(I);return[B.x,B.y,B.z]},c=(I,B)=>[I[0]+B[0],I[1]+B[1],I[2]+B[2]],u=(I,B,j)=>[I[0]+(B[0]-I[0])*j,I[1]+(B[1]-I[1])*j,I[2]+(B[2]-I[2])*j],h=I=>I*e,f=[Wt(a(0,.905,.024),[h(.142*r.hips),h(.105),h(.084)],"hips",h(.05)),Wt(a(0,1.06,.014),[h(.133*r.waist),h(.13),h(.072*r.waist)],"spine",h(.07)),Wt(a(0,1.245,.016),[h(.142*r.chest),h(.165),h(.09*r.chest)],"chest",h(.06)),bi(a(0,1.42,.016),a(0,1.565,.01),h(.057),h(.048),"neck",h(.05)),Wt(a(0,1.315,-.004),[h(.13*r.chest),h(.075),h(.062)],"chest",h(.05))];for(let I of[1,-1])f.push(Wt(a(I*.064*r.hips,.872,.048),[h(.076*r.hips),h(.092),h(.07)],"hips",h(.05)),bi(a(I*.035,1.47,.022),a(I*.158*r.shoulders,1.418,.014),h(.036),h(.04),I>0?"clavicleR":"clavicleL",h(.05)));let d=(I,B)=>{let j=l(`upperArm${I}`),ie=l(`foreArm${I}`),$=l(`hand${I}`),Q=`upperArm${I}`,ue=`foreArm${I}`;return[Wt(c(j,a(B*.012,-.03,.004)),[h(.05*o),h(.075),h(.054*o)],Q,h(.03)),bi(c(j,a(0,-.015,0)),ie,h(.045*o),h(.034*o),Q,h(.02)),Wt(c(u(j,ie,.52),a(0,0,-.012)),[h(.036*o),h(.08),h(.034*o)],Q,h(.03)),Wt(c(u(j,ie,.45),a(0,0,.016)),[h(.036*o),h(.085),h(.034*o)],Q,h(.03)),Wt(c(ie,a(0,0,.006)),[h(.033*o),h(.036),h(.034*o)],ue,h(.02)),bi(ie,$,h(.035*o),h(.023*o),ue,h(.02)),Wt(c(u(ie,$,.25),a(0,0,-.002)),[h(.039*o),h(.07),h(.034*o)],ue,h(.03))]},p=(I,B)=>{let j=l(`thigh${I}`),ie=l(`shin${I}`),$=l(`foot${I}`),Q=`thigh${I}`,ue=`shin${I}`,k=`foot${I}`,H=$[0];return[bi(c(j,a(0,0,.006)),c(ie,a(0,.03,0)),h(.08*o),h(.055*o),Q,h(.03)),Wt(c(u(j,ie,.8),a(-B*.02,0,-.012)),[h(.04*o),h(.075),h(.042*o)],Q,h(.04)),Wt(c(u(j,ie,.45),a(B*.006,0,-.022)),[h(.068*o),h(.16),h(.058*o)],Q,h(.04)),Wt(c(u(j,ie,.38),a(-B*.004,0,.03)),[h(.064*o),h(.15),h(.054*o)],Q,h(.04)),Wt(c(ie,a(0,.004,-.012)),[h(.04*o),h(.056),h(.044*o)],ue,h(.035)),bi(ie,c($,a(0,.01,0)),h(.048*o),h(.03*o),ue,h(.03)),Wt(c(u(ie,$,.28),a(0,0,.026)),[h(.048*o),h(.1),h(.046*o)],ue,h(.03)),Wt(c($,a(0,-.004,.004)),[h(.032*o),h(.032),h(.034)],k,h(.02)),Wt([H,h(.036),$[2]+h(.032)],[h(.032),h(.038),h(.034)],k,h(.025)),Wt([H+B*h(.002),h(.03),$[2]-h(.045)],[h(.042),h(.032),h(.1)],k,h(.03)),Wt([H+B*h(.004),h(.019),$[2]-h(.148)],[h(.044),h(.02),h(.048)],k,h(.02))]},v=[{prims:d("R",1),kind:"arm"},{prims:d("L",-1),kind:"arm"},{prims:p("R",1),kind:"leg"},{prims:p("L",-1),kind:"leg"}],m=[...f,...v.flatMap(I=>I.prims)],x=I=>h(.05)*wu(1.28*e,1.36*e,I),y=I=>h(.05)*wu(.72*e,.84*e,I),M=(I,B,j)=>{let ie=hc(f,I,B,j);for(let $ of v){let Q=hc($.prims,I,B,j);Q>=V0||(ie=G0(ie,Q,$.kind==="arm"?x(B):y(B)))}return Math.max(ie,-B)},S=.0095*e,b=[1/0,-.02*e,1/0],w=[-1/0,1.66*e,-1/0];for(let I of m)for(let B of[0,2])b[B]=Math.min(b[B],I.box[B]),w[B]=Math.max(w[B],I.box[B+3]);let g=Tu(M,b,w,S),_={pos:g.pos,nrm:Array.from(Au(M,g.pos,S*.5)),idx:g.tris,si:[],sw:[]},P=(I,B)=>{let j=[I],ie=I;for(let $=0;$<B&&s(ie);$++)ie=s(ie),j.push(ie);return j},T=(I,B)=>B===I||P(B,2).includes(I)||P(I,2).includes(B),E=.016*e,C=(I,B,j,ie)=>{let $=null,Q=1/0,ue=[];for(let ee of I){if(!H0(ee,B,j,ie))continue;let Z=ee.f(B,j,ie);ue.push([ee,Z]),Z<Q&&(Q=Z,$=ee)}let k={};for(let[ee,Z]of ue){if(!T($.bone,ee.bone))continue;let q=Math.exp(-(Z-Q)/E);q<.001||(k[ee.bone]=(k[ee.bone]||0)+q)}let H=Object.entries(k).sort((ee,Z)=>Z[1]-ee[1]).slice(0,4),W=H.reduce((ee,[,Z])=>ee+Z,0);return H.map(([ee,Z])=>[n[ee],Z/W])},U=(I,B)=>{for(let j=0;j<4;j++)I.si.push(B[j]?B[j][0]:0),I.sw.push(B[j]?B[j][1]:0)};for(let I=0;I<_.pos.length;I+=3)U(_,C(m,_.pos[I],_.pos[I+1],_.pos[I+2]));for(let[I,B]of[["R",1],["L",-1]]){let j=t(`foreArm${I}`),ie=t(`hand${I}`),$=new D().subVectors(ie,j).normalize(),Q=new D($.y*B,-$.x*B,0).normalize(),ue=_e=>ie.clone().addScaledVector($,_e*e),k=_e=>[_e.x,_e.y,_e.z],H=[bi(k(ue(-.04)),k(ue(.015)),h(.024*o),h(.022*o),`hand${I}`,h(.012)),Wt(k(ue(.052)),[h(.0165*o),h(.046),h(.041*o)],`hand${I}`,h(.014))],W=new D().crossVectors($,Q).normalize(),ee=(_e,be,Xe,de,Me,Ue)=>{let ke=_e.clone(),Y=be.clone().normalize(),Qe=[1,.94,.86,.78];Xe.forEach((ze,xe)=>{Y.applyAxisAngle(Ue,Me[xe]);let se=ke.clone().addScaledVector(Y,ze*e*(i.proportions?.fingers||1));H.push(bi(k(ke),k(se),de*o*Qe[xe]*e,de*o*Qe[xe+1]*e,`hand${I}`,h(.006))),ke=se})};for(let[_e,be,Xe,de]of[[-.026,[.044,.025,.019],.0088,1],[-.0088,[.047,.028,.02],.0092,1.08],[.0088,[.044,.026,.019],.0087,1.15],[.026,[.035,.021,.017],.0077,1.25]]){let Me=ue(.078).add(new D(0,0,_e*e*o)).addScaledVector(Q,.002*e);ee(Me,$.clone().add(new D(0,0,_e*1.2)),be,Xe,[.14*de,.34*de,.24*de],W)}{let _e=ue(.018).add(new D(0,0,-.022*e)).addScaledVector(Q,.006*e),be=$.clone().multiplyScalar(.85).add(new D(0,0,-.38)).addScaledVector(Q,.12);ee(_e,be,[.034,.028,.023],.0118,[.04,.12,.1],new D().crossVectors(be,Q).normalize())}let Z=(_e,be,Xe)=>hc(H,_e,be,Xe),q=[1/0,1/0,1/0],fe=[-1/0,-1/0,-1/0];for(let _e of H)for(let be=0;be<3;be++)q[be]=Math.min(q[be],_e.box[be]),fe[be]=Math.max(fe[be],_e.box[be+3]);let le=.0034*e,ce=Tu(Z,q,fe,le),pe=Au(Z,ce.pos,le*.5),we=_.pos.length/3;for(let _e=0;_e<ce.pos.length;_e+=3){_.pos.push(ce.pos[_e],ce.pos[_e+1],ce.pos[_e+2]),_.nrm.push(pe[_e],pe[_e+1],pe[_e+2]);let be=(ce.pos[_e]-ie.x)*$.x+(ce.pos[_e+1]-ie.y)*$.y+(ce.pos[_e+2]-ie.z)*$.z,Xe=wu(-.02*e,.015*e,be);U(_,Xe>.999?[[n[`hand${I}`],1]]:[[n[`hand${I}`],Xe],[n[`foreArm${I}`],1-Xe]])}for(let _e of ce.tris)_.idx.push(_e+we)}let N=[Wt(a(0,1.642,.018),[h(.075),h(.088),h(.097)],"head",h(.06)),bi(a(0,1.628,-.004),a(0,1.536,-.033),h(.074),h(.032),"head",h(.05)),Wt(a(0,1.562,.014),[h(.058),h(.046),h(.058)],"head",h(.05)),bi(a(0,1.5,.012),a(0,1.6,.004),h(.05),h(.05),"head",h(.04))];if(i.ears!==!1)for(let I of[1,-1])N.push(Wt(a(I*.075,1.618,.014),[h(.011),h(.029),h(.019)],"head",h(.012)));let F=(I,B,j)=>hc(N,I,B,j),G=.005*e,O=Tu(F,[-.105*e,1.47*e,-.125*e],[.105*e,1.75*e,.13*e],G),K={pos:O.pos,nrm:Array.from(Au(F,O.pos,G*.5)),idx:O.tris};return{body:_,head:K}}function Eu(i,e,t){let n=new Rt;n.setAttribute("position",new ot(i.pos,3)),n.setAttribute("normal",new ot(i.nrm,3));let s=i.pos.length/3,r=new Float32Array(s*3);for(let o=0;o<s;o++)r[o*3]=e.r,r[o*3+1]=e.g,r[o*3+2]=e.b;return n.setAttribute("color",new ot(r,3)),t&&(n.setAttribute("skinIndex",new Bi(i.si,4)),n.setAttribute("skinWeight",new ot(i.sw,4))),n.setIndex(s>65535?new Ms(i.idx,1):i.idx),n}var Rr={model:"tube",height:1.73,build:{shoulders:1,chest:1,waist:1,hips:1,limbs:1},skin:"#d9b294",top:{color:"#5b6f86",sleeves:"short",style:"tee",shirt:"#f1f0ec",tie:"#101012"},bottom:{color:"#3a3d44"},shoes:"#d8d8d4",soles:"#f4f3ef",hair:{style:"short",color:"#2a221d"},ears:!0,proportions:{arms:1,fingers:1}},nM=16;function iM(i,e,t){let n=.178*e.shoulders,s=.09*e.hips,r=1.405-.3*t.arms,o=r-.243*t.arms,a=[["root",null,[0,0,0]],["hips","root",[0,.95,0]],["spine","hips",[0,1.06,0]],["chest","spine",[0,1.24,0]],["neck","chest",[0,1.46,0]],["head","neck",[0,1.555,.004]]];for(let[l,c]of[[1,"R"],[-1,"L"]])a.push([`clavicle${c}`,"chest",[l*.03,1.42,0]],[`upperArm${c}`,`clavicle${c}`,[l*n,1.405,0]],[`foreArm${c}`,`upperArm${c}`,[l*(n+.03*t.arms),r,.012]],[`hand${c}`,`foreArm${c}`,[l*(n+.05*t.arms),o,.004]],[`thigh${c}`,"hips",[l*s,.9,0]],[`shin${c}`,`thigh${c}`,[l*(s+.005),.49,0]],[`foot${c}`,`shin${c}`,[l*(s+.01),.08,.005]]);return a.map(([l,c,u])=>({name:l,parent:c,p:new D(u[0]*i,u[1]*i,u[2]*i)}))}function Ru(){return{pos:[],col:[],idx:[],si:[],sw:[]}}function Vi(i,e,t,n=null,s={}){let r=s.sides||nM,o=i.pos.length/3,a=new D,l=new D,c=new D,u=new D;e.forEach((f,d)=>{let p=e[Math.max(0,d-1)].p,v=e[Math.min(e.length-1,d+1)].p;a.subVectors(v,p).normalize(),l.crossVectors(t,a).normalize(),c.crossVectors(a,l).normalize();for(let m=0;m<r;m++){let x=m/r*Math.PI*2,y=f.fold?f.fold(x):1;u.copy(f.p).addScaledVector(l,f.rx*y*Math.cos(x)).addScaledVector(c,f.rz*y*Math.sin(x)-(f.cz||0)),s.warp&&s.warp(u,x),i.pos.push(u.x,u.y,u.z);let M=n?n(f,m,u):f.color,S=y===1?1:Math.min(1.07,Math.max(.74,1+(y-1)*3));i.col.push(M.r*S,M.g*S,M.b*S),fc(i,f.w)}});let h=sM(i,o,r)?0:1;for(let f=0;f<e.length-1;f++)for(let d=0;d<r;d++){let p=o+f*r+d,v=o+f*r+(d+1)%r,m=p+r,x=v+r;h?i.idx.push(p,m,v,v,m,x):i.idx.push(p,v,m,v,x,m)}for(let[f,d]of[[0,-1],[e.length-1,1]]){let p=e[f],v=i.pos.length/3,m=e[Math.max(0,Math.min(e.length-1,f-d))].p;u.subVectors(p.p,m).normalize().multiplyScalar(Math.min(p.rx,p.rz)*(f===0&&s.startCap!=null?s.startCap:.5)).add(p.p),i.pos.push(u.x,u.y,u.z);let x=p.color;i.col.push(x.r,x.g,x.b),fc(i,p.w);for(let y=0;y<r;y++){let M=o+f*r+y,S=o+f*r+(y+1)%r;d>0!=!!h?i.idx.push(M,S,v):i.idx.push(S,M,v)}}}function sM(i,e,t){let n=c=>new D(i.pos[c*3],i.pos[c*3+1],i.pos[c*3+2]),s=n(e),r=n(e+1),o=n(e+t),a=new D().subVectors(r,s).cross(new D().subVectors(o,s)),l=new D;for(let c=0;c<t;c++)l.add(n(e+c));return l.divideScalar(t),a.dot(new D().subVectors(s,l))>0}function Cu(i,e,t,n=null,s=!0){let r=i.pos.length/3,o=e[0].pts.length;for(let d of e)d.pts.forEach((p,v)=>{i.pos.push(p.x,p.y,p.z);let m=d.cols[v];i.col.push(m.r,m.g,m.b),fc(i,d.w)});let a=d=>new D(i.pos[d*3],i.pos[d*3+1],i.pos[d*3+2]),l=a(r),c=a(r+1),u=a(r+o),f=new D().subVectors(c,l).cross(new D().subVectors(u,l)).dot(new D().subVectors(l,t))<0;for(let d=0;d<e.length-1;d++)for(let p=0;p<(s?o:o-1);p++){let v=r+d*o+p,m=r+d*o+(p+1)%o,x=v+o,y=m+o;f?i.idx.push(v,x,m,m,x,y):i.idx.push(v,m,x,m,y,x)}if(n){let d=i.pos.length/3;i.pos.push(n.p.x,n.p.y,n.p.z),i.col.push(n.col.r,n.col.g,n.col.b),fc(i,e[0].w);for(let p=0;p<o;p++){let v=r+p,m=r+(p+1)%o;f?i.idx.push(v,m,d):i.idx.push(m,v,d)}}}function fc(i,e){let t=(e||[[0,1]]).slice(0,4),n=t.reduce((s,[,r])=>s+r,0)||1;for(let s=0;s<4;s++)i.si.push(t[s]?t[s][0]:0),i.sw.push(t[s]?t[s][1]/n:0)}function Pu(i,e){let t=new Rt;return t.setAttribute("position",new ot(i.pos,3)),t.setAttribute("color",new ot(i.col,3)),e&&(t.setAttribute("skinIndex",new Bi(i.si,4)),t.setAttribute("skinWeight",new ot(i.sw,4))),t.setIndex(i.idx),t.computeVertexNormals(),t}var wn=(i,e,t)=>i+(e-i)*t,Iu=i=>Math.min(1,Math.max(0,i)),wi=(i,e,t)=>{let n=Iu((t-i)/(e-i));return n*n*(3-2*n)},uc=(i,e)=>Math.exp(-(i*i)/(e*e)),dc=(i,e)=>Math.atan2(Math.sin(i-e),Math.cos(i-e));function X0(i={}){let e={...Rr,...i,build:{...Rr.build,...i.build||{}},top:{...Rr.top,...i.top||{}},bottom:{...Rr.bottom,...i.bottom||{}},hair:{...Rr.hair,...i.hair||{}},proportions:{...Rr.proportions,...i.proportions||{}}},t=e.top.style==="suit",n=e.height/1.73,s=e.build,r=new Pe(e.skin),o=new Pe(e.top.color),a=new Pe(e.bottom.color),l=new Pe(e.shoes),c=new Pe(e.hair.color),u=new Pe(e.top.shirt),h=new Pe(e.top.tie),f=e.proportions,d=iM(n,s,f),p={},v=[],m={};for(let k of d){let H=new ur;if(H.name=k.name,m[k.name]=v.length,v.push(H),p[k.name]=H,k.parent){let W=d.find(ee=>ee.name===k.parent);H.position.subVectors(k.p,W.p),p[k.parent].add(H)}else H.position.copy(k.p)}let x=k=>d.find(H=>H.name===k).p,y=(...k)=>k.map(([H,W])=>[m[H],W]),M=(k,H,W)=>new D(k*n,H*n,W*n),S=(k,H,W,ee,Z,q=0)=>({p:k,rx:H*n,rz:W*n,cz:q*n,w:ee,color:Z});if(e.model==="mannequin"){let k=_e=>d.find(be=>be.name===_e)?.parent||null;p.upperArmR.rotation.z+=.16,p.upperArmL.rotation.z-=.16,v[0].updateMatrixWorld(!0);let ee=W0({look:e,k:n,at:_e=>p[_e].getWorldPosition(new D),index:m,parent:k}),Z=new Fn({vertexColors:!0,roughness:.5,metalness:0});Z.name="\uB9C8\uB124\uD0B9";let q=new hr(Eu(ee.body,r,!0),Z);q.name="\uBAB8",q.frustumCulled=!1,q.add(v[0]),q.updateMatrixWorld(!0),q.bind(new dr(v)),p.upperArmR.rotation.z-=.16,p.upperArmL.rotation.z+=.16,q.updateMatrixWorld(!0);let fe=x("head"),le=Eu(ee.head,r,!1);le.translate(-fe.x,-fe.y,-fe.z);let ce=Z.clone();ce.name="\uB9C8\uB124\uD0B9 \uBA38\uB9AC";let pe=new Ye(le,ce);pe.name="\uBA38\uB9AC",p.head.add(pe);let we=new $e;return we.name="\uC0AC\uB78C",we.add(q),{root:we,bones:p,meshes:[q,pe],look:e,eye:M(0,1.612,-.07).sub(fe),ankle:x("footR").y}}let b=Ru(),w=new D(0,0,-1),g=[[.795,.02,.02,.012,y(["hips",1]),"hips",!1],[.81,.065,.062,.006,y(["hips",1]),"hips",!1],[.835,.12,.08,.008,y(["hips",1]),"hips",!1],[.87,.16,.095,.014,y(["hips",1]),"hips",!1],[.92,.17,.106,.016,y(["hips",1]),"hips",!1],[.965,.167,.106,.01,y(["hips",.8],["spine",.2]),"hips",!1],[.995,.162,.102,.006,y(["hips",.7],["spine",.3]),"hips",!1],[.997,.169,.108,.006,y(["hips",.7],["spine",.3]),"hips",!0],[1.02,.164,.104,.004,y(["hips",.5],["spine",.5]),"waist",!0],[1.07,.149,.097,0,y(["spine",1]),"waist",!0],[1.13,.152,.1,-.002,y(["spine",1]),"waist",!0],[1.2,.163,.108,-.006,y(["spine",.5],["chest",.5]),"chest",!0],[1.27,.173,.115,-.01,y(["chest",1]),"chest",!0],[1.33,.177,.112,-.008,y(["chest",1]),"shoulders",!0],[1.38,.18,.102,-.002,y(["chest",1]),"shoulders",!0],[1.41,.172,.09,.004,y(["chest",1]),"shoulders",!0],[1.435,.145,.077,.008,y(["chest",1]),"shoulders",!0],[1.455,.108,.068,.008,y(["chest",.7],["neck",.3]),"shoulders",!0],[1.468,.08,.063,.006,y(["chest",.5],["neck",.5]),"shoulders",!0],[1.478,.064,.06,.006,y(["chest",.4],["neck",.6]),"shoulders",!0]].map(([k,H,W,ee,Z,q,fe])=>S(M(0,k,0),H*s[q],W*(q==="shoulders"?1:s[q]),Z,fe?o:a,ee)),_=(k,H,W)=>W*(uc(dc(k,H),.2)+uc(dc(k,Math.PI-H),.2)),P={.997:k=>1+.03*Math.sin(5*k+.7),1.02:k=>1+.018*Math.sin(5*k+.7),1.07:k=>1+.006*Math.sin(5*k+.7)-_(k,1,.024),1.13:k=>1-_(k,.72,.022),1.2:k=>1-_(k,.42,.016)};t||g.forEach(k=>{let H=P[+(k.p.y/n).toFixed(3)];H&&(k.fold=H)});let T=(k,H)=>{k.y+=.012*n*wi(1.38*n,1.468*n,k.y)*Math.max(0,-Math.sin(H))},E=32;Vi(b,g,w,t?(k,H,W)=>W.y>1.44*n&&Math.sin(H/E*Math.PI*2)>.3?u:k.color:null,{sides:E,warp:T}),Vi(b,[S(M(0,1.44,.004),.066,.063,y(["chest",.6],["neck",.4]),r),S(M(0,1.49,.008),.058,.058,y(["neck",1]),r),S(M(0,1.535,.014),.055,.056,y(["neck",.5],["head",.5]),r),S(M(0,1.57,.018),.05,.05,y(["head",1]),r)],w);let U=(k,H,W)=>{let ee=1;for(;ee<g.length-1&&g[ee].p.y<k;)ee++;let Z=g[ee-1],q=g[ee],fe=Iu((k-Z.p.y)/(q.p.y-Z.p.y)),le=wn(Z.rx,q.rx,fe),ce=wn(Z.rz,q.rz,fe),pe=wn(Z.cz,q.cz,fe),we=Math.cos(H),_e=Math.sin(H),be=we/le,Xe=-_e/ce,de=Math.hypot(be,Xe),Me=new D(le*we+W*be/de,k,pe-ce*_e+W*Xe/de);return T(Me,H),Me};{let k=t?u:o.clone().multiplyScalar(.86),H=Z=>(1.462-.022*Math.sin(Z)+.01*Math.cos(Z)**2)*n,ee=(t?[[-.012,-.002,u],[-.006,.004,u],[.012,.004,u],[.018,-.004,u]]:[[-.012,-.002,o],[-.006,.0035,k],[.002,.0035,k],[.006,-.004,k]]).map(([Z,q,fe])=>{let le=[],ce=[];for(let pe=0;pe<E;pe++){let we=pe/E*Math.PI*2;le.push(U(H(we)+Z*n,we,q*n)),ce.push(fe)}return{pts:le,cols:ce,w:y(["chest",.7],["neck",.3])}});Cu(b,ee,M(0,1.455,0))}if(t){let k=W=>g.reduce((ee,Z)=>Math.abs(Z.p.y-W)<Math.abs(ee.p.y-W)?Z:ee).w,H=(W,ee,Z,q,fe)=>{let le=[];for(let ce=0;ce<=22;ce++){let pe=wn(W,ee,ce/22)*n,we=1;for(;we<g.length-1&&g[we].p.y<pe;)we++;let _e=wn(g[we-1].rx,g[we].rx,Iu((pe-g[we-1].p.y)/(g[we].p.y-g[we-1].p.y))),be=Math.min(1.2,Z(pe/n)*n/_e),Xe=[],de=[];for(let Me=0;Me<=8;Me++){let Ue=Math.PI/2+wn(-be,be,Me/8);Xe.push(U(pe,Ue,q(pe/n)*n)),de.push(fe(pe/n))}le.push({pts:Xe,cols:de,w:k(pe)})}Cu(b,le,M(0,1.3,0),null,!1)};H(1.13,1.47,W=>.072*wi(1.13,1.44,W)**.8,()=>.0015,()=>u),H(1.12,1.445,W=>W>1.42?.012:wn(.02,.011,wi(1.2,1.42,W))*wi(1.12,1.17,W),W=>W>1.42?.0075:.004,W=>W>1.42?h.clone().multiplyScalar(1.4):h)}for(let[k,H]of[[1,"R"],[-1,"L"]]){let W=x(`upperArm${H}`),ee=x(`foreArm${H}`),Z=x(`hand${H}`),q=s.limbs,fe=A=>A<=1?W.clone().lerp(ee,Math.max(0,A)):ee.clone().lerp(Z,A-1),le=[[-.04,.042,.047,y([`upperArm${H}`,.6],[`clavicle${H}`,.4])],[.08,.05,.051,y([`upperArm${H}`,.9],[`clavicle${H}`,.1])],[.17,.052,.052,y([`upperArm${H}`,1])],[.3,.05,.05,y([`upperArm${H}`,1])],[.55,.046,.047,y([`upperArm${H}`,1])],[.8,.041,.042,y([`upperArm${H}`,1])],[.95,.038,.039,y([`upperArm${H}`,.7],[`foreArm${H}`,.3])],[1,.037,.038,y([`upperArm${H}`,.5],[`foreArm${H}`,.5])],[1.12,.041,.04,y([`foreArm${H}`,.8],[`upperArm${H}`,.2])],[1.3,.042,.038,y([`foreArm${H}`,1])],[1.6,.036,.03,y([`foreArm${H}`,1])],[1.85,.03,.024,y([`foreArm${H}`,1])],[2,.027,.021,y([`foreArm${H}`,.5],[`hand${H}`,.5])]],ce=e.top.sleeves==="long"?1.88:.42,pe=(A,J)=>{for(let ye=1;ye<le.length;ye++)if(A<=le[ye][0]){let he=le[ye-1],Se=le[ye];return wn(he[J+1],Se[J+1],(A-he[0])/(Se[0]-he[0]))}return le[le.length-1][J+1]},we=A=>le.reduce((J,ye)=>Math.abs(ye[0]-A)<Math.abs(J[0]-A)?ye:J)[3],_e=[],be=!1;for(let[A,J,ye,he]of le){if(A>ce&&!be){let te=S(fe(ce),pe(ce,0)*1.1*q,pe(ce,1)*1.1*q,we(ce),o);t||(te.fold=ge=>1+.03*Math.sin(4*ge+.5)),_e.push(te),t&&(_e.push(S(fe(ce+.006),pe(ce,0)*.99*q,pe(ce,1)*.99*q,we(ce),u)),_e.push(S(fe(ce+.03),pe(ce,0)*.97*q,pe(ce,1)*.97*q,we(ce),u)),ce+=.032),_e.push(S(fe(ce+.008),pe(ce,0)*.97*q,pe(ce,1)*.97*q,we(ce),r)),be=!0}let Se=A<0?W.clone().add(M(-k*.012,.004,0)):fe(A),Re=A<ce&&A>0?1.03:1,z=S(Se,J*q*Re,ye*q*Re,he,A<ce?o:r);!t&&A>0&&A<ce&&(z.fold=te=>1+.035*Math.sin(3*te+A*9)*(.5+.5*Math.cos(te))),_e.push(z)}Vi(b,_e,w,null,{startCap:.2});let Xe=new D().subVectors(Z,ee).normalize(),de=new D(-k,0,0),Me=A=>Z.clone().addScaledVector(Xe,A*n),Ue=y([`hand${H}`,1]);Vi(b,[S(Me(-.01),.027*q,.02*q,y([`hand${H}`,.6],[`foreArm${H}`,.4]),r),S(Me(.025),.037*q,.022*q,Ue,r),S(Me(.06),.042*q,.021*q,Ue,r),S(Me(.088),.043*q,.017*q,Ue,r),S(Me(.098).addScaledVector(de,.002*n),.039*q,.013*q,Ue,r)],de);let ke=new D().crossVectors(Xe,de).normalize(),Y=(A,J,ye,he,Se,Re)=>{let z=A.clone(),te=J.clone().normalize(),ge=[z.clone()];ye.forEach((ve,me)=>{te.applyAxisAngle(Re,Se[me]),z=z.clone().addScaledVector(te,ve*n*f.fingers),ge.push(z)});let X=[1.06,1,.92,.8];Vi(b,ge.map((ve,me)=>S(ve,he*q*X[me],he*q*X[me]*.88,Ue,r)),de)};for(let[A,J,ye,he]of[[-.025,[.042,.025,.019],.0092,1],[-.0085,[.045,.027,.02],.0096,1.08],[.0085,[.042,.025,.019],.009,1.15],[.025,[.033,.02,.017],.0079,1.25]]){let Se=Me(.09).add(M(0,0,A*q)).addScaledVector(de,.002*n),Re=Xe.clone().add(new D(0,0,A*1.2));Y(Se,Re,J,ye,[.12*he,.3*he,.22*he],ke)}{let A=Me(.022).add(M(0,0,-.022)).addScaledVector(de,.007*n),J=Xe.clone().multiplyScalar(.85).add(new D(0,0,-.38)).addScaledVector(de,.12),ye=new D().crossVectors(J,de).normalize();Y(A,J,[.032,.027,.022],.0122,[.04,.12,.1],ye)}let Qe=x(`thigh${H}`).x/n,ze=x(`shin${H}`).x/n,xe=x(`foot${H}`).x/n,se=A=>A>.49?wn(ze,Qe,(A-.49)/.41):wn(xe,ze,(A-.08)/.41),De=[[1,.07,.075,0,y(["hips",.7],[`thigh${H}`,.3])],[.93,.09,.1,-.008,y(["hips",.35],[`thigh${H}`,.65])],[.85,.089,.097,-.006,y([`thigh${H}`,1])],[.74,.079,.082,0,y([`thigh${H}`,1])],[.62,.067,.07,0,y([`thigh${H}`,.9],[`shin${H}`,.1])],[.53,.059,.062,0,y([`thigh${H}`,.65],[`shin${H}`,.35])],[.49,.057,.06,-.002,y([`thigh${H}`,.5],[`shin${H}`,.5])],[.45,.056,.059,.004,y([`thigh${H}`,.3],[`shin${H}`,.7])],[.38,.059,.065,.012,y([`shin${H}`,1])],[.3,.055,.061,.01,y([`shin${H}`,1])],[.2,.047,.049,.004,y([`shin${H}`,1])],[.168,.048,.05,.002,y([`shin${H}`,1])],[.147,.049,.051,0,y([`shin${H}`,.95],[`foot${H}`,.05])],[.13,.047,.049,0,y([`shin${H}`,.85],[`foot${H}`,.15])],[.1,.046,.048,0,y([`shin${H}`,.6],[`foot${H}`,.4])]].map(([A,J,ye,he,Se])=>{let Re=A>.8?s.hips:1,z=S(M(se(A),A,0),J*q*Re,ye*q,Se,a,he),te=ge=>uc(dc(ge,Math.PI*1.5),.7);return A>.44&&A<.54&&(z.fold=ge=>1-.04*te(ge)*(.6+.4*Math.sin(5*ge+A*60))),A>.14&&A<.18&&(z.fold=ge=>1+.06*Math.sin(3*ge+A*90)),z});Vi(b,De,w);let Ee=xe,Ne=[[.062,.045,.03,.035],[.045,.052,.046,.05],[0,.05,.053,.05],[-.06,.045,.054,.045],[-.12,.036,.051,.036],[-.175,.029,.045,.029],[-.215,.025,.033,.024],[-.235,.022,.016,.012]].map(([A,J,ye,he])=>S(M(Ee,J,A),ye*q,he,y([`foot${H}`,1]),l)),L=new Pe(e.soles);Vi(b,Ne,new D(0,1,0),(A,J,ye)=>ye.y<.014*n?L:l)}let N=new Fn({vertexColors:!0,roughness:.82,metalness:0});N.name="\uC0AC\uB78C \uBAB8";let F=Pu(b,!0),G=new hr(F,N);G.name="\uBAB8",G.frustumCulled=!1,G.add(v[0]),G.updateMatrixWorld(!0),G.bind(new dr(v));let O=x("head"),K=Ru(),I=(k,H,W,ee)=>S(M(0,k,0),H,W,null,r,ee),B=[I(1.508,.014,.01,-.07),I(1.515,.026,.018,-.07),I(1.528,.042,.038,-.047),I(1.545,.056,.062,-.022),I(1.565,.066,.083,-.008),I(1.59,.073,.096,-.004),I(1.615,.078,.101,-.002),I(1.65,.08,.103,0),I(1.69,.078,.1,.004),I(1.72,.068,.088,.008),I(1.742,.048,.062,.01),I(1.752,.016,.016,.01)];Vi(K,B,w);for(let k of e.ears?[1,-1]:[])Vi(K,[S(M(k*.072,1.6,.012),.004,.012,null,r),S(M(k*.08,1.625,.014),.008,.02,null,r),S(M(k*.079,1.652,.016),.006,.016,null,r)],new D(0,0,-1));let j=Pu(K,!1);j.translate(-O.x,-O.y,-O.z);let ie=new Fn({vertexColors:!0,roughness:.7,metalness:0});ie.name="\uC5BC\uAD74";let $=new Ye(j,ie);$.name="\uBA38\uB9AC",p.head.add($);let Q=[G,$];if(e.hair.style!=="none"){let k=Ru(),H=M(0,1.645,.004),W=ze=>{if(ze<B[0].p.y||ze>B[B.length-1].p.y)return null;let xe=1;for(;B[xe].p.y<ze;)xe++;let se=B[xe-1],De=B[xe],Ee=(ze-se.p.y)/(De.p.y-se.p.y);return{rx:wn(se.rx,De.rx,Ee),rz:wn(se.rz,De.rz,Ee),zc:wn(se.cz,De.cz,Ee)}},ee=ze=>{let xe=W(ze.y);if(!xe)return!1;let se=ze.x/xe.rx,De=(ze.z-xe.zc)/xe.rz;return se*se+De*De<=1},Z=(ze,xe)=>new D(Math.sin(ze)*Math.sin(xe),Math.cos(ze),-Math.sin(ze)*Math.cos(xe)),q=(ze,xe)=>{let se=Z(ze,xe),De=0,Ee=.2*n;for(let Ne=0;Ne<22;Ne++){let L=(De+Ee)/2;ee(H.clone().addScaledVector(se,L))?De=L:Ee=L}return H.clone().addScaledVector(se,De)},fe=ze=>Math.abs(dc(ze,0)),le=22,ce=ze=>{let xe=fe(ze),se=[[0,1.664],[.55,1.655],[.95,1.642],[1.4,1.627],[1.85,1.61],[2.4,1.583],[Math.PI,1.565]],De=se[se.length-1][1];for(let A=1;A<se.length;A++)if(xe<=se[A][0]){let J=(xe-se[A-1][0])/(se[A][0]-se[A-1][0]);De=wn(se[A-1][1],se[A][1],J*J*(3-2*J));break}let Ee=ze*le/(Math.PI*2),Ne=Math.abs(Ee-Math.floor(Ee)-.5)*2,L=.006*Math.sin(ze)*uc(xe,.9);return(De+L+(xe<1.1?.013:.006)*Ne)*n},pe=ze=>{let xe=ce(ze),se=0,De=2.9;for(let Ee=0;Ee<20;Ee++){let Ne=(se+De)/2;q(Ne,ze).y>xe?se=Ne:De=Ne}return se},we=(ze,xe)=>{let se=fe(xe),De=wn(.016,.009,wi(.4,1.5,se))+.003*wi(1.8,3,se),Ee=wn(.026,De,wi(0,.7,ze))*(1-.7*wi(.72,1,ze)),Ne=1+.14*Math.sin(3*xe+.6)*Math.sin(5*ze+.4)+.08*Math.sin(7*xe+ze*4);return Ee*Ne*(1+.2*Math.sin(xe*le+ze*2.5)*wi(.25,1,ze))*n},_e=(ze,xe)=>.86+.13*Math.sin(ze*le+xe*2.5)*wi(.2,1,xe)+.05*Math.sin(ze*9+1.3)+.06*(1-xe),be=66,Xe=14,de=[];for(let ze=0;ze<be;ze++)de.push(pe(ze/be*Math.PI*2));let Me=[];for(let ze=1;ze<=Xe+1;ze++){let xe=[],se=[];for(let De=0;De<be;De++){let Ee=De/be*Math.PI*2,Ne=ze===Xe+1,L=Ne?.97:(ze/Xe)**.9,A=q(de[De]*L,Ee),J=A.clone().sub(H).normalize();xe.push(A.addScaledVector(J,Ne?-.003*n:we(L,Ee))),se.push(c.clone().multiplyScalar(Ne?.55:_e(Ee,L)))}Me.push({pts:xe,cols:se,w:null})}let Ue=q(0,0).add(M(0,.027,0));Cu(k,Me,H,{p:Ue,col:c.clone().multiplyScalar(.9)});let ke=Pu(k,!1);ke.translate(-O.x,-O.y,-O.z);let Y=new Fn({vertexColors:!0,roughness:.6,metalness:0});Y.name="\uBA38\uB9AC\uCE74\uB77D";let Qe=new Ye(ke,Y);Qe.name="\uBA38\uB9AC\uCE74\uB77D",p.head.add(Qe),Q.push(Qe)}let ue=new $e;return ue.name="\uC0AC\uB78C",ue.add(G),{root:ue,bones:p,meshes:Q,look:e,eye:M(0,1.612,-.07).sub(O),ankle:x("footR").y}}var pc=i=>{let e={...i};for(let[t,[n,s,r]]of Object.entries(i))t.endsWith("R")&&(e[t.slice(0,-1)+"L"]=[n,-s,-r]);return e},q0={stand:pc({upperArmR:[.04,0,.07],foreArmR:[.22,0,0],handR:[.06,0,-.08]}),crouch:pc({spine:[-.35,0,0],chest:[-.12,0,0],neck:[.2,0,0],head:[.2,0,0],upperArmR:[.55,0,.12],foreArmR:[.75,0,0],thighR:[1.75,0,.18],shinR:[-2.25,0,0],footR:[.5,0,0]}),sit:pc({spine:[.04,0,0],upperArmR:[.32,0,.06],foreArmR:[.95,0,0],handR:[.1,0,0],thighR:[1.57,0,.07],shinR:[-1.5,0,0],footR:[-.05,0,0]}),lie:pc({upperArmR:[.05,0,.1],foreArmR:[.2,0,0],thighR:[.05,0,.04],shinR:[-.08,0,0],footR:[-.5,0,0]})},rM=[...new Set(Object.values(q0).flatMap(i=>Object.keys(i)))],Ti=Math.PI/180,Lu=Math.PI*2;function Ai(i,e,t){let n=(i-e)%Lu;return n>Math.PI&&(n-=Lu),n<-Math.PI&&(n+=Lu),Math.exp(-(n*n)/(2*t*t))}function oM(i,e=0){let t=5.5+17.7*Math.cos(i)-3.8*Math.sin(i)-3.4*Math.cos(2*i)-.9*Math.sin(2*i),n=5+15*Ai(i,.95,.45)+58*Ai(i,4.5,.7),s=18*Ai(i,0,.3)-32*Ai(i,3.7,.4)+10*Ai(i,5.7,.45);if(e<=0)return{hip:t,knee:n,foot:s};let r=10+32*Math.cos(i+.4),o=12+30*Ai(i,.7,.45)+95*Ai(i,4.2,.8),a=8*Ai(i,0,.3)-30*Ai(i,2.6,.5)+6*Ai(i,5.6,.5);return{hip:t+(r-t)*e,knee:n+(o-n)*e,foot:s+(a-s)*e}}function Du(i,e,t={}){for(let a of Object.values(i))a?.rotation?.set(0,0,0);for(let a of rM){let l=i[a];if(!l)continue;let c=0,u=0,h=0;for(let[f,d]of Object.entries(e)){let p=d&&q0[f]?.[a];p&&(c+=p[0]*d,u+=p[1]*d,h+=p[2]*d)}l.rotation.set(c,u,h)}let n=Math.max(-1.1,Math.min(1,t.pitch||0)),s=Math.max(-1.3,Math.min(1.3,t.yaw||0)),r=n<0?.55:1;i.neck.rotation.x+=n*.35*r,i.head.rotation.x+=n*.65*r,i.neck.rotation.y+=s*.4,i.head.rotation.y+=s*.6;let o=t.walk;if(o&&o.amount>.001){let a=o.amount,l=o.run||0,c=o.phase;for(let[m,x]of[["R",c],["L",c+Math.PI]]){let y=oM(x,l);i[`thigh${m}`].rotation.x+=y.hip*Ti*a,i[`shin${m}`].rotation.x-=y.knee*Ti*a,i[`foot${m}`].rotation.x+=(y.foot-y.hip+y.knee)*Ti*a}let u=(4+2*l)*Math.cos(c)*Ti*a,h=-(3+4*l)*Math.cos(c)*Ti*a,f=3.5*Math.sin(c+.6)*Ti*a;i.hips.rotation.y+=u,i.spine.rotation.y-=u*.6,i.chest.rotation.y+=h-u*.4,i.neck.rotation.y-=h,i.hips.rotation.z+=f,i.spine.rotation.z-=f,i.spine.rotation.x-=(1.5+6*l)*Ti*a,i.neck.rotation.x+=(1+4*l)*Ti*a;let d=-Math.cos(c+.25),p=13+25*l,v=2+6*l;for(let[m,x]of[["R",d],["L",-d]]){i[`upperArm${m}`].rotation.x+=(v+p*x)*Ti*a;let y=(4+8*(x+1)/2)*(1-l)+(72+16*(x+1)/2)*l;i[`foreArm${m}`].rotation.x+=y*Ti*a}}}function aM(i){let e=i.layout.CHARACTER,t=X0(e.self),n=t.root;n.name="\uB098(\uAC70\uC6B8\uC5D0 \uBE44\uCE58\uB294 \uBAB8)",n.userData.skipGI=!0,n.userData.noRaycast=!0,n.userData.noAO=!0,n.traverse(E=>E.layers.set(E.isSkinnedMesh?e.layer:e.headLayer)),i.camera.layers.enable(e.layer);let s={stand:1,crouch:0,sit:0,lie:0},r={};for(let E of["stand","crouch"])Du(t.bones,{stand:0,crouch:0,sit:0,lie:0,[E]:1},{pitch:0}),n.position.set(0,0,0),n.quaternion.identity(),n.updateMatrixWorld(!0),r[E]=t.bones.head.localToWorld(t.eye.clone());let o=.9,a=1.4,l=2.8,c=.15,u=.1,h=null,f=!1,d=0,p=0,v=new D,m=new xt,x=new D(0,1,0),y=new D,M=new D,S=!0,b=null,w=null,g=0,_=0,P={phase:0,amount:0,run:0};function T(E){let U=i.player?.bodyState;if(!U)return;let N={sit:U.rest==="sit"?1:0,lie:U.rest==="lie"?1:0,crouch:U.rest?0:U.crouch};N.stand=Math.max(0,1-N.sit-N.lie-N.crouch);let F=S?1:1-Math.exp(-E*5);for(let ue of Object.keys(s))s[ue]+=(N[ue]-s[ue])*F;let G=s.lie,O=Math.min(1,s.sit+s.lie),K=0,I=!1;if(E>0&&b!==null){let ue=Math.hypot(U.x-b,U.z-w);I=ue>.5,K=I?0:Math.min(3,ue/E)}b=U.x,w=U.z;let B=ue=>Math.atan2(Math.sin(ue),Math.cos(ue));if(h===null||I||U.rest)h=U.yaw,f=!1,d=0;else{let ue=h;if(K>.15)h+=B(U.yaw-h)*(1-Math.exp(-E*6));else{let H=B(U.yaw-h);if(Math.abs(H)>o&&(f=!0),f){let W=Math.sign(H)*Math.min(Math.abs(H),l*E);h+=W,Math.abs(H-W)<.08&&(f=!1)}}let k=B(U.yaw-h);Math.abs(k)>a&&(h=U.yaw-Math.sign(k)*a),d=E>0?Math.abs(B(h-ue))/E:0}if(E>0){let ue=1-Math.exp(-E*8);g+=(K-g)*ue,p+=(Math.min(.5,d*c)-p)*ue}P.run=Math.max(0,Math.min(1,(g-1.3)/.8)),_+=Math.max(g,p)/(e.stride.walk+(e.stride.run-e.stride.walk)*P.run)*Math.PI*2*E,P.phase=_,P.amount=Math.max(Math.min(1,g/.45),Math.min(.3,p))*Math.max(0,1-s.sit-s.lie);let j=U.rest==="lie"?{pitch:U.headPitch,yaw:U.headYaw}:{pitch:U.pitch};j.walk=P,Du(t.bones,s,j);let ie=B(U.yaw-h)*(1-O);t.bones.spine.rotation.y+=ie*.25,t.bones.chest.rotation.y+=ie*.35,t.bones.neck.rotation.y+=ie*.4,m.setFromAxisAngle(x,h),G>.001&&U.lieBody?n.quaternion.copy(m).slerp(U.lieBody,G):n.quaternion.copy(m);let $=s.stand+s.crouch;v.copy(r.stand).multiplyScalar($>0?s.stand/$:1).addScaledVector(r.crouch,$>0?s.crouch/$:0),v.y=0,v.applyQuaternion(m),n.position.set(U.x-v.x*(1-O),U.feet,U.z-v.z*(1-O)),n.updateMatrixWorld(!0);let Q=Math.min(t.bones.footR.getWorldPosition(y).y,t.bones.footL.getWorldPosition(M).y);if(n.position.y+=U.feet+t.ankle-Q,n.updateMatrixWorld(!0),t.bones.head.localToWorld(y.copy(t.eye)),M.subVectors(i.camera.position,y),n.position.x+=M.x*O,n.position.z+=M.z*O,n.position.y+=M.y*O,O<1){n.updateMatrixWorld(!0),t.bones.head.localToWorld(y.copy(t.eye));let ue=y.x-U.x,k=y.z-U.z,H=Math.hypot(ue,k);H>u&&(ue*=u/H,k*=u/H);let W=i.camera.position;W.x+=(U.x+ue-W.x)*(1-O),W.z+=(U.z+k-W.z)*(1-O)}S=!1}return T(0),{object3d:n,afterPlayer:T}}var ku={};mn(ku,{create:()=>xM});var Hn="'Apple SD Gothic Neo', 'Noto Sans KR', 'Noto Sans CJK KR', 'Malgun Gothic', 'WenQuanYi Zen Hei', sans-serif",lM=3200,J0=1600,Uu="#efebe2",Y0="#f8f6f0",Z0=900,hi={hightop:{name:"\uD558\uC774\uD0D1",cover:"#1e2a4c",accent:"#f0679a",roughness:.6,spine:cM,front:uM},xistory:{name:"\uC790\uC774\uC2A4\uD1A0\uB9AC",cover:"#f2f2ef",accent:"#1769c2",roughness:.32,spine:hM,front:dM}},K0=i=>`${hi[i.series]?.name??""} ${i.subject}`.trim();function Q0(i){let e=Math.min(4,i.renderer?.capabilities?.getMaxAnisotropy?.()??1),t=new Map,n=o=>{let a=new Pn(o);return a.colorSpace=Gt,a.anisotropy=e,a},s=(o,a,l=null)=>{let c=i.materials.clone("bookCover");return c.map=o,c.roughness=a,l&&c.color.set(l),c};function r(o){let a=t.get(o);if(!a){let l=hi[o.series];a={spine:n(l.spine(o)),front:n(l.front(o)),edge:n(j0(o.d,o.h,l.cover,"u")),top:n(j0(o.w,o.d,l.cover,"v"))},t.set(o,a)}return a}return{material:s,spine:o=>r(o).spine,front:o=>r(o).front,shelfMaterials(o){let a=hi[o.series],l=r(o);return[s(l.edge,.85),s(l.spine,a.roughness),s(l.top,.85),s(l.top,.85),s(l.front,a.roughness),s(null,a.roughness,a.cover)]},pageCanvas(o){let a=document.createElement("canvas");a.width=Z0,a.height=Math.round(Z0*o.h/o.w);let l=new Pn(a);return l.colorSpace=Gt,l.generateMipmaps=!1,l.minFilter=Nt,{canvas:a,g:a.getContext("2d"),texture:l}}}}function mc(i,e,t){let n=document.createElement("canvas");return n.width=Math.max(8,Math.round(i*t)),n.height=Math.max(8,Math.round(e*t)),[n,n.getContext("2d")]}function j0(i,e,t,n){let[s,r]=mc(i,e,1600);r.fillStyle=Uu,r.fillRect(0,0,s.width,s.height),r.globalAlpha=.08,r.fillStyle="#8a8070";let o=n==="u"?s.width:s.height;for(let l=0;l<o;l+=2)n==="u"?r.fillRect(l,0,1,s.height):r.fillRect(0,l,s.width,1);r.globalAlpha=1,r.fillStyle=t;let a=2;return n==="u"?(r.fillRect(0,0,a,s.height),r.fillRect(s.width-a,0,a,s.height)):(r.fillRect(0,0,s.width,a),r.fillRect(0,s.height-a,s.width,a),r.fillRect(0,0,a,s.height)),s}function $0(i,e,t,n,s,r){let o=hi[n.series],a=s%2===0,l=a?e:0,c=a?e*.08:e*.92;i.setTransform(1,0,0,1,0,0),i.globalAlpha=1,i.fillStyle=Y0,i.fillRect(0,0,e,t);let u=i.createLinearGradient(l,0,a?e*.9:e*.1,0);if(u.addColorStop(0,"rgba(90, 80, 60, 0.16)"),u.addColorStop(1,"rgba(90, 80, 60, 0)"),i.fillStyle=u,i.fillRect(0,0,e,t),s===0||s===r-1){i.fillStyle="rgba(120, 130, 150, 0.08)",i.fillRect(0,0,e,t);return}let h=t*.115,f=t*.93,d=t*.0275;i.fillStyle="rgba(120, 150, 190, 0.45)";for(let p=h;p<=f;p+=d)i.fillRect(e*.06,Math.round(p),e*.88,Math.max(1,e/600));i.fillStyle="rgba(120, 150, 190, 0.8)",i.fillRect(e*.06,Math.round(h-d),e*.88,Math.max(1.5,e/400)),i.fillStyle="#8a8f98",i.font=`500 ${t*.018}px ${Hn}`,i.textBaseline="alphabetic",i.textAlign=a?"left":"right",i.fillText(K0(n),c,h-d-t*.012),i.fillText(String(s),c,t*.965),i.textAlign=a?"right":"left",i.fillText("DATE  .    .",a?e*.92:e*.08,h-d-t*.012),s===1&&(i.fillStyle=Y0,i.fillRect(e*.06,h-d*.5,e*.88,d*6),i.textAlign="center",i.fillStyle=o.accent,i.font=`800 ${t*.045}px ${Hn}`,i.fillText(K0(n),e*.5,h+d*2.2),i.fillStyle="#5b6170",i.font=`500 ${t*.022}px ${Hn}`,i.fillText("\uD544\uAE30 \uB178\uD2B8",e*.5,h+d*3.4),i.fillText("\uC774\uB984 ______________",e*.5,h+d*4.8))}function Ou(i,e,t,n,s,r,o=0){let a=n.p,l=1e4;if(a.length<3)return;i.setTransform(1,0,0,1,0,0),i.strokeStyle=i.fillStyle=s[n.c]??s[0],i.lineCap="round",i.lineJoin="round";let c=r*e;if(a.length===3){i.beginPath(),i.arc(a[0]/l*e,a[1]/l*t,c*(a[2]/100)/2,0,Math.PI*2),i.fill();return}for(let u=Math.max(3,o-o%3);u<a.length;u+=3)i.lineWidth=c*((a[u-1]+a[u+2])/200),i.beginPath(),i.moveTo(a[u-3]/l*e,a[u-2]/l*t),i.lineTo(a[u]/l*e,a[u+1]/l*t),i.stroke()}function ep(i,e){let[t,n]=mc(i.d,i.h,lM);n.fillStyle=e,n.fillRect(0,0,t.width,t.height),n.translate(t.width/2,0),n.rotate(Math.PI/2),n.textBaseline="middle";let s=(o,a,l=700)=>(n.font=`${l} ${a}px ${Hn}`,o.reduce((c,[u])=>c+n.measureText(u).width,0));return{c:t,g:n,write:(o,a,l,c=700,u="left")=>{let h=s(o,l,c),f=u==="right"?a-h:u==="center"?a-h/2:a;for(let[d,p]of o)n.fillStyle=p,n.fillText(d,f,0),f+=n.measureText(d).width;return f},measure:s,len:t.height,wide:t.width}}function cM(i){let{c:e,write:t,len:n,wide:s}=ep(i,hi.hightop.cover),r="#f0679a",o="#f4f4f6";return t([["HIGH TOP",r]],s*.5,s*.36,800),t([["\uD558\uC774\uD0D1 ",r],[i.subject,o]],n*.5,s*.42,800,"center"),t([["\uB3D9\uC544\uCD9C\uD310",o]],n-s*.5,s*.26,600,"right"),e}function hM(i){let{c:e,write:t,measure:n,len:s,wide:r}=ep(i,hi.xistory.cover),o="#8d7b4c",a="#1769c2",l="#222428",c=t([["Xi",o],[" story",a]],r*.45,r*.42,800);c=t([["2027 \uC790\uC774\uC2A4\uD1A0\uB9AC","#6f6a5c"]],c+r*.35,r*.2,600);let u=[[`${i.grade??""} ${i.subject}`.trim(),l]],h=r*.4,f=n(u,h,800);return t(u,Math.max(c+r*.5,s*.6-f/2),h,800),t([["\uC218\uACBD\uCD9C\uD310\uC0AC","#3a6f3a"]],s-r*.45,r*.2,600,"right"),e}function uM(i){let[e,t]=mc(i.w,i.h,J0),n=e.width,s=e.height;t.fillStyle=hi.hightop.cover,t.fillRect(0,0,n,s),t.textAlign="center",t.textBaseline="alphabetic",t.fillStyle="#f0679a",t.font=`700 ${s*.13}px ${Hn}`,t.save(),t.translate(n*.53,s*.2),t.scale(.82,1.25),t.fillText("HIGH TOP",0,0),t.restore(),t.fillStyle="#f4f4f6",t.font=`600 ${s*.028}px ${Hn}`,t.fillText("\uACFC\uD559 \uACE0\uC218\uB4E4\uC758 \uD544\uB3C5\uC11C",n*.5,s*.25);let r=n*.5,o=s*.52,a=n*.3;t.lineWidth=1;for(let c=0;c<160;c++){let u=c/160*Math.PI*2,h=a/(Math.abs(Math.cos(u))+Math.abs(Math.sin(u))),f=250+80*Math.sin(u*2);t.strokeStyle=`hsla(${f}, 60%, 78%, 0.75)`,t.beginPath(),t.moveTo(r+Math.cos(u)*a*.14,o+Math.sin(u)*a*.14),t.lineTo(r+Math.cos(u)*h*(.85+.15*(c*37%7)/7),o+Math.sin(u)*h*(.85+.15*(c*53%5)/5)),t.stroke()}for(let[c,u,h,f]of[[.3,.38,.045,"#e8e6e0"],[.48,.34,.024,"#7aa7d8"],[.66,.38,.05,"#a9c98f"],[.7,.54,.035,"#8fb6e0"],[.62,.7,.045,"#c9b8e8"]])t.fillStyle=f,t.beginPath(),t.arc(n*c,s*u,n*h,0,Math.PI*2),t.fill();for(let[c,u,h,f,d]of[[.3,.5,.09,.025,"#e0566a"],[.34,.68,.16,.03,"#6fcfb5"]])t.fillStyle=d,t.beginPath(),t.ellipse(n*c,s*u,n*h,s*f,-.08,0,Math.PI*2),t.fill();t.textAlign="right",t.fillStyle="#f4f4f6",t.font=`600 ${s*.026}px ${Hn}`,t.fillText("\uACE0\uB4F1\uD559\uAD50",n*.9,s*.79),t.font=`800 ${s*.052}px ${Hn}`,t.fillText(i.subject,n*.9,s*.85);let l=t.measureText(i.subject).width;return t.fillStyle="#f0679a",t.fillText("\uD558\uC774\uD0D1 ",n*.9-l,s*.85),t.textAlign="left",t.fillStyle="#f4f4f6",t.font=`700 ${s*.028}px ${Hn}`,t.fillText("\uB3D9\uC544\uCD9C\uD310",n*.06,s*.95),e}function dM(i){let[e,t]=mc(i.w,i.h,J0),n=e.width,s=e.height;t.fillStyle=hi.xistory.cover,t.fillRect(0,0,n,s),t.textBaseline="alphabetic",t.textAlign="left",t.fillStyle="#9a8a5e",t.font=`900 ${s*.2}px Georgia, 'Times New Roman', serif`,t.fillText("Xi",n*.08,s*.3),t.fillStyle="#1769c2",t.font=`900 ${s*.085}px ${Hn}`,t.fillText("story",n*.09,s*.4),t.textAlign="right",t.fillStyle="#6f6a5c",t.font=`800 ${s*.032}px ${Hn}`,t.fillText("2027",n*.6,s*.15),t.fillStyle="#1769c2",t.fillText("\uC790\uC774\uC2A4\uD1A0\uB9AC",n*.9,s*.15),t.fillStyle="#8c8c88";for(let o=0;o<9;o++)t.fillRect(n*.1,s*(.47+o*.022),n*(.26+o*7%5*.03),s*.006);t.textAlign="left",t.fillStyle="#222428",t.font=`800 ${s*.05}px ${Hn}`,t.fillText(`${i.grade??""} ${i.subject}`.trim(),n*.09,s*.75);let r=(o,a,l,c)=>{t.fillStyle=o,t.beginPath(),t.moveTo(n*.35,s*a),t.quadraticCurveTo(n*.7,s*(a-c),n*.95,s*(a-.12)),t.lineTo(n*.95,s*(l-.12)),t.quadraticCurveTo(n*.7,s*(l-c),n*.35,s*l),t.closePath(),t.fill()};return t.globalAlpha=.75,r("#e7a8c6",.84,.86,.02),r("#cc2f78",.82,.835,.06),r("#7fb7e6",.8,.815,.12),r("#2a63b8",.86,.875,.08),t.globalAlpha=1,t.textAlign="center",t.fillStyle="#3a6f3a",t.font=`700 ${s*.028}px ${Hn}`,t.fillText("\uC218\uACBD\uCD9C\uD310\uC0AC",n*.5,s*.95),e}var ko=["#1c1d22","#1f4fb5","#c8322f"],np=["\uAC80\uC815","\uD30C\uB791","\uBE68\uAC15"];var gc="room-notes-v1:";function ip(i=0){return{c:i,p:[]}}function sp(i,e,t,n=1){let s=i.p,r=Math.round(tp(e)*1e4),o=Math.round(tp(t)*1e4),a=Math.round(Math.max(.2,Math.min(2,n))*100),l=s.length;return l>=3&&Math.abs(s[l-3]-r)+Math.abs(s[l-2]-o)<6?!1:(s.push(r,o,a),!0)}function fM(i,e,t,n,s=1){let r=i.p,o=e*1e4,a=t*1e4*s,l=n*1e4;for(let c=0;c<r.length;c+=3){let u=r[c],h=r[c+1]*s;if(c+3>=r.length){if(Math.hypot(u-o,h-a)<=l)return!0;break}let f=r[c+3],d=r[c+4]*s,p=f-u,v=d-h,m=p*p+v*v,x=m>0?Math.max(0,Math.min(1,((o-u)*p+(a-h)*v)/m)):0;if(Math.hypot(u+x*p-o,h+x*v-a)<=l)return!0}return!1}function rp(i){let e=new Map;function t(n){let s=e.get(n);if(!s){s={};try{let r=i?.getItem(gc+n),o=r?JSON.parse(r):null;if(o&&typeof o.pages=="object")for(let[a,l]of Object.entries(o.pages))Array.isArray(l)&&(s[a]=l.filter(c=>c&&Array.isArray(c.p)&&c.p.length>=3))}catch{}e.set(n,s)}return s}return{strokes(n,s){let r=t(n);return r[s]??(r[s]=[])},add(n,s,r){this.strokes(n,s).push(r)},remove(n,s,r){let o=this.strokes(n,s),a=o.lastIndexOf(r);return a<0?!1:(o.splice(a,1),!0)},eraseAt(n,s,r,o,a,l=1){let c=this.strokes(n,s),u=[];for(let h=c.length-1;h>=0;h--)fM(c[h],r,o,a,l)&&u.push({index:h,stroke:c.splice(h,1)[0]});return u.reverse()},restore(n,s,r){let o=this.strokes(n,s);for(let{index:a,stroke:l}of r)o.splice(Math.min(a,o.length),0,l)},save(n){if(!i)return!1;let s=t(n),r={};for(let[o,a]of Object.entries(s))a.length&&(r[o]=a);try{return Object.keys(r).length?i.setItem(gc+n,JSON.stringify({v:1,pages:r})):i.removeItem?.(gc+n),!0}catch{return!1}},count(n){return Object.values(t(n)).reduce((s,r)=>s+r.length,0)}}}function op(){try{let i=globalThis.localStorage;if(!i)return null;let e=gc+"__test";return i.setItem(e,"1"),i.removeItem(e),i}catch{return null}}function tp(i){return i<0?0:i>1?1:i}var zu=1,lp=24,cp=.12,mM=8,gM=i=>i*i*(3-2*i);function hp(i,{art:e,books:t,slots:n}){let s=i.layout.BOOK_HOLD,r=rp(op());i.camera.layers.enable(zu);let o=new $e;o.name="\uC190\uC5D0 \uB4E0 \uCC45",o.visible=!1;let a=new $e,l=new $e,c=new $e;o.add(a),a.add(l,c);let u=new _t(1,1,1),h=e.material(null,.9,Uu),f=e.material(null,.5,"#888888"),d=e.material(null,.5),p=e.material(null,.5),v=e.material(null,.92),m=e.material(null,.92),x=e.material(null,.92),y=e.material(null,.92);x.side=xi,y.side=jt;let M=new Ye(u,[h,h,h,h,v,h]),S=new Ye(u,[f,f,f,f,f,d]),b=new Ye(u,[h,h,h,h,m,h]),w=new Ye(u,[f,f,f,f,f,f]),g=new Ye(u,[f,p,f,f,f,f]);l.add(M,S),c.add(b,w),a.add(g);let _=new Sn(1,1,lp,1),P=new Rt;P.setIndex(_.index),P.setAttribute("position",_.attributes.position),P.setAttribute("normal",_.attributes.normal);let T=_.attributes.uv.clone();for(let ae=0;ae<T.count;ae++)T.setX(ae,1-T.getX(ae));P.setAttribute("uv",T);let E=new Ye(_,x),C=new Ye(P,y);for(let ae of[E,C])ae.visible=!1,ae.frustumCulled=!1,a.add(ae);let U=(()=>{let ae=document.createElement("canvas");ae.width=ae.height=64;let Te=ae.getContext("2d"),R=Te.createImageData(64,64);for(let V=0;V<64;V++)for(let re=0;re<64;re++){let ne=Math.max(0,Math.abs(re-31.5)/31.5*1.25-.25),oe=Math.max(0,Math.abs(V-31.5)/31.5*1.25-.25),Ae=Math.max(0,1-Math.hypot(ne,oe)*1.15);R.data[(V*64+re)*4+3]=Math.round(255*Ae*Ae)}return Te.putImageData(R,0,0),new Pn(ae)})(),N=new Ye(new Sn(1,1),new Rn({color:0,map:U,transparent:!0,opacity:.42,depthWrite:!1}));N.visible=!1,N.renderOrder=-1,a.add(N),o.traverse(ae=>{ae.layers.set(zu),ae.isMesh&&(ae.castShadow=!1,ae.receiveShadow=!0)});let F=i.layout.FURNITURE.desk,G=new Ye(new _t(F.x1-F.x0,.004,F.z1-F.z0),new Rn({visible:!1}));G.name="\uCC45\uC0C1 \uC717\uBA74(\uCC45 \uB193\uAE30)",G.position.set((F.x0+F.x1)/2,F.h+.002,(F.z0+F.z1)/2),G.userData.noAO=!0,G.userData.skipGI=!0,i.interact.add(G,{id:"desk-top-book",label:()=>O&&I==="hand"&&!$&&!ee&&(K==="closed"||K==="open")?"\uCC45 \uB0B4\uB824\uB193\uAE30":null,onUse:({point:ae}={})=>st(ae)});let O=null,K="idle",I="hand",B=0,j=new D,ie=!1,$=!1,Q="pen",ue=0,k=0,H=new Map,W=[],ee=null,Z=Math.PI,q=0,fe=1,le={pos:new D,quat:new xt},ce=1,pe=new Map,we=()=>O.pages/2-1,_e=()=>({pos:le.pos.clone(),quat:le.quat.clone()});function be(ae,Te,R,V=0){le.pos.lerpVectors(ae.pos,Te.pos,R),le.pos.y+=Math.sin(Math.PI*R)*V,le.quat.slerpQuaternions(ae.quat,Te.quat,R)}let Xe=new En;function de(ae){let Te=s[ae],R=Te.x-(ae==="closed"?O.b.w/2:0);return{pos:new D(R,Te.y,Te.z),quat:new xt().setFromEuler(Xe.set(Te.tilt,0,0))}}function Me(ae,Te){if(ae.map===Te)return;let R=!!ae.map;ae.map=Te,R||(ae.needsUpdate=!0)}function Ue(ae,Te,R){ee={t:0,dur:ae,step:Te,done:R},Te(0,0)}function ke(){let{w:ae,h:Te,d:R}=O.b,V=s.board,re=Math.max(.002,R-2*V),ne=we()>0?k/we():0,oe=Math.max(6e-4,re*ne),Ae=Math.max(6e-4,re-oe);M.scale.set(ae,Te,oe),M.position.set(-ae/2,0,-oe/2),S.scale.set(ae+.003,Te+.006,V),S.position.set(-(ae+.003)/2,0,-oe-V/2),b.scale.set(ae,Te,Ae),b.position.set(ae/2,0,-Ae/2),w.scale.set(ae+.003,Te+.006,V),w.position.set((ae+.003)/2,0,-Ae-V/2);let Ge=V+(re+V)*fe;g.scale.set(.003,Te+.006,Ge),g.position.set(-.0015,0,-Ae-V+Ge/2),O.tl=oe,O.tr=Ae}let Y=new tt,Qe=new tt,ze=new D,xe=new xt,se=new D(1,1,1),De=new D;function Ee(ae){let{slot:Te,b:R}=O;Te.updateWorldMatrix(!0,!1);let V=Te.matrixWorld.elements;ze.set(V[12]-R.w/2,V[13],V[14]+R.d/2-O.tl-s.board),Y.compose(ze,xe.identity(),se),Qe.copy(o.matrixWorld).invert(),Y.premultiply(Qe).decompose(ae.pos,ae.quat,De)}function Ne(){i.camera.updateMatrixWorld(),I==="desk"?(o.position.set(0,0,0),o.quaternion.identity()):i.camera.matrixWorld.decompose(o.position,o.quaternion,De),o.updateMatrixWorld(!0)}let L=new D,A=new xt;function J(){i.camera.updateMatrixWorld(),i.camera.matrixWorld.decompose(L,A,De)}function ye(ae){return J(),{pos:ae.pos.clone().applyQuaternion(A).add(L),quat:A.clone().multiply(ae.quat)}}let he=i.layout.FURNITURE.desk,Se=.025,Re=new En(0,0,0,"YXZ");function z(ae){let{w:Te}=O.b,R=s.board,{tl:V,tr:re}=O,ne,oe,Ae;if(ae==="closed")ne=he.h+re+R,oe=Math.PI,Ae=0;else{let Ge=Math.max(V,re);ne=he.h+Ge+R,Ae=Math.asin(Math.min(1,(Ge-re)/Te)),oe=-Math.asin(Math.min(1,(Ge-V)/Te))}return{pos:new D(j.x,ne+8e-4,j.z),quat:new xt().setFromEuler(Re.set(-Math.PI/2,B,0)),phiL:oe,phiR:Ae}}function te(ae,Te){J();let R=new D(0,0,-1).applyQuaternion(A);B=Math.atan2(-R.x,-R.z);let{w:V,h:re}=O.b,ne=Math.cos(B),oe=-Math.sin(B),Ae=-Math.sin(B),Ge=-Math.cos(B),Oe=ae.x-(Te?ne*V/2:0),Ve=ae.z-(Te?oe*V/2:0),Je=1/0,rt=-1/0,ht=1/0,Ke=-1/0;for(let Zt of[-V,V])for(let je of[-re/2,re/2]){let nn=Oe+ne*Zt+Ae*je,yt=Ve+oe*Zt+Ge*je;Je=Math.min(Je,nn),rt=Math.max(rt,nn),ht=Math.min(ht,yt),Ke=Math.max(Ke,yt)}let dt=he.x0+Se,Bt=he.x1-Se,Pt=he.z0+Se,Et=he.z1-Se;Je<dt?Oe+=dt-Je:rt>Bt&&(Oe-=rt-Bt),ht<Pt?Ve+=Pt-ht:Ke>Et&&(Ve-=Ke-Et),j.set(Oe,0,Ve)}function ge(ae,Te){let{canvas:R,g:V}=Te;$0(V,R.width,R.height,O.b,ae,O.pages);for(let re of r.strokes(O.id,ae))Ou(V,R.width,R.height,re,ko,.0034);Te.dirty=!0}function X(ae){let Te=pe.get(ae);if(Te)return pe.delete(ae),pe.set(ae,Te),Te;for(Te=e.pageCanvas(O.b),ge(ae,Te),pe.set(ae,Te);pe.size>mM;){let[R,V]=pe.entries().next().value;pe.delete(R),V.texture.dispose()}return Te}function ve(){for(let ae of pe.values())ae.texture.dispose();pe.clear()}function me(){Me(v,X(2*k).texture),Me(m,X(2*k+1).texture)}function Le(ae){let Te=t[ae];if(O||!Te||!n.get(ae))return;let R=2*Math.max(2,Math.round((Te.pages??200)/2));O={id:ae,b:Te,slot:n.get(ae),pages:R,tl:0,tr:0},I="hand",k=Math.min(H.get(ae)??0,we()),Z=Math.PI,q=0,fe=1,$=!1,W.length=0;let V=hi[Te.series];Me(d,e.front(Te)),Me(p,e.spine(Te)),f.color.set(V.cover),f.roughness=d.roughness=p.roughness=V.roughness,ke(),me();for(let oe of O.slot.material)oe.visible=!1;o.visible=!0,Ne(),K="taking";let re={pos:new D,quat:new xt},ne=de("closed");Ue(s.takeSec,oe=>{Ee(re),be(re,ne,oe,.03),ce=1+(s.scale-1)*oe},()=>{K="closed",Dt()}),sa(),Dt()}function Ie(){if(!O)return;if(I==="desk")return Ce(Ie);if(K==="open"){$=!1,Ze(Ie);return}if(K!=="closed")return;Bs(),K="returning";let ae=_e(),Te={pos:new D,quat:new xt};Ue(s.takeSec,R=>{Ee(Te),be(ae,Te,R,.03),ce=s.scale+(1-s.scale)*R},()=>{for(let R of O.slot.material)R.visible=!0;o.visible=!1,O=null,K="idle",ve(),Dt()}),Dt()}function Be(){if(K!=="closed")return;if(I==="desk"){K="opening";let R=_e(),V=z("open");Ue(s.openSec,re=>{be(R,V,re),Z=Math.PI+(V.phiL-Math.PI)*re,q=V.phiR*re,fe=1-re,ke()},()=>{K="open",Dt()}),Dt();return}K="opening";let ae=_e(),Te=de($?"write":"open");Ue(s.openSec,R=>{be(ae,Te,R),Z=Math.PI+(cp-Math.PI)*R,q=-cp*R,fe=1-R,ke()},()=>{K="open",Dt()}),Dt()}function Ze(ae){if(K!=="open")return;$=!1,K="closing";let Te=_e(),R=I==="desk"?z("closed"):de("closed"),V=Z,re=q;Ue(s.openSec,ne=>{be(Te,R,ne),Z=V+(Math.PI-V)*ne,q=re*(1-ne),fe=ne,ke()},()=>{K="closed",Dt(),typeof ae=="function"&&ae()}),Dt()}function st(ae){if(!O||I!=="hand"||$||ee||!(K==="closed"||K==="open")||!ae)return!1;let Te=K==="open";te(ae,!Te);let R=ye(le);I="desk",le.pos.copy(R.pos),le.quat.copy(R.quat),Ne();let V=z(Te?"open":"closed"),re=Z,ne=q,oe=ce;return K="placing",Ue(s.placeSec,Ae=>{be(R,V,Ae,.05),ce=oe+(1-oe)*Ae,Z=re+(V.phiL-re)*Ae,q=ne+(V.phiR-ne)*Ae},()=>{K=Te?"open":"closed",et(!0)}),Dt(),!0}function Ce(ae){if(!O||I!=="desk"||ee)return;if(K==="open"){$=!1,Ze(()=>Ce(ae));return}if(K!=="closed")return;$=!1,K="lifting";let Te=_e();Ue(s.placeSec,R=>{let V=ye(de("closed"));be(Te,V,R,.05),ce=1+(s.scale-1)*R},()=>{I="hand";let R=de("closed");le.pos.copy(R.pos),le.quat.copy(R.quat),ce=s.scale,K="closed",Ne(),Dt(),typeof ae=="function"&&ae()}),Dt()}function et(ae=!1){let Te=!1;if(O&&I==="desk"){J();let{w:R,h:V}=O.b,re=L.x-j.x,ne=L.z-j.z,oe=re*Math.cos(B)-ne*Math.sin(B),Ae=-re*Math.sin(B)-ne*Math.cos(B),Ge=Math.max(0,Math.abs(oe)-R),Oe=Math.max(0,Math.abs(Ae)-V/2);Te=Math.hypot(Ge,Oe)<=(i.layout.PLAYER?.reach??.7)+.05}(Te!==ie||ae)&&(ie=Te,!Te&&$&&($=!1),Dt())}function it(ae){if(K!=="open")return;let Te=k+ae;if(Te<0||Te>we())return;K="turning";let R=ae>0?2*k+1:2*k-1;Me(x,X(R).texture),Me(y,X(R+1).texture),ae>0?Me(m,X(2*k+3).texture):Me(v,X(2*k-2).texture),E.visible=C.visible=!0;let V=-q,re=Math.PI-Z,ne=ae>0?V:re,oe=ae>0?re:V;Ue(s.turnSec,(Ae,Ge)=>He(ne+(oe-ne)*Ae,Math.sin(Math.PI*Ge)*.55*ae),()=>{if(k=Te,H.set(O.id,k),E.visible=C.visible=!1,ke(),me(),I==="desk"){let Ae=z("open");Z=Ae.phiL,q=Ae.phiR,le.pos.copy(Ae.pos)}K="open",Dt()}),Dt()}function He(ae,Te){let{w:R,h:V}=O.b,re=_.attributes.position,ne=lp,oe=R/ne,Ae=0,Ge=.0012;for(let Oe=0;Oe<=ne;Oe++){re.setXYZ(Oe,Ae,V/2,Ge),re.setXYZ(ne+1+Oe,Ae,-V/2,Ge);let Ve=ae+Te*(Oe/ne);Ae+=Math.cos(Ve)*oe,Ge+=Math.sin(Ve)*oe}re.needsUpdate=!0,_.computeVertexNormals()}function ut(ae){if(!O||K!=="open"||$===ae)return;if($=ae,ae&&document.pointerLockElement&&document.exitPointerLock?.(),I==="desk"){Dt();return}K="posing";let Te=_e(),R=de(ae?"write":"open");Ue(s.poseSec,V=>be(Te,R,V),()=>{K="open",Dt()}),Dt()}let Ut=new As;Ut.layers.set(zu);let Ln=new Fe;function ei(ae,Te){let R=i.canvas.getBoundingClientRect();if(!(R.width>0))return null;Ln.set((ae-R.left)/R.width*2-1,-((Te-R.top)/R.height)*2+1),o.updateMatrixWorld(!0),Ut.setFromCamera(Ln,i.camera);for(let V of Ut.intersectObjects([M,b],!1))if(!(V.face?.materialIndex!==4||!V.uv))return{page:2*k+(V.object===M?0:1),x:V.uv.x,y:1-V.uv.y};return null}let ui=!1,qt=null,fn=!1;function Wi(ae,Te){let R=ip(ue);r.add(O.id,ae.page,R),W.push({type:"add",page:ae.page,stroke:R}),qt={page:ae.page,stroke:R,drawn:0},di(ae,Te)}function di(ae,Te){let R=Te.pointerType==="pen"&&Te.pressure>0?.45+Te.pressure*1.1:1;if(!sp(qt.stroke,ae.x,ae.y,R))return;let V=X(qt.page);Ou(V.g,V.canvas.width,V.canvas.height,qt.stroke,ko,.0034,qt.drawn),qt.drawn=qt.stroke.p.length,V.dirty=!0}function Fs(ae){let Te=r.eraseAt(O.id,ae.page,ae.x,ae.y,.022,O.b.h/O.b.w);Te.length&&(W.push({type:"erase",page:ae.page,removed:Te}),ge(ae.page,X(ae.page)))}function Nr(){let ae=W.pop();!ae||!O||(ae.type==="add"?r.remove(O.id,ae.page,ae.stroke):r.restore(O.id,ae.page,ae.removed),pe.has(ae.page)&&ge(ae.page,pe.get(ae.page)),qi(),Dt())}function ia(){(qt||fn)&&qi(),qt=null,fn=!1,Dt()}i.pen={down(ae){if(!O||K!=="open"||!$||I==="desk"&&!ie||ae.pointerType==="mouse"&&ae.button!==0)return!1;if(ae.pointerType==="pen")ui=!0;else if(ui&&ae.pointerType==="touch")return!1;let Te=ei(ae.clientX,ae.clientY);return Te?(Q==="eraser"?(fn=!0,Fs(Te)):Wi(Te,ae),!0):!1},move(ae){if(!O||!$)return;let Te=typeof ae.getCoalescedEvents=="function"?ae.getCoalescedEvents():[];for(let R of Te.length?Te:[ae]){let V=ei(R.clientX,R.clientY);if(Q==="eraser"){V&&fn&&Fs(V);continue}V?!qt||qt.page!==V.page?Wi(V,R):di(V,R):qt=null}},up(){ia()}};let Xi=0,ds=null,Ur=!1;function qi(){ds=O?.id??ds,clearTimeout(Xi),Xi=setTimeout(Bs,600)}function Bs(){clearTimeout(Xi);let ae=ds??O?.id;ds=null,ae&&!r.save(ae)&&!Ur&&r.count(ae)>0&&(Ur=!0,i.hud.toast("\uD544\uAE30\uB97C \uC774 \uAE30\uAE30\uC5D0 \uC800\uC7A5\uD558\uC9C0 \uBABB\uD588\uC5B4\uC694. \uCC3D\uC744 \uB2EB\uC73C\uBA74 \uC0AC\uB77C\uC9C8 \uC218 \uC788\uC5B4\uC694.",4500))}typeof window<"u"&&(window.addEventListener("pagehide",Bs),document.addEventListener("visibilitychange",()=>{document.hidden&&Bs()}));function ks(ae){if(!(!O||$)){if(K==="closed")return Be();if(K==="open")return ae==="left"?k>0?it(-1):Ze():k<we()?it(1):Ze()}}function Gs(ae){return!O||$?null:K==="closed"?"\uCC45 \uD3B4\uAE30":K!=="open"?null:ae==="left"?k>0?"\uC55E \uCABD\uC73C\uB85C":"\uCC45 \uB36E\uAE30":k<we()?"\uB2E4\uC74C \uCABD\uC73C\uB85C":"\uCC45 \uB36E\uAE30"}i.interact.add(l,{id:"held-book-left",label:()=>Gs("left"),onUse:()=>ks("left")}),i.interact.add(c,{id:"held-book-right",label:()=>Gs("right"),onUse:()=>ks("right")}),i.interact.add(g,{id:"held-book-spine",label:()=>Gs("right"),onUse:()=>ks("right")});function Dt(){let ae=i.hud;if(!ae.setActions)return;if(!O||K==="taking"||K==="returning"||K==="placing"||K==="lifting"||I==="desk"&&!ie)return ae.setActions(null);let Te=I==="desk"?[{text:"\uCC45 \uB4E4\uAE30",label:"\uCC45\uC744 \uB2E4\uC2DC \uC190\uC5D0 \uB4E4\uAE30",onPress:()=>Ce()}]:[];if(!$)return K==="closed"||K==="opening"?ae.setActions([{text:"\uCC45 \uD3B4\uAE30",onPress:Be},...Te]):ae.setActions([{text:"\uD544\uAE30",label:"\uD544\uAE30\uD558\uAE30",onPress:()=>ut(!0)},{text:"\uCC45 \uB36E\uAE30",onPress:()=>Ze()},...Te]);ae.setActions([{text:"\u25C0",label:"\uC55E \uCABD\uC73C\uB85C",onPress:()=>it(-1),disabled:k<=0},{text:"\u25B6",label:"\uB2E4\uC74C \uCABD\uC73C\uB85C",onPress:()=>it(1),disabled:k>=we()},{text:"\uD39C",label:`\uD39C(${np[ue]}). \uB2E4\uC2DC \uB204\uB974\uBA74 \uC0C9\uC744 \uBC14\uAFD4\uC694`,dot:ko[ue],active:Q==="pen",onPress:()=>{Q==="pen"&&(ue=(ue+1)%ko.length),Q="pen",Dt()}},{text:"\uC9C0\uC6B0\uAC1C",active:Q==="eraser",onPress:()=>{Q="eraser",Dt()}},{text:"\uB418\uB3CC\uB9AC\uAE30",disabled:W.length===0,onPress:Nr},{text:"\uD544\uAE30 \uB05D",onPress:()=>ut(!1)}])}function sa(){I==="desk"?(J(),a.position.copy(le.pos).sub(L).multiplyScalar(ce).add(L)):a.position.copy(le.pos).multiplyScalar(ce),a.quaternion.copy(le.quat),a.scale.setScalar(ce),l.rotation.y=Z,c.rotation.y=q;let ae=I==="desk"&&K!=="placing"&&K!=="lifting";if(N.visible=ae,ae){let{w:Te,h:R}=O.b,V=1-fe;N.position.set(Te/2*(1-V),0,-(le.pos.y-he.h)+4e-4),N.scale.set(Te*(1+V)+.05,R+.05,1)}}return i.onUpdate(ae=>{if(O){if(Ne(),ee){ee.t+=ae;let Te=Math.min(1,ee.t/ee.dur),R=ee;R.step(gM(Te),Te),Te>=1&&ee===R&&(ee=null,R.done?.())}if(O){sa(),I==="desk"&&et();for(let Te of pe.values())Te.dirty&&(Te.texture.needsUpdate=!0,Te.dirty=!1)}}}),{root:o,extras:[G],shelfLabel(ae){return O&&I==="desk"?null:O?O.id===ae&&!$&&(K==="closed"||K==="open")?"\uCC45 \uAF42\uAE30":null:`${t[ae]?hi[t[ae].series].name+" "+t[ae].subject:"\uCC45"} \uAEBC\uB0B4\uAE30`},shelfUse(ae){O&&I==="desk"||(O?O.id===ae&&!$&&Ie():Le(ae))},api:{state:()=>({held:O?.id??null,mode:K,writing:$,spread:k,tool:Q,color:ue,onDesk:I==="desk",nearDesk:ie,spot:I==="desk"?[+j.x.toFixed(3),+j.z.toFixed(3)]:null,strokes:O?r.count(O.id):0,saved:(()=>{try{return Object.keys(localStorage).filter(ae=>ae.startsWith("room-notes-v1:")).length}catch{return-1}})()}),take:Le,open:Be,close:Ze,turn:it,putBack:Ie,undo:Nr,pickUp:Ce,place:(ae,Te)=>st(new D(ae,he.h,Te)),write:ut,tool:ae=>{Q=ae,Dt()},screenOf(ae,Te,R){o.updateMatrixWorld(!0);let V=ae==="left"?M:b,re=new D(Te-.5,.5-R,.5).applyMatrix4(V.matrixWorld).project(i.camera),ne=i.canvas.getBoundingClientRect();return{x:ne.left+(re.x+1)/2*ne.width,y:ne.top+(1-re.y)/2*ne.height}}}}}var up="room-book-places-v1",Fu=5,Bu=.0012;function xM(i){let e=i.layout,t=e.FURNITURE.bookshelf;if(!t.books?.length||!e.BOOKS)return null;let n=.018,s=(t.z0+t.z1)/2,r=(t.h-.06-n)/Fu,o=Q0(i),a=new $e;a.name="\uCC45";let l=new $e;a.add(l);let c=new Map,u=new Map,h=(M,S)=>({floor:.06+M*r+n,zLo:(S===0?t.z0+n:s+n/2)+.006,zHi:(S===0?s-n/2:t.z1-n)-.004}),f=(M,S,b,w,g)=>{M.position.set(t.x0+.014+S.w/2,h(b,w).floor+S.h/2,g+S.d/2),M.updateMatrix(),M.updateMatrixWorld(),u.set(M.name,{row:b,col:w})};for(let M of t.books){let S=h(M.row,M.col).zLo;for(let b of M.ids){let w=e.BOOKS[b];if(!w)continue;let g=new Ye(new _t(w.w,w.h,w.d),o.shelfMaterials(w));g.name=b,g.castShadow=g.receiveShadow=!0,g.userData.static=!0,f(g,w,M.row,M.col,S),l.add(g),c.set(b,g),S+=w.d+Bu}}function d(M,S,b,w,g){let _=h(M,S),P=[];for(let[C,U]of c){let N=u.get(C);if(C===g||!N||N.row!==M||N.col!==S)continue;let F=e.BOOKS[C].d;P.push([U.position.z-F/2-Bu,U.position.z+F/2+Bu])}P.sort((C,U)=>C[0]-U[0]);let T=null,E=_.zLo;for(let[C,U]of[...P,[_.zHi,_.zHi]]){if(C-E>=w){let N=Math.min(Math.max(b,E),C-w);(T===null||Math.abs(N-b)<Math.abs(T-b))&&(T=N)}E=Math.max(E,U)}return T}try{let M=JSON.parse(localStorage.getItem(up)||"{}");for(let[S,b]of Object.entries(M)){let w=c.get(S),g=e.BOOKS[S];if(!w||!b||!(b.row>=0&&b.row<Fu)||!(b.col===0||b.col===1))continue;let _=d(b.row,b.col,b.z,g.d,S);_!==null&&Math.abs(_-b.z)<.002&&f(w,g,b.row,b.col,_)}}catch{}let p=()=>{try{let M={};for(let[S,b]of c){let w=u.get(S);M[S]={row:w.row,col:w.col,z:Math.round((b.position.z-e.BOOKS[S].d/2)*1e4)/1e4}}localStorage.setItem(up,JSON.stringify(M))}catch{}},v=hp(i,{art:o,books:e.BOOKS,slots:c});a.add(v.root,...v.extras);let m=()=>{let M=v.api.state();return M.held&&!M.onDesk&&!M.writing&&(M.mode==="closed"||M.mode==="open")?M.held:null};function x(M,S,b){let w=m();if(!w)return!1;let g=e.BOOKS[w],_=c.get(w),P=d(M,S,b-g.d/2,g.d,w);return P===null?!1:(f(_,g,M,S,P),p(),i.invalidate?.("all"),v.shelfUse(w),!0)}for(let[M,S]of c)i.interact.add(S,{id:`book-${M}`,label:()=>v.shelfLabel(M)??(m()&&m()!==M?"\uC5EC\uAE30\uC5D0 \uAF42\uAE30":null),onUse:({point:b}={})=>{let w=m();if(w&&w!==M&&b){let g=u.get(M);x(g.row,g.col,b.z)}else v.shelfUse(M)}});let y=new Rn({visible:!1});for(let M=0;M<Fu;M++)for(let S=0;S<2;S++){let b=h(M,S),w=r-n-.01,g=new Ye(new _t(.01,w,b.zHi-b.zLo),y);g.name=`\uCC45\uC7A5 \uCE78 ${M}-${S}`,g.position.set(t.x0+.26,b.floor+w/2,(b.zLo+b.zHi)/2),g.userData.noAO=!0,g.userData.skipGI=!0,l.add(g),i.interact.add(g,{id:`shelf-${M}-${S}`,label:({point:_}={})=>{let P=m();return!P||!_||d(M,S,_.z-e.BOOKS[P].d/2,e.BOOKS[P].d,P)===null?null:"\uC5EC\uAE30\uC5D0 \uAF42\uAE30"},onUse:({point:_}={})=>_&&x(M,S,_.z)})}return i.books=v.api,{object3d:a}}var Gu={};mn(Gu,{create:()=>vM});function vM(i){let e=i.layout,t=e.FURNITURE.laptop;if(!t)return null;let n=i.materials.get("laptopBody"),s=i.materials.get("laptopKeys"),r=i.materials.clone("laptopBody");r.color.multiplyScalar(.9);let o=new $e;o.name=t.name,o.position.set(t.x,e.FURNITURE.desk.h,t.z);let a=t.w/2,l=t.d/2,c=.015;We(o,-a,a,0,c,-l,l,n,{r:.004}),We(o,-a+.02,a-.02,c,c+.0012,-l+.015,-l+.115,s,{cast:!1}),We(o,-.055,.055,c,c+6e-4,-l+.13,l-.012,r,{cast:!1});let u=new $e;return u.position.set(0,c,-l),u.rotation.x=-kn.degToRad(t.openDeg),o.add(u),We(u,-a,a,.001,.006,0,t.d,n,{r:.003}),We(u,-a+.002,a-.002,0,.001,.002,t.d-.002,s,{cast:!1}),We(u,-a+.012,a-.012,-4e-4,0,.014,t.d-.01,i.materials.get("laptopScreen"),{cast:!1}),{object3d:o}}var Ku={};mn(Ku,{create:()=>JM,placeByRiver:()=>Hp});function ls(i,e,t){let n=111320*Math.cos(i.lat*Math.PI/180);return{x:(t-i.lon)*n,z:-(e-i.lat)*110950}}function xc(i,e){let t=i*374761393+e*668265263|0;return t=Math.imul(t^t>>>13,1274126177),((t^t>>>16)>>>0)/4294967295}function dp(i,e){let t=Math.floor(i),n=Math.floor(e),s=i-t,r=e-n,o=s*s*(3-2*s),a=r*r*(3-2*r),l=xc(t,n),c=xc(t+1,n),u=xc(t,n+1),h=xc(t+1,n+1);return l+(c-l)*o+(u-l)*a+(l-c-u+h)*o*a}function tn(i,e,t=4){let n=0,s=.5,r=1;for(let o=0;o<t;o++)n+=s*dp(i*r,e*r),r*=2.03,s*=.5;return n/(1-Math.pow(.5,t))}function Vu(i,e){let t=0,n=.5,s=1;for(let r=0;r<4;r++){let o=1-Math.abs(dp(i*s,e*s)*2-1);t+=n*o*o,s*=2.1,n*=.5}return t/.9375}var dn=(i,e,t)=>{let n=Math.min(1,Math.max(0,(t-i)/(e-i)));return n*n*(3-2*n)};function fp(i,e){let t=new Set(i.graniteMountains||[]),n=i.mountains.map(([f,d,p,v,m,x])=>({name:f,...ls(e,d,p),h:v,r:m,island:!!x,granite:t.has(f)})),s=i.islands.map(([f,d,p,v,m,x,y])=>{let M=ls(e,d,p),S=x*Math.PI/180,b=i.islandOutlines?.[f]?.map(([g,_])=>ls(e,g,_)),w=null;if(b){w={x0:1/0,z0:1/0,x1:-1/0,z1:-1/0};for(let g of b)w.x0=Math.min(w.x0,g.x),w.x1=Math.max(w.x1,g.x),w.z0=Math.min(w.z0,g.z),w.z1=Math.max(w.z1,g.z)}return{name:f,x:M.x,z:M.z,a:v,b:m,c:Math.cos(S),s:Math.sin(S),h:y,outline:b,box:w}});function r(f,d,p){let v=f.outline,m=1/0,x=0,y=0,M=!1;for(let S=0,b=v.length-1;S<v.length;b=S++){let w=v[b],g=v[S];w.z>p!=g.z>p&&d<(g.x-w.x)*(p-w.z)/(g.z-w.z)+w.x&&(M=!M);let _=g.x-w.x,P=g.z-w.z,T=Math.max(0,Math.min(1,((d-w.x)*_+(p-w.z)*P)/(_*_+P*P))),E=d-(w.x+_*T),C=p-(w.z+P*T),U=Math.hypot(E,C);U<m&&(m=U,x=E/(U||1),y=C/(U||1))}return M?{d:m,nx:-x,nz:-y}:{d:-m,nx:x,nz:y}}let o=[];for(let f of i.rivers){let d=0,p=f.points.map(([v,m,x])=>({...ls(e,v,m),w:x}));for(let v=0;v<p.length-1;v++){let m=p[v],x=p[v+1],y=x.x-m.x,M=x.z-m.z,S=Math.hypot(y,M),b=Math.max(m.w,x.w)/2+1500;o.push({han:!!f.han,slope:(f.slope||0)/1e3,along:d,x0:m.x,z0:m.z,dx:y,dz:M,len:S,w0:m.w,w1:x.w,minX:Math.min(m.x,x.x)-b,maxX:Math.max(m.x,x.x)+b,minZ:Math.min(m.z,x.z)-b,maxZ:Math.max(m.z,x.z)+b}),d+=S}}let a=f=>i.waterLevel+Math.max(0,f)*i.waterRisePerKmEast/1e3;function l(f,d){let p=1/0,v=i.waterLevel,m=!1,x=null,y=1/0,M=null;for(let w of o){if(f<w.minX||f>w.maxX||d<w.minZ||d>w.maxZ)continue;let g=((f-w.x0)*w.dx+(d-w.z0)*w.dz)/(w.len*w.len);g=g<0?0:g>1?1:g;let _=w.x0+w.dx*g,P=w.z0+w.dz*g,T=Math.hypot(f-_,d-P)-(w.w0+(w.w1-w.w0)*g)/2;T<p?(y=p,M=x,p=T,x=w,m=w.han,v=w.han?a(_):i.waterLevel+w.slope*(w.along+w.len*g)):T<y&&(y=T,M=w)}let S=0,b=0;if(x&&(S=-x.dx/x.len,b=-x.dz/x.len,M)){let w=Math.max(0,1-(y-p)/200)*.5;S+=-M.dx/M.len*w,b+=-M.dz/M.len*w;let g=Math.hypot(S,b)||1;S/=g,b/=g}return{d:p,level:v,han:m,fx:S,fz:b}}function c(f,d){let p=null,v=0;for(let m of s){let x=f-m.x,y=d-m.z,M,S,b,w;if(m.outline){if(f<m.box.x0-1e3||f>m.box.x1+1e3||d<m.box.z0-1e3||d>m.box.z1+1e3)continue;let _=r(m,f,d);M=1-_.d/m.b,S=_.nx,b=_.nz,w=dn(1.06,.93,M+(tn(f/220,d/220,2)-.5)*.08)}else{let g=(x*m.c+y*m.s)/m.a,_=(-x*m.s+y*m.c)/m.b;M=Math.hypot(g,_),S=g*m.c/m.a-_*m.s/m.b,b=g*m.s/m.a+_*m.c/m.b;let P=Math.hypot(S,b)||1;S/=P,b/=P,w=dn(1.08,.86,M+(tn(f/220,d/220,2)-.5)*.18)}w>v&&(v=w,p={i:m,e:M,nx:S,nz:b})}return p?{k:v,h:p.i.h,e:p.e,i:p.i,nx:p.nx,nz:p.nz}:null}function u(f,d,p){let v=0,m=0,x=0;for(let y of n){if(y.island!==p)continue;let M=f-y.x,S=d-y.z,b=M*M+S*S;if(b>9*y.r*y.r)continue;let w=Math.sqrt(b)/y.r,g=Math.exp(-2.2*w*w),P=1+((y.h>250?.72+.36*Vu(f/900+y.r,d/900):.9+.15*tn(f/300,d/300,2))-1)*dn(0,.3,w),T=(y.h-i.waterLevel-6)*g*P;v+=T,T>m&&(m=T),y.granite?x=Math.max(x,dn(.4,.8,T/y.h)*dn(.42,.7,Vu(f/180,d/180)*.7+tn(f/90,d/90,2)*.45)):y.h>300&&(x=Math.max(x,dn(.45,.85,T/y.h)*dn(.25,.6,Vu(f/250,d/250))))}return{h:m+.15*(v-m),rock:x}}function h(f,d){let p=l(f,d),v=p.d,m=dn(250,2600,v),x=p.level+4+3*tn(f/600,d/600,3)+i.hillAmplitude*m*(tn(f/2400+7,d/2400,4)-.25),y=u(f,d,!1),M=Math.max(x,p.level+3)+y.h,S=p.level+.8+Math.max(0,v)*.07+Math.max(0,v-90)*.6;v<0?M=p.level-2.5+2.5*dn(-25,0,v):M=Math.min(M,S);let b=v<0?1:0,w=dn(160,20,v)*(1-m),g=22+45*tn(f/700+3,d/700-9,2),_=dn(g,6,v)*(1-m),P=y.rock,T=c(f,d);if(T&&T.k>0){let N=p.level+.6+T.h*(.55+.45*(1-Math.min(1,T.e*T.e)))+1.2*tn(f/120,d/120,2),F=u(f,d,!0),G=p.level-2.5+(N-p.level+2.5)*T.k+F.h*T.k;G>M&&(M=G,b=G<p.level+.05?1:0,w=Math.max(dn(.72,.98,T.e),.12)*(1-dn(8,25,F.h)),_=dn(.84,1,T.e)*(1-dn(8,25,F.h)),P=Math.max(P,dn(10,30,F.h)*.5))}let E=p.fx,C=p.fz;if(T&&T.e<1.6){let{nx:N,nz:F}=T,G=dn(1.6,1,T.e),O=E*N+C*F;E-=N*O*G,C-=F*O*G;let K=Math.hypot(E,C)||1;E/=K,C/=K}let U=b?(p.han?i.flowSpeed.han:i.flowSpeed.stream)*dn(.2,2.2,p.level-M):0;return{h:M,surface:Math.max(M,p.level),depth:M-p.level,water:b,sand:w,beach:_,rock:P,shore:v,level:p.level,flowX:E*U,flowZ:C*U}}return{sample:h,mountains:n,islands:s,segs:o}}function pp(i,e,t,n){let s=Math.log(n/t)/(i-1),r=new Float32Array(1+i*e),o=new Float32Array(r.length),a=1;for(let c=0;c<i;c++){let u=t*Math.exp(s*c),h=c%2*.5;for(let f=0;f<e;f++){let d=(f+h)/e*Math.PI*2;r[a]=Math.cos(d)*u,o[a]=Math.sin(d)*u,a++}}let l=[];for(let c=0;c<e;c++)l.push(0,1+(c+1)%e,1+c);for(let c=0;c<i-1;c++){let u=1+c*e,h=u+e;for(let f=0;f<e;f++){let d=(f+1)%e;l.push(u+f,u+d,h+f),l.push(u+d,h+d,h+f)}}return{xs:r,zs:o,index:l}}function cs(i){return i*i*.87/(2*6371e3)}function mp(i,e,t,n,s,r,o=6e3){let a=u=>i.sample(e+n*u,t+s*u).water>.5,l=0;for(;l<o&&!a(l);)l+=4;if(l>=o)return{x:0,z:0};let c=Math.max(0,l-4);for(;l-c>.1;){let u=(c+l)/2;a(u)?l=u:c=u}return{x:n*(l-r),z:s*(l-r)}}function gp(i,e){return!e.x&&!e.z?i:{...i,shift:e,sample:(t,n)=>i.sample(t+e.x,n+e.z)}}var vp=[[15,{grass:"#9d916c",reed:"#9f8e68",decid:"#6f6457",pine:"#37452f",sand:"#c4b797",rock:"#a29e95",water:"#4c5a60"}],[75,{grass:"#9a8f66",reed:"#9d8c6a",decid:"#6d6152",pine:"#3a4a31",sand:"#c4b797",rock:"#a29e95",water:"#4f5e62"}],[105,{grass:"#8fa45c",reed:"#a7a87a",decid:"#93a466",pine:"#3e5233",sand:"#c4b797",rock:"#a29e95",water:"#4d6063"}],[135,{grass:"#6f9a45",reed:"#86a05c",decid:"#5f8a3e",pine:"#3a5230",sand:"#c2b593",rock:"#9f9b92",water:"#4a5e60"}],[200,{grass:"#5f8a3a",reed:"#6f9248",decid:"#3f6a2f",pine:"#344a2c",sand:"#c2b593",rock:"#9f9b92",water:"#4b5f5c"}],[260,{grass:"#79904a",reed:"#93995c",decid:"#4f7134",pine:"#354b2d",sand:"#c2b593",rock:"#9f9b92",water:"#4b5d5e"}],[292,{grass:"#ad9a5c",reed:"#c2ad78",decid:"#a5713a",pine:"#3a4c2f",sand:"#c4b797",rock:"#a29e95",water:"#4b5a5f"}],[318,{grass:"#a49470",reed:"#a2906c",decid:"#87674a",pine:"#384a2f",sand:"#c4b797",rock:"#a29e95",water:"#4c5a60"}],[345,{grass:"#9e926d",reed:"#a08f6a",decid:"#716558",pine:"#37452f",sand:"#c4b797",rock:"#a29e95",water:"#4c5a60"}]],yp=Object.keys(vp[0][1]),vc=vp.map(([i,e])=>[i,Object.fromEntries(yp.map(t=>[t,new Pe(e[t])]))]);function _p(i,e,t){return Math.round((Date.UTC(i,e-1,t)-Date.UTC(i,0,1))/864e5)+1}function Mp(i){let e=vc.length,t=e-1;for(let h=0;h<e;h++)vc[h][0]<=i&&(t=h);let[n,s]=vc[t],[r,o]=vc[(t+1)%e],a=r<=n?r+365:r,l=i<n?i+365:i,c=Math.min(1,Math.max(0,(l-n)/(a-n))),u={};for(let h of yp)u[h]=s[h].clone().lerp(o[h],c);return u}var Cr=[[15,"#8c8660"],[70,"#9c975e"],[100,"#a7bf5a"],[140,"#7fa046"],[260,"#7d9a44"],[300,"#b3a54a"],[335,"#8c8660"]];function yM(i){let e=Cr.length-1;for(let l=0;l<Cr.length;l++)Cr[l][0]<=i&&(e=l);let[t,n]=Cr[e],[s,r]=Cr[(e+1)%Cr.length],o=s<=t?s+365:s,a=i<t?i+365:i;return new Pe(n).lerp(new Pe(r),Math.min(1,Math.max(0,(a-t)/(o-t))))}var Sp={oak:[[20,"#8a6c4e",.22],[104,"#8a6c4e",.16],[114,"#a9b868",.45],[132,"#6e9846",.95],[170,"#46702f",1],[262,"#4f6d31",1],[292,"#93803c",1],[306,"#9d6c3a",.85],[322,"#8a6646",.45],[340,"#8a6c4e",.25]],zelkova:[[20,"#7a6a55",0],[102,"#7a6a55",0],[110,"#b3c66a",.5],[126,"#7aa24a",1],[200,"#4a7533",1],[272,"#617a3a",1],[292,"#c48a3c",1],[304,"#b86d36",.75],[316,"#9c6c45",.25],[326,"#7a6a55",0]],alder:[[20,"#6f6050",0],[104,"#6f6050",0],[114,"#93b05a",.6],[128,"#5d893e",1],[200,"#3d6531",1],[300,"#56693b",1],[314,"#6f6c45",.55],[328,"#6f6050",0]],maple:[[20,"#76604f",0],[100,"#76604f",0],[108,"#b49a5a",.4],[122,"#86a64c",1],[200,"#4d7a35",1],[280,"#6b7a36",1],[294,"#c4582f",1],[306,"#b8352a",1],[316,"#9a3a2c",.55],[326,"#76604f",0]],cherry:[[20,"#6e5a4c",0],[97,"#6e5a4c",0],[101,"#f1dde0",.7],[109,"#efd9d6",.75],[116,"#90874e",.8],[132,"#5c8540",1],[250,"#56703a",1],[274,"#bb6431",1],[288,"#a34c31",.6],[300,"#6e5a4c",0]],azalea:[[20,"#6c5a4c",0],[91,"#6c5a4c",0],[96,"#d66aa2",.85],[110,"#cf6aa0",.85],[122,"#7f9e4e",1],[200,"#4f7a37",1],[284,"#9a5b34",1],[300,"#8c4b33",.5],[312,"#6c5a4c",0]],lespedeza:[[20,"#7d6c57",0],[110,"#7d6c57",0],[126,"#82a453",1],[222,"#557f3a",1],[236,"#8f6a9e",1],[258,"#6f8243",1],[290,"#b39a4a",1],[308,"#8c7752",.4],[320,"#7d6c57",0]]},xp=Object.fromEntries(Object.entries(Sp).map(([i,e])=>[i,e.map(([t,n,s])=>[t,new Pe(n),s])]));function Hu(i,e,t){if(i==="pine")return{color:t.pine.clone(),amount:1};if(i==="willow")return{color:yM(e),amount:1};let n=xp[i]||xp.oak,s=n.length,r=s-1;for(let v=0;v<s;v++)n[v][0]<=e&&(r=v);let[o,a,l]=n[r],[c,u,h]=n[(r+1)%s],f=c<=o?c+365:c,d=e<o?e+365:e,p=Math.min(1,Math.max(0,(d-o)/(f-o)));return{color:a.clone().lerp(u,p),amount:l+(h-l)*p}}var MA=["pine","willow",...Object.keys(Sp)];function bp(i){let e=i*2654435761>>>0||1;return()=>(e^=e<<13,e>>>=0,e^=e>>>17,e^=e<<5,e>>>=0,e/4294967296)}var _M={broad:{trunk:3,radius:.27,depth:3,kids:[3,4],spread:40,ratio:.72,up:.22,bend:.18,leaf:2,leafSize:1.9,twig:1,twigSize:2.4,bark:[.33,.29,.25]},vase:{trunk:2.4,radius:.3,depth:3,kids:[3,4],spread:30,ratio:.74,up:.38,bend:.14,leaf:2,leafSize:1.8,twig:1,twigSize:2.3,bark:[.36,.33,.29]},pine:{trunk:7.2,radius:.24,pine:!0,bark:[.45,.27,.18]},alder:{trunk:3.6,radius:.24,depth:3,kids:[3,3],spread:30,ratio:.66,up:.34,bend:.14,leaf:2,leafSize:1.6,twig:1,twigSize:2,bark:[.3,.28,.26]},maple:{trunk:2,radius:.2,depth:3,kids:[3,4],spread:44,ratio:.7,up:.2,bend:.2,leaf:2,leafSize:1.5,twig:1,twigSize:2,bark:[.4,.38,.34]},cherry:{trunk:2.6,radius:.25,depth:3,kids:[3,4],spread:46,ratio:.72,up:.18,bend:.2,leaf:2,leafSize:1.7,twig:1,twigSize:2.2,bark:[.36,.26,.24]},willow:{trunk:2.6,radius:.34,depth:3,kids:[3,4],spread:38,ratio:.7,up:.3,bend:.22,willow:!0,bark:[.34,.31,.26]}},yc=new D(0,1,0);function wp(i,e){let t=_M[i],n=bp(e+i.length*101),s={pos:[],nor:[],col:[]},r={pos:[],nor:[],uv:[],card:[]},o=[],a=new D,l=new D,c=new D,u=new D;function h(M,S,b,w,g,_){u.subVectors(S,M).normalize(),c.copy(Math.abs(u.y)<.9?yc:a.set(1,0,0)).cross(u).normalize();let P=l.copy(u).cross(c).normalize(),T=(E,C,U)=>{let N=U/g*Math.PI*2,F=c.x*Math.cos(N)+P.x*Math.sin(N),G=c.y*Math.cos(N)+P.y*Math.sin(N),O=c.z*Math.cos(N)+P.z*Math.sin(N);return[E.x+F*C,E.y+G*C,E.z+O*C,F,G,O]};for(let E=0;E<g;E++){let C=T(M,b,E),U=T(M,b,E+1),N=T(S,w,E),F=T(S,w,E+1);for(let G of[C,N,U,U,N,F])s.pos.push(G[0],G[1],G[2]),s.nor.push(G[3],G[4],G[5]),s.col.push(t.bark[0]*_,t.bark[1]*_,t.bark[2]*_)}}function f(M,S,b,w,g,_,P,T){let E=_%2*.5,C=_<2?.5:0,U=n(),F=[[-.5,-.5,0,0],[.5,-.5,1,0],[.5,.5,1,1],[-.5,.5,0,1]].map(([G,O,K,I])=>({p:[M.x+w.x*G*S+g.x*O*b,M.y+w.y*G*S+g.y*O*b,M.z+w.z*G*S+g.z*O*b],uv:[E+K*.5,C+I*.5]}));for(let G of[0,1,2,0,2,3])r.pos.push(...F[G].p),r.uv.push(...F[G].uv),r.nor.push(0,0,0),r.card.push(P,U,T)}function d(){let M=new D(n()-.5,n()-.5,n()-.5).normalize(),S=new D(n()-.5,n()-.5,n()-.5).cross(M).normalize();return[M,S]}function p(M,S,b,w,g){let _=g<=1?2:1,P=M.clone(),T=S.clone(),E=g===0?7:g===1?5:4;for(let U=0;U<_;U++){T.add(new D((n()-.5)*t.bend,t.up*.5,(n()-.5)*t.bend)).normalize();let N=P.clone().addScaledVector(T,b/_),F=w*(1-.35*(U/_)),G=w*(1-.35*((U+1)/_));h(P,N,F,G,E,.85+.3*n()),P=N}if(g>=t.depth){o.push({p:P,d:T});return}let C=t.kids[0]+Math.floor(n()*(t.kids[1]-t.kids[0]+1));for(let U=0;U<C;U++){let N=g===0?1:.55+.45*n(),F=M.clone().lerp(P,N),G=U*2.39996+n()*.6,O=(t.spread+(n()-.5)*16)*Math.PI/180,K=T.clone(),I=new D().copy(Math.abs(K.y)<.9?yc:new D(1,0,0)).cross(K).normalize(),B=K.clone().cross(I).normalize(),j=K.clone().multiplyScalar(Math.cos(O)).addScaledVector(I,Math.sin(O)*Math.cos(G)).addScaledVector(B,Math.sin(O)*Math.sin(G)).normalize();p(F,j,b*(t.ratio+(n()-.5)*.12),w*.62,g+1)}}if(t.pine){let M=n()*Math.PI*2,S=new D(Math.cos(M),0,Math.sin(M)),b=new D(Math.cos(M+2.2+n()),0,Math.sin(M+2.2+n())),w=new D(0,-.3,0),g=new D(0,1,0).addScaledVector(S,.28+n()*.2).normalize(),_=7,P=t.trunk+1.2;for(let T=0;T<_;T++){let E=T/_;g.addScaledVector(E<.45?S:b,.09).add(new D((n()-.5)*.12,.12,(n()-.5)*.12)).normalize();let C=w.clone().addScaledVector(g,P/_),U=.62+.55*E;if(h(w,C,t.radius*(1-.72*E),t.radius*(1-.72*(T+1)/_),T<3?7:5,U),T>=3){let N=T===_-1?3:2+Math.floor(n()*2);for(let F=0;F<N;F++){let G=T*2.39996+F*(Math.PI*2/N)+(n()-.5)*.8,O=(T-3)/(_-4),K=new D(Math.cos(G),-.08+O*.55+n()*.2,Math.sin(G)).normalize(),I=(2.6+n()*1.2)*(1.05-O*.6),B=C.clone().addScaledVector(K,I*.6);h(C,B,t.radius*.32*(1-O*.3),t.radius*.18,4,.9);for(let j=0;j<2;j++){let ie=G+(j?.55:-.55)+(n()-.5)*.3,$=new D(Math.cos(ie),K.y+.25+n()*.15,Math.sin(ie)).normalize(),Q=B.clone().addScaledVector($,I*(.42+n()*.15));h(B,Q,t.radius*.16,.03,4,.95),o.push({p:Q,d:$,w:1.25-O*.35})}}}w=C}for(let T=0;T<3;T++){let E=M+T*2.1;o.push({p:w.clone().add(new D(Math.cos(E)*.7,.2+n()*.3,Math.sin(E)*.7)),d:yc.clone(),w:.85})}for(let T of o){let E=T.w||1,C=T.p.clone().add(new D(0,.25,0));for(let U=0;U<2;U++){let N=new D(n()-.5,(n()-.5)*.25,n()-.5).normalize(),F=new D(n()-.5,.18+n()*.2,n()-.5).cross(N).normalize();f(C.clone().add(new D((n()-.5)*.5,U*.35,(n()-.5)*.5)),(1.7+n()*.6)*E,(1.3+n()*.4)*E,N,F,2,2,.5)}for(let U=0;U<2;U++){let N=n()*Math.PI,F=new D(Math.cos(N),0,Math.sin(N)),G=new D(-Math.sin(N)*.6,.8,Math.cos(N)*.6).normalize();f(C.clone().add(new D(0,.1,0)),(1.4+n()*.5)*E,(.8+n()*.3)*E,F,G,2,2,.5)}}}else{p(new D(0,-.3,0),new D((n()-.5)*.12,1,(n()-.5)*.12).normalize(),t.trunk+.3,t.radius,0);for(let M of o){if(t.willow){let S=new D(M.p.x,0,M.p.z),b=S.length();for(let w=0;w<2;w++){let g=b>.1?Math.atan2(S.z,S.x)+Math.PI/2+(n()-.5)*1.2:n()*Math.PI*2,_=new D(Math.cos(g),0,Math.sin(g)),P=1.8+n()*1.4,T=M.p.clone().add(new D((n()-.5)*.6,-P/2+.3,(n()-.5)*.6));f(T,.9+n()*.4,P,_,yc,3,3,1.4)}continue}for(let S=0;S<t.twig;S++){let[b,w]=d();f(M.p.clone().addScaledVector(M.d,.6),t.twigSize,t.twigSize,b,w,1,0,.6)}for(let S=0;S<t.leaf;S++){let[b,w]=d(),g=M.p.clone().add(new D((n()-.5)*1.2,(n()-.2)*.9,(n()-.5)*1.2));f(g,t.leafSize*(.85+.3*n()),t.leafSize*(.85+.3*n()),b,w,0,1,1)}}}let v=new D;for(let M of o)v.add(M.p);v.divideScalar(Math.max(1,o.length)),v.y-=.8;let m=new D;for(let M=0;M<r.pos.length;M+=3)m.set(r.pos[M]-v.x,r.pos[M+1]-v.y,r.pos[M+2]-v.z).normalize(),m.y=m.y*.7+.3,m.normalize(),r.nor[M]=m.x,r.nor[M+1]=m.y,r.nor[M+2]=m.z;let x=new Rt;x.setAttribute("position",new ot(s.pos,3)),x.setAttribute("normal",new ot(s.nor,3)),x.setAttribute("color",new ot(s.col,3));let y=new Rt;return y.setAttribute("position",new ot(r.pos,3)),y.setAttribute("normal",new ot(r.nor,3)),y.setAttribute("uv",new ot(r.uv,2)),y.setAttribute("aCard",new ot(r.card,3)),x.computeBoundingSphere(),y.computeBoundingSphere(),{bark:x,cards:y}}function Tp(){if(typeof document>"u")return null;let i=256,e=document.createElement("canvas");e.width=e.height=i*2;let t=e.getContext("2d"),n=bp(7),s=a=>`rgb(${a},${a},${a})`;t.save(),t.translate(0,0);for(let a=0;a<420;a++){let l=n()*Math.PI*2,c=Math.sqrt(n())*i*.44,u=i/2+Math.cos(l)*c,h=i/2+Math.sin(l)*c*.9,f=(h-i*.1)/(i*.8);t.fillStyle=s(Math.round(150+105*(1-f*.6)*(.75+.25*n()))),t.beginPath(),t.ellipse(u,h,4+n()*5,2+n()*2.5,n()*Math.PI,0,Math.PI*2),t.fill()}t.restore(),t.save(),t.translate(i,0),t.strokeStyle=s(225),t.lineCap="round";let r=(a,l,c,u,h,f)=>{let d=a+Math.cos(c)*u,p=l-Math.sin(c)*u;if(t.lineWidth=h,t.beginPath(),t.moveTo(a,l),t.lineTo(d,p),t.stroke(),f>=5)return;let v=2+(n()<.4?1:0);for(let m=0;m<v;m++)r(d,p,c+(n()-.5)*1.3,u*(.62+n()*.15),Math.max(.6,h*.65),f+1)};for(let a=0;a<4;a++)r(i/2+(n()-.5)*30,i-4,Math.PI/2+(n()-.5)*.9,i*.22,3,0);t.restore(),t.save(),t.translate(0,i),t.lineCap="round";for(let a=0;a<46;a++){let l=i*.12+n()*i*.76,c=i*.2+n()*i*.6;t.strokeStyle=s(Math.round(150+n()*100)),t.lineWidth=1.4;for(let u=0;u<26;u++){let h=n()*Math.PI*2,f=10+n()*14;t.beginPath(),t.moveTo(l,c),t.lineTo(l+Math.cos(h)*f,c+Math.sin(h)*f*.6),t.stroke()}}t.restore(),t.save(),t.translate(i,i);for(let a=0;a<64;a++){let l=10+n()*(i-20),c=2+n()*i*.3,u=(i-c)*(.45+n()*.5),h=(n()-.5)*.25;t.strokeStyle=s(Math.round(170+n()*80)),t.fillStyle=t.strokeStyle,t.lineWidth=2,t.beginPath(),t.moveTo(l,c);for(let d=0;d<u;d+=6)l+=h*6+(n()-.5)*1.5,c+=6,t.lineTo(l,c);t.stroke();let f=c-u;for(let d=0;d<u;d+=5)t.fillRect(l-h*(u-d)-1.5+(n()-.5)*4,f+d,2.5,4)}t.restore();let o=new Pn(e);return o.colorSpace=Gt,o.anisotropy=2,o}var Ap=4e3,MM=6500,SM=45,bM=900,Ep=i=>Math.max(4.5,i*.015),wM=i=>Math.max(7,i*.03),TM=520,AM=400,EM={oak:[["broad",1],["broad",2]],zelkova:[["vase",3]],alder:[["alder",1]],maple:[["maple",1]],cherry:[["cherry",1]],pine:[["pine",1],["pine",2]],willow:[["willow",1],["willow",2]]},RM={pine:1.2,willow:1.05,maple:1,cherry:1.05};function Tn(i,e){let t=Math.imul(i^2654435769,2246822507)^Math.imul(e+17,3266489909);return t=Math.imul(t^t>>>15,668265263),((t^t>>>13)>>>0)/4294967295}function Wu(i){let e=i.getAttribute("position").count;return i.setAttribute("color",new Vt(new Float32Array(e*3).fill(1),3)),i}function Rp(i){let e=new pr(1,i),t=e.getAttribute("position"),n=new D;for(let s=0;s<t.count;s++){n.fromBufferAttribute(t,s);let r=.82+.3*tn(n.x*2.3+5,n.z*2.3+n.y*1.7,2);t.setXYZ(s,n.x*r,n.y*r*.85,n.z*r)}return e.computeVertexNormals(),Wu(e)}function Cp(i){let e=i?new oo(1,0):new pr(1,0),t=e.getAttribute("position"),n=new D;for(let s=0;s<t.count;s++){n.fromBufferAttribute(t,s);let r=.8+.35*tn(n.x*2.1+3,n.z*2.1-n.y*1.3,2),o=n.y<0?.62:1;t.setXYZ(s,n.x*r*.46*o,.62+n.y*.38*r,n.z*r*.46*o)}return e.computeVertexNormals(),Wu(e)}function Pp(i,{model:e,groundY:t,siteH:n,shading:s}){let r=[],o=i?.quality?.tier==="low"?1.4:1,a=0;for(let W=SM;W<MM;W+=Ep(W)*o){let ee=Ep(W)*o,Z=Math.min(1,(ee/wM(W))**2),q=Math.max(8,Math.round(Math.PI*2*W/ee));for(let fe=0;fe<q;fe++){a++;let le=(fe+Tn(a,1))/q*Math.PI*2,ce=W+(Tn(a,2)-.5)*ee,pe=Math.cos(le)*ce,we=Math.sin(le)*ce,_e=e.sample(pe,we);if(_e.water>.5||_e.rock>.5||(_e.beach||0)>.6)continue;let be=_e.h-_e.level,Xe=Math.max(0,(be-7)/16+(tn(pe/160,we/160,3)-.5)*.8),de=Math.max(0,(tn(pe/420+13,we/420-5,3)-.6)*4),Me=Math.min(1,Xe+de)*(1-_e.sand*.9),Ue=_e.shore>0&&_e.shore<70?1-_e.shore/70:0,ke=null,Y=Tn(a,3),Qe=Math.min(1,Me*1.6)*.96,ze=Y<Qe;if(ze)if(tn(pe/260+31,we/260,3)*.7+tn(pe/900,we/900+7,2)*.3>.4+Tn(a,4)*.14)ke="pine";else{let A=Tn(a,13);be<6?ke=A<.22?"alder":A<.42?"zelkova":A<.5?"cherry":"oak":ke=A<.1?"maple":A<.18?"cherry":"oak"}else if(ce<Ap&&Y<Qe+(Ue*.6+_e.sand*.05)*Z)ke=Tn(a,14)<.78?"willow":"alder";else if(ce<Ap&&Tn(a,10)<.07*Z){let A=Tn(a,5);ke=A<.45?"zelkova":A<.62?"oak":A<.7?"cherry":"willow"}let xe=!1;if(!ke&&ce<bM&&Tn(a,12)<.1*Z*(1-_e.sand*.7)&&(ke=Tn(a,15)<.25+Me*1.5?"azalea":"lespedeza",xe=!0),!ke)continue;let se=ce<TM&&!xe,De=se?1:1+ce/2200,Ee=t+(_e.h-n)-cs(ce)-(se?.1:.4),Ne=(xe?.3+.18*Tn(a,6):.8+.4*Tn(a,6))*De,L=ze&&!se?Math.max(3.1*Ne,.62*ee*(.9+.25*Tn(a,11))):0;r.push({kind:ke,near:se,bush:xe,x:pe,y:Ee,z:we,size:Ne,clump:L,tone:Tn(a,7),turn:Tn(a,8)*Math.PI*2,pick:Tn(a,9)})}}if(r.length===0)return null;let l=r.filter(W=>W.near).sort((W,ee)=>W.x*W.x+W.z*W.z-ee.x*ee.x-ee.z*ee.z);for(let W=AM;W<l.length;W++)l[W].near=!1;let c=new tt,u=new xt,h=new D,f=new D,d=new D(0,1,0),p=new $e;p.name="outside-trees";let v=[],m=(W,ee)=>(W.count=ee,W.frustumCulled=!1,W.instanceMatrix.needsUpdate=!0,v.push(W),p.add(W),W),x=Tp();s.card.uniforms.uAtlas.value=x;let y=x?r.filter(W=>W.near):[],M=[];for(let[W,ee]of Object.entries(EM))ee.forEach(([Z,q],fe)=>{let le=y.filter(be=>be.kind===W&&Math.floor(be.pick*ee.length)===fe);if(!le.length)return;let ce=wp(Z,q);ce.cards.setAttribute("aLeaf",new Ss(new Float32Array(le.length*4),4));let pe=m(new Cn(ce.bark,s.bark,le.length),le.length),we=m(new Cn(ce.cards,s.card,le.length),le.length),_e=RM[W]||1.15;le.forEach((be,Xe)=>{u.setFromAxisAngle(d,be.turn),c.compose(h.set(be.x,be.y,be.z),u,f.setScalar(be.size*_e)),pe.setMatrixAt(Xe,c),we.setMatrixAt(Xe,c)}),M.push({kind:W,mine:le,bark:pe,cards:we,leaf:ce.cards.getAttribute("aLeaf")})});let S=x?r.filter(W=>!W.near):r,b=7,w=S.filter(W=>W.clump<b),g=S.filter(W=>W.kind==="pine"),_=S.filter(W=>W.kind!=="pine"),P=2e3,T=g.filter(W=>Math.hypot(W.x,W.z)<P),E=g.filter(W=>Math.hypot(W.x,W.z)>=P),C=W=>!W.bush&&Math.hypot(W.x,W.z)<900,U=_.filter(C),N=_.filter(W=>!C(W)),F=m(new Cn(Wu(new zn(.16,.24,1,5).translate(0,.5,0)),s.bark,Math.max(1,w.length)),w.length),G=m(new Cn(Rp(1),s.bark,Math.max(1,U.length)),U.length),O=m(new Cn(Rp(0),s.bark,Math.max(1,N.length)),N.length),K=m(new Cn(Cp(!1),s.bark,Math.max(1,T.length)),T.length),I=m(new Cn(Cp(!0),s.bark,Math.max(1,E.length)),E.length);w.forEach((W,ee)=>{let Z=W.kind==="pine"?4.2:W.kind==="willow"?2.6:3.6;u.setFromAxisAngle(d,W.turn),c.compose(h.set(W.x,W.y,W.z),u,f.set(W.size*1.3,Z*W.size,W.size*1.3)),F.setMatrixAt(ee,c)});let B=W=>(ee,Z)=>{let q=ee.kind==="willow";if(u.setFromAxisAngle(d,ee.turn),ee.clump>=b){let fe=Math.max(5,ee.clump*.45),le=(10+5*ee.tone)*(1+Math.hypot(ee.x,ee.z)/6e3);c.compose(h.set(ee.x,ee.y+le-fe,ee.z),u,f.set(ee.clump,fe,ee.clump))}else{let fe=Math.max((q?3.6:3.1)*ee.size,ee.clump),le=(q?2.6:3.6)*ee.size+fe*(q?.55:.7);c.compose(h.set(ee.x,ee.y+le,ee.z),u,f.set(fe,fe*(q?.9:1.15),fe))}W.setMatrixAt(Z,c)};U.forEach(B(G)),N.forEach(B(O));let j=W=>(ee,Z)=>{if(u.setFromAxisAngle(d,ee.turn),ee.clump>=b){let q=(13+5*ee.tone)*(1+Math.hypot(ee.x,ee.z)/6e3),fe=ee.clump/.42;c.compose(h.set(ee.x,ee.y-1.5,ee.z),u,f.set(fe,q,fe))}else{let q=11*ee.size;c.compose(h.set(ee.x,ee.y+2.2*ee.size,ee.z),u,f.set(q*.55,q,q*.55))}W.setMatrixAt(Z,c)};T.forEach(j(K)),E.forEach(j(I));let ie=new Pe,$=new Pe("#4a3f36"),Q=new Pe().setRGB(.36,.31,.27),ue=new Pe("#6f6457"),k=new Map;function H(W,ee){k.clear();let Z=le=>(k.has(le)||k.set(le,Hu(le,ee,W)),k.get(le));for(let le of M)le.mine.forEach((ce,pe)=>{let we=.82+.36*ce.tone;le.bark.setColorAt(pe,ie.setScalar(we)),le.cards.setColorAt(pe,ie.setScalar(we));let _e=Hu(le.kind,ee+(ce.pick-.5)*8,W);le.leaf.setXYZW(pe,_e.color.r,_e.color.g,_e.color.b,_e.amount)}),le.leaf.needsUpdate=!0,le.bark.instanceColor.needsUpdate=!0,le.cards.instanceColor.needsUpdate=!0;s.card.uniforms.uTwigColor.value.copy(Q),w.forEach((le,ce)=>F.setColorAt(ce,ie.copy($).multiplyScalar(.8+.4*le.tone)));let q=le=>(ce,pe)=>{let we=Z(ce.kind);ce.kind==="willow"?ie.copy(we.color).lerp(W.decid,.4):ie.copy(ue).lerp(we.color,Math.min(1,we.amount*1.15)),le.setColorAt(pe,ie.multiplyScalar(ce.clump>=b?.62+.55*ce.tone:.8+.4*ce.tone))};U.forEach(q(G)),N.forEach(q(O));let fe=le=>(ce,pe)=>le.setColorAt(pe,ie.copy(W.pine).multiplyScalar(ce.clump>=b?.7+.5*ce.tone:.85+.3*ce.tone));T.forEach(fe(K)),E.forEach(fe(I));for(let le of[F,G,O,K,I])le.instanceColor&&(le.instanceColor.needsUpdate=!0)}return{object3d:p,paint:H,count:r.length,near:y.length}}var Ip=Math.PI/180,Wn=180/Math.PI,In=i=>(i%360+360)%360,pt=i=>Math.sin(i*Ip),Ct=i=>Math.cos(i*Ip);function Lp(i){return i.getTime()/864e5+24405875e-1}function Xu(i,e=en.lon){let t=Lp(i)-2451545;return In(280.46061837+360.98564736629*t+e)}function CM(i,e,t,n=en.lat,s=en.lon){let r=In(Xu(t,s)-i),o=pt(e)*pt(n)+Ct(e)*Ct(n)*Ct(r),a=Math.asin(Math.max(-1,Math.min(1,o)))*Wn,l=-Ct(e)*pt(r),c=pt(e)*Ct(n)-Ct(e)*pt(n)*Ct(r);return{azimuth:In(Math.atan2(l,c)*Wn),elevation:a}}function PM(i){let e=282.9404+470935e-10*i,t=.016709-1151e-12*i,n=In(356.047+.9856002585*i),s=n+t*Wn*pt(n)*(1+t*Ct(n)),r=Ct(s)-t,o=Math.sqrt(1-t*t)*pt(s),a=Math.atan2(o,r)*Wn;return{lon:In(a+e),M:n,w:e}}function Dp(i,e=en.lat,t=en.lon){let n=Lp(i)-24515435e-1,s=In(125.1228-.0529538083*n),r=5.1454,o=In(318.0634+.1643573223*n),a=60.2666,l=.0549,c=In(115.3654+13.0649929509*n),u=c+l*Wn*pt(c)*(1+l*Ct(c));for(let ie=0;ie<5;ie++)u=u-(u-l*Wn*pt(u)-c)/(1-l*Ct(u));let h=a*(Ct(u)-l),f=a*Math.sqrt(1-l*l)*pt(u),d=Math.atan2(f,h)*Wn,p=Math.hypot(h,f),v=p*(Ct(s)*Ct(d+o)-pt(s)*pt(d+o)*Ct(r)),m=p*(pt(s)*Ct(d+o)+Ct(s)*pt(d+o)*Ct(r)),x=p*pt(d+o)*pt(r),y=Math.atan2(m,v)*Wn,M=Math.atan2(x,Math.hypot(v,m))*Wn,S=PM(n),b=S.M,w=In(b+S.w),g=In(s+o+c),_=In(g-w),P=In(g-s);y+=-1.274*pt(c-2*_)+.658*pt(2*_)-.186*pt(b)-.059*pt(2*c-2*_)-.057*pt(c-2*_+b)+.053*pt(c+2*_)+.046*pt(2*_-b)+.041*pt(c-b)-.035*pt(_)-.031*pt(c+b)-.015*pt(2*P-2*_)+.011*pt(c-4*_),M+=-.173*pt(P-2*_)-.055*pt(c-P-2*_)-.046*pt(c+P-2*_)+.033*pt(P+2*_)+.017*pt(2*c+P),p+=-.58*Ct(c-2*_)-.46*Ct(2*_),y=In(y);let T=23.4393-3563e-10*n,E=Ct(y)*Ct(M),C=pt(y)*Ct(M)*Ct(T)-pt(M)*pt(T),U=pt(y)*Ct(M)*pt(T)+pt(M)*Ct(T),N=In(Math.atan2(C,E)*Wn),F=Math.atan2(U,Math.hypot(E,C))*Wn,G=CM(N,F,i,e,t),O=Math.asin(1/p)*Wn,K=G.elevation-O*Ct(G.elevation),I=Math.acos(Math.max(-1,Math.min(1,Ct(M)*Ct(y-S.lon))))*Wn,B=(1-Ct(I))/2,j=In(y-S.lon)<180;return{ra:N,dec:F,azimuth:G.azimuth,elevation:K,distanceKm:p*6378.14,illuminated:B,waxing:j,eclLon:y,eclLat:M}}var qu=[["\uC2DC\uB9AC\uC6B0\uC2A4",101.287,-16.716,-1.46,.3],["\uC544\uB974\uD06C\uD22C\uB8E8\uC2A4",213.915,19.182,-.05,.8],["\uC9C1\uB140\uC131(\uBCA0\uAC00)",279.234,38.784,.03,.2],["\uCE74\uD3A0\uB77C",79.172,45.998,.08,.6],["\uB9AC\uAC94",78.634,-8.202,.13,.1],["\uD504\uB85C\uD0A4\uC628",114.825,5.225,.34,.45],["\uBCA0\uD154\uAC8C\uC6B0\uC2A4",88.793,7.407,.5,1],["\uACAC\uC6B0\uC131(\uC54C\uD0C0\uC774\uB974)",297.696,8.868,.76,.35],["\uC54C\uB370\uBC14\uB780",68.98,16.509,.86,.9],["\uC2A4\uD53C\uCE74",201.298,-11.161,.97,.1],["\uC548\uD0C0\uB808\uC2A4",247.352,-26.432,1,1],["\uD3F4\uB8E9\uC2A4",116.329,28.026,1.14,.75],["\uD3EC\uB9D0\uD558\uC6B0\uD2B8",344.413,-29.622,1.16,.35],["\uB370\uB124\uBE0C",310.358,45.28,1.25,.3],["\uB808\uAD74\uB8E8\uC2A4",152.093,11.967,1.35,.2],["\uCE74\uC2A4\uD1A0\uB974",113.65,31.888,1.58,.3],["\uBCA8\uB77C\uD2B8\uB9AD\uC2A4",81.283,6.35,1.64,.15],["\uC54C\uB2D0\uB78C",84.053,-1.202,1.69,.1],["\uC54C\uB2C8\uD0C0\uD06C",85.19,-1.943,1.74,.1],["\uBBFC\uD0C0\uCE74",83.002,-.299,2.23,.1],["\uC0AC\uC774\uD504",86.939,-9.67,2.06,.1],["\uBD81\uADF9\uC131",37.955,89.264,1.98,.55],["\uB450\uBCA0",165.932,61.751,1.79,.7],["\uBA54\uB77C\uD06C",165.46,56.382,2.37,.3],["\uD398\uD06C\uB2E4",178.458,53.695,2.44,.3],["\uBA54\uADF8\uB808\uC988",183.857,57.033,3.31,.3],["\uC54C\uB9AC\uC624\uC2A4",193.507,55.96,1.77,.3],["\uBBF8\uC790\uB974",200.981,54.925,2.27,.3],["\uC54C\uCE74\uC774\uB4DC",206.885,49.313,1.86,.2],["\uC170\uB2E4\uB974",10.127,56.537,2.24,.7],["\uCE74\uD504",2.295,59.15,2.28,.4],["\uAC10\uB9C8 \uCE74\uC2DC\uC624\uD398\uC774\uC544",14.177,60.717,2.15,.2],["\uB8E8\uD06C\uBC14",21.454,60.235,2.68,.35],["\uC138\uAE34",28.599,63.67,3.37,.25]];var Np=`
float hash12(vec2 p) {
  vec3 p3 = fract(vec3(p.xyx) * 0.1031);
  p3 += dot(p3, p3.yzx + 33.33);
  return fract((p3.x + p3.y) * p3.z);
}
float vnoise(vec2 p) {
  vec2 i = floor(p), f = fract(p);
  vec2 u = f * f * (3.0 - 2.0 * f);
  float a = hash12(i), b = hash12(i + vec2(1.0, 0.0)), c = hash12(i + vec2(0.0, 1.0)), d = hash12(i + vec2(1.0, 1.0));
  return mix(mix(a, b, u.x), mix(c, d, u.x), u.y);
}`,_c=`
uniform vec3 uSunDir;
uniform vec3 uSun;
uniform vec3 uMoonDir;
uniform vec3 uMoonLight; // \uB2EC\uBE5B(\uBC1D\uC740 \uBD80\uBD84\uC758 \uBE44\uC728\uACFC \uD558\uB298 \uC5B4\uB461\uAE30\uB97C \uACF1\uD55C \uAC12, \uB2EC\uC774 \uC9C0\uBA74 0)
uniform vec3 uAmb;
uniform vec3 uHorizon;
uniform vec3 uZenith;
uniform float uHazeDist;
uniform float uTime;
${Np}
vec3 lightAt(vec3 n) {
  float ndl = max(dot(n, uSunDir), 0.0);
  return (uAmb * (0.62 + 0.38 * n.y) + uSun * ndl) * RECIPROCAL_PI;
}
// \uBA3C \uACF3\uC77C\uC218\uB85D \uC9C0\uD3C9\uC120 \uD558\uB298\uC0C9\uC73C\uB85C \uD750\uB824\uC838\uC694.
vec3 aerial(vec3 c, float d) {
  float h = 1.0 - exp(-d / uHazeDist);
  return mix(c, uHorizon * vec3(0.95, 0.98, 1.03), h * 0.96);
}`,IM=`
#include <common>
attribute vec3 aInfo; // x: \uBB3C\uB0AF\uC5D0\uC11C \uC7B0 \uB192\uC774(\uBB3C \uBC11\uC774\uBA74 \uC74C\uC218), y: \uC232, z: \uD480\uBC2D
attribute vec2 aFlow; // \uBB3C\uC0B4(\uCD08\uC18D m, \uB3D9\uCABD\xB7\uB0A8\uCABD)
varying vec3 vColor;
varying vec3 vN;
varying vec3 vWorld;
varying vec3 vInfo;
varying vec2 vFlow;
void main() {
  vColor = color;
  vN = normal;
  vInfo = aInfo;
  vFlow = aFlow;
  vec4 wp = modelMatrix * vec4(position, 1.0);
  vWorld = wp.xyz;
  gl_Position = projectionMatrix * viewMatrix * wp;
}`,LM=`
#include <common>
${_c}
uniform vec3 uWater;
// \uD759\uAE38: \uAE38 \uAC00\uC6B4\uB370\uC5D0\uC11C \uC7B0 \uAC70\uB9AC \uBB34\uB2AC(src/outside/roads.js)
uniform sampler2D uRoadMap;
uniform vec2 uRoadMin, uRoadSize;
uniform float uRoadOn, uRoadReach, uRoadHalf;
uniform vec3 uRoadColor;
varying vec3 vColor;
varying vec3 vN;
varying vec3 vWorld;
varying vec3 vInfo;
varying vec2 vFlow;
// \uBB3C\uACB0 \uB192\uC774: \uD070 \uBB3C\uACB0\uACFC \uC794\uBB3C\uACB0 \uB450 \uACB9
float ripple(vec2 q) { return vnoise(q * 0.3) + vnoise(q * 1.2 + 9.1) * 0.5; }
// \uBB3C\uC0B4\uC5D0 \uC2E4\uB824 \uAC00\uB294 \uBB3C\uACB0. \uD55C \uBC8C\uB9CC \uACC4\uC18D \uBC00\uBA74 \uBB3C\uC0B4\uC774 \uB2E4\uB978 \uACF3\uB07C\uB9AC \uBB34\uB2AC\uAC00 \uCC22\uC5B4\uC9C0\uBBC0\uB85C,
// \uBC18 \uC8FC\uAE30 \uC5B4\uAE0B\uB09C \uB450 \uBC8C\uC744 \uBC88\uAC08\uC544 \uC11E\uC5B4\uC694(\uD55C \uBC8C\uC774 \uBA40\uB9AC \uBC00\uB824\uB098\uAE30 \uC804\uC5D0 \uB2E4\uB978 \uBC8C\uB85C \uB118\uC5B4\uAC00\uC694).
float flowing(vec2 p, vec2 flow, float b0, float ph0, float ph1, float T) {
  return ripple(p - flow * (ph0 * T)) * b0 + ripple(p - flow * (ph1 * T) + vec2(17.3, 5.1)) * (1.0 - b0);
}
void main() {
  vec3 n = normalize(vN);
  float d = length(vWorld - cameraPosition);
  vec2 p = vWorld.xz;
  vec3 albedo = vColor;
  // \uD480\uBC2D: \uAC00\uAE4C\uC774\uC11C\uB294 \uD480\uACB0, \uC870\uAE08 \uBA40\uB9AC\uC11C\uB294 \uC5BC\uB8E9\uB35C\uB8E9\uD55C \uC794\uB514\uBC2D
  float near = 1.0 - smoothstep(20.0, 140.0, d);
  float mid = 1.0 - smoothstep(120.0, 2500.0, d);
  float grass = vnoise(p * 3.1) * 0.55 + vnoise(p * 0.8 + 7.0) * 0.45;
  albedo *= mix(1.0, 0.74 + 0.52 * grass, near * vInfo.z);
  albedo *= mix(1.0, 0.84 + 0.32 * vnoise(p * 0.07 + 3.1), mid * vInfo.z);
  // \uC232: \uB098\uBB34 \uC6B0\uB4EC\uC9C0\uAC00 \uBAA8\uC778 \uC6B8\uD241\uBD88\uD241\uD55C \uACB0. \uBA40\uC218\uB85D \uAD75\uC740 \uBB34\uB2AC\uB97C \uC368\uC11C \uBA3C \uC0B0\uB3C4 \uBE7C\uACE1\uD55C \uC232\uC73C\uB85C \uBCF4\uC5EC\uC694.
  float canopyNear = vnoise(p / 7.0) * 0.55 + vnoise(p / 23.0) * 0.45;
  float canopyFar = vnoise(p / 45.0) * 0.5 + vnoise(p / 130.0) * 0.5;
  float canopy = mix(canopyNear, canopyFar, smoothstep(800.0, 4000.0, d));
  float forestK = vInfo.y * (1.0 - smoothstep(6000.0, 16000.0, d));
  albedo *= mix(1.0, 0.5 + 0.85 * canopy, forestK);
  // \uC232 \uBC14\uB2E5\uC740 \uC6B0\uB4EC\uC9C0 \uADF8\uB298\uC774\uB77C \uC870\uAE08 \uC5B4\uB450\uC6CC\uC694.
  albedo *= 1.0 - 0.18 * vInfo.y;
  // \uBB3C\uAC00: \uBB3C\uB0AF\uC5D0\uC11C \uC7B0 \uB192\uC774(vInfo.x)\uC5D0 \uC794\uBB34\uB2AC\uB97C \uB354\uD574 \uBB3C\uAC00 \uC120\uC744 \uB4E4\uCB49\uB0A0\uCB49\uD558\uAC8C \uD558\uACE0,
  // \uBB3C\uACB0\uC774 \uCC9C\uCC9C\uD788 \uBC00\uB824\uC654\uB2E4 \uBE60\uC9C0\uAC8C \uD574\uC694. \uAC00\uAE4C\uC6B4 \uACF3\uB9CC \uADF8\uB798\uC694(\uBA40\uB9AC\uC11C\uB294 \uC5B4\uCC28\uD53C \uC548 \uBCF4\uC5EC\uC694).
  float nearK = 1.0 - smoothstep(200.0, 1500.0, d);
  float shoreN = vInfo.x + nearK * ((vnoise(p / 9.0) - 0.5) * 0.34 + (vnoise(p / 2.6 + 4.2) - 0.5) * 0.12
      + (vnoise(p * 1.4 + 1.7) - 0.5) * 0.035 + 0.022 * sin(uTime * 0.8 + vnoise(p / 7.0) * 6.28));
  // \uBAA8\uB798\uD1B1: \uBC14\uB78C\uC5D0 \uC0DD\uAE34 \uACB0\uACFC \uC5BC\uB8E9, \uAC00\uAE4C\uC774\uC11C\uB294 \uC794 \uC54C\uAC31\uC774 \uC5BC\uB8E9
  float sandK = (1.0 - vInfo.y) * (1.0 - vInfo.z) * (1.0 - smoothstep(300.0, 3000.0, d));
  albedo *= mix(1.0, 0.86 + 0.22 * vnoise(p * vec2(0.9, 0.35)) + 0.08 * vnoise(p * 0.05), sandK);
  float nearSand = sandK * (1.0 - smoothstep(10.0, 90.0, d));
  albedo *= mix(1.0, 0.88 + 0.2 * vnoise(p * 4.0 + 2.0) + 0.08 * vnoise(p * 0.45), nearSand);
  // \uBB3C\uC5D0\uC11C \uC870\uAE08 \uB5A8\uC5B4\uC9C4 \uBAA8\uB798\uC5D0\uB294 \uB9C8\uB978 \uD480\uD3EC\uAE30\uC640 \uBB3C\uC774 \uB0A8\uAE34 \uAC80\uC740 \uC904(\uBB3C\uB54C)\uC774 \uC788\uC5B4\uC694.
  float tuft = smoothstep(0.6, 0.74, vnoise(p / 3.2) * 0.7 + vnoise(p * 1.1) * 0.3) * smoothstep(0.32, 0.6, shoreN) * sandK;
  albedo = mix(albedo, albedo * vec3(0.74, 0.76, 0.56), tuft * 0.85);
  float drift = (1.0 - smoothstep(0.0, 0.035, abs(shoreN - 0.2))) * smoothstep(0.45, 0.7, vnoise(p * 0.7 + 8.0)) * sandK;
  albedo *= 1.0 - 0.22 * drift;
  // \uD759\uAE38: \uB2E4\uC838\uC9C4 \uD759\uC5D0 \uAC00\uAE4C\uC774\uC11C\uB294 \uBC14\uD034 \uC790\uAD6D \uB450 \uC904, \uAC00\uC6B4\uB370\uC640 \uAE38\uC136\uC5D0 \uD480\uC774 \uB098 \uC788\uC5B4\uC694. \uBB3C\uC5D0\uB294 \uCE60\uD558\uC9C0 \uC54A\uC544\uC694.
  vec2 ruv = (p - uRoadMin) / uRoadSize;
  if (uRoadOn > 0.5 && ruv.x > 0.0 && ruv.y > 0.0 && ruv.x < 1.0 && ruv.y < 1.0) {
    float rd = (1.0 - texture2D(uRoadMap, ruv).r) * uRoadReach;
    float raa = max(fwidth(rd), 0.05);
    float roadK = (1.0 - smoothstep(uRoadHalf - raa - 0.15, uRoadHalf + raa + 0.15, rd)) * smoothstep(0.05, 0.3, shoreN);
    float rNear = 1.0 - smoothstep(15.0, 90.0, d);
    vec3 dirt = uRoadColor * (0.88 + 0.24 * vnoise(p * 0.9)) * (0.92 + 0.16 * vnoise(p * 0.05));
    float rut = (1.0 - smoothstep(0.12, 0.32, abs(rd - 0.75))) * rNear;
    dirt *= 1.0 - 0.22 * rut;
    float rMid = (1.0 - smoothstep(0.16, 0.4, rd)) * rNear;
    float rRim = smoothstep(uRoadHalf - 0.55, uRoadHalf - 0.1, rd) * rNear * smoothstep(0.35, 0.65, vnoise(p * 1.7));
    dirt = mix(dirt, albedo * 0.95, max(rMid * 0.7, rRim * 0.6));
    albedo = mix(albedo, dirt, roadK);
  }
  vec3 c = albedo * lightAt(n);
  // \uBB3C\uAC00 \uC120\uC740 \uD654\uBA74 \uC810\uB9C8\uB2E4 \uB530\uC838\uC11C \uB610\uB837\uD574\uC694. \uBB3C\uAC00 \uBC14\uB85C \uC704 \uBAA8\uB798\uB294 \uC816\uC5B4\uC11C \uC5B4\uB450\uC6CC\uC694.
  float edge = max(fwidth(shoreN), 1e-4);
  float wet = 1.0 - smoothstep(-edge, edge, shoreN);
  float damp = 1.0 - smoothstep(0.0, 0.13, shoreN);
  c *= 1.0 - 0.36 * damp * (1.0 - wet);
  if (wet > 0.0) {
    // \uBB3C\uACB0\uC774 \uBB3C\uC0B4\uC744 \uB530\uB77C \uD558\uAD6C \uCABD\uC73C\uB85C \uD758\uB7EC\uAC00\uC694. \uBA40\uC218\uB85D \uC794\uC794\uD574 \uBCF4\uC5EC\uC694.
    float fade = 1.0 - smoothstep(150.0, 2500.0, d);
    const float T = 5.0;
    float ph0 = fract(uTime / T), ph1 = fract(uTime / T + 0.5);
    float b0 = 1.0 - abs(2.0 * ph0 - 1.0);
    // \uBC14\uB78C\uACB0: \uBB3C\uC0B4\uACFC \uC0C1\uAD00\uC5C6\uC774 \uCC9C\uCC9C\uD788 \uC77C\uB801\uC774\uB294 \uC794\uBB3C\uACB0(\uD750\uB984\uC774 \uB290\uB9B0 \uBB3C\uAC00\uB3C4 \uC0B4\uC544 \uBCF4\uC5EC\uC694)
    vec2 wind = uTime * vec2(0.03, -0.05);
    float e = 1.2;
    float h0 = flowing(p, vFlow, b0, ph0, ph1, T) + vnoise((p + wind) * 2.2) * 0.25;
    float hx = flowing(p + vec2(e, 0.0), vFlow, b0, ph0, ph1, T) + vnoise((p + vec2(e, 0.0) + wind) * 2.2) * 0.25;
    float hz = flowing(p + vec2(0.0, e), vFlow, b0, ph0, ph1, T) + vnoise((p + vec2(0.0, e) + wind) * 2.2) * 0.25;
    vec3 wn = normalize(vec3(-(hx - h0) * 1.15 * fade, 1.0, -(hz - h0) * 1.15 * fade));
    // \uBB3C\uC0B4 \uACB0: \uD750\uB974\uB294 \uCABD\uC73C\uB85C \uAE38\uAC8C \uB298\uC5B4\uB09C \uC5F7\uC740 \uC904\uBB34\uB2AC\uAC00 \uBB3C\uC0B4 \uBE60\uB974\uAE30\uB85C \uB5A0\uB0B4\uB824\uAC00\uC694.
    float speed = length(vFlow);
    vec2 fd = speed > 1e-3 ? vFlow / speed : vec2(1.0, 0.0);
    vec2 fs = vec2(-fd.y, fd.x);
    float along = dot(p, fd) - speed * uTime, across = dot(p, fs);
    float streak = vnoise(vec2(along / 7.0, across / 0.8)) * 0.6 + vnoise(vec2(along / 2.5, across / 0.35) + 3.7) * 0.4;
    float foam = smoothstep(0.66, 0.92, streak) * smoothstep(0.05, 0.4, speed) * (1.0 - smoothstep(60.0, 600.0, d));
    vec3 V = normalize(cameraPosition - vWorld);
    vec3 R = reflect(-V, wn);
    R.y = abs(R.y);
    float fres = 0.02 + 0.98 * pow(1.0 - max(dot(V, wn), 0.0), 5.0);
    vec3 sky = mix(uHorizon, uZenith, clamp(R.y * 1.7, 0.0, 1.0));
    vec3 deep = uWater * lightAt(vec3(0.0, 1.0, 0.0));
    vec3 glint = uSun * pow(max(dot(R, uSunDir), 0.0), 350.0) * 0.5;
    // \uBC24\uC5D0\uB294 \uB2EC\uC774 \uBB3C\uC5D0 \uBE44\uCCD0 \uAE38\uAC8C \uBC18\uC9DD\uC5EC\uC694.
    glint += uMoonLight * pow(max(dot(R, uMoonDir), 0.0), 300.0) * 0.6;
    vec3 surfaceC = mix(deep, sky, fres) + glint;
    surfaceC = mix(surfaceC, uAmb * RECIPROCAL_PI * 0.55 + uSun * RECIPROCAL_PI * 0.08, foam * 0.45);
    // \uC595\uC740 \uBB3C\uAC00\uB294 \uBB3C\uC774 \uB9D1\uC544\uC11C \uC816\uC740 \uBAA8\uB798 \uBC14\uB2E5\uC774 \uBE44\uCCD0\uC694. \uBE44\uC2A4\uB4EC\uD788 \uBCF4\uBA74 \uBB3C\uB0AF\uC774 \uD558\uB298\uC744 \uBE44\uCDB0 \uBC14\uB2E5\uC774 \uB35C \uBCF4\uC5EC\uC694.
    float shallow = smoothstep(0.0, 0.5, -shoreN);
    vec3 under = c * vec3(0.5, 0.56, 0.55);
    vec3 waterC = mix(under, surfaceC, max(mix(0.2, 1.0, shallow), fres));
    // \uBB3C\uAC00 \uC120\uC744 \uB530\uB77C \uBB3C\uACB0\uC774 \uB0A8\uAE30\uB294 \uC5F7\uC740 \uAC70\uD488 \uC904
    float lace = (1.0 - smoothstep(0.0, 0.05, -shoreN)) * smoothstep(0.35, 0.75, vnoise(p * 1.8 + vec2(uTime * 0.25, 0.0))) * nearK;
    waterC = mix(waterC, uAmb * RECIPROCAL_PI * 0.75 + uSun * RECIPROCAL_PI * 0.1, lace * 0.55);
    c = mix(c, waterC, wet);
  }
  gl_FragColor = vec4(aerial(c, d), 1.0);
  #include <tonemapping_fragment>
  #include <colorspace_fragment>
}`,DM=`
#include <common>
varying vec3 vColor;
varying vec3 vN;
varying vec3 vWorld;
void main() {
  vColor = color;
  vec4 lp = vec4(position, 1.0);
  vec3 n = normal;
#ifdef USE_INSTANCING
  lp = instanceMatrix * lp;
  n = mat3(instanceMatrix) * n;
#endif
#ifdef USE_INSTANCING_COLOR
  vColor *= instanceColor;
#endif
  vN = n;
  vec4 wp = modelMatrix * lp;
  vWorld = wp.xyz;
  gl_Position = projectionMatrix * viewMatrix * wp;
}`,NM=`
#include <common>
${_c}
varying vec3 vColor;
varying vec3 vN;
varying vec3 vWorld;
void main() {
  float d = length(vWorld - cameraPosition);
  vec3 c = vColor * lightAt(normalize(vN));
  gl_FragColor = vec4(aerial(c, d), 1.0);
  #include <tonemapping_fragment>
  #include <colorspace_fragment>
}`,Go=12,UM=`
#include <common>
attribute vec2 aMat;
varying vec3 vColor;
varying vec3 vN;
varying vec3 vWorld;
varying vec2 vMat;
void main() {
  vColor = color;
  vMat = aMat;
  vN = normalize(mat3(modelMatrix) * normal);
  vec4 wp = modelMatrix * vec4(position, 1.0);
  vWorld = wp.xyz;
  gl_Position = projectionMatrix * viewMatrix * wp;
}`,OM=`
#include <common>
${_c}
#define LAMPS ${Go}
uniform vec4 uLampPos[LAMPS]; // \uC790\uB9AC\uC640 \uB2FF\uB294 \uAC70\uB9AC(w\uAC00 0\uC774\uBA74 \uC5C6\uB294 \uB4F1)
uniform vec4 uLampCol[LAMPS]; // \uBE5B\uAE54\xB7\uC138\uAE30, w\uAC00 1\uC774\uBA74 \uACC4\uB2E8\uC2E4 \uC548 \uB4F1
uniform float uLampOn; // \uB4F1\uC774 \uCF1C\uC9C4 \uC815\uB3C4(\uD574\uAC00 \uC9C0\uBA74 1)
uniform float uGlow; // \uC544\uB798\uCE35 \uCC3D\uC5D0 \uBD88\uC774 \uCF1C\uC9C4 \uC815\uB3C4
varying vec3 vColor;
varying vec3 vN;
varying vec3 vWorld;
varying vec2 vMat;

vec3 lamps(vec3 n, bool inside) {
  vec3 sum = vec3(0.0);
  for (int i = 0; i < LAMPS; i++) {
    vec4 p = uLampPos[i];
    vec4 c = uLampCol[i];
    if (p.w <= 0.0 || (c.w > 0.5) != inside) continue;
    vec3 d = p.xyz - vWorld;
    float r = length(d);
    float fall = clamp(1.0 - r / p.w, 0.0, 1.0);
    sum += c.rgb * fall * fall * (0.2 + 0.8 * max(dot(n, d / max(r, 1e-3)), 0.0)) / (1.0 + r * r); // \uB4F1 \uBC14\uB85C \uC606\uC774 \uD558\uC597\uAC8C \uB118\uCE58\uC9C0 \uC54A\uAC8C \uBD80\uB4DC\uB7FD\uAC8C \uC904\uC5B4\uC694
  }
  return sum * uLampOn;
}

void main() {
  vec3 n = normalize(vN);
  float m = floor(vMat.x + 0.5);
  bool inside = vMat.y > 0.5;
  // \uBA74 \uC704 \uC88C\uD45C: \uBCBD\uC740 (\uAC00\uB85C, \uB192\uC774), \uBC14\uB2E5\xB7\uCC9C\uC7A5\uC740 (x, z)
  bool horiz = abs(n.y) > 0.6;
  vec2 uv = horiz ? vWorld.xz : vec2(abs(n.x) > 0.6 ? vWorld.z : vWorld.x, vWorld.y);
  vec3 base = vColor;
  vec3 V = normalize(vWorld - cameraPosition);
  float dist = length(vWorld - cameraPosition);
  // \uACC4\uB2E8\uC2E4 \uC548\uC740 \uCC3D\uC73C\uB85C \uB4DC\uB294 \uD558\uB298\uBE5B\uB9CC \uC870\uAE08 \uBC1B\uC544\uC694(\uD574\uB294 \uBC14\uB85C \uB4E4\uC9C0 \uC54A\uC544\uC694).
  vec3 light = inside ? uAmb * (0.15 + 0.05 * n.y) * RECIPROCAL_PI : lightAt(n);
  light += lamps(n, inside);
  vec3 col;
  if (m == 0.0) {
    // \uB178\uCD9C \uCF58\uD06C\uB9AC\uD2B8: \uAC70\uD478\uC9D1 \uD310 \uC774\uC74C\uB9E4(1.8 \xD7 0.9 m), \uD3FC\uD0C0\uC774 \uAD6C\uBA4D, \uC5BC\uB8E9
    vec2 f = fract(uv / vec2(1.8, 0.9));
    float e = min(min(f.x, 1.0 - f.x) * 1.8, min(f.y, 1.0 - f.y) * 0.9);
    float seam = 1.0 - 0.2 * (1.0 - smoothstep(0.004, 0.012, e));
    vec2 t = fract(uv / 0.45) * 0.45 - 0.225;
    float hole = horiz ? 1.0 : 1.0 - 0.45 * (1.0 - smoothstep(0.011, 0.017, length(t)));
    float mottle = 0.9 + 0.12 * vnoise(uv * 1.3) + 0.06 * vnoise(uv * 7.0) - 0.07 * vnoise(vec2(uv.x * 3.0, uv.y * 0.25));
    col = base * seam * hole * mottle * light;
  } else if (m == 1.0) {
    // \uB098\uBB34: \uD310\uB9C8\uB2E4 \uC0C9\uC774 \uC870\uAE08\uC529 \uB2E4\uB974\uACE0, \uAE38\uC774 \uBC29\uD5A5\uC73C\uB85C \uACB0\uC774 \uB098 \uC788\uC5B4\uC694.
    float a = horiz ? vWorld.x : uv.x;
    float along = horiz ? vWorld.z : uv.y;
    float board = hash12(vec2(floor(a / 0.12), floor(along / 2.4)));
    float grain = vnoise(vec2(a * 60.0, along * 1.4));
    col = base * (0.8 + 0.25 * board + 0.18 * (grain - 0.5)) * light;
  } else if (m == 3.0) {
    // \uC720\uB9AC: \uD558\uB298\uC774 \uBE44\uCE58\uACE0, \uC548\uCABD\uC5D0 \uBD88\uC774 \uCF1C\uC9C0\uBA74 \uB530\uB73B\uD558\uAC8C \uBCF4\uC5EC\uC694.
    vec3 R = reflect(V, n);
    vec3 sky = R.y > 0.0 ? mix(uHorizon, uZenith, clamp(R.y * 1.6, 0.0, 1.0)) : mix(uHorizon * 0.55, uAmb * 0.1, clamp(-R.y * 3.0, 0.0, 1.0)); // \uC544\uB798\uB85C\uB294 \uB545\uBE5B
    float fr = 0.06 + 0.94 * pow(1.0 - max(dot(-V, n), 0.0), 5.0);
    float lit = inside ? uLampOn : uGlow * step(0.4, hash12(floor(vec2(uv.x / 1.3, vWorld.y / 2.6)) + n.xz * 7.0));
    vec3 inner = base * uAmb * 0.12 + vec3(1.0, 0.66, 0.36) * 0.3 * lit * (0.6 + 0.4 * vnoise(uv * 1.3)); // \uB0AE\uC5D0\uB294 \uC5B4\uC2A4\uB984\uD55C \uC548\uCABD, \uBC24\uC5D0\uB294 \uBD88 \uCF1C\uC9C4 \uBC29(\uACE0\uB974\uC9C0 \uC54A\uAC8C)
    col = mix(inner, sky, clamp(0.18 + 0.82 * fr, 0.0, 1.0) * (1.0 - 0.6 * lit));
  } else if (m == 4.0) {
    col = base * (0.2 * light + vec3(2.6, 2.0, 1.3) * uLampOn);
  } else if (m == 6.0) {
    col = base * (0.93 + 0.07 * vnoise(uv * 23.0) + 0.05 * (hash12(floor(uv * 90.0)) - 0.5)) * light;
  } else if (m == 5.0) {
    col = base * (0.97 + 0.03 * vnoise(uv * 3.0)) * light;
  } else {
    col = base * light;
  }
  gl_FragColor = vec4(aerial(col, dist), 1.0);
  #include <tonemapping_fragment>
  #include <colorspace_fragment>
}`,zM=`
#include <common>
uniform float uTime;
attribute vec3 aCard; // x: \uC885\uB958(0 \uC794\uAC00\uC9C0, 1 \uC78E, 2 \uC194\uC78E, 3 \uBC84\uB4E4\uAC00\uC9C0), y: \uD310\uB9C8\uB2E4 \uC815\uD55C 0~1 \uAC12, z: \uD754\uB4E4\uB9BC \uC815\uB3C4
attribute vec4 aLeaf; // \uADF8\uB8E8\uB9C8\uB2E4: \uC78E \uC0C9(rgb), \uC78E\uC774 \uB2EC\uB9B0 \uC815\uB3C4(a). \uB098\uBB34 \uAC08\uB798\uC640 \uCCA0\uC5D0 \uB530\uB77C \uCE60\uD574\uC694.
varying vec4 vLeaf;
varying vec2 vUv;
varying vec3 vN;
varying vec3 vWorld;
varying vec3 vTint;
varying float vKind;
varying float vSeed;
void main() {
  vUv = uv;
  vKind = aCard.x;
  vSeed = aCard.y;
  vLeaf = aLeaf;
  vTint = vec3(1.0);
#ifdef USE_INSTANCING_COLOR
  vTint = instanceColor;
#endif
  vec4 lp = vec4(position, 1.0);
  vec3 n = normal;
#ifdef USE_INSTANCING
  lp = instanceMatrix * lp;
  n = mat3(instanceMatrix) * n;
#endif
  vec4 wp = modelMatrix * lp;
  // \uBC14\uB78C\uC5D0 \uC0B4\uB791\uC5EC\uC694.
  float ph = wp.x * 0.21 + wp.z * 0.17;
  wp.xz += vec2(sin(uTime * 1.3 + ph), cos(uTime * 1.1 + ph * 1.3)) * 0.05 * aCard.z;
  vN = n;
  vWorld = wp.xyz;
  gl_Position = projectionMatrix * viewMatrix * wp;
}`,FM=`
#include <common>
${_c}
uniform sampler2D uAtlas;
uniform vec3 uTwigColor;
varying vec4 vLeaf;
varying vec2 vUv;
varying vec3 vN;
varying vec3 vWorld;
varying vec3 vTint;
varying float vKind;
varying float vSeed;
void main() {
  // \uC78E\uC740 \uCCA0\uC5D0 \uB530\uB77C \uD310\uC9F8\uB85C \uB3CB\uAC70\uB098 \uB5A8\uC5B4\uC838\uC694.
  if (vKind > 0.5 && vKind < 1.5 && vSeed > vLeaf.a) discard;
  vec4 t = texture2D(uAtlas, vUv);
  // \uBA40\uC5B4\uC9C0\uBA74 \uAC00\uB294 \uAC00\uC9C0\uAC00 \uD750\uB9BF\uD558\uAC8C \uBB49\uAC1C\uC838\uC694. \uADF8\uB54C\uB294 \uD654\uBA74 \uC810\uB9C8\uB2E4 \uAE30\uC900\uC744 \uD769\uB728\uB824\uC11C, \uB36E\uC778 \uB9CC\uD07C\uB9CC \uC131\uAE00\uAC8C \uBCF4\uC774\uAC8C \uD574\uC694
  // (\uD55C \uB369\uC5B4\uB9AC\uB85C \uAF49 \uCC28\uAC70\uB098 \uD1B5\uC9F8\uB85C \uC0AC\uB77C\uC9C0\uC9C0 \uC54A\uC544\uC694).
  float dist = length(vWorld - cameraPosition);
  float thr = mix(0.45, 0.12 + 0.76 * hash12(gl_FragCoord.xy), smoothstep(15.0, 160.0, dist));
  if (t.a < thr) discard;
  // \uADF8\uB9BC\uC758 \uBE48 \uACF3(\uAC80\uC740\uC0C9)\uC774 \uC11E\uC5EC \uC5B4\uB450\uC6CC\uC9C4 \uC0C9\uC744 \uB418\uC0B4\uB824\uC694.
  t.rgb = min(t.rgb / max(t.a, 0.05), vec3(1.0));
  vec3 base = vKind < 0.5 ? uTwigColor : vLeaf.rgb;
  vec3 n = normalize(vN);
  float d = dist;
  // \uD574\uB97C \uB4F1\uC9C4 \uC78E\uC740 \uBE5B\uC774 \uBE44\uCCD0 \uC870\uAE08 \uBC1D\uC544\uC694.
  vec3 V = normalize(cameraPosition - vWorld);
  float through = pow(max(dot(-V, uSunDir), 0.0), 4.0) * 0.35;
  // \uC78E\uACFC \uC794\uAC00\uC9C0\uB294 \uB369\uC5B4\uB9AC\uB77C\uC11C \uD574\uB97C \uBE44\uC2A4\uB4EC\uD788 \uBC1B\uB294 \uCABD\uB3C4 \uBE5B\uC774 \uC2A4\uBA70\uC694(\uAC10\uC2F8\uB294 \uBE5B).
  float wrap = max(dot(n, uSunDir) * 0.6 + 0.4, 0.0);
  vec3 L = (uAmb * 0.85 + uSun * (wrap * 0.8 + through)) * RECIPROCAL_PI;
  vec3 c = base * t.rgb * vTint * L;
  gl_FragColor = vec4(aerial(c, d), 1.0);
  #include <tonemapping_fragment>
  #include <colorspace_fragment>
}`,BM=`
varying vec3 vDir;
void main() {
  vDir = position;
  vec4 p = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
  gl_Position = p.xyww; // \uAC00\uC7A5 \uBA3C \uACF3\uC5D0 \uADF8\uB824\uC694
}`,kM=`
#include <common>
${Np}
uniform vec3 uHorizon;
uniform vec3 uZenith;
uniform vec3 uSunDir;
uniform vec3 uSun;
uniform vec4 uCloud; // \uAD6C\uB984 \uB36E\uC778 \uBE44\uC728: x \uB0AE\uC740 \uAD6C\uB984, y \uC911\uAC04 \uAD6C\uB984, z \uB192\uC740 \uAD6C\uB984(\uC0C8\uD138\uAD6C\uB984), w \uC804\uCCB4
uniform vec2 uWind;  // \uBC14\uB78C\uC5D0 \uBC00\uB824\uAC04 \uAC70\uB9AC(m)
uniform vec3 uSunTrue;   // \uD574 \uBC29\uD5A5(\uC9C0\uD3C9\uC120 \uC544\uB798\uB3C4 \uADF8\uB300\uB85C)
uniform vec3 uSunDisc;   // \uD574 \uC6D0\uBC18\uC758 \uBC1D\uAE30\uC640 \uBE5B\uAE54(\uD574\uAC00 \uC9C0\uBA74 0)
uniform vec3 uMoonDir;
uniform vec3 uMoonLight; // \uB2EC \uC6D0\uBC18\uC758 \uBC1D\uAE30
uniform float uStars;    // \uBCC4\uC774 \uBCF4\uC774\uB294 \uC815\uB3C4(0 \uB0AE ~ 1 \uCE84\uCE84\uD55C \uBC24)
uniform float uLst;      // \uC9C0\uBC29 \uD56D\uC131\uC2DC(\uB77C\uB514\uC548): \uBCC4\uC774 \uB3C4\uB294 \uAC01
uniform float uLat;      // \uBC29\uC758 \uBD81\uC704(\uB77C\uB514\uC548)
uniform float uTime;
#define BRIGHT_N 34
uniform vec4 uBright[BRIGHT_N];    // \uBC1D\uC740 \uBCC4: \uCC9C\uAD6C \uC704 \uBC29\uD5A5(xyz), \uBC1D\uAE30(w)
uniform vec3 uBrightCol[BRIGHT_N]; // \uBC1D\uC740 \uBCC4\uC758 \uBE5B\uAE54
varying vec3 vDir;
vec3 hash33(vec3 p) {
  p = fract(p * vec3(0.1031, 0.1030, 0.0973));
  p += dot(p, p.yxz + 33.33);
  return fract((p.xxy + p.yxx) * p.zyx);
}
// \uD558\uB298\uC758 \uBC29\uD5A5\uC744 \uCC9C\uAD6C(\uBCC4\uC774 \uBD99\uC5B4 \uC788\uB294 \uAD6C) \uC88C\uD45C\uB85C \uBC14\uAFD4\uC694. \uCC9C\uAD6C \uBD81\uADF9\uC740 \uBD81\uCABD \uD558\uB298 \uACE0\uB3C4 = \uBD81\uC704 \uC790\uB9AC\uC5D0 \uC788\uC5B4\uC694.
vec3 toCelestial(vec3 d) {
  float sl = sin(uLat), cl = cos(uLat);
  float x = dot(d, vec3(0.0, cl, sl));   // \uB0A8\uCABD \uC790\uC624\uC120 \uCABD \uC801\uB3C4
  float y = -d.x;                        // \uC11C\uCABD(\uC2DC\uAC04\uAC01\uC774 \uB290\uB294 \uCABD)
  float z = dot(d, vec3(0.0, sl, -cl));  // \uCC9C\uAD6C \uBD81\uADF9 \uCABD
  // \uC801\uACBD = \uD56D\uC131\uC2DC - \uC2DC\uAC04\uAC01
  float cs = cos(uLst), sn = sin(uLst);
  return vec3(cs * x + sn * y, sn * x - cs * y, z);
}
// \uBCC4: \uCC9C\uAD6C\uB97C \uCE78\uC73C\uB85C \uB098\uB220 \uCE78\uB9C8\uB2E4 \uBCC4 \uD558\uB098\uB97C \uB458\uC9C0 \uC815\uD574\uC694(\uB9E8\uB208\uC5D0 \uBCF4\uC774\uB294 \uBCC4 \uC218\uCC9C \uAC1C\uCBE4). \uD654\uBA74 \uC810 \uD558\uB098 \uBC18 \uD06C\uAE30\uB85C \uADF8\uB824\uC694.
vec3 starField(vec3 c, float px) {
  const float K = 80.0;
  vec3 cell = floor(c * K);
  vec3 h = hash33(cell);
  vec3 h2 = hash33(cell + 17.31);
  vec3 col = vec3(0.0);
  // \uBCC4 \uC790\uB9AC\uAC00 \uC774 \uCE78\uC774 \uB36E\uB294 \uD558\uB298 \uC870\uAC01 \uC548\uC5D0 \uC788\uC744 \uB54C\uB9CC \uADF8\uB824\uC694(\uC870\uAC01 \uBC16\uC774\uBA74 \uBCC4\uC774 \uC798\uB824 \uAE08\uCC98\uB7FC \uBCF4\uC5EC\uC694).
  vec3 sp = normalize((cell + 0.3 + 0.4 * h) / K);
  if (h2.x < 0.06 && all(equal(floor(sp * K), cell))) {
    float ang = length(c - sp);
    float mag = pow(h2.y, 6.0);                    // \uC870\uAE08 \uBC1D\uC740 \uBCC4\uC740 \uB4DC\uBB3C\uC5B4\uC694(\uAC00\uC7A5 \uBC1D\uC740 \uBCC4\uB4E4\uC740 \uC2E4\uC81C \uC790\uB9AC\uC5D0 \uB530\uB85C \uADF8\uB824\uC694)
    float b = 0.025 + 0.32 * mag;
    b *= 0.8 + 0.2 * sin(uTime * (2.0 + 6.0 * h2.z) + h.x * 40.0); // \uBC18\uC9DD\uC784
    float size = px * (0.55 + 0.6 * mag);
    vec3 tint = mix(vec3(0.75, 0.85, 1.0), vec3(1.0, 0.85, 0.65), h2.z); // \uD478\uB978 \uBCC4 ~ \uC8FC\uD669 \uBCC4
    col = tint * b * smoothstep(size * 1.5, size * 0.1, ang);
  }
  // \uC2E4\uC81C \uC790\uB9AC\uC758 \uBC1D\uC740 \uBCC4(\uC624\uB9AC\uC628\uC790\uB9AC, \uBD81\uB450\uCE60\uC131, \uCE74\uC2DC\uC624\uD398\uC774\uC544, \uC2DC\uB9AC\uC6B0\uC2A4, \uC9C1\uB140\xB7\uACAC\uC6B0 \uB4F1)
  for (int i = 0; i < BRIGHT_N; i++) {
    float a = length(c - uBright[i].xyz);
    float bb = uBright[i].w;
    float sz = px * (0.7 + 0.35 * min(bb, 3.0));
    col += uBrightCol[i] * bb * (0.85 + 0.15 * sin(uTime * (3.0 + float(i) * 0.37) + float(i))) * smoothstep(sz * 1.6, sz * 0.2, a);
  }
  return col;
}
// \uC740\uD558\uC218: \uC740\uD558 \uC801\uB3C4\uB97C \uB530\uB77C \uD750\uB9BF\uD55C \uB760, \uAD81\uC218\uC790\uB9AC \uCABD(\uC740\uD558 \uC911\uC2EC)\uC774 \uB354 \uBC1D\uC544\uC694.
float milkyWay(vec3 c) {
  const vec3 GNP = vec3(-0.8677, -0.1981, 0.4560); // \uC740\uD558 \uBD81\uADF9(\uC801\uACBD 192.9\xB0, \uC801\uC704 27.1\xB0)
  const vec3 GC = vec3(-0.0550, -0.8734, -0.4839); // \uC740\uD558 \uC911\uC2EC(\uC801\uACBD 266.4\xB0, \uC801\uC704 -28.9\xB0)
  float g = dot(c, GNP);
  float band = exp(-g * g / 0.03);
  float n = vnoise(c.xy * 9.0 + 3.0) * 0.5 + vnoise(c.yz * 17.0 - 5.0) * 0.3 + vnoise(c.zx * 31.0) * 0.2;
  float rift = 1.0 - 0.6 * exp(-(g - 0.03) * (g - 0.03) / 0.0012) * smoothstep(0.2, 0.8, dot(c, GC) + 0.3);
  return band * (0.35 + 0.65 * n) * rift * (0.5 + 0.7 * max(dot(c, GC), 0.0));
}
float fbm5(vec2 p) {
  float a = 0.5, s = 0.0;
  for (int i = 0; i < 5; i++) { s += a * vnoise(p); p = p * 2.03 + vec2(13.7, 7.1); a *= 0.5; }
  return s / 0.96875;
}
// \uB192\uC774 h(m)\uC758 \uAD6C\uB984 \uD310 \uD558\uB098. \uB3CC\uB824\uC8FC\uB294 \uAC12: x \uADF8\uB298(0 \uBC1D\uC74C~1 \uC5B4\uB450\uC6C0), y \uC9D9\uAE30(0~1), z \uB5A8\uC5B4\uC9C4 \uAC70\uB9AC(m)
vec3 cloudLayer(vec3 d, float h, float cover, float scale, vec2 stretch, float seed) {
  if (cover < 0.005 || d.y < 0.012) return vec3(0.0);
  float dist = h / d.y;
  vec2 p = (d.xz * dist + uWind * (h / 1500.0)) / scale * stretch + seed;
  float n = fbm5(p);
  // \uB36E\uC778 \uBE44\uC728\uC774 cover\uCBE4 \uB418\uAC8C \uBB38\uD131\uC744 \uC815\uD574\uC694(\uC7A1\uC74C \uAC12\uC740 0.5 \uB458\uB808\uC5D0 \uBAB0\uB824 \uC788\uC5B4\uC694).
  float th = mix(0.7, 0.3, cover);
  float dens = smoothstep(th, th + 0.1 + 0.12 * cover, n);
  // \uD574 \uCABD\uC73C\uB85C \uC870\uAE08 \uC62E\uAE34 \uACF3\uC774 \uC9D9\uC73C\uBA74 \uD574\uB97C \uB4F1\uC9C4 \uADF8\uB298\uC9C4 \uCABD\uC774\uC5D0\uC694.
  float n2 = fbm5(p + normalize(uSunDir.xz + 1e-4) * 0.3);
  float shade = smoothstep(th - 0.05, th + 0.3, n2);
  return vec3(shade, dens, dist);
}
void main() {
  vec3 d = normalize(vDir);
  float up = clamp(d.y, 0.0, 1.0);
  vec3 c = mix(uHorizon, uZenith, pow(up, 0.5));
  // \uD574 \uB458\uB808\uAC00 \uC870\uAE08 \uBC1D\uC544\uC694.
  float toward = max(dot(d, uSunDir), 0.0);
  c += uSun * 0.012 * pow(toward, 6.0);
  // \uBCC4\uACFC \uC740\uD558\uC218(\uBC24). \uB2EC \uC6D0\uBC18 \uB4A4\uC758 \uBCC4\uC740 \uAC00\uB824\uC694.
  float moonCos = dot(d, uMoonDir);
  if (uStars > 0.01 && d.y > -0.02) {
    vec3 cel = toCelestial(d);
    float px = max(length(fwidth(d)), 1e-5);
    float hide = smoothstep(0.99988, 0.99992, moonCos); // \uB2EC \uC6D0\uBC18 \uC548
    c += (starField(cel, px) + vec3(0.55, 0.6, 0.75) * 0.025 * milkyWay(cel)) * uStars * (1.0 - hide) * smoothstep(-0.02, 0.08, d.y);
  }
  // \uD574 \uC6D0\uBC18. \uC2E4\uC81C \uC2DC\uC9C0\uB984(0.53\xB0)\uC73C\uB85C\uB294 \uD654\uBA74\uC5D0\uC11C \uC810\uCC98\uB7FC \uC791\uC544\uC11C, \uD574\uC640 \uB2EC\uC740 2\uBC30\uCBE4 \uD06C\uAC8C \uADF8\uB824\uC694. \uD574\uAC00 \uC9C0\uD3C9\uC120 \uC544\uB798\uBA74 \uADF8\uB9AC\uC9C0 \uC54A\uC544\uC694.
  float sunCos = dot(d, uSunTrue);
  c += uSunDisc * smoothstep(0.999955, 0.999968, sunCos);
  // \uB2EC \uC6D0\uBC18(\uC2E4\uC81C \uC2DC\uC9C0\uB984 0.52\xB0\uC758 \uC57D 2.2\uBC30\uB85C \uADF8\uB824\uC694): \uD574\uAC00 \uBE44\uCD94\uB294 \uCABD\uB9CC \uBC1D\uC544\uC11C \uB0A0\uC9DC\uC5D0 \uB9DE\uAC8C \uCC28\uACE0 \uC774\uC9C0\uB7EC\uC838\uC694.
  // \uC5B4\uB450\uC6B4 \uCABD\uC740 \uC9C0\uAD6C\uC5D0\uC11C \uB418\uBE44\uCE5C \uBE5B\uC73C\uB85C \uC544\uC8FC \uD76C\uBBF8\uD574\uC694.
  const float MOON_R = 0.0105;
  if (moonCos > 0.9999 && dot(uMoonLight, vec3(1.0)) > 0.0) {
    vec3 t = d - uMoonDir * moonCos;
    float rr = length(t) / MOON_R;
    if (rr < 1.0) {
      vec3 n = t / MOON_R - uMoonDir * sqrt(1.0 - rr * rr);
      float lit = smoothstep(-0.04, 0.08, dot(n, uSunTrue));
      vec3 ax = normalize(cross(uMoonDir, vec3(0.0, 1.0, 0.0)));
      vec3 ay = cross(ax, uMoonDir);
      vec2 q = vec2(dot(n, ax), dot(n, ay));
      float maria = vnoise(q * 2.6 + 5.0) * 0.65 + vnoise(q * 6.0 + 1.3) * 0.35;
      vec3 face = vec3(0.96, 0.93, 0.86) * (1.0 - 0.32 * smoothstep(0.45, 0.68, maria)) * (0.82 + 0.18 * sqrt(1.0 - rr * rr));
      float edge = smoothstep(1.0, 0.9, rr);
      c += face * uMoonLight * (lit + 0.015) * edge;
    }
  }
  // \uB2EC\uBB34\uB9AC\uCC98\uB7FC \uB2EC \uB458\uB808\uAC00 \uC870\uAE08 \uBC1D\uC544\uC694.
  c += uMoonLight * 0.006 * pow(max(moonCos, 0.0), 2500.0);
  // \uAD6C\uB984: \uB192\uC740 \uC0C8\uD138\uAD6C\uB984 \u2192 \uC911\uAC04 \uAD6C\uB984 \u2192 \uB0AE\uC740 \uBB49\uAC8C\uAD6C\uB984 \uCC28\uB840\uB85C \uB36E\uC5B4\uC694. \uC2E4\uC81C \uB0A0\uC528\uC758 \uAD6C\uB984 \uC591\uC744 \uB530\uB77C\uC694.
  if (uCloud.w > 0.005 && d.y > 0.0) {
    float lum = dot(uHorizon, vec3(0.3, 0.59, 0.11));
    vec3 lit = vec3(lum) * 1.3 + uSun * 0.04; // \uD574\uB97C \uBC1B\uC740 \uCABD: \uD558\uB298\uBCF4\uB2E4 \uBC1D\uC740 \uD770\uC0C9(\uD574 \uC9C8 \uB158\uC5D0\uB294 \uD574 \uBE5B\uAE54)
    vec3 dark = vec3(lum) * mix(0.92, 0.5, uCloud.w); // \uADF8\uB298\uC9C4 \uC544\uB7AB\uBA74: \uB9CE\uC774 \uB36E\uC77C\uC218\uB85D \uC5B4\uB450\uC6B4 \uC7BF\uBE5B
    vec3 silver = uSun * 0.03 * pow(toward, 10.0); // \uD574 \uAC00\uAE4C\uC774 \uAD6C\uB984 \uAC00\uC7A5\uC790\uB9AC\uAC00 \uBC1D\uAC8C \uBE5B\uB098\uC694
    vec3 hi = cloudLayer(d, 9000.0, uCloud.z, 7000.0, vec2(0.3, 2.6), 71.0);
    vec3 mi = cloudLayer(d, 4200.0, uCloud.y, 3200.0, vec2(1.0, 1.4), 31.0);
    vec3 lo = cloudLayer(d, 1600.0, uCloud.x, 2200.0, vec2(1.0), 0.0);
    // \uBA40\uB9AC \uC788\uB294 \uAD6C\uB984\uC740 \uC9C0\uD3C9\uC120 \uCABD\uC73C\uB85C \uD750\uB824\uC838\uC694.
    float fh = exp(-hi.z / 60000.0), fm = exp(-mi.z / 45000.0), fl = exp(-lo.z / 30000.0);
    c = mix(c, mix(lit, uHorizon, 1.0 - fh) * 1.02, hi.y * 0.55 * fh);
    c = mix(c, mix(mix(lit, dark, mi.x * 0.7) + silver * (1.0 - mi.y), uHorizon, 1.0 - fm), mi.y * 0.9 * fm);
    c = mix(c, mix(mix(lit, dark, lo.x * 0.85) + silver * (1.0 - lo.y), uHorizon, 1.0 - fl), lo.y * fl);
  }
  gl_FragColor = vec4(c, 1.0);
  #include <tonemapping_fragment>
  #include <colorspace_fragment>
}`;function Up(i){let e={uSunDir:{value:new D(0,1,0)},uSun:{value:new Pe},uAmb:{value:new Pe},uHorizon:{value:new Pe},uZenith:{value:new Pe},uHazeDist:{value:i},uTime:{value:0},uMoonDir:{value:new D(0,-1,0)},uMoonLight:{value:new Pe(0,0,0)}},t=(p,v,m={},x={})=>new vt({uniforms:{...e,...m},vertexShader:p,fragmentShader:v,...x}),n=new Dn(new Uint8Array([0]),1,1,rs);n.needsUpdate=!0;let s=t(IM,LM,{uWater:{value:new Pe(5003872)},uRoadMap:{value:n},uRoadMin:{value:new Fe},uRoadSize:{value:new Fe(1,1)},uRoadOn:{value:0},uRoadReach:{value:3},uRoadHalf:{value:2},uRoadColor:{value:new Pe("#8d7859")}},{vertexColors:!0}),r=t(DM,NM,{},{vertexColors:!0}),o=t(UM,OM,{uLampPos:{value:Array.from({length:Go},()=>new gt)},uLampCol:{value:Array.from({length:Go},()=>new gt)},uLampOn:{value:0},uGlow:{value:0}},{vertexColors:!0}),a=t(zM,FM,{uAtlas:{value:null},uTwigColor:{value:new Pe}},{side:an}),l=t(BM,kM,{uCloud:{value:new gt},uWind:{value:new Fe},uSunTrue:{value:new D(0,1,0)},uSunDisc:{value:new Pe(0,0,0)},uStars:{value:0},uLst:{value:0},uLat:{value:en.lat*Math.PI/180},uBright:{value:qu.map(([,p,v,m])=>{let x=p*Math.PI/180,y=v*Math.PI/180;return new gt(Math.cos(y)*Math.cos(x),Math.cos(y)*Math.sin(x),Math.sin(y),.05*1.8**(5.5-m))})},uBrightCol:{value:qu.map(([,,,,p])=>new Pe().setRGB(.75,.85,1).lerp(new Pe().setRGB(1,.72,.5),p))}},{depthWrite:!1,side:1}),c=new Pe(.55,.68,.95),u=-1e9,h=null,f=new D;function d(p,v){let m=p.sun,x=p.time?.now?p.time.now():new Date,y=l.uniforms;y.uSunTrue.value.copy(m.dir).normalize();let M=Math.asin(Math.max(-1,Math.min(1,y.uSunTrue.value.y)))*180/Math.PI,S=Math.min(1,Math.max(0,(M+.6)/1.2));y.uSunDisc.value.copy(m.color).multiplyScalar(40*S);let b=Math.min(1,Math.max(0,(-4-M)/10));o.uniforms.uLampOn.value=Math.min(1,Math.max(0,(3-M)/5)),o.uniforms.uGlow.value=Math.min(1,Math.max(0,(1-M)/6));let w=x.getTime();Math.abs(w-u)>5e3&&(u=w,h=Dp(x),f.set(...nc(h.azimuth,h.elevation)));let g=Math.min(1,Math.max(0,(h.elevation+.5)/1.5));y.uStars.value=b*b*(1-.45*h.illuminated*g),y.uLst.value=Xu(x)*Math.PI/180,e.uMoonDir.value.copy(f);let _=p.scene.background,P=_&&_.isColor?.2126*_.r+.7152*_.g+.0722*_.b:.5,T=g*(b>0?1.1*b+P*.6*(1-b):P*.6);e.uMoonLight.value.setRGB(1,.97,.9).multiplyScalar(T),e.uSunDir.value.copy(m.dir),e.uSunDir.value.y<.02&&(e.uSunDir.value.y=.02),e.uSunDir.value.normalize(),e.uSun.value.copy(m.color).multiplyScalar(m.illuminance);let E=p.scene.background;E&&E.isColor&&(e.uHorizon.value.copy(E),e.uZenith.value.copy(E).multiply(c),e.uAmb.value.copy(E).multiplyScalar(3)),e.uTime.value=(e.uTime.value+v)%3600;let C=p.weather;if(C){l.uniforms.uCloud.value.set(C.low,C.mid,C.high,C.cover);let U=(C.windDir+180)*Math.PI/180,N=Math.min(25,Math.max(2,C.windSpeed*2.5)),F=l.uniforms.uWind.value;F.x=(F.x-Math.sin(U)*N*v)%2e5,F.y=(F.y+Math.cos(U)*N*v)%2e5}}return{terrain:s,bark:r,card:a,sky:l,facade:o,uniforms:e,update:d}}function Op(i,e,t={x:0,z:0}){let n=i.roads;if(!n)return[];let s=([o,a])=>{let l=ls(e,o,a);return[l.x-t.x,l.z-t.z]},r=n.paths.map(([o,a,l])=>{let c=l.map(s);return a&&c.push(c[0]),{name:o,pts:c}});for(let[o,a,l,c]of n.circles??[]){let[u,h]=s([a,l]),f=Math.max(24,Math.ceil(2*Math.PI*c/8)),d=[];for(let p=0;p<=f;p++){let v=p/f*Math.PI*2;d.push([u+Math.cos(v)*c,h+Math.sin(v)*c])}r.push({name:o,pts:d})}return r}function zp(i,e,t=2){if(!i.length)return null;let n=e/2+1,s=1/0,r=1/0,o=-1/0,a=-1/0;for(let{pts:d}of i)for(let[p,v]of d)s=Math.min(s,p),o=Math.max(o,p),r=Math.min(r,v),a=Math.max(a,v);s-=n+t,r-=n+t,o+=n+t,a+=n+t;let l=Math.ceil((o-s)/t)+1,c=Math.ceil((a-r)/t)+1,u=new Float32Array(l*c).fill(n);for(let{pts:d}of i)for(let p=1;p<d.length;p++){let[v,m]=d[p-1],[x,y]=d[p],M=x-v,S=y-m,b=M*M+S*S||1,w=Math.max(0,Math.floor((Math.min(v,x)-n-s)/t)),g=Math.min(l-1,Math.ceil((Math.max(v,x)+n-s)/t)),_=Math.max(0,Math.floor((Math.min(m,y)-n-r)/t)),P=Math.min(c-1,Math.ceil((Math.max(m,y)+n-r)/t));for(let T=_;T<=P;T++){let E=r+T*t;for(let C=w;C<=g;C++){let U=s+C*t,N=Math.max(0,Math.min(1,((U-v)*M+(E-m)*S)/b)),F=Math.hypot(U-v-M*N,E-m-S*N),G=T*l+C;F<u[G]&&(u[G]=F)}}}let h=new Uint8Array(l*c);for(let d=0;d<h.length;d++)h[d]=Math.round(255*(1-u[d]/n));let f=new Dn(h,l,c,rs,cn);return f.wrapS=f.wrapT=Yn,f.magFilter=Nt,f.minFilter=oi,f.generateMipmaps=!0,f.needsUpdate=!0,{texture:f,min:new Fe(s-t/2,r-t/2),size:new Fe(l*t,c*t),reach:n,half:e/2}}function Yu(){let i=[],e=[],t=[],n=new Pe;return{add:(o,a,l,c=0,u=0)=>{let h=(o.index?o.toNonIndexed():o).applyMatrix4(a),f=h.getAttribute("position").array,d=h.getAttribute("normal").array;n.set(l);let p=1+c*(Math.sin(u*12.9898)*43758.5453%1);for(let v=0;v<f.length;v+=3)i.push(f[v],f[v+1],f[v+2]),e.push(d[v],d[v+1],d[v+2]),t.push(n.r*p,n.g*p,n.b*p)},build:()=>{let o=new Rt;return o.setAttribute("position",new Vt(new Float32Array(i),3)),o.setAttribute("normal",new Vt(new Float32Array(e),3)),o.setAttribute("color",new Vt(new Float32Array(t),3)),o.computeBoundingSphere(),o}}}var Zu=new D(0,1,0);function GM(i,e,t,n){let{xs:s,zs:r,index:o,y:a,depth:l}=i,c=[];for(let u=0;u<o.length;u+=3){let h=o[u],f=o[u+1],d=o[u+2],p=Math.min(s[h],s[f],s[d]),v=Math.max(s[h],s[f],s[d]),m=Math.min(r[h],r[f],r[d]),x=Math.max(r[h],r[f],r[d]);v<e-n||p>e+n||x<t-n||m>t+n||c.push(h,f,d)}return(u,h)=>{for(let f=0;f<c.length;f+=3){let d=c[f],p=c[f+1],v=c[f+2],m=s[d],x=r[d],y=(r[p]-r[v])*(m-s[v])+(s[v]-s[p])*(x-r[v]),M=((r[p]-r[v])*(u-s[v])+(s[v]-s[p])*(h-r[v]))/y,S=((r[v]-x)*(u-s[v])+(m-s[v])*(h-r[v]))/y,b=1-M-S;if(!(M<-1e-6||S<-1e-6||b<-1e-6))return{y:M*a(d)+S*a(p)+b*a(v),depth:M*l(d)+S*l(p)+b*l(v)}}return null}}var Hi=(i,e,t,n=new xt,s=new D(1,1,1))=>new tt().compose(new D(i,e,t),n,s);function VM(i,e,t){let s=[];for(let h=0;h<=18;h++){let f=h/18*2-1,d=Math.abs(f),p=e/2*(1-.42*d**3),v=p*.72*(1-.35*d**4),m=.28*Math.max(0,(d-.55)/.45)**2,x=t+.3*d*d,y=f*i/2;s.push([[y,x,-p],[y,m+.1,-v],[y,m+.1,v],[y,x,p]])}let r=[],o=(h,f,d,p)=>r.push(h,f,d,h,d,p);for(let h=0;h<18;h++){let f=s[h],d=s[h+1];for(let p=0;p<3;p++)o(f[p],d[p],d[p+1],f[p+1])}o(s[0][0],s[0][1],s[0][2],s[0][3]);let a=s[18];o(a[3],a[2],a[1],a[0]);let l=[];for(let h=0;h<r.length;h+=3)l.push(r[h+2],r[h+1],r[h]);let c=r.concat(l),u=new Rt;return u.setAttribute("position",new Vt(new Float32Array(c.flat()),3)),u.computeVertexNormals(),{geometry:u,sec:s}}function Fp(i,{model:e,groundY:t,siteH:n,shading:s,mesh:r}){let o=i.layout.OUTSIDE.pier;if(!o)return null;let a=e.shift||{x:0,z:0},l=ls(en,o.at[0],o.at[1]),c=l.x-a.x,u=l.z-a.z,h=r?GM(r,c,u,900):null,f=h?(L,A)=>(h(L,A)?.depth??1)<0:(L,A)=>e.sample(L,A).water>.5,d=f(c,u),p=null;for(let L=0;L<72;L++){let A=L/72*Math.PI*2,J=Math.sin(A),ye=-Math.cos(A);for(let he=1;he<400;he+=1)if(f(c+J*he,u+ye*he)!==d){(!p||he<p.s)&&(p={s:he,ux:J,uz:ye});break}}if(!p)return null;let v=p.s-1;for(;v<p.s&&f(c+p.ux*v,u+p.uz*v)===d;)v+=.1;let m=c+p.ux*v,x=u+p.uz*v,y=d?-p.ux:p.ux,M=d?-p.uz:p.uz,S=m,b=x,w=cs(Math.hypot(S,b)),g=L=>t+(L-n)-w,_=(L,A)=>h?.(L,A)?.y??g(e.sample(L,A).surface),P=_(S+y*1.5,b+M*1.5),T=o.landward,E=S-y*T,C=b-M*T,U=Math.max(P+o.deck,_(E,C)+.12),N=Math.atan2(y,M)-Math.PI/2,F=new xt().setFromAxisAngle(Zu,N),G=(L,A)=>[y*L-M*A,M*L+y*A],O=(L,A)=>{let[J,ye]=G(L,A),he=E+J,Se=C+ye;return _(he,Se)-(f(he,Se)?2.5:0)},K=Yu(),I=o.width,B=o.length,j=new zn(o.postR,o.postR*1.1,1,8),ie=[];for(let L=.4;L<=B+.01;L+=o.postEvery)ie.push(L);B-ie[ie.length-1]>.5&&ie.push(B-.15),ie.forEach((L,A)=>{for(let he of[-I/2+.08,I/2-.08]){let Se=O(L,he)-.3,Re=U+(A===ie.length-1?.55:-.05),[z,te]=G(L,he);K.add(j,Hi(z,(Se+Re)/2,te,new xt,new D(1,Re-Se,1)),"#4d4033",.12,L*7+he)}let[J,ye]=G(L,0);K.add(new _t(.14,.16,I),Hi(J,U-.2,ye,F),"#54463a",.1,L)});for(let L of[-I/2+.25,I/2-.25]){let[A,J]=G(B/2,L);K.add(new _t(B,.16,.1),Hi(A,U-.1,J,F),"#5a4b3d",.08,L)}let $=new _t(.22,.05,I);for(let L=.12,A=0;L<B;L+=.245,A++){let[J,ye]=G(L,0);K.add($,Hi(J,U-.025,ye,F),"#8b7860",.16,A+.5)}let Q=new $e;Q.name="outside-pier";let ue=new Ye(K.build(),s.bark);ue.position.set(E,0,C),ue.userData.static=!0,Q.add(ue);let k=o.boat,H=o.boatSide,W=B-k.length/2-1.2,ee=H*(I/2+k.beam/2+.25),Z=Yu(),q=VM(k.length,k.beam,k.depth),fe=k.draft,le=F.clone(),ce=Hi(0,-fe,0,le);Z.add(q.geometry,ce,"#5f4c39",0,0);for(let L=0;L<q.sec.length-1;L++)for(let A of[0,3]){let J=new D(...q.sec[L][A]),ye=new D(...q.sec[L+1][A]),he=J.clone().add(ye).multiplyScalar(.5),Se=J.distanceTo(ye),Re=ye.clone().sub(J).normalize(),z=new xt().setFromUnitVectors(new D(1,0,0),Re);Z.add(new _t(Se+.02,.05,.07),new tt().multiplyMatrices(ce,Hi(he.x,he.y+.02,he.z,z)),"#6e5944",0,L)}for(let L of[-.55,0,.5]){let A=Math.abs(L),J=k.beam/2*(1-.42*A**3);Z.add(new _t(.24,.05,J*2-.06),new tt().multiplyMatrices(ce,Hi(L*k.length/2,k.depth-.14+.3*A*A,0)),"#7a6650",0,L)}let pe=new xt().setFromUnitVectors(Zu,new D(1,.06,.12).normalize());Z.add(new zn(.03,.035,k.length*.62,6),new tt().multiplyMatrices(ce,Hi(0,k.depth*.55,-k.beam*.12,pe)),"#6a5a45",0,0);let we=new Ye(Z.build(),s.bark),[_e,be]=G(W,ee),Xe=_(E+_e,C+be);we.position.set(E+_e,Xe,C+be),Q.add(we);let de=Yu(),[Me,Ue]=G(ie[ie.length-1],H*(I/2-.08)),ke=new D(E+Me,U+.5,C+Ue),Y=new D(k.length/2-.3,k.depth+.25-fe,0).applyQuaternion(le),Qe=new D(E+_e,Xe,C+be).add(Y),ze=ke.distanceTo(Qe),xe=new xt().setFromUnitVectors(Zu,ke.clone().sub(Qe).normalize()),se=ke.clone().add(Qe).multiplyScalar(.5);de.add(new zn(.018,.018,ze,5),Hi(se.x,se.y,se.z,xe),"#8a7b5e",0,0);let De=new Ye(de.build(),s.bark);Q.add(De);let Ee=0;function Ne(L){Ee+=L;let A=Math.sin(Ee*1.3)*.025+Math.sin(Ee*.47+1)*.015;we.position.y=Xe+A}return{object3d:Q,update:Ne,info:{rootX:E,rootZ:C,dx:y,dz:M,deckTop:U,waterY:P,shoreFromMark:d?-v:v}}}var zt={concrete:0,wood:1,metal:2,glass:3,lamp:4,plaster:5,floor:6},Ft=(i,e,t=!1)=>({m:i,inside:t,color:new Pe(e)});function Pr(){let i=[],e=[],t=[],n=[],s=new tt,r=new xt,o=new D(1,1,1),a=new D(0,0,1);function l(d,p){let v=d.index?d.toNonIndexed():d,m=v.attributes.position.array,x=v.attributes.normal.array;for(let y=0;y<m.length;y+=9){let M=typeof p=="function"?p(x[y],x[y+1],x[y+2]):p;for(let S=0;S<9;S+=3)i.push(m[y+S],m[y+S+1],m[y+S+2]),e.push(x[y+S],x[y+S+1],x[y+S+2]),t.push(M.color.r,M.color.g,M.color.b),n.push(M.m,M.inside?1:0)}v!==d&&v.dispose(),d.dispose()}function c(d,p,v,m,x,y,M){let S=Math.abs(p-d),b=Math.abs(m-v),w=Math.abs(y-x);if(S<1e-4||b<1e-4||w<1e-4)return;let g=new _t(S,b,w);g.translate((d+p)/2,(v+m)/2,(x+y)/2),l(g,M)}function u(d,p,v,m,x){let y=new D().subVectors(p,d),M=y.length();if(M<1e-4)return;let S=new _t(v,m,M);r.setFromUnitVectors(a,y.normalize()),S.applyMatrix4(s.compose(new D().addVectors(d,p).multiplyScalar(.5),r,o)),l(S,x)}function h(d,p,v,m,x,y,M,S,b,w){let g=new Set([y,M]);for(let E of b)E.y0>y&&E.y0<M&&g.add(E.y0),E.y1>y&&E.y1<M&&g.add(E.y1);let _=[...g].sort((E,C)=>E-C),P=Math.min(p,p-v*S),T=Math.max(p,p-v*S);for(let E=0;E<_.length-1;E++){let C=_[E],U=_[E+1],N=b.filter(O=>O.y0<=C+1e-6&&O.y1>=U-1e-6).map(O=>[Math.max(m,O.a0),Math.min(x,O.a1)]).filter(([O,K])=>K>O).sort((O,K)=>O[0]-K[0]),F=m,G=(O,K)=>{K-O<1e-4||(d==="x"?c(O,K,C,U,P,T,w):c(P,T,C,U,O,K,w))};for(let[O,K]of N)G(F,O),F=Math.max(F,K);G(F,x)}}function f(){let d=new Rt;return d.setAttribute("position",new ot(i,3)),d.setAttribute("normal",new ot(e,3)),d.setAttribute("color",new ot(t,3)),d.setAttribute("aMat",new ot(n,2)),d.computeBoundingSphere(),d}return{box:c,bar:u,wall:h,build:f,get count(){return i.length/3}}}var HM=9342087,WM=15000026,XM=12170410,qM=10116917,Bp=2763822,kp=[1.5,1.15,.75];function Gp(i,{material:e,terrainAt:t}){let n=i.layout.BUILDING,s=n.core,r=[0,n.second,n.ground],a=(r[0]-r[1])/(2*s.risers),l=(s.risers-1)*s.tread,c=s.x0+s.wall,u=s.x1-s.wall,h=(c+u)/2,f=h-s.midWall/2,d=h+s.midWall/2,p=s.z1,v=p-s.landing,m=v-l,x=m-s.rest,y=x-s.wall,M=n.roofTop+n.parapet,S=2.6,b=n.ground-1.2,w=s.exit,g=Ft(zt.concrete,HM),_=Ft(zt.plaster,WM,!0),P=Ft(zt.floor,XM,!0),T=Ft(zt.wood,qM,!0),E=Ft(zt.metal,Bp,!0),C=Ft(zt.lamp,16773850,!0),U=(de,Me)=>Me>.5?P:_,N=de=>(Me,Ue,ke)=>Me*de[0]+ke*de[1]>.5?g:_,F=Pr(),G=[],O=[],K=de=>({y0:de+.9,y1:de+2.1}),B=[(r[0]+r[1])/2,(r[1]+r[2])/2].map(de=>({a0:.5,a1:s.x1-.5,...K(de)})),j=[{a0:w.z0,a1:w.z1,y0:n.ground,y1:n.ground+w.h}];for(let[de,Me,Ue]of[[b,S,null],[S,M,g]])F.wall("z",s.x0,-1,y,p,de,Me,s.wall,[],Ue??N([-1,0])),F.wall("x",y,-1,s.x0,s.x1,de,Me,s.wall,Me<=S?B:[],Ue??N([0,-1])),F.wall("z",s.x1,1,y,p,de,Me,s.wall,Me<=S?j:[],Ue??N([1,0]));F.box(c,u,S,n.roofTop,x,p,(de,Me)=>Me<-.5?_:g);let ie=i.layout.DOORS.find(de=>de.id==="exit"),$=(i.layout.DOOR_SPEC?.jamb??.05)+.03;F.wall("x",p-.02,-1,c,u,n.ground,S,.02,ie?[{a0:ie.a0-$,a1:ie.a1+$,y0:r[0]-.01,y1:r[0]+ie.head+$}]:[],_),F.box(f,d,n.ground,S,m,v,_);let Q=(de,Me,Ue,ke,Y)=>({x0:de,x1:Me,z0:Ue,z1:ke,y:Y});for(let de=0;de<r.length;de++){let Me=r[de],Ue=de===r.length-1;if(Ue?(F.box(c,s.x1,Me-.3,Me,x,p,U),G.push(Q(c,u,v,p,Me),Q(u-.01,s.x1,w.z0,w.z1,Me))):(F.box(c,u,Me-n.slab,Me,v,p,U),G.push(Q(c,u,v,p,Me))),Ue)break;let ke=r[de+1],Y=(Me+ke)/2;for(let xe=1;xe<s.risers;xe++){let se=Me-a*xe;F.box(d,u,se-a-.06,se,v-s.tread*xe,v-s.tread*(xe-1),U)}F.bar(new D((d+u)/2,Me-.2,v),new D((d+u)/2,Y-.2,m),u-d,.2,_),G.push({x0:d,x1:u,z0:m,z1:v,h:(xe,se)=>Me-(Me-Y)*(v-se)/l}),F.box(c,u,Y-n.slab,Y,x,m,U),G.push(Q(c,u,x,m,Y));for(let xe=1;xe<s.risers;xe++){let se=Y-a*xe;F.box(c,f,se-a-.06,se,m+s.tread*(xe-1),m+s.tread*xe,U)}F.bar(new D((c+f)/2,Y-.2,m),new D((c+f)/2,ke-.2,v),f-c,.2,_),G.push({x0:c,x1:f,z0:m,z1:v,h:(xe,se)=>Y-(Y-ke)*(se-m)/l});let Qe=s.rail;F.bar(new D(d+.045,Me+Qe,v+.15),new D(d+.045,Y+Qe,m-.15),.05,.05,T),F.bar(new D(f-.045,Y+Qe,m-.15),new D(f-.045,ke+Qe,v+.15),.05,.05,T);let ze=(xe,se,De,Ee)=>{Ee?F.box(xe-.16,xe+.16,se-.05,se,De-.16,De+.16,C):F.box(xe-.2,xe+.2,se-.06,se+.06,De,De+.07,C),O.push({x:xe,y:se-.1,z:Ee?De:De+.25,radius:7,color:kp,inside:!0})};ze(h,de===0?S:Me-n.slab,(v+p)/2,!0),ze(h,Y+2.3,x,!1)}F.box(h-.16,h+.16,n.second-n.slab-.05,n.second-n.slab,(v+p)/2-.16,(v+p)/2+.16,C),O.push({x:h,y:n.second-n.slab-.1,z:(v+p)/2,radius:7,color:kp,inside:!0});{let de=r[0];F.box(c,f,de+s.rail-.05,de+s.rail,v-.03,v+.03,T),F.box(c,f,de+.1,de+.13,v-.015,v+.015,E);for(let Me=c+.1;Me<f-.02;Me+=.11)F.box(Me-.01,Me+.01,de,de+s.rail-.05,v-.01,v+.01,E)}F.box(d,u,n.ground,n.second-n.slab,v-.08,v,_);{let de=ie?ie.a0:.56,Me=ie?ie.a1:1.46,Ue=n.second;F.box(de-.06,Me+.06,Ue,Ue+2.16,p-.07,p-.02,Ft(zt.metal,7171952,!0)),F.box(de,Me,Ue,Ue+2.1,p-.09,p-.07,Ft(zt.metal,4934991,!0)),F.box(Me-.16,Me-.06,Ue+.98,Ue+1.02,p-.13,p-.09,Ft(zt.metal,13224390,!0));let ke=c+.03;for(let Y=0;Y<3;Y++){let Qe=-.75-Y*.3;F.box(c,ke+.1,n.ground+1.2,n.ground+1.55,Qe-.13,Qe+.13,Ft(zt.metal,8093570,!0)),F.box(ke+.1,ke+.11,n.ground+1.45,n.ground+1.47,Qe-.08,Qe+.08,E)}}let ue=.9,k=(w.z0+w.z1)/2,H=Math.min(n.ground-.05,Number.isFinite(t(s.x1+ue,k))?t(s.x1+ue,k):n.ground-.3),W=n.ground-H,ee=Ft(zt.concrete,10526103);for(let de=0;de<2;de++){let Me=n.ground-W*(de+1)/3,Ue=s.x1+de*ue/2,ke=s.x1+(de+1)*ue/2;F.box(Ue,ke,H-.4,Me,w.z0-.15,w.z1+.12,(Y,Qe)=>Qe>.5?ee:g)}G.push({x0:s.x1,x1:s.x1+ue,z0:w.z0-.15,z1:w.z1+.12,h:de=>n.ground-W*(de-s.x1)/ue}),F.box(s.x1,s.x1+.1,n.ground+2.45,n.ground+2.55,k-.12,k+.12,Ft(zt.lamp,16773850)),O.push({x:s.x1+.35,y:n.ground+2.3,z:k,radius:6,color:[1.5,1.15,.75],inside:!1});let Z=new Rn({color:11058374,transparent:!0,opacity:.14,depthWrite:!1}),q=new $e;q.name="stairwell";let fe=new Ye(F.build(),e);fe.userData.static=!0,q.add(fe);for(let de of B){let Me=new _t(de.a1-de.a0,de.y1-de.y0,.012);Me.translate((de.a0+de.a1)/2,(de.y0+de.y1)/2,(y+x)/2);let Ue=new Ye(Me,Z);Ue.renderOrder=2,q.add(Ue);let ke=Pr(),Y=(y+x)/2-.03,Qe=Y+.06;ke.box(de.a0,de.a1,de.y0,de.y0+.05,Y,Qe,E),ke.box(de.a0,de.a1,de.y1-.05,de.y1,Y,Qe,E),ke.box(de.a0,de.a0+.05,de.y0,de.y1,Y,Qe,E),ke.box(de.a1-.05,de.a1,de.y0,de.y1,Y,Qe,E),ke.box((de.a0+de.a1)/2-.025,(de.a0+de.a1)/2+.025,de.y0,de.y1,Y,Qe,E),q.add(new Ye(ke.build(),e))}let le=new $e;{let de=w.z1-w.z0,Me=(u+s.x1)/2,Ue=Pr(),ke=Ft(zt.metal,Bp);Ue.box(Me-.03,Me+.03,n.ground,n.ground+w.h,w.z0,w.z0+.05,ke),Ue.box(Me-.03,Me+.03,n.ground,n.ground+w.h,w.z1-.05,w.z1,ke),Ue.box(Me-.03,Me+.03,n.ground,n.ground+.1,w.z0,w.z1,ke),Ue.box(Me-.03,Me+.03,n.ground+w.h-.06,n.ground+w.h,w.z0,w.z1,ke),Ue.box(Me-.05,Me+.05,n.ground+.95,n.ground+1.1,w.z1-.12,w.z1-.08,Ft(zt.metal,13224390)),le.add(new Ye(Ue.build(),e));let Y=new _t(.012,w.h-.16,de-.1);Y.translate(Me,n.ground+.1+(w.h-.16)/2,(w.z0+w.z1)/2);let Qe=new Ye(Y,Z);Qe.renderOrder=2,le.add(Qe)}q.add(le);let ce=i.collision,pe=(de,Me,Ue,ke)=>({type:"box",x0:de,x1:Me,z0:Ue,z1:ke});ce?.setDynamic?.("core:west",pe(s.x0,c,y,p)),ce?.setDynamic?.("core:north",pe(s.x0,s.x1,y,x)),ce?.setDynamic?.("core:east-n",pe(u,s.x1,y,w.z0)),ce?.setDynamic?.("core:east-s",pe(u,s.x1,w.z1,p)),ce?.setDynamic?.("core:mid",pe(f,d,m,v)),ce?.setDynamic?.("core:rail",{type:"segment",x0:c,z0:v,x1:f,z1:v,thickness:.05,above:r[0]-1});let we={type:"segment",x0:(u+s.x1)/2,z0:w.z0,x1:(u+s.x1)/2,z1:w.z1,thickness:.06},_e=0,be=null;function Xe(de){let Me=i.player?.getPose?.(),Ue=i.player?.feet??0,ke=Me&&Math.hypot(Me.x-s.x1,Me.z-k)<1.8&&Ue<n.ground+1;_e+=((ke?1:0)-_e)*Math.min(1,de*3.5),le.position.z=-_e*(w.z1-w.z0-.05);let Y=_e<.8;Y!==be&&(be=Y,ce?.setDynamic?.("core:exit",Y?we:null))}return Xe(0),{object3d:q,surfaces:G,solid:{x0:s.x0,x1:s.x1,z0:y,z1:p},lamps:O,update:Xe,levels:{top:r[0],ground:n.ground,riser:a}}}var YM=9342087,ZM=10116917,KM=2763822,jM=3091239;function Vp(i,{material:e}){let t=i.layout,n=t.BUILDING,s=n.core,r=t.ROOMS.desk,o=t.ROOMS.bed,a=t.T_EXT,l=n.clad,c=n.groundInset,u=o.x0-a,h=r.x1+a,f=(r.z0??0)-a,d=r.z1+a,p=o.z1+a,v=-t.T_PART+a,m=n.second-n.slab,x=n.ground-1.2,y=n.roofTop+n.parapet,M=t.CEILING_H,S=Ft(zt.concrete,YM),b=Ft(zt.wood,ZM),w=Ft(zt.metal,KM),g=Ft(zt.glass,jM),_=Ft(zt.concrete,10591896),P=Ft(zt.lamp,16773850),T=Pr(),E=[],C=Z=>(t.WINDOWS??[]).filter(q=>q.wall===Z).map(q=>({a0:q.a0,a1:q.a1,y0:q.sill,y1:q.head})),U=(Z,q)=>({a0:Z,a1:q,y0:n.second+.75,y1:n.second+1.85,glass:!0}),N=(Z,q)=>({a0:Z,a1:q,y0:n.ground+.75,y1:n.ground+1.85,glass:!0}),F=[{axis:"x",at:f,out:-1,a0:u-l,a1:s.x0,ground:[u+c,s.x0],holes:[U(-2.5,-.9),N(-2.2,-.9)]},{axis:"x",at:f,out:-1,a0:s.x1,a1:h+l,ground:[s.x1,h+l],holes:[U(3,3.8)]},{axis:"z",at:h,out:1,a0:f-l,a1:d+l,ground:[f-l,d-c],holes:[U(1,2.6),N(1.2,2.8)]},{axis:"x",at:d,out:1,a0:v+l,a1:h+l,inset:!0,holes:[...C("desk-south"),U(.5,3.7)]},{axis:"z",at:v,out:1,a0:d+l,a1:p+l,inset:!0,holes:[]},{axis:"x",at:p,out:1,a0:u-l,a1:v+l,inset:!0,holes:[U(-2.75,-.45)]},{axis:"z",at:u,out:-1,a0:f-l,a1:p+l,inset:!0,holes:[...C("bed-west"),U(.4,4.5)]}],G=(Z,q,fe)=>Z.y0>=q-1e-6&&Z.y1<=fe+1e-6;for(let Z of F){let q=Z.at+Z.out*l,fe=[[m,0,l+.25],[0,M,l],[M,y,l+.2]];for(let[pe,we,_e]of fe)T.wall(Z.axis,q,Z.out,Z.a0,Z.a1,pe,we,_e,Z.holes.filter(be=>G(be,pe,we)),S);if(Z.ground){let[pe,we]=Z.ground;T.wall(Z.axis,q,Z.out,pe,we,x,m,l+.25,Z.holes.filter(_e=>G(_e,x,m)),S)}let le=Math.min(q,q-Z.out*(l+.2)),ce=Math.max(q,q-Z.out*(l+.2));Z.axis==="x"?T.box(Z.a0,Z.a1,y,y+.03,le-.01,ce+.01,Ft(zt.metal,5987679)):T.box(le-.01,ce+.01,y,y+.03,Z.a0,Z.a1,Ft(zt.metal,5987679));for(let pe of Z.holes.filter(we=>we.glass)){let we=q-Z.out*.13,_e=(Xe,de,Me,Ue,ke)=>Z.axis==="x"?T.box(Xe,de,Me,Ue,we-ke,we+ke,w):T.box(we-ke,we+ke,Me,Ue,Xe,de,w);_e(pe.a0,pe.a1,pe.y0,pe.y1,.008),Z.axis==="x"?T.box(pe.a0,pe.a1,pe.y0,pe.y1,we+Z.out*.012-.004,we+Z.out*.012+.004,g):T.box(we+Z.out*.012-.004,we+Z.out*.012+.004,pe.y0,pe.y1,pe.a0,pe.a1,g);let be=Math.max(1,Math.round((pe.a1-pe.a0)/1.2));for(let Xe=0;Xe<=be;Xe++){let de=pe.a0+(pe.a1-pe.a0)*Xe/be;_e(Math.max(pe.a0,de-.025),Math.min(pe.a1,de+.025),pe.y0,pe.y1,.035)}_e(pe.a0,pe.a1,pe.y0,pe.y0+.05,.035),_e(pe.a0,pe.a1,pe.y1-.05,pe.y1,.035)}}T.box(u,h,M+.03,n.roofTop,f,d,S),T.box(u,v,M+.03,n.roofTop,d,p,S),T.box(u,h,x,n.ground,f,d,(Z,q)=>q>.5?_:S),T.box(u,v,x,n.ground,d,p,(Z,q)=>q>.5?_:S);let O=u+c,K=d-c,I=p-c,B=v-c,j=[{axis:"x",at:K,out:1,a0:B,a1:h},{axis:"z",at:B,out:1,a0:K,a1:I},{axis:"x",at:I,out:1,a0:O,a1:B},{axis:"z",at:O,out:-1,a0:f,a1:I}];for(let Z of j){let q=(le,ce,pe,we,_e,be,Xe)=>{let de=Z.at+Z.out*_e,Me=Z.at+Z.out*be;Z.axis==="x"?T.box(le,ce,pe,we,de,Me,Xe):T.box(de,Me,pe,we,le,ce,Xe)};q(Z.a0,Z.a1,n.ground,m,-.25,-.02,Ft(zt.metal,1908255)),q(Z.a0,Z.a1,n.ground,m,-.02,0,g);let fe=Math.max(1,Math.round((Z.a1-Z.a0)/1.25));for(let le=0;le<=fe;le++){let ce=Z.a0+(Z.a1-Z.a0)*le/fe;q(Math.max(Z.a0,ce-.04),Math.min(Z.a1,ce+.04),n.ground,m,-.05,.06,w)}q(Z.a0,Z.a1,n.ground,n.ground+.12,-.05,.06,w),q(Z.a0,Z.a1,m-.08,m,-.05,.06,w),q(Z.a0,Z.a1,n.ground+2.2,n.ground+2.26,-.04,.05,w)}let ie=[[u,O,f,p],[O,v,I,p],[B,v,K,I],[v,h,K,d]];for(let[Z,q,fe,le]of ie)T.box(Z,q,m-.025,m,fe,le,b);let $=(Z,q)=>{T.box(Z-.07,Z+.07,m-.03,m-.02,q-.07,q+.07,P),E.push({x:Z,y:m-.15,z:q,radius:5,color:[1.4,1.05,.65],inside:!1})};for(let Z of[.8,2.5,4.2])$((u+O)/2,Z);for(let Z of[1.2,3.2])$(Z,(K+d)/2);$(-1.6,(I+p)/2);let Q=(Z,q,fe,le)=>T.box(Z,q,n.ground,m,fe,le,S);Q(u-l,u+.3,p-.3,p+l),Q(v-.3,v+l,p-.3,p+l),Q(h-.3,h+l,d-.3,d+l),Q(u-l,u+.3,f-l,f+.3),Q(u-l,u+.3,2.3,2.6);let ue=n.louver,k=(Z,q,fe,le,ce,pe,we)=>{for(let be=le;be+ue.w<=ce+1e-6;be+=ue.gap)Z==="x"?T.box(be,be+ue.w,pe,we,Math.min(q,q+fe*ue.d),Math.max(q,q+fe*ue.d),b):T.box(Math.min(q,q+fe*ue.d),Math.max(q,q+fe*ue.d),pe,we,be,be+ue.w,b);let _e=be=>Z==="x"?T.box(le,ce,be,be+.04,Math.min(q,q+fe*.03),Math.max(q,q+fe*.03),b):T.box(Math.min(q,q+fe*.03),Math.max(q,q+fe*.03),be,be+.04,le,ce,b);_e(pe),_e(we-.04)};k("x",d+l,1,2.3,h-.15,.15,M-.05);let H=s.z1-s.landing-(s.risers-1)*s.tread-s.rest-s.wall;k("x",H,-1,s.x0+.3,s.x1-.3,n.ground+1.8,1.05);let W=new $e;W.name="building";let ee=new Ye(T.build(),e);return ee.userData.static=!0,W.add(ee),{object3d:W,lamps:E}}function Hp(i,e,t){let n=e.riverInFront,s=n&&t.WINDOWS.find(h=>h.id===n.window),r=s&&t.WALLS.find(h=>h.id===s.wall);if(!r)return i;let o=(s.a0+s.a1)/2,[a,,l]=s.facing,c=r.along==="x"?o:a>0?r.x1:r.x0,u=r.along==="x"?l>0?r.z1:r.z0:o;return gp(i,mp(i,c,u,a,l,n.gap))}function JM(i){let e=i.layout.OUTSIDE,t=new $e;t.name="outside",t.userData.skipGI=!0,t.userData.noRaycast=!0,t.userData.noAO=!0;let n=Hp(fp(e,en),e,i.layout),s=-e.floorAboveGround,r=n.sample(0,0).h,o=pp(e.rings,e.segments,6,e.radius),a=o.xs.length,l=new Float32Array(a*3),c=new Float32Array(a*6),u=new Float32Array(a*2),h=Up(e.hazeDistance);for(let I=0;I<a;I++){let B=o.xs[I],j=o.zs[I],ie=n.sample(B,j),$=Math.hypot(B,j);l[I*3]=B,l[I*3+1]=s+(ie.surface-r)-cs($),l[I*3+2]=j,c[I*6]=Math.max(-5,Math.min(5,ie.depth)),c[I*6+1]=ie.sand,c[I*6+2]=ie.rock,c[I*6+5]=ie.beach||0,u[I*2]=ie.flowX||0,u[I*2+1]=ie.flowZ||0,c[I*6+3]=tn(B/160,j/160,3),c[I*6+4]=tn(B/260+31,j/260,3)*.7+tn(B/900,j/900+7,2)*.3}let f=new Rt;f.setAttribute("position",new Vt(l,3)),f.setIndex(o.index),f.computeVertexNormals();let d=new Float32Array(a*3);f.setAttribute("color",new Vt(d,3));let p=f.getAttribute("normal").array,v=new Float32Array(a*3),m=new Float32Array(a),x=new Float32Array(a);for(let I=0;I<a;I++){let B=c[I*6+1],j=c[I*6+2],ie=c[I*6+3],$=c[I*6+4],Q=c[I*6+5],ue=l[I*3+1]-s+r+cs(Math.hypot(l[I*3],l[I*3+2])),k=1-p[I*3+1],H=Math.min(1,Math.max(0,(ue-18)/25+k*6+(ie-.5)*.8))*(1-B*.9);m[I]=H,x[I]=Math.min(1,Math.max(0,($-.4)*4+.3+k*1.5)),v[I*3]=c[I*6],v[I*3+1]=H*(1-j),v[I*3+2]=(1-H)*(1-j)*(1-Q*.9)}f.setAttribute("aInfo",new Vt(v,3)),f.setAttribute("aFlow",new Vt(u,2));let y=Op(e,en,n.shift),M=e.roads&&zp(y,e.roads.width);if(M){let I=h.terrain.uniforms;I.uRoadMap.value=M.texture,I.uRoadMin.value.copy(M.min),I.uRoadSize.value.copy(M.size),I.uRoadReach.value=M.reach,I.uRoadHalf.value=M.half,I.uRoadOn.value=1}let S=new Ye(f,h.terrain);S.name="outside-ground",S.frustumCulled=!1,t.add(S);let b=new Pe,w=new Pe;function g(I){for(let B=0;B<a;B++){let j=c[B*6+1],ie=c[B*6+2],$=c[B*6+3],Q=c[B*6+5],ue=m[B];w.copy(I.decid).lerp(I.pine,x[B]),b.copy(I.grass).lerp(w,ue),b.lerp(I.reed,j*.6),b.lerp(I.sand,Q*.85*(1-ue)),b.lerp(I.rock,ie),b.multiplyScalar(.86+.28*$),d[B*3]=b.r,d[B*3+1]=b.g,d[B*3+2]=b.b}f.getAttribute("color").needsUpdate=!0}let _=(I,B)=>{let j=n.sample(I,B);return s+(j.surface-r)-cs(Math.hypot(I,B))},P=(I,B)=>n.sample(I,B).water<.5,T=null;try{T=Gp(i,{material:h.facade,terrainAt:(I,B)=>P(I,B)?_(I,B):NaN}),t.add(T.object3d),i.collision?.setOutside?.({terrain:_,dry:(I,B)=>Math.hypot(I,B)<=e.walkRadius&&P(I,B),surfaces:T.surfaces,solids:[T.solid]})}catch(I){console.warn("\uACC4\uB2E8\uC2E4\uC744 \uB9CC\uB4E4\uC9C0 \uBABB\uD588\uC5B4\uC694:",I)}let E=null;try{E=Vp(i,{material:h.facade}),t.add(E.object3d)}catch(I){console.warn("\uAC74\uBB3C \uAC89\uC744 \uB9CC\uB4E4\uC9C0 \uBABB\uD588\uC5B4\uC694:",I)}{let I=[...T?.lamps??[],...E?.lamps??[]].slice(0,Go),B=h.facade.uniforms;I.forEach((j,ie)=>{B.uLampPos.value[ie].set(j.x,j.y,j.z,j.radius),B.uLampCol.value[ie].set(j.color[0],j.color[1],j.color[2],j.inside?1:0)})}let C=null;try{C=Pp(i,{model:n,groundY:s,siteH:r,shading:h}),C&&t.add(C.object3d)}catch(I){console.warn("\uB098\uBB34\uB97C \uB9CC\uB4E4\uC9C0 \uBABB\uD588\uC5B4\uC694:",I)}let U=null;try{let I={xs:o.xs,zs:o.zs,index:o.index,y:B=>l[B*3+1],depth:B=>c[B*6]};U=Fp(i,{model:n,groundY:s,siteH:r,shading:h,mesh:I}),U&&t.add(U.object3d)}catch(I){console.warn("\uC120\uCC29\uC7A5\uC744 \uB9CC\uB4E4\uC9C0 \uBABB\uD588\uC5B4\uC694:",I)}let N=new Ye(new bs(1e3,32,16),h.sky);N.name="outside-sky",N.frustumCulled=!1,N.renderOrder=-1,t.add(N);let F=-1;function G(){let I=Mi(i.time.now()),B=_p(I.year,I.month,I.day);if(B===F)return;F=B;let j=Mp(B);g(j),h.terrain.uniforms.uWater.value.copy(j.water),C?.paint(j,B)}G();let O=0;function K(I){h.update(i,I),U?.update(I),T?.update(I),N.position.copy(i.camera.position),O+=I,O>2&&(O=0,G())}return{object3d:t,update:K}}var Wp=[pu,mu,gu,xu,vu,yu,_u,Mu,Su,bu,ku,Gu,Ku,Nu];var Sc={};mn(Sc,{create:()=>t3});function Xp(){let i=()=>{let h=document.createElement("canvas");return h.width=h.height=1024,h},e=i(),t=i(),n=i(),s=e.getContext("2d"),r=t.getContext("2d"),o=n.getContext("2d"),a=7,l=()=>(a=a*16807%2147483647)/2147483647,c=64;r.fillStyle="#b4b4b4",r.fillRect(0,0,1024,1024);for(let h=0;h<16;h++){let f=-l()*400;for(;f<1024;){let d=420+l()*260;s.fillStyle=`hsl(${33+l()*4} ${30+l()*7}% ${71+l()*6}%)`,s.fillRect(h*c,f,c,d);let p=170+l()*20,v=100+l()*36;r.fillStyle=`rgb(${p},${p},${p})`,r.fillRect(h*c,f,c,d),o.fillStyle=`rgb(${v},${v},${v})`,o.fillRect(h*c,f,c,d);for(let m=0;m<16;m++){let x=h*c+l()*c,y=1+l()*2,M=.02+l()*.03;s.fillStyle=`rgba(120,80,40,${M})`,s.fillRect(x,f,y,d),r.fillStyle=`rgba(0,0,0,${M*2.2})`,r.fillRect(x,f,y,d)}s.fillStyle="rgba(70,45,20,0.28)",s.fillRect(h*c,f+d-1.5,c,1.5),r.fillStyle="rgb(40,40,40)",r.fillRect(h*c,f+d-2,c,2.5),o.fillStyle="rgb(215,215,215)",o.fillRect(h*c,f+d-2,c,2.5),f+=d}s.fillStyle="rgba(70,45,20,0.24)",s.fillRect(h*c,0,1.3,1024),r.fillStyle="rgb(40,40,40)",r.fillRect(h*c-.8,0,2.2,1024),o.fillStyle="rgb(215,215,215)",o.fillRect(h*c-.8,0,2.2,1024)}let u=(h,f)=>{let d=new Pn(h);return d.wrapS=d.wrapT=An,f&&(d.colorSpace=Gt),d.anisotropy=8,d};return{map:u(e,!0),bump:u(t,!1),roughness:u(n,!1)}}function qp(){let i=document.createElement("canvas");i.width=i.height=1024;let e=i.getContext("2d"),t=7,n=()=>(t=t*16807%2147483647)/2147483647,s=64;for(let o=0;o<16;o++){let a=-n()*400;for(;a<1024;){let l=420+n()*260;e.fillStyle=`hsl(${33+n()*4} ${30+n()*7}% ${71+n()*6}%)`,e.fillRect(o*s,a,s,l);for(let c=0;c<16;c++)e.fillStyle=`rgba(120,80,40,${.02+n()*.03})`,e.fillRect(o*s+n()*s,a,1+n()*2,l);e.fillStyle="rgba(70,45,20,0.28)",e.fillRect(o*s,a+l-1.5,s,1.5),a+=l}e.fillStyle="rgba(70,45,20,0.24)",e.fillRect(o*s,0,1.3,1024)}let r=new Pn(i);return r.wrapS=r.wrapT=An,r.colorSpace=Gt,r.anisotropy=8,r}var Mc=.07,QM=.012,$M=.05,e3=.015;function t3(i){let e=i.layout,t=e.CEILING_H,n=new $e;n.name="\uAECD\uB370\uAE30";let s=i.materials.get("wall"),r=i.materials.get("floor");!r.map&&typeof document<"u"&&(r.map=qp(),r.color.set(16777215),r.needsUpdate=!0);let o=(b,w,g,_,P)=>{let T=new Sn(w-b,_-g),E=(b+w)/2,C=(g+_)/2,U=T.attributes.position,N=T.attributes.uv;for(let G=0;G<U.count;G++)N.setXY(G,(E+U.getX(G))/2,(C-U.getY(G))/2);let F=new Ye(T,r);F.rotation.x=-Math.PI/2,F.position.set(E,0,C),F.receiveShadow=!0,F.name=P,F.userData.static=!0,n.add(F)};for(let b of Object.values(e.ROOMS))o(b.x0,b.x1,b.z0,b.z1,`${b.name} \uBC14\uB2E5`);for(let b of e.DOORS){let w=e.WALLS.find(g=>g.id===b.wall);w.exterior||(w.along==="z"?o(w.x0,w.x1,b.a0,b.a1,`${b.name} \uC544\uB798 \uBC14\uB2E5`):o(b.a0,b.a1,w.z0,w.z1,`${b.name} \uC544\uB798 \uBC14\uB2E5`))}let a=i.materials.get("exterior"),l={x1:0,x0:1,z1:4,z0:5},c=b=>{if(!b.exterior)return s;let w=new Set((b.faces??[]).map(_=>_.side)),g=Array(6).fill(s);for(let _ of b.along==="x"?["z0","z1"]:["x0","x1"])w.has(_)||(g[l[_]]=a);return g};for(let b of e.WALLS){let w=b.along==="x",g=c(b),_=(T,E,C,U)=>{E-T<1e-4||U-C<1e-4||(w?We(n,T,E,C,U,b.z0,b.z1,g,{name:b.id}):We(n,b.x0,b.x1,C,U,T,E,g,{name:b.id}))},P=w?b.x0:b.z0;for(let T of U0(e,b.id))_(P,T.a0,0,t),_(T.a0,T.a1,0,T.y0),_(T.a0,T.a1,T.y1,t),P=T.a1;_(P,w?b.x1:b.z1,0,t);for(let T of b.faces??[]){let E=e.DOORS.filter(B=>B.wall===b.id).sort((B,j)=>B.a0-j.a0),C=T.a0,U=(B,j)=>{if(j-B<.02)return;let ie=QM,$=i.materials.get("baseboard"),Q;T.side==="z1"?Q=We(n,B,j,0,Mc,b.z1,b.z1+ie,$,{cast:!1,name:"\uAC78\uB808\uBC1B\uC774"}):T.side==="z0"?Q=We(n,B,j,0,Mc,b.z0-ie,b.z0,$,{cast:!1,name:"\uAC78\uB808\uBC1B\uC774"}):T.side==="x1"?Q=We(n,b.x1,b.x1+ie,0,Mc,B,j,$,{cast:!1,name:"\uAC78\uB808\uBC1B\uC774"}):Q=We(n,b.x0-ie,b.x0,0,Mc,B,j,$,{cast:!1,name:"\uAC78\uB808\uBC1B\uC774"}),Q.userData.noAO=!0},N=B=>B.kind==="entrance"?0:e.DOOR_SPEC.casing??0;for(let B of E)B.a1<=T.a0||B.a0>=T.a1||(U(C,B.a0-N(B)),C=B.a1+N(B));U(C,T.a1);let F=e3,G=i.materials.get("moulding"),O=t-$M,K={cast:!1,name:"\uCC9C\uC7A5 \uBAB0\uB529"},I;T.side==="z1"?I=We(n,T.a0,T.a1,O,t,b.z1,b.z1+F,G,K):T.side==="z0"?I=We(n,T.a0,T.a1,O,t,b.z0-F,b.z0,G,K):T.side==="x1"?I=We(n,b.x1,b.x1+F,O,t,T.a0,T.a1,G,K):I=We(n,b.x0-F,b.x0,O,t,T.a0,T.a1,G,K),I.userData.noAO=!0}}let u=e.WALLS.flatMap(b=>[b.x0,b.x1]),h=e.WALLS.flatMap(b=>[b.z0,b.z1]),f=Math.min(...u),d=Math.max(...u),p=Math.min(...h),v=Math.max(...h),m=e.ROOMS.desk,x=e.ROOMS.bed,y=m.z1+e.T_EXT,M=x.x1+e.T_EXT,S=x.z1>m.z1&&x.x1<m.x0+1e-6?[[f,d,p,y],[f,M,y,v]]:[[f,d,p,v]];for(let[b,w,g,_]of S)We(n,b,w,t,t+e.T_SLAB,g,_,i.materials.get("ceiling"),{name:"\uCC9C\uC7A5"}),We(n,b,w,-e.T_SLAB,-.002,g,_,s,{name:"\uBC14\uB2E5 \uC544\uB798 \uD310",recv:!1});return{object3d:n}}var Ac={};mn(Ac,{create:()=>A3});var bc=class extends Fi{constructor(){super(),this.name="RoomEnvironment",this.position.y=-3.5;let e=new _t;e.deleteAttribute("uv");let t=new Fn({side:jt}),n=new Fn,s=new ws(16777215,900,28,2);s.position.set(.418,16.199,.3),this.add(s);let r=new Ye(e,t);r.position.set(-.757,13.219,.717),r.scale.set(31.713,28.305,28.591),this.add(r);let o=new Cn(e,n,6),a=new Ht;a.position.set(-10.906,2.009,1.846),a.rotation.set(0,-.195,0),a.scale.set(2.328,7.905,4.651),a.updateMatrix(),o.setMatrixAt(0,a.matrix),a.position.set(-5.607,-.754,-.758),a.rotation.set(0,.994,0),a.scale.set(1.97,1.534,3.955),a.updateMatrix(),o.setMatrixAt(1,a.matrix),a.position.set(6.167,.857,7.803),a.rotation.set(0,.561,0),a.scale.set(3.927,6.285,3.687),a.updateMatrix(),o.setMatrixAt(2,a.matrix),a.position.set(-2.017,.018,6.124),a.rotation.set(0,.333,0),a.scale.set(2.002,4.566,2.064),a.updateMatrix(),o.setMatrixAt(3,a.matrix),a.position.set(2.291,-.756,-2.621),a.rotation.set(0,-.286,0),a.scale.set(1.546,1.552,1.496),a.updateMatrix(),o.setMatrixAt(4,a.matrix),a.position.set(-2.193,-.369,-5.547),a.rotation.set(0,.516,0),a.scale.set(3.875,3.487,2.986),a.updateMatrix(),o.setMatrixAt(5,a.matrix),this.add(o);let l=new Ye(e,Ir(50));l.position.set(-16.116,14.37,8.208),l.scale.set(.1,2.428,2.739),this.add(l);let c=new Ye(e,Ir(50));c.position.set(-16.109,18.021,-8.207),c.scale.set(.1,2.425,2.751),this.add(c);let u=new Ye(e,Ir(17));u.position.set(14.904,12.198,-1.832),u.scale.set(.15,4.265,6.331),this.add(u);let h=new Ye(e,Ir(43));h.position.set(-.462,8.89,14.52),h.scale.set(4.38,5.441,.088),this.add(h);let f=new Ye(e,Ir(20));f.position.set(3.235,11.486,-12.541),f.scale.set(2.5,2,.1),this.add(f);let d=new Ye(e,Ir(100));d.position.set(0,20,0),d.scale.set(1,.1,1),this.add(d)}dispose(){let e=new Set;this.traverse(t=>{t.isMesh&&(e.add(t.geometry),e.add(t.material))});for(let t of e)t.dispose()}};function Ir(i){return new co({color:0,emissive:16777215,emissiveIntensity:i})}var ju=new Mn,Ju=new Kn,Yp=new D,Zp=new WeakMap;function Kp(i){let e=[];if(i.traverse(r=>{r.isSunLight===!0&&r.visible===!0&&r.castShadow===!0&&e.push(r)}),e.length===0)return null;ju.makeEmpty(),i.traverse(r=>{r.isMesh===!0&&r.castShadow===!0&&ju.expandByObject(r)}),ju.getBoundingSphere(Ju);let t=Ju.center,n=Math.max(Ju.radius,1),s=[];for(let r of e){let o=Zp.get(r);o===void 0&&(o=new Ts,o.castShadow=!0,Zp.set(r,o)),o.color.copy(r.color),o.intensity=r.intensity,o.shadow.mapSize.copy(r.shadow.mapSize);let a=o.shadow.camera;a.left=-n,a.right=n,a.top=n,a.bottom=-n,a.near=n*.5,a.far=n*3.5,a.updateProjectionMatrix(),Yp.setFromMatrixPosition(r.matrixWorld).normalize(),o.target.position.copy(t),o.position.copy(t).addScaledVector(Yp,n*2),i.add(o,o.target),o.target.updateMatrixWorld(),o.updateMatrixWorld(),r.visible=!1,s.push({sunLight:r,bakeLight:o})}return s}function jp(i,e){for(let{sunLight:t,bakeLight:n}of e)i.remove(n,n.target),t.visible=!0}var Os=null,Vo=null,Ho=null,Wo=null,Jp=0,Xo=null,Lr=null,$u=null,Qp=0,$p=0,em=0,zs=null,tm=0,nm=new D,im=new D,Qu=new Mn,Us=null,wc=1,qo=class extends gi{constructor(e=1,t=1,n=1,s,r,o){super(16777215,1),this.isLightProbeGrid=!0,this.type="LightProbeGridWebGL",this.width=e,this.height=t,this.depth=n,this.resolution=new D(s!==void 0?s:Math.max(1,Math.round(e)),r!==void 0?r:Math.max(1,Math.round(t)),o!==void 0?o:Math.max(1,Math.round(n))),this.boundingBox=new Mn,this.priority=0,this.texture=null,this._renderTarget=null,this._bounceTarget=null,this._bouncePass=-1,this.updateBoundingBox()}getProbePosition(e,t,n,s){let r=this.position,o=this.resolution,a=this.width,l=this.height,c=this.depth;return s.set(r.x-a/2+(e+.5)*a/o.x,r.y-l/2+(t+.5)*l/o.y,r.z-c/2+(n+.5)*c/o.z),s}updateBoundingBox(){im.set(this.width,this.height,this.depth),this.boundingBox.setFromCenterAndSize(this.position,im)}bake(e,t,n={}){let s=this.resolution,r=s.x*s.y*s.z,{bounces:o=0,start:a=0,count:l=r-a,pass:c=0}=n,u=a+l;if(!Number.isInteger(a)||!Number.isInteger(l)||a<0||l<0||u>r)throw new RangeError("THREE.LightProbeGridWebGL: Invalid probe range.");if(!Number.isInteger(c)||c<0||!Number.isInteger(o)||o<0)throw new RangeError("THREE.LightProbeGridWebGL: Pass and bounce counts must be non-negative integers.");if(o>0&&l!==r)throw new RangeError("THREE.LightProbeGridWebGL: For ranged baking, use pass instead of bounces.");if(l===0)return;if(c>0&&a>0&&this._bouncePass!==c)throw new Error("THREE.LightProbeGridWebGL: Start each indirect pass at probe 0.");this._ensureTextures(),this.updateBoundingBox(),s3(n),r3(r),i3();let h=e.getRenderTarget(),f=e.getActiveCubeFace(),d=e.getActiveMipmapLevel(),p=e.autoClear,v=e.xr.enabled,m=e.shadowMap.autoUpdate,x=t.matrixWorldAutoUpdate,y=this.visible,M=this.texture,S=this._renderTarget,b=S.viewport.clone(),w=null;try{this.visible=!0,x===!0&&(t.updateMatrixWorld(!0),t.matrixWorldAutoUpdate=!1),w=Kp(t),e.shadowMap.autoUpdate=!1,n.updateShadows!==!1&&(e.shadowMap.needsUpdate=!0);for(let g=c;g<=c+o;g++)this._updateBakeTexture(e,g,a),this._captureProbes(e,t,a,u),this._repackProbes(e,a,u)}finally{S.viewport.copy(b),e.setRenderTarget(h,f,d),e.autoClear=p,e.xr.enabled=v,e.shadowMap.autoUpdate=m,w!==null&&jp(t,w),t.matrixWorldAutoUpdate=x,this.visible=y,this.texture=M}}_updateBakeTexture(e,t,n){if(t===0){this.texture=Us,n===0&&(this._bouncePass=-1);return}if(n===0){let s=this._renderTarget;this._bounceTarget===null&&(this._bounceTarget=s.clone()),e.initRenderTarget(s),e.initRenderTarget(this._bounceTarget),Qu.min.set(0,0,0),Qu.max.set(s.width,s.height,s.depth),e.copyTextureToTexture(s.texture,this._bounceTarget.texture,Qu),this._bouncePass=t}this.texture=this._bounceTarget.texture}_captureProbes(e,t,n,s){let{x:r,y:o,z:a}=this.resolution,l=r*a;Ho.material=Wo,Wo.uniforms.envMap.value=Lr.texture;for(let c=n;c<s;c++){let u=c%r,h=Math.floor(c/l),f=Math.floor(c/r)%a;this.getProbePosition(u,h,f,nm),$u.position.copy(nm),e.autoClear=!0,$u.update(e,t);let d=u+h*r+f*r*o;e.autoClear=!1,zs.viewport.set(0,d,9,1),e.setRenderTarget(zs),e.render(Os,Vo)}}_repackProbes(e,t,n){let{x:s,y:r,z:o}=this.resolution,a=s*o,l=Math.floor(t/a),c=Math.floor(n/a),u=o+2*wc,h=this._renderTarget;for(let f of Xo)f.uniforms.batchTexture.value=zs.texture,f.uniforms.resolution.value.copy(this.resolution);for(let f=0;f<o;f++){let d=l*s+kn.clamp(t%a-f*s,0,s),p=c*s+kn.clamp(n%a-f*s,0,s);for(let v=d;v<p;){let m=v%s,x=Math.floor(v/s),y=Math.min(s-m,p-v),M=1;y===s&&(M=Math.min(r-x,Math.floor((p-v)/s))),h.viewport.set(m,x,y,M);for(let S=0;S<7;S++){Ho.material=Xo[S],Ho.material.uniforms.sliceZ.value=f;let b=S*u;e.setRenderTarget(h,b+wc+f),e.render(Os,Vo),f===0&&(e.setRenderTarget(h,b),e.render(Os,Vo)),f===o-1&&(e.setRenderTarget(h,b+wc+o),e.render(Os,Vo))}v+=y*M}}}_ensureTextures(){if(this._renderTarget!==null)return;let e=this.resolution,t=e.x,n=e.y,r=7*(e.z+2*wc),o=new $r(t,n,r,{format:un,type:globalThis.__ROOM_GI_HALF?Mt:hn,minFilter:Nt,magFilter:Nt,generateMipmaps:!1,depthBuffer:!1});this._renderTarget=o,this.texture=o.texture}dispose(){this._bounceTarget!==null&&(this._bounceTarget.dispose(),this._bounceTarget=null,this._bouncePass=-1),this._renderTarget!==null&&(this._renderTarget.dispose(),this._renderTarget=null,this.texture=null),super.dispose()}};function sm(){Os===null&&(Vo=new ki(-1,1,1,-1,0,1),Ho=new Ye(new Sn(2,2)),Os=new Fi,Os.add(Ho))}function n3(i){sm(),i!==Jp&&(Wo!==null&&Wo.dispose(),Wo=new vt({precision:"highp",defines:{CUBEMAP_SIZE:i},uniforms:{envMap:{value:null}},vertexShader:`
				void main() {
					gl_Position = vec4( position.xy, 0.0, 1.0 );
				}
			`,fragmentShader:`
				#include <common>

				uniform samplerCube envMap;

				void main() {

					int coefIndex = int( gl_FragCoord.x );

					vec3 accum0 = vec3( 0.0 );
					vec3 accum1 = vec3( 0.0 );
					vec3 accum2 = vec3( 0.0 );
					vec3 accum3 = vec3( 0.0 );
					vec3 accum4 = vec3( 0.0 );
					vec3 accum5 = vec3( 0.0 );
					vec3 accum6 = vec3( 0.0 );
					vec3 accum7 = vec3( 0.0 );
					vec3 accum8 = vec3( 0.0 );
					float totalWeight = 0.0;
					float pixelSize = 2.0 / float( CUBEMAP_SIZE );

					for ( int face = 0; face < 6; face ++ ) {

						for ( int iy = 0; iy < CUBEMAP_SIZE; iy ++ ) {

							for ( int ix = 0; ix < CUBEMAP_SIZE; ix ++ ) {

								// WebGL cubemaps have a left-handed orientation (flip = -1)
								float col = ( float( ix ) + 0.5 ) * pixelSize - 1.0;
								float row = 1.0 - ( float( iy ) + 0.5 ) * pixelSize;

								vec3 coord;

								if ( face == 0 ) coord = vec3( 1.0, row, -col );
								else if ( face == 1 ) coord = vec3( -1.0, row, col );
								else if ( face == 2 ) coord = vec3( col, 1.0, -row );
								else if ( face == 3 ) coord = vec3( col, -1.0, row );
								else if ( face == 4 ) coord = vec3( col, row, 1.0 );
								else coord = vec3( -col, row, -1.0 );

								float lengthSq = dot( coord, coord );
								float weight = 4.0 / ( sqrt( lengthSq ) * lengthSq );
								totalWeight += weight;

								vec3 dir = normalize( coord );
								vec3 cs = textureCube( envMap, coord ).rgb; if ( ! ( dot( cs, cs ) < 1e12 ) ) cs = vec3( 0.0 ); vec3 cw = cs * weight;

								// band 0
								accum0 += cw * 0.282095;

								// band 1
								accum1 += cw * ( 0.488603 * dir.y );
								accum2 += cw * ( 0.488603 * dir.z );
								accum3 += cw * ( 0.488603 * dir.x );

								// band 2
								accum4 += cw * ( 1.092548 * ( dir.x * dir.y ) );
								accum5 += cw * ( 1.092548 * ( dir.y * dir.z ) );
								accum6 += cw * ( 0.315392 * ( 3.0 * dir.z * dir.z - 1.0 ) );
								accum7 += cw * ( 1.092548 * ( dir.x * dir.z ) );
								accum8 += cw * ( 0.546274 * ( dir.x * dir.x - dir.y * dir.y ) );

							}

						}

					}

					float norm = 4.0 * PI / totalWeight;

					vec3 accum;
					if ( coefIndex == 0 ) accum = accum0;
					else if ( coefIndex == 1 ) accum = accum1;
					else if ( coefIndex == 2 ) accum = accum2;
					else if ( coefIndex == 3 ) accum = accum3;
					else if ( coefIndex == 4 ) accum = accum4;
					else if ( coefIndex == 5 ) accum = accum5;
					else if ( coefIndex == 6 ) accum = accum6;
					else if ( coefIndex == 7 ) accum = accum7;
					else accum = accum8;

					gl_FragColor = vec4( accum * norm, 1.0 );

				}
			`}),Jp=i)}function i3(){if(Xo!==null)return;sm();let i=`
		void main() {
			gl_Position = vec4( position.xy, 0.0, 1.0 );
		}
	`;Xo=[];for(let e=0;e<7;e++)Xo[e]=new vt({precision:"highp",defines:{TEXTURE_INDEX:e},uniforms:{batchTexture:{value:null},resolution:{value:new D},sliceZ:{value:0}},vertexShader:i,fragmentShader:`
				uniform sampler2D batchTexture;
				uniform vec3 resolution;
				uniform int sliceZ;

				void main() {

					int ix = int( gl_FragCoord.x );
					int iy = int( gl_FragCoord.y );
					int iz = sliceZ;

					int probeIndex = ix + iy * int( resolution.x ) + iz * int( resolution.x ) * int( resolution.y );

					// Read 9 SH coefficients from the batch texture row
					vec4 c0 = texelFetch( batchTexture, ivec2( 0, probeIndex ), 0 );
					vec4 c1 = texelFetch( batchTexture, ivec2( 1, probeIndex ), 0 );
					vec4 c2 = texelFetch( batchTexture, ivec2( 2, probeIndex ), 0 );
					vec4 c3 = texelFetch( batchTexture, ivec2( 3, probeIndex ), 0 );
					vec4 c4 = texelFetch( batchTexture, ivec2( 4, probeIndex ), 0 );
					vec4 c5 = texelFetch( batchTexture, ivec2( 5, probeIndex ), 0 );
					vec4 c6 = texelFetch( batchTexture, ivec2( 6, probeIndex ), 0 );
					vec4 c7 = texelFetch( batchTexture, ivec2( 7, probeIndex ), 0 );
					vec4 c8 = texelFetch( batchTexture, ivec2( 8, probeIndex ), 0 );

					// Pack into the output format for this texture index
					#if TEXTURE_INDEX == 0
						gl_FragColor = vec4( c0.rgb, c1.r );
					#elif TEXTURE_INDEX == 1
						gl_FragColor = vec4( c1.gb, c2.rg );
					#elif TEXTURE_INDEX == 2
						gl_FragColor = vec4( c2.b, c3.rgb );
					#elif TEXTURE_INDEX == 3
						gl_FragColor = vec4( c4.rgb, c5.r );
					#elif TEXTURE_INDEX == 4
						gl_FragColor = vec4( c5.gb, c6.rg );
					#elif TEXTURE_INDEX == 5
						gl_FragColor = vec4( c6.b, c7.rgb );
					#else
						gl_FragColor = vec4( c8.rgb, 0.0 );
					#endif

				}
			`})}function s3(i){Us===null&&(Us=new zi(new Uint16Array(4),1,1,1),Us.type=Mt,Us.minFilter=Nt,Us.magFilter=Nt,Us.needsUpdate=!0);let{cubemapSize:e=8,near:t=.1,far:n=100}=i;(Lr===null||e!==Qp||t!==$p||n!==em)&&(Lr!==null&&Lr.dispose(),Lr=new Ds(e,{type:Mt}),$u=new ss(t,n,Lr),Qp=e,$p=t,em=n),n3(e)}function r3(i){(zs===null||tm!==i)&&(zs!==null&&zs.dispose(),zs=new Tt(9,i,{type:globalThis.__ROOM_GI_HALF?Mt:hn,minFilter:Lt,magFilter:Lt,depthBuffer:!1}),tm=i)}var o3=new Pe(.82,.9,1),a3=.47,l3=16,c3=1,ed=6,rm=5,h3=2,u3=6,d3=5,f3=10;function om(i){let e=i.view.gl,t=!!e.getExtension("EXT_color_buffer_float")&&!!e.getExtension("OES_texture_float_linear"),n=!!e.getExtension("EXT_color_buffer_half_float")||!!e.getExtension("EXT_color_buffer_float");if(!t&&!n)return null;t||(globalThis.__ROOM_GI_HALF=!0);let s=i.layout,r=s.CEILING_H,o=i.renderer,a=i.scene,l={cubemapSize:l3,near:.04,far:80,updateShadows:!1},c=0,u=Object.values(s.ROOMS).map(k=>{let W=k.x1-k.x0+.14,ee=k.z1-k.z0+2*.07,Z=pe=>Math.max(3,Math.round(pe/a3)),q=()=>{let pe=new qo(W,r,ee,Z(W),Z(r),Z(ee));return pe.position.set((k.x0+k.x1)/2,r/2,(k.z0+k.z1)/2),pe.updateBoundingBox(),pe.name=`${k.name} \uBC18\uC0AC\uAD11`,pe._ensureTextures(),a.add(pe),pe},fe=q(),le=q();fe.priority=++c,le.priority=0;let ce=fe.resolution.x*fe.resolution.y*fe.resolution.z;return{room:k,front:fe,back:le,total:ce}}),h=s.WALLS.flatMap(k=>[k.x0,k.x1]),f=s.WALLS.flatMap(k=>[k.z0,k.z1]),d=Math.min(...h)-.3,p=Math.max(...h)+.3,v=Math.min(...f)-.3,m=Math.max(...f)+.3,x=new qo(p-d,r+.4,m-v,Math.round((p-d)/.6),4,Math.round((m-v)/.6));x.position.set((d+p)/2,r/2,(v+m)/2),x.updateBoundingBox(),x.name="\uD2C8\uC0C8 \uBC18\uC0AC\uAD11",x.priority=-1,x._ensureTextures(),a.add(x);let y=x.resolution.x*x.resolution.y*x.resolution.z,M=-1,S=[],b=i.materials.get("floor"),w=b.color.clone(),g=k=>{S.length=0,a.traverse(H=>{H.userData.skipGI&&H.visible&&(H.visible=!1,S.push(H))}),i.sun.isUp||b.color.copy(w).multiply(o3);try{k()}finally{for(let H of S)H.visible=!0;b.color.copy(w)}},_=new zi(new Uint16Array(4),1,1,1);_.format=un,_.type=Mt,_.needsUpdate=!0;let P=k=>k._renderTarget.texture,T=()=>[x,...u.flatMap(k=>[k.front,k.back])],E=[],C=k=>{let H=T();E.length=0;for(let W of H)E.push(W.texture),W.texture=_;try{k()}finally{H.forEach((W,ee)=>{W.texture=E[ee]})}},U=k=>{k.back.priority=++c;let H=k.front;k.front=k.back,k.back=H,k.front.texture=P(k.front),k.back.texture=P(k.back)};function N(k,H,W,ee,Z){let q=()=>k.back.bake(o,a,{...l,...Z,start:H,count:W,pass:0});ee?C(q):q(),H+W>=k.total&&U(k)}let F=[],G=0,O=6,K=!1,I=i.versions.gi;function B(k){let H;if(k)H=(u.indexOf(k)+1)%u.length;else{let W=i.camera.position;H=u.findIndex(({room:ee})=>W.x>=ee.x0&&W.x<=ee.x1&&W.z>=ee.z0&&W.z<=ee.z1)}return H>0?[...u.slice(H),...u.slice(0,H)]:u}let j=(k,H,W=rm)=>{let ee=[];for(let Z=0;Z<W;Z++)for(let q of k)ee.push({r:q,dark:!1,urgent:H&&Z===0});return ee.push({dark:!1,urgent:!1}),ee};function ie(k){if(k){for(let W of u)W.front.texture=_;x.texture=_}let H=B();F=H.map(W=>({r:W,dark:!0,urgent:!0})),x.texture===_&&F.push({dark:!0,urgent:!0}),F.push(...j(H,!0)),G=0}function $(k=rm){let H=F.slice(0,1),W=F.slice(1).filter(q=>q.dark),ee=[...H,...W].filter(q=>q.r).pop(),Z=F.filter(q=>q.r&&!q.dark).length/u.length;F=[...H,...W,...j(B(ee&&ee.r),!1,Math.max(k,Math.ceil(Z)))]}function Q(k){for(let H of T())H.texture=P(H);F=[],G=0,o.shadowMap.needsUpdate=!0,g(()=>{u.forEach((H,W)=>N(H,0,H.total,!0,{updateShadows:W===0}));for(let H=0;H<k;H++)for(let W of u)N(W,0,W.total,!1);x.bake(o,a,{...l,bounces:0})})}function ue(){let k=F[0];if(!k)return;let H=k.r?k.r.total:y,W=Math.min(O,H-G),ee=performance.now();g(()=>{if(k.r)N(k.r,G,W,k.dark);else{let fe=()=>x.bake(o,a,{...l,start:G,count:W,pass:0});k.dark?C(fe):fe()}});let Z=performance.now()-ee,q=k.urgent?f3:d3;Z>q*1.3&&O>1?O--:Z<q*.6&&O<48&&O++,G+=W,G>=H&&(G=0,k.r||(x.texture=P(x)),F.shift())}return{half:!t,get busy(){return F.length>0},get pending(){return F.length},probes:u.reduce((k,H)=>k+H.total,0)+y,refresh(k=!1,H=!1){k?ie(H):$(h3)},rebake(k=ed){Q(k)},finish(){for(let k=0;k<1e5&&F.length>0;k++)ue()},update(k=!1){if(!K){K=!0;let H=i.busy("\uBC18\uC0AC\uAD11 \uACC4\uC0B0");Q(i.params.capture?ed:c3),i.params.capture||$(),H(),I=i.versions.gi;return}if(i.versions.gi!==I&&(I=i.versions.gi,$(u3)),i.params.capture){F.length>0&&Q(ed);return}k||ue()}}}var Xn=24,p3=.4,m3=.04,g3=5,x3=1.6,v3=.1,y3=.4,am=.05,Tc=[{dir:[1,0,0],up:[0,1,0]},{dir:[-1,0,0],up:[0,1,0]},{dir:[0,1,0],up:[0,0,1]},{dir:[0,-1,0],up:[0,0,-1]},{dir:[0,0,1],up:[0,1,0]},{dir:[0,0,-1],up:[0,1,0]}];function lm(i){let e=i.renderer,t=!!i.view.gl.getExtension("EXT_color_buffer_float"),n=new Tt(Xn,Xn,{type:t?hn:Mt}),s=t?new Float32Array(Xn*Xn*4):new Uint16Array(Xn*Xn*4),r=Xn*Xn,o=new Float32Array(r*Tc.length),a=new Float32Array(o.length),l=new Kt(90,1,.05,100),c=new D,u=new D,h=e.toneMappingExposure,f=!1,d=0,p=new D,v=!0,m=0;function x(w){let g=Tc[w];i.camera.getWorldPosition(c),l.position.copy(c),l.up.set(...g.up),l.lookAt(u.set(...g.dir).add(c)),l.far=i.camera.far,l.updateProjectionMatrix();let _=e.getRenderTarget();i.metering=!0,e.setRenderTarget(n),e.render(i.scene,l),e.setRenderTarget(_),i.metering=!1}function y(w){let g=w*r;for(let _=0;_<r;_++){let P=s[_*4],T=s[_*4+1],E=s[_*4+2];t||(P=_s.fromHalfFloat(P),T=_s.fromHalfFloat(T),E=_s.fromHalfFloat(E)),o[g+_]=Math.max(0,.2126*P+.7152*T+.0722*E)||0}}function M(){a.set(o),a.sort();let w=a.length,g=Math.floor(w*.5),_=Math.floor(w*.9),P=0;for(let C=g;C<_;C++)P+=Math.log(Math.max(a[C],1e-5));let T=Math.exp(P/(_-g)),E=Math.max(a[Math.floor(w*.97)],1e-5);h=Math.min(b.max,x3/E,Math.max(m3,b.key/T))}function S(){for(let w=0;w<Tc.length;w++)x(w),e.readRenderTargetPixels(n,0,0,Xn,Xn,s),y(w);M()}let b={key:p3,max:g3,get wanted(){return h},get samples(){return o},size:Xn,update(w,g=!1){if(v||i.params.capture){v=!1,S(),e.toneMappingExposure=h;return}d-=w;let _=i.camera.position,P=g&&_.distanceToSquared(p)<am*am;if(P||p.copy(_),d<=0&&!f){d=P?y3:v3,f=!0;let E=m;m=(m+1)%Tc.length,x(E),e.readRenderTargetPixelsAsync(n,0,0,Xn,Xn,s).then(()=>{y(E),M(),f=!1},()=>{f=!1})}let T=h<e.toneMappingExposure?3.5:1.6;e.toneMappingExposure+=(h-e.toneMappingExposure)*(1-Math.exp(-w*T))}};return b}var{clamp:hs,smoothstep:Yo,lerp:td}=kn,_3=.15,M3=.008,S3=5,b3=2.5,w3=.15,T3=-8;function A3(i){let e=i.layout,t=e.CEILING_H,n=new $e;n.name="\uC870\uBA85";let s=e.WALLS.flatMap(C=>[C.x0,C.x1]),r=e.WALLS.flatMap(C=>[C.z0,C.z1]),o=new D((Math.min(...s)+Math.max(...s))/2,0,(Math.min(...r)+Math.max(...r))/2),a=Math.hypot(Math.max(...s)-Math.min(...s),Math.max(...r)-Math.min(...r))/2+1.5,l=new Ts(16777215,0);l.name="\uD587\uBE5B",l.castShadow=!0,l.shadow.mapSize.set(i.quality.sunShadowSize,i.quality.sunShadowSize),Object.assign(l.shadow.camera,{left:-a,right:a,top:a,bottom:-a,near:1,far:60}),l.shadow.bias=-3e-4,l.shadow.normalBias=.015,l.shadow.radius=2.5,l.target.position.copy(o),n.add(l,l.target);let c=new uo(14937343,15130579,0),u=new po(16777215,0),h=new ws(16769725,0,0,2);n.add(u);let f=[];for(let C of e.LIGHTS)if(C.kind==="ceiling"){let U=new xr(new Pe(1,.96,.91),0,0,1.36,.85,2);U.position.set(C.x,t-.06,C.z),U.target.position.set(C.x,0,C.z),U.castShadow=!0,U.shadow.mapSize.set(i.quality.lampShadowSize,i.quality.lampShadowSize),U.shadow.camera.near=.05,U.shadow.camera.far=9,U.shadow.bias=-6e-4,U.shadow.radius=4,U.name=C.name,n.add(U,U.target),f.push({def:C,light:U,full:11})}else{let U=e.FURNITURE.desk.h,N=new xr(new Pe(1,.83,.62),0,0,1,.7,2);N.position.set(C.x-.2,U+.37,C.z),N.target.position.set(C.x-.36,U,C.z),N.name=C.name,n.add(N,N.target),f.push({def:C,light:N,full:1.3})}let d=new wr(i.renderer);i.scene.environment=d.fromScene(new bc,.04).texture,d.dispose();let p=new Pe(12375018);i.scene.background=p;let v=new Pe(14674162),m=new Pe().setRGB(.012,.018,.034),x=new Pe(15769712),y=lm(i);i.exposure=y;let M=null;try{M=i.params.gi===!1?null:om(i)}catch(C){console.warn("\uBC18\uC0AC\uAD11\uC744 \uCF1C\uC9C0 \uBABB\uD588\uC5B4\uC694:",C)}i.gi=M,M||n.add(c,h);let S=new D(0,-1,0),b=new D,w=new D(0,-1,0),g=-1,_=new D,P=new Pe,T=0;function E(C,U=!1){U||T++;let N=T>=2,F=tc(i.time.now());b.set(...nc(F.azimuth,F.elevation));let G=F.elevation,O=Yo(G,-6,6),K=hs(1-G/30,0,1),I=i.weather,B=I?Yo(hs(I.low*.9+I.mid*.6+I.high*.12,0,1),.35,1):0,j=5.5*Yo(G,-1,8)*(.5+.5*Yo(G,0,30))*(1-.88*B);l.color.setRGB(1,.94-.2*K,.86-.42*K),l.intensity=j;let ie=Math.max(b.y,.03);l.position.copy(o).add(_.set(b.x,ie,b.z).normalize().multiplyScalar(30));let $=0,Q=!1,ue=!1,k=1-Math.exp(-C*14);for(let Z of f){let q=!!i.state.get(`light.${Z.def.id}.on`),fe=q?Z.full:0,le=td(Z.light.intensity,fe,C>0?k:1);Math.abs(le-fe)<Z.full*.003?le=fe:(Q=!0,q||(ue=!0)),Z.light.intensity=le,$+=le/Z.full}let H=Math.max(O,Math.min(1,$));if(c.intensity=M?0:M3+.04*H+.5*O,u.intensity=M?0:.02*H+.1*O,h.intensity=0,!M&&j>.2&&b.y>.03){let Z=null,q=.15;for(let fe of e.WINDOWS){let le=fe.facing[0]*b.x+fe.facing[2]*b.z;le>q&&(Z=fe,q=le)}if(Z){let fe=e.WALLS.find(pe=>pe.id===Z.wall),le=(Z.a0+Z.a1)/2;fe.along==="x"?_.set(le,Z.sill+.3,Z.facing[2]>0?fe.z0:fe.z1):_.set(Z.facing[0]>0?fe.x0:fe.x1,Z.sill+.3,le),_.addScaledVector(b,-_.y/b.y);let ce=e.ROOMS[Z.room];h.position.set(hs(_.x,ce.x0+.4,ce.x1-.4),.45,hs(_.z,ce.z0+.4,ce.z1-.4)),h.color.copy(l.color),h.intensity=.9*j*q}}if(i.scene.environmentIntensity=M?.1*O:.03*H+.16*O+.07*$,p.copy(m).lerp(v,O).lerp(x,.55*hs(1-Math.abs(G-1)/9,0,1)*Yo(G,-8,-2)*(1-.7*B)),B>0){let Z=p.r*.3+p.g*.59+p.b*.11;p.lerp(P.setRGB(Z,Z,Z*1.03),.75*B).multiplyScalar(1-.22*B)}let W=i.sun;if(W.azimuth=F.azimuth,W.elevation=G,W.dir.copy(b),W.illuminance=j,W.color.copy(l.color),W.isUp=G>0,(Math.acos(hs(w.dot(b),-1,1))*kn.RAD2DEG>_3||i.versions.shadows!==g)&&(w.copy(b),g=i.versions.shadows,i.view.requestShadowUpdate()),M&&N){let Z=Math.acos(hs(S.dot(b),-1,1))*kn.RAD2DEG;Q?M.refresh(!0,ue&&O<w3):Z>(G>10?2:.5)&&(S.copy(b),(Z>5||G>T3)&&M.refresh(Z>5)),M.update(Q)}if(N){let Z=.65+.35*hs((G-2)/18,0,1);y.key=(.3+.13*O)*td(1,Z,O),y.max=td(b3,S3,O),y.update(C,!Q&&!(M&&M.busy))}}return E(0,!0),{object3d:n,update:E}}var Ei={name:"CopyShader",uniforms:{tDiffuse:{value:null},opacity:{value:1}},vertexShader:`

		varying vec2 vUv;

		void main() {

			vUv = uv;
			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

		}`,fragmentShader:`

		uniform float opacity;

		uniform sampler2D tDiffuse;

		varying vec2 vUv;

		void main() {

			vec4 texel = texture2D( tDiffuse, vUv );
			gl_FragColor = opacity * texel;


		}`};var xn=class{constructor(){this.isPass=!0,this.enabled=!0,this.needsSwap=!0,this.clear=!1,this.renderToScreen=!1}setSize(){}render(){console.error("THREE.Pass: .render() must be implemented in derived pass.")}dispose(){}},E3=new ki(-1,1,1,-1,0,1),nd=class extends Rt{constructor(){super(),this.setAttribute("position",new ot([-1,3,0,-1,-1,0,3,-1,0],3)),this.setAttribute("uv",new ot([0,2,0,0,2,0],2))}},R3=new nd,$n=class{constructor(e){this._mesh=new Ye(R3,e)}dispose(){this._mesh.geometry.dispose()}render(e){e.render(this._mesh,E3)}get material(){return this._mesh.material}set material(e){this._mesh.material=e}};var Ec=class extends xn{constructor(e,t="tDiffuse"){super(),this.textureID=t,this.uniforms=null,this.material=null,e instanceof vt?(this.uniforms=e.uniforms,this.material=e):e&&(this.uniforms=Xt.clone(e.uniforms),this.material=new vt({name:e.name!==void 0?e.name:"unspecified",defines:Object.assign({},e.defines),uniforms:this.uniforms,vertexShader:e.vertexShader,fragmentShader:e.fragmentShader})),this._fsQuad=new $n(this.material)}render(e,t,n){this.uniforms[this.textureID]&&(this.uniforms[this.textureID].value=n.texture),this._fsQuad.material=this.material,this.renderToScreen?(e.setRenderTarget(null),this._fsQuad.render(e)):(e.setRenderTarget(t),this.clear&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),this._fsQuad.render(e))}dispose(){this.material.dispose(),this._fsQuad.dispose()}};var Zo=class extends xn{constructor(e,t){super(),this.scene=e,this.camera=t,this.clear=!0,this.needsSwap=!1,this.inverse=!1}render(e,t,n){let s=e.getContext(),r=e.state;r.buffers.color.setMask(!1),r.buffers.depth.setMask(!1),r.buffers.color.setLocked(!0),r.buffers.depth.setLocked(!0);let o,a;this.inverse?(o=0,a=1):(o=1,a=0),r.buffers.stencil.setTest(!0),r.buffers.stencil.setOp(s.REPLACE,s.REPLACE,s.REPLACE),r.buffers.stencil.setFunc(s.ALWAYS,o,4294967295),r.buffers.stencil.setClear(a),r.buffers.stencil.setLocked(!0),e.setRenderTarget(n),this.clear&&e.clear(),e.render(this.scene,this.camera),e.setRenderTarget(t),this.clear&&e.clear(),e.render(this.scene,this.camera),r.buffers.color.setLocked(!1),r.buffers.depth.setLocked(!1),r.buffers.color.setMask(!0),r.buffers.depth.setMask(!0),r.buffers.stencil.setLocked(!1),r.buffers.stencil.setFunc(s.EQUAL,1,4294967295),r.buffers.stencil.setOp(s.KEEP,s.KEEP,s.KEEP),r.buffers.stencil.setLocked(!0)}},Rc=class extends xn{constructor(){super(),this.needsSwap=!1}render(e){e.state.buffers.stencil.setLocked(!1),e.state.buffers.stencil.setTest(!1)}};var Cc=class{constructor(e,t){if(this.renderer=e,this._pixelRatio=e.getPixelRatio(),t===void 0){let n=e.getSize(new Fe);this._width=n.width,this._height=n.height,t=new Tt(this._width*this._pixelRatio,this._height*this._pixelRatio,{type:Mt}),t.texture.name="EffectComposer.rt1"}else this._width=t.width,this._height=t.height;this.renderTarget1=t,this.renderTarget2=t.clone(),this.renderTarget2.texture.name="EffectComposer.rt2",this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2,this.renderToScreen=!0,this.passes=[],this.copyPass=new Ec(Ei),this.copyPass.material.blending=ln,this.timer=new mo}swapBuffers(){let e=this.readBuffer;this.readBuffer=this.writeBuffer,this.writeBuffer=e}addPass(e){this.passes.push(e),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}insertPass(e,t){this.passes.splice(t,0,e),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}removePass(e){let t=this.passes.indexOf(e);t!==-1&&this.passes.splice(t,1)}isLastEnabledPass(e){for(let t=e+1;t<this.passes.length;t++)if(this.passes[t].enabled)return!1;return!0}render(e){this.timer.update(),e===void 0&&(e=this.timer.getDelta());let t=this.renderer.getRenderTarget(),n=!1;for(let s=0,r=this.passes.length;s<r;s++){let o=this.passes[s];if(o.enabled!==!1){if(o.renderToScreen=this.renderToScreen&&this.isLastEnabledPass(s),o.render(this.renderer,this.writeBuffer,this.readBuffer,e,n),o.needsSwap){if(n){let a=this.renderer.getContext(),l=this.renderer.state.buffers.stencil;l.setFunc(a.NOTEQUAL,1,4294967295),this.copyPass.render(this.renderer,this.writeBuffer,this.readBuffer,e),l.setFunc(a.EQUAL,1,4294967295)}this.swapBuffers()}Zo!==void 0&&(o instanceof Zo?n=!0:o instanceof Rc&&(n=!1))}}this.renderer.setRenderTarget(t)}reset(e){if(e===void 0){let t=this.renderer.getSize(new Fe);this._pixelRatio=this.renderer.getPixelRatio(),this._width=t.width,this._height=t.height,e=this.renderTarget1.clone(),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.renderTarget1=e,this.renderTarget2=e.clone(),this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2}setSize(e,t){this._width=e,this._height=t;let n=this._width*this._pixelRatio,s=this._height*this._pixelRatio;this.renderTarget1.setSize(n,s),this.renderTarget2.setSize(n,s);for(let r=0;r<this.passes.length;r++)this.passes[r].setSize(n,s)}setPixelRatio(e){this._pixelRatio=e,this.setSize(this._width,this._height)}dispose(){this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.copyPass.dispose()}};var Pc=class extends xn{constructor(e,t,n=null,s=null,r=null){super(),this.scene=e,this.camera=t,this.overrideMaterial=n,this.clearColor=s,this.clearAlpha=r,this.clear=!0,this.clearDepth=!1,this.needsSwap=!1,this.isRenderPass=!0,this._oldClearColor=new Pe}render(e,t,n){let s=e.autoClear;e.autoClear=!1;let r,o;this.overrideMaterial!==null&&(o=this.scene.overrideMaterial,this.scene.overrideMaterial=this.overrideMaterial),this.clearColor!==null&&(e.getClearColor(this._oldClearColor),e.setClearColor(this.clearColor,e.getClearAlpha())),this.clearAlpha!==null&&(r=e.getClearAlpha(),e.setClearAlpha(this.clearAlpha)),this.clearDepth==!0&&e.clearDepth(),e.setRenderTarget(this.renderToScreen?null:n),this.clear===!0&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),e.render(this.scene,this.camera),this.clearColor!==null&&e.setClearColor(this._oldClearColor),this.clearAlpha!==null&&e.setClearAlpha(r),this.overrideMaterial!==null&&(this.scene.overrideMaterial=o),e.autoClear=s}};var Ko={name:"GTAOShader",defines:{PERSPECTIVE_CAMERA:1,SAMPLES:16,NORMAL_VECTOR_TYPE:1,SCREEN_SPACE_RADIUS:0,SCREEN_SPACE_RADIUS_SCALE:100,SCENE_CLIP_BOX:0},uniforms:{tNormal:{value:null},tDepth:{value:null},tNoise:{value:null},resolution:{value:new Fe},cameraNear:{value:null},cameraFar:{value:null},cameraProjectionMatrix:{value:new tt},cameraProjectionMatrixInverse:{value:new tt},cameraWorldMatrix:{value:new tt},radius:{value:.25},distanceExponent:{value:1},thickness:{value:1},distanceFallOff:{value:1},scale:{value:1},sceneBoxMin:{value:new D(-1,-1,-1)},sceneBoxMax:{value:new D(1,1,1)}},vertexShader:`

		varying vec2 vUv;

		void main() {
			vUv = uv;
			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
		}`,fragmentShader:`
		varying vec2 vUv;
		uniform highp sampler2D tNormal;
		uniform highp sampler2D tDepth;
		uniform sampler2D tNoise;
		uniform vec2 resolution;
		uniform float cameraNear;
		uniform float cameraFar;
		uniform mat4 cameraProjectionMatrix;
		uniform mat4 cameraProjectionMatrixInverse;
		uniform mat4 cameraWorldMatrix;
		uniform float radius;
		uniform float distanceExponent;
		uniform float thickness;
		uniform float distanceFallOff;
		uniform float scale;
		#if SCENE_CLIP_BOX == 1
			uniform vec3 sceneBoxMin;
			uniform vec3 sceneBoxMax;
		#endif

		#include <common>
		#include <packing>

		#ifndef FRAGMENT_OUTPUT
		#define FRAGMENT_OUTPUT vec4(vec3(ao), 1.)
		#endif

		vec3 getViewPosition( const in vec2 screenPosition, const in float depth ) {
			#ifdef USE_REVERSED_DEPTH_BUFFER
				vec4 clipSpacePosition = vec4( vec2( screenPosition ) * 2.0 - 1.0, depth, 1.0 );
			#else
				vec4 clipSpacePosition = vec4( vec3( screenPosition, depth ) * 2.0 - 1.0, 1.0 );
			#endif
			vec4 viewSpacePosition = cameraProjectionMatrixInverse * clipSpacePosition;
			return viewSpacePosition.xyz / viewSpacePosition.w;
		}

		float getDepth(const vec2 uv) {
			return textureLod(tDepth, uv.xy, 0.0).r;
		}

		float fetchDepth(const ivec2 uv) {
			return texelFetch(tDepth, uv.xy, 0).r;
		}

		float getViewZ(const in float depth) {
			#if PERSPECTIVE_CAMERA == 1
				return perspectiveDepthToViewZ(depth, cameraNear, cameraFar);
			#else
				return orthographicDepthToViewZ(depth, cameraNear, cameraFar);
			#endif
		}

		vec3 computeNormalFromDepth(const vec2 uv) {
			vec2 size = vec2(textureSize(tDepth, 0));
			ivec2 p = ivec2(uv * size);
			float c0 = fetchDepth(p);
			float l2 = fetchDepth(p - ivec2(2, 0));
			float l1 = fetchDepth(p - ivec2(1, 0));
			float r1 = fetchDepth(p + ivec2(1, 0));
			float r2 = fetchDepth(p + ivec2(2, 0));
			float b2 = fetchDepth(p - ivec2(0, 2));
			float b1 = fetchDepth(p - ivec2(0, 1));
			float t1 = fetchDepth(p + ivec2(0, 1));
			float t2 = fetchDepth(p + ivec2(0, 2));
			float dl = abs((2.0 * l1 - l2) - c0);
			float dr = abs((2.0 * r1 - r2) - c0);
			float db = abs((2.0 * b1 - b2) - c0);
			float dt = abs((2.0 * t1 - t2) - c0);
			vec3 ce = getViewPosition(uv, c0).xyz;
			vec3 dpdx = (dl < dr) ? ce - getViewPosition((uv - vec2(1.0 / size.x, 0.0)), l1).xyz : -ce + getViewPosition((uv + vec2(1.0 / size.x, 0.0)), r1).xyz;
			vec3 dpdy = (db < dt) ? ce - getViewPosition((uv - vec2(0.0, 1.0 / size.y)), b1).xyz : -ce + getViewPosition((uv + vec2(0.0, 1.0 / size.y)), t1).xyz;
			return normalize(cross(dpdx, dpdy));
		}

		vec3 getViewNormal(const vec2 uv) {
			#if NORMAL_VECTOR_TYPE == 2
				return normalize(textureLod(tNormal, uv, 0.).rgb);
			#elif NORMAL_VECTOR_TYPE == 1
				return unpackRGBToNormal(textureLod(tNormal, uv, 0.).rgb);
			#else
				return computeNormalFromDepth(uv);
			#endif
		}

		vec3 getSceneUvAndDepth(vec3 sampleViewPos) {
			vec4 sampleClipPos = cameraProjectionMatrix * vec4(sampleViewPos, 1.);
			vec2 sampleUv = sampleClipPos.xy / sampleClipPos.w * 0.5 + 0.5;
			float sampleSceneDepth = getDepth(sampleUv);
			return vec3(sampleUv, sampleSceneDepth);
		}

		void main() {
			float depth = getDepth(vUv.xy);

			#ifdef USE_REVERSED_DEPTH_BUFFER
				if (depth <= 0.0) {
					discard;
					return;
				}
			#else
				if (depth >= 1.0) {
					discard;
					return;
				}
			#endif
			
			vec3 viewPos = getViewPosition(vUv, depth);
			vec3 viewNormal = getViewNormal(vUv);

			float radiusToUse = radius;
			float distanceFalloffToUse = thickness;
			#if SCREEN_SPACE_RADIUS == 1
				float radiusScale = getViewPosition(vec2(0.5 + float(SCREEN_SPACE_RADIUS_SCALE) / resolution.x, 0.0), depth).x;
				radiusToUse *= radiusScale;
				distanceFalloffToUse *= radiusScale;
			#endif

			#if SCENE_CLIP_BOX == 1
				vec3 worldPos = (cameraWorldMatrix * vec4(viewPos, 1.0)).xyz;
				float boxDistance = length(max(vec3(0.0), max(sceneBoxMin - worldPos, worldPos - sceneBoxMax)));
				if (boxDistance > radiusToUse) {
					discard;
					return;
				}
			#endif

			vec2 noiseResolution = vec2(textureSize(tNoise, 0));
			vec2 noiseUv = vUv * resolution / noiseResolution;
			vec4 noiseTexel = textureLod(tNoise, noiseUv, 0.0);
			vec3 randomVec = noiseTexel.xyz * 2.0 - 1.0;
			vec3 tangent = normalize(vec3(randomVec.xy, 0.));
			vec3 bitangent = vec3(-tangent.y, tangent.x, 0.);
			mat3 kernelMatrix = mat3(tangent, bitangent, vec3(0., 0., 1.));

			const int DIRECTIONS = SAMPLES < 30 ? 3 : 5;
			const int STEPS = (SAMPLES + DIRECTIONS - 1) / DIRECTIONS;
			float ao = 0.0;
			for (int i = 0; i < DIRECTIONS; ++i) {

				float angle = float(i) / float(DIRECTIONS) * PI;
				vec4 sampleDir = vec4(cos(angle), sin(angle), 0., 0.5 + 0.5 * noiseTexel.w);
				sampleDir.xyz = normalize(kernelMatrix * sampleDir.xyz);

				#if PERSPECTIVE_CAMERA == 1
					vec3 viewDir = normalize(-viewPos.xyz);
				#else
					vec3 viewDir = vec3(0., 0., 1.);
				#endif
				vec3 sliceBitangent = normalize(cross(sampleDir.xyz, viewDir));
				vec3 sliceTangent = cross(sliceBitangent, viewDir);
				vec3 normalInSlice = normalize(viewNormal - sliceBitangent * dot(viewNormal, sliceBitangent));

				vec3 tangentToNormalInSlice = cross(normalInSlice, sliceBitangent);
				vec2 cosHorizons = vec2(dot(viewDir, tangentToNormalInSlice), dot(viewDir, -tangentToNormalInSlice));

				for (int j = 0; j < STEPS; ++j) {
					vec3 sampleViewOffset = sampleDir.xyz * radiusToUse * sampleDir.w * pow(float(j + 1) / float(STEPS), distanceExponent);

					vec3 sampleSceneUvDepth = getSceneUvAndDepth(viewPos + sampleViewOffset);
					vec3 sampleSceneViewPos = getViewPosition(sampleSceneUvDepth.xy, sampleSceneUvDepth.z);
					vec3 viewDelta = sampleSceneViewPos - viewPos;
					if (abs(viewDelta.z) < thickness) {
						float sampleCosHorizon = dot(viewDir, normalize(viewDelta));
						cosHorizons.x += max(0., (sampleCosHorizon - cosHorizons.x) * mix(1., 2. / float(j + 2), distanceFallOff));
					}

					sampleSceneUvDepth = getSceneUvAndDepth(viewPos - sampleViewOffset);
					sampleSceneViewPos = getViewPosition(sampleSceneUvDepth.xy, sampleSceneUvDepth.z);
					viewDelta = sampleSceneViewPos - viewPos;
					if (abs(viewDelta.z) < thickness) {
						float sampleCosHorizon = dot(viewDir, normalize(viewDelta));
						cosHorizons.y += max(0., (sampleCosHorizon - cosHorizons.y) * mix(1., 2. / float(j + 2), distanceFallOff));
					}
				}

				vec2 sinHorizons = sqrt(1. - cosHorizons * cosHorizons);
				float nx = dot(normalInSlice, sliceTangent);
				float ny = dot(normalInSlice, viewDir);
				float nxb = 1. / 2. * (acos(cosHorizons.y) - acos(cosHorizons.x) + sinHorizons.x * cosHorizons.x - sinHorizons.y * cosHorizons.y);
				float nyb = 1. / 2. * (2. - cosHorizons.x * cosHorizons.x - cosHorizons.y * cosHorizons.y);
				float occlusion = nx * nxb + ny * nyb;
				ao += occlusion;
			}

			ao = clamp(ao / float(DIRECTIONS), 0., 1.);
		#if SCENE_CLIP_BOX == 1
			ao = mix(ao, 1., smoothstep(0., radiusToUse, boxDistance));
		#endif
			ao = pow(ao, scale);

			gl_FragColor = FRAGMENT_OUTPUT;
		}`},jo={name:"GTAODepthShader",defines:{PERSPECTIVE_CAMERA:1},uniforms:{tDepth:{value:null},cameraNear:{value:null},cameraFar:{value:null}},vertexShader:`
		varying vec2 vUv;

		void main() {
			vUv = uv;
			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
		}`,fragmentShader:`
		uniform sampler2D tDepth;
		uniform float cameraNear;
		uniform float cameraFar;
		varying vec2 vUv;

		#include <packing>

		float getLinearDepth( const in vec2 screenPosition ) {
			#if PERSPECTIVE_CAMERA == 1
				float fragCoordZ = texture2D( tDepth, screenPosition ).x;
				float viewZ = perspectiveDepthToViewZ( fragCoordZ, cameraNear, cameraFar );
				return viewZToOrthographicDepth( viewZ, cameraNear, cameraFar );
			#else
				return texture2D( tDepth, screenPosition ).x;
			#endif
		}

		void main() {
			float depth = getLinearDepth( vUv );
			gl_FragColor = vec4( vec3( 1.0 - depth ), 1.0 );

		}`},Ic={name:"GTAOBlendShader",uniforms:{tDiffuse:{value:null},intensity:{value:1}},vertexShader:`
		varying vec2 vUv;

		void main() {
			vUv = uv;
			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
		}`,fragmentShader:`
		uniform float intensity;
		uniform sampler2D tDiffuse;
		varying vec2 vUv;

		void main() {
			vec4 texel = texture2D( tDiffuse, vUv );
			gl_FragColor = vec4(mix(vec3(1.), texel.rgb, intensity), texel.a);
		}`};function cm(i=5){let e=Math.floor(i)%2===0?Math.floor(i)+1:Math.floor(i),t=C3(e),n=t.length,s=new Uint8Array(n*4);for(let o=0;o<n;++o){let a=t[o],l=2*Math.PI*a/n,c=new D(Math.cos(l),Math.sin(l),0).normalize();s[o*4]=(c.x*.5+.5)*255,s[o*4+1]=(c.y*.5+.5)*255,s[o*4+2]=127,s[o*4+3]=255}let r=new Dn(s,e,e);return r.wrapS=An,r.wrapT=An,r.needsUpdate=!0,r}function C3(i){let e=Math.floor(i)%2===0?Math.floor(i)+1:Math.floor(i),t=e*e,n=Array(t).fill(0),s=Math.floor(e/2),r=e-1;for(let o=1;o<=t;){if(s===-1&&r===e?(r=e-2,s=0):(r===e&&(r=0),s<0&&(s=e-1)),n[s*e+r]!==0){r-=2,s++;continue}else n[s*e+r]=o++;r++,s--}return n}var Jo={name:"PoissonDenoiseShader",defines:{SAMPLES:16,SAMPLE_VECTORS:id(16,2,1),NORMAL_VECTOR_TYPE:1},uniforms:{tDiffuse:{value:null},tNormal:{value:null},tDepth:{value:null},tNoise:{value:null},resolution:{value:new Fe},cameraProjectionMatrixInverse:{value:new tt},lumaPhi:{value:5},depthPhi:{value:5},normalPhi:{value:5},radius:{value:4},index:{value:0}},vertexShader:`

		varying vec2 vUv;

		void main() {
			vUv = uv;
			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
		}`,fragmentShader:`

		varying vec2 vUv;

		uniform sampler2D tDiffuse;
		uniform sampler2D tNormal;
		uniform sampler2D tDepth;
		uniform sampler2D tNoise;
		uniform vec2 resolution;
		uniform mat4 cameraProjectionMatrixInverse;
		uniform float lumaPhi;
		uniform float depthPhi;
		uniform float normalPhi;
		uniform float radius;
		uniform int index;

		#include <common>
		#include <packing>

		#ifndef SAMPLE_LUMINANCE
		#define SAMPLE_LUMINANCE dot(vec3(0.2125, 0.7154, 0.0721), a)
		#endif

		#ifndef FRAGMENT_OUTPUT
		#define FRAGMENT_OUTPUT vec4(denoised, 1.)
		#endif

		float getLuminance(const in vec3 a) {
			return SAMPLE_LUMINANCE;
		}

		const vec3 poissonDisk[SAMPLES] = SAMPLE_VECTORS;

		vec3 getViewPosition( const in vec2 screenPosition, const in float depth ) {
			#ifdef USE_REVERSED_DEPTH_BUFFER
				vec4 clipSpacePosition = vec4( vec2( screenPosition ) * 2.0 - 1.0, depth, 1.0 );
			#else
				vec4 clipSpacePosition = vec4( vec3( screenPosition, depth ) * 2.0 - 1.0, 1.0 );
			#endif
			vec4 viewSpacePosition = cameraProjectionMatrixInverse * clipSpacePosition;
			return viewSpacePosition.xyz / viewSpacePosition.w;
		}

		float getDepth(const vec2 uv) {
			return textureLod(tDepth, uv.xy, 0.0).r;
		}

		float fetchDepth(const ivec2 uv) {
			return texelFetch(tDepth, uv.xy, 0).r;
		}

		vec3 computeNormalFromDepth(const vec2 uv) {
			vec2 size = vec2(textureSize(tDepth, 0));
			ivec2 p = ivec2(uv * size);
			float c0 = fetchDepth(p);
			float l2 = fetchDepth(p - ivec2(2, 0));
			float l1 = fetchDepth(p - ivec2(1, 0));
			float r1 = fetchDepth(p + ivec2(1, 0));
			float r2 = fetchDepth(p + ivec2(2, 0));
			float b2 = fetchDepth(p - ivec2(0, 2));
			float b1 = fetchDepth(p - ivec2(0, 1));
			float t1 = fetchDepth(p + ivec2(0, 1));
			float t2 = fetchDepth(p + ivec2(0, 2));
			float dl = abs((2.0 * l1 - l2) - c0);
			float dr = abs((2.0 * r1 - r2) - c0);
			float db = abs((2.0 * b1 - b2) - c0);
			float dt = abs((2.0 * t1 - t2) - c0);
			vec3 ce = getViewPosition(uv, c0).xyz;
			vec3 dpdx = (dl < dr) ?  ce - getViewPosition((uv - vec2(1.0 / size.x, 0.0)), l1).xyz
									: -ce + getViewPosition((uv + vec2(1.0 / size.x, 0.0)), r1).xyz;
			vec3 dpdy = (db < dt) ?  ce - getViewPosition((uv - vec2(0.0, 1.0 / size.y)), b1).xyz
									: -ce + getViewPosition((uv + vec2(0.0, 1.0 / size.y)), t1).xyz;
			return normalize(cross(dpdx, dpdy));
		}

		vec3 getViewNormal(const vec2 uv) {
		#if NORMAL_VECTOR_TYPE == 2
			return normalize(textureLod(tNormal, uv, 0.).rgb);
		#elif NORMAL_VECTOR_TYPE == 1
			return unpackRGBToNormal(textureLod(tNormal, uv, 0.).rgb);
		#else
			return computeNormalFromDepth(uv);
		#endif
		}

		void denoiseSample(in vec3 center, in vec3 viewNormal, in vec3 viewPos, in vec2 sampleUv, inout vec3 denoised, inout float totalWeight) {
			vec4 sampleTexel = textureLod(tDiffuse, sampleUv, 0.0);
			float sampleDepth = getDepth(sampleUv);
			vec3 sampleNormal = getViewNormal(sampleUv);
			vec3 neighborColor = sampleTexel.rgb;
			vec3 viewPosSample = getViewPosition(sampleUv, sampleDepth);

			float normalDiff = dot(viewNormal, sampleNormal);
			float normalSimilarity = pow(max(normalDiff, 0.), normalPhi);
			float lumaDiff = abs(getLuminance(neighborColor) - getLuminance(center));
			float lumaSimilarity = max(1.0 - lumaDiff / lumaPhi, 0.0);
			float depthDiff = abs(dot(viewPos - viewPosSample, viewNormal));
			float depthSimilarity = max(1. - depthDiff / depthPhi, 0.);
			float w = lumaSimilarity * depthSimilarity * normalSimilarity;

			denoised += w * neighborColor;
			totalWeight += w;
		}

		void main() {
			float depth = getDepth(vUv.xy);
			vec3 viewNormal = getViewNormal(vUv);
			if (depth == 1. || dot(viewNormal, viewNormal) == 0.) {
				discard;
				return;
			}
			vec4 texel = textureLod(tDiffuse, vUv, 0.0);
			vec3 center = texel.rgb;
			vec3 viewPos = getViewPosition(vUv, depth);

			vec2 noiseResolution = vec2(textureSize(tNoise, 0));
			vec2 noiseUv = vUv * resolution / noiseResolution;
			vec4 noiseTexel = textureLod(tNoise, noiseUv, 0.0);
      		vec2 noiseVec = vec2(sin(noiseTexel[index % 4] * 2. * PI), cos(noiseTexel[index % 4] * 2. * PI));
    		mat2 rotationMatrix = mat2(noiseVec.x, -noiseVec.y, noiseVec.x, noiseVec.y);

			float totalWeight = 1.0;
			vec3 denoised = texel.rgb;
			for (int i = 0; i < SAMPLES; i++) {
				vec3 sampleDir = poissonDisk[i];
				vec2 offset = rotationMatrix * (sampleDir.xy * (1. + sampleDir.z * (radius - 1.)) / resolution);
				vec2 sampleUv = vUv + offset;
				denoiseSample(center, viewNormal, viewPos, sampleUv, denoised, totalWeight);
			}

			if (totalWeight > 0.) {
				denoised /= totalWeight;
			}
			gl_FragColor = FRAGMENT_OUTPUT;
		}`};function id(i,e,t){let n=P3(i,e,t),s="vec3[SAMPLES](";for(let r=0;r<i;r++){let o=n[r];s+=`vec3(${o.x}, ${o.y}, ${o.z})${r<i-1?",":")"}`}return s}function P3(i,e,t){let n=[];for(let s=0;s<i;s++){let r=2*Math.PI*e*s/i,o=Math.pow(s/(i-1),t);n.push(new D(Math.cos(r),Math.sin(r),o))}return n}var Lc=class{constructor(e=Math){this.grad3=[[1,1,0],[-1,1,0],[1,-1,0],[-1,-1,0],[1,0,1],[-1,0,1],[1,0,-1],[-1,0,-1],[0,1,1],[0,-1,1],[0,1,-1],[0,-1,-1]],this.grad4=[[0,1,1,1],[0,1,1,-1],[0,1,-1,1],[0,1,-1,-1],[0,-1,1,1],[0,-1,1,-1],[0,-1,-1,1],[0,-1,-1,-1],[1,0,1,1],[1,0,1,-1],[1,0,-1,1],[1,0,-1,-1],[-1,0,1,1],[-1,0,1,-1],[-1,0,-1,1],[-1,0,-1,-1],[1,1,0,1],[1,1,0,-1],[1,-1,0,1],[1,-1,0,-1],[-1,1,0,1],[-1,1,0,-1],[-1,-1,0,1],[-1,-1,0,-1],[1,1,1,0],[1,1,-1,0],[1,-1,1,0],[1,-1,-1,0],[-1,1,1,0],[-1,1,-1,0],[-1,-1,1,0],[-1,-1,-1,0]],this.p=[];for(let t=0;t<256;t++)this.p[t]=Math.floor(e.random()*256);this.perm=[];for(let t=0;t<512;t++)this.perm[t]=this.p[t&255];this.simplex=[[0,1,2,3],[0,1,3,2],[0,0,0,0],[0,2,3,1],[0,0,0,0],[0,0,0,0],[0,0,0,0],[1,2,3,0],[0,2,1,3],[0,0,0,0],[0,3,1,2],[0,3,2,1],[0,0,0,0],[0,0,0,0],[0,0,0,0],[1,3,2,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[1,2,0,3],[0,0,0,0],[1,3,0,2],[0,0,0,0],[0,0,0,0],[0,0,0,0],[2,3,0,1],[2,3,1,0],[1,0,2,3],[1,0,3,2],[0,0,0,0],[0,0,0,0],[0,0,0,0],[2,0,3,1],[0,0,0,0],[2,1,3,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[2,0,1,3],[0,0,0,0],[0,0,0,0],[0,0,0,0],[3,0,1,2],[3,0,2,1],[0,0,0,0],[3,1,2,0],[2,1,0,3],[0,0,0,0],[0,0,0,0],[0,0,0,0],[3,1,0,2],[0,0,0,0],[3,2,0,1],[3,2,1,0]]}noise(e,t){let n,s,r,o=.5*(Math.sqrt(3)-1),a=(e+t)*o,l=Math.floor(e+a),c=Math.floor(t+a),u=(3-Math.sqrt(3))/6,h=(l+c)*u,f=l-h,d=c-h,p=e-f,v=t-d,m,x;p>v?(m=1,x=0):(m=0,x=1);let y=p-m+u,M=v-x+u,S=p-1+2*u,b=v-1+2*u,w=l&255,g=c&255,_=this.perm[w+this.perm[g]]%12,P=this.perm[w+m+this.perm[g+x]]%12,T=this.perm[w+1+this.perm[g+1]]%12,E=.5-p*p-v*v;E<0?n=0:(E*=E,n=E*E*this._dot(this.grad3[_],p,v));let C=.5-y*y-M*M;C<0?s=0:(C*=C,s=C*C*this._dot(this.grad3[P],y,M));let U=.5-S*S-b*b;return U<0?r=0:(U*=U,r=U*U*this._dot(this.grad3[T],S,b)),70*(n+s+r)}noise3d(e,t,n){let s,r,o,a,c=(e+t+n)*.3333333333333333,u=Math.floor(e+c),h=Math.floor(t+c),f=Math.floor(n+c),d=1/6,p=(u+h+f)*d,v=u-p,m=h-p,x=f-p,y=e-v,M=t-m,S=n-x,b,w,g,_,P,T;y>=M?M>=S?(b=1,w=0,g=0,_=1,P=1,T=0):y>=S?(b=1,w=0,g=0,_=1,P=0,T=1):(b=0,w=0,g=1,_=1,P=0,T=1):M<S?(b=0,w=0,g=1,_=0,P=1,T=1):y<S?(b=0,w=1,g=0,_=0,P=1,T=1):(b=0,w=1,g=0,_=1,P=1,T=0);let E=y-b+d,C=M-w+d,U=S-g+d,N=y-_+2*d,F=M-P+2*d,G=S-T+2*d,O=y-1+3*d,K=M-1+3*d,I=S-1+3*d,B=u&255,j=h&255,ie=f&255,$=this.perm[B+this.perm[j+this.perm[ie]]]%12,Q=this.perm[B+b+this.perm[j+w+this.perm[ie+g]]]%12,ue=this.perm[B+_+this.perm[j+P+this.perm[ie+T]]]%12,k=this.perm[B+1+this.perm[j+1+this.perm[ie+1]]]%12,H=.6-y*y-M*M-S*S;H<0?s=0:(H*=H,s=H*H*this._dot3(this.grad3[$],y,M,S));let W=.6-E*E-C*C-U*U;W<0?r=0:(W*=W,r=W*W*this._dot3(this.grad3[Q],E,C,U));let ee=.6-N*N-F*F-G*G;ee<0?o=0:(ee*=ee,o=ee*ee*this._dot3(this.grad3[ue],N,F,G));let Z=.6-O*O-K*K-I*I;return Z<0?a=0:(Z*=Z,a=Z*Z*this._dot3(this.grad3[k],O,K,I)),32*(s+r+o+a)}noise4d(e,t,n,s){let r=this.grad4,o=this.simplex,a=this.perm,l=(Math.sqrt(5)-1)/4,c=(5-Math.sqrt(5))/20,u,h,f,d,p,v=(e+t+n+s)*l,m=Math.floor(e+v),x=Math.floor(t+v),y=Math.floor(n+v),M=Math.floor(s+v),S=(m+x+y+M)*c,b=m-S,w=x-S,g=y-S,_=M-S,P=e-b,T=t-w,E=n-g,C=s-_,U=P>T?32:0,N=P>E?16:0,F=T>E?8:0,G=P>C?4:0,O=T>C?2:0,K=E>C?1:0,I=U+N+F+G+O+K,B=o[I][0]>=3?1:0,j=o[I][1]>=3?1:0,ie=o[I][2]>=3?1:0,$=o[I][3]>=3?1:0,Q=o[I][0]>=2?1:0,ue=o[I][1]>=2?1:0,k=o[I][2]>=2?1:0,H=o[I][3]>=2?1:0,W=o[I][0]>=1?1:0,ee=o[I][1]>=1?1:0,Z=o[I][2]>=1?1:0,q=o[I][3]>=1?1:0,fe=P-B+c,le=T-j+c,ce=E-ie+c,pe=C-$+c,we=P-Q+2*c,_e=T-ue+2*c,be=E-k+2*c,Xe=C-H+2*c,de=P-W+3*c,Me=T-ee+3*c,Ue=E-Z+3*c,ke=C-q+3*c,Y=P-1+4*c,Qe=T-1+4*c,ze=E-1+4*c,xe=C-1+4*c,se=m&255,De=x&255,Ee=y&255,Ne=M&255,L=a[se+a[De+a[Ee+a[Ne]]]]%32,A=a[se+B+a[De+j+a[Ee+ie+a[Ne+$]]]]%32,J=a[se+Q+a[De+ue+a[Ee+k+a[Ne+H]]]]%32,ye=a[se+W+a[De+ee+a[Ee+Z+a[Ne+q]]]]%32,he=a[se+1+a[De+1+a[Ee+1+a[Ne+1]]]]%32,Se=.6-P*P-T*T-E*E-C*C;Se<0?u=0:(Se*=Se,u=Se*Se*this._dot4(r[L],P,T,E,C));let Re=.6-fe*fe-le*le-ce*ce-pe*pe;Re<0?h=0:(Re*=Re,h=Re*Re*this._dot4(r[A],fe,le,ce,pe));let z=.6-we*we-_e*_e-be*be-Xe*Xe;z<0?f=0:(z*=z,f=z*z*this._dot4(r[J],we,_e,be,Xe));let te=.6-de*de-Me*Me-Ue*Ue-ke*ke;te<0?d=0:(te*=te,d=te*te*this._dot4(r[ye],de,Me,Ue,ke));let ge=.6-Y*Y-Qe*Qe-ze*ze-xe*xe;return ge<0?p=0:(ge*=ge,p=ge*ge*this._dot4(r[he],Y,Qe,ze,xe)),27*(u+h+f+d+p)}_dot(e,t,n){return e[0]*t+e[1]*n}_dot3(e,t,n,s){return e[0]*t+e[1]*n+e[2]*s}_dot4(e,t,n,s,r){return e[0]*t+e[1]*n+e[2]*s+e[3]*r}};var Qo=class i extends xn{constructor(e,t,n=512,s=512,r,o,a){super(),this.width=n,this.height=s,this.clear=!0,this.camera=t,this.scene=e,this.output=0,this._renderGBuffer=!0,this._visibilityCache=[],this.blendIntensity=1,this.pdRings=2,this.pdRadiusExponent=2,this.pdSamples=16,this.gtaoNoiseTexture=cm(),this.pdNoiseTexture=this._generateNoise(),this.gtaoRenderTarget=new Tt(this.width,this.height,{type:Mt,depthBuffer:!1}),this.pdRenderTarget=this.gtaoRenderTarget.clone(),this.gtaoMaterial=new vt({defines:Object.assign({},Ko.defines),uniforms:Xt.clone(Ko.uniforms),vertexShader:Ko.vertexShader,fragmentShader:Ko.fragmentShader,blending:ln,depthTest:!1,depthWrite:!1}),this.gtaoMaterial.defines.PERSPECTIVE_CAMERA=this.camera.isPerspectiveCamera?1:0,this.gtaoMaterial.uniforms.tNoise.value=this.gtaoNoiseTexture,this.gtaoMaterial.uniforms.resolution.value.set(this.width,this.height),this.gtaoMaterial.uniforms.cameraNear.value=this.camera.near,this.gtaoMaterial.uniforms.cameraFar.value=this.camera.far,this.normalMaterial=new lo,this.normalMaterial.blending=ln,this.pdMaterial=new vt({defines:Object.assign({},Jo.defines),uniforms:Xt.clone(Jo.uniforms),vertexShader:Jo.vertexShader,fragmentShader:Jo.fragmentShader,depthTest:!1,depthWrite:!1}),this.pdMaterial.uniforms.tDiffuse.value=this.gtaoRenderTarget.texture,this.pdMaterial.uniforms.tNoise.value=this.pdNoiseTexture,this.pdMaterial.uniforms.resolution.value.set(this.width,this.height),this.pdMaterial.uniforms.lumaPhi.value=10,this.pdMaterial.uniforms.depthPhi.value=2,this.pdMaterial.uniforms.normalPhi.value=3,this.pdMaterial.uniforms.radius.value=8,this.depthRenderMaterial=new vt({defines:Object.assign({},jo.defines),uniforms:Xt.clone(jo.uniforms),vertexShader:jo.vertexShader,fragmentShader:jo.fragmentShader,blending:ln}),this.depthRenderMaterial.uniforms.cameraNear.value=this.camera.near,this.depthRenderMaterial.uniforms.cameraFar.value=this.camera.far,this.copyMaterial=new vt({uniforms:Xt.clone(Ei.uniforms),vertexShader:Ei.vertexShader,fragmentShader:Ei.fragmentShader,transparent:!0,depthTest:!1,depthWrite:!1,blendSrc:vo,blendDst:Rs,blendEquation:Jn,blendSrcAlpha:xo,blendDstAlpha:Rs,blendEquationAlpha:Jn}),this.blendMaterial=new vt({uniforms:Xt.clone(Ic.uniforms),vertexShader:Ic.vertexShader,fragmentShader:Ic.fragmentShader,transparent:!0,depthTest:!1,depthWrite:!1,blending:cl,blendSrc:vo,blendDst:Rs,blendEquation:Jn,blendSrcAlpha:xo,blendDstAlpha:Rs,blendEquationAlpha:Jn}),this._fsQuad=new $n(null),this._originalClearColor=new Pe,this.setGBuffer(r?r.depthTexture:void 0,r?r.normalTexture:void 0),o!==void 0&&this.updateGtaoMaterial(o),a!==void 0&&this.updatePdMaterial(a)}setSize(e,t){this.width=e,this.height=t,this.gtaoRenderTarget.setSize(e,t),this.normalRenderTarget&&this.normalRenderTarget.setSize(e,t),this.pdRenderTarget.setSize(e,t),this.gtaoMaterial.uniforms.resolution.value.set(e,t),this.gtaoMaterial.uniforms.cameraProjectionMatrix.value.copy(this.camera.projectionMatrix),this.gtaoMaterial.uniforms.cameraProjectionMatrixInverse.value.copy(this.camera.projectionMatrixInverse),this.pdMaterial.uniforms.resolution.value.set(e,t),this.pdMaterial.uniforms.cameraProjectionMatrixInverse.value.copy(this.camera.projectionMatrixInverse)}dispose(){this.gtaoNoiseTexture.dispose(),this.pdNoiseTexture.dispose(),this.normalRenderTarget&&this.normalRenderTarget.dispose(),this.gtaoRenderTarget.dispose(),this.pdRenderTarget.dispose(),this.normalMaterial.dispose(),this.pdMaterial.dispose(),this.copyMaterial.dispose(),this.depthRenderMaterial.dispose(),this._fsQuad.dispose()}get gtaoMap(){return this.pdRenderTarget.texture}setGBuffer(e,t){if(e!==void 0)this.depthTexture=e,this.normalTexture=t,this._renderGBuffer=!1;else{if(this.normalRenderTarget===void 0){let s=new ri;s.format=li,s.type=Gi,this.normalRenderTarget=new Tt(this.width,this.height,{minFilter:Lt,magFilter:Lt,type:Mt,depthTexture:s})}this.depthTexture=this.normalRenderTarget.depthTexture,this.normalTexture=this.normalRenderTarget.texture,this._renderGBuffer=!0}let n=this.normalTexture?1:0;this.gtaoMaterial.defines.NORMAL_VECTOR_TYPE=n,this.gtaoMaterial.needsUpdate=!0,this.gtaoMaterial.uniforms.tNormal.value=this.normalTexture,this.gtaoMaterial.uniforms.tDepth.value=this.depthTexture,this.pdMaterial.defines.NORMAL_VECTOR_TYPE=n,this.pdMaterial.needsUpdate=!0,this.pdMaterial.uniforms.tNormal.value=this.normalTexture,this.pdMaterial.uniforms.tDepth.value=this.depthTexture,this.depthRenderMaterial.uniforms.tDepth.value=this.depthTexture}setSceneClipBox(e){e?(this.gtaoMaterial.needsUpdate=this.gtaoMaterial.defines.SCENE_CLIP_BOX!==1,this.gtaoMaterial.defines.SCENE_CLIP_BOX=1,this.gtaoMaterial.uniforms.sceneBoxMin.value.copy(e.min),this.gtaoMaterial.uniforms.sceneBoxMax.value.copy(e.max)):(this.gtaoMaterial.needsUpdate=this.gtaoMaterial.defines.SCENE_CLIP_BOX===0,this.gtaoMaterial.defines.SCENE_CLIP_BOX=0)}updateGtaoMaterial(e){e.radius!==void 0&&(this.gtaoMaterial.uniforms.radius.value=e.radius),e.distanceExponent!==void 0&&(this.gtaoMaterial.uniforms.distanceExponent.value=e.distanceExponent),e.thickness!==void 0&&(this.gtaoMaterial.uniforms.thickness.value=e.thickness),e.distanceFallOff!==void 0&&(this.gtaoMaterial.uniforms.distanceFallOff.value=e.distanceFallOff,this.gtaoMaterial.needsUpdate=!0),e.scale!==void 0&&(this.gtaoMaterial.uniforms.scale.value=e.scale),e.samples!==void 0&&e.samples!==this.gtaoMaterial.defines.SAMPLES&&(this.gtaoMaterial.defines.SAMPLES=e.samples,this.gtaoMaterial.needsUpdate=!0),e.screenSpaceRadius!==void 0&&(e.screenSpaceRadius?1:0)!==this.gtaoMaterial.defines.SCREEN_SPACE_RADIUS&&(this.gtaoMaterial.defines.SCREEN_SPACE_RADIUS=e.screenSpaceRadius?1:0,this.gtaoMaterial.needsUpdate=!0)}updatePdMaterial(e){let t=!1;e.lumaPhi!==void 0&&(this.pdMaterial.uniforms.lumaPhi.value=e.lumaPhi),e.depthPhi!==void 0&&(this.pdMaterial.uniforms.depthPhi.value=e.depthPhi),e.normalPhi!==void 0&&(this.pdMaterial.uniforms.normalPhi.value=e.normalPhi),e.radius!==void 0&&e.radius!==this.radius&&(this.pdMaterial.uniforms.radius.value=e.radius),e.radiusExponent!==void 0&&e.radiusExponent!==this.pdRadiusExponent&&(this.pdRadiusExponent=e.radiusExponent,t=!0),e.rings!==void 0&&e.rings!==this.pdRings&&(this.pdRings=e.rings,t=!0),e.samples!==void 0&&e.samples!==this.pdSamples&&(this.pdSamples=e.samples,t=!0),t&&(this.pdMaterial.defines.SAMPLES=this.pdSamples,this.pdMaterial.defines.SAMPLE_VECTORS=id(this.pdSamples,this.pdRings,this.pdRadiusExponent),this.pdMaterial.needsUpdate=!0)}render(e,t,n){switch(this._renderGBuffer&&(this._overrideVisibility(),this._renderOverride(e,this.normalMaterial,this.normalRenderTarget,7829503,1),this._restoreVisibility()),this.gtaoMaterial.uniforms.cameraNear.value=this.camera.near,this.gtaoMaterial.uniforms.cameraFar.value=this.camera.far,this.gtaoMaterial.uniforms.cameraProjectionMatrix.value.copy(this.camera.projectionMatrix),this.gtaoMaterial.uniforms.cameraProjectionMatrixInverse.value.copy(this.camera.projectionMatrixInverse),this.gtaoMaterial.uniforms.cameraWorldMatrix.value.copy(this.camera.matrixWorld),this._renderPass(e,this.gtaoMaterial,this.gtaoRenderTarget,16777215,1),this.pdMaterial.uniforms.cameraProjectionMatrixInverse.value.copy(this.camera.projectionMatrixInverse),this._renderPass(e,this.pdMaterial,this.pdRenderTarget,16777215,1),this.output){case i.OUTPUT.Off:break;case i.OUTPUT.Diffuse:this.copyMaterial.uniforms.tDiffuse.value=n.texture,this.copyMaterial.blending=ln,this._renderPass(e,this.copyMaterial,this.renderToScreen?null:t);break;case i.OUTPUT.AO:this.copyMaterial.uniforms.tDiffuse.value=this.gtaoRenderTarget.texture,this.copyMaterial.blending=ln,this._renderPass(e,this.copyMaterial,this.renderToScreen?null:t);break;case i.OUTPUT.Denoise:this.copyMaterial.uniforms.tDiffuse.value=this.pdRenderTarget.texture,this.copyMaterial.blending=ln,this._renderPass(e,this.copyMaterial,this.renderToScreen?null:t);break;case i.OUTPUT.Depth:this.depthRenderMaterial.uniforms.cameraNear.value=this.camera.near,this.depthRenderMaterial.uniforms.cameraFar.value=this.camera.far,this._renderPass(e,this.depthRenderMaterial,this.renderToScreen?null:t);break;case i.OUTPUT.Normal:this.copyMaterial.uniforms.tDiffuse.value=this.normalTexture||null,this.copyMaterial.blending=ln,this._renderPass(e,this.copyMaterial,this.renderToScreen?null:t);break;case i.OUTPUT.Default:this.copyMaterial.uniforms.tDiffuse.value=n.texture,this.copyMaterial.blending=ln,this._renderPass(e,this.copyMaterial,this.renderToScreen?null:t),this.blendMaterial.uniforms.intensity.value=this.blendIntensity,this.blendMaterial.uniforms.tDiffuse.value=this.pdRenderTarget.texture,this._renderPass(e,this.blendMaterial,this.renderToScreen?null:t);break;default:console.warn("THREE.GTAOPass: Unknown output type.")}}_renderPass(e,t,n,s,r){e.getClearColor(this._originalClearColor);let o=e.getClearAlpha(),a=e.autoClear;e.setRenderTarget(n),e.autoClear=!1,s!=null&&(e.setClearColor(s),e.setClearAlpha(r||0),e.clear()),this._fsQuad.material=t,this._fsQuad.render(e),e.autoClear=a,e.setClearColor(this._originalClearColor),e.setClearAlpha(o)}_renderOverride(e,t,n,s,r){e.getClearColor(this._originalClearColor);let o=e.getClearAlpha(),a=e.autoClear;e.setRenderTarget(n),e.autoClear=!1,s=t.clearColor||s,r=t.clearAlpha||r,s!=null&&(e.setClearColor(s),e.setClearAlpha(r||0),e.clear()),this.scene.overrideMaterial=t,e.render(this.scene,this.camera),this.scene.overrideMaterial=null,e.autoClear=a,e.setClearColor(this._originalClearColor),e.setClearAlpha(o)}_overrideVisibility(){let e=this.scene,t=this._visibilityCache;e.traverse(function(n){(n.isPoints||n.isLine||n.isLine2)&&n.visible&&(n.visible=!1,t.push(n))})}_restoreVisibility(){let e=this._visibilityCache;for(let t=0;t<e.length;t++)e[t].visible=!0;e.length=0}_generateNoise(e=64){let t=new Lc,n=e*e*4,s=new Uint8Array(n);for(let o=0;o<e;o++)for(let a=0;a<e;a++){let l=o,c=a;s[(o*e+a)*4]=(t.noise(l,c)*.5+.5)*255,s[(o*e+a)*4+1]=(t.noise(l+e,c)*.5+.5)*255,s[(o*e+a)*4+2]=(t.noise(l,c+e)*.5+.5)*255,s[(o*e+a)*4+3]=(t.noise(l+e,c+e)*.5+.5)*255}let r=new Dn(s,e,e,un,cn);return r.wrapS=An,r.wrapT=An,r.needsUpdate=!0,r}};Qo.OUTPUT={Off:-1,Default:0,Diffuse:1,Depth:2,Normal:3,AO:4,Denoise:5};var hm={name:"LuminosityHighPassShader",uniforms:{tDiffuse:{value:null},luminosityThreshold:{value:1},smoothWidth:{value:1},defaultColor:{value:new Pe(0)},defaultOpacity:{value:0}},vertexShader:`

		varying vec2 vUv;

		void main() {

			vUv = uv;

			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

		}`,fragmentShader:`

		uniform sampler2D tDiffuse;
		uniform vec3 defaultColor;
		uniform float defaultOpacity;
		uniform float luminosityThreshold;
		uniform float smoothWidth;

		varying vec2 vUv;

		void main() {

			vec4 texel = texture2D( tDiffuse, vUv );

			float v = luminance( texel.xyz );

			vec4 outputColor = vec4( defaultColor.rgb, defaultOpacity );

			float alpha = smoothstep( luminosityThreshold, luminosityThreshold + smoothWidth, v );

			gl_FragColor = mix( outputColor, texel, alpha );

		}`};var Dr=class i extends xn{constructor(e,t=1,n,s){super(),this.strength=t,this.radius=n,this.threshold=s,this.resolution=e!==void 0?new Fe(e.x,e.y):new Fe(256,256),this.clearColor=new Pe(0,0,0),this.needsSwap=!1,this.renderTargetsHorizontal=[],this.renderTargetsVertical=[],this.nMips=5;let r=Math.round(this.resolution.x/2),o=Math.round(this.resolution.y/2);this.renderTargetBright=new Tt(r,o,{type:Mt,depthBuffer:!1}),this.renderTargetBright.texture.name="UnrealBloomPass.bright",this.renderTargetBright.texture.generateMipmaps=!1;for(let u=0;u<this.nMips;u++){let h=new Tt(r,o,{type:Mt,depthBuffer:!1});h.texture.name="UnrealBloomPass.h"+u,h.texture.generateMipmaps=!1,this.renderTargetsHorizontal.push(h);let f=new Tt(r,o,{type:Mt,depthBuffer:!1});f.texture.name="UnrealBloomPass.v"+u,f.texture.generateMipmaps=!1,this.renderTargetsVertical.push(f),r=Math.round(r/2),o=Math.round(o/2)}let a=hm;this.highPassUniforms=Xt.clone(a.uniforms),this.highPassUniforms.luminosityThreshold.value=s,this.highPassUniforms.smoothWidth.value=.01,this.materialHighPassFilter=new vt({uniforms:this.highPassUniforms,vertexShader:a.vertexShader,fragmentShader:a.fragmentShader}),this.separableBlurMaterials=[];let l=[6,10,14,18,22];r=Math.round(this.resolution.x/2),o=Math.round(this.resolution.y/2);for(let u=0;u<this.nMips;u++)this.separableBlurMaterials.push(this._getSeparableBlurMaterial(l[u])),this.separableBlurMaterials[u].uniforms.invSize.value=new Fe(1/r,1/o),r=Math.round(r/2),o=Math.round(o/2);this.compositeMaterial=this._getCompositeMaterial(this.nMips),this.compositeMaterial.uniforms.blurTexture1.value=this.renderTargetsVertical[0].texture,this.compositeMaterial.uniforms.blurTexture2.value=this.renderTargetsVertical[1].texture,this.compositeMaterial.uniforms.blurTexture3.value=this.renderTargetsVertical[2].texture,this.compositeMaterial.uniforms.blurTexture4.value=this.renderTargetsVertical[3].texture,this.compositeMaterial.uniforms.blurTexture5.value=this.renderTargetsVertical[4].texture,this.compositeMaterial.uniforms.bloomStrength.value=t,this.compositeMaterial.uniforms.bloomRadius.value=.1;let c=[1,.8,.6,.4,.2];this.compositeMaterial.uniforms.bloomFactors.value=c,this.bloomTintColors=[new D(1,1,1),new D(1,1,1),new D(1,1,1),new D(1,1,1),new D(1,1,1)],this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,this.copyUniforms=Xt.clone(Ei.uniforms),this.blendMaterial=new vt({uniforms:this.copyUniforms,vertexShader:Ei.vertexShader,fragmentShader:Ei.fragmentShader,premultipliedAlpha:!0,blending:go,depthTest:!1,depthWrite:!1,transparent:!0}),this._oldClearColor=new Pe,this._oldClearAlpha=1,this._basic=new Rn,this._fsQuad=new $n(null)}dispose(){for(let e=0;e<this.renderTargetsHorizontal.length;e++)this.renderTargetsHorizontal[e].dispose();for(let e=0;e<this.renderTargetsVertical.length;e++)this.renderTargetsVertical[e].dispose();this.renderTargetBright.dispose();for(let e=0;e<this.separableBlurMaterials.length;e++)this.separableBlurMaterials[e].dispose();this.compositeMaterial.dispose(),this.blendMaterial.dispose(),this._basic.dispose(),this._fsQuad.dispose()}setSize(e,t){let n=Math.round(e/2),s=Math.round(t/2);this.renderTargetBright.setSize(n,s);for(let r=0;r<this.nMips;r++)this.renderTargetsHorizontal[r].setSize(n,s),this.renderTargetsVertical[r].setSize(n,s),this.separableBlurMaterials[r].uniforms.invSize.value=new Fe(1/n,1/s),n=Math.round(n/2),s=Math.round(s/2)}render(e,t,n,s,r){e.getClearColor(this._oldClearColor),this._oldClearAlpha=e.getClearAlpha();let o=e.autoClear;e.autoClear=!1,e.setClearColor(this.clearColor,0),r&&e.state.buffers.stencil.setTest(!1),this.renderToScreen&&(this._fsQuad.material=this._basic,this._basic.map=n.texture,e.setRenderTarget(null),e.clear(),this._fsQuad.render(e)),this.highPassUniforms.tDiffuse.value=n.texture,this.highPassUniforms.luminosityThreshold.value=this.threshold,this._fsQuad.material=this.materialHighPassFilter,e.setRenderTarget(this.renderTargetBright),e.clear(),this._fsQuad.render(e);let a=this.renderTargetBright;for(let l=0;l<this.nMips;l++)this._fsQuad.material=this.separableBlurMaterials[l],this.separableBlurMaterials[l].uniforms.colorTexture.value=a.texture,this.separableBlurMaterials[l].uniforms.direction.value=i.BlurDirectionX,e.setRenderTarget(this.renderTargetsHorizontal[l]),e.clear(),this._fsQuad.render(e),this.separableBlurMaterials[l].uniforms.colorTexture.value=this.renderTargetsHorizontal[l].texture,this.separableBlurMaterials[l].uniforms.direction.value=i.BlurDirectionY,e.setRenderTarget(this.renderTargetsVertical[l]),e.clear(),this._fsQuad.render(e),a=this.renderTargetsVertical[l];this._fsQuad.material=this.compositeMaterial,this.compositeMaterial.uniforms.bloomStrength.value=this.strength,this.compositeMaterial.uniforms.bloomRadius.value=this.radius,this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,e.setRenderTarget(this.renderTargetsHorizontal[0]),e.clear(),this._fsQuad.render(e),this._fsQuad.material=this.blendMaterial,this.copyUniforms.tDiffuse.value=this.renderTargetsHorizontal[0].texture,r&&e.state.buffers.stencil.setTest(!0),this.renderToScreen?(e.setRenderTarget(null),this._fsQuad.render(e)):(e.setRenderTarget(n),this._fsQuad.render(e)),e.setClearColor(this._oldClearColor,this._oldClearAlpha),e.autoClear=o}_getSeparableBlurMaterial(e){let t=[],n=e/3;for(let o=0;o<e;o++)t.push(.39894*Math.exp(-.5*o*o/(n*n))/n);let s=[],r=[];for(let o=1;o<e;o+=2){let a=t[o],l=o+1<e?t[o+1]:0,c=a+l;s.push((o*a+(o+1)*l)/c),r.push(c)}return new vt({defines:{KERNEL_PAIRS:s.length},uniforms:{colorTexture:{value:null},invSize:{value:new Fe(.5,.5)},direction:{value:new Fe(.5,.5)},centerWeight:{value:t[0]},gaussianOffsets:{value:s},gaussianWeights:{value:r}},vertexShader:`

				varying vec2 vUv;

				void main() {

					vUv = uv;
					gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

				}`,fragmentShader:`

				#include <common>

				varying vec2 vUv;

				uniform sampler2D colorTexture;
				uniform vec2 invSize;
				uniform vec2 direction;
				uniform float centerWeight;
				uniform float gaussianOffsets[KERNEL_PAIRS];
				uniform float gaussianWeights[KERNEL_PAIRS];

				void main() {

					vec3 diffuseSum = texture2D( colorTexture, vUv ).rgb * centerWeight;

					for ( int i = 0; i < KERNEL_PAIRS; i ++ ) {

						vec2 uvOffset = direction * invSize * gaussianOffsets[ i ];
						vec3 sample1 = texture2D( colorTexture, vUv + uvOffset ).rgb;
						vec3 sample2 = texture2D( colorTexture, vUv - uvOffset ).rgb;
						diffuseSum += ( sample1 + sample2 ) * gaussianWeights[ i ];

					}

					gl_FragColor = vec4( diffuseSum, 1.0 );

				}`})}_getCompositeMaterial(e){return new vt({defines:{NUM_MIPS:e},uniforms:{blurTexture1:{value:null},blurTexture2:{value:null},blurTexture3:{value:null},blurTexture4:{value:null},blurTexture5:{value:null},bloomStrength:{value:1},bloomFactors:{value:null},bloomTintColors:{value:null},bloomRadius:{value:0}},vertexShader:`

				varying vec2 vUv;

				void main() {

					vUv = uv;
					gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

				}`,fragmentShader:`

				varying vec2 vUv;

				uniform sampler2D blurTexture1;
				uniform sampler2D blurTexture2;
				uniform sampler2D blurTexture3;
				uniform sampler2D blurTexture4;
				uniform sampler2D blurTexture5;
				uniform float bloomStrength;
				uniform float bloomRadius;
				uniform float bloomFactors[NUM_MIPS];
				uniform vec3 bloomTintColors[NUM_MIPS];

				float lerpBloomFactor( const in float factor ) {

					float mirrorFactor = 1.2 - factor;
					return mix( factor, mirrorFactor, bloomRadius );

				}

				void main() {

					// 3.0 for backwards compatibility with previous alpha-based intensity
					vec3 bloom = 3.0 * bloomStrength * (
						lerpBloomFactor( bloomFactors[ 0 ] ) * bloomTintColors[ 0 ] * texture2D( blurTexture1, vUv ).rgb +
						lerpBloomFactor( bloomFactors[ 1 ] ) * bloomTintColors[ 1 ] * texture2D( blurTexture2, vUv ).rgb +
						lerpBloomFactor( bloomFactors[ 2 ] ) * bloomTintColors[ 2 ] * texture2D( blurTexture3, vUv ).rgb +
						lerpBloomFactor( bloomFactors[ 3 ] ) * bloomTintColors[ 3 ] * texture2D( blurTexture4, vUv ).rgb +
						lerpBloomFactor( bloomFactors[ 4 ] ) * bloomTintColors[ 4 ] * texture2D( blurTexture5, vUv ).rgb
					);

					float bloomAlpha = max( bloom.r, max( bloom.g, bloom.b ) );
					gl_FragColor = vec4( bloom, bloomAlpha );

				}`})}};Dr.BlurDirectionX=new Fe(1,0);Dr.BlurDirectionY=new Fe(0,1);var $o={name:"OutputShader",uniforms:{tDiffuse:{value:null},toneMappingExposure:{value:1}},vertexShader:`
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

		#include <tonemapping_pars_fragment>
		#include <colorspace_pars_fragment>

		varying vec2 vUv;

		void main() {

			gl_FragColor = texture2D( tDiffuse, vUv );

			// tone mapping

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

			// color space

			#ifdef SRGB_TRANSFER

				gl_FragColor = sRGBTransferOETF( gl_FragColor );

			#endif

		}`};var Dc=class extends xn{constructor(){super(),this.isOutputPass=!0,this.uniforms=Xt.clone($o.uniforms),this.material=new mr({name:$o.name,uniforms:this.uniforms,vertexShader:$o.vertexShader,fragmentShader:$o.fragmentShader}),this._fsQuad=new $n(this.material),this._outputColorSpace=null,this._toneMapping=null}render(e,t,n){this.uniforms.tDiffuse.value=n.texture,this.uniforms.toneMappingExposure.value=e.toneMappingExposure,(this._outputColorSpace!==e.outputColorSpace||this._toneMapping!==e.toneMapping)&&(this._outputColorSpace=e.outputColorSpace,this._toneMapping=e.toneMapping,this.material.defines={},mt.getTransfer(this._outputColorSpace)===wt&&(this.material.defines.SRGB_TRANSFER=""),this._toneMapping===yo?this.material.defines.LINEAR_TONE_MAPPING="":this._toneMapping===_o?this.material.defines.REINHARD_TONE_MAPPING="":this._toneMapping===Mo?this.material.defines.CINEON_TONE_MAPPING="":this._toneMapping===Cs?this.material.defines.ACES_FILMIC_TONE_MAPPING="":this._toneMapping===bo?this.material.defines.AGX_TONE_MAPPING="":this._toneMapping===wo?this.material.defines.NEUTRAL_TONE_MAPPING="":this._toneMapping===So&&(this.material.defines.CUSTOM_TONE_MAPPING=""),this.material.needsUpdate=!0),this.renderToScreen===!0?(e.setRenderTarget(null),this._fsQuad.render(e)):(e.setRenderTarget(t),this.clear&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),this._fsQuad.render(e))}dispose(){this.material.dispose(),this._fsQuad.dispose()}};var ea={name:"SMAAEdgesShader",defines:{SMAA_THRESHOLD:"0.1"},uniforms:{tDiffuse:{value:null},resolution:{value:new Fe(1/1024,1/512)}},vertexShader:`

		uniform vec2 resolution;

		varying vec2 vUv;
		varying vec4 vOffset[ 3 ];

		void SMAAEdgeDetectionVS( vec2 texcoord ) {
			vOffset[ 0 ] = texcoord.xyxy + resolution.xyxy * vec4( -1.0, 0.0, 0.0,  1.0 ); // WebGL port note: Changed sign in W component
			vOffset[ 1 ] = texcoord.xyxy + resolution.xyxy * vec4(  1.0, 0.0, 0.0, -1.0 ); // WebGL port note: Changed sign in W component
			vOffset[ 2 ] = texcoord.xyxy + resolution.xyxy * vec4( -2.0, 0.0, 0.0,  2.0 ); // WebGL port note: Changed sign in W component
		}

		void main() {

			vUv = uv;

			SMAAEdgeDetectionVS( vUv );

			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

		}`,fragmentShader:`

		uniform sampler2D tDiffuse;

		varying vec2 vUv;
		varying vec4 vOffset[ 3 ];

		vec4 SMAAColorEdgeDetectionPS( vec2 texcoord, vec4 offset[3], sampler2D colorTex ) {
			vec2 threshold = vec2( SMAA_THRESHOLD, SMAA_THRESHOLD );

			// Calculate color deltas:
			vec4 delta;
			vec3 C = texture2D( colorTex, texcoord ).rgb;

			vec3 Cleft = texture2D( colorTex, offset[0].xy ).rgb;
			vec3 t = abs( C - Cleft );
			delta.x = max( max( t.r, t.g ), t.b );

			vec3 Ctop = texture2D( colorTex, offset[0].zw ).rgb;
			t = abs( C - Ctop );
			delta.y = max( max( t.r, t.g ), t.b );

			// We do the usual threshold:
			vec2 edges = step( threshold, delta.xy );

			// Then discard if there is no edge:
			if ( dot( edges, vec2( 1.0, 1.0 ) ) == 0.0 )
				discard;

			// Calculate right and bottom deltas:
			vec3 Cright = texture2D( colorTex, offset[1].xy ).rgb;
			t = abs( C - Cright );
			delta.z = max( max( t.r, t.g ), t.b );

			vec3 Cbottom  = texture2D( colorTex, offset[1].zw ).rgb;
			t = abs( C - Cbottom );
			delta.w = max( max( t.r, t.g ), t.b );

			// Calculate the maximum delta in the direct neighborhood:
			float maxDelta = max( max( max( delta.x, delta.y ), delta.z ), delta.w );

			// Calculate left-left and top-top deltas:
			vec3 Cleftleft  = texture2D( colorTex, offset[2].xy ).rgb;
			t = abs( C - Cleftleft );
			delta.z = max( max( t.r, t.g ), t.b );

			vec3 Ctoptop = texture2D( colorTex, offset[2].zw ).rgb;
			t = abs( C - Ctoptop );
			delta.w = max( max( t.r, t.g ), t.b );

			// Calculate the final maximum delta:
			maxDelta = max( max( maxDelta, delta.z ), delta.w );

			// Local contrast adaptation in action:
			edges.xy *= step( 0.5 * maxDelta, delta.xy );

			return vec4( edges, 0.0, 0.0 );
		}

		void main() {

			gl_FragColor = SMAAColorEdgeDetectionPS( vUv, vOffset, tDiffuse );

		}`},ta={name:"SMAAWeightsShader",defines:{SMAA_MAX_SEARCH_STEPS:"8",SMAA_AREATEX_MAX_DISTANCE:"16",SMAA_AREATEX_PIXEL_SIZE:"( 1.0 / vec2( 160.0, 560.0 ) )",SMAA_AREATEX_SUBTEX_SIZE:"( 1.0 / 7.0 )"},uniforms:{tDiffuse:{value:null},tArea:{value:null},tSearch:{value:null},resolution:{value:new Fe(1/1024,1/512)}},vertexShader:`

		uniform vec2 resolution;

		varying vec2 vUv;
		varying vec4 vOffset[ 3 ];
		varying vec2 vPixcoord;

		void SMAABlendingWeightCalculationVS( vec2 texcoord ) {
			vPixcoord = texcoord / resolution;

			// We will use these offsets for the searches later on (see @PSEUDO_GATHER4):
			vOffset[ 0 ] = texcoord.xyxy + resolution.xyxy * vec4( -0.25, 0.125, 1.25, 0.125 ); // WebGL port note: Changed sign in Y and W components
			vOffset[ 1 ] = texcoord.xyxy + resolution.xyxy * vec4( -0.125, 0.25, -0.125, -1.25 ); // WebGL port note: Changed sign in Y and W components

			// And these for the searches, they indicate the ends of the loops:
			vOffset[ 2 ] = vec4( vOffset[ 0 ].xz, vOffset[ 1 ].yw ) + vec4( -2.0, 2.0, -2.0, 2.0 ) * resolution.xxyy * float( SMAA_MAX_SEARCH_STEPS );

		}

		void main() {

			vUv = uv;

			SMAABlendingWeightCalculationVS( vUv );

			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

		}`,fragmentShader:`

		#define SMAASampleLevelZeroOffset( tex, coord, offset ) texture2D( tex, coord + float( offset ) * resolution, 0.0 )

		uniform sampler2D tDiffuse;
		uniform sampler2D tArea;
		uniform sampler2D tSearch;
		uniform vec2 resolution;

		varying vec2 vUv;
		varying vec4 vOffset[3];
		varying vec2 vPixcoord;

		#if __VERSION__ == 100
		vec2 round( vec2 x ) {
			return sign( x ) * floor( abs( x ) + 0.5 );
		}
		#endif

		float SMAASearchLength( sampler2D searchTex, vec2 e, float bias, float scale ) {
			// Not required if searchTex accesses are set to point:
			// float2 SEARCH_TEX_PIXEL_SIZE = 1.0 / float2(66.0, 33.0);
			// e = float2(bias, 0.0) + 0.5 * SEARCH_TEX_PIXEL_SIZE +
			//     e * float2(scale, 1.0) * float2(64.0, 32.0) * SEARCH_TEX_PIXEL_SIZE;
			e.r = bias + e.r * scale;
			return 255.0 * texture2D( searchTex, e, 0.0 ).r;
		}

		float SMAASearchXLeft( sampler2D edgesTex, sampler2D searchTex, vec2 texcoord, float end ) {
			/**
				* @PSEUDO_GATHER4
				* This texcoord has been offset by (-0.25, -0.125) in the vertex shader to
				* sample between edge, thus fetching four edges in a row.
				* Sampling with different offsets in each direction allows to disambiguate
				* which edges are active from the four fetched ones.
				*/
			vec2 e = vec2( 0.0, 1.0 );

			for ( int i = 0; i < SMAA_MAX_SEARCH_STEPS; i ++ ) { // WebGL port note: Changed while to for
				e = texture2D( edgesTex, texcoord, 0.0 ).rg;
				texcoord -= vec2( 2.0, 0.0 ) * resolution;
				if ( ! ( texcoord.x > end && e.g > 0.8281 && e.r == 0.0 ) ) break;
			}

			// We correct the previous (-0.25, -0.125) offset we applied:
			texcoord.x += 0.25 * resolution.x;

			// The searches are bias by 1, so adjust the coords accordingly:
			texcoord.x += resolution.x;

			// Disambiguate the length added by the last step:
			texcoord.x += 2.0 * resolution.x; // Undo last step
			texcoord.x -= resolution.x * SMAASearchLength(searchTex, e, 0.0, 0.5);

			return texcoord.x;
		}

		float SMAASearchXRight( sampler2D edgesTex, sampler2D searchTex, vec2 texcoord, float end ) {
			vec2 e = vec2( 0.0, 1.0 );

			for ( int i = 0; i < SMAA_MAX_SEARCH_STEPS; i ++ ) { // WebGL port note: Changed while to for
				e = texture2D( edgesTex, texcoord, 0.0 ).rg;
				texcoord += vec2( 2.0, 0.0 ) * resolution;
				if ( ! ( texcoord.x < end && e.g > 0.8281 && e.r == 0.0 ) ) break;
			}

			texcoord.x -= 0.25 * resolution.x;
			texcoord.x -= resolution.x;
			texcoord.x -= 2.0 * resolution.x;
			texcoord.x += resolution.x * SMAASearchLength( searchTex, e, 0.5, 0.5 );

			return texcoord.x;
		}

		float SMAASearchYUp( sampler2D edgesTex, sampler2D searchTex, vec2 texcoord, float end ) {
			vec2 e = vec2( 1.0, 0.0 );

			for ( int i = 0; i < SMAA_MAX_SEARCH_STEPS; i ++ ) { // WebGL port note: Changed while to for
				e = texture2D( edgesTex, texcoord, 0.0 ).rg;
				texcoord += vec2( 0.0, 2.0 ) * resolution; // WebGL port note: Changed sign
				if ( ! ( texcoord.y > end && e.r > 0.8281 && e.g == 0.0 ) ) break;
			}

			texcoord.y -= 0.25 * resolution.y; // WebGL port note: Changed sign
			texcoord.y -= resolution.y; // WebGL port note: Changed sign
			texcoord.y -= 2.0 * resolution.y; // WebGL port note: Changed sign
			texcoord.y += resolution.y * SMAASearchLength( searchTex, e.gr, 0.0, 0.5 ); // WebGL port note: Changed sign

			return texcoord.y;
		}

		float SMAASearchYDown( sampler2D edgesTex, sampler2D searchTex, vec2 texcoord, float end ) {
			vec2 e = vec2( 1.0, 0.0 );

			for ( int i = 0; i < SMAA_MAX_SEARCH_STEPS; i ++ ) { // WebGL port note: Changed while to for
				e = texture2D( edgesTex, texcoord, 0.0 ).rg;
				texcoord -= vec2( 0.0, 2.0 ) * resolution; // WebGL port note: Changed sign
				if ( ! ( texcoord.y < end && e.r > 0.8281 && e.g == 0.0 ) ) break;
			}

			texcoord.y += 0.25 * resolution.y; // WebGL port note: Changed sign
			texcoord.y += resolution.y; // WebGL port note: Changed sign
			texcoord.y += 2.0 * resolution.y; // WebGL port note: Changed sign
			texcoord.y -= resolution.y * SMAASearchLength( searchTex, e.gr, 0.5, 0.5 ); // WebGL port note: Changed sign

			return texcoord.y;
		}

		vec2 SMAAArea( sampler2D areaTex, vec2 dist, float e1, float e2, float offset ) {
			// Rounding prevents precision errors of bilinear filtering:
			vec2 texcoord = float( SMAA_AREATEX_MAX_DISTANCE ) * round( 4.0 * vec2( e1, e2 ) ) + dist;

			// We do a scale and bias for mapping to texel space:
			texcoord = SMAA_AREATEX_PIXEL_SIZE * texcoord + ( 0.5 * SMAA_AREATEX_PIXEL_SIZE );

			// Move to proper place, according to the subpixel offset:
			texcoord.y += SMAA_AREATEX_SUBTEX_SIZE * offset;

			return texture2D( areaTex, texcoord, 0.0 ).rg;
		}

		vec4 SMAABlendingWeightCalculationPS( vec2 texcoord, vec2 pixcoord, vec4 offset[ 3 ], sampler2D edgesTex, sampler2D areaTex, sampler2D searchTex, ivec4 subsampleIndices ) {
			vec4 weights = vec4( 0.0, 0.0, 0.0, 0.0 );

			vec2 e = texture2D( edgesTex, texcoord ).rg;

			if ( e.g > 0.0 ) { // Edge at north
				vec2 d;

				// Find the distance to the left:
				vec2 coords;
				coords.x = SMAASearchXLeft( edgesTex, searchTex, offset[ 0 ].xy, offset[ 2 ].x );
				coords.y = offset[ 1 ].y; // offset[1].y = texcoord.y - 0.25 * resolution.y (@CROSSING_OFFSET)
				d.x = coords.x;

				// Now fetch the left crossing edges, two at a time using bilinear
				// filtering. Sampling at -0.25 (see @CROSSING_OFFSET) enables to
				// discern what value each edge has:
				float e1 = texture2D( edgesTex, coords, 0.0 ).r;

				// Find the distance to the right:
				coords.x = SMAASearchXRight( edgesTex, searchTex, offset[ 0 ].zw, offset[ 2 ].y );
				d.y = coords.x;

				// We want the distances to be in pixel units (doing this here allow to
				// better interleave arithmetic and memory accesses):
				d = d / resolution.x - pixcoord.x;

				// SMAAArea below needs a sqrt, as the areas texture is compressed
				// quadratically:
				vec2 sqrt_d = sqrt( abs( d ) );

				// Fetch the right crossing edges:
				coords.y -= 1.0 * resolution.y; // WebGL port note: Added
				float e2 = SMAASampleLevelZeroOffset( edgesTex, coords, ivec2( 1, 0 ) ).r;

				// Ok, we know how this pattern looks like, now it is time for getting
				// the actual area:
				weights.rg = SMAAArea( areaTex, sqrt_d, e1, e2, float( subsampleIndices.y ) );
			}

			if ( e.r > 0.0 ) { // Edge at west
				vec2 d;

				// Find the distance to the top:
				vec2 coords;

				coords.y = SMAASearchYUp( edgesTex, searchTex, offset[ 1 ].xy, offset[ 2 ].z );
				coords.x = offset[ 0 ].x; // offset[1].x = texcoord.x - 0.25 * resolution.x;
				d.x = coords.y;

				// Fetch the top crossing edges:
				float e1 = texture2D( edgesTex, coords, 0.0 ).g;

				// Find the distance to the bottom:
				coords.y = SMAASearchYDown( edgesTex, searchTex, offset[ 1 ].zw, offset[ 2 ].w );
				d.y = coords.y;

				// We want the distances to be in pixel units:
				d = d / resolution.y - pixcoord.y;

				// SMAAArea below needs a sqrt, as the areas texture is compressed
				// quadratically:
				vec2 sqrt_d = sqrt( abs( d ) );

				// Fetch the bottom crossing edges:
				coords.y -= 1.0 * resolution.y; // WebGL port note: Added
				float e2 = SMAASampleLevelZeroOffset( edgesTex, coords, ivec2( 0, 1 ) ).g;

				// Get the area for this direction:
				weights.ba = SMAAArea( areaTex, sqrt_d, e1, e2, float( subsampleIndices.x ) );
			}

			return weights;
		}

		void main() {

			gl_FragColor = SMAABlendingWeightCalculationPS( vUv, vPixcoord, vOffset, tDiffuse, tArea, tSearch, ivec4( 0.0 ) );

		}`},Nc={name:"SMAABlendShader",uniforms:{tDiffuse:{value:null},tColor:{value:null},resolution:{value:new Fe(1/1024,1/512)}},vertexShader:`

		uniform vec2 resolution;

		varying vec2 vUv;
		varying vec4 vOffset[ 2 ];

		void SMAANeighborhoodBlendingVS( vec2 texcoord ) {
			vOffset[ 0 ] = texcoord.xyxy + resolution.xyxy * vec4( -1.0, 0.0, 0.0, 1.0 ); // WebGL port note: Changed sign in W component
			vOffset[ 1 ] = texcoord.xyxy + resolution.xyxy * vec4( 1.0, 0.0, 0.0, -1.0 ); // WebGL port note: Changed sign in W component
		}

		void main() {

			vUv = uv;

			SMAANeighborhoodBlendingVS( vUv );

			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

		}`,fragmentShader:`

		uniform sampler2D tDiffuse;
		uniform sampler2D tColor;
		uniform vec2 resolution;

		varying vec2 vUv;
		varying vec4 vOffset[ 2 ];

		vec4 SMAANeighborhoodBlendingPS( vec2 texcoord, vec4 offset[ 2 ], sampler2D colorTex, sampler2D blendTex ) {
			// Fetch the blending weights for current pixel:
			vec4 a;
			a.xz = texture2D( blendTex, texcoord ).xz;
			a.y = texture2D( blendTex, offset[ 1 ].zw ).g;
			a.w = texture2D( blendTex, offset[ 1 ].xy ).a;

			// Is there any blending weight with a value greater than 0.0?
			if ( dot(a, vec4( 1.0, 1.0, 1.0, 1.0 )) < 1e-5 ) {
				return texture2D( colorTex, texcoord, 0.0 );
			} else {
				// Up to 4 lines can be crossing a pixel (one through each edge). We
				// favor blending by choosing the line with the maximum weight for each
				// direction:
				vec2 offset;
				offset.x = a.a > a.b ? a.a : -a.b; // left vs. right
				offset.y = a.g > a.r ? -a.g : a.r; // top vs. bottom // WebGL port note: Changed signs

				// Then we go in the direction that has the maximum weight:
				if ( abs( offset.x ) > abs( offset.y )) { // horizontal vs. vertical
					offset.y = 0.0;
				} else {
					offset.x = 0.0;
				}

				// Fetch the opposite color and lerp by hand:
				vec4 C = texture2D( colorTex, texcoord, 0.0 );
				texcoord += sign( offset ) * resolution;
				vec4 Cop = texture2D( colorTex, texcoord, 0.0 );
				float s = abs( offset.x ) > abs( offset.y ) ? abs( offset.x ) : abs( offset.y );

				// WebGL port note: Added gamma correction
				C.xyz = pow(C.xyz, vec3(2.2));
				Cop.xyz = pow(Cop.xyz, vec3(2.2));
				vec4 mixed = mix(C, Cop, s);
				mixed.xyz = pow(mixed.xyz, vec3(1.0 / 2.2));

				return mixed;
			}
		}

		void main() {

			gl_FragColor = SMAANeighborhoodBlendingPS( vUv, vOffset, tColor, tDiffuse );

		}`};var Uc=class extends xn{constructor(){super(),this._edgesRT=new Tt(1,1,{depthBuffer:!1,type:Mt}),this._edgesRT.texture.name="SMAAPass.edges",this._weightsRT=new Tt(1,1,{depthBuffer:!1,type:Mt}),this._weightsRT.texture.name="SMAAPass.weights";let e=this,t=new Image;t.src=this._getAreaTexture(),t.onload=function(){e._areaTexture.needsUpdate=!0},this._areaTexture=new on,this._areaTexture.name="SMAAPass.area",this._areaTexture.image=t,this._areaTexture.minFilter=Nt,this._areaTexture.generateMipmaps=!1,this._areaTexture.flipY=!1;let n=new Image;n.src=this._getSearchTexture(),n.onload=function(){e._searchTexture.needsUpdate=!0},this._searchTexture=new on,this._searchTexture.name="SMAAPass.search",this._searchTexture.image=n,this._searchTexture.magFilter=Lt,this._searchTexture.minFilter=Lt,this._searchTexture.generateMipmaps=!1,this._searchTexture.flipY=!1,this._uniformsEdges=Xt.clone(ea.uniforms),this._materialEdges=new vt({defines:Object.assign({},ea.defines),uniforms:this._uniformsEdges,vertexShader:ea.vertexShader,fragmentShader:ea.fragmentShader}),this._uniformsWeights=Xt.clone(ta.uniforms),this._uniformsWeights.tDiffuse.value=this._edgesRT.texture,this._uniformsWeights.tArea.value=this._areaTexture,this._uniformsWeights.tSearch.value=this._searchTexture,this._materialWeights=new vt({defines:Object.assign({},ta.defines),uniforms:this._uniformsWeights,vertexShader:ta.vertexShader,fragmentShader:ta.fragmentShader}),this._uniformsBlend=Xt.clone(Nc.uniforms),this._uniformsBlend.tDiffuse.value=this._weightsRT.texture,this._materialBlend=new vt({uniforms:this._uniformsBlend,vertexShader:Nc.vertexShader,fragmentShader:Nc.fragmentShader}),this._fsQuad=new $n(null)}render(e,t,n){this._uniformsEdges.tDiffuse.value=n.texture,this._fsQuad.material=this._materialEdges,e.setRenderTarget(this._edgesRT),this.clear&&e.clear(),this._fsQuad.render(e),this._fsQuad.material=this._materialWeights,e.setRenderTarget(this._weightsRT),this.clear&&e.clear(),this._fsQuad.render(e),this._uniformsBlend.tColor.value=n.texture,this._fsQuad.material=this._materialBlend,this.renderToScreen?(e.setRenderTarget(null),this._fsQuad.render(e)):(e.setRenderTarget(t),this.clear&&e.clear(),this._fsQuad.render(e))}setSize(e,t){this._edgesRT.setSize(e,t),this._weightsRT.setSize(e,t),this._materialEdges.uniforms.resolution.value.set(1/e,1/t),this._materialWeights.uniforms.resolution.value.set(1/e,1/t),this._materialBlend.uniforms.resolution.value.set(1/e,1/t)}dispose(){this._edgesRT.dispose(),this._weightsRT.dispose(),this._areaTexture.dispose(),this._searchTexture.dispose(),this._materialEdges.dispose(),this._materialWeights.dispose(),this._materialBlend.dispose(),this._fsQuad.dispose()}_getAreaTexture(){return"data:image/png;base64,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"}_getSearchTexture(){return"data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAEIAAAAhCAAAAABIXyLAAAAAOElEQVRIx2NgGAWjYBSMglEwEICREYRgFBZBqDCSLA2MGPUIVQETE9iNUAqLR5gIeoQKRgwXjwAAGn4AtaFeYLEAAAAASUVORK5CYII="}};function I3(i){let e=i.getExtension("WEBGL_debug_renderer_info"),t=e?String(i.getParameter(e.UNMASKED_RENDERER_WEBGL)):"";return/apple/i.test(t)?!0:/iPad|iPhone/.test(navigator.userAgent)||/Macintosh/.test(navigator.userAgent)&&navigator.maxTouchPoints>1}function um(i){if(i.params.post===!1||i.quality.tier==="low")return null;let e=i.renderer,t=i.view,n=new Cc(e);n.addPass(new Pc(i.scene,i.camera));let s=i.params.ao??!I3(t.gl),r=null;if(s){r=new Qo(i.scene,i.camera,4,4,void 0,{radius:.5,distanceExponent:1.5,thickness:1.2,scale:1.2,samples:12,distanceFallOff:1,screenSpaceRadius:!1},{lumaPhi:10,depthPhi:2,normalPhi:3,radius:6,rings:2,samples:8}),n.addPass(r);let u=r._renderOverride.bind(r),h=[];r._renderOverride=(...f)=>{h.length=0,i.scene.traverse(d=>{d.userData.noAO&&d.visible&&(d.visible=!1,h.push(d))});try{u(...f)}finally{for(let d of h)d.visible=!0}}}let o=new Dr(new Fe(4,4),.15,.6,1);n.addPass(o),n.addPass(new Dc),n.addPass(new Uc),e.info.autoReset=!1;let a=0,l=0,c=0;return t.render=(u,h)=>{if(t.contextLost)return;e.info.reset(),t.resize();let f=t.cssSize;(f.width!==a||f.height!==l||t.pixelRatio!==c)&&(a=f.width,l=f.height,c=t.pixelRatio,n.setPixelRatio(c),n.setSize(a,l));let d=a/l;h.isPerspectiveCamera&&Math.abs(h.aspect-d)>1e-6&&(h.aspect=d,h.updateProjectionMatrix()),o.threshold=1/Math.max(.02,e.toneMappingExposure),n.render()},{composer:n,gtao:r,bloom:o}}function dm(){let i="return normalize( abs( fDet ) * surf_norm - vGrad );",e=["vec3 bumped = abs( fDet ) * surf_norm - vGrad;","		float bumpedLengthSq = dot( bumped, bumped );","		return ( bumpedLengthSq > 1e-12 && bumpedLengthSq < 1e12 ) ? bumped * inversesqrt( bumpedLengthSq ) : surf_norm;"].join(`
`),t=ct.bumpmap_pars_fragment;if(!t.includes(e)){if(!t.includes(i))throw new Error("three\uC758 bumpmap_pars_fragment \uBAA8\uC591\uC774 \uBC14\uB00C\uC5B4\uC11C \uACE0\uCE60 \uC790\uB9AC\uB97C \uCC3E\uC9C0 \uBABB\uD588\uC5B4\uC694.");ct.bumpmap_pars_fragment=t.replace(i,e)}}function L3(i){let e=i>>>0||1;return()=>(e=e*1664525+1013904223>>>0)/4294967296}function D3(i,e,t){let n=L3(t),s=new Float32Array(e*e);for(let a=0;a<s.length;a++)s[a]=n();let r=new Float32Array(i*i),o=a=>a*a*(3-2*a);for(let a=0;a<i;a++){let l=a/i*e,c=Math.floor(l),u=o(l-c),h=(c+1)%e;for(let f=0;f<i;f++){let d=f/i*e,p=Math.floor(d),v=o(d-p),m=(p+1)%e,x=s[c*e+p],y=s[c*e+m],M=s[h*e+p],S=s[h*e+m];r[a*i+f]=x+(y-x)*v+(M-x)*u+(x-y-M+S)*v*u}}return r}function Oc(i,e,t,n){let s=new Float32Array(i*i),r=.5,o=0;for(let a=0;a<t;a++){let l=D3(i,e<<a,n+a*17);for(let c=0;c<s.length;c++)s[c]+=l[c]*r;o+=r,r*=.5}for(let a=0;a<s.length;a++)s[a]/=o;return s}function sd(i,e,t){let n=document.createElement("canvas");n.width=n.height=i;let s=n.getContext("2d"),r=s.createImageData(i,i);for(let a=0;a<i*i;a++){let l=Math.max(0,Math.min(255,Math.round(e(a)*255)));r.data[a*4]=r.data[a*4+1]=r.data[a*4+2]=l,r.data[a*4+3]=255}s.putImageData(r,0,0);let o=new Pn(n);return o.wrapS=o.wrapT=An,o.colorSpace=ci,o.anisotropy=4,o.repeat.set(1/t,1/t),o}function fm(i){if(typeof document>"u")return;let e=(d,p)=>{let v=i.get(d);Object.assign(v,p),v.needsUpdate=!0},t=Oc(512,96,2,11),n=Oc(512,8,2,12),s=sd(512,d=>.5+(t[d]-.5)*.9+(n[d]-.5)*.25,.5);e("wall",{bumpMap:s,bumpScale:.5}),e("ceiling",{bumpMap:s,bumpScale:.18});let r=Oc(256,40,2,21),o=sd(256,d=>.5+(r[d]-.5)*.6,.3);for(let d of["doorLeaf","doorFrame","baseboard","moulding"])e(d,{bumpMap:o,bumpScale:.35});e("furnitureWhite",{bumpMap:o,bumpScale:.15});let a=1024,l=160,c=Oc(a,3,3,31),u=sd(a,d=>{let p=d%a,v=d/a|0,m=Math.sin(p/a*Math.PI*2*l)*Math.sin(v/a*Math.PI*2*l);return .5+(c[d]-.5)*.85+m*.07},1);e("bedding",{bumpMap:u,bumpScale:5,roughness:.96}),e("pillow",{bumpMap:u,bumpScale:4,roughness:.96}),e("mattress",{bumpMap:u,bumpScale:1.5}),e("chairFabric",{bumpMap:u,bumpScale:1.5});let h=Xp();i.get("floor").color.set(16777215),e("floor",{map:h.map,bumpMap:h.bump,bumpScale:1.2,roughnessMap:h.roughness,roughness:1})}var na=window.__errors=[];window.addEventListener("error",i=>na.push(String(i.message||i.error)));window.addEventListener("unhandledrejection",i=>na.push(String(i.reason)));var us=document.getElementById("boot");function N3(){let i=a0(o0(location.search,location.hash)),e=document.getElementById("view");dm();let t=N0({canvas:e,params:i});fm(t.materials),t.post=um(t),(i.debug||i.capture)&&(window.__room=t);let n=[];for(let d of[Ac,Sc,...Wp]){let p;try{p=d.create(t)}catch(v){if(d===Ac||d===Sc)throw v;na.push("\uBB3C\uAC74 \uD558\uB098\uB97C \uB9CC\uB4E4\uC9C0 \uBABB\uD588\uC5B4\uC694: "+String(v&&v.stack?v.stack:v));continue}p&&(p.object3d&&t.scene.add(p.object3d),n.push(p))}let s=i.cam?t.layout.CAPTURE_SPOTS.find(d=>d.id===i.cam):null;if(s){let d=new D(s.look[0]-s.pos[0],s.look[1]-s.pos[1],s.look[2]-s.pos[2]).normalize(),p={x:s.pos[0],z:s.pos[2],yaw:Math.atan2(-d.x,-d.z),pitch:Math.asin(d.y)};t.player.setPose(p),i.capture&&(t.camera.position.set(...s.pos),t.camera.fov=s.fov??du,t.camera.updateProjectionMatrix())}let r=[...i.warnings];i.cam&&!s&&r.push(`cam=${i.cam} \uC790\uB9AC\uB97C \uBAB0\uB77C\uC694(${t.layout.CAPTURE_SPOTS.map(d=>d.id).join(", ")} \uAC00\uC6B4\uB370 \uD558\uB098).`),r.length&&t.hud.toast(r.join(`
`),6e3),window.addEventListener("hashchange",()=>location.reload());let o=i.debug?U3(t):null,a=performance.now(),l=0,c=a;function u(d){requestAnimationFrame(u);let p=Math.min(.1,Math.max(0,(d-a)/1e3)),v=d-a;a=d;try{t.time.update(p),t.weather.update(p);for(let m of n)m.update?.(p);t.player.update(p),s&&i.capture&&t.camera.position.set(...s.pos);for(let m of n)m.afterPlayer?.(p);t.runUpdaters(p),t.interact.update?.(p),t.hud.update(p)}catch(m){f(m)}try{t.view.render(t.scene,t.camera)}catch(m){f(m)}t.gi?.busy||t.view.adapt(v),o?.(v),l++,l===2&&us&&(us.classList.add("done"),setTimeout(()=>us.remove(),600)),i.capture&&!window.__captureReady&&l>=6&&t.busyCount===0&&(window.__captureInfo={spot:i.cam,time:p0(t.time.now()),sun:{azimuth:t.sun.azimuth,elevation:t.sun.elevation},...t.view.stats(),settleMs:Math.round(d-c)},window.__captureReady=!0)}let h=0;function f(d){h++,h<=3&&na.push(String(d&&d.stack?d.stack:d)),us&&!us.classList.contains("done")&&(us.textContent=`\uBC29\uC744 \uADF8\uB9AC\uB294 \uB370 \uBB38\uC81C\uAC00 \uC0DD\uACBC\uC5B4\uC694.
`+String(d&&d.message?d.message:d))}requestAnimationFrame(u)}function U3(i){let e=document.createElement("pre");e.style.cssText="position:fixed;left:calc(8px + env(safe-area-inset-left,0px));top:calc(76px + env(safe-area-inset-top,0px));margin:0;padding:8px 10px;background:rgba(0,0,0,0.6);color:#e8f0e8;font:11px/1.45 ui-monospace,Menlo,monospace;border-radius:8px;pointer-events:none;z-index:9;white-space:pre-wrap;max-width:70vw",document.body.appendChild(e);let t=i.view.gl,n=t.getExtension("WEBGL_debug_renderer_info"),s=n?t.getParameter(n.UNMASKED_RENDERER_WEBGL):t.getParameter(t.RENDERER),r=c=>t.getExtension(c)?"\uB428":"\uC548 \uB428",o=0,a=0,l=0;return c=>{if(o+=c,a++,o<500)return;let u=o/a;o=0,a=0;let h=i.view.stats(),f=i.player.getPose();e.textContent=[`\uADF8\uB9AC\uB294 \uC7A5\uCE58: ${s}`,`\uD55C \uC7A5 ${u.toFixed(1)} ms (\uCD08\uB2F9 ${(1e3/u).toFixed(0)}\uC7A5) \xB7 \uD654\uC18C \uBC30\uC728 ${i.view.pixelRatio.toFixed(2)} \xB7 \uD488\uC9C8 ${i.quality.tier}`,`\uADF8\uB9AC\uAE30 ${h.calls}\uBC88 \xB7 \uC0BC\uAC01\uD615 ${h.triangles} \xB7 \uC9C8\uAC10 ${h.textures} \xB7 \uC170\uC774\uB354 ${h.programs}`,`\uC2DC\uAC01 ${f0(i.time.now(),!0)} \xB7 \uD574 \uBC29\uC704\uAC01 ${i.sun.azimuth.toFixed(1)}\xB0 \uACE0\uB3C4 ${i.sun.elevation.toFixed(1)}\xB0`,`\uAD6C\uB984 ${Math.round(i.weather.cover*100)}% (\uB0AE\uC740 ${Math.round(i.weather.low*100)} \xB7 \uC911\uAC04 ${Math.round(i.weather.mid*100)} \xB7 \uB192\uC740 ${Math.round(i.weather.high*100)}) \xB7 \uBC14\uB78C ${i.weather.windSpeed.toFixed(1)} m/s ${Math.round(i.weather.windDir)}\xB0 \xB7 ${{live:"\uC2E4\uC81C \uB0A0\uC528",param:"\uC8FC\uC18C \uAC12",default:"\uBC1B\uC544 \uC624\uC9C0 \uBABB\uD568(\uAE30\uBCF8\uAC12)"}[i.weather.source]}`,`\uC790\uB9AC x ${f.x.toFixed(2)} z ${f.z.toFixed(2)} \xB7 \uBC29\uD5A5 ${(f.yaw*180/Math.PI).toFixed(0)}\xB0`,`float \uADF8\uB9AC\uAE30 ${r("EXT_color_buffer_float")} \xB7 half float \uADF8\uB9AC\uAE30 ${r("EXT_color_buffer_half_float")} \xB7 float \uBD80\uB4DC\uB7FD\uAC8C ${r("OES_texture_float_linear")}`,`\uBC18\uC0AC\uAD11 ${i.gi?(i.gi.half?"\uCF2C(half float)":"\uCF2C")+" \xB7 \uCE21\uC815\uC810 "+i.gi.probes+(i.gi.pending?" \xB7 \uACC4\uC0B0 \uC911(\uB0A8\uC740 \uC77C "+i.gi.pending+")":""):"\uB054"} \xB7 \uD6C4\uCC98\uB9AC ${i.post?"\uCF2C"+(i.post.gtao?"":"(\uAD6C\uC11D \uADF8\uB298 \uB054)"):"\uB054"} \xB7 \uB178\uCD9C ${i.renderer.toneMappingExposure.toFixed(2)}`,`\uC624\uB958 ${window.__errors.length}\uAC74${window.__errors.length?": "+window.__errors[window.__errors.length-1]:""}`].join(`
`),l++}}try{N3()}catch(i){na.push(String(i&&i.stack?i.stack:i));let e=String(i&&i.message?i.message:i);throw us&&(us.textContent=/webgl/i.test(e)?`\uC774 \uAE30\uAE30\uC5D0\uC11C 3D \uADF8\uB9AC\uAE30(WebGL)\uB97C \uCF24 \uC218 \uC5C6\uC5B4\uC694.
\uC0AC\uD30C\uB9AC\uB97C \uB2EB\uC558\uB2E4\uAC00 \uB2E4\uC2DC \uC5F4\uC5B4 \uBCF4\uC138\uC694.`:`\uBC29\uC744 \uC5EC\uB294 \uB370 \uBB38\uC81C\uAC00 \uC0DD\uACBC\uC5B4\uC694.
`+e),i}
